(()=>{var Ge=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var ap=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function op(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function cp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Or(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Dd(){let i=Or("canvas");return i.style.display="block",i}function kr(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function Ld(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ie(...i){i=Ld(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function se(...i){i=Ld(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ui(...i){let t=i.join(" ");t in hu||(hu[t]=!0,ie(...i))}function Ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Fi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function wh(i,t){return(i%t+t)%t}function hp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function up(i,t,e){return i!==t?(e-i)/(t-i):0}function Dr(i,t,e){return(1-e)*i+e*t}function dp(i,t,e,n){return Dr(i,t,1-Math.exp(-e*n))}function fp(i,t=1){return t-Math.abs(wh(i,t*2)-t)}function pp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function mp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function gp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ap(i,t){return i+Math.random()*(t-i)}function _p(i){return i*(.5-Math.random())}function xp(i){i!==void 0&&(uu=i);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function vp(i){return i*Pr}function yp(i){return i*$s}function Sp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function bp(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ra(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),A=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*A,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*A,o*c);break;case"ZYZ":i.set(l*A,l*f,o*h,o*c);break;default:ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Th(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ch(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Ep(){let i={enabled:!0,workingColorSpace:Fr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Ci(s.r),s.g=Ci(s.g),s.b=Ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fr]:{primaries:t,whitePoint:n,transfer:Br,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:fu,fromXYZ:pu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),i}function Ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function bc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ie("Texture: Unable to serialize Texture."),{})}function Cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Fc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hs.fromArray(i,r);let o=s.x*Math.abs(hs.x)+s.y*Math.abs(hs.y)+s.z*Math.abs(hs.z),l=t.dot(hs),c=e.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function bu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Fi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Gp(i,t,e,n,s,r,a,o){let l;if(t.side===Ve?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pi,o),l===null)return null;uo.copy(o),uo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(uo);return c<e.near||c>e.far?null:{distance:c,point:uo.clone(),object:i}}function fo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,so),i.getVertexAttribute("position",l,ro),i.getVertexAttribute("position",c,ao);let h=Gp(i,t,e,n,so,ro,ao,Ru);if(h){let d=new I;Gr.getBarycoord(Ru,so,ro,ao,d),s&&(i.getVertexAttribute("uv",o,oo),i.getVertexAttribute("uv",l,lo),i.getVertexAttribute("uv",c,co),h.uv=new ut().addScaledVector(oo,d.x).addScaledVector(lo,d.y).addScaledVector(co,d.z)),r&&(i.getVertexAttribute("uv1",o,oo),i.getVertexAttribute("uv1",l,lo),i.getVertexAttribute("uv1",c,co),h.uv1=new ut().addScaledVector(oo,d.x).addScaledVector(lo,d.y).addScaledVector(co,d.z)),a&&(i.getVertexAttribute("normal",o,wu),i.getVertexAttribute("normal",l,Tu),i.getVertexAttribute("normal",c,Cu),h.normal=new I().addScaledVector(wu,d.x).addScaledVector(Tu,d.y).addScaledVector(Cu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Gr.getNormal(so,ro,ao,u.normal),h.face=u,h.barycoord=d}return h}function go(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Vo.fromBufferAttribute(o,s),Wo.fromBufferAttribute(o,r),e.distanceSqToSegment(Vo,Wo,Gc,Du)>n)return;Gc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Gc);if(!(c<t.near||c>t.far))return{distance:c,point:Du.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Fu(i,t,e,n,s,r,a){let o=Zc.distanceSqToPoint(i);if(o<e){let l=new I;Zc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Rh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function ku(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wp(i,t){let e=1-i;return e*e*t}function qp(i,t){return 2*(1-i)*i*t}function Xp(i,t){return i*i*t}function Lr(i,t,e,n){return Wp(i,t)+qp(i,e)+Xp(i,n)}function jp(i,t){let e=1-i;return e*e*e*t}function Jp(i,t){let e=1-i;return 3*e*e*i*t}function Yp(i,t){return 3*(1-i)*i*i*t}function Kp(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return jp(i,t)+Jp(i,e)+Yp(i,n)+Kp(i,s)}function Qp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Bd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=nm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],A=i[u+1];f<o&&(o=f),A<l&&(l=A),f>h&&(h=f),A>d&&(d=A)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return ea(r,a,e,o,l,c,0),a}function Bd(i,t,e,n,s){let r;if(s===fm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=zu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=zu(a/n|0,i[a],i[a+1],r);return r&&ar(r,r.next)&&(ia(r),r=r.next),r}function vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ar(e,e.next)||Ne(e.prev,e,e.next)===0)){if(ia(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ea(i,t,e,n,s,r,a){if(!i)return;!a&&r&&om(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?$p(i,n,s,r):Zp(i)){t.push(l.i,i.i,c.i),ia(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=tm(vs(i),t),ea(i,t,e,n,s,r,2)):a===2&&em(i,t,e,n,s,r):ea(vs(i),t,e,n,s,r,1);break}}}function Zp(i){let t=i.prev,e=i,n=i.next;if(Ne(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=u&&A.y>=d&&A.y<=f&&Ir(s,o,r,l,a,c,A.x,A.y)&&Ne(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function $p(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),A=Math.min(h,d,u),_=Math.max(o,l,c),p=Math.max(h,d,u),g=$c(f,A,t,e,n),S=$c(_,p,t,e,n),w=i.prevZ,x=i.nextZ;for(;w&&w.z>=g&&x&&x.z<=S;){if(w.x>=f&&w.x<=_&&w.y>=A&&w.y<=p&&w!==s&&w!==a&&Ir(o,h,l,d,c,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0||(w=w.prevZ,x.x>=f&&x.x<=_&&x.y>=A&&x.y<=p&&x!==s&&x!==a&&Ir(o,h,l,d,c,u,x.x,x.y)&&Ne(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;w&&w.z>=g;){if(w.x>=f&&w.x<=_&&w.y>=A&&w.y<=p&&w!==s&&w!==a&&Ir(o,h,l,d,c,u,w.x,w.y)&&Ne(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;x&&x.z<=S;){if(x.x>=f&&x.x<=_&&x.y>=A&&x.y<=p&&x!==s&&x!==a&&Ir(o,h,l,d,c,u,x.x,x.y)&&Ne(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function tm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ar(n,s)&&kd(n,e,e.next,s)&&na(n,s)&&na(s,n)&&(t.push(n.i,e.i,s.i),ia(e),ia(e.next),e=i=s),e=e.next}while(e!==i);return vs(e)}function em(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&hm(a,o)){let l=zd(a,o);a=vs(a,a.next),l=vs(l,l.next),ea(a,t,e,n,s,r,0),ea(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function nm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Bd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(cm(c))}s.sort(im);for(let r=0;r<s.length;r++)e=sm(s[r],e);return e}function im(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function sm(i,t){let e=rm(i,t);if(!e)return t;let n=zd(e,i);return vs(n,n.next),vs(e,e.next)}function rm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ar(i,e))return e;do{if(ar(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Od(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);na(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&am(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function am(i,t){return Ne(i.prev,i,t.prev)<0&&Ne(t.next,i,i.next)<0}function om(i,t,e,n){let s=i;do s.z===0&&(s.z=$c(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,lm(s)}function lm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $c(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Od(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ir(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Od(i,t,e,n,s,r,a,o)}function hm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!um(i,t)&&(na(i,t)&&na(t,i)&&dm(i,t)&&(Ne(i.prev,i,t.prev)||Ne(i,t.prev,t))||ar(i,t)&&Ne(i.prev,i,i.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ar(i,t){return i.x===t.x&&i.y===t.y}function kd(i,t,e,n){let s=vo(Ne(i,t,e)),r=vo(Ne(i,t,n)),a=vo(Ne(e,n,i)),o=vo(Ne(e,n,t));return!!(s!==r&&a!==o||s===0&&xo(i,e,t)||r===0&&xo(i,n,t)||a===0&&xo(e,i,n)||o===0&&xo(e,t,n))}function xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function um(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&kd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function na(i,t){return Ne(i.prev,i,i.next)<0?Ne(i,t,i.next)>=0&&Ne(i,i.prev,t)>=0:Ne(i,t,i.prev)<0||Ne(i,i.next,t)<0}function dm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zd(i,t){let e=th(i.i,i.x,i.y),n=th(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zu(i,t,e,n){let s=th(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function th(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function fm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Hu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function mm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Vu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Wu(s))s.isRenderTargetTexture?(ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Wu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function gn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Wu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function gm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function yo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Hd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function xm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function vm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Hd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=xm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function qu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Xu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function ym(){this._document.hidden===!1&&this.reset()}function Zu(i,t){return i.distance-t.distance}function sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)sh(r[a],t,e,!0)}}function Lh(i,t,e,n){let s=Dm(n);switch(e){case _h:return i*t;case vh:return i*t/s.components*s.byteLength;case ml:return i*t/s.components*s.byteLength;case is:return i*t*2/s.components*s.byteLength;case gl:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case ba:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:case wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case yl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Sl:case bl:case El:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ml:case Ta:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ql:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ca:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dm(i){switch(i){case Tn:case ph:return{byteLength:1,components:1};case fr:case mh:case sn:return{byteLength:2,components:1};case fl:case pl:return{byteLength:2,components:4};case ii:case dl:case Wn:return{byteLength:4,components:1};case gh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var $i,ts,td,ah,ed,bs,nd,dr,pi,Ve,mn,Li,es,Ms,oh,lh,id,Es,sd,rd,ad,od,ld,cd,hd,ud,ch,hh,dd,fd,pd,md,gd,Ad,_d,xd,vd,Co,Ro,Io,Ks,Po,Do,Lo,Uo,uh,yd,Sd,mi,ma,ga,Aa,ws,_a,xa,va,dh,Ui,ns,ya,Sa,ps,hi,No,Fe,ul,fh,yn,bd,Ts,Tn,ph,mh,fr,dl,ii,Wn,sn,fl,pl,Cs,gh,Ah,_h,xh,si,di,gi,vh,ml,is,gl,Al,ba,Ma,Ea,wa,_l,xl,vl,yl,Sl,bl,Ml,El,wl,Ta,Tl,Cl,Rl,Il,Pl,Dl,Ll,Ul,Nl,Fl,Bl,Ol,kl,zl,Hl,Gl,Vl,Wl,ql,Xl,Ca,jl,Nr,Fo,wo,Jc,Yc,Kc,Qc,Md,Jl,Ed,Ni,tn,Fr,Br,Se,To,wd,Td,Cd,Rd,yh,Id,Pd,Sh,bh,Mh,Eh,zn,Qs,lp,hu,Zs,Nd,ei,un,uu,Pr,$s,je,ut,Dn,I,yc,du,ue,Sc,fu,pu,xe,Us,Bo,wp,tr,Tp,Mc,Sn,be,Oo,Xe,zr,ko,Te,Ns,Qn,Cp,Rp,zi,ja,In,mu,gu,Ri,er,Ip,Au,Fs,bi,Ja,Er,Pp,Dp,_u,xu,vu,yu,Lp,Bs,Ec,wc,Tc,pn,Ue,Up,nr,Fd,Zn,ls,$t,dn,Hr,ms,$n,Mi,Rc,Ei,Os,ks,Su,Ic,Pc,Dc,Lc,Uc,Nc,Gr,Ln,wi,ti,Ya,zs,Hs,Gs,Hi,Gi,cs,wr,Ka,Qa,hs,Np,We,Za,Fp,vn,Vr,Wr,he,Bp,Tr,Bc,Hn,Op,kn,Oc,Vs,Pn,Cr,li,$a,to,Ee,zo,xn,ni,kc,kp,zp,fn,Hp,fi,Ti,zc,eo,no,Ii,Be,Mu,us,io,Eu,so,ro,ao,wu,Tu,Cu,oo,lo,co,Hc,ho,Ru,uo,ze,Ho,ds,Vp,po,Wi,Iu,Go,Pi,Vo,Wo,Pu,Rr,mo,Gc,Du,qo,Lu,Uu,qi,Xi,Nu,Zc,Ao,_o,gs,qr,As,Di,Xr,jr,wn,ir,Gn,_s,Jr,Un,sr,Xo,Bu,Ou,Vc,Wc,qc,rr,Yr,jo,Kr,Jo,Qr,Zr,$r,Yo,Ko,ta,xs,eh,fs,or,pm,lr,sa,nn,ji,Vn,Ze,ra,aa,qn,Am,_m,He,cr,Nn,Qo,Zo,Ji,$o,tl,el,nl,Fn,Yi,il,sl,rl,oa,Ki,al,ol,Gd,ll,la,ys,Xc,ju,Ju,cl,So,bo,ci,ca,Vi,Yu,Ku,en,Ss,nh,Qi,ha,Zi,qs,Xs,hr,hl,ua,Ph,Sm,Dh,bm,Mm,Em,wm,Tm,Cm,Rm,Mo,ih,Le,sx,Qu,da,ur,rh,$u,Eo,js,Js,jc,Im,Pm,fa,pa,Uh=Ge(()=>{$i={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ts={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},td=0,ah=1,ed=2,bs=1,nd=2,dr=3,pi=0,Ve=1,mn=2,Li=0,es=1,Ms=2,oh=3,lh=4,id=5,Es=100,sd=101,rd=102,ad=103,od=104,ld=200,cd=201,hd=202,ud=203,ch=204,hh=205,dd=206,fd=207,pd=208,md=209,gd=210,Ad=211,_d=212,xd=213,vd=214,Co=0,Ro=1,Io=2,Ks=3,Po=4,Do=5,Lo=6,Uo=7,uh=0,yd=1,Sd=2,mi=0,ma=1,ga=2,Aa=3,ws=4,_a=5,xa=6,va=7,dh=300,Ui=301,ns=302,ya=303,Sa=304,ps=1e3,hi=1001,No=1002,Fe=1003,ul=1004,fh=1005,yn=1006,bd=1007,Ts=1008,Tn=1009,ph=1010,mh=1011,fr=1012,dl=1013,ii=1014,Wn=1015,sn=1016,fl=1017,pl=1018,Cs=1020,gh=35902,Ah=35899,_h=1021,xh=1022,si=1023,di=1026,gi=1027,vh=1028,ml=1029,is=1030,gl=1031,Al=1033,ba=33776,Ma=33777,Ea=33778,wa=33779,_l=35840,xl=35841,vl=35842,yl=35843,Sl=36196,bl=37492,Ml=37496,El=37488,wl=37489,Ta=37490,Tl=37491,Cl=37808,Rl=37809,Il=37810,Pl=37811,Dl=37812,Ll=37813,Ul=37814,Nl=37815,Fl=37816,Bl=37817,Ol=37818,kl=37819,zl=37820,Hl=37821,Gl=36492,Vl=36494,Wl=36495,ql=36283,Xl=36284,Ca=36285,jl=36286,Nr=2300,Fo=2301,wo=2302,Jc=2303,Yc=2400,Kc=2401,Qc=2402,Md=3200,Jl=0,Ed=1,Ni="",tn="srgb",Fr="srgb-linear",Br="linear",Se="srgb",To=7680,wd=519,Td=512,Cd=513,Rd=514,yh=515,Id=516,Pd=517,Sh=518,bh=519,Mh=35044,Eh="300 es",zn=2e3,Qs=2001;lp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(lp.Float16Array=Float16Array);hu={},Zs=null;Nd={[Co]:Co,[Io]:Lo,[Po]:Po,[Ks]:Do,[Ro]:Ro,[Lo]:Io,[Uo]:Uo,[Do]:Ks},ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],uu=1234567,Pr=Math.PI/180,$s=180/Math.PI;je={DEG2RAD:Pr,RAD2DEG:$s,generateUUID:Fi,clamp:ce,euclideanModulo:wh,mapLinear:hp,inverseLerp:up,lerp:Dr,damp:dp,pingpong:fp,smoothstep:pp,smootherstep:mp,randInt:gp,randFloat:Ap,randFloatSpread:_p,seededRandom:xp,degToRad:vp,radToDeg:yp,isPowerOfTwo:Sp,ceilPowerOfTwo:bp,floorPowerOfTwo:Ra,setQuaternionFromProperEuler:Mp,normalize:Ch,denormalize:Th},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Dn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],A=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==A){let p=l*u+c*f+h*A+d*_;p<0&&(u=-u,f=-f,A=-A,_=-_,p=-p);let g=1-o;if(p<.9995){let S=Math.acos(p),w=Math.sin(S);g=Math.sin(g*S)/w,o=Math.sin(o*S)/w,l=l*g+u*o,c=c*g+f*o,h=h*g+A*o,d=d*g+_*o}else{l=l*g+u*o,c=c*g+f*o,h=h*g+A*o,d=d*g+_*o;let S=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=S,c*=S,h*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],A=r[a+3];return t[e]=o*A+h*d+l*f-c*u,t[e+1]=l*A+h*u+c*d-o*f,t[e+2]=c*A+h*f+o*u-l*d,t[e+3]=h*A-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),A=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*A,this._y=c*f*d-u*h*A,this._z=c*h*A+u*f*d,this._w=c*h*d-u*f*A;break;case"YXZ":this._x=u*h*d+c*f*A,this._y=c*f*d-u*h*A,this._z=c*h*A-u*f*d,this._w=c*h*d+u*f*A;break;case"ZXY":this._x=u*h*d-c*f*A,this._y=c*f*d+u*h*A,this._z=c*h*A+u*f*d,this._w=c*h*d-u*f*A;break;case"ZYX":this._x=u*h*d-c*f*A,this._y=c*f*d+u*h*A,this._z=c*h*A-u*f*d,this._w=c*h*d+u*f*A;break;case"YZX":this._x=u*h*d+c*f*A,this._y=c*f*d+u*h*A,this._z=c*h*A-u*f*d,this._w=c*h*d-u*f*A;break;case"XZY":this._x=u*h*d-c*f*A,this._y=c*f*d-u*h*A,this._z=c*h*A+u*f*d,this._w=c*h*d+u*f*A;break;default:ie("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yc.copy(this).projectOnVector(t),this.sub(yc)}reflect(t){return this.sub(yc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yc=new I,du=new Dn,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],A=n[8],_=s[0],p=s[3],g=s[6],S=s[1],w=s[4],x=s[7],C=s[2],M=s[5],m=s[8];return r[0]=a*_+o*S+l*C,r[3]=a*p+o*w+l*M,r[6]=a*g+o*x+l*m,r[1]=c*_+h*S+d*C,r[4]=c*p+h*w+d*M,r[7]=c*g+h*x+d*m,r[2]=u*_+f*S+A*C,r[5]=u*p+f*w+A*M,r[8]=u*g+f*x+A*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,A=e*d+n*u+s*f;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/A;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sc.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sc.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Sc=new ue,fu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);xe=Ep();Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Or("canvas")),Us.width=t.width,Us.height=t.height;let s=Us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Or("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ci(e[n]/255)*255):e[n]=Ci(e[n]);return{data:e,width:t.width,height:t.height}}else return ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(bc(s[a].image)):r.push(bc(s[a]))}else r=bc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};Tp=0,Mc=new I,Sn=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=hi,s=hi,r=yn,a=Ts,o=si,l=Tn,c=i.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Fi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ie(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ps:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case No:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ps:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case No:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=dh;Sn.DEFAULT_ANISOTROPY=1;be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],A=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(A-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(A+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,x=(f+1)/2,C=(g+1)/2,M=(h+u)/4,m=(d+_)/4,b=(A+p)/4;return w>x&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=m/n):x>C?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=b/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-A)*(p-A)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(p-A)/S,this.y=(d-_)/S,this.z=(u-h)/S,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Oo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},zr=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ko=class extends Sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,A,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,A,_,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,A,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=A,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,A=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+A*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=A+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,A=c*h,_=c*d;e[0]=u+_*o,e[4]=A*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-A,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,A=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=A+f*o,e[1]=f+A*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,A=o*h,_=o*d;e[0]=l*h,e[4]=A*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-A,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,A=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=A*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+A,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,A=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-A,e[2]=A*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cp,t,Rp)}lookAt(t,e,n){let s=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),zi.crossVectors(n,In),zi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),zi.crossVectors(n,In)),zi.normalize(),ja.crossVectors(In,zi),s[0]=zi.x,s[4]=ja.x,s[8]=In.x,s[1]=zi.y,s[5]=ja.y,s[9]=In.y,s[2]=zi.z,s[6]=ja.z,s[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],A=n[2],_=n[6],p=n[10],g=n[14],S=n[3],w=n[7],x=n[11],C=n[15],M=s[0],m=s[4],b=s[8],L=s[12],E=s[1],P=s[5],U=s[9],N=s[13],G=s[2],V=s[6],W=s[10],O=s[14],Z=s[3],X=s[7],it=s[11],_t=s[15];return r[0]=a*M+o*E+l*G+c*Z,r[4]=a*m+o*P+l*V+c*X,r[8]=a*b+o*U+l*W+c*it,r[12]=a*L+o*N+l*O+c*_t,r[1]=h*M+d*E+u*G+f*Z,r[5]=h*m+d*P+u*V+f*X,r[9]=h*b+d*U+u*W+f*it,r[13]=h*L+d*N+u*O+f*_t,r[2]=A*M+_*E+p*G+g*Z,r[6]=A*m+_*P+p*V+g*X,r[10]=A*b+_*U+p*W+g*it,r[14]=A*L+_*N+p*O+g*_t,r[3]=S*M+w*E+x*G+C*Z,r[7]=S*m+w*P+x*V+C*X,r[11]=S*b+w*U+x*W+C*it,r[15]=S*L+w*N+x*O+C*_t,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],A=t[3],_=t[7],p=t[11],g=t[15],S=l*f-c*u,w=o*f-c*d,x=o*u-l*d,C=a*f-c*h,M=a*u-l*h,m=a*d-o*h;return e*(_*S-p*w+g*x)-n*(A*S-p*C+g*M)+s*(A*w-_*C+g*m)-r*(A*x-_*M+p*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],A=t[12],_=t[13],p=t[14],g=t[15],S=e*o-n*a,w=e*l-s*a,x=e*c-r*a,C=n*l-s*o,M=n*c-r*o,m=s*c-r*l,b=h*_-d*A,L=h*p-u*A,E=h*g-f*A,P=d*p-u*_,U=d*g-f*_,N=u*g-f*p,G=S*N-w*U+x*P+C*E-M*L+m*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/G;return t[0]=(o*N-l*U+c*P)*V,t[1]=(s*U-n*N-r*P)*V,t[2]=(_*m-p*M+g*C)*V,t[3]=(u*M-d*m-f*C)*V,t[4]=(l*E-a*N-c*L)*V,t[5]=(e*N-s*E+r*L)*V,t[6]=(p*x-A*m-g*w)*V,t[7]=(h*m-u*x+f*w)*V,t[8]=(a*U-o*E+c*b)*V,t[9]=(n*E-e*U-r*b)*V,t[10]=(A*M-_*x+g*S)*V,t[11]=(d*x-h*M-f*S)*V,t[12]=(o*L-a*P-l*b)*V,t[13]=(e*P-n*L+s*b)*V,t[14]=(_*w-A*C-p*S)*V,t[15]=(h*C-d*w+u*S)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,A=r*d,_=a*h,p=a*d,g=o*d,S=l*c,w=l*h,x=l*d,C=n.x,M=n.y,m=n.z;return s[0]=(1-(_+g))*C,s[1]=(f+x)*C,s[2]=(A-w)*C,s[3]=0,s[4]=(f-x)*M,s[5]=(1-(u+g))*M,s[6]=(p+S)*M,s[7]=0,s[8]=(A+w)*m,s[9]=(p-S)*m,s[10]=(1-(u+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ns.set(s[0],s[1],s[2]).length(),o=Ns.set(s[4],s[5],s[6]).length(),l=Ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Qn.copy(this);let c=1/a,h=1/o,d=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,e.setFromRotationMatrix(Qn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),A,_;if(l)A=r/(a-r),_=a*r/(a-r);else if(o===zn)A=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)A=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),A,_;if(l)A=1/(a-r),_=a/(a-r);else if(o===zn)A=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)A=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=A,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ns=new I,Qn=new Te,Cp=new I(0,0,0),Rp=new I(1,1,1),zi=new I,ja=new I,In=new I,mu=new Te,gu=new Dn,Ri=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return mu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gu.setFromEuler(this),this.setFromQuaternion(gu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ri.DEFAULT_ORDER="XYZ";er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,Au=new I,Fs=new Dn,bi=new Te,Ja=new I,Er=new I,Pp=new I,Dp=new Dn,_u=new I(1,0,0),xu=new I(0,1,0),vu=new I(0,0,1),yu={type:"added"},Lp={type:"removed"},Bs={type:"childadded",child:null},Ec={type:"childremoved",child:null},wc=!0,Tc=!0,pn=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new Ri,n=new Dn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ue}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=wc,this.matrixWorldAutoUpdate=Tc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(t,e){return Fs.setFromAxisAngle(t,e),this.quaternion.premultiply(Fs),this}rotateX(t){return this.rotateOnAxis(_u,t)}rotateY(t){return this.rotateOnAxis(xu,t)}rotateZ(t){return this.rotateOnAxis(vu,t)}translateOnAxis(t,e){return Au.copy(t).applyQuaternion(this.quaternion),this.position.add(Au.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_u,t)}translateY(t){return this.translateOnAxis(xu,t)}translateZ(t){return this.translateOnAxis(vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ja.copy(t):Ja.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Er,Ja,this.up):bi.lookAt(Ja,Er,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(bi),this.quaternion.premultiply(Fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Lp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Dp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),A=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),A.length>0&&(n.nodes=A)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tc=t}};pn.DEFAULT_UP=new I(0,1,0);Ue=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Up={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,A=.005;c.inputState.pinching&&u>f+A?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-A&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Up)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ls={h:0,s:0,l:0};$t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=tn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=wh(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Cc(a,r,t+1/3),this.g=Cc(a,r,t),this.b=Cc(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=tn){function n(r){r!==void 0&&parseFloat(r)<1&&ie("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ie("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ie("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=tn){let n=Fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ie("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=tn){return xe.workingToColorSpace(dn.copy(this),t),Math.round(ce(dn.r*255,0,255))*65536+Math.round(ce(dn.g*255,0,255))*256+Math.round(ce(dn.b*255,0,255))}getHexString(t=tn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=tn){xe.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==tn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ls),Zn.s===0&&(Zn.h=ls.h),ls.s===0&&(ls.h=Zn.h);let n=Dr(Zn.h,ls.h,e),s=Dr(Zn.s,ls.s,e),r=Dr(Zn.l,ls.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new $t;$t.NAMES=Fd;Hr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ri,this.environmentIntensity=1,this.environmentRotation=new Ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},$n=new I,Mi=new I,Rc=new I,Ei=new I,Os=new I,ks=new I,Su=new I,Ic=new I,Pc=new I,Dc=new I,Lc=new be,Uc=new be,Nc=new be,Gr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),$n.subVectors(t,e),s.cross($n);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){$n.subVectors(s,e),Mi.subVectors(n,e),Rc.subVectors(t,e);let a=$n.dot($n),o=$n.dot(Mi),l=$n.dot(Rc),c=Mi.dot(Mi),h=Mi.dot(Rc),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,A=(a*h-o*l)*u;return r.set(1-f-A,A,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Lc.setScalar(0),Uc.setScalar(0),Nc.setScalar(0),Lc.fromBufferAttribute(t,e),Uc.fromBufferAttribute(t,n),Nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Lc,r.x),a.addScaledVector(Uc,r.y),a.addScaledVector(Nc,r.z),a}static isFrontFacing(t,e,n,s){return $n.subVectors(n,e),Mi.subVectors(t,e),$n.cross(Mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $n.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),$n.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),ks.subVectors(r,n),Ic.subVectors(t,n);let l=Os.dot(Ic),c=ks.dot(Ic);if(l<=0&&c<=0)return e.copy(n);Pc.subVectors(t,s);let h=Os.dot(Pc),d=ks.dot(Pc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Os,a);Dc.subVectors(t,r);let f=Os.dot(Dc),A=ks.dot(Dc);if(A>=0&&f<=A)return e.copy(r);let _=f*c-l*A;if(_<=0&&c>=0&&A<=0)return o=c/(c-A),e.copy(n).addScaledVector(ks,o);let p=h*A-f*d;if(p<=0&&d-h>=0&&f-A>=0)return Su.subVectors(r,s),o=(d-h)/(d-h+(f-A)),e.copy(s).addScaledVector(Su,o);let g=1/(p+_+u);return a=_*g,o=u*g,e.copy(n).addScaledVector(Os,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ln=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wr),Ka.subVectors(this.max,wr),zs.subVectors(t.a,wr),Hs.subVectors(t.b,wr),Gs.subVectors(t.c,wr),!Fc(Np,zs,Hs,Gs,Ka)))return!1;Hi.subVectors(Hs,zs),Gi.subVectors(Gs,Hs),cs.subVectors(zs,Gs);let e=[0,-Hi.z,Hi.y,0,-Gi.z,Gi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Gi.z,0,-Gi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Gi.y,Gi.x,0,-cs.y,cs.x,0];return Fc(e,zs,Hs,Gs,Ka)?(Qa.crossVectors(Hi,Gi),e=[Qa.x,Qa.y,Qa.z],Fc(e,zs,Hs,Gs,Ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},wi=[new I,new I,new I,new I,new I,new I,new I,new I],ti=new I,Ya=new Ln,zs=new I,Hs=new I,Gs=new I,Hi=new I,Gi=new I,cs=new I,wr=new I,Ka=new I,Qa=new I,hs=new I,Np=[1,0,0,0,1,0,0,0,1];We=new I,Za=new ut,Fp=0,vn=class extends ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ch(t,this.array)}},Vr=class extends vn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Wr=class extends vn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},he=class extends vn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Bp=new Ln,Tr=new I,Bc=new I,Hn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Bp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Bc)),this.expandByPoint(Tr.copy(t.center).sub(Bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Op=0,kn=new Te,Oc=new pn,Vs=new I,Pn=new Ln,Cr=new Ln,li=new I,$a=new I,to=new I,Ee=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(op(t)?Wr:Vr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return kn.makeRotationFromQuaternion(t),this.applyMatrix4(kn),this}rotateX(t){return kn.makeRotationX(t),this.applyMatrix4(kn),this}rotateY(t){return kn.makeRotationY(t),this.applyMatrix4(kn),this}rotateZ(t){return kn.makeRotationZ(t),this.applyMatrix4(kn),this}translate(t,e,n){return kn.makeTranslation(t,e,n),this.applyMatrix4(kn),this}scale(t,e,n){return kn.makeScale(t,e,n),this.applyMatrix4(kn),this}lookAt(t){return Oc.lookAt(t),Oc.updateMatrix(),this.applyMatrix4(Oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Pn.setFromBufferAttribute(r),this.morphTargetsRelative?($a.addVectors(this.boundingBox.min,Pn.min),to.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint($a),this.boundingBox.expandByPoint(to)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Pn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?($a.addVectors(Pn.min,Cr.min),to.addVectors(Pn.max,Cr.max),Pn.expandByPoint($a),Pn.expandByPoint(to)):(Pn.expandByPoint(Cr.min),Pn.expandByPoint(Cr.max))}Pn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)li.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(li));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)li.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(t,c),li.add(Vs)),s=Math.max(s,n.distanceToSquared(li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new vn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let h=new I,d=new I,u=new I,f=new ut,A=new ut,_=new ut,p=new I,g=new I;function S(L,E,P){c[L]=c[E]=c[P]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,E),u.fromBufferAttribute(n,P),f.fromBufferAttribute(r,L),A.fromBufferAttribute(r,E),_.fromBufferAttribute(r,P),d.sub(h),u.sub(h),A.sub(f),_.sub(f);let U=1/(A.x*_.y-_.x*A.y);isFinite(U)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-A.y).multiplyScalar(U),g.copy(u).multiplyScalar(A.x).addScaledVector(d,-_.x).multiplyScalar(U),o[L].add(p),o[E].add(p),o[P].add(p),l[L].add(g),l[E].add(g),l[P].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,E=w.length;L<E;++L){let P=w[L],U=P.start,N=P.count;for(let G=U,V=Math.min(t.count,U+N);G<V;G+=3)S(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let x=new I,C=new I,M=new I,m=new I;function b(L){M.fromBufferAttribute(s,L),m.copy(M);let E=o[L];x.copy(E),x.sub(M.multiplyScalar(M.dot(E))).normalize(),x.lengthSq()===0&&(Math.abs(m.x)<.9?x.set(1,0,0):x.set(0,1,0),x.crossVectors(m,x).normalize()),C.crossVectors(m,E);let U=C.dot(l[L])<0?-1:1;a.setXYZW(L,x.x,x.y,x.z,U)}for(let L=0,E=n.count;L<E;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new vn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let A=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,A),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,A),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(A,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)li.fromBufferAttribute(t,e),li.normalize(),t.setXYZ(e,li.x,li.y,li.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,A=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)u[A++]=c[f++]}return new vn(u,h,d)}if(this.index===null)return ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mh,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};xn=new I,ni=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){kr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new vn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){kr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Th(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ch(t,this.data.array)}},kc=new I,kp=new I,zp=new ue,fn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kc.subVectors(n,e).cross(kp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||zp.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Hp=0,fi=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=es,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ch,this.blendDst=hh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=To,this.stencilZFail=To,this.stencilZPass=To,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ie(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ie(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ti=new I,zc=new I,eo=new I,no=new I,Ii=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ti)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ti.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ti.copy(this.origin).addScaledVector(this.direction,e),Ti.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zc.copy(t).add(e).multiplyScalar(.5),eo.copy(e).sub(t).normalize(),no.copy(this.origin).sub(zc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(eo),o=no.dot(this.direction),l=-no.dot(eo),c=no.lengthSq(),h=Math.abs(1-a*a),d,u,f,A;if(h>0)if(d=a*l-o,u=a*o-l,A=r*h,d>=0)if(u>=-A)if(u<=A){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-A?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=A?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zc).addScaledVector(eo,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ti.subVectors(t.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ti)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,A=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,S=n.y-a.y,w=n.z-a.z,x=Math.abs(l),C=Math.abs(c),M=Math.abs(h),m,b,L,E,P,U,N,G,V,W,O,Z;if(x>=C&&x>=M?(L=l,U=d,V=A,Z=g,l>=0?(m=c,b=h,E=u,P=f,N=_,G=p,W=S,O=w):(m=h,b=c,E=f,P=u,N=p,G=_,W=w,O=S)):C>=M?(L=c,U=u,V=_,Z=S,c>=0?(m=h,b=l,E=f,P=d,N=p,G=A,W=w,O=g):(m=l,b=h,E=d,P=f,N=A,G=p,W=g,O=w)):(L=h,U=f,V=p,Z=w,h>=0?(m=l,b=c,E=d,P=u,N=A,G=_,W=g,O=S):(m=c,b=l,E=u,P=d,N=_,G=A,W=S,O=g)),L===0)return null;let X=m/L,it=b/L,_t=1/L,Pt=E-X*U,Vt=P-it*U,et=N-X*V,Et=G-it*V,zt=W-X*Z,nt=O-it*Z,lt=zt*Et-nt*et,j=Pt*nt-Vt*zt,Mt=et*Vt-Et*Pt;if(s){if(lt<0||j<0||Mt<0)return null}else if((lt<0||j<0||Mt<0)&&(lt>0||j>0||Mt>0))return null;let ct=lt+j+Mt;if(ct===0)return null;let kt=_t*(lt*U+j*V+Mt*Z);return(ct>0?kt<0:kt>0)?null:this.at(kt/ct,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Mu=new Te,us=new Ii,io=new Hn,Eu=new I,so=new I,ro=new I,ao=new I,wu=new I,Tu=new I,Cu=new I,oo=new ut,lo=new ut,co=new ut,Hc=new be,ho=new be,Ru=new I,uo=new I,ze=class extends pn{constructor(t=new Ee,e=new Be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ho.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Hc.fromBufferAttribute(a[c],e),o?ho.addScaledVector(Hc,d):ho.addScaledVector(Hc.sub(n),d))}n.add(ho)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(r),us.copy(t.ray).recast(t.near),!(io.containsPoint(us.origin)===!1&&(us.intersectSphere(io,Eu)===null||us.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(Mu.copy(r).invert(),us.copy(t.ray).applyMatrix4(Mu),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,us)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let A=0,_=u.length;A<_;A++){let p=u[A],g=a[p.materialIndex],S=Math.max(p.start,f.start),w=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=S,C=w;x<C;x+=3){let M=o.getX(x),m=o.getX(x+1),b=o.getX(x+2);s=fo(this,g,t,n,c,h,d,M,m,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=A,g=_;p<g;p+=3){let S=o.getX(p),w=o.getX(p+1),x=o.getX(p+2);s=fo(this,a,t,n,c,h,d,S,w,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let A=0,_=u.length;A<_;A++){let p=u[A],g=a[p.materialIndex],S=Math.max(p.start,f.start),w=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let x=S,C=w;x<C;x+=3){let M=x,m=x+1,b=x+2;s=fo(this,g,t,n,c,h,d,M,m,b),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let A=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=A,g=_;p<g;p+=3){let S=p,w=p+1,x=p+2;s=fo(this,a,t,n,c,h,d,S,w,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Ho=class extends Sn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ds=new Hn,Vp=new ut(.5,.5),po=new I,Wi=class{constructor(t=new fn,e=new fn,n=new fn,s=new fn,r=new fn,a=new fn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],A=r[8],_=r[9],p=r[10],g=r[11],S=r[12],w=r[13],x=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,g-A,C-S).normalize(),s[1].setComponents(c+a,f+h,g+A,C+S).normalize(),s[2].setComponents(c+o,f+d,g+_,C+w).normalize(),s[3].setComponents(c-o,f-d,g-_,C-w).normalize(),n)s[4].setComponents(l,u,p,x).normalize(),s[5].setComponents(c-l,f-u,g-p,C-x).normalize();else if(s[4].setComponents(c-l,f-u,g-p,C-x).normalize(),e===zn)s[5].setComponents(c+l,f+u,g+p,C+x).normalize();else if(e===Qs)s[5].setComponents(l,u,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=Vp.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Iu=new Te,Go=class i{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Iu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(Iu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Wi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Pi=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Vo=new I,Wo=new I,Pu=new Te,Rr=new Ii,mo=new Hn,Gc=new I,Du=new I,qo=class extends pn{constructor(t=new Ee,e=new Pi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Vo.fromBufferAttribute(e,s-1),Wo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Vo.distanceTo(Wo);t.setAttribute("lineDistance",new he(n,1))}else ie("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;Pu.copy(s).invert(),Rr.copy(t.ray).applyMatrix4(Pu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),A=Math.min(h.count,a.start+a.count);for(let _=f,p=A-1;_<p;_+=c){let g=h.getX(_),S=h.getX(_+1),w=go(this,t,Rr,l,g,S,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(A-1),p=h.getX(f),g=go(this,t,Rr,l,_,p,A-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),A=Math.min(u.count,a.start+a.count);for(let _=f,p=A-1;_<p;_+=c){let g=go(this,t,Rr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=go(this,t,Rr,l,A-1,f,A-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Lu=new I,Uu=new I,qi=class extends qo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Lu.fromBufferAttribute(e,s),Uu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lu.distanceTo(Uu);t.setAttribute("lineDistance",new he(n,1))}else ie("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xi=class extends fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Nu=new Te,Zc=new Ii,Ao=new Hn,_o=new I,gs=class extends pn{constructor(t=new Ee,e=new Xi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ao.copy(n.boundingSphere),Ao.applyMatrix4(s),Ao.radius+=r,t.ray.intersectsSphere(Ao)===!1)return;Nu.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(Nu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let A=u,_=f;A<_;A++){let p=c.getX(A);_o.fromBufferAttribute(d,p),Fu(_o,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let A=u,_=f;A<_;A++)_o.fromBufferAttribute(d,A),Fu(_o,A,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};qr=class extends Sn{constructor(t=[],e=Ui,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},As=class extends Sn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Di=class extends Sn{constructor(t,e,n=ii,s,r,a,o=Fe,l=Fe,c,h=di,d=1){if(h!==di&&h!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xr=class extends Di{constructor(t,e=ii,n=Ui,s,r,a=Fe,o=Fe,l,c=di){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends Sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},wn=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;A("z","y","x",-1,-1,n,e,t,a,r,0),A("z","y","x",1,-1,n,e,-t,a,r,1),A("x","z","y",1,1,t,n,e,s,a,2),A("x","z","y",1,-1,t,n,-e,s,a,3),A("x","y","z",1,-1,t,e,n,s,r,4),A("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function A(_,p,g,S,w,x,C,M,m,b,L){let E=x/m,P=C/b,U=x/2,N=C/2,G=M/2,V=m+1,W=b+1,O=0,Z=0,X=new I;for(let it=0;it<W;it++){let _t=it*P-N;for(let Pt=0;Pt<V;Pt++){let Vt=Pt*E-U;X[_]=Vt*S,X[p]=_t*w,X[g]=G,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[g]=M>0?1:-1,h.push(X.x,X.y,X.z),d.push(Pt/m),d.push(1-it/b),O+=1}}for(let it=0;it<b;it++)for(let _t=0;_t<m;_t++){let Pt=u+_t+V*it,Vt=u+_t+V*(it+1),et=u+(_t+1)+V*(it+1),Et=u+(_t+1)+V*it;l.push(Pt,Vt,Et),l.push(Vt,et,Et),Z+=6}o.addGroup(f,Z,L),f+=Z,u+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ir=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ut;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Gn=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],A=0,_=[],p=n/2,g=0;S(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function S(){let x=new I,C=new I,M=0,m=(e-t)/n;for(let b=0;b<=r;b++){let L=[],E=b/r,P=E*(e-t)+t;for(let U=0;U<=s;U++){let N=U/s,G=N*l+o,V=Math.sin(G),W=Math.cos(G);C.x=P*V,C.y=-E*n+p,C.z=P*W,d.push(C.x,C.y,C.z),x.set(V,m,W).normalize(),u.push(x.x,x.y,x.z),f.push(N,1-E),L.push(A++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let E=_[L][b],P=_[L+1][b],U=_[L+1][b+1],N=_[L][b+1];(t>0||L!==0)&&(h.push(E,P,N),M+=3),(e>0||L!==r-1)&&(h.push(P,U,N),M+=3)}c.addGroup(g,M,0),g+=M}function w(x){let C=A,M=new ut,m=new I,b=0,L=x===!0?t:e,E=x===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,p*E,0),u.push(0,E,0),f.push(.5,.5),A++;let P=A;for(let U=0;U<=s;U++){let G=U/s*l+o,V=Math.cos(G),W=Math.sin(G);m.x=L*W,m.y=p*E,m.z=L*V,d.push(m.x,m.y,m.z),u.push(0,E,0),M.x=V*.5+.5,M.y=W*.5*E+.5,f.push(M.x,M.y),A++}for(let U=0;U<s;U++){let N=C+U,G=P+U;x===!0?h.push(G,G+1,N):h.push(G+1,G,N),b+=3}c.addGroup(g,b,x===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_s=class i extends Gn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Jr=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let w=new I,x=new I,C=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],x),f(e[M+2],C),l(w,x,C,S)}function l(S,w,x,C){let M=C+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let L=S.clone().lerp(x,b/M),E=w.clone().lerp(x,b/M),P=M-b;for(let U=0;U<=P;U++)U===0&&b===M?m[b][U]=L:m[b][U]=L.clone().lerp(E,U/P)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let E=Math.floor(L/2);L%2===0?(u(m[b][E+1]),u(m[b+1][E]),u(m[b][E])):(u(m[b][E+1]),u(m[b+1][E+1]),u(m[b+1][E]))}}function c(S){let w=new I;for(let x=0;x<r.length;x+=3)w.x=r[x+0],w.y=r[x+1],w.z=r[x+2],w.normalize().multiplyScalar(S),r[x+0]=w.x,r[x+1]=w.y,r[x+2]=w.z}function h(){let S=new I;for(let w=0;w<r.length;w+=3){S.x=r[w+0],S.y=r[w+1],S.z=r[w+2];let x=p(S)/2/Math.PI+.5,C=g(S)/Math.PI+.5;a.push(x,1-C)}A(),d()}function d(){for(let S=0;S<a.length;S+=6){let w=a[S+0],x=a[S+2],C=a[S+4],M=Math.max(w,x,C),m=Math.min(w,x,C);M>.9&&m<.1&&(w<.2&&(a[S+0]+=1),x<.2&&(a[S+2]+=1),C<.2&&(a[S+4]+=1))}}function u(S){r.push(S.x,S.y,S.z)}function f(S,w){let x=S*3;w.x=t[x+0],w.y=t[x+1],w.z=t[x+2]}function A(){let S=new I,w=new I,x=new I,C=new I,M=new ut,m=new ut,b=new ut;for(let L=0,E=0;L<r.length;L+=9,E+=6){S.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),x.set(r[L+6],r[L+7],r[L+8]),M.set(a[E+0],a[E+1]),m.set(a[E+2],a[E+3]),b.set(a[E+4],a[E+5]),C.copy(S).add(w).add(x).divideScalar(3);let P=p(C);_(M,E+0,S,P),_(m,E+2,w,P),_(b,E+4,x,P)}}function _(S,w,x,C){C<0&&S.x===1&&(a[w]=S.x-1),x.x===0&&x.z===0&&(a[w]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function g(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ie("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ut:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Te;for(let f=0;f<=t;f++){let A=f/t;s[f]=this.getTangentAt(A,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let A=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,A))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let A=1;A<=t;A++)r[A].applyMatrix4(l.makeRotationAxis(s[A],f*A)),a[A].crossVectors(s[A],r[A])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends Un{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Xo=class extends sr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Bu=new I,Ou=new I,Vc=new Rh,Wc=new Rh,qc=new Rh,rr=class extends Un{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ou.subVectors(s[0],s[1]).add(s[0]),c=Ou);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,A=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),A<1e-4&&(A=_),p<1e-4&&(p=_),Vc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,A,_,p),Wc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,A,_,p),qc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,A,_,p)}else this.curveType==="catmullrom"&&(Vc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Wc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),qc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Vc.calc(l),Wc.calc(l),qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Yr=class extends Un{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends Un{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(t,s.x,r.x,a.x,o.x),Ur(t,s.y,r.y,a.y,o.y),Ur(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kr=class extends Un{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Un{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends Un{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zr=class extends Un{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Lr(t,s.x,r.x,a.x),Lr(t,s.y,r.y,a.y),Lr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Un{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(ku(o,l.x,c.x,h.x,d.x),ku(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},Yo=Object.freeze({__proto__:null,ArcCurve:Xo,CatmullRomCurve3:rr,CubicBezierCurve:Yr,CubicBezierCurve3:jo,EllipseCurve:sr,LineCurve:Kr,LineCurve3:Jo,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Zr,SplineCurve:$r}),Ko=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Yo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Yo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ta=class extends Ko{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Kr(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Qr(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Yr(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new $r(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new sr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},xs=class extends ta{constructor(t){super(t),this.uuid=Fi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ta().fromJSON(s))}return this}};eh=class{static triangulate(t,e,n=2){return Qp(t,e,n)}},fs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Hu(t),Gu(n,t);let a=t.length;e.forEach(Hu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Gu(n,e[l]);let o=eh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};or=class i extends Ee{constructor(t=new xs([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:pm,w,x=!1,C,M,m,b;if(g){w=g.getSpacedPoints(h),x=!0,u=!1;let at=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,at),M=new I,m=new I,b=new I}u||(p=0,f=0,A=0,_=0);let L=o.extractPoints(c),E=L.shape,P=L.holes;!fs.isClockWise(E)&&(E=E.reverse());for(let at=0,At=P.length;at<At;at++){let xt=P[at];fs.isClockWise(xt)&&(P[at]=xt.reverse())}function N(at){let xt=10000000000000001e-36,Ut=at[0];for(let yt=1;yt<=at.length;yt++){let dt=yt%at.length,vt=at[dt],Zt=vt.x-Ut.x,ae=vt.y-Ut.y,oe=Zt*Zt+ae*ae,F=Math.max(Math.abs(vt.x),Math.abs(vt.y),Math.abs(Ut.x),Math.abs(Ut.y)),pe=xt*F*F;if(oe<=pe){at.splice(dt,1),yt--;continue}Ut=vt}}N(E),P.forEach(N);let G=P.length,V=E;for(let at=0;at<G;at++){let At=P[at];E=E.concat(At)}function W(at,At,xt){return At||se("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(At,xt)}let O=E.length;function Z(at,At,xt){let Ut,yt,dt,vt=at.x-At.x,Zt=at.y-At.y,ae=xt.x-at.x,oe=xt.y-at.y,F=vt*vt+Zt*Zt,pe=vt*oe-Zt*ae;if(Math.abs(pe)>Number.EPSILON){let re=Math.sqrt(F),ee=Math.sqrt(ae*ae+oe*oe),St=At.x-Zt/re,Ce=At.y+vt/re,jt=xt.x-oe/ee,Qt=xt.y+ae/ee,R=((jt-St)*oe-(Qt-Ce)*ae)/(vt*oe-Zt*ae);Ut=St+vt*R-at.x,yt=Ce+Zt*R-at.y;let v=Ut*Ut+yt*yt;if(v<=2)return new ut(Ut,yt);dt=Math.sqrt(v/2)}else{let re=!1;vt>Number.EPSILON?ae>Number.EPSILON&&(re=!0):vt<-Number.EPSILON?ae<-Number.EPSILON&&(re=!0):Math.sign(Zt)===Math.sign(oe)&&(re=!0),re?(Ut=-Zt,yt=vt,dt=Math.sqrt(F)):(Ut=vt,yt=Zt,dt=Math.sqrt(F/2))}return new ut(Ut/dt,yt/dt)}let X=[];for(let at=0,At=V.length,xt=At-1,Ut=at+1;at<At;at++,xt++,Ut++)xt===At&&(xt=0),Ut===At&&(Ut=0),X[at]=Z(V[at],V[xt],V[Ut]);let it=[],_t,Pt=X.concat();for(let at=0,At=G;at<At;at++){let xt=P[at];_t=[];for(let Ut=0,yt=xt.length,dt=yt-1,vt=Ut+1;Ut<yt;Ut++,dt++,vt++)dt===yt&&(dt=0),vt===yt&&(vt=0),_t[Ut]=Z(xt[Ut],xt[dt],xt[vt]);it.push(_t),Pt=Pt.concat(_t)}let Vt;if(p===0)Vt=fs.triangulateShape(V,P);else{let at=[],At=[];for(let xt=0;xt<p;xt++){let Ut=xt/p,yt=f*Math.cos(Ut*Math.PI/2),dt=A*Math.sin(Ut*Math.PI/2)+_;for(let vt=0,Zt=V.length;vt<Zt;vt++){let ae=W(V[vt],X[vt],dt);j(ae.x,ae.y,-yt),Ut===0&&at.push(ae)}for(let vt=0,Zt=G;vt<Zt;vt++){let ae=P[vt];_t=it[vt];let oe=[];for(let F=0,pe=ae.length;F<pe;F++){let re=W(ae[F],_t[F],dt);j(re.x,re.y,-yt),Ut===0&&oe.push(re)}Ut===0&&At.push(oe)}}Vt=fs.triangulateShape(at,At)}let et=Vt.length,Et=A+_;for(let at=0;at<O;at++){let At=u?W(E[at],Pt[at],Et):E[at];x?(m.copy(C.normals[0]).multiplyScalar(At.x),M.copy(C.binormals[0]).multiplyScalar(At.y),b.copy(w[0]).add(m).add(M),j(b.x,b.y,b.z)):j(At.x,At.y,0)}for(let at=1;at<=h;at++)for(let At=0;At<O;At++){let xt=u?W(E[At],Pt[At],Et):E[At];x?(m.copy(C.normals[at]).multiplyScalar(xt.x),M.copy(C.binormals[at]).multiplyScalar(xt.y),b.copy(w[at]).add(m).add(M),j(b.x,b.y,b.z)):j(xt.x,xt.y,d/h*at)}for(let at=p-1;at>=0;at--){let At=at/p,xt=f*Math.cos(At*Math.PI/2),Ut=A*Math.sin(At*Math.PI/2)+_;for(let yt=0,dt=V.length;yt<dt;yt++){let vt=W(V[yt],X[yt],Ut);j(vt.x,vt.y,d+xt)}for(let yt=0,dt=P.length;yt<dt;yt++){let vt=P[yt];_t=it[yt];for(let Zt=0,ae=vt.length;Zt<ae;Zt++){let oe=W(vt[Zt],_t[Zt],Ut);x?j(oe.x,oe.y+w[h-1].y,w[h-1].x+xt):j(oe.x,oe.y,d+xt)}}}zt(),nt();function zt(){let at=s.length/3;if(u){let At=0,xt=O*At;for(let Ut=0;Ut<et;Ut++){let yt=Vt[Ut];Mt(yt[2]+xt,yt[1]+xt,yt[0]+xt)}At=h+p*2,xt=O*At;for(let Ut=0;Ut<et;Ut++){let yt=Vt[Ut];Mt(yt[0]+xt,yt[1]+xt,yt[2]+xt)}}else{for(let At=0;At<et;At++){let xt=Vt[At];Mt(xt[2],xt[1],xt[0])}for(let At=0;At<et;At++){let xt=Vt[At];Mt(xt[0]+O*h,xt[1]+O*h,xt[2]+O*h)}}n.addGroup(at,s.length/3-at,0)}function nt(){let at=s.length/3,At=0;lt(V,At),At+=V.length;for(let xt=0,Ut=P.length;xt<Ut;xt++){let yt=P[xt];lt(yt,At),At+=yt.length}n.addGroup(at,s.length/3-at,1)}function lt(at,At){let xt=at.length;for(;--xt>=0;){let Ut=xt,yt=xt-1;yt<0&&(yt=at.length-1);for(let dt=0,vt=h+p*2;dt<vt;dt++){let Zt=O*dt,ae=O*(dt+1),oe=At+Ut+Zt,F=At+yt+Zt,pe=At+yt+ae,re=At+Ut+ae;ct(oe,F,pe,re)}}}function j(at,At,xt){l.push(at),l.push(At),l.push(xt)}function Mt(at,At,xt){kt(at),kt(At),kt(xt);let Ut=s.length/3,yt=S.generateTopUV(n,s,Ut-3,Ut-2,Ut-1);Wt(yt[0]),Wt(yt[1]),Wt(yt[2])}function ct(at,At,xt,Ut){kt(at),kt(At),kt(Ut),kt(At),kt(xt),kt(Ut);let yt=s.length/3,dt=S.generateSideWallUV(n,s,yt-6,yt-3,yt-2,yt-1);Wt(dt[0]),Wt(dt[1]),Wt(dt[3]),Wt(dt[1]),Wt(dt[2]),Wt(dt[3])}function kt(at){s.push(l[at*3+0]),s.push(l[at*3+1]),s.push(l[at*3+2])}function Wt(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return mm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Yo[s.type]().fromJSON(s)),new i(n,t.options)}},pm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,a),new ut(o,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],A=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ut(a,1-l),new ut(c,1-d),new ut(u,1-A),new ut(_,1-g)]:[new ut(o,1-l),new ut(h,1-d),new ut(f,1-A),new ut(p,1-g)]}};lr=class i extends Jr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},sa=class i extends Jr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},nn=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],A=[],_=[],p=[];for(let g=0;g<h;g++){let S=g*u-a;for(let w=0;w<c;w++){let x=w*d-r;A.push(x,-S,0),_.push(0,0,1),p.push(w/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let S=0;S<o;S++){let w=S+c*g,x=S+c*(g+1),C=S+1+c*(g+1),M=S+1+c*g;f.push(w,x,M),f.push(x,C,M)}this.setIndex(f),this.setAttribute("position",new he(A,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ji=class i extends Ee{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new I,A=new ut;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;f.x=d*Math.cos(g),f.y=d*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),A.x=(f.x/e+1)/2,A.y=(f.y/e+1)/2,h.push(A.x,A.y)}d+=u}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let S=g+p,w=S,x=S+n+1,C=S+n+2,M=S+1;o.push(w,x,M),o.push(x,C,M)}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Vn=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],A=[],_=[],p=[];for(let g=0;g<=n;g++){let S=[],w=g/n,x=a+w*o,C=t*Math.cos(x),M=Math.sqrt(t*t-C*C),m=0;g===0&&a===0?m=.5/e:g===n&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let L=b/e,E=s+L*r;d.x=-M*Math.cos(E),d.y=C,d.z=M*Math.sin(E),A.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(L+m,1-w),S.push(c++)}h.push(S)}for(let g=0;g<n;g++)for(let S=0;S<e;S++){let w=h[g][S+1],x=h[g][S],C=h[g+1][S],M=h[g+1][S+1];(g!==0||a>0)&&f.push(w,x,M),(g!==n-1||l<Math.PI)&&f.push(x,C,M)}this.setIndex(f),this.setAttribute("position",new he(A,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ze=class i extends Ee{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,A=new I;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let S=g/s*r;f.x=(t+e*Math.cos(p))*Math.cos(S),f.y=(t+e*Math.cos(p))*Math.sin(S),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(S),u.y=t*Math.sin(S),A.subVectors(f,u).normalize(),h.push(A.x,A.y,A.z),d.push(g/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,S=(s+1)*(_-1)+p-1,w=(s+1)*(_-1)+p,x=(s+1)*_+p;l.push(g,S,x),l.push(S,w,x)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ra=class i extends Ee{constructor(t=new Zr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ut,h=new I,d=[],u=[],f=[],A=[];_(),this.setIndex(A),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function _(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),S(),g()}function p(w){h=t.getPointAt(w/e,h);let x=a.normals[w],C=a.binormals[w];for(let M=0;M<=s;M++){let m=M/s*Math.PI*2,b=Math.sin(m),L=-Math.cos(m);l.x=L*x.x+b*C.x,l.y=L*x.y+b*C.y,l.z=L*x.z+b*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function g(){for(let w=1;w<=e;w++)for(let x=1;x<=s;x++){let C=(s+1)*(w-1)+(x-1),M=(s+1)*w+(x-1),m=(s+1)*w+x,b=(s+1)*(w-1)+x;A.push(C,M,b),A.push(M,m,b)}}function S(){for(let w=0;w<=e;w++)for(let x=0;x<=s;x++)c.x=w/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},aa=class extends Ee{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let A=u,_=Math.min(o.count,u+f);A<_;A+=3)for(let p=0;p<3;p++){let g=o.getX(A+p),S=o.getX(A+(p+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,S),Vu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),Vu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new he(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};qn={clone:Rs,merge:gn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_m=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=_m,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=gm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cr=class extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Nn=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Md,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Zo=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yc,endingEnd:Yc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=t,o=2*e-n;break;case Qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=t,l=2*n-e;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,A=(n-e)/(s-e),_=A*A,p=_*A,g=-u*p+2*u*_-u*A,S=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*A+1,w=(-1-f)*p+(1.5+f)*_+.5*A,x=f*p-f*_;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+S*a[c+C]+w*a[l+C]+x*a[d+C];return r}},tl=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},el=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nl=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let A=(n-e)/(s-e),_=1-A;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*A;return r}let u=o*2,f=t-1;for(let A=0;A!==o;++A){let _=a[c+A],p=a[l+A],g=f*u+A*2,S=d[g],w=d[g+1],x=t*u+A*2,C=h[x],M=h[x+1],m=vm(n,e,S,C,s);r[A]=Hd(m,_,w,M,p)}return r}};Fn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),yo(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new nl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case wo:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ie("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return wo;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;yo(this.settings)&&(qu(this.settings.inTangents,t),qu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;yo(this.settings)&&(Xu(this.settings.inTangents,t),Xu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&cp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){se("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let A=0;A!==n;++A){let _=e[d+A];if(_!==e[u+A]||_!==e[f+A]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,yo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=Fo;Yi=class extends Fn{constructor(t,e,n){super(t,e,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Nr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;il=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};il.prototype.ValueTypeName="color";sl=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};sl.prototype.ValueTypeName="number";rl=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Dn.slerpFlat(r,0,a,c-o,a,c,l);return r}},oa=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}};oa.prototype.ValueTypeName="quaternion";oa.prototype.InterpolantFactoryMethodSmooth=void 0;Ki=class extends Fn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Nr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;al=class extends Fn{constructor(t,e,n,s){super(t,e,n,s)}};al.prototype.ValueTypeName="vector";ol=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],A=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return A}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new ol,ll=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";la=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ys=class extends la{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Xc=new Te,ju=new I,Ju=new I,cl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ju),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Xc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Xc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Xc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},So=new I,bo=new Dn,ci=new I,ca=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(So,bo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(So,bo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(So,bo,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vi=new I,Yu=new ut,Ku=new ut,en=class extends ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,Yu,Ku),e.subVectors(Ku,Yu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ss=class extends ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},nh=class extends cl{constructor(){super(new Ss(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qi=class extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new nh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ha=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Zi=class extends zo{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},qs=-90,Xs=1,hr=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(qs,Xs,t,e);s.layers=this.layers,this.add(s);let r=new en(qs,Xs,t,e);r.layers=this.layers,this.add(r);let a=new en(qs,Xs,t,e);a.layers=this.layers,this.add(a);let o=new en(qs,Xs,t,e);o.layers=this.layers,this.add(o);let l=new en(qs,Xs,t,e);l.layers=this.layers,this.add(l);let c=new en(qs,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}},hl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ua=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ym.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Ph="\\[\\]\\.:\\/",Sm=new RegExp("["+Ph+"]","g"),Dh="[^"+Ph+"]",bm="[^"+Ph.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",Dh),Em=/(WCOD+)?/.source.replace("WCOD",bm),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dh),Cm=new RegExp("^"+Mm+Em+wm+Tm+"$"),Rm=["material","materials","bones","map"],Mo=["__proto__","constructor","prototype"],ih=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=Cm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ie("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mo.includes(n)||Mo.includes(e.objectIndex)||Mo.includes(s)||Mo.includes(r)){se("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;se("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){se("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=ih;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sx=new Float32Array(1),Qu=new Te,da=class{constructor(t,e,n=0,s=1/0){this.ray=new Ii(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):se("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qu),this}intersectObject(t,e=!0,n=[]){return sh(t,this,n,e),n.sort(Zu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)sh(t[s],this,n,e);return n.sort(Zu),n}};ur=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},rh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},$u=new I,Eo=new I,js=new I,Js=new I,jc=new I,Im=new I,Pm=new I,fa=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){$u.subVectors(t,this.start),Eo.subVectors(this.end,this.start);let n=Eo.dot(Eo);if(n===0)return 0;let r=Eo.dot($u)/n;return e&&(r=ce(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Im,n=Pm){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;js.subVectors(c,o),Js.subVectors(h,l),jc.subVectors(o,l);let d=js.dot(js),u=Js.dot(Js),f=Js.dot(jc);if(d<=s&&u<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(d<=s)r=0,a=f/u,a=ce(a,0,1);else{let A=js.dot(jc);if(u<=s)a=0,r=ce(-A/d,0,1);else{let _=js.dot(Js),p=d*u-_*_;p!==0?r=ce((_*f-A*u)/p,0,1):r=0,a=(_*r+f)/u,a<0?(a=0,r=ce(-A/d,0,1)):a>1&&(a=1,r=ce((_-A)/d,0,1))}}return e.copy(o).addScaledVector(js,r),n.copy(l).addScaledVector(Js,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},pa=class extends ei{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function uf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Um(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let A;if(h instanceof Float32Array)A=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)A=i.HALF_FLOAT;else if(h instanceof Uint16Array)A=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)A=i.SHORT;else if(h instanceof Uint32Array)A=i.UNSIGNED_INT;else if(h instanceof Int32Array)A=i.INT;else if(h instanceof Int8Array)A=i.BYTE;else if(h instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:A,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let A=1;A<u.length;A++){let _=u[f],p=u[A];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let A=0,_=u.length;A<_;A++){let p=u[A];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function $l(i,t,e){return new Da(i,{minFilter:Ts,generateMipmaps:t,type:sn,colorSpace:Fr,depthBuffer:e})}function mr(i,t,e){return new He({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Ve,blending:Li,depthTest:!1,depthWrite:!1})}function Vd(i){return mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Wd(i){return mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function gA(){return mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function _A(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,A=null;function _(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Ui||m===ns||m===ya||m===Sa)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=t.get(M)}return M}function p(C){let M=C.background,m=f.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(C,m));let b=C.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;A===null&&(A=new Bh(i)),m.renderTarget=A.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function g(C){let M=!1,m=_(C);m===null?w(a,o):m&&m.isColor&&(w(m,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(C,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new ze(new wn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Rs(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(AA.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(df),c.material.toneMapped=xe.getTransfer(m.colorSpace)!==Se,(h!==m||d!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ze(new nn(2,2),new He({name:"BackgroundMaterial",uniforms:Rs(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(m.colorSpace)!==Se,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function w(C,M){C.getRGB(Kl,Ih(i)),e.buffers.color.setClear(Kl.r,Kl.g,Kl.b,M,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,A!==null&&(A.dispose(),A=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,w(a,o)},render:g,addToRenderList:S,dispose:x}}function xA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(P,U,N,G,V){let W=!1,O=d(P,G,N,U);r!==O&&(r=O,c(r.object)),W=f(P,G,N,V),W&&A(P,G,N,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(P,U,N,G),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function d(P,U,N,G){let V=G.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let O=P.isInstancedMesh===!0?P.id:0,Z=W[O];Z===void 0&&(Z={},W[O]=Z);let X=Z[N.id];X===void 0&&(X={},Z[N.id]=X);let it=X[V];return it===void 0&&(it=u(l()),X[V]=it),it}function u(P){let U=[],N=[],G=[];for(let V=0;V<e;V++)U[V]=0,N[V]=0,G[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:G,object:P,attributes:{},index:null}}function f(P,U,N,G){let V=r.attributes,W=U.attributes,O=0,Z=N.getAttributes();for(let X in Z)if(Z[X].location>=0){let _t=V[X],Pt=W[X];if(Pt===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(Pt=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(Pt=P.instanceColor)),_t===void 0||_t.attribute!==Pt||Pt&&_t.data!==Pt.data)return!0;O++}return r.attributesNum!==O||r.index!==G}function A(P,U,N,G){let V={},W=U.attributes,O=0,Z=N.getAttributes();for(let X in Z)if(Z[X].location>=0){let _t=W[X];_t===void 0&&(X==="instanceMatrix"&&P.instanceMatrix&&(_t=P.instanceMatrix),X==="instanceColor"&&P.instanceColor&&(_t=P.instanceColor));let Pt={};Pt.attribute=_t,_t&&_t.data&&(Pt.data=_t.data),V[X]=Pt,O++}r.attributes=V,r.attributesNum=O,r.index=G}function _(){let P=r.newAttributes;for(let U=0,N=P.length;U<N;U++)P[U]=0}function p(P){g(P,0)}function g(P,U){let N=r.newAttributes,G=r.enabledAttributes,V=r.attributeDivisors;N[P]=1,G[P]===0&&(i.enableVertexAttribArray(P),G[P]=1),V[P]!==U&&(i.vertexAttribDivisor(P,U),V[P]=U)}function S(){let P=r.newAttributes,U=r.enabledAttributes;for(let N=0,G=U.length;N<G;N++)U[N]!==P[N]&&(i.disableVertexAttribArray(N),U[N]=0)}function w(P,U,N,G,V,W,O){O===!0?i.vertexAttribIPointer(P,U,N,V,W):i.vertexAttribPointer(P,U,N,G,V,W)}function x(P,U,N,G){_();let V=G.attributes,W=N.getAttributes(),O=U.defaultAttributeValues;for(let Z in W){let X=W[Z];if(X.location>=0){let it=V[Z];if(it===void 0&&(Z==="instanceMatrix"&&P.instanceMatrix&&(it=P.instanceMatrix),Z==="instanceColor"&&P.instanceColor&&(it=P.instanceColor)),it!==void 0){let _t=it.normalized,Pt=it.itemSize,Vt=t.get(it);if(Vt===void 0)continue;let et=Vt.buffer,Et=Vt.type,zt=Vt.bytesPerElement,nt=Et===i.INT||Et===i.UNSIGNED_INT||it.gpuType===dl;if(it.isInterleavedBufferAttribute){let lt=it.data,j=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Mt=it.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let ct=0;ct<X.locationSize;ct++)g(X.location+ct,lt.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<X.locationSize;ct++)p(X.location+ct);i.bindBuffer(i.ARRAY_BUFFER,et);for(let ct=0;ct<X.locationSize;ct++)w(X.location+ct,Pt/X.locationSize,Et,_t,j*zt,(Mt+Pt/X.locationSize*ct)*zt,nt)}else{if(it.isInstancedBufferAttribute){for(let lt=0;lt<X.locationSize;lt++)g(X.location+lt,it.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let lt=0;lt<X.locationSize;lt++)p(X.location+lt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let lt=0;lt<X.locationSize;lt++)w(X.location+lt,Pt/X.locationSize,Et,_t,Pt*zt,Pt/X.locationSize*lt*zt,nt)}}else if(O!==void 0){let _t=O[Z];if(_t!==void 0)switch(_t.length){case 2:i.vertexAttrib2fv(X.location,_t);break;case 3:i.vertexAttrib3fv(X.location,_t);break;case 4:i.vertexAttrib4fv(X.location,_t);break;default:i.vertexAttrib1fv(X.location,_t)}}}}S()}function C(){L();for(let P in n){let U=n[P];for(let N in U){let G=U[N];for(let V in G){let W=G[V];for(let O in W)h(W[O].object),delete W[O];delete G[V]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let U=n[P.id];for(let N in U){let G=U[N];for(let V in G){let W=G[V];for(let O in W)h(W[O].object),delete W[O];delete G[V]}}delete n[P.id]}function m(P){for(let U in n){let N=n[U];for(let G in N){let V=N[G];if(V[P.id]===void 0)continue;let W=V[P.id];for(let O in W)h(W[O].object),delete W[O];delete V[P.id]}}}function b(P){for(let U in n){let N=n[U],G=P.isInstancedMesh===!0?P.id:0,V=N[G];if(V!==void 0){for(let W in V){let O=V[W];for(let Z in O)h(O[Z].object),delete O[Z];delete V[W]}delete N[G],Object.keys(N).length===0&&delete n[U]}}}function L(){E(),a=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:S}}function vA(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yA(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==si&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Tn&&m!==Wn&&!b&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ie("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:A,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:x,maxSamples:C,samples:M}}function SA(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fn,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let A=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,g=i.get(d);if(!s||A===null||A.length===0||r&&!p)r?h(null):c();else{let S=r?0:n,w=S*4,x=g.clippingState||null;l.value=x,x=h(A,u,w,f);for(let C=0;C!==w;++C)x[C]=e[C];g.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,A){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,A!==!0||p===null){let g=f+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(p===null||p.length<g)&&(p=new Float32Array(g));for(let w=0,x=f;w!==_;++w,x+=4)a.copy(d[w]).applyMatrix4(S,o),a.normal.toArray(p,x),p[x+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function CA(){return mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ff}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function RA(){return mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function IA(){return mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${MA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function PA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ya||f===Sa)if(t.has(u)){let A=t.get(u).texture;return o(A,u.mapping)}else{let A=u.image;if(A&&A.height>0){let _=new Da(A.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,A=f===ya||f===Sa,_=f===Ui||f===ns;if(A||_){let p=e.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new tc(i)),p=A?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let S=u.image;return A&&S&&S.height>0||_&&S&&l(S)?(n===null&&(n=new tc(i)),p=A?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===ya?u.mapping=Ui:f===Sa&&(u.mapping=ns),u}function l(u){let f=0,A=6;for(let _=0;_<A;_++)u[_]!==void 0&&f++;return f===A}function c(u){let f=u.target;f.removeEventListener("dispose",c);let A=t.get(f);A!==void 0&&(t.delete(f),A.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let A=e.get(f);A!==void 0&&(e.delete(f),A.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function DA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ui("WebGLRenderer: "+n+" extension not supported."),s}}}function LA(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(A=>delete s[A]);function o(A){l(A.target)}function l(A){A.index!==null&&t.remove(A.index);for(let p in A.attributes)t.remove(A.attributes[p]);A.removeEventListener("dispose",o),delete s[A.id],a.unregister(A);let _=r.get(A);_&&(t.remove(_),r.delete(A)),n.releaseStatesOfGeometry(A),A.isInstancedBufferGeometry===!0&&delete A._maxInstanceCount,e.memory.geometries--}function c(A,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(A){let _=A.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(A){let _=A.index,p=A.attributes.position,g=0;if(p===void 0)return;let S=_!==null?_.count:p.count-1,w=p.count>=65535?Wr:Vr,x=new w(Math.ceil(S/3)*6,1),C=x.array;if(_!==null){let m=_.array;g=_.version;for(let b=0,L=0;b<S;b+=3){let E=m[b+0],P=m[b+1],U=m[b+2];C[L++]=E,C[L++]=P,C[L++]=P,C[L++]=U,C[L++]=U,C[L++]=E}}else{g=p.version;for(let m=0,b=0;m<S;m+=3){let L=m+0,E=m+1,P=m+2;C[b++]=L,C[b++]=E,C[b++]=E,C[b++]=P,C[b++]=P,C[b++]=L}}x.version=g;let M=r.get(A);M&&t.remove(M),r.set(A,x)}function u(A){let _=r.get(A);if(_){let p=A.index;p!==null&&_.version<p.version&&d(A)}else d(A);return r.get(A)}function f(){for(let A in s){let _=s[A].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function UA(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function NA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function FA(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,A=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;f===!0&&(w=1),A===!0&&(w=2),_===!0&&(w=3);let x=o.attributes.position.count*w,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let M=new Float32Array(x*C*4*d),m=new zr(M,x,C,d);m.type=Wn,m.needsUpdate=!0;let b=w*4;for(let E=0;E<d;E++){let P=p[E],U=g[E],N=S[E],G=x*C*4*E;for(let V=0;V<P.count;V++){let W=V*b;f===!0&&(s.fromBufferAttribute(P,V),M[G+W+0]=s.x,M[G+W+1]=s.y,M[G+W+2]=s.z,M[G+W+3]=0),A===!0&&(s.fromBufferAttribute(U,V),M[G+W+4]=s.x,M[G+W+5]=s.y,M[G+W+6]=s.z,M[G+W+7]=0),_===!0&&(s.fromBufferAttribute(N,V),M[G+W+8]=s.x,M[G+W+9]=s.y,M[G+W+10]=s.z,M[G+W+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:m,size:new ut(x,C)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let A=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",A),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function BA(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function kA(i,t,e,n,s,r){let a=new Xe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let d=new cr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ze(h,d),f=new Ss(-1,1,1,-1,0,1),A=null,_=null,p=!1,g,S=null,w=[],x=!1,C=performance.now();this.setSize=function(M,m){a.setSize(M,m),o!==null&&o.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<w.length;b++){let L=w[b];L.setSize&&L.setSize(M,m)}},this.setEffects=function(M){w=M,x=w.length>0&&w[0].isRenderPass===!0;let m=a.width,b=a.height;w.length>0&&o===null&&(o=new Xe(m,b,{type:sn,depthBuffer:!1,stencilBuffer:!1}),l=new Xe(m,b,{type:sn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(E=>E.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Di(m,b),r===!0&&(c.format=gi,c.type=Cs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let E=0;E<w.length;E++){let P=w[E];P.setSize&&P.setSize(m,b),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(M,m){if(p||M.toneMapping===mi&&w.length===0)return!1;if(S=m,m!==null){let b=m.width,L=m.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return x===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=mi,!0},this.hasRenderPass=function(){return x},this.end=function(M){M.toneMapping=g,p=!0;let m=performance.now(),b=(m-C)/1e3;C=m;let L=a,E=o;for(let P=0;P<w.length;P++){let U=w[P];U.enabled!==!1&&(U.render(M,E,L,b),U.needsSwap!==!1&&(L=E,E=E===o?l:o))}if(A!==M.outputColorSpace||_!==M.toneMapping){A=M.outputColorSpace,_=M.toneMapping,d.defines={},xe.getTransfer(A)===Se&&(d.defines.SRGB_TRANSFER="");let P=OA[_];P&&(d.defines[P]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(S),M.render(u,f),S=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function gr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=jd[s];if(r===void 0&&(r=new Float32Array(s),jd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function nc(i,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function HA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2fv(this.addr,t),Ye(e,t)}}function GA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;i.uniform3fv(this.addr,t),Ye(e,t)}}function VA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4fv(this.addr,t),Ye(e,t)}}function WA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ye(e,t)}else{if(Je(e,n))return;Qd.set(n),i.uniformMatrix2fv(this.addr,!1,Qd),Ye(e,n)}}function qA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ye(e,t)}else{if(Je(e,n))return;Kd.set(n),i.uniformMatrix3fv(this.addr,!1,Kd),Ye(e,n)}}function XA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ye(e,t)}else{if(Je(e,n))return;Yd.set(n),i.uniformMatrix4fv(this.addr,!1,Yd),Ye(e,n)}}function jA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function JA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2iv(this.addr,t),Ye(e,t)}}function YA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3iv(this.addr,t),Ye(e,t)}}function KA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4iv(this.addr,t),Ye(e,t)}}function QA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ZA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;i.uniform2uiv(this.addr,t),Ye(e,t)}}function $A(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;i.uniform3uiv(this.addr,t),Ye(e,t)}}function t1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;i.uniform4uiv(this.addr,t),Ye(e,t)}}function ic(i){return i.version===0&&(i.compareFunction=bh,i.needsUpdate=!0),i}function e1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ic(gf):r=mf,e.setTexture2D(t||r,s)}function n1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xf,s)}function i1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ic(Af):r=vf,e.setTextureCube(t||r,s)}function s1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_f,s)}function r1(i){switch(i){case 5126:return zA;case 35664:return HA;case 35665:return GA;case 35666:return VA;case 35674:return WA;case 35675:return qA;case 35676:return XA;case 5124:case 35670:return jA;case 35667:case 35671:return JA;case 35668:case 35672:return YA;case 35669:case 35673:return KA;case 5125:return QA;case 36294:return ZA;case 36295:return $A;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function a1(i,t){i.uniform1fv(this.addr,t)}function o1(i,t){let e=gr(t,this.size,2);i.uniform2fv(this.addr,e)}function l1(i,t){let e=gr(t,this.size,3);i.uniform3fv(this.addr,e)}function c1(i,t){let e=gr(t,this.size,4);i.uniform4fv(this.addr,e)}function h1(i,t){let e=gr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function u1(i,t){let e=gr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function d1(i,t){let e=gr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f1(i,t){i.uniform1iv(this.addr,t)}function p1(i,t){i.uniform2iv(this.addr,t)}function m1(i,t){i.uniform3iv(this.addr,t)}function g1(i,t){i.uniform4iv(this.addr,t)}function A1(i,t){i.uniform1uiv(this.addr,t)}function _1(i,t){i.uniform2uiv(this.addr,t)}function x1(i,t){i.uniform3uiv(this.addr,t)}function v1(i,t){i.uniform4uiv(this.addr,t)}function y1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ic(gf):a=mf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function S1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xf,r[a])}function b1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ic(Af):a=vf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function M1(i,t,e){let n=this.cache,s=t.length,r=nc(e,s);Je(n,r)||(i.uniform1iv(this.addr,r),Ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_f,r[a])}function E1(i){switch(i){case 5126:return a1;case 35664:return o1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return d1;case 5124:case 35670:return f1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return A1;case 36294:return _1;case 36295:return x1;case 36296:return v1;case 35678:case 36198:case 36298:case 36306:case 35682:return y1;case 35679:case 36299:case 36307:return S1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return M1}}function Zd(i,t){i.seq.push(t),i.map[t.id]=t}function w1(i,t,e){let n=i.name,s=n.length;for(Nh.lastIndex=0;;){let r=Nh.exec(n),a=Nh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Zd(e,c===void 0?new Oh(o,i,t):new kh(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new zh(o),Zd(e,d)),e=d}}}function $d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function R1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function I1(i){xe._getMatrix(tf,xe.workingColorSpace,i);let t=`mat3( ${tf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return ie("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ef(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+R1(i.getShaderSource(t),o)}else return r}function P1(i,t){let e=I1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function L1(i,t){let e=D1[t];return e===void 0?(ie("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function U1(){xe.getLuminanceCoefficients(Ql);let i=Ql.x.toFixed(4),t=Ql.y.toFixed(4),e=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function F1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function B1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Pa(i){return i!==""}function nf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Hh(i){return i.replace(O1,k1)}function k1(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Hh(e)}function rf(i){return i.replace(z1,H1)}function H1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function af(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function V1(i){return G1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function q1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function j1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":X1[i.combine]||"ENVMAP_BLENDING_NONE"}function J1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=V1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=q1(e),d=j1(e),u=N1(e),f=F1(r),A=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Pa).join(`
`),p.length>0&&(p+=`
`)):(_=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),p=[af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==mi?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,P1("linearToOutputTexel",e.outputColorSpace),U1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Pa).join(`
`)),a=Hh(a),a=nf(a,e),a=sf(a,e),o=Hh(o),o=nf(o,e),o=sf(o,e),a=rf(a),o=rf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=g+_+a,w=g+p+o,x=$d(s,s.VERTEX_SHADER,S),C=$d(s,s.FRAGMENT_SHADER,w);s.attachShader(A,x),s.attachShader(A,C),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function M(E){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(A)||"",U=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(C)||"",G=P.trim(),V=U.trim(),W=N.trim(),O=!0,Z=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,x,C);else{let X=ef(s,x,"vertex"),it=ef(s,C,"fragment");se("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+G+`
`+X+`
`+it)}else G!==""?ie("WebGLProgram: Program Info Log:",G):(V===""||W==="")&&(Z=!1);Z&&(E.diagnostics={runnable:O,programLog:G,vertexShader:{log:V,prefix:_},fragmentShader:{log:W,prefix:p}})}s.deleteShader(x),s.deleteShader(C),m=new pr(s,A),b=B1(s,A)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(A,T1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C1++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=x,this.fragmentShader=C,this}function K1(i){return i===is||i===Ta||i===Ca}function Q1(i,t,e,n,s,r){let a=new er,o=new Gh,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function A(m,b,L,E,P,U){let N=E.fog,G=P.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?E.environment:null,W=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,O=t.get(m.envMap||V,W),Z=u[m.type],X=n.precision;m.precision!==null&&(X=n.getMaxPrecision(m.precision),X!==m.precision&&ie("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let it=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,_t=it!==void 0?it.length:0,Pt=0;G.morphAttributes.position!==void 0&&(Pt=1),G.morphAttributes.normal!==void 0&&(Pt=2),G.morphAttributes.color!==void 0&&(Pt=3);let Vt,et,Et,zt;if(Z){let Ot=bn[Z];Vt=Ot.vertexShader,et=Ot.fragmentShader}else{Vt=m.vertexShader,et=m.fragmentShader;let Ot=o.getVertexShaderStage(m),fe=o.getFragmentShaderStage(m);o.update(m,Ot,fe),Et=Ot.id,zt=fe.id}let nt=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),j=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,ct=!!m.map,kt=!!m.matcap,Wt=!!O,at=Wt&&O.isPMREMTexture===!0,At=!!m.aoMap,xt=!!m.lightMap,Ut=!!m.bumpMap&&m.wireframe===!1,yt=!!m.normalMap,dt=!!m.displacementMap,vt=!!m.emissiveMap,Zt=!!m.metalnessMap,ae=!!m.roughnessMap,oe=m.anisotropy>0,F=m.clearcoat>0,pe=m.diffuseRoughness>0,re=m.dispersion>0,ee=m.retroreflectivity>0,St=m.iridescence>0,Ce=m.sheen>0,jt=m.transmission>0,Qt=oe&&!!m.anisotropyMap,R=F&&!!m.clearcoatMap,v=F&&!!m.clearcoatNormalMap,J=F&&!!m.clearcoatRoughnessMap,gt=pe&&!!m.diffuseRoughnessMap,ht=St&&!!m.iridescenceMap,wt=St&&!!m.iridescenceThicknessMap,Dt=Ce&&!!m.sheenColorMap,st=Ce&&!!m.sheenRoughnessMap,ot=!!m.specularMap,Tt=!!m.specularColorMap,Gt=!!m.specularIntensityMap,D=jt&&!!m.transmissionMap,rt=jt&&!!m.thicknessMap,mt=!!m.gradientMap,bt=!!m.alphaMap,It=m.alphaTest>0,Lt=!!m.alphaHash,ne=!!m.extensions,pt=mi;m.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(pt=i.toneMapping);let de=at?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Jt={shaderID:Z,shaderType:m.type,shaderName:m.name,vertexShader:Vt,fragmentShader:et,defines:m.defines,customVertexShaderID:Et,customFragmentShaderID:zt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:j,instancingColor:j&&P.instanceColor!==null,instancingMorph:j&&P.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:ct,matcap:kt,envMap:Wt,envMapMode:Wt&&O.mapping,envMapPMREM:at,envMapMaxLod:at?de.length-1:null,envMapSize:at?de[0].width:null,aoMap:At,lightMap:xt,bumpMap:Ut,normalMap:yt,displacementMap:dt,emissiveMap:vt,normalMapObjectSpace:yt&&m.normalMapType===Ed,normalMapTangentSpace:yt&&m.normalMapType===Jl,packedNormalMap:yt&&m.normalMapType===Jl&&K1(m.normalMap.format),metalnessMap:Zt,roughnessMap:ae,anisotropy:oe,anisotropyMap:Qt,clearcoat:F,clearcoatMap:R,clearcoatNormalMap:v,clearcoatRoughnessMap:J,diffuseRoughness:pe,diffuseRoughnessMap:gt,dispersion:re,retroreflection:ee,iridescence:St,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:Ce,sheenColorMap:Dt,sheenRoughnessMap:st,specularMap:ot,specularColorMap:Tt,specularIntensityMap:Gt,transmission:jt,transmissionMap:D,thicknessMap:rt,gradientMap:mt,opaque:m.transparent===!1&&m.blending===es&&m.alphaToCoverage===!1,alphaMap:bt,alphaTest:It,alphaHash:Lt,combine:m.combine,mapUv:ct&&f(m.map.channel),aoMapUv:At&&f(m.aoMap.channel),lightMapUv:xt&&f(m.lightMap.channel),bumpMapUv:Ut&&f(m.bumpMap.channel),normalMapUv:yt&&f(m.normalMap.channel),displacementMapUv:dt&&f(m.displacementMap.channel),emissiveMapUv:vt&&f(m.emissiveMap.channel),metalnessMapUv:Zt&&f(m.metalnessMap.channel),roughnessMapUv:ae&&f(m.roughnessMap.channel),anisotropyMapUv:Qt&&f(m.anisotropyMap.channel),clearcoatMapUv:R&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:st&&f(m.sheenRoughnessMap.channel),specularMapUv:ot&&f(m.specularMap.channel),specularColorMapUv:Tt&&f(m.specularColorMap.channel),specularIntensityMapUv:Gt&&f(m.specularIntensityMap.channel),transmissionMapUv:D&&f(m.transmissionMap.channel),thicknessMapUv:rt&&f(m.thicknessMap.channel),alphaMapUv:bt&&f(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(yt||oe),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!G.attributes.uv&&(ct||bt),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&yt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ot=>Ot.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:ct&&m.map.isVideoTexture===!0&&xe.getTransfer(m.map.colorSpace)===Se,decodeVideoTextureEmissive:vt&&m.emissiveMap.isVideoTexture===!0&&xe.getTransfer(m.emissiveMap.colorSpace)===Se,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===mn,flipSided:m.side===Ve,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ne&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&m.extensions.multiDraw===!0||Mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(p(b,m),g(b,m)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function g(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function S(m){let b=u[m.type],L;if(b){let E=bn[b];L=qn.clone(E.uniforms)}else L=m.uniforms;return L}function w(m,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new J1(i,b,m,s),c.push(L),h.set(b,L)),L}function x(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function C(m){o.remove(m)}function M(){o.dispose()}return{getParameters:A,getProgramCacheKey:_,getUniforms:S,acquireProgram:w,releaseProgram:x,releaseShaderCache:C,programs:c,dispose:M}}function Z1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function $1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function of(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,A,_,p,g){let S=i[t];return S===void 0?(S={id:u.id,object:u,geometry:f,material:A,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:g},i[t]=S):(S.id=u.id,S.object=u,S.geometry=f,S.material=A,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=p,S.group=g),t++,S}function l(u,f,A,_,p,g,S){S.reversedDepth===!0&&(p=-p);let w=o(u,f,A,_,p,g);A.transmission>0?n.push(w):A.transparent===!0?s.push(w):e.push(w)}function c(u,f,A,_,p,g){let S=o(u,f,A,_,p,g);A.transmission>0?n.unshift(S):A.transparent===!0?s.unshift(S):e.unshift(S)}function h(u,f){e.length>1&&e.sort(u||$1),n.length>1&&n.sort(f||of),s.length>1&&s.sort(f||of)}function d(){for(let u=t,f=i.length;u<f;u++){let A=i[u];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function t_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lf,i.set(n,[a])):s>=r.length?(a=new lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function e_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function n_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function s_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function r_(i){let t=new e_,e=n_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Te,a=new Te;function o(c){let h=0,d=0,u=0,f=0,A=0,_=0,p=0,g=0,S=0,w=0,x=0,C=0,M=0,m=0,b=0,L=0;c.sort(s_);for(let P=0,U=c.length;P<U;P++){let N=c[P],G=N.color,V=N.intensity,W=N.distance,O=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===is?O=N.shadow.map.texture:O=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=G.r*V,d+=G.g*V,u+=G.b*V;else if(N.isSunLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[A]=it,n.sunShadowMap[A]=O;let _t=X.getViewportCount();for(let Pt=0;Pt<_t;Pt++)n.sunShadowMatrix[_+Pt]=X.getMatrix(Pt),n.sunShadowCascade[_+Pt]=X._cascadeData[Pt];_+=_t,A++}n.sun[f]=Z,f++}else if(N.isDirectionalLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.directionalShadow[p]=it,n.directionalShadowMap[p]=O,n.directionalShadowMatrix[p]=N.shadow.matrix,C++}n.directional[p]=Z,p++}else if(N.isSpotLight){let Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(G).multiplyScalar(V),Z.distance=W,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,n.spot[S]=Z;let X=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,X.updateMatrices(N),N.castShadow&&L++),n.spotLightMatrix[S]=X.matrix,N.castShadow){let it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,n.spotShadow[S]=it,n.spotShadowMap[S]=O,m++}S++}else if(N.isRectAreaLight){let Z=t.get(N);Z.color.copy(G).multiplyScalar(V),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),n.rectArea[w]=Z,w++}else if(N.isPointLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let X=N.shadow,it=e.get(N);it.shadowIntensity=X.intensity,it.shadowBias=X.bias,it.shadowNormalBias=X.normalBias,it.shadowRadius=X.radius,it.shadowMapSize=X.mapSize,it.shadowCameraNear=X.camera.near,it.shadowCameraFar=X.camera.far,n.pointShadow[g]=it,n.pointShadowMap[g]=O,n.pointShadowMatrix[g]=N.shadow.matrix,M++}n.point[g]=Z,g++}else if(N.isHemisphereLight){let Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(V),Z.groundColor.copy(N.groundColor).multiplyScalar(V),n.hemi[x]=Z,x++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==S||E.rectAreaLength!==w||E.hemiLength!==x||E.numSunShadows!==A||E.numDirectionalShadows!==C||E.numPointShadows!==M||E.numSpotShadows!==m||E.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=S,n.rectArea.length=w,n.point.length=g,n.hemi.length=x,n.sunShadow.length=A,n.sunShadowMap.length=A,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,E.sunLength=f,E.directionalLength=p,E.pointLength=g,E.spotLength=S,E.rectAreaLength=w,E.hemiLength=x,E.numSunShadows=A,E.numDirectionalShadows=C,E.numPointShadows=M,E.numSpotShadows=m,E.numSpotMaps=b,n.version=i_++)}function l(c,h){let d=0,u=0,f=0,A=0,_=0,p=0,g=h.matrixWorldInverse;for(let S=0,w=c.length;S<w;S++){let x=c[S];if(x.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),d++}else if(x.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(x.isSpotLight){let C=n.spot[A];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),A++}else if(x.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function cf(i){let t=new r_(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function a_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cf(i),t.set(s,[o])):r>=a.length?(o=new cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function u_(i,t,e){let n=new Wi,s=new ut,r=new ut,a=new be,o=new Qo,l=new Zo,c={},h=e.maxTextureSize,d={[pi]:Ve,[Ve]:pi,[mn]:mn},u=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:o_,fragmentShader:l_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let A=new Ee;A.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(A,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(M,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===nd&&(ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let L=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Li),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=g!==this.type;N&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(V=>V.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,V=M.length;G<V;G++){let W=M[G],O=W.shadow;if(O===void 0){ie("WebGLShadowMap:",W,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Z=O.getFrameExtents();s.multiply(Z),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,O.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=X,O.map===null||N===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===dr){if(W.isPointLight){ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new Xe(s.x,s.y,{format:is,type:sn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),O.map.texture.name=W.name+".shadowMap",O.map.depthTexture=new Di(s.x,s.y,Wn),O.map.depthTexture.name=W.name+".shadowMapDepth",O.map.depthTexture.format=di,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fe,O.map.depthTexture.magFilter=Fe}else W.isPointLight?(O.map=new Da(s.x),O.map.depthTexture=new Xr(s.x,ii)):(O.map=new Xe(s.x,s.y),O.map.depthTexture=new Di(s.x,s.y,ii)),O.map.depthTexture.name=W.name+".shadowMap",O.map.depthTexture.format=di,this.type===bs?(O.map.depthTexture.compareFunction=X?Sh:yh,O.map.depthTexture.minFilter=yn,O.map.depthTexture.magFilter=yn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=Fe,O.map.depthTexture.magFilter=Fe);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let it=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();W.isPointLight!==!0&&O.updateMatrices(W,b);let _t=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:b.layers;for(let Pt=0;Pt<it;Pt++){let Vt=O.getCamera(Pt);if(W.isPointLight){let et=O.camera,Et=O.matrix,zt=W.distance||et.far;zt!==et.far&&(et.far=zt,et.updateProjectionMatrix()),Ia.setFromMatrixPosition(W.matrixWorld),et.position.copy(Ia),Fh.copy(et.position),Fh.add(c_[Pt]),et.up.copy(h_[Pt]),et.lookAt(Fh),et.updateMatrixWorld(),Et.makeTranslation(-Ia.x,-Ia.y,-Ia.z),hf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),O._frustum.setFromProjectionMatrix(hf,et.coordinateSystem,et.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(O.map),i.clear());let et=O.getViewport(Pt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),U.viewport(a)}n=O.getFrustum(Pt),x(m,b,Vt,W,_t,this.type)}O.isPointLightShadow!==!0&&this.type===dr&&S(O,b),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(L,E,P)};function S(M,m){let b=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Xe(s.x,s.y,{format:is,type:sn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(m,null,b,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(m,null,b,f,_,null)}function w(M,m,b,L){let E=null,P=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)E=P;else if(E=b.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=E.uuid,N=m.uuid,G=c[U];G===void 0&&(G={},c[U]=G);let V=G[N];V===void 0&&(V=E.clone(),G[N]=V,m.addEventListener("dispose",C)),E=V}if(E.visible=m.visible,E.wireframe=m.wireframe,L===dr?E.side=m.shadowSide!==null?m.shadowSide:m.side:E.side=m.shadowSide!==null?m.shadowSide:d[m.side],E.alphaMap=m.alphaMap,E.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,E.map=m.map,E.clipShadows=m.clipShadows,E.clippingPlanes=m.clippingPlanes,E.clipIntersection=m.clipIntersection,E.displacementMap=m.displacementMap,E.displacementScale=m.displacementScale,E.displacementBias=m.displacementBias,E.wireframeLinewidth=m.wireframeLinewidth,E.linewidth=m.linewidth,b.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let U=i.properties.get(E);U.light=b}return E}function x(M,m,b,L,E,P){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===dr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let G=t.update(M),V=M.material;if(Array.isArray(V)){let W=G.groups;for(let O=0,Z=W.length;O<Z;O++){let X=W[O],it=V[X.materialIndex];if(it&&it.visible){let _t=w(M,it,L,P);M.onBeforeShadow(i,M,m,b,G,_t,X),i.renderBufferDirect(b,null,G,_t,M,X),M.onAfterShadow(i,M,m,b,G,_t,X)}}}else if(V.visible){let W=w(M,V,L,P);M.onBeforeShadow(i,M,m,b,G,W,null),i.renderBufferDirect(b,null,G,W,M,null),M.onAfterShadow(i,M,m,b,G,W,null)}}let N=M.children;for(let G=0,V=N.length;G<V;G++)x(N[G],m,b,L,E,P)}function C(M){M.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],E=M.target.uuid;E in L&&(L[E].dispose(),delete L[E])}}}function d_(i,t){function e(){let D=!1,rt=new be,mt=null,bt=new be(0,0,0,0);return{setMask:function(It){mt!==It&&!D&&(i.colorMask(It,It,It,It),mt=It)},setLocked:function(It){D=It},setClear:function(It,Lt,ne,pt,de){de===!0&&(It*=pt,Lt*=pt,ne*=pt),rt.set(It,Lt,ne,pt),bt.equals(rt)===!1&&(i.clearColor(It,Lt,ne,pt),bt.copy(rt))},reset:function(){D=!1,mt=null,bt.set(-1,0,0,0)}}}function n(){let D=!1,rt=!1,mt=null,bt=null,It=null;return{setReversed:function(Lt){if(rt!==Lt){let ne=t.get("EXT_clip_control");Lt?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),rt=Lt;let pt=It;It=null,this.setClear(pt)}},getReversed:function(){return rt},setTest:function(Lt){Lt?lt(i.DEPTH_TEST):j(i.DEPTH_TEST)},setMask:function(Lt){mt!==Lt&&!D&&(i.depthMask(Lt),mt=Lt)},setFunc:function(Lt){if(rt&&(Lt=Nd[Lt]),bt!==Lt){switch(Lt){case Co:i.depthFunc(i.NEVER);break;case Ro:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Do:i.depthFunc(i.GEQUAL);break;case Lo:i.depthFunc(i.GREATER);break;case Uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Lt}},setLocked:function(Lt){D=Lt},setClear:function(Lt){It!==Lt&&(It=Lt,rt&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){D=!1,mt=null,bt=null,It=null,rt=!1}}}function s(){let D=!1,rt=null,mt=null,bt=null,It=null,Lt=null,ne=null,pt=null,de=null;return{setTest:function(Jt){D||(Jt?lt(i.STENCIL_TEST):j(i.STENCIL_TEST))},setMask:function(Jt){rt!==Jt&&!D&&(i.stencilMask(Jt),rt=Jt)},setFunc:function(Jt,Ot,fe){(mt!==Jt||bt!==Ot||It!==fe)&&(i.stencilFunc(Jt,Ot,fe),mt=Jt,bt=Ot,It=fe)},setOp:function(Jt,Ot,fe){(Lt!==Jt||ne!==Ot||pt!==fe)&&(i.stencilOp(Jt,Ot,fe),Lt=Jt,ne=Ot,pt=fe)},setLocked:function(Jt){D=Jt},setClear:function(Jt){de!==Jt&&(i.clearStencil(Jt),de=Jt)},reset:function(){D=!1,rt=null,mt=null,bt=null,It=null,Lt=null,ne=null,pt=null,de=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,A=[],_=null,p=!1,g=null,S=null,w=null,x=null,C=null,M=null,m=null,b=new $t(0,0,0),L=0,E=!1,P=null,U=null,N=null,G=null,V=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Z=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=Z>=1):X.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=Z>=2);let it=null,_t={},Pt=i.getParameter(i.SCISSOR_BOX),Vt=i.getParameter(i.VIEWPORT),et=new be().fromArray(Pt),Et=new be().fromArray(Vt);function zt(D,rt,mt,bt){let It=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(D,Lt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<mt;ne++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,It):i.texImage2D(rt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,It);return Lt}let nt={};nt[i.TEXTURE_2D]=zt(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=zt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=zt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=zt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ks),yt(!1),dt(ah),lt(i.CULL_FACE),xt(Li);function lt(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function j(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Mt(D,rt){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===rt&&u[i.READ_FRAMEBUFFER]===rt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,rt),u[i.DRAW_FRAMEBUFFER]=rt,u[i.READ_FRAMEBUFFER]=rt,!0):u[D]===rt?!1:(i.bindFramebuffer(D,rt),u[D]=rt,!0)}function ct(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function kt(D,rt){let mt=A,bt=!1;if(D){mt=f.get(rt),mt===void 0&&(mt=[],f.set(rt,mt));let It=D.textures;if(mt.length!==It.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ne=It.length;Lt<ne;Lt++)mt[Lt]=i.COLOR_ATTACHMENT0+Lt;mt.length=It.length,bt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(mt)}function Wt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let at={[Es]:i.FUNC_ADD,[sd]:i.FUNC_SUBTRACT,[rd]:i.FUNC_REVERSE_SUBTRACT};at[ad]=i.MIN,at[od]=i.MAX;let At={[ld]:i.ZERO,[cd]:i.ONE,[hd]:i.SRC_COLOR,[ch]:i.SRC_ALPHA,[gd]:i.SRC_ALPHA_SATURATE,[pd]:i.DST_COLOR,[dd]:i.DST_ALPHA,[ud]:i.ONE_MINUS_SRC_COLOR,[hh]:i.ONE_MINUS_SRC_ALPHA,[md]:i.ONE_MINUS_DST_COLOR,[fd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[_d]:i.ONE_MINUS_CONSTANT_COLOR,[xd]:i.CONSTANT_ALPHA,[vd]:i.ONE_MINUS_CONSTANT_ALPHA};function xt(D,rt,mt,bt,It,Lt,ne,pt,de,Jt){if(D===Li){p===!0&&(j(i.BLEND),p=!1);return}if(p===!1&&(lt(i.BLEND),p=!0),D!==id){if(D!==g||Jt!==E){if((S!==Es||C!==Es)&&(i.blendEquation(i.FUNC_ADD),S=Es,C=Es),Jt)switch(D){case es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:se("WebGLState: Invalid blending: ",D);break}else switch(D){case es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case oh:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lh:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",D);break}w=null,x=null,M=null,m=null,b.set(0,0,0),L=0,g=D,E=Jt}return}It=It||rt,Lt=Lt||mt,ne=ne||bt,(rt!==S||It!==C)&&(i.blendEquationSeparate(at[rt],at[It]),S=rt,C=It),(mt!==w||bt!==x||Lt!==M||ne!==m)&&(i.blendFuncSeparate(At[mt],At[bt],At[Lt],At[ne]),w=mt,x=bt,M=Lt,m=ne),(pt.equals(b)===!1||de!==L)&&(i.blendColor(pt.r,pt.g,pt.b,de),b.copy(pt),L=de),g=D,E=!1}function Ut(D,rt){D.side===mn?j(i.CULL_FACE):lt(i.CULL_FACE);let mt=D.side===Ve;rt&&(mt=!mt),yt(mt),D.blending===es&&D.transparent===!1?xt(Li):xt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let bt=D.stencilWrite;o.setTest(bt),bt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Zt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):j(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(D){P!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),P=D)}function dt(D){D!==td?(lt(i.CULL_FACE),D!==U&&(D===ah?i.cullFace(i.BACK):D===ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):j(i.CULL_FACE),U=D}function vt(D){D!==N&&(O&&i.lineWidth(D),N=D)}function Zt(D,rt,mt){D?(lt(i.POLYGON_OFFSET_FILL),(G!==rt||V!==mt)&&(G=rt,V=mt,a.getReversed()&&(rt=-rt,mt=-mt),i.polygonOffset(rt,mt))):j(i.POLYGON_OFFSET_FILL)}function ae(D){D?lt(i.SCISSOR_TEST):j(i.SCISSOR_TEST)}function oe(D){D===void 0&&(D=i.TEXTURE0+W-1),it!==D&&(i.activeTexture(D),it=D)}function F(D,rt,mt){mt===void 0&&(it===null?mt=i.TEXTURE0+W-1:mt=it);let bt=_t[mt];bt===void 0&&(bt={type:void 0,texture:void 0},_t[mt]=bt),(bt.type!==D||bt.texture!==rt)&&(it!==mt&&(i.activeTexture(mt),it=mt),i.bindTexture(D,rt||nt[D]),bt.type=D,bt.texture=rt)}function pe(){let D=_t[it];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function re(){try{i.compressedTexImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function ee(){try{i.compressedTexImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function St(){try{i.texSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function jt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function Qt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){se("WebGLState:",D)}}function v(){try{i.texStorage3D(...arguments)}catch(D){se("WebGLState:",D)}}function J(){try{i.texImage2D(...arguments)}catch(D){se("WebGLState:",D)}}function gt(){try{i.texImage3D(...arguments)}catch(D){se("WebGLState:",D)}}function ht(D){return d[D]!==void 0?d[D]:i.getParameter(D)}function wt(D,rt){d[D]!==rt&&(i.pixelStorei(D,rt),d[D]=rt)}function Dt(D){et.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),et.copy(D))}function st(D){Et.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Et.copy(D))}function ot(D,rt){let mt=c.get(rt);mt===void 0&&(mt=new WeakMap,c.set(rt,mt));let bt=mt.get(D);bt===void 0&&(bt=i.getUniformBlockIndex(rt,D.name),i.uniformBlockBinding(rt,bt,bt),mt.set(D,bt))}function Tt(D,rt,mt){let It=c.get(rt).get(D);l[It]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,It,mt),l[It]=mt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},it=null,_t={},u={},l={},f=new WeakMap,A=[],_=null,p=!1,g=null,S=null,w=null,x=null,C=null,M=null,m=null,b=new $t(0,0,0),L=0,E=!1,P=null,U=null,N=null,G=null,V=null,et.set(0,0,i.canvas.width,i.canvas.height),Et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:j,bindFramebuffer:Mt,getBoundFramebuffer:ct,drawBuffers:kt,useProgram:Wt,setBlending:xt,setMaterial:Ut,setFlipSided:yt,setCullFace:dt,setLineWidth:vt,setPolygonOffset:Zt,setScissorTest:ae,activeTexture:oe,bindTexture:F,unbindTexture:pe,compressedTexImage2D:re,compressedTexImage3D:ee,texImage2D:J,texImage3D:gt,pixelStorei:wt,getParameter:ht,updateUBOMapping:ot,uniformBlockBinding:Tt,texStorage2D:R,texStorage3D:v,texSubImage2D:St,texSubImage3D:Ce,compressedTexSubImage2D:jt,compressedTexSubImage3D:Qt,scissor:Dt,viewport:st,reset:Gt}}function f_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,d=new Set,u,f=new WeakMap,A=new Set,_=new FinalizationRegistry(R=>A.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,v){return p?new OffscreenCanvas(R,v):Or("canvas")}function S(R,v,J){let gt=1,ht=Qt(R);if((ht.width>J||ht.height>J)&&(gt=J/Math.max(ht.width,ht.height)),gt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let wt=Math.floor(gt*ht.width),Dt=Math.floor(gt*ht.height);u===void 0&&(u=g(wt,Dt));let st=v?g(wt,Dt):u;return st.width=wt,st.height=Dt,st.getContext("2d").drawImage(R,0,0,wt,Dt),ie("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+Dt+")."),st}else return"data"in R&&ie("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),R;return R}function w(R){return R.type===Wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function x(R){i.generateMipmap(R)}function C(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,v,J,gt,ht,wt=!1){if(R!==null){if(i[R]!==void 0)return i[R];ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Dt;gt&&(Dt=t.get("EXT_texture_norm16"),Dt||ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let st=v;if(v===i.RED&&(J===i.FLOAT&&(st=i.R32F),J===i.HALF_FLOAT&&(st=i.R16F),J===i.UNSIGNED_BYTE&&(st=i.R8),J===i.UNSIGNED_SHORT&&Dt&&(st=Dt.R16_EXT),J===i.SHORT&&Dt&&(st=Dt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.R8UI),J===i.UNSIGNED_SHORT&&(st=i.R16UI),J===i.UNSIGNED_INT&&(st=i.R32UI),J===i.BYTE&&(st=i.R8I),J===i.SHORT&&(st=i.R16I),J===i.INT&&(st=i.R32I)),v===i.RG&&(J===i.FLOAT&&(st=i.RG32F),J===i.HALF_FLOAT&&(st=i.RG16F),J===i.UNSIGNED_BYTE&&(st=i.RG8),J===i.UNSIGNED_SHORT&&Dt&&(st=Dt.RG16_EXT),J===i.SHORT&&Dt&&(st=Dt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RG8UI),J===i.UNSIGNED_SHORT&&(st=i.RG16UI),J===i.UNSIGNED_INT&&(st=i.RG32UI),J===i.BYTE&&(st=i.RG8I),J===i.SHORT&&(st=i.RG16I),J===i.INT&&(st=i.RG32I)),v===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGB8UI),J===i.UNSIGNED_SHORT&&(st=i.RGB16UI),J===i.UNSIGNED_INT&&(st=i.RGB32UI),J===i.BYTE&&(st=i.RGB8I),J===i.SHORT&&(st=i.RGB16I),J===i.INT&&(st=i.RGB32I)),v===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),J===i.UNSIGNED_INT&&(st=i.RGBA32UI),J===i.BYTE&&(st=i.RGBA8I),J===i.SHORT&&(st=i.RGBA16I),J===i.INT&&(st=i.RGBA32I)),v===i.RGB&&(J===i.UNSIGNED_SHORT&&Dt&&(st=Dt.RGB16_EXT),J===i.SHORT&&Dt&&(st=Dt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(st=i.R11F_G11F_B10F)),v===i.RGBA){let ot=wt?Br:xe.getTransfer(ht);J===i.FLOAT&&(st=i.RGBA32F),J===i.HALF_FLOAT&&(st=i.RGBA16F),J===i.UNSIGNED_BYTE&&(st=ot===Se?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Dt&&(st=Dt.RGBA16_EXT),J===i.SHORT&&Dt&&(st=Dt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function m(R,v){let J;return R?v===null||v===ii||v===Cs?J=i.DEPTH24_STENCIL8:v===Wn?J=i.DEPTH32F_STENCIL8:v===fr&&(J=i.DEPTH24_STENCIL8,ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ii||v===Cs?J=i.DEPTH_COMPONENT24:v===Wn?J=i.DEPTH_COMPONENT32F:v===fr&&(J=i.DEPTH_COMPONENT16),J}function b(R,v){return w(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?v.mipmaps.length:1}function L(R){let v=new WeakRef(R);n.get(R).__ref=v,A.add(v),_.register(R,v,v)}function E(R){let v=n.get(R).__ref;v!==void 0&&(A.delete(v),_.unregister(v))}function P(R){N(R.target)}function U(R){G(R.target)}function N(R){R.removeEventListener("dispose",P),E(R),W(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function G(R){R.removeEventListener("dispose",U),E(R),Z(R)}function V(){for(let R of A){let v=R.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):N(v))}A.clear(),d.clear()}function W(R){let v=n.get(R);if(v.__webglInit===void 0)return;let J=R.source,gt=f.get(J);if(gt){let ht=gt[v.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&O(R),Object.keys(gt).length===0&&f.delete(J)}n.remove(R)}function O(R){let v=n.get(R);i.deleteTexture(v.__webglTexture);let J=R.source,gt=f.get(J);delete gt[v.__cacheKey],a.memory.textures--}function Z(R){let v=n.get(R);v.__depthDisposeCallback&&v.__depthDisposeCallback();let J=R.depthTexture;if(J&&J.renderTarget===R&&N(J),R.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(v.__webglFramebuffer[ht]))for(let wt=0;wt<v.__webglFramebuffer[ht].length;wt++)i.deleteFramebuffer(v.__webglFramebuffer[ht][wt]);else i.deleteFramebuffer(v.__webglFramebuffer[ht]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ht])}else{if(Array.isArray(v.__webglFramebuffer))for(let ht=0;ht<v.__webglFramebuffer.length;ht++)i.deleteFramebuffer(v.__webglFramebuffer[ht]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ht=0;ht<v.__webglColorRenderbuffer.length;ht++)v.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ht]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let gt=R.textures;for(let ht=0,wt=gt.length;ht<wt;ht++){let Dt=n.get(gt[ht]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(gt[ht])}n.remove(R)}let X=0;function it(){X=0}function _t(){return X}function Pt(R){X=R}function Vt(){let R=X;return R>=s.maxTextures&&ie("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function et(R){let v=[];return v.push(R.wrapS),v.push(R.wrapT),v.push(R.wrapR||0),v.push(R.magFilter),v.push(R.minFilter),v.push(R.anisotropy),v.push(R.internalFormat),v.push(R.format),v.push(R.type),v.push(R.generateMipmaps),v.push(R.mipmapsAutoUpdate),v.push(R.premultiplyAlpha),v.push(R.flipY),v.push(R.unpackAlignment),v.push(R.colorSpace),v.join()}function Et(R,v){let J=n.get(R);if(R.isVideoTexture&&Ce(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&J.__version!==R.version){let gt=R.image;if(gt===null)ie("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)ie("WebGLRenderer: Texture marked for update but image is incomplete");else{xt(J,R,v);return}}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+v)}function zt(R,v){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){xt(J,R,v);return}else R.isExternalTexture&&(J.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+v)}function nt(R,v){let J=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&J.__version!==R.version){xt(J,R,v);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+v)}function lt(R,v){let J=n.get(R);if(R.version>0&&J.__version!==R.version){Ut(J,R,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+v)}let j={[ps]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[No]:i.MIRRORED_REPEAT},Mt={[Fe]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[fh]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},ct={[Td]:i.NEVER,[bh]:i.ALWAYS,[Cd]:i.LESS,[yh]:i.LEQUAL,[Rd]:i.EQUAL,[Sh]:i.GEQUAL,[Id]:i.GREATER,[Pd]:i.NOTEQUAL};function kt(R,v){let J=v.magFilter,gt=v.minFilter;if(v.type===Wn&&v.format!==di&&v.format!==gi&&t.has("OES_texture_float_linear")===!1&&((J!==Fe||gt!==Fe&&gt!==ul)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=Fe,gt=gt!==Fe&&gt!==yn&&v.mipmaps.length>0?ul:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,j[v.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,j[v.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,j[v.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Mt[J]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Mt[gt]),v.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Fe||v.minFilter!==fh&&v.minFilter!==Ts||v.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Wt(R,v){let J=!1;R.__webglInit===void 0&&(R.__webglInit=!0,v.addEventListener("dispose",P),L(v));let gt=v.source,ht=f.get(gt);ht===void 0&&(ht={},f.set(gt,ht));let wt=et(v);if(wt!==R.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ht[wt].usedTimes++;let Dt=ht[R.__cacheKey];Dt!==void 0&&(ht[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&O(v)),R.__cacheKey=wt,R.__webglTexture=ht[wt].texture}return J}function at(R,v,J){return Math.floor(Math.floor(R/J)/v)}function At(R,v,J,gt){let wt=R.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,J,gt,v.data);else{wt.sort((Gt,D)=>Gt.start-D.start);let Dt=0;for(let Gt=1;Gt<wt.length;Gt++){let D=wt[Dt],rt=wt[Gt],mt=D.start+D.count,bt=at(rt.start,v.width,4),It=at(D.start,v.width,4);rt.start<=mt+1&&bt===It&&at(rt.start+rt.count-1,v.width,4)===bt?D.count=Math.max(D.count,rt.start+rt.count-D.start):(++Dt,wt[Dt]=rt)}wt.length=Dt+1;let st=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Gt=0,D=wt.length;Gt<D;Gt++){let rt=wt[Gt],mt=Math.floor(rt.start/4),bt=Math.ceil(rt.count/4),It=mt%v.width,Lt=Math.floor(mt/v.width),ne=bt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,It,Lt,ne,pt,J,gt,v.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,st),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function xt(R,v,J){let gt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(gt=i.TEXTURE_3D);let ht=Wt(R,v),wt=v.source;e.bindTexture(gt,R.__webglTexture,i.TEXTURE0+J);let Dt=n.get(wt);if(wt.version!==Dt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let pt=xe.getPrimaries(xe.workingColorSpace),de=v.colorSpace===Ni?null:xe.getPrimaries(v.colorSpace),Jt=v.colorSpace===Ni||pt===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let ot=S(v.image,!1,s.maxTextureSize);ot=jt(v,ot);let Tt=r.convert(v.format,v.colorSpace),Gt=r.convert(v.type),D=M(v.internalFormat,Tt,Gt,v.normalized,v.colorSpace,v.isVideoTexture);kt(gt,v);let rt,mt=v.mipmaps,bt=v.isVideoTexture!==!0,It=Dt.__version===void 0||ht===!0,Lt=wt.dataReady,ne=b(v,ot);if(v.isDepthTexture)D=m(v.format===gi,v.type),It&&(bt?e.texStorage2D(i.TEXTURE_2D,1,D,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,D,ot.width,ot.height,0,Tt,Gt,null));else if(v.isDataTexture)if(mt.length>0){bt&&It&&e.texStorage2D(i.TEXTURE_2D,ne,D,mt[0].width,mt[0].height);for(let pt=0,de=mt.length;pt<de;pt++)rt=mt[pt],bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,Tt,Gt,rt.data):e.texImage2D(i.TEXTURE_2D,pt,D,rt.width,rt.height,0,Tt,Gt,rt.data);v.generateMipmaps=!1}else bt?(It&&e.texStorage2D(i.TEXTURE_2D,ne,D,ot.width,ot.height),Lt&&At(v,ot,Tt,Gt)):e.texImage2D(i.TEXTURE_2D,0,D,ot.width,ot.height,0,Tt,Gt,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){bt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,D,mt[0].width,mt[0].height,ot.depth);for(let pt=0,de=mt.length;pt<de;pt++)if(rt=mt[pt],v.format!==si)if(Tt!==null)if(bt){if(Lt)if(v.layerUpdates.size>0){let Jt=Lh(rt.width,rt.height,v.format,v.type);for(let Ot of v.layerUpdates){let fe=rt.data.subarray(Ot*Jt/rt.data.BYTES_PER_ELEMENT,(Ot+1)*Jt/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ot,rt.width,rt.height,1,Tt,fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,ot.depth,Tt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,D,rt.width,rt.height,ot.depth,0,rt.data,0,0);else ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,rt.width,rt.height,ot.depth,Tt,Gt,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,D,rt.width,rt.height,ot.depth,0,Tt,Gt,rt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{bt&&It&&e.texStorage2D(i.TEXTURE_2D,ne,D,mt[0].width,mt[0].height);for(let pt=0,de=mt.length;pt<de;pt++)rt=mt[pt],v.format!==si?Tt!==null?bt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,Tt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,D,rt.width,rt.height,0,rt.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,rt.width,rt.height,Tt,Gt,rt.data):e.texImage2D(i.TEXTURE_2D,pt,D,rt.width,rt.height,0,Tt,Gt,rt.data)}else if(v.isDataArrayTexture)if(bt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,D,ot.width,ot.height,ot.depth),Lt)if(v.layerUpdates.size>0){let pt=Lh(ot.width,ot.height,v.format,v.type);for(let de of v.layerUpdates){let Jt=ot.data.subarray(de*pt/ot.data.BYTES_PER_ELEMENT,(de+1)*pt/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,ot.width,ot.height,1,Tt,Gt,Jt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Gt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ot.width,ot.height,ot.depth,0,Tt,Gt,ot.data);else if(v.isData3DTexture)bt?(It&&e.texStorage3D(i.TEXTURE_3D,ne,D,ot.width,ot.height,ot.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Gt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,D,ot.width,ot.height,ot.depth,0,Tt,Gt,ot.data);else if(v.isFramebufferTexture){if(It)if(bt)e.texStorage2D(i.TEXTURE_2D,ne,D,ot.width,ot.height);else{let pt=ot.width,de=ot.height;for(let Jt=0;Jt<ne;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,D,pt,de,0,Tt,Gt,null),pt>>=1,de>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==pt){pt.appendChild(ot),d.add(v),pt.onpaint=fe=>{let Oe=fe.changedElements;for(let T of d)Oe.includes(T.image)&&(T.needsUpdate=!0)},pt.requestPaint();return}let de;try{de=pt.getElementImageDefaultSize(ot)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;pt.requestPaint();return}let Jt=Math.ceil(de.width),Ot=Math.ceil(de.height);if(Jt===0||Ot===0)return;(It||R.__width!==Jt||R.__height!==Ot)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Ot,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Jt,R.__height=Ot),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ot,{width:Jt,height:Ot}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(bt&&It){let pt=Qt(mt[0]);e.texStorage2D(i.TEXTURE_2D,ne,D,pt.width,pt.height)}for(let pt=0,de=mt.length;pt<de;pt++)rt=mt[pt],bt?Lt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Tt,Gt,rt):e.texImage2D(i.TEXTURE_2D,pt,D,Tt,Gt,rt);v.generateMipmaps=!1}else if(bt){if(It){let pt=Qt(ot);e.texStorage2D(i.TEXTURE_2D,ne,D,pt.width,pt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Gt,ot)}else e.texImage2D(i.TEXTURE_2D,0,D,Tt,Gt,ot);w(v)&&v.mipmapsAutoUpdate===!0&&x(gt),Dt.__version=wt.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function Ut(R,v,J){if(v.image.length!==6)return;let gt=Wt(R,v),ht=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+J);let wt=n.get(ht);if(ht.version!==wt.__version||gt===!0){e.activeTexture(i.TEXTURE0+J);let Dt=xe.getPrimaries(xe.workingColorSpace),st=v.colorSpace===Ni?null:xe.getPrimaries(v.colorSpace),ot=v.colorSpace===Ni||Dt===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let Tt=v.isCompressedTexture||v.image[0].isCompressedTexture,Gt=v.image[0]&&v.image[0].isDataTexture,D=[];for(let Ot=0;Ot<6;Ot++)!Tt&&!Gt?D[Ot]=S(v.image[Ot],!0,s.maxCubemapSize):D[Ot]=Gt?v.image[Ot].image:v.image[Ot],D[Ot]=jt(v,D[Ot]);let rt=D[0],mt=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),It=M(v.internalFormat,mt,bt,v.normalized,v.colorSpace),Lt=v.isVideoTexture!==!0,ne=wt.__version===void 0||gt===!0,pt=ht.dataReady,de=b(v,rt);kt(i.TEXTURE_CUBE_MAP,v);let Jt;if(v.isDepthTexture){if(It=m(v.format===gi,v.type),ne)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,rt.width,rt.height);else for(let Ot=0;Ot<6;Ot++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,rt.width,rt.height,0,mt,bt,null)}else if(Tt){Lt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,It,rt.width,rt.height);for(let Ot=0;Ot<6;Ot++){Jt=D[Ot].mipmaps;for(let fe=0;fe<Jt.length;fe++){let Oe=Jt[fe];v.format!==si?mt!==null?Lt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe,0,0,Oe.width,Oe.height,mt,Oe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe,It,Oe.width,Oe.height,0,Oe.data):ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe,0,0,Oe.width,Oe.height,mt,bt,Oe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe,It,Oe.width,Oe.height,0,mt,bt,Oe.data)}}}else{if(Jt=v.mipmaps,Lt&&ne){Jt.length>0&&de++;let Ot=Qt(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,It,Ot.width,Ot.height)}for(let Ot=0;Ot<6;Ot++)if(Gt){Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,D[Ot].width,D[Ot].height,mt,bt,D[Ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,D[Ot].width,D[Ot].height,0,mt,bt,D[Ot].data);for(let fe=0;fe<Jt.length;fe++){let T=Jt[fe].image[Ot].image;Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe+1,0,0,T.width,T.height,mt,bt,T.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe+1,It,T.width,T.height,0,mt,bt,T.data)}}else{Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,0,0,mt,bt,D[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,0,It,mt,bt,D[Ot]);for(let fe=0;fe<Jt.length;fe++){let Oe=Jt[fe];Lt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe+1,0,0,mt,bt,Oe.image[Ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ot,fe+1,It,mt,bt,Oe.image[Ot])}}}w(v)&&v.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),wt.__version=ht.version,v.onUpdate&&v.onUpdate(v)}R.__version=v.version}function yt(R,v,J,gt,ht,wt){let Dt=r.convert(J.format,J.colorSpace),st=r.convert(J.type),ot=M(J.internalFormat,Dt,st,J.normalized,J.colorSpace),Tt=n.get(v),Gt=n.get(J);if(Gt.__renderTarget=v,!Tt.__hasExternalTextures){let D=Math.max(1,v.width>>wt),rt=Math.max(1,v.height>>wt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,ot,D,rt,v.depth,0,Dt,st,null):e.texImage2D(ht,wt,ot,D,rt,0,Dt,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),St(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,ht,Gt.__webglTexture,0,ee(v)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,ht,Gt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(R,v,J){if(i.bindRenderbuffer(i.RENDERBUFFER,R),v.depthBuffer){let gt=v.depthTexture,ht=gt&&gt.isDepthTexture?gt.type:null,wt=m(v.stencilBuffer,ht),Dt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(v),wt,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(v),wt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,wt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,R)}else{let gt=v.textures;for(let ht=0;ht<gt.length;ht++){let wt=gt[ht],Dt=r.convert(wt.format,wt.colorSpace),st=r.convert(wt.type),ot=M(wt.internalFormat,Dt,st,wt.normalized,wt.colorSpace);St(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(v),ot,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(v),ot,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ot,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(R,v,J){let gt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(v.depthTexture);ht.__renderTarget=v;let wt=gt?v.depthTexture.image[0]:v.depthTexture.image;(!ht.__webglTexture||wt.width!==v.width||wt.height!==v.height)&&(wt.width=v.width,wt.height=v.height,v.depthTexture.needsUpdate=!0),gt?lt(v.depthTexture,0):Et(v.depthTexture,0);let Dt=ht.__webglTexture,st=ee(v),ot=gt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Tt=v.depthTexture.format===gi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===di)St(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,Dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,Dt,0);else if(v.depthTexture.format===gi)St(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ot,Dt,0,st):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ot,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(R){let v=n.get(R),J=R.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==R.depthTexture){let gt=R.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),gt){let ht=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,gt.removeEventListener("dispose",ht)};gt.addEventListener("dispose",ht),v.__depthDisposeCallback=ht}v.__boundDepthTexture=gt}if(R.depthTexture&&!v.__autoAllocateDepthBuffer)if(J)for(let gt=0;gt<6;gt++)vt(v.__webglFramebuffer[gt],R,gt);else R.texture.mipmaps.length>0?vt(v.__webglFramebuffer[0],R,0):vt(v.__webglFramebuffer,R,0);else if(J){v.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[gt]),v.__webglDepthbuffer[gt]===void 0)v.__webglDepthbuffer[gt]=i.createRenderbuffer(),dt(v.__webglDepthbuffer[gt],R,!1);else{let ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=v.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),dt(v.__webglDepthbuffer,R,!1);else{let ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,v,J){let gt=n.get(R);v!==void 0&&yt(gt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Zt(R)}function oe(R){let v=R.texture,J=n.get(R),gt=n.get(v);R.addEventListener("dispose",U),L(R);let ht=R.textures,wt=R.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=v.version,a.memory.textures++),wt){J.__webglFramebuffer=[];for(let st=0;st<6;st++)if(v.mipmaps.length>0){J.__webglFramebuffer[st]=[];for(let ot=0;ot<v.mipmaps.length;ot++)J.__webglFramebuffer[st][ot]=i.createFramebuffer()}else J.__webglFramebuffer[st]=i.createFramebuffer()}else{if(v.mipmaps.length>0){J.__webglFramebuffer=[];for(let st=0;st<v.mipmaps.length;st++)J.__webglFramebuffer[st]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let st=0,ot=ht.length;st<ot;st++){let Tt=n.get(ht[st]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&St(R)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let st=0;st<ht.length;st++){let ot=ht[st];J.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[st]);let Tt=r.convert(ot.format,ot.colorSpace),Gt=r.convert(ot.type),D=M(ot.internalFormat,Tt,Gt,ot.normalized,ot.colorSpace,R.isXRRenderTarget===!0),rt=ee(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,J.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(J.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),kt(i.TEXTURE_CUBE_MAP,v);for(let st=0;st<6;st++)if(v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)yt(J.__webglFramebuffer[st][ot],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ot);else yt(J.__webglFramebuffer[st],R,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);w(v)?x(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let st=0,ot=ht.length;st<ot;st++){let Tt=ht[st],Gt=n.get(Tt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,Gt.__webglTexture),kt(D,Tt),yt(J.__webglFramebuffer,R,Tt,i.COLOR_ATTACHMENT0+st,D,0),w(Tt)&&x(D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(st=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,gt.__webglTexture),kt(st,v),v.mipmaps.length>0)for(let ot=0;ot<v.mipmaps.length;ot++)yt(J.__webglFramebuffer[ot],R,v,i.COLOR_ATTACHMENT0,st,ot);else yt(J.__webglFramebuffer,R,v,i.COLOR_ATTACHMENT0,st,0);w(v)?x(st):v.mipmaps.length>0&&i.texParameteri(st,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Zt(R)}function F(R){let v=R.textures;for(let J=0,gt=v.length;J<gt;J++){let ht=v[J];if(w(ht)&&ht.mipmapsAutoUpdate===!0){let wt=C(R),Dt=n.get(ht).__webglTexture;e.bindTexture(wt,Dt),x(wt),e.unbindTexture()}}}let pe=[];function re(R){if(R.samples>0){if(St(R)===!1){let v=R.textures,J=R.width,gt=R.height,ht=i.COLOR_BUFFER_BIT,wt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(R),st=v.length>1;if(st)for(let Tt=0;Tt<v.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Tt=0;Tt<v.length;Tt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);let Gt=n.get(v[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,J,gt,0,0,J,gt,ht,i.NEAREST),l===!0&&(pe.length=0,pe.push(i.COLOR_ATTACHMENT0+Tt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&pe.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let Tt=0;Tt<v.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Tt]);let Gt=n.get(v[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let v=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ee(R){return Math.min(s.maxSamples,R.samples)}function St(R){let v=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(R){let v=a.render.frame;h.get(R)!==v&&(h.set(R,v),R.update())}function jt(R,v){let J=R.colorSpace,gt=R.format,ht=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||J!==Fr&&J!==Ni&&(xe.getTransfer(J)===Se?(gt!==si||ht!==Tn)&&ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",J)),v}function Qt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Vt,this.resetTextureUnits=it,this.getTextureUnits=_t,this.setTextureUnits=Pt,this.setTexture2D=Et,this.setTexture2DArray=zt,this.setTexture3D=nt,this.setTextureCube=lt,this.rebindTextures=ae,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=re,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=St,this.dispose=V}function p_(i,t){function e(n,s=Ni){let r,a=xe.getTransfer(s);if(n===Tn)return i.UNSIGNED_BYTE;if(n===fl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===fr)return i.UNSIGNED_SHORT;if(n===dl)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===sn)return i.HALF_FLOAT;if(n===_h)return i.ALPHA;if(n===xh)return i.RGB;if(n===si)return i.RGBA;if(n===di)return i.DEPTH_COMPONENT;if(n===gi)return i.DEPTH_STENCIL;if(n===vh)return i.RED;if(n===ml)return i.RED_INTEGER;if(n===is)return i.RG;if(n===gl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===ba||n===Ma||n===Ea||n===wa)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ba)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ba)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sl||n===bl||n===Ml||n===El||n===wl||n===Ta||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sl||n===bl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ta)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Rl||n===Il||n===Pl||n===Dl||n===Ll||n===Ul||n===Nl||n===Fl||n===Bl||n===Ol||n===kl||n===zl||n===Hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Il)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ql||n===Xl||n===Ca||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ql)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function __(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ih(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,S,w,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&f(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),A(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,S,w):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ve&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ve&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let S=t.get(g),w=S.envMap,x=S.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(A_.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,S,w){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*S,p.scale.value=w*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,S){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ve&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let S=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function x_(i,t,e,n){let s={},r={};function a(S,w){let x=w.program;n.uniformBlockBinding(S,x,s[S.id])}function o(S,w){let x=s[S.id];x===void 0&&(A(S),x=l(S),s[S.id]=x,S.addEventListener("dispose",p));let C=w.program;n.updateUBOMapping(S,C);let M=t.render.frame;r[S.id]!==M&&(c(S),r[S.id]=M)}function l(S){let w=i.createBuffer(),x=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,x,C),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(S){let w=s[S.id],x=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,m=x.length;M<m;M++){let b=x[M];if(Array.isArray(b))for(let L=0,E=b.length;L<E;L++)h(b[L],M,L,C);else h(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,w,x,C){if(u(S,w,x,C)===!0){let M=S.__offset,m=S.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let E=m[L],P=_(E,!0);d(E,S.__data,b),b+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,S.__data)}}function d(S,w,x){typeof S=="number"||typeof S=="boolean"?w[x]=S:S.isMatrix3?(w[x]=S.elements[0],w[x+1]=S.elements[1],w[x+2]=S.elements[2],w[x+3]=0,w[x+4]=S.elements[3],w[x+5]=S.elements[4],w[x+6]=S.elements[5],w[x+7]=0,w[x+8]=S.elements[6],w[x+9]=S.elements[7],w[x+10]=S.elements[8],w[x+11]=0):ArrayBuffer.isView(S)?w.set(S.subarray(0,w.length-x),x):S.toArray(w,x)}function u(S,w,x,C){let M=S.value,m=w+"_"+x;if(Array.isArray(M)){C[m]===void 0&&(C[m]=[]);let b=C[m],L=!1;for(let E=0;E<M.length;E++)f(M[E],b,E)===!0&&(L=!0);return L}return f(M,C,m)}function f(S,w,x){if(w[x]===void 0)return typeof S=="number"||typeof S=="boolean"?w[x]=S:ArrayBuffer.isView(S)?w[x]=S.slice():w[x]=S.clone(),!0;{let C=w[x];if(typeof S=="number"||typeof S=="boolean"){if(C!==S)return w[x]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(C.equals(S)===!1)return C.copy(S),!0}}return!1}function A(S){let w=S.uniforms,x=0,C=16;for(let m=0,b=w.length;m<b;m++){let L=Array.isArray(w[m])?w[m]:[w[m]];for(let E=0,P=L.length;E<P;E++){let U=L[E],N=Array.isArray(U.value)?U.value:[U.value],G=Array.isArray(w[m])||Array.isArray(U.value),V=x;for(let O=0,Z=N.length;O<Z;O++){let X=N[O],it=_(X,G),_t=x%C,Pt=_t%it.boundary,Vt=_t+Pt;x+=Pt,Vt!==0&&C-Vt<it.storage&&(x+=C-Vt),O===0&&(V=x),x+=it.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((x-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let M=x%C;return M>0&&(x+=C-M),S.__size=x,S.__cache={},this}function _(S,w){let x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=16,x.storage=48):S.isMatrix4?(x.boundary=16,x.storage=64):S.isTexture?ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(x.boundary=16,x.storage=S.byteLength):ie("WebGLRenderer: Unsupported uniform value type.",S),w===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function p(S){let w=S.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:g}}function y_(){return Ai===null&&(Ai=new Ho(v_,16,16,is,sn),Ai.name="DFG_LUT",Ai.minFilter=yn,Ai.magFilter=yn,Ai.wrapS=hi,Ai.wrapT=hi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var Nm,Fm,Bm,Om,km,zm,Hm,Gm,Vm,Wm,qm,Xm,jm,Jm,Ym,Km,Qm,Zm,$m,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,A0,_0,x0,v0,y0,S0,b0,M0,E0,w0,T0,C0,R0,I0,P0,D0,L0,U0,N0,F0,B0,O0,k0,z0,H0,G0,V0,W0,q0,X0,j0,J0,Y0,K0,Q0,Z0,$0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,Ag,_g,xg,vg,yg,Sg,bg,Mg,Eg,wg,Tg,Cg,Rg,Ig,Pg,Dg,Lg,Ug,Ng,Fg,Bg,Og,kg,zg,Hg,Gg,Vg,Wg,qg,Xg,jg,Jg,Yg,Kg,Qg,Zg,$g,tA,eA,nA,iA,sA,rA,aA,oA,lA,cA,hA,uA,dA,fA,Ae,Da,Zl,pA,qd,mA,Bh,Bt,bn,Kl,AA,df,Xd,bA,MA,ff,pf,EA,wA,TA,tc,OA,mf,gf,Af,_f,xf,vf,jd,Jd,Yd,Kd,Qd,Oh,kh,zh,Nh,pr,T1,C1,tf,D1,Ql,O1,z1,G1,W1,X1,Y1,Gh,Vh,i_,o_,l_,c_,h_,hf,Ia,Fh,m_,g_,Wh,qh,A_,yf,v_,Ai,ec,Mn=Ge(()=>{Uh();Uh();Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Om=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,km=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,e0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`vec3 transformedNormal = objectNormal;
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
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,h0="gl_FragColor = linearToOutputTexel( gl_FragColor );",u0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,d0=`#ifdef USE_ENVMAP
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p0=`#ifdef USE_ENVMAP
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
#endif`,m0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,y0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,b0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,w0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,T0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,P0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
#endif`,D0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,L0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,N0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,H0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,q0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Y0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K0=`#ifdef USE_MORPHTARGETS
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
#endif`,Q0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`#include <common>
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
}`,Hg=`#if DEPTH_PACKING == 3200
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xg=`uniform float scale;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Jg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Kg=`#define LAMBERT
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
}`,Qg=`#define LAMBERT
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
}`,Zg=`#define MATCAP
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
}`,$g=`#define MATCAP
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
}`,tA=`#define NORMAL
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
}`,eA=`#define NORMAL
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
}`,nA=`#define PHONG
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
}`,iA=`#define PHONG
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
}`,sA=`#define STANDARD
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
}`,rA=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`,aA=`#define TOON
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
}`,oA=`#define TOON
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
}`,lA=`uniform float size;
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
}`,cA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,uA=`uniform vec3 color;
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
}`,dA=`uniform float rotation;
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
}`,fA=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:Bm,alphamap_pars_fragment:Om,alphatest_fragment:km,alphatest_pars_fragment:zm,aomap_fragment:Hm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Wm,begin_vertex:qm,beginnormal_vertex:Xm,bsdfs:jm,iridescence_fragment:Jm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Km,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:$m,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,defaultnormal_vertex:r0,displacementmap_pars_vertex:a0,displacementmap_vertex:o0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:h0,colorspace_pars_fragment:u0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:w0,envmap_vertex:g0,fog_vertex:A0,fog_pars_vertex:_0,fog_fragment:x0,fog_pars_fragment:v0,gradientmap_pars_fragment:y0,lightmap_pars_fragment:S0,lights_lambert_fragment:b0,lights_lambert_pars_fragment:M0,lights_pars_begin:E0,lights_toon_fragment:T0,lights_toon_pars_fragment:C0,lights_phong_fragment:R0,lights_phong_pars_fragment:I0,lights_physical_fragment:P0,lights_physical_pars_fragment:D0,lights_fragment_begin:L0,lights_fragment_maps:U0,lights_fragment_end:N0,lightprobes_pars_fragment:F0,logdepthbuf_fragment:B0,logdepthbuf_pars_fragment:O0,logdepthbuf_pars_vertex:k0,logdepthbuf_vertex:z0,map_fragment:H0,map_pars_fragment:G0,map_particle_fragment:V0,map_particle_pars_fragment:W0,metalnessmap_fragment:q0,metalnessmap_pars_fragment:X0,morphinstance_vertex:j0,morphcolor_vertex:J0,morphnormal_vertex:Y0,morphtarget_pars_vertex:K0,morphtarget_vertex:Q0,normal_fragment_begin:Z0,normal_fragment_maps:$0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:Ag,shadowmap_vertex:_g,shadowmask_pars_fragment:xg,skinbase_vertex:vg,skinning_pars_vertex:yg,skinning_vertex:Sg,skinnormal_vertex:bg,specularmap_fragment:Mg,specularmap_pars_fragment:Eg,tonemapping_fragment:wg,tonemapping_pars_fragment:Tg,transmission_fragment:Cg,transmission_pars_fragment:Rg,uv_pars_fragment:Ig,uv_pars_vertex:Pg,uv_vertex:Dg,worldpos_vertex:Lg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:Bg,cube_vert:Og,cube_frag:kg,depth_vert:zg,depth_frag:Hg,distance_vert:Gg,distance_frag:Vg,equirect_vert:Wg,equirect_frag:qg,linedashed_vert:Xg,linedashed_frag:jg,meshbasic_vert:Jg,meshbasic_frag:Yg,meshlambert_vert:Kg,meshlambert_frag:Qg,meshmatcap_vert:Zg,meshmatcap_frag:$g,meshnormal_vert:tA,meshnormal_frag:eA,meshphong_vert:nA,meshphong_frag:iA,meshphysical_vert:sA,meshphysical_frag:rA,meshtoon_vert:aA,meshtoon_frag:oA,points_vert:lA,points_frag:cA,shadow_vert:hA,shadow_frag:uA,sprite_vert:dA,sprite_frag:fA},Da=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new wn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Li});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=yn),new hr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new hr(1,10,null),this._boxMesh=new ze(new wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ui||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};pA=256,qd=256,mA=512,Bh=class{constructor(t){this._cubeMapGenerator=new Zl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ra(6/r),16),pA),o=Math.min(2*a,qd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=$l(a,!1,!1),n.texture.minFilter=yn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gA());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ui||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ra(s),qd),mA);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=$l(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Bt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},bn={basic:{uniforms:gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:gn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:gn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:gn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:gn([Bt.points,Bt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:gn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:gn([Bt.common,Bt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:gn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:gn([Bt.sprite,Bt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:gn([Bt.common,Bt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:gn([Bt.lights,Bt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};bn.physical={uniforms:gn([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};Kl={r:0,b:0,g:0},AA=new Te,df=new ue;df.set(-1,0,0,0,1,0,0,0,1);Xd=256,bA=3,MA=20,ff=256,pf=16,EA=3,wA=new I,TA=new $t,tc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=wA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,A=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(TA));let p=new hr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=A,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xd,Ra(t))}_fromTexture(t,e){t.mapping===Ui||t.mapping===ns?this._setSize(t.image.length===0?Xd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=$l(t,!1,!1),n=Math.log2(t)-bA;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$l(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=CA(),this._integrationMaterial=RA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-EA)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=IA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};OA={[ma]:"LINEAR_TONE_MAPPING",[ga]:"REINHARD_TONE_MAPPING",[Aa]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[xa]:"AGX_TONE_MAPPING",[va]:"NEUTRAL_TONE_MAPPING",[_a]:"CUSTOM_TONE_MAPPING"};mf=new Sn,gf=new Di(1,1),Af=new Xr(1),_f=new zr,xf=new ko,vf=new qr,jd=[],Jd=[],Yd=new Float32Array(16),Kd=new Float32Array(9),Qd=new Float32Array(4);Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=r1(e.type)}},kh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}},zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Nh=/(\w+)(\])?(\[|\.)?/g;pr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);w1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};T1=37297,C1=0;tf=new ue;D1={[ma]:"Linear",[ga]:"Reinhard",[Aa]:"Cineon",[ws]:"ACESFilmic",[xa]:"AgX",[va]:"Neutral",[_a]:"Custom"};Ql=new I;O1=/^[ \t]*#include +<([\w\d./]+)>/gm;z1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;G1={[bs]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};W1={[ns]:"ENVMAP_MODE_REFRACTION"};X1={[uh]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};Y1=0,Gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vh(t),e.set(t,n)),n}},Vh=class{constructor(t){this.id=Y1++,this.code=t,this.usedTimes=0}};i_=0;o_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,c_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],h_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],hf=new Te,Ia=new I,Fh=new I;m_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g_=`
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

}`,Wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new He({vertexShader:m_,fragmentShader:g_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new nn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,A=null,_=typeof XRWebGLBinding<"u",p=new Wh,g={},S=e.getContextAttributes(),w=null,x=null,C=[],M=[],m=new ut,b=null,L=null,E=new en;E.viewport=new be;let P=new en;P.viewport=new be;let U=[E,P],N=new hl,G=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Et=C[et];return Et===void 0&&(Et=new nr,C[et]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(et){let Et=C[et];return Et===void 0&&(Et=new nr,C[et]=Et),Et.getGripSpace()},this.getHand=function(et){let Et=C[et];return Et===void 0&&(Et=new nr,C[et]=Et),Et.getHandSpace()};function W(et){let Et=M.indexOf(et.inputSource);if(Et===-1)return;let zt=C[Et];zt!==void 0&&(zt.update(et.inputSource,et.frame,c||a),zt.dispatchEvent({type:et.type,data:et.inputSource}))}function O(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Z);for(let et=0;et<C.length;et++){let Et=M[et];Et!==null&&(M[et]=null,C[et].disconnect(Et))}G=null,V=null,p.reset();for(let et in g)delete g[et];if(t.setRenderTarget(w),f=null,u=null,d=null,s=null,x=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),L!==null){let et=L.camera;et.fov=L.fov,et.zoom=L.zoom,et.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return A},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Z),S.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let zt=null,nt=null,lt=null;S.depth&&(lt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,zt=S.stencil?gi:di,nt=S.stencil?Cs:ii);let j={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(j),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Xe(u.textureWidth,u.textureHeight,{format:si,type:Tn,depthTexture:new Di(u.textureWidth,u.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,zt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let zt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,zt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Xe(f.framebufferWidth,f.framebufferHeight,{format:si,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(et){for(let Et=0;Et<et.removed.length;Et++){let zt=et.removed[Et],nt=M.indexOf(zt);nt>=0&&(M[nt]=null,C[nt].disconnect(zt))}for(let Et=0;Et<et.added.length;Et++){let zt=et.added[Et],nt=M.indexOf(zt);if(nt===-1){for(let j=0;j<C.length;j++)if(j>=M.length){M.push(zt),nt=j;break}else if(M[j]===null){M[j]=zt,nt=j;break}if(nt===-1)break}let lt=C[nt];lt&&lt.connect(zt)}}function X(et,Et){Et===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Et.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Et=et.near,zt=et.far;p.texture!==null&&(p.depthNear>0&&(Et=p.depthNear),p.depthFar>0&&(zt=p.depthFar)),N.near=P.near=E.near=Et,N.far=P.far=E.far=zt,(G!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),G=N.near,V=N.far),N.layers.mask=et.layers.mask|6,E.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let nt=et.parent,lt=N.cameras;X(N,nt);for(let j=0;j<lt.length;j++)X(lt[j],nt);N.projectionMatrix.copy(E.projectionMatrix),N.projectionMatrixInverse.copy(E.projectionMatrixInverse),L===null&&et.isPerspectiveCamera&&(L={camera:et,fov:et.fov,zoom:et.zoom}),it(et,N,nt)};function it(et,Et,zt){zt===null?et.matrix.copy(Et.matrixWorld):(et.matrix.copy(zt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Et.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Et.projectionMatrix),et.projectionMatrixInverse.copy(Et.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=$s*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(et){l=et,u!==null&&(u.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function(et){return g[et]};let _t=null;function Pt(et,Et){if(h=Et.getViewerPose(c||a),A=Et,h!==null){let zt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let nt=!1;zt.length!==N.cameras.length&&(N.cameras.length=0,nt=!0);for(let ct=0;ct<zt.length;ct++){let kt=zt[ct],Wt=null;if(f!==null)Wt=f.getViewport(kt);else{let At=d.getViewSubImage(u,kt);Wt=At.viewport,ct===0&&(t.setRenderTargetTextures(x,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(x))}let at=U[ct];at===void 0&&(at=new en,at.layers.enable(ct),at.viewport=new be,U[ct]=at),at.matrix.fromArray(kt.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(kt.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),ct===0&&(N.matrix.copy(at.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),nt===!0&&N.cameras.push(at)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let ct=d.getDepthInformation(zt[0]);ct&&ct.isValid&&ct.texture&&p.init(ct,s.renderState)}if(lt&&lt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let ct=0;ct<zt.length;ct++){let kt=zt[ct].camera;if(kt){let Wt=g[kt];Wt||(Wt=new jr,g[kt]=Wt);let at=d.getCameraImage(kt);Wt.sourceTexture=at}}}}for(let zt=0;zt<C.length;zt++){let nt=M[zt],lt=C[zt];nt!==null&&lt!==void 0&&lt.update(nt,Et,c||a)}_t&&_t(et,Et),Et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Et}),A=null}let Vt=new uf;Vt.setAnimationLoop(Pt),this.setAnimationLoop=function(et){_t=et},this.dispose=function(){}}},A_=new Te,yf=new ue;yf.set(-1,0,0,0,1,0,0,0,1);v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;ec=class{constructor(t={}){let{canvas:e=Dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Tn}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=a;let _=f,p=new Set([Al,gl,ml]),g=new Set([Tn,ii,fr,Cs,fl,pl]),S=new Uint32Array(4),w=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,m=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,P=!1,U=null,N=null,G=null,V=null;this._outputColorSpace=tn;let W=0,O=0,Z=null,X=-1,it=null,_t=new be,Pt=new be,Vt=null,et=new $t(0),Et=0,zt=e.width,nt=e.height,lt=1,j=null,Mt=null,ct=new be(0,0,zt,nt),kt=new be(0,0,zt,nt),Wt=!1,at=new Wi,At=new Go,xt=!1,Ut=!1,yt=new Te,dt=new I,vt=new be,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function oe(){return Z===null?lt:1}let F=n;function pe(y,k){return e.getContext(y,k)}let re,ee,St,Ce,jt,Qt,R,v,J,gt,ht,wt,Dt,st,ot,Tt,Gt,D,rt,mt,bt,It,Lt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),F===null){let k="webgl2";if(F=pe(k,y),F===null)throw pe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(y){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),se("WebGLRenderer: "+y.message),y}function ne(){re=new DA(F),re.init(),bt=new p_(F,re),ee=new yA(F,re,t,bt),St=new d_(F,re),ee.reversedDepthBuffer&&u&&St.buffers.depth.setReversed(!0),N=F.createFramebuffer(),G=F.createFramebuffer(),V=F.createFramebuffer(),Ce=new NA(F),jt=new Z1,Qt=new f_(F,re,St,jt,ee,bt,Ce),R=new PA(E),v=new Um(F),It=new xA(F,v),J=new LA(F,v,Ce,It),gt=new BA(F,J,v,It,Ce),D=new FA(F,ee,Qt),ot=new SA(jt),ht=new Q1(E,R,re,ee,It,ot),wt=new __(E,jt),Dt=new t_,st=new a_(re),Gt=new _A(E,R,St,gt,A,l),Tt=new u_(E,gt,ee),Lt=new x_(F,Ce,ee,St),rt=new vA(F,re,Ce),mt=new UA(F,re,Ce),Ce.programs=ht.programs,E.capabilities=ee,E.extensions=re,E.properties=jt,E.renderLists=Dt,E.shadowMap=Tt,E.state=St,E.info=Ce}_!==Tn&&(L=new kA(_,e.width,e.height,o,s,r));let pt=new qh(E,F);this.xr=pt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let y=re.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=re.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(y){y===void 0||y===lt||(lt=y,this.setSize(zt,nt,!1))},this.getSize=function(y){return y.set(zt,nt)},this.setSize=function(y,k,tt=!0){if(pt.isPresenting){ie("WebGLRenderer: Can't change size while VR device is presenting.");return}zt=y,nt=k,e.width=Math.floor(y*lt),e.height=Math.floor(k*lt),tt===!0&&(e.style.width=y+"px",e.style.height=k+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,k)},this.getDrawingBufferSize=function(y){return y.set(zt*lt,nt*lt).floor()},this.setDrawingBufferSize=function(y,k,tt){zt=y,nt=k,lt=tt,e.width=Math.floor(y*tt),e.height=Math.floor(k*tt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,y,k)},this.setEffects=function(y){if(_===Tn){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let k=0;k<y.length;k++)if(y[k].isOutputPass===!0){ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(_t)},this.getViewport=function(y){return y.copy(ct)},this.setViewport=function(y,k,tt,Y){y.isVector4?ct.set(y.x,y.y,y.z,y.w):ct.set(y,k,tt,Y),St.viewport(_t.copy(ct).multiplyScalar(oe()).round())},this.getScissor=function(y){return y.copy(kt)},this.setScissor=function(y,k,tt,Y){y.isVector4?kt.set(y.x,y.y,y.z,y.w):kt.set(y,k,tt,Y),St.scissor(Pt.copy(kt).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(y){St.setScissorTest(Wt=y)},this.setOpaqueSort=function(y){j=y},this.setTransparentSort=function(y){Mt=y},this.getClearColor=function(y){return y.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(y=!0,k=!0,tt=!0){let Y=0;if(y){let Q=!1;if(Z!==null){let Nt=Z.texture.format;Q=p.has(Nt)}if(Q){let Nt=Z.texture.type,qt=g.has(Nt),Ft=Gt.getClearColor(),Ht=Gt.getClearAlpha(),te=Ft.r,le=Ft.g,ve=Ft.b;qt?(S[0]=te,S[1]=le,S[2]=ve,S[3]=Ht,F.clearBufferuiv(F.COLOR,0,S)):(w[0]=te,w[1]=le,w[2]=ve,w[3]=Ht,F.clearBufferiv(F.COLOR,0,w))}else Y|=F.COLOR_BUFFER_BIT}k&&(Y|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(Y|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&F.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),U=y},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),L!==null&&L.dispose(),Gt.dispose(),Dt.dispose(),st.dispose(),Qt.dispose(),jt.dispose(),R.dispose(),gt.dispose(),J.dispose(),It.dispose(),Lt.dispose(),ht.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",q),pt.removeEventListener("sessionend",K),$.stop()};function de(y){y.preventDefault(),kr("WebGLRenderer: Context Lost."),P=!0}function Jt(){kr("WebGLRenderer: Context Restored."),P=!1;let y=Ce.autoReset,k=Tt.enabled,tt=Tt.autoUpdate,Y=Tt.needsUpdate,Q=Tt.type;ne(),Ce.autoReset=y,Tt.enabled=k,Tt.autoUpdate=tt,Tt.needsUpdate=Y,Tt.type=Q}function Ot(y){se("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function fe(y){let k=y.target;k.removeEventListener("dispose",fe),Oe(k)}function Oe(y){T(y),jt.remove(y)}function T(y){let k=jt.get(y).programs;k!==void 0&&(k.forEach(function(tt){ht.releaseProgram(tt)}),(y.isShaderMaterial||y.isNodeMaterial)&&ht.releaseShaderCache(y))}this.renderBufferDirect=function(y,k,tt,Y,Q,Nt){k===null&&(k=Zt);let qt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ft=Va(y,k,tt,Y,Q);St.setMaterial(Y,qt);let Ht=tt.index,te=1;if(Y.wireframe===!0){if(Ht=J.getWireframeAttribute(tt),Ht===void 0)return;te=2}let le=tt.drawRange,ve=tt.attributes.position,Kt=le.start*te,_e=(le.start+le.count)*te;Nt!==null&&(Kt=Math.max(Kt,Nt.start*te),_e=Math.min(_e,(Nt.start+Nt.count)*te)),Ht!==null?(Kt=Math.max(Kt,0),_e=Math.min(_e,Ht.count)):ve!=null&&(Kt=Math.max(Kt,0),_e=Math.min(_e,ve.count));let ke=_e-Kt;if(ke<0||ke===1/0)return;It.setup(Q,Y,Ft,tt,Ht);let Ie,Re=rt;if(Ht!==null&&(Ie=v.get(Ht),Re=mt,Re.setIndex(Ie)),Q.isMesh)Y.wireframe===!0?(St.setLineWidth(Y.wireframeLinewidth*oe()),Re.setMode(F.LINES)):Re.setMode(F.TRIANGLES);else if(Q.isLine){let cn=Y.linewidth;cn===void 0&&(cn=1),St.setLineWidth(cn*oe()),Q.isLineSegments?Re.setMode(F.LINES):Q.isLineLoop?Re.setMode(F.LINE_LOOP):Re.setMode(F.LINE_STRIP)}else Q.isPoints?Re.setMode(F.POINTS):Q.isSprite&&Re.setMode(F.TRIANGLES);if(Q.isBatchedMesh)if(re.get("WEBGL_multi_draw"))Re.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let cn=Q._multiDrawStarts,Xt=Q._multiDrawCounts,_n=Q._multiDrawCount,Me=Ht?v.get(Ht).bytesPerElement:1,as=jt.get(Y).currentProgram.getUniforms();for(let hn=0;hn<_n;hn++)as.setValue(F,"_gl_DrawID",hn),Re.render(cn[hn]/Me,Xt[hn])}else if(Q.isInstancedMesh)Re.renderInstances(Kt,ke,Q.count);else if(tt.isInstancedBufferGeometry){let cn=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Xt=Math.min(tt.instanceCount,cn);Re.renderInstances(Kt,ke,Xt)}else Re.render(Kt,ke)};function z(y,k,tt,Y){U!==null&&y.isNodeMaterial&&U.setObject(Y,y),xt===!0&&ot.setState(y,tt,!1),y.transparent===!0&&y.side===mn&&y.forceSinglePass===!1?(y.side=Ve,y.needsUpdate=!0,ln(y,k,Y),y.side=pi,y.needsUpdate=!0,ln(y,k,Y),y.side=mn):ln(y,k,Y)}this.compile=function(y,k,tt=null){tt===null&&(tt=y),U!==null&&U.renderStart(y,k,tt),M=st.get(tt),M.init(k),b.push(M),tt.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),y!==tt&&y.traverseVisible(function(Q){Q.isLight&&Q.layers.test(k.layers)&&(M.pushLight(Q),Q.castShadow&&M.pushShadow(Q))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),Ut=this.localClippingEnabled,xt=ot.init(this.clippingPlanes,Ut),xt===!0&&ot.setGlobalState(this.clippingPlanes,k),U!==null&&Tt.render(M.state.shadowsArray,tt,k);let Y=new Set;return y.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let Nt=Q.material;if(Nt)if(Array.isArray(Nt))for(let qt=0;qt<Nt.length;qt++){let Ft=Nt[qt];z(Ft,tt,k,Q),Y.add(Ft)}else z(Nt,tt,k,Q),Y.add(Nt)}),M=b.pop(),U!==null&&U.renderEnd(),Y},this.compileAsync=function(y,k,tt=null){let Y=this.compile(y,k,tt);return new Promise(Q=>{function Nt(){if(Y.forEach(function(qt){let Ht=jt.get(qt).currentProgram;(Ht===void 0||Ht.isReady())&&Y.delete(qt)}),Y.size===0){Q(y);return}setTimeout(Nt,10)}re.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let H=null;function B(y){H&&H(y)}function q(){$.stop()}function K(){$.start()}let $=new uf;$.setAnimationLoop(B),typeof self<"u"&&$.setContext(self),this.setAnimationLoop=function(y){H=y,pt.setAnimationLoop(y),y===null?$.stop():$.start()},pt.addEventListener("sessionstart",q),pt.addEventListener("sessionend",K),this.render=function(y,k){if(k!==void 0&&k.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;U!==null&&U.renderStart(y,k);let tt=pt.enabled===!0&&pt.isPresenting===!0,Y=L!==null&&(Z===null||tt)&&L.begin(E,Z);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(k),k=pt.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,k,Z),M=st.get(y,b.length),M.init(k),M.state.textureUnits=Qt.getTextureUnits(),b.push(M),yt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?At.setFromArrayCamera(k):at.setFromProjectionMatrix(yt,zn,k.reversedDepth),Ut=this.localClippingEnabled,xt=ot.init(this.clippingPlanes,Ut),C=Dt.get(y,m.length),C.init(),m.push(C),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let qt=E.xr.getDepthSensingMesh();qt!==null&&ft(qt,k,-1/0,E.sortObjects)}ft(y,k,0,E.sortObjects),C.finish(),U!==null&&U.updateLights(M.state.lightsArray),E.sortObjects===!0&&C.sort(j,Mt),ae=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,ae&&Gt.addToRenderList(C,y),this.info.autoReset===!0&&this.info.reset(),xt===!0&&ot.beginShadows();let Q=M.state.shadowsArray;if(Tt.render(Q,y,k),xt===!0&&ot.endShadows(),(Y&&L.hasRenderPass())===!1){let qt=C.opaque,Ft=C.transmissive;if(M.setupLights(),k.isArrayCamera){let Ht=k.cameras;if(Ft.length>0)for(let te=0,le=Ht.length;te<le;te++){let ve=Ht[te];Rt(qt,Ft,y,ve)}ae&&Gt.render(y);for(let te=0,le=Ht.length;te<le;te++){let ve=Ht[te];Ct(C,y,ve,ve.viewport)}}else Ft.length>0&&Rt(qt,Ft,y,k),ae&&Gt.render(y),Ct(C,y,k)}Z!==null&&O===0&&(Qt.updateMultisampleRenderTarget(Z),Qt.updateRenderTargetMipmap(Z)),Y&&L.end(E),y.isScene===!0&&y.onAfterRender(E,y,k),It.resetDefaultState(),X=-1,it=null,b.pop(),b.length>0?(M=b[b.length-1],Qt.setTextureUnits(M.state.textureUnits),xt===!0&&ot.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,U!==null&&U.renderEnd()};function ft(y,k,tt,Y){if(y.visible===!1)return;if(y.layers.test(k.layers)){if(y.isGroup)tt=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(k);else if(y.isLight)M.pushLight(y),y.castShadow&&M.pushShadow(y);else if(y.isSprite){let qt=k.isArrayCamera?At:at;if(!y.frustumCulled||y.intersectsFrustum(qt)){Y&&vt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(yt);let Ft=gt.update(y),Ht=y.material;Ht.visible&&C.push(y,Ft,Ht,tt,vt.z,null,k)}}else if(y.isMesh||y.isLine||y.isPoints){let qt=k.isArrayCamera?At:at;if(!y.frustumCulled||y.intersectsFrustum(qt)){let Ft=gt.update(y),Ht=y.material;if(Y&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),vt.copy(y.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),vt.copy(Ft.boundingSphere.center)),vt.applyMatrix4(y.matrixWorld).applyMatrix4(yt)),Array.isArray(Ht)){let te=Ft.groups;for(let le=0,ve=te.length;le<ve;le++){let Kt=te[le],_e=Ht[Kt.materialIndex];_e&&_e.visible&&C.push(y,Ft,_e,tt,vt.z,Kt,k)}}else Ht.visible&&C.push(y,Ft,Ht,tt,vt.z,null,k)}}}let Nt=y.children;for(let qt=0,Ft=Nt.length;qt<Ft;qt++)ft(Nt[qt],k,tt,Y)}function Ct(y,k,tt,Y){let{opaque:Q,transmissive:Nt,transparent:qt}=y;M.setupLightsView(tt),xt===!0&&ot.setGlobalState(E.clippingPlanes,tt),Y&&St.viewport(_t.copy(Y)),Q.length>0&&me(Q,k,tt),Nt.length>0&&me(Nt,k,tt),qt.length>0&&me(qt,k,tt),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Rt(y,k,tt,Y){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Kt=re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new Xe(1,1,{generateMipmaps:!0,type:Kt?sn:Tn,minFilter:Ts,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Nt=M.state.transmissionRenderTarget[Y.id],qt=Y.viewport||_t;Nt.setSize(qt.z*E.transmissionResolutionScale,qt.w*E.transmissionResolutionScale);let Ft=E.getRenderTarget(),Ht=E.getActiveCubeFace(),te=E.getActiveMipmapLevel();E.setRenderTarget(Nt),E.getClearColor(et),Et=E.getClearAlpha(),Et<1&&E.setClearColor(16777215,.5),E.clear(),ae&&Gt.render(tt);let le=E.toneMapping;E.toneMapping=mi;let ve=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),xt===!0&&ot.setGlobalState(E.clippingPlanes,Y),me(y,tt,Y),Qt.updateMultisampleRenderTarget(Nt),Qt.updateRenderTargetMipmap(Nt),re.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let _e=0,ke=k.length;_e<ke;_e++){let Ie=k[_e],{object:Re,geometry:cn,material:Xt,group:_n}=Ie;if(Xt.side===mn&&Re.layers.test(Y.layers)){let Me=Xt.side;Xt.side=Ve,Xt.needsUpdate=!0,ge(Re,tt,Y,cn,Xt,_n),Xt.side=Me,Xt.needsUpdate=!0,Kt=!0}}Kt===!0&&(Qt.updateMultisampleRenderTarget(Nt),Qt.updateRenderTargetMipmap(Nt))}E.setRenderTarget(Ft,Ht,te),E.setClearColor(et,Et),ve!==void 0&&(Y.viewport=ve),E.toneMapping=le}function me(y,k,tt){let Y=k.isScene===!0?k.overrideMaterial:null;for(let Q=0,Nt=y.length;Q<Nt;Q++){let qt=y[Q],{object:Ft,geometry:Ht,group:te}=qt,le=qt.material;le.allowOverride===!0&&Y!==null&&(le=Y),Ft.layers.test(tt.layers)&&ge(Ft,k,tt,Ht,le,te)}}function ge(y,k,tt,Y,Q,Nt){U!==null&&Q.isNodeMaterial&&U.setObject(y,Q),y.onBeforeRender(E,k,tt,Y,Q,Nt),y.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),Q.onBeforeRender(E,k,tt,Y,y,Nt),Q.transparent===!0&&Q.side===mn&&Q.forceSinglePass===!1?(Q.side=Ve,Q.needsUpdate=!0,E.renderBufferDirect(tt,k,Y,Q,y,Nt),Q.side=pi,Q.needsUpdate=!0,E.renderBufferDirect(tt,k,Y,Q,y,Nt),Q.side=mn):E.renderBufferDirect(tt,k,Y,Q,y,Nt),y.onAfterRender(E,k,tt,Y,Q,Nt)}function An(y){let k=0;for(let tt of y)tt.texture!==null&&k++;return k}function ln(y,k,tt){k.isScene!==!0&&(k=Zt);let Y=jt.get(y),Q=M.state.lights,Nt=M.state.shadowsArray,qt=Q.state.version,Ft=ht.getParameters(y,Q.state,Nt,k,tt,M.state.lightProbeGridArray),Ht=ht.getProgramCacheKey(Ft),te=Y.programs;Y.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let le=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;Y.envMap=R.get(y.envMap||Y.environment,le),Y.envMapRotation=Y.environment!==null&&y.envMap===null?k.environmentRotation:y.envMapRotation,te===void 0&&(y.addEventListener("dispose",fe),te=new Map,Y.programs=te,Y.programVariants=new Map);let ve=te.get(Ht);if(ve!==void 0){if(Y.currentProgram===ve&&Y.lightsStateVersion===qt)return Ga(y,Ft),ve}else Ft.uniforms=ht.getUniforms(y),U!==null&&y.isNodeMaterial&&U.build(y,tt,Ft),y.onBeforeCompile(Ft,E),ve=ht.acquireProgram(Ft,Ht),te.set(Ht,ve),Y.uniforms=Ft.uniforms;let Kt=Y.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Kt.clippingPlanes=ot.uniform),Ga(y,Ft),Y.needsLights=qa(y),Y.lightsStateVersion=qt,Y.needsLights&&(Kt.ambientLightColor.value=Q.state.ambient,Kt.sunLights.value=Q.state.sun,Kt.sunLightShadows.value=Q.state.sunShadow,Kt.directionalLights.value=Q.state.directional,Kt.directionalLightShadows.value=Q.state.directionalShadow,Kt.spotLights.value=Q.state.spot,Kt.spotLightShadows.value=Q.state.spotShadow,Kt.rectAreaLights.value=Q.state.rectArea,Kt.ltc_1.value=Q.state.rectAreaLTC1,Kt.ltc_2.value=Q.state.rectAreaLTC2,Kt.pointLights.value=Q.state.point,Kt.pointLightShadows.value=Q.state.pointShadow,Kt.hemisphereLights.value=Q.state.hemi,Kt.sunShadowMatrix.value=Q.state.sunShadowMatrix,Kt.sunShadowCascade.value=Q.state.sunShadowCascade,Kt.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Kt.spotLightMatrix.value=Q.state.spotLightMatrix,Kt.spotLightMap.value=Q.state.spotLightMap,Kt.pointShadowMatrix.value=Q.state.pointShadowMatrix),Y.numLightProbeGrids=An(M.state.lightProbeGridArray),Y.currentProgram=ve,Y.uniformsList=null,ve}function Si(y,k,tt,Y,Q){let Nt=jt.get(y),qt=Nt.currentProgram.id+","+Y+","+Q,Ft=Nt.programVariants.get(qt);return Ft===void 0?(Ft=ln(y,k,tt),Nt.programVariants.set(qt,Ft)):(Nt.currentProgram=Ft,Nt.uniformsList=null,Nt.outputColorSpace=Y,Nt.toneMapping=Q),Ft}function Ls(y){if(y.uniformsList===null){let k=y.currentProgram.getUniforms();y.uniformsList=pr.seqWithValue(k.seq,y.uniforms)}return y.uniformsList}function Ga(y,k){let tt=jt.get(y);tt.outputColorSpace=k.outputColorSpace,tt.batching=k.batching,tt.batchingColor=k.batchingColor,tt.instancing=k.instancing,tt.instancingColor=k.instancingColor,tt.instancingMorph=k.instancingMorph,tt.skinning=k.skinning,tt.morphTargets=k.morphTargets,tt.morphNormals=k.morphNormals,tt.morphColors=k.morphColors,tt.morphTargetsCount=k.morphTargetsCount,tt.numClippingPlanes=k.numClippingPlanes,tt.numIntersection=k.numClipIntersection,tt.vertexAlphas=k.vertexAlphas,tt.vertexTangents=k.vertexTangents,tt.toneMapping=k.toneMapping}function Va(y,k,tt,Y,Q){k.isScene!==!0&&(k=Zt),Qt.resetTextureUnits();let Nt=k.fog,qt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ft=Z===null?E.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:xe.workingColorSpace,Ht=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,te=R.get(Y.envMap||qt,Ht),le=Y.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,ve=!!tt.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Kt=!!tt.morphAttributes.position,_e=!!tt.morphAttributes.normal,ke=!!tt.morphAttributes.color,Ie=mi;Y.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ie=E.toneMapping);let Re=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,cn=Re!==void 0?Re.length:0,Xt=jt.get(Y),_n=M.state.lights;if(xt===!0&&(Ut===!0||y!==it)){let De=y===it&&Y.id===X;ot.setState(Y,y,De)}let Me=!1,as=!1;Y.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==_n.state.version||Q.isBatchedMesh&&Xt.batching===!1||!Q.isBatchedMesh&&Xt.batching===!0||Q.isBatchedMesh&&Xt.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&Xt.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&Xt.instancing===!1||!Q.isInstancedMesh&&Xt.instancing===!0||Q.isSkinnedMesh&&Xt.skinning===!1||!Q.isSkinnedMesh&&Xt.skinning===!0||Q.isInstancedMesh&&Xt.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&Xt.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&Xt.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&Xt.instancingMorph===!1&&Q.morphTexture!==null||Xt.envMap!==te||Y.fog===!0&&Xt.fog!==Nt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ot.numPlanes||Xt.numIntersection!==ot.numIntersection)||Xt.vertexAlphas!==le||Xt.vertexTangents!==ve||Xt.morphTargets!==Kt||Xt.morphNormals!==_e||Xt.morphColors!==ke||Xt.morphTargetsCount!==cn||Xt.numLightProbeGrids!==An(M.state.lightProbeGridArray)?Me=!0:(Xt.outputColorSpace!==Ft||Xt.toneMapping!==Ie)&&(as=!0):(Me=!0,Xt.__version=Y.version);let hn=Xt.currentProgram;(Me===!0||as===!0)&&(hn=as===!0?Si(Y,k,Q,Ft,Ie):ln(Y,k,Q),U&&Y.isNodeMaterial&&U.onUpdateProgram(Y,hn,Xt));let Xa=!1,ki=!1,os=!1,ye=hn.getUniforms(),Qe=Xt.uniforms;if(St.useProgram(hn.program)&&(Xa=!0,ki=!0,os=!0),Y.id!==X&&(X=Y.id,ki=!0),Xa||it!==y){St.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),ye.setValue(F,"projectionMatrix",y.projectionMatrix),ye.setValue(F,"viewMatrix",y.matrixWorldInverse);let qe=ye.map.cameraPosition;qe!==void 0&&qe.setValue(F,dt.setFromMatrixPosition(y.matrixWorld)),ee.logarithmicDepthBuffer&&ye.setValue(F,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(F,"isOrthographic",y.isOrthographicCamera===!0),it!==y&&(it=y,ki=!0,os=!0)}if(Xt.needsLights&&(_n.state.sunShadowMap.length>0&&ye.setValue(F,"sunShadowMap",_n.state.sunShadowMap,Qt),_n.state.directionalShadowMap.length>0&&ye.setValue(F,"directionalShadowMap",_n.state.directionalShadowMap,Qt),_n.state.spotShadowMap.length>0&&ye.setValue(F,"spotShadowMap",_n.state.spotShadowMap,Qt),_n.state.pointShadowMap.length>0&&ye.setValue(F,"pointShadowMap",_n.state.pointShadowMap,Qt)),Q.isSkinnedMesh){ye.setOptional(F,Q,"bindMatrix"),ye.setOptional(F,Q,"bindMatrixInverse");let De=Q.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ye.setValue(F,"boneTexture",De.boneTexture,Qt))}Q.isBatchedMesh&&(ye.setOptional(F,Q,"batchingTexture"),ye.setValue(F,"batchingTexture",Q._matricesTexture,Qt),ye.setOptional(F,Q,"batchingIdTexture"),ye.setValue(F,"batchingIdTexture",Q._indirectTexture,Qt),ye.setOptional(F,Q,"batchingColorTexture"),Q._colorsTexture!==null&&ye.setValue(F,"batchingColorTexture",Q._colorsTexture,Qt));let Kn=tt.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&D.update(Q,tt,hn),(ki||Xt.receiveShadow!==Q.receiveShadow)&&(Xt.receiveShadow=Q.receiveShadow,ye.setValue(F,"receiveShadow",Q.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(Qe.envMapIntensity.value=k.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=y_()),ki){if(ye.setValue(F,"toneMappingExposure",E.toneMappingExposure),Xt.needsLights&&Wa(Qe,os),Nt&&Y.fog===!0&&wt.refreshFogUniforms(Qe,Nt),wt.refreshMaterialUniforms(Qe,Y,lt,nt,M.state.transmissionRenderTarget[y.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let De=x,qe=0;for(let oi of M.state.lightProbeGridArray)oi.texture!==null&&(De.textures[qe]=oi.texture,De.min[qe]=oi.boundingBox.min,De.max[qe]=oi.boundingBox.max,De.resolution[qe]=oi.resolution,De.intensity[qe]=oi.intensity,qe++);for(let oi in De)De[oi].length=qe;Qe.probesSH.value=De.textures,Qe.probesMin.value=De.min,Qe.probesMax.value=De.max,Qe.probesResolution.value=De.resolution,Qe.probesIntensity.value=De.intensity}pr.upload(F,Ls(Xt),Qe,Qt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(pr.upload(F,Ls(Xt),Qe,Qt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(F,"center",Q.center),ye.setValue(F,"modelViewMatrix",Q.modelViewMatrix),ye.setValue(F,"normalMatrix",Q.normalMatrix),ye.setValue(F,"modelMatrix",Q.matrixWorld),Y.uniformsGroups!==void 0){let De=Y.uniformsGroups;for(let qe=0,oi=De.length;qe<oi;qe++){let cu=De[qe];Lt.update(cu,hn),Lt.bind(cu,hn)}}return hn}function Wa(y,k){y.ambientLightColor.needsUpdate=k,y.sunLights.needsUpdate=k,y.sunLightShadows.needsUpdate=k,y.directionalLights.needsUpdate=k,y.directionalLightShadows.needsUpdate=k,y.pointLights.needsUpdate=k,y.pointLightShadows.needsUpdate=k,y.spotLights.needsUpdate=k,y.spotLightShadows.needsUpdate=k,y.rectAreaLights.needsUpdate=k,y.hemisphereLights.needsUpdate=k}function qa(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(y,k,tt){let Y=jt.get(y);Y.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),jt.get(y.texture).__webglTexture=k,jt.get(y.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:tt,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,k){let tt=jt.get(y);tt.__webglFramebuffer=k,tt.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(y,k=0,tt=0){Z=y,W=k,O=tt;let Y=null,Q=!1,Nt=!1;if(y){let Ft=jt.get(y);if(Ft.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(F.FRAMEBUFFER,Ft.__webglFramebuffer),_t.copy(y.viewport),Pt.copy(y.scissor),Vt=y.scissorTest,St.viewport(_t),St.scissor(Pt),St.setScissorTest(Vt),X=-1;return}else if(Ft.__webglFramebuffer===void 0)Qt.setupRenderTarget(y);else if(Ft.__hasExternalTextures)Qt.rebindTextures(y,jt.get(y.texture).__webglTexture,jt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let le=y.depthTexture;if(Ft.__boundDepthTexture!==le){if(le!==null&&jt.has(le)&&(y.width!==le.image.width||y.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(y)}}let Ht=y.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(Nt=!0);let te=jt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(te[k])?Y=te[k][tt]:Y=te[k],Q=!0):y.samples>0&&Qt.useMultisampledRTT(y)===!1?Y=jt.get(y).__webglMultisampledFramebuffer:Array.isArray(te)?Y=te[tt]:Y=te,_t.copy(y.viewport),Pt.copy(y.scissor),Vt=y.scissorTest}else _t.copy(ct).multiplyScalar(lt).round(),Pt.copy(kt).multiplyScalar(lt).round(),Vt=Wt;if(tt!==0&&(Y=N),St.bindFramebuffer(F.FRAMEBUFFER,Y)&&St.drawBuffers(y,Y),St.viewport(_t),St.scissor(Pt),St.setScissorTest(Vt),Q){let Ft=jt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ft.__webglTexture,tt)}else if(Nt){let Ft=k;for(let Ht=0;Ht<y.textures.length;Ht++){let te=jt.get(y.textures[Ht]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ht,te.__webglTexture,tt,Ft)}}else if(y!==null&&tt!==0){let Ft=jt.get(y.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ft.__webglTexture,tt)}X=-1};function lu(y){let k=jt.get(y);return(k.__readFormat!==y.format||k.__readType!==y.type)&&(k.__readFormat=y.format,k.__readType=y.type,k.__formatReadable=ee.textureFormatReadable(y.format),k.__typeReadable=ee.textureTypeReadable(y.type)),k}this.readRenderTargetPixels=function(y,k,tt,Y,Q,Nt,qt,Ft=0){if(!(y&&y.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&qt!==void 0&&(Ht=Ht[qt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht){let te=St.getBoundFramebuffer(F.READ_FRAMEBUFFER);St.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);try{let le=y.textures[Ft],ve=le.format,Kt=le.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ft);let _e=lu(le);if(_e.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=y.width-Y&&tt>=0&&tt<=y.height-Q&&F.readPixels(k,tt,Y,Q,bt.convert(ve),bt.convert(Kt),Nt)}finally{St.bindFramebuffer(F.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(y,k,tt,Y,Q,Nt,qt,Ft=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=jt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&qt!==void 0&&(Ht=Ht[qt]),Array.isArray(Ht)&&(Ht=Ht[0]),Ht)if(k>=0&&k<=y.width-Y&&tt>=0&&tt<=y.height-Q){let te=St.getBoundFramebuffer(F.READ_FRAMEBUFFER);St.bindFramebuffer(F.READ_FRAMEBUFFER,Ht);let le=y.textures[Ft],ve=le.format,Kt=le.type;y.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ft);let _e=lu(le);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.bufferData(F.PIXEL_PACK_BUFFER,Nt.byteLength,F.STREAM_READ),F.readPixels(k,tt,Y,Q,bt.convert(ve),bt.convert(Kt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(F.READ_FRAMEBUFFER,te);let Ie=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Ud(F,Ie,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ke),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Nt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ke),F.deleteSync(Ie),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,k=null,tt=0){let Y=Math.pow(2,-tt),Q=Math.floor(y.image.width*Y),Nt=Math.floor(y.image.height*Y),qt=k!==null?k.x:0,Ft=k!==null?k.y:0;Qt.setTexture2D(y,0),St.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,qt,Ft,Q,Nt),St.unbindTexture()},this.copyTextureToTexture=function(y,k,tt=null,Y=null,Q=0,Nt=0){let qt,Ft,Ht,te,le,ve,Kt,_e,ke,Ie=y.isCompressedTexture?y.mipmaps[Nt]:y.image;if(tt!==null)qt=tt.max.x-tt.min.x,Ft=tt.max.y-tt.min.y,Ht=tt.isBox3?tt.max.z-tt.min.z:1,te=tt.min.x,le=tt.min.y,ve=tt.isBox3?tt.min.z:0;else{let ye=Math.pow(2,-Q);qt=Math.floor(y.width*ye),Ft=Math.floor(y.height*ye),y.isDataArrayTexture?Ht=Ie.depth:y.isData3DTexture?Ht=Math.floor(Ie.depth*ye):Ht=1,te=0,le=0,ve=0}Y!==null?(Kt=Y.x,_e=Y.y,ke=Y.z):(Kt=0,_e=0,ke=0);let Re=bt.convert(k.format),cn=bt.convert(k.type),Xt;k.isData3DTexture?(Qt.setTexture3D(k,0),Xt=F.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qt.setTexture2DArray(k,0),Xt=F.TEXTURE_2D_ARRAY):(Qt.setTexture2D(k,0),Xt=F.TEXTURE_2D),St.activeTexture(F.TEXTURE0),St.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,k.flipY),St.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),St.pixelStorei(F.UNPACK_ALIGNMENT,k.unpackAlignment);let _n=St.getParameter(F.UNPACK_ROW_LENGTH),Me=St.getParameter(F.UNPACK_IMAGE_HEIGHT),as=St.getParameter(F.UNPACK_SKIP_PIXELS),hn=St.getParameter(F.UNPACK_SKIP_ROWS),Xa=St.getParameter(F.UNPACK_SKIP_IMAGES);St.pixelStorei(F.UNPACK_ROW_LENGTH,Ie.width),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie.height),St.pixelStorei(F.UNPACK_SKIP_PIXELS,te),St.pixelStorei(F.UNPACK_SKIP_ROWS,le),St.pixelStorei(F.UNPACK_SKIP_IMAGES,ve);let ki=y.isDataArrayTexture||y.isData3DTexture,os=k.isDataArrayTexture||k.isData3DTexture;if(y.isDepthTexture){let ye=jt.get(y),Qe=jt.get(k),Kn=jt.get(ye.__renderTarget),De=jt.get(Qe.__renderTarget);St.bindFramebuffer(F.READ_FRAMEBUFFER,Kn.__webglFramebuffer),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let qe=0;qe<Ht;qe++)ki&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(y).__webglTexture,Q,ve+qe),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,jt.get(k).__webglTexture,Nt,ke+qe)),F.blitFramebuffer(te,le,te+qt,le+Ft,Kt,_e,Kt+qt,_e+Ft,F.DEPTH_BUFFER_BIT,F.NEAREST);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Q!==0||y.isRenderTargetTexture||jt.has(y)){let ye=jt.get(y),Qe=jt.get(k);St.bindFramebuffer(F.READ_FRAMEBUFFER,G),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,V);for(let Kn=0;Kn<Ht;Kn++)ki?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,ye.__webglTexture,Q,ve+Kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ye.__webglTexture,Q),os?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Qe.__webglTexture,Nt,ke+Kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Qe.__webglTexture,Nt),Q!==0?F.blitFramebuffer(te,le,te+qt,le+Ft,Kt,_e,Kt+qt,_e+Ft,F.COLOR_BUFFER_BIT,F.NEAREST):os?F.copyTexSubImage3D(Xt,Nt,Kt,_e,ke+Kn,te,le,qt,Ft):F.copyTexSubImage2D(Xt,Nt,Kt,_e,te,le,qt,Ft);St.bindFramebuffer(F.READ_FRAMEBUFFER,null),St.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else os?y.isDataTexture||y.isData3DTexture?F.texSubImage3D(Xt,Nt,Kt,_e,ke,qt,Ft,Ht,Re,cn,Ie.data):k.isCompressedArrayTexture?F.compressedTexSubImage3D(Xt,Nt,Kt,_e,ke,Ie.width,Ie.height,Ht,Re,Ie.data):F.texSubImage3D(Xt,Nt,Kt,_e,ke,qt,Ft,Ht,Re,cn,Ie):y.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Nt,Kt,_e,qt,Ft,Re,cn,Ie.data):y.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Nt,Kt,_e,Ie.width,Ie.height,Re,Ie.data):F.texSubImage2D(F.TEXTURE_2D,Nt,Kt,_e,qt,Ft,Re,cn,Ie);St.pixelStorei(F.UNPACK_ROW_LENGTH,_n),St.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Me),St.pixelStorei(F.UNPACK_SKIP_PIXELS,as),St.pixelStorei(F.UNPACK_SKIP_ROWS,hn),St.pixelStorei(F.UNPACK_SKIP_IMAGES,Xa),Nt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&F.generateMipmap(Xt),St.unbindTexture()},this.initRenderTarget=function(y){jt.get(y).__webglFramebuffer===void 0&&Qt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Qt.setTextureCube(y,0):y.isData3DTexture?Qt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Qt.setTexture2DArray(y,0):Qt.setTexture2D(y,0),St.unbindTexture()},this.resetState=function(){W=0,O=0,Z=null,St.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}});function b_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function M_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function E_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mf),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function w_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case $i.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case $i.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case $i.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Jh)}function T_(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function C_(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(Jh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mf))}function R_(i){this.enabled!==!1&&this._handleKeyDown(i)}function I_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ts.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case ts.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case ts.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case ts.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Jh)}function P_(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function D_(i){this.enabled!==!1&&i.preventDefault()}function L_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function U_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Sf,Jh,Mf,sc,bf,S_,Ke,Cn,we,jh,rc,Ef=Ge(()=>{Mn();Sf={type:"change"},Jh={type:"start"},Mf={type:"end"},sc=new Ii,bf=new fn,S_=Math.cos(70*je.DEG2RAD),Ke=new I,Cn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jh=1e-6,rc=class extends pa{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$i.ROTATE,MIDDLE:$i.DOLLY,RIGHT:$i.PAN},this.touches={ONE:ts.ROTATE,TWO:ts.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Dn,this._lastTargetPosition=new I,this._quat=new Dn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ur,this._sphericalDelta=new ur,this._scale=1,this._panOffset=new I,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new I,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=M_.bind(this),this._onPointerDown=b_.bind(this),this._onPointerUp=E_.bind(this),this._onContextMenu=D_.bind(this),this._onMouseWheel=C_.bind(this),this._onKeyDown=R_.bind(this),this._onTouchStart=I_.bind(this),this._onTouchMove=P_.bind(this),this._onMouseDown=w_.bind(this),this._onMouseMove=T_.bind(this),this._interceptControlDown=L_.bind(this),this._interceptControlUp=U_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Sf),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ke.copy(e).sub(this.target),Ke.applyQuaternion(this._quat),this._spherical.setFromVector3(Ke),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Cn:n>Math.PI&&(n-=Cn),s<-Math.PI?s+=Cn:s>Math.PI&&(s-=Cn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ke.setFromSpherical(this._spherical),Ke.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ke),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ke.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ke.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(sc.origin.copy(this.object.position),sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sc.direction))<S_?this.object.lookAt(this.target):(bf.setFromNormalAndCoplanarPoint(this.object.up,this.target),sc.intersectPlane(bf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>jh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jh||this._lastTargetPosition.distanceToSquared(this.target)>jh?(this.dispatchEvent(Sf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Cn/60*this.autoRotateSpeed*t:Cn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ke.setFromMatrixColumn(e,0),Ke.multiplyScalar(-t),this._panOffset.add(Ke)}_panUp(t,e){this.screenSpacePanning===!0?Ke.setFromMatrixColumn(e,1):(Ke.setFromMatrixColumn(e,0),Ke.crossVectors(this.object.up,Ke)),Ke.multiplyScalar(t),this._panOffset.add(Ke)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ke.copy(s).sub(this.target);let r=Ke.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Cn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Cn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Cn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Ar,Yh=Ge(()=>{Ar={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Bn,N_,Kh,F_,ss,_r=Ge(()=>{Mn();Bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},N_=new Ss(-1,1,1,-1,0,1),Kh=class extends Ee{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}},F_=new Kh,ss=class{constructor(t){this._mesh=new ze(F_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,N_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var ac,wf=Ge(()=>{Mn();_r();ac=class extends Bn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=qn.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ss(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var La,oc,Tf=Ge(()=>{_r();La=class extends Bn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},oc=class extends Bn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var lc,Cf=Ge(()=>{Mn();Yh();wf();Tf();lc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ut);this._width=n.width,this._height=n.height,e=new Xe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ac(Ar),this.copyPass.material.blending=Li,this.timer=new ua}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}La!==void 0&&(a instanceof La?n=!0:a instanceof oc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var cc,Rf=Ge(()=>{Mn();_r();cc=class extends Bn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var If,Pf=Ge(()=>{Mn();If={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var xr,Df=Ge(()=>{Mn();_r();Yh();Pf();xr=class i extends Bn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Xe(r,a,{type:sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Xe(r,a,{type:sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new Xe(r,a,{type:sn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=If;this.highPassUniforms=qn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=qn.clone(Ar.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:Ar.vertexShader,fragmentShader:Ar.fragmentShader,premultipliedAlpha:!0,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new Be,this._fsQuad=new ss(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new He({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};xr.BlurDirectionX=new ut(1,0);xr.BlurDirectionY=new ut(0,1)});var Ua,Lf=Ge(()=>{Ua={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var hc,Uf=Ge(()=>{Mn();_r();Lf();hc=class extends Bn{constructor(){super(),this.isOutputPass=!0,this.uniforms=qn.clone(Ua.uniforms),this.material=new cr({name:Ua.name,uniforms:this.uniforms,vertexShader:Ua.vertexShader,fragmentShader:Ua.fragmentShader}),this._fsQuad=new ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Se&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ma?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Aa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===xa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===_a&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Nf,uc,vr,Qh=Ge(()=>{Mn();Nf=new Ln,uc=new I,vr=class extends ha{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new he(t,3)),this.setAttribute("uv",new he(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Zi(e,6,1);this.setAttribute("instanceStart",new ni(s,3,0)),this.setAttribute("instanceEnd",new ni(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Zi(e,6,1);this.setAttribute("instanceColorStart",new ni(s,3,0)),this.setAttribute("instanceColorEnd",new ni(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new aa(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ln);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Nf.setFromBufferAttribute(e),this.boundingBox.union(Nf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)uc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(uc)),uc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(uc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var rs,dc=Ge(()=>{Mn();Bt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ut},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};bn.line={uniforms:qn.merge([Bt.common,Bt.fog,Bt.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = perspective ? normalize( mix( start.xyz, end.xyz, 0.5 ) ) : vec3( 0.0, 0.0, - 1.0 );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;

				// only shift the depth of vertices in front of the camera (#35137)
				if ( clip.w > 0.0 ) clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				float len;

				if ( isOrthographic ) {

					// View rays are parallel to the z axis so the distance reduces to camera-space XY
					vec2 lineDir = worldEnd.xy - worldStart.xy;
					float t = clamp( dot( worldPos.xy - worldStart.xy, lineDir ) / dot( lineDir, lineDir ), 0.0, 1.0 );
					len = length( worldStart.xy + lineDir * t - worldPos.xy );

				} else {

					// Find the closest points on the view ray and the line segment
					vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
					vec3 lineDir = worldEnd - worldStart;
					vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

					vec3 p1 = worldStart + lineDir * params.x;
					vec3 p2 = rayEnd * params.y;
					vec3 delta = p1 - p2;
					len = length( delta );

				}

				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};rs=class extends He{constructor(t){super({type:"LineMaterial",uniforms:qn.clone(bn.line.uniforms),vertexShader:bn.line.vertexShader,fragmentShader:bn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function kf(i,t,e){return xi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),xi.multiplyScalar(1/xi.w),xi.x=Is/e.width,xi.y=Is/e.height,xi.applyMatrix4(i.projectionMatrixInverse),xi.multiplyScalar(1/xi.w),Math.abs(Math.max(xi.x,xi.y))}function B_(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){on.start.fromBufferAttribute(s,o),on.end.fromBufferAttribute(r,o),on.applyMatrix4(e);let c=new I,h=new I;vi.distanceSqToSegment(on.start,on.end,h,c),h.distanceTo(c)<Is*.5&&t.push({point:h,pointOnLine:c,distance:vi.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function O_(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),d=-t.near;vi.at(1,_i),_i.w=1,_i.applyMatrix4(t.matrixWorldInverse),_i.applyMatrix4(n),_i.multiplyScalar(1/_i.w),_i.x*=r.x/2,_i.y*=r.y/2,_i.z=0,$h.copy(_i),tu.multiplyMatrices(t.matrixWorldInverse,a);for(let u=0,f=h;u<f;u++){if(rn.fromBufferAttribute(l,u),an.fromBufferAttribute(c,u),rn.w=1,an.w=1,rn.applyMatrix4(tu),an.applyMatrix4(tu),rn.z>d&&an.z>d)continue;if(rn.z>d){let w=rn.z-an.z,x=(rn.z-d)/w;rn.lerp(an,x)}else if(an.z>d){let w=an.z-rn.z,x=(an.z-d)/w;an.lerp(rn,x)}rn.applyMatrix4(n),an.applyMatrix4(n),rn.multiplyScalar(1/rn.w),an.multiplyScalar(1/an.w),rn.x*=r.x/2,rn.y*=r.y/2,an.x*=r.x/2,an.y*=r.y/2,on.start.copy(rn),on.start.z=0,on.end.copy(an),on.end.z=0;let _=on.closestPointToPointParameter($h,!0);on.at(_,Of);let p=je.lerp(rn.z,an.z,_),g=p>=-1&&p<=1,S=$h.distanceTo(Of)<Is*.5;if(g&&S){on.start.fromBufferAttribute(l,u),on.end.fromBufferAttribute(c,u),on.start.applyMatrix4(a),on.end.applyMatrix4(a);let w=new I,x=new I;vi.distanceSqToSegment(on.start,on.end,x,w),e.push({point:x,pointOnLine:w,distance:vi.origin.distanceTo(x),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var Zh,Ff,Bf,rn,an,_i,$h,tu,on,Of,fc,pc,xi,vi,Is,mc,zf=Ge(()=>{Mn();Qh();dc();Zh=new be,Ff=new I,Bf=new I,rn=new be,an=new be,_i=new be,$h=new I,tu=new Te,on=new fa,Of=new I,fc=new Ln,pc=new Hn,xi=new be;mc=class extends ze{constructor(t=new vr,e=new rs({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)Ff.fromBufferAttribute(e,a),Bf.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+Ff.distanceTo(Bf);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Zi(s,2,1);t.setAttribute("instanceDistanceStart",new ni(a,1,0)),t.setAttribute("instanceDistanceEnd",new ni(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;vi=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Is=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),pc.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Is*.5;else{let d=Math.max(s.near,pc.distanceToPoint(vi.origin));c=kf(s,d,l.resolution)}if(pc.radius+=c,vi.intersectsSphere(pc)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),fc.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Is*.5;else{let d=Math.max(s.near,fc.distanceToPoint(vi.origin));h=kf(s,d,l.resolution)}fc.expandByScalar(h),vi.intersectsBox(fc)!==!1&&(n?B_(this,e):O_(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Zh),this.material.uniforms.resolution.value.set(Zh.z,Zh.w))}}});var yr,eu=Ge(()=>{Qh();yr=class extends vr{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}}});var gc,Hf=Ge(()=>{zf();eu();dc();gc=class extends mc{constructor(t=new yr,e=new rs({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}});var Gf,Ac,nu,Vf=Ge(()=>{Gf="dw0,-18x -18,-1b 11,-a -2x,-f -t,r 3x,19;-69x,1wh -5,-1 -4,9 a,-5 -1,-3;-68j,1ww 3,5 1,-3 -4,-2;-680,1x6 -2,0 4,4 -2,-4;b1q,-x8 1l,-6n 20,c 2a,-1z e,-43 1c,-1e 1b,-5r 6m,-3n 2n,-5z 11,s 1n,-q h,-2w 2r,-1u 3q,-54 19,-7j -1v,-7o -4m,-5z -31,-69 -r,-4q -19,-o -4g,-g -4m,-28 i,-16 -2s,1p 8,u -24,-a 14,p -n,j -3r,-2k -5v,1a -4l,33 -5,2g -24,27 v,k -31,-n w,1n -16,2d -14,-2p -29,-a 1f,x 1i,3p -f,2s -1i,-2x -4f,-3n -1h,z x,1 -n,1q -2k,27 -7,1q -8l,2x -ei,-28 -4o,-1z -2v,-2q -9c,2 -4r,-2u -4i,0 -47,21 -2,23 11,-d w,19 2,45 -2c,74 -4c,82 1h,-q -12,2i 25,-1x -28,55 1i,6y i,-1i 75,53 bx,2x 3r,45 -2,2x 1s,1q 1n,-30 w,1o -r,1y 38,-i -11,a 4,29 1q,5 -m,s 1g,4 -i,14 19,1a 13,-o 3,1g 1g,-i x,16 1k,-t 20,-1w -b,-1q 1f,1k 2y,-11 l,v -1b,18 3g,5g 1v,10 3y,-5 -4,1b -1z,1b 8j,-2t 2h,10 -l,-12 11,-l 1a,1a 15,-13 -1d,-2g -1h,-7 -1c,-4i d8,-7q 1q,t 1m,3q 6,6b 1y,7x 18,k 1l,-3d;dr8,-1c9 13,-1z -2w,-a -11,l e,y 2g,q;co4,-1k9 7m,-54 -16,-g -4f,2o -21,2w;9ut,2d 2q,1w -19,-28 1s,-1f -2t,8 1i,-3b -22,1t -q,3u 1p,2y -v,-3r;5c6,-3sf 3m,3 -9,-z -1s,-2 1b,-i -3w,-7 1,2d n,j c,-19;4w1,686 -2d,c 4u,w 3a,-l -5r,-n;4h0,66k -1w,7 -r,s 1f,0 4t,-d -3l,-m;-1yn,5h0 -27,-1b -4y,2 12,18 63,1;91v,ng 66,7e g,-1o -6m,-5q;9ga,w9 1q,-w -2z,-26 -d,3q 1m,-o;9i1,p6 -20,1r 1k,37 1o,-6 -18,-4s;9m1,vi 1a,-d -1,-32 -1m,29 -d,1l q,-f;9nw,yt 1f,-42 -w,4 -36,42 2n,-4;9ba,11g 2c,-13 -13,-2d -29,39 10,7;c18,-il -1q,-3 -1r,2p t,l 2o,-37;bsx,-d8 -1x,3a -49,2c 6b,-3t -5,-1t;aot,-mz -2g,-c 1t,2n 1u,-f -17,-1w;a0f,-7z 2a,-q o,-21 -2p,1h -31,3 -1q,e -n,-y u,1r 4b,0;9se,-8l 11,-1i -1i,-j -1u,1t 2b,8;9h2,-nx -7z,-p -3,18 21,i 4r,-13 1o,1h -e,-1f;99d,-q2 2a,-1u -13,-p -18,p -2w,1g 2x,e;94g,-n4 1x,2 i,-15 -4s,-w -1o,2 4,1c 36,-k q,e -1b,18 1c,-h;8wp,-mo p,-p -1c,-15 -r,w -1b,12 2p,-4;86k,-4n w,-27 1a,-b -f,-1e -1v,o -j,1g -1v,y 18,18 1a,-e;1qu,4iu 1y,-h -3p,-19 -d,1e 24,c;1o1,62c 95,-2c -6r,-17 -4a,d 20,1a -3y,1k 3u,c;4sp,68j -34,-15 -4w,f 80,q;3ns,68l 3h,-m -4o,-7 -5u,5 71,o;3vo,68t 3y,-o -a1,-1l -41,i a4,1r;3vn,5c7 -3s,-19 -1o,k 1h,1j 3z,-u;4nx,5ea -1s,-o -35,z -l,m 1i,k 40,-1h;5gb,5n2 -1r,-6 -4,w 2m,g 1w,-z -2n,-7;75g,65c -4b,n 1q,e 5p,-e -34,-n;8qz,5qo -1p,-v -3k,q 59,5;1u9,2qp 6s,-m -c,-t -3t,-9 -3d,x q,r;1t2,308 1z,-v 1a,-1h -12,0 -3p,21 1i,b;2nq,2qv -1g,-u b,-u -3s,-y -13,17 60,1f;yx,4az -1z,-2u -27,2e 37,1d z,-x;-9aw,-5ow t,-n -27,-z -51,k o,h -20,d o,g 73,-8;-9qx,-5nl 2y,-12 -1h,-d 3i,6 1y,-17 -9d,19 -6,16 2m,1;-53t,-66g -3j,1g 56,-l -1n,-v;-4gp,-4xx 1r,-h -23,-a -19,p 1d,q 8,-o;-5or,-5g8 -6u,-1d -l,o 3o,i 3r,7;-5sb,-5dp 1h,-j -l,-l -31,4 25,10;-7kh,-5jr 22,-s 3e,t -1v,-10 3b,j 3,-y -41,-g -ej,17 bl,n;-5qj,-5n2 -m,-1f -41,1g 23,4 -1a,h z,6 2v,-s;-58v,-57f -35,-b 1y,21 1z,m -q,-z s,-h -1j,-m p,-a;-dw0,5iq 4l,-1 2d,-v -1k,-i rj9,-m -b,t 3c,15 -rro,2;-4jh,-3yf 2l,-d -u,-16 -3n,-16 1w,2p;-2v2,-467 3d,-1d -j,-v -5e,2e 2k,-6;-5ox,-3cf -1q,c x,3x x,-6 t,-2y -x,-15;-4nh,-3yy 2u,3 -3g,-24 -19,d 20,t -y,6 y,7 -x,s s,-a;-5qw,-3sj -9,-2c -f,1l -z,-17 -1c,6 8,17 1w,1u v,-19;-4ro,3sd -16,-1 -1m,9 -25,n -b,d -k,d -1k,h -5,6 p,5 2n,-c 17,-b 2w,-17 c,-e -a,-5;-4pr,3jm p,4 -1,-3 -h,-7 7,-4 -c,-9 3,-5 d,5 j,0 s,m -p,-4 -2,3 g,a -2,6 9,8 k,b 6,-4 1,-7 r,-1 b,-5 -3,-8 -6,-4 b,-6 -1,-2 -h,-6 -k,-e -i,-9 -s,-6 -k,2 -16,-4 -g,f -4,m 1,c 7,b h,d 11,1e u,k g,0 -1,-8 9,-i -f,-x -1,-e -9,-a -1h,-n;-d8a,4ws 7m,-x -2d,-v -5q,z -c,z t,-6;-cti,4nq 1j,-1b -1o,-e -3h,18 3m,h;-cm4,48q 14,-v -4m,-q q,1e 2s,7;-5ym,1fa 2x,-1j -2n,-6 -36,11 11,s 6,2 1p,-6;-53p,1f9 1e,-7 -l,-w -2l,-7 -17,0 9,1h 2q,-7;-bsq,4gm 1k,-y -1o,2 q,-g -3l,-1l i,m -1n,c -g,19 2d,-q -f,1k 2m,-4;-bre,4i4 18,-c -1m,-c -2a,-3 2o,r;-ab1,4ci 3w,-2e -1a,-1 1t,-q 0,-15 -1d,e -3d,2d 18,d -1e,4 h,12;-ah1,4hs 25,-m -12,-p 15,-t -t,9 -1x,-c -1u,1g 2c,r;-a8i,46d 1d,-h -10,-v 2e,1d -m,-17 -c,-19 -1u,0 o,8 -1v,1v 18,c;-a5z,43s c,-s -y,-4 2d,-1u -3z,2k 28,6;-4x9,3l3 3,-2 4,3 6,8 m,-6 9,1 o,-9 2p,7 9,-2 5,-5 -1f,-m -2,-3 1,-e 6,-3 -5,-2 -r,-1 -8,3 -3,7 -b,0 d,5 -6,8 -7,-1 -4,3 1,5 5,2 2,3 -8,-3 -l,-9 c,-1 -d,-4 -10,8 -g,e 4,0 0,3 -z,2 0,e -3,4 -p,4 -1,5 i,l n,g 1,-f -b,-d j,-e 4,-7 -5,-6 a,-4;-5lf,35v -7,-7 6,-1 n,b e,3 5,-3 k,4 -26,-r -1f,-e -1z,-8 a,5 -2,4 -5,-1 -6,-5 -8,-2 -2,6 7,9 r,e 4,-3 1,4 7,4 k,2 9,-2 1t,7 10,g -o,-g;bq0,-by 1d,-4 -x,-34 -4h,-28 -5x,1n 45,f q,1f 9,-1f 1k,1 2l,1r -8,1w x,-a;9tm,-ne -7z,-4t -26,-2 6,1j 43,2p 5w,n;b6w,-35b 3k,-11 5a,v c,-3t -h,l -j,-37 -s,4 -14,x -17,-2a -2b,6 h,n -20,13 -t,1y w,-c -23,2o -5,20 w,-c;7g5,698 3q,-w -24,-f v,-t -p,-8 -fd,3 4i,1g -1v,-1 1c,l 9m,9;7jb,66o z,-e -11,-q 2n,t 42,-r -2u,-1d 2h,-x -33,-e -fz,1w 5c,1o 7g,6;7xs,645 -1b,-15 3v,v 47,-1t -gq,-1a 6e,3n 3l,-a;at1,5un 25,-k 1v,1f ah,-1j -3g,-1j -3c,n c,18 -2d,-5 2w,-1x -z,-a -da,-4 -2w,18 1u,20 3m,l 35,-11;ayz,5pa 3i,-1v -8i,l 50,1a;bbs,5td b6,-l -o,-o -6c,-c -5z,14 t,10 10,-j;ddb,-2p1 2x,-w 14,-4f 2a,-10 -8,20 1t,-38 38,-z 22,18 1g,-e -1q,-4b -2g,-3 -j,-2h -37,-3h -2x,a 1q,2u -44,2j 2a,1n x,2r -y,1y y,1 -48,4b m,m -1f,b -15,23 1k,-1b;dcw,-36o 3h,i -g,-23 -4o,-4i 1i,-15 -2v,i -28,-1k -1a,-4h -31,-1w -42,g -4u,17 1f,p -r,h 17,d -d,t 3q,2w 7c,3b 42,6b 1b,a -o,-f 16,-1p;9q1,pw 1l,-5r -13,-2m -1e,2n -n,-4g -n,15 -2u,g 0,39 -21,10 -9,-z -25,z -1n,-2b v,32 32,1v 15,-r -a,-11 15,e 1z,25 1r,4 -3,23 1i,-18;9ce,1fq 39,-g -c,-28 11,-1i -35,-50 12,-37 18,-o 16,13 1b,-1l m,v 1d,-m -q,-j 1n,-2e -14,b -3c,2v 6,-22 -2a,23 -36,-d u,2c -z,n -f,-17 -10,14 -v,3w 1o,-e n,6o 1e,b;aar,-21 1s,-c 8,-42 2d,-2u 19,-1 2i,2z 48,27 kn,-82 15,-2u 5p,-2j 1,-13 -2e,-i 4j,-61 1q,2 6,-1b 23,-j -e,-w 2q,-n -1h,-15 -73,1m -4u,5j -6m,1q d,-1l -4d,-h 39,-1k -21,-1l -48,b -35,2u c,s -3f,-w k,1t -y,y 17,6 -1m,p r,8 -1h,3a -2y,21 -97,35 -d,25 -2k,-2t -h,25 -26,1e 4t,h m,1g -4h,-e -12,1w -2l,i q,1g 35,1e 30,-11;9mx,2s -36,-1x -9k,a -s,-2c 1s,-2m 2j,1i 55,5 -5r,-32 2l,-2v -4,-1z 1q,-25 -3e,-14 -3,1y -1z,1h 8,2h -21,-s h,-7c -1z,-a -10,11 d,4x -1w,13 42,bh 29,10 7p,-1d 36,2e o,-k -y,-1e;8a9,-gp 2o,-s z,-1e 4v,-g 15,1h 4q,-1f 1b,-21 3w,-d j,-2m -w,b -lr,3h 7,w -3h,w 28,2a 3m,-a;7g1,ej d,-1 m,5 d,0 m,-6 q,3 a,-3 10,-x 9,-m p,-o 2,-a -3,-d 7,-a z,-g c,-h 11,-i 1m,-14 i,-j m,-y 14,-1a f,-7 l,-h -1,a -6,9 1,a b,5 b,-3 p,-p a,-p 8,-7 v,-7 n,-i 8,-8 a,-m 2f,-1t -1g,-r 34,7 -n,-2f 2m,-1d 1b,-2u -k,-1e 23,l 1e,-1f -f,-85 -33,u -4,-13 -6p,68 -6,7 -1c,10 -y,1f -j,e -n,y -4,b 1,k -11,1s -a,k -8,r -19,1g -j,10 -7,5 -r,b -h,e -10,37 -k,11 -1g,w -7,5 -l,4 -a,8 -b,1d -k,d -16,1o -h,d -r,6 -9,5 -l,p -o,j -15,14 -f,k -m,16 4,d -2,f 5,3 c,4 y,-5 13,-t 10,-6;90h,il 16,p 1a,-1n -j,-1b 1e,h -3,-y 3l,-y -2s,-12 t,-1p -2x,-p s,-18 -20,-7 2s,-3m -r,-t 3c,-2x -30,c -z,-57 -2a,-r -1a,-23 s,-1f -u,-2b -2s,-26 -1p,-o -v,2j -1r,-m -1v,1h -35,-1q -l,1u -40,-8 -s,4p -20,1b -y,4s 1z,34 4f,-1r t,3q 44,16 2u,3x 3y,14 -1,18 3v,3k;589,5vs -ht,-2k -7v,-2a 9,-r -5j,-2k -6h,4 -1i,16 4m,1v 20,6 -1k,d 2k,x -1m,l eo,33 92,a 8v,1r 3l,-u -39,-1b;49o,5nn 33,-b -2v,-1t -a,-1p 6g,-3d -b4,m 1i,h -23,15 -4g,-4 -11,18 3a,11 u,11 -11,a 2a,f -1,v 5g,8;b0k,473 1l,-3z -e,-2t 48,-8p -2h,1d -27,-k -1b,-3t 2k,-2r -5,-20 -f,1h -1y,e -1e,-26 -p,1h 12,d9 -1j,2x h,2z 1y,b i,18 -11,13 16,b;b3i,3ek 2i,-j 1t,14 -n,-1v k,-10 1d,9 -56,-1f -21,-2g -3v,1m -3t,-2 -f,-r 23,-1h -2r,-x -q,2u 1k,2d 2r,-2 t,5w 5z,-3k;awb,36x 23,-5e -2u,-3k -13,-5c u,-1f -1f,-1i -1k,-m u,1r -r,7 -2l,-2v -i,1d -1h,-1g -35,-2 l,j -1b,s -r,-11 w,-10 -38,-2b -1k,1g t,1p -41,-9 -4m,-l -h,-1c -3e,e 3,11 5h,38 80,4 2w,53 1c,e -16,-14 z,-11 2z,1b 44,4m h,4z 16,1k 21,-z d,x -19,4 17,c;ad8,2n6 12,-18 -1k,-1l -1j,q -2b,-24 -s,1f -1d,8 2j,24 3y,g;a4e,2lc 1f,0 -f,-x 1b,-z -1v,-48 -1t,-13 b,1u -l,-1d -13,b 0,1u 18,1v -14,1k a,-1c -1l,-d -9,1d v,-l -12,1d 33,1n 1a,-x;9c5,1qu -r,-1u -1v,3b 25,4d 1w,1k 15,-v -2k,-6j;8k1,1jj c,-x -2r,-3g -1e,-k -2c,1h -1,1j 1n,1m 4j,b;666,r9 r,-1 d,-g x,-r i,-s 4,-c 9,-4 i,-r 3,-f a,-4 4,-4 6,-v o,-y 1,-a f,-p 4,-e -1,-13 -9,-t -d,-i -x,-n -1m,-m -n,-3 -n,6 -h,e -o,1w -7,24 -8,1c 0,b 4,b 0,-o 3,-3 3,3 4,10 9,s -1,l e,k 3,b 2,c -4,p o,-b b,1 -4,7 -d,6 -l,4 -a,9 3,7;3tm,-yj 2m,-88 -r,-1l -1j,18 i,-2p -1c,-55 -62,-hx -4n,-25 -44,1k -25,7k 1t,3x 1i,3o -1f,5h 1e,3q 5g,v 7,16 1r,8 p,1u d,-o 1d,y -3,2t 2e,13 0,2b 15,10 x,-z;-c9t,-65p -ed,1d a,x 46,p 9x,-2z;-5fe,-65c -3r,b n,18 b2,25 1x,-6 -9v,-3i;-3hm,-62x 4o,-9 1o,-1w -28,-16 l,-j -tj,-1w -j,u 2o,1a 4o,c 3t,1f -13,k z,1e 3m,21 69,r 67,-p 23,-1e -3t,-s;-4lx,-676 -a,-13 -23,-m -fe,1n ch,2 17,8 -1c,o 32,s 2g,-d 12,-x -15,-e;-5el,-5c7 4u,-4s 7,-2j -2p,-1z -8s,-e -1d,11 7d,7 -4o,8 2z,o -48,s -51,-1h -3c,s p,w 81,m -1e,r 7w,-6 -3o,1b 4d,q -5v,z -1,1r -14,o 4s,13 11,-14;-5c5,-42b 1i,2 13,-17 -p,-i 3c,-27 5o,-22 -el,-2 -3w,l 2p,o 1q,-h -1j,16 x,1c t,-20 3b,-8 -32,1i 24,1g -2z,g x,r -p,j 3d,8;-6bc,1sc q,-4 w,4 -1,-3 d,-8 d,4 10,1 a,-8 i,-8 u,0 f,-7 a,2 -3,-6 h,-9 d,-g s,-h 1m,-4 1j,-q s,-l m,-a e,-1 -8,a 8,-2 k,-g g,-7 -4,-4 -j,1 a,-7 2,-6 4,0 b,b q,-j -3,-7 e,3 8,-8 13,-5 j,-a z,-2 9,-5 3,-7 -6,-9 6,-6 -e,-3 -2,-3 4,-7 8,2 17,-2 p,-4 n,-a m,-j c,-5 g,0 6,-4 3,-6 -2,-6 -9,-9 -12,-2 -1d,-g -3,b -7,-9 -7,-3 -q,0 -l,7 -14,3 -21,-7 -b,-3 -20,-3 h,m 14,r 5,6 -1,8 -8,7 -4,8 -o,5 -1h,2 -c,5 -11,t -9,10 -6,a -9,8 -9,3 -11,-7 -h,3 -1j,g -w,d -p,p -2,-6 -1a,-1 -8,2 -8,6 -7,e -3,-d -6,-3 -8,-1 -8,8 -12,2 -q,j 11,b 3,3 -2,6 -e,8 -2i,2 -r,-i -11,-t -b,-3 -b,2 -u,-4 -3,-2 -a,-l -l,-4 -q,-c 0,f -d,-1 -l,-9 -5,3 1,3 z,e g,1 4,3 -5,j 2,c w,t 26,u 1n,7 w,b p,4 q,-3;1m2,66x 3v,-k 20,16 v,-5 -l,-n b8,-d -47,-1u -7l,-h -cq,1r 1h,i -2m,a 3y,-2 -g,l 1l,-a -e,n 3l,-l;1an,65z 2w,-b -g,-15 21,m s,-z 7j,-1g -68,-10 -6t,-50 -7i,2l 83,13 -8z,d 98,y -u,o -5l,b -5,-v -45,-h -4y,1z 2v,0 -16,y -25,-g -1h,1r 8d,a -35,-t 3w,-n 1r,1a 4v,-2a -1f,21 2o,k;qr,35k -7,-4r -2j,-o -a,2j -x,2z 2t,z 14,-12;qc,3ax -t,-3y -1d,1t 1,1f 25,q;17a,2y6 -1b,-49 -6j,2g -w,p u,10 7w,4;-42h,5ea 1x,-d -7,-w -4k,-n -17,e z,e -2w,c 1j,s -12,w 5h,-w;-9tc,3wo 4s,-w 5t,-4l -i,-z -1j,c -2s,w v,19 -1w,-s -1w,1d -13,c 17,d -4t,1a 14,19 -2h,c 37,-6;-5jw,1is d,-2 9,4 7,b b,5 c,-1 g,-4 x,6 c,-2 k,-b j,-1 e,-9 a,-4 o,3 7,-8 1,-c 6,-a 8,-7 16,3 9,-6 -3,-4 -6,-3 -s,1 -2,-9 20,-d m,-9 y,-t -2,-7 -x,-x -30,n -3q,-11 -x,-18 -1q,1o -53,-j -1e,1m g,4 11,-8 h,-1 a,-5 2l,0 4,3 o,2 3,a -u,m -g,i 7,6 -3,b 7,k -z,h -z,5 -4,6 4,9 8,5 18,7 o,-3 16,-g q,-2;-3tv,-n 3h,-c -19,-2w -1m,-g -32,-o -p,1j b,2p 2u,4;-8n,4ik -2u,-2m 6j,-b -29,-2j -20,-k 1s,-b -34,-g 4k,-j 2k,-3c 37,-1m k,-1f -26,b 2l,-12 -m,-17 3e,1 1c,-19 -3p,-2s 2q,-t -32,-14 -96,-6 -1w,-1c -5e,-j 3z,36 2x,2 1z,1h -2e,-z -1o,k -3t,t 33,19 5,1n -1m,-b 15,x 48,h -w,k k,1v -20,12 1j,13 -57,-q -q,u 1n,2n -1t,-5 e,v -1s,-2f 1i,3z -2m,-4 14,d -1,2a 1m,l -p,j 13,1e 5b,-5;-jy,48y 2x,g 1u,-20 -2g,-1f w,-2y -t,-1w -9i,-26 m,l -1o,-8 1g,r -22,-7 17,w -1c,1 1q,c 2r,17 -36,-b 2r,1s -38,k 1f,13 -1c,1a 48,-2 15,14 -1r,4 1d,1b 1o,b 1,-t z,14 z,-d -m,-i;-dw0,5bm cx,-3m -2,-w 1g,-1 -7,-21 2e,-13 s,k -25,1u 2f,5 16,-u 42,9 5m,-27 -2h,-1g -23,j w,-u -4o,h 1j,-n -17,-k 19,-k -2e,-k 1x,-16 -26,-f -6c,1i -1t,1t -6g,2 -1h,1i 15,11 -37,-m x,-1u -1t,-19 rrj,-4 -3n,-17 -4k,1c -1i,-3 21,-q -70,-b 47,m 8,-v 3h,i u,-1b 1i,6 1a,-1g -m,-r 32,-28 -19,-19 -5u,1a -bk,-3n -69,-2w -q,-1a -59,1q -63,-21 8,1q -3v,-1s -43,5 -49,-51 17,-10 2c,7 -1b,-1j 1m,-2t -1e,-h -l,h 15,t -11,-3 -1m,-14 -11,-1n 12,-23 -5n,-1k -5,-2y -4b,-a -11,-3e -3r,-2c -3b,br 16,46 2f,1n 2,1f 3w,l ak,6u 4k,19 1e,3t 3d,g -2s,q -31,-g -o,-2q -1y,9 -66,-2u l,12 -1n,-6 1g,2l -8y,-l -7s,-55 -e,-u 2t,-y -an,-v -l,k 2x,k -71,1d -2j,-1f -h3,-2 -kc,-by 4a,-w -8,-2a 2n,1c -x,-i 1e,-f -1n,-14 3k,15 -8,-16 l,24 2x,-2 4n,-2r -1i,-k 1t,-2j -2p,-3u -15,-6m -du,-dl -5h,-2b -3s,1j -5o,-4a -5,-2d -5y,-30 -h,-1l 2l,-1h 31,-4i e,-33 -1c,-2b -3t,-g -3a,-1t -o,2c 1a,20 -1n,2i 2a,h -z,2c -3j,-6 -1v,15 2e,1k -12,c j,20 -2t,1c -8v,-3k 1u,1u -1j,g 2r,2n -17,1b -1t,-7 -64,-4s -3c,-5 -d,-1z 3l,-12 h,-2c 1t,-5 2r,1w 5c,-17 -x,-1l -60,-1r -2t,-3r 32,-1m 1n,-4h 2p,-24 -50,4 1w,4 34,-2k -4j,-2a 2y,6 2a,-17 -1l,-13 1a,1 -5,-10 -1b,0 g,-2c -2e,-s -1z,-3u -19,g t,-1a -22,-l 1c,-c 0,-1p -18,6 -1g,-2b -2a,-f m,-m -1x,-1u -1a,6 -18,-1y -52,-k -12,-19 -23,28 3,-2g -8q,-2g -6,-2x -15,0 -s,1r r,1k -2d,-4 -1d,1a -3z,-2n -1c,5 -2y,-5n 21,-3c 6v,-6n 1r,-7q -1a,-3i -4t,-2m -1t,7 -1,-1p -1a,10 17,-1m -22,10 y,-1o -3w,-28 v,3w -45,1j 6,1f -1e,-f -f,28 -2f,21 -a,9 -v,g -s,-7 -z,5 -e,-5 -5,3 -4,7 9,1b -2,b 3,d -u,9 -6,5 -6,-6 -v,-3 -b,-4 -a,-9 -3,-b 6,-7 4,-d -d,-z 5,-y -2,-i -6,-c -9,-b -4,-j -h,-t -c,-10 -2,-l -l,-w -4,-i -8,-7 3,-e -3,-19 d,-w -4,-e f,-6 w,a b,-2 8,-i 8,-1g e,-g 2,1 1,7 7,-8 5,-g h,-2b 9,-l -a,5 -6,q -a,1 4,9 0,8 -6,5 -a,-4 0,-d q,-15 7,-3 a,2 k,-j n,-d s,5 k,-5 b,-b j,-s u,-n 3o,-3v 2,-5c 2d,-41 -29,-f -3p,2k -q,k -b,c -q,b -b,d -b,8 5,c -5,o -i,m -9,g -i,f -d,j 8,5 -e,l -4,e 0,s -e,13 -d,1j 2,j -3,k -m,1a -p,v -h,d 2,n -5,4 -7,0 -5,7 5,e -h,-2 -7,3 -a,p -8,a -a,0 -4,5 1,c -8,7 -i,a -9,k -c,8 -8,-2 -8,-e -6,1 -6,4 -6,j 0,z 9,k 4,w c,r 7,s e,z -4,-1 -a,-f -4,8 -2,7 2,h -5,x 6,6 f,p 0,e 6,b 0,z 5,7 9,6 -8,6 -b,-6 -5,2 1,h 4,5 -3,h 4,a -a,1 2,6 6,5 -6,9 4,a 0,c -9,1e -8,d -7,j -h,p -1,k -4,5 -5,-x -4,6 -4,s 3,h -a,h -9,w 2,5 9,-5 -8,b -7,-2 -6,c -1,x -6,c 4,c -7,19 -d,e 6,n -1,l 9,b -y,-5 -5,f -6,7 -6,f -3,h 2,4 -z,u 6,-9 -6,-b 6,-h -e,-w -f,-f -j,-6 -7,2 -8,8 -3,h -6,0 5,-k 8,-d -j,-a -9,0 -3,-9 -p,-8 -8,-j -d,-e -g,-c -9,4 1,c 5,b -1,b -2,-7 -f,-k -o,-1 -5,g 0,k -4,-f -5,-6 -e,-7 -1,h 7,x -2,b -4,-h -7,-5 -f,-j -e,-9 -7,1 -2,b 6,13 9,c 4,n 5,8 2,i 9,i 3,q -9,p -7,12 -q,1h 8,1 -g,b -2,4 -2,14 -5,-b -6,-3 3,-g -4,-9 -m,d -m,y 9,3 f,-d a,-3 d,9 4,b -g,9 -7,8 -3,9 -d,8 a,d -d,0 -h,d -g,3 -9,-3 4,-e -1,-5 -6,1 -d,l a,b -8,1 5,j -4,3 -4,-c -b,-e -5,3 -4,3 a,d -f,m -3,0 1,-q -b,h -u,w -q,12 -4,1g -a,j -9,z 4,c -6,-5 -b,k -g,l -5,9 0,8 -q,-o -r,-4 -c,c -k,11 2,i -5,w -4,-5 0,-c -t,4 c,-9 d,-2 7,-8 1,-e -d,-8 1,-6 7,-8 -9,-3 -3,-d 7,-c -1,-4 b,-g 1,-7 -2,-a -n,-l -d,-m -7,-1 -9,7 2,d c,e -p,-e -4,a -3,j 9,g -a,-8 -3,-a 2,-c -6,-j -o,-l -9,1f 2,-11 -f,-j -b,0 -7,6 -7,9 -5,m -2,-f -8,0 7,-b 3,-i -e,0 -5,9 -3,-8 -8,-8 -5,8 -1,7 5,s -3,5 -5,1 -2,5 -7,-t 3,-c -2,-5 -d,-5 -g,f -4,-e -d,2 -6,5 c,y 2,b -l,c -5,b 2,-c k,-d -l,-t -r,-i -1m,-f -o,-q -2,-d a,-10 4,-5 -m,-s -1,-b -p,-e -c,-g -e,4 7,-6 -3,-7 -6,-2 -1t,-l -7,1 6,5 0,c -6,2 -4,1 -l,-e -9,-e 2,-3 j,9 7,-2 0,-3 -l,-c -1a,-12 -8,-h -1m,-1v -19,-m -1a,-1a -m,-f -13,-j -n,-h -8,-g 8,-g -3,-c -7,-a -1e,-n -10,4 -b,-3 -g,-12 -a,-8 -5,-c -b,2 -4,-1 -5,a -d,3 -r,-b -9,-8 -j,-13 -5,-p d,-1n -1,-d -6,-e k,-20 -f,m -a,-a 5,-8 i,-9 5,-8 -b,-1v -9,-o -g,-l -c,-p -b,-16 4,-c -a,-e b,3 4,-7 0,-2n -h,-2 -e,3 -e,-2 -8,-5 -6,-8 1,-f -w,-1a -2,-c a,-c p,-5 9,-3 5,-6 -k,7 -n,1 -1k,-h -n,-l -6,-12 -7,-d -t,-j -i,-6 -7,-5 -m,7 -o,h -1f,1m -8,q -7,8 -7,l -9,1c a,-a 4,-t 8,0 -b,12 -d,a -2,i -s,1m -k,1m -k,y -l,q -b,a -q,1e -7,t -a,n -a,1n -6,i -b,k -c,18 -17,1m -6,o -9,9 d,0 -g,h 6,9 -a,0 -5,5 -7,g -e,i -d,15 -a,22 -9,x 0,9 -g,1c -7,1c -5,6 3,e b,o -4,d -7,-d -7,-4 -3,a 1,m i,-2 -k,8 -4,9 5,7 -7,6 -6,p 4,p h,1c 2,b -9,19 -c,6 -6,j a,a -c,-1 k,g u,d -r,-6 -u,1 5,i b,9 -i,1 3,i q,7 -m,5 -d,-3 -s,2 c,-8 -2,-a -4,-6 -e,-b -6,-a d,-5 4,-4 5,-7 -1,-d -n,-11 -19,-j -h,-a -12,-d -e,-3 -g,3 -o,a -19,y -s,x -1k,1c -i,l -4,9 1,9 7,6 8,-2 f,-d r,c b,-1 7,6 9,-1 i,a i,2 q,14 7,3 -2,9 -6,-1 -9,-e -9,3 -d,-2 -r,-9 -b,-8 -7,-2 -17,9 -16,k -i,e -m,12 3,6 x,m -s,-a -g,-d -b,-2 -7,q -5,-b -7,a -9,-2 -9,7 -4,-7 -f,-2 -2,b -9,-4 -6,6 -2,8 -b,7 -6,8 -2,k -c,13 -7,3 -14,7 -2,7 2,u -d,f -4,b -a,9 -a,2 -b,-1 -9,-a n,2 b,-6 -n,1 -10,-4 -k,-7 -r,2 -z,-6 -s,0 -c,-d -1f,f -9,7 -d,-6 -l,5 -g,-4 -6,-5 -1,-9 -w,4 -f,-3 -10,4 -9,-1 -q,-c -b,9 -b,-6 -i,-3 -h,1 -l,6 -c,-a -23,i -7,d -8,3 -b,-d -11,7 -d,-2 -8,4 -l,0 -f,8 -15,-6 -p,d -r,4 -x,0 -q,a -e,-4 -7,7 -13,7 -d,p -1,c -9,l -7,17 -d,j -a,a -8,4 -11,7 -o,-6 -i,-a -t,-6 -d,-f -a,-6 -d,2 -13,-n -e,-5 -c,0 -c,8 -r,b -i,3 -p,-2 -b,2 -k,c -5,9 -1c,k -t,i -9,h -c,d -t,a -g,a -j,3 -1k,s -3d,5r -1f,-h -1k,1c -h,-1b -2d,-3 h,-18 -17,-f 30,-4q 3r,-2y -7,-1y 21,-39 j,3b 1i,-8 -r,-3l 1l,-1o s,-4 d,3 14,g 3g,-8 1f,k e,p l,s z,n 16,1a 16,t n,16 e,3 7,c 3,-1 1,-o -5,-v -6,-9 -1,-6 6,-8 1,-1j c,-u f,-p r,-w v,-n 13,-c 1f,-8 l,-a p,2 j,-c 6,-c f,-g 5,-b g,-g o,-v b,-8 s,-7 2,-9 -4,-k -17,-20 -u,-l -i,-i -k,-u -m,-14 -c,-2 -e,3 4,i -8,-1 -7,-2 -o,-x -f,-1k a,-1u -e,-6 -1d,-6 -10,-f -g,-g -b,-16 -h,-i -b,-4 -1t,-6 -e,-5 -m,-p -2,-9 5,-c -1,-6 -m,-s -t,-8 -k,7 -1e,-3 -b,-8 -i,-6 -h,-a -v,-4 -20,-p -d,-8 -c,-a -9,-c -7,-l 5,-k 0,-a -13,-k -6w,-2a -1w,-1n -8d,-1z -1q,-1g -4b,-c -2b,71 4,47 -5e,8d -45,3e -l,4i -1o,34 -2k,1m -6k,af -1k,2 z,45 -23,-4z -2p,29 -26,3s j,-2s 8o,-dv -r,-g j,-2b 35,-2d 1s,-94 32,-23 2l,-72 4o,-2j 61,-69 -29,-2e 1q,6 34,-32 1u,-3 ed,31 1w,19 1b,-f -n,-3v 10,-5 -1a,-5 -b,-2j -7w,-dp -lk,-jz -2r,-5i -17,-3w 22,-2n -o,-3y 16,-4c 2h,-1u -i,-6c 14,-55 -2r,-4l -6h,-35 -32,-3c -4w,-2l 2h,-78 -a,-57 -7d,-43 a,-3b -1f,-4n -6p,-7u -5v,-4t -6d,-2r -8e,3 -83,-22 -2h,1v -14,-b -1e,3s 1c,x -c,24 -90,f2 -1f,ar -7g,cd -3,61 28,6n 36,3o g,2z -2d,5k 12,1w -32,69 27,p -2b,6 -1a,3g -60,64 -1m,2y 1a,-o -28,2o 1o,o 5,1x 1t,-e -1v,z t,3 -n,1k 1k,5e -q,2q -1x,3 -23,2b 4,-10 -3d,g -g,-x -f,x 9,-z -26,-8 -1n,1j 6,1r -z,6 q,8 -2v,22 -2q,8 r,h -6p,-19 -97,-3v -37,1n -3d,-5 -96,-2l -df,8e -26,2w 12,k -t,-5 -1f,3r -4q,3l w,12 -17,i 16,j -2e,-i -2d,1w z,e -x,2 2,28 3o,4 -2t,-c -i,1x -2j,1z 2o,2q 1i,60 -1d,43 v,2f -1v,2e -m,-n h,2w 2v,5e 2r,2g 1e,49 2b,1d 1r,39 48,1b 4w,4t -e,3n 1k,37 6j,3w 2q,52 1s,b 1t,-1x 4m,k 2y,-w 8t,3z 70,12 47,-p 3c,18 3y,-n 4y,1c 20,-1p 20,e -1s,-1p 1r,-2u -2y,-2v p,-1c 5h,-2f 82,-1b 1h,-2o 8z,-36 2z,1f b,3y 47,20 91,-2o z,-19 ao,-1y 5l,25 48,-1h 58,1g 46,88 -h,4w 11,1e -44,1 -5b,-26 -4b,26 -1n,5 -k,-1o -24,-b -20,1k -3z,-4 1y,z -2q,-5 r,i -1a,1e g,w -2m,u f,10 1y,-j -12,q e,2c -27,-8 7,1g 1k,15 6b,-1 2c,z -21,k 3,s 5u,-b 5x,2j 4i,4 3x,-27 5h,-y 58,3 37,1a z,1b -y,2d -db,6p 2u,n s,1q 1k,9 -20,1j 21,2 1y,1p -9d,-1t -25,-1g h,y -12,-p h,-1d 18,-12 33,7 -i,-w -2k,3 -4c,-1z -1a,g a,1j -2w,u 30,1y -4w,i -r,s 2u,6 -1h,2 -t,1l b,-1k -2z,-a -39,-2b -7,-2g -1r,d -11,-43 -30,-2v 44,-42 -42,-4 -3m,-2i 1n,1k -4p,10 -3q,-o 1m,-1o -1p,i m,-10 -3o,1h 1y,-3o -15,d f,-r -1e,-h 41,-21 0,-1a -1g,z -1b,-f 1a,-18 -24,a 17,-31 -18,y -t,-v -z,1j -j,-t -25,37 1z,18 3o,-f -5o,l -y,1c z,g -4s,3h i,47 -72,3f 1w,-h -2a,1i -2j,d -40,4y -1x,-1a -n,2l -3s,-w d,-3f 38,-1t 2q,-3p 4j,-y -r,-13 74,-3l -c,-14 -3x,1s -15,-1z 1t,-23 -33,-2y -15,9 1k,2j -1g,2x -cn,6o -2n,4c -3z,1b -7d,-3r -5q,1g -27,-14 -1,-3h -72,-34 -2w,-3m 1h,-24 -20,-18 -k,-1x -2k,-o -1j,-1t -62,-2 -3i,-1x -3f,3h -5y,-p x,3v -1m,o 1a,16 -1w,-z 29,6e -3,3g -1d,2i 44,1o fv,-16 1e,l 15,5h 1h,-1h -1t,1z 5,1o -2m,1k -2,13 11,-4 -75,1o -11,m 18,q -1c,o 45,u 55,-j -1c,2v 6c,-n -n,p 3e,13 10,2c 6t,1a -25,f 2b,-7 -p,1a 22,2t 24,x 4n,1 1,12 16,4 2e,-v d,1d 38,-x -35,22 v,p -v,27 -1g,r 3,2t 2w,9 -9,y -2c,-t z,10 5j,1r -x,-34 1t,-i -3q,-2n -d,-19 15,-1l 36,-9 -f,-11 1i,-6 4j,1a 4b,-25 -23,1d 1j,-l aa,2k 3p,-19 4r,3f -1h,-1s 1o,-5 -g,4r 1y,2l 2b,f 31,-23 21,s f,32 -24,1 -r,2b ie,1w -4h,29 -f9,-2e -b,13 -19,-i c,z -36,m h,2r -1e,2v 17,1n an,50 -2,1b -20,12 -67,0 -2r,-1i -r,-1f 12,-z -24,-1n -9b,-3s -g,-51 4s,-2m -2s,-14 1n,3 -r,-s -5s,-1b 20,-f -1m,-4y -1g,-1m -3z,-f -m,-1m -3l,1 -16,2g 15,x -4j,4v e,1y -1k,b -n,1m -16,-23 -1q,a -5u,-31 -57,1o 2,13 23,-1 -1b,a 1f,1a -3j,-x h,15 2k,i -1d,4 15,11 2e,s -55,-2f 6,19 1c,3 -1j,w 1f,p -1h,-5 -b,14 78,h -6y,-2 n,t -15,14 50,-1 -4f,t 87,1l -3s,-1 2c,12 2x,-p -1a,v 1f,1a 5t,-g 1v,1k -3t,-1f -19,t 58,3a 3h,n -1q,f 2j,1o -o,e 3g,k -2j,-7 9,15 65,1k -2q,7 1g,u 1r,-m -27,1a 3d,16 u,-z -a,18 3q,b -2v,a 4u,2m 1o,-g -p,i 30,w -5,-13 1w,1h -l,-1p 1r,i -c,13 3s,-8 -1q,14 3p,e 1v,-13 3m,2u 33,-f -21,-22 43,28 7,-1e 2p,13 -m,k 29,4 o,-h -1c,-j 11,-1 -8,-16 1s,1p 5u,-1a -5z,-p 2j,-15 6d,l 2v,-n -2b,-5 k,-j 2z,-5 -v,-10 7k,c e7,-44 13,-1e -h,-12 -71,-24 -it,31 7s,-3d -s,-1j 1q,-2o 6p,-1r 1q,s -44,1y u,12 80,-1n 1w,k -1q,2a 6n,2k 5a,-1f w,2l -1t,w 16,2r -2f,16 74,-j 28,-1r -4z,-18 4f,-1p 39,i m,1o 2f,w a5,19 w,d -12,d 42,13 1x,-1 -1x,-8 d,-1b -1v,-h 4g,-7 1k,11 a4,18 v,-r -r,-u 1r,-9 3c,1s -24,1o 22,q 94,-w bz,-3a 1s,1o -68,1o 13,3b -1t,y 4j,1o 34,3k 5v,-5 3n,-m -2m,-3f 2b,-1e -c,-5j 2t,-1d -1g,-1z -4q,-29 h,-s -71,b 8i,-1i 7i,48 -12,1t 21,18 3q,c 26,-1f -6,-1x 4u,-j -3p,g 15,1f -z,1s -ar,u -k,1o 24,26 -3h,2e 5a,1z -k,1u 29,-n -w,-37 19,-g 95,-w -8b,2o 60,0 -23,p 2w,o cv,-1w -27,-1a -g,-1u 2d,u -x,-1w 14,-d 1u,1a -1n,1j 12,1m -7i,29 -p,30 hj,w -32,-19 2h,-x -22,z 4j,z -4d,1f 3f,4 -40,t 3h,d 17,n -1a,g jm,22 -3a,0 11,j 90,-l 60,z 33,-l -n,-n s,y -2n,11 7l,-7 -1v,c 6,17 8v,22 58,-y -56,-t 8z,-h -2t,-16 d1,l 7o,-2e -12,-u -2w,r 3k,-12 -29,-17 -lm,-68 fn,2j -2y,5 1j,s 7p,-b 1a,-1k -x,-1m 1f,-d -19,h 1v,1i -12,f 1j,8 c7,1 1d,-b -1f,-n 3o,-r 7r,-a 30,v -l,19 35,b co,-1s -1e,-l 1t,-k -2b,-h 2e,-9 0,-z -4b,w 95,-4m 4j,3a 2w,-1e 6o,j 55,-1d t,1b 4w,-b -1r,1a 2b,o -2x,e 5e,q -r,u f4,-19 -5g,-p 72,a -20,-y -z,s 0,-t -1x,-1 c,-n 5r,1r 68,-h 1g,-q -2x,-l 9u,-2e h7,b 3d,-17 -8,-21 30,-h 17,-1z -1c,-10 1y,10 -2,1c 4m,y cy,1 4v,-2m 2l,4 1a,v -2c,1d x,1c f3,-l 85,-1f 2u,-12 -rrn,-3;3ws,3me -3p,-16 -1q,-1q -3j,-m -22,-3f 22,-2h j,x 8,-3d 7c,-6o -2a,-9 -1n,-33 c,-3x 7g,-2y 65,l -a,5x -1o,13 x,l -e,13 -1u,b e,2r 2l,-13 2b,16 -2n,2y -26,-f -c,-26 -12,1x d,2f -3m,15 -1b,2u -1m,m 3l,c -1h,13 15,18 4y,-3 -17,o 14,32 -p,s -68,-1;-176,53z 2m,f -1f,-s 1s,-1h 2d,-5 2,-1c -2v,-1q -a7,-2o -c3,11 -5,p 3g,u -1n,-7 1a,w -6r,n 4i,u 13,x -6u,3 3a,n -1i,a 12,x 2t,-r -19,1h 44,-15 -p,-v 1h,-19 2k,2b 20,-x 1t,15 1y,-19 -g,17 23,-k 3m,1k 1z,-t;-5m9,1g6 -1,-7 -q,8 -k,b 0,5 b,2 a,-4 q,-f;-4m3,3e2 -p,-3 -8,4 p,0 e,5 -6,-6;-7hi,25i -2,0 6,b 8,b 4,1 2,-4 -i,-j;-6ux,2aj -5,-5 4,7 3,2 -2,-4;-6u0,2by -f,3 f,-3;-6sn,2c1 -p,-1 l,3 4,-2;-4yw,1fa -4,1 2,4 a,1 -8,-6;-5yv,1xh -b,-2 -8,2 -2,2 3,3 8,2 c,0 5,-2 -7,-5;-695,1wo -4,-3 -5,2 5,2 g,3 -c,-4;-5wn,2o9 -b,3 -2,2 6,-1 7,-4;7tg,8b -5,-2 0,6 4,4 1,-8;cxo,-612 -49,5 49,-5;cw4,-5ys 6b,-k -7u,-i -v,i j,r 1v,-7;-90a,-5q0 -1s,8 3f,h -1n,-p;-chz,-6ew -4r,o 4r,-o;-cdr,-6an -9g,r 9g,-r;-bvl,-66b -4g,i 4g,-i;-bij,-5y8 -3h,j 3h,-j;-71,-5gl 15,-9 -1y,-k -23,10 2w,-7;-2eg,-65o 3o,-d -3o,d;-2ma,-64c -55,h 55,-h;-1l9,-5p9 c,-1o -1w,10 -24,7 3g,17 8,-q;-56u,-64p -3l,1 1g,l 25,-m;-4a9,-4vh 11,-i -3e,-9 2d,r;-4h2,-4rz y,-b -2f,-l -19,7 2q,p;-4of,-4ts 26,-6 -2d,0 -19,3 1g,3;4ek,677 -9,-s -3j,4 3s,o;-5dm,-48k 3g,-4 15,-1w -2g,t -2h,b c,w;45c,z4 17,2 w,-b -a,-7 -e,-3 -e,-9 -15,-4 -c,2 -t,j c,d a,6 b,-1 c,-7;445,1ve -7,-1 -7,4 e,5 8,7 3,-4 -6,-9 -5,-2;4j4,1k6 -8,-1 0,d f,g 9,i 7,-g -c,-a -6,-f -5,-5;426,1vh -2,-1 -2,7 5,3 3,-5 -4,-4;4c3,22s -a,-c -e,-a -a,3 -17,-f -b,1 -2,7 6,-1 15,g 2,5 -2,9 f,-4 g,7 e,2 7,-5 -9,-3;45t,1v6 0,-4 -d,0 -g,3 j,9 a,-8;cc4,-np -3w,2n 3w,-2n;-5mk,-44k 20,-x -1v,-w -h,u -29,s 2l,7;-5oc,3ib -14,-3 b,8 g,4 h,e 5,0 -9,-n;-5op,3in -h,-2 e,a f,2 -c,-a;-4pc,3id -4,-1 -8,8 h,1 -5,-8;-4s0,3nc f,-2 -6,-4 -i,1 8,j 12,l f,1 -8,-8 -a,0 -a,-6 -l,-g -3,-6;-4z7,3p1 -2,-8 -9,-6 -6,0 2,4 0,7 f,3;-4z3,3p8 -c,-5 7,9 4,1 1,-5;-5hb,3m7 -9,-1 2,4 m,a 5,0 -8,-8 -c,-5;-543,3f1 -6,-3 8,c 4,1 -6,-a;-5am,3es -8,-2 1,7 7,-5;-55g,3g4 -e,-5 a,i 5,-2 -1,-b;-59f,3f5 -c,-1 -1,-7 -9,4 0,7 b,a 6,-2 5,-b;8s9,-jq -31,-4 v,q 2j,1 -d,-n;cej,-n3 1q,-3m -1o,1t -2,1t;am8,-2ra 1b,-g -2k,-e -1f,t 2o,1;9ip,q9 1v,52 -3,-2f -1s,-2n;7uj,5s 6,-e -5,-f -c,-7 -d,4 -7,e 1,c 4,5 9,-1 a,7 7,-5;7wp,42 -x,1 -8,3 -6,6 2,7 19,-h;7is,43 m,-t 9,-3 e,-i -5,-y -6,-7 -d,4 -9,n -e,b -6,1 -a,o -m,o h,-1 b,c c,-7;7wd,-f8 -o,c -2,4 4,3 5,0 h,-j;7qy,-8u 4,-f -b,a -2,c -c,c -3,h 2,3 4,1 l,-m 1,-c -4,-6;7qd,-7m -8,-8 -c,0 -1,h -3,4 4,a j,-h 1,-6;7pc,-6i 1,-3 -o,b -7,a 2,b 6,3 7,-4 f,-s;7ng,-4y -9,0 -k,c -r,1a 8,n j,5 6,-3 3,-b a,-i 7,-k e,-j 0,-b -b,-4;7li,-1h -6,-5 -9,5 c,u -b,n a,-2 d,-o -9,-r;7ie,5s -1,-3 -b,b -b,6 5,1 d,-3 5,-c;7fy,6k -c,1 -5,6 -r,h -8,0 -d,5 -9,i 5,2 4,7 9,-3 a,-b a,-4 8,-8 o,-f 4,-f;7cw,g5 -2,-3 -6,2 -6,9 2,2 c,-3 0,-7;4gl,6aj 23,-d -1t,-m -3w,-3 -2w,e 6i,o;480,69c 89,-x -5z,-9 -43,b 1t,v;4wt,6ap -4a,7 4a,-7;4hy,6b0 -g,b 3j,0 -33,-b;v9,62d 2f,-12 -2k,l -1s,1a 1x,-t;5zn,5kt -24,3 1z,v 26,-f -21,-j;5vt,659 3m,-c -2i,-4 -14,g;66b,68l -2x,0 2b,c 1q,-4 -14,-8;72d,69e -4n,3 4n,-3;8b6,611 -3k,1 3k,-1;d20,5da -3u,o 12,j 3a,-d -i,-u;bgs,3hw -4q,-2k 1u,1u 2w,q;7ql,eq -3,-3 -7,1 2,h 3,2 a,-6 -5,-b;7pd,hz 7,-b -4,-5 -6,0 -8,-5 -4,8 -4,3 -1,5 a,-1 a,6;7ou,i4 -5,8 4,b 5,-e -4,-5;7q0,qy -2,-2 -3,3 -5,8 6,0 4,-9;7pz,qn -2,-d -9,-4 -3,6 2,a c,1;7lv,m1 -6,i 7,-5 -1,-d;7ld,ly -1,-7 -4,0 -6,-5 -4,f 4,l 2,3 3,-6 8,-2 -3,-c 1,-7;7l3,p5 -6,-1 2,9 3,1 1,-9;78t,iz -6,-8 -c,p -5,2 0,c 3,4 d,6 4,-3 7,-o -4,-e;78d,kg -9,-a -4,6 1,4 8,5 4,-5;76q,mx 3,-4 -5,1 -6,5 4,8 4,-a;77k,lw -7,0 -6,8 2,5 5,1 5,-7 1,-7;77u,me -6,-4 -2,9 0,6 3,5 4,-1 -2,-5 3,-a;75r,pe -5,-1 -2,3 2,7 5,1 2,-7 -2,-3;74y,tc -3,-4 -a,3 0,o e,b 6,-k -7,-e;75h,vm -4,-2 -6,3 4,4 1,8 5,-5 0,-8;76e,xg 4,-e -b,a 7,4;75k,zq -4,-6 2,g 3,-1 -1,-9;75k,w2 -2,-3 -3,3 -e,x 8,8 7,o b,4 -1,7 -6,6 0,i 4,d -2,b 7,a 5,1c 7,d d,5 2,-e -6,-6 5,-9 -3,-a -3,-6 -6,-3 -6,-c 8,-9 2,-v -6,-9 -7,-1 1,-q -c,-j 5,-c -8,-x;7lq,ug -6,2 5,b 1,-d;7kt,uf 8,-h -4,-4 -3,a -6,6 -8,-1 9,9 4,-3;7kq,rl -6,-5 2,9 8,8 7,0 -1,-4 -a,-8;7ku,vw 0,-2 -3,1 1,a 8,j 2,2 1,-6 -3,-d -6,-b;7lo,x2 -5,0 -1,g 1,2 5,-7 9,-5 -9,-6;7kf,wh 1,-5 -6,6 -1,g 7,-d -1,-4;7lr,wm -2,-k -a,3 -3,b -2,b e,2 3,-7;7km,xr -7,1 -3,7 3,6 5,-1 2,-d;7kf,yf -7,-b -6,7 5,4 8,0;7ld,z0 6,-3 -1,-a -8,-c -6,-1 1,h -3,a 1,7 9,-3 1,-5;7l4,10e -1,-h -5,8 -1,i 7,-9;7j1,195 -3,-1 -6,7 -1,f 7,4 4,-1 2,-6 -3,-i;7n8,l3 2,-c -6,8 1,9 3,-5;7bd,17y -3,-3 -5,3 a,b 1,-4 -3,-7;7ag,18b -7,-a -2,e b,9 5,7 5,6 2,-7 -5,-c -9,-7;789,1fw -c,8 -8,b d,2 c,-2 1,-6 -6,-d;77p,1j9 2,-e -7,6 -2,7 -1,7 8,-6;76d,1jc 1,-9 -4,4 -7,d 1,9 9,-h;78b,1ic n,-d -4,-a -8,-3 -6,3 -3,9 -9,7 7,7;737,1on -3,-8 -2,6 3,c 3,-5 -1,-5;73f,1nr -6,-1 -3,3 0,i 5,1 4,-4 0,-h;717,1pl -b,-6 4,15 8,-f 2,-9 -3,-b;72c,1q6 -5,-3 -4,3 -6,9 5,f a,-o;6zs,1rs 2,-4 -a,5 -2,4 4,3 6,-8;706,1pd -i,-4 -9,2 h,q -3,l -9,8 -6,m a,2 7,-5 7,-h d,-f -4,-x -5,-7;665,qr -6,-1 -5,7 0,4 3,1 2,-6 6,-5;65w,p5 2,-7 -d,9 -2,3 d,-5;-c06,1gt -1b,22 m,1h 2v,-24 -26,-1f;-cuu,45q v,-k -43,-14 38,1o;4aa,-d1 0,-a -c,e -4,4 8,5 8,-d;-5i9,379 -2,-2 -1,5 2,5 3,-3 -2,-5;-5px,328 -c,-f 0,3 f,j -3,-7;-5q3,34k -4,0 4,9 c,4 -1,-6 -b,-7;-4zt,2hp -c,-3 -1,1 9,4 8,8 2,-1 -6,-9;-5fv,36y -s,-5 -4,3 7,1 9,8 5,1 9,-5 2,-3;-5hw,379 -b,-2 4,9 8,9 -1,-g;-5ee,36n -7,-2 -i,4 h,4 2,7 6,-d;-5ui,2pr -k,-7 k,7;-5u3,2rm -2,-2 -7,b 7,-4 2,-5;-5t9,2x9 -5,-2 g,k c,n -3,-c -k,-t;-5tu,2pw -f,-2 f,6 6,t -3,h 1,3 2,-5 3,-g -6,-s -3,-4;-5wi,2o8 6,c i,g 5,2 -t,-u;-7gs,267 -4,0 4,5 o,d 7,1 5,4 -1,-4 -z,-j;-7if,23u -4,-6 1,9 8,j h,q 7,4 -j,-s -a,-o;-7c0,28z -5,-1 q,k 6,0 -r,-j;-7hx,20o -1,-5 -9,m -d,1d -1,s 2,a 4,-14 i,-1s;-6jv,2ac -a,-3 -b,2 c,0 q,a -h,-9;-6a6,2e1 -4,-o -3,h 7,7;-6vv,2bk 1,-4 -c,2 5,3 a,8 -4,-9;-72z,29y -4,-1 -h,8 -1,4 e,3 b,-7 -3,-7;-6ur,2at -2,-3 2,f -4,d 6,-d -2,-c;-5zq,1vd 1,-2 -b,-7 8,-4 7,a 5,-8 4,-r -6,-d -j,1 -1,b -3,2 -4,g -f,i 5,3 7,-1 i,5 4,-4;-5zr,1oz -4,-3 -j,c -2,5 t,-4 -4,-a;-60r,1px -2,-2 -d,5 -9,a c,1 c,-e;-62f,1qn s,-1 7,-8 -b,-1 -o,4 -6,4 6,2;-5yj,1zy -2,-1 -8,b -7,3 f,d 5,x -4,7 -9,6 -i,n -17,5 8,4 x,-4 g,-f a,-6 1,-5 j,-b 3,-k -d,-9 -2,-s -4,-6;-5pq,1r4 2,-1 -6,-4 -h,4 -3,5 -1,8 p,-c;-5qr,1uv -8,-b -4,1 2,e 8,2 2,-6;-5mv,1mv -e,-l -n,-4 -q,0 -2,g 9,3 7,6 a,1 j,-5 9,5 8,b 5,-1 -2,-b;-5q5,1pp -7,-3 2,6 w,o 3,9 -7,6 3,9 a,1 -3,-5 5,-e -f,-i -b,-5 -c,-a;-5wx,1yt h,-c e,-4 l,-j 2,-5 -6,-x 0,-b -f,h b,0 1,c 5,9 -1,9 -l,j -d,3 -c,9 -g,0 7,e 6,-8;-5u6,1t5 -c,2 -i,c -8,1 3,7 z,-m;-5rw,1rm -1,-3 -c,k -p,a 8,3 1,7 -g,u -2,a 9,-c b,-m 5,-i c,-6 9,-9 1,-a;-5t7,1v8 1,-5 -k,-1 9,8 0,5 -8,6 -a,g -f,h 3,4 6,-2 d,-p l,-n;-60c,1ph -d,4 -3,3 5,a 2,-6 8,-3 5,-6 -4,-2;-6bw,21h -3,-2 -7,2 -6,a 8,-9 8,-1;-5zy,1wn 0,-p -u,-h -4,8 -6,4 0,8 -5,-2 -i,7 -7,9 a,1 2,-5 8,6 -6,a c,h 2,a -5,h 5,1 d,-6 6,-6 0,-8 d,-l a,-8;-6al,1wc -6,-1 5,4 2,6 3,-8 -4,-1;-66r,23s 2,-7 -9,h -i,1b p,-1l;-6dc,1nx -t,-d -b,0 -b,3 -b,c 0,3 d,-7 4,2 4,2 -b,k 9,f r,-5 9,-c 7,-k;-6c0,21r -1,-6 -8,l 5,-3 4,-c;-64f,1qy 0,-2 -h,7 -b,9 5,1 n,-f;-621,229 c,-3 17,4 2,-8 -v,-2 -1g,-e -o,j j,-b 9,2 8,6 3,e b,-7;-67a,1xu -k,-j c,k 5,3 6,5 0,7 9,5 -c,-l;-72o,1fw -c,-3 -2,3 r,9 1,-1 -e,-8;-6a1,1hr 3,-2 6,3 f,-1 2,-5 -c,0 -8,-3 -a,1 -1,9 3,1 2,-3;-6pi,1ke -5,-3 -3,b 4,b 5,6 a,1 7,2 0,-3 -i,-p;-5mw,1qb l,-4 8,-6 -3,-4 -b,7 -r,2 3,8 9,-3;-5j2,1og -h,3 -2,5 i,-1 3,-4 -2,-3;-5mk,1nr -d,-5 -1,5 6,5 8,-5;-5jo,1oo -2,-1 -c,9 1,3 8,0 5,-b;-5kx,1op b,-5 7,0 -4,-3 -e,-1 0,9;-6oj,5h9 4x,2 c,1o -3d,10 4j,5 -3t,1w 3v,8 -3c,v 7s,1q 2y,-3 2s,-1m w,-11 -2n,-18 1q,e -v,-1i 31,1i 3h,-1l -c,1b 3a,-h -2i,13 39,h 5r,-v -22,-1z 4l,w -2m,-x 1f,-3 -u,-1a 35,1j -x,-11 2u,-c s,14 3i,-g 16,-s -3x,-15 5g,m -3e,-1q 1p,7 -f,-11 2f,1p 3v,2 29,-s -4q,-18 3k,g -n,-m r,-4 1w,12 2h,-1g -5s,-t 74,-m -6j,-j 3d,-3 -5,-t -40,8 76,-14 -i,-13 1z,l -n,-19 1e,o 1i,-13 1c,z -a,-o 39,-m -2d,-m 4m,-c -1u,-15 4e,n 2a,-14 -3h,-o 1k,-12 -1o,0 -7,-13 -28,l -f,-2k -4z,2b 2n,1k -3t,-w g,k -3p,17 -o,-w -1t,g 1h,-1i -3w,r 1k,-x 2z,-17 16,-1q 3z,-j -q,-c 19,-7 -1f,-d 2j,-s i,-1l -1,-k -g,-2 -10,k 3,-b -7,-7 2,-3 12,-v -k,-4 -q,7 -3,-2 b,-n 0,-5 -6,-2 -1a,o -h,6 -9,-2 -13,k -3,0 5,-a -3,-2 -j,4 -o,n 3,-i -7,-1 -7,9 -k,a -5,6 -g,-1 -w,h -o,1 2,-7 -4,0 -8,3 -2u,u v,-t 15,-t m,-6 o,-2 2,-2 -8,-6 11,-a 13,-l x,-a 11,-u u,-9 -5,-7 -a,-4 7,-d 0,-6 -6,-2 -l,-2 -1b,e -12,6 -q,8 -32,b -1i,e -t,h -h,h -6,3 -k,2 -17,-3 -2g,o g,c -u,-8 -p,9 -1d,t 12,2 -54,2o i,i -28,-f -1p,14 -2,-x -60,-q -3q,17 2f,26 58,-1p -z,1a 69,i -2f,1x 64,31 -4g,3z -1o,-b -17,1d -4u,-11 2c,1o -98,3m -x,-k 1m,-13 -7m,a 1s,-12 -m1,27 -1p,1i 6g,-5 -7i,1c -2,2k 1r,1y 47,1p 79,9 -4c,-2x 19,-2e 3c,-1j -4d,-y;-5d1,6em 8j,-9 -5p,-s df,g 13,-10 5i,-h -km,-2r aq,f -d4,-2y -38,g 19,-v -50,-b 45,-3 -2a,-x -fb,-p 6l,-1a -b9,3 bj,-10 -5j,-l 3f,-i -7u,-12 -1c,-1m -8t,g 12,-g -1k,-g 9v,-n v,-n -u,-i -70,-14 -4t,1j u,-p -5j,k -6,-v -2e,-6 -92,b -9,10 -5,-z -2v,7 7,y 2m,o 4v,c -3d,1n 94,-16 5z,1r -3q,-1b -3s,o 2z,16 -1x,6 d,t -29,-16 -5g,7 22,1n e2,l -7e,2 2b,5 -7w,27 -8,16 7q,-3 90,-1q -6z,1z h1,1j -56,8 54,1c -bh,-25 -bi,-e -3l,l 8r,16 -ca,-1d -42,s br,z -d0,-q -x,e 22,8 -1b,8 5s,k -b9,f ic,u -4d,o 4s,n f3,-1o -8a,1i 40,13 6a,-a -3x,n bj,-11 -34,1b cf,-t -26,j 1r,h 98,-6;-79z,5jd 3k,-17 5,-1d 3x,-1v -23,6 y,-k -2j,-11 6v,-l -2a,-h 24,-15 n,-1p 2p,2r 3g,-19 n,-1a -1i,-6 4,-y 2n,-25 28,u 2f,3b 2a,a -1s,30 81,-g 13,-18 2j,-b -1s,-q 1w,-m -3j,-l 3i,-2n -a,-v -3h,-1o -2g,-m -3p,1u -q,-e 3n,-1t -83,s 23,-14 -45,-26 -b0,1q c9,-2d -33,-2l -5d,-4 -k,-1e -9m,1f 4a,-1a -v,-d 3t,-8 z,-d 4,-5 2,-j -4,-9 -5,-5 -y,-5 -n,-a -a,-2 -1m,6 -x,-4 -3,-2 1,-3 7,-6 z,-7 2,-5 -7,-5 -q,5 -s,-4 -4,-8 -i,-9 0,-3 e,-7 a,-b -x,e -z,5 m,-7 9,-7 -h,-7 5,-6 -5,-3 -s,-3 -2,-2 9,-5 -5,-3 -p,1 9,-9 i,-8 -14,-h -k,-c -3,-4 5,-a -5,-3 -f,-1 4,-9 -2,-7 -18,-1i -6,-6 -b,0 -8,-4 b,-8 -e,-1b 0,-1w -3,-c -5,-6 -9,-2 i,-5 b,-f 9,0 g,-c d,-3 -4,-16 6,8 6,p 9,b y,3 1e,-1 a,-3 8,-o h,-r n,-18 l,-v 6,-f -5,-b -d,-h -j,-c y,c g,1 -6,-8 y,9 2j,i l,2 v,-4 28,-o 2o,-h 12,-k 11,-e k,-d w,-s 8,-4 1k,-b 3g,-v r,-h j,-8 1,-5 -g,-m g,e f,7 1i,-3 1p,5 1y,-a m,2 c,-7 t,-1 j,-8 8,-7 9,-j -k,-19 0,-c 2,-6 g,-e a,-m -5,-l 4,-o -1,-b -a,-a -3,-d 3,-7 o,-f 16,-12 3,-6 -4,-5 -m,-a s,2 8,-4 7,-6 17,-h r,-h b,-d 9,-e 6,-e -n,-d -i,-e 6,1 v,i b,2 r,-5 q,-b 1d,-15 -a,g -q,k -3,7 a,m e,g g,6 4,-1 4,-7 m,-9 e,-q 4,i d,c -p,n 0,5 9,6 6,c d,7 l,m 4,1 -8,5 -3,i -j,h -2,a 5,a -i,i -9,11 -b,p -1,6 7,a a,2 -9,4 -5,5 8,7 -1,2 -n,8 6,2 4,5 -g,5 -6,4 -c,d -c,l -b,7 3f,y 1y,s 1q,11 14,y b,b a,p 3,1h -5,t -8,k -o,12 -r,q -13,m -1a,g -y,i -b,2 -5,8 3,f 5,7 10,u n,a 8,8 -a,a b,8 0,a 2,2 e,0 j,-b 5,1 -e,a 2,4 e,8 -4,d 8,9 -q,4 -4,3 e,6 -n,s 8,8 a,3 -1,2 -l,2 -7,6 d,f 7,2 -s,-2 -d,3 -i,0 z,q a,d -1,n n,c -12,h -d,a -c,s 1,h 6,8 h,7 u,a n,4 1d,-5 2y,-k f,-7 -e,-6 2,-1 19,d w,-5 13,-f 2,2 -8,5 5,3 2l,q 15,-f 16,-j j,0 6,-a -e,-j q,8 s,-9 j,-f -4,-4 -h,-4 4,-1 j,2 f,8 n,-7 3,-3 -1,-2 -d,-4 -a,-9 k,-3 -8,-4 -1,-3 w,-i p,-1 19,-9 i,-2 q,3 c,-5 2,-a 5,-4 a,-2 s,6 9,d c,-1 9,-c 1,-7 -o,-g -b,-k 1,-g b,-b 1,-7 -5,-7 -d,-5 -g,-1 -1y,1 4,-5 29,-4 8,-2 a,-a 5,-e -b,-j -2,-a 3,-5 s,0 5,-4 -a,-c -1,-3 5,-6 -c,-m -c,-5 -d,e -9,-a -t,-7 0,-3 11,-7 1g,j 1l,2 n,-8 9,-8 5,-e 8,-4 2,-8 0,-8 -d,-o -b,-8 -1c,-b -9,-7 q,8 s,3 9,4 c,d b,m 7,7 9,1 d,-f 0,-3 -h,-g 5,1 f,c b,d 6,-g 1,-p b,m 1j,m u,6 b,6 d,i c,6 c,-2 f,-b 5,-5 4,-i 8,e -a,g -2,9 j,3 1,1 -8,6 8,6 e,-1 -2,5 i,-1 1,3 d,0 2,2 -q,7 -6,8 9,0 a,e a,-4 -8,e 1,2 d,1 r,-a 4,1 -d,7 -o,8 -8,b 6,d e,4 o,-7 2,2 -d,6 -1,8 o,y b,8 b,1 l,-7 6,-4 2,-6 -b,-8 -o,-8 4,-1 h,4 s,2 a,-9 1,-c -6,-b h,8 8,-7 5,-b i,-d -m,-a 2,-3 h,-3 2,-3 -2,-4 e,6 a,-1 c,-e -9,-7 -e,-4 -w,-3 3,-2 f,0 13,5 f,-1 3,-1 -9,-3 a,-a -7,-6 n,1 c,-c 6,-9 -n,-c -t,-a -f,-c 7,0 q,e 6,-1 3,-2 -1,-3 t,7 n,2 1,-3 -7,-f -e,-c -p,-7 -k,-c 4,-1 14,d x,2 j,-i i,-1 g,-5 6,-5 -9,-9 6,-a -4,-6 -11,-d -f,1 9,-4 v,0 h,-3 7,-5 -d,-c c,-5 n,-2 u,-h -6,-g 2,-h -g,-2 -1h,4 -v,7 -1,2 8,4 -k,-3 b,-7 r,-6 d,-8 e,-1 b,-5 -g,-2 -b,-6 7,-3 16,-3 9,-3 -s,-7 0,-6 z,-1 6,-h -f,-3 0,-2 q,-4 a,-9 9,-1 h,a 9,-2 0,-5 f,-8 3,-8 8,7 e,-1 -7,-e m,-h -h,-b -9,-h -h,-e 15,i s,2 h,5 7,-4 0,-7 p,-2 -u,-o -a,-d 9,8 w,h h,e q,-5 b,-k b,-b 12,-7 i,4 2,6 o,1 3,-b a,-5 k,-7 f,-1 8,-5 -g,-f -e,-5 -19,-4 -7,-6 -l,-6 -k,-i -t,-2 -c,-7 -1a,-d -w,0 -o,-a -8,-d -q,5 3,-4 r,-c -j,-a -2,-3 6,-2 -a,-5 2,-2 i,4 w,j l,4 u,a 14,o r,a 1k,b f,0 -c,4 -q,-2 -3,6 g,6 25,-7 m,-o 7,-d -b,-7 -s,-b a,-3 9,-b w,k h,7 12,2 b,-e o,-3 f,-c a,-d 0,-5 6,-8 -1,-8 -8,-d 6,-c -4,-e 7,-a -1d,-7 -3,-3 r,0 v,-7 3,-4 -1,-4 -6,-3 -n,3 1,-2 v,-d 2,-5 -2,-5 -x,-l -2o,-1b -b,-2 -l,4 -g,-1 -v,-4 -p,-b -1d,-3 -8,-3 -5,-9 -1g,-13 -m,-a -n,-j -l,-7 -6,-a -k,-7 -1h,-3 -k,3 -f,-4 -x,-1 -17,-a -k,d -27,7 -17,-1 -a,-5 -z,2 -r,6 -v,-5 -y,4 -10,-3 -14,4 -1d,-6 -j,3 -i,-9 -s,2 -8,-1 -p,-e -k,-8 -u,-13 -2,-f -b,-a -1x,-9 -m,-6 6,-5 -w,-9 -9,-5 -4,-7 -q,-b -u,-q -e,-i -i,-e -c,-5 -i,1 -1h,g -1s,9 i,-9 y,-2 1s,-i 9,-7 -e,-r -8,-9 -v,-o -f,-8 -q,-s -15,-m -f,-c -1d,-d -c,2 -f,-8 -h,-5 -6,-7 -16,-k -u,-8 -4,-9 -c,-5 -e,-h -j,-g -o,-3 -j,-f -e,-6 -r,3 v,-a 2,-8 -c,-3 -q,-b -z,-l e,4 u,f m,5 t,g k,2 4,4 6,h l,n 9,f h,9 q,8 n,h q,9 5,7 8,4 l,8 n,2 15,b b,6 g,3 1b,i d,9 h,h f,9 5,9 18,z b,f g,8 1d,w r,9 v,h 1w,n 2o,r 16,8 1u,6 1x,-8 q,-8 v,-j 4,-5 1,-6 -u,3 r,-f -2,-e -9,-d -s,-6 -j,-g -18,-i -m,1 -19,g -f,-9 -11,2 -p,-a 7,-1 k,6 7,-1 f,-7 10,-8 9,-5 9,-g 6,-3 d,2 p,c n,4 -5,-6 i,1 h,-7 -f,-g -6,-k -15,-r d,-5 f,4 l,-3 -8,-h 9,-j 9,-3 4,-g 5,-9 -1,-6 9,-5 2,-7 x,-2 t,-5 9,-6 -n,-9 j,-6 h,-a j,1 f,-6 7,-6 i,3 15,-4 -5,-9 h,1 a,-4 1h,p 3,-2 4,-e b,-5 b,-2 h,5 e,-c 7,-9 0,-4 -i,-7 z,-2 8,-6 -7,-6 -7,3 -c,-2 -3e,-14 -1g,-d -d,0 -e,-7 -g,0 -e,4 5,-e -6,-6 -l,3 -i,e -a,-g -7,a -c,-4 -5,-b 6,-b -5,-4 -5,1 -9,-b -b,-5 -s,-r -n,-e -e,0 -a,-6 -2,-c -8,1 -5,-4 -9,3 -9,-2 -8,3 -f,n -9,3 -6,-8 -9,7 -6,x 9,n n,k -7,1 -l,-e 6,6 h,c u,6 c,8 -n,-6 7,6 24,10 19,e 4,5 -4,3 c,-3 -3,-7 0,-a d,-3 9,-9 -4,d 9,7 y,9 t,1 9,4 -o,3 -u,-1 -i,3 -p,-2 -q,2 -f,-9 -c,4 -4,1 8,b r,f o,l -g,-3 -f,e 4,-e -j,-h -c,-1 -1s,-t -z,-c -6,0 -g,a 8,a -f,-9 7,-7 -x,-g -7,4 -k,-6 -g,-1 -5,8 -g,-1 -4,3 4,-i -3,-5 0,-6 a,-1 2,-4 -k,-g -i,3 -j,-5 -4,-7 -o,0 -7,-d -5,1 -2,-4 -8,-3 -6,a -3,1 -9,2 -d,-7 -8,6 -7,-d -1,-c -8,5 -k,3 a,a -8,1 3,c -9,-8 -b,-6 0,-8 -a,-i -1,-7 -g,-b -c,1 -h,-a -4,8 -3,-9 -3,-1 -3,b -5,-4 -3,-a -7,6 -1,-e -6,5 -b,-3 2,7 -a,-3 -c,-6 -9,-a 7,-4 -w,-s -c,-l -9,-7 -a,-o 9,-g c,0 1,-5 -m,-7 -l,-m u,-a c,-j -4,-5 b,-5 3,-e 9,-4 d,-3 u,a 0,4 -b,g -6,3 -3,-3 -3,4 -1,2 4,1 9,-2 d,-c 4,-f -1,-d -19,-5 -q,-a -1,i -3,1 -r,-h -b,-1 -9,-5 -3,f 5,b -c,-7 -6,8 -6,3 2,-9 -6,-7 -1,-i -8,-7 -p,-5 -g,1 -y,-5 -a,2 -b,-3 -18,0 -a,-6 -1k,-k -15,-r c,v -1,b -9,8 5,-b -1,-n -a,-f -g,-b -7,-c 2,-7 j,-3 5,2 3,-5 1,-7 -c,-1i 1,k -3,-1 -8,-p -8,-c -7,-7 -8,1 2,-6 -4,-a -5,-5 -a,-2 -m,-w -c,-6 -3,1 5,k -f,6 -8,0 -m,d -h,f 0,b a,j 7,4 k,4 8,b -a,-9 -f,-3 -f,-8 -c,-e 2,-g g,-k 2,-j 8,-c d,-f 9,-4 1,-6 -5,-9 -6,-4 c,-1 3,-f -3,-6 0,4 -5,0 -4,-f -6,-2 -d,-i -p,-17 1,-7 -b,-4 -b,-9 -c,-s -7,b 3,e 8,m h,k 6,d -j,2 5,c -d,8 6,9 1,a -b,-7 -1,4 -7,-5 -g,8 -5,8 -3,5 3,b q,0 -2,2 -4,0 -f,e -7,1 -6,-6 4,b d,3 -2,6 -5,3 -9,-3 2,a c,-2 5,9 1,4 -9,-6 -2,d 9,d 8,5 j,1 -c,3 d,a -a,0 1,7 -a,-2 -4,-d -b,-5 -4,6 -3,-c -5,8 -3,-8 -5,-2 -1,-7 -f,4 8,-b 6,-3 1,-6 -5,-4 -9,4 6,-d -4,-k 4,-l b,-g -5,-1 -d,8 -b,h 1,-7 3,-9 n,-i 8,-d -1,-5 -c,8 -v,9 -a,d -2,-a -a,a -1,5 -7,0 -8,-4 -8,1 1,d h,h 3,7 -1,b -2,-b -l,-i -5,-k 8,-6 c,3 6,-1 e,-g 10,-b 8,-8 l,-c -4,-h -4,-4 -f,0 -y,s -b,e -h,6 j,-d 11,-10 p,-a -7,-4 a,-4 1,-d -e,3 1,-9 -6,-3 -9,4 -m,k 2,-6 d,-d s,-h 5,-a -c,-6 -k,f -3,8 -7,0 -v,a -o,1 5,-3 k,-3 8,-4 p,-6 4,-c c,-9 2,-6 9,-1 g,6 o,-4 o,-1w n,-15 -s,19 -8,u -6,9 -4,-j c,-k 5,-g -6,7 -r,a 0,-d -c,4 4,-7 -f,1 -a,-a -8,-1 -c,5 -5,g 0,-r 11,-1 f,4 e,-2 -1,-s 8,3 2,i d,6 4,-1 5,-b 2,-7 -4,-c -w,-r -7,-3 -w,5 -4,b -5,2 -3,0 -3,-8 -a,-2 -u,a 7,-7 11,-d 9,-6 -a,-c -2,-8 -f,-8 -8,2 -l,e a,-d 7,-5 g,-3 s,5 a,-5 -8,-a -8,-6 -j,-3 -2,-4 -14,0 -g,-b -7,2 -5,b 0,-e 3,-6 -11,-p -b,-d -7,-l 1,d -3,a -2,-i -4,-8 -14,1 -h,-5 -q,-f -u,-v -6,-h -4,7 1,9 -5,-8 5,-e -4,-4 -f,-a -h,-4 -3,-9 -i,-c -d,2 4,-8 -5,-6 -8,-5 -l,-4 -d,-8 -l,3 -7,-2 b,-3 6,-6 -1,-7 -a,-6 -3,0 -4,b -6,-6 -9,b 0,-9 b,-e -7,-8 -9,-3 -7,-h -j,-6 4,-9 -d,-9 3,-9 -7,-3 -2,-4 8,-1 -b,-g -9,-2 9,-9 -8,-9 -7,3 -8,-14 6,-g l,-2d z,-22 12,-1k -5,-6 -2,-g 2,-9 b,-s -4,3 -b,p 0,y -2,0 -6,-i -4,c 4,c -8,5 0,a -7,3 9,-12 1g,-39 b,-d 7,-r 1,-o -9,-22 -3,5 -e,-q -7,-t -b,-a -8,0 -i,-7 -c,2 -f,-5 -a,1 -6,9 3,8 4,1 d,-a 3,4 -4,5 -d,6 -c,l -b,f -3,a -k,6 -f,9 -9,h -6,s -9,6 d,k -9,-6 -5,-8 -7,0 -4,f 1,j 6,7 -h,-2 0,-a -b,3 -f,j -i,y -a,a 8,2 l,p 2,9 -4,4 -7,-2 -6,8 -6,2 -4,-2 8,-9 -1,-9 -5,-6 -6,1 -2,-2 -a,e i,1s 1,14 -c,g -1g,14 -15,1c -y,h -r,-4 -7,-8 2,-5 -2,-2 -h,-1 -p,-d -9,1 -e,-6 -t,-4 -6,1 -3,8 0,7 7,-a 2,2 1,4 -5,8 -w,o 5,0 2,3 -5,4 6,a -e,-5 -1,-7 -4,0 -13,g -r,7 l,3 b,-3 -4,6 -9,3 -j,1 -n,-a -1g,-6 8,6 d,3 3,7 -4,7 -7,-7 -5,4 -5,0 -1,-9 -a,-b -k,-5 -2,2 6,5 -1,3 -7,-2 -a,-b -12,-3 l,6 -7,c -7,4 1,b -9,d -c,-w -1k,-2 -l,7 -x,-9 -9,2 -c,-d -f,-5 -11,a -9,8 -i,3 -a,-a -8,-e d,-8 a,-3 i,3 b,7 8,-1 7,5 7,-3 1,-2 -g,-b 8,-8 b,-3 4,2 3,8 6,6 a,-1 5,-n -i,-5 -6,-5 3,-2 -c,-3 -4,-5 4,-8 h,-c x,-8 6,-9 a,-5 0,-6 -9,-4 -5,-8 -8,6 -e,-a 3,9 -9,c -8,6 -a,5 -h,3 -3,9 -6,4 -s,8 2,-6 9,-5 0,-9 -5,-g -b,-8 -9,g -8,4 -l,-3 -9,-c -7,-2 -1i,g 1,3 4,1 9,-1 -9,e -1,a -8,-5 -i,5 -g,j -f,0 -7,9 -d,-4 -b,-a 7,-8 -2,-3 -i,-3 -15,4 -1e,i -1h,-1 -d,-5 -5,9 7,4 4,a -7,3 -a,-h 5,-c -l,-2 -1b,-j -j,-a 1,4 m,d -7,2 -i,-2 5,b -1,9 -9,0 -6,-7 -d,2 3,-h a,-g -p,-k -1,-9 -c,-c -1m,-w -12,-f m,e -10,3 0,-3 -8,-4 -d,d -6,-1 b,-m b,-3 -e,-9 -c,-3 -9,8 -4,-k -3,-2 -5,-4 -4,6 -9,-6 -e,-2 2,-8 b,3 -4,-a -a,-b -8,-3 -d,2 -5,-3 e,-h -9,-p -6,-9 -8,-2 -p,f 8,-h l,-5 0,-c -8,-f 9,-s 3,-k n,-16 6,-1 1,-3 -2,-s -z,-22 -g,-1q -7,-1r -2,-19 1,-11 -b,-w a,-1f i,-u r,-p -a,-t -2,j 5,b -8,4 -d,f -g,r b,-17 4,-6 8,-6 2,-8 u,-1o 2,-8 20,-2d h,-1h h,-e 5,-9 8,-6 8,-f d,-9 -f,4 1,-3 a,-7 j,-6 5,0 -e,8 2,1 e,-6 12,-2 h,-d l,-5 15,-z 4i,z 6,9 r,6 1a,5 a,-8 0,-4 -6,-4 3,-3 1b,1 h,8 -1,a -9,9 3,9 -b,-7 -2,0 3,6 1c,q m,k 5,12 k,m 0,1p 3,f b,u h,b 10,g 2m,d d,4 h,9 b,3 m,0 c,5 2g,-h 6,3 2,3 -2,4 -b,-2 -9,2 q,7 9,-3 d,-d 9,-4 0,-j 5,-8 -9,-r -k,-p -g,-c -k,-s -5,-d 3,-o -2,-4 -5,1 -8,-5 -a,-e 0,-5 5,-4 l,3 -1,-8 -4,-6 -i,-9 0,-9 4,-1 7,7 4,0 1,-3 -9,-o -6,-p -8,-e -c,-13 -l,p 5,l -2,b -4,-1 -d,-b 0,-8 -7,-c -4,-59 -1m,-22 aw,a 51,-2s -1z,-a9 4z,-6l 2u,-c 5f,21 3k,-1b 2w,-36 -d,1s 3k,2g j,38 1p,1e 18,-y q,1j 2b,-2 4r,35 1a,-12 -2a,-1c 10,-2j -1f,-2c 1d,-25 1l,1u -16,3h 4m,1f -1c,16 t,t 11,-1y 3f,-w q,-1v 59,e 34,-1k 3w,17 -1l,e 6q,a -2v,-l h,-1b 5f,-1y -1a,-24 -11,0 w,-j 35,l 3s,-2g x,-15 -j,-2m p,1a 18,-6 23,-1p 5,-1t l,1a 2z,-t 7,q 43,-5 k,-1j v,16 2n,-z 2i,-30 h,t i,-1m 17,3 1e,-5g 24,-1b 6,-1e -3u,-3g -1y,-3l -1w,-i 1z,-4 2x,1t 1e,-2z 30,s -w,-2l 17,22 2e,18 n,22 2d,9 7a,-32 -b,-1f 12,-b -y,-2b 1d,21 4,-y 29,17 5a,-1i 47,6 7r,-5p 4j,-m v,-18 17,-4s -g,-34 -93,-cb -1p,5 -v,-dn -1d,-1j -d,-3o -3a,-4n -4,-24 -2w,-2n -34,m -44,-x -9w,-6k -1h,5 x,-n -z,-1v -5,-6f -90,-9u 42,4o -20,14 2,-1z -1x,-1r -1w,-4w -48,-49 -5m,-o -4k,17 -1p,24 o,3h -w,-53 3r,-2y -l,-1i 1u,-1d -1,-1l -41,-44 -85,-1j -3f,j t,-1l -y,-48 -3f,-r -41,z 8,-3l 16,-w 2m,e -6,-1h -3k,e 1t,-u -2l,-1o -13,-40 -3m,-p -1u,-27 2a,-2o 2l,-f 8,-15 -19,-q 15,-b -4m,-2t -18,-2v -2z,-2 1k,-g -2m,-2f u,-1g -14,-3 2u,-26 -28,f -40,-1e -v,-2z -1y,-2 -20,19 1q,-d 1r,1r -3v,-1p -19,h r,1h 3e,f -3c,7 -1r,-1g -u,m 1l,v -2c,-g -13,1l 47,h b,-18 j,1r -1s,w 1h,-10 -2k,-o -1v,10 p,15 -37,1n 19,w 27,-1m n,t -10,-i -1t,1s 1v,k -x,13 1a,-1 -b,1n -17,-12 3,28 x,c -1b,2 -a,1a 3b,-f -x,1d -1f,-v -17,r 1h,b -z,g w,p -f,13 -3w,9 26,1i -e,s 2j,b k,11 -6,-1u -11,-g 1u,15 -c,-24 c,31 28,3 -1c,z 21,1f -1n,16 1e,5b 10,-d -15,1c 1e,15 -3c,-u -18,1w 21,5a -17,58 18,h 2s,5r 25,6s -q,5n 3i,ey -e,5k 1e,4w -6,4o -l,3x -30,2v -ch,7m -19,25 f,1d -3w,5s -35,7f -3f,55 -3b,2b u,v -14,3n 4b,4u -b,1f -19,-1s -1s,18 3,3b 1q,1a j,3x 3b,16 v,37 26,10 21,3b -18,u f,6k -2x,45 s,x 12,-q -y,11 -3q,1f -2u,-28 19,-1z -2b,-s -m,1w -l,-r -1a,1f -37,-7 -15,1o -w,-j -d,1v -48,33 i,-1u -1j,u -b,3b -5d,51 x,5 -f,14 -2u,-h -7z,29 -8b,6d 11,-q -2i,14 -4h,-25 -j9,7g -5o,4l -j,14 15,k -p,n u,1w -1m,36 -6a,6s -2q,15 f,p -17,-a 3,2i -6o,5e -2y,47 -v,3c -1z,12 -39,y u,-4u 8i,-9l 2j,-6l 3g,-2e -1m,-1n -10,20 -4r,3f -v,3t -79,49 2k,-6 2,23 -4i,3p -50,9u -2w,20 -5y,1k 2,1e -57,6u 5,q 12,-w -o,1h 27,5 -44,-7 -1y,2k -1u,42 t,31 -1b,3r 1j,9h 25,-7 -2d,d n,1w -u,-1 -1l,3z 5d,-o -10,-26 1p,1k -5,-1r -19,-f 14,0 13,2f -u,23 -1u,13 w,p -2z,d 11,f -u,1d -q,-12 -1k,h -10,1a k,19 -k,-10 -2v,-1 -10,9 1i,b -1o,-2 -1,12 -3b,9 t,1a 21,9 -38,-3 15,1x 21,-u -1c,14 i,12 -31,-2x -q,11 v,23 -34,1q 3g,-p -22,r e,v -2v,-1p -25,1b 1z,1f -29,j 2f,2w -1d,-14 3,2b -1g,-36 -1f,15 u,g -s,25 -31,-1g 1l,1s -5c,2o -i,1b 1h,-7 -15,q x,5 -2b,j f,19 -26,-e -1y,2w r,-39 -29,f -p,1t -8,-s -25,p 2m,-1l -1j,-l -8s,3l q,16 m,-y u,n -18,h -2r,-u -2r,15 -7m,-a -23,w l,x -3d,-j -1v,p s,12 -4g,-m e,x -29,-13 u,-f -12,-j 1w,-1 -1b,-1d -2p,c -6i,-2k 1y,1m -29,1 1d,2m 6c,g -2p,t 16,w -9f,-3b 10,-u -48,-2d 22,-13 -dt,-6g -7,-10 -7i,-1x -y,n -52,-26 4k,2z 3x,-b -1,1f 7w,3c -f,1i 16,e -x,n 1z,1z -3u,-1f -v,n 16,d -21,-1 -e,-1l -3x,1t -4y,-15 1e,1b -y,4 f,18 -1n,1x 1b,14 -21,-15 b,-s -3q,-i -41,21 1k,z 2z,-u v,h -1d,9 w,5 -48,3 o,i -1y,-1 -1o,1j 3x,2d z,20 34,-h 6k,1p -6,1n -1e,i 1o,11 -52,-16 -9j,k -27,1m 25,d -5d,11 a3,2l 2a,-2 -13,-z x,-e 7e,b -3o,24 25,-1d 3s,-4 -4j,s e,w -51,8 -1n,1f -7f,23 1m,1h 6i,f 5j,3l 4w,q q,-v 1b,o -1x,c 14,f 4x,7 40,1j 2h,-t -13,-s 28,q 7z,-p -h,-k 1h,-k o8,-x m4,-40 -1t,17 46,1l 1h,-h -u,-q cw,2e -8r,-2d -21,-16 s,-9 3r,1w 2a,-m 2d,1f 3j,3 39,1f -v,v 6v,-3e 2o,28 18,-1a -m,-x 6b,1a jo,-2p 2v,-19 -39,-r -u,-n u,-8 e2,h 5s,-21 -1f,-h 3g,-1x -1d,1k 1n,-8 -28,2m 65,25 -6z,-18 -1a,f 15,v 5z,v 4n,-2e 61,-w 9g,-1 1f,8 -m,q 3a,-19 o,o -2q,6 -1a,18 2a,h 3w,-m -t,-r 23,l -14,-22 2n,-1e -2s,3 1r,-16 -p,w 26,w -13,1c j,s 5l,1o -14,12 -23,-k z,1f 2a,6 -7a,1a -1d,1e 1t,10 -1b,-1 -h,19 2p,l -v,n 1v,x 2h,-d;-689,42j -s,1 -2r,p -4,4 e,c 1l,5 j,-1 11,-t 6,-9 -2,-8;-5oi,58a -2n,5 -g,m z,4 2k,-a -g,-l;-60c,4wb 9,-4 9,0 g,-e 1,-6 -d,-6 -s,-6 -w,d -s,i 3,3 s,4 z,-2;-6bs,4uw 4,-3 0,-a -7,-a -9,-8 -19,-p -19,-j -10,3 -w,-8 -3,a -h,e 0,8 g,9 10,x 9,2 x,-5 p,7 p,0 n,4 n,-2;-64y,4td 7,-3 i,-d 2,-6 -5,-g -13,-16 -a,-2 -k,b -p,c -2,n 4,a v,o 13,2;-82g,5ya -2r,l -1g,11 1c,2 2v,-1o;-7d9,603 63,-5 -p,-r -6s,1 -k,m 1y,9;-7mf,666 -9,-q -3a,i 3j,8;-6xj,5yn -3o,c v,r 2t,-13;-77u,5sf -3,-10 -2p,-3 -55,10 47,1r 3q,-1o;-8h2,62h 17,-v -5x,-6 -4j,d 99,o;-94p,5ty -2y,4 2t,y 2g,c -2b,-1e;-84h,5mk -4m,1n 40,q 2o,-n -22,-1q;-7ps,5pf 7v,-d -1a,-w 10,-b -37,-19 5h,-13 -z,-n j,-1d -4r,2 c,-15 -2u,-5 -9p,3v 1f,u 2l,-10 36,j -15,t 20,1 -4q,s 2s,-4 -18,y 2o,g;-6jw,51a 16,k 6t,-2a 11,-17 -l,-j 4j,-m -1x,-w -a,-2 -d,2 -6o,1m -2x,-23 -x,-b -s,-6 -f,-2 -b,2 -7,d -k,17 -3y,-3 2m,1b 18,4p 1l,-3 w,-1i;-5u7,59s 1n,-f -c,-1z -4m,-m -19,19 i,q 42,11;-64y,5ol 6h,-f 34,-1q -9h,-c -3s,2j 3o,-2;-7je,5wf h,-10 -10,-z 1j,-y -1i,0 m,-r -x,-a -68,-4 -1c,14 48,t -9g,-j 1t,11 2p,-8 -39,1c z,h 5c,-1h -o,k 1l,3 -3l,11 8p,-5;-7zb,64c 2d,-18 2g,k 5t,-1e -o,-e 1x,-1m -5y,y -9y,k 47,y -49,7 f,m -2a,3 d,o 5l,2;-739,69d 8f,-2o 3b,k -p,-r 2m,-l -w,-v 6a,-u -76,-1o -16,w -l,-x r,-d -24,4 -8,-13 -3e,16 1j,-18 -34,-2 -9w,2a 7z,14 -ak,-8 -1k,o 3i,l -42,-7 -2j,1b 6z,6 -5x,c 2c,5 -1o,i m,h 5k,-g -4e,s 66,q -2h,o 6d,-l;-79x,5xn 2y,-e -u,-w 66,n 5m,-12 -5w,-8 6x,-25 89,-5 5m,16 a1,-j 29,-11 -2f,-n 2q,-b -2n,-2 9,-w -7s,5 -1a,r -1,-v -2i,-8 -js,f -2c,1o l,1n -2j,1e -62,-9 -4h,1c 2v,x 4c,-g;-7f9,625 3l,-e -15,-h o,-n -5a,-i -1v,s 20,6 -33,i -s,18 5w,-o;-8iu,60y 2c,-3 -3g,-o 1u,-u -5i,-j -2r,j -5,11 7o,k;-8wz,5yw -26,-m 1g,-k -18,-4 h,-p -3x,-12 -1h,i o,x -16,-2 -27,-1p -1n,i 4,-z -8b,-3 -11,i 1c,q 99,2j 9u,6;-8ct,5va 3u,-12 12,11 2k,-c -p,-22 -32,-p -57,d -bn,-1v -3l,v 8y,1j -7a,-j o,z -1i,1 -43,-x -5w,h 6u,15 -5m,-3 61,p -4m,3 57,o -28,r i1,-2l -26,16 18,i -2g,t 44,16 1i,-24;-76t,5q0 7t,-t -4w,-34 -5t,1 1w,-q -1f,-1b -37,0 -19,4k 6v,1d;-7io,5dg 5z,-2b -3n,-z -6f,1b -1t,c 48,15 -k,w 28,-e;-8u4,5ln 4x,14 44,-s -14,-15 42,10 -19,z 1t,-3 3h,-17 2n,-2k 1f,r -2m,3h 4w,5 2z,-15 2v,-3d -d,-1g 9n,-2n 6,-17 -3i,g -3b,-h 14,-o 3g,-p -32,-10 -65,a -4c,1g -7t,-24 -a6,-j -1k,1y -7u,o -1w,1q fg,q -5x,12 -an,-6 -1w,14 89,1a -7c,-a -t,8 1d,j -3h,a 26,1e -g,r 50,1h 6b,r p,-11 -1b,-11;-98m,5pv 67,c 5q,-27 -9r,-24 -3e,-1b -18,-1y -6v,-16 -2k,1n -53,u 5o,4z -2i,1m 8w,j 4w,-17;-4bz,3lw -9,1 6,4 4,-1 -1,-4;-64i,40b -e,0 -d,6 v,9 7,-1 -b,-e;-62z,4by -8,-1 0,4 f,p 9,2 1,-c -5,-b -c,-7;-63a,4cb -e,-k -9,-j -6,0 -4,4 d,m 0,4 -4,3 -r,-v -g,-2 -f,-7 r,v -8,0 -x,-p -9,2 -1,4 15,v b,g 1,c 1,2 2,-3 -4,-k -8,-c a,2 c,h 7,m f,-8 4,-7 c,-3 2,-8 3,-2 -3,-5;-65v,4dp -2,-1 -5,2 0,5 4,4 7,-3 -4,-7;-65g,4fs -5,-1 -4,-7 -3,4 2,6 5,6 4,0 1,-8;-666,4c5 -b,0 3,8 p,9 d,2 a,7 -5,-8 -6,-6 -t,-c;-671,4lm -4,1 3,4 9,5 4,-1 -1,-3 -b,-6;-662,442 0,-2 -7,0 -6,4 2,4 8,-1 3,-5;-66e,4m1 -b,-1 d,b e,-2 -g,-8;-64w,4de -6,-2 3,9 -3,5 3,2 7,-9 -4,-5;-7kz,5p7 -1y,c 3j,c -1l,-o;-5pk,4ty -p,0 -p,5 -d,4 6,2 1j,-7 2,-4;-625,4op -e,-1 6,5 l,4 g,1 -4,-4 -p,-5;-5x0,4w3 -o,2 -18,i 1w,-k;-502,4ts v,-1 9,-6 -6,-7 -7,-3 -t,2 -c,5 c,3 -1,5 3,2;-59j,4nc -e,1 3,b k,k 5,3 b,-2 g,-c -2,-6 -h,-9 -m,-6;-5fe,4tr -k,0 -n,5 -7,5 -1,6 -e,8 -f,3 -8,5 9,1 1a,-7 n,-8 h,-f -7,-3;-503,4qh -5,-1 -7,5 -18,f -4,9 u,4 y,-3 c,-7 -3,-c -d,-a;-64n,5dv -3r,-b 3r,b;-50n,4rw 7,-1 b,-9 -5,-5 -r,7 -6,6 0,4 6,4 a,-1 4,-5;-76g,4rs -4,0 -c,8 c,1 9,-4 -5,-5;-7vz,5v6 -4w,-9 -10,p 3h,d 2f,-t;-80y,5wq 2r,-f -3g,-a -w,s 1l,-3;-7uh,5zu -26,h 2b,2 1s,-f -1x,-4;-818,5sg -25,b 29,r 18,-q -1c,-c;-4a2,3z6 -c,-f -19,-6 -1,-7 4,-6 g,1 4,-4 0,-e -7,-c -n,-f -4,-b -v,-r -3,-b -m,-l -5,-9 0,-9 -a,-c 4,-5 -1,-a w,q d,6 c,g 7,3 6,-6 -4,-c n,8 g,-6 r,2 -8,-9 -1a,-j -a,-8 g,6 b,-1 -2,-9 -k,-d r,6 e,-7 u,5 3,-c 7,4 0,a 5,0 3,-a -6,-e -8,-a -1,-9 a,4 1,8 6,4 g,6 0,-4 4,1 q,c m,e 3,0 2,-k d,9 10,2 y,-c 5,-6 0,-c -j,-a -8,-c -w,-d v,2 -b,-7 -1,-3 r,-3 -1,-2 -8,-d -w,-e v,6 6,5 9,1 a,-3 e,8 j,2 i,8 2,-9 -2,-5 -9,-c -k,-4 -7,-7 -l,-8 5,-4 2,-6 -3,-2 -u,-7 n,0 -6,-a -g,-d a,-e g,1 w,y 10,f 4,-2 1,-4 -d,-b -f,-p -2,-8 0,-e 5,-6 p,h 9,f 7,-2 6,-k -2,-8 -o,-11 2,-5 0,-8 -7,-f -f,-g -a,0 -b,6 -l,-9 -6,1 -3,4 4,s -3,5 3,c -2,2 -15,-v -6,-2 -6,2 -5,4 3,9 u,1b -5,7 -9,p -k,a -u,-1a -7,-3 9,i -i,-e -l,-3 -n,-l -5,-c -i,-e -l,0 -q,-4 -g,6 0,4 3,5 8,5 z,9 d,a h,j w,c 9,9 -h,-4 -d,4 -t,0 -7,-g -e,-4 -s,7 -r,-3 q,9 1,n -g,-6 -a,3 -a,-c -4,-1 -1f,-9 -1y,6 -j,0 -r,4 -14,1 -1,5 -r,-a -1f,-6 -a,3 -a,e -4,f 9,b v,g 10,p r,b -13,2 -19,-2 0,4 x,j -7,-a 7,-4 d,-1 l,14 9,8 m,-2 e,-7 6,0 -b,9 5,a 7,5 -l,3 -3,4 1,9 a,b 9,4 h,-7 6,2 -b,b -3,a 1e,29 a,a f,1 -8,3 -4,5 p,g 5,8 -4,7 m,c 7,f 7,5 1t,o d,-1 3,-5 i,-4 3,4 -4,5 3,2 f,2 7,-4 -1,-2;-4aa,3ww -9,0 3,6 d,2 -7,-8;-47j,3tr -o,-9 -7,8 0,2 7,-1 6,-3 h,7 2,-1 -1,-3;-49s,405 -6,1 7,8 8,2 -2,-7 -7,-4;-469,3u6 b,-8 -t,-7 -2,7 3,6 6,-3 6,6 5,-1;-4cb,3m4 -8,-5 -4,3 6,a -5,h 9,-2 1,-4 -3,-8 5,-9 -1,-2;-46n,3ns -a,-3 a,g a,8 -a,-l;-4pf,4bo 1,-3 -l,4 3,7 7,2 d,-4 1,-2 -4,-4;-4ri,4fv 8,-3 2,-a -g,0 -i,8 -3,6 g,2 b,-3;-5c4,4k0 -6,-7 -d,-1 3,7 -1,9 e,3 3,-b;-4yx,4np -3,-7 -u,8 -7,3 -2,9 i,1 o,-e;5ld,-ki -6,-5 -2,a -6,7 8,-4 2,-a 2,3 -2,f 4,-4 0,-c;1t4,5gq -3j,-q 3j,q;1hh,5en y,-a -29,-13 -1j,a 2u,13;17s,5ag -20,-s -26,-2 37,10 1c,1u -d,-20;-3gn,6c0 -6o,1m 6j,-i 5,-14;-1cx,65r -3v,b 3v,-b;-1e0,5th 1p,-11 -3k,-4 -j,w 2e,9;-2b7,6g4 bj,-u -hb,-s j7,i 9j,-1c -ms,-1r fk,-z 87,11 b,-1b -59,-2a 9p,2e 62,-o 8x,15 7t,-z -et,-2h 2a,-e -1j,-i -a6,-o 38,-2b -5y,-1g -1o,-2n 68,1 -2p,-r 5m,-j a,-y -bv,-m 6z,-1c 1n,-1a -1,-1m -7j,-6 3g,-5 d,-17 2f,y 1y,-17 -3s,-15 -3m,a 1,x -12,-r j,-v 4w,-e -e,-10 -54,-m -8t,1m 21,-y -6w,-7 21,-j -2u,-b 9j,r 5t,-1d -p,-28 -4y,12 -1k,1i -5n,-w 55,i g,-w -1b,-n 8s,-1p -1g,-10 21,a n,-2n -2e,-7 -6,14 -p,-16 -1s,1 -3f,25 -6t,15 3j,-19 -7e,-j x,-t -2s,-q 6t,2 -24,-1b 55,10 90,-w -bn,-3r -ci,-1q -3r,12 h,-19 -6v,-4c -3g,1 o,-u -5x,-1j -o,c 20,1n -2f,9 14,-d -25,-p w,-u -5h,-f 1g,-r -40,-q 2j,-1j -3w,-i 2o,-h 7,-14 -2c,-1v -27,f 1i,-o -r,-n -2v,-2 27,-f 4,-1z -1c,-e o,-a -1x,-32 -2i,5 26,-o -g,-14 -5q,r 1s,19 -3n,-4 i,1p -5z,-1e -m,9 3,5 18,e -12,0 -o,1 1,d -5,3 -6,5 -b,3 -w,3 -d,o -o,7 7,4 3,6 -c,6 -7,e y,f l,4 -t,3 -8,-1 -f,-9 -r,-1 -4,2 -1,d c,8 -14,9 -11,f 6,b 1,a -5,4 n,i s,f -u,-7 -p,-f -5,-1 -b,c -v,f -12,z -10,1l 3l,k -41,-1 2v,1c 1v,-n -b,p -2c,1e o,-14 -3c,-1m -1q,33 41,19 -42,-w -1t,d -j,1a 60,2b -6f,-22 c,1f 2v,n -45,q 3d,1p 5q,-m -4u,v -3v,-t 1n,1u 4p,-9 p,u -61,-c 25,15 4m,-3 -u,6 g,13 27,4 -26,4 27,28 -5h,5 -6b,1s ap,-u -31,1p 23,-1 -5j,i 3f,1e -4m,-a t,n -1e,1j -s,-4 19,-1b -1c,-13 -4j,9 23,2b -22,-k t,h -v,a 2e,16 -2l,e 12,w -29,n q,k -13,11 -2s,-1 2p,15 -6f,2a w,g -r,i -d9,1u -dz,-q -38,v 3t,p -8h,16 d9,l 8,t -a7,-2 -1m,h 18,c -6v,p -9,v in,21 4z,2p -7e,-2 -10,e l,j 6w,1n 44,-b 4,w 4b,-8 o,1q 25,h al,-1k -7c,1t d3,y 2g,-j b,-1f 1g,m 2,19 9o,-14 -3w,1a 2i,9 er,-1x 14,1x -3f,s bn,0 -dc,v g5,r 65,-x l,g -29,l 2v,d ll,6;-5lu,1jo 4,-2 -2,-3 -q,4 -6,3 b,3 j,-5;-cph,-6hr 1p,k -ac,g -hw,2s 154,-23 gs,2n 13,e -4r,1f 24,o -8j,12 or,16 -6u,1j 6y,1d -mb,34 52,1c -9w,j -1t,t t,1q 9g,3 e5,-1v 4d,y -1y,i s,h 81,-12 -7,22 -av,12 3q,r 80,-v -2m,v 13,l a6,14 42,-q -z,k 49,y 8g,5 3l,1b 12e,-6 hk,q 1o,1n 33,-j -o,-s 16,-8 -26,-1h 6p,j -b,1g 1r,8 2n,-z -35,-1w mw,c 5s,-w 6w,n -5b,w z,z -35,3 -4b,2c av,4 -b6,x -1a,1a q,a xv,-1o 5y,1s 1m,-b -m,-18 7a,4 a2,-1v 2f,c d,1d 2c,-g -a,1b 4m,-1l 5d,5 -k,-12 mv,21 37,r 2c,23 -58,7e 4u,r -16,u 1z,3m -2f,2 6,17 2r,-i -1,1o 5k,21 -e,l 2b,m -p,p v,p 1y,-b 64,2z 9n,2c 1j,-14 -3y,-d -27,-1b q,-t -39,9 -5w,-2c w,-u -1h,-z 4n,-1 -15,-15 -4l,a 5,-1b -34,17 -x,-11 x,-m -2m,6 -d,-1e -1w,-7 -e,-23 29,0 -1q,-l 19,-7 -g,-l 67,i -2a,-r 4z,-3x -16,-o 2g,-d -1a,-15 2s,-y -2s,-16 2k,-g -3e,-k 4a,-5 -1,-10 -1k,-h 3p,-17 -5p,-c 3e,-1k -2x,-w 28,-9 -28,-h 2y,5 -n,-o -3f,4 13,-y -1g,-h -29,r -22,-x 1x,-e -2x,-e 2k,-g -j1,-3e -je,4 40,-25 80,-t -5e,-1d -it,x bj,-1n -18,-v -6q,-7 -9p,2c 1j,-16 -10,-l 7i,-2h cz,b j,-o -1h,-r -8m,-a 91,-a 3p,-24 c7,n np,-2t -9m,-9 44,-e -5a,-4 x,-11 dl,0 -5c,-p 48,-1a -l,-15 5b,-6 fe,3i lg,p l,-l -1b,-t 21,-4 5w,m 68,2p 7e,16 4c,-i lc,2g gk,m -hq,10 -1y,1c -9v,1 -5o,y 6,u 5u,2w ea,2y tk,2m -19,j 3n,2e 4x,-3 32,1b -4l,3 s,f -1e,x dq,2u 1d,1t -3q,11 48,-g 27,16 -n,j 4i,-21 2m,c -4,1z 52,d y,-f -1h,-1b e1,6 1h,-18 6t,1z k3,2a 74,-1n 3t,20 e1,-1d 2h,x 14,-1z 4m,8 1s,1m 3j,-1j 2w,14 22,-1c 4u,-d h0,2u 11,12 -z,23 2a,k 21,-3 -12,-14 26,1 25,-1n 6r,-5 32,-18 3o,3t h7,3a g,z 52,-20 2c,24 -23,j 5s,-f -m,23 9a,1m 99,-1p -2e,-g y,-n -1w,-y 10,-6 43,p 4i,-1b sn,-s 16,-1y -19,-s a,-1d -20,-e h,-1e -51,-14 5i,-g -7n,-7i 2a,-h 32,26 7y,2i 1d,2a 4b,2n 6f,0 a6,4t b5,1g 3a,1c l3,1p ka,-e 96,26 iv,-2w 41,2b 63,s 71,-2p -4g,-1v h4,1b -2y,-14 iq,2s 4n,-1w 40,-5 4g,2h 7y,d 2o,-14 2n,z na,-23 2h,-q -1s,-20 5k,o 33,-23 ap,1 z,-1a 4z,-4 2b,1i 4h,-1y bu,-1e 6p,-48 3,1z c9,-x 9t,-2p r,l 17,-19 -2b,-o 2,-1d -4i,m 3w,-z -28,-1b -76,q 3i,-19 -5i,-1c -2k,1b -3,-1r 1r,-1h -5l,i -2r,-2e -46,-9 5b,-1g -12,-u 12,-v -11,-1e 5h,-2k -18,-y 40,i 4r,-1l -ch,-t -2p,10 s,-1d -30,-2 -2h,-1i 11,-a -19,-h 1u,-f -5k,-y 5s,-a j,-s -1l,-6 1a,-c -p,-17 8p,-26 -6g,-11 9n,e aq,-20 -2m,-g 18,-d vz,-2j;5m6,v4 1,6 -1,-6;5mz,mz -3,-1 4,6 -1,-5;5ny,8z -4,2 2,4 4,-2 -2,-4;5o7,bl -4,0 3,6 3,1 -2,-7;-6ov,1n0 0,-4 -4,8 4,-4;47b,1vw -4,-2 -a,5 7,4 7,-7;-6b6,1w6 -3,2 4,2 3,0 0,-3 -4,-1",Ac={count:52e3,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAABAAQgBICAAJISEgJACEgJCAEBBCQkJYAggJIQEgJIUshJAVEBJCUkhICgkJASkkpAUEkIAREBACUkBICAkAISckZIQEgYABMFQCBkjMARgoIQNk6oAMgJkBMBBCBsDQABgAAQdgYAAcgLEAMnBGjsyIADgQYwdiYIgcmZkDMGAGjszIETgQc0dm5owMiZnz////////////c0dnxsxMiZknMWtkps2sk5gXM89m1s1sm8tncSsvvsW9t/iXF9+mtbSWt9bS3l5aS0traS1traW9tbSWt9bSWlpay0traS0vraW1tLSWttbSWlpaS0tpaS1traWltLSWltbSUtpaS0tpay0traWltLWW1tLSWlpaS0tpa20t5d/O2157O/9vZ+3uvZ3/v/J2/t/O2195O/9/Z+2+vZ2/v/JW3t/K2n97K39/5e28vZW9v/ZW/t7O2317K39/7a28vZW1+/dW3v7K2/l7K3v37ay8vZWz+/dW3u7aWfl7KyN37628nZWT8/dW1s7LW/l7K2P37628nZWT8ndWxs7bWvk7KyPn76ycnJWVcndWZs7PSHk7Kyvl7qSMnJOT8ndWZs7dSTk5Iy/l7qTMnJuTcndSXs7MSZk7I6fl7qTsnJnTcnNGVs7MSZk5Iyfl5qT8nJnTMnNGXs7dSdk5I6fn5oT8nJmTMnNGTs7NCfk5N6fn5oy8nJmTsnNGTs/MCfk5d6dn5oScnJkTsnPmTs/MCfk5Mydm54ScnpkT83NuTs/MCfk9Mydm58zcnJkT8nNuTs/NCbk9Nyfm58ycnJsTcntuTs/Pibk5Nyfn59ycnpuTcntuTs/Pqbk5Nyfn9tycnptTcntuTs/Nubk9Nyfk9tycnp9Tc3NuTs7tuTk9N6fl5tycnp9Tc3tuTs7tuTk9N6fm5tycnJtTc3JuTs3NuTk9N6fm5NycnptTc3puTs/JuTk5N6fm9Nycmptzc3JOTs3puTk9J6fm5NycnpNTc3JOTs3NuTk1J6fm9JycnpNTc3pOTs3NOTk1J+fm9Nycmptzc3pOTs3NuTk1J+fm9JycmttzcmpOTs3tuTk1N+fm9Jycmttzc3pOTs3puTk1N+fm1Jycmttzc2pOzs3pOTk1J+fm1Jycmttzc2pOzs2pOTk1J+Nm1JycmtNxcmpOzs2oOTk1I+Pm1Jycm1NzcmpOxs2ouTk9o+Pm1JyMm1Fzc2pGxs2pOTkxp+bk1JyMm1NzcmpGz8mpOTk3p+bm1IyMm9FzcmJGzc2pORk3o+bk1IyYk9FzcmZGzcmJGRkno+fk1Iyam9NzckZGzcmJGREno+f01IyakxMzOkZGzOmpGRUnI+fUzIyak1MzKkZGzumpGRUnI+bUjIyekxMzKkZGzqm5GTUno2ZUjIyY0xMzKk5GzKk5OTUnJ2ZUjIyYU1Nzak5GzKk5OTEnJ2ZUjIyYU3NyKk5Ozak4OTGnJ+ZUnJyYU3NyYk5OzKk4OTGjZuTEnJyaUXNickZNyKkYOTGnZuTEnJyaUzFyYkZNyIk4OTGnZsT0jJiYUzFiYkZNyIk9OSWn5sTkjJqQUzFiYk7NiIk5OSGnYsTEjJoQEzFyYk7NiMkZNSGnYsTEnJoQEzNyYk7FiIkZNSEnYsTEnJoSk3NyQk7FiIkZNSUnYsSEnJqREzN6Qk7EiIkZNSUm5+SUnJqREzNiQk7EiIkZNSEnZ+SUjJgRUzNqQk7OiCk5MSOmZuSEjJwRUzNiQkbPyCkZMSOmZsSEjJ4RUzJiQkzNyAkZOSOmZtSEjJ6RUzJyRkzNiAkZPSOmZuSEiJqRUzJyRkzNiQk5NSOmZPSEmJoREzJqRkzN6AkRNSOnZNSMmJoREzJqRkzJqAkxNSMmZPSMmJrREzJqRkzJ6AkxNSMmZNSMmJJREzJqRkzJqAkxNaMnZNSMmJJRE2JqRkzJqAkxJaMnZNSMmJJRE2JqRk/JqAkxJaMm5NSMmJJRE2JKRk/JqDkxJaMmxNSMmpJRE2JKRk3JqTkxJaMmxJSMnpJRU2JKRk3IqSk1JacmxJScmpJRc2JKRk2IKTk1JacmxJScmpJTU2pKTk2IKTk1JaemxJScmhJTUmpKTk2IKTk1JafmxJScmhJTcmpKTk2JKTklJaem1JSckhJTcmpKTk2JKTkFJaeklJSckhJTckpKTs0pKTkFJabklJSckhJTcgpKTs0pKTklJabklJScklJTcgpKTEkpKTklJabklJScmlJScgpKTEkpKTklpaTkFJSYmlNSckpKTMkpKRk1paTkFJSYklJSckpKSckpKTE1p6TkFJSYklJSMkpKSckpKDE1p6TkFJSaklJSMmpKSckpKDElp6TkFJSSklNSYipKSckpKDUlpaRkFJSSklNSYkpOSckpKCUlpaREFJSSklNQakpOSckpKCUlp6REVJSSklNQakpKSYkoKCUlp6TUFJySglNQSgpKSYkoKSUFp6TUFJySAlNQSgpOSYkoKCUFp6CUFJSSElFSSgpOSakpKCUFpqCUFJSSklFSSgpOSakpOCUFpqSUFJSSUlFQSgpMSSkpKCUlo6SUFJySUlNQSgpMSSkpKCWloqSUFJiSUlJwSgpMTSkpKCWFgqSUFJiSUlJQSgpETSkpICWlpqSUFJiaUlJASkpFTSkpMCWlpKCUFBiSUlJASkoFTSkpMCWlpICUFJqSUlJASkpNBSkpMDWlpICUlAqSUlJgSkpJAakpNCSkpICUlAoSUlJgSkpJBakpNCSkpMCUFJoKUlNgSEhJASkpFCSkpMCUlJIKUlNoSEhJASkpFASkpMCQkJIKUlMoSEhJgSkpFRSkpsCQkJICUlIoCEhJhSEhJQWkptCQlJICUlIoCEhNlSEhJQWkpFAQlJIKQ0IqCEhNgSEpJQWkpFAQkJoKQ0JKCkhNoSEoJQWEpFAQkJoKQ0JKKkhJpSAgNRWEpFQQkJrCQ0BqCghJoSAgNQWEhNQUkJJCQ0BqCghJoSAgNQWFgNQUEJJCQ0BqCghJqSAgJYWHgNQUEJJCQUhqCggBqSkgJIWGgNQUEJJSQUBqCgsBqSkgJIWCgNQUEIJSUUBICgkBqSkgBIWCgNQUFIJSU0BICgkBqSkgBKWCgJAUEgJSQ0BoCgEBqSkgBKWAgNAUEgJSU0AoCgEBoSksBKWEgNAUEgJSU0AISgEBoSkkBKSEgFAUEgJCU1gISgkBoSgkBKSmgFAUEgJCU1gISgkBoSgkBKSmgBCUAgJCUVgISAkBoSgkBISioBCUEgJCUVgISEkBoSgkBISikBCQEgJCUUgYSEEBISgFBISikBCQAgJCUUgICEFhISglBISisBCQggJCUEgICEEhISAFBISikBAQAgJCUEoICEVhISAFFISmkBAQAkJCUAoICEVhISAFBYSgkBAQAkJCQAooCEUhISAEBISgFBAQikJCQAoKCEEhISAEBISAFFAQisJCQAgoCEEhISAkhISAFBAQikpCQEgoCAEtoCAEhYSAlFAUgkpCQUgICAEpoSAUhYSAkFAQAkJCQQgoCQEpqSAUlYSAkFAQAlJCQSgoCQEhoSAElISCkFAUAlJCQCgqCQEhoSAElISCEFAQCkJSQSgoCQUhoSAUpISCEFQSAlJCQQgoCQUhoCAEhKSCEFAWCkJCQSgICQUhoCgUhKSCUFASCkJCQQhoCQUhoCwEpISCUFASCkJAUQgICQUhoCQUhISCUFASCkJAUShISQUhoCQUhICCEFASCkJAWShICQUhoCQUhICiEBASCkJASSgIAQUhoCQUhICiUJCSCkJASSgIAQUhoCQUhICCUJCSCkJASSgKAUUhoCQVBICSUBACCkJASSgIAQWhICQVBYCSUBQCCkJASSgIAAWhoAQVBICSUBQACkJBSSgIAAWpqAQVhICSUBQACkJBASoIACWpqAAUhICCUBAACkJRASoIACWpqAAUhIICUBAAClJRASgIAQWhIAAUhKICVBAAClJRASgIAAWhIAAUhKICVBAAClJBASgIBAWoIAAUhKICUBAACkJBACgIRAWoIAAUpIICUBAICkBBACgIRQWoIAAUpIICUBCIClBBACgIRQWgIAAVoIIAUBCKClBBAChIBQWgIBAVgIIAUBSKClBBACpABQWgIBAVgIIAUBCKCkBBICpABQGgKBQVoIIAUAAKCkBBICpABQGgIBQVoIJAVIAKCkBBKCpABQGoABUVgIJAVIAKAkBRKCoABYGoABQVgIJAVICKAlABKCoABYGoABUUgIJQVIAKAlEBKCgABYGoABUEgAJQVAAKAlEBKAgABaGoABUEoAJQVAAKAlEBKigARaCoABUEokJUUAAKAlEBKigABaCoABQEoiJQVAAKQFEBKipEBaCgABQEoiJUUAAKQFERKihERaigABQEoiJUVAgKwEEBKChERaCoABSBogJUUIgKQEERKgpERaioABSAogJUUIgKQFEBKABFBaigEBSAgiJQUIgKQFEQKABFBaigEBWAgiJUQIiKUFEBKAAFRaigEBWBoiJQQIgKUEEhKCIFRaiAEBSBgiJQRIqKUEEhKABFRaCIEBSBomJQQAqKUAEhKABFRaCAEBShgmJQQAqKQAEhKAAFxaCAFBShgmJQQAqKQAEhKABFxaCAFBShAmJQAAqKQAEhKEAFxaCAFBSBAkJQAAqKQQEhKEAFxKCAFBWBAkJQAIqKQQEpKEIFhKCAFBSBAmJQAAqIQQEpKAIFhKCIFBSDAnJQAAqIQQEpKAIFhKAAFBSDAlJQhAqIQQEpKAIFhKAAFBCDAlJQhAqIQQEpKAYFpKAAFBCDAlJQhAoIQQEoKEYFpKAIFRCDAlJQhAoIQQEoIEYFpKAIFRCCAlBQjApIQREoIAYFpKAIFBCCAnBQiApIQREoIAYFpKAIFBCCAlBAiApIQREoIAQFoKgAFJCCIlBAjApIQREoIEQFoIAQFJCiAlBADApAQREoIAQFoIgQFJCCInBACApAQSEoIAUFoIAQFJCCAlBACApAESEoIAUF4IAYFICCAlBACgpAASEoIAUFoIAYFICiQlBACgpAASEoAAUFoIAYFIACQlBACgpAASEoAAUFoIAUFIACQlAACgrAASEoAAWFoIAUFIACQlAACgpAASEoAAWEoAAUFIACQlAACgpAASkoAAWEoAAUFIECQlAACgpAESgoAAeEoAAUFIACQlAACghBESgoAAWEoAAUFIACUlAACghBESgoAgWEoAAUEIAiUFAACghBESgoAEWkoAAUEIKiUFAECghBASgoAEWgoAAUEIIiUFAEikhBASggAEWhoAAUEIICUFAAikBBASggBEWhoAgUkYICUFAAikJBASggBAWgoAgUgYICUEQIikJBESggBAWgoAAUgYICUEQIikBBESgiBQWgqAAUhYICUEQICkBBESgCBQWgiAAchYIiUEQKCkBRESgKBQWgiBAUgYIiUEQKCkARASgKBUWgiBAUgIIiUBQKCkARASgCBUWgqBQUgCICUBQKCkARASgCRUWgKBQUgCID0BQKikBRCSgCRUSgKBQUgCICUASKikBRKSgCRQSgKBQUgSICUASKiEBRKCgARQSgCBQVgaISUASKjEBRKCgCRQSgCBQRgaIQUASKCEBRKCgCRSWgCBQRgaJQUASKCEARKCICRSGgCBQRgaJQUASKCEARKCICRSGgCBQRgCJQRASKCkARKCICRaGgCBQRgCJQRASKQkARKCICRaGICBQRgCJQRASKQkARKCICRaCICBQFgCJQRASKQhERKCIARaCICBSFgCJQRASKQBERKCoARaCICBSFIiJQRASKQBERKApARaCICBSFIiJQRISKQBERKApBRaCICBSBIiJQFICKQBEROApFRKCICBWBIiJQFICKQBERKAJFRKAoCBWBIiJQFIKKQBERKgJFRKAoABWBIiJQBIqIQFEQKgJFRKAoABWBIiJUBIqIQFEQKgJFRKAoFBWBIiJUBIqIQFEQKgJFQKAIFBGBoiBUBIqIQFEAKgJFQKgIFBGBoiBUBIqAQBEoIgJFQKgIFBGBoiBUBIqAUBEoIgJFQagIFAGBolBUBIqAUBEoIgJFQagIFAGBIlBEBIqAUBEoAgJFQagIFAGhIlBEBIqCUBEoAgJFoIgIFAGhIlAEBIqAEBEoAgJFoIgIFAGhIlAEBIqAEREoAkJFoAgIFAEhIlAEBIpAEREoAkJFoAgIFAEhIlAEhIpAERAoAkJFoAgIFAEjIlAEhIpAERAoAkJEoAgIFIEiIlAEhIpAERAoAkZEoAgIFYEiIFAEhIpAERAoAkZEoAgIFYEiIFAEhIhAERAoAkVAoAgIFYEiIFAEjIhAERAqAkVAoAgIEYEiIFAEjIhAERAqAkVAoAgYEYEiIFAEioBAERAiAkVAoAgYEYEiIFQEioBAERAiAkVAoAgQAYEiIEQEioBAETAiAkVAoAgUAYEiIEQEioBAETACAkVAiAgUAYEiYAQEioBAESACAkVAiAgUAYEiYAQEioBQESgCAkVAiAgUAYEiQAQEioAQESgCAkXACAgUAYEiQAQEioAQESgCAkXACAgUAQEiUAQECoARECgCAkWACAgUACEiUAQECoARECgAAkSACAgUACEgUAAECgARECgAQkSgCAgUACMgUAAEiAARECgAQkSgAAgUACIgUAAEiAARECgAQkCgAAgQACIgUACEiEABECAARECgAAgQAAIgQACEgEABECAABECAAAgRAQIgQACIgAABECAABECAAAgBAAIgAAAIgAABEAAABECAABgAAAIgAAAIhAABEAAABECAABAAAAIgAAAIgAABEAACBECAABAAAQIgAAAIgAABIAAABEAAABAAAQIgAAAIgAABIAAABEAAABAAAQJAAAAIgAABIAACBEAAABAAAQJAAAAIgAAAIAACBMAAABAAAQJAAAAIgAAAIBACBIAAABAIAQBAAAQIAAAAIBACBIAAABAAAQBAIAAIAAEAIBAAAIAAABAAAABAIAAAAAEAIAACAIBAAAAAAgBAIAAAAAEAIAAAAIBAAAAAAgBAAAAAAAEAAAAAAIBAAAAAAgBAAAAAAAEAAAAEAIAAAAAAAgAAAAAAAIEAAAAEAIAAAAAAAgAAAAgAAAEAAAAEAAAACAAAAgEAAAgAAAAQAAAEAgAAAAAAAgAAAAgAAAAQAAAEAAAAAAAAAgAAAAgEAAAQAAAEAAAAEAAAAiAAAAgAAAAgAAAEAAAAEAgAACAAAAgAAAAgAAAEAAAAEAAAAAAAAAgAAAAgEAAAAAAAEAAAAAAgAAgAAAAgAAAAAAAAEAAAAEAgAAAAAAAgAAAAgEAAEAAAAEAAAAAAAAAgAAAAgEAAAAAAAEAAAAAAgAAgAAAAgEAAAAAAAEAAAAAAgQAAAAAAgAAAAAAAAUAAAAAAgQAAAAAAgAAAAAACAAAAAAAAAQAAAAAAgAAAAAACAAAAAAAAAQAAAAACgAAAAAACAAAAAAAAAQAAAAQAgAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAAAAEAAAACAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAAAAAAACAAAAAAAAAQAAAAAAAAAAAAASAAAAAAAAAQAAAAQAAAAAAAASAAAAAAAAAQAAAAQAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAACAAAAAAAAAAAAAAQAAAAAAAACAAAACAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAQgAAAAAAACAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAABAAAAAAAAAIEABAAgBAQAAAIAEgICAEgICAEABQAkJAQAgIKQEhIKREhJSAEhJSAkJKSAkJKQElJKREhJSQEhJSAkpKSEkIKSElp6RklJSQkhJSQkpKSMkIKSElp6TklJbQ0lBSUkpLSckpLS2lp7T0lpaW0lFaWktPaek5La2l47T0lpbW0nNaWkvDaektPa2l9/S0npbS0nt6Ws/P6Wk9PaWn9/S8np7S83t+Ss9v+Xk9P+fn9/ycn9/z83p+z8/r+T0/v+fn/byen9fz+3pe3+/7+X0/7+f3/bye3//7e35ez8/7/T8/r/fn/Lyen9fze35+z+/7+T2//+f3/f7e3//7+37/7////f+//wAIAAABAAAAAAAAAAAAAAA="},nu=[{lat:11,lon:77,size:28,gap:.24,count:117,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAA/AEAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAAAAAAD+AQAAAAAAAAAAAAAAAMA/AAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAgH8AAAAAAAAAAAAAAAAA8A8AAAAAAAAAAAAAAMAD/AAAAAAAAAAAAAAAAPyADwAAAAAAAAAAAAAAgB/wAQAAAAAAAAAAAAAA+AMeAAAAAAAAAAAAAACA/4sDAAAAAAAAAAAAAADwfzAAAAAAAAAAAAAAAAD+DwMAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAPx/AAAAAAAAAAAAAAAAgP9/AAAAAAAAAAAAAAAA8P8PAAAAAAAAAAAAAAAA//8BAAAAAAAAAAAAAADg/z8AAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAMD/fwAAAAAAAAAAAAAAAPz/HwAAAAAAAAAAAAAAwP//AwAAAAAAAAAAAAAA+P//AAAAAAAAAAAAAACA//8fAAAAAAAAAAAAAADw//8DAAAAAAAAAAAAAAD+//8AAAAAAAAAAAAAAOD//x8AAAAAAAAAAAAAAPz//wMAAAAAAAAAAAAAgP//PwAAAAAAAAAAAAAA+P//BwAAAAAAAAAAAAAA////AAAAAAAAAAAAAADg//8fAAAAAAAAAAAAAAD+//8DAAAAAAAAAAAAAOD//38AAAAAAAAAAAAAAPz//w8AAAAAAAAAAAAAgP///wEAAAAAAAAAAAAA+P//fwAAAAAAAAAAAACA////fwAAAAAAAAAAAADw////DwAAAAAAAAAAAAD+////HwAAAAAAAAAAAOD/////BwAAAAAAAAAAAPz/////AAAAAAAAAAAAgP////8/AAAAAAAAAAAA8P////8PAAAAAAAAAAAA/v////8HAAAAAAAAAADg//////8BAAAAAAAAAAD8/////38AAAAAAAAAAID//////z8AAAAAAAAAAPD//////w8AAAAAAAAAAP7//////wEAAAAAAAAA4P//////fwAAAAAAAAAA+P//////HwAAAAAAAACA////////DwAAAAAAAADw////////BgAAAAAAAAD+////////AQAAAAAAAMD/////////AAAAAAAAAPD///////8/AAAAAACAAf7///////8HAAAAAAD44f////////8AAAAAAIB//P///////x8AAAAAAPif/////////wcAAAAAgP/7/////////7cAAAAA/H/+//////////cCAACA/8///////////98BAADA/////////////18AAADA/////////////wcAAMD7////////////fwEAAP7/////////////LwAA4P//////////////BAAA/v//////////////AADw//////////////8fAAD///////////////8DAPD//////////////38AAP7//////////////w8A8P///////////////wE="},{lat:41,lon:-75,size:30,gap:.25,count:120,bits:"AAAAAPwACAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAgP8AAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAAAAwH8AAAAAAAAAAAAAAAAAoH8AAAAAAAAAAAAAAAAA4D8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAADAAA8B8AAAAAAAAAAAAAAwAA+A8AAAAAAAAAAAAAAwAY/A8AAAAAAAAAAAAABQB8/gcAAAAAAAAAAAAAhgD+/wcAAAAAAAAAAAAA/+7//wcAAAAAAAAAAAAA/////wMAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////x8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA//////8BAAAAAAAAAAAA//////8DAAAAAAAAAAAA//////8HAAAAAAAAAAAA//////8PAAAAAAAAAAAA//////8fAAAAAAAAAAAA////////AQAAAAAAAAAA////////AQAAAAAAAAAA////////BwAAAAAAAAAA////////PwAAAAAAAAAA////////HwAAAAAAAAAA////////PwAAAAAAAAAA////////7wEAAAAAAAAA/////////wYAAAAAAAAA////////PwAAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA////////PwAAAAAAAAAA////////PwAAAAAAAAAA////////fwIAAAAAAAAA////////fwIAAAAAAAAA////////fwYAAAAAAAAA////////Xw4AAAAAAAAA////////9w8AAAAAAAAA////////Pw8AAAAAAAAA////////vwcAAAAAAAAA////////fzcAAAAAAAAA/////////34AAAAAAAAA//////////8AAAAAAAAA//////////8AAAAAAAAA//////////8BAAAAAAAA/////////38AAAAAAAAA//////////8eAAAAAAAA///////////DAAAAAAAA//////////8fAAAAAAAA////////////DwAAAAAA////////////fwEAAAAA////////////PwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////PwAAAAAA////////////fwAAAAAA/////////////wAADgAA/////////////w8APwAA/////////////w8AfwAA/////////////38BfgIA//////////////8P/B8A//////////////8P8P8A/////////3//////Af4P/////////3/+////7/8X////////////////vx/J/////////////////2HY///////////f////P3y4////////////////PwVw////////////////nwBg////////////3///HwFA////////////v///DwAB////////////f/7/HwAC//////////////3/GwAA//////////////n/QAAA//////////////L/PwAA/////////////4f/fwAA/////////////w/+fwAA/////////////z/wfwAA//////////////8ABPAB//////////////8HAHwA//////////////8PAA8A//////////////8fAAAA////////////////AAj////////////////////////////////////////////////////////////////////8/////////////////3/M/////////////////z/g/////////////////w/k/////////////////wGA/////////////////wPA/////////////////yHg////////////////fx7g/////////////////wDg/////////////////wDw/////////////////wDw/////////////////wDw////////////////fwD4////////////////fwD8/////////////////wD4////////////////fwDA////////////////BwAA/v////////9///8DAAAA+P///////////38AAAAA8P////////9/"}]});function Fa(i,t,e,n=1){iu.subVectors(e,t);let s=iu.length();i.position.addVectors(t,e).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Yf,iu.divideScalar(s||1)),i.scale.set(n,s,n)}function Wf(i,t,e,n,s){let r=t.clone().sub(i),a=Oa(r.length(),.05,(e+n)*.998);r.normalize(),t.copy(i).addScaledVector(r,a);let o=(e*e-n*n+a*a)/(2*a),l=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,o).addScaledVector(l,Math.sqrt(Math.max(0,e*e-o*o)))}function H_(i,t,e){let n=i[i.length-1][0];e%=n;let s=0;for(;s<i.length-2&&i[s+1][0]<=e;)s++;let r=su(Oa((e-i[s][0])/(i[s+1][0]-i[s][0]),0,1)),a={};for(let o in t){let l=i[s][1][o]||t[o],c=i[s+1][1][o]||t[o];a[o]=l.map((h,d)=>h+(c[d]-h)*r)}return a}function $_(i){let t=new Ue,e=new Ue;t.add(e);let n=new Ue,s=new Ue;e.add(n,s);let r=$e(i.top),a=$e(i.low);Yt(n,xc(.165,.115),r,[0,.33,0],[1,.26,.68]),Yt(n,Pe,r,[0,.45,0],[.168,.07,.112]),Yt(n,xc(.115,.16),i.kind==="dance"?a:r,[0,.1,0],[1,.22,.74]),Yt(n,Pe,a,[0,0,0],[.165,.11,.125]),Yt(n,Xn,Bi,[0,.54,0],[.05,.12,.05]),Yt(s,Pe,Bi,[0,0,0],[.158,.178,.158]);let o=new Vn(1,24,16,0,Math.PI*2,0,1.75),l=Yt(s,o,_c,[0,.018,-.018],[.172,.182,.17]);l.rotation.x=-.62;for(let E of[-1,1]){Yt(s,Pe,yi,[E*.058,.005,.14],[.03,.022,.014]),Yt(s,Pe,Kf,[E*.058,.005,.15],[.016,.02,.01]);let P=Yt(s,Xn,_c,[E*.06,.05,.146],[.006,.052,.006]);P.rotation.z=Math.PI/2-E*.16,Yt(s,Pe,Bi,[E*.158,-.01,0],[.02,.036,.024])}Yt(s,Pe,Bi,[0,-.03,.158],[.016,.02,.016]);let c=Yt(s,new Ze(.034,.008,8,16,2.4),Na,[0,-.062,.143]);c.rotation.z=-Math.PI/2-1.2;let h=[];if(i.kind==="dance"||i.kind==="squash"){let E=i.kind==="dance"?11:5;for(let P=0;P<E;P++)h.push(Yt(e,Pe,P%3===2&&i.kind==="dance"?Ps:_c,[0,0,0],i.kind==="dance"?.05-P*.002:.062-P*.008))}else Yt(s,Pe,_c,[0,-.12,-.085],[.165,.2,.095]);if(i.kind==="dance"){for(let U=-4;U<=4;U++)Yt(s,Pe,Ps,[Math.sin(U*.29)*.17,.092+Math.cos(U*.29)*.03,Math.cos(U*.29)*.135],.015);Yt(s,Pe,Ps,[0,.082,.156],[.018,.026,.01]),Yt(s,Pe,Na,[0,.045,.16],[.011,.014,.007]);for(let U=0;U<13;U++){let N=U/12*Math.PI;Yt(s,Pe,U%4===3?$e("#ff8a2a"):yi,[Math.cos(N)*.16,.06+Math.sin(N)*.13,-.09],.028)}for(let U of[-1,1])Yt(s,Pe,Ps,[U*.166,-.06,.015],[.022,.034,.022]);for(let[U,N]of[[.075,.475],[.1,.44]]){let G=Yt(n,new Ze(U,.012,8,24),Ps,[0,N,.028]);G.rotation.x=1.15}let E=Yt(n,new Ze(.135,.02,8,28),Ps,[0,.185,0],[1,.76,1]);E.rotation.x=Math.PI/2,Yt(n,new wn(.075,.33,.012),$e(i.fan),[.01,.335,.108]).rotation.set(-.12,0,.62)}if(i.kind==="mun"){let E=Yt(n,new _s(.06,.2,3),yi,[0,.38,.098],[1,1,.3]);E.rotation.x=Math.PI,Yt(n,new wn(.022,.15,.01),Na,[0,.385,.122])}i.kind==="squash"&&Yt(n,new Gn(.15,.255,.2,18,1,!0),$e(i.skirt,{side:mn}),[0,0,0],[1,1,.85]);let d=(E,P,U,N,G,V)=>{let W={up:Yt(e,xc(P,E),N),down:Yt(e,xc(U,P),G),joint:Yt(e,Pe,N,[0,0,0],P*1.02),start:Yt(e,Pe,N,[0,0,0],E*1.02)};return W.end=V,e.add(V),W},u=()=>{let E=new Ue;return Yt(E,Pe,Bi,[0,.03,0],[.036,.055,.024]),i.kind==="dance"&&Yt(E,Pe,Na,[0,.076,0],[.026,.026,.018]),E},f=()=>{let E=new Ue;return Yt(E,Pe,i.shoe?$e(i.shoe):Bi,[0,0,.055],[.052,.045,.115]),i.shoe||Yt(E,Pe,Na,[0,-.004,.13],[.04,.03,.045]),E},A=i.kind==="dance"?1.25:1,_=i.kind==="mun"||i.kind==="casual"?r:Bi,p=[0,1].map(()=>d(.056,.044,.034,r,_,u())),g=[0,1].map(()=>d(.088*A,.07*A,i.kind==="dance"?.075:.045,i.kind==="squash"?Bi:a,i.kind==="squash"?Bi:a,f())),S=i.kind==="dance"?[0,1,2,3].map(E=>Yt(e,Xn,Ps,[0,0,0],E<2?[.042,.05,.042]:[.075,.07,.075])):[],w=null,x=22;if(i.kind==="dance"){let E=new Ee,P=[],U=[],N=new $t(i.fan),G=new $t("#f0b53c");for(let V=0;V<=x;V++)for(let W of[N,N,G,G])P.push(W.r,W.g,W.b);for(let V=0;V<x;V++)for(let W=0;W<3;W++){let O=V*4+W;U.push(O,O+1,O+4,O+1,O+5,O+4)}E.setAttribute("position",new vn(new Float32Array((x+1)*12),3)),E.setAttribute("color",new he(P,3)),E.setIndex(U),w=new ze(E,$e("#ffffff",{vertexColors:!0,side:mn,flatShading:!0})),w.frustumCulled=!1,e.add(w)}let C=null;if(i.kind==="squash"){C=new Ue;let E=$e("#ff5fb4",{emissive:"#7a1550"});Yt(C,Xn,$e("#22262f"),[0,.04,0],[.018,.2,.018]),Yt(C,Xn,E,[0,.23,0],[.01,.2,.01]),Yt(C,new Ze(.115,.012,8,28),E,[0,.47,0],[.86,1.22,1]);for(let P=-3;P<=3;P++){let U=Math.sqrt(1-(P/4)**2);Yt(C,Xn,yi,[P*.026,.47,0],[.002,.27*U,.002]),Yt(C,Xn,yi,[0,.47+P*.036,0],[.002,.19*U,.002]).rotation.z=Math.PI/2}e.add(C)}let M=null;if(i.kind==="mun"){let E=document.createElement("canvas");E.width=512,E.height=192;let P=E.getContext("2d");P.fillStyle="#f7f5ee",P.fillRect(0,0,512,192),P.fillStyle="#1c5fa8",P.fillRect(0,0,512,22),P.fillRect(0,170,512,22),P.font="700 104px Arial, sans-serif",P.textAlign="center",P.textBaseline="middle",P.fillText("AMITHA",256,100);let U=new As(E);U.colorSpace=tn,M=new Ue,Yt(M,new wn(.5,.19,.015),[yi,yi,yi,yi,new Be({map:U,color:"#d8d8d8"}),yi],[0,.17,.02]),e.add(M)}let m=E=>jn(E[0],E[1],E[2]),b=jn(0,0,0);function L(E,P){e.rotation.y=E.turn[0];let U=m(E.hip);n.position.copy(U),n.rotation.set(E.lean[1]*2,0,-E.lean[0]*2),n.updateMatrix();let N=(V,W,O)=>jn(V,W,O).applyMatrix4(n.matrix);s.position.copy(N(0,.73,.015)),s.rotation.set(E.head[1],E.head[0],E.head[2]),s.updateMatrix();let G=[];if([["ha","ea","fa","ka",-1],["hb","eb","fb","kb",1]].forEach(([V,W,O,Z,X],it)=>{let _t=N(X*.178,.445,0),Pt=m(E[V]),Vt=Wf(_t,Pt,.27,.26,m(E[W])),et=p[it];Fa(et.up,_t,Vt),Fa(et.down,Vt,Pt),et.start.position.copy(_t),et.joint.position.copy(Vt),et.end.position.copy(Pt),et.end.quaternion.copy(et.down.quaternion);let Et=N(X*.085,-.02,0),zt=m(E[O]),nt=Wf(Et,zt,.42,.42,m(E[Z])),lt=g[it];Fa(lt.up,Et,nt),Fa(lt.down,nt,zt),lt.start.position.copy(Et),lt.joint.position.copy(nt),lt.end.position.copy(zt),lt.end.rotation.y=Math.atan2(E[Z][0],E[Z][2])*.8,G.push(nt),S.length&&(S[it].position.lerpVectors(Vt,Pt,.86),S[it].quaternion.copy(et.down.quaternion),S[it+2].position.lerpVectors(nt,zt,.86),S[it+2].quaternion.copy(lt.down.quaternion))}),w){let V=w.geometry.attributes.position,W=N(0,.04,.12),[O,Z]=G,X=jn((O.x+Z.x)/2,Math.min(O.y,Z.y)-.24,Math.max(O.z,Z.z)+.06);for(let it=0;it<=x;it++){let _t=it/x;b.copy(O).multiplyScalar((1-_t)**2).addScaledVector(X,2*_t*(1-_t)).addScaledVector(Z,_t*_t);let Pt=(it%2?.03:-.012)+.05;[0,.8,.82,1].forEach((Vt,et)=>V.setXYZ(it*4+et,W.x+(b.x-W.x)*Vt,W.y+(b.y-W.y)*Vt,W.z+(b.z-W.z)*Vt+Pt*Vt))}V.needsUpdate=!0,w.geometry.computeVertexNormals()}h.forEach((V,W)=>{let O=W/h.length,Z=jn(0,i.kind==="dance"?-.04:.06,-.18).applyMatrix4(s.matrix),X=i.kind==="dance"?.72:.26;V.position.set(Z.x+Math.sin(P*4-O*2)*.05*O-E.head[0]*.1*O,Z.y-X*O,Z.z-Math.sin(O*3)*.04)}),C&&(C.position.copy(p[1].end.position),C.quaternion.setFromUnitVectors(Yf,m(E.racket).normalize())),M&&(M.position.copy(p[1].end.position),M.rotation.y=-E.turn[0])}return{g:t,pose:L,mouth:c}}function ep(i,t){let e=new Ue;e.visible=!1,i.add(e),e.add(new ys("#dfe6ff","#3a2a4a",1.7));let n=new Qi("#fff0d8",2.1);n.position.set(-2,4,5);let s=new Qi("#5fb4ff",2.2);s.position.set(3,3,-4),e.add(n,n.target,s,s.target);let r=[{look:{kind:"dance",top:"#0f8f6b",low:"#c2185b",fan:"#e0326e"},moves:Sr,light:"#ffbf47"},{look:{kind:"squash",top:"#19a7c4",low:"#a8683f",skirt:"#b9b6b0",shoe:"#b9b6b0"},moves:Y_,light:"#5dffa8"},{look:{kind:"mun",top:"#24407c",low:"#1b2645",shoe:"#14161f"},moves:K_,light:"#5fe7ff"},{look:{kind:"casual",top:"#f2a93b",low:"#34517f",shoe:"#b9b6b0"},moves:Z_,light:"#ff5fb4"}].map(j=>{let Mt=$_(j.look),ct=new Ue;ct.add(Mt.g),Yt(ct,new Gn(.62,.68,.07,48),$e("#141b38"),[0,-.035,0]);let kt=Yt(ct,new Ze(.63,.014,8,64),En(j.light),[0,.002,0]);return kt.rotation.x=Math.PI/2,e.add(ct),{...Mt,moves:j.moves,light:j.light,box:ct,want:0,pop:0,x:0,goX:0,size:1,goSize:1,t:0,solo:0,goSolo:0}}),[a,o,l,c]=r,h=new Ue;for(let j=0;j<28;j++){let Mt=j/28*Math.PI*2;Yt(h,Pe,En("#ffb03a",.95),[Math.cos(Mt)*.98,Math.sin(Mt)*.98,0],[.022,.05,.022]).rotation.z=Mt-Math.PI/2}h.position.set(0,.95,-.35),a.box.add(h);let d=new Ue,u=Yt(d,new nn(1.5,1.6),En("#5dffa8",.025),[-1.3,.8,.1]);u.rotation.y=.95,u.material.side=mn;for(let[j,Mt]of[[.42,"#ff5f6e"],[.95,"#ff5f6e"],[1.6,"#5dffa8"],[0,"#5dffa8"]]){let ct=Yt(u,Xn,En(Mt,.85),[0,j-.8,0],[.007,1.5,.007]);ct.rotation.z=Math.PI/2}o.box.add(d);let f=Yt(d,Pe,En("#ffe45c"),[0,0,0],.04),A=Array.from({length:7},(j,Mt)=>Yt(d,Pe,En("#ffe45c",.4-Mt*.05),[0,0,0],.034-Mt*.004)),_=Yt(u,new ji(.8,1,32),En("#ffe45c",0),[0,0,.01],.1),p=jn(.42,.8,.66),g=jn(-1.25,1.12,.12),S=jn(-.35,.04,.6),w=(j,Mt)=>{let ct=((j-.7)%Ba+Ba)%Ba,[kt,Wt,at,At]=ct<.32?[p,g,ct/.32,.06]:ct<.85?[g,S,(ct-.32)/.53,.24]:[S,p,(ct-.85)/(Ba-.85),.42];return Mt.lerpVectors(kt,Wt,at),Mt.y+=Math.sin(at*Math.PI)*At,ct},x=new Ue;Yt(x,new wn(.72,.86,.3),$e("#6b4226"),[0,.43,.42]),Yt(x,new wn(.82,.05,.4),$e("#8a5a36"),[0,.88,.42]);let C=Yt(x,new Ze(.15,.01,8,40),En("#8fd0ff"),[0,.5,.575]);Yt(C,new Ze(.075,.006,8,32),En("#8fd0ff"),[0,0,0],[.9,2,1]),Yt(C,Xn,En("#8fd0ff"),[0,0,0],[.006,.3,.006]),Yt(C,Xn,En("#8fd0ff"),[0,0,0],[.006,.3,.006]).rotation.z=Math.PI/2,Yt(x,Xn,Kf,[-.12,.98,.5],[.008,.2,.008]),Yt(x,Pe,$e("#2b2f3a"),[-.12,1.09,.5],.03);let M=[0,1,2].map(()=>Yt(x,new Ze(1,.03,6,28,1.3),En("#5fe7ff",0),[.1,1.55,.2]));l.box.add(x);let m=new Ue,L=[[-.62,0,.62],[-.78,-.26,.26,.78],[0]].map((j,Mt)=>j.map(ct=>jn(ct,1.98+Mt*.3,0))),E=L.map((j,Mt)=>j.map((ct,kt)=>Yt(m,Pe,En(Mt?Mt===2?"#ff5fb4":"#a88bff":r[kt].light),ct.toArray(),.001))),P=[];for(let j=0;j<2;j++)for(let Mt of L[j])for(let ct of L[j+1]){let kt=Yt(m,Xn,En("#8fa8ff",0));Fa(kt,Mt,ct,.005),P.push({l:kt,a:Mt,b:ct,j,dot:Yt(m,Pe,En("#ffffff",0),[0,0,0],.016),off:Math.random()})}e.add(m);let U=null,N=0,G=0,V=0,W=0,O=0,Z=[0,0,0];function X(j,Mt=0){r.forEach((ct,kt)=>{let Wt=j.indexOf(kt);ct.want=Wt<0?0:1,!(Wt<0)&&(ct.goX=(Wt-(j.length-1)/2)*Mt,ct.pop===0&&(ct.x=ct.goX,ct.t=0))}),U.width=j.length>1?(j.length-1)*Mt+2:j[0]===1?3:2.1}let it=j=>r.forEach((Mt,ct)=>Mt.goSolo=j===void 0?0:ct===j?1:-1),_t=(j,Mt)=>[[0,()=>(X([0]),j("Bharatanatyam","17 years"))],[8.6,()=>(X([1]),j("Squash"))],[14.9,()=>(X([2]),j("Model United Nations","Secretary General, VVMUN 2022"))],[20.7,()=>(j(""),X([0,1,2],1.5),Mt())]],Pt=(j,Mt)=>[[0,()=>(X([0,1,2],1.5),it(0),j("Dance taught me to see patterns."))],[3.6,()=>(it(1),j("Squash taught me to read the next move."))],[7.2,()=>(it(2),j("MUN taught me to ask better questions."))],[10.8,()=>(it(),X([3]),O=1,j("Then I found AI, where I need all three."))],[15.6,()=>(j(""),Mt())]];function Vt(j,Mt,ct){let kt=U?.id==="home"&&j==="story";U={id:j,i:0,width:2.1,spread:1},N=0,O=W=0,Z.fill(0),it(),e.visible=!0,kt||r.forEach(Wt=>Wt.pop=Wt.want=0),U.list=(j==="home"?_t:Pt)(Mt,ct),t&&(U.i=U.list.length,X(j==="home"?[0,1,2]:[3],1.5),r.forEach(Wt=>(Wt.pop=Wt.want,Wt.x=Wt.goX)),W=O=j==="home"?0:1,Z.fill(O),ct())}function et(){U&&(U.list=[],U.gone=!0,r.forEach(j=>j.want=0),O=0)}let Et=jn(0,0,0),zt=.0165,nt=0;function lt(j,Mt,ct,kt){if(!U)return;for(N+=j,t||(G+=j);U.list[U.i]&&N>=U.list[U.i][0];)U.list[U.i++][1]();if(U.gone&&r.every(dt=>dt.pop===0)){U=null,e.visible=!1;return}Et.subVectors(ct,Mt.position).multiplyScalar(.8);let Wt=Et.length();e.position.copy(Mt.position).add(Et),e.quaternion.copy(Mt.quaternion),e.rotateX(.17);let at=U.id==="home"?1.95:2.75,At=Math.min(kt.h/at,kt.w/U.width)*2*Wt*Math.tan(16*Math.PI/180);nt=nt&&e.visible&&!t?nt+(At-nt)*Math.min(1,j*4):At,e.scale.setScalar(nt);let xt=U.width>4;if(V+=((xt?1:0)-V)*Math.min(1,j*6),r.forEach((dt,vt)=>{if(dt.pop=Oa(dt.pop+(dt.want?j/.7:-j/.35),0,1),t&&(dt.pop=dt.want),dt.box.visible=dt.pop>.01,!dt.box.visible)return;dt.x+=(dt.goX-dt.x)*Math.min(1,j*5),dt.solo+=(dt.goSolo-dt.solo)*Math.min(1,j*5);let Zt=dt.want?k_(dt.pop):dt.pop*dt.pop;dt.box.position.set(dt.x,0,dt.solo*.12),dt.box.scale.setScalar(Math.max(.01,Zt*(1+dt.solo*.09))),dt.box.rotation.y=(1-su(dt.pop))*-3,t||(dt.t+=j*(dt.solo<-.5?.35:1));let ae=vt===0?0:vt===1?.5:vt===2?1:0;dt.pose(H_(dt.moves,za,t?ae:dt.t),G)}),h.scale.setScalar(1-.12*V),h.rotation.z=G*.35,h.children.forEach((dt,vt)=>dt.material.opacity=.55+.4*Math.sin(G*5+vt*1.7)),h.visible=!xt,d.visible=!xt&&!t,d.visible){let dt=w(o.t,f.position);A.forEach((Zt,ae)=>w(o.t-(ae+1)*zt,Zt.position));let vt=Oa((dt-.32)/.4,0,1);_.material.opacity=dt>.32?(1-vt)*.9:0,_.scale.setScalar(.06+vt*.24),_.position.set(0,.32,.01)}let Ut=l.t%4.7>2.4;if(l.mouth.scale.y=Ut?1+Math.abs(Math.sin(G*11))*.9:1,M.forEach((dt,vt)=>{let Zt=(G*.9+vt/3)%1;dt.scale.setScalar(.14+Zt*.36),dt.rotation.z=-.65,dt.position.set(.12,1.57,.2),dt.material.opacity=Ut&&!t?Math.sin(Zt*Math.PI)*.8:0}),W+=(O-W)*Math.min(1,j*2.2),m.visible=U.id==="story",!m.visible)return;let yt=U.i-1;for(let dt=0;dt<3;dt++){yt>=dt&&!U.gone&&(Z[dt]=Math.min(1,Z[dt]+j/2.2));let vt=su(Oa(Z[dt]*1.4-.4,0,1)),Zt=E[0][dt],ae=r[dt].goX||(dt-1)*1.5;Zt.position.set(je.lerp(ae,L[0][dt].x,vt)+Math.sin(vt*Math.PI*2)*.12,je.lerp(1.1,L[0][dt].y,vt),.35*(1-vt)),Zt.scale.setScalar(U.gone?.001:Math.max(.001,.055*Math.min(1,Z[dt]*4)))}E.slice(1).flat().forEach((dt,vt)=>dt.scale.setScalar(Math.max(.001,.05*W*(1+.15*Math.sin(G*4+vt)))));for(let{l:dt,a:vt,b:Zt,j:ae,dot:oe,off:F}of P){dt.material.opacity=W*.5;let pe=(G*.55+F+ae*.4)%1;oe.position.lerpVectors(vt,Zt,pe),oe.material.opacity=t?0:W*Math.sin(pe*Math.PI)}}return{play:Vt,stop:et,frame:lt,get on(){return!!U}}}var jn,Yf,Oa,su,k_,$e,Bi,_c,Ps,yi,Kf,Na,En,Pe,Xn,xc,Yt,iu,za,z_,Qf,ri,Zf,G_,$f,V_,W_,q_,qf,ru,X_,Sr,ka,j_,tp,J_,Ba,Y_,br,Xf,jf,Jf,K_,au,Q_,Z_,np=Ge(()=>{Mn();jn=(i,t,e)=>new I(i,t,e),Yf=jn(0,1,0),Oa=je.clamp,su=i=>i*i*(3-2*i),k_=i=>1+2.7*Math.pow(i-1,3)+1.7*Math.pow(i-1,2),$e=(i,t)=>new Nn({color:i,roughness:.62,metalness:0,...t}),Bi=$e("#a8683f"),_c=$e("#17100f",{roughness:.45}),Ps=$e("#f0b53c",{roughness:.3,metalness:.35,emissive:"#6b4200",emissiveIntensity:.5}),yi=$e("#c9c4ba"),Kf=new Be({color:"#120b0b"}),Na=$e("#c8203a"),En=(i,t=1)=>new Be({color:i,transparent:!0,opacity:t,depthWrite:!1}),Pe=new Vn(1,20,14),Xn=new Gn(1,1,1,14),xc=(i,t)=>new Gn(i,t,1,18),Yt=(i,t,e,n=[0,0,0],s=1)=>{let r=new ze(t,e);return r.position.set(...n),Array.isArray(s)?r.scale.set(...s):r.scale.setScalar(s),i.add(r),r},iu=jn(0,0,0);za={hip:[0,.86,0],lean:[0,0],head:[0,0,0],turn:[0],ha:[-.27,.86,.08],hb:[.27,.86,.08],ea:[-.4,0,-1],eb:[.4,0,-1],fa:[-.11,.05,0],fb:[.11,.05,0],ka:[-.1,0,1],kb:[.1,0,1],racket:[.3,1,.3]},z_={ha:"hb",hb:"ha",ea:"eb",eb:"ea",fa:"fb",fb:"fa",ka:"kb",kb:"ka"},Qf=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[z_[t]||t,t==="head"||t==="turn"?e.map((n,s)=>s===1?n:-n):e.map((n,s)=>s===0?-n:n)]));ri={...za,hip:[0,.64,0],ha:[-.66,1.08,.2],hb:[.66,1.08,.2],ea:[-.2,.7,-1],eb:[.2,.7,-1],fa:[-.15,.05,.02],fb:[.15,.05,.02],ka:[-1,0,.45],kb:[1,0,.45]},Zf={...ri,fa:[-.17,.27,.02],head:[-.25,0,.1]},G_=Qf(Zf),$f={...ri,hip:[-.1,.6,0],lean:[.05,0],fa:[-.2,.05,.02],fb:[.62,.05,.12],kb:[.6,.4,1],hb:[.72,.8,.22],ha:[-.08,1.04,.3],ea:[-1,.3,0],head:[.5,.12,-.1]},V_=Qf($f),W_={...ri,ha:[-.09,1.62,.06],hb:[.09,1.62,.06],ea:[-1,0,0],eb:[1,0,0],head:[0,-.1,0]},q_={...ri,ha:[-.06,1.02,.28],hb:[.06,1.02,.28],ea:[-1,.2,0],eb:[1,.2,0]},qf={...ri,ha:[-.46,1.36,.24],hb:[.46,1.36,.24]},ru={...ri,hip:[.02,.72,0],lean:[-.03,0],fa:[.02,.05,0],fb:[-.2,.62,.42],kb:[1,.7,.5],hb:[-.3,.98,.36],eb:[.6,.6,.5],ha:[-.5,1.36,.16],ea:[-.8,-.8,0],head:[-.15,0,.12]},X_=(i,t)=>{let e=0;return[...i,[i[0][0],1]].map(([n,s=1])=>{let r=[e,n];return e+=s*t,r})},Sr=X_([[ri],[Zf],[ri],[G_],[ri],[$f,1.4],[ri],[V_,1.4],[q_,.8],[qf,.7],[W_,1.3],[qf,.7],[ru,.01],[ru,1.2],[ri]],.42);{let i=Sr.findIndex(([,t])=>t===ru);for(let t=i;t<Sr.length;t++)Sr[t][0]+=.3;for(let t=i+1;t<Sr.length;t++)Sr[t][0]+=1.3}ka={...za,hip:[0,.74,0],lean:[0,.08],turn:[-.75],fa:[-.24,.05,.05],fb:[.24,.05,-.05],ka:[-.4,0,1],kb:[.4,0,1],ha:[-.28,1,.3],hb:[.3,1,.32],racket:[-.2,1,.4]},j_={...ka,turn:[-.15],hip:[.08,.72,0],hb:[.52,1.28,-.16],eb:[1,-.4,-.4],ha:[-.4,1.1,.25],racket:[.5,1,-.5],head:[-.3,0,0]},tp={...ka,turn:[-.85],hip:[-.08,.64,.12],lean:[-.04,.14],fa:[-.36,.05,.28],fb:[.28,.09,-.24],hb:[.32,.82,.46],ha:[-.48,1.1,-.08],racket:[.9,-.05,.6]},J_={...tp,turn:[-1.25],hb:[-.2,1.3,.38],eb:[.6,.5,.6],racket:[-.7,.8,.1]},Ba=1.7,Y_=[[0,ka],[.42,j_],[.7,tp],[.98,J_],[1.4,ka],[Ba,ka]],br={...za,lean:[0,.03],ha:[-.3,.98,.36],hb:[.3,.98,.36]},Xf={...br,hb:[.36,1.62,.14],eb:[1,-.5,.2],head:[.1,-.08,0]},jf={...br,ha:[-.5,1.22,.4],ea:[-.6,-1,0],head:[-.4,0,.05]},Jf={...br,ha:[-.22,1.24,.5],ea:[-.8,-1,0],head:[.35,.04,0]},K_=[[0,br],[.5,Xf],[1.7,Xf],[2.2,br],[2.6,jf],[3.2,Jf],[3.7,jf],[4.2,Jf],[4.7,br]],au={...za,head:[0,-.38,0],ha:[-.42,1.12,.26],hb:[.42,1.12,.26],ea:[-.6,-1,-.2],eb:[.6,-1,-.2]},Q_={...au,hip:[0,.85,0],head:[.12,-.42,.05],ha:[-.46,1.2,.24],hb:[.46,1.2,.24]},Z_=[[0,au],[1.4,Q_],[2.8,au]]});function ip(i,t){let e=new ms;e.background=new $t("#05070f");let n=new en(32,1,.1,300),s=(nt,lt,j,Mt)=>new He({side:nt,transparent:nt===Ve,depthWrite:nt!==Ve,blending:nt===Ve?Ms:es,uniforms:{c:{value:new $t(j)},base:{value:new $t("#070c1e")}},vertexShader:"varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:nt===Ve?`uniform vec3 c;varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),${lt});gl_FragColor=vec4(c*k*${Mt},k);}`:`uniform vec3 c;uniform vec3 base;varying vec3 n;varying vec3 v;void main(){float k=pow(1.-max(dot(n,v),0.),${lt});gl_FragColor=vec4(base+c*k*${Mt},1.);}`});e.add(new ze(new Vn(Rn*.998,96,64),s(pi,"3.0","#2f6bd8","0.85"))),e.add(new ze(new Vn(Rn*1.12,64,48),s(Ve,"3.2","#2f7de0","0.7")));let r=nt=>{let lt=atob(nt);return j=>lt.charCodeAt(j>>3)>>(j&7)&1},a=(nt,lt,j)=>{let Mt=new Xi({color:j,size:lt,sizeAttenuation:!1,transparent:!0,depthWrite:!1}),ct=new gs(new Ee().setFromPoints(nt),Mt);return Mt.userData.size=lt,e.add(ct),Mt},o=(nt,lt)=>nu.some(j=>Math.hypot((nt-j.lat)/j.size,(lt-j.lon)/j.size)<.5),l=[],c=[],h=r(Ac.bits);for(let nt=0;nt<Ac.count;nt++){if(!h(nt))continue;let lt=Math.asin(1-2*(nt+.5)/Ac.count)/ai,j=nt*Math.PI*(3-Math.sqrt(5))/ai%360;j>180&&(j-=360),(o(lt,j)?c:l).push(Ds(lt,j))}let d=[];for(let nt of nu){let lt=r(nt.bits);for(let j=0;j<nt.count;j++)for(let Mt=0;Mt<nt.count;Mt++){let ct=nt.lat-nt.size/2+j*nt.gap,kt=nt.lon-nt.size/2+Mt*nt.gap;lt(j*nt.count+Mt)&&o(ct,kt)&&d.push(Ds(ct,kt))}}let u=a(l,2,"#5f86d8"),f=a(c,2,"#5f86d8"),A=a(d,2,"#5f86d8"),_=[];for(let nt of Gf.split(";")){let lt=0,j=0,Mt=null;for(let ct of nt.split(" ")){let[kt,Wt]=ct.split(",");lt+=parseInt(kt,36),j+=parseInt(Wt,36);let at=Ds(j/100,lt/100,Rn*1.0005);Mt&&_.push(Mt,at),Mt=at}}e.add(new qi(new Ee().setFromPoints(_),new Pi({color:"#58d5f5",transparent:!0,opacity:.6})));let p=[];for(let nt=0;nt<700;nt++)p.push(new I().randomDirection().multiplyScalar(120+Math.random()*60));a(p,1.5,"#7d92dd").opacity=.7;let g=(nt,lt,j,Mt)=>{let ct=Ds(Ha[nt].lat,Ha[nt].lon,1),kt=Ds(Ha[lt].lat,Ha[lt].lon,1),Wt=ct.angleTo(kt),at=[];for(let xt=0;xt<=120;xt++){let Ut=xt/120,yt=ct.clone().multiplyScalar(Math.sin((1-Ut)*Wt)).addScaledVector(kt,Math.sin(Ut*Wt)).divideScalar(Math.sin(Wt));yt.multiplyScalar(Rn*(1.002+j*Math.sin(Ut*Math.PI))),at.push(yt.x,yt.y,yt.z)}let At=new gc(new yr().setPositions(at),new rs({color:Mt,linewidth:3}));return At.frustumCulled=!1,At.userData={drawn:0,want:0},e.add(At),At},S={psg:g("salem","psg",.004,"#ffbf47"),uni:g("psg","uni",.16,"#ff5fb4")},w=Object.entries(Ha).map(([nt,lt])=>{let j=document.createElement("div");return j.className=`pin ${nt} ${lt.side}`,j.setAttribute("aria-hidden","true"),j.innerHTML="<i></i><span></span>",j.lastChild.textContent=lt.name,i.append(j),{id:nt,el:j,pos:Ds(lt.lat,lt.lon),on:!1}}),x=ep(e,t),C={home:1,story:1},M={homeText:1,storyText:1},m=()=>C[W]?{w:L*.94/E,h:P()?.62:.5}:{w:L*(P()?.56:.94)/E,h:P()?.62:.32},b=1,L=1,E=1,P=()=>L>640,U=()=>P()?[Math.min(210,L*.16),0]:[0,E*.21],N=nt=>{let lt=Math.min(1,n.aspect*(W==="name"?1:P()?.68:1));return Rn/Math.sin(Math.atan(Math.tan(16*ai)*nt*lt))},G={start:()=>({lat:11.4,lon:77.9,d:13.4,x:0,y:0}),name:()=>({lat:37,lon:78.15,d:N(.86),x:0,y:0}),home:()=>({lat:11.66,lon:78.15,d:13.2,x:0,y:-E*(P()?.25:.14)}),homeText:()=>({lat:11.66,lon:78.15,d:13.2,x:U()[0],y:P()?-E*.2:E*.1}),story:()=>G.home(),storyText:()=>G.homeText(),psg:()=>({lat:11.1,lon:77.6,d:P()?13.2:13.8,x:U()[0],y:U()[1]}),uni:()=>({lat:40.81,lon:-73.96,d:P()?13.6:14.4,x:U()[0],y:U()[1]}),me:()=>({lat:38,lon:8,d:N(P()?.76:.56),x:U()[0],y:P()?E*.04:U()[1]}),dive:()=>({lat:40.81,lon:-73.96,d:10.5,x:0,y:0})},V={start:["salem"],name:["salem"],home:["salem"],homeText:["salem"],story:["salem"],storyText:["salem"],psg:["salem","psg"],uni:["uni"],me:["salem","uni"],dive:[]},W="start",O=null,Z=null,X={lat:0,lon:0};function it(nt,lt,j){let Mt=()=>x.play(nt,lt,()=>_t(nt+"Text",j));W==="homeText"&&nt==="story"?(_t(nt),Mt()):_t(nt,Mt)}function _t(nt,lt){!C[nt]&&!M[nt]&&x.stop(),i.classList.toggle("tale-on",nt==="story"),i.classList.toggle("stage",!!(C[nt]||M[nt]));let j={...O,lat:O.lat+X.lat,lon:O.lon+X.lon};X.lat=X.lon=0,W=nt;let Mt=Math.hypot(G[nt]().lat-j.lat,G[nt]().lon-j.lon),ct=nt==="name"?2.6:nt==="dive"?1.5:Mr(1.6+Mt/55,1.8,4);Z={t:t?1:0,time:ct,from:j,far:Mt,done:lt},S.psg.userData.want=nt==="psg"||nt==="uni"||nt==="me"?1:0,S.uni.userData.want=nt==="uni"||nt==="me"||nt==="dive"?1:0}function Pt(nt,lt,j){L=nt,E=lt,n.aspect=L/E,b=j,Z||(O=G[W]())}let Vt=new I;function et(nt){if(Z){Z.t=Math.min(1,Z.t+nt/Z.time);let ct=tx(Z.t),kt=G[W](),{from:Wt}=Z;O={};for(let At of["lat","lon","x","y"])O[At]=ou(Wt[At],kt[At],ct);let at=W==="name"||W==="dive"?0:Mr(Z.far/90,0,1);O.d=Rn+Math.exp(ou(Math.log(Wt.d-Rn),Math.log(kt.d-Rn),ct)),O.d=ou(O.d,Math.max(O.d,N(.7)),at*Math.sin(ct*Math.PI)**.8),O.lat+=at*14*Math.sin(ct*Math.PI)}let lt=Mr(O.lat+X.lat,-75,80);n.position.copy(Ds(lt,O.lon+X.lon,O.d)),n.setViewOffset(L,E,O.x,O.y,L,E),n.lookAt(0,0,0),n.updateMatrixWorld(),x.frame(nt,n,w[0].pos,m());let j=Mr((24-O.d)/8,0,1);A.opacity=.85*j,f.opacity=.85*(1-j),u.opacity=.85;let Mt=Mr(E*Rn/(2*O.d*Math.tan(16*ai))/300,.45,1);for(let ct of[u,f,A])ct.size=ct.userData.size*b*Mt;for(let ct of Object.values(S)){let kt=ct.userData,Wt=ct===S.uni?.3:.8;kt.drawn=t?kt.want:kt.want?Math.min(1,kt.drawn+nt*Wt):Math.max(0,kt.drawn-nt*3),ct.visible=kt.drawn>.005,ct.geometry.instanceCount=Math.max(1,Math.round(120*kt.drawn))}for(let ct of w){Vt.copy(ct.pos);let kt=Vt.dot(n.position)>Rn*Rn;Vt.project(n),ct.id==="salem"&&(ct.el.className=ct.el.className.replace(/left|right/,W==="me"?"left":"right")),ct.el.classList.toggle("on",kt&&V[W].includes(ct.id)),ct.el.style.transform=`translate(${(Vt.x+1)/2*L}px,${(1-Vt.y)/2*E}px)`}if(Z?.t===1){let{done:ct}=Z;Z=null,ct?.()}}function Et(nt,lt){if(Z)return;let j=(O.d-Rn)*2*Math.tan(16*ai)/E/Rn/ai;X.lon-=nt*j,X.lat=Mr(X.lat+lt*j,-30,30)}return{scene:e,camera:n,to:_t,show:it,resize:Pt,frame:et,turn:Et,hide:()=>w.forEach(nt=>nt.el.classList.remove("on"))}}var Rn,ai,Ds,Ha,tx,Mr,ou,sp=Ge(()=>{Mn();Hf();eu();dc();Vf();np();Rn=10,ai=Math.PI/180,Ds=(i,t,e=Rn)=>new I(Math.cos(i*ai)*Math.sin(t*ai),Math.sin(i*ai),Math.cos(i*ai)*Math.cos(t*ai)).multiplyScalar(e),Ha={salem:{name:"Salem, Tamil Nadu",lat:11.66,lon:78.15,side:"right"},psg:{name:"PSG Tech, Coimbatore",lat:11.02,lon:77,side:"left"},uni:{name:"Columbia, New York",lat:40.81,lon:-73.96,side:"right"}},tx=i=>i*i*(3-2*i),Mr=je.clamp,ou=je.lerp});var nx=ap(()=>{Mn();Ef();Cf();Rf();Df();Uf();sp();var On=document.getElementById("city"),Jn=document.getElementById("scene"),vc=document.getElementById("panel"),rp=document.getElementById("panel-body"),Oi=matchMedia("(prefers-reduced-motion: reduce)").matches,Yn;try{Yn=new ec({canvas:Jn,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat")}Yn&&ex();function ex(){let i={cyan:"#5fe7ff",pink:"#ff5fb4",amber:"#ffbf47",green:"#5dffa8",violet:"#a88bff",red:"#ff6b5e",white:"#f2f5ff"},t=new ms;t.background=new $t("#05070f"),t.fog=new Hr("#05070f",75,150);let e=new en(32,1,1,400);Yn.shadowMap.enabled=!0,Yn.shadowMap.type=bs,Yn.toneMapping=ws,Yn.toneMappingExposure=1.4,t.add(new ys("#9fb0ff","#2a1a3a",1.5));let n=new Qi("#b9c8ff",2.1);n.position.set(12,30,16),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n);let s=Math.PI/2,r=new wn(1,1,1),a=new Map,o=(T,z=.75,H=.1)=>{let B=T+z+"/"+H;return a.has(B)||a.set(B,new Nn({color:T,roughness:z,metalness:H})),a.get(B)},l=(T,z=1.6)=>{let H="g"+T+z;return a.has(H)||a.set(H,new Be({color:new $t(T).multiplyScalar(z)})),a.get(H)},c=(T,z,H,B,q,K,$=!0)=>{let ft=new ze(z,H);return ft.position.set(B,q,K),ft.castShadow=ft.receiveShadow=$,T.add(ft),ft},h=(T,z,H,B,q,K=0,$=0,ft=0)=>{let Ct=c(T,r,q,K,$+H/2,ft,!q.isMeshBasicMaterial);return Ct.scale.set(z,H,B),Ct},d=(T,z,H,B,q,K,$,ft,Ct=24)=>c(T,new Gn(z,H,B,Ct),q,K,$+B/2,ft,!q.isMeshBasicMaterial),u=(T,z,H,B,q,K)=>c(T,new Vn(z,14,10),H,B,q,K,!1),f=(T,z=0,H=0,B=0,q=0)=>{let K=new Ue;return K.position.set(z,H,B),K.rotation.y=q,T.add(K),K},A=(T,z)=>[0,s].forEach(H=>z(f(T,0,0,0,H))),_=(T,z,H)=>{let B=document.createElement("canvas");B.width=T,B.height=z,H(B.getContext("2d"),T,z);let q=new As(B);return q.colorSpace=tn,q.anisotropy=8,q},p=7,g=()=>((p=p*16807%2147483647)-1)/2147483646,S=(T,z,H,B)=>{let q=K=>_(T*32,z*32,($,ft,Ct)=>{$.fillStyle=K?"#000":H,$.fillRect(0,0,ft,Ct);for(let Rt=0;Rt<z;Rt++)for(let me=0;me<T;me++){let ge=(me*7+Rt*13+me*Rt*3)%10<4;$.fillStyle=K?ge?B[(me+Rt*2)%B.length]:"#000":"#0a0e1d",$.fillRect(me*32+8,Rt*32+8,16,17)}});return new Nn({map:q(!1),emissiveMap:q(!0),emissive:"#ffffff",emissiveIntensity:.9,roughness:.7})},w=(T,z,H,B,q,K,$,ft,Ct="#0b0f22")=>{let Rt=_(B*128,q*128,(ge,An,ln)=>{ge.fillStyle=Ct,ge.fillRect(0,0,An,ln),ge.strokeStyle=H,ge.lineWidth=9,ge.strokeRect(12,12,An-24,ln-24),ge.textAlign="center",ge.textBaseline="middle";let Si=(ln-44)/z.length;z.forEach((Ls,Ga)=>{let Va=Si*.8,Wa=()=>ge.font=`700 ${Va}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;for(Wa();ge.measureText(Ls).width>An-64;)Va*=.95,Wa();let qa=22+Si*(Ga+.53);ge.shadowColor=H,ge.shadowBlur=22,ge.fillStyle=H,ge.fillText(Ls,An/2,qa),ge.shadowBlur=0,ge.globalAlpha=.55,ge.fillStyle="#fff",ge.fillText(Ls,An/2,qa),ge.globalAlpha=1})}),me=f(T,K,$,ft);c(me,r,o("#1b2140",.5,.5),0,0,-.09).scale.set(B+.14,q+.14,.16),c(me,new nn(B,q),new Be({map:Rt,toneMapped:!1}),0,0,.005,!1)},x=(T,z,H,B,q,K,$)=>A(T,ft=>w(ft,z,H,B,q,0,K,$+.2)),C=(T,z,H,B,q)=>{let K=l(q,1.5);h(T,z,.07,.07,K,0,B,H/2),h(T,z,.07,.07,K,0,B,-H/2),h(T,.07,.07,H,K,z/2,B,0),h(T,.07,.07,H,K,-z/2,B,0)},M=[],m=[-8,0,8],b=[-12,-4,4,12],L=f(t);h(L,28,3.3,28,o("#1a2140",.9),0,-3.4,0),C(L,28.05,28.05,-.2,i.cyan);let E=_(2048,2048,(T,z)=>{let H=z/28,B=K=>(K+14)*H,q=(K,$,ft,Ct,Rt)=>{T.fillStyle=Rt,T.fillRect(B(K-ft/2),B($-Ct/2),ft*H,Ct*H)};q(0,0,28,28,"#0f1322");for(let K of b)for(let $=-13.6;$<14;$+=.9)q($,K,.45,.07,"#e9b63c"),q(K,$,.07,.45,"#e9b63c");for(let K of b)for(let $ of b)q(K,$,2,2,"#0f1322");for(let K of b)for(let $ of b)for(let ft of[-1.28,1.28])for(let Ct=-2;Ct<=2;Ct++)q(K+Ct*.38,$+ft,.2,.44,"#c9d2ea"),q(K+ft,$+Ct*.38,.44,.2,"#c9d2ea");for(let K of m)for(let $ of m){let ft=!K&&!$;q(K,$,5.7,5.7,"#39446f"),q(K,$,5.5,5.5,ft?"#164533":"#171d36"),T.strokeStyle=ft?"#2f9d6b":"#31598c",T.lineWidth=4;for(let Ct=0;Ct<4;Ct++)for(let Rt of[-1,1])T.beginPath(),T.moveTo(B(K+Rt*2.6),B($-2.1+Ct*1.4)),T.lineTo(B(K+Rt*2.1),B($-2.1+Ct*1.4)),T.lineTo(B(K+Rt*1.7),B($-1.7+Ct*1.4)),T.stroke(),T.beginPath(),T.moveTo(B(K-2.1+Ct*1.4),B($+Rt*2.6)),T.lineTo(B(K-2.1+Ct*1.4),B($+Rt*2.1)),T.lineTo(B(K-1.7+Ct*1.4),B($+Rt*1.7)),T.stroke()}}),P=c(L,new nn(27.9,27.9),new Nn({map:E,roughness:.6,metalness:.15}),0,-.09,0);P.rotation.x=-s,P.castShadow=!1;let U=c(t,new nn(400,400),new Nn({color:"#0a1a34",roughness:.4,metalness:.5}),0,-3.3,0,!1);U.rotation.x=-s;let N=[S(6,14,"#141b38",["#ffd89a","#8fd8ff"]),S(4,12,"#181636",["#c9b2ff","#ffd89a"]),S(8,16,"#101c34",["#8fd8ff","#dff2ff"])];N.forEach(T=>T.emissiveIntensity=.42);for(let T=0;T<62;T++){let z=T%2,H=-58+Math.floor(T/2)/30*74+g()*2,B=-25-g()*26,q=2.4+g()*2.6,K=4+g()*g()*17,$=z?B:H,ft=z?H:B;if(ft<-13&&$>-1&&$<9&&ft>-40)continue;let Ct=h(t,q,K,q,N[T%3],$,-3.3,ft);Ct.castShadow=Ct.receiveShadow=!1,T%5===0&&(h(t,q*.55,K*.28,q*.55,N[(T+1)%3],$,K-3.3,ft).castShadow=!1,u(t,.13,l(i.red,1.8),$,K*1.28-3.1,ft))}let G=f(t,4,0,-14),V=o("#8c7a6d",.9);h(G,2.3,.35,34,o("#3a4166"),0,-.45,-17);for(let T of[-1.15,1.15])h(G,.06,.06,34,l(i.cyan,1.2),T,-.08,-17);for(let T of[-6.5,-20.5]){for(let z of[-1.35,0,1.35])h(G,.5,9.2,.9,V,z,-3.3,T);h(G,3.5,1.5,1,V,0,5.3,T),h(G,3.8,.3,1.3,o("#a39182",.9),0,6.8,T);for(let z of[-.68,.68]){let H=c(G,new Gn(.44,.44,.94,3),V,z,5.28,T);H.rotation.x=s}}let W=T=>{let z=-T;return z<6.5?7*Math.pow(z/6.5,1.6):z<20.5?.7+6.3*Math.pow((z-13.5)/7,2):7*Math.pow(Math.max(0,1-(z-20.5)/13.5),1.5)},O=[];for(let T of[-1.2,1.2]){let z=[];for(let H=0;H>=-34;H-=.5)z.push(new I(T,W(H),H)),H%1===0&&O.push(new I(T,-.1,H),new I(T,W(H),H));c(G,new ra(new rr(z),90,.055,6),l(i.cyan,1.4),0,0,0,!1)}G.add(new qi(new Ee().setFromPoints(O),new Pi({color:"#7fb4ff",transparent:!0,opacity:.4})));let Z=Array.from({length:10},(T,z)=>u(G,.13,l(z%2?i.pink:i.white,2.2),0,0,0));M.push(T=>Z.forEach((z,H)=>{let B=(T*.07+H/10)%1,q=-34*(H%2?B:1-B);z.position.set(H%2?1.2:-1.2,W(q),q)})),Yn.localClippingEnabled=!0,[0,s].forEach((T,z)=>{let H=f(t,0,0,0,T);h(H,26.8,1.75,.06,o("#070a16"),0,-2.75,14.01),h(H,26.8,.06,.1,l(i.amber,1.2),0,-.98,14.03),h(H,26.8,.05,.1,l(i.cyan,1),0,-2.78,14.03);let B=z?new I(0,0,1):new I(1,0,0),q=[new fn(B,13.3),new fn(B.clone().negate(),13.3)],K=new Nn({color:"#b8c2dc",roughness:.35,metalness:.6,clippingPlanes:q}),$=new Be({clippingPlanes:q,map:_(512,128,Ct=>{Ct.fillStyle="#9aa6c6",Ct.fillRect(0,0,512,128),Ct.fillStyle="#ffe7b5";for(let Rt=0;Rt<4;Rt++)Ct.fillRect(24+Rt*122,20,88,52);Ct.fillStyle="#2f6bff",Ct.fillRect(0,88,512,16)})}),ft=f(H);for(let Ct=0;Ct<4;Ct++)h(ft,4.3,1.15,.3,K,Ct*4.5,-2.6,14.1),c(ft,new nn(4.2,1.05),$,Ct*4.5,-2.02,14.27,!1);M.push(Ct=>ft.position.x=(Ct*5.5+z*21)%52-34),["A","I"].forEach((Ct,Rt)=>c(H,new ir(.36,28),new Be({map:_(128,128,me=>{me.fillStyle=Rt?"#ff5fb4":"#2f7bff",me.fillRect(0,0,128,128),me.fillStyle="#fff",me.font="700 88px 'Helvetica Neue', Arial, sans-serif",me.textAlign="center",me.textBaseline="middle",me.fillText(Ct,64,70)})}),-.45+Rt*.9,-.57,14.05,!1))});let X={},it=(T,z,H,B,q)=>{let K=f(t,z,0,H);q(K);let $=c(K,r,new Be({visible:!1}),0,B/2,0,!1);$.scale.set(5.8,B,5.8),$.userData.stop=T;let ft=c(K,new ji(4,4.2,4,1,Math.PI/4),new Be({color:i.cyan,transparent:!0,opacity:0}),0,.03,0,!1);ft.rotation.x=-s,X[T]={g:K,hit:$,ring:ft,height:B,lift:0}},_t=(T,z,H,B,q,K,$)=>{for(let ft=0;ft<z;ft++){let Ct=-H/2+H*ft/(z-1);d(T,.16,.19,B,$,Ct,q,K,14),h(T,.46,.12,.46,$,Ct,q+B,K)}},Pt=(T,z,H,B,q,K,$)=>{let ft=_(2048,96,(Rt,me,ge)=>{Rt.fillStyle="#05070f",Rt.fillRect(0,0,me,ge),Rt.fillStyle=H,Rt.font="700 62px 'Segoe UI', Arial, sans-serif",Rt.textBaseline="middle";let An=Rt.measureText(z).width;Rt.save(),Rt.scale(me/An,1),Rt.fillText(z,0,ge/2+4),Rt.restore()});ft.wrapS=ps,ft.repeat.x=.34;let Ct=new Be({map:ft,toneMapped:!1});A(T,Rt=>c(Rt,new nn(B,q),Ct,0,K,$,!1)),M.push(Rt=>ft.offset.x=Rt*.035%1)},Vt=(T,z,H,B,q)=>{for(let K of[-.32,.32])for(let $ of[-.32,.32])h(T,.07,.6,.07,o("#59648f"),z+K,H,B+$);d(T,.52,.52,.8,o("#96603c",.9),z,H+.6,B,16),d(T,.02,.6,.42,o("#5b3a26",.9),z,H+1.4,B,16),c(T,new Ze(.54,.035,6,28),l(q,1.8),z,H+1,B,!1).rotation.x=s};it("skills",-8,-8,13,T=>{let z=S(6,10,"#2a335f",["#ffe0a3",i.cyan,"#dff6ff"]);h(T,5.1,.4,5.1,o("#3a4577"),0,-.05,0),[[4.5,2.7,.35],[3.7,3.7,3.05],[2.8,2.2,6.75],[1.9,1.3,8.95]].forEach(([q,K,$],ft)=>{h(T,q,K,q,z,0,$,0),C(T,q+.05,q+.05,$+K,ft%2?i.violet:i.cyan)}),d(T,.3,.75,.9,o("#aab6dd",.3,.8),0,10.25,0,8),d(T,.04,.12,2.2,o("#aab6dd",.3,.8),0,11.1,0,8),u(T,.14,l(i.red,2.4),0,13.3,0),x(T,["SKILLS"],i.cyan,3.7,1.35,1.95,2.25),Pt(T,"PYTHON   \u25B2   STATISTICS   \u25B2   TIME SERIES   \u25B2   SQL   \u25B2   MACHINE LEARNING   \u25B2   R   \u25B2   ",i.green,4.5,.46,.8,2.29),A(T,q=>{h(q,3.2,2.8,.12,o("#070b1a"),0,3.5,1.88);let K=4.2;for(let $=0;$<9;$++){let ft=(g()-.4)*.85,Ct=Math.max(.12,Math.abs(ft)),Rt=ft>0?i.green:i.red,me=je.clamp(Math.min(K,K+ft),3.75,5.4);h(q,.19,Ct,.05,l(Rt,1.5),-1.32+$*.33,me,1.97),h(q,.045,Ct+.36,.04,l(Rt,1.2),-1.32+$*.33,me-.18,1.96),K=je.clamp(K+ft,3.9,5.5)}});let H=f(T,2.45,.35,2.45,Math.PI/4),B=o("#c08a3e",.3,.8);h(H,.4,.42,.95,B,0,.25,0),h(H,.32,.32,.34,B,0,.3,.6);for(let q of[-.13,.13]){for(let K of[-.34,.34])h(H,.11,.28,.11,B,q,0,K);h(H,.05,.2,.05,l(i.white,1.3),q*1.5,.6,.66),h(H,.06,.05,.02,l(i.red,2.2),q*.7,.48,.78)}}),it("vault",8,0,6.4,T=>{let z=o("#aab3d3",.65);h(T,5.3,.2,5.3,z,0,-.05,0),h(T,5,.2,5,z,0,.15,0),h(T,3.5,3,3.5,o("#46517f",.6),0,.35,0),h(T,4.9,.55,4.9,z,0,3.35,0),h(T,5.1,.16,5.1,o("#cbd3ec",.6),0,3.9,0),C(T,5.12,5.12,4.08,i.amber),h(T,4.7,1,4.7,z,0,4.06,0),A(T,H=>{_t(H,6,4.3,2.85,.35,2.15,z);let B=new xs([[-2.5,0],[2.5,0],[0,1.15]].map($=>new ut(...$)));c(H,new or(B,{depth:4.9,bevelEnabled:!1}),z,0,5.05,-2.45);for(let $ of[-1,1]){let ft=h(H,2.76,.07,.07,l(i.amber,1.5),$*1.25,5.59,2.47);ft.rotation.z=-$*Math.atan(1.15/2.5)}[.3,.42,.62,.42,.3].forEach(($,ft)=>{let Ct=-1.1+ft*.55;h(H,.16,$,.12,o("#eef2ff",.6),Ct,5.1,2.48),u(H,.075,o("#eef2ff",.6),Ct,5.17+$,2.5)});let q=d(H,.92,.92,.25,o("#c3cbe6",.25,.85),0,0,1.85,40);q.rotation.x=s,q.position.y=1.75,c(H,new Ze(.98,.055,8,44),l(i.amber,1.7),0,1.75,1.98,!1);let K=f(H,0,1.75,2.05);for(let $=0;$<3;$++){let ft=c(K,r,o("#3b4570",.3,.8),0,0,0);ft.scale.set(1.1,.1,.08),ft.rotation.z=$*Math.PI/3}M.push($=>K.rotation.z=Math.sin($*.5)*1.6)}),x(T,["DATA PRIVACY"],i.amber,4.2,.82,4.57,2.32),Pt(T,"0110 1001 0011 1010 0101 1100 1001 0110 0011 1101 0100 1011 ",i.amber,4.86,.34,3.62,2.47)}),it("mint",8,-8,8.6,T=>{h(T,5.1,.4,5.1,o("#4a3a6a"),0,-.05,0),h(T,3.9,6.2,3.9,S(5,7,"#2c2148",["#ffd9a0",i.pink]),0,.35,0),C(T,3.95,3.95,6.55,i.pink);let z=[["INFORM","#1450ff","#ffffff"],["PERSUADE","#ff2f7e","#fff3c4"],["ENTERTAIN","#ffb300","#33104a"]].map(([q,K,$])=>new Be({color:"#d5d5dd",map:_(512,192,(ft,Ct,Rt)=>{ft.fillStyle=K,ft.fillRect(0,0,Ct,Rt),ft.fillStyle=$,ft.font="800 84px 'Segoe UI', Arial, sans-serif",ft.textAlign="center",ft.textBaseline="middle",ft.fillText(q,Ct/2,82,Ct-40),ft.font="600 30px 'Segoe UI', Arial, sans-serif",ft.fillText("> write a prompt to "+q.toLowerCase(),Ct/2,152,Ct-40)})})),H=[];A(T,q=>{[2.75,1.45].forEach((K,$)=>{h(q,3.7,1.24,.14,o("#0a0d1c"),0,K-.62,2),H.push([c(q,new nn(3.55,1.1),z[$],0,K,2.09,!1),$])}),h(q,3.7,1.24,.14,o("#0a0d1c"),0,5.18,2),H.push([c(q,new nn(3.55,1.1),z[2],0,5.8,2.09,!1),2])}),M.push(q=>H.forEach(([K,$])=>K.material=z[(Math.floor(q/2.6)+$)%3])),x(T,["MINT"],i.pink,3.9,1.1,4.3,1.95),d(T,.05,.07,2.1,o("#aab6dd",.3,.8),0,6.55,0,8);let B=c(T,new lr(.46,1),new Nn({color:"#ffffff",emissive:i.pink,emissiveIntensity:.7,roughness:.15,metalness:.5,flatShading:!0}),0,8,0,!1);M.push(q=>{B.position.y=7.75+Math.cos(q*.45)*.65,B.rotation.y=q})}),it("library",0,-8,6.6,T=>{let z=o("#b9c3cf",.7);h(T,5.3,.2,5.3,z,0,-.05,0),h(T,5,.2,5,z,0,.15,0),h(T,3.7,2.1,3.7,o("#3d5f62"),0,.35,0),h(T,4.9,.95,4.9,z,0,2.45,0),C(T,4.95,4.95,3.42,i.green),A(T,q=>{_t(q,5,4.2,1.95,.35,2.15,z);for(let K of[-1.05,0,1.05])h(q,.62,1.15,.08,l("#ffdca6",.95),K,.35,1.88),c(q,new ir(.31,20,0,Math.PI),l("#ffdca6",.95),K,1.5,1.92,!1)}),x(T,["HYNEST"],i.green,4.6,.75,2.93,2.36);let H=f(T,0,3.42,0);["#d9574a","#e8a83c","#3f9c86","#4a6fd1","#8a5bd0"].forEach((q,K)=>{let $=f(H,0,K*.5,0,(K%3-1)*.1);h($,3,.08,2.5,o(q)),h($,3,.08,2.5,o(q),0,.4,0),h($,.1,.46,2.5,o(q),-1.46,0,0),h($,2.8,.32,2.35,o("#efe6d2",.95),.02,.08,0)});for(let q of[-1.75,1.75])for(let K of[-1.5,1.5])d(T,.07,.07,3,o("#8fa0c8",.35,.8),q,3.42,K,10);let B=f(T);h(B,3.8,.22,3.3,o("#5b6a96",.35,.7)),C(B,3.82,3.32,.1,i.green),M.push(q=>{let K=.78+.22*Math.cos(q*.8);H.scale.y=K,B.position.y=3.44+2.5*K});for(let[q,K,$]of[[-1.5,2.72,0],[1.6,2.72,0]]){let ft=f(T,q,.1,K,$),Ct=o("#d3dbe6",.4,.4);h(ft,.42,.18,.55,o("#76839f")),h(ft,.3,.3,.45,Ct,0,.18,-.02),h(ft,.42,.42,.16,o("#c58d3f",.6),0,.36,.16),h(ft,.26,.26,.18,Ct,0,.44,.24);for(let Rt of[-.06,.06])h(ft,.05,.05,.02,l(i.green,2.2),Rt,.58,.34)}}),it("market",-8,0,8.8,T=>{h(T,5.1,.4,5.1,o("#4a4157"),0,-.05,0);let z=f(T,0,0,0,Math.PI/4),H=$=>{let ft=new xs;return ft.moveTo(-2.35-$,1.65+$),ft.lineTo(-.36-$,-2.35),ft.absarc(0,-2.35,.36+$,Math.PI,Math.PI*2,!1),ft.lineTo(2.35+$,1.65+$),ft.closePath(),ft},B=($,ft,Ct,Rt)=>{let me=c(z,new or(H(Ct),{depth:ft,bevelEnabled:!1,curveSegments:14}),Rt,0,$,0,!Rt.isMeshBasicMaterial);me.rotation.x=-s},q=S(4,4,"#a98f78",["#ffd89a","#fff0cf","#ffe7b5"]);for(let $ of[q.map,q.emissiveMap])$.wrapS=$.wrapT=ps,$.repeat.set(.5,.42);let K=o("#cdb79c",.8);B(.35,1.5,.05,K),B(1.85,.12,.14,K),B(1.97,5.6,0,q),B(5.95,.12,.1,K),B(7.57,.22,.12,K),B(7.79,.3,.3,K),B(8.09,.07,.32,l(i.amber,1.4)),B(8.16,.3,.08,K),h(z,2.3,1.2,.9,l("#ffd595",.9),0,.35,2.5),h(z,2.5,.12,1.1,o("#6d5a48"),0,2.72,2.5);for(let $=0;$<7;$++)h(z,.36,.08,.7,o($%2?"#fff1dc":"#2f9d5f"),-1.08+$*.36,1.5,3.15).rotation.x=.4;["#3f9c86","#e8a83c","#8a5bd0","#d9574a"].forEach(($,ft)=>{h(z,.42,.28,.34,o("#8a6239"),-.8+ft*.53,.35,3.12),h(z,.35,.1,.27,o($),-.8+ft*.53,.61,3.12)}),w(z,["CAT-SR"],i.amber,2.7,.95,0,2.24,3.02)}),it("shield",-8,8,8,T=>{let z=o("#6fc0a6",.55,.25),H=o("#4f9683",.6,.25);h(T,5.1,.4,5.1,o("#33506a"),0,-.05,0),h(T,2.7,.5,2.7,o("#a99c88",.9),0,.35,0),d(T,.95,1.2,1.5,o("#bdb09b",.9),0,.85,0,4).rotation.y=Math.PI/4;let B=f(T,0,2.35,0,Math.PI/4);d(B,.42,.78,2.1,z,0,0,0,9);for(let Rt=0;Rt<9;Rt++)h(B,.09,2,.09,H,Math.cos(Rt*.698)*.6,0,Math.sin(Rt*.698)*.6).rotation.set(Math.sin(Rt*.698)*-.16,0,Math.cos(Rt*.698)*.16);h(B,.95,.42,.55,z,0,1.95,0),u(B,.29,z,0,2.66,0).castShadow=!0,h(B,.34,.08,.04,l(i.cyan,2),0,2.66,.27),d(B,.34,.31,.12,H,0,2.83,0,18);for(let Rt=0;Rt<7;Rt++){let me=Rt/6*Math.PI,ge=h(B,.05,.42,.05,l(i.cyan,1.4),Math.cos(me)*.42,2.86+Math.sin(me)*.2,0);ge.rotation.z=me-s}let q=h(B,.2,1.3,.2,z,.55,2.2,0);q.rotation.z=-.16,d(B,.24,.1,.3,o("#d6a94a",.3,.8),.68,3.45,0,12);let K=c(B,new _s(.19,.6,10),l(i.amber,2),.68,4.02,0,!1);h(B,.42,.68,.1,l("#5fd8ff",.9),-.5,1.35,.42).rotation.set(-.2,.3,.15);let ft=c(T,new lr(2.75,2),new Be({color:i.cyan,wireframe:!0,transparent:!0,opacity:.16}),0,3.3,0,!1);ft.scale.y=1.32;let Ct=[0,1,2].map(()=>c(T,new sa(.16),l(i.red,2.2),0,0,0,!1));M.push(Rt=>{K.scale.set(1,1+Math.sin(Rt*9)*.12,1),ft.rotation.y=Rt*.12,ft.material.opacity=.16+.06*Math.sin(Rt*2),Ct.forEach((me,ge)=>{let An=Rt*.35+ge/3,ln=Math.abs(An%1-.5),Si=ge*2.1+Math.floor(An)*1.3;me.position.set(Math.cos(Si)*(2.8+ln*3),3.6+ln*2,Math.sin(Si)*(2.8+ln*3))})}),x(T,["ADAPTIVE DEFENSE"],i.cyan,3.9,.9,.85,2.5)}),it("cinema",0,8,6,T=>{h(T,5.1,.4,5.1,o("#43376f"),0,-.05,0),h(T,4.3,3.3,4.3,o("#3a2d6b"),0,.35,0),h(T,4.6,.22,4.6,o("#251c4c"),0,3.65,0),C(T,4.64,4.64,3.87,i.violet),A(T,K=>{for(let $ of[-.85,0,.85])h(K,.68,1.25,.1,l("#ffd3f0",.85),$,.36,2.17);h(K,3.9,.26,1,o("#5a48a0"),0,1.83,2.55),[i.red,"#4f8dff",i.red].forEach(($,ft)=>h(K,4.62,.07,.07,l($,1.8),0,3.28+ft*.13,2.2)),h(K,4,.06,.05,l(i.red,1.9),0,1.86,3.06);for(let $ of[-1.3,-.43,.43,1.3])h(K,.16,1.5,.1,o("#c9b7f0",.6),$,.36,2.2);for(let $=0;$<12;$++)u(K,.075,l($%2?i.amber:i.pink,2),-1.8+$*.327,1.95,3.08)}),x(T,["FEDHYPERGNN"],i.violet,3.9,.95,2.66,2.15);let z=f(T,2.25,0,2.25,Math.PI/4),H=_(128,768,(K,$,ft)=>{K.fillStyle="#c81f55",K.fillRect(0,0,$,ft),K.strokeStyle="#ffcf5c",K.lineWidth=10,K.strokeRect(8,8,$-16,ft-16),K.fillStyle="#fff3cf",K.font="800 84px 'Segoe UI', Arial, sans-serif",K.textAlign="center",K.textBaseline="middle",["R","A","D","I","O","","C","I","T","Y"].forEach((Ct,Rt)=>K.fillText(Ct,$/2,58+Rt*74-(Rt>5?32:0)))});h(z,.68,3.75,.2,o("#7a1236"),0,2.4,.25),c(z,new nn(.62,3.65),new Be({map:H,color:"#e8e0e4"}),0,4.28,.37,!1);let B=f(T,-.7,4.85,-.7,Math.PI/4),q=f(B);c(q,new Ze(.85,.09,8,36),l(i.violet,1.7),0,0,0,!1);for(let K=0;K<5;K++)c(q,new Ze(.2,.05,6,18),l(i.pink,1.7),Math.cos(K*1.2566)*.48,Math.sin(K*1.2566)*.48,0,!1);M.push(K=>q.rotation.z=K*.6)}),it("work",8,8,4.4,T=>{h(T,5.1,.4,5.1,o("#2b5862"),0,-.05,0);let z=o("#e8f1f4",.6);h(T,4.3,.75,4.3,z,0,.35,0);for(let B=0;B<4;B++){let q=1.35+B*.2;d(T,q+.12,q,.38,z,0,1.15+B*.48,0,44),d(T,q-.05,q-.05,.1,l(i.green,.45),0,1.53+B*.48,0,44)}u(T,.55,new Nn({color:"#c7f7ff",transparent:!0,opacity:.5,roughness:.1}),0,3.05,0),u(T,.2,l(i.cyan,1.4),0,3.2,0);let H=c(T,new Ze(1.5,.07,10,56),l(i.green,1.9),0,3.6,0,!1);H.rotation.x=s,M.push(B=>{H.position.y=3.65+Math.sin(B*1.4)*.28,H.scale.setScalar(1+.05*Math.sin(B*2.8))}),x(T,["PROJECTS"],i.green,3.2,.85,.78,2.2)}),it("about",0,0,10,T=>{let z=o("#d9d6cb",.7),H="#9fd4ff",B=(q,K,$,ft)=>{let Ct=f(T,q,-.05,K,q+K);Ct.scale.setScalar($),d(Ct,.07,.13,1.1,o("#7a5a44",.9),0,0,0,8);let Rt=[[0,1.2,0],[-.5,1.65,.2],[.5,1.6,-.15],[.1,1.75,.5],[-.1,1.7,-.5],[-.3,2.2,.05],[.35,2.15,.15],[0,2.6,0]].map(ge=>new I(...ge));Rt.forEach(ge=>u(Ct,.13,l(ft,1.3),ge.x,ge.y,ge.z));let me=[];Rt.forEach((ge,An)=>Rt.forEach((ln,Si)=>Si>An&&ge.distanceTo(ln)<.95&&me.push(ge,ln))),Ct.add(new qi(new Ee().setFromPoints(me),new Pi({color:ft,transparent:!0,opacity:.7})))};for(let[q,K,$]of[[-2.45,2.45,.8],[2.45,-2.45,.8],[-2.45,-2.45,.9]])B(q,K,$,i.green);for(let q=0;q<4;q++)h(T,5.3-q*.32,.17,5.3-q*.32,z,0,-.05+q*.17,0);h(T,3.3,2.3,3.3,o("#c9c5b8",.8),0,.62,0),A(T,q=>{h(q,1,1.5,.05,l("#ffd89a",.9),0,.65,1.66),_t(q,7,3.5,1.95,.63,1.98,z)}),h(T,4.35,.75,4.35,z,0,2.58,0),C(T,4.4,4.4,3.36,H),A(T,q=>w(q,["COLUMBIA UNIVERSITY"],H,4.1,.62,0,2.95,2.36,"#0c2340")),h(T,3.3,.7,3.3,z,0,3.33,0),d(T,1.45,1.55,.75,z,0,4.03,0,8),d(T,1.5,1.5,.08,l(H,1.3),0,4.76,0,40),c(T,new Vn(1.4,36,14,0,Math.PI*2,0,s),o("#a9c3c0",.5,.3),0,4.84,0)});let et={vault:[["BROAD ST","WALL ST"],["BROAD ST","EXCHANGE PL"]],mint:[["BROADWAY","W 42 ST"],["7 AV","W 42 ST"]],library:[["5 AV","W 42 ST"],["5 AV","W 40 ST"]],skills:[["5 AV","W 34 ST"],["5 AV","W 33 ST"]],market:[["5 AV","E 23 ST"],["BROADWAY","E 23 ST"]],shield:[["LIBERTY ISLAND","NY HARBOR"],["LIBERTY ISLAND","NY HARBOR"]],cinema:[["6 AV","W 50 ST"],["6 AV","W 51 ST"]],work:[["5 AV","E 89 ST"],["5 AV","E 88 ST"]],about:[["BROADWAY","W 116 ST"],["AMSTERDAM AV","W 116 ST"]]},Et=T=>{let z=.75+T.length*.15,H=_(z*160,80,(B,q,K)=>{B.fillStyle="#0a7a4b",B.fillRect(0,0,q,K),B.strokeStyle=B.fillStyle="#f4fff9",B.lineWidth=3,B.strokeRect(5,5,q-10,K-10),B.font="700 46px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillText(T,q/2,K/2+3,q-26)});return{width:z,face:new Be({map:H,toneMapped:!1})}},zt={},nt=T=>zt[T]||=Et(T),lt=(T,{width:z,face:H},B)=>{h(T,z+.05,.53,.05,o("#0a5a38"),0,B-.265,.1),c(T,new nn(z,.48),H,0,B,.135,!1)},j=[];for(let[T,[z,H]]of Object.entries(et)){let{x:B,z:q}=X[T].g.position;for(let[K,$,ft,Ct]of[[-5.32,2.68,z,!0],[2.68,-5.32,H,!0],[-2.75,2.75,z,!1]]){let Rt=f(t,B+K,0,q+$);d(Rt,.06,.08,3.2,o("#8b95ad",.4,.7),0,-.05,0,10),lt(Rt,nt(ft[1]),2.35),lt(f(Rt,0,0,0,s),nt(ft[0]),2.92),Rt.userData={size:0,id:T,far:Ct},j.push(Rt)}}let Mt=(T,z)=>{let H=T*2,B=(z%(H*4)+H*4)%(H*4),q=Math.floor(B/H),K=B-q*H-T;return[[K,T,s],[T,-K,Math.PI],[-K,-T,-s],[-T,K,0]][q]},ct=()=>{let T=f(t),z=o("#ffc21a",.35,.2);h(T,.66,.26,1.35,z,0,.1,0),h(T,.56,.26,.68,o("#11182e",.2,.5),0,.36,-.06),h(T,.58,.05,.62,z,0,.62,-.06),h(T,.32,.1,.12,l("#fff3b8",1.3),0,.67,.1),d(T,.09,.09,.13,l(i.cyan,1.7),0,.67,-.16,12);for(let B of[-.22,.22]){h(T,.14,.09,.03,l(i.white,1.8),B,.2,.68),h(T,.14,.08,.03,l(i.red,1.6),B,.2,-.68);for(let q of[-.42,.42])h(T,.12,.22,.26,o("#0a0c16"),B*1.36,-.05,q)}let H=c(T,new ji(.75,.8,32),new Be({color:i.cyan,transparent:!0,side:mn}),0,.02,0,!1);return H.rotation.x=-s,M.push(B=>{let q=B*.7%1;H.scale.setScalar(.6+q*.9),H.material.opacity=.7*(1-q)}),T},kt=[[4.5,0,2.2],[4.5,18,2.2],[3.5,5,-1.9],[12.5,0,2.8],[12.5,34,2.8],[12.5,70,2.8],[11.5,20,-2.4],[11.5,60,-2.4]].map(([T,z,H])=>({m:ct(),r:T,o:z,v:H}));M.push(T=>kt.forEach(({m:z,r:H,o:B,v:q})=>{let[K,$,ft]=Mt(H,T*q+B);z.position.set(K,0,$),z.rotation.y=ft+(q<0?Math.PI:0)}));let Wt=[i.cyan,i.pink].map(T=>{let z=f(t);h(z,.5,.16,.5,o("#dfe5f7",.4,.4)),h(z,.42,.3,.42,o("#c98d4c"),0,-.34,0);for(let H of[-.42,.42])for(let B of[-.42,.42])d(z,.22,.22,.03,l(T,1.1),H,.14,B,16);return z});M.push(T=>Wt.forEach((z,H)=>{let B=T*(H?-.17:.22)+H*2,q=H?6:12;z.position.set(Math.cos(B)*q,8.6+H*2.6+Math.sin(T*1.1+H)*.4,Math.sin(B)*q),z.rotation.y=-B}));let at=new Float32Array(420*3);for(let T=0;T<420;T++){let z=g()*6.283,H=30+g()*70;at.set([Math.cos(z)*H,-18+g()*62,Math.sin(z)*H],T*3)}t.add(new gs(new Ee().setAttribute("position",new vn(at,3)),new Xi({color:"#7d92dd",size:.22,transparent:!0,opacity:.75})));let At=5,xt=["home","story","psg","uni","me","vault","mint","library","skills","market","shield","cinema","work","about"],Ut=xt.length-1,yt={home:["","Salem"],story:["","How I was drawn to AI"],psg:["","PSG College of Technology"],uni:["","Columbia University"],me:["","About me"],vault:["New York Stock Exchange","Privacy"],mint:["Times Square","Language models"],library:["New York Public Library","Compression"],skills:["Empire State Building","Skills"],market:["Flatiron Building","Recommendation"],shield:["Statue of Liberty","Security"],cinema:["Radio City Music Hall","Private recommendation"],work:["Guggenheim Museum","Projects"],about:["Low Library, Columbia","Contact"]},dt=T=>document.getElementById(T),vt=new rc(e,Jn);vt.enableDamping=!0,vt.enablePan=!1,vt.enableZoom=!1,vt.minPolarAngle=.75,vt.minAzimuthAngle=Math.PI/4-.75,vt.maxAzimuthAngle=Math.PI/4+.75,Jn.style.touchAction="pan-y";let Zt=new lc(Yn),ae=new cc(t,e);Zt.addPass(ae),Zt.addPass(new xr(new ut(256,256),.32,.55,.9)),Zt.addPass(new hc);let oe=1,F=1,pe=-1,re=!1,ee=null,St=new ut,Ce=()=>xt[Math.max(At,pe)],jt=ip(On,Oi),Qt="globe",R=0,v=!1;function J(){let T=oe>640,z=Ce(),H=X[z],B={to:new I,pos:new I,fov:32,shift:new ut(T?Math.min(210,oe*.16):0,T?0:F*.21)};if(re&&pe===Ut){let q=Math.max(50,16.5/(Math.tan(je.degToRad(16))*e.aspect));B.to.set(0,2.3,0),B.pos.set(1,.78,1).setLength(q).add(B.to),t.fog.near=q+15,t.fog.far=q+90,T&&(B.shift.x*=.62)}else if(re){B.to.set(H.g.position.x,H.height*.42,H.g.position.z);let q=z==="skills"?[.42,.72,1]:z==="market"||z==="library"?[.5,.6,1]:[1,.5,1];B.pos.set(...q).setLength((H.height*1.5+13)*(T?1:1.55)).add(B.to)}else{let q=T?Math.max(13.5,H.height*1.55):Math.max(17,H.height*2.3);B.fov=50,B.to.set(H.g.position.x,H.height*.47,H.g.position.z),B.pos.set(.7,0,1).setLength(q).add(B.to).setY(2.7)}return B}let gt=({position:T,userData:z})=>(z.far?!re&&pe>=At&&z.id===Ce():re)&&T.distanceTo(e.position)>7;function ht(T){vt.target.copy(T.to),e.position.copy(T.pos),e.fov=T.fov,St.copy(T.shift),e.setViewOffset(oe,F,St.x,St.y,oe,F),e.lookAt(T.to),vt.maxPolarAngle=Math.max(1.38,Math.acos((T.pos.y-T.to.y)/T.pos.distanceTo(T.to))+.01),vt.enabled=Qt==="city"}function wt(){oe=On.clientWidth,F=On.clientHeight;let T=Math.min(devicePixelRatio||1,1.75);Yn.setPixelRatio(T),Yn.setSize(oe,F,!1),Zt.setPixelRatio(T),Zt.setSize(oe,F),e.aspect=oe/F,jt.resize(oe,F,T),ee?ee.v=J():ht(J())}let Dt=xt.map((T,z)=>{let H=document.createElement("button");return H.type="button",H.className="dot",H.setAttribute("aria-label",`Stop ${z+1}: ${yt[T][1]}`),H.addEventListener("click",()=>st(z)),dt("dots").append(H),H});function st(T){if(T>Ut&&(re=!1,T=0),T<0||T===pe)return;pe=T,T===Ut&&(re=!0);let z=xt[T],H=z==="me"||z==="skills"?`<h3>${yt[z][1]}</h3>`:"";rp.innerHTML=H,pt(null),rp.append(...document.querySelector(`main [data-stop="${z==="me"?"about":z==="about"?"contact":z}"]`).cloneNode(!0).childNodes),vc.hidden=!0,On.classList.add("open"),z==="home"||z==="story"?ot(""):(ot(yt[z][1]),dt("chapter").classList.toggle("on",!Oi)),dt("count").textContent=`${T+1} of ${Ut+1}`,dt("back").disabled=T===0,dt("next").textContent=T===Ut?"Start again":"Next",Dt.forEach((B,q)=>q===T?B.setAttribute("aria-current","step"):B.removeAttribute("aria-current")),T<At?(ee=null,vt.enabled=!1,Tt("globe",()=>z==="home"||z==="story"?jt.show(z,ot,D):jt.to(z,D))):Qt==="city"?Gt():(jt.to("dive"),Tt("city",Gt))}function ot(T,z=""){let H=dt("chapter");H.classList.toggle("on",!!T&&!Oi),T&&(dt("topic").textContent=T,H.querySelector("span").textContent=z,(z||T.endsWith("."))&&H.getAnimations().forEach(B=>B.finish()))}function Tt(T,z){clearTimeout(R);let H=()=>{Qt!==T&&(Qt=T,jt.hide(),T==="city"&&ht(J())),Jn.classList.remove("dip"),z(T)};if(Qt===T)return H();R=setTimeout(()=>{Jn.classList.add("dip"),R=setTimeout(H,Oi?0:450)},Oi?0:T==="city"?1e3:0)}function Gt(T){let z=Ce(),H=!!T,B=J(),q=e.position.distanceTo(B.pos),K=H?1:je.clamp(q/4.2,1.6,3);ee={t:Oi?1:0,time:K,from:vt.target.clone(),a:e.position.clone(),f0:e.fov,s0:St.clone(),v:B,walk:!re&&!H},vt.enabled=!1,xt.slice(At).forEach(($,ft)=>{let Ct=X[$],Rt=re||$===z;Rt&&!Ct.want&&(Ct.wait=Oi?0:re?K*.35+ft*.12:K*.55),Rt||(Ct.wait=0),Ct.want=Rt})}function D(){ee&&ht(ee.v),ee=null,dt("chapter").classList.remove("on"),vc.hidden=!1,vc.scrollTop=0,On.contains(document.activeElement)||vc.focus({preventScroll:!0})}dt("back").disabled=!0,dt("next").addEventListener("click",()=>st(pe+1)),dt("back").addEventListener("click",()=>st(pe-1)),On.addEventListener("keydown",T=>{T.key==="ArrowRight"&&pe<Ut&&st(pe+1),T.key==="ArrowLeft"&&st(pe-1)});let rt=new da,mt=new ut,bt=T=>{let z=Jn.getBoundingClientRect();mt.set((T.clientX-z.left)/z.width*2-1,-((T.clientY-z.top)/z.height)*2+1),rt.setFromCamera(mt,e);let H=rt.intersectObjects(Object.values(X).filter(B=>B.want).map(B=>B.hit),!1);return H.length?H[0].object.userData.stop:null},It=null,Lt=null,ne=null;function pt(T,z){ne=T;let H=dt("spot");if(H.hidden=!T,!T)return;H.textContent=yt[T][0];let B=On.getBoundingClientRect(),q=Math.min(z.clientX-B.left+16,oe-H.offsetWidth-8),K=Math.max(z.clientY-B.top-H.offsetHeight-10,8);H.style.transform=`translate(${q}px,${K}px)`}Jn.addEventListener("pointerdown",T=>It=On.classList.contains("loading")?null:[T.clientX,T.clientY]),Jn.addEventListener("pointerup",T=>{if(ee||!It||Math.hypot(T.clientX-It[0],T.clientY-It[1])>7)return;if(pe<0)return st(0);if(Qt==="globe")return;let z=bt(T);z&&st(re?xt.indexOf(z):pe+1)}),Jn.addEventListener("pointerdown",T=>Lt=Qt==="globe"?[T.clientX,T.clientY]:null);for(let T of["pointerup","pointercancel"])addEventListener(T,()=>Lt=null);Jn.addEventListener("pointermove",T=>{Lt&&(jt.turn(T.clientX-Lt[0],T.clientY-Lt[1]),Lt=[T.clientX,T.clientY]),T.pointerType==="mouse"&&(pt(ee||Qt==="globe"?null:bt(T),T),Jn.classList.toggle("over",!!ne||pe<0))}),Jn.addEventListener("pointerleave",()=>pt(null));let de=!0,Jt=0,Ot=0;for(let T of Object.values(X))Object.assign(T,{pop:0,wait:0,want:!1});t.fog.near=60,wt(),new IntersectionObserver(([T])=>de=T.isIntersecting).observe(On),new ResizeObserver(wt).observe(On);let fe=T=>T*T*(3-2*T),Oe=T=>1+2.7*Math.pow(T-1,3)+1.7*Math.pow(T-1,2);Yn.setAnimationLoop(T=>{let z=Math.min(.05,(T-Jt)/1e3);if(Jt=T,!(!de||document.hidden||document.querySelector("dialog[open]"))){if(Oi||(Ot+=z),ae.scene=Qt==="globe"?jt.scene:t,ae.camera=Qt==="globe"?jt.camera:e,Qt==="globe"){!v&&!On.classList.contains("loading")&&(v=!0,pe<0&&jt.to("name",()=>Yn.compileAsync(t,e))),jt.frame(z),Zt.render(),On.dataset.ready="true";return}M.forEach(H=>H(Ot+4));for(let[H,B]of Object.entries(X)){B.wait>0?B.wait-=z:B.pop=Oi?+B.want:je.clamp(B.pop+(B.want?z/.75:-z/.4),0,1);let q=B.want?Oe(B.pop):B.pop*B.pop;B.g.visible=q>.01,B.g.scale.set(.7+.3*q,Math.max(.01,q),.7+.3*q),B.lift+=((H===ne||pe>=At&&pe<Ut&&H===Ce()?1:0)-B.lift)*Math.min(1,z*9),B.ring.material.opacity=B.lift}for(let H of j){let B=H.userData;B.size+=((gt(H)?1:0)-B.size)*Math.min(1,z*7),H.visible=B.size>.02,H.scale.setScalar(Math.max(.01,B.size))}if(ee){let{v:H}=ee;ee.t=Math.min(1,ee.t+z/ee.time);let B=fe(ee.t);vt.target.lerpVectors(ee.from,H.to,fe(Math.min(1,ee.t*1.35))),e.position.lerpVectors(ee.a,H.pos,B),ee.walk&&(e.position.y+=Math.sin(ee.t*ee.time*9)*.06*Math.sin(ee.t*Math.PI)),e.fov=je.lerp(ee.f0,H.fov,B),St.lerpVectors(ee.s0,H.shift,B),e.setViewOffset(oe,F,St.x,St.y,oe,F),e.lookAt(vt.target),ee.t===1&&D()}else vt.update();Zt.render(),On.dataset.ready="true"}})}});nx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
