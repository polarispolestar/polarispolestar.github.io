(()=>{var ze=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Nf=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function Ff(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Of(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function md(){let i=Rr("canvas");return i.style.display="block",i}function Ir(...i){let t="THREE."+i.shift();Vs?Vs("log",t,...i):console.log(t,...i)}function gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ee(...i){i=gd(i);let t="THREE."+i.shift();if(Vs)Vs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=gd(i);let t="THREE."+i.shift();if(Vs)Vs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function si(...i){let t=i.join(" ");t in jh||(jh[t]=!0,ee(...i))}function Ad(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ii(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function mh(i,t){return(i%t+t)%t}function kf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function zf(i,t,e){return i!==t?(e-i)/(t-i):0}function br(i,t,e){return(1-e)*i+e*t}function Hf(i,t,e,n){return br(i,t,1-Math.exp(-e*n))}function Vf(i,t=1){return t-Math.abs(mh(i,t*2)-t)}function Gf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Wf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Xf(i,t){return i+Math.random()*(t-i)}function jf(i){return i*(.5-Math.random())}function Jf(i){i!==void 0&&(Jh=i);let t=Jh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Yf(i){return i*Sr}function Qf(i){return i*Gs}function Kf(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function $f(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ea(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Zf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),d=r((t-n)/2),u=a((t-n)/2),f=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*d,l*u,o*c);break;case"YZY":i.set(l*u,o*h,l*d,o*c);break;case"ZXZ":i.set(l*d,l*u,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*f,o*h,o*c);break;default:ee("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ah(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function tp(){let i={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ye&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ye&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ri?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tr]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:Qh,fromXYZ:Kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:ye,toXYZ:Qh,fromXYZ:Kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}function xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}function Ac(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function Ec(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function au(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Ap(i,t,e,n,s,r,a,o){let l;if(t.side===Ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ji,o),l===null)return null;eo.copy(o),eo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(eo);return c<e.near||c>e.far?null:{distance:c,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ja),i.getVertexAttribute("position",l,Ya),i.getVertexAttribute("position",c,Qa);let h=Ap(i,t,e,n,Ja,Ya,Qa,du);if(h){let d=new I;Dr.getBarycoord(du,Ja,Ya,Qa,d),s&&(i.getVertexAttribute("uv",o,Ka),i.getVertexAttribute("uv",l,$a),i.getVertexAttribute("uv",c,Za),h.uv=new rt().addScaledVector(Ka,d.x).addScaledVector($a,d.y).addScaledVector(Za,d.z)),r&&(i.getVertexAttribute("uv1",o,Ka),i.getVertexAttribute("uv1",l,$a),i.getVertexAttribute("uv1",c,Za),h.uv1=new rt().addScaledVector(Ka,d.x).addScaledVector($a,d.y).addScaledVector(Za,d.z)),a&&(i.getVertexAttribute("normal",o,cu),i.getVertexAttribute("normal",l,hu),i.getVertexAttribute("normal",c,uu),h.normal=new I().addScaledVector(cu,d.x).addScaledVector(hu,d.y).addScaledVector(uu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new I,materialIndex:0};Dr.getNormal(Ja,Ya,Qa,u.normal),h.face=u,h.barycoord=d}return h}function ro(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Do.fromBufferAttribute(o,s),Uo.fromBufferAttribute(o,r),e.distanceSqToSegment(Do,Uo,Pc,mu)>n)return;Pc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Pc);if(!(c<t.near||c>t.far))return{distance:c,point:mu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function xu(i,t,e,n,s,r,a){let o=Hc.distanceSqToPoint(i);if(o<e){let l=new I;Hc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function _h(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,d){let u=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+d)+(l-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function Su(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function xp(i,t){let e=1-i;return e*e*t}function vp(i,t){return 2*(1-i)*i*t}function yp(i,t){return i*i*t}function Mr(i,t,e,n){return xp(i,t)+vp(i,e)+yp(i,n)}function Sp(i,t){let e=1-i;return e*e*e*t}function bp(i,t){let e=1-i;return 3*e*e*i*t}function Mp(i,t){return 3*(1-i)*i*i*t}function Ep(i,t){return i*i*i*t}function Er(i,t,e,n,s){return Sp(i,t)+bp(i,e)+Mp(i,n)+Ep(i,s)}function wp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=vd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,d=l;for(let u=e;u<s;u+=e){let f=i[u],g=i[u+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>d&&(d=g)}c=Math.max(h-o,d-l),c=c!==0?32767/c:0}return Jr(r,a,e,o,l,c,0),a}function vd(i,t,e,n,s){let r;if(s===Vp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=bu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=bu(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(Qr(r),r=r.next),r}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ks(e,e.next)||Ue(e.prev,e,e.next)===0)){if(Qr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Cp(i,n,s,r):Tp(i)){t.push(l.i,i.i,c.i),Qr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Rp(ds(i),t),Jr(i,t,e,n,s,r,2)):a===2&&Ip(i,t,e,n,s,r):Jr(ds(i),t,e,n,s,r,1);break}}}function Tp(i){let t=i.prev,e=i,n=i.next;if(Ue(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),d=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&yr(s,o,r,l,a,c,g.x,g.y)&&Ue(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Cp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,l,c),g=Math.min(h,d,u),_=Math.max(o,l,c),p=Math.max(h,d,u),m=Vc(f,g,t,e,n),y=Vc(_,p,t,e,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=y;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&yr(o,h,l,d,c,u,E.x,E.y)&&Ue(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&yr(o,h,l,d,c,u,v.x,v.y)&&Ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=_&&E.y>=g&&E.y<=p&&E!==s&&E!==a&&yr(o,h,l,d,c,u,E.x,E.y)&&Ue(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&yr(o,h,l,d,c,u,v.x,v.y)&&Ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Rp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ks(n,s)&&Sd(n,e,e.next,s)&&Yr(n,s)&&Yr(s,n)&&(t.push(n.i,e.i,s.i),Qr(e),Qr(e.next),e=i=s),e=e.next}while(e!==i);return ds(e)}function Ip(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&kp(a,o)){let l=bd(a,o);a=ds(a,a.next),l=ds(l,l.next),Jr(a,t,e,n,s,r,0),Jr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=vd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Op(c))}s.sort(Lp);for(let r=0;r<s.length;r++)e=Dp(s[r],e);return e}function Lp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dp(i,t){let e=Up(i,t);if(!e)return t;let n=bd(e,i);return ds(n,n.next),ds(e,e.next)}function Up(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,e))return e;do{if(Ks(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>r&&(r=d,a=e.x<e.next.x?e:e.next,d===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&yd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let d=Math.abs(s-e.y)/(n-e.x);Yr(e,i)&&(d<h||d===h&&(e.x>a.x||e.x===a.x&&Np(a,e)))&&(a=e,h=d)}e=e.next}while(e!==o);return a}function Np(i,t){return Ue(i.prev,i,t.prev)<0&&Ue(t.next,i,i.next)<0}function Fp(i,t,e,n){let s=i;do s.z===0&&(s.z=Vc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Bp(s)}function Bp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Vc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Op(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function yd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&yd(i,t,e,n,s,r,a,o)}function kp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zp(i,t)&&(Yr(i,t)&&Yr(t,i)&&Hp(i,t)&&(Ue(i.prev,i,t.prev)||Ue(i,t.prev,t))||Ks(i,t)&&Ue(i.prev,i,i.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ks(i,t){return i.x===t.x&&i.y===t.y}function Sd(i,t,e,n){let s=co(Ue(i,t,e)),r=co(Ue(i,t,n)),a=co(Ue(e,n,i)),o=co(Ue(e,n,t));return!!(s!==r&&a!==o||s===0&&lo(i,e,t)||r===0&&lo(i,n,t)||a===0&&lo(e,i,n)||o===0&&lo(e,t,n))}function lo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function co(i){return i>0?1:i<0?-1:0}function zp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Sd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Yr(i,t){return Ue(i.prev,i,i.next)<0?Ue(i,t,i.next)>=0&&Ue(i,i.prev,t)>=0:Ue(i,t,i.prev)<0||Ue(i,i.next,t)<0}function Hp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function bd(i,t){let e=Gc(i.i,i.x,i.y),n=Gc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bu(i,t,e,n){let s=Gc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Gc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function Mu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Eu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function Wp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function wu(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function vs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function un(i){let t={};for(let e=0;e<i.length;e++){let n=vs(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ho(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Md(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Jp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Yp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Md(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Jp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function Cu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function Qp(){this._document.hidden===!1&&this.reset()}function Nu(i,t){return i.distance-t.distance}function jc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)jc(r[a],t,e,!0)}}function Sh(i,t,e,n){let s=om(n);switch(e){case oh:return i*t;case ch:return i*t/s.components*s.byteLength;case rl:return i*t/s.components*s.byteLength;case Qi:return i*t*2/s.components*s.byteLength;case al:return i*t*2/s.components*s.byteLength;case lh:return i*t*3/s.components*s.byteLength;case $n:return i*t*4/s.components*s.byteLength;case ol:return i*t*4/s.components*s.byteLength;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:case ul:return Math.max(i,16)*Math.max(t,8)/4;case ll:case hl:return Math.max(i,8)*Math.max(t,8)/2;case dl:case fl:case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pl:case ba:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ll:case Dl:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ma:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case xn:case ih:return{byteLength:1,components:1};case rr:case sh:case tn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Kn:case nl:case kn:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var Xi,ji,Bu,Yc,Ou,ps,ku,ir,Ji,Ze,On,Ti,sr,ms,Qc,Kc,zu,gs,Hu,Vu,Gu,Wu,qu,Xu,ju,Ju,$c,Zc,Yu,Qu,Ku,$u,Zu,td,ed,nd,id,_o,xo,vo,zs,yo,So,bo,Mo,th,sd,rd,oi,ua,da,fa,As,pa,ma,ga,eh,Ci,Yi,Aa,_a,ls,ii,Eo,Ne,el,nh,$e,ad,_s,xn,ih,sh,rr,nl,Kn,kn,tn,il,sl,xs,rh,ah,oh,lh,$n,ri,li,ch,rl,Qi,al,ol,xa,va,ya,Sa,ll,cl,hl,ul,dl,fl,pl,ml,gl,ba,Al,_l,xl,vl,yl,Sl,bl,Ml,El,wl,Tl,Cl,Rl,Il,Pl,Ll,Dl,Ul,Nl,Fl,Ma,Bl,wr,wo,go,Bc,Oc,kc,zc,od,Ol,ld,Ri,pn,Tr,Cr,ye,Ao,cd,hd,ud,dd,hh,fd,pd,uh,dh,fh,ph,Fn,Hs,Bf,jh,Vs,_d,Jn,on,Jh,Sr,Gs,An,rt,Tn,I,hc,Yh,le,uc,Qh,Kh,Ae,Ms,To,ep,Ws,np,fc,mn,be,Co,We,Pr,Ro,Se,Es,Gn,ip,sp,Ui,Ba,Mn,$h,Zh,vi,qs,rp,tu,ws,pi,Oa,gr,ap,op,eu,nu,iu,su,lp,Ts,pc,mc,gc,hn,jn,cp,Xs,xd,Wn,ns,ne,ln,Lr,cs,qn,mi,_c,gi,Cs,Rs,ru,xc,vc,yc,Sc,bc,Mc,Dr,Cn,Ai,Xn,ka,Is,Ps,Ls,Ni,Fi,is,Ar,za,Ha,ss,hp,Ve,Va,up,wn,Ur,Nr,oe,dp,_r,wc,Bn,fp,Nn,Tc,Ds,En,xr,ei,Ga,Wa,Ce,Io,fn,Yn,Cc,pp,mp,cn,gp,ai,_i,Rc,qa,Xa,yi,Oe,ou,rs,ja,lu,Ja,Ya,Qa,cu,hu,uu,Ka,$a,Za,Ic,to,du,eo,He,Po,as,_p,io,Oi,fu,Lo,Si,Do,Uo,pu,vr,so,Pc,mu,No,gu,Au,ki,js,_u,Hc,ao,oo,Fr,Br,hs,bi,Or,kr,zi,Js,us,zr,Hr,Rn,Ys,Fo,vu,yu,Lc,Dc,Uc,Qs,Vr,Bo,Gr,Oo,Wr,qr,Xr,ko,zo,jr,Mi,Wc,os,Hi,Gp,$s,Kr,$r,gn,Zs,Ei,wi,Zr,ta,zn,Xp,jp,Fe,tr,Qn,Ho,Vo,Vi,Go,Wo,qo,Xo,In,Gi,jo,Jo,Yo,ea,Wi,Qo,Ko,Ed,$o,na,ia,Nc,Iu,Pu,Zo,uo,fo,ni,sa,Bi,Lu,Du,Ke,fs,qc,ra,aa,qi,Ns,Fs,er,tl,oa,vh,Kp,yh,$p,Zp,tm,em,nm,im,sm,po,Xc,Le,w_,Uu,la,nr,Jc,Fu,mo,Bs,Os,Fc,rm,am,ca,ha,bh=ze(()=>{Xi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ji={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Bu=0,Yc=1,Ou=2,ps=1,ku=2,ir=3,Ji=0,Ze=1,On=2,Ti=0,sr=1,ms=2,Qc=3,Kc=4,zu=5,gs=100,Hu=101,Vu=102,Gu=103,Wu=104,qu=200,Xu=201,ju=202,Ju=203,$c=204,Zc=205,Yu=206,Qu=207,Ku=208,$u=209,Zu=210,td=211,ed=212,nd=213,id=214,_o=0,xo=1,vo=2,zs=3,yo=4,So=5,bo=6,Mo=7,th=0,sd=1,rd=2,oi=0,ua=1,da=2,fa=3,As=4,pa=5,ma=6,ga=7,eh=300,Ci=301,Yi=302,Aa=303,_a=304,ls=1e3,ii=1001,Eo=1002,Ne=1003,el=1004,nh=1005,$e=1006,ad=1007,_s=1008,xn=1009,ih=1010,sh=1011,rr=1012,nl=1013,Kn=1014,kn=1015,tn=1016,il=1017,sl=1018,xs=1020,rh=35902,ah=35899,oh=1021,lh=1022,$n=1023,ri=1026,li=1027,ch=1028,rl=1029,Qi=1030,al=1031,ol=1033,xa=33776,va=33777,ya=33778,Sa=33779,ll=35840,cl=35841,hl=35842,ul=35843,dl=36196,fl=37492,pl=37496,ml=37488,gl=37489,ba=37490,Al=37491,_l=37808,xl=37809,vl=37810,yl=37811,Sl=37812,bl=37813,Ml=37814,El=37815,wl=37816,Tl=37817,Cl=37818,Rl=37819,Il=37820,Pl=37821,Ll=36492,Dl=36494,Ul=36495,Nl=36283,Fl=36284,Ma=36285,Bl=36286,wr=2300,wo=2301,go=2302,Bc=2303,Oc=2400,kc=2401,zc=2402,od=3200,Ol=0,ld=1,Ri="",pn="srgb",Tr="srgb-linear",Cr="linear",ye="srgb",Ao=7680,cd=519,hd=512,ud=513,dd=514,hh=515,fd=516,pd=517,uh=518,dh=519,fh=35044,ph="300 es",Fn=2e3,Hs=2001;Bf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Bf.Float16Array=Float16Array);jh={},Vs=null;_d={[_o]:_o,[vo]:bo,[yo]:yo,[zs]:So,[xo]:xo,[bo]:vo,[Mo]:Mo,[So]:zs},Jn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Jh=1234567,Sr=Math.PI/180,Gs=180/Math.PI;An={DEG2RAD:Sr,RAD2DEG:Gs,generateUUID:Ii,clamp:ae,euclideanModulo:mh,mapLinear:kf,inverseLerp:zf,lerp:br,damp:Hf,pingpong:Vf,smoothstep:Gf,smootherstep:Wf,randInt:qf,randFloat:Xf,randFloatSpread:jf,seededRandom:Jf,degToRad:Yf,radToDeg:Qf,isPowerOfTwo:Kf,ceilPowerOfTwo:$f,floorPowerOfTwo:Ea,setQuaternionFromProperEuler:Zf,normalize:Ah,denormalize:gh},rt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),E=Math.sin(y);m=Math.sin(m*y)/E,o=Math.sin(o*y)/E,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hc.copy(this).projectOnVector(t),this.sub(hc)}reflect(t){return this.sub(hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hc=new I,Yh=new Tn,le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],y=s[1],E=s[4],v=s[7],C=s[2],M=s[5],A=s[8];return r[0]=a*_+o*y+l*C,r[3]=a*p+o*E+l*M,r[6]=a*m+o*v+l*A,r[1]=c*_+h*y+d*C,r[4]=c*p+h*E+d*M,r[7]=c*m+h*v+d*A,r[2]=u*_+f*y+g*C,r[5]=u*p+f*E+g*M,r[8]=u*m+f*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return si("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uc.makeScale(t,e)),this}rotate(t){return si("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uc.makeRotation(-t)),this}translate(t,e){return si("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uc=new le,Qh=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae=tp();To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ms===void 0&&(Ms=Rr("canvas")),Ms.width=t.width,Ms.height=t.height;let s=Ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ms}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ep=0,Ws=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Ii(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};np=0,fc=new I,mn=class i extends Jn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ii,s=ii,r=$e,a=_s,o=$n,l=xn,c=i.DEFAULT_ANISOTROPY,h=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ii(),this.name="",this.source=new Ws(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fc).x}get height(){return this.source.getSize(fc).y}get depth(){return this.source.getSize(fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null;mn.DEFAULT_MAPPING=eh;mn.DEFAULT_ANISOTROPY=1;be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(f+1)/2,C=(m+1)/2,M=(h+u)/4,A=(d+_)/4,b=(g+p)/4;return E>v&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=M/n,r=A/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=b/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-_)/y,this.z=(u-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends Jn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ws(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Ro=class extends mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),a=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ip,t,sp)}lookAt(t,e,n){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Ui.crossVectors(n,Mn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Ui.crossVectors(n,Mn)),Ui.normalize(),Ba.crossVectors(Mn,Ui),s[0]=Ui.x,s[4]=Ba.x,s[8]=Mn.x,s[1]=Ui.y,s[5]=Ba.y,s[9]=Mn.y,s[2]=Ui.z,s[6]=Ba.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],y=n[3],E=n[7],v=n[11],C=n[15],M=s[0],A=s[4],b=s[8],L=s[12],R=s[1],B=s[5],H=s[9],F=s[13],z=s[2],V=s[6],Y=s[10],W=s[14],ct=s[3],Q=s[7],at=s[11],vt=s[15];return r[0]=a*M+o*R+l*z+c*ct,r[4]=a*A+o*B+l*V+c*Q,r[8]=a*b+o*H+l*Y+c*at,r[12]=a*L+o*F+l*W+c*vt,r[1]=h*M+d*R+u*z+f*ct,r[5]=h*A+d*B+u*V+f*Q,r[9]=h*b+d*H+u*Y+f*at,r[13]=h*L+d*F+u*W+f*vt,r[2]=g*M+_*R+p*z+m*ct,r[6]=g*A+_*B+p*V+m*Q,r[10]=g*b+_*H+p*Y+m*at,r[14]=g*L+_*F+p*W+m*vt,r[3]=y*M+E*R+v*z+C*ct,r[7]=y*A+E*B+v*V+C*Q,r[11]=y*b+E*H+v*Y+C*at,r[15]=y*L+E*F+v*W+C*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*f-c*u,E=o*f-c*d,v=o*u-l*d,C=a*f-c*h,M=a*u-l*h,A=a*d-o*h;return e*(_*y-p*E+m*v)-n*(g*y-p*C+m*M)+s*(g*E-_*C+m*A)-r*(g*v-_*M+p*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*o-n*a,E=e*l-s*a,v=e*c-r*a,C=n*l-s*o,M=n*c-r*o,A=s*c-r*l,b=h*_-d*g,L=h*p-u*g,R=h*m-f*g,B=d*p-u*_,H=d*m-f*_,F=u*m-f*p,z=y*F-E*H+v*B+C*R-M*L+A*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/z;return t[0]=(o*F-l*H+c*B)*V,t[1]=(s*H-n*F-r*B)*V,t[2]=(_*A-p*M+m*C)*V,t[3]=(u*M-d*A-f*C)*V,t[4]=(l*R-a*F-c*L)*V,t[5]=(e*F-s*R+r*L)*V,t[6]=(p*v-g*A-m*E)*V,t[7]=(h*A-u*v+f*E)*V,t[8]=(a*H-o*R+c*b)*V,t[9]=(n*R-e*H-r*b)*V,t[10]=(g*M-_*v+m*y)*V,t[11]=(d*v-h*M-f*y)*V,t[12]=(o*L-a*B-l*b)*V,t[13]=(e*B-n*L+s*b)*V,t[14]=(_*E-g*C-p*y)*V,t[15]=(h*C-d*E+u*y)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,y=l*c,E=l*h,v=l*d,C=n.x,M=n.y,A=n.z;return s[0]=(1-(_+m))*C,s[1]=(f+v)*C,s[2]=(g-E)*C,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(u+m))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(g+E)*A,s[9]=(p-y)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Gn.copy(this);let c=1/a,h=1/o,d=1/l;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=d,Gn.elements[9]*=d,Gn.elements[10]*=d,e.setFromRotationMatrix(Gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Fn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Hs)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Fn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Hs)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new I,Gn=new Se,ip=new I(0,0,0),sp=new I(1,1,1),Ui=new I,Ba=new I,Mn=new I,$h=new Se,Zh=new Tn,vi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $h.makeRotationFromQuaternion(t),this.setFromRotationMatrix($h,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vi.DEFAULT_ORDER="XYZ";qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rp=0,tu=new I,ws=new Tn,pi=new Se,Oa=new I,gr=new I,ap=new I,op=new Tn,eu=new I(1,0,0),nu=new I(0,1,0),iu=new I(0,0,1),su={type:"added"},lp={type:"removed"},Ts={type:"childadded",child:null},pc={type:"childremoved",child:null},mc=!0,gc=!0,hn=class i extends Jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=Ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new vi,n=new Tn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new le}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=mc,this.matrixWorldAutoUpdate=gc,this.matrixWorldNeedsUpdate=!1,this.layers=new qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(eu,t)}rotateY(t){return this.rotateOnAxis(nu,t)}rotateZ(t){return this.rotateOnAxis(iu,t)}translateOnAxis(t,e){return tu.copy(t).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eu,t)}translateY(t){return this.translateOnAxis(nu,t)}translateZ(t){return this.translateOnAxis(iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Oa.copy(t):Oa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pi.lookAt(gr,Oa,this.up):pi.lookAt(Oa,gr,this.up),this.quaternion.setFromRotationMatrix(pi),s&&(pi.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(pi),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(su),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(lp),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(su),Ts.child=t,this.dispatchEvent(Ts),Ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),mc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){si('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gc=t}};hn.DEFAULT_UP=new I(0,1,0);jn=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cp={type:"move"},Xs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},ns={h:0,s:0,l:0};ne=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=mh(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ac(a,r,t+1/3),this.g=Ac(a,r,t),this.b=Ac(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return Ae.workingToColorSpace(ln.copy(this),t),Math.round(ae(ln.r*255,0,255))*65536+Math.round(ae(ln.g*255,0,255))*256+Math.round(ae(ln.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(ln.copy(this),e);let n=ln.r,s=ln.g,r=ln.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=pn){Ae.workingToColorSpace(ln.copy(this),t);let e=ln.r,n=ln.g,s=ln.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Wn),this.setHSL(Wn.h+t,Wn.s+e,Wn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Wn),t.getHSL(ns),Wn.s===0&&(Wn.h=ns.h),ns.s===0&&(ns.h=Wn.h);let n=br(Wn.h,ns.h,e),s=br(Wn.s,ns.s,e),r=br(Wn.l,ns.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new ne;ne.NAMES=xd;Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ne(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vi,this.environmentIntensity=1,this.environmentRotation=new vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new I,mi=new I,_c=new I,gi=new I,Cs=new I,Rs=new I,ru=new I,xc=new I,vc=new I,yc=new I,Sc=new be,bc=new be,Mc=new be,Dr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){qn.subVectors(s,e),mi.subVectors(n,e),_c.subVectors(t,e);let a=qn.dot(qn),o=qn.dot(mi),l=qn.dot(_c),c=mi.dot(mi),h=mi.dot(_c),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gi)===null?!1:gi.x>=0&&gi.y>=0&&gi.x+gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gi.x),l.addScaledVector(a,gi.y),l.addScaledVector(o,gi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sc.setScalar(0),bc.setScalar(0),Mc.setScalar(0),Sc.fromBufferAttribute(t,e),bc.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sc,r.x),a.addScaledVector(bc,r.y),a.addScaledVector(Mc,r.z),a}static isFrontFacing(t,e,n,s){return qn.subVectors(n,e),mi.subVectors(t,e),qn.cross(mi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),mi.subVectors(this.a,this.b),qn.cross(mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Cs.subVectors(s,n),Rs.subVectors(r,n),xc.subVectors(t,n);let l=Cs.dot(xc),c=Rs.dot(xc);if(l<=0&&c<=0)return e.copy(n);vc.subVectors(t,s);let h=Cs.dot(vc),d=Rs.dot(vc);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Cs,a);yc.subVectors(t,r);let f=Cs.dot(yc),g=Rs.dot(yc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Rs,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return ru.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(ru,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(Cs,a).addScaledVector(Rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Cn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(t.matrixWorld),this.expandByPoint(Xn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Xn),Xn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ar),za.subVectors(this.max,Ar),Is.subVectors(t.a,Ar),Ps.subVectors(t.b,Ar),Ls.subVectors(t.c,Ar),!Ec(hp,Is,Ps,Ls,za)))return!1;Ni.subVectors(Ps,Is),Fi.subVectors(Ls,Ps),is.subVectors(Is,Ls);let e=[0,-Ni.z,Ni.y,0,-Fi.z,Fi.y,0,-is.z,is.y,Ni.z,0,-Ni.x,Fi.z,0,-Fi.x,is.z,0,-is.x,-Ni.y,Ni.x,0,-Fi.y,Fi.x,0,-is.y,is.x,0];return Ec(e,Is,Ps,Ls,za)?(Ha.crossVectors(Ni,Fi),e=[Ha.x,Ha.y,Ha.z],Ec(e,Is,Ps,Ls,za)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new I,new I,new I,new I,new I,new I,new I,new I],Xn=new I,ka=new Cn,Is=new I,Ps=new I,Ls=new I,Ni=new I,Fi=new I,is=new I,Ar=new I,za=new I,Ha=new I,ss=new I,hp=[1,0,0,0,1,0,0,0,1];Ve=new I,Va=new rt,up=0,wn=class extends Jn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:up++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Va.fromBufferAttribute(this,e),Va.applyMatrix3(t),this.setXY(e,Va.x,Va.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix3(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ah(t,this.array)}},Ur=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},Nr=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},oe=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},dp=new Cn,_r=new I,wc=new I,Bn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_r.subVectors(t,this.center);let e=_r.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_r,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_r.copy(t.center).add(wc)),this.expandByPoint(_r.copy(t.center).sub(wc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fp=0,Nn=new Se,Tc=new hn,Ds=new I,En=new Cn,xr=new Cn,ei=new I,Ga=new I,Wa=new I,Ce=class i extends Jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=Ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ff(t)?Nr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Tc.lookAt(t),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new oe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,En.min),Wa.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ga.addVectors(En.min,xr.min),Wa.addVectors(En.max,xr.max),En.expandByPoint(Ga),En.expandByPoint(Wa)):(En.expandByPoint(xr.min),En.expandByPoint(xr.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ei.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),ei.add(Ds)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let h=new I,d=new I,u=new I,f=new rt,g=new rt,_=new rt,p=new I,m=new I;function y(L,R,B){c[L]=c[R]=c[B]=1,h.fromBufferAttribute(n,L),d.fromBufferAttribute(n,R),u.fromBufferAttribute(n,B),f.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,B),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let H=1/(g.x*_.y-_.x*g.y);isFinite(H)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(H),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(H),o[L].add(p),o[R].add(p),o[B].add(p),l[L].add(m),l[R].add(m),l[B].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let L=0,R=E.length;L<R;++L){let B=E[L],H=B.start,F=B.count;for(let z=H,V=Math.min(t.count,H+F);z<V;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new I,C=new I,M=new I,A=new I;function b(L){M.fromBufferAttribute(s,L),A.copy(M);let R=o[L];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(A.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(A,v).normalize()),C.crossVectors(A,R);let H=C.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,H)}for(let L=0,R=n.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,d=new I;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new wn(u,h,d)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Io=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=fh,this.updateRanges=[],this.version=0,this.uuid=Ii()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=au(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};fn=new I,Yn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?kl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new wn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):gh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ah(t,this.data.array)}},Cc=new I,pp=new I,mp=new le,cn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Cc.subVectors(n,e).cross(pp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mp.getNormalMatrix(t),s=this.coplanarPoint(Cc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},gp=0,ai=class extends Jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=Ii(),this.name="",this.type="Material",this.blending=sr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Zc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ne(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ne().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new cn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},_i=new I,Rc=new I,qa=new I,Xa=new I,yi=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_i)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_i.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_i.copy(this.origin).addScaledVector(this.direction,e),_i.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Rc.copy(t).add(e).multiplyScalar(.5),qa.copy(e).sub(t).normalize(),Xa.copy(this.origin).sub(Rc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(qa),o=Xa.dot(this.direction),l=-Xa.dot(qa),c=Xa.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Rc).addScaledVector(qa,u),f}intersectSphere(t,e){if(t.radius<0)return null;_i.subVectors(t.center,this.origin);let n=_i.dot(this.direction),s=_i.dot(_i)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_i)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,y=n.y-a.y,E=n.z-a.z,v=Math.abs(l),C=Math.abs(c),M=Math.abs(h),A,b,L,R,B,H,F,z,V,Y,W,ct;if(v>=C&&v>=M?(L=l,H=d,V=g,ct=m,l>=0?(A=c,b=h,R=u,B=f,F=_,z=p,Y=y,W=E):(A=h,b=c,R=f,B=u,F=p,z=_,Y=E,W=y)):C>=M?(L=c,H=u,V=_,ct=y,c>=0?(A=h,b=l,R=f,B=d,F=p,z=g,Y=E,W=m):(A=l,b=h,R=d,B=f,F=g,z=p,Y=m,W=E)):(L=h,H=f,V=p,ct=E,h>=0?(A=l,b=c,R=d,B=u,F=g,z=_,Y=m,W=y):(A=c,b=l,R=u,B=d,F=_,z=g,Y=y,W=m)),L===0)return null;let Q=A/L,at=b/L,vt=1/L,Nt=R-Q*H,se=B-at*H,nt=F-Q*V,Rt=z-at*V,kt=Y-Q*ct,st=W-at*ct,ot=kt*Rt-st*nt,dt=Nt*st-se*kt,qt=nt*se-Rt*Nt;if(s){if(ot<0||dt<0||qt<0)return null}else if((ot<0||dt<0||qt<0)&&(ot>0||dt>0||qt>0))return null;let Ft=ot+dt+qt;if(Ft===0)return null;let Wt=vt*(ot*H+dt*V+qt*ct);return(Ft>0?Wt<0:Wt>0)?null:this.at(Wt/Ft,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class extends ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},ou=new Se,rs=new yi,ja=new Bn,lu=new I,Ja=new I,Ya=new I,Qa=new I,cu=new I,hu=new I,uu=new I,Ka=new rt,$a=new rt,Za=new rt,Ic=new be,to=new be,du=new I,eo=new I,He=class extends hn{constructor(t=new Ce,e=new Oe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){to.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(Ic.fromBufferAttribute(a[c],e),o?to.addScaledVector(Ic,d):to.addScaledVector(Ic.sub(n),d))}n.add(to)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(ja.containsPoint(rs.origin)===!1&&(rs.intersectSphere(ja,lu)===null||rs.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(ou.copy(r).invert(),rs.copy(t.ray).applyMatrix4(ou),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=E;v<C;v+=3){let M=o.getX(v),A=o.getX(v+1),b=o.getX(v+2);s=no(this,m,t,n,c,h,d,M,A,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);s=no(this,a,t,n,c,h,d,y,E,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),E=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,C=E;v<C;v+=3){let M=v,A=v+1,b=v+2;s=no(this,m,t,n,c,h,d,M,A,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,E=p+1,v=p+2;s=no(this,a,t,n,c,h,d,y,E,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};Po=class extends mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Ne,h=Ne,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},as=new Bn,_p=new rt(.5,.5),io=new I,Oi=class{constructor(t=new cn,e=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],E=r[13],v=r[14],C=r[15];if(s[0].setComponents(c-a,f-h,m-g,C-y).normalize(),s[1].setComponents(c+a,f+h,m+g,C+y).normalize(),s[2].setComponents(c+o,f+d,m+_,C+E).normalize(),s[3].setComponents(c-o,f-d,m-_,C-E).normalize(),n)s[4].setComponents(l,u,p,v).normalize(),s[5].setComponents(c-l,f-u,m-p,C-v).normalize();else if(s[4].setComponents(c-l,f-u,m-p,C-v).normalize(),e===Fn)s[5].setComponents(c+l,f+u,m+p,C+v).normalize();else if(e===Hs)s[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=_p.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new Se,Lo=class i{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Oi),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Oi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Si=class extends ai{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Do=new I,Uo=new I,pu=new Se,vr=new yi,so=new Bn,Pc=new I,mu=new I,No=class extends hn{constructor(t=new Ce,e=new Si){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Do.fromBufferAttribute(e,s-1),Uo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Do.distanceTo(Uo);t.setAttribute("lineDistance",new oe(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(s),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;pu.copy(s).invert(),vr.copy(t.ray).applyMatrix4(pu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=h.getX(_),y=h.getX(_+1),E=ro(this,t,vr,l,m,y,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(f),m=ro(this,t,vr,l,_,p,g-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let _=f,p=g-1;_<p;_+=c){let m=ro(this,t,vr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=ro(this,t,vr,l,g-1,f,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};gu=new I,Au=new I,ki=class extends No{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)gu.fromBufferAttribute(e,s),Au.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+gu.distanceTo(Au);t.setAttribute("lineDistance",new oe(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},js=class extends ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ne(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_u=new Se,Hc=new yi,ao=new Bn,oo=new I,Fr=class extends hn{constructor(t=new Ce,e=new js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;_u.copy(s).invert(),Hc.copy(t.ray).applyMatrix4(_u);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let p=c.getX(g);oo.fromBufferAttribute(d,p),xu(oo,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)oo.fromBufferAttribute(d,g),xu(oo,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};Br=class extends mn{constructor(t=[],e=Ci,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},hs=class extends mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},bi=class extends mn{constructor(t,e,n=Kn,s,r,a,o=Ne,l=Ne,c,h=ri,d=1){if(h!==ri&&h!==li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ws(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Or=class extends bi{constructor(t,e=Kn,n=Ci,s,r,a=Ne,o=Ne,l,c=ri){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kr=class extends mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zi=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2));function g(_,p,m,y,E,v,C,M,A,b,L){let R=v/A,B=C/b,H=v/2,F=C/2,z=M/2,V=A+1,Y=b+1,W=0,ct=0,Q=new I;for(let at=0;at<Y;at++){let vt=at*B-F;for(let Nt=0;Nt<V;Nt++){let se=Nt*R-H;Q[_]=se*y,Q[p]=vt*E,Q[m]=z,c.push(Q.x,Q.y,Q.z),Q[_]=0,Q[p]=0,Q[m]=M>0?1:-1,h.push(Q.x,Q.y,Q.z),d.push(Nt/A),d.push(1-at/b),W+=1}}for(let at=0;at<b;at++)for(let vt=0;vt<A;vt++){let Nt=u+vt+V*at,se=u+vt+V*(at+1),nt=u+(vt+1)+V*(at+1),Rt=u+(vt+1)+V*at;l.push(Nt,se,Rt),l.push(se,nt,Rt),ct+=6}o.addGroup(f,ct,L),f+=ct,u+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Js=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new rt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(o,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},us=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=n/2,m=0;y(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function y(){let v=new I,C=new I,M=0,A=(e-t)/n;for(let b=0;b<=r;b++){let L=[],R=b/r,B=R*(e-t)+t;for(let H=0;H<=s;H++){let F=H/s,z=F*l+o,V=Math.sin(z),Y=Math.cos(z);C.x=B*V,C.y=-R*n+p,C.z=B*Y,d.push(C.x,C.y,C.z),v.set(V,A,Y).normalize(),u.push(v.x,v.y,v.z),f.push(F,1-R),L.push(g++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=_[L][b],B=_[L+1][b],H=_[L+1][b+1],F=_[L][b+1];(t>0||L!==0)&&(h.push(R,B,F),M+=3),(e>0||L!==r-1)&&(h.push(B,H,F),M+=3)}c.addGroup(m,M,0),m+=M}function E(v){let C=g,M=new rt,A=new I,b=0,L=v===!0?t:e,R=v===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,p*R,0),u.push(0,R,0),f.push(.5,.5),g++;let B=g;for(let H=0;H<=s;H++){let z=H/s*l+o,V=Math.cos(z),Y=Math.sin(z);A.x=L*Y,A.y=p*R,A.z=L*V,d.push(A.x,A.y,A.z),u.push(0,R,0),M.x=V*.5+.5,M.y=Y*.5*R+.5,f.push(M.x,M.y),g++}for(let H=0;H<s;H++){let F=C+H,z=B+H;v===!0?h.push(z,z+1,F):h.push(z+1,z,F),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class i extends us{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Hr=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let E=new I,v=new I,C=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],E),f(e[M+1],v),f(e[M+2],C),l(E,v,C,y)}function l(y,E,v,C){let M=C+1,A=[];for(let b=0;b<=M;b++){A[b]=[];let L=y.clone().lerp(v,b/M),R=E.clone().lerp(v,b/M),B=M-b;for(let H=0;H<=B;H++)H===0&&b===M?A[b][H]=L:A[b][H]=L.clone().lerp(R,H/B)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let R=Math.floor(L/2);L%2===0?(u(A[b][R+1]),u(A[b+1][R]),u(A[b][R])):(u(A[b][R+1]),u(A[b+1][R+1]),u(A[b+1][R]))}}function c(y){let E=new I;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(y),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let y=new I;for(let E=0;E<r.length;E+=3){y.x=r[E+0],y.y=r[E+1],y.z=r[E+2];let v=p(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;a.push(v,1-C)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let E=a[y+0],v=a[y+2],C=a[y+4],M=Math.max(E,v,C),A=Math.min(E,v,C);M>.9&&A<.1&&(E<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function u(y){r.push(y.x,y.y,y.z)}function f(y,E){let v=y*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function g(){let y=new I,E=new I,v=new I,C=new I,M=new rt,A=new rt,b=new rt;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),E.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(a[R+0],a[R+1]),A.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),C.copy(y).add(E).add(v).divideScalar(3);let B=p(C);_(M,R+0,y,B),_(A,R+2,E,B),_(b,R+4,v,B)}}function _(y,E,v,C){C<0&&y.x===1&&(a[E]=y.x-1),v.x===0&&v.z===0&&(a[E]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new Se;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ys=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Fo=class extends Ys{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};vu=new I,yu=new I,Lc=new _h,Dc=new _h,Uc=new _h,Qs=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(yu.subVectors(s[0],s[1]).add(s[0]),c=yu);let d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),Lc.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,p),Dc.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,p),Uc.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(Lc.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Dc.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),Uc.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Lc.calc(l),Dc.calc(l),Uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Vr=class extends Rn{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bo=class extends Rn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Er(t,s.x,r.x,a.x,o.x),Er(t,s.y,r.y,a.y,o.y),Er(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends Rn{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends Rn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wr=class extends Rn{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Rn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Mr(t,s.x,r.x,a.x),Mr(t,s.y,r.y,a.y),Mr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return n.set(Su(o,l.x,c.x,h.x,d.x),Su(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},ko=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:Qs,CubicBezierCurve:Vr,CubicBezierCurve3:Bo,EllipseCurve:Ys,LineCurve:Gr,LineCurve3:Oo,QuadraticBezierCurve:Wr,QuadraticBezierCurve3:qr,SplineCurve:Xr}),zo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ko[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ko[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},jr=class extends zo{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Wr(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Vr(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Ys(t,e,n,s,r,a,o,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Mi=class extends jr{constructor(t){super(t),this.uuid=Ii(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new jr().fromJSON(s))}return this}};Wc=class{static triangulate(t,e,n=2){return wp(t,e,n)}},os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Mu(t),Eu(n,t);let a=t.length;e.forEach(Mu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Eu(n,e[l]);let o=Wc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};Hi=class i extends Ce{constructor(t=new Mi([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Gp,E,v=!1,C,M,A,b;if(m){E=m.getSpacedPoints(h),v=!0,u=!1;let et=m.isCatmullRomCurve3?m.closed:!1;C=m.computeFrenetFrames(h,et),M=new I,A=new I,b=new I}u||(p=0,f=0,g=0,_=0);let L=o.extractPoints(c),R=L.shape,B=L.holes;!os.isClockWise(R)&&(R=R.reverse());for(let et=0,At=B.length;et<At;et++){let gt=B[et];os.isClockWise(gt)&&(B[et]=gt.reverse())}function F(et){let gt=10000000000000001e-36,yt=et[0];for(let _t=1;_t<=et.length;_t++){let Jt=_t%et.length,Ot=et[Jt],Qt=Ot.x-yt.x,he=Ot.y-yt.y,_e=Qt*Qt+he*he,D=Math.max(Math.abs(Ot.x),Math.abs(Ot.y),Math.abs(yt.x),Math.abs(yt.y)),Me=gt*D*D;if(_e<=Me){et.splice(Jt,1),_t--;continue}yt=Ot}}F(R),B.forEach(F);let z=B.length,V=R;for(let et=0;et<z;et++){let At=B[et];R=R.concat(At)}function Y(et,At,gt){return At||ie("ExtrudeGeometry: vec does not exist"),et.clone().addScaledVector(At,gt)}let W=R.length;function ct(et,At,gt){let yt,_t,Jt,Ot=et.x-At.x,Qt=et.y-At.y,he=gt.x-et.x,_e=gt.y-et.y,D=Ot*Ot+Qt*Qt,Me=Ot*_e-Qt*he;if(Math.abs(Me)>Number.EPSILON){let Zt=Math.sqrt(D),pe=Math.sqrt(he*he+_e*_e),ht=At.x-Qt/Zt,Te=At.y+Ot/Zt,Kt=gt.x-_e/pe,Xt=gt.y+he/pe,T=((Kt-ht)*_e-(Xt-Te)*he)/(Ot*_e-Qt*he);yt=ht+Ot*T-et.x,_t=Te+Qt*T-et.y;let x=yt*yt+_t*_t;if(x<=2)return new rt(yt,_t);Jt=Math.sqrt(x/2)}else{let Zt=!1;Ot>Number.EPSILON?he>Number.EPSILON&&(Zt=!0):Ot<-Number.EPSILON?he<-Number.EPSILON&&(Zt=!0):Math.sign(Qt)===Math.sign(_e)&&(Zt=!0),Zt?(yt=-Qt,_t=Ot,Jt=Math.sqrt(D)):(yt=Ot,_t=Qt,Jt=Math.sqrt(D/2))}return new rt(yt/Jt,_t/Jt)}let Q=[];for(let et=0,At=V.length,gt=At-1,yt=et+1;et<At;et++,gt++,yt++)gt===At&&(gt=0),yt===At&&(yt=0),Q[et]=ct(V[et],V[gt],V[yt]);let at=[],vt,Nt=Q.concat();for(let et=0,At=z;et<At;et++){let gt=B[et];vt=[];for(let yt=0,_t=gt.length,Jt=_t-1,Ot=yt+1;yt<_t;yt++,Jt++,Ot++)Jt===_t&&(Jt=0),Ot===_t&&(Ot=0),vt[yt]=ct(gt[yt],gt[Jt],gt[Ot]);at.push(vt),Nt=Nt.concat(vt)}let se;if(p===0)se=os.triangulateShape(V,B);else{let et=[],At=[];for(let gt=0;gt<p;gt++){let yt=gt/p,_t=f*Math.cos(yt*Math.PI/2),Jt=g*Math.sin(yt*Math.PI/2)+_;for(let Ot=0,Qt=V.length;Ot<Qt;Ot++){let he=Y(V[Ot],Q[Ot],Jt);dt(he.x,he.y,-_t),yt===0&&et.push(he)}for(let Ot=0,Qt=z;Ot<Qt;Ot++){let he=B[Ot];vt=at[Ot];let _e=[];for(let D=0,Me=he.length;D<Me;D++){let Zt=Y(he[D],vt[D],Jt);dt(Zt.x,Zt.y,-_t),yt===0&&_e.push(Zt)}yt===0&&At.push(_e)}}se=os.triangulateShape(et,At)}let nt=se.length,Rt=g+_;for(let et=0;et<W;et++){let At=u?Y(R[et],Nt[et],Rt):R[et];v?(A.copy(C.normals[0]).multiplyScalar(At.x),M.copy(C.binormals[0]).multiplyScalar(At.y),b.copy(E[0]).add(A).add(M),dt(b.x,b.y,b.z)):dt(At.x,At.y,0)}for(let et=1;et<=h;et++)for(let At=0;At<W;At++){let gt=u?Y(R[At],Nt[At],Rt):R[At];v?(A.copy(C.normals[et]).multiplyScalar(gt.x),M.copy(C.binormals[et]).multiplyScalar(gt.y),b.copy(E[et]).add(A).add(M),dt(b.x,b.y,b.z)):dt(gt.x,gt.y,d/h*et)}for(let et=p-1;et>=0;et--){let At=et/p,gt=f*Math.cos(At*Math.PI/2),yt=g*Math.sin(At*Math.PI/2)+_;for(let _t=0,Jt=V.length;_t<Jt;_t++){let Ot=Y(V[_t],Q[_t],yt);dt(Ot.x,Ot.y,d+gt)}for(let _t=0,Jt=B.length;_t<Jt;_t++){let Ot=B[_t];vt=at[_t];for(let Qt=0,he=Ot.length;Qt<he;Qt++){let _e=Y(Ot[Qt],vt[Qt],yt);v?dt(_e.x,_e.y+E[h-1].y,E[h-1].x+gt):dt(_e.x,_e.y,d+gt)}}}kt(),st();function kt(){let et=s.length/3;if(u){let At=0,gt=W*At;for(let yt=0;yt<nt;yt++){let _t=se[yt];qt(_t[2]+gt,_t[1]+gt,_t[0]+gt)}At=h+p*2,gt=W*At;for(let yt=0;yt<nt;yt++){let _t=se[yt];qt(_t[0]+gt,_t[1]+gt,_t[2]+gt)}}else{for(let At=0;At<nt;At++){let gt=se[At];qt(gt[2],gt[1],gt[0])}for(let At=0;At<nt;At++){let gt=se[At];qt(gt[0]+W*h,gt[1]+W*h,gt[2]+W*h)}}n.addGroup(et,s.length/3-et,0)}function st(){let et=s.length/3,At=0;ot(V,At),At+=V.length;for(let gt=0,yt=B.length;gt<yt;gt++){let _t=B[gt];ot(_t,At),At+=_t.length}n.addGroup(et,s.length/3-et,1)}function ot(et,At){let gt=et.length;for(;--gt>=0;){let yt=gt,_t=gt-1;_t<0&&(_t=et.length-1);for(let Jt=0,Ot=h+p*2;Jt<Ot;Jt++){let Qt=W*Jt,he=W*(Jt+1),_e=At+yt+Qt,D=At+_t+Qt,Me=At+_t+he,Zt=At+yt+he;Ft(_e,D,Me,Zt)}}}function dt(et,At,gt){l.push(et),l.push(At),l.push(gt)}function qt(et,At,gt){Wt(et),Wt(At),Wt(gt);let yt=s.length/3,_t=y.generateTopUV(n,s,yt-3,yt-2,yt-1);Yt(_t[0]),Yt(_t[1]),Yt(_t[2])}function Ft(et,At,gt,yt){Wt(et),Wt(At),Wt(yt),Wt(At),Wt(gt),Wt(yt);let _t=s.length/3,Jt=y.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Yt(Jt[0]),Yt(Jt[1]),Yt(Jt[3]),Yt(Jt[1]),Yt(Jt[2]),Yt(Jt[3])}function Wt(et){s.push(l[et*3+0]),s.push(l[et*3+1]),s.push(l[et*3+2])}function Yt(et){r.push(et.x),r.push(et.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Wp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ko[s.type]().fromJSON(s)),new i(n,t.options)}},Gp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-d),new rt(u,1-g),new rt(_,1-m)]:[new rt(o,1-l),new rt(h,1-d),new rt(f,1-g),new rt(p,1-m)]}};$s=class i extends Hr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Kr=class i extends Ce{constructor(t=[new rt(0,-.5),new rt(.5,0),new rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,d=new I,u=new rt,f=new I,g=new I,_=new I,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let E=n+y*h*s,v=Math.sin(E),C=Math.cos(E);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*v,d.y=t[M].y,d.z=t[M].x*C,a.push(d.x,d.y,d.z),u.x=y/e,u.y=M/(t.length-1),o.push(u.x,u.y);let A=l[3*M+0]*v,b=l[3*M+1],L=l[3*M+0]*C;c.push(A,b,L)}}for(let y=0;y<e;y++)for(let E=0;E<t.length-1;E++){let v=E+y*t.length,C=v,M=v+t.length,A=v+t.length+1,b=v+1;r.push(C,M,b),r.push(A,b,M)}this.setIndex(r),this.setAttribute("position",new oe(a,3)),this.setAttribute("uv",new oe(o,2)),this.setAttribute("normal",new oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},$r=class i extends Hr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},gn=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*u-a;for(let E=0;E<c;E++){let v=E*d-r;g.push(v,-y,0),_.push(0,0,1),p.push(E/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let E=y+c*m,v=y+c*(m+1),C=y+1+c*(m+1),M=y+1+c*m;f.push(E,v,M),f.push(v,C,M)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zs=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new I,g=new rt;for(let _=0;_<=s;_++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<s;_++){let p=_*(n+1);for(let m=0;m<n;m++){let y=m+p,E=y,v=y+n+1,C=y+n+2,M=y+1;o.push(E,v,M),o.push(v,C,M)}}this.setIndex(o),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ei=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],d=new I,u=new I,f=[],g=[],_=[],p=[];for(let m=0;m<=n;m++){let y=[],E=m/n,v=a+E*o,C=t*Math.cos(v),M=Math.sqrt(t*t-C*C),A=0;m===0&&a===0?A=.5/e:m===n&&l===Math.PI&&(A=-.5/e);for(let b=0;b<=e;b++){let L=b/e,R=s+L*r;d.x=-M*Math.cos(R),d.y=C,d.z=M*Math.sin(R),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),p.push(L+A,1-E),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let E=h[m][y+1],v=h[m][y],C=h[m+1][y],M=h[m+1][y+1];(m!==0||a>0)&&f.push(E,v,M),(m!==n-1||l<Math.PI)&&f.push(v,C,M)}this.setIndex(f),this.setAttribute("position",new oe(g,3)),this.setAttribute("normal",new oe(_,3)),this.setAttribute("uv",new oe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wi=class i extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],d=[],u=new I,f=new I,g=new I;for(let _=0;_<=n;_++){let p=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),u.x=t*Math.cos(y),u.y=t*Math.sin(y),g.subVectors(f,u).normalize(),h.push(g.x,g.y,g.z),d.push(m/s),d.push(_/n)}}for(let _=1;_<=n;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,E=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(m,y,v),l.push(y,E,v)}this.setIndex(l),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Zr=class i extends Ce{constructor(t=new qr(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new rt,h=new I,d=[],u=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new oe(d,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(f,2));function _(){for(let E=0;E<e;E++)p(E);p(r===!1?e:0),y(),m()}function p(E){h=t.getPointAt(E/e,h);let v=a.normals[E],C=a.binormals[E];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,b=Math.sin(A),L=-Math.cos(A);l.x=L*v.x+b*C.x,l.y=L*v.y+b*C.y,l.z=L*v.z+b*C.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,d.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=e;E++)for(let v=1;v<=s;v++){let C=(s+1)*(E-1)+(v-1),M=(s+1)*E+(v-1),A=(s+1)*E+v,b=(s+1)*(E-1)+v;g.push(C,M,b),g.push(M,A,b)}}function y(){for(let E=0;E<=e;E++)for(let v=0;v<=s;v++)c.x=E/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ko[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},ta=class extends Ce{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let d=l[c],u=d.start,f=d.count;for(let g=u,_=Math.min(o.count,u+f);g<_;g+=3)for(let p=0;p<3;p++){let m=o.getX(g+p),y=o.getX(g+(p+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,y),wu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,d=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,d),wu(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new oe(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};zn={clone:vs,merge:un},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fe=class extends ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vs(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ne().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tr=class extends Fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ol,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ho=class extends ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Vo=class extends ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oc,endingEnd:Oc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case kc:r=t,o=2*e-n;break;case zc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kc:a=t,l=2*n-e;break;case zc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,y=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,E=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let C=0;C!==o;++C)r[C]=m*a[h+C]+y*a[c+C]+E*a[l+C]+v*a[d+C];return r}},Wo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},qo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Xo=class extends Vi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*u+g*2,y=d[m],E=d[m+1],v=t*u+g*2,C=h[v],M=h[v+1],A=Yp(n,e,y,C,s);r[g]=Md(A,_,E,M,p)}return r}};In=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ho(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Xo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case wo:e=this.InterpolantFactoryMethodLinear;break;case go:e=this.InterpolantFactoryMethodSmooth;break;case Bc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return go;case this.InterpolantFactoryMethodBezier:return Bc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ho(this.settings)&&(Cu(this.settings.inTangents,t),Cu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ho(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Of(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===go,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ho(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=wo;Gi=class extends In{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="bool";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=wr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;jo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="color";Jo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Jo.prototype.ValueTypeName="number";Yo=class extends Vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ea=class extends In{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ea.prototype.ValueTypeName="quaternion";ea.prototype.InterpolantFactoryMethodSmooth=void 0;Wi=class extends In{constructor(t,e,n){super(t,e,n)}};Wi.prototype.ValueTypeName="string";Wi.prototype.ValueBufferType=Array;Wi.prototype.DefaultInterpolation=wr;Wi.prototype.InterpolantFactoryMethodLinear=void 0;Wi.prototype.InterpolantFactoryMethodSmooth=void 0;Qo=class extends In{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="vector";Ko=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ed=new Ko,$o=class{constructor(t){this.manager=t!==void 0?t:Ed,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";na=class extends hn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ne(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ia=class extends na{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ne(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Nc=new Se,Iu=new I,Pu=new I,Zo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oi,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Iu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Iu),Pu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Nc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Nc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Hs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Nc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},uo=new I,fo=new Tn,ni=new I,sa=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,fo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(uo,fo,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,fo,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Bi=new I,Lu=new rt,Du=new rt,Ke=class extends sa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fs=class extends sa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qc=class extends Zo{constructor(){super(new fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ra=class extends na{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new qc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},aa=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},qi=class extends Io{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Ns=-90,Fs=1,er=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Ns,Fs,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Ns,Fs,t,e);r.layers=this.layers,this.add(r);let a=new Ke(Ns,Fs,t,e);a.layers=this.layers,this.add(a);let o=new Ke(Ns,Fs,t,e);o.layers=this.layers,this.add(o);let l=new Ke(Ns,Fs,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Ns,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},oa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Qp.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};vh="\\[\\]\\.:\\/",Kp=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",$p="[^"+vh.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",yh),tm=/(WCOD+)?/.source.replace("WCOD",$p),em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),nm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),im=new RegExp("^"+Zp+tm+em+nm+"$"),sm=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],Xc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(t){let e=im.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);sm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(n)||po.includes(e.objectIndex)||po.includes(s)||po.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Xc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];w_=new Float32Array(1),Uu=new Se,la=class{constructor(t,e,n=0,s=1/0){this.ray=new yi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new qs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ie("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Uu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Uu),this}intersectObject(t,e=!0,n=[]){return jc(t,this,n,e),n.sort(Nu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)jc(t[s],this,n,e);return n.sort(Nu),n}};nr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Jc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Fu=new I,mo=new I,Bs=new I,Os=new I,Fc=new I,rm=new I,am=new I,ca=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Fu.subVectors(t,this.start),mo.subVectors(this.end,this.start);let n=mo.dot(mo);if(n===0)return 0;let r=mo.dot(Fu)/n;return e&&(r=ae(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=rm,n=am){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;Bs.subVectors(c,o),Os.subVectors(h,l),Fc.subVectors(o,l);let d=Bs.dot(Bs),u=Os.dot(Os),f=Os.dot(Fc);if(d<=s&&u<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(d<=s)r=0,a=f/u,a=ae(a,0,1);else{let g=Bs.dot(Fc);if(u<=s)a=0,r=ae(-g/d,0,1);else{let _=Bs.dot(Os),p=d*u-_*_;p!==0?r=ae((_*f-g*u)/p,0,1):r=0,a=(_*r+f)/u,a<0?(a=0,r=ae(-g/d,0,1)):a>1&&(a=1,r=ae((_-g)/d,0,1))}}return e.copy(o).addScaledVector(Bs,r),n.copy(l).addScaledVector(Os,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},ha=class extends Jn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function jd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let _=u[f],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,_=u.length;g<_;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Gl(i,t,e){return new Ca(i,{minFilter:_s,generateMipmaps:t,type:tn,colorSpace:Tr,depthBuffer:e})}function or(i,t,e){return new Fe({name:i,uniforms:t,vertexShader:fe.cube_vert,fragmentShader:e,side:Ze,blending:Ti,depthTest:!1,depthWrite:!1})}function wd(i){return or(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(i){return or(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function q0(){return or("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function j0(i,t,e,n,s,r){let a=new ne(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function _(C){let M=C.isScene===!0?C.background:null;if(M&&M.isTexture){let A=M.mapping;(A===Ci||A===Yi||A===Aa||A===_a)&&C.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(C):M=t.get(M)}return M}function p(C){let M=C.background,A=f.get(C);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},f.set(C,A));let b=C.backgroundBlurriness;if(A.texture!==M||A.version!==M.pmremVersion||A.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new wh(i)),A.renderTarget=g.fromTexture(M,b,A.renderTarget),A.texture!==M&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),M.addEventListener("dispose",A.onTextureDispose),A.texture=M),A.version=M.pmremVersion,A.blurriness=b}return A.renderTarget.texture}function m(C){let M=!1,A=_(C);A===null?E(a,o):A&&A.isColor&&(E(A,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,M){let A=_(M);A&&A.isCubeTexture?(c===void 0&&(c=new He(new zi(1,1,1),new Fe({name:"BackgroundCubeMaterial",uniforms:vs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(X0.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Jd),c.material.toneMapped=Ae.getTransfer(A.colorSpace)!==ye,(h!==A||d!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new He(new gn(2,2),new Fe({name:"BackgroundMaterial",uniforms:vs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(A.colorSpace)!==ye,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||d!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,d=A.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,M){C.getRGB(zl,xh(i)),e.buffers.color.setClear(zl.r,zl.g,zl.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(C,M=1){a.set(C),o=M,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:m,addToRenderList:y,dispose:v}}function J0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(B,H,F,z,V){let Y=!1,W=d(B,z,F,H);r!==W&&(r=W,c(r.object)),Y=f(B,z,F,V),Y&&g(B,z,F,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(B,H,F,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(B){return i.bindVertexArray(B)}function h(B){return i.deleteVertexArray(B)}function d(B,H,F,z){let V=z.wireframe===!0,Y=n[H.id];Y===void 0&&(Y={},n[H.id]=Y);let W=B.isInstancedMesh===!0?B.id:0,ct=Y[W];ct===void 0&&(ct={},Y[W]=ct);let Q=ct[F.id];Q===void 0&&(Q={},ct[F.id]=Q);let at=Q[V];return at===void 0&&(at=u(l()),Q[V]=at),at}function u(B){let H=[],F=[],z=[];for(let V=0;V<e;V++)H[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:z,object:B,attributes:{},index:null}}function f(B,H,F,z){let V=r.attributes,Y=H.attributes,W=0,ct=F.getAttributes();for(let Q in ct)if(ct[Q].location>=0){let vt=V[Q],Nt=Y[Q];if(Nt===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(Nt=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(Nt=B.instanceColor)),vt===void 0||vt.attribute!==Nt||Nt&&vt.data!==Nt.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(B,H,F,z){let V={},Y=H.attributes,W=0,ct=F.getAttributes();for(let Q in ct)if(ct[Q].location>=0){let vt=Y[Q];vt===void 0&&(Q==="instanceMatrix"&&B.instanceMatrix&&(vt=B.instanceMatrix),Q==="instanceColor"&&B.instanceColor&&(vt=B.instanceColor));let Nt={};Nt.attribute=vt,vt&&vt.data&&(Nt.data=vt.data),V[Q]=Nt,W++}r.attributes=V,r.attributesNum=W,r.index=z}function _(){let B=r.newAttributes;for(let H=0,F=B.length;H<F;H++)B[H]=0}function p(B){m(B,0)}function m(B,H){let F=r.newAttributes,z=r.enabledAttributes,V=r.attributeDivisors;F[B]=1,z[B]===0&&(i.enableVertexAttribArray(B),z[B]=1),V[B]!==H&&(i.vertexAttribDivisor(B,H),V[B]=H)}function y(){let B=r.newAttributes,H=r.enabledAttributes;for(let F=0,z=H.length;F<z;F++)H[F]!==B[F]&&(i.disableVertexAttribArray(F),H[F]=0)}function E(B,H,F,z,V,Y,W){W===!0?i.vertexAttribIPointer(B,H,F,V,Y):i.vertexAttribPointer(B,H,F,z,V,Y)}function v(B,H,F,z){_();let V=z.attributes,Y=F.getAttributes(),W=H.defaultAttributeValues;for(let ct in Y){let Q=Y[ct];if(Q.location>=0){let at=V[ct];if(at===void 0&&(ct==="instanceMatrix"&&B.instanceMatrix&&(at=B.instanceMatrix),ct==="instanceColor"&&B.instanceColor&&(at=B.instanceColor)),at!==void 0){let vt=at.normalized,Nt=at.itemSize,se=t.get(at);if(se===void 0)continue;let nt=se.buffer,Rt=se.type,kt=se.bytesPerElement,st=Rt===i.INT||Rt===i.UNSIGNED_INT||at.gpuType===nl;if(at.isInterleavedBufferAttribute){let ot=at.data,dt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,qt=at.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Ft=0;Ft<Q.locationSize;Ft++)m(Q.location+Ft,ot.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ft=0;Ft<Q.locationSize;Ft++)p(Q.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let Ft=0;Ft<Q.locationSize;Ft++)E(Q.location+Ft,Nt/Q.locationSize,Rt,vt,dt*kt,(qt+Nt/Q.locationSize*Ft)*kt,st)}else{if(at.isInstancedBufferAttribute){for(let ot=0;ot<Q.locationSize;ot++)m(Q.location+ot,at.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<Q.locationSize;ot++)p(Q.location+ot);i.bindBuffer(i.ARRAY_BUFFER,nt);for(let ot=0;ot<Q.locationSize;ot++)E(Q.location+ot,Nt/Q.locationSize,Rt,vt,Nt*kt,Nt/Q.locationSize*ot*kt,st)}}else if(W!==void 0){let vt=W[ct];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(Q.location,vt);break;case 3:i.vertexAttrib3fv(Q.location,vt);break;case 4:i.vertexAttrib4fv(Q.location,vt);break;default:i.vertexAttrib1fv(Q.location,vt)}}}}y()}function C(){L();for(let B in n){let H=n[B];for(let F in H){let z=H[F];for(let V in z){let Y=z[V];for(let W in Y)h(Y[W].object),delete Y[W];delete z[V]}}delete n[B]}}function M(B){if(n[B.id]===void 0)return;let H=n[B.id];for(let F in H){let z=H[F];for(let V in z){let Y=z[V];for(let W in Y)h(Y[W].object),delete Y[W];delete z[V]}}delete n[B.id]}function A(B){for(let H in n){let F=n[H];for(let z in F){let V=F[z];if(V[B.id]===void 0)continue;let Y=V[B.id];for(let W in Y)h(Y[W].object),delete Y[W];delete V[B.id]}}}function b(B){for(let H in n){let F=n[H],z=B.isInstancedMesh===!0?B.id:0,V=F[z];if(V!==void 0){for(let Y in V){let W=V[Y];for(let ct in W)h(W[ct].object),delete W[ct];delete V[Y]}delete F[z],Object.keys(F).length===0&&delete n[H]}}}function L(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Y0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Q0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==$n&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let b=A===tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==xn&&A!==kn&&!b&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:v,maxSamples:C,samples:M}}function K0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new cn,o=new le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:n,E=y*4,v=m.clippingState||null;l.value=v,v=h(g,u,E,f);for(let C=0;C!==E;++C)v[C]=e[C];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=f;E!==_;++E,v+=4)a.copy(d[E]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}function iA(){return or("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yd}u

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
	`)}function sA(){return or("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qd}},`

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
	`)}function rA(){return or("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Z0}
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
	`)}function aA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Aa||f===_a)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ca(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===Aa||f===_a,_=f===Ci||f===Yi;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Wl(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let y=u.image;return g&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Wl(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Aa?u.mapping=Ci:f===_a&&(u.mapping=Yi),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function oA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&si("WebGLRenderer: "+n+" extension not supported."),s}}}function lA(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,E=p.count>=65535?Nr:Ur,v=new E(Math.ceil(y/3)*6,1),C=v.array;if(_!==null){let A=_.array;m=_.version;for(let b=0,L=0;b<y;b+=3){let R=A[b+0],B=A[b+1],H=A[b+2];C[L++]=R,C[L++]=B,C[L++]=B,C[L++]=H,C[L++]=H,C[L++]=R}}else{m=p.version;for(let A=0,b=0;A<y;A+=3){let L=A+0,R=A+1,B=A+2;C[b++]=L,C[b++]=R,C[b++]=R,C[b++]=B,C[b++]=B,C[b++]=L}}v.version=m;let M=r.get(g);M&&t.remove(M),r.set(g,v)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function cA(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function uA(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let L=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*C*4*d),A=new Pr(M,v,C,d);A.type=kn,A.needsUpdate=!0;let b=E*4;for(let R=0;R<d;R++){let B=p[R],H=m[R],F=y[R],z=v*C*4*R;for(let V=0;V<B.count;V++){let Y=V*b;f===!0&&(s.fromBufferAttribute(B,V),M[z+Y+0]=s.x,M[z+Y+1]=s.y,M[z+Y+2]=s.z,M[z+Y+3]=0),g===!0&&(s.fromBufferAttribute(H,V),M[z+Y+4]=s.x,M[z+Y+5]=s.y,M[z+Y+6]=s.z,M[z+Y+7]=0),_===!0&&(s.fromBufferAttribute(F,V),M[z+Y+8]=s.x,M[z+Y+9]=s.y,M[z+Y+10]=s.z,M[z+Y+11]=F.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new rt(v,C)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function dA(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function pA(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new oe([0,2,0,0,2,0],2));let d=new tr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new He(h,d),f=new fs(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,E=[],v=!1,C=performance.now();this.setSize=function(M,A){a.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let b=0;b<E.length;b++){let L=E[b];L.setSize&&L.setSize(M,A)}},this.setEffects=function(M){E=M,v=E.length>0&&E[0].isRenderPass===!0;let A=a.width,b=a.height;E.length>0&&o===null&&(o=new We(A,b,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new We(A,b,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&E.some(R=>R.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new bi(A,b),r===!0&&(c.format=li,c.type=xs)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let R=0;R<E.length;R++){let B=E[R];B.setSize&&B.setSize(A,b),L&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(M,A){if(p||M.toneMapping===oi&&E.length===0)return!1;if(y=A,A!==null){let b=A.width,L=A.height;(a.width!==b||a.height!==L)&&this.setSize(b,L)}return v===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=oi,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=m,p=!0;let A=performance.now(),b=(A-C)/1e3;C=A;let L=a,R=o;for(let B=0;B<E.length;B++){let H=E[B];H.enabled!==!1&&(H.render(M,R,L,b),H.needsSwap!==!1&&(L=R,R=R===o?l:o))}if(g!==M.outputColorSpace||_!==M.toneMapping){g=M.outputColorSpace,_=M.toneMapping,d.defines={},Ae.getTransfer(g)===ye&&(d.defines.SRGB_TRANSFER="");let B=fA[_];B&&(d.defines[B]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(u,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}function lr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xl(i,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function AA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(qe(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function _A(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function xA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;Ud.set(n),i.uniformMatrix2fv(this.addr,!1,Ud),Xe(e,n)}}function vA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;Dd.set(n),i.uniformMatrix3fv(this.addr,!1,Dd),Xe(e,n)}}function yA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(qe(e,n))return;Ld.set(n),i.uniformMatrix4fv(this.addr,!1,Ld),Xe(e,n)}}function SA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function MA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function EA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function wA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function TA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(qe(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function CA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(qe(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function RA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(qe(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function IA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl($d):r=Kd,e.setTexture2D(t||r,s)}function PA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function LA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(Zd):r=nf,e.setTextureCube(t||r,s)}function DA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function UA(i){switch(i){case 5126:return mA;case 35664:return gA;case 35665:return AA;case 35666:return _A;case 35674:return xA;case 35675:return vA;case 35676:return yA;case 5124:case 35670:return SA;case 35667:case 35671:return bA;case 35668:case 35672:return MA;case 35669:case 35673:return EA;case 5125:return wA;case 36294:return TA;case 36295:return CA;case 36296:return RA;case 35678:case 36198:case 36298:case 36306:case 35682:return IA;case 35679:case 36299:case 36307:return PA;case 35680:case 36300:case 36308:case 36293:return LA;case 36289:case 36303:case 36311:case 36292:return DA}}function NA(i,t){i.uniform1fv(this.addr,t)}function FA(i,t){let e=lr(t,this.size,2);i.uniform2fv(this.addr,e)}function BA(i,t){let e=lr(t,this.size,3);i.uniform3fv(this.addr,e)}function OA(i,t){let e=lr(t,this.size,4);i.uniform4fv(this.addr,e)}function kA(i,t){let e=lr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zA(i,t){let e=lr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function HA(i,t){let e=lr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function VA(i,t){i.uniform1iv(this.addr,t)}function GA(i,t){i.uniform2iv(this.addr,t)}function WA(i,t){i.uniform3iv(this.addr,t)}function qA(i,t){i.uniform4iv(this.addr,t)}function XA(i,t){i.uniform1uiv(this.addr,t)}function jA(i,t){i.uniform2uiv(this.addr,t)}function JA(i,t){i.uniform3uiv(this.addr,t)}function YA(i,t){i.uniform4uiv(this.addr,t)}function QA(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jl($d):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function KA(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ef,r[a])}function $A(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jl(Zd):a=nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function ZA(i,t,e){let n=this.cache,s=t.length,r=Xl(e,s);qe(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tf,r[a])}function t1(i){switch(i){case 5126:return NA;case 35664:return FA;case 35665:return BA;case 35666:return OA;case 35674:return kA;case 35675:return zA;case 35676:return HA;case 5124:case 35670:return VA;case 35667:case 35671:return GA;case 35668:case 35672:return WA;case 35669:case 35673:return qA;case 5125:return XA;case 36294:return jA;case 36295:return JA;case 36296:return YA;case 35678:case 36198:case 36298:case 36306:case 35682:return QA;case 35679:case 36299:case 36307:return KA;case 35680:case 36300:case 36308:case 36293:return $A;case 36289:case 36303:case 36311:case 36292:return ZA}}function Nd(i,t){i.seq.push(t),i.map[t.id]=t}function e1(i,t,e){let n=i.name,s=n.length;for(Mh.lastIndex=0;;){let r=Mh.exec(n),a=Mh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Nd(e,c===void 0?new Th(o,i,t):new Ch(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Rh(o),Nd(e,d)),e=d}}}function Fd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function s1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function r1(i){Ae._getMatrix(Bd,Ae.workingColorSpace,i);let t=`mat3( ${Bd.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case ye:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Od(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s1(i.getShaderSource(t),o)}else return r}function a1(i,t){let e=r1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function l1(i,t){let e=o1[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c1(){Ae.getLuminanceCoefficients(Hl);let i=Hl.x.toFixed(4),t=Hl.y.toFixed(4),e=Hl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ta).join(`
`)}function u1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function d1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ta(i){return i!==""}function kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function Ih(i){return i.replace(f1,p1)}function p1(i,t){let e=fe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ih(e)}function Hd(i){return i.replace(m1,g1)}function g1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _1(i){return A1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function v1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":x1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function S1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":y1[i.combine]||"ENVMAP_BLENDING_NONE"}function b1(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v1(e),d=S1(e),u=h1(e),f=u1(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ta).join(`
`),p.length>0&&(p+=`
`)):(_=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ta).join(`
`),p=[Vd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?fe.tonemapping_pars_fragment:"",e.toneMapping!==oi?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ta).join(`
`)),a=Ih(a),a=kd(a,e),a=zd(a,e),o=Ih(o),o=kd(o,e),o=zd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,E=m+p+o,v=Fd(s,s.VERTEX_SHADER,y),C=Fd(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,C),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g)||"",H=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(C)||"",z=B.trim(),V=H.trim(),Y=F.trim(),W=!0,ct=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,C);else{let Q=Od(s,v,"vertex"),at=Od(s,C,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+Q+`
`+at)}else z!==""?ee("WebGLProgram: Program Info Log:",z):(V===""||Y==="")&&(ct=!1);ct&&(R.diagnostics={runnable:W,programLog:z,vertexShader:{log:V,prefix:_},fragmentShader:{log:Y,prefix:p}})}s.deleteShader(v),s.deleteShader(C),A=new ar(s,g),b=d1(s,g)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,n1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=C,this}function E1(i){return i===Qi||i===ba||i===Ma}function w1(i,t,e,n,s,r){let a=new qs,o=new Ph,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(A){return l.add(A),A===0?"uv":`uv${A}`}function g(A,b,L,R,B,H){let F=R.fog,z=B.geometry,V=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?R.environment:null,Y=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,W=t.get(A.envMap||V,Y),ct=u[A.type],Q=n.precision;A.precision!==null&&(Q=n.getMaxPrecision(A.precision),Q!==A.precision&&ee("WebGLProgram.getParameters:",A.precision,"not supported, using",Q,"instead."));let at=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,vt=at!==void 0?at.length:0,Nt=0;z.morphAttributes.position!==void 0&&(Nt=1),z.morphAttributes.normal!==void 0&&(Nt=2),z.morphAttributes.color!==void 0&&(Nt=3);let se,nt,Rt,kt;if(ct){let Ut=_n[ct];se=Ut.vertexShader,nt=Ut.fragmentShader}else{se=A.vertexShader,nt=A.fragmentShader;let Ut=o.getVertexShaderStage(A),ue=o.getFragmentShaderStage(A);o.update(A,Ut,ue),Rt=Ut.id,kt=ue.id}let st=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),dt=B.isInstancedMesh===!0,qt=B.isBatchedMesh===!0,Ft=!!A.map,Wt=!!A.matcap,Yt=!!W,et=Yt&&W.isPMREMTexture===!0,At=!!A.aoMap,gt=!!A.lightMap,yt=!!A.bumpMap&&A.wireframe===!1,_t=!!A.normalMap,Jt=!!A.displacementMap,Ot=!!A.emissiveMap,Qt=!!A.metalnessMap,he=!!A.roughnessMap,_e=A.anisotropy>0,D=A.clearcoat>0,Me=A.diffuseRoughness>0,Zt=A.dispersion>0,pe=A.retroreflectivity>0,ht=A.iridescence>0,Te=A.sheen>0,Kt=A.transmission>0,Xt=_e&&!!A.anisotropyMap,T=D&&!!A.clearcoatMap,x=D&&!!A.clearcoatNormalMap,q=D&&!!A.clearcoatRoughnessMap,ft=Me&&!!A.diffuseRoughnessMap,lt=ht&&!!A.iridescenceMap,bt=ht&&!!A.iridescenceThicknessMap,Tt=Te&&!!A.sheenColorMap,it=Te&&!!A.sheenRoughnessMap,Z=!!A.specularMap,Et=!!A.specularColorMap,zt=!!A.specularIntensityMap,P=Kt&&!!A.transmissionMap,tt=Kt&&!!A.thicknessMap,mt=!!A.gradientMap,xt=!!A.alphaMap,Ct=A.alphaTest>0,It=!!A.alphaHash,$t=!!A.extensions,pt=oi;A.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(pt=i.toneMapping);let ce=et?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Gt={shaderID:ct,shaderType:A.type,shaderName:A.name,vertexShader:se,fragmentShader:nt,defines:A.defines,customVertexShaderID:Rt,customFragmentShaderID:kt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:Q,batching:qt,batchingColor:qt&&B._colorsTexture!==null,instancing:dt,instancingColor:dt&&B.instanceColor!==null,instancingMorph:dt&&B.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Ft,matcap:Wt,envMap:Yt,envMapMode:Yt&&W.mapping,envMapPMREM:et,envMapMaxLod:et?ce.length-1:null,envMapSize:et?ce[0].width:null,aoMap:At,lightMap:gt,bumpMap:yt,normalMap:_t,displacementMap:Jt,emissiveMap:Ot,normalMapObjectSpace:_t&&A.normalMapType===ld,normalMapTangentSpace:_t&&A.normalMapType===Ol,packedNormalMap:_t&&A.normalMapType===Ol&&E1(A.normalMap.format),metalnessMap:Qt,roughnessMap:he,anisotropy:_e,anisotropyMap:Xt,clearcoat:D,clearcoatMap:T,clearcoatNormalMap:x,clearcoatRoughnessMap:q,diffuseRoughness:Me,diffuseRoughnessMap:ft,dispersion:Zt,retroreflection:pe,iridescence:ht,iridescenceMap:lt,iridescenceThicknessMap:bt,sheen:Te,sheenColorMap:Tt,sheenRoughnessMap:it,specularMap:Z,specularColorMap:Et,specularIntensityMap:zt,transmission:Kt,transmissionMap:P,thicknessMap:tt,gradientMap:mt,opaque:A.transparent===!1&&A.blending===sr&&A.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ct,alphaHash:It,combine:A.combine,mapUv:Ft&&f(A.map.channel),aoMapUv:At&&f(A.aoMap.channel),lightMapUv:gt&&f(A.lightMap.channel),bumpMapUv:yt&&f(A.bumpMap.channel),normalMapUv:_t&&f(A.normalMap.channel),displacementMapUv:Jt&&f(A.displacementMap.channel),emissiveMapUv:Ot&&f(A.emissiveMap.channel),metalnessMapUv:Qt&&f(A.metalnessMap.channel),roughnessMapUv:he&&f(A.roughnessMap.channel),anisotropyMapUv:Xt&&f(A.anisotropyMap.channel),clearcoatMapUv:T&&f(A.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(A.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&f(A.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(A.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&f(A.sheenColorMap.channel),sheenRoughnessMapUv:it&&f(A.sheenRoughnessMap.channel),specularMapUv:Z&&f(A.specularMap.channel),specularColorMapUv:Et&&f(A.specularColorMap.channel),specularIntensityMapUv:zt&&f(A.specularIntensityMap.channel),transmissionMapUv:P&&f(A.transmissionMap.channel),thicknessMapUv:tt&&f(A.thicknessMap.channel),alphaMapUv:xt&&f(A.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(_t||_e),vertexNormals:!!z.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(Ft||xt),fog:!!F,useFog:A.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||z.attributes.normal===void 0&&_t===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Nt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Ft&&A.map.isVideoTexture===!0&&Ae.getTransfer(A.map.colorSpace)===ye,decodeVideoTextureEmissive:Ot&&A.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(A.emissiveMap.colorSpace)===ye,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===On,flipSided:A.side===Ze,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:$t&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&A.extensions.multiDraw===!0||qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)b.push(L),b.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(p(b,A),m(b,A)),b.push(A.customProgramCacheKey),b.join()}function p(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapPMREM),A.push(b.envMapMaxLod),A.push(b.envMapSize),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.diffuseRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.numSunLights),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numSunLightShadows),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbeGrids),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function m(A,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function y(A){let b=u[A.type],L;if(b){let R=_n[b];L=zn.clone(R.uniforms)}else L=A.uniforms;return L}function E(A,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new b1(i,b,A,s),c.push(L),h.set(b,L)),L}function v(A){if(--A.usedTimes===0){let b=c.indexOf(A);c[b]=c[c.length-1],c.pop(),h.delete(A.cacheKey),A.destroy()}}function C(A){o.remove(A)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:C,programs:c,dispose:M}}function T1(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function C1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Gd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let y=i[t];return y===void 0?(y={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=y):(y.id=u.id,y.object=u,y.geometry=f,y.material=g,y.materialVariant=a(u),y.groupOrder=_,y.renderOrder=u.renderOrder,y.z=p,y.group=m),t++,y}function l(u,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let E=o(u,f,g,_,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):e.push(E)}function c(u,f,g,_,p,m){let y=o(u,f,g,_,p,m);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(u,f){e.length>1&&e.sort(u||C1),n.length>1&&n.sort(f||Gd),s.length>1&&s.sort(f||Gd)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function R1(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Wd,i.set(n,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function I1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new ne};break;case"SpotLight":e={position:new I,direction:new I,color:new ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new ne,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new ne,groundColor:new ne};break;case"RectAreaLight":e={color:new ne,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function P1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function D1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U1(i){let t=new I1,e=P1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Se,a=new Se;function o(c){let h=0,d=0,u=0,f=0,g=0,_=0,p=0,m=0,y=0,E=0,v=0,C=0,M=0,A=0,b=0,L=0;c.sort(D1);for(let B=0,H=c.length;B<H;B++){let F=c[B],z=F.color,V=F.intensity,Y=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Qi?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*V,d+=z.g*V,u+=z.b*V;else if(F.isSunLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),n.sunShadow[g]=at,n.sunShadowMap[g]=W;let vt=Q.getViewportCount();for(let Nt=0;Nt<vt;Nt++)n.sunShadowMatrix[_+Nt]=Q.getMatrix(Nt),n.sunShadowCascade[_+Nt]=Q._cascadeData[Nt];_+=vt,g++}n.sun[f]=ct,f++}else if(F.isDirectionalLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Q=F.shadow,at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,n.directionalShadow[p]=at,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=F.shadow.matrix,C++}n.directional[p]=ct,p++}else if(F.isSpotLight){let ct=t.get(F);ct.position.setFromMatrixPosition(F.matrixWorld),ct.color.copy(z).multiplyScalar(V),ct.distance=Y,ct.coneCos=Math.cos(F.angle),ct.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ct.decay=F.decay,n.spot[y]=ct;let Q=F.shadow;if(F.map&&(n.spotLightMap[b]=F.map,b++,Q.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[y]=Q.matrix,F.castShadow){let at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,n.spotShadow[y]=at,n.spotShadowMap[y]=W,A++}y++}else if(F.isRectAreaLight){let ct=t.get(F);ct.color.copy(z).multiplyScalar(V),ct.halfWidth.set(F.width*.5,0,0),ct.halfHeight.set(0,F.height*.5,0),n.rectArea[E]=ct,E++}else if(F.isPointLight){let ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),ct.distance=F.distance,ct.decay=F.decay,F.castShadow){let Q=F.shadow,at=e.get(F);at.shadowIntensity=Q.intensity,at.shadowBias=Q.bias,at.shadowNormalBias=Q.normalBias,at.shadowRadius=Q.radius,at.shadowMapSize=Q.mapSize,at.shadowCameraNear=Q.camera.near,at.shadowCameraFar=Q.camera.far,n.pointShadow[m]=at,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=F.shadow.matrix,M++}n.point[m]=ct,m++}else if(F.isHemisphereLight){let ct=t.get(F);ct.skyColor.copy(F.color).multiplyScalar(V),ct.groundColor.copy(F.groundColor).multiplyScalar(V),n.hemi[v]=ct,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==y||R.rectAreaLength!==E||R.hemiLength!==v||R.numSunShadows!==g||R.numDirectionalShadows!==C||R.numPointShadows!==M||R.numSpotShadows!==A||R.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=p,n.spot.length=y,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=y,R.rectAreaLength=E,R.hemiLength=v,R.numSunShadows=g,R.numDirectionalShadows=C,R.numPointShadows=M,R.numSpotShadows=A,R.numSpotMaps=b,n.version=L1++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,E=c.length;y<E;y++){let v=c[y];if(v.isSunLight){let C=n.sun[d];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let C=n.directional[u];C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),u++}else if(v.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),C.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let C=n.rectArea[_];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),C.halfWidth.set(v.width*.5,0,0),C.halfHeight.set(0,v.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(v.matrixWorld),C.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(v.matrixWorld),C.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function qd(i){let t=new U1(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function N1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qd(i),t.set(s,[o])):r>=a.length?(o=new qd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function z1(i,t,e){let n=new Oi,s=new rt,r=new rt,a=new be,o=new Ho,l=new Vo,c={},h=e.maxTextureSize,d={[Ji]:Ze,[Ze]:Ji,[On]:On},u=new Fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:F1,fragmentShader:B1}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new He(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ps;let m=this.type;this.render=function(M,A,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===ku&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ps);let L=i.getRenderTarget(),R=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Ti),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=m!==this.type;F&&A.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(V=>V.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,V=M.length;z<V;z++){let Y=M[z],W=Y.shadow;if(W===void 0){ee("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ct=W.getFrameExtents();s.multiply(ct),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ct.x),s.x=r.x*ct.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ct.y),s.y=r.y*ct.y,W.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=Q,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===ir){if(Y.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new We(s.x,s.y,{format:Qi,type:tn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new bi(s.x,s.y,kn),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=ri,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ne,W.map.depthTexture.magFilter=Ne}else Y.isPointLight?(W.map=new Ca(s.x),W.map.depthTexture=new Or(s.x,Kn)):(W.map=new We(s.x,s.y),W.map.depthTexture=new bi(s.x,s.y,Kn)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=ri,this.type===ps?(W.map.depthTexture.compareFunction=Q?uh:hh,W.map.depthTexture.minFilter=$e,W.map.depthTexture.magFilter=$e):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Ne,W.map.depthTexture.magFilter=Ne);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let at=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,b);let vt=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Nt=0;Nt<at;Nt++){let se=W.getCamera(Nt);if(Y.isPointLight){let nt=W.camera,Rt=W.matrix,kt=Y.distance||nt.far;kt!==nt.far&&(nt.far=kt,nt.updateProjectionMatrix()),wa.setFromMatrixPosition(Y.matrixWorld),nt.position.copy(wa),Eh.copy(nt.position),Eh.add(O1[Nt]),nt.up.copy(k1[Nt]),nt.lookAt(Eh),nt.updateMatrixWorld(),Rt.makeTranslation(-wa.x,-wa.y,-wa.z),Xd.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Xd,nt.coordinateSystem,nt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Nt),i.clear();else{Nt===0&&(i.setRenderTarget(W.map),i.clear());let nt=W.getViewport(Nt);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),H.viewport(a)}n=W.getFrustum(Nt),v(A,b,se,Y,vt,this.type)}W.isPointLightShadow!==!0&&this.type===ir&&y(W,b),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(L,R,B)};function y(M,A){let b=t.update(_);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new We(s.x,s.y,{format:Qi,type:tn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,b,u,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,b,f,_,null)}function E(M,A,b,L){let R=null,B=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(B!==void 0)R=B;else if(R=b.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let H=R.uuid,F=A.uuid,z=c[H];z===void 0&&(z={},c[H]=z);let V=z[F];V===void 0&&(V=R.clone(),z[F]=V,A.addEventListener("dispose",C)),R=V}if(R.visible=A.visible,R.wireframe=A.wireframe,L===ir?R.side=A.shadowSide!==null?A.shadowSide:A.side:R.side=A.shadowSide!==null?A.shadowSide:d[A.side],R.alphaMap=A.alphaMap,R.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,R.map=A.map,R.clipShadows=A.clipShadows,R.clippingPlanes=A.clippingPlanes,R.clipIntersection=A.clipIntersection,R.displacementMap=A.displacementMap,R.displacementScale=A.displacementScale,R.displacementBias=A.displacementBias,R.wireframeLinewidth=A.wireframeLinewidth,R.linewidth=A.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let H=i.properties.get(R);H.light=b}return R}function v(M,A,b,L,R,B){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&B===ir)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let z=t.update(M),V=M.material;if(Array.isArray(V)){let Y=z.groups;for(let W=0,ct=Y.length;W<ct;W++){let Q=Y[W],at=V[Q.materialIndex];if(at&&at.visible){let vt=E(M,at,L,B);M.onBeforeShadow(i,M,A,b,z,vt,Q),i.renderBufferDirect(b,null,z,vt,M,Q),M.onAfterShadow(i,M,A,b,z,vt,Q)}}}else if(V.visible){let Y=E(M,V,L,B);M.onBeforeShadow(i,M,A,b,z,Y,null),i.renderBufferDirect(b,null,z,Y,M,null),M.onAfterShadow(i,M,A,b,z,Y,null)}}let F=M.children;for(let z=0,V=F.length;z<V;z++)v(F[z],A,b,L,R,B)}function C(M){M.target.removeEventListener("dispose",C);for(let b in c){let L=c[b],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function H1(i,t){function e(){let P=!1,tt=new be,mt=null,xt=new be(0,0,0,0);return{setMask:function(Ct){mt!==Ct&&!P&&(i.colorMask(Ct,Ct,Ct,Ct),mt=Ct)},setLocked:function(Ct){P=Ct},setClear:function(Ct,It,$t,pt,ce){ce===!0&&(Ct*=pt,It*=pt,$t*=pt),tt.set(Ct,It,$t,pt),xt.equals(tt)===!1&&(i.clearColor(Ct,It,$t,pt),xt.copy(tt))},reset:function(){P=!1,mt=null,xt.set(-1,0,0,0)}}}function n(){let P=!1,tt=!1,mt=null,xt=null,Ct=null;return{setReversed:function(It){if(tt!==It){let $t=t.get("EXT_clip_control");It?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),tt=It;let pt=Ct;Ct=null,this.setClear(pt)}},getReversed:function(){return tt},setTest:function(It){It?ot(i.DEPTH_TEST):dt(i.DEPTH_TEST)},setMask:function(It){mt!==It&&!P&&(i.depthMask(It),mt=It)},setFunc:function(It){if(tt&&(It=_d[It]),xt!==It){switch(It){case _o:i.depthFunc(i.NEVER);break;case xo:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case So:i.depthFunc(i.GEQUAL);break;case bo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=It}},setLocked:function(It){P=It},setClear:function(It){Ct!==It&&(Ct=It,tt&&(It=1-It),i.clearDepth(It))},reset:function(){P=!1,mt=null,xt=null,Ct=null,tt=!1}}}function s(){let P=!1,tt=null,mt=null,xt=null,Ct=null,It=null,$t=null,pt=null,ce=null;return{setTest:function(Gt){P||(Gt?ot(i.STENCIL_TEST):dt(i.STENCIL_TEST))},setMask:function(Gt){tt!==Gt&&!P&&(i.stencilMask(Gt),tt=Gt)},setFunc:function(Gt,Ut,ue){(mt!==Gt||xt!==Ut||Ct!==ue)&&(i.stencilFunc(Gt,Ut,ue),mt=Gt,xt=Ut,Ct=ue)},setOp:function(Gt,Ut,ue){(It!==Gt||$t!==Ut||pt!==ue)&&(i.stencilOp(Gt,Ut,ue),It=Gt,$t=Ut,pt=ue)},setLocked:function(Gt){P=Gt},setClear:function(Gt){ce!==Gt&&(i.clearStencil(Gt),ce=Gt)},reset:function(){P=!1,tt=null,mt=null,xt=null,Ct=null,It=null,$t=null,pt=null,ce=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,C=null,M=null,A=null,b=new ne(0,0,0),L=0,R=!1,B=null,H=null,F=null,z=null,V=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ct=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ct=parseFloat(/^WebGL (\d)/.exec(Q)[1]),W=ct>=1):Q.indexOf("OpenGL ES")!==-1&&(ct=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),W=ct>=2);let at=null,vt={},Nt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),nt=new be().fromArray(Nt),Rt=new be().fromArray(se);function kt(P,tt,mt,xt){let Ct=new Uint8Array(4),It=i.createTexture();i.bindTexture(P,It),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<mt;$t++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(tt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return It}let st={};st[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(i.DEPTH_TEST),a.setFunc(zs),_t(!1),Jt(Yc),ot(i.CULL_FACE),gt(Ti);function ot(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function dt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function qt(P,tt){return P===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===tt&&u[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),u[i.DRAW_FRAMEBUFFER]=tt,u[i.READ_FRAMEBUFFER]=tt,!0):u[P]===tt?!1:(i.bindFramebuffer(P,tt),u[P]=tt,!0)}function Ft(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),u[P]||null}function Wt(P,tt){let mt=g,xt=!1;if(P){mt=f.get(tt),mt===void 0&&(mt=[],f.set(tt,mt));let Ct=P.textures;if(mt.length!==Ct.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let It=0,$t=Ct.length;It<$t;It++)mt[It]=i.COLOR_ATTACHMENT0+It;mt.length=Ct.length,xt=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,xt=!0);xt&&i.drawBuffers(mt)}function Yt(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let et={[gs]:i.FUNC_ADD,[Hu]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};et[Gu]=i.MIN,et[Wu]=i.MAX;let At={[qu]:i.ZERO,[Xu]:i.ONE,[ju]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[Zu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Yu]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[Zc]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Qu]:i.ONE_MINUS_DST_ALPHA,[td]:i.CONSTANT_COLOR,[ed]:i.ONE_MINUS_CONSTANT_COLOR,[nd]:i.CONSTANT_ALPHA,[id]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(P,tt,mt,xt,Ct,It,$t,pt,ce,Gt){if(P===Ti){p===!0&&(dt(i.BLEND),p=!1);return}if(p===!1&&(ot(i.BLEND),p=!0),P!==zu){if(P!==m||Gt!==R){if((y!==gs||C!==gs)&&(i.blendEquation(i.FUNC_ADD),y=gs,C=gs),Gt)switch(P){case sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFunc(i.ONE,i.ONE);break;case Qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",P);break}else switch(P){case sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qc:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kc:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",P);break}E=null,v=null,M=null,A=null,b.set(0,0,0),L=0,m=P,R=Gt}return}Ct=Ct||tt,It=It||mt,$t=$t||xt,(tt!==y||Ct!==C)&&(i.blendEquationSeparate(et[tt],et[Ct]),y=tt,C=Ct),(mt!==E||xt!==v||It!==M||$t!==A)&&(i.blendFuncSeparate(At[mt],At[xt],At[It],At[$t]),E=mt,v=xt,M=It,A=$t),(pt.equals(b)===!1||ce!==L)&&(i.blendColor(pt.r,pt.g,pt.b,ce),b.copy(pt),L=ce),m=P,R=!1}function yt(P,tt){P.side===On?dt(i.CULL_FACE):ot(i.CULL_FACE);let mt=P.side===Ze;tt&&(mt=!mt),_t(mt),P.blending===sr&&P.transparent===!1?gt(Ti):gt(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let xt=P.stencilWrite;o.setTest(xt),xt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Qt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ot(i.SAMPLE_ALPHA_TO_COVERAGE):dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function _t(P){B!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),B=P)}function Jt(P){P!==Bu?(ot(i.CULL_FACE),P!==H&&(P===Yc?i.cullFace(i.BACK):P===Ou?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):dt(i.CULL_FACE),H=P}function Ot(P){P!==F&&(W&&i.lineWidth(P),F=P)}function Qt(P,tt,mt){P?(ot(i.POLYGON_OFFSET_FILL),(z!==tt||V!==mt)&&(z=tt,V=mt,a.getReversed()&&(tt=-tt,mt=-mt),i.polygonOffset(tt,mt))):dt(i.POLYGON_OFFSET_FILL)}function he(P){P?ot(i.SCISSOR_TEST):dt(i.SCISSOR_TEST)}function _e(P){P===void 0&&(P=i.TEXTURE0+Y-1),at!==P&&(i.activeTexture(P),at=P)}function D(P,tt,mt){mt===void 0&&(at===null?mt=i.TEXTURE0+Y-1:mt=at);let xt=vt[mt];xt===void 0&&(xt={type:void 0,texture:void 0},vt[mt]=xt),(xt.type!==P||xt.texture!==tt)&&(at!==mt&&(i.activeTexture(mt),at=mt),i.bindTexture(P,tt||st[P]),xt.type=P,xt.texture=tt)}function Me(){let P=vt[at];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Zt(){try{i.compressedTexImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function pe(){try{i.compressedTexImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function ht(){try{i.texSubImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function Te(){try{i.texSubImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function Xt(){try{i.compressedTexSubImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function T(){try{i.texStorage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function q(){try{i.texImage2D(...arguments)}catch(P){ie("WebGLState:",P)}}function ft(){try{i.texImage3D(...arguments)}catch(P){ie("WebGLState:",P)}}function lt(P){return d[P]!==void 0?d[P]:i.getParameter(P)}function bt(P,tt){d[P]!==tt&&(i.pixelStorei(P,tt),d[P]=tt)}function Tt(P){nt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),nt.copy(P))}function it(P){Rt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Rt.copy(P))}function Z(P,tt){let mt=c.get(tt);mt===void 0&&(mt=new WeakMap,c.set(tt,mt));let xt=mt.get(P);xt===void 0&&(xt=i.getUniformBlockIndex(tt,P.name),i.uniformBlockBinding(tt,xt,xt),mt.set(P,xt))}function Et(P,tt,mt){let Ct=c.get(tt).get(P);l[Ct]!==mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,mt),l[Ct]=mt)}function zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},at=null,vt={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,E=null,v=null,C=null,M=null,A=null,b=new ne(0,0,0),L=0,R=!1,B=null,H=null,F=null,z=null,V=null,nt.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:dt,bindFramebuffer:qt,getBoundFramebuffer:Ft,drawBuffers:Wt,useProgram:Yt,setBlending:gt,setMaterial:yt,setFlipSided:_t,setCullFace:Jt,setLineWidth:Ot,setPolygonOffset:Qt,setScissorTest:he,activeTexture:_e,bindTexture:D,unbindTexture:Me,compressedTexImage2D:Zt,compressedTexImage3D:pe,texImage2D:q,texImage3D:ft,pixelStorei:bt,getParameter:lt,updateUBOMapping:Z,uniformBlockBinding:Et,texStorage2D:T,texStorage3D:x,texSubImage2D:ht,texSubImage3D:Te,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Xt,scissor:Tt,viewport:it,reset:zt}}function V1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,x){return p?new OffscreenCanvas(T,x):Rr("canvas")}function y(T,x,q){let ft=1,lt=Xt(T);if((lt.width>q||lt.height>q)&&(ft=q/Math.max(lt.width,lt.height)),ft<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let bt=Math.floor(ft*lt.width),Tt=Math.floor(ft*lt.height);u===void 0&&(u=m(bt,Tt));let it=x?m(bt,Tt):u;return it.width=bt,it.height=Tt,it.getContext("2d").drawImage(T,0,0,bt,Tt),ee("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+bt+"x"+Tt+")."),it}else return"data"in T&&ee("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),T;return T}function E(T){return T.type===kn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function v(T){i.generateMipmap(T)}function C(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,x,q,ft,lt,bt=!1){if(T!==null){if(i[T]!==void 0)return i[T];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Tt;ft&&(Tt=t.get("EXT_texture_norm16"),Tt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=x;if(x===i.RED&&(q===i.FLOAT&&(it=i.R32F),q===i.HALF_FLOAT&&(it=i.R16F),q===i.UNSIGNED_BYTE&&(it=i.R8),q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.R16_EXT),q===i.SHORT&&Tt&&(it=Tt.R16_SNORM_EXT)),x===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.R8UI),q===i.UNSIGNED_SHORT&&(it=i.R16UI),q===i.UNSIGNED_INT&&(it=i.R32UI),q===i.BYTE&&(it=i.R8I),q===i.SHORT&&(it=i.R16I),q===i.INT&&(it=i.R32I)),x===i.RG&&(q===i.FLOAT&&(it=i.RG32F),q===i.HALF_FLOAT&&(it=i.RG16F),q===i.UNSIGNED_BYTE&&(it=i.RG8),q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RG16_EXT),q===i.SHORT&&Tt&&(it=Tt.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RG8UI),q===i.UNSIGNED_SHORT&&(it=i.RG16UI),q===i.UNSIGNED_INT&&(it=i.RG32UI),q===i.BYTE&&(it=i.RG8I),q===i.SHORT&&(it=i.RG16I),q===i.INT&&(it=i.RG32I)),x===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGB8UI),q===i.UNSIGNED_SHORT&&(it=i.RGB16UI),q===i.UNSIGNED_INT&&(it=i.RGB32UI),q===i.BYTE&&(it=i.RGB8I),q===i.SHORT&&(it=i.RGB16I),q===i.INT&&(it=i.RGB32I)),x===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),q===i.UNSIGNED_INT&&(it=i.RGBA32UI),q===i.BYTE&&(it=i.RGBA8I),q===i.SHORT&&(it=i.RGBA16I),q===i.INT&&(it=i.RGBA32I)),x===i.RGB&&(q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RGB16_EXT),q===i.SHORT&&Tt&&(it=Tt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),x===i.RGBA){let Z=bt?Cr:Ae.getTransfer(lt);q===i.FLOAT&&(it=i.RGBA32F),q===i.HALF_FLOAT&&(it=i.RGBA16F),q===i.UNSIGNED_BYTE&&(it=Z===ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Tt&&(it=Tt.RGBA16_EXT),q===i.SHORT&&Tt&&(it=Tt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function A(T,x){let q;return T?x===null||x===Kn||x===xs?q=i.DEPTH24_STENCIL8:x===kn?q=i.DEPTH32F_STENCIL8:x===rr&&(q=i.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Kn||x===xs?q=i.DEPTH_COMPONENT24:x===kn?q=i.DEPTH_COMPONENT32F:x===rr&&(q=i.DEPTH_COMPONENT16),q}function b(T,x){return E(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ne&&T.minFilter!==$e?Math.log2(Math.max(x.width,x.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?x.mipmaps.length:1}function L(T){let x=new WeakRef(T);n.get(T).__ref=x,g.add(x),_.register(T,x,x)}function R(T){let x=n.get(T).__ref;x!==void 0&&(g.delete(x),_.unregister(x))}function B(T){F(T.target)}function H(T){z(T.target)}function F(T){T.removeEventListener("dispose",B),R(T),Y(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function z(T){T.removeEventListener("dispose",H),R(T),ct(T)}function V(){for(let T of g){let x=T.deref();x!==void 0&&(x.isRenderTarget===!0?z(x):F(x))}g.clear(),d.clear()}function Y(T){let x=n.get(T);if(x.__webglInit===void 0)return;let q=T.source,ft=f.get(q);if(ft){let lt=ft[x.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&W(T),Object.keys(ft).length===0&&f.delete(q)}n.remove(T)}function W(T){let x=n.get(T);i.deleteTexture(x.__webglTexture);let q=T.source,ft=f.get(q);delete ft[x.__cacheKey],a.memory.textures--}function ct(T){let x=n.get(T);x.__depthDisposeCallback&&x.__depthDisposeCallback();let q=T.depthTexture;if(q&&q.renderTarget===T&&F(q),T.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(x.__webglFramebuffer[lt]))for(let bt=0;bt<x.__webglFramebuffer[lt].length;bt++)i.deleteFramebuffer(x.__webglFramebuffer[lt][bt]);else i.deleteFramebuffer(x.__webglFramebuffer[lt]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[lt])}else{if(Array.isArray(x.__webglFramebuffer))for(let lt=0;lt<x.__webglFramebuffer.length;lt++)i.deleteFramebuffer(x.__webglFramebuffer[lt]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let lt=0;lt<x.__webglColorRenderbuffer.length;lt++)x.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[lt]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let ft=T.textures;for(let lt=0,bt=ft.length;lt<bt;lt++){let Tt=n.get(ft[lt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),a.memory.textures--),n.remove(ft[lt])}n.remove(T)}let Q=0;function at(){Q=0}function vt(){return Q}function Nt(T){Q=T}function se(){let T=Q;return T>=s.maxTextures&&ee("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,T}function nt(T){let x=[];return x.push(T.wrapS),x.push(T.wrapT),x.push(T.wrapR||0),x.push(T.magFilter),x.push(T.minFilter),x.push(T.anisotropy),x.push(T.internalFormat),x.push(T.format),x.push(T.type),x.push(T.generateMipmaps),x.push(T.mipmapsAutoUpdate),x.push(T.premultiplyAlpha),x.push(T.flipY),x.push(T.unpackAlignment),x.push(T.colorSpace),x.join()}function Rt(T,x){let q=n.get(T);if(T.isVideoTexture&&Te(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&q.__version!==T.version){let ft=T.image;if(ft===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{gt(q,T,x);return}}else T.isExternalTexture&&(q.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+x)}function kt(T,x){let q=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){gt(q,T,x);return}else T.isExternalTexture&&(q.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+x)}function st(T,x){let q=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&q.__version!==T.version){gt(q,T,x);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+x)}function ot(T,x){let q=n.get(T);if(T.version>0&&q.__version!==T.version){yt(q,T,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+x)}let dt={[ls]:i.REPEAT,[ii]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},qt={[Ne]:i.NEAREST,[el]:i.NEAREST_MIPMAP_NEAREST,[nh]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[ad]:i.LINEAR_MIPMAP_NEAREST,[_s]:i.LINEAR_MIPMAP_LINEAR},Ft={[hd]:i.NEVER,[dh]:i.ALWAYS,[ud]:i.LESS,[hh]:i.LEQUAL,[dd]:i.EQUAL,[uh]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function Wt(T,x){let q=x.magFilter,ft=x.minFilter;if(x.type===kn&&x.format!==ri&&x.format!==li&&t.has("OES_texture_float_linear")===!1&&((q!==Ne||ft!==Ne&&ft!==el)&&si("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Ne,ft=ft!==Ne&&ft!==$e&&x.mipmaps.length>0?el:Ne),i.texParameteri(T,i.TEXTURE_WRAP_S,dt[x.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,dt[x.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,dt[x.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,qt[q]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,qt[ft]),x.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,Ft[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ne||x.minFilter!==nh&&x.minFilter!==_s||x.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Yt(T,x){let q=!1;T.__webglInit===void 0&&(T.__webglInit=!0,x.addEventListener("dispose",B),L(x));let ft=x.source,lt=f.get(ft);lt===void 0&&(lt={},f.set(ft,lt));let bt=nt(x);if(bt!==T.__cacheKey){lt[bt]===void 0&&(lt[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),lt[bt].usedTimes++;let Tt=lt[T.__cacheKey];Tt!==void 0&&(lt[T.__cacheKey].usedTimes--,Tt.usedTimes===0&&W(x)),T.__cacheKey=bt,T.__webglTexture=lt[bt].texture}return q}function et(T,x,q){return Math.floor(Math.floor(T/q)/x)}function At(T,x,q,ft){let bt=T.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,q,ft,x.data);else{bt.sort((zt,P)=>zt.start-P.start);let Tt=0;for(let zt=1;zt<bt.length;zt++){let P=bt[Tt],tt=bt[zt],mt=P.start+P.count,xt=et(tt.start,x.width,4),Ct=et(P.start,x.width,4);tt.start<=mt+1&&xt===Ct&&et(tt.start+tt.count-1,x.width,4)===xt?P.count=Math.max(P.count,tt.start+tt.count-P.start):(++Tt,bt[Tt]=tt)}bt.length=Tt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),Z=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let zt=0,P=bt.length;zt<P;zt++){let tt=bt[zt],mt=Math.floor(tt.start/4),xt=Math.ceil(tt.count/4),Ct=mt%x.width,It=Math.floor(mt/x.width),$t=xt,pt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,It),e.texSubImage2D(i.TEXTURE_2D,0,Ct,It,$t,pt,q,ft,x.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function gt(T,x,q){let ft=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ft=i.TEXTURE_3D);let lt=Yt(T,x),bt=x.source;e.bindTexture(ft,T.__webglTexture,i.TEXTURE0+q);let Tt=n.get(bt);if(bt.version!==Tt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let pt=Ae.getPrimaries(Ae.workingColorSpace),ce=x.colorSpace===Ri?null:Ae.getPrimaries(x.colorSpace),Gt=x.colorSpace===Ri||pt===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Z=y(x.image,!1,s.maxTextureSize);Z=Kt(x,Z);let Et=r.convert(x.format,x.colorSpace),zt=r.convert(x.type),P=M(x.internalFormat,Et,zt,x.normalized,x.colorSpace,x.isVideoTexture);Wt(ft,x);let tt,mt=x.mipmaps,xt=x.isVideoTexture!==!0,Ct=Tt.__version===void 0||lt===!0,It=bt.dataReady,$t=b(x,Z);if(x.isDepthTexture)P=A(x.format===li,x.type),Ct&&(xt?e.texStorage2D(i.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,Et,zt,null));else if(x.isDataTexture)if(mt.length>0){xt&&Ct&&e.texStorage2D(i.TEXTURE_2D,$t,P,mt[0].width,mt[0].height);for(let pt=0,ce=mt.length;pt<ce;pt++)tt=mt[pt],xt?It&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,tt.width,tt.height,Et,zt,tt.data):e.texImage2D(i.TEXTURE_2D,pt,P,tt.width,tt.height,0,Et,zt,tt.data);x.generateMipmaps=!1}else xt?(Ct&&e.texStorage2D(i.TEXTURE_2D,$t,P,Z.width,Z.height),It&&At(x,Z,Et,zt)):e.texImage2D(i.TEXTURE_2D,0,P,Z.width,Z.height,0,Et,zt,Z.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){xt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,P,mt[0].width,mt[0].height,Z.depth);for(let pt=0,ce=mt.length;pt<ce;pt++)if(tt=mt[pt],x.format!==$n)if(Et!==null)if(xt){if(It)if(x.layerUpdates.size>0){let Gt=Sh(tt.width,tt.height,x.format,x.type);for(let Ut of x.layerUpdates){let ue=tt.data.subarray(Ut*Gt/tt.data.BYTES_PER_ELEMENT,(Ut+1)*Gt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,Ut,tt.width,tt.height,1,Et,ue)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,Z.depth,Et,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pt,P,tt.width,tt.height,Z.depth,0,tt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,pt,0,0,0,tt.width,tt.height,Z.depth,Et,zt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,pt,P,tt.width,tt.height,Z.depth,0,Et,zt,tt.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{xt&&Ct&&e.texStorage2D(i.TEXTURE_2D,$t,P,mt[0].width,mt[0].height);for(let pt=0,ce=mt.length;pt<ce;pt++)tt=mt[pt],x.format!==$n?Et!==null?xt?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,pt,0,0,tt.width,tt.height,Et,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,pt,P,tt.width,tt.height,0,tt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?It&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,tt.width,tt.height,Et,zt,tt.data):e.texImage2D(i.TEXTURE_2D,pt,P,tt.width,tt.height,0,Et,zt,tt.data)}else if(x.isDataArrayTexture)if(xt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,$t,P,Z.width,Z.height,Z.depth),It)if(x.layerUpdates.size>0){let pt=Sh(Z.width,Z.height,x.format,x.type);for(let ce of x.layerUpdates){let Gt=Z.data.subarray(ce*pt/Z.data.BYTES_PER_ELEMENT,(ce+1)*pt/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,Z.width,Z.height,1,Et,zt,Gt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,Et,zt,Z.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,Et,zt,Z.data);else if(x.isData3DTexture)xt?(Ct&&e.texStorage3D(i.TEXTURE_3D,$t,P,Z.width,Z.height,Z.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,Et,zt,Z.data)):e.texImage3D(i.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,Et,zt,Z.data);else if(x.isFramebufferTexture){if(Ct)if(xt)e.texStorage2D(i.TEXTURE_2D,$t,P,Z.width,Z.height);else{let pt=Z.width,ce=Z.height;for(let Gt=0;Gt<$t;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,P,pt,ce,0,Et,zt,null),pt>>=1,ce>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pt=i.canvas;if(pt.getAttribute("content")!=="drawable"&&pt.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==pt){pt.appendChild(Z),d.add(x),pt.onpaint=ue=>{let De=ue.changedElements;for(let bn of d)De.includes(bn.image)&&(bn.needsUpdate=!0)},pt.requestPaint();return}let ce;try{ce=pt.getElementImageDefaultSize(Z)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;pt.requestPaint();return}let Gt=Math.ceil(ce.width),Ut=Math.ceil(ce.height);if(Gt===0||Ut===0)return;(Ct||T.__width!==Gt||T.__height!==Ut)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,Ut,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=Gt,T.__height=Ut),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:Gt,height:Ut}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(mt.length>0){if(xt&&Ct){let pt=Xt(mt[0]);e.texStorage2D(i.TEXTURE_2D,$t,P,pt.width,pt.height)}for(let pt=0,ce=mt.length;pt<ce;pt++)tt=mt[pt],xt?It&&e.texSubImage2D(i.TEXTURE_2D,pt,0,0,Et,zt,tt):e.texImage2D(i.TEXTURE_2D,pt,P,Et,zt,tt);x.generateMipmaps=!1}else if(xt){if(Ct){let pt=Xt(Z);e.texStorage2D(i.TEXTURE_2D,$t,P,pt.width,pt.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,zt,Z)}else e.texImage2D(i.TEXTURE_2D,0,P,Et,zt,Z);E(x)&&x.mipmapsAutoUpdate===!0&&v(ft),Tt.__version=bt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function yt(T,x,q){if(x.image.length!==6)return;let ft=Yt(T,x),lt=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+q);let bt=n.get(lt);if(lt.version!==bt.__version||ft===!0){e.activeTexture(i.TEXTURE0+q);let Tt=Ae.getPrimaries(Ae.workingColorSpace),it=x.colorSpace===Ri?null:Ae.getPrimaries(x.colorSpace),Z=x.colorSpace===Ri||Tt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let Et=x.isCompressedTexture||x.image[0].isCompressedTexture,zt=x.image[0]&&x.image[0].isDataTexture,P=[];for(let Ut=0;Ut<6;Ut++)!Et&&!zt?P[Ut]=y(x.image[Ut],!0,s.maxCubemapSize):P[Ut]=zt?x.image[Ut].image:x.image[Ut],P[Ut]=Kt(x,P[Ut]);let tt=P[0],mt=r.convert(x.format,x.colorSpace),xt=r.convert(x.type),Ct=M(x.internalFormat,mt,xt,x.normalized,x.colorSpace),It=x.isVideoTexture!==!0,$t=bt.__version===void 0||ft===!0,pt=lt.dataReady,ce=b(x,tt);Wt(i.TEXTURE_CUBE_MAP,x);let Gt;if(x.isDepthTexture){if(Ct=A(x.format===li,x.type),$t)if(It)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,tt.width,tt.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ct,tt.width,tt.height,0,mt,xt,null)}else if(Et){It&&$t&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ct,tt.width,tt.height);for(let Ut=0;Ut<6;Ut++){Gt=P[Ut].mipmaps;for(let ue=0;ue<Gt.length;ue++){let De=Gt[ue];x.format!==$n?mt!==null?It?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,0,0,De.width,De.height,mt,De.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,Ct,De.width,De.height,0,De.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,0,0,De.width,De.height,mt,xt,De.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue,Ct,De.width,De.height,0,mt,xt,De.data)}}}else{if(Gt=x.mipmaps,It&&$t){Gt.length>0&&ce++;let Ut=Xt(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,Ct,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(zt){It?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,P[Ut].width,P[Ut].height,mt,xt,P[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ct,P[Ut].width,P[Ut].height,0,mt,xt,P[Ut].data);for(let ue=0;ue<Gt.length;ue++){let bn=Gt[ue].image[Ut].image;It?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,0,0,bn.width,bn.height,mt,xt,bn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,Ct,bn.width,bn.height,0,mt,xt,bn.data)}}else{It?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,mt,xt,P[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,Ct,mt,xt,P[Ut]);for(let ue=0;ue<Gt.length;ue++){let De=Gt[ue];It?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,0,0,mt,xt,De.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,ue+1,Ct,mt,xt,De.image[Ut])}}}E(x)&&x.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),bt.__version=lt.version,x.onUpdate&&x.onUpdate(x)}T.__version=x.version}function _t(T,x,q,ft,lt,bt){let Tt=r.convert(q.format,q.colorSpace),it=r.convert(q.type),Z=M(q.internalFormat,Tt,it,q.normalized,q.colorSpace),Et=n.get(x),zt=n.get(q);if(zt.__renderTarget=x,!Et.__hasExternalTextures){let P=Math.max(1,x.width>>bt),tt=Math.max(1,x.height>>bt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,bt,Z,P,tt,x.depth,0,Tt,it,null):e.texImage2D(lt,bt,Z,P,tt,0,Tt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,lt,zt.__webglTexture,0,pe(x)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,lt,zt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(T,x,q){if(i.bindRenderbuffer(i.RENDERBUFFER,T),x.depthBuffer){let ft=x.depthTexture,lt=ft&&ft.isDepthTexture?ft.type:null,bt=A(x.stencilBuffer,lt),Tt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(x),bt,x.width,x.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(x),bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,T)}else{let ft=x.textures;for(let lt=0;lt<ft.length;lt++){let bt=ft[lt],Tt=r.convert(bt.format,bt.colorSpace),it=r.convert(bt.type),Z=M(bt.internalFormat,Tt,it,bt.normalized,bt.colorSpace);ht(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe(x),Z,x.width,x.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe(x),Z,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Z,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(T,x,q){let ft=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(x.depthTexture);lt.__renderTarget=x;let bt=ft?x.depthTexture.image[0]:x.depthTexture.image;(!lt.__webglTexture||bt.width!==x.width||bt.height!==x.height)&&(bt.width=x.width,bt.height=x.height,x.depthTexture.needsUpdate=!0),ft?ot(x.depthTexture,0):Rt(x.depthTexture,0);let Tt=lt.__webglTexture,it=pe(x),Z=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Et=x.depthTexture.format===li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===ri)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,Z,Tt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Et,Z,Tt,0);else if(x.depthTexture.format===li)ht(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,Z,Tt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,Et,Z,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(T){let x=n.get(T),q=T.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==T.depthTexture){let ft=T.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ft){let lt=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ft.removeEventListener("dispose",lt)};ft.addEventListener("dispose",lt),x.__depthDisposeCallback=lt}x.__boundDepthTexture=ft}if(T.depthTexture&&!x.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)Ot(x.__webglFramebuffer[ft],T,ft);else T.texture.mipmaps.length>0?Ot(x.__webglFramebuffer[0],T,0):Ot(x.__webglFramebuffer,T,0);else if(q){x.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ft]),x.__webglDepthbuffer[ft]===void 0)x.__webglDepthbuffer[ft]=i.createRenderbuffer(),Jt(x.__webglDepthbuffer[ft],T,!1);else{let lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,bt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Jt(x.__webglDepthbuffer,T,!1);else{let lt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,x,q){let ft=n.get(T);x!==void 0&&_t(ft.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Qt(T)}function _e(T){let x=T.texture,q=n.get(T),ft=n.get(x);T.addEventListener("dispose",H),L(T);let lt=T.textures,bt=T.isWebGLCubeRenderTarget===!0,Tt=lt.length>1;if(Tt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=x.version,a.memory.textures++),bt){q.__webglFramebuffer=[];for(let it=0;it<6;it++)if(x.mipmaps.length>0){q.__webglFramebuffer[it]=[];for(let Z=0;Z<x.mipmaps.length;Z++)q.__webglFramebuffer[it][Z]=i.createFramebuffer()}else q.__webglFramebuffer[it]=i.createFramebuffer()}else{if(x.mipmaps.length>0){q.__webglFramebuffer=[];for(let it=0;it<x.mipmaps.length;it++)q.__webglFramebuffer[it]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let it=0,Z=lt.length;it<Z;it++){let Et=n.get(lt[it]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ht(T)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let it=0;it<lt.length;it++){let Z=lt[it];q.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[it]);let Et=r.convert(Z.format,Z.colorSpace),zt=r.convert(Z.type),P=M(Z.internalFormat,Et,zt,Z.normalized,Z.colorSpace,T.isXRRenderTarget===!0),tt=pe(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,P,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,q.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),Jt(q.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),Wt(i.TEXTURE_CUBE_MAP,x);for(let it=0;it<6;it++)if(x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)_t(q.__webglFramebuffer[it][Z],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,Z);else _t(q.__webglFramebuffer[it],T,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(x)?v(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let it=0,Z=lt.length;it<Z;it++){let Et=lt[it],zt=n.get(Et),P=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(P=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,zt.__webglTexture),Wt(P,Et),_t(q.__webglFramebuffer,T,Et,i.COLOR_ATTACHMENT0+it,P,0),E(Et)&&v(P)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(it=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,ft.__webglTexture),Wt(it,x),x.mipmaps.length>0)for(let Z=0;Z<x.mipmaps.length;Z++)_t(q.__webglFramebuffer[Z],T,x,i.COLOR_ATTACHMENT0,it,Z);else _t(q.__webglFramebuffer,T,x,i.COLOR_ATTACHMENT0,it,0);E(x)?v(it):x.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Qt(T)}function D(T){let x=T.textures;for(let q=0,ft=x.length;q<ft;q++){let lt=x[q];if(E(lt)&&lt.mipmapsAutoUpdate===!0){let bt=C(T),Tt=n.get(lt).__webglTexture;e.bindTexture(bt,Tt),v(bt),e.unbindTexture()}}}let Me=[];function Zt(T){if(T.samples>0){if(ht(T)===!1){let x=T.textures,q=T.width,ft=T.height,lt=i.COLOR_BUFFER_BIT,bt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(T),it=x.length>1;if(it)for(let Et=0;Et<x.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let Et=0;Et<x.length;Et++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let zt=n.get(x[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,q,ft,0,0,q,ft,lt,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+Et),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Me.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let Et=0;Et<x.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[Et]);let zt=n.get(x[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let x=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function pe(T){return Math.min(s.maxSamples,T.samples)}function ht(T){let x=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(T){let x=a.render.frame;h.get(T)!==x&&(h.set(T,x),T.update())}function Kt(T,x){let q=T.colorSpace,ft=T.format,lt=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||q!==Tr&&q!==Ri&&(Ae.getTransfer(q)===ye?(ft!==$n||lt!==xn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",q)),x}function Xt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=at,this.getTextureUnits=vt,this.setTextureUnits=Nt,this.setTexture2D=Rt,this.setTexture2DArray=kt,this.setTexture3D=st,this.setTextureCube=ot,this.rebindTextures=he,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ht,this.dispose=V}function G1(i,t){function e(n,s=Ri){let r,a=Ae.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ah)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===sh)return i.SHORT;if(n===rr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===oh)return i.ALPHA;if(n===lh)return i.RGB;if(n===$n)return i.RGBA;if(n===ri)return i.DEPTH_COMPONENT;if(n===li)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Qi)return i.RG;if(n===al)return i.RG_INTEGER;if(n===ol)return i.RGBA_INTEGER;if(n===xa||n===va||n===ya||n===Sa)if(a===ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ll||n===cl||n===hl||n===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===fl||n===pl||n===ml||n===gl||n===ba||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===fl)return a===ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ml)return r.COMPRESSED_R11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ba)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_l||n===xl||n===vl||n===yl||n===Sl||n===bl||n===Ml||n===El||n===wl||n===Tl||n===Cl||n===Rl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_l)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pl)return a===ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ll||n===Dl||n===Ul)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ll)return a===ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Fl||n===Ma||n===Bl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ma)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function j1(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,xh(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,E):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ze&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ze&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),E=y.envMap,v=y.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(X1.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ze&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function J1(i,t,e,n){let s={},r={};function a(y,E){let v=E.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,E){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let C=E.program;n.updateUBOMapping(y,C);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let E=i.createBuffer(),v=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(y){let E=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,A=v.length;M<A;M++){let b=v[M];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],M,L,C);else h(b,M,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,E,v,C){if(u(y,E,v,C)===!0){let M=y.__offset,A=y.value;if(Array.isArray(A)){let b=0;for(let L=0;L<A.length;L++){let R=A[L],B=_(R,!0);d(R,y.__data,b),b+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else d(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function d(y,E,v){typeof y=="number"||typeof y=="boolean"?E[v]=y:y.isMatrix3?(E[v]=y.elements[0],E[v+1]=y.elements[1],E[v+2]=y.elements[2],E[v+3]=0,E[v+4]=y.elements[3],E[v+5]=y.elements[4],E[v+6]=y.elements[5],E[v+7]=0,E[v+8]=y.elements[6],E[v+9]=y.elements[7],E[v+10]=y.elements[8],E[v+11]=0):ArrayBuffer.isView(y)?E.set(y.subarray(0,E.length-v),v):y.toArray(E,v)}function u(y,E,v,C){let M=y.value,A=E+"_"+v;if(Array.isArray(M)){C[A]===void 0&&(C[A]=[]);let b=C[A],L=!1;for(let R=0;R<M.length;R++)f(M[R],b,R)===!0&&(L=!0);return L}return f(M,C,A)}function f(y,E,v){if(E[v]===void 0)return typeof y=="number"||typeof y=="boolean"?E[v]=y:ArrayBuffer.isView(y)?E[v]=y.slice():E[v]=y.clone(),!0;{let C=E[v];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return E[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function g(y){let E=y.uniforms,v=0,C=16;for(let A=0,b=E.length;A<b;A++){let L=Array.isArray(E[A])?E[A]:[E[A]];for(let R=0,B=L.length;R<B;R++){let H=L[R],F=Array.isArray(H.value)?H.value:[H.value],z=Array.isArray(E[A])||Array.isArray(H.value),V=v;for(let W=0,ct=F.length;W<ct;W++){let Q=F[W],at=_(Q,z),vt=v%C,Nt=vt%at.boundary,se=vt+Nt;v+=Nt,se!==0&&C-se<at.storage&&(v+=C-se),W===0&&(V=v),v+=at.storage}let Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((v-V)/Float32Array.BYTES_PER_ELEMENT),H.__offset=V}}let M=v%C;return M>0&&(v+=C-M),y.__size=v,y.__cache={},this}function _(y,E){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",y),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let E=y.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}function Q1(){return ci===null&&(ci=new Po(Y1,16,16,Qi,tn),ci.name="DFG_LUT",ci.minFilter=$e,ci.magFilter=$e,ci.wrapS=ii,ci.wrapT=ii,ci.generateMipmaps=!1,ci.needsUpdate=!0),ci}var hm,um,dm,fm,pm,mm,gm,Am,_m,xm,vm,ym,Sm,bm,Mm,Em,wm,Tm,Cm,Rm,Im,Pm,Lm,Dm,Um,Nm,Fm,Bm,Om,km,zm,Hm,Vm,Gm,Wm,qm,Xm,jm,Jm,Ym,Qm,Km,$m,Zm,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,Ag,_g,xg,vg,yg,Sg,bg,Mg,Eg,wg,Tg,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Bg,Og,kg,zg,Hg,Vg,Gg,Wg,qg,Xg,jg,Jg,Yg,Qg,Kg,$g,Zg,t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,h0,u0,d0,f0,p0,m0,g0,A0,_0,x0,v0,y0,S0,b0,M0,E0,w0,T0,C0,R0,I0,P0,L0,D0,U0,N0,F0,B0,O0,k0,z0,H0,V0,fe,Ca,Vl,G0,Cd,W0,wh,Dt,_n,zl,X0,Jd,Rd,$0,Z0,Yd,Qd,tA,eA,nA,Wl,fA,Kd,$d,Zd,tf,ef,nf,Id,Pd,Ld,Dd,Ud,Th,Ch,Rh,Mh,ar,n1,i1,Bd,o1,Hl,f1,m1,A1,x1,y1,M1,Ph,Lh,L1,F1,B1,O1,k1,Xd,wa,Eh,W1,q1,Dh,Uh,X1,sf,Y1,ci,ql,vn=ze(()=>{bh();bh();hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,dm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,Am=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_m=`#ifdef USE_BATCHING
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
#endif`,xm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Um=`vec3 transformedNormal = objectNormal;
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
#endif`,Nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eg=`#ifdef USE_ANISOTROPY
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ag=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,vg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Eg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d0=`uniform float backgroundBlurriness;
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,A0=`#define DISTANCE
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
}`,_0=`#define DISTANCE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,y0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,w0=`#define LAMBERT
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
}`,T0=`#define MATCAP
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
}`,C0=`#define MATCAP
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
}`,R0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,U0=`#define STANDARD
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
}`,N0=`#define TOON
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
}`,F0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,O0=`uniform vec3 diffuse;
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
}`,k0=`#include <common>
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
}`,z0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:dm,alphamap_pars_fragment:fm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:Am,batching_pars_vertex:_m,batching_vertex:xm,begin_vertex:vm,beginnormal_vertex:ym,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:Mm,clipping_planes_fragment:Em,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Tm,clipping_planes_vertex:Cm,color_fragment:Rm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,defaultnormal_vertex:Um,displacementmap_pars_vertex:Nm,displacementmap_vertex:Fm,emissivemap_fragment:Bm,emissivemap_pars_fragment:Om,colorspace_fragment:km,colorspace_pars_fragment:zm,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Gm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:eg,envmap_vertex:qm,fog_vertex:Xm,fog_pars_vertex:jm,fog_fragment:Jm,fog_pars_fragment:Ym,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:Km,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Zm,lights_pars_begin:tg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:dg,logdepthbuf_pars_fragment:fg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:Ag,map_particle_fragment:_g,map_particle_pars_fragment:xg,metalnessmap_fragment:vg,metalnessmap_pars_fragment:yg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:Mg,morphtarget_pars_vertex:Eg,morphtarget_vertex:wg,normal_fragment_begin:Tg,normal_fragment_maps:Cg,normal_pars_fragment:Rg,normal_pars_vertex:Ig,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ug,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Fg,opaque_fragment:Bg,packing:Og,premultiplied_alpha_fragment:kg,project_vertex:zg,dithering_fragment:Hg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:qg,shadowmap_pars_vertex:Xg,shadowmap_vertex:jg,shadowmask_pars_fragment:Jg,skinbase_vertex:Yg,skinning_pars_vertex:Qg,skinning_vertex:Kg,skinnormal_vertex:$g,specularmap_fragment:Zg,specularmap_pars_fragment:t0,tonemapping_fragment:e0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:d0,cube_vert:f0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distance_vert:A0,distance_frag:_0,equirect_vert:x0,equirect_frag:v0,linedashed_vert:y0,linedashed_frag:S0,meshbasic_vert:b0,meshbasic_frag:M0,meshlambert_vert:E0,meshlambert_frag:w0,meshmatcap_vert:T0,meshmatcap_frag:C0,meshnormal_vert:R0,meshnormal_frag:I0,meshphong_vert:P0,meshphong_frag:L0,meshphysical_vert:D0,meshphysical_frag:U0,meshtoon_vert:N0,meshtoon_frag:F0,points_vert:B0,points_frag:O0,shadow_vert:k0,shadow_frag:z0,sprite_vert:H0,sprite_frag:V0},Ca=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zi(5,5,5),r=new Fe({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Ti});r.uniforms.tEquirect.value=e;let a=new He(s,r),o=e.minFilter;return e.minFilter===_s&&(e.minFilter=$e),new er(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Vl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new er(1,10,null),this._boxMesh=new He(new zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ci||t.mapping===Yi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};G0=256,Cd=256,W0=512,wh=class{constructor(t){this._cubeMapGenerator=new Vl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ea(6/r),16),G0),o=Math.min(2*a,Cd),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Gl(a,!1,!1),n.texture.minFilter=$e);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=q0());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ci||t.mapping===Yi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ea(s),Cd),W0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Dt={common:{diffuse:{value:new ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ne(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new ne(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},_n={basic:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)},envMapIntensity:{value:1}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:un([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)},specular:{value:new ne(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:un([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:un([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new ne(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:un([Dt.points,Dt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:un([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:un([Dt.common,Dt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:un([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:un([Dt.sprite,Dt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distance:{uniforms:un([Dt.common,Dt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distance_vert,fragmentShader:fe.distance_frag},shadow:{uniforms:un([Dt.lights,Dt.fog,{color:{value:new ne(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};_n.physical={uniforms:un([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new ne(0)},specularColor:{value:new ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};zl={r:0,b:0,g:0},X0=new Se,Jd=new le;Jd.set(-1,0,0,0,1,0,0,0,1);Rd=256,$0=3,Z0=20,Yd=256,Qd=16,tA=3,eA=new I,nA=new ne,Wl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Vl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=eA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(nA));let p=new er(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Rd,Ea(t))}_fromTexture(t,e){t.mapping===Ci||t.mapping===Yi?this._setSize(t.image.length===0?Rd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gl(t,!1,!1),n=Math.log2(t)-$0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iA(),this._integrationMaterial=sA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tA)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Yd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};fA={[ua]:"LINEAR_TONE_MAPPING",[da]:"REINHARD_TONE_MAPPING",[fa]:"CINEON_TONE_MAPPING",[As]:"ACES_FILMIC_TONE_MAPPING",[ma]:"AGX_TONE_MAPPING",[ga]:"NEUTRAL_TONE_MAPPING",[pa]:"CUSTOM_TONE_MAPPING"};Kd=new mn,$d=new bi(1,1),Zd=new Or(1),tf=new Pr,ef=new Ro,nf=new Br,Id=[],Pd=[],Ld=new Float32Array(16),Dd=new Float32Array(9),Ud=new Float32Array(4);Th=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=UA(e.type)}},Ch=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},Rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Mh=/(\w+)(\])?(\[|\.)?/g;ar=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);e1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};n1=37297,i1=0;Bd=new le;o1={[ua]:"Linear",[da]:"Reinhard",[fa]:"Cineon",[As]:"ACESFilmic",[ma]:"AgX",[ga]:"Neutral",[pa]:"Custom"};Hl=new I;f1=/^[ \t]*#include +<([\w\d./]+)>/gm;m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;A1={[ps]:"SHADOWMAP_TYPE_PCF",[ir]:"SHADOWMAP_TYPE_VSM"};x1={[Yi]:"ENVMAP_MODE_REFRACTION"};y1={[th]:"ENVMAP_BLENDING_MULTIPLY",[sd]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};M1=0,Ph=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lh(t),e.set(t,n)),n}},Lh=class{constructor(t){this.id=M1++,this.code=t,this.usedTimes=0}};L1=0;F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B1=`uniform sampler2D shadow_pass;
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
}`,O1=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],k1=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Xd=new Se,wa=new I,Eh=new I;W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q1=`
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

}`,Dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new kr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Fe({vertexShader:W1,fragmentShader:q1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new He(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uh=class extends Jn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new Dh,m={},y=e.getContextAttributes(),E=null,v=null,C=[],M=[],A=new rt,b=null,L=null,R=new Ke;R.viewport=new be;let B=new Ke;B.viewport=new be;let H=[R,B],F=new tl,z=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let Rt=C[nt];return Rt===void 0&&(Rt=new Xs,C[nt]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(nt){let Rt=C[nt];return Rt===void 0&&(Rt=new Xs,C[nt]=Rt),Rt.getGripSpace()},this.getHand=function(nt){let Rt=C[nt];return Rt===void 0&&(Rt=new Xs,C[nt]=Rt),Rt.getHandSpace()};function Y(nt){let Rt=M.indexOf(nt.inputSource);if(Rt===-1)return;let kt=C[Rt];kt!==void 0&&(kt.update(nt.inputSource,nt.frame,c||a),kt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function W(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ct);for(let nt=0;nt<C.length;nt++){let Rt=M[nt];Rt!==null&&(M[nt]=null,C[nt].disconnect(Rt))}z=null,V=null,p.reset();for(let nt in m)delete m[nt];if(t.setRenderTarget(E),f=null,u=null,d=null,s=null,v=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),L!==null){let nt=L.camera;nt.fov=L.fov,nt.zoom=L.zoom,nt.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ct),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,st=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=y.stencil?li:ri,st=y.stencil?xs:Kn);let dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(dt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new We(u.textureWidth,u.textureHeight,{format:$n,type:xn,depthTexture:new bi(u.textureWidth,u.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let kt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new We(f.framebufferWidth,f.framebufferHeight,{format:$n,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ct(nt){for(let Rt=0;Rt<nt.removed.length;Rt++){let kt=nt.removed[Rt],st=M.indexOf(kt);st>=0&&(M[st]=null,C[st].disconnect(kt))}for(let Rt=0;Rt<nt.added.length;Rt++){let kt=nt.added[Rt],st=M.indexOf(kt);if(st===-1){for(let dt=0;dt<C.length;dt++)if(dt>=M.length){M.push(kt),st=dt;break}else if(M[dt]===null){M[dt]=kt,st=dt;break}if(st===-1)break}let ot=C[st];ot&&ot.connect(kt)}}function Q(nt,Rt){Rt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(Rt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let Rt=nt.near,kt=nt.far;p.texture!==null&&(p.depthNear>0&&(Rt=p.depthNear),p.depthFar>0&&(kt=p.depthFar)),F.near=B.near=R.near=Rt,F.far=B.far=R.far=kt,(z!==F.near||V!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,V=F.far),F.layers.mask=nt.layers.mask|6,R.layers.mask=F.layers.mask&-5,B.layers.mask=F.layers.mask&-3;let st=nt.parent,ot=F.cameras;Q(F,st);for(let dt=0;dt<ot.length;dt++)Q(ot[dt],st);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&nt.isPerspectiveCamera&&(L={camera:nt,fov:nt.fov,zoom:nt.zoom}),at(nt,F,st)};function at(nt,Rt,kt){kt===null?nt.matrix.copy(Rt.matrixWorld):(nt.matrix.copy(kt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(Rt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(Rt.projectionMatrix),nt.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Gs*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(nt){l=nt,u!==null&&(u.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(nt){return m[nt]};let vt=null;function Nt(nt,Rt){if(h=Rt.getViewerPose(c||a),g=Rt,h!==null){let kt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let st=!1;kt.length!==F.cameras.length&&(F.cameras.length=0,st=!0);for(let Ft=0;Ft<kt.length;Ft++){let Wt=kt[Ft],Yt=null;if(f!==null)Yt=f.getViewport(Wt);else{let At=d.getViewSubImage(u,Wt);Yt=At.viewport,Ft===0&&(t.setRenderTargetTextures(v,At.colorTexture,At.depthStencilTexture),t.setRenderTarget(v))}let et=H[Ft];et===void 0&&(et=new Ke,et.layers.enable(Ft),et.viewport=new be,H[Ft]=et),et.matrix.fromArray(Wt.transform.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale),et.projectionMatrix.fromArray(Wt.projectionMatrix),et.projectionMatrixInverse.copy(et.projectionMatrix).invert(),et.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),Ft===0&&(F.matrix.copy(et.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),st===!0&&F.cameras.push(et)}let ot=s.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ft=d.getDepthInformation(kt[0]);Ft&&Ft.isValid&&Ft.texture&&p.init(Ft,s.renderState)}if(ot&&ot.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let Ft=0;Ft<kt.length;Ft++){let Wt=kt[Ft].camera;if(Wt){let Yt=m[Wt];Yt||(Yt=new kr,m[Wt]=Yt);let et=d.getCameraImage(Wt);Yt.sourceTexture=et}}}}for(let kt=0;kt<C.length;kt++){let st=M[kt],ot=C[kt];st!==null&&ot!==void 0&&ot.update(st,Rt,c||a)}vt&&vt(nt,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),g=null}let se=new jd;se.setAnimationLoop(Nt),this.setAnimationLoop=function(nt){vt=nt},this.dispose=function(){}}},X1=new Se,sf=new le;sf.set(-1,0,0,0,1,0,0,0,1);Y1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ci=null;ql=class{constructor(t={}){let{canvas:e=md(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=xn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([ol,al,rl]),m=new Set([xn,Kn,rr,xs,il,sl]),y=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,M=null,A=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,B=!1,H=null,F=null,z=null,V=null;this._outputColorSpace=pn;let Y=0,W=0,ct=null,Q=-1,at=null,vt=new be,Nt=new be,se=null,nt=new ne(0),Rt=0,kt=e.width,st=e.height,ot=1,dt=null,qt=null,Ft=new be(0,0,kt,st),Wt=new be(0,0,kt,st),Yt=!1,et=new Oi,At=new Lo,gt=!1,yt=!1,_t=new Se,Jt=new I,Ot=new be,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},he=!1;function _e(){return ct===null?ot:1}let D=n;function Me(S,N){return e.getContext(S,N)}let Zt,pe,ht,Te,Kt,Xt,T,x,q,ft,lt,bt,Tt,it,Z,Et,zt,P,tt,mt,xt,Ct,It;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),D===null){let N="webgl2";if(D=Me(N,S),D===null)throw Me(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(S){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ie("WebGLRenderer: "+S.message),S}function $t(){Zt=new oA(D),Zt.init(),xt=new G1(D,Zt),pe=new Q0(D,Zt,t,xt),ht=new H1(D,Zt),pe.reversedDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),F=D.createFramebuffer(),z=D.createFramebuffer(),V=D.createFramebuffer(),Te=new hA(D),Kt=new T1,Xt=new V1(D,Zt,ht,Kt,pe,xt,Te),T=new aA(R),x=new cm(D),Ct=new J0(D,x),q=new lA(D,x,Te,Ct),ft=new dA(D,q,x,Ct,Te),P=new uA(D,pe,Xt),Z=new K0(Kt),lt=new w1(R,T,Zt,pe,Ct,Z),bt=new j1(R,Kt),Tt=new R1,it=new N1(Zt),zt=new j0(R,T,ht,ft,g,l),Et=new z1(R,ft,pe),It=new J1(D,Te,pe,ht),tt=new Y0(D,Zt,Te),mt=new cA(D,Zt,Te),Te.programs=lt.programs,R.capabilities=pe,R.extensions=Zt,R.properties=Kt,R.renderLists=Tt,R.shadowMap=Et,R.state=ht,R.info=Te}_!==xn&&(L=new pA(_,e.width,e.height,o,s,r));let pt=new Uh(R,D);this.xr=pt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let S=Zt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Zt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(S){S===void 0||S===ot||(ot=S,this.setSize(kt,st,!1))},this.getSize=function(S){return S.set(kt,st)},this.setSize=function(S,N,K=!0){if(pt.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=S,st=N,e.width=Math.floor(S*ot),e.height=Math.floor(N*ot),K===!0&&(e.style.width=S+"px",e.style.height=N+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(kt*ot,st*ot).floor()},this.setDrawingBufferSize=function(S,N,K){kt=S,st=N,ot=K,e.width=Math.floor(S*K),e.height=Math.floor(N*K),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===xn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(vt)},this.getViewport=function(S){return S.copy(Ft)},this.setViewport=function(S,N,K,j){S.isVector4?Ft.set(S.x,S.y,S.z,S.w):Ft.set(S,N,K,j),ht.viewport(vt.copy(Ft).multiplyScalar(_e()).round())},this.getScissor=function(S){return S.copy(Wt)},this.setScissor=function(S,N,K,j){S.isVector4?Wt.set(S.x,S.y,S.z,S.w):Wt.set(S,N,K,j),ht.scissor(Nt.copy(Wt).multiplyScalar(_e()).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(S){ht.setScissorTest(Yt=S)},this.setOpaqueSort=function(S){dt=S},this.setTransparentSort=function(S){qt=S},this.getClearColor=function(S){return S.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor(...arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,K=!0){let j=0;if(S){let J=!1;if(ct!==null){let Pt=ct.texture.format;J=p.has(Pt)}if(J){let Pt=ct.texture.type,Ht=m.has(Pt),Lt=zt.getClearColor(),Bt=zt.getClearAlpha(),te=Lt.r,re=Lt.g,xe=Lt.b;Ht?(y[0]=te,y[1]=re,y[2]=xe,y[3]=Bt,D.clearBufferuiv(D.COLOR,0,y)):(E[0]=te,E[1]=re,E[2]=xe,E[3]=Bt,D.clearBufferiv(D.COLOR,0,E))}else j|=D.COLOR_BUFFER_BIT}N&&(j|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),L!==null&&L.dispose(),zt.dispose(),Tt.dispose(),it.dispose(),Xt.dispose(),Kt.dispose(),T.dispose(),ft.dispose(),q.dispose(),Ct.dispose(),It.dispose(),lt.dispose(),pt.dispose(),pt.removeEventListener("sessionstart",U),pt.removeEventListener("sessionend",G),X.stop()};function ce(S){S.preventDefault(),Ir("WebGLRenderer: Context Lost."),B=!0}function Gt(){Ir("WebGLRenderer: Context Restored."),B=!1;let S=Te.autoReset,N=Et.enabled,K=Et.autoUpdate,j=Et.needsUpdate,J=Et.type;$t(),Te.autoReset=S,Et.enabled=N,Et.autoUpdate=K,Et.needsUpdate=j,Et.type=J}function Ut(S){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){let N=S.target;N.removeEventListener("dispose",ue),De(N)}function De(S){bn(S),Kt.remove(S)}function bn(S){let N=Kt.get(S).programs;N!==void 0&&(N.forEach(function(K){lt.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,K,j,J,Pt){N===null&&(N=Qt);let Ht=J.isMesh&&J.matrixWorld.determinantAffine()<0,Lt=cc(S,N,K,j,J);ht.setMaterial(j,Ht);let Bt=K.index,te=1;if(j.wireframe===!0){if(Bt=q.getWireframeAttribute(K),Bt===void 0)return;te=2}let re=K.drawRange,xe=K.attributes.position,jt=re.start*te,ge=(re.start+re.count)*te;Pt!==null&&(jt=Math.max(jt,Pt.start*te),ge=Math.min(ge,(Pt.start+Pt.count)*te)),Bt!==null?(jt=Math.max(jt,0),ge=Math.min(ge,Bt.count)):xe!=null&&(jt=Math.max(jt,0),ge=Math.min(ge,xe.count));let Be=ge-jt;if(Be<0||Be===1/0)return;Ct.setup(J,j,Lt,K,Bt);let Ie,Re=tt;if(Bt!==null&&(Ie=x.get(Bt),Re=mt,Re.setIndex(Ie)),J.isMesh)j.wireframe===!0?(ht.setLineWidth(j.wireframeLinewidth*_e()),Re.setMode(D.LINES)):Re.setMode(D.TRIANGLES);else if(J.isLine){let rn=j.linewidth;rn===void 0&&(rn=1),ht.setLineWidth(rn*_e()),J.isLineSegments?Re.setMode(D.LINES):J.isLineLoop?Re.setMode(D.LINE_LOOP):Re.setMode(D.LINE_STRIP)}else J.isPoints?Re.setMode(D.POINTS):J.isSprite&&Re.setMode(D.TRIANGLES);if(J.isBatchedMesh)if(Zt.get("WEBGL_multi_draw"))Re.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let rn=J._multiDrawStarts,Vt=J._multiDrawCounts,dn=J._multiDrawCount,Ee=Bt?x.get(Bt).bytesPerElement:1,ts=Kt.get(j).currentProgram.getUniforms();for(let an=0;an<dn;an++)ts.setValue(D,"_gl_DrawID",an),Re.render(rn[an]/Ee,Vt[an])}else if(J.isInstancedMesh)Re.renderInstances(jt,Be,J.count);else if(K.isInstancedBufferGeometry){let rn=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Vt=Math.min(K.instanceCount,rn);Re.renderInstances(jt,Be,Vt)}else Re.render(jt,Be)};function w(S,N,K,j){H!==null&&S.isNodeMaterial&&H.setObject(j,S),gt===!0&&Z.setState(S,K,!1),S.transparent===!0&&S.side===On&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Ye(S,N,j),S.side=Ji,S.needsUpdate=!0,Ye(S,N,j),S.side=On):Ye(S,N,j)}this.compile=function(S,N,K=null){K===null&&(K=S),H!==null&&H.renderStart(S,N,K),M=it.get(K),M.init(N),b.push(M),K.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),S!==K&&S.traverseVisible(function(J){J.isLight&&J.layers.test(N.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),yt=this.localClippingEnabled,gt=Z.init(this.clippingPlanes,yt),gt===!0&&Z.setGlobalState(this.clippingPlanes,N),H!==null&&Et.render(M.state.shadowsArray,K,N);let j=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pt=J.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){let Lt=Pt[Ht];w(Lt,K,N,J),j.add(Lt)}else w(Pt,K,N,J),j.add(Pt)}),M=b.pop(),H!==null&&H.renderEnd(),j},this.compileAsync=function(S,N,K=null){let j=this.compile(S,N,K);return new Promise(J=>{function Pt(){if(j.forEach(function(Ht){let Bt=Kt.get(Ht).currentProgram;(Bt===void 0||Bt.isReady())&&j.delete(Ht)}),j.size===0){J(S);return}setTimeout(Pt,10)}Zt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let O=null;function k(S){O&&O(S)}function U(){X.stop()}function G(){X.start()}let X=new jd;X.setAnimationLoop(k),typeof self<"u"&&X.setContext(self),this.setAnimationLoop=function(S){O=S,pt.setAnimationLoop(S),S===null?X.stop():X.start()},pt.addEventListener("sessionstart",U),pt.addEventListener("sessionend",G),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;H!==null&&H.renderStart(S,N);let K=pt.enabled===!0&&pt.isPresenting===!0,j=L!==null&&(ct===null||K)&&L.begin(R,ct);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),pt.enabled===!0&&pt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(pt.cameraAutoUpdate===!0&&pt.updateCamera(N),N=pt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,ct),M=it.get(S,b.length),M.init(N),M.state.textureUnits=Xt.getTextureUnits(),b.push(M),_t.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?At.setFromArrayCamera(N):et.setFromProjectionMatrix(_t,Fn,N.reversedDepth),yt=this.localClippingEnabled,gt=Z.init(this.clippingPlanes,yt),C=Tt.get(S,A.length),C.init(),A.push(C),this.info.render.frame++,pt.enabled===!0&&pt.isPresenting===!0){let Ht=R.xr.getDepthSensingMesh();Ht!==null&&$(Ht,N,-1/0,R.sortObjects)}$(S,N,0,R.sortObjects),C.finish(),H!==null&&H.updateLights(M.state.lightsArray),R.sortObjects===!0&&C.sort(dt,qt),he=pt.enabled===!1||pt.isPresenting===!1||pt.hasDepthSensing()===!1,he&&zt.addToRenderList(C,S),this.info.autoReset===!0&&this.info.reset(),gt===!0&&Z.beginShadows();let J=M.state.shadowsArray;if(Et.render(J,S,N),gt===!0&&Z.endShadows(),(j&&L.hasRenderPass())===!1){let Ht=C.opaque,Lt=C.transmissive;if(M.setupLights(),N.isArrayCamera){let Bt=N.cameras;if(Lt.length>0)for(let te=0,re=Bt.length;te<re;te++){let xe=Bt[te];wt(Ht,Lt,S,xe)}he&&zt.render(S);for(let te=0,re=Bt.length;te<re;te++){let xe=Bt[te];ut(C,S,xe,xe.viewport)}}else Lt.length>0&&wt(Ht,Lt,S,N),he&&zt.render(S),ut(C,S,N)}ct!==null&&W===0&&(Xt.updateMultisampleRenderTarget(ct),Xt.updateRenderTargetMipmap(ct)),j&&L.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),Ct.resetDefaultState(),Q=-1,at=null,b.pop(),b.length>0?(M=b[b.length-1],Xt.setTextureUnits(M.state.textureUnits),gt===!0&&Z.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?C=A[A.length-1]:C=null,H!==null&&H.renderEnd()};function $(S,N,K,j){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Ht=N.isArrayCamera?At:et;if(!S.frustumCulled||S.intersectsFrustum(Ht)){j&&Ot.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let Lt=ft.update(S),Bt=S.material;Bt.visible&&C.push(S,Lt,Bt,K,Ot.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Ht=N.isArrayCamera?At:et;if(!S.frustumCulled||S.intersectsFrustum(Ht)){let Lt=ft.update(S),Bt=S.material;if(j&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ot.copy(S.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),Ot.copy(Lt.boundingSphere.center)),Ot.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(Bt)){let te=Lt.groups;for(let re=0,xe=te.length;re<xe;re++){let jt=te[re],ge=Bt[jt.materialIndex];ge&&ge.visible&&C.push(S,Lt,ge,K,Ot.z,jt,N)}}else Bt.visible&&C.push(S,Lt,Bt,K,Ot.z,null,N)}}}let Pt=S.children;for(let Ht=0,Lt=Pt.length;Ht<Lt;Ht++)$(Pt[Ht],N,K,j)}function ut(S,N,K,j){let{opaque:J,transmissive:Pt,transparent:Ht}=S;M.setupLightsView(K),gt===!0&&Z.setGlobalState(R.clippingPlanes,K),j&&ht.viewport(vt.copy(j)),J.length>0&&Mt(J,N,K),Pt.length>0&&Mt(Pt,N,K),Ht.length>0&&Mt(Ht,N,K),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function wt(S,N,K,j){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let jt=Zt.has("EXT_color_buffer_half_float")||Zt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new We(1,1,{generateMipmaps:!0,type:jt?tn:xn,minFilter:_s,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let Pt=M.state.transmissionRenderTarget[j.id],Ht=j.viewport||vt;Pt.setSize(Ht.z*R.transmissionResolutionScale,Ht.w*R.transmissionResolutionScale);let Lt=R.getRenderTarget(),Bt=R.getActiveCubeFace(),te=R.getActiveMipmapLevel();R.setRenderTarget(Pt),R.getClearColor(nt),Rt=R.getClearAlpha(),Rt<1&&R.setClearColor(16777215,.5),R.clear(),he&&zt.render(K);let re=R.toneMapping;R.toneMapping=oi;let xe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),gt===!0&&Z.setGlobalState(R.clippingPlanes,j),Mt(S,K,j),Xt.updateMultisampleRenderTarget(Pt),Xt.updateRenderTargetMipmap(Pt),Zt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ge=0,Be=N.length;ge<Be;ge++){let Ie=N[ge],{object:Re,geometry:rn,material:Vt,group:dn}=Ie;if(Vt.side===On&&Re.layers.test(j.layers)){let Ee=Vt.side;Vt.side=Ze,Vt.needsUpdate=!0,me(Re,K,j,rn,Vt,dn),Vt.side=Ee,Vt.needsUpdate=!0,jt=!0}}jt===!0&&(Xt.updateMultisampleRenderTarget(Pt),Xt.updateRenderTargetMipmap(Pt))}R.setRenderTarget(Lt,Bt,te),R.setClearColor(nt,Rt),xe!==void 0&&(j.viewport=xe),R.toneMapping=re}function Mt(S,N,K){let j=N.isScene===!0?N.overrideMaterial:null;for(let J=0,Pt=S.length;J<Pt;J++){let Ht=S[J],{object:Lt,geometry:Bt,group:te}=Ht,re=Ht.material;re.allowOverride===!0&&j!==null&&(re=j),Lt.layers.test(K.layers)&&me(Lt,N,K,Bt,re,te)}}function me(S,N,K,j,J,Pt){H!==null&&J.isNodeMaterial&&H.setObject(S,J),S.onBeforeRender(R,N,K,j,J,Pt),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(R,N,K,j,S,Pt),J.transparent===!0&&J.side===On&&J.forceSinglePass===!1?(J.side=Ze,J.needsUpdate=!0,R.renderBufferDirect(K,N,j,J,S,Pt),J.side=Ji,J.needsUpdate=!0,R.renderBufferDirect(K,N,j,J,S,Pt),J.side=On):R.renderBufferDirect(K,N,j,J,S,Pt),S.onAfterRender(R,N,K,j,J,Pt)}function de(S){let N=0;for(let K of S)K.texture!==null&&N++;return N}function Ye(S,N,K){N.isScene!==!0&&(N=Qt);let j=Kt.get(S),J=M.state.lights,Pt=M.state.shadowsArray,Ht=J.state.version,Lt=lt.getParameters(S,J.state,Pt,N,K,M.state.lightProbeGridArray),Bt=lt.getProgramCacheKey(Lt),te=j.programs;j.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,j.fog=N.fog;let re=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;j.envMap=T.get(S.envMap||j.environment,re),j.envMapRotation=j.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,te===void 0&&(S.addEventListener("dispose",ue),te=new Map,j.programs=te,j.programVariants=new Map);let xe=te.get(Bt);if(xe!==void 0){if(j.currentProgram===xe&&j.lightsStateVersion===Ht)return bs(S,Lt),xe}else Lt.uniforms=lt.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,K,Lt),S.onBeforeCompile(Lt,R),xe=lt.acquireProgram(Lt,Bt),te.set(Bt,xe),j.uniforms=Lt.uniforms;let jt=j.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(jt.clippingPlanes=Z.uniform),bs(S,Lt),j.needsLights=Na(S),j.lightsStateVersion=Ht,j.needsLights&&(jt.ambientLightColor.value=J.state.ambient,jt.sunLights.value=J.state.sun,jt.sunLightShadows.value=J.state.sunShadow,jt.directionalLights.value=J.state.directional,jt.directionalLightShadows.value=J.state.directionalShadow,jt.spotLights.value=J.state.spot,jt.spotLightShadows.value=J.state.spotShadow,jt.rectAreaLights.value=J.state.rectArea,jt.ltc_1.value=J.state.rectAreaLTC1,jt.ltc_2.value=J.state.rectAreaLTC2,jt.pointLights.value=J.state.point,jt.pointLightShadows.value=J.state.pointShadow,jt.hemisphereLights.value=J.state.hemi,jt.sunShadowMatrix.value=J.state.sunShadowMatrix,jt.sunShadowCascade.value=J.state.sunShadowCascade,jt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,jt.spotLightMatrix.value=J.state.spotLightMatrix,jt.spotLightMap.value=J.state.spotLightMap,jt.pointShadowMatrix.value=J.state.pointShadowMatrix),j.numLightProbeGrids=de(M.state.lightProbeGridArray),j.currentProgram=xe,j.uniformsList=null,xe}function Un(S,N,K,j,J){let Pt=Kt.get(S),Ht=Pt.currentProgram.id+","+j+","+J,Lt=Pt.programVariants.get(Ht);return Lt===void 0?(Lt=Ye(S,N,K),Pt.programVariants.set(Ht,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=j,Pt.toneMapping=J),Lt}function Zn(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=ar.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function bs(S,N){let K=Kt.get(S);K.outputColorSpace=N.outputColorSpace,K.batching=N.batching,K.batchingColor=N.batchingColor,K.instancing=N.instancing,K.instancingColor=N.instancingColor,K.instancingMorph=N.instancingMorph,K.skinning=N.skinning,K.morphTargets=N.morphTargets,K.morphNormals=N.morphNormals,K.morphColors=N.morphColors,K.morphTargetsCount=N.morphTargetsCount,K.numClippingPlanes=N.numClippingPlanes,K.numIntersection=N.numClipIntersection,K.vertexAlphas=N.vertexAlphas,K.vertexTangents=N.vertexTangents,K.toneMapping=N.toneMapping}function cc(S,N,K,j,J){N.isScene!==!0&&(N=Qt),Xt.resetTextureUnits();let Pt=N.fog,Ht=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?N.environment:null,Lt=ct===null?R.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ae.workingColorSpace,Bt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,te=T.get(j.envMap||Ht,Bt),re=j.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,xe=!!K.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),jt=!!K.morphAttributes.position,ge=!!K.morphAttributes.normal,Be=!!K.morphAttributes.color,Ie=oi;j.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ie=R.toneMapping);let Re=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,rn=Re!==void 0?Re.length:0,Vt=Kt.get(j),dn=M.state.lights;if(gt===!0&&(yt===!0||S!==at)){let Pe=S===at&&j.id===Q;Z.setState(j,S,Pe)}let Ee=!1,ts=!1;j.version===Vt.__version?Vt.needsLights&&Vt.lightsStateVersion!==dn.state.version||J.isBatchedMesh&&Vt.batching===!1||!J.isBatchedMesh&&Vt.batching===!0||J.isBatchedMesh&&Vt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Vt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Vt.instancing===!1||!J.isInstancedMesh&&Vt.instancing===!0||J.isSkinnedMesh&&Vt.skinning===!1||!J.isSkinnedMesh&&Vt.skinning===!0||J.isInstancedMesh&&Vt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Vt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Vt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Vt.instancingMorph===!1&&J.morphTexture!==null||Vt.envMap!==te||j.fog===!0&&Vt.fog!==Pt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==Z.numPlanes||Vt.numIntersection!==Z.numIntersection)||Vt.vertexAlphas!==re||Vt.vertexTangents!==xe||Vt.morphTargets!==jt||Vt.morphNormals!==ge||Vt.morphColors!==Be||Vt.morphTargetsCount!==rn||Vt.numLightProbeGrids!==de(M.state.lightProbeGridArray)?Ee=!0:(Vt.outputColorSpace!==Lt||Vt.toneMapping!==Ie)&&(ts=!0):(Ee=!0,Vt.__version=j.version);let an=Vt.currentProgram;(Ee===!0||ts===!0)&&(an=ts===!0?Un(j,N,J,Lt,Ie):Ye(j,N,J),H&&j.isNodeMaterial&&H.onUpdateProgram(j,an,Vt));let Fa=!1,Di=!1,es=!1,ve=an.getUniforms(),Qe=Vt.uniforms;if(ht.useProgram(an.program)&&(Fa=!0,Di=!0,es=!0),j.id!==Q&&(Q=j.id,Di=!0),Fa||at!==S){ht.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ve.setValue(D,"projectionMatrix",S.projectionMatrix),ve.setValue(D,"viewMatrix",S.matrixWorldInverse);let Ge=ve.map.cameraPosition;Ge!==void 0&&Ge.setValue(D,Jt.setFromMatrixPosition(S.matrixWorld)),pe.logarithmicDepthBuffer&&ve.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ve.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),at!==S&&(at=S,Di=!0,es=!0)}if(Vt.needsLights&&(dn.state.sunShadowMap.length>0&&ve.setValue(D,"sunShadowMap",dn.state.sunShadowMap,Xt),dn.state.directionalShadowMap.length>0&&ve.setValue(D,"directionalShadowMap",dn.state.directionalShadowMap,Xt),dn.state.spotShadowMap.length>0&&ve.setValue(D,"spotShadowMap",dn.state.spotShadowMap,Xt),dn.state.pointShadowMap.length>0&&ve.setValue(D,"pointShadowMap",dn.state.pointShadowMap,Xt)),J.isSkinnedMesh){ve.setOptional(D,J,"bindMatrix"),ve.setOptional(D,J,"bindMatrixInverse");let Pe=J.skeleton;Pe&&(Pe.boneTexture===null&&Pe.computeBoneTexture(),ve.setValue(D,"boneTexture",Pe.boneTexture,Xt))}J.isBatchedMesh&&(ve.setOptional(D,J,"batchingTexture"),ve.setValue(D,"batchingTexture",J._matricesTexture,Xt),ve.setOptional(D,J,"batchingIdTexture"),ve.setValue(D,"batchingIdTexture",J._indirectTexture,Xt),ve.setOptional(D,J,"batchingColorTexture"),J._colorsTexture!==null&&ve.setValue(D,"batchingColorTexture",J._colorsTexture,Xt));let Vn=K.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&P.update(J,K,an),(Di||Vt.receiveShadow!==J.receiveShadow)&&(Vt.receiveShadow=J.receiveShadow,ve.setValue(D,"receiveShadow",J.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&N.environment!==null&&(Qe.envMapIntensity.value=N.environmentIntensity),Qe.dfgLUT!==void 0&&(Qe.dfgLUT.value=Q1()),Di){if(ve.setValue(D,"toneMappingExposure",R.toneMappingExposure),Vt.needsLights&&Ua(Qe,es),Pt&&j.fog===!0&&bt.refreshFogUniforms(Qe,Pt),bt.refreshMaterialUniforms(Qe,j,ot,st,M.state.transmissionRenderTarget[S.id]),Vt.needsLights&&Vt.numLightProbeGrids>0){let Pe=v,Ge=0;for(let ti of M.state.lightProbeGridArray)ti.texture!==null&&(Pe.textures[Ge]=ti.texture,Pe.min[Ge]=ti.boundingBox.min,Pe.max[Ge]=ti.boundingBox.max,Pe.resolution[Ge]=ti.resolution,Pe.intensity[Ge]=ti.intensity,Ge++);for(let ti in Pe)Pe[ti].length=Ge;Qe.probesSH.value=Pe.textures,Qe.probesMin.value=Pe.min,Qe.probesMax.value=Pe.max,Qe.probesResolution.value=Pe.resolution,Qe.probesIntensity.value=Pe.intensity}ar.upload(D,Zn(Vt),Qe,Xt)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(ar.upload(D,Zn(Vt),Qe,Xt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ve.setValue(D,"center",J.center),ve.setValue(D,"modelViewMatrix",J.modelViewMatrix),ve.setValue(D,"normalMatrix",J.normalMatrix),ve.setValue(D,"modelMatrix",J.matrixWorld),j.uniformsGroups!==void 0){let Pe=j.uniformsGroups;for(let Ge=0,ti=Pe.length;Ge<ti;Ge++){let Xh=Pe[Ge];It.update(Xh,an),It.bind(Xh,an)}}return an}function Ua(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Na(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ct},this.setRenderTargetTextures=function(S,N,K){let j=Kt.get(S);j.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Kt.get(S.texture).__webglTexture=N,Kt.get(S.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:K,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let K=Kt.get(S);K.__webglFramebuffer=N,K.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,K=0){ct=S,Y=N,W=K;let j=null,J=!1,Pt=!1;if(S){let Lt=Kt.get(S);if(Lt.__useDefaultFramebuffer!==void 0){ht.bindFramebuffer(D.FRAMEBUFFER,Lt.__webglFramebuffer),vt.copy(S.viewport),Nt.copy(S.scissor),se=S.scissorTest,ht.viewport(vt),ht.scissor(Nt),ht.setScissorTest(se),Q=-1;return}else if(Lt.__webglFramebuffer===void 0)Xt.setupRenderTarget(S);else if(Lt.__hasExternalTextures)Xt.rebindTextures(S,Kt.get(S.texture).__webglTexture,Kt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let re=S.depthTexture;if(Lt.__boundDepthTexture!==re){if(re!==null&&Kt.has(re)&&(S.width!==re.image.width||S.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(S)}}let Bt=S.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Pt=!0);let te=Kt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(te[N])?j=te[N][K]:j=te[N],J=!0):S.samples>0&&Xt.useMultisampledRTT(S)===!1?j=Kt.get(S).__webglMultisampledFramebuffer:Array.isArray(te)?j=te[K]:j=te,vt.copy(S.viewport),Nt.copy(S.scissor),se=S.scissorTest}else vt.copy(Ft).multiplyScalar(ot).round(),Nt.copy(Wt).multiplyScalar(ot).round(),se=Yt;if(K!==0&&(j=F),ht.bindFramebuffer(D.FRAMEBUFFER,j)&&ht.drawBuffers(S,j),ht.viewport(vt),ht.scissor(Nt),ht.setScissorTest(se),J){let Lt=Kt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,Lt.__webglTexture,K)}else if(Pt){let Lt=N;for(let Bt=0;Bt<S.textures.length;Bt++){let te=Kt.get(S.textures[Bt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Bt,te.__webglTexture,K,Lt)}}else if(S!==null&&K!==0){let Lt=Kt.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Lt.__webglTexture,K)}Q=-1};function mr(S){let N=Kt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=pe.textureFormatReadable(S.format),N.__typeReadable=pe.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,K,j,J,Pt,Ht,Lt=0){if(!(S&&S.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let te=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Bt);try{let re=S.textures[Lt],xe=re.format,jt=re.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt);let ge=mr(re);if(ge.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-j&&K>=0&&K<=S.height-J&&D.readPixels(N,K,j,J,xt.convert(xe),xt.convert(jt),Pt)}finally{ht.bindFramebuffer(D.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(S,N,K,j,J,Pt,Ht,Lt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Kt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ht!==void 0&&(Bt=Bt[Ht]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(N>=0&&N<=S.width-j&&K>=0&&K<=S.height-J){let te=ht.getBoundFramebuffer(D.READ_FRAMEBUFFER);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Bt);let re=S.textures[Lt],xe=re.format,jt=re.type;S.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Lt);let ge=mr(re);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.bufferData(D.PIXEL_PACK_BUFFER,Pt.byteLength,D.STREAM_READ),D.readPixels(N,K,j,J,xt.convert(xe),xt.convert(jt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ht.bindFramebuffer(D.READ_FRAMEBUFFER,te);let Ie=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Ad(D,Ie,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Be),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pt),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Be),D.deleteSync(Ie),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,K=0){let j=Math.pow(2,-K),J=Math.floor(S.image.width*j),Pt=Math.floor(S.image.height*j),Ht=N!==null?N.x:0,Lt=N!==null?N.y:0;Xt.setTexture2D(S,0),ht.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,K,0,0,Ht,Lt,J,Pt),ht.unbindTexture()},this.copyTextureToTexture=function(S,N,K=null,j=null,J=0,Pt=0){let Ht,Lt,Bt,te,re,xe,jt,ge,Be,Ie=S.isCompressedTexture?S.mipmaps[Pt]:S.image;if(K!==null)Ht=K.max.x-K.min.x,Lt=K.max.y-K.min.y,Bt=K.isBox3?K.max.z-K.min.z:1,te=K.min.x,re=K.min.y,xe=K.isBox3?K.min.z:0;else{let ve=Math.pow(2,-J);Ht=Math.floor(S.width*ve),Lt=Math.floor(S.height*ve),S.isDataArrayTexture?Bt=Ie.depth:S.isData3DTexture?Bt=Math.floor(Ie.depth*ve):Bt=1,te=0,re=0,xe=0}j!==null?(jt=j.x,ge=j.y,Be=j.z):(jt=0,ge=0,Be=0);let Re=xt.convert(N.format),rn=xt.convert(N.type),Vt;N.isData3DTexture?(Xt.setTexture3D(N,0),Vt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Xt.setTexture2DArray(N,0),Vt=D.TEXTURE_2D_ARRAY):(Xt.setTexture2D(N,0),Vt=D.TEXTURE_2D),ht.activeTexture(D.TEXTURE0),ht.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),ht.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),ht.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);let dn=ht.getParameter(D.UNPACK_ROW_LENGTH),Ee=ht.getParameter(D.UNPACK_IMAGE_HEIGHT),ts=ht.getParameter(D.UNPACK_SKIP_PIXELS),an=ht.getParameter(D.UNPACK_SKIP_ROWS),Fa=ht.getParameter(D.UNPACK_SKIP_IMAGES);ht.pixelStorei(D.UNPACK_ROW_LENGTH,Ie.width),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ie.height),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,te),ht.pixelStorei(D.UNPACK_SKIP_ROWS,re),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,xe);let Di=S.isDataArrayTexture||S.isData3DTexture,es=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ve=Kt.get(S),Qe=Kt.get(N),Vn=Kt.get(ve.__renderTarget),Pe=Kt.get(Qe.__renderTarget);ht.bindFramebuffer(D.READ_FRAMEBUFFER,Vn.__webglFramebuffer),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ge=0;Ge<Bt;Ge++)Di&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.get(S).__webglTexture,J,xe+Ge),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Kt.get(N).__webglTexture,Pt,Be+Ge)),D.blitFramebuffer(te,re,te+Ht,re+Lt,jt,ge,jt+Ht,ge+Lt,D.DEPTH_BUFFER_BIT,D.NEAREST);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||Kt.has(S)){let ve=Kt.get(S),Qe=Kt.get(N);ht.bindFramebuffer(D.READ_FRAMEBUFFER,z),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let Vn=0;Vn<Bt;Vn++)Di?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.__webglTexture,J,xe+Vn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,J),es?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Qe.__webglTexture,Pt,Be+Vn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qe.__webglTexture,Pt),J!==0?D.blitFramebuffer(te,re,te+Ht,re+Lt,jt,ge,jt+Ht,ge+Lt,D.COLOR_BUFFER_BIT,D.NEAREST):es?D.copyTexSubImage3D(Vt,Pt,jt,ge,Be+Vn,te,re,Ht,Lt):D.copyTexSubImage2D(Vt,Pt,jt,ge,te,re,Ht,Lt);ht.bindFramebuffer(D.READ_FRAMEBUFFER,null),ht.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else es?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Vt,Pt,jt,ge,Be,Ht,Lt,Bt,Re,rn,Ie.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(Vt,Pt,jt,ge,Be,Ie.width,Ie.height,Bt,Re,Ie.data):D.texSubImage3D(Vt,Pt,jt,ge,Be,Ht,Lt,Bt,Re,rn,Ie):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Pt,jt,ge,Ht,Lt,Re,rn,Ie.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Pt,jt,ge,Ie.width,Ie.height,Re,Ie.data):D.texSubImage2D(D.TEXTURE_2D,Pt,jt,ge,Ht,Lt,Re,rn,Ie);ht.pixelStorei(D.UNPACK_ROW_LENGTH,dn),ht.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ee),ht.pixelStorei(D.UNPACK_SKIP_PIXELS,ts),ht.pixelStorei(D.UNPACK_SKIP_ROWS,an),ht.pixelStorei(D.UNPACK_SKIP_IMAGES,Fa),Pt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&D.generateMipmap(Vt),ht.unbindTexture()},this.initRenderTarget=function(S){Kt.get(S).__webglFramebuffer===void 0&&Xt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Xt.setTextureCube(S,0):S.isData3DTexture?Xt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Xt.setTexture2DArray(S,0):Xt.setTexture2D(S,0),ht.unbindTexture()},this.resetState=function(){Y=0,W=0,ct=null,ht.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}});function $1(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Z1(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function t_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lf),this.state=we.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function e_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Xi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=we.DOLLY;break;case Xi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}break;case Xi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=we.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=we.PAN}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Fh)}function n_(i){switch(this.state){case we.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case we.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case we.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function i_(i){this.enabled===!1||this.enableZoom===!1||this.state!==we.NONE||(i.preventDefault(),this.dispatchEvent(Fh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lf))}function s_(i){this.enabled!==!1&&this._handleKeyDown(i)}function r_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ji.ROTATE:if(this.enableRotate===!1){this.state=we.NONE;break}this._handleTouchStartRotate(i),this.state=we.TOUCH_ROTATE;break;case ji.PAN:if(this.enablePan===!1){this.state=we.NONE;break}this._handleTouchStartPan(i),this.state=we.TOUCH_PAN;break;default:this.state=we.NONE}break;case 2:switch(this.touches.TWO){case ji.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=we.TOUCH_DOLLY_PAN;break;case ji.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=we.TOUCH_DOLLY_ROTATE;break;default:this.state=we.NONE}break;default:this.state=we.NONE}this.state!==we.NONE&&this.dispatchEvent(Fh)}function a_(i){switch(this._trackPointer(i),this.state){case we.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case we.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case we.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case we.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=we.NONE}}function o_(i){this.enabled!==!1&&i.preventDefault()}function l_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function c_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var af,Fh,lf,Jl,of,K1,je,yn,we,Nh,Yl,cf=ze(()=>{vn();af={type:"change"},Fh={type:"start"},lf={type:"end"},Jl=new yi,of=new cn,K1=Math.cos(70*An.DEG2RAD),je=new I,yn=2*Math.PI,we={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Nh=1e-6,Yl=class extends ha{constructor(t,e=null){super(t,e),this.state=we.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Xi.ROTATE,MIDDLE:Xi.DOLLY,RIGHT:Xi.PAN},this.touches={ONE:ji.ROTATE,TWO:ji.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Tn,this._lastTargetPosition=new I,this._quat=new Tn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new nr,this._sphericalDelta=new nr,this._scale=1,this._panOffset=new I,this._rotateStart=new rt,this._rotateEnd=new rt,this._rotateDelta=new rt,this._panStart=new rt,this._panEnd=new rt,this._panDelta=new rt,this._dollyStart=new rt,this._dollyEnd=new rt,this._dollyDelta=new rt,this._dollyDirection=new I,this._mouse=new rt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Z1.bind(this),this._onPointerDown=$1.bind(this),this._onPointerUp=t_.bind(this),this._onContextMenu=o_.bind(this),this._onMouseWheel=i_.bind(this),this._onKeyDown=s_.bind(this),this._onTouchStart=r_.bind(this),this._onTouchMove=a_.bind(this),this._onMouseDown=e_.bind(this),this._onMouseMove=n_.bind(this),this._interceptControlDown=l_.bind(this),this._interceptControlUp=c_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=we.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(af),this.update(),this.state=we.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;je.copy(e).sub(this.target),je.applyQuaternion(this._quat),this._spherical.setFromVector3(je),this.autoRotate&&this.state===we.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=yn:n>Math.PI&&(n-=yn),s<-Math.PI?s+=yn:s>Math.PI&&(s-=yn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(je.setFromSpherical(this._spherical),je.applyQuaternion(this._quatInverse),e.copy(this.target).add(je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jl.origin.copy(this.object.position),Jl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jl.direction))<K1?this.object.lookAt(this.target):(of.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jl.intersectPlane(of,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Nh||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Nh||this._lastTargetPosition.distanceToSquared(this.target)>Nh?(this.dispatchEvent(af),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?yn/60*this.autoRotateSpeed*t:yn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){je.setFromMatrixColumn(e,0),je.multiplyScalar(-t),this._panOffset.add(je)}_panUp(t,e){this.screenSpacePanning===!0?je.setFromMatrixColumn(e,1):(je.setFromMatrixColumn(e,0),je.crossVectors(this.object.up,je)),je.multiplyScalar(t),this._panOffset.add(je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;je.copy(s).sub(this.target);let r=je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-yn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(yn*this._rotateDelta.x/e.clientHeight),this._rotateUp(yn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new rt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var cr,Bh=ze(()=>{cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Pn,h_,Oh,u_,Ki,hr=ze(()=>{vn();Pn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},h_=new fs(-1,1,1,-1,0,1),Oh=class extends Ce{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}},u_=new Oh,Ki=class{constructor(t){this._mesh=new He(u_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,h_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ql,hf=ze(()=>{vn();hr();Ql=class extends Pn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Fe?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=zn.clone(t.uniforms),this.material=new Fe({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Ki(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Ra,Kl,uf=ze(()=>{hr();Ra=class extends Pn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Kl=class extends Pn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var $l,df=ze(()=>{vn();Bh();hf();uf();$l=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new rt);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:tn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ql(cr),this.copyPass.material.blending=Ti,this.timer=new oa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Ra!==void 0&&(a instanceof Ra?n=!0:a instanceof Kl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new rt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Zl,ff=ze(()=>{vn();hr();Zl=class extends Pn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ne}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var pf,mf=ze(()=>{vn();pf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ne(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var ur,gf=ze(()=>{vn();hr();Bh();mf();ur=class i extends Pn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new rt(t.x,t.y):new rt(256,256),this.clearColor=new ne(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,a,{type:tn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new We(r,a,{type:tn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let u=new We(r,a,{type:tn,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}let o=pf;this.highPassUniforms=zn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Fe({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new rt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=zn.clone(cr.uniforms),this.blendMaterial=new Fe({uniforms:this.copyUniforms,vertexShader:cr.vertexShader,fragmentShader:cr.fragmentShader,premultipliedAlpha:!0,blending:ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ne,this._oldClearAlpha=1,this._basic=new Oe,this._fsQuad=new Ki(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new rt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Fe({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new rt(.5,.5)},direction:{value:new rt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};ur.BlurDirectionX=new rt(1,0);ur.BlurDirectionY=new rt(0,1)});var Ia,Af=ze(()=>{Ia={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var tc,_f=ze(()=>{vn();hr();Af();tc=class extends Pn{constructor(){super(),this.isOutputPass=!0,this.uniforms=zn.clone(Ia.uniforms),this.material=new tr({name:Ia.name,uniforms:this.uniforms,vertexShader:Ia.vertexShader,fragmentShader:Ia.fragmentShader}),this._fsQuad=new Ki(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ae.getTransfer(this._outputColorSpace)===ye&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ua?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===da?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fa?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===As?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ma?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ga?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var xf,ec,dr,kh=ze(()=>{vn();xf=new Cn,ec=new I,dr=class extends aa{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new oe(t,3)),this.setAttribute("uv",new oe(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new qi(e,6,1);this.setAttribute("instanceStart",new Yn(s,3,0)),this.setAttribute("instanceEnd",new Yn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new qi(e,6,1);this.setAttribute("instanceColorStart",new Yn(s,3,0)),this.setAttribute("instanceColorEnd",new Yn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new ta(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),xf.setFromBufferAttribute(e),this.boundingBox.union(xf))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ec.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ec)),ec.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ec));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var $i,nc=ze(()=>{vn();Dt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new rt},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};_n.line={uniforms:zn.merge([Dt.common,Dt.fog,Dt.line]),vertexShader:`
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
		`};$i=class extends Fe{constructor(t){super({type:"LineMaterial",uniforms:zn.clone(_n.line.uniforms),vertexShader:_n.line.vertexShader,fragmentShader:_n.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function bf(i,t,e){return ui.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),ui.multiplyScalar(1/ui.w),ui.x=ys/e.width,ui.y=ys/e.height,ui.applyMatrix4(i.projectionMatrixInverse),ui.multiplyScalar(1/ui.w),Math.abs(Math.max(ui.x,ui.y))}function d_(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){sn.start.fromBufferAttribute(s,o),sn.end.fromBufferAttribute(r,o),sn.applyMatrix4(e);let c=new I,h=new I;di.distanceSqToSegment(sn.start,sn.end,h,c),h.distanceTo(c)<ys*.5&&t.push({point:h,pointOnLine:c,distance:di.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function f_(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),d=-t.near;di.at(1,hi),hi.w=1,hi.applyMatrix4(t.matrixWorldInverse),hi.applyMatrix4(n),hi.multiplyScalar(1/hi.w),hi.x*=r.x/2,hi.y*=r.y/2,hi.z=0,Hh.copy(hi),Vh.multiplyMatrices(t.matrixWorldInverse,a);for(let u=0,f=h;u<f;u++){if(en.fromBufferAttribute(l,u),nn.fromBufferAttribute(c,u),en.w=1,nn.w=1,en.applyMatrix4(Vh),nn.applyMatrix4(Vh),en.z>d&&nn.z>d)continue;if(en.z>d){let E=en.z-nn.z,v=(en.z-d)/E;en.lerp(nn,v)}else if(nn.z>d){let E=nn.z-en.z,v=(nn.z-d)/E;nn.lerp(en,v)}en.applyMatrix4(n),nn.applyMatrix4(n),en.multiplyScalar(1/en.w),nn.multiplyScalar(1/nn.w),en.x*=r.x/2,en.y*=r.y/2,nn.x*=r.x/2,nn.y*=r.y/2,sn.start.copy(en),sn.start.z=0,sn.end.copy(nn),sn.end.z=0;let _=sn.closestPointToPointParameter(Hh,!0);sn.at(_,Sf);let p=An.lerp(en.z,nn.z,_),m=p>=-1&&p<=1,y=Hh.distanceTo(Sf)<ys*.5;if(m&&y){sn.start.fromBufferAttribute(l,u),sn.end.fromBufferAttribute(c,u),sn.start.applyMatrix4(a),sn.end.applyMatrix4(a);let E=new I,v=new I;di.distanceSqToSegment(sn.start,sn.end,v,E),e.push({point:v,pointOnLine:E,distance:di.origin.distanceTo(v),object:i,face:null,faceIndex:u,uv:null,uv1:null})}}}var zh,vf,yf,en,nn,hi,Hh,Vh,sn,Sf,ic,sc,ui,di,ys,rc,Mf=ze(()=>{vn();kh();nc();zh=new be,vf=new I,yf=new I,en=new be,nn=new be,hi=new be,Hh=new I,Vh=new Se,sn=new ca,Sf=new I,ic=new Cn,sc=new Bn,ui=new be;rc=class extends He{constructor(t=new dr,e=new $i({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)vf.fromBufferAttribute(e,a),yf.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+vf.distanceTo(yf);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new qi(s,2,1);t.setAttribute("instanceDistanceStart",new Yn(a,1,0)),t.setAttribute("instanceDistanceEnd",new Yn(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;di=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;ys=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),sc.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=ys*.5;else{let d=Math.max(s.near,sc.distanceToPoint(di.origin));c=bf(s,d,l.resolution)}if(sc.radius+=c,di.intersectsSphere(sc)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),ic.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=ys*.5;else{let d=Math.max(s.near,ic.distanceToPoint(di.origin));h=bf(s,d,l.resolution)}ic.expandByScalar(h),di.intersectsBox(ic)!==!1&&(n?d_(this,e):f_(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(zh),this.material.uniforms.resolution.value.set(zh.z,zh.w))}}});var fr,Gh=ze(()=>{kh();fr=class extends dr{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}}});var ac,Ef=ze(()=>{Mf();Gh();nc();ac=class extends rc{constructor(t=new fr,e=new $i({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}});var wf,Pa,Tf=ze(()=>{wf="dw0,-18x -18,-1b 11,-a -2x,-f -t,r 3x,19;-69x,1wh -5,-1 -4,9 a,-5 -1,-3;-68j,1ww 3,5 1,-3 -4,-2;-680,1x6 -2,0 4,4 -2,-4;b1q,-x8 1l,-6n 20,c 2a,-1z e,-43 1c,-1e 1b,-5r 6m,-3n 2n,-5z 11,s 1n,-q h,-2w 2r,-1u 3q,-54 19,-7j -1v,-7o -4m,-5z -31,-69 -r,-4q -19,-o -4g,-g -4m,-28 i,-16 -2s,1p 8,u -24,-a 14,p -n,j -3r,-2k -5v,1a -4l,33 -5,2g -24,27 v,k -31,-n w,1n -16,2d -14,-2p -29,-a 1f,x 1i,3p -f,2s -1i,-2x -4f,-3n -1h,z x,1 -n,1q -2k,27 -7,1q -8l,2x -ei,-28 -4o,-1z -2v,-2q -9c,2 -4r,-2u -4i,0 -47,21 -2,23 11,-d w,19 2,45 -2c,74 -4c,82 1h,-q -12,2i 25,-1x -28,55 1i,6y i,-1i 75,53 bx,2x 3r,45 -2,2x 1s,1q 1n,-30 w,1o -r,1y 38,-i -11,a 4,29 1q,5 -m,s 1g,4 -i,14 19,1a 13,-o 3,1g 1g,-i x,16 1k,-t 20,-1w -b,-1q 1f,1k 2y,-11 l,v -1b,18 3g,5g 1v,10 3y,-5 -4,1b -1z,1b 8j,-2t 2h,10 -l,-12 11,-l 1a,1a 15,-13 -1d,-2g -1h,-7 -1c,-4i d8,-7q 1q,t 1m,3q 6,6b 1y,7x 18,k 1l,-3d;dr8,-1c9 13,-1z -2w,-a -11,l e,y 2g,q;co4,-1k9 7m,-54 -16,-g -4f,2o -21,2w;9ut,2d 2q,1w -19,-28 1s,-1f -2t,8 1i,-3b -22,1t -q,3u 1p,2y -v,-3r;5c6,-3sf 3m,3 -9,-z -1s,-2 1b,-i -3w,-7 1,2d n,j c,-19;4w1,686 -2d,c 4u,w 3a,-l -5r,-n;4h0,66k -1w,7 -r,s 1f,0 4t,-d -3l,-m;-1yn,5h0 -27,-1b -4y,2 12,18 63,1;91v,ng 66,7e g,-1o -6m,-5q;9ga,w9 1q,-w -2z,-26 -d,3q 1m,-o;9i1,p6 -20,1r 1k,37 1o,-6 -18,-4s;9m1,vi 1a,-d -1,-32 -1m,29 -d,1l q,-f;9nw,yt 1f,-42 -w,4 -36,42 2n,-4;9ba,11g 2c,-13 -13,-2d -29,39 10,7;c18,-il -1q,-3 -1r,2p t,l 2o,-37;bsx,-d8 -1x,3a -49,2c 6b,-3t -5,-1t;aot,-mz -2g,-c 1t,2n 1u,-f -17,-1w;a0f,-7z 2a,-q o,-21 -2p,1h -31,3 -1q,e -n,-y u,1r 4b,0;9se,-8l 11,-1i -1i,-j -1u,1t 2b,8;9h2,-nx -7z,-p -3,18 21,i 4r,-13 1o,1h -e,-1f;99d,-q2 2a,-1u -13,-p -18,p -2w,1g 2x,e;94g,-n4 1x,2 i,-15 -4s,-w -1o,2 4,1c 36,-k q,e -1b,18 1c,-h;8wp,-mo p,-p -1c,-15 -r,w -1b,12 2p,-4;86k,-4n w,-27 1a,-b -f,-1e -1v,o -j,1g -1v,y 18,18 1a,-e;1qu,4iu 1y,-h -3p,-19 -d,1e 24,c;1o1,62c 95,-2c -6r,-17 -4a,d 20,1a -3y,1k 3u,c;4sp,68j -34,-15 -4w,f 80,q;3ns,68l 3h,-m -4o,-7 -5u,5 71,o;3vo,68t 3y,-o -a1,-1l -41,i a4,1r;3vn,5c7 -3s,-19 -1o,k 1h,1j 3z,-u;4nx,5ea -1s,-o -35,z -l,m 1i,k 40,-1h;5gb,5n2 -1r,-6 -4,w 2m,g 1w,-z -2n,-7;75g,65c -4b,n 1q,e 5p,-e -34,-n;8qz,5qo -1p,-v -3k,q 59,5;1u9,2qp 6s,-m -c,-t -3t,-9 -3d,x q,r;1t2,308 1z,-v 1a,-1h -12,0 -3p,21 1i,b;2nq,2qv -1g,-u b,-u -3s,-y -13,17 60,1f;yx,4az -1z,-2u -27,2e 37,1d z,-x;-9aw,-5ow t,-n -27,-z -51,k o,h -20,d o,g 73,-8;-9qx,-5nl 2y,-12 -1h,-d 3i,6 1y,-17 -9d,19 -6,16 2m,1;-53t,-66g -3j,1g 56,-l -1n,-v;-4gp,-4xx 1r,-h -23,-a -19,p 1d,q 8,-o;-5or,-5g8 -6u,-1d -l,o 3o,i 3r,7;-5sb,-5dp 1h,-j -l,-l -31,4 25,10;-7kh,-5jr 22,-s 3e,t -1v,-10 3b,j 3,-y -41,-g -ej,17 bl,n;-5qj,-5n2 -m,-1f -41,1g 23,4 -1a,h z,6 2v,-s;-58v,-57f -35,-b 1y,21 1z,m -q,-z s,-h -1j,-m p,-a;-dw0,5iq 4l,-1 2d,-v -1k,-i rj9,-m -b,t 3c,15 -rro,2;-4jh,-3yf 2l,-d -u,-16 -3n,-16 1w,2p;-2v2,-467 3d,-1d -j,-v -5e,2e 2k,-6;-5ox,-3cf -1q,c x,3x x,-6 t,-2y -x,-15;-4nh,-3yy 2u,3 -3g,-24 -19,d 20,t -y,6 y,7 -x,s s,-a;-5qw,-3sj -9,-2c -f,1l -z,-17 -1c,6 8,17 1w,1u v,-19;-4ro,3sd -16,-1 -1m,9 -25,n -b,d -k,d -1k,h -5,6 p,5 2n,-c 17,-b 2w,-17 c,-e -a,-5;-4pr,3jm p,4 -1,-3 -h,-7 7,-4 -c,-9 3,-5 d,5 j,0 s,m -p,-4 -2,3 g,a -2,6 9,8 k,b 6,-4 1,-7 r,-1 b,-5 -3,-8 -6,-4 b,-6 -1,-2 -h,-6 -k,-e -i,-9 -s,-6 -k,2 -16,-4 -g,f -4,m 1,c 7,b h,d 11,1e u,k g,0 -1,-8 9,-i -f,-x -1,-e -9,-a -1h,-n;-d8a,4ws 7m,-x -2d,-v -5q,z -c,z t,-6;-cti,4nq 1j,-1b -1o,-e -3h,18 3m,h;-cm4,48q 14,-v -4m,-q q,1e 2s,7;-5ym,1fa 2x,-1j -2n,-6 -36,11 11,s 6,2 1p,-6;-53p,1f9 1e,-7 -l,-w -2l,-7 -17,0 9,1h 2q,-7;-bsq,4gm 1k,-y -1o,2 q,-g -3l,-1l i,m -1n,c -g,19 2d,-q -f,1k 2m,-4;-bre,4i4 18,-c -1m,-c -2a,-3 2o,r;-ab1,4ci 3w,-2e -1a,-1 1t,-q 0,-15 -1d,e -3d,2d 18,d -1e,4 h,12;-ah1,4hs 25,-m -12,-p 15,-t -t,9 -1x,-c -1u,1g 2c,r;-a8i,46d 1d,-h -10,-v 2e,1d -m,-17 -c,-19 -1u,0 o,8 -1v,1v 18,c;-a5z,43s c,-s -y,-4 2d,-1u -3z,2k 28,6;-4x9,3l3 3,-2 4,3 6,8 m,-6 9,1 o,-9 2p,7 9,-2 5,-5 -1f,-m -2,-3 1,-e 6,-3 -5,-2 -r,-1 -8,3 -3,7 -b,0 d,5 -6,8 -7,-1 -4,3 1,5 5,2 2,3 -8,-3 -l,-9 c,-1 -d,-4 -10,8 -g,e 4,0 0,3 -z,2 0,e -3,4 -p,4 -1,5 i,l n,g 1,-f -b,-d j,-e 4,-7 -5,-6 a,-4;-5lf,35v -7,-7 6,-1 n,b e,3 5,-3 k,4 -26,-r -1f,-e -1z,-8 a,5 -2,4 -5,-1 -6,-5 -8,-2 -2,6 7,9 r,e 4,-3 1,4 7,4 k,2 9,-2 1t,7 10,g -o,-g;bq0,-by 1d,-4 -x,-34 -4h,-28 -5x,1n 45,f q,1f 9,-1f 1k,1 2l,1r -8,1w x,-a;9tm,-ne -7z,-4t -26,-2 6,1j 43,2p 5w,n;b6w,-35b 3k,-11 5a,v c,-3t -h,l -j,-37 -s,4 -14,x -17,-2a -2b,6 h,n -20,13 -t,1y w,-c -23,2o -5,20 w,-c;7g5,698 3q,-w -24,-f v,-t -p,-8 -fd,3 4i,1g -1v,-1 1c,l 9m,9;7jb,66o z,-e -11,-q 2n,t 42,-r -2u,-1d 2h,-x -33,-e -fz,1w 5c,1o 7g,6;7xs,645 -1b,-15 3v,v 47,-1t -gq,-1a 6e,3n 3l,-a;at1,5un 25,-k 1v,1f ah,-1j -3g,-1j -3c,n c,18 -2d,-5 2w,-1x -z,-a -da,-4 -2w,18 1u,20 3m,l 35,-11;ayz,5pa 3i,-1v -8i,l 50,1a;bbs,5td b6,-l -o,-o -6c,-c -5z,14 t,10 10,-j;ddb,-2p1 2x,-w 14,-4f 2a,-10 -8,20 1t,-38 38,-z 22,18 1g,-e -1q,-4b -2g,-3 -j,-2h -37,-3h -2x,a 1q,2u -44,2j 2a,1n x,2r -y,1y y,1 -48,4b m,m -1f,b -15,23 1k,-1b;dcw,-36o 3h,i -g,-23 -4o,-4i 1i,-15 -2v,i -28,-1k -1a,-4h -31,-1w -42,g -4u,17 1f,p -r,h 17,d -d,t 3q,2w 7c,3b 42,6b 1b,a -o,-f 16,-1p;9q1,pw 1l,-5r -13,-2m -1e,2n -n,-4g -n,15 -2u,g 0,39 -21,10 -9,-z -25,z -1n,-2b v,32 32,1v 15,-r -a,-11 15,e 1z,25 1r,4 -3,23 1i,-18;9ce,1fq 39,-g -c,-28 11,-1i -35,-50 12,-37 18,-o 16,13 1b,-1l m,v 1d,-m -q,-j 1n,-2e -14,b -3c,2v 6,-22 -2a,23 -36,-d u,2c -z,n -f,-17 -10,14 -v,3w 1o,-e n,6o 1e,b;aar,-21 1s,-c 8,-42 2d,-2u 19,-1 2i,2z 48,27 kn,-82 15,-2u 5p,-2j 1,-13 -2e,-i 4j,-61 1q,2 6,-1b 23,-j -e,-w 2q,-n -1h,-15 -73,1m -4u,5j -6m,1q d,-1l -4d,-h 39,-1k -21,-1l -48,b -35,2u c,s -3f,-w k,1t -y,y 17,6 -1m,p r,8 -1h,3a -2y,21 -97,35 -d,25 -2k,-2t -h,25 -26,1e 4t,h m,1g -4h,-e -12,1w -2l,i q,1g 35,1e 30,-11;9mx,2s -36,-1x -9k,a -s,-2c 1s,-2m 2j,1i 55,5 -5r,-32 2l,-2v -4,-1z 1q,-25 -3e,-14 -3,1y -1z,1h 8,2h -21,-s h,-7c -1z,-a -10,11 d,4x -1w,13 42,bh 29,10 7p,-1d 36,2e o,-k -y,-1e;8a9,-gp 2o,-s z,-1e 4v,-g 15,1h 4q,-1f 1b,-21 3w,-d j,-2m -w,b -lr,3h 7,w -3h,w 28,2a 3m,-a;7g1,ej d,-1 m,5 d,0 m,-6 q,3 a,-3 10,-x 9,-m p,-o 2,-a -3,-d 7,-a z,-g c,-h 11,-i 1m,-14 i,-j m,-y 14,-1a f,-7 l,-h -1,a -6,9 1,a b,5 b,-3 p,-p a,-p 8,-7 v,-7 n,-i 8,-8 a,-m 2f,-1t -1g,-r 34,7 -n,-2f 2m,-1d 1b,-2u -k,-1e 23,l 1e,-1f -f,-85 -33,u -4,-13 -6p,68 -6,7 -1c,10 -y,1f -j,e -n,y -4,b 1,k -11,1s -a,k -8,r -19,1g -j,10 -7,5 -r,b -h,e -10,37 -k,11 -1g,w -7,5 -l,4 -a,8 -b,1d -k,d -16,1o -h,d -r,6 -9,5 -l,p -o,j -15,14 -f,k -m,16 4,d -2,f 5,3 c,4 y,-5 13,-t 10,-6;90h,il 16,p 1a,-1n -j,-1b 1e,h -3,-y 3l,-y -2s,-12 t,-1p -2x,-p s,-18 -20,-7 2s,-3m -r,-t 3c,-2x -30,c -z,-57 -2a,-r -1a,-23 s,-1f -u,-2b -2s,-26 -1p,-o -v,2j -1r,-m -1v,1h -35,-1q -l,1u -40,-8 -s,4p -20,1b -y,4s 1z,34 4f,-1r t,3q 44,16 2u,3x 3y,14 -1,18 3v,3k;589,5vs -ht,-2k -7v,-2a 9,-r -5j,-2k -6h,4 -1i,16 4m,1v 20,6 -1k,d 2k,x -1m,l eo,33 92,a 8v,1r 3l,-u -39,-1b;49o,5nn 33,-b -2v,-1t -a,-1p 6g,-3d -b4,m 1i,h -23,15 -4g,-4 -11,18 3a,11 u,11 -11,a 2a,f -1,v 5g,8;b0k,473 1l,-3z -e,-2t 48,-8p -2h,1d -27,-k -1b,-3t 2k,-2r -5,-20 -f,1h -1y,e -1e,-26 -p,1h 12,d9 -1j,2x h,2z 1y,b i,18 -11,13 16,b;b3i,3ek 2i,-j 1t,14 -n,-1v k,-10 1d,9 -56,-1f -21,-2g -3v,1m -3t,-2 -f,-r 23,-1h -2r,-x -q,2u 1k,2d 2r,-2 t,5w 5z,-3k;awb,36x 23,-5e -2u,-3k -13,-5c u,-1f -1f,-1i -1k,-m u,1r -r,7 -2l,-2v -i,1d -1h,-1g -35,-2 l,j -1b,s -r,-11 w,-10 -38,-2b -1k,1g t,1p -41,-9 -4m,-l -h,-1c -3e,e 3,11 5h,38 80,4 2w,53 1c,e -16,-14 z,-11 2z,1b 44,4m h,4z 16,1k 21,-z d,x -19,4 17,c;ad8,2n6 12,-18 -1k,-1l -1j,q -2b,-24 -s,1f -1d,8 2j,24 3y,g;a4e,2lc 1f,0 -f,-x 1b,-z -1v,-48 -1t,-13 b,1u -l,-1d -13,b 0,1u 18,1v -14,1k a,-1c -1l,-d -9,1d v,-l -12,1d 33,1n 1a,-x;9c5,1qu -r,-1u -1v,3b 25,4d 1w,1k 15,-v -2k,-6j;8k1,1jj c,-x -2r,-3g -1e,-k -2c,1h -1,1j 1n,1m 4j,b;666,r9 r,-1 d,-g x,-r i,-s 4,-c 9,-4 i,-r 3,-f a,-4 4,-4 6,-v o,-y 1,-a f,-p 4,-e -1,-13 -9,-t -d,-i -x,-n -1m,-m -n,-3 -n,6 -h,e -o,1w -7,24 -8,1c 0,b 4,b 0,-o 3,-3 3,3 4,10 9,s -1,l e,k 3,b 2,c -4,p o,-b b,1 -4,7 -d,6 -l,4 -a,9 3,7;3tm,-yj 2m,-88 -r,-1l -1j,18 i,-2p -1c,-55 -62,-hx -4n,-25 -44,1k -25,7k 1t,3x 1i,3o -1f,5h 1e,3q 5g,v 7,16 1r,8 p,1u d,-o 1d,y -3,2t 2e,13 0,2b 15,10 x,-z;-c9t,-65p -ed,1d a,x 46,p 9x,-2z;-5fe,-65c -3r,b n,18 b2,25 1x,-6 -9v,-3i;-3hm,-62x 4o,-9 1o,-1w -28,-16 l,-j -tj,-1w -j,u 2o,1a 4o,c 3t,1f -13,k z,1e 3m,21 69,r 67,-p 23,-1e -3t,-s;-4lx,-676 -a,-13 -23,-m -fe,1n ch,2 17,8 -1c,o 32,s 2g,-d 12,-x -15,-e;-5el,-5c7 4u,-4s 7,-2j -2p,-1z -8s,-e -1d,11 7d,7 -4o,8 2z,o -48,s -51,-1h -3c,s p,w 81,m -1e,r 7w,-6 -3o,1b 4d,q -5v,z -1,1r -14,o 4s,13 11,-14;-5c5,-42b 1i,2 13,-17 -p,-i 3c,-27 5o,-22 -el,-2 -3w,l 2p,o 1q,-h -1j,16 x,1c t,-20 3b,-8 -32,1i 24,1g -2z,g x,r -p,j 3d,8;-6bc,1sc q,-4 w,4 -1,-3 d,-8 d,4 10,1 a,-8 i,-8 u,0 f,-7 a,2 -3,-6 h,-9 d,-g s,-h 1m,-4 1j,-q s,-l m,-a e,-1 -8,a 8,-2 k,-g g,-7 -4,-4 -j,1 a,-7 2,-6 4,0 b,b q,-j -3,-7 e,3 8,-8 13,-5 j,-a z,-2 9,-5 3,-7 -6,-9 6,-6 -e,-3 -2,-3 4,-7 8,2 17,-2 p,-4 n,-a m,-j c,-5 g,0 6,-4 3,-6 -2,-6 -9,-9 -12,-2 -1d,-g -3,b -7,-9 -7,-3 -q,0 -l,7 -14,3 -21,-7 -b,-3 -20,-3 h,m 14,r 5,6 -1,8 -8,7 -4,8 -o,5 -1h,2 -c,5 -11,t -9,10 -6,a -9,8 -9,3 -11,-7 -h,3 -1j,g -w,d -p,p -2,-6 -1a,-1 -8,2 -8,6 -7,e -3,-d -6,-3 -8,-1 -8,8 -12,2 -q,j 11,b 3,3 -2,6 -e,8 -2i,2 -r,-i -11,-t -b,-3 -b,2 -u,-4 -3,-2 -a,-l -l,-4 -q,-c 0,f -d,-1 -l,-9 -5,3 1,3 z,e g,1 4,3 -5,j 2,c w,t 26,u 1n,7 w,b p,4 q,-3;1m2,66x 3v,-k 20,16 v,-5 -l,-n b8,-d -47,-1u -7l,-h -cq,1r 1h,i -2m,a 3y,-2 -g,l 1l,-a -e,n 3l,-l;1an,65z 2w,-b -g,-15 21,m s,-z 7j,-1g -68,-10 -6t,-50 -7i,2l 83,13 -8z,d 98,y -u,o -5l,b -5,-v -45,-h -4y,1z 2v,0 -16,y -25,-g -1h,1r 8d,a -35,-t 3w,-n 1r,1a 4v,-2a -1f,21 2o,k;qr,35k -7,-4r -2j,-o -a,2j -x,2z 2t,z 14,-12;qc,3ax -t,-3y -1d,1t 1,1f 25,q;17a,2y6 -1b,-49 -6j,2g -w,p u,10 7w,4;-42h,5ea 1x,-d -7,-w -4k,-n -17,e z,e -2w,c 1j,s -12,w 5h,-w;-9tc,3wo 4s,-w 5t,-4l -i,-z -1j,c -2s,w v,19 -1w,-s -1w,1d -13,c 17,d -4t,1a 14,19 -2h,c 37,-6;-5jw,1is d,-2 9,4 7,b b,5 c,-1 g,-4 x,6 c,-2 k,-b j,-1 e,-9 a,-4 o,3 7,-8 1,-c 6,-a 8,-7 16,3 9,-6 -3,-4 -6,-3 -s,1 -2,-9 20,-d m,-9 y,-t -2,-7 -x,-x -30,n -3q,-11 -x,-18 -1q,1o -53,-j -1e,1m g,4 11,-8 h,-1 a,-5 2l,0 4,3 o,2 3,a -u,m -g,i 7,6 -3,b 7,k -z,h -z,5 -4,6 4,9 8,5 18,7 o,-3 16,-g q,-2;-3tv,-n 3h,-c -19,-2w -1m,-g -32,-o -p,1j b,2p 2u,4;-8n,4ik -2u,-2m 6j,-b -29,-2j -20,-k 1s,-b -34,-g 4k,-j 2k,-3c 37,-1m k,-1f -26,b 2l,-12 -m,-17 3e,1 1c,-19 -3p,-2s 2q,-t -32,-14 -96,-6 -1w,-1c -5e,-j 3z,36 2x,2 1z,1h -2e,-z -1o,k -3t,t 33,19 5,1n -1m,-b 15,x 48,h -w,k k,1v -20,12 1j,13 -57,-q -q,u 1n,2n -1t,-5 e,v -1s,-2f 1i,3z -2m,-4 14,d -1,2a 1m,l -p,j 13,1e 5b,-5;-jy,48y 2x,g 1u,-20 -2g,-1f w,-2y -t,-1w -9i,-26 m,l -1o,-8 1g,r -22,-7 17,w -1c,1 1q,c 2r,17 -36,-b 2r,1s -38,k 1f,13 -1c,1a 48,-2 15,14 -1r,4 1d,1b 1o,b 1,-t z,14 z,-d -m,-i;-dw0,5bm cx,-3m -2,-w 1g,-1 -7,-21 2e,-13 s,k -25,1u 2f,5 16,-u 42,9 5m,-27 -2h,-1g -23,j w,-u -4o,h 1j,-n -17,-k 19,-k -2e,-k 1x,-16 -26,-f -6c,1i -1t,1t -6g,2 -1h,1i 15,11 -37,-m x,-1u -1t,-19 rrj,-4 -3n,-17 -4k,1c -1i,-3 21,-q -70,-b 47,m 8,-v 3h,i u,-1b 1i,6 1a,-1g -m,-r 32,-28 -19,-19 -5u,1a -bk,-3n -69,-2w -q,-1a -59,1q -63,-21 8,1q -3v,-1s -43,5 -49,-51 17,-10 2c,7 -1b,-1j 1m,-2t -1e,-h -l,h 15,t -11,-3 -1m,-14 -11,-1n 12,-23 -5n,-1k -5,-2y -4b,-a -11,-3e -3r,-2c -3b,br 16,46 2f,1n 2,1f 3w,l ak,6u 4k,19 1e,3t 3d,g -2s,q -31,-g -o,-2q -1y,9 -66,-2u l,12 -1n,-6 1g,2l -8y,-l -7s,-55 -e,-u 2t,-y -an,-v -l,k 2x,k -71,1d -2j,-1f -h3,-2 -kc,-by 4a,-w -8,-2a 2n,1c -x,-i 1e,-f -1n,-14 3k,15 -8,-16 l,24 2x,-2 4n,-2r -1i,-k 1t,-2j -2p,-3u -15,-6m -du,-dl -5h,-2b -3s,1j -5o,-4a -5,-2d -5y,-30 -h,-1l 2l,-1h 31,-4i e,-33 -1c,-2b -3t,-g -3a,-1t -o,2c 1a,20 -1n,2i 2a,h -z,2c -3j,-6 -1v,15 2e,1k -12,c j,20 -2t,1c -8v,-3k 1u,1u -1j,g 2r,2n -17,1b -1t,-7 -64,-4s -3c,-5 -d,-1z 3l,-12 h,-2c 1t,-5 2r,1w 5c,-17 -x,-1l -60,-1r -2t,-3r 32,-1m 1n,-4h 2p,-24 -50,4 1w,4 34,-2k -4j,-2a 2y,6 2a,-17 -1l,-13 1a,1 -5,-10 -1b,0 g,-2c -2e,-s -1z,-3u -19,g t,-1a -22,-l 1c,-c 0,-1p -18,6 -1g,-2b -2a,-f m,-m -1x,-1u -1a,6 -18,-1y -52,-k -12,-19 -23,28 3,-2g -8q,-2g -6,-2x -15,0 -s,1r r,1k -2d,-4 -1d,1a -3z,-2n -1c,5 -2y,-5n 21,-3c 6v,-6n 1r,-7q -1a,-3i -4t,-2m -1t,7 -1,-1p -1a,10 17,-1m -22,10 y,-1o -3w,-28 v,3w -45,1j 6,1f -1e,-f -f,28 -2f,21 -a,9 -v,g -s,-7 -z,5 -e,-5 -5,3 -4,7 9,1b -2,b 3,d -u,9 -6,5 -6,-6 -v,-3 -b,-4 -a,-9 -3,-b 6,-7 4,-d -d,-z 5,-y -2,-i -6,-c -9,-b -4,-j -h,-t -c,-10 -2,-l -l,-w -4,-i -8,-7 3,-e -3,-19 d,-w -4,-e f,-6 w,a b,-2 8,-i 8,-1g e,-g 2,1 1,7 7,-8 5,-g h,-2b 9,-l -a,5 -6,q -a,1 4,9 0,8 -6,5 -a,-4 0,-d q,-15 7,-3 a,2 k,-j n,-d s,5 k,-5 b,-b j,-s u,-n 3o,-3v 2,-5c 2d,-41 -29,-f -3p,2k -q,k -b,c -q,b -b,d -b,8 5,c -5,o -i,m -9,g -i,f -d,j 8,5 -e,l -4,e 0,s -e,13 -d,1j 2,j -3,k -m,1a -p,v -h,d 2,n -5,4 -7,0 -5,7 5,e -h,-2 -7,3 -a,p -8,a -a,0 -4,5 1,c -8,7 -i,a -9,k -c,8 -8,-2 -8,-e -6,1 -6,4 -6,j 0,z 9,k 4,w c,r 7,s e,z -4,-1 -a,-f -4,8 -2,7 2,h -5,x 6,6 f,p 0,e 6,b 0,z 5,7 9,6 -8,6 -b,-6 -5,2 1,h 4,5 -3,h 4,a -a,1 2,6 6,5 -6,9 4,a 0,c -9,1e -8,d -7,j -h,p -1,k -4,5 -5,-x -4,6 -4,s 3,h -a,h -9,w 2,5 9,-5 -8,b -7,-2 -6,c -1,x -6,c 4,c -7,19 -d,e 6,n -1,l 9,b -y,-5 -5,f -6,7 -6,f -3,h 2,4 -z,u 6,-9 -6,-b 6,-h -e,-w -f,-f -j,-6 -7,2 -8,8 -3,h -6,0 5,-k 8,-d -j,-a -9,0 -3,-9 -p,-8 -8,-j -d,-e -g,-c -9,4 1,c 5,b -1,b -2,-7 -f,-k -o,-1 -5,g 0,k -4,-f -5,-6 -e,-7 -1,h 7,x -2,b -4,-h -7,-5 -f,-j -e,-9 -7,1 -2,b 6,13 9,c 4,n 5,8 2,i 9,i 3,q -9,p -7,12 -q,1h 8,1 -g,b -2,4 -2,14 -5,-b -6,-3 3,-g -4,-9 -m,d -m,y 9,3 f,-d a,-3 d,9 4,b -g,9 -7,8 -3,9 -d,8 a,d -d,0 -h,d -g,3 -9,-3 4,-e -1,-5 -6,1 -d,l a,b -8,1 5,j -4,3 -4,-c -b,-e -5,3 -4,3 a,d -f,m -3,0 1,-q -b,h -u,w -q,12 -4,1g -a,j -9,z 4,c -6,-5 -b,k -g,l -5,9 0,8 -q,-o -r,-4 -c,c -k,11 2,i -5,w -4,-5 0,-c -t,4 c,-9 d,-2 7,-8 1,-e -d,-8 1,-6 7,-8 -9,-3 -3,-d 7,-c -1,-4 b,-g 1,-7 -2,-a -n,-l -d,-m -7,-1 -9,7 2,d c,e -p,-e -4,a -3,j 9,g -a,-8 -3,-a 2,-c -6,-j -o,-l -9,1f 2,-11 -f,-j -b,0 -7,6 -7,9 -5,m -2,-f -8,0 7,-b 3,-i -e,0 -5,9 -3,-8 -8,-8 -5,8 -1,7 5,s -3,5 -5,1 -2,5 -7,-t 3,-c -2,-5 -d,-5 -g,f -4,-e -d,2 -6,5 c,y 2,b -l,c -5,b 2,-c k,-d -l,-t -r,-i -1m,-f -o,-q -2,-d a,-10 4,-5 -m,-s -1,-b -p,-e -c,-g -e,4 7,-6 -3,-7 -6,-2 -1t,-l -7,1 6,5 0,c -6,2 -4,1 -l,-e -9,-e 2,-3 j,9 7,-2 0,-3 -l,-c -1a,-12 -8,-h -1m,-1v -19,-m -1a,-1a -m,-f -13,-j -n,-h -8,-g 8,-g -3,-c -7,-a -1e,-n -10,4 -b,-3 -g,-12 -a,-8 -5,-c -b,2 -4,-1 -5,a -d,3 -r,-b -9,-8 -j,-13 -5,-p d,-1n -1,-d -6,-e k,-20 -f,m -a,-a 5,-8 i,-9 5,-8 -b,-1v -9,-o -g,-l -c,-p -b,-16 4,-c -a,-e b,3 4,-7 0,-2n -h,-2 -e,3 -e,-2 -8,-5 -6,-8 1,-f -w,-1a -2,-c a,-c p,-5 9,-3 5,-6 -k,7 -n,1 -1k,-h -n,-l -6,-12 -7,-d -t,-j -i,-6 -7,-5 -m,7 -o,h -1f,1m -8,q -7,8 -7,l -9,1c a,-a 4,-t 8,0 -b,12 -d,a -2,i -s,1m -k,1m -k,y -l,q -b,a -q,1e -7,t -a,n -a,1n -6,i -b,k -c,18 -17,1m -6,o -9,9 d,0 -g,h 6,9 -a,0 -5,5 -7,g -e,i -d,15 -a,22 -9,x 0,9 -g,1c -7,1c -5,6 3,e b,o -4,d -7,-d -7,-4 -3,a 1,m i,-2 -k,8 -4,9 5,7 -7,6 -6,p 4,p h,1c 2,b -9,19 -c,6 -6,j a,a -c,-1 k,g u,d -r,-6 -u,1 5,i b,9 -i,1 3,i q,7 -m,5 -d,-3 -s,2 c,-8 -2,-a -4,-6 -e,-b -6,-a d,-5 4,-4 5,-7 -1,-d -n,-11 -19,-j -h,-a -12,-d -e,-3 -g,3 -o,a -19,y -s,x -1k,1c -i,l -4,9 1,9 7,6 8,-2 f,-d r,c b,-1 7,6 9,-1 i,a i,2 q,14 7,3 -2,9 -6,-1 -9,-e -9,3 -d,-2 -r,-9 -b,-8 -7,-2 -17,9 -16,k -i,e -m,12 3,6 x,m -s,-a -g,-d -b,-2 -7,q -5,-b -7,a -9,-2 -9,7 -4,-7 -f,-2 -2,b -9,-4 -6,6 -2,8 -b,7 -6,8 -2,k -c,13 -7,3 -14,7 -2,7 2,u -d,f -4,b -a,9 -a,2 -b,-1 -9,-a n,2 b,-6 -n,1 -10,-4 -k,-7 -r,2 -z,-6 -s,0 -c,-d -1f,f -9,7 -d,-6 -l,5 -g,-4 -6,-5 -1,-9 -w,4 -f,-3 -10,4 -9,-1 -q,-c -b,9 -b,-6 -i,-3 -h,1 -l,6 -c,-a -23,i -7,d -8,3 -b,-d -11,7 -d,-2 -8,4 -l,0 -f,8 -15,-6 -p,d -r,4 -x,0 -q,a -e,-4 -7,7 -13,7 -d,p -1,c -9,l -7,17 -d,j -a,a -8,4 -11,7 -o,-6 -i,-a -t,-6 -d,-f -a,-6 -d,2 -13,-n -e,-5 -c,0 -c,8 -r,b -i,3 -p,-2 -b,2 -k,c -5,9 -1c,k -t,i -9,h -c,d -t,a -g,a -j,3 -1k,s -3d,5r -1f,-h -1k,1c -h,-1b -2d,-3 h,-18 -17,-f 30,-4q 3r,-2y -7,-1y 21,-39 j,3b 1i,-8 -r,-3l 1l,-1o s,-4 d,3 14,g 3g,-8 1f,k e,p l,s z,n 16,1a 16,t n,16 e,3 7,c 3,-1 1,-o -5,-v -6,-9 -1,-6 6,-8 1,-1j c,-u f,-p r,-w v,-n 13,-c 1f,-8 l,-a p,2 j,-c 6,-c f,-g 5,-b g,-g o,-v b,-8 s,-7 2,-9 -4,-k -17,-20 -u,-l -i,-i -k,-u -m,-14 -c,-2 -e,3 4,i -8,-1 -7,-2 -o,-x -f,-1k a,-1u -e,-6 -1d,-6 -10,-f -g,-g -b,-16 -h,-i -b,-4 -1t,-6 -e,-5 -m,-p -2,-9 5,-c -1,-6 -m,-s -t,-8 -k,7 -1e,-3 -b,-8 -i,-6 -h,-a -v,-4 -20,-p -d,-8 -c,-a -9,-c -7,-l 5,-k 0,-a -13,-k -6w,-2a -1w,-1n -8d,-1z -1q,-1g -4b,-c -2b,71 4,47 -5e,8d -45,3e -l,4i -1o,34 -2k,1m -6k,af -1k,2 z,45 -23,-4z -2p,29 -26,3s j,-2s 8o,-dv -r,-g j,-2b 35,-2d 1s,-94 32,-23 2l,-72 4o,-2j 61,-69 -29,-2e 1q,6 34,-32 1u,-3 ed,31 1w,19 1b,-f -n,-3v 10,-5 -1a,-5 -b,-2j -7w,-dp -lk,-jz -2r,-5i -17,-3w 22,-2n -o,-3y 16,-4c 2h,-1u -i,-6c 14,-55 -2r,-4l -6h,-35 -32,-3c -4w,-2l 2h,-78 -a,-57 -7d,-43 a,-3b -1f,-4n -6p,-7u -5v,-4t -6d,-2r -8e,3 -83,-22 -2h,1v -14,-b -1e,3s 1c,x -c,24 -90,f2 -1f,ar -7g,cd -3,61 28,6n 36,3o g,2z -2d,5k 12,1w -32,69 27,p -2b,6 -1a,3g -60,64 -1m,2y 1a,-o -28,2o 1o,o 5,1x 1t,-e -1v,z t,3 -n,1k 1k,5e -q,2q -1x,3 -23,2b 4,-10 -3d,g -g,-x -f,x 9,-z -26,-8 -1n,1j 6,1r -z,6 q,8 -2v,22 -2q,8 r,h -6p,-19 -97,-3v -37,1n -3d,-5 -96,-2l -df,8e -26,2w 12,k -t,-5 -1f,3r -4q,3l w,12 -17,i 16,j -2e,-i -2d,1w z,e -x,2 2,28 3o,4 -2t,-c -i,1x -2j,1z 2o,2q 1i,60 -1d,43 v,2f -1v,2e -m,-n h,2w 2v,5e 2r,2g 1e,49 2b,1d 1r,39 48,1b 4w,4t -e,3n 1k,37 6j,3w 2q,52 1s,b 1t,-1x 4m,k 2y,-w 8t,3z 70,12 47,-p 3c,18 3y,-n 4y,1c 20,-1p 20,e -1s,-1p 1r,-2u -2y,-2v p,-1c 5h,-2f 82,-1b 1h,-2o 8z,-36 2z,1f b,3y 47,20 91,-2o z,-19 ao,-1y 5l,25 48,-1h 58,1g 46,88 -h,4w 11,1e -44,1 -5b,-26 -4b,26 -1n,5 -k,-1o -24,-b -20,1k -3z,-4 1y,z -2q,-5 r,i -1a,1e g,w -2m,u f,10 1y,-j -12,q e,2c -27,-8 7,1g 1k,15 6b,-1 2c,z -21,k 3,s 5u,-b 5x,2j 4i,4 3x,-27 5h,-y 58,3 37,1a z,1b -y,2d -db,6p 2u,n s,1q 1k,9 -20,1j 21,2 1y,1p -9d,-1t -25,-1g h,y -12,-p h,-1d 18,-12 33,7 -i,-w -2k,3 -4c,-1z -1a,g a,1j -2w,u 30,1y -4w,i -r,s 2u,6 -1h,2 -t,1l b,-1k -2z,-a -39,-2b -7,-2g -1r,d -11,-43 -30,-2v 44,-42 -42,-4 -3m,-2i 1n,1k -4p,10 -3q,-o 1m,-1o -1p,i m,-10 -3o,1h 1y,-3o -15,d f,-r -1e,-h 41,-21 0,-1a -1g,z -1b,-f 1a,-18 -24,a 17,-31 -18,y -t,-v -z,1j -j,-t -25,37 1z,18 3o,-f -5o,l -y,1c z,g -4s,3h i,47 -72,3f 1w,-h -2a,1i -2j,d -40,4y -1x,-1a -n,2l -3s,-w d,-3f 38,-1t 2q,-3p 4j,-y -r,-13 74,-3l -c,-14 -3x,1s -15,-1z 1t,-23 -33,-2y -15,9 1k,2j -1g,2x -cn,6o -2n,4c -3z,1b -7d,-3r -5q,1g -27,-14 -1,-3h -72,-34 -2w,-3m 1h,-24 -20,-18 -k,-1x -2k,-o -1j,-1t -62,-2 -3i,-1x -3f,3h -5y,-p x,3v -1m,o 1a,16 -1w,-z 29,6e -3,3g -1d,2i 44,1o fv,-16 1e,l 15,5h 1h,-1h -1t,1z 5,1o -2m,1k -2,13 11,-4 -75,1o -11,m 18,q -1c,o 45,u 55,-j -1c,2v 6c,-n -n,p 3e,13 10,2c 6t,1a -25,f 2b,-7 -p,1a 22,2t 24,x 4n,1 1,12 16,4 2e,-v d,1d 38,-x -35,22 v,p -v,27 -1g,r 3,2t 2w,9 -9,y -2c,-t z,10 5j,1r -x,-34 1t,-i -3q,-2n -d,-19 15,-1l 36,-9 -f,-11 1i,-6 4j,1a 4b,-25 -23,1d 1j,-l aa,2k 3p,-19 4r,3f -1h,-1s 1o,-5 -g,4r 1y,2l 2b,f 31,-23 21,s f,32 -24,1 -r,2b ie,1w -4h,29 -f9,-2e -b,13 -19,-i c,z -36,m h,2r -1e,2v 17,1n an,50 -2,1b -20,12 -67,0 -2r,-1i -r,-1f 12,-z -24,-1n -9b,-3s -g,-51 4s,-2m -2s,-14 1n,3 -r,-s -5s,-1b 20,-f -1m,-4y -1g,-1m -3z,-f -m,-1m -3l,1 -16,2g 15,x -4j,4v e,1y -1k,b -n,1m -16,-23 -1q,a -5u,-31 -57,1o 2,13 23,-1 -1b,a 1f,1a -3j,-x h,15 2k,i -1d,4 15,11 2e,s -55,-2f 6,19 1c,3 -1j,w 1f,p -1h,-5 -b,14 78,h -6y,-2 n,t -15,14 50,-1 -4f,t 87,1l -3s,-1 2c,12 2x,-p -1a,v 1f,1a 5t,-g 1v,1k -3t,-1f -19,t 58,3a 3h,n -1q,f 2j,1o -o,e 3g,k -2j,-7 9,15 65,1k -2q,7 1g,u 1r,-m -27,1a 3d,16 u,-z -a,18 3q,b -2v,a 4u,2m 1o,-g -p,i 30,w -5,-13 1w,1h -l,-1p 1r,i -c,13 3s,-8 -1q,14 3p,e 1v,-13 3m,2u 33,-f -21,-22 43,28 7,-1e 2p,13 -m,k 29,4 o,-h -1c,-j 11,-1 -8,-16 1s,1p 5u,-1a -5z,-p 2j,-15 6d,l 2v,-n -2b,-5 k,-j 2z,-5 -v,-10 7k,c e7,-44 13,-1e -h,-12 -71,-24 -it,31 7s,-3d -s,-1j 1q,-2o 6p,-1r 1q,s -44,1y u,12 80,-1n 1w,k -1q,2a 6n,2k 5a,-1f w,2l -1t,w 16,2r -2f,16 74,-j 28,-1r -4z,-18 4f,-1p 39,i m,1o 2f,w a5,19 w,d -12,d 42,13 1x,-1 -1x,-8 d,-1b -1v,-h 4g,-7 1k,11 a4,18 v,-r -r,-u 1r,-9 3c,1s -24,1o 22,q 94,-w bz,-3a 1s,1o -68,1o 13,3b -1t,y 4j,1o 34,3k 5v,-5 3n,-m -2m,-3f 2b,-1e -c,-5j 2t,-1d -1g,-1z -4q,-29 h,-s -71,b 8i,-1i 7i,48 -12,1t 21,18 3q,c 26,-1f -6,-1x 4u,-j -3p,g 15,1f -z,1s -ar,u -k,1o 24,26 -3h,2e 5a,1z -k,1u 29,-n -w,-37 19,-g 95,-w -8b,2o 60,0 -23,p 2w,o cv,-1w -27,-1a -g,-1u 2d,u -x,-1w 14,-d 1u,1a -1n,1j 12,1m -7i,29 -p,30 hj,w -32,-19 2h,-x -22,z 4j,z -4d,1f 3f,4 -40,t 3h,d 17,n -1a,g jm,22 -3a,0 11,j 90,-l 60,z 33,-l -n,-n s,y -2n,11 7l,-7 -1v,c 6,17 8v,22 58,-y -56,-t 8z,-h -2t,-16 d1,l 7o,-2e -12,-u -2w,r 3k,-12 -29,-17 -lm,-68 fn,2j -2y,5 1j,s 7p,-b 1a,-1k -x,-1m 1f,-d -19,h 1v,1i -12,f 1j,8 c7,1 1d,-b -1f,-n 3o,-r 7r,-a 30,v -l,19 35,b co,-1s -1e,-l 1t,-k -2b,-h 2e,-9 0,-z -4b,w 95,-4m 4j,3a 2w,-1e 6o,j 55,-1d t,1b 4w,-b -1r,1a 2b,o -2x,e 5e,q -r,u f4,-19 -5g,-p 72,a -20,-y -z,s 0,-t -1x,-1 c,-n 5r,1r 68,-h 1g,-q -2x,-l 9u,-2e h7,b 3d,-17 -8,-21 30,-h 17,-1z -1c,-10 1y,10 -2,1c 4m,y cy,1 4v,-2m 2l,4 1a,v -2c,1d x,1c f3,-l 85,-1f 2u,-12 -rrn,-3;3ws,3me -3p,-16 -1q,-1q -3j,-m -22,-3f 22,-2h j,x 8,-3d 7c,-6o -2a,-9 -1n,-33 c,-3x 7g,-2y 65,l -a,5x -1o,13 x,l -e,13 -1u,b e,2r 2l,-13 2b,16 -2n,2y -26,-f -c,-26 -12,1x d,2f -3m,15 -1b,2u -1m,m 3l,c -1h,13 15,18 4y,-3 -17,o 14,32 -p,s -68,-1;-176,53z 2m,f -1f,-s 1s,-1h 2d,-5 2,-1c -2v,-1q -a7,-2o -c3,11 -5,p 3g,u -1n,-7 1a,w -6r,n 4i,u 13,x -6u,3 3a,n -1i,a 12,x 2t,-r -19,1h 44,-15 -p,-v 1h,-19 2k,2b 20,-x 1t,15 1y,-19 -g,17 23,-k 3m,1k 1z,-t;-5m9,1g6 -1,-7 -q,8 -k,b 0,5 b,2 a,-4 q,-f;-4m3,3e2 -p,-3 -8,4 p,0 e,5 -6,-6;-7hi,25i -2,0 6,b 8,b 4,1 2,-4 -i,-j;-6ux,2aj -5,-5 4,7 3,2 -2,-4;-6u0,2by -f,3 f,-3;-6sn,2c1 -p,-1 l,3 4,-2;-4yw,1fa -4,1 2,4 a,1 -8,-6;-5yv,1xh -b,-2 -8,2 -2,2 3,3 8,2 c,0 5,-2 -7,-5;-695,1wo -4,-3 -5,2 5,2 g,3 -c,-4;-5wn,2o9 -b,3 -2,2 6,-1 7,-4;7tg,8b -5,-2 0,6 4,4 1,-8;cxo,-612 -49,5 49,-5;cw4,-5ys 6b,-k -7u,-i -v,i j,r 1v,-7;-90a,-5q0 -1s,8 3f,h -1n,-p;-chz,-6ew -4r,o 4r,-o;-cdr,-6an -9g,r 9g,-r;-bvl,-66b -4g,i 4g,-i;-bij,-5y8 -3h,j 3h,-j;-71,-5gl 15,-9 -1y,-k -23,10 2w,-7;-2eg,-65o 3o,-d -3o,d;-2ma,-64c -55,h 55,-h;-1l9,-5p9 c,-1o -1w,10 -24,7 3g,17 8,-q;-56u,-64p -3l,1 1g,l 25,-m;-4a9,-4vh 11,-i -3e,-9 2d,r;-4h2,-4rz y,-b -2f,-l -19,7 2q,p;-4of,-4ts 26,-6 -2d,0 -19,3 1g,3;4ek,677 -9,-s -3j,4 3s,o;-5dm,-48k 3g,-4 15,-1w -2g,t -2h,b c,w;45c,z4 17,2 w,-b -a,-7 -e,-3 -e,-9 -15,-4 -c,2 -t,j c,d a,6 b,-1 c,-7;445,1ve -7,-1 -7,4 e,5 8,7 3,-4 -6,-9 -5,-2;4j4,1k6 -8,-1 0,d f,g 9,i 7,-g -c,-a -6,-f -5,-5;426,1vh -2,-1 -2,7 5,3 3,-5 -4,-4;4c3,22s -a,-c -e,-a -a,3 -17,-f -b,1 -2,7 6,-1 15,g 2,5 -2,9 f,-4 g,7 e,2 7,-5 -9,-3;45t,1v6 0,-4 -d,0 -g,3 j,9 a,-8;cc4,-np -3w,2n 3w,-2n;-5mk,-44k 20,-x -1v,-w -h,u -29,s 2l,7;-5oc,3ib -14,-3 b,8 g,4 h,e 5,0 -9,-n;-5op,3in -h,-2 e,a f,2 -c,-a;-4pc,3id -4,-1 -8,8 h,1 -5,-8;-4s0,3nc f,-2 -6,-4 -i,1 8,j 12,l f,1 -8,-8 -a,0 -a,-6 -l,-g -3,-6;-4z7,3p1 -2,-8 -9,-6 -6,0 2,4 0,7 f,3;-4z3,3p8 -c,-5 7,9 4,1 1,-5;-5hb,3m7 -9,-1 2,4 m,a 5,0 -8,-8 -c,-5;-543,3f1 -6,-3 8,c 4,1 -6,-a;-5am,3es -8,-2 1,7 7,-5;-55g,3g4 -e,-5 a,i 5,-2 -1,-b;-59f,3f5 -c,-1 -1,-7 -9,4 0,7 b,a 6,-2 5,-b;8s9,-jq -31,-4 v,q 2j,1 -d,-n;cej,-n3 1q,-3m -1o,1t -2,1t;am8,-2ra 1b,-g -2k,-e -1f,t 2o,1;9ip,q9 1v,52 -3,-2f -1s,-2n;7uj,5s 6,-e -5,-f -c,-7 -d,4 -7,e 1,c 4,5 9,-1 a,7 7,-5;7wp,42 -x,1 -8,3 -6,6 2,7 19,-h;7is,43 m,-t 9,-3 e,-i -5,-y -6,-7 -d,4 -9,n -e,b -6,1 -a,o -m,o h,-1 b,c c,-7;7wd,-f8 -o,c -2,4 4,3 5,0 h,-j;7qy,-8u 4,-f -b,a -2,c -c,c -3,h 2,3 4,1 l,-m 1,-c -4,-6;7qd,-7m -8,-8 -c,0 -1,h -3,4 4,a j,-h 1,-6;7pc,-6i 1,-3 -o,b -7,a 2,b 6,3 7,-4 f,-s;7ng,-4y -9,0 -k,c -r,1a 8,n j,5 6,-3 3,-b a,-i 7,-k e,-j 0,-b -b,-4;7li,-1h -6,-5 -9,5 c,u -b,n a,-2 d,-o -9,-r;7ie,5s -1,-3 -b,b -b,6 5,1 d,-3 5,-c;7fy,6k -c,1 -5,6 -r,h -8,0 -d,5 -9,i 5,2 4,7 9,-3 a,-b a,-4 8,-8 o,-f 4,-f;7cw,g5 -2,-3 -6,2 -6,9 2,2 c,-3 0,-7;4gl,6aj 23,-d -1t,-m -3w,-3 -2w,e 6i,o;480,69c 89,-x -5z,-9 -43,b 1t,v;4wt,6ap -4a,7 4a,-7;4hy,6b0 -g,b 3j,0 -33,-b;v9,62d 2f,-12 -2k,l -1s,1a 1x,-t;5zn,5kt -24,3 1z,v 26,-f -21,-j;5vt,659 3m,-c -2i,-4 -14,g;66b,68l -2x,0 2b,c 1q,-4 -14,-8;72d,69e -4n,3 4n,-3;8b6,611 -3k,1 3k,-1;d20,5da -3u,o 12,j 3a,-d -i,-u;bgs,3hw -4q,-2k 1u,1u 2w,q;7ql,eq -3,-3 -7,1 2,h 3,2 a,-6 -5,-b;7pd,hz 7,-b -4,-5 -6,0 -8,-5 -4,8 -4,3 -1,5 a,-1 a,6;7ou,i4 -5,8 4,b 5,-e -4,-5;7q0,qy -2,-2 -3,3 -5,8 6,0 4,-9;7pz,qn -2,-d -9,-4 -3,6 2,a c,1;7lv,m1 -6,i 7,-5 -1,-d;7ld,ly -1,-7 -4,0 -6,-5 -4,f 4,l 2,3 3,-6 8,-2 -3,-c 1,-7;7l3,p5 -6,-1 2,9 3,1 1,-9;78t,iz -6,-8 -c,p -5,2 0,c 3,4 d,6 4,-3 7,-o -4,-e;78d,kg -9,-a -4,6 1,4 8,5 4,-5;76q,mx 3,-4 -5,1 -6,5 4,8 4,-a;77k,lw -7,0 -6,8 2,5 5,1 5,-7 1,-7;77u,me -6,-4 -2,9 0,6 3,5 4,-1 -2,-5 3,-a;75r,pe -5,-1 -2,3 2,7 5,1 2,-7 -2,-3;74y,tc -3,-4 -a,3 0,o e,b 6,-k -7,-e;75h,vm -4,-2 -6,3 4,4 1,8 5,-5 0,-8;76e,xg 4,-e -b,a 7,4;75k,zq -4,-6 2,g 3,-1 -1,-9;75k,w2 -2,-3 -3,3 -e,x 8,8 7,o b,4 -1,7 -6,6 0,i 4,d -2,b 7,a 5,1c 7,d d,5 2,-e -6,-6 5,-9 -3,-a -3,-6 -6,-3 -6,-c 8,-9 2,-v -6,-9 -7,-1 1,-q -c,-j 5,-c -8,-x;7lq,ug -6,2 5,b 1,-d;7kt,uf 8,-h -4,-4 -3,a -6,6 -8,-1 9,9 4,-3;7kq,rl -6,-5 2,9 8,8 7,0 -1,-4 -a,-8;7ku,vw 0,-2 -3,1 1,a 8,j 2,2 1,-6 -3,-d -6,-b;7lo,x2 -5,0 -1,g 1,2 5,-7 9,-5 -9,-6;7kf,wh 1,-5 -6,6 -1,g 7,-d -1,-4;7lr,wm -2,-k -a,3 -3,b -2,b e,2 3,-7;7km,xr -7,1 -3,7 3,6 5,-1 2,-d;7kf,yf -7,-b -6,7 5,4 8,0;7ld,z0 6,-3 -1,-a -8,-c -6,-1 1,h -3,a 1,7 9,-3 1,-5;7l4,10e -1,-h -5,8 -1,i 7,-9;7j1,195 -3,-1 -6,7 -1,f 7,4 4,-1 2,-6 -3,-i;7n8,l3 2,-c -6,8 1,9 3,-5;7bd,17y -3,-3 -5,3 a,b 1,-4 -3,-7;7ag,18b -7,-a -2,e b,9 5,7 5,6 2,-7 -5,-c -9,-7;789,1fw -c,8 -8,b d,2 c,-2 1,-6 -6,-d;77p,1j9 2,-e -7,6 -2,7 -1,7 8,-6;76d,1jc 1,-9 -4,4 -7,d 1,9 9,-h;78b,1ic n,-d -4,-a -8,-3 -6,3 -3,9 -9,7 7,7;737,1on -3,-8 -2,6 3,c 3,-5 -1,-5;73f,1nr -6,-1 -3,3 0,i 5,1 4,-4 0,-h;717,1pl -b,-6 4,15 8,-f 2,-9 -3,-b;72c,1q6 -5,-3 -4,3 -6,9 5,f a,-o;6zs,1rs 2,-4 -a,5 -2,4 4,3 6,-8;706,1pd -i,-4 -9,2 h,q -3,l -9,8 -6,m a,2 7,-5 7,-h d,-f -4,-x -5,-7;665,qr -6,-1 -5,7 0,4 3,1 2,-6 6,-5;65w,p5 2,-7 -d,9 -2,3 d,-5;-c06,1gt -1b,22 m,1h 2v,-24 -26,-1f;-cuu,45q v,-k -43,-14 38,1o;4aa,-d1 0,-a -c,e -4,4 8,5 8,-d;-5i9,379 -2,-2 -1,5 2,5 3,-3 -2,-5;-5px,328 -c,-f 0,3 f,j -3,-7;-5q3,34k -4,0 4,9 c,4 -1,-6 -b,-7;-4zt,2hp -c,-3 -1,1 9,4 8,8 2,-1 -6,-9;-5fv,36y -s,-5 -4,3 7,1 9,8 5,1 9,-5 2,-3;-5hw,379 -b,-2 4,9 8,9 -1,-g;-5ee,36n -7,-2 -i,4 h,4 2,7 6,-d;-5ui,2pr -k,-7 k,7;-5u3,2rm -2,-2 -7,b 7,-4 2,-5;-5t9,2x9 -5,-2 g,k c,n -3,-c -k,-t;-5tu,2pw -f,-2 f,6 6,t -3,h 1,3 2,-5 3,-g -6,-s -3,-4;-5wi,2o8 6,c i,g 5,2 -t,-u;-7gs,267 -4,0 4,5 o,d 7,1 5,4 -1,-4 -z,-j;-7if,23u -4,-6 1,9 8,j h,q 7,4 -j,-s -a,-o;-7c0,28z -5,-1 q,k 6,0 -r,-j;-7hx,20o -1,-5 -9,m -d,1d -1,s 2,a 4,-14 i,-1s;-6jv,2ac -a,-3 -b,2 c,0 q,a -h,-9;-6a6,2e1 -4,-o -3,h 7,7;-6vv,2bk 1,-4 -c,2 5,3 a,8 -4,-9;-72z,29y -4,-1 -h,8 -1,4 e,3 b,-7 -3,-7;-6ur,2at -2,-3 2,f -4,d 6,-d -2,-c;-5zq,1vd 1,-2 -b,-7 8,-4 7,a 5,-8 4,-r -6,-d -j,1 -1,b -3,2 -4,g -f,i 5,3 7,-1 i,5 4,-4;-5zr,1oz -4,-3 -j,c -2,5 t,-4 -4,-a;-60r,1px -2,-2 -d,5 -9,a c,1 c,-e;-62f,1qn s,-1 7,-8 -b,-1 -o,4 -6,4 6,2;-5yj,1zy -2,-1 -8,b -7,3 f,d 5,x -4,7 -9,6 -i,n -17,5 8,4 x,-4 g,-f a,-6 1,-5 j,-b 3,-k -d,-9 -2,-s -4,-6;-5pq,1r4 2,-1 -6,-4 -h,4 -3,5 -1,8 p,-c;-5qr,1uv -8,-b -4,1 2,e 8,2 2,-6;-5mv,1mv -e,-l -n,-4 -q,0 -2,g 9,3 7,6 a,1 j,-5 9,5 8,b 5,-1 -2,-b;-5q5,1pp -7,-3 2,6 w,o 3,9 -7,6 3,9 a,1 -3,-5 5,-e -f,-i -b,-5 -c,-a;-5wx,1yt h,-c e,-4 l,-j 2,-5 -6,-x 0,-b -f,h b,0 1,c 5,9 -1,9 -l,j -d,3 -c,9 -g,0 7,e 6,-8;-5u6,1t5 -c,2 -i,c -8,1 3,7 z,-m;-5rw,1rm -1,-3 -c,k -p,a 8,3 1,7 -g,u -2,a 9,-c b,-m 5,-i c,-6 9,-9 1,-a;-5t7,1v8 1,-5 -k,-1 9,8 0,5 -8,6 -a,g -f,h 3,4 6,-2 d,-p l,-n;-60c,1ph -d,4 -3,3 5,a 2,-6 8,-3 5,-6 -4,-2;-6bw,21h -3,-2 -7,2 -6,a 8,-9 8,-1;-5zy,1wn 0,-p -u,-h -4,8 -6,4 0,8 -5,-2 -i,7 -7,9 a,1 2,-5 8,6 -6,a c,h 2,a -5,h 5,1 d,-6 6,-6 0,-8 d,-l a,-8;-6al,1wc -6,-1 5,4 2,6 3,-8 -4,-1;-66r,23s 2,-7 -9,h -i,1b p,-1l;-6dc,1nx -t,-d -b,0 -b,3 -b,c 0,3 d,-7 4,2 4,2 -b,k 9,f r,-5 9,-c 7,-k;-6c0,21r -1,-6 -8,l 5,-3 4,-c;-64f,1qy 0,-2 -h,7 -b,9 5,1 n,-f;-621,229 c,-3 17,4 2,-8 -v,-2 -1g,-e -o,j j,-b 9,2 8,6 3,e b,-7;-67a,1xu -k,-j c,k 5,3 6,5 0,7 9,5 -c,-l;-72o,1fw -c,-3 -2,3 r,9 1,-1 -e,-8;-6a1,1hr 3,-2 6,3 f,-1 2,-5 -c,0 -8,-3 -a,1 -1,9 3,1 2,-3;-6pi,1ke -5,-3 -3,b 4,b 5,6 a,1 7,2 0,-3 -i,-p;-5mw,1qb l,-4 8,-6 -3,-4 -b,7 -r,2 3,8 9,-3;-5j2,1og -h,3 -2,5 i,-1 3,-4 -2,-3;-5mk,1nr -d,-5 -1,5 6,5 8,-5;-5jo,1oo -2,-1 -c,9 1,3 8,0 5,-b;-5kx,1op b,-5 7,0 -4,-3 -e,-1 0,9;-6oj,5h9 4x,2 c,1o -3d,10 4j,5 -3t,1w 3v,8 -3c,v 7s,1q 2y,-3 2s,-1m w,-11 -2n,-18 1q,e -v,-1i 31,1i 3h,-1l -c,1b 3a,-h -2i,13 39,h 5r,-v -22,-1z 4l,w -2m,-x 1f,-3 -u,-1a 35,1j -x,-11 2u,-c s,14 3i,-g 16,-s -3x,-15 5g,m -3e,-1q 1p,7 -f,-11 2f,1p 3v,2 29,-s -4q,-18 3k,g -n,-m r,-4 1w,12 2h,-1g -5s,-t 74,-m -6j,-j 3d,-3 -5,-t -40,8 76,-14 -i,-13 1z,l -n,-19 1e,o 1i,-13 1c,z -a,-o 39,-m -2d,-m 4m,-c -1u,-15 4e,n 2a,-14 -3h,-o 1k,-12 -1o,0 -7,-13 -28,l -f,-2k -4z,2b 2n,1k -3t,-w g,k -3p,17 -o,-w -1t,g 1h,-1i -3w,r 1k,-x 2z,-17 16,-1q 3z,-j -q,-c 19,-7 -1f,-d 2j,-s i,-1l -1,-k -g,-2 -10,k 3,-b -7,-7 2,-3 12,-v -k,-4 -q,7 -3,-2 b,-n 0,-5 -6,-2 -1a,o -h,6 -9,-2 -13,k -3,0 5,-a -3,-2 -j,4 -o,n 3,-i -7,-1 -7,9 -k,a -5,6 -g,-1 -w,h -o,1 2,-7 -4,0 -8,3 -2u,u v,-t 15,-t m,-6 o,-2 2,-2 -8,-6 11,-a 13,-l x,-a 11,-u u,-9 -5,-7 -a,-4 7,-d 0,-6 -6,-2 -l,-2 -1b,e -12,6 -q,8 -32,b -1i,e -t,h -h,h -6,3 -k,2 -17,-3 -2g,o g,c -u,-8 -p,9 -1d,t 12,2 -54,2o i,i -28,-f -1p,14 -2,-x -60,-q -3q,17 2f,26 58,-1p -z,1a 69,i -2f,1x 64,31 -4g,3z -1o,-b -17,1d -4u,-11 2c,1o -98,3m -x,-k 1m,-13 -7m,a 1s,-12 -m1,27 -1p,1i 6g,-5 -7i,1c -2,2k 1r,1y 47,1p 79,9 -4c,-2x 19,-2e 3c,-1j -4d,-y;-5d1,6em 8j,-9 -5p,-s df,g 13,-10 5i,-h -km,-2r aq,f -d4,-2y -38,g 19,-v -50,-b 45,-3 -2a,-x -fb,-p 6l,-1a -b9,3 bj,-10 -5j,-l 3f,-i -7u,-12 -1c,-1m -8t,g 12,-g -1k,-g 9v,-n v,-n -u,-i -70,-14 -4t,1j u,-p -5j,k -6,-v -2e,-6 -92,b -9,10 -5,-z -2v,7 7,y 2m,o 4v,c -3d,1n 94,-16 5z,1r -3q,-1b -3s,o 2z,16 -1x,6 d,t -29,-16 -5g,7 22,1n e2,l -7e,2 2b,5 -7w,27 -8,16 7q,-3 90,-1q -6z,1z h1,1j -56,8 54,1c -bh,-25 -bi,-e -3l,l 8r,16 -ca,-1d -42,s br,z -d0,-q -x,e 22,8 -1b,8 5s,k -b9,f ic,u -4d,o 4s,n f3,-1o -8a,1i 40,13 6a,-a -3x,n bj,-11 -34,1b cf,-t -26,j 1r,h 98,-6;-79z,5jd 3k,-17 5,-1d 3x,-1v -23,6 y,-k -2j,-11 6v,-l -2a,-h 24,-15 n,-1p 2p,2r 3g,-19 n,-1a -1i,-6 4,-y 2n,-25 28,u 2f,3b 2a,a -1s,30 81,-g 13,-18 2j,-b -1s,-q 1w,-m -3j,-l 3i,-2n -a,-v -3h,-1o -2g,-m -3p,1u -q,-e 3n,-1t -83,s 23,-14 -45,-26 -b0,1q c9,-2d -33,-2l -5d,-4 -k,-1e -9m,1f 4a,-1a -v,-d 3t,-8 z,-d 4,-5 2,-j -4,-9 -5,-5 -y,-5 -n,-a -a,-2 -1m,6 -x,-4 -3,-2 1,-3 7,-6 z,-7 2,-5 -7,-5 -q,5 -s,-4 -4,-8 -i,-9 0,-3 e,-7 a,-b -x,e -z,5 m,-7 9,-7 -h,-7 5,-6 -5,-3 -s,-3 -2,-2 9,-5 -5,-3 -p,1 9,-9 i,-8 -14,-h -k,-c -3,-4 5,-a -5,-3 -f,-1 4,-9 -2,-7 -18,-1i -6,-6 -b,0 -8,-4 b,-8 -e,-1b 0,-1w -3,-c -5,-6 -9,-2 i,-5 b,-f 9,0 g,-c d,-3 -4,-16 6,8 6,p 9,b y,3 1e,-1 a,-3 8,-o h,-r n,-18 l,-v 6,-f -5,-b -d,-h -j,-c y,c g,1 -6,-8 y,9 2j,i l,2 v,-4 28,-o 2o,-h 12,-k 11,-e k,-d w,-s 8,-4 1k,-b 3g,-v r,-h j,-8 1,-5 -g,-m g,e f,7 1i,-3 1p,5 1y,-a m,2 c,-7 t,-1 j,-8 8,-7 9,-j -k,-19 0,-c 2,-6 g,-e a,-m -5,-l 4,-o -1,-b -a,-a -3,-d 3,-7 o,-f 16,-12 3,-6 -4,-5 -m,-a s,2 8,-4 7,-6 17,-h r,-h b,-d 9,-e 6,-e -n,-d -i,-e 6,1 v,i b,2 r,-5 q,-b 1d,-15 -a,g -q,k -3,7 a,m e,g g,6 4,-1 4,-7 m,-9 e,-q 4,i d,c -p,n 0,5 9,6 6,c d,7 l,m 4,1 -8,5 -3,i -j,h -2,a 5,a -i,i -9,11 -b,p -1,6 7,a a,2 -9,4 -5,5 8,7 -1,2 -n,8 6,2 4,5 -g,5 -6,4 -c,d -c,l -b,7 3f,y 1y,s 1q,11 14,y b,b a,p 3,1h -5,t -8,k -o,12 -r,q -13,m -1a,g -y,i -b,2 -5,8 3,f 5,7 10,u n,a 8,8 -a,a b,8 0,a 2,2 e,0 j,-b 5,1 -e,a 2,4 e,8 -4,d 8,9 -q,4 -4,3 e,6 -n,s 8,8 a,3 -1,2 -l,2 -7,6 d,f 7,2 -s,-2 -d,3 -i,0 z,q a,d -1,n n,c -12,h -d,a -c,s 1,h 6,8 h,7 u,a n,4 1d,-5 2y,-k f,-7 -e,-6 2,-1 19,d w,-5 13,-f 2,2 -8,5 5,3 2l,q 15,-f 16,-j j,0 6,-a -e,-j q,8 s,-9 j,-f -4,-4 -h,-4 4,-1 j,2 f,8 n,-7 3,-3 -1,-2 -d,-4 -a,-9 k,-3 -8,-4 -1,-3 w,-i p,-1 19,-9 i,-2 q,3 c,-5 2,-a 5,-4 a,-2 s,6 9,d c,-1 9,-c 1,-7 -o,-g -b,-k 1,-g b,-b 1,-7 -5,-7 -d,-5 -g,-1 -1y,1 4,-5 29,-4 8,-2 a,-a 5,-e -b,-j -2,-a 3,-5 s,0 5,-4 -a,-c -1,-3 5,-6 -c,-m -c,-5 -d,e -9,-a -t,-7 0,-3 11,-7 1g,j 1l,2 n,-8 9,-8 5,-e 8,-4 2,-8 0,-8 -d,-o -b,-8 -1c,-b -9,-7 q,8 s,3 9,4 c,d b,m 7,7 9,1 d,-f 0,-3 -h,-g 5,1 f,c b,d 6,-g 1,-p b,m 1j,m u,6 b,6 d,i c,6 c,-2 f,-b 5,-5 4,-i 8,e -a,g -2,9 j,3 1,1 -8,6 8,6 e,-1 -2,5 i,-1 1,3 d,0 2,2 -q,7 -6,8 9,0 a,e a,-4 -8,e 1,2 d,1 r,-a 4,1 -d,7 -o,8 -8,b 6,d e,4 o,-7 2,2 -d,6 -1,8 o,y b,8 b,1 l,-7 6,-4 2,-6 -b,-8 -o,-8 4,-1 h,4 s,2 a,-9 1,-c -6,-b h,8 8,-7 5,-b i,-d -m,-a 2,-3 h,-3 2,-3 -2,-4 e,6 a,-1 c,-e -9,-7 -e,-4 -w,-3 3,-2 f,0 13,5 f,-1 3,-1 -9,-3 a,-a -7,-6 n,1 c,-c 6,-9 -n,-c -t,-a -f,-c 7,0 q,e 6,-1 3,-2 -1,-3 t,7 n,2 1,-3 -7,-f -e,-c -p,-7 -k,-c 4,-1 14,d x,2 j,-i i,-1 g,-5 6,-5 -9,-9 6,-a -4,-6 -11,-d -f,1 9,-4 v,0 h,-3 7,-5 -d,-c c,-5 n,-2 u,-h -6,-g 2,-h -g,-2 -1h,4 -v,7 -1,2 8,4 -k,-3 b,-7 r,-6 d,-8 e,-1 b,-5 -g,-2 -b,-6 7,-3 16,-3 9,-3 -s,-7 0,-6 z,-1 6,-h -f,-3 0,-2 q,-4 a,-9 9,-1 h,a 9,-2 0,-5 f,-8 3,-8 8,7 e,-1 -7,-e m,-h -h,-b -9,-h -h,-e 15,i s,2 h,5 7,-4 0,-7 p,-2 -u,-o -a,-d 9,8 w,h h,e q,-5 b,-k b,-b 12,-7 i,4 2,6 o,1 3,-b a,-5 k,-7 f,-1 8,-5 -g,-f -e,-5 -19,-4 -7,-6 -l,-6 -k,-i -t,-2 -c,-7 -1a,-d -w,0 -o,-a -8,-d -q,5 3,-4 r,-c -j,-a -2,-3 6,-2 -a,-5 2,-2 i,4 w,j l,4 u,a 14,o r,a 1k,b f,0 -c,4 -q,-2 -3,6 g,6 25,-7 m,-o 7,-d -b,-7 -s,-b a,-3 9,-b w,k h,7 12,2 b,-e o,-3 f,-c a,-d 0,-5 6,-8 -1,-8 -8,-d 6,-c -4,-e 7,-a -1d,-7 -3,-3 r,0 v,-7 3,-4 -1,-4 -6,-3 -n,3 1,-2 v,-d 2,-5 -2,-5 -x,-l -2o,-1b -b,-2 -l,4 -g,-1 -v,-4 -p,-b -1d,-3 -8,-3 -5,-9 -1g,-13 -m,-a -n,-j -l,-7 -6,-a -k,-7 -1h,-3 -k,3 -f,-4 -x,-1 -17,-a -k,d -27,7 -17,-1 -a,-5 -z,2 -r,6 -v,-5 -y,4 -10,-3 -14,4 -1d,-6 -j,3 -i,-9 -s,2 -8,-1 -p,-e -k,-8 -u,-13 -2,-f -b,-a -1x,-9 -m,-6 6,-5 -w,-9 -9,-5 -4,-7 -q,-b -u,-q -e,-i -i,-e -c,-5 -i,1 -1h,g -1s,9 i,-9 y,-2 1s,-i 9,-7 -e,-r -8,-9 -v,-o -f,-8 -q,-s -15,-m -f,-c -1d,-d -c,2 -f,-8 -h,-5 -6,-7 -16,-k -u,-8 -4,-9 -c,-5 -e,-h -j,-g -o,-3 -j,-f -e,-6 -r,3 v,-a 2,-8 -c,-3 -q,-b -z,-l e,4 u,f m,5 t,g k,2 4,4 6,h l,n 9,f h,9 q,8 n,h q,9 5,7 8,4 l,8 n,2 15,b b,6 g,3 1b,i d,9 h,h f,9 5,9 18,z b,f g,8 1d,w r,9 v,h 1w,n 2o,r 16,8 1u,6 1x,-8 q,-8 v,-j 4,-5 1,-6 -u,3 r,-f -2,-e -9,-d -s,-6 -j,-g -18,-i -m,1 -19,g -f,-9 -11,2 -p,-a 7,-1 k,6 7,-1 f,-7 10,-8 9,-5 9,-g 6,-3 d,2 p,c n,4 -5,-6 i,1 h,-7 -f,-g -6,-k -15,-r d,-5 f,4 l,-3 -8,-h 9,-j 9,-3 4,-g 5,-9 -1,-6 9,-5 2,-7 x,-2 t,-5 9,-6 -n,-9 j,-6 h,-a j,1 f,-6 7,-6 i,3 15,-4 -5,-9 h,1 a,-4 1h,p 3,-2 4,-e b,-5 b,-2 h,5 e,-c 7,-9 0,-4 -i,-7 z,-2 8,-6 -7,-6 -7,3 -c,-2 -3e,-14 -1g,-d -d,0 -e,-7 -g,0 -e,4 5,-e -6,-6 -l,3 -i,e -a,-g -7,a -c,-4 -5,-b 6,-b -5,-4 -5,1 -9,-b -b,-5 -s,-r -n,-e -e,0 -a,-6 -2,-c -8,1 -5,-4 -9,3 -9,-2 -8,3 -f,n -9,3 -6,-8 -9,7 -6,x 9,n n,k -7,1 -l,-e 6,6 h,c u,6 c,8 -n,-6 7,6 24,10 19,e 4,5 -4,3 c,-3 -3,-7 0,-a d,-3 9,-9 -4,d 9,7 y,9 t,1 9,4 -o,3 -u,-1 -i,3 -p,-2 -q,2 -f,-9 -c,4 -4,1 8,b r,f o,l -g,-3 -f,e 4,-e -j,-h -c,-1 -1s,-t -z,-c -6,0 -g,a 8,a -f,-9 7,-7 -x,-g -7,4 -k,-6 -g,-1 -5,8 -g,-1 -4,3 4,-i -3,-5 0,-6 a,-1 2,-4 -k,-g -i,3 -j,-5 -4,-7 -o,0 -7,-d -5,1 -2,-4 -8,-3 -6,a -3,1 -9,2 -d,-7 -8,6 -7,-d -1,-c -8,5 -k,3 a,a -8,1 3,c -9,-8 -b,-6 0,-8 -a,-i -1,-7 -g,-b -c,1 -h,-a -4,8 -3,-9 -3,-1 -3,b -5,-4 -3,-a -7,6 -1,-e -6,5 -b,-3 2,7 -a,-3 -c,-6 -9,-a 7,-4 -w,-s -c,-l -9,-7 -a,-o 9,-g c,0 1,-5 -m,-7 -l,-m u,-a c,-j -4,-5 b,-5 3,-e 9,-4 d,-3 u,a 0,4 -b,g -6,3 -3,-3 -3,4 -1,2 4,1 9,-2 d,-c 4,-f -1,-d -19,-5 -q,-a -1,i -3,1 -r,-h -b,-1 -9,-5 -3,f 5,b -c,-7 -6,8 -6,3 2,-9 -6,-7 -1,-i -8,-7 -p,-5 -g,1 -y,-5 -a,2 -b,-3 -18,0 -a,-6 -1k,-k -15,-r c,v -1,b -9,8 5,-b -1,-n -a,-f -g,-b -7,-c 2,-7 j,-3 5,2 3,-5 1,-7 -c,-1i 1,k -3,-1 -8,-p -8,-c -7,-7 -8,1 2,-6 -4,-a -5,-5 -a,-2 -m,-w -c,-6 -3,1 5,k -f,6 -8,0 -m,d -h,f 0,b a,j 7,4 k,4 8,b -a,-9 -f,-3 -f,-8 -c,-e 2,-g g,-k 2,-j 8,-c d,-f 9,-4 1,-6 -5,-9 -6,-4 c,-1 3,-f -3,-6 0,4 -5,0 -4,-f -6,-2 -d,-i -p,-17 1,-7 -b,-4 -b,-9 -c,-s -7,b 3,e 8,m h,k 6,d -j,2 5,c -d,8 6,9 1,a -b,-7 -1,4 -7,-5 -g,8 -5,8 -3,5 3,b q,0 -2,2 -4,0 -f,e -7,1 -6,-6 4,b d,3 -2,6 -5,3 -9,-3 2,a c,-2 5,9 1,4 -9,-6 -2,d 9,d 8,5 j,1 -c,3 d,a -a,0 1,7 -a,-2 -4,-d -b,-5 -4,6 -3,-c -5,8 -3,-8 -5,-2 -1,-7 -f,4 8,-b 6,-3 1,-6 -5,-4 -9,4 6,-d -4,-k 4,-l b,-g -5,-1 -d,8 -b,h 1,-7 3,-9 n,-i 8,-d -1,-5 -c,8 -v,9 -a,d -2,-a -a,a -1,5 -7,0 -8,-4 -8,1 1,d h,h 3,7 -1,b -2,-b -l,-i -5,-k 8,-6 c,3 6,-1 e,-g 10,-b 8,-8 l,-c -4,-h -4,-4 -f,0 -y,s -b,e -h,6 j,-d 11,-10 p,-a -7,-4 a,-4 1,-d -e,3 1,-9 -6,-3 -9,4 -m,k 2,-6 d,-d s,-h 5,-a -c,-6 -k,f -3,8 -7,0 -v,a -o,1 5,-3 k,-3 8,-4 p,-6 4,-c c,-9 2,-6 9,-1 g,6 o,-4 o,-1w n,-15 -s,19 -8,u -6,9 -4,-j c,-k 5,-g -6,7 -r,a 0,-d -c,4 4,-7 -f,1 -a,-a -8,-1 -c,5 -5,g 0,-r 11,-1 f,4 e,-2 -1,-s 8,3 2,i d,6 4,-1 5,-b 2,-7 -4,-c -w,-r -7,-3 -w,5 -4,b -5,2 -3,0 -3,-8 -a,-2 -u,a 7,-7 11,-d 9,-6 -a,-c -2,-8 -f,-8 -8,2 -l,e a,-d 7,-5 g,-3 s,5 a,-5 -8,-a -8,-6 -j,-3 -2,-4 -14,0 -g,-b -7,2 -5,b 0,-e 3,-6 -11,-p -b,-d -7,-l 1,d -3,a -2,-i -4,-8 -14,1 -h,-5 -q,-f -u,-v -6,-h -4,7 1,9 -5,-8 5,-e -4,-4 -f,-a -h,-4 -3,-9 -i,-c -d,2 4,-8 -5,-6 -8,-5 -l,-4 -d,-8 -l,3 -7,-2 b,-3 6,-6 -1,-7 -a,-6 -3,0 -4,b -6,-6 -9,b 0,-9 b,-e -7,-8 -9,-3 -7,-h -j,-6 4,-9 -d,-9 3,-9 -7,-3 -2,-4 8,-1 -b,-g -9,-2 9,-9 -8,-9 -7,3 -8,-14 6,-g l,-2d z,-22 12,-1k -5,-6 -2,-g 2,-9 b,-s -4,3 -b,p 0,y -2,0 -6,-i -4,c 4,c -8,5 0,a -7,3 9,-12 1g,-39 b,-d 7,-r 1,-o -9,-22 -3,5 -e,-q -7,-t -b,-a -8,0 -i,-7 -c,2 -f,-5 -a,1 -6,9 3,8 4,1 d,-a 3,4 -4,5 -d,6 -c,l -b,f -3,a -k,6 -f,9 -9,h -6,s -9,6 d,k -9,-6 -5,-8 -7,0 -4,f 1,j 6,7 -h,-2 0,-a -b,3 -f,j -i,y -a,a 8,2 l,p 2,9 -4,4 -7,-2 -6,8 -6,2 -4,-2 8,-9 -1,-9 -5,-6 -6,1 -2,-2 -a,e i,1s 1,14 -c,g -1g,14 -15,1c -y,h -r,-4 -7,-8 2,-5 -2,-2 -h,-1 -p,-d -9,1 -e,-6 -t,-4 -6,1 -3,8 0,7 7,-a 2,2 1,4 -5,8 -w,o 5,0 2,3 -5,4 6,a -e,-5 -1,-7 -4,0 -13,g -r,7 l,3 b,-3 -4,6 -9,3 -j,1 -n,-a -1g,-6 8,6 d,3 3,7 -4,7 -7,-7 -5,4 -5,0 -1,-9 -a,-b -k,-5 -2,2 6,5 -1,3 -7,-2 -a,-b -12,-3 l,6 -7,c -7,4 1,b -9,d -c,-w -1k,-2 -l,7 -x,-9 -9,2 -c,-d -f,-5 -11,a -9,8 -i,3 -a,-a -8,-e d,-8 a,-3 i,3 b,7 8,-1 7,5 7,-3 1,-2 -g,-b 8,-8 b,-3 4,2 3,8 6,6 a,-1 5,-n -i,-5 -6,-5 3,-2 -c,-3 -4,-5 4,-8 h,-c x,-8 6,-9 a,-5 0,-6 -9,-4 -5,-8 -8,6 -e,-a 3,9 -9,c -8,6 -a,5 -h,3 -3,9 -6,4 -s,8 2,-6 9,-5 0,-9 -5,-g -b,-8 -9,g -8,4 -l,-3 -9,-c -7,-2 -1i,g 1,3 4,1 9,-1 -9,e -1,a -8,-5 -i,5 -g,j -f,0 -7,9 -d,-4 -b,-a 7,-8 -2,-3 -i,-3 -15,4 -1e,i -1h,-1 -d,-5 -5,9 7,4 4,a -7,3 -a,-h 5,-c -l,-2 -1b,-j -j,-a 1,4 m,d -7,2 -i,-2 5,b -1,9 -9,0 -6,-7 -d,2 3,-h a,-g -p,-k -1,-9 -c,-c -1m,-w -12,-f m,e -10,3 0,-3 -8,-4 -d,d -6,-1 b,-m b,-3 -e,-9 -c,-3 -9,8 -4,-k -3,-2 -5,-4 -4,6 -9,-6 -e,-2 2,-8 b,3 -4,-a -a,-b -8,-3 -d,2 -5,-3 e,-h -9,-p -6,-9 -8,-2 -p,f 8,-h l,-5 0,-c -8,-f 9,-s 3,-k n,-16 6,-1 1,-3 -2,-s -z,-22 -g,-1q -7,-1r -2,-19 1,-11 -b,-w a,-1f i,-u r,-p -a,-t -2,j 5,b -8,4 -d,f -g,r b,-17 4,-6 8,-6 2,-8 u,-1o 2,-8 20,-2d h,-1h h,-e 5,-9 8,-6 8,-f d,-9 -f,4 1,-3 a,-7 j,-6 5,0 -e,8 2,1 e,-6 12,-2 h,-d l,-5 15,-z 4i,z 6,9 r,6 1a,5 a,-8 0,-4 -6,-4 3,-3 1b,1 h,8 -1,a -9,9 3,9 -b,-7 -2,0 3,6 1c,q m,k 5,12 k,m 0,1p 3,f b,u h,b 10,g 2m,d d,4 h,9 b,3 m,0 c,5 2g,-h 6,3 2,3 -2,4 -b,-2 -9,2 q,7 9,-3 d,-d 9,-4 0,-j 5,-8 -9,-r -k,-p -g,-c -k,-s -5,-d 3,-o -2,-4 -5,1 -8,-5 -a,-e 0,-5 5,-4 l,3 -1,-8 -4,-6 -i,-9 0,-9 4,-1 7,7 4,0 1,-3 -9,-o -6,-p -8,-e -c,-13 -l,p 5,l -2,b -4,-1 -d,-b 0,-8 -7,-c -4,-59 -1m,-22 aw,a 51,-2s -1z,-a9 4z,-6l 2u,-c 5f,21 3k,-1b 2w,-36 -d,1s 3k,2g j,38 1p,1e 18,-y q,1j 2b,-2 4r,35 1a,-12 -2a,-1c 10,-2j -1f,-2c 1d,-25 1l,1u -16,3h 4m,1f -1c,16 t,t 11,-1y 3f,-w q,-1v 59,e 34,-1k 3w,17 -1l,e 6q,a -2v,-l h,-1b 5f,-1y -1a,-24 -11,0 w,-j 35,l 3s,-2g x,-15 -j,-2m p,1a 18,-6 23,-1p 5,-1t l,1a 2z,-t 7,q 43,-5 k,-1j v,16 2n,-z 2i,-30 h,t i,-1m 17,3 1e,-5g 24,-1b 6,-1e -3u,-3g -1y,-3l -1w,-i 1z,-4 2x,1t 1e,-2z 30,s -w,-2l 17,22 2e,18 n,22 2d,9 7a,-32 -b,-1f 12,-b -y,-2b 1d,21 4,-y 29,17 5a,-1i 47,6 7r,-5p 4j,-m v,-18 17,-4s -g,-34 -93,-cb -1p,5 -v,-dn -1d,-1j -d,-3o -3a,-4n -4,-24 -2w,-2n -34,m -44,-x -9w,-6k -1h,5 x,-n -z,-1v -5,-6f -90,-9u 42,4o -20,14 2,-1z -1x,-1r -1w,-4w -48,-49 -5m,-o -4k,17 -1p,24 o,3h -w,-53 3r,-2y -l,-1i 1u,-1d -1,-1l -41,-44 -85,-1j -3f,j t,-1l -y,-48 -3f,-r -41,z 8,-3l 16,-w 2m,e -6,-1h -3k,e 1t,-u -2l,-1o -13,-40 -3m,-p -1u,-27 2a,-2o 2l,-f 8,-15 -19,-q 15,-b -4m,-2t -18,-2v -2z,-2 1k,-g -2m,-2f u,-1g -14,-3 2u,-26 -28,f -40,-1e -v,-2z -1y,-2 -20,19 1q,-d 1r,1r -3v,-1p -19,h r,1h 3e,f -3c,7 -1r,-1g -u,m 1l,v -2c,-g -13,1l 47,h b,-18 j,1r -1s,w 1h,-10 -2k,-o -1v,10 p,15 -37,1n 19,w 27,-1m n,t -10,-i -1t,1s 1v,k -x,13 1a,-1 -b,1n -17,-12 3,28 x,c -1b,2 -a,1a 3b,-f -x,1d -1f,-v -17,r 1h,b -z,g w,p -f,13 -3w,9 26,1i -e,s 2j,b k,11 -6,-1u -11,-g 1u,15 -c,-24 c,31 28,3 -1c,z 21,1f -1n,16 1e,5b 10,-d -15,1c 1e,15 -3c,-u -18,1w 21,5a -17,58 18,h 2s,5r 25,6s -q,5n 3i,ey -e,5k 1e,4w -6,4o -l,3x -30,2v -ch,7m -19,25 f,1d -3w,5s -35,7f -3f,55 -3b,2b u,v -14,3n 4b,4u -b,1f -19,-1s -1s,18 3,3b 1q,1a j,3x 3b,16 v,37 26,10 21,3b -18,u f,6k -2x,45 s,x 12,-q -y,11 -3q,1f -2u,-28 19,-1z -2b,-s -m,1w -l,-r -1a,1f -37,-7 -15,1o -w,-j -d,1v -48,33 i,-1u -1j,u -b,3b -5d,51 x,5 -f,14 -2u,-h -7z,29 -8b,6d 11,-q -2i,14 -4h,-25 -j9,7g -5o,4l -j,14 15,k -p,n u,1w -1m,36 -6a,6s -2q,15 f,p -17,-a 3,2i -6o,5e -2y,47 -v,3c -1z,12 -39,y u,-4u 8i,-9l 2j,-6l 3g,-2e -1m,-1n -10,20 -4r,3f -v,3t -79,49 2k,-6 2,23 -4i,3p -50,9u -2w,20 -5y,1k 2,1e -57,6u 5,q 12,-w -o,1h 27,5 -44,-7 -1y,2k -1u,42 t,31 -1b,3r 1j,9h 25,-7 -2d,d n,1w -u,-1 -1l,3z 5d,-o -10,-26 1p,1k -5,-1r -19,-f 14,0 13,2f -u,23 -1u,13 w,p -2z,d 11,f -u,1d -q,-12 -1k,h -10,1a k,19 -k,-10 -2v,-1 -10,9 1i,b -1o,-2 -1,12 -3b,9 t,1a 21,9 -38,-3 15,1x 21,-u -1c,14 i,12 -31,-2x -q,11 v,23 -34,1q 3g,-p -22,r e,v -2v,-1p -25,1b 1z,1f -29,j 2f,2w -1d,-14 3,2b -1g,-36 -1f,15 u,g -s,25 -31,-1g 1l,1s -5c,2o -i,1b 1h,-7 -15,q x,5 -2b,j f,19 -26,-e -1y,2w r,-39 -29,f -p,1t -8,-s -25,p 2m,-1l -1j,-l -8s,3l q,16 m,-y u,n -18,h -2r,-u -2r,15 -7m,-a -23,w l,x -3d,-j -1v,p s,12 -4g,-m e,x -29,-13 u,-f -12,-j 1w,-1 -1b,-1d -2p,c -6i,-2k 1y,1m -29,1 1d,2m 6c,g -2p,t 16,w -9f,-3b 10,-u -48,-2d 22,-13 -dt,-6g -7,-10 -7i,-1x -y,n -52,-26 4k,2z 3x,-b -1,1f 7w,3c -f,1i 16,e -x,n 1z,1z -3u,-1f -v,n 16,d -21,-1 -e,-1l -3x,1t -4y,-15 1e,1b -y,4 f,18 -1n,1x 1b,14 -21,-15 b,-s -3q,-i -41,21 1k,z 2z,-u v,h -1d,9 w,5 -48,3 o,i -1y,-1 -1o,1j 3x,2d z,20 34,-h 6k,1p -6,1n -1e,i 1o,11 -52,-16 -9j,k -27,1m 25,d -5d,11 a3,2l 2a,-2 -13,-z x,-e 7e,b -3o,24 25,-1d 3s,-4 -4j,s e,w -51,8 -1n,1f -7f,23 1m,1h 6i,f 5j,3l 4w,q q,-v 1b,o -1x,c 14,f 4x,7 40,1j 2h,-t -13,-s 28,q 7z,-p -h,-k 1h,-k o8,-x m4,-40 -1t,17 46,1l 1h,-h -u,-q cw,2e -8r,-2d -21,-16 s,-9 3r,1w 2a,-m 2d,1f 3j,3 39,1f -v,v 6v,-3e 2o,28 18,-1a -m,-x 6b,1a jo,-2p 2v,-19 -39,-r -u,-n u,-8 e2,h 5s,-21 -1f,-h 3g,-1x -1d,1k 1n,-8 -28,2m 65,25 -6z,-18 -1a,f 15,v 5z,v 4n,-2e 61,-w 9g,-1 1f,8 -m,q 3a,-19 o,o -2q,6 -1a,18 2a,h 3w,-m -t,-r 23,l -14,-22 2n,-1e -2s,3 1r,-16 -p,w 26,w -13,1c j,s 5l,1o -14,12 -23,-k z,1f 2a,6 -7a,1a -1d,1e 1t,10 -1b,-1 -h,19 2p,l -v,n 1v,x 2h,-d;-689,42j -s,1 -2r,p -4,4 e,c 1l,5 j,-1 11,-t 6,-9 -2,-8;-5oi,58a -2n,5 -g,m z,4 2k,-a -g,-l;-60c,4wb 9,-4 9,0 g,-e 1,-6 -d,-6 -s,-6 -w,d -s,i 3,3 s,4 z,-2;-6bs,4uw 4,-3 0,-a -7,-a -9,-8 -19,-p -19,-j -10,3 -w,-8 -3,a -h,e 0,8 g,9 10,x 9,2 x,-5 p,7 p,0 n,4 n,-2;-64y,4td 7,-3 i,-d 2,-6 -5,-g -13,-16 -a,-2 -k,b -p,c -2,n 4,a v,o 13,2;-82g,5ya -2r,l -1g,11 1c,2 2v,-1o;-7d9,603 63,-5 -p,-r -6s,1 -k,m 1y,9;-7mf,666 -9,-q -3a,i 3j,8;-6xj,5yn -3o,c v,r 2t,-13;-77u,5sf -3,-10 -2p,-3 -55,10 47,1r 3q,-1o;-8h2,62h 17,-v -5x,-6 -4j,d 99,o;-94p,5ty -2y,4 2t,y 2g,c -2b,-1e;-84h,5mk -4m,1n 40,q 2o,-n -22,-1q;-7ps,5pf 7v,-d -1a,-w 10,-b -37,-19 5h,-13 -z,-n j,-1d -4r,2 c,-15 -2u,-5 -9p,3v 1f,u 2l,-10 36,j -15,t 20,1 -4q,s 2s,-4 -18,y 2o,g;-6jw,51a 16,k 6t,-2a 11,-17 -l,-j 4j,-m -1x,-w -a,-2 -d,2 -6o,1m -2x,-23 -x,-b -s,-6 -f,-2 -b,2 -7,d -k,17 -3y,-3 2m,1b 18,4p 1l,-3 w,-1i;-5u7,59s 1n,-f -c,-1z -4m,-m -19,19 i,q 42,11;-64y,5ol 6h,-f 34,-1q -9h,-c -3s,2j 3o,-2;-7je,5wf h,-10 -10,-z 1j,-y -1i,0 m,-r -x,-a -68,-4 -1c,14 48,t -9g,-j 1t,11 2p,-8 -39,1c z,h 5c,-1h -o,k 1l,3 -3l,11 8p,-5;-7zb,64c 2d,-18 2g,k 5t,-1e -o,-e 1x,-1m -5y,y -9y,k 47,y -49,7 f,m -2a,3 d,o 5l,2;-739,69d 8f,-2o 3b,k -p,-r 2m,-l -w,-v 6a,-u -76,-1o -16,w -l,-x r,-d -24,4 -8,-13 -3e,16 1j,-18 -34,-2 -9w,2a 7z,14 -ak,-8 -1k,o 3i,l -42,-7 -2j,1b 6z,6 -5x,c 2c,5 -1o,i m,h 5k,-g -4e,s 66,q -2h,o 6d,-l;-79x,5xn 2y,-e -u,-w 66,n 5m,-12 -5w,-8 6x,-25 89,-5 5m,16 a1,-j 29,-11 -2f,-n 2q,-b -2n,-2 9,-w -7s,5 -1a,r -1,-v -2i,-8 -js,f -2c,1o l,1n -2j,1e -62,-9 -4h,1c 2v,x 4c,-g;-7f9,625 3l,-e -15,-h o,-n -5a,-i -1v,s 20,6 -33,i -s,18 5w,-o;-8iu,60y 2c,-3 -3g,-o 1u,-u -5i,-j -2r,j -5,11 7o,k;-8wz,5yw -26,-m 1g,-k -18,-4 h,-p -3x,-12 -1h,i o,x -16,-2 -27,-1p -1n,i 4,-z -8b,-3 -11,i 1c,q 99,2j 9u,6;-8ct,5va 3u,-12 12,11 2k,-c -p,-22 -32,-p -57,d -bn,-1v -3l,v 8y,1j -7a,-j o,z -1i,1 -43,-x -5w,h 6u,15 -5m,-3 61,p -4m,3 57,o -28,r i1,-2l -26,16 18,i -2g,t 44,16 1i,-24;-76t,5q0 7t,-t -4w,-34 -5t,1 1w,-q -1f,-1b -37,0 -19,4k 6v,1d;-7io,5dg 5z,-2b -3n,-z -6f,1b -1t,c 48,15 -k,w 28,-e;-8u4,5ln 4x,14 44,-s -14,-15 42,10 -19,z 1t,-3 3h,-17 2n,-2k 1f,r -2m,3h 4w,5 2z,-15 2v,-3d -d,-1g 9n,-2n 6,-17 -3i,g -3b,-h 14,-o 3g,-p -32,-10 -65,a -4c,1g -7t,-24 -a6,-j -1k,1y -7u,o -1w,1q fg,q -5x,12 -an,-6 -1w,14 89,1a -7c,-a -t,8 1d,j -3h,a 26,1e -g,r 50,1h 6b,r p,-11 -1b,-11;-98m,5pv 67,c 5q,-27 -9r,-24 -3e,-1b -18,-1y -6v,-16 -2k,1n -53,u 5o,4z -2i,1m 8w,j 4w,-17;-4bz,3lw -9,1 6,4 4,-1 -1,-4;-64i,40b -e,0 -d,6 v,9 7,-1 -b,-e;-62z,4by -8,-1 0,4 f,p 9,2 1,-c -5,-b -c,-7;-63a,4cb -e,-k -9,-j -6,0 -4,4 d,m 0,4 -4,3 -r,-v -g,-2 -f,-7 r,v -8,0 -x,-p -9,2 -1,4 15,v b,g 1,c 1,2 2,-3 -4,-k -8,-c a,2 c,h 7,m f,-8 4,-7 c,-3 2,-8 3,-2 -3,-5;-65v,4dp -2,-1 -5,2 0,5 4,4 7,-3 -4,-7;-65g,4fs -5,-1 -4,-7 -3,4 2,6 5,6 4,0 1,-8;-666,4c5 -b,0 3,8 p,9 d,2 a,7 -5,-8 -6,-6 -t,-c;-671,4lm -4,1 3,4 9,5 4,-1 -1,-3 -b,-6;-662,442 0,-2 -7,0 -6,4 2,4 8,-1 3,-5;-66e,4m1 -b,-1 d,b e,-2 -g,-8;-64w,4de -6,-2 3,9 -3,5 3,2 7,-9 -4,-5;-7kz,5p7 -1y,c 3j,c -1l,-o;-5pk,4ty -p,0 -p,5 -d,4 6,2 1j,-7 2,-4;-625,4op -e,-1 6,5 l,4 g,1 -4,-4 -p,-5;-5x0,4w3 -o,2 -18,i 1w,-k;-502,4ts v,-1 9,-6 -6,-7 -7,-3 -t,2 -c,5 c,3 -1,5 3,2;-59j,4nc -e,1 3,b k,k 5,3 b,-2 g,-c -2,-6 -h,-9 -m,-6;-5fe,4tr -k,0 -n,5 -7,5 -1,6 -e,8 -f,3 -8,5 9,1 1a,-7 n,-8 h,-f -7,-3;-503,4qh -5,-1 -7,5 -18,f -4,9 u,4 y,-3 c,-7 -3,-c -d,-a;-64n,5dv -3r,-b 3r,b;-50n,4rw 7,-1 b,-9 -5,-5 -r,7 -6,6 0,4 6,4 a,-1 4,-5;-76g,4rs -4,0 -c,8 c,1 9,-4 -5,-5;-7vz,5v6 -4w,-9 -10,p 3h,d 2f,-t;-80y,5wq 2r,-f -3g,-a -w,s 1l,-3;-7uh,5zu -26,h 2b,2 1s,-f -1x,-4;-818,5sg -25,b 29,r 18,-q -1c,-c;-4a2,3z6 -c,-f -19,-6 -1,-7 4,-6 g,1 4,-4 0,-e -7,-c -n,-f -4,-b -v,-r -3,-b -m,-l -5,-9 0,-9 -a,-c 4,-5 -1,-a w,q d,6 c,g 7,3 6,-6 -4,-c n,8 g,-6 r,2 -8,-9 -1a,-j -a,-8 g,6 b,-1 -2,-9 -k,-d r,6 e,-7 u,5 3,-c 7,4 0,a 5,0 3,-a -6,-e -8,-a -1,-9 a,4 1,8 6,4 g,6 0,-4 4,1 q,c m,e 3,0 2,-k d,9 10,2 y,-c 5,-6 0,-c -j,-a -8,-c -w,-d v,2 -b,-7 -1,-3 r,-3 -1,-2 -8,-d -w,-e v,6 6,5 9,1 a,-3 e,8 j,2 i,8 2,-9 -2,-5 -9,-c -k,-4 -7,-7 -l,-8 5,-4 2,-6 -3,-2 -u,-7 n,0 -6,-a -g,-d a,-e g,1 w,y 10,f 4,-2 1,-4 -d,-b -f,-p -2,-8 0,-e 5,-6 p,h 9,f 7,-2 6,-k -2,-8 -o,-11 2,-5 0,-8 -7,-f -f,-g -a,0 -b,6 -l,-9 -6,1 -3,4 4,s -3,5 3,c -2,2 -15,-v -6,-2 -6,2 -5,4 3,9 u,1b -5,7 -9,p -k,a -u,-1a -7,-3 9,i -i,-e -l,-3 -n,-l -5,-c -i,-e -l,0 -q,-4 -g,6 0,4 3,5 8,5 z,9 d,a h,j w,c 9,9 -h,-4 -d,4 -t,0 -7,-g -e,-4 -s,7 -r,-3 q,9 1,n -g,-6 -a,3 -a,-c -4,-1 -1f,-9 -1y,6 -j,0 -r,4 -14,1 -1,5 -r,-a -1f,-6 -a,3 -a,e -4,f 9,b v,g 10,p r,b -13,2 -19,-2 0,4 x,j -7,-a 7,-4 d,-1 l,14 9,8 m,-2 e,-7 6,0 -b,9 5,a 7,5 -l,3 -3,4 1,9 a,b 9,4 h,-7 6,2 -b,b -3,a 1e,29 a,a f,1 -8,3 -4,5 p,g 5,8 -4,7 m,c 7,f 7,5 1t,o d,-1 3,-5 i,-4 3,4 -4,5 3,2 f,2 7,-4 -1,-2;-4aa,3ww -9,0 3,6 d,2 -7,-8;-47j,3tr -o,-9 -7,8 0,2 7,-1 6,-3 h,7 2,-1 -1,-3;-49s,405 -6,1 7,8 8,2 -2,-7 -7,-4;-469,3u6 b,-8 -t,-7 -2,7 3,6 6,-3 6,6 5,-1;-4cb,3m4 -8,-5 -4,3 6,a -5,h 9,-2 1,-4 -3,-8 5,-9 -1,-2;-46n,3ns -a,-3 a,g a,8 -a,-l;-4pf,4bo 1,-3 -l,4 3,7 7,2 d,-4 1,-2 -4,-4;-4ri,4fv 8,-3 2,-a -g,0 -i,8 -3,6 g,2 b,-3;-5c4,4k0 -6,-7 -d,-1 3,7 -1,9 e,3 3,-b;-4yx,4np -3,-7 -u,8 -7,3 -2,9 i,1 o,-e;5ld,-ki -6,-5 -2,a -6,7 8,-4 2,-a 2,3 -2,f 4,-4 0,-c;1t4,5gq -3j,-q 3j,q;1hh,5en y,-a -29,-13 -1j,a 2u,13;17s,5ag -20,-s -26,-2 37,10 1c,1u -d,-20;-3gn,6c0 -6o,1m 6j,-i 5,-14;-1cx,65r -3v,b 3v,-b;-1e0,5th 1p,-11 -3k,-4 -j,w 2e,9;-2b7,6g4 bj,-u -hb,-s j7,i 9j,-1c -ms,-1r fk,-z 87,11 b,-1b -59,-2a 9p,2e 62,-o 8x,15 7t,-z -et,-2h 2a,-e -1j,-i -a6,-o 38,-2b -5y,-1g -1o,-2n 68,1 -2p,-r 5m,-j a,-y -bv,-m 6z,-1c 1n,-1a -1,-1m -7j,-6 3g,-5 d,-17 2f,y 1y,-17 -3s,-15 -3m,a 1,x -12,-r j,-v 4w,-e -e,-10 -54,-m -8t,1m 21,-y -6w,-7 21,-j -2u,-b 9j,r 5t,-1d -p,-28 -4y,12 -1k,1i -5n,-w 55,i g,-w -1b,-n 8s,-1p -1g,-10 21,a n,-2n -2e,-7 -6,14 -p,-16 -1s,1 -3f,25 -6t,15 3j,-19 -7e,-j x,-t -2s,-q 6t,2 -24,-1b 55,10 90,-w -bn,-3r -ci,-1q -3r,12 h,-19 -6v,-4c -3g,1 o,-u -5x,-1j -o,c 20,1n -2f,9 14,-d -25,-p w,-u -5h,-f 1g,-r -40,-q 2j,-1j -3w,-i 2o,-h 7,-14 -2c,-1v -27,f 1i,-o -r,-n -2v,-2 27,-f 4,-1z -1c,-e o,-a -1x,-32 -2i,5 26,-o -g,-14 -5q,r 1s,19 -3n,-4 i,1p -5z,-1e -m,9 3,5 18,e -12,0 -o,1 1,d -5,3 -6,5 -b,3 -w,3 -d,o -o,7 7,4 3,6 -c,6 -7,e y,f l,4 -t,3 -8,-1 -f,-9 -r,-1 -4,2 -1,d c,8 -14,9 -11,f 6,b 1,a -5,4 n,i s,f -u,-7 -p,-f -5,-1 -b,c -v,f -12,z -10,1l 3l,k -41,-1 2v,1c 1v,-n -b,p -2c,1e o,-14 -3c,-1m -1q,33 41,19 -42,-w -1t,d -j,1a 60,2b -6f,-22 c,1f 2v,n -45,q 3d,1p 5q,-m -4u,v -3v,-t 1n,1u 4p,-9 p,u -61,-c 25,15 4m,-3 -u,6 g,13 27,4 -26,4 27,28 -5h,5 -6b,1s ap,-u -31,1p 23,-1 -5j,i 3f,1e -4m,-a t,n -1e,1j -s,-4 19,-1b -1c,-13 -4j,9 23,2b -22,-k t,h -v,a 2e,16 -2l,e 12,w -29,n q,k -13,11 -2s,-1 2p,15 -6f,2a w,g -r,i -d9,1u -dz,-q -38,v 3t,p -8h,16 d9,l 8,t -a7,-2 -1m,h 18,c -6v,p -9,v in,21 4z,2p -7e,-2 -10,e l,j 6w,1n 44,-b 4,w 4b,-8 o,1q 25,h al,-1k -7c,1t d3,y 2g,-j b,-1f 1g,m 2,19 9o,-14 -3w,1a 2i,9 er,-1x 14,1x -3f,s bn,0 -dc,v g5,r 65,-x l,g -29,l 2v,d ll,6;-5lu,1jo 4,-2 -2,-3 -q,4 -6,3 b,3 j,-5;-cph,-6hr 1p,k -ac,g -hw,2s 154,-23 gs,2n 13,e -4r,1f 24,o -8j,12 or,16 -6u,1j 6y,1d -mb,34 52,1c -9w,j -1t,t t,1q 9g,3 e5,-1v 4d,y -1y,i s,h 81,-12 -7,22 -av,12 3q,r 80,-v -2m,v 13,l a6,14 42,-q -z,k 49,y 8g,5 3l,1b 12e,-6 hk,q 1o,1n 33,-j -o,-s 16,-8 -26,-1h 6p,j -b,1g 1r,8 2n,-z -35,-1w mw,c 5s,-w 6w,n -5b,w z,z -35,3 -4b,2c av,4 -b6,x -1a,1a q,a xv,-1o 5y,1s 1m,-b -m,-18 7a,4 a2,-1v 2f,c d,1d 2c,-g -a,1b 4m,-1l 5d,5 -k,-12 mv,21 37,r 2c,23 -58,7e 4u,r -16,u 1z,3m -2f,2 6,17 2r,-i -1,1o 5k,21 -e,l 2b,m -p,p v,p 1y,-b 64,2z 9n,2c 1j,-14 -3y,-d -27,-1b q,-t -39,9 -5w,-2c w,-u -1h,-z 4n,-1 -15,-15 -4l,a 5,-1b -34,17 -x,-11 x,-m -2m,6 -d,-1e -1w,-7 -e,-23 29,0 -1q,-l 19,-7 -g,-l 67,i -2a,-r 4z,-3x -16,-o 2g,-d -1a,-15 2s,-y -2s,-16 2k,-g -3e,-k 4a,-5 -1,-10 -1k,-h 3p,-17 -5p,-c 3e,-1k -2x,-w 28,-9 -28,-h 2y,5 -n,-o -3f,4 13,-y -1g,-h -29,r -22,-x 1x,-e -2x,-e 2k,-g -j1,-3e -je,4 40,-25 80,-t -5e,-1d -it,x bj,-1n -18,-v -6q,-7 -9p,2c 1j,-16 -10,-l 7i,-2h cz,b j,-o -1h,-r -8m,-a 91,-a 3p,-24 c7,n np,-2t -9m,-9 44,-e -5a,-4 x,-11 dl,0 -5c,-p 48,-1a -l,-15 5b,-6 fe,3i lg,p l,-l -1b,-t 21,-4 5w,m 68,2p 7e,16 4c,-i lc,2g gk,m -hq,10 -1y,1c -9v,1 -5o,y 6,u 5u,2w ea,2y tk,2m -19,j 3n,2e 4x,-3 32,1b -4l,3 s,f -1e,x dq,2u 1d,1t -3q,11 48,-g 27,16 -n,j 4i,-21 2m,c -4,1z 52,d y,-f -1h,-1b e1,6 1h,-18 6t,1z k3,2a 74,-1n 3t,20 e1,-1d 2h,x 14,-1z 4m,8 1s,1m 3j,-1j 2w,14 22,-1c 4u,-d h0,2u 11,12 -z,23 2a,k 21,-3 -12,-14 26,1 25,-1n 6r,-5 32,-18 3o,3t h7,3a g,z 52,-20 2c,24 -23,j 5s,-f -m,23 9a,1m 99,-1p -2e,-g y,-n -1w,-y 10,-6 43,p 4i,-1b sn,-s 16,-1y -19,-s a,-1d -20,-e h,-1e -51,-14 5i,-g -7n,-7i 2a,-h 32,26 7y,2i 1d,2a 4b,2n 6f,0 a6,4t b5,1g 3a,1c l3,1p ka,-e 96,26 iv,-2w 41,2b 63,s 71,-2p -4g,-1v h4,1b -2y,-14 iq,2s 4n,-1w 40,-5 4g,2h 7y,d 2o,-14 2n,z na,-23 2h,-q -1s,-20 5k,o 33,-23 ap,1 z,-1a 4z,-4 2b,1i 4h,-1y bu,-1e 6p,-48 3,1z c9,-x 9t,-2p r,l 17,-19 -2b,-o 2,-1d -4i,m 3w,-z -28,-1b -76,q 3i,-19 -5i,-1c -2k,1b -3,-1r 1r,-1h -5l,i -2r,-2e -46,-9 5b,-1g -12,-u 12,-v -11,-1e 5h,-2k -18,-y 40,i 4r,-1l -ch,-t -2p,10 s,-1d -30,-2 -2h,-1i 11,-a -19,-h 1u,-f -5k,-y 5s,-a j,-s -1l,-6 1a,-c -p,-17 8p,-26 -6g,-11 9n,e aq,-20 -2m,-g 18,-d vz,-2j;5m6,v4 1,6 -1,-6;5mz,mz -3,-1 4,6 -1,-5;5ny,8z -4,2 2,4 4,-2 -2,-4;5o7,bl -4,0 3,6 3,1 -2,-7;-6ov,1n0 0,-4 -4,8 4,-4;47b,1vw -4,-2 -a,5 7,4 7,-7;-6b6,1w6 -3,2 4,2 3,0 0,-3 -4,-1",Pa=[{lat:11,lon:77,size:28,gap:.24,count:117,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAA/AEAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAAAAAAD+AQAAAAAAAAAAAAAAAMA/AAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAgH8AAAAAAAAAAAAAAAAA8A8AAAAAAAAAAAAAAMAD/AAAAAAAAAAAAAAAAPyADwAAAAAAAAAAAAAAgB/wAQAAAAAAAAAAAAAA+AMeAAAAAAAAAAAAAACA/4sDAAAAAAAAAAAAAADwfzAAAAAAAAAAAAAAAAD+DwMAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAPx/AAAAAAAAAAAAAAAAgP9/AAAAAAAAAAAAAAAA8P8PAAAAAAAAAAAAAAAA//8BAAAAAAAAAAAAAADg/z8AAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAMD/fwAAAAAAAAAAAAAAAPz/HwAAAAAAAAAAAAAAwP//AwAAAAAAAAAAAAAA+P//AAAAAAAAAAAAAACA//8fAAAAAAAAAAAAAADw//8DAAAAAAAAAAAAAAD+//8AAAAAAAAAAAAAAOD//x8AAAAAAAAAAAAAAPz//wMAAAAAAAAAAAAAgP//PwAAAAAAAAAAAAAA+P//BwAAAAAAAAAAAAAA////AAAAAAAAAAAAAADg//8fAAAAAAAAAAAAAAD+//8DAAAAAAAAAAAAAOD//38AAAAAAAAAAAAAAPz//w8AAAAAAAAAAAAAgP///wEAAAAAAAAAAAAA+P//fwAAAAAAAAAAAACA////fwAAAAAAAAAAAADw////DwAAAAAAAAAAAAD+////HwAAAAAAAAAAAOD/////BwAAAAAAAAAAAPz/////AAAAAAAAAAAAgP////8/AAAAAAAAAAAA8P////8PAAAAAAAAAAAA/v////8HAAAAAAAAAADg//////8BAAAAAAAAAAD8/////38AAAAAAAAAAID//////z8AAAAAAAAAAPD//////w8AAAAAAAAAAP7//////wEAAAAAAAAA4P//////fwAAAAAAAAAA+P//////HwAAAAAAAACA////////DwAAAAAAAADw////////BgAAAAAAAAD+////////AQAAAAAAAMD/////////AAAAAAAAAPD///////8/AAAAAACAAf7///////8HAAAAAAD44f////////8AAAAAAIB//P///////x8AAAAAAPif/////////wcAAAAAgP/7/////////7cAAAAA/H/+//////////cCAACA/8///////////98BAADA/////////////18AAADA/////////////wcAAMD7////////////fwEAAP7/////////////LwAA4P//////////////BAAA/v//////////////AADw//////////////8fAAD///////////////8DAPD//////////////38AAP7//////////////w8A8P///////////////wE="},{lat:41,lon:-75,size:30,gap:.25,count:120,bits:"AAAAAPwACAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAgP8AAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAAAAwH8AAAAAAAAAAAAAAAAAoH8AAAAAAAAAAAAAAAAA4D8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAADAAA8B8AAAAAAAAAAAAAAwAA+A8AAAAAAAAAAAAAAwAY/A8AAAAAAAAAAAAABQB8/gcAAAAAAAAAAAAAhgD+/wcAAAAAAAAAAAAA/+7//wcAAAAAAAAAAAAA/////wMAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////x8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA//////8BAAAAAAAAAAAA//////8DAAAAAAAAAAAA//////8HAAAAAAAAAAAA//////8PAAAAAAAAAAAA//////8fAAAAAAAAAAAA////////AQAAAAAAAAAA////////AQAAAAAAAAAA////////BwAAAAAAAAAA////////PwAAAAAAAAAA////////HwAAAAAAAAAA////////PwAAAAAAAAAA////////7wEAAAAAAAAA/////////wYAAAAAAAAA////////PwAAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA////////PwAAAAAAAAAA////////PwAAAAAAAAAA////////fwIAAAAAAAAA////////fwIAAAAAAAAA////////fwYAAAAAAAAA////////Xw4AAAAAAAAA////////9w8AAAAAAAAA////////Pw8AAAAAAAAA////////vwcAAAAAAAAA////////fzcAAAAAAAAA/////////34AAAAAAAAA//////////8AAAAAAAAA//////////8AAAAAAAAA//////////8BAAAAAAAA/////////38AAAAAAAAA//////////8eAAAAAAAA///////////DAAAAAAAA//////////8fAAAAAAAA////////////DwAAAAAA////////////fwEAAAAA////////////PwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////PwAAAAAA////////////fwAAAAAA/////////////wAADgAA/////////////w8APwAA/////////////w8AfwAA/////////////38BfgIA//////////////8P/B8A//////////////8P8P8A/////////3//////Af4P/////////3/+////7/8X////////////////vx/J/////////////////2HY///////////f////P3y4////////////////PwVw////////////////nwBg////////////3///HwFA////////////v///DwAB////////////f/7/HwAC//////////////3/GwAA//////////////n/QAAA//////////////L/PwAA/////////////4f/fwAA/////////////w/+fwAA/////////////z/wfwAA//////////////8ABPAB//////////////8HAHwA//////////////8PAA8A//////////////8fAAAA////////////////AAj////////////////////////////////////////////////////////////////////8/////////////////3/M/////////////////z/g/////////////////w/k/////////////////wGA/////////////////wPA/////////////////yHg////////////////fx7g/////////////////wDg/////////////////wDw/////////////////wDw/////////////////wDw////////////////fwD4////////////////fwD8/////////////////wD4////////////////fwDA////////////////BwAA/v////////9///8DAAAA+P///////////38AAAAA8P////////9/"}]});function oc(i,t,e,n,s,r,a){let o=Math.atan2(s-t,n-i),l=Math.acos((e-r)/Math.hypot(n-i,s-t)),c=(h,d,u,f)=>`${Je(h+Math.cos(f)*u)} ${Je(d+Math.sin(f)*u)}`;return`<path fill="${a}" d="M${c(i,t,e,o+l)}A${e} ${e} 0 1 1 ${c(i,t,e,o-l)}L${c(n,s,r,o-l)}A${r} ${r} 0 0 1 ${c(n,s,r,o+l)}Z"/>`}function p_(){let i=Pi(17,e=>{let n=e*360/17;return`<g transform="rotate(${Je(n)} 240 206)"><g class="pop" ${ke(.3+e*.09)}><path d="M240 68C222 50 224 30 240 12C256 30 258 50 240 68Z" fill="${e%2?St.mid:St.deep}" stroke="${St.gold}" stroke-width="1.6"/><circle cx="240" cy="44" r="3" fill="${St.gold}"/></g></g>`}),t=La(e=>oc(240+e*13,236,17,240+e*74,270,12.5,St.rose)+oc(240+e*74,270,12.5,240+e*40,332,8,St.rose))+La(e=>`<path d="M${240+e*34} 338h${e*32}q${e*4} 9 ${e*-4} 9h${e*-28}z" fill="${St.skin}"/><path d="M${240+e*32} 328l${e*17} 5" stroke="${St.gold}" stroke-width="5" stroke-linecap="round"/>`)+`<path d="M226 226H254L314 272Q240 352 166 272Z" fill="${St.pink}"/><path d="M314 272Q240 352 166 272L172 262Q240 334 308 262Z" fill="${St.gold}"/>`+Pi(9,e=>{let n=(e+1)/10,s=166+148*n,r=272+160*n*(1-n)-9;return`<path d="M${Je(232+16*n)} 230L${Je(s)} ${Je(r)}" stroke="${St.rose}" stroke-width="1.6"/>`})+La(e=>oc(240+e*27,160,9,240+e*74,168,7.5,St.green)+oc(240+e*74,168,7,240+e*116,152,4.8,St.skin)+`<path d="M${240+e*105} 150l${e*3} 11" stroke="${St.gold}" stroke-width="4.5" stroke-linecap="round"/><path d="M${240+e*114} 149q${e*12} -3 ${e*20} -17l${e*3} 2q${e*-3} 18 ${e*-19} 24z" fill="${St.skin}"/>`)+`<path d="M213 152Q240 142 267 152Q264 184 257 208H223Q216 184 213 152Z" fill="${St.green}"/><path d="M223 208H257Q268 226 266 240H214Q212 226 223 208Z" fill="${St.pink}"/><path d="M216 154L229 150L262 204L252 208Z" fill="${St.pink}"/><path d="M222 209H258" stroke="${St.gold}" stroke-width="6" stroke-linecap="round"/><path d="M232 128H248V148Q240 156 232 148Z" fill="${St.skin}"/><path d="M226 150Q240 166 254 150" fill="none" stroke="${St.gold}" stroke-width="3.6" stroke-linecap="round"/><path d="M218 104a22 22 0 0 1 44 0z" fill="${St.ivory}"/><circle cx="240" cy="106" r="18.5" fill="${St.dark}"/><path d="M224.500 108Q224.500 135 240 138Q255.500 135 255.500 108Q240 90 224.500 108Z" fill="${St.skin}"/><path d="M223 109Q240 88 257 109" fill="none" stroke="${St.gold}" stroke-width="3.2" stroke-linecap="round"/><circle cx="240" cy="103" r="3.200" fill="${St.gold}"/><circle cx="240" cy="111" r="1.900" fill="${St.rose}"/>`+La(e=>`<circle cx="${240+e*17}" cy="124" r="3.400" fill="${St.gold}"/>`);return`<g class="turn slow" style="transform-origin:240px 206px">${i}</g><circle class="pop" ${ke(.1)} cx="240" cy="206" r="128" fill="#131c38"/><g class="in" ${ke(.5)}><g transform="translate(24 8) scale(.9)">${t}</g></g>`}function m_(){let t=[[96,74,34],[134,118,30],[168,92,26],[198,158,34],[236,196,28],[268,136,36],[308,104,26],[338,128,30],[372,66,32]].map(([n,s,r],a)=>{let o=Pi(Math.floor(s/20)*2,l=>(l*7+a*5)%3?`<rect class="pop" ${ke(1.3+(l*5+a*3)%11*.12)} x="${n+6+l%2*(r-18)}" y="${268-s+10+(l>>1)*19}" width="6" height="8" fill="${(l+a)%4?St.gold:St.blue}"/>`:"");return`<g class="rise" ${ke(.3+a*.07)}><path d="M${n} 268V${268-s}${a%3===1?`L${n+r/2} ${268-s-20}L${n+r} ${268-s}`:`H${n+r}`}V268Z" fill="${a%2?St.mid:St.deep}"/>${o}</g>`}).join(""),e=n=>{let s=r=>240+n*r;return`<path d="M${s(0)} 292Q${s(70)} 258 ${s(170)} 276V352Q${s(70)} 334 ${s(0)} 368Z" fill="${St.ivory}"/>`+Pi(4,r=>fi(`M${s(22)} ${301+r*14}Q${s(74)} ${281+r*14} ${s(r===3?100:148)} ${(r===3?284:288)+r*14}`,"#b3a88f",.7+r*.12,2.4))};return`${Wh(330,84,30,St.ivory,.2)}<circle class="pop" ${ke(.2)} cx="342" cy="76" r="27" fill="#0b1124"/>${t}<path d="M62 284L240 300L418 284V364L240 382L62 364Z" fill="${St.rose}"/>${La(e)}`}function g_(){let i="M322 292L196 62L112 214L322 292";return`<rect class="in" ${ke(.1)} x="96" y="36" width="288" height="338" rx="3" fill="${St.deep}"/>`+fi("M96 36H384V374H96Z",St.ivory,.2,3)+fi("M96 222H384",St.pink,.6,2.5)+fi("M240 222V374",St.pink,.8,2.5)+fi("M96 288H162V222M384 288H318V222",St.pink,1,2.5)+`<path d="M96 36H384" stroke="${St.gold}" stroke-width="8"/><path class="dash" d="${i}" fill="none" stroke="${St.blue}" stroke-width="2" stroke-dasharray="3 8" stroke-linecap="round"/><g class="in" ${ke(.9)}><g transform="translate(-6 -2) rotate(-32 330 300)"><ellipse cx="330" cy="292" rx="22" ry="29" fill="#0b112488" stroke="${St.gold}" stroke-width="4.500"/>${Pi(5,t=>`<path d="M${318+t*6} ${t%4?267:273}V${t%4?317:311}M${t%4?310:315} ${276+t*8}H${t%4?350:345}" stroke="${St.ivory}" stroke-width=".8" opacity=".6"/>`)}<path d="M330 321V346" stroke="${St.gold}" stroke-width="5"/><path d="M330 346V380" stroke="${St.blue}" stroke-width="9" stroke-linecap="round"/></g></g><circle class="ball" r="7" fill="${St.gold}" style="offset-path:path('${i}')"/>`}function A_(){let i=0,t=[[7,92],[9,126],[11,160],[13,194]].map(([n,s])=>Pi(n,r=>{let a=Math.PI*(1.04-r/(n-1)*1.08),[o,l]=[240+Math.cos(a)*s,262-Math.sin(a)*s],c=[St.blue,St.gold,St.ivory,St.pink,St.green][i*3%5];return`<g class="pop" ${ke(.4+i++*.045)}><rect x="${Je(o-11)}" y="${Je(l-2)}" width="22" height="13" rx="6.5" fill="${c}"/><circle cx="${Je(o)}" cy="${Je(l-9)}" r="6.2" fill="${c}"/></g>`})).join(""),e=`<path d="M182 292H298L288 368H192Z" fill="${St.mid}"/><path d="M172 280H308V294H172Z" fill="${St.ivory}"/><circle cx="240" cy="330" r="21" fill="none" stroke="${St.gold}" stroke-width="2"/><path d="M219 330H261M240 309V351M225 316Q240 324 255 316M225 344Q240 336 255 344M240 309Q222 330 240 351M240 309Q258 330 240 351" fill="none" stroke="${St.gold}" stroke-width="1.300"/><g class="gavel"><path d="M228 268L262 246" stroke="${St.gold}" stroke-width="5" stroke-linecap="round"/><path d="M216 260L230 282" stroke="${St.gold}" stroke-width="13"/></g>`;return`${t}<g class="in" ${ke(.2)}>${e}</g>`}function __(){let i=Array.from({length:10},()=>"");for(let t=0;t<2e3;t++){let e=34+146*Math.sqrt((t+.5)/2e3),n=t*2.39996;i[Math.min(9,Math.floor(t/2e3*10))]+=`M${Je(240+Math.cos(n)*e)} ${Je(204+Math.sin(n)*e)}h0`}return i.map((t,e)=>`<path class="pop" ${ke(.9+e*.14)} d="${t}" stroke="${[St.blue,"#5f7ccc",St.ivory,"#8f9cc4",St.blue][e%5]}" stroke-width="4" stroke-linecap="round"/>`).join("")+`<g class="pop" ${ke(.2)}><circle cx="240" cy="204" r="25" fill="${St.gold}"/><path d="M229 204l8 8l15 -17" fill="none" stroke="${St.dark}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`}function Cf(){let i=[[42,4,"#a89c8d",7],[62,6.5,St.gold,11],[84,7,St.blue,15],[106,5.5,St.pink,21],[134,13,"#d3a878",30],[162,10.5,St.ivory,40],[184,8,St.green,54]];return`<circle class="pop" ${ke(.1)} cx="240" cy="204" r="22" fill="${St.gold}"/>`+i.map(([t,e,n,s],r)=>fi(`M${240+t} 204A${t} ${t} 0 1 1 ${240-t} 204A${t} ${t} 0 1 1 ${240+t} 204`,"#46568c",.2+r*.12,1.5)+`<g class="turn" style="transform-origin:240px 204px;animation-duration:${s}s;animation-delay:-${r*5.3}s"><g class="pop" ${ke(.5+r*.12)}><circle cx="${240+t}" cy="204" r="${e}" fill="${n}"/>${r===5?`<ellipse cx="${240+t}" cy="204" rx="18" ry="5" fill="none" stroke="${St.gold}" stroke-width="2" transform="rotate(-24 ${240+t} 204)"/>`:""}</g></g>`).join("")}function x_(){return Pi(7,i=>{let t=[1,2,3,5,7,10,14][i];return Pi(t,e=>`<g class="fall" ${ke(.2+i*.16+e*.06)}><rect x="${60+i*53}" y="${330-e*18}" width="42" height="14" rx="7" fill="${e%2?"#c99a4c":St.gold}"/></g>`)})+fi("M46 352H440",St.ivory,.1,2.5)+fi("M81 302L134 284L187 266L240 230L293 194L346 140L399 68",St.blue,1.5,3)+`<g class="pop" ${ke(2.6)}><circle cx="399" cy="62" r="7" fill="${St.blue}"/></g>`}function v_(){let i=[4,6,6,3].map((n,s)=>Array.from({length:n},(r,a)=>[84+s*104,204+(a-(n-1)/2)*54])),t="",e="";for(let n=0;n<3;n++)i[n].forEach(([s,r],a)=>i[n+1].forEach(([o,l],c)=>{t+=fi(`M${s} ${Je(r)}L${o} ${Je(l)}`,"#4a5c98",.3+n*.35,1.2),(a*3+c+n)%5===0&&(e+=`<circle class="spark" r="3" fill="${St.ivory}" style="offset-path:path('M${s} ${Je(r)}L${o} ${Je(l)}');animation-delay:${1.4+n*.5+a%3*.2}s"/>`)}));return t+e+i.map((n,s)=>n.map(([r,a],o)=>Wh(r,a,12,[St.gold,St.blue,St.blue,St.pink][s],.1+s*.35+o*.05)).join("")).join("")}function y_(){let t=[St.gold,St.blue,St.pink,St.green,St.ivory,"#a58bea","#e8875a"].map((e,n)=>{let s=n/7*Math.PI*2-Math.PI/2,[r,a]=[240+Math.cos(s)*74,204+Math.sin(s)*74],o=n<5?6:5;return Pi(o,l=>Wh(r+Math.cos(l/o*6.283+s)*17,a+Math.sin(l/o*6.283+s)*17,6,e,.8+n*.16+l*.04))}).join("");return`<path class="in" ${ke(.1)} d="M24 204Q240 -40 456 204Q240 448 24 204Z" fill="${St.deep}"/>${fi("M24 204Q240 -40 456 204Q240 448 24 204Z",St.gold,.2,3)}<circle class="pop" ${ke(.4)} cx="240" cy="204" r="110" fill="#0d142b" stroke="${St.mid}" stroke-width="3"/><circle class="pop" ${ke(.6)} cx="240" cy="204" r="26" fill="${St.gold}"/><path class="in" ${ke(.8)} d="M231 202v-5a9 9 0 0 1 18 0v5M228 202h24v15h-24z" fill="none" stroke="${St.dark}" stroke-width="3.500" stroke-linejoin="round"/>${t}`}function Rf(i,t){let e=document.createElement("div");e.className="narrate",e.setAttribute("aria-hidden","true"),e.innerHTML='<div class="bars"></div><div class="art"></div><div class="words"><p class="topic"></p><p class="line"></p><p class="small"></p><dl></dl></div>',i.querySelector("canvas").after(e);let[n,s,r]=e.children,a=null;function o(){let[f,g,_,p,m,y]=a.list[a.i];a.left=a.time=f,[...n.children].forEach((E,v)=>{E.className=v<a.i?"done":v===a.i?"now":"",E.style.setProperty("--time",`${f}s`)}),a.picture!==y&&(s.innerHTML=`<svg viewBox="0 0 480 400">${y()}</svg>`),a.picture=y,r.children[0].textContent=g,r.children[1].textContent=_,r.children[2].textContent=p,r.children[3].innerHTML=m.map(([E,v])=>`<div><dt>${E}</dt><dd>${v}</dd></div>`).join(""),r.classList.remove("on"),r.offsetWidth,r.classList.add("on")}function l(){let{done:f}=a;a=null,e.classList.remove("on"),f()}function c(f,g){if(a={list:S_[f],i:0,done:g},t)return l();n.innerHTML=a.list.map(()=>"<i></i>").join(""),o(),e.classList.add("on")}function h(){return a?(++a.i<a.list.length?o():l(),!0):!1}function d(){a=null,e.classList.remove("on")}function u(f){a&&(a.left-=f)<=0&&h()}return{play:c,skip:h,stop:d,frame:u}}var St,Je,Pi,ke,Wh,fi,La,S_,If=ze(()=>{St={ivory:"#f1e9d8",gold:"#e2b566",blue:"#7d9cf0",deep:"#1a2646",mid:"#2c3d6e",pink:"#d9578f",rose:"#a83468",green:"#2f9c7e",skin:"#c08a62",dark:"#0b1022"},Je=i=>Math.round(i*10)/10,Pi=(i,t)=>Array.from({length:i},(e,n)=>t(n)).join(""),ke=i=>`style="--d:${Je(i*100)/100}s"`,Wh=(i,t,e,n,s,r="")=>`<circle class="pop" ${ke(s)} cx="${Je(i)}" cy="${Je(t)}" r="${e}" fill="${n}" ${r}/>`,fi=(i,t,e,n=2,s="")=>`<path class="draw" ${ke(e)} pathLength="1" d="${i}" fill="none" stroke="${t}" stroke-width="${n}" stroke-linecap="round" stroke-linejoin="round" ${s}/>`;La=i=>i(-1)+i(1);S_={home:[[9,"Bharatanatyam","I started dancing at five.","I completed my arangetram, and today I am a professional dancer. It taught me discipline, balance and resilience.",[["17","years of practice"]],p_],[7.5,"Reading","I am a voracious reader.","I truly enjoy dystopian novels and Sarah J. Maas.",[],m_],[7,"Squash","On court, I read the shot, then move.","",[],g_],[10,"Model United Nations","I learned to chair a room full of opinions.","I chaired UNGA, UNHRC and UNSC committees, and was Secretary General of VVMUN 2022.",[["40+","conferences"],["2,000+","students trained"],["250","delegates led"]],A_],[8.5,"Student Body President","My school elected me to lead.","Emerald Valley Public School, Salem.",[["2,000+","students"]],__]],story:[[6.5,"How I was drawn to AI","In sixth grade, we were asked to draw the solar system. I built one.","",[],Cf],[6.5,"How I was drawn to AI","\u201CYou think beyond conventional boundaries; you will be a leader one day.\u201D","My teacher",[],Cf],[7,"How I was drawn to AI","At my parents' office, I saw how small money decisions change people's lives.","",[],x_],[7,"How I was drawn to AI","I wanted solutions that could reach everyone. That is what drew me to AI.","",[],v_]],lead:[[8.5,"Cybersecurity club","At PSG, I co\u2011directed The Eye.","We ran four events and a three-day workshop on decryption and capture the flag.",[["7","teams"],["40","people"],["250","workshop participants"]],y_]]}});function Lf(i,t,e){let n=new cs;n.background=new ne("#05070f");let s=new Ke(32,1,.1,300),r=wf.split(";").map(st=>{let ot=0,dt=0;return st.split(" ").map(qt=>{let[Ft,Wt]=qt.split(",");return ot+=parseInt(Ft,36),dt+=parseInt(Wt,36),[ot/100,dt/100]})}),a=(st,ot,dt,qt,Ft)=>{let Wt=document.createElement("canvas");Wt.width=st,Wt.height=ot;let Yt=Wt.getContext("2d"),et=st/Ft;Yt.fillRect(0,0,st,ot),Yt.fillStyle="#fff",Yt.beginPath();for(let gt of r){let yt=[gt[0][0]];for(let Jt=1;Jt<gt.length;Jt++)yt.push(gt[Jt][0]+360*Math.round((yt[Jt-1]-gt[Jt][0])/360));let _t=Math.abs(yt[0]-yt[yt.length-1])>90;for(let Jt of _t?[0]:[-360,0,360])gt.forEach(([,Ot],Qt)=>Yt[Qt?"lineTo":"moveTo"]((yt[Qt]+Jt-dt)*et,(qt-Ot)*et)),_t&&(Yt.lineTo((180-dt)*et,(qt+90)*et),Yt.lineTo((-180-dt)*et,(qt+90)*et)),Yt.closePath()}Yt.fill("evenodd");let At=new hs(Wt);return At.generateMipmaps=!1,At.minFilter=$e,At},o=st=>new I(st.lon-st.size/2,st.lat+st.size/2,st.size),l=st=>a(1536,1536,st.lon-st.size/2,st.lat+st.size/2,st.size),c=new Fe({uniforms:{world:{value:a(4096,2048,-180,90,360)},a:{value:l(Pa[0])},b:{value:l(Pa[1])},boxA:{value:o(Pa[0])},boxB:{value:o(Pa[1])}},vertexShader:"varying vec3 n;varying vec3 v;varying vec3 p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=position;n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform sampler2D world;uniform sampler2D a;uniform sampler2D b;uniform vec3 boxA;uniform vec3 boxB;varying vec3 n;varying vec3 v;varying vec3 p;
      float land(sampler2D t,vec3 k,vec2 g,float old){vec2 u=vec2(g.x-k.x,k.y-g.y)/k.z;if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return old;return texture2D(t,vec2(u.x,1.-u.y)).r;}
      void main(){vec3 d=normalize(p);vec2 g=vec2(degrees(atan(d.x,d.z)),degrees(asin(clamp(d.y,-1.,1.))));
        float k=texture2D(world,vec2((g.x+180.)/360.,(g.y+90.)/180.)).r;k=land(a,boxA,g,k);k=land(b,boxB,g,k);
        float up=max(dot(n,v),0.);float light=.62+.38*max(dot(n,normalize(vec3(-.45,.6,.66))),0.);
        vec3 c=mix(vec3(.0045,.0085,.021),vec3(.021,.034,.066),smoothstep(.3,.7,k))*light;
        gl_FragColor=vec4(c+vec3(.05,.14,.42)*pow(1.-up,3.4),1.);}`});n.add(new He(new Ei(Sn*.998,128,96),c));let h=new Fe({side:Ze,transparent:!0,depthWrite:!1,blending:ms,vertexShader:"varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),3.2);gl_FragColor=vec4(vec3(.03,.2,.74)*k*.6,k);}"});n.add(new He(new Ei(Sn*1.12,64,48),h));let d=[];for(let st of r)for(let ot=1;ot<st.length;ot++)Math.abs(st[ot][0]-st[ot-1][0])<90&&d.push(pr(st[ot-1][1],st[ot-1][0],Sn*1.0005),pr(st[ot][1],st[ot][0],Sn*1.0005));n.add(new ki(new Ce().setFromPoints(d),new Si({color:"#7f9fd0",transparent:!0,opacity:.5})));let u=(st,ot,dt,qt)=>{let Ft=pr(Da[st].lat,Da[st].lon,1),Wt=pr(Da[ot].lat,Da[ot].lon,1),Yt=Ft.angleTo(Wt),et=[];for(let gt=0;gt<=120;gt++){let yt=gt/120,_t=Ft.clone().multiplyScalar(Math.sin((1-yt)*Yt)).addScaledVector(Wt,Math.sin(yt*Yt)).divideScalar(Math.sin(Yt));_t.multiplyScalar(Sn*(1.002+dt*Math.sin(yt*Math.PI))),et.push(_t.x,_t.y,_t.z)}let At=new ac(new fr().setPositions(et),new $i({color:qt,linewidth:2.2}));return At.frustumCulled=!1,At.userData={drawn:0,want:0,pts:et},n.add(At),At},f={psg:u("salem","psg",.004,"#e2b566"),uni:u("psg","uni",.16,"#e2b566")},g=new jn;{let st=new Oe({color:"#f3ead6"}),ot=new Oe({color:"#c9b48a"}),dt=(Yt,et,At)=>{let gt=new Mi(Yt.map(([_t,Jt])=>new rt(_t,Jt))),yt=new He(new Hi(gt,{depth:.03,bevelEnabled:!1}),et);return yt.rotation.x=Math.PI/2,yt.position.y=At,g.add(yt),yt},qt=[[0,-1],[.05,-.92],[.1,-.6],[.125,-.2],[.125,.5],[.1,.78],[.05,.95],[0,1]].map(([Yt,et])=>new rt(Yt,et)),Ft=new He(new Kr(qt,20),st);Ft.rotation.x=Math.PI/2,g.add(Ft),dt([[0,.34],[.98,-.3],[.98,-.46],[0,-.14],[-.98,-.46],[-.98,-.3]],ot,.01),dt([[0,-.62],[.4,-.88],[.4,-1],[0,-.9],[-.4,-1],[-.4,-.88]],ot,.05);let Wt=dt([[.1,-.58],[.42,-.94],[.42,-1.04],[.1,-.96]],st,0);Wt.rotation.set(Math.PI/2,-Math.PI/2,0),Wt.position.x=.015}g.visible=!1,n.add(g);let _=new I,p=new I,m=new I,y=new Se;function E(st){let{pts:ot}=f.uni.userData,dt=Ss(st,0,1)*120,qt=Math.min(119,Math.floor(dt)),Ft=_.fromArray(ot,qt*3).clone();_.fromArray(ot,qt*3+3),g.position.copy(Ft).lerp(_,dt-qt),_.sub(Ft).normalize(),p.copy(g.position).normalize().add(m.copy(s.position).sub(g.position).normalize()),m.crossVectors(p,_).normalize(),p.crossVectors(_,m),g.quaternion.setFromRotationMatrix(y.makeBasis(m,p,_));let Wt=L()?25:19;g.scale.setScalar(Wt*g.position.distanceTo(s.position)*2*Math.tan(16*Li)/b*Ss(Math.min(st,1-st)*14,0,1)),g.visible=g.scale.x>1e-4}let v=Object.entries(Da).map(([st,ot])=>{let dt=document.createElement("div");return dt.className=`pin ${st} ${ot.side}`,dt.setAttribute("aria-hidden","true"),dt.innerHTML="<i></i><span></span>",dt.lastChild.textContent=ot.name,i.append(dt),{id:st,el:dt,pos:pr(ot.lat,ot.lon),on:!1}}),C=Rf(i,e),M={home:"salem",story:"salem",lead:"psg"},A=1,b=1,L=()=>A>640,R=()=>L()?[Math.min(210,A*.16),0]:[0,b*.21],B=st=>{let ot=Math.min(1,s.aspect*(z==="name"?1:L()?.68:1));return Sn/Math.sin(Math.atan(Math.tan(16*Li)*st*ot))},H={start:()=>({lat:11.4,lon:77.9,d:13.4,x:0,y:0}),name:()=>({lat:37,lon:78.15,d:B(.86),x:0,y:0}),home:()=>({lat:11.66,lon:78.15,d:L()?13.2:13.8,x:R()[0],y:R()[1]}),story:()=>H.home(),lead:()=>H.psg(),psg:()=>({lat:11.1,lon:77.6,d:L()?13.2:13.8,x:R()[0],y:R()[1]}),uni:()=>({lat:40.81,lon:-73.96,d:L()?13.6:14.4,x:R()[0],y:R()[1]}),me:()=>({lat:38,lon:8,d:B(L()?.76:.56),x:R()[0],y:L()?b*.04:R()[1]}),dive:()=>({lat:40.81,lon:-73.96,d:10.5,x:0,y:0})},F={start:["salem"],name:["salem"],home:["salem"],story:["salem"],lead:["psg"],psg:["salem","psg"],uni:["uni"],me:["salem","uni"],dive:[]},z="start",V=null,Y=null,W={lat:0,lon:0};function ct(st,ot){let dt=z in M&&M[z]===M[st]&&!Y;Q(st,()=>C.play(st,ot)),(dt||st==="lead"&&z==="psg")&&(Y.t=.98)}function Q(st,ot){C.stop();let dt={...V,lat:V.lat+W.lat,lon:V.lon+W.lon};W.lat=W.lon=0,z=st;let qt=Math.hypot(H[st]().lat-dt.lat,H[st]().lon-dt.lon),Ft=st==="uni"&&qt>90,Wt=Ft?6:st==="name"?2.6:st==="dive"?1.5:Ss(1.6+qt/55,1.8,4);Y={t:e?1:0,time:Wt,from:dt,far:qt,done:ot,flight:Ft},vt=0,f.psg.userData.want=st==="psg"||st==="uni"||st==="me"?1:0,f.uni.userData.want=st==="uni"||st==="me"||st==="dive"?1:0}function at(st,ot){A=st,b=ot,s.aspect=A/b,Y||(V=H[z]())}let vt=0,Nt=new I;function se(st){if(Y){Y.t=Math.min(1,Y.t+st/Y.time);let dt=Pf(Y.t),qt=H[z](),{from:Ft}=Y;V={};for(let Yt of["lat","lon","x","y"])V[Yt]=qh(Ft[Yt],qt[Yt],dt);let Wt=z==="name"||z==="dive"?0:Ss(Y.far/90,0,1);V.d=Sn+Math.exp(qh(Math.log(Ft.d-Sn),Math.log(qt.d-Sn),dt)),V.d=qh(V.d,Math.max(V.d,B(.7)),Wt*Math.sin(dt*Math.PI)**.8),V.lat+=Wt*14*Math.sin(dt*Math.PI)}let ot=Ss(V.lat+W.lat,-75,80);s.position.copy(pr(ot,V.lon+W.lon,V.d)),s.setViewOffset(A,b,V.x,V.y,A,b),s.lookAt(0,0,0),s.updateMatrixWorld(),C.frame(st),g.visible=!1;for(let dt of Object.values(f)){let qt=dt.userData,Ft=dt===f.uni?.3:.8;Y?.flight&&dt===f.uni?(qt.drawn=Ss((Pf(Y.t)-.04)/.94,0,1),E(qt.drawn)):qt.drawn=e?qt.want:qt.want?Math.min(1,qt.drawn+st*Ft):Math.max(0,qt.drawn-st*3),dt.visible=qt.drawn>.005,dt.geometry.instanceCount=Math.max(1,Math.round(120*qt.drawn))}z==="me"&&!Y&&(vt=e?.42:(vt+st/9)%1.12,E(vt));for(let dt of v){Nt.copy(dt.pos);let qt=Nt.dot(s.position)>Sn*Sn;Nt.project(s),dt.id==="salem"&&(dt.el.className=dt.el.className.replace(/left|right/,z==="me"?"left":"right")),dt.el.classList.toggle("on",qt&&F[z].includes(dt.id)),dt.el.style.transform=`translate(${(Nt.x+1)/2*A}px,${(1-Nt.y)/2*b}px)`}if(Y?.t===1){let{done:dt}=Y;Y=null,dt?.()}}function nt(st,ot){if(Y)return;let dt=(V.d-Sn)*2*Math.tan(16*Li)/b/Sn/Li;W.lon-=st*dt,W.lat=Ss(W.lat+ot*dt,-30,30)}function Rt(){return M[z]?Y?(Y.t=Math.max(Y.t,.9),!0):C.skip():!1}return{scene:n,camera:s,to:Q,show:ct,skip:Rt,resize:at,frame:se,turn:nt,hide:()=>{C.stop(),v.forEach(st=>st.el.classList.remove("on"))}}}var Sn,Li,pr,Da,Pf,Ss,qh,Df=ze(()=>{vn();Ef();Gh();nc();Tf();If();Sn=10,Li=Math.PI/180,pr=(i,t,e=Sn)=>new I(Math.cos(i*Li)*Math.sin(t*Li),Math.sin(i*Li),Math.cos(i*Li)*Math.cos(t*Li)).multiplyScalar(e),Da={salem:{name:"Salem, Tamil Nadu",lat:11.66,lon:78.15,side:"right"},psg:{name:"PSG Tech, Coimbatore",lat:11.02,lon:77,side:"left"},uni:{name:"Columbia, New York",lat:40.81,lon:-73.96,side:"right"}},Pf=i=>i*i*(3-2*i),Ss=An.clamp,qh=An.lerp});var M_=Nf(()=>{vn();cf();df();ff();gf();_f();Df();var Ln=document.getElementById("city"),Hn=document.getElementById("scene"),lc=document.getElementById("panel"),Uf=document.getElementById("panel-body"),Zi=matchMedia("(prefers-reduced-motion: reduce)").matches,Dn;try{Dn=new ql({canvas:Hn,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat")}Dn&&b_();function b_(){let i={cyan:"#5fe7ff",pink:"#ff5fb4",amber:"#ffbf47",green:"#5dffa8",violet:"#a88bff",red:"#ff6b5e",white:"#f2f5ff"},t=new cs;t.background=new ne("#05070f"),t.fog=new Lr("#05070f",75,150);let e=new Ke(32,1,1,400);Dn.shadowMap.enabled=!0,Dn.shadowMap.type=ps,Dn.toneMapping=As,Dn.toneMappingExposure=1.4,t.add(new ia("#9fb0ff","#2a1a3a",1.5));let n=new ra("#b9c8ff",2.1);n.position.set(12,30,16),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n);let s=Math.PI/2,r=new zi(1,1,1),a=new Map,o=(w,O=.75,k=.1)=>{let U=w+O+"/"+k;return a.has(U)||a.set(U,new Qn({color:w,roughness:O,metalness:k})),a.get(U)},l=(w,O=1.6)=>{let k="g"+w+O;return a.has(k)||a.set(k,new Oe({color:new ne(w).multiplyScalar(O)})),a.get(k)},c=(w,O,k,U,G,X,$=!0)=>{let ut=new He(O,k);return ut.position.set(U,G,X),ut.castShadow=ut.receiveShadow=$,w.add(ut),ut},h=(w,O,k,U,G,X=0,$=0,ut=0)=>{let wt=c(w,r,G,X,$+k/2,ut,!G.isMeshBasicMaterial);return wt.scale.set(O,k,U),wt},d=(w,O,k,U,G,X,$,ut,wt=24)=>c(w,new us(O,k,U,wt),G,X,$+U/2,ut,!G.isMeshBasicMaterial),u=(w,O,k,U,G,X)=>c(w,new Ei(O,14,10),k,U,G,X,!1),f=(w,O=0,k=0,U=0,G=0)=>{let X=new jn;return X.position.set(O,k,U),X.rotation.y=G,w.add(X),X},g=(w,O)=>[0,s].forEach(k=>O(f(w,0,0,0,k))),_=(w,O,k)=>{let U=document.createElement("canvas");U.width=w,U.height=O,k(U.getContext("2d"),w,O);let G=new hs(U);return G.colorSpace=pn,G.anisotropy=8,G},p=7,m=()=>((p=p*16807%2147483647)-1)/2147483646,y=(w,O,k,U)=>{let G=X=>_(w*32,O*32,($,ut,wt)=>{$.fillStyle=X?"#000":k,$.fillRect(0,0,ut,wt);for(let Mt=0;Mt<O;Mt++)for(let me=0;me<w;me++){let de=(me*7+Mt*13+me*Mt*3)%10<4;$.fillStyle=X?de?U[(me+Mt*2)%U.length]:"#000":"#0a0e1d",$.fillRect(me*32+8,Mt*32+8,16,17)}});return new Qn({map:G(!1),emissiveMap:G(!0),emissive:"#ffffff",emissiveIntensity:.9,roughness:.7})},E=(w,O,k,U,G,X,$,ut,wt="#0b0f22")=>{let Mt=_(U*128,G*128,(de,Ye,Un)=>{de.fillStyle=wt,de.fillRect(0,0,Ye,Un),de.strokeStyle=k,de.lineWidth=9,de.strokeRect(12,12,Ye-24,Un-24),de.textAlign="center",de.textBaseline="middle";let Zn=(Un-44)/O.length;O.forEach((bs,cc)=>{let Ua=Zn*.8,Na=()=>de.font=`700 ${Ua}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;for(Na();de.measureText(bs).width>Ye-64;)Ua*=.95,Na();let mr=22+Zn*(cc+.53);de.shadowColor=k,de.shadowBlur=22,de.fillStyle=k,de.fillText(bs,Ye/2,mr),de.shadowBlur=0,de.globalAlpha=.55,de.fillStyle="#fff",de.fillText(bs,Ye/2,mr),de.globalAlpha=1})}),me=f(w,X,$,ut);c(me,r,o("#1b2140",.5,.5),0,0,-.09).scale.set(U+.14,G+.14,.16),c(me,new gn(U,G),new Oe({map:Mt,toneMapped:!1}),0,0,.005,!1)},v=(w,O,k,U,G,X,$)=>g(w,ut=>E(ut,O,k,U,G,0,X,$+.2)),C=(w,O,k,U,G)=>{let X=l(G,1.5);h(w,O,.07,.07,X,0,U,k/2),h(w,O,.07,.07,X,0,U,-k/2),h(w,.07,.07,k,X,O/2,U,0),h(w,.07,.07,k,X,-O/2,U,0)},M=[],A=[-8,0,8],b=[-12,-4,4,12],L=f(t);h(L,28,3.3,28,o("#1a2140",.9),0,-3.4,0),C(L,28.05,28.05,-.2,i.cyan);let R=_(2048,2048,(w,O)=>{let k=O/28,U=X=>(X+14)*k,G=(X,$,ut,wt,Mt)=>{w.fillStyle=Mt,w.fillRect(U(X-ut/2),U($-wt/2),ut*k,wt*k)};G(0,0,28,28,"#0f1322");for(let X of b)for(let $=-13.6;$<14;$+=.9)G($,X,.45,.07,"#e9b63c"),G(X,$,.07,.45,"#e9b63c");for(let X of b)for(let $ of b)G(X,$,2,2,"#0f1322");for(let X of b)for(let $ of b)for(let ut of[-1.28,1.28])for(let wt=-2;wt<=2;wt++)G(X+wt*.38,$+ut,.2,.44,"#c9d2ea"),G(X+ut,$+wt*.38,.44,.2,"#c9d2ea");for(let X of A)for(let $ of A){let ut=!X&&!$;G(X,$,5.7,5.7,"#39446f"),G(X,$,5.5,5.5,ut?"#164533":"#171d36"),w.strokeStyle=ut?"#2f9d6b":"#31598c",w.lineWidth=4;for(let wt=0;wt<4;wt++)for(let Mt of[-1,1])w.beginPath(),w.moveTo(U(X+Mt*2.6),U($-2.1+wt*1.4)),w.lineTo(U(X+Mt*2.1),U($-2.1+wt*1.4)),w.lineTo(U(X+Mt*1.7),U($-1.7+wt*1.4)),w.stroke(),w.beginPath(),w.moveTo(U(X-2.1+wt*1.4),U($+Mt*2.6)),w.lineTo(U(X-2.1+wt*1.4),U($+Mt*2.1)),w.lineTo(U(X-1.7+wt*1.4),U($+Mt*1.7)),w.stroke()}}),B=c(L,new gn(27.9,27.9),new Qn({map:R,roughness:.6,metalness:.15}),0,-.09,0);B.rotation.x=-s,B.castShadow=!1;let H=c(t,new gn(400,400),new Qn({color:"#0a1a34",roughness:.4,metalness:.5}),0,-3.3,0,!1);H.rotation.x=-s;let F=[y(6,14,"#141b38",["#ffd89a","#8fd8ff"]),y(4,12,"#181636",["#c9b2ff","#ffd89a"]),y(8,16,"#101c34",["#8fd8ff","#dff2ff"])];F.forEach(w=>w.emissiveIntensity=.42);for(let w=0;w<62;w++){let O=w%2,k=-58+Math.floor(w/2)/30*74+m()*2,U=-25-m()*26,G=2.4+m()*2.6,X=4+m()*m()*17,$=O?U:k,ut=O?k:U;if(ut<-13&&$>-1&&$<9&&ut>-40)continue;let wt=h(t,G,X,G,F[w%3],$,-3.3,ut);wt.castShadow=wt.receiveShadow=!1,w%5===0&&(h(t,G*.55,X*.28,G*.55,F[(w+1)%3],$,X-3.3,ut).castShadow=!1,u(t,.13,l(i.red,1.8),$,X*1.28-3.1,ut))}let z=f(t,4,0,-14),V=o("#8c7a6d",.9);h(z,2.3,.35,34,o("#3a4166"),0,-.45,-17);for(let w of[-1.15,1.15])h(z,.06,.06,34,l(i.cyan,1.2),w,-.08,-17);for(let w of[-6.5,-20.5]){for(let O of[-1.35,0,1.35])h(z,.5,9.2,.9,V,O,-3.3,w);h(z,3.5,1.5,1,V,0,5.3,w),h(z,3.8,.3,1.3,o("#a39182",.9),0,6.8,w);for(let O of[-.68,.68]){let k=c(z,new us(.44,.44,.94,3),V,O,5.28,w);k.rotation.x=s}}let Y=w=>{let O=-w;return O<6.5?7*Math.pow(O/6.5,1.6):O<20.5?.7+6.3*Math.pow((O-13.5)/7,2):7*Math.pow(Math.max(0,1-(O-20.5)/13.5),1.5)},W=[];for(let w of[-1.2,1.2]){let O=[];for(let k=0;k>=-34;k-=.5)O.push(new I(w,Y(k),k)),k%1===0&&W.push(new I(w,-.1,k),new I(w,Y(k),k));c(z,new Zr(new Qs(O),90,.055,6),l(i.cyan,1.4),0,0,0,!1)}z.add(new ki(new Ce().setFromPoints(W),new Si({color:"#7fb4ff",transparent:!0,opacity:.4})));let ct=Array.from({length:10},(w,O)=>u(z,.13,l(O%2?i.pink:i.white,2.2),0,0,0));M.push(w=>ct.forEach((O,k)=>{let U=(w*.07+k/10)%1,G=-34*(k%2?U:1-U);O.position.set(k%2?1.2:-1.2,Y(G),G)})),Dn.localClippingEnabled=!0,[0,s].forEach((w,O)=>{let k=f(t,0,0,0,w);h(k,26.8,1.75,.06,o("#070a16"),0,-2.75,14.01),h(k,26.8,.06,.1,l(i.amber,1.2),0,-.98,14.03),h(k,26.8,.05,.1,l(i.cyan,1),0,-2.78,14.03);let U=O?new I(0,0,1):new I(1,0,0),G=[new cn(U,13.3),new cn(U.clone().negate(),13.3)],X=new Qn({color:"#b8c2dc",roughness:.35,metalness:.6,clippingPlanes:G}),$=new Oe({clippingPlanes:G,map:_(512,128,wt=>{wt.fillStyle="#9aa6c6",wt.fillRect(0,0,512,128),wt.fillStyle="#ffe7b5";for(let Mt=0;Mt<4;Mt++)wt.fillRect(24+Mt*122,20,88,52);wt.fillStyle="#2f6bff",wt.fillRect(0,88,512,16)})}),ut=f(k);for(let wt=0;wt<4;wt++)h(ut,4.3,1.15,.3,X,wt*4.5,-2.6,14.1),c(ut,new gn(4.2,1.05),$,wt*4.5,-2.02,14.27,!1);M.push(wt=>ut.position.x=(wt*5.5+O*21)%52-34),["A","I"].forEach((wt,Mt)=>c(k,new Js(.36,28),new Oe({map:_(128,128,me=>{me.fillStyle=Mt?"#ff5fb4":"#2f7bff",me.fillRect(0,0,128,128),me.fillStyle="#fff",me.font="700 88px 'Helvetica Neue', Arial, sans-serif",me.textAlign="center",me.textBaseline="middle",me.fillText(wt,64,70)})}),-.45+Mt*.9,-.57,14.05,!1))});let Q={},at=(w,O,k,U,G)=>{let X=f(t,O,0,k);G(X);let $=c(X,r,new Oe({visible:!1}),0,U/2,0,!1);$.scale.set(5.8,U,5.8),$.userData.stop=w;let ut=c(X,new Zs(4,4.2,4,1,Math.PI/4),new Oe({color:i.cyan,transparent:!0,opacity:0}),0,.03,0,!1);ut.rotation.x=-s,Q[w]={g:X,hit:$,ring:ut,height:U,lift:0}},vt=(w,O,k,U,G,X,$)=>{for(let ut=0;ut<O;ut++){let wt=-k/2+k*ut/(O-1);d(w,.16,.19,U,$,wt,G,X,14),h(w,.46,.12,.46,$,wt,G+U,X)}},Nt=(w,O,k,U,G,X,$)=>{let ut=_(2048,96,(Mt,me,de)=>{Mt.fillStyle="#05070f",Mt.fillRect(0,0,me,de),Mt.fillStyle=k,Mt.font="700 62px 'Segoe UI', Arial, sans-serif",Mt.textBaseline="middle";let Ye=Mt.measureText(O).width;Mt.save(),Mt.scale(me/Ye,1),Mt.fillText(O,0,de/2+4),Mt.restore()});ut.wrapS=ls,ut.repeat.x=.34;let wt=new Oe({map:ut,toneMapped:!1});g(w,Mt=>c(Mt,new gn(U,G),wt,0,X,$,!1)),M.push(Mt=>ut.offset.x=Mt*.035%1)},se=(w,O,k,U,G)=>{for(let X of[-.32,.32])for(let $ of[-.32,.32])h(w,.07,.6,.07,o("#59648f"),O+X,k,U+$);d(w,.52,.52,.8,o("#96603c",.9),O,k+.6,U,16),d(w,.02,.6,.42,o("#5b3a26",.9),O,k+1.4,U,16),c(w,new wi(.54,.035,6,28),l(G,1.8),O,k+1,U,!1).rotation.x=s};at("skills",-8,-8,13,w=>{let O=y(6,10,"#2a335f",["#ffe0a3",i.cyan,"#dff6ff"]);h(w,5.1,.4,5.1,o("#3a4577"),0,-.05,0),[[4.5,2.7,.35],[3.7,3.7,3.05],[2.8,2.2,6.75],[1.9,1.3,8.95]].forEach(([G,X,$],ut)=>{h(w,G,X,G,O,0,$,0),C(w,G+.05,G+.05,$+X,ut%2?i.violet:i.cyan)}),d(w,.3,.75,.9,o("#aab6dd",.3,.8),0,10.25,0,8),d(w,.04,.12,2.2,o("#aab6dd",.3,.8),0,11.1,0,8),u(w,.14,l(i.red,2.4),0,13.3,0),v(w,["SKILLS"],i.cyan,3.7,1.35,1.95,2.25),Nt(w,"PYTHON   \u25B2   STATISTICS   \u25B2   TIME SERIES   \u25B2   SQL   \u25B2   MACHINE LEARNING   \u25B2   R   \u25B2   ",i.green,4.5,.46,.8,2.29),g(w,G=>{h(G,3.2,2.8,.12,o("#070b1a"),0,3.5,1.88);let X=4.2;for(let $=0;$<9;$++){let ut=(m()-.4)*.85,wt=Math.max(.12,Math.abs(ut)),Mt=ut>0?i.green:i.red,me=An.clamp(Math.min(X,X+ut),3.75,5.4);h(G,.19,wt,.05,l(Mt,1.5),-1.32+$*.33,me,1.97),h(G,.045,wt+.36,.04,l(Mt,1.2),-1.32+$*.33,me-.18,1.96),X=An.clamp(X+ut,3.9,5.5)}});let k=f(w,2.45,.35,2.45,Math.PI/4),U=o("#c08a3e",.3,.8);h(k,.4,.42,.95,U,0,.25,0),h(k,.32,.32,.34,U,0,.3,.6);for(let G of[-.13,.13]){for(let X of[-.34,.34])h(k,.11,.28,.11,U,G,0,X);h(k,.05,.2,.05,l(i.white,1.3),G*1.5,.6,.66),h(k,.06,.05,.02,l(i.red,2.2),G*.7,.48,.78)}}),at("vault",8,0,6.4,w=>{let O=o("#aab3d3",.65);h(w,5.3,.2,5.3,O,0,-.05,0),h(w,5,.2,5,O,0,.15,0),h(w,3.5,3,3.5,o("#46517f",.6),0,.35,0),h(w,4.9,.55,4.9,O,0,3.35,0),h(w,5.1,.16,5.1,o("#cbd3ec",.6),0,3.9,0),C(w,5.12,5.12,4.08,i.amber),h(w,4.7,1,4.7,O,0,4.06,0),g(w,k=>{vt(k,6,4.3,2.85,.35,2.15,O);let U=new Mi([[-2.5,0],[2.5,0],[0,1.15]].map($=>new rt(...$)));c(k,new Hi(U,{depth:4.9,bevelEnabled:!1}),O,0,5.05,-2.45);for(let $ of[-1,1]){let ut=h(k,2.76,.07,.07,l(i.amber,1.5),$*1.25,5.59,2.47);ut.rotation.z=-$*Math.atan(1.15/2.5)}[.3,.42,.62,.42,.3].forEach(($,ut)=>{let wt=-1.1+ut*.55;h(k,.16,$,.12,o("#eef2ff",.6),wt,5.1,2.48),u(k,.075,o("#eef2ff",.6),wt,5.17+$,2.5)});let G=d(k,.92,.92,.25,o("#c3cbe6",.25,.85),0,0,1.85,40);G.rotation.x=s,G.position.y=1.75,c(k,new wi(.98,.055,8,44),l(i.amber,1.7),0,1.75,1.98,!1);let X=f(k,0,1.75,2.05);for(let $=0;$<3;$++){let ut=c(X,r,o("#3b4570",.3,.8),0,0,0);ut.scale.set(1.1,.1,.08),ut.rotation.z=$*Math.PI/3}M.push($=>X.rotation.z=Math.sin($*.5)*1.6)}),v(w,["DATA PRIVACY"],i.amber,4.2,.82,4.57,2.32),Nt(w,"0110 1001 0011 1010 0101 1100 1001 0110 0011 1101 0100 1011 ",i.amber,4.86,.34,3.62,2.47)}),at("mint",8,-8,8.6,w=>{h(w,5.1,.4,5.1,o("#4a3a6a"),0,-.05,0),h(w,3.9,6.2,3.9,y(5,7,"#2c2148",["#ffd9a0",i.pink]),0,.35,0),C(w,3.95,3.95,6.55,i.pink);let O=[["INFORM","#1450ff","#ffffff"],["PERSUADE","#ff2f7e","#fff3c4"],["ENTERTAIN","#ffb300","#33104a"]].map(([G,X,$])=>new Oe({color:"#d5d5dd",map:_(512,192,(ut,wt,Mt)=>{ut.fillStyle=X,ut.fillRect(0,0,wt,Mt),ut.fillStyle=$,ut.font="800 84px 'Segoe UI', Arial, sans-serif",ut.textAlign="center",ut.textBaseline="middle",ut.fillText(G,wt/2,82,wt-40),ut.font="600 30px 'Segoe UI', Arial, sans-serif",ut.fillText("> write a prompt to "+G.toLowerCase(),wt/2,152,wt-40)})})),k=[];g(w,G=>{[2.75,1.45].forEach((X,$)=>{h(G,3.7,1.24,.14,o("#0a0d1c"),0,X-.62,2),k.push([c(G,new gn(3.55,1.1),O[$],0,X,2.09,!1),$])}),h(G,3.7,1.24,.14,o("#0a0d1c"),0,5.18,2),k.push([c(G,new gn(3.55,1.1),O[2],0,5.8,2.09,!1),2])}),M.push(G=>k.forEach(([X,$])=>X.material=O[(Math.floor(G/2.6)+$)%3])),v(w,["MINT"],i.pink,3.9,1.1,4.3,1.95),d(w,.05,.07,2.1,o("#aab6dd",.3,.8),0,6.55,0,8);let U=c(w,new $s(.46,1),new Qn({color:"#ffffff",emissive:i.pink,emissiveIntensity:.7,roughness:.15,metalness:.5,flatShading:!0}),0,8,0,!1);M.push(G=>{U.position.y=7.75+Math.cos(G*.45)*.65,U.rotation.y=G})}),at("library",0,-8,6.6,w=>{let O=o("#b9c3cf",.7);h(w,5.3,.2,5.3,O,0,-.05,0),h(w,5,.2,5,O,0,.15,0),h(w,3.7,2.1,3.7,o("#3d5f62"),0,.35,0),h(w,4.9,.95,4.9,O,0,2.45,0),C(w,4.95,4.95,3.42,i.green),g(w,G=>{vt(G,5,4.2,1.95,.35,2.15,O);for(let X of[-1.05,0,1.05])h(G,.62,1.15,.08,l("#ffdca6",.95),X,.35,1.88),c(G,new Js(.31,20,0,Math.PI),l("#ffdca6",.95),X,1.5,1.92,!1)}),v(w,["HYNEST"],i.green,4.6,.75,2.93,2.36);let k=f(w,0,3.42,0);["#d9574a","#e8a83c","#3f9c86","#4a6fd1","#8a5bd0"].forEach((G,X)=>{let $=f(k,0,X*.5,0,(X%3-1)*.1);h($,3,.08,2.5,o(G)),h($,3,.08,2.5,o(G),0,.4,0),h($,.1,.46,2.5,o(G),-1.46,0,0),h($,2.8,.32,2.35,o("#efe6d2",.95),.02,.08,0)});for(let G of[-1.75,1.75])for(let X of[-1.5,1.5])d(w,.07,.07,3,o("#8fa0c8",.35,.8),G,3.42,X,10);let U=f(w);h(U,3.8,.22,3.3,o("#5b6a96",.35,.7)),C(U,3.82,3.32,.1,i.green),M.push(G=>{let X=.78+.22*Math.cos(G*.8);k.scale.y=X,U.position.y=3.44+2.5*X});for(let[G,X,$]of[[-1.5,2.72,0],[1.6,2.72,0]]){let ut=f(w,G,.1,X,$),wt=o("#d3dbe6",.4,.4);h(ut,.42,.18,.55,o("#76839f")),h(ut,.3,.3,.45,wt,0,.18,-.02),h(ut,.42,.42,.16,o("#c58d3f",.6),0,.36,.16),h(ut,.26,.26,.18,wt,0,.44,.24);for(let Mt of[-.06,.06])h(ut,.05,.05,.02,l(i.green,2.2),Mt,.58,.34)}}),at("market",-8,0,8.8,w=>{h(w,5.1,.4,5.1,o("#4a4157"),0,-.05,0);let O=f(w,0,0,0,Math.PI/4),k=$=>{let ut=new Mi;return ut.moveTo(-2.35-$,1.65+$),ut.lineTo(-.36-$,-2.35),ut.absarc(0,-2.35,.36+$,Math.PI,Math.PI*2,!1),ut.lineTo(2.35+$,1.65+$),ut.closePath(),ut},U=($,ut,wt,Mt)=>{let me=c(O,new Hi(k(wt),{depth:ut,bevelEnabled:!1,curveSegments:14}),Mt,0,$,0,!Mt.isMeshBasicMaterial);me.rotation.x=-s},G=y(4,4,"#a98f78",["#ffd89a","#fff0cf","#ffe7b5"]);for(let $ of[G.map,G.emissiveMap])$.wrapS=$.wrapT=ls,$.repeat.set(.5,.42);let X=o("#cdb79c",.8);U(.35,1.5,.05,X),U(1.85,.12,.14,X),U(1.97,5.6,0,G),U(5.95,.12,.1,X),U(7.57,.22,.12,X),U(7.79,.3,.3,X),U(8.09,.07,.32,l(i.amber,1.4)),U(8.16,.3,.08,X),h(O,2.3,1.2,.9,l("#ffd595",.9),0,.35,2.5),h(O,2.5,.12,1.1,o("#6d5a48"),0,2.72,2.5);for(let $=0;$<7;$++)h(O,.36,.08,.7,o($%2?"#fff1dc":"#2f9d5f"),-1.08+$*.36,1.5,3.15).rotation.x=.4;["#3f9c86","#e8a83c","#8a5bd0","#d9574a"].forEach(($,ut)=>{h(O,.42,.28,.34,o("#8a6239"),-.8+ut*.53,.35,3.12),h(O,.35,.1,.27,o($),-.8+ut*.53,.61,3.12)}),E(O,["CAT-SR"],i.amber,2.7,.95,0,2.24,3.02)}),at("shield",-8,8,8,w=>{let O=o("#6fc0a6",.55,.25),k=o("#4f9683",.6,.25);h(w,5.1,.4,5.1,o("#33506a"),0,-.05,0),h(w,2.7,.5,2.7,o("#a99c88",.9),0,.35,0),d(w,.95,1.2,1.5,o("#bdb09b",.9),0,.85,0,4).rotation.y=Math.PI/4;let U=f(w,0,2.35,0,Math.PI/4);d(U,.42,.78,2.1,O,0,0,0,9);for(let Mt=0;Mt<9;Mt++)h(U,.09,2,.09,k,Math.cos(Mt*.698)*.6,0,Math.sin(Mt*.698)*.6).rotation.set(Math.sin(Mt*.698)*-.16,0,Math.cos(Mt*.698)*.16);h(U,.95,.42,.55,O,0,1.95,0),u(U,.29,O,0,2.66,0).castShadow=!0,h(U,.34,.08,.04,l(i.cyan,2),0,2.66,.27),d(U,.34,.31,.12,k,0,2.83,0,18);for(let Mt=0;Mt<7;Mt++){let me=Mt/6*Math.PI,de=h(U,.05,.42,.05,l(i.cyan,1.4),Math.cos(me)*.42,2.86+Math.sin(me)*.2,0);de.rotation.z=me-s}let G=h(U,.2,1.3,.2,O,.55,2.2,0);G.rotation.z=-.16,d(U,.24,.1,.3,o("#d6a94a",.3,.8),.68,3.45,0,12);let X=c(U,new zr(.19,.6,10),l(i.amber,2),.68,4.02,0,!1);h(U,.42,.68,.1,l("#5fd8ff",.9),-.5,1.35,.42).rotation.set(-.2,.3,.15);let ut=c(w,new $s(2.75,2),new Oe({color:i.cyan,wireframe:!0,transparent:!0,opacity:.16}),0,3.3,0,!1);ut.scale.y=1.32;let wt=[0,1,2].map(()=>c(w,new $r(.16),l(i.red,2.2),0,0,0,!1));M.push(Mt=>{X.scale.set(1,1+Math.sin(Mt*9)*.12,1),ut.rotation.y=Mt*.12,ut.material.opacity=.16+.06*Math.sin(Mt*2),wt.forEach((me,de)=>{let Ye=Mt*.35+de/3,Un=Math.abs(Ye%1-.5),Zn=de*2.1+Math.floor(Ye)*1.3;me.position.set(Math.cos(Zn)*(2.8+Un*3),3.6+Un*2,Math.sin(Zn)*(2.8+Un*3))})}),v(w,["ADAPTIVE DEFENSE"],i.cyan,3.9,.9,.85,2.5)}),at("cinema",0,8,6,w=>{h(w,5.1,.4,5.1,o("#43376f"),0,-.05,0),h(w,4.3,3.3,4.3,o("#3a2d6b"),0,.35,0),h(w,4.6,.22,4.6,o("#251c4c"),0,3.65,0),C(w,4.64,4.64,3.87,i.violet),g(w,X=>{for(let $ of[-.85,0,.85])h(X,.68,1.25,.1,l("#ffd3f0",.85),$,.36,2.17);h(X,3.9,.26,1,o("#5a48a0"),0,1.83,2.55),[i.red,"#4f8dff",i.red].forEach(($,ut)=>h(X,4.62,.07,.07,l($,1.8),0,3.28+ut*.13,2.2)),h(X,4,.06,.05,l(i.red,1.9),0,1.86,3.06);for(let $ of[-1.3,-.43,.43,1.3])h(X,.16,1.5,.1,o("#c9b7f0",.6),$,.36,2.2);for(let $=0;$<12;$++)u(X,.075,l($%2?i.amber:i.pink,2),-1.8+$*.327,1.95,3.08)}),v(w,["FEDHYPERGNN"],i.violet,3.9,.95,2.66,2.15);let O=f(w,2.25,0,2.25,Math.PI/4),k=_(128,768,(X,$,ut)=>{X.fillStyle="#c81f55",X.fillRect(0,0,$,ut),X.strokeStyle="#ffcf5c",X.lineWidth=10,X.strokeRect(8,8,$-16,ut-16),X.fillStyle="#fff3cf",X.font="800 84px 'Segoe UI', Arial, sans-serif",X.textAlign="center",X.textBaseline="middle",["R","A","D","I","O","","C","I","T","Y"].forEach((wt,Mt)=>X.fillText(wt,$/2,58+Mt*74-(Mt>5?32:0)))});h(O,.68,3.75,.2,o("#7a1236"),0,2.4,.25),c(O,new gn(.62,3.65),new Oe({map:k,color:"#e8e0e4"}),0,4.28,.37,!1);let U=f(w,-.7,4.85,-.7,Math.PI/4),G=f(U);c(G,new wi(.85,.09,8,36),l(i.violet,1.7),0,0,0,!1);for(let X=0;X<5;X++)c(G,new wi(.2,.05,6,18),l(i.pink,1.7),Math.cos(X*1.2566)*.48,Math.sin(X*1.2566)*.48,0,!1);M.push(X=>G.rotation.z=X*.6)}),at("work",8,8,4.4,w=>{h(w,5.1,.4,5.1,o("#2b5862"),0,-.05,0);let O=o("#e8f1f4",.6);h(w,4.3,.75,4.3,O,0,.35,0);for(let U=0;U<4;U++){let G=1.35+U*.2;d(w,G+.12,G,.38,O,0,1.15+U*.48,0,44),d(w,G-.05,G-.05,.1,l(i.green,.45),0,1.53+U*.48,0,44)}u(w,.55,new Qn({color:"#c7f7ff",transparent:!0,opacity:.5,roughness:.1}),0,3.05,0),u(w,.2,l(i.cyan,1.4),0,3.2,0);let k=c(w,new wi(1.5,.07,10,56),l(i.green,1.9),0,3.6,0,!1);k.rotation.x=s,M.push(U=>{k.position.y=3.65+Math.sin(U*1.4)*.28,k.scale.setScalar(1+.05*Math.sin(U*2.8))}),v(w,["PROJECTS"],i.green,3.2,.85,.78,2.2)}),at("about",0,0,10,w=>{let O=o("#d9d6cb",.7),k="#9fd4ff",U=(G,X,$,ut)=>{let wt=f(w,G,-.05,X,G+X);wt.scale.setScalar($),d(wt,.07,.13,1.1,o("#7a5a44",.9),0,0,0,8);let Mt=[[0,1.2,0],[-.5,1.65,.2],[.5,1.6,-.15],[.1,1.75,.5],[-.1,1.7,-.5],[-.3,2.2,.05],[.35,2.15,.15],[0,2.6,0]].map(de=>new I(...de));Mt.forEach(de=>u(wt,.13,l(ut,1.3),de.x,de.y,de.z));let me=[];Mt.forEach((de,Ye)=>Mt.forEach((Un,Zn)=>Zn>Ye&&de.distanceTo(Un)<.95&&me.push(de,Un))),wt.add(new ki(new Ce().setFromPoints(me),new Si({color:ut,transparent:!0,opacity:.7})))};for(let[G,X,$]of[[-2.45,2.45,.8],[2.45,-2.45,.8],[-2.45,-2.45,.9]])U(G,X,$,i.green);for(let G=0;G<4;G++)h(w,5.3-G*.32,.17,5.3-G*.32,O,0,-.05+G*.17,0);h(w,3.3,2.3,3.3,o("#c9c5b8",.8),0,.62,0),g(w,G=>{h(G,1,1.5,.05,l("#ffd89a",.9),0,.65,1.66),vt(G,7,3.5,1.95,.63,1.98,O)}),h(w,4.35,.75,4.35,O,0,2.58,0),C(w,4.4,4.4,3.36,k),g(w,G=>E(G,["COLUMBIA UNIVERSITY"],k,4.1,.62,0,2.95,2.36,"#0c2340")),h(w,3.3,.7,3.3,O,0,3.33,0),d(w,1.45,1.55,.75,O,0,4.03,0,8),d(w,1.5,1.5,.08,l(k,1.3),0,4.76,0,40),c(w,new Ei(1.4,36,14,0,Math.PI*2,0,s),o("#a9c3c0",.5,.3),0,4.84,0)});let nt={vault:[["BROAD ST","WALL ST"],["BROAD ST","EXCHANGE PL"]],mint:[["BROADWAY","W 42 ST"],["7 AV","W 42 ST"]],library:[["5 AV","W 42 ST"],["5 AV","W 40 ST"]],skills:[["5 AV","W 34 ST"],["5 AV","W 33 ST"]],market:[["5 AV","E 23 ST"],["BROADWAY","E 23 ST"]],shield:[["LIBERTY ISLAND","NY HARBOR"],["LIBERTY ISLAND","NY HARBOR"]],cinema:[["6 AV","W 50 ST"],["6 AV","W 51 ST"]],work:[["5 AV","E 89 ST"],["5 AV","E 88 ST"]],about:[["BROADWAY","W 116 ST"],["AMSTERDAM AV","W 116 ST"]]},Rt=w=>{let O=.75+w.length*.15,k=_(O*160,80,(U,G,X)=>{U.fillStyle="#0a7a4b",U.fillRect(0,0,G,X),U.strokeStyle=U.fillStyle="#f4fff9",U.lineWidth=3,U.strokeRect(5,5,G-10,X-10),U.font="700 46px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",U.textAlign="center",U.textBaseline="middle",U.fillText(w,G/2,X/2+3,G-26)});return{width:O,face:new Oe({map:k,toneMapped:!1})}},kt={},st=w=>kt[w]||=Rt(w),ot=(w,{width:O,face:k},U)=>{h(w,O+.05,.53,.05,o("#0a5a38"),0,U-.265,.1),c(w,new gn(O,.48),k,0,U,.135,!1)},dt=[];for(let[w,[O,k]]of Object.entries(nt)){let{x:U,z:G}=Q[w].g.position;for(let[X,$,ut,wt]of[[-5.32,2.68,O,!0],[2.68,-5.32,k,!0],[-2.75,2.75,O,!1]]){let Mt=f(t,U+X,0,G+$);d(Mt,.06,.08,3.2,o("#8b95ad",.4,.7),0,-.05,0,10),ot(Mt,st(ut[1]),2.35),ot(f(Mt,0,0,0,s),st(ut[0]),2.92),Mt.userData={size:0,id:w,far:wt},dt.push(Mt)}}let qt=(w,O)=>{let k=w*2,U=(O%(k*4)+k*4)%(k*4),G=Math.floor(U/k),X=U-G*k-w;return[[X,w,s],[w,-X,Math.PI],[-X,-w,-s],[-w,X,0]][G]},Ft=()=>{let w=f(t),O=o("#ffc21a",.35,.2);h(w,.66,.26,1.35,O,0,.1,0),h(w,.56,.26,.68,o("#11182e",.2,.5),0,.36,-.06),h(w,.58,.05,.62,O,0,.62,-.06),h(w,.32,.1,.12,l("#fff3b8",1.3),0,.67,.1),d(w,.09,.09,.13,l(i.cyan,1.7),0,.67,-.16,12);for(let U of[-.22,.22]){h(w,.14,.09,.03,l(i.white,1.8),U,.2,.68),h(w,.14,.08,.03,l(i.red,1.6),U,.2,-.68);for(let G of[-.42,.42])h(w,.12,.22,.26,o("#0a0c16"),U*1.36,-.05,G)}let k=c(w,new Zs(.75,.8,32),new Oe({color:i.cyan,transparent:!0,side:On}),0,.02,0,!1);return k.rotation.x=-s,M.push(U=>{let G=U*.7%1;k.scale.setScalar(.6+G*.9),k.material.opacity=.7*(1-G)}),w},Wt=[[4.5,0,2.2],[4.5,18,2.2],[3.5,5,-1.9],[12.5,0,2.8],[12.5,34,2.8],[12.5,70,2.8],[11.5,20,-2.4],[11.5,60,-2.4]].map(([w,O,k])=>({m:Ft(),r:w,o:O,v:k}));M.push(w=>Wt.forEach(({m:O,r:k,o:U,v:G})=>{let[X,$,ut]=qt(k,w*G+U);O.position.set(X,0,$),O.rotation.y=ut+(G<0?Math.PI:0)}));let Yt=[i.cyan,i.pink].map(w=>{let O=f(t);h(O,.5,.16,.5,o("#dfe5f7",.4,.4)),h(O,.42,.3,.42,o("#c98d4c"),0,-.34,0);for(let k of[-.42,.42])for(let U of[-.42,.42])d(O,.22,.22,.03,l(w,1.1),k,.14,U,16);return O});M.push(w=>Yt.forEach((O,k)=>{let U=w*(k?-.17:.22)+k*2,G=k?6:12;O.position.set(Math.cos(U)*G,8.6+k*2.6+Math.sin(w*1.1+k)*.4,Math.sin(U)*G),O.rotation.y=-U}));let et=new Float32Array(420*3);for(let w=0;w<420;w++){let O=m()*6.283,k=30+m()*70;et.set([Math.cos(O)*k,-18+m()*62,Math.sin(O)*k],w*3)}t.add(new Fr(new Ce().setAttribute("position",new wn(et,3)),new js({color:"#7d92dd",size:.22,transparent:!0,opacity:.75})));let At=6,gt=["home","story","lead"],yt=["home","story","psg","lead","uni","me","vault","mint","library","skills","market","shield","cinema","work","about"],_t=yt.length-1,Jt={home:["","Salem"],story:["","How I was drawn to AI"],psg:["","PSG College of Technology"],lead:["","Leading at PSG"],uni:["","Columbia University"],me:["","About me"],vault:["New York Stock Exchange","Privacy"],mint:["Times Square","Language models"],library:["New York Public Library","Compression"],skills:["Empire State Building","Skills"],market:["Flatiron Building","Recommendation"],shield:["Statue of Liberty","Security"],cinema:["Radio City Music Hall","Private recommendation"],work:["Guggenheim Museum","Projects"],about:["Low Library, Columbia","Contact"]},Ot=w=>document.getElementById(w),Qt=new Yl(e,Hn);Qt.enableDamping=!0,Qt.enablePan=!1,Qt.enableZoom=!1,Qt.minPolarAngle=.75,Qt.minAzimuthAngle=Math.PI/4-.75,Qt.maxAzimuthAngle=Math.PI/4+.75,Hn.style.touchAction="pan-y";let he=new $l(Dn),_e=new Zl(t,e);he.addPass(_e),he.addPass(new ur(new rt(256,256),.32,.55,.9)),he.addPass(new tc);let D=1,Me=1,Zt=-1,pe=!1,ht=null,Te=new rt,Kt=()=>yt[Math.max(At,Zt)],Xt=Lf(Ln,Dn,Zi),T="globe",x=0,q=!1;function ft(){let w=D>640,O=Kt(),k=Q[O],U={to:new I,pos:new I,fov:32,shift:new rt(w?Math.min(210,D*.16):0,w?0:Me*.21)};if(pe&&Zt===_t){let G=Math.max(50,16.5/(Math.tan(An.degToRad(16))*e.aspect));U.to.set(0,2.3,0),U.pos.set(1,.78,1).setLength(G).add(U.to),t.fog.near=G+15,t.fog.far=G+90,w&&(U.shift.x*=.62)}else if(pe){U.to.set(k.g.position.x,k.height*.42,k.g.position.z);let G=O==="skills"?[.42,.72,1]:O==="market"||O==="library"?[.5,.6,1]:[1,.5,1];U.pos.set(...G).setLength((k.height*1.5+13)*(w?1:1.55)).add(U.to)}else{let G=w?Math.max(13.5,k.height*1.55):Math.max(17,k.height*2.3);U.fov=50,U.to.set(k.g.position.x,k.height*.47,k.g.position.z),U.pos.set(.7,0,1).setLength(G).add(U.to).setY(2.7)}return U}let lt=({position:w,userData:O})=>(O.far?!pe&&Zt>=At&&O.id===Kt():pe)&&w.distanceTo(e.position)>7;function bt(w){Qt.target.copy(w.to),e.position.copy(w.pos),e.fov=w.fov,Te.copy(w.shift),e.setViewOffset(D,Me,Te.x,Te.y,D,Me),e.lookAt(w.to),Qt.maxPolarAngle=Math.max(1.38,Math.acos((w.pos.y-w.to.y)/w.pos.distanceTo(w.to))+.01),Qt.enabled=T==="city"}function Tt(){D=Ln.clientWidth,Me=Ln.clientHeight;let w=Math.min(devicePixelRatio||1,1.75);Dn.setPixelRatio(w),Dn.setSize(D,Me,!1),he.setPixelRatio(w),he.setSize(D,Me),e.aspect=D/Me,Xt.resize(D,Me,w),ht?ht.v=ft():bt(ft())}let it=yt.map((w,O)=>{let k=document.createElement("button");return k.type="button",k.className="dot",k.setAttribute("aria-label",`Stop ${O+1}: ${Jt[w][1]}`),k.addEventListener("click",()=>Z(O)),Ot("dots").append(k),k});function Z(w){if(w>_t&&(pe=!1,w=0),w<0||w===Zt)return;Zt=w,w===_t&&(pe=!0);let O=yt[w],k=O==="me"||O==="skills"?`<h3>${Jt[O][1]}</h3>`:"";Uf.innerHTML=k,ce(null),Uf.append(...document.querySelector(`main [data-stop="${O==="me"?"about":O==="about"?"contact":O}"]`).cloneNode(!0).childNodes),lc.hidden=!0,Ln.classList.add("open"),gt.includes(O)?Et(""):Et(Jt[O][1]),Ot("count").textContent=`${w+1} of ${_t+1}`,Ot("back").disabled=w===0,Ot("next").textContent=w===_t?"Start again":"Next",it.forEach((U,G)=>G===w?U.setAttribute("aria-current","step"):U.removeAttribute("aria-current")),w<At?(ht=null,Qt.enabled=!1,zt("globe",()=>gt.includes(O)?Xt.show(O,tt):Xt.to(O,tt))):T==="city"?P():(Xt.to("dive"),zt("city",P))}function Et(w){Ot("chapter").classList.toggle("on",!!w&&!Zi),w&&(Ot("topic").textContent=w)}function zt(w,O){clearTimeout(x);let k=()=>{T!==w&&(T=w,Xt.hide(),w==="city"&&bt(ft())),Hn.classList.remove("dip"),O(w)};if(T===w)return k();x=setTimeout(()=>{Hn.classList.add("dip"),x=setTimeout(k,Zi?0:450)},Zi?0:w==="city"?1e3:0)}function P(w){let O=Kt(),k=!!w,U=ft(),G=e.position.distanceTo(U.pos),X=k?1:An.clamp(G/4.2,1.6,3);ht={t:Zi?1:0,time:X,from:Qt.target.clone(),a:e.position.clone(),f0:e.fov,s0:Te.clone(),v:U,walk:!pe&&!k},Qt.enabled=!1,yt.slice(At).forEach(($,ut)=>{let wt=Q[$],Mt=pe||$===O;Mt&&!wt.want&&(wt.wait=Zi?0:pe?X*.35+ut*.12:X*.55),Mt||(wt.wait=0),wt.want=Mt})}function tt(){ht&&bt(ht.v),ht=null,Ot("chapter").classList.remove("on"),lc.hidden=!1,lc.scrollTop=0,Ln.contains(document.activeElement)||lc.focus({preventScroll:!0})}Ot("back").disabled=!0,Ot("next").addEventListener("click",()=>Xt.skip()||Z(Zt+1)),Ot("back").addEventListener("click",()=>Z(Zt-1)),Ln.addEventListener("keydown",w=>{w.key==="ArrowRight"&&Zt<_t&&(Xt.skip()||Z(Zt+1)),w.key==="ArrowLeft"&&Z(Zt-1)});let mt=new la,xt=new rt,Ct=w=>{let O=Hn.getBoundingClientRect();xt.set((w.clientX-O.left)/O.width*2-1,-((w.clientY-O.top)/O.height)*2+1),mt.setFromCamera(xt,e);let k=mt.intersectObjects(Object.values(Q).filter(U=>U.want).map(U=>U.hit),!1);return k.length?k[0].object.userData.stop:null},It=null,$t=null,pt=null;function ce(w,O){pt=w;let k=Ot("spot");if(k.hidden=!w,!w)return;k.textContent=Jt[w][0];let U=Ln.getBoundingClientRect(),G=Math.min(O.clientX-U.left+16,D-k.offsetWidth-8),X=Math.max(O.clientY-U.top-k.offsetHeight-10,8);k.style.transform=`translate(${G}px,${X}px)`}Hn.addEventListener("pointerdown",w=>It=Ln.classList.contains("loading")?null:[w.clientX,w.clientY]),Hn.addEventListener("pointerup",w=>{if(ht||!It||Math.hypot(w.clientX-It[0],w.clientY-It[1])>7)return;if(Zt<0)return Z(0);if(T==="globe")return;let O=Ct(w);O&&Z(pe?yt.indexOf(O):Zt+1)}),Hn.addEventListener("pointerdown",w=>$t=T==="globe"?[w.clientX,w.clientY]:null);for(let w of["pointerup","pointercancel"])addEventListener(w,()=>$t=null);Hn.addEventListener("pointermove",w=>{$t&&(Xt.turn(w.clientX-$t[0],w.clientY-$t[1]),$t=[w.clientX,w.clientY]),w.pointerType==="mouse"&&(ce(ht||T==="globe"?null:Ct(w),w),Hn.classList.toggle("over",!!pt||Zt<0))}),Hn.addEventListener("pointerleave",()=>ce(null));let Gt=!0,Ut=0,ue=0;for(let w of Object.values(Q))Object.assign(w,{pop:0,wait:0,want:!1});t.fog.near=60,Tt(),new IntersectionObserver(([w])=>Gt=w.isIntersecting).observe(Ln),new ResizeObserver(Tt).observe(Ln);let De=w=>w*w*(3-2*w),bn=w=>1+2.7*Math.pow(w-1,3)+1.7*Math.pow(w-1,2);Dn.setAnimationLoop(w=>{let O=Math.min(.05,(w-Ut)/1e3);if(Ut=w,!(!Gt||document.hidden||document.querySelector("dialog[open]"))){if(Zi||(ue+=O),_e.scene=T==="globe"?Xt.scene:t,_e.camera=T==="globe"?Xt.camera:e,T==="globe"){!q&&!Ln.classList.contains("loading")&&(q=!0,Zt<0&&Xt.to("name",()=>Dn.compileAsync(t,e))),Xt.frame(O),he.render(),Ln.dataset.ready="true";return}M.forEach(k=>k(ue+4));for(let[k,U]of Object.entries(Q)){U.wait>0?U.wait-=O:U.pop=Zi?+U.want:An.clamp(U.pop+(U.want?O/.75:-O/.4),0,1);let G=U.want?bn(U.pop):U.pop*U.pop;U.g.visible=G>.01,U.g.scale.set(.7+.3*G,Math.max(.01,G),.7+.3*G),U.lift+=((k===pt||Zt>=At&&Zt<_t&&k===Kt()?1:0)-U.lift)*Math.min(1,O*9),U.ring.material.opacity=U.lift}for(let k of dt){let U=k.userData;U.size+=((lt(k)?1:0)-U.size)*Math.min(1,O*7),k.visible=U.size>.02,k.scale.setScalar(Math.max(.01,U.size))}if(ht){let{v:k}=ht;ht.t=Math.min(1,ht.t+O/ht.time);let U=De(ht.t);Qt.target.lerpVectors(ht.from,k.to,De(Math.min(1,ht.t*1.35))),e.position.lerpVectors(ht.a,k.pos,U),ht.walk&&(e.position.y+=Math.sin(ht.t*ht.time*9)*.06*Math.sin(ht.t*Math.PI)),e.fov=An.lerp(ht.f0,k.fov,U),Te.lerpVectors(ht.s0,k.shift,U),e.setViewOffset(D,Me,Te.x,Te.y,D,Me),e.lookAt(Qt.target),ht.t===1&&tt()}else Qt.update();he.render(),Ln.dataset.ready="true"}})}});M_();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
