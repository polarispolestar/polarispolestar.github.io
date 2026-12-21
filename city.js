(()=>{var Fe=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var $p=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function tm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lf(){let i=ia("canvas");return i.style.display="block",i}function sa(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function se(...i){i=cf(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function re(...i){i=cf(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function pi(...i){let t=i.join(" ");t in Bu||(Bu[t]=!0,se(...i))}function hf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Kh(i,t){return(i%t+t)%t}function im(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function sm(i,t,e){return i!==t?(e-i)/(t-i):0}function Qr(i,t,e){return(1-e)*i+e*t}function rm(i,t,e,n){return Qr(i,t,1-Math.exp(-e*n))}function am(i,t=1){return t-Math.abs(Kh(i,t*2)-t)}function om(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function cm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function hm(i,t){return i+Math.random()*(t-i)}function um(i){return i*(.5-Math.random())}function dm(i){i!==void 0&&(Ou=i);let t=Ou+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function fm(i){return i*Kr}function pm(i){return i*rr}function mm(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function gm(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function $a(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Am(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:se("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Zh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=xc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function _m(){let i={enabled:!0,workingColorSpace:ea,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=Ii(s.r),s.g=Ii(s.g),s.b=Ii(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ea]:{primaries:t,whitePoint:n,transfer:na,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:zu,fromXYZ:Hu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),i}function Ii(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Jc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(se("Texture: Unable to serialize Texture."),{})}function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function oh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function Ku(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function Nm(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===cs,o),l===null)return null;Bo.copy(o),Bo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Bo);return c<e.near||c>e.far?null:{distance:c,point:Bo.clone(),object:i}}function Oo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Io),i.getVertexAttribute("position",l,Po),i.getVertexAttribute("position",c,Lo);let h=Nm(i,t,e,n,Io,Po,Lo,nd);if(h){let u=new I;oa.getBarycoord(nd,Io,Po,Lo,u),s&&(i.getVertexAttribute("uv",o,Do),i.getVertexAttribute("uv",l,Uo),i.getVertexAttribute("uv",c,No),h.uv=new ht().addScaledVector(Do,u.x).addScaledVector(Uo,u.y).addScaledVector(No,u.z)),r&&(i.getVertexAttribute("uv1",o,Do),i.getVertexAttribute("uv1",l,Uo),i.getVertexAttribute("uv1",c,No),h.uv1=new ht().addScaledVector(Do,u.x).addScaledVector(Uo,u.y).addScaledVector(No,u.z)),a&&(i.getVertexAttribute("normal",o,$u),i.getVertexAttribute("normal",l,td),i.getVertexAttribute("normal",c,ed),h.normal=new I().addScaledVector($u,u.x).addScaledVector(td,u.y).addScaledVector(ed,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};oa.getNormal(Io,Po,Lo,d.normal),h.face=d,h.barycoord=u}return h}function Go(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(fl.fromBufferAttribute(o,s),pl.fromBufferAttribute(o,r),e.distanceSqToSegment(fl,pl,fh,od)>n)return;fh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(fh);if(!(c<t.near||c>t.far))return{distance:c,point:od.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function ud(i,t,e,n,s,r,a){let o=Sh.distanceSqToPoint(i);if(o<e){let l=new I;Sh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function $h(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function pd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Om(i,t){let e=1-i;return e*e*t}function km(i,t){return 2*(1-i)*i*t}function zm(i,t){return i*i*t}function Zr(i,t,e,n){return Om(i,t)+km(i,e)+zm(i,n)}function Hm(i,t){let e=1-i;return e*e*e*t}function Gm(i,t){let e=1-i;return 3*e*e*i*t}function Vm(i,t){return 3*(1-i)*i*i*t}function Wm(i,t){return i*i*i*t}function $r(i,t,e,n,s){return Hm(i,t)+Gm(i,e)+Vm(i,n)+Wm(i,s)}function qm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ff(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Km(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return va(r,a,e,o,l,c,0),a}function ff(i,t,e,n,s){let r;if(s===o0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=md(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=md(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(Sa(r),r=r.next),r}function Es(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,a){if(!i)return;!a&&r&&e0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jm(i,n,s,r):Xm(i)){t.push(l.i,i.i,c.i),Sa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jm(Es(i),t),va(i,t,e,n,s,r,2)):a===2&&Ym(i,t,e,n,s,r):va(Es(i),t,e,n,s,r,1);break}}}function Xm(i){let t=i.prev,e=i,n=i.next;if(Oe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Yr(s,o,r,l,a,c,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function jm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Oe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=Mh(f,p,t,e,n),y=Mh(_,g,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=m&&v&&v.z<=y;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Yr(o,h,l,u,c,d,w.x,w.y)&&Oe(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Yr(o,h,l,u,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=m;){if(w.x>=f&&w.x<=_&&w.y>=p&&w.y<=g&&w!==s&&w!==a&&Yr(o,h,l,u,c,d,w.x,w.y)&&Oe(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Yr(o,h,l,u,c,d,v.x,v.y)&&Oe(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Jm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&mf(n,e,e.next,s)&&ba(n,s)&&ba(s,n)&&(t.push(n.i,e.i,s.i),Sa(e),Sa(e.next),e=i=s),e=e.next}while(e!==i);return Es(e)}function Ym(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&s0(a,o)){let l=gf(a,o);a=Es(a,a.next),l=Es(l,l.next),va(a,t,e,n,s,r,0),va(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Km(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ff(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(i0(c))}s.sort(Qm);for(let r=0;r<s.length;r++)e=Zm(s[r],e);return e}function Qm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Zm(i,t){let e=$m(i,t);if(!e)return t;let n=gf(e,i);return Es(n,n.next),Es(e,e.next)}function $m(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&pf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ba(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&t0(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function t0(i,t){return Oe(i.prev,i,t.prev)<0&&Oe(t.next,i,i.next)<0}function e0(i,t,e,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,n0(s)}function n0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function i0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function pf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Yr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&pf(i,t,e,n,s,r,a,o)}function s0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!r0(i,t)&&(ba(i,t)&&ba(t,i)&&a0(i,t)&&(Oe(i.prev,i,t.prev)||Oe(i,t.prev,t))||mr(i,t)&&Oe(i.prev,i,i.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function mf(i,t,e,n){let s=Xo(Oe(i,t,e)),r=Xo(Oe(i,t,n)),a=Xo(Oe(e,n,i)),o=Xo(Oe(e,n,t));return!!(s!==r&&a!==o||s===0&&qo(i,e,t)||r===0&&qo(i,n,t)||a===0&&qo(e,i,n)||o===0&&qo(e,t,n))}function qo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Xo(i){return i>0?1:i<0?-1:0}function r0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&mf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ba(i,t){return Oe(i.prev,i,i.next)<0?Oe(i,t,i.next)>=0&&Oe(i,i.prev,t)>=0:Oe(i,t,i.prev)<0||Oe(i,i.next,t)<0}function a0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function gf(i,t){let e=Eh(i.i,i.x,i.y),n=Eh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function md(i,t,e,n){let s=Eh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Eh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function o0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function gd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ad(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function c0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function _d(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(xd(s))s.isRenderTargetTexture?(se("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(xd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function vn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function h0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function jo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Af(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function f0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function p0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Af(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=f0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function vd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function m0(){this._document.hidden===!1&&this.reset()}function Td(i,t){return i.distance-t.distance}function Ih(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ih(r[a],t,e,!0)}}function iu(i,t,e,n){let s=w0(n);switch(e){case Vh:return i*t;case kl:return i*t/s.components*s.byteLength;case zl:return i*t/s.components*s.byteLength;case us:return i*t*2/s.components*s.byteLength;case Hl:return i*t*2/s.components*s.byteLength;case Wh:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Gl:return i*t*4/s.components*s.byteLength;case Xa:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ja:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Wl:case Xl:return Math.max(i,16)*Math.max(t,8)/4;case Vl:case ql:return Math.max(i,8)*Math.max(t,8)/2;case jl:case Jl:case Kl:case Ql:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yl:case Ka:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ec:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ic:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case lc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fc:case pc:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case gc:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Qa:case _c:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w0(i){switch(i){case Ln:case kh:return{byteLength:1,components:1};case Sr:case zh:case dn:return{byteLength:2,components:1};case Bl:case Ol:return{byteLength:2,components:4};case si:case Fl:case Tn:return{byteLength:4,components:1};case Hh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var os,ls,Rd,Lh,Id,Ts,Pd,vr,cs,Xe,un,Bi,br,Oi,Dh,Uh,Ld,Cs,Dd,Ud,Nd,Fd,Bd,Od,kd,zd,Nh,Fh,Hd,Gd,Vd,Wd,qd,Xd,jd,Jd,Yd,tl,el,nl,nr,il,sl,rl,al,Ul,Kd,Qd,_i,Oa,ka,za,Rs,Ha,Ga,Va,Bh,ki,hs,Wa,qa,bs,fi,ol,ke,Nl,Oh,ln,Zd,Is,Ln,kh,zh,Sr,Fl,si,Tn,dn,Bl,Ol,Ps,Hh,Gh,Vh,Wh,ri,mi,xi,kl,zl,us,Hl,Gl,Xa,ja,Ja,Ya,Vl,Wl,ql,Xl,jl,Jl,Yl,Kl,Ql,Ka,Zl,$l,tc,ec,nc,ic,sc,rc,ac,oc,lc,cc,hc,uc,dc,fc,pc,mc,gc,Ac,Qa,_c,ta,ll,Zo,xh,yh,vh,bh,$d,Za,tf,zi,on,ea,na,Ce,$o,ef,nf,sf,rf,qh,af,of,Xh,jh,Jh,Yh,Xn,ir,em,Bu,sr,uf,ni,_n,Ou,Kr,rr,sn,ht,Mn,I,Xc,ku,he,jc,zu,Hu,_e,ks,cl,xm,ar,ym,Yc,En,we,hl,qe,ra,ul,ve,zs,Zn,vm,bm,ji,xo,Bn,Gu,Vu,gi,or,Sm,Wu,Hs,Ei,yo,Gr,Mm,Em,qu,Xu,ju,Ju,wm,Gs,Kc,Qc,Zc,en,ye,Tm,lr,df,$n,gs,$t,xn,aa,Pi,ti,wi,th,Ti,Vs,Ws,Yu,eh,nh,ih,sh,rh,ah,oa,wn,Ci,ei,vo,qs,Xs,js,Ji,Yi,As,Vr,bo,So,_s,Cm,Ge,Mo,Rm,tn,cr,hr,ae,Im,Wr,lh,Rn,Pm,qn,ch,Js,On,qr,ui,Eo,wo,Te,la,Sn,jn,hh,Lm,Dm,yn,Um,ii,Ri,uh,To,Co,Li,Pe,Qu,xs,Ro,Zu,Io,Po,Lo,$u,td,ed,Do,Uo,No,dh,Fo,nd,Bo,Se,ca,ur,Ys,id,ko,sd,Fm,Xr,jr,Ss,ys,Bm,zo,Qi,rd,dl,Di,fl,pl,ad,Jr,Ho,fh,od,ml,ld,cd,Zi,dr,hd,Sh,Vo,Wo,ha,ua,Ui,Ni,da,fa,cn,fr,In,pa,ma,kn,pr,gl,dd,fd,ph,mh,gh,$i,ga,Al,Aa,_l,_a,xa,Ms,xl,yl,ya,Fi,wh,vs,ts,l0,gr,Ai,Ma,Ve,es,hn,Pn,Ea,wa,Jn,u0,d0,ze,Ar,nn,Ta,vl,bl,ns,Sl,Ml,El,wl,zn,is,Tl,Cl,Rl,Ca,ss,Il,Pl,_f,Ll,_r,Ra,Ah,bd,Sd,Ia,Jo,Yo,di,Pa,Ki,Md,Ed,$e,Th,La,ws,Ch,rs,Da,as,Qs,Zs,xr,Dl,Ua,eu,g0,nu,A0,_0,x0,y0,v0,b0,S0,Ko,Rh,Ne,cy,wd,Na,yr,Ph,Cd,Qo,$s,tr,_h,M0,E0,Fa,Ba,su=Fe(()=>{os={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},ls={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Rd=0,Lh=1,Id=2,Ts=1,Pd=2,vr=3,cs=0,Xe=1,un=2,Bi=0,br=1,Oi=2,Dh=3,Uh=4,Ld=5,Cs=100,Dd=101,Ud=102,Nd=103,Fd=104,Bd=200,Od=201,kd=202,zd=203,Nh=204,Fh=205,Hd=206,Gd=207,Vd=208,Wd=209,qd=210,Xd=211,jd=212,Jd=213,Yd=214,tl=0,el=1,nl=2,nr=3,il=4,sl=5,rl=6,al=7,Ul=0,Kd=1,Qd=2,_i=0,Oa=1,ka=2,za=3,Rs=4,Ha=5,Ga=6,Va=7,Bh=300,ki=301,hs=302,Wa=303,qa=304,bs=1e3,fi=1001,ol=1002,ke=1003,Nl=1004,Oh=1005,ln=1006,Zd=1007,Is=1008,Ln=1009,kh=1010,zh=1011,Sr=1012,Fl=1013,si=1014,Tn=1015,dn=1016,Bl=1017,Ol=1018,Ps=1020,Hh=35902,Gh=35899,Vh=1021,Wh=1022,ri=1023,mi=1026,xi=1027,kl=1028,zl=1029,us=1030,Hl=1031,Gl=1033,Xa=33776,ja=33777,Ja=33778,Ya=33779,Vl=35840,Wl=35841,ql=35842,Xl=35843,jl=36196,Jl=37492,Yl=37496,Kl=37488,Ql=37489,Ka=37490,Zl=37491,$l=37808,tc=37809,ec=37810,nc=37811,ic=37812,sc=37813,rc=37814,ac=37815,oc=37816,lc=37817,cc=37818,hc=37819,uc=37820,dc=37821,fc=36492,pc=36494,mc=36495,gc=36283,Ac=36284,Qa=36285,_c=36286,ta=2300,ll=2301,Zo=2302,xh=2303,yh=2400,vh=2401,bh=2402,$d=3200,Za=0,tf=1,zi="",on="srgb",ea="srgb-linear",na="linear",Ce="srgb",$o=7680,ef=519,nf=512,sf=513,rf=514,qh=515,af=516,of=517,Xh=518,jh=519,Jh=35044,Yh="300 es",Xn=2e3,ir=2001;em={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(em.Float16Array=Float16Array);Bu={},sr=null;uf={[tl]:tl,[nl]:rl,[il]:il,[nr]:sl,[el]:el,[rl]:nl,[al]:al,[sl]:nr},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ou=1234567,Kr=Math.PI/180,rr=180/Math.PI;sn={DEG2RAD:Kr,RAD2DEG:rr,generateUUID:Hi,clamp:ce,euclideanModulo:Kh,mapLinear:im,inverseLerp:sm,lerp:Qr,damp:rm,pingpong:am,smoothstep:om,smootherstep:lm,randInt:cm,randFloat:hm,randFloatSpread:um,seededRandom:dm,degToRad:fm,radToDeg:pm,isPowerOfTwo:mm,ceilPowerOfTwo:gm,floorPowerOfTwo:$a,setQuaternionFromProperEuler:Am,normalize:Zh,denormalize:Qh},ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Mn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),w=Math.sin(y);m=Math.sin(m*y)/w,o=Math.sin(o*y)/w,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:se("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ku.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ku.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Xc.copy(this).projectOnVector(t),this.sub(Xc)}reflect(t){return this.sub(Xc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Xc=new I,ku=new Mn,he=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],y=s[1],w=s[4],v=s[7],R=s[2],M=s[5],A=s[8];return r[0]=a*_+o*y+l*R,r[3]=a*g+o*w+l*M,r[6]=a*m+o*v+l*A,r[1]=c*_+h*y+u*R,r[4]=c*g+h*w+u*M,r[7]=c*m+h*v+u*A,r[2]=d*_+f*y+p*R,r[5]=d*g+f*w+p*M,r[8]=d*m+f*v+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return pi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jc.makeScale(t,e)),this}rotate(t){return pi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jc.makeRotation(-t)),this}translate(t,e){return pi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jc=new he,zu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_e=_m();cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ks===void 0&&(ks=ia("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ks}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ia("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ii(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ii(e[n]/255)*255):e[n]=Ii(e[n]);return{data:e,width:t.width,height:t.height}}else return se("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xm=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:xm++}),this.uuid=Hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jc(s[a].image)):r.push(Jc(s[a]))}else r=Jc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};ym=0,Yc=new I,En=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=ln,a=Is,o=ri,l=Ln,c=i.DEFAULT_ANISOTROPY,h=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Hi(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){se(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};En.DEFAULT_IMAGE=null;En.DEFAULT_MAPPING=Bh;En.DEFAULT_ANISOTROPY=1;we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,v=(f+1)/2,R=(m+1)/2,M=(h+d)/4,A=(u+_)/4,E=(p+g)/4;return w>v&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=E/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new En({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qe=class extends hl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ra=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ul=class extends En{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},ve=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vm,t,bm)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),ji.crossVectors(n,Bn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),ji.crossVectors(n,Bn)),ji.normalize(),xo.crossVectors(Bn,ji),s[0]=ji.x,s[4]=xo.x,s[8]=Bn.x,s[1]=ji.y,s[5]=xo.y,s[9]=Bn.y,s[2]=ji.z,s[6]=xo.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],w=n[7],v=n[11],R=n[15],M=s[0],A=s[4],E=s[8],L=s[12],T=s[1],D=s[5],H=s[9],F=s[13],V=s[2],X=s[6],K=s[10],W=s[14],it=s[3],j=s[7],G=s[11],ut=s[15];return r[0]=a*M+o*T+l*V+c*it,r[4]=a*A+o*D+l*X+c*j,r[8]=a*E+o*H+l*K+c*G,r[12]=a*L+o*F+l*W+c*ut,r[1]=h*M+u*T+d*V+f*it,r[5]=h*A+u*D+d*X+f*j,r[9]=h*E+u*H+d*K+f*G,r[13]=h*L+u*F+d*W+f*ut,r[2]=p*M+_*T+g*V+m*it,r[6]=p*A+_*D+g*X+m*j,r[10]=p*E+_*H+g*K+m*G,r[14]=p*L+_*F+g*W+m*ut,r[3]=y*M+w*T+v*V+R*it,r[7]=y*A+w*D+v*X+R*j,r[11]=y*E+w*H+v*K+R*G,r[15]=y*L+w*F+v*W+R*ut,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],y=l*f-c*d,w=o*f-c*u,v=o*d-l*u,R=a*f-c*h,M=a*d-l*h,A=a*u-o*h;return e*(_*y-g*w+m*v)-n*(p*y-g*R+m*M)+s*(p*w-_*R+m*A)-r*(p*v-_*M+g*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=e*o-n*a,w=e*l-s*a,v=e*c-r*a,R=n*l-s*o,M=n*c-r*o,A=s*c-r*l,E=h*_-u*p,L=h*g-d*p,T=h*m-f*p,D=u*g-d*_,H=u*m-f*_,F=d*m-f*g,V=y*F-w*H+v*D+R*T-M*L+A*E;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return t[0]=(o*F-l*H+c*D)*X,t[1]=(s*H-n*F-r*D)*X,t[2]=(_*A-g*M+m*R)*X,t[3]=(d*M-u*A-f*R)*X,t[4]=(l*T-a*F-c*L)*X,t[5]=(e*F-s*T+r*L)*X,t[6]=(g*v-p*A-m*w)*X,t[7]=(h*A-d*v+f*w)*X,t[8]=(a*H-o*T+c*E)*X,t[9]=(n*T-e*H-r*E)*X,t[10]=(p*M-_*v+m*y)*X,t[11]=(u*v-h*M-f*y)*X,t[12]=(o*L-a*D-l*E)*X,t[13]=(e*D-n*L+s*E)*X,t[14]=(_*w-p*R-g*y)*X,t[15]=(h*R-u*w+d*y)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,y=l*c,w=l*h,v=l*u,R=n.x,M=n.y,A=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+v)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(d+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(p+w)*A,s[9]=(g-y)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Xn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ir)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Xn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ir)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},zs=new I,Zn=new ve,vm=new I(0,0,0),bm=new I(1,1,1),ji=new I,xo=new I,Bn=new I,Gu=new ve,Vu=new Mn,gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:se("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vu.setFromEuler(this),this.setFromQuaternion(Vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sm=0,Wu=new I,Hs=new Mn,Ei=new ve,yo=new I,Gr=new I,Mm=new I,Em=new Mn,qu=new I(1,0,0),Xu=new I(0,1,0),ju=new I(0,0,1),Ju={type:"added"},wm={type:"removed"},Gs={type:"childadded",child:null},Kc={type:"childremoved",child:null},Qc=!0,Zc=!0,en=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=Hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new gi,n=new Mn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new he}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Qc,this.matrixWorldAutoUpdate=Zc,this.matrixWorldNeedsUpdate=!1,this.layers=new or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(qu,t)}rotateY(t){return this.rotateOnAxis(Xu,t)}rotateZ(t){return this.rotateOnAxis(ju,t)}translateOnAxis(t,e){return Wu.copy(t).applyQuaternion(this.quaternion),this.position.add(Wu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qu,t)}translateY(t){return this.translateOnAxis(Xu,t)}translateZ(t){return this.translateOnAxis(ju,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yo.copy(t):yo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(Gr,yo,this.up):Ei.lookAt(yo,Gr,this.up),this.quaternion.setFromRotationMatrix(Ei),s&&(Ei.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Ei),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(re("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ju),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):re("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wm),Kc.child=t,this.dispatchEvent(Kc),Kc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ju),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Em,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Qc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){pi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zc=t}};en.DEFAULT_UP=new I(0,1,0);ye=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tm={type:"move"},lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Tm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},df={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},gs={h:0,s:0,l:0};$t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Kh(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$c(a,r,t+1/3),this.g=$c(a,r,t),this.b=$c(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function n(r){r!==void 0&&parseFloat(r)<1&&se("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:se("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);se("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let n=df[t.toLowerCase()];return n!==void 0?this.setHex(n,e):se("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ii(t.r),this.g=Ii(t.g),this.b=Ii(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return _e.workingToColorSpace(xn.copy(this),t),Math.round(ce(xn.r*255,0,255))*65536+Math.round(ce(xn.g*255,0,255))*256+Math.round(ce(xn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=on){_e.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(gs),$n.s===0&&($n.h=gs.h),gs.s===0&&(gs.h=$n.h);let n=Qr($n.h,gs.h,e),s=Qr($n.s,gs.s,e),r=Qr($n.l,gs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new $t;$t.NAMES=df;aa=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Pi=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new I,wi=new I,th=new I,Ti=new I,Vs=new I,Ws=new I,Yu=new I,eh=new I,nh=new I,ih=new I,sh=new we,rh=new we,ah=new we,oa=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),wi.subVectors(n,e),th.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(wi),l=ti.dot(th),c=wi.dot(wi),h=wi.dot(th),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ti)===null?!1:Ti.x>=0&&Ti.y>=0&&Ti.x+Ti.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ti.x),l.addScaledVector(a,Ti.y),l.addScaledVector(o,Ti.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return sh.setScalar(0),rh.setScalar(0),ah.setScalar(0),sh.fromBufferAttribute(t,e),rh.fromBufferAttribute(t,n),ah.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sh,r.x),a.addScaledVector(rh,r.y),a.addScaledVector(ah,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),wi.subVectors(t,e),ti.cross(wi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ti.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vs.subVectors(s,n),Ws.subVectors(r,n),eh.subVectors(t,n);let l=Vs.dot(eh),c=Ws.dot(eh);if(l<=0&&c<=0)return e.copy(n);nh.subVectors(t,s);let h=Vs.dot(nh),u=Ws.dot(nh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Vs,a);ih.subVectors(t,r);let f=Vs.dot(ih),p=Ws.dot(ih);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Ws,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Yu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Yu,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(Vs,a).addScaledVector(Ws,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),vo.copy(n.boundingBox)),vo.applyMatrix4(t.matrixWorld),this.union(vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),bo.subVectors(this.max,Vr),qs.subVectors(t.a,Vr),Xs.subVectors(t.b,Vr),js.subVectors(t.c,Vr),!oh(Cm,qs,Xs,js,bo)))return!1;Ji.subVectors(Xs,qs),Yi.subVectors(js,Xs),As.subVectors(qs,js);let e=[0,-Ji.z,Ji.y,0,-Yi.z,Yi.y,0,-As.z,As.y,Ji.z,0,-Ji.x,Yi.z,0,-Yi.x,As.z,0,-As.x,-Ji.y,Ji.x,0,-Yi.y,Yi.x,0,-As.y,As.x,0];return oh(e,qs,Xs,js,bo)?(So.crossVectors(Ji,Yi),e=[So.x,So.y,So.z],oh(e,qs,Xs,js,bo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ci=[new I,new I,new I,new I,new I,new I,new I,new I],ei=new I,vo=new wn,qs=new I,Xs=new I,js=new I,Ji=new I,Yi=new I,As=new I,Vr=new I,bo=new I,So=new I,_s=new I,Cm=[1,0,0,0,1,0,0,0,1];Ge=new I,Mo=new ht,Rm=0,tn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jh,this.updateRanges=[],this.gpuType=Tn,this.version=0,this._normalizationScale=t!==void 0?xc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mo.fromBufferAttribute(this,e),Mo.applyMatrix3(t),this.setXY(e,Mo.x,Mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix3(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zh(t,this.array)}},cr=class extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},hr=class extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ae=class extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Im=new wn,Wr=new I,lh=new I,Rn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Im.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);let e=Wr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(lh)),this.expandByPoint(Wr.copy(t.center).sub(lh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pm=0,qn=new ve,ch=new en,Js=new I,On=new wn,qr=new wn,ui=new I,Eo=new I,wo=new I,Te=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pm++}),this.uuid=Hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tm(t)?hr:cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return ch.lookAt(t),ch.updateMatrix(),this.applyMatrix4(ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ae(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&se("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Eo.addVectors(this.boundingBox.min,On.min),wo.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Eo),this.boundingBox.expandByPoint(wo)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&re('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){re("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];qr.setFromBufferAttribute(o),this.morphTargetsRelative?(Eo.addVectors(On.min,qr.min),wo.addVectors(On.max,qr.max),On.expandByPoint(Eo),On.expandByPoint(wo)):(On.expandByPoint(qr.min),On.expandByPoint(qr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ui.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ui));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ui.fromBufferAttribute(o,c),l&&(Js.fromBufferAttribute(t,c),ui.add(Js)),s=Math.max(s,n.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&re('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){re("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new I,l[L]=new I;let h=new I,u=new I,d=new I,f=new ht,p=new ht,_=new ht,g=new I,m=new I;function y(L,T,D){c[L]=c[T]=c[D]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,T),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,T),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let H=1/(p.x*_.y-_.x*p.y);isFinite(H)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(H),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(H),o[L].add(g),o[T].add(g),o[D].add(g),l[L].add(m),l[T].add(m),l[D].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let L=0,T=w.length;L<T;++L){let D=w[L],H=D.start,F=D.count;for(let V=H,X=Math.min(t.count,H+F);V<X;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new I,R=new I,M=new I,A=new I;function E(L){M.fromBufferAttribute(s,L),A.copy(M);let T=o[L];v.copy(T),v.sub(M.multiplyScalar(M.dot(T))).normalize(),v.lengthSq()===0&&(Math.abs(A.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(A,v).normalize()),R.crossVectors(A,T);let H=R.dot(l[L])<0?-1:1;a.setXYZW(L,v.x,v.y,v.z,H)}for(let L=0,T=n.count;L<T;++L)c[L]&&E(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ui.fromBufferAttribute(t,e),ui.normalize(),t.setXYZ(e,ui.x,ui.y,ui.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new tn(d,h,u)}if(this.index===null)return se("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},la=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jh,this.updateRanges=[],this.version=0,this.uuid=Hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ku(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};Sn=new I,jn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?xc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Zh(t,this.data.array)}},hh=new I,Lm=new I,Dm=new he,yn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hh.subVectors(n,e).cross(Lm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Dm.getNormalMatrix(t),s=this.coplanarPoint(hh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Um=0,ii=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=Hi(),this.name="",this.type="Material",this.blending=br,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nh,this.blendDst=Fh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ef,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){se(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){se(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ri=new I,uh=new I,To=new I,Co=new I,Li=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){uh.copy(t).add(e).multiplyScalar(.5),To.copy(e).sub(t).normalize(),Co.copy(this.origin).sub(uh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(To),o=Co.dot(this.direction),l=-Co.dot(To),c=Co.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(uh).addScaledVector(To,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ri.subVectors(t.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,w=n.z-a.z,v=Math.abs(l),R=Math.abs(c),M=Math.abs(h),A,E,L,T,D,H,F,V,X,K,W,it;if(v>=R&&v>=M?(L=l,H=u,X=p,it=m,l>=0?(A=c,E=h,T=d,D=f,F=_,V=g,K=y,W=w):(A=h,E=c,T=f,D=d,F=g,V=_,K=w,W=y)):R>=M?(L=c,H=d,X=_,it=y,c>=0?(A=h,E=l,T=f,D=u,F=g,V=p,K=w,W=m):(A=l,E=h,T=u,D=f,F=p,V=g,K=m,W=w)):(L=h,H=f,X=g,it=w,h>=0?(A=l,E=c,T=u,D=d,F=p,V=_,K=m,W=y):(A=c,E=l,T=d,D=u,F=_,V=p,K=y,W=m)),L===0)return null;let j=A/L,G=E/L,ut=1/L,wt=T-j*H,jt=D-G*H,et=F-j*X,Tt=V-G*X,Pt=K-j*it,qt=W-G*it,It=Pt*Tt-qt*et,Xt=wt*qt-jt*Pt,dt=et*jt-Tt*wt;if(s){if(It<0||Xt<0||dt<0)return null}else if((It<0||Xt<0||dt<0)&&(It>0||Xt>0||dt>0))return null;let gt=It+Xt+dt;if(gt===0)return null;let _t=ut*(It*H+Xt*X+dt*it);return(gt>0?_t<0:_t>0)?null:this.at(_t/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ul,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Qu=new ve,xs=new Li,Ro=new Rn,Zu=new I,Io=new I,Po=new I,Lo=new I,$u=new I,td=new I,ed=new I,Do=new ht,Uo=new ht,No=new ht,dh=new we,Fo=new we,nd=new I,Bo=new I,Se=class extends en{constructor(t=new Te,e=new Pe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Fo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(dh.fromBufferAttribute(a[c],e),o?Fo.addScaledVector(dh,u):Fo.addScaledVector(dh.sub(n),u))}n.add(Fo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Ro.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ro,Zu)===null||xs.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Qu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Qu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,R=w;v<R;v+=3){let M=o.getX(v),A=o.getX(v+1),E=o.getX(v+2);s=Oo(this,m,t,n,c,h,u,M,A,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=o.getX(g),w=o.getX(g+1),v=o.getX(g+2);s=Oo(this,a,t,n,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],y=Math.max(g.start,f.start),w=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=y,R=w;v<R;v+=3){let M=v,A=v+1,E=v+2;s=Oo(this,m,t,n,c,h,u,M,A,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let y=g,w=g+1,v=g+2;s=Oo(this,a,t,n,c,h,u,y,w,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};ca=class extends En{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,h=ke,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ur=class extends tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new ve,id=new ve,ko=[],sd=new wn,Fm=new ve,Xr=new Se,jr=new Rn,Ss=class extends Se{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),sd.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(sd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Rn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),jr.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jr.copy(this.boundingSphere),jr.applyMatrix4(n),t.ray.intersectsSphere(jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),id.multiplyMatrices(n,Ys),Xr.matrixWorld=id,Xr.raycast(t,ko);for(let a=0,o=ko.length;a<o;a++){let l=ko[a];l.instanceId=r,l.object=this,e.push(l)}ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ca(new Float32Array(s*this.count),s,this.count,kl,Tn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ys=new Rn,Bm=new ht(.5,.5),zo=new I,Qi=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],w=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-y).normalize(),s[1].setComponents(c+a,f+h,m+p,R+y).normalize(),s[2].setComponents(c+o,f+u,m+_,R+w).normalize(),s[3].setComponents(c-o,f-u,m-_,R-w).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,R-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-v).normalize(),e===Xn)s[5].setComponents(c+l,f+d,m+g,R+v).normalize();else if(e===ir)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(t){ys.center.set(0,0,0);let e=Bm.distanceTo(t.center);return ys.radius=.7071067811865476+e,ys.applyMatrix4(t.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rd=new ve,dl=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];rd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(rd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Di=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fl=new I,pl=new I,ad=new ve,Jr=new Li,Ho=new Rn,fh=new I,od=new I,ml=class extends en{constructor(t=new Te,e=new Di){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fl.fromBufferAttribute(e,s-1),pl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fl.distanceTo(pl);t.setAttribute("lineDistance",new ae(n,1))}else se("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(s),Ho.radius+=r,t.ray.intersectsSphere(Ho)===!1)return;ad.copy(s).invert(),Jr.copy(t.ray).applyMatrix4(ad);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),y=h.getX(_+1),w=Go(this,t,Jr,l,m,y,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Go(this,t,Jr,l,_,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=Go(this,t,Jr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Go(this,t,Jr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ld=new I,cd=new I,Zi=class extends ml{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ld.fromBufferAttribute(e,s),cd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ld.distanceTo(cd);t.setAttribute("lineDistance",new ae(n,1))}else se("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},dr=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},hd=new ve,Sh=new Li,Vo=new Rn,Wo=new I,ha=class extends en{constructor(t=new Te,e=new dr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vo.copy(n.boundingSphere),Vo.applyMatrix4(s),Vo.radius+=r,t.ray.intersectsSphere(Vo)===!1)return;hd.copy(s).invert(),Sh.copy(t.ray).applyMatrix4(hd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);Wo.fromBufferAttribute(u,g),ud(Wo,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)Wo.fromBufferAttribute(u,p),ud(Wo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};ua=class extends En{constructor(t=[],e=ki,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ui=class extends En{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ni=class extends En{constructor(t,e,n=si,s,r,a,o=ke,l=ke,c,h=mi,u=1){if(h!==mi&&h!==xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ni{constructor(t,e=si,n=ki,s,r,a=ke,o=ke,l,c=mi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},fa=class extends En{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},cn=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2));function p(_,g,m,y,w,v,R,M,A,E,L){let T=v/A,D=R/E,H=v/2,F=R/2,V=M/2,X=A+1,K=E+1,W=0,it=0,j=new I;for(let G=0;G<K;G++){let ut=G*D-F;for(let wt=0;wt<X;wt++){let jt=wt*T-H;j[_]=jt*y,j[g]=ut*w,j[m]=V,c.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[m]=M>0?1:-1,h.push(j.x,j.y,j.z),u.push(wt/A),u.push(1-G/E),W+=1}}for(let G=0;G<E;G++)for(let ut=0;ut<A;ut++){let wt=d+ut+X*G,jt=d+ut+X*(G+1),et=d+(ut+1)+X*(G+1),Tt=d+(ut+1)+X*G;l.push(wt,jt,Tt),l.push(jt,et,Tt),it+=6}o.addGroup(f,it,L),f+=it,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ht;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(o,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},In=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;y(),a===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function y(){let v=new I,R=new I,M=0,A=(e-t)/n;for(let E=0;E<=r;E++){let L=[],T=E/r,D=T*(e-t)+t;for(let H=0;H<=s;H++){let F=H/s,V=F*l+o,X=Math.sin(V),K=Math.cos(V);R.x=D*X,R.y=-T*n+g,R.z=D*K,u.push(R.x,R.y,R.z),v.set(X,A,K).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-T),L.push(p++)}_.push(L)}for(let E=0;E<s;E++)for(let L=0;L<r;L++){let T=_[L][E],D=_[L+1][E],H=_[L+1][E+1],F=_[L][E+1];(t>0||L!==0)&&(h.push(T,D,F),M+=3),(e>0||L!==r-1)&&(h.push(D,H,F),M+=3)}c.addGroup(m,M,0),m+=M}function w(v){let R=p,M=new ht,A=new I,E=0,L=v===!0?t:e,T=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*T,0),d.push(0,T,0),f.push(.5,.5),p++;let D=p;for(let H=0;H<=s;H++){let V=H/s*l+o,X=Math.cos(V),K=Math.sin(V);A.x=L*K,A.y=g*T,A.z=L*X,u.push(A.x,A.y,A.z),d.push(0,T,0),M.x=X*.5+.5,M.y=K*.5*T+.5,f.push(M.x,M.y),p++}for(let H=0;H<s;H++){let F=R+H,V=D+H;v===!0?h.push(V,V+1,F):h.push(V+1,V,F),E+=3}c.addGroup(m,E,v===!0?1:2),m+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pa=class i extends In{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ae(r,3)),this.setAttribute("normal",new ae(r.slice(),3)),this.setAttribute("uv",new ae(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let w=new I,v=new I,R=new I;for(let M=0;M<e.length;M+=3)f(e[M+0],w),f(e[M+1],v),f(e[M+2],R),l(w,v,R,y)}function l(y,w,v,R){let M=R+1,A=[];for(let E=0;E<=M;E++){A[E]=[];let L=y.clone().lerp(v,E/M),T=w.clone().lerp(v,E/M),D=M-E;for(let H=0;H<=D;H++)H===0&&E===M?A[E][H]=L:A[E][H]=L.clone().lerp(T,H/D)}for(let E=0;E<M;E++)for(let L=0;L<2*(M-E)-1;L++){let T=Math.floor(L/2);L%2===0?(d(A[E][T+1]),d(A[E+1][T]),d(A[E][T])):(d(A[E][T+1]),d(A[E+1][T+1]),d(A[E+1][T]))}}function c(y){let w=new I;for(let v=0;v<r.length;v+=3)w.x=r[v+0],w.y=r[v+1],w.z=r[v+2],w.normalize().multiplyScalar(y),r[v+0]=w.x,r[v+1]=w.y,r[v+2]=w.z}function h(){let y=new I;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];let v=g(y)/2/Math.PI+.5,R=m(y)/Math.PI+.5;a.push(v,1-R)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let w=a[y+0],v=a[y+2],R=a[y+4],M=Math.max(w,v,R),A=Math.min(w,v,R);M>.9&&A<.1&&(w<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,w){let v=y*3;w.x=t[v+0],w.y=t[v+1],w.z=t[v+2]}function p(){let y=new I,w=new I,v=new I,R=new I,M=new ht,A=new ht,E=new ht;for(let L=0,T=0;L<r.length;L+=9,T+=6){y.set(r[L+0],r[L+1],r[L+2]),w.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(a[T+0],a[T+1]),A.set(a[T+2],a[T+3]),E.set(a[T+4],a[T+5]),R.copy(y).add(w).add(v).divideScalar(3);let D=g(R);_(M,T+0,y,D),_(A,T+2,w,D),_(E,T+4,v,D)}}function _(y,w,v,R){R<0&&y.x===1&&(a[w]=y.x-1),v.x===0&&v.z===0&&(a[w]=R/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){se("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ht:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new ve;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ce(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ce(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends kn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},gl=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};dd=new I,fd=new I,ph=new $h,mh=new $h,gh=new $h,$i=class extends kn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(fd.subVectors(s[0],s[1]).add(s[0]),c=fd);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(dd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=dd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),ph.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),mh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),gh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(ph.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),mh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),gh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ph.calc(l),mh.calc(l),gh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};ga=class extends kn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($r(t,s.x,r.x,a.x,o.x),$r(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Al=class extends kn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set($r(t,s.x,r.x,a.x,o.x),$r(t,s.y,r.y,a.y,o.y),$r(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Aa=class extends kn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_l=class extends kn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends kn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(t,s.x,r.x,a.x),Zr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends kn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Zr(t,s.x,r.x,a.x),Zr(t,s.y,r.y,a.y),Zr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ms=class extends kn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(pd(o,l.x,c.x,h.x,u.x),pd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ht().fromArray(s))}return this}},xl=Object.freeze({__proto__:null,ArcCurve:gl,CatmullRomCurve3:$i,CubicBezierCurve:ga,CubicBezierCurve3:Al,EllipseCurve:pr,LineCurve:Aa,LineCurve3:_l,QuadraticBezierCurve:_a,QuadraticBezierCurve3:xa,SplineCurve:Ms}),yl=class extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new xl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ya=class extends yl{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Aa(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new ht(t,e),new ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ga(this.currentPoint.clone(),new ht(t,e),new ht(n,s),new ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ms(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends ya{constructor(t){super(t),this.uuid=Hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ya().fromJSON(s))}return this}};wh=class{static triangulate(t,e,n=2){return qm(t,e,n)}},vs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];gd(t),Ad(n,t);let a=t.length;e.forEach(gd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ad(n,e[l]);let o=wh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};ts=class i extends Te{constructor(t=new Fi([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:l0,w,v=!1,R,M,A,E;if(m){w=m.getSpacedPoints(h),v=!0,d=!1;let st=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,st),M=new I,A=new I,E=new I}d||(g=0,f=0,p=0,_=0);let L=o.extractPoints(c),T=L.shape,D=L.holes;!vs.isClockWise(T)&&(T=T.reverse());for(let st=0,pt=D.length;st<pt;st++){let ft=D[st];vs.isClockWise(ft)&&(D[st]=ft.reverse())}function F(st){let ft=10000000000000001e-36,At=st[0];for(let lt=1;lt<=st.length;lt++){let Gt=lt%st.length,Mt=st[Gt],Vt=Mt.x-At.x,Jt=Mt.y-At.y,oe=Vt*Vt+Jt*Jt,N=Math.max(Math.abs(Mt.x),Math.abs(Mt.y),Math.abs(At.x),Math.abs(At.y)),Me=ft*N*N;if(oe<=Me){st.splice(Gt,1),lt--;continue}At=Mt}}F(T),D.forEach(F);let V=D.length,X=T;for(let st=0;st<V;st++){let pt=D[st];T=T.concat(pt)}function K(st,pt,ft){return pt||re("ExtrudeGeometry: vec does not exist"),st.clone().addScaledVector(pt,ft)}let W=T.length;function it(st,pt,ft){let At,lt,Gt,Mt=st.x-pt.x,Vt=st.y-pt.y,Jt=ft.x-st.x,oe=ft.y-st.y,N=Mt*Mt+Vt*Vt,Me=Mt*oe-Vt*Jt;if(Math.abs(Me)>Number.EPSILON){let ee=Math.sqrt(N),fe=Math.sqrt(Jt*Jt+oe*oe),mt=pt.x-Vt/ee,xe=pt.y+Mt/ee,te=ft.x-oe/fe,Y=ft.y+Jt/fe,b=((te-mt)*oe-(Y-xe)*Jt)/(Mt*oe-Vt*Jt);At=mt+Mt*b-st.x,lt=xe+Vt*b-st.y;let x=At*At+lt*lt;if(x<=2)return new ht(At,lt);Gt=Math.sqrt(x/2)}else{let ee=!1;Mt>Number.EPSILON?Jt>Number.EPSILON&&(ee=!0):Mt<-Number.EPSILON?Jt<-Number.EPSILON&&(ee=!0):Math.sign(Vt)===Math.sign(oe)&&(ee=!0),ee?(At=-Vt,lt=Mt,Gt=Math.sqrt(N)):(At=Mt,lt=Vt,Gt=Math.sqrt(N/2))}return new ht(At/Gt,lt/Gt)}let j=[];for(let st=0,pt=X.length,ft=pt-1,At=st+1;st<pt;st++,ft++,At++)ft===pt&&(ft=0),At===pt&&(At=0),j[st]=it(X[st],X[ft],X[At]);let G=[],ut,wt=j.concat();for(let st=0,pt=V;st<pt;st++){let ft=D[st];ut=[];for(let At=0,lt=ft.length,Gt=lt-1,Mt=At+1;At<lt;At++,Gt++,Mt++)Gt===lt&&(Gt=0),Mt===lt&&(Mt=0),ut[At]=it(ft[At],ft[Gt],ft[Mt]);G.push(ut),wt=wt.concat(ut)}let jt;if(g===0)jt=vs.triangulateShape(X,D);else{let st=[],pt=[];for(let ft=0;ft<g;ft++){let At=ft/g,lt=f*Math.cos(At*Math.PI/2),Gt=p*Math.sin(At*Math.PI/2)+_;for(let Mt=0,Vt=X.length;Mt<Vt;Mt++){let Jt=K(X[Mt],j[Mt],Gt);Xt(Jt.x,Jt.y,-lt),At===0&&st.push(Jt)}for(let Mt=0,Vt=V;Mt<Vt;Mt++){let Jt=D[Mt];ut=G[Mt];let oe=[];for(let N=0,Me=Jt.length;N<Me;N++){let ee=K(Jt[N],ut[N],Gt);Xt(ee.x,ee.y,-lt),At===0&&oe.push(ee)}At===0&&pt.push(oe)}}jt=vs.triangulateShape(st,pt)}let et=jt.length,Tt=p+_;for(let st=0;st<W;st++){let pt=d?K(T[st],wt[st],Tt):T[st];v?(A.copy(R.normals[0]).multiplyScalar(pt.x),M.copy(R.binormals[0]).multiplyScalar(pt.y),E.copy(w[0]).add(A).add(M),Xt(E.x,E.y,E.z)):Xt(pt.x,pt.y,0)}for(let st=1;st<=h;st++)for(let pt=0;pt<W;pt++){let ft=d?K(T[pt],wt[pt],Tt):T[pt];v?(A.copy(R.normals[st]).multiplyScalar(ft.x),M.copy(R.binormals[st]).multiplyScalar(ft.y),E.copy(w[st]).add(A).add(M),Xt(E.x,E.y,E.z)):Xt(ft.x,ft.y,u/h*st)}for(let st=g-1;st>=0;st--){let pt=st/g,ft=f*Math.cos(pt*Math.PI/2),At=p*Math.sin(pt*Math.PI/2)+_;for(let lt=0,Gt=X.length;lt<Gt;lt++){let Mt=K(X[lt],j[lt],At);Xt(Mt.x,Mt.y,u+ft)}for(let lt=0,Gt=D.length;lt<Gt;lt++){let Mt=D[lt];ut=G[lt];for(let Vt=0,Jt=Mt.length;Vt<Jt;Vt++){let oe=K(Mt[Vt],ut[Vt],At);v?Xt(oe.x,oe.y+w[h-1].y,w[h-1].x+ft):Xt(oe.x,oe.y,u+ft)}}}Pt(),qt();function Pt(){let st=s.length/3;if(d){let pt=0,ft=W*pt;for(let At=0;At<et;At++){let lt=jt[At];dt(lt[2]+ft,lt[1]+ft,lt[0]+ft)}pt=h+g*2,ft=W*pt;for(let At=0;At<et;At++){let lt=jt[At];dt(lt[0]+ft,lt[1]+ft,lt[2]+ft)}}else{for(let pt=0;pt<et;pt++){let ft=jt[pt];dt(ft[2],ft[1],ft[0])}for(let pt=0;pt<et;pt++){let ft=jt[pt];dt(ft[0]+W*h,ft[1]+W*h,ft[2]+W*h)}}n.addGroup(st,s.length/3-st,0)}function qt(){let st=s.length/3,pt=0;It(X,pt),pt+=X.length;for(let ft=0,At=D.length;ft<At;ft++){let lt=D[ft];It(lt,pt),pt+=lt.length}n.addGroup(st,s.length/3-st,1)}function It(st,pt){let ft=st.length;for(;--ft>=0;){let At=ft,lt=ft-1;lt<0&&(lt=st.length-1);for(let Gt=0,Mt=h+g*2;Gt<Mt;Gt++){let Vt=W*Gt,Jt=W*(Gt+1),oe=pt+At+Vt,N=pt+lt+Vt,Me=pt+lt+Jt,ee=pt+At+Jt;gt(oe,N,Me,ee)}}}function Xt(st,pt,ft){l.push(st),l.push(pt),l.push(ft)}function dt(st,pt,ft){_t(st),_t(pt),_t(ft);let At=s.length/3,lt=y.generateTopUV(n,s,At-3,At-2,At-1);Ct(lt[0]),Ct(lt[1]),Ct(lt[2])}function gt(st,pt,ft,At){_t(st),_t(pt),_t(At),_t(pt),_t(ft),_t(At);let lt=s.length/3,Gt=y.generateSideWallUV(n,s,lt-6,lt-3,lt-2,lt-1);Ct(Gt[0]),Ct(Gt[1]),Ct(Gt[3]),Ct(Gt[1]),Ct(Gt[2]),Ct(Gt[3])}function _t(st){s.push(l[st*3+0]),s.push(l[st*3+1]),s.push(l[st*3+2])}function Ct(st){r.push(st.x),r.push(st.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return c0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new xl[s.type]().fromJSON(s)),new i(n,t.options)}},l0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ht(r,a),new ht(o,l),new ht(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ht(a,1-l),new ht(c,1-u),new ht(d,1-p),new ht(_,1-m)]:[new ht(o,1-l),new ht(h,1-u),new ht(f,1-p),new ht(g,1-m)]}};gr=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ai=class i extends Te{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new ht,f=new I,p=new I,_=new I,g=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let y=0;y<=e;y++){let w=n+y*h*s,v=Math.sin(w),R=Math.cos(w);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*v,u.y=t[M].y,u.z=t[M].x*R,a.push(u.x,u.y,u.z),d.x=y/e,d.y=M/(t.length-1),o.push(d.x,d.y);let A=l[3*M+0]*v,E=l[3*M+1],L=l[3*M+0]*R;c.push(A,E,L)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let v=w+y*t.length,R=v,M=v+t.length,A=v+t.length+1,E=v+1;r.push(R,M,E),r.push(A,E,M)}this.setIndex(r),this.setAttribute("position",new ae(a,3)),this.setAttribute("uv",new ae(o,2)),this.setAttribute("normal",new ae(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ma=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ve=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let y=m*d-a;for(let w=0;w<c;w++){let v=w*u-r;p.push(v,-y,0),_.push(0,0,1),g.push(w/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let w=y+c*m,v=y+c*(m+1),R=y+1+c*(m+1),M=y+1+c*m;f.push(w,v,M),f.push(v,R,M)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},es=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,p=new ht;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let y=m+g,w=y,v=y+n+1,R=y+n+2,M=y+1;o.push(w,v,M),o.push(v,R,M)}}this.setIndex(o),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},hn=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],w=m/n,v=a+w*o,R=t*Math.cos(v),M=Math.sqrt(t*t-R*R),A=0;m===0&&a===0?A=.5/e:m===n&&l===Math.PI&&(A=-.5/e);for(let E=0;E<=e;E++){let L=E/e,T=s+L*r;u.x=-M*Math.cos(T),u.y=R,u.z=M*Math.sin(T),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(L+A,1-w),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let w=h[m][y+1],v=h[m][y],R=h[m+1][y],M=h[m+1][y+1];(m!==0||a>0)&&f.push(w,v,M),(m!==n-1||l<Math.PI)&&f.push(v,R,M)}this.setIndex(f),this.setAttribute("position",new ae(p,3)),this.setAttribute("normal",new ae(_,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Pn=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(y),f.y=(t+e*Math.cos(g))*Math.sin(y),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ea=class i extends Te{constructor(t=new xa(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ht,h=new I,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ae(u,3)),this.setAttribute("normal",new ae(d,3)),this.setAttribute("uv",new ae(f,2));function _(){for(let w=0;w<e;w++)g(w);g(r===!1?e:0),y(),m()}function g(w){h=t.getPointAt(w/e,h);let v=a.normals[w],R=a.binormals[w];for(let M=0;M<=s;M++){let A=M/s*Math.PI*2,E=Math.sin(A),L=-Math.cos(A);l.x=L*v.x+E*R.x,l.y=L*v.y+E*R.y,l.z=L*v.z+E*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let w=1;w<=e;w++)for(let v=1;v<=s;v++){let R=(s+1)*(w-1)+(v-1),M=(s+1)*w+(v-1),A=(s+1)*w+v,E=(s+1)*(w-1)+v;p.push(R,M,E),p.push(M,A,E)}}function y(){for(let w=0;w<=e;w++)for(let v=0;v<=s;v++)c.x=w/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new xl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},wa=class extends Te{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,_=Math.min(o.count,d+f);p<_;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),y=o.getX(p+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,y),_d(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),_d(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ae(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Jn={clone:Ls,merge:vn},u0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,d0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=u0,this.fragmentShader=d0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=h0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new he().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ar=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},nn=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ta=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Za,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Ul,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vl=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bl=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Sl=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yh,endingEnd:yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vh:r=t,o=2*e-n;break;case bh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:a=t,l=2*n-e;break;case bh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,y=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+y*a[c+R]+w*a[l+R]+v*a[u+R];return r}},Ml=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},El=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wl=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,y=u[m],w=u[m+1],v=t*d+p*2,R=h[v],M=h[v+1],A=p0(n,e,y,R,s);r[p]=Af(A,_,w,M,g)}return r}};zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),jo(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new El(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ml(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ta:e=this.InterpolantFactoryMethodDiscrete;break;case ll:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break;case xh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return se("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ta;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Zo;case this.InterpolantFactoryMethodBezier:return xh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;jo(this.settings)&&(yd(this.settings.inTangents,t),yd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;jo(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(re("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(re("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){re("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){re("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){re("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,jo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=ll;is=class extends zn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=ta;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;Tl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Tl.prototype.ValueTypeName="color";Cl=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Cl.prototype.ValueTypeName="number";Rl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;ss=class extends zn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=ta;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;Il=class extends zn{constructor(t,e,n,s){super(t,e,n,s)}};Il.prototype.ValueTypeName="vector";Pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_f=new Pl,Ll=class{constructor(t){this.manager=t!==void 0?t:_f,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";_r=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ra=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ah=new ve,bd=new I,Sd=new I,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;bd.setFromMatrixPosition(t.matrixWorld),e.position.copy(bd),Sd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ah.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ah,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jo=new I,Yo=new Mn,di=new I,Pa=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jo,Yo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Yo,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Jo,Yo,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jo,Yo,di.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new I,Md=new ht,Ed=new ht,$e=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,Md,Ed),e.subVectors(Ed,Md)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Kr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Th=class extends Ia{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Th}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ws=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ch=class extends Ia{constructor(){super(new ws(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Ch}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Da=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},as=class extends la{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},Qs=-90,Zs=1,xr=class extends en{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Qs,Zs,t,e);s.layers=this.layers,this.add(s);let r=new $e(Qs,Zs,t,e);r.layers=this.layers,this.add(r);let a=new $e(Qs,Zs,t,e);a.layers=this.layers,this.add(a);let o=new $e(Qs,Zs,t,e);o.layers=this.layers,this.add(o);let l=new $e(Qs,Zs,t,e);l.layers=this.layers,this.add(l);let c=new $e(Qs,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dl=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ua=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=m0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};eu="\\[\\]\\.:\\/",g0=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",A0="[^"+eu.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",nu),x0=/(WCOD+)?/.source.replace("WCOD",A0),y0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),v0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),b0=new RegExp("^"+_0+x0+y0+v0+"$"),S0=["material","materials","bones","map"],Ko=["__proto__","constructor","prototype"],Rh=class{constructor(t,e,n){let s=n||Ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ne=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g0,"")}static parseTrackName(t){let e=b0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);S0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){se("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ko.includes(n)||Ko.includes(e.objectIndex)||Ko.includes(s)||Ko.includes(r)){re("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){re("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){re("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){re("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){re("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){re("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){re("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;re("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){re("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){re("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ne.Composite=Rh;Ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ne.prototype.GetterByBindingType=[Ne.prototype._getValue_direct,Ne.prototype._getValue_array,Ne.prototype._getValue_arrayElement,Ne.prototype._getValue_toArray];Ne.prototype.SetterByBindingTypeAndVersioning=[[Ne.prototype._setValue_direct,Ne.prototype._setValue_direct_setNeedsUpdate,Ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_array,Ne.prototype._setValue_array_setNeedsUpdate,Ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_arrayElement,Ne.prototype._setValue_arrayElement_setNeedsUpdate,Ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ne.prototype._setValue_fromArray,Ne.prototype._setValue_fromArray_setNeedsUpdate,Ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];cy=new Float32Array(1),wd=new ve,Na=class{constructor(t,e,n=0,s=1/0){this.ray=new Li(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):re("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return wd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wd),this}intersectObject(t,e=!0,n=[]){return Ih(t,this,n,e),n.sort(Td),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ih(t[s],this,n,e);return n.sort(Td),n}};yr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Ph=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Cd=new I,Qo=new I,$s=new I,tr=new I,_h=new I,M0=new I,E0=new I,Fa=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Cd.subVectors(t,this.start),Qo.subVectors(this.end,this.start);let n=Qo.dot(Qo);if(n===0)return 0;let r=Qo.dot(Cd)/n;return e&&(r=ce(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=M0,n=E0){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;$s.subVectors(c,o),tr.subVectors(h,l),_h.subVectors(o,l);let u=$s.dot($s),d=tr.dot(tr),f=tr.dot(_h);if(u<=s&&d<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=ce(a,0,1);else{let p=$s.dot(_h);if(d<=s)a=0,r=ce(-p/u,0,1);else{let _=$s.dot(tr),g=u*d-_*_;g!==0?r=ce((_*f-p*d)/g,0,1):r=0,a=(_*r+f)/d,a<0?(a=0,r=ce(-p/u,0,1)):a>1&&(a=1,r=ce((_-p)/u,0,1))}}return e.copy(o).addScaledVector($s,r),n.copy(l).addScaledVector(tr,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ba=class extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?se("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function zf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function P0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function Sc(i,t,e){return new no(i,{minFilter:Is,generateMipmaps:t,type:dn,colorSpace:ea,depthBuffer:e})}function wr(i,t,e){return new ze({name:i,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Xe,blending:Bi,depthTest:!1,depthWrite:!1})}function xf(i){return wr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(i){return wr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function fA(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function mA(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(R){let M=R.isScene===!0?R.background:null;if(M&&M.isTexture){let A=M.mapping;(A===ki||A===hs||A===Wa||A===qa)&&R.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(R):M=t.get(M)}return M}function g(R){let M=R.background,A=f.get(R);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},f.set(R,A));let E=R.backgroundBlurriness;if(A.texture!==M||A.version!==M.pmremVersion||A.blurriness!==E){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new ou(i)),A.renderTarget=p.fromTexture(M,E,A.renderTarget),A.texture!==M&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),M.addEventListener("dispose",A.onTextureDispose),A.texture=M),A.version=M.pmremVersion,A.blurriness=E}return A.renderTarget.texture}function m(R){let M=!1,A=_(R);A===null?w(a,o):A&&A.isColor&&(w(A,1),M=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(R,M){let A=_(M);A&&A.isCubeTexture?(c===void 0&&(c=new Se(new cn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ls(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,L,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(pA.makeRotationFromEuler(M.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=_e.getTransfer(A.colorSpace)!==Ce,(h!==A||u!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Se(new Ve(2,2),new ze({name:"BackgroundMaterial",uniforms:Ls(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_e.getTransfer(A.colorSpace)!==Ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function w(R,M){R.getRGB(yc,tu(i)),e.buffers.color.setClear(yc.r,yc.g,yc.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,M=1){a.set(R),o=M,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,w(a,o)},render:m,addToRenderList:y,dispose:v}}function gA(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,H,F,V,X){let K=!1,W=u(D,V,F,H);r!==W&&(r=W,c(r.object)),K=f(D,V,F,X),K&&p(D,V,F,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(D,H,F,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,H,F,V){let X=V.wireframe===!0,K=n[H.id];K===void 0&&(K={},n[H.id]=K);let W=D.isInstancedMesh===!0?D.id:0,it=K[W];it===void 0&&(it={},K[W]=it);let j=it[F.id];j===void 0&&(j={},it[F.id]=j);let G=j[X];return G===void 0&&(G=d(l()),j[X]=G),G}function d(D){let H=[],F=[],V=[];for(let X=0;X<e;X++)H[X]=0,F[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:F,attributeDivisors:V,object:D,attributes:{},index:null}}function f(D,H,F,V){let X=r.attributes,K=H.attributes,W=0,it=F.getAttributes();for(let j in it)if(it[j].location>=0){let ut=X[j],wt=K[j];if(wt===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(wt=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(wt=D.instanceColor)),ut===void 0||ut.attribute!==wt||wt&&ut.data!==wt.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function p(D,H,F,V){let X={},K=H.attributes,W=0,it=F.getAttributes();for(let j in it)if(it[j].location>=0){let ut=K[j];ut===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(ut=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(ut=D.instanceColor));let wt={};wt.attribute=ut,ut&&ut.data&&(wt.data=ut.data),X[j]=wt,W++}r.attributes=X,r.attributesNum=W,r.index=V}function _(){let D=r.newAttributes;for(let H=0,F=D.length;H<F;H++)D[H]=0}function g(D){m(D,0)}function m(D,H){let F=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;F[D]=1,V[D]===0&&(i.enableVertexAttribArray(D),V[D]=1),X[D]!==H&&(i.vertexAttribDivisor(D,H),X[D]=H)}function y(){let D=r.newAttributes,H=r.enabledAttributes;for(let F=0,V=H.length;F<V;F++)H[F]!==D[F]&&(i.disableVertexAttribArray(F),H[F]=0)}function w(D,H,F,V,X,K,W){W===!0?i.vertexAttribIPointer(D,H,F,X,K):i.vertexAttribPointer(D,H,F,V,X,K)}function v(D,H,F,V){_();let X=V.attributes,K=F.getAttributes(),W=H.defaultAttributeValues;for(let it in K){let j=K[it];if(j.location>=0){let G=X[it];if(G===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(G=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(G=D.instanceColor)),G!==void 0){let ut=G.normalized,wt=G.itemSize,jt=t.get(G);if(jt===void 0)continue;let et=jt.buffer,Tt=jt.type,Pt=jt.bytesPerElement,qt=Tt===i.INT||Tt===i.UNSIGNED_INT||G.gpuType===Fl;if(G.isInterleavedBufferAttribute){let It=G.data,Xt=It.isInterleavedBuffer===!0?It.stride:It.itemSize,dt=G.offset;if(It.isInstancedInterleavedBuffer||It.isInstancedBufferAttribute){for(let gt=0;gt<j.locationSize;gt++)m(j.location+gt,It.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let gt=0;gt<j.locationSize;gt++)g(j.location+gt);i.bindBuffer(i.ARRAY_BUFFER,et);for(let gt=0;gt<j.locationSize;gt++)w(j.location+gt,wt/j.locationSize,Tt,ut,Xt*Pt,(dt+wt/j.locationSize*gt)*Pt,qt)}else{if(G.isInstancedBufferAttribute){for(let It=0;It<j.locationSize;It++)m(j.location+It,G.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let It=0;It<j.locationSize;It++)g(j.location+It);i.bindBuffer(i.ARRAY_BUFFER,et);for(let It=0;It<j.locationSize;It++)w(j.location+It,wt/j.locationSize,Tt,ut,wt*Pt,wt/j.locationSize*It*Pt,qt)}}else if(W!==void 0){let ut=W[it];if(ut!==void 0)switch(ut.length){case 2:i.vertexAttrib2fv(j.location,ut);break;case 3:i.vertexAttrib3fv(j.location,ut);break;case 4:i.vertexAttrib4fv(j.location,ut);break;default:i.vertexAttrib1fv(j.location,ut)}}}}y()}function R(){L();for(let D in n){let H=n[D];for(let F in H){let V=H[F];for(let X in V){let K=V[X];for(let W in K)h(K[W].object),delete K[W];delete V[X]}}delete n[D]}}function M(D){if(n[D.id]===void 0)return;let H=n[D.id];for(let F in H){let V=H[F];for(let X in V){let K=V[X];for(let W in K)h(K[W].object),delete K[W];delete V[X]}}delete n[D.id]}function A(D){for(let H in n){let F=n[H];for(let V in F){let X=F[V];if(X[D.id]===void 0)continue;let K=X[D.id];for(let W in K)h(K[W].object),delete K[W];delete X[D.id]}}}function E(D){for(let H in n){let F=n[H],V=D.isInstancedMesh===!0?D.id:0,X=F[V];if(X!==void 0){for(let K in X){let W=X[K];for(let it in W)h(W[it].object),delete W[it];delete X[K]}delete F[V],Object.keys(F).length===0&&delete n[H]}}}function L(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:M,releaseStatesOfObject:E,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function AA(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _A(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let E=A===dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Ln&&A!==Tn&&!E&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(se("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&se("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&se("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:R,samples:M}}function xA(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new he,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let y=r?0:n,w=y*4,v=m.clippingState||null;l.value=v,v=h(p,d,w,f);for(let R=0;R!==w;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let w=0,v=f;w!==_;++w,v+=4)a.copy(u[w]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function EA(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gf}u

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
	`)}function wA(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Vf}},`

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
	`)}function TA(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vA}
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
	`)}function CA(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Wa||f===qa)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new no(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Wa||f===qa,_=f===ki||f===hs;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Er(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let y=d.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Er(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Wa?d.mapping=ki:f===qa&&(d.mapping=hs),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function RA(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&pi("WebGLRenderer: "+n+" extension not supported."),s}}}function IA(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,w=g.count>=65535?hr:cr,v=new w(Math.ceil(y/3)*6,1),R=v.array;if(_!==null){let A=_.array;m=_.version;for(let E=0,L=0;E<y;E+=3){let T=A[E+0],D=A[E+1],H=A[E+2];R[L++]=T,R[L++]=D,R[L++]=D,R[L++]=H,R[L++]=H,R[L++]=T}}else{m=g.version;for(let A=0,E=0;A<y;A+=3){let L=A+0,T=A+1,D=A+2;R[E++]=L,R[E++]=T,R[E++]=T,R[E++]=D,R[E++]=D,R[E++]=L}}v.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function PA(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function LA(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:re("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function DA(i,t,e){let n=new WeakMap,s=new we;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let L=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let v=o.attributes.position.count*w,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*R*4*u),A=new ra(M,v,R,u);A.type=Tn,A.needsUpdate=!0;let E=w*4;for(let T=0;T<u;T++){let D=g[T],H=m[T],F=y[T],V=v*R*4*T;for(let X=0;X<D.count;X++){let K=X*E;f===!0&&(s.fromBufferAttribute(D,X),M[V+K+0]=s.x,M[V+K+1]=s.y,M[V+K+2]=s.z,M[V+K+3]=0),p===!0&&(s.fromBufferAttribute(H,X),M[V+K+4]=s.x,M[V+K+5]=s.y,M[V+K+6]=s.z,M[V+K+7]=0),_===!0&&(s.fromBufferAttribute(F,X),M[V+K+8]=s.x,M[V+K+9]=s.y,M[V+K+10]=s.z,M[V+K+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ht(v,R)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function UA(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function FA(i,t,e,n,s,r){let a=new qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Te;h.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ae([0,2,0,0,2,0],2));let u=new Ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Se(h,u),f=new ws(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,w=[],v=!1,R=performance.now();this.setSize=function(M,A){a.setSize(M,A),o!==null&&o.setSize(M,A),l!==null&&l.setSize(M,A);for(let E=0;E<w.length;E++){let L=w[E];L.setSize&&L.setSize(M,A)}},this.setEffects=function(M){w=M,v=w.length>0&&w[0].isRenderPass===!0;let A=a.width,E=a.height;w.length>0&&o===null&&(o=new qe(A,E,{type:dn,depthBuffer:!1,stencilBuffer:!1}),l=new qe(A,E,{type:dn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&w.some(T=>T.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ni(A,E),r===!0&&(c.format=xi,c.type=Ps)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let T=0;T<w.length;T++){let D=w[T];D.setSize&&D.setSize(A,E),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,A){if(g||M.toneMapping===_i&&w.length===0)return!1;if(y=A,A!==null){let E=A.width,L=A.height;(a.width!==E||a.height!==L)&&this.setSize(E,L)}return v===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=_i,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=m,g=!0;let A=performance.now(),E=(A-R)/1e3;R=A;let L=a,T=o;for(let D=0;D<w.length;D++){let H=w[D];H.enabled!==!1&&(H.render(M,T,L,E),H.needsSwap!==!1&&(L=T,T=T===o?l:o))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,u.defines={},_e.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let D=NA[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(d,f),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Sf[s];if(r===void 0&&(r=new Float32Array(s),Sf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ec(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function BA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function OA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Je(e,t)}}function kA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Je(e,t)}}function zA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Je(e,t)}}function HA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;Tf.set(n),i.uniformMatrix2fv(this.addr,!1,Tf),Je(e,n)}}function GA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;wf.set(n),i.uniformMatrix3fv(this.addr,!1,wf),Je(e,n)}}function VA(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(je(e,n))return;Ef.set(n),i.uniformMatrix4fv(this.addr,!1,Ef),Je(e,n)}}function WA(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Je(e,t)}}function XA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Je(e,t)}}function jA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Je(e,t)}}function JA(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function YA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Je(e,t)}}function KA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Je(e,t)}}function QA(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Je(e,t)}}function wc(i){return i.version===0&&(i.compareFunction=jh,i.needsUpdate=!0),i}function ZA(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wc(qf):r=Wf,e.setTexture2D(t||r,s)}function $A(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jf,s)}function t_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wc(Xf):r=Yf,e.setTextureCube(t||r,s)}function e_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||jf,s)}function n_(i){switch(i){case 5126:return BA;case 35664:return OA;case 35665:return kA;case 35666:return zA;case 35674:return HA;case 35675:return GA;case 35676:return VA;case 5124:case 35670:return WA;case 35667:case 35671:return qA;case 35668:case 35672:return XA;case 35669:case 35673:return jA;case 5125:return JA;case 36294:return YA;case 36295:return KA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return ZA;case 35679:case 36299:case 36307:return $A;case 35680:case 36300:case 36308:case 36293:return t_;case 36289:case 36303:case 36311:case 36292:return e_}}function i_(i,t){i.uniform1fv(this.addr,t)}function s_(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function r_(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function a_(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function o_(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l_(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function c_(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function h_(i,t){i.uniform1iv(this.addr,t)}function u_(i,t){i.uniform2iv(this.addr,t)}function d_(i,t){i.uniform3iv(this.addr,t)}function f_(i,t){i.uniform4iv(this.addr,t)}function p_(i,t){i.uniform1uiv(this.addr,t)}function m_(i,t){i.uniform2uiv(this.addr,t)}function g_(i,t){i.uniform3uiv(this.addr,t)}function A_(i,t){i.uniform4uiv(this.addr,t)}function __(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wc(qf):a=Wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function x_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Jf,r[a])}function y_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wc(Xf):a=Yf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function v_(i,t,e){let n=this.cache,s=t.length,r=Ec(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||jf,r[a])}function b_(i){switch(i){case 5126:return i_;case 35664:return s_;case 35665:return r_;case 35666:return a_;case 35674:return o_;case 35675:return l_;case 35676:return c_;case 5124:case 35670:return h_;case 35667:case 35671:return u_;case 35668:case 35672:return d_;case 35669:case 35673:return f_;case 5125:return p_;case 36294:return m_;case 36295:return g_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return __;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return y_;case 36289:case 36303:case 36311:case 36292:return v_}}function Cf(i,t){i.seq.push(t),i.map[t.id]=t}function S_(i,t,e){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),a=ru.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Cf(e,c===void 0?new lu(o,i,t):new cu(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new hu(o),Cf(e,u)),e=u}}}function Rf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function w_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function T_(i){_e._getMatrix(If,_e.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return se("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+w_(i.getShaderSource(t),o)}else return r}function C_(i,t){let e=T_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function I_(i,t){let e=R_[t];return e===void 0?(se("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function P_(){_e.getLuminanceCoefficients(vc);let i=vc.x.toFixed(4),t=vc.y.toFixed(4),e=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function D_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function eo(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function uu(i){return i.replace(N_,F_)}function F_(i,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uu(e)}function Uf(i){return i.replace(B_,O_)}function O_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function z_(i){return k_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function G_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":H_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function W_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":V_[i.combine]||"ENVMAP_BLENDING_NONE"}function q_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=z_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=G_(e),u=W_(e),d=L_(e),f=D_(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(eo).join(`
`),g.length>0&&(g+=`
`)):(_=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),g=[Nf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_i?"#define TONE_MAPPING":"",e.toneMapping!==_i?me.tonemapping_pars_fragment:"",e.toneMapping!==_i?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,C_("linearToOutputTexel",e.outputColorSpace),P_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),a=uu(a),a=Lf(a,e),a=Df(a,e),o=uu(o),o=Lf(o,e),o=Df(o,e),a=Uf(a),o=Uf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,w=m+g+o,v=Rf(s,s.VERTEX_SHADER,y),R=Rf(s,s.FRAGMENT_SHADER,w);s.attachShader(p,v),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(T){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",H=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(R)||"",V=D.trim(),X=H.trim(),K=F.trim(),W=!0,it=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,R);else{let j=Pf(s,v,"vertex"),G=Pf(s,R,"fragment");re("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+V+`
`+j+`
`+G)}else V!==""?se("WebGLProgram: Program Info Log:",V):(X===""||K==="")&&(it=!1);it&&(T.diagnostics={runnable:W,programLog:V,vertexShader:{log:X,prefix:_},fragmentShader:{log:K,prefix:g}})}s.deleteShader(v),s.deleteShader(R),A=new Mr(s,p),E=U_(s,p)}let A;this.getUniforms=function(){return A===void 0&&M(this),A};let E;this.getAttributes=function(){return E===void 0&&M(this),E};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,M_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}function j_(i){return i===us||i===Ka||i===Qa}function J_(i,t,e,n,s,r){let a=new or,o=new du,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,E,L,T,D,H){let F=T.fog,V=D.geometry,X=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?T.environment:null,K=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,W=t.get(A.envMap||X,K),it=d[A.type],j=n.precision;A.precision!==null&&(j=n.getMaxPrecision(A.precision),j!==A.precision&&se("WebGLProgram.getParameters:",A.precision,"not supported, using",j,"instead."));let G=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ut=G!==void 0?G.length:0,wt=0;V.morphAttributes.position!==void 0&&(wt=1),V.morphAttributes.normal!==void 0&&(wt=2),V.morphAttributes.color!==void 0&&(wt=3);let jt,et,Tt,Pt;if(it){let zt=Cn[it];jt=zt.vertexShader,et=zt.fragmentShader}else{jt=A.vertexShader,et=A.fragmentShader;let zt=o.getVertexShaderStage(A),de=o.getFragmentShaderStage(A);o.update(A,zt,de),Tt=zt.id,Pt=de.id}let qt=i.getRenderTarget(),It=i.state.buffers.depth.getReversed(),Xt=D.isInstancedMesh===!0,dt=D.isBatchedMesh===!0,gt=!!A.map,_t=!!A.matcap,Ct=!!W,st=Ct&&W.isPMREMTexture===!0,pt=!!A.aoMap,ft=!!A.lightMap,At=!!A.bumpMap&&A.wireframe===!1,lt=!!A.normalMap,Gt=!!A.displacementMap,Mt=!!A.emissiveMap,Vt=!!A.metalnessMap,Jt=!!A.roughnessMap,oe=A.anisotropy>0,N=A.clearcoat>0,Me=A.diffuseRoughness>0,ee=A.dispersion>0,fe=A.retroreflectivity>0,mt=A.iridescence>0,xe=A.sheen>0,te=A.transmission>0,Y=oe&&!!A.anisotropyMap,b=N&&!!A.clearcoatMap,x=N&&!!A.clearcoatNormalMap,U=N&&!!A.clearcoatRoughnessMap,nt=Me&&!!A.diffuseRoughnessMap,ot=mt&&!!A.iridescenceMap,bt=mt&&!!A.iridescenceThicknessMap,Et=xe&&!!A.sheenColorMap,q=xe&&!!A.sheenRoughnessMap,$=!!A.specularMap,St=!!A.specularColorMap,Dt=!!A.specularIntensityMap,P=te&&!!A.transmissionMap,ct=te&&!!A.thicknessMap,yt=!!A.gradientMap,Rt=!!A.alphaMap,Nt=A.alphaTest>0,Ft=!!A.alphaHash,ne=!!A.extensions,vt=_i;A.toneMapped&&(qt===null||qt.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ue=st?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Qt={shaderID:it,shaderType:A.type,shaderName:A.name,vertexShader:jt,fragmentShader:et,defines:A.defines,customVertexShaderID:Tt,customFragmentShaderID:Pt,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:j,batching:dt,batchingColor:dt&&D._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&D.instanceColor!==null,instancingMorph:Xt&&D.morphTexture!==null,outputColorSpace:qt===null?i.outputColorSpace:qt.isXRRenderTarget===!0?qt.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:gt,matcap:_t,envMap:Ct,envMapMode:Ct&&W.mapping,envMapPMREM:st,envMapMaxLod:st?ue.length-1:null,envMapSize:st?ue[0].width:null,aoMap:pt,lightMap:ft,bumpMap:At,normalMap:lt,displacementMap:Gt,emissiveMap:Mt,normalMapObjectSpace:lt&&A.normalMapType===tf,normalMapTangentSpace:lt&&A.normalMapType===Za,packedNormalMap:lt&&A.normalMapType===Za&&j_(A.normalMap.format),metalnessMap:Vt,roughnessMap:Jt,anisotropy:oe,anisotropyMap:Y,clearcoat:N,clearcoatMap:b,clearcoatNormalMap:x,clearcoatRoughnessMap:U,diffuseRoughness:Me,diffuseRoughnessMap:nt,dispersion:ee,retroreflection:fe,iridescence:mt,iridescenceMap:ot,iridescenceThicknessMap:bt,sheen:xe,sheenColorMap:Et,sheenRoughnessMap:q,specularMap:$,specularColorMap:St,specularIntensityMap:Dt,transmission:te,transmissionMap:P,thicknessMap:ct,gradientMap:yt,opaque:A.transparent===!1&&A.blending===br&&A.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Nt,alphaHash:Ft,combine:A.combine,mapUv:gt&&f(A.map.channel),aoMapUv:pt&&f(A.aoMap.channel),lightMapUv:ft&&f(A.lightMap.channel),bumpMapUv:At&&f(A.bumpMap.channel),normalMapUv:lt&&f(A.normalMap.channel),displacementMapUv:Gt&&f(A.displacementMap.channel),emissiveMapUv:Mt&&f(A.emissiveMap.channel),metalnessMapUv:Vt&&f(A.metalnessMap.channel),roughnessMapUv:Jt&&f(A.roughnessMap.channel),anisotropyMapUv:Y&&f(A.anisotropyMap.channel),clearcoatMapUv:b&&f(A.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:nt&&f(A.diffuseRoughnessMap.channel),iridescenceMapUv:ot&&f(A.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&f(A.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&f(A.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(A.sheenRoughnessMap.channel),specularMapUv:$&&f(A.specularMap.channel),specularColorMapUv:St&&f(A.specularColorMap.channel),specularIntensityMapUv:Dt&&f(A.specularIntensityMap.channel),transmissionMapUv:P&&f(A.transmissionMap.channel),thicknessMapUv:ct&&f(A.thicknessMap.channel),alphaMapUv:Rt&&f(A.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(lt||oe),vertexNormals:!!V.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(gt||Rt),fog:!!F,useFog:A.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||V.attributes.normal===void 0&&lt===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:It,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ut,morphTextureStride:wt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(zt=>zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:gt&&A.map.isVideoTexture===!0&&_e.getTransfer(A.map.colorSpace)===Ce,decodeVideoTextureEmissive:Mt&&A.emissiveMap.isVideoTexture===!0&&_e.getTransfer(A.emissiveMap.colorSpace)===Ce,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===un,flipSided:A.side===Xe,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ne&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&A.extensions.multiDraw===!0||dt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function _(A){let E=[];if(A.shaderID?E.push(A.shaderID):(E.push(A.customVertexShaderID),E.push(A.customFragmentShaderID)),A.defines!==void 0)for(let L in A.defines)E.push(L),E.push(A.defines[L]);return A.isRawShaderMaterial===!1&&(g(E,A),m(E,A)),E.push(A.customProgramCacheKey),E.join()}function g(A,E){A.push(E.precision),A.push(E.outputColorSpace),A.push(E.envMapMode),A.push(E.envMapPMREM),A.push(E.envMapMaxLod),A.push(E.envMapSize),A.push(E.mapUv),A.push(E.alphaMapUv),A.push(E.lightMapUv),A.push(E.aoMapUv),A.push(E.bumpMapUv),A.push(E.normalMapUv),A.push(E.displacementMapUv),A.push(E.emissiveMapUv),A.push(E.metalnessMapUv),A.push(E.roughnessMapUv),A.push(E.anisotropyMapUv),A.push(E.clearcoatMapUv),A.push(E.clearcoatNormalMapUv),A.push(E.clearcoatRoughnessMapUv),A.push(E.diffuseRoughnessMapUv),A.push(E.iridescenceMapUv),A.push(E.iridescenceThicknessMapUv),A.push(E.sheenColorMapUv),A.push(E.sheenRoughnessMapUv),A.push(E.specularMapUv),A.push(E.specularColorMapUv),A.push(E.specularIntensityMapUv),A.push(E.transmissionMapUv),A.push(E.thicknessMapUv),A.push(E.combine),A.push(E.fogExp2),A.push(E.sizeAttenuation),A.push(E.morphTargetsCount),A.push(E.numSunLights),A.push(E.numDirLights),A.push(E.numPointLights),A.push(E.numSpotLights),A.push(E.numSpotLightMaps),A.push(E.numHemiLights),A.push(E.numRectAreaLights),A.push(E.numSunLightShadows),A.push(E.numDirLightShadows),A.push(E.numPointLightShadows),A.push(E.numSpotLightShadows),A.push(E.numSpotLightShadowsWithMaps),A.push(E.numLightProbeGrids),A.push(E.shadowMapType),A.push(E.toneMapping),A.push(E.numClippingPlanes),A.push(E.numClipIntersection),A.push(E.depthPacking)}function m(A,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function y(A){let E=d[A.type],L;if(E){let T=Cn[E];L=Jn.clone(T.uniforms)}else L=A.uniforms;return L}function w(A,E){let L=h.get(E);return L!==void 0?++L.usedTimes:(L=new q_(i,E,A,s),c.push(L),h.set(E,L)),L}function v(A){if(--A.usedTimes===0){let E=c.indexOf(A);c[E]=c[c.length-1],c.pop(),h.delete(A.cacheKey),A.destroy()}}function R(A){o.remove(A)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:M}}function Y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function K_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Bf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=g,y.group=m),t++,y}function l(d,f,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let w=o(d,f,p,_,g,m);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):e.push(w)}function c(d,f,p,_,g,m){let y=o(d,f,p,_,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||K_),n.length>1&&n.sort(f||Ff),s.length>1&&s.sort(f||Ff)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Q_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Bf,i.set(n,[a])):s>=r.length?(a=new Bf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Z_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function ex(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function nx(i){let t=new Z_,e=$_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new ve,a=new ve;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,y=0,w=0,v=0,R=0,M=0,A=0,E=0,L=0;c.sort(ex);for(let D=0,H=c.length;D<H;D++){let F=c[D],V=F.color,X=F.intensity,K=F.distance,W=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===us?W=F.shadow.map.texture:W=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=V.r*X,u+=V.g*X,d+=V.b*X;else if(F.isSunLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,G=e.get(F);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[p]=G,n.sunShadowMap[p]=W;let ut=j.getViewportCount();for(let wt=0;wt<ut;wt++)n.sunShadowMatrix[_+wt]=j.getMatrix(wt),n.sunShadowCascade[_+wt]=j._cascadeData[wt];_+=ut,p++}n.sun[f]=it,f++}else if(F.isDirectionalLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let j=F.shadow,G=e.get(F);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.directionalShadow[g]=G,n.directionalShadowMap[g]=W,n.directionalShadowMatrix[g]=F.shadow.matrix,R++}n.directional[g]=it,g++}else if(F.isSpotLight){let it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(V).multiplyScalar(X),it.distance=K,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,n.spot[y]=it;let j=F.shadow;if(F.map&&(n.spotLightMap[E]=F.map,E++,j.updateMatrices(F),F.castShadow&&L++),n.spotLightMatrix[y]=j.matrix,F.castShadow){let G=e.get(F);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,n.spotShadow[y]=G,n.spotShadowMap[y]=W,A++}y++}else if(F.isRectAreaLight){let it=t.get(F);it.color.copy(V).multiplyScalar(X),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),n.rectArea[w]=it,w++}else if(F.isPointLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){let j=F.shadow,G=e.get(F);G.shadowIntensity=j.intensity,G.shadowBias=j.bias,G.shadowNormalBias=j.normalBias,G.shadowRadius=j.radius,G.shadowMapSize=j.mapSize,G.shadowCameraNear=j.camera.near,G.shadowCameraFar=j.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=F.shadow.matrix,M++}n.point[m]=it,m++}else if(F.isHemisphereLight){let it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(X),it.groundColor.copy(F.groundColor).multiplyScalar(X),n.hemi[v]=it,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=kt.LTC_FLOAT_1,n.rectAreaLTC2=kt.LTC_FLOAT_2):(n.rectAreaLTC1=kt.LTC_HALF_1,n.rectAreaLTC2=kt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.sunLength!==f||T.directionalLength!==g||T.pointLength!==m||T.spotLength!==y||T.rectAreaLength!==w||T.hemiLength!==v||T.numSunShadows!==p||T.numDirectionalShadows!==R||T.numPointShadows!==M||T.numSpotShadows!==A||T.numSpotMaps!==E)&&(n.sun.length=f,n.directional.length=g,n.spot.length=y,n.rectArea.length=w,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+E-L,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=L,T.sunLength=f,T.directionalLength=g,T.pointLength=m,T.spotLength=y,T.rectAreaLength=w,T.hemiLength=v,T.numSunShadows=p,T.numDirectionalShadows=R,T.numPointShadows=M,T.numSpotShadows=A,T.numSpotMaps=E,n.version=tx++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(v.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Of(i){let t=new nx(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ix(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Of(i),t.set(s,[o])):r>=a.length?(o=new Of(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function lx(i,t,e){let n=new Qi,s=new ht,r=new ht,a=new we,o=new vl,l=new bl,c={},h=e.maxTextureSize,u={[cs]:Xe,[Xe]:cs,[un]:un},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Se(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let m=this.type;this.render=function(M,A,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Pd&&(se("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let L=i.getRenderTarget(),T=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Bi),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=m!==this.type;F&&A.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=M.length;V<X;V++){let K=M[V],W=K.shadow;if(W===void 0){se("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let it=W.getFrameExtents();s.multiply(it),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,W.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||F===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===vr){if(K.isPointLight){se("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new qe(s.x,s.y,{format:us,type:dn,minFilter:ln,magFilter:ln,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new Ni(s.x,s.y,Tn),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=mi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke}else K.isPointLight?(W.map=new no(s.x),W.map.depthTexture=new da(s.x,si)):(W.map=new qe(s.x,s.y),W.map.depthTexture=new Ni(s.x,s.y,si)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=mi,this.type===Ts?(W.map.depthTexture.compareFunction=j?Xh:qh,W.map.depthTexture.minFilter=ln,W.map.depthTexture.magFilter=ln):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=ke,W.map.depthTexture.magFilter=ke);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let G=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,E);let ut=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:E.layers;for(let wt=0;wt<G;wt++){let jt=W.getCamera(wt);if(K.isPointLight){let et=W.camera,Tt=W.matrix,Pt=K.distance||et.far;Pt!==et.far&&(et.far=Pt,et.updateProjectionMatrix()),to.setFromMatrixPosition(K.matrixWorld),et.position.copy(to),au.copy(et.position),au.add(ax[wt]),et.up.copy(ox[wt]),et.lookAt(au),et.updateMatrixWorld(),Tt.makeTranslation(-to.x,-to.y,-to.z),kf.multiplyMatrices(et.projectionMatrix,et.matrixWorldInverse),W._frustum.setFromProjectionMatrix(kf,et.coordinateSystem,et.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,wt),i.clear();else{wt===0&&(i.setRenderTarget(W.map),i.clear());let et=W.getViewport(wt);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),H.viewport(a)}n=W.getFrustum(wt),v(A,E,jt,K,ut,this.type)}W.isPointLightShadow!==!0&&this.type===vr&&y(W,E),W.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,T,D)};function y(M,A){let E=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new qe(s.x,s.y,{format:us,type:dn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,E,d,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,E,f,_,null)}function w(M,A,E,L){let T=null,D=E.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)T=D;else if(T=E.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let H=T.uuid,F=A.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let X=V[F];X===void 0&&(X=T.clone(),V[F]=X,A.addEventListener("dispose",R)),T=X}if(T.visible=A.visible,T.wireframe=A.wireframe,L===vr?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,E.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let H=i.properties.get(T);H.light=E}return T}function v(M,A,E,L,T,D){if(M.visible===!1)return;if(M.layers.test(T)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===vr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,M.matrixWorld);let V=t.update(M),X=M.material;if(Array.isArray(X)){let K=V.groups;for(let W=0,it=K.length;W<it;W++){let j=K[W],G=X[j.materialIndex];if(G&&G.visible){let ut=w(M,G,L,D);M.onBeforeShadow(i,M,A,E,V,ut,j),i.renderBufferDirect(E,null,V,ut,M,j),M.onAfterShadow(i,M,A,E,V,ut,j)}}}else if(X.visible){let K=w(M,X,L,D);M.onBeforeShadow(i,M,A,E,V,K,null),i.renderBufferDirect(E,null,V,K,M,null),M.onAfterShadow(i,M,A,E,V,K,null)}}let F=M.children;for(let V=0,X=F.length;V<X;V++)v(F[V],A,E,L,T,D)}function R(M){M.target.removeEventListener("dispose",R);for(let E in c){let L=c[E],T=M.target.uuid;T in L&&(L[T].dispose(),delete L[T])}}}function cx(i,t){function e(){let P=!1,ct=new we,yt=null,Rt=new we(0,0,0,0);return{setMask:function(Nt){yt!==Nt&&!P&&(i.colorMask(Nt,Nt,Nt,Nt),yt=Nt)},setLocked:function(Nt){P=Nt},setClear:function(Nt,Ft,ne,vt,ue){ue===!0&&(Nt*=vt,Ft*=vt,ne*=vt),ct.set(Nt,Ft,ne,vt),Rt.equals(ct)===!1&&(i.clearColor(Nt,Ft,ne,vt),Rt.copy(ct))},reset:function(){P=!1,yt=null,Rt.set(-1,0,0,0)}}}function n(){let P=!1,ct=!1,yt=null,Rt=null,Nt=null;return{setReversed:function(Ft){if(ct!==Ft){let ne=t.get("EXT_clip_control");Ft?ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.ZERO_TO_ONE_EXT):ne.clipControlEXT(ne.LOWER_LEFT_EXT,ne.NEGATIVE_ONE_TO_ONE_EXT),ct=Ft;let vt=Nt;Nt=null,this.setClear(vt)}},getReversed:function(){return ct},setTest:function(Ft){Ft?It(i.DEPTH_TEST):Xt(i.DEPTH_TEST)},setMask:function(Ft){yt!==Ft&&!P&&(i.depthMask(Ft),yt=Ft)},setFunc:function(Ft){if(ct&&(Ft=uf[Ft]),Rt!==Ft){switch(Ft){case tl:i.depthFunc(i.NEVER);break;case el:i.depthFunc(i.ALWAYS);break;case nl:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case il:i.depthFunc(i.EQUAL);break;case sl:i.depthFunc(i.GEQUAL);break;case rl:i.depthFunc(i.GREATER);break;case al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Rt=Ft}},setLocked:function(Ft){P=Ft},setClear:function(Ft){Nt!==Ft&&(Nt=Ft,ct&&(Ft=1-Ft),i.clearDepth(Ft))},reset:function(){P=!1,yt=null,Rt=null,Nt=null,ct=!1}}}function s(){let P=!1,ct=null,yt=null,Rt=null,Nt=null,Ft=null,ne=null,vt=null,ue=null;return{setTest:function(Qt){P||(Qt?It(i.STENCIL_TEST):Xt(i.STENCIL_TEST))},setMask:function(Qt){ct!==Qt&&!P&&(i.stencilMask(Qt),ct=Qt)},setFunc:function(Qt,zt,de){(yt!==Qt||Rt!==zt||Nt!==de)&&(i.stencilFunc(Qt,zt,de),yt=Qt,Rt=zt,Nt=de)},setOp:function(Qt,zt,de){(Ft!==Qt||ne!==zt||vt!==de)&&(i.stencilOp(Qt,zt,de),Ft=Qt,ne=zt,vt=de)},setLocked:function(Qt){P=Qt},setClear:function(Qt){ue!==Qt&&(i.clearStencil(Qt),ue=Qt)},reset:function(){P=!1,ct=null,yt=null,Rt=null,Nt=null,Ft=null,ne=null,vt=null,ue=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,y=null,w=null,v=null,R=null,M=null,A=null,E=new $t(0,0,0),L=0,T=!1,D=null,H=null,F=null,V=null,X=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,it=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=it>=1):j.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=it>=2);let G=null,ut={},wt=i.getParameter(i.SCISSOR_BOX),jt=i.getParameter(i.VIEWPORT),et=new we().fromArray(wt),Tt=new we().fromArray(jt);function Pt(P,ct,yt,Rt){let Nt=new Uint8Array(4),Ft=i.createTexture();i.bindTexture(P,Ft),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<yt;ne++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Rt,0,i.RGBA,i.UNSIGNED_BYTE,Nt):i.texImage2D(ct+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Nt);return Ft}let qt={};qt[i.TEXTURE_2D]=Pt(i.TEXTURE_2D,i.TEXTURE_2D,1),qt[i.TEXTURE_CUBE_MAP]=Pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),qt[i.TEXTURE_2D_ARRAY]=Pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),qt[i.TEXTURE_3D]=Pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),It(i.DEPTH_TEST),a.setFunc(nr),lt(!1),Gt(Lh),It(i.CULL_FACE),ft(Bi);function It(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Xt(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function dt(P,ct){return P===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ct&&d[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),d[i.DRAW_FRAMEBUFFER]=ct,d[i.READ_FRAMEBUFFER]=ct,!0):d[P]===ct?!1:(i.bindFramebuffer(P,ct),d[P]=ct,!0)}function gt(P){return P===i.FRAMEBUFFER&&(P=i.DRAW_FRAMEBUFFER),d[P]||null}function _t(P,ct){let yt=p,Rt=!1;if(P){yt=f.get(ct),yt===void 0&&(yt=[],f.set(ct,yt));let Nt=P.textures;if(yt.length!==Nt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Ft=0,ne=Nt.length;Ft<ne;Ft++)yt[Ft]=i.COLOR_ATTACHMENT0+Ft;yt.length=Nt.length,Rt=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Rt=!0);Rt&&i.drawBuffers(yt)}function Ct(P){return _!==P?(i.useProgram(P),_=P,!0):!1}let st={[Cs]:i.FUNC_ADD,[Dd]:i.FUNC_SUBTRACT,[Ud]:i.FUNC_REVERSE_SUBTRACT};st[Nd]=i.MIN,st[Fd]=i.MAX;let pt={[Bd]:i.ZERO,[Od]:i.ONE,[kd]:i.SRC_COLOR,[Nh]:i.SRC_ALPHA,[qd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[Hd]:i.DST_ALPHA,[zd]:i.ONE_MINUS_SRC_COLOR,[Fh]:i.ONE_MINUS_SRC_ALPHA,[Wd]:i.ONE_MINUS_DST_COLOR,[Gd]:i.ONE_MINUS_DST_ALPHA,[Xd]:i.CONSTANT_COLOR,[jd]:i.ONE_MINUS_CONSTANT_COLOR,[Jd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function ft(P,ct,yt,Rt,Nt,Ft,ne,vt,ue,Qt){if(P===Bi){g===!0&&(Xt(i.BLEND),g=!1);return}if(g===!1&&(It(i.BLEND),g=!0),P!==Ld){if(P!==m||Qt!==T){if((y!==Cs||R!==Cs)&&(i.blendEquation(i.FUNC_ADD),y=Cs,R=Cs),Qt)switch(P){case br:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:re("WebGLState: Invalid blending: ",P);break}else switch(P){case br:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Dh:re("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uh:re("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:re("WebGLState: Invalid blending: ",P);break}w=null,v=null,M=null,A=null,E.set(0,0,0),L=0,m=P,T=Qt}return}Nt=Nt||ct,Ft=Ft||yt,ne=ne||Rt,(ct!==y||Nt!==R)&&(i.blendEquationSeparate(st[ct],st[Nt]),y=ct,R=Nt),(yt!==w||Rt!==v||Ft!==M||ne!==A)&&(i.blendFuncSeparate(pt[yt],pt[Rt],pt[Ft],pt[ne]),w=yt,v=Rt,M=Ft,A=ne),(vt.equals(E)===!1||ue!==L)&&(i.blendColor(vt.r,vt.g,vt.b,ue),E.copy(vt),L=ue),m=P,T=!1}function At(P,ct){P.side===un?Xt(i.CULL_FACE):It(i.CULL_FACE);let yt=P.side===Xe;ct&&(yt=!yt),lt(yt),P.blending===br&&P.transparent===!1?ft(Bi):ft(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let Rt=P.stencilWrite;o.setTest(Rt),Rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Vt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(P){D!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),D=P)}function Gt(P){P!==Rd?(It(i.CULL_FACE),P!==H&&(P===Lh?i.cullFace(i.BACK):P===Id?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xt(i.CULL_FACE),H=P}function Mt(P){P!==F&&(W&&i.lineWidth(P),F=P)}function Vt(P,ct,yt){P?(It(i.POLYGON_OFFSET_FILL),(V!==ct||X!==yt)&&(V=ct,X=yt,a.getReversed()&&(ct=-ct,yt=-yt),i.polygonOffset(ct,yt))):Xt(i.POLYGON_OFFSET_FILL)}function Jt(P){P?It(i.SCISSOR_TEST):Xt(i.SCISSOR_TEST)}function oe(P){P===void 0&&(P=i.TEXTURE0+K-1),G!==P&&(i.activeTexture(P),G=P)}function N(P,ct,yt){yt===void 0&&(G===null?yt=i.TEXTURE0+K-1:yt=G);let Rt=ut[yt];Rt===void 0&&(Rt={type:void 0,texture:void 0},ut[yt]=Rt),(Rt.type!==P||Rt.texture!==ct)&&(G!==yt&&(i.activeTexture(yt),G=yt),i.bindTexture(P,ct||qt[P]),Rt.type=P,Rt.texture=ct)}function Me(){let P=ut[G];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ee(){try{i.compressedTexImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function fe(){try{i.compressedTexImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function mt(){try{i.texSubImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function xe(){try{i.texSubImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function te(){try{i.compressedTexSubImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function Y(){try{i.compressedTexSubImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function b(){try{i.texStorage2D(...arguments)}catch(P){re("WebGLState:",P)}}function x(){try{i.texStorage3D(...arguments)}catch(P){re("WebGLState:",P)}}function U(){try{i.texImage2D(...arguments)}catch(P){re("WebGLState:",P)}}function nt(){try{i.texImage3D(...arguments)}catch(P){re("WebGLState:",P)}}function ot(P){return u[P]!==void 0?u[P]:i.getParameter(P)}function bt(P,ct){u[P]!==ct&&(i.pixelStorei(P,ct),u[P]=ct)}function Et(P){et.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),et.copy(P))}function q(P){Tt.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),Tt.copy(P))}function $(P,ct){let yt=c.get(ct);yt===void 0&&(yt=new WeakMap,c.set(ct,yt));let Rt=yt.get(P);Rt===void 0&&(Rt=i.getUniformBlockIndex(ct,P.name),i.uniformBlockBinding(ct,Rt,Rt),yt.set(P,Rt))}function St(P,ct,yt){let Nt=c.get(ct).get(P);l[Nt]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Nt,yt),l[Nt]=yt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},G=null,ut={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,y=null,w=null,v=null,R=null,M=null,A=null,E=new $t(0,0,0),L=0,T=!1,D=null,H=null,F=null,V=null,X=null,et.set(0,0,i.canvas.width,i.canvas.height),Tt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:It,disable:Xt,bindFramebuffer:dt,getBoundFramebuffer:gt,drawBuffers:_t,useProgram:Ct,setBlending:ft,setMaterial:At,setFlipSided:lt,setCullFace:Gt,setLineWidth:Mt,setPolygonOffset:Vt,setScissorTest:Jt,activeTexture:oe,bindTexture:N,unbindTexture:Me,compressedTexImage2D:ee,compressedTexImage3D:fe,texImage2D:U,texImage3D:nt,pixelStorei:bt,getParameter:ot,updateUBOMapping:$,uniformBlockBinding:St,texStorage2D:b,texStorage3D:x,texSubImage2D:mt,texSubImage3D:xe,compressedTexSubImage2D:te,compressedTexSubImage3D:Y,scissor:Et,viewport:q,reset:Dt}}function hx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(b=>p.delete(b)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,x){return g?new OffscreenCanvas(b,x):ia("canvas")}function y(b,x,U){let nt=1,ot=Y(b);if((ot.width>U||ot.height>U)&&(nt=U/Math.max(ot.width,ot.height)),nt<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let bt=Math.floor(nt*ot.width),Et=Math.floor(nt*ot.height);d===void 0&&(d=m(bt,Et));let q=x?m(bt,Et):d;return q.width=bt,q.height=Et,q.getContext("2d").drawImage(b,0,0,bt,Et),se("WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+bt+"x"+Et+")."),q}else return"data"in b&&se("WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),b;return b}function w(b){return b.type===Tn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function v(b){i.generateMipmap(b)}function R(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(b,x,U,nt,ot,bt=!1){if(b!==null){if(i[b]!==void 0)return i[b];se("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Et;nt&&(Et=t.get("EXT_texture_norm16"),Et||se("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=x;if(x===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8),U===i.UNSIGNED_SHORT&&Et&&(q=Et.R16_EXT),U===i.SHORT&&Et&&(q=Et.R16_SNORM_EXT)),x===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),x===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8),U===i.UNSIGNED_SHORT&&Et&&(q=Et.RG16_EXT),U===i.SHORT&&Et&&(q=Et.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),x===i.RGB&&(U===i.UNSIGNED_SHORT&&Et&&(q=Et.RGB16_EXT),U===i.SHORT&&Et&&(q=Et.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),x===i.RGBA){let $=bt?na:_e.getTransfer(ot);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=$===Ce?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&Et&&(q=Et.RGBA16_EXT),U===i.SHORT&&Et&&(q=Et.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function A(b,x){let U;return b?x===null||x===si||x===Ps?U=i.DEPTH24_STENCIL8:x===Tn?U=i.DEPTH32F_STENCIL8:x===Sr&&(U=i.DEPTH24_STENCIL8,se("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===si||x===Ps?U=i.DEPTH_COMPONENT24:x===Tn?U=i.DEPTH_COMPONENT32F:x===Sr&&(U=i.DEPTH_COMPONENT16),U}function E(b,x){return w(b)===!0||b.isFramebufferTexture&&b.minFilter!==ke&&b.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?x.mipmaps.length:1}function L(b){let x=new WeakRef(b);n.get(b).__ref=x,p.add(x),_.register(b,x,x)}function T(b){let x=n.get(b).__ref;x!==void 0&&(p.delete(x),_.unregister(x))}function D(b){F(b.target)}function H(b){V(b.target)}function F(b){b.removeEventListener("dispose",D),T(b),K(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&u.delete(b)}function V(b){b.removeEventListener("dispose",H),T(b),it(b)}function X(){for(let b of p){let x=b.deref();x!==void 0&&(x.isRenderTarget===!0?V(x):F(x))}p.clear(),u.clear()}function K(b){let x=n.get(b);if(x.__webglInit===void 0)return;let U=b.source,nt=f.get(U);if(nt){let ot=nt[x.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&W(b),Object.keys(nt).length===0&&f.delete(U)}n.remove(b)}function W(b){let x=n.get(b);i.deleteTexture(x.__webglTexture);let U=b.source,nt=f.get(U);delete nt[x.__cacheKey],a.memory.textures--}function it(b){let x=n.get(b);x.__depthDisposeCallback&&x.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&F(U),b.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(x.__webglFramebuffer[ot]))for(let bt=0;bt<x.__webglFramebuffer[ot].length;bt++)i.deleteFramebuffer(x.__webglFramebuffer[ot][bt]);else i.deleteFramebuffer(x.__webglFramebuffer[ot]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ot])}else{if(Array.isArray(x.__webglFramebuffer))for(let ot=0;ot<x.__webglFramebuffer.length;ot++)i.deleteFramebuffer(x.__webglFramebuffer[ot]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ot=0;ot<x.__webglColorRenderbuffer.length;ot++)x.__webglColorRenderbuffer[ot]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ot]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let nt=b.textures;for(let ot=0,bt=nt.length;ot<bt;ot++){let Et=n.get(nt[ot]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),a.memory.textures--),n.remove(nt[ot])}n.remove(b)}let j=0;function G(){j=0}function ut(){return j}function wt(b){j=b}function jt(){let b=j;return b>=s.maxTextures&&se("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,b}function et(b){let x=[];return x.push(b.wrapS),x.push(b.wrapT),x.push(b.wrapR||0),x.push(b.magFilter),x.push(b.minFilter),x.push(b.anisotropy),x.push(b.internalFormat),x.push(b.format),x.push(b.type),x.push(b.generateMipmaps),x.push(b.mipmapsAutoUpdate),x.push(b.premultiplyAlpha),x.push(b.flipY),x.push(b.unpackAlignment),x.push(b.colorSpace),x.join()}function Tt(b,x){let U=n.get(b);if(b.isVideoTexture&&xe(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let nt=b.image;if(nt===null)se("WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)se("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(U,b,x);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+x)}function Pt(b,x){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){ft(U,b,x);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+x)}function qt(b,x){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){ft(U,b,x);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+x)}function It(b,x){let U=n.get(b);if(b.version>0&&U.__version!==b.version){At(U,b,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+x)}let Xt={[bs]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[ol]:i.MIRRORED_REPEAT},dt={[ke]:i.NEAREST,[Nl]:i.NEAREST_MIPMAP_NEAREST,[Oh]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Zd]:i.LINEAR_MIPMAP_NEAREST,[Is]:i.LINEAR_MIPMAP_LINEAR},gt={[nf]:i.NEVER,[jh]:i.ALWAYS,[sf]:i.LESS,[qh]:i.LEQUAL,[rf]:i.EQUAL,[Xh]:i.GEQUAL,[af]:i.GREATER,[of]:i.NOTEQUAL};function _t(b,x){let U=x.magFilter,nt=x.minFilter;if(x.type===Tn&&x.format!==mi&&x.format!==xi&&t.has("OES_texture_float_linear")===!1&&((U!==ke||nt!==ke&&nt!==Nl)&&pi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=ke,nt=nt!==ke&&nt!==ln&&x.mipmaps.length>0?Nl:ke),i.texParameteri(b,i.TEXTURE_WRAP_S,Xt[x.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,Xt[x.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,Xt[x.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,dt[U]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,dt[nt]),x.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,gt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===ke||x.minFilter!==Oh&&x.minFilter!==Is||x.type===Tn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let ot=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,ot.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Ct(b,x){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,x.addEventListener("dispose",D),L(x));let nt=x.source,ot=f.get(nt);ot===void 0&&(ot={},f.set(nt,ot));let bt=et(x);if(bt!==b.__cacheKey){ot[bt]===void 0&&(ot[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),ot[bt].usedTimes++;let Et=ot[b.__cacheKey];Et!==void 0&&(ot[b.__cacheKey].usedTimes--,Et.usedTimes===0&&W(x)),b.__cacheKey=bt,b.__webglTexture=ot[bt].texture}return U}function st(b,x,U){return Math.floor(Math.floor(b/U)/x)}function pt(b,x,U,nt){let bt=b.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,U,nt,x.data);else{bt.sort((Dt,P)=>Dt.start-P.start);let Et=0;for(let Dt=1;Dt<bt.length;Dt++){let P=bt[Et],ct=bt[Dt],yt=P.start+P.count,Rt=st(ct.start,x.width,4),Nt=st(P.start,x.width,4);ct.start<=yt+1&&Rt===Nt&&st(ct.start+ct.count-1,x.width,4)===Rt?P.count=Math.max(P.count,ct.start+ct.count-P.start):(++Et,bt[Et]=ct)}bt.length=Et+1;let q=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),St=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let Dt=0,P=bt.length;Dt<P;Dt++){let ct=bt[Dt],yt=Math.floor(ct.start/4),Rt=Math.ceil(ct.count/4),Nt=yt%x.width,Ft=Math.floor(yt/x.width),ne=Rt,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ft),e.texSubImage2D(i.TEXTURE_2D,0,Nt,Ft,ne,vt,U,nt,x.data)}b.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,q),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,St)}}function ft(b,x,U){let nt=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(nt=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(nt=i.TEXTURE_3D);let ot=Ct(b,x),bt=x.source;e.bindTexture(nt,b.__webglTexture,i.TEXTURE0+U);let Et=n.get(bt);if(bt.version!==Et.__version||ot===!0){if(e.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let vt=_e.getPrimaries(_e.workingColorSpace),ue=x.colorSpace===zi?null:_e.getPrimaries(x.colorSpace),Qt=x.colorSpace===zi||vt===ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let $=y(x.image,!1,s.maxTextureSize);$=te(x,$);let St=r.convert(x.format,x.colorSpace),Dt=r.convert(x.type),P=M(x.internalFormat,St,Dt,x.normalized,x.colorSpace,x.isVideoTexture);_t(nt,x);let ct,yt=x.mipmaps,Rt=x.isVideoTexture!==!0,Nt=Et.__version===void 0||ot===!0,Ft=bt.dataReady,ne=E(x,$);if(x.isDepthTexture)P=A(x.format===xi,x.type),Nt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,P,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,St,Dt,null));else if(x.isDataTexture)if(yt.length>0){Rt&&Nt&&e.texStorage2D(i.TEXTURE_2D,ne,P,yt[0].width,yt[0].height);for(let vt=0,ue=yt.length;vt<ue;vt++)ct=yt[vt],Rt?Ft&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ct.width,ct.height,St,Dt,ct.data):e.texImage2D(i.TEXTURE_2D,vt,P,ct.width,ct.height,0,St,Dt,ct.data);x.generateMipmaps=!1}else Rt?(Nt&&e.texStorage2D(i.TEXTURE_2D,ne,P,$.width,$.height),Ft&&pt(x,$,St,Dt)):e.texImage2D(i.TEXTURE_2D,0,P,$.width,$.height,0,St,Dt,$.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Rt&&Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,P,yt[0].width,yt[0].height,$.depth);for(let vt=0,ue=yt.length;vt<ue;vt++)if(ct=yt[vt],x.format!==ri)if(St!==null)if(Rt){if(Ft)if(x.layerUpdates.size>0){let Qt=iu(ct.width,ct.height,x.format,x.type);for(let zt of x.layerUpdates){let de=ct.data.subarray(zt*Qt/ct.data.BYTES_PER_ELEMENT,(zt+1)*Qt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,zt,ct.width,ct.height,1,St,de)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ct.width,ct.height,$.depth,St,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,P,ct.width,ct.height,$.depth,0,ct.data,0,0);else se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?Ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,ct.width,ct.height,$.depth,St,Dt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,P,ct.width,ct.height,$.depth,0,St,Dt,ct.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{Rt&&Nt&&e.texStorage2D(i.TEXTURE_2D,ne,P,yt[0].width,yt[0].height);for(let vt=0,ue=yt.length;vt<ue;vt++)ct=yt[vt],x.format!==ri?St!==null?Rt?Ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,ct.width,ct.height,St,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,P,ct.width,ct.height,0,ct.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?Ft&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,ct.width,ct.height,St,Dt,ct.data):e.texImage2D(i.TEXTURE_2D,vt,P,ct.width,ct.height,0,St,Dt,ct.data)}else if(x.isDataArrayTexture)if(Rt){if(Nt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,P,$.width,$.height,$.depth),Ft)if(x.layerUpdates.size>0){let vt=iu($.width,$.height,x.format,x.type);for(let ue of x.layerUpdates){let Qt=$.data.subarray(ue*vt/$.data.BYTES_PER_ELEMENT,(ue+1)*vt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ue,$.width,$.height,1,St,Dt,Qt)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,St,Dt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,P,$.width,$.height,$.depth,0,St,Dt,$.data);else if(x.isData3DTexture)Rt?(Nt&&e.texStorage3D(i.TEXTURE_3D,ne,P,$.width,$.height,$.depth),Ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,St,Dt,$.data)):e.texImage3D(i.TEXTURE_3D,0,P,$.width,$.height,$.depth,0,St,Dt,$.data);else if(x.isFramebufferTexture){if(Nt)if(Rt)e.texStorage2D(i.TEXTURE_2D,ne,P,$.width,$.height);else{let vt=$.width,ue=$.height;for(let Qt=0;Qt<ne;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,P,vt,ue,0,St,Dt,null),vt>>=1,ue>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let vt=i.canvas;if(vt.getAttribute("content")!=="drawable"&&vt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==vt){vt.appendChild($),u.add(x),vt.onpaint=de=>{let Be=de.changedElements;for(let Fn of u)Be.includes(Fn.image)&&(Fn.needsUpdate=!0)},vt.requestPaint();return}let ue;try{ue=vt.getElementImageDefaultSize($)}catch(de){if(de.name!=="InvalidStateError")throw de;vt.requestPaint();return}let Qt=Math.ceil(ue.width),zt=Math.ceil(ue.height);if(Qt===0||zt===0)return;(Nt||b.__width!==Qt||b.__height!==zt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Qt,zt,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Qt,b.__height=zt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Qt,height:zt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Rt&&Nt){let vt=Y(yt[0]);e.texStorage2D(i.TEXTURE_2D,ne,P,vt.width,vt.height)}for(let vt=0,ue=yt.length;vt<ue;vt++)ct=yt[vt],Rt?Ft&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,St,Dt,ct):e.texImage2D(i.TEXTURE_2D,vt,P,St,Dt,ct);x.generateMipmaps=!1}else if(Rt){if(Nt){let vt=Y($);e.texStorage2D(i.TEXTURE_2D,ne,P,vt.width,vt.height)}Ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Dt,$)}else e.texImage2D(i.TEXTURE_2D,0,P,St,Dt,$);w(x)&&x.mipmapsAutoUpdate===!0&&v(nt),Et.__version=bt.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function At(b,x,U){if(x.image.length!==6)return;let nt=Ct(b,x),ot=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let bt=n.get(ot);if(ot.version!==bt.__version||nt===!0){e.activeTexture(i.TEXTURE0+U);let Et=_e.getPrimaries(_e.workingColorSpace),q=x.colorSpace===zi?null:_e.getPrimaries(x.colorSpace),$=x.colorSpace===zi||Et===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let St=x.isCompressedTexture||x.image[0].isCompressedTexture,Dt=x.image[0]&&x.image[0].isDataTexture,P=[];for(let zt=0;zt<6;zt++)!St&&!Dt?P[zt]=y(x.image[zt],!0,s.maxCubemapSize):P[zt]=Dt?x.image[zt].image:x.image[zt],P[zt]=te(x,P[zt]);let ct=P[0],yt=r.convert(x.format,x.colorSpace),Rt=r.convert(x.type),Nt=M(x.internalFormat,yt,Rt,x.normalized,x.colorSpace),Ft=x.isVideoTexture!==!0,ne=bt.__version===void 0||nt===!0,vt=ot.dataReady,ue=E(x,ct);_t(i.TEXTURE_CUBE_MAP,x);let Qt;if(x.isDepthTexture){if(Nt=A(x.format===xi,x.type),ne)if(Ft)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Nt,ct.width,ct.height);else for(let zt=0;zt<6;zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Nt,ct.width,ct.height,0,yt,Rt,null)}else if(St){Ft&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Nt,ct.width,ct.height);for(let zt=0;zt<6;zt++){Qt=P[zt].mipmaps;for(let de=0;de<Qt.length;de++){let Be=Qt[de];x.format!==ri?yt!==null?Ft?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de,0,0,Be.width,Be.height,yt,Be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de,Nt,Be.width,Be.height,0,Be.data):se("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de,0,0,Be.width,Be.height,yt,Rt,Be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de,Nt,Be.width,Be.height,0,yt,Rt,Be.data)}}}else{if(Qt=x.mipmaps,Ft&&ne){Qt.length>0&&ue++;let zt=Y(P[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ue,Nt,zt.width,zt.height)}for(let zt=0;zt<6;zt++)if(Dt){Ft?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,P[zt].width,P[zt].height,yt,Rt,P[zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Nt,P[zt].width,P[zt].height,0,yt,Rt,P[zt].data);for(let de=0;de<Qt.length;de++){let Fn=Qt[de].image[zt].image;Ft?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de+1,0,0,Fn.width,Fn.height,yt,Rt,Fn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de+1,Nt,Fn.width,Fn.height,0,yt,Rt,Fn.data)}}else{Ft?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,0,0,yt,Rt,P[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,0,Nt,yt,Rt,P[zt]);for(let de=0;de<Qt.length;de++){let Be=Qt[de];Ft?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de+1,0,0,yt,Rt,Be.image[zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+zt,de+1,Nt,yt,Rt,Be.image[zt])}}}w(x)&&x.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),bt.__version=ot.version,x.onUpdate&&x.onUpdate(x)}b.__version=x.version}function lt(b,x,U,nt,ot,bt){let Et=r.convert(U.format,U.colorSpace),q=r.convert(U.type),$=M(U.internalFormat,Et,q,U.normalized,U.colorSpace),St=n.get(x),Dt=n.get(U);if(Dt.__renderTarget=x,!St.__hasExternalTextures){let P=Math.max(1,x.width>>bt),ct=Math.max(1,x.height>>bt);ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?e.texImage3D(ot,bt,$,P,ct,x.depth,0,Et,q,null):e.texImage2D(ot,bt,$,P,ct,0,Et,q,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),mt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,nt,ot,Dt.__webglTexture,0,fe(x)):(ot===i.TEXTURE_2D||ot>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,nt,ot,Dt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(b,x,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),x.depthBuffer){let nt=x.depthTexture,ot=nt&&nt.isDepthTexture?nt.type:null,bt=A(x.stencilBuffer,ot),Et=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(x),bt,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(x),bt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,bt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,b)}else{let nt=x.textures;for(let ot=0;ot<nt.length;ot++){let bt=nt[ot],Et=r.convert(bt.format,bt.colorSpace),q=r.convert(bt.type),$=M(bt.internalFormat,Et,q,bt.normalized,bt.colorSpace);mt(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,fe(x),$,x.width,x.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,fe(x),$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(b,x,U){let nt=x.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ot=n.get(x.depthTexture);ot.__renderTarget=x;let bt=nt?x.depthTexture.image[0]:x.depthTexture.image;(!ot.__webglTexture||bt.width!==x.width||bt.height!==x.height)&&(bt.width=x.width,bt.height=x.height,x.depthTexture.needsUpdate=!0),nt?It(x.depthTexture,0):Tt(x.depthTexture,0);let Et=ot.__webglTexture,q=fe(x),$=nt?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,St=x.depthTexture.format===xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===mi)mt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,$,Et,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,St,$,Et,0);else if(x.depthTexture.format===xi)mt(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,$,Et,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,St,$,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(b){let x=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==b.depthTexture){let nt=b.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),nt){let ot=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,nt.removeEventListener("dispose",ot)};nt.addEventListener("dispose",ot),x.__depthDisposeCallback=ot}x.__boundDepthTexture=nt}if(b.depthTexture&&!x.__autoAllocateDepthBuffer)if(U)for(let nt=0;nt<6;nt++)Mt(x.__webglFramebuffer[nt],b,nt);else b.texture.mipmaps.length>0?Mt(x.__webglFramebuffer[0],b,0):Mt(x.__webglFramebuffer,b,0);else if(U){x.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[nt]),x.__webglDepthbuffer[nt]===void 0)x.__webglDepthbuffer[nt]=i.createRenderbuffer(),Gt(x.__webglDepthbuffer[nt],b,!1);else{let ot=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer[nt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,bt)}}else if(b.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Gt(x.__webglDepthbuffer,b,!1);else{let ot=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ot,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(b,x,U){let nt=n.get(b);x!==void 0&&lt(nt.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Vt(b)}function oe(b){let x=b.texture,U=n.get(b),nt=n.get(x);b.addEventListener("dispose",H),L(b);let ot=b.textures,bt=b.isWebGLCubeRenderTarget===!0,Et=ot.length>1;if(Et||(nt.__webglTexture===void 0&&(nt.__webglTexture=i.createTexture()),nt.__version=x.version,a.memory.textures++),bt){U.__webglFramebuffer=[];for(let q=0;q<6;q++)if(x.mipmaps.length>0){U.__webglFramebuffer[q]=[];for(let $=0;$<x.mipmaps.length;$++)U.__webglFramebuffer[q][$]=i.createFramebuffer()}else U.__webglFramebuffer[q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){U.__webglFramebuffer=[];for(let q=0;q<x.mipmaps.length;q++)U.__webglFramebuffer[q]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Et)for(let q=0,$=ot.length;q<$;q++){let St=n.get(ot[q]);St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&mt(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let q=0;q<ot.length;q++){let $=ot[q];U.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[q]);let St=r.convert($.format,$.colorSpace),Dt=r.convert($.type),P=M($.internalFormat,St,Dt,$.normalized,$.colorSpace,b.isXRRenderTarget===!0),ct=fe(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,P,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,U.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(U.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture),_t(i.TEXTURE_CUBE_MAP,x);for(let q=0;q<6;q++)if(x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)lt(U.__webglFramebuffer[q][$],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,$);else lt(U.__webglFramebuffer[q],b,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);w(x)?v(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let q=0,$=ot.length;q<$;q++){let St=ot[q],Dt=n.get(St),P=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(P=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(P,Dt.__webglTexture),_t(P,St),lt(U.__webglFramebuffer,b,St,i.COLOR_ATTACHMENT0+q,P,0),w(St)&&v(P)}e.unbindTexture()}else{let q=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(q=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(q,nt.__webglTexture),_t(q,x),x.mipmaps.length>0)for(let $=0;$<x.mipmaps.length;$++)lt(U.__webglFramebuffer[$],b,x,i.COLOR_ATTACHMENT0,q,$);else lt(U.__webglFramebuffer,b,x,i.COLOR_ATTACHMENT0,q,0);w(x)?v(q):x.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),e.unbindTexture()}b.depthBuffer&&Vt(b)}function N(b){let x=b.textures;for(let U=0,nt=x.length;U<nt;U++){let ot=x[U];if(w(ot)&&ot.mipmapsAutoUpdate===!0){let bt=R(b),Et=n.get(ot).__webglTexture;e.bindTexture(bt,Et),v(bt),e.unbindTexture()}}}let Me=[];function ee(b){if(b.samples>0){if(mt(b)===!1){let x=b.textures,U=b.width,nt=b.height,ot=i.COLOR_BUFFER_BIT,bt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(b),q=x.length>1;if(q)for(let St=0;St<x.length;St++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let St=0;St<x.length;St++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ot|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ot|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let Dt=n.get(x[St]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Dt,0)}i.blitFramebuffer(0,0,U,nt,0,0,U,nt,ot,i.NEAREST),l===!0&&(Me.length=0,Me.push(i.COLOR_ATTACHMENT0+St),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Me.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let St=0;St<x.length;St++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,Et.__webglColorRenderbuffer[St]);let Dt=n.get(x[St]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,Dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let x=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function fe(b){return Math.min(s.maxSamples,b.samples)}function mt(b){let x=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function xe(b){let x=a.render.frame;h.get(b)!==x&&(h.set(b,x),b.update())}function te(b,x){let U=b.colorSpace,nt=b.format,ot=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==ea&&U!==zi&&(_e.getTransfer(U)===Ce?(nt!==ri||ot!==Ln)&&se("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):re("WebGLTextures: Unsupported texture color space:",U)),x}function Y(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=jt,this.resetTextureUnits=G,this.getTextureUnits=ut,this.setTextureUnits=wt,this.setTexture2D=Tt,this.setTexture2DArray=Pt,this.setTexture3D=qt,this.setTextureCube=It,this.rebindTextures=Jt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=lt,this.useMultisampledRTT=mt,this.dispose=X}function ux(i,t){function e(n,s=zi){let r,a=_e.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===Bl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ol)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return i.BYTE;if(n===zh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Fl)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===dn)return i.HALF_FLOAT;if(n===Vh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===ri)return i.RGBA;if(n===mi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===kl)return i.RED;if(n===zl)return i.RED_INTEGER;if(n===us)return i.RG;if(n===Hl)return i.RG_INTEGER;if(n===Gl)return i.RGBA_INTEGER;if(n===Xa||n===ja||n===Ja||n===Ya)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vl||n===Wl||n===ql||n===Xl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ql)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jl||n===Jl||n===Yl||n===Kl||n===Ql||n===Ka||n===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jl||n===Jl)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yl)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kl)return r.COMPRESSED_R11_EAC;if(n===Ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ka)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$l||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc||n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$l)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ec)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===nc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ic)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===rc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ac)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===lc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===cc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dc)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fc||n===pc||n===mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fc)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===gc||n===Ac||n===Qa||n===_c)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===gc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_c)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function mx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,tu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,w,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,w):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),w=y.envMap,v=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(px.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,w){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=w*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function gx(i,t,e,n){let s={},r={};function a(y,w){let v=w.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,w){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let R=w.program;n.updateUBOMapping(y,R);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let w=i.createBuffer(),v=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(y){let w=s[y.id],v=y.uniforms,R=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,A=v.length;M<A;M++){let E=v[M];if(Array.isArray(E))for(let L=0,T=E.length;L<T;L++)h(E[L],M,L,R);else h(E,M,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,w,v,R){if(d(y,w,v,R)===!0){let M=y.__offset,A=y.value;if(Array.isArray(A)){let E=0;for(let L=0;L<A.length;L++){let T=A[L],D=_(T,!0);u(T,y.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(A,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function u(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function d(y,w,v,R){let M=y.value,A=w+"_"+v;if(Array.isArray(M)){R[A]===void 0&&(R[A]=[]);let E=R[A],L=!1;for(let T=0;T<M.length;T++)f(M[T],E,T)===!0&&(L=!0);return L}return f(M,R,A)}function f(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let R=w[v];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function p(y){let w=y.uniforms,v=0,R=16;for(let A=0,E=w.length;A<E;A++){let L=Array.isArray(w[A])?w[A]:[w[A]];for(let T=0,D=L.length;T<D;T++){let H=L[T],F=Array.isArray(H.value)?H.value:[H.value],V=Array.isArray(w[A])||Array.isArray(H.value),X=v;for(let W=0,it=F.length;W<it;W++){let j=F[W],G=_(j,V),ut=v%R,wt=ut%G.boundary,jt=ut+wt;v+=wt,jt!==0&&R-jt<G.storage&&(v+=R-jt),W===0&&(X=v),v+=G.storage}let K=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new K((v-X)/Float32Array.BYTES_PER_ELEMENT),H.__offset=X}}let M=v%R;return M>0&&(v+=R-M),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?se("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):se("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let w=y.target;w.removeEventListener("dispose",g),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}function _x(){return yi===null&&(yi=new ca(Ax,16,16,us,dn),yi.name="DFG_LUT",yi.minFilter=ln,yi.magFilter=ln,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var L0,D0,U0,N0,F0,B0,O0,k0,z0,H0,G0,V0,W0,q0,X0,j0,J0,Y0,K0,Q0,Z0,$0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,Ag,_g,xg,yg,vg,bg,Sg,Mg,Eg,wg,Tg,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Bg,Og,kg,zg,Hg,Gg,Vg,Wg,qg,Xg,jg,Jg,Yg,Kg,Qg,Zg,$g,t1,e1,n1,i1,s1,r1,a1,o1,l1,c1,h1,u1,d1,f1,p1,m1,g1,A1,_1,x1,y1,v1,b1,S1,M1,E1,w1,T1,C1,R1,I1,P1,L1,D1,U1,N1,F1,B1,O1,k1,z1,H1,G1,V1,W1,q1,X1,j1,J1,Y1,K1,Q1,Z1,$1,tA,eA,nA,iA,sA,rA,aA,oA,lA,cA,hA,me,no,bc,uA,vf,dA,ou,kt,Cn,yc,pA,Hf,bf,yA,vA,Gf,Vf,bA,SA,MA,Er,NA,Wf,qf,Xf,jf,Jf,Yf,Sf,Mf,Ef,wf,Tf,lu,cu,hu,ru,Mr,M_,E_,If,R_,vc,N_,B_,k_,H_,V_,X_,du,fu,tx,sx,rx,ax,ox,kf,to,au,dx,fx,pu,mu,px,Kf,Ax,yi,Mc,rn=Fe(()=>{su();su();L0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,D0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,N0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,F0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O0=`#ifdef USE_AOMAP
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
#endif`,k0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,H0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,X0=`#ifdef USE_BUMPMAP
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,ng=`vec3 transformedNormal = objectNormal;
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
#endif`,ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,og="gl_FragColor = linearToOutputTexel( gl_FragColor );",lg=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
#endif`,Ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,xg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sg=`#ifdef USE_ANISOTROPY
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
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cg=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
}`,Ig=`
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
#endif`,Pg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Yg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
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
#endif`,$g=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t1=`#ifdef USE_NORMALMAP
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
#endif`,e1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,o1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,u1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,f1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,A1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,v1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,b1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,S1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,M1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,T1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform float backgroundBlurriness;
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
}`,N1=`varying vec3 vWorldDirection;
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
}`,B1=`#include <common>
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
}`,O1=`#if DEPTH_PACKING == 3200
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
}`,k1=`#define DISTANCE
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
}`,z1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,q1=`#include <common>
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
}`,X1=`uniform vec3 diffuse;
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
}`,j1=`#define LAMBERT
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
}`,Y1=`#define MATCAP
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
}`,K1=`#define MATCAP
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
}`,Q1=`#define NORMAL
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
}`,Z1=`#define NORMAL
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
}`,$1=`#define PHONG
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
}`,tA=`#define PHONG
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
}`,eA=`#define STANDARD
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
}`,nA=`#define STANDARD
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
}`,iA=`#define TOON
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
}`,sA=`#define TOON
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
}`,rA=`uniform float size;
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
}`,aA=`uniform vec3 diffuse;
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
}`,oA=`#include <common>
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
}`,lA=`uniform vec3 color;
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
}`,cA=`uniform float rotation;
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
}`,hA=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:L0,alphahash_pars_fragment:D0,alphamap_fragment:U0,alphamap_pars_fragment:N0,alphatest_fragment:F0,alphatest_pars_fragment:B0,aomap_fragment:O0,aomap_pars_fragment:k0,batching_pars_vertex:z0,batching_vertex:H0,begin_vertex:G0,beginnormal_vertex:V0,bsdfs:W0,iridescence_fragment:q0,bumpmap_pars_fragment:X0,clipping_planes_fragment:j0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:K0,color_fragment:Q0,color_pars_fragment:Z0,color_pars_vertex:$0,color_vertex:tg,common:eg,defaultnormal_vertex:ng,displacementmap_pars_vertex:ig,displacementmap_vertex:sg,emissivemap_fragment:rg,emissivemap_pars_fragment:ag,colorspace_fragment:og,colorspace_pars_fragment:lg,envmap_fragment:cg,envmap_common_pars_fragment:hg,envmap_pars_fragment:ug,envmap_pars_vertex:dg,envmap_physical_pars_fragment:Sg,envmap_vertex:fg,fog_vertex:pg,fog_pars_vertex:mg,fog_fragment:gg,fog_pars_fragment:Ag,gradientmap_pars_fragment:_g,lightmap_pars_fragment:xg,lights_lambert_fragment:yg,lights_lambert_pars_fragment:vg,lights_pars_begin:bg,lights_toon_fragment:Mg,lights_toon_pars_fragment:Eg,lights_phong_fragment:wg,lights_phong_pars_fragment:Tg,lights_physical_fragment:Cg,lights_physical_pars_fragment:Rg,lights_fragment_begin:Ig,lights_fragment_maps:Pg,lights_fragment_end:Lg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Bg,map_fragment:Og,map_pars_fragment:kg,map_particle_fragment:zg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Vg,morphinstance_vertex:Wg,morphcolor_vertex:qg,morphnormal_vertex:Xg,morphtarget_pars_vertex:jg,morphtarget_vertex:Jg,normal_fragment_begin:Yg,normal_fragment_maps:Kg,normal_pars_fragment:Qg,normal_pars_vertex:Zg,normal_vertex:$g,normalmap_pars_fragment:t1,clearcoat_normal_fragment_begin:e1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:a1,premultiplied_alpha_fragment:o1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:h1,roughnessmap_fragment:u1,roughnessmap_pars_fragment:d1,shadowmap_pars_fragment:f1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:A1,skinning_pars_vertex:_1,skinning_vertex:x1,skinnormal_vertex:y1,specularmap_fragment:v1,specularmap_pars_fragment:b1,tonemapping_fragment:S1,tonemapping_pars_fragment:M1,transmission_fragment:E1,transmission_pars_fragment:w1,uv_pars_fragment:T1,uv_pars_vertex:C1,uv_vertex:R1,worldpos_vertex:I1,background_vert:P1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:U1,cube_vert:N1,cube_frag:F1,depth_vert:B1,depth_frag:O1,distance_vert:k1,distance_frag:z1,equirect_vert:H1,equirect_frag:G1,linedashed_vert:V1,linedashed_frag:W1,meshbasic_vert:q1,meshbasic_frag:X1,meshlambert_vert:j1,meshlambert_frag:J1,meshmatcap_vert:Y1,meshmatcap_frag:K1,meshnormal_vert:Q1,meshnormal_frag:Z1,meshphong_vert:$1,meshphong_frag:tA,meshphysical_vert:eA,meshphysical_frag:nA,meshtoon_vert:iA,meshtoon_frag:sA,points_vert:rA,points_frag:aA,shadow_vert:oA,shadow_frag:lA,sprite_vert:cA,sprite_frag:hA},no=class extends qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Bi});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===Is&&(e.minFilter=ln),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},bc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new xr(1,10,null),this._boxMesh=new Se(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ki||t.mapping===hs?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};uA=256,vf=256,dA=512,ou=class{constructor(t){this._cubeMapGenerator=new bc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($a(6/r),16),uA),o=Math.min(2*a,vf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Sc(a,!1,!1),n.texture.minFilter=ln);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=fA());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ki||t.mapping===hs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($a(s),vf),dA);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Sc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};kt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},Cn={basic:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:vn([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:vn([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:vn([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new $t(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:vn([kt.points,kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:vn([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:vn([kt.common,kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:vn([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:vn([kt.sprite,kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:vn([kt.common,kt.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:vn([kt.lights,kt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};Cn.physical={uniforms:vn([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new he},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};yc={r:0,b:0,g:0},pA=new ve,Hf=new he;Hf.set(-1,0,0,0,1,0,0,0,1);bf=256,yA=3,vA=20,Gf=256,Vf=16,bA=3,SA=new I,MA=new $t,Er=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=SA}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(MA));let g=new xr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(bf,$a(t))}_fromTexture(t,e){t.mapping===ki||t.mapping===hs?this._setSize(t.image.length===0?bf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Sc(t,!1,!1),n=Math.log2(t)-yA;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=EA(),this._integrationMaterial=wA());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Vf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-bA)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Gf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=TA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};NA={[Oa]:"LINEAR_TONE_MAPPING",[ka]:"REINHARD_TONE_MAPPING",[za]:"CINEON_TONE_MAPPING",[Rs]:"ACES_FILMIC_TONE_MAPPING",[Ga]:"AGX_TONE_MAPPING",[Va]:"NEUTRAL_TONE_MAPPING",[Ha]:"CUSTOM_TONE_MAPPING"};Wf=new En,qf=new Ni(1,1),Xf=new da(1),jf=new ra,Jf=new ul,Yf=new ua,Sf=[],Mf=[],Ef=new Float32Array(16),wf=new Float32Array(9),Tf=new Float32Array(4);lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=n_(e.type)}},cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=b_(e.type)}},hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;Mr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);S_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};M_=37297,E_=0;If=new he;R_={[Oa]:"Linear",[ka]:"Reinhard",[za]:"Cineon",[Rs]:"ACESFilmic",[Ga]:"AgX",[Va]:"Neutral",[Ha]:"Custom"};vc=new I;N_=/^[ \t]*#include +<([\w\d./]+)>/gm;B_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;k_={[Ts]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};H_={[hs]:"ENVMAP_MODE_REFRACTION"};V_={[Ul]:"ENVMAP_BLENDING_MULTIPLY",[Kd]:"ENVMAP_BLENDING_MIX",[Qd]:"ENVMAP_BLENDING_ADD"};X_=0,du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new fu(t),e.set(t,n)),n}},fu=class{constructor(t){this.id=X_++,this.code=t,this.usedTimes=0}};tx=0;sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`,ax=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],ox=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],kf=new ve,to=new I,au=new I;dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fx=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new fa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:dx,fragmentShader:fx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new pu,m={},y=e.getContextAttributes(),w=null,v=null,R=[],M=[],A=new ht,E=null,L=null,T=new $e;T.viewport=new we;let D=new $e;D.viewport=new we;let H=[T,D],F=new Dl,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let Tt=R[et];return Tt===void 0&&(Tt=new lr,R[et]=Tt),Tt.getTargetRaySpace()},this.getControllerGrip=function(et){let Tt=R[et];return Tt===void 0&&(Tt=new lr,R[et]=Tt),Tt.getGripSpace()},this.getHand=function(et){let Tt=R[et];return Tt===void 0&&(Tt=new lr,R[et]=Tt),Tt.getHandSpace()};function K(et){let Tt=M.indexOf(et.inputSource);if(Tt===-1)return;let Pt=R[Tt];Pt!==void 0&&(Pt.update(et.inputSource,et.frame,c||a),Pt.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",it);for(let et=0;et<R.length;et++){let Tt=M[et];Tt!==null&&(M[et]=null,R[et].disconnect(Tt))}V=null,X=null,g.reset();for(let et in m)delete m[et];if(t.setRenderTarget(w),f=null,d=null,u=null,s=null,v=null,jt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(A.width,A.height,!1),L!==null){let et=L.camera;et.fov=L.fov,et.zoom=L.zoom,et.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&se("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){o=et,n.isPresenting===!0&&se("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,qt=null,It=null;y.depth&&(It=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=y.stencil?xi:mi,qt=y.stencil?Ps:si);let Xt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Xt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new qe(d.textureWidth,d.textureHeight,{format:ri,type:Ln,depthTexture:new Ni(d.textureWidth,d.textureHeight,qt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new qe(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),jt.setContext(s),jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function it(et){for(let Tt=0;Tt<et.removed.length;Tt++){let Pt=et.removed[Tt],qt=M.indexOf(Pt);qt>=0&&(M[qt]=null,R[qt].disconnect(Pt))}for(let Tt=0;Tt<et.added.length;Tt++){let Pt=et.added[Tt],qt=M.indexOf(Pt);if(qt===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=M.length){M.push(Pt),qt=Xt;break}else if(M[Xt]===null){M[Xt]=Pt,qt=Xt;break}if(qt===-1)break}let It=R[qt];It&&It.connect(Pt)}}function j(et,Tt){Tt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(Tt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let Tt=et.near,Pt=et.far;g.texture!==null&&(g.depthNear>0&&(Tt=g.depthNear),g.depthFar>0&&(Pt=g.depthFar)),F.near=D.near=T.near=Tt,F.far=D.far=T.far=Pt,(V!==F.near||X!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,X=F.far),F.layers.mask=et.layers.mask|6,T.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let qt=et.parent,It=F.cameras;j(F,qt);for(let Xt=0;Xt<It.length;Xt++)j(It[Xt],qt);F.projectionMatrix.copy(T.projectionMatrix),F.projectionMatrixInverse.copy(T.projectionMatrixInverse),L===null&&et.isPerspectiveCamera&&(L={camera:et,fov:et.fov,zoom:et.zoom}),G(et,F,qt)};function G(et,Tt,Pt){Pt===null?et.matrix.copy(Tt.matrixWorld):(et.matrix.copy(Pt.matrixWorld),et.matrix.invert(),et.matrix.multiply(Tt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(Tt.projectionMatrix),et.projectionMatrixInverse.copy(Tt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=rr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(et){return m[et]};let ut=null;function wt(et,Tt){if(h=Tt.getViewerPose(c||a),p=Tt,h!==null){let Pt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let qt=!1;Pt.length!==F.cameras.length&&(F.cameras.length=0,qt=!0);for(let gt=0;gt<Pt.length;gt++){let _t=Pt[gt],Ct=null;if(f!==null)Ct=f.getViewport(_t);else{let pt=u.getViewSubImage(d,_t);Ct=pt.viewport,gt===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let st=H[gt];st===void 0&&(st=new $e,st.layers.enable(gt),st.viewport=new we,H[gt]=st),st.matrix.fromArray(_t.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(_t.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),gt===0&&(F.matrix.copy(st.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),qt===!0&&F.cameras.push(st)}let It=s.enabledFeatures;if(It&&It.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let gt=u.getDepthInformation(Pt[0]);gt&&gt.isValid&&gt.texture&&g.init(gt,s.renderState)}if(It&&It.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let gt=0;gt<Pt.length;gt++){let _t=Pt[gt].camera;if(_t){let Ct=m[_t];Ct||(Ct=new fa,m[_t]=Ct);let st=u.getCameraImage(_t);Ct.sourceTexture=st}}}}for(let Pt=0;Pt<R.length;Pt++){let qt=M[Pt],It=R[Pt];qt!==null&&It!==void 0&&It.update(qt,Tt,c||a)}ut&&ut(et,Tt),Tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Tt}),p=null}let jt=new zf;jt.setAnimationLoop(wt),this.setAnimationLoop=function(et){ut=et},this.dispose=function(){}}},px=new ve,Kf=new he;Kf.set(-1,0,0,0,1,0,0,0,1);Ax=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;Mc=class{constructor(t={}){let{canvas:e=lf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ln}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Gl,Hl,zl]),m=new Set([Ln,si,Sr,Ps,Bl,Ol]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,M=null,A=[],E=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,D=!1,H=null,F=null,V=null,X=null;this._outputColorSpace=on;let K=0,W=0,it=null,j=-1,G=null,ut=new we,wt=new we,jt=null,et=new $t(0),Tt=0,Pt=e.width,qt=e.height,It=1,Xt=null,dt=null,gt=new we(0,0,Pt,qt),_t=new we(0,0,Pt,qt),Ct=!1,st=new Qi,pt=new dl,ft=!1,At=!1,lt=new ve,Gt=new I,Mt=new we,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function oe(){return it===null?It:1}let N=n;function Me(S,O){return e.getContext(S,O)}let ee,fe,mt,xe,te,Y,b,x,U,nt,ot,bt,Et,q,$,St,Dt,P,ct,yt,Rt,Nt,Ft;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),N===null){let O="webgl2";if(N=Me(O,S),N===null)throw Me(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(S){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),re("WebGLRenderer: "+S.message),S}function ne(){ee=new RA(N),ee.init(),Rt=new ux(N,ee),fe=new _A(N,ee,t,Rt),mt=new cx(N,ee),fe.reversedDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),F=N.createFramebuffer(),V=N.createFramebuffer(),X=N.createFramebuffer(),xe=new LA(N),te=new Y_,Y=new hx(N,ee,mt,te,fe,Rt,xe),b=new CA(T),x=new P0(N),Nt=new gA(N,x),U=new IA(N,x,xe,Nt),nt=new UA(N,U,x,Nt,xe),P=new DA(N,fe,Y),$=new xA(te),ot=new J_(T,b,ee,fe,Nt,$),bt=new mx(T,te),Et=new Q_,q=new ix(ee),Dt=new mA(T,b,mt,nt,p,l),St=new lx(T,nt,fe),Ft=new gx(N,xe,fe,mt),ct=new AA(N,ee,xe),yt=new PA(N,ee,xe),xe.programs=ot.programs,T.capabilities=fe,T.extensions=ee,T.properties=te,T.renderLists=Et,T.shadowMap=St,T.state=mt,T.info=xe}_!==Ln&&(L=new FA(_,e.width,e.height,o,s,r));let vt=new mu(T,N);this.xr=vt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let S=ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return It},this.setPixelRatio=function(S){S===void 0||S===It||(It=S,this.setSize(Pt,qt,!1))},this.getSize=function(S){return S.set(Pt,qt)},this.setSize=function(S,O,rt=!0){if(vt.isPresenting){se("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=S,qt=O,e.width=Math.floor(S*It),e.height=Math.floor(O*It),rt===!0&&(e.style.width=S+"px",e.style.height=O+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(Pt*It,qt*It).floor()},this.setDrawingBufferSize=function(S,O,rt){Pt=S,qt=O,It=rt,e.width=Math.floor(S*rt),e.height=Math.floor(O*rt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,S,O)},this.setEffects=function(S){if(_===Ln){re("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let O=0;O<S.length;O++)if(S[O].isOutputPass===!0){se("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ut)},this.getViewport=function(S){return S.copy(gt)},this.setViewport=function(S,O,rt,Z){S.isVector4?gt.set(S.x,S.y,S.z,S.w):gt.set(S,O,rt,Z),mt.viewport(ut.copy(gt).multiplyScalar(oe()).round())},this.getScissor=function(S){return S.copy(_t)},this.setScissor=function(S,O,rt,Z){S.isVector4?_t.set(S.x,S.y,S.z,S.w):_t.set(S,O,rt,Z),mt.scissor(wt.copy(_t).multiplyScalar(oe()).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(S){mt.setScissorTest(Ct=S)},this.setOpaqueSort=function(S){Xt=S},this.setTransparentSort=function(S){dt=S},this.getClearColor=function(S){return S.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(S=!0,O=!0,rt=!0){let Z=0;if(S){let tt=!1;if(it!==null){let Bt=it.texture.format;tt=g.has(Bt)}if(tt){let Bt=it.texture.type,Yt=m.has(Bt),Ot=Dt.getClearColor(),Wt=Dt.getClearAlpha(),ie=Ot.r,le=Ot.g,be=Ot.b;Yt?(y[0]=ie,y[1]=le,y[2]=be,y[3]=Wt,N.clearBufferuiv(N.COLOR,0,y)):(w[0]=ie,w[1]=le,w[2]=be,w[3]=Wt,N.clearBufferiv(N.COLOR,0,w))}else Z|=N.COLOR_BUFFER_BIT}O&&(Z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),rt&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),H=S},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),L!==null&&L.dispose(),Dt.dispose(),Et.dispose(),q.dispose(),Y.dispose(),te.dispose(),b.dispose(),nt.dispose(),U.dispose(),Nt.dispose(),Ft.dispose(),ot.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",B),vt.removeEventListener("sessionend",J),Q.stop()};function ue(S){S.preventDefault(),sa("WebGLRenderer: Context Lost."),D=!0}function Qt(){sa("WebGLRenderer: Context Restored."),D=!1;let S=xe.autoReset,O=St.enabled,rt=St.autoUpdate,Z=St.needsUpdate,tt=St.type;ne(),xe.autoReset=S,St.enabled=O,St.autoUpdate=rt,St.needsUpdate=Z,St.type=tt}function zt(S){re("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function de(S){let O=S.target;O.removeEventListener("dispose",de),Be(O)}function Be(S){Fn(S),te.remove(S)}function Fn(S){let O=te.get(S).programs;O!==void 0&&(O.forEach(function(rt){ot.releaseProgram(rt)}),(S.isShaderMaterial||S.isNodeMaterial)&&ot.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,rt,Z,tt,Bt){O===null&&(O=Vt);let Yt=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ot=qc(S,O,rt,Z,tt);mt.setMaterial(Z,Yt);let Wt=rt.index,ie=1;if(Z.wireframe===!0){if(Wt=U.getWireframeAttribute(rt),Wt===void 0)return;ie=2}let le=rt.drawRange,be=rt.attributes.position,Zt=le.start*ie,Ae=(le.start+le.count)*ie;Bt!==null&&(Zt=Math.max(Zt,Bt.start*ie),Ae=Math.min(Ae,(Bt.start+Bt.count)*ie)),Wt!==null?(Zt=Math.max(Zt,0),Ae=Math.min(Ae,Wt.count)):be!=null&&(Zt=Math.max(Zt,0),Ae=Math.min(Ae,be.count));let He=Ae-Zt;if(He<0||He===1/0)return;Nt.setup(tt,Z,Ot,rt,Wt);let De,Le=ct;if(Wt!==null&&(De=x.get(Wt),Le=yt,Le.setIndex(De)),tt.isMesh)Z.wireframe===!0?(mt.setLineWidth(Z.wireframeLinewidth*oe()),Le.setMode(N.LINES)):Le.setMode(N.TRIANGLES);else if(tt.isLine){let gn=Z.linewidth;gn===void 0&&(gn=1),mt.setLineWidth(gn*oe()),tt.isLineSegments?Le.setMode(N.LINES):tt.isLineLoop?Le.setMode(N.LINE_LOOP):Le.setMode(N.LINE_STRIP)}else tt.isPoints?Le.setMode(N.POINTS):tt.isSprite&&Le.setMode(N.TRIANGLES);if(tt.isBatchedMesh)if(ee.get("WEBGL_multi_draw"))Le.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let gn=tt._multiDrawStarts,Kt=tt._multiDrawCounts,bn=tt._multiDrawCount,Re=Wt?x.get(Wt).bytesPerElement:1,ps=te.get(Z).currentProgram.getUniforms();for(let An=0;An<bn;An++)ps.setValue(N,"_gl_DrawID",An),Le.render(gn[An]/Re,Kt[An])}else if(tt.isInstancedMesh)Le.renderInstances(Zt,He,tt.count);else if(rt.isInstancedBufferGeometry){let gn=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Kt=Math.min(rt.instanceCount,gn);Le.renderInstances(Zt,He,Kt)}else Le.render(Zt,He)};function C(S,O,rt,Z){H!==null&&S.isNodeMaterial&&H.setObject(Z,S),ft===!0&&$.setState(S,rt,!1),S.transparent===!0&&S.side===un&&S.forceSinglePass===!1?(S.side=Xe,S.needsUpdate=!0,Qe(S,O,Z),S.side=cs,S.needsUpdate=!0,Qe(S,O,Z),S.side=un):Qe(S,O,Z)}this.compile=function(S,O,rt=null){rt===null&&(rt=S),H!==null&&H.renderStart(S,O,rt),M=q.get(rt),M.init(O),E.push(M),rt.traverseVisible(function(tt){tt.isLight&&tt.layers.test(O.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),S!==rt&&S.traverseVisible(function(tt){tt.isLight&&tt.layers.test(O.layers)&&(M.pushLight(tt),tt.castShadow&&M.pushShadow(tt))}),M.setupLights(),H!==null&&H.updateLights(M.state.lightsArray),At=this.localClippingEnabled,ft=$.init(this.clippingPlanes,At),ft===!0&&$.setGlobalState(this.clippingPlanes,O),H!==null&&St.render(M.state.shadowsArray,rt,O);let Z=new Set;return S.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Bt=tt.material;if(Bt)if(Array.isArray(Bt))for(let Yt=0;Yt<Bt.length;Yt++){let Ot=Bt[Yt];C(Ot,rt,O,tt),Z.add(Ot)}else C(Bt,rt,O,tt),Z.add(Bt)}),M=E.pop(),H!==null&&H.renderEnd(),Z},this.compileAsync=function(S,O,rt=null){let Z=this.compile(S,O,rt);return new Promise(tt=>{function Bt(){if(Z.forEach(function(Yt){let Wt=te.get(Yt).currentProgram;(Wt===void 0||Wt.isReady())&&Z.delete(Yt)}),Z.size===0){tt(S);return}setTimeout(Bt,10)}ee.get("KHR_parallel_shader_compile")!==null?Bt():setTimeout(Bt,10)})};let k=null;function z(S){k&&k(S)}function B(){Q.stop()}function J(){Q.start()}let Q=new zf;Q.setAnimationLoop(z),typeof self<"u"&&Q.setContext(self),this.setAnimationLoop=function(S){k=S,vt.setAnimationLoop(S),S===null?Q.stop():Q.start()},vt.addEventListener("sessionstart",B),vt.addEventListener("sessionend",J),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){re("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;H!==null&&H.renderStart(S,O);let rt=vt.enabled===!0&&vt.isPresenting===!0,Z=L!==null&&(it===null||rt)&&L.begin(T,it);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(O),O=vt.getCamera()),S.isScene===!0&&S.onBeforeRender(T,S,O,it),M=q.get(S,E.length),M.init(O),M.state.textureUnits=Y.getTextureUnits(),E.push(M),lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?pt.setFromArrayCamera(O):st.setFromProjectionMatrix(lt,Xn,O.reversedDepth),At=this.localClippingEnabled,ft=$.init(this.clippingPlanes,At),R=Et.get(S,A.length),R.init(),A.push(R),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Yt=T.xr.getDepthSensingMesh();Yt!==null&&at(Yt,O,-1/0,T.sortObjects)}at(S,O,0,T.sortObjects),R.finish(),H!==null&&H.updateLights(M.state.lightsArray),T.sortObjects===!0&&R.sort(Xt,dt),Jt=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Jt&&Dt.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),ft===!0&&$.beginShadows();let tt=M.state.shadowsArray;if(St.render(tt,S,O),ft===!0&&$.endShadows(),(Z&&L.hasRenderPass())===!1){let Yt=R.opaque,Ot=R.transmissive;if(M.setupLights(),O.isArrayCamera){let Wt=O.cameras;if(Ot.length>0)for(let ie=0,le=Wt.length;ie<le;ie++){let be=Wt[ie];Ut(Yt,Ot,S,be)}Jt&&Dt.render(S);for(let ie=0,le=Wt.length;ie<le;ie++){let be=Wt[ie];xt(R,S,be,be.viewport)}}else Ot.length>0&&Ut(Yt,Ot,S,O),Jt&&Dt.render(S),xt(R,S,O)}it!==null&&W===0&&(Y.updateMultisampleRenderTarget(it),Y.updateRenderTargetMipmap(it)),Z&&L.end(T),S.isScene===!0&&S.onAfterRender(T,S,O),Nt.resetDefaultState(),j=-1,G=null,E.pop(),E.length>0?(M=E[E.length-1],Y.setTextureUnits(M.state.textureUnits),ft===!0&&$.setGlobalState(T.clippingPlanes,M.state.camera)):M=null,A.pop(),A.length>0?R=A[A.length-1]:R=null,H!==null&&H.renderEnd()};function at(S,O,rt,Z){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)rt=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Yt=O.isArrayCamera?pt:st;if(!S.frustumCulled||S.intersectsFrustum(Yt)){Z&&Mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(lt);let Ot=nt.update(S),Wt=S.material;Wt.visible&&R.push(S,Ot,Wt,rt,Mt.z,null,O)}}else if(S.isMesh||S.isLine||S.isPoints){let Yt=O.isArrayCamera?pt:st;if(!S.frustumCulled||S.intersectsFrustum(Yt)){let Ot=nt.update(S),Wt=S.material;if(Z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Mt.copy(S.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Mt.copy(Ot.boundingSphere.center)),Mt.applyMatrix4(S.matrixWorld).applyMatrix4(lt)),Array.isArray(Wt)){let ie=Ot.groups;for(let le=0,be=ie.length;le<be;le++){let Zt=ie[le],Ae=Wt[Zt.materialIndex];Ae&&Ae.visible&&R.push(S,Ot,Ae,rt,Mt.z,Zt,O)}}else Wt.visible&&R.push(S,Ot,Wt,rt,Mt.z,null,O)}}}let Bt=S.children;for(let Yt=0,Ot=Bt.length;Yt<Ot;Yt++)at(Bt[Yt],O,rt,Z)}function xt(S,O,rt,Z){let{opaque:tt,transmissive:Bt,transparent:Yt}=S;M.setupLightsView(rt),ft===!0&&$.setGlobalState(T.clippingPlanes,rt),Z&&mt.viewport(ut.copy(Z)),tt.length>0&&Lt(tt,O,rt),Bt.length>0&&Lt(Bt,O,rt),Yt.length>0&&Lt(Yt,O,rt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Ut(S,O,rt,Z){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Z.id]===void 0){let Zt=ee.has("EXT_color_buffer_half_float")||ee.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Z.id]=new qe(1,1,{generateMipmaps:!0,type:Zt?dn:Ln,minFilter:Is,samples:Math.max(4,fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Bt=M.state.transmissionRenderTarget[Z.id],Yt=Z.viewport||ut;Bt.setSize(Yt.z*T.transmissionResolutionScale,Yt.w*T.transmissionResolutionScale);let Ot=T.getRenderTarget(),Wt=T.getActiveCubeFace(),ie=T.getActiveMipmapLevel();T.setRenderTarget(Bt),T.getClearColor(et),Tt=T.getClearAlpha(),Tt<1&&T.setClearColor(16777215,.5),T.clear(),Jt&&Dt.render(rt);let le=T.toneMapping;T.toneMapping=_i;let be=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),M.setupLightsView(Z),ft===!0&&$.setGlobalState(T.clippingPlanes,Z),Lt(S,rt,Z),Y.updateMultisampleRenderTarget(Bt),Y.updateRenderTargetMipmap(Bt),ee.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let Ae=0,He=O.length;Ae<He;Ae++){let De=O[Ae],{object:Le,geometry:gn,material:Kt,group:bn}=De;if(Kt.side===un&&Le.layers.test(Z.layers)){let Re=Kt.side;Kt.side=Xe,Kt.needsUpdate=!0,ge(Le,rt,Z,gn,Kt,bn),Kt.side=Re,Kt.needsUpdate=!0,Zt=!0}}Zt===!0&&(Y.updateMultisampleRenderTarget(Bt),Y.updateRenderTargetMipmap(Bt))}T.setRenderTarget(Ot,Wt,ie),T.setClearColor(et,Tt),be!==void 0&&(Z.viewport=be),T.toneMapping=le}function Lt(S,O,rt){let Z=O.isScene===!0?O.overrideMaterial:null;for(let tt=0,Bt=S.length;tt<Bt;tt++){let Yt=S[tt],{object:Ot,geometry:Wt,group:ie}=Yt,le=Yt.material;le.allowOverride===!0&&Z!==null&&(le=Z),Ot.layers.test(rt.layers)&&ge(Ot,O,rt,Wt,le,ie)}}function ge(S,O,rt,Z,tt,Bt){H!==null&&tt.isNodeMaterial&&H.setObject(S,tt),S.onBeforeRender(T,O,rt,Z,tt,Bt),S.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),tt.onBeforeRender(T,O,rt,Z,S,Bt),tt.transparent===!0&&tt.side===un&&tt.forceSinglePass===!1?(tt.side=Xe,tt.needsUpdate=!0,T.renderBufferDirect(rt,O,Z,tt,S,Bt),tt.side=cs,tt.needsUpdate=!0,T.renderBufferDirect(rt,O,Z,tt,S,Bt),tt.side=un):T.renderBufferDirect(rt,O,Z,tt,S,Bt),S.onAfterRender(T,O,rt,Z,tt,Bt)}function pe(S){let O=0;for(let rt of S)rt.texture!==null&&O++;return O}function Qe(S,O,rt){O.isScene!==!0&&(O=Vt);let Z=te.get(S),tt=M.state.lights,Bt=M.state.shadowsArray,Yt=tt.state.version,Ot=ot.getParameters(S,tt.state,Bt,O,rt,M.state.lightProbeGridArray),Wt=ot.getProgramCacheKey(Ot),ie=Z.programs;Z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let le=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;Z.envMap=b.get(S.envMap||Z.environment,le),Z.envMapRotation=Z.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,ie===void 0&&(S.addEventListener("dispose",de),ie=new Map,Z.programs=ie,Z.programVariants=new Map);let be=ie.get(Wt);if(be!==void 0){if(Z.currentProgram===be&&Z.lightsStateVersion===Yt)return Os(S,Ot),be}else Ot.uniforms=ot.getUniforms(S),H!==null&&S.isNodeMaterial&&H.build(S,rt,Ot),S.onBeforeCompile(Ot,T),be=ot.acquireProgram(Ot,Wt),ie.set(Wt,be),Z.uniforms=Ot.uniforms;let Zt=Z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Zt.clippingPlanes=$.uniform),Os(S,Ot),Z.needsLights=Ao(S),Z.lightsStateVersion=Yt,Z.needsLights&&(Zt.ambientLightColor.value=tt.state.ambient,Zt.sunLights.value=tt.state.sun,Zt.sunLightShadows.value=tt.state.sunShadow,Zt.directionalLights.value=tt.state.directional,Zt.directionalLightShadows.value=tt.state.directionalShadow,Zt.spotLights.value=tt.state.spot,Zt.spotLightShadows.value=tt.state.spotShadow,Zt.rectAreaLights.value=tt.state.rectArea,Zt.ltc_1.value=tt.state.rectAreaLTC1,Zt.ltc_2.value=tt.state.rectAreaLTC2,Zt.pointLights.value=tt.state.point,Zt.pointLightShadows.value=tt.state.pointShadow,Zt.hemisphereLights.value=tt.state.hemi,Zt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Zt.sunShadowCascade.value=tt.state.sunShadowCascade,Zt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Zt.spotLightMatrix.value=tt.state.spotLightMatrix,Zt.spotLightMap.value=tt.state.spotLightMap,Zt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Z.numLightProbeGrids=pe(M.state.lightProbeGridArray),Z.currentProgram=be,Z.uniformsList=null,be}function Wn(S,O,rt,Z,tt){let Bt=te.get(S),Yt=Bt.currentProgram.id+","+Z+","+tt,Ot=Bt.programVariants.get(Yt);return Ot===void 0?(Ot=Qe(S,O,rt),Bt.programVariants.set(Yt,Ot)):(Bt.currentProgram=Ot,Bt.uniformsList=null,Bt.outputColorSpace=Z,Bt.toneMapping=tt),Ot}function ci(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Mr.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Os(S,O){let rt=te.get(S);rt.outputColorSpace=O.outputColorSpace,rt.batching=O.batching,rt.batchingColor=O.batchingColor,rt.instancing=O.instancing,rt.instancingColor=O.instancingColor,rt.instancingMorph=O.instancingMorph,rt.skinning=O.skinning,rt.morphTargets=O.morphTargets,rt.morphNormals=O.morphNormals,rt.morphColors=O.morphColors,rt.morphTargetsCount=O.morphTargetsCount,rt.numClippingPlanes=O.numClippingPlanes,rt.numIntersection=O.numClipIntersection,rt.vertexAlphas=O.vertexAlphas,rt.vertexTangents=O.vertexTangents,rt.toneMapping=O.toneMapping}function qc(S,O,rt,Z,tt){O.isScene!==!0&&(O=Vt),Y.resetTextureUnits();let Bt=O.fog,Yt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,Ot=it===null?T.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:_e.workingColorSpace,Wt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ie=b.get(Z.envMap||Yt,Wt),le=Z.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,be=!!rt.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Zt=!!rt.morphAttributes.position,Ae=!!rt.morphAttributes.normal,He=!!rt.morphAttributes.color,De=_i;Z.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(De=T.toneMapping);let Le=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,gn=Le!==void 0?Le.length:0,Kt=te.get(Z),bn=M.state.lights;if(ft===!0&&(At===!0||S!==G)){let Ue=S===G&&Z.id===j;$.setState(Z,S,Ue)}let Re=!1,ps=!1;Z.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==bn.state.version||tt.isBatchedMesh&&Kt.batching===!1||!tt.isBatchedMesh&&Kt.batching===!0||tt.isBatchedMesh&&Kt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Kt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Kt.instancing===!1||!tt.isInstancedMesh&&Kt.instancing===!0||tt.isSkinnedMesh&&Kt.skinning===!1||!tt.isSkinnedMesh&&Kt.skinning===!0||tt.isInstancedMesh&&Kt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Kt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Kt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Kt.instancingMorph===!1&&tt.morphTexture!==null||Kt.envMap!==ie||Z.fog===!0&&Kt.fog!==Bt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==$.numPlanes||Kt.numIntersection!==$.numIntersection)||Kt.vertexAlphas!==le||Kt.vertexTangents!==be||Kt.morphTargets!==Zt||Kt.morphNormals!==Ae||Kt.morphColors!==He||Kt.morphTargetsCount!==gn||Kt.numLightProbeGrids!==pe(M.state.lightProbeGridArray)?Re=!0:(Kt.outputColorSpace!==Ot||Kt.toneMapping!==De)&&(ps=!0):(Re=!0,Kt.__version=Z.version);let An=Kt.currentProgram;(Re===!0||ps===!0)&&(An=ps===!0?Wn(Z,O,tt,Ot,De):Qe(Z,O,tt),H&&Z.isNodeMaterial&&H.onUpdateProgram(Z,An,Kt));let _o=!1,Xi=!1,ms=!1,Ee=An.getUniforms(),Ze=Kt.uniforms;if(mt.useProgram(An.program)&&(_o=!0,Xi=!0,ms=!0),Z.id!==j&&(j=Z.id,Xi=!0),_o||G!==S){mt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ee.setValue(N,"projectionMatrix",S.projectionMatrix),Ee.setValue(N,"viewMatrix",S.matrixWorldInverse);let We=Ee.map.cameraPosition;We!==void 0&&We.setValue(N,Gt.setFromMatrixPosition(S.matrixWorld)),fe.logarithmicDepthBuffer&&Ee.setValue(N,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ee.setValue(N,"isOrthographic",S.isOrthographicCamera===!0),G!==S&&(G=S,Xi=!0,ms=!0)}if(Kt.needsLights&&(bn.state.sunShadowMap.length>0&&Ee.setValue(N,"sunShadowMap",bn.state.sunShadowMap,Y),bn.state.directionalShadowMap.length>0&&Ee.setValue(N,"directionalShadowMap",bn.state.directionalShadowMap,Y),bn.state.spotShadowMap.length>0&&Ee.setValue(N,"spotShadowMap",bn.state.spotShadowMap,Y),bn.state.pointShadowMap.length>0&&Ee.setValue(N,"pointShadowMap",bn.state.pointShadowMap,Y)),tt.isSkinnedMesh){Ee.setOptional(N,tt,"bindMatrix"),Ee.setOptional(N,tt,"bindMatrixInverse");let Ue=tt.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),Ee.setValue(N,"boneTexture",Ue.boneTexture,Y))}tt.isBatchedMesh&&(Ee.setOptional(N,tt,"batchingTexture"),Ee.setValue(N,"batchingTexture",tt._matricesTexture,Y),Ee.setOptional(N,tt,"batchingIdTexture"),Ee.setValue(N,"batchingIdTexture",tt._indirectTexture,Y),Ee.setOptional(N,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Ee.setValue(N,"batchingColorTexture",tt._colorsTexture,Y));let Qn=rt.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&P.update(tt,rt,An),(Xi||Kt.receiveShadow!==tt.receiveShadow)&&(Kt.receiveShadow=tt.receiveShadow,Ee.setValue(N,"receiveShadow",tt.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(Ze.envMapIntensity.value=O.environmentIntensity),Ze.dfgLUT!==void 0&&(Ze.dfgLUT.value=_x()),Xi){if(Ee.setValue(N,"toneMappingExposure",T.toneMappingExposure),Kt.needsLights&&go(Ze,ms),Bt&&Z.fog===!0&&bt.refreshFogUniforms(Ze,Bt),bt.refreshMaterialUniforms(Ze,Z,It,qt,M.state.transmissionRenderTarget[S.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ue=v,We=0;for(let hi of M.state.lightProbeGridArray)hi.texture!==null&&(Ue.textures[We]=hi.texture,Ue.min[We]=hi.boundingBox.min,Ue.max[We]=hi.boundingBox.max,Ue.resolution[We]=hi.resolution,Ue.intensity[We]=hi.intensity,We++);for(let hi in Ue)Ue[hi].length=We;Ze.probesSH.value=Ue.textures,Ze.probesMin.value=Ue.min,Ze.probesMax.value=Ue.max,Ze.probesResolution.value=Ue.resolution,Ze.probesIntensity.value=Ue.intensity}Mr.upload(N,ci(Kt),Ze,Y)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mr.upload(N,ci(Kt),Ze,Y),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ee.setValue(N,"center",tt.center),Ee.setValue(N,"modelViewMatrix",tt.modelViewMatrix),Ee.setValue(N,"normalMatrix",tt.normalMatrix),Ee.setValue(N,"modelMatrix",tt.matrixWorld),Z.uniformsGroups!==void 0){let Ue=Z.uniformsGroups;for(let We=0,hi=Ue.length;We<hi;We++){let Fu=Ue[We];Ft.update(Fu,An),Ft.bind(Fu,An)}}return An}function go(S,O){S.ambientLightColor.needsUpdate=O,S.sunLights.needsUpdate=O,S.sunLightShadows.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Ao(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(S,O,rt){let Z=te.get(S);Z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),te.get(S.texture).__webglTexture=O,te.get(S.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:rt,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,O){let rt=te.get(S);rt.__webglFramebuffer=O,rt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,rt=0){it=S,K=O,W=rt;let Z=null,tt=!1,Bt=!1;if(S){let Ot=te.get(S);if(Ot.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(N.FRAMEBUFFER,Ot.__webglFramebuffer),ut.copy(S.viewport),wt.copy(S.scissor),jt=S.scissorTest,mt.viewport(ut),mt.scissor(wt),mt.setScissorTest(jt),j=-1;return}else if(Ot.__webglFramebuffer===void 0)Y.setupRenderTarget(S);else if(Ot.__hasExternalTextures)Y.rebindTextures(S,te.get(S.texture).__webglTexture,te.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let le=S.depthTexture;if(Ot.__boundDepthTexture!==le){if(le!==null&&te.has(le)&&(S.width!==le.image.width||S.height!==le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(S)}}let Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Bt=!0);let ie=te.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ie[O])?Z=ie[O][rt]:Z=ie[O],tt=!0):S.samples>0&&Y.useMultisampledRTT(S)===!1?Z=te.get(S).__webglMultisampledFramebuffer:Array.isArray(ie)?Z=ie[rt]:Z=ie,ut.copy(S.viewport),wt.copy(S.scissor),jt=S.scissorTest}else ut.copy(gt).multiplyScalar(It).round(),wt.copy(_t).multiplyScalar(It).round(),jt=Ct;if(rt!==0&&(Z=F),mt.bindFramebuffer(N.FRAMEBUFFER,Z)&&mt.drawBuffers(S,Z),mt.viewport(ut),mt.scissor(wt),mt.setScissorTest(jt),tt){let Ot=te.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ot.__webglTexture,rt)}else if(Bt){let Ot=O;for(let Wt=0;Wt<S.textures.length;Wt++){let ie=te.get(S.textures[Wt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Wt,ie.__webglTexture,rt,Ot)}}else if(S!==null&&rt!==0){let Ot=te.get(S.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ot.__webglTexture,rt)}j=-1};function Hr(S){let O=te.get(S);return(O.__readFormat!==S.format||O.__readType!==S.type)&&(O.__readFormat=S.format,O.__readType=S.type,O.__formatReadable=fe.textureFormatReadable(S.format),O.__typeReadable=fe.textureTypeReadable(S.type)),O}this.readRenderTargetPixels=function(S,O,rt,Z,tt,Bt,Yt,Ot=0){if(!(S&&S.isWebGLRenderTarget)){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt){let ie=mt.getBoundFramebuffer(N.READ_FRAMEBUFFER);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Wt);try{let le=S.textures[Ot],be=le.format,Zt=le.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot);let Ae=Hr(le);if(Ae.__formatReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){re("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-Z&&rt>=0&&rt<=S.height-tt&&N.readPixels(O,rt,Z,tt,Rt.convert(be),Rt.convert(Zt),Bt)}finally{mt.bindFramebuffer(N.READ_FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(S,O,rt,Z,tt,Bt,Yt,Ot=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=te.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Yt!==void 0&&(Wt=Wt[Yt]),Array.isArray(Wt)&&(Wt=Wt[0]),Wt)if(O>=0&&O<=S.width-Z&&rt>=0&&rt<=S.height-tt){let ie=mt.getBoundFramebuffer(N.READ_FRAMEBUFFER);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Wt);let le=S.textures[Ot],be=le.format,Zt=le.type;S.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ot);let Ae=Hr(le);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let He=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.bufferData(N.PIXEL_PACK_BUFFER,Bt.byteLength,N.STREAM_READ),N.readPixels(O,rt,Z,tt,Rt.convert(be),Rt.convert(Zt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(N.READ_FRAMEBUFFER,ie);let De=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await hf(N,De,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,He),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Bt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(He),N.deleteSync(De),Bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,O=null,rt=0){let Z=Math.pow(2,-rt),tt=Math.floor(S.image.width*Z),Bt=Math.floor(S.image.height*Z),Yt=O!==null?O.x:0,Ot=O!==null?O.y:0;Y.setTexture2D(S,0),mt.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,rt,0,0,Yt,Ot,tt,Bt),mt.unbindTexture()},this.copyTextureToTexture=function(S,O,rt=null,Z=null,tt=0,Bt=0){let Yt,Ot,Wt,ie,le,be,Zt,Ae,He,De=S.isCompressedTexture?S.mipmaps[Bt]:S.image;if(rt!==null)Yt=rt.max.x-rt.min.x,Ot=rt.max.y-rt.min.y,Wt=rt.isBox3?rt.max.z-rt.min.z:1,ie=rt.min.x,le=rt.min.y,be=rt.isBox3?rt.min.z:0;else{let Ee=Math.pow(2,-tt);Yt=Math.floor(S.width*Ee),Ot=Math.floor(S.height*Ee),S.isDataArrayTexture?Wt=De.depth:S.isData3DTexture?Wt=Math.floor(De.depth*Ee):Wt=1,ie=0,le=0,be=0}Z!==null?(Zt=Z.x,Ae=Z.y,He=Z.z):(Zt=0,Ae=0,He=0);let Le=Rt.convert(O.format),gn=Rt.convert(O.type),Kt;O.isData3DTexture?(Y.setTexture3D(O,0),Kt=N.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Y.setTexture2DArray(O,0),Kt=N.TEXTURE_2D_ARRAY):(Y.setTexture2D(O,0),Kt=N.TEXTURE_2D),mt.activeTexture(N.TEXTURE0),mt.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,O.flipY),mt.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),mt.pixelStorei(N.UNPACK_ALIGNMENT,O.unpackAlignment);let bn=mt.getParameter(N.UNPACK_ROW_LENGTH),Re=mt.getParameter(N.UNPACK_IMAGE_HEIGHT),ps=mt.getParameter(N.UNPACK_SKIP_PIXELS),An=mt.getParameter(N.UNPACK_SKIP_ROWS),_o=mt.getParameter(N.UNPACK_SKIP_IMAGES);mt.pixelStorei(N.UNPACK_ROW_LENGTH,De.width),mt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,De.height),mt.pixelStorei(N.UNPACK_SKIP_PIXELS,ie),mt.pixelStorei(N.UNPACK_SKIP_ROWS,le),mt.pixelStorei(N.UNPACK_SKIP_IMAGES,be);let Xi=S.isDataArrayTexture||S.isData3DTexture,ms=O.isDataArrayTexture||O.isData3DTexture;if(S.isDepthTexture){let Ee=te.get(S),Ze=te.get(O),Qn=te.get(Ee.__renderTarget),Ue=te.get(Ze.__renderTarget);mt.bindFramebuffer(N.READ_FRAMEBUFFER,Qn.__webglFramebuffer),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let We=0;We<Wt;We++)Xi&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.get(S).__webglTexture,tt,be+We),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,te.get(O).__webglTexture,Bt,He+We)),N.blitFramebuffer(ie,le,ie+Yt,le+Ot,Zt,Ae,Zt+Yt,Ae+Ot,N.DEPTH_BUFFER_BIT,N.NEAREST);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(tt!==0||S.isRenderTargetTexture||te.has(S)){let Ee=te.get(S),Ze=te.get(O);mt.bindFramebuffer(N.READ_FRAMEBUFFER,V),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,X);for(let Qn=0;Qn<Wt;Qn++)Xi?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ee.__webglTexture,tt,be+Qn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ee.__webglTexture,tt),ms?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ze.__webglTexture,Bt,He+Qn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ze.__webglTexture,Bt),tt!==0?N.blitFramebuffer(ie,le,ie+Yt,le+Ot,Zt,Ae,Zt+Yt,Ae+Ot,N.COLOR_BUFFER_BIT,N.NEAREST):ms?N.copyTexSubImage3D(Kt,Bt,Zt,Ae,He+Qn,ie,le,Yt,Ot):N.copyTexSubImage2D(Kt,Bt,Zt,Ae,ie,le,Yt,Ot);mt.bindFramebuffer(N.READ_FRAMEBUFFER,null),mt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ms?S.isDataTexture||S.isData3DTexture?N.texSubImage3D(Kt,Bt,Zt,Ae,He,Yt,Ot,Wt,Le,gn,De.data):O.isCompressedArrayTexture?N.compressedTexSubImage3D(Kt,Bt,Zt,Ae,He,De.width,De.height,Wt,Le,De.data):N.texSubImage3D(Kt,Bt,Zt,Ae,He,Yt,Ot,Wt,Le,gn,De):S.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Bt,Zt,Ae,Yt,Ot,Le,gn,De.data):S.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Bt,Zt,Ae,De.width,De.height,Le,De.data):N.texSubImage2D(N.TEXTURE_2D,Bt,Zt,Ae,Yt,Ot,Le,gn,De);mt.pixelStorei(N.UNPACK_ROW_LENGTH,bn),mt.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re),mt.pixelStorei(N.UNPACK_SKIP_PIXELS,ps),mt.pixelStorei(N.UNPACK_SKIP_ROWS,An),mt.pixelStorei(N.UNPACK_SKIP_IMAGES,_o),Bt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&N.generateMipmap(Kt),mt.unbindTexture()},this.initRenderTarget=function(S){te.get(S).__webglFramebuffer===void 0&&Y.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Y.setTextureCube(S,0):S.isData3DTexture?Y.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Y.setTexture2DArray(S,0):Y.setTexture2D(S,0),mt.unbindTexture()},this.resetState=function(){K=0,W=0,it=null,mt.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}}});function yx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function vx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function bx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent($f),this.state=Ie.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Sx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case os.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ie.DOLLY;break;case os.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}break;case os.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ie.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ie.PAN}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(_u)}function Mx(i){switch(this.state){case Ie.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ie.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ie.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ex(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ie.NONE||(i.preventDefault(),this.dispatchEvent(_u),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent($f))}function wx(i){this.enabled!==!1&&this._handleKeyDown(i)}function Tx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case ls.ROTATE:if(this.enableRotate===!1){this.state=Ie.NONE;break}this._handleTouchStartRotate(i),this.state=Ie.TOUCH_ROTATE;break;case ls.PAN:if(this.enablePan===!1){this.state=Ie.NONE;break}this._handleTouchStartPan(i),this.state=Ie.TOUCH_PAN;break;default:this.state=Ie.NONE}break;case 2:switch(this.touches.TWO){case ls.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ie.TOUCH_DOLLY_PAN;break;case ls.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ie.TOUCH_DOLLY_ROTATE;break;default:this.state=Ie.NONE}break;default:this.state=Ie.NONE}this.state!==Ie.NONE&&this.dispatchEvent(_u)}function Cx(i){switch(this._trackPointer(i),this.state){case Ie.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ie.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ie.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ie.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ie.NONE}}function Rx(i){this.enabled!==!1&&i.preventDefault()}function Ix(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Px(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Qf,_u,$f,Tc,Zf,xx,Ye,Dn,Ie,Au,Cc,tp=Fe(()=>{rn();Qf={type:"change"},_u={type:"start"},$f={type:"end"},Tc=new Li,Zf=new yn,xx=Math.cos(70*sn.DEG2RAD),Ye=new I,Dn=2*Math.PI,Ie={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Au=1e-6,Cc=class extends Ba{constructor(t,e=null){super(t,e),this.state=Ie.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:os.ROTATE,MIDDLE:os.DOLLY,RIGHT:os.PAN},this.touches={ONE:ls.ROTATE,TWO:ls.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Mn,this._lastTargetPosition=new I,this._quat=new Mn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new yr,this._sphericalDelta=new yr,this._scale=1,this._panOffset=new I,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new I,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=vx.bind(this),this._onPointerDown=yx.bind(this),this._onPointerUp=bx.bind(this),this._onContextMenu=Rx.bind(this),this._onMouseWheel=Ex.bind(this),this._onKeyDown=wx.bind(this),this._onTouchStart=Tx.bind(this),this._onTouchMove=Cx.bind(this),this._onMouseDown=Sx.bind(this),this._onMouseMove=Mx.bind(this),this._interceptControlDown=Ix.bind(this),this._interceptControlUp=Px.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ie.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Qf),this.update(),this.state=Ie.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Ye.copy(e).sub(this.target),Ye.applyQuaternion(this._quat),this._spherical.setFromVector3(Ye),this.autoRotate&&this.state===Ie.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Dn:n>Math.PI&&(n-=Dn),s<-Math.PI?s+=Dn:s>Math.PI&&(s-=Dn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Ye.setFromSpherical(this._spherical),Ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(Ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Ye.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Tc.origin.copy(this.object.position),Tc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Tc.direction))<xx?this.object.lookAt(this.target):(Zf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Tc.intersectPlane(Zf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Au||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Au||this._lastTargetPosition.distanceToSquared(this.target)>Au?(this.dispatchEvent(Qf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Dn/60*this.autoRotateSpeed*t:Dn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Ye.setFromMatrixColumn(e,0),Ye.multiplyScalar(-t),this._panOffset.add(Ye)}_panUp(t,e){this.screenSpacePanning===!0?Ye.setFromMatrixColumn(e,1):(Ye.setFromMatrixColumn(e,0),Ye.crossVectors(this.object.up,Ye)),Ye.multiplyScalar(t),this._panOffset.add(Ye)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Ye.copy(s).sub(this.target);let r=Ye.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Dn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Dn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Dn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Cr,xu=Fe(()=>{Cr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Hn,Lx,yu,Dx,ds,Rr=Fe(()=>{rn();Hn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Lx=new ws(-1,1,1,-1,0,1),yu=class extends Te{constructor(){super(),this.setAttribute("position",new ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ae([0,2,0,0,2,0],2))}},Dx=new yu,ds=class{constructor(t){this._mesh=new Se(Dx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Lx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Rc,ep=Fe(()=>{rn();Rr();Rc=class extends Hn{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Jn.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ds(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var io,Ic,np=Fe(()=>{Rr();io=class extends Hn{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ic=class extends Hn{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Pc,ip=Fe(()=>{rn();xu();ep();np();Pc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new qe(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:dn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rc(Cr),this.copyPass.material.blending=Bi,this.timer=new Ua}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}io!==void 0&&(a instanceof io?n=!0:a instanceof Ic&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Lc,sp=Fe(()=>{rn();Rr();Lc=class extends Hn{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var rp,ap=Fe(()=>{rn();rp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Ir,op=Fe(()=>{rn();Rr();xu();ap();Ir=class i extends Hn{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new qe(r,a,{type:dn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new qe(r,a,{type:dn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new qe(r,a,{type:dn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=rp;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jn.clone(Cr.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,premultipliedAlpha:!0,blending:Oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new Pe,this._fsQuad=new ds(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ze({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ir.BlurDirectionX=new ht(1,0);Ir.BlurDirectionY=new ht(0,1)});var so,lp=Fe(()=>{so={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Dc,cp=Fe(()=>{rn();Rr();lp();Dc=class extends Hn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Jn.clone(so.uniforms),this.material=new Ar({name:so.name,uniforms:this.uniforms,vertexShader:so.vertexShader,fragmentShader:so.fragmentShader}),this._fsQuad=new ds(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},_e.getTransfer(this._outputColorSpace)===Ce&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Oa?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===za?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Rs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Va?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Ha&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var hp,Uc,Pr,vu=Fe(()=>{rn();hp=new wn,Uc=new I,Pr=class extends Da{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ae(t,3)),this.setAttribute("uv",new ae(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new as(e,6,1);this.setAttribute("instanceStart",new jn(s,3,0)),this.setAttribute("instanceEnd",new jn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new as(e,6,1);this.setAttribute("instanceColorStart",new jn(s,3,0)),this.setAttribute("instanceColorEnd",new jn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new wa(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),hp.setFromBufferAttribute(e),this.boundingBox.union(hp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Uc.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Uc)),Uc.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Uc));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var vi,ro=Fe(()=>{rn();kt.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ht},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Cn.line={uniforms:Jn.merge([kt.common,kt.fog,kt.line]),vertexShader:`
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
		`};vi=class extends ze{constructor(t){super({type:"LineMaterial",uniforms:Jn.clone(Cn.line.uniforms),vertexShader:Cn.line.vertexShader,fragmentShader:Cn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function pp(i,t,e){return Si.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),Si.multiplyScalar(1/Si.w),Si.x=Ds/e.width,Si.y=Ds/e.height,Si.applyMatrix4(i.projectionMatrixInverse),Si.multiplyScalar(1/Si.w),Math.abs(Math.max(Si.x,Si.y))}function Ux(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){mn.start.fromBufferAttribute(s,o),mn.end.fromBufferAttribute(r,o),mn.applyMatrix4(e);let c=new I,h=new I;Mi.distanceSqToSegment(mn.start,mn.end,h,c),h.distanceTo(c)<Ds*.5&&t.push({point:h,pointOnLine:c,distance:Mi.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function Nx(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;Mi.at(1,bi),bi.w=1,bi.applyMatrix4(t.matrixWorldInverse),bi.applyMatrix4(n),bi.multiplyScalar(1/bi.w),bi.x*=r.x/2,bi.y*=r.y/2,bi.z=0,Su.copy(bi),Mu.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(fn.fromBufferAttribute(l,d),pn.fromBufferAttribute(c,d),fn.w=1,pn.w=1,fn.applyMatrix4(Mu),pn.applyMatrix4(Mu),fn.z>u&&pn.z>u)continue;if(fn.z>u){let w=fn.z-pn.z,v=(fn.z-u)/w;fn.lerp(pn,v)}else if(pn.z>u){let w=pn.z-fn.z,v=(pn.z-u)/w;pn.lerp(fn,v)}fn.applyMatrix4(n),pn.applyMatrix4(n),fn.multiplyScalar(1/fn.w),pn.multiplyScalar(1/pn.w),fn.x*=r.x/2,fn.y*=r.y/2,pn.x*=r.x/2,pn.y*=r.y/2,mn.start.copy(fn),mn.start.z=0,mn.end.copy(pn),mn.end.z=0;let _=mn.closestPointToPointParameter(Su,!0);mn.at(_,fp);let g=sn.lerp(fn.z,pn.z,_),m=g>=-1&&g<=1,y=Su.distanceTo(fp)<Ds*.5;if(m&&y){mn.start.fromBufferAttribute(l,d),mn.end.fromBufferAttribute(c,d),mn.start.applyMatrix4(a),mn.end.applyMatrix4(a);let w=new I,v=new I;Mi.distanceSqToSegment(mn.start,mn.end,v,w),e.push({point:v,pointOnLine:w,distance:Mi.origin.distanceTo(v),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var bu,up,dp,fn,pn,bi,Su,Mu,mn,fp,Nc,Fc,Si,Mi,Ds,Bc,mp=Fe(()=>{rn();vu();ro();bu=new we,up=new I,dp=new I,fn=new we,pn=new we,bi=new we,Su=new I,Mu=new ve,mn=new Fa,fp=new I,Nc=new wn,Fc=new Rn,Si=new we;Bc=class extends Se{constructor(t=new Pr,e=new vi({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)up.fromBufferAttribute(e,a),dp.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+up.distanceTo(dp);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new as(s,2,1);t.setAttribute("instanceDistanceStart",new jn(a,1,0)),t.setAttribute("instanceDistanceEnd",new jn(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;Mi=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Ds=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Fc.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Ds*.5;else{let u=Math.max(s.near,Fc.distanceToPoint(Mi.origin));c=pp(s,u,l.resolution)}if(Fc.radius+=c,Mi.intersectsSphere(Fc)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Nc.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Ds*.5;else{let u=Math.max(s.near,Nc.distanceToPoint(Mi.origin));h=pp(s,u,l.resolution)}Nc.expandByScalar(h),Mi.intersectsBox(Nc)!==!1&&(n?Ux(this,e):Nx(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(bu),this.material.uniforms.resolution.value.set(bu.z,bu.w))}}});var fs,Oc=Fe(()=>{vu();fs=class extends Pr{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}}});var Lr,Eu=Fe(()=>{mp();Oc();ro();Lr=class extends Bc{constructor(t=new fs,e=new vi({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}});var gp,ao,Ap=Fe(()=>{gp="dw0,-18x -18,-1b 11,-a -2x,-f -t,r 3x,19;-69x,1wh -5,-1 -4,9 a,-5 -1,-3;-68j,1ww 3,5 1,-3 -4,-2;-680,1x6 -2,0 4,4 -2,-4;b1q,-x8 1l,-6n 20,c 2a,-1z e,-43 1c,-1e 1b,-5r 6m,-3n 2n,-5z 11,s 1n,-q h,-2w 2r,-1u 3q,-54 19,-7j -1v,-7o -4m,-5z -31,-69 -r,-4q -19,-o -4g,-g -4m,-28 i,-16 -2s,1p 8,u -24,-a 14,p -n,j -3r,-2k -5v,1a -4l,33 -5,2g -24,27 v,k -31,-n w,1n -16,2d -14,-2p -29,-a 1f,x 1i,3p -f,2s -1i,-2x -4f,-3n -1h,z x,1 -n,1q -2k,27 -7,1q -8l,2x -ei,-28 -4o,-1z -2v,-2q -9c,2 -4r,-2u -4i,0 -47,21 -2,23 11,-d w,19 2,45 -2c,74 -4c,82 1h,-q -12,2i 25,-1x -28,55 1i,6y i,-1i 75,53 bx,2x 3r,45 -2,2x 1s,1q 1n,-30 w,1o -r,1y 38,-i -11,a 4,29 1q,5 -m,s 1g,4 -i,14 19,1a 13,-o 3,1g 1g,-i x,16 1k,-t 20,-1w -b,-1q 1f,1k 2y,-11 l,v -1b,18 3g,5g 1v,10 3y,-5 -4,1b -1z,1b 8j,-2t 2h,10 -l,-12 11,-l 1a,1a 15,-13 -1d,-2g -1h,-7 -1c,-4i d8,-7q 1q,t 1m,3q 6,6b 1y,7x 18,k 1l,-3d;dr8,-1c9 13,-1z -2w,-a -11,l e,y 2g,q;co4,-1k9 7m,-54 -16,-g -4f,2o -21,2w;9ut,2d 2q,1w -19,-28 1s,-1f -2t,8 1i,-3b -22,1t -q,3u 1p,2y -v,-3r;5c6,-3sf 3m,3 -9,-z -1s,-2 1b,-i -3w,-7 1,2d n,j c,-19;4w1,686 -2d,c 4u,w 3a,-l -5r,-n;4h0,66k -1w,7 -r,s 1f,0 4t,-d -3l,-m;-1yn,5h0 -27,-1b -4y,2 12,18 63,1;91v,ng 66,7e g,-1o -6m,-5q;9ga,w9 1q,-w -2z,-26 -d,3q 1m,-o;9i1,p6 -20,1r 1k,37 1o,-6 -18,-4s;9m1,vi 1a,-d -1,-32 -1m,29 -d,1l q,-f;9nw,yt 1f,-42 -w,4 -36,42 2n,-4;9ba,11g 2c,-13 -13,-2d -29,39 10,7;c18,-il -1q,-3 -1r,2p t,l 2o,-37;bsx,-d8 -1x,3a -49,2c 6b,-3t -5,-1t;aot,-mz -2g,-c 1t,2n 1u,-f -17,-1w;a0f,-7z 2a,-q o,-21 -2p,1h -31,3 -1q,e -n,-y u,1r 4b,0;9se,-8l 11,-1i -1i,-j -1u,1t 2b,8;9h2,-nx -7z,-p -3,18 21,i 4r,-13 1o,1h -e,-1f;99d,-q2 2a,-1u -13,-p -18,p -2w,1g 2x,e;94g,-n4 1x,2 i,-15 -4s,-w -1o,2 4,1c 36,-k q,e -1b,18 1c,-h;8wp,-mo p,-p -1c,-15 -r,w -1b,12 2p,-4;86k,-4n w,-27 1a,-b -f,-1e -1v,o -j,1g -1v,y 18,18 1a,-e;1qu,4iu 1y,-h -3p,-19 -d,1e 24,c;1o1,62c 95,-2c -6r,-17 -4a,d 20,1a -3y,1k 3u,c;4sp,68j -34,-15 -4w,f 80,q;3ns,68l 3h,-m -4o,-7 -5u,5 71,o;3vo,68t 3y,-o -a1,-1l -41,i a4,1r;3vn,5c7 -3s,-19 -1o,k 1h,1j 3z,-u;4nx,5ea -1s,-o -35,z -l,m 1i,k 40,-1h;5gb,5n2 -1r,-6 -4,w 2m,g 1w,-z -2n,-7;75g,65c -4b,n 1q,e 5p,-e -34,-n;8qz,5qo -1p,-v -3k,q 59,5;1u9,2qp 6s,-m -c,-t -3t,-9 -3d,x q,r;1t2,308 1z,-v 1a,-1h -12,0 -3p,21 1i,b;2nq,2qv -1g,-u b,-u -3s,-y -13,17 60,1f;yx,4az -1z,-2u -27,2e 37,1d z,-x;-9aw,-5ow t,-n -27,-z -51,k o,h -20,d o,g 73,-8;-9qx,-5nl 2y,-12 -1h,-d 3i,6 1y,-17 -9d,19 -6,16 2m,1;-53t,-66g -3j,1g 56,-l -1n,-v;-4gp,-4xx 1r,-h -23,-a -19,p 1d,q 8,-o;-5or,-5g8 -6u,-1d -l,o 3o,i 3r,7;-5sb,-5dp 1h,-j -l,-l -31,4 25,10;-7kh,-5jr 22,-s 3e,t -1v,-10 3b,j 3,-y -41,-g -ej,17 bl,n;-5qj,-5n2 -m,-1f -41,1g 23,4 -1a,h z,6 2v,-s;-58v,-57f -35,-b 1y,21 1z,m -q,-z s,-h -1j,-m p,-a;-dw0,5iq 4l,-1 2d,-v -1k,-i rj9,-m -b,t 3c,15 -rro,2;-4jh,-3yf 2l,-d -u,-16 -3n,-16 1w,2p;-2v2,-467 3d,-1d -j,-v -5e,2e 2k,-6;-5ox,-3cf -1q,c x,3x x,-6 t,-2y -x,-15;-4nh,-3yy 2u,3 -3g,-24 -19,d 20,t -y,6 y,7 -x,s s,-a;-5qw,-3sj -9,-2c -f,1l -z,-17 -1c,6 8,17 1w,1u v,-19;-4ro,3sd -16,-1 -1m,9 -25,n -b,d -k,d -1k,h -5,6 p,5 2n,-c 17,-b 2w,-17 c,-e -a,-5;-4pr,3jm p,4 -1,-3 -h,-7 7,-4 -c,-9 3,-5 d,5 j,0 s,m -p,-4 -2,3 g,a -2,6 9,8 k,b 6,-4 1,-7 r,-1 b,-5 -3,-8 -6,-4 b,-6 -1,-2 -h,-6 -k,-e -i,-9 -s,-6 -k,2 -16,-4 -g,f -4,m 1,c 7,b h,d 11,1e u,k g,0 -1,-8 9,-i -f,-x -1,-e -9,-a -1h,-n;-d8a,4ws 7m,-x -2d,-v -5q,z -c,z t,-6;-cti,4nq 1j,-1b -1o,-e -3h,18 3m,h;-cm4,48q 14,-v -4m,-q q,1e 2s,7;-5ym,1fa 2x,-1j -2n,-6 -36,11 11,s 6,2 1p,-6;-53p,1f9 1e,-7 -l,-w -2l,-7 -17,0 9,1h 2q,-7;-bsq,4gm 1k,-y -1o,2 q,-g -3l,-1l i,m -1n,c -g,19 2d,-q -f,1k 2m,-4;-bre,4i4 18,-c -1m,-c -2a,-3 2o,r;-ab1,4ci 3w,-2e -1a,-1 1t,-q 0,-15 -1d,e -3d,2d 18,d -1e,4 h,12;-ah1,4hs 25,-m -12,-p 15,-t -t,9 -1x,-c -1u,1g 2c,r;-a8i,46d 1d,-h -10,-v 2e,1d -m,-17 -c,-19 -1u,0 o,8 -1v,1v 18,c;-a5z,43s c,-s -y,-4 2d,-1u -3z,2k 28,6;-4x9,3l3 3,-2 4,3 6,8 m,-6 9,1 o,-9 2p,7 9,-2 5,-5 -1f,-m -2,-3 1,-e 6,-3 -5,-2 -r,-1 -8,3 -3,7 -b,0 d,5 -6,8 -7,-1 -4,3 1,5 5,2 2,3 -8,-3 -l,-9 c,-1 -d,-4 -10,8 -g,e 4,0 0,3 -z,2 0,e -3,4 -p,4 -1,5 i,l n,g 1,-f -b,-d j,-e 4,-7 -5,-6 a,-4;-5lf,35v -7,-7 6,-1 n,b e,3 5,-3 k,4 -26,-r -1f,-e -1z,-8 a,5 -2,4 -5,-1 -6,-5 -8,-2 -2,6 7,9 r,e 4,-3 1,4 7,4 k,2 9,-2 1t,7 10,g -o,-g;bq0,-by 1d,-4 -x,-34 -4h,-28 -5x,1n 45,f q,1f 9,-1f 1k,1 2l,1r -8,1w x,-a;9tm,-ne -7z,-4t -26,-2 6,1j 43,2p 5w,n;b6w,-35b 3k,-11 5a,v c,-3t -h,l -j,-37 -s,4 -14,x -17,-2a -2b,6 h,n -20,13 -t,1y w,-c -23,2o -5,20 w,-c;7g5,698 3q,-w -24,-f v,-t -p,-8 -fd,3 4i,1g -1v,-1 1c,l 9m,9;7jb,66o z,-e -11,-q 2n,t 42,-r -2u,-1d 2h,-x -33,-e -fz,1w 5c,1o 7g,6;7xs,645 -1b,-15 3v,v 47,-1t -gq,-1a 6e,3n 3l,-a;at1,5un 25,-k 1v,1f ah,-1j -3g,-1j -3c,n c,18 -2d,-5 2w,-1x -z,-a -da,-4 -2w,18 1u,20 3m,l 35,-11;ayz,5pa 3i,-1v -8i,l 50,1a;bbs,5td b6,-l -o,-o -6c,-c -5z,14 t,10 10,-j;ddb,-2p1 2x,-w 14,-4f 2a,-10 -8,20 1t,-38 38,-z 22,18 1g,-e -1q,-4b -2g,-3 -j,-2h -37,-3h -2x,a 1q,2u -44,2j 2a,1n x,2r -y,1y y,1 -48,4b m,m -1f,b -15,23 1k,-1b;dcw,-36o 3h,i -g,-23 -4o,-4i 1i,-15 -2v,i -28,-1k -1a,-4h -31,-1w -42,g -4u,17 1f,p -r,h 17,d -d,t 3q,2w 7c,3b 42,6b 1b,a -o,-f 16,-1p;9q1,pw 1l,-5r -13,-2m -1e,2n -n,-4g -n,15 -2u,g 0,39 -21,10 -9,-z -25,z -1n,-2b v,32 32,1v 15,-r -a,-11 15,e 1z,25 1r,4 -3,23 1i,-18;9ce,1fq 39,-g -c,-28 11,-1i -35,-50 12,-37 18,-o 16,13 1b,-1l m,v 1d,-m -q,-j 1n,-2e -14,b -3c,2v 6,-22 -2a,23 -36,-d u,2c -z,n -f,-17 -10,14 -v,3w 1o,-e n,6o 1e,b;aar,-21 1s,-c 8,-42 2d,-2u 19,-1 2i,2z 48,27 kn,-82 15,-2u 5p,-2j 1,-13 -2e,-i 4j,-61 1q,2 6,-1b 23,-j -e,-w 2q,-n -1h,-15 -73,1m -4u,5j -6m,1q d,-1l -4d,-h 39,-1k -21,-1l -48,b -35,2u c,s -3f,-w k,1t -y,y 17,6 -1m,p r,8 -1h,3a -2y,21 -97,35 -d,25 -2k,-2t -h,25 -26,1e 4t,h m,1g -4h,-e -12,1w -2l,i q,1g 35,1e 30,-11;9mx,2s -36,-1x -9k,a -s,-2c 1s,-2m 2j,1i 55,5 -5r,-32 2l,-2v -4,-1z 1q,-25 -3e,-14 -3,1y -1z,1h 8,2h -21,-s h,-7c -1z,-a -10,11 d,4x -1w,13 42,bh 29,10 7p,-1d 36,2e o,-k -y,-1e;8a9,-gp 2o,-s z,-1e 4v,-g 15,1h 4q,-1f 1b,-21 3w,-d j,-2m -w,b -lr,3h 7,w -3h,w 28,2a 3m,-a;7g1,ej d,-1 m,5 d,0 m,-6 q,3 a,-3 10,-x 9,-m p,-o 2,-a -3,-d 7,-a z,-g c,-h 11,-i 1m,-14 i,-j m,-y 14,-1a f,-7 l,-h -1,a -6,9 1,a b,5 b,-3 p,-p a,-p 8,-7 v,-7 n,-i 8,-8 a,-m 2f,-1t -1g,-r 34,7 -n,-2f 2m,-1d 1b,-2u -k,-1e 23,l 1e,-1f -f,-85 -33,u -4,-13 -6p,68 -6,7 -1c,10 -y,1f -j,e -n,y -4,b 1,k -11,1s -a,k -8,r -19,1g -j,10 -7,5 -r,b -h,e -10,37 -k,11 -1g,w -7,5 -l,4 -a,8 -b,1d -k,d -16,1o -h,d -r,6 -9,5 -l,p -o,j -15,14 -f,k -m,16 4,d -2,f 5,3 c,4 y,-5 13,-t 10,-6;90h,il 16,p 1a,-1n -j,-1b 1e,h -3,-y 3l,-y -2s,-12 t,-1p -2x,-p s,-18 -20,-7 2s,-3m -r,-t 3c,-2x -30,c -z,-57 -2a,-r -1a,-23 s,-1f -u,-2b -2s,-26 -1p,-o -v,2j -1r,-m -1v,1h -35,-1q -l,1u -40,-8 -s,4p -20,1b -y,4s 1z,34 4f,-1r t,3q 44,16 2u,3x 3y,14 -1,18 3v,3k;589,5vs -ht,-2k -7v,-2a 9,-r -5j,-2k -6h,4 -1i,16 4m,1v 20,6 -1k,d 2k,x -1m,l eo,33 92,a 8v,1r 3l,-u -39,-1b;49o,5nn 33,-b -2v,-1t -a,-1p 6g,-3d -b4,m 1i,h -23,15 -4g,-4 -11,18 3a,11 u,11 -11,a 2a,f -1,v 5g,8;b0k,473 1l,-3z -e,-2t 48,-8p -2h,1d -27,-k -1b,-3t 2k,-2r -5,-20 -f,1h -1y,e -1e,-26 -p,1h 12,d9 -1j,2x h,2z 1y,b i,18 -11,13 16,b;b3i,3ek 2i,-j 1t,14 -n,-1v k,-10 1d,9 -56,-1f -21,-2g -3v,1m -3t,-2 -f,-r 23,-1h -2r,-x -q,2u 1k,2d 2r,-2 t,5w 5z,-3k;awb,36x 23,-5e -2u,-3k -13,-5c u,-1f -1f,-1i -1k,-m u,1r -r,7 -2l,-2v -i,1d -1h,-1g -35,-2 l,j -1b,s -r,-11 w,-10 -38,-2b -1k,1g t,1p -41,-9 -4m,-l -h,-1c -3e,e 3,11 5h,38 80,4 2w,53 1c,e -16,-14 z,-11 2z,1b 44,4m h,4z 16,1k 21,-z d,x -19,4 17,c;ad8,2n6 12,-18 -1k,-1l -1j,q -2b,-24 -s,1f -1d,8 2j,24 3y,g;a4e,2lc 1f,0 -f,-x 1b,-z -1v,-48 -1t,-13 b,1u -l,-1d -13,b 0,1u 18,1v -14,1k a,-1c -1l,-d -9,1d v,-l -12,1d 33,1n 1a,-x;9c5,1qu -r,-1u -1v,3b 25,4d 1w,1k 15,-v -2k,-6j;8k1,1jj c,-x -2r,-3g -1e,-k -2c,1h -1,1j 1n,1m 4j,b;666,r9 r,-1 d,-g x,-r i,-s 4,-c 9,-4 i,-r 3,-f a,-4 4,-4 6,-v o,-y 1,-a f,-p 4,-e -1,-13 -9,-t -d,-i -x,-n -1m,-m -n,-3 -n,6 -h,e -o,1w -7,24 -8,1c 0,b 4,b 0,-o 3,-3 3,3 4,10 9,s -1,l e,k 3,b 2,c -4,p o,-b b,1 -4,7 -d,6 -l,4 -a,9 3,7;3tm,-yj 2m,-88 -r,-1l -1j,18 i,-2p -1c,-55 -62,-hx -4n,-25 -44,1k -25,7k 1t,3x 1i,3o -1f,5h 1e,3q 5g,v 7,16 1r,8 p,1u d,-o 1d,y -3,2t 2e,13 0,2b 15,10 x,-z;-c9t,-65p -ed,1d a,x 46,p 9x,-2z;-5fe,-65c -3r,b n,18 b2,25 1x,-6 -9v,-3i;-3hm,-62x 4o,-9 1o,-1w -28,-16 l,-j -tj,-1w -j,u 2o,1a 4o,c 3t,1f -13,k z,1e 3m,21 69,r 67,-p 23,-1e -3t,-s;-4lx,-676 -a,-13 -23,-m -fe,1n ch,2 17,8 -1c,o 32,s 2g,-d 12,-x -15,-e;-5el,-5c7 4u,-4s 7,-2j -2p,-1z -8s,-e -1d,11 7d,7 -4o,8 2z,o -48,s -51,-1h -3c,s p,w 81,m -1e,r 7w,-6 -3o,1b 4d,q -5v,z -1,1r -14,o 4s,13 11,-14;-5c5,-42b 1i,2 13,-17 -p,-i 3c,-27 5o,-22 -el,-2 -3w,l 2p,o 1q,-h -1j,16 x,1c t,-20 3b,-8 -32,1i 24,1g -2z,g x,r -p,j 3d,8;-6bc,1sc q,-4 w,4 -1,-3 d,-8 d,4 10,1 a,-8 i,-8 u,0 f,-7 a,2 -3,-6 h,-9 d,-g s,-h 1m,-4 1j,-q s,-l m,-a e,-1 -8,a 8,-2 k,-g g,-7 -4,-4 -j,1 a,-7 2,-6 4,0 b,b q,-j -3,-7 e,3 8,-8 13,-5 j,-a z,-2 9,-5 3,-7 -6,-9 6,-6 -e,-3 -2,-3 4,-7 8,2 17,-2 p,-4 n,-a m,-j c,-5 g,0 6,-4 3,-6 -2,-6 -9,-9 -12,-2 -1d,-g -3,b -7,-9 -7,-3 -q,0 -l,7 -14,3 -21,-7 -b,-3 -20,-3 h,m 14,r 5,6 -1,8 -8,7 -4,8 -o,5 -1h,2 -c,5 -11,t -9,10 -6,a -9,8 -9,3 -11,-7 -h,3 -1j,g -w,d -p,p -2,-6 -1a,-1 -8,2 -8,6 -7,e -3,-d -6,-3 -8,-1 -8,8 -12,2 -q,j 11,b 3,3 -2,6 -e,8 -2i,2 -r,-i -11,-t -b,-3 -b,2 -u,-4 -3,-2 -a,-l -l,-4 -q,-c 0,f -d,-1 -l,-9 -5,3 1,3 z,e g,1 4,3 -5,j 2,c w,t 26,u 1n,7 w,b p,4 q,-3;1m2,66x 3v,-k 20,16 v,-5 -l,-n b8,-d -47,-1u -7l,-h -cq,1r 1h,i -2m,a 3y,-2 -g,l 1l,-a -e,n 3l,-l;1an,65z 2w,-b -g,-15 21,m s,-z 7j,-1g -68,-10 -6t,-50 -7i,2l 83,13 -8z,d 98,y -u,o -5l,b -5,-v -45,-h -4y,1z 2v,0 -16,y -25,-g -1h,1r 8d,a -35,-t 3w,-n 1r,1a 4v,-2a -1f,21 2o,k;qr,35k -7,-4r -2j,-o -a,2j -x,2z 2t,z 14,-12;qc,3ax -t,-3y -1d,1t 1,1f 25,q;17a,2y6 -1b,-49 -6j,2g -w,p u,10 7w,4;-42h,5ea 1x,-d -7,-w -4k,-n -17,e z,e -2w,c 1j,s -12,w 5h,-w;-9tc,3wo 4s,-w 5t,-4l -i,-z -1j,c -2s,w v,19 -1w,-s -1w,1d -13,c 17,d -4t,1a 14,19 -2h,c 37,-6;-5jw,1is d,-2 9,4 7,b b,5 c,-1 g,-4 x,6 c,-2 k,-b j,-1 e,-9 a,-4 o,3 7,-8 1,-c 6,-a 8,-7 16,3 9,-6 -3,-4 -6,-3 -s,1 -2,-9 20,-d m,-9 y,-t -2,-7 -x,-x -30,n -3q,-11 -x,-18 -1q,1o -53,-j -1e,1m g,4 11,-8 h,-1 a,-5 2l,0 4,3 o,2 3,a -u,m -g,i 7,6 -3,b 7,k -z,h -z,5 -4,6 4,9 8,5 18,7 o,-3 16,-g q,-2;-3tv,-n 3h,-c -19,-2w -1m,-g -32,-o -p,1j b,2p 2u,4;-8n,4ik -2u,-2m 6j,-b -29,-2j -20,-k 1s,-b -34,-g 4k,-j 2k,-3c 37,-1m k,-1f -26,b 2l,-12 -m,-17 3e,1 1c,-19 -3p,-2s 2q,-t -32,-14 -96,-6 -1w,-1c -5e,-j 3z,36 2x,2 1z,1h -2e,-z -1o,k -3t,t 33,19 5,1n -1m,-b 15,x 48,h -w,k k,1v -20,12 1j,13 -57,-q -q,u 1n,2n -1t,-5 e,v -1s,-2f 1i,3z -2m,-4 14,d -1,2a 1m,l -p,j 13,1e 5b,-5;-jy,48y 2x,g 1u,-20 -2g,-1f w,-2y -t,-1w -9i,-26 m,l -1o,-8 1g,r -22,-7 17,w -1c,1 1q,c 2r,17 -36,-b 2r,1s -38,k 1f,13 -1c,1a 48,-2 15,14 -1r,4 1d,1b 1o,b 1,-t z,14 z,-d -m,-i;-dw0,5bm cx,-3m -2,-w 1g,-1 -7,-21 2e,-13 s,k -25,1u 2f,5 16,-u 42,9 5m,-27 -2h,-1g -23,j w,-u -4o,h 1j,-n -17,-k 19,-k -2e,-k 1x,-16 -26,-f -6c,1i -1t,1t -6g,2 -1h,1i 15,11 -37,-m x,-1u -1t,-19 rrj,-4 -3n,-17 -4k,1c -1i,-3 21,-q -70,-b 47,m 8,-v 3h,i u,-1b 1i,6 1a,-1g -m,-r 32,-28 -19,-19 -5u,1a -bk,-3n -69,-2w -q,-1a -59,1q -63,-21 8,1q -3v,-1s -43,5 -49,-51 17,-10 2c,7 -1b,-1j 1m,-2t -1e,-h -l,h 15,t -11,-3 -1m,-14 -11,-1n 12,-23 -5n,-1k -5,-2y -4b,-a -11,-3e -3r,-2c -3b,br 16,46 2f,1n 2,1f 3w,l ak,6u 4k,19 1e,3t 3d,g -2s,q -31,-g -o,-2q -1y,9 -66,-2u l,12 -1n,-6 1g,2l -8y,-l -7s,-55 -e,-u 2t,-y -an,-v -l,k 2x,k -71,1d -2j,-1f -h3,-2 -kc,-by 4a,-w -8,-2a 2n,1c -x,-i 1e,-f -1n,-14 3k,15 -8,-16 l,24 2x,-2 4n,-2r -1i,-k 1t,-2j -2p,-3u -15,-6m -du,-dl -5h,-2b -3s,1j -5o,-4a -5,-2d -5y,-30 -h,-1l 2l,-1h 31,-4i e,-33 -1c,-2b -3t,-g -3a,-1t -o,2c 1a,20 -1n,2i 2a,h -z,2c -3j,-6 -1v,15 2e,1k -12,c j,20 -2t,1c -8v,-3k 1u,1u -1j,g 2r,2n -17,1b -1t,-7 -64,-4s -3c,-5 -d,-1z 3l,-12 h,-2c 1t,-5 2r,1w 5c,-17 -x,-1l -60,-1r -2t,-3r 32,-1m 1n,-4h 2p,-24 -50,4 1w,4 34,-2k -4j,-2a 2y,6 2a,-17 -1l,-13 1a,1 -5,-10 -1b,0 g,-2c -2e,-s -1z,-3u -19,g t,-1a -22,-l 1c,-c 0,-1p -18,6 -1g,-2b -2a,-f m,-m -1x,-1u -1a,6 -18,-1y -52,-k -12,-19 -23,28 3,-2g -8q,-2g -6,-2x -15,0 -s,1r r,1k -2d,-4 -1d,1a -3z,-2n -1c,5 -2y,-5n 21,-3c 6v,-6n 1r,-7q -1a,-3i -4t,-2m -1t,7 -1,-1p -1a,10 17,-1m -22,10 y,-1o -3w,-28 v,3w -45,1j 6,1f -1e,-f -f,28 -2f,21 -a,9 -v,g -s,-7 -z,5 -e,-5 -5,3 -4,7 9,1b -2,b 3,d -u,9 -6,5 -6,-6 -v,-3 -b,-4 -a,-9 -3,-b 6,-7 4,-d -d,-z 5,-y -2,-i -6,-c -9,-b -4,-j -h,-t -c,-10 -2,-l -l,-w -4,-i -8,-7 3,-e -3,-19 d,-w -4,-e f,-6 w,a b,-2 8,-i 8,-1g e,-g 2,1 1,7 7,-8 5,-g h,-2b 9,-l -a,5 -6,q -a,1 4,9 0,8 -6,5 -a,-4 0,-d q,-15 7,-3 a,2 k,-j n,-d s,5 k,-5 b,-b j,-s u,-n 3o,-3v 2,-5c 2d,-41 -29,-f -3p,2k -q,k -b,c -q,b -b,d -b,8 5,c -5,o -i,m -9,g -i,f -d,j 8,5 -e,l -4,e 0,s -e,13 -d,1j 2,j -3,k -m,1a -p,v -h,d 2,n -5,4 -7,0 -5,7 5,e -h,-2 -7,3 -a,p -8,a -a,0 -4,5 1,c -8,7 -i,a -9,k -c,8 -8,-2 -8,-e -6,1 -6,4 -6,j 0,z 9,k 4,w c,r 7,s e,z -4,-1 -a,-f -4,8 -2,7 2,h -5,x 6,6 f,p 0,e 6,b 0,z 5,7 9,6 -8,6 -b,-6 -5,2 1,h 4,5 -3,h 4,a -a,1 2,6 6,5 -6,9 4,a 0,c -9,1e -8,d -7,j -h,p -1,k -4,5 -5,-x -4,6 -4,s 3,h -a,h -9,w 2,5 9,-5 -8,b -7,-2 -6,c -1,x -6,c 4,c -7,19 -d,e 6,n -1,l 9,b -y,-5 -5,f -6,7 -6,f -3,h 2,4 -z,u 6,-9 -6,-b 6,-h -e,-w -f,-f -j,-6 -7,2 -8,8 -3,h -6,0 5,-k 8,-d -j,-a -9,0 -3,-9 -p,-8 -8,-j -d,-e -g,-c -9,4 1,c 5,b -1,b -2,-7 -f,-k -o,-1 -5,g 0,k -4,-f -5,-6 -e,-7 -1,h 7,x -2,b -4,-h -7,-5 -f,-j -e,-9 -7,1 -2,b 6,13 9,c 4,n 5,8 2,i 9,i 3,q -9,p -7,12 -q,1h 8,1 -g,b -2,4 -2,14 -5,-b -6,-3 3,-g -4,-9 -m,d -m,y 9,3 f,-d a,-3 d,9 4,b -g,9 -7,8 -3,9 -d,8 a,d -d,0 -h,d -g,3 -9,-3 4,-e -1,-5 -6,1 -d,l a,b -8,1 5,j -4,3 -4,-c -b,-e -5,3 -4,3 a,d -f,m -3,0 1,-q -b,h -u,w -q,12 -4,1g -a,j -9,z 4,c -6,-5 -b,k -g,l -5,9 0,8 -q,-o -r,-4 -c,c -k,11 2,i -5,w -4,-5 0,-c -t,4 c,-9 d,-2 7,-8 1,-e -d,-8 1,-6 7,-8 -9,-3 -3,-d 7,-c -1,-4 b,-g 1,-7 -2,-a -n,-l -d,-m -7,-1 -9,7 2,d c,e -p,-e -4,a -3,j 9,g -a,-8 -3,-a 2,-c -6,-j -o,-l -9,1f 2,-11 -f,-j -b,0 -7,6 -7,9 -5,m -2,-f -8,0 7,-b 3,-i -e,0 -5,9 -3,-8 -8,-8 -5,8 -1,7 5,s -3,5 -5,1 -2,5 -7,-t 3,-c -2,-5 -d,-5 -g,f -4,-e -d,2 -6,5 c,y 2,b -l,c -5,b 2,-c k,-d -l,-t -r,-i -1m,-f -o,-q -2,-d a,-10 4,-5 -m,-s -1,-b -p,-e -c,-g -e,4 7,-6 -3,-7 -6,-2 -1t,-l -7,1 6,5 0,c -6,2 -4,1 -l,-e -9,-e 2,-3 j,9 7,-2 0,-3 -l,-c -1a,-12 -8,-h -1m,-1v -19,-m -1a,-1a -m,-f -13,-j -n,-h -8,-g 8,-g -3,-c -7,-a -1e,-n -10,4 -b,-3 -g,-12 -a,-8 -5,-c -b,2 -4,-1 -5,a -d,3 -r,-b -9,-8 -j,-13 -5,-p d,-1n -1,-d -6,-e k,-20 -f,m -a,-a 5,-8 i,-9 5,-8 -b,-1v -9,-o -g,-l -c,-p -b,-16 4,-c -a,-e b,3 4,-7 0,-2n -h,-2 -e,3 -e,-2 -8,-5 -6,-8 1,-f -w,-1a -2,-c a,-c p,-5 9,-3 5,-6 -k,7 -n,1 -1k,-h -n,-l -6,-12 -7,-d -t,-j -i,-6 -7,-5 -m,7 -o,h -1f,1m -8,q -7,8 -7,l -9,1c a,-a 4,-t 8,0 -b,12 -d,a -2,i -s,1m -k,1m -k,y -l,q -b,a -q,1e -7,t -a,n -a,1n -6,i -b,k -c,18 -17,1m -6,o -9,9 d,0 -g,h 6,9 -a,0 -5,5 -7,g -e,i -d,15 -a,22 -9,x 0,9 -g,1c -7,1c -5,6 3,e b,o -4,d -7,-d -7,-4 -3,a 1,m i,-2 -k,8 -4,9 5,7 -7,6 -6,p 4,p h,1c 2,b -9,19 -c,6 -6,j a,a -c,-1 k,g u,d -r,-6 -u,1 5,i b,9 -i,1 3,i q,7 -m,5 -d,-3 -s,2 c,-8 -2,-a -4,-6 -e,-b -6,-a d,-5 4,-4 5,-7 -1,-d -n,-11 -19,-j -h,-a -12,-d -e,-3 -g,3 -o,a -19,y -s,x -1k,1c -i,l -4,9 1,9 7,6 8,-2 f,-d r,c b,-1 7,6 9,-1 i,a i,2 q,14 7,3 -2,9 -6,-1 -9,-e -9,3 -d,-2 -r,-9 -b,-8 -7,-2 -17,9 -16,k -i,e -m,12 3,6 x,m -s,-a -g,-d -b,-2 -7,q -5,-b -7,a -9,-2 -9,7 -4,-7 -f,-2 -2,b -9,-4 -6,6 -2,8 -b,7 -6,8 -2,k -c,13 -7,3 -14,7 -2,7 2,u -d,f -4,b -a,9 -a,2 -b,-1 -9,-a n,2 b,-6 -n,1 -10,-4 -k,-7 -r,2 -z,-6 -s,0 -c,-d -1f,f -9,7 -d,-6 -l,5 -g,-4 -6,-5 -1,-9 -w,4 -f,-3 -10,4 -9,-1 -q,-c -b,9 -b,-6 -i,-3 -h,1 -l,6 -c,-a -23,i -7,d -8,3 -b,-d -11,7 -d,-2 -8,4 -l,0 -f,8 -15,-6 -p,d -r,4 -x,0 -q,a -e,-4 -7,7 -13,7 -d,p -1,c -9,l -7,17 -d,j -a,a -8,4 -11,7 -o,-6 -i,-a -t,-6 -d,-f -a,-6 -d,2 -13,-n -e,-5 -c,0 -c,8 -r,b -i,3 -p,-2 -b,2 -k,c -5,9 -1c,k -t,i -9,h -c,d -t,a -g,a -j,3 -1k,s -3d,5r -1f,-h -1k,1c -h,-1b -2d,-3 h,-18 -17,-f 30,-4q 3r,-2y -7,-1y 21,-39 j,3b 1i,-8 -r,-3l 1l,-1o s,-4 d,3 14,g 3g,-8 1f,k e,p l,s z,n 16,1a 16,t n,16 e,3 7,c 3,-1 1,-o -5,-v -6,-9 -1,-6 6,-8 1,-1j c,-u f,-p r,-w v,-n 13,-c 1f,-8 l,-a p,2 j,-c 6,-c f,-g 5,-b g,-g o,-v b,-8 s,-7 2,-9 -4,-k -17,-20 -u,-l -i,-i -k,-u -m,-14 -c,-2 -e,3 4,i -8,-1 -7,-2 -o,-x -f,-1k a,-1u -e,-6 -1d,-6 -10,-f -g,-g -b,-16 -h,-i -b,-4 -1t,-6 -e,-5 -m,-p -2,-9 5,-c -1,-6 -m,-s -t,-8 -k,7 -1e,-3 -b,-8 -i,-6 -h,-a -v,-4 -20,-p -d,-8 -c,-a -9,-c -7,-l 5,-k 0,-a -13,-k -6w,-2a -1w,-1n -8d,-1z -1q,-1g -4b,-c -2b,71 4,47 -5e,8d -45,3e -l,4i -1o,34 -2k,1m -6k,af -1k,2 z,45 -23,-4z -2p,29 -26,3s j,-2s 8o,-dv -r,-g j,-2b 35,-2d 1s,-94 32,-23 2l,-72 4o,-2j 61,-69 -29,-2e 1q,6 34,-32 1u,-3 ed,31 1w,19 1b,-f -n,-3v 10,-5 -1a,-5 -b,-2j -7w,-dp -lk,-jz -2r,-5i -17,-3w 22,-2n -o,-3y 16,-4c 2h,-1u -i,-6c 14,-55 -2r,-4l -6h,-35 -32,-3c -4w,-2l 2h,-78 -a,-57 -7d,-43 a,-3b -1f,-4n -6p,-7u -5v,-4t -6d,-2r -8e,3 -83,-22 -2h,1v -14,-b -1e,3s 1c,x -c,24 -90,f2 -1f,ar -7g,cd -3,61 28,6n 36,3o g,2z -2d,5k 12,1w -32,69 27,p -2b,6 -1a,3g -60,64 -1m,2y 1a,-o -28,2o 1o,o 5,1x 1t,-e -1v,z t,3 -n,1k 1k,5e -q,2q -1x,3 -23,2b 4,-10 -3d,g -g,-x -f,x 9,-z -26,-8 -1n,1j 6,1r -z,6 q,8 -2v,22 -2q,8 r,h -6p,-19 -97,-3v -37,1n -3d,-5 -96,-2l -df,8e -26,2w 12,k -t,-5 -1f,3r -4q,3l w,12 -17,i 16,j -2e,-i -2d,1w z,e -x,2 2,28 3o,4 -2t,-c -i,1x -2j,1z 2o,2q 1i,60 -1d,43 v,2f -1v,2e -m,-n h,2w 2v,5e 2r,2g 1e,49 2b,1d 1r,39 48,1b 4w,4t -e,3n 1k,37 6j,3w 2q,52 1s,b 1t,-1x 4m,k 2y,-w 8t,3z 70,12 47,-p 3c,18 3y,-n 4y,1c 20,-1p 20,e -1s,-1p 1r,-2u -2y,-2v p,-1c 5h,-2f 82,-1b 1h,-2o 8z,-36 2z,1f b,3y 47,20 91,-2o z,-19 ao,-1y 5l,25 48,-1h 58,1g 46,88 -h,4w 11,1e -44,1 -5b,-26 -4b,26 -1n,5 -k,-1o -24,-b -20,1k -3z,-4 1y,z -2q,-5 r,i -1a,1e g,w -2m,u f,10 1y,-j -12,q e,2c -27,-8 7,1g 1k,15 6b,-1 2c,z -21,k 3,s 5u,-b 5x,2j 4i,4 3x,-27 5h,-y 58,3 37,1a z,1b -y,2d -db,6p 2u,n s,1q 1k,9 -20,1j 21,2 1y,1p -9d,-1t -25,-1g h,y -12,-p h,-1d 18,-12 33,7 -i,-w -2k,3 -4c,-1z -1a,g a,1j -2w,u 30,1y -4w,i -r,s 2u,6 -1h,2 -t,1l b,-1k -2z,-a -39,-2b -7,-2g -1r,d -11,-43 -30,-2v 44,-42 -42,-4 -3m,-2i 1n,1k -4p,10 -3q,-o 1m,-1o -1p,i m,-10 -3o,1h 1y,-3o -15,d f,-r -1e,-h 41,-21 0,-1a -1g,z -1b,-f 1a,-18 -24,a 17,-31 -18,y -t,-v -z,1j -j,-t -25,37 1z,18 3o,-f -5o,l -y,1c z,g -4s,3h i,47 -72,3f 1w,-h -2a,1i -2j,d -40,4y -1x,-1a -n,2l -3s,-w d,-3f 38,-1t 2q,-3p 4j,-y -r,-13 74,-3l -c,-14 -3x,1s -15,-1z 1t,-23 -33,-2y -15,9 1k,2j -1g,2x -cn,6o -2n,4c -3z,1b -7d,-3r -5q,1g -27,-14 -1,-3h -72,-34 -2w,-3m 1h,-24 -20,-18 -k,-1x -2k,-o -1j,-1t -62,-2 -3i,-1x -3f,3h -5y,-p x,3v -1m,o 1a,16 -1w,-z 29,6e -3,3g -1d,2i 44,1o fv,-16 1e,l 15,5h 1h,-1h -1t,1z 5,1o -2m,1k -2,13 11,-4 -75,1o -11,m 18,q -1c,o 45,u 55,-j -1c,2v 6c,-n -n,p 3e,13 10,2c 6t,1a -25,f 2b,-7 -p,1a 22,2t 24,x 4n,1 1,12 16,4 2e,-v d,1d 38,-x -35,22 v,p -v,27 -1g,r 3,2t 2w,9 -9,y -2c,-t z,10 5j,1r -x,-34 1t,-i -3q,-2n -d,-19 15,-1l 36,-9 -f,-11 1i,-6 4j,1a 4b,-25 -23,1d 1j,-l aa,2k 3p,-19 4r,3f -1h,-1s 1o,-5 -g,4r 1y,2l 2b,f 31,-23 21,s f,32 -24,1 -r,2b ie,1w -4h,29 -f9,-2e -b,13 -19,-i c,z -36,m h,2r -1e,2v 17,1n an,50 -2,1b -20,12 -67,0 -2r,-1i -r,-1f 12,-z -24,-1n -9b,-3s -g,-51 4s,-2m -2s,-14 1n,3 -r,-s -5s,-1b 20,-f -1m,-4y -1g,-1m -3z,-f -m,-1m -3l,1 -16,2g 15,x -4j,4v e,1y -1k,b -n,1m -16,-23 -1q,a -5u,-31 -57,1o 2,13 23,-1 -1b,a 1f,1a -3j,-x h,15 2k,i -1d,4 15,11 2e,s -55,-2f 6,19 1c,3 -1j,w 1f,p -1h,-5 -b,14 78,h -6y,-2 n,t -15,14 50,-1 -4f,t 87,1l -3s,-1 2c,12 2x,-p -1a,v 1f,1a 5t,-g 1v,1k -3t,-1f -19,t 58,3a 3h,n -1q,f 2j,1o -o,e 3g,k -2j,-7 9,15 65,1k -2q,7 1g,u 1r,-m -27,1a 3d,16 u,-z -a,18 3q,b -2v,a 4u,2m 1o,-g -p,i 30,w -5,-13 1w,1h -l,-1p 1r,i -c,13 3s,-8 -1q,14 3p,e 1v,-13 3m,2u 33,-f -21,-22 43,28 7,-1e 2p,13 -m,k 29,4 o,-h -1c,-j 11,-1 -8,-16 1s,1p 5u,-1a -5z,-p 2j,-15 6d,l 2v,-n -2b,-5 k,-j 2z,-5 -v,-10 7k,c e7,-44 13,-1e -h,-12 -71,-24 -it,31 7s,-3d -s,-1j 1q,-2o 6p,-1r 1q,s -44,1y u,12 80,-1n 1w,k -1q,2a 6n,2k 5a,-1f w,2l -1t,w 16,2r -2f,16 74,-j 28,-1r -4z,-18 4f,-1p 39,i m,1o 2f,w a5,19 w,d -12,d 42,13 1x,-1 -1x,-8 d,-1b -1v,-h 4g,-7 1k,11 a4,18 v,-r -r,-u 1r,-9 3c,1s -24,1o 22,q 94,-w bz,-3a 1s,1o -68,1o 13,3b -1t,y 4j,1o 34,3k 5v,-5 3n,-m -2m,-3f 2b,-1e -c,-5j 2t,-1d -1g,-1z -4q,-29 h,-s -71,b 8i,-1i 7i,48 -12,1t 21,18 3q,c 26,-1f -6,-1x 4u,-j -3p,g 15,1f -z,1s -ar,u -k,1o 24,26 -3h,2e 5a,1z -k,1u 29,-n -w,-37 19,-g 95,-w -8b,2o 60,0 -23,p 2w,o cv,-1w -27,-1a -g,-1u 2d,u -x,-1w 14,-d 1u,1a -1n,1j 12,1m -7i,29 -p,30 hj,w -32,-19 2h,-x -22,z 4j,z -4d,1f 3f,4 -40,t 3h,d 17,n -1a,g jm,22 -3a,0 11,j 90,-l 60,z 33,-l -n,-n s,y -2n,11 7l,-7 -1v,c 6,17 8v,22 58,-y -56,-t 8z,-h -2t,-16 d1,l 7o,-2e -12,-u -2w,r 3k,-12 -29,-17 -lm,-68 fn,2j -2y,5 1j,s 7p,-b 1a,-1k -x,-1m 1f,-d -19,h 1v,1i -12,f 1j,8 c7,1 1d,-b -1f,-n 3o,-r 7r,-a 30,v -l,19 35,b co,-1s -1e,-l 1t,-k -2b,-h 2e,-9 0,-z -4b,w 95,-4m 4j,3a 2w,-1e 6o,j 55,-1d t,1b 4w,-b -1r,1a 2b,o -2x,e 5e,q -r,u f4,-19 -5g,-p 72,a -20,-y -z,s 0,-t -1x,-1 c,-n 5r,1r 68,-h 1g,-q -2x,-l 9u,-2e h7,b 3d,-17 -8,-21 30,-h 17,-1z -1c,-10 1y,10 -2,1c 4m,y cy,1 4v,-2m 2l,4 1a,v -2c,1d x,1c f3,-l 85,-1f 2u,-12 -rrn,-3;3ws,3me -3p,-16 -1q,-1q -3j,-m -22,-3f 22,-2h j,x 8,-3d 7c,-6o -2a,-9 -1n,-33 c,-3x 7g,-2y 65,l -a,5x -1o,13 x,l -e,13 -1u,b e,2r 2l,-13 2b,16 -2n,2y -26,-f -c,-26 -12,1x d,2f -3m,15 -1b,2u -1m,m 3l,c -1h,13 15,18 4y,-3 -17,o 14,32 -p,s -68,-1;-176,53z 2m,f -1f,-s 1s,-1h 2d,-5 2,-1c -2v,-1q -a7,-2o -c3,11 -5,p 3g,u -1n,-7 1a,w -6r,n 4i,u 13,x -6u,3 3a,n -1i,a 12,x 2t,-r -19,1h 44,-15 -p,-v 1h,-19 2k,2b 20,-x 1t,15 1y,-19 -g,17 23,-k 3m,1k 1z,-t;-5m9,1g6 -1,-7 -q,8 -k,b 0,5 b,2 a,-4 q,-f;-4m3,3e2 -p,-3 -8,4 p,0 e,5 -6,-6;-7hi,25i -2,0 6,b 8,b 4,1 2,-4 -i,-j;-6ux,2aj -5,-5 4,7 3,2 -2,-4;-6u0,2by -f,3 f,-3;-6sn,2c1 -p,-1 l,3 4,-2;-4yw,1fa -4,1 2,4 a,1 -8,-6;-5yv,1xh -b,-2 -8,2 -2,2 3,3 8,2 c,0 5,-2 -7,-5;-695,1wo -4,-3 -5,2 5,2 g,3 -c,-4;-5wn,2o9 -b,3 -2,2 6,-1 7,-4;7tg,8b -5,-2 0,6 4,4 1,-8;cxo,-612 -49,5 49,-5;cw4,-5ys 6b,-k -7u,-i -v,i j,r 1v,-7;-90a,-5q0 -1s,8 3f,h -1n,-p;-chz,-6ew -4r,o 4r,-o;-cdr,-6an -9g,r 9g,-r;-bvl,-66b -4g,i 4g,-i;-bij,-5y8 -3h,j 3h,-j;-71,-5gl 15,-9 -1y,-k -23,10 2w,-7;-2eg,-65o 3o,-d -3o,d;-2ma,-64c -55,h 55,-h;-1l9,-5p9 c,-1o -1w,10 -24,7 3g,17 8,-q;-56u,-64p -3l,1 1g,l 25,-m;-4a9,-4vh 11,-i -3e,-9 2d,r;-4h2,-4rz y,-b -2f,-l -19,7 2q,p;-4of,-4ts 26,-6 -2d,0 -19,3 1g,3;4ek,677 -9,-s -3j,4 3s,o;-5dm,-48k 3g,-4 15,-1w -2g,t -2h,b c,w;45c,z4 17,2 w,-b -a,-7 -e,-3 -e,-9 -15,-4 -c,2 -t,j c,d a,6 b,-1 c,-7;445,1ve -7,-1 -7,4 e,5 8,7 3,-4 -6,-9 -5,-2;4j4,1k6 -8,-1 0,d f,g 9,i 7,-g -c,-a -6,-f -5,-5;426,1vh -2,-1 -2,7 5,3 3,-5 -4,-4;4c3,22s -a,-c -e,-a -a,3 -17,-f -b,1 -2,7 6,-1 15,g 2,5 -2,9 f,-4 g,7 e,2 7,-5 -9,-3;45t,1v6 0,-4 -d,0 -g,3 j,9 a,-8;cc4,-np -3w,2n 3w,-2n;-5mk,-44k 20,-x -1v,-w -h,u -29,s 2l,7;-5oc,3ib -14,-3 b,8 g,4 h,e 5,0 -9,-n;-5op,3in -h,-2 e,a f,2 -c,-a;-4pc,3id -4,-1 -8,8 h,1 -5,-8;-4s0,3nc f,-2 -6,-4 -i,1 8,j 12,l f,1 -8,-8 -a,0 -a,-6 -l,-g -3,-6;-4z7,3p1 -2,-8 -9,-6 -6,0 2,4 0,7 f,3;-4z3,3p8 -c,-5 7,9 4,1 1,-5;-5hb,3m7 -9,-1 2,4 m,a 5,0 -8,-8 -c,-5;-543,3f1 -6,-3 8,c 4,1 -6,-a;-5am,3es -8,-2 1,7 7,-5;-55g,3g4 -e,-5 a,i 5,-2 -1,-b;-59f,3f5 -c,-1 -1,-7 -9,4 0,7 b,a 6,-2 5,-b;8s9,-jq -31,-4 v,q 2j,1 -d,-n;cej,-n3 1q,-3m -1o,1t -2,1t;am8,-2ra 1b,-g -2k,-e -1f,t 2o,1;9ip,q9 1v,52 -3,-2f -1s,-2n;7uj,5s 6,-e -5,-f -c,-7 -d,4 -7,e 1,c 4,5 9,-1 a,7 7,-5;7wp,42 -x,1 -8,3 -6,6 2,7 19,-h;7is,43 m,-t 9,-3 e,-i -5,-y -6,-7 -d,4 -9,n -e,b -6,1 -a,o -m,o h,-1 b,c c,-7;7wd,-f8 -o,c -2,4 4,3 5,0 h,-j;7qy,-8u 4,-f -b,a -2,c -c,c -3,h 2,3 4,1 l,-m 1,-c -4,-6;7qd,-7m -8,-8 -c,0 -1,h -3,4 4,a j,-h 1,-6;7pc,-6i 1,-3 -o,b -7,a 2,b 6,3 7,-4 f,-s;7ng,-4y -9,0 -k,c -r,1a 8,n j,5 6,-3 3,-b a,-i 7,-k e,-j 0,-b -b,-4;7li,-1h -6,-5 -9,5 c,u -b,n a,-2 d,-o -9,-r;7ie,5s -1,-3 -b,b -b,6 5,1 d,-3 5,-c;7fy,6k -c,1 -5,6 -r,h -8,0 -d,5 -9,i 5,2 4,7 9,-3 a,-b a,-4 8,-8 o,-f 4,-f;7cw,g5 -2,-3 -6,2 -6,9 2,2 c,-3 0,-7;4gl,6aj 23,-d -1t,-m -3w,-3 -2w,e 6i,o;480,69c 89,-x -5z,-9 -43,b 1t,v;4wt,6ap -4a,7 4a,-7;4hy,6b0 -g,b 3j,0 -33,-b;v9,62d 2f,-12 -2k,l -1s,1a 1x,-t;5zn,5kt -24,3 1z,v 26,-f -21,-j;5vt,659 3m,-c -2i,-4 -14,g;66b,68l -2x,0 2b,c 1q,-4 -14,-8;72d,69e -4n,3 4n,-3;8b6,611 -3k,1 3k,-1;d20,5da -3u,o 12,j 3a,-d -i,-u;bgs,3hw -4q,-2k 1u,1u 2w,q;7ql,eq -3,-3 -7,1 2,h 3,2 a,-6 -5,-b;7pd,hz 7,-b -4,-5 -6,0 -8,-5 -4,8 -4,3 -1,5 a,-1 a,6;7ou,i4 -5,8 4,b 5,-e -4,-5;7q0,qy -2,-2 -3,3 -5,8 6,0 4,-9;7pz,qn -2,-d -9,-4 -3,6 2,a c,1;7lv,m1 -6,i 7,-5 -1,-d;7ld,ly -1,-7 -4,0 -6,-5 -4,f 4,l 2,3 3,-6 8,-2 -3,-c 1,-7;7l3,p5 -6,-1 2,9 3,1 1,-9;78t,iz -6,-8 -c,p -5,2 0,c 3,4 d,6 4,-3 7,-o -4,-e;78d,kg -9,-a -4,6 1,4 8,5 4,-5;76q,mx 3,-4 -5,1 -6,5 4,8 4,-a;77k,lw -7,0 -6,8 2,5 5,1 5,-7 1,-7;77u,me -6,-4 -2,9 0,6 3,5 4,-1 -2,-5 3,-a;75r,pe -5,-1 -2,3 2,7 5,1 2,-7 -2,-3;74y,tc -3,-4 -a,3 0,o e,b 6,-k -7,-e;75h,vm -4,-2 -6,3 4,4 1,8 5,-5 0,-8;76e,xg 4,-e -b,a 7,4;75k,zq -4,-6 2,g 3,-1 -1,-9;75k,w2 -2,-3 -3,3 -e,x 8,8 7,o b,4 -1,7 -6,6 0,i 4,d -2,b 7,a 5,1c 7,d d,5 2,-e -6,-6 5,-9 -3,-a -3,-6 -6,-3 -6,-c 8,-9 2,-v -6,-9 -7,-1 1,-q -c,-j 5,-c -8,-x;7lq,ug -6,2 5,b 1,-d;7kt,uf 8,-h -4,-4 -3,a -6,6 -8,-1 9,9 4,-3;7kq,rl -6,-5 2,9 8,8 7,0 -1,-4 -a,-8;7ku,vw 0,-2 -3,1 1,a 8,j 2,2 1,-6 -3,-d -6,-b;7lo,x2 -5,0 -1,g 1,2 5,-7 9,-5 -9,-6;7kf,wh 1,-5 -6,6 -1,g 7,-d -1,-4;7lr,wm -2,-k -a,3 -3,b -2,b e,2 3,-7;7km,xr -7,1 -3,7 3,6 5,-1 2,-d;7kf,yf -7,-b -6,7 5,4 8,0;7ld,z0 6,-3 -1,-a -8,-c -6,-1 1,h -3,a 1,7 9,-3 1,-5;7l4,10e -1,-h -5,8 -1,i 7,-9;7j1,195 -3,-1 -6,7 -1,f 7,4 4,-1 2,-6 -3,-i;7n8,l3 2,-c -6,8 1,9 3,-5;7bd,17y -3,-3 -5,3 a,b 1,-4 -3,-7;7ag,18b -7,-a -2,e b,9 5,7 5,6 2,-7 -5,-c -9,-7;789,1fw -c,8 -8,b d,2 c,-2 1,-6 -6,-d;77p,1j9 2,-e -7,6 -2,7 -1,7 8,-6;76d,1jc 1,-9 -4,4 -7,d 1,9 9,-h;78b,1ic n,-d -4,-a -8,-3 -6,3 -3,9 -9,7 7,7;737,1on -3,-8 -2,6 3,c 3,-5 -1,-5;73f,1nr -6,-1 -3,3 0,i 5,1 4,-4 0,-h;717,1pl -b,-6 4,15 8,-f 2,-9 -3,-b;72c,1q6 -5,-3 -4,3 -6,9 5,f a,-o;6zs,1rs 2,-4 -a,5 -2,4 4,3 6,-8;706,1pd -i,-4 -9,2 h,q -3,l -9,8 -6,m a,2 7,-5 7,-h d,-f -4,-x -5,-7;665,qr -6,-1 -5,7 0,4 3,1 2,-6 6,-5;65w,p5 2,-7 -d,9 -2,3 d,-5;-c06,1gt -1b,22 m,1h 2v,-24 -26,-1f;-cuu,45q v,-k -43,-14 38,1o;4aa,-d1 0,-a -c,e -4,4 8,5 8,-d;-5i9,379 -2,-2 -1,5 2,5 3,-3 -2,-5;-5px,328 -c,-f 0,3 f,j -3,-7;-5q3,34k -4,0 4,9 c,4 -1,-6 -b,-7;-4zt,2hp -c,-3 -1,1 9,4 8,8 2,-1 -6,-9;-5fv,36y -s,-5 -4,3 7,1 9,8 5,1 9,-5 2,-3;-5hw,379 -b,-2 4,9 8,9 -1,-g;-5ee,36n -7,-2 -i,4 h,4 2,7 6,-d;-5ui,2pr -k,-7 k,7;-5u3,2rm -2,-2 -7,b 7,-4 2,-5;-5t9,2x9 -5,-2 g,k c,n -3,-c -k,-t;-5tu,2pw -f,-2 f,6 6,t -3,h 1,3 2,-5 3,-g -6,-s -3,-4;-5wi,2o8 6,c i,g 5,2 -t,-u;-7gs,267 -4,0 4,5 o,d 7,1 5,4 -1,-4 -z,-j;-7if,23u -4,-6 1,9 8,j h,q 7,4 -j,-s -a,-o;-7c0,28z -5,-1 q,k 6,0 -r,-j;-7hx,20o -1,-5 -9,m -d,1d -1,s 2,a 4,-14 i,-1s;-6jv,2ac -a,-3 -b,2 c,0 q,a -h,-9;-6a6,2e1 -4,-o -3,h 7,7;-6vv,2bk 1,-4 -c,2 5,3 a,8 -4,-9;-72z,29y -4,-1 -h,8 -1,4 e,3 b,-7 -3,-7;-6ur,2at -2,-3 2,f -4,d 6,-d -2,-c;-5zq,1vd 1,-2 -b,-7 8,-4 7,a 5,-8 4,-r -6,-d -j,1 -1,b -3,2 -4,g -f,i 5,3 7,-1 i,5 4,-4;-5zr,1oz -4,-3 -j,c -2,5 t,-4 -4,-a;-60r,1px -2,-2 -d,5 -9,a c,1 c,-e;-62f,1qn s,-1 7,-8 -b,-1 -o,4 -6,4 6,2;-5yj,1zy -2,-1 -8,b -7,3 f,d 5,x -4,7 -9,6 -i,n -17,5 8,4 x,-4 g,-f a,-6 1,-5 j,-b 3,-k -d,-9 -2,-s -4,-6;-5pq,1r4 2,-1 -6,-4 -h,4 -3,5 -1,8 p,-c;-5qr,1uv -8,-b -4,1 2,e 8,2 2,-6;-5mv,1mv -e,-l -n,-4 -q,0 -2,g 9,3 7,6 a,1 j,-5 9,5 8,b 5,-1 -2,-b;-5q5,1pp -7,-3 2,6 w,o 3,9 -7,6 3,9 a,1 -3,-5 5,-e -f,-i -b,-5 -c,-a;-5wx,1yt h,-c e,-4 l,-j 2,-5 -6,-x 0,-b -f,h b,0 1,c 5,9 -1,9 -l,j -d,3 -c,9 -g,0 7,e 6,-8;-5u6,1t5 -c,2 -i,c -8,1 3,7 z,-m;-5rw,1rm -1,-3 -c,k -p,a 8,3 1,7 -g,u -2,a 9,-c b,-m 5,-i c,-6 9,-9 1,-a;-5t7,1v8 1,-5 -k,-1 9,8 0,5 -8,6 -a,g -f,h 3,4 6,-2 d,-p l,-n;-60c,1ph -d,4 -3,3 5,a 2,-6 8,-3 5,-6 -4,-2;-6bw,21h -3,-2 -7,2 -6,a 8,-9 8,-1;-5zy,1wn 0,-p -u,-h -4,8 -6,4 0,8 -5,-2 -i,7 -7,9 a,1 2,-5 8,6 -6,a c,h 2,a -5,h 5,1 d,-6 6,-6 0,-8 d,-l a,-8;-6al,1wc -6,-1 5,4 2,6 3,-8 -4,-1;-66r,23s 2,-7 -9,h -i,1b p,-1l;-6dc,1nx -t,-d -b,0 -b,3 -b,c 0,3 d,-7 4,2 4,2 -b,k 9,f r,-5 9,-c 7,-k;-6c0,21r -1,-6 -8,l 5,-3 4,-c;-64f,1qy 0,-2 -h,7 -b,9 5,1 n,-f;-621,229 c,-3 17,4 2,-8 -v,-2 -1g,-e -o,j j,-b 9,2 8,6 3,e b,-7;-67a,1xu -k,-j c,k 5,3 6,5 0,7 9,5 -c,-l;-72o,1fw -c,-3 -2,3 r,9 1,-1 -e,-8;-6a1,1hr 3,-2 6,3 f,-1 2,-5 -c,0 -8,-3 -a,1 -1,9 3,1 2,-3;-6pi,1ke -5,-3 -3,b 4,b 5,6 a,1 7,2 0,-3 -i,-p;-5mw,1qb l,-4 8,-6 -3,-4 -b,7 -r,2 3,8 9,-3;-5j2,1og -h,3 -2,5 i,-1 3,-4 -2,-3;-5mk,1nr -d,-5 -1,5 6,5 8,-5;-5jo,1oo -2,-1 -c,9 1,3 8,0 5,-b;-5kx,1op b,-5 7,0 -4,-3 -e,-1 0,9;-6oj,5h9 4x,2 c,1o -3d,10 4j,5 -3t,1w 3v,8 -3c,v 7s,1q 2y,-3 2s,-1m w,-11 -2n,-18 1q,e -v,-1i 31,1i 3h,-1l -c,1b 3a,-h -2i,13 39,h 5r,-v -22,-1z 4l,w -2m,-x 1f,-3 -u,-1a 35,1j -x,-11 2u,-c s,14 3i,-g 16,-s -3x,-15 5g,m -3e,-1q 1p,7 -f,-11 2f,1p 3v,2 29,-s -4q,-18 3k,g -n,-m r,-4 1w,12 2h,-1g -5s,-t 74,-m -6j,-j 3d,-3 -5,-t -40,8 76,-14 -i,-13 1z,l -n,-19 1e,o 1i,-13 1c,z -a,-o 39,-m -2d,-m 4m,-c -1u,-15 4e,n 2a,-14 -3h,-o 1k,-12 -1o,0 -7,-13 -28,l -f,-2k -4z,2b 2n,1k -3t,-w g,k -3p,17 -o,-w -1t,g 1h,-1i -3w,r 1k,-x 2z,-17 16,-1q 3z,-j -q,-c 19,-7 -1f,-d 2j,-s i,-1l -1,-k -g,-2 -10,k 3,-b -7,-7 2,-3 12,-v -k,-4 -q,7 -3,-2 b,-n 0,-5 -6,-2 -1a,o -h,6 -9,-2 -13,k -3,0 5,-a -3,-2 -j,4 -o,n 3,-i -7,-1 -7,9 -k,a -5,6 -g,-1 -w,h -o,1 2,-7 -4,0 -8,3 -2u,u v,-t 15,-t m,-6 o,-2 2,-2 -8,-6 11,-a 13,-l x,-a 11,-u u,-9 -5,-7 -a,-4 7,-d 0,-6 -6,-2 -l,-2 -1b,e -12,6 -q,8 -32,b -1i,e -t,h -h,h -6,3 -k,2 -17,-3 -2g,o g,c -u,-8 -p,9 -1d,t 12,2 -54,2o i,i -28,-f -1p,14 -2,-x -60,-q -3q,17 2f,26 58,-1p -z,1a 69,i -2f,1x 64,31 -4g,3z -1o,-b -17,1d -4u,-11 2c,1o -98,3m -x,-k 1m,-13 -7m,a 1s,-12 -m1,27 -1p,1i 6g,-5 -7i,1c -2,2k 1r,1y 47,1p 79,9 -4c,-2x 19,-2e 3c,-1j -4d,-y;-5d1,6em 8j,-9 -5p,-s df,g 13,-10 5i,-h -km,-2r aq,f -d4,-2y -38,g 19,-v -50,-b 45,-3 -2a,-x -fb,-p 6l,-1a -b9,3 bj,-10 -5j,-l 3f,-i -7u,-12 -1c,-1m -8t,g 12,-g -1k,-g 9v,-n v,-n -u,-i -70,-14 -4t,1j u,-p -5j,k -6,-v -2e,-6 -92,b -9,10 -5,-z -2v,7 7,y 2m,o 4v,c -3d,1n 94,-16 5z,1r -3q,-1b -3s,o 2z,16 -1x,6 d,t -29,-16 -5g,7 22,1n e2,l -7e,2 2b,5 -7w,27 -8,16 7q,-3 90,-1q -6z,1z h1,1j -56,8 54,1c -bh,-25 -bi,-e -3l,l 8r,16 -ca,-1d -42,s br,z -d0,-q -x,e 22,8 -1b,8 5s,k -b9,f ic,u -4d,o 4s,n f3,-1o -8a,1i 40,13 6a,-a -3x,n bj,-11 -34,1b cf,-t -26,j 1r,h 98,-6;-79z,5jd 3k,-17 5,-1d 3x,-1v -23,6 y,-k -2j,-11 6v,-l -2a,-h 24,-15 n,-1p 2p,2r 3g,-19 n,-1a -1i,-6 4,-y 2n,-25 28,u 2f,3b 2a,a -1s,30 81,-g 13,-18 2j,-b -1s,-q 1w,-m -3j,-l 3i,-2n -a,-v -3h,-1o -2g,-m -3p,1u -q,-e 3n,-1t -83,s 23,-14 -45,-26 -b0,1q c9,-2d -33,-2l -5d,-4 -k,-1e -9m,1f 4a,-1a -v,-d 3t,-8 z,-d 4,-5 2,-j -4,-9 -5,-5 -y,-5 -n,-a -a,-2 -1m,6 -x,-4 -3,-2 1,-3 7,-6 z,-7 2,-5 -7,-5 -q,5 -s,-4 -4,-8 -i,-9 0,-3 e,-7 a,-b -x,e -z,5 m,-7 9,-7 -h,-7 5,-6 -5,-3 -s,-3 -2,-2 9,-5 -5,-3 -p,1 9,-9 i,-8 -14,-h -k,-c -3,-4 5,-a -5,-3 -f,-1 4,-9 -2,-7 -18,-1i -6,-6 -b,0 -8,-4 b,-8 -e,-1b 0,-1w -3,-c -5,-6 -9,-2 i,-5 b,-f 9,0 g,-c d,-3 -4,-16 6,8 6,p 9,b y,3 1e,-1 a,-3 8,-o h,-r n,-18 l,-v 6,-f -5,-b -d,-h -j,-c y,c g,1 -6,-8 y,9 2j,i l,2 v,-4 28,-o 2o,-h 12,-k 11,-e k,-d w,-s 8,-4 1k,-b 3g,-v r,-h j,-8 1,-5 -g,-m g,e f,7 1i,-3 1p,5 1y,-a m,2 c,-7 t,-1 j,-8 8,-7 9,-j -k,-19 0,-c 2,-6 g,-e a,-m -5,-l 4,-o -1,-b -a,-a -3,-d 3,-7 o,-f 16,-12 3,-6 -4,-5 -m,-a s,2 8,-4 7,-6 17,-h r,-h b,-d 9,-e 6,-e -n,-d -i,-e 6,1 v,i b,2 r,-5 q,-b 1d,-15 -a,g -q,k -3,7 a,m e,g g,6 4,-1 4,-7 m,-9 e,-q 4,i d,c -p,n 0,5 9,6 6,c d,7 l,m 4,1 -8,5 -3,i -j,h -2,a 5,a -i,i -9,11 -b,p -1,6 7,a a,2 -9,4 -5,5 8,7 -1,2 -n,8 6,2 4,5 -g,5 -6,4 -c,d -c,l -b,7 3f,y 1y,s 1q,11 14,y b,b a,p 3,1h -5,t -8,k -o,12 -r,q -13,m -1a,g -y,i -b,2 -5,8 3,f 5,7 10,u n,a 8,8 -a,a b,8 0,a 2,2 e,0 j,-b 5,1 -e,a 2,4 e,8 -4,d 8,9 -q,4 -4,3 e,6 -n,s 8,8 a,3 -1,2 -l,2 -7,6 d,f 7,2 -s,-2 -d,3 -i,0 z,q a,d -1,n n,c -12,h -d,a -c,s 1,h 6,8 h,7 u,a n,4 1d,-5 2y,-k f,-7 -e,-6 2,-1 19,d w,-5 13,-f 2,2 -8,5 5,3 2l,q 15,-f 16,-j j,0 6,-a -e,-j q,8 s,-9 j,-f -4,-4 -h,-4 4,-1 j,2 f,8 n,-7 3,-3 -1,-2 -d,-4 -a,-9 k,-3 -8,-4 -1,-3 w,-i p,-1 19,-9 i,-2 q,3 c,-5 2,-a 5,-4 a,-2 s,6 9,d c,-1 9,-c 1,-7 -o,-g -b,-k 1,-g b,-b 1,-7 -5,-7 -d,-5 -g,-1 -1y,1 4,-5 29,-4 8,-2 a,-a 5,-e -b,-j -2,-a 3,-5 s,0 5,-4 -a,-c -1,-3 5,-6 -c,-m -c,-5 -d,e -9,-a -t,-7 0,-3 11,-7 1g,j 1l,2 n,-8 9,-8 5,-e 8,-4 2,-8 0,-8 -d,-o -b,-8 -1c,-b -9,-7 q,8 s,3 9,4 c,d b,m 7,7 9,1 d,-f 0,-3 -h,-g 5,1 f,c b,d 6,-g 1,-p b,m 1j,m u,6 b,6 d,i c,6 c,-2 f,-b 5,-5 4,-i 8,e -a,g -2,9 j,3 1,1 -8,6 8,6 e,-1 -2,5 i,-1 1,3 d,0 2,2 -q,7 -6,8 9,0 a,e a,-4 -8,e 1,2 d,1 r,-a 4,1 -d,7 -o,8 -8,b 6,d e,4 o,-7 2,2 -d,6 -1,8 o,y b,8 b,1 l,-7 6,-4 2,-6 -b,-8 -o,-8 4,-1 h,4 s,2 a,-9 1,-c -6,-b h,8 8,-7 5,-b i,-d -m,-a 2,-3 h,-3 2,-3 -2,-4 e,6 a,-1 c,-e -9,-7 -e,-4 -w,-3 3,-2 f,0 13,5 f,-1 3,-1 -9,-3 a,-a -7,-6 n,1 c,-c 6,-9 -n,-c -t,-a -f,-c 7,0 q,e 6,-1 3,-2 -1,-3 t,7 n,2 1,-3 -7,-f -e,-c -p,-7 -k,-c 4,-1 14,d x,2 j,-i i,-1 g,-5 6,-5 -9,-9 6,-a -4,-6 -11,-d -f,1 9,-4 v,0 h,-3 7,-5 -d,-c c,-5 n,-2 u,-h -6,-g 2,-h -g,-2 -1h,4 -v,7 -1,2 8,4 -k,-3 b,-7 r,-6 d,-8 e,-1 b,-5 -g,-2 -b,-6 7,-3 16,-3 9,-3 -s,-7 0,-6 z,-1 6,-h -f,-3 0,-2 q,-4 a,-9 9,-1 h,a 9,-2 0,-5 f,-8 3,-8 8,7 e,-1 -7,-e m,-h -h,-b -9,-h -h,-e 15,i s,2 h,5 7,-4 0,-7 p,-2 -u,-o -a,-d 9,8 w,h h,e q,-5 b,-k b,-b 12,-7 i,4 2,6 o,1 3,-b a,-5 k,-7 f,-1 8,-5 -g,-f -e,-5 -19,-4 -7,-6 -l,-6 -k,-i -t,-2 -c,-7 -1a,-d -w,0 -o,-a -8,-d -q,5 3,-4 r,-c -j,-a -2,-3 6,-2 -a,-5 2,-2 i,4 w,j l,4 u,a 14,o r,a 1k,b f,0 -c,4 -q,-2 -3,6 g,6 25,-7 m,-o 7,-d -b,-7 -s,-b a,-3 9,-b w,k h,7 12,2 b,-e o,-3 f,-c a,-d 0,-5 6,-8 -1,-8 -8,-d 6,-c -4,-e 7,-a -1d,-7 -3,-3 r,0 v,-7 3,-4 -1,-4 -6,-3 -n,3 1,-2 v,-d 2,-5 -2,-5 -x,-l -2o,-1b -b,-2 -l,4 -g,-1 -v,-4 -p,-b -1d,-3 -8,-3 -5,-9 -1g,-13 -m,-a -n,-j -l,-7 -6,-a -k,-7 -1h,-3 -k,3 -f,-4 -x,-1 -17,-a -k,d -27,7 -17,-1 -a,-5 -z,2 -r,6 -v,-5 -y,4 -10,-3 -14,4 -1d,-6 -j,3 -i,-9 -s,2 -8,-1 -p,-e -k,-8 -u,-13 -2,-f -b,-a -1x,-9 -m,-6 6,-5 -w,-9 -9,-5 -4,-7 -q,-b -u,-q -e,-i -i,-e -c,-5 -i,1 -1h,g -1s,9 i,-9 y,-2 1s,-i 9,-7 -e,-r -8,-9 -v,-o -f,-8 -q,-s -15,-m -f,-c -1d,-d -c,2 -f,-8 -h,-5 -6,-7 -16,-k -u,-8 -4,-9 -c,-5 -e,-h -j,-g -o,-3 -j,-f -e,-6 -r,3 v,-a 2,-8 -c,-3 -q,-b -z,-l e,4 u,f m,5 t,g k,2 4,4 6,h l,n 9,f h,9 q,8 n,h q,9 5,7 8,4 l,8 n,2 15,b b,6 g,3 1b,i d,9 h,h f,9 5,9 18,z b,f g,8 1d,w r,9 v,h 1w,n 2o,r 16,8 1u,6 1x,-8 q,-8 v,-j 4,-5 1,-6 -u,3 r,-f -2,-e -9,-d -s,-6 -j,-g -18,-i -m,1 -19,g -f,-9 -11,2 -p,-a 7,-1 k,6 7,-1 f,-7 10,-8 9,-5 9,-g 6,-3 d,2 p,c n,4 -5,-6 i,1 h,-7 -f,-g -6,-k -15,-r d,-5 f,4 l,-3 -8,-h 9,-j 9,-3 4,-g 5,-9 -1,-6 9,-5 2,-7 x,-2 t,-5 9,-6 -n,-9 j,-6 h,-a j,1 f,-6 7,-6 i,3 15,-4 -5,-9 h,1 a,-4 1h,p 3,-2 4,-e b,-5 b,-2 h,5 e,-c 7,-9 0,-4 -i,-7 z,-2 8,-6 -7,-6 -7,3 -c,-2 -3e,-14 -1g,-d -d,0 -e,-7 -g,0 -e,4 5,-e -6,-6 -l,3 -i,e -a,-g -7,a -c,-4 -5,-b 6,-b -5,-4 -5,1 -9,-b -b,-5 -s,-r -n,-e -e,0 -a,-6 -2,-c -8,1 -5,-4 -9,3 -9,-2 -8,3 -f,n -9,3 -6,-8 -9,7 -6,x 9,n n,k -7,1 -l,-e 6,6 h,c u,6 c,8 -n,-6 7,6 24,10 19,e 4,5 -4,3 c,-3 -3,-7 0,-a d,-3 9,-9 -4,d 9,7 y,9 t,1 9,4 -o,3 -u,-1 -i,3 -p,-2 -q,2 -f,-9 -c,4 -4,1 8,b r,f o,l -g,-3 -f,e 4,-e -j,-h -c,-1 -1s,-t -z,-c -6,0 -g,a 8,a -f,-9 7,-7 -x,-g -7,4 -k,-6 -g,-1 -5,8 -g,-1 -4,3 4,-i -3,-5 0,-6 a,-1 2,-4 -k,-g -i,3 -j,-5 -4,-7 -o,0 -7,-d -5,1 -2,-4 -8,-3 -6,a -3,1 -9,2 -d,-7 -8,6 -7,-d -1,-c -8,5 -k,3 a,a -8,1 3,c -9,-8 -b,-6 0,-8 -a,-i -1,-7 -g,-b -c,1 -h,-a -4,8 -3,-9 -3,-1 -3,b -5,-4 -3,-a -7,6 -1,-e -6,5 -b,-3 2,7 -a,-3 -c,-6 -9,-a 7,-4 -w,-s -c,-l -9,-7 -a,-o 9,-g c,0 1,-5 -m,-7 -l,-m u,-a c,-j -4,-5 b,-5 3,-e 9,-4 d,-3 u,a 0,4 -b,g -6,3 -3,-3 -3,4 -1,2 4,1 9,-2 d,-c 4,-f -1,-d -19,-5 -q,-a -1,i -3,1 -r,-h -b,-1 -9,-5 -3,f 5,b -c,-7 -6,8 -6,3 2,-9 -6,-7 -1,-i -8,-7 -p,-5 -g,1 -y,-5 -a,2 -b,-3 -18,0 -a,-6 -1k,-k -15,-r c,v -1,b -9,8 5,-b -1,-n -a,-f -g,-b -7,-c 2,-7 j,-3 5,2 3,-5 1,-7 -c,-1i 1,k -3,-1 -8,-p -8,-c -7,-7 -8,1 2,-6 -4,-a -5,-5 -a,-2 -m,-w -c,-6 -3,1 5,k -f,6 -8,0 -m,d -h,f 0,b a,j 7,4 k,4 8,b -a,-9 -f,-3 -f,-8 -c,-e 2,-g g,-k 2,-j 8,-c d,-f 9,-4 1,-6 -5,-9 -6,-4 c,-1 3,-f -3,-6 0,4 -5,0 -4,-f -6,-2 -d,-i -p,-17 1,-7 -b,-4 -b,-9 -c,-s -7,b 3,e 8,m h,k 6,d -j,2 5,c -d,8 6,9 1,a -b,-7 -1,4 -7,-5 -g,8 -5,8 -3,5 3,b q,0 -2,2 -4,0 -f,e -7,1 -6,-6 4,b d,3 -2,6 -5,3 -9,-3 2,a c,-2 5,9 1,4 -9,-6 -2,d 9,d 8,5 j,1 -c,3 d,a -a,0 1,7 -a,-2 -4,-d -b,-5 -4,6 -3,-c -5,8 -3,-8 -5,-2 -1,-7 -f,4 8,-b 6,-3 1,-6 -5,-4 -9,4 6,-d -4,-k 4,-l b,-g -5,-1 -d,8 -b,h 1,-7 3,-9 n,-i 8,-d -1,-5 -c,8 -v,9 -a,d -2,-a -a,a -1,5 -7,0 -8,-4 -8,1 1,d h,h 3,7 -1,b -2,-b -l,-i -5,-k 8,-6 c,3 6,-1 e,-g 10,-b 8,-8 l,-c -4,-h -4,-4 -f,0 -y,s -b,e -h,6 j,-d 11,-10 p,-a -7,-4 a,-4 1,-d -e,3 1,-9 -6,-3 -9,4 -m,k 2,-6 d,-d s,-h 5,-a -c,-6 -k,f -3,8 -7,0 -v,a -o,1 5,-3 k,-3 8,-4 p,-6 4,-c c,-9 2,-6 9,-1 g,6 o,-4 o,-1w n,-15 -s,19 -8,u -6,9 -4,-j c,-k 5,-g -6,7 -r,a 0,-d -c,4 4,-7 -f,1 -a,-a -8,-1 -c,5 -5,g 0,-r 11,-1 f,4 e,-2 -1,-s 8,3 2,i d,6 4,-1 5,-b 2,-7 -4,-c -w,-r -7,-3 -w,5 -4,b -5,2 -3,0 -3,-8 -a,-2 -u,a 7,-7 11,-d 9,-6 -a,-c -2,-8 -f,-8 -8,2 -l,e a,-d 7,-5 g,-3 s,5 a,-5 -8,-a -8,-6 -j,-3 -2,-4 -14,0 -g,-b -7,2 -5,b 0,-e 3,-6 -11,-p -b,-d -7,-l 1,d -3,a -2,-i -4,-8 -14,1 -h,-5 -q,-f -u,-v -6,-h -4,7 1,9 -5,-8 5,-e -4,-4 -f,-a -h,-4 -3,-9 -i,-c -d,2 4,-8 -5,-6 -8,-5 -l,-4 -d,-8 -l,3 -7,-2 b,-3 6,-6 -1,-7 -a,-6 -3,0 -4,b -6,-6 -9,b 0,-9 b,-e -7,-8 -9,-3 -7,-h -j,-6 4,-9 -d,-9 3,-9 -7,-3 -2,-4 8,-1 -b,-g -9,-2 9,-9 -8,-9 -7,3 -8,-14 6,-g l,-2d z,-22 12,-1k -5,-6 -2,-g 2,-9 b,-s -4,3 -b,p 0,y -2,0 -6,-i -4,c 4,c -8,5 0,a -7,3 9,-12 1g,-39 b,-d 7,-r 1,-o -9,-22 -3,5 -e,-q -7,-t -b,-a -8,0 -i,-7 -c,2 -f,-5 -a,1 -6,9 3,8 4,1 d,-a 3,4 -4,5 -d,6 -c,l -b,f -3,a -k,6 -f,9 -9,h -6,s -9,6 d,k -9,-6 -5,-8 -7,0 -4,f 1,j 6,7 -h,-2 0,-a -b,3 -f,j -i,y -a,a 8,2 l,p 2,9 -4,4 -7,-2 -6,8 -6,2 -4,-2 8,-9 -1,-9 -5,-6 -6,1 -2,-2 -a,e i,1s 1,14 -c,g -1g,14 -15,1c -y,h -r,-4 -7,-8 2,-5 -2,-2 -h,-1 -p,-d -9,1 -e,-6 -t,-4 -6,1 -3,8 0,7 7,-a 2,2 1,4 -5,8 -w,o 5,0 2,3 -5,4 6,a -e,-5 -1,-7 -4,0 -13,g -r,7 l,3 b,-3 -4,6 -9,3 -j,1 -n,-a -1g,-6 8,6 d,3 3,7 -4,7 -7,-7 -5,4 -5,0 -1,-9 -a,-b -k,-5 -2,2 6,5 -1,3 -7,-2 -a,-b -12,-3 l,6 -7,c -7,4 1,b -9,d -c,-w -1k,-2 -l,7 -x,-9 -9,2 -c,-d -f,-5 -11,a -9,8 -i,3 -a,-a -8,-e d,-8 a,-3 i,3 b,7 8,-1 7,5 7,-3 1,-2 -g,-b 8,-8 b,-3 4,2 3,8 6,6 a,-1 5,-n -i,-5 -6,-5 3,-2 -c,-3 -4,-5 4,-8 h,-c x,-8 6,-9 a,-5 0,-6 -9,-4 -5,-8 -8,6 -e,-a 3,9 -9,c -8,6 -a,5 -h,3 -3,9 -6,4 -s,8 2,-6 9,-5 0,-9 -5,-g -b,-8 -9,g -8,4 -l,-3 -9,-c -7,-2 -1i,g 1,3 4,1 9,-1 -9,e -1,a -8,-5 -i,5 -g,j -f,0 -7,9 -d,-4 -b,-a 7,-8 -2,-3 -i,-3 -15,4 -1e,i -1h,-1 -d,-5 -5,9 7,4 4,a -7,3 -a,-h 5,-c -l,-2 -1b,-j -j,-a 1,4 m,d -7,2 -i,-2 5,b -1,9 -9,0 -6,-7 -d,2 3,-h a,-g -p,-k -1,-9 -c,-c -1m,-w -12,-f m,e -10,3 0,-3 -8,-4 -d,d -6,-1 b,-m b,-3 -e,-9 -c,-3 -9,8 -4,-k -3,-2 -5,-4 -4,6 -9,-6 -e,-2 2,-8 b,3 -4,-a -a,-b -8,-3 -d,2 -5,-3 e,-h -9,-p -6,-9 -8,-2 -p,f 8,-h l,-5 0,-c -8,-f 9,-s 3,-k n,-16 6,-1 1,-3 -2,-s -z,-22 -g,-1q -7,-1r -2,-19 1,-11 -b,-w a,-1f i,-u r,-p -a,-t -2,j 5,b -8,4 -d,f -g,r b,-17 4,-6 8,-6 2,-8 u,-1o 2,-8 20,-2d h,-1h h,-e 5,-9 8,-6 8,-f d,-9 -f,4 1,-3 a,-7 j,-6 5,0 -e,8 2,1 e,-6 12,-2 h,-d l,-5 15,-z 4i,z 6,9 r,6 1a,5 a,-8 0,-4 -6,-4 3,-3 1b,1 h,8 -1,a -9,9 3,9 -b,-7 -2,0 3,6 1c,q m,k 5,12 k,m 0,1p 3,f b,u h,b 10,g 2m,d d,4 h,9 b,3 m,0 c,5 2g,-h 6,3 2,3 -2,4 -b,-2 -9,2 q,7 9,-3 d,-d 9,-4 0,-j 5,-8 -9,-r -k,-p -g,-c -k,-s -5,-d 3,-o -2,-4 -5,1 -8,-5 -a,-e 0,-5 5,-4 l,3 -1,-8 -4,-6 -i,-9 0,-9 4,-1 7,7 4,0 1,-3 -9,-o -6,-p -8,-e -c,-13 -l,p 5,l -2,b -4,-1 -d,-b 0,-8 -7,-c -4,-59 -1m,-22 aw,a 51,-2s -1z,-a9 4z,-6l 2u,-c 5f,21 3k,-1b 2w,-36 -d,1s 3k,2g j,38 1p,1e 18,-y q,1j 2b,-2 4r,35 1a,-12 -2a,-1c 10,-2j -1f,-2c 1d,-25 1l,1u -16,3h 4m,1f -1c,16 t,t 11,-1y 3f,-w q,-1v 59,e 34,-1k 3w,17 -1l,e 6q,a -2v,-l h,-1b 5f,-1y -1a,-24 -11,0 w,-j 35,l 3s,-2g x,-15 -j,-2m p,1a 18,-6 23,-1p 5,-1t l,1a 2z,-t 7,q 43,-5 k,-1j v,16 2n,-z 2i,-30 h,t i,-1m 17,3 1e,-5g 24,-1b 6,-1e -3u,-3g -1y,-3l -1w,-i 1z,-4 2x,1t 1e,-2z 30,s -w,-2l 17,22 2e,18 n,22 2d,9 7a,-32 -b,-1f 12,-b -y,-2b 1d,21 4,-y 29,17 5a,-1i 47,6 7r,-5p 4j,-m v,-18 17,-4s -g,-34 -93,-cb -1p,5 -v,-dn -1d,-1j -d,-3o -3a,-4n -4,-24 -2w,-2n -34,m -44,-x -9w,-6k -1h,5 x,-n -z,-1v -5,-6f -90,-9u 42,4o -20,14 2,-1z -1x,-1r -1w,-4w -48,-49 -5m,-o -4k,17 -1p,24 o,3h -w,-53 3r,-2y -l,-1i 1u,-1d -1,-1l -41,-44 -85,-1j -3f,j t,-1l -y,-48 -3f,-r -41,z 8,-3l 16,-w 2m,e -6,-1h -3k,e 1t,-u -2l,-1o -13,-40 -3m,-p -1u,-27 2a,-2o 2l,-f 8,-15 -19,-q 15,-b -4m,-2t -18,-2v -2z,-2 1k,-g -2m,-2f u,-1g -14,-3 2u,-26 -28,f -40,-1e -v,-2z -1y,-2 -20,19 1q,-d 1r,1r -3v,-1p -19,h r,1h 3e,f -3c,7 -1r,-1g -u,m 1l,v -2c,-g -13,1l 47,h b,-18 j,1r -1s,w 1h,-10 -2k,-o -1v,10 p,15 -37,1n 19,w 27,-1m n,t -10,-i -1t,1s 1v,k -x,13 1a,-1 -b,1n -17,-12 3,28 x,c -1b,2 -a,1a 3b,-f -x,1d -1f,-v -17,r 1h,b -z,g w,p -f,13 -3w,9 26,1i -e,s 2j,b k,11 -6,-1u -11,-g 1u,15 -c,-24 c,31 28,3 -1c,z 21,1f -1n,16 1e,5b 10,-d -15,1c 1e,15 -3c,-u -18,1w 21,5a -17,58 18,h 2s,5r 25,6s -q,5n 3i,ey -e,5k 1e,4w -6,4o -l,3x -30,2v -ch,7m -19,25 f,1d -3w,5s -35,7f -3f,55 -3b,2b u,v -14,3n 4b,4u -b,1f -19,-1s -1s,18 3,3b 1q,1a j,3x 3b,16 v,37 26,10 21,3b -18,u f,6k -2x,45 s,x 12,-q -y,11 -3q,1f -2u,-28 19,-1z -2b,-s -m,1w -l,-r -1a,1f -37,-7 -15,1o -w,-j -d,1v -48,33 i,-1u -1j,u -b,3b -5d,51 x,5 -f,14 -2u,-h -7z,29 -8b,6d 11,-q -2i,14 -4h,-25 -j9,7g -5o,4l -j,14 15,k -p,n u,1w -1m,36 -6a,6s -2q,15 f,p -17,-a 3,2i -6o,5e -2y,47 -v,3c -1z,12 -39,y u,-4u 8i,-9l 2j,-6l 3g,-2e -1m,-1n -10,20 -4r,3f -v,3t -79,49 2k,-6 2,23 -4i,3p -50,9u -2w,20 -5y,1k 2,1e -57,6u 5,q 12,-w -o,1h 27,5 -44,-7 -1y,2k -1u,42 t,31 -1b,3r 1j,9h 25,-7 -2d,d n,1w -u,-1 -1l,3z 5d,-o -10,-26 1p,1k -5,-1r -19,-f 14,0 13,2f -u,23 -1u,13 w,p -2z,d 11,f -u,1d -q,-12 -1k,h -10,1a k,19 -k,-10 -2v,-1 -10,9 1i,b -1o,-2 -1,12 -3b,9 t,1a 21,9 -38,-3 15,1x 21,-u -1c,14 i,12 -31,-2x -q,11 v,23 -34,1q 3g,-p -22,r e,v -2v,-1p -25,1b 1z,1f -29,j 2f,2w -1d,-14 3,2b -1g,-36 -1f,15 u,g -s,25 -31,-1g 1l,1s -5c,2o -i,1b 1h,-7 -15,q x,5 -2b,j f,19 -26,-e -1y,2w r,-39 -29,f -p,1t -8,-s -25,p 2m,-1l -1j,-l -8s,3l q,16 m,-y u,n -18,h -2r,-u -2r,15 -7m,-a -23,w l,x -3d,-j -1v,p s,12 -4g,-m e,x -29,-13 u,-f -12,-j 1w,-1 -1b,-1d -2p,c -6i,-2k 1y,1m -29,1 1d,2m 6c,g -2p,t 16,w -9f,-3b 10,-u -48,-2d 22,-13 -dt,-6g -7,-10 -7i,-1x -y,n -52,-26 4k,2z 3x,-b -1,1f 7w,3c -f,1i 16,e -x,n 1z,1z -3u,-1f -v,n 16,d -21,-1 -e,-1l -3x,1t -4y,-15 1e,1b -y,4 f,18 -1n,1x 1b,14 -21,-15 b,-s -3q,-i -41,21 1k,z 2z,-u v,h -1d,9 w,5 -48,3 o,i -1y,-1 -1o,1j 3x,2d z,20 34,-h 6k,1p -6,1n -1e,i 1o,11 -52,-16 -9j,k -27,1m 25,d -5d,11 a3,2l 2a,-2 -13,-z x,-e 7e,b -3o,24 25,-1d 3s,-4 -4j,s e,w -51,8 -1n,1f -7f,23 1m,1h 6i,f 5j,3l 4w,q q,-v 1b,o -1x,c 14,f 4x,7 40,1j 2h,-t -13,-s 28,q 7z,-p -h,-k 1h,-k o8,-x m4,-40 -1t,17 46,1l 1h,-h -u,-q cw,2e -8r,-2d -21,-16 s,-9 3r,1w 2a,-m 2d,1f 3j,3 39,1f -v,v 6v,-3e 2o,28 18,-1a -m,-x 6b,1a jo,-2p 2v,-19 -39,-r -u,-n u,-8 e2,h 5s,-21 -1f,-h 3g,-1x -1d,1k 1n,-8 -28,2m 65,25 -6z,-18 -1a,f 15,v 5z,v 4n,-2e 61,-w 9g,-1 1f,8 -m,q 3a,-19 o,o -2q,6 -1a,18 2a,h 3w,-m -t,-r 23,l -14,-22 2n,-1e -2s,3 1r,-16 -p,w 26,w -13,1c j,s 5l,1o -14,12 -23,-k z,1f 2a,6 -7a,1a -1d,1e 1t,10 -1b,-1 -h,19 2p,l -v,n 1v,x 2h,-d;-689,42j -s,1 -2r,p -4,4 e,c 1l,5 j,-1 11,-t 6,-9 -2,-8;-5oi,58a -2n,5 -g,m z,4 2k,-a -g,-l;-60c,4wb 9,-4 9,0 g,-e 1,-6 -d,-6 -s,-6 -w,d -s,i 3,3 s,4 z,-2;-6bs,4uw 4,-3 0,-a -7,-a -9,-8 -19,-p -19,-j -10,3 -w,-8 -3,a -h,e 0,8 g,9 10,x 9,2 x,-5 p,7 p,0 n,4 n,-2;-64y,4td 7,-3 i,-d 2,-6 -5,-g -13,-16 -a,-2 -k,b -p,c -2,n 4,a v,o 13,2;-82g,5ya -2r,l -1g,11 1c,2 2v,-1o;-7d9,603 63,-5 -p,-r -6s,1 -k,m 1y,9;-7mf,666 -9,-q -3a,i 3j,8;-6xj,5yn -3o,c v,r 2t,-13;-77u,5sf -3,-10 -2p,-3 -55,10 47,1r 3q,-1o;-8h2,62h 17,-v -5x,-6 -4j,d 99,o;-94p,5ty -2y,4 2t,y 2g,c -2b,-1e;-84h,5mk -4m,1n 40,q 2o,-n -22,-1q;-7ps,5pf 7v,-d -1a,-w 10,-b -37,-19 5h,-13 -z,-n j,-1d -4r,2 c,-15 -2u,-5 -9p,3v 1f,u 2l,-10 36,j -15,t 20,1 -4q,s 2s,-4 -18,y 2o,g;-6jw,51a 16,k 6t,-2a 11,-17 -l,-j 4j,-m -1x,-w -a,-2 -d,2 -6o,1m -2x,-23 -x,-b -s,-6 -f,-2 -b,2 -7,d -k,17 -3y,-3 2m,1b 18,4p 1l,-3 w,-1i;-5u7,59s 1n,-f -c,-1z -4m,-m -19,19 i,q 42,11;-64y,5ol 6h,-f 34,-1q -9h,-c -3s,2j 3o,-2;-7je,5wf h,-10 -10,-z 1j,-y -1i,0 m,-r -x,-a -68,-4 -1c,14 48,t -9g,-j 1t,11 2p,-8 -39,1c z,h 5c,-1h -o,k 1l,3 -3l,11 8p,-5;-7zb,64c 2d,-18 2g,k 5t,-1e -o,-e 1x,-1m -5y,y -9y,k 47,y -49,7 f,m -2a,3 d,o 5l,2;-739,69d 8f,-2o 3b,k -p,-r 2m,-l -w,-v 6a,-u -76,-1o -16,w -l,-x r,-d -24,4 -8,-13 -3e,16 1j,-18 -34,-2 -9w,2a 7z,14 -ak,-8 -1k,o 3i,l -42,-7 -2j,1b 6z,6 -5x,c 2c,5 -1o,i m,h 5k,-g -4e,s 66,q -2h,o 6d,-l;-79x,5xn 2y,-e -u,-w 66,n 5m,-12 -5w,-8 6x,-25 89,-5 5m,16 a1,-j 29,-11 -2f,-n 2q,-b -2n,-2 9,-w -7s,5 -1a,r -1,-v -2i,-8 -js,f -2c,1o l,1n -2j,1e -62,-9 -4h,1c 2v,x 4c,-g;-7f9,625 3l,-e -15,-h o,-n -5a,-i -1v,s 20,6 -33,i -s,18 5w,-o;-8iu,60y 2c,-3 -3g,-o 1u,-u -5i,-j -2r,j -5,11 7o,k;-8wz,5yw -26,-m 1g,-k -18,-4 h,-p -3x,-12 -1h,i o,x -16,-2 -27,-1p -1n,i 4,-z -8b,-3 -11,i 1c,q 99,2j 9u,6;-8ct,5va 3u,-12 12,11 2k,-c -p,-22 -32,-p -57,d -bn,-1v -3l,v 8y,1j -7a,-j o,z -1i,1 -43,-x -5w,h 6u,15 -5m,-3 61,p -4m,3 57,o -28,r i1,-2l -26,16 18,i -2g,t 44,16 1i,-24;-76t,5q0 7t,-t -4w,-34 -5t,1 1w,-q -1f,-1b -37,0 -19,4k 6v,1d;-7io,5dg 5z,-2b -3n,-z -6f,1b -1t,c 48,15 -k,w 28,-e;-8u4,5ln 4x,14 44,-s -14,-15 42,10 -19,z 1t,-3 3h,-17 2n,-2k 1f,r -2m,3h 4w,5 2z,-15 2v,-3d -d,-1g 9n,-2n 6,-17 -3i,g -3b,-h 14,-o 3g,-p -32,-10 -65,a -4c,1g -7t,-24 -a6,-j -1k,1y -7u,o -1w,1q fg,q -5x,12 -an,-6 -1w,14 89,1a -7c,-a -t,8 1d,j -3h,a 26,1e -g,r 50,1h 6b,r p,-11 -1b,-11;-98m,5pv 67,c 5q,-27 -9r,-24 -3e,-1b -18,-1y -6v,-16 -2k,1n -53,u 5o,4z -2i,1m 8w,j 4w,-17;-4bz,3lw -9,1 6,4 4,-1 -1,-4;-64i,40b -e,0 -d,6 v,9 7,-1 -b,-e;-62z,4by -8,-1 0,4 f,p 9,2 1,-c -5,-b -c,-7;-63a,4cb -e,-k -9,-j -6,0 -4,4 d,m 0,4 -4,3 -r,-v -g,-2 -f,-7 r,v -8,0 -x,-p -9,2 -1,4 15,v b,g 1,c 1,2 2,-3 -4,-k -8,-c a,2 c,h 7,m f,-8 4,-7 c,-3 2,-8 3,-2 -3,-5;-65v,4dp -2,-1 -5,2 0,5 4,4 7,-3 -4,-7;-65g,4fs -5,-1 -4,-7 -3,4 2,6 5,6 4,0 1,-8;-666,4c5 -b,0 3,8 p,9 d,2 a,7 -5,-8 -6,-6 -t,-c;-671,4lm -4,1 3,4 9,5 4,-1 -1,-3 -b,-6;-662,442 0,-2 -7,0 -6,4 2,4 8,-1 3,-5;-66e,4m1 -b,-1 d,b e,-2 -g,-8;-64w,4de -6,-2 3,9 -3,5 3,2 7,-9 -4,-5;-7kz,5p7 -1y,c 3j,c -1l,-o;-5pk,4ty -p,0 -p,5 -d,4 6,2 1j,-7 2,-4;-625,4op -e,-1 6,5 l,4 g,1 -4,-4 -p,-5;-5x0,4w3 -o,2 -18,i 1w,-k;-502,4ts v,-1 9,-6 -6,-7 -7,-3 -t,2 -c,5 c,3 -1,5 3,2;-59j,4nc -e,1 3,b k,k 5,3 b,-2 g,-c -2,-6 -h,-9 -m,-6;-5fe,4tr -k,0 -n,5 -7,5 -1,6 -e,8 -f,3 -8,5 9,1 1a,-7 n,-8 h,-f -7,-3;-503,4qh -5,-1 -7,5 -18,f -4,9 u,4 y,-3 c,-7 -3,-c -d,-a;-64n,5dv -3r,-b 3r,b;-50n,4rw 7,-1 b,-9 -5,-5 -r,7 -6,6 0,4 6,4 a,-1 4,-5;-76g,4rs -4,0 -c,8 c,1 9,-4 -5,-5;-7vz,5v6 -4w,-9 -10,p 3h,d 2f,-t;-80y,5wq 2r,-f -3g,-a -w,s 1l,-3;-7uh,5zu -26,h 2b,2 1s,-f -1x,-4;-818,5sg -25,b 29,r 18,-q -1c,-c;-4a2,3z6 -c,-f -19,-6 -1,-7 4,-6 g,1 4,-4 0,-e -7,-c -n,-f -4,-b -v,-r -3,-b -m,-l -5,-9 0,-9 -a,-c 4,-5 -1,-a w,q d,6 c,g 7,3 6,-6 -4,-c n,8 g,-6 r,2 -8,-9 -1a,-j -a,-8 g,6 b,-1 -2,-9 -k,-d r,6 e,-7 u,5 3,-c 7,4 0,a 5,0 3,-a -6,-e -8,-a -1,-9 a,4 1,8 6,4 g,6 0,-4 4,1 q,c m,e 3,0 2,-k d,9 10,2 y,-c 5,-6 0,-c -j,-a -8,-c -w,-d v,2 -b,-7 -1,-3 r,-3 -1,-2 -8,-d -w,-e v,6 6,5 9,1 a,-3 e,8 j,2 i,8 2,-9 -2,-5 -9,-c -k,-4 -7,-7 -l,-8 5,-4 2,-6 -3,-2 -u,-7 n,0 -6,-a -g,-d a,-e g,1 w,y 10,f 4,-2 1,-4 -d,-b -f,-p -2,-8 0,-e 5,-6 p,h 9,f 7,-2 6,-k -2,-8 -o,-11 2,-5 0,-8 -7,-f -f,-g -a,0 -b,6 -l,-9 -6,1 -3,4 4,s -3,5 3,c -2,2 -15,-v -6,-2 -6,2 -5,4 3,9 u,1b -5,7 -9,p -k,a -u,-1a -7,-3 9,i -i,-e -l,-3 -n,-l -5,-c -i,-e -l,0 -q,-4 -g,6 0,4 3,5 8,5 z,9 d,a h,j w,c 9,9 -h,-4 -d,4 -t,0 -7,-g -e,-4 -s,7 -r,-3 q,9 1,n -g,-6 -a,3 -a,-c -4,-1 -1f,-9 -1y,6 -j,0 -r,4 -14,1 -1,5 -r,-a -1f,-6 -a,3 -a,e -4,f 9,b v,g 10,p r,b -13,2 -19,-2 0,4 x,j -7,-a 7,-4 d,-1 l,14 9,8 m,-2 e,-7 6,0 -b,9 5,a 7,5 -l,3 -3,4 1,9 a,b 9,4 h,-7 6,2 -b,b -3,a 1e,29 a,a f,1 -8,3 -4,5 p,g 5,8 -4,7 m,c 7,f 7,5 1t,o d,-1 3,-5 i,-4 3,4 -4,5 3,2 f,2 7,-4 -1,-2;-4aa,3ww -9,0 3,6 d,2 -7,-8;-47j,3tr -o,-9 -7,8 0,2 7,-1 6,-3 h,7 2,-1 -1,-3;-49s,405 -6,1 7,8 8,2 -2,-7 -7,-4;-469,3u6 b,-8 -t,-7 -2,7 3,6 6,-3 6,6 5,-1;-4cb,3m4 -8,-5 -4,3 6,a -5,h 9,-2 1,-4 -3,-8 5,-9 -1,-2;-46n,3ns -a,-3 a,g a,8 -a,-l;-4pf,4bo 1,-3 -l,4 3,7 7,2 d,-4 1,-2 -4,-4;-4ri,4fv 8,-3 2,-a -g,0 -i,8 -3,6 g,2 b,-3;-5c4,4k0 -6,-7 -d,-1 3,7 -1,9 e,3 3,-b;-4yx,4np -3,-7 -u,8 -7,3 -2,9 i,1 o,-e;5ld,-ki -6,-5 -2,a -6,7 8,-4 2,-a 2,3 -2,f 4,-4 0,-c;1t4,5gq -3j,-q 3j,q;1hh,5en y,-a -29,-13 -1j,a 2u,13;17s,5ag -20,-s -26,-2 37,10 1c,1u -d,-20;-3gn,6c0 -6o,1m 6j,-i 5,-14;-1cx,65r -3v,b 3v,-b;-1e0,5th 1p,-11 -3k,-4 -j,w 2e,9;-2b7,6g4 bj,-u -hb,-s j7,i 9j,-1c -ms,-1r fk,-z 87,11 b,-1b -59,-2a 9p,2e 62,-o 8x,15 7t,-z -et,-2h 2a,-e -1j,-i -a6,-o 38,-2b -5y,-1g -1o,-2n 68,1 -2p,-r 5m,-j a,-y -bv,-m 6z,-1c 1n,-1a -1,-1m -7j,-6 3g,-5 d,-17 2f,y 1y,-17 -3s,-15 -3m,a 1,x -12,-r j,-v 4w,-e -e,-10 -54,-m -8t,1m 21,-y -6w,-7 21,-j -2u,-b 9j,r 5t,-1d -p,-28 -4y,12 -1k,1i -5n,-w 55,i g,-w -1b,-n 8s,-1p -1g,-10 21,a n,-2n -2e,-7 -6,14 -p,-16 -1s,1 -3f,25 -6t,15 3j,-19 -7e,-j x,-t -2s,-q 6t,2 -24,-1b 55,10 90,-w -bn,-3r -ci,-1q -3r,12 h,-19 -6v,-4c -3g,1 o,-u -5x,-1j -o,c 20,1n -2f,9 14,-d -25,-p w,-u -5h,-f 1g,-r -40,-q 2j,-1j -3w,-i 2o,-h 7,-14 -2c,-1v -27,f 1i,-o -r,-n -2v,-2 27,-f 4,-1z -1c,-e o,-a -1x,-32 -2i,5 26,-o -g,-14 -5q,r 1s,19 -3n,-4 i,1p -5z,-1e -m,9 3,5 18,e -12,0 -o,1 1,d -5,3 -6,5 -b,3 -w,3 -d,o -o,7 7,4 3,6 -c,6 -7,e y,f l,4 -t,3 -8,-1 -f,-9 -r,-1 -4,2 -1,d c,8 -14,9 -11,f 6,b 1,a -5,4 n,i s,f -u,-7 -p,-f -5,-1 -b,c -v,f -12,z -10,1l 3l,k -41,-1 2v,1c 1v,-n -b,p -2c,1e o,-14 -3c,-1m -1q,33 41,19 -42,-w -1t,d -j,1a 60,2b -6f,-22 c,1f 2v,n -45,q 3d,1p 5q,-m -4u,v -3v,-t 1n,1u 4p,-9 p,u -61,-c 25,15 4m,-3 -u,6 g,13 27,4 -26,4 27,28 -5h,5 -6b,1s ap,-u -31,1p 23,-1 -5j,i 3f,1e -4m,-a t,n -1e,1j -s,-4 19,-1b -1c,-13 -4j,9 23,2b -22,-k t,h -v,a 2e,16 -2l,e 12,w -29,n q,k -13,11 -2s,-1 2p,15 -6f,2a w,g -r,i -d9,1u -dz,-q -38,v 3t,p -8h,16 d9,l 8,t -a7,-2 -1m,h 18,c -6v,p -9,v in,21 4z,2p -7e,-2 -10,e l,j 6w,1n 44,-b 4,w 4b,-8 o,1q 25,h al,-1k -7c,1t d3,y 2g,-j b,-1f 1g,m 2,19 9o,-14 -3w,1a 2i,9 er,-1x 14,1x -3f,s bn,0 -dc,v g5,r 65,-x l,g -29,l 2v,d ll,6;-5lu,1jo 4,-2 -2,-3 -q,4 -6,3 b,3 j,-5;-cph,-6hr 1p,k -ac,g -hw,2s 154,-23 gs,2n 13,e -4r,1f 24,o -8j,12 or,16 -6u,1j 6y,1d -mb,34 52,1c -9w,j -1t,t t,1q 9g,3 e5,-1v 4d,y -1y,i s,h 81,-12 -7,22 -av,12 3q,r 80,-v -2m,v 13,l a6,14 42,-q -z,k 49,y 8g,5 3l,1b 12e,-6 hk,q 1o,1n 33,-j -o,-s 16,-8 -26,-1h 6p,j -b,1g 1r,8 2n,-z -35,-1w mw,c 5s,-w 6w,n -5b,w z,z -35,3 -4b,2c av,4 -b6,x -1a,1a q,a xv,-1o 5y,1s 1m,-b -m,-18 7a,4 a2,-1v 2f,c d,1d 2c,-g -a,1b 4m,-1l 5d,5 -k,-12 mv,21 37,r 2c,23 -58,7e 4u,r -16,u 1z,3m -2f,2 6,17 2r,-i -1,1o 5k,21 -e,l 2b,m -p,p v,p 1y,-b 64,2z 9n,2c 1j,-14 -3y,-d -27,-1b q,-t -39,9 -5w,-2c w,-u -1h,-z 4n,-1 -15,-15 -4l,a 5,-1b -34,17 -x,-11 x,-m -2m,6 -d,-1e -1w,-7 -e,-23 29,0 -1q,-l 19,-7 -g,-l 67,i -2a,-r 4z,-3x -16,-o 2g,-d -1a,-15 2s,-y -2s,-16 2k,-g -3e,-k 4a,-5 -1,-10 -1k,-h 3p,-17 -5p,-c 3e,-1k -2x,-w 28,-9 -28,-h 2y,5 -n,-o -3f,4 13,-y -1g,-h -29,r -22,-x 1x,-e -2x,-e 2k,-g -j1,-3e -je,4 40,-25 80,-t -5e,-1d -it,x bj,-1n -18,-v -6q,-7 -9p,2c 1j,-16 -10,-l 7i,-2h cz,b j,-o -1h,-r -8m,-a 91,-a 3p,-24 c7,n np,-2t -9m,-9 44,-e -5a,-4 x,-11 dl,0 -5c,-p 48,-1a -l,-15 5b,-6 fe,3i lg,p l,-l -1b,-t 21,-4 5w,m 68,2p 7e,16 4c,-i lc,2g gk,m -hq,10 -1y,1c -9v,1 -5o,y 6,u 5u,2w ea,2y tk,2m -19,j 3n,2e 4x,-3 32,1b -4l,3 s,f -1e,x dq,2u 1d,1t -3q,11 48,-g 27,16 -n,j 4i,-21 2m,c -4,1z 52,d y,-f -1h,-1b e1,6 1h,-18 6t,1z k3,2a 74,-1n 3t,20 e1,-1d 2h,x 14,-1z 4m,8 1s,1m 3j,-1j 2w,14 22,-1c 4u,-d h0,2u 11,12 -z,23 2a,k 21,-3 -12,-14 26,1 25,-1n 6r,-5 32,-18 3o,3t h7,3a g,z 52,-20 2c,24 -23,j 5s,-f -m,23 9a,1m 99,-1p -2e,-g y,-n -1w,-y 10,-6 43,p 4i,-1b sn,-s 16,-1y -19,-s a,-1d -20,-e h,-1e -51,-14 5i,-g -7n,-7i 2a,-h 32,26 7y,2i 1d,2a 4b,2n 6f,0 a6,4t b5,1g 3a,1c l3,1p ka,-e 96,26 iv,-2w 41,2b 63,s 71,-2p -4g,-1v h4,1b -2y,-14 iq,2s 4n,-1w 40,-5 4g,2h 7y,d 2o,-14 2n,z na,-23 2h,-q -1s,-20 5k,o 33,-23 ap,1 z,-1a 4z,-4 2b,1i 4h,-1y bu,-1e 6p,-48 3,1z c9,-x 9t,-2p r,l 17,-19 -2b,-o 2,-1d -4i,m 3w,-z -28,-1b -76,q 3i,-19 -5i,-1c -2k,1b -3,-1r 1r,-1h -5l,i -2r,-2e -46,-9 5b,-1g -12,-u 12,-v -11,-1e 5h,-2k -18,-y 40,i 4r,-1l -ch,-t -2p,10 s,-1d -30,-2 -2h,-1i 11,-a -19,-h 1u,-f -5k,-y 5s,-a j,-s -1l,-6 1a,-c -p,-17 8p,-26 -6g,-11 9n,e aq,-20 -2m,-g 18,-d vz,-2j;5m6,v4 1,6 -1,-6;5mz,mz -3,-1 4,6 -1,-5;5ny,8z -4,2 2,4 4,-2 -2,-4;5o7,bl -4,0 3,6 3,1 -2,-7;-6ov,1n0 0,-4 -4,8 4,-4;47b,1vw -4,-2 -a,5 7,4 7,-7;-6b6,1w6 -3,2 4,2 3,0 0,-3 -4,-1",ao=[{lat:11,lon:77,size:28,gap:.24,count:117,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAA/AEAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAAAAAAD+AQAAAAAAAAAAAAAAAMA/AAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAgH8AAAAAAAAAAAAAAAAA8A8AAAAAAAAAAAAAAMAD/AAAAAAAAAAAAAAAAPyADwAAAAAAAAAAAAAAgB/wAQAAAAAAAAAAAAAA+AMeAAAAAAAAAAAAAACA/4sDAAAAAAAAAAAAAADwfzAAAAAAAAAAAAAAAAD+DwMAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAPx/AAAAAAAAAAAAAAAAgP9/AAAAAAAAAAAAAAAA8P8PAAAAAAAAAAAAAAAA//8BAAAAAAAAAAAAAADg/z8AAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAMD/fwAAAAAAAAAAAAAAAPz/HwAAAAAAAAAAAAAAwP//AwAAAAAAAAAAAAAA+P//AAAAAAAAAAAAAACA//8fAAAAAAAAAAAAAADw//8DAAAAAAAAAAAAAAD+//8AAAAAAAAAAAAAAOD//x8AAAAAAAAAAAAAAPz//wMAAAAAAAAAAAAAgP//PwAAAAAAAAAAAAAA+P//BwAAAAAAAAAAAAAA////AAAAAAAAAAAAAADg//8fAAAAAAAAAAAAAAD+//8DAAAAAAAAAAAAAOD//38AAAAAAAAAAAAAAPz//w8AAAAAAAAAAAAAgP///wEAAAAAAAAAAAAA+P//fwAAAAAAAAAAAACA////fwAAAAAAAAAAAADw////DwAAAAAAAAAAAAD+////HwAAAAAAAAAAAOD/////BwAAAAAAAAAAAPz/////AAAAAAAAAAAAgP////8/AAAAAAAAAAAA8P////8PAAAAAAAAAAAA/v////8HAAAAAAAAAADg//////8BAAAAAAAAAAD8/////38AAAAAAAAAAID//////z8AAAAAAAAAAPD//////w8AAAAAAAAAAP7//////wEAAAAAAAAA4P//////fwAAAAAAAAAA+P//////HwAAAAAAAACA////////DwAAAAAAAADw////////BgAAAAAAAAD+////////AQAAAAAAAMD/////////AAAAAAAAAPD///////8/AAAAAACAAf7///////8HAAAAAAD44f////////8AAAAAAIB//P///////x8AAAAAAPif/////////wcAAAAAgP/7/////////7cAAAAA/H/+//////////cCAACA/8///////////98BAADA/////////////18AAADA/////////////wcAAMD7////////////fwEAAP7/////////////LwAA4P//////////////BAAA/v//////////////AADw//////////////8fAAD///////////////8DAPD//////////////38AAP7//////////////w8A8P///////////////wE="},{lat:41,lon:-75,size:30,gap:.25,count:120,bits:"AAAAAPwACAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAgP8AAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAAAAwH8AAAAAAAAAAAAAAAAAoH8AAAAAAAAAAAAAAAAA4D8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAADAAA8B8AAAAAAAAAAAAAAwAA+A8AAAAAAAAAAAAAAwAY/A8AAAAAAAAAAAAABQB8/gcAAAAAAAAAAAAAhgD+/wcAAAAAAAAAAAAA/+7//wcAAAAAAAAAAAAA/////wMAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////x8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA//////8BAAAAAAAAAAAA//////8DAAAAAAAAAAAA//////8HAAAAAAAAAAAA//////8PAAAAAAAAAAAA//////8fAAAAAAAAAAAA////////AQAAAAAAAAAA////////AQAAAAAAAAAA////////BwAAAAAAAAAA////////PwAAAAAAAAAA////////HwAAAAAAAAAA////////PwAAAAAAAAAA////////7wEAAAAAAAAA/////////wYAAAAAAAAA////////PwAAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA////////PwAAAAAAAAAA////////PwAAAAAAAAAA////////fwIAAAAAAAAA////////fwIAAAAAAAAA////////fwYAAAAAAAAA////////Xw4AAAAAAAAA////////9w8AAAAAAAAA////////Pw8AAAAAAAAA////////vwcAAAAAAAAA////////fzcAAAAAAAAA/////////34AAAAAAAAA//////////8AAAAAAAAA//////////8AAAAAAAAA//////////8BAAAAAAAA/////////38AAAAAAAAA//////////8eAAAAAAAA///////////DAAAAAAAA//////////8fAAAAAAAA////////////DwAAAAAA////////////fwEAAAAA////////////PwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////PwAAAAAA////////////fwAAAAAA/////////////wAADgAA/////////////w8APwAA/////////////w8AfwAA/////////////38BfgIA//////////////8P/B8A//////////////8P8P8A/////////3//////Af4P/////////3/+////7/8X////////////////vx/J/////////////////2HY///////////f////P3y4////////////////PwVw////////////////nwBg////////////3///HwFA////////////v///DwAB////////////f/7/HwAC//////////////3/GwAA//////////////n/QAAA//////////////L/PwAA/////////////4f/fwAA/////////////w/+fwAA/////////////z/wfwAA//////////////8ABPAB//////////////8HAHwA//////////////8PAA8A//////////////8fAAAA////////////////AAj////////////////////////////////////////////////////////////////////8/////////////////3/M/////////////////z/g/////////////////w/k/////////////////wGA/////////////////wPA/////////////////yHg////////////////fx7g/////////////////wDg/////////////////wDw/////////////////wDw/////////////////wDw////////////////fwD4////////////////fwD8/////////////////wD4////////////////fwDA////////////////BwAA/v////////9///8DAAAA+P///////////38AAAAA8P////////9/"}]});function Dr(i){return new Ta({color:0,emissive:16777215,emissiveIntensity:i})}var kc,_p=Fe(()=>{rn();kc=class extends Pi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new cn;t.deleteAttribute("uv");let e=new nn({side:Xe}),n=new nn,s=new La(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Se(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ss(t,n,6),o=new en;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Se(t,Dr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Se(t,Dr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Se(t,Dr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Se(t,Dr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Se(t,Dr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Se(t,Dr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;oo.copy(t),oo[n]=0,oo.normalize();let c=.5*a/(a+o),h=1-oo.angleTo(i)/l;return Math.sign(oo[e])===1?h*c:o/(a+o)+c+c*(1-h)}var oo,Gi,xp=Fe(()=>{rn();oo=new I;Gi=class i extends cn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new I,g=.5/a;for(let m=0,y=0;m<u.length;m+=3,y+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[y+0]=Yn(_,c,"z","y",r,n),f[y+1]=1-Yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[y+0]=1-Yn(_,c,"z","y",r,n),f[y+1]=1-Yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[y+0]=1-Yn(_,c,"x","z",r,t),f[y+1]=Yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[y+0]=1-Yn(_,c,"x","z",r,t),f[y+1]=1-Yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[y+0]=1-Yn(_,c,"x","y",r,t),f[y+1]=1-Yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[y+0]=Yn(_,c,"x","y",r,t),f[y+1]=1-Yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function vp(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=yp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=yp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function yp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Tn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new tn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Fx,W2,bp=Fe(()=>{rn();Fx=new Float64Array(1),W2=new Int32Array(Fx.buffer)});function oi(i,t,e,n=1){wu.subVectors(e,t);let s=wu.length();i.position.addVectors(t,e).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Lu,wu.divideScalar(s||1)),i.scale.set(n,s,n)}function Hc(i,t,e,n,s){let r=t.clone().sub(i),a=ai(r.length(),.05,(e+n)*.998);r.normalize(),t.copy(i).addScaledVector(r,a);let o=(e*e-n*n+a*a)/(2*a),l=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,o).addScaledVector(l,Math.sqrt(Math.max(0,e*e-o*o)))}function Ox(i,t){let e=i[i.length-1][0];t%=e;let n=0;for(;n<i.length-2&&i[n+1][0]<=t;)n++;let s=Ur(ai((t-i[n][0])/(i[n+1][0]-i[n][0]),0,1)),r={};for(let a in Un){let o=i[n][1][a]||Un[a],l=i[n+1][1][a]||Un[a];r[a]=o.map((c,h)=>c+(l[h]-c)*s)}return r}function Vp(i){let t=new hn(1,i,Math.max(8,i>>1)),e=t.attributes.position;for(let n=0;n<e.count;n++){let[s,r,a]=[e.getX(n),e.getY(n),e.getZ(n)],o=Math.max(0,-r),l=a>0?Math.exp(-((s/.15)**2)-((r+.17)/.2)**2)*.13+Math.exp(-((s/.3)**2)-((r+.62)/.14)**2)*.05:0;e.setXYZ(n,s*.14*(1-.36*o**1.6),r*.182,a*.152*(1-.2*o**2)+(l+.1*o*o)*.152)}return t.computeVertexNormals(),t}function ry(){let i=(G,ut)=>new nn({color:G,roughness:.62,metalness:0,userData:{shine:.36},...ut}),t=Vi,e=i("#17100f",{roughness:.45}),n=i("#f0b53c",{roughness:.3,metalness:.35,emissive:"#6b4200",emissiveIntensity:.5}),s=i("#c9c4ba"),r=i("#ff8a2a"),a=new Pe({color:"#120b0b"}),o=i("#c8203a"),l=i("#0f8f6b"),c=i("#c2185b"),h="#e0326e",u=new hn(1,28,20),d=new In(1,1,1,24),f=(G,ut)=>new In(G,ut,1,28),p=new ye,_=new ye,g=new ye,m=new ye;p.add(_),_.add(g,m);let y=(G,ut)=>Ht(g,new Ai(Uu(G).map(wt=>new ht(wt.x,wt.y)),40),ut,[0,0,0],[1,1,.74]);y([[.17,.108],[.24,.112],[.32,.13],[.39,.148],[.445,.135],[.48,.085],[.5,.05]],l),y([[-.09,.09],[-.04,.142],[.03,.152],[.1,.13],[.2,.108]],c),Ht(g,d,t,[0,.53,0],[.036,.12,.036]),m.scale.setScalar(Gp),Ht(m,Vp(40),t),Ht(m,new hn(1,28,18,0,Math.PI*2,0,1.75),e,[0,.018,-.018],[.158,.186,.17]).rotation.x=-.62;for(let G of[-1,1])Ht(m,u,t,[G*.142,-.01,0],[.02,.036,.024]);let w=Array.from({length:11},(G,ut)=>Ht(_,u,ut%3===2?n:e,[0,0,0],.031-ut*.0013));for(let G=-4;G<=4;G++)Ht(m,u,n,[Math.sin(G*.29)*.158,.092+Math.cos(G*.29)*.03,Math.cos(G*.29)*.135],.015);Ht(m,u,n,[0,.082,.156],[.018,.026,.01]),Ht(m,u,o,[0,.045,.16],[.011,.014,.007]);for(let G=0;G<13;G++){let ut=G/12*Math.PI;Ht(m,u,G%4===3?r:s,[Math.cos(ut)*.16,.06+Math.sin(ut)*.13,-.09],.028)}for(let G of[-1,1])Ht(m,u,n,[G*.15,-.062,.01],[.02,.034,.02]);for(let[G,ut]of[[.062,.482],[.088,.445]])Ht(g,new Pn(G,.008,8,40),n,[0,ut,.028]).rotation.x=1.15;Ht(g,new Pn(.112,.013,8,40),n,[0,.185,0],[1,.76,1]).rotation.x=Math.PI/2,Ht(g,new cn(.058,.3,.012),i(h),[.005,.325,.098]).rotation.set(-.14,0,.6);let v=(G,ut,wt,jt,et,Tt)=>{let Pt={up:Ht(_,Gc(G,G,ut,28),jt),down:Ht(_,Gc(ut,ut*.97,wt,28),et),joint:Ht(_,u,jt,[0,0,0],ut),start:Ht(_,u,jt,[0,0,0],G),end:Tt};return _.add(Tt),Pt},R=()=>{let G=new ye;return Ht(G,u,t,[0,.032,0],[.024,.046,.015]),Ht(G,u,o,[0,.082,0],[.016,.036,.011]),G},M=()=>{let G=new ye;return Ht(G,u,t,[0,-.012,.05],[.036,.032,.1]),Ht(G,u,o,[0,-.02,.115],[.03,.02,.04]),G},A=[0,1].map(()=>v(.044,.034,.022,l,t,R())),E=[0,1].map(()=>v(.088,.064,.044,c,c,M())),L=[0,1,2,3].map(G=>Ht(_,d,n,[0,0,0],G<2?[.028,.045,.028]:[.05,.05,.05])),T=22,D=new Te,H=[],F=[],V=new $t(h),X=new $t("#f0b53c");for(let G=0;G<=T;G++)for(let ut of[V,V,X,X])H.push(ut.r,ut.g,ut.b);for(let G=0;G<T;G++)for(let ut=0;ut<3;ut++){let wt=G*4+ut;F.push(wt,wt+1,wt+4,wt+1,wt+5,wt+4)}D.setAttribute("position",new tn(new Float32Array((T+1)*12),3)),D.setAttribute("color",new ae(H,3)),D.setIndex(F);let K=Ht(_,D,i("#ffffff",{vertexColors:!0,side:un,flatShading:!0}));K.frustumCulled=!1;let W=G=>an(G[0],G[1],G[2]),it=an(0,0,0);function j(G,ut=0){_.rotation.y=G.turn[0];let wt=W(G.hip);g.position.copy(wt),g.rotation.set(G.lean[1]*2,0,-G.lean[0]*2),g.updateMatrix();let jt=(dt,gt,_t)=>an(dt,gt,_t).applyMatrix4(g.matrix);m.position.copy(jt(0,.668,.012)),m.rotation.set(G.head[1],G.head[0],G.head[2]),m.updateMatrix();let et=[];[["ha","ea","fa","ka",-1],["hb","eb","fb","kb",1]].forEach(([dt,gt,_t,Ct,st],pt)=>{let ft=jt(st*.146,.425,0),At=W(G[dt]),lt=Hc(ft,At,.27,.26,W(G[gt])),Gt=A[pt];oi(Gt.up,ft,lt),oi(Gt.down,lt,At),Gt.start.position.copy(ft),Gt.joint.position.copy(lt),Gt.end.position.copy(At),Gt.end.quaternion.copy(Gt.down.quaternion);let Mt=jt(st*.085,-.02,0),Vt=W(G[_t]),Jt=Hc(Mt,Vt,.42,.42,W(G[Ct])),oe=E[pt];oi(oe.up,Mt,Jt),oi(oe.down,Jt,Vt),oe.start.position.copy(Mt),oe.joint.position.copy(Jt),oe.end.position.copy(Vt),oe.end.rotation.y=Math.atan2(G[Ct][0],G[Ct][2])*.8,et.push(Jt),L[pt].position.lerpVectors(lt,At,.86),L[pt].quaternion.copy(Gt.down.quaternion),L[pt+2].position.lerpVectors(Jt,Vt,.86),L[pt+2].quaternion.copy(oe.down.quaternion)});let Tt=K.geometry.attributes.position,Pt=jt(0,.04,.12),[qt,It]=et,Xt=an((qt.x+It.x)/2,Math.min(qt.y,It.y)-.24,Math.max(qt.z,It.z)+.06);for(let dt=0;dt<=T;dt++){let gt=dt/T;it.copy(qt).multiplyScalar((1-gt)**2).addScaledVector(Xt,2*gt*(1-gt)).addScaledVector(It,gt*gt);let _t=(dt%2?.03:-.012)+.05;[0,.8,.82,1].forEach((Ct,st)=>Tt.setXYZ(dt*4+st,Pt.x+(it.x-Pt.x)*Ct,Pt.y+(it.y-Pt.y)*Ct,Pt.z+(it.z-Pt.z)*Ct+_t*Ct))}Tt.needsUpdate=!0,K.geometry.computeVertexNormals(),w.forEach((dt,gt)=>{let _t=gt/w.length,Ct=an(0,-.04,-.18).applyMatrix4(m.matrix);dt.position.set(Ct.x+Math.sin(ut*4-_t*2)*.05*_t-G.head[0]*.1*_t,Ct.y-.6*_t,Ct.z-Math.sin(_t*3)*.04)})}return{g:p,pose:j}}function Xp(i,{person:t=!0,long:e=!0}={}){let n=t?36:10,[s,r]=Bp[i].map(T=>Ke(T)),a=new ye,o=new ye,l=new ye,c=new ye;a.add(o),o.add(l,c);let h=new hn(1,n,t?24:7),u=new In(1,1,1,n),d=(T,D)=>new In(T,D,1,n),f=i==="play",p=(t?qp(i):Wp.filter((T,D)=>D%6===0)).map(T=>new ht(T.x,T.y));Ht(l,new Ai(p,n,Math.PI),t?Ke("#ffffff",{map:sy(i),side:un}):s,[0,0,0],[1,1,.72]),Ht(l,h,r,[0,-.02,0],i==="play"?[.148,.11,.108]:[.142,.1,.1]),Ht(l,u,Vi,[0,.53,0],[.035,.12,.035]),c.scale.setScalar(Gp),Ht(c,Vp(t?40:12),Vi);let _=Ht(c,new hn(1,n,t?24:8,0,Math.PI*2,0,1.72),Ns,[0,.02,-.012],[.157,.188,.17]);if(_.rotation.x=-.5,t)for(let[T,D]of[[-1,Sp],[1,Mp]])Ht(c,new hn(1,10,24,Math.PI/2+T*.7-.11,.22,0,1.72),D,_.position.toArray(),[.1585,.1895,.1715]).rotation.copy(_.rotation);if(!f&&e){let D=[[.14,-.33],[.165,-.36],[.188,-.33],[.182,-.2],[.166,-.05],[.156,.05],[.14,.05]];Ht(c,new Ai(D.map(([H,F])=>new ht(H,F)),n,.98,Math.PI*2-.98*2),Ns,[0,0,-.008]);for(let[H,F]of[[-1,Sp],[1,Mp]])Ht(c,h,Ns,[H*.137,-.12,.07],[.026,.21,.034]).rotation.z=H*.1,t&&(Ht(c,h,F,[H*.146,-.12,.092],[.011,.18,.014]).rotation.z=H*.1)}else{Ht(c,h,Ns,[0,-.03,-.05],[.138,.13,.122]);for(let T of[-1,1])Ht(c,h,Vi,[T*.14,-.015,.012],[.018,.034,.024])}let g=i==="play"?[0,1,2,3,4,5].map(T=>Ht(o,h,Ns,[0,0,0],.036-T*.004)):[],m=(T,D,H,F,V,X)=>{let K={up:Ht(o,Gc(T,T,D,n),F),down:Ht(o,Gc(D,D*.96,H,n),V),joint:Ht(o,h,F,[0,0,0],D),start:Ht(o,h,F,[0,0,0],T),end:X};return o.add(X),K},y=()=>{let T=new ye;return Ht(T,h,Vi,[0,.032,0],[.023,.044,.014]),Ht(T,h,Vi,[0,.078,.003],[.017,.038,.01]),Ht(T,h,Vi,[.021,.036,.008],[.008,.028,.008]).rotation.z=-.5,T},w=()=>{let T=new ye;return Ht(T,h,i==="play"?Br:Ns,[0,-.012,.048],[.036,.036,.1]),T},v=[0,1].map(()=>m(i==="play"?.036:.043,i==="play"?.029:.036,i==="play"?.021:.028,i==="play"?Vi:s,i==="play"?Vi:s,y())),R=i==="play"?[0,1].map(()=>[Ht(o,h,s,[0,0,0],.05),Ht(o,d(.054,.049),s),Ht(o,d(.056,.0555),r)]):[],M=[0,1].map(()=>m(.077,.055,.043,r,r,w())),A=null;if(i==="play"){A=new ye,Ht(A,u,Br,[0,.04,0],[.017,.2,.017]),Ht(A,u,Or,[0,.23,0],[.009,.2,.009]),Ht(A,new Pn(.112,.011,10,40),Or,[0,.46,0],[.88,1.2,1]);for(let T=-3;T<=3;T++){let D=Math.sqrt(1-(T/4)**2);Ht(A,u,wp,[T*.025,.46,0],[.002,.26*D,.002]),Ht(A,u,wp,[0,.46+T*.034,0],[.002,.19*D,.002]).rotation.z=Math.PI/2}o.add(A)}let E=T=>an(T[0],T[1],T[2]);function L(T,D=0){o.rotation.y=T.turn[0],l.position.copy(E(T.hip)),l.rotation.set(T.lean[1]*2,0,-T.lean[0]*2),l.updateMatrix();let H=(F,V,X)=>an(F,V,X).applyMatrix4(l.matrix);c.position.copy(H(0,.668,.012)),c.rotation.set(T.head[1],T.head[0],T.head[2]),c.updateMatrix(),[["ha","ea","fa","ka",-1],["hb","eb","fb","kb",1]].forEach(([F,V,X,K,W],it)=>{let j=H(W*.145,.42,0),G=E(T[F]),ut=Hc(j,G,.27,.26,E(T[V])),wt=v[it];if(oi(wt.up,j,ut),oi(wt.down,ut,G),wt.start.position.copy(j),wt.joint.position.copy(ut),wt.end.position.copy(G),wt.end.quaternion.copy(wt.down.quaternion),R[it]){let[qt,It,Xt]=R[it],dt=gt=>j.clone().lerp(ut,gt);qt.position.copy(j),oi(It,j,dt(.6)),oi(Xt,dt(.54),dt(.62))}let jt=H(W*.078,-.03,0),et=E(T[X]),Tt=Hc(jt,et,.42,.42,E(T[K])),Pt=M[it];oi(Pt.up,jt,Tt),oi(Pt.down,Tt,et),Pt.start.position.copy(jt),Pt.joint.position.copy(Tt),Pt.end.position.copy(et),Pt.end.rotation.y=Math.atan2(T[K][0],T[K][2])*.8}),g.forEach((F,V)=>{let X=V/g.length,K=an(0,.05,-.17).applyMatrix4(c.matrix);F.position.set(K.x+Math.sin(D*4-X*2)*.05*X,K.y-.24*X,K.z-Math.sin(X*3)*.05)}),A&&(A.position.copy(v[1].end.position),A.quaternion.setFromUnitVectors(Lu,E(T.racket).normalize()))}return{g:a,pose:L,hand:v[1].end,shirt:s}}function Fp(i){let t=Xp("me",{person:!1,long:i});t.pose(Un),t.g.updateMatrixWorld(!0);let e=[[],[]];return t.g.traverse(n=>{if(!n.isMesh)return;let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld);for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);let r=n.material===t.shirt?new $t("#ffffff"):n.material.color;s.setAttribute("color",new ae(Array.from({length:s.attributes.position.count},()=>[r.r,r.g,r.b]).flat(),3)),e[+(n.material!==t.shirt)].push(s)}),e.map(n=>vp(n))}function jp(i,t,e){let n=new Er(t),s=n.fromScene(new kc,.03).texture;n.dispose();let r=new ye;r.visible=!1,i.add(r);let a=new rs("#fff1de",1.5);a.position.set(-3,4,5);let o=new rs("#8fb4ff",1);o.position.set(3,3,-4),r.add(a,a.target,o,o.target);let l=new Ve(1.5,1.5).rotateX(-Math.PI/2),c=new Pe({transparent:!0,depthWrite:!1,blending:Oi,map:Du(256,256,Y=>{let b=Y.createRadialGradient(128,128,0,128,128,128);for(let[x,U]of[[0,"#2a3654"],[.45,"#151c2e"],[.8,"#06080f"],[1,"#000000"]])b.addColorStop(x,U);Y.fillStyle=b,Y.fillRect(0,0,256,256)})}),h=(Y,b)=>{let x=Y==="dance"?ry():Xp(Y),U=new ye;return U.add(x.g),Ht(U,l,c),r.add(U),{...x,moves:b,box:U,want:0,pop:0,x:0,goX:0,t:0}},u={dance:h("dance",Fr),sing:h("sing",Jx),read:h("read",Yx),play:h("play",Xx),speak:h("speak",jx),lead:h("lead",Kx),me:h("me",Up)},d=Object.values(u),f=new In(1,1,1,12),p=new hn(1,20,14);Ht(u.sing.box,f,Br,[0,.012,.36],[.12,.024,.12]),Ht(u.sing.box,f,Br,[0,.66,.36],[.008,1.28,.008]);let _=Ht(u.sing.box,f,Ns,[0,1.32,.33],[.016,.11,.016]);_.rotation.x=-.6,Ht(u.sing.box,p,Br,[0,1.365,.3],.026);let g=[["#8fa8ff",.75,2.2],["#e2b566",.6,1.6],["#cf6fae",.5,1.6]].map(([Y,b,x])=>{let U=new Lr(new fs,new vi({color:Y,linewidth:x,transparent:!0,opacity:b,depthWrite:!1}));return U.frustumCulled=!1,u.sing.box.add(U),U}),m=new Array(291),y=new ye;y.rotation.y=Fs.turn[0],u.read.box.add(y),[["#7a2f4a",.46,.05],["#2f6a6a",.42,-.08],["#4a3f8a",.45,.1],["#a8692f",.4,-.04],["#33518f",.43,.06]].forEach(([Y,b,x],U)=>{let nt=new ye;nt.position.set(0,.042+U*.084,-.1),nt.rotation.y=x;for(let ot of[-.036,.036])Ht(nt,new Gi(b,.01,.32,2,.004),Ke(Y),[0,ot,0]);Ht(nt,new Gi(b,.08,.014,2,.005),Ke(Y),[0,0,.155]),Ht(nt,new cn(b-.03,.062,.29),Ep,[0,0,0]),Ht(nt,new cn(b*.5,.012,.004),Or,[0,0,.163]),y.add(nt)});let w=new ye;w.position.set(0,.9,.36),w.rotation.x=.6,y.add(w);let v=(Y,b,x)=>{let U=new ye;return U.rotation.y=x,U.add(new Se(Y,b)),w.add(U),U},R=new Gi(.19,.27,.012,2,.005).translate(.095,0,.012),M=new cn(.175,.25,.016).translate(.0875,0,0);for(let Y of[.28,Math.PI-.28]){let b=v(R,Ke("#8a2f52"),Y);Y>1&&(b.children[0].position.z=-.024),v(M,Ep,Y)}let A=v(new Ve(.18,.29).translate(.09,.02,0),Ke("#d8d0be",{side:un}),0),E=Array.from({length:16},(Y,b)=>Ht(u.read.box,p,Us(b%4===3?"#9db2ff":"#f0cf8e"))),L=new ye,T=Ht(L,new Ve(1.7,1.7),Us("#9db7e8",.03),[-1.3,.85,.1]);T.rotation.y=.95;for(let Y of[.42,.98,1.7,0])Ht(T,f,Us("#cdd9f5",.5),[0,Y-.85,0],[.005,1.7,.005]).rotation.z=Math.PI/2;for(let Y of[-.85,.85])Ht(T,f,Us("#cdd9f5",.5),[Y,0,0],[.005,1.7,.005]);u.play.box.add(L);let D=Ht(L,p,Or,[0,0,0],.028),H=an(.42,.8,.66),F=an(-1.25,1.12,.12),V=an(-.35,.03,.7),X=(Y,b)=>{let x=((Y-.7)%ho+ho)%ho,[U,nt,ot,bt]=x<.32?[H,F,x/.32,.06]:x<.85?[F,V,(x-.32)/.53,.24]:[V,H,(x-.85)/(ho-.85),.42];b.lerpVectors(U,nt,ot),b.y+=Math.sin(ot*Math.PI)*bt},K=new ye;Ht(K,new Gi(.46,.84,.22,4,.03),Ke("#4a5f96"),[0,.42,.44]),Ht(K,new Gi(.6,.04,.34,4,.018),Ke("#8a93ad"),[0,.865,.42]).rotation.x=.14,u.speak.box.add(K);let W=new ye;Ht(W,f,Br,[0,.06,0],[.012,.24,.012]),Ht(W,new Gi(.4,.17,.025,3,.01),Ke("#c9ccd2"),[0,.25,0]),Ht(W,new Ve(.38,.15),$x(380,150,Y=>{Y.fillStyle="#27346a",Y.font="700 104px 'Segoe UI', Arial, sans-serif",Y.textAlign="center",Y.textBaseline="middle",Y.fillText("MUN",190,80)}),[0,.25,.014]),u.speak.box.add(W);let it=["#6d3540","#2f556f","#48633f","#7a6136","#4f4372","#676b78"].map(Y=>new $t(Y)),j=new ye,G=[Fp(!0),Fp(!1)].map(Y=>Y.map((b,x)=>{let U=new Ss(b,Ke("#e6e6ea",{vertexColors:!0,roughness:.7}),48);if(U.frustumCulled=!1,!x)for(let nt=0;nt<48;nt++)U.setColorAt(nt,it[(nt*5+(nt>>2))%6]);return j.add(U),U}));r.add(j);let wt={school:(Y=>Y.flatMap(([b,x,U,nt])=>Array.from({length:b},(ot,bt)=>{let Et=(b>1?bt/(b-1)-.5:0)*nt;return[Math.sin(Et)*x,U-Math.cos(Et)*.35*x+.35*x-Math.abs(Et)*-.2]})))([[9,2.1,-.75,1.9],[11,2.3,-1.15,1.95],[13,2.5,-1.55,2],[15,2.7,-1.95,2.05],[17,2.9,-2.35,2.1]]),teams:Array.from({length:7},(Y,b)=>{let x=(b/6-.5)*2.5,U=[Math.sin(x)*1.75,-1.55+(1-Math.cos(x))*1.3],nt=b%7<5?6:5;return Array.from({length:nt},(ot,bt)=>{let Et=bt/nt*6.283+b;return[U[0]+Math.sin(Et)*.2,U[1]+Math.cos(Et)*.2]})}).flat()},jt=null,et=0,Tt=new ve,Pt=new Mn;function qt(Y){Y&&(Y!==jt&&(et=0),jt=Y),j.userData.want=!!Y}function It(Y){if(et=e?+!!j.userData.want:ai(et+(j.userData.want?Y/2:-Y/.5),0,1),j.visible=et>0&&!!jt,!j.visible)return;let b=wt[jt],x=Math.min(96,b.length);G.forEach((U,nt)=>U.forEach(ot=>ot.count=x+1-nt>>1));for(let U=0;U<x;U++){let[nt,ot]=b[U],bt=Ur(ai(et*2-Math.hypot(nt,ot)/3.4,0,1)),Et=Math.max(.001,bt*(.82+U*37%11*.011));Tt.compose(an(nt,0,ot),Pt.setFromAxisAngle(Lu,-nt*.12+(U*53%7-3)*.05),an(Et,Et,Et));for(let q of G[U%2])q.setMatrixAt(U>>1,Tt)}for(let U of G.flat())U.instanceMatrix.needsUpdate=!0}let Xt=new ye;Xt.position.set(0,1,.5),Xt.rotation.x=.3,r.add(Xt),Ht(Xt,p,new Pe({color:"#ffd48a"}),[0,0,0],.085);let dt=[[.12,.009,4.1,"#9a8f84"],[.18,.015,3,"#d9b27a"],[.25,.016,2.5,"#5f8fc9"],[.32,.012,2,"#b8623f"],[.45,.036,1.1,"#c9a27a"],[.58,.03,.8,"#dcc08a"],[.7,.021,.56,"#9cc3cc"],[.82,.02,.45,"#5a79c4"]].map(([Y,b,x,U],nt)=>{Ht(Xt,new Pn(Y,.003,6,120),Us("#e2b566",.55)).rotation.x=Math.PI/2;let ot=Ht(Xt,p,new nn({color:U,roughness:.45,metalness:.35}),[Y,0,0],b*1.7);return nt===5&&(Ht(ot,new es(1.4,2.1,48),new Pe({color:"#c9ab74",side:un})).rotation.x=1.2),{o:ot,r:Y,v:x,a:nt*2.1}}),gt=[],_t=new In(.085,.085,.032,36);[2,4,3,6,5,8,11].forEach((Y,b)=>{let x=(b/6-.5)*2.3;for(let U=0;U<Y;U++)gt.push({o:Ht(r,_t,Or,[(b-3)*.3+Math.sin(U*5+b)*.006,0,.62]),y:-.07+U*.036,at:b*.12+U*.13})});let Ct=new ye,st=[4,6,6,3].map((Y,b)=>Array.from({length:Y},(x,U)=>an((U-(Y-1)/2)*.29,1.86+b*.2,Math.sin(U*2+b)*.1-.05))),pt=st.flatMap((Y,b)=>Y.map(x=>({j:b,o:Ht(Ct,p,Or,x.toArray(),.001)}))),ft=[];for(let Y=0;Y<3;Y++)for(let b of st[Y])for(let x of st[Y+1]){let U=Ht(Ct,f,Us("#aebfe6",0));oi(U,b,x,.0022),ft.push({l:U,a:b,b:x,j:Y,dot:ft.length%4===0&&Ht(Ct,p,Us("#ffe2a8",0),[0,0,0],.008),off:ft.length*.37%1})}r.add(Ct);let At={orrery:[0,0],coins:[0,0],web:[0,0]};for(let Y of[r])Y.traverse(b=>{for(let x of[b.material].flat())x?.isMeshStandardMaterial&&(x.envMap=s,x.envMapIntensity=x.userData.shine??.55)});let lt=null,Gt=0;function Mt(Y,b=0,x=1.9,U=1.95){d.forEach(nt=>nt.want=0),Y.forEach((nt,ot)=>{let bt=u[nt];bt.want=1,bt.goX=(ot-(Y.length-1)/2)*b,bt.pop===0&&(bt.x=bt.goX,bt.t=0)}),lt.width=x,lt.height=U,lt.alone=Y.length===1}let Vt=Y=>{for(let b in At)At[b][1]=b===Y?1:0},Jt=Y=>{u.me.moves=Y,u.me.t=0},oe={home:Y=>[[8.6,()=>(Mt(["dance"],0,2.1),Y("Bharatanatyam","I started at five and completed my arangetram. 17 years later, I am a professional dancer."))],[6.4,()=>(Mt(["sing"],0,2.1,2.15),Y("Singing","I sing, too."))],[7,()=>(Mt(["read"],0,1.9,1.8),Y("Reading","I am a voracious reader. I truly enjoy dystopian novels and Sarah J. Maas."))],[6,()=>(Mt(["play"],0,3),Y("Squash","Read the shot, then move."))],[8,()=>(Mt(["speak"],0,1.9),Y("Model United Nations","40+ conferences. Chaired UNGA, UNHRC and UNSC. Secretary General of VVMUN 2022. 2,000+ students trained."))],[7.4,()=>(Mt(["lead"],0,4.4,2.1),qt("school"),Y("Student Body President","Emerald Valley Public School, Salem. Elected from 2,000+ students."))],[0,()=>(qt(),Mt(["dance","sing","read","play","speak","lead"],1.22,7.7))]],story:Y=>[[5.4,()=>(Mt(["me"],0,2.4,2.2),Jt(Up),Vt("orrery"),Y("In sixth grade, we were asked to draw the solar system. I built one."))],[5.6,()=>Y("My teacher said, \u201CYou think beyond conventional boundaries; you will be a leader one day.\u201D")],[6.4,()=>(Jt(Qx),Vt("coins"),Y("At my parents' office, I saw how small money decisions change people's lives."))],[5.6,()=>(Mt(["me"],0,2.4,2.95),Jt(Zx),Vt("web"),Y("I wanted solutions that could reach everyone. That is what drew me to AI."))],[0,()=>{}]],lead:Y=>[[6.6,()=>(Mt(["lead"],0,4.4,2.1),qt("teams"),Y("The Eye, cybersecurity club","Co-Director. 7 teams, 40 people."))],[0,()=>{}]]};function N(){let[Y,b]=lt.list[lt.i++];lt.left=Y,b(),lt.i===lt.list.length&&(lt.over=!0,lt.say(""),lt.done())}function Me(Y,b,x){let U=lt&&lt.id==="home"&&Y==="story";lt={id:Y,i:0,left:0,width:2,height:2,say:b,done:x,list:oe[Y](b)},U||(d.forEach(nt=>nt.pop=nt.want=0),et=0),qt();for(let nt in At)At[nt][0]=At[nt][1]=0;if(xe=0,r.visible=!0,e)for(;!lt.over;)N();else N()}function ee(){return!lt||lt.over||lt.gone?!1:(N(),!0)}function fe(){lt&&(lt.gone=!0,d.forEach(Y=>Y.want=0),qt(),Vt())}let mt=an(0,0,0),xe=0;function te(Y,b,x,U){if(!lt)return;if(e||(Gt+=Y),!lt.over&&!lt.gone&&(lt.left-=Y)<=0&&N(),lt.gone&&d.every(q=>q.pop===0)&&!j.visible){lt=null,r.visible=!1;return}mt.subVectors(x,b.position).multiplyScalar(.5);let nt=mt.length();r.position.copy(b.position).add(mt),r.quaternion.copy(b.quaternion),r.rotateX(.15);let ot=Math.min(U.h/lt.height,U.w/lt.width)*2*nt*Math.tan(16*Math.PI/180);xe=xe&&!e?xe+(ot-xe)*Math.min(1,Y*3.5):ot,r.scale.setScalar(xe);for(let q of d){if(q.pop=e?q.want:ai(q.pop+(q.want?Y/.9:-Y/.4),0,1),q.box.visible=q.pop>.01,!q.box.visible)continue;q.x=e?q.goX:q.x+(q.goX-q.x)*Math.min(1,Y*4);let $=Ur(q.pop);q.box.position.set(q.x,0,0),q.box.scale.setScalar(Math.max(.01,.8+.2*$)*(q.pop<.15?q.pop/.15:1)),q.box.rotation.y=(1-$)*-1.1,e||(q.t+=Y),q.pose(Ox(q.moves,q.t),Gt)}L.visible=lt.alone&&!e,L.visible&&X(u.play.t,D.position);for(let q of g)q.visible=lt.alone;u.sing.box.visible&&lt.alone&&g.forEach((q,$)=>{let St=.055+.035*Math.sin(Gt*1.7+$);for(let Dt=0;Dt<=96;Dt++){let P=Dt/48-1,ct=Math.sin(P*(9+$*2.5)-Gt*(2.4+$*.5)+$*2)*St*(1-P*P)**1.5*1.5;m[Dt*3]=P*1.05,m[Dt*3+1]=1.36+ct,m[Dt*3+2]=-.16-$*.03}q.geometry.setPositions(m)});let bt=Ur(ai((u.read.t%Hp-.3)/.7,0,1));A.rotation.y=Math.PI-.34-bt*(Math.PI-.68),E.forEach((q,$)=>{let St=e?($+.5)/16:(u.read.t*.13+$*.618)%1,Dt=$*2.4+St*2.2;q.position.set(.14+Math.cos(Dt)*(.05+St*.3),.95+St*.85,.3+Math.sin(Dt)*.12-St*.15),q.scale.setScalar(.006+$%3*.003),q.material.opacity=Math.min(1,St*6,(1-St)*2)*.9}),u.speak.box.updateMatrixWorld(!0),W.position.setFromMatrixPosition(u.speak.hand.matrixWorld),u.speak.box.worldToLocal(W.position),W.position.z+=.06,W.position.x+=.02,It(Y);for(let q in At)At[q][0]=e?At[q][1]:ai(At[q][0]+(At[q][1]?Y/1.6:-Y/.5),0,1);if(Xt.visible=At.orrery[0]>0,Xt.visible){Xt.scale.setScalar(Math.max(.01,Ur(At.orrery[0])));for(let{o:q,r:$,v:St,a:Dt}of dt)q.position.set(Math.cos(Dt+Gt*St*.5)*$,0,Math.sin(Dt+Gt*St*.5)*$)}lt.coin=At.coins[1]?(lt.coin||0)+Y:lt.coin||0;for(let{o:q,y:$,at:St}of gt){let Dt=ai((lt.coin-St)/.35,0,1);q.visible=Dt>0&&At.coins[0]>0,q.position.y=$+(1-Dt)**2*.5,q.scale.setScalar(Math.max(.01,At.coins[1]?1:At.coins[0]))}let Et=At.web[0];if(Ct.visible=Et>0,Ct.visible){for(let{j:q,o:$}of pt)$.scale.setScalar(Math.max(.001,.034*Ur(ai(Et*2.2-q*.35,0,1))));for(let{l:q,a:$,b:St,j:Dt,dot:P,off:ct}of ft){if(q.material.opacity=.32*ai(Et*2.2-Dt*.35-.2,0,1),!P)continue;let yt=(Gt*.4+ct)%1;P.position.lerpVectors($,St,yt),P.material.opacity=e?0:Et*Math.sin(yt*Math.PI)}}}return{play:Me,stop:fe,skip:ee,frame:te}}var an,Lu,ai,Ur,Ke,Nr,Vi,Ns,Sp,Mp,Br,Or,Ep,wp,Bp,Us,Ht,wu,Un,Bx,Vc,li,Op,kx,kp,zx,Hx,Gx,Tp,Iu,Vx,Fr,fo,Wx,zp,qx,ho,Xx,kr,Cp,Rp,Ip,jx,po,Pu,Pp,Lp,Jx,Fs,Hp,Yx,uo,Dp,zc,Kx,Tu,Up,Cu,Qx,Ru,Zx,Du,$x,Gp,Gc,ty,ey,Uu,Wp,ny,lo,co,Np,iy,qp,sy,Jp=Fe(()=>{rn();_p();xp();Eu();Oc();ro();bp();an=(i,t,e)=>new I(i,t,e),Lu=an(0,1,0),ai=sn.clamp,Ur=i=>i*i*(3-2*i),Ke=(i,t)=>new nn({color:i,roughness:.65,metalness:0,...t}),Nr="#bd8159",Vi=Ke(Nr),Ns=Ke("#15131f"),Sp=Ke("#3d50d8"),Mp=Ke("#c23a8e"),Br=Ke("#59627f"),Or=Ke("#d9a531"),Ep=Ke("#cfc6b2"),wp=Ke("#aeb6c8"),Bp={sing:["#6a48a8","#3a4266"],read:["#b0702c","#3a4266"],play:["#c9ccd2","#2b4a94"],speak:["#27346a","#27346a"],lead:["#1f7a74","#3a4266"],me:["#333a70","#4a6cae"]},Us=(i,t=1)=>new Pe({color:i,transparent:!0,opacity:t,depthWrite:!1}),Ht=(i,t,e,n=[0,0,0],s=1)=>{let r=new Se(t,e);return r.position.set(...n),Array.isArray(s)?r.scale.set(...s):r.scale.setScalar(s),i.add(r),r},wu=an(0,0,0);Un={hip:[0,.86,0],lean:[0,0],head:[0,0,0],turn:[0],ha:[-.27,.86,.08],hb:[.27,.86,.08],ea:[-.4,0,-1],eb:[.4,0,-1],fa:[-.11,.05,0],fb:[.11,.05,0],ka:[-.1,0,1],kb:[.1,0,1],racket:[.3,1,.3]},Bx={ha:"hb",hb:"ha",ea:"eb",eb:"ea",fa:"fb",fb:"fa",ka:"kb",kb:"ka"},Vc=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[Bx[t]||t,t==="head"||t==="turn"?e.map((n,s)=>s===1?n:-n):e.map((n,s)=>s===0?-n:n)]));li={...Un,hip:[0,.64,0],ha:[-.66,1.08,.2],hb:[.66,1.08,.2],ea:[-.2,.7,-1],eb:[.2,.7,-1],fa:[-.15,.05,.02],fb:[.15,.05,.02],ka:[-1,0,.45],kb:[1,0,.45]},Op={...li,fa:[-.17,.27,.02],head:[-.25,0,.1]},kx=Vc(Op),kp={...li,hip:[-.1,.6,0],lean:[.05,0],fa:[-.2,.05,.02],fb:[.62,.05,.12],kb:[.6,.4,1],hb:[.72,.8,.22],ha:[-.08,1.04,.3],ea:[-1,.3,0],head:[.5,.12,-.1]},zx=Vc(kp),Hx={...li,ha:[-.09,1.62,.06],hb:[.09,1.62,.06],ea:[-1,0,0],eb:[1,0,0],head:[0,-.1,0]},Gx={...li,ha:[-.06,1.02,.28],hb:[.06,1.02,.28],ea:[-1,.2,0],eb:[1,.2,0]},Tp={...li,ha:[-.46,1.36,.24],hb:[.46,1.36,.24]},Iu={...li,hip:[.02,.72,0],lean:[-.03,0],fa:[.02,.05,0],fb:[-.2,.62,.42],kb:[1,.7,.5],hb:[-.3,.98,.36],eb:[.6,.6,.5],ha:[-.5,1.36,.16],ea:[-.8,-.8,0],head:[-.15,0,.12]},Vx=(i,t)=>{let e=0;return[...i,[i[0][0],1]].map(([n,s=1])=>{let r=[e,n];return e+=s*t,r})},Fr=Vx([[li],[Op],[li],[kx],[li],[kp,1.4],[li],[zx,1.4],[Gx,.8],[Tp,.7],[Hx,1.3],[Tp,.7],[Iu,.01],[Iu,1.2],[li]],.42);{let i=Fr.findIndex(([,t])=>t===Iu);for(let t=i;t<Fr.length;t++)Fr[t][0]+=.3;for(let t=i+1;t<Fr.length;t++)Fr[t][0]+=1.3}fo={...Un,hip:[0,.74,0],lean:[0,.08],turn:[-.75],fa:[-.24,.05,.05],fb:[.24,.05,-.05],ka:[-.4,0,1],kb:[.4,0,1],ha:[-.28,1,.3],hb:[.3,1,.32],racket:[-.2,1,.4]},Wx={...fo,turn:[-.15],hip:[.08,.72,0],hb:[.52,1.28,-.16],eb:[1,-.4,-.4],ha:[-.4,1.1,.25],racket:[.5,1,-.5],head:[-.3,0,0]},zp={...fo,turn:[-.85],hip:[-.08,.64,.12],lean:[-.04,.14],fa:[-.36,.05,.28],fb:[.28,.09,-.24],hb:[.32,.82,.46],ha:[-.48,1.1,-.08],racket:[.9,-.05,.6]},qx={...zp,turn:[-1.25],hb:[-.2,1.3,.38],eb:[.6,.5,.6],racket:[-.7,.8,.1]},ho=1.7,Xx=[[0,fo],[.42,Wx],[.7,zp],[.98,qx],[1.4,fo],[ho,fo]],kr={...Un,lean:[0,.03],ha:[-.3,.98,.36],hb:[.3,.98,.36]},Cp={...kr,hb:[.36,1.62,.14],eb:[1,-.5,.2],head:[.1,-.08,0]},Rp={...kr,ha:[-.5,1.22,.4],ea:[-.6,-1,0],head:[-.4,0,.05]},Ip={...kr,ha:[-.22,1.24,.5],ea:[-.8,-1,0],head:[.35,.04,0]},jx=[[0,kr],[.5,Cp],[1.7,Cp],[2.2,kr],[2.6,Rp],[3.2,Ip],[3.7,Rp],[4.2,Ip],[4.7,kr]],po={...Un,turn:[.32],ha:[-.26,1.1,.3],hb:[.26,1.1,.3],ea:[-.8,-1,0],eb:[.8,-1,0],head:[0,-.06,.05]},Pu={...po,hb:[.56,1.24,.24],lean:[.02,0],head:[.25,-.1,-.08]},Pp={...Vc(Pu),turn:[.32]},Lp={...po,ha:[-.52,1.42,.2],hb:[.52,1.42,.2],head:[0,-.2,0]},Jx=[[0,po],[.9,Pu],[1.5,Pu],[2.4,po],[3.2,Pp],[3.8,Pp],[4.8,Lp],[5.6,Lp],[6.6,po]],Fs={...Un,turn:[.4],hip:[0,.52,-.06],lean:[0,.03],head:[0,.3,0],ha:[-.19,.84,.3],hb:[.19,.84,.3],ea:[-.7,-1,-.2],eb:[.7,-1,-.2],fa:[-.1,.05,.4],fb:[.1,.05,.4],ka:[-.12,1,1],kb:[.12,1,1]},Hp=2.8,Yx=[[0,Fs],[.35,{...Fs,ha:[-.12,.95,.24],head:[-.12,.3,0]}],[.8,{...Fs,ha:[.06,.98,.22],head:[.1,.28,0]}],[1.4,Fs],[2.1,{...Fs,head:[.06,.32,.03]}],[Hp,Fs]],uo={...Un,hb:[.42,1.52,.16],eb:[1,-.6,0],head:[.1,-.04,0]},Dp={...uo,hb:[.58,1.46,.16]},zc={...Un,ha:[-.46,1.06,.28],hb:[.46,1.06,.28],ea:[-.6,-1,-.3],eb:[.6,-1,-.3],head:[-.25,-.02,0]},Kx=[[0,uo],[.35,Dp],[.7,uo],[1.05,Dp],[1.4,uo],[2.3,zc],[3,zc],[3.9,{...zc,hb:[.4,1.24,.32],head:[.28,0,0]}],[4.8,zc],[5.8,uo]],Tu={...Un,head:[0,.12,0],ha:[-.5,1.06,.3],hb:[.5,1.06,.3],ea:[-.6,-1,-.2],eb:[.6,-1,-.2]},Up=[[0,Tu],[2,{...Tu,head:[.2,.08,.04],ha:[-.52,1.14,.26]}],[4,Tu]],Cu={...Un,head:[-.4,.2,0],ha:[-.3,1,.2]},Qx=[[0,Cu],[2.4,Vc({...Cu,head:[-.4,.2,0]})],[4.8,Cu]],Ru={...Un,head:[0,-.24,0],ha:[-.42,1.14,.26],hb:[.42,1.14,.26],ea:[-.6,-1,-.2],eb:[.6,-1,-.2]},Zx=[[0,Ru],[2,{...Ru,head:[.12,-.28,.04],ha:[-.46,1.22,.24],hb:[.46,1.22,.24]}],[4,Ru]],Du=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Ui(n);return s.colorSpace=on,s.anisotropy=8,s},$x=(i,t,e)=>Ke("#ffffff",{map:Du(i,t,e),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),Gp=.64;Gc=(i,t,e,n)=>new Ai(new Ms([[i,-.5],[t,-.2],[(t+e)/2,.16],[e,.5]].map(([s,r])=>new ht(s,r))).getPoints(n>12?16:3),n),ty=[[-.075,.163],[-.03,.16],[.03,.149],[.1,.124],[.19,.108],[.3,.123],[.39,.145],[.445,.131],[.485,.078],[.51,.04]],ey=[[-.05,.158],[.02,.154],[.1,.143],[.19,.136],[.3,.141],[.39,.149],[.445,.133],[.485,.08],[.51,.046]],Uu=i=>new $i(i.map(([t,e])=>an(e,t,0))).getPoints(48),Wp=Uu(ty),ny=Uu(ey),lo=i=>[i,i.map(([t,e])=>[-t,e])],co=[[-.052,.5],[.052,.5],[0,.37]],Np=(i,t)=>[[-.5,i],[.5,i],[.5,t],[-.5,t]],iy={me:[[Nr,[co]],["#5a63a8",lo([[.045,.505],[.075,.49],[.1,.42],[.055,.37],[0,.365]])],["#1d2148",[[[-.003,.37],[.003,.37],[.003,-.08],[-.003,-.08]]]],["#a5add8",[.29,.2,.11,.02].map(i=>[[.012,i],[.024,i],[.024,i+.012],[.012,i+.012]])]],sing:[[Nr,[co]],["#9477cc",lo([[.05,.505],[.066,.5],[0,.34],[0,.37]])]],read:[[Nr,[co]],["#d39a58",[...lo([[.05,.505],[.066,.5],[0,.34],[0,.37]]),Np(-.08,-.055)]]],play:[["#2b4a94",[Np(.474,.52)]]],speak:[["#d3d6de",[[[-.06,.505],[.06,.505],[0,.2]]]],[Nr,[co]],["#40519a",lo([[.05,.505],[.08,.49],[.1,.38],[.055,.28],[0,.2]])],["#141b3c",[[[-.003,.2],[.003,.2],[.003,-.08],[-.003,-.08]]]]],lead:[["#d3d6de",[[[-.06,.505],[.06,.505],[0,.22]]]],[Nr,[co]],["#2f9a92",lo([[.05,.505],[.08,.49],[.1,.39],[.055,.3],[0,.22]])],["#12504c",[[[-.003,.22],[.003,.22],[.003,-.08],[-.003,-.08]]]],["#d9a531",[[[.075,.345],[.1,.345],[.1,.32],[.0875,.305],[.075,.32]]]]]},qp=i=>i==="play"?ny:Wp,sy=i=>Du(1024,512,t=>{t.fillStyle=Bp[i][0],t.fillRect(0,0,1024,512);let e=qp(i),n=([s,r])=>{let a=1;for(;a<e.length-1&&e[a].y<r;)a++;let o=ai((r-e[a-1].y)/(e[a].y-e[a-1].y),0,1),l=e[a-1].x+(e[a].x-e[a-1].x)*o;return[512+s/l/Math.PI*512,512-(a-1+o)/(e.length-1)*512]};for(let[s,r]of iy[i]){t.fillStyle=s;for(let a of r)t.beginPath(),a.forEach((o,l)=>{let c=a[(l+1)%a.length];for(let h=0;h<10;h++)t.lineTo(...n([o[0]+(c[0]-o[0])*h/10,o[1]+(c[1]-o[1])*h/10]))}),t.fill()}})});function Kp(i,t,e){let n=new Pi;n.background=new $t("#05070f");let s=new $e(32,1,.1,300),r=gp.split(";").map(dt=>{let gt=0,_t=0;return dt.split(" ").map(Ct=>{let[st,pt]=Ct.split(",");return gt+=parseInt(st,36),_t+=parseInt(pt,36),[gt/100,_t/100]})}),a=(dt,gt,_t,Ct,st)=>{let pt=document.createElement("canvas");pt.width=dt,pt.height=gt;let ft=pt.getContext("2d"),At=dt/st;ft.fillRect(0,0,dt,gt),ft.fillStyle="#fff",ft.beginPath();for(let Gt of r){let Mt=[Gt[0][0]];for(let Jt=1;Jt<Gt.length;Jt++)Mt.push(Gt[Jt][0]+360*Math.round((Mt[Jt-1]-Gt[Jt][0])/360));let Vt=Math.abs(Mt[0]-Mt[Mt.length-1])>90;for(let Jt of Vt?[0]:[-360,0,360])Gt.forEach(([,oe],N)=>ft[N?"lineTo":"moveTo"]((Mt[N]+Jt-_t)*At,(Ct-oe)*At)),Vt&&(ft.lineTo((180-_t)*At,(Ct+90)*At),ft.lineTo((-180-_t)*At,(Ct+90)*At)),ft.closePath()}ft.fill("evenodd");let lt=new Ui(pt);return lt.generateMipmaps=!1,lt.minFilter=ln,lt},o=dt=>new I(dt.lon-dt.size/2,dt.lat+dt.size/2,dt.size),l=dt=>a(1536,1536,dt.lon-dt.size/2,dt.lat+dt.size/2,dt.size),c=new ze({uniforms:{world:{value:a(4096,2048,-180,90,360)},a:{value:l(ao[0])},b:{value:l(ao[1])},boxA:{value:o(ao[0])},boxB:{value:o(ao[1])}},vertexShader:"varying vec3 n;varying vec3 v;varying vec3 p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=position;n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform sampler2D world;uniform sampler2D a;uniform sampler2D b;uniform vec3 boxA;uniform vec3 boxB;varying vec3 n;varying vec3 v;varying vec3 p;
      float land(sampler2D t,vec3 k,vec2 g,float old){vec2 u=vec2(g.x-k.x,k.y-g.y)/k.z;if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return old;return texture2D(t,vec2(u.x,1.-u.y)).r;}
      void main(){vec3 d=normalize(p);vec2 g=vec2(degrees(atan(d.x,d.z)),degrees(asin(clamp(d.y,-1.,1.))));
        float k=texture2D(world,vec2((g.x+180.)/360.,(g.y+90.)/180.)).r;k=land(a,boxA,g,k);k=land(b,boxB,g,k);
        float up=max(dot(n,v),0.);float light=.62+.38*max(dot(n,normalize(vec3(-.45,.6,.66))),0.);
        vec3 c=mix(vec3(.0045,.0085,.021),vec3(.021,.034,.066),smoothstep(.3,.7,k))*light;
        gl_FragColor=vec4(c+vec3(.05,.14,.42)*pow(1.-up,3.4),1.);}`});n.add(new Se(new hn(Nn*.998,128,96),c));let h=new ze({side:Xe,transparent:!0,depthWrite:!1,blending:Oi,vertexShader:"varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),3.2);gl_FragColor=vec4(vec3(.03,.2,.74)*k*.6,k);}"});n.add(new Se(new hn(Nn*1.12,64,48),h));let u=[];for(let dt of r)for(let gt=1;gt<dt.length;gt++)Math.abs(dt[gt][0]-dt[gt-1][0])<90&&u.push(zr(dt[gt-1][1],dt[gt-1][0],Nn*1.0005),zr(dt[gt][1],dt[gt][0],Nn*1.0005));n.add(new Zi(new Te().setFromPoints(u),new Di({color:"#7f9fd0",transparent:!0,opacity:.5})));let d=(dt,gt,_t,Ct)=>{let st=zr(mo[dt].lat,mo[dt].lon,1),pt=zr(mo[gt].lat,mo[gt].lon,1),ft=st.angleTo(pt),At=[];for(let Gt=0;Gt<=120;Gt++){let Mt=Gt/120,Vt=st.clone().multiplyScalar(Math.sin((1-Mt)*ft)).addScaledVector(pt,Math.sin(Mt*ft)).divideScalar(Math.sin(ft));Vt.multiplyScalar(Nn*(1.002+_t*Math.sin(Mt*Math.PI))),At.push(Vt.x,Vt.y,Vt.z)}let lt=new Lr(new fs().setPositions(At),new vi({color:Ct,linewidth:2.2}));return lt.frustumCulled=!1,lt.userData={drawn:0,want:0,pts:At},n.add(lt),lt},f={psg:d("salem","psg",.004,"#e2b566"),uni:d("psg","uni",.16,"#e2b566")},p=new ye;{let dt=new Pe({color:"#f3ead6"}),gt=new Pe({color:"#c9b48a"}),_t=(ft,At,lt)=>{let Gt=new Fi(ft.map(([Vt,Jt])=>new ht(Vt,Jt))),Mt=new Se(new ts(Gt,{depth:.03,bevelEnabled:!1}),At);return Mt.rotation.x=Math.PI/2,Mt.position.y=lt,p.add(Mt),Mt},Ct=[[0,-1],[.05,-.92],[.1,-.6],[.125,-.2],[.125,.5],[.1,.78],[.05,.95],[0,1]].map(([ft,At])=>new ht(ft,At)),st=new Se(new Ai(Ct,20),dt);st.rotation.x=Math.PI/2,p.add(st),_t([[0,.34],[.98,-.3],[.98,-.46],[0,-.14],[-.98,-.46],[-.98,-.3]],gt,.01),_t([[0,-.62],[.4,-.88],[.4,-1],[0,-.9],[-.4,-1],[-.4,-.88]],gt,.05);let pt=_t([[.1,-.58],[.42,-.94],[.42,-1.04],[.1,-.96]],dt,0);pt.rotation.set(Math.PI/2,-Math.PI/2,0),pt.position.x=.015}p.visible=!1,n.add(p);let _=new I,g=new I,m=new I,y=new ve;function w(dt){let{pts:gt}=f.uni.userData,_t=Bs(dt,0,1)*120,Ct=Math.min(119,Math.floor(_t)),st=_.fromArray(gt,Ct*3).clone();_.fromArray(gt,Ct*3+3),p.position.copy(st).lerp(_,_t-Ct),_.sub(st).normalize(),g.copy(p.position).normalize().add(m.copy(s.position).sub(p.position).normalize()),m.crossVectors(g,_).normalize(),g.crossVectors(_,m),p.quaternion.setFromRotationMatrix(y.makeBasis(m,g,_));let pt=D()?25:19;p.scale.setScalar(pt*p.position.distanceTo(s.position)*2*Math.tan(16*Wi)/T*Bs(Math.min(dt,1-dt)*14,0,1)),p.visible=p.scale.x>1e-4}let v=Object.entries(mo).map(([dt,gt])=>{let _t=document.createElement("div");return _t.className=`pin ${dt} ${gt.side}`,_t.setAttribute("aria-hidden","true"),_t.innerHTML="<i></i><span></span>",_t.lastChild.textContent=gt.name,i.append(_t),{id:dt,el:_t,pos:zr(gt.lat,gt.lon),on:!1}}),R=jp(n,t,e),M={home:"salem",story:"salem",lead:"psg"},A={homeText:"salem",storyText:"salem",leadText:"psg"},E=()=>M[K]?{w:L*.94/T,h:D()?.62:.5}:{w:L*(D()?.56:.94)/T,h:D()?.62:.32},L=1,T=1,D=()=>L>640,H=()=>D()?[Math.min(210,L*.16),0]:[0,T*.21],F=dt=>{let gt=Math.min(1,s.aspect*(K==="name"?1:D()?.68:1));return Nn/Math.sin(Math.atan(Math.tan(16*Wi)*dt*gt))},V={start:()=>({lat:11.4,lon:77.9,d:13.4,x:0,y:0}),name:()=>({lat:37,lon:78.15,d:F(.86),x:0,y:0}),home:()=>({lat:11.66,lon:78.15,d:13.2,x:0,y:-T*(D()?.25:.14)}),homeText:()=>({lat:11.66,lon:78.15,d:13.2,x:H()[0],y:D()?-T*.2:T*.1}),story:()=>V.home(),storyText:()=>V.homeText(),lead:()=>({...V.home(),lat:11.02,lon:77}),leadText:()=>({...V.homeText(),lat:11.02,lon:77}),psg:()=>({lat:11.1,lon:77.6,d:D()?13.2:13.8,x:H()[0],y:H()[1]}),uni:()=>({lat:40.81,lon:-73.96,d:D()?13.6:14.4,x:H()[0],y:H()[1]}),me:()=>({lat:38,lon:8,d:F(D()?.76:.56),x:H()[0],y:D()?T*.04:H()[1]}),dive:()=>({lat:40.81,lon:-73.96,d:10.5,x:0,y:0})},X={start:["salem"],name:["salem"],home:["salem"],homeText:["salem"],story:["salem"],storyText:["salem"],lead:["psg"],leadText:["psg"],psg:["salem","psg"],uni:["uni"],me:["salem","uni"],dive:[]},K="start",W=null,it=null,j={lat:0,lon:0};function G(dt,gt,_t){let Ct=()=>R.play(dt,gt,()=>ut(dt+"Text",_t));K==="homeText"&&dt==="story"?(ut(dt),Ct()):(R.stop(),ut(dt,Ct))}function ut(dt,gt){!M[dt]&&!A[dt]&&R.stop(),i.classList.toggle("tale-on",dt==="story"),i.classList.toggle("stage",!!(M[dt]||A[dt]));let _t={...W,lat:W.lat+j.lat,lon:W.lon+j.lon};j.lat=j.lon=0,K=dt;let Ct=Math.hypot(V[dt]().lat-_t.lat,V[dt]().lon-_t.lon),st=dt==="uni"&&Ct>90,pt=st?6:dt==="name"?2.6:dt==="dive"?1.5:Bs(1.6+Ct/55,1.8,4);it={t:e?1:0,time:pt,from:_t,far:Ct,done:gt,flight:st},et=0,f.psg.userData.want=dt==="psg"||dt==="uni"||dt==="me"?1:0,f.uni.userData.want=dt==="uni"||dt==="me"||dt==="dive"?1:0}function wt(dt,gt){L=dt,T=gt,s.aspect=L/T,it||(W=V[K]())}let jt="salem",et=0,Tt=new I;function Pt(dt){if(it){it.t=Math.min(1,it.t+dt/it.time);let _t=Yp(it.t),Ct=V[K](),{from:st}=it;W={};for(let ft of["lat","lon","x","y"])W[ft]=Nu(st[ft],Ct[ft],_t);let pt=K==="name"||K==="dive"?0:Bs(it.far/90,0,1);W.d=Nn+Math.exp(Nu(Math.log(st.d-Nn),Math.log(Ct.d-Nn),_t)),W.d=Nu(W.d,Math.max(W.d,F(.7)),pt*Math.sin(_t*Math.PI)**.8),W.lat+=pt*14*Math.sin(_t*Math.PI)}let gt=Bs(W.lat+j.lat,-75,80);s.position.copy(zr(gt,W.lon+j.lon,W.d)),s.setViewOffset(L,T,W.x,W.y,L,T),s.lookAt(0,0,0),s.updateMatrixWorld(),jt=M[K]||A[K]||jt,R.frame(dt,s,v.find(_t=>_t.id===jt).pos,E()),p.visible=!1;for(let _t of Object.values(f)){let Ct=_t.userData,st=_t===f.uni?.3:.8;it?.flight&&_t===f.uni?(Ct.drawn=Bs((Yp(it.t)-.04)/.94,0,1),w(Ct.drawn)):Ct.drawn=e?Ct.want:Ct.want?Math.min(1,Ct.drawn+dt*st):Math.max(0,Ct.drawn-dt*3),_t.visible=Ct.drawn>.005,_t.geometry.instanceCount=Math.max(1,Math.round(120*Ct.drawn))}K==="me"&&!it&&(et=e?.42:(et+dt/9)%1.12,w(et));for(let _t of v){Tt.copy(_t.pos);let Ct=Tt.dot(s.position)>Nn*Nn;Tt.project(s),_t.id==="salem"&&(_t.el.className=_t.el.className.replace(/left|right/,K==="me"?"left":"right")),_t.el.classList.toggle("on",Ct&&X[K].includes(_t.id)),_t.el.style.transform=`translate(${(Tt.x+1)/2*L}px,${(1-Tt.y)/2*T}px)`}if(it?.t===1){let{done:_t}=it;it=null,_t?.()}}function qt(dt,gt){if(it)return;let _t=(W.d-Nn)*2*Math.tan(16*Wi)/T/Nn/Wi;j.lon-=dt*_t,j.lat=Bs(j.lat+gt*_t,-30,30)}function It(){return M[K]?it?(it.t=Math.max(it.t,.9),!0):R.skip():!1}return{scene:n,camera:s,to:ut,show:G,skip:It,resize:wt,frame:Pt,turn:qt,hide:()=>v.forEach(dt=>dt.el.classList.remove("on"))}}var Nn,Wi,zr,mo,Yp,Bs,Nu,Qp=Fe(()=>{rn();Eu();Oc();ro();Ap();Jp();Nn=10,Wi=Math.PI/180,zr=(i,t,e=Nn)=>new I(Math.cos(i*Wi)*Math.sin(t*Wi),Math.sin(i*Wi),Math.cos(i*Wi)*Math.cos(t*Wi)).multiplyScalar(e),mo={salem:{name:"Salem, Tamil Nadu",lat:11.66,lon:78.15,side:"right"},psg:{name:"PSG Tech, Coimbatore",lat:11.02,lon:77,side:"left"},uni:{name:"Columbia, New York",lat:40.81,lon:-73.96,side:"right"}},Yp=i=>i*i*(3-2*i),Bs=sn.clamp,Nu=sn.lerp});var oy=$p(()=>{rn();tp();ip();sp();op();cp();Qp();var Gn=document.getElementById("city"),Kn=document.getElementById("scene"),Wc=document.getElementById("panel"),Zp=document.getElementById("panel-body"),qi=matchMedia("(prefers-reduced-motion: reduce)").matches,Vn;try{Vn=new Mc({canvas:Kn,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat")}Vn&&ay();function ay(){let i={cyan:"#5fe7ff",pink:"#ff5fb4",amber:"#ffbf47",green:"#5dffa8",violet:"#a88bff",red:"#ff6b5e",white:"#f2f5ff"},t=new Pi;t.background=new $t("#05070f"),t.fog=new aa("#05070f",75,150);let e=new $e(32,1,1,400);Vn.shadowMap.enabled=!0,Vn.shadowMap.type=Ts,Vn.toneMapping=Rs,Vn.toneMappingExposure=1.4,t.add(new Ra("#9fb0ff","#2a1a3a",1.5));let n=new rs("#b9c8ff",2.1);n.position.set(12,30,16),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n);let s=Math.PI/2,r=new cn(1,1,1),a=new Map,o=(C,k=.75,z=.1)=>{let B=C+k+"/"+z;return a.has(B)||a.set(B,new nn({color:C,roughness:k,metalness:z})),a.get(B)},l=(C,k=1.6)=>{let z="g"+C+k;return a.has(z)||a.set(z,new Pe({color:new $t(C).multiplyScalar(k)})),a.get(z)},c=(C,k,z,B,J,Q,at=!0)=>{let xt=new Se(k,z);return xt.position.set(B,J,Q),xt.castShadow=xt.receiveShadow=at,C.add(xt),xt},h=(C,k,z,B,J,Q=0,at=0,xt=0)=>{let Ut=c(C,r,J,Q,at+z/2,xt,!J.isMeshBasicMaterial);return Ut.scale.set(k,z,B),Ut},u=(C,k,z,B,J,Q,at,xt,Ut=24)=>c(C,new In(k,z,B,Ut),J,Q,at+B/2,xt,!J.isMeshBasicMaterial),d=(C,k,z,B,J,Q)=>c(C,new hn(k,14,10),z,B,J,Q,!1),f=(C,k=0,z=0,B=0,J=0)=>{let Q=new ye;return Q.position.set(k,z,B),Q.rotation.y=J,C.add(Q),Q},p=(C,k)=>[0,s].forEach(z=>k(f(C,0,0,0,z))),_=(C,k,z)=>{let B=document.createElement("canvas");B.width=C,B.height=k,z(B.getContext("2d"),C,k);let J=new Ui(B);return J.colorSpace=on,J.anisotropy=8,J},g=7,m=()=>((g=g*16807%2147483647)-1)/2147483646,y=(C,k,z,B)=>{let J=Q=>_(C*32,k*32,(at,xt,Ut)=>{at.fillStyle=Q?"#000":z,at.fillRect(0,0,xt,Ut);for(let Lt=0;Lt<k;Lt++)for(let ge=0;ge<C;ge++){let pe=(ge*7+Lt*13+ge*Lt*3)%10<4;at.fillStyle=Q?pe?B[(ge+Lt*2)%B.length]:"#000":"#0a0e1d",at.fillRect(ge*32+8,Lt*32+8,16,17)}});return new nn({map:J(!1),emissiveMap:J(!0),emissive:"#ffffff",emissiveIntensity:.9,roughness:.7})},w=(C,k,z,B,J,Q,at,xt,Ut="#0b0f22")=>{let Lt=_(B*128,J*128,(pe,Qe,Wn)=>{pe.fillStyle=Ut,pe.fillRect(0,0,Qe,Wn),pe.strokeStyle=z,pe.lineWidth=9,pe.strokeRect(12,12,Qe-24,Wn-24),pe.textAlign="center",pe.textBaseline="middle";let ci=(Wn-44)/k.length;k.forEach((Os,qc)=>{let go=ci*.8,Ao=()=>pe.font=`700 ${go}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;for(Ao();pe.measureText(Os).width>Qe-64;)go*=.95,Ao();let Hr=22+ci*(qc+.53);pe.shadowColor=z,pe.shadowBlur=22,pe.fillStyle=z,pe.fillText(Os,Qe/2,Hr),pe.shadowBlur=0,pe.globalAlpha=.55,pe.fillStyle="#fff",pe.fillText(Os,Qe/2,Hr),pe.globalAlpha=1})}),ge=f(C,Q,at,xt);c(ge,r,o("#1b2140",.5,.5),0,0,-.09).scale.set(B+.14,J+.14,.16),c(ge,new Ve(B,J),new Pe({map:Lt,toneMapped:!1}),0,0,.005,!1)},v=(C,k,z,B,J,Q,at)=>p(C,xt=>w(xt,k,z,B,J,0,Q,at+.2)),R=(C,k,z,B,J)=>{let Q=l(J,1.5);h(C,k,.07,.07,Q,0,B,z/2),h(C,k,.07,.07,Q,0,B,-z/2),h(C,.07,.07,z,Q,k/2,B,0),h(C,.07,.07,z,Q,-k/2,B,0)},M=[],A=[-8,0,8],E=[-12,-4,4,12],L=f(t);h(L,28,3.3,28,o("#1a2140",.9),0,-3.4,0),R(L,28.05,28.05,-.2,i.cyan);let T=_(2048,2048,(C,k)=>{let z=k/28,B=Q=>(Q+14)*z,J=(Q,at,xt,Ut,Lt)=>{C.fillStyle=Lt,C.fillRect(B(Q-xt/2),B(at-Ut/2),xt*z,Ut*z)};J(0,0,28,28,"#0f1322");for(let Q of E)for(let at=-13.6;at<14;at+=.9)J(at,Q,.45,.07,"#e9b63c"),J(Q,at,.07,.45,"#e9b63c");for(let Q of E)for(let at of E)J(Q,at,2,2,"#0f1322");for(let Q of E)for(let at of E)for(let xt of[-1.28,1.28])for(let Ut=-2;Ut<=2;Ut++)J(Q+Ut*.38,at+xt,.2,.44,"#c9d2ea"),J(Q+xt,at+Ut*.38,.44,.2,"#c9d2ea");for(let Q of A)for(let at of A){let xt=!Q&&!at;J(Q,at,5.7,5.7,"#39446f"),J(Q,at,5.5,5.5,xt?"#164533":"#171d36"),C.strokeStyle=xt?"#2f9d6b":"#31598c",C.lineWidth=4;for(let Ut=0;Ut<4;Ut++)for(let Lt of[-1,1])C.beginPath(),C.moveTo(B(Q+Lt*2.6),B(at-2.1+Ut*1.4)),C.lineTo(B(Q+Lt*2.1),B(at-2.1+Ut*1.4)),C.lineTo(B(Q+Lt*1.7),B(at-1.7+Ut*1.4)),C.stroke(),C.beginPath(),C.moveTo(B(Q-2.1+Ut*1.4),B(at+Lt*2.6)),C.lineTo(B(Q-2.1+Ut*1.4),B(at+Lt*2.1)),C.lineTo(B(Q-1.7+Ut*1.4),B(at+Lt*1.7)),C.stroke()}}),D=c(L,new Ve(27.9,27.9),new nn({map:T,roughness:.6,metalness:.15}),0,-.09,0);D.rotation.x=-s,D.castShadow=!1;let H=c(t,new Ve(400,400),new nn({color:"#0a1a34",roughness:.4,metalness:.5}),0,-3.3,0,!1);H.rotation.x=-s;let F=[y(6,14,"#141b38",["#ffd89a","#8fd8ff"]),y(4,12,"#181636",["#c9b2ff","#ffd89a"]),y(8,16,"#101c34",["#8fd8ff","#dff2ff"])];F.forEach(C=>C.emissiveIntensity=.42);for(let C=0;C<62;C++){let k=C%2,z=-58+Math.floor(C/2)/30*74+m()*2,B=-25-m()*26,J=2.4+m()*2.6,Q=4+m()*m()*17,at=k?B:z,xt=k?z:B;if(xt<-13&&at>-1&&at<9&&xt>-40)continue;let Ut=h(t,J,Q,J,F[C%3],at,-3.3,xt);Ut.castShadow=Ut.receiveShadow=!1,C%5===0&&(h(t,J*.55,Q*.28,J*.55,F[(C+1)%3],at,Q-3.3,xt).castShadow=!1,d(t,.13,l(i.red,1.8),at,Q*1.28-3.1,xt))}let V=f(t,4,0,-14),X=o("#8c7a6d",.9);h(V,2.3,.35,34,o("#3a4166"),0,-.45,-17);for(let C of[-1.15,1.15])h(V,.06,.06,34,l(i.cyan,1.2),C,-.08,-17);for(let C of[-6.5,-20.5]){for(let k of[-1.35,0,1.35])h(V,.5,9.2,.9,X,k,-3.3,C);h(V,3.5,1.5,1,X,0,5.3,C),h(V,3.8,.3,1.3,o("#a39182",.9),0,6.8,C);for(let k of[-.68,.68]){let z=c(V,new In(.44,.44,.94,3),X,k,5.28,C);z.rotation.x=s}}let K=C=>{let k=-C;return k<6.5?7*Math.pow(k/6.5,1.6):k<20.5?.7+6.3*Math.pow((k-13.5)/7,2):7*Math.pow(Math.max(0,1-(k-20.5)/13.5),1.5)},W=[];for(let C of[-1.2,1.2]){let k=[];for(let z=0;z>=-34;z-=.5)k.push(new I(C,K(z),z)),z%1===0&&W.push(new I(C,-.1,z),new I(C,K(z),z));c(V,new Ea(new $i(k),90,.055,6),l(i.cyan,1.4),0,0,0,!1)}V.add(new Zi(new Te().setFromPoints(W),new Di({color:"#7fb4ff",transparent:!0,opacity:.4})));let it=Array.from({length:10},(C,k)=>d(V,.13,l(k%2?i.pink:i.white,2.2),0,0,0));M.push(C=>it.forEach((k,z)=>{let B=(C*.07+z/10)%1,J=-34*(z%2?B:1-B);k.position.set(z%2?1.2:-1.2,K(J),J)})),Vn.localClippingEnabled=!0,[0,s].forEach((C,k)=>{let z=f(t,0,0,0,C);h(z,26.8,1.75,.06,o("#070a16"),0,-2.75,14.01),h(z,26.8,.06,.1,l(i.amber,1.2),0,-.98,14.03),h(z,26.8,.05,.1,l(i.cyan,1),0,-2.78,14.03);let B=k?new I(0,0,1):new I(1,0,0),J=[new yn(B,13.3),new yn(B.clone().negate(),13.3)],Q=new nn({color:"#b8c2dc",roughness:.35,metalness:.6,clippingPlanes:J}),at=new Pe({clippingPlanes:J,map:_(512,128,Ut=>{Ut.fillStyle="#9aa6c6",Ut.fillRect(0,0,512,128),Ut.fillStyle="#ffe7b5";for(let Lt=0;Lt<4;Lt++)Ut.fillRect(24+Lt*122,20,88,52);Ut.fillStyle="#2f6bff",Ut.fillRect(0,88,512,16)})}),xt=f(z);for(let Ut=0;Ut<4;Ut++)h(xt,4.3,1.15,.3,Q,Ut*4.5,-2.6,14.1),c(xt,new Ve(4.2,1.05),at,Ut*4.5,-2.02,14.27,!1);M.push(Ut=>xt.position.x=(Ut*5.5+k*21)%52-34),["A","I"].forEach((Ut,Lt)=>c(z,new fr(.36,28),new Pe({map:_(128,128,ge=>{ge.fillStyle=Lt?"#ff5fb4":"#2f7bff",ge.fillRect(0,0,128,128),ge.fillStyle="#fff",ge.font="700 88px 'Helvetica Neue', Arial, sans-serif",ge.textAlign="center",ge.textBaseline="middle",ge.fillText(Ut,64,70)})}),-.45+Lt*.9,-.57,14.05,!1))});let j={},G=(C,k,z,B,J)=>{let Q=f(t,k,0,z);J(Q);let at=c(Q,r,new Pe({visible:!1}),0,B/2,0,!1);at.scale.set(5.8,B,5.8),at.userData.stop=C;let xt=c(Q,new es(4,4.2,4,1,Math.PI/4),new Pe({color:i.cyan,transparent:!0,opacity:0}),0,.03,0,!1);xt.rotation.x=-s,j[C]={g:Q,hit:at,ring:xt,height:B,lift:0}},ut=(C,k,z,B,J,Q,at)=>{for(let xt=0;xt<k;xt++){let Ut=-z/2+z*xt/(k-1);u(C,.16,.19,B,at,Ut,J,Q,14),h(C,.46,.12,.46,at,Ut,J+B,Q)}},wt=(C,k,z,B,J,Q,at)=>{let xt=_(2048,96,(Lt,ge,pe)=>{Lt.fillStyle="#05070f",Lt.fillRect(0,0,ge,pe),Lt.fillStyle=z,Lt.font="700 62px 'Segoe UI', Arial, sans-serif",Lt.textBaseline="middle";let Qe=Lt.measureText(k).width;Lt.save(),Lt.scale(ge/Qe,1),Lt.fillText(k,0,pe/2+4),Lt.restore()});xt.wrapS=bs,xt.repeat.x=.34;let Ut=new Pe({map:xt,toneMapped:!1});p(C,Lt=>c(Lt,new Ve(B,J),Ut,0,Q,at,!1)),M.push(Lt=>xt.offset.x=Lt*.035%1)},jt=(C,k,z,B,J)=>{for(let Q of[-.32,.32])for(let at of[-.32,.32])h(C,.07,.6,.07,o("#59648f"),k+Q,z,B+at);u(C,.52,.52,.8,o("#96603c",.9),k,z+.6,B,16),u(C,.02,.6,.42,o("#5b3a26",.9),k,z+1.4,B,16),c(C,new Pn(.54,.035,6,28),l(J,1.8),k,z+1,B,!1).rotation.x=s};G("skills",-8,-8,13,C=>{let k=y(6,10,"#2a335f",["#ffe0a3",i.cyan,"#dff6ff"]);h(C,5.1,.4,5.1,o("#3a4577"),0,-.05,0),[[4.5,2.7,.35],[3.7,3.7,3.05],[2.8,2.2,6.75],[1.9,1.3,8.95]].forEach(([J,Q,at],xt)=>{h(C,J,Q,J,k,0,at,0),R(C,J+.05,J+.05,at+Q,xt%2?i.violet:i.cyan)}),u(C,.3,.75,.9,o("#aab6dd",.3,.8),0,10.25,0,8),u(C,.04,.12,2.2,o("#aab6dd",.3,.8),0,11.1,0,8),d(C,.14,l(i.red,2.4),0,13.3,0),v(C,["SKILLS"],i.cyan,3.7,1.35,1.95,2.25),wt(C,"PYTHON   \u25B2   STATISTICS   \u25B2   TIME SERIES   \u25B2   SQL   \u25B2   MACHINE LEARNING   \u25B2   R   \u25B2   ",i.green,4.5,.46,.8,2.29),p(C,J=>{h(J,3.2,2.8,.12,o("#070b1a"),0,3.5,1.88);let Q=4.2;for(let at=0;at<9;at++){let xt=(m()-.4)*.85,Ut=Math.max(.12,Math.abs(xt)),Lt=xt>0?i.green:i.red,ge=sn.clamp(Math.min(Q,Q+xt),3.75,5.4);h(J,.19,Ut,.05,l(Lt,1.5),-1.32+at*.33,ge,1.97),h(J,.045,Ut+.36,.04,l(Lt,1.2),-1.32+at*.33,ge-.18,1.96),Q=sn.clamp(Q+xt,3.9,5.5)}});let z=f(C,2.45,.35,2.45,Math.PI/4),B=o("#c08a3e",.3,.8);h(z,.4,.42,.95,B,0,.25,0),h(z,.32,.32,.34,B,0,.3,.6);for(let J of[-.13,.13]){for(let Q of[-.34,.34])h(z,.11,.28,.11,B,J,0,Q);h(z,.05,.2,.05,l(i.white,1.3),J*1.5,.6,.66),h(z,.06,.05,.02,l(i.red,2.2),J*.7,.48,.78)}}),G("vault",8,0,6.4,C=>{let k=o("#aab3d3",.65);h(C,5.3,.2,5.3,k,0,-.05,0),h(C,5,.2,5,k,0,.15,0),h(C,3.5,3,3.5,o("#46517f",.6),0,.35,0),h(C,4.9,.55,4.9,k,0,3.35,0),h(C,5.1,.16,5.1,o("#cbd3ec",.6),0,3.9,0),R(C,5.12,5.12,4.08,i.amber),h(C,4.7,1,4.7,k,0,4.06,0),p(C,z=>{ut(z,6,4.3,2.85,.35,2.15,k);let B=new Fi([[-2.5,0],[2.5,0],[0,1.15]].map(at=>new ht(...at)));c(z,new ts(B,{depth:4.9,bevelEnabled:!1}),k,0,5.05,-2.45);for(let at of[-1,1]){let xt=h(z,2.76,.07,.07,l(i.amber,1.5),at*1.25,5.59,2.47);xt.rotation.z=-at*Math.atan(1.15/2.5)}[.3,.42,.62,.42,.3].forEach((at,xt)=>{let Ut=-1.1+xt*.55;h(z,.16,at,.12,o("#eef2ff",.6),Ut,5.1,2.48),d(z,.075,o("#eef2ff",.6),Ut,5.17+at,2.5)});let J=u(z,.92,.92,.25,o("#c3cbe6",.25,.85),0,0,1.85,40);J.rotation.x=s,J.position.y=1.75,c(z,new Pn(.98,.055,8,44),l(i.amber,1.7),0,1.75,1.98,!1);let Q=f(z,0,1.75,2.05);for(let at=0;at<3;at++){let xt=c(Q,r,o("#3b4570",.3,.8),0,0,0);xt.scale.set(1.1,.1,.08),xt.rotation.z=at*Math.PI/3}M.push(at=>Q.rotation.z=Math.sin(at*.5)*1.6)}),v(C,["DATA PRIVACY"],i.amber,4.2,.82,4.57,2.32),wt(C,"0110 1001 0011 1010 0101 1100 1001 0110 0011 1101 0100 1011 ",i.amber,4.86,.34,3.62,2.47)}),G("mint",8,-8,8.6,C=>{h(C,5.1,.4,5.1,o("#4a3a6a"),0,-.05,0),h(C,3.9,6.2,3.9,y(5,7,"#2c2148",["#ffd9a0",i.pink]),0,.35,0),R(C,3.95,3.95,6.55,i.pink);let k=[["INFORM","#1450ff","#ffffff"],["PERSUADE","#ff2f7e","#fff3c4"],["ENTERTAIN","#ffb300","#33104a"]].map(([J,Q,at])=>new Pe({color:"#d5d5dd",map:_(512,192,(xt,Ut,Lt)=>{xt.fillStyle=Q,xt.fillRect(0,0,Ut,Lt),xt.fillStyle=at,xt.font="800 84px 'Segoe UI', Arial, sans-serif",xt.textAlign="center",xt.textBaseline="middle",xt.fillText(J,Ut/2,82,Ut-40),xt.font="600 30px 'Segoe UI', Arial, sans-serif",xt.fillText("> write a prompt to "+J.toLowerCase(),Ut/2,152,Ut-40)})})),z=[];p(C,J=>{[2.75,1.45].forEach((Q,at)=>{h(J,3.7,1.24,.14,o("#0a0d1c"),0,Q-.62,2),z.push([c(J,new Ve(3.55,1.1),k[at],0,Q,2.09,!1),at])}),h(J,3.7,1.24,.14,o("#0a0d1c"),0,5.18,2),z.push([c(J,new Ve(3.55,1.1),k[2],0,5.8,2.09,!1),2])}),M.push(J=>z.forEach(([Q,at])=>Q.material=k[(Math.floor(J/2.6)+at)%3])),v(C,["MINT"],i.pink,3.9,1.1,4.3,1.95),u(C,.05,.07,2.1,o("#aab6dd",.3,.8),0,6.55,0,8);let B=c(C,new gr(.46,1),new nn({color:"#ffffff",emissive:i.pink,emissiveIntensity:.7,roughness:.15,metalness:.5,flatShading:!0}),0,8,0,!1);M.push(J=>{B.position.y=7.75+Math.cos(J*.45)*.65,B.rotation.y=J})}),G("library",0,-8,6.6,C=>{let k=o("#b9c3cf",.7);h(C,5.3,.2,5.3,k,0,-.05,0),h(C,5,.2,5,k,0,.15,0),h(C,3.7,2.1,3.7,o("#3d5f62"),0,.35,0),h(C,4.9,.95,4.9,k,0,2.45,0),R(C,4.95,4.95,3.42,i.green),p(C,J=>{ut(J,5,4.2,1.95,.35,2.15,k);for(let Q of[-1.05,0,1.05])h(J,.62,1.15,.08,l("#ffdca6",.95),Q,.35,1.88),c(J,new fr(.31,20,0,Math.PI),l("#ffdca6",.95),Q,1.5,1.92,!1)}),v(C,["HYNEST"],i.green,4.6,.75,2.93,2.36);let z=f(C,0,3.42,0);["#d9574a","#e8a83c","#3f9c86","#4a6fd1","#8a5bd0"].forEach((J,Q)=>{let at=f(z,0,Q*.5,0,(Q%3-1)*.1);h(at,3,.08,2.5,o(J)),h(at,3,.08,2.5,o(J),0,.4,0),h(at,.1,.46,2.5,o(J),-1.46,0,0),h(at,2.8,.32,2.35,o("#efe6d2",.95),.02,.08,0)});for(let J of[-1.75,1.75])for(let Q of[-1.5,1.5])u(C,.07,.07,3,o("#8fa0c8",.35,.8),J,3.42,Q,10);let B=f(C);h(B,3.8,.22,3.3,o("#5b6a96",.35,.7)),R(B,3.82,3.32,.1,i.green),M.push(J=>{let Q=.78+.22*Math.cos(J*.8);z.scale.y=Q,B.position.y=3.44+2.5*Q});for(let[J,Q,at]of[[-1.5,2.72,0],[1.6,2.72,0]]){let xt=f(C,J,.1,Q,at),Ut=o("#d3dbe6",.4,.4);h(xt,.42,.18,.55,o("#76839f")),h(xt,.3,.3,.45,Ut,0,.18,-.02),h(xt,.42,.42,.16,o("#c58d3f",.6),0,.36,.16),h(xt,.26,.26,.18,Ut,0,.44,.24);for(let Lt of[-.06,.06])h(xt,.05,.05,.02,l(i.green,2.2),Lt,.58,.34)}}),G("market",-8,0,8.8,C=>{h(C,5.1,.4,5.1,o("#4a4157"),0,-.05,0);let k=f(C,0,0,0,Math.PI/4),z=at=>{let xt=new Fi;return xt.moveTo(-2.35-at,1.65+at),xt.lineTo(-.36-at,-2.35),xt.absarc(0,-2.35,.36+at,Math.PI,Math.PI*2,!1),xt.lineTo(2.35+at,1.65+at),xt.closePath(),xt},B=(at,xt,Ut,Lt)=>{let ge=c(k,new ts(z(Ut),{depth:xt,bevelEnabled:!1,curveSegments:14}),Lt,0,at,0,!Lt.isMeshBasicMaterial);ge.rotation.x=-s},J=y(4,4,"#a98f78",["#ffd89a","#fff0cf","#ffe7b5"]);for(let at of[J.map,J.emissiveMap])at.wrapS=at.wrapT=bs,at.repeat.set(.5,.42);let Q=o("#cdb79c",.8);B(.35,1.5,.05,Q),B(1.85,.12,.14,Q),B(1.97,5.6,0,J),B(5.95,.12,.1,Q),B(7.57,.22,.12,Q),B(7.79,.3,.3,Q),B(8.09,.07,.32,l(i.amber,1.4)),B(8.16,.3,.08,Q),h(k,2.3,1.2,.9,l("#ffd595",.9),0,.35,2.5),h(k,2.5,.12,1.1,o("#6d5a48"),0,2.72,2.5);for(let at=0;at<7;at++)h(k,.36,.08,.7,o(at%2?"#fff1dc":"#2f9d5f"),-1.08+at*.36,1.5,3.15).rotation.x=.4;["#3f9c86","#e8a83c","#8a5bd0","#d9574a"].forEach((at,xt)=>{h(k,.42,.28,.34,o("#8a6239"),-.8+xt*.53,.35,3.12),h(k,.35,.1,.27,o(at),-.8+xt*.53,.61,3.12)}),w(k,["CAT-SR"],i.amber,2.7,.95,0,2.24,3.02)}),G("shield",-8,8,8,C=>{let k=o("#6fc0a6",.55,.25),z=o("#4f9683",.6,.25);h(C,5.1,.4,5.1,o("#33506a"),0,-.05,0),h(C,2.7,.5,2.7,o("#a99c88",.9),0,.35,0),u(C,.95,1.2,1.5,o("#bdb09b",.9),0,.85,0,4).rotation.y=Math.PI/4;let B=f(C,0,2.35,0,Math.PI/4);u(B,.42,.78,2.1,k,0,0,0,9);for(let Lt=0;Lt<9;Lt++)h(B,.09,2,.09,z,Math.cos(Lt*.698)*.6,0,Math.sin(Lt*.698)*.6).rotation.set(Math.sin(Lt*.698)*-.16,0,Math.cos(Lt*.698)*.16);h(B,.95,.42,.55,k,0,1.95,0),d(B,.29,k,0,2.66,0).castShadow=!0,h(B,.34,.08,.04,l(i.cyan,2),0,2.66,.27),u(B,.34,.31,.12,z,0,2.83,0,18);for(let Lt=0;Lt<7;Lt++){let ge=Lt/6*Math.PI,pe=h(B,.05,.42,.05,l(i.cyan,1.4),Math.cos(ge)*.42,2.86+Math.sin(ge)*.2,0);pe.rotation.z=ge-s}let J=h(B,.2,1.3,.2,k,.55,2.2,0);J.rotation.z=-.16,u(B,.24,.1,.3,o("#d6a94a",.3,.8),.68,3.45,0,12);let Q=c(B,new pa(.19,.6,10),l(i.amber,2),.68,4.02,0,!1);h(B,.42,.68,.1,l("#5fd8ff",.9),-.5,1.35,.42).rotation.set(-.2,.3,.15);let xt=c(C,new gr(2.75,2),new Pe({color:i.cyan,wireframe:!0,transparent:!0,opacity:.16}),0,3.3,0,!1);xt.scale.y=1.32;let Ut=[0,1,2].map(()=>c(C,new Ma(.16),l(i.red,2.2),0,0,0,!1));M.push(Lt=>{Q.scale.set(1,1+Math.sin(Lt*9)*.12,1),xt.rotation.y=Lt*.12,xt.material.opacity=.16+.06*Math.sin(Lt*2),Ut.forEach((ge,pe)=>{let Qe=Lt*.35+pe/3,Wn=Math.abs(Qe%1-.5),ci=pe*2.1+Math.floor(Qe)*1.3;ge.position.set(Math.cos(ci)*(2.8+Wn*3),3.6+Wn*2,Math.sin(ci)*(2.8+Wn*3))})}),v(C,["ADAPTIVE DEFENSE"],i.cyan,3.9,.9,.85,2.5)}),G("cinema",0,8,6,C=>{h(C,5.1,.4,5.1,o("#43376f"),0,-.05,0),h(C,4.3,3.3,4.3,o("#3a2d6b"),0,.35,0),h(C,4.6,.22,4.6,o("#251c4c"),0,3.65,0),R(C,4.64,4.64,3.87,i.violet),p(C,Q=>{for(let at of[-.85,0,.85])h(Q,.68,1.25,.1,l("#ffd3f0",.85),at,.36,2.17);h(Q,3.9,.26,1,o("#5a48a0"),0,1.83,2.55),[i.red,"#4f8dff",i.red].forEach((at,xt)=>h(Q,4.62,.07,.07,l(at,1.8),0,3.28+xt*.13,2.2)),h(Q,4,.06,.05,l(i.red,1.9),0,1.86,3.06);for(let at of[-1.3,-.43,.43,1.3])h(Q,.16,1.5,.1,o("#c9b7f0",.6),at,.36,2.2);for(let at=0;at<12;at++)d(Q,.075,l(at%2?i.amber:i.pink,2),-1.8+at*.327,1.95,3.08)}),v(C,["FEDHYPERGNN"],i.violet,3.9,.95,2.66,2.15);let k=f(C,2.25,0,2.25,Math.PI/4),z=_(128,768,(Q,at,xt)=>{Q.fillStyle="#c81f55",Q.fillRect(0,0,at,xt),Q.strokeStyle="#ffcf5c",Q.lineWidth=10,Q.strokeRect(8,8,at-16,xt-16),Q.fillStyle="#fff3cf",Q.font="800 84px 'Segoe UI', Arial, sans-serif",Q.textAlign="center",Q.textBaseline="middle",["R","A","D","I","O","","C","I","T","Y"].forEach((Ut,Lt)=>Q.fillText(Ut,at/2,58+Lt*74-(Lt>5?32:0)))});h(k,.68,3.75,.2,o("#7a1236"),0,2.4,.25),c(k,new Ve(.62,3.65),new Pe({map:z,color:"#e8e0e4"}),0,4.28,.37,!1);let B=f(C,-.7,4.85,-.7,Math.PI/4),J=f(B);c(J,new Pn(.85,.09,8,36),l(i.violet,1.7),0,0,0,!1);for(let Q=0;Q<5;Q++)c(J,new Pn(.2,.05,6,18),l(i.pink,1.7),Math.cos(Q*1.2566)*.48,Math.sin(Q*1.2566)*.48,0,!1);M.push(Q=>J.rotation.z=Q*.6)}),G("work",8,8,4.4,C=>{h(C,5.1,.4,5.1,o("#2b5862"),0,-.05,0);let k=o("#e8f1f4",.6);h(C,4.3,.75,4.3,k,0,.35,0);for(let B=0;B<4;B++){let J=1.35+B*.2;u(C,J+.12,J,.38,k,0,1.15+B*.48,0,44),u(C,J-.05,J-.05,.1,l(i.green,.45),0,1.53+B*.48,0,44)}d(C,.55,new nn({color:"#c7f7ff",transparent:!0,opacity:.5,roughness:.1}),0,3.05,0),d(C,.2,l(i.cyan,1.4),0,3.2,0);let z=c(C,new Pn(1.5,.07,10,56),l(i.green,1.9),0,3.6,0,!1);z.rotation.x=s,M.push(B=>{z.position.y=3.65+Math.sin(B*1.4)*.28,z.scale.setScalar(1+.05*Math.sin(B*2.8))}),v(C,["PROJECTS"],i.green,3.2,.85,.78,2.2)}),G("about",0,0,10,C=>{let k=o("#d9d6cb",.7),z="#9fd4ff",B=(J,Q,at,xt)=>{let Ut=f(C,J,-.05,Q,J+Q);Ut.scale.setScalar(at),u(Ut,.07,.13,1.1,o("#7a5a44",.9),0,0,0,8);let Lt=[[0,1.2,0],[-.5,1.65,.2],[.5,1.6,-.15],[.1,1.75,.5],[-.1,1.7,-.5],[-.3,2.2,.05],[.35,2.15,.15],[0,2.6,0]].map(pe=>new I(...pe));Lt.forEach(pe=>d(Ut,.13,l(xt,1.3),pe.x,pe.y,pe.z));let ge=[];Lt.forEach((pe,Qe)=>Lt.forEach((Wn,ci)=>ci>Qe&&pe.distanceTo(Wn)<.95&&ge.push(pe,Wn))),Ut.add(new Zi(new Te().setFromPoints(ge),new Di({color:xt,transparent:!0,opacity:.7})))};for(let[J,Q,at]of[[-2.45,2.45,.8],[2.45,-2.45,.8],[-2.45,-2.45,.9]])B(J,Q,at,i.green);for(let J=0;J<4;J++)h(C,5.3-J*.32,.17,5.3-J*.32,k,0,-.05+J*.17,0);h(C,3.3,2.3,3.3,o("#c9c5b8",.8),0,.62,0),p(C,J=>{h(J,1,1.5,.05,l("#ffd89a",.9),0,.65,1.66),ut(J,7,3.5,1.95,.63,1.98,k)}),h(C,4.35,.75,4.35,k,0,2.58,0),R(C,4.4,4.4,3.36,z),p(C,J=>w(J,["COLUMBIA UNIVERSITY"],z,4.1,.62,0,2.95,2.36,"#0c2340")),h(C,3.3,.7,3.3,k,0,3.33,0),u(C,1.45,1.55,.75,k,0,4.03,0,8),u(C,1.5,1.5,.08,l(z,1.3),0,4.76,0,40),c(C,new hn(1.4,36,14,0,Math.PI*2,0,s),o("#a9c3c0",.5,.3),0,4.84,0)});let et={vault:[["BROAD ST","WALL ST"],["BROAD ST","EXCHANGE PL"]],mint:[["BROADWAY","W 42 ST"],["7 AV","W 42 ST"]],library:[["5 AV","W 42 ST"],["5 AV","W 40 ST"]],skills:[["5 AV","W 34 ST"],["5 AV","W 33 ST"]],market:[["5 AV","E 23 ST"],["BROADWAY","E 23 ST"]],shield:[["LIBERTY ISLAND","NY HARBOR"],["LIBERTY ISLAND","NY HARBOR"]],cinema:[["6 AV","W 50 ST"],["6 AV","W 51 ST"]],work:[["5 AV","E 89 ST"],["5 AV","E 88 ST"]],about:[["BROADWAY","W 116 ST"],["AMSTERDAM AV","W 116 ST"]]},Tt=C=>{let k=.75+C.length*.15,z=_(k*160,80,(B,J,Q)=>{B.fillStyle="#0a7a4b",B.fillRect(0,0,J,Q),B.strokeStyle=B.fillStyle="#f4fff9",B.lineWidth=3,B.strokeRect(5,5,J-10,Q-10),B.font="700 46px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",B.textAlign="center",B.textBaseline="middle",B.fillText(C,J/2,Q/2+3,J-26)});return{width:k,face:new Pe({map:z,toneMapped:!1})}},Pt={},qt=C=>Pt[C]||=Tt(C),It=(C,{width:k,face:z},B)=>{h(C,k+.05,.53,.05,o("#0a5a38"),0,B-.265,.1),c(C,new Ve(k,.48),z,0,B,.135,!1)},Xt=[];for(let[C,[k,z]]of Object.entries(et)){let{x:B,z:J}=j[C].g.position;for(let[Q,at,xt,Ut]of[[-5.32,2.68,k,!0],[2.68,-5.32,z,!0],[-2.75,2.75,k,!1]]){let Lt=f(t,B+Q,0,J+at);u(Lt,.06,.08,3.2,o("#8b95ad",.4,.7),0,-.05,0,10),It(Lt,qt(xt[1]),2.35),It(f(Lt,0,0,0,s),qt(xt[0]),2.92),Lt.userData={size:0,id:C,far:Ut},Xt.push(Lt)}}let dt=(C,k)=>{let z=C*2,B=(k%(z*4)+z*4)%(z*4),J=Math.floor(B/z),Q=B-J*z-C;return[[Q,C,s],[C,-Q,Math.PI],[-Q,-C,-s],[-C,Q,0]][J]},gt=()=>{let C=f(t),k=o("#ffc21a",.35,.2);h(C,.66,.26,1.35,k,0,.1,0),h(C,.56,.26,.68,o("#11182e",.2,.5),0,.36,-.06),h(C,.58,.05,.62,k,0,.62,-.06),h(C,.32,.1,.12,l("#fff3b8",1.3),0,.67,.1),u(C,.09,.09,.13,l(i.cyan,1.7),0,.67,-.16,12);for(let B of[-.22,.22]){h(C,.14,.09,.03,l(i.white,1.8),B,.2,.68),h(C,.14,.08,.03,l(i.red,1.6),B,.2,-.68);for(let J of[-.42,.42])h(C,.12,.22,.26,o("#0a0c16"),B*1.36,-.05,J)}let z=c(C,new es(.75,.8,32),new Pe({color:i.cyan,transparent:!0,side:un}),0,.02,0,!1);return z.rotation.x=-s,M.push(B=>{let J=B*.7%1;z.scale.setScalar(.6+J*.9),z.material.opacity=.7*(1-J)}),C},_t=[[4.5,0,2.2],[4.5,18,2.2],[3.5,5,-1.9],[12.5,0,2.8],[12.5,34,2.8],[12.5,70,2.8],[11.5,20,-2.4],[11.5,60,-2.4]].map(([C,k,z])=>({m:gt(),r:C,o:k,v:z}));M.push(C=>_t.forEach(({m:k,r:z,o:B,v:J})=>{let[Q,at,xt]=dt(z,C*J+B);k.position.set(Q,0,at),k.rotation.y=xt+(J<0?Math.PI:0)}));let Ct=[i.cyan,i.pink].map(C=>{let k=f(t);h(k,.5,.16,.5,o("#dfe5f7",.4,.4)),h(k,.42,.3,.42,o("#c98d4c"),0,-.34,0);for(let z of[-.42,.42])for(let B of[-.42,.42])u(k,.22,.22,.03,l(C,1.1),z,.14,B,16);return k});M.push(C=>Ct.forEach((k,z)=>{let B=C*(z?-.17:.22)+z*2,J=z?6:12;k.position.set(Math.cos(B)*J,8.6+z*2.6+Math.sin(C*1.1+z)*.4,Math.sin(B)*J),k.rotation.y=-B}));let st=new Float32Array(420*3);for(let C=0;C<420;C++){let k=m()*6.283,z=30+m()*70;st.set([Math.cos(k)*z,-18+m()*62,Math.sin(k)*z],C*3)}t.add(new ha(new Te().setAttribute("position",new tn(st,3)),new dr({color:"#7d92dd",size:.22,transparent:!0,opacity:.75})));let pt=6,ft=["home","story","lead"],At=["home","story","psg","lead","uni","me","vault","mint","library","skills","market","shield","cinema","work","about"],lt=At.length-1,Gt={home:["","Salem"],story:["","How I was drawn to AI"],psg:["","PSG College of Technology"],lead:["","Leading at PSG"],uni:["","Columbia University"],me:["","About me"],vault:["New York Stock Exchange","Privacy"],mint:["Times Square","Language models"],library:["New York Public Library","Compression"],skills:["Empire State Building","Skills"],market:["Flatiron Building","Recommendation"],shield:["Statue of Liberty","Security"],cinema:["Radio City Music Hall","Private recommendation"],work:["Guggenheim Museum","Projects"],about:["Low Library, Columbia","Contact"]},Mt=C=>document.getElementById(C),Vt=new Cc(e,Kn);Vt.enableDamping=!0,Vt.enablePan=!1,Vt.enableZoom=!1,Vt.minPolarAngle=.75,Vt.minAzimuthAngle=Math.PI/4-.75,Vt.maxAzimuthAngle=Math.PI/4+.75,Kn.style.touchAction="pan-y";let Jt=new Pc(Vn),oe=new Lc(t,e);Jt.addPass(oe),Jt.addPass(new Ir(new ht(256,256),.32,.55,.9)),Jt.addPass(new Dc);let N=1,Me=1,ee=-1,fe=!1,mt=null,xe=new ht,te=()=>At[Math.max(pt,ee)],Y=Kp(Gn,Vn,qi),b="globe",x=0,U=!1;function nt(){let C=N>640,k=te(),z=j[k],B={to:new I,pos:new I,fov:32,shift:new ht(C?Math.min(210,N*.16):0,C?0:Me*.21)};if(fe&&ee===lt){let J=Math.max(50,16.5/(Math.tan(sn.degToRad(16))*e.aspect));B.to.set(0,2.3,0),B.pos.set(1,.78,1).setLength(J).add(B.to),t.fog.near=J+15,t.fog.far=J+90,C&&(B.shift.x*=.62)}else if(fe){B.to.set(z.g.position.x,z.height*.42,z.g.position.z);let J=k==="skills"?[.42,.72,1]:k==="market"||k==="library"?[.5,.6,1]:[1,.5,1];B.pos.set(...J).setLength((z.height*1.5+13)*(C?1:1.55)).add(B.to)}else{let J=C?Math.max(13.5,z.height*1.55):Math.max(17,z.height*2.3);B.fov=50,B.to.set(z.g.position.x,z.height*.47,z.g.position.z),B.pos.set(.7,0,1).setLength(J).add(B.to).setY(2.7)}return B}let ot=({position:C,userData:k})=>(k.far?!fe&&ee>=pt&&k.id===te():fe)&&C.distanceTo(e.position)>7;function bt(C){Vt.target.copy(C.to),e.position.copy(C.pos),e.fov=C.fov,xe.copy(C.shift),e.setViewOffset(N,Me,xe.x,xe.y,N,Me),e.lookAt(C.to),Vt.maxPolarAngle=Math.max(1.38,Math.acos((C.pos.y-C.to.y)/C.pos.distanceTo(C.to))+.01),Vt.enabled=b==="city"}function Et(){N=Gn.clientWidth,Me=Gn.clientHeight;let C=Math.min(devicePixelRatio||1,1.75);Vn.setPixelRatio(C),Vn.setSize(N,Me,!1),Jt.setPixelRatio(C),Jt.setSize(N,Me),e.aspect=N/Me,Y.resize(N,Me,C),mt?mt.v=nt():bt(nt())}let q=At.map((C,k)=>{let z=document.createElement("button");return z.type="button",z.className="dot",z.setAttribute("aria-label",`Stop ${k+1}: ${Gt[C][1]}`),z.addEventListener("click",()=>$(k)),Mt("dots").append(z),z});function $(C){if(C>lt&&(fe=!1,C=0),C<0||C===ee)return;ee=C,C===lt&&(fe=!0);let k=At[C],z=k==="me"||k==="skills"?`<h3>${Gt[k][1]}</h3>`:"";Zp.innerHTML=z,ue(null),Zp.append(...document.querySelector(`main [data-stop="${k==="me"?"about":k==="about"?"contact":k}"]`).cloneNode(!0).childNodes),Wc.hidden=!0,Gn.classList.add("open"),ft.includes(k)?St(""):(St(Gt[k][1]),Mt("chapter").classList.toggle("on",!qi)),Mt("count").textContent=`${C+1} of ${lt+1}`,Mt("back").disabled=C===0,Mt("next").textContent=C===lt?"Start again":"Next",q.forEach((B,J)=>J===C?B.setAttribute("aria-current","step"):B.removeAttribute("aria-current")),C<pt?(mt=null,Vt.enabled=!1,Dt("globe",()=>ft.includes(k)?Y.show(k,St,ct):Y.to(k,ct))):b==="city"?P():(Y.to("dive"),Dt("city",P))}function St(C,k=""){let z=Mt("chapter");z.classList.toggle("on",!!C&&!qi),C&&(Mt("topic").textContent=C,z.querySelector("span").textContent=k,(k||C.endsWith("."))&&z.getAnimations().forEach(B=>B.finish()))}function Dt(C,k){clearTimeout(x);let z=()=>{b!==C&&(b=C,Y.hide(),C==="city"&&bt(nt())),Kn.classList.remove("dip"),k(C)};if(b===C)return z();x=setTimeout(()=>{Kn.classList.add("dip"),x=setTimeout(z,qi?0:450)},qi?0:C==="city"?1e3:0)}function P(C){let k=te(),z=!!C,B=nt(),J=e.position.distanceTo(B.pos),Q=z?1:sn.clamp(J/4.2,1.6,3);mt={t:qi?1:0,time:Q,from:Vt.target.clone(),a:e.position.clone(),f0:e.fov,s0:xe.clone(),v:B,walk:!fe&&!z},Vt.enabled=!1,At.slice(pt).forEach((at,xt)=>{let Ut=j[at],Lt=fe||at===k;Lt&&!Ut.want&&(Ut.wait=qi?0:fe?Q*.35+xt*.12:Q*.55),Lt||(Ut.wait=0),Ut.want=Lt})}function ct(){mt&&bt(mt.v),mt=null,Mt("chapter").classList.remove("on"),Wc.hidden=!1,Wc.scrollTop=0,Gn.contains(document.activeElement)||Wc.focus({preventScroll:!0})}Mt("back").disabled=!0,Mt("next").addEventListener("click",()=>Y.skip()||$(ee+1)),Mt("back").addEventListener("click",()=>$(ee-1)),Gn.addEventListener("keydown",C=>{C.key==="ArrowRight"&&ee<lt&&(Y.skip()||$(ee+1)),C.key==="ArrowLeft"&&$(ee-1)});let yt=new Na,Rt=new ht,Nt=C=>{let k=Kn.getBoundingClientRect();Rt.set((C.clientX-k.left)/k.width*2-1,-((C.clientY-k.top)/k.height)*2+1),yt.setFromCamera(Rt,e);let z=yt.intersectObjects(Object.values(j).filter(B=>B.want).map(B=>B.hit),!1);return z.length?z[0].object.userData.stop:null},Ft=null,ne=null,vt=null;function ue(C,k){vt=C;let z=Mt("spot");if(z.hidden=!C,!C)return;z.textContent=Gt[C][0];let B=Gn.getBoundingClientRect(),J=Math.min(k.clientX-B.left+16,N-z.offsetWidth-8),Q=Math.max(k.clientY-B.top-z.offsetHeight-10,8);z.style.transform=`translate(${J}px,${Q}px)`}Kn.addEventListener("pointerdown",C=>Ft=Gn.classList.contains("loading")?null:[C.clientX,C.clientY]),Kn.addEventListener("pointerup",C=>{if(mt||!Ft||Math.hypot(C.clientX-Ft[0],C.clientY-Ft[1])>7)return;if(ee<0)return $(0);if(b==="globe")return;let k=Nt(C);k&&$(fe?At.indexOf(k):ee+1)}),Kn.addEventListener("pointerdown",C=>ne=b==="globe"?[C.clientX,C.clientY]:null);for(let C of["pointerup","pointercancel"])addEventListener(C,()=>ne=null);Kn.addEventListener("pointermove",C=>{ne&&(Y.turn(C.clientX-ne[0],C.clientY-ne[1]),ne=[C.clientX,C.clientY]),C.pointerType==="mouse"&&(ue(mt||b==="globe"?null:Nt(C),C),Kn.classList.toggle("over",!!vt||ee<0))}),Kn.addEventListener("pointerleave",()=>ue(null));let Qt=!0,zt=0,de=0;for(let C of Object.values(j))Object.assign(C,{pop:0,wait:0,want:!1});t.fog.near=60,Et(),new IntersectionObserver(([C])=>Qt=C.isIntersecting).observe(Gn),new ResizeObserver(Et).observe(Gn);let Be=C=>C*C*(3-2*C),Fn=C=>1+2.7*Math.pow(C-1,3)+1.7*Math.pow(C-1,2);Vn.setAnimationLoop(C=>{let k=Math.min(.05,(C-zt)/1e3);if(zt=C,!(!Qt||document.hidden||document.querySelector("dialog[open]"))){if(qi||(de+=k),oe.scene=b==="globe"?Y.scene:t,oe.camera=b==="globe"?Y.camera:e,b==="globe"){!U&&!Gn.classList.contains("loading")&&(U=!0,ee<0&&Y.to("name",()=>Vn.compileAsync(t,e))),Y.frame(k),Jt.render(),Gn.dataset.ready="true";return}M.forEach(z=>z(de+4));for(let[z,B]of Object.entries(j)){B.wait>0?B.wait-=k:B.pop=qi?+B.want:sn.clamp(B.pop+(B.want?k/.75:-k/.4),0,1);let J=B.want?Fn(B.pop):B.pop*B.pop;B.g.visible=J>.01,B.g.scale.set(.7+.3*J,Math.max(.01,J),.7+.3*J),B.lift+=((z===vt||ee>=pt&&ee<lt&&z===te()?1:0)-B.lift)*Math.min(1,k*9),B.ring.material.opacity=B.lift}for(let z of Xt){let B=z.userData;B.size+=((ot(z)?1:0)-B.size)*Math.min(1,k*7),z.visible=B.size>.02,z.scale.setScalar(Math.max(.01,B.size))}if(mt){let{v:z}=mt;mt.t=Math.min(1,mt.t+k/mt.time);let B=Be(mt.t);Vt.target.lerpVectors(mt.from,z.to,Be(Math.min(1,mt.t*1.35))),e.position.lerpVectors(mt.a,z.pos,B),mt.walk&&(e.position.y+=Math.sin(mt.t*mt.time*9)*.06*Math.sin(mt.t*Math.PI)),e.fov=sn.lerp(mt.f0,z.fov,B),xe.lerpVectors(mt.s0,z.shift,B),e.setViewOffset(N,Me,xe.x,xe.y,N,Me),e.lookAt(Vt.target),mt.t===1&&ct()}else Vt.update();Jt.render(),Gn.dataset.ready="true"}})}});oy();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
