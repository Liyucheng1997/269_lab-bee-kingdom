(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},t={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},n=1e3,r=1001,i=1002,a=1003,o=1004,s=1005,c=1006,l=1007,u=1008,d=1009,f=1010,p=1011,m=1012,h=1013,g=1014,_=1015,v=1016,y=1017,b=1018,x=1020,S=35902,C=35899,w=1021,T=1022,E=1023,ee=1026,te=1027,D=1028,ne=1029,re=1030,ie=1031,O=1033,ae=33776,oe=33777,k=33778,se=33779,ce=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,De=37816,Oe=37817,ke=37818,Ae=37819,je=37820,Me=37821,Ne=36492,Pe=36494,Fe=36495,Ie=36283,Le=36284,Re=36285,A=36286,ze=2300,Be=2301,Ve=2302,j=2303,He=2400,Ue=2401,We=2402,Ge=3200,Ke=`srgb`,qe=`srgb-linear`,Je=`linear`,Ye=`srgb`,Xe=7680,Ze=35044,Qe=35048,$e=2e3;function et(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function tt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function nt(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function rt(){let e=nt(`canvas`);return e.style.display=`block`,e}var it={};function at(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ot(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function M(...e){e=ot(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function N(...e){e=ot(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function st(...e){let t=e.join(` `);t in it||(it[t]=!0,M(...e))}function ct(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var lt={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},ut=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},dt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ft=1234567,pt=Math.PI/180,mt=180/Math.PI;function ht(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(dt[e&255]+dt[e>>8&255]+dt[e>>16&255]+dt[e>>24&255]+`-`+dt[t&255]+dt[t>>8&255]+`-`+dt[t>>16&15|64]+dt[t>>24&255]+`-`+dt[n&63|128]+dt[n>>8&255]+`-`+dt[n>>16&255]+dt[n>>24&255]+dt[r&255]+dt[r>>8&255]+dt[r>>16&255]+dt[r>>24&255]).toLowerCase()}function gt(e,t,n){return Math.max(t,Math.min(n,e))}function _t(e,t){return(e%t+t)%t}function vt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function yt(e,t,n){return e===t?0:(n-e)/(t-e)}function bt(e,t,n){return(1-n)*e+n*t}function xt(e,t,n,r){return bt(e,t,1-Math.exp(-n*r))}function St(e,t=1){return t-Math.abs(_t(e,t*2)-t)}function Ct(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function wt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function Tt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function Et(e,t){return e+Math.random()*(t-e)}function Dt(e){return e*(.5-Math.random())}function Ot(e){e!==void 0&&(ft=e);let t=ft+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function kt(e){return e*pt}function At(e){return e*mt}function jt(e){return!(e&e-1)&&e!==0}function Mt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Nt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function Pt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:M(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ft(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function It(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var Lt={DEG2RAD:pt,RAD2DEG:mt,generateUUID:ht,clamp:gt,euclideanModulo:_t,mapLinear:vt,inverseLerp:yt,lerp:bt,damp:xt,pingpong:St,smoothstep:Ct,smootherstep:wt,randInt:Tt,randFloat:Et,randFloatSpread:Dt,seededRandom:Ot,degToRad:kt,radToDeg:At,isPowerOfTwo:jt,ceilPowerOfTwo:Mt,floorPowerOfTwo:Nt,setQuaternionFromProperEuler:Pt,normalize:It,denormalize:Ft},P=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:M(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zt.copy(this).projectOnVector(e),this.sub(zt)}reflect(e){return this.sub(zt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zt=new F,Bt=new Rt,Vt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return st(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Ht.makeScale(e,t)),this}rotate(e){return st(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Ht.makeRotation(-e)),this}translate(e,t){return st(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Ht.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ht=new Vt,Ut=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wt=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gt(){let e={enabled:!0,workingColorSpace:qe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n?e:(this.spaces[t].transfer===`srgb`&&(e.r=qt(e.r),e.g=qt(e.g),e.b=qt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Jt(e.r),e.g=Jt(e.g),e.b=Jt(e.b)),e)},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Je:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return st(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return st(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[qe]:{primaries:t,whitePoint:r,transfer:Je,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:r,transfer:Ye,toXYZ:Ut,fromXYZ:Wt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),e}var Kt=Gt();function qt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Jt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Yt,Xt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Yt===void 0&&(Yt=nt(`canvas`)),Yt.width=e.width,Yt.height=e.height;let t=Yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=nt(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=qt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(qt(t[e]/255)*255):t[e]=qt(t[e]);return{data:t,width:e.width,height:e.height}}return M(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Zt=0,Qt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zt++}),this.uuid=ht(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push($t(r[t].image)):e.push($t(r[t]))}else e=$t(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function $t(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Xt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(M(`Texture: Unable to serialize Texture.`),{})}var en=0,tn=new F,nn=class e extends ut{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=r,a=r,o=c,s=u,l=E,f=d,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:en++}),this.uuid=ht(),this.name=``,this.source=new Qt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=s,this.anisotropy=p,this.format=l,this.internalFormat=null,this.type=f,this.offset=new P(0,0),this.repeat=new P(1,1),this.center=new P(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(tn).x}get height(){return this.source.getSize(tn).y}get depth(){return this.source.getSize(tn).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){M(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){M(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case n:e.x-=Math.floor(e.x);break;case r:e.x=e.x<0?0:1;break;case i:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case n:e.y-=Math.floor(e.y);break;case r:e.y=e.y<0?0:1;break;case i:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=300,nn.DEFAULT_ANISOTROPY=1;var rn=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},an=class extends ut{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:c,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];let r=new nn({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:c,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Qt(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},on=class extends an{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sn=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},cn=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=a,this.minFilter=a,this.wrapR=r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},I=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ln.setFromMatrixColumn(e,0).length(),i=1/ln.setFromMatrixColumn(e,1).length(),a=1/ln.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(dn,e,fn)}lookAt(e,t,n){let r=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),pn.crossVectors(n,hn),pn.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),pn.crossVectors(n,hn)),pn.normalize(),mn.crossVectors(hn,pn),r[0]=pn.x,r[4]=mn.x,r[8]=hn.x,r[1]=pn.y,r[5]=mn.y,r[9]=hn.y,r[2]=pn.z,r[6]=mn.z,r[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],ee=r[9],te=r[13],D=r[2],ne=r[6],re=r[10],ie=r[14],O=r[3],ae=r[7],oe=r[11],k=r[15];return i[0]=a*x+o*T+s*D+c*O,i[4]=a*S+o*E+s*ne+c*ae,i[8]=a*C+o*ee+s*re+c*oe,i[12]=a*w+o*te+s*ie+c*k,i[1]=l*x+u*T+d*D+f*O,i[5]=l*S+u*E+d*ne+f*ae,i[9]=l*C+u*ee+d*re+f*oe,i[13]=l*w+u*te+d*ie+f*k,i[2]=p*x+m*T+h*D+g*O,i[6]=p*S+m*E+h*ne+g*ae,i[10]=p*C+m*ee+h*re+g*oe,i[14]=p*w+m*te+h*ie+g*k,i[3]=_*x+v*T+y*D+b*O,i[7]=_*S+v*E+y*ne+b*ae,i[11]=_*C+v*ee+y*re+b*oe,i[15]=_*w+v*te+y*ie+b*k,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,ee=u*g-f*m,te=d*g-f*h,D=_*te-v*ee+y*E+b*T-x*w+S*C;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/D;return e[0]=(o*te-s*ee+c*E)*ne,e[1]=(r*ee-n*te-i*E)*ne,e[2]=(m*S-h*x+g*b)*ne,e[3]=(d*x-u*S-f*b)*ne,e[4]=(s*T-a*te-c*w)*ne,e[5]=(t*te-r*T+i*w)*ne,e[6]=(h*y-p*S-g*v)*ne,e[7]=(l*S-d*y+f*v)*ne,e[8]=(a*ee-o*T+c*C)*ne,e[9]=(n*T-t*ee-i*C)*ne,e[10]=(p*x-m*y+g*_)*ne,e[11]=(u*y-l*x-f*_)*ne,e[12]=(o*w-a*E-s*C)*ne,e[13]=(t*E-n*w+r*C)*ne,e[14]=(m*v-p*b-h*_)*ne,e[15]=(l*b-u*v+d*_)*ne,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ln.set(r[0],r[1],r[2]).length(),o=ln.set(r[4],r[5],r[6]).length(),s=ln.set(r[8],r[9],r[10]).length();i<0&&(a=-a),un.copy(this);let c=1/a,l=1/o,u=1/s;return un.elements[0]*=c,un.elements[1]*=c,un.elements[2]*=c,un.elements[4]*=l,un.elements[5]*=l,un.elements[6]*=l,un.elements[8]*=u,un.elements[9]*=u,un.elements[10]*=u,t.setFromRotationMatrix(un),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=$e,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=$e,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ln=new F,un=new I,dn=new F(0,0,0),fn=new F(1,1,1),pn=new F,mn=new F,hn=new F,gn=new I,_n=new Rt,vn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(gt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-gt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(gt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(gt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:M(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _n.setFromEuler(this),this.setFromQuaternion(_n,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER=`XYZ`;var yn=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&(1<<e|0))}},bn=0,xn=new F,Sn=new Rt,Cn=new I,wn=new F,Tn=new F,En=new F,Dn=new Rt,On=new F(1,0,0),kn=new F(0,1,0),An=new F(0,0,1),jn={type:`added`},Mn={type:`removed`},Nn={type:`childadded`,child:null},Pn={type:`childremoved`,child:null},Fn=class e extends ut{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bn++}),this.uuid=ht(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new F,n=new vn,r=new Rt,i=new F(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new I},normalMatrix:{value:new Vt}}),this.matrix=new I,this.matrixWorld=new I,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.multiply(Sn),this}rotateOnWorldAxis(e,t){return Sn.setFromAxisAngle(e,t),this.quaternion.premultiply(Sn),this}rotateX(e){return this.rotateOnAxis(On,e)}rotateY(e){return this.rotateOnAxis(kn,e)}rotateZ(e){return this.rotateOnAxis(An,e)}translateOnAxis(e,t){return xn.copy(e).applyQuaternion(this.quaternion),this.position.add(xn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(On,e)}translateY(e){return this.translateOnAxis(kn,e)}translateZ(e){return this.translateOnAxis(An,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wn.copy(e):wn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Tn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Tn,wn,this.up):Cn.lookAt(wn,Tn,this.up),this.quaternion.setFromRotationMatrix(Cn),r&&(Cn.extractRotation(r.matrixWorld),Sn.setFromRotationMatrix(Cn),this.quaternion.premultiply(Sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(N(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null):N(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mn),Pn.child=e,this.dispatchEvent(Pn),Pn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,e,En),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tn,Dn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Fn.DEFAULT_UP=new F(0,1,0),Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=class extends Fn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ln={type:`move`},Rn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new In,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new In,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new In,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ln)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new In;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},zn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bn={h:0,s:0,l:0},Vn={h:0,s:0,l:0};function Hn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var L=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ke){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Kt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Kt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Kt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Kt.workingColorSpace){if(e=_t(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Hn(i,r,e+1/3),this.g=Hn(i,r,e),this.b=Hn(i,r,e-1/3)}return Kt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ke){function n(t){t!==void 0&&parseFloat(t)<1&&M(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:M(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);M(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ke){let n=zn[e.toLowerCase()];return n===void 0?M(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=qt(e.r),this.g=qt(e.g),this.b=qt(e.b),this}copyLinearToSRGB(e){return this.r=Jt(e.r),this.g=Jt(e.g),this.b=Jt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ke){return Kt.workingToColorSpace(Un.copy(this),e),Math.round(gt(Un.r*255,0,255))*65536+Math.round(gt(Un.g*255,0,255))*256+Math.round(gt(Un.b*255,0,255))}getHexString(e=Ke){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Kt.workingColorSpace){Kt.workingToColorSpace(Un.copy(this),t);let n=Un.r,r=Un.g,i=Un.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Kt.workingColorSpace){return Kt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Ke){Kt.workingToColorSpace(Un.copy(this),e);let t=Un.r,n=Un.g,r=Un.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Bn),this.setHSL(Bn.h+e,Bn.s+t,Bn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bn),e.getHSL(Vn);let n=bt(Bn.h,Vn.h,t),r=bt(Bn.s,Vn.s,t),i=bt(Bn.l,Vn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new L;L.NAMES=zn;var Wn=class extends Fn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Gn=new F,Kn=new F,qn=new F,Jn=new F,Yn=new F,Xn=new F,Zn=new F,Qn=new F,$n=new F,er=new F,tr=new rn,nr=new rn,rr=new rn,ir=class e{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Gn.subVectors(e,t),r.cross(Gn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Gn.subVectors(r,t),Kn.subVectors(n,t),qn.subVectors(e,t);let a=Gn.dot(Gn),o=Gn.dot(Kn),s=Gn.dot(qn),c=Kn.dot(Kn),l=Kn.dot(qn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Jn)!==null&&Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Jn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Jn.x),s.addScaledVector(a,Jn.y),s.addScaledVector(o,Jn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return tr.setScalar(0),nr.setScalar(0),rr.setScalar(0),tr.fromBufferAttribute(e,t),nr.fromBufferAttribute(e,n),rr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(tr,i.x),a.addScaledVector(nr,i.y),a.addScaledVector(rr,i.z),a}static isFrontFacing(e,t,n,r){return Gn.subVectors(n,t),Kn.subVectors(e,t),Gn.cross(Kn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),Gn.cross(Kn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Yn.subVectors(r,n),Xn.subVectors(i,n),Qn.subVectors(e,n);let s=Yn.dot(Qn),c=Xn.dot(Qn);if(s<=0&&c<=0)return t.copy(n);$n.subVectors(e,r);let l=Yn.dot($n),u=Xn.dot($n);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Yn,a);er.subVectors(e,i);let f=Yn.dot(er),p=Xn.dot(er);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Xn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Zn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Zn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Yn,a).addScaledVector(Xn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ar=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(sr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(sr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,sr):sr.fromBufferAttribute(r,t),sr.applyMatrix4(e.matrixWorld),this.expandByPoint(sr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,sr),sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(hr),gr.subVectors(this.max,hr),lr.subVectors(e.a,hr),ur.subVectors(e.b,hr),dr.subVectors(e.c,hr),fr.subVectors(ur,lr),pr.subVectors(dr,ur),mr.subVectors(lr,dr);let t=[0,-fr.z,fr.y,0,-pr.z,pr.y,0,-mr.z,mr.y,fr.z,0,-fr.x,pr.z,0,-pr.x,mr.z,0,-mr.x,-fr.y,fr.x,0,-pr.y,pr.x,0,-mr.y,mr.x,0];return!yr(t,lr,ur,dr,gr)||(t=[1,0,0,0,1,0,0,0,1],!yr(t,lr,ur,dr,gr))?!1:(_r.crossVectors(fr,pr),t=[_r.x,_r.y,_r.z],yr(t,lr,ur,dr,gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},or=[new F,new F,new F,new F,new F,new F,new F,new F],sr=new F,cr=new ar,lr=new F,ur=new F,dr=new F,fr=new F,pr=new F,mr=new F,hr=new F,gr=new F,_r=new F,vr=new F;function yr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){vr.fromArray(e,a);let o=i.x*Math.abs(vr.x)+i.y*Math.abs(vr.y)+i.z*Math.abs(vr.z),s=t.dot(vr),c=n.dot(vr),l=r.dot(vr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var br=new F,xr=new P,Sr=0,Cr=class extends ut{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ze,this.updateRanges=[],this.gpuType=_,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xr.fromBufferAttribute(this,t),xr.applyMatrix3(e),this.setXY(t,xr.x,xr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix3(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyMatrix4(e),this.setXYZ(t,br.x,br.y,br.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.applyNormalMatrix(e),this.setXYZ(t,br.x,br.y,br.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)br.fromBufferAttribute(this,t),br.transformDirection(e),this.setXYZ(t,br.x,br.y,br.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ft(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ft(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ft(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ft(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ft(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},wr=class extends Cr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Tr=class extends Cr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},R=class extends Cr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Er=new ar,Dr=new F,Or=new F,kr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Er.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Dr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Or.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(Or)),this.expandByPoint(Dr.copy(e.center).sub(Or))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ar=0,jr=new I,Mr=new Fn,Nr=new F,Pr=new ar,Fr=new ar,Ir=new F,Lr=class e extends ut{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ar++}),this.uuid=ht(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(et(e)?Tr:wr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new Vt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jr.makeRotationFromQuaternion(e),this.applyMatrix4(jr),this}rotateX(e){return jr.makeRotationX(e),this.applyMatrix4(jr),this}rotateY(e){return jr.makeRotationY(e),this.applyMatrix4(jr),this}rotateZ(e){return jr.makeRotationZ(e),this.applyMatrix4(jr),this}translate(e,t,n){return jr.makeTranslation(e,t,n),this.applyMatrix4(jr),this}scale(e,t,n){return jr.makeScale(e,t,n),this.applyMatrix4(jr),this}lookAt(e){return Mr.lookAt(e),Mr.updateMatrix(),this.applyMatrix4(Mr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nr).negate(),this.translate(Nr.x,Nr.y,Nr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new R(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&M(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ar);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){N(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Pr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ir.addVectors(this.boundingBox.min,Pr.min),this.boundingBox.expandByPoint(Ir),Ir.addVectors(this.boundingBox.max,Pr.max),this.boundingBox.expandByPoint(Ir)):(this.boundingBox.expandByPoint(Pr.min),this.boundingBox.expandByPoint(Pr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&N(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){N(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(Pr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Fr.setFromBufferAttribute(n),this.morphTargetsRelative?(Ir.addVectors(Pr.min,Fr.min),Pr.expandByPoint(Ir),Ir.addVectors(Pr.max,Fr.max),Pr.expandByPoint(Ir)):(Pr.expandByPoint(Fr.min),Pr.expandByPoint(Fr.max))}Pr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ir.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ir));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ir.fromBufferAttribute(a,t),o&&(Nr.fromBufferAttribute(e,t),Ir.add(Nr)),r=Math.max(r,n.distanceToSquared(Ir))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&N(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){N(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Cr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new F,s[e]=new F;let c=new F,l=new F,u=new F,d=new P,f=new P,p=new P,m=new F,h=new F;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new F,y=new F,b=new F,x=new F;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Cr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new F,i=new F,a=new F,o=new F,s=new F,c=new F,l=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ir.fromBufferAttribute(e,t),Ir.normalize(),e.setXYZ(t,Ir.x,Ir.y,Ir.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cr(a,r,i)}if(this.index===null)return M(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Rr=0,zr=class extends ut{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rr++}),this.uuid=ht(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new L(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xe,this.stencilZFail=Xe,this.stencilZPass=Xe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){M(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){M(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new L().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new P().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new P().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Br=new F,Vr=new F,Hr=new F,Ur=new F,Wr=new F,Gr=new F,Kr=new F,qr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Vr.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Ur.copy(this.origin).sub(Vr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Hr),o=Ur.dot(this.direction),s=-Ur.dot(Hr),c=Ur.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Vr).addScaledVector(Hr,d),f}intersectSphere(e,t){Br.subVectors(e.center,this.origin);let n=Br.dot(this.direction),r=Br.dot(Br)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,n,r,i){Wr.subVectors(t,e),Gr.subVectors(n,e),Kr.crossVectors(Wr,Gr);let a=this.direction.dot(Kr),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ur.subVectors(this.origin,e);let s=o*this.direction.dot(Gr.crossVectors(Ur,Gr));if(s<0)return null;let c=o*this.direction.dot(Wr.cross(Ur));if(c<0||s+c>a)return null;let l=-o*Ur.dot(Kr);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jr=class extends zr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new L(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yr=new I,Xr=new qr,Zr=new kr,Qr=new F,$r=new F,ei=new F,ti=new F,ni=new F,ri=new F,ii=new F,ai=new F,oi=class extends Fn{constructor(e=new Lr,t=new Jr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ri.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ni.fromBufferAttribute(s,e),a?ri.addScaledVector(ni,r):ri.addScaledVector(ni.sub(t),r))}t.add(ri)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(i),Xr.copy(e.ray).recast(e.near),!(Zr.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(Zr,Qr)===null||Xr.origin.distanceToSquared(Qr)>(e.far-e.near)**2))&&(Yr.copy(i).invert(),Xr.copy(e.ray).applyMatrix4(Yr),(n.boundingBox===null||Xr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=ci(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=ci(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=ci(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=ci(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function si(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;ai.copy(s),ai.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(ai);return l<n.near||l>n.far?null:{distance:l,point:ai.clone(),object:e}}function ci(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,$r),e.getVertexPosition(c,ei),e.getVertexPosition(l,ti);let u=si(e,t,n,r,$r,ei,ti,ii);if(u){let e=new F;ir.getBarycoord(ii,$r,ei,ti,e),i&&(u.uv=ir.getInterpolatedAttribute(i,s,c,l,e,new P)),a&&(u.uv1=ir.getInterpolatedAttribute(a,s,c,l,e,new P)),o&&(u.normal=ir.getInterpolatedAttribute(o,s,c,l,e,new F),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new F,materialIndex:0};ir.getNormal($r,ei,ti,t.normal),u.face=t,u.barycoord=e}return u}var li=class extends nn{constructor(e=null,t=1,n=1,r,i,o,s,c,l=a,u=a,d,f){super(null,o,s,c,l,u,r,i,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ui=class extends Cr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},di=new I,fi=new I,pi=[],mi=new ar,hi=new I,gi=new oi,_i=new kr,vi=class extends oi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,hi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ar),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),mi.copy(e.boundingBox).applyMatrix4(di),this.boundingBox.union(mi)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new kr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,di),_i.copy(e.boundingSphere).applyMatrix4(di),this.boundingSphere.union(_i)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(gi.geometry=this.geometry,gi.material=this.material,gi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_i.copy(this.boundingSphere),_i.applyMatrix4(n),e.ray.intersectsSphere(_i)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,di),fi.multiplyMatrices(n,di),gi.matrixWorld=fi,gi.raycast(e,pi);for(let e=0,n=pi.length;e<n;e++){let n=pi[e];n.instanceId=i,n.object=this,t.push(n)}pi.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new li(new Float32Array(r*this.count),r,this.count,D,_));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},yi=new F,bi=new F,xi=new Vt,Si=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=yi.subVectors(n,t).cross(bi.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(yi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||xi.getNormalMatrix(e),r=this.coplanarPoint(yi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ci=new kr,wi=new P(.5,.5),Ti=new F,Ei=class{constructor(e=new Si,t=new Si,n=new Si,r=new Si,i=new Si,a=new Si){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=$e,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476+wi.distanceTo(e.center),Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ti.x=r.normal.x>0?e.max.x:e.min.x,Ti.y=r.normal.y>0?e.max.y:e.min.y,Ti.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ti)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Di=class extends zr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new L(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Oi=new I,ki=new qr,Ai=new kr,ji=new F,Mi=class extends Fn{constructor(e=new Lr,t=new Di){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ai.copy(n.boundingSphere),Ai.applyMatrix4(r),Ai.radius+=i,e.ray.intersectsSphere(Ai)===!1)return;Oi.copy(r).invert(),ki.copy(e.ray).applyMatrix4(Oi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ji.fromBufferAttribute(l,n),Ni(ji,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ji.fromBufferAttribute(l,a),Ni(ji,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ni(e,t,n,r,i,a,o){let s=ki.distanceSqToPoint(e);if(s<n){let n=new F;ki.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pi=class extends nn{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Fi=class extends nn{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ii=class extends nn{constructor(e,t,n=g,r,i,o,s=a,c=a,l,u=ee,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,i,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Li=class extends Ii{constructor(e,t=g,n=301,r,i,o=a,s=a,c,l=ee){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,i,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ri=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zi=class e extends Lr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,ee=new F;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)ee[e]=(s*v-b)*r,ee[t]=o*i,ee[n]=S,c.push(ee.x,ee.y,ee.z),ee[e]=0,ee[t]=0,ee[n]=m>0?1:-1,l.push(ee.x,ee.y,ee.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Bi=class e extends Lr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new F,g=new F;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=.5/r:_===p&&(C=-.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new R(o,3)),this.setAttribute(`normal`,new R(s,3)),this.setAttribute(`uv`,new R(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Vi=class e extends Lr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new F,l=new P;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`normal`,new R(o,3)),this.setAttribute(`uv`,new R(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Hi=class e extends Lr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function _(){let a=new F,_=new F,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new P,m=new F,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ui=class e extends Lr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new R(i,3)),this.setAttribute(`normal`,new R(i.slice(),3)),this.setAttribute(`uv`,new R(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new F,r=new F,i=new F;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new F;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new F;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new F,t=new F,n=new F,r=new F,o=new P,s=new P,c=new P;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Wi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){M(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new P:new F);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,r=[],i=[],a=[],o=new F,s=new I;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new F)}i[0]=new F,a[0]=new F;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(gt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(gt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Gi=class extends Wi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new P){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ki=class extends Gi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function qi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Ji=new F,Yi=new F,Xi=new qi,Zi=new qi,Qi=new qi,$i=class extends Wi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new F){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Yi.subVectors(r[0],r[1]).add(r[0]),c=Yi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Ji.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Ji),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Xi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Zi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Qi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Xi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Zi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Qi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Xi.calc(s),Zi.calc(s),Qi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new F().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ea(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ta(e,t){let n=1-e;return n*n*t}function na(e,t){return 2*(1-e)*e*t}function ra(e,t){return e*e*t}function ia(e,t,n,r){return ta(e,t)+na(e,n)+ra(e,r)}function aa(e,t){let n=1-e;return n*n*n*t}function oa(e,t){let n=1-e;return 3*n*n*e*t}function sa(e,t){return 3*(1-e)*e*e*t}function ca(e,t){return e*e*e*t}function la(e,t,n,r,i){return aa(e,t)+oa(e,n)+sa(e,r)+ca(e,i)}var ua=class extends Wi{constructor(e=new P,t=new P,n=new P,r=new P){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(la(e,r.x,i.x,a.x,o.x),la(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},da=class extends Wi{constructor(e=new F,t=new F,n=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(la(e,r.x,i.x,a.x,o.x),la(e,r.y,i.y,a.y,o.y),la(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Wi{constructor(e=new P,t=new P){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Wi{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Wi{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ia(e,r.x,i.x,a.x),ia(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ha=class extends Wi{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ia(e,r.x,i.x,a.x),ia(e,r.y,i.y,a.y),ia(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=Object.freeze({__proto__:null,ArcCurve:Ki,CatmullRomCurve3:$i,CubicBezierCurve:ua,CubicBezierCurve3:da,EllipseCurve:Gi,LineCurve:fa,LineCurve3:pa,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ha,SplineCurve:class extends Wi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new P){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ea(o,s.x,c.x,l.x,u.x),ea(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new P().fromArray(n))}return this}}}),_a=class e extends Ui{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},va=class e extends Lr{constructor(e=[new P(0,-.5),new P(.5,0),new P(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=gt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new F,d=new P,f=new F,p=new F,m=new F,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new R(a,3)),this.setAttribute(`uv`,new R(o,2)),this.setAttribute(`normal`,new R(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},ya=class e extends Lr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},ba=class e extends Lr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new F,d=new F,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new R(p,3)),this.setAttribute(`normal`,new R(m,3)),this.setAttribute(`uv`,new R(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xa=class e extends Lr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new F,f=new F,p=new F;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new R(c,3)),this.setAttribute(`normal`,new R(l,3)),this.setAttribute(`uv`,new R(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Sa=class e extends Lr{constructor(e=new ha(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new F,s=new F,c=new P,l=new F,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new R(u,3)),this.setAttribute(`normal`,new R(d,3)),this.setAttribute(`uv`,new R(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ga[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ca(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Ta(i))i.isRenderTargetTexture?(M(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(Ta(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function wa(e){let t={};for(let n=0;n<e.length;n++){let r=Ca(e[n]);for(let e in r)t[e]=r[e]}return t}function Ta(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ea(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Da(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Oa={clone:Ca,merge:wa},ka=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Aa=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ja=class extends zr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ka,this.fragmentShader=Aa,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=Ea(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new L().setHex(r.value);break;case`v2`:this.uniforms[n].value=new P().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new F().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new rn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new Vt().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new I().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends ja{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Na=class extends zr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new L(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new L(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new P(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pa=class extends Na{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new P(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return gt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new L(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new L(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new L(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Fa=class extends zr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ge,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends zr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function La(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Ra=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},za=class extends Ra{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:He,endingEnd:He}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ue:i=e,o=2*t-n;break;case We:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ue:a=e,s=2*n-t;break;case We:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Ba=class extends Ra{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Va=class extends Ra{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ha=class extends Ra{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[p]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},Ua=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=La(t,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:La(e.times,Array),values:La(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Va(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ha(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ze:t=this.InterpolantFactoryMethodDiscrete;break;case Be:t=this.InterpolantFactoryMethodLinear;break;case Ve:t=this.InterpolantFactoryMethodSmooth;break;case j:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return M(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ze;case this.InterpolantFactoryMethodLinear:return Be;case this.InterpolantFactoryMethodSmooth:return Ve;case this.InterpolantFactoryMethodBezier:return j}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(N(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(N(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){N(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){N(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&tt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){N(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ve,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Ua.prototype.ValueTypeName=``,Ua.prototype.TimeBufferType=Float32Array,Ua.prototype.ValueBufferType=Float32Array,Ua.prototype.DefaultInterpolation=Be;var Wa=class extends Ua{constructor(e,t,n){super(e,t,n)}};Wa.prototype.ValueTypeName=`bool`,Wa.prototype.ValueBufferType=Array,Wa.prototype.DefaultInterpolation=ze,Wa.prototype.InterpolantFactoryMethodLinear=void 0,Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}};Ga.prototype.ValueTypeName=`color`;var Ka=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}};Ka.prototype.ValueTypeName=`number`;var qa=class extends Ra{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Rt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ja=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new qa(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName=`quaternion`,Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Ua{constructor(e,t,n){super(e,t,n)}};Ya.prototype.ValueTypeName=`string`,Ya.prototype.ValueBufferType=Array,Ya.prototype.DefaultInterpolation=ze,Ya.prototype.InterpolantFactoryMethodLinear=void 0,Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Ua{constructor(e,t,n,r){super(e,t,n,r)}};Xa.prototype.ValueTypeName=`vector`;var Za=class extends Fn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new L(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Qa=new I,$a=new F,eo=new F,to=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new P(512,512),this.mapType=d,this.map=null,this.mapPass=null,this.matrix=new I,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ei,this._frameExtents=new P(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;$a.setFromMatrixPosition(e.matrixWorld),t.position.copy($a),eo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(eo),t.updateMatrixWorld(),Qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},no=new F,ro=new Rt,io=new F,ao=class extends Fn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new I,this.projectionMatrix=new I,this.projectionMatrixInverse=new I,this.coordinateSystem=$e,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(no,ro,io),io.x===1&&io.y===1&&io.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(no,ro,io.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},oo=new F,so=new P,co=new P,lo=class extends ao{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=mt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return mt*2*Math.atan(Math.tan(pt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){oo.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(oo.x,oo.y).multiplyScalar(-e/oo.z),oo.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oo.x,oo.y).multiplyScalar(-e/oo.z)}getViewSize(e,t){return this.getViewBounds(e,so,co),t.subVectors(co,so)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},uo=class extends to{constructor(){super(new lo(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=mt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},fo=class extends Za{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new uo}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},po=class extends to{constructor(){super(new lo(90,1,.5,500)),this.isPointLightShadow=!0}},mo=class extends Za{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new po}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ho=class extends ao{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},go=class extends to{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_o=class extends Za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new go}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vo=class extends Lr{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},yo=-90,bo=1,xo=class extends Fn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new lo(yo,bo,e,t);r.layers=this.layers,this.add(r);let i=new lo(yo,bo,e,t);i.layers=this.layers,this.add(i);let a=new lo(yo,bo,e,t);a.layers=this.layers,this.add(a);let o=new lo(yo,bo,e,t);o.layers=this.layers,this.add(o);let s=new lo(yo,bo,e,t);s.layers=this.layers,this.add(s);let c=new lo(yo,bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},So=class extends lo{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Co=`\\[\\]\\.:\\/`,wo=RegExp(`[\\[\\]\\.:\\/]`,`g`),To=`[^\\[\\]\\.:\\/]`,Eo=`[^`+Co.replace(`\\.`,``)+`]`,Do=`((?:WC+[\\/:])*)`.replace(`WC`,To),Oo=`(WCOD+)?`.replace(`WCOD`,Eo),ko=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,To),Ao=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,To),jo=RegExp(`^`+Do+Oo+ko+Ao+`$`),Mo=[`material`,`materials`,`bones`,`map`],No=class{constructor(e,t,n){let r=n||Po.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Po=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(wo,``)}static parseTrackName(e){let t=jo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Mo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){M(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){N(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){N(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){N(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){N(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){N(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){N(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){N(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;N(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){N(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){N(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Po.Composite=No,Po.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Po.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Po.prototype.GetterByBindingType=[Po.prototype._getValue_direct,Po.prototype._getValue_array,Po.prototype._getValue_arrayElement,Po.prototype._getValue_toArray],Po.prototype.SetterByBindingTypeAndVersioning=[[Po.prototype._setValue_direct,Po.prototype._setValue_direct_setNeedsUpdate,Po.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_array,Po.prototype._setValue_array_setNeedsUpdate,Po.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_arrayElement,Po.prototype._setValue_arrayElement_setNeedsUpdate,Po.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Po.prototype._setValue_fromArray,Po.prototype._setValue_fromArray_setNeedsUpdate,Po.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fo=new I,Io=class{constructor(e,t,n=0,r=1/0){this.ray=new qr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new yn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):N(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return Fo.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fo),this}intersectObject(e,t=!0,n=[]){return Ro(e,this,n,t),n.sort(Lo),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Ro(e[r],this,n,t);return n.sort(Lo),n}};function Lo(e,t){return e.distance-t.distance}function Ro(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Ro(r[e],t,n,!0)}}var zo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=gt(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(gt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Bo=class extends ut{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){M(`Controls: connect() now requires an element.`);return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Vo(e,t,n,r){let i=Ho(r);switch(n){case w:return e*t;case D:return e*t/i.components*i.byteLength;case ne:return e*t/i.components*i.byteLength;case re:return e*t*2/i.components*i.byteLength;case ie:return e*t*2/i.components*i.byteLength;case T:return e*t*3/i.components*i.byteLength;case E:return e*t*4/i.components*i.byteLength;case O:return e*t*4/i.components*i.byteLength;case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case k:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case ce:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case De:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case je:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Me:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ne:case Pe:case Fe:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ie:case Le:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Re:case A:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ho(e){switch(e){case d:case f:return{byteLength:1,components:1};case m:case p:case v:return{byteLength:2,components:1};case y:case b:return{byteLength:2,components:4};case g:case h:case _:return{byteLength:4,components:1};case S:case C:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`185`}})),typeof window<`u`&&(window.__THREE__?M(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`185`);function Uo(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Wo(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Go={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},z={common:{diffuse:{value:new L(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new P(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new L(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new F},probesMax:{value:new F},probesResolution:{value:new F}},points:{diffuse:{value:new L(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new L(16777215)},opacity:{value:1},center:{value:new P(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ko={basic:{uniforms:wa([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.fog]),vertexShader:Go.meshbasic_vert,fragmentShader:Go.meshbasic_frag},lambert:{uniforms:wa([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new L(0)},envMapIntensity:{value:1}}]),vertexShader:Go.meshlambert_vert,fragmentShader:Go.meshlambert_frag},phong:{uniforms:wa([z.common,z.specularmap,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.fog,z.lights,{emissive:{value:new L(0)},specular:{value:new L(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Go.meshphong_vert,fragmentShader:Go.meshphong_frag},standard:{uniforms:wa([z.common,z.envmap,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.roughnessmap,z.metalnessmap,z.fog,z.lights,{emissive:{value:new L(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Go.meshphysical_vert,fragmentShader:Go.meshphysical_frag},toon:{uniforms:wa([z.common,z.aomap,z.lightmap,z.emissivemap,z.bumpmap,z.normalmap,z.displacementmap,z.gradientmap,z.fog,z.lights,{emissive:{value:new L(0)}}]),vertexShader:Go.meshtoon_vert,fragmentShader:Go.meshtoon_frag},matcap:{uniforms:wa([z.common,z.bumpmap,z.normalmap,z.displacementmap,z.fog,{matcap:{value:null}}]),vertexShader:Go.meshmatcap_vert,fragmentShader:Go.meshmatcap_frag},points:{uniforms:wa([z.points,z.fog]),vertexShader:Go.points_vert,fragmentShader:Go.points_frag},dashed:{uniforms:wa([z.common,z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Go.linedashed_vert,fragmentShader:Go.linedashed_frag},depth:{uniforms:wa([z.common,z.displacementmap]),vertexShader:Go.depth_vert,fragmentShader:Go.depth_frag},normal:{uniforms:wa([z.common,z.bumpmap,z.normalmap,z.displacementmap,{opacity:{value:1}}]),vertexShader:Go.meshnormal_vert,fragmentShader:Go.meshnormal_frag},sprite:{uniforms:wa([z.sprite,z.fog]),vertexShader:Go.sprite_vert,fragmentShader:Go.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Go.background_vert,fragmentShader:Go.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Go.backgroundCube_vert,fragmentShader:Go.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Go.cube_vert,fragmentShader:Go.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Go.equirect_vert,fragmentShader:Go.equirect_frag},distance:{uniforms:wa([z.common,z.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Go.distance_vert,fragmentShader:Go.distance_frag},shadow:{uniforms:wa([z.lights,z.fog,{color:{value:new L(0)},opacity:{value:1}}]),vertexShader:Go.shadow_vert,fragmentShader:Go.shadow_frag}};Ko.physical={uniforms:wa([Ko.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new P(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new L(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new P},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new L(0)},specularColor:{value:new L(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new P},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Go.meshphysical_vert,fragmentShader:Go.meshphysical_frag};var qo={r:0,b:0,g:0},Jo=new I,Yo=new Vt;Yo.set(-1,0,0,0,1,0,0,0,1);function Xo(e,t,n,r,i,a){let o=new L(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new oi(new zi(1,1,1),new ja({name:`BackgroundCubeMaterial`,uniforms:Ca(Ko.backgroundCube.uniforms),vertexShader:Ko.backgroundCube.vertexShader,fragmentShader:Ko.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Jo.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Yo),l.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ye,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new oi(new ya(2,2),new ja({name:`BackgroundMaterial`,uniforms:Ca(Ko.background.uniforms),vertexShader:Ko.background.vertexShader,fragmentShader:Ko.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Kt.getTransfer(i.colorSpace)!==Ye,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(qo,Da(e)),n.buffers.color.setClear(qo.r,qo.g,qo.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Zo(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Qo(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function $o(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(M(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&M(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function es(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Si,s=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ts=4,ns=[.125,.215,.35,.446,.526,.582],rs=20,is=256,as=new ho,os=new L,ss=null,cs=0,ls=0,us=!1,ds=new F,fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ds}=i;ss=this._renderer.getRenderTarget(),cs=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ys(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vs(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ss,cs,ls),this._renderer.xr.enabled=us,e.scissorTest=!1,hs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ss=this._renderer.getRenderTarget(),cs=this._renderer.getActiveCubeFace(),ls=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:c,minFilter:c,generateMipmaps:!1,type:v,format:E,colorSpace:qe,depthBuffer:!1},r=ms(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ms(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=ps(r)),this._blurMaterial=_s(r,e,t),this._ggxMaterial=gs(r,e,t)}return r}_compileMaterial(e){let t=new oi(new Lr,e);this._renderer.compile(t,as)}_sceneToCubeUV(e,t,n,r,i){let a=new lo(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(os),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new oi(new zi,new Jr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(os),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;hs(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ys()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vs());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;hs(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,as)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-ts?n-d+ts:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,hs(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,as),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,hs(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,as)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&N(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):rs;m>rs&&M(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${rs}`);let h=[],g=0;for(let e=0;e<rs;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];hs(t,3*v*(r>_-ts?r-_+ts:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,as)}};function ps(e){let t=[],n=[],r=[],i=e,a=e-ts+1+ns.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-ts?s=ns[o-e+ts-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Lr;h.setAttribute(`position`,new Cr(f,3)),h.setAttribute(`uv`,new Cr(p,2)),h.setAttribute(`faceIndex`,new Cr(m,1)),r.push(new oi(h,null)),i>ts&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function ms(e,t,n){let r=new on(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function hs(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function gs(e,t,n){return new ja({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:is,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:bs(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _s(e,t,n){let r=new Float32Array(rs),i=new F(0,1,0);return new ja({name:`SphericalGaussianBlur`,defines:{n:rs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function vs(){return new ja({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:bs(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function ys(){return new ja({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bs(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bs(){return`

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
	`}var xs=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Pi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new zi(5,5,5),i=new ja({name:`CubemapFromEquirect`,uniforms:Ca(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new oi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=c),new xo(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Ss(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304)if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}else{let r=n.image;if(r&&r.height>0){let i=new xs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Cs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&st(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ws(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0?t:(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++,t)}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?Tr:wr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Ts(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Es(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:N(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ds(e,t,n){let r=new WeakMap,i=new rn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sn(h,p,m,u);g.type=_,g.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new P(p,m)},r.set(o,d);function y(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Os(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var ks={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function As(e,t,n,r,i,a){let o=new on(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,depthTexture:i?new Ii(t,n):void 0}),s=new on(t,n,{type:v,depthBuffer:!1,stencilBuffer:!1}),c=new Lr;c.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute(`uv`,new R([0,2,0,0,2,0],2));let l=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new oi(c,l),d=new ho(-1,1,1,-1,0,1),f=null,p=null,m=!1,h,g=null,_=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s.setSize(e,t);for(let n=0;n<_.length;n++){let r=_[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){_=e,y=_.length>0&&_[0].isRenderPass===!0;let t=o.width,n=o.height;for(let e=0;e<_.length;e++){let r=_[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(m||e.toneMapping===0&&_.length===0)return!1;if(g=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),h=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=h,m=!0;let n=o,r=s;for(let i=0;i<_.length;i++){let a=_[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(f!==e.outputColorSpace||p!==e.toneMapping){f=e.outputColorSpace,p=e.toneMapping,l.defines={},Kt.getTransfer(f)===`srgb`&&(l.defines.SRGB_TRANSFER=``);let t=ks[p];t&&(l.defines[t]=``),l.needsUpdate=!0}l.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(g),e.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose()}}var js=new nn,Ms=new Ii(1,1),Ns=new sn,Ps=new cn,Fs=new Pi,Is=[],Ls=[],Rs=new Float32Array(16),zs=new Float32Array(9),Bs=new Float32Array(4);function Vs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Is[i];if(a===void 0&&(a=new Float32Array(i),Is[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Us(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Ws(e,t){let n=Ls[t];n===void 0&&(n=new Int32Array(t),Ls[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Ks(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2fv(this.addr,t),Us(n,t)}}function qs(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hs(n,t))return;e.uniform3fv(this.addr,t),Us(n,t)}}function Js(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4fv(this.addr,t),Us(n,t)}}function Ys(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;Bs.set(r),e.uniformMatrix2fv(this.addr,!1,Bs),Us(n,r)}}function Xs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;zs.set(r),e.uniformMatrix3fv(this.addr,!1,zs),Us(n,r)}}function Zs(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Us(n,t)}else{if(Hs(n,r))return;Rs.set(r),e.uniformMatrix4fv(this.addr,!1,Rs),Us(n,r)}}function Qs(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $s(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2iv(this.addr,t),Us(n,t)}}function ec(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hs(n,t))return;e.uniform3iv(this.addr,t),Us(n,t)}}function tc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4iv(this.addr,t),Us(n,t)}}function nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hs(n,t))return;e.uniform2uiv(this.addr,t),Us(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hs(n,t))return;e.uniform3uiv(this.addr,t),Us(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hs(n,t))return;e.uniform4uiv(this.addr,t),Us(n,t)}}function oc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Ms.compareFunction=n.isReversedDepthBuffer()?518:515,a=Ms):a=js,n.setTexture2D(t||a,i)}function sc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ps,i)}function cc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Fs,i)}function lc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ns,i)}function uc(e){switch(e){case 5126:return Gs;case 35664:return Ks;case 35665:return qs;case 35666:return Js;case 35674:return Ys;case 35675:return Xs;case 35676:return Zs;case 5124:case 35670:return Qs;case 35667:case 35671:return $s;case 35668:case 35672:return ec;case 35669:case 35673:return tc;case 5125:return nc;case 36294:return rc;case 36295:return ic;case 36296:return ac;case 35678:case 36198:case 36298:case 36306:case 35682:return oc;case 35679:case 36299:case 36307:return sc;case 35680:case 36300:case 36308:case 36293:return cc;case 36289:case 36303:case 36311:case 36292:return lc}}function dc(e,t){e.uniform1fv(this.addr,t)}function fc(e,t){let n=Vs(t,this.size,2);e.uniform2fv(this.addr,n)}function pc(e,t){let n=Vs(t,this.size,3);e.uniform3fv(this.addr,n)}function mc(e,t){let n=Vs(t,this.size,4);e.uniform4fv(this.addr,n)}function hc(e,t){let n=Vs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gc(e,t){let n=Vs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _c(e,t){let n=Vs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vc(e,t){e.uniform1iv(this.addr,t)}function yc(e,t){e.uniform2iv(this.addr,t)}function bc(e,t){e.uniform3iv(this.addr,t)}function xc(e,t){e.uniform4iv(this.addr,t)}function Sc(e,t){e.uniform1uiv(this.addr,t)}function Cc(e,t){e.uniform2uiv(this.addr,t)}function wc(e,t){e.uniform3uiv(this.addr,t)}function Tc(e,t){e.uniform4uiv(this.addr,t)}function Ec(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Ms:js;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ps,a[e])}function Oc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Fs,a[e])}function kc(e,t,n){let r=this.cache,i=t.length,a=Ws(n,i);Hs(r,a)||(e.uniform1iv(this.addr,a),Us(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ns,a[e])}function Ac(e){switch(e){case 5126:return dc;case 35664:return fc;case 35665:return pc;case 35666:return mc;case 35674:return hc;case 35675:return gc;case 35676:return _c;case 5124:case 35670:return vc;case 35667:case 35671:return yc;case 35668:case 35672:return bc;case 35669:case 35673:return xc;case 5125:return Sc;case 36294:return Cc;case 36295:return wc;case 36296:return Tc;case 35678:case 36198:case 36298:case 36306:case 35682:return Ec;case 35679:case 36299:case 36307:return Dc;case 35680:case 36300:case 36308:case 36293:return Oc;case 36289:case 36303:case 36311:case 36292:return kc}}var jc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=uc(t.type)}},Mc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ac(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pc=/(\w+)(\])?(\[|\.)?/g;function Fc(e,t){e.seq.push(t),e.map[t.id]=t}function Ic(e,t,n){let r=e.name,i=r.length;for(Pc.lastIndex=0;;){let a=Pc.exec(r),o=Pc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fc(n,l===void 0?new jc(s,e,t):new Mc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nc(s),Fc(n,e)),n=e}}}var Lc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ic(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zc=37297,Bc=0;function Vc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hc=new Vt;function Uc(e){Kt._getMatrix(Hc,Kt.workingColorSpace,e);let t=`mat3( ${Hc.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(e)){case Je:return[t,`LinearTransferOETF`];case Ye:return[t,`sRGBTransferOETF`];default:return M(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wc(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vc(e.getShaderSource(t),r)}return i}function Gc(e,t){let n=Uc(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var Kc={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qc(e,t){let n=Kc[t];return n===void 0?(M(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jc=new F;function Yc(){return Kt.getLuminanceCoefficients(Jc),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jc.x.toFixed(4)}, ${Jc.y.toFixed(4)}, ${Jc.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xc(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($c).join(`
`)}function Zc(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qc(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $c(e){return e!==``}function el(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function tl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var nl=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(e){return e.replace(nl,al)}var il=new Map;function al(e,t){let n=Go[t];if(n===void 0){let e=il.get(t);if(e!==void 0)n=Go[e],M(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return rl(n)}var ol=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sl(e){return e.replace(ol,cl)}function cl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ll(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ul={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function dl(e){return ul[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fl={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function pl(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:fl[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var ml={302:`ENVMAP_MODE_REFRACTION`};function hl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:ml[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var gl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _l(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:gl[e.combine]||`ENVMAP_BLENDING_NONE`}function vl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function yl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=dl(n),l=pl(n),u=hl(n),d=_l(n),f=vl(n),p=Xc(n),m=Zc(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($c).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter($c).join(`
`),_.length>0&&(_+=`
`)):(g=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($c).join(`
`),_=[ll(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Go.tonemapping_pars_fragment,n.toneMapping===0?``:qc(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Go.colorspace_pars_fragment,Gc(`linearToOutputTexel`,n.outputColorSpace),Yc(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($c).join(`
`)),o=rl(o),o=el(o,n),o=tl(o,n),s=rl(s),s=el(s,n),s=tl(s,n),o=sl(o),s=sl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Rc(i,i.VERTEX_SHADER,y),S=Rc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Wc(i,x,`vertex`),n=Wc(i,S,`fragment`);N(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):M(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Lc(i,h),T=Qc(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,zc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Bc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var bl=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Sl(e),t.set(e,n)),n}},Sl=class{constructor(e){this.id=bl++,this.code=e,this.usedTimes=0}};function Cl(e){return e===1030||e===37490||e===36285}function wl(e,t,n,r,i,a){let o=new yn,s=new xl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&M(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let ee,te,D,ne;if(C){let e=Ko[C];ee=e.vertexShader,te=e.fragmentShader}else{ee=i.vertexShader,te=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),D=e.id,ne=t.id}let re=e.getRenderTarget(),ie=e.state.buffers.depth.getReversed(),O=h.isInstancedMesh===!0,ae=h.isBatchedMesh===!0,oe=!!i.map,k=!!i.matcap,se=!!x,ce=!!i.aoMap,le=!!i.lightMap,ue=!!i.bumpMap&&i.wireframe===!1,de=!!i.normalMap,fe=!!i.displacementMap,pe=!!i.emissiveMap,me=!!i.metalnessMap,he=!!i.roughnessMap,ge=i.anisotropy>0,_e=i.clearcoat>0,ve=i.dispersion>0,ye=i.iridescence>0,be=i.sheen>0,xe=i.transmission>0,Se=ge&&!!i.anisotropyMap,Ce=_e&&!!i.clearcoatMap,we=_e&&!!i.clearcoatNormalMap,Te=_e&&!!i.clearcoatRoughnessMap,Ee=ye&&!!i.iridescenceMap,De=ye&&!!i.iridescenceThicknessMap,Oe=be&&!!i.sheenColorMap,ke=be&&!!i.sheenRoughnessMap,Ae=!!i.specularMap,je=!!i.specularColorMap,Me=!!i.specularIntensityMap,Ne=xe&&!!i.transmissionMap,Pe=xe&&!!i.thicknessMap,Fe=!!i.gradientMap,Ie=!!i.alphaMap,Le=i.alphaTest>0,Re=!!i.alphaHash,A=!!i.extensions,ze=0;i.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ze=e.toneMapping);let Be={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:ee,fragmentShader:te,defines:i.defines,customVertexShaderID:D,customFragmentShaderID:ne,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ae,batchingColor:ae&&h._colorsTexture!==null,instancing:O,instancingColor:O&&h.instanceColor!==null,instancingMorph:O&&h.morphTexture!==null,outputColorSpace:re===null?e.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:oe,matcap:k,envMap:se,envMapMode:se&&x.mapping,envMapCubeUVHeight:S,aoMap:ce,lightMap:le,bumpMap:ue,normalMap:de,displacementMap:fe,emissiveMap:pe,normalMapObjectSpace:de&&i.normalMapType===1,normalMapTangentSpace:de&&i.normalMapType===0,packedNormalMap:de&&i.normalMapType===0&&Cl(i.normalMap.format),metalnessMap:me,roughnessMap:he,anisotropy:ge,anisotropyMap:Se,clearcoat:_e,clearcoatMap:Ce,clearcoatNormalMap:we,clearcoatRoughnessMap:Te,dispersion:ve,iridescence:ye,iridescenceMap:Ee,iridescenceThicknessMap:De,sheen:be,sheenColorMap:Oe,sheenRoughnessMap:ke,specularMap:Ae,specularColorMap:je,specularIntensityMap:Me,transmission:xe,transmissionMap:Ne,thicknessMap:Pe,gradientMap:Fe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Le,alphaHash:Re,combine:i.combine,mapUv:oe&&m(i.map.channel),aoMapUv:ce&&m(i.aoMap.channel),lightMapUv:le&&m(i.lightMap.channel),bumpMapUv:ue&&m(i.bumpMap.channel),normalMapUv:de&&m(i.normalMap.channel),displacementMapUv:fe&&m(i.displacementMap.channel),emissiveMapUv:pe&&m(i.emissiveMap.channel),metalnessMapUv:me&&m(i.metalnessMap.channel),roughnessMapUv:he&&m(i.roughnessMap.channel),anisotropyMapUv:Se&&m(i.anisotropyMap.channel),clearcoatMapUv:Ce&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:we&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:De&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ke&&m(i.sheenRoughnessMap.channel),specularMapUv:Ae&&m(i.specularMap.channel),specularColorMapUv:je&&m(i.specularColorMap.channel),specularIntensityMapUv:Me&&m(i.specularIntensityMap.channel),transmissionMapUv:Ne&&m(i.transmissionMap.channel),thicknessMapUv:Pe&&m(i.thicknessMap.channel),alphaMapUv:Ie&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(de||ge),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(oe||Ie),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&de===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ze,decodeVideoTexture:oe&&i.map.isVideoTexture===!0&&Kt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:pe&&i.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:A&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(A&&i.extensions.multiDraw===!0||ae)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=Ko[t];n=Oa.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new yl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function Tl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function El(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Dl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ol(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t,a){n.length>1&&n.sort(e||El),r.length>1&&r.sort(t||Dl),i.length>1&&i.sort(t||Dl),a&&(n.reverse(),r.reverse(),i.reverse())}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function kl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ol,e.set(t,[i])):n>=r.length?(i=new Ol,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Al(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new F,color:new L};break;case`SpotLight`:n={position:new F,direction:new F,color:new L,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new F,color:new L,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new F,skyColor:new L,groundColor:new L};break;case`RectAreaLight`:n={color:new L,position:new F,halfWidth:new F,halfHeight:new F}}return e[t.id]=n,n}}}function jl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new P,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ml=0;function Nl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Pl(e){let t=new Al,n=jl(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new F);let i=new F,a=new I,o=new I;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Nl);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=z.LTC_FLOAT_1,r.rectAreaLTC2=z.LTC_FLOAT_2):(r.rectAreaLTC1=z.LTC_HALF_1,r.rectAreaLTC2=z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Ml++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Fl(e){let t=new Pl(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function Il(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Fl(e),t.set(n,[a])):r>=i.length?(a=new Fl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ll=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rl=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,zl=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Bl=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Vl=new I,Hl=new F,Ul=new F;function Wl(e,t,n){let r=new Ei,i=new P,o=new P,s=new rn,l=new Fa,u=new Ia,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new ja({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new P},radius:{value:4}},vertexShader:Ll,fragmentShader:Rl}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let y=new Lr;y.setAttribute(`position`,new Cr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new oi(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(M(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=S!==this.type;h&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){M(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;i.copy(p.mapSize);let y=p.getFrameExtents();i.multiply(y),o.copy(p.mapSize),(i.x>f||i.y>f)&&(i.x>f&&(o.x=Math.floor(f/y.x),i.x=o.x*y.x,p.mapSize.x=o.x),i.y>f&&(o.y=Math.floor(f/y.y),i.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){M(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new on(i.x,i.y,{format:re,type:v,minFilter:c,magFilter:c,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Ii(i.x,i.y,_),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=ee,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a}else d.isPointLight?(p.map=new xs(i.x),p.map.depthTexture=new Li(i.x,g)):(p.map=new on(i.x,i.y),p.map.depthTexture=new Ii(i.x,i.y,g)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=ee,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=c,p.map.depthTexture.magFilter=c):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=a,p.map.depthTexture.magFilter=a);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(s)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Hl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Hl),Ul.copy(e.position),Ul.add(zl[t]),e.up.copy(Bl[t]),e.lookAt(Ul),e.updateMatrixWorld(),n.makeTranslation(-Hl.x,-Hl.y,-Hl.z),Vl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Vl,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);r=p.getFrustum(),T(n,l,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let a=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,h.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new on(i.x,i.y,{format:re,type:v})),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,m,b,null),h.uniforms.shadow_pass.value=n.mapPass.texture,h.uniforms.resolution.value=n.mapSize,h.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,h,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Gl(e,t){function n(){let t=!1,n=new rn,r=null,i=new rn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?me(e.DEPTH_TEST):he(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=lt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?me(e.STENCIL_TEST):he(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,ee=null,te=null,D=null,ne=null,re=null,ie=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,ae=0,oe=e.getParameter(e.VERSION);oe.indexOf(`WebGL`)===-1?oe.indexOf(`OpenGL ES`)!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec(oe)[1]),O=ae>=2):(ae=parseFloat(/^WebGL (\d)/.exec(oe)[1]),O=ae>=1);let k=null,se={},ce=e.getParameter(e.SCISSOR_BOX),le=e.getParameter(e.VIEWPORT),ue=new rn().fromArray(ce),de=new rn().fromArray(le);function fe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let pe={};pe[e.TEXTURE_2D]=fe(e.TEXTURE_2D,e.TEXTURE_2D,1),pe[e.TEXTURE_CUBE_MAP]=fe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[e.TEXTURE_2D_ARRAY]=fe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),pe[e.TEXTURE_3D]=fe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),me(e.DEPTH_TEST),o.setFunc(3),Ce(!1),we(1),me(e.CULL_FACE),xe(0);function me(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function he(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ge(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function _e(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function ve(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ye={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ye[103]=e.MIN,ye[104]=e.MAX;let be={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function xe(t,n,r,i,a,o,s,c,l,u){if(t===0){g===!0&&(he(e.BLEND),g=!1);return}if(g===!1&&(me(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:N(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:N(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:N(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:N(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}return}a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ye[n],ye[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(be[r],be[i],be[o],be[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function Se(t,n){t.side===2?he(e.CULL_FACE):me(e.CULL_FACE);let r=t.side===1;n&&(r=!r),Ce(r),t.blending===1&&t.transparent===!1?xe(0):xe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Ee(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?me(e.SAMPLE_ALPHA_TO_COVERAGE):he(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(t){ee!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),ee=t)}function we(t){t===0?he(e.CULL_FACE):(me(e.CULL_FACE),t!==te&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),te=t}function Te(t){t!==D&&(O&&e.lineWidth(t),D=t)}function Ee(t,n,r){t?(me(e.POLYGON_OFFSET_FILL),(ne!==n||re!==r)&&(ne=n,re=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):he(e.POLYGON_OFFSET_FILL)}function De(t){t?me(e.SCISSOR_TEST):he(e.SCISSOR_TEST)}function Oe(t){t===void 0&&(t=e.TEXTURE0+ie-1),k!==t&&(e.activeTexture(t),k=t)}function ke(t,n,r){r===void 0&&(r=k===null?e.TEXTURE0+ie-1:k);let i=se[r];i===void 0&&(i={type:void 0,texture:void 0},se[r]=i),(i.type!==t||i.texture!==n)&&(k!==r&&(e.activeTexture(r),k=r),e.bindTexture(t,n||pe[t]),i.type=t,i.texture=n)}function Ae(){let t=se[k];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function je(){try{e.compressedTexImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Me(){try{e.compressedTexImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Ne(){try{e.texSubImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Pe(){try{e.texSubImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Fe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Ie(){try{e.compressedTexSubImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Le(){try{e.texStorage2D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Re(){try{e.texStorage3D(...arguments)}catch(e){N(`WebGLState:`,e)}}function A(){try{e.texImage2D(...arguments)}catch(e){N(`WebGLState:`,e)}}function ze(){try{e.texImage3D(...arguments)}catch(e){N(`WebGLState:`,e)}}function Be(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ve(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function j(t){ue.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ue.copy(t))}function He(t){de.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),de.copy(t))}function Ue(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function We(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Ge(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},k=null,se={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new L(0,0,0),T=0,E=!1,ee=null,te=null,D=null,ne=null,re=null,ue.set(0,0,e.canvas.width,e.canvas.height),de.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:me,disable:he,bindFramebuffer:ge,drawBuffers:_e,useProgram:ve,setBlending:xe,setMaterial:Se,setFlipSided:Ce,setCullFace:we,setLineWidth:Te,setPolygonOffset:Ee,setScissorTest:De,activeTexture:Oe,bindTexture:ke,unbindTexture:Ae,compressedTexImage2D:je,compressedTexImage3D:Me,texImage2D:A,texImage3D:ze,pixelStorei:Ve,getParameter:Be,updateUBOMapping:Ue,uniformBlockBinding:We,texStorage2D:Le,texStorage3D:Re,texSubImage2D:Ne,texSubImage3D:Pe,compressedTexSubImage2D:Fe,compressedTexSubImage3D:Ie,scissor:j,viewport:He,reset:Ge}}function Kl(e,t,d,f,p,m,h){let g=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new P,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):nt(`canvas`)}function T(e,t,n){let r=1,i=Be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1)if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),M(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}else return`data`in e&&M(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e;return e}function E(e){return e.generateMipmaps}function ee(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];M(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||M(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Je:Kt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,M(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ie(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=e.target;t.removeEventListener(`dispose`,O),oe(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function ae(e){let t=e.target;t.removeEventListener(`dispose`,ae),se(t)}function oe(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&k(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function k(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function se(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ce=0;function le(){ce=0}function ue(){return ce}function de(e){ce=e}function fe(){let e=ce;return e>=p.maxTextures&&M(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ce+=1,e}function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function me(t,n){let r=f.get(t);if(t.isVideoTexture&&A(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)M(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)M(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Te(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function he(t,n){let r=f.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){Te(r,t,n);return}t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=f.get(t);if(t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version){Te(r,t,n);return}d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function _e(t,n){let r=f.get(t);if(t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version){Ee(r,t,n);return}d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let ve={[n]:e.REPEAT,[r]:e.CLAMP_TO_EDGE,[i]:e.MIRRORED_REPEAT},ye={[a]:e.NEAREST,[o]:e.NEAREST_MIPMAP_NEAREST,[s]:e.NEAREST_MIPMAP_LINEAR,[c]:e.LINEAR,[l]:e.LINEAR_MIPMAP_NEAREST,[u]:e.LINEAR_MIPMAP_LINEAR},be={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function xe(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&M(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ve[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ve[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ve[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ye[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ye[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,be[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||f.get(r).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,p.getMaxAnisotropy())),f.get(r).__currentAnisotropy=r.anisotropy}}}function Se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=pe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&k(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function we(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=Ce(r.start,n.width,4),c=Ce(t.start,n.width,4);r.start<=i+1&&s===c&&Ce(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function Te(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=Se(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Kt.getPrimaries(Kt.workingColorSpace),r=n.colorSpace===``?null:Kt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=ze(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=ne(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);xe(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=ie(n,t);if(n.isDepthTexture)u=re(n.format===te,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture)if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&we(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data);else if(n.isCompressedTexture)if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023)if(c!==null)if(g){if(v)if(n.layerUpdates.size>0){let t=Vo(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0);else M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data)}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}else if(n.isDataArrayTexture)if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v)if(n.layerUpdates.size>0){let r=Vo(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_)if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Be(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=Be(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&ee(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ee(t,n,r){if(n.image.length!==6)return;let i=Se(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Kt.getPrimaries(Kt.workingColorSpace),s=n.colorSpace===``?null:Kt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=ze(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ie(n,h);xe(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?M(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=Be(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&ee(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function De(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),Re(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Le(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function Oe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Re(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);Re(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Le(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Le(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ke(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,(!a.__webglTexture||n.depthTexture.image.width!==n.width||n.depthTexture.image.height!==n.height)&&(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,O)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),xe(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else me(n.depthTexture,0);let o=a.__webglTexture,s=Le(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Re(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)Re(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ae(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer)if(r)for(let e=0;e<6;e++)ke(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ke(n.__webglFramebuffer[0],t,0):ke(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),Oe(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),Oe(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function je(t,n,r){let i=f.get(t);n!==void 0&&De(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ae(t)}function Me(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,ae);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&Re(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Le(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),Oe(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),xe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)De(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else De(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&ee(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),xe(s,i),De(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&ee(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),xe(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)De(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else De(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&ee(a),d.unbindTexture()}t.depthBuffer&&Ae(t)}function Ne(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=D(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),ee(t),d.unbindTexture()}}}let Pe=[],Fe=[];function Ie(t){if(t.samples>0){if(Re(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(Pe.length=0,Fe.length=0,Pe.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(Pe.push(o),Fe.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Pe))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Le(e){return Math.min(p.maxSamples,e.samples)}function Re(e){let n=f.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function A(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function ze(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Kt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&M(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):N(`WebGLTextures: Unsupported texture color space:`,n)),t}function Be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=fe,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=de,this.setTexture2D=me,this.setTexture2DArray=he,this.setTexture3D=ge,this.setTextureCube=_e,this.rebindTextures=je,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=Ie,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=De,this.useMultisampledRTT=Re,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function ql(e,t){function n(n,r=``){let i,a=Kt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Jl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yl=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ri(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ja({vertexShader:Jl,fragmentShader:Yl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new oi(new ya(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends ut{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,f=null,p=null,m=null,h=typeof XRWebGLBinding<`u`,_=new Xl,v={},y=t.getContextAttributes(),b=null,S=null,C=[],w=[],T=new P,D=null,ne=new lo;ne.viewport=new rn;let re=new lo;re.viewport=new rn;let ie=[ne,re],O=new So,ae=null,oe=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Rn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Rn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Rn,C[e]=t),t.getHandSpace()};function k(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,k),r.removeEventListener(`selectstart`,k),r.removeEventListener(`selectend`,k),r.removeEventListener(`squeeze`,k),r.removeEventListener(`squeezestart`,k),r.removeEventListener(`squeezeend`,k),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ae=null,oe=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(b),p=null,f=null,u=null,r=null,S=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&M(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return u===null&&h&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,k),r.addEventListener(`selectstart`,k),r.addEventListener(`selectend`,k),r.addEventListener(`squeeze`,k),r.addEventListener(`squeezestart`,k),r.addEventListener(`squeezeend`,k),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(T),h&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?te:ee,a=y.stencil?x:g);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),f=u.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new on(f.textureWidth,f.textureHeight,{format:E,type:d,depthTexture:new Ii(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new on(p.framebufferWidth,p.framebufferHeight,{format:E,type:d,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ge.setContext(r),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let le=new F,ue=new F;function de(e,t,n){le.setFromMatrixPosition(t.matrixWorld),ue.setFromMatrixPosition(n.matrixWorld);let r=le.distanceTo(ue),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function fe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),O.near=re.near=ne.near=t,O.far=re.far=ne.far=n,(ae!==O.near||oe!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),ae=O.near,oe=O.far),O.layers.mask=e.layers.mask|6,ne.layers.mask=O.layers.mask&-5,re.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;fe(O,i);for(let e=0;e<a.length;e++)fe(a[e],i);a.length===2?de(O,ne,re):O.projectionMatrix.copy(ne.projectionMatrix),pe(e,O,i)};function pe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=mt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(O)},this.getCameraTexture=function(e){return v[e]};let me=null;function he(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=u.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ie[n];o===void 0&&(o=new lo,o.layers.enable(n),o.viewport=new rn,ie[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&h){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&h){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ri,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}me&&me(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let ge=new Uo;ge.setAnimationLoop(he),this.setAnimationLoop=function(e){me=e},this.dispose=function(){}}},Ql=new I,$l=new Vt;$l.set(-1,0,0,0,1,0,0,0,1);function eu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Da(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ql.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply($l),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function tu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(g(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,v));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return N(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)p(t[n],e,n,a);else p(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(t,n,r,i){if(h(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=_(i);m(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function m(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function h(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function g(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=_(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function _(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?M(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):M(`WebGLRenderer: Unsupported uniform value type.`,e),t}function v(t){let n=t.target;n.removeEventListener(`dispose`,v);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function y(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:y}}var nu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ru=null;function iu(){return ru===null&&(ru=new li(nu,16,16,re,v),ru.name=`DFG_LUT`,ru.minFilter=c,ru.magFilter=c,ru.wrapS=r,ru.wrapT=r,ru.generateMipmaps=!1,ru.needsUpdate=!0),ru}var au=class{constructor(e={}){let{canvas:t=rt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:h=d}=e;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);_=n.getContextAttributes().alpha}else _=a;let S=h,C=new Set([O,ie,ne]),w=new Set([d,g,m,x,y,b]),T=new Uint32Array(4),E=new Int32Array(4),ee=new F,te=null,D=null,re=[],ae=[],oe=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let k=this,se=!1,ce=null,le=null,ue=null,de=null;this._outputColorSpace=Ke;let fe=0,pe=0,me=null,he=-1,ge=null,_e=new rn,ve=new rn,ye=null,be=new L(0),xe=0,Se=t.width,Ce=t.height,we=1,Te=null,Ee=null,De=new rn(0,0,Se,Ce),Oe=new rn(0,0,Se,Ce),ke=!1,Ae=new Ei,je=!1,Me=!1,Ne=new I,Pe=new F,Fe=new rn,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Re(){return me===null?we:1}let A=n;function ze(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r185`),t.addEventListener(`webglcontextlost`,ht,!1),t.addEventListener(`webglcontextrestored`,gt,!1),t.addEventListener(`webglcontextcreationerror`,_t,!1),A===null){let t=`webgl2`;if(A=ze(t,e),A===null)throw ze(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}}catch(e){throw N(`WebGLRenderer: `+e.message),e}let Be,Ve,j,He,Ue,We,Ge,qe,Je,Ye,Xe,Ze,Qe,et,tt,nt,it,ot,st,lt,ut,dt,ft;function pt(){Be=new Cs(A),Be.init(),ut=new ql(A,Be),Ve=new $o(A,Be,e,ut),j=new Gl(A,Be),Ve.reversedDepthBuffer&&p&&j.buffers.depth.setReversed(!0),le=A.createFramebuffer(),ue=A.createFramebuffer(),de=A.createFramebuffer(),He=new Es(A),Ue=new Tl,We=new Kl(A,Be,j,Ue,Ve,ut,He),Ge=new Ss(k),qe=new Wo(A),dt=new Zo(A,qe),Je=new ws(A,qe,He,dt),Ye=new Os(A,Je,qe,dt,He),ot=new Ds(A,Ve,We),tt=new es(Ue),Xe=new wl(k,Ge,Be,Ve,dt,tt),Ze=new eu(k,Ue),Qe=new kl,et=new Il(Be),it=new Xo(k,Ge,j,Ye,_,s),nt=new Wl(k,Ye,Ve),ft=new tu(A,He,Ve,j),st=new Qo(A,Be,He),lt=new Ts(A,Be,He),He.programs=Xe.programs,k.capabilities=Ve,k.extensions=Be,k.properties=Ue,k.renderLists=Qe,k.shadowMap=nt,k.state=j,k.info=He}pt(),S!==1009&&(oe=new As(S,t.width,t.height,o,r,i));let mt=new Zl(k,A);this.xr=mt,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(e){e!==void 0&&(we=e,this.setSize(Se,Ce,!1))},this.getSize=function(e){return e.set(Se,Ce)},this.setSize=function(e,n,r=!0){if(mt.isPresenting){M(`WebGLRenderer: Can't change size while VR device is presenting.`);return}Se=e,Ce=n,t.width=Math.floor(e*we),t.height=Math.floor(n*we),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),oe!==null&&oe.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.getDrawingBufferSize=function(e){return e.set(Se*we,Ce*we).floor()},this.setDrawingBufferSize=function(e,n,r){Se=e,Ce=n,we=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009){N(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);return}if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){M(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}oe.setEffects(e||[])},this.getCurrentViewport=function(e){return e.copy(_e)},this.getViewport=function(e){return e.copy(De)},this.setViewport=function(e,t,n,r){e.isVector4?De.set(e.x,e.y,e.z,e.w):De.set(e,t,n,r),j.viewport(_e.copy(De).multiplyScalar(we).round())},this.getScissor=function(e){return e.copy(Oe)},this.setScissor=function(e,t,n,r){e.isVector4?Oe.set(e.x,e.y,e.z,e.w):Oe.set(e,t,n,r),j.scissor(ve.copy(Oe).multiplyScalar(we).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(e){j.setScissorTest(ke=e)},this.setOpaqueSort=function(e){Te=e},this.setTransparentSort=function(e){Ee=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(me!==null){let t=me.texture.format;e=C.has(t)}if(e){let e=me.texture.type,t=w.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,A.clearBufferuiv(A.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,A.clearBufferiv(A.COLOR,0,E))}else r|=A.COLOR_BUFFER_BIT}t&&(r|=A.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&A.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ce=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ht,!1),t.removeEventListener(`webglcontextrestored`,gt,!1),t.removeEventListener(`webglcontextcreationerror`,_t,!1),it.dispose(),Qe.dispose(),et.dispose(),Ue.dispose(),Ge.dispose(),Ye.dispose(),dt.dispose(),ft.dispose(),Xe.dispose(),mt.dispose(),mt.removeEventListener(`sessionstart`,wt),mt.removeEventListener(`sessionend`,Tt),Et.stop()};function ht(e){e.preventDefault(),at(`WebGLRenderer: Context Lost.`),se=!0}function gt(){at(`WebGLRenderer: Context Restored.`),se=!1;let e=He.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;pt(),He.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function _t(e){N(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function vt(e){let t=e.target;t.removeEventListener(`dispose`,vt),yt(t)}function yt(e){bt(e),Ue.remove(e)}function bt(e){let t=Ue.get(e).programs;t!==void 0&&(t.forEach(function(e){Xe.releaseProgram(e)}),e.isShaderMaterial&&Xe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ie);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=It(e,t,n,r,i);j.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Je.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;dt.setup(i,r,s,n,c);let h,g=st;if(c!==null&&(h=qe.get(c),g=lt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(j.setLineWidth(r.wireframeLinewidth*Re()),g.setMode(A.LINES)):g.setMode(A.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),j.setLineWidth(e*Re()),i.isLineSegments?g.setMode(A.LINES):i.isLineLoop?g.setMode(A.LINE_LOOP):g.setMode(A.LINE_STRIP)}else i.isPoints?g.setMode(A.POINTS):i.isSprite&&g.setMode(A.TRIANGLES);if(i.isBatchedMesh)if(Be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?qe.get(c).bytesPerElement:1,o=Ue.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(A,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function xt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Mt(e,t,n),e.side=0,e.needsUpdate=!0,Mt(e,t,n),e.side=2):Mt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),D=et.get(n),D.init(t),ae.push(D),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(D.pushLight(e),e.castShadow&&D.pushShadow(e))}),D.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];xt(a,n,e),r.add(a)}else xt(t,n,e),r.add(t)}),D=ae.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){if(r.forEach(function(e){Ue.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0){t(e);return}setTimeout(n,10)}Be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let St=null;function Ct(e){St&&St(e)}function wt(){Et.stop()}function Tt(){Et.start()}let Et=new Uo;Et.setAnimationLoop(Ct),typeof self<`u`&&Et.setContext(self),this.setAnimationLoop=function(e){St=e,mt.setAnimationLoop(e),e===null?Et.stop():Et.start()},mt.addEventListener(`sessionstart`,wt),mt.addEventListener(`sessionend`,Tt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){N(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(se===!0)return;ce!==null&&ce.renderStart(e,t);let n=mt.enabled===!0&&mt.isPresenting===!0,r=oe!==null&&(me===null||n)&&oe.begin(k,me);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(oe===null||oe.isCompositing()===!1)&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(t),t=mt.getCamera()),e.isScene===!0&&e.onBeforeRender(k,e,t,me),D=et.get(e,ae.length),D.init(t),D.state.textureUnits=We.getTextureUnits(),ae.push(D),Ne.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Ae.setFromProjectionMatrix(Ne,$e,t.reversedDepth),Me=this.localClippingEnabled,je=tt.init(this.clippingPlanes,Me),te=Qe.get(e,re.length),te.init(),re.push(te),mt.enabled===!0&&mt.isPresenting===!0){let e=k.xr.getDepthSensingMesh();e!==null&&Dt(e,t,-1/0,k.sortObjects)}Dt(e,t,0,k.sortObjects),te.finish(),k.sortObjects===!0&&te.sort(Te,Ee,t.reversedDepth),Le=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Le&&it.addToRenderList(te,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),je===!0&&tt.beginShadows();let i=D.state.shadowsArray;if(nt.render(i,e,t),je===!0&&tt.endShadows(),(r&&oe.hasRenderPass())===!1){let n=te.opaque,r=te.transmissive;if(D.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];kt(n,r,e,a)}Le&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Ot(te,e,n,n.viewport)}}else r.length>0&&kt(n,r,e,t),Le&&it.render(e),Ot(te,e,t)}me!==null&&pe===0&&(We.updateMultisampleRenderTarget(me),We.updateRenderTargetMipmap(me)),r&&oe.end(k),e.isScene===!0&&e.onAfterRender(k,e,t),dt.resetDefaultState(),he=-1,ge=null,ae.pop(),ae.length>0?(D=ae[ae.length-1],We.setTextureUnits(D.state.textureUnits),je===!0&&tt.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,re.pop(),te=re.length>0?re[re.length-1]:null,ce!==null&&ce.renderEnd()};function Dt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)D.pushLightProbeGrid(e);else if(e.isLight)D.pushLight(e),e.castShadow&&D.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||Ae.intersectsSprite(e)){r&&Fe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ne);let t=Ye.update(e),i=e.material;i.visible&&te.push(e,t,i,n,Fe.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||Ae.intersectsObject(e))){let t=Ye.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Fe.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Fe.copy(e.boundingSphere.center)),Fe.applyMatrix4(e.matrixWorld).applyMatrix4(Ne)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&te.push(e,t,s,n,Fe.z,o)}}else i.visible&&te.push(e,t,i,n,Fe.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Dt(i[e],t,n,r)}function Ot(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;D.setupLightsView(n),je===!0&&tt.setGlobalState(k.clippingPlanes,n),r&&j.viewport(_e.copy(r)),i.length>0&&At(i,t,n),a.length>0&&At(a,t,n),o.length>0&&At(o,t,n),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function kt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[r.id]===void 0){let e=Be.has(`EXT_color_buffer_half_float`)||Be.has(`EXT_color_buffer_float`);D.state.transmissionRenderTarget[r.id]=new on(1,1,{generateMipmaps:!0,type:e?v:d,minFilter:u,samples:Math.max(4,Ve.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let a=D.state.transmissionRenderTarget[r.id],o=r.viewport||_e;a.setSize(o.z*k.transmissionResolutionScale,o.w*k.transmissionResolutionScale);let s=k.getRenderTarget(),c=k.getActiveCubeFace(),l=k.getActiveMipmapLevel();k.setRenderTarget(a),k.getClearColor(be),xe=k.getClearAlpha(),xe<1&&k.setClearColor(16777215,.5),k.clear(),Le&&it.render(n);let f=k.toneMapping;k.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),D.setupLightsView(r),je===!0&&tt.setGlobalState(k.clippingPlanes,r),At(e,n,r),We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a),Be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,jt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(We.updateMultisampleRenderTarget(a),We.updateRenderTargetMipmap(a))}k.setRenderTarget(s,c,l),k.setClearColor(be,xe),p!==void 0&&(r.viewport=p),k.toneMapping=f}function At(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&jt(o,t,n,s,l,c)}}function jt(e,t,n,r,i,a){e.onBeforeRender(k,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(k,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,k.renderBufferDirect(n,t,r,i,e,a),i.side=2):k.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(k,t,n,r,i,a)}function Mt(e,t,n){t.isScene!==!0&&(t=Ie);let r=Ue.get(e),i=D.state.lights,a=D.state.shadowsArray,o=i.state.version,s=Xe.getParameters(e,i.state,a,t,n,D.state.lightProbeGridArray),c=Xe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ge.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,vt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Pt(e,s),d}else s.uniforms=Xe.getUniforms(e),ce!==null&&e.isNodeMaterial&&ce.build(e,n,s),e.onBeforeCompile(s,k),d=Xe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=tt.uniform),Pt(e,s),r.needsLights=P(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=D.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Nt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Pt(e,t){let n=Ue.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ft(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];ee.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(ee))return n}return null}function It(e,t,n,r,i){t.isScene!==!0&&(t=Ie),We.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=me===null?k.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:Kt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Ge.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(h=k.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=Ue.get(r),y=D.state.lights;if(je===!0&&(Me===!0||e!==ge)){let t=e===ge&&r.id===he;tt.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==tt.numPlanes||v.numIntersection!==tt.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=D.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=Mt(r,t,i),ce&&r.isNodeMaterial&&ce.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(j.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==he&&(he=r.id,C=!0),v.needsLights){let e=Ft(D.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||ge!==e){j.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(A,`projectionMatrix`,e.projectionMatrix),T.setValue(A,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(A,Pe.setFromMatrixPosition(e.matrixWorld)),Ve.logarithmicDepthBuffer&&T.setValue(A,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(A,`isOrthographic`,e.isOrthographicCamera===!0),ge!==e&&(ge=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(A,`directionalShadowMap`,y.state.directionalShadowMap,We),y.state.spotShadowMap.length>0&&T.setValue(A,`spotShadowMap`,y.state.spotShadowMap,We),y.state.pointShadowMap.length>0&&T.setValue(A,`pointShadowMap`,y.state.pointShadowMap,We)),i.isSkinnedMesh){T.setOptional(A,i,`bindMatrix`),T.setOptional(A,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(A,`boneTexture`,e.boneTexture,We))}i.isBatchedMesh&&(T.setOptional(A,i,`batchingTexture`),T.setValue(A,`batchingTexture`,i._matricesTexture,We),T.setOptional(A,i,`batchingIdTexture`),T.setValue(A,`batchingIdTexture`,i._indirectTexture,We),T.setOptional(A,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(A,`batchingColorTexture`,i._colorsTexture,We));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&ot.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(A,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=iu()),C){if(T.setValue(A,`toneMappingExposure`,k.toneMappingExposure),v.needsLights&&Lt(E,w),a&&r.fog===!0&&Ze.refreshFogUniforms(E,a),Ze.refreshMaterialUniforms(E,r,we,Ce,D.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Lc.upload(A,Nt(v),E,We)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lc.upload(A,Nt(v),E,We),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(A,`center`,i.center),T.setValue(A,`modelViewMatrix`,i.modelViewMatrix),T.setValue(A,`normalMatrix`,i.normalMatrix),T.setValue(A,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ft.update(n,x),ft.bind(n,x)}}return x}function Lt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function P(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return pe},this.getRenderTarget=function(){return me},this.setRenderTargetTextures=function(e,t,n){let r=Ue.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),Ue.get(e.texture).__webglTexture=t,Ue.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=Ue.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){me=e,fe=t,pe=n;let r=null,i=!1,a=!1;if(e){let o=Ue.get(e);if(o.__useDefaultFramebuffer!==void 0){j.bindFramebuffer(A.FRAMEBUFFER,o.__webglFramebuffer),_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest,j.viewport(_e),j.scissor(ve),j.setScissorTest(ye),he=-1;return}if(o.__webglFramebuffer===void 0)We.setupRenderTarget(e);else if(o.__hasExternalTextures)We.rebindTextures(e,Ue.get(e.texture).__webglTexture,Ue.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&Ue.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);We.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=Ue.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&We.useMultisampledRTT(e)===!1?Ue.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,_e.copy(e.viewport),ve.copy(e.scissor),ye=e.scissorTest}else _e.copy(De).multiplyScalar(we).floor(),ve.copy(Oe).multiplyScalar(we).floor(),ye=ke;if(n!==0&&(r=le),j.bindFramebuffer(A.FRAMEBUFFER,r)&&j.drawBuffers(e,r),j.viewport(_e),j.scissor(ve),j.setScissorTest(ye),i){let r=Ue.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=Ue.get(e.textures[t]);A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=Ue.get(e.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,t.__webglTexture,n)}he=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){j.bindFramebuffer(A.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),!Ve.textureFormatReadable(c)){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ve.textureTypeReadable(l)){N(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&A.readPixels(t,n,r,i,ut.convert(c),ut.convert(l),a)}finally{let e=me===null?null:Ue.get(me).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=Ue.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c)if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){j.bindFramebuffer(A.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&A.readBuffer(A.COLOR_ATTACHMENT0+s),!Ve.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ve.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.bufferData(A.PIXEL_PACK_BUFFER,a.byteLength,A.STREAM_READ),A.readPixels(t,n,r,i,ut.convert(l),ut.convert(u),0);let f=me===null?null:Ue.get(me).__webglFramebuffer;j.bindFramebuffer(A.FRAMEBUFFER,f);let p=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await ct(A,p,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,d),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,a),A.deleteBuffer(d),A.deleteSync(p),a}else throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;We.setTexture2D(e,0),A.copyTexSubImage2D(A.TEXTURE_2D,n,0,0,o,s,i,a),j.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ut.convert(t.format),_=ut.convert(t.type),v;t.isData3DTexture?(We.setTexture3D(t,0),v=A.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(We.setTexture2DArray(t,0),v=A.TEXTURE_2D_ARRAY):(We.setTexture2D(t,0),v=A.TEXTURE_2D),j.activeTexture(A.TEXTURE0),j.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,t.flipY),j.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),j.pixelStorei(A.UNPACK_ALIGNMENT,t.unpackAlignment);let y=j.getParameter(A.UNPACK_ROW_LENGTH),b=j.getParameter(A.UNPACK_IMAGE_HEIGHT),x=j.getParameter(A.UNPACK_SKIP_PIXELS),S=j.getParameter(A.UNPACK_SKIP_ROWS),C=j.getParameter(A.UNPACK_SKIP_IMAGES);j.pixelStorei(A.UNPACK_ROW_LENGTH,h.width),j.pixelStorei(A.UNPACK_IMAGE_HEIGHT,h.height),j.pixelStorei(A.UNPACK_SKIP_PIXELS,l),j.pixelStorei(A.UNPACK_SKIP_ROWS,u),j.pixelStorei(A.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=Ue.get(e),r=Ue.get(t),h=Ue.get(n.__renderTarget),g=Ue.get(r.__renderTarget);j.bindFramebuffer(A.READ_FRAMEBUFFER,h.__webglFramebuffer),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ue.get(e).__webglTexture,i,d+n),A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,Ue.get(t).__webglTexture,a,m+n)),A.blitFramebuffer(l,u,o,s,f,p,o,s,A.DEPTH_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||Ue.has(e)){let n=Ue.get(e),r=Ue.get(t);j.bindFramebuffer(A.READ_FRAMEBUFFER,ue),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,de);for(let e=0;e<c;e++)w?A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):A.framebufferTexture2D(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,n.__webglTexture,i),T?A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):A.framebufferTexture2D(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_2D,r.__webglTexture,a),i===0?T?A.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):A.copyTexSubImage2D(v,a,f,p,l,u,o,s):A.blitFramebuffer(l,u,o,s,f,p,o,s,A.COLOR_BUFFER_BIT,A.NEAREST);j.bindFramebuffer(A.READ_FRAMEBUFFER,null),j.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?A.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):A.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):A.texSubImage2D(A.TEXTURE_2D,a,f,p,o,s,g,_,h);j.pixelStorei(A.UNPACK_ROW_LENGTH,y),j.pixelStorei(A.UNPACK_IMAGE_HEIGHT,b),j.pixelStorei(A.UNPACK_SKIP_PIXELS,x),j.pixelStorei(A.UNPACK_SKIP_ROWS,S),j.pixelStorei(A.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&A.generateMipmap(v),j.unbindTexture()},this.initRenderTarget=function(e){Ue.get(e).__webglFramebuffer===void 0&&We.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?We.setTextureCube(e,0):e.isData3DTexture?We.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?We.setTexture2DArray(e,0):We.setTexture2D(e,0),j.unbindTexture()},this.resetState=function(){fe=0,pe=0,me=null,j.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return $e}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Kt._getUnpackColorSpace()}},ou={type:`change`},su={type:`start`},cu={type:`end`},lu=new qr,uu=new Si,du=Math.cos(70*Lt.DEG2RAD),fu=new F,pu=2*Math.PI,mu={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hu=1e-6,gu=class extends Bo{constructor(n,r=null){super(n,r),this.state=mu.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:e.ROTATE,MIDDLE:e.DOLLY,RIGHT:e.PAN},this.touches={ONE:t.ROTATE,TWO:t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new Rt,this._lastTargetPosition=new F,this._quat=new Rt().setFromUnitVectors(n.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new zo,this._sphericalDelta=new zo,this._scale=1,this._panOffset=new F,this._rotateStart=new P,this._rotateEnd=new P,this._rotateDelta=new P,this._panStart=new P,this._panEnd=new P,this._panDelta=new P,this._dollyStart=new P,this._dollyEnd=new P,this._dollyDelta=new P,this._dollyDirection=new F,this._mouse=new P,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vu.bind(this),this._onPointerDown=_u.bind(this),this._onPointerUp=yu.bind(this),this._onContextMenu=Eu.bind(this),this._onMouseWheel=Su.bind(this),this._onKeyDown=Cu.bind(this),this._onTouchStart=wu.bind(this),this._onTouchMove=Tu.bind(this),this._onMouseDown=bu.bind(this),this._onMouseMove=xu.bind(this),this._interceptControlDown=Du.bind(this),this._interceptControlUp=Ou.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=``}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ou),this.update(),this.state=mu.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;fu.copy(t).sub(this.target),fu.applyQuaternion(this._quat),this._spherical.setFromVector3(fu),this.autoRotate&&this.state===mu.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=pu:n>Math.PI&&(n-=pu),r<-Math.PI?r+=pu:r>Math.PI&&(r-=pu),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(fu.setFromSpherical(this._spherical),fu.applyQuaternion(this._quatInverse),t.copy(this.target).add(fu),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=fu.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new F(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new F(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=fu.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(lu.origin.copy(this.object.position),lu.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(lu.direction))<du?this.object.lookAt(this.target):(uu.setFromNormalAndCoplanarPoint(this.object.up,this.target),lu.intersectPlane(uu,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>hu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hu||this._lastTargetPosition.distanceToSquared(this.target)>hu?(this.dispatchEvent(ou),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?pu/60/60*this.autoRotateSpeed:pu/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){fu.setFromMatrixColumn(t,0),fu.multiplyScalar(-e),this._panOffset.add(fu)}_panUp(e,t){this.screenSpacePanning===!0?fu.setFromMatrixColumn(t,1):(fu.setFromMatrixColumn(t,0),fu.crossVectors(this.object.up,fu)),fu.multiplyScalar(e),this._panOffset.add(fu)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;fu.copy(r).sub(this.target);let i=fu.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pu*this._rotateDelta.x/t.clientHeight),this._rotateUp(pu*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(pu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-pu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(pu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-pu*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(pu*this._rotateDelta.x/t.clientHeight),this._rotateUp(pu*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new P,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function _u(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),!this._isTrackingPointer(e)&&(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function vu(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function yu(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(cu),this.state=mu.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function bu(t){let n;switch(t.button){case 0:n=this.mouseButtons.LEFT;break;case 1:n=this.mouseButtons.MIDDLE;break;case 2:n=this.mouseButtons.RIGHT;break;default:n=-1}switch(n){case e.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=mu.DOLLY;break;case e.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=mu.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=mu.ROTATE}break;case e.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=mu.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=mu.PAN}break;default:this.state=mu.NONE}this.state!==mu.NONE&&this.dispatchEvent(su)}function xu(e){switch(this.state){case mu.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case mu.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case mu.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function Su(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===mu.NONE&&(e.preventDefault(),this.dispatchEvent(su),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(cu))}function Cu(e){this.enabled!==!1&&this._handleKeyDown(e)}function wu(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case t.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(e),this.state=mu.TOUCH_ROTATE;break;case t.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(e),this.state=mu.TOUCH_PAN;break;default:this.state=mu.NONE}break;case 2:switch(this.touches.TWO){case t.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=mu.TOUCH_DOLLY_PAN;break;case t.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=mu.TOUCH_DOLLY_ROTATE;break;default:this.state=mu.NONE}break;default:this.state=mu.NONE}this.state!==mu.NONE&&this.dispatchEvent(su)}function Tu(e){switch(this._trackPointer(e),this.state){case mu.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case mu.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case mu.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case mu.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=mu.NONE}}function Eu(e){this.enabled!==!1&&e.preventDefault()}function Du(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function Ou(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var B={origin:[0,62,0],interior:{x:60,y:40,z:30},wallT:2.2,combCount:3,combSpacing:10,combW:54,combH:34,combTop:38,cellPitch:1.35,cellDepth:2.9,midribT:.35,entrance:{w:22,h:2.6,z:0},landing:26,standH:62},ku={groundR:4200,fogNear:900,fogFar:5200,foragingRange:[320,2300],dcaCenter:[900,900,-1400],dcaRadius:260},Au={startDay:118,startHour:7.7,defaultSpeed:10,visualSpeedCap:6},ju={QUEEN:`queen`,WORKER:`worker`,DRONE:`drone`},Mu={queen:{cn:`蜂王`,sci:`Apis mellifera ♀ (regina)`,icon:`👑`,bodyLen:5},worker:{cn:`工蜂`,sci:`Apis mellifera ♀ (worker)`,icon:`🐝`,bodyLen:3.2},drone:{cn:`雄蜂`,sci:`Apis mellifera ♂ (drone)`,icon:`🪰`,bodyLen:4}},Nu={worker:{egg:3,larva:9,capped:21},queen:{egg:3,larva:8.5,capped:16},drone:{egg:3,larva:9.5,capped:24}},Pu=[{task:`clean`,from:0,to:3,cn:`清理蜂`,desc:`清理并抛光巢房，为蜂王产卵做准备`},{task:`nurse`,from:3,to:12,cn:`哺育蜂`,desc:`咽下腺分泌蜂王浆，饲喂幼虫与蜂王`},{task:`attend`,from:5,to:14,cn:`侍从蜂`,desc:`围绕蜂王，梳理、饲喂并传递蜂王信息素`},{task:`build`,from:12,to:18,cn:`造脾蜂`,desc:`腹部蜡腺泌蜡，营造六角形巢房`},{task:`receive`,from:12,to:18,cn:`内勤蜂`,desc:`接收采集蜂的花蜜，酿造并封盖成熟蜜`},{task:`undertake`,from:14,to:20,cn:`清尸蜂`,desc:`把死蜂与病虫尸体搬出巢外`},{task:`fan`,from:12,to:20,cn:`扇风蜂`,desc:`振翅通风，控温控湿，蒸发蜜中水分`},{task:`guard`,from:18,to:22,cn:`守卫蜂`,desc:`守在巢门辨识气味，驱赶盗蜂与天敌`},{task:`forage`,from:21,to:999,cn:`采集蜂`,desc:`外出采集花蜜、花粉、水和蜂胶`}],Fu=Object.fromEntries(Pu.map(e=>[e.task,e]));Object.assign(Fu,{scout:{task:`scout`,cn:`侦察蜂`,desc:`独立搜索新的蜜源与蜂巢地点`},queen:{task:`queen`,cn:`产卵`,desc:`巡视巢脾、测量巢房、逐房产卵`},drone:{task:`drone`,cn:`雄蜂`,desc:`不参与劳作，只在午后飞往集结区等待处女王`},idle:{task:`idle`,cn:`待命`,desc:`静止储备体力（蜂群中约 1/3 的蜜蜂随时处于休息状态）`},cluster:{task:`cluster`,cn:`结团`,desc:`低温时抱团震颤产热，维持蜂团核心温度`}});var Iu={clean:`#8fb0c9`,nurse:`#7dd67d`,attend:`#ff9ecd`,build:`#f0d8a8`,receive:`#ffd76e`,undertake:`#9d8ba0`,fan:`#8fe0e8`,guard:`#ff8a5c`,forage:`#f5a623`,scout:`#ffe08a`,idle:`#6e6152`,cluster:`#a0c4ff`},Lu={honeyStomach:.05,pollenBasket:.018,nectarToHoney:.36,honeyPerCell:.42,pollenPerCell:.2,waxCostHoney:.085,adultEat:.009,foragerEat:.03,larvaHoney:.02,larvaPollen:.005,queenLarvaBoost:3.2,nursePerLarva:.9,maxLayPerDay:34,broodTempIdeal:34.7,broodTempRange:[33.5,36],forageMinTemp:10.5,clusterTemp:8},Ru={workerSummer:[26,42],workerWinter:[130,200],drone:[30,55],queen:[700,1500]},zu={roundMax:520,waggleBase:.55,wagglePerUnit:.0011,angleNoise:13*Math.PI/180,distNoise:.1,followRadius:9,minProfitToDance:.34,circuitsMax:42},Bu={virginFlightAgeMin:6,virginFlightAgeMax:13,droneMatureAge:12,flightWindow:[13,17.2],minTemp:18,targetMates:14,layDelay:2.5,foreignDrones:34},Vu={popThreshold:420,crowdingThreshold:.88,queenCellDays:8,leaveFraction:.58},Hu={maxBees:760,maxForeign:40},Uu=[{id:`dandelion`,cn:`蒲公英`,color:`#ffd633`,center:`#f2a300`,petal:`ray`,bloom:[75,165],nectar:.9,sugar:.36,pollen:1,h:20,headR:3.6},{id:`clover`,cn:`白三叶`,color:`#f6f2ea`,center:`#e6dcc4`,petal:`ball`,bloom:[130,250],nectar:1.25,sugar:.4,pollen:.55,h:17,headR:2.5},{id:`rape`,cn:`油菜`,color:`#ffe14d`,center:`#f5c400`,petal:`cross`,bloom:[85,135],nectar:1.5,sugar:.42,pollen:1.35,h:36,headR:3.3},{id:`lavender`,cn:`薰衣草`,color:`#a288d9`,center:`#7c63b8`,petal:`spike`,bloom:[165,245],nectar:1.1,sugar:.46,pollen:.4,h:32,headR:1.7},{id:`apple`,cn:`苹果花`,color:`#ffe9ef`,center:`#f7d774`,petal:`disc`,bloom:[95,125],nectar:1.35,sugar:.3,pollen:1.2,h:13,headR:3.6},{id:`sunflower`,cn:`向日葵`,color:`#ffc21f`,center:`#6b4a1c`,petal:`ray`,bloom:[190,265],nectar:.85,sugar:.44,pollen:1.6,h:72,headR:10.5},{id:`aster`,cn:`紫菀`,color:`#b48ce0`,center:`#ffd24d`,petal:`ray`,bloom:[235,300],nectar:.75,sugar:.38,pollen:.8,h:27,headR:3.6}],Wu=[{id:`daisy`,cn:`雏菊`,h:21,headR:3.3,bloom:[70,300],count:1100,patchy:.5},{id:`poppy`,cn:`虞美人`,h:34,headR:5.2,bloom:[92,225],count:420,patchy:.56},{id:`cornflower`,cn:`矢车菊`,h:33,headR:3.7,bloom:[98,250],count:520,patchy:.55}],Gu=[{id:`spring`,cn:`春`,from:60,to:151,badge:``},{id:`summer`,cn:`夏`,from:152,to:243,badge:`summer`},{id:`autumn`,cn:`秋`,from:244,to:334,badge:`autumn`},{id:`winter`,cn:`冬`,from:335,to:59,badge:`winter`}];function Ku(e){let t=((e-1)%365+365)%365+1;return t>=60&&t<=151?Gu[0]:t>=152&&t<=243?Gu[1]:t>=244&&t<=334?Gu[2]:Gu[3]}var qu={chitinDark:2365968,chitinMid:5978648,bandAmber:13800238,bandLight:15250517,fuzzThorax:12160850,fuzzYoung:14729617,eye:1314828,wing:14674160,queenBody:11032346,droneBody:4862230,larva:16183264,egg:16513006,waxNew:14994844,waxOld:13214310,cappedBrood:13213802,cappedHoney:16115392,nectar:15775306,honey:14257951,pollenColors:[15909693,14715434,14209610,12872239,15720608,10467386]},V=Math.PI*2,Ju=Math.PI/180,H=(e,t,n)=>e<t?t:e>n?n:e,U=(e,t,n)=>e+(t-e)*n,W=(e,t,n)=>{let r=H((n-e)/(t-e||1e-9),0,1);return r*r*(3-2*r)},Yu=(e,t,n,r)=>U(e,t,1-Math.exp(-n*r)),Xu=e=>(e=(e+Math.PI)%V,e<0&&(e+=V),e-Math.PI),Zu=class{constructor(e=2654435769){this.s=e>>>0}next(){this.s=this.s+1831565813>>>0;let e=this.s;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}range(e,t){return e+this.next()*(t-e)}int(e,t){return Math.floor(this.range(e,t+1))}pick(e){return e[Math.floor(this.next()*e.length)]}chance(e){return this.next()<e}sign(){return this.next()<.5?-1:1}gauss(e=0,t=1){let n=0,r=0;for(;n===0;)n=this.next();for(;r===0;)r=this.next();return e+t*Math.sqrt(-2*Math.log(n))*Math.cos(V*r)}inDisk(){let e=Math.sqrt(this.next()),t=this.next()*V;return[Math.cos(t)*e,Math.sin(t)*e]}},G=new Zu(20260802);function Qu(e,t,n=1337){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=(e,t)=>{let r=e*374761393+t*668265263+n*1274126177|0;return r=(r^r>>>13)*1274126177,((r^r>>>16)>>>0)/4294967296},c=a*a*(3-2*a),l=o*o*(3-2*o);return U(U(s(r,i),s(r+1,i),c),U(s(r,i+1),s(r+1,i+1),c),l)}function $u(e,t,n=3,r=7){let i=0,a=.5,o=1;for(let s=0;s<n;s++)i+=a*Qu(e*o,t*o,r+s*91),a*=.5,o*=2;return i}function ed(e){let t=Math.floor(e*1440)%1440,n=Math.floor(t/60),r=t%60;return`${String(n).padStart(2,`0`)}:${String(r).padStart(2,`0`)}`}function td(e,t=0){return isFinite(e)?Math.abs(e)>=1e3&&t===0?Math.round(e).toLocaleString(`zh-CN`):e.toFixed(t):`—`}var K={uTime:{value:0},uWind:{value:new rn(.86,.5,.5,0)},uSunDir:{value:new F(0,1,0)},uSunCol:{value:new L(1,1,1)},uSkyLut:{value:null},uTerrain:{value:null},uTerrainSize:{value:12e3},uSnow:{value:0},uWet:{value:0},uSeason:{value:new rn(1,0,0,0)},uBeeVis:{value:0},uDay:{value:1},uPusher:{value:new rn(0,-999,0,1)}},nd=`
float h11(float p){ p=fract(p*.1031); p*=p+33.33; p*=p+p; return fract(p); }
float h12(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
vec2 h22(vec2 p){ vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)); p3+=dot(p3,p3.yzx+33.33); return fract((p3.xx+p3.yz)*p3.zy); }
float h13(vec3 p3){ p3=fract(p3*.1031); p3+=dot(p3,p3.zyx+31.32); return fract((p3.x+p3.y)*p3.z); }
vec3 h33(vec3 p3){ p3=fract(p3*vec3(.1031,.1030,.0973)); p3+=dot(p3,p3.yxz+33.33); return fract((p3.xxy+p3.yxx)*p3.zyx); }
float vn2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h12(i),h12(i+vec2(1,0)),f.x),mix(h12(i+vec2(0,1)),h12(i+vec2(1,1)),f.x),f.y); }
float vn3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z); }
float fbm2(vec2 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn2(p); p=p*2.03+17.1; a*=.5; } return s; }
float fbm3(vec3 p){ float s=0.,a=.5; for(int i=0;i<4;i++){ s+=a*vn3(p); p=p*2.03+17.1; a*=.5; } return s; }
float worley2(vec2 p){ vec2 i=floor(p),f=fract(p); float d=1.; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 g=vec2(x,y); vec2 r=g+h22(i+g)-f; d=min(d,dot(r,r)); } return sqrt(d); }
/* 六边形晶格：xy = 到格心的向量，z = 到格边的距离 */
vec3 hexGrid(vec2 p){ const vec2 s=vec2(1.,1.7320508); vec4 hc=floor(vec4(p,p-vec2(.5,1.))/s.xyxy)+.5;
  vec4 h=vec4(p-hc.xy*s,p-(hc.zw+.5)*s); vec2 q=dot(h.xy,h.xy)<dot(h.zw,h.zw)?h.xy:h.zw; vec2 a=abs(q);
  return vec3(q,.5-max(dot(a,s*.5),a.x)); }
`,rd=`
uniform float uTime; uniform vec4 uWind;
vec2 windAt(vec2 p){
  float t=uWind.w; float a=dot(p,uWind.xy); float b=dot(p,vec2(-uWind.y,uWind.x));
  float g=sin(a*.0085-t*1.5+sin(b*.006)*1.3)*.55+sin(a*.027-t*2.9+b*.013)*.28+sin(b*.041+t*3.7+a*.05)*.17;
  return uWind.xy*(.32+.68*g)*uWind.z+vec2(-uWind.y,uWind.x)*sin(b*.05+t*2.3+a*.02)*.16*uWind.z;
}`;function id(e,t,n){let r=K.uWind.value,i=r.w,a=e*r.x+t*r.y,o=-e*r.y+t*r.x,s=(.32+.68*(Math.sin(a*.0085-i*1.5+Math.sin(o*.006)*1.3)*.55+Math.sin(a*.027-i*2.9+o*.013)*.28+Math.sin(o*.041+i*3.7+a*.05)*.17))*r.z,c=Math.sin(o*.05+i*2.3+a*.02)*.16*r.z;return n.x=r.x*s-r.y*c,n.y=r.y*s+r.x*c,n}var ad=`
uniform sampler2D uTerrain; uniform float uTerrainSize;
vec4 terrainAt(vec2 xz){ return texture2D(uTerrain, xz/uTerrainSize+.5); }`,od=`
uniform sampler2D uSkyLut; uniform vec3 uSunDir;
vec3 skyLut(vec3 d){
  float az=atan(d.z,d.x)-atan(uSunDir.z,uSunDir.x);
  float u=az/6.2831853+.5; float e=asin(clamp(d.y,-1.,1.))/1.5707963;
  float v=.5+.5*sign(e)*sqrt(abs(e));
  return texture2D(uSkyLut,vec2(fract(u),v)).rgb;
}`,sd=`
/* 逐像素前向差分的凹凸：在相邻像素位置真正求值，不受 2×2 像素块导数的马赛克影响 */
float vnw(vec3 p,float w){ return w>.85?.5:mix(vn3(p),.5,smoothstep(.28,.85,w)); }
#define BUMPF(H,AMP) { vec3 bX=dFdx(vW),bY=dFdy(vW); float bw=length(bX)+length(bY); float b0=H(vW,bw),b1=H(vW+bX,bw)-b0,b2=H(vW+bY,bw)-b0; vec3 sx=dFdx(-vViewPosition),sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal),r2=cross(normal,sx); float dt_=dot(sx,r1); normal=normalize(abs(dt_)*normal-(AMP)*sign(dt_)*(b1*r1+b2*r2)+1e-9*normal); }
float vnf(vec3 p){ float w=length(fwidth(p)); return w>.85?.5:mix(vn3(p),.5,smoothstep(.28,.85,w)); }
vec3 bumpN(vec3 N, vec3 vp, float h, float s){
  vec3 sx=dFdx(vp), sy=dFdy(vp); float hx=dFdx(h), hy=dFdy(h);
  vec3 r1=cross(sy,N), r2=cross(N,sx); float det=dot(sx,r1);
  vec3 g=sign(det)*(hx*r1+hy*r2); return normalize(abs(det)*N-s*g+1e-9*N);
}`,cd=e=>`#include <${e}>`;function ld(e,t,n){let r=t.vMain||``,i=t.vWorld||``,a=e.replace(cd(`common`),`${cd(`common`)}
    ${n?`#define DEPTH_PASS`:`varying vec3 vW; varying vec3 vL;`}
    ${t.vPars||``}`);return a=n||t.basic?a.replace(cd(`begin_vertex`),`vec3 pP=position; vec3 objectNormal=normal; vec4 pTint=vec4(1.);
      ${r}
      vec3 transformed=pP; ${n?``:`vL=position;`}`):a.replace(cd(`beginnormal_vertex`),`vec3 pP=position; vec3 objectNormal=normal; vec4 pTint=vec4(1.);
      ${r}`).replace(cd(`begin_vertex`),`vec3 transformed=pP; vL=position;`),a=a.replace(cd(`project_vertex`),`
      vec4 mvPosition=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        mvPosition=instanceMatrix*mvPosition;
      #endif
      vec3 pW=(modelMatrix*mvPosition).xyz;
      ${i}
      mvPosition=viewMatrix*vec4(pW,1.);
      gl_Position=projectionMatrix*mvPosition;
      ${n?``:`vW=pW;`}
      ${t.vEnd&&!n?t.vEnd:``}`).replace(cd(`worldpos_vertex`),`vec4 worldPosition=vec4(pW,1.);`),a}function ud(e,t){return e.replace(cd(`common`),`${cd(`common`)}
      varying vec3 vW; varying vec3 vL;
      ${nd}${sd}
      ${t.fPars||``}`).replace(cd(`color_fragment`),`${cd(`color_fragment`)}\n${t.fColor||``}`).replace(cd(`roughnessmap_fragment`),`${cd(`roughnessmap_fragment`)}\n${t.fRough||``}`).replace(cd(`metalnessmap_fragment`),`${cd(`metalnessmap_fragment`)}\n${t.fMetal||``}`).replace(cd(`normal_fragment_maps`),`${cd(`normal_fragment_maps`)}\n${t.fNormal||``}`).replace(cd(`lights_fragment_end`),`${cd(`lights_fragment_end`)}\n${t.fLight||``}`).replace(cd(`opaque_fragment`),`${t.fEnd||``}\n${cd(`opaque_fragment`)}`)}var dd=0;function fd(e,t){let n=`bk${dd++}`,r=t.uniforms||{},i=e=>{for(let t in K)e.uniforms[t]=K[t];for(let t in r)e.uniforms[t]=r[t]};e.onBeforeCompile=e=>{i(e),e.vertexShader=ld(e.vertexShader,t,!1),e.fragmentShader=ud(e.fragmentShader,t)},e.customProgramCacheKey=()=>n;let a=null;return t.depth!==!1&&(a=new Fa({side:t.depthSide??e.side}),t.depthMap&&(a.map=t.depthMap,a.alphaTest=t.depthAlphaTest??.5),a.onBeforeCompile=e=>{i(e),e.vertexShader=ld(e.vertexShader,t,!0)},a.customProgramCacheKey=()=>n+`d`),e.userData.depth=a,{material:e,depth:a}}var pd=(e,t=`diffuseColor.rgb`)=>`
#if NUM_DIR_LIGHTS > 0
{ float bl=max(dot(-normal,directLight.direction),0.);
  float fw=pow(max(dot(-geometryViewDir,directLight.direction),0.),6.);
  reflectedLight.directDiffuse+=directLight.color*(${t})*(bl*.55+fw*.9)*float(${e})*.3183; }
#endif`,md=new ho(-1,1,1,-1,0,1),hd=new Lr;hd.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),hd.setAttribute(`uv`,new R([0,2,0,0,2,0],2));var gd=new oi(hd);gd.frustumCulled=!1;function _d(e,t,n){gd.material=t,e.setRenderTarget(n),e.render(gd,md)}function vd(e,t={},n={}){return new ja({uniforms:t,fragmentShader:e,vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }`,depthTest:!1,depthWrite:!1,toneMapped:!1,...n})}var yd={ultra:{cn:`极致`,msaa:4,aoScale:.5,dofTaps:96,dofMax:46,cloudW:2048,beeHi:1,fur:1,grass:1,grassShadow:!0,foliage:1,wild:1,shadow:4096,maxPx:42e5,min:.6},high:{cn:`高`,msaa:4,aoScale:.5,dofTaps:72,dofMax:40,cloudW:2048,beeHi:.7,fur:.75,grass:.7,grassShadow:!1,foliage:.85,wild:.85,shadow:4096,maxPx:26e5,min:.55},medium:{cn:`中`,msaa:2,aoScale:.5,dofTaps:48,dofMax:30,cloudW:1024,beeHi:.4,fur:.5,grass:.4,grassShadow:!1,foliage:.6,wild:.6,shadow:2048,maxPx:16e5,min:.5},low:{cn:`低`,msaa:0,aoScale:.4,dofTaps:32,dofMax:20,cloudW:1024,beeHi:.25,fur:.3,grass:.2,grassShadow:!1,foliage:.4,wild:.4,shadow:1024,maxPx:9e5,min:.5}};function bd(e){let t=localStorage.getItem(`bee-quality`);if(t&&yd[t])return t;let n=e.getExtension(`WEBGL_debug_renderer_info`),r=n?e.getParameter(n.UNMASKED_RENDERER_WEBGL):``;return/RTX\s*(30[89]|40[789]|50[789])0|RX\s*(69|79|90)\d0|M[1-9]\s*(Max|Ultra)/i.test(r)?`ultra`:/RTX|RX\s*[67]\d{3}|GTX\s*1[068]\d0|Arc|M[1-9]\s*Pro/i.test(r)?`high`:/SwiftShader|llvmpipe|Basic Render/i.test(r)?`low`:`medium`}var xd=`
uniform sampler2D tDepth; uniform vec2 uNF; uniform mat4 uInvProj;
float linD(float z){ return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x)); }
vec3 viewPos(vec2 uv){ float z=texture2D(tDepth,uv).x; vec4 p=uInvProj*vec4(uv*2.-1.,z*2.-1.,1.); return p.xyz/p.w; }
`,Sd=`
varying vec2 vUv; uniform vec2 uPx; uniform float uProjY,uRadius;
${xd}
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){
  float z=texture2D(tDepth,vUv).x; if(z>=.99999){ gl_FragColor=vec4(1.); return; }
  vec3 P=viewPos(vUv);
  vec3 r=viewPos(vUv+vec2(uPx.x,0.))-P,l=P-viewPos(vUv-vec2(uPx.x,0.)); vec3 dx=abs(r.z)<abs(l.z)?r:l;
  vec3 u=viewPos(vUv+vec2(0.,uPx.y))-P,d=P-viewPos(vUv-vec2(0.,uPx.y)); vec3 dy=abs(u.z)<abs(d.z)?u:d;
  vec3 N=normalize(cross(dx,dy)); vec3 V=normalize(-P);
  float rad=uRadius*clamp(-P.z*.045,.35,60.); float pr=min(rad*uProjY/-P.z,.16);
  float ph=ign(gl_FragCoord.xy)*6.2831; float jt=ign(gl_FragCoord.xy+17.3); float occ=0.; const int S=3,K=5;
  for(int s=0;s<S;s++){ float a=ph+float(s)*1.0472; vec2 dir=vec2(cos(a),sin(a)*uPx.y/uPx.x);
    for(int side=0;side<2;side++){ vec2 dd=side==0?dir:-dir; float hor=0.;
      for(int k=0;k<K;k++){ float t=(float(k)+.3+jt*.7)/float(K); vec2 q=vUv+dd*pr*t*t*(uPx.x/uPx.y); vec3 D=viewPos(q)-P; float L=length(D);
        float c=dot(D,N)/max(L,1e-4)-.09; float w=clamp(1.-(L*L)/(rad*rad),0.,1.); hor=max(hor,c*w); }
      occ+=hor; } }
  occ/=float(S*2); gl_FragColor=vec4(.20+.80*pow(clamp(1.-occ*1.45,0.,1.),1.3),linD(z)/uNF.y,0.,1.);
}`,Cd=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uDir;
void main(){ vec2 c=texture2D(tMap,vUv).xy; float s=c.x*.2,w=.2; for(int i=-3;i<=3;i++){ if(i==0)continue; vec2 q=texture2D(tMap,vUv+uDir*float(i)).xy;
  float k=(.18-.03*abs(float(i)))*exp(-abs(q.y-c.y)/max(c.y,1e-6)*28.); s+=q.x*k; w+=k; } gl_FragColor=vec4(s/w,c.y,0.,1.); }`,wd=`
varying vec2 vUv; uniform sampler2D tColor,tAO; uniform mat4 uCamWorld; uniform vec3 uCam,uSunCol; uniform float uHaze,uMist,uAOAmt,uNight;
${xd}${nd}${od}
void main(){
  vec4 col=texture2D(tColor,vUv); float z=texture2D(tDepth,vUv).x; vec3 c=min(col.rgb,vec3(60.));
  /* 个别退化三角形会算出 NaN，若不拦下会被景深和泛光扩散成黑斑 */
  if(any(isnan(col.rgb))||any(isinf(col.rgb))){ c=vec3(0.); float w=0.; for(int i=0;i<8;i++){ vec3 s=texelFetch(tColor,ivec2(gl_FragCoord.xy)+ivec2(i%3-1,i/3-1)*2,0).rgb; if(!any(isnan(s))&&!any(isinf(s))){ c+=min(s,vec3(60.)); w+=1.; } } c/=max(w,1.); }
  c=max(c,vec3(0.));
  if(z<.99999){
    vec3 vp=viewPos(vUv); float L=length(vp); vec3 rd=normalize((uCamWorld*vec4(vp,0.)).xyz); vec3 W=uCam+rd*L;
    float ao=texture2D(tAO,vUv).x; float lum=dot(c,vec3(.3,.6,.1)); ao=mix(ao,1.,smoothstep(1.2,5.,lum)); ao=mix(1.,ao,uAOAmt);
    c*=mix(vec3(ao),vec3(1.),vec3(.16,.08,.05)*(1.-ao)*2.);
    float mu=max(dot(rd,uSunDir),0.);
    vec3 fogC=skyLut(normalize(vec3(rd.x,.035+max(rd.y,0.)*.6,rd.z)))*vec3(1.08,1.02,.93)+uSunCol*(pow(mu,8.)*.05+pow(mu,40.)*.08);
    float f=1.-exp(-pow(L/11000.,1.15)*uHaze);
    /* 贴地晨雾：沿视线对指数高度雾做解析积分，并用噪声撕出丝缕 */
    float hs=85.; float y0=max(uCam.y,0.),y1=max(W.y,0.); float dy=y1-y0; float H=abs(dy)<1.?exp(-y0/hs):hs*(exp(-y0/hs)-exp(-y1/hs))/dy;
    float wisp=.55+.9*fbm2(W.xz*.0022+vec2(uHaze*0.,0.)); float m=1.-exp(-L*max(H,0.)*uMist*.0011*wisp);
    f=clamp(1.-(1.-f)*(1.-m*.88),0.,1.);
    c=mix(c,fogC,f);
  }
  gl_FragColor=vec4(c,1.);
}`,Td=`
varying vec2 vUv; uniform sampler2D tColor,tDepth; void main(){ float z=texture2D(tDepth,vUv).x; vec3 c=texture2D(tColor,vUv).rgb; gl_FragColor=vec4(z>=.99999?min(c,vec3(9.)):vec3(0.),1.); }`,Ed=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uSun; uniform float uLen;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){ vec2 d=(uSun-vUv)*uLen/32.; vec2 p=vUv+d*ign(gl_FragCoord.xy); vec3 s=vec3(0.); float w=1.,tw=0.; for(int i=0;i<32;i++){ s+=texture2D(tMap,p).rgb*w; tw+=w; w*=.955; p+=d; } gl_FragColor=vec4(s/tw,1.); }`,Dd=`
varying vec2 vUv; uniform sampler2D tColor; uniform vec4 uLens; uniform vec2 uPx;
${xd}
float coc(float d){ return clamp((1.-uLens.x/d)*uLens.y,-uLens.z,uLens.z); }
void main(){ vec3 c=vec3(0.); float w=0.; float cc=1e9; for(int i=0;i<4;i++){ vec2 o=vec2(i&1,i>>1)-.5; vec2 u=vUv+o*uPx; vec3 s=min(texture2D(tColor,u).rgb,vec3(30.)); float k=1./(1.+max(s.r,max(s.g,s.b))); c+=s*k; w+=k; }
  float d=linD(texture2D(tDepth,vUv).x); gl_FragColor=vec4(c/w,coc(d)); }`,Od=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uPx; uniform float uMax,uStep;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
void main(){
  vec4 c0=texture2D(tMap,vUv); float cs=abs(c0.a); vec3 col=c0.rgb; float tot=1.; float rs=sqrt(uStep); float near=0.,nt=0.;
  for(float a=ign(gl_FragCoord.xy)*6.2831;rs<uMax;a+=2.39996323){ vec2 uv=vUv+vec2(cos(a),sin(a))*uPx*rs; vec4 s=textureLod(tMap,uv,0.); float ss=abs(s.a);
    if(s.a>c0.a) ss=clamp(ss,0.,cs*2.);
    float sp=.6+uStep*.35/rs; float m=smoothstep(rs-sp,rs+sp,ss); col+=mix(col/tot,s.rgb,m); tot+=1.; if(s.a<-.8&&s.a<c0.a-.5){ near+=m; } nt+=1.; rs+=uStep/rs; }
  gl_FragColor=vec4(col/tot,max(smoothstep(.35,1.3,cs),clamp(near/nt*2.6,0.,1.)));
}`,kd=`
varying vec2 vUv; uniform sampler2D tColor,tDof,tRays; uniform vec2 uPx; uniform float uDof; uniform vec3 uRayCol;
void main(){ vec3 c=texture2D(tColor,vUv).rgb; if(uDof>.5){ vec4 d=vec4(0.); for(int i=0;i<4;i++) d+=texture2D(tDof,vUv+(vec2(i&1,i>>1)-.5)*uPx*1.6); d*=.25; c=mix(c,d.rgb,d.a); }
  c+=texture2D(tRays,vUv).rgb*uRayCol; gl_FragColor=vec4(c,1.); }`,Ad=`
varying vec2 vUv; uniform sampler2D tMap; uniform vec2 uPx; uniform float uFirst;
vec3 S(vec2 o){ return min(texture2D(tMap,vUv+o*uPx).rgb,vec3(40.)); } float K(vec3 c){ return uFirst>.5?1./(1.+max(c.r,max(c.g,c.b))):1.; }
void main(){ vec3 e=S(vec2(0.)); vec3 a=(S(vec2(-1,-1))+S(vec2(1,-1))+S(vec2(-1,1))+S(vec2(1,1)))*.25;
  vec3 b=(S(vec2(-2,-2))+S(vec2(0,-2))+S(vec2(-2,0))+e)*.25,c=(S(vec2(2,-2))+S(vec2(0,-2))+S(vec2(2,0))+e)*.25,d=(S(vec2(-2,2))+S(vec2(0,2))+S(vec2(-2,0))+e)*.25,f=(S(vec2(2,2))+S(vec2(0,2))+S(vec2(2,0))+e)*.25;
  float ka=.5*K(a),kb=.125*K(b),kc=.125*K(c),kd=.125*K(d),kf=.125*K(f); gl_FragColor=vec4((a*ka+b*kb+c*kc+d*kd+f*kf)/(ka+kb+kc+kd+kf),1.); }`,jd=`
varying vec2 vUv; uniform sampler2D tMap,tBase; uniform vec2 uPx; uniform float uR;
void main(){ vec3 s=texture2D(tMap,vUv).rgb*4.; for(int i=0;i<4;i++){ vec2 o=vec2(i<2?float(i*2-1):0.,i<2?0.:float((i-2)*2-1)); s+=texture2D(tMap,vUv+o*uPx).rgb*2.; vec2 q=vec2(i&1,i>>1)*2.-1.; s+=texture2D(tMap,vUv+q*uPx).rgb; }
  gl_FragColor=vec4(mix(texture2D(tBase,vUv).rgb,s/16.,uR),1.); }`,Md=`
varying vec2 vUv; uniform sampler2D tColor,tBloom; uniform float uExp,uBloom,uTime,uVig,uCA,uSat,uBee,uLetter,uFade,uAspect,uNight,uGrain; uniform vec3 uTint; uniform vec2 uRes; uniform vec4 uFlare; uniform vec3 uSunCol;
${nd}
vec3 aces(vec3 c){ c=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*c; vec3 a=c*(c+.0245786)-.000090537,b=c*(.983729*c+.4329510)+.238081; c=a/b;
  return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.); }
void main(){
  vec2 uv=vUv; float edge=1.;
  if(uBee>.001){ vec2 p=(uv-.5)*vec2(uAspect,1.)*92.; vec3 h=hexGrid(p); vec2 cell=(p-h.xy)/92./vec2(uAspect,1.)+.5; uv=mix(uv,cell+(uv-cell)*.35,uBee); edge=mix(1.,smoothstep(0.,.09,h.z)*.35+.65,uBee*.9); }
  vec2 q=uv-.5; float r2=dot(q,q);
  vec3 c; vec2 ca=q*r2*uCA; c.r=texture2D(tColor,uv-ca).r; c.g=texture2D(tColor,uv).g; c.b=texture2D(tColor,uv+ca).b;
  c=mix(c,texture2D(tBloom,uv).rgb,uBloom);
  /* 镜头眩光：太阳在画面内时的一串光斑 */
  if(uFlare.z>.001){ vec2 s=uFlare.xy-.5; vec3 fl=vec3(0.); vec2 a=vec2(uAspect,1.);
    for(int i=0;i<5;i++){ float k=float(i); float pos=-.35-k*.33; float rad=.035+.05*h11(k+3.); float d=length((q-s*pos)*a); vec3 hue=.5+.5*cos(6.283*(k*.21+vec3(0.,.33,.67))); fl+=hue*smoothstep(rad,rad*.72,d)*(.4+.6*smoothstep(rad*.3,rad,d))*.028; }
    vec2 e=(q-s)*a; fl+=vec3(1.,.72,.42)*exp(-abs(e.y)*130.)*exp(-abs(e.x)*2.2)*.12; c+=fl*uFlare.z*uSunCol; }
  c*=uExp*uTint*edge;
  if(uBee>.001){ /* 蜜蜂看不见红色，却看得见紫外：绿→红、蓝→绿、紫外→蓝 的假彩映射 */
    float uv_=max(0.,c.b*1.15-c.r*.35)+max(0.,c.b-c.g)*.9; vec3 b=vec3(c.g*.82+c.r*.10,c.g*.35+c.b*.75,uv_*1.25+c.b*.35); c=mix(c,b,uBee); }
  c=aces(c*1.12);
  float l=dot(c,vec3(.2126,.7152,.0722)); c=mix(vec3(l),c,uSat); 
  { float pk=uNight*.66*(1.-smoothstep(.05,.24,l))*(1.-.6*smoothstep(.03,.14,c.r-c.b)); c=mix(c,vec3(.60,.86,1.42)*l*1.05,pk); }
  c=pow(c,vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.34);
  c*=1.-uVig*smoothstep(.12,.78,r2*1.5);
  c+=(h12(gl_FragCoord.xy+fract(uTime)*917.)-.5)*uGrain;
  float bar=step(uLetter,vUv.y)*step(uLetter,1.-vUv.y); c*=bar*uFade;
  gl_FragColor=vec4(c,1.);
}`,Nd=class{constructor(e,t){this.renderer=e,this.q=t;let n=(e,t,n)=>vd(e,t,n),r=e=>({value:e});this.depthU={tDepth:r(null),uNF:r(new P),uInvProj:r(new I)},this.ao=n(Sd,{...this.depthU,uPx:r(new P),uProjY:r(1),uRadius:r(1)}),this.aoB=n(Cd,{tMap:r(null),uDir:r(new P)}),this.comp=n(wd,{...this.depthU,tColor:r(null),tAO:r(null),uCamWorld:r(new I),uCam:r(new F),uSunCol:K.uSunCol,uSunDir:K.uSunDir,uSkyLut:K.uSkyLut,uHaze:r(1),uMist:r(0),uAOAmt:r(.9),uNight:r(0)}),this.rayMask=n(Td,{tColor:r(null),tDepth:this.depthU.tDepth}),this.rays=n(Ed,{tMap:r(null),uSun:r(new P),uLen:r(.8)}),this.cocp=n(Dd,{...this.depthU,tColor:r(null),uLens:r(new rn),uPx:r(new P)}),this.dof=n(Od,{tMap:r(null),uPx:r(new P),uMax:r(16),uStep:r(1)}),this.dofMix=n(kd,{tColor:r(null),tDof:r(null),tRays:r(null),uPx:r(new P),uDof:r(1),uRayCol:r(new L(0,0,0))}),this.down=n(Ad,{tMap:r(null),uPx:r(new P),uFirst:r(0)}),this.up=n(jd,{tMap:r(null),tBase:r(null),uPx:r(new P),uR:r(.6)}),this.final=n(Md,{tColor:r(null),tBloom:r(null),uExp:r(1),uBloom:r(.055),uTime:K.uTime,uVig:r(.24),uCA:r(.0024),uSat:r(1.14),uBee:K.uBeeVis,uLetter:r(0),uFade:r(1),uAspect:r(1),uNight:r(0),uGrain:r(.018),uTint:r(new L(1.045,1,.945)),uRes:r(new P),uFlare:r(new rn),uSunCol:r(new L)}),this.afMat=n(`varying vec2 vUv; ${xd} void main(){ float d=1e9; for(int i=0;i<25;i++){ vec2 o=(vec2(i%5,i/5)-2.)*vec2(.006,.010); d=min(d,linD(texture2D(tDepth,vec2(.5)+o).x)); } gl_FragColor=vec4(d); }`,{...this.depthU}),this.afRT=new on(1,1,{type:_,depthBuffer:!1}),this.afBuf=new Float32Array(4),this.afDepth=0,this._af=!1,this.black=new li(new Uint8Array([0,0,0,255]),1,1),this.black.needsUpdate=!0,this.white=new li(new Uint8Array([255,255,255,255]),1,1),this.white.needsUpdate=!0,this.focus=200,this.aperture=.34,this.haze=1,this.mist=0,this.exposure=1,this.night=0,this.rayStrength=1,this.enabled={ao:!0,dof:!0},this._sun=new F,this._fl=0}setSize(e,t){if(this.w===e&&this.h===t)return;this.w=e,this.h=t;for(let e of this.targets||[])e.dispose();let n={type:v,depthBuffer:!1,minFilter:c,magFilter:c},r=(r,i)=>new on(Math.max(1,Math.round(e*r)),Math.max(1,Math.round(t*r)),{...n,...i}),i=new Ii(e,t,g);this.main=r(1,{samples:this.q.msaa,depthBuffer:!0,depthTexture:i}),this.aoA=r(this.q.aoScale),this.aoC=r(this.q.aoScale),this.c0=r(1),this.c1=r(1),this.h0=r(.5),this.h1=r(.5),this.r0=r(.25),this.r1=r(.25),this.r2=r(.25),this.mips=[];for(let e=1;e<=7;e++)this.mips.push(r(1/(1<<e)));this.ups=[];for(let e=1;e<=6;e++)this.ups.push(r(1/(1<<e)));this.targets=[this.main,this.aoA,this.aoC,this.c0,this.c1,this.h0,this.h1,this.r0,this.r1,this.r2,...this.mips,...this.ups],this.final.uniforms.uRes.value.set(e,t),this.final.uniforms.uAspect.value=e/t}render(e,t,n=null){let r=this.renderer,i=this.w,a=this.h;r.setRenderTarget(this.main),r.clear(),r.render(e,t);let o=r.autoClear;r.autoClear=!1;let s=this.depthU;if(s.tDepth.value=this.main.depthTexture,s.uNF.value.set(t.near,t.far),s.uInvProj.value.copy(t.projectionMatrixInverse),this.wantAF&&!this._af&&(this._af=!0,_d(r,this.afMat,this.afRT),r.readRenderTargetPixelsAsync(this.afRT,0,0,1,1,this.afBuf).then(()=>{this.afDepth=this.afBuf[0]}).catch(()=>{}).finally(()=>{this._af=!1})),this.enabled.ao){let e=this.ao.uniforms;e.uPx.value.set(1/this.aoA.width,1/this.aoA.height),e.uProjY.value=t.projectionMatrix.elements[5]*.5,_d(r,this.ao,this.aoA);let n=this.aoB.uniforms;n.tMap.value=this.aoA.texture,n.uDir.value.set(1/this.aoA.width,0),_d(r,this.aoB,this.aoC),n.tMap.value=this.aoC.texture,n.uDir.value.set(0,1/this.aoA.height),_d(r,this.aoB,this.aoA)}let c=this.comp.uniforms;c.tColor.value=this.main.texture,c.tAO.value=this.enabled.ao?this.aoA.texture:this.white,c.uCamWorld.value.copy(t.matrixWorld),c.uCam.value.setFromMatrixPosition(t.matrixWorld),c.uHaze.value=this.haze,c.uMist.value=this.mist,_d(r,this.comp,this.c0);let l=this._sun.copy(K.uSunDir.value).transformDirection(t.matrixWorldInverse).z<-.05,u=0;if(l){let e=this._sun.copy(K.uSunDir.value).multiplyScalar(t.far*.5).add(c.uCam.value).project(t),n=e.x*.5+.5,i=e.y*.5+.5,a=Math.max(Math.abs(n-.5),Math.abs(i-.5));if(u=Math.max(0,Math.min(1,(1.25-a)/.75))*this.rayStrength*+(K.uSunDir.value.y>-.03),u>0){this.rayMask.uniforms.tColor.value=this.main.texture,_d(r,this.rayMask,this.r0);let e=this.rays.uniforms;e.uSun.value.set(n,i),e.tMap.value=this.r0.texture,e.uLen.value=.85,_d(r,this.rays,this.r1),e.tMap.value=this.r1.texture,e.uLen.value=.22,_d(r,this.rays,this.r2),this.final.uniforms.uFlare.value.set(n,i,0,0)}this._flTarget=a<.5?u:0}else this._flTarget=0;let d=this.enabled.dof&&this.aperture>.001;if(d){let e=this.cocp.uniforms;e.tColor.value=this.c0.texture,e.uPx.value.set(1/i,1/a);let n=this.q.dofMax*a/1080*.5,o=this.aperture/this.focus*t.projectionMatrix.elements[5]*.5*a*.5*.5;e.uLens.value.set(this.focus,o,n,0),_d(r,this.cocp,this.h0);let s=this.dof.uniforms;s.tMap.value=this.h0.texture,s.uPx.value.set(1/this.h0.width,1/this.h0.height),s.uMax.value=n,s.uStep.value=Math.max(.9,n*n/(2*this.q.dofTaps)),_d(r,this.dof,this.h1)}let f=this.dofMix.uniforms;f.tColor.value=this.c0.texture,f.tDof.value=d?this.h1.texture:this.black,f.uDof.value=+!!d,f.uPx.value.set(1/this.h1.width,1/this.h1.height),f.tRays.value=u>0?this.r2.texture:this.black,f.uRayCol.value.setScalar(u*.3),_d(r,this.dofMix,this.c1);let p=this.c1,m=this.down.uniforms;for(let e=0;e<this.mips.length;e++)m.tMap.value=p.texture,m.uPx.value.set(1/p.width,1/p.height),m.uFirst.value=+(e===0),_d(r,this.down,this.mips[e]),p=this.mips[e];let h=this.up.uniforms;for(let e=this.ups.length-1;e>=0;e--)h.tMap.value=p.texture,h.uPx.value.set(1/p.width,1/p.height),h.tBase.value=this.mips[e].texture,_d(r,this.up,this.ups[e]),p=this.ups[e];let g=this.final.uniforms;g.tColor.value=this.c1.texture,g.tBloom.value=this.ups[0].texture,g.uExp.value=this.exposure,g.uNight.value=this.night,this._fl+=(this._flTarget-this._fl)*.15,g.uFlare.value.z=this._fl*.8,g.uSunCol.value.copy(K.uSunCol.value).multiplyScalar(.12),_d(r,this.final,n),r.autoClear=o,r.setRenderTarget(null)}},Pd=`
varying vec2 vUv; uniform vec3 uSunDir; uniform float uMie,uOver;

const float RE=6371e3, RA=6471e3; const vec3 bR=vec3(5.8e-6,13.5e-6,33.1e-6); const float bM=9e-6; const vec3 bO=vec3(.65e-6,1.88e-6,.085e-6);
vec2 sph(vec3 o,vec3 d,float r){ float b=dot(o,d),c=dot(o,o)-r*r,h=b*b-c; if(h<0.)return vec2(-1.); h=sqrt(h); return vec2(-b-h,-b+h); }
vec3 dens(float h){ return vec3(exp(-h/8e3),exp(-h/1200.),max(0.,1.-abs(h-25e3)/15e3)); }
vec3 od(vec3 o,vec3 d){ float L=sph(o,d,RA).y; float s=L/8.; vec3 a=vec3(0.); for(int i=0;i<8;i++){ vec3 p=o+d*s*(float(i)+.5); a+=dens(max(0.,length(p)-RE))*s; } return a; }
vec3 trans(vec3 a){ return exp(-(bR*a.x+vec3(bM*1.1*a.y)+bO*a.z)); }

void main(){
  float az=(vUv.x-.5)*6.2831853+atan(uSunDir.z,uSunDir.x); float e=(vUv.y-.5)*2.; e=sign(e)*e*e*1.5707963;
  vec3 d=vec3(cos(az)*cos(e),sin(e),sin(az)*cos(e));
  vec3 o=vec3(0.,RE+350.,0.); vec2 g=sph(o,d,RE); float L=sph(o,d,RA).y; bool hit=g.x>0.; if(hit)L=g.x;
  const int N=28; vec3 A=vec3(0.),R=vec3(0.),M=vec3(0.),MS=vec3(0.); float pt=0.;
  for(int i=0;i<N;i++){ float t=L*pow((float(i)+1.)/float(N),2.); float ds=t-pt; vec3 p=o+d*(pt+ds*.5); pt=t;
    float h=max(0.,length(p)-RE); vec3 q=dens(h)*ds; q.y*=uMie; A+=q; vec3 up=normalize(p);
    vec3 tr=trans(A);
    float hz=dot(up,uSunDir); float shadow=smoothstep(-.12,.02,hz+sqrt(max(0.,1.-(RE*RE)/(dot(p,p)))));
    vec3 T=tr*trans(od(p,uSunDir))*shadow; R+=T*q.x; M+=T*q.y;
    MS+=tr*q.x*smoothstep(-.25,.35,hz); }
  float mu=dot(d,uSunDir); float pR=.0596831*(1.+mu*mu); float gg=.78; float pM=.1193662*((1.-gg*gg)*(1.+mu*mu))/((2.+gg*gg)*pow(1.+gg*gg-2.*gg*mu,1.5));
  vec3 c=(R*bR*pR+M*bM*pM)*22.+MS*bR*1.75;
  /* 夜空底色 */
  { float l=dot(c,vec3(.25,.55,.2)); c=mix(c,vec3(.92,.98,1.06)*l,uOver*.88)*(1.-uOver*.42); }
  c+=vec3(.0030,.0056,.0125)*(.7+.9*exp(-abs(e)*3.))*(1.-uOver*.5);
  gl_FragColor=vec4(c,1.);
}`,Fd=`
precision highp sampler3D;
varying vec2 vUv; uniform sampler3D uNoise; uniform float uCover,uT,uStorm; uniform vec3 uSunCol; uniform vec2 uCloudWind;
${nd}${od}
const float H0=1500.,H1=3300.;
float dn(vec3 p,bool hi){
  float h=clamp((p.y-H0)/(H1-H0),0.,1.); vec3 q=p+vec3(uCloudWind.x,0.,uCloudWind.y);
  float w=texture(uNoise,q*vec3(.000028,.00006,.000028)).r;
  float w2=texture(uNoise,q*.00011).r;
  float cov=mix(.66,.18,uCover)+(1.-smoothstep(.2,.7,texture(uNoise,vec3(q.xz*.0000075,.3).xzy).r))*.10;
  float shape=(w*.62+w2*.38);
  float d=smoothstep(cov,cov+.16,shape)*smoothstep(0.,.10,h)*(1.-smoothstep(mix(.35,.8,w),1.,h));
  if(hi&&d>0.){ float n=texture(uNoise,q*.00062).g; d-=(1.-n)*.42*(1.-d*.6); }
  return max(0.,d);
}
float hg(float m,float g){ return .0795775*(1.-g*g)/pow(1.+g*g-2.*g*m,1.5); }
void main(){
  float az=vUv.x*6.2831853; float e=vUv.y*vUv.y*1.5707963; vec3 d=vec3(cos(az)*cos(e),sin(e),sin(az)*cos(e));
  if(d.y<.012){ gl_FragColor=vec4(0.,0.,0.,1.); return; }
  float R=6371e3; /* 用抛物面近似地球曲率，让云层沉向地平线 */
  float a=.5/R; float t0=(-d.y+sqrt(d.y*d.y+4.*a*H0))/(2.*a), t1=(-d.y+sqrt(d.y*d.y+4.*a*H1))/(2.*a);
  t1=min(t1,t0+16000.);
  const int N=44; float st=(t1-t0)/float(N); float t=t0+st*h12(gl_FragCoord.xy+fract(uT)*61.);
  float mu=dot(d,uSunDir); vec3 L=normalize(uSunDir+vec3(0.,.06,0.));
  float ph=mix(hg(mu,.62),hg(mu,-.18),.42)+hg(mu,.93)*.12;
  vec3 amb=skyLut(vec3(0.,1.,0.))*1.5+skyLut(normalize(vec3(d.x,.12,d.z)))*.5;
  float T=1.; vec3 C=vec3(0.);
  for(int i=0;i<N;i++){
    vec3 p=d*t; p.y+=a*t*t; p.y=p.y; float s=dn(p,true);
    if(s>.002){
      float o=0.; for(int k=0;k<5;k++){ float l=110.*pow(1.75,float(k)); o+=dn(p+L*l,k<2)*l*.75; }
      float ext=s*.0105*(1.+uStorm*.8); float sh=exp(-o*.0085)*.75+exp(-o*.0021)*.25;
      float pow_=1.-exp(-s*7.); float hgt=clamp((p.y-H0)/(H1-H0),0.,1.);
      vec3 S=uSunCol*sh*ph*(.35+.65*pow_)*7.5+amb*(.52+.60*hgt)*(1.-uStorm*.45);
      float tr=exp(-ext*st); C+=T*(1.-tr)*S; T*=tr; if(T<.01)break;
    }
    t+=st;
  }
  float fade=smoothstep(.012,.11,d.y); float dist=1.-exp(-t0*.000045);
  C=mix(C,skyLut(normalize(vec3(d.x,max(d.y,.02),d.z)))*(1.-T),dist*.75);
  gl_FragColor=vec4(C*fade,mix(1.,T,fade));
}`,Id=`varying vec3 vD; void main(){ vD=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }`,Ld=`
varying vec3 vD; uniform sampler2D uCloudA,uCloudB; uniform float uCloudMix,uDisc,uNight,uTime; uniform vec3 uSunCol,uMoonDir,uGround; uniform mat3 uStarRot;
${nd}${od}
vec4 cloudAt(vec3 d){ vec2 uv=vec2(fract(atan(d.z,d.x)/6.2831853),sqrt(max(0.,asin(clamp(d.y,0.,1.)))/1.5707963)); return mix(texture2D(uCloudA,uv),texture2D(uCloudB,uv),uCloudMix); }
void main(){
  vec3 d=normalize(vD); vec3 c=skyLut(d);
  float cs=dot(d,uSunDir);
  if(uNight>.01&&d.y>-.05){
    vec3 s=uStarRot*d; float star=0.; vec3 sc=vec3(0.);
    for(int k=0;k<2;k++){ float f=k==0?90.:210.; vec3 q=s*f; vec3 i=floor(q); vec3 r=h33(i+float(k)*31.); vec3 o=fract(q)-.5-(r-.5)*.7; float m=step(k==0?.985:.96,h13(i+7.));
      float b=m*exp(-dot(o,o)*(k==0?60.:80.))*pow(r.x,3.)*(k==0?1.6:.7); b*=.75+.25*sin(uTime*(2.+r.y*4.)+r.z*40.); star+=b; sc+=b*mix(vec3(1.,.75,.55),vec3(.65,.8,1.),r.y); }
    float mw=exp(-pow(dot(s,normalize(vec3(.4,.5,-.75)))*3.2,2.)); float dust=fbm3(s*5.); mw*=smoothstep(.25,.8,dust)*(.5+.5*fbm3(s*11.+4.));
    c+=(sc*2.6+vec3(.42,.46,.62)*mw*.16)*uNight*smoothstep(-.02,.25,d.y);
    float md=dot(d,uMoonDir); float r=.018; float x=acos(clamp(md,-1.,1.))/r;
    vec3 t1=normalize(cross(uMoonDir,vec3(0.,1.,0.))); vec3 t2=cross(t1,uMoonDir); vec2 mp=vec2(dot(d,t1),dot(d,t2))/r;
    float disc=smoothstep(1.,.94,x); float mz=sqrt(max(0.,1.-dot(mp,mp))); float lit=smoothstep(-.1,.5,dot(vec3(mp,mz),normalize(vec3(.55,.25,.7))));
    c+=vec3(1.,.95,.85)*uNight*(disc*(.55+.45*fbm2(mp*3.+5.))*lit*1.3+exp(-x*.55)*.035+exp(-x*.09)*.006);
  }
  float sun=smoothstep(.99990,.99996,cs)*uDisc;
  c+=uSunCol*(sun*26.+pow(max(cs,0.),900.)*.45*uDisc+pow(max(cs,0.),64.)*.035);
  if(d.y>0.){ vec4 k=cloudAt(d); c=c*k.a+k.rgb; }
  else { float k=smoothstep(0.,-.06,d.y); c=mix(c,uGround,k); }
  gl_FragColor=vec4(min(c,vec3(60.)),1.);
}`;function Rd(e=64){let t=(e,t,n,r)=>{let i=e*374761393+t*668265263+n*2147483647+r*1274126177|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296},r=(e,n,r,i,a)=>{let o=e*i,s=n*i,c=r*i,l=Math.floor(o),u=Math.floor(s),d=Math.floor(c),f=e=>e*e*(3-2*e),p=f(o-l),m=f(s-u),h=f(c-d),g=(e,n,r)=>t((l+e)%i,(u+n)%i,(d+r)%i,a),_=(e,t,n)=>e+(t-e)*n;return _(_(_(g(0,0,0),g(1,0,0),p),_(g(0,1,0),g(1,1,0),p),m),_(_(g(0,0,1),g(1,0,1),p),_(g(0,1,1),g(1,1,1),p),m),h)},i={},a=(e,n,r,a,o)=>{let s=a+`_`+o,c=i[s]||(i[s]=(()=>{let e=new Float32Array(a*a*a*3);for(let n=0;n<a*a*a;n++)for(let r=0;r<3;r++)e[n*3+r]=t(n,r,a,o);return e})()),l=e*a,u=n*a,d=r*a,f=Math.floor(l),p=Math.floor(u),m=Math.floor(d),h=9;for(let e=-1;e<2;e++)for(let t=-1;t<2;t++)for(let n=-1;n<2;n++){let r=((m+e+a)%a*a+(p+t+a)%a)*a+(f+n+a)%a,i=f+n+c[r*3]-l,o=p+t+c[r*3+1]-u,s=m+e+c[r*3+2]-d,g=i*i+o*o+s*s;g<h&&(h=g)}return 1-Math.min(1,Math.sqrt(h))},o=new Uint8Array(e*e*e*4),s=0;for(let t=0;t<e;t++)for(let n=0;n<e;n++)for(let i=0;i<e;i++){let c=i/e,l=n/e,u=t/e,d=r(c,l,u,4,1)*.55+r(c,l,u,8,2)*.28+r(c,l,u,16,3)*.17,f=a(c,l,u,4,5)*.62+a(c,l,u,8,6)*.38,p=a(c,l,u,8,8)*.6+a(c,l,u,16,9)*.4;o[s++]=255*Math.min(1,Math.max(0,d*.55+f*.55-.02)),o[s++]=255*p,o[s++]=255*f,o[s++]=255}let l=new cn(o,e,e,e);return l.format=E,l.minFilter=l.magFilter=c,l.wrapS=l.wrapT=l.wrapR=n,l.unpackAlignment=1,l.needsUpdate=!0,l}var zd=class{constructor(e,t,r){this.renderer=e,this.scene=t;let i={type:v,depthBuffer:!1,minFilter:c,magFilter:c};this.lut=new on(256,160,i),this.lut.texture.wrapS=n,K.uSkyLut.value=this.lut.texture,this.lutMat=vd(Pd,{uSunDir:K.uSunDir,uMie:{value:1},uOver:{value:0}});let a=r.cloudW,o=a/4;this.cH=o;let s=()=>{let e=new on(a,o,i);return e.texture.wrapS=n,e};this.clouds=[s(),s(),s()],this.noise=Rd(),this.cloudMat=vd(Fd,{uNoise:{value:this.noise},uCover:{value:.3},uT:{value:0},uStorm:{value:0},uSunCol:K.uSunCol,uSunDir:K.uSunDir,uSkyLut:K.uSkyLut,uCloudWind:{value:new P}}),this.strip=0,this.strips=16,this.skyMat=new ja({vertexShader:Id,fragmentShader:Ld,side:1,depthWrite:!1,depthFunc:3,toneMapped:!1,uniforms:{uCloudA:{value:this.clouds[0].texture},uCloudB:{value:this.clouds[1].texture},uCloudMix:{value:0},uDisc:{value:1},uNight:{value:0},uTime:K.uTime,uSunCol:K.uSunCol,uSunDir:K.uSunDir,uSkyLut:K.uSkyLut,uMoonDir:{value:new F(.3,.6,-.5).normalize()},uGround:{value:new L(.1,.12,.06)},uStarRot:{value:new Vt}}}),this.sky=new oi(new ba(1,48,32),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=1e3,t.add(this.sky),this.pmrem=new fs(e),this.envScene=new Wn,this.envSky=new oi(this.sky.geometry,this.skyMat),this.envSky.frustumCulled=!1,this.envScene.add(this.envSky),this.envT=9,this._lastSun=new F(9,9,9),this.cloudWind=this.cloudMat.uniforms.uCloudWind.value}static sunTransmittance(e){let t=6471e3,n=6371350,r=Math.sin(e),i=Math.cos(e),a=n*r,o=-a+Math.sqrt(a*a-n*n+t*t),s=0,c=0,l=0;for(let e=0;e<40;e++){let t=o*(e+.5)/40,a=Math.max(0,Math.hypot(t*i,n+t*r)-6371e3),u=o/40;s+=Math.exp(-a/8e3)*u,c+=Math.exp(-a/1200)*u,l+=Math.max(0,1-Math.abs(a-25e3)/15e3)*u}return[Math.exp(-(58e-7*s+99e-7*c+65e-8*l)),Math.exp(-(135e-7*s+99e-7*c+188e-8*l)),Math.exp(-(331e-7*s+99e-7*c+85e-9*l))]}_cloudStrips(e){let t=this.cH/this.strips;for(let n=0;n<e;n++){let e=this.clouds[2];if(e.scissorTest=!0,e.scissor.set(0,this.strip*t,e.width,t),_d(this.renderer,this.cloudMat,e),this.strip++,this.strip>=this.strips){this.strip=0;let[e,t,n]=this.clouds;this.clouds=[t,n,e],this.skyMat.uniforms.uCloudA.value=t.texture,this.skyMat.uniforms.uCloudB.value=n.texture}}this.skyMat.uniforms.uCloudMix.value=this.strip/this.strips}update(e,{cloud:t,rain:n,night:r,wind:i}){let a=this.cloudMat.uniforms,o=this.renderer,s=o.autoClear;if(o.autoClear=!1,(this._lastSun.distanceToSquared(K.uSunDir.value)>1e-7||Math.abs((this._mie??-9)-t-n)>.004)&&(this._lastSun.copy(K.uSunDir.value),this._mie=t+n,this.lutMat.uniforms.uOver.value=Math.max(n,Math.min(1,Math.max(0,t-.32)*1.5)),this.lutMat.uniforms.uMie.value=1+t*2.5,_d(o,this.lutMat,this.lut)),a.uCover.value=t,a.uStorm.value=n,a.uT.value+=e,this.cloudWind.x+=e*(18+i*40),this.cloudWind.y+=e*(8+i*14),this._primed?this._cloudStrips(1):(this._primed=!0,this.strip=0,this._cloudStrips(this.strips*3)),o.autoClear=s,this.skyMat.uniforms.uNight.value=r,this.envT+=e,this.envT>.45){this.envT=0;let e=this.env;this.skyMat.uniforms.uDisc.value=0,this.env=this.pmrem.fromScene(this.envScene,0,.1,10,{size:128}),this.skyMat.uniforms.uDisc.value=1,this.scene.environment=this.env.texture,e?.dispose()}o.setRenderTarget(null)}},Bd=39.9*Ju,Vd=new F,Hd=new F,Ud=new F,Wd=new F,Gd=new L,Kd=class{constructor(e,t,n){this.scene=e,this.renderer=t,this.dayOfYear=Au.startDay,this.hour=Au.startHour,this.dayCount=1,this.totalDays=0,this.weather=`clear`,this.rain=0,this.cloud=.15,this.wind=.45,this.weatherTimer=G.range(4,10),this.temp=18,this.sunAltitude=0,this.sunAzimuth=0,this.sunDir=new F(0,1,0),this.daylight=0,this.dayAmt=1,this.night=0,this.exposure=1,this.haze=1,this.mist=0,this.ambient=new L(1,1,1),this.snow=0,e&&(this.atmosphere=new zd(t,e,n),this._buildLights(n)),this.computeSun(),this.computeTemp()}_buildLights(e){this.sun=new _o(16777215,1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(e.shadow,e.shadow),this.scene.add(this.sun,this.sun.target);let t=B.origin;this.hiveSpot=new fo(16765600,1,260,.46,.8,1.2),this.hiveSpot.position.set(t[0]-54,t[1]+36,t[2]+112),this.hiveSpot.target.position.set(t[0],t[1]+18,t[2]),this.hiveSpot.castShadow=!0,this.hiveSpot.shadow.mapSize.set(2048,2048),this.hiveSpot.shadow.camera.near=50,this.hiveSpot.shadow.camera.far=200,this.hiveSpot.shadow.bias=-6e-4,this.hiveSpot.shadow.normalBias=.03,this.scene.add(this.hiveSpot,this.hiveSpot.target),this.lamp=new mo(16751164,1,260,1.7),this.scene.add(this.lamp)}computeSun(){let e=23.44*Ju*Math.sin(V*(this.dayOfYear-81)/365),t=(this.hour-12)*15*Ju,n=Math.sin(Bd)*Math.sin(e)+Math.cos(Bd)*Math.cos(e)*Math.cos(t),r=Math.asin(H(n,-1,1)),i=(Math.sin(e)-Math.sin(Bd)*n)/(Math.cos(Bd)*Math.cos(r)||1e-6),a=Math.acos(H(i,-1,1));t>0&&(a=V-a),this.sunAltitude=r,this.sunAzimuth=a,this.sunDir.set(Math.sin(a)*Math.cos(r),Math.sin(r),-Math.cos(a)*Math.cos(r)).normalize();let o=-Math.tan(Bd)*Math.tan(e);this.daylight=o>=1?0:o<=-1?24:2*Math.acos(o)/(15*Ju),this.sunrise=12-this.daylight/2,this.sunset=12+this.daylight/2}computeTemp(){let e=13.5+11.5*Math.cos(V*(this.dayOfYear-205)/365),t=7.2*Math.sin(V*(this.hour-9.2)/24),n=-this.cloud*3-this.rain*3.5;this.temp=e+t+n}advance(e){for(this.hour+=e;this.hour>=24;)this.hour-=24,this.dayOfYear++,this.dayCount++,this.totalDays++,this.dayOfYear>365&&(this.dayOfYear=1);if(this.weatherTimer-=e,this.weatherTimer<=0){this.weatherTimer=G.range(3,16);let e=G.next(),t=Ku(this.dayOfYear).id,n=t===`summer`?.26:t===`spring`?.22:.18;this.weather=e<n?`rain`:e<n+.32?`cloud`:`clear`}let t=this.weather===`rain`?G.range(.55,1):0,n=this.weather===`rain`?.9:this.weather===`cloud`?.6:.13,r=H(e*1.6,0,1);this.rain=U(this.rain,t,r),this.cloud=U(this.cloud,n,r),this.wind=H(this.wind+G.range(-.25,.25)*e,.1,1.6)}canForage(){return this.temp>Lu.forageMinTemp&&this.rain<.35&&this.sunAltitude>.02}update(e,t){this.computeSun(),this.computeTemp();let n=this.sunAltitude,r=this.dayOfYear,i=e=>{let t=Math.abs(r-e);return t=Math.min(t,365-t),H((68-t)/45,0,1)},a=K.uSeason.value.set(i(105),i(197),i(289),i(15));a.multiplyScalar(1/Math.max(.001,a.x+a.y+a.z+a.w));let o=H((5.2-(13.5+11.5*Math.cos(V*(this.dayOfYear-205)/365)))/2.6,0,1)*H(a.w*.9+this.rain*.3,0,1);this.snow+=(o-this.snow)*(1-Math.exp(-e*.35)),this._snap!==!1&&(this.snow=o,this._snap=!1),K.uSnow.value=this.snow,K.uWet.value+=((this.temp>2?this.rain:0)-K.uWet.value)*(1-Math.exp(-e*.5)),K.uTime.value+=e,K.uWind.value.z=.28+this.wind*.62+this.rain*.3,K.uWind.value.w+=e*(.75+this.wind*.5),this.dayAmt=W(-.03,.16,n),this.night=W(.02,-.16,n),K.uDay.value=this.dayAmt;let s=n<-.075,c=K.uSunDir.value.copy(this.sunDir),l=zd.sunTransmittance(Math.max(n,-.02)),u=1-this.cloud*.78,d=W(-.03,.035,n);if(K.uSunCol.value.setRGB(l[0]*21*d,l[1]*21*d,l[2]*21*d),!this.atmosphere)return;let f=this.atmosphere.skyMat.uniforms.uMoonDir.value;{let e=this.hour/24*V;f.set(Math.sin(e)*.62,.55+.2*Math.cos(e),.62).normalize()}let p=s?f:c;if(s){let e=W(-.075,-.2,n)*(1-this.cloud*.7);this.sun.color.setRGB(.42,.58,1),this.sun.intensity=.85*e}else this.sun.color.copy(K.uSunCol.value).multiplyScalar(1/21),this.sun.intensity=12.5*u*W(-.075,-.02,n);if(t){let e=H(t.dist*1.15,7,1500),n=this.sun.shadow.camera,r=t.focus,i=Math.max(e*3,700);Math.abs(n.right-e)>e*.06&&(n.left=-e,n.right=e,n.top=e,n.bottom=-e,n.near=1,n.far=i*2,n.updateProjectionMatrix(),this._R=e);let a=this._R||e,o=2*a/this.sun.shadow.mapSize.x;this.sun.shadow.bias=-12e-5-35e-8*a,this.sun.shadow.normalBias=o*1.1,this.sun.shadow.radius=a<60?2.2:1.6;let s=Ud.copy(p),c=Vd.set(0,1,0).cross(s).normalize(),l=Hd.crossVectors(s,c),u=Math.round(r.dot(c)/o)*o,d=Math.round(r.dot(l)/o)*o,f=r.dot(s);this.sun.target.position.set(0,0,0).addScaledVector(c,u).addScaledVector(l,d).addScaledVector(s,f),this.sun.position.copy(this.sun.target.position).addScaledVector(p,i);let m=t.camera.position.distanceTo(Wd.set(...B.origin))<700;this.hiveSpot.castShadow=m,t.hive?.lampPos&&this.lamp.position.copy(t.hive.lampPos)}let m=1+.05*Math.sin(K.uTime.value*11)+.04*Math.sin(K.uTime.value*23.7);if(this.lamp.intensity=U(0,330,1-W(-.02,.14,n))*m,this.hiveSpot.intensity=U(260,1650,this.dayAmt),t?.hive?.flame){let e=(1-W(-.02,.14,n))*m;t.hive.flame.color.setRGB(9*e+.25,3.6*e+.1,.7*e+.03),t.hive.lampGlass.emissive.setRGB(.9*e,.38*e,.08*e)}this.atmosphere.update(e,{cloud:this.cloud,rain:this.rain,night:this.night,wind:this.wind});let h=this.atmosphere.skyMat.uniforms.uGround.value,g=H(n*2.2,0,1)*u;h.setRGB(.01+.3*g*l[0],.014+.36*g*l[1],.01+.1*g*l[2]),this.snow>0&&h.lerp(Gd.setRGB(.9*g+.02,.95*g+.02,1.05*g+.03),this.snow*.8),this.ambient.setRGB(U(.03,.9,this.dayAmt),U(.045,.98,this.dayAmt),U(.09,1.08,this.dayAmt)).multiplyScalar(1-this.rain*.3);let _=U(U(3.8,1,W(-.17,-.01,n)),.6,W(-.01,.34,n));this.exposure=_*(1+this.cloud*.3-this.rain*.12),this.haze=.52+this.cloud*.5+this.rain*1.7+W(.35,0,Math.abs(n))*.35;let v=W(this.sunrise-1.5,this.sunrise+.2,this.hour)*(1-W(this.sunrise+1.2,this.sunrise+3.4,this.hour));this.mist=v*(.62-this.wind*.25)+this.rain*.3+this.night*.14}azimuthOf(e,t){return(Math.atan2(e,-t)+V)%V}get season(){return Ku(this.dayOfYear)}get isDay(){return this.sunAltitude>.01}};function qd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Lr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Jd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Jd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Jd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Cr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Yd=12e3,Xd=768,Zd={x:470,z:1080,r:290,y:-16},Qd=e=>-30+150*Math.sin(e*.0021)*W(40,500,e);function $d(e,t){let n=Math.hypot(e,t),r=($u(e/950+3.3,t/950+7.1,4,3)-.47)*190*W(170,1500,n);r+=($u(e/210+9,t/210+2,3,12)-.45)*16*W(110,500,n);let i=W(3600,9500,n);r+=i*($u(e/4200+11,t/4200+5,5,21)-.22)*2100;let a=1-Math.abs($u(e/7600+4,t/7600+1,5,33)*2-.95);r+=W(9500,21e3,n)*H(a,0,1)**2*3300;let o=Math.hypot(e-Zd.x,t-Zd.z)/Zd.r+(Qu(e/90,t/90,5)-.5)*.28;return r=U(r,Zd.y-46,1-W(.62,1.02,o)),r=U(r,Zd.y+9,(1-W(1,1.7,o))*W(.62,1.02,o)*.8),r}var ef=class{constructor(e,t){t.extensions.get(`OES_texture_float_linear`);let n=new Float32Array(Xd*Xd*4);this.data=n;for(let e=0;e<Xd;e++)for(let t=0;t<Xd;t++){let r=((t+.5)/Xd-.5)*Yd,i=((e+.5)/Xd-.5)*Yd,a=(e*Xd+t)*4;n[a]=$d(r,i);let o=.62+$u(r/330,i/330,3,9)*.75,s=Math.abs(r-Qd(i))+(Qu(r/22,i/22,4)-.5)*26,c=i>20&&i<3400?1-W(15,40,s):0;o*=1-c*.97,o*=U(.42,1,W(50,150,Math.hypot(r,i-18)));let l=Math.hypot(r-Zd.x,i-Zd.z)/Zd.r+(Qu(r/90,i/90,5)-.5)*.28;o*=W(.95,1.06,l),n[a+1]=H(o,0,1),n[a+2]=$u(r/480+30,i/480+60,4,44),n[a+3]=c}let r=this.tex=new li(n,Xd,Xd,E,_);r.minFilter=r.magFilter=c,r.needsUpdate=!0,K.uTerrain.value=r,K.uTerrainSize.value=Yd,this.scene=e,this._ground(),this._water(),this._props()}height(e,t){return Math.abs(e)>Yd*.49||Math.abs(t)>Yd*.49?$d(e,t):this._s(e,t,0)}_s(e,t,n){let r=(e/Yd+.5)*Xd-.5,i=(t/Yd+.5)*Xd-.5,a=Math.floor(r),o=Math.floor(i),s=r-a,c=i-o,l=this.data,u=(o*Xd+a)*4+n,d=u+Xd*4;return(l[u]*(1-s)+l[u+4]*s)*(1-c)+(l[d]*(1-s)+l[d+4]*s)*c}density(e,t){return this._s(e,t,1)}_ground(){let e=[],t=[],n=e=>Math.sign(e)*Math.abs(e)**2.5*23e3+e*700;for(let t=0;t<=260;t++)for(let r=0;r<=260;r++){let i=n(r/260*2-1),a=n(t/260*2-1);e.push(i,this.height(i,a),a)}for(let e=0;e<260;e++)for(let n=0;n<260;n++){let r=e*261+n,i=r+260+1;t.push(r,i,i+1,r,i+1,r+1)}let r=new Lr;r.setAttribute(`position`,new R(e,3)),r.setIndex(t),r.computeVertexNormals();let i=this.mat=new Na({roughness:1,metalness:0});fd(i,{depth:!1,fPars:ad+`uniform float uSnow,uWet; uniform vec4 uSeason;`,fColor:`
        vec4 ter=terrainAt(vW.xz); float inside=step(max(abs(vW.x),abs(vW.z)),uTerrainSize*.49);
        float dist=length(vViewPosition); float n1=fbm2(vW.xz*.045),n2=fbm2(vW.xz*.42),n3=fbm2(vW.xz*.0017+4.);
        vec3 grassA=mix(vec3(.085,.135,.026),vec3(.155,.185,.040),ter.b*1.25-.1); 
        grassA=mix(grassA,vec3(.20,.175,.060),uSeason.z*.65); grassA=mix(grassA,vec3(.15,.13,.075),uSeason.w*.8); grassA*=mix(vec3(1.),vec3(.92,1.02,.9),uSeason.y);
        vec3 soil=mix(vec3(.105,.070,.042),vec3(.205,.150,.095),n2*.8+n1*.4-.1); soil*=1.-uWet*.45;
        float gr=mix(1.,smoothstep(.10,.55,ter.g+(n1-.5)*.35),inside);
        float nearSoil=mix(.72,0.,smoothstep(60.,700.,dist));           /* 近处草根间露土，远处是整片草色 */
        vec3 c=mix(soil,grassA*(.62+.75*n2),gr*(1.-nearSoil*.65));
        float mead=smoothstep(.52,.75,fbm2(vW.xz*.0042+9.))*(1.-smoothstep(3000.,8000.,dist)); c=mix(c,c*vec3(1.32,1.22,.92),mead*.5);
        /* 远处丘陵披着森林，更远是裸岩与雪线 */
        float rr=length(vW.xz); float forest=smoothstep(4300.,7200.,rr)*smoothstep(.36,.56,n3+.08); float tr=vn2(vW.xz*.012)*.6+vn2(vW.xz*.03)*.4;
        vec3 fc=mix(vec3(.022,.050,.014),vec3(.060,.095,.026),tr); fc=mix(fc,mix(vec3(.24,.10,.02),vec3(.17,.13,.03),vn2(vW.xz*.006)),uSeason.z*.8); fc=mix(fc,vec3(.075,.062,.050),uSeason.w*.8); c=mix(c,fc,forest);
        float slope=1.-normalize(vNormal).y; float rock=smoothstep(1500.,2700.,vW.y+(n3-.5)*1300.); c=mix(c,mix(vec3(.17,.165,.17),vec3(.30,.285,.27),fbm2(vW.xz*.003)),rock);
        float snow=max(uSnow*smoothstep(.15,.6,uSnow*1.2+n1*.5-.25),smoothstep(2350.,3100.,vW.y+(n3-.5)*1100.)*.8); c=mix(c,vec3(.80,.84,.90),snow);
        diffuseColor.rgb=c;`,fRough:`roughnessFactor=mix(mix(.97,.45,uWet*(1.-gr)),.6,snow);`,fNormal:`normal=bumpN(normal,-vViewPosition,(fbm2(vW.xz*.55)*1.3+n1*2.2)*(1.-smoothstep(150.,900.,dist))+tr*26.*forest*(1.-smoothstep(9000.,20000.,dist)),.9);`}),this.ground=new oi(r,i),this.ground.receiveShadow=!0,this.ground.frustumCulled=!1,this.scene.add(this.ground)}_water(){let e=new Na({color:727574,roughness:.1,metalness:0,envMapIntensity:1.4,transparent:!0});fd(e,{depth:!1,fPars:`uniform float uTime,uSnow; ${ad}`,fColor:`float deep=clamp((${Zd.y.toFixed(1)}-terrainAt(vW.xz).r)/34.,0.,1.); diffuseColor.rgb=mix(vec3(.050,.062,.030),vec3(.010,.030,.028),deep); diffuseColor.a=mix(.35,.97,smoothstep(0.,.55,deep)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.72,.80),uSnow*.8);`,fRough:`roughnessFactor=mix(.10,.35,uSnow);`,fNormal:`{ vec2 q=vW.xz*.045; float t=uTime; float h=vn2(q*2.+vec2(t*.5,t*.23))*.6+vn2(q*4.7-vec2(t*.6,-t*.42))*.3+vn2(q*11.+vec2(-t*.9,t*.7))*.12; normal=bumpN(normal,-vViewPosition,h*.85*(1.-uSnow)*(1.-smoothstep(60.,900.,length(vViewPosition))*.93),1.); }`,fLight:`float wf=pow(1.-saturate(dot(normal,geometryViewDir)),4.); diffuseColor.a=max(diffuseColor.a,wf);`});let t=new oi(new Vi(Zd.r*1.35,72).rotateX(-Math.PI/2),e);t.position.set(Zd.x,Zd.y,Zd.z),t.receiveShadow=!0,t.renderOrder=1,this.scene.add(t),this.water=t;let n=new Zu(4),r=[],i=new L;for(let e=0;e<46;e++){let t=e%4,a=n.gauss([.6,2.4,3.9,5.2][t],.28),o=Zd.r*n.range(.42,.84),s=n.range(9,20),c=new Vi(s,26,.22,V-.44).rotateX(-Math.PI/2).rotateY(n.next()*V),l=c.attributes.position;for(let e=0;e<l.count;e++){let t=Math.hypot(l.getX(e),l.getZ(e))/s;l.setY(e,t*t*.9+Math.sin(e*2.1)*.12)}c.computeVertexNormals(),c.translate(Zd.x+Math.cos(a)*o,Zd.y+.35+e*.01,Zd.z+Math.sin(a)*o),i.setRGB(.1+n.next()*.05,.22+n.next()*.08,.055);let u=new Float32Array(l.count*3);for(let e=0;e<l.count;e++){let t=e===0?.7:1;u[e*3]=i.r*t,u[e*3+1]=i.g*t,u[e*3+2]=i.b*t}c.setAttribute(`color`,new Cr(u,3)),r.push(c)}let a=new oi(qd(r),new Na({vertexColors:!0,roughness:.38,side:2}));a.receiveShadow=!0,this.scene.add(a),this.pads=a}_props(){let e=new Zu(99),t=this.scene,n=new _a(1,5),r=n.attributes.position,i=new F;for(let e=0;e<r.count;e++){i.fromBufferAttribute(r,e);let t=1+($u(i.x*1.7+5,i.y*1.7+i.z*1.9+9,4,8)-.45)*.55;for(let[e,n,r,a]of[[.7,.5,.3,.72],[-.6,.6,-.5,.7],[.1,.9,.3,.58],[-.4,.2,.85,.74],[.5,-.1,-.85,.72]]){let o=Math.hypot(e,n,r),s=(i.x*e+i.y*n+i.z*r)/o*t;s>a&&(t*=U(1,a/s,.85))}r.setXYZ(e,i.x*t,i.y*t*.72,i.z*t*.9)}n.computeVertexNormals();let a=new Na({color:9143931,roughness:.92});fd(a,{fPars:`uniform float uSnow,uWet;`,fColor:`float a=fbm3(vW*.10),b=fbm3(vW*.55); vec3 wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz); diffuseColor.rgb=mix(vec3(.13,.125,.115),vec3(.34,.325,.295),a*.9+b*.3-.15); float moss=smoothstep(.45,.8,wn.y+(b-.5)*.9+(a-.5)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.085,.115,.026)*(.6+b),moss*.85); float li=smoothstep(.70,.76,vnf(vW*.36)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.42,.42,.33),li*.6*(1.-moss)); diffuseColor.rgb*=1.-uWet*.35; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.82,.86,.92),smoothstep(.35,.7,wn.y)*uSnow);`,fRough:`roughnessFactor=mix(.92,.4,uWet);`,fNormal:`normal=bumpN(normal,-vViewPosition,b*.9+vnf(vW*2.2)*.18,1.);`});let o=[];new I;let s=new Rt,c=new vn,l=(t,n,r,i=.25)=>{c.set(e.range(-.2,.2),e.next()*V,e.range(-.2,.2)),o.push(new I().compose(new F(t,this.height(t,n)-r*i*.6,n),s.setFromEuler(c).clone(),new F(r*e.range(.8,1.3),r*e.range(.7,1.1),r)))};for(let t=0;t<120;t++){let t=60+e.next()**1.4*2200,n=e.sign();l(Qd(t)+n*e.range(22,44),t,1.6+e.next()**3*11)}for(let t=0;t<60;t++){let t=e.next()*V,n=Zd.r*e.range(.94,1.16);l(Zd.x+Math.cos(t)*n,Zd.z+Math.sin(t)*n,e.range(4,24))}for(let t=0;t<70;t++){let t=e.next()*V,n=e.range(300,3200);l(Math.cos(t)*n,Math.sin(t)*n,5+e.next()**4*70)}for(let[e,t,n]of[[-62,30,9],[-74,16,6],[66,-26,11],[58,40,4.5],[-50,-34,7],[-300,-260,60],[350,-420,48]])l(e,t,n);let u=new vi(n,a,o.length);o.forEach((e,t)=>u.setMatrixAt(t,e)),u.castShadow=u.receiveShadow=!0,u.customDepthMaterial=a.userData.depth,u.frustumCulled=!1,t.add(u)}};function tf(e,t,n){let r=new Zu(5),i=[],a=[],o=[],s=0;for(let c=0;c<e;c++){let e=r.next()*V,c=Math.sqrt(r.next())*n,l=r.next()*V,u=r.range(.6,1.1);for(let n=0;n<=t;n++){let r=n/t,d=n===t;for(let t of d?[0]:[-1,1])i.push(t,r,0),a.push(Math.cos(e)*c,Math.sin(e)*c,l,u);if(n<t){let e=s+n*2;n===t-1?o.push(e,e+1,e+2):o.push(e,e+1,e+3,e,e+3,e+2)}}s+=t*2+1}let c=new vo;return c.setAttribute(`position`,new R(i,3)),c.setAttribute(`normal`,new R(new Float32Array(i.length),3)),c.setAttribute(`aO`,new R(a,4)),c.setIndex(o),c}var nf=class{constructor(e,t){this.center={value:new P},this.meshes=[];let n=t.grass;[{R:180,inner:0,n:62e3*n,blades:1,segs:6,w:.21,h:26,spread:0,shadow:t.grassShadow},{R:640,inner:165,n:78e3*n,blades:6,segs:3,w:.36,h:27,spread:4.4},{R:2900,inner:580,n:92e3*n,blades:6,segs:2,w:1.25,h:29,spread:15}].forEach((t,n)=>{let r=tf(t.blades,t.segs,t.spread),i=Math.round(t.n),a=new Zu(100+n),o=new Float32Array(i*4);for(let e=0;e<i*4;e++)o[e]=a.next();r.setAttribute(`aB`,new ui(o,4)),r.instanceCount=i;let s=new Na({roughness:.62,side:2,envMapIntensity:.85}),{depth:c}=fd(s,{uniforms:{uCenter:this.center,uRing:{value:new rn(t.inner,t.R,t.w,t.h)}},vPars:`attribute vec4 aB,aO; uniform vec2 uCenter; uniform vec4 uRing,uPusher,uSeason; uniform float uSnow; varying vec4 vG; ${rd}${ad}
          float gh(vec2 p){ vec3 p3=fract(vec3(p.xyx)*.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }`,vMain:`
          float T=uRing.y*2.; vec2 rel=mod(aB.xy*T-uCenter+T*.5,T)-T*.5; float rr=length(rel); vec2 bp=uCenter+rel+aO.xy;
          vec4 ter=terrainAt(bp); float t=pP.y;
          float vis=(1.-smoothstep(uRing.y*.84,uRing.y*.99,rr+aB.z*uRing.y*.05))*smoothstep(uRing.x*.80,max(uRing.x,.005),rr+.01)*step(aB.z*.98+.02,ter.g);
          float H=uRing.w*(.36+.95*aB.w*aB.w+.30*sin(bp.x*.021+sin(bp.y*.017)*2.)*sin(bp.y*.026))*aO.w*vis; H*=mix(1.,.55,uSnow)*mix(1.,.80,uSeason.w);
          float dc=distance(bp,cameraPosition.xz); float cg=cameraPosition.y-ter.r;
          #ifndef DEPTH_PASS
          H*=mix(1.,smoothstep(3.,30.,dc),1.-smoothstep(uRing.w*.8,uRing.w*2.2,cg));   /* 镜头贴地时给眼前让路 */
          #endif
          H=max(H,0.);
          float yaw=aB.z*39.+aO.z; vec2 dir=vec2(cos(yaw),sin(yaw)); vec2 wv=windAt(bp);
          vec2 lean=dir*(.16+.42*fract(aB.w*7.7))+wv*(.55+.35*fract(aB.z*5.3))+vec2(sin(uTime*3.1+aB.z*60.),cos(uTime*2.7+aB.w*60.))*.02;
          vec2 pd=bp-uPusher.xz; float pr=1.-smoothstep(0.,26.,length(pd)); pr*=1.-smoothstep(8.,46.,abs(uPusher.y-ter.r-H*.6)); lean+=normalize(pd+.01)*pr*.75;
          float L=length(lean); float bendA=min(L,1.25); vec2 ld=lean/max(L,1e-4);
          float s1=sin(bendA*t),c1=cos(bendA*t); float rad=H/max(bendA,.05);      /* 沿圆弧弯曲，草叶不会被拉长 */
          vec3 pos=vec3(bp.x,ter.r-.4,bp.y)+vec3(ld.x*rad*(1.-c1),rad*s1,ld.y*rad*(1.-c1));
          vec3 tan_=vec3(ld.x*s1,c1,ld.y*s1);
          vec3 side=normalize(vec3(-dir.y,0.,dir.x)+vec3(-ld.y,0.,ld.x)*.3); vec3 cv=normalize(cameraPosition-pos); vec3 vs=normalize(cross(tan_,cv)+1e-4);
          side=normalize(mix(side,vs*sign(dot(vs,side)+1e-4),.45));
          float w=uRing.z*(.55+.75*aB.w)*(1.-t*t*.96)*step(.001,H)*(.55+.45*smoothstep(0.,.18,t));
          pos+=side*pP.x*w; vec3 nn=normalize(cross(side,tan_)); nn=normalize(nn+side*pP.x*.55); if(dot(nn,cv)<0.) nn=-nn;
          objectNormal=normalize(mix(nn,vec3(0.,1.,0.),.42)); pP=pos; vG=vec4(t,aB.w,ter.b,fract(aB.z*13.7));`,fPars:`varying vec4 vG; uniform float uSnow,uWet; uniform vec4 uSeason;`,fColor:`
          float t=vG.x; vec3 root=vec3(.030,.052,.010); vec3 a=mix(vec3(.105,.195,.024),vec3(.215,.290,.045),vG.z*1.3-.15); vec3 c=mix(a,vec3(.34,.40,.085),t*t*.62);
          c=mix(c,vec3(.42,.35,.15),step(.90,vG.w)*(.35+.5*t)); 
          c*=mix(vec3(1.),vec3(1.06,1.08,.80),uSeason.x*.6); c=mix(c,mix(vec3(.30,.24,.07),vec3(.44,.32,.12),t),uSeason.z*.55); c=mix(c,mix(vec3(.17,.14,.075),vec3(.36,.30,.18),t),uSeason.w*.75);
          c=mix(root,c,smoothstep(-.05,.62,t)); c*=.82+.36*vG.y; c=mix(c,vec3(.80,.84,.90),uSnow*smoothstep(.25,.9,t)*.85); diffuseColor.rgb=c;`,fRough:`roughnessFactor=mix(mix(.66,.46,t),.22,uWet*.7);`,fLight:`reflectedLight.indirectDiffuse*=mix(.30,1.,smoothstep(0.,.7,t)); reflectedLight.directDiffuse*=mix(.45,1.,smoothstep(0.,.5,t));`+pd(`1.5*smoothstep(.1,.8,t)`)}),l=new oi(r,s);l.frustumCulled=!1,l.receiveShadow=!0,l.renderOrder=2,t.shadow&&(l.castShadow=!0,l.customDepthMaterial=c,c.side=2),this.meshes.push(l),e.add(l)})}update(e,t){let n=this.center.value,r=new F;e.getWorldDirection(r);let i=Math.max(0,Math.min(1,e.position.y/500));n.set(e.position.x+r.x*90*(1-i),e.position.z+r.z*90*(1-i)),this.meshes[0].visible=e.position.y<620}},rf=(e,t,n)=>new F(e,t,n);function af(e){let t=document.createElement(`canvas`);t.width=t.height=512;let n=t.getContext(`2d`),r=new Zu(e===`leaf`?3:8),i=(e,t,r,i,a,o,s)=>{n.save(),n.translate(e,t),n.rotate(r);let c=n.createLinearGradient(0,0,i,0);c.addColorStop(0,s),c.addColorStop(1,o),n.fillStyle=c,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(i*.25,-a,i*.72,-a*.85,i,0),n.bezierCurveTo(i*.72,a*.85,i*.25,a,0,0),n.fill(),n.fillStyle=`rgba(0,0,0,.13)`,n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(i*.25,a,i*.72,a*.85,i,0),n.fill(),n.strokeStyle=`rgba(255,255,230,.35)`,n.lineWidth=1.6,n.beginPath(),n.moveTo(0,0),n.lineTo(i*.95,0);for(let e=1;e<6;e++){let t=e/6*i;n.moveTo(t,0),n.lineTo(t+i*.13,-a*.62),n.moveTo(t,0),n.lineTo(t+i*.13,a*.62)}n.stroke(),n.restore()};n.fillStyle=e===`leaf`?`rgba(150,180,90,0.004)`:`rgba(250,225,230,0.004)`,n.fillRect(0,0,512,512),n.strokeStyle=`#6b5136`,n.lineWidth=5,n.lineCap=`round`;for(let e=0;e<5;e++)n.beginPath(),n.moveTo(512/2,491.52),n.quadraticCurveTo(512/2+(e-2)*40,307.2,512/2+(e-2)*95,512*(.2+Math.abs(e-2)*.09)),n.stroke();if(e===`leaf`)for(let e=0;e<74;e++){let e=r.range(0,V),t=Math.sqrt(r.next())*512*.39,n=r.range(150,235)|0;i(512/2+Math.cos(e)*t*.9,245.76+Math.sin(e)*t,r.gauss(e,.7),r.range(52,88),r.range(15,25),`rgb(${n},${n+18},${n*.62|0})`,`rgb(${n*.68|0},${n*.78|0},${n*.42|0})`)}else{for(let e=0;e<20;e++){let e=r.range(0,V),t=Math.sqrt(r.next())*512*.38;i(512/2+Math.cos(e)*t,245.76+Math.sin(e)*t,e,58,19,`#a9c06a`,`#7d9a45`)}for(let e=0;e<30;e++){let e=r.range(0,V),t=Math.sqrt(r.next())*512*.37,i=512/2+Math.cos(e)*t,a=245.76+Math.sin(e)*t,o=r.range(24,36),s=r.next()*6;for(let e=0;e<5;e++){let t=s+e/5*V,r=i+Math.cos(t)*o*.56,c=a+Math.sin(t)*o*.56,l=n.createRadialGradient(i,a,2,r,c,o*.7);l.addColorStop(0,`#f7c4cf`),l.addColorStop(.5,`#fff1f3`),l.addColorStop(1,`#fbdbe2`),n.fillStyle=l,n.beginPath(),n.ellipse(r,c,o*.52,o*.42,t,0,V),n.fill()}n.fillStyle=`#e9c95a`;for(let e=0;e<9;e++){let t=e/9*V;n.beginPath(),n.arc(i+Math.cos(t)*o*.24,a+Math.sin(t)*o*.24,2.3,0,V),n.fill()}}}let a=new Fi(t);return a.colorSpace=Ke,a.anisotropy=8,a}function of(e){let t=new Zu(e.seed),n=[],r=[],i=(a,o,s,c,l)=>{let u=l===0?10:Math.max(3,Math.round((7-l)*(e.lod||1))),d=[a.clone()],f=o.clone(),p=a.clone();for(let n=0;n<u;n++)f.x+=t.gauss(0,e.wiggle),f.z+=t.gauss(0,e.wiggle),f.y+=l===0?.04:e.up*(l>1?.7:1),f.normalize(),p=p.clone().addScaledVector(f,s/u),d.push(p);if(l<=e.maxGeo){let t=new $i(d),r=Math.max(3,Math.round((l===0?18:l===1?9:l===2?5:3)*(e.lod||1))),i=new Sa(t,u*(l===0?3:l>1?1:2),1,r,!1),a=i.attributes.position,o=u*(l===0?3:l>1?1:2),s=rf(0,0,0);for(let n=0;n<=o;n++){let i=n/o;t.getPointAt(i,s);let u=c*U(1,l===0?.3:.14,i**.85);for(let t=0;t<=r;t++){let o=n*(r+1)+t,c=t/r*V,d=l===0?1+Math.exp(-i*16)*(.75+.5*Math.sin(c*5+e.seed)):1,f=1+(l<2?.07*Math.sin(c*9+i*7):0);a.setXYZ(o,s.x+(a.getX(o)-s.x)*u*d*f,s.y+(a.getY(o)-s.y)*u,s.z+(a.getZ(o)-s.z)*u*d*f)}}i.computeVertexNormals(),n.push(i)}if(l>=e.levels){for(let e=1;e<d.length;e++)r.push({p:d[e],d:f.clone()});return}let m=e.kids[l],h=e.start[l],g=t.next()*V;for(let n=0;n<m;n++){let r=U(h,1,(n+t.next()*.6)/m),a=d[Math.min(u,Math.floor(r*u))].clone().lerp(d[Math.min(u,Math.floor(r*u)+1)],r*u%1);g+=2.39996+t.gauss(0,.3);let o=e.angle[l]*t.range(.8,1.2),p=Math.abs(f.y)>.9?rf(1,0,0):rf(0,1,0),_=rf(0,0,0).crossVectors(f,p).normalize(),v=rf(0,0,0).crossVectors(f,_),y=f.clone().multiplyScalar(Math.cos(o)).addScaledVector(_,Math.cos(g)*Math.sin(o)).addScaledVector(v,Math.sin(g)*Math.sin(o)).normalize();i(a,y,s*e.ratio[l]*U(1.15,.65,(r-h)/(1-h+.01))*t.range(.85,1.15),c*(l===0?.42:.5)*U(1,.6,r),l+1)}};return i(rf(0,0,0),rf(t.gauss(0,.04),1,t.gauss(0,.04)).normalize(),e.height,e.rad,0),{wood:n.length?qd(n):null,tips:r}}function sf(e,{count:t,size:n,seed:r,center:i,radius:a}){let o=new Zu(r),s=[],c=[],l=[],u=[],d=[],f=0,p=rf(),m=rf(),h=rf(),g=rf();for(let r=0;r<t;r++){let t=e[Math.floor(o.next()*e.length)],r=n*o.range(.65,1.3);g.copy(t.p).add(rf(o.gauss(0,n*.28),o.gauss(0,n*.22),o.gauss(0,n*.28))),h.set(o.gauss(0,1),o.gauss(.5,.8),o.gauss(0,1)).normalize(),p.set(-h.z,o.gauss(0,.3),h.x).normalize(),m.crossVectors(h,p).normalize();let _=g.clone().sub(i),v=H(_.length()/a,0,1.2);_.normalize();let y=U(.32,1,W(.35,1,v))*U(.72,1,W(-.6,.6,_.y)),b=o.next();for(let[e,t]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let n=(e*e+t*t)*r*.22;s.push(g.x+(p.x*e+m.x*t)*r-h.x*n,g.y+(p.y*e+m.y*t)*r-h.y*n,g.z+(p.z*e+m.z*t)*r-h.z*n);let i=_.clone().multiplyScalar(1.1).addScaledVector(h,.45).normalize();c.push(i.x,i.y,i.z),l.push(e+.5,t+.5),u.push(y,b,v)}d.push(f,f+1,f+2,f,f+2,f+3),f+=4}let _=new Lr,v=(e,t)=>new R(e,t);return _.setAttribute(`position`,v(s,3)),_.setAttribute(`normal`,v(c,3)),_.setAttribute(`uv`,v(l,2)),_.setAttribute(`aL`,v(u,3)),_.setIndex(d),_}var cf=class{constructor(e,t,n){this.scene=e,this.terrain=t;let r=af(`leaf`),i=af(`bloom`),a=n.foliage,o=this.bark=new Na({color:7034432,roughness:.95});fd(o,{vPars:rd,vWorld:`float bh=max(0.,transformed.y); pW.xz+=windAt(pW.xz*.3)*bh*bh*.00001;`,fPars:`uniform float uSnow,uWet;`,fColor:`float r1=fbm3(vL*vec3(.09,.018,.09)*1.),r2=fbm3(vL*vec3(.4,.09,.4)*1.); diffuseColor.rgb=mix(vec3(.060,.044,.032),vec3(.270,.215,.160),r1*.8+r2*.5-.2); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.12,.035),smoothstep(.62,.8,r1)*.55); diffuseColor.rgb*=1.-uWet*.4;`,fNormal:`normal=bumpN(normal,-vViewPosition,(1.-abs(r1*2.-1.))*3.2+r2*1.1,1.);`});let s=(e,t)=>{let n=new Na({map:e,alphaTest:.42,side:2,roughness:.62,alphaToCoverage:!0,envMapIntensity:.9});return fd(n,{depthMap:e,depthAlphaTest:.42,vPars:`attribute vec3 aL; varying vec3 vA; uniform vec4 uSeason; ${rd}`,vMain:`vA=aL; ${t?`float drop=step(uSeason.x*1.35-.05,aL.y);`:`float drop=step(1.-uSeason.w*1.02,aL.y)+step(1.-uSeason.z*.35,aL.y);`} if(drop>.5) pP=vec3(0.);`,vWorld:`if(drop<.5){ vec2 wv=windAt(pW.xz); float k=aL.z*(6.+4.*aL.y); pW.xz+=wv*k; pW.y+=sin(uTime*(5.+aL.y*4.)+pW.x*.05+aL.y*40.)*uWind.z*1.1; }`,fPars:`varying vec3 vA; uniform vec4 uSeason; uniform float uSnow;`,fColor:`{ vec3 gn=normalize(cross(dFdx(vW),dFdy(vW))); diffuseColor.a*=smoothstep(.22,.50,abs(dot(gn,normalize(cameraPosition-vW)))); }`+(t?`diffuseColor.rgb*=mix(.72,1.15,vA.x);`:`float g=dot(diffuseColor.rgb,vec3(.33)); vec3 sp=vec3(.36,.56,.10),su=vec3(.17,.35,.065); vec3 au=mix(vec3(.80,.26,.035),vec3(.86,.55,.07),smoothstep(.2,.8,vA.y+sin(vW.x*.013)*.3));
            vec3 c=sp*uSeason.x+su*uSeason.y+au*uSeason.z+vec3(.35,.24,.12)*uSeason.w; diffuseColor.rgb=c*g*1.9*(.75+.5*vA.y)*mix(.45,1.,vA.x); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.85),uSnow*.5*vA.x);`),fLight:`reflectedLight.indirectDiffuse*=vA.x;`+pd(`1.25*vA.x`)}),n.userData.depth.side=2,n};this.leafMat=s(r,!1),this.bloomMat=s(i,!0);let c=e=>({height:e*.52,rad:e*.04,levels:3,maxGeo:3,wiggle:.11,up:.035,kids:[9,6,4],start:[.4,.25,.2],ratio:[.92,.6,.55],angle:[1.05,.75,.7]}),l=new Zu(77),u=this.terrain;this.heroes=[];let d=(t,n,r)=>{let i=new vi(r.wood,o,t.length),a=r.leaf&&new vi(r.leaf,this.leafMat,t.length),s=new I;t.forEach(([e,t,n,r],o)=>{s.compose(rf(e,u.height(e,t)-6,t),new Rt().setFromAxisAngle(rf(0,1,0),r),rf(n,n,n)),i.setMatrixAt(o,s),a&&a.setMatrixAt(o,s)});for(let t of[i,a])t&&(t.castShadow=t.receiveShadow=!0,t.customDepthMaterial=t.material.userData.depth,t.frustumCulled=!1,e.add(t))},f=(e,t,n,r,i={})=>{let o=of({...c(t),seed:e,...i}),s=new ar().setFromPoints(o.tips.map(e=>e.p)),l=s.getCenter(rf()),u=s.getSize(rf()).length()*.3;return{wood:o.wood,tips:o.tips,center:l,radius:u,leaf:sf(o.tips,{count:Math.round(n*a),size:r,seed:e+1,center:l.clone().add(rf(0,-u*.2,0)),radius:u})}};d([[-860,-1480,1,0],[2050,-480,.92,2.2],[-1900,1650,1.05,4]],null,f(12,1500,5200,130)),d([[1250,-2100,1,1],[-2750,-900,1.1,3],[2300,1750,.85,5]],null,f(29,1750,5200,145,{angle:[.85,.7,.7],up:.05}));let p=f(41,900,520,190,{lod:.55,levels:2,maxGeo:2,kids:[8,6],start:[.35,.2],ratio:[.8,.6],angle:[1,.8]}),m=f(58,1150,460,170,{lod:.55,levels:2,maxGeo:2,kids:[12,5],start:[.18,.2],ratio:[.42,.5],angle:[.8,.7],up:.08}),h=[],g=[],_=Math.round(420*a);for(let e=0;e<_*6&&h.length+g.length<_;e++){let e=l.next()*V,t=3e3+l.next()**1.3*5200,n=Math.cos(e)*t,r=Math.sin(e)*t;$u(n/1300+5,r/1300,3,61)<.47||(l.chance(.55)?h:g).push([n,r,l.range(.6,1.35),l.next()*V])}d(h,null,p),d(g,null,m),this.appleSpec={seed:7,height:210,rad:15,levels:3,maxGeo:3,wiggle:.15,up:.03,kids:[8,6,4],start:[.42,.25,.2],ratio:[.95,.6,.5],angle:[1.05,.8,.75]},this.apple=of(this.appleSpec),this.apple.center=rf(0,235,0)}plantApple(e,t,n=1,r=0){let i=this.terrain.height(e,t)-3,a=this.apple,o=new I().compose(rf(e,i,t),new Rt().setFromAxisAngle(rf(0,1,0),r),rf(n,n,n));this._al||(this._al=sf(a.tips,{count:1300,size:40,seed:3,center:a.center.clone().add(rf(0,-40,0)),radius:190}),this._ab=sf(a.tips,{count:2900,size:40,seed:5,center:a.center.clone().add(rf(0,-40,0)),radius:180}));for(let[e,t]of[[a.wood,this.bark],[this._al,this.leafMat],[this._ab,this.bloomMat]]){let n=new vi(e,t,1);n.setMatrixAt(0,o),n.castShadow=n.receiveShadow=!0,n.customDepthMaterial=t.userData.depth,n.frustumCulled=!1,this.scene.add(n)}let s=a.center.clone().applyMatrix4(o);return a.tips.map(e=>{let t=e.p.clone().applyMatrix4(o);return{p:t,n:t.clone().sub(s).normalize()}}).filter(e=>e.n.y>-.05&&e.p.distanceTo(s)>70*n)}},lf=class{constructor(e,t){this.scene=e,this.terrain=t;let n=new Zu(31),r=(e,t=4)=>{let r=new Float32Array(e*t);for(let e=0;e<r.length;e++)r[e]=n.next();return r};this.cam={value:new F};let i={uTime:K.uTime,uWind:K.uWind,uSunDir:K.uSunDir,uSunCol:K.uSunCol,uCam:this.cam,uAmt:{value:0},uTerrain:K.uTerrain,uTerrainSize:K.uTerrainSize,uAmb:{value:new L(1,1,1)}},a=()=>({...i,uAmt:{value:0}}),o=new vo;o.setAttribute(`position`,new R([-1,0,0,1,0,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute(`aR`,new ui(r(9e3),4)),o.instanceCount=9e3,this.rain=new oi(o,new ja({uniforms:a(),transparent:!0,depthWrite:!1,side:2,vertexShader:`attribute vec4 aR; uniform vec3 uCam; uniform float uAmt; varying vec2 vQ; varying float vA; ${rd}${ad}
        void main(){ float S=mix(120.,620.,step(.45,aR.w)); vec3 p=aR.xyz*S*2.; p.y-=uTime*(330.+90.*aR.w); vec3 dir=normalize(vec3(uWind.x*uWind.z*.35,-1.,uWind.y*uWind.z*.35)); p.xz+=-dir.xz*p.y*.0; p=mod(p-uCam+S,S*2.)-S+uCam;
          float len=mix(9.,20.,aR.w); vec3 c=normalize(uCam-p); vec3 s=normalize(cross(dir,c)); float d=distance(uCam,p); p+=dir*len*position.y+s*position.x*max(.045,d*.00050); float g=terrainAt(p.xz).r; vA=step(aR.x,uAmt)*step(g,p.y)*smoothstep(4.,24.,d)*(1.-smoothstep(S*.7,S,d)); 
          /* 不让雨落进蜂舍 */ if(abs(p.x)<38.&&p.z>-24.&&p.z<20.&&p.y<122.) vA=0.; vQ=position.xy; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,fragmentShader:`varying vec2 vQ; varying float vA; uniform vec3 uAmb; void main(){ float a=(1.-vQ.x*vQ.x)*sin(vQ.y*3.14159)*vA*.34; if(a<.004) discard; gl_FragColor=vec4(uAmb*1.5,a); }`}));let s=(t,n,i,o)=>{let s=new Lr;s.setAttribute(`position`,new R(new Float32Array(t*3),3)),s.setAttribute(`aR`,new Cr(r(t),4));let c=new Mi(s,new ja({uniforms:{...a(),uH:{value:1e3}},transparent:!0,depthWrite:!1,blending:o?2:1,vertexShader:`attribute vec4 aR; uniform vec3 uCam,uSunDir; uniform float uAmt,uH; varying float vA; varying float vS; ${rd}${ad} void main(){ ${n} }`,fragmentShader:`varying float vA; varying float vS; uniform vec3 uAmb,uSunCol; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.||vA<.003) discard; ${i} }`}));return c.frustumCulled=!1,e.add(c),c},c=e=>`float S=${e}; vec3 p=aR.xyz*S*2.;`,l=`p=mod(p-uCam+S,S*2.)-S+uCam; float d=distance(uCam,p);`;this.snow=s(5200,`${c(`260.`)} p.y-=uTime*(16.+12.*aR.w); p.x+=sin(uTime*(.6+aR.w)+aR.x*40.)*9.+uTime*uWind.x*uWind.z*26.; p.z+=cos(uTime*(.5+aR.y)+aR.z*40.)*9.; ${l} vA=step(aR.w,uAmt)*smoothstep(3.,14.,d)*(1.-smoothstep(S*.75,S,d)); if(abs(p.x)<38.&&p.z>-24.&&p.z<20.) vA=0.; vS=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(.45+.5*aR.x)/gl_Position.w,1.5,40.);`,`gl_FragColor=vec4(uAmb*1.25,vA*(1.-d*d)*.9);`),this.motes=s(900,`${c(`90.`)} p+=vec3(sin(uTime*.31+aR.x*50.),sin(uTime*.23+aR.y*50.)*.8,cos(uTime*.27+aR.z*50.))*7.; p.xz+=uWind.xy*uTime*uWind.z*5.; ${l} float g=terrainAt(p.xz).r; vec3 v=normalize(p-uCam); vS=pow(max(dot(v,uSunDir),0.),5.)*1.3+.05; vA=uAmt*smoothstep(1.5,7.,d)*(1.-smoothstep(S*.6,S,d))*step(g,p.y); if(abs(p.x)<30.&&abs(p.z)<17.&&p.y>60.) vA*=.4; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(.045+.09*aR.w*aR.w)/gl_Position.w,1.2,22.);`,`gl_FragColor=vec4(uSunCol*vS*.16*vec3(1.,.93,.72),vA*(1.-d*d));`,!0),this.fire=s(420,`float a=aR.x*6.2831,R=40.+1100.*pow(aR.y,.8); vec3 p=vec3(cos(a)*R,0.,sin(a)*R+120.); p+=vec3(sin(uTime*.35+aR.x*60.)*22.+sin(uTime*.9+aR.y*30.)*6.,0.,cos(uTime*.31+aR.z*60.)*22.); p.y=terrainAt(p.xz).r+14.+46.*aR.w+sin(uTime*.6+aR.z*50.)*9.; float bl=pow(max(0.,sin(uTime*(.8+aR.z*.9)+aR.x*90.)),3.); vA=uAmt*bl; vS=1.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*3.4/gl_Position.w,3.,90.);`,`float c=exp(-d*d*26.)*5.+exp(-d*d*5.)*.22*(1.-d); gl_FragColor=vec4(vec3(.72,1.,.22)*c*.7,vA);`,!0),this.rain.frustumCulled=!1,e.add(this.rain);let u=[],d=[],f=[],p=[],m=[],h=0;for(let e of[-1,1])for(let t of[0,1]){for(let n=0;n<=12;n++)for(let r=0;r<=5;r++){let i=n/12,a=t?-2.1+i*1.5:-.35+i*1.25,o=(t?2.5:3.3)*(.72+.28*Math.sin(i*Math.PI)),s=r/5,c=Math.cos(a)*o*s,l=Math.sin(a)*o*s*1;u.push(e*c,0,l),d.push(0,1,0);let m=!t&&s>.78&&i>.62,h=Math.hypot(s-.55,i-.45)<.1&&!t,g=m||h?[.09,.085,.08]:[.93,.92,.82];f.push(...g),p.push(e)}for(let e=0;e<12;e++)for(let t=0;t<5;t++){let n=h+e*6+t;m.push(n,n+1,n+7,n,n+7,n+6)}h+=78}let g=new Bi(.16,1.9,4,8).rotateX(Math.PI/2),_=g.attributes.position;for(let e=0;e<_.count;e++)u.push(_.getX(e),_.getY(e),_.getZ(e)),d.push(g.attributes.normal.getX(e),g.attributes.normal.getY(e),g.attributes.normal.getZ(e)),f.push(.1,.09,.08),p.push(0);for(let e of g.index.array)m.push(h+e);let v=new Lr;v.setAttribute(`position`,new R(u,3)),v.setAttribute(`normal`,new R(d,3)),v.setAttribute(`color`,new R(f,3)),v.setAttribute(`aS`,new R(p,1)),v.setIndex(m);let y=new Float32Array(26);for(let e=0;e<26;e++)y[e]=n.next();v.setAttribute(`iS`,new ui(y,1));let b=new Na({vertexColors:!0,side:2,roughness:.7});fd(b,{vPars:`attribute float aS,iS; uniform float uTime;`,vMain:`float fl=sin(uTime*(15.+iS*5.)+iS*60.)*.95+.42; float ca=cos(fl*aS),sa=sin(fl*aS); pP=vec3(pP.x*ca,pP.x*sa*1.,pP.z); pP.y+=-fl*.18; objectNormal=normalize(vec3(-sa,ca,0.)); if(aS==0.) objectNormal=normal;`,fLight:pd(1.1)}),b.userData.depth.side=2,this.bf=new vi(v,b,26),this.bf.castShadow=!0,this.bf.customDepthMaterial=b.userData.depth,this.bf.frustumCulled=!1,e.add(this.bf),this.bfs=Array.from({length:26},()=>({a:n.next()*V,R:n.range(110,900),h:n.range(26,60),s:n.range(.7,1.2),p:n.next()*100,x:0,z:0,y:0}))}update(e,t,n,r,i){this.cam.value.copy(r.position);let a=(e,t)=>{e.material.uniforms.uAmt.value=t,e.visible=t>.003,e.material.uniforms.uH&&(e.material.uniforms.uH.value=i*r.projectionMatrix.elements[5]*.5),e.material.uniforms.uAmb.value=n.ambient},o=n.temp<1.5;if(a(this.rain,o?0:n.rain),a(this.snow,o?n.rain:0),a(this.motes,n.dayAmt*(1-n.rain)*(1-K.uSnow.value)),a(this.fire,n.night*(1-n.rain)*Math.max(0,Math.min(1,(n.temp-9)/5))*(K.uSeason.value.x*.7+K.uSeason.value.y)),this.bf.visible=n.dayAmt>.4&&n.rain<.2&&n.temp>12,this.bf.visible){let e=new I,n=new Rt,r=new vn;this.bfs.forEach((i,a)=>{i.p+=t;let o=i.p,s=i.a+o*.05+Math.sin(o*.31)*.5,c=i.R+Math.sin(o*.23+a)*60,l=Math.cos(s)*c+Math.sin(o*1.3)*9,u=Math.sin(s)*c+Math.cos(o*1.1)*9+60,d=this.terrain.height(l,u)+i.h+Math.sin(o*1.7)*8+Math.sin(o*4.3)*3,f=Math.atan2(l-i.x,u-i.z);i.x=l,i.z=u,i.yaw=i.yaw===void 0?f:i.yaw+Math.atan2(Math.sin(f-i.yaw),Math.cos(f-i.yaw))*Math.min(1,t*4),r.set(-.25,i.yaw,Math.sin(o*2.1)*.3,`YXZ`),e.compose(new F(l,d,u),n.setFromEuler(r),new F(i.s,i.s,i.s)),this.bf.setMatrixAt(a,e)}),this.bf.instanceMatrix.needsUpdate=!0}}},uf=Math.PI*(3-Math.sqrt(5)),q=(e=0,t=0,n=0)=>new F(e,t,n),J=e=>new L(e),df=class{constructor(){this.p=[],this.c=[],this.u=[],this.k=[],this.i=[],this.n=[]}sheet(e,t,n,r,i=()=>.5,a=null,o=0){let s=this.p.length/3,c=.01;for(let s=0;s<=t;s++)for(let l=0;l<=e;l++){let u=l/e,d=s/t,f=n(u,d),p=n(Math.min(1,u+c),d).sub(n(Math.max(0,u-c),d)),m=n(u,Math.min(1,d+c)).sub(n(u,Math.max(0,d-c))),h=p.cross(m);h.lengthSq()<1e-16&&h.set(0,1,0),h.normalize(),a&&(f.applyMatrix4(a),h.transformDirection(a));let g=r(u,d);this.p.push(f.x,f.y,f.z),this.n.push(h.x,h.y,h.z),this.c.push(g.r,g.g,g.b),this.u.push(u,d),this.k.push(i(u,d),o)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=s+n*(e+1)+t,i=r+e+1;this.i.push(r,r+1,i+1,r,i+1,i)}}blob(e,t,n,r,i=.3,a=null,o=0){let s=typeof r==`function`?r:()=>r;this.sheet(e,t,(e,t)=>{let r=-e*V,i=t*Math.PI,a=Math.sin(i),s=1+o*Math.sin(r*3+i*5);return q(Math.cos(r)*a*n.x*s,-Math.cos(i)*n.y,Math.sin(r)*a*n.z*s)},s,()=>i,a,1)}tube(e,t,n,r,i=.25){let a=new $i(e),o=Math.max(3,e.length*3),s=a.computeFrenetFrames(o),c=typeof r==`function`?r:()=>r,l=this.p.length/3;for(let e=0;e<=o;e++){let r=e/o,l=a.getPoint(r),u=t(r),d=s.normals[e],f=s.binormals[e],p=c(0,r);for(let e=0;e<=n;e++){let t=e/n*V,a=d.clone().multiplyScalar(Math.cos(t)).addScaledVector(f,Math.sin(t));this.p.push(l.x+a.x*u,l.y+a.y*u,l.z+a.z*u),this.n.push(a.x,a.y,a.z),this.c.push(p.r,p.g,p.b),this.u.push(e/n,r),this.k.push(i,1)}}for(let e=0;e<o;e++)for(let t=0;t<n;t++){let r=l+e*(n+1)+t,i=r+n+1;this.i.push(r,r+1,i+1,r,i+1,i)}}geometry(){let e=new Lr,t=(e,t)=>new R(e,t);return e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`color`,t(this.c,3)),e.setAttribute(`uv`,t(this.u,2)),e.setAttribute(`aK`,t(this.k,2)),e.setIndex(this.i),e}},ff=(e,t=0,n=0,r=0,i=1)=>new I().compose(e,new Rt().setFromEuler(new vn(t,n,r,`YXZ`)),q(i,i,i));function pf(e,t,{rise:n=.3,curl:r=.5,cup:i=.15,shape:a=`round`,notch:o=0,ruffle:s=0,ph:c=0}={}){let l=e=>a===`strap`?Math.min(1,.42+e*2.4)*(1-e**14):a===`lance`?Math.sin(e**.62*Math.PI*.97+.02)**.8:a===`heart`?Math.sin(e**.75*Math.PI*.84)*1.05:Math.sin(Math.min(1,.06+e*.94)*Math.PI*.8)**.8;return(u,d)=>{let f=u*2-1;n-r*d;let p=d;o&&(p=d*(1-o*W(.75,1,d)*(a===`strap`?Math.abs(Math.sin(u*Math.PI*5)):Math.exp(-f*f*9))));let m=r===0?1e-4:r,h=(Math.sin(n)-Math.sin(n-m*p))/m,g=(Math.cos(n-m*p)-Math.cos(n))/m;return q(f*t*.5*l(d),g*e+i*t*f*f*l(d)+s*e*Math.sin(u*13+c)*d*d,h*e)}}var mf=(e,t,n,r=.5)=>(i,a)=>a<r?e.clone().lerp(t,a/r):t.clone().lerp(n,(a-r)/(1-r)),hf=(e=.05,t=.95,n=.45)=>(r,i)=>U(e,t,W(n-.1,n+.1,i));function gf(e,t,n=1){let r=new df,i=new Zu(e.length*131+7),a=(e,t=1)=>Math.max(t,Math.round(e*n)),o=0,s=(e,t,n,o,s=6127672,c=-.9)=>{for(let l=0;l<t;l++)r.sheet(2,a(5,2),pf(n,o,{rise:c,curl:-.5,shape:`lance`}),mf(J(s),J(s),J(8824146)),()=>.15,ff(q(0,e,0),0,l/t*V+i.range(-.1,.1)))};if(e===`dandelion`){o=t*.4,r.blob(a(16,6),a(8,3),q(t*.36,t*.34,t*.36),J(7180094),.1,ff(q(0,-t*.1,0))),s(-t*.28,a(14,6),t*.55,t*.13,6587962,-1.15);let e=a(210,34);for(let o=0;o<e;o++){let s=Math.sqrt((o+.5)/e),c=o*uf,l=t*U(.42,1,s**.8)*i.range(.92,1.06),u=t*U(.07,.118,s)*(n<.6?1.9:1),d=U(1.45,.12,s**1.15)+i.gauss(0,.05),f=J(16100352),p=J(16765466).lerp(J(16758784),(1-s)*.7),m=J(16772698);r.sheet(a(4,1),a(7,2),pf(l,u,{rise:d,curl:.35+s*.25,cup:.25,shape:`strap`,notch:n>.6?.06:0}),mf(f,p,m),hf(.05,.95,.5-.3*(1-s)),ff(q(Math.sin(c)*t*.2*s,t*.2*(1-s*s),Math.cos(c)*t*.2*s),0,c))}if(n>.4)for(let e=0;e<a(46);e++){let n=Math.sqrt(e/46)*.62,a=e*uf,o=Math.sin(a)*t*n*.55,s=Math.cos(a)*t*n*.55,c=t*.2;r.tube([q(o,c,s),q(o*1.1,c+t*.2,s*1.1),q(o*1.35+i.gauss(0,.06),c+t*.32,s*1.35)],()=>t*.011,3,J(16758528),.1)}}else if(e===`sunflower`||e===`aster`||e===`daisy`){let c=e===`sunflower`,l=e===`daisy`,u=t*(c?.46:l?.3:.24);o=u*(c?.2:.52);let d=c?[J(14252032),J(16757256),J(16764980)]:l?[J(15264472),J(16777215),J(16777215)]:[J(6964656),J(9991132),J(12625394)];(c?[[a(21,13),1,.1],[a(20,0),.88,.34]]:l?[[a(26,12),1,.1]]:[[a(38,14),1,.1],[a(24,0),.9,.26]]).forEach(([e,o,s],f)=>{for(let p=0;p<e;p++){let m=(p+f*.5)/e*V+i.gauss(0,.025),h=(t-u*.82)*o*i.range(.9,1.08),g=t*(c?.27:l?.155:.098)*(n<.6?1.35:1);r.sheet(a(6,2),a(9,3),pf(h,g,{rise:s+i.gauss(0,.07),curl:i.range(.15,.5),cup:.22,shape:`lance`,ph:p,ruffle:c?.012:0}),mf(d[0],d[1],d[2],.4),hf(.04,.95,c?.5:.35),ff(q(Math.sin(m)*u*.82,0,Math.cos(m)*u*.82),0,m))}});let f=c?.18:.52,p=e=>u*f*Math.sqrt(Math.max(0,1-e*e));r.sheet(a(28,10),a(8,3),(e,t)=>q(-Math.sin(e*V)*u*t,p(t)-u*.05,-Math.cos(e*V)*u*t),(e,t)=>c?J(3809800).lerp(J(7027980),t):J(12089864),()=>.04);let m=a(c?420:l?170:90,c?60:24);for(let e=0;e<m;e++){let t=Math.sqrt((e+.5)/m),i=e*uf,a=u*(c?.058:l?.095:.125)*(n<.6?2:1),o=q(Math.sin(i)*u*t*.97,p(t*.97),Math.cos(i)*u*t*.97),s=c?W(.42,.72,t):W(.3,.7,t),d=c?J(5058316).lerp(J(14916116),s):J(14263570).lerp(J(16765498),s);r.blob(n>.6?5:4,n>.6?3:2,q(a,a*(1.1+s*.9),a),d,.06,ff(o,t*.5,i))}r.blob(a(18,7),a(6,3),q(u*1.02,u*.42,u*1.02),J(5600815),.1,ff(q(0,-u*.26,0))),s(-u*.14,c?a(22,9):a(16,7),u*(c?1.2:.9),u*(c?.38:.24),5403697,-.35)}else if(e===`cornflower`){o=t*.42;for(let e=0;e<a(11,7);e++){let n=e/a(11,7)*V;for(let e=-2;e<=2;e++)r.sheet(a(3,1),a(6,3),pf(t*i.range(.86,1.02),t*.17,{rise:.62+Math.abs(e)*-.05,curl:.85,shape:`lance`}),mf(J(1847200),J(3365096),J(7181055)),()=>.8,ff(q(0,0,0),0,n+e*.1))}for(let e=0;e<a(26,10);e++){let n=Math.sqrt(e/26)*.32,i=e*uf;r.tube([q(0,0,0),q(Math.sin(i)*t*n*.7,t*.34,Math.cos(i)*t*n*.7),q(Math.sin(i)*t*n*1.4,t*.56,Math.cos(i)*t*n*1.4)],e=>t*.022*(1+e),4,J(5910426),.5)}r.blob(a(14,6),a(8,4),q(t*.24,t*.32,t*.24),(e,t)=>J(6126144).lerp(J(3095068),Math.abs(Math.sin(e*30)*Math.sin(t*16))*.5),.1,ff(q(0,-t*.24,0)))}else if(e===`poppy`){o=t*.24;for(let e=0;e<4;e++){let n=e%2;r.sheet(a(18,6),a(14,5),pf(t*(n?1.02:.92),t*1.75,{rise:n?.62:.8,curl:.55,cup:.16,ruffle:.055,ph:e*2.3}),(e,t)=>J(12061186).lerp(J(16068620),W(.1,.8,t)).lerp(J(852486),(1-W(.12,.26,t+Math.abs(e-.5)*.22))*.95),hf(.02,.5,.3),ff(q(0,0,0),0,e*Math.PI/2+i.gauss(0,.06)))}r.blob(a(14,7),a(8,4),q(t*.13,t*.17,t*.13),J(8362581),.3,ff(q(0,t*.15,0))),r.sheet(a(20,9),2,(e,n)=>q(-Math.sin(e*V)*t*.145*n,t*.3+(Math.cos(e*V*10)*.02-.03)*t*n,-Math.cos(e*V)*t*.145*n),e=>Math.cos(e*V*10)>.2?J(2890274):J(10203242),()=>.1);for(let e=0;e<a(56,12);e++){let n=e*uf,a=i.range(.2,.34),o=i.range(.16,.32),s=q(Math.sin(n)*t*a,t*o,Math.cos(n)*t*a);r.tube([q(Math.sin(n)*t*.08,0,Math.cos(n)*t*.08),s],()=>t*.008,3,J(2757664),.1),r.blob(5,3,q(t*.02,t*.034,t*.02),J(3812426),.3,ff(s,0,n))}}else if(e===`clover`){o=t*1.36;let e=a(92,26);for(let o=0;o<e;o++){let s=(o+.5)/e,c=1-s*1.62,l=o*uf,u=Math.sqrt(Math.max(0,1-c*c)),d=q(Math.sin(l)*u,c,Math.cos(l)*u).normalize(),f=t*i.range(.55,.68),p=W(.62,1,s),m=new I().compose(d.clone().multiplyScalar(t*.46).add(q(0,t*.6,0)),new Rt().setFromUnitVectors(q(0,0,1),d.clone().add(q(0,p*-.9+.15,0)).normalize()),q(1,1,1)),h=J(13229216).lerp(J(11898730),p),g=J(16777215).lerp(J(15123124),p*.8+(i.next()<.3?.2:0));r.sheet(a(6,3),a(6,2),pf(f,t*.24,{rise:.1,curl:-.35,cup:1.1,shape:`heart`}),mf(h,g,g),hf(.1,.7,.4),m),n>.5&&r.sheet(3,4,pf(f*.72,t*.16,{rise:-.12,curl:.3,cup:1.2,shape:`lance`}),mf(h,g,J(16773870)),()=>.5,m)}}else if(e===`rape`){o=t*1.55;let e=J(8364100);r.tube([q(0,-t*.4,0),q(0,t*.6,0),q(0,t*1.5,0)],e=>t*U(.075,.035,e),a(7,4),e);let s=a(24,11);for(let o=0;o<s;o++){let c=o/s,l=o*uf,u=t*U(.02,1.42,c),d=t*U(1.05,.3,c**.85),f=q(Math.sin(l)*d,u+t*.22,Math.cos(l)*d);if(n>.35&&r.tube([q(0,u-t*.15,0),q(f.x*.5,f.y-t*.16,f.z*.5),f],()=>t*.022,3,e),c>.7){r.blob(a(12,5),a(9,4),q(t*.085,t*.13,t*.085),J(12044618),.3,ff(f,.4,l));continue}let p=ff(f,U(.95,.25,c),l,0),m=t*i.range(.4,.47);for(let e=0;e<4;e++)r.sheet(a(5,2),a(6,2),pf(m,m*.82,{rise:.55,curl:.95,cup:.05,shape:`round`}),mf(J(14271002),J(16769310),J(16773194)),hf(.05,.95,.42),p.clone().multiply(ff(q(0,0,0),0,e*Math.PI/2+.4)));if(n>.5)for(let e=0;e<6;e++){let t=e/6*V,n=q(Math.sin(t)*m*.16,m*.34,Math.cos(t)*m*.16);r.blob(4,3,q(m*.045,m*.085,m*.045),J(15777792),.08,p.clone().multiply(ff(n)))}r.blob(5,4,q(m*.055,m*.2,m*.055),J(11125322),.1,p.clone().multiply(ff(q(0,m*.2,0))))}}else if(e===`lavender`){o=t*6.1;let e=a(9,5);r.tube([q(0,-t,0),q(0,t*3,0),q(0,t*6,0)],e=>t*U(.1,.05,e),a(6,4),J(8361064));for(let o=0;o<e;o++){let s=o/(e-1),c=t*U(0,5.6,s**.92),l=a(9,5),u=U(1,.55,s*s);for(let e=0;e<l;e++){let s=e/l*V+o*.7,d=q(Math.sin(s)*t*.42*u,c,Math.cos(s)*t*.42*u);if(ff(d,-.95+i.gauss(0,.12)+.5495,s),r.blob(a(7,4),a(5,3),q(t*.15*u,t*.36*u,t*.15*u),(e,t)=>J(4863624).lerp(J(8020668),t),.35,ff(d,.75,s)),i.next()<.72&&n>.4){let e=ff(q(Math.sin(s)*t*.8*u,c+t*.3*u,Math.cos(s)*t*.8*u),.8,s);for(let n=0;n<5;n++)r.sheet(2,3,pf(t*.28*u,t*.24*u,{rise:.35,curl:.5}),mf(J(7163844),J(10849008),J(13021951)),()=>.75,e.clone().multiply(ff(q(0,0,0),0,n/5*V)))}}}}else{o=t*.22;for(let e=0;e<5;e++)r.sheet(a(10,4),a(10,4),pf(t*i.range(.94,1.04),t*.98,{rise:.62,curl:.6,cup:.2,ruffle:.02,ph:e}),(e,t)=>J(16033979).lerp(J(16777215),W(0,.55,t)).lerp(J(16763350),W(.75,1,t)*.55),hf(.05,.7,.35),ff(q(0,0,0),0,e/5*V));for(let e=0;e<a(20,6);e++){let n=e/a(20,6)*V+i.gauss(0,.1),o=i.range(.12,.34),s=i.range(.28,.46),c=q(Math.sin(n)*t*o,t*s,Math.cos(n)*t*o);r.tube([q(Math.sin(n)*t*.05,0,Math.cos(n)*t*.05),c],()=>t*.011,3,J(16315360),.4),r.blob(5,4,q(t*.03,t*.044,t*.03),J(15976762),.08,ff(c,.4,n))}r.blob(a(8,5),4,q(t*.11,t*.1,t*.11),J(10139738),.1),s(-t*.05,5,t*.45,t*.18,8034888,.1)}return{geo:r.geometry(),perch:o}}function _f(e,t,n=1){let r=new df,i=new Zu(e.length*77+3),a=(e,t=1)=>Math.max(t,Math.round(e*n)),o=J(4877096),s=J(8034885),c={dandelion:.017,clover:.013,rape:.0095,lavender:.0075,sunflower:.0105,aster:.0085,daisy:.0095,cornflower:.0075,poppy:.0072,apple:.02}[e]||.01;r.tube([q(0,-.02,0),q(.012,.35,-.01),q(-.01,.7,.008),q(0,1,0)],e=>c*U(1.15,.75,e),a(8,4),(t,n)=>o.clone().lerp(e===`dandelion`?J(10132066):s,n*.7));let l=(e,t,n,i,c,l,u={})=>r.sheet(a(u.lobe?14:6,2),a(u.lobe?22:9,3),(()=>{let e=pf(t,n,{rise:c,curl:l,cup:u.heart?.1:-.12,shape:u.heart?`heart`:`lance`,ruffle:u.heart?.012:0});return(t,n)=>{Math.abs(t*2-1);let r=e(t,n);if(u.lobe){let e=1-.72*Math.abs(Math.sin(n*Math.PI*u.lobe))**1.4*W(.95,.45,n);r.x*=e}return r}})(),(e,t)=>{let n=1-W(0,.1,Math.abs(e-.5));return o.clone().lerp(s,.25+.5*t).lerp(J(11848074),n*.55)},()=>.12,ff(q(0,e,0),0,i));if(e===`dandelion`||e===`daisy`){let t=a(e===`daisy`?9:8,4);for(let r=0;r<t;r++)l(0,i.range(.55,.92)*(e===`daisy`?.5:1),e===`daisy`?.13:.24,r*uf+i.gauss(0,.2),i.range(.5,1),i.range(.9,1.5),e===`dandelion`&&n>.5?{lobe:5}:{})}else if(e===`clover`)for(let e=0;e<a(6,3);e++){let t=e*uf+1,n=i.range(.45,.85),c=i.range(.16,.4),l=q(Math.sin(t)*c,n,Math.cos(t)*c);r.tube([q(0,0,0),q(l.x*.5,n*.6,l.z*.5),l],()=>.01,4,s);for(let e=0;e<3;e++)r.sheet(a(8,3),a(7,3),pf(.21,.19,{rise:.28,curl:.35,cup:-.1,shape:`heart`,notch:.1}),(e,t)=>{let n=Math.abs(e-.5),r=Math.exp(-(((t-.52+n*.5)/.055)**2));return o.clone().lerp(s,t*.5).lerp(J(12900516),r*.75)},()=>.12,ff(l,0,t+e/3*V))}else if(e===`sunflower`)for(let e=0;e<a(9,5);e++)l(.1+e*.083,i.range(.2,.28),i.range(.19,.25),e*uf,.62,i.range(.7,1.1),{heart:1});else if(e===`poppy`)for(let e=0;e<a(5,3);e++)l(.02+e*.05,.34,.12,e*uf,.8,1.1,n>.5?{lobe:6}:{});else if(e===`rape`)for(let e=0;e<a(8,4);e++)l(.06+e*.1,U(.36,.16,e/8),U(.15,.06,e/8),e*uf,.75,.9);else if(e!==`apple`)for(let t=0;t<a(e===`lavender`?12:9,4);t++)l(.03+t*(e===`lavender`?.035:.085),i.range(.18,.28),e===`aster`?.055:.028,t*uf,1,.7);return r.geometry()}var vf=new I,yf=new Rt,bf=new Rt,xf=new F,Sf=new F,Cf={x:0,y:0};new L;var wf=new F(0,1,0),Tf=.26;function Ef(){let e=`attribute vec2 aK; attribute vec4 iF; varying vec2 vK,vU; varying float vR; ${rd}`,t=`varying vec2 vK,vU; varying float vR; uniform float uBeeVis,uSnow,uWet; uniform vec4 uSeason;`,n=new Na({vertexColors:!0,side:2,roughness:.56,envMapIntensity:.9});fd(n,{vPars:e,vMain:`vK=aK; vU=uv; vR=iF.z; pP.xz*=1.+.02*sin(uTime*7.+iF.z*50.+pP.y)*uWind.z;`,vWorld:`{ vec2 wv=windAt(instanceMatrix[3].xz)*${Tf}; float h=iF.y; pW.xz+=wv*h; pW.y-=dot(wv,wv)*h*.45; }`,fPars:t,fColor:`float vein=abs(fract(vU.x*9.)-.5)*2.; vein=smoothstep(.55,1.,vein)*(1.-vK.y)*(1.-smoothstep(.12,.45,fwidth(vU.x*9.))); diffuseColor.rgb*=1.-vein*.10*smoothstep(0.,.5,vU.y); diffuseColor.rgb*=.90+.20*vR;
      /* 蜜蜂视觉：花瓣外缘强烈反射紫外，花心全黑 —— 一个指向花蜜的靶子 */
      vec3 bv=mix(vec3(.02,.02,.05),vec3(.35,.45,1.8),vK.x); diffuseColor.rgb=mix(diffuseColor.rgb,bv,uBeeVis*.85);`,fRough:`roughnessFactor=mix(.56,.30,uWet);`,fNormal:`normal=bumpN(normal,-vViewPosition,vein*.004,1.);`,fLight:pd(`mix(1.15,.25,vK.y)`)});let r=new Na({vertexColors:!0,side:2,roughness:.6,envMapIntensity:.8});fd(r,{vPars:e,vMain:`vK=aK; vU=uv; vR=iF.z; float ty=max(0.,pP.y);`,vWorld:`{ vec2 wv=windAt(instanceMatrix[3].xz)*${Tf}; float h=iF.y; pW.xz+=wv*h*ty*ty; pW.y-=dot(wv,wv)*h*.45*ty*ty*ty; }`,fPars:t,fColor:`float vv=abs(fract(vU.y*8.-abs(vU.x-.5)*3.)-.5)*2.; diffuseColor.rgb*=.62*(1.-smoothstep(.8,1.,vv)*.18*(1.-vK.y))*(.85+.3*vR); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.30,.20,.07),uSeason.w*.75+uSeason.z*.25); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.8),uSnow*.5);`,fRough:`roughnessFactor=mix(.58,.28,uWet);`,fLight:pd(`mix(1.2,.2,vK.y)`)});for(let e of[n,r])e.userData.depth.side=2;return{petal:n,leaf:r}}var Df=class{constructor(e,t,n,r){this.spec=t,this.flowers=[],this.cap=r;let i=t.id,a=(t,n,r)=>{let i=new vi(t,n,r);i.instanceMatrix.setUsage(Qe);let a=new ui(new Float32Array(r*4),4);return a.setUsage(Qe),t.setAttribute(`iF`,a),i.castShadow=i.receiveShadow=!0,i.customDepthMaterial=n.userData.depth,i.frustumCulled=!1,i.count=0,e.add(i),i},o=gf(i,t.headR,1),s=gf(i,t.headR,.32);this.perch=o.perch;let c=Math.min(r,240);this.head=[a(o.geo,n.petal,c),a(s.geo,n.petal,r)],this.stem=i===`apple`?null:[a(_f(i,t.h,1),n.leaf,c),a(_f(i,t.h,.4),n.leaf,r)],this.R=t.h*2.4+t.headR*9+40}sort(e){let t=[0,0],n=e.position,r=e.getWorldDirection(xf).clone(),i=this.R*this.R;for(let e of this.flowers){let a=e.x-n.x,o=e.headY-n.y,s=e.z-n.z,c=a*a+o*o+s*s;if(c>14400&&a*r.x+o*r.y+s*r.z<-30)continue;let l=c<i?0:1;if(l===0&&t[0]>=this.head[0].instanceMatrix.count&&(l=1),t[l]>=this.cap)continue;let u=t[l]++,d=e.patch?e.patch.blooming:e.bloom;e.bl=d;let f=e.scale*(.12+.88*d);Sf.set(f,f,f),vf.compose(xf.set(e.x,e.headY,e.z),e.q,Sf),vf.toArray(this.head[l].instanceMatrix.array,u*16);let p=this.head[l].geometry.attributes.iF.array;if(p[u*4]=e.headY-e.y,p[u*4+1]=e.stemH,p[u*4+2]=e.rand,p[u*4+3]=d,this.stem){let t=e.headY-e.y;Sf.set(t,t,t),yf.setFromAxisAngle(wf,e.rand*V),vf.compose(xf.set(e.x,e.y,e.z),yf,Sf),vf.toArray(this.stem[l].instanceMatrix.array,u*16),this.stem[l].geometry.attributes.iF.array.set([t,e.stemH,e.rand,d],u*4)}}for(let e=0;e<2;e++)for(let n of[this.head[e],this.stem?.[e]])if(n){n.count=t[e],n.visible=t[e]>0,n.instanceMatrix.clearUpdateRanges(),n.instanceMatrix.addUpdateRange(0,t[e]*16),n.instanceMatrix.needsUpdate=!0;let r=n.geometry.attributes.iF;r.clearUpdateRanges(),r.addUpdateRange(0,t[e]*4),r.needsUpdate=!0}}},Of=class{constructor(e,t=null,n=null,r={wild:1}){this.scene=e,this.terrain=t,this.trees=n,this.quality=r,this.patches=[],this.flowers=[],this.layers={},this.pollinations=0,this.group=e?new In:null,e&&(e.add(this.group),this.mats=Ef()),this._last=new F(1e9,0,0),this._ld=new F,this.dirty=!0}ground(e,t){return this.terrain?this.terrain.height(e,t):0}_layer(e,t){return this.scene?this.layers[e.id]||(this.layers[e.id]=new Df(this.group,e,this.mats,t)):null}addPatch(e,t,n,r,i,a){let o=Uu.find(t=>t.id===e),s=this._layer(o,620),c={id:this.patches.length,spec:o,cn:o.cn,label:a||o.cn,center:new F(t,this.ground(t,n),n),radius:r,flowers:[],nectarTotal:0,capacity:0,dist:Math.hypot(t,n),blooming:0,known:!1,visits:0,color:o.color},l=s?s.perch:0,u=null;e===`apple`&&this.trees&&(u=this.trees.plantApple(t,n,1,1.2));for(let a=0;a<i;a++){let i=G.next()*V,a=Math.sqrt(G.next())*r,d=G.range(.78,1.22),f=G.next(),p=t+Math.cos(i)*a,m=n+Math.sin(i)*a,h=this.ground(p,m),g=h+o.h*d,_=o.h*d,v=new F(G.gauss(0,.16),1,G.gauss(0,.16));if(u){let e=u[Math.floor(G.next()*u.length)];p=e.p.x+G.gauss(0,5),g=e.p.y+G.range(2,14),m=e.p.z+G.gauss(0,5),h=g,_=6,v.copy(e.n).add(new F(G.gauss(0,.2),.75,G.gauss(0,.2)))}else e===`sunflower`&&v.set(.15+G.gauss(0,.1),.92,.55+G.gauss(0,.1));v.normalize();let y={patch:c,x:p,y:h,z:m,headY:g,stemH:_,scale:d,rand:f,n:v,q:new Rt().setFromUnitVectors(wf,v).multiply(bf.setFromAxisAngle(wf,f*V)),perch:l*d,nectar:G.range(.3,1),pollen:G.range(.4,1),phase:G.next()*V,occupied:null,lastVisit:-99};c.flowers.push(y),this.flowers.push(y),s?.flowers.push(y)}return c.capacity=i,this.patches.push(c),this.dirty=!0,c}headPos(e,t){id(e.x,e.z,Cf);let n=Cf.x*Tf,r=Cf.y*Tf,i=e.stemH;return t.set(e.x+e.n.x*e.perch+n*i,e.headY+e.n.y*e.perch-(n*n+r*r)*i*.45,e.z+e.n.z*e.perch+r*i)}scatterWild(){let e=new Zu(2024),t=this.quality.wild;for(let[n,r]of Wu.entries()){let i=this._layer(r,Math.ceil(r.count*t)),a=0;for(let o=0;o<r.count*t*40&&a<r.count*t;o++){let t=e.next()*V,o=75+e.next()**.75*1700,s=Math.cos(t)*o,c=Math.sin(t)*o;if($u(s/260+n*17,c/260+n*9,3,70+n)<r.patchy+(o<420?-.1:0)||Math.abs(s-Qd(c))<34&&c>0||Math.hypot(s-Zd.x,c-Zd.z)<Zd.r*1.12||this.patches.some(t=>t.spec.id!==`apple`&&Math.hypot(s-t.center.x,c-t.center.z)<t.radius*.8&&e.next()<.85))continue;let l=e.range(.72,1.25),u=this.ground(s,c),d=new F(e.gauss(0,.2),1,e.gauss(.12,.2)).normalize(),f=e.next();i.flowers.push({x:s,y:u,z:c,headY:u+r.h*l,stemH:r.h*l,scale:l,rand:f,n:d,q:new Rt().setFromUnitVectors(wf,d).multiply(bf.setFromAxisAngle(wf,f*V)),bloom:1,spec:r}),a++}}this.dirty=!0}refresh(e){if(e===this._day)return;this._day=e,this.dirty=!0;let t=(e-1)%365+1,n=([e,n])=>W(e-8,e+6,t)*(1-W(n-6,n+8,t));for(let e of this.patches)e.blooming=n(e.spec.bloom);for(let e of Wu){let t=n(e.bloom);for(let n of this.layers[e.id]?.flowers||[])n.bloom=t}}draw(e){if(e.getWorldDirection(xf),!(!this.dirty&&this._last.distanceToSquared(e.position)<400&&this._ld.dot(xf)>.985)){this.dirty=!1,this._last.copy(e.position),this._ld.copy(xf);for(let t in this.layers)this.layers[t].sort(e)}}secrete(e,t){let n=H((t.temp-8)/16,0,1.15),r=H(t.sunAltitude*1.6+.15,0,1),i=t.rain>.4?.25:1;for(let t of this.patches){if(t.blooming<.05)continue;let a=t.spec.nectar*n*r*i*.68*e,o=0;for(let e of t.flowers)e.nectar=H(e.nectar+a,0,1),e.pollen=H(e.pollen+a*.8,0,1),o+=e.nectar;t.nectarTotal=o}}visit(e,t,n){let r=e.patch,i=Math.min(e.nectar,t);e.nectar-=i;let a=Math.min(e.pollen,n);return e.pollen-=a,r.visits++,(a>0||i>0)&&this.pollinations++,{nectar:i*.01*r.spec.nectar,pollen:a*.004*r.spec.pollen,sugar:r.spec.sugar}}pickFlower(e,t,n){let r=null,i=-1/0,a=e.flowers.length,o=Math.floor(G.next()*a);for(let s=0;s<26;s++){let c=e.flowers[(o+s*7)%a];if(c.occupied!=null&&c.occupied!==n)continue;let l=t?Math.hypot(c.x-t.x,c.z-t.z):0,u=c.nectar*2+c.pollen-l*.004;u>i&&(i=u,r=c)}return r}profitability(e){if(e.blooming<.05)return 0;let t=e.nectarTotal/Math.max(1,e.flowers.length),n=1/(1+e.dist/1100);return H(t*e.spec.sugar*2.6*n*(.55+e.blooming*.45),0,1)}totalBlooming(){return this.patches.reduce((e,t)=>e+t.blooming,0)}};function kf(e){let t=ku.foragingRange;for(let[n,r,i,a,o]of[[`rape`,.35,.42,200,420],[`apple`,2.1,.3,150,110],[`dandelion`,3.55,.62,190,260],[`clover`,4.75,.5,210,320],[`lavender`,1.25,.85,160,340],[`sunflower`,5.65,.72,190,90],[`aster`,2.85,.95,165,260]]){let s=t[0]+(t[1]-t[0])*i;e.addPatch(n,Math.cos(r)*s,Math.sin(r)*s,a,o)}}var Af=new F;function jf(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Af.copy(t),Af[r]=0,Af.normalize();let l=.5*o/(o+s),u=1-Af.angleTo(e)/c;return Math.sign(Af[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Mf=class e extends zi{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new F,c=new F,l=new F(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new F,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=jf(m,c,`z`,`y`,i,n),f[a+1]=1-jf(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-jf(m,c,`z`,`y`,i,n),f[a+1]=1-jf(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-jf(m,c,`x`,`z`,i,e),f[a+1]=jf(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-jf(m,c,`x`,`z`,i,e),f[a+1]=1-jf(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-jf(m,c,`x`,`y`,i,e),f[a+1]=1-jf(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=jf(m,c,`x`,`y`,i,e),f[a+1]=1-jf(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},Nf=1;function Pf(e,t,n,r,i=0,a=[0,0,0],o=.28){let s=new Mf(e,t,n,3,Math.min(o,e*.3,t*.3,n*.3)),c=s.attributes.position,l=c.count,u=new Float32Array(l*4),d=(i*7.31+Nf++*3.17)%97,f=[[0,1,2],[1,0,2],[2,0,1]][e>=t&&e>=n?0:t>=n?1:2];for(let e=0;e<l;e++){let t=[c.getX(e),c.getY(e),c.getZ(e)];u[e*4]=t[f[0]],u[e*4+1]=t[f[1]],u[e*4+2]=t[f[2]],u[e*4+3]=d}return s.setAttribute(`aG`,new Cr(u,4)),s.deleteAttribute(`uv`),s.applyMatrix4(new I().compose(new F(...r),new Rt().setFromEuler(new vn(...a)),new F(1,1,1))),s}var Ff=e=>qd(e.map(e=>e.index?e.toNonIndexed():e),!1);function If({a:e=5913118,b:t=12159572,age:n=.4,wax:r=0,moss:i=0}={}){let a=new Na({roughness:.78,metalness:0,envMapIntensity:.8});return fd(a,{uniforms:{uA:{value:new L(e)},uB:{value:new L(t)}},vPars:`attribute vec4 aG; varying vec4 vG;`,vMain:`vG=aG;`,fPars:`varying vec4 vG; uniform vec3 uA,uB; uniform float uSnow,uWet;`,fColor:`
      vec3 q=vec3(vG.x*.035+vG.w*1.7,vG.y,vG.z); float warp=fbm3(vec3(vG.x*.05+vG.w,vG.yz*.22))*3.4;
      vec2 kc=vec2(fract(vG.w*.37)*30.-15.,fract(vG.w*.73)*5.-2.5); float kd=length((vec2(vG.x,vG.y)-kc)*vec2(.55,1.)); float knot=exp(-kd*kd*.55); warp+=knot*3.2;
      float ring=(length(vec2(vG.y+fract(vG.w*.19)*14.-7.,vG.z+6.+fract(vG.w*.31)*7.))*1.15+warp); float gr=pow(abs(sin(ring*2.6)),1.6); float fw=length(fwidth(vG.yz)); float k1=1.-smoothstep(.05,.14,fw),k2=1.-smoothstep(.012,.045,fw); float fib=mix(.5,vn2(vec2(vG.x*.9,(vG.y+vG.z)*7.)+vG.w)*.6+vn2(vec2(vG.x*2.6,(vG.y+vG.z)*13.)+vG.w)*.4,k1),fine=mix(.5,vn2(vec2(vG.x*4.5,(vG.y+vG.z)*30.)+vG.w),k2); float crack=smoothstep(.80,.93,vn2(vec2(vG.x*.16,(vG.y+vG.z)*3.1)+vG.w*3.))*k1;
      float tone=clamp(gr*.55+fib*.45,0.,1.); vec3 c=mix(uA,uB,tone); c*=.80+.35*fract(vG.w*.613); c=mix(c,uA*.35,smoothstep(.55,.95,knot)); c*=.80+.38*fine; c*=1.-crack*.62;
      float weather=fbm3(vW*.09+vG.w)*${n.toFixed(2)}*1.6; c=mix(c,vec3(.27,.255,.235)*(.6+.7*fib),clamp(weather-.12,0.,.8));
      vec3 wn=normalize((vec4(vNormal,0.)*viewMatrix).xyz);
      ${i?`float ms=smoothstep(.50,.72,fbm3(vW*.16)+wn.y*.12-.05); c=mix(c,vec3(.075,.105,.022)*(.6+1.*vnf(vW*2.4)),ms);`:`float ms=0.;`}
      c*=1.-uWet*.35*smoothstep(-.2,.5,wn.y); c=mix(c,vec3(.80,.85,.92),smoothstep(.45,.8,wn.y+(fine-.5)*.3)*uSnow*${r?`0.`:`1.`}); diffuseColor.rgb=c;`,fRough:`roughnessFactor=mix(${r?`.62`:`.84`},.60,tone); roughnessFactor=mix(roughnessFactor,.30,uWet*.6);`,fNormal:`normal=bumpN(normal,-vViewPosition,(fib*.055+fine*.028+gr*.05-crack*.10-smoothstep(.6,1.,knot)*.08)+ms*vnf(vW*3.)*.35,1.);`}),a}var Lf=class{constructor(e){this.scene=e;let t=B.origin,n=B.interior,r=B.wallT,i=n.x/2+r/2,a=n.z/2+r/2;this.group=new In,this.group.position.set(t[0],t[1],t[2]),e&&(e.add(this.group),this._build(n,r,i,a)),this.entranceZ=t[2]+a+.6,this.entrancePos=new F(t[0],t[1]+B.entrance.h*.45,this.entranceZ),this.landingPos=new F(t[0],t[1]+.5,this.entranceZ+B.landing*.45),this.approachPos=new F(t[0],t[1]+12,this.entranceZ+60),this.interiorMin=new F(t[0]-n.x/2+1,t[1]+.6,t[2]-n.z/2+1),this.interiorMax=new F(t[0]+n.x/2-1,t[1]+n.y-1,t[2]+n.z/2-1),this.danceFloor=new F(t[0],t[1]+B.combTop-B.combH*.44,t[2]+(B.combCount-1)/2*B.combSpacing+B.midribT/2+B.cellDepth+.62),this.danceFloorNormal=1,this.combZ=[];for(let e=0;e<B.combCount;e++)this.combZ.push(t[2]+(e-(B.combCount-1)/2)*B.combSpacing);this.faceOffset=B.midribT/2+B.cellDepth+.62}_build(e,t,n,r){let i=(e,t,n=this.group)=>{let r=new oi(Ff(e),t);return r.castShadow=r.receiveShadow=!0,r.customDepthMaterial=t.userData.depth,n.add(r),r},a=If({a:7226400,b:12750160,age:.45}),o=If({a:4860948,b:9397302,age:.1,wax:1}),s=If({a:3942423,b:8675386,age:.85,moss:1}),c=If({a:3811868,b:8084542,age:1,moss:1}),l=[],u=[],d=[],f=(e.y+t)/4;for(let i=0;i<4;i++){let a=f*(i+.5),o=.22;for(let r of[-1,1])l.push(Pf(t,f-o,e.z+t*2+i%2*.5,[r*n,a,0],i*3+r));u.push(Pf(e.x+t*2,f-o,t,[0,a,-r],i*5))}for(let i of[-1,1])for(let a of[-1,1])l.push(Pf(2,e.y+t+.4,2,[i*(n+1.3),(e.y+t)/2,a*(r-.1)],i*7+a*3));l.push(Pf(e.x+t*2+4.4,3,2.4,[0,e.y+t-1.1,r+.5],41)),i(l,a),i(u,o);for(let n=0;n<4;n++)d.push(Pf(e.x+t*2,t,(e.z+t*2)/4-.15,[0,-t/2,(n-1.5)*(e.z+t*2)/4],n+60));for(let n=0;n<6;n++)d.push(Pf((e.x+t*2)/6-.22,1.15,B.landing+n*7%3*.5,[(n-2.5)*(e.x+t*2)/6,-t/2+.32,r+B.landing/2+.3],n+80));for(let e of[-22,22])d.push(Pf(2.6,1.6,B.landing,[e,-t/2-1,r+B.landing/2],e+90),Pf(1.6,1.6,30,[e,-t-11.5,r+10.5],e+92,[-.78,0,0]));for(let n of[-1,1]){let i=(e.x-B.entrance.w)/2+t;d.push(Pf(i,B.entrance.h,t,[n*(e.x/2+t-i/2),B.entrance.h/2,r],n+100))}for(let n of[-1,1])for(let r of[-1,1])d.push(Pf(4.2,B.standH+6,4.2,[n*(e.x/2+1),-t-B.standH/2-1,r*(e.z/2+.5)],n+r*2+120,[r*-.055,0,n*.055],.5));for(let n of[-1,1])d.push(Pf(e.x+9,3.2,2.4,[0,-t-4.2,n*(r-.2)],n+130),Pf(e.x+7,2.4,2,[0,-t-38,n*(r+1.4)],n+134));for(let r of[-1,1])d.push(Pf(2.4,3,e.z+6,[r*(n-1),-t-4.6,0],r+140),Pf(2,2.4,e.z+8,[r*(n+1.6),-t-40,0],r+143));i(d,s),this.frontWall=new In;let p=[],m=B.entrance.h,h=(e.y+t-m)/4;for(let n=0;n<4;n++)p.push(Pf(e.x+t*2,h-.22,t,[0,m+h*(n+.5),r],n+150));i(p,a,this.frontWall),this.frontWall.visible=!1,this.group.add(this.frontWall),this.lid=new In;let g=[],_=.5,v=(e.z/2+10)/Math.cos(_),y=e.y+t+13.5,b=12345,x=()=>(b=b*16807%2147483647)/2147483647;for(let t of[-1,1])for(let n=0;n<7;n++){let r=(n+.5)/7*v,i=-(e.x/2+9);for(;i<e.x/2+9;){let n=4.2+x()*3.4,a=(x()-.5)*.5;g.push(Pf(Math.min(n,e.x/2+9.6-i)-.2,.75,v/7*1.62,[i+n/2,y-Math.sin(_)*r+.55+a*.3,t*Math.cos(_)*r],x()*90,[t*(.425+a*.04),a*.06,0],.22)),i+=n}}g.push(Pf(e.x+20,2,3.4,[0,y+1.25,.9],5,[.42,0,0]),Pf(e.x+20,2,3.4,[0,y+1.25,-.9],6,[-.42,0,0])),i(g,c,this.lid);let S=[],C=y-(e.y+t);for(let r of[-1,1])for(let i=0;i<5;i++){let a=C*(i+.5)/5.4,o=(e.z+t*2+8)*(1-(i+.3)/5.6);S.push(Pf(1.8,C/5.4-.15,o,[r*(n+.4),e.y+t+a,0],i+r*9+170))}S.push(Pf(e.x+t*4,1.6,e.z+t*4,[0,e.y+t+.4,0],180),Pf(e.x+t*2+6,4.4,1.6,[0,e.y+t+2.4,r+1.6],183)),i(S,a,this.lid),this.group.add(this.lid);let w=document.createElement(`canvas`);w.width=1024,w.height=256;let T=w.getContext(`2d`);T.clearRect(0,0,1024,256),T.font=`700 150px "STKaiti","KaiTi","Noto Serif SC",serif`,T.textAlign=`center`,T.textBaseline=`middle`,T.fillStyle=`#fff`,T.letterSpacing=`46px`,T.fillText(`蜜蜂王国`,535,134);let E=new Fi(w);E.anisotropy=8;let ee=If({a:2758411,b:6042903,age:.1,wax:1}),te=-t/2-6.4,D=r+B.landing+.9;i([Pf(33,8.6,1.4,[0,te,D],190,[0,0,0],.5),Pf(.35,3.2,.35,[-13,te+5.4,D],191,[0,0,0],.1),Pf(.35,3.2,.35,[13,te+5.4,D],192,[0,0,0],.1)],ee);let ne=new oi(new ya(29,7.25),new Na({color:15249482,metalness:.85,roughness:.34,alphaMap:E,transparent:!0,alphaTest:.4,envMapIntensity:1.6}));ne.position.set(0,te,D+.74),this.group.add(ne);let re=this.lantern=new In,ie=new Na({color:2828068,metalness:.85,roughness:.48}),O=(e,t,n=0,r=0,i=0)=>{let a=new oi(e,t);return a.position.set(n,r,i),a.castShadow=!0,re.add(a),a};O(new Hi(1.9,2.5,.8,24),ie,0,-3.4),O(new Hi(.4,2.6,1.8,24),ie,0,3.6),O(new xa(1,.14,8,24),ie,0,5.1);for(let e=0;e<4;e++){let t=e*Math.PI/2+.78;O(new Hi(.13,.13,6.4,6),ie,Math.cos(t)*2.05,0,Math.sin(t)*2.05)}this.lampGlass=new Na({color:16767392,transparent:!0,opacity:.22,roughness:.08,side:2,depthWrite:!1}),O(new Hi(1.75,1.95,6.2,24,1,!0),this.lampGlass).castShadow=!1,this.flame=new Jr({color:16752704}),O(new ba(.62,16,12).scale(1,1.9,1),this.flame,0,-.9).castShadow=!1;let ae=O(new Sa(new $i([new F(-7.5,5.2,-4),new F(-3.5,8.2,-2),new F(-.4,8,0),new F(0,5.6,0)]),20,.26,8),ie);ae.castShadow=!0,re.position.set(n+9,30,r+2),this.group.add(re),this.lampPos=new F(B.origin[0]+n+9,B.origin[1]+29,B.origin[2]+r+2)}setFrontWall(e){this.frontWall.visible=e}setLid(e){this.lid.visible=e}nearestFace(e){let t=0,n=1/0,r=1;for(let i=0;i<this.combZ.length;i++)for(let a of[1,-1]){let o=this.combZ[i]+a*this.faceOffset,s=Math.abs(e.z-o);s<n&&(n=s,t=i,r=a)}return{comb:t,dir:r,z:this.combZ[t]+r*this.faceOffset}}inside(e){return e.x>this.interiorMin.x-2&&e.x<this.interiorMax.x+2&&e.y>this.interiorMin.y-2&&e.y<this.interiorMax.y+2&&e.z>this.interiorMin.z-2&&e.z<this.interiorMax.z+2}},Rf={ROOT:0,HEAD:1,ABD:2,LEG:8,ANT:32,MAND:36,PROB:38,WING:40},zf={worker:{scale:1,thorax:{c:[0,.02,.3],r:[.43,.405,.5]},neck:[0,-.03,.74],head:1,waist:[0,-.06,-.17],abd:{len:1.66,r:.45,cuts:[0,.12,.33,.53,.71,.87,1]},wing:{fore:2.38,hind:1.62},leg:1,stand:.62},queen:{scale:1.1,thorax:{c:[0,.02,.3],r:[.43,.4,.51]},neck:[0,-.03,.75],head:.95,waist:[0,-.06,-.18],abd:{len:2.75,r:.43,cuts:[0,.1,.29,.49,.68,.85,1]},wing:{fore:2.2,hind:1.48},leg:1.08,stand:.62/1.1},drone:{scale:1.08,thorax:{c:[0,.03,.3],r:[.51,.48,.56]},neck:[0,0,.78],head:1,waist:[0,-.05,-.2],abd:{len:1.72,r:.555,cuts:[0,.13,.34,.54,.72,.88,1]},wing:{fore:2.72,hind:1.85},leg:1.08,stand:.62/1.08},hornet:{scale:2.15,thorax:{c:[0,.02,.3],r:[.41,.41,.56]},neck:[0,0,.8],head:1.1,waist:[0,-.08,-.27],abd:{len:2.05,r:.5,cuts:[0,.16,.36,.55,.73,.88,1]},wing:{fore:2.65,hind:1.7},leg:1.14,stand:.62}},Bf=[[.4,.37,.17,.22],[.42,.42,.2,.24],[.47,.5,.27,.24]],Vf=[[.2,-.27,.6],[.24,-.3,.32],[.23,-.27,.05]],Hf=[[.72,1.1],[1.06,.3],[.92,-.72]],Uf=.86,Wf=Uf*2,Gf={idle:{n:72,dur:3.6},groom:{n:72,dur:2.6},walk:{n:32,dur:1},fly:{n:48,dur:1.6},feed:{n:64,dur:2},work:{n:48,dur:1.5},guard:{n:48,dur:2.6},dance:{n:32,dur:1},lay:{n:24,dur:2.4},troph:{n:48,dur:1.8},fan:{n:32,dur:1.2},sting:{n:24,dur:.7},dead:{n:1,dur:1}};{let e=0;for(let t in Gf)Gf[t].row=e,e+=Gf[t].n}var Kf=(e,t,n)=>new F(e,t,n),qf=Kf(0,1,0),Jf=Kf(),Yf=Kf(),Xf=Kf(),Zf=Kf();function Qf(e,t,n,r=new I){let i=Jf.copy(t).normalize(),a=Yf.crossVectors(n,i);a.lengthSq()<1e-6&&a.set(1,0,0),a.normalize();let o=Xf.crossVectors(i,a);return r.makeBasis(a,o,i),r.setPosition(e),r}var $f=(e,t=0,n=0)=>new I().makeRotationFromEuler(new vn(e,t,n,`YXZ`)),ep=(e,t,n)=>new I().makeTranslation(e,t,n);function tp(e,t){let n=Array(44),r=e.leg,i=ep(0,t.y||0,t.z||0).multiply($f(t.pitch||0,t.yaw||0,t.roll||0));n[Rf.ROOT]=i;let a=t.head||[0,0,0],o=i.clone().multiply(ep(...e.neck)).multiply($f(a[0],a[1],a[2]));n[Rf.HEAD]=o;let s=t.abd||{},c=i.clone().multiply(ep(...e.waist)).multiply($f(-.06+(s.base||0),s.yaw||0,0)),l=e.abd.cuts;for(let t=0;t<6;t++){n[Rf.ABD+t]=c;let r=(l[t+1]-l[t])*e.abd.len*(1+(s.stretch||0)*+(t>0));c=c.clone().multiply(ep(0,0,-r)).multiply($f(-.035+(s.bend||0),s.side||0,0))}for(let e=0;e<6;e++){let a=e%2?1:-1,o=e>>1,s=Bf[o].map(e=>e*r),c=Kf(Vf[o][0]*a,Vf[o][1],Vf[o][2]).applyMatrix4(i),l=t.legs[e],u=Rf.LEG+e*4;if(l.dirs){let e=c.clone();for(let t=0;t<4;t++){let r=Kf(l.dirs[t][0]*a,l.dirs[t][1],l.dirs[t][2]).normalize();l.body!==!1&&r.transformDirection(i),n[u+t]=Qf(e,r,Zf.set(a*.5,1,0).clone()),e.addScaledVector(r,s[t])}}else{let e=l.foot,t=l.n||qf,r=Kf(e.x-c.x,e.y-c.y,e.z-c.z);r.addScaledVector(t,-r.dot(t)).normalize();let i=e.clone().addScaledVector(r,-s[3]).addScaledVector(t,.035+(l.lift||0)*.5),d=i.clone().addScaledVector(r,-.74*s[2]).addScaledVector(t,.67*s[2]),f=d.clone().sub(c),p=f.length(),m=(s[0]+s[1])*.985;p>m&&(d.copy(c).addScaledVector(f,m/p),p=m);let h=f.clone().normalize(),g=H((s[0]*s[0]+p*p-s[1]*s[1])/(2*s[0]*p),-1,1),_=Kf(a*.42,0,o===0?.3:o===2?-.34:0).add(t);_.addScaledVector(h,-_.dot(h)).normalize();let v=c.clone().addScaledVector(h,g*s[0]).addScaledVector(_,Math.sqrt(1-g*g)*s[0]);n[u]=Qf(c,Kf().subVectors(v,c),_),n[u+1]=Qf(v,Kf().subVectors(d,v),_),n[u+2]=Qf(d,Kf().subVectors(i,d),t),n[u+3]=Qf(i,Kf().subVectors(e,i).addScaledVector(t,-.02),t)}}let u=t.ant||[[0,0,0],[0,0,0]];for(let e=0;e<2;e++){let t=e?1:-1,r=u[e],i=o.clone().multiply(Qf(Kf(t*.085,.06,.44),Kf(t*(.52+r[1]),.62+r[0],.62),Kf(0,0,-1)));n[Rf.ANT+e*2]=i;let a=Kf(0,0,.27).applyMatrix4(i),s=Kf(t*(.38+r[1]*1.4),-.3+r[0]*.8+r[2],.92).transformDirection(o);n[Rf.ANT+e*2+1]=Qf(a,s,qf)}for(let e=0;e<2;e++){let r=e?1:-1;n[Rf.MAND+e]=o.clone().multiply(ep(r*.125,-.345,.25)).multiply($f(0,0,r*(t.mand||0)*.7)).multiply(Qf(Kf(0,0,0),Kf(-r*.52,-.8,.22),Kf(0,0,1)))}let d=t.prob||0,f=Kf(0,U(-.3,-.86,d),U(-.95,.42,d)),p=o.clone().multiply(Qf(Kf(0,-.36,.22),f,Kf(0,0,1)));n[Rf.PROB]=p.clone().multiply(new I().makeScale(1,1,U(.62,1,d))),n[Rf.PROB+1]=p.clone().multiply(ep(0,0,.4*U(.62,1,d))).multiply(new I().makeScale(1,1,Math.max(.02,d*(.75+.25*(t.lick||0)))));let m=t.fold??1,h=e.thorax.r[1];for(let t=0;t<4;t++){let r=t%2?1:-1,a=t>1,o=ep(r*e.thorax.r[0]*.5,h*(a?.74:.82),a?.2:.4),s=r*U(a?.3:.06,a?1.5:1.44,m),c=r*U(.06,a?-.05:-.02,m),l=U(-.12,a?.02:.07,m);n[Rf.WING+t]=i.clone().multiply(o).multiply($f(0,s,0)).multiply($f(l*0,0,c)).multiply($f(r*0+(m>.5?0:l),0,0)),m>.5&&n[Rf.WING+t].premultiply(ep(0,a?-.012:.012,0))}return n}function np(e,t){let n=[];for(let r=0;r<6;r++){let i=r%2?1:-1,a=r>>1,o=e.leg,s={foot:Kf(Hf[a][0]*i*o,-e.stand,Hf[a][1]*o)};t&&t(s,r,i,a),n.push(s)}return n}var rp=[[[.42,-.66,.34],[.16,-.3,-.9],[.05,-.3,-.95],[.05,-.42,-.9]],[[.6,-.62,-.1],[.2,-.38,-.9],[.1,-.3,-.95],[.08,-.4,-.92]],[[.46,-.62,-.5],[.24,-.52,-.8],[.14,-.62,-.76],[.1,-.7,-.7]]],ip=(e,t=1,n=1)=>[[Math.sin(e*V*n)*.16*t,Math.sin(e*V*n*2+1)*.14*t,Math.sin(e*V*n*2+2)*.14*t],[Math.sin(e*V*n+1.9)*.16*t,Math.sin(e*V*n*2+3.4)*.14*t,Math.sin(e*V*n*2+.6)*.14*t]];function ap(e,t,n){let r=Math.sin(t*V),i=Math.sin(t*V*2),a=Math.cos(t*V),o={stretch:.022*i,bend:0};switch(e){case`idle`:return{y:.008*i,head:[.04+.05*r,.12*Math.sin(t*V+1),0],ant:ip(t,1.1,1),abd:o,legs:np(n)};case`groom`:{let e=Math.sin(t*V*4),i=.5+.5*Math.sin(t*V);return{y:.03,pitch:-.1,head:[.28+.16*i,.16*r,.22*r],abd:o,mand:.2,ant:[[-.5*i,-.1,-.55*i],[-.5*(1-i),-.1,-.55*(1-i)]],legs:np(n,(t,n,r,a)=>{if(a===0){let n=r>0?i:1-i;t.dirs=[[.3,-.1,.95],[-.1-.15*n,.1+.55*n,.8],[-.35,.35*n+.12*e,.45],[-.3,-.35+.2*e,.25]]}})}}case`walk`:case`dance`:{let a=e===`dance`,o=a?Math.sin(t*V):0;return{y:.012*Math.cos(t*V*2),roll:.03*r+(a?.1*o:0),yaw:a?.26*o:.035*r,head:[.05,-.03*r-(a?.1*o:0),0],ant:ip(t,.8,1),abd:{stretch:.012*i,yaw:a?.2*o:-.05*r,side:a?.07*o:-.012*r},legs:np(n,(e,r,i,o)=>{let s=(o+(i>0?0:1))%2,c=(t*1+s*.5)%1,l=Uf*n.leg*(a?.35:1);if(c<.5)e.foot.z+=l*(.5-c*2);else{let t=(c-.5)*2,n=t*t*(3-2*t);e.foot.z+=l*(-.5+n),e.lift=Math.sin(t*Math.PI)*.22,e.foot.y+=Math.sin(t*Math.PI)*.2,e.foot.x+=i*Math.sin(t*Math.PI)*.05}})}}case`fly`:return{fold:0,y:.02*r,pitch:-.26+.03*r,roll:.03*a,head:[.2+.03*i,.05*r,0],ant:ip(t,.45,1).map(e=>[e[0]+.1,e[1]+.05,e[2]+.12]),abd:{base:-.1+.03*r,bend:-.028+.008*i,stretch:.02*i,side:.01*r},legs:np(n,(e,n,r,i)=>{let a=.06*Math.sin(t*V+n*1.7);e.dirs=rp[i].map((e,t)=>[e[0],e[1]+a*(t+1)*.4,e[2]+a*.3])})};case`feed`:{let e=.5+.5*Math.sin(t*V);return{y:-.05,pitch:.16+.05*e,head:[.32+.16*e,.1*Math.sin(t*V+1),0],prob:.85+.15*e,lick:Math.sin(t*V*6),mand:.5,ant:ip(t,.8,2).map(e=>[e[0]-.3,e[1],e[2]-.35]),abd:{base:.05,bend:-.02,stretch:.055*Math.sin(t*V*3)},legs:np(n,(e,n,r,i)=>{e.foot.y+=-.02+(i===0?.04*Math.sin(t*V*2+n*2):0),e.foot.x*=.92})}}case`work`:return{z:-.1+.05*r,head:[.12*r,.16*Math.sin(t*V*2),.1*a],mand:.5+.5*Math.sin(t*V*5),prob:.25,ant:ip(t,1,2),abd:{stretch:.05*Math.sin(t*V*2),base:.04*r,bend:.01},legs:np(n,(e,n,r,i)=>{let a=[.52,.8,.66][i]*r,o=[.36,-.06,-.52][i];e.foot.set(a,o,[.66,.52,.46][i]+.03*Math.sin(t*V+n)),e.n=Kf(0,0,-1)})};case`guard`:return{y:.06,pitch:-.3+.03*r,head:[.16,.22*r,0],mand:.6+.3*i,ant:ip(t,1.2,2).map(e=>[e[0]+.12,e[1]+.06,e[2]+.15]),abd:{base:.2,bend:-.02,stretch:.02*i},legs:np(n,(e,t,n,i)=>{i===0&&(e.dirs=[[.52,.2,.82],[.32,-.42+.1*r*n,.8],[.1,-.6,.55],[.05,-.75,.35]])})};case`fan`:return{fold:0,y:-.02,pitch:.24+.01*i,head:[.05,0,0],ant:ip(t,.5,1),abd:{base:.06,bend:-.045,stretch:.02*r},legs:np(n)};case`lay`:{let e=W(.1,.5,t)*(1-W(.85,1,t));return{pitch:-.05,head:[.05,0,0],ant:ip(t,.7,1),abd:{base:.02-.14*e,bend:-.05-.11*e,stretch:.05*e},legs:np(n)}}case`troph`:return{y:.02+.01*i,pitch:-.06,head:[.02+.05*r,0,0],prob:.8,lick:Math.sin(t*V*5),mand:.7,ant:ip(t,1.3,4).map(e=>[e[0]-.1,e[1]-.18,e[2]-.05]),abd:{stretch:.045*Math.sin(t*V*2)},legs:np(n)};case`sting`:return{fold:0,pitch:-.45,head:[.2,0,0],mand:.9,ant:ip(t,1,2),abd:{base:-.55-.15*r,bend:-.16-.04*r,stretch:.04},legs:np(n,(e,t,n,r)=>{e.dirs=[[.6,-.7,[.6,.1,-.5][r]],[.3,-.9,[.5,.1,-.2][r]],[.2,-.8,[.5,.2,.1][r]],[.1,-.6,.4]]})};default:return{fold:.72,head:[.35,.1,.1],ant:[[-.4,.1,-.5],[-.5,0,-.4]],prob:.55,abd:{base:-.12,bend:-.09},legs:np(n,(e,t,n,r)=>{e.dirs=[[.5,-.8,[.3,0,-.3][r]],[-.62,-.62,[.2,.05,-.2][r]],[-.8,.1,.1],[-.6,.5,.1]]})}}}function op(e){let t=zf[e],n=0;for(let e in Gf)n+=Gf[e].n;let r=new Float32Array(132*n*4);for(let e in Gf){let n=Gf[e];for(let i=0;i<n.n;i++){let a=tp(t,ap(e,i/n.n,t));for(let e=0;e<44;e++){let t=a[e].elements,o=((n.row+i)*132+e*3)*4;for(let e=0;e<3;e++)for(let n=0;n<4;n++)r[o+e*4+n]=t[n*4+e]}}}let i=new li(r,132,n,E,_);return i.minFilter=i.magFilter=a,i.needsUpdate=!0,i}var Y=(e=0,t=0,n=0)=>new F(e,t,n),X=e=>new L(e),sp={CHITIN:0,EYE:1,POLLEN:2,SOFT:3},cp={worker:{hair:X(14263378),hair2:X(15781772),body:X(1905419),amber:X(12083727),amber2:X(14256676),dark:X(1182470),band:X(14862225),leg:X(2233354),leg2:X(4925968)},queen:{hair:X(12088112),hair2:X(14263388),body:X(2233098),amber:X(9390612),amber2:X(11889188),dark:X(3808266),band:X(13672544),leg:X(5911060),leg2:X(8014368)},drone:{hair:X(11041858),hair2:X(13477482),body:X(1511434),amber:X(8014360),amber2:X(10118438),dark:X(1182727),band:X(12163688),leg:X(1839626),leg2:X(3481618)},hornet:{hair:X(8014368),hair2:X(12092732),body:X(2363658),amber:X(12737032),amber2:X(15243800),dark:X(1903622),band:X(12092732),leg:X(4857610),leg2:X(10112016)}},lp=class{constructor(){this.p=[],this.n=[],this.c=[],this.b=[],this.m=[],this.u=[],this.i=[]}get count(){return this.b.length}vert(e,t,n,r,i,a=0,o=0){this.p.push(e.x,e.y,e.z),this.n.push(t.x,t.y,t.z),this.c.push(n.r,n.g,n.b),this.b.push(r),this.m.push(i[0],i[1],i[2],i[3]||0),this.u.push(a,o)}surf(e,t,n,{bone:r,color:i,mat:a=[.5,0,.5,0],center:o=null,wrap:s=!0,flip:c=!1}){up(n,o)<0&&(c=!c);let l=this.count,u=typeof i==`function`?i:()=>i;for(let i=0;i<=t;i++)for(let l=0;l<=e;l++){let d=l/e,f=i/t,p=n(d,f),m=dp(n,d,f,o,s);c&&m.negate();let h=typeof a==`function`?a(d,f,p,m):a;this.vert(p,m,u(d,f,p,m),r,h,d,f)}for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=l+n*(e+1)+t,i=r+1,a=r+e+1,o=a+1;this._tri(r,i,o),this._tri(r,o,a)}return this}_tri(e,t,n){let r=e=>Y(this.p[e*3],this.p[e*3+1],this.p[e*3+2]),i=r(e),a=r(t).sub(i).cross(r(n).sub(i)),o=a.x*(this.n[e*3]+this.n[t*3]+this.n[n*3])+a.y*(this.n[e*3+1]+this.n[t*3+1]+this.n[n*3+1])+a.z*(this.n[e*3+2]+this.n[t*3+2]+this.n[n*3+2]);a.lengthSq()<1e-16||(o>=0?this.i.push(e,t,n):this.i.push(e,n,t))}geometry(){let e=new Lr,t=(e,t)=>new R(e,t);return e.setAttribute(`position`,t(this.p,3)),e.setAttribute(`normal`,t(this.n,3)),e.setAttribute(`color`,t(this.c,3)),e.setAttribute(`aBone`,t(this.b,1)),e.setAttribute(`aMat`,t(this.m,4)),e.setAttribute(`uv`,t(this.u,2)),e.setIndex(this.i),e.boundingSphere=new kr(Y(),1e6),e}};function up(e,t){let n=0,r=.002;for(let i=0;i<9;i++)for(let a=1;a<8;a++){let o=i/9,s=a/8,c=e(o,s),l=e((o+.5)%1,s),u=e(o+r,s).sub(e(o-r,s)).cross(e(o,s+r).sub(e(o,s-r)));n+=Math.sign(u.dot(t?c.sub(t):c.sub(l)))}return n<0?-1:1}function dp(e,t,n,r,i=!0){let a=.002,o=e=>e,s=e(o(t+a),n).sub(e(o(t-a),n)),c=e(t,Math.min(1,n+a)).sub(e(t,Math.max(0,n-a))),l=s.cross(c);if(e(t,n),l.lengthSq()<1e-14){let t=n<.5?n+.03:n-.03,r=Y();for(let n=0;n<6;n++){let i=n/6;r.add(e(i+a,t).sub(e(i-a,t)).cross(e(i,Math.min(1,t+a)).sub(e(i,Math.max(0,t-a)))).normalize())}return r.lengthSq()>1e-9?r.normalize():Y(0,1,0)}return l.normalize()}var fp=(e,t)=>{let n=e*V,r=t*Math.PI,i=Math.sin(r);return Y(Math.cos(n)*i,Math.cos(r),Math.sin(n)*i)},pp=(e,t)=>{let n=e*V,r=t*Math.PI,i=Math.sin(r);return Y(Math.cos(n)*i,Math.sin(n)*i,Math.cos(r))},mp=class{constructor(e=7){this.r=new Zu(e),this.a={p:[],n:[],c:[],b:[],t:[],s:[],i:[]}}hair(e,t,n,r,i,a,o,s,c){let l=this.a,u=l.b.length;for(let[u,d]of[[0,-1],[0,1],[.55,-1],[.55,1],[1,0]]){l.p.push(e.x,e.y,e.z),l.n.push(t.x,t.y,t.z),l.t.push(n.x,n.y,n.z);let f=u**.8;l.c.push(U(a.r,o.r,f),U(a.g,o.g,f),U(a.b,o.b,f)),l.b.push(s),l.s.push(u,d*i,r,c)}l.i.push(u,u+1,u+3,u,u+3,u+2,u+2,u+3,u+4)}grow(e,t,{bone:n,len:r,width:i,c0:a,c1:o,mask:s,lay:c,up:l=1,jitter:u=.25,center:d=null,wrap:f=!0,uRange:p=[0,1],vRange:m=[0,1]}){let h=this.r,g=.002,_=up(e,d),v=0,y=(t,n)=>e(Math.min(1,t+g),n).sub(e(t,n)).cross(e(t,Math.min(1,n+g)).sub(e(t,n))).length();for(let e=0;e<300;e++)v=Math.max(v,y(h.range(...p),h.range(...m)));let b=0,x=0;for(;b<t&&x++<t*30;){let t=h.range(...p),g=h.range(...m);if(y(t,g)<h.next()*v)continue;let x=e(t,g),S=dp(e,t,g,d,f).multiplyScalar(_),C=s?s(x,S,t,g):1;if(h.next()>C)continue;let w=S.clone().multiplyScalar(l);c&&w.add(typeof c==`function`?c(x,S):c),w.x+=h.gauss(0,u),w.y+=h.gauss(0,u),w.z+=h.gauss(0,u),w.normalize();let T=(typeof r==`function`?r(x,S,t,g):r)*h.range(.65,1.25),E=h.next()*.5,ee=typeof a==`function`?a(x,S,t,g):a,te=typeof o==`function`?o(x,S,t,g):o,D=.8+h.next()*.4;this.hair(x,S,w,T,i,ee.clone().multiplyScalar(D),te.clone().lerp(ee,E*.6).multiplyScalar(D),n,h.next()),b++}}geometry(){let e=this.a,t=new Lr,n=(e,t)=>new R(e,t);return t.setAttribute(`position`,n(e.p,3)),t.setAttribute(`normal`,n(e.n,3)),t.setAttribute(`color`,n(e.c,3)),t.setAttribute(`aBone`,n(e.b,1)),t.setAttribute(`aDir`,n(e.t,3)),t.setAttribute(`aS`,n(e.s,4)),t.setIndex(e.i),t.boundingSphere=new kr(Y(),1e6),t}};function hp(e){let t=zf[e],n=e===`drone`,r=t.head,i=Y(0,0,.22),a=(e,t)=>{let n=fp(e,t),a=n.y,o=.375*(1-.3*W(-.05,-1,a)+.02*a),s=a>0?.345:.455,c=n.z>0?.225:.2;c*=1+.16*W(.2,-.7,a)*(1-Math.abs(n.x))*(n.z>0);let l=.035*Math.exp(-(n.x*n.x)/.05)*W(.55,1,a);return Y(n.x*o*r,(a*s-l)*r,i.z+n.z*c*r)},o=n?{c:Y(.198,.13,.215),r:Y(.222,.385,.265),rz:.34,ry:.12}:e===`queen`?{c:Y(.285,.03,.205),r:Y(.112,.245,.158),rz:.2,ry:.1}:{c:Y(.292,.035,.205),r:Y(.122,.275,.17),rz:.18,ry:.1},s=new Rt().setFromEuler(new vn(0,o.ry,o.rz)),c=e=>(t,n)=>{let i=fp(t,n),a=1+.1*i.y*i.z,c=Y(i.x*o.r.x*a,i.y*o.r.y,i.z*o.r.z).applyQuaternion(s).add(o.c).multiplyScalar(r);return c.x*=e,c},l=e=>o.c.clone().multiplyScalar(r).multiply(Y(e,1,1)),u=Y(...t.thorax.c),d=t.thorax.r,f=(e,t)=>{let n=pp(e,t),r=n.z,i=d[0],a=d[1],o=W(.35,1,r),s=W(-.35,-1,r);i*=1-.1*o-.08*s;let c=n.y*a,l=n.x*i;return n.y>0&&(c*=1+.06*Math.exp(-((r-.15)**2)/.12),c+=.055*Math.exp(-((r+.62)**2)/.018)*W(.1,.8,n.y)*(1-W(.35,.75,Math.abs(n.x))),c-=.03*Math.exp(-((r+.43)**2)/.004)*W(.2,.8,n.y)),c-=.05*s*(n.y>0),Y(u.x+l,u.y+c,u.z+r*d[2])},p=t.abd,m=e=>{let t=W(0,.17,e),r=n?1-H((e-.55)/.45,0,1)**3.2*.62:1-H((e-.34)/.66,0,1)**1.75*.93;return p.r*U(.3,1,t**.75)*(.94+.06*Math.sin(Math.min(1,e*2.2)*Math.PI*.5))*r};return{S:t,head:a,headC:i,eye:c,eyeC:l,thorax:f,tc:u,seg:e=>{let t=p.cuts[e],n=(p.cuts[e+1]-t)*p.len,r=e<5?.055*p.len/1.66:0;return(i,a)=>{let o=i*V,s=-.03+a*(n+r+.03),c=t+s/p.len,l=m(H(c,0,1)),u=H(s/n,0,1.3);l*=U(.93,1.025,W(0,.55,u))*(e===0?U(1,1,0):1),a>.97&&(l*=.965),e===5&&(l=Math.max(.012,l*Math.sqrt(Math.max(0,1-a**5))));let d=Math.sin(o),f=d<0?.84:.93,h=d<0?1-.1*W(.5,1,-d):1;return Y(Math.cos(o)*l,d*l*f*h,-s)}},prof:m,A:p}}var gp=(e,t,n=0)=>(r,i)=>{let a=r*V,[o,s]=t(i);return Y(Math.cos(a)*o,Math.sin(a)*s+n*Math.sin(i*Math.PI),i*e)},_p=(e,t,n=1,r=1,i=1)=>a=>{let o=Math.sqrt(H(1-Math.abs(a*2-1)**14,0,1)),s=U(e,t,a)*(1+(n-1)*Math.sin(a*Math.PI))*o;return[s*r,s*i]};function vp(e,t=1,n=1,r=1){let i=hp(e),a=i.S,o=cp[e],s=new lp,c=new mp(11+e.length),l=a.leg,u=(e,n=5)=>Math.max(n,Math.round(e*t)),d=e===`drone`,f=e===`worker`,p=e===`hornet`;p&&(n*=.1);let m=n<=0&&!p,h=m?o.hair.clone().multiplyScalar(.72):n<.42&&!p?o.body.clone().lerp(o.hair2.clone().multiplyScalar(.62),n<.2?.72:.42):o.body;s.surf(u(44,10),u(32,7),i.head,{bone:Rf.HEAD,center:i.headC,mat:[.42,sp.CHITIN,.8],color:(e,t,n)=>p?X(14186510).lerp(X(15771174),W(-.1,-.4,n.y)).lerp(o.body,.8*W(.24,.32,n.y)):m?o.body.clone().lerp(o.hair,.22*W(-.1,.2,n.z)):o.body.clone().lerp(o.leg2,.35*W(-.18,-.4,n.y))});for(let e of[-1,1])s.surf(u(40,9),u(30,7),i.eye(e),{bone:Rf.HEAD,center:i.eyeC(e),mat:[.16,sp.EYE,0],color:X(d?3807760:p?2756102:1313802)});let g=a.head;if(t>.3)for(let[e,t,n]of d?[[0,.16,.455],[-.055,.22,.435],[.055,.22,.435]]:[[0,.318,.275],[-.075,.322,.205],[.075,.322,.205]]){let r=Y(e*g,t*g,n*g);s.surf(u(14),u(10),(e,t)=>fp(e,t).multiplyScalar(.034).add(r),{bone:Rf.HEAD,center:r,mat:[.06,sp.CHITIN,0],color:X(2757126)})}if(t>.3){let e=Y(0,-.21*g,.355*g);s.surf(u(22),u(14),(t,n)=>{let r=fp(t,n);return Y(r.x*.165*(1-.25*r.y)*g,r.y*.145*g,r.z*.085*g).add(e)},{bone:Rf.HEAD,center:e,mat:[.34,sp.CHITIN,.7],color:p?X(15773744):o.body.clone().lerp(o.leg2,.4)});let t=Y(0,-.375*g,.345*g);s.surf(u(16),u(10),(e,n)=>{let r=fp(e,n);return Y(r.x*.085,r.y*.055,r.z*.045).add(t)},{bone:Rf.HEAD,center:t,mat:[.35,sp.CHITIN,.3],color:o.leg2})}for(let e=0;e<2;e++)s.surf(u(12,4),u(12,3),gp(.175*g,e=>{let t=Math.sqrt(H(1-Math.abs(e*2-1)**10,0,1));return[U(.05,.03,e)*t,.026*t]},.012),{bone:Rf.MAND+e,center:Y(0,0,.1),mat:[.3,sp.CHITIN,.2],color:o.leg2.clone().multiplyScalar(.8)});s.surf(u(12,4),u(10,3),gp(.42,_p(.042,.024,1.1,1.15,.8)),{bone:Rf.PROB,center:Y(0,0,.2),mat:[.32,sp.CHITIN,.2],color:X(5909518)}),t>.25&&s.surf(u(9,4),u(12,3),gp(.34,e=>{let t=U(.017,.01,e)*Math.sqrt(H(1-e**9,0,1))*(1+.25*Math.exp(-((e-.95)**2)/.002));return[t,t]}),{bone:Rf.PROB+1,center:Y(0,0,.15),mat:[.5,sp.SOFT,.1],color:X(10115624)});for(let e=0;e<2;e++){let n=d?11:10,r=d?.56:.47;s.surf(u(10,4),u(8,2),gp(.27,_p(.026,.033,1.05)),{bone:Rf.ANT+e*2,center:Y(0,0,.13),mat:[.38,sp.CHITIN,.5],color:o.leg}),s.surf(u(12,4),t>.5?n*6:u(20,3),(e,i)=>{let a=e*V,o=i*n%1,s=.0305*(t>.5?1-.2*Math.abs(o*2-1)**8:1)*W(0,.02,i+.012)*Math.sqrt(H(1-i**22,0,1))*U(.92,1.04,i);return Y(Math.cos(a)*s,Math.sin(a)*s-.055*i*i,i*r)},{bone:Rf.ANT+e*2+1,center:null,mat:[.62,sp.CHITIN,1],color:(e,t)=>o.leg.clone().lerp(o.leg2,.25+.3*(t>.5?0:1))})}s.surf(u(48,10),u(40,8),i.thorax,{bone:Rf.ROOT,center:i.tc,mat:[n<.3?.92:.55,sp.CHITIN,1],color:(e,t,n)=>m?h.clone().multiplyScalar(.75+.5*W(-.3,.3,n.y)):h});for(let e of[-1,1])if(t>.3){let t=Y(e*a.thorax.r[0]*.8,a.thorax.r[1]*.56,.44);s.surf(u(14),u(10),(n,r)=>{let i=fp(n,r);return Y(i.x*.062,i.y*.05,i.z*.095).applyAxisAngle(Y(0,0,1),-e*.8).add(t)},{bone:Rf.ROOT,center:t,mat:[.25,sp.CHITIN,.2],color:X(5911314)})}s.surf(u(14,5),u(6,2),(e,t)=>{let n=e*V,r=U(.19,.11,W(0,.8,t));return Y(Math.cos(n)*r,-.05+Math.sin(n)*r*.85,-.02-t*.24)},{bone:Rf.ROOT,center:Y(0,-.05,-.1),mat:[.4,sp.CHITIN,.4],color:o.body});let _=t=>(n,r,i,a)=>{let s=a.y,c=H(r*1.08,0,1),l=.035*Math.sin(i.x*14+t*2),u,d=o.amber2,h=o.amber;u=f?[.3,.8,.64,.44,.3,.1][t]:p?[.42,.56,.62,.66,.74,.95][t]:e===`queen`?[.45,.82,.76,.72,.7,.9][t]:[.35,.6,.48,.4,.34,.2][t];let g=d.clone().lerp(h,W(0,u,c)).multiplyScalar(t>2?.8:1),_=W(u-.07+l,u+.07+l,c);return g.lerp(o.dark,_*(e===`queen`?.82:.96)),p?(g.copy(t<2?o.amber:o.amber2).lerp(o.dark,1-W(.3,.46,c+l+.1*Math.abs(Math.sin(n*V*2)))),g):(t===0&&g.lerp(o.dark,.45*(1-W(0,.4,c))),s<0&&g.lerp(o.amber2.clone().multiplyScalar(f?.62:.5),.55*W(0,.7,-s)*(1-_*.5)),r>.955&&t<5&&g.lerp(X(9067048),.5),m&&t<2&&g.lerp(o.hair,.35*(1-c)),m&&t>=2&&t<5&&g.lerp(o.band,.55*W(.02,.1,c)*(1-W(.18,.34,c))*W(-.2,.3,s)),g)};for(let e=0;e<6;e++)s.surf(u(44,9),u(e===5?14:16,3),i.seg(e),{bone:Rf.ABD+e,center:Y(0,0,-.2),mat:(e,t)=>[t>.9?.3:.36,sp.CHITIN,.55,0],color:_(e)});d||s.surf(u(8,4),u(6,2),(e,t)=>{let n=e*V,r=.026*(1-t);return Y(Math.cos(n)*r,Math.sin(n)*r-.02,-(i.A.cuts[6]-i.A.cuts[5])*i.A.len-t*.1+.03)},{bone:Rf.ABD+5,center:Y(0,-.02,-.2),mat:[.2,sp.CHITIN,0],color:X(1903877)});for(let e=0;e<6;e++){let i=e>>1,a=Bf[i].map(e=>e*l),p=Rf.LEG+e*4;e%2;let m=i===2,h=(d?.05:.046)*Math.sqrt(l),g=o.leg.clone().lerp(o.leg2,.25),_=Y(0,0,.02);s.surf(u(12,4),u(8,3),(e,t)=>fp(e,t).multiplyScalar(h*1.75).add(_),{bone:p,center:_,mat:[.42,sp.CHITIN,.5],color:o.body}),s.surf(u(14,4),u(12,2),gp(a[0],_p(h*1.05,h*.95,1.28,1,.85),.012),{bone:p,center:Y(0,0,a[0]/2),mat:[.38,sp.CHITIN,.5],color:g});let v=m&&f,y=v?e=>{let t=Math.sqrt(H(1-Math.abs(e*2-1)**12,0,1));return[U(.04,.115,W(.05,.85,e))*t,U(.036,.03,e)*t]}:_p(h*.82,h*(m?1.25:1),1.05,1,.85);s.surf(u(16,4),u(14,2),gp(a[1],y),{bone:p+1,center:Y(0,0,a[1]/2),mat:[v?.24:.38,sp.CHITIN,.4],color:(e,t)=>g.clone().lerp(o.dark,.5*t)});let b=m?e=>{let t=Math.sqrt(H(1-Math.abs(e*2-1)**10,0,1));return[(f?.088:.062)*t*(1-.18*e),.026*t]}:_p(h*.8,h*.66,1,1,.8);if(s.surf(u(14,4),u(8,2),gp(a[2],b),{bone:p+2,center:Y(0,0,a[2]/2),mat:[.42,sp.CHITIN,.6],color:o.leg2.clone().multiplyScalar(.75)}),s.surf(u(10,4),t>.5?26:u(16,2),(e,n)=>{let r=e*V,i=n*4%1,o=h*.52*(t>.5?.72+.42*i*(1-W(.88,1,i)):.8)*Math.sqrt(H(1-n**14,0,1));return Y(Math.cos(r)*o,Math.sin(r)*o,n*a[3]*.92)},{bone:p+3,center:Y(0,0,a[3]/2),mat:[.45,sp.CHITIN,.3],color:o.leg2}),t>.5)for(let e of[-1,1])s.surf(6,6,(t,n)=>{let r=t*V,i=.01*(1-n*.92);return Y(e*(.008+n*.036)+Math.cos(r)*i,-.022*n*n+Math.sin(r)*i,a[3]*.9+n*.062-n*n*.02)},{bone:p+3,center:null,mat:[.25,sp.CHITIN,0],color:o.leg});if(v){let t=Y(0,.07,a[1]*.6);s.surf(u(26,7),u(20,5),(n,r)=>{let i=fp(n,r),a=1+($u(i.x*3+7,i.y*3+i.z*2.3+9,3,3+e)-.45)*.34;return Y(i.x*.165*a,i.y*.115*a,i.z*.235*a).add(t)},{bone:p+1,center:t,mat:[.95,sp.POLLEN,1,0],color:X(16777215)})}if(n>0){let e=e=>Math.round(e*n);if(c.grow(gp(a[0],_p(h*1.05,h*.95,1.28,1,.85),.012),e(110),{bone:p,len:.085,width:.0042*r,c0:o.leg2,c1:o.hair2,lay:Y(0,0,.9),up:.8,jitter:.2,center:Y(0,0,a[0]/2)}),c.grow(gp(a[1],y),e(v?60:90),{bone:p+1,len:.06,width:.0036*r,c0:o.leg,c1:o.hair,lay:Y(0,0,1),up:.6,jitter:.15,center:Y(0,0,a[1]/2),mask:(e,t)=>v&&t.y>.3?0:1}),v)for(let t of[-1,1])for(let n=0,i=e(46);n<i;n++){let e=U(.12,.97,n/i),[s]=y(e);c.hair(Y(t*s*.95,.006,e*a[1]),Y(t,.6,0).normalize(),Y(t*.42+c.r.gauss(0,.08),.9,.35+c.r.gauss(0,.1)).normalize(),.17*c.r.range(.8,1.2),.0046*r,o.leg,o.hair2,p+1,c.r.next())}c.grow(gp(a[2],b),e(m?130:60),{bone:p+2,len:.045,width:.0038*r,c0:o.leg2,c1:X(13208122),lay:Y(0,0,.9),up:.7,jitter:.12,center:Y(0,0,a[2]/2)})}}if(n>0){let a=e=>Math.round(e*n),s=.0027*r,l=o.hair.clone().multiplyScalar(.5);c.grow(i.thorax,a(e===`queen`?6e3:13500),{bone:Rf.ROOT,center:i.tc,width:s,jitter:.3,up:1,lay:Y(0,.1,-.38),len:(t,n)=>(d?.145:e===`queen`?.095:.125)*(n.y<-.3?.75:1)*(1+.35*W(.3,.8,n.z)),c0:l,c1:(e,t)=>o.hair2.clone().lerp(o.hair,.35+.45*W(-.2,.8,t.y)),mask:(e,t)=>1-.55*W(.75,.98,t.y)*(1-W(.1,.28,Math.abs(e.z-.34)))});let u=e=>{for(let t of[-1,1]){let n=e.clone().sub(i.eyeC(t));if((n.x/.17)**2+(n.y/(d?.42:.3))**2+(n.z/.22)**2<1)return 0}return 1};if(c.grow(i.head,a(d?1100:2300),{bone:Rf.HEAD,center:i.headC,width:s*.85,jitter:.28,up:1,lay:e=>Y(0,e.y>.15?.5:-.35,.25),len:t=>(t.y>.2?.125:t.y<-.12?.045:.07)*(e===`queen`?.7:1),c0:l,c1:o.hair2,mask:(e,t)=>u(e)*(t.z<-.75?.4:1)*(e.y<-.08&&Math.abs(e.x)<.19&&e.z>.3?.28:1)}),t>.8&&f)for(let e of[-1,1])c.grow(i.eye(e),260,{bone:Rf.HEAD,center:i.eyeC(e),width:.0026*r,len:.038,jitter:.06,up:1,c0:X(3811864),c1:X(12098152)});for(let t=0;t<6;t++){let n=i.seg(t),r=[1900,1700,1400,1250,900,260][t]*(e===`queen`?.45:d?.9:1);c.grow(n,a(r),{bone:Rf.ABD+t,center:Y(0,0,-.2),width:s*(t<2?.95:.85),jitter:t<2?.22:.12,up:t<2?.85:.3,lay:Y(0,0,-1),len:()=>t===0?.15:t===1?.105:.075,c0:t<2?l:o.band.clone().multiplyScalar(.55),c1:t<2?o.hair2:o.band,vRange:[.02,.98],mask:(e,n,r,i)=>t<2?1-.6*W(.3,.9,i):i<.42?(n.y>-.35?1:.35)*W(.03,.1,i):.07})}d&&c.grow(i.seg(5),a(420),{bone:Rf.ABD+5,center:Y(0,0,-.2),width:s,len:.14,jitter:.2,up:.7,lay:Y(0,0,-1),c0:l,c1:o.hair})}return{body:s.geometry(),hair:n>0?c.geometry():null}}var yp={lead:[[0,.02],[.06,.045],[.18,.098],[.4,.142],[.62,.152],[.8,.138],[.91,.1],[.97,.048],[1,-.012]],trail:[[0,-.02],[.1,-.045],[.24,-.115],[.42,-.176],[.58,-.194],[.74,-.178],[.88,-.128],[.965,-.066],[1,-.012]]},bp={lead:[[0,.018],[.15,.06],[.4,.098],[.65,.098],[.84,.07],[.95,.03],[1,-.02]],trail:[[0,-.018],[.12,-.075],[.28,-.15],[.46,-.17],[.66,-.15],[.84,-.105],[.95,-.06],[1,-.02]]};function xp(e,t){let n=0;for(;n<e.length-2&&t>e[n+1][0];)n++;let r=e[Math.max(0,n-1)],i=e[n],a=e[n+1],o=e[Math.min(e.length-1,n+2)],s=H((t-i[0])/(a[0]-i[0]),0,1),c=a[0]-i[0],l=(a[1]-r[1])/Math.max(1e-6,a[0]-r[0])*c,u=(o[1]-i[1])/Math.max(1e-6,o[0]-i[0])*c,d=s*s,f=d*s;return(2*f-3*d+1)*i[1]+(f-2*d+s)*l+(-2*f+3*d)*a[1]+(f-d)*u}function Sp(e,t=5,n=18,r=7){let i=zf[e],a=[],o=[],s=[],c=[],l=[],u=[];for(let e=0;e<t;e++)for(let d=0;d<4;d++){let f=d%2?1:-1,p=d>1,m=p?bp:yp,h=p?i.wing.hind:i.wing.fore,g=c.length;for(let i=0;i<=n;i++)for(let u=0;u<=r;u++){let g=1-(1-i/n)**1.25,_=xp(m.lead,g),v=U(xp(m.trail,g),_,u/r),y=(.01*Math.sin(v*70)*(1-g*.6)+.018*Math.sin(g*Math.PI)-.03*g*g)*h;a.push(f*g*h,y,v*h),o.push(0,1,0),s.push(g,p?.02+(v+.2)/.36*.46:.52+(v+.2)/.36*.46),c.push(Rf.WING+d),l.push(f,e/t,+!!p,g)}for(let e=0;e<n;e++)for(let t=0;t<r;t++){let n=g+e*(r+1)+t,i=n+r+1;u.push(n,n+1,i+1,n,i+1,i)}}let d=new Lr,f=(e,t)=>new R(e,t);return d.setAttribute(`position`,f(a,3)),d.setAttribute(`normal`,f(o,3)),d.setAttribute(`uv`,f(s,2)),d.setAttribute(`aBone`,f(c,1)),d.setAttribute(`aW`,f(l,4)),d.setIndex(u),d.computeVertexNormals(),d.boundingSphere=new kr(Y(),1e6),d}function Cp(){let e=2048,t=1024,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,e,t);let i=r.getImageData(0,0,e,t),a=i.data;for(let n=0;n<t;n++)for(let t=0;t<e;t++){let r=.5+($u(t/190,n/110,3,5)-.44)*1.5+(Qu(t/5,n/5,9)-.5)*.06,i=(n*e+t)*4;a[i+1]=H(r,0,1)*255,a[i+2]=Qu(t/26,n/26,77)*255}r.putImageData(i,0,0),r.globalCompositeOperation=`lighter`,r.lineCap=r.lineJoin=`round`;let o=(n,i,a,o=1)=>{let s=t=>t*e,c=e=>t*(1-((n?.02:.52)+(e+.2)/.36*.46));r.strokeStyle=`rgba(255,0,0,${o})`,r.lineWidth=a,r.beginPath(),r.moveTo(s(i[0][0]),c(i[0][1]));for(let e=0;e<i.length-1;e++){let t=i[Math.max(0,e-1)],n=i[e],a=i[e+1],o=i[Math.min(i.length-1,e+2)];r.bezierCurveTo(s(n[0]+(a[0]-t[0])/6),c(n[1]+(a[1]-t[1])/6),s(a[0]-(o[0]-n[0])/6),c(a[1]-(o[1]-n[1])/6),s(a[0]),c(a[1]))}r.stroke()},s=(e,t,n)=>o(!1,e,t,n),c=(e,t,n)=>o(!0,e,t,n);s([[0,.012],[.08,.048],[.2,.096],[.4,.136],[.6,.146],[.72,.141],[.84,.122]],17),s([[0,.002],[.12,.055],[.3,.104],[.47,.122],[.6,.128]],12),s([[.6,.13],[.665,.14]],26,.9),s([[0,-.004],[.18,.01],[.36,.022]],12),s([[.36,.022],[.4,.064],[.47,.118]],10),s([[.6,.124],[.635,.086],[.72,.074],[.83,.083],[.9,.108]],9),s([[.425,.082],[.55,.056],[.645,.049],[.77,.043],[.855,.058]],9),s([[.55,.056],[.555,.088],[.6,.118]],8),s([[.655,.048],[.668,.064],[.645,.084]],8),s([[.77,.043],[.8,.06],[.79,.076]],8),s([[.36,.022],[.44,-.02],[.5,-.047],[.62,-.062],[.68,-.086],[.72,-.128]],9),s([[.5,-.047],[.535,0],[.565,.055]],8),s([[.62,-.062],[.71,-.026],[.745,.004],[.752,.044]],8),s([[0,-.014],[.1,-.032],[.24,-.066],[.4,-.088],[.51,-.112]],9),s([[.335,.02],[.325,-.078]],8),s([[.855,.058],[.93,.022],[.975,-.006]],4,.5),s([[.71,-.026],[.8,-.052],[.88,-.092]],4,.5),c([[0,.01],[.18,.055],[.42,.09],[.62,.088]],12),c([[0,-.002],[.2,.022],[.42,.032],[.66,.02],[.86,-.02]],9),c([[.42,.09],[.45,.06],[.42,.032]],8),c([[0,-.012],[.18,-.04],[.36,-.062],[.62,-.09]],8),c([[.42,.032],[.38,-.016],[.36,-.062]],7),c([[0,-.018],[.14,-.082],[.28,-.128]],6,.7);for(let n=0;n<26e3;n++){let n=Math.random()*e,i=Math.random()*t;r.strokeStyle=`rgba(${40+Math.random()*50|0},0,0,1)`,r.lineWidth=1.1,r.beginPath(),r.moveTo(n,i),r.lineTo(n+5,i+2),r.stroke()}let l=new Fi(n);return l.anisotropy=16,l.generateMipmaps=!0,l.minFilter=u,l}function wp(){let e=[],t=[];Y();let n=.4,r=(e,t)=>{let r=-2.4+t*4.9,i=.185*Math.sin(H(t,.001,.999)*Math.PI)**.42*(1-.1*Math.abs(t*13%1*2-1)**4),a=Math.cos(r)*n*.72,o=Math.sin(r)*n*.72,s=e*V,c=Math.cos(s)*i;return Y(a+Math.cos(r)*c,o+Math.sin(r)*c,Math.sin(s)*i*.95)},i=new Lr;for(let t=0;t<=72;t++)for(let n=0;n<=18;n++){let i=r(n/18,t/72);e.push(i.x,i.y,i.z)}for(let e=0;e<72;e++)for(let n=0;n<18;n++){let r=e*19+n,i=r+1,a=r+18+1;t.push(r,i,a+1,r,a+1,a)}return i.setAttribute(`position`,new R(e,3)),i.setIndex(t),i.computeVertexNormals(),i}function Tp(){let e=new Bi(.062,.26,5,10);e.rotateX(Math.PI/2);let t=e.attributes.position;for(let e=0;e<t.count;e++)t.setY(e,t.getY(e)-t.getZ(e)*t.getZ(e)*.9);return e.computeVertexNormals(),e}var Ep=0,Dp=1,Op=2,kp=3,Ap=4,jp=5,Mp=6,Np=7,Pp=[15247390,14184476,14469180,12080164,15127180,9412656,13142618,8018586],Fp=18,Ip=(e,t)=>{let n=Math.PI/3,r=((e-Math.PI/2)%n+n)%n-n/2;return U(Math.cos(Math.PI/6)/Math.cos(r),.93,t)};function Lp(e,t=!1){let n=[],r=[],i=[];e.forEach(([e,t,r,a])=>{for(let o=0;o<=Fp;o++){let s=Math.PI/2+o/Fp*V,c=e*Ip(s,r);n.push(Math.cos(s)*c,Math.sin(s)*c,t),i.push(a??t)}});for(let t=0;t<e.length-1;t++)for(let e=0;e<Fp;e++){let n=t*19+e,i=n+19;r.push(n,i,i+1,n,i+1,n+1)}let a=new Lr;a.setAttribute(`position`,new R(n,3)),a.setAttribute(`aT`,new R(i,1)),a.setIndex(r),a.computeVertexNormals();let o=a.attributes.normal;for(let t=0;t<e.length;t++){let e=t*19,n=e+Fp,r=o.getX(e)+o.getX(n),i=o.getY(e)+o.getY(n),a=o.getZ(e)+o.getZ(n),s=Math.hypot(r,i,a)||1;for(let t of[e,n])o.setXYZ(t,r/s,i/s,a/s)}return a}var Rp=class{constructor(e,t){this.scene=e,this.comb=t;let n=t.pitch/Math.sqrt(3),r=B.cellDepth,i=e=>(e.scale(n,n,r),e.computeVertexNormals,e),a=t.total;this.group=new In,e.add(this.group);let o=i(Lp([[1,0,0],[1,.93,0],[.985,.985,0],[.945,1.006,.15],[.885,.99,.42],[.858,.945,.5],[.872,.7,.4],[.885,.1,.3],[.62,.028,.45],[.001,0,1]].reverse())),s=this.wax=new Na({roughness:.48,envMapIntensity:.42,side:2});fd(s,{vPars:`attribute float aT; varying float vT;`,vMain:`vT=aT;`,uniforms:{uWarm:this.uWarm={value:1}},fPars:`varying float vT; uniform float uWarm; float hf(vec3 p,float w){ return vnw(p*13.,w*13.)*.030+vnw(p*34.,w*34.)*.010; }`,fColor:`float n=vnf(vW*3.1),n2=vnf(vW*13.); vec3 deep=vec3(.56,.345,.120); diffuseColor.rgb=mix(diffuseColor.rgb*deep*1.9,diffuseColor.rgb,smoothstep(.35,1.,vT)); diffuseColor.rgb*=.82+.26*n+.10*(n2-.5);`,fRough:`roughnessFactor=mix(.62,.36,smoothstep(.9,1.,vT))+(n2-.5)*.18;`,fNormal:`BUMPF(hf,1.)`,fLight:`reflectedLight.indirectDiffuse*=mix(.35,1.,smoothstep(.2,1.,vT)); reflectedLight.indirectDiffuse+=diffuseColor.rgb*vec3(1.,.66,.26)*mix(.80,.22,vT)*uWarm; ${pd(`1.1`,`diffuseColor.rgb*vec3(1.2,.75,.32)`)}`});let c=(e,t,n)=>{let r=new vi(e,t,n);return r.instanceColor=new ui(new Float32Array(n*3).fill(1),3),r.instanceMatrix.setUsage(Qe),r.customDepthMaterial=t.userData.depth||void 0,r.frustumCulled=!1,r.receiveShadow=!0,r.count=0,this.group.add(r),r};this.walls=c(o,s,a),this.walls.castShadow=!0;let l=new Pa({roughness:.06,metalness:0,ior:1.49,specularIntensity:1,envMapIntensity:.5});fd(l,{depth:!1,vPars:`attribute float aT; varying float vT;`,vMain:`vT=aT;`,fPars:`varying float vT;`,fColor:`float nz=vnf(vW*1.7); vec3 base=diffuseColor.rgb; diffuseColor.rgb*=mix(.62,1.18,vT)*(.8+.4*nz);`,fNormal:`normal=bumpN(normal,-vViewPosition,vnf(vW*4.)*.025,1.);`,fLight:`float nv=saturate(dot(normal,geometryViewDir)); reflectedLight.directDiffuse*=mix(vec3(.95,.72,.40),vec3(1.),vT*.6); totalEmissiveRadiance+=base*(base*.55+.12)*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*1.4*(1.-nv*.5); ${pd(`1.6`,`base`)}`}),this.liquid=c(i(Lp([[.001,0,1,0],[.35,.002,.8,.1],[.62,.01,.5,.3],[.78,.026,.35,.6],[.862,.07,.3,1]])),l,a);let u=e=>{let t=`float hf(vec3 p,float w){ return ${e.h}; }`,n=new Na({roughness:e.rough,envMapIntensity:.45});return fd(n,{depth:!1,vPars:`attribute float aT; varying float vT;`,vMain:`vT=aT;`,fPars:`varying float vT;`+t,fNormal:`BUMPF(hf,1.)`,...e.p}),n},d=(e,t=.93)=>i(Lp([[.001,e,1,0],[.25,e*.97,.9,.25],[.5,e*.8,.7,.5],[.72,e*.48,.4,.72],[.88,e*.16,.15,.88],[t,0,.05,1]]));this.honeyCap=c(d(.075),u({rough:.46,h:`abs(vn3(p*2.6)*.6+vn3(p*5.3)*.4-.5)*.40+vnw(p*11.,w*11.)*.045+vnw(p*30.,w*30.)*.012`,p:{fColor:`float w=fbm3(vW*vec3(2.6,2.6,2.6)),w2=vnf(vW*11.); float wet=smoothstep(.50,.72,w); diffuseColor.rgb*=mix(vec3(1.),vec3(.86,.62,.30),wet*.75); diffuseColor.rgb*=mix(1.,.72,smoothstep(.78,1.,vT));`,fRough:`roughnessFactor=mix(.55,.28,wet);`,fLight:pd(`1.0`,`diffuseColor.rgb*vec3(1.,.72,.35)`)}}),a),this.broodCap=c(d(.115),u({rough:.86,h:`vnw(p*7.,w*7.)*.05+vnw(p*26.,w*26.)*.030+vnw(p*60.,w*60.)*.012`,p:{fColor:`float w=vnf(vW*7.),w2=vnf(vW*26.),w3=vnf(vW*60.); diffuseColor.rgb*=(.72+.36*w+.22*(w2-.5))*mix(1.,.62,smoothstep(.74,1.,vT)); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.45,smoothstep(.80,.9,w3));`}}),a),this.pollen=c(i(Lp([[.001,.035,1,0],[.3,.032,.8,.3],[.6,.02,.5,.6],[.8,.004,.35,.85],[.87,-.012,.3,1]])),u({rough:.95,h:`vnw(p*9.,w*9.)*.09+vnw(p*30.,w*30.)*.05+vnw(p*70.,w*70.)*.018`,p:{fColor:`float w=vnf(vW*9.),w2=vnf(vW*30.); vec3 c2=diffuseColor.rgb.brg; diffuseColor.rgb=mix(diffuseColor.rgb,mix(diffuseColor.rgb,vec3(.75,.42,.08),.5),smoothstep(.55,.7,w)); diffuseColor.rgb*=.62+.7*w2; diffuseColor.rgb*=mix(1.,.6,smoothstep(.7,1.,vT));`}}),a);let f=new Pa({color:15985366,roughness:.24,envMapIntensity:.6});fd(f,{depth:!1,fColor:`float seg=1.; diffuseColor.rgb*=.90+.14*vnf(vL*7.);`,fLight:`{ float nv=saturate(dot(normal,geometryViewDir)); reflectedLight.directDiffuse*=mix(vec3(1.12,.92,.72),vec3(1.),nv); reflectedLight.indirectDiffuse=mix(reflectedLight.indirectDiffuse,vec3(dot(reflectedLight.indirectDiffuse,vec3(.33))),.7)+diffuseColor.rgb*vec3(1.,.74,.44)*(.45+.35*(1.-nv)); } ${pd(`1.0`)}`}),this.larva=c(wp(),f,2600),this.egg=c(Tp(),f,1600),this._frames(),this.queenGroup=new In,this.group.add(this.queenGroup),this.sets=[this.walls,this.liquid,this.honeyCap,this.broodCap,this.pollen,this.larva,this.egg]}_frames(){let e=B,t=e.origin,n=e.combW,r=e.combTop,i=e.combH,a=[],o=this.comb,s=new Na({color:15319152,roughness:.5,envMapIntensity:.45,side:2});fd(s,{depth:!1,uniforms:{uC0:{value:new F(o.px[0],o.py[0],o.pitch)}},fPars:`uniform vec3 uC0;`,fColor:`vec3 hx=hexGrid((vW.xy-uC0.xy)/uC0.z+vec2(.5,.8660254)); float rim=1.-smoothstep(.02,.10,hx.z); float n=fbm3(vW*.5); float br=0.; { float a=atan(hx.y,hx.x); br=smoothstep(.06,0.,abs(fract(a/2.0943951+.25)-.5)-.44)*.0; } diffuseColor.rgb*=mix(vec3(.80,.62,.40),vec3(1.12,1.02,.86),rim)*(.78+.45*n);`,fNormal:`normal=bumpN(normal,-vViewPosition,rim*.12-length(hx.xy)*-.10+vnf(vW*16.)*.02,1.);`,fLight:pd(`1.0`,`diffuseColor.rgb*vec3(1.1,.7,.3)`)});for(let o=0;o<e.combCount;o++){let c=t[2]+(o-(e.combCount-1)/2)*e.combSpacing,l=new oi(new zi(n+1,i+.6,e.midribT*.7),s);l.position.set(t[0],t[1]+r-i/2,c),l.receiveShadow=!0,this.group.add(l),a.push(Pf(n+6.4,2,5.6,[t[0],t[1]+r+1.25,c],.1+o),Pf(n+2.6,1.3,3,[t[0],t[1]+r-i-.75,c],.3+o));for(let e of[-1,1])a.push(Pf(1.2,i+1.6,4.8,[t[0]+e*(n/2+1),t[1]+r-i/2,c],.5+o+e))}let c=If({a:8015398,b:13079896,age:.15,wax:1}),l=new oi(Ff(a),c);l.castShadow=l.receiveShadow=!0,l.customDepthMaterial=c.userData.depth,this.group.add(l)}addQueenCell(e){let t=[];for(let e=0;e<=26;e++){let n=e/26,r=1.42*Math.sin(n**.72*Math.PI*.94)*(1-n*.26)+.22;t.push(new P(Math.max(.1,r),n*5.6))}let n=new va(t,40);n.rotateX(Math.PI),this.qMat||(this.qMat=new Na({color:14196814,roughness:.62,side:2}),fd(this.qMat,{depth:!1,fColor:`float d=worley2(vec2(atan(vL.x,vL.z)*2.6,vL.y*1.25)); float n=fbm3(vL*2.); diffuseColor.rgb*=mix(.55,1.1,d)*(.75+.5*n);`,fNormal:`normal=bumpN(normal,-vViewPosition,smoothstep(0.,.75,d)*.26+vnf(vL*14.)*.03,1.);`,fLight:pd(`1.0`,`diffuseColor.rgb*vec3(1.1,.7,.3)`)}));let r=new oi(n,this.qMat);return r.position.set(e.x,e.y+1.2,e.z+e.face*1.2),r.rotation.set(e.face*.14,0,e.x*7%1*.24),r.scale.setScalar(.25),r.castShadow=r.receiveShadow=!0,this.queenGroup.add(r),r}removeQueenCell(e){e.mesh&&=(this.queenGroup.remove(e.mesh),e.mesh.geometry.dispose(),null)}updateQueenCells(e){for(let t of e)t.mesh&&t.mesh.scale.setScalar(.25+.75*H(t.progress,0,1))}refresh(){let e=this.comb,t=B.cellDepth;new I;let n=new L,r=new L,i=new Map(this.sets.map(e=>[e,0])),a=e.showContent,o=(e,t,n,r,a,o,s,c,l,u)=>{let d=i.get(e);if(d>=e.instanceMatrix.count)return;i.set(e,d+1);let f=e.instanceMatrix.array,p=d*16,m=Math.cos(l),h=Math.sin(l);f[p]=m*o*a,f[p+1]=h*o,f[p+2]=0,f[p+3]=0,f[p+4]=-h*s*a,f[p+5]=m*s,f[p+6]=0,f[p+7]=0,f[p+8]=0,f[p+9]=0,f[p+10]=c*a,f[p+11]=0,f[p+12]=t,f[p+13]=n,f[p+14]=r,f[p+15]=1;let g=e.instanceColor.array,_=d*3;g[_]=u.r,g[_+1]=u.g,g[_+2]=u.b},s=new L(15781254),c=new L(12617270),l=e=>{let t=Math.sin(e*127.1)*43758.5453;return t-Math.floor(t)};for(let i=0;i<e.total;i++){let u=e.built[i];if(u<=.02)continue;let d=e.px[i],f=e.py[i],p=e.nz[i],m=e.pz[i]-p*t/2,h=e.content[i],g=l(i),_=e=>m+p*t*e,v=h===Ap||h===kp||h===Op?.75:e.nestDist[i]<15?.5:.12;if(o(this.walls,d,f,m,p,1,1,u*(1+(g-.5)*.03),0,n.copy(s).lerp(c,H(v+(g-.5)*.25,0,1))),!(!a||h===Ep||u<.9))switch(h){case Op:o(this.egg,d+(g-.5)*.2,f-.05,_(.1),p,1,1,1,g*6,n.setRGB(1,1,1));break;case kp:{let t=H((e.broodT[i]-3)/6,0,1),r=.42+t*1.12;o(this.liquid,d,f,_(.055+t*.02),p,1,1,1,0,n.setRGB(1,.9,.7)),o(this.larva,d,f-.02,_(.12+t*.22),p,r,r,r*(1+t*.35),g*V,n.setRGB(1,1,1));break}case Ap:{let t=e.broodCaste[i]===1;o(this.broodCap,d,f,_(.955),p,1,1,t?2.6:1,0,n.setHex(t?11039802:12157511).offsetHSL((g-.5)*.02,0,(g-.5)*.09));break}case jp:{let t=H(e.amount[i]/.42,0,1);o(this.liquid,d,f,_(.12+t*.74),p,1,1,1,0,n.setHex(16760380).lerp(r.setHex(15238414),t*.8));break}case Mp:o(this.honeyCap,d,f,_(.965),p,1,1,1+(g-.5)*.7,0,n.setHex(16048048).lerp(r.setHex(14858348),g*.5));break;case Np:{let t=H(e.amount[i]/.2,0,1),r=Math.floor((l(i*3+1)*.55+l(Math.floor(i/5))*.45)*Pp.length)%Pp.length;o(this.pollen,d,f,_(.15+t*.68),p,1,1,1,0,n.setHex(Pp[r]));break}case Dp:o(this.pollen,d,f,_(.08),p,1,1,1,0,n.setHex(4863522))}}for(let e of this.sets)e.count=i.get(e),e.instanceMatrix.needsUpdate=!0,e.instanceColor.needsUpdate=!0}},Z={EMPTY:0,DIRTY:1,EGG:2,LARVA:3,CAPPED_BROOD:4,NECTAR:5,HONEY:6,POLLEN:7},zp={WORKER:0,DRONE:1},Bp=class{constructor(e){this.scene=e;let t=B.cellPitch;this.pitch=t,this.rowStep=t*Math.sqrt(3)/2,this.cols=Math.floor(B.combW/t),this.rows=Math.floor(B.combH/this.rowStep),this.perFace=this.cols*this.rows,this.faces=B.combCount*2,this.total=this.perFace*this.faces,this.content=new Uint8Array(this.total),this.amount=new Float32Array(this.total),this.built=new Float32Array(this.total),this.broodT=new Float32Array(this.total),this.broodCaste=new Uint8Array(this.total),this.reserved=new Int16Array(this.total).fill(-1),this.cellKind=new Uint8Array(this.total),this.px=new Float32Array(this.total),this.py=new Float32Array(this.total),this.pz=new Float32Array(this.total),this.nz=new Float32Array(this.total),this.nestDist=new Float32Array(this.total),this.heightRank=new Float32Array(this.total);let n=B.origin[0],r=B.origin[1],i=B.origin[2],a=B.combTop-B.combH*.58,o=0;for(let e=0;e<B.combCount;e++){let s=(e-(B.combCount-1)/2)*B.combSpacing;for(let e=0;e<2;e++){let c=e===0?1:-1,l=s+c*(B.midribT/2+B.cellDepth/2);for(let e=0;e<this.rows;e++)for(let u=0;u<this.cols;u++,o++){let d=e%2*t*.5,f=(u-(this.cols-1)/2)*t+d-t*.25,p=B.combTop-e*this.rowStep-this.rowStep*.5;this.px[o]=n+f,this.py[o]=r+p,this.pz[o]=i+l,this.nz[o]=c;let m=(s-B.combSpacing*(B.combCount-1)/2)*.8;this.nestDist[o]=Math.sqrt(f*f*.8+(p-a)*(p-a)*1.25+m*m)+(c<0?1.6:0),this.heightRank[o]=p;let h=Math.abs(f)>B.combW*.36||p<B.combTop-B.combH*.82;this.cellKind[o]=h&&G.chance(.55)?1:0}}}this.buildOrder=new Int32Array(this.total);let s=Array.from({length:this.total},(e,t)=>t);s.sort((e,t)=>(B.origin[1]+B.combTop-this.py[e])*1+Math.abs(this.px[e]-B.origin[0])*.55+G.next()*1.6-((B.origin[1]+B.combTop-this.py[t])*1+Math.abs(this.px[t]-B.origin[0])*.55+G.next()*1.6)),this.buildOrder.set(s),this.buildCursor=0,this.byNest=Int32Array.from(s).sort((e,t)=>this.nestDist[e]-this.nestDist[t]),this.byHoney=Int32Array.from(s).sort((e,t)=>this.nestDist[t]+(this.py[t]-B.origin[1])*1.8-(this.nestDist[e]+(this.py[e]-B.origin[1])*1.8)),this.queenCells=[],this.dirty=!0,this.showContent=!0,this.view=e?new Rp(e,this):null}pos(e,t=new F){return t.set(this.px[e],this.py[e],this.pz[e])}mouth(e,t=new F){return t.set(this.px[e],this.py[e],this.pz[e]+this.nz[e]*(B.cellDepth/2+.2))}isBuilt(e){return this.built[e]>.95}free(e){return this.reserved[e]<0}randomBuiltPoint(e=new F,t=-1){let n=Math.max(1,this.buildCursor);for(let r=0;r<24;r++){let i=this.buildOrder[Math.floor(G.next()*n)];if(!(this.built[i]<.95)){if(t>=0&&r<12){let e=(t-(B.combCount-1)/2)*B.combSpacing+B.origin[2];if(Math.abs(this.pz[i]-e)>B.cellDepth+1)continue}return e.set(this.px[i],this.py[i],this.pz[i]),{pos:e,dir:this.nz[i],idx:i,comb:this.combOf(i)}}}return e.set(B.origin[0],B.origin[1]+B.combTop-4,B.origin[2]),{pos:e,dir:1,idx:-1,comb:Math.floor(B.combCount/2)}}cellIndexAt(e,t,n,r){let i=Math.round((B.origin[1]+B.combTop-this.rowStep*.5-t)/this.rowStep);if(i<0||i>=this.rows)return-1;let a=i%2*this.pitch*.5,o=Math.round((e-B.origin[0]+this.pitch*.25-a)/this.pitch+(this.cols-1)/2);if(o<0||o>=this.cols)return-1;let s=r>0?0:1;return(n*2+s)*this.perFace+i*this.cols+o}surfaceZ(e,t,n,r){let i=B.origin[2]+(n-(B.combCount-1)/2)*B.combSpacing,a=this.cellIndexAt(e,t,n,r),o=a>=0?this.built[a]:0;return i+r*(B.midribT/2+B.cellDepth*o+.62)}combOf(e){let t=this.pz[e]-B.origin[2];return H(Math.round(t/B.combSpacing+(B.combCount-1)/2),0,B.combCount-1)}findCell(e,t=-1,n={}){let r=e===`honey`?this.byHoney:this.byNest,i=n.drone===!0,a=0,o=n.maxScan||2600;for(let t=0;t<r.length&&a<o;t++){let n=r[t];if(this.built[n]<.95)continue;a++;let o=this.content[n];if(e===`lay`){if(o!==Z.EMPTY||this.reserved[n]>=0||i!==(this.cellKind[n]===1))continue;return n}if(e===`pollen`){if(o===Z.POLLEN&&this.amount[n]<.19)return n;if(o!==Z.EMPTY||this.reserved[n]>=0||this.nestDist[n]<7||this.nestDist[n]>26)continue;return n}if(e===`honey`){if(o===Z.NECTAR&&this.amount[n]<.4)return n;if(o!==Z.EMPTY||this.reserved[n]>=0)continue;return n}if(e===`clean`&&o===Z.DIRTY)return n}return-1}nextBuildSite(){for(let e=0;e<this.total;e++){let e=this.buildOrder[this.buildCursor];if(this.buildCursor=(this.buildCursor+1)%this.total,this.built[e]<1)return e}return-1}buildRatio(){let e=0;for(let t=0;t<this.total;t++)this.built[t]>.95&&e++;return e/this.total}census(){let e={empty:0,dirty:0,egg:0,larva:0,capped:0,nectar:0,honey:0,pollen:0,built:0},t=0,n=0;for(let r=0;r<this.total;r++){if(this.built[r]>.95)e.built++;else continue;switch(this.content[r]){case Z.EMPTY:e.empty++;break;case Z.DIRTY:e.dirty++;break;case Z.EGG:e.egg++;break;case Z.LARVA:e.larva++;break;case Z.CAPPED_BROOD:e.capped++;break;case Z.NECTAR:e.nectar++,t+=this.amount[r];break;case Z.HONEY:e.honey++,t+=this.amount[r];break;case Z.POLLEN:e.pollen++,n+=this.amount[r]}}return e.honeyG=t,e.pollenG=n,e}addQueenCell(e=`swarm`){let t=(Math.floor(G.next()*B.combCount)-(B.combCount-1)/2)*B.combSpacing,n=G.chance(.5)?1:-1,r={kind:e,x:B.origin[0]+G.range(-B.combW*.4,B.combW*.4),y:e===`swarm`?B.origin[1]+B.combTop-B.combH+G.range(.5,3.5):B.origin[1]+B.combTop-B.combH*G.range(.35,.7),z:B.origin[2]+t+n*(B.midribT/2+1.2),face:n,capped:!1,alive:!0,progress:0,mesh:null,torn:!1,age:e===`emergency`?G.range(4,5.2):0};return r.mesh=this.view?.addQueenCell(r)??null,this.queenCells.push(r),r}removeQueenCell(e){e.alive=!1,this.view?.removeQueenCell(e);let t=this.queenCells.indexOf(e);t>=0&&this.queenCells.splice(t,1)}updateQueenCells(){this.view?.updateQueenCells(this.queenCells)}refresh(){this.view?.refresh(),this.dirty=!1}seed(e=.38){let t=Math.floor(this.total*e);for(let e=0;e<t;e++){let t=this.buildOrder[e];this.built[t]=1}this.buildCursor=t;for(let e=0;e<t;e++){let t=this.buildOrder[e],n=this.nestDist[t];if(n<13&&this.cellKind[t]===0){let e=G.next(),r=H(1-n/13,0,1);e<.16?this.content[t]=Z.EMPTY:e<.3+r*.25?(this.content[t]=Z.EGG,this.broodT[t]=G.range(0,3)):e<.62?(this.content[t]=Z.LARVA,this.broodT[t]=G.range(3,9)):(this.content[t]=Z.CAPPED_BROOD,this.broodT[t]=G.range(9,20.5)),this.broodCaste[t]=zp.WORKER}else if(n<19)G.chance(.42)&&(this.content[t]=Z.POLLEN,this.amount[t]=G.range(.05,.2));else{let e=G.next();e<.3?(this.content[t]=Z.HONEY,this.amount[t]=.42):e<.52&&(this.content[t]=Z.NECTAR,this.amount[t]=G.range(.05,.4))}}this.dirty=!0}},Vp=class{constructor(e,t,n){this.patch=e,this.distance=e.dist,this.round=this.distance<zu.roundMax,this.azimuth=t.azimuthOf(e.center.x,e.center.z),this.quality=n,this.sunAzAtEncode=t.sunAzimuth,this.runTime=zu.waggleBase+this.distance*zu.wagglePerUnit,this.circuits=Math.max(1,Math.round(H(n,0,1)*zu.circuitsMax*(this.round?.6:1))),this.pollenCarrier=!1}combAngle(e){return Xu(this.azimuth-e.sunAzimuth)}};function Hp(e,t){let n=e.combAngle(t)+G.gauss(0,zu.angleNoise),r=(e.sunAzAtEncode*0+t.sunAzimuth+n+V)%V,i=e.distance*(1+G.gauss(0,zu.distNoise));return{patch:e.patch,x:Math.sin(r)*i,z:-Math.cos(r)*i,dist:i,azimuth:r}}var Up=class{constructor(e){this.scene=e,this.group=new In,e?.add(this.group),this.items=[],this.enabled=!0,this.mat=new Jr({color:new L(5.2,1.9,.25),transparent:!0,opacity:.92,depthWrite:!1}),this.matRound=new Jr({color:new L(.5,2.6,3.4),transparent:!0,opacity:.85,depthWrite:!1})}show(e,t,n){if(!this.enabled||!this.scene)return null;let r=[],i=t.combAngle(n),a=e.faceDir,o=t.round?0:H(2+t.distance*.0022,2.2,7.5),s=Math.sin(i)*(a>0?1:-1),c=Math.cos(i),l=-c*(a>0?1:-1),u=s*(a>0?1:-1);if(t.round)for(let e=0;e<=60;e++){let t=e/60*V*1.5,n=1.6+Math.sin(t*3)*.22;r.push(new F(Math.cos(t)*n,Math.sin(t)*n,0))}else{let e=o*.5;for(let t=0;t<2;t++){let n=t===0?1:-1;for(let e=0;e<=24;e++){let t=e/24,n=Math.sin(t*Math.PI*6.5)*.5;r.push(new F(s*o*t+l*n,c*o*t+u*n,0))}for(let t=1;t<22;t++){let i=t/22,a=Math.PI*i,o=Math.cos(a),d=Math.sin(a);r.push(new F(s*e+s*e*o+l*n*e*d,c*e+c*e*o+u*n*e*d,0))}}r.push(new F(0,0,0))}let d=new oi(new Sa(new $i(r),Math.min(260,r.length*3),.055,6,!1),t.round?this.matRound.clone():this.mat.clone());d.position.copy(e.danceOrigin||e.pos),d.position.z-=a*.5,this.group.add(d);let f={line:d,life:0,max:4.2,bee:e};return this.items.push(f),f}update(e){for(let t=this.items.length-1;t>=0;t--){let n=this.items[t];n.life+=e;let r=n.life/n.max;n.line.material.opacity=(1-r)*.85,r>=1&&(this.group.remove(n.line),n.line.geometry.dispose(),n.line.material.dispose(),this.items.splice(t,1))}}setEnabled(e){if(this.enabled=e,!e){for(let e of this.items)this.group.remove(e.line),e.line.geometry.dispose(),e.line.material.dispose();this.items.length=0}}},Wp=new F,Gp=new F,Q=new F,Kp=new I,qp=new F,Jp=new F(0,1,0),$={IDLE:`idle`,WALK:`walk`,WORK:`work`,TO_CELL:`to_cell`,ATTEND:`attend`,DANCE:`dance`,FOLLOW:`follow`,TREMBLE:`tremble`,EXIT:`exit`,TAKEOFF:`takeoff`,DEPART:`depart`,SEARCH:`search`,FLOWER:`flower`,FEED:`feed`,RETURN:`return`,LAND:`land`,ENTER:`enter`,UNLOAD:`unload`,RECEIVE:`receive`,FAN:`fan`,GUARD:`guard`,CLUSTER:`cluster`,ORIENT:`orient`,MATING:`mating`,DCA:`dca`,CARRY:`carry`,SWARM:`swarm`,PILOT:`pilot`,DEAD:`dead`,PIPE:`pipe`,EMERGE:`emerge`,FIGHT:`fight`},Yp=1,Xp=class{constructor(e,t,n=0,r={}){this.id=Yp++,this.colony=e,this.caste=t,this.age=n,this.alive=!0,this.dead=!1,this.deadT=0,this.removed=!1,this.pos=new F,this.vel=new F,this.quat=new Rt,this.target=new F,this.flying=!1,this.phase=G.next()*V,this.renderScale=1,this.wear=0,this.faceComb=1,this.faceDir=1,this.nectarLoad=0,this.pollenLoad=0,this.pollenColor=qu.pollenColors[0],this.waterLoad=0,this.task=r.task||`clean`,this.state=$.IDLE,this.stateT=0,this.cell=-1,this.patch=null,this.danceInfo=null,this.knownPatch=null,this.tripTarget=new F,this.flower=null,this.visited=0,this.trips=0,this.distance=0,this.partner=null,this.carrying=null,this.lifespan=r.lifespan||32,this.hunger=0,this.unloadWait=0,this.orientFlights=0,this.matings=0,this.mated=!1,this.virgin=t===ju.QUEEN?r.virgin??!1:!1,this.piped=!1,this.jitter=G.range(.8,1.25),this.flySpeed=t===ju.DRONE?165:t===ju.QUEEN?150:155,this.walkSpeed=t===ju.QUEEN?4.2:5.6}get info(){return Fu[this.task]||Fu.idle}setState(e){this.state=e,this.stateT=0,this._entered=!0}onEnter(){return this._entered?(this._entered=!1,!0):!1}orient(e,t,n,r=12){if(e.lengthSq()<1e-8)return;Wp.copy(e).normalize(),Gp.copy(t).normalize(),Math.abs(Wp.dot(Gp))>.999&&Gp.set(0,0,1),Kp.lookAt(Wp,qp,Gp);let i=new Rt().setFromRotationMatrix(Kp);this.quat.slerp(i,H(n*r,0,1))}flyTo(e,t,n=7,r=this.flySpeed){Q.copy(e).sub(this.pos);let i=Q.length(),a=H(i/(n*4.5),.14,1);Q.normalize().multiplyScalar(r*a);let o=this.phase+performance.now()*.004*this.jitter;Q.x+=Math.sin(o*2.1)*r*.1,Q.y+=Math.sin(o*3.3)*r*.09,Q.z+=Math.cos(o*2.7)*r*.1,this.vel.lerp(Q,H(t*3.6,0,1)),this.pos.addScaledVector(this.vel,t),this.distance+=this.vel.length()*t,Gp.copy(Jp);let s=this.vel.clone().normalize().cross(this._lastFwd||this.vel.clone().normalize()).y;return Gp.x+=s*2.2,this.orient(this.vel,Gp,t,7),this._lastFwd=this.vel.clone().normalize(),this.flying=!0,i<n}walkTo(e,t,n=1.2,r=this.walkSpeed){let i=this.faceZ();Q.set(e.x-this.pos.x,e.y-this.pos.y,0);let a=Q.length();if(a>1e-4){Q.normalize();let e=Math.min(a,r*t*(.85+Math.sin(this.stateT*22+this.phase)*.15));this.pos.x+=Q.x*e,this.pos.y+=Q.y*e,this.distance+=e,Wp.set(Q.x,Q.y,0),Gp.set(0,0,this.faceDir),this.orient(Wp,Gp,t,9)}return this.pos.z=Yu(this.pos.z,i,12,t),this.vel.set(0,0,0),this.flying=!1,a<n}hopTo(e,t,n,r){let i=this.flyTo(e,t,2.2,34);return i&&(this.faceComb=n,this.faceDir=r,this.flying=!1),i}faceZ(){return this.colony.comb.surfaceZ(this.pos.x,this.pos.y,this.faceComb,this.faceDir)}wanderComb(e){if(!this._wanderTgt||this.pos.distanceTo(this._wanderTgt)<1.5||G.chance(e*.15)){let e=this.colony.comb.randomBuiltPoint(new F,this.faceComb);G.chance(.22)&&(this.faceDir=e.dir,this.faceComb=e.comb),this._wanderTgt=e.pos.clone(),this._wanderTgt.z=this.faceZ()}this.walkTo(this._wanderTgt,e,1,this.walkSpeed*.6)}snapToCell(e,t){let n=t.comb;this.faceDir=n.nz[e];let r=n.pz[e],i=0,a=1/0;for(let e=0;e<t.hive.combZ.length;e++){let n=Math.abs(t.hive.combZ[e]-r);n<a&&(a=n,i=e)}this.faceComb=i}update(e,t){if(this.stateT+=e,this.wear=H(this.age/(this.lifespan*.9),0,1)*.75,this.dead){this.updateDead(e,t);return}if(this.state!==$.PILOT)switch(this.caste){case ju.QUEEN:this.updateQueen(e,t);break;case ju.DRONE:this.updateDrone(e,t);break;default:this.updateWorker(e,t)}}updateDead(e,t){if(this.deadT+=e,this.flying=!1,this.carriedBy)return;let n=t.hive.inside(this.pos)?B.origin[1]+.45:this.groundY(t);this.pos.y>n&&(this.vel.y-=240*e,this.pos.addScaledVector(this.vel,e),this.pos.y<=n&&(this.pos.y=n,this.vel.set(0,0,0)));let r=new Rt().setFromEuler(new vn(0,this.phase,Math.PI*.86));this.quat.slerp(r,H(e*3,0,1))}groundY(e){return e.flora.ground(this.pos.x,this.pos.z)+.4}overGround(e,t,n,r){return Math.max(e.flora.ground(t,n),e.flora.ground(this.pos.x,this.pos.z))+r}updateWorker(e,t){let{colony:n,env:r}=t;switch(n.clustering&&this.state!==$.CLUSTER&&!this.outside&&this.setState($.CLUSTER),!r.canForage()&&this.stateT>2&&(this.state===$.DEPART||this.state===$.SEARCH)&&this.setState($.RETURN),this.state){case $.CLUSTER:this.stCluster(e,t);break;case $.IDLE:this.stIdle(e,t);break;case $.TO_CELL:this.stToCell(e,t);break;case $.WORK:this.stWork(e,t);break;case $.ATTEND:this.stAttendQueen(e,t);break;case $.EXIT:this.stExit(e,t);break;case $.TAKEOFF:this.stTakeoff(e,t);break;case $.ORIENT:this.stOrientFlight(e,t);break;case $.DEPART:this.stDepart(e,t);break;case $.SEARCH:this.stSearch(e,t);break;case $.FLOWER:this.stFlowerApproach(e,t);break;case $.FEED:this.stFlowerFeed(e,t);break;case $.RETURN:this.stReturn(e,t);break;case $.LAND:this.stLand(e,t);break;case $.ENTER:this.stEnter(e,t);break;case $.UNLOAD:this.stUnload(e,t);break;case $.RECEIVE:this.stReceive(e,t);break;case $.DANCE:this.stDance(e,t);break;case $.TREMBLE:this.stTremble(e,t);break;case $.FOLLOW:this.stFollowDance(e,t);break;case $.FAN:this.stFan(e,t);break;case $.GUARD:this.stGuard(e,t);break;case $.FIGHT:this.stFight(e,t);break;case $.CARRY:this.stCarry(e,t);break;case $.SWARM:this.stSwarm(e,t);break;default:this.setState($.IDLE)}}get outside(){return this.state===$.DEPART||this.state===$.SEARCH||this.state===$.FLOWER||this.state===$.FEED||this.state===$.RETURN||this.state===$.LAND||this.state===$.ORIENT||this.state===$.DCA||this.state===$.MATING||this.state===$.TAKEOFF||this.state===$.SWARM||this.state===$.PILOT}stIdle(e,t){let{colony:n,comb:r,env:i}=t;if(this.wanderComb(e),!(this.stateT<this.idleWait()))switch(this.stateT=0,this.task){case`clean`:{let e=r.findCell(`clean`,this.id);e>=0&&r.free(e)&&(this.claim(e,t),this.work=`clean`,this.setState($.TO_CELL));break}case`nurse`:{let e=n.findHungryLarva();e>=0&&(this.cell=e,this.work=`feed`,this.setState($.TO_CELL));break}case`attend`:n.queen&&n.queen.alive&&n.retinue<12&&this.setState($.ATTEND);break;case`build`:if(n.honey>6&&n.wantComb()){let e=r.nextBuildSite();e>=0&&(this.claim(e,t),this.work=`build`,this.setState($.TO_CELL))}else n.queenCellNeed>0&&n.startQueenCell();break;case`receive`:if(this.nectarLoad>.004){let e=r.findCell(`honey`,this.id);e>=0&&(this.claim(e,t),this.work=`store`,this.setState($.TO_CELL))}else G.chance(.35)&&this.gotoDanceFloor(t);break;case`undertake`:{let e=n.findCorpseInHive();e&&(this.carrying=e,e.carriedBy=this,this.setState($.CARRY));break}case`fan`:n.needFanning>0&&this.setState($.FAN);break;case`guard`:this.setState($.GUARD);break;case`forage`:case`scout`:if(this.age<8||this.orientFlights<2){i.canForage()&&G.chance(.5)&&(this.setState($.EXIT),this.exitPurpose=`orient`);break}if(!i.canForage())break;if(this.knownPatch&&this.knownPatch.blooming>.05)this.wantsPollen=G.chance(H(n.pollenDemand*.7+.14,.08,.7)),this.exitPurpose=`forage`,this.setState($.EXIT);else if(this.task===`scout`||G.chance(.1))this.exitPurpose=`scout`,this.setState($.EXIT);else{this.gotoDanceFloor(t);let e=n.findDancer(this.pos);e&&(this.partner=e,this.setState($.FOLLOW))}}}idleWait(){return this.task===`forage`||this.task===`scout`?G.range(.4,1.6):G.range(.8,3)}gotoDanceFloor(e){let t=e.hive.danceFloor;this._wanderTgt=new F(t.x+G.range(-9,9),t.y+G.range(-4,5),0),this.faceComb=e.hive.combZ.length-1,this.faceDir=1,this._wanderTgt.z=this.faceZ()}claim(e,t){this.cell>=0&&(t.comb.reserved[this.cell]=-1),this.cell=e,t.comb.reserved[e]=this.id}release(e){this.cell>=0&&(e.comb.reserved[this.cell]=-1),this.cell=-1}stToCell(e,t){let n=t.comb;if(this.cell<0){this.setState($.IDLE);return}let r=n.pz[this.cell],i=Math.abs(this.faceZ()-(r+n.nz[this.cell]*(B.cellDepth/2+.55)))>2.5;if(n.mouth(this.cell,Q),i){this.hopTo(Q,e)&&this.snapToCell(this.cell,t);return}this.snapToCell(this.cell,t),this.walkTo(Q,e,.9)&&(this.setState($.WORK),this.workTime=this.work===`build`?G.range(1.6,3.4):this.work===`feed`?G.range(.6,1.5):this.work===`clean`?G.range(1.4,2.8):G.range(.8,1.8)),this.stateT>22&&(this.release(t),this.setState($.IDLE))}stWork(e,t){let n=t.comb,r=t.colony;if(n.mouth(this.cell,Q),this.pos.x=Yu(this.pos.x,Q.x,8,e),this.pos.y=Yu(this.pos.y,Q.y,8,e),this.pos.z=Yu(this.pos.z,Q.z-this.faceDir*.15*Math.sin(this.stateT*6),8,e),Wp.set(Math.sin(this.stateT*3)*.15,-.35,this.faceDir*.9),Gp.set(0,.9,this.faceDir*.35),this.orient(Wp,Gp,e,6),this.flying=!1,!(this.stateT<this.workTime)){switch(this.work){case`clean`:n.content[this.cell]===Z.DIRTY&&(n.content[this.cell]=Z.EMPTY,n.amount[this.cell]=0,n.dirty=!0,r.stats.cleaned++);break;case`build`:if(r.honey>Lu.waxCostHoney){let e=n.built[this.cell];if(n.built[this.cell]=Math.min(1,e+.55),r.consumeHoney(Lu.waxCostHoney*(n.built[this.cell]-e)),n.dirty=!0,n.built[this.cell]>=1)r.stats.cellsBuilt++;else{this.workTime=G.range(1.4,2.6),this.stateT=0;return}}break;case`feed`:r.feedLarva(this.cell,this);break;case`store`:{let e=this.cell;n.content[e]===Z.EMPTY&&(n.content[e]=Z.NECTAR,n.dirty=!0),this.nectarLoad=0;break}case`storePollen`:{let e=this.cell;n.content[e]===Z.EMPTY&&(n.content[e]=Z.POLLEN,n.dirty=!0),this.pollenLoad=0;break}}if(this.release(t),this.nectarLoad>.004&&this.work===`store`){let e=t.comb.findCell(`honey`,this.id);if(e>=0){this.claim(e,t),this.setState($.TO_CELL);return}}if(this.pollenLoad>.002&&this.work===`storePollen`){let e=t.comb.findCell(`pollen`,this.id);if(e>=0){this.claim(e,t),this.setState($.TO_CELL);return}}this.setState($.IDLE)}}stAttendQueen(e,t){let n=t.colony.queen;if(!n||!n.alive){this.setState($.IDLE);return}if(t.colony.retinueNow++,Math.abs(n.pos.z-this.faceZ())>2.5){Q.copy(n.pos).add(new F(G.range(-3,3),G.range(-2,2),0)),this.hopTo(Q,e)&&(this.faceComb=n.faceComb,this.faceDir=n.faceDir);return}this.faceComb=n.faceComb,this.faceDir=n.faceDir;let r=this.phase+this.stateT*.6;Q.set(n.pos.x+Math.cos(r)*2.6,n.pos.y+Math.sin(r)*2.2,this.faceZ()),this.walkTo(Q,e,.8,this.walkSpeed*.9),this.stateT>G.range(6,14)&&(t.colony.qmpSpread=Math.min(1,t.colony.qmpSpread+.02),this.setState($.IDLE))}stExit(e,t){let n=t.hive;if((this.onEnter()||this.exitLane===void 0)&&(this.exitLane=G.range(-B.entrance.w*.42,B.entrance.w*.42)),Q.copy(n.entrancePos),Q.x+=this.exitLane,this.pos.distanceTo(Q)>3){Math.abs(this.pos.z-this.faceZ())<3&&this.pos.y>n.entrancePos.y+6?(Gp.set(n.entrancePos.x+this.exitLane*1.6,B.origin[1]+2.5,this.faceZ()),this.walkTo(Gp,e,2,this.walkSpeed*1.9)):this.flyTo(Q,e,3,42),this.stateT>26&&this.pos.copy(Q);return}this.setState($.TAKEOFF)}stTakeoff(e,t){let n=t.hive;if(Q.copy(n.approachPos),Q.y+=14,this.flyTo(Q,e,14,105)||this.stateT>6)if(this.exitPurpose===`orient`)this.setState($.ORIENT);else if(this.exitPurpose===`scout`){let e=G.next()*V,n=G.range(ku.foragingRange[0]*.7,ku.foragingRange[1]*1.05);this.tripTarget.set(Math.sin(e)*n,G.range(40,120),-Math.cos(e)*n),this.setState($.SEARCH),t.colony.stats.scoutTrips++}else this.setState($.DEPART),t.colony.stats.trips++,t.colony.stats.tripsToday++}stOrientFlight(e,t){let n=t.hive,r=this.stateT,i=26+r*16,a=r*1.5+this.phase;Q.set(n.entrancePos.x+Math.cos(a)*i,n.entrancePos.y+22+Math.sin(r*.8)*14,n.entrancePos.z+24+Math.abs(Math.sin(a))*i*.7),this.flyTo(Q,e,5,95),Wp.copy(n.entrancePos).sub(this.pos).normalize().multiplyScalar(.4).add(this.vel.clone().normalize()),this.orient(Wp,Jp,e,5),r>G.range(7,12)&&(this.orientFlights++,this.setState($.RETURN))}stDepart(e,t){if(!this.knownPatch){this.setState($.RETURN);return}let n=this.knownPatch;if(this.onEnter()){let e=this.recruitTarget||n.center;this.tripTarget.set(e.x+G.range(-n.radius,n.radius),70,(e.z??e.z)+G.range(-n.radius,n.radius))}if(Q.copy(this.tripTarget),Q.y=this.overGround(t,Q.x,Q.z,72)+Math.sin(this.stateT*1.2)*18,this.flyTo(Q,e,12),Math.hypot(Q.x-this.pos.x,Q.z-this.pos.z)<40){let e=t.flora.pickFlower(n,this.pos,this.id);e?(this.flower=e,e.occupied=this.id,this.setState($.FLOWER)):this.setState($.RETURN)}this.stateT>40&&this.setState($.RETURN)}stSearch(e,t){Q.copy(this.tripTarget),Q.y=this.overGround(t,Q.x,Q.z,80)+Math.sin(this.stateT*.9)*26;let n=this.flyTo(Q,e,45);for(let e of t.flora.patches)if(!(e.blooming<.08)&&Math.hypot(e.center.x-this.pos.x,e.center.z-this.pos.z)<e.radius+520){this.knownPatch=e,t.colony.discoverPatch(e,this);let n=t.flora.pickFlower(e,this.pos,this.id);if(n){this.flower=n,n.occupied=this.id,this.setState($.FLOWER);return}}if(n){let e=G.next()*V,t=G.range(ku.foragingRange[0],ku.foragingRange[1]);this.tripTarget.set(Math.sin(e)*t,70,-Math.cos(e)*t)}this.stateT>G.range(26,44)&&this.setState($.RETURN)}stFlowerApproach(e,t){let n=this.flower;if(!n){this.setState($.RETURN);return}t.flora.headPos(n,Q),Q.y+=this.pos.distanceTo(Q)>9?6:1.4,this.flyTo(Q,e,1.9,78)&&(this.setState($.FEED),this.feedTime=G.range(2.6,5.5)),this.stateT>12&&(n&&(n.occupied=null),this.setState($.RETURN))}stFlowerFeed(e,t){let n=this.flower;if(!n){this.setState($.RETURN);return}let r=n.n||Jp;t.flora.headPos(n,Q),Q.addScaledVector(r,.6);let i=this.phase+this.stateT*.5,a=n.patch.spec.headR*.16;if(Q.x+=Math.cos(i)*a,Q.z+=Math.sin(i)*a,this.pos.lerp(Q,H(e*9,0,1)),Wp.set(-Math.sin(i),0,Math.cos(i)),Wp.addScaledVector(r,-Wp.dot(r)-.1),this.orient(Wp,r,e,6),this.flying=!1,this.vel.set(0,0,0),this.stateT<this.feedTime)return;let o=this.wantsPollen?.25:1,s=this.wantsPollen?1:.22,c=t.flora.visit(n,o,s);if(this.nectarLoad+=c.nectar,this.pollenLoad+=c.pollen,this.lastSugar=c.sugar,c.pollen>0&&(this.pollenColor=qu.pollenColors[n.patch.id%qu.pollenColors.length]),this.visited++,t.colony.stats.visits++,n.occupied=null,this.flower=null,this.nectarLoad>=Lu.honeyStomach*.92||this.pollenLoad>=Lu.pollenBasket*.92||this.visited>9||this.stateT>30){this.setState($.RETURN);return}let l=t.flora.pickFlower(this.knownPatch||n.patch,this.pos,this.id);l?(this.flower=l,l.occupied=this.id,this.setState($.FLOWER)):this.setState($.RETURN)}stReturn(e,t){let n=t.hive;Q.copy(n.approachPos),this.flyTo(Q,e,16)&&this.setState($.LAND),this.stateT>60&&this.pos.copy(n.approachPos)}stLand(e,t){let n=t.hive;Q.copy(n.landingPos).add(new F(G.range(-6,6),.9,G.range(-3,3))),(this.onEnter()||!this._landPt)&&(this._landPt=Q.clone()),this.flyTo(this._landPt||Q,e,2.4,46)&&this.setState($.ENTER),this.stateT>8&&this.setState($.ENTER)}stEnter(e,t){let n=t.hive;(this.onEnter()||this.enterLane===void 0)&&(this.enterLane=G.range(-B.entrance.w*.4,B.entrance.w*.4)),Q.copy(n.entrancePos),Q.x+=this.enterLane,Q.y+=.6,this.flying=!1;let r=this.pos.distanceTo(Q);if(r>1.6){Wp.copy(Q).sub(this.pos).normalize(),this.pos.addScaledVector(Wp,Math.min(r,this.walkSpeed*2.6*e)),this.orient(Wp,Jp,e,8),this.pos.y=Yu(this.pos.y,Q.y,8,e);return}if(this.faceComb=t.hive.combZ.length-1,this.faceDir=1,this.pos.set(n.danceFloor.x+G.range(-8,8),n.danceFloor.y+G.range(-3,6),this.faceZ()),this.orientFlights=Math.max(this.orientFlights,1),this.nectarLoad>.004)this.unloadWait=0,this.setState($.UNLOAD);else if(this.pollenLoad>.002){let e=t.comb.findCell(`pollen`,this.id);e>=0?(this.claim(e,t),this.work=`storePollen`,this.setState($.TO_CELL)):this.setState($.IDLE)}else this.setState($.IDLE)}stUnload(e,t){let n=t.colony;if(!this.partner||!this.partner.alive||this.partner.state!==$.RECEIVE){let t=n.findReceiver(this.pos,this);if(t)this.partner=t,t.partner=this,t.setState($.RECEIVE),t.faceComb=this.faceComb,t.faceDir=this.faceDir;else{this.unloadWait+=e,this.wanderComb(e),this.unloadWait>7&&!this.trembled&&(this.trembled=!0,this.setState($.TREMBLE),n.log(`采集蜂等不到内勤接蜜，开始跳振动舞`,`hl`));return}}let r=this.partner;if(Q.copy(r.pos).addScaledVector(new F(Math.sign(this.pos.x-r.pos.x)||1,0,0),1.5),Q.z=this.faceZ(),this.walkTo(Q,e,1,this.walkSpeed*1.4),this.pos.distanceTo(r.pos)<2.4){let t=Lu.honeyStomach*.9*e,n=Math.min(this.nectarLoad,t);this.nectarLoad-=n,r.nectarLoad+=n,Wp.copy(r.pos).sub(this.pos).normalize(),this.orient(Wp,new F(0,0,this.faceDir),e,8)}(this.nectarLoad<.003||this.stateT>14)&&(r&&(r.partner=null),this.partner=null,this.trembled=!1,n.stats.unloads++,this.afterUnload(t))}stReceive(e,t){if(this.flying=!1,this.partner&&(Wp.copy(this.partner.pos).sub(this.pos).normalize(),this.orient(Wp,new F(0,0,this.faceDir),e,8)),!this.partner||this.stateT>15||this.nectarLoad>Lu.honeyStomach*.9){this.partner&&(this.partner.partner=null),this.partner=null;let e=t.comb.findCell(`honey`,this.id);e>=0&&this.nectarLoad>.002?(this.claim(e,t),this.work=`store`,this.setState($.TO_CELL)):this.setState($.IDLE)}}afterUnload(e){let t=e.colony,n=e.env;this.trips++;let r=this.knownPatch;if(r){let i=e.flora.profitability(r);if(i>zu.minProfitToDance*t.danceThresholdFactor&&n.canForage()){this.danceInfo=new Vp(r,n,i),this.danceInfo.pollenCarrier=this.pollenLoad>.004,this.setState($.DANCE),t.stats.dances++;return}}if(this.pollenLoad>.002){let t=e.comb.findCell(`pollen`,this.id);if(t>=0){this.claim(t,e),this.work=`storePollen`,this.setState($.TO_CELL);return}}this.setState($.IDLE)}stDance(e,t){let n=this.danceInfo;if(!n){this.setState($.IDLE);return}(this.onEnter()||!this.danceOrigin)&&(this.faceComb=t.hive.combZ.length-1,this.faceDir=1,this.danceOrigin=new F(t.hive.danceFloor.x+G.range(-10,10),t.hive.danceFloor.y+G.range(-3,4),this.faceZ()),this.circuit=0,this.cycleT=0,t.danceViz.show(this,n,t.env),t.colony.registerDancer(this)),this.flying=!1,this.pos.z=Yu(this.pos.z,this.faceZ(),12,e);let r=n.combAngle(t.env),i=n.runTime,a=1.05,o=i+a;this.cycleT+=e,this.cycleT>o&&(this.cycleT=0,this.circuit++,this.circuit%3==0&&t.danceViz.show(this,n,t.env));let s=this.faceDir>0?1:-1,c=Math.sin(r)*s,l=Math.cos(r),u=-l*s,d=c*s;if(n.round){let e=this.stateT*4.2,t=1.5;this.pos.x=this.danceOrigin.x+Math.cos(e)*t,this.pos.y=this.danceOrigin.y+Math.sin(e)*t,Wp.set(-Math.sin(e),Math.cos(e),0)}else if(this.cycleT<i){let t=this.cycleT/i,r=H(2+n.distance*.0022,2.2,7.5),a=Math.sin(this.cycleT*15*V/2)*.62;this.pos.x=this.danceOrigin.x+c*r*t+u*a,this.pos.y=this.danceOrigin.y+l*r*t+d*a,Wp.set(c,l,0),Gp.set(u*Math.sin(this.cycleT*42)*.35,d*Math.sin(this.cycleT*42)*.35,this.faceDir),this.orient(Wp,Gp,e,20);return}else{let e=(this.cycleT-i)/a,t=this.circuit%2==0?1:-1,r=H(2+n.distance*.0022,2.2,7.5),o=Math.PI*e,s=this.danceOrigin.x+c*r*.5,f=this.danceOrigin.y+l*r*.5,p=r*.55;this.pos.x=s+(c*Math.cos(o)+u*t*Math.sin(o))*p,this.pos.y=f+(l*Math.cos(o)+d*t*Math.sin(o))*p,Wp.set(-c*Math.sin(o)+u*t*Math.cos(o),-l*Math.sin(o)+d*t*Math.cos(o),0)}if(this.orient(Wp,new F(0,0,this.faceDir),e,12),this.circuit>=n.circuits||this.stateT>26){if(t.colony.unregisterDancer(this),this.danceInfo=null,this.pollenLoad>.002){let e=t.comb.findCell(`pollen`,this.id);if(e>=0){this.claim(e,t),this.work=`storePollen`,this.setState($.TO_CELL);return}}this.setState($.IDLE)}}stTremble(e,t){this.flying=!1,this.pos.z=Yu(this.pos.z,this.faceZ(),10,e);let n=this.stateT*1.7;this.pos.x+=Math.sin(this.stateT*19)*.09,this.pos.y+=Math.cos(this.stateT*23)*.07,Wp.set(Math.cos(n),Math.sin(n),0),this.orient(Wp,new F(0,0,this.faceDir),e,6),t.colony.trembleSignal=Math.min(1,t.colony.trembleSignal+e*.5),this.stateT>G.range(6,12)&&(this.trembled=!1,this.setState($.UNLOAD))}stFollowDance(e,t){let n=this.partner;if(!n||n.state!==$.DANCE||!n.danceInfo){this.partner=null,this.setState($.IDLE);return}this.faceComb=n.faceComb,this.faceDir=n.faceDir;let r=this.phase+this.stateT*2.2;if(Q.set(n.pos.x-Math.cos(r)*1.9,n.pos.y-Math.sin(r)*1.7,this.faceZ()),this.walkTo(Q,e,.5,this.walkSpeed*2.2),this.stateT>G.range(2.5,6.5)){let e=Hp(n.danceInfo,t.env);this.knownPatch=e.patch,this.recruitTarget={x:e.x,z:e.z},this.partner=null,t.colony.stats.recruited++,this.exitPurpose=`forage`,this.setState($.EXIT)}}stFan(e,t){let n=t.hive,r=t.colony;(this.onEnter()||!this.fanSpot)&&(this.fanSpot=r.boardSpot(this,13,1.5,15));let i=this.pos.distanceTo(this.fanSpot);if(i>1.2){t.hive.inside(this.pos)&&this.pos.y>B.origin[1]+5?this.walkTo(new F(n.entrancePos.x,B.origin[1]+2,this.faceZ()),e,2,this.walkSpeed*1.8):(Wp.copy(this.fanSpot).sub(this.pos).normalize(),this.pos.addScaledVector(Wp,Math.min(i,this.walkSpeed*2.4*e)),this.pos.y=Yu(this.pos.y,this.fanSpot.y,8,e),this.orient(Wp,Jp,e,8),this.flying=!1);return}Wp.set(0,0,-1),this.orient(Wp,Jp,e,8),this.flying=!0,this.vel.set(0,0,0),this.pos.y=Yu(this.pos.y,this.fanSpot.y,8,e),r.fanningNow++,(this.stateT>G.range(8,20)||r.needFanning<=0)&&this.setState($.IDLE)}stGuard(e,t){let n=t.hive,r=t.colony;if(r.threat&&r.threat.alive){this.setState($.FIGHT);return}(this.onEnter()||!this.guardSpot)&&(this.guardSpot=r.boardSpot(this,26,2,21));let i=this.pos.distanceTo(this.guardSpot);if(i>1.5){t.hive.inside(this.pos)&&this.pos.y>B.origin[1]+5?this.walkTo(new F(n.entrancePos.x,B.origin[1]+2,this.faceZ()),e,2,this.walkSpeed*1.6):(Wp.copy(this.guardSpot).sub(this.pos).normalize(),this.pos.addScaledVector(Wp,Math.min(i,this.walkSpeed*1.8*e)),this.pos.y=Yu(this.pos.y,this.guardSpot.y,8,e),this.orient(Wp,Jp,e,6),this.flying=!1);return}let a=Math.sin(this.stateT*1.6+this.phase)*.8;Wp.set(Math.sin(a+this.phase)*.9,0,.85),this.orient(Wp,Jp,e,4),this.flying=!1,G.chance(e*.06)&&(this.guardSpot=null),this.stateT>40&&this.setState($.IDLE)}stFight(e,t){let n=t.colony.threat;if(!n||!n.alive){this.setState($.GUARD);return}let r=this.phase+this.stateT*3.4,i=3.2+Math.sin(this.stateT*2+this.phase)*1.2;Q.set(n.pos.x+Math.cos(r)*i,n.pos.y+Math.sin(r*1.3)*i*.7,n.pos.z+Math.sin(r)*i),this.flyTo(Q,e,1,130),this.pos.distanceTo(n.pos)<6&&(n.hp-=e*.9,t.colony.ballHeat+=e,G.chance(e*.05)&&this.die(t,`守卫巢门时螫敌牺牲`))}stCarry(e,t){let n=this.carrying;if(!n){this.setState($.IDLE);return}if(this.pos.distanceTo(n.pos)>2&&!n.attached){Wp.copy(n.pos).sub(this.pos),Math.abs(Wp.z)>3?this.hopTo(n.pos,e):this.walkTo(n.pos,e,1.5,this.walkSpeed*1.5),this.stateT>20&&(n.carriedBy=null,this.carrying=null,this.setState($.IDLE));return}n.attached=!0;let r=new F(t.hive.entrancePos.x+260,90,t.hive.entrancePos.z+340),i=this.flyTo(r,e,40,120);n.pos.copy(this.pos).addScaledVector(new F(0,-1.6,-1.2),1),(i||this.stateT>30)&&(n.carriedBy=null,n.attached=!1,n.removed=!0,this.carrying=null,t.colony.stats.removed++,this.setState($.RETURN))}stSwarm(e,t){let n=t.hive,r=this._swarmPt;if(this._swarmPhase===void 0&&(this._swarmPhase=0,this._swarmDelay=G.range(0,7)),this._swarmPhase===0){if(this._swarmDelay-=e,this._swarmDelay>0){n.inside(this.pos)&&this.wanderComb(e);return}Q.copy(n.approachPos),Q.x+=Math.sin(this.phase*9)*26,Q.y+=Math.cos(this.phase*7)*14,(this.flyTo(Q,e,14,95)||this.stateT>22)&&(this._swarmPhase=1)}else if(this._swarmPhase===1){this._swirl=(this._swirl||G.range(4,12))-e;let t=this.stateT*1.5+this.phase,n=34+20*Math.sin(this.phase*5+this.stateT);Q.set(r.x+Math.cos(t)*n,r.y+12+Math.sin(t*1.3)*18,r.z+Math.sin(t)*n),this.flyTo(Q,e,4,90),this._swirl<0&&(this._swarmPhase=2)}else this._swarmPhase===2?this.flyTo(r,e,1.6,48)&&(this._swarmPhase=3):(this.flying=!1,this.vel.set(0,0,0),this.pos.lerp(r,H(e*5,0,1)),Gp.copy(this._swarmN),Wp.set(Math.sin(this.phase+this.stateT*.2)*.5,1,Math.cos(this.phase)*.4),this.orient(Wp,Gp,e,4))}stCluster(e,t){let n=t.colony;if(!n.clustering){this.setState($.IDLE);return}let r=n.clusterCenter;if(this.onEnter()||!this._clusterPt){let e=G.next()*V,t=Math.acos(G.range(-1,1)),i=G.next()**.4*n.clusterRadius;this._clusterPt=new F(r.x+Math.sin(t)*Math.cos(e)*i,r.y+Math.cos(t)*i*.8,r.z+Math.sin(t)*Math.sin(e)*i*.5)}this.pos.lerp(this._clusterPt,H(e*1.4,0,1)),this.pos.x+=Math.sin(this.stateT*3+this.phase)*.02,Wp.set(Math.cos(this.phase),Math.sin(this.phase)*.2,this.faceDir*.4),this.orient(Wp,new F(0,0,this.faceDir),e,2),this.flying=!1,G.chance(e*.05)&&(this._clusterPt=null)}updateQueen(e,t){let n=t.colony;switch(this.state){case $.EMERGE:this.wanderComb(e),this.stateT>4&&!this.piped&&(this.piped=!0,n.log(`处女王出房，发出"嘟嘟"的王声（piping）`,`big`),n.virginTearsQueenCells(this)),this.stateT>8&&this.setState($.IDLE);break;case $.IDLE:if(this.virgin){if(this.age>=Bu.virginFlightAgeMin&&this.age<=Bu.virginFlightAgeMax+6&&t.env.hour>=Bu.flightWindow[0]&&t.env.hour<=Bu.flightWindow[1]&&t.env.temp>=Bu.minTemp&&t.env.rain<.3&&this.matings<Bu.targetMates){this.setState($.EXIT),n.log(`处女王起飞婚飞（已交尾 ${this.matings} 只雄蜂）`,`big`);break}this.wanderComb(e);break}if(n.canLay()&&(n.layBudget||0)>=1){let e=n.wantDroneBrood(),r=t.comb.findCell(`lay`,this.id,{drone:e});if(r>=0){this.claim(r,t),this.work=`lay`,this.layDrone=e,this.setState($.TO_CELL);break}}this.wanderComb(e);break;case $.TO_CELL:{let n=t.comb;if(this.cell<0){this.setState($.IDLE);break}if(n.mouth(this.cell,Q),Math.abs(this.faceZ()-Q.z)>2.5){this.hopTo(Q,e)&&this.snapToCell(this.cell,t);break}this.snapToCell(this.cell,t),this.walkTo(Q,e,.9,this.walkSpeed)&&(this.setState($.WORK),this.workTime=G.range(1.6,3.2)),this.stateT>25&&(this.release(t),this.setState($.IDLE));break}case $.WORK:{t.comb.mouth(this.cell,Q);let r=W(.35,.7,this.stateT/this.workTime);this.pos.x=Yu(this.pos.x,Q.x,9,e),this.pos.y=Yu(this.pos.y,Q.y+r*.3,9,e),this.pos.z=Yu(this.pos.z,Q.z-this.faceDir*r*1.1,9,e),Wp.set(0,U(-.2,.55,r),this.faceDir*U(.95,-.75,r)),Gp.set(0,U(.9,.4,r),this.faceDir*.5),this.orient(Wp,Gp,e,5),this.flying=!1,this.stateT>this.workTime&&(n.layEgg(this.cell,this.layDrone),n.layBudget=Math.max(0,(n.layBudget||0)-1),n.layBudget>4&&(n.layBudget-=n.autoLay(Math.floor(n.layBudget-1))),this.release(t),this.setState($.IDLE));break}case $.EXIT:this.stExit(e,t);break;case $.TAKEOFF:Q.copy(t.hive.approachPos),Q.y+=30,(this.flyTo(Q,e,16,130)||this.stateT>6)&&this.setState($.MATING);break;case $.MATING:this.stQueenMating(e,t);break;case $.SWARM:this.stSwarm(e,t);break;case $.RETURN:this.flyTo(t.hive.approachPos,e,16)&&this.setState($.LAND);break;case $.LAND:this.stLand(e,t);break;case $.ENTER:this.stEnter(e,t),(this.state===$.IDLE||this.state===$.UNLOAD)&&(this.setState($.IDLE),this.virgin&&this.matings>=Bu.targetMates*.65&&(this.virgin=!1,this.mated=!0,this.layStartAt=t.colony.simDays+Bu.layDelay,n.log(`蜂王完成婚飞，与 ${this.matings} 只雄蜂交尾，${Bu.layDelay} 天后开始产卵`,`big`)));break;case $.CLUSTER:this.stCluster(e,t);break;default:this.setState($.IDLE)}}stQueenMating(e,t){let n=new F(...ku.dcaCenter);if(this.pos.distanceTo(n)>ku.dcaRadius*.8)Q.copy(n).add(new F(G.range(-40,40),G.range(-30,30),G.range(-40,40))),this.flyTo(Q,e,ku.dcaRadius*.7,175);else{let r=this.stateT*1.1;Q.set(n.x+Math.cos(r)*90,n.y+Math.sin(r*.7)*50,n.z+Math.sin(r)*90),this.flyTo(Q,e,12,170),t.colony.queenAtDCA=this}(this.stateT>55||this.matings>=Bu.targetMates||t.env.hour>Bu.flightWindow[1]+.4)&&(t.colony.queenAtDCA=null,this.setState($.RETURN))}updateDrone(e,t){t.colony;let n=t.env;switch(this.state){case $.IDLE:this.wanderComb(e),this.age>=Bu.droneMatureAge&&n.temp>=Bu.minTemp&&n.hour>=Bu.flightWindow[0]&&n.hour<=Bu.flightWindow[1]&&n.rain<.3&&G.chance(e*.25)&&(this.setState($.EXIT),this.exitPurpose=`dca`);break;case $.EXIT:this.stExit(e,t);break;case $.TAKEOFF:Q.copy(t.hive.approachPos),Q.y+=40,(this.flyTo(Q,e,18,150)||this.stateT>6)&&this.setState($.DCA);break;case $.DCA:this.stDroneDCA(e,t);break;case $.RETURN:this.flyTo(t.hive.approachPos,e,16)&&this.setState($.LAND);break;case $.LAND:this.stLand(e,t);break;case $.ENTER:this.stEnter(e,t),this.outside||this.setState($.IDLE);break;case $.CLUSTER:this.stCluster(e,t);break;default:this.setState($.IDLE)}}stDroneDCA(e,t){let n=new F(...ku.dcaCenter),r=t.colony.queenAtDCA;if(r&&r.alive&&r.state===$.MATING){if(Q.copy(r.pos).add(new F(G.range(-16,16),G.range(-10,10),G.range(-16,16))),this.flyTo(Q,e,4,190),this.pos.distanceTo(r.pos)<9&&r.matings<Bu.targetMates){r.matings++,this.matings=1,t.colony.log(`一只雄蜂在空中与蜂王交尾 —— 交尾后它的生殖器断裂，随即坠地死亡`,`bad`),this.die(t,null,!0);return}}else{let t=this.stateT*.9+this.phase,r=ku.dcaRadius*G.range(.35,.95);Q.set(n.x+Math.cos(t)*r,n.y+Math.sin(t*1.7)*60,n.z+Math.sin(t)*r),this.flyTo(Q,e,22,150)}(this.stateT>50||t.env.hour>Bu.flightWindow[1]||t.env.rain>.35)&&(this.foreign?this.removed=!0:this.setState($.RETURN))}die(e,t,n=!1){this.dead||(this.dead=!0,this.alive=!1,this.deadT=0,this.flying=!1,this.cell>=0&&e&&this.release(e),this.flower&&=(this.flower.occupied=null,null),n?this.vel.set(G.range(-8,8),0,G.range(-8,8)):this.vel.set(0,0,0),e&&e.colony&&e.colony.onDeath(this,t))}},Zp=new Set([$.TAKEOFF,$.DEPART,$.FLOWER,$.FEED,$.RETURN,$.LAND,$.SEARCH]),Qp=class{constructor(e){Object.assign(this,e),this.bees=[],this.queen=null,this.simDays=0,this.hourAcc=0,this.honey=0,this.pollen=0,this.water=.4,this.hiveTemp=34.6,this.needFanning=0,this.fanningNow=0,this.shivering=0,this.clustering=!1,this.clusterCenter=new F(B.origin[0],B.origin[1]+B.combTop-B.combH*.55,B.origin[2]),this.clusterRadius=14,this.qmp=1,this.qmpSpread=1,this.trembleSignal=0,this.danceThresholdFactor=1,this.broodPheromone=0,this.alarm=0,this.ballHeat=0,this.dancers=new Set,this.knownPatches=new Set,this.broodList=[],this.larvaList=[],this.swarmState=`none`,this.swarmTimer=0,this.queenCellNeed=0,this.queenless=0,this.queenAtDCA=null,this.threat=null,this.wildDrones=[],this.stats={trips:0,tripsToday:0,visits:0,dances:0,recruited:0,scoutTrips:0,unloads:0,cellsBuilt:0,cleaned:0,removed:0,born:0,died:0,swarms:0,honeyMade:0},this.logs=[],this.onLog=null,this.taskCounts={},this.broodCounts={egg:0,larva:0,capped:0}}seed(e=240,t=16){this.comb.seed(.52);let n=this.comb.census();this.honey=n.honeyG,this.pollen=n.pollenG;let r=new Xp(this,ju.QUEEN,320,{task:`queen`,lifespan:1100});r.mated=!0,r.matings=15,this.placeInHive(r),this.queen=r,this.bees.push(r);for(let t=0;t<e;t++){let e=G.range(Ru.workerSummer[0],Ru.workerSummer[1]),t=new Xp(this,ju.WORKER,G.next()**1.4*e*.82,{lifespan:e});t.wearAge=t.age,t.taskBias=G.range(-2.5,2.5),this.placeInHive(t),this.bees.push(t)}for(let e=0;e<t;e++){let e=G.range(Ru.drone[0],Ru.drone[1]),t=new Xp(this,ju.DRONE,G.next()*e*.7,{task:`drone`,lifespan:e});t.wearAge=t.age,this.placeInHive(t),this.bees.push(t)}for(let e=0;e<this.comb.total;e++){let t=this.comb.content[e];(t===Z.EGG||t===Z.LARVA||t===Z.CAPPED_BROOD)&&(this.broodList.push(e),t===Z.LARVA&&this.larvaList.push(e))}this.assignTasks(!0),this.adultCount=this.bees.length,this.syncStores(!0);let i=this.flora.patches.filter(e=>e.blooming>.15).sort((e,t)=>e.dist-t.dist);for(let e of i.slice(0,2))this.knownPatches.add(e),e.known=!0;if(i.length){for(let e of this.bees)e.caste===ju.WORKER&&e.age>20&&G.chance(.6)&&(e.knownPatch=G.pick(i.slice(0,2)),e.orientFlights=3);this.log(`蜂群已熟悉附近的${i[0].cn}蜜源（约 ${(i[0].dist/250).toFixed(0)} m）`)}this.log(`蜂群建立：工蜂 ${e} 只、雄蜂 ${t} 只、一只已交尾的蜂王`,`big`),this.log(`巢内已有子脾 ${this.broodList.length} 房，贮蜜 ${this.honey.toFixed(0)} g`)}placeInHive(e){let t=this.comb.randomBuiltPoint(new F);e.faceComb=t.comb,e.faceDir=t.dir,e.pos.copy(t.pos),e.pos.z=this.hive.combZ[t.comb]+t.dir*this.hive.faceOffset,e.setState($.IDLE)}log(e,t=``){let n={t:this.clockString(),msg:e,cls:t};this.logs.push(n),this.logs.length>260&&this.logs.shift(),this.onLog&&this.onLog(n)}clockString(){let e=Math.floor(this.env.hour),t=Math.floor(this.env.hour%1*60);return`D${this.env.dayCount} ${String(e).padStart(2,`0`)}:${String(t).padStart(2,`0`)}`}update(e,t){let n={colony:this,comb:this.comb,hive:this.hive,flora:this.flora,env:this.env,danceViz:this.danceViz};this.ctx=n,this.fanningNow=0,this.retinue=this.retinueNow||0,this.retinueNow=0;for(let t=this.bees.length-1;t>=0;t--){let r=this.bees[t];r.update(e,n),(r.removed||r.dead&&r.deadT>90)&&(this.dancers.delete(r),this.bees.splice(t,1))}this.separate(e);for(let e of this.dancers)(e.dead||e.removed||e.state!==$.DANCE)&&this.dancers.delete(e);for(this.updateWildDrones(e,n),this.threat&&this.updateThreat(e),this.swarmState===`clustered`&&(this.swarmReal=(this.swarmReal||0)+e),this.trembleSignal=Math.max(0,this.trembleSignal-e*.12),this.alarm=Math.max(0,this.alarm-e*.05),this.simDays+=t/24,this.simMinutes=(this.simMinutes||0)+t*60,this.hourAcc+=t;this.hourAcc>=.2;){let e=.2;this.hourAcc-=e,this.slowTick(e)}}boardSpot(e,t,n,r){let i=this.hive,a=new F,o=new F,s=-1,c=[];for(let t of this.bees)if(t!==e&&!t.dead){let e=t.state===$.FAN?t.fanSpot:t.state===$.GUARD?t.guardSpot:null;e&&c.push(e)}for(let e=0;e<12;e++){o.set(i.entrancePos.x+G.range(-t,t),i.landingPos.y-.42,i.entrancePos.z+G.range(n,r));let e=99;for(let t of c)e=Math.min(e,t.distanceTo(o));e>s&&(s=e,a.copy(o))}return a}separate(e){let t=this._grid||=new Map,n=3.2;t.clear();for(let e of this.bees){if(e.dead||e.flying||e.outside&&!e.piloted||e.removed||e.piloted&&!e.danceInfo||e.state===$.GUARD||e.state===$.FAN||e.state===$.ENTER||e.state===$.CLUSTER)continue;let r=(e.faceComb*2+ +(e.faceDir>0))*1e6+Math.floor((e.pos.x+60)/n)*1e3+Math.floor(e.pos.y/n);e._gk=r;let i=t.get(r);i?i.push(e):t.set(r,[e])}let r=Math.min(1,e*5);for(let e of t.values())for(let n of e)if(!(n.piloted||n.state===$.WORK||n.state===$.DANCE||n.caste===ju.QUEEN))for(let e=-1;e<=1;e++)for(let i=-1;i<=1;i++){let a=t.get(n._gk+e*1e3+i);if(a)for(let e of a){if(n===e||n.partner===e)continue;let t=n.pos.x-e.pos.x,i=n.pos.y-e.pos.y,a=Math.hypot(t,i),o=e.piloted||e.state===$.DANCE,s=e.piloted?3.2:o?2.9:e.caste===ju.QUEEN?2.7:2.15;if(a>=s)continue;let c=(s-a)*r*.5/Math.max(a,.05);n.pos.x+=a<.05?Math.cos(n.phase)*.1:t*c,n.pos.y+=a<.05?Math.sin(n.phase)*.1:i*c}}}slowTick(e){this.updateBrood(e),this.updateAging(e),this.updateForagingIncome(e),this.updateMetabolism(e),this.updateTemperature(e),this.updatePheromones(e),this.updateQueenCells(e),this.updateSwarm(e),this.assignTasks(!1),this.resolveQueenRivalry(),this.syncStores(),this.computeLayRate(),this.layBudget=Math.min(48,(this.layBudget||0)+this.layRate*e/24),Math.floor(this.env.hour)===0&&!this._daySwitched?(this._daySwitched=!0,this.onNewDay()):Math.floor(this.env.hour)!==0&&(this._daySwitched=!1)}onNewDay(){this.stats.tripsToday=0;let e=Ku(this.env.dayOfYear),t=(this.todayIn||0)-(this.todayOut||0);if(this.log(`—— 第 ${this.env.dayCount} 天（${e.cn}季）：工蜂 ${this.countCaste(ju.WORKER)} 只，贮蜜 ${this.honey.toFixed(0)} g（昨日进 ${(this.todayIn||0).toFixed(1)} / 耗 ${(this.todayOut||0).toFixed(1)}，${t>=0?`净增`:`净减`} ${Math.abs(t).toFixed(1)} g）——`,`hl`),this.yesterdayIn=this.todayIn||0,this.yesterdayOut=this.todayOut||0,this.todayIn=0,this.todayOut=0,(e.id===`autumn`||this.flora.totalBlooming()<.4)&&this.countCaste(ju.DRONE)>3){let e=this.bees.filter(e=>e.caste===ju.DRONE&&!e.dead),t=Math.ceil(e.length*.35);for(let n=0;n<t;n++)e[n].die(this.ctx,`蜜源断绝，被工蜂驱逐出巢`);t>0&&this.log(`蜜源断绝，工蜂驱逐了 ${t} 只雄蜂 —— 这是蜂群过冬前的例行清算`,`bad`)}}updateBrood(e){let t=this.comb,n=e/24,r=0,i=0,a=0,o=[];this.larvaList.length=0;let s=this.taskCounts.nurse||0,c=0;for(let e of this.broodList)t.content[e]===Z.LARVA&&c++;let l=c>0?H(s/(c*Lu.nursePerLarva),0,1):1,u=H(Math.min(this.honey/5,this.pollen/2.5),0,1);this.foodRatio=u,this.broodCare=l*(.35+.65*u);for(let s=this.broodList.length-1;s>=0;s--){let c=this.broodList[s],l=t.content[c];if(l!==Z.EGG&&l!==Z.LARVA&&l!==Z.CAPPED_BROOD){this.broodList.splice(s,1);continue}t.broodT[c]+=n;let u=t.broodCaste[c]===zp.DRONE?Nu.drone:Nu.worker,d=t.broodT[c];if(l===Z.EGG)r++,d>=u.egg&&(t.content[c]=Z.LARVA,t.dirty=!0);else if(l===Z.LARVA){if(i++,this.larvaList.push(c),this.foodRatio<.5&&G.chance(e*.05*(1-this.foodRatio))){t.content[c]=Z.DIRTY,t.broodT[c]=0,t.dirty=!0,this.broodList.splice(s,1),this.stats.cannibalized=(this.stats.cannibalized||0)+1;continue}d>=u.larva&&(t.content[c]=Z.CAPPED_BROOD,t.dirty=!0)}else a++,d>=u.capped&&(o.push(c),this.broodList.splice(s,1))}this.broodCounts={egg:r,larva:i,capped:a};for(let e of o)this.emergeBee(e)}emergeBee(e){let t=this.comb,n=t.broodCaste[e]===zp.DRONE;if(t.content[e]=Z.DIRTY,t.broodT[e]=0,t.dirty=!0,this.bees.length>=Hu.maxBees)return;let r=Ku(this.env.dayOfYear).id===`winter`||this.env.dayOfYear>270&&this.flora.totalBlooming()<.5,i=new Xp(this,n?ju.DRONE:ju.WORKER,0,{task:n?`drone`:`clean`,lifespan:n?G.range(Ru.drone[0],Ru.drone[1]):r?G.range(Ru.workerWinter[0],Ru.workerWinter[1]):G.range(Ru.workerSummer[0],Ru.workerSummer[1])});i.taskBias=G.range(-2.5,2.5),t.mouth(e,i.pos),i.snapToCell(e,this.ctx||{comb:t,hive:this.hive}),i.setState($.IDLE),this.bees.push(i),this.stats.born++,this.stats.born%25==0&&this.log(`又有 25 只新蜂咬破蜡盖出房 —— 出房时它们浑身湿软、绒毛蓬松`,``)}updateAging(e){let t=e/24;for(let n of this.bees){if(n.dead||n.piloted)continue;if(n.age+=t,n.caste===ju.QUEEN){n.virgin&&n.age>Bu.virginFlightAgeMax+10&&!n.mated&&(n.droneLayer||(n.droneLayer=!0,this.log(`处女王错过交尾期，成了只能产未受精卵的"产雄性王"`,`bad`))),n.age>n.lifespan&&n.die(this.ctx,`蜂王衰老`);continue}let r=n.task===`forage`||n.task===`scout`?1.4:1;n.wearAge=(n.wearAge??n.age)+t*r,n.wearAge>n.lifespan?n.outside?(n.removed=!0,this.stats.died++,this.onDeath(n,null,!0)):n.die(this.ctx,null):n.outside&&G.chance(e*.001)&&(n.removed=!0,this.stats.died++,this.onDeath(n,null,!0))}}onDeath(e,t,n=!1){if(!e.foreign&&(this.stats.died++,e===this.queen&&(this.queen=null,this.queenless=.01,this.log(`蜂王死亡！蜂群在几小时内就会察觉 —— 蜂王信息素消失，工蜂开始骚动`,`bad`)),t)){let n=e.caste===ju.DRONE?`雄蜂`:e.caste===ju.QUEEN?`蜂王`:`工蜂`;this.log(`${n} #${e.id}：${t}`,`bad`)}}updateMetabolism(e){let t=0,n=0,r=0;for(let i of this.bees){if(i.dead)continue;n++;let a=i.task===`forage`||i.task===`scout`||i.outside;a&&r++,t+=(a?Lu.foragerEat:Lu.adultEat)*(e/24)}t+=(this.queen?Lu.adultEat*2.5:0)*(e/24);let i=this.broodCounts.larva,a=i*Lu.larvaHoney*(e/24),o=i*Lu.larvaPollen*(e/24);t+=a,t+=this.shivering*n*35e-5*e,this.consumeHoney(t),this.consumePollen(o),this.adultCount=n,this.foragerCount=r,this.honey<1.5&&!this._starveWarned?(this._starveWarned=!0,this.log(`贮蜜即将耗尽！蜂群面临饥饿，蜂王会停止产卵`,`bad`)):this.honey>8&&(this._starveWarned=!1),this.ripenNectar(e)}consumeHoney(e){let t=Math.min(this.honey,e);return this.honey-=t,this.todayOut=(this.todayOut||0)+t,this._pendingHoneyDraw=(this._pendingHoneyDraw||0)+t,this._pendingHoneyDraw>.35&&(this.drawFromCells(this._pendingHoneyDraw,`honey`),this._pendingHoneyDraw=0),t}consumePollen(e){let t=Math.min(this.pollen,e);return this.pollen-=t,this._pendingPollenDraw=(this._pendingPollenDraw||0)+t,this._pendingPollenDraw>.25&&(this.drawFromCells(this._pendingPollenDraw,`pollen`),this._pendingPollenDraw=0),t}drawFromCells(e,t){let n=this.comb,r=t===`honey`?[Z.HONEY,Z.NECTAR]:[Z.POLLEN],i=e,a=n.byNest;for(let e=0;e<a.length&&i>1e-6;e++){let t=a[e],o=n.content[t];if(!r.includes(o))continue;let s=o===Z.HONEY?Lu.honeyPerCell:n.amount[t]*(o===Z.NECTAR?Lu.nectarToHoney:1),c=Math.min(s,i);if(i-=c,o===Z.HONEY)n.amount[t]=Math.max(0,Lu.honeyPerCell-c),n.content[t]=n.amount[t]<.02?Z.EMPTY:Z.NECTAR,n.content[t]===Z.NECTAR&&(n.amount[t]/=Lu.nectarToHoney);else{let e=o===Z.NECTAR?c/Lu.nectarToHoney:c;n.amount[t]=Math.max(0,n.amount[t]-e),n.amount[t]<.01&&(n.content[t]=Z.EMPTY,n.amount[t]=0)}n.dirty=!0}}ripenNectar(e){let t=this.comb,n=.03+this.fanningNow*.004,r=0,i=this._ripenCursor||0;for(let a=0;a<900;a++){let o=(i+a)%t.total;t.content[o]===Z.NECTAR&&t.amount[o]>=Lu.honeyPerCell*.94&&G.chance(n*e*6)&&(t.content[o]=Z.HONEY,t.amount[o]=Lu.honeyPerCell,t.dirty=!0,r++)}this._ripenCursor=(i+900)%t.total,r>0&&(this.stats.honeyMade+=r)}syncStores(e=!1){if(this._syncTimer=(this._syncTimer||0)+1,!e&&this._syncTimer%24!=0)return;let t=this.comb.census();this.honey=t.honeyG,this.pollen=t.pollenG,this.combBuilt=t.built/this.comb.total,this.combFull=1-t.empty/Math.max(1,t.built),this.emptyCells=t.empty,this.crowding=H((this.adultCount||this.bees.length)/Math.max(1,t.built*.22),0,2),this.census=t}updateTemperature(e){let t=this.env,n=this.adultCount||this.bees.length,r=H(n/420,0,1)*6.5,i=t.temp+r,a=this.hiveTemp+(i-this.hiveTemp)*H(e/1.1,0,1),o=Lu.broodTempIdeal,s=H(n/200,.12,1);if(this.shivering=0,a<o&&this.honey>.5){let t=26*s*e,n=Math.min(o-a,t);a+=n,this.shivering=n/Math.max(t,1e-6)}let c=a-o;if(this.needFanning=c>.3?Math.ceil(H(c*9,1,34)):0,c>0){let t=(.4+this.fanningNow*.45)*e;a-=Math.min(c,t)}this.hiveTemp=H(a,-5,48);let l=this.clustering;this.clustering=t.temp<Lu.clusterTemp&&!t.canForage(),this.clustering!==l&&this.simDays-(this._clusterLogAt??-9)>2.5&&(this._clusterLogAt=this.simDays,this.clustering?this.log(`气温跌破 8 °C，蜂群在子脾中央抱成蜂球，靠震颤维持核心温度`,`hl`):this.log(`气温回升，蜂团散开，工蜂重新爬满巢脾`)),this.clusterRadius=H(6+Math.sqrt(n)*.62,8,26)}updatePheromones(e){let t=this.queen&&this.queen.alive;if(t&&!this.queen.virgin){let t=H(1-(this.adultCount||0)/(Vu.popThreshold*1.15),.25,1),n=H(1-(this.queen.age-700)/900,.35,1);this.qmp=Yu(this.qmp,t*n,.9,e),this.queenless=0}else this.qmp=Yu(this.qmp,t?.3:.02,1.6,e),t?this.queenless=0:this.queenless+=e/24;if(this.broodPheromone=H(this.broodCounts.larva/220,0,1),this.pollenDemand=H(this.broodPheromone*1.4-this.pollen/26,0,1),!t&&this.comb.queenCells.length===0&&this.queenless>.15){let e=G.int(2,4);for(let t=0;t<e;t++)this.comb.addQueenCell(`emergency`);this.log(`蜂群察觉失王，改造 ${e} 个急造王台 —— 把 3 日龄以内的工蜂幼虫改喂蜂王浆`,`big`)}}startQueenCell(){this.comb.queenCells.length>=12||(this.comb.addQueenCell(`swarm`),this.queenCellNeed=Math.max(0,this.queenCellNeed-1))}updateQueenCells(e){let t=this.comb;for(let n=t.queenCells.length-1;n>=0;n--){let r=t.queenCells[n];r.age+=e/24,r.progress=H(r.age/3.5,0,1),!r.capped&&r.age>5.5&&(r.capped=!0,this.log(`王台封盖 —— 距离新蜂王出房还有约 8 天`,`hl`)),r.age>Nu.queen.capped&&(t.removeQueenCell(r),this.hatchVirginQueen(r))}t.updateQueenCells()}hatchVirginQueen(e){this.queen&&this.queen.alive&&!this.queen.virgin&&(this.log(`新蜂王出房，而老王仍在巢中 —— 蜂群进入"交替"状态`,`hl`),G.chance(.6)&&this.queen.die(this.ctx,`被工蜂围成蜂球处决，让位给新王`));let t=new Xp(this,ju.QUEEN,0,{task:`queen`,virgin:!0,lifespan:G.range(700,1400)});t.virgin=!0,t.pos.set(e.x,e.y,e.z),t.faceDir=e.face,t.setState($.EMERGE),this.bees.push(t),this.queen=t,this.log(`一只处女王咬开王台盖出房`,`big`)}resolveQueenRivalry(){let e=this.bees.filter(e=>e.caste===ju.QUEEN&&!e.dead);if(e.length<2){e.length===1&&(this.queen=e[0]);return}e.sort((e,t)=>!!t.mated-+!!e.mated||t.age-e.age);let t=e[0];for(let t=1;t<e.length;t++)e[t].die(this.ctx,null);this.queen=t,this.log(`两只蜂王相遇，以螫针决斗 —— 一巢不容二王，败者当场毙命`,`bad`)}virginTearsQueenCells(e){let t=[...this.comb.queenCells],n=0;for(let e of t)G.chance(.85)&&(this.comb.removeQueenCell(e),n++);n>0&&this.log(`处女王撕毁了 ${n} 个王台，除掉尚未出房的姐妹 —— 蜂群里只容得下一只蜂王`,`bad`)}canLay(){let e=this.queen;return!(!e||!e.alive||e.virgin||e.layStartAt&&this.simDays<e.layStartAt||this.clustering||this.honey<1.2||this.hiveTemp<31)}computeLayRate(){if(!this.canLay())return this.layRate=0,0;let e=Ku(this.env.dayOfYear).id,t=e===`spring`?1:e===`summer`?.88:e===`autumn`?.32:.04,n=H(Math.min(this.honey/12,this.pollen/4),.08,1),r=this.nursePotential/Lu.nursePerLarva,i=H((r-this.broodCounts.larva)/Math.max(8,r*.45),.05,1),a=H((this.emptyCells??200)/150,.06,1),o=this.env.isDay?1:.6;return this.layRate=Lu.maxLayPerDay*t*n*i*Math.min(1,a)*o*this.qmpLayFactor(),this.layRate}qmpLayFactor(){return H(.4+this.qmp*.8,.2,1.2)}autoLay(e){let t=0;for(let n=0;n<e;n++){let e=this.wantDroneBrood(),n=this.comb.findCell(`lay`,-1,{drone:e,maxScan:600});if(n<0)break;this.layEgg(n,e),t++}return t}wantDroneBrood(){let e=Ku(this.env.dayOfYear).id;return e===`autumn`||e===`winter`?!1:this.countCaste(ju.DRONE)<this.countCaste(ju.WORKER)*.09&&this.honey>8&&G.chance(.25)}layEgg(e,t){let n=this.comb;n.content[e]===Z.EMPTY&&(n.content[e]=Z.EGG,n.broodT[e]=0,n.broodCaste[e]=t?zp.DRONE:zp.WORKER,n.dirty=!0,this.broodList.push(e),this.stats.eggs=(this.stats.eggs||0)+1)}updateForagingIncome(e){let t=0;for(let e of this.bees)!e.dead&&Zp.has(e.state)&&t++;if(this.foragingNow=t,!this.env.canForage()){this.nectarRate=0;return}let n=0,r=0,i=0;for(let t of this.bees){if(t.dead||t.caste!==ju.WORKER||t.task!==`forage`&&t.task!==`scout`)continue;let a=t.knownPatch,o=a&&a.blooming>.05?this.flora.profitability(a):.18;if(o<=.01)continue;i++;let s=.35+1.9*H(o,0,1);t.wantsPollen?r+=.14/7*s*e:n+=.48/7*s*e}this.foragingForce=i,this.nectarRate=e>0?n*24/e:0,n>0&&this.depositNectar(n*Lu.nectarToHoney),r>0&&this.depositPollen(r)}depositNectar(e){let t=this.comb,n=t.byHoney,r=e;for(let e=0;e<n.length&&r>1e-5;e++){let i=n[e];if(t.built[i]<.95)continue;let a=t.content[i];if(a!==Z.EMPTY&&a!==Z.NECTAR)continue;let o=Lu.honeyPerCell-t.amount[i];if(o<=1e-5)continue;let s=Math.min(o,r);t.content[i]=Z.NECTAR,t.amount[i]+=s,r-=s}let i=e-r;return this.honey+=i,this.stats.nectarIn=(this.stats.nectarIn||0)+i,this.todayIn=(this.todayIn||0)+i,i>0&&(t.dirty=!0),i}depositPollen(e){let t=this.comb,n=t.byNest,r=e;for(let e=0;e<n.length&&r>1e-5;e++){let i=n[e];if(t.built[i]<.95)continue;let a=t.content[i];if(a!==Z.EMPTY&&a!==Z.POLLEN||a===Z.EMPTY&&(t.nestDist[i]<7||t.nestDist[i]>30))continue;let o=Lu.pollenPerCell-t.amount[i];if(o<=1e-5)continue;let s=Math.min(o,r);t.content[i]=Z.POLLEN,t.amount[i]+=s,r-=s}let i=e-r;return this.pollen+=i,i>0&&(t.dirty=!0),i}findHungryLarva(){if(this.larvaList.length===0)return-1;for(let e=0;e<8;e++){let e=this.larvaList[Math.floor(G.next()*this.larvaList.length)];if(this.comb.content[e]===Z.LARVA)return e}return-1}feedLarva(e,t){if(this.comb.content[e]!==Z.LARVA)return;let n=this.comb.broodT[e]<6;this.consumeHoney(.004),this.consumePollen(n?.0016:9e-4),this.stats.fed=(this.stats.fed||0)+1}findReceiver(e,t){let n=null,r=34;for(let i of this.bees){if(i.dead||i===t||i.task!==`receive`||i.state!==$.IDLE||i.nectarLoad>Lu.honeyStomach*.6)continue;let a=i.pos.distanceTo(e);a<r&&(r=a,n=i)}return n}registerDancer(e){this.dancers.add(e)}unregisterDancer(e){this.dancers.delete(e)}findDancer(e){let t=null,n=zu.followRadius;for(let r of this.dancers){if(r.state!==$.DANCE)continue;let i=r.pos.distanceTo(e);i<n&&(n=i,t=r)}return t}discoverPatch(e,t){if(!this.knownPatches.has(e)){this.knownPatches.add(e),e.known=!0;let t=this.compass(e.center.x,e.center.z);this.log(`侦察蜂在${t}方约 ${(e.dist/250).toFixed(0)} m 处发现${e.cn}花丛`,`big`)}}compass(e,t){let n=this.env.azimuthOf(e,t)*180/Math.PI;return[`正北`,`东北`,`正东`,`东南`,`正南`,`西南`,`正西`,`西北`][Math.round(n/45)%8]}findCorpseInHive(){for(let e of this.bees)if(e.dead&&!e.carriedBy&&!e.removed&&this.hive.inside(e.pos))return e;return null}assignTasks(e){let t={};for(let e of Pu)t[e.task]=0;t.scout=0,t.idle=0;let n=[];for(let e of this.bees)e.dead||e.caste!==ju.WORKER||e._leaving||(n.push(e),t[e.task]=(t[e.task]||0)+1);let r=n.length||1,i=0;for(let e of n)e.age>=2.5&&e.age<=13&&i++;this.nursePotential=i;let a=this.broodCounts.larva,o=Math.ceil(a/Lu.nursePerLarva),s=this.needFanning,c=Math.max(2,Math.round(r*.03+this.alarm*12)),l=Math.min(30,Math.round(this.dirtyCells()*.35)),u=this.flora.totalBlooming(),d=H(1-this.honey/120,0,1),f=this.env.canForage()?Math.round(r*H(.22+d*.36+u*.09,.1,.62)):0,p={nurse:o,fan:s,guard:c,clean:l,forage:f,receive:Math.round(H(f*.32+this.trembleSignal*r*.08,2,r*.22)),build:this.wantComb()?Math.round(r*.06):1,undertake:2,attend:Math.max(4,Math.round(r*.025)),scout:Math.max(1,Math.round(r*.035))};for(let e of n){if(e.outside||e.state===$.DANCE||e.state===$.FOLLOW||e.state===$.UNLOAD||e.state===$.RECEIVE||e.state===$.CARRY)continue;let n=e.age+(e.taskBias||0),r=Pu.filter(e=>n>=e.from-2&&n<e.to+3).map(e=>e.task);if(r.length===0){e.task=n<3?`clean`:`forage`;continue}let i=r[0],a=-1/0;for(let e of r){let r=p[e]??0,o=t[e]??0,s=Pu.find(t=>t.task===e),c=(s.from+Math.min(s.to,42))/2,l=1-H(Math.abs(n-c)/16,0,.85),u=(r-o)/Math.max(1,r)*1.6+l+G.range(-.18,.18);u>a&&(a=u,i=e)}i===`forage`&&t.scout<p.scout&&G.chance(.12)&&(i=`scout`),e.task!==i&&(t[e.task]=Math.max(0,(t[e.task]||0)-1),t[i]=(t[i]||0)+1,e.task=i)}this.taskCounts=t,this.taskNeed=p}dirtyCells(){let e=0,t=this.comb,n=this._dirtyScan||0;for(let r=0;r<1500;r++){let i=(n+r)%t.total;t.content[i]===Z.DIRTY&&e++}return this._dirtyScan=(n+1500)%t.total,e*(t.total/1500)}wantComb(){return(this.crowding??0)>.6&&this.honey>10&&this.env.temp>16&&this.flora.totalBlooming()>.3}updateSwarm(e){let t=this.countCaste(ju.WORKER);if(this.swarmState===`none`){let e=t>Vu.popThreshold,n=(this.crowding??0)>Vu.crowdingThreshold,r=Ku(this.env.dayOfYear).id;e&&n&&(r===`spring`||r===`summer`)&&this.qmp<.62&&this.queen&&!this.queen.virgin&&(this.swarmState=`preparing`,this.queenCellNeed=G.int(6,11),this.swarmTimer=0,this.log(`蜂群过于拥挤，工蜂在巢脾下缘垒起分蜂王台 —— 分蜂的倒计时开始了`,`big`))}else if(this.swarmState===`preparing`)this.swarmTimer+=e/24,this.queenCellNeed>0&&G.chance(e*.9)&&this.startQueenCell(),this.comb.queenCells.filter(e=>e.capped).length>=1&&this.env.isDay&&this.env.temp>18&&this.env.rain<.2&&this.env.hour>10&&this.env.hour<15.5&&this.doSwarm(),this.comb.queenCells.length===0&&this.swarmTimer>3&&(this.swarmState=`none`);else if(this.swarmState===`clustered`&&(this.swarmTimer+=e/24,this.swarmReal=this.swarmReal||0,this.swarmTimer>.12&&this.swarmReal>45)){this.swarmReal=0,this.swarmState=`none`;for(let e of this.swarmBees||[])e.removed=!0;this.swarmBees=null,this.log(`分蜂团随侦察蜂飞向新居 —— 一个新的蜂群就此诞生`,`big`)}}doSwarm(){let e=this.bees.filter(e=>e.caste===ju.WORKER&&!e.dead),t=Math.floor(e.length*Vu.leaveFraction),n=[];for(let r=0;r<t;r++){let t=e[Math.floor(G.next()*e.length)];!t||t._leaving||(t._leaving=!0,n.push(t))}this.queen&&=(this.queen._leaving=!0,n.push(this.queen),null);for(let e of n)e.cell>=0&&(this.comb.reserved[e.cell]=-1,e.cell=-1),e.setState($.SWARM),e.removed=!1,e.swarming=!0;this.swarmBees=n,this.swarmState=`clustered`,this.swarmTimer=0,this.stats.swarms++,this.log(`分蜂！老蜂王带着约 ${n.length} 只工蜂涌出巢门，在附近结成蜂团`,`big`);let r=this.swarmAnchor||new F(320,210,300),i=n.length,a=5+Math.sqrt(i)*1.12;n.forEach((e,t)=>{let n=(t+.5)/i,o=t*2.39996,s=a*.4*Math.sin(n**.7*Math.PI*.93+.12)**.85*(t%3==0?.62:G.range(.9,1.05));e._swarmPt=new F(r.x+Math.cos(o)*s,r.y-1-n*a,r.z+Math.sin(o)*s),e._swarmN=new F(Math.cos(o),n>.8?-(n-.8)*4:0,Math.sin(o)).normalize(),e._swarmPhase=void 0,e._swirl=void 0}),this.swarmTimer=0}updateWildDrones(e,t){let n=this.env,r=n.hour>=Bu.flightWindow[0]&&n.hour<=Bu.flightWindow[1]&&n.temp>=Bu.minTemp&&n.rain<.3,i=r?Bu.foreignDrones:0;if(this.wildDrones.length<i&&G.chance(e*3)){let e=new Xp(this,ju.DRONE,20,{task:`drone`,lifespan:40});e.foreign=!0;let t=G.next()*V,n=G.range(.2,1)*ku.dcaRadius;e.pos.set(ku.dcaCenter[0]+Math.cos(t)*n,ku.dcaCenter[1]+G.range(-70,70),ku.dcaCenter[2]+Math.sin(t)*n),e.setState($.DCA),this.wildDrones.push(e)}for(let n=this.wildDrones.length-1;n>=0;n--){let i=this.wildDrones[n];i.update(e,t),!r&&G.chance(e*1.2)&&(i.removed=!0),(i.removed||i.dead&&i.deadT>25)&&this.wildDrones.splice(n,1)}}spawnThreat(){this.threat&&this.threat.alive||(this.threat={alive:!0,hp:16,pos:new F(600,260,520),vel:new F,mesh:null,kills:0},this.alarm=1,this.log(`一只胡蜂逼近巢门！守卫蜂释放报警信息素（乙酸异戊酯），全群戒备`,`bad`))}updateThreat(e){let t=this.threat;if(!t.alive)return;let n=this.hive.entrancePos.clone().add(new F(Math.sin(performance.now()*8e-4)*26,14,30)).clone().sub(t.pos),r=n.length();if(n.normalize().multiplyScalar(120),t.vel.lerp(n,H(e*2,0,1)),t.pos.addScaledVector(t.vel,e),r<60&&G.chance(e*.25)){let e=this.bees.find(e=>!e.dead&&!e.piloted&&e.outside&&e.pos.distanceTo(t.pos)<70);e&&(e.die(this.ctx,`被胡蜂捕杀`),t.kills++)}t.hp<=0&&(t.alive=!1,this.log(`胡蜂被 ${Math.round(this.ballHeat)} 只工蜂围成蜂球"热杀"—— 蜂球核心可达 46 °C，超过胡蜂的致死温度`,`big`),this.ballHeat=0,this.threat=null)}countCaste(e){let t=0;for(let n of this.bees)n.caste===e&&!n.dead&&t++;return t}get population(){return this.bees.filter(e=>!e.dead).length}harvestHoney(){let e=this.comb,t=0;for(let n=0;n<e.total;n++)e.content[n]===Z.HONEY&&e.nestDist[n]>20&&(t+=e.amount[n],e.content[n]=Z.EMPTY,e.amount[n]=0);return e.dirty=!0,this.honey=Math.max(0,this.honey-t),this.log(`取蜜 ${t.toFixed(1)} g —— 养蜂人只取外围的封盖成熟蜜，育儿圈周围的口粮必须留给蜂群`,`hl`),t}},$p=`
uniform highp sampler2D uBones; attribute float aBone; attribute vec4 iA,iB,iC,iP; varying vec4 vC,vP;
void rowsOf(float b,vec4 a,out vec4 r0,out vec4 r1,out vec4 r2){ int x=int(b+.5)*3; int y0=int(a.x+.5),y1=int(a.y+.5);
  r0=mix(texelFetch(uBones,ivec2(x,y0),0),texelFetch(uBones,ivec2(x,y1),0),a.z);
  r1=mix(texelFetch(uBones,ivec2(x+1,y0),0),texelFetch(uBones,ivec2(x+1,y1),0),a.z);
  r2=mix(texelFetch(uBones,ivec2(x+2,y0),0),texelFetch(uBones,ivec2(x+2,y1),0),a.z); }
void bone(float b,out vec4 r0,out vec4 r1,out vec4 r2){ rowsOf(b,iA,r0,r1,r2); if(iA.w>.001){ vec4 s0,s1,s2; rowsOf(b,vec4(iB.xyz,0.),s0,s1,s2); r0=mix(r0,s0,iA.w); r1=mix(r1,s1,iA.w); r2=mix(r2,s2,iA.w); } }
`,em=`vec4 b0,b1,b2; bone(aBone,b0,b1,b2); pP=vec3(dot(b0,vec4(pP,1.)),dot(b1,vec4(pP,1.)),dot(b2,vec4(pP,1.)));
  objectNormal=normalize(vec3(dot(b0.xyz,objectNormal),dot(b1.xyz,objectNormal),dot(b2.xyz,objectNormal)));`,tm=[{q:1,hairs:1,hairW:1,ghosts:9,cap:8,px:235},{q:.7,hairs:.36,hairW:1.75,ghosts:9,cap:34,px:92},{q:.46,hairs:.15,hairW:3,ghosts:6,cap:420,px:30},{q:.2,hairs:0,hairW:0,ghosts:3,cap:900,px:0}],nm={worker:1,drone:.3,queen:.05,hornet:.005},rm=new F,im=new F,am=new F,om=new I,sm=new L;new Rt;var cm=class{constructor(e,t){this.scene=e,this.quality=t,this.pools={},this.all=[],this.wingTex=Cp(),this.uShutter={value:1},this.uFlap={value:0};for(let n of[`worker`,`drone`,`queen`,`hornet`]){let r={value:op(n)},i=this._materials(r);this.pools[n]=tm.map((r,a)=>{let o=Math.max(4,Math.ceil(r.cap*nm[n]*(a<2?t.beeHi:1))),s=r.q,c=r.hairs*(a<2?t.fur:1),l=vp(n,s,c,r.hairW*(a<2?1/Math.sqrt(t.fur):1)),u=Sp(n,r.ghosts,[26,18,11,6][a],[9,6,4,2][a]),d={};for(let e of[`iA`,`iB`,`iC`,`iP`])d[e]=new ui(new Float32Array(o*4),4),d[e].setUsage(Qe);let f=new vi(l.body,i.body,o);f.instanceMatrix.setUsage(Qe),f.customDepthMaterial=i.body.userData.depth,f.castShadow=!0,f.receiveShadow=!0;let p=new vi(u,i.wing[a],o);p.instanceMatrix=f.instanceMatrix,p.renderOrder=5;let m=[f,p];if(l.hair){let e=new vi(l.hair,i.hair,o);e.instanceMatrix=f.instanceMatrix,e.receiveShadow=!0,a===0&&(e.castShadow=!0,e.customDepthMaterial=i.hair.userData.depth),m.push(e)}if(a<3){let e=new vi(u,i.wingDepth,o);e.instanceMatrix=f.instanceMatrix,e.renderOrder=6,m.push(e)}for(let t of m){for(let e in d)t.geometry.setAttribute(e,d[e]);t.frustumCulled=!1,t.count=0,e.add(t)}return{meshes:m,at:d,cap:o,count:0,matrix:f.instanceMatrix,px:r.px}})}this.visible=[]}_materials(e){let t={uBones:e,uShutter:this.uShutter,uWingTex:{value:this.wingTex}},n=new Na({vertexColors:!0,roughness:.5,metalness:0,envMapIntensity:1});fd(n,{uniforms:t,vPars:$p+`attribute vec4 aMat; varying vec4 vM; varying vec2 vU;`,vMain:`
        vM=aMat; vU=uv; vC=iC; vP=iP;
        if(aMat.y>1.5&&aMat.y<2.5){ vec3 c=vec3(0.,.060,.30); pP=c+(pP-c)*iC.y; if(iC.y<.05) pP=c; }
        ${em}`,fPars:`varying vec4 vM,vC,vP; varying vec2 vU; uniform float uTime;`,fColor:`
        float tp=vM.y; float fine=vnf(vL*95.); float mid=vnf(vL*26.);
        if(tp<.5){ diffuseColor.rgb*=.78+.34*mid; diffuseColor.rgb=mix(diffuseColor.rgb,vP.rgb,vP.a*.35*smoothstep(.55,.8,fine)); diffuseColor.rgb*=1.-vC.x*.35; }
        else if(tp<1.5){ vec3 hx=hexGrid(vU*vec2(74.,46.)); float fa=clamp(1.-fwidth(vU.x*74.)*1.6,0.,1.); float dome=smoothstep(.0,.42,hx.z); diffuseColor.rgb*=mix(1.,.45+.9*dome,fa); }
        else if(tp<2.5){ diffuseColor.rgb=vP.rgb*(.62+.55*vnf(vL*70.))*(.8+.35*mid); }`,fRough:`roughnessFactor=vM.x; if(tp<.5) roughnessFactor=clamp(roughnessFactor+(mid-.5)*.18-vC.x*.10,.1,1.);`,fNormal:`
        { float lod=clamp(1.2-length(fwidth(vL))*42.,0.,1.);
        if(tp<.5) normal=bumpN(normal,-vViewPosition,(fine*.0022+vnf(vL*200.)*.0011)*vM.z*lod,1.);
        else if(tp<1.5){ vec3 hx=hexGrid(vU*vec2(74.,46.)); float fa=clamp(1.-fwidth(vU.x*74.)*1.6,0.,1.); normal=bumpN(normal,-vViewPosition,smoothstep(0.,.5,hx.z)*.0034*fa,1.); }
        else if(tp<2.5) normal=bumpN(normal,-vViewPosition,(vnf(vL*70.)*.010+vnf(vL*150.)*.004)*lod,1.); }`,fLight:`
        if(tp>.5&&tp<1.5){ float nv=saturate(dot(normal,geometryViewDir)); vec3 ir=.5+.5*cos(6.283*(nv*1.3+vL.y*2.2+vec3(.0,.28,.55))); reflectedLight.indirectSpecular*=.55+1.1*ir; reflectedLight.indirectSpecular+=vec3(.10,.035,.012)*pow(1.-nv,2.)*.35; }
        if(tp<.5){ float amb=max(0.,diffuseColor.r-diffuseColor.b*2.2); 
          #if NUM_DIR_LIGHTS > 0
          float bk=max(dot(-normal,directLight.direction),0.)*.5+pow(max(dot(-geometryViewDir,directLight.direction),0.),4.); reflectedLight.directDiffuse+=directLight.color*diffuseColor.rgb*amb*bk*1.1;
          #endif
        }`});let r=new Na({vertexColors:!0,roughness:.62,side:2,envMapIntensity:.9});fd(r,{uniforms:t,vPars:$p+`attribute vec3 aDir; attribute vec4 aS; varying float vT; vec3 hD;`,vMain:`
        vC=iC; vP=iP; vT=aS.x;
        vec4 b0,b1,b2; bone(aBone,b0,b1,b2);
        vec3 root=vec3(dot(b0,vec4(pP,1.)),dot(b1,vec4(pP,1.)),dot(b2,vec4(pP,1.)));
        vec3 nn=normalize(vec3(dot(b0.xyz,objectNormal),dot(b1.xyz,objectNormal),dot(b2.xyz,objectNormal)));
        hD=normalize(vec3(dot(b0.xyz,aDir),dot(b1.xyz,aDir),dot(b2.xyz,aDir)));
        /* 老蜂的毛会磨秃：按每根毛的种子依次脱落 */
        float keep=step(iC.x*.72,aS.w+.12); float L=aS.z*(1.-iC.x*.25)*keep;
        pP=root+hD*L*aS.x+vec3(0.,-.10,0.)*L*aS.x*aS.x+nn*.10*L*aS.x*(1.-aS.x);
        objectNormal=normalize(nn*.8+hD*.45);`,vWorld:`{ vec3 wd=normalize(mat3(instanceMatrix)*hD); vec3 vd=cameraPosition-pW; float dist=length(vd); vec3 sd=normalize(cross(wd,vd/dist)+1e-5);
        float wpx=dist*uPx; float w=aS.y*(1.-aS.x*.7); float aw=abs(w); w=sign(w)*max(aw,min(wpx*.55,aw*3.5)); pW+=sd*w; }`,fPars:`varying vec4 vC,vP; varying float vT;`,fColor:`diffuseColor.rgb*=mix(1.,.62,vC.x); diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.92,1.02)+.05,step(vC.x,.08)*.5);
        diffuseColor.rgb=mix(diffuseColor.rgb,vP.rgb*1.05,vP.a*smoothstep(.35,1.,vT)*.75); diffuseColor.rgb*=.50+.95*vT;`,fLight:pd(1.9)}),r.userData.depth.side=2;for(let e of[r,r.userData.depth]){let t=e.onBeforeCompile;e.onBeforeCompile=e=>{t(e),e.uniforms.uPx=this.uPx||={value:.001},e.vertexShader=`uniform float uPx;
`+e.vertexShader}}let i=`
      vC=iC; vP=iP; vU=uv; float flap=iB.w; vGA=1.;
      if(flap>.02){ float ph=6.2831853*(aW.y*uShutter+fract(iC.z*7.13)+uTime*uShutF); float A=cos(ph)*.98*flap+.10, tw=sin(ph)*.72*flap;
        if(aW.z>.5){ A*=.94; }
        float ct=cos(tw),st=sin(tw); pP=vec3(pP.x,pP.y*ct-pP.z*st,pP.y*st+pP.z*ct);
        A*=aW.x; float ca=cos(A),sa=sin(A); pP=vec3(pP.x*ca-pP.y*sa,pP.x*sa+pP.y*ca,pP.z); objectNormal=vec3(-sa*aW.x*aW.x,ca,0.);
        vGA=mix(1.,GHOST_A,uShutter*min(1.,flap*2.)); }
      else if(aW.y>.001){ pP=vec3(0.); }
      ${em}`,a=e=>{let n=new Na({transparent:!0,side:2,depthWrite:!1,roughness:.22,metalness:0,envMapIntensity:1.2,forceSinglePass:!0});return n.defines={...n.defines,GHOST_A:(2.6/tm[e].ghosts).toFixed(3)},fd(n,{uniforms:{...t,uShutF:this.uFlap},depth:!1,vPars:$p+`attribute vec4 aW; varying vec2 vU; varying float vGA; uniform float uShutter,uTime,uShutF;`,vMain:i,fPars:`varying vec4 vC,vP; varying vec2 vU; varying float vGA; uniform sampler2D uWingTex;`,fColor:`vec4 wt=texture2D(uWingTex,vU); float vein=smoothstep(.30,.75,wt.r); float torn=vC.x*smoothstep(.72,1.,vU.x+(wt.b-.5)*.5); if(torn>.62) discard;
          diffuseColor.rgb=mix(vec3(.52,.50,.44),vec3(.15,.075,.028),vein); diffuseColor.a=mix(.075+wt.r*.10,.93,vein);`,fRough:`roughnessFactor=mix(.24,.5,vein);`,fLight:`{ float nv=abs(dot(normal,geometryViewDir)); float th=(wt.g*1.7+.55)*(.55+.45*nv); vec3 film=.5+.5*cos(6.2831853*(th*vec3(1.,1.24,1.52)*1.55)); float fr=pow(1.-nv,3.);
          reflectedLight.indirectSpecular*=mix(vec3(1.),film*1.5+.25,1.-vein)*(1.+fr*2.5); reflectedLight.directSpecular*=mix(vec3(.5),film*.5+.12,1.-vein);
          diffuseColor.a=clamp(diffuseColor.a+fr*.30*(1.-vein)+dot(reflectedLight.directSpecular,vec3(.05)),0.,1.); }
          ${pd(`1.3*(.25+vein)`)}`,fEnd:`diffuseColor.a*=vGA;`}),n},o=new Jr({side:2,colorWrite:!1,forceSinglePass:!0});return fd(o,{uniforms:{...t,uShutF:this.uFlap},depth:!1,basic:!0,vPars:`#define GHOST_A 1.
`+$p+`attribute vec4 aW; varying vec2 vU; varying float vGA; uniform float uShutter,uTime,uShutF;`,vMain:i+`if(flap>.02) pP=vec3(0.);`,fPars:`varying vec2 vU; uniform sampler2D uWingTex;`,fColor:`if(texture2D(uWingTex,vU).r<.45) discard;`}),{body:n,hair:r,wing:[0,1,2,3].map(a),wingDepth:o}}_anim(e,t){let n=e._an;n||=e._an={clip:`idle`,prev:`idle`,t:Math.random(),pt:0,mix:1,px:e.pos.x,py:e.pos.y,pz:e.pos.z,flap:0,seed:Math.random(),speed:0,groomT:Math.random()*14};let r=e.pos.x-n.px,i=e.pos.y-n.py,a=e.pos.z-n.pz;n.px=e.pos.x,n.py=e.pos.y,n.pz=e.pos.z;let o=Math.sqrt(r*r+i*i+a*a);o>8&&(o=0);let s=t>0?o/t:0;n.speed+=(s-n.speed)*Math.min(1,t*10);let c=`idle`,l=0,u=e.animState||e.state;e.dead?c=`dead`:u===`fan`&&e.flying?(c=`fan`,l=1):u===`fight`&&e.flying&&e.colony?.threat&&e.pos.distanceToSquared(e.colony.threat.pos)<60?(c=`sting`,l=1):e.flying?(c=`fly`,l=1):u===`feed`?c=`feed`:u===`swarm`||u===`cluster`?c=`idle`:u===`work`?c=e.caste===`queen`?`lay`:`work`:u===`dance`||u===`tremble`?c=`dance`:n.speed>.55?c=`walk`:u===`guard`?c=`guard`:u===`unload`||u===`receive`?c=`troph`:(n.groomT-=t,n.groomT<0&&(n.groomT=9+Math.random()*16),n.groomT<3.2&&(c=`groom`)),c!==n.clip&&n.mix>=.6&&(n.prev=n.clip,n.pt=n.t,n.clip=c,n.mix=0,(c===`lay`||c===`sting`)&&(n.t=0)),n.mix=Math.min(1,n.mix+t*7);let d=(n,r)=>(n===`walk`?r+o*.98/(Wf*zf[e.caste].scale*e.renderScale):n===`dance`?r+t*13:r+t/Gf[n].dur)%1;return n.t=d(n.clip,n.t),n.pt=d(n.prev,n.pt),n.flap+=(l-n.flap)*Math.min(1,t*9),n.flap<.02&&!l&&(n.flap=0),n}begin(e,t,n){for(let e in this.pools)for(let t of this.pools[e])t.count=0;this.visible.length=0,this.dt=t,this.cam=e,this.pxk=1080/n,this.k=n/(2*Math.tan(e.fov*Math.PI/360)),(this.uPx||={value:0}).value=1/this.k,e.getWorldPosition(this._cp||=new F),e.getWorldDirection(this._cd||=new F)}push(e){if(e.hidden)return;let t=this._anim(e,this.dt),n=this.pools[e.caste],r=e.renderScale*zf[e.caste].scale;rm.subVectors(e.pos,this._cp);let i=rm.length(),a=rm.dot(this._cd);if(i>60&&a<-40)return;let o=3.3*r*this.k/Math.max(.5,i)*this.pxk,s=0;for(;s<3&&o<=n[s].px;)s++;for(;s<3&&n[s].count>=n[s].cap;)s++;let c=n[s];if(c.count>=c.cap)return;let l=c.count++,u=l*4;am.setScalar(r),om.compose(e.pos,e.quat,am),om.toArray(c.matrix.array,l*16);let d=(e,t,n,r)=>{let i=Gf[e],a=t*i.n,o=Math.floor(a)%i.n;n[r]=i.row+o,n[r+1]=i.row+(o+1)%i.n,n[r+2]=a-Math.floor(a)},f=c.at.iA.array,p=c.at.iB.array,m=c.at.iC.array,h=c.at.iP.array;d(t.clip,t.t,f,u);let g=t.mix*t.mix*(3-2*t.mix);f[u+3]=1-g,d(t.prev,t.pt,p,u),p[u+3]=t.flap,m[u]=H(e.wear,0,1),m[u+1]=e.pollenLoad>6e-4?.35+.75*Math.min(1,e.pollenLoad/.018):0,m[u+2]=t.seed,m[u+3]=0,sm.set(e.pollenColor||15251514),t.dust=H((t.dust||0)+((e.animState||e.state)===`feed`?this.dt*.35:-this.dt*.012),0,.85),h[u]=sm.r,h[u+1]=sm.g,h[u+2]=sm.b,h[u+3]=t.dust}end(){for(let e in this.pools)for(let t of this.pools[e]){for(let e of t.meshes)e.count=t.count,e.visible=t.count>0;if(t.count){t.matrix.clearUpdateRanges(),t.matrix.addUpdateRange(0,t.count*16),t.matrix.needsUpdate=!0;for(let e in t.at)t.at[e].clearUpdateRanges(),t.at[e].addUpdateRange(0,t.count*4),t.at[e].needsUpdate=!0}}}pick(e,t){let n=null,r=1/0,i=e.ray.origin,a=e.ray.direction;for(let e of t){if(e.removed||e.hidden)continue;rm.subVectors(e.pos,i);let t=rm.dot(a);if(t<.2)continue;let o=im.copy(i).addScaledVector(a,t).distanceTo(e.pos);o<1.5*e.renderScale+14*t/this.k&&t+o*4<r&&(r=t+o*4,n=e)}return n}},lm=160,um=class{constructor(e){this.app=e,this.trailOn=!1,this.pheroOn=!1,this.pts=[];let t=new Lr;t.setAttribute(`position`,new Cr(new Float32Array(960),3)),t.setAttribute(`aA`,new Cr(new Float32Array(320),1));let n=[];for(let e=0;e<159;e++){let t=e*2;n.push(t,t+1,t+3,t,t+3,t+2)}t.setIndex(n),this.trail=new oi(t,new ja({transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute float aA; varying float vA; void main(){ vA=aA; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`,fragmentShader:`varying float vA; void main(){ gl_FragColor=vec4(vec3(4.,1.9,.45)*vA,vA); }`})),this.trail.frustumCulled=!1,this.trail.visible=!1,e.scene.add(this.trail);let r=1400,i=new Float32Array(r*4),a=new Float32Array(r);for(let e=0;e<r;e++){for(let t=0;t<4;t++)i[e*4+t]=Math.random();a[e]=e%7<3?0:e%7<6?1:2}let o=new Lr;o.setAttribute(`position`,new Cr(new Float32Array(r*3),3)),o.setAttribute(`aR`,new Cr(i,4)),o.setAttribute(`aK`,new Cr(a,1)),this.u={uTime:K.uTime,uQ:{value:new rn},uB:{value:new rn},uD:{value:new rn},uH:{value:900}},this.phero=new Mi(o,new ja({uniforms:this.u,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec4 aR; attribute float aK; uniform float uTime,uH; uniform vec4 uQ,uB,uD; varying vec4 vC; void main(){ vec4 s=aK<.5?uQ:aK<1.5?uB:uD; float t=fract(uTime*(.05+.05*aR.w)+aR.w*7.); float a=aR.x*6.2831+uTime*.2; float z=aR.y*2.-1.; float q=sqrt(1.-z*z); float R=(aK<.5?24.:aK<1.5?15.:34.)*(aK<1.5?pow(t,.6):t); vec3 p=s.xyz+vec3(cos(a)*q,z,sin(a)*q*.55)*R+vec3(sin(uTime+aR.z*30.),cos(uTime*.8+aR.x*30.),0.)*1.2; if(aK<1.5) p.z=max(p.z,s.z-1.);
        vC=vec4(aK<.5?vec3(1.6,.75,.12):aK<1.5?vec3(.12,.85,.95):vec3(2.2,.16,.06),s.w*sin(t*3.14159)*.30); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); gl_PointSize=clamp(uH*(2.2+2.*aR.z)/gl_Position.w,2.,120.); }`,fragmentShader:`varying vec4 vC; void main(){ float d=length(gl_PointCoord-.5)*2.; if(d>1.) discard; gl_FragColor=vec4(vC.rgb,vC.a*pow(1.-d,2.)); }`})),this.phero.frustumCulled=!1,this.phero.visible=!1,e.scene.add(this.phero)}update(e,t){let n=this.app.camera,r=this.app.colony;if(this.trailOn&&t&&!t.removed){this.bee!==t&&(this.bee=t,this.pts=[]);let e=this.pts[this.pts.length-1];(!e||e.distanceToSquared(t.pos)>.35)&&(this.pts.push(t.pos.clone()),this.pts.length>lm&&this.pts.shift());let r=this.trail.geometry.attributes.position,i=this.trail.geometry.attributes.aA,a=new F,o=new F,s=this.pts.length;for(let e=0;e<s;e++){let t=this.pts[e];a.subVectors(this.pts[Math.min(s-1,e+1)],this.pts[Math.max(0,e-1)]),o.subVectors(n.position,t);let c=Math.max(.1,o.length()*.0011)*(e/s);o.cross(a).normalize().multiplyScalar(c),r.setXYZ(e*2,t.x+o.x,t.y+o.y,t.z+o.z),r.setXYZ(e*2+1,t.x-o.x,t.y-o.y,t.z-o.z);let l=(e/s)**1.6*.8;i.setX(e*2,l),i.setX(e*2+1,l)}r.needsUpdate=i.needsUpdate=!0,this.trail.geometry.setDrawRange(0,Math.max(0,(s-1)*6)),this.trail.visible=s>2}else this.trail.visible=!1,this.pts.length=0;if(this.phero.visible=this.pheroOn,this.pheroOn){let e=r.queen,t=this.app.hive,n=r.clusterCenter;this.u.uH.value=this.app.H,e?this.u.uQ.value.set(e.pos.x,e.pos.y,e.pos.z,r.qmp):this.u.uQ.value.w=0,this.u.uB.value.set(n.x,n.y,n.z+15,Math.min(1,r.broodCounts.larva/140)),this.u.uD.value.set(t.entrancePos.x,t.entrancePos.y+4,t.entrancePos.z+6,r.alarm)}}},dm=(e=0,t=0,n=0)=>new F(e,t,n),fm=dm(),pm=dm(),mm=dm(),hm=dm(0,1,0);new Rt,new I;var gm=e=>document.getElementById(e),_m=class{constructor(e){this.app=e,this.active=!1,this.keys={},this.yaw=0,this.pitch=0,this.zoom=8.5,this.vel=dm(),this.speed=0,this.energy=1,this.stats={trips:0,flowers:0,nectar:0,recruits:0};let t=e.canvas;addEventListener(`keydown`,e=>{if(!(!this.active||e.target.tagName===`INPUT`)){if(e.repeat){e.code===`Space`&&e.preventDefault();return}this.keys[e.code]=!0,this.key(e)}}),addEventListener(`keyup`,e=>{this.keys[e.code]=!1}),addEventListener(`blur`,()=>{this.keys={}}),t.addEventListener(`click`,()=>{this.active&&!document.pointerLockElement&&t.requestPointerLock?.()?.catch?.(()=>{})}),addEventListener(`mousemove`,e=>{this.active&&(document.pointerLockElement!==t&&!(e.buttons&1)||(this.yaw-=e.movementX*.0026,this.pitch=H(this.pitch-e.movementY*.0022,-1.25,1.2),this._look=0))}),t.addEventListener(`wheel`,e=>{this.active&&(this.zoom=H(this.zoom*(1+e.deltaY*.001),5.5,34),e.preventDefault(),e.stopPropagation())},{passive:!1})}enter(e){let{colony:t,hive:n,comb:r}=this.app;if(!e||e.caste!==ju.WORKER||e.dead||e.removed){let n=t.bees.filter(e=>e.caste===ju.WORKER&&!e.dead&&!e._leaving&&(e.task===`forage`||e.task===`scout`));e=n.find(e=>e.state===$.IDLE)||n[0]||t.bees.find(e=>e.caste===ju.WORKER&&!e.dead)}return e?(e.cell>=0&&(r.reserved[e.cell]=-1,e.cell=-1),e.flower&&(e.flower.occupied=null,e.flower=null),e.partner&&(e.partner.partner=null,e.partner=null),e.carrying&&(e.carrying.carriedBy=null,e.carrying=null),t.unregisterDancer(e),e.danceInfo=null,this.bee=e,e.piloted=!0,e.setState($.PILOT),e.nectarLoad=0,e.pollenLoad=0,e.wear=.1,n.inside(e.pos)||e.pos.distanceTo(n.entrancePos)<120?(e.pos.set(n.landingPos.x+3,B.origin[1]+.1,n.landingPos.z+4),this.mode=`perch`,this.surfaceUp=hm.clone(),this.flower=null,this.yaw=Math.PI):(this.mode=`fly`,this.yaw=Math.atan2(-e.vel.x,-e.vel.z)||0),this._lp=null,this.vel.set(0,0,0),this.pitch=-.12,this.energy=1,this.active=!0,this.camPos=this.app.camera.position.clone(),this.patch=e.knownPatch||null,this.blend=0,this.usedFlowers=new Set,this.app.setSpeedUI(1),gm(`pilot`).hidden=!1,document.body.classList.add(`piloting`),this.step=`go`,this.objective(),this.app.canvas.requestPointerLock?.()?.catch?.(()=>{}),this.app.audio.fx(`land`),t.log(`你化身为工蜂 #${e.id}，日龄 ${e.age.toFixed(0)} 天`,`hl`),!0):(this.app.hud.toast(`蜂群里已经没有工蜂了`),!1)}exit(){if(!this.active)return;let e=this.bee;this.active=!1,e.piloted=!1,e.animState=null,this.flower&&(this.flower.occupied=null),this.flower=null,e.setState(this.app.hive.inside(e.pos)?$.IDLE:$.RETURN),e.flying=!this.app.hive.inside(e.pos),this.app.colony.unregisterDancer(e),e.danceInfo=null,document.exitPointerLock?.(),gm(`pilot`).hidden=!0,gm(`dance-game`).hidden=!0,document.body.classList.remove(`piloting`),this.setVision(!1),K.uPusher.value.y=-999,this.app.setSpeedUI(10),this.app.camera.fov=46,this.app.controls.target.copy(e.pos),this.app.follow=e}setVision(e){this.vision=e,gm(`p-vision`).classList.toggle(`on`,e)}key(e){let t=e.code;if((t===`Space`||t.startsWith(`Arrow`))&&e.preventDefault(),t===`KeyV`&&this.setVision(!this.vision),t===`KeyQ`&&this.exit(),this.mode===`dance`){t===`Space`&&this.waggle();return}t===`KeyE`&&this.interact(),this.mode===`perch`&&t===`Space`&&this.takeoff(),this.mode===`fly`&&t===`KeyR`&&this.homeNear&&this.interact()}takeoff(){this.flower&&=(this.flower.occupied=null,null),this.mode=`fly`,this.vel.set(Math.sin(this.yaw)*0,26,0),this.bee.animState=null,this.app.audio.fx(`land`)}interact(){if(this.mode===`perch`)return this.homeNear&&(this.bee.nectarLoad>.004||this.bee.pollenLoad>.001)?this.goHome():this.takeoff();if(this.homeNear){if(this.bee.nectarLoad>.004||this.bee.pollenLoad>.001)return this.goHome();this.land(null);return}this.target?this.land(this.target):this.app.hud.toast(`附近没有可以落脚的花，再飞近一点`)}land(e){this.flower=e,this.mode=`landing`,this.lt=0,e&&(e.occupied=this.bee.id,this.sip=0,this.usedFlowers.has(e)||(this.usedFlowers.add(e),this.stats.flowers++))}goHome(){let{colony:e,hive:t,hud:n}=this.app,r=this.bee,i=r.nectarLoad,a=r.pollenLoad;if(e.depositNectar(i*Lu.nectarToHoney),a>0&&e.depositPollen(a),this.stats.nectar+=i,this.stats.trips++,e.stats.trips++,e.stats.tripsToday++,e.stats.unloads++,e.log(`你带回 ${(i*1e3).toFixed(0)} mg 花蜜、${(a*1e3).toFixed(0)} mg 花粉`,`hl`),n.toast(`卸下 ${(i*1e3).toFixed(0)} mg 花蜜 · ${(a*1e3).toFixed(0)} mg 花粉`),this.app.audio.fx(`hive`),r.nectarLoad=0,r.pollenLoad=0,this.energy=1,this.app.fadeCut(),!this.patch||this.patch.blooming<.05){this.step=`go`,this.mode=`perch`,this.flower=null,r.pos.set(t.landingPos.x,B.origin[1]+.1,t.landingPos.z+4),this.objective();return}r.faceComb=t.combZ.length-1,r.faceDir=1,this.mode=`dance`,this.dAng=G.range(-1.2,1.2),this.runs=0,this.runT=-1,this.score=[],r.pos.set(t.danceFloor.x,t.danceFloor.y,0),r.pos.z=r.faceZ(),this.dOrg=r.pos.clone(),r.danceInfo=new Vp(this.patch,this.app.env,.8),r.danceOrigin=this.dOrg,r.danceInfo.round=!1,gm(`dance-game`).hidden=!1,this.step=`dance`,this.objective(),this.drawDial()}get wantAngle(){return Xu(this.app.env.azimuthOf(this.patch.center.x,this.patch.center.z)-this.app.env.sunAzimuth)}drawDial(){let e=this.app.env,t=180/Math.PI,n=e.sunAzimuth,r=e.azimuthOf(this.patch.center.x,this.patch.center.z);gm(`dg-sun`).setAttribute(`transform`,`rotate(${n*t} 60 60)`),gm(`dg-flower`).setAttribute(`transform`,`rotate(${r*t} 60 60)`),gm(`dg-needle`).setAttribute(`transform`,`rotate(${this.dAng*t} 110 110)`);let i=Xu(r-n)*t;gm(`dg-text`).innerHTML=`${this.patch.cn}在太阳的<b>${Math.abs(i)<4?`正下方`:(i>0?`右`:`左`)+`侧 `+Math.abs(i).toFixed(0)+`°`}</b>，所以摇摆段要偏离正上方同样的角度`;let a=(this._dk||=0,n),o=r,s=+(Math.abs(Xu(o-a))>Math.PI),c=+(Xu(o-a)>0),l=(e,t)=>`${60+Math.sin(e)*t} ${60-Math.cos(e)*t}`;gm(`dg-arc`).setAttribute(`d`,`M ${l(a,22)} A 22 22 0 ${s} ${c} ${l(o,22)}`)}waggle(){if(this.runT>=0||this.runs>=3)return;this.runT=0;let e=Math.abs(Xu(this.dAng-this.wantAngle));this.score.push(Math.max(0,1-e/(32*Ju))),gm(`dg-run`+this.runs).className=e<8*Ju?`great`:e<20*Ju?`ok`:`miss`,this.app.audio.fx(e<20*Ju?`sip`:`bad`),this.app.hud.toast(e<8*Ju?`完美！姐妹们看懂了`:e<20*Ju?`方向大致对了`:`方向偏得有点远`),this.app.danceViz.show({faceDir:1,danceOrigin:this.dOrg,pos:this.dOrg},Object.assign(Object.create(this.bee.danceInfo),{round:!1,combAngle:()=>this.dAng}),this.app.env)}endDance(){let{colony:e,hud:t}=this.app,n=this.score.reduce((e,t)=>e+t,0)/3,r=Math.round(n*14),i=0,a=e.bees.filter(e=>e.caste===ju.WORKER&&!e.dead&&!e.piloted&&!e._leaving&&!e.outside&&e.state===$.IDLE).sort((e,t)=>(t.task===`forage`)-(e.task===`forage`)||t.age-e.age);for(let e of a){if(i>=r)break;e.knownPatch=this.patch,e.orientFlights=3,e.recruitTarget={x:this.patch.center.x,z:this.patch.center.z},e.exitPurpose=`forage`,e.setState($.EXIT),i++}this.stats.recruits+=i,e.stats.recruited+=i,e.stats.dances++,e.discoverPatch(this.patch,this.bee),t.toast(i?`${i} 只姐妹跟着你的舞蹈飞向${this.patch.cn}`:`没有蜜蜂看懂这支舞`),e.log(`你的摇摆舞招募了 ${i} 只采集蜂前往${this.patch.cn}`,`hl`),this.app.audio.fx(`full`);for(let e=0;e<3;e++)gm(`dg-run`+e).className=``;gm(`dance-game`).hidden=!0,this.bee.danceInfo=null,this.app.fadeCut();let o=this.app.hive;this.bee.pos.set(o.landingPos.x,B.origin[1]+.1,o.landingPos.z+4),this.mode=`perch`,this.surfaceUp=hm.clone(),this.flower=null,this.yaw=Math.PI,this.step=`go`,this.usedFlowers.clear(),this.objective()}objective(){let e=this.patch;gm(`p-goal`).textContent={go:e?`飞往${e.cn}花丛，落在花上采蜜`:`飞出去，找到一片盛开的花丛`,fill:`继续访花，把蜜囊装满`,home:`蜜囊已满 —— 顺着蜂巢标记回家`,dance:`转动方向，对准角度，跳三次摇摆舞`}[this.step]}update(e){if(!this.active)return;let{flora:t,hive:n,camera:r,env:i}=this.app,a=this.bee;if(a.dead||a.removed){this.exit();return}let o=this.keys;if(this.blend=Math.min(1,this.blend+e*1.2),a.state=$.PILOT,this.mode===`dance`)return this.updateDance(e);let s=!!o.ArrowLeft-+!!o.ArrowRight;this.yaw+=s*e*1.9,this.pitch=H(this.pitch+(!!o.ArrowUp-+!!o.ArrowDown)*e*1.2,-1.25,1.2);let c=Math.cos(this.pitch),l=fm.set(-Math.sin(this.yaw)*c,Math.sin(this.pitch),-Math.cos(this.yaw)*c).clone(),u=pm.crossVectors(l,hm).normalize().clone();this.target=null;let d=1e9;if(this.mode===`fly`){for(let e of t.patches)if(!(e.blooming<.1)&&!(Math.hypot(e.center.x-a.pos.x,e.center.z-a.pos.z)>e.radius+60))for(let t of e.flowers){if(t.occupied!=null&&t.occupied!==a.id)continue;let e=t.x-a.pos.x,n=t.headY-a.pos.y,r=t.z-a.pos.z,i=Math.hypot(e,n,r);if(i>34)continue;let o=i*(1.7-(e*l.x+n*l.y+r*l.z)/i)-t.nectar*8;o<d&&(d=o,this.target=t)}}if(this.homeNear=a.pos.distanceTo(n.entrancePos)<42,this.mode===`fly`){let t=o.ShiftLeft||o.ShiftRight,n=(t?260:125)*U(.35,1,H(this.energy*4,0,1)),r=mm.set(0,0,0),i=!!o.KeyW-(o.KeyS?.6:0),s=!!o.KeyD-+!!o.KeyA,c=!!o.Space-(o.KeyC||o.ControlLeft?1:0);r.addScaledVector(l,i).addScaledVector(u,s*.8),r.y+=c*.75,r.lengthSq()>1&&r.normalize(),r.multiplyScalar(n);let d=K.uTime.value;r.x+=Math.sin(d*5.1)*2.4,r.y+=Math.sin(d*6.7)*2.8,r.z+=Math.cos(d*4.3)*2.4,this.vel.lerp(r,1-Math.exp(-e*(i||s||c?2.6:3.4))),a.pos.addScaledVector(this.vel,e),this.collide(a.pos),this.speed=this.vel.length(),this.energy=Math.max(0,this.energy-e*(.0022+(t?.012:.0018)*Math.min(1,this.speed/100))),a.distance+=this.speed*e,a.flying=!0,a.vel.copy(this.vel);let f=Math.hypot(this.vel.x,this.vel.z),p=fm.copy(f>16?this.vel:l).setY(0).normalize(),m=H(f/260,0,1);p.y=H(this.vel.y/300,-.35,.35)-m*.3;let h=H(-this.vel.dot(u)/190,-.6,.6),g=pm.copy(hm).addScaledVector(u,-h);a.orient(p,g,e,7)}else if(this.mode===`landing`){this.lt+=e;let r=this.flower;r?(t.headPos(r,fm),this.surfaceUp=r.n.clone()):(fm.set(n.landingPos.x+H(a.pos.x-n.landingPos.x,-14,14),B.origin[1]-.5,n.landingPos.z+3),this.surfaceUp=hm.clone()),fm.addScaledVector(this.surfaceUp,.6);let i=a.pos.distanceTo(fm);a.pos.lerp(fm,1-Math.exp(-e*(4+this.lt*5))),this.speed=i*3,a.flying=i>.8,(i<.25||this.lt>1.6)&&(this.mode=`perch`,this.app.audio.fx(`land`),this.vel.set(0,0,0),this.perchOff=dm());let o=pm.copy(l).addScaledVector(this.surfaceUp,-l.dot(this.surfaceUp));a.orient(o,this.surfaceUp,e,6)}else{a.flying=!1,this.speed=0;let r=this.surfaceUp,i=this.flower,s=pm.copy(l).addScaledVector(r,-l.dot(r)).normalize().clone(),c=!!o.KeyW-+!!o.KeyS,d=!!o.KeyD-+!!o.KeyA,f=c||d,p=s.clone().multiplyScalar(c).addScaledVector(u,d);if(p.addScaledVector(r,-p.dot(r)),f&&p.normalize(),i){t.headPos(i,fm).addScaledVector(r,.6),this.perchOff.addScaledVector(p,e*4);let n=i.patch.spec.headR*.55*i.scale;this.perchOff.length()>n&&this.perchOff.setLength(n),a.pos.copy(fm).add(this.perchOff);let o=t.visit(i,e*.34,e*.3);o.nectar+o.pollen>0&&(a.nectarLoad=Math.min(Lu.honeyStomach,a.nectarLoad+o.nectar*1.6),a.pollenLoad=Math.min(Lu.pollenBasket,a.pollenLoad+o.pollen*1.5),a.pollenColor=qu.pollenColors[i.patch.id%qu.pollenColors.length],this.energy=Math.min(1,this.energy+e*.16),this.sip+=e,this.sip>.9&&(this.sip=0,this.app.audio.fx(`sip`))),this.patch!==i.patch&&(this.patch=i.patch,a.knownPatch=i.patch),this.step===`go`&&(this.step=`fill`,this.objective()),a.nectarLoad>=Lu.honeyStomach*.98&&this.step===`fill`&&(this.step=`home`,this.objective(),this.app.audio.fx(`full`),this.app.hud.toast(`蜜囊装满了！回家吧`)),a.animState=f?`walk`:i.nectar>.02?`feed`:`idle`}else a.pos.addScaledVector(p,e*7),a.pos.x=H(a.pos.x,-30,30),a.pos.z=H(a.pos.z,n.entranceZ+1,n.entranceZ+B.landing-1),a.pos.y=B.origin[1]+.1,a.animState=`idle`;f?a.orient(p,r,e,9):a.orient(s,r,e,1.2)}K.uPusher.value.set(a.pos.x,a.pos.y,a.pos.z,1);let f=this.mode!==`fly`,p=this.zoom*(f?.82:1+H(this.speed/260,0,1)*.25),m=l.clone().multiplyScalar(-p),h=a.pos.clone().add(m).addScaledVector(hm,f?this.flower?3.4:1.6:2.4);h.y=Math.max(h.y,t.ground(h.x,h.z)+2.2),Math.abs(h.x)<42&&h.y>50&&h.y<125&&h.z<19&&h.z>-24&&a.pos.z>15&&(h.z=19),this._lp&&this.camPos.addScaledVector(mm.subVectors(a.pos,this._lp),.72),(this._lp||=dm()).copy(a.pos),this.camPos.lerp(h,1-Math.exp(-e*U(2,f?7:11,this.blend))),r.position.copy(this.camPos);let g=a.pos.clone().addScaledVector(l,f?1:6+this.speed*.03).addScaledVector(hm,f?.2:.9);(!this._aim||this.blend<.05)&&(this._aim=g.clone()),this._aim.lerp(g,1-Math.exp(-e*14)),r.up.set(0,1,0),r.lookAt(this._aim),this.app.controls.target.copy(a.pos),r.fov=Yu(r.fov,f?40:52+H(this.speed/260,0,1)*18,4,e),this.app.apWant=f?.22:.1,this.hud(e)}updateDance(e){let t=this.bee,n=this.keys,r=this.app.camera;t.flying=!1,this.runT<0&&(this.dAng=Xu(this.dAng+((n.KeyD||n.ArrowRight?1:0)-(n.KeyA||n.ArrowLeft?1:0))*e*(n.ShiftLeft?.35:1.1)));let i=Math.sin(this.dAng),a=Math.cos(this.dAng);if(this.runT>=0){this.runT+=e;let n=1.5;if(this.runT<n){let e=this.runT/n,r=Math.sin(this.runT*46)*.22;t.pos.set(this.dOrg.x+i*5*e-a*r,this.dOrg.y+a*5*e+i*r,0),t.animState=`dance`}else if(this.runT<2.5){let e=(this.runT-n)/1*Math.PI,r=this.runs%2?-1:1,o=5/2;t.pos.set(this.dOrg.x+i*(o+o*Math.cos(e))+-a*r*o*Math.sin(e),this.dOrg.y+a*(o+o*Math.cos(e))+i*r*o*Math.sin(e),0),t.animState=`walk`}else if(this.runT=-1,this.runs++,this.runs>=3)return this.endDance()}else t.animState=`idle`;for(let n of this.app.colony.bees){if(n===t||n.dead||n.flying||n.faceComb!==t.faceComb||n.faceDir!==t.faceDir||n.caste===ju.QUEEN)continue;let r=n.pos.x-this.dOrg.x-i*2.5,o=n.pos.y-this.dOrg.y-a*2.5,s=Math.hypot(r,o)||.01;if(s<6.2){let t=(6.2-s)*Math.min(1,e*3)/s;n.pos.x+=r*t,n.pos.y+=o*t}}t.pos.z=t.faceZ(),t.orient(fm.set(i,a,0),pm.set(0,0,1),e,this.runT<0?14:8),this.drawDial();let o=fm.set(this.dOrg.x+1.5,this.dOrg.y-3,this.dOrg.z+27);this.camPos.lerp(o,1-Math.exp(-e*5)),r.position.copy(this.camPos),r.lookAt(this.dOrg.x+1.5,this.dOrg.y+1,this.dOrg.z),r.fov=Yu(r.fov,36,4,e),this.app.apWant=.35,this._aim=t.pos.clone(),this.app.controls.target.copy(this.dOrg),this.hud(e)}collide(e){let t=this.app.flora.ground(e.x,e.z)+1.6;e.y<t&&(e.y=t,this.vel.y<0&&(this.vel.y*=-.2));let n=B.origin,r=n[1]-4,i=n[1]+58,a=18.5;if(Math.abs(e.x)<37&&e.y>r&&e.y<i&&e.z>-23&&e.z<a){let t=[37-Math.abs(e.x),e.y-r,i-e.y,e.z- -23,a-e.z],n=t.indexOf(Math.min(...t));n===0?e.x=Math.sign(e.x)*37:n===1?e.y=r:n===2?e.y=i:e.z=n===3?-23:a,this.vel.multiplyScalar(.6)}Math.abs(e.x)<33&&e.z>17&&e.z<45&&e.y<n[1]+.2&&e.y>n[1]-5&&(e.y=n[1]+.2);let o=Math.hypot(e.x,e.z);o>3600&&(e.x*=3600/o,e.z*=3600/o),e.y=Math.min(e.y,1500)}hud(e){this._h=(this._h||0)+e;let{hive:t,camera:n,env:r}=this.app,i=this.bee;if(this._h>.08){this._h=0,gm(`p-nectar`).style.width=i.nectarLoad/Lu.honeyStomach*100+`%`,gm(`p-pollen`).style.width=i.pollenLoad/Lu.pollenBasket*100+`%`,gm(`p-energy`).style.width=this.energy*100+`%`,gm(`p-energy`).classList.toggle(`low`,this.energy<.2),gm(`p-nectar-v`).textContent=`${(i.nectarLoad*1e3).toFixed(0)} / 50 mg`,gm(`p-pollen-v`).textContent=`${(i.pollenLoad*1e3).toFixed(0)} / 18 mg`,gm(`p-speed`).textContent=(this.speed*.004*3.6*6).toFixed(0),gm(`p-stat`).textContent=`第 ${this.stats.trips+1} 趟 · 访花 ${this.stats.flowers} · 招募 ${this.stats.recruits}`;let e=i.nectarLoad>.004||i.pollenLoad>.001,t=gm(`p-tip`),n=``;this.mode===`fly`?this.homeNear&&e?n=`<kbd>E</kbd> 进巢卸货`:this.target?n=`<kbd>E</kbd> 落在${this.target.patch.cn}上 · 蜜量 ${(this.target.nectar*100).toFixed(0)}%`:this.homeNear&&(n=`<kbd>E</kbd> 降落到起落板`):this.mode===`perch`&&(n=this.flower?this.flower.nectar>.02?`正在吸蜜… · <kbd>空格</kbd> 起飞`:`这朵花已经采空 · <kbd>空格</kbd> 起飞`:e?`<kbd>E</kbd> 进巢卸货`:`<kbd>空格</kbd> 起飞`),t._s!==n&&(t._s=n,t.innerHTML=n,t.classList.toggle(`show`,!!n))}let a=(e,t,r,a)=>{if(!a){e.hidden=!0;return}e.hidden=!1,fm.copy(t).project(n);let o=fm.z>1,s=fm.x,c=fm.y;o&&(s=-s,c=-1);let l=Math.max(Math.abs(s)/.9,Math.abs(c)/.8),u=l>1||o;u&&(s/=Math.max(l,.001),c/=Math.max(l,.001)),e.style.transform=`translate(${(s*.5+.5)*innerWidth}px, ${(-c*.5+.5)*innerHeight}px) translate(-50%,-50%)`,e.classList.toggle(`edge`,u),e.querySelector(`span`).textContent=`${r} ${(t.distanceTo(i.pos)/250).toFixed(1)} m`};a(gm(`m-home`),pm.copy(t.entrancePos).setY(t.entrancePos.y+16),`蜂巢`,this.mode!==`dance`&&i.pos.distanceTo(t.entrancePos)>60);let o=this.patch;a(gm(`m-flower`),o?mm.copy(o.center).setY(o.center.y+(o.spec.id===`apple`?300:o.spec.h+24)):mm,o?.cn||``,!!o&&this.step!==`home`&&this.mode===`fly`&&Math.hypot(o.center.x-i.pos.x,o.center.z-i.pos.z)>o.radius);let s=gm(`m-target`);this.target&&this.mode===`fly`?(this.app.flora.headPos(this.target,fm).project(n),s.hidden=fm.z>1,s.style.transform=`translate(${(fm.x*.5+.5)*innerWidth}px, ${(-fm.y*.5+.5)*innerHeight}px) translate(-50%,-50%)`,s.style.setProperty(`--n`,this.target.nectar)):s.hidden=!0}},vm=(e,t,n)=>new F(e,t,n),ym=vm(),bm=vm(),xm=e=>e[Math.random()*e.length|0],Sm=class{constructor(e){this.app=e,this.active=!1,this.last=[]}start(){this.active=!0,this.t=0,this.next()}stop(){this.active=!1,this.shot=null}_candidates(){let{colony:e,hive:t,flora:n,env:r,comb:i}=this.app,a=B.origin,o=[],s=r.dayAmt>.35,c=e.bees.filter(e=>e.caste===ju.WORKER&&!e.dead&&!e.removed),l=(e,t,n)=>o.push({id:e,w:this.last.includes(e)?t*.06:t,f:n}),u=(e,t,n={})=>({cap:t,dur:n.dur||9,bee:e,ap:n.ap??.3,fov:n.fov||30,alive:()=>!e.removed&&!e.dead&&(!n.ok||n.ok(e)),at:()=>e.pos,cam:(t,r)=>{let i=(n.a0??this.seed*V)+t*(n.w??.14),a=U(n.r0??8,n.r1??6.5,W(0,1,t/9)),o=n.n;if(o){let t=ym.set(1,0,0).cross(o).normalize(),n=bm.crossVectors(o,t);return r.copy(e.pos).addScaledVector(t,Math.cos(i)*a*.84).addScaledVector(n,Math.sin(i)*a*.84).addScaledVector(o,a*.5)}return n.wall?r.set(e.pos.x+Math.sin(i)*a*.55,e.pos.y-a*.28+Math.cos(i)*a*.2,e.pos.z+a*.82):r.set(e.pos.x+Math.cos(i)*a,e.pos.y+(n.h??1.8),e.pos.z+Math.sin(i)*a)}}),d=c.filter(e=>e.state===`feed`&&e.stateT<e.feedTime*.5&&e.flower).filter(e=>e.flower.patch.spec.id!==`apple`);d.length&&l(`feed`,6,()=>{let e=xm(d);return u(e,xm([`她把喙伸进${e.flower.patch.cn}的花心，一次只能吸到不足一毫克的花蜜`,`花粉靠静电吸附在她分叉的绒毛上 —— 植物的婚事就这样办成了`,`装满一次蜜囊，她要拜访五十到上百朵花`]),{r0:11,r1:8,n:e.flower.n.clone(),ap:.22})});let f=c.filter(e=>e.state===`dance`&&!e.danceInfo?.round);f.length&&l(`dance`,6,()=>{let e=xm(f),t=e.danceOrigin;return{cap:`摇摆舞：身体与重力的夹角，就是蜜源与太阳的夹角。这是昆虫世界里唯一的符号语言`,dur:10,ap:.3,fov:30,at:()=>ym.lerpVectors(t,e.pos,.4),cam:(e,n)=>n.set(t.x+5-e*.35,t.y-7,t.z+15-e*.3),alive:()=>e.state===`dance`}});let p=e.queen;p&&!p.dead&&p.pos.z>a[2]&&!p.flying&&p.faceDir>0&&p.faceComb===2&&l(`queen`,6,()=>u(p,xm([`蜂王。她身边的侍从时刻不停地舔舐，把她的气味传遍整个蜂群`,`一天之内，她产下的卵可以重过她自己的身体`]),{wall:1,r0:15,r1:11,w:.1,a0:-.4}));let m=c.filter(e=>e.state===`unload`&&e.partner&&e.faceDir>0&&e.faceComb===2);if(m.length&&l(`troph`,4,()=>u(xm(m),`口对口交哺：采集蜂把花蜜交给内勤蜂，酶已经开始把它变成蜂蜜`,{wall:1,r0:11,r1:8,w:.1})),s&&r.canForage()){l(`gate`,3,()=>({cap:xm([`巢门是蜂群的咽喉。守卫蜂靠气味分辨谁是自家姐妹`,`晴天里，每分钟都有几十只采集蜂从这里进出`]),dur:9,ap:.5,fov:34,at:()=>ym.set(a[0]+2,a[1]+2,a[2]+25),cam:(e,t)=>t.set(a[0]-22+e*2,a[1]+4.5,a[2]+48-e*.6)}));let e=c.filter(e=>(e.state===`depart`||e.state===`return`)&&e.stateT>.6&&e.stateT<6);e.length&&l(`chase`,4,()=>{let t=xm(e),n=t.vel.clone().normalize(),r=t.pos.clone().addScaledVector(n,-14).add(vm(3,3,0));return{cap:xm([`双翅每秒扇动二百三十次，她以每小时二十多公里的速度飞向蜜源`,`偏振光、地标、体内的时钟 —— 她靠这些在旷野里导航`]),dur:7,ap:.22,fov:42,bee:t,carry:r,at:()=>t.pos,alive:()=>t.flying&&!t.removed,cam:(e,i,a)=>(n.lerp(bm.copy(t.vel).normalize(),Math.min(1,a*2)),bm.copy(t.pos).addScaledVector(n,-11).add(vm(Math.sin(e*.7)*5,2.6,0)),r.lerp(bm,1-Math.exp(-a*4)),i.copy(r))}})}let h=n.patches.filter(e=>e.blooming>.4);return h.length&&r.dayAmt>.2&&l(`field`,3,()=>{let e=xm(h),t=Math.random()*V,r=e.spec.id===`apple`,i=e.center.y+(r?210:e.spec.h*1.35);return{cap:`${e.cn}盛开。侦察蜂会记住它的颜色、气味与方位`,dur:9,ap:r?1.2:.9,fov:36,at:()=>ym.set(e.center.x,i+(r?20:-2),e.center.z),cam:(a,o)=>{let s=(r?520:120)-a*4,c=t+a*.035;return o.set(e.center.x+Math.cos(c)*s,0,e.center.z+Math.sin(c)*s),o.y=Math.max(n.ground(o.x,o.z)+8,i+8-a*.8),o}}}),l(`comb`,2,()=>{let e=-1;for(let t=0;t<400&&e<0;t++){let t=Math.random()*i.total|0;i.nz[t]>0&&i.pz[t]>a[2]+8&&i.content[t]===xm([3,5,6,7])&&(e=t)}e<0&&(e=0);let t=i.mouth(e,vm());return{cap:{3:`幼虫蜷在房底的蜂王浆里，六天之内体重会增长一千倍`,5:`花蜜被一遍遍吞吐、扇干，水分从七成降到两成以下，才算是蜜`,6:`成熟的蜂蜜用白蜡封存 —— 这一房够一只蜂飞上好几百公里`,7:`各色花粉压实、发酵成"蜂粮"，这是幼虫唯一的蛋白质来源`}[i.content[e]]||`六角形：用最少的蜡，围出最大的空间`,dur:8,ap:.3,fov:32,at:()=>t,cam:(e,n)=>n.set(t.x-5+e*.9,t.y-3+e*.15,t.z+12-e*.25)}}),l(`hive`,2,()=>({cap:xm([`几百个个体，没有首领，却像同一个生命那样呼吸`,`每一只工蜂都只依据自己碰到的那一点点信息行动，秩序却自己长了出来`]),dur:9,ap:.8,fov:38,at:()=>ym.set(a[0],a[1]+22,a[2]+8),cam:(e,t)=>t.set(a[0]-26+e*5,a[1]+24,a[2]+74-e*1.6)})),l(`wide`,2,()=>{let e=Math.random()*4|0,t=(e,t)=>n.ground(e,t);return[{cap:r.night>.5?`夜里，采集蜂留在巢中。萤火虫接管了草甸`:`三公里之内的每一朵花，都在这个蜂群的地图上`,dur:11,ap:.6,fov:42,at:()=>ym.set(0,78,0),cam:(e,n)=>{let r=.55+e*.045;return n.set(Math.sin(r)*330,0,Math.cos(r)*330).setY(t(Math.sin(r)*330,Math.cos(r)*330)+52+e*3)}},{cap:`水面映着天空。蜜蜂会来这里采水，带回去给蜂巢降温`,dur:10,ap:.5,fov:44,at:()=>ym.set(Zd.x,Zd.y,Zd.z),cam:(e,t)=>t.set(Zd.x+230-e*12,Zd.y+34+e*2,Zd.z+420)},{cap:`草甸在风里起伏`,dur:9,ap:.5,fov:40,at:()=>ym.set(40,70,-300),cam:(e,n)=>n.set(-190+e*9,t(-190,420)+46+e*1.5,420-e*10)},{cap:`蜂舍立在原野中央`,dur:10,ap:.6,fov:34,at:()=>ym.set(0,84,0),cam:(e,n)=>{let r=2.5+e*.03,i=Math.cos(r)*420,a=200+Math.sin(r)*260;return n.set(i,t(i,a)+30+e*2,a)}}][e]}),e.swarmState===`clustered`&&e.swarmAnchor&&l(`swarm`,14,()=>{let t=e.swarmAnchor;return{cap:`分蜂：老蜂王带着六成工蜂离开。蜂群的繁殖，是整群一分为二`,dur:12,ap:.7,fov:36,at:()=>ym.copy(t).setY(t.y-14),cam:(e,n)=>n.set(t.x+Math.sin(-.9+e*.05)*(92-e*4),t.y-16,t.z+Math.cos(-.9+e*.05)*(92-e*4))}}),e.threat?.alive&&l(`threat`,14,()=>{let t=e.threat;return{cap:`胡蜂来袭。工蜂会裹成一团，用体温把它活活热死`,dur:9,ap:.4,fov:40,at:()=>t.pos,alive:()=>t.alive,cam:(e,n)=>n.set(t.pos.x+Math.cos(e*.3)*24,t.pos.y+5,t.pos.z+Math.sin(e*.3)*24)}}),o}next(e){this.seed=Math.random();let t=this._candidates();if(e&&(t=t.filter(t=>t.id===e)),!t.length)return!1;let n=Math.random()*t.reduce((e,t)=>e+t.w,0),r=t[0];for(let e of t)if(n-=e.w,n<=0){r=e;break}return this.last.push(r.id),this.last.length>3&&this.last.shift(),this.shot=r.f(),this.t=0,this.id=r.id,this.app.hud.caption(this.shot.cap),this.look=this.shot.at().clone(),this.cut=1,!0}update(e){if(!this.active)return;this.shot||this.next();let t=this.shot,n=this.app.camera;if(this.t+=e,this.t>t.dur||t.alive&&this.t>1.2&&!t.alive())return this.next(),this.update(0);t.bee&&(this._bp&&this._bb===t.bee?wm.subVectors(t.bee.pos,this._bp):wm.set(0,0,0),wm.lengthSq()>900&&wm.set(0,0,0),(this._bp||=new F).copy(t.bee.pos),this._bb=t.bee,t.bee.flying&&(this.look.add(wm),t.carry?.add(wm))),t.cam(this.t,Cm,Math.max(e,.001));let r=this.app.flora.ground(Cm.x,Cm.z)+3;Cm.y<r&&(Cm.y=r),n.position.copy(Cm);let i=t.at();this.look.lerp(i,this.cut?1:1-Math.exp(-e*9)),this.cut=0,n.position.x+=Math.sin(this.t*1.3)*.01*n.position.distanceTo(i)*.3,n.position.y+=Math.sin(this.t*1.7)*.008*n.position.distanceTo(i)*.3,n.lookAt(this.look),n.fov+=(t.fov-n.fov)*(this.t<.05?1:.1),this.app.controls.target.copy(this.look),this.app.apWant=t.ap}get fade(){let e=this.shot;return e?Math.min(1,this.t/.35,Math.max(0,(e.dur-this.t)/.3)):1}},Cm=vm(),wm=vm(),Tm=class{constructor(){this.on=!1,this.vol=+(localStorage.getItem(`bee-vol`)??.7)}start(){if(this.ctx){this.ctx.resume();return}let e=this.ctx=new(window.AudioContext||window.webkitAudioContext);this.on=!0,this.master=e.createGain(),this.master.gain.value=0;let t=e.createDynamicsCompressor();this.master.connect(t).connect(e.destination),this.master.gain.linearRampToValueAtTime(this.vol,e.currentTime+2.5);let n=e.createBuffer(1,e.sampleRate*4,e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;this.nb=n;let i=e.createBuffer(2,e.sampleRate*3.4,e.sampleRate);for(let e=0;e<2;e++){let t=i.getChannelData(e);for(let e=0;e<t.length;e++)t[e]=(Math.random()*2-1)*(1-e/t.length)**3.2}this.rev=e.createConvolver(),this.rev.buffer=i;let a=e.createGain();a.gain.value=.55,this.rev.connect(a).connect(this.master),this.wind=this._noise(`lowpass`,420,.4),this.wind2=this._noise(`bandpass`,1400,.7),this.rain=this._noise(`highpass`,2600,.3),this.rain2=this._noise(`lowpass`,700,.4),this.hum=e.createGain(),this.hum.gain.value=0;let o=e.createBiquadFilter();o.type=`lowpass`,o.frequency.value=620,this.hum.connect(o).connect(this.master);for(let t=0;t<9;t++){let t=e.createOscillator();t.type=`sawtooth`,t.frequency.value=188+Math.random()*74;let n=e.createGain();n.gain.value=.05;let r=e.createOscillator();r.frequency.value=.2+Math.random()*1.4;let i=e.createGain();i.gain.value=4+Math.random()*5,r.connect(i).connect(t.frequency),r.start(),t.connect(n).connect(this.hum),t.start()}this.voices=Array.from({length:4},()=>{let t=e.createOscillator(),n=e.createOscillator();t.type=`sawtooth`,n.type=`triangle`;let r=e.createBiquadFilter();r.type=`bandpass`,r.frequency.value=520,r.Q.value=.6;let i=e.createGain();i.gain.value=0;let a=e.createStereoPanner();return t.connect(r),n.connect(r),r.connect(i).connect(a).connect(this.master),t.start(),n.start(),{o:t,o2:n,g:i,p:a,f:r}}),this.nextBird=2,this.nextNote=1,this.t=0,this.step=0}_noise(e,t,n){let r=this.ctx,i=r.createBufferSource();i.buffer=this.nb,i.loop=!0,i.loopStart=Math.random()*2;let a=r.createBiquadFilter();a.type=e,a.frequency.value=t,a.Q.value=n;let o=r.createGain();return o.gain.value=0,i.connect(a).connect(o).connect(this.master),i.start(0,Math.random()*3),{g:o,b:a}}setVolume(e){this.vol=e,localStorage.setItem(`bee-vol`,e),this.master&&this.master.gain.setTargetAtTime(e,this.ctx.currentTime,.1)}_set(e,t,n=.25){e.setTargetAtTime(t,this.ctx.currentTime,n)}_chirp(e){let t=this.ctx,n=t.currentTime,r=t.createGain(),i=t.createStereoPanner(),a=t.createOscillator();if(i.pan.value=Math.random()*1.6-.8,a.connect(r).connect(i),i.connect(this.master),i.connect(this.rev),r.gain.value=0,e){a.frequency.value=4100+Math.random()*500;let e=3+(Math.random()*3|0);for(let t=0;t<e;t++){let e=n+t*.062;r.gain.setValueAtTime(0,e),r.gain.linearRampToValueAtTime(.01,e+.012),r.gain.linearRampToValueAtTime(0,e+.042)}a.start(n),a.stop(n+e*.062+.1);return}let o=2+(Math.random()*6|0),s=2300+Math.random()*2100,c=Math.random(),l=n,u=.008+Math.random()*.02;for(let e=0;e<o;e++){let e=.05+Math.random()*.1,t=s*(1+(Math.random()-.5)*.35);a.frequency.setValueAtTime(t,l),a.frequency.exponentialRampToValueAtTime(t*(c<.5?1.35:.72),l+e),r.gain.setValueAtTime(0,l),r.gain.linearRampToValueAtTime(u,l+e*.25),r.gain.linearRampToValueAtTime(0,l+e),l+=e+.03+Math.random()*.06}a.start(n),a.stop(l+.1)}_pluck(e,t,n=3.2,r=0){let i=this.ctx,a=i.currentTime,o=i.createStereoPanner();o.pan.value=r,o.connect(this.master),o.connect(this.rev);for(let[r,s,c]of[[1,1,1],[2.001,.32,.55],[3.98,.12,.22]]){let l=i.createOscillator(),u=i.createGain();l.frequency.value=e*r,u.gain.setValueAtTime(0,a),u.gain.linearRampToValueAtTime(t*s,a+.006),u.gain.exponentialRampToValueAtTime(8e-5,a+n*c),l.connect(u).connect(o),l.start(a),l.stop(a+n*c+.05)}}_pad(e,t,n){let r=this.ctx,i=r.currentTime,a=r.createBiquadFilter();a.type=`lowpass`,a.frequency.value=900,a.connect(this.rev),a.connect(this.master);for(let o of e)for(let e of[-4,4]){let s=r.createOscillator(),c=r.createGain();s.type=`triangle`,s.frequency.value=o,s.detune.value=e,c.gain.setValueAtTime(0,i),c.gain.linearRampToValueAtTime(n,i+t*.4),c.gain.linearRampToValueAtTime(0,i+t*1.15),s.connect(c).connect(a),s.start(i),s.stop(i+t*1.2)}}fx(e){this.ctx&&({sip:[[880,.05],[1174,.04]],land:[[392,.05]],full:[[659,.06],[784,.06],[988,.07]],hive:[[523,.07],[659,.06],[784,.06],[1046,.06]],ui:[[1318,.018]],bad:[[220,.08],[207,.07]]}[e]||[]).forEach(([t,n],r)=>setTimeout(()=>this._pluck(t,n,e===`ui`?.3:1.4),r*85))}update(e,t){if(!this.ctx||this.ctx.state!==`running`)return;this.t+=e;let{cam:n,env:r,bees:i,hivePos:a,pop:o,player:s,speed:c}=t,l=H(n.position.y/600,0,1);this._set(this.wind.g.gain,.05+r.wind*.1+l*.08),this._set(this.wind.b.frequency,260+r.wind*420+90*Math.sin(this.t*.37)),this._set(this.wind2.g.gain,.004+r.wind*.012+(s?H(s.speed/260,0,1)*.05:0)),this._set(this.rain.g.gain,r.rain*.07),this._set(this.rain2.g.gain,r.rain*.16);let u=n.position.distanceTo(a);this._set(this.hum.gain,c>0?H(o/300,.1,1.6)*.42/(1+(u/55)**1.7):0);let d=[];for(let e of i){if(!e.flying||e.removed||e.dead)continue;let t=e.pos.distanceTo(n.position);t<90&&d.push([t,e])}d.sort((e,t)=>e[0]-t[0]);let f=n.matrixWorldInverse.elements;if(this.voices.forEach((t,n)=>{let r=c>0?d[n]:null;if(!r){this._set(t.g.gain,0,.12);return}let[i,a]=r,o=(f[0]*a.pos.x+f[4]*a.pos.y+f[8]*a.pos.z+f[12])/Math.max(2,i),l=t.b===a?H((t.d-i)/Math.max(e,.001)/900,-.25,.25):0;t.b=a,t.d=i;let u=(a.caste===`drone`?190:a.caste===`hornet`?118:232)*(.96+(a.phase||0)/80)*(1+l)*(a.piloted?.92+H((s?.speed||0)/600,0,.25):1);this._set(t.o.frequency,u,.05),this._set(t.o2.frequency,u*2.01,.05),this._set(t.p.pan,H(o,-.9,.9),.06),this._set(t.g.gain,(a.piloted?.03:.1)/(1+i*i/90),.08)}),this.nextBird-=e,this.nextBird<0&&(r.night>.6&&r.temp>11?(this._chirp(!0),this.nextBird=.25+Math.random()*.8):r.dayAmt>.3&&r.rain<.3&&r.temp>3?(this._chirp(!1),this.nextBird=1.2+Math.random()*5):this.nextBird=2),this.nextNote-=e,this.nextNote<0){let e=r.night<.5,t=(e?[[0,7,16,23],[-3,4,12,19],[5,12,16,21],[-5,7,14,17]]:[[-3,4,12,16],[-7,5,9,16],[0,7,14,16],[-5,2,11,14]])[Math.floor(this.step/8)%4],n=e=>174.61*2**(e/12);this.step%8==0&&this._pad([n(t[0]-12),n(t[0]),n(t[1]),n(t[2])],8.2,.0085),Math.random()<(e?.72:.45)&&this._pluck(n(t[Math.random()*4|0]+(Math.random()<.4?12:0))*2,.016+Math.random()*.014,3.4,Math.random()*1.2-.6),this.step++,this.nextNote=U(.95,1.05,Math.random())}}},Em={idle:`巢内待命`,walk:`爬行`,work:`巢房作业`,to_cell:`前往巢房`,attend:`侍奉蜂王`,dance:`跳摇摆舞`,follow:`跟随舞蹈`,tremble:`跳振动舞`,exit:`走向巢门`,takeoff:`起飞`,depart:`飞往蜜源`,search:`侦察搜索`,flower:`接近花朵`,feed:`采蜜采粉`,return:`归巢途中`,land:`降落`,enter:`进入巢门`,unload:`卸蜜（交哺）`,receive:`接收花蜜`,fan:`扇风`,guard:`守卫巢门`,cluster:`结团保温`,orient:`认巢飞行`,mating:`婚飞`,dca:`前往集结区`,carry:`搬运尸体`,dead:`已死亡`,pipe:`发声`,emerge:`刚出王台`,fight:`围攻入侵者`,swarm:`随分蜂团离巢`,pilot:`由你操控`},Dm=class{constructor(e){this.app=e,this.el={};for(let e of`loader.loader-text.season-badge.date-text.time-text.weather-text.daylight-fill.daylight-cursor.pop-total.pop-queen.pop-worker.pop-drone.task-bars.brood-bars.honey-fill.honey-val.pollen-fill.pollen-val.comb-fill.comb-val.honey-flow.crowding-val.field-count.temp-needle.hive-temp.fanner-count.queen-state.queen-age.queen-lay.queen-mates.qmp-level.trips-today.visits-total.dance-count.known-patches.log-list.log-panel.labels.patch-list.inspector.ic-name.ic-caste.ic-age.ic-pilot.ic-task.ic-state.ic-nectar.ic-pollen.ic-dist.help-modal.help-body.btn-follow.mini-pop.mini-honey.caption.panel-left.panel-right`.split(`.`))this.el[e]=document.getElementById(e);this.taskRows={},this.broodRows={},this.labels=[],this.selected=null,this.acc=0,this._toast=null,this._buildBars(),this._buildHelp()}_buildBars(){for(let e of[`nurse`,`forage`,`receive`,`build`,`clean`,`fan`,`guard`,`attend`,`undertake`,`scout`]){let t=Fu[e],n=document.createElement(`div`);n.className=`bar-row`,n.title=t?t.desc:``,n.innerHTML=`<span>${t?t.cn:e}</span><b>0</b><div class="lg-meter"><i style="background:${Iu[e]||`#888`}"></i></div>`,this.el[`task-bars`].appendChild(n),this.taskRows[e]={row:n,num:n.querySelector(`b`),fill:n.querySelector(`.lg-meter i`)}}for(let[e,t,n]of[[`egg`,`卵（1–3 日）`,`#e8e0cc`],[`larva`,`幼虫（4–9 日）`,`#f2ead6`],[`capped`,`封盖子（10–21 日）`,`#c9a06a`]]){let r=document.createElement(`div`);r.className=`bar-row`,r.innerHTML=`<span>${t}</span><b>0</b><div class="lg-meter"><i style="background:${n}"></i></div>`,this.el[`brood-bars`].appendChild(r),this.broodRows[e]={num:r.querySelector(`b`),fill:r.querySelector(`.lg-meter i`)}}}_buildHelp(){this.el[`help-body`].innerHTML=`
      <section><h4>这是什么</h4>
        一个按真实蜜蜂行为学建立的蜂群模拟。<b>没有中央调度</b>：每只蜜蜂只根据自己的日龄、
        体内状态和局部接触到的信息行动，你在画面里看到的分工、子圈布局、蜜粉调配、
        分蜂与交尾，全部是这些局部规则涌现出来的。</section>
      <section><h4>蜂型</h4>
        <b>蜂王</b>：腹部特别长，唯一能产受精卵的雌蜂，日产卵可达自身体重。<br>
        <b>工蜂</b>：全部是不育的雌蜂，蜂群里的一切劳作都由她们完成。<br>
        <b>雄蜂</b>：复眼巨大到在头顶相接，不采集不筑巢，唯一使命是与处女王交尾。</section>
      <section><h4>日龄多态分工</h4>
        工蜂并非终身一职，而是随日龄更替：<br>
        1–3 日 <b>清理蜂</b> → 4–12 日 <b>哺育蜂</b>（咽下腺分泌蜂王浆）→
        12–18 日 <b>造脾/内勤蜂</b>（腹部蜡腺泌蜡）→ 18–21 日 <b>守卫蜂</b> →
        21 日以后 <b>采集蜂</b>。<br>
        但这只是倾向 —— 若哺育蜂锐减，采集蜂会"返岗"哺育；若采集蜂损失惨重，
        幼蜂会提前出巢采集。</section>
      <section><h4>摇摆舞：蜜蜂的语言</h4>
        采集蜂在垂直巢脾上跳"8"字舞：<br>
        <b>方向</b> = 摇摆直线段与重力方向的夹角，等于蜜源方位角与<b>此刻太阳方位角</b>之差。
        太阳整天在移动，舞蹈角度会随之缓慢旋转。<br>
        <b>距离</b> = 摇摆段的持续时长（约 1 秒 / 1 公里）。<br>
        <b>收益</b> = 跳几个回合。越甜越近，回合越多，招募到的同伴越多。<br>
        距离很近时改跳<b>圆圈舞</b>，只说"附近有货"。<br>
        采集蜂久等不到内勤蜂接蜜，会改跳<b>振动舞</b>，呼叫更多内勤蜂上岗。</section>
      <section><h4>巢脾与巢内布局</h4>
        六角形巢房尖顶朝上、左右壁竖直，这样才承得住蜜的重量。巢内自发形成同心结构：
        <b>中央球形子圈 → 花粉环 → 外围和上方的蜜圈</b>。
        雄蜂房比工蜂房大（6.4 mm vs 5.4 mm），造在巢脾的下缘与边角。</section>
      <section><h4>恒温的超个体</h4>
        育儿区常年维持在 34–35 °C。过热时工蜂在巢门扇风、采水蒸发降温；
        过冷时抱成蜂球、震颤胸肌产热。低于 8 °C 全群结团停止劳作。</section>
      <section><h4>交尾</h4>
        处女王出房后先撕毁其他王台，6–13 日龄挑一个温暖的午后飞往
        <b>雄蜂集结区</b>（空中一个固定空域），在飞行中与十余只来自不同蜂群的雄蜂交尾。
        雄蜂交尾后生殖器断裂，随即坠地死亡。蜂王一生只婚飞这几次，
        储存的精子够用好几年。</section>
      <section><h4>分蜂</h4>
        蜂群拥挤 → 蜂王信息素传不匀 → 工蜂在脾下缘垒起王台。
        头批王台一封盖，<b>老王带着约六成工蜂飞走</b>，留下王台里的新王继承旧巢。
        这是蜂群的繁殖方式 —— 繁殖的单位是"群"，不是"只"。</section>
      <section><h4>操作</h4>
        左键拖动旋转 · 滚轮缩放 · 右键平移 · 空格暂停 · H 隐藏界面 · <b>点击任意一只蜜蜂</b>查看档案。<br>
        右上角「干预与设置」可以跳转季节、制造降雨 / 胡蜂 / 分蜂 / 失王，以及调画质。</section>
      <section><h4>化身工蜂</h4>
        WASD 飞行，鼠标转向，空格升、C 降，Shift 冲刺。靠近花朵按 <b>E</b> 落脚吸蜜，装满后跟着蜂巢标记回家，
        在起落板附近按 E 卸货，然后跳一支<b>摇摆舞</b> —— 角度越准，跟你出去的姐妹越多。
        按 <b>V</b> 切换蜜蜂视觉：红色消失，花瓣上人眼看不见的紫外「蜜导」会亮起来。</section>
      <section><h4>关于尺度</h4>
        蜂体、巢房、蜂箱之间严格按真实比例（工蜂体长 13 mm，巢房对边距 5.4 mm）。
        只有采集距离做了压缩：真实工蜂可飞 3 公里，这里压缩到几米到十几米，
        否则一个画面里根本看不到蜜蜂和花。群势按<b>核群</b>规模（数百只）模拟，
        以便每一只蜜蜂都被真正计算和渲染。</section>`}pushLog(e){let t=document.createElement(`li`);t.className=e.cls||``,t.innerHTML=`<span class="t">${e.t}</span><span>${e.msg}</span>`;let n=this.el[`log-list`];for(n.appendChild(t);n.children.length>6;)n.removeChild(n.firstChild)}toast(e){let t=document.getElementById(`toast`);t.textContent=e,t.classList.add(`show`),clearTimeout(this._toast),this._toast=setTimeout(()=>t.classList.remove(`show`),2600)}caption(e){let t=this.el.caption;t.classList.remove(`show`),clearTimeout(this._cap),this._cap=setTimeout(()=>{t.textContent=e,t.classList.add(`show`),this._cap=setTimeout(()=>t.classList.remove(`show`),6800)},650)}update(e,t,n,r){if(this.acc+=e,this.acc<.22){this.updateInspector(t),this.updateLabels();return}this.acc=0;let i=Ku(n.dayOfYear),a=this.el[`season-badge`];a.textContent=i.cn,this.el[`date-text`].textContent=`第 ${n.dayCount} 天`,this.el[`time-text`].textContent=ed(n.hour/24);let o=n.rain>.35?n.temp<1.5?`雪`:`雨`:n.cloud>.45?`多云`:`晴`;this.el[`weather-text`].textContent=`${o} ${n.temp.toFixed(0)}°C · ${n.canForage()?`适宜出勤`:`停止出勤`}`,this.el[`daylight-cursor`].style.left=`${n.hour/24*100}%`;let s=t.countCaste(ju.QUEEN),c=t.countCaste(ju.WORKER),l=t.countCaste(ju.DRONE);this.el[`mini-pop`].textContent=s+c+l,this.el[`mini-honey`].textContent=td(t.honey),this.el[`pop-total`].textContent=`${s+c+l} 只`,this.el[`pop-queen`].textContent=s,this.el[`pop-worker`].textContent=c,this.el[`pop-drone`].textContent=l;let u=t.taskCounts||{},d=Math.max(1,...Object.values(u).filter(e=>typeof e==`number`));for(let e in this.taskRows){let t=u[e]||0;this.taskRows[e].num.textContent=t,this.taskRows[e].fill.style.width=`${t/d*100}%`,this.taskRows[e].row.style.opacity=t===0?.35:1}let f=t.broodCounts,p=Math.max(1,f.egg,f.larva,f.capped);for(let e of[`egg`,`larva`,`capped`])this.broodRows[e].num.textContent=f[e],this.broodRows[e].fill.style.width=`${f[e]/p*100}%`;let m=t.comb.total*Lu.honeyPerCell*.55;this.el[`honey-fill`].style.width=`${H(t.honey/m,0,1)*100}%`,this.el[`honey-val`].textContent=`${td(t.honey,+(t.honey<100))} g`;let h=t.comb.total*Lu.pollenPerCell*.12;this.el[`pollen-fill`].style.width=`${H(t.pollen/h,0,1)*100}%`,this.el[`pollen-val`].textContent=`${td(t.pollen,1)} g`;let g=t.combBuilt??0;this.el[`comb-fill`].style.width=`${g*100}%`,this.el[`comb-val`].textContent=`${(g*100).toFixed(0)}%`,this.el[`honey-flow`].textContent=`${(t.yesterdayIn??0).toFixed(1)} / ${(t.yesterdayOut??0).toFixed(1)} g`;let _=t.crowding??0;this.el[`crowding-val`].textContent=`${(_*100).toFixed(0)}%${_>.88?` · 濒临分蜂`:_>.6?` · 正在造脾`:``}`,this.el[`field-count`].textContent=`${t.foragingNow??0} 只`;let v=H((t.hiveTemp-20)/20,0,1);this.el[`temp-needle`].style.left=`calc(${v*100}% - 1.5px)`,this.el[`hive-temp`].textContent=`${t.hiveTemp.toFixed(1)} °C`,this.el[`fanner-count`].textContent=`${t.fanningNow} 只${t.shivering>.05?` · 震颤产热中`:``}`;let y=t.queen;y&&y.alive?(this.el[`queen-state`].textContent=y.virgin?y.droneLayer?`产雄性王（已失效）`:`处女王 · 待婚飞`:y.layStartAt&&t.simDays<y.layStartAt?`交尾归来 · 待产`:`已交尾 · 产卵中`,this.el[`queen-age`].textContent=`${y.age.toFixed(0)} 天`,this.el[`queen-lay`].textContent=`${(t.layRate||0).toFixed(1)} 粒/日`,this.el[`queen-mates`].textContent=`${y.matings} 只`):(this.el[`queen-state`].textContent=`失王！`,this.el[`queen-age`].textContent=`—`,this.el[`queen-lay`].textContent=`0 粒/日`,this.el[`queen-mates`].textContent=`—`),this.el[`qmp-level`].textContent=`${(t.qmp*100).toFixed(0)}%`,this.el[`trips-today`].textContent=`${t.stats.tripsToday} 架次`,this.el[`visits-total`].textContent=`${td(t.stats.visits)}`,this.el[`dance-count`].textContent=`${t.stats.dances} 次`,this.el[`known-patches`].textContent=`${t.knownPatches.size} / ${r.patches.length} 处`,this.updatePatchList(t,r),this.updateInspector(t),this.updateLabels()}updatePatchList(e,t){let n=this.el[`patch-list`];(!this._patchEls||this._patchEls.length!==t.patches.length)&&(n.innerHTML=``,this._patchEls=t.patches.map(e=>{let t=document.createElement(`div`);return t.className=`patch-item`,t.innerHTML=`<span class="swatch" style="background:${e.color}"></span>
          <span class="pn"></span><span class="pd"></span>`,t.onclick=()=>this.app.focusPatch(e),n.appendChild(t),t})),t.patches.forEach((e,n)=>{let r=this._patchEls[n],i=e.blooming;r.classList.toggle(`known`,e.known),r.style.opacity=i<.05?.35:1,r.querySelector(`.pn`).textContent=e.cn,r.querySelector(`.pd`).textContent=i<.05?`未开花`:`${(e.dist/250).toFixed(0)}m · ${(t.profitability(e)*100).toFixed(0)}%`})}select(e){this.selected=e}updateInspector(e){let t=this.selected,n=this.el.inspector;if(!t||t.removed){n.hidden=!0;return}n.hidden=!1;let r=Mu[t.caste];this.el[`ic-name`].textContent=`${r.cn} #${t.id}`,this.el[`ic-caste`].textContent=r.sci,this.el[`ic-pilot`].hidden=t.caste!==ju.WORKER||t.dead,this.el[`ic-age`].textContent=t.dead?`已死亡`:`${t.age.toFixed(1)} / ${t.lifespan.toFixed(0)} 天`;let i=Fu[t.task];this.el[`ic-task`].textContent=i?i.cn:t.task,this.el[`ic-task`].title=i?i.desc:``,this.el[`ic-state`].textContent=Em[t.state]||t.state,this.el[`ic-nectar`].textContent=`${(t.nectarLoad*1e3).toFixed(1)} / ${(Lu.honeyStomach*1e3).toFixed(0)} mg`,this.el[`ic-pollen`].textContent=`${(t.pollenLoad*1e3).toFixed(1)} / ${(Lu.pollenBasket*1e3).toFixed(0)} mg`,this.el[`ic-dist`].textContent=`${(t.distance/250).toFixed(1)} m · ${t.trips} 趟`}addLabel(e,t,n=!1){let r=document.createElement(`div`);r.className=`scene-label`+(n?` sub`:``),r.textContent=e,this.el.labels.appendChild(r);let i={el:r,pos:t.clone(),visible:!0};return this.labels.push(i),i}setLabelsVisible(e){this.labelsOn=e;for(let t of this.labels)t.el.style.display=e?``:`none`}updateLabels(){if(!this.labelsOn)return;let e=this.app.camera,t=new F,n=window.innerWidth,r=window.innerHeight;for(let i of this.labels){t.copy(i.pos).project(e);let a=t.z<1&&t.x>-1.15&&t.x<1.15&&t.y>-1.15&&t.y<1.15;if(i.el.style.display=a?``:`none`,!a)continue;i.el.style.transform=`translate(${(t.x*.5+.5)*n}px, ${(-t.y*.5+.5)*r}px) translate(-50%, -50%)`;let o=e.position.distanceTo(i.pos);i.el.style.opacity=H(1.6-o/2400,.15,1)}}hideLoader(){this.el.loader.classList.add(`hidden`)}setLoaderText(e){this.el[`loader-text`].textContent=e}},Om=e=>document.getElementById(e),km=()=>new Promise(e=>{let t=!1,n=()=>{t||(t=!0,e())};requestAnimationFrame(()=>setTimeout(n)),setTimeout(n,60)});new class{constructor(){this.canvas=Om(`scene`),this.renderer=new au({canvas:this.canvas,antialias:!1,powerPreference:`high-performance`,stencil:!1}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.toneMapping=0,this.renderer.debug.checkShaderErrors=!1,this.qName=bd(this.renderer.getContext()),this.quality=yd[this.qName],this.scene=new Wn,this.camera=new lo(40,innerWidth/innerHeight,.5,4e4),this.camera.position.set(-150,96,330),this.controls=new gu(this.camera,this.canvas),Object.assign(this.controls,{enableDamping:!0,dampingFactor:.07,minDistance:5,maxDistance:3200,maxPolarAngle:Math.PI*.56,zoomSpeed:.9}),this.controls.target.set(0,84,0),this.speed=Au.defaultSpeed,this.follow=null,this.followMode=!1,this.elapsed=0,this.apScale=1,this.apWant=.34,this.scale=1,this.ft=16,this.hud=new Dm(this),this.audio=new Tm,this.build().then(()=>this.ready()).catch(e=>{console.error(e),this.hud.setLoaderText(`加载失败：`+e.message)})}async build(){let e=async e=>{this.hud.setLoaderText(e),await km()},t=this.quality,n=this.scene;await e(`升起太阳与云层`),this.env=new Kd(n,this.renderer,t),this.pipe=new Nd(this.renderer,t),await e(`铺开草甸与远山`),this.terrain=new ef(n,this.renderer),this.grass=new nf(n,t),await e(`种下橡树与苹果树`),this.trees=new cf(n,this.terrain,t),await e(`播撒七种蜜源与野花`),this.flora=new Of(n,this.terrain,this.trees,t),kf(this.flora),this.flora.scatterWild(),this.flora.refresh(this.env.dayOfYear),this.weather=new lf(n,this.terrain),await e(`搭起蜂舍、营造巢脾`),this.hive=new Lf(n),this.comb=new Bp(n),await e(`梳理每一根绒毛`),this.beeRenderer=new cm(n,t),await e(`唤醒蜂群`),this.danceViz=new Up(n),this.overlays=new um(this),this.colony=new Qp({scene:n,comb:this.comb,hive:this.hive,flora:this.flora,env:this.env,danceViz:this.danceViz}),this.colony.swarmAnchor=this._swarmBranch(),this.colony.onLog=e=>this.hud.pushLog(e),this.colony.seed(300,18),this.hornet={caste:`hornet`,pos:new F,quat:new Rt,flying:!0,renderScale:1,wear:0,pollenLoad:0,state:`fly`,phase:0},this.player=new _m(this),this.director=new Sm(this),this.buildLabels(),this.comb.refresh(),this.bindUI(),this.onResize(),await e(`预热着色器`)}_swarmBranch(){let e=this.trees.plantApple(330,170,.92,2.4),t=new F(330,0,170),n=new F(-.62,0,.78),r=null,i=-1e9;for(let a of e){let e=a.p.clone().sub(t),o=e.x*n.x+e.z*n.z-Math.abs(a.p.y-205)*.8-Math.abs(e.x*n.z-e.z*n.x)*.35;o>i&&(i=o,r=a.p)}let a=r.clone().addScaledVector(n,34).add(new F(0,-6,0)),o=new oi(new Sa(new $i([r.clone().addScaledVector(n,-70).add(new F(0,16,0)),r.clone().addScaledVector(n,-20).add(new F(0,8,0)),a.clone().addScaledVector(n,5)]),24,1.5,9),this.trees.bark);return o.castShadow=o.receiveShadow=!0,o.customDepthMaterial=this.trees.bark.userData.depth,this.scene.add(o),a}ready(){this.last=performance.now(),this._loaded=!0,this.director.start(),this.director.next(`wide`);for(let e=0;e<90;e++)this.env.advance(1/60),this.flora.secrete(1/60,this.env),this.colony.update(1/20,1/120);this.frame(1/60),this.frame(1/60),setTimeout(()=>this.hud.hideLoader(),200);let e=()=>{if(requestAnimationFrame(e),this.manual)return;let t=performance.now(),n=(t-this.last)/1e3;this.last=t,this.autoScale(n),this.frame(Math.min(n,.05))};requestAnimationFrame(e),addEventListener(`resize`,()=>this.onResize())}buildLabels(){let e=B.origin,t=this.hive,n=(e,t,n)=>new F(e,t,n),r=this.hud;r.addLabel(`巢门 · 守卫蜂在此查验气味`,t.entrancePos.clone().add(n(0,-6,16))),r.addLabel(`舞池`,t.danceFloor.clone().add(n(0,-7,6)),!0),r.addLabel(`育儿圈 34–35°C`,n(e[0],e[1]+B.combTop-B.combH*.58,e[2]+26),!0),r.addLabel(`雄蜂集结区`,n(...ku.dcaCenter).add(n(0,90,0)));for(let e of this.flora.patches)this._patchLabel(e);r.setLabelsVisible(!1)}_patchLabel(e){this.hud.addLabel(`${e.cn} ${(e.dist/250).toFixed(1)} m`,new F(e.center.x,e.center.y+(e.spec.id===`apple`?380:e.spec.h+30),e.center.z),!0)}setSpeedUI(e){this.speed=e;for(let t of document.querySelectorAll(`#speed-btns button`))t.classList.toggle(`on`,+t.dataset.speed===e)}start(e){if(document.body.classList.remove(`intro`),this.audio.start(),this.audio.fx(`hive`),e===`film`)return this.setFilm(!0);this.director.stop(),this.fadeCut(),e===`play`?this.player.enter():this.setCamera(`overview`,!0)}setFilm(e){document.body.classList.toggle(`film`,e),e?(this.follow=null,this.followMode=!1,this.hud.select(null),this.camTween=null,this.setSpeedUI(1),this.director.start()):(this.director.stop(),this.fadeCut(),this.setSpeedUI(10),this.camera.fov=40,this.setCamera(`overview`,!0))}fadeCut(){let e=Om(`fade`);e.classList.add(`cut`),requestAnimationFrame(()=>requestAnimationFrame(()=>e.classList.remove(`cut`)))}pilot(e){this.camTween=null,this.followMode=!1,this.hud.select(null),this.player.enter(e)}bindUI(){Om(`t-play`).onclick=()=>this.start(`play`),Om(`t-watch`).onclick=()=>this.start(`watch`),Om(`t-film`).onclick=()=>this.start(`film`),Om(`btn-film`).onclick=()=>this.setFilm(!0),Om(`film-exit`).onclick=()=>this.setFilm(!1),Om(`btn-pilot`).onclick=()=>this.pilot(null),Om(`ic-pilot`).onclick=()=>this.pilot(this.hud.selected),Om(`p-exit`).onclick=()=>this.player.exit(),Om(`p-vision`).onclick=()=>this.player.setVision(!this.player.vision);for(let e of document.querySelectorAll(`#speed-btns button`))e.onclick=()=>this.setSpeedUI(+e.dataset.speed);for(let e of document.querySelectorAll(`#camera-btns button`))e.onclick=()=>this.setCamera(e.dataset.cam);Om(`btn-follow`).onclick=()=>{this.followMode=!this.followMode,this.camTween=null,Om(`btn-follow`).classList.toggle(`on`,this.followMode)},Om(`ic-close`).onclick=()=>{this.hud.select(null),this.follow=null,this.followMode=!1};for(let[e,t]of[[`tab-left`,`panel-left`],[`tab-right`,`panel-right`]])Om(e).onclick=()=>{Om(t).hidden=!Om(t).hidden,Om(e).classList.toggle(`on`,!Om(t).hidden),document.body.classList.toggle(`left-open`,!Om(`panel-left`).hidden)};let e=(e,t)=>{let n=Om(e);n.onchange=()=>t(n.checked),t(n.checked)};e(`tg-dance`,e=>this.danceViz.setEnabled(e)),e(`tg-trail`,e=>{this.overlays.trailOn=e}),e(`tg-pheromone`,e=>{this.overlays.pheroOn=e}),e(`tg-cellinfo`,e=>{this.comb.showContent=e,this.comb.dirty=!0}),e(`tg-labels`,e=>this.hud.setLabelsVisible(e)),e(`tg-wall`,e=>this.hive.setFrontWall(e));for(let e of document.querySelectorAll(`#quality-btns button`))e.classList.toggle(`on`,e.dataset.q===this.qName),e.onclick=()=>{localStorage.setItem(`bee-quality`,e.dataset.q),location.reload()};Om(`rg-dof`).oninput=e=>{this.apScale=+e.target.value},Om(`rg-vol`).value=this.audio.vol,Om(`rg-vol`).oninput=e=>this.audio.setVolume(+e.target.value),Om(`btn-sound`).onclick=()=>{this.audio.start();let e=this.audio.vol>0;e&&(this._vol=this.audio.vol),this.audio.setVolume(e?0:this._vol||.7),Om(`btn-sound`).classList.toggle(`off`,e),Om(`rg-vol`).value=this.audio.vol};let t=document.querySelectorAll(`#season-btns button`);for(let e of t)e.onclick=()=>{this.env.dayOfYear=+e.dataset.day,this.env.hour=9.5,this.env.weather=`clear`,this.env.rain=0,this.env.cloud=.25,this.env.weatherTimer=10,this.env._snap=!0,this.flora.refresh(this.env.dayOfYear),this.fadeCut(),t.forEach(t=>t.classList.toggle(`on`,t===e)),this.colony.log(`时间来到${e.textContent}天`,`hl`)};let n=()=>this.colony,r=this.hud;Om(`ev-flowers`).onclick=()=>this.eventFlowers(),Om(`ev-rain`).onclick=()=>{let e=this.env,t=e.weather!==`rain`;e.weather=t?`rain`:`clear`,e.weatherTimer=6,r.toast(t?`乌云聚拢，采集蜂正往回赶`:`雨过天晴`),n().log(t?`天色转阴、开始落雨，采集蜂全部回巢`:`雨停放晴，采集蜂重新涌出巢门`,`hl`)},Om(`ev-hornet`).onclick=()=>{n().spawnThreat(),r.toast(`胡蜂正从东南方飞来`),this.audio.fx(`bad`)},Om(`ev-swarm`).onclick=()=>{let e=n();if(e.swarmState===`clustered`){r.toast(`蜂团已经在枝头了`);return}if(!e.queen){r.toast(`群内无王，无法分蜂`);return}for(let e=0;e<3;e++)this.comb.addQueenCell(`swarm`);e.log(`（人为干预）王台封盖，老蜂王动身`,`hl`),e.doSwarm(),r.toast(`分蜂开始 —— 看巢门`),this.setCamera(`swarm`)},Om(`ev-queenless`).onclick=()=>{if(!n().queen){r.toast(`蜂群已经失王`);return}n().queen.die(n().ctx,`被移走（人为干预）`)},Om(`ev-harvest`).onclick=()=>r.toast(`取蜜 ${n().harvestHoney().toFixed(1)} g`);let i=Om(`help-modal`);Om(`help-btn`).onclick=()=>{i.hidden=!1},Om(`help-close`).onclick=()=>{i.hidden=!0},i.onclick=e=>{e.target===i&&(i.hidden=!0)},addEventListener(`keydown`,e=>{this.player.active||document.body.classList.contains(`intro`)||e.target.tagName===`INPUT`||(e.key===`Escape`&&(i.hidden=!0,this.director.active&&this.setFilm(!1)),(e.key===`h`||e.key===`H`)&&document.body.classList.toggle(`clean`),e.key===` `&&(e.preventDefault(),e.target.blur&&e.target.blur(),this.setSpeedUI(this.speed===0?this._sp||10:(this._sp=this.speed,0))))});let a;addEventListener(`mousemove`,()=>{document.body.classList.add(`moving`),clearTimeout(a),a=setTimeout(()=>document.body.classList.remove(`moving`),1800)}),this.canvas.addEventListener(`pointerdown`,e=>{this._down=[e.clientX,e.clientY,performance.now()],!this.player.active&&!this.director.active&&(this.camTween=null)}),this.canvas.addEventListener(`pointerup`,e=>this.onPick(e)),this.canvas.addEventListener(`wheel`,()=>{this.camTween=null},{passive:!0}),this.raycaster=new Io}onPick(e){let t=this._down;if(!t||this.player.active||this.director.active||Math.hypot(e.clientX-t[0],e.clientY-t[1])>5||performance.now()-t[2]>400)return;this.raycaster.setFromCamera(new P(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),this.camera);let n=this.beeRenderer.pick(this.raycaster,this.colony.bees);n&&(this.follow=n,this.hud.select(n),this.audio.fx(`ui`))}eventFlowers(){if(this.flora.patches.length>13){this.hud.toast(`花丛已经够多了`);return}let e={春:[`dandelion`,`rape`],夏:[`clover`,`lavender`],秋:[`aster`,`sunflower`],冬:[`dandelion`]}[this.env.season.cn],t=G.next()*V,n=G.range(ku.foragingRange[0]*.8,ku.foragingRange[1]*.7),r=this.flora.addPatch(G.pick(e),Math.sin(t)*n,-Math.cos(t)*n,170,160);this.flora._day=-1,this.flora.refresh(this.env.dayOfYear),this._patchLabel(r),this.hud.setLabelsVisible(Om(`tg-labels`).checked),this.colony.log(`${this.colony.compass(r.center.x,r.center.z)}方新开了一片${r.cn} —— 侦察蜂很快会发现它`,`hl`),this.hud.toast(`已播撒${r.cn}花丛`),this.focusPatch(r)}tween(e,t,n=1.8,r=!1){let i=new F(...e),a=new F(...t);if(i.y=Math.max(i.y,this.terrain.height(i.x,i.z)+4),r){this.camera.position.copy(i),this.controls.target.copy(a),this.camTween=null;return}let o=new zo().setFromVector3(this.camera.position.clone().sub(this.controls.target)),s=new zo().setFromVector3(i.clone().sub(a)),c=s.theta-o.theta;c=Math.atan2(Math.sin(c),Math.cos(c)),this.camTween={f:o,g:s,dth:c,a:this.controls.target.clone(),b:a,t:0,dur:n}}setCamera(e,t=!1){this.followMode=!1,Om(`btn-follow`).classList.remove(`on`);for(let t of document.querySelectorAll(`#camera-btns button`))t.classList.toggle(`on`,t.dataset.cam===e);let n=B.origin,r=(e,n,r)=>this.tween(e,n,r,t);switch(e){case`overview`:r([118,128,236],[4,90,0]);break;case`hive`:r([-10,n[1]+20,82],[0,n[1]+19,6]);break;case`entrance`:r([24,n[1]+9,62],[-2,n[1]+3,22]);break;case`dance`:{let e=this.hive.danceFloor;r([e.x+5,e.y-4,e.z+24],[e.x,e.y,e.z]);break}case`queen`:{let e=this.colony.queen;if(!e){this.hud.toast(`蜂群目前没有蜂王`);return}this.follow=e,this.hud.select(e);let t=e.faceDir;r([e.pos.x-5,e.pos.y-5,e.pos.z+t*15],[e.pos.x,e.pos.y,e.pos.z]),(Math.abs(e.pos.z-n[2])<8||t<0)&&this.hud.toast(`蜂王正在里侧的巢脾上`);break}case`field`:{let e=this.flora.patches.filter(e=>e.blooming>.2),n=e[(this._fi=(this._fi||0)+1)%Math.max(1,e.length)]||this.flora.patches[0];this.focusPatch(n,t);break}case`dca`:{let e=ku.dcaCenter;r([e[0]+340,e[1]+40,e[2]+480],[e[0],e[1],e[2]],3),this.hud.toast(`温暖的午后，雄蜂会在这片空域等待处女王`);break}case`swarm`:{let e=this.colony.swarmAnchor;r([e.x-62,e.y-14,e.z+82],[e.x,e.y-12,e.z],3);break}}}focusPatch(e,t){this.followMode=!1;let n=e.spec.id===`apple`,r=e.center.y+(n?230:e.spec.h*.9),i=n?560:46+e.spec.h*1.9,a=Math.atan2(e.center.z,e.center.x)+2.4;this.tween([e.center.x+Math.cos(a)*i,r+(n?60:e.spec.h*.75+5),e.center.z+Math.sin(a)*i],[e.center.x,r,e.center.z],2.6,t)}updateCamera(e){let t=this.camera,n=this.controls;if(this.director.active){n.enabled=!1,this.director.update(e);return}if(this.player.active){n.enabled=!1;return}n.enabled=!0,this.apWant=.34,t.fov=Yu(t.fov,40,4,e);let r=this.camTween;if(r){r.t=Math.min(1,r.t+e/r.dur);let i=r.t,a=i*i*i*(i*(i*6-15)+10),o=new zo(Math.exp(Math.log(r.f.radius)*(1-a)+Math.log(r.g.radius)*a),r.f.phi+(r.g.phi-r.f.phi)*a,r.f.theta+r.dth*a);n.target.lerpVectors(r.a,r.b,a),t.position.setFromSpherical(o).add(n.target),i>=1&&(this.camTween=null)}else if(this.followMode&&this.follow&&!this.follow.removed){let r=this.follow.pos.clone().sub(n.target).multiplyScalar(1-Math.exp(-e*9));n.target.add(r),t.position.add(r);let i=t.position.distanceTo(n.target);i>16&&t.position.lerp(n.target,(1-16/i)*Math.min(1,e*1.6))}n.update();let i=this.terrain.height(t.position.x,t.position.z)+2.5;t.position.y<i&&(t.position.y=i)}onResize(){let e=Math.max(2,innerWidth),t=Math.max(2,innerHeight),n=Math.min(devicePixelRatio,Math.sqrt(this.quality.maxPx/(e*t)))*this.scale;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(1);let r=Math.round(e*n),i=Math.round(t*n);this.renderer.setSize(r,i,!1),this.pipe.setSize(r,i),this.H=i}_gpuBegin(){let e=this.renderer.getContext();this._tq===void 0&&(this._tq=e.getExtension(`EXT_disjoint_timer_query_webgl2`)),!(!this._tq||this._q||(this._fc=(this._fc||0)+1)%8)&&(this._q=e.createQuery(),e.beginQuery(this._tq.TIME_ELAPSED_EXT,this._q),this._qOpen=!0)}_gpuEnd(){let e=this.renderer.getContext();if(this._qOpen){e.endQuery(this._tq.TIME_ELAPSED_EXT),this._qOpen=!1;return}if(this._q&&e.getQueryParameter(this._q,e.QUERY_RESULT_AVAILABLE)){if(!e.getParameter(this._tq.GPU_DISJOINT_EXT)){let t=e.getQueryParameter(this._q,e.QUERY_RESULT)/1e6;this.gpuMs=this.gpuMs?this.gpuMs+(t-this.gpuMs)*.2:t}e.deleteQuery(this._q),this._q=null}}autoScale(e){if(e>.25||document.hidden||(this.ft+=(e*1e3-this.ft)*.04,this._as=(this._as||0)+e,this._as<1.1))return;this._as=0;let t=this.scale,n=this.gpuMs,r=n?n>13.5&&this.ft>18.5&&n>this.ft*.55:this.ft>23,i=n?n<11||this.ft<17.2&&n<12.5:this.ft<13.5;r?this.scale=Math.max(this.quality.min,t*(n?Math.sqrt(H(12.5/n,.6,.97)):.88)):i&&(this.scale=Math.min(1,t*1.07)),Math.abs(t-this.scale)>.015&&this.onResize(),Om(`fps`).textContent=`${Math.round(1e3/this.ft)}${n?` · GPU ${n.toFixed(1)} ms`:``}${this.scale<.99?` · ${Math.round(this.scale*100)}%`:``}`}frame(e){this.elapsed+=e;let t=this.env,n=e*this.speed/60,r=this.speed/Au.defaultSpeed,i=this.speed===0?0:this.speed<=1?.55:H(r,.1,Au.visualSpeedCap),a=e*(this.player.active?1:i);if(this.speed>0){t.advance(n),this.flora.secrete(n,t);let e=Math.max(1,Math.ceil(a/.034));for(let t=0;t<e;t++)this.colony.update(a/e,n/e),this.danceViz.update(a/e)}this.flora.refresh(t.dayOfYear),this._ct=(this._ct||0)+e,this.comb.dirty&&this._ct>.25&&(this.comb.refresh(),this._ct=0),this.player.update(e),this.updateCamera(e);let o=this.camera,s=this.player.active?this.player.bee:this.director.active?null:this.followMode?this.follow:null,c=this.player.active?this.player.bee.pos:this.controls.target,l=o.position.distanceTo(c);o.near=H(l*.012,.06,2.2),o.far=42e3,o.updateProjectionMatrix(),o.updateMatrixWorld(),K.uBeeVis.value=Yu(K.uBeeVis.value,this.player.active&&this.player.vision?1:0,6,e),K.uBeeVis.value<.002&&(K.uBeeVis.value=0),t.update(e,{camera:o,focus:c,dist:Math.max(l,this.player.active?90:0),hive:this.hive}),this.grass.update(o,c),this.flora.draw(o),this.weather.update(this.elapsed,e,t,o,this.H);let u=this.beeRenderer;u.uFlap.value=this.speed===0?0:this.speed<=1&&!this.player.active?7.3:31.7,u.uShutter.value=Yu(u.uShutter.value,this.speed<=1&&!this.player.active?.55:1,3,e),u.begin(o,this.player.active?e:Math.min(a,.08),this.H);for(let e of this.colony.bees)e.removed||u.push(e);for(let e of this.colony.wildDrones)e.removed||u.push(e);let d=this.colony.threat;if(d?.alive){let t=this.hornet;t.pos.copy(d.pos),d.vel.lengthSq()>1&&t.quat.slerp(new Rt().setFromRotationMatrix(new I().lookAt(d.vel.clone().normalize(),new F,new F(0,1,0))),H(e*6,0,1)),u.push(t)}u.end(),this.overlays.update(e,(this.followMode||this.hud.selected)&&this.hud.selected||s);let f=this.pipe;f.wantAF=!this.director.active&&!this.player.active&&!this.followMode;let p=f.wantAF&&f.afDepth>0?H(f.afDepth,l*.45,l*2.2):l;f.focus=Yu(f.focus,p,this.camTween||this.director.active?12:8,e),(f.focus>l*2.6||f.focus<l*.35)&&(f.focus=l),f.aperture=Yu(f.aperture,this.apWant*this.apScale,3,e),f.exposure=Yu(f.exposure,t.exposure,2.5,e),this.elapsed<1&&(f.exposure=t.exposure),f.haze=t.haze,f.mist=t.mist,f.night=t.night,f.rayStrength=(1-t.cloud*.6)*(1-t.rain);let m=f.final.uniforms,h=document.body.classList.contains(`film`);m.uLetter.value=Yu(m.uLetter.value,h?.105:0,3,e),m.uFade.value=this.director.active?.06+.94*this.director.fade:Yu(m.uFade.value,1,6,e),this._gpuBegin(),f.render(this.scene,o),this._gpuEnd(),this.hud.update(e,this.colony,t,this.flora),this.audio.update(e,{cam:o,env:t,bees:this.colony.bees,hivePos:this._hp||=new F(...B.origin).add(new F(0,16,8)),pop:this.colony.bees.length,player:this.player.active?this.player:null,speed:this.speed})}};