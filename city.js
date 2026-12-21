(()=>{var ke=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Df=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ff(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fd(){let i=Rr("canvas");return i.style.display="block",i}function Ir(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function pd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=pd(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=pd(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ii(...i){let t=i.join(" ");t in qh||(qh[t]=!0,ee(...i))}function md(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function dh(i,t){return(i%t+t)%t}function Bf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Of(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function kf(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function zf(i,t=1){return t-Math.abs(dh(i,t*2)-t)}function Hf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Vf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Gf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Wf(i,t){return i+Math.random()*(t-i)}function qf(i){return i*(.5-Math.random())}function Xf(i){i!==void 0&&(Xh=i);let t=Xh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function jf(i){return i*Sr}function Jf(i){return i*Vs}function Yf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Kf(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Qf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),f=r((t-n)/2),d=a((t-n)/2),u=r((n-t)/2),m=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*f,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*f,o*c);break;case"ZXZ":i.set(l*f,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*m,l*u,o*c);break;case"YXY":i.set(l*u,o*h,l*m,o*c);break;case"ZYZ":i.set(l*m,l*u,o*h,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ol(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ph(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ol(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function Zf(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ci?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:Jh,fromXYZ:Yh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Jh,fromXYZ:Yh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),i}function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function cc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function pc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Sc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function su(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function mp(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ji,o),l===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(to);return c<e.near||c>e.far?null:{distance:c,point:to.clone(),object:i}}function eo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ja),i.getVertexAttribute("position",l,Ja),i.getVertexAttribute("position",c,Ya);let h=mp(i,t,e,n,ja,Ja,Ya,hu);if(h){let f=new I;Dr.getBarycoord(hu,ja,Ja,Ya,f),s&&(i.getVertexAttribute("uv",o,Ka),i.getVertexAttribute("uv",l,Qa),i.getVertexAttribute("uv",c,Za),h.uv=new rt().addScaledVector(Ka,f.x).addScaledVector(Qa,f.y).addScaledVector(Za,f.z)),r&&(i.getVertexAttribute("uv1",o,Ka),i.getVertexAttribute("uv1",l,Qa),i.getVertexAttribute("uv1",c,Za),h.uv1=new rt().addScaledVector(Ka,f.x).addScaledVector(Qa,f.y).addScaledVector(Za,f.z)),a&&(i.getVertexAttribute("normal",o,ou),i.getVertexAttribute("normal",l,lu),i.getVertexAttribute("normal",c,cu),h.normal=new I().addScaledVector(ou,f.x).addScaledVector(lu,f.y).addScaledVector(cu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};Dr.getNormal(ja,Ja,Ya,d.normal),h.face=d,h.barycoord=f}return h}function so(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Lo.fromBufferAttribute(o,s),Do.fromBufferAttribute(o,r),e.distanceSqToSegment(Lo,Do,Cc,fu)>n)return;Cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cc);if(!(c<t.near||c>t.far))return{distance:c,point:fu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function Au(i,t,e,n,s,r,a){let o=Oc.distanceSqToPoint(i);if(o<e){let l=new I;Oc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function mh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function vu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Ap(i,t){let e=1-i;return e*e*t}function _p(i,t){return 2*(1-i)*i*t}function xp(i,t){return i*i*t}function Mr(i,t,e,n){return Ap(i,t)+_p(i,e)+xp(i,n)}function vp(i,t){let e=1-i;return e*e*e*t}function yp(i,t){let e=1-i;return 3*e*e*i*t}function Sp(i,t){return 3*(1-i)*i*i*t}function bp(i,t){return i*i*i*t}function Er(i,t,e,n,s){return vp(i,t)+yp(i,e)+Sp(i,n)+bp(i,s)}function Mp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=_d(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Rp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<o&&(o=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Jr(r,a,e,o,l,c,0),a}function _d(i,t,e,n,s){let r;if(s===zp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=yu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=yu(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(Kr(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Up(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wp(i,n,s,r):Ep(i)){t.push(l.i,i.i,c.i),Kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Tp(us(i),t),Jr(i,t,e,n,s,r,2)):a===2&&Cp(i,t,e,n,s,r):Jr(us(i),t,e,n,s,r,1);break}}}function Ep(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&yr(s,o,r,l,a,c,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function wp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),m=Math.min(h,f,d),_=Math.max(o,l,c),p=Math.max(h,f,d),g=kc(u,m,t,e,n),x=kc(_,p,t,e,n),E=i.prevZ,y=i.nextZ;for(;E&&E.z>=g&&y&&y.z<=x;){if(E.x>=u&&E.x<=_&&E.y>=m&&E.y<=p&&E!==s&&E!==a&&yr(o,h,l,f,c,d,E.x,E.y)&&Ue(E.prev,E,E.next)>=0||(E=E.prevZ,y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&yr(o,h,l,f,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;E&&E.z>=g;){if(E.x>=u&&E.x<=_&&E.y>=m&&E.y<=p&&E!==s&&E!==a&&yr(o,h,l,f,c,d,E.x,E.y)&&Ue(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&yr(o,h,l,f,c,d,y.x,y.y)&&Ue(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Tp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ks(n,s)&&vd(n,e,e.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function Cp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Bp(a,o)){let l=yd(a,o);a=us(a,a.next),l=us(l,l.next),Jr(a,t,e,n,s,r,0),Jr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=_d(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Fp(c))}s.sort(Ip);for(let r=0;r<s.length;r++)e=Pp(s[r],e);return e}function Ip(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Pp(i,t){let e=Lp(i,t);if(!e)return t;let n=yd(e,i);return us(n,n.next),us(e,e.next)}function Lp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,e))return e;do{if(Ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&xd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Yr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Dp(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Dp(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Up(i,t,e,n){let s=i;do s.z===0&&(s.z=kc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Np(s)}function Np(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function kc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function xd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&xd(i,t,e,n,s,r,a,o)}function Bp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Op(i,t)&&(Yr(i,t)&&Yr(t,i)&&kp(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Ks(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function vd(i,t,e,n){let s=lo(Ue(i,t,e)),r=lo(Ue(i,t,n)),a=lo(Ue(e,n,i)),o=lo(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&oo(i,e,t)||r===0&&oo(i,n,t)||a===0&&oo(e,i,n)||o===0&&oo(e,t,n))}function oo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function lo(i){return i>0?1:i<0?-1:0}function Op(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&vd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function kp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function yd(i,t){let e=zc(i.i,i.x,i.y),n=zc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function yu(i,t,e,n){let s=zc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function zc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Su(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function bu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Vp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Mu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ln(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function gh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}function Ds(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function co(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Sd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Sd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Jp(){this._document.hidden===!1&&this.reset()}function Du(i,t){return i.distance-t.distance}function Wc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Wc(r[a],t,e,!0)}}function xh(i,t,e,n){let s=rm(n);switch(e){case sh:return i*t;case ah:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case Yi:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case rh:return i*t*3/s.components*s.byteLength;case Zn:return i*t*4/s.components*s.byteLength;case al:return i*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:case hl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(t,8)/2;case ul:case dl:case pl:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case ba:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ul:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rm(i){switch(i){case vn:case th:return{byteLength:1,components:1};case sr:case eh:case Qe:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Qn:case el:case zn:return{byteLength:4,components:1};case nh:case ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var qi,Xi,Nu,Xc,Fu,fs,Bu,nr,ji,Ke,kn,wi,ir,ps,jc,Jc,Ou,ms,ku,zu,Hu,Vu,Gu,Wu,qu,Xu,Yc,Kc,ju,Ju,Yu,Ku,Qu,Zu,$u,td,ed,Ao,_o,xo,ks,vo,yo,So,bo,Qc,nd,id,ai,ua,da,fa,gs,pa,ma,ga,Zc,Ti,Ji,Aa,_a,os,ni,Mo,Ne,tl,$c,Ye,sd,As,vn,th,eh,sr,el,Qn,zn,Qe,nl,il,_s,nh,ih,sh,rh,Zn,si,oi,ah,sl,Yi,rl,al,xa,va,ya,Sa,ol,ll,cl,hl,ul,dl,fl,pl,ml,ba,gl,Al,_l,xl,vl,yl,Sl,bl,Ml,El,wl,Tl,Cl,Rl,Il,Pl,Ll,Dl,Ul,Nl,Ma,Fl,wr,Eo,mo,Uc,Nc,Fc,Bc,rd,Bl,ad,Ci,fn,Tr,Cr,ye,go,od,ld,cd,hd,oh,ud,dd,lh,ch,hh,uh,Bn,zs,Nf,qh,Hs,gd,Jn,sn,Xh,Sr,Vs,gn,rt,Cn,I,oc,jh,ce,lc,Jh,Yh,ge,bs,wo,$f,Gs,tp,hc,pn,be,To,Ge,Pr,Co,Se,Ms,Gn,ep,np,Di,Fa,En,Kh,Qh,xi,Ws,ip,Zh,Es,fi,Ba,gr,sp,rp,$h,tu,eu,nu,ap,ws,uc,dc,fc,on,jn,op,qs,Ad,Wn,es,ne,rn,Lr,ls,qn,pi,mc,mi,Ts,Cs,iu,gc,Ac,_c,xc,vc,yc,Dr,Rn,gi,Xn,Oa,Rs,Is,Ps,Ui,Ni,ns,Ar,ka,za,is,lp,He,Ha,cp,Tn,Ur,Nr,oe,hp,_r,bc,On,up,Fn,Mc,Ls,wn,xr,ti,Va,Ga,Ce,Ro,dn,Yn,Ec,dp,fp,an,pp,ri,Ai,wc,Wa,qa,vi,Oe,ru,ss,Xa,au,ja,Ja,Ya,ou,lu,cu,Ka,Qa,Za,Tc,$a,hu,to,ze,Io,rs,gp,no,Bi,uu,Po,yi,Lo,Do,du,vr,io,Cc,fu,Uo,pu,mu,Oi,Xs,gu,Oc,ro,ao,Fr,Br,cs,Si,Or,kr,ki,js,hs,zr,Hr,In,Js,No,_u,xu,Rc,Ic,Pc,Ys,Vr,Fo,Gr,Bo,Wr,qr,Xr,Oo,ko,jr,bi,Hc,as,zi,Hp,Qs,Qr,Zr,mn,Zs,Mi,Ei,$r,ta,Hn,Wp,qp,Fe,$s,Kn,zo,Ho,Hi,Vo,Go,Wo,qo,Pn,Vi,Xo,jo,Jo,ea,Gi,Yo,Ko,bd,Qo,na,ia,Lc,Cu,Ru,Zo,ho,uo,ei,sa,Fi,Iu,Pu,Je,ds,Vc,ra,aa,Wi,Us,Ns,tr,$o,oa,Ah,Yp,_h,Kp,Qp,Zp,$p,tm,em,nm,fo,Gc,Le,S_,Lu,la,er,qc,Uu,po,Fs,Bs,Dc,im,sm,ca,ha,vh=ke(()=>{qi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Xi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nu=0,Xc=1,Fu=2,fs=1,Bu=2,nr=3,ji=0,Ke=1,kn=2,wi=0,ir=1,ps=2,jc=3,Jc=4,Ou=5,ms=100,ku=101,zu=102,Hu=103,Vu=104,Gu=200,Wu=201,qu=202,Xu=203,Yc=204,Kc=205,ju=206,Ju=207,Yu=208,Ku=209,Qu=210,Zu=211,$u=212,td=213,ed=214,Ao=0,_o=1,xo=2,ks=3,vo=4,yo=5,So=6,bo=7,Qc=0,nd=1,id=2,ai=0,ua=1,da=2,fa=3,gs=4,pa=5,ma=6,ga=7,Zc=300,Ti=301,Ji=302,Aa=303,_a=304,os=1e3,ni=1001,Mo=1002,Ne=1003,tl=1004,$c=1005,Ye=1006,sd=1007,As=1008,vn=1009,th=1010,eh=1011,sr=1012,el=1013,Qn=1014,zn=1015,Qe=1016,nl=1017,il=1018,_s=1020,nh=35902,ih=35899,sh=1021,rh=1022,Zn=1023,si=1026,oi=1027,ah=1028,sl=1029,Yi=1030,rl=1031,al=1033,xa=33776,va=33777,ya=33778,Sa=33779,ol=35840,ll=35841,cl=35842,hl=35843,ul=36196,dl=37492,fl=37496,pl=37488,ml=37489,ba=37490,gl=37491,Al=37808,_l=37809,xl=37810,vl=37811,yl=37812,Sl=37813,bl=37814,Ml=37815,El=37816,wl=37817,Tl=37818,Cl=37819,Rl=37820,Il=37821,Pl=36492,Ll=36494,Dl=36495,Ul=36283,Nl=36284,Ma=36285,Fl=36286,wr=2300,Eo=2301,mo=2302,Uc=2303,Nc=2400,Fc=2401,Bc=2402,rd=3200,Bl=0,ad=1,Ci="",fn="srgb",Tr="srgb-linear",Cr="linear",ye="srgb",go=7680,od=519,ld=512,cd=513,hd=514,oh=515,ud=516,dd=517,lh=518,ch=519,hh=35044,uh="300 es",Bn=2e3,zs=2001;Nf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Nf.Float16Array=Float16Array);qh={},Hs=null;gd={[Ao]:Ao,[xo]:So,[vo]:vo,[ks]:yo,[_o]:_o,[So]:xo,[bo]:bo,[yo]:ks},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Xh=1234567,Sr=Math.PI/180,Vs=180/Math.PI;gn={DEG2RAD:Sr,RAD2DEG:Vs,generateUUID:Ri,clamp:ae,euclideanModulo:dh,mapLinear:Bf,inverseLerp:Of,lerp:br,damp:kf,pingpong:zf,smoothstep:Hf,smootherstep:Vf,randInt:Gf,randFloat:Wf,randFloatSpread:qf,seededRandom:Xf,degToRad:jf,radToDeg:Jf,isPowerOfTwo:Yf,ceilPowerOfTwo:Kf,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:Qf,normalize:ph,denormalize:fh},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],m=r[a+2],_=r[a+3];if(f!==_||l!==d||c!==u||h!==m){let p=l*d+c*u+h*m+f*_;p<0&&(d=-d,u=-u,m=-m,_=-_,p=-p);let g=1-o;if(p<.9995){let x=Math.acos(p),E=Math.sin(x);g=Math.sin(g*x)/E,o=Math.sin(o*x)/E,l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+_*o}else{l=l*g+d*o,c=c*g+u*o,h=h*g+m*o,f=f*g+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-o*u,t[e+2]=c*m+h*u+o*d-l*f,t[e+3]=h*m-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return oc.copy(this).projectOnVector(t),this.sub(oc)}reflect(t){return this.sub(oc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},oc=new I,jh=new Cn,ce=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],p=s[3],g=s[6],x=s[1],E=s[4],y=s[7],C=s[2],M=s[5],A=s[8];return r[0]=a*_+o*x+l*C,r[3]=a*p+o*E+l*M,r[6]=a*g+o*y+l*A,r[1]=c*_+h*x+f*C,r[4]=c*p+h*E+f*M,r[7]=c*g+h*y+f*A,r[2]=d*_+u*x+m*C,r[5]=d*p+u*E+m*M,r[8]=d*g+u*y+m*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ii("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(lc.makeScale(t,e)),this}rotate(t){return ii("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(lc.makeRotation(-t)),this}translate(t,e){return ii("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(lc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},lc=new ce,Jh=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yh=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ge=Zf();wo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{bs===void 0&&(bs=Rr("canvas")),bs.width=t.width,bs.height=t.height;let s=bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(cc(s[a].image)):r.push(cc(s[a]))}else r=cc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};tp=0,hc=new I,pn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ni,s=ni,r=Ye,a=As,o=Zn,l=vn,c=i.DEFAULT_ANISOTROPY,h=Ci){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tp++}),this.uuid=Ri(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hc).x}get height(){return this.source.getSize(hc).y}get depth(){return this.source.getSize(hc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case os:t.x=t.x-Math.floor(t.x);break;case ni:t.x=t.x<0?0:1;break;case Mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case os:t.y=t.y-Math.floor(t.y);break;case ni:t.y=t.y<0?0:1;break;case Mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Zc;pn.DEFAULT_ANISOTROPY=1;be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],p=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+p)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,y=(u+1)/2,C=(g+1)/2,M=(h+d)/4,A=(f+_)/4,b=(m+p)/4;return E>y&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=A/n):y>C?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((p-m)*(p-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},To=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends To{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Co=class extends pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ni,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,m,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,_,p)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,m,_,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=m,g[11]=_,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ms.setFromMatrixColumn(t,0).length(),r=1/Ms.setFromMatrixColumn(t,1).length(),a=1/Ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=m+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d+_*o,e[4]=m*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-m,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d-_*o,e[4]=-a*f,e[8]=m+u*o,e[1]=u+m*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,m=o*h,_=o*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){let d=a*l,u=a*c,m=o*l,_=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=a*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=o*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ep,t,np)}lookAt(t,e,n){let s=this.elements;return En.subVectors(t,e),En.lengthSq()===0&&(En.z=1),En.normalize(),Di.crossVectors(n,En),Di.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Di.crossVectors(n,En)),Di.normalize(),Fa.crossVectors(En,Di),s[0]=Di.x,s[4]=Fa.x,s[8]=En.x,s[1]=Di.y,s[5]=Fa.y,s[9]=En.y,s[2]=Di.z,s[6]=Fa.z,s[10]=En.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],p=n[10],g=n[14],x=n[3],E=n[7],y=n[11],C=n[15],M=s[0],A=s[4],b=s[8],L=s[12],R=s[1],O=s[5],H=s[9],F=s[13],z=s[2],V=s[6],J=s[10],W=s[14],ct=s[3],Q=s[7],at=s[11],vt=s[15];return r[0]=a*M+o*R+l*z+c*ct,r[4]=a*A+o*O+l*V+c*Q,r[8]=a*b+o*H+l*J+c*at,r[12]=a*L+o*F+l*W+c*vt,r[1]=h*M+f*R+d*z+u*ct,r[5]=h*A+f*O+d*V+u*Q,r[9]=h*b+f*H+d*J+u*at,r[13]=h*L+f*F+d*W+u*vt,r[2]=m*M+_*R+p*z+g*ct,r[6]=m*A+_*O+p*V+g*Q,r[10]=m*b+_*H+p*J+g*at,r[14]=m*L+_*F+p*W+g*vt,r[3]=x*M+E*R+y*z+C*ct,r[7]=x*A+E*O+y*V+C*Q,r[11]=x*b+E*H+y*J+C*at,r[15]=x*L+E*F+y*W+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],p=t[11],g=t[15],x=l*u-c*d,E=o*u-c*f,y=o*d-l*f,C=a*u-c*h,M=a*d-l*h,A=a*f-o*h;return e*(_*x-p*E+g*y)-n*(m*x-p*C+g*M)+s*(m*E-_*C+g*A)-r*(m*y-_*M+p*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],p=t[14],g=t[15],x=e*o-n*a,E=e*l-s*a,y=e*c-r*a,C=n*l-s*o,M=n*c-r*o,A=s*c-r*l,b=h*_-f*m,L=h*p-d*m,R=h*g-u*m,O=f*p-d*_,H=f*g-u*_,F=d*g-u*p,z=x*F-E*H+y*O+C*R-M*L+A*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(o*F-l*H+c*O)*V,t[1]=(s*H-n*F-r*O)*V,t[2]=(_*A-p*M+g*C)*V,t[3]=(d*M-f*A-u*C)*V,t[4]=(l*R-a*F-c*L)*V,t[5]=(e*F-s*R+r*L)*V,t[6]=(p*y-m*A-g*E)*V,t[7]=(h*A-d*y+u*E)*V,t[8]=(a*H-o*R+c*b)*V,t[9]=(n*R-e*H-r*b)*V,t[10]=(m*M-_*y+g*x)*V,t[11]=(f*y-h*M-u*x)*V,t[12]=(o*L-a*O-l*b)*V,t[13]=(e*O-n*L+s*b)*V,t[14]=(_*E-m*C-p*x)*V,t[15]=(h*C-f*E+d*x)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,m=r*f,_=a*h,p=a*f,g=o*f,x=l*c,E=l*h,y=l*f,C=n.x,M=n.y,A=n.z;return s[0]=(1-(_+g))*C,s[1]=(u+y)*C,s[2]=(m-E)*C,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+g))*M,s[6]=(p+x)*M,s[7]=0,s[8]=(m+E)*A,s[9]=(p-x)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ms.set(s[0],s[1],s[2]).length(),o=Ms.set(s[4],s[5],s[6]).length(),l=Ms.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,f=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=f,Gn.elements[9]*=f,Gn.elements[10]*=f,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,_;if(l)m=r/(a-r),_=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===zs)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,_;if(l)m=1/(a-r),_=a/(a-r);else if(o===Bn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===zs)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ms=new I,Gn=new Se,ep=new I(0,0,0),np=new I(1,1,1),Di=new I,Fa=new I,En=new I,Kh=new Se,Qh=new Cn,xi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Kh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Kh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qh.setFromEuler(this),this.setFromQuaternion(Qh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";Ws=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ip=0,Zh=new I,Es=new Cn,fi=new Se,Ba=new I,gr=new I,sp=new I,rp=new Cn,$h=new I(1,0,0),tu=new I(0,1,0),eu=new I(0,0,1),nu={type:"added"},ap={type:"removed"},ws={type:"childadded",child:null},uc={type:"childremoved",child:null},dc=!0,fc=!0,on=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new xi,n=new Cn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ce}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=dc,this.matrixWorldAutoUpdate=fc,this.matrixWorldNeedsUpdate=!1,this.layers=new Ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.multiply(Es),this}rotateOnWorldAxis(t,e){return Es.setFromAxisAngle(t,e),this.quaternion.premultiply(Es),this}rotateX(t){return this.rotateOnAxis($h,t)}rotateY(t){return this.rotateOnAxis(tu,t)}rotateZ(t){return this.rotateOnAxis(eu,t)}translateOnAxis(t,e){return Zh.copy(t).applyQuaternion(this.quaternion),this.position.add(Zh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($h,t)}translateY(t){return this.translateOnAxis(tu,t)}translateZ(t){return this.translateOnAxis(eu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ba.copy(t):Ba.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fi.lookAt(gr,Ba,this.up):fi.lookAt(Ba,gr,this.up),this.quaternion.setFromRotationMatrix(fi),s&&(fi.extractRotation(s.matrixWorld),Es.setFromRotationMatrix(fi),this.quaternion.premultiply(Es.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nu),ws.child=t,this.dispatchEvent(ws),ws.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ap),uc.child=t,this.dispatchEvent(uc),uc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nu),ws.child=t,this.dispatchEvent(ws),ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,sp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),dc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ii('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),fc=t}};on.DEFAULT_UP=new I(0,1,0);jn=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},op={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),g=this._getHandJoint(c,_);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(op)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},es={h:0,s:0,l:0};ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=dh(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pc(a,r,t+1/3),this.g=pc(a,r,t),this.b=pc(a,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=fn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fn){let n=Ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fn){return ge.workingToColorSpace(rn.copy(this),t),Math.round(ae(rn.r*255,0,255))*65536+Math.round(ae(rn.g*255,0,255))*256+Math.round(ae(rn.b*255,0,255))}getHexString(t=fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(rn.copy(this),e);let n=rn.r,s=rn.g,r=rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=fn){ge.workingToColorSpace(rn.copy(this),t);let e=rn.r,n=rn.g,s=rn.b;return t!==fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(es),Wn.s===0&&(Wn.h=es.h),es.s===0&&(es.h=Wn.h);let n=br(Wn.h,es.h,e),s=br(Wn.s,es.s,e),r=br(Wn.l,es.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new ne;ne.NAMES=Ad;Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ls=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new I,pi=new I,mc=new I,mi=new I,Ts=new I,Cs=new I,iu=new I,gc=new I,Ac=new I,_c=new I,xc=new be,vc=new be,yc=new be,Dr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),pi.subVectors(n,e),mc.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(pi),l=qn.dot(mc),c=pi.dot(pi),h=pi.dot(mc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,mi)===null?!1:mi.x>=0&&mi.y>=0&&mi.x+mi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,mi.x),l.addScaledVector(a,mi.y),l.addScaledVector(o,mi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),vc.setScalar(0),yc.setScalar(0),xc.fromBufferAttribute(t,e),vc.fromBufferAttribute(t,n),yc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(yc,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),pi.subVectors(t,e),qn.cross(pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),pi.subVectors(this.a,this.b),qn.cross(pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ts.subVectors(s,n),Cs.subVectors(r,n),gc.subVectors(t,n);let l=Ts.dot(gc),c=Cs.dot(gc);if(l<=0&&c<=0)return e.copy(n);Ac.subVectors(t,s);let h=Ts.dot(Ac),f=Cs.dot(Ac);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Ts,a);_c.subVectors(t,r);let u=Ts.dot(_c),m=Cs.dot(_c);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Cs,o);let p=h*m-u*f;if(p<=0&&f-h>=0&&u-m>=0)return iu.subVectors(r,s),o=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(iu,o);let g=1/(p+_+d);return a=_*g,o=d*g,e.copy(n).addScaledVector(Ts,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Rn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Oa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Oa.copy(n.boundingBox)),Oa.applyMatrix4(t.matrixWorld),this.union(Oa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),ka.subVectors(this.max,Ar),Rs.subVectors(t.a,Ar),Is.subVectors(t.b,Ar),Ps.subVectors(t.c,Ar),!Sc(lp,Rs,Is,Ps,ka)))return!1;Ui.subVectors(Is,Rs),Ni.subVectors(Ps,Is),ns.subVectors(Rs,Ps);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-ns.z,ns.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,ns.z,0,-ns.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-ns.y,ns.x,0];return Sc(e,Rs,Is,Ps,ka)?(za.crossVectors(Ui,Ni),e=[za.x,za.y,za.z],Sc(e,Rs,Is,Ps,ka)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gi=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,Oa=new Rn,Rs=new I,Is=new I,Ps=new I,Ui=new I,Ni=new I,ns=new I,Ar=new I,ka=new I,za=new I,is=new I,lp=[1,0,0,0,1,0,0,0,1];He=new I,Ha=new rt,cp=0,Tn=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?Ol(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ph(t,this.array)}},Ur=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Nr=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},oe=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},hp=new Rn,_r=new I,bc=new I,On=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(bc)),this.expandByPoint(_r.copy(t.center).sub(bc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},up=0,Fn=new Se,Mc=new on,Ls=new I,wn=new Rn,xr=new Rn,ti=new I,Va=new I,Ga=new I,Ce=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uf(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ce().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Mc.lookAt(t),Mc.updateMatrix(),this.applyMatrix4(Mc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wn.setFromBufferAttribute(r),this.morphTargetsRelative?(Va.addVectors(this.boundingBox.min,wn.min),Ga.addVectors(this.boundingBox.max,wn.max),this.boundingBox.expandByPoint(Va),this.boundingBox.expandByPoint(Ga)):(this.boundingBox.expandByPoint(wn.min),this.boundingBox.expandByPoint(wn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(wn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Va.addVectors(wn.min,xr.min),Ga.addVectors(wn.max,xr.max),wn.expandByPoint(Va),wn.expandByPoint(Ga)):(wn.expandByPoint(xr.min),wn.expandByPoint(xr.max))}wn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ti));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ti.fromBufferAttribute(o,c),l&&(Ls.fromBufferAttribute(t,c),ti.add(Ls)),s=Math.max(s,n.distanceToSquared(ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let h=new I,f=new I,d=new I,u=new rt,m=new rt,_=new rt,p=new I,g=new I;function x(L,R,O){c[L]=c[R]=c[O]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,O),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,O),f.sub(h),d.sub(h),m.sub(u),_.sub(u);let H=1/(m.x*_.y-_.x*m.y);isFinite(H)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(H),g.copy(d).multiplyScalar(m.x).addScaledVector(f,-_.x).multiplyScalar(H),o[L].add(p),o[R].add(p),o[O].add(p),l[L].add(g),l[R].add(g),l[O].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,R=E.length;L<R;++L){let O=E[L],H=O.start,F=O.count;for(let z=H,V=Math.min(t.count,H+F);z<V;z+=3)x(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new I,C=new I,M=new I,A=new I;function b(L){M.fromBufferAttribute(s,L),A.copy(M);let R=o[L];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(A.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(A,y).normalize()),C.crossVectors(A,R);let H=C.dot(l[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,H)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,f=new I;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ti.fromBufferAttribute(t,e),ti.normalize(),t.setXYZ(e,ti.x,ti.y,ti.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let g=0;g<h;g++)d[m++]=c[u++]}return new Tn(d,h,f)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=hh,this.updateRanges=[],this.version=0,this.uuid=Ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=su(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=su(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};dn=new I,Yn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ol(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):fh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ph(t,this.data.array)}},Ec=new I,dp=new I,fp=new ce,an=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ec.subVectors(n,e).cross(dp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pp=0,ri=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ri(),this.name="",this.type="Material",this.blending=ir,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=Kc,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new an().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ai=new I,wc=new I,Wa=new I,qa=new I,vi=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ai.copy(this.origin).addScaledVector(this.direction,e),Ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Wa.copy(e).sub(t).normalize(),qa.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wa),o=qa.dot(this.direction),l=-qa.dot(Wa),c=qa.lengthSq(),h=Math.abs(1-a*a),f,d,u,m;if(h>0)if(f=a*l-o,d=a*o-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wc).addScaledVector(Wa,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ai.subVectors(t.center,this.origin);let n=Ai.dot(this.direction),s=Ai.dot(Ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,m=e.x-a.x,_=e.y-a.y,p=e.z-a.z,g=n.x-a.x,x=n.y-a.y,E=n.z-a.z,y=Math.abs(l),C=Math.abs(c),M=Math.abs(h),A,b,L,R,O,H,F,z,V,J,W,ct;if(y>=C&&y>=M?(L=l,H=f,V=m,ct=g,l>=0?(A=c,b=h,R=d,O=u,F=_,z=p,J=x,W=E):(A=h,b=c,R=u,O=d,F=p,z=_,J=E,W=x)):C>=M?(L=c,H=d,V=_,ct=x,c>=0?(A=h,b=l,R=u,O=f,F=p,z=m,J=E,W=g):(A=l,b=h,R=f,O=u,F=m,z=p,J=g,W=E)):(L=h,H=u,V=p,ct=E,h>=0?(A=l,b=c,R=f,O=d,F=m,z=_,J=g,W=x):(A=c,b=l,R=d,O=f,F=_,z=m,J=x,W=g)),L===0)return null;let Q=A/L,at=b/L,vt=1/L,Ut=R-Q*H,se=O-at*H,nt=F-Q*V,Ct=z-at*V,kt=J-Q*ct,st=W-at*ct,ot=kt*Ct-st*nt,ht=Ut*st-se*kt,Wt=nt*se-Ct*Ut;if(s){if(ot<0||ht<0||Wt<0)return null}else if((ot<0||ht<0||Wt<0)&&(ot>0||ht>0||Wt>0))return null;let Nt=ot+ht+Wt;if(Nt===0)return null;let Gt=vt*(ot*H+ht*V+Wt*ct);return(Nt>0?Gt<0:Gt>0)?null:this.at(Gt/Nt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ru=new Se,ss=new vi,Xa=new On,au=new I,ja=new I,Ja=new I,Ya=new I,ou=new I,lu=new I,cu=new I,Ka=new rt,Qa=new rt,Za=new rt,Tc=new be,$a=new be,hu=new I,to=new I,ze=class extends on{constructor(t=new Ce,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$a.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Tc.fromBufferAttribute(a[c],e),o?$a.addScaledVector(Tc,f):$a.addScaledVector(Tc.sub(n),f))}n.add($a)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xa.copy(n.boundingSphere),Xa.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(Xa.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Xa,au)===null||ss.origin.distanceToSquared(au)>(t.far-t.near)**2))&&(ru.copy(r).invert(),ss.copy(t.ray).applyMatrix4(ru),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,u.start),E=Math.min(o.count,Math.min(p.start+p.count,u.start+u.count));for(let y=x,C=E;y<C;y+=3){let M=o.getX(y),A=o.getX(y+1),b=o.getX(y+2);s=eo(this,g,t,n,c,h,f,M,A,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let x=o.getX(p),E=o.getX(p+1),y=o.getX(p+2);s=eo(this,a,t,n,c,h,f,x,E,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){let p=d[m],g=a[p.materialIndex],x=Math.max(p.start,u.start),E=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=x,C=E;y<C;y+=3){let M=y,A=y+1,b=y+2;s=eo(this,g,t,n,c,h,f,M,A,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=m,g=_;p<g;p+=3){let x=p,E=p+1,y=p+2;s=eo(this,a,t,n,c,h,f,x,E,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Io=class extends pn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rs=new On,gp=new rt(.5,.5),no=new I,Bi=class{constructor(t=new an,e=new an,n=new an,s=new an,r=new an,a=new an){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],_=r[9],p=r[10],g=r[11],x=r[12],E=r[13],y=r[14],C=r[15];if(s[0].setComponents(c-a,u-h,g-m,C-x).normalize(),s[1].setComponents(c+a,u+h,g+m,C+x).normalize(),s[2].setComponents(c+o,u+f,g+_,C+E).normalize(),s[3].setComponents(c-o,u-f,g-_,C-E).normalize(),n)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,u-d,g-p,C-y).normalize();else if(s[4].setComponents(c-l,u-d,g-p,C-y).normalize(),e===Bn)s[5].setComponents(c+l,u+d,g+p,C+y).normalize();else if(e===zs)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=gp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(no.x=s.normal.x>0?t.max.x:t.min.x,no.y=s.normal.y>0?t.max.y:t.min.y,no.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(no)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},uu=new Se,Po=class i{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];uu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(uu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},yi=class extends ri{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Lo=new I,Do=new I,du=new Se,vr=new vi,io=new On,Cc=new I,fu=new I,Uo=class extends on{constructor(t=new Ce,e=new yi){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Lo.fromBufferAttribute(e,s-1),Do.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Lo.distanceTo(Do);t.setAttribute("lineDistance",new oe(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(s),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;du.copy(s).invert(),vr.copy(t.ray).applyMatrix4(du);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let _=u,p=m-1;_<p;_+=c){let g=h.getX(_),x=h.getX(_+1),E=so(this,t,vr,l,g,x,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(m-1),p=h.getX(u),g=so(this,t,vr,l,_,p,m-1);g&&e.push(g)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=u,p=m-1;_<p;_+=c){let g=so(this,t,vr,l,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=so(this,t,vr,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};pu=new I,mu=new I,Oi=class extends Uo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)pu.fromBufferAttribute(e,s),mu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pu.distanceTo(mu);t.setAttribute("lineDistance",new oe(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Xs=class extends ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gu=new Se,Oc=new vi,ro=new On,ao=new I,Fr=class extends on{constructor(t=new Ce,e=new Xs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ro.copy(n.boundingSphere),ro.applyMatrix4(s),ro.radius+=r,t.ray.intersectsSphere(ro)===!1)return;gu.copy(s).invert(),Oc.copy(t.ray).applyMatrix4(gu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let m=d,_=u;m<_;m++){let p=c.getX(m);ao.fromBufferAttribute(f,p),Au(ao,p,l,s,t,e,this)}}else{let d=Math.max(0,a.start),u=Math.min(f.count,a.start+a.count);for(let m=d,_=u;m<_;m++)ao.fromBufferAttribute(f,m),Au(ao,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Br=class extends pn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cs=class extends pn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Si=class extends pn{constructor(t,e,n=Qn,s,r,a,o=Ne,l=Ne,c,h=si,f=1){if(h!==si&&h!==oi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends Si{constructor(t,e=Qn,n=Ti,s,r,a=Ne,o=Ne,l,c=si){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ki=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2));function m(_,p,g,x,E,y,C,M,A,b,L){let R=y/A,O=C/b,H=y/2,F=C/2,z=M/2,V=A+1,J=b+1,W=0,ct=0,Q=new I;for(let at=0;at<J;at++){let vt=at*O-F;for(let Ut=0;Ut<V;Ut++){let se=Ut*R-H;Q[_]=se*x,Q[p]=vt*E,Q[g]=z,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[p]=0,Q[g]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),f.push(Ut/A),f.push(1-at/b),W+=1}}for(let at=0;at<b;at++)for(let vt=0;vt<A;vt++){let Ut=d+vt+V*at,se=d+vt+V*(at+1),nt=d+(vt+1)+V*(at+1),Ct=d+(vt+1)+V*at;l.push(Ut,se,Ct),l.push(se,nt,Ct),ct+=6}o.addGroup(u,ct,L),u+=ct,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},js=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,_=[],p=n/2,g=0;x(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function x(){let y=new I,C=new I,M=0,A=(e-t)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,O=R*(e-t)+t;for(let H=0;H<=s;H++){let F=H/s,z=F*l+o,V=Math.sin(z),J=Math.cos(z);C.x=O*V,C.y=-R*n+p,C.z=O*J,f.push(C.x,C.y,C.z),y.set(V,A,J).normalize(),d.push(y.x,y.y,y.z),u.push(F,1-R),L.push(m++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=_[L][b],O=_[L+1][b],H=_[L+1][b+1],F=_[L][b+1];(t>0||L!==0)&&(h.push(R,O,F),M+=3),(e>0||L!==r-1)&&(h.push(O,H,F),M+=3)}c.addGroup(g,M,0),g+=M}function E(y){let C=m,M=new rt,A=new I,b=0,L=y===!0?t:e,R=y===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,p*R,0),d.push(0,R,0),u.push(.5,.5),m++;let O=m;for(let H=0;H<=s;H++){let z=H/s*l+o,V=Math.cos(z),J=Math.sin(z);A.x=L*J,A.y=p*R,A.z=L*V,f.push(A.x,A.y,A.z),d.push(0,R,0),M.x=V*.5+.5,M.y=J*.5*R+.5,u.push(M.x,M.y),m++}for(let H=0;H<s;H++){let F=C+H,z=O+H;y===!0?h.push(z,z+1,F):h.push(z+1,z,F),b+=3}c.addGroup(g,b,y===!0?1:2),g+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class i extends hs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new I,y=new I,C=new I;for(let M=0;M<e.length;M+=3)u(e[M+0],E),u(e[M+1],y),u(e[M+2],C),l(E,y,C,x)}function l(x,E,y,C){let M=C+1,A=[];for(let b=0;b<=M;b++){A[b]=[];let L=x.clone().lerp(y,b/M),R=E.clone().lerp(y,b/M),O=M-b;for(let H=0;H<=O;H++)H===0&&b===M?A[b][H]=L:A[b][H]=L.clone().lerp(R,H/O)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let R=Math.floor(L/2);L%2===0?(d(A[b][R+1]),d(A[b+1][R]),d(A[b][R])):(d(A[b][R+1]),d(A[b+1][R+1]),d(A[b+1][R]))}}function c(x){let E=new I;for(let y=0;y<r.length;y+=3)E.x=r[y+0],E.y=r[y+1],E.z=r[y+2],E.normalize().multiplyScalar(x),r[y+0]=E.x,r[y+1]=E.y,r[y+2]=E.z}function h(){let x=new I;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let y=p(x)/2/Math.PI+.5,C=g(x)/Math.PI+.5;a.push(y,1-C)}m(),f()}function f(){for(let x=0;x<a.length;x+=6){let E=a[x+0],y=a[x+2],C=a[x+4],M=Math.max(E,y,C),A=Math.min(E,y,C);M>.9&&A<.1&&(E<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),C<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,E){let y=x*3;E.x=t[y+0],E.y=t[y+1],E.z=t[y+2]}function m(){let x=new I,E=new I,y=new I,C=new I,M=new rt,A=new rt,b=new rt;for(let L=0,R=0;L<r.length;L+=9,R+=6){x.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),M.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),C.copy(x).add(E).add(y).divideScalar(3);let O=p(C);_(M,R+0,x,O),_(A,R+2,E,O),_(b,R+4,y,O)}}function _(x,E,y,C){C<0&&x.x===1&&(a[E]=x.x-1),y.x===0&&y.z===0&&(a[E]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Se;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,m))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends In{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},No=class extends Js{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};_u=new I,xu=new I,Rc=new mh,Ic=new mh,Pc=new mh,Ys=class extends In{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(xu.subVectors(s[0],s[1]).add(s[0]),c=xu);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_u.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),p<1e-4&&(p=_),Rc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,_,p),Ic.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,_,p),Pc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,_,p)}else this.curveType==="catmullrom"&&(Rc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ic.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Pc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Rc.calc(l),Ic.calc(l),Pc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Vr=class extends In{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fo=class extends In{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y),Er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends In{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bo=class extends In{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends In{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends In{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends In{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(vu(o,l.x,c.x,h.x,f.x),vu(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:Ys,CubicBezierCurve:Vr,CubicBezierCurve3:Fo,EllipseCurve:Js,LineCurve:Gr,LineCurve3:Bo,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:qr,SplineCurve:Xr}),ko=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends ko{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wr(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Vr(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Js(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},bi=class extends jr{constructor(t){super(t),this.uuid=Ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new jr().fromJSON(s))}return this}};Hc=class{static triangulate(t,e,n=2){return Mp(t,e,n)}},as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Su(t),bu(n,t);let a=t.length;e.forEach(Su);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,bu(n,e[l]);let o=Hc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};zi=class i extends Ce{constructor(t=new bi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Hp,E,y=!1,C,M,A,b;if(g){E=g.getSpacedPoints(h),y=!0,d=!1;let et=g.isCatmullRomCurve3?g.closed:!1;C=g.computeFrenetFrames(h,et),M=new I,A=new I,b=new I}d||(p=0,u=0,m=0,_=0);let L=o.extractPoints(c),R=L.shape,O=L.holes;!as.isClockWise(R)&&(R=R.reverse());for(let et=0,At=O.length;et<At;et++){let gt=O[et];as.isClockWise(gt)&&(O[et]=gt.reverse())}function F(et){let gt=10000000000000001e-36,yt=et[0];for(let _t=1;_t<=et.length;_t++){let jt=_t%et.length,Ot=et[jt],Yt=Ot.x-yt.x,he=Ot.y-yt.y,_e=Yt*Yt+he*he,D=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(yt.x),Math.abs(yt.y)),Me=gt*D*D;if(_e<=Me){et.splice(jt,1),_t--;continue}yt=Ot}}F(R),O.forEach(F);let z=O.length,V=R;for(let et=0;et<z;et++){let At=O[et];R=R.concat(At)}function J(et,At,gt){return At||ie("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(At,gt)}let W=R.length;function ct(et,At,gt){let yt,_t,jt,Ot=et.x-At.x,Yt=et.y-At.y,he=gt.x-et.x,_e=gt.y-et.y,D=Ot*Ot+Yt*Yt,Me=Ot*_e-Yt*he;if(Math.abs(Me)>Number.EPSILON){let Zt=Math.sqrt(D),pe=Math.sqrt(he*he+_e*_e),ut=At.x-Yt/Zt,Te=At.y+Ot/Zt,Kt=gt.x-_e/pe,qt=gt.y+he/pe,T=((Kt-ut)*_e-(qt-Te)*he)/(Ot*_e-Yt*he);yt=ut+Ot*T-et.x,_t=Te+Yt*T-et.y;let v=yt*yt+_t*_t;if(v<=2)return new rt(yt,_t);jt=Math.sqrt(v/2)}else{let Zt=!1;Ot>Number.EPSILON?he>Number.EPSILON&&(Zt=!0):Ot<-Number.EPSILON?he<-Number.EPSILON&&(Zt=!0):Math.sign(Yt)===Math.sign(_e)&&(Zt=!0),Zt?(yt=-Yt,_t=Ot,jt=Math.sqrt(D)):(yt=Ot,_t=Yt,jt=Math.sqrt(D/2))}return new rt(yt/jt,_t/jt)}let Q=[];for(let et=0,At=V.length,gt=At-1,yt=et+1;et<At;et++,gt++,yt++)gt===At&&(gt=0),yt===At&&(yt=0),Q[et]=ct(V[et],V[gt],V[yt]);let at=[],vt,Ut=Q.concat();for(let et=0,At=z;et<At;et++){let gt=O[et];vt=[];for(let yt=0,_t=gt.length,jt=_t-1,Ot=yt+1;yt<_t;yt++,jt++,Ot++)jt===_t&&(jt=0),Ot===_t&&(Ot=0),vt[yt]=ct(gt[yt],gt[jt],gt[Ot]);at.push(vt),Ut=Ut.concat(vt)}let se;if(p===0)se=as.triangulateShape(V,O);else{let et=[],At=[];for(let gt=0;gt<p;gt++){let yt=gt/p,_t=u*Math.cos(yt*Math.PI/2),jt=m*Math.sin(yt*Math.PI/2)+_;for(let Ot=0,Yt=V.length;Ot<Yt;Ot++){let he=J(V[Ot],Q[Ot],jt);ht(he.x,he.y,-_t),yt===0&&et.push(he)}for(let Ot=0,Yt=z;Ot<Yt;Ot++){let he=O[Ot];vt=at[Ot];let _e=[];for(let D=0,Me=he.length;D<Me;D++){let Zt=J(he[D],vt[D],jt);ht(Zt.x,Zt.y,-_t),yt===0&&_e.push(Zt)}yt===0&&At.push(_e)}}se=as.triangulateShape(et,At)}let nt=se.length,Ct=m+_;for(let et=0;et<W;et++){let At=d?J(R[et],Ut[et],Ct):R[et];y?(A.copy(C.normals[0]).multiplyScalar(At.x),M.copy(C.binormals[0]).multiplyScalar(At.y),b.copy(E[0]).add(A).add(M),ht(b.x,b.y,b.z)):ht(At.x,At.y,0)}for(let et=1;et<=h;et++)for(let At=0;At<W;At++){let gt=d?J(R[At],Ut[At],Ct):R[At];y?(A.copy(C.normals[et]).multiplyScalar(gt.x),M.copy(C.binormals[et]).multiplyScalar(gt.y),b.copy(E[et]).add(A).add(M),ht(b.x,b.y,b.z)):ht(gt.x,gt.y,f/h*et)}for(let et=p-1;et>=0;et--){let At=et/p,gt=u*Math.cos(At*Math.PI/2),yt=m*Math.sin(At*Math.PI/2)+_;for(let _t=0,jt=V.length;_t<jt;_t++){let Ot=J(V[_t],Q[_t],yt);ht(Ot.x,Ot.y,f+gt)}for(let _t=0,jt=O.length;_t<jt;_t++){let Ot=O[_t];vt=at[_t];for(let Yt=0,he=Ot.length;Yt<he;Yt++){let _e=J(Ot[Yt],vt[Yt],yt);y?ht(_e.x,_e.y+E[h-1].y,E[h-1].x+gt):ht(_e.x,_e.y,f+gt)}}}kt(),st();function kt(){let et=s.length/3;if(d){let At=0,gt=W*At;for(let yt=0;yt<nt;yt++){let _t=se[yt];Wt(_t[2]+gt,_t[1]+gt,_t[0]+gt)}At=h+p*2,gt=W*At;for(let yt=0;yt<nt;yt++){let _t=se[yt];Wt(_t[0]+gt,_t[1]+gt,_t[2]+gt)}}else{for(let At=0;At<nt;At++){let gt=se[At];Wt(gt[2],gt[1],gt[0])}for(let At=0;At<nt;At++){let gt=se[At];Wt(gt[0]+W*h,gt[1]+W*h,gt[2]+W*h)}}n.addGroup(et,s.length/3-et,0)}function st(){let et=s.length/3,At=0;ot(V,At),At+=V.length;for(let gt=0,yt=O.length;gt<yt;gt++){let _t=O[gt];ot(_t,At),At+=_t.length}n.addGroup(et,s.length/3-et,1)}function ot(et,At){let gt=et.length;for(;--gt>=0;){let yt=gt,_t=gt-1;_t<0&&(_t=et.length-1);for(let jt=0,Ot=h+p*2;jt<Ot;jt++){let Yt=W*jt,he=W*(jt+1),_e=At+yt+Yt,D=At+_t+Yt,Me=At+_t+he,Zt=At+yt+he;Nt(_e,D,Me,Zt)}}}function ht(et,At,gt){l.push(et),l.push(At),l.push(gt)}function Wt(et,At,gt){Gt(et),Gt(At),Gt(gt);let yt=s.length/3,_t=x.generateTopUV(n,s,yt-3,yt-2,yt-1);Jt(_t[0]),Jt(_t[1]),Jt(_t[2])}function Nt(et,At,gt,yt){Gt(et),Gt(At),Gt(yt),Gt(At),Gt(gt),Gt(yt);let _t=s.length/3,jt=x.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Jt(jt[0]),Jt(jt[1]),Jt(jt[3]),Jt(jt[1]),Jt(jt[2]),Jt(jt[3])}function Gt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Jt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Vp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oo[s.type]().fromJSON(s)),new i(n,t.options)}},Hp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-f),new rt(d,1-m),new rt(_,1-g)]:[new rt(o,1-l),new rt(h,1-f),new rt(u,1-m),new rt(p,1-g)]}};Qs=class i extends Hr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Qr=class i extends Ce{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,f=new I,d=new rt,u=new I,m=new I,_=new I,p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let x=0;x<=e;x++){let E=n+x*h*s,y=Math.sin(E),C=Math.cos(E);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*C,a.push(f.x,f.y,f.z),d.x=x/e,d.y=M/(t.length-1),o.push(d.x,d.y);let A=l[3*M+0]*y,b=l[3*M+1],L=l[3*M+0]*C;c.push(A,b,L)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let y=E+x*t.length,C=y,M=y+t.length,A=y+t.length+1,b=y+1;r.push(C,M,b),r.push(A,b,M)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Zr=class i extends Hr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},mn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],m=[],_=[],p=[];for(let g=0;g<h;g++){let x=g*d-a;for(let E=0;E<c;E++){let y=E*f-r;m.push(y,-x,0),_.push(0,0,1),p.push(E/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let E=x+c*g,y=x+c*(g+1),C=x+1+c*(g+1),M=x+1+c*g;u.push(E,y,M),u.push(y,C,M)}this.setIndex(u),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zs=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new I,m=new rt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let g=r+p/n*a;u.x=f*Math.cos(g),u.y=f*Math.sin(g),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let _=0;_<s;_++){let p=_*(n+1);for(let g=0;g<n;g++){let x=g+p,E=x,y=x+n+1,C=x+n+2,M=x+1;o.push(E,y,M),o.push(y,C,M)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Mi=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new I,d=new I,u=[],m=[],_=[],p=[];for(let g=0;g<=n;g++){let x=[],E=g/n,y=a+E*o,C=t*Math.cos(y),M=Math.sqrt(t*t-C*C),A=0;g===0&&a===0?A=.5/e:g===n&&l===Math.PI&&(A=-.5/e);for(let b=0;b<=e;b++){let L=b/e,R=s+L*r;f.x=-M*Math.cos(R),f.y=C,f.z=M*Math.sin(R),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(L+A,1-E),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){let E=h[g][x+1],y=h[g][x],C=h[g+1][x],M=h[g+1][x+1];(g!==0||a>0)&&u.push(E,y,M),(g!==n-1||l<Math.PI)&&u.push(y,C,M)}this.setIndex(u),this.setAttribute("position",new oe(m,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ei=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new I,u=new I,m=new I;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let g=0;g<=s;g++){let x=g/s*r;u.x=(t+e*Math.cos(p))*Math.cos(x),u.y=(t+e*Math.cos(p))*Math.sin(x),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let g=(s+1)*_+p-1,x=(s+1)*(_-1)+p-1,E=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(g,x,y),l.push(x,E,y)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},$r=class i extends Ce{constructor(t=new qr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new rt,h=new I,f=[],d=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(d,3)),this.setAttribute("uv",new oe(u,2));function _(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),x(),g()}function p(E){h=t.getPointAt(E/e,h);let y=a.normals[E],C=a.binormals[E];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,b=Math.sin(A),L=-Math.cos(A);l.x=L*y.x+b*C.x,l.y=L*y.y+b*C.y,l.z=L*y.z+b*C.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,f.push(o.x,o.y,o.z)}}function g(){for(let E=1;E<=e;E++)for(let y=1;y<=s;y++){let C=(s+1)*(E-1)+(y-1),M=(s+1)*E+(y-1),A=(s+1)*E+y,b=(s+1)*(E-1)+y;m.push(C,M,b),m.push(M,A,b)}}function x(){for(let E=0;E<=e;E++)for(let y=0;y<=s;y++)c.x=E/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ta=class extends Ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let f=l[c],d=f.start,u=f.count;for(let m=d,_=Math.min(o.count,d+u);m<_;m+=3)for(let p=0;p<3;p++){let g=o.getX(m+p),x=o.getX(m+(p+1)%3);s.fromBufferAttribute(a,g),r.fromBufferAttribute(a,x),Mu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,f=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,f),Mu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Hn={clone:xs,merge:ln},Wp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Gp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ce().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$s=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kn=class extends ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},zo=class extends ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Vo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nc,endingEnd:Nc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=t,o=2*e-n;break;case Bc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Fc:a=t,l=2*n-e;break;case Bc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),_=m*m,p=_*m,g=-d*p+2*d*_-d*m,x=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*m+1,E=(-1-u)*p+(1.5+u)*_+.5*m,y=u*p-u*_;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+x*a[c+C]+E*a[l+C]+y*a[f+C];return r}},Go=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},Wo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},qo=class extends Hi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-e)/(s-e),_=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*m;return r}let d=o*2,u=t-1;for(let m=0;m!==o;++m){let _=a[c+m],p=a[l+m],g=u*d+m*2,x=f[g],E=f[g+1],y=t*d+m*2,C=h[y],M=h[y+1],A=jp(n,e,x,C,s);r[m]=Sd(A,_,E,M,p)}return r}};Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ds(e,this.TimeBufferType),this.values=Ds(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ds(t.times,Array),values:Ds(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),co(t.settings)&&(n.settings={inTangents:Ds(t.settings.inTangents,Array),outTangents:Ds(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new qo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case mo:e=this.InterpolantFactoryMethodSmooth;break;case Uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;co(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;co(this.settings)&&(Tu(this.settings.inTangents,t),Tu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ff(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[d+m]||_!==e[u+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Eo;Vi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=wr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;Xo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="color";jo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="number";Jo=class extends Hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;Gi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;Yo=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bd=new Ko,Qo=class{constructor(t){this.manager=t!==void 0?t:bd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Qo.DEFAULT_MATERIAL_NAME="__DEFAULT";na=class extends on{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Lc=new Se,Cu=new I,Ru=new I,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=vn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Cu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Lc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Lc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Lc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ho=new I,uo=new Cn,ei=new I,sa=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ho,uo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ho,uo,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,uo,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Fi=new I,Iu=new rt,Pu=new rt,Je=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-t/Fi.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ds=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends Zo{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},aa=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Wi=class extends Ro{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Us=-90,Ns=1,tr=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Je(Us,Ns,t,e);s.layers=this.layers,this.add(s);let r=new Je(Us,Ns,t,e);r.layers=this.layers,this.add(r);let a=new Je(Us,Ns,t,e);a.layers=this.layers,this.add(a);let o=new Je(Us,Ns,t,e);o.layers=this.layers,this.add(o);let l=new Je(Us,Ns,t,e);l.layers=this.layers,this.add(l);let c=new Je(Us,Ns,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===zs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},$o=class extends Je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Jp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Ah="\\[\\]\\.:\\/",Yp=new RegExp("["+Ah+"]","g"),_h="[^"+Ah+"]",Kp="[^"+Ah.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",_h),Zp=/(WCOD+)?/.source.replace("WCOD",Kp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_h),tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_h),em=new RegExp("^"+Qp+Zp+$p+tm+"$"),nm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yp,"")}static parseTrackName(t){let e=em.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(n)||fo.includes(e.objectIndex)||fo.includes(s)||fo.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Gc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];S_=new Float32Array(1),Lu=new Se,la=class{constructor(t,e,n=0,s=1/0){this.ray=new vi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ws,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Lu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lu),this}intersectObject(t,e=!0,n=[]){return Wc(t,this,n,e),n.sort(Du),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Wc(t[s],this,n,e);return n.sort(Du),n}};er=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},qc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Uu=new I,po=new I,Fs=new I,Bs=new I,Dc=new I,im=new I,sm=new I,ca=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Uu.subVectors(t,this.start),po.subVectors(this.end,this.start);let n=po.dot(po);if(n===0)return 0;let r=po.dot(Uu)/n;return e&&(r=ae(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=im,n=sm){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Fs.subVectors(c,o),Bs.subVectors(h,l),Dc.subVectors(o,l);let f=Fs.dot(Fs),d=Bs.dot(Bs),u=Bs.dot(Dc);if(f<=s&&d<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(f<=s)r=0,a=u/d,a=ae(a,0,1);else{let m=Fs.dot(Dc);if(d<=s)a=0,r=ae(-m/f,0,1);else{let _=Fs.dot(Bs),p=f*d-_*_;p!==0?r=ae((_*u-m*d)/p,0,1):r=0,a=(_*r+u)/d,a<0?(a=0,r=ae(-m/f,0,1)):a>1&&(a=1,r=ae((_-m)/f,0,1))}}return e.copy(o).addScaledVector(Fs,r),n.copy(l).addScaledVector(Bs,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},ha=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function qd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function om(i){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let f=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let _=d[u],p=d[m];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++u,d[u]=p)}d.length=u+1;for(let m=0,_=d.length;m<_;m++){let p=d[m];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Vl(i,t,e){return new Ca(i,{minFilter:As,generateMipmaps:t,type:Qe,colorSpace:Tr,depthBuffer:e})}function ar(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Ke,blending:wi,depthTest:!1,depthWrite:!1})}function Md(i){return ar(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ed(i){return ar(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function G0(){return ar("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function q0(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,m=null;function _(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let A=M.mapping;(A===Ti||A===Ji||A===Aa||A===_a)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=t.get(M)}return M}function p(C){let M=C.background,A=u.get(C);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},u.set(C,A));let b=C.backgroundBlurriness;if(A.texture!==M||A.version!==M.pmremVersion||A.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;m===null&&(m=new bh(i)),A.renderTarget=m.fromTexture(M,b,A.renderTarget),A.texture!==M&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),M.addEventListener("dispose",A.onTextureDispose),A.texture=M),A.version=M.pmremVersion,A.blurriness=b}return A.renderTarget.texture}function g(C){let M=!1,A=_(C);A===null?E(a,o):A&&A.isColor&&(E(A,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(C,M){let A=_(M);A&&A.isCubeTexture?(c===void 0&&(c=new ze(new ki(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:xs(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(W0.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=ge.getTransfer(A.colorSpace)!==ye,(h!==A||f!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new ze(new mn(2,2),new Fe({name:"BackgroundMaterial",uniforms:xs(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ge.getTransfer(A.colorSpace)!==ye,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||f!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,f=A.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,M){C.getRGB(kl,gh(i)),e.buffers.color.setClear(kl.r,kl.g,kl.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:g,addToRenderList:x,dispose:y}}function X0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(O,H,F,z,V){let J=!1,W=f(O,z,F,H);r!==W&&(r=W,c(r.object)),J=u(O,z,F,V),J&&m(O,z,F,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,y(O,H,F,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function f(O,H,F,z){let V=z.wireframe===!0,J=n[H.id];J===void 0&&(J={},n[H.id]=J);let W=O.isInstancedMesh===!0?O.id:0,ct=J[W];ct===void 0&&(ct={},J[W]=ct);let Q=ct[F.id];Q===void 0&&(Q={},ct[F.id]=Q);let at=Q[V];return at===void 0&&(at=d(l()),Q[V]=at),at}function d(O){let H=[],F=[],z=[];for(let V=0;V<e;V++)H[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:z,object:O,attributes:{},index:null}}function u(O,H,F,z){let V=r.attributes,J=H.attributes,W=0,ct=F.getAttributes();for(let Q in ct)if(ct[Q].location>=0){let vt=V[Q],Ut=J[Q];if(Ut===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(Ut=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(Ut=O.instanceColor)),vt===void 0||vt.attribute!==Ut||Ut&&vt.data!==Ut.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function m(O,H,F,z){let V={},J=H.attributes,W=0,ct=F.getAttributes();for(let Q in ct)if(ct[Q].location>=0){let vt=J[Q];vt===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(vt=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(vt=O.instanceColor));let Ut={};Ut.attribute=vt,vt&&vt.data&&(Ut.data=vt.data),V[Q]=Ut,W++}r.attributes=V,r.attributesNum=W,r.index=z}function _(){let O=r.newAttributes;for(let H=0,F=O.length;H<F;H++)O[H]=0}function p(O){g(O,0)}function g(O,H){let F=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;F[O]=1,z[O]===0&&(i.enableVertexAttribArray(O),z[O]=1),V[O]!==H&&(i.vertexAttribDivisor(O,H),V[O]=H)}function x(){let O=r.newAttributes,H=r.enabledAttributes;for(let F=0,z=H.length;F<z;F++)H[F]!==O[F]&&(i.disableVertexAttribArray(F),H[F]=0)}function E(O,H,F,z,V,J,W){W===!0?i.vertexAttribIPointer(O,H,F,V,J):i.vertexAttribPointer(O,H,F,z,V,J)}function y(O,H,F,z){_();let V=z.attributes,J=F.getAttributes(),W=H.defaultAttributeValues;for(let ct in J){let Q=J[ct];if(Q.location>=0){let at=V[ct];if(at===void 0&&(ct==="instanceMatrix"&&O.instanceMatrix&&(at=O.instanceMatrix),ct==="instanceColor"&&O.instanceColor&&(at=O.instanceColor)),at!==void 0){let vt=at.normalized,Ut=at.itemSize,se=t.get(at);if(se===void 0)continue;let nt=se.buffer,Ct=se.type,kt=se.bytesPerElement,st=Ct===i.INT||Ct===i.UNSIGNED_INT||at.gpuType===el;if(at.isInterleavedBufferAttribute){let ot=at.data,ht=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,Wt=at.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Nt=0;Nt<Q.locationSize;Nt++)g(Q.location+Nt,ot.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Nt=0;Nt<Q.locationSize;Nt++)p(Q.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Nt=0;Nt<Q.locationSize;Nt++)E(Q.location+Nt,Ut/Q.locationSize,Ct,vt,ht*kt,(Wt+Ut/Q.locationSize*Nt)*kt,st)}else{if(at.isInstancedBufferAttribute){for(let ot=0;ot<Q.locationSize;ot++)g(Q.location+ot,at.meshPerAttribute);O.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<Q.locationSize;ot++)p(Q.location+ot);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ot=0;ot<Q.locationSize;ot++)E(Q.location+ot,Ut/Q.locationSize,Ct,vt,Ut*kt,Ut/Q.locationSize*ot*kt,st)}}else if(W!==void 0){let vt=W[ct];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(Q.location,vt);break;case 3:i.vertexAttrib3fv(Q.location,vt);break;case 4:i.vertexAttrib4fv(Q.location,vt);break;default:i.vertexAttrib1fv(Q.location,vt)}}}}x()}function C(){L();for(let O in n){let H=n[O];for(let F in H){let z=H[F];for(let V in z){let J=z[V];for(let W in J)h(J[W].object),delete J[W];delete z[V]}}delete n[O]}}function M(O){if(n[O.id]===void 0)return;let H=n[O.id];for(let F in H){let z=H[F];for(let V in z){let J=z[V];for(let W in J)h(J[W].object),delete J[W];delete z[V]}}delete n[O.id]}function A(O){for(let H in n){let F=n[H];for(let z in F){let V=F[z];if(V[O.id]===void 0)continue;let J=V[O.id];for(let W in J)h(J[W].object),delete J[W];delete V[O.id]}}}function b(O){for(let H in n){let F=n[H],z=O.isInstancedMesh===!0?O.id:0,V=F[z];if(V!==void 0){for(let J in V){let W=V[J];for(let ct in W)h(W[ct].object),delete W[ct];delete V[J]}delete F[z],Object.keys(F).length===0&&delete n[H]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:x}}function j0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==Zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let b=A===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==vn&&A!==zn&&!b&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:y,maxSamples:C,samples:M}}function Y0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new an,o=new ce,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,E=x*4,y=g.clippingState||null;l.value=y,y=h(m,d,E,u);for(let C=0;C!==E;++C)y[C]=e[C];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,m!==!0||p===null){let g=u+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,y=u;E!==_;++E,y+=4)a.copy(f[E]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function eA(){return ar("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function nA(){return ar("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function iA(){return ar("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Q0}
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
	`)}function sA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Aa||u===_a)if(t.has(d)){let m=t.get(d).texture;return o(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let _=new Ca(m.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Aa||u===_a,_=u===Ti||u===Ji;if(m||_){let p=e.get(d),g=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Gl(i)),p=m?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return m&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Gl(i)),p=m?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,u){return u===Aa?d.mapping=Ti:u===_a&&(d.mapping=Ji),d}function l(d){let u=0,m=6;for(let _=0;_<m;_++)d[_]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function rA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ii("WebGLRenderer: "+n+" extension not supported."),s}}}function aA(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function f(m){let _=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=_!==null?_.count:p.count-1,E=p.count>=65535?Nr:Ur,y=new E(Math.ceil(x/3)*6,1),C=y.array;if(_!==null){let A=_.array;g=_.version;for(let b=0,L=0;b<x;b+=3){let R=A[b+0],O=A[b+1],H=A[b+2];C[L++]=R,C[L++]=O,C[L++]=O,C[L++]=H,C[L++]=H,C[L++]=R}}else{g=p.version;for(let A=0,b=0;A<x;A+=3){let L=A+0,R=A+1,O=A+2;C[b++]=L,C[b++]=R,C[b++]=R,C[b++]=O,C[b++]=O,C[b++]=L}}y.version=g;let M=r.get(m);M&&t.remove(M),r.set(m,y)}function d(m){let _=r.get(m);if(_){let p=m.index;p!==null&&_.version<p.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function oA(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function lA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cA(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let L=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;u===!0&&(E=1),m===!0&&(E=2),_===!0&&(E=3);let y=o.attributes.position.count*E,C=1;y>t.maxTextureSize&&(C=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*C*4*f),A=new Pr(M,y,C,f);A.type=zn,A.needsUpdate=!0;let b=E*4;for(let R=0;R<f;R++){let O=p[R],H=g[R],F=x[R],z=y*C*4*R;for(let V=0;V<O.count;V++){let J=V*b;u===!0&&(s.fromBufferAttribute(O,V),M[z+J+0]=s.x,M[z+J+1]=s.y,M[z+J+2]=s.z,M[z+J+3]=0),m===!0&&(s.fromBufferAttribute(H,V),M[z+J+4]=s.x,M[z+J+5]=s.y,M[z+J+6]=s.z,M[z+J+7]=0),_===!0&&(s.fromBufferAttribute(F,V),M[z+J+8]=s.x,M[z+J+9]=s.y,M[z+J+10]=s.z,M[z+J+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:A,size:new rt(y,C)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hA(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function dA(i,t,e,n,s,r){let a=new Ge(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let f=new $s({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ze(h,f),u=new ds(-1,1,1,-1,0,1),m=null,_=null,p=!1,g,x=null,E=[],y=!1,C=performance.now();this.setSize=function(M,A){a.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(M,A)}},this.setEffects=function(M){E=M,y=E.length>0&&E[0].isRenderPass===!0;let A=a.width,b=a.height;E.length>0&&o===null&&(o=new Ge(A,b,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new Ge(A,b,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Si(A,b),r===!0&&(c.format=oi,c.type=_s)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let O=E[R];O.setSize&&O.setSize(A,b),L&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(M,A){if(p||M.toneMapping===ai&&E.length===0)return!1;if(x=A,A!==null){let b=A.width,L=A.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return y===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=ai,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=g,p=!0;let A=performance.now(),b=(A-C)/1e3;C=A;let L=a,R=o;for(let O=0;O<E.length;O++){let H=E[O];H.enabled!==!1&&(H.render(M,R,L,b),H.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,f.defines={},ge.getTransfer(m)===ye&&(f.defines.SRGB_TRANSFER="");let O=uA[_];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(x),M.render(d,u),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}function or(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Cd[s];if(r===void 0&&(r=new Float32Array(s),Cd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ql(i,t){let e=Rd[t];e===void 0&&(e=new Int32Array(t),Rd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function pA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),qe(e,t)}}function mA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),qe(e,t)}}function gA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),qe(e,t)}}function AA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Ld.set(n),i.uniformMatrix2fv(this.addr,!1,Ld),qe(e,n)}}function _A(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Pd.set(n),i.uniformMatrix3fv(this.addr,!1,Pd),qe(e,n)}}function xA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(We(e,n))return;Id.set(n),i.uniformMatrix4fv(this.addr,!1,Id),qe(e,n)}}function vA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),qe(e,t)}}function SA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),qe(e,t)}}function bA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),qe(e,t)}}function MA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function EA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),qe(e,t)}}function wA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),qe(e,t)}}function TA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),qe(e,t)}}function Xl(i){return i.version===0&&(i.compareFunction=ch,i.needsUpdate=!0),i}function CA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xl(Kd):r=Yd,e.setTexture2D(t||r,s)}function RA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$d,s)}function IA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xl(Qd):r=tf,e.setTextureCube(t||r,s)}function PA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zd,s)}function LA(i){switch(i){case 5126:return fA;case 35664:return pA;case 35665:return mA;case 35666:return gA;case 35674:return AA;case 35675:return _A;case 35676:return xA;case 5124:case 35670:return vA;case 35667:case 35671:return yA;case 35668:case 35672:return SA;case 35669:case 35673:return bA;case 5125:return MA;case 36294:return EA;case 36295:return wA;case 36296:return TA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return IA;case 36289:case 36303:case 36311:case 36292:return PA}}function DA(i,t){i.uniform1fv(this.addr,t)}function UA(i,t){let e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function NA(i,t){let e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function FA(i,t){let e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function BA(i,t){let e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function OA(i,t){let e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kA(i,t){let e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function zA(i,t){i.uniform1iv(this.addr,t)}function HA(i,t){i.uniform2iv(this.addr,t)}function VA(i,t){i.uniform3iv(this.addr,t)}function GA(i,t){i.uniform4iv(this.addr,t)}function WA(i,t){i.uniform1uiv(this.addr,t)}function qA(i,t){i.uniform2uiv(this.addr,t)}function XA(i,t){i.uniform3uiv(this.addr,t)}function jA(i,t){i.uniform4uiv(this.addr,t)}function JA(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xl(Kd):a=Yd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function YA(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$d,r[a])}function KA(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xl(Qd):a=tf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function QA(i,t,e){let n=this.cache,s=t.length,r=ql(e,s);We(n,r)||(i.uniform1iv(this.addr,r),qe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Zd,r[a])}function ZA(i){switch(i){case 5126:return DA;case 35664:return UA;case 35665:return NA;case 35666:return FA;case 35674:return BA;case 35675:return OA;case 35676:return kA;case 5124:case 35670:return zA;case 35667:case 35671:return HA;case 35668:case 35672:return VA;case 35669:case 35673:return GA;case 5125:return WA;case 36294:return qA;case 36295:return XA;case 36296:return jA;case 35678:case 36198:case 36298:case 36306:case 35682:return JA;case 35679:case 36299:case 36307:return YA;case 35680:case 36300:case 36308:case 36293:return KA;case 36289:case 36303:case 36311:case 36292:return QA}}function Dd(i,t){i.seq.push(t),i.map[t.id]=t}function $A(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Dd(e,c===void 0?new Mh(o,i,t):new Eh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new wh(o),Dd(e,f)),e=f}}}function Ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function n1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function i1(i){ge._getMatrix(Nd,ge.workingColorSpace,i);let t=`mat3( ${Nd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Fd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+n1(i.getShaderSource(t),o)}else return r}function s1(i,t){let e=i1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function a1(i,t){let e=r1[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function o1(){ge.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function l1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function c1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function h1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ta(i){return i!==""}function Bd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Od(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Th(i){return i.replace(u1,d1)}function d1(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Th(e)}function kd(i){return i.replace(f1,p1)}function p1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function g1(i){return m1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function _1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":A1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function v1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":x1[i.combine]||"ENVMAP_BLENDING_NONE"}function y1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=g1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_1(e),f=v1(e),d=l1(e),u=c1(r),m=s.createProgram(),_,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ta).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(_=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?fe.tonemapping_pars_fragment:"",e.toneMapping!==ai?a1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),o1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Th(a),a=Bd(a,e),a=Od(a,e),o=Th(o),o=Bd(o,e),o=Od(o,e),a=kd(a),o=kd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+_+a,E=g+p+o,y=Ud(s,s.VERTEX_SHADER,x),C=Ud(s,s.FRAGMENT_SHADER,E);s.attachShader(m,y),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(y)||"",F=s.getShaderInfoLog(C)||"",z=O.trim(),V=H.trim(),J=F.trim(),W=!0,ct=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,C);else{let Q=Fd(s,y,"vertex"),at=Fd(s,C,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Q+`
`+at)}else z!==""?ee("WebGLProgram: Program Info Log:",z):(V===""||J==="")&&(ct=!1);ct&&(R.diagnostics={runnable:W,programLog:z,vertexShader:{log:V,prefix:_},fragmentShader:{log:J,prefix:p}})}s.deleteShader(y),s.deleteShader(C),A=new rr(s,m),b=h1(s,m)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,t1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=C,this}function b1(i){return i===Yi||i===ba||i===Ma}function M1(i,t,e,n,s,r){let a=new Ws,o=new Ch,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,b,L,R,O,H){let F=R.fog,z=O.geometry,V=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?R.environment:null,J=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,W=t.get(A.envMap||V,J),ct=d[A.type],Q=n.precision;A.precision!==null&&(Q=n.getMaxPrecision(A.precision),Q!==A.precision&&ee("WebGLProgram.getParameters:",A.precision,"not supported, using",Q,"instead."));let at=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=at!==void 0?at.length:0,Ut=0;z.morphAttributes.position!==void 0&&(Ut=1),z.morphAttributes.normal!==void 0&&(Ut=2),z.morphAttributes.color!==void 0&&(Ut=3);let se,nt,Ct,kt;if(ct){let Pt=An[ct];se=Pt.vertexShader,nt=Pt.fragmentShader}else{se=A.vertexShader,nt=A.fragmentShader;let Pt=o.getVertexShaderStage(A),ue=o.getFragmentShaderStage(A);o.update(A,Pt,ue),Ct=Pt.id,kt=ue.id}let st=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),ht=O.isInstancedMesh===!0,Wt=O.isBatchedMesh===!0,Nt=!!A.map,Gt=!!A.matcap,Jt=!!W,et=Jt&&W.isPMREMTexture===!0,At=!!A.aoMap,gt=!!A.lightMap,yt=!!A.bumpMap&&A.wireframe===!1,_t=!!A.normalMap,jt=!!A.displacementMap,Ot=!!A.emissiveMap,Yt=!!A.metalnessMap,he=!!A.roughnessMap,_e=A.anisotropy>0,D=A.clearcoat>0,Me=A.diffuseRoughness>0,Zt=A.dispersion>0,pe=A.retroreflectivity>0,ut=A.iridescence>0,Te=A.sheen>0,Kt=A.transmission>0,qt=_e&&!!A.anisotropyMap,T=D&&!!A.clearcoatMap,v=D&&!!A.clearcoatNormalMap,q=D&&!!A.clearcoatRoughnessMap,ft=Me&&!!A.diffuseRoughnessMap,lt=ut&&!!A.iridescenceMap,St=ut&&!!A.iridescenceThicknessMap,wt=Te&&!!A.sheenColorMap,it=Te&&!!A.sheenRoughnessMap,$=!!A.specularMap,Mt=!!A.specularColorMap,Ft=!!A.specularIntensityMap,P=Kt&&!!A.transmissionMap,tt=Kt&&!!A.thicknessMap,mt=!!A.gradientMap,xt=!!A.alphaMap,Tt=A.alphaTest>0,Dt=!!A.alphaHash,te=!!A.extensions,pt=ai;A.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(pt=i.toneMapping);let le=et?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,zt={shaderID:ct,shaderType:A.type,shaderName:A.name,vertexShader:se,fragmentShader:nt,defines:A.defines,customVertexShaderID:Ct,customFragmentShaderID:kt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:Q,batching:Wt,batchingColor:Wt&&O._colorsTexture!==null,instancing:ht,instancingColor:ht&&O.instanceColor!==null,instancingMorph:ht&&O.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Nt,matcap:Gt,envMap:Jt,envMapMode:Jt&&W.mapping,envMapPMREM:et,envMapMaxLod:et?le.length-1:null,envMapSize:et?le[0].width:null,aoMap:At,lightMap:gt,bumpMap:yt,normalMap:_t,displacementMap:jt,emissiveMap:Ot,normalMapObjectSpace:_t&&A.normalMapType===ad,normalMapTangentSpace:_t&&A.normalMapType===Bl,packedNormalMap:_t&&A.normalMapType===Bl&&b1(A.normalMap.format),metalnessMap:Yt,roughnessMap:he,anisotropy:_e,anisotropyMap:qt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:q,diffuseRoughness:Me,diffuseRoughnessMap:ft,dispersion:Zt,retroreflection:pe,iridescence:ut,iridescenceMap:lt,iridescenceThicknessMap:St,sheen:Te,sheenColorMap:wt,sheenRoughnessMap:it,specularMap:$,specularColorMap:Mt,specularIntensityMap:Ft,transmission:Kt,transmissionMap:P,thicknessMap:tt,gradientMap:mt,opaque:A.transparent===!1&&A.blending===ir&&A.alphaToCoverage===!1,alphaMap:xt,alphaTest:Tt,alphaHash:Dt,combine:A.combine,mapUv:Nt&&u(A.map.channel),aoMapUv:At&&u(A.aoMap.channel),lightMapUv:gt&&u(A.lightMap.channel),bumpMapUv:yt&&u(A.bumpMap.channel),normalMapUv:_t&&u(A.normalMap.channel),displacementMapUv:jt&&u(A.displacementMap.channel),emissiveMapUv:Ot&&u(A.emissiveMap.channel),metalnessMapUv:Yt&&u(A.metalnessMap.channel),roughnessMapUv:he&&u(A.roughnessMap.channel),anisotropyMapUv:qt&&u(A.anisotropyMap.channel),clearcoatMapUv:T&&u(A.clearcoatMap.channel),clearcoatNormalMapUv:v&&u(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&u(A.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&u(A.iridescenceMap.channel),iridescenceThicknessMapUv:St&&u(A.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&u(A.sheenColorMap.channel),sheenRoughnessMapUv:it&&u(A.sheenRoughnessMap.channel),specularMapUv:$&&u(A.specularMap.channel),specularColorMapUv:Mt&&u(A.specularColorMap.channel),specularIntensityMapUv:Ft&&u(A.specularIntensityMap.channel),transmissionMapUv:P&&u(A.transmissionMap.channel),thicknessMapUv:tt&&u(A.thicknessMap.channel),alphaMapUv:xt&&u(A.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_t||_e),vertexNormals:!!z.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!z.attributes.uv&&(Nt||xt),fog:!!F,useFog:A.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||z.attributes.normal===void 0&&_t===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Ut,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Pt=>Pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Nt&&A.map.isVideoTexture===!0&&ge.getTransfer(A.map.colorSpace)===ye,decodeVideoTextureEmissive:Ot&&A.emissiveMap.isVideoTexture===!0&&ge.getTransfer(A.emissiveMap.colorSpace)===ye,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===kn,flipSided:A.side===Ke,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:te&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&A.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt}function _(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)b.push(L),b.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(p(b,A),g(b,A)),b.push(A.customProgramCacheKey),b.join()}function p(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapPMREM),A.push(b.envMapMaxLod),A.push(b.envMapSize),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.diffuseRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.numSunLights),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numSunLightShadows),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbeGrids),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function g(A,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function x(A){let b=d[A.type],L;if(b){let R=An[b];L=Hn.clone(R.uniforms)}else L=A.uniforms;return L}function E(A,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new y1(i,b,A,s),c.push(L),h.set(b,L)),L}function y(A){if(--A.usedTimes===0){let b=c.indexOf(A);c[b]=c[c.length-1],c.pop(),h.delete(A.cacheKey),A.destroy()}}function C(A){o.remove(A)}function M(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:C,programs:c,dispose:M}}function E1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function w1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Hd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,m,_,p,g){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:u,material:m,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:g},i[t]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=m,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=p,x.group=g),t++,x}function l(d,u,m,_,p,g,x){x.reversedDepth===!0&&(p=-p);let E=o(d,u,m,_,p,g);m.transmission>0?n.push(E):m.transparent===!0?s.push(E):e.push(E)}function c(d,u,m,_,p,g){let x=o(d,u,m,_,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,u){e.length>1&&e.sort(d||w1),n.length>1&&n.sort(u||Hd),s.length>1&&s.sort(u||Hd)}function f(){for(let d=t,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function T1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Vd,i.set(n,[a])):s>=r.length?(a=new Vd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function C1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new ne};break;case"SpotLight":e={position:new I,direction:new I,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function R1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function P1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function L1(i){let t=new C1,e=R1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Se,a=new Se;function o(c){let h=0,f=0,d=0,u=0,m=0,_=0,p=0,g=0,x=0,E=0,y=0,C=0,M=0,A=0,b=0,L=0;c.sort(P1);for(let O=0,H=c.length;O<H;O++){let F=c[O],z=F.color,V=F.intensity,J=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Yi?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*V,f+=z.g*V,d+=z.b*V;else if(F.isSunLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[m]=at,n.sunShadowMap[m]=W;let vt=Q.getViewportCount();for(let Ut=0;Ut<vt;Ut++)n.sunShadowMatrix[_+Ut]=Q.getMatrix(Ut),n.sunShadowCascade[_+Ut]=Q._cascadeData[Ut];_+=vt,m++}n.sun[u]=ct,u++}else if(F.isDirectionalLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=F.shadow.matrix,C++}n.directional[p]=ct,p++}else if(F.isSpotLight){let ct=t.get(F);ct.position.setFromMatrixPosition(F.matrixWorld),ct.color.copy(z).multiplyScalar(V),ct.distance=J,ct.coneCos=Math.cos(F.angle),ct.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ct.decay=F.decay,n.spot[x]=ct;let Q=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,Q.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[x]=Q.matrix,F.castShadow){let at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,n.spotShadow[x]=at,n.spotShadowMap[x]=W,A++}x++}else if(F.isRectAreaLight){let ct=t.get(F);ct.color.copy(z).multiplyScalar(V),ct.halfWidth.set(F.width*.5,0,0),ct.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=ct,E++}else if(F.isPointLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),ct.distance=F.distance,ct.decay=F.decay,F.castShadow){let Q=F.shadow,at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,at.shadowCameraNear=Q.camera.near,at.shadowCameraFar=Q.camera.far,n.pointShadow[g]=at,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=F.shadow.matrix,M++}n.point[g]=ct,g++}else if(F.isHemisphereLight){let ct=t.get(F);ct.skyColor.copy(F.color).multiplyScalar(V),ct.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[y]=ct,y++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Lt.LTC_FLOAT_1,n.rectAreaLTC2=Lt.LTC_FLOAT_2):(n.rectAreaLTC1=Lt.LTC_HALF_1,n.rectAreaLTC2=Lt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.sunLength!==u||R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==E||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==C||R.numPointShadows!==M||R.numSpotShadows!==A||R.numSpotMaps!==b)&&(n.sun.length=u,n.directional.length=p,n.spot.length=x,n.rectArea.length=E,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=u,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=E,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=C,R.numPointShadows=M,R.numSpotShadows=A,R.numSpotMaps=b,n.version=I1++)}function l(c,h){let f=0,d=0,u=0,m=0,_=0,p=0,g=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let y=c[x];if(y.isSunLight){let C=n.sun[f];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),d++}else if(y.isSpotLight){let C=n.spot[m];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(y.width*.5,0,0),C.halfHeight.set(0,y.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(y.isPointLight){let C=n.point[u];C.position.setFromMatrixPosition(y.matrixWorld),C.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(y.matrixWorld),C.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Gd(i){let t=new L1(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function D1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gd(i),t.set(s,[o])):r>=a.length?(o=new Gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function O1(i,t,e){let n=new Bi,s=new rt,r=new rt,a=new be,o=new zo,l=new Ho,c={},h=e.maxTextureSize,f={[ji]:Ke,[Ke]:ji,[kn]:kn},d=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:U1,fragmentShader:N1}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ze(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let g=this.type;this.render=function(M,A,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===Bu&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),H=i.state;H.setBlending(wi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=g!==this.type;F&&A.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=M.length;z<V;z++){let J=M[z],W=J.shadow;if(W===void 0){ee("WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ct=W.getFrameExtents();s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Q,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===nr){if(J.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Ge(s.x,s.y,{format:Yi,type:Qe,minFilter:Ye,magFilter:Ye,generateMipmaps:!1}),W.map.texture.name=J.name+".shadowMap",W.map.depthTexture=new Si(s.x,s.y,zn),W.map.depthTexture.name=J.name+".shadowMapDepth",W.map.depthTexture.format=si,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ne,W.map.depthTexture.magFilter=Ne}else J.isPointLight?(W.map=new Ca(s.x),W.map.depthTexture=new Or(s.x,Qn)):(W.map=new Ge(s.x,s.y),W.map.depthTexture=new Si(s.x,s.y,Qn)),W.map.depthTexture.name=J.name+".shadowMap",W.map.depthTexture.format=si,this.type===fs?(W.map.depthTexture.compareFunction=Q?lh:oh,W.map.depthTexture.minFilter=Ye,W.map.depthTexture.magFilter=Ye):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ne,W.map.depthTexture.magFilter=Ne);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let at=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();J.isPointLight!==!0&&W.updateMatrices(J,b);let vt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Ut=0;Ut<at;Ut++){let se=W.getCamera(Ut);if(J.isPointLight){let nt=W.camera,Ct=W.matrix,kt=J.distance||nt.far;kt!==nt.far&&(nt.far=kt,nt.updateProjectionMatrix()),wa.setFromMatrixPosition(J.matrixWorld),nt.position.copy(wa),Sh.copy(nt.position),Sh.add(F1[Ut]),nt.up.copy(B1[Ut]),nt.lookAt(Sh),nt.updateMatrixWorld(),Ct.makeTranslation(-wa.x,-wa.y,-wa.z),Wd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Wd,nt.coordinateSystem,nt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ut),i.clear();else{Ut===0&&(i.setRenderTarget(W.map),i.clear());let nt=W.getViewport(Ut);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),H.viewport(a)}n=W.getFrustum(Ut),y(A,b,se,J,vt,this.type)}W.isPointLightShadow!==!0&&this.type===nr&&x(W,b),W.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,O)};function x(M,A){let b=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ge(s.x,s.y,{format:Yi,type:Qe}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,b,d,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,b,u,_,null)}function E(M,A,b,L){let R=null,O=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(O!==void 0)R=O;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let H=R.uuid,F=A.uuid,z=c[H];z===void 0&&(z={},c[H]=z);let V=z[F];V===void 0&&(V=R.clone(),z[F]=V,A.addEventListener("dispose",C)),R=V}if(R.visible=A.visible,R.wireframe=A.wireframe,L===nr?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:f[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=b}return R}function y(M,A,b,L,R,O){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&O===nr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=t.update(M),V=M.material;if(Array.isArray(V)){let J=z.groups;for(let W=0,ct=J.length;W<ct;W++){let Q=J[W],at=V[Q.materialIndex];if(at&&at.visible){let vt=E(M,at,L,O);M.onBeforeShadow(i,M,A,b,z,vt,Q),i.renderBufferDirect(b,null,z,vt,M,Q),M.onAfterShadow(i,M,A,b,z,vt,Q)}}}else if(V.visible){let J=E(M,V,L,O);M.onBeforeShadow(i,M,A,b,z,J,null),i.renderBufferDirect(b,null,z,J,M,null),M.onAfterShadow(i,M,A,b,z,J,null)}}let F=M.children;for(let z=0,V=F.length;z<V;z++)y(F[z],A,b,L,R,O)}function C(M){M.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function k1(i,t){function e(){let P=!1,tt=new be,mt=null,xt=new be(0,0,0,0);return{setMask:function(Tt){mt!==Tt&&!P&&(i.colorMask(Tt,Tt,Tt,Tt),mt=Tt)},setLocked:function(Tt){P=Tt},setClear:function(Tt,Dt,te,pt,le){le===!0&&(Tt*=pt,Dt*=pt,te*=pt),tt.set(Tt,Dt,te,pt),xt.equals(tt)===!1&&(i.clearColor(Tt,Dt,te,pt),xt.copy(tt))},reset:function(){P=!1,mt=null,xt.set(-1,0,0,0)}}}function n(){let P=!1,tt=!1,mt=null,xt=null,Tt=null;return{setReversed:function(Dt){if(tt!==Dt){let te=t.get("EXT_clip_control");Dt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),tt=Dt;let pt=Tt;Tt=null,this.setClear(pt)}},getReversed:function(){return tt},setTest:function(Dt){Dt?ot(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(Dt){mt!==Dt&&!P&&(i.depthMask(Dt),mt=Dt)},setFunc:function(Dt){if(tt&&(Dt=gd[Dt]),xt!==Dt){switch(Dt){case Ao:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case ks:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Dt}},setLocked:function(Dt){P=Dt},setClear:function(Dt){Tt!==Dt&&(Tt=Dt,tt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){P=!1,mt=null,xt=null,Tt=null,tt=!1}}}function s(){let P=!1,tt=null,mt=null,xt=null,Tt=null,Dt=null,te=null,pt=null,le=null;return{setTest:function(zt){P||(zt?ot(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(zt){tt!==zt&&!P&&(i.stencilMask(zt),tt=zt)},setFunc:function(zt,Pt,ue){(mt!==zt||xt!==Pt||Tt!==ue)&&(i.stencilFunc(zt,Pt,ue),mt=zt,xt=Pt,Tt=ue)},setOp:function(zt,Pt,ue){(Dt!==zt||te!==Pt||pt!==ue)&&(i.stencilOp(zt,Pt,ue),Dt=zt,te=Pt,pt=ue)},setLocked:function(zt){P=zt},setClear:function(zt){le!==zt&&(i.clearStencil(zt),le=zt)},reset:function(){P=!1,tt=null,mt=null,xt=null,Tt=null,Dt=null,te=null,pt=null,le=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],_=null,p=!1,g=null,x=null,E=null,y=null,C=null,M=null,A=null,b=new ne(0,0,0),L=0,R=!1,O=null,H=null,F=null,z=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ct=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=ct>=1):Q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=ct>=2);let at=null,vt={},Ut=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),nt=new be().fromArray(Ut),Ct=new be().fromArray(se);function kt(P,tt,mt,xt){let Tt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(P,Dt),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<mt;te++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(tt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return Dt}let st={};st[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(ks),_t(!1),jt(Xc),ot(i.CULL_FACE),gt(wi);function ot(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function ht(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Wt(P,tt){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[P]===tt?!1:(i.bindFramebuffer(P,tt),d[P]=tt,!0)}function Nt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function Gt(P,tt){let mt=m,xt=!1;if(P){mt=u.get(tt),mt===void 0&&(mt=[],u.set(tt,mt));let Tt=P.textures;if(mt.length!==Tt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,te=Tt.length;Dt<te;Dt++)mt[Dt]=i.COLOR_ATTACHMENT0+Dt;mt.length=Tt.length,xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(mt)}function Jt(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let et={[ms]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};et[Hu]=i.MIN,et[Vu]=i.MAX;let At={[Gu]:i.ZERO,[Wu]:i.ONE,[qu]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Yu]:i.DST_COLOR,[ju]:i.DST_ALPHA,[Xu]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Ku]:i.ONE_MINUS_DST_COLOR,[Ju]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[td]:i.CONSTANT_ALPHA,[ed]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(P,tt,mt,xt,Tt,Dt,te,pt,le,zt){if(P===wi){p===!0&&(ht(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),P!==Ou){if(P!==g||zt!==R){if((x!==ms||C!==ms)&&(i.blendEquation(i.FUNC_ADD),x=ms,C=ms),zt)switch(P){case ir:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFunc(i.ONE,i.ONE);break;case jc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",P);break}else switch(P){case ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jc:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",P);break}E=null,y=null,M=null,A=null,b.set(0,0,0),L=0,g=P,R=zt}return}Tt=Tt||tt,Dt=Dt||mt,te=te||xt,(tt!==x||Tt!==C)&&(i.blendEquationSeparate(et[tt],et[Tt]),x=tt,C=Tt),(mt!==E||xt!==y||Dt!==M||te!==A)&&(i.blendFuncSeparate(At[mt],At[xt],At[Dt],At[te]),E=mt,y=xt,M=Dt,A=te),(pt.equals(b)===!1||le!==L)&&(i.blendColor(pt.r,pt.g,pt.b,le),b.copy(pt),L=le),g=P,R=!1}function yt(P,tt){P.side===kn?ht(i.CULL_FACE):ot(i.CULL_FACE);let mt=P.side===Ke;tt&&(mt=!mt),_t(mt),P.blending===ir&&P.transparent===!1?gt(wi):gt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xt=P.stencilWrite;o.setTest(xt),xt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Yt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(P){O!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),O=P)}function jt(P){P!==Nu?(ot(i.CULL_FACE),P!==H&&(P===Xc?i.cullFace(i.BACK):P===Fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),H=P}function Ot(P){P!==F&&(W&&i.lineWidth(P),F=P)}function Yt(P,tt,mt){P?(ot(i.POLYGON_OFFSET_FILL),(z!==tt||V!==mt)&&(z=tt,V=mt,a.getReversed()&&(tt=-tt,mt=-mt),i.polygonOffset(tt,mt))):ht(i.POLYGON_OFFSET_FILL)}function he(P){P?ot(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function _e(P){P===void 0&&(P=i.TEXTURE0+J-1),at!==P&&(i.activeTexture(P),at=P)}function D(P,tt,mt){mt===void 0&&(at===null?mt=i.TEXTURE0+J-1:mt=at);let xt=vt[mt];xt===void 0&&(xt={type:void 0,texture:void 0},vt[mt]=xt),(xt.type!==P||xt.texture!==tt)&&(at!==mt&&(i.activeTexture(mt),at=mt),i.bindTexture(P,tt||st[P]),xt.type=P,xt.texture=tt)}function Me(){let P=vt[at];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function ut(){try{i.texSubImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function Te(){try{i.texSubImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function qt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function v(){try{i.texStorage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function ft(){try{i.texImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function lt(P){return f[P]!==void 0?f[P]:i.getParameter(P)}function St(P,tt){f[P]!==tt&&(i.pixelStorei(P,tt),f[P]=tt)}function wt(P){nt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),nt.copy(P))}function it(P){Ct.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Ct.copy(P))}function $(P,tt){let mt=c.get(tt);mt===void 0&&(mt=new WeakMap,c.set(tt,mt));let xt=mt.get(P);xt===void 0&&(xt=i.getUniformBlockIndex(tt,P.name),i.uniformBlockBinding(tt,xt,xt),mt.set(P,xt))}function Mt(P,tt,mt){let Tt=c.get(tt).get(P);l[Tt]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Tt,mt),l[Tt]=mt)}function Ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},at=null,vt={},d={},l={},u=new WeakMap,m=[],_=null,p=!1,g=null,x=null,E=null,y=null,C=null,M=null,A=null,b=new ne(0,0,0),L=0,R=!1,O=null,H=null,F=null,z=null,V=null,nt.set(0,0,i.canvas.width,i.canvas.height),Ct.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:ht,bindFramebuffer:Wt,getBoundFramebuffer:Nt,drawBuffers:Gt,useProgram:Jt,setBlending:gt,setMaterial:yt,setFlipSided:_t,setCullFace:jt,setLineWidth:Ot,setPolygonOffset:Yt,setScissorTest:he,activeTexture:_e,bindTexture:D,unbindTexture:Me,compressedTexImage2D:Zt,compressedTexImage3D:pe,texImage2D:q,texImage3D:ft,pixelStorei:St,getParameter:lt,updateUBOMapping:$,uniformBlockBinding:Mt,texStorage2D:T,texStorage3D:v,texSubImage2D:ut,texSubImage3D:Te,compressedTexSubImage2D:Kt,compressedTexSubImage3D:qt,scissor:wt,viewport:it,reset:Ft}}function z1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,_=new FinalizationRegistry(T=>m.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):Rr("canvas")}function x(T,v,q){let ft=1,lt=qt(T);if((lt.width>q||lt.height>q)&&(ft=q/Math.max(lt.width,lt.height)),ft<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let St=Math.floor(ft*lt.width),wt=Math.floor(ft*lt.height);d===void 0&&(d=g(St,wt));let it=v?g(St,wt):d;return it.width=St,it.height=wt,it.getContext("2d").drawImage(T,0,0,St,wt),ee("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+St+"x"+wt+")."),it}else return"data"in T&&ee("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),T;return T}function E(T){return T.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function y(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,v,q,ft,lt,St=!1){if(T!==null){if(i[T]!==void 0)return i[T];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let wt;ft&&(wt=t.get("EXT_texture_norm16"),wt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=v;if(v===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8),q===i.UNSIGNED_SHORT&&wt&&(it=wt.R16_EXT),q===i.SHORT&&wt&&(it=wt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),v===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8),q===i.UNSIGNED_SHORT&&wt&&(it=wt.RG16_EXT),q===i.SHORT&&wt&&(it=wt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),v===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),v===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),v===i.RGB&&(q===i.UNSIGNED_SHORT&&wt&&(it=wt.RGB16_EXT),q===i.SHORT&&wt&&(it=wt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),v===i.RGBA){let $=St?Cr:ge.getTransfer(lt);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=$===ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&wt&&(it=wt.RGBA16_EXT),q===i.SHORT&&wt&&(it=wt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function A(T,v){let q;return T?v===null||v===Qn||v===_s?q=i.DEPTH24_STENCIL8:v===zn?q=i.DEPTH32F_STENCIL8:v===sr&&(q=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Qn||v===_s?q=i.DEPTH_COMPONENT24:v===zn?q=i.DEPTH_COMPONENT32F:v===sr&&(q=i.DEPTH_COMPONENT16),q}function b(T,v){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ne&&T.minFilter!==Ye?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function L(T){let v=new WeakRef(T);n.get(T).__ref=v,m.add(v),_.register(T,v,v)}function R(T){let v=n.get(T).__ref;v!==void 0&&(m.delete(v),_.unregister(v))}function O(T){F(T.target)}function H(T){z(T.target)}function F(T){T.removeEventListener("dispose",O),R(T),J(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&f.delete(T)}function z(T){T.removeEventListener("dispose",H),R(T),ct(T)}function V(){for(let T of m){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?z(v):F(v))}m.clear(),f.clear()}function J(T){let v=n.get(T);if(v.__webglInit===void 0)return;let q=T.source,ft=u.get(q);if(ft){let lt=ft[v.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&W(T),Object.keys(ft).length===0&&u.delete(q)}n.remove(T)}function W(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let q=T.source,ft=u.get(q);delete ft[v.__cacheKey],a.memory.textures--}function ct(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let q=T.depthTexture;if(q&&q.renderTarget===T&&F(q),T.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(v.__webglFramebuffer[lt]))for(let St=0;St<v.__webglFramebuffer[lt].length;St++)i.deleteFramebuffer(v.__webglFramebuffer[lt][St]);else i.deleteFramebuffer(v.__webglFramebuffer[lt]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[lt])}else{if(Array.isArray(v.__webglFramebuffer))for(let lt=0;lt<v.__webglFramebuffer.length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[lt]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let lt=0;lt<v.__webglColorRenderbuffer.length;lt++)v.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[lt]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let ft=T.textures;for(let lt=0,St=ft.length;lt<St;lt++){let wt=n.get(ft[lt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),a.memory.textures--),n.remove(ft[lt])}n.remove(T)}let Q=0;function at(){Q=0}function vt(){return Q}function Ut(T){Q=T}function se(){let T=Q;return T>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,T}function nt(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function Ct(T,v){let q=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&q.__version!==T.version){let ft=T.image;if(ft===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(q,T,v);return}}else T.isExternalTexture&&(q.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+v)}function kt(T,v){let q=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){gt(q,T,v);return}else T.isExternalTexture&&(q.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+v)}function st(T,v){let q=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){gt(q,T,v);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+v)}function ot(T,v){let q=n.get(T);if(T.version>0&&q.__version!==T.version){yt(q,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+v)}let ht={[os]:i.REPEAT,[ni]:i.CLAMP_TO_EDGE,[Mo]:i.MIRRORED_REPEAT},Wt={[Ne]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[$c]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[sd]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},Nt={[ld]:i.NEVER,[ch]:i.ALWAYS,[cd]:i.LESS,[oh]:i.LEQUAL,[hd]:i.EQUAL,[lh]:i.GEQUAL,[ud]:i.GREATER,[dd]:i.NOTEQUAL};function Gt(T,v){let q=v.magFilter,ft=v.minFilter;if(v.type===zn&&v.format!==si&&v.format!==oi&&t.has("OES_texture_float_linear")===!1&&((q!==Ne||ft!==Ne&&ft!==tl)&&ii("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ne,ft=ft!==Ne&&ft!==Ye&&v.mipmaps.length>0?tl:Ne),i.texParameteri(T,i.TEXTURE_WRAP_S,ht[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ht[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ht[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Wt[q]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Wt[ft]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Nt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ne||v.minFilter!==$c&&v.minFilter!==As||v.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Jt(T,v){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",O),L(v));let ft=v.source,lt=u.get(ft);lt===void 0&&(lt={},u.set(ft,lt));let St=nt(v);if(St!==T.__cacheKey){lt[St]===void 0&&(lt[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),lt[St].usedTimes++;let wt=lt[T.__cacheKey];wt!==void 0&&(lt[T.__cacheKey].usedTimes--,wt.usedTimes===0&&W(v)),T.__cacheKey=St,T.__webglTexture=lt[St].texture}return q}function et(T,v,q){return Math.floor(Math.floor(T/q)/v)}function At(T,v,q,ft){let St=T.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,q,ft,v.data);else{St.sort((Ft,P)=>Ft.start-P.start);let wt=0;for(let Ft=1;Ft<St.length;Ft++){let P=St[wt],tt=St[Ft],mt=P.start+P.count,xt=et(tt.start,v.width,4),Tt=et(P.start,v.width,4);tt.start<=mt+1&&xt===Tt&&et(tt.start+tt.count-1,v.width,4)===xt?P.count=Math.max(P.count,tt.start+tt.count-P.start):(++wt,St[wt]=tt)}St.length=wt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let Ft=0,P=St.length;Ft<P;Ft++){let tt=St[Ft],mt=Math.floor(tt.start/4),xt=Math.ceil(tt.count/4),Tt=mt%v.width,Dt=Math.floor(mt/v.width),te=xt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Dt,te,pt,q,ft,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function gt(T,v,q){let ft=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ft=i.TEXTURE_3D);let lt=Jt(T,v),St=v.source;e.bindTexture(ft,T.__webglTexture,i.TEXTURE0+q);let wt=n.get(St);if(St.version!==wt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let pt=ge.getPrimaries(ge.workingColorSpace),le=v.colorSpace===Ci?null:ge.getPrimaries(v.colorSpace),zt=v.colorSpace===Ci||pt===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=x(v.image,!1,s.maxTextureSize);$=Kt(v,$);let Mt=r.convert(v.format,v.colorSpace),Ft=r.convert(v.type),P=M(v.internalFormat,Mt,Ft,v.normalized,v.colorSpace,v.isVideoTexture);Gt(ft,v);let tt,mt=v.mipmaps,xt=v.isVideoTexture!==!0,Tt=wt.__version===void 0||lt===!0,Dt=St.dataReady,te=b(v,$);if(v.isDepthTexture)P=A(v.format===oi,v.type),Tt&&(xt?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,Mt,Ft,null));else if(v.isDataTexture)if(mt.length>0){xt&&Tt&&e.texStorage2D(i.TEXTURE_2D,te,P,mt[0].width,mt[0].height);for(let pt=0,le=mt.length;pt<le;pt++)tt=mt[pt],xt?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,tt.width,tt.height,Mt,Ft,tt.data):e.texImage2D(i.TEXTURE_2D,pt,P,tt.width,tt.height,0,Mt,Ft,tt.data);v.generateMipmaps=!1}else xt?(Tt&&e.texStorage2D(i.TEXTURE_2D,te,P,$.width,$.height),Dt&&At(v,$,Mt,Ft)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,Mt,Ft,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){xt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,P,mt[0].width,mt[0].height,$.depth);for(let pt=0,le=mt.length;pt<le;pt++)if(tt=mt[pt],v.format!==Zn)if(Mt!==null)if(xt){if(Dt)if(v.layerUpdates.size>0){let zt=xh(tt.width,tt.height,v.format,v.type);for(let Pt of v.layerUpdates){let ue=tt.data.subarray(Pt*zt/tt.data.BYTES_PER_ELEMENT,(Pt+1)*zt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Pt,tt.width,tt.height,1,Mt,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,$.depth,Mt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,P,tt.width,tt.height,$.depth,0,tt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Dt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,$.depth,Mt,Ft,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,P,tt.width,tt.height,$.depth,0,Mt,Ft,tt.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{xt&&Tt&&e.texStorage2D(i.TEXTURE_2D,te,P,mt[0].width,mt[0].height);for(let pt=0,le=mt.length;pt<le;pt++)tt=mt[pt],v.format!==Zn?Mt!==null?xt?Dt&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,tt.width,tt.height,Mt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,P,tt.width,tt.height,0,tt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,tt.width,tt.height,Mt,Ft,tt.data):e.texImage2D(i.TEXTURE_2D,pt,P,tt.width,tt.height,0,Mt,Ft,tt.data)}else if(v.isDataArrayTexture)if(xt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,P,$.width,$.height,$.depth),Dt)if(v.layerUpdates.size>0){let pt=xh($.width,$.height,v.format,v.type);for(let le of v.layerUpdates){let zt=$.data.subarray(le*pt/$.data.BYTES_PER_ELEMENT,(le+1)*pt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,$.width,$.height,1,Mt,Ft,zt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Mt,Ft,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,Mt,Ft,$.data);else if(v.isData3DTexture)xt?(Tt&&e.texStorage3D(i.TEXTURE_3D,te,P,$.width,$.height,$.depth),Dt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Mt,Ft,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,Mt,Ft,$.data);else if(v.isFramebufferTexture){if(Tt)if(xt)e.texStorage2D(i.TEXTURE_2D,te,P,$.width,$.height);else{let pt=$.width,le=$.height;for(let zt=0;zt<te;zt++)e.texImage2D(i.TEXTURE_2D,zt,P,pt,le,0,Mt,Ft,null),pt>>=1,le>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==pt){pt.appendChild($),f.add(v),pt.onpaint=ue=>{let De=ue.changedElements;for(let xn of f)De.includes(xn.image)&&(xn.needsUpdate=!0)},pt.requestPaint();return}let le;try{le=pt.getElementImageDefaultSize($)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;pt.requestPaint();return}let zt=Math.ceil(le.width),Pt=Math.ceil(le.height);if(zt===0||Pt===0)return;(Tt||T.__width!==zt||T.__height!==Pt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,zt,Pt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=zt,T.__height=Pt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:zt,height:Pt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(xt&&Tt){let pt=qt(mt[0]);e.texStorage2D(i.TEXTURE_2D,te,P,pt.width,pt.height)}for(let pt=0,le=mt.length;pt<le;pt++)tt=mt[pt],xt?Dt&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Mt,Ft,tt):e.texImage2D(i.TEXTURE_2D,pt,P,Mt,Ft,tt);v.generateMipmaps=!1}else if(xt){if(Tt){let pt=qt($);e.texStorage2D(i.TEXTURE_2D,te,P,pt.width,pt.height)}Dt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ft,$)}else e.texImage2D(i.TEXTURE_2D,0,P,Mt,Ft,$);E(v)&&v.mipmapsAutoUpdate===!0&&y(ft),wt.__version=St.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function yt(T,v,q){if(v.image.length!==6)return;let ft=Jt(T,v),lt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+q);let St=n.get(lt);if(lt.version!==St.__version||ft===!0){e.activeTexture(i.TEXTURE0+q);let wt=ge.getPrimaries(ge.workingColorSpace),it=v.colorSpace===Ci?null:ge.getPrimaries(v.colorSpace),$=v.colorSpace===Ci||wt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let Mt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ft=v.image[0]&&v.image[0].isDataTexture,P=[];for(let Pt=0;Pt<6;Pt++)!Mt&&!Ft?P[Pt]=x(v.image[Pt],!0,s.maxCubemapSize):P[Pt]=Ft?v.image[Pt].image:v.image[Pt],P[Pt]=Kt(v,P[Pt]);let tt=P[0],mt=r.convert(v.format,v.colorSpace),xt=r.convert(v.type),Tt=M(v.internalFormat,mt,xt,v.normalized,v.colorSpace),Dt=v.isVideoTexture!==!0,te=St.__version===void 0||ft===!0,pt=lt.dataReady,le=b(v,tt);Gt(i.TEXTURE_CUBE_MAP,v);let zt;if(v.isDepthTexture){if(Tt=A(v.format===oi,v.type),te)if(Dt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,tt.width,tt.height);else for(let Pt=0;Pt<6;Pt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,tt.width,tt.height,0,mt,xt,null)}else if(Mt){Dt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Tt,tt.width,tt.height);for(let Pt=0;Pt<6;Pt++){zt=P[Pt].mipmaps;for(let ue=0;ue<zt.length;ue++){let De=zt[ue];v.format!==Zn?mt!==null?Dt?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,0,0,De.width,De.height,mt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,Tt,De.width,De.height,0,De.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,0,0,De.width,De.height,mt,xt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue,Tt,De.width,De.height,0,mt,xt,De.data)}}}else{if(zt=v.mipmaps,Dt&&te){zt.length>0&&le++;let Pt=qt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,le,Tt,Pt.width,Pt.height)}for(let Pt=0;Pt<6;Pt++)if(Ft){Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,P[Pt].width,P[Pt].height,mt,xt,P[Pt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,P[Pt].width,P[Pt].height,0,mt,xt,P[Pt].data);for(let ue=0;ue<zt.length;ue++){let xn=zt[ue].image[Pt].image;Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,0,0,xn.width,xn.height,mt,xt,xn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,Tt,xn.width,xn.height,0,mt,xt,xn.data)}}else{Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,0,0,mt,xt,P[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0,Tt,mt,xt,P[Pt]);for(let ue=0;ue<zt.length;ue++){let De=zt[ue];Dt?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,0,0,mt,xt,De.image[Pt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,ue+1,Tt,mt,xt,De.image[Pt])}}}E(v)&&v.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),St.__version=lt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function _t(T,v,q,ft,lt,St){let wt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),$=M(q.internalFormat,wt,it,q.normalized,q.colorSpace),Mt=n.get(v),Ft=n.get(q);if(Ft.__renderTarget=v,!Mt.__hasExternalTextures){let P=Math.max(1,v.width>>St),tt=Math.max(1,v.height>>St);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,St,$,P,tt,v.depth,0,wt,it,null):e.texImage2D(lt,St,$,P,tt,0,wt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,lt,Ft.__webglTexture,0,pe(v)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,lt,Ft.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(T,v,q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let ft=v.depthTexture,lt=ft&&ft.isDepthTexture?ft.type:null,St=A(v.stencilBuffer,lt),wt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),St,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),St,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,St,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,T)}else{let ft=v.textures;for(let lt=0;lt<ft.length;lt++){let St=ft[lt],wt=r.convert(St.format,St.colorSpace),it=r.convert(St.type),$=M(St.internalFormat,wt,it,St.normalized,St.colorSpace);ut(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(v),$,v.width,v.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(T,v,q){let ft=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(v.depthTexture);lt.__renderTarget=v;let St=ft?v.depthTexture.image[0]:v.depthTexture.image;(!lt.__webglTexture||St.width!==v.width||St.height!==v.height)&&(St.width=v.width,St.height=v.height,v.depthTexture.needsUpdate=!0),ft?ot(v.depthTexture,0):Ct(v.depthTexture,0);let wt=lt.__webglTexture,it=pe(v),$=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Mt=v.depthTexture.format===oi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===si)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,$,wt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,$,wt,0);else if(v.depthTexture.format===oi)ut(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,$,wt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,$,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Yt(T){let v=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let ft=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ft){let lt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ft.removeEventListener("dispose",lt)};ft.addEventListener("dispose",lt),v.__depthDisposeCallback=lt}v.__boundDepthTexture=ft}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)Ot(v.__webglFramebuffer[ft],T,ft);else T.texture.mipmaps.length>0?Ot(v.__webglFramebuffer[0],T,0):Ot(v.__webglFramebuffer,T,0);else if(q){v.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ft]),v.__webglDepthbuffer[ft]===void 0)v.__webglDepthbuffer[ft]=i.createRenderbuffer(),jt(v.__webglDepthbuffer[ft],T,!1);else{let lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=v.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,St)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),jt(v.__webglDepthbuffer,T,!1);else{let lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,v,q){let ft=n.get(T);v!==void 0&&_t(ft.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Yt(T)}function _e(T){let v=T.texture,q=n.get(T),ft=n.get(v);T.addEventListener("dispose",H),L(T);let lt=T.textures,St=T.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=v.version,a.memory.textures++),St){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(v.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let $=0;$<v.mipmaps.length;$++)q.__webglFramebuffer[it][$]=i.createFramebuffer()}else q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(v.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<v.mipmaps.length;it++)q.__webglFramebuffer[it]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(wt)for(let it=0,$=lt.length;it<$;it++){let Mt=n.get(lt[it]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ut(T)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let $=lt[it];q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let Mt=r.convert($.format,$.colorSpace),Ft=r.convert($.type),P=M($.internalFormat,Mt,Ft,$.normalized,$.colorSpace,T.isXRRenderTarget===!0),tt=pe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(q.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Gt(i.TEXTURE_CUBE_MAP,v);for(let it=0;it<6;it++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)_t(q.__webglFramebuffer[it][$],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,$);else _t(q.__webglFramebuffer[it],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(v)?y(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let it=0,$=lt.length;it<$;it++){let Mt=lt[it],Ft=n.get(Mt),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Ft.__webglTexture),Gt(P,Mt),_t(q.__webglFramebuffer,T,Mt,i.COLOR_ATTACHMENT0+it,P,0),E(Mt)&&y(P)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ft.__webglTexture),Gt(it,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)_t(q.__webglFramebuffer[$],T,v,i.COLOR_ATTACHMENT0,it,$);else _t(q.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,it,0);E(v)?y(it):v.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Yt(T)}function D(T){let v=T.textures;for(let q=0,ft=v.length;q<ft;q++){let lt=v[q];if(E(lt)&&lt.mipmapsAutoUpdate===!0){let St=C(T),wt=n.get(lt).__webglTexture;e.bindTexture(St,wt),y(St),e.unbindTexture()}}}let Me=[];function Zt(T){if(T.samples>0){if(ut(T)===!1){let v=T.textures,q=T.width,ft=T.height,lt=i.COLOR_BUFFER_BIT,St=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(T),it=v.length>1;if(it)for(let Mt=0;Mt<v.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<v.length;Mt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Ft=n.get(v[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ft,0)}i.blitFramebuffer(0,0,q,ft,0,0,q,ft,lt,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Mt),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Me.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Mt=0;Mt<v.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let Ft=n.get(v[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,Ft,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function pe(T){return Math.min(s.maxSamples,T.samples)}function ut(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Kt(T,v){let q=T.colorSpace,ft=T.format,lt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||q!==Tr&&q!==Ci&&(ge.getTransfer(q)===ye?(ft!==Zn||lt!==vn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",q)),v}function qt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=at,this.getTextureUnits=vt,this.setTextureUnits=Ut,this.setTexture2D=Ct,this.setTexture2DArray=kt,this.setTexture3D=st,this.setTextureCube=ot,this.rebindTextures=he,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Yt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ut,this.dispose=V}function H1(i,t){function e(n,s=Ci){let r,a=ge.getTransfer(s);if(n===vn)return i.UNSIGNED_BYTE;if(n===nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===th)return i.BYTE;if(n===eh)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===Qe)return i.HALF_FLOAT;if(n===sh)return i.ALPHA;if(n===rh)return i.RGB;if(n===Zn)return i.RGBA;if(n===si)return i.DEPTH_COMPONENT;if(n===oi)return i.DEPTH_STENCIL;if(n===ah)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===Yi)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===xa||n===va||n===ya||n===Sa)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===ll||n===cl||n===hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===ba||n===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ul||n===dl)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===pl)return r.COMPRESSED_R11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===_l||n===xl||n===vl||n===yl||n===Sl||n===bl||n===Ml||n===El||n===wl||n===Tl||n===Cl||n===Rl||n===Il)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ml)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ul||n===Nl||n===Ma||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ul)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function q1(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,gh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,E,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),_(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,x,E):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ke&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ke&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=t.get(g),E=x.envMap,y=x.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(W1.makeRotationFromEuler(y)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(ef),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ke&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function _(p,g){let x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X1(i,t,e,n){let s={},r={};function a(x,E){let y=E.program;n.uniformBlockBinding(x,y,s[x.id])}function o(x,E){let y=s[x.id];y===void 0&&(m(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));let C=E.program;n.updateUBOMapping(x,C);let M=t.render.frame;r[x.id]!==M&&(c(x),r[x.id]=M)}function l(x){let E=i.createBuffer(),y=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,y,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],y=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,A=y.length;M<A;M++){let b=y[M];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],M,L,C);else h(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,y,C){if(d(x,E,y,C)===!0){let M=x.__offset,A=x.value;if(Array.isArray(A)){let b=0;for(let L=0;L<A.length;L++){let R=A[L],O=_(R,!0);f(R,x.__data,b),b+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(A,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function f(x,E,y){typeof x=="number"||typeof x=="boolean"?E[y]=x:x.isMatrix3?(E[y]=x.elements[0],E[y+1]=x.elements[1],E[y+2]=x.elements[2],E[y+3]=0,E[y+4]=x.elements[3],E[y+5]=x.elements[4],E[y+6]=x.elements[5],E[y+7]=0,E[y+8]=x.elements[6],E[y+9]=x.elements[7],E[y+10]=x.elements[8],E[y+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-y),y):x.toArray(E,y)}function d(x,E,y,C){let M=x.value,A=E+"_"+y;if(Array.isArray(M)){C[A]===void 0&&(C[A]=[]);let b=C[A],L=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(L=!0);return L}return u(M,C,A)}function u(x,E,y){if(E[y]===void 0)return typeof x=="number"||typeof x=="boolean"?E[y]=x:ArrayBuffer.isView(x)?E[y]=x.slice():E[y]=x.clone(),!0;{let C=E[y];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return E[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function m(x){let E=x.uniforms,y=0,C=16;for(let A=0,b=E.length;A<b;A++){let L=Array.isArray(E[A])?E[A]:[E[A]];for(let R=0,O=L.length;R<O;R++){let H=L[R],F=Array.isArray(H.value)?H.value:[H.value],z=Array.isArray(E[A])||Array.isArray(H.value),V=y;for(let W=0,ct=F.length;W<ct;W++){let Q=F[W],at=_(Q,z),vt=y%C,Ut=vt%at.boundary,se=vt+Ut;y+=Ut,se!==0&&C-se<at.storage&&(y+=C-se),W===0&&(V=y),y+=at.storage}let J=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new J((y-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}let M=y%C;return M>0&&(y+=C-M),x.__size=y,x.__cache={},this}function _(x,E){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let E=x.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}function J1(){return li===null&&(li=new Io(j1,16,16,Yi,Qe),li.name="DFG_LUT",li.minFilter=Ye,li.magFilter=Ye,li.wrapS=ni,li.wrapT=ni,li.generateMipmaps=!1,li.needsUpdate=!0),li}var lm,cm,hm,um,dm,fm,pm,mm,gm,Am,_m,xm,vm,ym,Sm,bm,Mm,Em,wm,Tm,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Bm,Om,km,zm,Hm,Vm,Gm,Wm,qm,Xm,jm,Jm,Ym,Km,Qm,Zm,$m,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,Ag,_g,xg,vg,yg,Sg,bg,Mg,Eg,wg,Tg,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Bg,Og,kg,zg,Hg,Vg,Gg,Wg,qg,Xg,jg,Jg,Yg,Kg,Qg,Zg,$g,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,A0,_0,x0,v0,y0,S0,b0,M0,E0,w0,T0,C0,R0,I0,P0,L0,D0,U0,N0,F0,B0,O0,k0,z0,fe,Ca,Hl,H0,wd,V0,bh,Lt,An,kl,W0,Xd,Td,K0,Q0,jd,Jd,Z0,$0,tA,Gl,uA,Yd,Kd,Qd,Zd,$d,tf,Cd,Rd,Id,Pd,Ld,Mh,Eh,wh,yh,rr,t1,e1,Nd,r1,zl,u1,f1,m1,A1,x1,S1,Ch,Rh,I1,U1,N1,F1,B1,Wd,wa,Sh,V1,G1,Ih,Ph,W1,ef,j1,li,Wl,yn=ke(()=>{vh();vh();lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pm=`#ifdef USE_AOMAP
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
#endif`,mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gm=`#ifdef USE_BATCHING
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
#endif`,Am=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Om=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,km=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Km=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$m=`#ifdef USE_ANISOTROPY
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ag=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Sg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,Mg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ug=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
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
}`,Bg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Qg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#ifdef USE_TRANSMISSION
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l0=`uniform sampler2D t2D;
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
}`,c0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h0=`uniform float backgroundBlurriness;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f0=`#include <common>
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
}`,p0=`#if DEPTH_PACKING == 3200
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
}`,m0=`#define DISTANCE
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
}`,g0=`#define DISTANCE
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
}`,A0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`uniform float scale;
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#include <common>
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,E0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,T0=`#define NORMAL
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
}`,C0=`#define NORMAL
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
}`,R0=`#define PHONG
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
}`,I0=`#define PHONG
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
}`,P0=`#define STANDARD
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
}`,L0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,U0=`#define TOON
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
}`,N0=`uniform float size;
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
}`,F0=`uniform vec3 diffuse;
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
}`,B0=`#include <common>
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
}`,O0=`uniform vec3 color;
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
}`,k0=`uniform float rotation;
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
}`,z0=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:lm,alphahash_pars_fragment:cm,alphamap_fragment:hm,alphamap_pars_fragment:um,alphatest_fragment:dm,alphatest_pars_fragment:fm,aomap_fragment:pm,aomap_pars_fragment:mm,batching_pars_vertex:gm,batching_vertex:Am,begin_vertex:_m,beginnormal_vertex:xm,bsdfs:vm,iridescence_fragment:ym,bumpmap_pars_fragment:Sm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:Mm,clipping_planes_pars_vertex:Em,clipping_planes_vertex:wm,color_fragment:Tm,color_pars_fragment:Cm,color_pars_vertex:Rm,color_vertex:Im,common:Pm,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Bm,colorspace_pars_fragment:Om,envmap_fragment:km,envmap_common_pars_fragment:zm,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:$m,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:qm,fog_fragment:Xm,fog_pars_fragment:jm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Ym,lights_lambert_fragment:Km,lights_lambert_pars_fragment:Qm,lights_pars_begin:Zm,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:dg,logdepthbuf_vertex:fg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:Ag,metalnessmap_fragment:_g,metalnessmap_pars_fragment:xg,morphinstance_vertex:vg,morphcolor_vertex:yg,morphnormal_vertex:Sg,morphtarget_pars_vertex:bg,morphtarget_vertex:Mg,normal_fragment_begin:Eg,normal_fragment_maps:wg,normal_pars_fragment:Tg,normal_pars_vertex:Cg,normal_vertex:Rg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Dg,iridescence_pars_fragment:Ug,opaque_fragment:Ng,packing:Fg,premultiplied_alpha_fragment:Bg,project_vertex:Og,dithering_fragment:kg,dithering_pars_fragment:zg,roughnessmap_fragment:Hg,roughnessmap_pars_fragment:Vg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Wg,shadowmap_vertex:qg,shadowmask_pars_fragment:Xg,skinbase_vertex:jg,skinning_pars_vertex:Jg,skinning_vertex:Yg,skinnormal_vertex:Kg,specularmap_fragment:Qg,specularmap_pars_fragment:Zg,tonemapping_fragment:$g,tonemapping_pars_fragment:t0,transmission_fragment:e0,transmission_pars_fragment:n0,uv_pars_fragment:i0,uv_pars_vertex:s0,uv_vertex:r0,worldpos_vertex:a0,background_vert:o0,background_frag:l0,backgroundCube_vert:c0,backgroundCube_frag:h0,cube_vert:u0,cube_frag:d0,depth_vert:f0,depth_frag:p0,distance_vert:m0,distance_frag:g0,equirect_vert:A0,equirect_frag:_0,linedashed_vert:x0,linedashed_frag:v0,meshbasic_vert:y0,meshbasic_frag:S0,meshlambert_vert:b0,meshlambert_frag:M0,meshmatcap_vert:E0,meshmatcap_frag:w0,meshnormal_vert:T0,meshnormal_frag:C0,meshphong_vert:R0,meshphong_frag:I0,meshphysical_vert:P0,meshphysical_frag:L0,meshtoon_vert:D0,meshtoon_frag:U0,points_vert:N0,points_frag:F0,shadow_vert:B0,shadow_frag:O0,sprite_vert:k0,sprite_frag:z0},Ca=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:wi});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===As&&(e.minFilter=Ye),new tr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new tr(1,10,null),this._boxMesh=new ze(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Ji?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};H0=256,wd=256,V0=512,bh=class{constructor(t){this._cubeMapGenerator=new Hl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),H0),o=Math.min(2*a,wd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vl(a,!1,!1),n.texture.minFilter=Ye);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=G0());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Ji?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),wd),V0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Lt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},An={basic:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:ln([Lt.common,Lt.specularmap,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:ln([Lt.common,Lt.envmap,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.roughnessmap,Lt.metalnessmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:ln([Lt.common,Lt.aomap,Lt.lightmap,Lt.emissivemap,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.gradientmap,Lt.fog,Lt.lights,{emissive:{value:new ne(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,Lt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:ln([Lt.points,Lt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:ln([Lt.common,Lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:ln([Lt.common,Lt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:ln([Lt.common,Lt.bumpmap,Lt.normalmap,Lt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:ln([Lt.sprite,Lt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:ln([Lt.common,Lt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:ln([Lt.lights,Lt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};An.physical={uniforms:ln([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ce},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};kl={r:0,b:0,g:0},W0=new Se,Xd=new ce;Xd.set(-1,0,0,0,1,0,0,0,1);Td=256,K0=3,Q0=20,jd=256,Jd=16,Z0=3,$0=new I,tA=new ne,Gl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=$0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(tA));let p=new tr(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,Ea(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Ji?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vl(t,!1,!1),n=Math.log2(t)-K0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=eA(),this._integrationMaterial=nA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Z0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};uA={[ua]:"LINEAR_TONE_MAPPING",[da]:"REINHARD_TONE_MAPPING",[fa]:"CINEON_TONE_MAPPING",[gs]:"ACES_FILMIC_TONE_MAPPING",[ma]:"AGX_TONE_MAPPING",[ga]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};Yd=new pn,Kd=new Si(1,1),Qd=new Or(1),Zd=new Pr,$d=new Co,tf=new Br,Cd=[],Rd=[],Id=new Float32Array(16),Pd=new Float32Array(9),Ld=new Float32Array(4);Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=LA(e.type)}},Eh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ZA(e.type)}},wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;rr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);$A(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};t1=37297,e1=0;Nd=new ce;r1={[ua]:"Linear",[da]:"Reinhard",[fa]:"Cineon",[gs]:"ACESFilmic",[ma]:"AgX",[ga]:"Neutral",[pa]:"Custom"};zl=new I;u1=/^[ \t]*#include +<([\w\d./]+)>/gm;f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;m1={[fs]:"SHADOWMAP_TYPE_PCF",[nr]:"SHADOWMAP_TYPE_VSM"};A1={[Ji]:"ENVMAP_MODE_REFRACTION"};x1={[Qc]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};S1=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=S1++,this.code=t,this.usedTimes=0}};I1=0;U1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N1=`uniform sampler2D shadow_pass;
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
}`,F1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],B1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Wd=new Se,wa=new I,Sh=new I;V1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G1=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:V1,fragmentShader:G1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",p=new Ih,g={},x=e.getContextAttributes(),E=null,y=null,C=[],M=[],A=new rt,b=null,L=null,R=new Je;R.viewport=new be;let O=new Je;O.viewport=new be;let H=[R,O],F=new $o,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Ct=C[nt];return Ct===void 0&&(Ct=new qs,C[nt]=Ct),Ct.getTargetRaySpace()},this.getControllerGrip=function(nt){let Ct=C[nt];return Ct===void 0&&(Ct=new qs,C[nt]=Ct),Ct.getGripSpace()},this.getHand=function(nt){let Ct=C[nt];return Ct===void 0&&(Ct=new qs,C[nt]=Ct),Ct.getHandSpace()};function J(nt){let Ct=M.indexOf(nt.inputSource);if(Ct===-1)return;let kt=C[Ct];kt!==void 0&&(kt.update(nt.inputSource,nt.frame,c||a),kt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function W(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ct);for(let nt=0;nt<C.length;nt++){let Ct=M[nt];Ct!==null&&(M[nt]=null,C[nt].disconnect(Ct))}z=null,V=null,p.reset();for(let nt in g)delete g[nt];if(t.setRenderTarget(E),u=null,d=null,f=null,s=null,y=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),L!==null){let nt=L.camera;nt.fov=L.fov,nt.zoom=L.zoom,nt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ct),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,st=null,ot=null;x.depth&&(ot=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=x.stencil?oi:si,st=x.stencil?_s:Qn);let ht={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Ge(d.textureWidth,d.textureHeight,{format:Zn,type:vn,depthTexture:new Si(d.textureWidth,d.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let kt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Ge(u.framebufferWidth,u.framebufferHeight,{format:Zn,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ct(nt){for(let Ct=0;Ct<nt.removed.length;Ct++){let kt=nt.removed[Ct],st=M.indexOf(kt);st>=0&&(M[st]=null,C[st].disconnect(kt))}for(let Ct=0;Ct<nt.added.length;Ct++){let kt=nt.added[Ct],st=M.indexOf(kt);if(st===-1){for(let ht=0;ht<C.length;ht++)if(ht>=M.length){M.push(kt),st=ht;break}else if(M[ht]===null){M[ht]=kt,st=ht;break}if(st===-1)break}let ot=C[st];ot&&ot.connect(kt)}}function Q(nt,Ct){Ct===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Ct.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Ct=nt.near,kt=nt.far;p.texture!==null&&(p.depthNear>0&&(Ct=p.depthNear),p.depthFar>0&&(kt=p.depthFar)),F.near=O.near=R.near=Ct,F.far=O.far=R.far=kt,(z!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,V=F.far),F.layers.mask=nt.layers.mask|6,R.layers.mask=F.layers.mask&-5,O.layers.mask=F.layers.mask&-3;let st=nt.parent,ot=F.cameras;Q(F,st);for(let ht=0;ht<ot.length;ht++)Q(ot[ht],st);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&nt.isPerspectiveCamera&&(L={camera:nt,fov:nt.fov,zoom:nt.zoom}),at(nt,F,st)};function at(nt,Ct,kt){kt===null?nt.matrix.copy(Ct.matrixWorld):(nt.matrix.copy(kt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Ct.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Ct.projectionMatrix),nt.projectionMatrixInverse.copy(Ct.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Vs*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(nt){l=nt,d!==null&&(d.fixedFoveation=nt),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(nt){return g[nt]};let vt=null;function Ut(nt,Ct){if(h=Ct.getViewerPose(c||a),m=Ct,h!==null){let kt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let st=!1;kt.length!==F.cameras.length&&(F.cameras.length=0,st=!0);for(let Nt=0;Nt<kt.length;Nt++){let Gt=kt[Nt],Jt=null;if(u!==null)Jt=u.getViewport(Gt);else{let At=f.getViewSubImage(d,Gt);Jt=At.viewport,Nt===0&&(t.setRenderTargetTextures(y,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(y))}let et=H[Nt];et===void 0&&(et=new Je,et.layers.enable(Nt),et.viewport=new be,H[Nt]=et),et.matrix.fromArray(Gt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Gt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),Nt===0&&(F.matrix.copy(et.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),st===!0&&F.cameras.push(et)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let Nt=f.getDepthInformation(kt[0]);Nt&&Nt.isValid&&Nt.texture&&p.init(Nt,s.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let Nt=0;Nt<kt.length;Nt++){let Gt=kt[Nt].camera;if(Gt){let Jt=g[Gt];Jt||(Jt=new kr,g[Gt]=Jt);let et=f.getCameraImage(Gt);Jt.sourceTexture=et}}}}for(let kt=0;kt<C.length;kt++){let st=M[kt],ot=C[kt];st!==null&&ot!==void 0&&ot.update(st,Ct,c||a)}vt&&vt(nt,Ct),Ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ct}),m=null}let se=new qd;se.setAnimationLoop(Ut),this.setAnimationLoop=function(nt){vt=nt},this.dispose=function(){}}},W1=new Se,ef=new ce;ef.set(-1,0,0,0,1,0,0,0,1);j1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;Wl=class{constructor(t={}){let{canvas:e=fd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=vn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let _=u,p=new Set([al,rl,sl]),g=new Set([vn,Qn,sr,_s,nl,il]),x=new Uint32Array(4),E=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,A=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,H=null,F=null,z=null,V=null;this._outputColorSpace=fn;let J=0,W=0,ct=null,Q=-1,at=null,vt=new be,Ut=new be,se=null,nt=new ne(0),Ct=0,kt=e.width,st=e.height,ot=1,ht=null,Wt=null,Nt=new be(0,0,kt,st),Gt=new be(0,0,kt,st),Jt=!1,et=new Bi,At=new Po,gt=!1,yt=!1,_t=new Se,jt=new I,Ot=new be,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function _e(){return ct===null?ot:1}let D=n;function Me(S,U){return e.getContext(S,U)}let Zt,pe,ut,Te,Kt,qt,T,v,q,ft,lt,St,wt,it,$,Mt,Ft,P,tt,mt,xt,Tt,Dt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",le,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Pt,!1),D===null){let U="webgl2";if(D=Me(U,S),D===null)throw Me(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(S){throw e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),ie("WebGLRenderer: "+S.message),S}function te(){Zt=new rA(D),Zt.init(),xt=new H1(D,Zt),pe=new J0(D,Zt,t,xt),ut=new k1(D,Zt),pe.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),F=D.createFramebuffer(),z=D.createFramebuffer(),V=D.createFramebuffer(),Te=new lA(D),Kt=new E1,qt=new z1(D,Zt,ut,Kt,pe,xt,Te),T=new sA(R),v=new om(D),Tt=new X0(D,v),q=new aA(D,v,Te,Tt),ft=new hA(D,q,v,Tt,Te),P=new cA(D,pe,qt),$=new Y0(Kt),lt=new M1(R,T,Zt,pe,Tt,$),St=new q1(R,Kt),wt=new T1,it=new D1(Zt),Ft=new q0(R,T,ut,ft,m,l),Mt=new O1(R,ft,pe),Dt=new X1(D,Te,pe,ut),tt=new j0(D,Zt,Te),mt=new oA(D,Zt,Te),Te.programs=lt.programs,R.capabilities=pe,R.extensions=Zt,R.properties=Kt,R.renderLists=wt,R.shadowMap=Mt,R.state=ut,R.info=Te}_!==vn&&(L=new dA(_,e.width,e.height,o,s,r));let pt=new Ph(R,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S===void 0||S===ot||(ot=S,this.setSize(kt,st,!1))},this.getSize=function(S){return S.set(kt,st)},this.setSize=function(S,U,K=!0){if(pt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=S,st=U,e.width=Math.floor(S*ot),e.height=Math.floor(U*ot),K===!0&&(e.style.width=S+"px",e.style.height=U+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(kt*ot,st*ot).floor()},this.setDrawingBufferSize=function(S,U,K){kt=S,st=U,ot=K,e.width=Math.floor(S*K),e.height=Math.floor(U*K),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(_===vn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(Nt)},this.setViewport=function(S,U,K,X){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,U,K,X),ut.viewport(vt.copy(Nt).multiplyScalar(_e()).round())},this.getScissor=function(S){return S.copy(Gt)},this.setScissor=function(S,U,K,X){S.isVector4?Gt.set(S.x,S.y,S.z,S.w):Gt.set(S,U,K,X),ut.scissor(Ut.copy(Gt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(S){ut.setScissorTest(Jt=S)},this.setOpaqueSort=function(S){ht=S},this.setTransparentSort=function(S){Wt=S},this.getClearColor=function(S){return S.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor(...arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,K=!0){let X=0;if(S){let Y=!1;if(ct!==null){let Rt=ct.texture.format;Y=p.has(Rt)}if(Y){let Rt=ct.texture.type,Ht=g.has(Rt),It=Ft.getClearColor(),Bt=Ft.getClearAlpha(),$t=It.r,re=It.g,xe=It.b;Ht?(x[0]=$t,x[1]=re,x[2]=xe,x[3]=Bt,D.clearBufferuiv(D.COLOR,0,x)):(E[0]=$t,E[1]=re,E[2]=xe,E[3]=Bt,D.clearBufferiv(D.COLOR,0,E))}else X|=D.COLOR_BUFFER_BIT}U&&(X|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){e.removeEventListener("webglcontextlost",le,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Pt,!1),L!==null&&L.dispose(),Ft.dispose(),wt.dispose(),it.dispose(),qt.dispose(),Kt.dispose(),T.dispose(),ft.dispose(),q.dispose(),Tt.dispose(),Dt.dispose(),lt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",w),pt.removeEventListener("sessionend",k),B.stop()};function le(S){S.preventDefault(),Ir("WebGLRenderer: Context Lost."),O=!0}function zt(){Ir("WebGLRenderer: Context Restored."),O=!1;let S=Te.autoReset,U=Mt.enabled,K=Mt.autoUpdate,X=Mt.needsUpdate,Y=Mt.type;te(),Te.autoReset=S,Mt.enabled=U,Mt.autoUpdate=K,Mt.needsUpdate=X,Mt.type=Y}function Pt(S){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){let U=S.target;U.removeEventListener("dispose",ue),De(U)}function De(S){xn(S),Kt.remove(S)}function xn(S){let U=Kt.get(S).programs;U!==void 0&&(U.forEach(function(K){lt.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,K,X,Y,Rt){U===null&&(U=Yt);let Ht=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,It=Nn(S,U,K,X,Y);ut.setMaterial(X,Ht);let Bt=K.index,$t=1;if(X.wireframe===!0){if(Bt=q.getWireframeAttribute(K),Bt===void 0)return;$t=2}let re=K.drawRange,xe=K.attributes.position,Xt=re.start*$t,me=(re.start+re.count)*$t;Rt!==null&&(Xt=Math.max(Xt,Rt.start*$t),me=Math.min(me,(Rt.start+Rt.count)*$t)),Bt!==null?(Xt=Math.max(Xt,0),me=Math.min(me,Bt.count)):xe!=null&&(Xt=Math.max(Xt,0),me=Math.min(me,xe.count));let Be=me-Xt;if(Be<0||Be===1/0)return;Tt.setup(Y,X,It,K,Bt);let Ie,Re=tt;if(Bt!==null&&(Ie=v.get(Bt),Re=mt,Re.setIndex(Ie)),Y.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*_e()),Re.setMode(D.LINES)):Re.setMode(D.TRIANGLES);else if(Y.isLine){let en=X.linewidth;en===void 0&&(en=1),ut.setLineWidth(en*_e()),Y.isLineSegments?Re.setMode(D.LINES):Y.isLineLoop?Re.setMode(D.LINE_LOOP):Re.setMode(D.LINE_STRIP)}else Y.isPoints?Re.setMode(D.POINTS):Y.isSprite&&Re.setMode(D.TRIANGLES);if(Y.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let en=Y._multiDrawStarts,Vt=Y._multiDrawCounts,un=Y._multiDrawCount,Ee=Bt?v.get(Bt).bytesPerElement:1,$i=Kt.get(X).currentProgram.getUniforms();for(let nn=0;nn<un;nn++)$i.setValue(D,"_gl_DrawID",nn),Re.render(en[nn]/Ee,Vt[nn])}else if(Y.isInstancedMesh)Re.renderInstances(Xt,Be,Y.count);else if(K.isInstancedBufferGeometry){let en=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vt=Math.min(K.instanceCount,en);Re.renderInstances(Xt,Be,Vt)}else Re.render(Xt,Be)};function pr(S,U,K,X){H!==null&&S.isNodeMaterial&&H.setObject(X,S),gt===!0&&$.setState(S,K,!1),S.transparent===!0&&S.side===kn&&S.forceSinglePass===!1?(S.side=Ke,S.needsUpdate=!0,bt(S,U,X),S.side=ji,S.needsUpdate=!0,bt(S,U,X),S.side=kn):bt(S,U,X)}this.compile=function(S,U,K=null){K===null&&(K=S),H!==null&&H.renderStart(S,U,K),M=it.get(K),M.init(U),b.push(M),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),S!==K&&S.traverseVisible(function(Y){Y.isLight&&Y.layers.test(U.layers)&&(M.pushLight(Y),Y.castShadow&&M.pushShadow(Y))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),yt=this.localClippingEnabled,gt=$.init(this.clippingPlanes,yt),gt===!0&&$.setGlobalState(this.clippingPlanes,U),H!==null&&Mt.render(M.state.shadowsArray,K,U);let X=new Set;return S.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Rt=Y.material;if(Rt)if(Array.isArray(Rt))for(let Ht=0;Ht<Rt.length;Ht++){let It=Rt[Ht];pr(It,K,U,Y),X.add(It)}else pr(Rt,K,U,Y),X.add(Rt)}),M=b.pop(),H!==null&&H.renderEnd(),X},this.compileAsync=function(S,U,K=null){let X=this.compile(S,U,K);return new Promise(Y=>{function Rt(){if(X.forEach(function(Ht){let Bt=Kt.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&X.delete(Ht)}),X.size===0){Y(S);return}setTimeout(Rt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Ss=null;function ac(S){Ss&&Ss(S)}function w(){B.stop()}function k(){B.start()}let B=new qd;B.setAnimationLoop(ac),typeof self<"u"&&B.setContext(self),this.setAnimationLoop=function(S){Ss=S,pt.setAnimationLoop(S),S===null?B.stop():B.start()},pt.addEventListener("sessionstart",w),pt.addEventListener("sessionend",k),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(S,U);let K=pt.enabled===!0&&pt.isPresenting===!0,X=L!==null&&(ct===null||K)&&L.begin(R,ct);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(U),U=pt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,U,ct),M=it.get(S,b.length),M.init(U),M.state.textureUnits=qt.getTextureUnits(),b.push(M),_t.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?At.setFromArrayCamera(U):et.setFromProjectionMatrix(_t,Bn,U.reversedDepth),yt=this.localClippingEnabled,gt=$.init(this.clippingPlanes,yt),C=wt.get(S,A.length),C.init(),A.push(C),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ht=R.xr.getDepthSensingMesh();Ht!==null&&N(Ht,U,-1/0,R.sortObjects)}N(S,U,0,R.sortObjects),C.finish(),H!==null&&H.updateLights(M.state.lightsArray),R.sortObjects===!0&&C.sort(ht,Wt),he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,he&&Ft.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),gt===!0&&$.beginShadows();let Y=M.state.shadowsArray;if(Mt.render(Y,S,U),gt===!0&&$.endShadows(),(X&&L.hasRenderPass())===!1){let Ht=C.opaque,It=C.transmissive;if(M.setupLights(),U.isArrayCamera){let Bt=U.cameras;if(It.length>0)for(let $t=0,re=Bt.length;$t<re;$t++){let xe=Bt[$t];j(Ht,It,S,xe)}he&&Ft.render(S);for(let $t=0,re=Bt.length;$t<re;$t++){let xe=Bt[$t];G(C,S,xe,xe.viewport)}}else It.length>0&&j(Ht,It,S,U),he&&Ft.render(S),G(C,S,U)}ct!==null&&W===0&&(qt.updateMultisampleRenderTarget(ct),qt.updateRenderTargetMipmap(ct)),X&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,U),Tt.resetDefaultState(),Q=-1,at=null,b.pop(),b.length>0?(M=b[b.length-1],qt.setTextureUnits(M.state.textureUnits),gt===!0&&$.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?C=A[A.length-1]:C=null,H!==null&&H.renderEnd()};function N(S,U,K,X){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Ht=U.isArrayCamera?At:et;if(!S.frustumCulled||S.intersectsFrustum(Ht)){X&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let It=ft.update(S),Bt=S.material;Bt.visible&&C.push(S,It,Bt,K,Ot.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Ht=U.isArrayCamera?At:et;if(!S.frustumCulled||S.intersectsFrustum(Ht)){let It=ft.update(S),Bt=S.material;if(X&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Ot.copy(It.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(Bt)){let $t=It.groups;for(let re=0,xe=$t.length;re<xe;re++){let Xt=$t[re],me=Bt[Xt.materialIndex];me&&me.visible&&C.push(S,It,me,K,Ot.z,Xt,U)}}else Bt.visible&&C.push(S,It,Bt,K,Ot.z,null,U)}}}let Rt=S.children;for(let Ht=0,It=Rt.length;Ht<It;Ht++)N(Rt[Ht],U,K,X)}function G(S,U,K,X){let{opaque:Y,transmissive:Rt,transparent:Ht}=S;M.setupLightsView(K),gt===!0&&$.setGlobalState(R.clippingPlanes,K),X&&ut.viewport(vt.copy(X)),Y.length>0&&Z(Y,U,K),Rt.length>0&&Z(Rt,U,K),Ht.length>0&&Z(Ht,U,K),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function j(S,U,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let Xt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new Ge(1,1,{generateMipmaps:!0,type:Xt?Qe:vn,minFilter:As,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Rt=M.state.transmissionRenderTarget[X.id],Ht=X.viewport||vt;Rt.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);let It=R.getRenderTarget(),Bt=R.getActiveCubeFace(),$t=R.getActiveMipmapLevel();R.setRenderTarget(Rt),R.getClearColor(nt),Ct=R.getClearAlpha(),Ct<1&&R.setClearColor(16777215,.5),R.clear(),he&&Ft.render(K);let re=R.toneMapping;R.toneMapping=ai;let xe=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),gt===!0&&$.setGlobalState(R.clippingPlanes,X),Z(S,K,X),qt.updateMultisampleRenderTarget(Rt),qt.updateRenderTargetMipmap(Rt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let me=0,Be=U.length;me<Be;me++){let Ie=U[me],{object:Re,geometry:en,material:Vt,group:un}=Ie;if(Vt.side===kn&&Re.layers.test(X.layers)){let Ee=Vt.side;Vt.side=Ke,Vt.needsUpdate=!0,dt(Re,K,X,en,Vt,un),Vt.side=Ee,Vt.needsUpdate=!0,Xt=!0}}Xt===!0&&(qt.updateMultisampleRenderTarget(Rt),qt.updateRenderTargetMipmap(Rt))}R.setRenderTarget(It,Bt,$t),R.setClearColor(nt,Ct),xe!==void 0&&(X.viewport=xe),R.toneMapping=re}function Z(S,U,K){let X=U.isScene===!0?U.overrideMaterial:null;for(let Y=0,Rt=S.length;Y<Rt;Y++){let Ht=S[Y],{object:It,geometry:Bt,group:$t}=Ht,re=Ht.material;re.allowOverride===!0&&X!==null&&(re=X),It.layers.test(K.layers)&&dt(It,U,K,Bt,re,$t)}}function dt(S,U,K,X,Y,Rt){H!==null&&Y.isNodeMaterial&&H.setObject(S,Y),S.onBeforeRender(R,U,K,X,Y,Rt),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Y.onBeforeRender(R,U,K,X,S,Rt),Y.transparent===!0&&Y.side===kn&&Y.forceSinglePass===!1?(Y.side=Ke,Y.needsUpdate=!0,R.renderBufferDirect(K,U,X,Y,S,Rt),Y.side=ji,Y.needsUpdate=!0,R.renderBufferDirect(K,U,X,Y,S,Rt),Y.side=kn):R.renderBufferDirect(K,U,X,Y,S,Rt),S.onAfterRender(R,U,K,X,Y,Rt)}function Et(S){let U=0;for(let K of S)K.texture!==null&&U++;return U}function bt(S,U,K){U.isScene!==!0&&(U=Yt);let X=Kt.get(S),Y=M.state.lights,Rt=M.state.shadowsArray,Ht=Y.state.version,It=lt.getParameters(S,Y.state,Rt,U,K,M.state.lightProbeGridArray),Bt=lt.getProgramCacheKey(It),$t=X.programs;X.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,X.fog=U.fog;let re=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;X.envMap=T.get(S.envMap||X.environment,re),X.envMapRotation=X.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,$t===void 0&&(S.addEventListener("dispose",ue),$t=new Map,X.programs=$t,X.programVariants=new Map);let xe=$t.get(Bt);if(xe!==void 0){if(X.currentProgram===xe&&X.lightsStateVersion===Ht)return hn(S,It),xe}else It.uniforms=lt.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,K,It),S.onBeforeCompile(It,R),xe=lt.acquireProgram(It,Bt),$t.set(Bt,xe),X.uniforms=It.uniforms;let Xt=X.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Xt.clippingPlanes=$.uniform),hn(S,It),X.needsLights=mr(S),X.lightsStateVersion=Ht,X.needsLights&&(Xt.ambientLightColor.value=Y.state.ambient,Xt.sunLights.value=Y.state.sun,Xt.sunLightShadows.value=Y.state.sunShadow,Xt.directionalLights.value=Y.state.directional,Xt.directionalLightShadows.value=Y.state.directionalShadow,Xt.spotLights.value=Y.state.spot,Xt.spotLightShadows.value=Y.state.spotShadow,Xt.rectAreaLights.value=Y.state.rectArea,Xt.ltc_1.value=Y.state.rectAreaLTC1,Xt.ltc_2.value=Y.state.rectAreaLTC2,Xt.pointLights.value=Y.state.point,Xt.pointLightShadows.value=Y.state.pointShadow,Xt.hemisphereLights.value=Y.state.hemi,Xt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Xt.sunShadowCascade.value=Y.state.sunShadowCascade,Xt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Xt.spotLightMatrix.value=Y.state.spotLightMatrix,Xt.spotLightMap.value=Y.state.spotLightMap,Xt.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Et(M.state.lightProbeGridArray),X.currentProgram=xe,X.uniformsList=null,xe}function Ae(S,U,K,X,Y){let Rt=Kt.get(S),Ht=Rt.currentProgram.id+","+X+","+Y,It=Rt.programVariants.get(Ht);return It===void 0?(It=bt(S,U,K),Rt.programVariants.set(Ht,It)):(Rt.currentProgram=It,Rt.uniformsList=null,Rt.outputColorSpace=X,Rt.toneMapping=Y),It}function de(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=rr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function hn(S,U){let K=Kt.get(S);K.outputColorSpace=U.outputColorSpace,K.batching=U.batching,K.batchingColor=U.batchingColor,K.instancing=U.instancing,K.instancingColor=U.instancingColor,K.instancingMorph=U.instancingMorph,K.skinning=U.skinning,K.morphTargets=U.morphTargets,K.morphNormals=U.morphNormals,K.morphColors=U.morphColors,K.morphTargetsCount=U.morphTargetsCount,K.numClippingPlanes=U.numClippingPlanes,K.numIntersection=U.numClipIntersection,K.vertexAlphas=U.vertexAlphas,K.vertexTangents=U.vertexTangents,K.toneMapping=U.toneMapping}function Nn(S,U,K,X,Y){U.isScene!==!0&&(U=Yt),qt.resetTextureUnits();let Rt=U.fog,Ht=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?U.environment:null,It=ct===null?R.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ge.workingColorSpace,Bt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,$t=T.get(X.envMap||Ht,Bt),re=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,xe=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Xt=!!K.morphAttributes.position,me=!!K.morphAttributes.normal,Be=!!K.morphAttributes.color,Ie=ai;X.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ie=R.toneMapping);let Re=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,en=Re!==void 0?Re.length:0,Vt=Kt.get(X),un=M.state.lights;if(gt===!0&&(yt===!0||S!==at)){let Pe=S===at&&X.id===Q;$.setState(X,S,Pe)}let Ee=!1,$i=!1;X.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==un.state.version||Y.isBatchedMesh&&Vt.batching===!1||!Y.isBatchedMesh&&Vt.batching===!0||Y.isBatchedMesh&&Vt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Vt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Vt.instancing===!1||!Y.isInstancedMesh&&Vt.instancing===!0||Y.isSkinnedMesh&&Vt.skinning===!1||!Y.isSkinnedMesh&&Vt.skinning===!0||Y.isInstancedMesh&&Vt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Vt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Vt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Vt.instancingMorph===!1&&Y.morphTexture!==null||Vt.envMap!==$t||X.fog===!0&&Vt.fog!==Rt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==$.numPlanes||Vt.numIntersection!==$.numIntersection)||Vt.vertexAlphas!==re||Vt.vertexTangents!==xe||Vt.morphTargets!==Xt||Vt.morphNormals!==me||Vt.morphColors!==Be||Vt.morphTargetsCount!==en||Vt.numLightProbeGrids!==Et(M.state.lightProbeGridArray)?Ee=!0:(Vt.outputColorSpace!==It||Vt.toneMapping!==Ie)&&($i=!0):(Ee=!0,Vt.__version=X.version);let nn=Vt.currentProgram;(Ee===!0||$i===!0)&&(nn=$i===!0?Ae(X,U,Y,It,Ie):bt(X,U,Y),H&&X.isNodeMaterial&&H.onUpdateProgram(X,nn,Vt));let Na=!1,Li=!1,ts=!1,ve=nn.getUniforms(),je=Vt.uniforms;if(ut.useProgram(nn.program)&&(Na=!0,Li=!0,ts=!0),X.id!==Q&&(Q=X.id,Li=!0),Na||at!==S){ut.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ve.setValue(D,"projectionMatrix",S.projectionMatrix),ve.setValue(D,"viewMatrix",S.matrixWorldInverse);let Ve=ve.map.cameraPosition;Ve!==void 0&&Ve.setValue(D,jt.setFromMatrixPosition(S.matrixWorld)),pe.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),at!==S&&(at=S,Li=!0,ts=!0)}if(Vt.needsLights&&(un.state.sunShadowMap.length>0&&ve.setValue(D,"sunShadowMap",un.state.sunShadowMap,qt),un.state.directionalShadowMap.length>0&&ve.setValue(D,"directionalShadowMap",un.state.directionalShadowMap,qt),un.state.spotShadowMap.length>0&&ve.setValue(D,"spotShadowMap",un.state.spotShadowMap,qt),un.state.pointShadowMap.length>0&&ve.setValue(D,"pointShadowMap",un.state.pointShadowMap,qt)),Y.isSkinnedMesh){ve.setOptional(D,Y,"bindMatrix"),ve.setOptional(D,Y,"bindMatrixInverse");let Pe=Y.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ve.setValue(D,"boneTexture",Pe.boneTexture,qt))}Y.isBatchedMesh&&(ve.setOptional(D,Y,"batchingTexture"),ve.setValue(D,"batchingTexture",Y._matricesTexture,qt),ve.setOptional(D,Y,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",Y._indirectTexture,qt),ve.setOptional(D,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",Y._colorsTexture,qt));let Vn=K.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&P.update(Y,K,nn),(Li||Vt.receiveShadow!==Y.receiveShadow)&&(Vt.receiveShadow=Y.receiveShadow,ve.setValue(D,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&U.environment!==null&&(je.envMapIntensity.value=U.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=J1()),Li){if(ve.setValue(D,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&di(je,ts),Rt&&X.fog===!0&&St.refreshFogUniforms(je,Rt),St.refreshMaterialUniforms(je,X,ot,st,M.state.transmissionRenderTarget[S.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Pe=y,Ve=0;for(let $n of M.state.lightProbeGridArray)$n.texture!==null&&(Pe.textures[Ve]=$n.texture,Pe.min[Ve]=$n.boundingBox.min,Pe.max[Ve]=$n.boundingBox.max,Pe.resolution[Ve]=$n.resolution,Pe.intensity[Ve]=$n.intensity,Ve++);for(let $n in Pe)Pe[$n].length=Ve;je.probesSH.value=Pe.textures,je.probesMin.value=Pe.min,je.probesMax.value=Pe.max,je.probesResolution.value=Pe.resolution,je.probesIntensity.value=Pe.intensity}rr.upload(D,de(Vt),je,qt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rr.upload(D,de(Vt),je,qt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(D,"center",Y.center),ve.setValue(D,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(D,"normalMatrix",Y.normalMatrix),ve.setValue(D,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Pe=X.uniformsGroups;for(let Ve=0,$n=Pe.length;Ve<$n;Ve++){let Wh=Pe[Ve];Dt.update(Wh,nn),Dt.bind(Wh,nn)}}return nn}function di(S,U){S.ambientLightColor.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function mr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(S,U,K){let X=Kt.get(S);X.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Kt.get(S.texture).__webglTexture=U,Kt.get(S.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let K=Kt.get(S);K.__webglFramebuffer=U,K.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,K=0){ct=S,J=U,W=K;let X=null,Y=!1,Rt=!1;if(S){let It=Kt.get(S);if(It.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(D.FRAMEBUFFER,It.__webglFramebuffer),vt.copy(S.viewport),Ut.copy(S.scissor),se=S.scissorTest,ut.viewport(vt),ut.scissor(Ut),ut.setScissorTest(se),Q=-1;return}else if(It.__webglFramebuffer===void 0)qt.setupRenderTarget(S);else if(It.__hasExternalTextures)qt.rebindTextures(S,Kt.get(S.texture).__webglTexture,Kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let re=S.depthTexture;if(It.__boundDepthTexture!==re){if(re!==null&&Kt.has(re)&&(S.width!==re.image.width||S.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(S)}}let Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Rt=!0);let $t=Kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray($t[U])?X=$t[U][K]:X=$t[U],Y=!0):S.samples>0&&qt.useMultisampledRTT(S)===!1?X=Kt.get(S).__webglMultisampledFramebuffer:Array.isArray($t)?X=$t[K]:X=$t,vt.copy(S.viewport),Ut.copy(S.scissor),se=S.scissorTest}else vt.copy(Nt).multiplyScalar(ot).round(),Ut.copy(Gt).multiplyScalar(ot).round(),se=Jt;if(K!==0&&(X=F),ut.bindFramebuffer(D.FRAMEBUFFER,X)&&ut.drawBuffers(S,X),ut.viewport(vt),ut.scissor(Ut),ut.setScissorTest(se),Y){let It=Kt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+U,It.__webglTexture,K)}else if(Rt){let It=U;for(let Bt=0;Bt<S.textures.length;Bt++){let $t=Kt.get(S.textures[Bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Bt,$t.__webglTexture,K,It)}}else if(S!==null&&K!==0){let It=Kt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,It.__webglTexture,K)}Q=-1};function Ua(S){let U=Kt.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=pe.textureFormatReadable(S.format),U.__typeReadable=pe.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,K,X,Y,Rt,Ht,It=0){if(!(S&&S.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let $t=ut.getBoundFramebuffer(D.READ_FRAMEBUFFER);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Bt);try{let re=S.textures[It],xe=re.format,Xt=re.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let me=Ua(re);if(me.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(me.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-X&&K>=0&&K<=S.height-Y&&D.readPixels(U,K,X,Y,xt.convert(xe),xt.convert(Xt),Rt)}finally{ut.bindFramebuffer(D.READ_FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(S,U,K,X,Y,Rt,Ht,It=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(U>=0&&U<=S.width-X&&K>=0&&K<=S.height-Y){let $t=ut.getBoundFramebuffer(D.READ_FRAMEBUFFER);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Bt);let re=S.textures[It],xe=re.format,Xt=re.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+It);let me=Ua(re);if(me.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(me.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.bufferData(D.PIXEL_PACK_BUFFER,Rt.byteLength,D.STREAM_READ),D.readPixels(U,K,X,Y,xt.convert(xe),xt.convert(Xt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(D.READ_FRAMEBUFFER,$t);let Ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await md(D,Ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Rt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Be),D.deleteSync(Ie),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(S.image.width*X),Rt=Math.floor(S.image.height*X),Ht=U!==null?U.x:0,It=U!==null?U.y:0;qt.setTexture2D(S,0),ut.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ht,It,Y,Rt),ut.unbindTexture()},this.copyTextureToTexture=function(S,U,K=null,X=null,Y=0,Rt=0){let Ht,It,Bt,$t,re,xe,Xt,me,Be,Ie=S.isCompressedTexture?S.mipmaps[Rt]:S.image;if(K!==null)Ht=K.max.x-K.min.x,It=K.max.y-K.min.y,Bt=K.isBox3?K.max.z-K.min.z:1,$t=K.min.x,re=K.min.y,xe=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-Y);Ht=Math.floor(S.width*ve),It=Math.floor(S.height*ve),S.isDataArrayTexture?Bt=Ie.depth:S.isData3DTexture?Bt=Math.floor(Ie.depth*ve):Bt=1,$t=0,re=0,xe=0}X!==null?(Xt=X.x,me=X.y,Be=X.z):(Xt=0,me=0,Be=0);let Re=xt.convert(U.format),en=xt.convert(U.type),Vt;U.isData3DTexture?(qt.setTexture3D(U,0),Vt=D.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(qt.setTexture2DArray(U,0),Vt=D.TEXTURE_2D_ARRAY):(qt.setTexture2D(U,0),Vt=D.TEXTURE_2D),ut.activeTexture(D.TEXTURE0),ut.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,U.flipY),ut.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ut.pixelStorei(D.UNPACK_ALIGNMENT,U.unpackAlignment);let un=ut.getParameter(D.UNPACK_ROW_LENGTH),Ee=ut.getParameter(D.UNPACK_IMAGE_HEIGHT),$i=ut.getParameter(D.UNPACK_SKIP_PIXELS),nn=ut.getParameter(D.UNPACK_SKIP_ROWS),Na=ut.getParameter(D.UNPACK_SKIP_IMAGES);ut.pixelStorei(D.UNPACK_ROW_LENGTH,Ie.width),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie.height),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,$t),ut.pixelStorei(D.UNPACK_SKIP_ROWS,re),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,xe);let Li=S.isDataArrayTexture||S.isData3DTexture,ts=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let ve=Kt.get(S),je=Kt.get(U),Vn=Kt.get(ve.__renderTarget),Pe=Kt.get(je.__renderTarget);ut.bindFramebuffer(D.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ve=0;Ve<Bt;Ve++)Li&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.get(S).__webglTexture,Y,xe+Ve),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.get(U).__webglTexture,Rt,Be+Ve)),D.blitFramebuffer($t,re,$t+Ht,re+It,Xt,me,Xt+Ht,me+It,D.DEPTH_BUFFER_BIT,D.NEAREST);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(Y!==0||S.isRenderTargetTexture||Kt.has(S)){let ve=Kt.get(S),je=Kt.get(U);ut.bindFramebuffer(D.READ_FRAMEBUFFER,z),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let Vn=0;Vn<Bt;Vn++)Li?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.__webglTexture,Y,xe+Vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,Y),ts?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,Rt,Be+Vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,Rt),Y!==0?D.blitFramebuffer($t,re,$t+Ht,re+It,Xt,me,Xt+Ht,me+It,D.COLOR_BUFFER_BIT,D.NEAREST):ts?D.copyTexSubImage3D(Vt,Rt,Xt,me,Be+Vn,$t,re,Ht,It):D.copyTexSubImage2D(Vt,Rt,Xt,me,$t,re,Ht,It);ut.bindFramebuffer(D.READ_FRAMEBUFFER,null),ut.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ts?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Vt,Rt,Xt,me,Be,Ht,It,Bt,Re,en,Ie.data):U.isCompressedArrayTexture?D.compressedTexSubImage3D(Vt,Rt,Xt,me,Be,Ie.width,Ie.height,Bt,Re,Ie.data):D.texSubImage3D(Vt,Rt,Xt,me,Be,Ht,It,Bt,Re,en,Ie):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Rt,Xt,me,Ht,It,Re,en,Ie.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Rt,Xt,me,Ie.width,Ie.height,Re,Ie.data):D.texSubImage2D(D.TEXTURE_2D,Rt,Xt,me,Ht,It,Re,en,Ie);ut.pixelStorei(D.UNPACK_ROW_LENGTH,un),ut.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee),ut.pixelStorei(D.UNPACK_SKIP_PIXELS,$i),ut.pixelStorei(D.UNPACK_SKIP_ROWS,nn),ut.pixelStorei(D.UNPACK_SKIP_IMAGES,Na),Rt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&D.generateMipmap(Vt),ut.unbindTexture()},this.initRenderTarget=function(S){Kt.get(S).__webglFramebuffer===void 0&&qt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?qt.setTextureCube(S,0):S.isData3DTexture?qt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?qt.setTexture2DArray(S,0):qt.setTexture2D(S,0),ut.unbindTexture()},this.resetState=function(){J=0,W=0,ct=null,ut.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}}});function K1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Q1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Z1(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(af),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $1(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case qi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case qi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case qi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Dh)}function t_(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function e_(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(Dh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(af))}function n_(i){this.enabled!==!1&&this._handleKeyDown(i)}function i_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Xi.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case Xi.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case Xi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case Xi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Dh)}function s_(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function r_(i){this.enabled!==!1&&i.preventDefault()}function a_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function o_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var sf,Dh,af,jl,rf,Y1,Xe,Sn,we,Lh,Jl,of=ke(()=>{yn();sf={type:"change"},Dh={type:"start"},af={type:"end"},jl=new vi,rf=new an,Y1=Math.cos(70*gn.DEG2RAD),Xe=new I,Sn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Lh=1e-6,Jl=class extends ha{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:qi.ROTATE,MIDDLE:qi.DOLLY,RIGHT:qi.PAN},this.touches={ONE:Xi.ROTATE,TWO:Xi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Cn,this._lastTargetPosition=new I,this._quat=new Cn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new er,this._sphericalDelta=new er,this._scale=1,this._panOffset=new I,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new I,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q1.bind(this),this._onPointerDown=K1.bind(this),this._onPointerUp=Z1.bind(this),this._onContextMenu=r_.bind(this),this._onMouseWheel=e_.bind(this),this._onKeyDown=n_.bind(this),this._onTouchStart=i_.bind(this),this._onTouchMove=s_.bind(this),this._onMouseDown=$1.bind(this),this._onMouseMove=t_.bind(this),this._interceptControlDown=a_.bind(this),this._interceptControlUp=o_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(sf),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Xe.copy(e).sub(this.target),Xe.applyQuaternion(this._quat),this._spherical.setFromVector3(Xe),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Sn:n>Math.PI&&(n-=Sn),s<-Math.PI?s+=Sn:s>Math.PI&&(s-=Sn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Xe.setFromSpherical(this._spherical),Xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Xe.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(jl.origin.copy(this.object.position),jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(jl.direction))<Y1?this.object.lookAt(this.target):(rf.setFromNormalAndCoplanarPoint(this.object.up,this.target),jl.intersectPlane(rf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Lh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Lh||this._lastTargetPosition.distanceToSquared(this.target)>Lh?(this.dispatchEvent(sf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Sn/60*this.autoRotateSpeed*t:Sn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Xe.setFromMatrixColumn(e,0),Xe.multiplyScalar(-t),this._panOffset.add(Xe)}_panUp(t,e){this.screenSpacePanning===!0?Xe.setFromMatrixColumn(e,1):(Xe.setFromMatrixColumn(e,0),Xe.crossVectors(this.object.up,Xe)),Xe.multiplyScalar(t),this._panOffset.add(Xe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Xe.copy(s).sub(this.target);let r=Xe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Sn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Sn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Sn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var lr,Uh=ke(()=>{lr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Ln,l_,Nh,c_,Ki,cr=ke(()=>{yn();Ln=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},l_=new ds(-1,1,1,-1,0,1),Nh=class extends Ce{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},c_=new Nh,Ki=class{constructor(t){this._mesh=new ze(c_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,l_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Yl,lf=ke(()=>{yn();cr();Yl=class extends Ln{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Hn.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ki(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Ra,Kl,cf=ke(()=>{cr();Ra=class extends Ln{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Kl=class extends Ln{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Ql,hf=ke(()=>{yn();Uh();lf();cf();Ql=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new Ge(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Qe}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Yl(lr),this.copyPass.material.blending=wi,this.timer=new oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?n=!0:a instanceof Kl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Zl,uf=ke(()=>{yn();cr();Zl=class extends Ln{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var df,ff=ke(()=>{yn();df={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var hr,pf=ke(()=>{yn();cr();Uh();ff();hr=class i extends Ln{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ge(r,a,{type:Qe,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Ge(r,a,{type:Qe,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Ge(r,a,{type:Qe,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=df;this.highPassUniforms=Hn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hn.clone(lr.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:lr.vertexShader,fragmentShader:lr.fragmentShader,premultipliedAlpha:!0,blending:ps,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new Ki(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Fe({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};hr.BlurDirectionX=new rt(1,0);hr.BlurDirectionY=new rt(0,1)});var Ia,mf=ke(()=>{Ia={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var $l,gf=ke(()=>{yn();cr();mf();$l=class extends Ln{constructor(){super(),this.isOutputPass=!0,this.uniforms=Hn.clone(Ia.uniforms),this.material=new $s({name:Ia.name,uniforms:this.uniforms,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader}),this._fsQuad=new Ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ge.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ua?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===gs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Af,tc,ur,Fh=ke(()=>{yn();Af=new Rn,tc=new I,ur=class extends aa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new oe(t,3)),this.setAttribute("uv",new oe(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Wi(e,6,1);this.setAttribute("instanceStart",new Yn(s,3,0)),this.setAttribute("instanceEnd",new Yn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new Wi(e,6,1);this.setAttribute("instanceColorStart",new Yn(s,3,0)),this.setAttribute("instanceColorEnd",new Yn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ta(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Rn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),Af.setFromBufferAttribute(e),this.boundingBox.union(Af))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)tc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(tc)),tc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var Qi,ec=ke(()=>{yn();Lt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new rt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};An.line={uniforms:Hn.merge([Lt.common,Lt.fog,Lt.line]),vertexShader:`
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
		`};Qi=class extends Fe{constructor(t){super({type:"LineMaterial",uniforms:Hn.clone(An.line.uniforms),vertexShader:An.line.vertexShader,fragmentShader:An.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function yf(i,t,e){return hi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),hi.multiplyScalar(1/hi.w),hi.x=vs/e.width,hi.y=vs/e.height,hi.applyMatrix4(i.projectionMatrixInverse),hi.multiplyScalar(1/hi.w),Math.abs(Math.max(hi.x,hi.y))}function h_(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){tn.start.fromBufferAttribute(s,o),tn.end.fromBufferAttribute(r,o),tn.applyMatrix4(e);let c=new I,h=new I;ui.distanceSqToSegment(tn.start,tn.end,h,c),h.distanceTo(c)<vs*.5&&t.push({point:h,pointOnLine:c,distance:ui.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function u_(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),f=-t.near;ui.at(1,ci),ci.w=1,ci.applyMatrix4(t.matrixWorldInverse),ci.applyMatrix4(n),ci.multiplyScalar(1/ci.w),ci.x*=r.x/2,ci.y*=r.y/2,ci.z=0,Oh.copy(ci),kh.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,u=h;d<u;d++){if(Ze.fromBufferAttribute(l,d),$e.fromBufferAttribute(c,d),Ze.w=1,$e.w=1,Ze.applyMatrix4(kh),$e.applyMatrix4(kh),Ze.z>f&&$e.z>f)continue;if(Ze.z>f){let E=Ze.z-$e.z,y=(Ze.z-f)/E;Ze.lerp($e,y)}else if($e.z>f){let E=$e.z-Ze.z,y=($e.z-f)/E;$e.lerp(Ze,y)}Ze.applyMatrix4(n),$e.applyMatrix4(n),Ze.multiplyScalar(1/Ze.w),$e.multiplyScalar(1/$e.w),Ze.x*=r.x/2,Ze.y*=r.y/2,$e.x*=r.x/2,$e.y*=r.y/2,tn.start.copy(Ze),tn.start.z=0,tn.end.copy($e),tn.end.z=0;let _=tn.closestPointToPointParameter(Oh,!0);tn.at(_,vf);let p=gn.lerp(Ze.z,$e.z,_),g=p>=-1&&p<=1,x=Oh.distanceTo(vf)<vs*.5;if(g&&x){tn.start.fromBufferAttribute(l,d),tn.end.fromBufferAttribute(c,d),tn.start.applyMatrix4(a),tn.end.applyMatrix4(a);let E=new I,y=new I;ui.distanceSqToSegment(tn.start,tn.end,y,E),e.push({point:y,pointOnLine:E,distance:ui.origin.distanceTo(y),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var Bh,_f,xf,Ze,$e,ci,Oh,kh,tn,vf,nc,ic,hi,ui,vs,sc,Sf=ke(()=>{yn();Fh();ec();Bh=new be,_f=new I,xf=new I,Ze=new be,$e=new be,ci=new be,Oh=new I,kh=new Se,tn=new ca,vf=new I,nc=new Rn,ic=new On,hi=new be;sc=class extends ze{constructor(t=new ur,e=new Qi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)_f.fromBufferAttribute(e,a),xf.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+_f.distanceTo(xf);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new Wi(s,2,1);t.setAttribute("instanceDistanceStart",new Yn(a,1,0)),t.setAttribute("instanceDistanceEnd",new Yn(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;ui=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;vs=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),ic.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=vs*.5;else{let f=Math.max(s.near,ic.distanceToPoint(ui.origin));c=yf(s,f,l.resolution)}if(ic.radius+=c,ui.intersectsSphere(ic)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),nc.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=vs*.5;else{let f=Math.max(s.near,nc.distanceToPoint(ui.origin));h=yf(s,f,l.resolution)}nc.expandByScalar(h),ui.intersectsBox(nc)!==!1&&(n?h_(this,e):u_(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(Bh),this.material.uniforms.resolution.value.set(Bh.z,Bh.w))}}});var dr,zh=ke(()=>{Fh();dr=class extends ur{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}}});var rc,bf=ke(()=>{Sf();zh();ec();rc=class extends sc{constructor(t=new dr,e=new Qi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}});var Mf,Pa,Ef=ke(()=>{Mf="dw0,-18x -18,-1b 11,-a -2x,-f -t,r 3x,19;-69x,1wh -5,-1 -4,9 a,-5 -1,-3;-68j,1ww 3,5 1,-3 -4,-2;-680,1x6 -2,0 4,4 -2,-4;b1q,-x8 1l,-6n 20,c 2a,-1z e,-43 1c,-1e 1b,-5r 6m,-3n 2n,-5z 11,s 1n,-q h,-2w 2r,-1u 3q,-54 19,-7j -1v,-7o -4m,-5z -31,-69 -r,-4q -19,-o -4g,-g -4m,-28 i,-16 -2s,1p 8,u -24,-a 14,p -n,j -3r,-2k -5v,1a -4l,33 -5,2g -24,27 v,k -31,-n w,1n -16,2d -14,-2p -29,-a 1f,x 1i,3p -f,2s -1i,-2x -4f,-3n -1h,z x,1 -n,1q -2k,27 -7,1q -8l,2x -ei,-28 -4o,-1z -2v,-2q -9c,2 -4r,-2u -4i,0 -47,21 -2,23 11,-d w,19 2,45 -2c,74 -4c,82 1h,-q -12,2i 25,-1x -28,55 1i,6y i,-1i 75,53 bx,2x 3r,45 -2,2x 1s,1q 1n,-30 w,1o -r,1y 38,-i -11,a 4,29 1q,5 -m,s 1g,4 -i,14 19,1a 13,-o 3,1g 1g,-i x,16 1k,-t 20,-1w -b,-1q 1f,1k 2y,-11 l,v -1b,18 3g,5g 1v,10 3y,-5 -4,1b -1z,1b 8j,-2t 2h,10 -l,-12 11,-l 1a,1a 15,-13 -1d,-2g -1h,-7 -1c,-4i d8,-7q 1q,t 1m,3q 6,6b 1y,7x 18,k 1l,-3d;dr8,-1c9 13,-1z -2w,-a -11,l e,y 2g,q;co4,-1k9 7m,-54 -16,-g -4f,2o -21,2w;9ut,2d 2q,1w -19,-28 1s,-1f -2t,8 1i,-3b -22,1t -q,3u 1p,2y -v,-3r;5c6,-3sf 3m,3 -9,-z -1s,-2 1b,-i -3w,-7 1,2d n,j c,-19;4w1,686 -2d,c 4u,w 3a,-l -5r,-n;4h0,66k -1w,7 -r,s 1f,0 4t,-d -3l,-m;-1yn,5h0 -27,-1b -4y,2 12,18 63,1;91v,ng 66,7e g,-1o -6m,-5q;9ga,w9 1q,-w -2z,-26 -d,3q 1m,-o;9i1,p6 -20,1r 1k,37 1o,-6 -18,-4s;9m1,vi 1a,-d -1,-32 -1m,29 -d,1l q,-f;9nw,yt 1f,-42 -w,4 -36,42 2n,-4;9ba,11g 2c,-13 -13,-2d -29,39 10,7;c18,-il -1q,-3 -1r,2p t,l 2o,-37;bsx,-d8 -1x,3a -49,2c 6b,-3t -5,-1t;aot,-mz -2g,-c 1t,2n 1u,-f -17,-1w;a0f,-7z 2a,-q o,-21 -2p,1h -31,3 -1q,e -n,-y u,1r 4b,0;9se,-8l 11,-1i -1i,-j -1u,1t 2b,8;9h2,-nx -7z,-p -3,18 21,i 4r,-13 1o,1h -e,-1f;99d,-q2 2a,-1u -13,-p -18,p -2w,1g 2x,e;94g,-n4 1x,2 i,-15 -4s,-w -1o,2 4,1c 36,-k q,e -1b,18 1c,-h;8wp,-mo p,-p -1c,-15 -r,w -1b,12 2p,-4;86k,-4n w,-27 1a,-b -f,-1e -1v,o -j,1g -1v,y 18,18 1a,-e;1qu,4iu 1y,-h -3p,-19 -d,1e 24,c;1o1,62c 95,-2c -6r,-17 -4a,d 20,1a -3y,1k 3u,c;4sp,68j -34,-15 -4w,f 80,q;3ns,68l 3h,-m -4o,-7 -5u,5 71,o;3vo,68t 3y,-o -a1,-1l -41,i a4,1r;3vn,5c7 -3s,-19 -1o,k 1h,1j 3z,-u;4nx,5ea -1s,-o -35,z -l,m 1i,k 40,-1h;5gb,5n2 -1r,-6 -4,w 2m,g 1w,-z -2n,-7;75g,65c -4b,n 1q,e 5p,-e -34,-n;8qz,5qo -1p,-v -3k,q 59,5;1u9,2qp 6s,-m -c,-t -3t,-9 -3d,x q,r;1t2,308 1z,-v 1a,-1h -12,0 -3p,21 1i,b;2nq,2qv -1g,-u b,-u -3s,-y -13,17 60,1f;yx,4az -1z,-2u -27,2e 37,1d z,-x;-9aw,-5ow t,-n -27,-z -51,k o,h -20,d o,g 73,-8;-9qx,-5nl 2y,-12 -1h,-d 3i,6 1y,-17 -9d,19 -6,16 2m,1;-53t,-66g -3j,1g 56,-l -1n,-v;-4gp,-4xx 1r,-h -23,-a -19,p 1d,q 8,-o;-5or,-5g8 -6u,-1d -l,o 3o,i 3r,7;-5sb,-5dp 1h,-j -l,-l -31,4 25,10;-7kh,-5jr 22,-s 3e,t -1v,-10 3b,j 3,-y -41,-g -ej,17 bl,n;-5qj,-5n2 -m,-1f -41,1g 23,4 -1a,h z,6 2v,-s;-58v,-57f -35,-b 1y,21 1z,m -q,-z s,-h -1j,-m p,-a;-dw0,5iq 4l,-1 2d,-v -1k,-i rj9,-m -b,t 3c,15 -rro,2;-4jh,-3yf 2l,-d -u,-16 -3n,-16 1w,2p;-2v2,-467 3d,-1d -j,-v -5e,2e 2k,-6;-5ox,-3cf -1q,c x,3x x,-6 t,-2y -x,-15;-4nh,-3yy 2u,3 -3g,-24 -19,d 20,t -y,6 y,7 -x,s s,-a;-5qw,-3sj -9,-2c -f,1l -z,-17 -1c,6 8,17 1w,1u v,-19;-4ro,3sd -16,-1 -1m,9 -25,n -b,d -k,d -1k,h -5,6 p,5 2n,-c 17,-b 2w,-17 c,-e -a,-5;-4pr,3jm p,4 -1,-3 -h,-7 7,-4 -c,-9 3,-5 d,5 j,0 s,m -p,-4 -2,3 g,a -2,6 9,8 k,b 6,-4 1,-7 r,-1 b,-5 -3,-8 -6,-4 b,-6 -1,-2 -h,-6 -k,-e -i,-9 -s,-6 -k,2 -16,-4 -g,f -4,m 1,c 7,b h,d 11,1e u,k g,0 -1,-8 9,-i -f,-x -1,-e -9,-a -1h,-n;-d8a,4ws 7m,-x -2d,-v -5q,z -c,z t,-6;-cti,4nq 1j,-1b -1o,-e -3h,18 3m,h;-cm4,48q 14,-v -4m,-q q,1e 2s,7;-5ym,1fa 2x,-1j -2n,-6 -36,11 11,s 6,2 1p,-6;-53p,1f9 1e,-7 -l,-w -2l,-7 -17,0 9,1h 2q,-7;-bsq,4gm 1k,-y -1o,2 q,-g -3l,-1l i,m -1n,c -g,19 2d,-q -f,1k 2m,-4;-bre,4i4 18,-c -1m,-c -2a,-3 2o,r;-ab1,4ci 3w,-2e -1a,-1 1t,-q 0,-15 -1d,e -3d,2d 18,d -1e,4 h,12;-ah1,4hs 25,-m -12,-p 15,-t -t,9 -1x,-c -1u,1g 2c,r;-a8i,46d 1d,-h -10,-v 2e,1d -m,-17 -c,-19 -1u,0 o,8 -1v,1v 18,c;-a5z,43s c,-s -y,-4 2d,-1u -3z,2k 28,6;-4x9,3l3 3,-2 4,3 6,8 m,-6 9,1 o,-9 2p,7 9,-2 5,-5 -1f,-m -2,-3 1,-e 6,-3 -5,-2 -r,-1 -8,3 -3,7 -b,0 d,5 -6,8 -7,-1 -4,3 1,5 5,2 2,3 -8,-3 -l,-9 c,-1 -d,-4 -10,8 -g,e 4,0 0,3 -z,2 0,e -3,4 -p,4 -1,5 i,l n,g 1,-f -b,-d j,-e 4,-7 -5,-6 a,-4;-5lf,35v -7,-7 6,-1 n,b e,3 5,-3 k,4 -26,-r -1f,-e -1z,-8 a,5 -2,4 -5,-1 -6,-5 -8,-2 -2,6 7,9 r,e 4,-3 1,4 7,4 k,2 9,-2 1t,7 10,g -o,-g;bq0,-by 1d,-4 -x,-34 -4h,-28 -5x,1n 45,f q,1f 9,-1f 1k,1 2l,1r -8,1w x,-a;9tm,-ne -7z,-4t -26,-2 6,1j 43,2p 5w,n;b6w,-35b 3k,-11 5a,v c,-3t -h,l -j,-37 -s,4 -14,x -17,-2a -2b,6 h,n -20,13 -t,1y w,-c -23,2o -5,20 w,-c;7g5,698 3q,-w -24,-f v,-t -p,-8 -fd,3 4i,1g -1v,-1 1c,l 9m,9;7jb,66o z,-e -11,-q 2n,t 42,-r -2u,-1d 2h,-x -33,-e -fz,1w 5c,1o 7g,6;7xs,645 -1b,-15 3v,v 47,-1t -gq,-1a 6e,3n 3l,-a;at1,5un 25,-k 1v,1f ah,-1j -3g,-1j -3c,n c,18 -2d,-5 2w,-1x -z,-a -da,-4 -2w,18 1u,20 3m,l 35,-11;ayz,5pa 3i,-1v -8i,l 50,1a;bbs,5td b6,-l -o,-o -6c,-c -5z,14 t,10 10,-j;ddb,-2p1 2x,-w 14,-4f 2a,-10 -8,20 1t,-38 38,-z 22,18 1g,-e -1q,-4b -2g,-3 -j,-2h -37,-3h -2x,a 1q,2u -44,2j 2a,1n x,2r -y,1y y,1 -48,4b m,m -1f,b -15,23 1k,-1b;dcw,-36o 3h,i -g,-23 -4o,-4i 1i,-15 -2v,i -28,-1k -1a,-4h -31,-1w -42,g -4u,17 1f,p -r,h 17,d -d,t 3q,2w 7c,3b 42,6b 1b,a -o,-f 16,-1p;9q1,pw 1l,-5r -13,-2m -1e,2n -n,-4g -n,15 -2u,g 0,39 -21,10 -9,-z -25,z -1n,-2b v,32 32,1v 15,-r -a,-11 15,e 1z,25 1r,4 -3,23 1i,-18;9ce,1fq 39,-g -c,-28 11,-1i -35,-50 12,-37 18,-o 16,13 1b,-1l m,v 1d,-m -q,-j 1n,-2e -14,b -3c,2v 6,-22 -2a,23 -36,-d u,2c -z,n -f,-17 -10,14 -v,3w 1o,-e n,6o 1e,b;aar,-21 1s,-c 8,-42 2d,-2u 19,-1 2i,2z 48,27 kn,-82 15,-2u 5p,-2j 1,-13 -2e,-i 4j,-61 1q,2 6,-1b 23,-j -e,-w 2q,-n -1h,-15 -73,1m -4u,5j -6m,1q d,-1l -4d,-h 39,-1k -21,-1l -48,b -35,2u c,s -3f,-w k,1t -y,y 17,6 -1m,p r,8 -1h,3a -2y,21 -97,35 -d,25 -2k,-2t -h,25 -26,1e 4t,h m,1g -4h,-e -12,1w -2l,i q,1g 35,1e 30,-11;9mx,2s -36,-1x -9k,a -s,-2c 1s,-2m 2j,1i 55,5 -5r,-32 2l,-2v -4,-1z 1q,-25 -3e,-14 -3,1y -1z,1h 8,2h -21,-s h,-7c -1z,-a -10,11 d,4x -1w,13 42,bh 29,10 7p,-1d 36,2e o,-k -y,-1e;8a9,-gp 2o,-s z,-1e 4v,-g 15,1h 4q,-1f 1b,-21 3w,-d j,-2m -w,b -lr,3h 7,w -3h,w 28,2a 3m,-a;7g1,ej d,-1 m,5 d,0 m,-6 q,3 a,-3 10,-x 9,-m p,-o 2,-a -3,-d 7,-a z,-g c,-h 11,-i 1m,-14 i,-j m,-y 14,-1a f,-7 l,-h -1,a -6,9 1,a b,5 b,-3 p,-p a,-p 8,-7 v,-7 n,-i 8,-8 a,-m 2f,-1t -1g,-r 34,7 -n,-2f 2m,-1d 1b,-2u -k,-1e 23,l 1e,-1f -f,-85 -33,u -4,-13 -6p,68 -6,7 -1c,10 -y,1f -j,e -n,y -4,b 1,k -11,1s -a,k -8,r -19,1g -j,10 -7,5 -r,b -h,e -10,37 -k,11 -1g,w -7,5 -l,4 -a,8 -b,1d -k,d -16,1o -h,d -r,6 -9,5 -l,p -o,j -15,14 -f,k -m,16 4,d -2,f 5,3 c,4 y,-5 13,-t 10,-6;90h,il 16,p 1a,-1n -j,-1b 1e,h -3,-y 3l,-y -2s,-12 t,-1p -2x,-p s,-18 -20,-7 2s,-3m -r,-t 3c,-2x -30,c -z,-57 -2a,-r -1a,-23 s,-1f -u,-2b -2s,-26 -1p,-o -v,2j -1r,-m -1v,1h -35,-1q -l,1u -40,-8 -s,4p -20,1b -y,4s 1z,34 4f,-1r t,3q 44,16 2u,3x 3y,14 -1,18 3v,3k;589,5vs -ht,-2k -7v,-2a 9,-r -5j,-2k -6h,4 -1i,16 4m,1v 20,6 -1k,d 2k,x -1m,l eo,33 92,a 8v,1r 3l,-u -39,-1b;49o,5nn 33,-b -2v,-1t -a,-1p 6g,-3d -b4,m 1i,h -23,15 -4g,-4 -11,18 3a,11 u,11 -11,a 2a,f -1,v 5g,8;b0k,473 1l,-3z -e,-2t 48,-8p -2h,1d -27,-k -1b,-3t 2k,-2r -5,-20 -f,1h -1y,e -1e,-26 -p,1h 12,d9 -1j,2x h,2z 1y,b i,18 -11,13 16,b;b3i,3ek 2i,-j 1t,14 -n,-1v k,-10 1d,9 -56,-1f -21,-2g -3v,1m -3t,-2 -f,-r 23,-1h -2r,-x -q,2u 1k,2d 2r,-2 t,5w 5z,-3k;awb,36x 23,-5e -2u,-3k -13,-5c u,-1f -1f,-1i -1k,-m u,1r -r,7 -2l,-2v -i,1d -1h,-1g -35,-2 l,j -1b,s -r,-11 w,-10 -38,-2b -1k,1g t,1p -41,-9 -4m,-l -h,-1c -3e,e 3,11 5h,38 80,4 2w,53 1c,e -16,-14 z,-11 2z,1b 44,4m h,4z 16,1k 21,-z d,x -19,4 17,c;ad8,2n6 12,-18 -1k,-1l -1j,q -2b,-24 -s,1f -1d,8 2j,24 3y,g;a4e,2lc 1f,0 -f,-x 1b,-z -1v,-48 -1t,-13 b,1u -l,-1d -13,b 0,1u 18,1v -14,1k a,-1c -1l,-d -9,1d v,-l -12,1d 33,1n 1a,-x;9c5,1qu -r,-1u -1v,3b 25,4d 1w,1k 15,-v -2k,-6j;8k1,1jj c,-x -2r,-3g -1e,-k -2c,1h -1,1j 1n,1m 4j,b;666,r9 r,-1 d,-g x,-r i,-s 4,-c 9,-4 i,-r 3,-f a,-4 4,-4 6,-v o,-y 1,-a f,-p 4,-e -1,-13 -9,-t -d,-i -x,-n -1m,-m -n,-3 -n,6 -h,e -o,1w -7,24 -8,1c 0,b 4,b 0,-o 3,-3 3,3 4,10 9,s -1,l e,k 3,b 2,c -4,p o,-b b,1 -4,7 -d,6 -l,4 -a,9 3,7;3tm,-yj 2m,-88 -r,-1l -1j,18 i,-2p -1c,-55 -62,-hx -4n,-25 -44,1k -25,7k 1t,3x 1i,3o -1f,5h 1e,3q 5g,v 7,16 1r,8 p,1u d,-o 1d,y -3,2t 2e,13 0,2b 15,10 x,-z;-c9t,-65p -ed,1d a,x 46,p 9x,-2z;-5fe,-65c -3r,b n,18 b2,25 1x,-6 -9v,-3i;-3hm,-62x 4o,-9 1o,-1w -28,-16 l,-j -tj,-1w -j,u 2o,1a 4o,c 3t,1f -13,k z,1e 3m,21 69,r 67,-p 23,-1e -3t,-s;-4lx,-676 -a,-13 -23,-m -fe,1n ch,2 17,8 -1c,o 32,s 2g,-d 12,-x -15,-e;-5el,-5c7 4u,-4s 7,-2j -2p,-1z -8s,-e -1d,11 7d,7 -4o,8 2z,o -48,s -51,-1h -3c,s p,w 81,m -1e,r 7w,-6 -3o,1b 4d,q -5v,z -1,1r -14,o 4s,13 11,-14;-5c5,-42b 1i,2 13,-17 -p,-i 3c,-27 5o,-22 -el,-2 -3w,l 2p,o 1q,-h -1j,16 x,1c t,-20 3b,-8 -32,1i 24,1g -2z,g x,r -p,j 3d,8;-6bc,1sc q,-4 w,4 -1,-3 d,-8 d,4 10,1 a,-8 i,-8 u,0 f,-7 a,2 -3,-6 h,-9 d,-g s,-h 1m,-4 1j,-q s,-l m,-a e,-1 -8,a 8,-2 k,-g g,-7 -4,-4 -j,1 a,-7 2,-6 4,0 b,b q,-j -3,-7 e,3 8,-8 13,-5 j,-a z,-2 9,-5 3,-7 -6,-9 6,-6 -e,-3 -2,-3 4,-7 8,2 17,-2 p,-4 n,-a m,-j c,-5 g,0 6,-4 3,-6 -2,-6 -9,-9 -12,-2 -1d,-g -3,b -7,-9 -7,-3 -q,0 -l,7 -14,3 -21,-7 -b,-3 -20,-3 h,m 14,r 5,6 -1,8 -8,7 -4,8 -o,5 -1h,2 -c,5 -11,t -9,10 -6,a -9,8 -9,3 -11,-7 -h,3 -1j,g -w,d -p,p -2,-6 -1a,-1 -8,2 -8,6 -7,e -3,-d -6,-3 -8,-1 -8,8 -12,2 -q,j 11,b 3,3 -2,6 -e,8 -2i,2 -r,-i -11,-t -b,-3 -b,2 -u,-4 -3,-2 -a,-l -l,-4 -q,-c 0,f -d,-1 -l,-9 -5,3 1,3 z,e g,1 4,3 -5,j 2,c w,t 26,u 1n,7 w,b p,4 q,-3;1m2,66x 3v,-k 20,16 v,-5 -l,-n b8,-d -47,-1u -7l,-h -cq,1r 1h,i -2m,a 3y,-2 -g,l 1l,-a -e,n 3l,-l;1an,65z 2w,-b -g,-15 21,m s,-z 7j,-1g -68,-10 -6t,-50 -7i,2l 83,13 -8z,d 98,y -u,o -5l,b -5,-v -45,-h -4y,1z 2v,0 -16,y -25,-g -1h,1r 8d,a -35,-t 3w,-n 1r,1a 4v,-2a -1f,21 2o,k;qr,35k -7,-4r -2j,-o -a,2j -x,2z 2t,z 14,-12;qc,3ax -t,-3y -1d,1t 1,1f 25,q;17a,2y6 -1b,-49 -6j,2g -w,p u,10 7w,4;-42h,5ea 1x,-d -7,-w -4k,-n -17,e z,e -2w,c 1j,s -12,w 5h,-w;-9tc,3wo 4s,-w 5t,-4l -i,-z -1j,c -2s,w v,19 -1w,-s -1w,1d -13,c 17,d -4t,1a 14,19 -2h,c 37,-6;-5jw,1is d,-2 9,4 7,b b,5 c,-1 g,-4 x,6 c,-2 k,-b j,-1 e,-9 a,-4 o,3 7,-8 1,-c 6,-a 8,-7 16,3 9,-6 -3,-4 -6,-3 -s,1 -2,-9 20,-d m,-9 y,-t -2,-7 -x,-x -30,n -3q,-11 -x,-18 -1q,1o -53,-j -1e,1m g,4 11,-8 h,-1 a,-5 2l,0 4,3 o,2 3,a -u,m -g,i 7,6 -3,b 7,k -z,h -z,5 -4,6 4,9 8,5 18,7 o,-3 16,-g q,-2;-3tv,-n 3h,-c -19,-2w -1m,-g -32,-o -p,1j b,2p 2u,4;-8n,4ik -2u,-2m 6j,-b -29,-2j -20,-k 1s,-b -34,-g 4k,-j 2k,-3c 37,-1m k,-1f -26,b 2l,-12 -m,-17 3e,1 1c,-19 -3p,-2s 2q,-t -32,-14 -96,-6 -1w,-1c -5e,-j 3z,36 2x,2 1z,1h -2e,-z -1o,k -3t,t 33,19 5,1n -1m,-b 15,x 48,h -w,k k,1v -20,12 1j,13 -57,-q -q,u 1n,2n -1t,-5 e,v -1s,-2f 1i,3z -2m,-4 14,d -1,2a 1m,l -p,j 13,1e 5b,-5;-jy,48y 2x,g 1u,-20 -2g,-1f w,-2y -t,-1w -9i,-26 m,l -1o,-8 1g,r -22,-7 17,w -1c,1 1q,c 2r,17 -36,-b 2r,1s -38,k 1f,13 -1c,1a 48,-2 15,14 -1r,4 1d,1b 1o,b 1,-t z,14 z,-d -m,-i;-dw0,5bm cx,-3m -2,-w 1g,-1 -7,-21 2e,-13 s,k -25,1u 2f,5 16,-u 42,9 5m,-27 -2h,-1g -23,j w,-u -4o,h 1j,-n -17,-k 19,-k -2e,-k 1x,-16 -26,-f -6c,1i -1t,1t -6g,2 -1h,1i 15,11 -37,-m x,-1u -1t,-19 rrj,-4 -3n,-17 -4k,1c -1i,-3 21,-q -70,-b 47,m 8,-v 3h,i u,-1b 1i,6 1a,-1g -m,-r 32,-28 -19,-19 -5u,1a -bk,-3n -69,-2w -q,-1a -59,1q -63,-21 8,1q -3v,-1s -43,5 -49,-51 17,-10 2c,7 -1b,-1j 1m,-2t -1e,-h -l,h 15,t -11,-3 -1m,-14 -11,-1n 12,-23 -5n,-1k -5,-2y -4b,-a -11,-3e -3r,-2c -3b,br 16,46 2f,1n 2,1f 3w,l ak,6u 4k,19 1e,3t 3d,g -2s,q -31,-g -o,-2q -1y,9 -66,-2u l,12 -1n,-6 1g,2l -8y,-l -7s,-55 -e,-u 2t,-y -an,-v -l,k 2x,k -71,1d -2j,-1f -h3,-2 -kc,-by 4a,-w -8,-2a 2n,1c -x,-i 1e,-f -1n,-14 3k,15 -8,-16 l,24 2x,-2 4n,-2r -1i,-k 1t,-2j -2p,-3u -15,-6m -du,-dl -5h,-2b -3s,1j -5o,-4a -5,-2d -5y,-30 -h,-1l 2l,-1h 31,-4i e,-33 -1c,-2b -3t,-g -3a,-1t -o,2c 1a,20 -1n,2i 2a,h -z,2c -3j,-6 -1v,15 2e,1k -12,c j,20 -2t,1c -8v,-3k 1u,1u -1j,g 2r,2n -17,1b -1t,-7 -64,-4s -3c,-5 -d,-1z 3l,-12 h,-2c 1t,-5 2r,1w 5c,-17 -x,-1l -60,-1r -2t,-3r 32,-1m 1n,-4h 2p,-24 -50,4 1w,4 34,-2k -4j,-2a 2y,6 2a,-17 -1l,-13 1a,1 -5,-10 -1b,0 g,-2c -2e,-s -1z,-3u -19,g t,-1a -22,-l 1c,-c 0,-1p -18,6 -1g,-2b -2a,-f m,-m -1x,-1u -1a,6 -18,-1y -52,-k -12,-19 -23,28 3,-2g -8q,-2g -6,-2x -15,0 -s,1r r,1k -2d,-4 -1d,1a -3z,-2n -1c,5 -2y,-5n 21,-3c 6v,-6n 1r,-7q -1a,-3i -4t,-2m -1t,7 -1,-1p -1a,10 17,-1m -22,10 y,-1o -3w,-28 v,3w -45,1j 6,1f -1e,-f -f,28 -2f,21 -a,9 -v,g -s,-7 -z,5 -e,-5 -5,3 -4,7 9,1b -2,b 3,d -u,9 -6,5 -6,-6 -v,-3 -b,-4 -a,-9 -3,-b 6,-7 4,-d -d,-z 5,-y -2,-i -6,-c -9,-b -4,-j -h,-t -c,-10 -2,-l -l,-w -4,-i -8,-7 3,-e -3,-19 d,-w -4,-e f,-6 w,a b,-2 8,-i 8,-1g e,-g 2,1 1,7 7,-8 5,-g h,-2b 9,-l -a,5 -6,q -a,1 4,9 0,8 -6,5 -a,-4 0,-d q,-15 7,-3 a,2 k,-j n,-d s,5 k,-5 b,-b j,-s u,-n 3o,-3v 2,-5c 2d,-41 -29,-f -3p,2k -q,k -b,c -q,b -b,d -b,8 5,c -5,o -i,m -9,g -i,f -d,j 8,5 -e,l -4,e 0,s -e,13 -d,1j 2,j -3,k -m,1a -p,v -h,d 2,n -5,4 -7,0 -5,7 5,e -h,-2 -7,3 -a,p -8,a -a,0 -4,5 1,c -8,7 -i,a -9,k -c,8 -8,-2 -8,-e -6,1 -6,4 -6,j 0,z 9,k 4,w c,r 7,s e,z -4,-1 -a,-f -4,8 -2,7 2,h -5,x 6,6 f,p 0,e 6,b 0,z 5,7 9,6 -8,6 -b,-6 -5,2 1,h 4,5 -3,h 4,a -a,1 2,6 6,5 -6,9 4,a 0,c -9,1e -8,d -7,j -h,p -1,k -4,5 -5,-x -4,6 -4,s 3,h -a,h -9,w 2,5 9,-5 -8,b -7,-2 -6,c -1,x -6,c 4,c -7,19 -d,e 6,n -1,l 9,b -y,-5 -5,f -6,7 -6,f -3,h 2,4 -z,u 6,-9 -6,-b 6,-h -e,-w -f,-f -j,-6 -7,2 -8,8 -3,h -6,0 5,-k 8,-d -j,-a -9,0 -3,-9 -p,-8 -8,-j -d,-e -g,-c -9,4 1,c 5,b -1,b -2,-7 -f,-k -o,-1 -5,g 0,k -4,-f -5,-6 -e,-7 -1,h 7,x -2,b -4,-h -7,-5 -f,-j -e,-9 -7,1 -2,b 6,13 9,c 4,n 5,8 2,i 9,i 3,q -9,p -7,12 -q,1h 8,1 -g,b -2,4 -2,14 -5,-b -6,-3 3,-g -4,-9 -m,d -m,y 9,3 f,-d a,-3 d,9 4,b -g,9 -7,8 -3,9 -d,8 a,d -d,0 -h,d -g,3 -9,-3 4,-e -1,-5 -6,1 -d,l a,b -8,1 5,j -4,3 -4,-c -b,-e -5,3 -4,3 a,d -f,m -3,0 1,-q -b,h -u,w -q,12 -4,1g -a,j -9,z 4,c -6,-5 -b,k -g,l -5,9 0,8 -q,-o -r,-4 -c,c -k,11 2,i -5,w -4,-5 0,-c -t,4 c,-9 d,-2 7,-8 1,-e -d,-8 1,-6 7,-8 -9,-3 -3,-d 7,-c -1,-4 b,-g 1,-7 -2,-a -n,-l -d,-m -7,-1 -9,7 2,d c,e -p,-e -4,a -3,j 9,g -a,-8 -3,-a 2,-c -6,-j -o,-l -9,1f 2,-11 -f,-j -b,0 -7,6 -7,9 -5,m -2,-f -8,0 7,-b 3,-i -e,0 -5,9 -3,-8 -8,-8 -5,8 -1,7 5,s -3,5 -5,1 -2,5 -7,-t 3,-c -2,-5 -d,-5 -g,f -4,-e -d,2 -6,5 c,y 2,b -l,c -5,b 2,-c k,-d -l,-t -r,-i -1m,-f -o,-q -2,-d a,-10 4,-5 -m,-s -1,-b -p,-e -c,-g -e,4 7,-6 -3,-7 -6,-2 -1t,-l -7,1 6,5 0,c -6,2 -4,1 -l,-e -9,-e 2,-3 j,9 7,-2 0,-3 -l,-c -1a,-12 -8,-h -1m,-1v -19,-m -1a,-1a -m,-f -13,-j -n,-h -8,-g 8,-g -3,-c -7,-a -1e,-n -10,4 -b,-3 -g,-12 -a,-8 -5,-c -b,2 -4,-1 -5,a -d,3 -r,-b -9,-8 -j,-13 -5,-p d,-1n -1,-d -6,-e k,-20 -f,m -a,-a 5,-8 i,-9 5,-8 -b,-1v -9,-o -g,-l -c,-p -b,-16 4,-c -a,-e b,3 4,-7 0,-2n -h,-2 -e,3 -e,-2 -8,-5 -6,-8 1,-f -w,-1a -2,-c a,-c p,-5 9,-3 5,-6 -k,7 -n,1 -1k,-h -n,-l -6,-12 -7,-d -t,-j -i,-6 -7,-5 -m,7 -o,h -1f,1m -8,q -7,8 -7,l -9,1c a,-a 4,-t 8,0 -b,12 -d,a -2,i -s,1m -k,1m -k,y -l,q -b,a -q,1e -7,t -a,n -a,1n -6,i -b,k -c,18 -17,1m -6,o -9,9 d,0 -g,h 6,9 -a,0 -5,5 -7,g -e,i -d,15 -a,22 -9,x 0,9 -g,1c -7,1c -5,6 3,e b,o -4,d -7,-d -7,-4 -3,a 1,m i,-2 -k,8 -4,9 5,7 -7,6 -6,p 4,p h,1c 2,b -9,19 -c,6 -6,j a,a -c,-1 k,g u,d -r,-6 -u,1 5,i b,9 -i,1 3,i q,7 -m,5 -d,-3 -s,2 c,-8 -2,-a -4,-6 -e,-b -6,-a d,-5 4,-4 5,-7 -1,-d -n,-11 -19,-j -h,-a -12,-d -e,-3 -g,3 -o,a -19,y -s,x -1k,1c -i,l -4,9 1,9 7,6 8,-2 f,-d r,c b,-1 7,6 9,-1 i,a i,2 q,14 7,3 -2,9 -6,-1 -9,-e -9,3 -d,-2 -r,-9 -b,-8 -7,-2 -17,9 -16,k -i,e -m,12 3,6 x,m -s,-a -g,-d -b,-2 -7,q -5,-b -7,a -9,-2 -9,7 -4,-7 -f,-2 -2,b -9,-4 -6,6 -2,8 -b,7 -6,8 -2,k -c,13 -7,3 -14,7 -2,7 2,u -d,f -4,b -a,9 -a,2 -b,-1 -9,-a n,2 b,-6 -n,1 -10,-4 -k,-7 -r,2 -z,-6 -s,0 -c,-d -1f,f -9,7 -d,-6 -l,5 -g,-4 -6,-5 -1,-9 -w,4 -f,-3 -10,4 -9,-1 -q,-c -b,9 -b,-6 -i,-3 -h,1 -l,6 -c,-a -23,i -7,d -8,3 -b,-d -11,7 -d,-2 -8,4 -l,0 -f,8 -15,-6 -p,d -r,4 -x,0 -q,a -e,-4 -7,7 -13,7 -d,p -1,c -9,l -7,17 -d,j -a,a -8,4 -11,7 -o,-6 -i,-a -t,-6 -d,-f -a,-6 -d,2 -13,-n -e,-5 -c,0 -c,8 -r,b -i,3 -p,-2 -b,2 -k,c -5,9 -1c,k -t,i -9,h -c,d -t,a -g,a -j,3 -1k,s -3d,5r -1f,-h -1k,1c -h,-1b -2d,-3 h,-18 -17,-f 30,-4q 3r,-2y -7,-1y 21,-39 j,3b 1i,-8 -r,-3l 1l,-1o s,-4 d,3 14,g 3g,-8 1f,k e,p l,s z,n 16,1a 16,t n,16 e,3 7,c 3,-1 1,-o -5,-v -6,-9 -1,-6 6,-8 1,-1j c,-u f,-p r,-w v,-n 13,-c 1f,-8 l,-a p,2 j,-c 6,-c f,-g 5,-b g,-g o,-v b,-8 s,-7 2,-9 -4,-k -17,-20 -u,-l -i,-i -k,-u -m,-14 -c,-2 -e,3 4,i -8,-1 -7,-2 -o,-x -f,-1k a,-1u -e,-6 -1d,-6 -10,-f -g,-g -b,-16 -h,-i -b,-4 -1t,-6 -e,-5 -m,-p -2,-9 5,-c -1,-6 -m,-s -t,-8 -k,7 -1e,-3 -b,-8 -i,-6 -h,-a -v,-4 -20,-p -d,-8 -c,-a -9,-c -7,-l 5,-k 0,-a -13,-k -6w,-2a -1w,-1n -8d,-1z -1q,-1g -4b,-c -2b,71 4,47 -5e,8d -45,3e -l,4i -1o,34 -2k,1m -6k,af -1k,2 z,45 -23,-4z -2p,29 -26,3s j,-2s 8o,-dv -r,-g j,-2b 35,-2d 1s,-94 32,-23 2l,-72 4o,-2j 61,-69 -29,-2e 1q,6 34,-32 1u,-3 ed,31 1w,19 1b,-f -n,-3v 10,-5 -1a,-5 -b,-2j -7w,-dp -lk,-jz -2r,-5i -17,-3w 22,-2n -o,-3y 16,-4c 2h,-1u -i,-6c 14,-55 -2r,-4l -6h,-35 -32,-3c -4w,-2l 2h,-78 -a,-57 -7d,-43 a,-3b -1f,-4n -6p,-7u -5v,-4t -6d,-2r -8e,3 -83,-22 -2h,1v -14,-b -1e,3s 1c,x -c,24 -90,f2 -1f,ar -7g,cd -3,61 28,6n 36,3o g,2z -2d,5k 12,1w -32,69 27,p -2b,6 -1a,3g -60,64 -1m,2y 1a,-o -28,2o 1o,o 5,1x 1t,-e -1v,z t,3 -n,1k 1k,5e -q,2q -1x,3 -23,2b 4,-10 -3d,g -g,-x -f,x 9,-z -26,-8 -1n,1j 6,1r -z,6 q,8 -2v,22 -2q,8 r,h -6p,-19 -97,-3v -37,1n -3d,-5 -96,-2l -df,8e -26,2w 12,k -t,-5 -1f,3r -4q,3l w,12 -17,i 16,j -2e,-i -2d,1w z,e -x,2 2,28 3o,4 -2t,-c -i,1x -2j,1z 2o,2q 1i,60 -1d,43 v,2f -1v,2e -m,-n h,2w 2v,5e 2r,2g 1e,49 2b,1d 1r,39 48,1b 4w,4t -e,3n 1k,37 6j,3w 2q,52 1s,b 1t,-1x 4m,k 2y,-w 8t,3z 70,12 47,-p 3c,18 3y,-n 4y,1c 20,-1p 20,e -1s,-1p 1r,-2u -2y,-2v p,-1c 5h,-2f 82,-1b 1h,-2o 8z,-36 2z,1f b,3y 47,20 91,-2o z,-19 ao,-1y 5l,25 48,-1h 58,1g 46,88 -h,4w 11,1e -44,1 -5b,-26 -4b,26 -1n,5 -k,-1o -24,-b -20,1k -3z,-4 1y,z -2q,-5 r,i -1a,1e g,w -2m,u f,10 1y,-j -12,q e,2c -27,-8 7,1g 1k,15 6b,-1 2c,z -21,k 3,s 5u,-b 5x,2j 4i,4 3x,-27 5h,-y 58,3 37,1a z,1b -y,2d -db,6p 2u,n s,1q 1k,9 -20,1j 21,2 1y,1p -9d,-1t -25,-1g h,y -12,-p h,-1d 18,-12 33,7 -i,-w -2k,3 -4c,-1z -1a,g a,1j -2w,u 30,1y -4w,i -r,s 2u,6 -1h,2 -t,1l b,-1k -2z,-a -39,-2b -7,-2g -1r,d -11,-43 -30,-2v 44,-42 -42,-4 -3m,-2i 1n,1k -4p,10 -3q,-o 1m,-1o -1p,i m,-10 -3o,1h 1y,-3o -15,d f,-r -1e,-h 41,-21 0,-1a -1g,z -1b,-f 1a,-18 -24,a 17,-31 -18,y -t,-v -z,1j -j,-t -25,37 1z,18 3o,-f -5o,l -y,1c z,g -4s,3h i,47 -72,3f 1w,-h -2a,1i -2j,d -40,4y -1x,-1a -n,2l -3s,-w d,-3f 38,-1t 2q,-3p 4j,-y -r,-13 74,-3l -c,-14 -3x,1s -15,-1z 1t,-23 -33,-2y -15,9 1k,2j -1g,2x -cn,6o -2n,4c -3z,1b -7d,-3r -5q,1g -27,-14 -1,-3h -72,-34 -2w,-3m 1h,-24 -20,-18 -k,-1x -2k,-o -1j,-1t -62,-2 -3i,-1x -3f,3h -5y,-p x,3v -1m,o 1a,16 -1w,-z 29,6e -3,3g -1d,2i 44,1o fv,-16 1e,l 15,5h 1h,-1h -1t,1z 5,1o -2m,1k -2,13 11,-4 -75,1o -11,m 18,q -1c,o 45,u 55,-j -1c,2v 6c,-n -n,p 3e,13 10,2c 6t,1a -25,f 2b,-7 -p,1a 22,2t 24,x 4n,1 1,12 16,4 2e,-v d,1d 38,-x -35,22 v,p -v,27 -1g,r 3,2t 2w,9 -9,y -2c,-t z,10 5j,1r -x,-34 1t,-i -3q,-2n -d,-19 15,-1l 36,-9 -f,-11 1i,-6 4j,1a 4b,-25 -23,1d 1j,-l aa,2k 3p,-19 4r,3f -1h,-1s 1o,-5 -g,4r 1y,2l 2b,f 31,-23 21,s f,32 -24,1 -r,2b ie,1w -4h,29 -f9,-2e -b,13 -19,-i c,z -36,m h,2r -1e,2v 17,1n an,50 -2,1b -20,12 -67,0 -2r,-1i -r,-1f 12,-z -24,-1n -9b,-3s -g,-51 4s,-2m -2s,-14 1n,3 -r,-s -5s,-1b 20,-f -1m,-4y -1g,-1m -3z,-f -m,-1m -3l,1 -16,2g 15,x -4j,4v e,1y -1k,b -n,1m -16,-23 -1q,a -5u,-31 -57,1o 2,13 23,-1 -1b,a 1f,1a -3j,-x h,15 2k,i -1d,4 15,11 2e,s -55,-2f 6,19 1c,3 -1j,w 1f,p -1h,-5 -b,14 78,h -6y,-2 n,t -15,14 50,-1 -4f,t 87,1l -3s,-1 2c,12 2x,-p -1a,v 1f,1a 5t,-g 1v,1k -3t,-1f -19,t 58,3a 3h,n -1q,f 2j,1o -o,e 3g,k -2j,-7 9,15 65,1k -2q,7 1g,u 1r,-m -27,1a 3d,16 u,-z -a,18 3q,b -2v,a 4u,2m 1o,-g -p,i 30,w -5,-13 1w,1h -l,-1p 1r,i -c,13 3s,-8 -1q,14 3p,e 1v,-13 3m,2u 33,-f -21,-22 43,28 7,-1e 2p,13 -m,k 29,4 o,-h -1c,-j 11,-1 -8,-16 1s,1p 5u,-1a -5z,-p 2j,-15 6d,l 2v,-n -2b,-5 k,-j 2z,-5 -v,-10 7k,c e7,-44 13,-1e -h,-12 -71,-24 -it,31 7s,-3d -s,-1j 1q,-2o 6p,-1r 1q,s -44,1y u,12 80,-1n 1w,k -1q,2a 6n,2k 5a,-1f w,2l -1t,w 16,2r -2f,16 74,-j 28,-1r -4z,-18 4f,-1p 39,i m,1o 2f,w a5,19 w,d -12,d 42,13 1x,-1 -1x,-8 d,-1b -1v,-h 4g,-7 1k,11 a4,18 v,-r -r,-u 1r,-9 3c,1s -24,1o 22,q 94,-w bz,-3a 1s,1o -68,1o 13,3b -1t,y 4j,1o 34,3k 5v,-5 3n,-m -2m,-3f 2b,-1e -c,-5j 2t,-1d -1g,-1z -4q,-29 h,-s -71,b 8i,-1i 7i,48 -12,1t 21,18 3q,c 26,-1f -6,-1x 4u,-j -3p,g 15,1f -z,1s -ar,u -k,1o 24,26 -3h,2e 5a,1z -k,1u 29,-n -w,-37 19,-g 95,-w -8b,2o 60,0 -23,p 2w,o cv,-1w -27,-1a -g,-1u 2d,u -x,-1w 14,-d 1u,1a -1n,1j 12,1m -7i,29 -p,30 hj,w -32,-19 2h,-x -22,z 4j,z -4d,1f 3f,4 -40,t 3h,d 17,n -1a,g jm,22 -3a,0 11,j 90,-l 60,z 33,-l -n,-n s,y -2n,11 7l,-7 -1v,c 6,17 8v,22 58,-y -56,-t 8z,-h -2t,-16 d1,l 7o,-2e -12,-u -2w,r 3k,-12 -29,-17 -lm,-68 fn,2j -2y,5 1j,s 7p,-b 1a,-1k -x,-1m 1f,-d -19,h 1v,1i -12,f 1j,8 c7,1 1d,-b -1f,-n 3o,-r 7r,-a 30,v -l,19 35,b co,-1s -1e,-l 1t,-k -2b,-h 2e,-9 0,-z -4b,w 95,-4m 4j,3a 2w,-1e 6o,j 55,-1d t,1b 4w,-b -1r,1a 2b,o -2x,e 5e,q -r,u f4,-19 -5g,-p 72,a -20,-y -z,s 0,-t -1x,-1 c,-n 5r,1r 68,-h 1g,-q -2x,-l 9u,-2e h7,b 3d,-17 -8,-21 30,-h 17,-1z -1c,-10 1y,10 -2,1c 4m,y cy,1 4v,-2m 2l,4 1a,v -2c,1d x,1c f3,-l 85,-1f 2u,-12 -rrn,-3;3ws,3me -3p,-16 -1q,-1q -3j,-m -22,-3f 22,-2h j,x 8,-3d 7c,-6o -2a,-9 -1n,-33 c,-3x 7g,-2y 65,l -a,5x -1o,13 x,l -e,13 -1u,b e,2r 2l,-13 2b,16 -2n,2y -26,-f -c,-26 -12,1x d,2f -3m,15 -1b,2u -1m,m 3l,c -1h,13 15,18 4y,-3 -17,o 14,32 -p,s -68,-1;-176,53z 2m,f -1f,-s 1s,-1h 2d,-5 2,-1c -2v,-1q -a7,-2o -c3,11 -5,p 3g,u -1n,-7 1a,w -6r,n 4i,u 13,x -6u,3 3a,n -1i,a 12,x 2t,-r -19,1h 44,-15 -p,-v 1h,-19 2k,2b 20,-x 1t,15 1y,-19 -g,17 23,-k 3m,1k 1z,-t;-5m9,1g6 -1,-7 -q,8 -k,b 0,5 b,2 a,-4 q,-f;-4m3,3e2 -p,-3 -8,4 p,0 e,5 -6,-6;-7hi,25i -2,0 6,b 8,b 4,1 2,-4 -i,-j;-6ux,2aj -5,-5 4,7 3,2 -2,-4;-6u0,2by -f,3 f,-3;-6sn,2c1 -p,-1 l,3 4,-2;-4yw,1fa -4,1 2,4 a,1 -8,-6;-5yv,1xh -b,-2 -8,2 -2,2 3,3 8,2 c,0 5,-2 -7,-5;-695,1wo -4,-3 -5,2 5,2 g,3 -c,-4;-5wn,2o9 -b,3 -2,2 6,-1 7,-4;7tg,8b -5,-2 0,6 4,4 1,-8;cxo,-612 -49,5 49,-5;cw4,-5ys 6b,-k -7u,-i -v,i j,r 1v,-7;-90a,-5q0 -1s,8 3f,h -1n,-p;-chz,-6ew -4r,o 4r,-o;-cdr,-6an -9g,r 9g,-r;-bvl,-66b -4g,i 4g,-i;-bij,-5y8 -3h,j 3h,-j;-71,-5gl 15,-9 -1y,-k -23,10 2w,-7;-2eg,-65o 3o,-d -3o,d;-2ma,-64c -55,h 55,-h;-1l9,-5p9 c,-1o -1w,10 -24,7 3g,17 8,-q;-56u,-64p -3l,1 1g,l 25,-m;-4a9,-4vh 11,-i -3e,-9 2d,r;-4h2,-4rz y,-b -2f,-l -19,7 2q,p;-4of,-4ts 26,-6 -2d,0 -19,3 1g,3;4ek,677 -9,-s -3j,4 3s,o;-5dm,-48k 3g,-4 15,-1w -2g,t -2h,b c,w;45c,z4 17,2 w,-b -a,-7 -e,-3 -e,-9 -15,-4 -c,2 -t,j c,d a,6 b,-1 c,-7;445,1ve -7,-1 -7,4 e,5 8,7 3,-4 -6,-9 -5,-2;4j4,1k6 -8,-1 0,d f,g 9,i 7,-g -c,-a -6,-f -5,-5;426,1vh -2,-1 -2,7 5,3 3,-5 -4,-4;4c3,22s -a,-c -e,-a -a,3 -17,-f -b,1 -2,7 6,-1 15,g 2,5 -2,9 f,-4 g,7 e,2 7,-5 -9,-3;45t,1v6 0,-4 -d,0 -g,3 j,9 a,-8;cc4,-np -3w,2n 3w,-2n;-5mk,-44k 20,-x -1v,-w -h,u -29,s 2l,7;-5oc,3ib -14,-3 b,8 g,4 h,e 5,0 -9,-n;-5op,3in -h,-2 e,a f,2 -c,-a;-4pc,3id -4,-1 -8,8 h,1 -5,-8;-4s0,3nc f,-2 -6,-4 -i,1 8,j 12,l f,1 -8,-8 -a,0 -a,-6 -l,-g -3,-6;-4z7,3p1 -2,-8 -9,-6 -6,0 2,4 0,7 f,3;-4z3,3p8 -c,-5 7,9 4,1 1,-5;-5hb,3m7 -9,-1 2,4 m,a 5,0 -8,-8 -c,-5;-543,3f1 -6,-3 8,c 4,1 -6,-a;-5am,3es -8,-2 1,7 7,-5;-55g,3g4 -e,-5 a,i 5,-2 -1,-b;-59f,3f5 -c,-1 -1,-7 -9,4 0,7 b,a 6,-2 5,-b;8s9,-jq -31,-4 v,q 2j,1 -d,-n;cej,-n3 1q,-3m -1o,1t -2,1t;am8,-2ra 1b,-g -2k,-e -1f,t 2o,1;9ip,q9 1v,52 -3,-2f -1s,-2n;7uj,5s 6,-e -5,-f -c,-7 -d,4 -7,e 1,c 4,5 9,-1 a,7 7,-5;7wp,42 -x,1 -8,3 -6,6 2,7 19,-h;7is,43 m,-t 9,-3 e,-i -5,-y -6,-7 -d,4 -9,n -e,b -6,1 -a,o -m,o h,-1 b,c c,-7;7wd,-f8 -o,c -2,4 4,3 5,0 h,-j;7qy,-8u 4,-f -b,a -2,c -c,c -3,h 2,3 4,1 l,-m 1,-c -4,-6;7qd,-7m -8,-8 -c,0 -1,h -3,4 4,a j,-h 1,-6;7pc,-6i 1,-3 -o,b -7,a 2,b 6,3 7,-4 f,-s;7ng,-4y -9,0 -k,c -r,1a 8,n j,5 6,-3 3,-b a,-i 7,-k e,-j 0,-b -b,-4;7li,-1h -6,-5 -9,5 c,u -b,n a,-2 d,-o -9,-r;7ie,5s -1,-3 -b,b -b,6 5,1 d,-3 5,-c;7fy,6k -c,1 -5,6 -r,h -8,0 -d,5 -9,i 5,2 4,7 9,-3 a,-b a,-4 8,-8 o,-f 4,-f;7cw,g5 -2,-3 -6,2 -6,9 2,2 c,-3 0,-7;4gl,6aj 23,-d -1t,-m -3w,-3 -2w,e 6i,o;480,69c 89,-x -5z,-9 -43,b 1t,v;4wt,6ap -4a,7 4a,-7;4hy,6b0 -g,b 3j,0 -33,-b;v9,62d 2f,-12 -2k,l -1s,1a 1x,-t;5zn,5kt -24,3 1z,v 26,-f -21,-j;5vt,659 3m,-c -2i,-4 -14,g;66b,68l -2x,0 2b,c 1q,-4 -14,-8;72d,69e -4n,3 4n,-3;8b6,611 -3k,1 3k,-1;d20,5da -3u,o 12,j 3a,-d -i,-u;bgs,3hw -4q,-2k 1u,1u 2w,q;7ql,eq -3,-3 -7,1 2,h 3,2 a,-6 -5,-b;7pd,hz 7,-b -4,-5 -6,0 -8,-5 -4,8 -4,3 -1,5 a,-1 a,6;7ou,i4 -5,8 4,b 5,-e -4,-5;7q0,qy -2,-2 -3,3 -5,8 6,0 4,-9;7pz,qn -2,-d -9,-4 -3,6 2,a c,1;7lv,m1 -6,i 7,-5 -1,-d;7ld,ly -1,-7 -4,0 -6,-5 -4,f 4,l 2,3 3,-6 8,-2 -3,-c 1,-7;7l3,p5 -6,-1 2,9 3,1 1,-9;78t,iz -6,-8 -c,p -5,2 0,c 3,4 d,6 4,-3 7,-o -4,-e;78d,kg -9,-a -4,6 1,4 8,5 4,-5;76q,mx 3,-4 -5,1 -6,5 4,8 4,-a;77k,lw -7,0 -6,8 2,5 5,1 5,-7 1,-7;77u,me -6,-4 -2,9 0,6 3,5 4,-1 -2,-5 3,-a;75r,pe -5,-1 -2,3 2,7 5,1 2,-7 -2,-3;74y,tc -3,-4 -a,3 0,o e,b 6,-k -7,-e;75h,vm -4,-2 -6,3 4,4 1,8 5,-5 0,-8;76e,xg 4,-e -b,a 7,4;75k,zq -4,-6 2,g 3,-1 -1,-9;75k,w2 -2,-3 -3,3 -e,x 8,8 7,o b,4 -1,7 -6,6 0,i 4,d -2,b 7,a 5,1c 7,d d,5 2,-e -6,-6 5,-9 -3,-a -3,-6 -6,-3 -6,-c 8,-9 2,-v -6,-9 -7,-1 1,-q -c,-j 5,-c -8,-x;7lq,ug -6,2 5,b 1,-d;7kt,uf 8,-h -4,-4 -3,a -6,6 -8,-1 9,9 4,-3;7kq,rl -6,-5 2,9 8,8 7,0 -1,-4 -a,-8;7ku,vw 0,-2 -3,1 1,a 8,j 2,2 1,-6 -3,-d -6,-b;7lo,x2 -5,0 -1,g 1,2 5,-7 9,-5 -9,-6;7kf,wh 1,-5 -6,6 -1,g 7,-d -1,-4;7lr,wm -2,-k -a,3 -3,b -2,b e,2 3,-7;7km,xr -7,1 -3,7 3,6 5,-1 2,-d;7kf,yf -7,-b -6,7 5,4 8,0;7ld,z0 6,-3 -1,-a -8,-c -6,-1 1,h -3,a 1,7 9,-3 1,-5;7l4,10e -1,-h -5,8 -1,i 7,-9;7j1,195 -3,-1 -6,7 -1,f 7,4 4,-1 2,-6 -3,-i;7n8,l3 2,-c -6,8 1,9 3,-5;7bd,17y -3,-3 -5,3 a,b 1,-4 -3,-7;7ag,18b -7,-a -2,e b,9 5,7 5,6 2,-7 -5,-c -9,-7;789,1fw -c,8 -8,b d,2 c,-2 1,-6 -6,-d;77p,1j9 2,-e -7,6 -2,7 -1,7 8,-6;76d,1jc 1,-9 -4,4 -7,d 1,9 9,-h;78b,1ic n,-d -4,-a -8,-3 -6,3 -3,9 -9,7 7,7;737,1on -3,-8 -2,6 3,c 3,-5 -1,-5;73f,1nr -6,-1 -3,3 0,i 5,1 4,-4 0,-h;717,1pl -b,-6 4,15 8,-f 2,-9 -3,-b;72c,1q6 -5,-3 -4,3 -6,9 5,f a,-o;6zs,1rs 2,-4 -a,5 -2,4 4,3 6,-8;706,1pd -i,-4 -9,2 h,q -3,l -9,8 -6,m a,2 7,-5 7,-h d,-f -4,-x -5,-7;665,qr -6,-1 -5,7 0,4 3,1 2,-6 6,-5;65w,p5 2,-7 -d,9 -2,3 d,-5;-c06,1gt -1b,22 m,1h 2v,-24 -26,-1f;-cuu,45q v,-k -43,-14 38,1o;4aa,-d1 0,-a -c,e -4,4 8,5 8,-d;-5i9,379 -2,-2 -1,5 2,5 3,-3 -2,-5;-5px,328 -c,-f 0,3 f,j -3,-7;-5q3,34k -4,0 4,9 c,4 -1,-6 -b,-7;-4zt,2hp -c,-3 -1,1 9,4 8,8 2,-1 -6,-9;-5fv,36y -s,-5 -4,3 7,1 9,8 5,1 9,-5 2,-3;-5hw,379 -b,-2 4,9 8,9 -1,-g;-5ee,36n -7,-2 -i,4 h,4 2,7 6,-d;-5ui,2pr -k,-7 k,7;-5u3,2rm -2,-2 -7,b 7,-4 2,-5;-5t9,2x9 -5,-2 g,k c,n -3,-c -k,-t;-5tu,2pw -f,-2 f,6 6,t -3,h 1,3 2,-5 3,-g -6,-s -3,-4;-5wi,2o8 6,c i,g 5,2 -t,-u;-7gs,267 -4,0 4,5 o,d 7,1 5,4 -1,-4 -z,-j;-7if,23u -4,-6 1,9 8,j h,q 7,4 -j,-s -a,-o;-7c0,28z -5,-1 q,k 6,0 -r,-j;-7hx,20o -1,-5 -9,m -d,1d -1,s 2,a 4,-14 i,-1s;-6jv,2ac -a,-3 -b,2 c,0 q,a -h,-9;-6a6,2e1 -4,-o -3,h 7,7;-6vv,2bk 1,-4 -c,2 5,3 a,8 -4,-9;-72z,29y -4,-1 -h,8 -1,4 e,3 b,-7 -3,-7;-6ur,2at -2,-3 2,f -4,d 6,-d -2,-c;-5zq,1vd 1,-2 -b,-7 8,-4 7,a 5,-8 4,-r -6,-d -j,1 -1,b -3,2 -4,g -f,i 5,3 7,-1 i,5 4,-4;-5zr,1oz -4,-3 -j,c -2,5 t,-4 -4,-a;-60r,1px -2,-2 -d,5 -9,a c,1 c,-e;-62f,1qn s,-1 7,-8 -b,-1 -o,4 -6,4 6,2;-5yj,1zy -2,-1 -8,b -7,3 f,d 5,x -4,7 -9,6 -i,n -17,5 8,4 x,-4 g,-f a,-6 1,-5 j,-b 3,-k -d,-9 -2,-s -4,-6;-5pq,1r4 2,-1 -6,-4 -h,4 -3,5 -1,8 p,-c;-5qr,1uv -8,-b -4,1 2,e 8,2 2,-6;-5mv,1mv -e,-l -n,-4 -q,0 -2,g 9,3 7,6 a,1 j,-5 9,5 8,b 5,-1 -2,-b;-5q5,1pp -7,-3 2,6 w,o 3,9 -7,6 3,9 a,1 -3,-5 5,-e -f,-i -b,-5 -c,-a;-5wx,1yt h,-c e,-4 l,-j 2,-5 -6,-x 0,-b -f,h b,0 1,c 5,9 -1,9 -l,j -d,3 -c,9 -g,0 7,e 6,-8;-5u6,1t5 -c,2 -i,c -8,1 3,7 z,-m;-5rw,1rm -1,-3 -c,k -p,a 8,3 1,7 -g,u -2,a 9,-c b,-m 5,-i c,-6 9,-9 1,-a;-5t7,1v8 1,-5 -k,-1 9,8 0,5 -8,6 -a,g -f,h 3,4 6,-2 d,-p l,-n;-60c,1ph -d,4 -3,3 5,a 2,-6 8,-3 5,-6 -4,-2;-6bw,21h -3,-2 -7,2 -6,a 8,-9 8,-1;-5zy,1wn 0,-p -u,-h -4,8 -6,4 0,8 -5,-2 -i,7 -7,9 a,1 2,-5 8,6 -6,a c,h 2,a -5,h 5,1 d,-6 6,-6 0,-8 d,-l a,-8;-6al,1wc -6,-1 5,4 2,6 3,-8 -4,-1;-66r,23s 2,-7 -9,h -i,1b p,-1l;-6dc,1nx -t,-d -b,0 -b,3 -b,c 0,3 d,-7 4,2 4,2 -b,k 9,f r,-5 9,-c 7,-k;-6c0,21r -1,-6 -8,l 5,-3 4,-c;-64f,1qy 0,-2 -h,7 -b,9 5,1 n,-f;-621,229 c,-3 17,4 2,-8 -v,-2 -1g,-e -o,j j,-b 9,2 8,6 3,e b,-7;-67a,1xu -k,-j c,k 5,3 6,5 0,7 9,5 -c,-l;-72o,1fw -c,-3 -2,3 r,9 1,-1 -e,-8;-6a1,1hr 3,-2 6,3 f,-1 2,-5 -c,0 -8,-3 -a,1 -1,9 3,1 2,-3;-6pi,1ke -5,-3 -3,b 4,b 5,6 a,1 7,2 0,-3 -i,-p;-5mw,1qb l,-4 8,-6 -3,-4 -b,7 -r,2 3,8 9,-3;-5j2,1og -h,3 -2,5 i,-1 3,-4 -2,-3;-5mk,1nr -d,-5 -1,5 6,5 8,-5;-5jo,1oo -2,-1 -c,9 1,3 8,0 5,-b;-5kx,1op b,-5 7,0 -4,-3 -e,-1 0,9;-6oj,5h9 4x,2 c,1o -3d,10 4j,5 -3t,1w 3v,8 -3c,v 7s,1q 2y,-3 2s,-1m w,-11 -2n,-18 1q,e -v,-1i 31,1i 3h,-1l -c,1b 3a,-h -2i,13 39,h 5r,-v -22,-1z 4l,w -2m,-x 1f,-3 -u,-1a 35,1j -x,-11 2u,-c s,14 3i,-g 16,-s -3x,-15 5g,m -3e,-1q 1p,7 -f,-11 2f,1p 3v,2 29,-s -4q,-18 3k,g -n,-m r,-4 1w,12 2h,-1g -5s,-t 74,-m -6j,-j 3d,-3 -5,-t -40,8 76,-14 -i,-13 1z,l -n,-19 1e,o 1i,-13 1c,z -a,-o 39,-m -2d,-m 4m,-c -1u,-15 4e,n 2a,-14 -3h,-o 1k,-12 -1o,0 -7,-13 -28,l -f,-2k -4z,2b 2n,1k -3t,-w g,k -3p,17 -o,-w -1t,g 1h,-1i -3w,r 1k,-x 2z,-17 16,-1q 3z,-j -q,-c 19,-7 -1f,-d 2j,-s i,-1l -1,-k -g,-2 -10,k 3,-b -7,-7 2,-3 12,-v -k,-4 -q,7 -3,-2 b,-n 0,-5 -6,-2 -1a,o -h,6 -9,-2 -13,k -3,0 5,-a -3,-2 -j,4 -o,n 3,-i -7,-1 -7,9 -k,a -5,6 -g,-1 -w,h -o,1 2,-7 -4,0 -8,3 -2u,u v,-t 15,-t m,-6 o,-2 2,-2 -8,-6 11,-a 13,-l x,-a 11,-u u,-9 -5,-7 -a,-4 7,-d 0,-6 -6,-2 -l,-2 -1b,e -12,6 -q,8 -32,b -1i,e -t,h -h,h -6,3 -k,2 -17,-3 -2g,o g,c -u,-8 -p,9 -1d,t 12,2 -54,2o i,i -28,-f -1p,14 -2,-x -60,-q -3q,17 2f,26 58,-1p -z,1a 69,i -2f,1x 64,31 -4g,3z -1o,-b -17,1d -4u,-11 2c,1o -98,3m -x,-k 1m,-13 -7m,a 1s,-12 -m1,27 -1p,1i 6g,-5 -7i,1c -2,2k 1r,1y 47,1p 79,9 -4c,-2x 19,-2e 3c,-1j -4d,-y;-5d1,6em 8j,-9 -5p,-s df,g 13,-10 5i,-h -km,-2r aq,f -d4,-2y -38,g 19,-v -50,-b 45,-3 -2a,-x -fb,-p 6l,-1a -b9,3 bj,-10 -5j,-l 3f,-i -7u,-12 -1c,-1m -8t,g 12,-g -1k,-g 9v,-n v,-n -u,-i -70,-14 -4t,1j u,-p -5j,k -6,-v -2e,-6 -92,b -9,10 -5,-z -2v,7 7,y 2m,o 4v,c -3d,1n 94,-16 5z,1r -3q,-1b -3s,o 2z,16 -1x,6 d,t -29,-16 -5g,7 22,1n e2,l -7e,2 2b,5 -7w,27 -8,16 7q,-3 90,-1q -6z,1z h1,1j -56,8 54,1c -bh,-25 -bi,-e -3l,l 8r,16 -ca,-1d -42,s br,z -d0,-q -x,e 22,8 -1b,8 5s,k -b9,f ic,u -4d,o 4s,n f3,-1o -8a,1i 40,13 6a,-a -3x,n bj,-11 -34,1b cf,-t -26,j 1r,h 98,-6;-79z,5jd 3k,-17 5,-1d 3x,-1v -23,6 y,-k -2j,-11 6v,-l -2a,-h 24,-15 n,-1p 2p,2r 3g,-19 n,-1a -1i,-6 4,-y 2n,-25 28,u 2f,3b 2a,a -1s,30 81,-g 13,-18 2j,-b -1s,-q 1w,-m -3j,-l 3i,-2n -a,-v -3h,-1o -2g,-m -3p,1u -q,-e 3n,-1t -83,s 23,-14 -45,-26 -b0,1q c9,-2d -33,-2l -5d,-4 -k,-1e -9m,1f 4a,-1a -v,-d 3t,-8 z,-d 4,-5 2,-j -4,-9 -5,-5 -y,-5 -n,-a -a,-2 -1m,6 -x,-4 -3,-2 1,-3 7,-6 z,-7 2,-5 -7,-5 -q,5 -s,-4 -4,-8 -i,-9 0,-3 e,-7 a,-b -x,e -z,5 m,-7 9,-7 -h,-7 5,-6 -5,-3 -s,-3 -2,-2 9,-5 -5,-3 -p,1 9,-9 i,-8 -14,-h -k,-c -3,-4 5,-a -5,-3 -f,-1 4,-9 -2,-7 -18,-1i -6,-6 -b,0 -8,-4 b,-8 -e,-1b 0,-1w -3,-c -5,-6 -9,-2 i,-5 b,-f 9,0 g,-c d,-3 -4,-16 6,8 6,p 9,b y,3 1e,-1 a,-3 8,-o h,-r n,-18 l,-v 6,-f -5,-b -d,-h -j,-c y,c g,1 -6,-8 y,9 2j,i l,2 v,-4 28,-o 2o,-h 12,-k 11,-e k,-d w,-s 8,-4 1k,-b 3g,-v r,-h j,-8 1,-5 -g,-m g,e f,7 1i,-3 1p,5 1y,-a m,2 c,-7 t,-1 j,-8 8,-7 9,-j -k,-19 0,-c 2,-6 g,-e a,-m -5,-l 4,-o -1,-b -a,-a -3,-d 3,-7 o,-f 16,-12 3,-6 -4,-5 -m,-a s,2 8,-4 7,-6 17,-h r,-h b,-d 9,-e 6,-e -n,-d -i,-e 6,1 v,i b,2 r,-5 q,-b 1d,-15 -a,g -q,k -3,7 a,m e,g g,6 4,-1 4,-7 m,-9 e,-q 4,i d,c -p,n 0,5 9,6 6,c d,7 l,m 4,1 -8,5 -3,i -j,h -2,a 5,a -i,i -9,11 -b,p -1,6 7,a a,2 -9,4 -5,5 8,7 -1,2 -n,8 6,2 4,5 -g,5 -6,4 -c,d -c,l -b,7 3f,y 1y,s 1q,11 14,y b,b a,p 3,1h -5,t -8,k -o,12 -r,q -13,m -1a,g -y,i -b,2 -5,8 3,f 5,7 10,u n,a 8,8 -a,a b,8 0,a 2,2 e,0 j,-b 5,1 -e,a 2,4 e,8 -4,d 8,9 -q,4 -4,3 e,6 -n,s 8,8 a,3 -1,2 -l,2 -7,6 d,f 7,2 -s,-2 -d,3 -i,0 z,q a,d -1,n n,c -12,h -d,a -c,s 1,h 6,8 h,7 u,a n,4 1d,-5 2y,-k f,-7 -e,-6 2,-1 19,d w,-5 13,-f 2,2 -8,5 5,3 2l,q 15,-f 16,-j j,0 6,-a -e,-j q,8 s,-9 j,-f -4,-4 -h,-4 4,-1 j,2 f,8 n,-7 3,-3 -1,-2 -d,-4 -a,-9 k,-3 -8,-4 -1,-3 w,-i p,-1 19,-9 i,-2 q,3 c,-5 2,-a 5,-4 a,-2 s,6 9,d c,-1 9,-c 1,-7 -o,-g -b,-k 1,-g b,-b 1,-7 -5,-7 -d,-5 -g,-1 -1y,1 4,-5 29,-4 8,-2 a,-a 5,-e -b,-j -2,-a 3,-5 s,0 5,-4 -a,-c -1,-3 5,-6 -c,-m -c,-5 -d,e -9,-a -t,-7 0,-3 11,-7 1g,j 1l,2 n,-8 9,-8 5,-e 8,-4 2,-8 0,-8 -d,-o -b,-8 -1c,-b -9,-7 q,8 s,3 9,4 c,d b,m 7,7 9,1 d,-f 0,-3 -h,-g 5,1 f,c b,d 6,-g 1,-p b,m 1j,m u,6 b,6 d,i c,6 c,-2 f,-b 5,-5 4,-i 8,e -a,g -2,9 j,3 1,1 -8,6 8,6 e,-1 -2,5 i,-1 1,3 d,0 2,2 -q,7 -6,8 9,0 a,e a,-4 -8,e 1,2 d,1 r,-a 4,1 -d,7 -o,8 -8,b 6,d e,4 o,-7 2,2 -d,6 -1,8 o,y b,8 b,1 l,-7 6,-4 2,-6 -b,-8 -o,-8 4,-1 h,4 s,2 a,-9 1,-c -6,-b h,8 8,-7 5,-b i,-d -m,-a 2,-3 h,-3 2,-3 -2,-4 e,6 a,-1 c,-e -9,-7 -e,-4 -w,-3 3,-2 f,0 13,5 f,-1 3,-1 -9,-3 a,-a -7,-6 n,1 c,-c 6,-9 -n,-c -t,-a -f,-c 7,0 q,e 6,-1 3,-2 -1,-3 t,7 n,2 1,-3 -7,-f -e,-c -p,-7 -k,-c 4,-1 14,d x,2 j,-i i,-1 g,-5 6,-5 -9,-9 6,-a -4,-6 -11,-d -f,1 9,-4 v,0 h,-3 7,-5 -d,-c c,-5 n,-2 u,-h -6,-g 2,-h -g,-2 -1h,4 -v,7 -1,2 8,4 -k,-3 b,-7 r,-6 d,-8 e,-1 b,-5 -g,-2 -b,-6 7,-3 16,-3 9,-3 -s,-7 0,-6 z,-1 6,-h -f,-3 0,-2 q,-4 a,-9 9,-1 h,a 9,-2 0,-5 f,-8 3,-8 8,7 e,-1 -7,-e m,-h -h,-b -9,-h -h,-e 15,i s,2 h,5 7,-4 0,-7 p,-2 -u,-o -a,-d 9,8 w,h h,e q,-5 b,-k b,-b 12,-7 i,4 2,6 o,1 3,-b a,-5 k,-7 f,-1 8,-5 -g,-f -e,-5 -19,-4 -7,-6 -l,-6 -k,-i -t,-2 -c,-7 -1a,-d -w,0 -o,-a -8,-d -q,5 3,-4 r,-c -j,-a -2,-3 6,-2 -a,-5 2,-2 i,4 w,j l,4 u,a 14,o r,a 1k,b f,0 -c,4 -q,-2 -3,6 g,6 25,-7 m,-o 7,-d -b,-7 -s,-b a,-3 9,-b w,k h,7 12,2 b,-e o,-3 f,-c a,-d 0,-5 6,-8 -1,-8 -8,-d 6,-c -4,-e 7,-a -1d,-7 -3,-3 r,0 v,-7 3,-4 -1,-4 -6,-3 -n,3 1,-2 v,-d 2,-5 -2,-5 -x,-l -2o,-1b -b,-2 -l,4 -g,-1 -v,-4 -p,-b -1d,-3 -8,-3 -5,-9 -1g,-13 -m,-a -n,-j -l,-7 -6,-a -k,-7 -1h,-3 -k,3 -f,-4 -x,-1 -17,-a -k,d -27,7 -17,-1 -a,-5 -z,2 -r,6 -v,-5 -y,4 -10,-3 -14,4 -1d,-6 -j,3 -i,-9 -s,2 -8,-1 -p,-e -k,-8 -u,-13 -2,-f -b,-a -1x,-9 -m,-6 6,-5 -w,-9 -9,-5 -4,-7 -q,-b -u,-q -e,-i -i,-e -c,-5 -i,1 -1h,g -1s,9 i,-9 y,-2 1s,-i 9,-7 -e,-r -8,-9 -v,-o -f,-8 -q,-s -15,-m -f,-c -1d,-d -c,2 -f,-8 -h,-5 -6,-7 -16,-k -u,-8 -4,-9 -c,-5 -e,-h -j,-g -o,-3 -j,-f -e,-6 -r,3 v,-a 2,-8 -c,-3 -q,-b -z,-l e,4 u,f m,5 t,g k,2 4,4 6,h l,n 9,f h,9 q,8 n,h q,9 5,7 8,4 l,8 n,2 15,b b,6 g,3 1b,i d,9 h,h f,9 5,9 18,z b,f g,8 1d,w r,9 v,h 1w,n 2o,r 16,8 1u,6 1x,-8 q,-8 v,-j 4,-5 1,-6 -u,3 r,-f -2,-e -9,-d -s,-6 -j,-g -18,-i -m,1 -19,g -f,-9 -11,2 -p,-a 7,-1 k,6 7,-1 f,-7 10,-8 9,-5 9,-g 6,-3 d,2 p,c n,4 -5,-6 i,1 h,-7 -f,-g -6,-k -15,-r d,-5 f,4 l,-3 -8,-h 9,-j 9,-3 4,-g 5,-9 -1,-6 9,-5 2,-7 x,-2 t,-5 9,-6 -n,-9 j,-6 h,-a j,1 f,-6 7,-6 i,3 15,-4 -5,-9 h,1 a,-4 1h,p 3,-2 4,-e b,-5 b,-2 h,5 e,-c 7,-9 0,-4 -i,-7 z,-2 8,-6 -7,-6 -7,3 -c,-2 -3e,-14 -1g,-d -d,0 -e,-7 -g,0 -e,4 5,-e -6,-6 -l,3 -i,e -a,-g -7,a -c,-4 -5,-b 6,-b -5,-4 -5,1 -9,-b -b,-5 -s,-r -n,-e -e,0 -a,-6 -2,-c -8,1 -5,-4 -9,3 -9,-2 -8,3 -f,n -9,3 -6,-8 -9,7 -6,x 9,n n,k -7,1 -l,-e 6,6 h,c u,6 c,8 -n,-6 7,6 24,10 19,e 4,5 -4,3 c,-3 -3,-7 0,-a d,-3 9,-9 -4,d 9,7 y,9 t,1 9,4 -o,3 -u,-1 -i,3 -p,-2 -q,2 -f,-9 -c,4 -4,1 8,b r,f o,l -g,-3 -f,e 4,-e -j,-h -c,-1 -1s,-t -z,-c -6,0 -g,a 8,a -f,-9 7,-7 -x,-g -7,4 -k,-6 -g,-1 -5,8 -g,-1 -4,3 4,-i -3,-5 0,-6 a,-1 2,-4 -k,-g -i,3 -j,-5 -4,-7 -o,0 -7,-d -5,1 -2,-4 -8,-3 -6,a -3,1 -9,2 -d,-7 -8,6 -7,-d -1,-c -8,5 -k,3 a,a -8,1 3,c -9,-8 -b,-6 0,-8 -a,-i -1,-7 -g,-b -c,1 -h,-a -4,8 -3,-9 -3,-1 -3,b -5,-4 -3,-a -7,6 -1,-e -6,5 -b,-3 2,7 -a,-3 -c,-6 -9,-a 7,-4 -w,-s -c,-l -9,-7 -a,-o 9,-g c,0 1,-5 -m,-7 -l,-m u,-a c,-j -4,-5 b,-5 3,-e 9,-4 d,-3 u,a 0,4 -b,g -6,3 -3,-3 -3,4 -1,2 4,1 9,-2 d,-c 4,-f -1,-d -19,-5 -q,-a -1,i -3,1 -r,-h -b,-1 -9,-5 -3,f 5,b -c,-7 -6,8 -6,3 2,-9 -6,-7 -1,-i -8,-7 -p,-5 -g,1 -y,-5 -a,2 -b,-3 -18,0 -a,-6 -1k,-k -15,-r c,v -1,b -9,8 5,-b -1,-n -a,-f -g,-b -7,-c 2,-7 j,-3 5,2 3,-5 1,-7 -c,-1i 1,k -3,-1 -8,-p -8,-c -7,-7 -8,1 2,-6 -4,-a -5,-5 -a,-2 -m,-w -c,-6 -3,1 5,k -f,6 -8,0 -m,d -h,f 0,b a,j 7,4 k,4 8,b -a,-9 -f,-3 -f,-8 -c,-e 2,-g g,-k 2,-j 8,-c d,-f 9,-4 1,-6 -5,-9 -6,-4 c,-1 3,-f -3,-6 0,4 -5,0 -4,-f -6,-2 -d,-i -p,-17 1,-7 -b,-4 -b,-9 -c,-s -7,b 3,e 8,m h,k 6,d -j,2 5,c -d,8 6,9 1,a -b,-7 -1,4 -7,-5 -g,8 -5,8 -3,5 3,b q,0 -2,2 -4,0 -f,e -7,1 -6,-6 4,b d,3 -2,6 -5,3 -9,-3 2,a c,-2 5,9 1,4 -9,-6 -2,d 9,d 8,5 j,1 -c,3 d,a -a,0 1,7 -a,-2 -4,-d -b,-5 -4,6 -3,-c -5,8 -3,-8 -5,-2 -1,-7 -f,4 8,-b 6,-3 1,-6 -5,-4 -9,4 6,-d -4,-k 4,-l b,-g -5,-1 -d,8 -b,h 1,-7 3,-9 n,-i 8,-d -1,-5 -c,8 -v,9 -a,d -2,-a -a,a -1,5 -7,0 -8,-4 -8,1 1,d h,h 3,7 -1,b -2,-b -l,-i -5,-k 8,-6 c,3 6,-1 e,-g 10,-b 8,-8 l,-c -4,-h -4,-4 -f,0 -y,s -b,e -h,6 j,-d 11,-10 p,-a -7,-4 a,-4 1,-d -e,3 1,-9 -6,-3 -9,4 -m,k 2,-6 d,-d s,-h 5,-a -c,-6 -k,f -3,8 -7,0 -v,a -o,1 5,-3 k,-3 8,-4 p,-6 4,-c c,-9 2,-6 9,-1 g,6 o,-4 o,-1w n,-15 -s,19 -8,u -6,9 -4,-j c,-k 5,-g -6,7 -r,a 0,-d -c,4 4,-7 -f,1 -a,-a -8,-1 -c,5 -5,g 0,-r 11,-1 f,4 e,-2 -1,-s 8,3 2,i d,6 4,-1 5,-b 2,-7 -4,-c -w,-r -7,-3 -w,5 -4,b -5,2 -3,0 -3,-8 -a,-2 -u,a 7,-7 11,-d 9,-6 -a,-c -2,-8 -f,-8 -8,2 -l,e a,-d 7,-5 g,-3 s,5 a,-5 -8,-a -8,-6 -j,-3 -2,-4 -14,0 -g,-b -7,2 -5,b 0,-e 3,-6 -11,-p -b,-d -7,-l 1,d -3,a -2,-i -4,-8 -14,1 -h,-5 -q,-f -u,-v -6,-h -4,7 1,9 -5,-8 5,-e -4,-4 -f,-a -h,-4 -3,-9 -i,-c -d,2 4,-8 -5,-6 -8,-5 -l,-4 -d,-8 -l,3 -7,-2 b,-3 6,-6 -1,-7 -a,-6 -3,0 -4,b -6,-6 -9,b 0,-9 b,-e -7,-8 -9,-3 -7,-h -j,-6 4,-9 -d,-9 3,-9 -7,-3 -2,-4 8,-1 -b,-g -9,-2 9,-9 -8,-9 -7,3 -8,-14 6,-g l,-2d z,-22 12,-1k -5,-6 -2,-g 2,-9 b,-s -4,3 -b,p 0,y -2,0 -6,-i -4,c 4,c -8,5 0,a -7,3 9,-12 1g,-39 b,-d 7,-r 1,-o -9,-22 -3,5 -e,-q -7,-t -b,-a -8,0 -i,-7 -c,2 -f,-5 -a,1 -6,9 3,8 4,1 d,-a 3,4 -4,5 -d,6 -c,l -b,f -3,a -k,6 -f,9 -9,h -6,s -9,6 d,k -9,-6 -5,-8 -7,0 -4,f 1,j 6,7 -h,-2 0,-a -b,3 -f,j -i,y -a,a 8,2 l,p 2,9 -4,4 -7,-2 -6,8 -6,2 -4,-2 8,-9 -1,-9 -5,-6 -6,1 -2,-2 -a,e i,1s 1,14 -c,g -1g,14 -15,1c -y,h -r,-4 -7,-8 2,-5 -2,-2 -h,-1 -p,-d -9,1 -e,-6 -t,-4 -6,1 -3,8 0,7 7,-a 2,2 1,4 -5,8 -w,o 5,0 2,3 -5,4 6,a -e,-5 -1,-7 -4,0 -13,g -r,7 l,3 b,-3 -4,6 -9,3 -j,1 -n,-a -1g,-6 8,6 d,3 3,7 -4,7 -7,-7 -5,4 -5,0 -1,-9 -a,-b -k,-5 -2,2 6,5 -1,3 -7,-2 -a,-b -12,-3 l,6 -7,c -7,4 1,b -9,d -c,-w -1k,-2 -l,7 -x,-9 -9,2 -c,-d -f,-5 -11,a -9,8 -i,3 -a,-a -8,-e d,-8 a,-3 i,3 b,7 8,-1 7,5 7,-3 1,-2 -g,-b 8,-8 b,-3 4,2 3,8 6,6 a,-1 5,-n -i,-5 -6,-5 3,-2 -c,-3 -4,-5 4,-8 h,-c x,-8 6,-9 a,-5 0,-6 -9,-4 -5,-8 -8,6 -e,-a 3,9 -9,c -8,6 -a,5 -h,3 -3,9 -6,4 -s,8 2,-6 9,-5 0,-9 -5,-g -b,-8 -9,g -8,4 -l,-3 -9,-c -7,-2 -1i,g 1,3 4,1 9,-1 -9,e -1,a -8,-5 -i,5 -g,j -f,0 -7,9 -d,-4 -b,-a 7,-8 -2,-3 -i,-3 -15,4 -1e,i -1h,-1 -d,-5 -5,9 7,4 4,a -7,3 -a,-h 5,-c -l,-2 -1b,-j -j,-a 1,4 m,d -7,2 -i,-2 5,b -1,9 -9,0 -6,-7 -d,2 3,-h a,-g -p,-k -1,-9 -c,-c -1m,-w -12,-f m,e -10,3 0,-3 -8,-4 -d,d -6,-1 b,-m b,-3 -e,-9 -c,-3 -9,8 -4,-k -3,-2 -5,-4 -4,6 -9,-6 -e,-2 2,-8 b,3 -4,-a -a,-b -8,-3 -d,2 -5,-3 e,-h -9,-p -6,-9 -8,-2 -p,f 8,-h l,-5 0,-c -8,-f 9,-s 3,-k n,-16 6,-1 1,-3 -2,-s -z,-22 -g,-1q -7,-1r -2,-19 1,-11 -b,-w a,-1f i,-u r,-p -a,-t -2,j 5,b -8,4 -d,f -g,r b,-17 4,-6 8,-6 2,-8 u,-1o 2,-8 20,-2d h,-1h h,-e 5,-9 8,-6 8,-f d,-9 -f,4 1,-3 a,-7 j,-6 5,0 -e,8 2,1 e,-6 12,-2 h,-d l,-5 15,-z 4i,z 6,9 r,6 1a,5 a,-8 0,-4 -6,-4 3,-3 1b,1 h,8 -1,a -9,9 3,9 -b,-7 -2,0 3,6 1c,q m,k 5,12 k,m 0,1p 3,f b,u h,b 10,g 2m,d d,4 h,9 b,3 m,0 c,5 2g,-h 6,3 2,3 -2,4 -b,-2 -9,2 q,7 9,-3 d,-d 9,-4 0,-j 5,-8 -9,-r -k,-p -g,-c -k,-s -5,-d 3,-o -2,-4 -5,1 -8,-5 -a,-e 0,-5 5,-4 l,3 -1,-8 -4,-6 -i,-9 0,-9 4,-1 7,7 4,0 1,-3 -9,-o -6,-p -8,-e -c,-13 -l,p 5,l -2,b -4,-1 -d,-b 0,-8 -7,-c -4,-59 -1m,-22 aw,a 51,-2s -1z,-a9 4z,-6l 2u,-c 5f,21 3k,-1b 2w,-36 -d,1s 3k,2g j,38 1p,1e 18,-y q,1j 2b,-2 4r,35 1a,-12 -2a,-1c 10,-2j -1f,-2c 1d,-25 1l,1u -16,3h 4m,1f -1c,16 t,t 11,-1y 3f,-w q,-1v 59,e 34,-1k 3w,17 -1l,e 6q,a -2v,-l h,-1b 5f,-1y -1a,-24 -11,0 w,-j 35,l 3s,-2g x,-15 -j,-2m p,1a 18,-6 23,-1p 5,-1t l,1a 2z,-t 7,q 43,-5 k,-1j v,16 2n,-z 2i,-30 h,t i,-1m 17,3 1e,-5g 24,-1b 6,-1e -3u,-3g -1y,-3l -1w,-i 1z,-4 2x,1t 1e,-2z 30,s -w,-2l 17,22 2e,18 n,22 2d,9 7a,-32 -b,-1f 12,-b -y,-2b 1d,21 4,-y 29,17 5a,-1i 47,6 7r,-5p 4j,-m v,-18 17,-4s -g,-34 -93,-cb -1p,5 -v,-dn -1d,-1j -d,-3o -3a,-4n -4,-24 -2w,-2n -34,m -44,-x -9w,-6k -1h,5 x,-n -z,-1v -5,-6f -90,-9u 42,4o -20,14 2,-1z -1x,-1r -1w,-4w -48,-49 -5m,-o -4k,17 -1p,24 o,3h -w,-53 3r,-2y -l,-1i 1u,-1d -1,-1l -41,-44 -85,-1j -3f,j t,-1l -y,-48 -3f,-r -41,z 8,-3l 16,-w 2m,e -6,-1h -3k,e 1t,-u -2l,-1o -13,-40 -3m,-p -1u,-27 2a,-2o 2l,-f 8,-15 -19,-q 15,-b -4m,-2t -18,-2v -2z,-2 1k,-g -2m,-2f u,-1g -14,-3 2u,-26 -28,f -40,-1e -v,-2z -1y,-2 -20,19 1q,-d 1r,1r -3v,-1p -19,h r,1h 3e,f -3c,7 -1r,-1g -u,m 1l,v -2c,-g -13,1l 47,h b,-18 j,1r -1s,w 1h,-10 -2k,-o -1v,10 p,15 -37,1n 19,w 27,-1m n,t -10,-i -1t,1s 1v,k -x,13 1a,-1 -b,1n -17,-12 3,28 x,c -1b,2 -a,1a 3b,-f -x,1d -1f,-v -17,r 1h,b -z,g w,p -f,13 -3w,9 26,1i -e,s 2j,b k,11 -6,-1u -11,-g 1u,15 -c,-24 c,31 28,3 -1c,z 21,1f -1n,16 1e,5b 10,-d -15,1c 1e,15 -3c,-u -18,1w 21,5a -17,58 18,h 2s,5r 25,6s -q,5n 3i,ey -e,5k 1e,4w -6,4o -l,3x -30,2v -ch,7m -19,25 f,1d -3w,5s -35,7f -3f,55 -3b,2b u,v -14,3n 4b,4u -b,1f -19,-1s -1s,18 3,3b 1q,1a j,3x 3b,16 v,37 26,10 21,3b -18,u f,6k -2x,45 s,x 12,-q -y,11 -3q,1f -2u,-28 19,-1z -2b,-s -m,1w -l,-r -1a,1f -37,-7 -15,1o -w,-j -d,1v -48,33 i,-1u -1j,u -b,3b -5d,51 x,5 -f,14 -2u,-h -7z,29 -8b,6d 11,-q -2i,14 -4h,-25 -j9,7g -5o,4l -j,14 15,k -p,n u,1w -1m,36 -6a,6s -2q,15 f,p -17,-a 3,2i -6o,5e -2y,47 -v,3c -1z,12 -39,y u,-4u 8i,-9l 2j,-6l 3g,-2e -1m,-1n -10,20 -4r,3f -v,3t -79,49 2k,-6 2,23 -4i,3p -50,9u -2w,20 -5y,1k 2,1e -57,6u 5,q 12,-w -o,1h 27,5 -44,-7 -1y,2k -1u,42 t,31 -1b,3r 1j,9h 25,-7 -2d,d n,1w -u,-1 -1l,3z 5d,-o -10,-26 1p,1k -5,-1r -19,-f 14,0 13,2f -u,23 -1u,13 w,p -2z,d 11,f -u,1d -q,-12 -1k,h -10,1a k,19 -k,-10 -2v,-1 -10,9 1i,b -1o,-2 -1,12 -3b,9 t,1a 21,9 -38,-3 15,1x 21,-u -1c,14 i,12 -31,-2x -q,11 v,23 -34,1q 3g,-p -22,r e,v -2v,-1p -25,1b 1z,1f -29,j 2f,2w -1d,-14 3,2b -1g,-36 -1f,15 u,g -s,25 -31,-1g 1l,1s -5c,2o -i,1b 1h,-7 -15,q x,5 -2b,j f,19 -26,-e -1y,2w r,-39 -29,f -p,1t -8,-s -25,p 2m,-1l -1j,-l -8s,3l q,16 m,-y u,n -18,h -2r,-u -2r,15 -7m,-a -23,w l,x -3d,-j -1v,p s,12 -4g,-m e,x -29,-13 u,-f -12,-j 1w,-1 -1b,-1d -2p,c -6i,-2k 1y,1m -29,1 1d,2m 6c,g -2p,t 16,w -9f,-3b 10,-u -48,-2d 22,-13 -dt,-6g -7,-10 -7i,-1x -y,n -52,-26 4k,2z 3x,-b -1,1f 7w,3c -f,1i 16,e -x,n 1z,1z -3u,-1f -v,n 16,d -21,-1 -e,-1l -3x,1t -4y,-15 1e,1b -y,4 f,18 -1n,1x 1b,14 -21,-15 b,-s -3q,-i -41,21 1k,z 2z,-u v,h -1d,9 w,5 -48,3 o,i -1y,-1 -1o,1j 3x,2d z,20 34,-h 6k,1p -6,1n -1e,i 1o,11 -52,-16 -9j,k -27,1m 25,d -5d,11 a3,2l 2a,-2 -13,-z x,-e 7e,b -3o,24 25,-1d 3s,-4 -4j,s e,w -51,8 -1n,1f -7f,23 1m,1h 6i,f 5j,3l 4w,q q,-v 1b,o -1x,c 14,f 4x,7 40,1j 2h,-t -13,-s 28,q 7z,-p -h,-k 1h,-k o8,-x m4,-40 -1t,17 46,1l 1h,-h -u,-q cw,2e -8r,-2d -21,-16 s,-9 3r,1w 2a,-m 2d,1f 3j,3 39,1f -v,v 6v,-3e 2o,28 18,-1a -m,-x 6b,1a jo,-2p 2v,-19 -39,-r -u,-n u,-8 e2,h 5s,-21 -1f,-h 3g,-1x -1d,1k 1n,-8 -28,2m 65,25 -6z,-18 -1a,f 15,v 5z,v 4n,-2e 61,-w 9g,-1 1f,8 -m,q 3a,-19 o,o -2q,6 -1a,18 2a,h 3w,-m -t,-r 23,l -14,-22 2n,-1e -2s,3 1r,-16 -p,w 26,w -13,1c j,s 5l,1o -14,12 -23,-k z,1f 2a,6 -7a,1a -1d,1e 1t,10 -1b,-1 -h,19 2p,l -v,n 1v,x 2h,-d;-689,42j -s,1 -2r,p -4,4 e,c 1l,5 j,-1 11,-t 6,-9 -2,-8;-5oi,58a -2n,5 -g,m z,4 2k,-a -g,-l;-60c,4wb 9,-4 9,0 g,-e 1,-6 -d,-6 -s,-6 -w,d -s,i 3,3 s,4 z,-2;-6bs,4uw 4,-3 0,-a -7,-a -9,-8 -19,-p -19,-j -10,3 -w,-8 -3,a -h,e 0,8 g,9 10,x 9,2 x,-5 p,7 p,0 n,4 n,-2;-64y,4td 7,-3 i,-d 2,-6 -5,-g -13,-16 -a,-2 -k,b -p,c -2,n 4,a v,o 13,2;-82g,5ya -2r,l -1g,11 1c,2 2v,-1o;-7d9,603 63,-5 -p,-r -6s,1 -k,m 1y,9;-7mf,666 -9,-q -3a,i 3j,8;-6xj,5yn -3o,c v,r 2t,-13;-77u,5sf -3,-10 -2p,-3 -55,10 47,1r 3q,-1o;-8h2,62h 17,-v -5x,-6 -4j,d 99,o;-94p,5ty -2y,4 2t,y 2g,c -2b,-1e;-84h,5mk -4m,1n 40,q 2o,-n -22,-1q;-7ps,5pf 7v,-d -1a,-w 10,-b -37,-19 5h,-13 -z,-n j,-1d -4r,2 c,-15 -2u,-5 -9p,3v 1f,u 2l,-10 36,j -15,t 20,1 -4q,s 2s,-4 -18,y 2o,g;-6jw,51a 16,k 6t,-2a 11,-17 -l,-j 4j,-m -1x,-w -a,-2 -d,2 -6o,1m -2x,-23 -x,-b -s,-6 -f,-2 -b,2 -7,d -k,17 -3y,-3 2m,1b 18,4p 1l,-3 w,-1i;-5u7,59s 1n,-f -c,-1z -4m,-m -19,19 i,q 42,11;-64y,5ol 6h,-f 34,-1q -9h,-c -3s,2j 3o,-2;-7je,5wf h,-10 -10,-z 1j,-y -1i,0 m,-r -x,-a -68,-4 -1c,14 48,t -9g,-j 1t,11 2p,-8 -39,1c z,h 5c,-1h -o,k 1l,3 -3l,11 8p,-5;-7zb,64c 2d,-18 2g,k 5t,-1e -o,-e 1x,-1m -5y,y -9y,k 47,y -49,7 f,m -2a,3 d,o 5l,2;-739,69d 8f,-2o 3b,k -p,-r 2m,-l -w,-v 6a,-u -76,-1o -16,w -l,-x r,-d -24,4 -8,-13 -3e,16 1j,-18 -34,-2 -9w,2a 7z,14 -ak,-8 -1k,o 3i,l -42,-7 -2j,1b 6z,6 -5x,c 2c,5 -1o,i m,h 5k,-g -4e,s 66,q -2h,o 6d,-l;-79x,5xn 2y,-e -u,-w 66,n 5m,-12 -5w,-8 6x,-25 89,-5 5m,16 a1,-j 29,-11 -2f,-n 2q,-b -2n,-2 9,-w -7s,5 -1a,r -1,-v -2i,-8 -js,f -2c,1o l,1n -2j,1e -62,-9 -4h,1c 2v,x 4c,-g;-7f9,625 3l,-e -15,-h o,-n -5a,-i -1v,s 20,6 -33,i -s,18 5w,-o;-8iu,60y 2c,-3 -3g,-o 1u,-u -5i,-j -2r,j -5,11 7o,k;-8wz,5yw -26,-m 1g,-k -18,-4 h,-p -3x,-12 -1h,i o,x -16,-2 -27,-1p -1n,i 4,-z -8b,-3 -11,i 1c,q 99,2j 9u,6;-8ct,5va 3u,-12 12,11 2k,-c -p,-22 -32,-p -57,d -bn,-1v -3l,v 8y,1j -7a,-j o,z -1i,1 -43,-x -5w,h 6u,15 -5m,-3 61,p -4m,3 57,o -28,r i1,-2l -26,16 18,i -2g,t 44,16 1i,-24;-76t,5q0 7t,-t -4w,-34 -5t,1 1w,-q -1f,-1b -37,0 -19,4k 6v,1d;-7io,5dg 5z,-2b -3n,-z -6f,1b -1t,c 48,15 -k,w 28,-e;-8u4,5ln 4x,14 44,-s -14,-15 42,10 -19,z 1t,-3 3h,-17 2n,-2k 1f,r -2m,3h 4w,5 2z,-15 2v,-3d -d,-1g 9n,-2n 6,-17 -3i,g -3b,-h 14,-o 3g,-p -32,-10 -65,a -4c,1g -7t,-24 -a6,-j -1k,1y -7u,o -1w,1q fg,q -5x,12 -an,-6 -1w,14 89,1a -7c,-a -t,8 1d,j -3h,a 26,1e -g,r 50,1h 6b,r p,-11 -1b,-11;-98m,5pv 67,c 5q,-27 -9r,-24 -3e,-1b -18,-1y -6v,-16 -2k,1n -53,u 5o,4z -2i,1m 8w,j 4w,-17;-4bz,3lw -9,1 6,4 4,-1 -1,-4;-64i,40b -e,0 -d,6 v,9 7,-1 -b,-e;-62z,4by -8,-1 0,4 f,p 9,2 1,-c -5,-b -c,-7;-63a,4cb -e,-k -9,-j -6,0 -4,4 d,m 0,4 -4,3 -r,-v -g,-2 -f,-7 r,v -8,0 -x,-p -9,2 -1,4 15,v b,g 1,c 1,2 2,-3 -4,-k -8,-c a,2 c,h 7,m f,-8 4,-7 c,-3 2,-8 3,-2 -3,-5;-65v,4dp -2,-1 -5,2 0,5 4,4 7,-3 -4,-7;-65g,4fs -5,-1 -4,-7 -3,4 2,6 5,6 4,0 1,-8;-666,4c5 -b,0 3,8 p,9 d,2 a,7 -5,-8 -6,-6 -t,-c;-671,4lm -4,1 3,4 9,5 4,-1 -1,-3 -b,-6;-662,442 0,-2 -7,0 -6,4 2,4 8,-1 3,-5;-66e,4m1 -b,-1 d,b e,-2 -g,-8;-64w,4de -6,-2 3,9 -3,5 3,2 7,-9 -4,-5;-7kz,5p7 -1y,c 3j,c -1l,-o;-5pk,4ty -p,0 -p,5 -d,4 6,2 1j,-7 2,-4;-625,4op -e,-1 6,5 l,4 g,1 -4,-4 -p,-5;-5x0,4w3 -o,2 -18,i 1w,-k;-502,4ts v,-1 9,-6 -6,-7 -7,-3 -t,2 -c,5 c,3 -1,5 3,2;-59j,4nc -e,1 3,b k,k 5,3 b,-2 g,-c -2,-6 -h,-9 -m,-6;-5fe,4tr -k,0 -n,5 -7,5 -1,6 -e,8 -f,3 -8,5 9,1 1a,-7 n,-8 h,-f -7,-3;-503,4qh -5,-1 -7,5 -18,f -4,9 u,4 y,-3 c,-7 -3,-c -d,-a;-64n,5dv -3r,-b 3r,b;-50n,4rw 7,-1 b,-9 -5,-5 -r,7 -6,6 0,4 6,4 a,-1 4,-5;-76g,4rs -4,0 -c,8 c,1 9,-4 -5,-5;-7vz,5v6 -4w,-9 -10,p 3h,d 2f,-t;-80y,5wq 2r,-f -3g,-a -w,s 1l,-3;-7uh,5zu -26,h 2b,2 1s,-f -1x,-4;-818,5sg -25,b 29,r 18,-q -1c,-c;-4a2,3z6 -c,-f -19,-6 -1,-7 4,-6 g,1 4,-4 0,-e -7,-c -n,-f -4,-b -v,-r -3,-b -m,-l -5,-9 0,-9 -a,-c 4,-5 -1,-a w,q d,6 c,g 7,3 6,-6 -4,-c n,8 g,-6 r,2 -8,-9 -1a,-j -a,-8 g,6 b,-1 -2,-9 -k,-d r,6 e,-7 u,5 3,-c 7,4 0,a 5,0 3,-a -6,-e -8,-a -1,-9 a,4 1,8 6,4 g,6 0,-4 4,1 q,c m,e 3,0 2,-k d,9 10,2 y,-c 5,-6 0,-c -j,-a -8,-c -w,-d v,2 -b,-7 -1,-3 r,-3 -1,-2 -8,-d -w,-e v,6 6,5 9,1 a,-3 e,8 j,2 i,8 2,-9 -2,-5 -9,-c -k,-4 -7,-7 -l,-8 5,-4 2,-6 -3,-2 -u,-7 n,0 -6,-a -g,-d a,-e g,1 w,y 10,f 4,-2 1,-4 -d,-b -f,-p -2,-8 0,-e 5,-6 p,h 9,f 7,-2 6,-k -2,-8 -o,-11 2,-5 0,-8 -7,-f -f,-g -a,0 -b,6 -l,-9 -6,1 -3,4 4,s -3,5 3,c -2,2 -15,-v -6,-2 -6,2 -5,4 3,9 u,1b -5,7 -9,p -k,a -u,-1a -7,-3 9,i -i,-e -l,-3 -n,-l -5,-c -i,-e -l,0 -q,-4 -g,6 0,4 3,5 8,5 z,9 d,a h,j w,c 9,9 -h,-4 -d,4 -t,0 -7,-g -e,-4 -s,7 -r,-3 q,9 1,n -g,-6 -a,3 -a,-c -4,-1 -1f,-9 -1y,6 -j,0 -r,4 -14,1 -1,5 -r,-a -1f,-6 -a,3 -a,e -4,f 9,b v,g 10,p r,b -13,2 -19,-2 0,4 x,j -7,-a 7,-4 d,-1 l,14 9,8 m,-2 e,-7 6,0 -b,9 5,a 7,5 -l,3 -3,4 1,9 a,b 9,4 h,-7 6,2 -b,b -3,a 1e,29 a,a f,1 -8,3 -4,5 p,g 5,8 -4,7 m,c 7,f 7,5 1t,o d,-1 3,-5 i,-4 3,4 -4,5 3,2 f,2 7,-4 -1,-2;-4aa,3ww -9,0 3,6 d,2 -7,-8;-47j,3tr -o,-9 -7,8 0,2 7,-1 6,-3 h,7 2,-1 -1,-3;-49s,405 -6,1 7,8 8,2 -2,-7 -7,-4;-469,3u6 b,-8 -t,-7 -2,7 3,6 6,-3 6,6 5,-1;-4cb,3m4 -8,-5 -4,3 6,a -5,h 9,-2 1,-4 -3,-8 5,-9 -1,-2;-46n,3ns -a,-3 a,g a,8 -a,-l;-4pf,4bo 1,-3 -l,4 3,7 7,2 d,-4 1,-2 -4,-4;-4ri,4fv 8,-3 2,-a -g,0 -i,8 -3,6 g,2 b,-3;-5c4,4k0 -6,-7 -d,-1 3,7 -1,9 e,3 3,-b;-4yx,4np -3,-7 -u,8 -7,3 -2,9 i,1 o,-e;5ld,-ki -6,-5 -2,a -6,7 8,-4 2,-a 2,3 -2,f 4,-4 0,-c;1t4,5gq -3j,-q 3j,q;1hh,5en y,-a -29,-13 -1j,a 2u,13;17s,5ag -20,-s -26,-2 37,10 1c,1u -d,-20;-3gn,6c0 -6o,1m 6j,-i 5,-14;-1cx,65r -3v,b 3v,-b;-1e0,5th 1p,-11 -3k,-4 -j,w 2e,9;-2b7,6g4 bj,-u -hb,-s j7,i 9j,-1c -ms,-1r fk,-z 87,11 b,-1b -59,-2a 9p,2e 62,-o 8x,15 7t,-z -et,-2h 2a,-e -1j,-i -a6,-o 38,-2b -5y,-1g -1o,-2n 68,1 -2p,-r 5m,-j a,-y -bv,-m 6z,-1c 1n,-1a -1,-1m -7j,-6 3g,-5 d,-17 2f,y 1y,-17 -3s,-15 -3m,a 1,x -12,-r j,-v 4w,-e -e,-10 -54,-m -8t,1m 21,-y -6w,-7 21,-j -2u,-b 9j,r 5t,-1d -p,-28 -4y,12 -1k,1i -5n,-w 55,i g,-w -1b,-n 8s,-1p -1g,-10 21,a n,-2n -2e,-7 -6,14 -p,-16 -1s,1 -3f,25 -6t,15 3j,-19 -7e,-j x,-t -2s,-q 6t,2 -24,-1b 55,10 90,-w -bn,-3r -ci,-1q -3r,12 h,-19 -6v,-4c -3g,1 o,-u -5x,-1j -o,c 20,1n -2f,9 14,-d -25,-p w,-u -5h,-f 1g,-r -40,-q 2j,-1j -3w,-i 2o,-h 7,-14 -2c,-1v -27,f 1i,-o -r,-n -2v,-2 27,-f 4,-1z -1c,-e o,-a -1x,-32 -2i,5 26,-o -g,-14 -5q,r 1s,19 -3n,-4 i,1p -5z,-1e -m,9 3,5 18,e -12,0 -o,1 1,d -5,3 -6,5 -b,3 -w,3 -d,o -o,7 7,4 3,6 -c,6 -7,e y,f l,4 -t,3 -8,-1 -f,-9 -r,-1 -4,2 -1,d c,8 -14,9 -11,f 6,b 1,a -5,4 n,i s,f -u,-7 -p,-f -5,-1 -b,c -v,f -12,z -10,1l 3l,k -41,-1 2v,1c 1v,-n -b,p -2c,1e o,-14 -3c,-1m -1q,33 41,19 -42,-w -1t,d -j,1a 60,2b -6f,-22 c,1f 2v,n -45,q 3d,1p 5q,-m -4u,v -3v,-t 1n,1u 4p,-9 p,u -61,-c 25,15 4m,-3 -u,6 g,13 27,4 -26,4 27,28 -5h,5 -6b,1s ap,-u -31,1p 23,-1 -5j,i 3f,1e -4m,-a t,n -1e,1j -s,-4 19,-1b -1c,-13 -4j,9 23,2b -22,-k t,h -v,a 2e,16 -2l,e 12,w -29,n q,k -13,11 -2s,-1 2p,15 -6f,2a w,g -r,i -d9,1u -dz,-q -38,v 3t,p -8h,16 d9,l 8,t -a7,-2 -1m,h 18,c -6v,p -9,v in,21 4z,2p -7e,-2 -10,e l,j 6w,1n 44,-b 4,w 4b,-8 o,1q 25,h al,-1k -7c,1t d3,y 2g,-j b,-1f 1g,m 2,19 9o,-14 -3w,1a 2i,9 er,-1x 14,1x -3f,s bn,0 -dc,v g5,r 65,-x l,g -29,l 2v,d ll,6;-5lu,1jo 4,-2 -2,-3 -q,4 -6,3 b,3 j,-5;-cph,-6hr 1p,k -ac,g -hw,2s 154,-23 gs,2n 13,e -4r,1f 24,o -8j,12 or,16 -6u,1j 6y,1d -mb,34 52,1c -9w,j -1t,t t,1q 9g,3 e5,-1v 4d,y -1y,i s,h 81,-12 -7,22 -av,12 3q,r 80,-v -2m,v 13,l a6,14 42,-q -z,k 49,y 8g,5 3l,1b 12e,-6 hk,q 1o,1n 33,-j -o,-s 16,-8 -26,-1h 6p,j -b,1g 1r,8 2n,-z -35,-1w mw,c 5s,-w 6w,n -5b,w z,z -35,3 -4b,2c av,4 -b6,x -1a,1a q,a xv,-1o 5y,1s 1m,-b -m,-18 7a,4 a2,-1v 2f,c d,1d 2c,-g -a,1b 4m,-1l 5d,5 -k,-12 mv,21 37,r 2c,23 -58,7e 4u,r -16,u 1z,3m -2f,2 6,17 2r,-i -1,1o 5k,21 -e,l 2b,m -p,p v,p 1y,-b 64,2z 9n,2c 1j,-14 -3y,-d -27,-1b q,-t -39,9 -5w,-2c w,-u -1h,-z 4n,-1 -15,-15 -4l,a 5,-1b -34,17 -x,-11 x,-m -2m,6 -d,-1e -1w,-7 -e,-23 29,0 -1q,-l 19,-7 -g,-l 67,i -2a,-r 4z,-3x -16,-o 2g,-d -1a,-15 2s,-y -2s,-16 2k,-g -3e,-k 4a,-5 -1,-10 -1k,-h 3p,-17 -5p,-c 3e,-1k -2x,-w 28,-9 -28,-h 2y,5 -n,-o -3f,4 13,-y -1g,-h -29,r -22,-x 1x,-e -2x,-e 2k,-g -j1,-3e -je,4 40,-25 80,-t -5e,-1d -it,x bj,-1n -18,-v -6q,-7 -9p,2c 1j,-16 -10,-l 7i,-2h cz,b j,-o -1h,-r -8m,-a 91,-a 3p,-24 c7,n np,-2t -9m,-9 44,-e -5a,-4 x,-11 dl,0 -5c,-p 48,-1a -l,-15 5b,-6 fe,3i lg,p l,-l -1b,-t 21,-4 5w,m 68,2p 7e,16 4c,-i lc,2g gk,m -hq,10 -1y,1c -9v,1 -5o,y 6,u 5u,2w ea,2y tk,2m -19,j 3n,2e 4x,-3 32,1b -4l,3 s,f -1e,x dq,2u 1d,1t -3q,11 48,-g 27,16 -n,j 4i,-21 2m,c -4,1z 52,d y,-f -1h,-1b e1,6 1h,-18 6t,1z k3,2a 74,-1n 3t,20 e1,-1d 2h,x 14,-1z 4m,8 1s,1m 3j,-1j 2w,14 22,-1c 4u,-d h0,2u 11,12 -z,23 2a,k 21,-3 -12,-14 26,1 25,-1n 6r,-5 32,-18 3o,3t h7,3a g,z 52,-20 2c,24 -23,j 5s,-f -m,23 9a,1m 99,-1p -2e,-g y,-n -1w,-y 10,-6 43,p 4i,-1b sn,-s 16,-1y -19,-s a,-1d -20,-e h,-1e -51,-14 5i,-g -7n,-7i 2a,-h 32,26 7y,2i 1d,2a 4b,2n 6f,0 a6,4t b5,1g 3a,1c l3,1p ka,-e 96,26 iv,-2w 41,2b 63,s 71,-2p -4g,-1v h4,1b -2y,-14 iq,2s 4n,-1w 40,-5 4g,2h 7y,d 2o,-14 2n,z na,-23 2h,-q -1s,-20 5k,o 33,-23 ap,1 z,-1a 4z,-4 2b,1i 4h,-1y bu,-1e 6p,-48 3,1z c9,-x 9t,-2p r,l 17,-19 -2b,-o 2,-1d -4i,m 3w,-z -28,-1b -76,q 3i,-19 -5i,-1c -2k,1b -3,-1r 1r,-1h -5l,i -2r,-2e -46,-9 5b,-1g -12,-u 12,-v -11,-1e 5h,-2k -18,-y 40,i 4r,-1l -ch,-t -2p,10 s,-1d -30,-2 -2h,-1i 11,-a -19,-h 1u,-f -5k,-y 5s,-a j,-s -1l,-6 1a,-c -p,-17 8p,-26 -6g,-11 9n,e aq,-20 -2m,-g 18,-d vz,-2j;5m6,v4 1,6 -1,-6;5mz,mz -3,-1 4,6 -1,-5;5ny,8z -4,2 2,4 4,-2 -2,-4;5o7,bl -4,0 3,6 3,1 -2,-7;-6ov,1n0 0,-4 -4,8 4,-4;47b,1vw -4,-2 -a,5 7,4 7,-7;-6b6,1w6 -3,2 4,2 3,0 0,-3 -4,-1",Pa=[{lat:11,lon:77,size:28,gap:.24,count:117,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAA/AEAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAAAAAAD+AQAAAAAAAAAAAAAAAMA/AAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAgH8AAAAAAAAAAAAAAAAA8A8AAAAAAAAAAAAAAMAD/AAAAAAAAAAAAAAAAPyADwAAAAAAAAAAAAAAgB/wAQAAAAAAAAAAAAAA+AMeAAAAAAAAAAAAAACA/4sDAAAAAAAAAAAAAADwfzAAAAAAAAAAAAAAAAD+DwMAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAPx/AAAAAAAAAAAAAAAAgP9/AAAAAAAAAAAAAAAA8P8PAAAAAAAAAAAAAAAA//8BAAAAAAAAAAAAAADg/z8AAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAMD/fwAAAAAAAAAAAAAAAPz/HwAAAAAAAAAAAAAAwP//AwAAAAAAAAAAAAAA+P//AAAAAAAAAAAAAACA//8fAAAAAAAAAAAAAADw//8DAAAAAAAAAAAAAAD+//8AAAAAAAAAAAAAAOD//x8AAAAAAAAAAAAAAPz//wMAAAAAAAAAAAAAgP//PwAAAAAAAAAAAAAA+P//BwAAAAAAAAAAAAAA////AAAAAAAAAAAAAADg//8fAAAAAAAAAAAAAAD+//8DAAAAAAAAAAAAAOD//38AAAAAAAAAAAAAAPz//w8AAAAAAAAAAAAAgP///wEAAAAAAAAAAAAA+P//fwAAAAAAAAAAAACA////fwAAAAAAAAAAAADw////DwAAAAAAAAAAAAD+////HwAAAAAAAAAAAOD/////BwAAAAAAAAAAAPz/////AAAAAAAAAAAAgP////8/AAAAAAAAAAAA8P////8PAAAAAAAAAAAA/v////8HAAAAAAAAAADg//////8BAAAAAAAAAAD8/////38AAAAAAAAAAID//////z8AAAAAAAAAAPD//////w8AAAAAAAAAAP7//////wEAAAAAAAAA4P//////fwAAAAAAAAAA+P//////HwAAAAAAAACA////////DwAAAAAAAADw////////BgAAAAAAAAD+////////AQAAAAAAAMD/////////AAAAAAAAAPD///////8/AAAAAACAAf7///////8HAAAAAAD44f////////8AAAAAAIB//P///////x8AAAAAAPif/////////wcAAAAAgP/7/////////7cAAAAA/H/+//////////cCAACA/8///////////98BAADA/////////////18AAADA/////////////wcAAMD7////////////fwEAAP7/////////////LwAA4P//////////////BAAA/v//////////////AADw//////////////8fAAD///////////////8DAPD//////////////38AAP7//////////////w8A8P///////////////wE="},{lat:41,lon:-75,size:30,gap:.25,count:120,bits:"AAAAAPwACAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAgP8AAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAAAAwH8AAAAAAAAAAAAAAAAAoH8AAAAAAAAAAAAAAAAA4D8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAADAAA8B8AAAAAAAAAAAAAAwAA+A8AAAAAAAAAAAAAAwAY/A8AAAAAAAAAAAAABQB8/gcAAAAAAAAAAAAAhgD+/wcAAAAAAAAAAAAA/+7//wcAAAAAAAAAAAAA/////wMAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////x8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA//////8BAAAAAAAAAAAA//////8DAAAAAAAAAAAA//////8HAAAAAAAAAAAA//////8PAAAAAAAAAAAA//////8fAAAAAAAAAAAA////////AQAAAAAAAAAA////////AQAAAAAAAAAA////////BwAAAAAAAAAA////////PwAAAAAAAAAA////////HwAAAAAAAAAA////////PwAAAAAAAAAA////////7wEAAAAAAAAA/////////wYAAAAAAAAA////////PwAAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA////////PwAAAAAAAAAA////////PwAAAAAAAAAA////////fwIAAAAAAAAA////////fwIAAAAAAAAA////////fwYAAAAAAAAA////////Xw4AAAAAAAAA////////9w8AAAAAAAAA////////Pw8AAAAAAAAA////////vwcAAAAAAAAA////////fzcAAAAAAAAA/////////34AAAAAAAAA//////////8AAAAAAAAA//////////8AAAAAAAAA//////////8BAAAAAAAA/////////38AAAAAAAAA//////////8eAAAAAAAA///////////DAAAAAAAA//////////8fAAAAAAAA////////////DwAAAAAA////////////fwEAAAAA////////////PwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////PwAAAAAA////////////fwAAAAAA/////////////wAADgAA/////////////w8APwAA/////////////w8AfwAA/////////////38BfgIA//////////////8P/B8A//////////////8P8P8A/////////3//////Af4P/////////3/+////7/8X////////////////vx/J/////////////////2HY///////////f////P3y4////////////////PwVw////////////////nwBg////////////3///HwFA////////////v///DwAB////////////f/7/HwAC//////////////3/GwAA//////////////n/QAAA//////////////L/PwAA/////////////4f/fwAA/////////////w/+fwAA/////////////z/wfwAA//////////////8ABPAB//////////////8HAHwA//////////////8PAA8A//////////////8fAAAA////////////////AAj////////////////////////////////////////////////////////////////////8/////////////////3/M/////////////////z/g/////////////////w/k/////////////////wGA/////////////////wPA/////////////////yHg////////////////fx7g/////////////////wDg/////////////////wDw/////////////////wDw/////////////////wDw////////////////fwD4////////////////fwD8/////////////////wD4////////////////fwDA////////////////BwAA/v////////9///8DAAAA+P///////////38AAAAA8P////////9/"}]});function d_(){let i=0,t=[[7,92],[9,126],[11,160],[13,194]].map(([n,s])=>Hh(n,r=>{let a=Math.PI*(1.04-r/(n-1)*1.08),[o,l]=[240+Math.cos(a)*s,262-Math.sin(a)*s],c=[Qt.blue,Qt.gold,Qt.ivory,Qt.pink,Qt.green][i*3%5];return`<g class="pop" ${cn(.4+i++*.045)}><rect x="${_n(o-11)}" y="${_n(l-2)}" width="22" height="13" rx="6.5" fill="${c}"/><circle cx="${_n(o)}" cy="${_n(l-9)}" r="6.2" fill="${c}"/></g>`})).join(""),e=`<path d="M182 292H298L288 368H192Z" fill="${Qt.mid}"/><path d="M172 280H308V294H172Z" fill="${Qt.ivory}"/><circle cx="240" cy="330" r="21" fill="none" stroke="${Qt.gold}" stroke-width="2"/><path d="M219 330H261M240 309V351M225 316Q240 324 255 316M225 344Q240 336 255 344M240 309Q222 330 240 351M240 309Q258 330 240 351" fill="none" stroke="${Qt.gold}" stroke-width="1.300"/><g class="gavel"><path d="M228 268L262 246" stroke="${Qt.gold}" stroke-width="5" stroke-linecap="round"/><path d="M216 260L230 282" stroke="${Qt.gold}" stroke-width="13"/></g>`;return`${t}<g class="in" ${cn(.2)}>${e}</g>`}function f_(){let i=Array.from({length:10},()=>"");for(let t=0;t<2e3;t++){let e=34+146*Math.sqrt((t+.5)/2e3),n=t*2.39996;i[Math.min(9,Math.floor(t/2e3*10))]+=`M${_n(240+Math.cos(n)*e)} ${_n(204+Math.sin(n)*e)}h0`}return i.map((t,e)=>`<path class="pop" ${cn(.9+e*.14)} d="${t}" stroke="${[Qt.blue,"#5f7ccc",Qt.ivory,"#8f9cc4",Qt.blue][e%5]}" stroke-width="4" stroke-linecap="round"/>`).join("")+`<g class="pop" ${cn(.2)}><circle cx="240" cy="204" r="25" fill="${Qt.gold}"/><path d="M229 204l8 8l15 -17" fill="none" stroke="${Qt.dark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`}function p_(){let[i,t,e]=[9,8,44],[n,s]=[240-i*e/2,204-t*e/2],r=11,a=()=>(r=r*16807%2147483647)/2147483647,o={0:-1},l=new Set,c=[0];for(;c.length;){let u=c[c.length-1],m=[u%i&&u-1,u%i<i-1&&u+1,u>=i&&u-i,u<i*(t-1)&&u+i].filter(p=>p!==!1&&p!==0&&!(p in o));if(!m.length){c.pop();continue}let _=m[Math.floor(a()*m.length)];o[_]=u,l.add(`${Math.min(u,_)} ${Math.max(u,_)}`),c.push(_)}let h=`M${n+e} ${s}H${n+i*e}V${s+t*e}M${n+(i-1)*e} ${s+t*e}H${n}V${s}`;for(let u=0;u<i*t;u++){let[m,_]=[n+u%i*e,s+Math.floor(u/i)*e];u%i<i-1&&!l.has(`${u} ${u+1}`)&&(h+=`M${m+e} ${_}v${e}`),u<i*(t-1)&&!l.has(`${u} ${u+i}`)&&(h+=`M${m} ${_+e}h${e}`)}let f=[];for(let u=i*t-1;u>=0;u=o[u])f.unshift(`${n+(u%i+.5)*e} ${s+(Math.floor(u/i)+.5)*e}`);let d=f[f.length-1].split(" ");return`<path class="in" ${cn(.1)} d="${h}" fill="none" stroke="#5a6cab" stroke-width="3" stroke-linecap="round"/><path class="draw" style="--d:.9s;animation-duration:3.4s" pathLength="1" d="M${f.join("L")}" fill="none" stroke="${Qt.gold}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>${La(n+e/2,s+e/2,9,Qt.blue,.5)}${La(d[0],d[1],11,Qt.pink,4)}`}function m_(){let[t,e]=[172,255],n=(s,[r,a],[o,l],[c,h],f,d)=>Hh(s*s,u=>{let[m,_]=[u%s,Math.floor(u/s)],p=(g,x)=>`${_n(r+(m+g)*o+(_+x)*c)} ${_n(a+(m+g)*l+(_+x)*h)}`;return`<path class="pop" ${cn(d+u*.05)} d="M${p(.06,.06)}L${p(.94,.06)}L${p(.94,.94)}L${p(.06,.94)}Z" fill="${f}"/>`});return n(3,[t,e],[0,-34],[-34,0],Qt.blue,.7)+n(4,[t,e],[34,0],[0,34],Qt.pink,1.3)+n(5,[t,e-102],[34*.8,34*.6],[34*.6,-34*.8],Qt.gold,2.3)+Vh(`M${t} ${e}V${e-102}L${t+136} ${e}Z`,Qt.ivory,.1,4)}function g_(){let i=(t,e,n,s)=>`<text class="in" ${cn(n)} x="${t}" y="${e}" xml:space="preserve">${s.map(([r,a])=>`<tspan fill="${a}">${r}</tspan>`).join("")}</text>`;return`<rect class="in" ${cn(.1)} x="40" y="62" width="400" height="284" rx="12" fill="${Qt.deep}" stroke="${Qt.mid}" stroke-width="2"/><path class="in" ${cn(.1)} d="M40 100H440" stroke="${Qt.mid}" stroke-width="2"/>${[Qt.pink,Qt.gold,Qt.green].map((t,e)=>La(64+e*22,81,6,t,.3+e*.1)).join("")}<g font-family="Consolas,Menlo,monospace" font-size="23">${i(66,146,.7,[["for ",Qt.pink],["idea ",Qt.ivory],["in ",Qt.pink],["ideas:",Qt.ivory]])}${i(66,184,1.3,[["    if ",Qt.pink],["idea.works():",Qt.ivory]])}${i(66,222,1.9,[["        print",Qt.blue],["(",Qt.ivory],['"Solved"',Qt.gold],[")",Qt.ivory]])}${i(66,306,3,[["Solved",Qt.green]])}</g><path class="in" ${cn(2.6)} d="M40 262H440" stroke="${Qt.mid}" stroke-width="2"/>`}function wf(){let i=[4,6,6,3].map((n,s)=>Array.from({length:n},(r,a)=>[84+s*104,204+(a-(n-1)/2)*54])),t="",e="";for(let n=0;n<3;n++)i[n].forEach(([s,r],a)=>i[n+1].forEach(([o,l],c)=>{t+=Vh(`M${s} ${_n(r)}L${o} ${_n(l)}`,"#4a5c98",.3+n*.35,1.2),(a*3+c+n)%5===0&&(e+=`<circle class="spark" r="3" fill="${Qt.ivory}" style="offset-path:path('M${s} ${_n(r)}L${o} ${_n(l)}');animation-delay:${1.4+n*.5+a%3*.2}s"/>`)}));return t+e+i.map((n,s)=>n.map(([r,a],o)=>La(r,a,12,[Qt.gold,Qt.blue,Qt.blue,Qt.pink][s],.1+s*.35+o*.05)).join("")).join("")}function A_(){let t=[Qt.gold,Qt.blue,Qt.pink,Qt.green,Qt.ivory,"#a58bea","#e8875a"].map((e,n)=>{let s=n/7*Math.PI*2-Math.PI/2,[r,a]=[240+Math.cos(s)*74,204+Math.sin(s)*74],o=n<5?6:5;return Hh(o,l=>La(r+Math.cos(l/o*6.283+s)*17,a+Math.sin(l/o*6.283+s)*17,6,e,.8+n*.16+l*.04))}).join("");return`<path class="in" ${cn(.1)} d="M24 204Q240 -40 456 204Q240 448 24 204Z" fill="${Qt.deep}"/>${Vh("M24 204Q240 -40 456 204Q240 448 24 204Z",Qt.gold,.2,3)}<circle class="pop" ${cn(.4)} cx="240" cy="204" r="110" fill="#0d142b" stroke="${Qt.mid}" stroke-width="3"/><circle class="pop" ${cn(.6)} cx="240" cy="204" r="26" fill="${Qt.gold}"/><path class="in" ${cn(.8)} d="M231 202v-5a9 9 0 0 1 18 0v5M228 202h24v15h-24z" fill="none" stroke="${Qt.dark}" stroke-width="3.500" stroke-linejoin="round"/>${t}`}function Tf(i,t){let e=document.createElement("div");e.className="narrate",e.setAttribute("aria-hidden","true"),e.innerHTML='<div class="bars"></div>',i.querySelector("canvas").after(e);let n=e.firstChild,s={};function r(u,m){let _=s[u];_&&(_.classList.add("gone"),setTimeout(()=>_.remove(),700));let p=s[u]=document.createElement("div");p.className=u,p.innerHTML=m,e.append(p)}let a=null;function o(){let[u,m,_,p,g,x]=a.list[a.i];a.left=a.time=u,[...n.children].forEach((y,C)=>{y.className=C<a.i?"done":C===a.i?"now":"",y.style.setProperty("--time",`${u}s`)}),a.picture!==x&&r("art",`<svg viewBox="0 0 480 400">${x()}</svg>`),a.picture=x;let E=g.map(([y,C])=>`<div><dt>${y}</dt><dd>${C}</dd></div>`).join("");r("words",`<p class="topic">${m}</p><p class="line">${_}</p><p class="small">${p}</p><dl>${E}</dl>`)}function l(){let{done:u}=a;a=null,e.classList.remove("on"),u()}function c(u,m){if(a={list:__[u],i:0,done:m},t)return l();n.innerHTML=a.list.map(()=>"<i></i>").join(""),o(),e.classList.add("on")}function h(){return a?(++a.i<a.list.length?o():l(),!0):!1}function f(){a=null,e.classList.remove("on")}function d(u){a&&(a.left-=u)<=0&&h()}return{play:c,skip:h,stop:f,frame:d}}var Qt,_n,Hh,cn,La,Vh,__,Cf=ke(()=>{Qt={ivory:"#f1e9d8",gold:"#e2b566",blue:"#7d9cf0",deep:"#1a2646",mid:"#2c3d6e",pink:"#d9578f",rose:"#a83468",green:"#2f9c7e",skin:"#c08a62",dark:"#0b1022"},_n=i=>Math.round(i*10)/10,Hh=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),cn=i=>`style="--d:${_n(i*100)/100}s"`,La=(i,t,e,n,s,r="")=>`<circle class="pop" ${cn(s)} cx="${_n(i)}" cy="${_n(t)}" r="${e}" fill="${n}" ${r}/>`,Vh=(i,t,e,n=2,s="")=>`<path class="draw" ${cn(e)} pathLength="1" d="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" ${s}/>`;__={home:[[10,"Model United Nations","I learned to chair a room full of opinions.","I chaired UNGA, UNHRC and UNSC committees, and was Secretary General of VVMUN 2022.",[["40+","conferences"],["2,000+","students trained"],["250","delegates led"]],d_],[8.5,"Student Body President","My school elected me to lead.","Emerald Valley Public School, Salem.",[["2,000+","students"]],f_]],story:[[7,"How I was drawn to AI","I like solving problems.","The harder ones are the most fun.",[],p_],[7.5,"How I was drawn to AI","First, I loved math.","I like that you can prove an answer is right.",[],m_],[7.5,"How I was drawn to AI","Then I loved computers.","I could write down an idea and watch it work.",[],g_],[7,"How I was drawn to AI","At a very young age, I was drawn to AI.","It brought math and computers together, so I started learning about it.",[],wf],[7,"How I was drawn to AI","I wanted solutions that could reach everyone. That is what drew me to AI.","",[],wf]],lead:[[8.5,"Cybersecurity club","At PSG, I co\u2011directed The Eye.","We ran four events and a three-day workshop on decryption and capture the flag.",[["7","teams"],["40","people"],["250","workshop participants"]],A_]]}});function If(i,t,e){let n=new ls;n.background=new ne("#05070f");let s=new Je(32,1,.1,300),r=Mf.split(";").map(st=>{let ot=0,ht=0;return st.split(" ").map(Wt=>{let[Nt,Gt]=Wt.split(",");return ot+=parseInt(Nt,36),ht+=parseInt(Gt,36),[ot/100,ht/100]})}),a=(st,ot,ht,Wt,Nt)=>{let Gt=document.createElement("canvas");Gt.width=st,Gt.height=ot;let Jt=Gt.getContext("2d"),et=st/Nt;Jt.fillRect(0,0,st,ot),Jt.fillStyle="#fff",Jt.beginPath();for(let gt of r){let yt=[gt[0][0]];for(let jt=1;jt<gt.length;jt++)yt.push(gt[jt][0]+360*Math.round((yt[jt-1]-gt[jt][0])/360));let _t=Math.abs(yt[0]-yt[yt.length-1])>90;for(let jt of _t?[0]:[-360,0,360])gt.forEach(([,Ot],Yt)=>Jt[Yt?"lineTo":"moveTo"]((yt[Yt]+jt-ht)*et,(Wt-Ot)*et)),_t&&(Jt.lineTo((180-ht)*et,(Wt+90)*et),Jt.lineTo((-180-ht)*et,(Wt+90)*et)),Jt.closePath()}Jt.fill("evenodd");let At=new cs(Gt);return At.generateMipmaps=!1,At.minFilter=Ye,At},o=st=>new I(st.lon-st.size/2,st.lat+st.size/2,st.size),l=st=>a(1536,1536,st.lon-st.size/2,st.lat+st.size/2,st.size),c=new Fe({uniforms:{world:{value:a(4096,2048,-180,90,360)},a:{value:l(Pa[0])},b:{value:l(Pa[1])},boxA:{value:o(Pa[0])},boxB:{value:o(Pa[1])}},vertexShader:"varying vec3 n;varying vec3 v;varying vec3 p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=position;n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform sampler2D world;uniform sampler2D a;uniform sampler2D b;uniform vec3 boxA;uniform vec3 boxB;varying vec3 n;varying vec3 v;varying vec3 p;
      float land(sampler2D t,vec3 k,vec2 g,float old){vec2 u=vec2(g.x-k.x,k.y-g.y)/k.z;if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return old;return texture2D(t,vec2(u.x,1.-u.y)).r;}
      void main(){vec3 d=normalize(p);vec2 g=vec2(degrees(atan(d.x,d.z)),degrees(asin(clamp(d.y,-1.,1.))));
        float k=texture2D(world,vec2((g.x+180.)/360.,(g.y+90.)/180.)).r;k=land(a,boxA,g,k);k=land(b,boxB,g,k);
        float up=max(dot(n,v),0.);float light=.62+.38*max(dot(n,normalize(vec3(-.45,.6,.66))),0.);
        vec3 c=mix(vec3(.0045,.0085,.021),vec3(.021,.034,.066),smoothstep(.3,.7,k))*light;
        gl_FragColor=vec4(c+vec3(.05,.14,.42)*pow(1.-up,3.4),1.);}`});n.add(new ze(new Mi(bn*.998,128,96),c));let h=new Fe({side:Ke,transparent:!0,depthWrite:!1,blending:ps,vertexShader:"varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),3.2);gl_FragColor=vec4(vec3(.03,.2,.74)*k*.6,k);}"});n.add(new ze(new Mi(bn*1.12,64,48),h));let f=[];for(let st of r)for(let ot=1;ot<st.length;ot++)Math.abs(st[ot][0]-st[ot-1][0])<90&&f.push(fr(st[ot-1][1],st[ot-1][0],bn*1.0005),fr(st[ot][1],st[ot][0],bn*1.0005));n.add(new Oi(new Ce().setFromPoints(f),new yi({color:"#7f9fd0",transparent:!0,opacity:.5})));let d=(st,ot,ht,Wt)=>{let Nt=fr(Da[st].lat,Da[st].lon,1),Gt=fr(Da[ot].lat,Da[ot].lon,1),Jt=Nt.angleTo(Gt),et=[];for(let gt=0;gt<=120;gt++){let yt=gt/120,_t=Nt.clone().multiplyScalar(Math.sin((1-yt)*Jt)).addScaledVector(Gt,Math.sin(yt*Jt)).divideScalar(Math.sin(Jt));_t.multiplyScalar(bn*(1.002+ht*Math.sin(yt*Math.PI))),et.push(_t.x,_t.y,_t.z)}let At=new rc(new dr().setPositions(et),new Qi({color:Wt,linewidth:2.2}));return At.frustumCulled=!1,At.userData={drawn:0,want:0,pts:et},n.add(At),At},u={psg:d("salem","psg",.004,"#e2b566"),uni:d("psg","uni",.16,"#e2b566")},m=new jn;{let st=new Oe({color:"#f3ead6"}),ot=new Oe({color:"#c9b48a"}),ht=(Jt,et,At)=>{let gt=new bi(Jt.map(([_t,jt])=>new rt(_t,jt))),yt=new ze(new zi(gt,{depth:.03,bevelEnabled:!1}),et);return yt.rotation.x=Math.PI/2,yt.position.y=At,m.add(yt),yt},Wt=[[0,-1],[.05,-.92],[.1,-.6],[.125,-.2],[.125,.5],[.1,.78],[.05,.95],[0,1]].map(([Jt,et])=>new rt(Jt,et)),Nt=new ze(new Qr(Wt,20),st);Nt.rotation.x=Math.PI/2,m.add(Nt),ht([[0,.34],[.98,-.3],[.98,-.46],[0,-.14],[-.98,-.46],[-.98,-.3]],ot,.01),ht([[0,-.62],[.4,-.88],[.4,-1],[0,-.9],[-.4,-1],[-.4,-.88]],ot,.05);let Gt=ht([[.1,-.58],[.42,-.94],[.42,-1.04],[.1,-.96]],st,0);Gt.rotation.set(Math.PI/2,-Math.PI/2,0),Gt.position.x=.015}m.visible=!1,n.add(m);let _=new I,p=new I,g=new I,x=new Se;function E(st){let{pts:ot}=u.uni.userData,ht=ys(st,0,1)*120,Wt=Math.min(119,Math.floor(ht)),Nt=_.fromArray(ot,Wt*3).clone();_.fromArray(ot,Wt*3+3),m.position.copy(Nt).lerp(_,ht-Wt),_.sub(Nt).normalize(),p.copy(m.position).normalize().add(g.copy(s.position).sub(m.position).normalize()),g.crossVectors(p,_).normalize(),p.crossVectors(_,g),m.quaternion.setFromRotationMatrix(x.makeBasis(g,p,_));let Gt=L()?25:19;m.scale.setScalar(Gt*m.position.distanceTo(s.position)*2*Math.tan(16*Ii)/b*ys(Math.min(st,1-st)*14,0,1)),m.visible=m.scale.x>1e-4}let y=Object.entries(Da).map(([st,ot])=>{let ht=document.createElement("div");return ht.className=`pin ${st} ${ot.side}`,ht.setAttribute("aria-hidden","true"),ht.innerHTML="<i></i><span></span>",ht.lastChild.textContent=ot.name,i.append(ht),{id:st,el:ht,pos:fr(ot.lat,ot.lon),on:!1}}),C=Tf(i,e),M={home:"salem",story:"salem",lead:"psg"},A=1,b=1,L=()=>A>640,R=()=>L()?[Math.min(210,A*.16),0]:[0,b*.21],O=st=>{let ot=Math.min(1,s.aspect*(z==="name"?1:L()?.68:1));return bn/Math.sin(Math.atan(Math.tan(16*Ii)*st*ot))},H={start:()=>({lat:11.4,lon:77.9,d:13.4,x:0,y:0}),name:()=>({lat:37,lon:78.15,d:O(.86),x:0,y:0}),home:()=>({lat:11.66,lon:78.15,d:L()?13.2:13.8,x:R()[0],y:R()[1]}),story:()=>H.home(),lead:()=>H.psg(),psg:()=>({lat:11.1,lon:77.6,d:L()?13.2:13.8,x:R()[0],y:R()[1]}),uni:()=>({lat:40.81,lon:-73.96,d:L()?13.6:14.4,x:R()[0],y:R()[1]}),me:()=>({lat:38,lon:8,d:O(L()?.76:.56),x:R()[0],y:L()?b*.04:R()[1]}),dive:()=>({lat:40.81,lon:-73.96,d:10.5,x:0,y:0})},F={start:["salem"],name:["salem"],home:["salem"],story:["salem"],lead:["psg"],psg:["salem","psg"],uni:["uni"],me:["salem","uni"],dive:[]},z="start",V=null,J=null,W={lat:0,lon:0};function ct(st,ot){let ht=z in M&&M[z]===M[st]&&!J;Q(st),J.tell=()=>C.play(st,ot),(ht||st==="lead"&&z==="psg")&&(J.t=.98)}function Q(st,ot){C.stop();let ht={...V,lat:V.lat+W.lat,lon:V.lon+W.lon};W.lat=W.lon=0,z=st;let Wt=Math.hypot(H[st]().lat-ht.lat,H[st]().lon-ht.lon),Nt=st==="uni"&&Wt>90,Gt=Nt?6:st==="name"?2.6:st==="dive"?1.5:ys(1.6+Wt/55,1.8,4);J={t:e?1:0,time:Gt,from:ht,far:Wt,done:ot,flight:Nt},vt=0,u.psg.userData.want=st==="psg"||st==="uni"||st==="me"?1:0,u.uni.userData.want=st==="uni"||st==="me"||st==="dive"?1:0}function at(st,ot){A=st,b=ot,s.aspect=A/b,J||(V=H[z]())}let vt=0,Ut=new I;function se(st){if(J){J.t=Math.min(1,J.t+st/J.time);let ht=Rf(J.t),Wt=H[z](),{from:Nt}=J;V={};for(let Jt of["lat","lon","x","y"])V[Jt]=Gh(Nt[Jt],Wt[Jt],ht);let Gt=z==="name"||z==="dive"?0:ys(J.far/90,0,1);V.d=bn+Math.exp(Gh(Math.log(Nt.d-bn),Math.log(Wt.d-bn),ht)),V.d=Gh(V.d,Math.max(V.d,O(.7)),Gt*Math.sin(ht*Math.PI)**.8),V.lat+=Gt*14*Math.sin(ht*Math.PI)}let ot=ys(V.lat+W.lat,-75,80);if(s.position.copy(fr(ot,V.lon+W.lon,V.d)),s.setViewOffset(A,b,V.x,V.y,A,b),s.lookAt(0,0,0),s.updateMatrixWorld(),J?.tell&&J.t>=.65){let{tell:ht}=J;J.tell=null,ht()}C.frame(st),m.visible=!1;for(let ht of Object.values(u)){let Wt=ht.userData,Nt=ht===u.uni?.3:.8;J?.flight&&ht===u.uni?(Wt.drawn=ys((Rf(J.t)-.04)/.94,0,1),E(Wt.drawn)):Wt.drawn=e?Wt.want:Wt.want?Math.min(1,Wt.drawn+st*Nt):Math.max(0,Wt.drawn-st*3),ht.visible=Wt.drawn>.005,ht.geometry.instanceCount=Math.max(1,Math.round(120*Wt.drawn))}z==="me"&&!J&&(vt=e?.42:(vt+st/9)%1.12,E(vt));for(let ht of y){Ut.copy(ht.pos);let Wt=Ut.dot(s.position)>bn*bn;Ut.project(s),ht.id==="salem"&&(ht.el.className=ht.el.className.replace(/left|right/,z==="me"?"left":"right")),ht.el.classList.toggle("on",Wt&&F[z].includes(ht.id)),ht.el.style.transform=`translate(${(Ut.x+1)/2*A}px,${(1-Ut.y)/2*b}px)`}if(J?.t===1){let{done:ht}=J;J=null,ht?.()}}function nt(st,ot){if(J)return;let ht=(V.d-bn)*2*Math.tan(16*Ii)/b/bn/Ii;W.lon-=st*ht,W.lat=ys(W.lat+ot*ht,-30,30)}function Ct(){return M[z]?J?.tell?(J.t=Math.max(J.t,.65),!0):C.skip():!1}return{scene:n,camera:s,to:Q,show:ct,skip:Ct,resize:at,frame:se,turn:nt,hide:()=>{C.stop(),y.forEach(st=>st.el.classList.remove("on"))}}}var bn,Ii,fr,Da,Rf,ys,Gh,Pf=ke(()=>{yn();bf();zh();ec();Ef();Cf();bn=10,Ii=Math.PI/180,fr=(i,t,e=bn)=>new I(Math.cos(i*Ii)*Math.sin(t*Ii),Math.sin(i*Ii),Math.cos(i*Ii)*Math.cos(t*Ii)).multiplyScalar(e),Da={salem:{name:"Salem, Tamil Nadu",lat:11.66,lon:78.15,side:"right"},psg:{name:"PSG Tech, Coimbatore",lat:11.02,lon:77,side:"left"},uni:{name:"Columbia, New York",lat:40.81,lon:-73.96,side:"right"}},Rf=i=>i*i*(3-2*i),ys=gn.clamp,Gh=gn.lerp});var v_=Df(()=>{yn();of();hf();uf();pf();gf();Pf();var Dn=document.getElementById("city"),Mn=document.getElementById("scene"),Zi=document.getElementById("panel"),Lf=document.getElementById("panel-body"),Pi=matchMedia("(prefers-reduced-motion: reduce)").matches,Un;try{Un=new Wl({canvas:Mn,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat")}Un&&x_();function x_(){let i={cyan:"#5fe7ff",pink:"#ff5fb4",amber:"#ffbf47",green:"#5dffa8",violet:"#a88bff",red:"#ff6b5e",white:"#f2f5ff"},t=new ls;t.background=new ne("#05070f"),t.fog=new Lr("#05070f",75,150);let e=new Je(32,1,1,400);Un.shadowMap.enabled=!0,Un.shadowMap.type=fs,Un.toneMapping=gs,Un.toneMappingExposure=1.4,t.add(new ia("#9fb0ff","#2a1a3a",1.5));let n=new ra("#b9c8ff",2.1);n.position.set(12,30,16),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n);let s=Math.PI/2,r=new ki(1,1,1),a=new Map,o=(w,k=.75,B=.1)=>{let N=w+k+"/"+B;return a.has(N)||a.set(N,new Kn({color:w,roughness:k,metalness:B})),a.get(N)},l=(w,k=1.6)=>{let B="g"+w+k;return a.has(B)||a.set(B,new Oe({color:new ne(w).multiplyScalar(k)})),a.get(B)},c=(w,k,B,N,G,j,Z=!0)=>{let dt=new ze(k,B);return dt.position.set(N,G,j),dt.castShadow=dt.receiveShadow=Z,w.add(dt),dt},h=(w,k,B,N,G,j=0,Z=0,dt=0)=>{let Et=c(w,r,G,j,Z+B/2,dt,!G.isMeshBasicMaterial);return Et.scale.set(k,B,N),Et},f=(w,k,B,N,G,j,Z,dt,Et=24)=>c(w,new hs(k,B,N,Et),G,j,Z+N/2,dt,!G.isMeshBasicMaterial),d=(w,k,B,N,G,j)=>c(w,new Mi(k,14,10),B,N,G,j,!1),u=(w,k=0,B=0,N=0,G=0)=>{let j=new jn;return j.position.set(k,B,N),j.rotation.y=G,w.add(j),j},m=(w,k)=>[0,s].forEach(B=>k(u(w,0,0,0,B))),_=(w,k,B)=>{let N=document.createElement("canvas");N.width=w,N.height=k,B(N.getContext("2d"),w,k);let G=new cs(N);return G.colorSpace=fn,G.anisotropy=8,G},p=7,g=()=>((p=p*16807%2147483647)-1)/2147483646,x=(w,k,B,N)=>{let G=j=>_(w*32,k*32,(Z,dt,Et)=>{Z.fillStyle=j?"#000":B,Z.fillRect(0,0,dt,Et);for(let bt=0;bt<k;bt++)for(let Ae=0;Ae<w;Ae++){let de=(Ae*7+bt*13+Ae*bt*3)%10<4;Z.fillStyle=j?de?N[(Ae+bt*2)%N.length]:"#000":"#0a0e1d",Z.fillRect(Ae*32+8,bt*32+8,16,17)}});return new Kn({map:G(!1),emissiveMap:G(!0),emissive:"#ffffff",emissiveIntensity:.9,roughness:.7})},E=(w,k,B,N,G,j,Z,dt,Et="#0b0f22")=>{let bt=_(N*128,G*128,(de,hn,Nn)=>{de.fillStyle=Et,de.fillRect(0,0,hn,Nn),de.strokeStyle=B,de.lineWidth=9,de.strokeRect(12,12,hn-24,Nn-24),de.textAlign="center",de.textBaseline="middle";let di=(Nn-44)/k.length;k.forEach((mr,Ua)=>{let S=di*.8,U=()=>de.font=`700 ${S}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;for(U();de.measureText(mr).width>hn-64;)S*=.95,U();let K=22+di*(Ua+.53);de.shadowColor=B,de.shadowBlur=22,de.fillStyle=B,de.fillText(mr,hn/2,K),de.shadowBlur=0,de.globalAlpha=.55,de.fillStyle="#fff",de.fillText(mr,hn/2,K),de.globalAlpha=1})}),Ae=u(w,j,Z,dt);c(Ae,r,o("#1b2140",.5,.5),0,0,-.09).scale.set(N+.14,G+.14,.16),c(Ae,new mn(N,G),new Oe({map:bt,toneMapped:!1}),0,0,.005,!1)},y=(w,k,B,N,G,j,Z)=>m(w,dt=>E(dt,k,B,N,G,0,j,Z+.2)),C=(w,k,B,N,G)=>{let j=l(G,1.5);h(w,k,.07,.07,j,0,N,B/2),h(w,k,.07,.07,j,0,N,-B/2),h(w,.07,.07,B,j,k/2,N,0),h(w,.07,.07,B,j,-k/2,N,0)},M=[],A=[-8,0,8],b=[-12,-4,4,12],L=u(t);h(L,28,3.3,28,o("#1a2140",.9),0,-3.4,0),C(L,28.05,28.05,-.2,i.cyan);let R=_(2048,2048,(w,k)=>{let B=k/28,N=j=>(j+14)*B,G=(j,Z,dt,Et,bt)=>{w.fillStyle=bt,w.fillRect(N(j-dt/2),N(Z-Et/2),dt*B,Et*B)};G(0,0,28,28,"#0f1322");for(let j of b)for(let Z=-13.6;Z<14;Z+=.9)G(Z,j,.45,.07,"#e9b63c"),G(j,Z,.07,.45,"#e9b63c");for(let j of b)for(let Z of b)G(j,Z,2,2,"#0f1322");for(let j of b)for(let Z of b)for(let dt of[-1.28,1.28])for(let Et=-2;Et<=2;Et++)G(j+Et*.38,Z+dt,.2,.44,"#c9d2ea"),G(j+dt,Z+Et*.38,.44,.2,"#c9d2ea");for(let j of A)for(let Z of A){let dt=!j&&!Z;G(j,Z,5.7,5.7,"#39446f"),G(j,Z,5.5,5.5,dt?"#164533":"#171d36"),w.strokeStyle=dt?"#2f9d6b":"#31598c",w.lineWidth=4;for(let Et=0;Et<4;Et++)for(let bt of[-1,1])w.beginPath(),w.moveTo(N(j+bt*2.6),N(Z-2.1+Et*1.4)),w.lineTo(N(j+bt*2.1),N(Z-2.1+Et*1.4)),w.lineTo(N(j+bt*1.7),N(Z-1.7+Et*1.4)),w.stroke(),w.beginPath(),w.moveTo(N(j-2.1+Et*1.4),N(Z+bt*2.6)),w.lineTo(N(j-2.1+Et*1.4),N(Z+bt*2.1)),w.lineTo(N(j-1.7+Et*1.4),N(Z+bt*1.7)),w.stroke()}}),O=c(L,new mn(27.9,27.9),new Kn({map:R,roughness:.6,metalness:.15}),0,-.09,0);O.rotation.x=-s,O.castShadow=!1;let H=c(t,new mn(400,400),new Kn({color:"#0a1a34",roughness:.4,metalness:.5}),0,-3.3,0,!1);H.rotation.x=-s;let F=[x(6,14,"#141b38",["#ffd89a","#8fd8ff"]),x(4,12,"#181636",["#c9b2ff","#ffd89a"]),x(8,16,"#101c34",["#8fd8ff","#dff2ff"])];F.forEach(w=>w.emissiveIntensity=.42);for(let w=0;w<62;w++){let k=w%2,B=-58+Math.floor(w/2)/30*74+g()*2,N=-25-g()*26,G=2.4+g()*2.6,j=4+g()*g()*17,Z=k?N:B,dt=k?B:N;if(dt<-13&&Z>-1&&Z<9&&dt>-40)continue;let Et=h(t,G,j,G,F[w%3],Z,-3.3,dt);Et.castShadow=Et.receiveShadow=!1,w%5===0&&(h(t,G*.55,j*.28,G*.55,F[(w+1)%3],Z,j-3.3,dt).castShadow=!1,d(t,.13,l(i.red,1.8),Z,j*1.28-3.1,dt))}let z=u(t,4,0,-14),V=o("#8c7a6d",.9);h(z,2.3,.35,34,o("#3a4166"),0,-.45,-17);for(let w of[-1.15,1.15])h(z,.06,.06,34,l(i.cyan,1.2),w,-.08,-17);for(let w of[-6.5,-20.5]){for(let k of[-1.35,0,1.35])h(z,.5,9.2,.9,V,k,-3.3,w);h(z,3.5,1.5,1,V,0,5.3,w),h(z,3.8,.3,1.3,o("#a39182",.9),0,6.8,w);for(let k of[-.68,.68]){let B=c(z,new hs(.44,.44,.94,3),V,k,5.28,w);B.rotation.x=s}}let J=w=>{let k=-w;return k<6.5?7*Math.pow(k/6.5,1.6):k<20.5?.7+6.3*Math.pow((k-13.5)/7,2):7*Math.pow(Math.max(0,1-(k-20.5)/13.5),1.5)},W=[];for(let w of[-1.2,1.2]){let k=[];for(let B=0;B>=-34;B-=.5)k.push(new I(w,J(B),B)),B%1===0&&W.push(new I(w,-.1,B),new I(w,J(B),B));c(z,new $r(new Ys(k),90,.055,6),l(i.cyan,1.4),0,0,0,!1)}z.add(new Oi(new Ce().setFromPoints(W),new yi({color:"#7fb4ff",transparent:!0,opacity:.4})));let ct=Array.from({length:10},(w,k)=>d(z,.13,l(k%2?i.pink:i.white,2.2),0,0,0));M.push(w=>ct.forEach((k,B)=>{let N=(w*.07+B/10)%1,G=-34*(B%2?N:1-N);k.position.set(B%2?1.2:-1.2,J(G),G)})),Un.localClippingEnabled=!0,[0,s].forEach((w,k)=>{let B=u(t,0,0,0,w);h(B,26.8,1.75,.06,o("#070a16"),0,-2.75,14.01),h(B,26.8,.06,.1,l(i.amber,1.2),0,-.98,14.03),h(B,26.8,.05,.1,l(i.cyan,1),0,-2.78,14.03);let N=k?new I(0,0,1):new I(1,0,0),G=[new an(N,13.3),new an(N.clone().negate(),13.3)],j=new Kn({color:"#b8c2dc",roughness:.35,metalness:.6,clippingPlanes:G}),Z=new Oe({clippingPlanes:G,map:_(512,128,Et=>{Et.fillStyle="#9aa6c6",Et.fillRect(0,0,512,128),Et.fillStyle="#ffe7b5";for(let bt=0;bt<4;bt++)Et.fillRect(24+bt*122,20,88,52);Et.fillStyle="#2f6bff",Et.fillRect(0,88,512,16)})}),dt=u(B);for(let Et=0;Et<4;Et++)h(dt,4.3,1.15,.3,j,Et*4.5,-2.6,14.1),c(dt,new mn(4.2,1.05),Z,Et*4.5,-2.02,14.27,!1);M.push(Et=>dt.position.x=(Et*5.5+k*21)%52-34),["A","I"].forEach((Et,bt)=>c(B,new js(.36,28),new Oe({map:_(128,128,Ae=>{Ae.fillStyle=bt?"#ff5fb4":"#2f7bff",Ae.fillRect(0,0,128,128),Ae.fillStyle="#fff",Ae.font="700 88px 'Helvetica Neue', Arial, sans-serif",Ae.textAlign="center",Ae.textBaseline="middle",Ae.fillText(Et,64,70)})}),-.45+bt*.9,-.57,14.05,!1))});let Q={},at=(w,k,B,N,G)=>{let j=u(t,k,0,B);G(j);let Z=c(j,r,new Oe({visible:!1}),0,N/2,0,!1);Z.scale.set(5.8,N,5.8),Z.userData.stop=w;let dt=c(j,new Zs(4,4.2,4,1,Math.PI/4),new Oe({color:i.cyan,transparent:!0,opacity:0}),0,.03,0,!1);dt.rotation.x=-s,Q[w]={g:j,hit:Z,ring:dt,height:N,lift:0}},vt=(w,k,B,N,G,j,Z)=>{for(let dt=0;dt<k;dt++){let Et=-B/2+B*dt/(k-1);f(w,.16,.19,N,Z,Et,G,j,14),h(w,.46,.12,.46,Z,Et,G+N,j)}},Ut=(w,k,B,N,G,j,Z)=>{let dt=_(2048,96,(bt,Ae,de)=>{bt.fillStyle="#05070f",bt.fillRect(0,0,Ae,de),bt.fillStyle=B,bt.font="700 62px 'Segoe UI', Arial, sans-serif",bt.textBaseline="middle";let hn=bt.measureText(k).width;bt.save(),bt.scale(Ae/hn,1),bt.fillText(k,0,de/2+4),bt.restore()});dt.wrapS=os,dt.repeat.x=.34;let Et=new Oe({map:dt,toneMapped:!1});m(w,bt=>c(bt,new mn(N,G),Et,0,j,Z,!1)),M.push(bt=>dt.offset.x=bt*.035%1)},se=(w,k,B,N,G)=>{for(let j of[-.32,.32])for(let Z of[-.32,.32])h(w,.07,.6,.07,o("#59648f"),k+j,B,N+Z);f(w,.52,.52,.8,o("#96603c",.9),k,B+.6,N,16),f(w,.02,.6,.42,o("#5b3a26",.9),k,B+1.4,N,16),c(w,new Ei(.54,.035,6,28),l(G,1.8),k,B+1,N,!1).rotation.x=s};at("skills",-8,-8,13,w=>{let k=x(6,10,"#2a335f",["#ffe0a3",i.cyan,"#dff6ff"]);h(w,5.1,.4,5.1,o("#3a4577"),0,-.05,0),[[4.5,2.7,.35],[3.7,3.7,3.05],[2.8,2.2,6.75],[1.9,1.3,8.95]].forEach(([G,j,Z],dt)=>{h(w,G,j,G,k,0,Z,0),C(w,G+.05,G+.05,Z+j,dt%2?i.violet:i.cyan)}),f(w,.3,.75,.9,o("#aab6dd",.3,.8),0,10.25,0,8),f(w,.04,.12,2.2,o("#aab6dd",.3,.8),0,11.1,0,8),d(w,.14,l(i.red,2.4),0,13.3,0),y(w,["SKILLS"],i.cyan,3.7,1.35,1.95,2.25),Ut(w,"PYTHON   \u25B2   STATISTICS   \u25B2   TIME SERIES   \u25B2   SQL   \u25B2   MACHINE LEARNING   \u25B2   R   \u25B2   ",i.green,4.5,.46,.8,2.29),m(w,G=>{h(G,3.2,2.8,.12,o("#070b1a"),0,3.5,1.88);let j=4.2;for(let Z=0;Z<9;Z++){let dt=(g()-.4)*.85,Et=Math.max(.12,Math.abs(dt)),bt=dt>0?i.green:i.red,Ae=gn.clamp(Math.min(j,j+dt),3.75,5.4);h(G,.19,Et,.05,l(bt,1.5),-1.32+Z*.33,Ae,1.97),h(G,.045,Et+.36,.04,l(bt,1.2),-1.32+Z*.33,Ae-.18,1.96),j=gn.clamp(j+dt,3.9,5.5)}});let B=u(w,2.45,.35,2.45,Math.PI/4),N=o("#c08a3e",.3,.8);h(B,.4,.42,.95,N,0,.25,0),h(B,.32,.32,.34,N,0,.3,.6);for(let G of[-.13,.13]){for(let j of[-.34,.34])h(B,.11,.28,.11,N,G,0,j);h(B,.05,.2,.05,l(i.white,1.3),G*1.5,.6,.66),h(B,.06,.05,.02,l(i.red,2.2),G*.7,.48,.78)}}),at("vault",8,0,6.4,w=>{let k=o("#aab3d3",.65);h(w,5.3,.2,5.3,k,0,-.05,0),h(w,5,.2,5,k,0,.15,0),h(w,3.5,3,3.5,o("#46517f",.6),0,.35,0),h(w,4.9,.55,4.9,k,0,3.35,0),h(w,5.1,.16,5.1,o("#cbd3ec",.6),0,3.9,0),C(w,5.12,5.12,4.08,i.amber),h(w,4.7,1,4.7,k,0,4.06,0),m(w,B=>{vt(B,6,4.3,2.85,.35,2.15,k);let N=new bi([[-2.5,0],[2.5,0],[0,1.15]].map(Z=>new rt(...Z)));c(B,new zi(N,{depth:4.9,bevelEnabled:!1}),k,0,5.05,-2.45);for(let Z of[-1,1]){let dt=h(B,2.76,.07,.07,l(i.amber,1.5),Z*1.25,5.59,2.47);dt.rotation.z=-Z*Math.atan(1.15/2.5)}[.3,.42,.62,.42,.3].forEach((Z,dt)=>{let Et=-1.1+dt*.55;h(B,.16,Z,.12,o("#eef2ff",.6),Et,5.1,2.48),d(B,.075,o("#eef2ff",.6),Et,5.17+Z,2.5)});let G=f(B,.92,.92,.25,o("#c3cbe6",.25,.85),0,0,1.85,40);G.rotation.x=s,G.position.y=1.75,c(B,new Ei(.98,.055,8,44),l(i.amber,1.7),0,1.75,1.98,!1);let j=u(B,0,1.75,2.05);for(let Z=0;Z<3;Z++){let dt=c(j,r,o("#3b4570",.3,.8),0,0,0);dt.scale.set(1.1,.1,.08),dt.rotation.z=Z*Math.PI/3}M.push(Z=>j.rotation.z=Math.sin(Z*.5)*1.6)}),y(w,["DATA PRIVACY"],i.amber,4.2,.82,4.57,2.32),Ut(w,"0110 1001 0011 1010 0101 1100 1001 0110 0011 1101 0100 1011 ",i.amber,4.86,.34,3.62,2.47)}),at("mint",8,-8,8.6,w=>{h(w,5.1,.4,5.1,o("#4a3a6a"),0,-.05,0),h(w,3.9,6.2,3.9,x(5,7,"#2c2148",["#ffd9a0",i.pink]),0,.35,0),C(w,3.95,3.95,6.55,i.pink);let k=[["INFORM","#1450ff","#ffffff"],["PERSUADE","#ff2f7e","#fff3c4"],["ENTERTAIN","#ffb300","#33104a"]].map(([G,j,Z])=>new Oe({color:"#d5d5dd",map:_(512,192,(dt,Et,bt)=>{dt.fillStyle=j,dt.fillRect(0,0,Et,bt),dt.fillStyle=Z,dt.font="800 84px 'Segoe UI', Arial, sans-serif",dt.textAlign="center",dt.textBaseline="middle",dt.fillText(G,Et/2,82,Et-40),dt.font="600 30px 'Segoe UI', Arial, sans-serif",dt.fillText("> write a prompt to "+G.toLowerCase(),Et/2,152,Et-40)})})),B=[];m(w,G=>{[2.75,1.45].forEach((j,Z)=>{h(G,3.7,1.24,.14,o("#0a0d1c"),0,j-.62,2),B.push([c(G,new mn(3.55,1.1),k[Z],0,j,2.09,!1),Z])}),h(G,3.7,1.24,.14,o("#0a0d1c"),0,5.18,2),B.push([c(G,new mn(3.55,1.1),k[2],0,5.8,2.09,!1),2])}),M.push(G=>B.forEach(([j,Z])=>j.material=k[(Math.floor(G/2.6)+Z)%3])),y(w,["MINT"],i.pink,3.9,1.1,4.3,1.95),f(w,.05,.07,2.1,o("#aab6dd",.3,.8),0,6.55,0,8);let N=c(w,new Qs(.46,1),new Kn({color:"#ffffff",emissive:i.pink,emissiveIntensity:.7,roughness:.15,metalness:.5,flatShading:!0}),0,8,0,!1);M.push(G=>{N.position.y=7.75+Math.cos(G*.45)*.65,N.rotation.y=G})}),at("library",0,-8,6.6,w=>{let k=o("#b9c3cf",.7);h(w,5.3,.2,5.3,k,0,-.05,0),h(w,5,.2,5,k,0,.15,0),h(w,3.7,2.1,3.7,o("#3d5f62"),0,.35,0),h(w,4.9,.95,4.9,k,0,2.45,0),C(w,4.95,4.95,3.42,i.green),m(w,G=>{vt(G,5,4.2,1.95,.35,2.15,k);for(let j of[-1.05,0,1.05])h(G,.62,1.15,.08,l("#ffdca6",.95),j,.35,1.88),c(G,new js(.31,20,0,Math.PI),l("#ffdca6",.95),j,1.5,1.92,!1)}),y(w,["HYNEST"],i.green,4.6,.75,2.93,2.36);let B=u(w,0,3.42,0);["#d9574a","#e8a83c","#3f9c86","#4a6fd1","#8a5bd0"].forEach((G,j)=>{let Z=u(B,0,j*.5,0,(j%3-1)*.1);h(Z,3,.08,2.5,o(G)),h(Z,3,.08,2.5,o(G),0,.4,0),h(Z,.1,.46,2.5,o(G),-1.46,0,0),h(Z,2.8,.32,2.35,o("#efe6d2",.95),.02,.08,0)});for(let G of[-1.75,1.75])for(let j of[-1.5,1.5])f(w,.07,.07,3,o("#8fa0c8",.35,.8),G,3.42,j,10);let N=u(w);h(N,3.8,.22,3.3,o("#5b6a96",.35,.7)),C(N,3.82,3.32,.1,i.green),M.push(G=>{let j=.78+.22*Math.cos(G*.8);B.scale.y=j,N.position.y=3.44+2.5*j});for(let[G,j,Z]of[[-1.5,2.72,0],[1.6,2.72,0]]){let dt=u(w,G,.1,j,Z),Et=o("#d3dbe6",.4,.4);h(dt,.42,.18,.55,o("#76839f")),h(dt,.3,.3,.45,Et,0,.18,-.02),h(dt,.42,.42,.16,o("#c58d3f",.6),0,.36,.16),h(dt,.26,.26,.18,Et,0,.44,.24);for(let bt of[-.06,.06])h(dt,.05,.05,.02,l(i.green,2.2),bt,.58,.34)}}),at("market",-8,0,8.8,w=>{h(w,5.1,.4,5.1,o("#4a4157"),0,-.05,0);let k=u(w,0,0,0,Math.PI/4),B=Z=>{let dt=new bi;return dt.moveTo(-2.35-Z,1.65+Z),dt.lineTo(-.36-Z,-2.35),dt.absarc(0,-2.35,.36+Z,Math.PI,Math.PI*2,!1),dt.lineTo(2.35+Z,1.65+Z),dt.closePath(),dt},N=(Z,dt,Et,bt)=>{let Ae=c(k,new zi(B(Et),{depth:dt,bevelEnabled:!1,curveSegments:14}),bt,0,Z,0,!bt.isMeshBasicMaterial);Ae.rotation.x=-s},G=x(4,4,"#a98f78",["#ffd89a","#fff0cf","#ffe7b5"]);for(let Z of[G.map,G.emissiveMap])Z.wrapS=Z.wrapT=os,Z.repeat.set(.5,.42);let j=o("#cdb79c",.8);N(.35,1.5,.05,j),N(1.85,.12,.14,j),N(1.97,5.6,0,G),N(5.95,.12,.1,j),N(7.57,.22,.12,j),N(7.79,.3,.3,j),N(8.09,.07,.32,l(i.amber,1.4)),N(8.16,.3,.08,j),h(k,2.3,1.2,.9,l("#ffd595",.9),0,.35,2.5),h(k,2.5,.12,1.1,o("#6d5a48"),0,2.72,2.5);for(let Z=0;Z<7;Z++)h(k,.36,.08,.7,o(Z%2?"#fff1dc":"#2f9d5f"),-1.08+Z*.36,1.5,3.15).rotation.x=.4;["#3f9c86","#e8a83c","#8a5bd0","#d9574a"].forEach((Z,dt)=>{h(k,.42,.28,.34,o("#8a6239"),-.8+dt*.53,.35,3.12),h(k,.35,.1,.27,o(Z),-.8+dt*.53,.61,3.12)}),E(k,["CAT-SR"],i.amber,2.7,.95,0,2.24,3.02)}),at("shield",-8,8,8,w=>{let k=o("#6fc0a6",.55,.25),B=o("#4f9683",.6,.25);h(w,5.1,.4,5.1,o("#33506a"),0,-.05,0),h(w,2.7,.5,2.7,o("#a99c88",.9),0,.35,0),f(w,.95,1.2,1.5,o("#bdb09b",.9),0,.85,0,4).rotation.y=Math.PI/4;let N=u(w,0,2.35,0,Math.PI/4);f(N,.42,.78,2.1,k,0,0,0,9);for(let bt=0;bt<9;bt++)h(N,.09,2,.09,B,Math.cos(bt*.698)*.6,0,Math.sin(bt*.698)*.6).rotation.set(Math.sin(bt*.698)*-.16,0,Math.cos(bt*.698)*.16);h(N,.95,.42,.55,k,0,1.95,0),d(N,.29,k,0,2.66,0).castShadow=!0,h(N,.34,.08,.04,l(i.cyan,2),0,2.66,.27),f(N,.34,.31,.12,B,0,2.83,0,18);for(let bt=0;bt<7;bt++){let Ae=bt/6*Math.PI,de=h(N,.05,.42,.05,l(i.cyan,1.4),Math.cos(Ae)*.42,2.86+Math.sin(Ae)*.2,0);de.rotation.z=Ae-s}let G=h(N,.2,1.3,.2,k,.55,2.2,0);G.rotation.z=-.16,f(N,.24,.1,.3,o("#d6a94a",.3,.8),.68,3.45,0,12);let j=c(N,new zr(.19,.6,10),l(i.amber,2),.68,4.02,0,!1);h(N,.42,.68,.1,l("#5fd8ff",.9),-.5,1.35,.42).rotation.set(-.2,.3,.15);let dt=c(w,new Qs(2.75,2),new Oe({color:i.cyan,wireframe:!0,transparent:!0,opacity:.16}),0,3.3,0,!1);dt.scale.y=1.32;let Et=[0,1,2].map(()=>c(w,new Zr(.16),l(i.red,2.2),0,0,0,!1));M.push(bt=>{j.scale.set(1,1+Math.sin(bt*9)*.12,1),dt.rotation.y=bt*.12,dt.material.opacity=.16+.06*Math.sin(bt*2),Et.forEach((Ae,de)=>{let hn=bt*.35+de/3,Nn=Math.abs(hn%1-.5),di=de*2.1+Math.floor(hn)*1.3;Ae.position.set(Math.cos(di)*(2.8+Nn*3),3.6+Nn*2,Math.sin(di)*(2.8+Nn*3))})}),y(w,["ADAPTIVE DEFENSE"],i.cyan,3.9,.9,.85,2.5)}),at("cinema",0,8,6,w=>{h(w,5.1,.4,5.1,o("#43376f"),0,-.05,0),h(w,4.3,3.3,4.3,o("#3a2d6b"),0,.35,0),h(w,4.6,.22,4.6,o("#251c4c"),0,3.65,0),C(w,4.64,4.64,3.87,i.violet),m(w,j=>{for(let Z of[-.85,0,.85])h(j,.68,1.25,.1,l("#ffd3f0",.85),Z,.36,2.17);h(j,3.9,.26,1,o("#5a48a0"),0,1.83,2.55),[i.red,"#4f8dff",i.red].forEach((Z,dt)=>h(j,4.62,.07,.07,l(Z,1.8),0,3.28+dt*.13,2.2)),h(j,4,.06,.05,l(i.red,1.9),0,1.86,3.06);for(let Z of[-1.3,-.43,.43,1.3])h(j,.16,1.5,.1,o("#c9b7f0",.6),Z,.36,2.2);for(let Z=0;Z<12;Z++)d(j,.075,l(Z%2?i.amber:i.pink,2),-1.8+Z*.327,1.95,3.08)}),y(w,["FEDHYPERGNN"],i.violet,3.9,.95,2.66,2.15);let k=u(w,2.25,0,2.25,Math.PI/4),B=_(128,768,(j,Z,dt)=>{j.fillStyle="#c81f55",j.fillRect(0,0,Z,dt),j.strokeStyle="#ffcf5c",j.lineWidth=10,j.strokeRect(8,8,Z-16,dt-16),j.fillStyle="#fff3cf",j.font="800 84px 'Segoe UI', Arial, sans-serif",j.textAlign="center",j.textBaseline="middle",["R","A","D","I","O","","C","I","T","Y"].forEach((Et,bt)=>j.fillText(Et,Z/2,58+bt*74-(bt>5?32:0)))});h(k,.68,3.75,.2,o("#7a1236"),0,2.4,.25),c(k,new mn(.62,3.65),new Oe({map:B,color:"#e8e0e4"}),0,4.28,.37,!1);let N=u(w,-.7,4.85,-.7,Math.PI/4),G=u(N);c(G,new Ei(.85,.09,8,36),l(i.violet,1.7),0,0,0,!1);for(let j=0;j<5;j++)c(G,new Ei(.2,.05,6,18),l(i.pink,1.7),Math.cos(j*1.2566)*.48,Math.sin(j*1.2566)*.48,0,!1);M.push(j=>G.rotation.z=j*.6)}),at("work",8,8,4.4,w=>{h(w,5.1,.4,5.1,o("#2b5862"),0,-.05,0);let k=o("#e8f1f4",.6);h(w,4.3,.75,4.3,k,0,.35,0);for(let N=0;N<4;N++){let G=1.35+N*.2;f(w,G+.12,G,.38,k,0,1.15+N*.48,0,44),f(w,G-.05,G-.05,.1,l(i.green,.45),0,1.53+N*.48,0,44)}d(w,.55,new Kn({color:"#c7f7ff",transparent:!0,opacity:.5,roughness:.1}),0,3.05,0),d(w,.2,l(i.cyan,1.4),0,3.2,0);let B=c(w,new Ei(1.5,.07,10,56),l(i.green,1.9),0,3.6,0,!1);B.rotation.x=s,M.push(N=>{B.position.y=3.65+Math.sin(N*1.4)*.28,B.scale.setScalar(1+.05*Math.sin(N*2.8))}),y(w,["PROJECTS"],i.green,3.2,.85,.78,2.2)}),at("about",0,0,10,w=>{let k=o("#d9d6cb",.7),B="#9fd4ff",N=(G,j,Z,dt)=>{let Et=u(w,G,-.05,j,G+j);Et.scale.setScalar(Z),f(Et,.07,.13,1.1,o("#7a5a44",.9),0,0,0,8);let bt=[[0,1.2,0],[-.5,1.65,.2],[.5,1.6,-.15],[.1,1.75,.5],[-.1,1.7,-.5],[-.3,2.2,.05],[.35,2.15,.15],[0,2.6,0]].map(de=>new I(...de));bt.forEach(de=>d(Et,.13,l(dt,1.3),de.x,de.y,de.z));let Ae=[];bt.forEach((de,hn)=>bt.forEach((Nn,di)=>di>hn&&de.distanceTo(Nn)<.95&&Ae.push(de,Nn))),Et.add(new Oi(new Ce().setFromPoints(Ae),new yi({color:dt,transparent:!0,opacity:.7})))};for(let[G,j,Z]of[[-2.45,2.45,.8],[2.45,-2.45,.8],[-2.45,-2.45,.9]])N(G,j,Z,i.green);for(let G=0;G<4;G++)h(w,5.3-G*.32,.17,5.3-G*.32,k,0,-.05+G*.17,0);h(w,3.3,2.3,3.3,o("#c9c5b8",.8),0,.62,0),m(w,G=>{h(G,1,1.5,.05,l("#ffd89a",.9),0,.65,1.66),vt(G,7,3.5,1.95,.63,1.98,k)}),h(w,4.35,.75,4.35,k,0,2.58,0),C(w,4.4,4.4,3.36,B),m(w,G=>E(G,["COLUMBIA UNIVERSITY"],B,4.1,.62,0,2.95,2.36,"#0c2340")),h(w,3.3,.7,3.3,k,0,3.33,0),f(w,1.45,1.55,.75,k,0,4.03,0,8),f(w,1.5,1.5,.08,l(B,1.3),0,4.76,0,40),c(w,new Mi(1.4,36,14,0,Math.PI*2,0,s),o("#a9c3c0",.5,.3),0,4.84,0)});let nt={vault:[["BROAD ST","WALL ST"],["BROAD ST","EXCHANGE PL"]],mint:[["BROADWAY","W 42 ST"],["7 AV","W 42 ST"]],library:[["5 AV","W 42 ST"],["5 AV","W 40 ST"]],skills:[["5 AV","W 34 ST"],["5 AV","W 33 ST"]],market:[["5 AV","E 23 ST"],["BROADWAY","E 23 ST"]],shield:[["LIBERTY ISLAND","NY HARBOR"],["LIBERTY ISLAND","NY HARBOR"]],cinema:[["6 AV","W 50 ST"],["6 AV","W 51 ST"]],work:[["5 AV","E 89 ST"],["5 AV","E 88 ST"]],about:[["BROADWAY","W 116 ST"],["AMSTERDAM AV","W 116 ST"]]},Ct=w=>{let k=.75+w.length*.15,B=_(k*160,80,(N,G,j)=>{N.fillStyle="#0a7a4b",N.fillRect(0,0,G,j),N.strokeStyle=N.fillStyle="#f4fff9",N.lineWidth=3,N.strokeRect(5,5,G-10,j-10),N.font="700 46px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",N.textAlign="center",N.textBaseline="middle",N.fillText(w,G/2,j/2+3,G-26)});return{width:k,face:new Oe({map:B,toneMapped:!1})}},kt={},st=w=>kt[w]||=Ct(w),ot=(w,{width:k,face:B},N)=>{h(w,k+.05,.53,.05,o("#0a5a38"),0,N-.265,.1),c(w,new mn(k,.48),B,0,N,.135,!1)},ht=[];for(let[w,[k,B]]of Object.entries(nt)){let{x:N,z:G}=Q[w].g.position;for(let[j,Z,dt,Et]of[[-5.32,2.68,k,!0],[2.68,-5.32,B,!0],[-2.75,2.75,k,!1]]){let bt=u(t,N+j,0,G+Z);f(bt,.06,.08,3.2,o("#8b95ad",.4,.7),0,-.05,0,10),ot(bt,st(dt[1]),2.35),ot(u(bt,0,0,0,s),st(dt[0]),2.92),bt.userData={size:0,id:w,far:Et},ht.push(bt)}}let Wt=(w,k)=>{let B=w*2,N=(k%(B*4)+B*4)%(B*4),G=Math.floor(N/B),j=N-G*B-w;return[[j,w,s],[w,-j,Math.PI],[-j,-w,-s],[-w,j,0]][G]},Nt=()=>{let w=u(t),k=o("#ffc21a",.35,.2);h(w,.66,.26,1.35,k,0,.1,0),h(w,.56,.26,.68,o("#11182e",.2,.5),0,.36,-.06),h(w,.58,.05,.62,k,0,.62,-.06),h(w,.32,.1,.12,l("#fff3b8",1.3),0,.67,.1),f(w,.09,.09,.13,l(i.cyan,1.7),0,.67,-.16,12);for(let N of[-.22,.22]){h(w,.14,.09,.03,l(i.white,1.8),N,.2,.68),h(w,.14,.08,.03,l(i.red,1.6),N,.2,-.68);for(let G of[-.42,.42])h(w,.12,.22,.26,o("#0a0c16"),N*1.36,-.05,G)}let B=c(w,new Zs(.75,.8,32),new Oe({color:i.cyan,transparent:!0,side:kn}),0,.02,0,!1);return B.rotation.x=-s,M.push(N=>{let G=N*.7%1;B.scale.setScalar(.6+G*.9),B.material.opacity=.7*(1-G)}),w},Gt=[[4.5,0,2.2],[4.5,18,2.2],[3.5,5,-1.9],[12.5,0,2.8],[12.5,34,2.8],[12.5,70,2.8],[11.5,20,-2.4],[11.5,60,-2.4]].map(([w,k,B])=>({m:Nt(),r:w,o:k,v:B}));M.push(w=>Gt.forEach(({m:k,r:B,o:N,v:G})=>{let[j,Z,dt]=Wt(B,w*G+N);k.position.set(j,0,Z),k.rotation.y=dt+(G<0?Math.PI:0)}));let Jt=[i.cyan,i.pink].map(w=>{let k=u(t);h(k,.5,.16,.5,o("#dfe5f7",.4,.4)),h(k,.42,.3,.42,o("#c98d4c"),0,-.34,0);for(let B of[-.42,.42])for(let N of[-.42,.42])f(k,.22,.22,.03,l(w,1.1),B,.14,N,16);return k});M.push(w=>Jt.forEach((k,B)=>{let N=w*(B?-.17:.22)+B*2,G=B?6:12;k.position.set(Math.cos(N)*G,8.6+B*2.6+Math.sin(w*1.1+B)*.4,Math.sin(N)*G),k.rotation.y=-N}));let et=new Float32Array(420*3);for(let w=0;w<420;w++){let k=g()*6.283,B=30+g()*70;et.set([Math.cos(k)*B,-18+g()*62,Math.sin(k)*B],w*3)}t.add(new Fr(new Ce().setAttribute("position",new Tn(et,3)),new Xs({color:"#7d92dd",size:.22,transparent:!0,opacity:.75})));let At=6,gt=["home","story","lead"],yt=["home","story","psg","lead","uni","me","vault","mint","library","skills","market","shield","cinema","work","about"],_t=yt.length-1,jt={home:["","Salem"],story:["","How I was drawn to AI"],psg:["","PSG College of Technology"],lead:["","Leading at PSG"],uni:["","Columbia University"],me:["","About me"],vault:["New York Stock Exchange","Privacy"],mint:["Times Square","Language models"],library:["New York Public Library","Compression"],skills:["Empire State Building","Skills"],market:["Flatiron Building","Recommendation"],shield:["Statue of Liberty","Security"],cinema:["Radio City Music Hall","Private recommendation"],work:["Guggenheim Museum","Projects"],about:["Low Library, Columbia","Contact"]},Ot=w=>document.getElementById(w),Yt=new Jl(e,Mn);Yt.enableDamping=!0,Yt.enablePan=!1,Yt.enableZoom=!1,Yt.minPolarAngle=.75,Yt.minAzimuthAngle=Math.PI/4-.75,Yt.maxAzimuthAngle=Math.PI/4+.75,Mn.style.touchAction="pan-y";let he=new Ql(Un),_e=new Zl(t,e);he.addPass(_e),he.addPass(new hr(new rt(256,256),.32,.55,.9)),he.addPass(new $l);let D=1,Me=1,Zt=-1,pe=!1,ut=null,Te=new rt,Kt=()=>yt[Math.max(At,Zt)],qt=If(Dn,Un,Pi),T="globe",v=0,q=!1;function ft(){let w=D>640,k=Kt(),B=Q[k],N={to:new I,pos:new I,fov:32,shift:new rt(w?Math.min(210,D*.16):0,w?0:Me*.21)};if(pe&&Zt===_t){let G=Math.max(50,16.5/(Math.tan(gn.degToRad(16))*e.aspect));N.to.set(0,2.3,0),N.pos.set(1,.78,1).setLength(G).add(N.to),t.fog.near=G+15,t.fog.far=G+90,w&&(N.shift.x*=.62)}else if(pe){N.to.set(B.g.position.x,B.height*.42,B.g.position.z);let G=k==="skills"?[.42,.72,1]:k==="market"||k==="library"?[.5,.6,1]:[1,.5,1];N.pos.set(...G).setLength((B.height*1.5+13)*(w?1:1.55)).add(N.to)}else{let G=w?Math.max(13.5,B.height*1.55):Math.max(17,B.height*2.3);N.fov=50,N.to.set(B.g.position.x,B.height*.47,B.g.position.z),N.pos.set(.7,0,1).setLength(G).add(N.to).setY(2.7)}return N}let lt=({position:w,userData:k})=>(k.far?!pe&&Zt>=At&&k.id===Kt():pe)&&w.distanceTo(e.position)>7;function St(w){Yt.target.copy(w.to),e.position.copy(w.pos),e.fov=w.fov,Te.copy(w.shift),e.setViewOffset(D,Me,Te.x,Te.y,D,Me),e.lookAt(w.to),Yt.maxPolarAngle=Math.max(1.38,Math.acos((w.pos.y-w.to.y)/w.pos.distanceTo(w.to))+.01),Yt.enabled=T==="city"}function wt(){D=Dn.clientWidth,Me=Dn.clientHeight;let w=Math.min(devicePixelRatio||1,1.75);Un.setPixelRatio(w),Un.setSize(D,Me,!1),he.setPixelRatio(w),he.setSize(D,Me),e.aspect=D/Me,qt.resize(D,Me,w),ut?ut.v=ft():St(ft())}let it=yt.map((w,k)=>{let B=document.createElement("button");return B.type="button",B.className="dot",B.setAttribute("aria-label",`Stop ${k+1}: ${jt[w][1]}`),B.addEventListener("click",()=>$(k)),Ot("dots").append(B),B});function $(w){if(w>_t&&(pe=!1,w=0),w<0||w===Zt)return;Zt=w,w===_t&&(pe=!0);let k=yt[w],B=k==="me"||k==="skills"?`<h3>${jt[k][1]}</h3>`:"";mt(),Lf.innerHTML=B,ue(null),Lf.append(...document.querySelector(`main [data-stop="${k==="me"?"about":k==="about"?"contact":k}"]`).cloneNode(!0).childNodes),Zi.hidden=!0,Dn.classList.add("open"),gt.includes(k)?Mt(""):Mt(jt[k][1]),Ot("count").textContent=`${w+1} of ${_t+1}`,Ot("back").disabled=w===0,Ot("next").textContent=w===_t?"Start again":"Next",it.forEach((N,G)=>G===w?N.setAttribute("aria-current","step"):N.removeAttribute("aria-current")),w<At?(ut=null,Yt.enabled=!1,tt("globe",()=>gt.includes(k)?qt.show(k,Tt):qt.to(k,Tt))):T==="city"?xt():(qt.to("dive"),tt("city",xt))}function Mt(w){Ot("chapter").classList.toggle("on",!!w&&!Pi),w&&(Ot("topic").textContent=w)}let Ft=document.createElement("canvas");Ft.className="snap",Ft.setAttribute("aria-hidden","true"),Mn.after(Ft);function P(){he.render(),Ft.width=Mn.width,Ft.height=Mn.height,Ft.getContext("2d").drawImage(Mn,0,0),Ft.classList.add("on"),Ft.offsetWidth,Ft.classList.remove("on")}function tt(w,k){clearTimeout(v);let B=()=>{T!==w&&(Pi||P(),T=w,qt.hide(),w==="city"&&St(ft())),k(w)};if(T===w||w==="globe"||Pi)return B();v=setTimeout(B,1150)}function mt(){if(Zi.hidden||Pi)return;let w=Zi.cloneNode(!0);for(let k of["id","role","aria-live","aria-label","tabindex"])w.removeAttribute(k);w.setAttribute("aria-hidden","true"),w.inert=!0,w.classList.add("leaving"),Zi.after(w),w.scrollTop=Zi.scrollTop,setTimeout(()=>w.remove(),400)}function xt(w){let k=Kt(),B=!!w,N=ft(),G=e.position.distanceTo(N.pos),j=B?1:gn.clamp(G/4.2,1.6,3);ut={t:Pi?1:0,time:j,from:Yt.target.clone(),a:e.position.clone(),f0:e.fov,s0:Te.clone(),v:N,walk:!pe&&!B},Yt.enabled=!1,yt.slice(At).forEach((Z,dt)=>{let Et=Q[Z],bt=pe||Z===k;bt&&!Et.want&&(Et.wait=Pi?0:pe?j*.35+dt*.12:j*.55),bt||(Et.wait=0),Et.want=bt})}function Tt(){ut&&St(ut.v),ut=null,Ot("chapter").classList.remove("on"),Zi.hidden=!1,Zi.scrollTop=0,Dn.contains(document.activeElement)||Zi.focus({preventScroll:!0})}Ot("back").disabled=!0,Ot("next").addEventListener("click",()=>qt.skip()||$(Zt+1)),Ot("back").addEventListener("click",()=>$(Zt-1)),Dn.addEventListener("keydown",w=>{w.key==="ArrowRight"&&Zt<_t&&(qt.skip()||$(Zt+1)),w.key==="ArrowLeft"&&$(Zt-1)});let Dt=new la,te=new rt,pt=w=>{let k=Mn.getBoundingClientRect();te.set((w.clientX-k.left)/k.width*2-1,-((w.clientY-k.top)/k.height)*2+1),Dt.setFromCamera(te,e);let B=Dt.intersectObjects(Object.values(Q).filter(N=>N.want).map(N=>N.hit),!1);return B.length?B[0].object.userData.stop:null},le=null,zt=null,Pt=null;function ue(w,k){Pt=w;let B=Ot("spot");if(B.hidden=!w,!w)return;B.textContent=jt[w][0];let N=Dn.getBoundingClientRect(),G=Math.min(k.clientX-N.left+16,D-B.offsetWidth-8),j=Math.max(k.clientY-N.top-B.offsetHeight-10,8);B.style.transform=`translate(${G}px,${j}px)`}Mn.addEventListener("pointerdown",w=>le=Dn.classList.contains("loading")?null:[w.clientX,w.clientY]),Mn.addEventListener("pointerup",w=>{if(ut||!le||Math.hypot(w.clientX-le[0],w.clientY-le[1])>7)return;if(Zt<0)return $(0);if(T==="globe")return;let k=pt(w);k&&$(pe?yt.indexOf(k):Zt+1)}),Mn.addEventListener("pointerdown",w=>zt=T==="globe"?[w.clientX,w.clientY]:null);for(let w of["pointerup","pointercancel"])addEventListener(w,()=>zt=null);Mn.addEventListener("pointermove",w=>{zt&&(qt.turn(w.clientX-zt[0],w.clientY-zt[1]),zt=[w.clientX,w.clientY]),w.pointerType==="mouse"&&(ue(ut||T==="globe"?null:pt(w),w),Mn.classList.toggle("over",!!Pt||Zt<0))}),Mn.addEventListener("pointerleave",()=>ue(null));let De=!0,xn=0,pr=0;for(let w of Object.values(Q))Object.assign(w,{pop:0,wait:0,want:!1});t.fog.near=60,wt(),new IntersectionObserver(([w])=>De=w.isIntersecting).observe(Dn),new ResizeObserver(wt).observe(Dn);let Ss=w=>w*w*(3-2*w),ac=w=>1+2.7*Math.pow(w-1,3)+1.7*Math.pow(w-1,2);Un.setAnimationLoop(w=>{let k=Math.min(.05,(w-xn)/1e3);if(xn=w,!(!De||document.hidden||document.querySelector("dialog[open]"))){if(Pi||(pr+=k),_e.scene=T==="globe"?qt.scene:t,_e.camera=T==="globe"?qt.camera:e,T==="globe"){!q&&!Dn.classList.contains("loading")&&(q=!0,Zt<0&&qt.to("name",()=>Un.compileAsync(t,e))),qt.frame(k),he.render(),Dn.dataset.ready="true";return}M.forEach(B=>B(pr+4));for(let[B,N]of Object.entries(Q)){N.wait>0?N.wait-=k:N.pop=Pi?+N.want:gn.clamp(N.pop+(N.want?k/.75:-k/.4),0,1);let G=N.want?ac(N.pop):N.pop*N.pop;N.g.visible=G>.01,N.g.scale.set(.7+.3*G,Math.max(.01,G),.7+.3*G),N.lift+=((B===Pt||Zt>=At&&Zt<_t&&B===Kt()?1:0)-N.lift)*Math.min(1,k*9),N.ring.material.opacity=N.lift}for(let B of ht){let N=B.userData;N.size+=((lt(B)?1:0)-N.size)*Math.min(1,k*7),B.visible=N.size>.02,B.scale.setScalar(Math.max(.01,N.size))}if(ut){let{v:B}=ut;ut.t=Math.min(1,ut.t+k/ut.time);let N=Ss(ut.t);Yt.target.lerpVectors(ut.from,B.to,Ss(Math.min(1,ut.t*1.35))),e.position.lerpVectors(ut.a,B.pos,N),ut.walk&&(e.position.y+=Math.sin(ut.t*ut.time*9)*.06*Math.sin(ut.t*Math.PI)),e.fov=gn.lerp(ut.f0,B.fov,N),Te.lerpVectors(ut.s0,B.shift,N),e.setViewOffset(D,Me,Te.x,Te.y,D,Me),e.lookAt(Yt.target),ut.t===1&&Tt()}else Yt.update();he.render(),Dn.dataset.ready="true"}})}});v_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
