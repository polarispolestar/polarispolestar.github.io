(()=>{var Ne=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var Wp=(i,t)=>()=>{try{return t||i((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};function qp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function $r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nf(){let i=$r("canvas");return i.style.display="block",i}function ta(...i){let t="THREE."+i.shift();Zs?Zs("log",t,...i):console.log(t,...i)}function sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ae(...i){i=sf(i);let t="THREE."+i.shift();if(Zs)Zs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function le(...i){i=sf(i);let t="THREE."+i.shift();if(Zs)Zs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function fi(...i){let t=i.join(" ");t in Lu||(Lu[t]=!0,ae(...i))}function rf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Oi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Xh(i,t){return(i%t+t)%t}function Jp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Yp(i,t,e){return i!==t?(e-i)/(t-i):0}function jr(i,t,e){return(1-e)*i+e*t}function Kp(i,t,e,n){return jr(i,t,1-Math.exp(-e*n))}function Qp(i,t=1){return t-Math.abs(Xh(i,t*2)-t)}function Zp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function $p(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tm(i,t){return i+Math.floor(Math.random()*(t-i+1))}function em(i,t){return i+Math.random()*(t-i)}function nm(i){return i*(.5-Math.random())}function im(i){i!==void 0&&(Du=i);let t=Du+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sm(i){return i*Xr}function rm(i){return i*$s}function am(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function om(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ka(i){return Math.pow(2,Math.floor(Math.log2(i)))}function lm(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Jh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}function cm(){let i={enabled:!0,workingColorSpace:Qr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qr]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:nn},outputColorSpaceConfig:{drawingBufferColorSpace:nn}},[nn]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:nn}}}),i}function Ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?rl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ae("Texture: Unable to serialize Texture."),{})}function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}function ih(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}function qu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Oi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function wm(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ns,o),l===null)return null;Do.copy(o),Do.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Do);return c<e.near||c>e.far?null:{distance:c,point:Do.clone(),object:i}}function Uo(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,wo),i.getVertexAttribute("position",l,To),i.getVertexAttribute("position",c,Co);let h=wm(i,t,e,n,wo,To,Co,Qu);if(h){let u=new I;ia.getBarycoord(Qu,wo,To,Co,u),s&&(i.getVertexAttribute("uv",o,Ro),i.getVertexAttribute("uv",l,Io),i.getVertexAttribute("uv",c,Po),h.uv=new ct().addScaledVector(Ro,u.x).addScaledVector(Io,u.y).addScaledVector(Po,u.z)),r&&(i.getVertexAttribute("uv1",o,Ro),i.getVertexAttribute("uv1",l,Io),i.getVertexAttribute("uv1",c,Po),h.uv1=new ct().addScaledVector(Ro,u.x).addScaledVector(Io,u.y).addScaledVector(Po,u.z)),a&&(i.getVertexAttribute("normal",o,Ju),i.getVertexAttribute("normal",l,Yu),i.getVertexAttribute("normal",c,Ku),h.normal=new I().addScaledVector(Ju,u.x).addScaledVector(Yu,u.y).addScaledVector(Ku,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new I,materialIndex:0};ia.getNormal(wo,To,Co,d.normal),h.face=d,h.barycoord=u}return h}function Oo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(cl.fromBufferAttribute(o,s),hl.fromBufferAttribute(o,r),e.distanceSqToSegment(cl,hl,ch,nd)>n)return;ch.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ch);if(!(c<t.near||c>t.far))return{distance:c,point:nd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}function ad(i,t,e,n,s,r,a){let o=xh.distanceSqToPoint(i);if(o<e){let l=new I;xh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}function Yh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}function cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Rm(i,t){let e=1-i;return e*e*t}function Im(i,t){return 2*(1-i)*i*t}function Pm(i,t){return i*i*t}function Jr(i,t,e,n){return Rm(i,t)+Im(i,e)+Pm(i,n)}function Lm(i,t){let e=1-i;return e*e*e*t}function Dm(i,t){let e=1-i;return 3*e*e*i*t}function Um(i,t){return 3*(1-i)*i*i*t}function Nm(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return Lm(i,t)+Dm(i,e)+Um(i,n)+Nm(i,s)}function Fm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=lf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Gm(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return _a(r,a,e,o,l,c,0),a}function lf(i,t,e,n,s){let r;if(s===Zm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=hd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=hd(a/n|0,i[a],i[a+1],r);return r&&cr(r,r.next)&&(va(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Be(e.prev,e,e.next)===0)){if(va(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function _a(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Xm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Om(i,n,s,r):Bm(i)){t.push(l.i,i.i,c.i),va(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=km(ys(i),t),_a(i,t,e,n,s,r,2)):a===2&&zm(i,t,e,n,s,r):_a(ys(i),t,e,n,s,r,1);break}}}function Bm(i){let t=i.prev,e=i,n=i.next;if(Be(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&qr(s,o,r,l,a,c,p.x,p.y)&&Be(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Om(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Be(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),_=Math.max(o,l,c),g=Math.max(h,u,d),m=vh(f,p,t,e,n),x=vh(_,g,t,e,n),E=i.prevZ,v=i.nextZ;for(;E&&E.z>=m&&v&&v.z<=x;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&qr(o,h,l,u,c,d,E.x,E.y)&&Be(E.prev,E,E.next)>=0||(E=E.prevZ,v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&qr(o,h,l,u,c,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;E&&E.z>=m;){if(E.x>=f&&E.x<=_&&E.y>=p&&E.y<=g&&E!==s&&E!==a&&qr(o,h,l,u,c,d,E.x,E.y)&&Be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;v&&v.z<=x;){if(v.x>=f&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&qr(o,h,l,u,c,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function km(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&hf(n,e,e.next,s)&&xa(n,s)&&xa(s,n)&&(t.push(n.i,e.i,s.i),va(e),va(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function zm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ym(a,o)){let l=uf(a,o);a=ys(a,a.next),l=ys(l,l.next),_a(a,t,e,n,s,r,0),_a(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=lf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Jm(c))}s.sort(Hm);for(let r=0;r<s.length;r++)e=Vm(s[r],e);return e}function Hm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vm(i,t){let e=Wm(i,t);if(!e)return t;let n=uf(e,i);return ys(n,n.next),ys(e,e.next)}function Wm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&cf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);xa(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&qm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function qm(i,t){return Be(i.prev,i,t.prev)<0&&Be(t.next,i,i.next)<0}function Xm(i,t,e,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,jm(s)}function jm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Jm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function qr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&cf(i,t,e,n,s,r,a,o)}function Ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Km(i,t)&&(xa(i,t)&&xa(t,i)&&Qm(i,t)&&(Be(i.prev,i,t.prev)||Be(i,t.prev,t))||cr(i,t)&&Be(i.prev,i,i.next)>0&&Be(t.prev,t,t.next)>0)}function Be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function hf(i,t,e,n){let s=Ho(Be(i,t,e)),r=Ho(Be(i,t,n)),a=Ho(Be(e,n,i)),o=Ho(Be(e,n,t));return!!(s!==r&&a!==o||s===0&&Go(i,e,t)||r===0&&Go(i,n,t)||a===0&&Go(e,i,n)||o===0&&Go(e,t,n))}function Go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ho(i){return i>0?1:i<0?-1:0}function Km(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function xa(i,t){return Be(i.prev,i,i.next)<0?Be(i,t,i.next)>=0&&Be(i,i.prev,t)>=0:Be(i,t,i.prev)<0||Be(i,i.next,t)<0}function Qm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function uf(i,t){let e=yh(i.i,i.x,i.y),n=yh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function hd(i,t,e,n){let s=yh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}function ud(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function dd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}function t0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function fd(i,t,e){let n=`${i.x},${i.y},${i.z}-${t.x},${t.y},${t.z}`,s=`${t.x},${t.y},${t.z}-${i.x},${i.y},${i.z}`;return e.has(n)===!0||e.has(s)===!0?!1:(e.add(n),e.add(s),!0)}function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(pd(s))s.isRenderTargetTexture?(ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(pd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function pd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function e0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function s0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function r0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=df(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=s0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function md(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function gd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}function a0(){this._document.hidden===!1&&this.reset()}function bd(i,t){return i.distance-t.distance}function wh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)wh(r[a],t,e,!0)}}function $h(i,t,e,n){let s=A0(n);switch(e){case kh:return i*t;case Nl:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case ss:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case zh:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Ol:return i*t*4/s.components*s.byteLength;case Va:case Wa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qa:case Xa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:case Hl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Gl:return Math.max(i,8)*Math.max(t,8)/2;case Vl:case Wl:case Xl:case jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ql:case ja:case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case $l:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case cc:case hc:case uc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ja:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function A0(i){switch(i){case Rn:case Nh:return{byteLength:1,components:1};case xr:case Fh:case an:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case si:case Ll:case En:return{byteLength:4,components:1};case Bh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var ts,es,Md,Ch,Ed,Ss,wd,Ar,ns,qe,Mn,Ni,_r,Ms,Rh,Ih,Td,Es,Cd,Rd,Id,Pd,Ld,Dd,Ud,Nd,Ph,Lh,Fd,Bd,Od,kd,zd,Gd,Hd,Vd,Wd,Ko,Qo,Zo,Ks,$o,tl,el,nl,Il,qd,Xd,gi,Na,Fa,Ba,ws,Oa,ka,za,Dh,Fi,is,Ga,Ha,_s,di,il,Oe,Pl,Uh,sn,jd,Ts,Rn,Nh,Fh,xr,Ll,si,En,an,Dl,Ul,Cs,Bh,Oh,kh,zh,ri,pi,Ai,Nl,Fl,ss,Bl,Ol,Va,Wa,qa,Xa,kl,zl,Gl,Hl,Vl,Wl,ql,Xl,jl,ja,Jl,Yl,Kl,Ql,Zl,$l,tc,ec,nc,ic,sc,rc,ac,oc,lc,cc,hc,uc,dc,fc,Ja,pc,Kr,sl,Jo,mh,gh,Ah,_h,Jd,Ya,Yd,Bi,nn,Qr,Zr,Ee,Yo,Kd,Qd,Zd,$d,Gh,tf,ef,Hh,Vh,Wh,qh,qn,Qs,Xp,Lu,Zs,af,ni,fn,Du,Xr,$s,tn,ct,vn,I,Hc,Uu,de,Vc,Nu,Fu,ve,Ds,rl,hm,tr,um,qc,yn,Me,al,We,ea,ol,be,Us,Zn,dm,fm,Gi,mo,Dn,Bu,Ou,mi,er,pm,ku,Ns,Mi,go,Or,mm,gm,zu,Gu,Hu,Vu,Am,Fs,Xc,jc,Jc,Ze,Le,_m,nr,of,$n,ds,$t,pn,na,Ii,ti,Ei,Kc,wi,Bs,Os,Wu,Qc,Zc,$c,th,eh,nh,ia,bn,Ti,ei,Ao,ks,zs,Gs,Hi,Vi,fs,kr,_o,xo,ps,xm,He,vo,vm,gn,ir,sr,ce,ym,zr,sh,Tn,bm,Wn,rh,Hs,Un,Gr,hi,yo,bo,Te,sa,xn,Xn,ah,Sm,Mm,mn,Em,ii,Ci,oh,So,Mo,Pi,ke,Xu,ms,Eo,ju,wo,To,Co,Ju,Yu,Ku,Ro,Io,Po,lh,Lo,Qu,Do,Ce,ra,rr,Vs,Zu,No,$u,Tm,Hr,Vr,xs,gs,Cm,Fo,qi,td,ll,Li,cl,hl,ed,Wr,Bo,ch,nd,ul,id,sd,Xi,ar,rd,xh,ko,zo,aa,oa,Di,Ui,la,ca,jn,or,Nn,ha,ua,Fn,lr,dl,od,ld,hh,uh,dh,ji,da,fl,fa,pl,pa,ma,ga,ml,gl,Aa,vs,bh,As,hr,$m,ur,dr,ya,$e,Ji,Sn,Cn,ba,Sa,Jn,n0,i0,ze,fr,rn,Ma,Al,_l,Yi,xl,vl,yl,bl,Bn,Ki,Sl,Ml,El,Ea,Qi,wl,Tl,ff,Cl,pr,wa,fh,Ad,_d,Ta,Wo,qo,ui,Ca,Wi,xd,vd,Qe,Sh,Ra,bs,Mh,Zi,Ia,$i,qs,Xs,mr,Rl,Pa,Qh,o0,Zh,l0,c0,h0,u0,d0,f0,p0,Xo,Eh,Ue,$x,yd,La,gr,Th,Sd,jo,js,Js,ph,m0,g0,Da,Ua,tu=Ne(()=>{ts={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},es={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Md=0,Ch=1,Ed=2,Ss=1,wd=2,Ar=3,ns=0,qe=1,Mn=2,Ni=0,_r=1,Ms=2,Rh=3,Ih=4,Td=5,Es=100,Cd=101,Rd=102,Id=103,Pd=104,Ld=200,Dd=201,Ud=202,Nd=203,Ph=204,Lh=205,Fd=206,Bd=207,Od=208,kd=209,zd=210,Gd=211,Hd=212,Vd=213,Wd=214,Ko=0,Qo=1,Zo=2,Ks=3,$o=4,tl=5,el=6,nl=7,Il=0,qd=1,Xd=2,gi=0,Na=1,Fa=2,Ba=3,ws=4,Oa=5,ka=6,za=7,Dh=300,Fi=301,is=302,Ga=303,Ha=304,_s=1e3,di=1001,il=1002,Oe=1003,Pl=1004,Uh=1005,sn=1006,jd=1007,Ts=1008,Rn=1009,Nh=1010,Fh=1011,xr=1012,Ll=1013,si=1014,En=1015,an=1016,Dl=1017,Ul=1018,Cs=1020,Bh=35902,Oh=35899,kh=1021,zh=1022,ri=1023,pi=1026,Ai=1027,Nl=1028,Fl=1029,ss=1030,Bl=1031,Ol=1033,Va=33776,Wa=33777,qa=33778,Xa=33779,kl=35840,zl=35841,Gl=35842,Hl=35843,Vl=36196,Wl=37492,ql=37496,Xl=37488,jl=37489,ja=37490,Jl=37491,Yl=37808,Kl=37809,Ql=37810,Zl=37811,$l=37812,tc=37813,ec=37814,nc=37815,ic=37816,sc=37817,rc=37818,ac=37819,oc=37820,lc=37821,cc=36492,hc=36494,uc=36495,dc=36283,fc=36284,Ja=36285,pc=36286,Kr=2300,sl=2301,Jo=2302,mh=2303,gh=2400,Ah=2401,_h=2402,Jd=3200,Ya=0,Yd=1,Bi="",nn="srgb",Qr="srgb-linear",Zr="linear",Ee="srgb",Yo=7680,Kd=519,Qd=512,Zd=513,$d=514,Gh=515,tf=516,ef=517,Hh=518,Vh=519,Wh=35044,qh="300 es",qn=2e3,Qs=2001;Xp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xp.Float16Array=Float16Array);Lu={},Zs=null;af={[Ko]:Ko,[Zo]:el,[$o]:$o,[Ks]:tl,[Qo]:Qo,[el]:Zo,[nl]:nl,[tl]:Ks},ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Du=1234567,Xr=Math.PI/180,$s=180/Math.PI;tn={DEG2RAD:Xr,RAD2DEG:$s,generateUUID:Oi,clamp:ue,euclideanModulo:Xh,mapLinear:Jp,inverseLerp:Yp,lerp:jr,damp:Kp,pingpong:Qp,smoothstep:Zp,smootherstep:$p,randInt:tm,randFloat:em,randFloatSpread:nm,seededRandom:im,degToRad:sm,radToDeg:rm,isPowerOfTwo:am,ceilPowerOfTwo:om,floorPowerOfTwo:Ka,setQuaternionFromProperEuler:lm,normalize:Jh,denormalize:jh},ct=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let g=l*d+c*f+h*p+u*_;g<0&&(d=-d,f=-f,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+p*o,u=u*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:ae("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Hc=new I,Uu=new vn,de=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],g=s[3],m=s[6],x=s[1],E=s[4],v=s[7],R=s[2],S=s[5],A=s[8];return r[0]=a*_+o*x+l*R,r[3]=a*g+o*E+l*S,r[6]=a*m+o*v+l*A,r[1]=c*_+h*x+u*R,r[4]=c*g+h*E+u*S,r[7]=c*m+h*v+u*A,r[2]=d*_+f*x+p*R,r[5]=d*g+f*E+p*S,r[8]=d*m+f*v+p*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return fi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return fi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return fi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vc=new de,Nu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve=cm();rl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ds===void 0&&(Ds=$r("canvas")),Ds.width=t.width,Ds.height=t.height;let s=Ds.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ds}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=$r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hm=0,tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Oi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};um=0,qc=new I,yn=class i extends ni{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=di,s=di,r=sn,a=Ts,o=ri,l=Rn,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:um++}),this.uuid=Oi(),this.name="",this.source=new tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _s:t.x=t.x-Math.floor(t.x);break;case di:t.x=t.x<0?0:1;break;case il:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _s:t.y=t.y-Math.floor(t.y);break;case di:t.y=t.y<0?0:1;break;case il:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Dh;yn.DEFAULT_ANISOTROPY=1;Me=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,v=(f+1)/2,R=(m+1)/2,S=(h+d)/4,A=(u+_)/4,b=(p+g)/4;return E>v&&E>R?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=S/n,r=A/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=S/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=A/r,s=b/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-p)*(g-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-p)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},al=class extends ni{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:sn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new tr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},We=class extends al{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ea=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},ol=class extends yn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d+_*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,_=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dm,t,fm)}lookAt(t,e,n){let s=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Gi.crossVectors(n,Dn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Gi.crossVectors(n,Dn)),Gi.normalize(),mo.crossVectors(Dn,Gi),s[0]=Gi.x,s[4]=mo.x,s[8]=Dn.x,s[1]=Gi.y,s[5]=mo.y,s[9]=Dn.y,s[2]=Gi.z,s[6]=mo.z,s[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],g=n[10],m=n[14],x=n[3],E=n[7],v=n[11],R=n[15],S=s[0],A=s[4],b=s[8],N=s[12],w=s[1],D=s[5],O=s[9],U=s[13],G=s[2],H=s[6],Q=s[10],X=s[14],rt=s[3],K=s[7],tt=s[11],vt=s[15];return r[0]=a*S+o*w+l*G+c*rt,r[4]=a*A+o*D+l*H+c*K,r[8]=a*b+o*O+l*Q+c*tt,r[12]=a*N+o*U+l*X+c*vt,r[1]=h*S+u*w+d*G+f*rt,r[5]=h*A+u*D+d*H+f*K,r[9]=h*b+u*O+d*Q+f*tt,r[13]=h*N+u*U+d*X+f*vt,r[2]=p*S+_*w+g*G+m*rt,r[6]=p*A+_*D+g*H+m*K,r[10]=p*b+_*O+g*Q+m*tt,r[14]=p*N+_*U+g*X+m*vt,r[3]=x*S+E*w+v*G+R*rt,r[7]=x*A+E*D+v*H+R*K,r[11]=x*b+E*O+v*Q+R*tt,r[15]=x*N+E*U+v*X+R*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],_=t[7],g=t[11],m=t[15],x=l*f-c*d,E=o*f-c*u,v=o*d-l*u,R=a*f-c*h,S=a*d-l*h,A=a*u-o*h;return e*(_*x-g*E+m*v)-n*(p*x-g*R+m*S)+s*(p*E-_*R+m*A)-r*(p*v-_*S+g*A)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],_=t[13],g=t[14],m=t[15],x=e*o-n*a,E=e*l-s*a,v=e*c-r*a,R=n*l-s*o,S=n*c-r*o,A=s*c-r*l,b=h*_-u*p,N=h*g-d*p,w=h*m-f*p,D=u*g-d*_,O=u*m-f*_,U=d*m-f*g,G=x*U-E*O+v*D+R*w-S*N+A*b;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/G;return t[0]=(o*U-l*O+c*D)*H,t[1]=(s*O-n*U-r*D)*H,t[2]=(_*A-g*S+m*R)*H,t[3]=(d*S-u*A-f*R)*H,t[4]=(l*w-a*U-c*N)*H,t[5]=(e*U-s*w+r*N)*H,t[6]=(g*v-p*A-m*E)*H,t[7]=(h*A-d*v+f*E)*H,t[8]=(a*O-o*w+c*b)*H,t[9]=(n*w-e*O-r*b)*H,t[10]=(p*S-_*v+m*x)*H,t[11]=(u*v-h*S-f*x)*H,t[12]=(o*N-a*D-l*b)*H,t[13]=(e*D-n*N+s*b)*H,t[14]=(_*E-p*R-g*x)*H,t[15]=(h*R-u*E+d*x)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,g=a*u,m=o*u,x=l*c,E=l*h,v=l*u,R=n.x,S=n.y,A=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+v)*R,s[2]=(p-E)*R,s[3]=0,s[4]=(f-v)*S,s[5]=(1-(d+m))*S,s[6]=(g+x)*S,s[7]=0,s[8]=(p+E)*A,s[9]=(g-x)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Us.set(s[0],s[1],s[2]).length(),o=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Zn.copy(this);let c=1/a,h=1/o,u=1/l;return Zn.elements[0]*=c,Zn.elements[1]*=c,Zn.elements[2]*=c,Zn.elements[4]*=h,Zn.elements[5]*=h,Zn.elements[6]*=h,Zn.elements[8]*=u,Zn.elements[9]*=u,Zn.elements[10]*=u,e.setFromRotationMatrix(Zn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===qn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Qs)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===qn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Qs)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new I,Zn=new be,dm=new I(0,0,0),fm=new I(1,1,1),Gi=new I,mo=new I,Dn=new I,Bu=new be,Ou=new vn,mi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";er=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},pm=0,ku=new I,Ns=new vn,Mi=new be,go=new I,Or=new I,mm=new I,gm=new vn,zu=new I(1,0,0),Gu=new I(0,1,0),Hu=new I(0,0,1),Vu={type:"added"},Am={type:"removed"},Fs={type:"childadded",child:null},Xc={type:"childremoved",child:null},jc=!0,Jc=!0,Ze=class i extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new mi,n=new vn,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new de}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=jc,this.matrixWorldAutoUpdate=Jc,this.matrixWorldNeedsUpdate=!1,this.layers=new er,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(zu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?go.copy(t):go.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Or.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Or,go,this.up):Mi.lookAt(go,Or,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(le("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):le("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Am),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,t,mm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Or,gm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),jc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){fi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jc=t}};Ze.DEFAULT_UP=new I(0,1,0);Le=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},_m={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_m)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},of={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},ds={h:0,s:0,l:0};$t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ve.workingColorSpace){if(t=Xh(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=nn){function n(r){r!==void 0&&parseFloat(r)<1&&ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let n=of[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return ve.workingToColorSpace(pn.copy(this),t),Math.round(ue(pn.r*255,0,255))*65536+Math.round(ue(pn.g*255,0,255))*256+Math.round(ue(pn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=nn){ve.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(ds),$n.s===0&&($n.h=ds.h),ds.s===0&&(ds.h=$n.h);let n=jr($n.h,ds.h,e),s=jr($n.s,ds.s,e),r=jr($n.l,ds.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new $t;$t.NAMES=of;na=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new $t(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ii=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ti=new I,Ei=new I,Kc=new I,wi=new I,Bs=new I,Os=new I,Wu=new I,Qc=new I,Zc=new I,$c=new I,th=new Me,eh=new Me,nh=new Me,ia=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ti.subVectors(t,e),s.cross(ti);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ti.subVectors(s,e),Ei.subVectors(n,e),Kc.subVectors(t,e);let a=ti.dot(ti),o=ti.dot(Ei),l=ti.dot(Kc),c=Ei.dot(Ei),h=Ei.dot(Kc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return th.setScalar(0),eh.setScalar(0),nh.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,n),nh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(th,r.x),a.addScaledVector(eh,r.y),a.addScaledVector(nh,r.z),a}static isFrontFacing(t,e,n,s){return ti.subVectors(n,e),Ei.subVectors(t,e),ti.cross(Ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ti.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ti.cross(Ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),Os.subVectors(r,n),Qc.subVectors(t,n);let l=Bs.dot(Qc),c=Os.dot(Qc);if(l<=0&&c<=0)return e.copy(n);Zc.subVectors(t,s);let h=Bs.dot(Zc),u=Os.dot(Zc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Bs,a);$c.subVectors(t,r);let f=Bs.dot($c),p=Os.dot($c);if(p>=0&&f<=p)return e.copy(r);let _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Os,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Wu.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(Wu,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(n).addScaledVector(Bs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},bn=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ao.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ao.copy(n.boundingBox)),Ao.applyMatrix4(t.matrixWorld),this.union(Ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(kr),_o.subVectors(this.max,kr),ks.subVectors(t.a,kr),zs.subVectors(t.b,kr),Gs.subVectors(t.c,kr),!ih(xm,ks,zs,Gs,_o)))return!1;Hi.subVectors(zs,ks),Vi.subVectors(Gs,zs),fs.subVectors(ks,Gs);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-fs.z,fs.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,fs.z,0,-fs.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-fs.y,fs.x,0];return ih(e,ks,zs,Gs,_o)?(xo.crossVectors(Hi,Vi),e=[xo.x,xo.y,xo.z],ih(e,ks,zs,Gs,_o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new I,new I,new I,new I,new I,new I,new I,new I],ei=new I,Ao=new bn,ks=new I,zs=new I,Gs=new I,Hi=new I,Vi=new I,fs=new I,kr=new I,_o=new I,xo=new I,ps=new I,xm=[1,0,0,0,1,0,0,0,1];He=new I,vo=new ct,vm=0,gn=class extends ni{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vm++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wh,this.updateRanges=[],this.gpuType=En,this.version=0,this._normalizationScale=t!==void 0?mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)vo.fromBufferAttribute(this,e),vo.applyMatrix3(t),this.setXY(e,vo.x,vo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.array)}},ir=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}},sr=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}},ce=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},ym=new bn,zr=new I,sh=new I,Tn=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ym.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zr.subVectors(t,this.center);let e=zr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zr.copy(t.center).add(sh)),this.expandByPoint(zr.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},bm=0,Wn=new be,rh=new Ze,Hs=new I,Un=new bn,Gr=new bn,hi=new I,yo=new I,bo=new I,Te=class i extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(qp(t)?sr:ir)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return rh.lookAt(t),rh.updateMatrix(),this.applyMatrix4(rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(yo.addVectors(this.boundingBox.min,Un.min),bo.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(yo),this.boundingBox.expandByPoint(bo)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&le('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){le("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gr.setFromBufferAttribute(o),this.morphTargetsRelative?(yo.addVectors(Un.min,Gr.min),bo.addVectors(Un.max,Gr.max),Un.expandByPoint(yo),Un.expandByPoint(bo)):(Un.expandByPoint(Gr.min),Un.expandByPoint(Gr.max))}Un.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)hi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(hi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)hi.fromBufferAttribute(o,c),l&&(Hs.fromBufferAttribute(t,c),hi.add(Hs)),s=Math.max(s,n.distanceToSquared(hi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&le('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){le("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new I,l[N]=new I;let h=new I,u=new I,d=new I,f=new ct,p=new ct,_=new ct,g=new I,m=new I;function x(N,w,D){c[N]=c[w]=c[D]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,w),d.fromBufferAttribute(n,D),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),_.sub(f);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(O),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(O),o[N].add(g),o[w].add(g),o[D].add(g),l[N].add(m),l[w].add(m),l[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let N=0,w=E.length;N<w;++N){let D=E[N],O=D.start,U=D.count;for(let G=O,H=Math.min(t.count,O+U);G<H;G+=3)x(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let v=new I,R=new I,S=new I,A=new I;function b(N){S.fromBufferAttribute(s,N),A.copy(S);let w=o[N];v.copy(w),v.sub(S.multiplyScalar(S.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(A.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(A,v).normalize()),R.crossVectors(A,w);let O=R.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,O)}for(let N=0,w=n.count;N<w;++N)c[N]&&b(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new I,r=new I,a=new I,o=new I,l=new I,c=new I,h=new I,u=new I;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)hi.fromBufferAttribute(t,e),hi.normalize(),t.setXYZ(e,hi.x,hi.y,hi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[f++]}return new gn(d,h,u)}if(this.index===null)return ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wh,this.updateRanges=[],this.version=0,this.uuid=Oi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=qu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};xn=new I,Xn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?mc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ta("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ta("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Jh(t,this.data.array)}},ah=new I,Sm=new I,Mm=new de,mn=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ah.subVectors(n,e).cross(Sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Mm.getNormalMatrix(t),s=this.coplanarPoint(ah).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Em=0,ii=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Oi(),this.name="",this.type="Material",this.blending=_r,this.side=ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Lh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yo,this.stencilZFail=Yo,this.stencilZPass=Yo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ct().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ct().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ci=new I,oh=new I,So=new I,Mo=new I,Pi=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oh.copy(t).add(e).multiplyScalar(.5),So.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(oh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(So),o=Mo.dot(this.direction),l=-Mo.dot(So),c=Mo.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(oh).addScaledVector(So,d),f}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,x=n.y-a.y,E=n.z-a.z,v=Math.abs(l),R=Math.abs(c),S=Math.abs(h),A,b,N,w,D,O,U,G,H,Q,X,rt;if(v>=R&&v>=S?(N=l,O=u,H=p,rt=m,l>=0?(A=c,b=h,w=d,D=f,U=_,G=g,Q=x,X=E):(A=h,b=c,w=f,D=d,U=g,G=_,Q=E,X=x)):R>=S?(N=c,O=d,H=_,rt=x,c>=0?(A=h,b=l,w=f,D=u,U=g,G=p,Q=E,X=m):(A=l,b=h,w=u,D=f,U=p,G=g,Q=m,X=E)):(N=h,O=f,H=g,rt=E,h>=0?(A=l,b=c,w=u,D=d,U=p,G=_,Q=m,X=x):(A=c,b=l,w=d,D=u,U=_,G=p,Q=x,X=m)),N===0)return null;let K=A/N,tt=b/N,vt=1/N,Pt=w-K*O,ut=D-tt*O,V=U-K*H,et=G-tt*H,_t=Q-K*rt,Vt=X-tt*rt,dt=_t*et-Vt*V,mt=Pt*Vt-ut*_t,pe=V*ut-et*Pt;if(s){if(dt<0||mt<0||pe<0)return null}else if((dt<0||mt<0||pe<0)&&(dt>0||mt>0||pe>0))return null;let Xt=dt+mt+pe;if(Xt===0)return null;let te=vt*(dt*O+mt*H+pe*rt);return(Xt>0?te<0:te>0)?null:this.at(te/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xu=new be,ms=new Pi,Eo=new Tn,ju=new I,wo=new I,To=new I,Co=new I,Ju=new I,Yu=new I,Ku=new I,Ro=new ct,Io=new ct,Po=new ct,lh=new Me,Lo=new Me,Qu=new I,Do=new I,Ce=class extends Ze{constructor(t=new Te,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Lo.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(lh.fromBufferAttribute(a[c],e),o?Lo.addScaledVector(lh,u):Lo.addScaledVector(lh.sub(n),u))}n.add(Lo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(Eo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Eo,ju)===null||ms.origin.distanceToSquared(ju)>(t.far-t.near)**2))&&(Xu.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,R=E;v<R;v+=3){let S=o.getX(v),A=o.getX(v+1),b=o.getX(v+2);s=Uo(this,m,t,n,c,h,u,S,A,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=o.getX(g),E=o.getX(g+1),v=o.getX(g+2);s=Uo(this,a,t,n,c,h,u,x,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let g=d[p],m=a[g.materialIndex],x=Math.max(g.start,f.start),E=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,R=E;v<R;v+=3){let S=v,A=v+1,b=v+2;s=Uo(this,m,t,n,c,h,u,S,A,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=p,m=_;g<m;g+=3){let x=g,E=g+1,v=g+2;s=Uo(this,a,t,n,c,h,u,x,E,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};ra=class extends yn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Oe,h=Oe,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},rr=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new be,Zu=new be,No=[],$u=new bn,Tm=new be,Hr=new Ce,Vr=new Tn,xs=class extends Ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Tm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),$u.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union($u)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Vr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Zu.multiplyMatrices(n,Vs),Hr.matrixWorld=Zu,Hr.raycast(t,No);for(let a=0,o=No.length;a<o;a++){let l=No[a];l.instanceId=r,l.object=this,e.push(l)}No.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,Nl,En));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new Tn,Cm=new ct(.5,.5),Fo=new I,qi=class{constructor(t=new mn,e=new mn,n=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],g=r[10],m=r[11],x=r[12],E=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-p,R-x).normalize(),s[1].setComponents(c+a,f+h,m+p,R+x).normalize(),s[2].setComponents(c+o,f+u,m+_,R+E).normalize(),s[3].setComponents(c-o,f-u,m-_,R-E).normalize(),n)s[4].setComponents(l,d,g,v).normalize(),s[5].setComponents(c-l,f-d,m-g,R-v).normalize();else if(s[4].setComponents(c-l,f-d,m-g,R-v).normalize(),e===qn)s[5].setComponents(c+l,f+d,m+g,R+v).normalize();else if(e===Qs)s[5].setComponents(l,d,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Cm.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Fo.x=s.normal.x>0?t.max.x:t.min.x,Fo.y=s.normal.y>0?t.max.y:t.min.y,Fo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},td=new be,ll=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];td.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new qi),n[s].setFromProjectionMatrix(td,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new qi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}},Li=class extends ii{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},cl=new I,hl=new I,ed=new be,Wr=new Pi,Bo=new Tn,ch=new I,nd=new I,ul=class extends Ze{constructor(t=new Te,e=new Li){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)cl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=cl.distanceTo(hl);t.setAttribute("lineDistance",new ce(n,1))}else ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(s),Bo.radius+=r,t.ray.intersectsSphere(Bo)===!1)return;ed.copy(s).invert(),Wr.copy(t.ray).applyMatrix4(ed);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=h.getX(_),x=h.getX(_+1),E=Oo(this,t,Wr,l,m,x,_);E&&e.push(E)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(f),m=Oo(this,t,Wr,l,_,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,g=p-1;_<g;_+=c){let m=Oo(this,t,Wr,l,_,_+1,_);m&&e.push(m)}if(this.isLineLoop){let _=Oo(this,t,Wr,l,p-1,f,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};id=new I,sd=new I,Xi=class extends ul{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)id.fromBufferAttribute(e,s),sd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+id.distanceTo(sd);t.setAttribute("lineDistance",new ce(n,1))}else ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ar=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},rd=new be,xh=new Pi,ko=new Tn,zo=new I,aa=class extends Ze{constructor(t=new Te,e=new ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,t.ray.intersectsSphere(ko)===!1)return;rd.copy(s).invert(),xh.copy(t.ray).applyMatrix4(rd);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){let g=c.getX(p);zo.fromBufferAttribute(u,g),ad(zo,g,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)zo.fromBufferAttribute(u,p),ad(zo,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};oa=class extends yn{constructor(t=[],e=Fi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Di=class extends yn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ui=class extends yn{constructor(t,e,n=si,s,r,a,o=Oe,l=Oe,c,h=pi,u=1){if(h!==pi&&h!==Ai)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends Ui{constructor(t,e=si,n=Fi,s,r,a=Oe,o=Oe,l,c=pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},jn=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function p(_,g,m,x,E,v,R,S,A,b,N){let w=v/A,D=R/b,O=v/2,U=R/2,G=S/2,H=A+1,Q=b+1,X=0,rt=0,K=new I;for(let tt=0;tt<Q;tt++){let vt=tt*D-U;for(let Pt=0;Pt<H;Pt++){let ut=Pt*w-O;K[_]=ut*x,K[g]=vt*E,K[m]=G,c.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[m]=S>0?1:-1,h.push(K.x,K.y,K.z),u.push(Pt/A),u.push(1-tt/b),X+=1}}for(let tt=0;tt<b;tt++)for(let vt=0;vt<A;vt++){let Pt=d+vt+H*tt,ut=d+vt+H*(tt+1),V=d+(vt+1)+H*(tt+1),et=d+(vt+1)+H*tt;l.push(Pt,ut,et),l.push(ut,V,et),rt+=6}o.addGroup(f,rt,N),f+=rt,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},or=class i extends Te{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new I,h=new ct;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Nn=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,_=[],g=n/2,m=0;x(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function x(){let v=new I,R=new I,S=0,A=(e-t)/n;for(let b=0;b<=r;b++){let N=[],w=b/r,D=w*(e-t)+t;for(let O=0;O<=s;O++){let U=O/s,G=U*l+o,H=Math.sin(G),Q=Math.cos(G);R.x=D*H,R.y=-w*n+g,R.z=D*Q,u.push(R.x,R.y,R.z),v.set(H,A,Q).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-w),N.push(p++)}_.push(N)}for(let b=0;b<s;b++)for(let N=0;N<r;N++){let w=_[N][b],D=_[N+1][b],O=_[N+1][b+1],U=_[N][b+1];(t>0||N!==0)&&(h.push(w,D,U),S+=3),(e>0||N!==r-1)&&(h.push(D,O,U),S+=3)}c.addGroup(m,S,0),m+=S}function E(v){let R=p,S=new ct,A=new I,b=0,N=v===!0?t:e,w=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*w,0),d.push(0,w,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let G=O/s*l+o,H=Math.cos(G),Q=Math.sin(G);A.x=N*Q,A.y=g*w,A.z=N*H,u.push(A.x,A.y,A.z),d.push(0,w,0),S.x=H*.5+.5,S.y=Q*.5*w+.5,f.push(S.x,S.y),p++}for(let O=0;O<s;O++){let U=R+O,G=D+O;v===!0?h.push(G,G+1,U):h.push(G+1,G,U),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class i extends Nn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ua=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new I,v=new I,R=new I;for(let S=0;S<e.length;S+=3)f(e[S+0],E),f(e[S+1],v),f(e[S+2],R),l(E,v,R,x)}function l(x,E,v,R){let S=R+1,A=[];for(let b=0;b<=S;b++){A[b]=[];let N=x.clone().lerp(v,b/S),w=E.clone().lerp(v,b/S),D=S-b;for(let O=0;O<=D;O++)O===0&&b===S?A[b][O]=N:A[b][O]=N.clone().lerp(w,O/D)}for(let b=0;b<S;b++)for(let N=0;N<2*(S-b)-1;N++){let w=Math.floor(N/2);N%2===0?(d(A[b][w+1]),d(A[b+1][w]),d(A[b][w])):(d(A[b][w+1]),d(A[b+1][w+1]),d(A[b+1][w]))}}function c(x){let E=new I;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(x),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function h(){let x=new I;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let v=g(x)/2/Math.PI+.5,R=m(x)/Math.PI+.5;a.push(v,1-R)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let E=a[x+0],v=a[x+2],R=a[x+4],S=Math.max(E,v,R),A=Math.min(E,v,R);S>.9&&A<.1&&(E<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),R<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,E){let v=x*3;E.x=t[v+0],E.y=t[v+1],E.z=t[v+2]}function p(){let x=new I,E=new I,v=new I,R=new I,S=new ct,A=new ct,b=new ct;for(let N=0,w=0;N<r.length;N+=9,w+=6){x.set(r[N+0],r[N+1],r[N+2]),E.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),S.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),R.copy(x).add(E).add(v).divideScalar(3);let D=g(R);_(S,w+0,x,D),_(A,w+2,E,D),_(b,w+4,v,D)}}function _(x,E,v,R){R<0&&x.x===1&&(a[E]=x.x-1),v.x===0&&v.z===0&&(a[E]=R/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},Fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ct:new I);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],a=[],o=new I,l=new be;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new I)}r[0]=new I,a[0]=new I;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ue(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ue(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends Fn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ct){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dl=class extends lr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};od=new I,ld=new I,hh=new Yh,uh=new Yh,dh=new Yh,ji=class extends Fn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ld.subVectors(s[0],s[1]).add(s[0]),c=ld);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(od.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=od),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),hh.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,_,g),uh.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,_,g),dh.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),uh.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),dh.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(hh.calc(l),uh.calc(l),dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};da=class extends Fn{constructor(t=new ct,e=new ct,n=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fl=class extends Fn{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y),Yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Fn{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pl=class extends Fn{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Fn{constructor(t=new ct,e=new ct,n=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ct){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends Fn{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Jr(t,s.x,r.x,a.x),Jr(t,s.y,r.y,a.y),Jr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(cd(o,l.x,c.x,h.x,u.x),cd(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},ml=Object.freeze({__proto__:null,ArcCurve:dl,CatmullRomCurve3:ji,CubicBezierCurve:da,CubicBezierCurve3:fl,EllipseCurve:lr,LineCurve:fa,LineCurve3:pl,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),gl=class extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ml[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ml[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Aa=class extends gl{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new ct(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new ct(t,e),new ct(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new da(this.currentPoint.clone(),new ct(t,e),new ct(n,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new lr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vs=class extends Aa{constructor(t){super(t),this.uuid=Oi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Aa().fromJSON(s))}return this}};bh=class{static triangulate(t,e,n=2){return Fm(t,e,n)}},As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ud(t),dd(n,t);let a=t.length;e.forEach(ud);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,dd(n,e[l]);let o=bh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};hr=class i extends Te{constructor(t=new vs([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:$m,E,v=!1,R,S,A,b;if(m){E=m.getSpacedPoints(h),v=!0,d=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;R=m.computeFrenetFrames(h,lt),S=new I,A=new I,b=new I}d||(g=0,f=0,p=0,_=0);let N=o.extractPoints(c),w=N.shape,D=N.holes;!As.isClockWise(w)&&(w=w.reverse());for(let lt=0,xt=D.length;lt<xt;lt++){let yt=D[lt];As.isClockWise(yt)&&(D[lt]=yt.reverse())}function U(lt){let yt=10000000000000001e-36,zt=lt[0];for(let St=1;St<=lt.length;St++){let re=St%lt.length,Gt=lt[re],ee=Gt.x-zt.x,nt=Gt.y-zt.y,Tt=ee*ee+nt*nt,P=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(zt.x),Math.abs(zt.y)),Et=yt*P*P;if(Tt<=Et){lt.splice(re,1),St--;continue}zt=Gt}}U(w),D.forEach(U);let G=D.length,H=w;for(let lt=0;lt<G;lt++){let xt=D[lt];w=w.concat(xt)}function Q(lt,xt,yt){return xt||le("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(xt,yt)}let X=w.length;function rt(lt,xt,yt){let zt,St,re,Gt=lt.x-xt.x,ee=lt.y-xt.y,nt=yt.x-lt.x,Tt=yt.y-lt.y,P=Gt*Gt+ee*ee,Et=Gt*Tt-ee*nt;if(Math.abs(Et)>Number.EPSILON){let Mt=Math.sqrt(P),ne=Math.sqrt(nt*nt+Tt*Tt),at=xt.x-ee/Mt,It=xt.y+Gt/Mt,Ht=yt.x-Tt/ne,Wt=yt.y+nt/ne,C=((Ht-at)*Tt-(Wt-It)*nt)/(Gt*Tt-ee*nt);zt=at+Gt*C-lt.x,St=It+ee*C-lt.y;let y=zt*zt+St*St;if(y<=2)return new ct(zt,St);re=Math.sqrt(y/2)}else{let Mt=!1;Gt>Number.EPSILON?nt>Number.EPSILON&&(Mt=!0):Gt<-Number.EPSILON?nt<-Number.EPSILON&&(Mt=!0):Math.sign(ee)===Math.sign(Tt)&&(Mt=!0),Mt?(zt=-ee,St=Gt,re=Math.sqrt(P)):(zt=Gt,St=ee,re=Math.sqrt(P/2))}return new ct(zt/re,St/re)}let K=[];for(let lt=0,xt=H.length,yt=xt-1,zt=lt+1;lt<xt;lt++,yt++,zt++)yt===xt&&(yt=0),zt===xt&&(zt=0),K[lt]=rt(H[lt],H[yt],H[zt]);let tt=[],vt,Pt=K.concat();for(let lt=0,xt=G;lt<xt;lt++){let yt=D[lt];vt=[];for(let zt=0,St=yt.length,re=St-1,Gt=zt+1;zt<St;zt++,re++,Gt++)re===St&&(re=0),Gt===St&&(Gt=0),vt[zt]=rt(yt[zt],yt[re],yt[Gt]);tt.push(vt),Pt=Pt.concat(vt)}let ut;if(g===0)ut=As.triangulateShape(H,D);else{let lt=[],xt=[];for(let yt=0;yt<g;yt++){let zt=yt/g,St=f*Math.cos(zt*Math.PI/2),re=p*Math.sin(zt*Math.PI/2)+_;for(let Gt=0,ee=H.length;Gt<ee;Gt++){let nt=Q(H[Gt],K[Gt],re);mt(nt.x,nt.y,-St),zt===0&&lt.push(nt)}for(let Gt=0,ee=G;Gt<ee;Gt++){let nt=D[Gt];vt=tt[Gt];let Tt=[];for(let P=0,Et=nt.length;P<Et;P++){let Mt=Q(nt[P],vt[P],re);mt(Mt.x,Mt.y,-St),zt===0&&Tt.push(Mt)}zt===0&&xt.push(Tt)}}ut=As.triangulateShape(lt,xt)}let V=ut.length,et=p+_;for(let lt=0;lt<X;lt++){let xt=d?Q(w[lt],Pt[lt],et):w[lt];v?(A.copy(R.normals[0]).multiplyScalar(xt.x),S.copy(R.binormals[0]).multiplyScalar(xt.y),b.copy(E[0]).add(A).add(S),mt(b.x,b.y,b.z)):mt(xt.x,xt.y,0)}for(let lt=1;lt<=h;lt++)for(let xt=0;xt<X;xt++){let yt=d?Q(w[xt],Pt[xt],et):w[xt];v?(A.copy(R.normals[lt]).multiplyScalar(yt.x),S.copy(R.binormals[lt]).multiplyScalar(yt.y),b.copy(E[lt]).add(A).add(S),mt(b.x,b.y,b.z)):mt(yt.x,yt.y,u/h*lt)}for(let lt=g-1;lt>=0;lt--){let xt=lt/g,yt=f*Math.cos(xt*Math.PI/2),zt=p*Math.sin(xt*Math.PI/2)+_;for(let St=0,re=H.length;St<re;St++){let Gt=Q(H[St],K[St],zt);mt(Gt.x,Gt.y,u+yt)}for(let St=0,re=D.length;St<re;St++){let Gt=D[St];vt=tt[St];for(let ee=0,nt=Gt.length;ee<nt;ee++){let Tt=Q(Gt[ee],vt[ee],zt);v?mt(Tt.x,Tt.y+E[h-1].y,E[h-1].x+yt):mt(Tt.x,Tt.y,u+yt)}}}_t(),Vt();function _t(){let lt=s.length/3;if(d){let xt=0,yt=X*xt;for(let zt=0;zt<V;zt++){let St=ut[zt];pe(St[2]+yt,St[1]+yt,St[0]+yt)}xt=h+g*2,yt=X*xt;for(let zt=0;zt<V;zt++){let St=ut[zt];pe(St[0]+yt,St[1]+yt,St[2]+yt)}}else{for(let xt=0;xt<V;xt++){let yt=ut[xt];pe(yt[2],yt[1],yt[0])}for(let xt=0;xt<V;xt++){let yt=ut[xt];pe(yt[0]+X*h,yt[1]+X*h,yt[2]+X*h)}}n.addGroup(lt,s.length/3-lt,0)}function Vt(){let lt=s.length/3,xt=0;dt(H,xt),xt+=H.length;for(let yt=0,zt=D.length;yt<zt;yt++){let St=D[yt];dt(St,xt),xt+=St.length}n.addGroup(lt,s.length/3-lt,1)}function dt(lt,xt){let yt=lt.length;for(;--yt>=0;){let zt=yt,St=yt-1;St<0&&(St=lt.length-1);for(let re=0,Gt=h+g*2;re<Gt;re++){let ee=X*re,nt=X*(re+1),Tt=xt+zt+ee,P=xt+St+ee,Et=xt+St+nt,Mt=xt+zt+nt;Xt(Tt,P,Et,Mt)}}}function mt(lt,xt,yt){l.push(lt),l.push(xt),l.push(yt)}function pe(lt,xt,yt){te(lt),te(xt),te(yt);let zt=s.length/3,St=x.generateTopUV(n,s,zt-3,zt-2,zt-1);oe(St[0]),oe(St[1]),oe(St[2])}function Xt(lt,xt,yt,zt){te(lt),te(xt),te(zt),te(xt),te(yt),te(zt);let St=s.length/3,re=x.generateSideWallUV(n,s,St-6,St-3,St-2,St-1);oe(re[0]),oe(re[1]),oe(re[3]),oe(re[1]),oe(re[2]),oe(re[3])}function te(lt){s.push(l[lt*3+0]),s.push(l[lt*3+1]),s.push(l[lt*3+2])}function oe(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return t0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ml[s.type]().fromJSON(s)),new i(n,t.options)}},$m={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,l),new ct(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ct(a,1-l),new ct(c,1-u),new ct(d,1-p),new ct(_,1-m)]:[new ct(o,1-l),new ct(h,1-u),new ct(f,1-p),new ct(g,1-m)]}};ur=class i extends ua{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},dr=class i extends Te{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new I,d=new ct,f=new I,p=new I,_=new I,g=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-g,f.z=m*0,p.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(p)}for(let x=0;x<=e;x++){let E=n+x*h*s,v=Math.sin(E),R=Math.cos(E);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*v,u.y=t[S].y,u.z=t[S].x*R,a.push(u.x,u.y,u.z),d.x=x/e,d.y=S/(t.length-1),o.push(d.x,d.y);let A=l[3*S+0]*v,b=l[3*S+1],N=l[3*S+0]*R;c.push(A,b,N)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){let v=E+x*t.length,R=v,S=v+t.length,A=v+t.length+1,b=v+1;r.push(R,S,b),r.push(A,b,S)}this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("uv",new ce(o,2)),this.setAttribute("normal",new ce(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},ya=class i extends ua{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},$e=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],_=[],g=[];for(let m=0;m<h;m++){let x=m*d-a;for(let E=0;E<c;E++){let v=E*u-r;p.push(v,-x,0),_.push(0,0,1),g.push(E/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let E=x+c*m,v=x+c*(m+1),R=x+1+c*(m+1),S=x+1+c*m;f.push(E,v,S),f.push(v,R,S)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ji=class i extends Te{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new I,p=new ct;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){let m=r+g/n*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let _=0;_<s;_++){let g=_*(n+1);for(let m=0;m<n;m++){let x=m+g,E=x,v=x+n+1,R=x+n+2,S=x+1;o.push(E,v,S),o.push(v,R,S)}}this.setIndex(o),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Sn=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new I,d=new I,f=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let x=[],E=m/n,v=a+E*o,R=t*Math.cos(v),S=Math.sqrt(t*t-R*R),A=0;m===0&&a===0?A=.5/e:m===n&&l===Math.PI&&(A=-.5/e);for(let b=0;b<=e;b++){let N=b/e,w=s+N*r;u.x=-S*Math.cos(w),u.y=R,u.z=S*Math.sin(w),p.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),g.push(N+A,1-E),x.push(c++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){let E=h[m][x+1],v=h[m][x],R=h[m+1][x],S=h[m+1][x+1];(m!==0||a>0)&&f.push(E,v,S),(m!==n-1||l<Math.PI)&&f.push(v,R,S)}this.setIndex(f),this.setAttribute("position",new ce(p,3)),this.setAttribute("normal",new ce(_,3)),this.setAttribute("uv",new ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cn=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new I,f=new I,p=new I;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(t+e*Math.cos(g))*Math.cos(x),f.y=(t+e*Math.cos(g))*Math.sin(x),f.z=e*Math.sin(g),c.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,x=(s+1)*(_-1)+g-1,E=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,x,v),l.push(x,E,v)}this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},ba=class i extends Te{constructor(t=new ma(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new I,l=new I,c=new ct,h=new I,u=[],d=[],f=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(f,2));function _(){for(let E=0;E<e;E++)g(E);g(r===!1?e:0),x(),m()}function g(E){h=t.getPointAt(E/e,h);let v=a.normals[E],R=a.binormals[E];for(let S=0;S<=s;S++){let A=S/s*Math.PI*2,b=Math.sin(A),N=-Math.cos(A);l.x=N*v.x+b*R.x,l.y=N*v.y+b*R.y,l.z=N*v.z+b*R.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let E=1;E<=e;E++)for(let v=1;v<=s;v++){let R=(s+1)*(E-1)+(v-1),S=(s+1)*E+(v-1),A=(s+1)*E+v,b=(s+1)*(E-1)+v;p.push(R,S,b),p.push(S,A,b)}}function x(){for(let E=0;E<=e;E++)for(let v=0;v<=s;v++)c.x=E/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ml[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Sa=class extends Te{constructor(t=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:t},t!==null){let e=[],n=new Set,s=new I,r=new I;if(t.index!==null){let a=t.attributes.position,o=t.index,l=t.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,f=u.count;for(let p=d,_=Math.min(o.count,d+f);p<_;p+=3)for(let g=0;g<3;g++){let m=o.getX(p+g),x=o.getX(p+(g+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,x),fd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}}else{let a=t.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),fd(s,r,n)===!0&&(e.push(s.x,s.y,s.z),e.push(r.x,r.y,r.z))}}this.setAttribute("position",new ce(e,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};Jn={clone:Rs,merge:An},n0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,i0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=n0,this.fragmentShader=i0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=e0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new ct().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new de().fromArray(s.value);break;case"m4":this.uniforms[n].value=new be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fr=class extends ze{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},rn=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ma=class extends ii{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ya,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Il,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Al=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},_l=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Yi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends Yi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ah:r=t,o=2*e-n;break;case _h:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ah:a=t,l=2*n-e;break;case _h:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-d*g+2*d*_-d*p,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,E=(-1-f)*g+(1.5+f)*_+.5*p,v=f*g-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+x*a[c+R]+E*a[l+R]+v*a[u+R];return r}},vl=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},yl=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},bl=class extends Yi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=f*d+p*2,x=u[m],E=u[m+1],v=t*d+p*2,R=h[v],S=h[v+1],A=r0(n,e,x,R,s);r[p]=df(A,_,E,S,g)}return r}};Bn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vo(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new bl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case sl:e=this.InterpolantFactoryMethodLinear;break;case Jo:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return sl;case this.InterpolantFactoryMethodSmooth:return Jo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vo(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vo(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(le("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(le("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){le("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){le("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&jp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){le("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let _=e[u+p];if(_!==e[d+p]||_!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Bn.prototype.ValueTypeName="";Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=sl;Ki=class extends Bn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Kr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;Sl=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="color";Ml=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="number";El=class extends Yi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ea=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new El(this.times,this.values,this.getValueSize(),t)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;Qi=class extends Bn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="string";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Kr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;wl=class extends Bn{constructor(t,e,n,s){super(t,e,n,s)}};wl.prototype.ValueTypeName="vector";Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Tl,Cl=class{constructor(t){this.manager=t!==void 0?t:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Cl.DEFAULT_MATERIAL_NAME="__DEFAULT";pr=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},wa=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new be,Ad=new I,_d=new I,Ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=Rn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qi,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Ad.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ad),_d.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(_d),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Qs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wo=new I,qo=new vn,ui=new I,Ca=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wo,qo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,qo,ui.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Wo,qo,ui),ui.x===1&&ui.y===1&&ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wo,qo,ui.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Wi=new I,xd=new ct,vd=new ct,Qe=class extends Ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,xd,vd),e.subVectors(vd,xd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Sh=class extends Ta{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Ra=class extends pr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},bs=class extends Ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mh=class extends Ta{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zi=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ia=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},$i=class extends sa{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}},qs=-90,Xs=1,mr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(qs,Xs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(qs,Xs,t,e);r.layers=this.layers,this.add(r);let a=new Qe(qs,Xs,t,e);a.layers=this.layers,this.add(a);let o=new Qe(qs,Xs,t,e);o.layers=this.layers,this.add(o);let l=new Qe(qs,Xs,t,e);l.layers=this.layers,this.add(l);let c=new Qe(qs,Xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Qs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Rl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Pa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=a0.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Qh="\\[\\]\\.:\\/",o0=new RegExp("["+Qh+"]","g"),Zh="[^"+Qh+"]",l0="[^"+Qh.replace("\\.","")+"]",c0=/((?:WC+[\/:])*)/.source.replace("WC",Zh),h0=/(WCOD+)?/.source.replace("WCOD",l0),u0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),d0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),f0=new RegExp("^"+c0+h0+u0+d0+"$"),p0=["material","materials","bones","map"],Xo=["__proto__","constructor","prototype"],Eh=class{constructor(t,e,n){let s=n||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(o0,"")}static parseTrackName(t){let e=f0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);p0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xo.includes(n)||Xo.includes(e.objectIndex)||Xo.includes(s)||Xo.includes(r)){le("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){le("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){le("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){le("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){le("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){le("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){le("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;le("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){le("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){le("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Eh;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];$x=new Float32Array(1),yd=new be,La=class{constructor(t,e,n=0,s=1/0){this.ray=new Pi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new er,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):le("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return yd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yd),this}intersectObject(t,e=!0,n=[]){return wh(t,this,n,e),n.sort(bd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)wh(t[s],this,n,e);return n.sort(bd),n}};gr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ue(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Th=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}},Sd=new I,jo=new I,js=new I,Js=new I,ph=new I,m0=new I,g0=new I,Da=class{constructor(t=new I,e=new I){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){Sd.subVectors(t,this.start),jo.subVectors(this.end,this.start);let n=jo.dot(jo);if(n===0)return 0;let r=jo.dot(Sd)/n;return e&&(r=ue(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=m0,n=g0){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;js.subVectors(c,o),Js.subVectors(h,l),ph.subVectors(o,l);let u=js.dot(js),d=Js.dot(Js),f=Js.dot(ph);if(u<=s&&d<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=ue(a,0,1);else{let p=js.dot(ph);if(d<=s)a=0,r=ue(-p/u,0,1);else{let _=js.dot(Js),g=u*d-_*_;g!==0?r=ue((_*f-p*d)/g,0,1):r=0,a=(_*r+f)/d,a<0?(a=0,r=ue(-p/u,0,1)):a>1&&(a=1,r=ue((_-p)/u,0,1))}}return e.copy(o).addScaledVector(js,r),n.copy(l).addScaledVector(Js,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}},Ua=class extends ni{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Nf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function b0(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let _=d[f],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,d[f]=g)}d.length=f+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];i.bufferSubData(h,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}function xc(i,t,e){return new $a(i,{minFilter:Ts,generateMipmaps:t,type:an,colorSpace:Qr,depthBuffer:e})}function br(i,t,e){return new ze({name:i,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:qe,blending:Ni,depthTest:!1,depthWrite:!1})}function pf(i){return br(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mf(i){return br(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function s1(){return br("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function a1(i,t,e,n,s,r){let a=new $t(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function _(R){let S=R.isScene===!0?R.background:null;if(S&&S.isTexture){let A=S.mapping;(A===Fi||A===is||A===Ga||A===Ha)&&R.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(R):S=t.get(S)}return S}function g(R){let S=R.background,A=f.get(R);A===void 0&&(A={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){A.texture.removeEventListener("dispose",A.onTextureDispose),A.texture=null,A.renderTarget.dispose(),A.renderTarget=null}},f.set(R,A));let b=R.backgroundBlurriness;if(A.texture!==S||A.version!==S.pmremVersion||A.blurriness!==b){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;p===null&&(p=new iu(i)),A.renderTarget=p.fromTexture(S,b,A.renderTarget),A.texture!==S&&(A.texture!==null&&A.texture.removeEventListener("dispose",A.onTextureDispose),S.addEventListener("dispose",A.onTextureDispose),A.texture=S),A.version=S.pmremVersion,A.blurriness=b}return A.renderTarget.texture}function m(R){let S=!1,A=_(R);A===null?E(a,o):A&&A.isColor&&(E(A,1),S=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(R,S){let A=_(S);A&&A.isCubeTexture?(c===void 0&&(c=new Ce(new jn(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Rs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,N,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(S.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ff),c.material.toneMapped=ve.getTransfer(A.colorSpace)!==Ee,(h!==A||u!==A.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Ce(new $e(2,2),new ze({name:"BackgroundMaterial",uniforms:Rs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ve.getTransfer(A.colorSpace)!==Ee,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(h!==A||u!==A.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=A,u=A.version,d=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function E(R,S){R.getRGB(gc,Kh(i)),e.buffers.color.setClear(gc.r,gc.g,gc.b,S,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(R,S=1){a.set(R),o=S,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,E(a,o)},render:m,addToRenderList:x,dispose:v}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(D,O,U,G,H){let Q=!1,X=u(D,G,U,O);r!==X&&(r=X,c(r.object)),Q=f(D,G,U,H),Q&&p(D,G,U,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,v(D,O,U,G),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function u(D,O,U,G){let H=G.wireframe===!0,Q=n[O.id];Q===void 0&&(Q={},n[O.id]=Q);let X=D.isInstancedMesh===!0?D.id:0,rt=Q[X];rt===void 0&&(rt={},Q[X]=rt);let K=rt[U.id];K===void 0&&(K={},rt[U.id]=K);let tt=K[H];return tt===void 0&&(tt=d(l()),K[H]=tt),tt}function d(D){let O=[],U=[],G=[];for(let H=0;H<e;H++)O[H]=0,U[H]=0,G[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:U,attributeDivisors:G,object:D,attributes:{},index:null}}function f(D,O,U,G){let H=r.attributes,Q=O.attributes,X=0,rt=U.getAttributes();for(let K in rt)if(rt[K].location>=0){let vt=H[K],Pt=Q[K];if(Pt===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(Pt=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(Pt=D.instanceColor)),vt===void 0||vt.attribute!==Pt||Pt&&vt.data!==Pt.data)return!0;X++}return r.attributesNum!==X||r.index!==G}function p(D,O,U,G){let H={},Q=O.attributes,X=0,rt=U.getAttributes();for(let K in rt)if(rt[K].location>=0){let vt=Q[K];vt===void 0&&(K==="instanceMatrix"&&D.instanceMatrix&&(vt=D.instanceMatrix),K==="instanceColor"&&D.instanceColor&&(vt=D.instanceColor));let Pt={};Pt.attribute=vt,vt&&vt.data&&(Pt.data=vt.data),H[K]=Pt,X++}r.attributes=H,r.attributesNum=X,r.index=G}function _(){let D=r.newAttributes;for(let O=0,U=D.length;O<U;O++)D[O]=0}function g(D){m(D,0)}function m(D,O){let U=r.newAttributes,G=r.enabledAttributes,H=r.attributeDivisors;U[D]=1,G[D]===0&&(i.enableVertexAttribArray(D),G[D]=1),H[D]!==O&&(i.vertexAttribDivisor(D,O),H[D]=O)}function x(){let D=r.newAttributes,O=r.enabledAttributes;for(let U=0,G=O.length;U<G;U++)O[U]!==D[U]&&(i.disableVertexAttribArray(U),O[U]=0)}function E(D,O,U,G,H,Q,X){X===!0?i.vertexAttribIPointer(D,O,U,H,Q):i.vertexAttribPointer(D,O,U,G,H,Q)}function v(D,O,U,G){_();let H=G.attributes,Q=U.getAttributes(),X=O.defaultAttributeValues;for(let rt in Q){let K=Q[rt];if(K.location>=0){let tt=H[rt];if(tt===void 0&&(rt==="instanceMatrix"&&D.instanceMatrix&&(tt=D.instanceMatrix),rt==="instanceColor"&&D.instanceColor&&(tt=D.instanceColor)),tt!==void 0){let vt=tt.normalized,Pt=tt.itemSize,ut=t.get(tt);if(ut===void 0)continue;let V=ut.buffer,et=ut.type,_t=ut.bytesPerElement,Vt=et===i.INT||et===i.UNSIGNED_INT||tt.gpuType===Ll;if(tt.isInterleavedBufferAttribute){let dt=tt.data,mt=dt.isInterleavedBuffer===!0?dt.stride:dt.itemSize,pe=tt.offset;if(dt.isInstancedInterleavedBuffer||dt.isInstancedBufferAttribute){for(let Xt=0;Xt<K.locationSize;Xt++)m(K.location+Xt,dt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Xt=0;Xt<K.locationSize;Xt++)g(K.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Xt=0;Xt<K.locationSize;Xt++)E(K.location+Xt,Pt/K.locationSize,et,vt,mt*_t,(pe+Pt/K.locationSize*Xt)*_t,Vt)}else{if(tt.isInstancedBufferAttribute){for(let dt=0;dt<K.locationSize;dt++)m(K.location+dt,tt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let dt=0;dt<K.locationSize;dt++)g(K.location+dt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let dt=0;dt<K.locationSize;dt++)E(K.location+dt,Pt/K.locationSize,et,vt,Pt*_t,Pt/K.locationSize*dt*_t,Vt)}}else if(X!==void 0){let vt=X[rt];if(vt!==void 0)switch(vt.length){case 2:i.vertexAttrib2fv(K.location,vt);break;case 3:i.vertexAttrib3fv(K.location,vt);break;case 4:i.vertexAttrib4fv(K.location,vt);break;default:i.vertexAttrib1fv(K.location,vt)}}}}x()}function R(){N();for(let D in n){let O=n[D];for(let U in O){let G=O[U];for(let H in G){let Q=G[H];for(let X in Q)h(Q[X].object),delete Q[X];delete G[H]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let U in O){let G=O[U];for(let H in G){let Q=G[H];for(let X in Q)h(Q[X].object),delete Q[X];delete G[H]}}delete n[D.id]}function A(D){for(let O in n){let U=n[O];for(let G in U){let H=U[G];if(H[D.id]===void 0)continue;let Q=H[D.id];for(let X in Q)h(Q[X].object),delete Q[X];delete H[D.id]}}}function b(D){for(let O in n){let U=n[O],G=D.isInstancedMesh===!0?D.id:0,H=U[G];if(H!==void 0){for(let Q in H){let X=H[Q];for(let rt in X)h(X[rt].object),delete X[rt];delete H[Q]}delete U[G],Object.keys(U).length===0&&delete n[O]}}}function N(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:w,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function l1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let b=A===an&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Rn&&A!==En&&!b&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,maxSamples:R,samples:S}}function h1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mn,o=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,E=x*4,v=m.clippingState||null;l.value=v,v=h(p,d,E,f);for(let R=0;R!==E;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,p){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let E=0,v=f;E!==_;++E,v+=4)a.copy(u[E]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function g1(){return br("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Bf}u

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
	`)}function A1(){return br("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Of}},`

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
	`)}function _1(){return br("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${d1}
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
	`)}function x1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ga||f===Ha)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new $a(p.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Ga||f===Ha,_=f===Fi||f===is;if(p||_){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new yr(i)),g=p?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new yr(i)),g=p?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Ga?d.mapping=Fi:f===Ha&&(d.mapping=is),d}function l(d){let f=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function v1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&fi("WebGLRenderer: "+n+" extension not supported."),s}}}function y1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function u(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let x=_!==null?_.count:g.count-1,E=g.count>=65535?sr:ir,v=new E(Math.ceil(x/3)*6,1),R=v.array;if(_!==null){let A=_.array;m=_.version;for(let b=0,N=0;b<x;b+=3){let w=A[b+0],D=A[b+1],O=A[b+2];R[N++]=w,R[N++]=D,R[N++]=D,R[N++]=O,R[N++]=O,R[N++]=w}}else{m=g.version;for(let A=0,b=0;A<x;A+=3){let N=A+0,w=A+1,D=A+2;R[b++]=N,R[b++]=w,R[b++]=w,R[b++]=D,R[b++]=D,R[b++]=N}}v.version=m;let S=r.get(p);S&&t.remove(S),r.set(p,v)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function b1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let g=0;g<f;g++)_+=d[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:le("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function M1(i,t,e){let n=new WeakMap,s=new Me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let N=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),p===!0&&(E=2),_===!0&&(E=3);let v=o.attributes.position.count*E,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let S=new Float32Array(v*R*4*u),A=new ea(S,v,R,u);A.type=En,A.needsUpdate=!0;let b=E*4;for(let w=0;w<u;w++){let D=g[w],O=m[w],U=x[w],G=v*R*4*w;for(let H=0;H<D.count;H++){let Q=H*b;f===!0&&(s.fromBufferAttribute(D,H),S[G+Q+0]=s.x,S[G+Q+1]=s.y,S[G+Q+2]=s.z,S[G+Q+3]=0),p===!0&&(s.fromBufferAttribute(O,H),S[G+Q+4]=s.x,S[G+Q+5]=s.y,S[G+Q+6]=s.z,S[G+Q+7]=0),_===!0&&(s.fromBufferAttribute(U,H),S[G+Q+8]=s.x,S[G+Q+9]=s.y,S[G+Q+10]=s.z,S[G+Q+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:A,size:new ct(v,R)},n.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function E1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}function T1(i,t,e,n,s,r){let a=new We(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Te;h.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ce([0,2,0,0,2,0],2));let u=new fr({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ce(h,u),f=new bs(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,x=null,E=[],v=!1,R=performance.now();this.setSize=function(S,A){a.setSize(S,A),o!==null&&o.setSize(S,A),l!==null&&l.setSize(S,A);for(let b=0;b<E.length;b++){let N=E[b];N.setSize&&N.setSize(S,A)}},this.setEffects=function(S){E=S,v=E.length>0&&E[0].isRenderPass===!0;let A=a.width,b=a.height;E.length>0&&o===null&&(o=new We(A,b,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new We(A,b,{type:an,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&E.some(w=>w.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Ui(A,b),r===!0&&(c.format=Ai,c.type=Cs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let w=0;w<E.length;w++){let D=E[w];D.setSize&&D.setSize(A,b),N&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(S,A){if(g||S.toneMapping===gi&&E.length===0)return!1;if(x=A,A!==null){let b=A.width,N=A.height;(a.width!==b||a.height!==N)&&this.setSize(b,N)}return v===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=gi,!0},this.hasRenderPass=function(){return v},this.end=function(S){S.toneMapping=m,g=!0;let A=performance.now(),b=(A-R)/1e3;R=A;let N=a,w=o;for(let D=0;D<E.length;D++){let O=E[D];O.enabled!==!1&&(O.render(S,w,N,b),O.needsSwap!==!1&&(N=w,w=w===o?l:o))}if(p!==S.outputColorSpace||_!==S.toneMapping){p=S.outputColorSpace,_=S.toneMapping,u.defines={},ve.getTransfer(p)===Ee&&(u.defines.SRGB_TRANSFER="");let D=w1[_];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(x),S.render(d,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_f[s];if(r===void 0&&(r=new Float32Array(s),_f[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Xe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=xf[t];e===void 0&&(e=new Int32Array(t),xf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function C1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Xe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Xe(e,n))return;bf.set(n),i.uniformMatrix2fv(this.addr,!1,bf),je(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Xe(e,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),je(e,n)}}function U1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Xe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Xe(e,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),je(e,n)}}function N1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function k1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Xe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Xe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Xe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function bc(i){return i.version===0&&(i.compareFunction=Vh,i.needsUpdate=!0),i}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=bc(zf):r=kf,e.setTexture2D(t||r,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Vf,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=bc(Gf):r=Wf,e.setTextureCube(t||r,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hf,s)}function j1(i){switch(i){case 5126:return C1;case 35664:return R1;case 35665:return I1;case 35666:return P1;case 35674:return L1;case 35675:return D1;case 35676:return U1;case 5124:case 35670:return N1;case 35667:case 35671:return F1;case 35668:case 35672:return B1;case 35669:case 35673:return O1;case 5125:return k1;case 36294:return z1;case 36295:return G1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return q1;case 36289:case 36303:case 36311:case 36292:return X1}}function J1(i,t){i.uniform1fv(this.addr,t)}function Y1(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function K1(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function Q1(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function Z1(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $1(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function t_(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function e_(i,t){i.uniform1iv(this.addr,t)}function n_(i,t){i.uniform2iv(this.addr,t)}function i_(i,t){i.uniform3iv(this.addr,t)}function s_(i,t){i.uniform4iv(this.addr,t)}function r_(i,t){i.uniform1uiv(this.addr,t)}function a_(i,t){i.uniform2uiv(this.addr,t)}function o_(i,t){i.uniform3uiv(this.addr,t)}function l_(i,t){i.uniform4uiv(this.addr,t)}function c_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=bc(zf):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function h_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Vf,r[a])}function u_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=bc(Gf):a=Wf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function d_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Xe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hf,r[a])}function f_(i){switch(i){case 5126:return J1;case 35664:return Y1;case 35665:return K1;case 35666:return Q1;case 35674:return Z1;case 35675:return $1;case 35676:return t_;case 5124:case 35670:return e_;case 35667:case 35671:return n_;case 35668:case 35672:return i_;case 35669:case 35673:return s_;case 5125:return r_;case 36294:return a_;case 36295:return o_;case 36296:return l_;case 35678:case 36198:case 36298:case 36306:case 35682:return c_;case 35679:case 36299:case 36307:return h_;case 35680:case 36300:case 36308:case 36293:return u_;case 36289:case 36303:case 36311:case 36292:return d_}}function Sf(i,t){i.seq.push(t),i.map[t.id]=t}function p_(i,t,e){let n=i.name,s=n.length;for(eu.lastIndex=0;;){let r=eu.exec(n),a=eu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(e,c===void 0?new su(o,i,t):new ru(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new au(o),Sf(e,u)),e=u}}}function Mf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}function A_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function __(i){ve._getMatrix(Ef,ve.workingColorSpace,i);let t=`mat3( ${Ef.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+A_(i.getShaderSource(t),o)}else return r}function x_(i,t){let e=__(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function y_(i,t){let e=v_[t];return e===void 0?(ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function b_(){ve.getLuminanceCoefficients(Ac);let i=Ac.x.toFixed(4),t=Ac.y.toFixed(4),e=Ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Za).join(`
`)}function M_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Za(i){return i!==""}function Tf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function ou(i){return i.replace(w_,T_)}function T_(i,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ou(e)}function Rf(i){return i.replace(C_,R_)}function R_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function If(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function P_(i){return I_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function D_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function N_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function F_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=P_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=D_(e),u=N_(e),d=S_(e),f=M_(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Za).join(`
`),g.length>0&&(g+=`
`)):(_=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Za).join(`
`),g=[If(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==gi?"#define TONE_MAPPING":"",e.toneMapping!==gi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==gi?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),b_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Za).join(`
`)),a=ou(a),a=Tf(a,e),a=Cf(a,e),o=ou(o),o=Tf(o,e),o=Cf(o,e),a=Rf(a),o=Rf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+_+a,E=m+g+o,v=Mf(s,s.VERTEX_SHADER,x),R=Mf(s,s.FRAGMENT_SHADER,E);s.attachShader(p,v),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(w){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(R)||"",G=D.trim(),H=O.trim(),Q=U.trim(),X=!0,rt=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,R);else{let K=wf(s,v,"vertex"),tt=wf(s,R,"fragment");le("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+G+`
`+K+`
`+tt)}else G!==""?ae("WebGLProgram: Program Info Log:",G):(H===""||Q==="")&&(rt=!1);rt&&(w.diagnostics={runnable:X,programLog:G,vertexShader:{log:H,prefix:_},fragmentShader:{log:Q,prefix:g}})}s.deleteShader(v),s.deleteShader(R),A=new vr(s,p),b=E_(s,p)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,m_)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=R,this}function O_(i){return i===ss||i===ja||i===Ja}function k_(i,t,e,n,s,r){let a=new er,o=new lu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,b,N,w,D,O){let U=w.fog,G=D.geometry,H=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?w.environment:null,Q=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap,X=t.get(A.envMap||H,Q),rt=d[A.type],K=n.precision;A.precision!==null&&(K=n.getMaxPrecision(A.precision),K!==A.precision&&ae("WebGLProgram.getParameters:",A.precision,"not supported, using",K,"instead."));let tt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,vt=tt!==void 0?tt.length:0,Pt=0;G.morphAttributes.position!==void 0&&(Pt=1),G.morphAttributes.normal!==void 0&&(Pt=2),G.morphAttributes.color!==void 0&&(Pt=3);let ut,V,et,_t;if(rt){let kt=wn[rt];ut=kt.vertexShader,V=kt.fragmentShader}else{ut=A.vertexShader,V=A.fragmentShader;let kt=o.getVertexShaderStage(A),me=o.getFragmentShaderStage(A);o.update(A,kt,me),et=kt.id,_t=me.id}let Vt=i.getRenderTarget(),dt=i.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,pe=D.isBatchedMesh===!0,Xt=!!A.map,te=!!A.matcap,oe=!!X,lt=oe&&X.isPMREMTexture===!0,xt=!!A.aoMap,yt=!!A.lightMap,zt=!!A.bumpMap&&A.wireframe===!1,St=!!A.normalMap,re=!!A.displacementMap,Gt=!!A.emissiveMap,ee=!!A.metalnessMap,nt=!!A.roughnessMap,Tt=A.anisotropy>0,P=A.clearcoat>0,Et=A.diffuseRoughness>0,Mt=A.dispersion>0,ne=A.retroreflectivity>0,at=A.iridescence>0,It=A.sheen>0,Ht=A.transmission>0,Wt=Tt&&!!A.anisotropyMap,C=P&&!!A.clearcoatMap,y=P&&!!A.clearcoatNormalMap,q=P&&!!A.clearcoatRoughnessMap,ft=Et&&!!A.diffuseRoughnessMap,ht=at&&!!A.iridescenceMap,wt=at&&!!A.iridescenceThicknessMap,Dt=It&&!!A.sheenColorMap,ot=It&&!!A.sheenRoughnessMap,it=!!A.specularMap,Ct=!!A.specularColorMap,jt=!!A.specularIntensityMap,L=Ht&&!!A.transmissionMap,st=Ht&&!!A.thicknessMap,At=!!A.gradientMap,bt=!!A.alphaMap,Ut=A.alphaTest>0,Nt=!!A.alphaHash,ie=!!A.extensions,gt=gi;A.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(gt=i.toneMapping);let fe=lt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Kt={shaderID:rt,shaderType:A.type,shaderName:A.name,vertexShader:ut,fragmentShader:V,defines:A.defines,customVertexShaderID:et,customFragmentShaderID:_t,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:K,batching:pe,batchingColor:pe&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,outputColorSpace:Vt===null?i.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!A.alphaToCoverage,map:Xt,matcap:te,envMap:oe,envMapMode:oe&&X.mapping,envMapPMREM:lt,envMapMaxLod:lt?fe.length-1:null,envMapSize:lt?fe[0].width:null,aoMap:xt,lightMap:yt,bumpMap:zt,normalMap:St,displacementMap:re,emissiveMap:Gt,normalMapObjectSpace:St&&A.normalMapType===Yd,normalMapTangentSpace:St&&A.normalMapType===Ya,packedNormalMap:St&&A.normalMapType===Ya&&O_(A.normalMap.format),metalnessMap:ee,roughnessMap:nt,anisotropy:Tt,anisotropyMap:Wt,clearcoat:P,clearcoatMap:C,clearcoatNormalMap:y,clearcoatRoughnessMap:q,diffuseRoughness:Et,diffuseRoughnessMap:ft,dispersion:Mt,retroreflection:ne,iridescence:at,iridescenceMap:ht,iridescenceThicknessMap:wt,sheen:It,sheenColorMap:Dt,sheenRoughnessMap:ot,specularMap:it,specularColorMap:Ct,specularIntensityMap:jt,transmission:Ht,transmissionMap:L,thicknessMap:st,gradientMap:At,opaque:A.transparent===!1&&A.blending===_r&&A.alphaToCoverage===!1,alphaMap:bt,alphaTest:Ut,alphaHash:Nt,combine:A.combine,mapUv:Xt&&f(A.map.channel),aoMapUv:xt&&f(A.aoMap.channel),lightMapUv:yt&&f(A.lightMap.channel),bumpMapUv:zt&&f(A.bumpMap.channel),normalMapUv:St&&f(A.normalMap.channel),displacementMapUv:re&&f(A.displacementMap.channel),emissiveMapUv:Gt&&f(A.emissiveMap.channel),metalnessMapUv:ee&&f(A.metalnessMap.channel),roughnessMapUv:nt&&f(A.roughnessMap.channel),anisotropyMapUv:Wt&&f(A.anisotropyMap.channel),clearcoatMapUv:C&&f(A.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(A.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ft&&f(A.diffuseRoughnessMap.channel),iridescenceMapUv:ht&&f(A.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(A.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&f(A.sheenColorMap.channel),sheenRoughnessMapUv:ot&&f(A.sheenRoughnessMap.channel),specularMapUv:it&&f(A.specularMap.channel),specularColorMapUv:Ct&&f(A.specularColorMap.channel),specularIntensityMapUv:jt&&f(A.specularIntensityMap.channel),transmissionMapUv:L&&f(A.transmissionMap.channel),thicknessMapUv:st&&f(A.thicknessMap.channel),alphaMapUv:bt&&f(A.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(St||Tt),vertexNormals:!!G.attributes.normal,vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Xt||bt),fog:!!U,useFog:A.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:A.wireframe===!1&&(A.flatShading===!0||G.attributes.normal===void 0&&St===!1&&(A.isMeshLambertMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isMeshPhysicalMaterial)),sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:dt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:vt,morphTextureStride:Pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(kt=>kt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:gt,decodeVideoTexture:Xt&&A.map.isVideoTexture===!0&&ve.getTransfer(A.map.colorSpace)===Ee,decodeVideoTextureEmissive:Gt&&A.emissiveMap.isVideoTexture===!0&&ve.getTransfer(A.emissiveMap.colorSpace)===Ee,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===Mn,flipSided:A.side===qe,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:ie&&A.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&A.extensions.multiDraw===!0||pe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function _(A){let b=[];if(A.shaderID?b.push(A.shaderID):(b.push(A.customVertexShaderID),b.push(A.customFragmentShaderID)),A.defines!==void 0)for(let N in A.defines)b.push(N),b.push(A.defines[N]);return A.isRawShaderMaterial===!1&&(g(b,A),m(b,A)),b.push(A.customProgramCacheKey),b.join()}function g(A,b){A.push(b.precision),A.push(b.outputColorSpace),A.push(b.envMapMode),A.push(b.envMapPMREM),A.push(b.envMapMaxLod),A.push(b.envMapSize),A.push(b.mapUv),A.push(b.alphaMapUv),A.push(b.lightMapUv),A.push(b.aoMapUv),A.push(b.bumpMapUv),A.push(b.normalMapUv),A.push(b.displacementMapUv),A.push(b.emissiveMapUv),A.push(b.metalnessMapUv),A.push(b.roughnessMapUv),A.push(b.anisotropyMapUv),A.push(b.clearcoatMapUv),A.push(b.clearcoatNormalMapUv),A.push(b.clearcoatRoughnessMapUv),A.push(b.diffuseRoughnessMapUv),A.push(b.iridescenceMapUv),A.push(b.iridescenceThicknessMapUv),A.push(b.sheenColorMapUv),A.push(b.sheenRoughnessMapUv),A.push(b.specularMapUv),A.push(b.specularColorMapUv),A.push(b.specularIntensityMapUv),A.push(b.transmissionMapUv),A.push(b.thicknessMapUv),A.push(b.combine),A.push(b.fogExp2),A.push(b.sizeAttenuation),A.push(b.morphTargetsCount),A.push(b.numSunLights),A.push(b.numDirLights),A.push(b.numPointLights),A.push(b.numSpotLights),A.push(b.numSpotLightMaps),A.push(b.numHemiLights),A.push(b.numRectAreaLights),A.push(b.numSunLightShadows),A.push(b.numDirLightShadows),A.push(b.numPointLightShadows),A.push(b.numSpotLightShadows),A.push(b.numSpotLightShadowsWithMaps),A.push(b.numLightProbeGrids),A.push(b.shadowMapType),A.push(b.toneMapping),A.push(b.numClippingPlanes),A.push(b.numClipIntersection),A.push(b.depthPacking)}function m(A,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),A.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),A.push(a.mask)}function x(A){let b=d[A.type],N;if(b){let w=wn[b];N=Jn.clone(w.uniforms)}else N=A.uniforms;return N}function E(A,b){let N=h.get(b);return N!==void 0?++N.usedTimes:(N=new F_(i,b,A,s),c.push(N),h.set(b,N)),N}function v(A){if(--A.usedTimes===0){let b=c.indexOf(A);c[b]=c[c.length-1],c.pop(),h.delete(A.cacheKey),A.destroy()}}function R(A){o.remove(A)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:E,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:S}}function z_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,g,m){let x=i[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:m},i[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=g,x.group=m),t++,x}function l(d,f,p,_,g,m,x){x.reversedDepth===!0&&(g=-g);let E=o(d,f,p,_,g,m);p.transmission>0?n.push(E):p.transparent===!0?s.push(E):e.push(E)}function c(d,f,p,_,g,m){let x=o(d,f,p,_,g,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):e.unshift(x)}function h(d,f){e.length>1&&e.sort(d||G_),n.length>1&&n.sort(f||Pf),s.length>1&&s.sort(f||Pf)}function u(){for(let d=t,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function H_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lf,i.set(n,[a])):s>=r.length?(a=new Lf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function V_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function W_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}function X_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function j_(i){let t=new V_,e=W_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new be,a=new be;function o(c){let h=0,u=0,d=0,f=0,p=0,_=0,g=0,m=0,x=0,E=0,v=0,R=0,S=0,A=0,b=0,N=0;c.sort(X_);for(let D=0,O=c.length;D<O;D++){let U=c[D],G=U.color,H=U.intensity,Q=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ss?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*H,u+=G.g*H,d+=G.b*H;else if(U.isSunLight){let rt=t.get(U);if(rt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,tt=e.get(U);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[p]=tt,n.sunShadowMap[p]=X;let vt=K.getViewportCount();for(let Pt=0;Pt<vt;Pt++)n.sunShadowMatrix[_+Pt]=K.getMatrix(Pt),n.sunShadowCascade[_+Pt]=K._cascadeData[Pt];_+=vt,p++}n.sun[f]=rt,f++}else if(U.isDirectionalLight){let rt=t.get(U);if(rt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,tt=e.get(U);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.directionalShadow[g]=tt,n.directionalShadowMap[g]=X,n.directionalShadowMatrix[g]=U.shadow.matrix,R++}n.directional[g]=rt,g++}else if(U.isSpotLight){let rt=t.get(U);rt.position.setFromMatrixPosition(U.matrixWorld),rt.color.copy(G).multiplyScalar(H),rt.distance=Q,rt.coneCos=Math.cos(U.angle),rt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),rt.decay=U.decay,n.spot[x]=rt;let K=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,K.updateMatrices(U),U.castShadow&&N++),n.spotLightMatrix[x]=K.matrix,U.castShadow){let tt=e.get(U);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,n.spotShadow[x]=tt,n.spotShadowMap[x]=X,A++}x++}else if(U.isRectAreaLight){let rt=t.get(U);rt.color.copy(G).multiplyScalar(H),rt.halfWidth.set(U.width*.5,0,0),rt.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=rt,E++}else if(U.isPointLight){let rt=t.get(U);if(rt.color.copy(U.color).multiplyScalar(U.intensity),rt.distance=U.distance,rt.decay=U.decay,U.castShadow){let K=U.shadow,tt=e.get(U);tt.shadowIntensity=K.intensity,tt.shadowBias=K.bias,tt.shadowNormalBias=K.normalBias,tt.shadowRadius=K.radius,tt.shadowMapSize=K.mapSize,tt.shadowCameraNear=K.camera.near,tt.shadowCameraFar=K.camera.far,n.pointShadow[m]=tt,n.pointShadowMap[m]=X,n.pointShadowMatrix[m]=U.shadow.matrix,S++}n.point[m]=rt,m++}else if(U.isHemisphereLight){let rt=t.get(U);rt.skyColor.copy(U.color).multiplyScalar(H),rt.groundColor.copy(U.groundColor).multiplyScalar(H),n.hemi[v]=rt,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let w=n.hash;(w.sunLength!==f||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==E||w.hemiLength!==v||w.numSunShadows!==p||w.numDirectionalShadows!==R||w.numPointShadows!==S||w.numSpotShadows!==A||w.numSpotMaps!==b)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=A,n.spotShadowMap.length=A,n.spotLightMatrix.length=A+b-N,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=N,w.sunLength=f,w.directionalLength=g,w.pointLength=m,w.spotLength=x,w.rectAreaLength=E,w.hemiLength=v,w.numSunShadows=p,w.numDirectionalShadows=R,w.numPointShadows=S,w.numSpotShadows=A,w.numSpotMaps=b,n.version=q_++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,g=0,m=h.matrixWorldInverse;for(let x=0,E=c.length;x<E;x++){let v=c[x];if(v.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let R=n.directional[d];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),d++}else if(v.isSpotLight){let R=n.spot[p];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Df(i){let t=new j_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Df(i),t.set(s,[o])):r>=a.length?(o=new Df(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function $_(i,t,e){let n=new qi,s=new ct,r=new ct,a=new Me,o=new Al,l=new _l,c={},h=e.maxTextureSize,u={[ns]:qe,[qe]:ns,[Mn]:Mn},d=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Y_,fragmentShader:K_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Te;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ce(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ss;let m=this.type;this.render=function(S,A,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===wd&&(ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ss);let N=i.getRenderTarget(),w=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ni),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let U=m!==this.type;U&&A.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(H=>H.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,H=S.length;G<H;G++){let Q=S[G],X=Q.shadow;if(X===void 0){ae("WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let rt=X.getFrameExtents();s.multiply(rt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===Ar){if(Q.isPointLight){ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new We(s.x,s.y,{format:ss,type:an,minFilter:sn,magFilter:sn,generateMipmaps:!1}),X.map.texture.name=Q.name+".shadowMap",X.map.depthTexture=new Ui(s.x,s.y,En),X.map.depthTexture.name=Q.name+".shadowMapDepth",X.map.depthTexture.format=pi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Oe,X.map.depthTexture.magFilter=Oe}else Q.isPointLight?(X.map=new $a(s.x),X.map.depthTexture=new la(s.x,si)):(X.map=new We(s.x,s.y),X.map.depthTexture=new Ui(s.x,s.y,si)),X.map.depthTexture.name=Q.name+".shadowMap",X.map.depthTexture.format=pi,this.type===Ss?(X.map.depthTexture.compareFunction=K?Hh:Gh,X.map.depthTexture.minFilter=sn,X.map.depthTexture.magFilter=sn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Oe,X.map.depthTexture.magFilter=Oe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let tt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Q.isPointLight!==!0&&X.updateMatrices(Q,b);let vt=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let Pt=0;Pt<tt;Pt++){let ut=X.getCamera(Pt);if(Q.isPointLight){let V=X.camera,et=X.matrix,_t=Q.distance||V.far;_t!==V.far&&(V.far=_t,V.updateProjectionMatrix()),Qa.setFromMatrixPosition(Q.matrixWorld),V.position.copy(Qa),nu.copy(V.position),nu.add(Q_[Pt]),V.up.copy(Z_[Pt]),V.lookAt(nu),V.updateMatrixWorld(),et.makeTranslation(-Qa.x,-Qa.y,-Qa.z),Uf.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Uf,V.coordinateSystem,V.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(X.map),i.clear());let V=X.getViewport(Pt);a.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),O.viewport(a)}n=X.getFrustum(Pt),v(A,b,ut,Q,vt,this.type)}X.isPointLightShadow!==!0&&this.type===Ar&&x(X,b),X.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(N,w,D)};function x(S,A){let b=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new We(s.x,s.y,{format:ss,type:an}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(A,null,b,d,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(A,null,b,f,_,null)}function E(S,A,b,N){let w=null,D=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)w=D;else if(w=b.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let O=w.uuid,U=A.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let H=G[U];H===void 0&&(H=w.clone(),G[U]=H,A.addEventListener("dispose",R)),w=H}if(w.visible=A.visible,w.wireframe=A.wireframe,N===Ar?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let O=i.properties.get(w);O.light=b}return w}function v(S,A,b,N,w,D){if(S.visible===!1)return;if(S.layers.test(w)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Ar)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let G=t.update(S),H=S.material;if(Array.isArray(H)){let Q=G.groups;for(let X=0,rt=Q.length;X<rt;X++){let K=Q[X],tt=H[K.materialIndex];if(tt&&tt.visible){let vt=E(S,tt,N,D);S.onBeforeShadow(i,S,A,b,G,vt,K),i.renderBufferDirect(b,null,G,vt,S,K),S.onAfterShadow(i,S,A,b,G,vt,K)}}}else if(H.visible){let Q=E(S,H,N,D);S.onBeforeShadow(i,S,A,b,G,Q,null),i.renderBufferDirect(b,null,G,Q,S,null),S.onAfterShadow(i,S,A,b,G,Q,null)}}let U=S.children;for(let G=0,H=U.length;G<H;G++)v(U[G],A,b,N,w,D)}function R(S){S.target.removeEventListener("dispose",R);for(let b in c){let N=c[b],w=S.target.uuid;w in N&&(N[w].dispose(),delete N[w])}}}function tx(i,t){function e(){let L=!1,st=new Me,At=null,bt=new Me(0,0,0,0);return{setMask:function(Ut){At!==Ut&&!L&&(i.colorMask(Ut,Ut,Ut,Ut),At=Ut)},setLocked:function(Ut){L=Ut},setClear:function(Ut,Nt,ie,gt,fe){fe===!0&&(Ut*=gt,Nt*=gt,ie*=gt),st.set(Ut,Nt,ie,gt),bt.equals(st)===!1&&(i.clearColor(Ut,Nt,ie,gt),bt.copy(st))},reset:function(){L=!1,At=null,bt.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,At=null,bt=null,Ut=null;return{setReversed:function(Nt){if(st!==Nt){let ie=t.get("EXT_clip_control");Nt?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),st=Nt;let gt=Ut;Ut=null,this.setClear(gt)}},getReversed:function(){return st},setTest:function(Nt){Nt?dt(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(Nt){At!==Nt&&!L&&(i.depthMask(Nt),At=Nt)},setFunc:function(Nt){if(st&&(Nt=af[Nt]),bt!==Nt){switch(Nt){case Ko:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case Zo:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case $o:i.depthFunc(i.EQUAL);break;case tl:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case nl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=Nt}},setLocked:function(Nt){L=Nt},setClear:function(Nt){Ut!==Nt&&(Ut=Nt,st&&(Nt=1-Nt),i.clearDepth(Nt))},reset:function(){L=!1,At=null,bt=null,Ut=null,st=!1}}}function s(){let L=!1,st=null,At=null,bt=null,Ut=null,Nt=null,ie=null,gt=null,fe=null;return{setTest:function(Kt){L||(Kt?dt(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!L&&(i.stencilMask(Kt),st=Kt)},setFunc:function(Kt,kt,me){(At!==Kt||bt!==kt||Ut!==me)&&(i.stencilFunc(Kt,kt,me),At=Kt,bt=kt,Ut=me)},setOp:function(Kt,kt,me){(Nt!==Kt||ie!==kt||gt!==me)&&(i.stencilOp(Kt,kt,me),Nt=Kt,ie=kt,gt=me)},setLocked:function(Kt){L=Kt},setClear:function(Kt){fe!==Kt&&(i.clearStencil(Kt),fe=Kt)},reset:function(){L=!1,st=null,At=null,bt=null,Ut=null,Nt=null,ie=null,gt=null,fe=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,E=null,v=null,R=null,S=null,A=null,b=new $t(0,0,0),N=0,w=!1,D=null,O=null,U=null,G=null,H=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,rt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=rt>=1):K.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=rt>=2);let tt=null,vt={},Pt=i.getParameter(i.SCISSOR_BOX),ut=i.getParameter(i.VIEWPORT),V=new Me().fromArray(Pt),et=new Me().fromArray(ut);function _t(L,st,At,bt){let Ut=new Uint8Array(4),Nt=i.createTexture();i.bindTexture(L,Nt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ie=0;ie<At;ie++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(st+ie,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Nt}let Vt={};Vt[i.TEXTURE_2D]=_t(i.TEXTURE_2D,i.TEXTURE_2D,1),Vt[i.TEXTURE_CUBE_MAP]=_t(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[i.TEXTURE_2D_ARRAY]=_t(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Vt[i.TEXTURE_3D]=_t(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),dt(i.DEPTH_TEST),a.setFunc(Ks),St(!1),re(Ch),dt(i.CULL_FACE),yt(Ni);function dt(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function mt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function pe(L,st){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===st&&d[i.READ_FRAMEBUFFER]===st?!1:(i.bindFramebuffer(i.FRAMEBUFFER,st),d[i.DRAW_FRAMEBUFFER]=st,d[i.READ_FRAMEBUFFER]=st,!0):d[L]===st?!1:(i.bindFramebuffer(L,st),d[L]=st,!0)}function Xt(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function te(L,st){let At=p,bt=!1;if(L){At=f.get(st),At===void 0&&(At=[],f.set(st,At));let Ut=L.textures;if(At.length!==Ut.length||At[0]!==i.COLOR_ATTACHMENT0){for(let Nt=0,ie=Ut.length;Nt<ie;Nt++)At[Nt]=i.COLOR_ATTACHMENT0+Nt;At.length=Ut.length,bt=!0}}else At[0]!==i.BACK&&(At[0]=i.BACK,bt=!0);bt&&i.drawBuffers(At)}function oe(L){return _!==L?(i.useProgram(L),_=L,!0):!1}let lt={[Es]:i.FUNC_ADD,[Cd]:i.FUNC_SUBTRACT,[Rd]:i.FUNC_REVERSE_SUBTRACT};lt[Id]=i.MIN,lt[Pd]=i.MAX;let xt={[Ld]:i.ZERO,[Dd]:i.ONE,[Ud]:i.SRC_COLOR,[Ph]:i.SRC_ALPHA,[zd]:i.SRC_ALPHA_SATURATE,[Od]:i.DST_COLOR,[Fd]:i.DST_ALPHA,[Nd]:i.ONE_MINUS_SRC_COLOR,[Lh]:i.ONE_MINUS_SRC_ALPHA,[kd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Gd]:i.CONSTANT_COLOR,[Hd]:i.ONE_MINUS_CONSTANT_COLOR,[Vd]:i.CONSTANT_ALPHA,[Wd]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(L,st,At,bt,Ut,Nt,ie,gt,fe,Kt){if(L===Ni){g===!0&&(mt(i.BLEND),g=!1);return}if(g===!1&&(dt(i.BLEND),g=!0),L!==Td){if(L!==m||Kt!==w){if((x!==Es||R!==Es)&&(i.blendEquation(i.FUNC_ADD),x=Es,R=Es),Kt)switch(L){case _r:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:le("WebGLState: Invalid blending: ",L);break}else switch(L){case _r:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ms:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:le("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ih:le("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:le("WebGLState: Invalid blending: ",L);break}E=null,v=null,S=null,A=null,b.set(0,0,0),N=0,m=L,w=Kt}return}Ut=Ut||st,Nt=Nt||At,ie=ie||bt,(st!==x||Ut!==R)&&(i.blendEquationSeparate(lt[st],lt[Ut]),x=st,R=Ut),(At!==E||bt!==v||Nt!==S||ie!==A)&&(i.blendFuncSeparate(xt[At],xt[bt],xt[Nt],xt[ie]),E=At,v=bt,S=Nt,A=ie),(gt.equals(b)===!1||fe!==N)&&(i.blendColor(gt.r,gt.g,gt.b,fe),b.copy(gt),N=fe),m=L,w=!1}function zt(L,st){L.side===Mn?mt(i.CULL_FACE):dt(i.CULL_FACE);let At=L.side===qe;st&&(At=!At),St(At),L.blending===_r&&L.transparent===!1?yt(Ni):yt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let bt=L.stencilWrite;o.setTest(bt),bt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ee(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function St(L){D!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),D=L)}function re(L){L!==Md?(dt(i.CULL_FACE),L!==O&&(L===Ch?i.cullFace(i.BACK):L===Ed?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),O=L}function Gt(L){L!==U&&(X&&i.lineWidth(L),U=L)}function ee(L,st,At){L?(dt(i.POLYGON_OFFSET_FILL),(G!==st||H!==At)&&(G=st,H=At,a.getReversed()&&(st=-st,At=-At),i.polygonOffset(st,At))):mt(i.POLYGON_OFFSET_FILL)}function nt(L){L?dt(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function Tt(L){L===void 0&&(L=i.TEXTURE0+Q-1),tt!==L&&(i.activeTexture(L),tt=L)}function P(L,st,At){At===void 0&&(tt===null?At=i.TEXTURE0+Q-1:At=tt);let bt=vt[At];bt===void 0&&(bt={type:void 0,texture:void 0},vt[At]=bt),(bt.type!==L||bt.texture!==st)&&(tt!==At&&(i.activeTexture(At),tt=At),i.bindTexture(L,st||Vt[L]),bt.type=L,bt.texture=st)}function Et(){let L=vt[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(L){le("WebGLState:",L)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(L){le("WebGLState:",L)}}function at(){try{i.texSubImage2D(...arguments)}catch(L){le("WebGLState:",L)}}function It(){try{i.texSubImage3D(...arguments)}catch(L){le("WebGLState:",L)}}function Ht(){try{i.compressedTexSubImage2D(...arguments)}catch(L){le("WebGLState:",L)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){le("WebGLState:",L)}}function C(){try{i.texStorage2D(...arguments)}catch(L){le("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){le("WebGLState:",L)}}function q(){try{i.texImage2D(...arguments)}catch(L){le("WebGLState:",L)}}function ft(){try{i.texImage3D(...arguments)}catch(L){le("WebGLState:",L)}}function ht(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function wt(L,st){u[L]!==st&&(i.pixelStorei(L,st),u[L]=st)}function Dt(L){V.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),V.copy(L))}function ot(L){et.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),et.copy(L))}function it(L,st){let At=c.get(st);At===void 0&&(At=new WeakMap,c.set(st,At));let bt=At.get(L);bt===void 0&&(bt=i.getUniformBlockIndex(st,L.name),i.uniformBlockBinding(st,bt,bt),At.set(L,bt))}function Ct(L,st,At){let Ut=c.get(st).get(L);l[Ut]!==At&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,At),l[Ut]=At)}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,vt={},d={},l={},f=new WeakMap,p=[],_=null,g=!1,m=null,x=null,E=null,v=null,R=null,S=null,A=null,b=new $t(0,0,0),N=0,w=!1,D=null,O=null,U=null,G=null,H=null,V.set(0,0,i.canvas.width,i.canvas.height),et.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:dt,disable:mt,bindFramebuffer:pe,getBoundFramebuffer:Xt,drawBuffers:te,useProgram:oe,setBlending:yt,setMaterial:zt,setFlipSided:St,setCullFace:re,setLineWidth:Gt,setPolygonOffset:ee,setScissorTest:nt,activeTexture:Tt,bindTexture:P,unbindTexture:Et,compressedTexImage2D:Mt,compressedTexImage3D:ne,texImage2D:q,texImage3D:ft,pixelStorei:wt,getParameter:ht,updateUBOMapping:it,uniformBlockBinding:Ct,texStorage2D:C,texStorage3D:y,texSubImage2D:at,texSubImage3D:It,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Wt,scissor:Dt,viewport:ot,reset:jt}}function ex(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ct,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,y){return g?new OffscreenCanvas(C,y):$r("canvas")}function x(C,y,q){let ft=1,ht=Wt(C);if((ht.width>q||ht.height>q)&&(ft=q/Math.max(ht.width,ht.height)),ft<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let wt=Math.floor(ft*ht.width),Dt=Math.floor(ft*ht.height);d===void 0&&(d=m(wt,Dt));let ot=y?m(wt,Dt):d;return ot.width=wt,ot.height=Dt,ot.getContext("2d").drawImage(C,0,0,wt,Dt),ae("WebGLRenderer: Texture has been resized from ("+ht.width+"x"+ht.height+") to ("+wt+"x"+Dt+")."),ot}else return"data"in C&&ae("WebGLRenderer: Image in DataTexture is too big ("+ht.width+"x"+ht.height+")."),C;return C}function E(C){return C.type===En&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function v(C){i.generateMipmap(C)}function R(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,y,q,ft,ht,wt=!1){if(C!==null){if(i[C]!==void 0)return i[C];ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Dt;ft&&(Dt=t.get("EXT_texture_norm16"),Dt||ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=y;if(y===i.RED&&(q===i.FLOAT&&(ot=i.R32F),q===i.HALF_FLOAT&&(ot=i.R16F),q===i.UNSIGNED_BYTE&&(ot=i.R8),q===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.R16_EXT),q===i.SHORT&&Dt&&(ot=Dt.R16_SNORM_EXT)),y===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.R8UI),q===i.UNSIGNED_SHORT&&(ot=i.R16UI),q===i.UNSIGNED_INT&&(ot=i.R32UI),q===i.BYTE&&(ot=i.R8I),q===i.SHORT&&(ot=i.R16I),q===i.INT&&(ot=i.R32I)),y===i.RG&&(q===i.FLOAT&&(ot=i.RG32F),q===i.HALF_FLOAT&&(ot=i.RG16F),q===i.UNSIGNED_BYTE&&(ot=i.RG8),q===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.RG16_EXT),q===i.SHORT&&Dt&&(ot=Dt.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RG8UI),q===i.UNSIGNED_SHORT&&(ot=i.RG16UI),q===i.UNSIGNED_INT&&(ot=i.RG32UI),q===i.BYTE&&(ot=i.RG8I),q===i.SHORT&&(ot=i.RG16I),q===i.INT&&(ot=i.RG32I)),y===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),q===i.UNSIGNED_INT&&(ot=i.RGB32UI),q===i.BYTE&&(ot=i.RGB8I),q===i.SHORT&&(ot=i.RGB16I),q===i.INT&&(ot=i.RGB32I)),y===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),q===i.UNSIGNED_INT&&(ot=i.RGBA32UI),q===i.BYTE&&(ot=i.RGBA8I),q===i.SHORT&&(ot=i.RGBA16I),q===i.INT&&(ot=i.RGBA32I)),y===i.RGB&&(q===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.RGB16_EXT),q===i.SHORT&&Dt&&(ot=Dt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),y===i.RGBA){let it=wt?Zr:ve.getTransfer(ht);q===i.FLOAT&&(ot=i.RGBA32F),q===i.HALF_FLOAT&&(ot=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ot=it===Ee?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.RGBA16_EXT),q===i.SHORT&&Dt&&(ot=Dt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function A(C,y){let q;return C?y===null||y===si||y===Cs?q=i.DEPTH24_STENCIL8:y===En?q=i.DEPTH32F_STENCIL8:y===xr&&(q=i.DEPTH24_STENCIL8,ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===si||y===Cs?q=i.DEPTH_COMPONENT24:y===En?q=i.DEPTH_COMPONENT32F:y===xr&&(q=i.DEPTH_COMPONENT16),q}function b(C,y){return E(C)===!0||C.isFramebufferTexture&&C.minFilter!==Oe&&C.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?y.mipmaps.length:1}function N(C){let y=new WeakRef(C);n.get(C).__ref=y,p.add(y),_.register(C,y,y)}function w(C){let y=n.get(C).__ref;y!==void 0&&(p.delete(y),_.unregister(y))}function D(C){U(C.target)}function O(C){G(C.target)}function U(C){C.removeEventListener("dispose",D),w(C),Q(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function G(C){C.removeEventListener("dispose",O),w(C),rt(C)}function H(){for(let C of p){let y=C.deref();y!==void 0&&(y.isRenderTarget===!0?G(y):U(y))}p.clear(),u.clear()}function Q(C){let y=n.get(C);if(y.__webglInit===void 0)return;let q=C.source,ft=f.get(q);if(ft){let ht=ft[y.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&X(C),Object.keys(ft).length===0&&f.delete(q)}n.remove(C)}function X(C){let y=n.get(C);i.deleteTexture(y.__webglTexture);let q=C.source,ft=f.get(q);delete ft[y.__cacheKey],a.memory.textures--}function rt(C){let y=n.get(C);y.__depthDisposeCallback&&y.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&U(q),C.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(y.__webglFramebuffer[ht]))for(let wt=0;wt<y.__webglFramebuffer[ht].length;wt++)i.deleteFramebuffer(y.__webglFramebuffer[ht][wt]);else i.deleteFramebuffer(y.__webglFramebuffer[ht]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ht])}else{if(Array.isArray(y.__webglFramebuffer))for(let ht=0;ht<y.__webglFramebuffer.length;ht++)i.deleteFramebuffer(y.__webglFramebuffer[ht]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ht=0;ht<y.__webglColorRenderbuffer.length;ht++)y.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ht]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ft=C.textures;for(let ht=0,wt=ft.length;ht<wt;ht++){let Dt=n.get(ft[ht]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(ft[ht])}n.remove(C)}let K=0;function tt(){K=0}function vt(){return K}function Pt(C){K=C}function ut(){let C=K;return C>=s.maxTextures&&ae("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,C}function V(C){let y=[];return y.push(C.wrapS),y.push(C.wrapT),y.push(C.wrapR||0),y.push(C.magFilter),y.push(C.minFilter),y.push(C.anisotropy),y.push(C.internalFormat),y.push(C.format),y.push(C.type),y.push(C.generateMipmaps),y.push(C.mipmapsAutoUpdate),y.push(C.premultiplyAlpha),y.push(C.flipY),y.push(C.unpackAlignment),y.push(C.colorSpace),y.join()}function et(C,y){let q=n.get(C);if(C.isVideoTexture&&It(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let ft=C.image;if(ft===null)ae("WebGLRenderer: Texture marked for update but no image data found.");else if(ft.complete===!1)ae("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(q,C,y);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+y)}function _t(C,y){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){yt(q,C,y);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+y)}function Vt(C,y){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){yt(q,C,y);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+y)}function dt(C,y){let q=n.get(C);if(C.version>0&&q.__version!==C.version){zt(q,C,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+y)}let mt={[_s]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[il]:i.MIRRORED_REPEAT},pe={[Oe]:i.NEAREST,[Pl]:i.NEAREST_MIPMAP_NEAREST,[Uh]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[jd]:i.LINEAR_MIPMAP_NEAREST,[Ts]:i.LINEAR_MIPMAP_LINEAR},Xt={[Qd]:i.NEVER,[Vh]:i.ALWAYS,[Zd]:i.LESS,[Gh]:i.LEQUAL,[$d]:i.EQUAL,[Hh]:i.GEQUAL,[tf]:i.GREATER,[ef]:i.NOTEQUAL};function te(C,y){let q=y.magFilter,ft=y.minFilter;if(y.type===En&&y.format!==pi&&y.format!==Ai&&t.has("OES_texture_float_linear")===!1&&((q!==Oe||ft!==Oe&&ft!==Pl)&&fi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Oe,ft=ft!==Oe&&ft!==sn&&y.mipmaps.length>0?Pl:Oe),i.texParameteri(C,i.TEXTURE_WRAP_S,mt[y.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,mt[y.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,mt[y.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,pe[q]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,pe[ft]),y.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Xt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Oe||y.minFilter!==Uh&&y.minFilter!==Ts||y.type===En&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function oe(C,y){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,y.addEventListener("dispose",D),N(y));let ft=y.source,ht=f.get(ft);ht===void 0&&(ht={},f.set(ft,ht));let wt=V(y);if(wt!==C.__cacheKey){ht[wt]===void 0&&(ht[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ht[wt].usedTimes++;let Dt=ht[C.__cacheKey];Dt!==void 0&&(ht[C.__cacheKey].usedTimes--,Dt.usedTimes===0&&X(y)),C.__cacheKey=wt,C.__webglTexture=ht[wt].texture}return q}function lt(C,y,q){return Math.floor(Math.floor(C/q)/y)}function xt(C,y,q,ft){let wt=C.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,q,ft,y.data);else{wt.sort((jt,L)=>jt.start-L.start);let Dt=0;for(let jt=1;jt<wt.length;jt++){let L=wt[Dt],st=wt[jt],At=L.start+L.count,bt=lt(st.start,y.width,4),Ut=lt(L.start,y.width,4);st.start<=At+1&&bt===Ut&&lt(st.start+st.count-1,y.width,4)===bt?L.count=Math.max(L.count,st.start+st.count-L.start):(++Dt,wt[Dt]=st)}wt.length=Dt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),it=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let jt=0,L=wt.length;jt<L;jt++){let st=wt[jt],At=Math.floor(st.start/4),bt=Math.ceil(st.count/4),Ut=At%y.width,Nt=Math.floor(At/y.width),ie=bt,gt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Nt,ie,gt,q,ft,y.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,it),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function yt(C,y,q){let ft=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ft=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ft=i.TEXTURE_3D);let ht=oe(C,y),wt=y.source;e.bindTexture(ft,C.__webglTexture,i.TEXTURE0+q);let Dt=n.get(wt);if(wt.version!==Dt.__version||ht===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let gt=ve.getPrimaries(ve.workingColorSpace),fe=y.colorSpace===Bi?null:ve.getPrimaries(y.colorSpace),Kt=y.colorSpace===Bi||gt===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let it=x(y.image,!1,s.maxTextureSize);it=Ht(y,it);let Ct=r.convert(y.format,y.colorSpace),jt=r.convert(y.type),L=S(y.internalFormat,Ct,jt,y.normalized,y.colorSpace,y.isVideoTexture);te(ft,y);let st,At=y.mipmaps,bt=y.isVideoTexture!==!0,Ut=Dt.__version===void 0||ht===!0,Nt=wt.dataReady,ie=b(y,it);if(y.isDepthTexture)L=A(y.format===Ai,y.type),Ut&&(bt?e.texStorage2D(i.TEXTURE_2D,1,L,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,Ct,jt,null));else if(y.isDataTexture)if(At.length>0){bt&&Ut&&e.texStorage2D(i.TEXTURE_2D,ie,L,At[0].width,At[0].height);for(let gt=0,fe=At.length;gt<fe;gt++)st=At[gt],bt?Nt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,st.width,st.height,Ct,jt,st.data):e.texImage2D(i.TEXTURE_2D,gt,L,st.width,st.height,0,Ct,jt,st.data);y.generateMipmaps=!1}else bt?(Ut&&e.texStorage2D(i.TEXTURE_2D,ie,L,it.width,it.height),Nt&&xt(y,it,Ct,jt)):e.texImage2D(i.TEXTURE_2D,0,L,it.width,it.height,0,Ct,jt,it.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){bt&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,L,At[0].width,At[0].height,it.depth);for(let gt=0,fe=At.length;gt<fe;gt++)if(st=At[gt],y.format!==ri)if(Ct!==null)if(bt){if(Nt)if(y.layerUpdates.size>0){let Kt=$h(st.width,st.height,y.format,y.type);for(let kt of y.layerUpdates){let me=st.data.subarray(kt*Kt/st.data.BYTES_PER_ELEMENT,(kt+1)*Kt/st.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,kt,st.width,st.height,1,Ct,me)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,it.depth,Ct,st.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,L,st.width,st.height,it.depth,0,st.data,0,0);else ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Nt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,it.depth,Ct,jt,st.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,L,st.width,st.height,it.depth,0,Ct,jt,st.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{bt&&Ut&&e.texStorage2D(i.TEXTURE_2D,ie,L,At[0].width,At[0].height);for(let gt=0,fe=At.length;gt<fe;gt++)st=At[gt],y.format!==ri?Ct!==null?bt?Nt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,st.width,st.height,Ct,st.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,L,st.width,st.height,0,st.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Nt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,st.width,st.height,Ct,jt,st.data):e.texImage2D(i.TEXTURE_2D,gt,L,st.width,st.height,0,Ct,jt,st.data)}else if(y.isDataArrayTexture)if(bt){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ie,L,it.width,it.height,it.depth),Nt)if(y.layerUpdates.size>0){let gt=$h(it.width,it.height,y.format,y.type);for(let fe of y.layerUpdates){let Kt=it.data.subarray(fe*gt/it.data.BYTES_PER_ELEMENT,(fe+1)*gt/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,fe,it.width,it.height,1,Ct,jt,Kt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,Ct,jt,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,L,it.width,it.height,it.depth,0,Ct,jt,it.data);else if(y.isData3DTexture)bt?(Ut&&e.texStorage3D(i.TEXTURE_3D,ie,L,it.width,it.height,it.depth),Nt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,Ct,jt,it.data)):e.texImage3D(i.TEXTURE_3D,0,L,it.width,it.height,it.depth,0,Ct,jt,it.data);else if(y.isFramebufferTexture){if(Ut)if(bt)e.texStorage2D(i.TEXTURE_2D,ie,L,it.width,it.height);else{let gt=it.width,fe=it.height;for(let Kt=0;Kt<ie;Kt++)e.texImage2D(i.TEXTURE_2D,Kt,L,gt,fe,0,Ct,jt,null),gt>>=1,fe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let gt=i.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==gt){gt.appendChild(it),u.add(y),gt.onpaint=me=>{let Fe=me.changedElements;for(let Ln of u)Fe.includes(Ln.image)&&(Ln.needsUpdate=!0)},gt.requestPaint();return}let fe;try{fe=gt.getElementImageDefaultSize(it)}catch(me){if(me.name!=="InvalidStateError")throw me;gt.requestPaint();return}let Kt=Math.ceil(fe.width),kt=Math.ceil(fe.height);if(Kt===0||kt===0)return;(Ut||C.__width!==Kt||C.__height!==kt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Kt,kt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Kt,C.__height=kt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,it,{width:Kt,height:kt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(bt&&Ut){let gt=Wt(At[0]);e.texStorage2D(i.TEXTURE_2D,ie,L,gt.width,gt.height)}for(let gt=0,fe=At.length;gt<fe;gt++)st=At[gt],bt?Nt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,Ct,jt,st):e.texImage2D(i.TEXTURE_2D,gt,L,Ct,jt,st);y.generateMipmaps=!1}else if(bt){if(Ut){let gt=Wt(it);e.texStorage2D(i.TEXTURE_2D,ie,L,gt.width,gt.height)}Nt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,jt,it)}else e.texImage2D(i.TEXTURE_2D,0,L,Ct,jt,it);E(y)&&y.mipmapsAutoUpdate===!0&&v(ft),Dt.__version=wt.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function zt(C,y,q){if(y.image.length!==6)return;let ft=oe(C,y),ht=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+q);let wt=n.get(ht);if(ht.version!==wt.__version||ft===!0){e.activeTexture(i.TEXTURE0+q);let Dt=ve.getPrimaries(ve.workingColorSpace),ot=y.colorSpace===Bi?null:ve.getPrimaries(y.colorSpace),it=y.colorSpace===Bi||Dt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,jt=y.image[0]&&y.image[0].isDataTexture,L=[];for(let kt=0;kt<6;kt++)!Ct&&!jt?L[kt]=x(y.image[kt],!0,s.maxCubemapSize):L[kt]=jt?y.image[kt].image:y.image[kt],L[kt]=Ht(y,L[kt]);let st=L[0],At=r.convert(y.format,y.colorSpace),bt=r.convert(y.type),Ut=S(y.internalFormat,At,bt,y.normalized,y.colorSpace),Nt=y.isVideoTexture!==!0,ie=wt.__version===void 0||ft===!0,gt=ht.dataReady,fe=b(y,st);te(i.TEXTURE_CUBE_MAP,y);let Kt;if(y.isDepthTexture){if(Ut=A(y.format===Ai,y.type),ie)if(Nt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,st.width,st.height);else for(let kt=0;kt<6;kt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ut,st.width,st.height,0,At,bt,null)}else if(Ct){Nt&&ie&&e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ut,st.width,st.height);for(let kt=0;kt<6;kt++){Kt=L[kt].mipmaps;for(let me=0;me<Kt.length;me++){let Fe=Kt[me];y.format!==ri?At!==null?Nt?gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me,0,0,Fe.width,Fe.height,At,Fe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me,Ut,Fe.width,Fe.height,0,Fe.data):ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me,0,0,Fe.width,Fe.height,At,bt,Fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me,Ut,Fe.width,Fe.height,0,At,bt,Fe.data)}}}else{if(Kt=y.mipmaps,Nt&&ie){Kt.length>0&&fe++;let kt=Wt(L[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,fe,Ut,kt.width,kt.height)}for(let kt=0;kt<6;kt++)if(jt){Nt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,L[kt].width,L[kt].height,At,bt,L[kt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ut,L[kt].width,L[kt].height,0,At,bt,L[kt].data);for(let me=0;me<Kt.length;me++){let Ln=Kt[me].image[kt].image;Nt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me+1,0,0,Ln.width,Ln.height,At,bt,Ln.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me+1,Ut,Ln.width,Ln.height,0,At,bt,Ln.data)}}else{Nt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,0,0,At,bt,L[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,0,Ut,At,bt,L[kt]);for(let me=0;me<Kt.length;me++){let Fe=Kt[me];Nt?gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me+1,0,0,At,bt,Fe.image[kt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+kt,me+1,Ut,At,bt,Fe.image[kt])}}}E(y)&&y.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),wt.__version=ht.version,y.onUpdate&&y.onUpdate(y)}C.__version=y.version}function St(C,y,q,ft,ht,wt){let Dt=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),it=S(q.internalFormat,Dt,ot,q.normalized,q.colorSpace),Ct=n.get(y),jt=n.get(q);if(jt.__renderTarget=y,!Ct.__hasExternalTextures){let L=Math.max(1,y.width>>wt),st=Math.max(1,y.height>>wt);ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?e.texImage3D(ht,wt,it,L,st,y.depth,0,Dt,ot,null):e.texImage2D(ht,wt,it,L,st,0,Dt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ft,ht,jt.__webglTexture,0,ne(y)):(ht===i.TEXTURE_2D||ht>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ft,ht,jt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(C,y,q){if(i.bindRenderbuffer(i.RENDERBUFFER,C),y.depthBuffer){let ft=y.depthTexture,ht=ft&&ft.isDepthTexture?ft.type:null,wt=A(y.stencilBuffer,ht),Dt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;at(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(y),wt,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(y),wt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,wt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,C)}else{let ft=y.textures;for(let ht=0;ht<ft.length;ht++){let wt=ft[ht],Dt=r.convert(wt.format,wt.colorSpace),ot=r.convert(wt.type),it=S(wt.internalFormat,Dt,ot,wt.normalized,wt.colorSpace);at(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(y),it,y.width,y.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(y),it,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,it,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(C,y,q){let ft=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ht=n.get(y.depthTexture);ht.__renderTarget=y;let wt=ft?y.depthTexture.image[0]:y.depthTexture.image;(!ht.__webglTexture||wt.width!==y.width||wt.height!==y.height)&&(wt.width=y.width,wt.height=y.height,y.depthTexture.needsUpdate=!0),ft?dt(y.depthTexture,0):et(y.depthTexture,0);let Dt=ht.__webglTexture,ot=ne(y),it=ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ct=y.depthTexture.format===Ai?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===pi)at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,it,Dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,it,Dt,0);else if(y.depthTexture.format===Ai)at(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,it,Dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,it,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(C){let y=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==C.depthTexture){let ft=C.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ft){let ht=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ft.removeEventListener("dispose",ht)};ft.addEventListener("dispose",ht),y.__depthDisposeCallback=ht}y.__boundDepthTexture=ft}if(C.depthTexture&&!y.__autoAllocateDepthBuffer)if(q)for(let ft=0;ft<6;ft++)Gt(y.__webglFramebuffer[ft],C,ft);else C.texture.mipmaps.length>0?Gt(y.__webglFramebuffer[0],C,0):Gt(y.__webglFramebuffer,C,0);else if(q){y.__webglDepthbuffer=[];for(let ft=0;ft<6;ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ft]),y.__webglDepthbuffer[ft]===void 0)y.__webglDepthbuffer[ft]=i.createRenderbuffer(),re(y.__webglDepthbuffer[ft],C,!1);else{let ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=y.__webglDepthbuffer[ft];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),re(y.__webglDepthbuffer,C,!1);else{let ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(C,y,q){let ft=n.get(C);y!==void 0&&St(ft.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&ee(C)}function Tt(C){let y=C.texture,q=n.get(C),ft=n.get(y);C.addEventListener("dispose",O),N(C);let ht=C.textures,wt=C.isWebGLCubeRenderTarget===!0,Dt=ht.length>1;if(Dt||(ft.__webglTexture===void 0&&(ft.__webglTexture=i.createTexture()),ft.__version=y.version,a.memory.textures++),wt){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let it=0;it<y.mipmaps.length;it++)q.__webglFramebuffer[ot][it]=i.createFramebuffer()}else q.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(y.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)q.__webglFramebuffer[ot]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ot=0,it=ht.length;ot<it;ot++){let Ct=n.get(ht[ot]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(C.samples>0&&at(C)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<ht.length;ot++){let it=ht[ot];q.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let Ct=r.convert(it.format,it.colorSpace),jt=r.convert(it.type),L=S(it.internalFormat,Ct,jt,it.normalized,it.colorSpace,C.isXRRenderTarget===!0),st=ne(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,L,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),re(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture),te(i.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)St(q.__webglFramebuffer[ot][it],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,it);else St(q.__webglFramebuffer[ot],C,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);E(y)?v(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let ot=0,it=ht.length;ot<it;ot++){let Ct=ht[ot],jt=n.get(Ct),L=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(L,jt.__webglTexture),te(L,Ct),St(q.__webglFramebuffer,C,Ct,i.COLOR_ATTACHMENT0+ot,L,0),E(Ct)&&v(L)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ot=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,ft.__webglTexture),te(ot,y),y.mipmaps.length>0)for(let it=0;it<y.mipmaps.length;it++)St(q.__webglFramebuffer[it],C,y,i.COLOR_ATTACHMENT0,ot,it);else St(q.__webglFramebuffer,C,y,i.COLOR_ATTACHMENT0,ot,0);E(y)?v(ot):y.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ee(C)}function P(C){let y=C.textures;for(let q=0,ft=y.length;q<ft;q++){let ht=y[q];if(E(ht)&&ht.mipmapsAutoUpdate===!0){let wt=R(C),Dt=n.get(ht).__webglTexture;e.bindTexture(wt,Dt),v(wt),e.unbindTexture()}}}let Et=[];function Mt(C){if(C.samples>0){if(at(C)===!1){let y=C.textures,q=C.width,ft=C.height,ht=i.COLOR_BUFFER_BIT,wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(C),ot=y.length>1;if(ot)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(ht|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(ht|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let jt=n.get(y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,jt,0)}i.blitFramebuffer(0,0,q,ft,0,0,q,ft,ht,i.NEAREST),l===!0&&(Et.length=0,Et.push(i.COLOR_ATTACHMENT0+Ct),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Et.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ct]);let jt=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let y=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ne(C){return Math.min(s.maxSamples,C.samples)}function at(C){let y=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function It(C){let y=a.render.frame;h.get(C)!==y&&(h.set(C,y),C.update())}function Ht(C,y){let q=C.colorSpace,ft=C.format,ht=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Qr&&q!==Bi&&(ve.getTransfer(q)===Ee?(ft!==ri||ht!==Rn)&&ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):le("WebGLTextures: Unsupported texture color space:",q)),y}function Wt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=ut,this.resetTextureUnits=tt,this.getTextureUnits=vt,this.setTextureUnits=Pt,this.setTexture2D=et,this.setTexture2DArray=_t,this.setTexture3D=Vt,this.setTextureCube=dt,this.rebindTextures=nt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=St,this.useMultisampledRTT=at,this.dispose=H}function nx(i,t){function e(n,s=Bi){let r,a=ve.getTransfer(s);if(n===Rn)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Fh)return i.SHORT;if(n===xr)return i.UNSIGNED_SHORT;if(n===Ll)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===En)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===zh)return i.RGB;if(n===ri)return i.RGBA;if(n===pi)return i.DEPTH_COMPONENT;if(n===Ai)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Va||n===Wa||n===qa||n===Xa)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Va)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Va)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===zl||n===Gl||n===Hl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vl||n===Wl||n===ql||n===Xl||n===jl||n===ja||n===Jl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vl||n===Wl)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===jl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ja)return r.COMPRESSED_RG11_EAC;if(n===Jl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yl||n===Kl||n===Ql||n===Zl||n===$l||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$l)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ic)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===cc||n===hc||n===uc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===cc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===fc||n===Ja||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ja)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}function ax(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Kh(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,x,E):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===qe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===qe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=t.get(m),E=x.envMap,v=x.envMapRotation;E&&(g.envMap.value=E,g.envMapRotation.value.setFromMatrix4(rx.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(qf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,x,E){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=E*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===qe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let x=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ox(i,t,e,n){let s={},r={};function a(x,E){let v=E.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,E){let v=s[x.id];v===void 0&&(p(x),v=l(x),s[x.id]=v,x.addEventListener("dispose",g));let R=E.program;n.updateUBOMapping(x,R);let S=t.render.frame;r[x.id]!==S&&(c(x),r[x.id]=S)}function l(x){let E=i.createBuffer(),v=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,R),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(x){let E=s[x.id],v=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let S=0,A=v.length;S<A;S++){let b=v[S];if(Array.isArray(b))for(let N=0,w=b.length;N<w;N++)h(b[N],S,N,R);else h(b,S,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,E,v,R){if(d(x,E,v,R)===!0){let S=x.__offset,A=x.value;if(Array.isArray(A)){let b=0;for(let N=0;N<A.length;N++){let w=A[N],D=_(w,!0);u(w,x.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(A,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,x.__data)}}function u(x,E,v){typeof x=="number"||typeof x=="boolean"?E[v]=x:x.isMatrix3?(E[v]=x.elements[0],E[v+1]=x.elements[1],E[v+2]=x.elements[2],E[v+3]=0,E[v+4]=x.elements[3],E[v+5]=x.elements[4],E[v+6]=x.elements[5],E[v+7]=0,E[v+8]=x.elements[6],E[v+9]=x.elements[7],E[v+10]=x.elements[8],E[v+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-v),v):x.toArray(E,v)}function d(x,E,v,R){let S=x.value,A=E+"_"+v;if(Array.isArray(S)){R[A]===void 0&&(R[A]=[]);let b=R[A],N=!1;for(let w=0;w<S.length;w++)f(S[w],b,w)===!0&&(N=!0);return N}return f(S,R,A)}function f(x,E,v){if(E[v]===void 0)return typeof x=="number"||typeof x=="boolean"?E[v]=x:ArrayBuffer.isView(x)?E[v]=x.slice():E[v]=x.clone(),!0;{let R=E[v];if(typeof x=="number"||typeof x=="boolean"){if(R!==x)return E[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(R.equals(x)===!1)return R.copy(x),!0}}return!1}function p(x){let E=x.uniforms,v=0,R=16;for(let A=0,b=E.length;A<b;A++){let N=Array.isArray(E[A])?E[A]:[E[A]];for(let w=0,D=N.length;w<D;w++){let O=N[w],U=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(E[A])||Array.isArray(O.value),H=v;for(let X=0,rt=U.length;X<rt;X++){let K=U[X],tt=_(K,G),vt=v%R,Pt=vt%tt.boundary,ut=vt+Pt;v+=Pt,ut!==0&&R-ut<tt.storage&&(v+=R-ut),X===0&&(H=v),v+=tt.storage}let Q=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Q((v-H)/Float32Array.BYTES_PER_ELEMENT),O.__offset=H}}let S=v%R;return S>0&&(v+=R-S),x.__size=v,x.__cache={},this}function _(x,E){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):ae("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(x){let E=x.target;E.removeEventListener("dispose",g),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}function cx(){return _i===null&&(_i=new ra(lx,16,16,ss,an),_i.name="DFG_LUT",_i.minFilter=sn,_i.magFilter=sn,_i.wrapS=di,_i.wrapT=di,_i.generateMipmaps=!1,_i.needsUpdate=!0),_i}var S0,M0,E0,w0,T0,C0,R0,I0,P0,L0,D0,U0,N0,F0,B0,O0,k0,z0,G0,H0,V0,W0,q0,X0,j0,J0,Y0,K0,Q0,Z0,$0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,hg,ug,dg,fg,pg,mg,gg,Ag,_g,xg,vg,yg,bg,Sg,Mg,Eg,wg,Tg,Cg,Rg,Ig,Pg,Lg,Dg,Ug,Ng,Fg,Bg,Og,kg,zg,Gg,Hg,Vg,Wg,qg,Xg,jg,Jg,Yg,Kg,Qg,Zg,$g,tA,eA,nA,iA,sA,rA,aA,oA,lA,cA,hA,uA,dA,fA,pA,mA,gA,AA,_A,xA,vA,yA,bA,SA,MA,EA,wA,TA,CA,RA,IA,PA,LA,DA,UA,NA,FA,BA,OA,kA,zA,GA,HA,VA,WA,qA,XA,jA,JA,YA,KA,QA,ZA,$A,t1,e1,Ae,$a,_c,n1,gf,i1,iu,Ot,wn,gc,r1,Ff,Af,u1,d1,Bf,Of,f1,p1,m1,yr,w1,kf,zf,Gf,Hf,Vf,Wf,_f,xf,vf,yf,bf,su,ru,au,eu,vr,m_,g_,Ef,v_,Ac,w_,C_,I_,L_,U_,B_,lu,cu,q_,Y_,K_,Q_,Z_,Uf,Qa,nu,ix,sx,hu,uu,rx,qf,lx,_i,vc,en=Ne(()=>{tu();tu();S0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,E0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,R0=`#ifdef USE_AOMAP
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
#endif`,I0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P0=`#ifdef USE_BATCHING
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
#endif`,L0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F0=`#ifdef USE_IRIDESCENCE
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
#endif`,B0=`#ifdef USE_BUMPMAP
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
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,V0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,W0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,X0=`#define PI 3.141592653589793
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
} // validated`,j0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",$0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sg=`#ifdef USE_ENVMAP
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
#endif`,rg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ag=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,og=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cg=`#ifdef USE_GRADIENTMAP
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
}`,hg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ug=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pg=`#ifdef USE_ANISOTROPY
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
#endif`,mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ag=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_g=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xg=`PhysicalMaterial material;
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
#endif`,vg=`uniform sampler2D dfgLUT;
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
}`,yg=`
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
#endif`,bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Eg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ig=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Lg=`#if defined( USE_POINTS_UV )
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
#endif`,Dg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ng=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`#ifdef USE_MORPHTARGETS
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
#endif`,kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Xg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,iA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,aA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oA=`float getShadowMask() {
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
}`,lA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cA=`#ifdef USE_SKINNING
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
#endif`,hA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uA=`#ifdef USE_SKINNING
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
#endif`,dA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gA=`#ifdef USE_TRANSMISSION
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
#endif`,AA=`#ifdef USE_TRANSMISSION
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
#endif`,_A=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,SA=`uniform sampler2D t2D;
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
}`,MA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EA=`uniform float backgroundBlurriness;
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
}`,wA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,TA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,CA=`#include <common>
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
}`,RA=`#if DEPTH_PACKING == 3200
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
}`,IA=`#define DISTANCE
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
}`,PA=`#define DISTANCE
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
}`,LA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,DA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UA=`uniform float scale;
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
}`,NA=`uniform vec3 diffuse;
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
}`,FA=`#include <common>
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
}`,BA=`uniform vec3 diffuse;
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
}`,OA=`#define LAMBERT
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
}`,kA=`#define LAMBERT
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
}`,zA=`#define MATCAP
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
}`,GA=`#define MATCAP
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
}`,HA=`#define NORMAL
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
}`,VA=`#define NORMAL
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
}`,WA=`#define PHONG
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
}`,qA=`#define PHONG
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
}`,XA=`#define STANDARD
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
}`,jA=`#define STANDARD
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
}`,JA=`#define TOON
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
}`,YA=`#define TOON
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
}`,KA=`uniform float size;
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
}`,QA=`uniform vec3 diffuse;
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
}`,ZA=`#include <common>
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
}`,$A=`uniform vec3 color;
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
}`,t1=`uniform float rotation;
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
}`,e1=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:S0,alphahash_pars_fragment:M0,alphamap_fragment:E0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:C0,aomap_fragment:R0,aomap_pars_fragment:I0,batching_pars_vertex:P0,batching_vertex:L0,begin_vertex:D0,beginnormal_vertex:U0,bsdfs:N0,iridescence_fragment:F0,bumpmap_pars_fragment:B0,clipping_planes_fragment:O0,clipping_planes_pars_fragment:k0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:G0,color_fragment:H0,color_pars_fragment:V0,color_pars_vertex:W0,color_vertex:q0,common:X0,defaultnormal_vertex:j0,displacementmap_pars_vertex:J0,displacementmap_vertex:Y0,emissivemap_fragment:K0,emissivemap_pars_fragment:Q0,colorspace_fragment:Z0,colorspace_pars_fragment:$0,envmap_fragment:tg,envmap_common_pars_fragment:eg,envmap_pars_fragment:ng,envmap_pars_vertex:ig,envmap_physical_pars_fragment:pg,envmap_vertex:sg,fog_vertex:rg,fog_pars_vertex:ag,fog_fragment:og,fog_pars_fragment:lg,gradientmap_pars_fragment:cg,lightmap_pars_fragment:hg,lights_lambert_fragment:ug,lights_lambert_pars_fragment:dg,lights_pars_begin:fg,lights_toon_fragment:mg,lights_toon_pars_fragment:gg,lights_phong_fragment:Ag,lights_phong_pars_fragment:_g,lights_physical_fragment:xg,lights_physical_pars_fragment:vg,lights_fragment_begin:yg,lights_fragment_maps:bg,lights_fragment_end:Sg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:Eg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Cg,map_fragment:Rg,map_pars_fragment:Ig,map_particle_fragment:Pg,map_particle_pars_fragment:Lg,metalnessmap_fragment:Dg,metalnessmap_pars_fragment:Ug,morphinstance_vertex:Ng,morphcolor_vertex:Fg,morphnormal_vertex:Bg,morphtarget_pars_vertex:Og,morphtarget_vertex:kg,normal_fragment_begin:zg,normal_fragment_maps:Gg,normal_pars_fragment:Hg,normal_pars_vertex:Vg,normal_vertex:Wg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Xg,clearcoat_normal_fragment_maps:jg,clearcoat_pars_fragment:Jg,iridescence_pars_fragment:Yg,opaque_fragment:Kg,packing:Qg,premultiplied_alpha_fragment:Zg,project_vertex:$g,dithering_fragment:tA,dithering_pars_fragment:eA,roughnessmap_fragment:nA,roughnessmap_pars_fragment:iA,shadowmap_pars_fragment:sA,shadowmap_pars_vertex:rA,shadowmap_vertex:aA,shadowmask_pars_fragment:oA,skinbase_vertex:lA,skinning_pars_vertex:cA,skinning_vertex:hA,skinnormal_vertex:uA,specularmap_fragment:dA,specularmap_pars_fragment:fA,tonemapping_fragment:pA,tonemapping_pars_fragment:mA,transmission_fragment:gA,transmission_pars_fragment:AA,uv_pars_fragment:_A,uv_pars_vertex:xA,uv_vertex:vA,worldpos_vertex:yA,background_vert:bA,background_frag:SA,backgroundCube_vert:MA,backgroundCube_frag:EA,cube_vert:wA,cube_frag:TA,depth_vert:CA,depth_frag:RA,distance_vert:IA,distance_frag:PA,equirect_vert:LA,equirect_frag:DA,linedashed_vert:UA,linedashed_frag:NA,meshbasic_vert:FA,meshbasic_frag:BA,meshlambert_vert:OA,meshlambert_frag:kA,meshmatcap_vert:zA,meshmatcap_frag:GA,meshnormal_vert:HA,meshnormal_frag:VA,meshphong_vert:WA,meshphong_frag:qA,meshphysical_vert:XA,meshphysical_frag:jA,meshtoon_vert:JA,meshtoon_frag:YA,points_vert:KA,points_frag:QA,shadow_vert:ZA,shadow_frag:$A,sprite_vert:t1,sprite_frag:e1},$a=class extends We{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jn(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Ni});r.uniforms.tEquirect.value=e;let a=new Ce(s,r),o=e.minFilter;return e.minFilter===Ts&&(e.minFilter=sn),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},_c=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new Ce(new jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Fi||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};n1=256,gf=256,i1=512,iu=class{constructor(t){this._cubeMapGenerator=new _c(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ka(6/r),16),n1),o=Math.min(2*a,gf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=xc(a,!1,!1),n.texture.minFilter=sn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=s1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Fi||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ka(s),gf),i1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};Ot={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},wn={basic:{uniforms:An([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:An([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:An([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:An([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:An([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new $t(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:An([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:An([Ot.points,Ot.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:An([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:An([Ot.common,Ot.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:An([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:An([Ot.sprite,Ot.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:An([Ot.common,Ot.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:An([Ot.lights,Ot.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};wn.physical={uniforms:An([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new de},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};gc={r:0,b:0,g:0},r1=new be,Ff=new de;Ff.set(-1,0,0,0,1,0,0,0,1);Af=256,u1=3,d1=20,Bf=256,Of=16,f1=3,p1=new I,m1=new $t,yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new _c(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(m1));let g=new mr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Af,Ka(t))}_fromTexture(t,e){t.mapping===Fi||t.mapping===is?this._setSize(t.image.length===0?Af:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=xc(t,!1,!1),n=Math.log2(t)-u1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=A1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Of);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-f1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Bf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};w1={[Na]:"LINEAR_TONE_MAPPING",[Fa]:"REINHARD_TONE_MAPPING",[Ba]:"CINEON_TONE_MAPPING",[ws]:"ACES_FILMIC_TONE_MAPPING",[ka]:"AGX_TONE_MAPPING",[za]:"NEUTRAL_TONE_MAPPING",[Oa]:"CUSTOM_TONE_MAPPING"};kf=new yn,zf=new Ui(1,1),Gf=new la(1),Hf=new ea,Vf=new ol,Wf=new oa,_f=[],xf=[],vf=new Float32Array(16),yf=new Float32Array(9),bf=new Float32Array(4);su=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j1(e.type)}},ru=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f_(e.type)}},au=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eu=/(\w+)(\])?(\[|\.)?/g;vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);p_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};m_=37297,g_=0;Ef=new de;v_={[Na]:"Linear",[Fa]:"Reinhard",[Ba]:"Cineon",[ws]:"ACESFilmic",[ka]:"AgX",[za]:"Neutral",[Oa]:"Custom"};Ac=new I;w_=/^[ \t]*#include +<([\w\d./]+)>/gm;C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;I_={[Ss]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};L_={[is]:"ENVMAP_MODE_REFRACTION"};U_={[Il]:"ENVMAP_BLENDING_MULTIPLY",[qd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};B_=0,lu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new cu(t),e.set(t,n)),n}},cu=class{constructor(t){this.id=B_++,this.code=t,this.usedTimes=0}};q_=0;Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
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
}`,Q_=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],Z_=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],Uf=new be,Qa=new I,nu=new I;ix=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sx=`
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

}`,hu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ze({vertexShader:ix,fragmentShader:sx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ce(new $e(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},uu=class extends ni{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,_=typeof XRWebGLBinding<"u",g=new hu,m={},x=e.getContextAttributes(),E=null,v=null,R=[],S=[],A=new ct,b=null,N=null,w=new Qe;w.viewport=new Me;let D=new Qe;D.viewport=new Me;let O=[w,D],U=new Rl,G=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let et=R[V];return et===void 0&&(et=new nr,R[V]=et),et.getTargetRaySpace()},this.getControllerGrip=function(V){let et=R[V];return et===void 0&&(et=new nr,R[V]=et),et.getGripSpace()},this.getHand=function(V){let et=R[V];return et===void 0&&(et=new nr,R[V]=et),et.getHandSpace()};function Q(V){let et=S.indexOf(V.inputSource);if(et===-1)return;let _t=R[et];_t!==void 0&&(_t.update(V.inputSource,V.frame,c||a),_t.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",rt);for(let V=0;V<R.length;V++){let et=S[V];et!==null&&(S[V]=null,R[V].disconnect(et))}G=null,H=null,g.reset();for(let V in m)delete m[V];if(t.setRenderTarget(E),f=null,d=null,u=null,s=null,v=null,ut.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(A.width,A.height,!1),N!==null){let V=N.camera;V.fov=N.fov,V.zoom=N.zoom,V.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,n.isPresenting===!0&&ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",rt),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Vt=null,dt=null;x.depth&&(dt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=x.stencil?Ai:pi,Vt=x.stencil?Cs:si);let mt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(mt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new We(d.textureWidth,d.textureHeight,{format:ri,type:Rn,depthTexture:new Ui(d.textureWidth,d.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new We(f.framebufferWidth,f.framebufferHeight,{format:ri,type:Rn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ut.setContext(s),ut.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function rt(V){for(let et=0;et<V.removed.length;et++){let _t=V.removed[et],Vt=S.indexOf(_t);Vt>=0&&(S[Vt]=null,R[Vt].disconnect(_t))}for(let et=0;et<V.added.length;et++){let _t=V.added[et],Vt=S.indexOf(_t);if(Vt===-1){for(let mt=0;mt<R.length;mt++)if(mt>=S.length){S.push(_t),Vt=mt;break}else if(S[mt]===null){S[mt]=_t,Vt=mt;break}if(Vt===-1)break}let dt=R[Vt];dt&&dt.connect(_t)}}function K(V,et){et===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(et.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let et=V.near,_t=V.far;g.texture!==null&&(g.depthNear>0&&(et=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),U.near=D.near=w.near=et,U.far=D.far=w.far=_t,(G!==U.near||H!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,H=U.far),U.layers.mask=V.layers.mask|6,w.layers.mask=U.layers.mask&-5,D.layers.mask=U.layers.mask&-3;let Vt=V.parent,dt=U.cameras;K(U,Vt);for(let mt=0;mt<dt.length;mt++)K(dt[mt],Vt);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),N===null&&V.isPerspectiveCamera&&(N={camera:V,fov:V.fov,zoom:V.zoom}),tt(V,U,Vt)};function tt(V,et,_t){_t===null?V.matrix.copy(et.matrixWorld):(V.matrix.copy(_t.matrixWorld),V.matrix.invert(),V.matrix.multiply(et.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(et.projectionMatrix),V.projectionMatrixInverse.copy(et.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=$s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(V){l=V,d!==null&&(d.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(V){return m[V]};let vt=null;function Pt(V,et){if(h=et.getViewerPose(c||a),p=et,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Vt=!1;_t.length!==U.cameras.length&&(U.cameras.length=0,Vt=!0);for(let Xt=0;Xt<_t.length;Xt++){let te=_t[Xt],oe=null;if(f!==null)oe=f.getViewport(te);else{let xt=u.getViewSubImage(d,te);oe=xt.viewport,Xt===0&&(t.setRenderTargetTextures(v,xt.colorTexture,xt.depthStencilTexture),t.setRenderTarget(v))}let lt=O[Xt];lt===void 0&&(lt=new Qe,lt.layers.enable(Xt),lt.viewport=new Me,O[Xt]=lt),lt.matrix.fromArray(te.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(te.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(oe.x,oe.y,oe.width,oe.height),Xt===0&&(U.matrix.copy(lt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Vt===!0&&U.cameras.push(lt)}let dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Xt=u.getDepthInformation(_t[0]);Xt&&Xt.isValid&&Xt.texture&&g.init(Xt,s.renderState)}if(dt&&dt.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let Xt=0;Xt<_t.length;Xt++){let te=_t[Xt].camera;if(te){let oe=m[te];oe||(oe=new ca,m[te]=oe);let lt=u.getCameraImage(te);oe.sourceTexture=lt}}}}for(let _t=0;_t<R.length;_t++){let Vt=S[_t],dt=R[_t];Vt!==null&&dt!==void 0&&dt.update(Vt,et,c||a)}vt&&vt(V,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),p=null}let ut=new Nf;ut.setAnimationLoop(Pt),this.setAnimationLoop=function(V){vt=V},this.dispose=function(){}}},rx=new be,qf=new de;qf.set(-1,0,0,0,1,0,0,0,1);lx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_i=null;vc=class{constructor(t={}){let{canvas:e=nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Rn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=f,g=new Set([Ol,Bl,Fl]),m=new Set([Rn,si,xr,Cs,Dl,Ul]),x=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,S=null,A=[],b=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,D=!1,O=null,U=null,G=null,H=null;this._outputColorSpace=nn;let Q=0,X=0,rt=null,K=-1,tt=null,vt=new Me,Pt=new Me,ut=null,V=new $t(0),et=0,_t=e.width,Vt=e.height,dt=1,mt=null,pe=null,Xt=new Me(0,0,_t,Vt),te=new Me(0,0,_t,Vt),oe=!1,lt=new qi,xt=new ll,yt=!1,zt=!1,St=new be,re=new I,Gt=new Me,ee={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nt=!1;function Tt(){return rt===null?dt:1}let P=n;function Et(M,B){return e.getContext(M,B)}let Mt,ne,at,It,Ht,Wt,C,y,q,ft,ht,wt,Dt,ot,it,Ct,jt,L,st,At,bt,Ut,Nt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",fe,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",kt,!1),P===null){let B="webgl2";if(P=Et(B,M),P===null)throw Et(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(M){throw e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),le("WebGLRenderer: "+M.message),M}function ie(){Mt=new v1(P),Mt.init(),bt=new nx(P,Mt),ne=new c1(P,Mt,t,bt),at=new tx(P,Mt),ne.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),U=P.createFramebuffer(),G=P.createFramebuffer(),H=P.createFramebuffer(),It=new S1(P),Ht=new z_,Wt=new ex(P,Mt,at,Ht,ne,bt,It),C=new x1(w),y=new b0(P),Ut=new o1(P,y),q=new y1(P,y,It,Ut),ft=new E1(P,q,y,Ut,It),L=new M1(P,ne,Wt),it=new h1(Ht),ht=new k_(w,C,Mt,ne,Ut,it),wt=new ax(w,Ht),Dt=new H_,ot=new J_(Mt),jt=new a1(w,C,at,ft,p,l),Ct=new $_(w,ft,ne),Nt=new ox(P,It,ne,at),st=new l1(P,Mt,It),At=new b1(P,Mt,It),It.programs=ht.programs,w.capabilities=ne,w.extensions=Mt,w.properties=Ht,w.renderLists=Dt,w.shadowMap=Ct,w.state=at,w.info=It}_!==Rn&&(N=new T1(_,e.width,e.height,o,s,r));let gt=new uu(w,P);this.xr=gt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let M=Mt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Mt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return dt},this.setPixelRatio=function(M){M===void 0||M===dt||(dt=M,this.setSize(_t,Vt,!1))},this.getSize=function(M){return M.set(_t,Vt)},this.setSize=function(M,B,Z=!0){if(gt.isPresenting){ae("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=M,Vt=B,e.width=Math.floor(M*dt),e.height=Math.floor(B*dt),Z===!0&&(e.style.width=M+"px",e.style.height=B+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,B)},this.getDrawingBufferSize=function(M){return M.set(_t*dt,Vt*dt).floor()},this.setDrawingBufferSize=function(M,B,Z){_t=M,Vt=B,dt=Z,e.width=Math.floor(M*Z),e.height=Math.floor(B*Z),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,M,B)},this.setEffects=function(M){if(_===Rn){le("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let B=0;B<M.length;B++)if(M[B].isOutputPass===!0){ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(vt)},this.getViewport=function(M){return M.copy(Xt)},this.setViewport=function(M,B,Z,J){M.isVector4?Xt.set(M.x,M.y,M.z,M.w):Xt.set(M,B,Z,J),at.viewport(vt.copy(Xt).multiplyScalar(Tt()).round())},this.getScissor=function(M){return M.copy(te)},this.setScissor=function(M,B,Z,J){M.isVector4?te.set(M.x,M.y,M.z,M.w):te.set(M,B,Z,J),at.scissor(Pt.copy(te).multiplyScalar(Tt()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(M){at.setScissorTest(oe=M)},this.setOpaqueSort=function(M){mt=M},this.setTransparentSort=function(M){pe=M},this.getClearColor=function(M){return M.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(M=!0,B=!0,Z=!0){let J=0;if(M){let Y=!1;if(rt!==null){let Ft=rt.texture.format;Y=g.has(Ft)}if(Y){let Ft=rt.texture.type,Jt=m.has(Ft),Bt=jt.getClearColor(),qt=jt.getClearAlpha(),se=Bt.r,he=Bt.g,ye=Bt.b;Jt?(x[0]=se,x[1]=he,x[2]=ye,x[3]=qt,P.clearBufferuiv(P.COLOR,0,x)):(E[0]=se,E[1]=he,E[2]=ye,E[3]=qt,P.clearBufferiv(P.COLOR,0,E))}else J|=P.COLOR_BUFFER_BIT}B&&(J|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(J|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&P.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),O=M},this.dispose=function(){e.removeEventListener("webglcontextlost",fe,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",kt,!1),N!==null&&N.dispose(),jt.dispose(),Dt.dispose(),ot.dispose(),Wt.dispose(),Ht.dispose(),C.dispose(),ft.dispose(),q.dispose(),Ut.dispose(),Nt.dispose(),ht.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",F),gt.removeEventListener("sessionend",W),j.stop()};function fe(M){M.preventDefault(),ta("WebGLRenderer: Context Lost."),D=!0}function Kt(){ta("WebGLRenderer: Context Restored."),D=!1;let M=It.autoReset,B=Ct.enabled,Z=Ct.autoUpdate,J=Ct.needsUpdate,Y=Ct.type;ie(),It.autoReset=M,Ct.enabled=B,Ct.autoUpdate=Z,Ct.needsUpdate=J,Ct.type=Y}function kt(M){le("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function me(M){let B=M.target;B.removeEventListener("dispose",me),Fe(B)}function Fe(M){Ln(M),Ht.remove(M)}function Ln(M){let B=Ht.get(M).programs;B!==void 0&&(B.forEach(function(Z){ht.releaseProgram(Z)}),(M.isShaderMaterial||M.isNodeMaterial)&&ht.releaseShaderCache(M))}this.renderBufferDirect=function(M,B,Z,J,Y,Ft){B===null&&(B=ee);let Jt=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Bt=Gc(M,B,Z,J,Y);at.setMaterial(J,Jt);let qt=Z.index,se=1;if(J.wireframe===!0){if(qt=q.getWireframeAttribute(Z),qt===void 0)return;se=2}let he=Z.drawRange,ye=Z.attributes.position,Qt=he.start*se,xe=(he.start+he.count)*se;Ft!==null&&(Qt=Math.max(Qt,Ft.start*se),xe=Math.min(xe,(Ft.start+Ft.count)*se)),qt!==null?(Qt=Math.max(Qt,0),xe=Math.min(xe,qt.count)):ye!=null&&(Qt=Math.max(Qt,0),xe=Math.min(xe,ye.count));let Ge=xe-Qt;if(Ge<0||Ge===1/0)return;Ut.setup(Y,J,Bt,Z,qt);let Pe,Ie=st;if(qt!==null&&(Pe=y.get(qt),Ie=At,Ie.setIndex(Pe)),Y.isMesh)J.wireframe===!0?(at.setLineWidth(J.wireframeLinewidth*Tt()),Ie.setMode(P.LINES)):Ie.setMode(P.TRIANGLES);else if(Y.isLine){let un=J.linewidth;un===void 0&&(un=1),at.setLineWidth(un*Tt()),Y.isLineSegments?Ie.setMode(P.LINES):Y.isLineLoop?Ie.setMode(P.LINE_LOOP):Ie.setMode(P.LINE_STRIP)}else Y.isPoints?Ie.setMode(P.POINTS):Y.isSprite&&Ie.setMode(P.TRIANGLES);if(Y.isBatchedMesh)if(Mt.get("WEBGL_multi_draw"))Ie.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let un=Y._multiDrawStarts,Yt=Y._multiDrawCounts,_n=Y._multiDrawCount,we=qt?y.get(qt).bytesPerElement:1,hs=Ht.get(J).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)hs.setValue(P,"_gl_DrawID",dn),Ie.render(un[dn]/we,Yt[dn])}else if(Y.isInstancedMesh)Ie.renderInstances(Qt,Ge,Y.count);else if(Z.isInstancedBufferGeometry){let un=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Yt=Math.min(Z.instanceCount,un);Ie.renderInstances(Qt,Ge,Yt)}else Ie.render(Qt,Ge)};function T(M,B,Z,J){O!==null&&M.isNodeMaterial&&O.setObject(J,M),yt===!0&&it.setState(M,Z,!1),M.transparent===!0&&M.side===Mn&&M.forceSinglePass===!1?(M.side=qe,M.needsUpdate=!0,Ye(M,B,J),M.side=ns,M.needsUpdate=!0,Ye(M,B,J),M.side=Mn):Ye(M,B,J)}this.compile=function(M,B,Z=null){Z===null&&(Z=M),O!==null&&O.renderStart(M,B,Z),S=ot.get(Z),S.init(B),b.push(S),Z.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),M!==Z&&M.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),zt=this.localClippingEnabled,yt=it.init(this.clippingPlanes,zt),yt===!0&&it.setGlobalState(this.clippingPlanes,B),O!==null&&Ct.render(S.state.shadowsArray,Z,B);let J=new Set;return M.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ft=Y.material;if(Ft)if(Array.isArray(Ft))for(let Jt=0;Jt<Ft.length;Jt++){let Bt=Ft[Jt];T(Bt,Z,B,Y),J.add(Bt)}else T(Ft,Z,B,Y),J.add(Ft)}),S=b.pop(),O!==null&&O.renderEnd(),J},this.compileAsync=function(M,B,Z=null){let J=this.compile(M,B,Z);return new Promise(Y=>{function Ft(){if(J.forEach(function(Jt){let qt=Ht.get(Jt).currentProgram;(qt===void 0||qt.isReady())&&J.delete(Jt)}),J.size===0){Y(M);return}setTimeout(Ft,10)}Mt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let k=null;function z(M){k&&k(M)}function F(){j.stop()}function W(){j.start()}let j=new Nf;j.setAnimationLoop(z),typeof self<"u"&&j.setContext(self),this.setAnimationLoop=function(M){k=M,gt.setAnimationLoop(M),M===null?j.stop():j.start()},gt.addEventListener("sessionstart",F),gt.addEventListener("sessionend",W),this.render=function(M,B){if(B!==void 0&&B.isCamera!==!0){le("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(M,B);let Z=gt.enabled===!0&&gt.isPresenting===!0,J=N!==null&&(rt===null||Z)&&N.begin(w,rt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(B),B=gt.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,B,rt),S=ot.get(M,b.length),S.init(B),S.state.textureUnits=Wt.getTextureUnits(),b.push(S),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?xt.setFromArrayCamera(B):lt.setFromProjectionMatrix(St,qn,B.reversedDepth),zt=this.localClippingEnabled,yt=it.init(this.clippingPlanes,zt),R=Dt.get(M,A.length),R.init(),A.push(R),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Jt=w.xr.getDepthSensingMesh();Jt!==null&&$(Jt,B,-1/0,w.sortObjects)}$(M,B,0,w.sortObjects),R.finish(),O!==null&&O.updateLights(S.state.lightsArray),w.sortObjects===!0&&R.sort(mt,pe),nt=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,nt&&jt.addToRenderList(R,M),this.info.autoReset===!0&&this.info.reset(),yt===!0&&it.beginShadows();let Y=S.state.shadowsArray;if(Ct.render(Y,M,B),yt===!0&&it.endShadows(),(J&&N.hasRenderPass())===!1){let Jt=R.opaque,Bt=R.transmissive;if(S.setupLights(),B.isArrayCamera){let qt=B.cameras;if(Bt.length>0)for(let se=0,he=qt.length;se<he;se++){let ye=qt[se];Lt(Jt,Bt,M,ye)}nt&&jt.render(M);for(let se=0,he=qt.length;se<he;se++){let ye=qt[se];pt(R,M,ye,ye.viewport)}}else Bt.length>0&&Lt(Jt,Bt,M,B),nt&&jt.render(M),pt(R,M,B)}rt!==null&&X===0&&(Wt.updateMultisampleRenderTarget(rt),Wt.updateRenderTargetMipmap(rt)),J&&N.end(w),M.isScene===!0&&M.onAfterRender(w,M,B),Ut.resetDefaultState(),K=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],Wt.setTextureUnits(S.state.textureUnits),yt===!0&&it.setGlobalState(w.clippingPlanes,S.state.camera)):S=null,A.pop(),A.length>0?R=A[A.length-1]:R=null,O!==null&&O.renderEnd()};function $(M,B,Z,J){if(M.visible===!1)return;if(M.layers.test(B.layers)){if(M.isGroup)Z=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(B);else if(M.isLight)S.pushLight(M),M.castShadow&&S.pushShadow(M);else if(M.isSprite){let Jt=B.isArrayCamera?xt:lt;if(!M.frustumCulled||M.intersectsFrustum(Jt)){J&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(St);let Bt=ft.update(M),qt=M.material;qt.visible&&R.push(M,Bt,qt,Z,Gt.z,null,B)}}else if(M.isMesh||M.isLine||M.isPoints){let Jt=B.isArrayCamera?xt:lt;if(!M.frustumCulled||M.intersectsFrustum(Jt)){let Bt=ft.update(M),qt=M.material;if(J&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(Bt.boundingSphere===null&&Bt.computeBoundingSphere(),Gt.copy(Bt.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(St)),Array.isArray(qt)){let se=Bt.groups;for(let he=0,ye=se.length;he<ye;he++){let Qt=se[he],xe=qt[Qt.materialIndex];xe&&xe.visible&&R.push(M,Bt,xe,Z,Gt.z,Qt,B)}}else qt.visible&&R.push(M,Bt,qt,Z,Gt.z,null,B)}}}let Ft=M.children;for(let Jt=0,Bt=Ft.length;Jt<Bt;Jt++)$(Ft[Jt],B,Z,J)}function pt(M,B,Z,J){let{opaque:Y,transmissive:Ft,transparent:Jt}=M;S.setupLightsView(Z),yt===!0&&it.setGlobalState(w.clippingPlanes,Z),J&&at.viewport(vt.copy(J)),Y.length>0&&Rt(Y,B,Z),Ft.length>0&&Rt(Ft,B,Z),Jt.length>0&&Rt(Jt,B,Z),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Lt(M,B,Z,J){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[J.id]===void 0){let Qt=Mt.has("EXT_color_buffer_half_float")||Mt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[J.id]=new We(1,1,{generateMipmaps:!0,type:Qt?an:Rn,minFilter:Ts,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let Ft=S.state.transmissionRenderTarget[J.id],Jt=J.viewport||vt;Ft.setSize(Jt.z*w.transmissionResolutionScale,Jt.w*w.transmissionResolutionScale);let Bt=w.getRenderTarget(),qt=w.getActiveCubeFace(),se=w.getActiveMipmapLevel();w.setRenderTarget(Ft),w.getClearColor(V),et=w.getClearAlpha(),et<1&&w.setClearColor(16777215,.5),w.clear(),nt&&jt.render(Z);let he=w.toneMapping;w.toneMapping=gi;let ye=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),S.setupLightsView(J),yt===!0&&it.setGlobalState(w.clippingPlanes,J),Rt(M,Z,J),Wt.updateMultisampleRenderTarget(Ft),Wt.updateRenderTargetMipmap(Ft),Mt.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let xe=0,Ge=B.length;xe<Ge;xe++){let Pe=B[xe],{object:Ie,geometry:un,material:Yt,group:_n}=Pe;if(Yt.side===Mn&&Ie.layers.test(J.layers)){let we=Yt.side;Yt.side=qe,Yt.needsUpdate=!0,_e(Ie,Z,J,un,Yt,_n),Yt.side=we,Yt.needsUpdate=!0,Qt=!0}}Qt===!0&&(Wt.updateMultisampleRenderTarget(Ft),Wt.updateRenderTargetMipmap(Ft))}w.setRenderTarget(Bt,qt,se),w.setClearColor(V,et),ye!==void 0&&(J.viewport=ye),w.toneMapping=he}function Rt(M,B,Z){let J=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Ft=M.length;Y<Ft;Y++){let Jt=M[Y],{object:Bt,geometry:qt,group:se}=Jt,he=Jt.material;he.allowOverride===!0&&J!==null&&(he=J),Bt.layers.test(Z.layers)&&_e(Bt,B,Z,qt,he,se)}}function _e(M,B,Z,J,Y,Ft){O!==null&&Y.isNodeMaterial&&O.setObject(M,Y),M.onBeforeRender(w,B,Z,J,Y,Ft),M.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Y.onBeforeRender(w,B,Z,J,M,Ft),Y.transparent===!0&&Y.side===Mn&&Y.forceSinglePass===!1?(Y.side=qe,Y.needsUpdate=!0,w.renderBufferDirect(Z,B,J,Y,M,Ft),Y.side=ns,Y.needsUpdate=!0,w.renderBufferDirect(Z,B,J,Y,M,Ft),Y.side=Mn):w.renderBufferDirect(Z,B,J,Y,M,Ft),M.onAfterRender(w,B,Z,J,Y,Ft)}function ge(M){let B=0;for(let Z of M)Z.texture!==null&&B++;return B}function Ye(M,B,Z){B.isScene!==!0&&(B=ee);let J=Ht.get(M),Y=S.state.lights,Ft=S.state.shadowsArray,Jt=Y.state.version,Bt=ht.getParameters(M,Y.state,Ft,B,Z,S.state.lightProbeGridArray),qt=ht.getProgramCacheKey(Bt),se=J.programs;J.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?B.environment:null,J.fog=B.fog;let he=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;J.envMap=C.get(M.envMap||J.environment,he),J.envMapRotation=J.environment!==null&&M.envMap===null?B.environmentRotation:M.envMapRotation,se===void 0&&(M.addEventListener("dispose",me),se=new Map,J.programs=se,J.programVariants=new Map);let ye=se.get(qt);if(ye!==void 0){if(J.currentProgram===ye&&J.lightsStateVersion===Jt)return Ls(M,Bt),ye}else Bt.uniforms=ht.getUniforms(M),O!==null&&M.isNodeMaterial&&O.build(M,Z,Bt),M.onBeforeCompile(Bt,w),ye=ht.acquireProgram(Bt,qt),se.set(qt,ye),J.uniforms=Bt.uniforms;let Qt=J.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Qt.clippingPlanes=it.uniform),Ls(M,Bt),J.needsLights=fo(M),J.lightsStateVersion=Jt,J.needsLights&&(Qt.ambientLightColor.value=Y.state.ambient,Qt.sunLights.value=Y.state.sun,Qt.sunLightShadows.value=Y.state.sunShadow,Qt.directionalLights.value=Y.state.directional,Qt.directionalLightShadows.value=Y.state.directionalShadow,Qt.spotLights.value=Y.state.spot,Qt.spotLightShadows.value=Y.state.spotShadow,Qt.rectAreaLights.value=Y.state.rectArea,Qt.ltc_1.value=Y.state.rectAreaLTC1,Qt.ltc_2.value=Y.state.rectAreaLTC2,Qt.pointLights.value=Y.state.point,Qt.pointLightShadows.value=Y.state.pointShadow,Qt.hemisphereLights.value=Y.state.hemi,Qt.sunShadowMatrix.value=Y.state.sunShadowMatrix,Qt.sunShadowCascade.value=Y.state.sunShadowCascade,Qt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Qt.spotLightMatrix.value=Y.state.spotLightMatrix,Qt.spotLightMap.value=Y.state.spotLightMap,Qt.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.numLightProbeGrids=ge(S.state.lightProbeGridArray),J.currentProgram=ye,J.uniformsList=null,ye}function Vn(M,B,Z,J,Y){let Ft=Ht.get(M),Jt=Ft.currentProgram.id+","+J+","+Y,Bt=Ft.programVariants.get(Jt);return Bt===void 0?(Bt=Ye(M,B,Z),Ft.programVariants.set(Jt,Bt)):(Ft.currentProgram=Bt,Ft.uniformsList=null,Ft.outputColorSpace=J,Ft.toneMapping=Y),Bt}function li(M){if(M.uniformsList===null){let B=M.currentProgram.getUniforms();M.uniformsList=vr.seqWithValue(B.seq,M.uniforms)}return M.uniformsList}function Ls(M,B){let Z=Ht.get(M);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function Gc(M,B,Z,J,Y){B.isScene!==!0&&(B=ee),Wt.resetTextureUnits();let Ft=B.fog,Jt=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?B.environment:null,Bt=rt===null?w.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ve.workingColorSpace,qt=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,se=C.get(J.envMap||Jt,qt),he=J.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ye=!!Z.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Qt=!!Z.morphAttributes.position,xe=!!Z.morphAttributes.normal,Ge=!!Z.morphAttributes.color,Pe=gi;J.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Pe=w.toneMapping);let Ie=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,un=Ie!==void 0?Ie.length:0,Yt=Ht.get(J),_n=S.state.lights;if(yt===!0&&(zt===!0||M!==tt)){let De=M===tt&&J.id===K;it.setState(J,M,De)}let we=!1,hs=!1;J.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==_n.state.version||Y.isBatchedMesh&&Yt.batching===!1||!Y.isBatchedMesh&&Yt.batching===!0||Y.isBatchedMesh&&Yt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Yt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Yt.instancing===!1||!Y.isInstancedMesh&&Yt.instancing===!0||Y.isSkinnedMesh&&Yt.skinning===!1||!Y.isSkinnedMesh&&Yt.skinning===!0||Y.isInstancedMesh&&Yt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Yt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Yt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Yt.instancingMorph===!1&&Y.morphTexture!==null||Yt.envMap!==se||J.fog===!0&&Yt.fog!==Ft||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==it.numPlanes||Yt.numIntersection!==it.numIntersection)||Yt.vertexAlphas!==he||Yt.vertexTangents!==ye||Yt.morphTargets!==Qt||Yt.morphNormals!==xe||Yt.morphColors!==Ge||Yt.morphTargetsCount!==un||Yt.numLightProbeGrids!==ge(S.state.lightProbeGridArray)?we=!0:(Yt.outputColorSpace!==Bt||Yt.toneMapping!==Pe)&&(hs=!0):(we=!0,Yt.__version=J.version);let dn=Yt.currentProgram;(we===!0||hs===!0)&&(dn=hs===!0?Vn(J,B,Y,Bt,Pe):Ye(J,B,Y),O&&J.isNodeMaterial&&O.onUpdateProgram(J,dn,Yt));let po=!1,zi=!1,us=!1,Se=dn.getUniforms(),Ke=Yt.uniforms;if(at.useProgram(dn.program)&&(po=!0,zi=!0,us=!0),J.id!==K&&(K=J.id,zi=!0),po||tt!==M){at.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),Se.setValue(P,"projectionMatrix",M.projectionMatrix),Se.setValue(P,"viewMatrix",M.matrixWorldInverse);let Ve=Se.map.cameraPosition;Ve!==void 0&&Ve.setValue(P,re.setFromMatrixPosition(M.matrixWorld)),ne.logarithmicDepthBuffer&&Se.setValue(P,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(P,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,zi=!0,us=!0)}if(Yt.needsLights&&(_n.state.sunShadowMap.length>0&&Se.setValue(P,"sunShadowMap",_n.state.sunShadowMap,Wt),_n.state.directionalShadowMap.length>0&&Se.setValue(P,"directionalShadowMap",_n.state.directionalShadowMap,Wt),_n.state.spotShadowMap.length>0&&Se.setValue(P,"spotShadowMap",_n.state.spotShadowMap,Wt),_n.state.pointShadowMap.length>0&&Se.setValue(P,"pointShadowMap",_n.state.pointShadowMap,Wt)),Y.isSkinnedMesh){Se.setOptional(P,Y,"bindMatrix"),Se.setOptional(P,Y,"bindMatrixInverse");let De=Y.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),Se.setValue(P,"boneTexture",De.boneTexture,Wt))}Y.isBatchedMesh&&(Se.setOptional(P,Y,"batchingTexture"),Se.setValue(P,"batchingTexture",Y._matricesTexture,Wt),Se.setOptional(P,Y,"batchingIdTexture"),Se.setValue(P,"batchingIdTexture",Y._indirectTexture,Wt),Se.setOptional(P,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Se.setValue(P,"batchingColorTexture",Y._colorsTexture,Wt));let Qn=Z.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&L.update(Y,Z,dn),(zi||Yt.receiveShadow!==Y.receiveShadow)&&(Yt.receiveShadow=Y.receiveShadow,Se.setValue(P,"receiveShadow",Y.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&B.environment!==null&&(Ke.envMapIntensity.value=B.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=cx()),zi){if(Se.setValue(P,"toneMappingExposure",w.toneMappingExposure),Yt.needsLights&&uo(Ke,us),Ft&&J.fog===!0&&wt.refreshFogUniforms(Ke,Ft),wt.refreshMaterialUniforms(Ke,J,dt,Vt,S.state.transmissionRenderTarget[M.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){let De=v,Ve=0;for(let ci of S.state.lightProbeGridArray)ci.texture!==null&&(De.textures[Ve]=ci.texture,De.min[Ve]=ci.boundingBox.min,De.max[Ve]=ci.boundingBox.max,De.resolution[Ve]=ci.resolution,De.intensity[Ve]=ci.intensity,Ve++);for(let ci in De)De[ci].length=Ve;Ke.probesSH.value=De.textures,Ke.probesMin.value=De.min,Ke.probesMax.value=De.max,Ke.probesResolution.value=De.resolution,Ke.probesIntensity.value=De.intensity}vr.upload(P,li(Yt),Ke,Wt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(vr.upload(P,li(Yt),Ke,Wt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(P,"center",Y.center),Se.setValue(P,"modelViewMatrix",Y.modelViewMatrix),Se.setValue(P,"normalMatrix",Y.normalMatrix),Se.setValue(P,"modelMatrix",Y.matrixWorld),J.uniformsGroups!==void 0){let De=J.uniformsGroups;for(let Ve=0,ci=De.length;Ve<ci;Ve++){let Pu=De[Ve];Nt.update(Pu,dn),Nt.bind(Pu,dn)}}return dn}function uo(M,B){M.ambientLightColor.needsUpdate=B,M.sunLights.needsUpdate=B,M.sunLightShadows.needsUpdate=B,M.directionalLights.needsUpdate=B,M.directionalLightShadows.needsUpdate=B,M.pointLights.needsUpdate=B,M.pointLightShadows.needsUpdate=B,M.spotLights.needsUpdate=B,M.spotLightShadows.needsUpdate=B,M.rectAreaLights.needsUpdate=B,M.hemisphereLights.needsUpdate=B}function fo(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(M,B,Z){let J=Ht.get(M);J.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),Ht.get(M.texture).__webglTexture=B,Ht.get(M.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:Z,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,B){let Z=Ht.get(M);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(M,B=0,Z=0){rt=M,Q=B,X=Z;let J=null,Y=!1,Ft=!1;if(M){let Bt=Ht.get(M);if(Bt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,Bt.__webglFramebuffer),vt.copy(M.viewport),Pt.copy(M.scissor),ut=M.scissorTest,at.viewport(vt),at.scissor(Pt),at.setScissorTest(ut),K=-1;return}else if(Bt.__webglFramebuffer===void 0)Wt.setupRenderTarget(M);else if(Bt.__hasExternalTextures)Wt.rebindTextures(M,Ht.get(M.texture).__webglTexture,Ht.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let he=M.depthTexture;if(Bt.__boundDepthTexture!==he){if(he!==null&&Ht.has(he)&&(M.width!==he.image.width||M.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(M)}}let qt=M.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ft=!0);let se=Ht.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(se[B])?J=se[B][Z]:J=se[B],Y=!0):M.samples>0&&Wt.useMultisampledRTT(M)===!1?J=Ht.get(M).__webglMultisampledFramebuffer:Array.isArray(se)?J=se[Z]:J=se,vt.copy(M.viewport),Pt.copy(M.scissor),ut=M.scissorTest}else vt.copy(Xt).multiplyScalar(dt).round(),Pt.copy(te).multiplyScalar(dt).round(),ut=oe;if(Z!==0&&(J=U),at.bindFramebuffer(P.FRAMEBUFFER,J)&&at.drawBuffers(M,J),at.viewport(vt),at.scissor(Pt),at.setScissorTest(ut),Y){let Bt=Ht.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Bt.__webglTexture,Z)}else if(Ft){let Bt=B;for(let qt=0;qt<M.textures.length;qt++){let se=Ht.get(M.textures[qt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+qt,se.__webglTexture,Z,Bt)}}else if(M!==null&&Z!==0){let Bt=Ht.get(M.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Bt.__webglTexture,Z)}K=-1};function Br(M){let B=Ht.get(M);return(B.__readFormat!==M.format||B.__readType!==M.type)&&(B.__readFormat=M.format,B.__readType=M.type,B.__formatReadable=ne.textureFormatReadable(M.format),B.__typeReadable=ne.textureTypeReadable(M.type)),B}this.readRenderTargetPixels=function(M,B,Z,J,Y,Ft,Jt,Bt=0){if(!(M&&M.isWebGLRenderTarget)){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Jt!==void 0&&(qt=qt[Jt]),Array.isArray(qt)&&(qt=qt[0]),qt){let se=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,qt);try{let he=M.textures[Bt],ye=he.format,Qt=he.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Bt);let xe=Br(he);if(xe.__formatReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){le("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=M.width-J&&Z>=0&&Z<=M.height-Y&&P.readPixels(B,Z,J,Y,bt.convert(ye),bt.convert(Qt),Ft)}finally{at.bindFramebuffer(P.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(M,B,Z,J,Y,Ft,Jt,Bt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=Ht.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Jt!==void 0&&(qt=qt[Jt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(B>=0&&B<=M.width-J&&Z>=0&&Z<=M.height-Y){let se=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,qt);let he=M.textures[Bt],ye=he.format,Qt=he.type;M.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Bt);let xe=Br(he);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.bufferData(P.PIXEL_PACK_BUFFER,Ft.byteLength,P.STREAM_READ),P.readPixels(B,Z,J,Y,bt.convert(ye),bt.convert(Qt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(P.READ_FRAMEBUFFER,se);let Pe=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rf(P,Pe,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ge),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ft),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Ge),P.deleteSync(Pe),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,B=null,Z=0){let J=Math.pow(2,-Z),Y=Math.floor(M.image.width*J),Ft=Math.floor(M.image.height*J),Jt=B!==null?B.x:0,Bt=B!==null?B.y:0;Wt.setTexture2D(M,0),at.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Z,0,0,Jt,Bt,Y,Ft),at.unbindTexture()},this.copyTextureToTexture=function(M,B,Z=null,J=null,Y=0,Ft=0){let Jt,Bt,qt,se,he,ye,Qt,xe,Ge,Pe=M.isCompressedTexture?M.mipmaps[Ft]:M.image;if(Z!==null)Jt=Z.max.x-Z.min.x,Bt=Z.max.y-Z.min.y,qt=Z.isBox3?Z.max.z-Z.min.z:1,se=Z.min.x,he=Z.min.y,ye=Z.isBox3?Z.min.z:0;else{let Se=Math.pow(2,-Y);Jt=Math.floor(M.width*Se),Bt=Math.floor(M.height*Se),M.isDataArrayTexture?qt=Pe.depth:M.isData3DTexture?qt=Math.floor(Pe.depth*Se):qt=1,se=0,he=0,ye=0}J!==null?(Qt=J.x,xe=J.y,Ge=J.z):(Qt=0,xe=0,Ge=0);let Ie=bt.convert(B.format),un=bt.convert(B.type),Yt;B.isData3DTexture?(Wt.setTexture3D(B,0),Yt=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Wt.setTexture2DArray(B,0),Yt=P.TEXTURE_2D_ARRAY):(Wt.setTexture2D(B,0),Yt=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let _n=at.getParameter(P.UNPACK_ROW_LENGTH),we=at.getParameter(P.UNPACK_IMAGE_HEIGHT),hs=at.getParameter(P.UNPACK_SKIP_PIXELS),dn=at.getParameter(P.UNPACK_SKIP_ROWS),po=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,Pe.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Pe.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,se),at.pixelStorei(P.UNPACK_SKIP_ROWS,he),at.pixelStorei(P.UNPACK_SKIP_IMAGES,ye);let zi=M.isDataArrayTexture||M.isData3DTexture,us=B.isDataArrayTexture||B.isData3DTexture;if(M.isDepthTexture){let Se=Ht.get(M),Ke=Ht.get(B),Qn=Ht.get(Se.__renderTarget),De=Ht.get(Ke.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,Qn.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,De.__webglFramebuffer);for(let Ve=0;Ve<qt;Ve++)zi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.get(M).__webglTexture,Y,ye+Ve),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ht.get(B).__webglTexture,Ft,Ge+Ve)),P.blitFramebuffer(se,he,se+Jt,he+Bt,Qt,xe,Qt+Jt,xe+Bt,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(Y!==0||M.isRenderTargetTexture||Ht.has(M)){let Se=Ht.get(M),Ke=Ht.get(B);at.bindFramebuffer(P.READ_FRAMEBUFFER,G),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,H);for(let Qn=0;Qn<qt;Qn++)zi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Se.__webglTexture,Y,ye+Qn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Se.__webglTexture,Y),us?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ke.__webglTexture,Ft,Ge+Qn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ke.__webglTexture,Ft),Y!==0?P.blitFramebuffer(se,he,se+Jt,he+Bt,Qt,xe,Qt+Jt,xe+Bt,P.COLOR_BUFFER_BIT,P.NEAREST):us?P.copyTexSubImage3D(Yt,Ft,Qt,xe,Ge+Qn,se,he,Jt,Bt):P.copyTexSubImage2D(Yt,Ft,Qt,xe,se,he,Jt,Bt);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else us?M.isDataTexture||M.isData3DTexture?P.texSubImage3D(Yt,Ft,Qt,xe,Ge,Jt,Bt,qt,Ie,un,Pe.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(Yt,Ft,Qt,xe,Ge,Pe.width,Pe.height,qt,Ie,Pe.data):P.texSubImage3D(Yt,Ft,Qt,xe,Ge,Jt,Bt,qt,Ie,un,Pe):M.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ft,Qt,xe,Jt,Bt,Ie,un,Pe.data):M.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ft,Qt,xe,Pe.width,Pe.height,Ie,Pe.data):P.texSubImage2D(P.TEXTURE_2D,Ft,Qt,xe,Jt,Bt,Ie,un,Pe);at.pixelStorei(P.UNPACK_ROW_LENGTH,_n),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,we),at.pixelStorei(P.UNPACK_SKIP_PIXELS,hs),at.pixelStorei(P.UNPACK_SKIP_ROWS,dn),at.pixelStorei(P.UNPACK_SKIP_IMAGES,po),Ft===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&P.generateMipmap(Yt),at.unbindTexture()},this.initRenderTarget=function(M){Ht.get(M).__webglFramebuffer===void 0&&Wt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Wt.setTextureCube(M,0):M.isData3DTexture?Wt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Wt.setTexture2DArray(M,0):Wt.setTexture2D(M,0),at.unbindTexture()},this.resetState=function(){Q=0,X=0,rt=null,at.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}});function ux(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function dx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function fx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Jf),this.state=Re.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function px(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ts.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Re.DOLLY;break;case ts.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}break;case ts.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Re.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Re.PAN}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(pu)}function mx(i){switch(this.state){case Re.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Re.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Re.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function gx(i){this.enabled===!1||this.enableZoom===!1||this.state!==Re.NONE||(i.preventDefault(),this.dispatchEvent(pu),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Jf))}function Ax(i){this.enabled!==!1&&this._handleKeyDown(i)}function _x(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case es.ROTATE:if(this.enableRotate===!1){this.state=Re.NONE;break}this._handleTouchStartRotate(i),this.state=Re.TOUCH_ROTATE;break;case es.PAN:if(this.enablePan===!1){this.state=Re.NONE;break}this._handleTouchStartPan(i),this.state=Re.TOUCH_PAN;break;default:this.state=Re.NONE}break;case 2:switch(this.touches.TWO){case es.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Re.TOUCH_DOLLY_PAN;break;case es.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Re.TOUCH_DOLLY_ROTATE;break;default:this.state=Re.NONE}break;default:this.state=Re.NONE}this.state!==Re.NONE&&this.dispatchEvent(pu)}function xx(i){switch(this._trackPointer(i),this.state){case Re.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Re.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Re.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Re.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Re.NONE}}function vx(i){this.enabled!==!1&&i.preventDefault()}function yx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function bx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Xf,pu,Jf,Sc,jf,hx,Je,In,Re,fu,Mc,Yf=Ne(()=>{en();Xf={type:"change"},pu={type:"start"},Jf={type:"end"},Sc=new Pi,jf=new mn,hx=Math.cos(70*tn.DEG2RAD),Je=new I,In=2*Math.PI,Re={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},fu=1e-6,Mc=class extends Ua{constructor(t,e=null){super(t,e),this.state=Re.NONE,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ts.ROTATE,MIDDLE:ts.DOLLY,RIGHT:ts.PAN},this.touches={ONE:es.ROTATE,TWO:es.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new vn,this._lastTargetPosition=new I,this._quat=new vn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new gr,this._sphericalDelta=new gr,this._scale=1,this._panOffset=new I,this._rotateStart=new ct,this._rotateEnd=new ct,this._rotateDelta=new ct,this._panStart=new ct,this._panEnd=new ct,this._panDelta=new ct,this._dollyStart=new ct,this._dollyEnd=new ct,this._dollyDelta=new ct,this._dollyDirection=new I,this._mouse=new ct,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=dx.bind(this),this._onPointerDown=ux.bind(this),this._onPointerUp=fx.bind(this),this._onContextMenu=vx.bind(this),this._onMouseWheel=gx.bind(this),this._onKeyDown=Ax.bind(this),this._onTouchStart=_x.bind(this),this._onTouchMove=xx.bind(this),this._onMouseDown=px.bind(this),this._onMouseMove=mx.bind(this),this._interceptControlDown=yx.bind(this),this._interceptControlUp=bx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Re.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Xf),this.update(),this.state=Re.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Je.copy(e).sub(this.target),Je.applyQuaternion(this._quat),this._spherical.setFromVector3(Je),this.autoRotate&&this.state===Re.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=In:n>Math.PI&&(n-=In),s<-Math.PI?s+=In:s>Math.PI&&(s-=In),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Je.setFromSpherical(this._spherical),Je.applyQuaternion(this._quatInverse),e.copy(this.target).add(Je),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=Je.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new I(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new I(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Je.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Sc.origin.copy(this.object.position),Sc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Sc.direction))<hx?this.object.lookAt(this.target):(jf.setFromNormalAndCoplanarPoint(this.object.up,this.target),Sc.intersectPlane(jf,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>fu||8*(1-this._lastQuaternion.dot(this.object.quaternion))>fu||this._lastTargetPosition.distanceToSquared(this.target)>fu?(this.dispatchEvent(Xf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?In/60*this.autoRotateSpeed*t:In/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Je.setFromMatrixColumn(e,0),Je.multiplyScalar(-t),this._panOffset.add(Je)}_panUp(t,e){this.screenSpacePanning===!0?Je.setFromMatrixColumn(e,1):(Je.setFromMatrixColumn(e,0),Je.crossVectors(this.object.up,Je)),Je.multiplyScalar(t),this._panOffset.add(Je)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Je.copy(s).sub(this.target);let r=Je.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-In*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(In*this._rotateDelta.x/e.clientHeight),this._rotateUp(In*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ct,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}});var Mr,mu=Ne(()=>{Mr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var On,Sx,gu,Mx,rs,Er=Ne(()=>{en();On=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Sx=new bs(-1,1,1,-1,0,1),gu=class extends Te{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}},Mx=new gu,rs=class{constructor(t){this._mesh=new Ce(Mx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Sx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});var Ec,Kf=Ne(()=>{en();Er();Ec=class extends On{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ze?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Jn.clone(t.uniforms),this.material=new ze({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new rs(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var to,wc,Qf=Ne(()=>{Er();to=class extends On{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wc=class extends On{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}});var Tc,Zf=Ne(()=>{en();mu();Kf();Qf();Tc=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new ct);this._width=n.width,this._height=n.height,e=new We(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ec(Mr),this.copyPass.material.blending=Ni,this.timer=new Pa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}to!==void 0&&(a instanceof to?n=!0:a instanceof wc&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ct);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Cc,$f=Ne(()=>{en();Er();Cc=class extends On{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}});var tp,ep=Ne(()=>{en();tp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var wr,np=Ne(()=>{en();Er();mu();ep();wr=class i extends On{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ct(t.x,t.y):new ct(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new We(r,a,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new We(r,a,{type:an,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new We(r,a,{type:an,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),a=Math.round(a/2)}let o=tp;this.highPassUniforms=Jn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ct(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Jn.clone(Mr.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:Mr.vertexShader,fragmentShader:Mr.fragmentShader,premultipliedAlpha:!0,blending:Ms,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new ke,this._fsQuad=new rs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ct(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new ze({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ct(.5,.5)},direction:{value:new ct(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};wr.BlurDirectionX=new ct(1,0);wr.BlurDirectionY=new ct(0,1)});var eo,ip=Ne(()=>{eo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Rc,sp=Ne(()=>{en();Er();ip();Rc=class extends On{constructor(){super(),this.isOutputPass=!0,this.uniforms=Jn.clone(eo.uniforms),this.material=new fr({name:eo.name,uniforms:this.uniforms,vertexShader:eo.vertexShader,fragmentShader:eo.fragmentShader}),this._fsQuad=new rs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ve.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Na?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ws?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ka?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===za?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Oa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var rp,Ic,Tr,Au=Ne(()=>{en();rp=new bn,Ic=new I,Tr=class extends Ia{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let t=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],e=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new ce(t,3)),this.setAttribute("uv",new ce(e,2))}applyMatrix4(t){let e=this.attributes.instanceStart,n=this.attributes.instanceEnd;return e!==void 0&&(e.applyMatrix4(t),n.applyMatrix4(t),e.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new $i(e,6,1);this.setAttribute("instanceStart",new Xn(s,3,0)),this.setAttribute("instanceEnd",new Xn(s,3,3))}return this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(t){let e;t instanceof Float32Array?e=t:Array.isArray(t)&&(e=new Float32Array(t));let n=this.attributes.instanceColorStart;if(n!==void 0&&n.count===e.length/6)n.data.array=e,n.data.needsUpdate=!0;else{let s=new $i(e,6,1);this.setAttribute("instanceColorStart",new Xn(s,3,0)),this.setAttribute("instanceColorEnd",new Xn(s,3,3))}return this}fromWireframeGeometry(t){return this.setPositions(t.attributes.position.array),this}fromEdgesGeometry(t){return this.setPositions(t.attributes.position.array),this}fromMesh(t){return this.fromWireframeGeometry(new Sa(t.geometry)),this}fromLineSegments(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;t!==void 0&&e!==void 0&&(this.boundingBox.setFromBufferAttribute(t),rp.setFromBufferAttribute(e),this.boundingBox.union(rp))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingBox===null&&this.computeBoundingBox();let t=this.attributes.instanceStart,e=this.attributes.instanceEnd;if(t!==void 0&&e!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ic.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ic)),Ic.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ic));this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}});var as,Pc=Ne(()=>{en();Ot.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ct},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};wn.line={uniforms:Jn.merge([Ot.common,Ot.fog,Ot.line]),vertexShader:`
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
		`};as=class extends ze{constructor(t){super({type:"LineMaterial",uniforms:Jn.clone(wn.line.uniforms),vertexShader:wn.line.vertexShader,fragmentShader:wn.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(t)}get color(){return this.uniforms.diffuse.value}set color(t){this.uniforms.diffuse.value=t}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(t){t===!0!==this.worldUnits&&(this.needsUpdate=!0),t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(t){this.uniforms.linewidth&&(this.uniforms.linewidth.value=t)}get dashed(){return"USE_DASH"in this.defines}set dashed(t){t===!0!==this.dashed&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(t){this.uniforms.dashScale.value=t}get dashSize(){return this.uniforms.dashSize.value}set dashSize(t){this.uniforms.dashSize.value=t}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(t){this.uniforms.dashOffset.value=t}get gapSize(){return this.uniforms.gapSize.value}set gapSize(t){this.uniforms.gapSize.value=t}get opacity(){return this.uniforms.opacity.value}set opacity(t){this.uniforms&&(this.uniforms.opacity.value=t)}get resolution(){return this.uniforms.resolution.value}set resolution(t){this.uniforms.resolution.value.copy(t)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(t){this.defines&&(t===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),t===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}});function cp(i,t,e){return vi.set(0,0,-t,1).applyMatrix4(i.projectionMatrix),vi.multiplyScalar(1/vi.w),vi.x=Is/e.width,vi.y=Is/e.height,vi.applyMatrix4(i.projectionMatrixInverse),vi.multiplyScalar(1/vi.w),Math.abs(Math.max(vi.x,vi.y))}function Ex(i,t){let e=i.matrixWorld,n=i.geometry,s=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,s.count);for(let o=0,l=a;o<l;o++){cn.start.fromBufferAttribute(s,o),cn.end.fromBufferAttribute(r,o),cn.applyMatrix4(e);let c=new I,h=new I;yi.distanceSqToSegment(cn.start,cn.end,h,c),h.distanceTo(c)<Is*.5&&t.push({point:h,pointOnLine:c,distance:yi.origin.distanceTo(h),object:i,face:null,faceIndex:o,uv:null,uv1:null})}}function wx(i,t,e){let n=t.projectionMatrix,r=i.material.resolution,a=i.matrixWorld,o=i.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,h=Math.min(o.instanceCount,l.count),u=-t.near;yi.at(1,xi),xi.w=1,xi.applyMatrix4(t.matrixWorldInverse),xi.applyMatrix4(n),xi.multiplyScalar(1/xi.w),xi.x*=r.x/2,xi.y*=r.y/2,xi.z=0,xu.copy(xi),vu.multiplyMatrices(t.matrixWorldInverse,a);for(let d=0,f=h;d<f;d++){if(on.fromBufferAttribute(l,d),ln.fromBufferAttribute(c,d),on.w=1,ln.w=1,on.applyMatrix4(vu),ln.applyMatrix4(vu),on.z>u&&ln.z>u)continue;if(on.z>u){let E=on.z-ln.z,v=(on.z-u)/E;on.lerp(ln,v)}else if(ln.z>u){let E=ln.z-on.z,v=(ln.z-u)/E;ln.lerp(on,v)}on.applyMatrix4(n),ln.applyMatrix4(n),on.multiplyScalar(1/on.w),ln.multiplyScalar(1/ln.w),on.x*=r.x/2,on.y*=r.y/2,ln.x*=r.x/2,ln.y*=r.y/2,cn.start.copy(on),cn.start.z=0,cn.end.copy(ln),cn.end.z=0;let _=cn.closestPointToPointParameter(xu,!0);cn.at(_,lp);let g=tn.lerp(on.z,ln.z,_),m=g>=-1&&g<=1,x=xu.distanceTo(lp)<Is*.5;if(m&&x){cn.start.fromBufferAttribute(l,d),cn.end.fromBufferAttribute(c,d),cn.start.applyMatrix4(a),cn.end.applyMatrix4(a);let E=new I,v=new I;yi.distanceSqToSegment(cn.start,cn.end,v,E),e.push({point:v,pointOnLine:E,distance:yi.origin.distanceTo(v),object:i,face:null,faceIndex:d,uv:null,uv1:null})}}}var _u,ap,op,on,ln,xi,xu,vu,cn,lp,Lc,Dc,vi,yi,Is,Uc,hp=Ne(()=>{en();Au();Pc();_u=new Me,ap=new I,op=new I,on=new Me,ln=new Me,xi=new Me,xu=new I,vu=new be,cn=new Da,lp=new I,Lc=new bn,Dc=new Tn,vi=new Me;Uc=class extends Ce{constructor(t=new Tr,e=new as({color:Math.random()*16777215})){super(t,e),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let t=this.geometry,e=t.attributes.instanceStart,n=t.attributes.instanceEnd,s=new Float32Array(2*e.count);for(let a=0,o=0,l=e.count;a<l;a++,o+=2)ap.fromBufferAttribute(e,a),op.fromBufferAttribute(n,a),s[o]=o===0?0:s[o-1],s[o+1]=s[o]+ap.distanceTo(op);let r=t.attributes.instanceDistanceStart;if(r!==void 0&&r.count===e.count)r.data.array=s,r.data.needsUpdate=!0;else{let a=new $i(s,2,1);t.setAttribute("instanceDistanceStart",new Xn(a,1,0)),t.setAttribute("instanceDistanceEnd",new Xn(a,1,1))}return this}raycast(t,e){let n=this.material.worldUnits,s=t.camera;if(s===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),n===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;let r=t.params.Line2!==void 0&&t.params.Line2.threshold||0;yi=t.ray;let a=this.matrixWorld,o=this.geometry,l=this.material;Is=l.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),Dc.copy(o.boundingSphere).applyMatrix4(a);let c;if(n)c=Is*.5;else{let u=Math.max(s.near,Dc.distanceToPoint(yi.origin));c=cp(s,u,l.resolution)}if(Dc.radius+=c,yi.intersectsSphere(Dc)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Lc.copy(o.boundingBox).applyMatrix4(a);let h;if(n)h=Is*.5;else{let u=Math.max(s.near,Lc.distanceToPoint(yi.origin));h=cp(s,u,l.resolution)}Lc.expandByScalar(h),yi.intersectsBox(Lc)!==!1&&(n?Ex(this,e):wx(this,s,e))}onBeforeRender(t){let e=this.material.uniforms;e&&e.resolution&&(t.getViewport(_u),this.material.uniforms.resolution.value.set(_u.z,_u.w))}}});var Cr,yu=Ne(()=>{Au();Cr=class extends Tr{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setPositions(n),this}setColors(t){let e=t.length-3,n=new Float32Array(2*e);for(let s=0;s<e;s+=3)n[2*s]=t[s],n[2*s+1]=t[s+1],n[2*s+2]=t[s+2],n[2*s+3]=t[s+3],n[2*s+4]=t[s+4],n[2*s+5]=t[s+5];return super.setColors(n),this}setFromPoints(t){let e=t.length-1,n=new Float32Array(6*e);for(let s=0;s<e;s++)n[6*s]=t[s].x,n[6*s+1]=t[s].y,n[6*s+2]=t[s].z||0,n[6*s+3]=t[s+1].x,n[6*s+4]=t[s+1].y,n[6*s+5]=t[s+1].z||0;return super.setPositions(n),this}fromLine(t){let e=t.geometry;return this.setPositions(e.attributes.position.array),this}}});var Nc,up=Ne(()=>{hp();yu();Pc();Nc=class extends Uc{constructor(t=new Cr,e=new as({color:Math.random()*16777215})){super(t,e),this.isLine2=!0,this.type="Line2"}}});var dp,no,fp=Ne(()=>{dp="dw0,-18x -18,-1b 11,-a -2x,-f -t,r 3x,19;-69x,1wh -5,-1 -4,9 a,-5 -1,-3;-68j,1ww 3,5 1,-3 -4,-2;-680,1x6 -2,0 4,4 -2,-4;b1q,-x8 1l,-6n 20,c 2a,-1z e,-43 1c,-1e 1b,-5r 6m,-3n 2n,-5z 11,s 1n,-q h,-2w 2r,-1u 3q,-54 19,-7j -1v,-7o -4m,-5z -31,-69 -r,-4q -19,-o -4g,-g -4m,-28 i,-16 -2s,1p 8,u -24,-a 14,p -n,j -3r,-2k -5v,1a -4l,33 -5,2g -24,27 v,k -31,-n w,1n -16,2d -14,-2p -29,-a 1f,x 1i,3p -f,2s -1i,-2x -4f,-3n -1h,z x,1 -n,1q -2k,27 -7,1q -8l,2x -ei,-28 -4o,-1z -2v,-2q -9c,2 -4r,-2u -4i,0 -47,21 -2,23 11,-d w,19 2,45 -2c,74 -4c,82 1h,-q -12,2i 25,-1x -28,55 1i,6y i,-1i 75,53 bx,2x 3r,45 -2,2x 1s,1q 1n,-30 w,1o -r,1y 38,-i -11,a 4,29 1q,5 -m,s 1g,4 -i,14 19,1a 13,-o 3,1g 1g,-i x,16 1k,-t 20,-1w -b,-1q 1f,1k 2y,-11 l,v -1b,18 3g,5g 1v,10 3y,-5 -4,1b -1z,1b 8j,-2t 2h,10 -l,-12 11,-l 1a,1a 15,-13 -1d,-2g -1h,-7 -1c,-4i d8,-7q 1q,t 1m,3q 6,6b 1y,7x 18,k 1l,-3d;dr8,-1c9 13,-1z -2w,-a -11,l e,y 2g,q;co4,-1k9 7m,-54 -16,-g -4f,2o -21,2w;9ut,2d 2q,1w -19,-28 1s,-1f -2t,8 1i,-3b -22,1t -q,3u 1p,2y -v,-3r;5c6,-3sf 3m,3 -9,-z -1s,-2 1b,-i -3w,-7 1,2d n,j c,-19;4w1,686 -2d,c 4u,w 3a,-l -5r,-n;4h0,66k -1w,7 -r,s 1f,0 4t,-d -3l,-m;-1yn,5h0 -27,-1b -4y,2 12,18 63,1;91v,ng 66,7e g,-1o -6m,-5q;9ga,w9 1q,-w -2z,-26 -d,3q 1m,-o;9i1,p6 -20,1r 1k,37 1o,-6 -18,-4s;9m1,vi 1a,-d -1,-32 -1m,29 -d,1l q,-f;9nw,yt 1f,-42 -w,4 -36,42 2n,-4;9ba,11g 2c,-13 -13,-2d -29,39 10,7;c18,-il -1q,-3 -1r,2p t,l 2o,-37;bsx,-d8 -1x,3a -49,2c 6b,-3t -5,-1t;aot,-mz -2g,-c 1t,2n 1u,-f -17,-1w;a0f,-7z 2a,-q o,-21 -2p,1h -31,3 -1q,e -n,-y u,1r 4b,0;9se,-8l 11,-1i -1i,-j -1u,1t 2b,8;9h2,-nx -7z,-p -3,18 21,i 4r,-13 1o,1h -e,-1f;99d,-q2 2a,-1u -13,-p -18,p -2w,1g 2x,e;94g,-n4 1x,2 i,-15 -4s,-w -1o,2 4,1c 36,-k q,e -1b,18 1c,-h;8wp,-mo p,-p -1c,-15 -r,w -1b,12 2p,-4;86k,-4n w,-27 1a,-b -f,-1e -1v,o -j,1g -1v,y 18,18 1a,-e;1qu,4iu 1y,-h -3p,-19 -d,1e 24,c;1o1,62c 95,-2c -6r,-17 -4a,d 20,1a -3y,1k 3u,c;4sp,68j -34,-15 -4w,f 80,q;3ns,68l 3h,-m -4o,-7 -5u,5 71,o;3vo,68t 3y,-o -a1,-1l -41,i a4,1r;3vn,5c7 -3s,-19 -1o,k 1h,1j 3z,-u;4nx,5ea -1s,-o -35,z -l,m 1i,k 40,-1h;5gb,5n2 -1r,-6 -4,w 2m,g 1w,-z -2n,-7;75g,65c -4b,n 1q,e 5p,-e -34,-n;8qz,5qo -1p,-v -3k,q 59,5;1u9,2qp 6s,-m -c,-t -3t,-9 -3d,x q,r;1t2,308 1z,-v 1a,-1h -12,0 -3p,21 1i,b;2nq,2qv -1g,-u b,-u -3s,-y -13,17 60,1f;yx,4az -1z,-2u -27,2e 37,1d z,-x;-9aw,-5ow t,-n -27,-z -51,k o,h -20,d o,g 73,-8;-9qx,-5nl 2y,-12 -1h,-d 3i,6 1y,-17 -9d,19 -6,16 2m,1;-53t,-66g -3j,1g 56,-l -1n,-v;-4gp,-4xx 1r,-h -23,-a -19,p 1d,q 8,-o;-5or,-5g8 -6u,-1d -l,o 3o,i 3r,7;-5sb,-5dp 1h,-j -l,-l -31,4 25,10;-7kh,-5jr 22,-s 3e,t -1v,-10 3b,j 3,-y -41,-g -ej,17 bl,n;-5qj,-5n2 -m,-1f -41,1g 23,4 -1a,h z,6 2v,-s;-58v,-57f -35,-b 1y,21 1z,m -q,-z s,-h -1j,-m p,-a;-dw0,5iq 4l,-1 2d,-v -1k,-i rj9,-m -b,t 3c,15 -rro,2;-4jh,-3yf 2l,-d -u,-16 -3n,-16 1w,2p;-2v2,-467 3d,-1d -j,-v -5e,2e 2k,-6;-5ox,-3cf -1q,c x,3x x,-6 t,-2y -x,-15;-4nh,-3yy 2u,3 -3g,-24 -19,d 20,t -y,6 y,7 -x,s s,-a;-5qw,-3sj -9,-2c -f,1l -z,-17 -1c,6 8,17 1w,1u v,-19;-4ro,3sd -16,-1 -1m,9 -25,n -b,d -k,d -1k,h -5,6 p,5 2n,-c 17,-b 2w,-17 c,-e -a,-5;-4pr,3jm p,4 -1,-3 -h,-7 7,-4 -c,-9 3,-5 d,5 j,0 s,m -p,-4 -2,3 g,a -2,6 9,8 k,b 6,-4 1,-7 r,-1 b,-5 -3,-8 -6,-4 b,-6 -1,-2 -h,-6 -k,-e -i,-9 -s,-6 -k,2 -16,-4 -g,f -4,m 1,c 7,b h,d 11,1e u,k g,0 -1,-8 9,-i -f,-x -1,-e -9,-a -1h,-n;-d8a,4ws 7m,-x -2d,-v -5q,z -c,z t,-6;-cti,4nq 1j,-1b -1o,-e -3h,18 3m,h;-cm4,48q 14,-v -4m,-q q,1e 2s,7;-5ym,1fa 2x,-1j -2n,-6 -36,11 11,s 6,2 1p,-6;-53p,1f9 1e,-7 -l,-w -2l,-7 -17,0 9,1h 2q,-7;-bsq,4gm 1k,-y -1o,2 q,-g -3l,-1l i,m -1n,c -g,19 2d,-q -f,1k 2m,-4;-bre,4i4 18,-c -1m,-c -2a,-3 2o,r;-ab1,4ci 3w,-2e -1a,-1 1t,-q 0,-15 -1d,e -3d,2d 18,d -1e,4 h,12;-ah1,4hs 25,-m -12,-p 15,-t -t,9 -1x,-c -1u,1g 2c,r;-a8i,46d 1d,-h -10,-v 2e,1d -m,-17 -c,-19 -1u,0 o,8 -1v,1v 18,c;-a5z,43s c,-s -y,-4 2d,-1u -3z,2k 28,6;-4x9,3l3 3,-2 4,3 6,8 m,-6 9,1 o,-9 2p,7 9,-2 5,-5 -1f,-m -2,-3 1,-e 6,-3 -5,-2 -r,-1 -8,3 -3,7 -b,0 d,5 -6,8 -7,-1 -4,3 1,5 5,2 2,3 -8,-3 -l,-9 c,-1 -d,-4 -10,8 -g,e 4,0 0,3 -z,2 0,e -3,4 -p,4 -1,5 i,l n,g 1,-f -b,-d j,-e 4,-7 -5,-6 a,-4;-5lf,35v -7,-7 6,-1 n,b e,3 5,-3 k,4 -26,-r -1f,-e -1z,-8 a,5 -2,4 -5,-1 -6,-5 -8,-2 -2,6 7,9 r,e 4,-3 1,4 7,4 k,2 9,-2 1t,7 10,g -o,-g;bq0,-by 1d,-4 -x,-34 -4h,-28 -5x,1n 45,f q,1f 9,-1f 1k,1 2l,1r -8,1w x,-a;9tm,-ne -7z,-4t -26,-2 6,1j 43,2p 5w,n;b6w,-35b 3k,-11 5a,v c,-3t -h,l -j,-37 -s,4 -14,x -17,-2a -2b,6 h,n -20,13 -t,1y w,-c -23,2o -5,20 w,-c;7g5,698 3q,-w -24,-f v,-t -p,-8 -fd,3 4i,1g -1v,-1 1c,l 9m,9;7jb,66o z,-e -11,-q 2n,t 42,-r -2u,-1d 2h,-x -33,-e -fz,1w 5c,1o 7g,6;7xs,645 -1b,-15 3v,v 47,-1t -gq,-1a 6e,3n 3l,-a;at1,5un 25,-k 1v,1f ah,-1j -3g,-1j -3c,n c,18 -2d,-5 2w,-1x -z,-a -da,-4 -2w,18 1u,20 3m,l 35,-11;ayz,5pa 3i,-1v -8i,l 50,1a;bbs,5td b6,-l -o,-o -6c,-c -5z,14 t,10 10,-j;ddb,-2p1 2x,-w 14,-4f 2a,-10 -8,20 1t,-38 38,-z 22,18 1g,-e -1q,-4b -2g,-3 -j,-2h -37,-3h -2x,a 1q,2u -44,2j 2a,1n x,2r -y,1y y,1 -48,4b m,m -1f,b -15,23 1k,-1b;dcw,-36o 3h,i -g,-23 -4o,-4i 1i,-15 -2v,i -28,-1k -1a,-4h -31,-1w -42,g -4u,17 1f,p -r,h 17,d -d,t 3q,2w 7c,3b 42,6b 1b,a -o,-f 16,-1p;9q1,pw 1l,-5r -13,-2m -1e,2n -n,-4g -n,15 -2u,g 0,39 -21,10 -9,-z -25,z -1n,-2b v,32 32,1v 15,-r -a,-11 15,e 1z,25 1r,4 -3,23 1i,-18;9ce,1fq 39,-g -c,-28 11,-1i -35,-50 12,-37 18,-o 16,13 1b,-1l m,v 1d,-m -q,-j 1n,-2e -14,b -3c,2v 6,-22 -2a,23 -36,-d u,2c -z,n -f,-17 -10,14 -v,3w 1o,-e n,6o 1e,b;aar,-21 1s,-c 8,-42 2d,-2u 19,-1 2i,2z 48,27 kn,-82 15,-2u 5p,-2j 1,-13 -2e,-i 4j,-61 1q,2 6,-1b 23,-j -e,-w 2q,-n -1h,-15 -73,1m -4u,5j -6m,1q d,-1l -4d,-h 39,-1k -21,-1l -48,b -35,2u c,s -3f,-w k,1t -y,y 17,6 -1m,p r,8 -1h,3a -2y,21 -97,35 -d,25 -2k,-2t -h,25 -26,1e 4t,h m,1g -4h,-e -12,1w -2l,i q,1g 35,1e 30,-11;9mx,2s -36,-1x -9k,a -s,-2c 1s,-2m 2j,1i 55,5 -5r,-32 2l,-2v -4,-1z 1q,-25 -3e,-14 -3,1y -1z,1h 8,2h -21,-s h,-7c -1z,-a -10,11 d,4x -1w,13 42,bh 29,10 7p,-1d 36,2e o,-k -y,-1e;8a9,-gp 2o,-s z,-1e 4v,-g 15,1h 4q,-1f 1b,-21 3w,-d j,-2m -w,b -lr,3h 7,w -3h,w 28,2a 3m,-a;7g1,ej d,-1 m,5 d,0 m,-6 q,3 a,-3 10,-x 9,-m p,-o 2,-a -3,-d 7,-a z,-g c,-h 11,-i 1m,-14 i,-j m,-y 14,-1a f,-7 l,-h -1,a -6,9 1,a b,5 b,-3 p,-p a,-p 8,-7 v,-7 n,-i 8,-8 a,-m 2f,-1t -1g,-r 34,7 -n,-2f 2m,-1d 1b,-2u -k,-1e 23,l 1e,-1f -f,-85 -33,u -4,-13 -6p,68 -6,7 -1c,10 -y,1f -j,e -n,y -4,b 1,k -11,1s -a,k -8,r -19,1g -j,10 -7,5 -r,b -h,e -10,37 -k,11 -1g,w -7,5 -l,4 -a,8 -b,1d -k,d -16,1o -h,d -r,6 -9,5 -l,p -o,j -15,14 -f,k -m,16 4,d -2,f 5,3 c,4 y,-5 13,-t 10,-6;90h,il 16,p 1a,-1n -j,-1b 1e,h -3,-y 3l,-y -2s,-12 t,-1p -2x,-p s,-18 -20,-7 2s,-3m -r,-t 3c,-2x -30,c -z,-57 -2a,-r -1a,-23 s,-1f -u,-2b -2s,-26 -1p,-o -v,2j -1r,-m -1v,1h -35,-1q -l,1u -40,-8 -s,4p -20,1b -y,4s 1z,34 4f,-1r t,3q 44,16 2u,3x 3y,14 -1,18 3v,3k;589,5vs -ht,-2k -7v,-2a 9,-r -5j,-2k -6h,4 -1i,16 4m,1v 20,6 -1k,d 2k,x -1m,l eo,33 92,a 8v,1r 3l,-u -39,-1b;49o,5nn 33,-b -2v,-1t -a,-1p 6g,-3d -b4,m 1i,h -23,15 -4g,-4 -11,18 3a,11 u,11 -11,a 2a,f -1,v 5g,8;b0k,473 1l,-3z -e,-2t 48,-8p -2h,1d -27,-k -1b,-3t 2k,-2r -5,-20 -f,1h -1y,e -1e,-26 -p,1h 12,d9 -1j,2x h,2z 1y,b i,18 -11,13 16,b;b3i,3ek 2i,-j 1t,14 -n,-1v k,-10 1d,9 -56,-1f -21,-2g -3v,1m -3t,-2 -f,-r 23,-1h -2r,-x -q,2u 1k,2d 2r,-2 t,5w 5z,-3k;awb,36x 23,-5e -2u,-3k -13,-5c u,-1f -1f,-1i -1k,-m u,1r -r,7 -2l,-2v -i,1d -1h,-1g -35,-2 l,j -1b,s -r,-11 w,-10 -38,-2b -1k,1g t,1p -41,-9 -4m,-l -h,-1c -3e,e 3,11 5h,38 80,4 2w,53 1c,e -16,-14 z,-11 2z,1b 44,4m h,4z 16,1k 21,-z d,x -19,4 17,c;ad8,2n6 12,-18 -1k,-1l -1j,q -2b,-24 -s,1f -1d,8 2j,24 3y,g;a4e,2lc 1f,0 -f,-x 1b,-z -1v,-48 -1t,-13 b,1u -l,-1d -13,b 0,1u 18,1v -14,1k a,-1c -1l,-d -9,1d v,-l -12,1d 33,1n 1a,-x;9c5,1qu -r,-1u -1v,3b 25,4d 1w,1k 15,-v -2k,-6j;8k1,1jj c,-x -2r,-3g -1e,-k -2c,1h -1,1j 1n,1m 4j,b;666,r9 r,-1 d,-g x,-r i,-s 4,-c 9,-4 i,-r 3,-f a,-4 4,-4 6,-v o,-y 1,-a f,-p 4,-e -1,-13 -9,-t -d,-i -x,-n -1m,-m -n,-3 -n,6 -h,e -o,1w -7,24 -8,1c 0,b 4,b 0,-o 3,-3 3,3 4,10 9,s -1,l e,k 3,b 2,c -4,p o,-b b,1 -4,7 -d,6 -l,4 -a,9 3,7;3tm,-yj 2m,-88 -r,-1l -1j,18 i,-2p -1c,-55 -62,-hx -4n,-25 -44,1k -25,7k 1t,3x 1i,3o -1f,5h 1e,3q 5g,v 7,16 1r,8 p,1u d,-o 1d,y -3,2t 2e,13 0,2b 15,10 x,-z;-c9t,-65p -ed,1d a,x 46,p 9x,-2z;-5fe,-65c -3r,b n,18 b2,25 1x,-6 -9v,-3i;-3hm,-62x 4o,-9 1o,-1w -28,-16 l,-j -tj,-1w -j,u 2o,1a 4o,c 3t,1f -13,k z,1e 3m,21 69,r 67,-p 23,-1e -3t,-s;-4lx,-676 -a,-13 -23,-m -fe,1n ch,2 17,8 -1c,o 32,s 2g,-d 12,-x -15,-e;-5el,-5c7 4u,-4s 7,-2j -2p,-1z -8s,-e -1d,11 7d,7 -4o,8 2z,o -48,s -51,-1h -3c,s p,w 81,m -1e,r 7w,-6 -3o,1b 4d,q -5v,z -1,1r -14,o 4s,13 11,-14;-5c5,-42b 1i,2 13,-17 -p,-i 3c,-27 5o,-22 -el,-2 -3w,l 2p,o 1q,-h -1j,16 x,1c t,-20 3b,-8 -32,1i 24,1g -2z,g x,r -p,j 3d,8;-6bc,1sc q,-4 w,4 -1,-3 d,-8 d,4 10,1 a,-8 i,-8 u,0 f,-7 a,2 -3,-6 h,-9 d,-g s,-h 1m,-4 1j,-q s,-l m,-a e,-1 -8,a 8,-2 k,-g g,-7 -4,-4 -j,1 a,-7 2,-6 4,0 b,b q,-j -3,-7 e,3 8,-8 13,-5 j,-a z,-2 9,-5 3,-7 -6,-9 6,-6 -e,-3 -2,-3 4,-7 8,2 17,-2 p,-4 n,-a m,-j c,-5 g,0 6,-4 3,-6 -2,-6 -9,-9 -12,-2 -1d,-g -3,b -7,-9 -7,-3 -q,0 -l,7 -14,3 -21,-7 -b,-3 -20,-3 h,m 14,r 5,6 -1,8 -8,7 -4,8 -o,5 -1h,2 -c,5 -11,t -9,10 -6,a -9,8 -9,3 -11,-7 -h,3 -1j,g -w,d -p,p -2,-6 -1a,-1 -8,2 -8,6 -7,e -3,-d -6,-3 -8,-1 -8,8 -12,2 -q,j 11,b 3,3 -2,6 -e,8 -2i,2 -r,-i -11,-t -b,-3 -b,2 -u,-4 -3,-2 -a,-l -l,-4 -q,-c 0,f -d,-1 -l,-9 -5,3 1,3 z,e g,1 4,3 -5,j 2,c w,t 26,u 1n,7 w,b p,4 q,-3;1m2,66x 3v,-k 20,16 v,-5 -l,-n b8,-d -47,-1u -7l,-h -cq,1r 1h,i -2m,a 3y,-2 -g,l 1l,-a -e,n 3l,-l;1an,65z 2w,-b -g,-15 21,m s,-z 7j,-1g -68,-10 -6t,-50 -7i,2l 83,13 -8z,d 98,y -u,o -5l,b -5,-v -45,-h -4y,1z 2v,0 -16,y -25,-g -1h,1r 8d,a -35,-t 3w,-n 1r,1a 4v,-2a -1f,21 2o,k;qr,35k -7,-4r -2j,-o -a,2j -x,2z 2t,z 14,-12;qc,3ax -t,-3y -1d,1t 1,1f 25,q;17a,2y6 -1b,-49 -6j,2g -w,p u,10 7w,4;-42h,5ea 1x,-d -7,-w -4k,-n -17,e z,e -2w,c 1j,s -12,w 5h,-w;-9tc,3wo 4s,-w 5t,-4l -i,-z -1j,c -2s,w v,19 -1w,-s -1w,1d -13,c 17,d -4t,1a 14,19 -2h,c 37,-6;-5jw,1is d,-2 9,4 7,b b,5 c,-1 g,-4 x,6 c,-2 k,-b j,-1 e,-9 a,-4 o,3 7,-8 1,-c 6,-a 8,-7 16,3 9,-6 -3,-4 -6,-3 -s,1 -2,-9 20,-d m,-9 y,-t -2,-7 -x,-x -30,n -3q,-11 -x,-18 -1q,1o -53,-j -1e,1m g,4 11,-8 h,-1 a,-5 2l,0 4,3 o,2 3,a -u,m -g,i 7,6 -3,b 7,k -z,h -z,5 -4,6 4,9 8,5 18,7 o,-3 16,-g q,-2;-3tv,-n 3h,-c -19,-2w -1m,-g -32,-o -p,1j b,2p 2u,4;-8n,4ik -2u,-2m 6j,-b -29,-2j -20,-k 1s,-b -34,-g 4k,-j 2k,-3c 37,-1m k,-1f -26,b 2l,-12 -m,-17 3e,1 1c,-19 -3p,-2s 2q,-t -32,-14 -96,-6 -1w,-1c -5e,-j 3z,36 2x,2 1z,1h -2e,-z -1o,k -3t,t 33,19 5,1n -1m,-b 15,x 48,h -w,k k,1v -20,12 1j,13 -57,-q -q,u 1n,2n -1t,-5 e,v -1s,-2f 1i,3z -2m,-4 14,d -1,2a 1m,l -p,j 13,1e 5b,-5;-jy,48y 2x,g 1u,-20 -2g,-1f w,-2y -t,-1w -9i,-26 m,l -1o,-8 1g,r -22,-7 17,w -1c,1 1q,c 2r,17 -36,-b 2r,1s -38,k 1f,13 -1c,1a 48,-2 15,14 -1r,4 1d,1b 1o,b 1,-t z,14 z,-d -m,-i;-dw0,5bm cx,-3m -2,-w 1g,-1 -7,-21 2e,-13 s,k -25,1u 2f,5 16,-u 42,9 5m,-27 -2h,-1g -23,j w,-u -4o,h 1j,-n -17,-k 19,-k -2e,-k 1x,-16 -26,-f -6c,1i -1t,1t -6g,2 -1h,1i 15,11 -37,-m x,-1u -1t,-19 rrj,-4 -3n,-17 -4k,1c -1i,-3 21,-q -70,-b 47,m 8,-v 3h,i u,-1b 1i,6 1a,-1g -m,-r 32,-28 -19,-19 -5u,1a -bk,-3n -69,-2w -q,-1a -59,1q -63,-21 8,1q -3v,-1s -43,5 -49,-51 17,-10 2c,7 -1b,-1j 1m,-2t -1e,-h -l,h 15,t -11,-3 -1m,-14 -11,-1n 12,-23 -5n,-1k -5,-2y -4b,-a -11,-3e -3r,-2c -3b,br 16,46 2f,1n 2,1f 3w,l ak,6u 4k,19 1e,3t 3d,g -2s,q -31,-g -o,-2q -1y,9 -66,-2u l,12 -1n,-6 1g,2l -8y,-l -7s,-55 -e,-u 2t,-y -an,-v -l,k 2x,k -71,1d -2j,-1f -h3,-2 -kc,-by 4a,-w -8,-2a 2n,1c -x,-i 1e,-f -1n,-14 3k,15 -8,-16 l,24 2x,-2 4n,-2r -1i,-k 1t,-2j -2p,-3u -15,-6m -du,-dl -5h,-2b -3s,1j -5o,-4a -5,-2d -5y,-30 -h,-1l 2l,-1h 31,-4i e,-33 -1c,-2b -3t,-g -3a,-1t -o,2c 1a,20 -1n,2i 2a,h -z,2c -3j,-6 -1v,15 2e,1k -12,c j,20 -2t,1c -8v,-3k 1u,1u -1j,g 2r,2n -17,1b -1t,-7 -64,-4s -3c,-5 -d,-1z 3l,-12 h,-2c 1t,-5 2r,1w 5c,-17 -x,-1l -60,-1r -2t,-3r 32,-1m 1n,-4h 2p,-24 -50,4 1w,4 34,-2k -4j,-2a 2y,6 2a,-17 -1l,-13 1a,1 -5,-10 -1b,0 g,-2c -2e,-s -1z,-3u -19,g t,-1a -22,-l 1c,-c 0,-1p -18,6 -1g,-2b -2a,-f m,-m -1x,-1u -1a,6 -18,-1y -52,-k -12,-19 -23,28 3,-2g -8q,-2g -6,-2x -15,0 -s,1r r,1k -2d,-4 -1d,1a -3z,-2n -1c,5 -2y,-5n 21,-3c 6v,-6n 1r,-7q -1a,-3i -4t,-2m -1t,7 -1,-1p -1a,10 17,-1m -22,10 y,-1o -3w,-28 v,3w -45,1j 6,1f -1e,-f -f,28 -2f,21 -a,9 -v,g -s,-7 -z,5 -e,-5 -5,3 -4,7 9,1b -2,b 3,d -u,9 -6,5 -6,-6 -v,-3 -b,-4 -a,-9 -3,-b 6,-7 4,-d -d,-z 5,-y -2,-i -6,-c -9,-b -4,-j -h,-t -c,-10 -2,-l -l,-w -4,-i -8,-7 3,-e -3,-19 d,-w -4,-e f,-6 w,a b,-2 8,-i 8,-1g e,-g 2,1 1,7 7,-8 5,-g h,-2b 9,-l -a,5 -6,q -a,1 4,9 0,8 -6,5 -a,-4 0,-d q,-15 7,-3 a,2 k,-j n,-d s,5 k,-5 b,-b j,-s u,-n 3o,-3v 2,-5c 2d,-41 -29,-f -3p,2k -q,k -b,c -q,b -b,d -b,8 5,c -5,o -i,m -9,g -i,f -d,j 8,5 -e,l -4,e 0,s -e,13 -d,1j 2,j -3,k -m,1a -p,v -h,d 2,n -5,4 -7,0 -5,7 5,e -h,-2 -7,3 -a,p -8,a -a,0 -4,5 1,c -8,7 -i,a -9,k -c,8 -8,-2 -8,-e -6,1 -6,4 -6,j 0,z 9,k 4,w c,r 7,s e,z -4,-1 -a,-f -4,8 -2,7 2,h -5,x 6,6 f,p 0,e 6,b 0,z 5,7 9,6 -8,6 -b,-6 -5,2 1,h 4,5 -3,h 4,a -a,1 2,6 6,5 -6,9 4,a 0,c -9,1e -8,d -7,j -h,p -1,k -4,5 -5,-x -4,6 -4,s 3,h -a,h -9,w 2,5 9,-5 -8,b -7,-2 -6,c -1,x -6,c 4,c -7,19 -d,e 6,n -1,l 9,b -y,-5 -5,f -6,7 -6,f -3,h 2,4 -z,u 6,-9 -6,-b 6,-h -e,-w -f,-f -j,-6 -7,2 -8,8 -3,h -6,0 5,-k 8,-d -j,-a -9,0 -3,-9 -p,-8 -8,-j -d,-e -g,-c -9,4 1,c 5,b -1,b -2,-7 -f,-k -o,-1 -5,g 0,k -4,-f -5,-6 -e,-7 -1,h 7,x -2,b -4,-h -7,-5 -f,-j -e,-9 -7,1 -2,b 6,13 9,c 4,n 5,8 2,i 9,i 3,q -9,p -7,12 -q,1h 8,1 -g,b -2,4 -2,14 -5,-b -6,-3 3,-g -4,-9 -m,d -m,y 9,3 f,-d a,-3 d,9 4,b -g,9 -7,8 -3,9 -d,8 a,d -d,0 -h,d -g,3 -9,-3 4,-e -1,-5 -6,1 -d,l a,b -8,1 5,j -4,3 -4,-c -b,-e -5,3 -4,3 a,d -f,m -3,0 1,-q -b,h -u,w -q,12 -4,1g -a,j -9,z 4,c -6,-5 -b,k -g,l -5,9 0,8 -q,-o -r,-4 -c,c -k,11 2,i -5,w -4,-5 0,-c -t,4 c,-9 d,-2 7,-8 1,-e -d,-8 1,-6 7,-8 -9,-3 -3,-d 7,-c -1,-4 b,-g 1,-7 -2,-a -n,-l -d,-m -7,-1 -9,7 2,d c,e -p,-e -4,a -3,j 9,g -a,-8 -3,-a 2,-c -6,-j -o,-l -9,1f 2,-11 -f,-j -b,0 -7,6 -7,9 -5,m -2,-f -8,0 7,-b 3,-i -e,0 -5,9 -3,-8 -8,-8 -5,8 -1,7 5,s -3,5 -5,1 -2,5 -7,-t 3,-c -2,-5 -d,-5 -g,f -4,-e -d,2 -6,5 c,y 2,b -l,c -5,b 2,-c k,-d -l,-t -r,-i -1m,-f -o,-q -2,-d a,-10 4,-5 -m,-s -1,-b -p,-e -c,-g -e,4 7,-6 -3,-7 -6,-2 -1t,-l -7,1 6,5 0,c -6,2 -4,1 -l,-e -9,-e 2,-3 j,9 7,-2 0,-3 -l,-c -1a,-12 -8,-h -1m,-1v -19,-m -1a,-1a -m,-f -13,-j -n,-h -8,-g 8,-g -3,-c -7,-a -1e,-n -10,4 -b,-3 -g,-12 -a,-8 -5,-c -b,2 -4,-1 -5,a -d,3 -r,-b -9,-8 -j,-13 -5,-p d,-1n -1,-d -6,-e k,-20 -f,m -a,-a 5,-8 i,-9 5,-8 -b,-1v -9,-o -g,-l -c,-p -b,-16 4,-c -a,-e b,3 4,-7 0,-2n -h,-2 -e,3 -e,-2 -8,-5 -6,-8 1,-f -w,-1a -2,-c a,-c p,-5 9,-3 5,-6 -k,7 -n,1 -1k,-h -n,-l -6,-12 -7,-d -t,-j -i,-6 -7,-5 -m,7 -o,h -1f,1m -8,q -7,8 -7,l -9,1c a,-a 4,-t 8,0 -b,12 -d,a -2,i -s,1m -k,1m -k,y -l,q -b,a -q,1e -7,t -a,n -a,1n -6,i -b,k -c,18 -17,1m -6,o -9,9 d,0 -g,h 6,9 -a,0 -5,5 -7,g -e,i -d,15 -a,22 -9,x 0,9 -g,1c -7,1c -5,6 3,e b,o -4,d -7,-d -7,-4 -3,a 1,m i,-2 -k,8 -4,9 5,7 -7,6 -6,p 4,p h,1c 2,b -9,19 -c,6 -6,j a,a -c,-1 k,g u,d -r,-6 -u,1 5,i b,9 -i,1 3,i q,7 -m,5 -d,-3 -s,2 c,-8 -2,-a -4,-6 -e,-b -6,-a d,-5 4,-4 5,-7 -1,-d -n,-11 -19,-j -h,-a -12,-d -e,-3 -g,3 -o,a -19,y -s,x -1k,1c -i,l -4,9 1,9 7,6 8,-2 f,-d r,c b,-1 7,6 9,-1 i,a i,2 q,14 7,3 -2,9 -6,-1 -9,-e -9,3 -d,-2 -r,-9 -b,-8 -7,-2 -17,9 -16,k -i,e -m,12 3,6 x,m -s,-a -g,-d -b,-2 -7,q -5,-b -7,a -9,-2 -9,7 -4,-7 -f,-2 -2,b -9,-4 -6,6 -2,8 -b,7 -6,8 -2,k -c,13 -7,3 -14,7 -2,7 2,u -d,f -4,b -a,9 -a,2 -b,-1 -9,-a n,2 b,-6 -n,1 -10,-4 -k,-7 -r,2 -z,-6 -s,0 -c,-d -1f,f -9,7 -d,-6 -l,5 -g,-4 -6,-5 -1,-9 -w,4 -f,-3 -10,4 -9,-1 -q,-c -b,9 -b,-6 -i,-3 -h,1 -l,6 -c,-a -23,i -7,d -8,3 -b,-d -11,7 -d,-2 -8,4 -l,0 -f,8 -15,-6 -p,d -r,4 -x,0 -q,a -e,-4 -7,7 -13,7 -d,p -1,c -9,l -7,17 -d,j -a,a -8,4 -11,7 -o,-6 -i,-a -t,-6 -d,-f -a,-6 -d,2 -13,-n -e,-5 -c,0 -c,8 -r,b -i,3 -p,-2 -b,2 -k,c -5,9 -1c,k -t,i -9,h -c,d -t,a -g,a -j,3 -1k,s -3d,5r -1f,-h -1k,1c -h,-1b -2d,-3 h,-18 -17,-f 30,-4q 3r,-2y -7,-1y 21,-39 j,3b 1i,-8 -r,-3l 1l,-1o s,-4 d,3 14,g 3g,-8 1f,k e,p l,s z,n 16,1a 16,t n,16 e,3 7,c 3,-1 1,-o -5,-v -6,-9 -1,-6 6,-8 1,-1j c,-u f,-p r,-w v,-n 13,-c 1f,-8 l,-a p,2 j,-c 6,-c f,-g 5,-b g,-g o,-v b,-8 s,-7 2,-9 -4,-k -17,-20 -u,-l -i,-i -k,-u -m,-14 -c,-2 -e,3 4,i -8,-1 -7,-2 -o,-x -f,-1k a,-1u -e,-6 -1d,-6 -10,-f -g,-g -b,-16 -h,-i -b,-4 -1t,-6 -e,-5 -m,-p -2,-9 5,-c -1,-6 -m,-s -t,-8 -k,7 -1e,-3 -b,-8 -i,-6 -h,-a -v,-4 -20,-p -d,-8 -c,-a -9,-c -7,-l 5,-k 0,-a -13,-k -6w,-2a -1w,-1n -8d,-1z -1q,-1g -4b,-c -2b,71 4,47 -5e,8d -45,3e -l,4i -1o,34 -2k,1m -6k,af -1k,2 z,45 -23,-4z -2p,29 -26,3s j,-2s 8o,-dv -r,-g j,-2b 35,-2d 1s,-94 32,-23 2l,-72 4o,-2j 61,-69 -29,-2e 1q,6 34,-32 1u,-3 ed,31 1w,19 1b,-f -n,-3v 10,-5 -1a,-5 -b,-2j -7w,-dp -lk,-jz -2r,-5i -17,-3w 22,-2n -o,-3y 16,-4c 2h,-1u -i,-6c 14,-55 -2r,-4l -6h,-35 -32,-3c -4w,-2l 2h,-78 -a,-57 -7d,-43 a,-3b -1f,-4n -6p,-7u -5v,-4t -6d,-2r -8e,3 -83,-22 -2h,1v -14,-b -1e,3s 1c,x -c,24 -90,f2 -1f,ar -7g,cd -3,61 28,6n 36,3o g,2z -2d,5k 12,1w -32,69 27,p -2b,6 -1a,3g -60,64 -1m,2y 1a,-o -28,2o 1o,o 5,1x 1t,-e -1v,z t,3 -n,1k 1k,5e -q,2q -1x,3 -23,2b 4,-10 -3d,g -g,-x -f,x 9,-z -26,-8 -1n,1j 6,1r -z,6 q,8 -2v,22 -2q,8 r,h -6p,-19 -97,-3v -37,1n -3d,-5 -96,-2l -df,8e -26,2w 12,k -t,-5 -1f,3r -4q,3l w,12 -17,i 16,j -2e,-i -2d,1w z,e -x,2 2,28 3o,4 -2t,-c -i,1x -2j,1z 2o,2q 1i,60 -1d,43 v,2f -1v,2e -m,-n h,2w 2v,5e 2r,2g 1e,49 2b,1d 1r,39 48,1b 4w,4t -e,3n 1k,37 6j,3w 2q,52 1s,b 1t,-1x 4m,k 2y,-w 8t,3z 70,12 47,-p 3c,18 3y,-n 4y,1c 20,-1p 20,e -1s,-1p 1r,-2u -2y,-2v p,-1c 5h,-2f 82,-1b 1h,-2o 8z,-36 2z,1f b,3y 47,20 91,-2o z,-19 ao,-1y 5l,25 48,-1h 58,1g 46,88 -h,4w 11,1e -44,1 -5b,-26 -4b,26 -1n,5 -k,-1o -24,-b -20,1k -3z,-4 1y,z -2q,-5 r,i -1a,1e g,w -2m,u f,10 1y,-j -12,q e,2c -27,-8 7,1g 1k,15 6b,-1 2c,z -21,k 3,s 5u,-b 5x,2j 4i,4 3x,-27 5h,-y 58,3 37,1a z,1b -y,2d -db,6p 2u,n s,1q 1k,9 -20,1j 21,2 1y,1p -9d,-1t -25,-1g h,y -12,-p h,-1d 18,-12 33,7 -i,-w -2k,3 -4c,-1z -1a,g a,1j -2w,u 30,1y -4w,i -r,s 2u,6 -1h,2 -t,1l b,-1k -2z,-a -39,-2b -7,-2g -1r,d -11,-43 -30,-2v 44,-42 -42,-4 -3m,-2i 1n,1k -4p,10 -3q,-o 1m,-1o -1p,i m,-10 -3o,1h 1y,-3o -15,d f,-r -1e,-h 41,-21 0,-1a -1g,z -1b,-f 1a,-18 -24,a 17,-31 -18,y -t,-v -z,1j -j,-t -25,37 1z,18 3o,-f -5o,l -y,1c z,g -4s,3h i,47 -72,3f 1w,-h -2a,1i -2j,d -40,4y -1x,-1a -n,2l -3s,-w d,-3f 38,-1t 2q,-3p 4j,-y -r,-13 74,-3l -c,-14 -3x,1s -15,-1z 1t,-23 -33,-2y -15,9 1k,2j -1g,2x -cn,6o -2n,4c -3z,1b -7d,-3r -5q,1g -27,-14 -1,-3h -72,-34 -2w,-3m 1h,-24 -20,-18 -k,-1x -2k,-o -1j,-1t -62,-2 -3i,-1x -3f,3h -5y,-p x,3v -1m,o 1a,16 -1w,-z 29,6e -3,3g -1d,2i 44,1o fv,-16 1e,l 15,5h 1h,-1h -1t,1z 5,1o -2m,1k -2,13 11,-4 -75,1o -11,m 18,q -1c,o 45,u 55,-j -1c,2v 6c,-n -n,p 3e,13 10,2c 6t,1a -25,f 2b,-7 -p,1a 22,2t 24,x 4n,1 1,12 16,4 2e,-v d,1d 38,-x -35,22 v,p -v,27 -1g,r 3,2t 2w,9 -9,y -2c,-t z,10 5j,1r -x,-34 1t,-i -3q,-2n -d,-19 15,-1l 36,-9 -f,-11 1i,-6 4j,1a 4b,-25 -23,1d 1j,-l aa,2k 3p,-19 4r,3f -1h,-1s 1o,-5 -g,4r 1y,2l 2b,f 31,-23 21,s f,32 -24,1 -r,2b ie,1w -4h,29 -f9,-2e -b,13 -19,-i c,z -36,m h,2r -1e,2v 17,1n an,50 -2,1b -20,12 -67,0 -2r,-1i -r,-1f 12,-z -24,-1n -9b,-3s -g,-51 4s,-2m -2s,-14 1n,3 -r,-s -5s,-1b 20,-f -1m,-4y -1g,-1m -3z,-f -m,-1m -3l,1 -16,2g 15,x -4j,4v e,1y -1k,b -n,1m -16,-23 -1q,a -5u,-31 -57,1o 2,13 23,-1 -1b,a 1f,1a -3j,-x h,15 2k,i -1d,4 15,11 2e,s -55,-2f 6,19 1c,3 -1j,w 1f,p -1h,-5 -b,14 78,h -6y,-2 n,t -15,14 50,-1 -4f,t 87,1l -3s,-1 2c,12 2x,-p -1a,v 1f,1a 5t,-g 1v,1k -3t,-1f -19,t 58,3a 3h,n -1q,f 2j,1o -o,e 3g,k -2j,-7 9,15 65,1k -2q,7 1g,u 1r,-m -27,1a 3d,16 u,-z -a,18 3q,b -2v,a 4u,2m 1o,-g -p,i 30,w -5,-13 1w,1h -l,-1p 1r,i -c,13 3s,-8 -1q,14 3p,e 1v,-13 3m,2u 33,-f -21,-22 43,28 7,-1e 2p,13 -m,k 29,4 o,-h -1c,-j 11,-1 -8,-16 1s,1p 5u,-1a -5z,-p 2j,-15 6d,l 2v,-n -2b,-5 k,-j 2z,-5 -v,-10 7k,c e7,-44 13,-1e -h,-12 -71,-24 -it,31 7s,-3d -s,-1j 1q,-2o 6p,-1r 1q,s -44,1y u,12 80,-1n 1w,k -1q,2a 6n,2k 5a,-1f w,2l -1t,w 16,2r -2f,16 74,-j 28,-1r -4z,-18 4f,-1p 39,i m,1o 2f,w a5,19 w,d -12,d 42,13 1x,-1 -1x,-8 d,-1b -1v,-h 4g,-7 1k,11 a4,18 v,-r -r,-u 1r,-9 3c,1s -24,1o 22,q 94,-w bz,-3a 1s,1o -68,1o 13,3b -1t,y 4j,1o 34,3k 5v,-5 3n,-m -2m,-3f 2b,-1e -c,-5j 2t,-1d -1g,-1z -4q,-29 h,-s -71,b 8i,-1i 7i,48 -12,1t 21,18 3q,c 26,-1f -6,-1x 4u,-j -3p,g 15,1f -z,1s -ar,u -k,1o 24,26 -3h,2e 5a,1z -k,1u 29,-n -w,-37 19,-g 95,-w -8b,2o 60,0 -23,p 2w,o cv,-1w -27,-1a -g,-1u 2d,u -x,-1w 14,-d 1u,1a -1n,1j 12,1m -7i,29 -p,30 hj,w -32,-19 2h,-x -22,z 4j,z -4d,1f 3f,4 -40,t 3h,d 17,n -1a,g jm,22 -3a,0 11,j 90,-l 60,z 33,-l -n,-n s,y -2n,11 7l,-7 -1v,c 6,17 8v,22 58,-y -56,-t 8z,-h -2t,-16 d1,l 7o,-2e -12,-u -2w,r 3k,-12 -29,-17 -lm,-68 fn,2j -2y,5 1j,s 7p,-b 1a,-1k -x,-1m 1f,-d -19,h 1v,1i -12,f 1j,8 c7,1 1d,-b -1f,-n 3o,-r 7r,-a 30,v -l,19 35,b co,-1s -1e,-l 1t,-k -2b,-h 2e,-9 0,-z -4b,w 95,-4m 4j,3a 2w,-1e 6o,j 55,-1d t,1b 4w,-b -1r,1a 2b,o -2x,e 5e,q -r,u f4,-19 -5g,-p 72,a -20,-y -z,s 0,-t -1x,-1 c,-n 5r,1r 68,-h 1g,-q -2x,-l 9u,-2e h7,b 3d,-17 -8,-21 30,-h 17,-1z -1c,-10 1y,10 -2,1c 4m,y cy,1 4v,-2m 2l,4 1a,v -2c,1d x,1c f3,-l 85,-1f 2u,-12 -rrn,-3;3ws,3me -3p,-16 -1q,-1q -3j,-m -22,-3f 22,-2h j,x 8,-3d 7c,-6o -2a,-9 -1n,-33 c,-3x 7g,-2y 65,l -a,5x -1o,13 x,l -e,13 -1u,b e,2r 2l,-13 2b,16 -2n,2y -26,-f -c,-26 -12,1x d,2f -3m,15 -1b,2u -1m,m 3l,c -1h,13 15,18 4y,-3 -17,o 14,32 -p,s -68,-1;-176,53z 2m,f -1f,-s 1s,-1h 2d,-5 2,-1c -2v,-1q -a7,-2o -c3,11 -5,p 3g,u -1n,-7 1a,w -6r,n 4i,u 13,x -6u,3 3a,n -1i,a 12,x 2t,-r -19,1h 44,-15 -p,-v 1h,-19 2k,2b 20,-x 1t,15 1y,-19 -g,17 23,-k 3m,1k 1z,-t;-5m9,1g6 -1,-7 -q,8 -k,b 0,5 b,2 a,-4 q,-f;-4m3,3e2 -p,-3 -8,4 p,0 e,5 -6,-6;-7hi,25i -2,0 6,b 8,b 4,1 2,-4 -i,-j;-6ux,2aj -5,-5 4,7 3,2 -2,-4;-6u0,2by -f,3 f,-3;-6sn,2c1 -p,-1 l,3 4,-2;-4yw,1fa -4,1 2,4 a,1 -8,-6;-5yv,1xh -b,-2 -8,2 -2,2 3,3 8,2 c,0 5,-2 -7,-5;-695,1wo -4,-3 -5,2 5,2 g,3 -c,-4;-5wn,2o9 -b,3 -2,2 6,-1 7,-4;7tg,8b -5,-2 0,6 4,4 1,-8;cxo,-612 -49,5 49,-5;cw4,-5ys 6b,-k -7u,-i -v,i j,r 1v,-7;-90a,-5q0 -1s,8 3f,h -1n,-p;-chz,-6ew -4r,o 4r,-o;-cdr,-6an -9g,r 9g,-r;-bvl,-66b -4g,i 4g,-i;-bij,-5y8 -3h,j 3h,-j;-71,-5gl 15,-9 -1y,-k -23,10 2w,-7;-2eg,-65o 3o,-d -3o,d;-2ma,-64c -55,h 55,-h;-1l9,-5p9 c,-1o -1w,10 -24,7 3g,17 8,-q;-56u,-64p -3l,1 1g,l 25,-m;-4a9,-4vh 11,-i -3e,-9 2d,r;-4h2,-4rz y,-b -2f,-l -19,7 2q,p;-4of,-4ts 26,-6 -2d,0 -19,3 1g,3;4ek,677 -9,-s -3j,4 3s,o;-5dm,-48k 3g,-4 15,-1w -2g,t -2h,b c,w;45c,z4 17,2 w,-b -a,-7 -e,-3 -e,-9 -15,-4 -c,2 -t,j c,d a,6 b,-1 c,-7;445,1ve -7,-1 -7,4 e,5 8,7 3,-4 -6,-9 -5,-2;4j4,1k6 -8,-1 0,d f,g 9,i 7,-g -c,-a -6,-f -5,-5;426,1vh -2,-1 -2,7 5,3 3,-5 -4,-4;4c3,22s -a,-c -e,-a -a,3 -17,-f -b,1 -2,7 6,-1 15,g 2,5 -2,9 f,-4 g,7 e,2 7,-5 -9,-3;45t,1v6 0,-4 -d,0 -g,3 j,9 a,-8;cc4,-np -3w,2n 3w,-2n;-5mk,-44k 20,-x -1v,-w -h,u -29,s 2l,7;-5oc,3ib -14,-3 b,8 g,4 h,e 5,0 -9,-n;-5op,3in -h,-2 e,a f,2 -c,-a;-4pc,3id -4,-1 -8,8 h,1 -5,-8;-4s0,3nc f,-2 -6,-4 -i,1 8,j 12,l f,1 -8,-8 -a,0 -a,-6 -l,-g -3,-6;-4z7,3p1 -2,-8 -9,-6 -6,0 2,4 0,7 f,3;-4z3,3p8 -c,-5 7,9 4,1 1,-5;-5hb,3m7 -9,-1 2,4 m,a 5,0 -8,-8 -c,-5;-543,3f1 -6,-3 8,c 4,1 -6,-a;-5am,3es -8,-2 1,7 7,-5;-55g,3g4 -e,-5 a,i 5,-2 -1,-b;-59f,3f5 -c,-1 -1,-7 -9,4 0,7 b,a 6,-2 5,-b;8s9,-jq -31,-4 v,q 2j,1 -d,-n;cej,-n3 1q,-3m -1o,1t -2,1t;am8,-2ra 1b,-g -2k,-e -1f,t 2o,1;9ip,q9 1v,52 -3,-2f -1s,-2n;7uj,5s 6,-e -5,-f -c,-7 -d,4 -7,e 1,c 4,5 9,-1 a,7 7,-5;7wp,42 -x,1 -8,3 -6,6 2,7 19,-h;7is,43 m,-t 9,-3 e,-i -5,-y -6,-7 -d,4 -9,n -e,b -6,1 -a,o -m,o h,-1 b,c c,-7;7wd,-f8 -o,c -2,4 4,3 5,0 h,-j;7qy,-8u 4,-f -b,a -2,c -c,c -3,h 2,3 4,1 l,-m 1,-c -4,-6;7qd,-7m -8,-8 -c,0 -1,h -3,4 4,a j,-h 1,-6;7pc,-6i 1,-3 -o,b -7,a 2,b 6,3 7,-4 f,-s;7ng,-4y -9,0 -k,c -r,1a 8,n j,5 6,-3 3,-b a,-i 7,-k e,-j 0,-b -b,-4;7li,-1h -6,-5 -9,5 c,u -b,n a,-2 d,-o -9,-r;7ie,5s -1,-3 -b,b -b,6 5,1 d,-3 5,-c;7fy,6k -c,1 -5,6 -r,h -8,0 -d,5 -9,i 5,2 4,7 9,-3 a,-b a,-4 8,-8 o,-f 4,-f;7cw,g5 -2,-3 -6,2 -6,9 2,2 c,-3 0,-7;4gl,6aj 23,-d -1t,-m -3w,-3 -2w,e 6i,o;480,69c 89,-x -5z,-9 -43,b 1t,v;4wt,6ap -4a,7 4a,-7;4hy,6b0 -g,b 3j,0 -33,-b;v9,62d 2f,-12 -2k,l -1s,1a 1x,-t;5zn,5kt -24,3 1z,v 26,-f -21,-j;5vt,659 3m,-c -2i,-4 -14,g;66b,68l -2x,0 2b,c 1q,-4 -14,-8;72d,69e -4n,3 4n,-3;8b6,611 -3k,1 3k,-1;d20,5da -3u,o 12,j 3a,-d -i,-u;bgs,3hw -4q,-2k 1u,1u 2w,q;7ql,eq -3,-3 -7,1 2,h 3,2 a,-6 -5,-b;7pd,hz 7,-b -4,-5 -6,0 -8,-5 -4,8 -4,3 -1,5 a,-1 a,6;7ou,i4 -5,8 4,b 5,-e -4,-5;7q0,qy -2,-2 -3,3 -5,8 6,0 4,-9;7pz,qn -2,-d -9,-4 -3,6 2,a c,1;7lv,m1 -6,i 7,-5 -1,-d;7ld,ly -1,-7 -4,0 -6,-5 -4,f 4,l 2,3 3,-6 8,-2 -3,-c 1,-7;7l3,p5 -6,-1 2,9 3,1 1,-9;78t,iz -6,-8 -c,p -5,2 0,c 3,4 d,6 4,-3 7,-o -4,-e;78d,kg -9,-a -4,6 1,4 8,5 4,-5;76q,mx 3,-4 -5,1 -6,5 4,8 4,-a;77k,lw -7,0 -6,8 2,5 5,1 5,-7 1,-7;77u,me -6,-4 -2,9 0,6 3,5 4,-1 -2,-5 3,-a;75r,pe -5,-1 -2,3 2,7 5,1 2,-7 -2,-3;74y,tc -3,-4 -a,3 0,o e,b 6,-k -7,-e;75h,vm -4,-2 -6,3 4,4 1,8 5,-5 0,-8;76e,xg 4,-e -b,a 7,4;75k,zq -4,-6 2,g 3,-1 -1,-9;75k,w2 -2,-3 -3,3 -e,x 8,8 7,o b,4 -1,7 -6,6 0,i 4,d -2,b 7,a 5,1c 7,d d,5 2,-e -6,-6 5,-9 -3,-a -3,-6 -6,-3 -6,-c 8,-9 2,-v -6,-9 -7,-1 1,-q -c,-j 5,-c -8,-x;7lq,ug -6,2 5,b 1,-d;7kt,uf 8,-h -4,-4 -3,a -6,6 -8,-1 9,9 4,-3;7kq,rl -6,-5 2,9 8,8 7,0 -1,-4 -a,-8;7ku,vw 0,-2 -3,1 1,a 8,j 2,2 1,-6 -3,-d -6,-b;7lo,x2 -5,0 -1,g 1,2 5,-7 9,-5 -9,-6;7kf,wh 1,-5 -6,6 -1,g 7,-d -1,-4;7lr,wm -2,-k -a,3 -3,b -2,b e,2 3,-7;7km,xr -7,1 -3,7 3,6 5,-1 2,-d;7kf,yf -7,-b -6,7 5,4 8,0;7ld,z0 6,-3 -1,-a -8,-c -6,-1 1,h -3,a 1,7 9,-3 1,-5;7l4,10e -1,-h -5,8 -1,i 7,-9;7j1,195 -3,-1 -6,7 -1,f 7,4 4,-1 2,-6 -3,-i;7n8,l3 2,-c -6,8 1,9 3,-5;7bd,17y -3,-3 -5,3 a,b 1,-4 -3,-7;7ag,18b -7,-a -2,e b,9 5,7 5,6 2,-7 -5,-c -9,-7;789,1fw -c,8 -8,b d,2 c,-2 1,-6 -6,-d;77p,1j9 2,-e -7,6 -2,7 -1,7 8,-6;76d,1jc 1,-9 -4,4 -7,d 1,9 9,-h;78b,1ic n,-d -4,-a -8,-3 -6,3 -3,9 -9,7 7,7;737,1on -3,-8 -2,6 3,c 3,-5 -1,-5;73f,1nr -6,-1 -3,3 0,i 5,1 4,-4 0,-h;717,1pl -b,-6 4,15 8,-f 2,-9 -3,-b;72c,1q6 -5,-3 -4,3 -6,9 5,f a,-o;6zs,1rs 2,-4 -a,5 -2,4 4,3 6,-8;706,1pd -i,-4 -9,2 h,q -3,l -9,8 -6,m a,2 7,-5 7,-h d,-f -4,-x -5,-7;665,qr -6,-1 -5,7 0,4 3,1 2,-6 6,-5;65w,p5 2,-7 -d,9 -2,3 d,-5;-c06,1gt -1b,22 m,1h 2v,-24 -26,-1f;-cuu,45q v,-k -43,-14 38,1o;4aa,-d1 0,-a -c,e -4,4 8,5 8,-d;-5i9,379 -2,-2 -1,5 2,5 3,-3 -2,-5;-5px,328 -c,-f 0,3 f,j -3,-7;-5q3,34k -4,0 4,9 c,4 -1,-6 -b,-7;-4zt,2hp -c,-3 -1,1 9,4 8,8 2,-1 -6,-9;-5fv,36y -s,-5 -4,3 7,1 9,8 5,1 9,-5 2,-3;-5hw,379 -b,-2 4,9 8,9 -1,-g;-5ee,36n -7,-2 -i,4 h,4 2,7 6,-d;-5ui,2pr -k,-7 k,7;-5u3,2rm -2,-2 -7,b 7,-4 2,-5;-5t9,2x9 -5,-2 g,k c,n -3,-c -k,-t;-5tu,2pw -f,-2 f,6 6,t -3,h 1,3 2,-5 3,-g -6,-s -3,-4;-5wi,2o8 6,c i,g 5,2 -t,-u;-7gs,267 -4,0 4,5 o,d 7,1 5,4 -1,-4 -z,-j;-7if,23u -4,-6 1,9 8,j h,q 7,4 -j,-s -a,-o;-7c0,28z -5,-1 q,k 6,0 -r,-j;-7hx,20o -1,-5 -9,m -d,1d -1,s 2,a 4,-14 i,-1s;-6jv,2ac -a,-3 -b,2 c,0 q,a -h,-9;-6a6,2e1 -4,-o -3,h 7,7;-6vv,2bk 1,-4 -c,2 5,3 a,8 -4,-9;-72z,29y -4,-1 -h,8 -1,4 e,3 b,-7 -3,-7;-6ur,2at -2,-3 2,f -4,d 6,-d -2,-c;-5zq,1vd 1,-2 -b,-7 8,-4 7,a 5,-8 4,-r -6,-d -j,1 -1,b -3,2 -4,g -f,i 5,3 7,-1 i,5 4,-4;-5zr,1oz -4,-3 -j,c -2,5 t,-4 -4,-a;-60r,1px -2,-2 -d,5 -9,a c,1 c,-e;-62f,1qn s,-1 7,-8 -b,-1 -o,4 -6,4 6,2;-5yj,1zy -2,-1 -8,b -7,3 f,d 5,x -4,7 -9,6 -i,n -17,5 8,4 x,-4 g,-f a,-6 1,-5 j,-b 3,-k -d,-9 -2,-s -4,-6;-5pq,1r4 2,-1 -6,-4 -h,4 -3,5 -1,8 p,-c;-5qr,1uv -8,-b -4,1 2,e 8,2 2,-6;-5mv,1mv -e,-l -n,-4 -q,0 -2,g 9,3 7,6 a,1 j,-5 9,5 8,b 5,-1 -2,-b;-5q5,1pp -7,-3 2,6 w,o 3,9 -7,6 3,9 a,1 -3,-5 5,-e -f,-i -b,-5 -c,-a;-5wx,1yt h,-c e,-4 l,-j 2,-5 -6,-x 0,-b -f,h b,0 1,c 5,9 -1,9 -l,j -d,3 -c,9 -g,0 7,e 6,-8;-5u6,1t5 -c,2 -i,c -8,1 3,7 z,-m;-5rw,1rm -1,-3 -c,k -p,a 8,3 1,7 -g,u -2,a 9,-c b,-m 5,-i c,-6 9,-9 1,-a;-5t7,1v8 1,-5 -k,-1 9,8 0,5 -8,6 -a,g -f,h 3,4 6,-2 d,-p l,-n;-60c,1ph -d,4 -3,3 5,a 2,-6 8,-3 5,-6 -4,-2;-6bw,21h -3,-2 -7,2 -6,a 8,-9 8,-1;-5zy,1wn 0,-p -u,-h -4,8 -6,4 0,8 -5,-2 -i,7 -7,9 a,1 2,-5 8,6 -6,a c,h 2,a -5,h 5,1 d,-6 6,-6 0,-8 d,-l a,-8;-6al,1wc -6,-1 5,4 2,6 3,-8 -4,-1;-66r,23s 2,-7 -9,h -i,1b p,-1l;-6dc,1nx -t,-d -b,0 -b,3 -b,c 0,3 d,-7 4,2 4,2 -b,k 9,f r,-5 9,-c 7,-k;-6c0,21r -1,-6 -8,l 5,-3 4,-c;-64f,1qy 0,-2 -h,7 -b,9 5,1 n,-f;-621,229 c,-3 17,4 2,-8 -v,-2 -1g,-e -o,j j,-b 9,2 8,6 3,e b,-7;-67a,1xu -k,-j c,k 5,3 6,5 0,7 9,5 -c,-l;-72o,1fw -c,-3 -2,3 r,9 1,-1 -e,-8;-6a1,1hr 3,-2 6,3 f,-1 2,-5 -c,0 -8,-3 -a,1 -1,9 3,1 2,-3;-6pi,1ke -5,-3 -3,b 4,b 5,6 a,1 7,2 0,-3 -i,-p;-5mw,1qb l,-4 8,-6 -3,-4 -b,7 -r,2 3,8 9,-3;-5j2,1og -h,3 -2,5 i,-1 3,-4 -2,-3;-5mk,1nr -d,-5 -1,5 6,5 8,-5;-5jo,1oo -2,-1 -c,9 1,3 8,0 5,-b;-5kx,1op b,-5 7,0 -4,-3 -e,-1 0,9;-6oj,5h9 4x,2 c,1o -3d,10 4j,5 -3t,1w 3v,8 -3c,v 7s,1q 2y,-3 2s,-1m w,-11 -2n,-18 1q,e -v,-1i 31,1i 3h,-1l -c,1b 3a,-h -2i,13 39,h 5r,-v -22,-1z 4l,w -2m,-x 1f,-3 -u,-1a 35,1j -x,-11 2u,-c s,14 3i,-g 16,-s -3x,-15 5g,m -3e,-1q 1p,7 -f,-11 2f,1p 3v,2 29,-s -4q,-18 3k,g -n,-m r,-4 1w,12 2h,-1g -5s,-t 74,-m -6j,-j 3d,-3 -5,-t -40,8 76,-14 -i,-13 1z,l -n,-19 1e,o 1i,-13 1c,z -a,-o 39,-m -2d,-m 4m,-c -1u,-15 4e,n 2a,-14 -3h,-o 1k,-12 -1o,0 -7,-13 -28,l -f,-2k -4z,2b 2n,1k -3t,-w g,k -3p,17 -o,-w -1t,g 1h,-1i -3w,r 1k,-x 2z,-17 16,-1q 3z,-j -q,-c 19,-7 -1f,-d 2j,-s i,-1l -1,-k -g,-2 -10,k 3,-b -7,-7 2,-3 12,-v -k,-4 -q,7 -3,-2 b,-n 0,-5 -6,-2 -1a,o -h,6 -9,-2 -13,k -3,0 5,-a -3,-2 -j,4 -o,n 3,-i -7,-1 -7,9 -k,a -5,6 -g,-1 -w,h -o,1 2,-7 -4,0 -8,3 -2u,u v,-t 15,-t m,-6 o,-2 2,-2 -8,-6 11,-a 13,-l x,-a 11,-u u,-9 -5,-7 -a,-4 7,-d 0,-6 -6,-2 -l,-2 -1b,e -12,6 -q,8 -32,b -1i,e -t,h -h,h -6,3 -k,2 -17,-3 -2g,o g,c -u,-8 -p,9 -1d,t 12,2 -54,2o i,i -28,-f -1p,14 -2,-x -60,-q -3q,17 2f,26 58,-1p -z,1a 69,i -2f,1x 64,31 -4g,3z -1o,-b -17,1d -4u,-11 2c,1o -98,3m -x,-k 1m,-13 -7m,a 1s,-12 -m1,27 -1p,1i 6g,-5 -7i,1c -2,2k 1r,1y 47,1p 79,9 -4c,-2x 19,-2e 3c,-1j -4d,-y;-5d1,6em 8j,-9 -5p,-s df,g 13,-10 5i,-h -km,-2r aq,f -d4,-2y -38,g 19,-v -50,-b 45,-3 -2a,-x -fb,-p 6l,-1a -b9,3 bj,-10 -5j,-l 3f,-i -7u,-12 -1c,-1m -8t,g 12,-g -1k,-g 9v,-n v,-n -u,-i -70,-14 -4t,1j u,-p -5j,k -6,-v -2e,-6 -92,b -9,10 -5,-z -2v,7 7,y 2m,o 4v,c -3d,1n 94,-16 5z,1r -3q,-1b -3s,o 2z,16 -1x,6 d,t -29,-16 -5g,7 22,1n e2,l -7e,2 2b,5 -7w,27 -8,16 7q,-3 90,-1q -6z,1z h1,1j -56,8 54,1c -bh,-25 -bi,-e -3l,l 8r,16 -ca,-1d -42,s br,z -d0,-q -x,e 22,8 -1b,8 5s,k -b9,f ic,u -4d,o 4s,n f3,-1o -8a,1i 40,13 6a,-a -3x,n bj,-11 -34,1b cf,-t -26,j 1r,h 98,-6;-79z,5jd 3k,-17 5,-1d 3x,-1v -23,6 y,-k -2j,-11 6v,-l -2a,-h 24,-15 n,-1p 2p,2r 3g,-19 n,-1a -1i,-6 4,-y 2n,-25 28,u 2f,3b 2a,a -1s,30 81,-g 13,-18 2j,-b -1s,-q 1w,-m -3j,-l 3i,-2n -a,-v -3h,-1o -2g,-m -3p,1u -q,-e 3n,-1t -83,s 23,-14 -45,-26 -b0,1q c9,-2d -33,-2l -5d,-4 -k,-1e -9m,1f 4a,-1a -v,-d 3t,-8 z,-d 4,-5 2,-j -4,-9 -5,-5 -y,-5 -n,-a -a,-2 -1m,6 -x,-4 -3,-2 1,-3 7,-6 z,-7 2,-5 -7,-5 -q,5 -s,-4 -4,-8 -i,-9 0,-3 e,-7 a,-b -x,e -z,5 m,-7 9,-7 -h,-7 5,-6 -5,-3 -s,-3 -2,-2 9,-5 -5,-3 -p,1 9,-9 i,-8 -14,-h -k,-c -3,-4 5,-a -5,-3 -f,-1 4,-9 -2,-7 -18,-1i -6,-6 -b,0 -8,-4 b,-8 -e,-1b 0,-1w -3,-c -5,-6 -9,-2 i,-5 b,-f 9,0 g,-c d,-3 -4,-16 6,8 6,p 9,b y,3 1e,-1 a,-3 8,-o h,-r n,-18 l,-v 6,-f -5,-b -d,-h -j,-c y,c g,1 -6,-8 y,9 2j,i l,2 v,-4 28,-o 2o,-h 12,-k 11,-e k,-d w,-s 8,-4 1k,-b 3g,-v r,-h j,-8 1,-5 -g,-m g,e f,7 1i,-3 1p,5 1y,-a m,2 c,-7 t,-1 j,-8 8,-7 9,-j -k,-19 0,-c 2,-6 g,-e a,-m -5,-l 4,-o -1,-b -a,-a -3,-d 3,-7 o,-f 16,-12 3,-6 -4,-5 -m,-a s,2 8,-4 7,-6 17,-h r,-h b,-d 9,-e 6,-e -n,-d -i,-e 6,1 v,i b,2 r,-5 q,-b 1d,-15 -a,g -q,k -3,7 a,m e,g g,6 4,-1 4,-7 m,-9 e,-q 4,i d,c -p,n 0,5 9,6 6,c d,7 l,m 4,1 -8,5 -3,i -j,h -2,a 5,a -i,i -9,11 -b,p -1,6 7,a a,2 -9,4 -5,5 8,7 -1,2 -n,8 6,2 4,5 -g,5 -6,4 -c,d -c,l -b,7 3f,y 1y,s 1q,11 14,y b,b a,p 3,1h -5,t -8,k -o,12 -r,q -13,m -1a,g -y,i -b,2 -5,8 3,f 5,7 10,u n,a 8,8 -a,a b,8 0,a 2,2 e,0 j,-b 5,1 -e,a 2,4 e,8 -4,d 8,9 -q,4 -4,3 e,6 -n,s 8,8 a,3 -1,2 -l,2 -7,6 d,f 7,2 -s,-2 -d,3 -i,0 z,q a,d -1,n n,c -12,h -d,a -c,s 1,h 6,8 h,7 u,a n,4 1d,-5 2y,-k f,-7 -e,-6 2,-1 19,d w,-5 13,-f 2,2 -8,5 5,3 2l,q 15,-f 16,-j j,0 6,-a -e,-j q,8 s,-9 j,-f -4,-4 -h,-4 4,-1 j,2 f,8 n,-7 3,-3 -1,-2 -d,-4 -a,-9 k,-3 -8,-4 -1,-3 w,-i p,-1 19,-9 i,-2 q,3 c,-5 2,-a 5,-4 a,-2 s,6 9,d c,-1 9,-c 1,-7 -o,-g -b,-k 1,-g b,-b 1,-7 -5,-7 -d,-5 -g,-1 -1y,1 4,-5 29,-4 8,-2 a,-a 5,-e -b,-j -2,-a 3,-5 s,0 5,-4 -a,-c -1,-3 5,-6 -c,-m -c,-5 -d,e -9,-a -t,-7 0,-3 11,-7 1g,j 1l,2 n,-8 9,-8 5,-e 8,-4 2,-8 0,-8 -d,-o -b,-8 -1c,-b -9,-7 q,8 s,3 9,4 c,d b,m 7,7 9,1 d,-f 0,-3 -h,-g 5,1 f,c b,d 6,-g 1,-p b,m 1j,m u,6 b,6 d,i c,6 c,-2 f,-b 5,-5 4,-i 8,e -a,g -2,9 j,3 1,1 -8,6 8,6 e,-1 -2,5 i,-1 1,3 d,0 2,2 -q,7 -6,8 9,0 a,e a,-4 -8,e 1,2 d,1 r,-a 4,1 -d,7 -o,8 -8,b 6,d e,4 o,-7 2,2 -d,6 -1,8 o,y b,8 b,1 l,-7 6,-4 2,-6 -b,-8 -o,-8 4,-1 h,4 s,2 a,-9 1,-c -6,-b h,8 8,-7 5,-b i,-d -m,-a 2,-3 h,-3 2,-3 -2,-4 e,6 a,-1 c,-e -9,-7 -e,-4 -w,-3 3,-2 f,0 13,5 f,-1 3,-1 -9,-3 a,-a -7,-6 n,1 c,-c 6,-9 -n,-c -t,-a -f,-c 7,0 q,e 6,-1 3,-2 -1,-3 t,7 n,2 1,-3 -7,-f -e,-c -p,-7 -k,-c 4,-1 14,d x,2 j,-i i,-1 g,-5 6,-5 -9,-9 6,-a -4,-6 -11,-d -f,1 9,-4 v,0 h,-3 7,-5 -d,-c c,-5 n,-2 u,-h -6,-g 2,-h -g,-2 -1h,4 -v,7 -1,2 8,4 -k,-3 b,-7 r,-6 d,-8 e,-1 b,-5 -g,-2 -b,-6 7,-3 16,-3 9,-3 -s,-7 0,-6 z,-1 6,-h -f,-3 0,-2 q,-4 a,-9 9,-1 h,a 9,-2 0,-5 f,-8 3,-8 8,7 e,-1 -7,-e m,-h -h,-b -9,-h -h,-e 15,i s,2 h,5 7,-4 0,-7 p,-2 -u,-o -a,-d 9,8 w,h h,e q,-5 b,-k b,-b 12,-7 i,4 2,6 o,1 3,-b a,-5 k,-7 f,-1 8,-5 -g,-f -e,-5 -19,-4 -7,-6 -l,-6 -k,-i -t,-2 -c,-7 -1a,-d -w,0 -o,-a -8,-d -q,5 3,-4 r,-c -j,-a -2,-3 6,-2 -a,-5 2,-2 i,4 w,j l,4 u,a 14,o r,a 1k,b f,0 -c,4 -q,-2 -3,6 g,6 25,-7 m,-o 7,-d -b,-7 -s,-b a,-3 9,-b w,k h,7 12,2 b,-e o,-3 f,-c a,-d 0,-5 6,-8 -1,-8 -8,-d 6,-c -4,-e 7,-a -1d,-7 -3,-3 r,0 v,-7 3,-4 -1,-4 -6,-3 -n,3 1,-2 v,-d 2,-5 -2,-5 -x,-l -2o,-1b -b,-2 -l,4 -g,-1 -v,-4 -p,-b -1d,-3 -8,-3 -5,-9 -1g,-13 -m,-a -n,-j -l,-7 -6,-a -k,-7 -1h,-3 -k,3 -f,-4 -x,-1 -17,-a -k,d -27,7 -17,-1 -a,-5 -z,2 -r,6 -v,-5 -y,4 -10,-3 -14,4 -1d,-6 -j,3 -i,-9 -s,2 -8,-1 -p,-e -k,-8 -u,-13 -2,-f -b,-a -1x,-9 -m,-6 6,-5 -w,-9 -9,-5 -4,-7 -q,-b -u,-q -e,-i -i,-e -c,-5 -i,1 -1h,g -1s,9 i,-9 y,-2 1s,-i 9,-7 -e,-r -8,-9 -v,-o -f,-8 -q,-s -15,-m -f,-c -1d,-d -c,2 -f,-8 -h,-5 -6,-7 -16,-k -u,-8 -4,-9 -c,-5 -e,-h -j,-g -o,-3 -j,-f -e,-6 -r,3 v,-a 2,-8 -c,-3 -q,-b -z,-l e,4 u,f m,5 t,g k,2 4,4 6,h l,n 9,f h,9 q,8 n,h q,9 5,7 8,4 l,8 n,2 15,b b,6 g,3 1b,i d,9 h,h f,9 5,9 18,z b,f g,8 1d,w r,9 v,h 1w,n 2o,r 16,8 1u,6 1x,-8 q,-8 v,-j 4,-5 1,-6 -u,3 r,-f -2,-e -9,-d -s,-6 -j,-g -18,-i -m,1 -19,g -f,-9 -11,2 -p,-a 7,-1 k,6 7,-1 f,-7 10,-8 9,-5 9,-g 6,-3 d,2 p,c n,4 -5,-6 i,1 h,-7 -f,-g -6,-k -15,-r d,-5 f,4 l,-3 -8,-h 9,-j 9,-3 4,-g 5,-9 -1,-6 9,-5 2,-7 x,-2 t,-5 9,-6 -n,-9 j,-6 h,-a j,1 f,-6 7,-6 i,3 15,-4 -5,-9 h,1 a,-4 1h,p 3,-2 4,-e b,-5 b,-2 h,5 e,-c 7,-9 0,-4 -i,-7 z,-2 8,-6 -7,-6 -7,3 -c,-2 -3e,-14 -1g,-d -d,0 -e,-7 -g,0 -e,4 5,-e -6,-6 -l,3 -i,e -a,-g -7,a -c,-4 -5,-b 6,-b -5,-4 -5,1 -9,-b -b,-5 -s,-r -n,-e -e,0 -a,-6 -2,-c -8,1 -5,-4 -9,3 -9,-2 -8,3 -f,n -9,3 -6,-8 -9,7 -6,x 9,n n,k -7,1 -l,-e 6,6 h,c u,6 c,8 -n,-6 7,6 24,10 19,e 4,5 -4,3 c,-3 -3,-7 0,-a d,-3 9,-9 -4,d 9,7 y,9 t,1 9,4 -o,3 -u,-1 -i,3 -p,-2 -q,2 -f,-9 -c,4 -4,1 8,b r,f o,l -g,-3 -f,e 4,-e -j,-h -c,-1 -1s,-t -z,-c -6,0 -g,a 8,a -f,-9 7,-7 -x,-g -7,4 -k,-6 -g,-1 -5,8 -g,-1 -4,3 4,-i -3,-5 0,-6 a,-1 2,-4 -k,-g -i,3 -j,-5 -4,-7 -o,0 -7,-d -5,1 -2,-4 -8,-3 -6,a -3,1 -9,2 -d,-7 -8,6 -7,-d -1,-c -8,5 -k,3 a,a -8,1 3,c -9,-8 -b,-6 0,-8 -a,-i -1,-7 -g,-b -c,1 -h,-a -4,8 -3,-9 -3,-1 -3,b -5,-4 -3,-a -7,6 -1,-e -6,5 -b,-3 2,7 -a,-3 -c,-6 -9,-a 7,-4 -w,-s -c,-l -9,-7 -a,-o 9,-g c,0 1,-5 -m,-7 -l,-m u,-a c,-j -4,-5 b,-5 3,-e 9,-4 d,-3 u,a 0,4 -b,g -6,3 -3,-3 -3,4 -1,2 4,1 9,-2 d,-c 4,-f -1,-d -19,-5 -q,-a -1,i -3,1 -r,-h -b,-1 -9,-5 -3,f 5,b -c,-7 -6,8 -6,3 2,-9 -6,-7 -1,-i -8,-7 -p,-5 -g,1 -y,-5 -a,2 -b,-3 -18,0 -a,-6 -1k,-k -15,-r c,v -1,b -9,8 5,-b -1,-n -a,-f -g,-b -7,-c 2,-7 j,-3 5,2 3,-5 1,-7 -c,-1i 1,k -3,-1 -8,-p -8,-c -7,-7 -8,1 2,-6 -4,-a -5,-5 -a,-2 -m,-w -c,-6 -3,1 5,k -f,6 -8,0 -m,d -h,f 0,b a,j 7,4 k,4 8,b -a,-9 -f,-3 -f,-8 -c,-e 2,-g g,-k 2,-j 8,-c d,-f 9,-4 1,-6 -5,-9 -6,-4 c,-1 3,-f -3,-6 0,4 -5,0 -4,-f -6,-2 -d,-i -p,-17 1,-7 -b,-4 -b,-9 -c,-s -7,b 3,e 8,m h,k 6,d -j,2 5,c -d,8 6,9 1,a -b,-7 -1,4 -7,-5 -g,8 -5,8 -3,5 3,b q,0 -2,2 -4,0 -f,e -7,1 -6,-6 4,b d,3 -2,6 -5,3 -9,-3 2,a c,-2 5,9 1,4 -9,-6 -2,d 9,d 8,5 j,1 -c,3 d,a -a,0 1,7 -a,-2 -4,-d -b,-5 -4,6 -3,-c -5,8 -3,-8 -5,-2 -1,-7 -f,4 8,-b 6,-3 1,-6 -5,-4 -9,4 6,-d -4,-k 4,-l b,-g -5,-1 -d,8 -b,h 1,-7 3,-9 n,-i 8,-d -1,-5 -c,8 -v,9 -a,d -2,-a -a,a -1,5 -7,0 -8,-4 -8,1 1,d h,h 3,7 -1,b -2,-b -l,-i -5,-k 8,-6 c,3 6,-1 e,-g 10,-b 8,-8 l,-c -4,-h -4,-4 -f,0 -y,s -b,e -h,6 j,-d 11,-10 p,-a -7,-4 a,-4 1,-d -e,3 1,-9 -6,-3 -9,4 -m,k 2,-6 d,-d s,-h 5,-a -c,-6 -k,f -3,8 -7,0 -v,a -o,1 5,-3 k,-3 8,-4 p,-6 4,-c c,-9 2,-6 9,-1 g,6 o,-4 o,-1w n,-15 -s,19 -8,u -6,9 -4,-j c,-k 5,-g -6,7 -r,a 0,-d -c,4 4,-7 -f,1 -a,-a -8,-1 -c,5 -5,g 0,-r 11,-1 f,4 e,-2 -1,-s 8,3 2,i d,6 4,-1 5,-b 2,-7 -4,-c -w,-r -7,-3 -w,5 -4,b -5,2 -3,0 -3,-8 -a,-2 -u,a 7,-7 11,-d 9,-6 -a,-c -2,-8 -f,-8 -8,2 -l,e a,-d 7,-5 g,-3 s,5 a,-5 -8,-a -8,-6 -j,-3 -2,-4 -14,0 -g,-b -7,2 -5,b 0,-e 3,-6 -11,-p -b,-d -7,-l 1,d -3,a -2,-i -4,-8 -14,1 -h,-5 -q,-f -u,-v -6,-h -4,7 1,9 -5,-8 5,-e -4,-4 -f,-a -h,-4 -3,-9 -i,-c -d,2 4,-8 -5,-6 -8,-5 -l,-4 -d,-8 -l,3 -7,-2 b,-3 6,-6 -1,-7 -a,-6 -3,0 -4,b -6,-6 -9,b 0,-9 b,-e -7,-8 -9,-3 -7,-h -j,-6 4,-9 -d,-9 3,-9 -7,-3 -2,-4 8,-1 -b,-g -9,-2 9,-9 -8,-9 -7,3 -8,-14 6,-g l,-2d z,-22 12,-1k -5,-6 -2,-g 2,-9 b,-s -4,3 -b,p 0,y -2,0 -6,-i -4,c 4,c -8,5 0,a -7,3 9,-12 1g,-39 b,-d 7,-r 1,-o -9,-22 -3,5 -e,-q -7,-t -b,-a -8,0 -i,-7 -c,2 -f,-5 -a,1 -6,9 3,8 4,1 d,-a 3,4 -4,5 -d,6 -c,l -b,f -3,a -k,6 -f,9 -9,h -6,s -9,6 d,k -9,-6 -5,-8 -7,0 -4,f 1,j 6,7 -h,-2 0,-a -b,3 -f,j -i,y -a,a 8,2 l,p 2,9 -4,4 -7,-2 -6,8 -6,2 -4,-2 8,-9 -1,-9 -5,-6 -6,1 -2,-2 -a,e i,1s 1,14 -c,g -1g,14 -15,1c -y,h -r,-4 -7,-8 2,-5 -2,-2 -h,-1 -p,-d -9,1 -e,-6 -t,-4 -6,1 -3,8 0,7 7,-a 2,2 1,4 -5,8 -w,o 5,0 2,3 -5,4 6,a -e,-5 -1,-7 -4,0 -13,g -r,7 l,3 b,-3 -4,6 -9,3 -j,1 -n,-a -1g,-6 8,6 d,3 3,7 -4,7 -7,-7 -5,4 -5,0 -1,-9 -a,-b -k,-5 -2,2 6,5 -1,3 -7,-2 -a,-b -12,-3 l,6 -7,c -7,4 1,b -9,d -c,-w -1k,-2 -l,7 -x,-9 -9,2 -c,-d -f,-5 -11,a -9,8 -i,3 -a,-a -8,-e d,-8 a,-3 i,3 b,7 8,-1 7,5 7,-3 1,-2 -g,-b 8,-8 b,-3 4,2 3,8 6,6 a,-1 5,-n -i,-5 -6,-5 3,-2 -c,-3 -4,-5 4,-8 h,-c x,-8 6,-9 a,-5 0,-6 -9,-4 -5,-8 -8,6 -e,-a 3,9 -9,c -8,6 -a,5 -h,3 -3,9 -6,4 -s,8 2,-6 9,-5 0,-9 -5,-g -b,-8 -9,g -8,4 -l,-3 -9,-c -7,-2 -1i,g 1,3 4,1 9,-1 -9,e -1,a -8,-5 -i,5 -g,j -f,0 -7,9 -d,-4 -b,-a 7,-8 -2,-3 -i,-3 -15,4 -1e,i -1h,-1 -d,-5 -5,9 7,4 4,a -7,3 -a,-h 5,-c -l,-2 -1b,-j -j,-a 1,4 m,d -7,2 -i,-2 5,b -1,9 -9,0 -6,-7 -d,2 3,-h a,-g -p,-k -1,-9 -c,-c -1m,-w -12,-f m,e -10,3 0,-3 -8,-4 -d,d -6,-1 b,-m b,-3 -e,-9 -c,-3 -9,8 -4,-k -3,-2 -5,-4 -4,6 -9,-6 -e,-2 2,-8 b,3 -4,-a -a,-b -8,-3 -d,2 -5,-3 e,-h -9,-p -6,-9 -8,-2 -p,f 8,-h l,-5 0,-c -8,-f 9,-s 3,-k n,-16 6,-1 1,-3 -2,-s -z,-22 -g,-1q -7,-1r -2,-19 1,-11 -b,-w a,-1f i,-u r,-p -a,-t -2,j 5,b -8,4 -d,f -g,r b,-17 4,-6 8,-6 2,-8 u,-1o 2,-8 20,-2d h,-1h h,-e 5,-9 8,-6 8,-f d,-9 -f,4 1,-3 a,-7 j,-6 5,0 -e,8 2,1 e,-6 12,-2 h,-d l,-5 15,-z 4i,z 6,9 r,6 1a,5 a,-8 0,-4 -6,-4 3,-3 1b,1 h,8 -1,a -9,9 3,9 -b,-7 -2,0 3,6 1c,q m,k 5,12 k,m 0,1p 3,f b,u h,b 10,g 2m,d d,4 h,9 b,3 m,0 c,5 2g,-h 6,3 2,3 -2,4 -b,-2 -9,2 q,7 9,-3 d,-d 9,-4 0,-j 5,-8 -9,-r -k,-p -g,-c -k,-s -5,-d 3,-o -2,-4 -5,1 -8,-5 -a,-e 0,-5 5,-4 l,3 -1,-8 -4,-6 -i,-9 0,-9 4,-1 7,7 4,0 1,-3 -9,-o -6,-p -8,-e -c,-13 -l,p 5,l -2,b -4,-1 -d,-b 0,-8 -7,-c -4,-59 -1m,-22 aw,a 51,-2s -1z,-a9 4z,-6l 2u,-c 5f,21 3k,-1b 2w,-36 -d,1s 3k,2g j,38 1p,1e 18,-y q,1j 2b,-2 4r,35 1a,-12 -2a,-1c 10,-2j -1f,-2c 1d,-25 1l,1u -16,3h 4m,1f -1c,16 t,t 11,-1y 3f,-w q,-1v 59,e 34,-1k 3w,17 -1l,e 6q,a -2v,-l h,-1b 5f,-1y -1a,-24 -11,0 w,-j 35,l 3s,-2g x,-15 -j,-2m p,1a 18,-6 23,-1p 5,-1t l,1a 2z,-t 7,q 43,-5 k,-1j v,16 2n,-z 2i,-30 h,t i,-1m 17,3 1e,-5g 24,-1b 6,-1e -3u,-3g -1y,-3l -1w,-i 1z,-4 2x,1t 1e,-2z 30,s -w,-2l 17,22 2e,18 n,22 2d,9 7a,-32 -b,-1f 12,-b -y,-2b 1d,21 4,-y 29,17 5a,-1i 47,6 7r,-5p 4j,-m v,-18 17,-4s -g,-34 -93,-cb -1p,5 -v,-dn -1d,-1j -d,-3o -3a,-4n -4,-24 -2w,-2n -34,m -44,-x -9w,-6k -1h,5 x,-n -z,-1v -5,-6f -90,-9u 42,4o -20,14 2,-1z -1x,-1r -1w,-4w -48,-49 -5m,-o -4k,17 -1p,24 o,3h -w,-53 3r,-2y -l,-1i 1u,-1d -1,-1l -41,-44 -85,-1j -3f,j t,-1l -y,-48 -3f,-r -41,z 8,-3l 16,-w 2m,e -6,-1h -3k,e 1t,-u -2l,-1o -13,-40 -3m,-p -1u,-27 2a,-2o 2l,-f 8,-15 -19,-q 15,-b -4m,-2t -18,-2v -2z,-2 1k,-g -2m,-2f u,-1g -14,-3 2u,-26 -28,f -40,-1e -v,-2z -1y,-2 -20,19 1q,-d 1r,1r -3v,-1p -19,h r,1h 3e,f -3c,7 -1r,-1g -u,m 1l,v -2c,-g -13,1l 47,h b,-18 j,1r -1s,w 1h,-10 -2k,-o -1v,10 p,15 -37,1n 19,w 27,-1m n,t -10,-i -1t,1s 1v,k -x,13 1a,-1 -b,1n -17,-12 3,28 x,c -1b,2 -a,1a 3b,-f -x,1d -1f,-v -17,r 1h,b -z,g w,p -f,13 -3w,9 26,1i -e,s 2j,b k,11 -6,-1u -11,-g 1u,15 -c,-24 c,31 28,3 -1c,z 21,1f -1n,16 1e,5b 10,-d -15,1c 1e,15 -3c,-u -18,1w 21,5a -17,58 18,h 2s,5r 25,6s -q,5n 3i,ey -e,5k 1e,4w -6,4o -l,3x -30,2v -ch,7m -19,25 f,1d -3w,5s -35,7f -3f,55 -3b,2b u,v -14,3n 4b,4u -b,1f -19,-1s -1s,18 3,3b 1q,1a j,3x 3b,16 v,37 26,10 21,3b -18,u f,6k -2x,45 s,x 12,-q -y,11 -3q,1f -2u,-28 19,-1z -2b,-s -m,1w -l,-r -1a,1f -37,-7 -15,1o -w,-j -d,1v -48,33 i,-1u -1j,u -b,3b -5d,51 x,5 -f,14 -2u,-h -7z,29 -8b,6d 11,-q -2i,14 -4h,-25 -j9,7g -5o,4l -j,14 15,k -p,n u,1w -1m,36 -6a,6s -2q,15 f,p -17,-a 3,2i -6o,5e -2y,47 -v,3c -1z,12 -39,y u,-4u 8i,-9l 2j,-6l 3g,-2e -1m,-1n -10,20 -4r,3f -v,3t -79,49 2k,-6 2,23 -4i,3p -50,9u -2w,20 -5y,1k 2,1e -57,6u 5,q 12,-w -o,1h 27,5 -44,-7 -1y,2k -1u,42 t,31 -1b,3r 1j,9h 25,-7 -2d,d n,1w -u,-1 -1l,3z 5d,-o -10,-26 1p,1k -5,-1r -19,-f 14,0 13,2f -u,23 -1u,13 w,p -2z,d 11,f -u,1d -q,-12 -1k,h -10,1a k,19 -k,-10 -2v,-1 -10,9 1i,b -1o,-2 -1,12 -3b,9 t,1a 21,9 -38,-3 15,1x 21,-u -1c,14 i,12 -31,-2x -q,11 v,23 -34,1q 3g,-p -22,r e,v -2v,-1p -25,1b 1z,1f -29,j 2f,2w -1d,-14 3,2b -1g,-36 -1f,15 u,g -s,25 -31,-1g 1l,1s -5c,2o -i,1b 1h,-7 -15,q x,5 -2b,j f,19 -26,-e -1y,2w r,-39 -29,f -p,1t -8,-s -25,p 2m,-1l -1j,-l -8s,3l q,16 m,-y u,n -18,h -2r,-u -2r,15 -7m,-a -23,w l,x -3d,-j -1v,p s,12 -4g,-m e,x -29,-13 u,-f -12,-j 1w,-1 -1b,-1d -2p,c -6i,-2k 1y,1m -29,1 1d,2m 6c,g -2p,t 16,w -9f,-3b 10,-u -48,-2d 22,-13 -dt,-6g -7,-10 -7i,-1x -y,n -52,-26 4k,2z 3x,-b -1,1f 7w,3c -f,1i 16,e -x,n 1z,1z -3u,-1f -v,n 16,d -21,-1 -e,-1l -3x,1t -4y,-15 1e,1b -y,4 f,18 -1n,1x 1b,14 -21,-15 b,-s -3q,-i -41,21 1k,z 2z,-u v,h -1d,9 w,5 -48,3 o,i -1y,-1 -1o,1j 3x,2d z,20 34,-h 6k,1p -6,1n -1e,i 1o,11 -52,-16 -9j,k -27,1m 25,d -5d,11 a3,2l 2a,-2 -13,-z x,-e 7e,b -3o,24 25,-1d 3s,-4 -4j,s e,w -51,8 -1n,1f -7f,23 1m,1h 6i,f 5j,3l 4w,q q,-v 1b,o -1x,c 14,f 4x,7 40,1j 2h,-t -13,-s 28,q 7z,-p -h,-k 1h,-k o8,-x m4,-40 -1t,17 46,1l 1h,-h -u,-q cw,2e -8r,-2d -21,-16 s,-9 3r,1w 2a,-m 2d,1f 3j,3 39,1f -v,v 6v,-3e 2o,28 18,-1a -m,-x 6b,1a jo,-2p 2v,-19 -39,-r -u,-n u,-8 e2,h 5s,-21 -1f,-h 3g,-1x -1d,1k 1n,-8 -28,2m 65,25 -6z,-18 -1a,f 15,v 5z,v 4n,-2e 61,-w 9g,-1 1f,8 -m,q 3a,-19 o,o -2q,6 -1a,18 2a,h 3w,-m -t,-r 23,l -14,-22 2n,-1e -2s,3 1r,-16 -p,w 26,w -13,1c j,s 5l,1o -14,12 -23,-k z,1f 2a,6 -7a,1a -1d,1e 1t,10 -1b,-1 -h,19 2p,l -v,n 1v,x 2h,-d;-689,42j -s,1 -2r,p -4,4 e,c 1l,5 j,-1 11,-t 6,-9 -2,-8;-5oi,58a -2n,5 -g,m z,4 2k,-a -g,-l;-60c,4wb 9,-4 9,0 g,-e 1,-6 -d,-6 -s,-6 -w,d -s,i 3,3 s,4 z,-2;-6bs,4uw 4,-3 0,-a -7,-a -9,-8 -19,-p -19,-j -10,3 -w,-8 -3,a -h,e 0,8 g,9 10,x 9,2 x,-5 p,7 p,0 n,4 n,-2;-64y,4td 7,-3 i,-d 2,-6 -5,-g -13,-16 -a,-2 -k,b -p,c -2,n 4,a v,o 13,2;-82g,5ya -2r,l -1g,11 1c,2 2v,-1o;-7d9,603 63,-5 -p,-r -6s,1 -k,m 1y,9;-7mf,666 -9,-q -3a,i 3j,8;-6xj,5yn -3o,c v,r 2t,-13;-77u,5sf -3,-10 -2p,-3 -55,10 47,1r 3q,-1o;-8h2,62h 17,-v -5x,-6 -4j,d 99,o;-94p,5ty -2y,4 2t,y 2g,c -2b,-1e;-84h,5mk -4m,1n 40,q 2o,-n -22,-1q;-7ps,5pf 7v,-d -1a,-w 10,-b -37,-19 5h,-13 -z,-n j,-1d -4r,2 c,-15 -2u,-5 -9p,3v 1f,u 2l,-10 36,j -15,t 20,1 -4q,s 2s,-4 -18,y 2o,g;-6jw,51a 16,k 6t,-2a 11,-17 -l,-j 4j,-m -1x,-w -a,-2 -d,2 -6o,1m -2x,-23 -x,-b -s,-6 -f,-2 -b,2 -7,d -k,17 -3y,-3 2m,1b 18,4p 1l,-3 w,-1i;-5u7,59s 1n,-f -c,-1z -4m,-m -19,19 i,q 42,11;-64y,5ol 6h,-f 34,-1q -9h,-c -3s,2j 3o,-2;-7je,5wf h,-10 -10,-z 1j,-y -1i,0 m,-r -x,-a -68,-4 -1c,14 48,t -9g,-j 1t,11 2p,-8 -39,1c z,h 5c,-1h -o,k 1l,3 -3l,11 8p,-5;-7zb,64c 2d,-18 2g,k 5t,-1e -o,-e 1x,-1m -5y,y -9y,k 47,y -49,7 f,m -2a,3 d,o 5l,2;-739,69d 8f,-2o 3b,k -p,-r 2m,-l -w,-v 6a,-u -76,-1o -16,w -l,-x r,-d -24,4 -8,-13 -3e,16 1j,-18 -34,-2 -9w,2a 7z,14 -ak,-8 -1k,o 3i,l -42,-7 -2j,1b 6z,6 -5x,c 2c,5 -1o,i m,h 5k,-g -4e,s 66,q -2h,o 6d,-l;-79x,5xn 2y,-e -u,-w 66,n 5m,-12 -5w,-8 6x,-25 89,-5 5m,16 a1,-j 29,-11 -2f,-n 2q,-b -2n,-2 9,-w -7s,5 -1a,r -1,-v -2i,-8 -js,f -2c,1o l,1n -2j,1e -62,-9 -4h,1c 2v,x 4c,-g;-7f9,625 3l,-e -15,-h o,-n -5a,-i -1v,s 20,6 -33,i -s,18 5w,-o;-8iu,60y 2c,-3 -3g,-o 1u,-u -5i,-j -2r,j -5,11 7o,k;-8wz,5yw -26,-m 1g,-k -18,-4 h,-p -3x,-12 -1h,i o,x -16,-2 -27,-1p -1n,i 4,-z -8b,-3 -11,i 1c,q 99,2j 9u,6;-8ct,5va 3u,-12 12,11 2k,-c -p,-22 -32,-p -57,d -bn,-1v -3l,v 8y,1j -7a,-j o,z -1i,1 -43,-x -5w,h 6u,15 -5m,-3 61,p -4m,3 57,o -28,r i1,-2l -26,16 18,i -2g,t 44,16 1i,-24;-76t,5q0 7t,-t -4w,-34 -5t,1 1w,-q -1f,-1b -37,0 -19,4k 6v,1d;-7io,5dg 5z,-2b -3n,-z -6f,1b -1t,c 48,15 -k,w 28,-e;-8u4,5ln 4x,14 44,-s -14,-15 42,10 -19,z 1t,-3 3h,-17 2n,-2k 1f,r -2m,3h 4w,5 2z,-15 2v,-3d -d,-1g 9n,-2n 6,-17 -3i,g -3b,-h 14,-o 3g,-p -32,-10 -65,a -4c,1g -7t,-24 -a6,-j -1k,1y -7u,o -1w,1q fg,q -5x,12 -an,-6 -1w,14 89,1a -7c,-a -t,8 1d,j -3h,a 26,1e -g,r 50,1h 6b,r p,-11 -1b,-11;-98m,5pv 67,c 5q,-27 -9r,-24 -3e,-1b -18,-1y -6v,-16 -2k,1n -53,u 5o,4z -2i,1m 8w,j 4w,-17;-4bz,3lw -9,1 6,4 4,-1 -1,-4;-64i,40b -e,0 -d,6 v,9 7,-1 -b,-e;-62z,4by -8,-1 0,4 f,p 9,2 1,-c -5,-b -c,-7;-63a,4cb -e,-k -9,-j -6,0 -4,4 d,m 0,4 -4,3 -r,-v -g,-2 -f,-7 r,v -8,0 -x,-p -9,2 -1,4 15,v b,g 1,c 1,2 2,-3 -4,-k -8,-c a,2 c,h 7,m f,-8 4,-7 c,-3 2,-8 3,-2 -3,-5;-65v,4dp -2,-1 -5,2 0,5 4,4 7,-3 -4,-7;-65g,4fs -5,-1 -4,-7 -3,4 2,6 5,6 4,0 1,-8;-666,4c5 -b,0 3,8 p,9 d,2 a,7 -5,-8 -6,-6 -t,-c;-671,4lm -4,1 3,4 9,5 4,-1 -1,-3 -b,-6;-662,442 0,-2 -7,0 -6,4 2,4 8,-1 3,-5;-66e,4m1 -b,-1 d,b e,-2 -g,-8;-64w,4de -6,-2 3,9 -3,5 3,2 7,-9 -4,-5;-7kz,5p7 -1y,c 3j,c -1l,-o;-5pk,4ty -p,0 -p,5 -d,4 6,2 1j,-7 2,-4;-625,4op -e,-1 6,5 l,4 g,1 -4,-4 -p,-5;-5x0,4w3 -o,2 -18,i 1w,-k;-502,4ts v,-1 9,-6 -6,-7 -7,-3 -t,2 -c,5 c,3 -1,5 3,2;-59j,4nc -e,1 3,b k,k 5,3 b,-2 g,-c -2,-6 -h,-9 -m,-6;-5fe,4tr -k,0 -n,5 -7,5 -1,6 -e,8 -f,3 -8,5 9,1 1a,-7 n,-8 h,-f -7,-3;-503,4qh -5,-1 -7,5 -18,f -4,9 u,4 y,-3 c,-7 -3,-c -d,-a;-64n,5dv -3r,-b 3r,b;-50n,4rw 7,-1 b,-9 -5,-5 -r,7 -6,6 0,4 6,4 a,-1 4,-5;-76g,4rs -4,0 -c,8 c,1 9,-4 -5,-5;-7vz,5v6 -4w,-9 -10,p 3h,d 2f,-t;-80y,5wq 2r,-f -3g,-a -w,s 1l,-3;-7uh,5zu -26,h 2b,2 1s,-f -1x,-4;-818,5sg -25,b 29,r 18,-q -1c,-c;-4a2,3z6 -c,-f -19,-6 -1,-7 4,-6 g,1 4,-4 0,-e -7,-c -n,-f -4,-b -v,-r -3,-b -m,-l -5,-9 0,-9 -a,-c 4,-5 -1,-a w,q d,6 c,g 7,3 6,-6 -4,-c n,8 g,-6 r,2 -8,-9 -1a,-j -a,-8 g,6 b,-1 -2,-9 -k,-d r,6 e,-7 u,5 3,-c 7,4 0,a 5,0 3,-a -6,-e -8,-a -1,-9 a,4 1,8 6,4 g,6 0,-4 4,1 q,c m,e 3,0 2,-k d,9 10,2 y,-c 5,-6 0,-c -j,-a -8,-c -w,-d v,2 -b,-7 -1,-3 r,-3 -1,-2 -8,-d -w,-e v,6 6,5 9,1 a,-3 e,8 j,2 i,8 2,-9 -2,-5 -9,-c -k,-4 -7,-7 -l,-8 5,-4 2,-6 -3,-2 -u,-7 n,0 -6,-a -g,-d a,-e g,1 w,y 10,f 4,-2 1,-4 -d,-b -f,-p -2,-8 0,-e 5,-6 p,h 9,f 7,-2 6,-k -2,-8 -o,-11 2,-5 0,-8 -7,-f -f,-g -a,0 -b,6 -l,-9 -6,1 -3,4 4,s -3,5 3,c -2,2 -15,-v -6,-2 -6,2 -5,4 3,9 u,1b -5,7 -9,p -k,a -u,-1a -7,-3 9,i -i,-e -l,-3 -n,-l -5,-c -i,-e -l,0 -q,-4 -g,6 0,4 3,5 8,5 z,9 d,a h,j w,c 9,9 -h,-4 -d,4 -t,0 -7,-g -e,-4 -s,7 -r,-3 q,9 1,n -g,-6 -a,3 -a,-c -4,-1 -1f,-9 -1y,6 -j,0 -r,4 -14,1 -1,5 -r,-a -1f,-6 -a,3 -a,e -4,f 9,b v,g 10,p r,b -13,2 -19,-2 0,4 x,j -7,-a 7,-4 d,-1 l,14 9,8 m,-2 e,-7 6,0 -b,9 5,a 7,5 -l,3 -3,4 1,9 a,b 9,4 h,-7 6,2 -b,b -3,a 1e,29 a,a f,1 -8,3 -4,5 p,g 5,8 -4,7 m,c 7,f 7,5 1t,o d,-1 3,-5 i,-4 3,4 -4,5 3,2 f,2 7,-4 -1,-2;-4aa,3ww -9,0 3,6 d,2 -7,-8;-47j,3tr -o,-9 -7,8 0,2 7,-1 6,-3 h,7 2,-1 -1,-3;-49s,405 -6,1 7,8 8,2 -2,-7 -7,-4;-469,3u6 b,-8 -t,-7 -2,7 3,6 6,-3 6,6 5,-1;-4cb,3m4 -8,-5 -4,3 6,a -5,h 9,-2 1,-4 -3,-8 5,-9 -1,-2;-46n,3ns -a,-3 a,g a,8 -a,-l;-4pf,4bo 1,-3 -l,4 3,7 7,2 d,-4 1,-2 -4,-4;-4ri,4fv 8,-3 2,-a -g,0 -i,8 -3,6 g,2 b,-3;-5c4,4k0 -6,-7 -d,-1 3,7 -1,9 e,3 3,-b;-4yx,4np -3,-7 -u,8 -7,3 -2,9 i,1 o,-e;5ld,-ki -6,-5 -2,a -6,7 8,-4 2,-a 2,3 -2,f 4,-4 0,-c;1t4,5gq -3j,-q 3j,q;1hh,5en y,-a -29,-13 -1j,a 2u,13;17s,5ag -20,-s -26,-2 37,10 1c,1u -d,-20;-3gn,6c0 -6o,1m 6j,-i 5,-14;-1cx,65r -3v,b 3v,-b;-1e0,5th 1p,-11 -3k,-4 -j,w 2e,9;-2b7,6g4 bj,-u -hb,-s j7,i 9j,-1c -ms,-1r fk,-z 87,11 b,-1b -59,-2a 9p,2e 62,-o 8x,15 7t,-z -et,-2h 2a,-e -1j,-i -a6,-o 38,-2b -5y,-1g -1o,-2n 68,1 -2p,-r 5m,-j a,-y -bv,-m 6z,-1c 1n,-1a -1,-1m -7j,-6 3g,-5 d,-17 2f,y 1y,-17 -3s,-15 -3m,a 1,x -12,-r j,-v 4w,-e -e,-10 -54,-m -8t,1m 21,-y -6w,-7 21,-j -2u,-b 9j,r 5t,-1d -p,-28 -4y,12 -1k,1i -5n,-w 55,i g,-w -1b,-n 8s,-1p -1g,-10 21,a n,-2n -2e,-7 -6,14 -p,-16 -1s,1 -3f,25 -6t,15 3j,-19 -7e,-j x,-t -2s,-q 6t,2 -24,-1b 55,10 90,-w -bn,-3r -ci,-1q -3r,12 h,-19 -6v,-4c -3g,1 o,-u -5x,-1j -o,c 20,1n -2f,9 14,-d -25,-p w,-u -5h,-f 1g,-r -40,-q 2j,-1j -3w,-i 2o,-h 7,-14 -2c,-1v -27,f 1i,-o -r,-n -2v,-2 27,-f 4,-1z -1c,-e o,-a -1x,-32 -2i,5 26,-o -g,-14 -5q,r 1s,19 -3n,-4 i,1p -5z,-1e -m,9 3,5 18,e -12,0 -o,1 1,d -5,3 -6,5 -b,3 -w,3 -d,o -o,7 7,4 3,6 -c,6 -7,e y,f l,4 -t,3 -8,-1 -f,-9 -r,-1 -4,2 -1,d c,8 -14,9 -11,f 6,b 1,a -5,4 n,i s,f -u,-7 -p,-f -5,-1 -b,c -v,f -12,z -10,1l 3l,k -41,-1 2v,1c 1v,-n -b,p -2c,1e o,-14 -3c,-1m -1q,33 41,19 -42,-w -1t,d -j,1a 60,2b -6f,-22 c,1f 2v,n -45,q 3d,1p 5q,-m -4u,v -3v,-t 1n,1u 4p,-9 p,u -61,-c 25,15 4m,-3 -u,6 g,13 27,4 -26,4 27,28 -5h,5 -6b,1s ap,-u -31,1p 23,-1 -5j,i 3f,1e -4m,-a t,n -1e,1j -s,-4 19,-1b -1c,-13 -4j,9 23,2b -22,-k t,h -v,a 2e,16 -2l,e 12,w -29,n q,k -13,11 -2s,-1 2p,15 -6f,2a w,g -r,i -d9,1u -dz,-q -38,v 3t,p -8h,16 d9,l 8,t -a7,-2 -1m,h 18,c -6v,p -9,v in,21 4z,2p -7e,-2 -10,e l,j 6w,1n 44,-b 4,w 4b,-8 o,1q 25,h al,-1k -7c,1t d3,y 2g,-j b,-1f 1g,m 2,19 9o,-14 -3w,1a 2i,9 er,-1x 14,1x -3f,s bn,0 -dc,v g5,r 65,-x l,g -29,l 2v,d ll,6;-5lu,1jo 4,-2 -2,-3 -q,4 -6,3 b,3 j,-5;-cph,-6hr 1p,k -ac,g -hw,2s 154,-23 gs,2n 13,e -4r,1f 24,o -8j,12 or,16 -6u,1j 6y,1d -mb,34 52,1c -9w,j -1t,t t,1q 9g,3 e5,-1v 4d,y -1y,i s,h 81,-12 -7,22 -av,12 3q,r 80,-v -2m,v 13,l a6,14 42,-q -z,k 49,y 8g,5 3l,1b 12e,-6 hk,q 1o,1n 33,-j -o,-s 16,-8 -26,-1h 6p,j -b,1g 1r,8 2n,-z -35,-1w mw,c 5s,-w 6w,n -5b,w z,z -35,3 -4b,2c av,4 -b6,x -1a,1a q,a xv,-1o 5y,1s 1m,-b -m,-18 7a,4 a2,-1v 2f,c d,1d 2c,-g -a,1b 4m,-1l 5d,5 -k,-12 mv,21 37,r 2c,23 -58,7e 4u,r -16,u 1z,3m -2f,2 6,17 2r,-i -1,1o 5k,21 -e,l 2b,m -p,p v,p 1y,-b 64,2z 9n,2c 1j,-14 -3y,-d -27,-1b q,-t -39,9 -5w,-2c w,-u -1h,-z 4n,-1 -15,-15 -4l,a 5,-1b -34,17 -x,-11 x,-m -2m,6 -d,-1e -1w,-7 -e,-23 29,0 -1q,-l 19,-7 -g,-l 67,i -2a,-r 4z,-3x -16,-o 2g,-d -1a,-15 2s,-y -2s,-16 2k,-g -3e,-k 4a,-5 -1,-10 -1k,-h 3p,-17 -5p,-c 3e,-1k -2x,-w 28,-9 -28,-h 2y,5 -n,-o -3f,4 13,-y -1g,-h -29,r -22,-x 1x,-e -2x,-e 2k,-g -j1,-3e -je,4 40,-25 80,-t -5e,-1d -it,x bj,-1n -18,-v -6q,-7 -9p,2c 1j,-16 -10,-l 7i,-2h cz,b j,-o -1h,-r -8m,-a 91,-a 3p,-24 c7,n np,-2t -9m,-9 44,-e -5a,-4 x,-11 dl,0 -5c,-p 48,-1a -l,-15 5b,-6 fe,3i lg,p l,-l -1b,-t 21,-4 5w,m 68,2p 7e,16 4c,-i lc,2g gk,m -hq,10 -1y,1c -9v,1 -5o,y 6,u 5u,2w ea,2y tk,2m -19,j 3n,2e 4x,-3 32,1b -4l,3 s,f -1e,x dq,2u 1d,1t -3q,11 48,-g 27,16 -n,j 4i,-21 2m,c -4,1z 52,d y,-f -1h,-1b e1,6 1h,-18 6t,1z k3,2a 74,-1n 3t,20 e1,-1d 2h,x 14,-1z 4m,8 1s,1m 3j,-1j 2w,14 22,-1c 4u,-d h0,2u 11,12 -z,23 2a,k 21,-3 -12,-14 26,1 25,-1n 6r,-5 32,-18 3o,3t h7,3a g,z 52,-20 2c,24 -23,j 5s,-f -m,23 9a,1m 99,-1p -2e,-g y,-n -1w,-y 10,-6 43,p 4i,-1b sn,-s 16,-1y -19,-s a,-1d -20,-e h,-1e -51,-14 5i,-g -7n,-7i 2a,-h 32,26 7y,2i 1d,2a 4b,2n 6f,0 a6,4t b5,1g 3a,1c l3,1p ka,-e 96,26 iv,-2w 41,2b 63,s 71,-2p -4g,-1v h4,1b -2y,-14 iq,2s 4n,-1w 40,-5 4g,2h 7y,d 2o,-14 2n,z na,-23 2h,-q -1s,-20 5k,o 33,-23 ap,1 z,-1a 4z,-4 2b,1i 4h,-1y bu,-1e 6p,-48 3,1z c9,-x 9t,-2p r,l 17,-19 -2b,-o 2,-1d -4i,m 3w,-z -28,-1b -76,q 3i,-19 -5i,-1c -2k,1b -3,-1r 1r,-1h -5l,i -2r,-2e -46,-9 5b,-1g -12,-u 12,-v -11,-1e 5h,-2k -18,-y 40,i 4r,-1l -ch,-t -2p,10 s,-1d -30,-2 -2h,-1i 11,-a -19,-h 1u,-f -5k,-y 5s,-a j,-s -1l,-6 1a,-c -p,-17 8p,-26 -6g,-11 9n,e aq,-20 -2m,-g 18,-d vz,-2j;5m6,v4 1,6 -1,-6;5mz,mz -3,-1 4,6 -1,-5;5ny,8z -4,2 2,4 4,-2 -2,-4;5o7,bl -4,0 3,6 3,1 -2,-7;-6ov,1n0 0,-4 -4,8 4,-4;47b,1vw -4,-2 -a,5 7,4 7,-7;-6b6,1w6 -3,2 4,2 3,0 0,-3 -4,-1",no=[{lat:11,lon:77,size:28,gap:.24,count:117,bits:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAMAAAAAAAAAAAAAAAAA/AEAAAAAAAAAAAAAAACAfwAAAAAAAAAAAAAAAADwDwAAAAAAAAAAAAAAAAD+AQAAAAAAAAAAAAAAAMA/AAAAAAAAAAAAAAAAAPwHAAAAAAAAAAAAAAAAgH8AAAAAAAAAAAAAAAAA8A8AAAAAAAAAAAAAAMAD/AAAAAAAAAAAAAAAAPyADwAAAAAAAAAAAAAAgB/wAQAAAAAAAAAAAAAA+AMeAAAAAAAAAAAAAACA/4sDAAAAAAAAAAAAAADwfzAAAAAAAAAAAAAAAAD+DwMAAAAAAAAAAAAAAMD/AwAAAAAAAAAAAAAAAPx/AAAAAAAAAAAAAAAAgP9/AAAAAAAAAAAAAAAA8P8PAAAAAAAAAAAAAAAA//8BAAAAAAAAAAAAAADg/z8AAAAAAAAAAAAAAAD+/wMAAAAAAAAAAAAAAMD/fwAAAAAAAAAAAAAAAPz/HwAAAAAAAAAAAAAAwP//AwAAAAAAAAAAAAAA+P//AAAAAAAAAAAAAACA//8fAAAAAAAAAAAAAADw//8DAAAAAAAAAAAAAAD+//8AAAAAAAAAAAAAAOD//x8AAAAAAAAAAAAAAPz//wMAAAAAAAAAAAAAgP//PwAAAAAAAAAAAAAA+P//BwAAAAAAAAAAAAAA////AAAAAAAAAAAAAADg//8fAAAAAAAAAAAAAAD+//8DAAAAAAAAAAAAAOD//38AAAAAAAAAAAAAAPz//w8AAAAAAAAAAAAAgP///wEAAAAAAAAAAAAA+P//fwAAAAAAAAAAAACA////fwAAAAAAAAAAAADw////DwAAAAAAAAAAAAD+////HwAAAAAAAAAAAOD/////BwAAAAAAAAAAAPz/////AAAAAAAAAAAAgP////8/AAAAAAAAAAAA8P////8PAAAAAAAAAAAA/v////8HAAAAAAAAAADg//////8BAAAAAAAAAAD8/////38AAAAAAAAAAID//////z8AAAAAAAAAAPD//////w8AAAAAAAAAAP7//////wEAAAAAAAAA4P//////fwAAAAAAAAAA+P//////HwAAAAAAAACA////////DwAAAAAAAADw////////BgAAAAAAAAD+////////AQAAAAAAAMD/////////AAAAAAAAAPD///////8/AAAAAACAAf7///////8HAAAAAAD44f////////8AAAAAAIB//P///////x8AAAAAAPif/////////wcAAAAAgP/7/////////7cAAAAA/H/+//////////cCAACA/8///////////98BAADA/////////////18AAADA/////////////wcAAMD7////////////fwEAAP7/////////////LwAA4P//////////////BAAA/v//////////////AADw//////////////8fAAD///////////////8DAPD//////////////38AAP7//////////////w8A8P///////////////wE="},{lat:41,lon:-75,size:30,gap:.25,count:120,bits:"AAAAAPwACAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP4AAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAgP8AAAAAAAAAAAAAAAAAwP8AAAAAAAAAAAAAAAAAwH8AAAAAAAAAAAAAAAAAoH8AAAAAAAAAAAAAAAAA4D8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAAAAAAwD8AAAAAAAAAAAAAAAAAwB8AAAAAAAAAAAAADAAA8B8AAAAAAAAAAAAAAwAA+A8AAAAAAAAAAAAAAwAY/A8AAAAAAAAAAAAABQB8/gcAAAAAAAAAAAAAhgD+/wcAAAAAAAAAAAAA/+7//wcAAAAAAAAAAAAA/////wMAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////wcAAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////w8AAAAAAAAAAAAA/////x8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA/////z8AAAAAAAAAAAAA//////8BAAAAAAAAAAAA//////8DAAAAAAAAAAAA//////8HAAAAAAAAAAAA//////8PAAAAAAAAAAAA//////8fAAAAAAAAAAAA////////AQAAAAAAAAAA////////AQAAAAAAAAAA////////BwAAAAAAAAAA////////PwAAAAAAAAAA////////HwAAAAAAAAAA////////PwAAAAAAAAAA////////7wEAAAAAAAAA/////////wYAAAAAAAAA////////PwAAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA/////////wEAAAAAAAAA////////PwAAAAAAAAAA////////PwAAAAAAAAAA////////fwIAAAAAAAAA////////fwIAAAAAAAAA////////fwYAAAAAAAAA////////Xw4AAAAAAAAA////////9w8AAAAAAAAA////////Pw8AAAAAAAAA////////vwcAAAAAAAAA////////fzcAAAAAAAAA/////////34AAAAAAAAA//////////8AAAAAAAAA//////////8AAAAAAAAA//////////8BAAAAAAAA/////////38AAAAAAAAA//////////8eAAAAAAAA///////////DAAAAAAAA//////////8fAAAAAAAA////////////DwAAAAAA////////////fwEAAAAA////////////PwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////HwAAAAAA////////////PwAAAAAA////////////fwAAAAAA/////////////wAADgAA/////////////w8APwAA/////////////w8AfwAA/////////////38BfgIA//////////////8P/B8A//////////////8P8P8A/////////3//////Af4P/////////3/+////7/8X////////////////vx/J/////////////////2HY///////////f////P3y4////////////////PwVw////////////////nwBg////////////3///HwFA////////////v///DwAB////////////f/7/HwAC//////////////3/GwAA//////////////n/QAAA//////////////L/PwAA/////////////4f/fwAA/////////////w/+fwAA/////////////z/wfwAA//////////////8ABPAB//////////////8HAHwA//////////////8PAA8A//////////////8fAAAA////////////////AAj////////////////////////////////////////////////////////////////////8/////////////////3/M/////////////////z/g/////////////////w/k/////////////////wGA/////////////////wPA/////////////////yHg////////////////fx7g/////////////////wDg/////////////////wDw/////////////////wDw/////////////////wDw////////////////fwD4////////////////fwD8/////////////////wD4////////////////fwDA////////////////BwAA/v////////9///8DAAAA+P///////////38AAAAA8P////////9/"}]});function Rr(i){return new Ma({color:0,emissive:16777215,emissiveIntensity:i})}var Fc,pp=Ne(()=>{en();Fc=class extends Ii{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new jn;t.deleteAttribute("uv");let e=new rn({side:qe}),n=new rn,s=new Ra(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ce(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new xs(t,n,6),o=new Ze;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Ce(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ce(t,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Ce(t,Rr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ce(t,Rr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ce(t,Rr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ce(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}}});function Yn(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;io.copy(t),io[n]=0,io.normalize();let c=.5*a/(a+o),h=1-io.angleTo(i)/l;return Math.sign(io[e])===1?h*c:o/(a+o)+c+c*(1-h)}var io,os,mp=Ne(()=>{en();io=new I;os=class i extends jn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new I,c=new I,h=new I(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,_=new I,g=.5/a;for(let m=0,x=0;m<u.length;m+=3,x+=2)switch(l.fromArray(u,m),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),u[m+0]=h.x*Math.sign(l.x)+c.x*r,u[m+1]=h.y*Math.sign(l.y)+c.y*r,u[m+2]=h.z*Math.sign(l.z)+c.z*r,d[m+0]=c.x,d[m+1]=c.y,d[m+2]=c.z,Math.floor(m/p)){case 0:_.set(1,0,0),f[x+0]=Yn(_,c,"z","y",r,n),f[x+1]=1-Yn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),f[x+0]=1-Yn(_,c,"z","y",r,n),f[x+1]=1-Yn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),f[x+0]=1-Yn(_,c,"x","z",r,t),f[x+1]=Yn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),f[x+0]=1-Yn(_,c,"x","z",r,t),f[x+1]=1-Yn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),f[x+0]=1-Yn(_,c,"x","y",r,t),f[x+1]=1-Yn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),f[x+0]=Yn(_,c,"x","y",r,t),f[x+1]=1-Yn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}}});function Ap(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Te;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=gp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let p=gp(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function gp(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?En:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new gn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Tx,US,_p=Ne(()=>{en();Tx=new Float64Array(1),US=new Int32Array(Tx.buffer)});function ro(i,t,e,n=1){bu.subVectors(e,t);let s=bu.length();i.position.addVectors(t,e).multiplyScalar(.5),i.quaternion.setFromUnitVectors(Ru,bu.divideScalar(s||1)),i.scale.set(n,s,n)}function bp(i,t,e,n,s){let r=t.clone().sub(i),a=Si(r.length(),.05,(e+n)*.998);r.normalize(),t.copy(i).addScaledVector(r,a);let o=(e*e-n*n+a*a)/(2*a),l=s.clone().addScaledVector(r,-s.dot(r)).normalize();return i.clone().addScaledVector(r,o).addScaledVector(l,Math.sqrt(Math.max(0,e*e-o*o)))}function Px(i,t){let e=i[i.length-1][0];t%=e;let n=0;for(;n<i.length-2&&i[n+1][0]<=t;)n++;let s=so(Si((t-i[n][0])/(i[n+1][0]-i[n][0]),0,1)),r={};for(let a in zn){let o=i[n][1][a]||zn[a],l=i[n+1][1][a]||zn[a];r[a]=o.map((c,h)=>c+(l[h]-c)*s)}return r}function Op(i,{person:t=!0,long:e=!0}={}){let n=t?36:10,[s,r]=Lp[i].map(w=>hn(w)),a=new Le,o=new Le,l=new Le,c=new Le;a.add(o),o.add(l,c);let h=new Sn(1,n,t?24:7),u=new Nn(1,1,1,n),d=(w,D)=>new Nn(w,D,1,n),f=i==="dance"||i==="play",p=(t?ai:ai.filter((w,D)=>D%6===0)).map(w=>new ct(w.x,w.y));if(Zt(l,new dr(p,n,Math.PI),t?hn("#ffffff",{map:Jx(i),side:Mn}):s,[0,0,0],[1,1,.72]),Zt(l,h,r,[0,-.02,0],[.152,.1,.108]),Zt(l,u,Ps,[0,.54,0],[.046,.13,.046]),Zt(c,h,Ps,[0,0,0],[.15,.18,.15]),t)Zt(c,new Sn(1.004,40,32,Math.PI/2-1,2,.9,1.6),qx(i==="sing"),[0,0,0],[.15,.18,.15]);else{for(let w of[-1,1])Zt(c,h,bi,[w*.052,.005,.138],[.014,.018,.01]);Zt(c,new Cn(.045,.007,4,7,2),bi,[0,-.045,.137]).rotation.z=Math.PI+.57}let _=Zt(c,new Sn(1,n,t?24:8,0,Math.PI*2,0,1.72),bi,[0,.02,-.012],[.166,.184,.168]);if(_.rotation.x=-.5,t)for(let[w,D]of[[-1,xp],[1,vp]])Zt(c,new Sn(1,10,24,Math.PI/2+w*.7-.11,.22,0,1.72),D,_.position.toArray(),[.1675,.1855,.1695]).rotation.copy(_.rotation);if(!f&&e){let D=[[.148,-.2],[.166,-.225],[.186,-.205],[.176,-.12],[.17,-.02],[.163,.05],[.148,.05]];Zt(c,new dr(D.map(([O,U])=>new ct(O,U)),n,.98,Math.PI*2-.98*2),bi,[0,0,-.008]);for(let[O,U]of[[-1,xp],[1,vp]])Zt(c,h,bi,[O*.139,-.07,.08],[.027,.148,.03]).rotation.z=O*.07,t&&(Zt(c,h,U,[O*.146,-.065,.1],[.013,.12,.014]).rotation.z=O*.07)}else{Zt(c,h,bi,[0,-.03,-.05],[.146,.13,.116]);for(let w of[-1,1])Zt(c,h,Ps,[w*.15,-.015,.012],[.018,.034,.024])}if(i==="dance"){Zt(c,h,bi,[0,.04,-.19],.072),Zt(c,new Cn(.06,.015,10,32),ls,[0,.04,-.165]),Zt(c,h,Cx,[0,.05,.146],[.01,.013,.006]);for(let w of[-1,1])Zt(c,h,ls,[w*.158,-.06,.016],[.014,.022,.014])}let g=i==="play"?[0,1,2,3,4,5].map(w=>Zt(o,h,bi,[0,0,0],.056-w*.006)):[],m=(w,D,O,U,G,H)=>{let Q={up:Zt(o,d(D,w),U),down:Zt(o,d(O,D),G),joint:Zt(o,h,U,[0,0,0],D*1.01),start:Zt(o,h,U,[0,0,0],w*1.01),end:H};return o.add(H),Q},x=()=>{let w=new Le;return Zt(w,h,Ps,[0,.032,0],[.034,.054,.024]),Zt(w,h,Ps,[.028,.026,.01],[.012,.03,.012]).rotation.z=-.6,w},E=()=>{let w=new Le;return Zt(w,h,i==="dance"?Ps:i==="play"?Ur:bi,[0,0,.05],[.05,.045,.11]),w},v=[0,1].map(()=>m(.053,.043,i==="play"?.031:.036,s,i==="play"?Ps:s,x())),R=[0,1].map(()=>m(.083,.068,.058,r,r,E())),S=i==="dance"?[0,1,2,3].map(w=>Zt(o,u,ls,[0,0,0],w<2?[.041,.035,.041]:[.064,.05,.064])):[],A=null;if(i==="play"){A=new Le,Zt(A,u,Ur,[0,.04,0],[.017,.2,.017]),Zt(A,u,ls,[0,.23,0],[.009,.2,.009]),Zt(A,new Cn(.112,.011,10,40),ls,[0,.46,0],[.88,1.2,1]);for(let w=-3;w<=3;w++){let D=Math.sqrt(1-(w/4)**2);Zt(A,u,yp,[w*.025,.46,0],[.002,.26*D,.002]),Zt(A,u,yp,[0,.46+w*.034,0],[.002,.19*D,.002]).rotation.z=Math.PI/2}o.add(A)}let b=w=>kn(w[0],w[1],w[2]);function N(w,D=0){o.rotation.y=w.turn[0],l.position.copy(b(w.hip)),l.rotation.set(w.lean[1]*2,0,-w.lean[0]*2),l.updateMatrix();let O=(U,G,H)=>kn(U,G,H).applyMatrix4(l.matrix);c.position.copy(O(0,.735,.012)),c.rotation.set(w.head[1],w.head[0],w.head[2]),c.updateMatrix(),[["ha","ea","fa","ka",-1],["hb","eb","fb","kb",1]].forEach(([U,G,H,Q,X],rt)=>{let K=O(X*.158,.418,0),tt=b(w[U]),vt=bp(K,tt,.27,.26,b(w[G])),Pt=v[rt];ro(Pt.up,K,vt),ro(Pt.down,vt,tt),Pt.start.position.copy(K),Pt.joint.position.copy(vt),Pt.end.position.copy(tt),Pt.end.quaternion.copy(Pt.down.quaternion);let ut=O(X*.078,-.03,0),V=b(w[H]),et=bp(ut,V,.42,.42,b(w[Q])),_t=R[rt];ro(_t.up,ut,et),ro(_t.down,et,V),_t.start.position.copy(ut),_t.joint.position.copy(et),_t.end.position.copy(V),_t.end.rotation.y=Math.atan2(w[Q][0],w[Q][2])*.8,S.length&&(S[rt].position.lerpVectors(vt,tt,.92),S[rt].quaternion.copy(Pt.down.quaternion),S[rt+2].position.lerpVectors(et,V,.92),S[rt+2].quaternion.copy(_t.down.quaternion))}),g.forEach((U,G)=>{let H=G/g.length,Q=kn(0,.05,-.17).applyMatrix4(c.matrix);U.position.set(Q.x+Math.sin(D*4-H*2)*.05*H,Q.y-.26*H,Q.z-Math.sin(H*3)*.05)}),A&&(A.position.copy(v[1].end.position),A.quaternion.setFromUnitVectors(Ru,b(w.racket).normalize()))}return{g:a,pose:N,hand:v[1].end,shirt:s}}function Pp(i){let t=Op("me",{person:!1,long:i});t.pose(zn),t.g.updateMatrixWorld(!0);let e=[[],[]];return t.g.traverse(n=>{if(!n.isMesh)return;let s=(n.geometry.index?n.geometry.toNonIndexed():n.geometry.clone()).applyMatrix4(n.matrixWorld);for(let a of Object.keys(s.attributes))a!=="position"&&a!=="normal"&&s.deleteAttribute(a);let r=n.material===t.shirt?new $t("#ffffff"):n.material.color;s.setAttribute("color",new ce(Array.from({length:s.attributes.position.count},()=>[r.r,r.g,r.b]).flat(),3)),e[+(n.material!==t.shirt)].push(s)}),e.map(n=>Ap(n))}function kp(i,t,e){let n=new yr(t),s=n.fromScene(new Fc,.03).texture;n.dispose();let r=new Le;r.visible=!1,i.add(r);let a=new Zi("#fff1de",1.5);a.position.set(-3,4,5);let o=new Zi("#8fb4ff",1);o.position.set(3,3,-4),r.add(a,a.target,o,o.target);let l=new Nn(.5,.52,.05,72).translate(0,-.025,0),c=(nt,Tt)=>{let P=Op(nt),Et=new Le;return Et.add(P.g),Zt(Et,l,Rx),r.add(Et),{...P,moves:Tt,box:Et,want:0,pop:0,x:0,goX:0,t:0}},h={dance:c("dance",Dr),sing:c("sing",Gx),play:c("play",kx),speak:c("speak",zx),lead:c("lead",Hx),me:c("me",Ip)},u=Object.values(h),d=new Nn(1,1,1,12),f=new Sn(1,20,14);Zt(h.sing.box,d,Ur,[0,.012,.36],[.12,.024,.12]),Zt(h.sing.box,d,Ur,[0,.7,.36],[.011,1.36,.011]);let p=Zt(h.sing.box,d,bi,[0,1.4,.32],[.022,.13,.022]);p.rotation.x=-.6,Zt(h.sing.box,f,Ur,[0,1.455,.28],.036);let _=["#6f86e8","#d9a531","#cf5aa4","#6f86e8","#d9a531","#cf5aa4"].map((nt,Tt)=>{let P=new Le,Et=hn(nt);return Zt(P,f,Et,[0,0,0],[.05,.038,.03]).rotation.z=.4,Zt(P,d,Et,[.042,.1,0],[.009,.2,.009]),Tt%2?Zt(P,new os(.075,.03,.018,2,.006),Et,[.076,.185,0]).rotation.z=-.5:(Zt(P,f,Et,[.15,0,0],[.05,.038,.03]).rotation.z=.4,Zt(P,d,Et,[.192,.1,0],[.009,.2,.009]),Zt(P,new os(.168,.034,.02,2,.006),Et,[.117,.195,0])),h.sing.box.add(P),P}),g=new Le,m=Zt(g,new $e(1.7,1.7),Ir("#9db7e8",.03),[-1.3,.85,.1]);m.rotation.y=.95;for(let nt of[.42,.98,1.7,0])Zt(m,d,Ir("#cdd9f5",.5),[0,nt-.85,0],[.005,1.7,.005]).rotation.z=Math.PI/2;for(let nt of[-.85,.85])Zt(m,d,Ir("#cdd9f5",.5),[nt,0,0],[.005,1.7,.005]);h.play.box.add(g);let x=Zt(g,f,ls,[0,0,0],.028),E=kn(.42,.8,.66),v=kn(-1.25,1.12,.12),R=kn(-.35,.03,.7),S=(nt,Tt)=>{let P=((nt-.7)%ao+ao)%ao,[Et,Mt,ne,at]=P<.32?[E,v,P/.32,.06]:P<.85?[v,R,(P-.32)/.53,.24]:[R,E,(P-.85)/(ao-.85),.42];Tt.lerpVectors(Et,Mt,ne),Tt.y+=Math.sin(ne*Math.PI)*at},A=new Le;Zt(A,new os(.46,.84,.22,4,.03),hn("#4a5f96"),[0,.42,.44]),Zt(A,new os(.6,.04,.34,4,.018),hn("#8a93ad"),[0,.865,.42]).rotation.x=.14,h.speak.box.add(A);let b=new Le;Zt(b,d,Ur,[0,.06,0],[.012,.24,.012]),Zt(b,new os(.4,.17,.025,3,.01),hn("#c9ccd2"),[0,.25,0]),Zt(b,new $e(.38,.15),Bp(380,150,nt=>{nt.fillStyle="#27346a",nt.font="700 104px 'Segoe UI', Arial, sans-serif",nt.textAlign="center",nt.textBaseline="middle",nt.fillText("MUN",190,80)}),[0,.25,.014]),h.speak.box.add(b);let N=["#6d3540","#2f556f","#48633f","#7a6136","#4f4372","#676b78"].map(nt=>new $t(nt)),w=new Le,D=[Pp(!0),Pp(!1)].map(nt=>nt.map((Tt,P)=>{let Et=new xs(Tt,hn("#e6e6ea",{vertexColors:!0,roughness:.7}),48);if(Et.frustumCulled=!1,!P)for(let Mt=0;Mt<48;Mt++)Et.setColorAt(Mt,N[(Mt*5+(Mt>>2))%6]);return w.add(Et),Et}));r.add(w);let U={school:(nt=>nt.flatMap(([Tt,P,Et,Mt])=>Array.from({length:Tt},(ne,at)=>{let It=(Tt>1?at/(Tt-1)-.5:0)*Mt;return[Math.sin(It)*P,Et-Math.cos(It)*.35*P+.35*P-Math.abs(It)*-.2]})))([[9,2.1,-.75,1.9],[11,2.3,-1.15,1.95],[13,2.5,-1.55,2],[15,2.7,-1.95,2.05],[17,2.9,-2.35,2.1]]),teams:Array.from({length:7},(nt,Tt)=>{let P=(Tt/6-.5)*2.5,Et=[Math.sin(P)*1.75,-1.55+(1-Math.cos(P))*1.3],Mt=Tt%7<5?6:5;return Array.from({length:Mt},(ne,at)=>{let It=at/Mt*6.283+Tt;return[Et[0]+Math.sin(It)*.2,Et[1]+Math.cos(It)*.2]})}).flat()},G=null,H=0,Q=new be,X=new vn;function rt(nt){nt&&(nt!==G&&(H=0),G=nt),w.userData.want=!!nt}function K(nt){if(H=e?+!!w.userData.want:Si(H+(w.userData.want?nt/2:-nt/.5),0,1),w.visible=H>0&&!!G,!w.visible)return;let Tt=U[G],P=Math.min(96,Tt.length);D.forEach((Et,Mt)=>Et.forEach(ne=>ne.count=P+1-Mt>>1));for(let Et=0;Et<P;Et++){let[Mt,ne]=Tt[Et],at=so(Si(H*2-Math.hypot(Mt,ne)/3.4,0,1)),It=Math.max(.001,at*(.82+Et*37%11*.011));Q.compose(kn(Mt,0,ne),X.setFromAxisAngle(Ru,-Mt*.12+(Et*53%7-3)*.05),kn(It,It,It));for(let Ht of D[Et%2])Ht.setMatrixAt(Et>>1,Q)}for(let Et of D.flat())Et.instanceMatrix.needsUpdate=!0}let tt=new Le;tt.position.set(0,1,.5),tt.rotation.x=.3,r.add(tt),Zt(tt,f,new ke({color:"#ffd48a"}),[0,0,0],.085);let vt=[[.12,.009,4.1,"#9a8f84"],[.18,.015,3,"#d9b27a"],[.25,.016,2.5,"#5f8fc9"],[.32,.012,2,"#b8623f"],[.45,.036,1.1,"#c9a27a"],[.58,.03,.8,"#dcc08a"],[.7,.021,.56,"#9cc3cc"],[.82,.02,.45,"#5a79c4"]].map(([nt,Tt,P,Et],Mt)=>{Zt(tt,new Cn(nt,.003,6,120),Ir("#e2b566",.55)).rotation.x=Math.PI/2;let ne=Zt(tt,f,new rn({color:Et,roughness:.45,metalness:.35}),[nt,0,0],Tt*1.7);return Mt===5&&(Zt(ne,new Ji(1.4,2.1,48),new ke({color:"#c9ab74",side:Mn})).rotation.x=1.2),{o:ne,r:nt,v:P,a:Mt*2.1}}),Pt=[],ut=new Nn(.085,.085,.032,36);[2,4,3,6,5,8,11].forEach((nt,Tt)=>{let P=(Tt/6-.5)*2.3;for(let Et=0;Et<nt;Et++)Pt.push({o:Zt(r,ut,ls,[(Tt-3)*.3+Math.sin(Et*5+Tt)*.006,0,.62]),y:-.07+Et*.036,at:Tt*.12+Et*.13})});let V=new Le,et=[4,6,6,3].map((nt,Tt)=>Array.from({length:nt},(P,Et)=>kn((Et-(nt-1)/2)*.29,1.86+Tt*.2,Math.sin(Et*2+Tt)*.1-.05))),_t=et.flatMap((nt,Tt)=>nt.map(P=>({j:Tt,o:Zt(V,f,ls,P.toArray(),.001)}))),Vt=[];for(let nt=0;nt<3;nt++)for(let Tt of et[nt])for(let P of et[nt+1]){let Et=Zt(V,d,Ir("#aebfe6",0));ro(Et,Tt,P,.0022),Vt.push({l:Et,a:Tt,b:P,j:nt,dot:Vt.length%4===0&&Zt(V,f,Ir("#ffe2a8",0),[0,0,0],.008),off:Vt.length*.37%1})}r.add(V);let dt={orrery:[0,0],coins:[0,0],web:[0,0]};for(let nt of[r])nt.traverse(Tt=>{for(let P of[Tt.material].flat())P?.isMeshStandardMaterial&&(P.envMap=s,P.envMapIntensity=.55)});let mt=null,pe=0;function Xt(nt,Tt=0,P=1.9,Et=1.95){u.forEach(Mt=>Mt.want=0),nt.forEach((Mt,ne)=>{let at=h[Mt];at.want=1,at.goX=(ne-(nt.length-1)/2)*Tt,at.pop===0&&(at.x=at.goX,at.t=0)}),mt.width=P,mt.height=Et,mt.alone=nt.length===1}let te=nt=>{for(let Tt in dt)dt[Tt][1]=Tt===nt?1:0},oe=nt=>{h.me.moves=nt,h.me.t=0},lt={home:nt=>[[8.6,()=>(Xt(["dance"],0,2.1),nt("Bharatanatyam","I started at five. 17 years later, I am a professional dancer."))],[6.4,()=>(Xt(["sing"],0,2.1,2.15),nt("Singing","I sing, too."))],[6,()=>(Xt(["play"],0,3),nt("Squash","Read the shot, then move."))],[7,()=>(Xt(["speak"],0,1.9),nt("Model United Nations","35+ conferences. Secretary General of VVMUN 2022, with 250 delegates."))],[7.4,()=>(Xt(["lead"],0,4.4,2.1),rt("school"),nt("Student Body President","Emerald Valley Public School, Salem. Elected from 2,000+ students."))],[0,()=>(rt(),Xt(["dance","sing","play","speak","lead"],1.25,6.6))]],story:nt=>[[5.4,()=>(Xt(["me"],0,2.4,2.2),oe(Ip),te("orrery"),nt("In sixth grade, we were asked to draw the solar system. I built one."))],[5.6,()=>nt("My teacher said, \u201CYou think beyond conventional boundaries; you will be a leader one day.\u201D")],[6.4,()=>(oe(Vx),te("coins"),nt("At my parents' office, I saw how small money decisions change people's lives."))],[5.6,()=>(Xt(["me"],0,2.4,2.95),oe(Wx),te("web"),nt("I wanted solutions that could reach everyone. That is what drew me to AI."))],[0,()=>{}]],lead:nt=>[[6.6,()=>(Xt(["lead"],0,4.4,2.1),rt("teams"),nt("The Eye, cybersecurity club","Co-Director. 7 teams, 40 people."))],[0,()=>{}]]};function xt(){let[nt,Tt]=mt.list[mt.i++];mt.left=nt,Tt(),mt.i===mt.list.length&&(mt.over=!0,mt.say(""),mt.done())}function yt(nt,Tt,P){let Et=mt&&mt.id==="home"&&nt==="story";mt={id:nt,i:0,left:0,width:2,height:2,say:Tt,done:P,list:lt[nt](Tt)},Et||(u.forEach(Mt=>Mt.pop=Mt.want=0),H=0),rt();for(let Mt in dt)dt[Mt][0]=dt[Mt][1]=0;if(Gt=0,r.visible=!0,e)for(;!mt.over;)xt();else xt()}function zt(){return!mt||mt.over||mt.gone?!1:(xt(),!0)}function St(){mt&&(mt.gone=!0,u.forEach(nt=>nt.want=0),rt(),te())}let re=kn(0,0,0),Gt=0;function ee(nt,Tt,P,Et){if(!mt)return;if(e||(pe+=nt),!mt.over&&!mt.gone&&(mt.left-=nt)<=0&&xt(),mt.gone&&u.every(It=>It.pop===0)&&!w.visible){mt=null,r.visible=!1;return}re.subVectors(P,Tt.position).multiplyScalar(.5);let Mt=re.length();r.position.copy(Tt.position).add(re),r.quaternion.copy(Tt.quaternion),r.rotateX(.15);let ne=Math.min(Et.h/mt.height,Et.w/mt.width)*2*Mt*Math.tan(16*Math.PI/180);Gt=Gt&&!e?Gt+(ne-Gt)*Math.min(1,nt*3.5):ne,r.scale.setScalar(Gt);for(let It of u){if(It.pop=e?It.want:Si(It.pop+(It.want?nt/.9:-nt/.4),0,1),It.box.visible=It.pop>.01,!It.box.visible)continue;It.x=e?It.goX:It.x+(It.goX-It.x)*Math.min(1,nt*4);let Ht=so(It.pop);It.box.position.set(It.x,0,0),It.box.scale.setScalar(Math.max(.01,.8+.2*Ht)*(It.pop<.15?It.pop/.15:1)),It.box.rotation.y=(1-Ht)*-1.1,e||(It.t+=nt),It.pose(Px(It.moves,It.t),pe)}g.visible=mt.alone&&!e,g.visible&&S(h.play.t,x.position),_.forEach((It,Ht)=>{let Wt=e?.3+Ht%3*.2:(h.sing.t*.22+Ht/_.length)%1,C=Ht%2?1:-1;It.position.set(C*(.36+Wt*.3+Math.sin(Wt*7+Ht)*.05),1.3+Wt*.6,.15),It.scale.setScalar(Math.max(.001,Math.min(1,Wt*6,(1-Wt)*5))),It.visible=!e||Ht<3}),h.speak.box.updateMatrixWorld(!0),b.position.setFromMatrixPosition(h.speak.hand.matrixWorld),h.speak.box.worldToLocal(b.position),b.position.z+=.06,b.position.x+=.02,K(nt);for(let It in dt)dt[It][0]=e?dt[It][1]:Si(dt[It][0]+(dt[It][1]?nt/1.6:-nt/.5),0,1);if(tt.visible=dt.orrery[0]>0,tt.visible){tt.scale.setScalar(Math.max(.01,so(dt.orrery[0])));for(let{o:It,r:Ht,v:Wt,a:C}of vt)It.position.set(Math.cos(C+pe*Wt*.5)*Ht,0,Math.sin(C+pe*Wt*.5)*Ht)}mt.coin=dt.coins[1]?(mt.coin||0)+nt:mt.coin||0;for(let{o:It,y:Ht,at:Wt}of Pt){let C=Si((mt.coin-Wt)/.35,0,1);It.visible=C>0&&dt.coins[0]>0,It.position.y=Ht+(1-C)**2*.5,It.scale.setScalar(Math.max(.01,dt.coins[1]?1:dt.coins[0]))}let at=dt.web[0];if(V.visible=at>0,V.visible){for(let{j:It,o:Ht}of _t)Ht.scale.setScalar(Math.max(.001,.034*so(Si(at*2.2-It*.35,0,1))));for(let{l:It,a:Ht,b:Wt,j:C,dot:y,off:q}of Vt){if(It.material.opacity=.32*Si(at*2.2-C*.35-.2,0,1),!y)continue;let ft=(pe*.4+q)%1;y.position.lerpVectors(Ht,Wt,ft),y.material.opacity=e?0:at*Math.sin(ft*Math.PI)}}}return{play:yt,stop:St,skip:zt,frame:ee}}var kn,Ru,Si,so,hn,Ps,bi,xp,vp,Ur,ls,Cx,yp,Rx,Lp,Ir,Zt,bu,zn,Ix,Oc,oi,Dp,Lx,Up,Dx,Ux,Nx,Sp,Tu,Fx,Dr,lo,Bx,Np,Ox,ao,kx,Nr,Mp,Ep,wp,zx,co,Cu,Tp,Cp,Gx,oo,Rp,Bc,Hx,Su,Ip,Mu,Vx,Eu,Wx,Fp,Bp,qx,Xx,ai,Pr,Lr,wu,jx,Jx,zp=Ne(()=>{en();pp();mp();_p();kn=(i,t,e)=>new I(i,t,e),Ru=kn(0,1,0),Si=tn.clamp,so=i=>i*i*(3-2*i),hn=(i,t)=>new rn({color:i,roughness:.65,metalness:0,...t}),Ps=hn("#dc9c6c"),bi=hn("#15131f"),xp=hn("#3d50d8"),vp=hn("#c23a8e"),Ur=hn("#59627f"),ls=hn("#d9a531"),Cx=hn("#b02a48"),yp=hn("#aeb6c8"),Rx=hn("#2c3a66"),Lp={dance:["#a32036","#a32036"],sing:["#6a48a8","#3a4266"],play:["#c9ccd2","#2b4a94"],speak:["#27346a","#27346a"],lead:["#1f7a74","#3a4266"],me:["#333a70","#4a6cae"]},Ir=(i,t=1)=>new ke({color:i,transparent:!0,opacity:t,depthWrite:!1}),Zt=(i,t,e,n=[0,0,0],s=1)=>{let r=new Ce(t,e);return r.position.set(...n),Array.isArray(s)?r.scale.set(...s):r.scale.setScalar(s),i.add(r),r},bu=kn(0,0,0);zn={hip:[0,.86,0],lean:[0,0],head:[0,0,0],turn:[0],ha:[-.27,.86,.08],hb:[.27,.86,.08],ea:[-.4,0,-1],eb:[.4,0,-1],fa:[-.11,.05,0],fb:[.11,.05,0],ka:[-.1,0,1],kb:[.1,0,1],racket:[.3,1,.3]},Ix={ha:"hb",hb:"ha",ea:"eb",eb:"ea",fa:"fb",fb:"fa",ka:"kb",kb:"ka"},Oc=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[Ix[t]||t,t==="head"||t==="turn"?e.map((n,s)=>s===1?n:-n):e.map((n,s)=>s===0?-n:n)]));oi={...zn,hip:[0,.64,0],ha:[-.66,1.08,.2],hb:[.66,1.08,.2],ea:[-.2,.7,-1],eb:[.2,.7,-1],fa:[-.15,.05,.02],fb:[.15,.05,.02],ka:[-1,0,.45],kb:[1,0,.45]},Dp={...oi,fa:[-.17,.27,.02],head:[-.25,0,.1]},Lx=Oc(Dp),Up={...oi,hip:[-.1,.6,0],lean:[.05,0],fa:[-.2,.05,.02],fb:[.62,.05,.12],kb:[.6,.4,1],hb:[.72,.8,.22],ha:[-.08,1.04,.3],ea:[-1,.3,0],head:[.5,.12,-.1]},Dx=Oc(Up),Ux={...oi,ha:[-.09,1.62,.06],hb:[.09,1.62,.06],ea:[-1,0,0],eb:[1,0,0],head:[0,-.1,0]},Nx={...oi,ha:[-.06,1.02,.28],hb:[.06,1.02,.28],ea:[-1,.2,0],eb:[1,.2,0]},Sp={...oi,ha:[-.46,1.36,.24],hb:[.46,1.36,.24]},Tu={...oi,hip:[.02,.72,0],lean:[-.03,0],fa:[.02,.05,0],fb:[-.2,.62,.42],kb:[1,.7,.5],hb:[-.3,.98,.36],eb:[.6,.6,.5],ha:[-.5,1.36,.16],ea:[-.8,-.8,0],head:[-.15,0,.12]},Fx=(i,t)=>{let e=0;return[...i,[i[0][0],1]].map(([n,s=1])=>{let r=[e,n];return e+=s*t,r})},Dr=Fx([[oi],[Dp],[oi],[Lx],[oi],[Up,1.4],[oi],[Dx,1.4],[Nx,.8],[Sp,.7],[Ux,1.3],[Sp,.7],[Tu,.01],[Tu,1.2],[oi]],.42);{let i=Dr.findIndex(([,t])=>t===Tu);for(let t=i;t<Dr.length;t++)Dr[t][0]+=.3;for(let t=i+1;t<Dr.length;t++)Dr[t][0]+=1.3}lo={...zn,hip:[0,.74,0],lean:[0,.08],turn:[-.75],fa:[-.24,.05,.05],fb:[.24,.05,-.05],ka:[-.4,0,1],kb:[.4,0,1],ha:[-.28,1,.3],hb:[.3,1,.32],racket:[-.2,1,.4]},Bx={...lo,turn:[-.15],hip:[.08,.72,0],hb:[.52,1.28,-.16],eb:[1,-.4,-.4],ha:[-.4,1.1,.25],racket:[.5,1,-.5],head:[-.3,0,0]},Np={...lo,turn:[-.85],hip:[-.08,.64,.12],lean:[-.04,.14],fa:[-.36,.05,.28],fb:[.28,.09,-.24],hb:[.32,.82,.46],ha:[-.48,1.1,-.08],racket:[.9,-.05,.6]},Ox={...Np,turn:[-1.25],hb:[-.2,1.3,.38],eb:[.6,.5,.6],racket:[-.7,.8,.1]},ao=1.7,kx=[[0,lo],[.42,Bx],[.7,Np],[.98,Ox],[1.4,lo],[ao,lo]],Nr={...zn,lean:[0,.03],ha:[-.3,.98,.36],hb:[.3,.98,.36]},Mp={...Nr,hb:[.36,1.62,.14],eb:[1,-.5,.2],head:[.1,-.08,0]},Ep={...Nr,ha:[-.5,1.22,.4],ea:[-.6,-1,0],head:[-.4,0,.05]},wp={...Nr,ha:[-.22,1.24,.5],ea:[-.8,-1,0],head:[.35,.04,0]},zx=[[0,Nr],[.5,Mp],[1.7,Mp],[2.2,Nr],[2.6,Ep],[3.2,wp],[3.7,Ep],[4.2,wp],[4.7,Nr]],co={...zn,ha:[-.26,1.1,.3],hb:[.26,1.1,.3],ea:[-.8,-1,0],eb:[.8,-1,0],head:[0,-.06,.05]},Cu={...co,hb:[.56,1.24,.24],lean:[.02,0],head:[.25,-.1,-.08]},Tp=Oc(Cu),Cp={...co,ha:[-.52,1.42,.2],hb:[.52,1.42,.2],head:[0,-.2,0]},Gx=[[0,co],[.9,Cu],[1.5,Cu],[2.4,co],[3.2,Tp],[3.8,Tp],[4.8,Cp],[5.6,Cp],[6.6,co]],oo={...zn,hb:[.42,1.52,.16],eb:[1,-.6,0],head:[.1,-.04,0]},Rp={...oo,hb:[.58,1.46,.16]},Bc={...zn,ha:[-.46,1.06,.28],hb:[.46,1.06,.28],ea:[-.6,-1,-.3],eb:[.6,-1,-.3],head:[-.25,-.02,0]},Hx=[[0,oo],[.35,Rp],[.7,oo],[1.05,Rp],[1.4,oo],[2.3,Bc],[3,Bc],[3.9,{...Bc,hb:[.4,1.24,.32],head:[.28,0,0]}],[4.8,Bc],[5.8,oo]],Su={...zn,head:[0,.12,0],ha:[-.5,1.06,.3],hb:[.5,1.06,.3],ea:[-.6,-1,-.2],eb:[.6,-1,-.2]},Ip=[[0,Su],[2,{...Su,head:[.2,.08,.04],ha:[-.52,1.14,.26]}],[4,Su]],Mu={...zn,head:[-.4,.2,0],ha:[-.3,1,.2]},Vx=[[0,Mu],[2.4,Oc({...Mu,head:[-.4,.2,0]})],[4.8,Mu]],Eu={...zn,head:[0,-.24,0],ha:[-.42,1.14,.26],hb:[.42,1.14,.26],ea:[-.6,-1,-.2],eb:[.6,-1,-.2]},Wx=[[0,Eu],[2,{...Eu,head:[.12,-.28,.04],ha:[-.46,1.22,.24],hb:[.46,1.22,.24]}],[4,Eu]],Fp=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));let s=new Di(n);return s.colorSpace=nn,s.anisotropy=8,s},Bp=(i,t,e)=>hn("#ffffff",{map:Fp(i,t,e),transparent:!0,polygonOffset:!0,polygonOffsetFactor:-2}),qx=i=>Bp(512,512,t=>{t.lineCap="round";let e=(s,r,a,o,l)=>{t.fillStyle=l,t.beginPath(),t.ellipse(s,r,a,o,0,0,7),t.fill()},n=(s,r,a,o,l)=>{t.strokeStyle=s,t.lineWidth=r,t.beginPath(),t.moveTo(...a),t.quadraticCurveTo(...o,...l),t.stroke()};for(let s of[-1,1]){let r=256+s*90;e(r,222,24,30,"#24130f"),e(r,229,15,17,"#6b3a26"),e(r+8,210,8,8,"#ffffff"),n("#17131f",10,[r-s*28,206],[r,176],[r+s*42,196]),n("#17131f",11,[r-s*34,152],[r+s*8,128],[r+s*46,150])}n("#b87650",8,[246,292],[258,302],[270,292]),i?(e(256,366,36,40,"#b8365a"),e(256,366,25,29,"#5a1626")):n("#b8365a",14,[192,346],[256,404],[320,346])}),Xx=[[-.15,.206],[-.07,.194],[.02,.17],[.1,.143],[.19,.128],[.3,.143],[.39,.158],[.445,.142],[.485,.09],[.51,.05]],ai=new ji(Xx.map(([i,t])=>kn(t,i,0))).getPoints(48),Pr=i=>[i,i.map(([t,e])=>[-t,e])],Lr=[[-.052,.5],[.052,.5],[0,.37]],wu=(i,t)=>[[-.5,i],[.5,i],[.5,t],[-.5,t]],jx={me:[["#dc9c6c",[Lr]],["#5a63a8",Pr([[.045,.505],[.075,.49],[.1,.42],[.055,.37],[0,.365]])],["#1d2148",[[[-.003,.37],[.003,.37],[.003,-.15],[-.003,-.15]]]],["#a5add8",[.29,.19,.09,-.01].map(i=>[[.012,i],[.024,i],[.024,i+.012],[.012,i+.012]])]],dance:[["#dc9c6c",[Lr]],["#d9a531",[...Pr([[.05,.505],[.066,.5],[0,.34],[0,.37]]),[[-.1,.46],[-.07,.47],[.13,.12],[.11,.08]],wu(.075,.105),wu(-.15,-.12)]]],sing:[["#dc9c6c",[Lr]],["#9477cc",Pr([[.05,.505],[.066,.5],[0,.34],[0,.37]])]],play:[["#dc9c6c",[Lr]],["#2b4a94",[...Pr([[.05,.505],[.07,.5],[0,.335],[0,.37]]),wu(.17,.195)]]],speak:[["#d3d6de",[[[-.06,.505],[.06,.505],[0,.2]]]],["#dc9c6c",[Lr]],["#40519a",Pr([[.05,.505],[.08,.49],[.1,.38],[.055,.28],[0,.2]])],["#141b3c",[[[-.003,.2],[.003,.2],[.003,-.15],[-.003,-.15]]]]],lead:[["#d3d6de",[[[-.06,.505],[.06,.505],[0,.22]]]],["#dc9c6c",[Lr]],["#2f9a92",Pr([[.05,.505],[.08,.49],[.1,.39],[.055,.3],[0,.22]])],["#12504c",[[[-.003,.22],[.003,.22],[.003,-.15],[-.003,-.15]]]],["#d9a531",[[[.075,.345],[.1,.345],[.1,.32],[.0875,.305],[.075,.32]]]]]},Jx=i=>Fp(1024,512,t=>{t.fillStyle=Lp[i][0],t.fillRect(0,0,1024,512);let e=([n,s])=>{let r=1;for(;r<ai.length-1&&ai[r].y<s;)r++;let a=Si((s-ai[r-1].y)/(ai[r].y-ai[r-1].y),0,1),o=ai[r-1].x+(ai[r].x-ai[r-1].x)*a;return[512+n/o/Math.PI*512,512-(r-1+a)/(ai.length-1)*512]};for(let[n,s]of jx[i]){t.fillStyle=n;for(let r of s)t.beginPath(),r.forEach((a,o)=>{let l=r[(o+1)%r.length];for(let c=0;c<10;c++)t.lineTo(...e([a[0]+(l[0]-a[0])*c/10,a[1]+(l[1]-a[1])*c/10]))}),t.fill()}})});function Gp(i,t,e){let n=new Ii;n.background=new $t("#05070f");let s=new Qe(32,1,.1,300),r=dp.split(";").map(ut=>{let V=0,et=0;return ut.split(" ").map(_t=>{let[Vt,dt]=_t.split(",");return V+=parseInt(Vt,36),et+=parseInt(dt,36),[V/100,et/100]})}),a=(ut,V,et,_t,Vt)=>{let dt=document.createElement("canvas");dt.width=ut,dt.height=V;let mt=dt.getContext("2d"),pe=ut/Vt;mt.fillRect(0,0,ut,V),mt.fillStyle="#fff",mt.beginPath();for(let te of r){let oe=[te[0][0]];for(let xt=1;xt<te.length;xt++)oe.push(te[xt][0]+360*Math.round((oe[xt-1]-te[xt][0])/360));let lt=Math.abs(oe[0]-oe[oe.length-1])>90;for(let xt of lt?[0]:[-360,0,360])te.forEach(([,yt],zt)=>mt[zt?"lineTo":"moveTo"]((oe[zt]+xt-et)*pe,(_t-yt)*pe)),lt&&(mt.lineTo((180-et)*pe,(_t+90)*pe),mt.lineTo((-180-et)*pe,(_t+90)*pe)),mt.closePath()}mt.fill("evenodd");let Xt=new Di(dt);return Xt.generateMipmaps=!1,Xt.minFilter=sn,Xt},o=ut=>new I(ut.lon-ut.size/2,ut.lat+ut.size/2,ut.size),l=ut=>a(1536,1536,ut.lon-ut.size/2,ut.lat+ut.size/2,ut.size),c=new ze({uniforms:{world:{value:a(4096,2048,-180,90,360)},a:{value:l(no[0])},b:{value:l(no[1])},boxA:{value:o(no[0])},boxB:{value:o(no[1])}},vertexShader:"varying vec3 n;varying vec3 v;varying vec3 p;void main(){vec4 q=modelViewMatrix*vec4(position,1.);p=position;n=normalize(normalMatrix*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`uniform sampler2D world;uniform sampler2D a;uniform sampler2D b;uniform vec3 boxA;uniform vec3 boxB;varying vec3 n;varying vec3 v;varying vec3 p;
      float land(sampler2D t,vec3 k,vec2 g,float old){vec2 u=vec2(g.x-k.x,k.y-g.y)/k.z;if(u.x<.004||u.y<.004||u.x>.996||u.y>.996)return old;return texture2D(t,vec2(u.x,1.-u.y)).r;}
      void main(){vec3 d=normalize(p);vec2 g=vec2(degrees(atan(d.x,d.z)),degrees(asin(clamp(d.y,-1.,1.))));
        float k=texture2D(world,vec2((g.x+180.)/360.,(g.y+90.)/180.)).r;k=land(a,boxA,g,k);k=land(b,boxB,g,k);
        float up=max(dot(n,v),0.);float light=.62+.38*max(dot(n,normalize(vec3(-.45,.6,.66))),0.);
        vec3 c=mix(vec3(.0045,.0085,.021),vec3(.021,.034,.066),smoothstep(.3,.7,k))*light;
        gl_FragColor=vec4(c+vec3(.05,.14,.42)*pow(1.-up,3.4),1.);}`});n.add(new Ce(new Sn(Pn*.998,128,96),c));let h=new ze({side:qe,transparent:!0,depthWrite:!1,blending:Ms,vertexShader:"varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n;varying vec3 v;void main(){float k=pow(clamp(-dot(n,v)*2.2,0.,1.),3.2);gl_FragColor=vec4(vec3(.03,.2,.74)*k*.6,k);}"});n.add(new Ce(new Sn(Pn*1.12,64,48),h));let u=[];for(let ut of r)for(let V=1;V<ut.length;V++)Math.abs(ut[V][0]-ut[V-1][0])<90&&u.push(Fr(ut[V-1][1],ut[V-1][0],Pn*1.0005),Fr(ut[V][1],ut[V][0],Pn*1.0005));n.add(new Xi(new Te().setFromPoints(u),new Li({color:"#7f9fd0",transparent:!0,opacity:.5})));let d=(ut,V,et,_t)=>{let Vt=Fr(ho[ut].lat,ho[ut].lon,1),dt=Fr(ho[V].lat,ho[V].lon,1),mt=Vt.angleTo(dt),pe=[];for(let te=0;te<=120;te++){let oe=te/120,lt=Vt.clone().multiplyScalar(Math.sin((1-oe)*mt)).addScaledVector(dt,Math.sin(oe*mt)).divideScalar(Math.sin(mt));lt.multiplyScalar(Pn*(1.002+et*Math.sin(oe*Math.PI))),pe.push(lt.x,lt.y,lt.z)}let Xt=new Nc(new Cr().setPositions(pe),new as({color:_t,linewidth:2.2}));return Xt.frustumCulled=!1,Xt.userData={drawn:0,want:0},n.add(Xt),Xt},f={psg:d("salem","psg",.004,"#e2b566"),uni:d("psg","uni",.16,"#e2b566")},p=Object.entries(ho).map(([ut,V])=>{let et=document.createElement("div");return et.className=`pin ${ut} ${V.side}`,et.setAttribute("aria-hidden","true"),et.innerHTML="<i></i><span></span>",et.lastChild.textContent=V.name,i.append(et),{id:ut,el:et,pos:Fr(V.lat,V.lon),on:!1}}),_=kp(n,t,e),g={home:"salem",story:"salem",lead:"psg"},m={homeText:"salem",storyText:"salem",leadText:"psg"},x=()=>g[w]?{w:E*.94/v,h:R()?.62:.5}:{w:E*(R()?.56:.94)/v,h:R()?.62:.32},E=1,v=1,R=()=>E>640,S=()=>R()?[Math.min(210,E*.16),0]:[0,v*.21],A=ut=>{let V=Math.min(1,s.aspect*(w==="name"?1:R()?.68:1));return Pn/Math.sin(Math.atan(Math.tan(16*cs)*ut*V))},b={start:()=>({lat:11.4,lon:77.9,d:13.4,x:0,y:0}),name:()=>({lat:37,lon:78.15,d:A(.86),x:0,y:0}),home:()=>({lat:11.66,lon:78.15,d:13.2,x:0,y:-v*(R()?.25:.14)}),homeText:()=>({lat:11.66,lon:78.15,d:13.2,x:S()[0],y:R()?-v*.2:v*.1}),story:()=>b.home(),storyText:()=>b.homeText(),lead:()=>({...b.home(),lat:11.02,lon:77}),leadText:()=>({...b.homeText(),lat:11.02,lon:77}),psg:()=>({lat:11.1,lon:77.6,d:R()?13.2:13.8,x:S()[0],y:S()[1]}),uni:()=>({lat:40.81,lon:-73.96,d:R()?13.6:14.4,x:S()[0],y:S()[1]}),me:()=>({lat:38,lon:8,d:A(R()?.76:.56),x:S()[0],y:R()?v*.04:S()[1]}),dive:()=>({lat:40.81,lon:-73.96,d:10.5,x:0,y:0})},N={start:["salem"],name:["salem"],home:["salem"],homeText:["salem"],story:["salem"],storyText:["salem"],lead:["psg"],leadText:["psg"],psg:["salem","psg"],uni:["uni"],me:["salem","uni"],dive:[]},w="start",D=null,O=null,U={lat:0,lon:0};function G(ut,V,et){let _t=()=>_.play(ut,V,()=>H(ut+"Text",et));w==="homeText"&&ut==="story"?(H(ut),_t()):(_.stop(),H(ut,_t))}function H(ut,V){!g[ut]&&!m[ut]&&_.stop(),i.classList.toggle("tale-on",ut==="story"),i.classList.toggle("stage",!!(g[ut]||m[ut]));let et={...D,lat:D.lat+U.lat,lon:D.lon+U.lon};U.lat=U.lon=0,w=ut;let _t=Math.hypot(b[ut]().lat-et.lat,b[ut]().lon-et.lon),Vt=ut==="name"?2.6:ut==="dive"?1.5:kc(1.6+_t/55,1.8,4);O={t:e?1:0,time:Vt,from:et,far:_t,done:V},f.psg.userData.want=ut==="psg"||ut==="uni"||ut==="me"?1:0,f.uni.userData.want=ut==="uni"||ut==="me"||ut==="dive"?1:0}function Q(ut,V){E=ut,v=V,s.aspect=E/v,O||(D=b[w]())}let X="salem",rt=new I;function K(ut){if(O){O.t=Math.min(1,O.t+ut/O.time);let et=Yx(O.t),_t=b[w](),{from:Vt}=O;D={};for(let mt of["lat","lon","x","y"])D[mt]=Iu(Vt[mt],_t[mt],et);let dt=w==="name"||w==="dive"?0:kc(O.far/90,0,1);D.d=Pn+Math.exp(Iu(Math.log(Vt.d-Pn),Math.log(_t.d-Pn),et)),D.d=Iu(D.d,Math.max(D.d,A(.7)),dt*Math.sin(et*Math.PI)**.8),D.lat+=dt*14*Math.sin(et*Math.PI)}let V=kc(D.lat+U.lat,-75,80);s.position.copy(Fr(V,D.lon+U.lon,D.d)),s.setViewOffset(E,v,D.x,D.y,E,v),s.lookAt(0,0,0),s.updateMatrixWorld(),X=g[w]||m[w]||X,_.frame(ut,s,p.find(et=>et.id===X).pos,x());for(let et of Object.values(f)){let _t=et.userData,Vt=et===f.uni?.3:.8;_t.drawn=e?_t.want:_t.want?Math.min(1,_t.drawn+ut*Vt):Math.max(0,_t.drawn-ut*3),et.visible=_t.drawn>.005,et.geometry.instanceCount=Math.max(1,Math.round(120*_t.drawn))}for(let et of p){rt.copy(et.pos);let _t=rt.dot(s.position)>Pn*Pn;rt.project(s),et.id==="salem"&&(et.el.className=et.el.className.replace(/left|right/,w==="me"?"left":"right")),et.el.classList.toggle("on",_t&&N[w].includes(et.id)),et.el.style.transform=`translate(${(rt.x+1)/2*E}px,${(1-rt.y)/2*v}px)`}if(O?.t===1){let{done:et}=O;O=null,et?.()}}function tt(ut,V){if(O)return;let et=(D.d-Pn)*2*Math.tan(16*cs)/v/Pn/cs;U.lon-=ut*et,U.lat=kc(U.lat+V*et,-30,30)}function vt(){return g[w]?O?(O.t=Math.max(O.t,.9),!0):_.skip():!1}return{scene:n,camera:s,to:H,show:G,skip:vt,resize:Q,frame:K,turn:tt,hide:()=>p.forEach(ut=>ut.el.classList.remove("on"))}}var Pn,cs,Fr,ho,Yx,kc,Iu,Hp=Ne(()=>{en();up();yu();Pc();fp();zp();Pn=10,cs=Math.PI/180,Fr=(i,t,e=Pn)=>new I(Math.cos(i*cs)*Math.sin(t*cs),Math.sin(i*cs),Math.cos(i*cs)*Math.cos(t*cs)).multiplyScalar(e),ho={salem:{name:"Salem, Tamil Nadu",lat:11.66,lon:78.15,side:"right"},psg:{name:"PSG Tech, Coimbatore",lat:11.02,lon:77,side:"left"},uni:{name:"Columbia, New York",lat:40.81,lon:-73.96,side:"right"}},Yx=i=>i*i*(3-2*i),kc=tn.clamp,Iu=tn.lerp});var Qx=Wp(()=>{en();Yf();Zf();$f();np();sp();Hp();var Gn=document.getElementById("city"),Kn=document.getElementById("scene"),zc=document.getElementById("panel"),Vp=document.getElementById("panel-body"),ki=matchMedia("(prefers-reduced-motion: reduce)").matches,Hn;try{Hn=new vc({canvas:Kn,antialias:!0,powerPreference:"high-performance"})}catch{document.body.classList.add("flat")}Hn&&Kx();function Kx(){let i={cyan:"#5fe7ff",pink:"#ff5fb4",amber:"#ffbf47",green:"#5dffa8",violet:"#a88bff",red:"#ff6b5e",white:"#f2f5ff"},t=new Ii;t.background=new $t("#05070f"),t.fog=new na("#05070f",75,150);let e=new Qe(32,1,1,400);Hn.shadowMap.enabled=!0,Hn.shadowMap.type=Ss,Hn.toneMapping=ws,Hn.toneMappingExposure=1.4,t.add(new wa("#9fb0ff","#2a1a3a",1.5));let n=new Zi("#b9c8ff",2.1);n.position.set(12,30,16),n.castShadow=!0,n.shadow.mapSize.set(2048,2048),Object.assign(n.shadow.camera,{left:-20,right:20,top:20,bottom:-20,near:1,far:70}),n.shadow.bias=-6e-4,n.shadow.normalBias=.03,t.add(n);let s=Math.PI/2,r=new jn(1,1,1),a=new Map,o=(T,k=.75,z=.1)=>{let F=T+k+"/"+z;return a.has(F)||a.set(F,new rn({color:T,roughness:k,metalness:z})),a.get(F)},l=(T,k=1.6)=>{let z="g"+T+k;return a.has(z)||a.set(z,new ke({color:new $t(T).multiplyScalar(k)})),a.get(z)},c=(T,k,z,F,W,j,$=!0)=>{let pt=new Ce(k,z);return pt.position.set(F,W,j),pt.castShadow=pt.receiveShadow=$,T.add(pt),pt},h=(T,k,z,F,W,j=0,$=0,pt=0)=>{let Lt=c(T,r,W,j,$+z/2,pt,!W.isMeshBasicMaterial);return Lt.scale.set(k,z,F),Lt},u=(T,k,z,F,W,j,$,pt,Lt=24)=>c(T,new Nn(k,z,F,Lt),W,j,$+F/2,pt,!W.isMeshBasicMaterial),d=(T,k,z,F,W,j)=>c(T,new Sn(k,14,10),z,F,W,j,!1),f=(T,k=0,z=0,F=0,W=0)=>{let j=new Le;return j.position.set(k,z,F),j.rotation.y=W,T.add(j),j},p=(T,k)=>[0,s].forEach(z=>k(f(T,0,0,0,z))),_=(T,k,z)=>{let F=document.createElement("canvas");F.width=T,F.height=k,z(F.getContext("2d"),T,k);let W=new Di(F);return W.colorSpace=nn,W.anisotropy=8,W},g=7,m=()=>((g=g*16807%2147483647)-1)/2147483646,x=(T,k,z,F)=>{let W=j=>_(T*32,k*32,($,pt,Lt)=>{$.fillStyle=j?"#000":z,$.fillRect(0,0,pt,Lt);for(let Rt=0;Rt<k;Rt++)for(let _e=0;_e<T;_e++){let ge=(_e*7+Rt*13+_e*Rt*3)%10<4;$.fillStyle=j?ge?F[(_e+Rt*2)%F.length]:"#000":"#0a0e1d",$.fillRect(_e*32+8,Rt*32+8,16,17)}});return new rn({map:W(!1),emissiveMap:W(!0),emissive:"#ffffff",emissiveIntensity:.9,roughness:.7})},E=(T,k,z,F,W,j,$,pt,Lt="#0b0f22")=>{let Rt=_(F*128,W*128,(ge,Ye,Vn)=>{ge.fillStyle=Lt,ge.fillRect(0,0,Ye,Vn),ge.strokeStyle=z,ge.lineWidth=9,ge.strokeRect(12,12,Ye-24,Vn-24),ge.textAlign="center",ge.textBaseline="middle";let li=(Vn-44)/k.length;k.forEach((Ls,Gc)=>{let uo=li*.8,fo=()=>ge.font=`700 ${uo}px "Segoe UI", "Helvetica Neue", Arial, sans-serif`;for(fo();ge.measureText(Ls).width>Ye-64;)uo*=.95,fo();let Br=22+li*(Gc+.53);ge.shadowColor=z,ge.shadowBlur=22,ge.fillStyle=z,ge.fillText(Ls,Ye/2,Br),ge.shadowBlur=0,ge.globalAlpha=.55,ge.fillStyle="#fff",ge.fillText(Ls,Ye/2,Br),ge.globalAlpha=1})}),_e=f(T,j,$,pt);c(_e,r,o("#1b2140",.5,.5),0,0,-.09).scale.set(F+.14,W+.14,.16),c(_e,new $e(F,W),new ke({map:Rt,toneMapped:!1}),0,0,.005,!1)},v=(T,k,z,F,W,j,$)=>p(T,pt=>E(pt,k,z,F,W,0,j,$+.2)),R=(T,k,z,F,W)=>{let j=l(W,1.5);h(T,k,.07,.07,j,0,F,z/2),h(T,k,.07,.07,j,0,F,-z/2),h(T,.07,.07,z,j,k/2,F,0),h(T,.07,.07,z,j,-k/2,F,0)},S=[],A=[-8,0,8],b=[-12,-4,4,12],N=f(t);h(N,28,3.3,28,o("#1a2140",.9),0,-3.4,0),R(N,28.05,28.05,-.2,i.cyan);let w=_(2048,2048,(T,k)=>{let z=k/28,F=j=>(j+14)*z,W=(j,$,pt,Lt,Rt)=>{T.fillStyle=Rt,T.fillRect(F(j-pt/2),F($-Lt/2),pt*z,Lt*z)};W(0,0,28,28,"#0f1322");for(let j of b)for(let $=-13.6;$<14;$+=.9)W($,j,.45,.07,"#e9b63c"),W(j,$,.07,.45,"#e9b63c");for(let j of b)for(let $ of b)W(j,$,2,2,"#0f1322");for(let j of b)for(let $ of b)for(let pt of[-1.28,1.28])for(let Lt=-2;Lt<=2;Lt++)W(j+Lt*.38,$+pt,.2,.44,"#c9d2ea"),W(j+pt,$+Lt*.38,.44,.2,"#c9d2ea");for(let j of A)for(let $ of A){let pt=!j&&!$;W(j,$,5.7,5.7,"#39446f"),W(j,$,5.5,5.5,pt?"#164533":"#171d36"),T.strokeStyle=pt?"#2f9d6b":"#31598c",T.lineWidth=4;for(let Lt=0;Lt<4;Lt++)for(let Rt of[-1,1])T.beginPath(),T.moveTo(F(j+Rt*2.6),F($-2.1+Lt*1.4)),T.lineTo(F(j+Rt*2.1),F($-2.1+Lt*1.4)),T.lineTo(F(j+Rt*1.7),F($-1.7+Lt*1.4)),T.stroke(),T.beginPath(),T.moveTo(F(j-2.1+Lt*1.4),F($+Rt*2.6)),T.lineTo(F(j-2.1+Lt*1.4),F($+Rt*2.1)),T.lineTo(F(j-1.7+Lt*1.4),F($+Rt*1.7)),T.stroke()}}),D=c(N,new $e(27.9,27.9),new rn({map:w,roughness:.6,metalness:.15}),0,-.09,0);D.rotation.x=-s,D.castShadow=!1;let O=c(t,new $e(400,400),new rn({color:"#0a1a34",roughness:.4,metalness:.5}),0,-3.3,0,!1);O.rotation.x=-s;let U=[x(6,14,"#141b38",["#ffd89a","#8fd8ff"]),x(4,12,"#181636",["#c9b2ff","#ffd89a"]),x(8,16,"#101c34",["#8fd8ff","#dff2ff"])];U.forEach(T=>T.emissiveIntensity=.42);for(let T=0;T<62;T++){let k=T%2,z=-58+Math.floor(T/2)/30*74+m()*2,F=-25-m()*26,W=2.4+m()*2.6,j=4+m()*m()*17,$=k?F:z,pt=k?z:F;if(pt<-13&&$>-1&&$<9&&pt>-40)continue;let Lt=h(t,W,j,W,U[T%3],$,-3.3,pt);Lt.castShadow=Lt.receiveShadow=!1,T%5===0&&(h(t,W*.55,j*.28,W*.55,U[(T+1)%3],$,j-3.3,pt).castShadow=!1,d(t,.13,l(i.red,1.8),$,j*1.28-3.1,pt))}let G=f(t,4,0,-14),H=o("#8c7a6d",.9);h(G,2.3,.35,34,o("#3a4166"),0,-.45,-17);for(let T of[-1.15,1.15])h(G,.06,.06,34,l(i.cyan,1.2),T,-.08,-17);for(let T of[-6.5,-20.5]){for(let k of[-1.35,0,1.35])h(G,.5,9.2,.9,H,k,-3.3,T);h(G,3.5,1.5,1,H,0,5.3,T),h(G,3.8,.3,1.3,o("#a39182",.9),0,6.8,T);for(let k of[-.68,.68]){let z=c(G,new Nn(.44,.44,.94,3),H,k,5.28,T);z.rotation.x=s}}let Q=T=>{let k=-T;return k<6.5?7*Math.pow(k/6.5,1.6):k<20.5?.7+6.3*Math.pow((k-13.5)/7,2):7*Math.pow(Math.max(0,1-(k-20.5)/13.5),1.5)},X=[];for(let T of[-1.2,1.2]){let k=[];for(let z=0;z>=-34;z-=.5)k.push(new I(T,Q(z),z)),z%1===0&&X.push(new I(T,-.1,z),new I(T,Q(z),z));c(G,new ba(new ji(k),90,.055,6),l(i.cyan,1.4),0,0,0,!1)}G.add(new Xi(new Te().setFromPoints(X),new Li({color:"#7fb4ff",transparent:!0,opacity:.4})));let rt=Array.from({length:10},(T,k)=>d(G,.13,l(k%2?i.pink:i.white,2.2),0,0,0));S.push(T=>rt.forEach((k,z)=>{let F=(T*.07+z/10)%1,W=-34*(z%2?F:1-F);k.position.set(z%2?1.2:-1.2,Q(W),W)})),Hn.localClippingEnabled=!0,[0,s].forEach((T,k)=>{let z=f(t,0,0,0,T);h(z,26.8,1.75,.06,o("#070a16"),0,-2.75,14.01),h(z,26.8,.06,.1,l(i.amber,1.2),0,-.98,14.03),h(z,26.8,.05,.1,l(i.cyan,1),0,-2.78,14.03);let F=k?new I(0,0,1):new I(1,0,0),W=[new mn(F,13.3),new mn(F.clone().negate(),13.3)],j=new rn({color:"#b8c2dc",roughness:.35,metalness:.6,clippingPlanes:W}),$=new ke({clippingPlanes:W,map:_(512,128,Lt=>{Lt.fillStyle="#9aa6c6",Lt.fillRect(0,0,512,128),Lt.fillStyle="#ffe7b5";for(let Rt=0;Rt<4;Rt++)Lt.fillRect(24+Rt*122,20,88,52);Lt.fillStyle="#2f6bff",Lt.fillRect(0,88,512,16)})}),pt=f(z);for(let Lt=0;Lt<4;Lt++)h(pt,4.3,1.15,.3,j,Lt*4.5,-2.6,14.1),c(pt,new $e(4.2,1.05),$,Lt*4.5,-2.02,14.27,!1);S.push(Lt=>pt.position.x=(Lt*5.5+k*21)%52-34),["A","I"].forEach((Lt,Rt)=>c(z,new or(.36,28),new ke({map:_(128,128,_e=>{_e.fillStyle=Rt?"#ff5fb4":"#2f7bff",_e.fillRect(0,0,128,128),_e.fillStyle="#fff",_e.font="700 88px 'Helvetica Neue', Arial, sans-serif",_e.textAlign="center",_e.textBaseline="middle",_e.fillText(Lt,64,70)})}),-.45+Rt*.9,-.57,14.05,!1))});let K={},tt=(T,k,z,F,W)=>{let j=f(t,k,0,z);W(j);let $=c(j,r,new ke({visible:!1}),0,F/2,0,!1);$.scale.set(5.8,F,5.8),$.userData.stop=T;let pt=c(j,new Ji(4,4.2,4,1,Math.PI/4),new ke({color:i.cyan,transparent:!0,opacity:0}),0,.03,0,!1);pt.rotation.x=-s,K[T]={g:j,hit:$,ring:pt,height:F,lift:0}},vt=(T,k,z,F,W,j,$)=>{for(let pt=0;pt<k;pt++){let Lt=-z/2+z*pt/(k-1);u(T,.16,.19,F,$,Lt,W,j,14),h(T,.46,.12,.46,$,Lt,W+F,j)}},Pt=(T,k,z,F,W,j,$)=>{let pt=_(2048,96,(Rt,_e,ge)=>{Rt.fillStyle="#05070f",Rt.fillRect(0,0,_e,ge),Rt.fillStyle=z,Rt.font="700 62px 'Segoe UI', Arial, sans-serif",Rt.textBaseline="middle";let Ye=Rt.measureText(k).width;Rt.save(),Rt.scale(_e/Ye,1),Rt.fillText(k,0,ge/2+4),Rt.restore()});pt.wrapS=_s,pt.repeat.x=.34;let Lt=new ke({map:pt,toneMapped:!1});p(T,Rt=>c(Rt,new $e(F,W),Lt,0,j,$,!1)),S.push(Rt=>pt.offset.x=Rt*.035%1)},ut=(T,k,z,F,W)=>{for(let j of[-.32,.32])for(let $ of[-.32,.32])h(T,.07,.6,.07,o("#59648f"),k+j,z,F+$);u(T,.52,.52,.8,o("#96603c",.9),k,z+.6,F,16),u(T,.02,.6,.42,o("#5b3a26",.9),k,z+1.4,F,16),c(T,new Cn(.54,.035,6,28),l(W,1.8),k,z+1,F,!1).rotation.x=s};tt("skills",-8,-8,13,T=>{let k=x(6,10,"#2a335f",["#ffe0a3",i.cyan,"#dff6ff"]);h(T,5.1,.4,5.1,o("#3a4577"),0,-.05,0),[[4.5,2.7,.35],[3.7,3.7,3.05],[2.8,2.2,6.75],[1.9,1.3,8.95]].forEach(([W,j,$],pt)=>{h(T,W,j,W,k,0,$,0),R(T,W+.05,W+.05,$+j,pt%2?i.violet:i.cyan)}),u(T,.3,.75,.9,o("#aab6dd",.3,.8),0,10.25,0,8),u(T,.04,.12,2.2,o("#aab6dd",.3,.8),0,11.1,0,8),d(T,.14,l(i.red,2.4),0,13.3,0),v(T,["SKILLS"],i.cyan,3.7,1.35,1.95,2.25),Pt(T,"PYTHON   \u25B2   STATISTICS   \u25B2   TIME SERIES   \u25B2   SQL   \u25B2   MACHINE LEARNING   \u25B2   R   \u25B2   ",i.green,4.5,.46,.8,2.29),p(T,W=>{h(W,3.2,2.8,.12,o("#070b1a"),0,3.5,1.88);let j=4.2;for(let $=0;$<9;$++){let pt=(m()-.4)*.85,Lt=Math.max(.12,Math.abs(pt)),Rt=pt>0?i.green:i.red,_e=tn.clamp(Math.min(j,j+pt),3.75,5.4);h(W,.19,Lt,.05,l(Rt,1.5),-1.32+$*.33,_e,1.97),h(W,.045,Lt+.36,.04,l(Rt,1.2),-1.32+$*.33,_e-.18,1.96),j=tn.clamp(j+pt,3.9,5.5)}});let z=f(T,2.45,.35,2.45,Math.PI/4),F=o("#c08a3e",.3,.8);h(z,.4,.42,.95,F,0,.25,0),h(z,.32,.32,.34,F,0,.3,.6);for(let W of[-.13,.13]){for(let j of[-.34,.34])h(z,.11,.28,.11,F,W,0,j);h(z,.05,.2,.05,l(i.white,1.3),W*1.5,.6,.66),h(z,.06,.05,.02,l(i.red,2.2),W*.7,.48,.78)}}),tt("vault",8,0,6.4,T=>{let k=o("#aab3d3",.65);h(T,5.3,.2,5.3,k,0,-.05,0),h(T,5,.2,5,k,0,.15,0),h(T,3.5,3,3.5,o("#46517f",.6),0,.35,0),h(T,4.9,.55,4.9,k,0,3.35,0),h(T,5.1,.16,5.1,o("#cbd3ec",.6),0,3.9,0),R(T,5.12,5.12,4.08,i.amber),h(T,4.7,1,4.7,k,0,4.06,0),p(T,z=>{vt(z,6,4.3,2.85,.35,2.15,k);let F=new vs([[-2.5,0],[2.5,0],[0,1.15]].map($=>new ct(...$)));c(z,new hr(F,{depth:4.9,bevelEnabled:!1}),k,0,5.05,-2.45);for(let $ of[-1,1]){let pt=h(z,2.76,.07,.07,l(i.amber,1.5),$*1.25,5.59,2.47);pt.rotation.z=-$*Math.atan(1.15/2.5)}[.3,.42,.62,.42,.3].forEach(($,pt)=>{let Lt=-1.1+pt*.55;h(z,.16,$,.12,o("#eef2ff",.6),Lt,5.1,2.48),d(z,.075,o("#eef2ff",.6),Lt,5.17+$,2.5)});let W=u(z,.92,.92,.25,o("#c3cbe6",.25,.85),0,0,1.85,40);W.rotation.x=s,W.position.y=1.75,c(z,new Cn(.98,.055,8,44),l(i.amber,1.7),0,1.75,1.98,!1);let j=f(z,0,1.75,2.05);for(let $=0;$<3;$++){let pt=c(j,r,o("#3b4570",.3,.8),0,0,0);pt.scale.set(1.1,.1,.08),pt.rotation.z=$*Math.PI/3}S.push($=>j.rotation.z=Math.sin($*.5)*1.6)}),v(T,["DATA PRIVACY"],i.amber,4.2,.82,4.57,2.32),Pt(T,"0110 1001 0011 1010 0101 1100 1001 0110 0011 1101 0100 1011 ",i.amber,4.86,.34,3.62,2.47)}),tt("mint",8,-8,8.6,T=>{h(T,5.1,.4,5.1,o("#4a3a6a"),0,-.05,0),h(T,3.9,6.2,3.9,x(5,7,"#2c2148",["#ffd9a0",i.pink]),0,.35,0),R(T,3.95,3.95,6.55,i.pink);let k=[["INFORM","#1450ff","#ffffff"],["PERSUADE","#ff2f7e","#fff3c4"],["ENTERTAIN","#ffb300","#33104a"]].map(([W,j,$])=>new ke({color:"#d5d5dd",map:_(512,192,(pt,Lt,Rt)=>{pt.fillStyle=j,pt.fillRect(0,0,Lt,Rt),pt.fillStyle=$,pt.font="800 84px 'Segoe UI', Arial, sans-serif",pt.textAlign="center",pt.textBaseline="middle",pt.fillText(W,Lt/2,82,Lt-40),pt.font="600 30px 'Segoe UI', Arial, sans-serif",pt.fillText("> write a prompt to "+W.toLowerCase(),Lt/2,152,Lt-40)})})),z=[];p(T,W=>{[2.75,1.45].forEach((j,$)=>{h(W,3.7,1.24,.14,o("#0a0d1c"),0,j-.62,2),z.push([c(W,new $e(3.55,1.1),k[$],0,j,2.09,!1),$])}),h(W,3.7,1.24,.14,o("#0a0d1c"),0,5.18,2),z.push([c(W,new $e(3.55,1.1),k[2],0,5.8,2.09,!1),2])}),S.push(W=>z.forEach(([j,$])=>j.material=k[(Math.floor(W/2.6)+$)%3])),v(T,["MINT"],i.pink,3.9,1.1,4.3,1.95),u(T,.05,.07,2.1,o("#aab6dd",.3,.8),0,6.55,0,8);let F=c(T,new ur(.46,1),new rn({color:"#ffffff",emissive:i.pink,emissiveIntensity:.7,roughness:.15,metalness:.5,flatShading:!0}),0,8,0,!1);S.push(W=>{F.position.y=7.75+Math.cos(W*.45)*.65,F.rotation.y=W})}),tt("library",0,-8,6.6,T=>{let k=o("#b9c3cf",.7);h(T,5.3,.2,5.3,k,0,-.05,0),h(T,5,.2,5,k,0,.15,0),h(T,3.7,2.1,3.7,o("#3d5f62"),0,.35,0),h(T,4.9,.95,4.9,k,0,2.45,0),R(T,4.95,4.95,3.42,i.green),p(T,W=>{vt(W,5,4.2,1.95,.35,2.15,k);for(let j of[-1.05,0,1.05])h(W,.62,1.15,.08,l("#ffdca6",.95),j,.35,1.88),c(W,new or(.31,20,0,Math.PI),l("#ffdca6",.95),j,1.5,1.92,!1)}),v(T,["HYNEST"],i.green,4.6,.75,2.93,2.36);let z=f(T,0,3.42,0);["#d9574a","#e8a83c","#3f9c86","#4a6fd1","#8a5bd0"].forEach((W,j)=>{let $=f(z,0,j*.5,0,(j%3-1)*.1);h($,3,.08,2.5,o(W)),h($,3,.08,2.5,o(W),0,.4,0),h($,.1,.46,2.5,o(W),-1.46,0,0),h($,2.8,.32,2.35,o("#efe6d2",.95),.02,.08,0)});for(let W of[-1.75,1.75])for(let j of[-1.5,1.5])u(T,.07,.07,3,o("#8fa0c8",.35,.8),W,3.42,j,10);let F=f(T);h(F,3.8,.22,3.3,o("#5b6a96",.35,.7)),R(F,3.82,3.32,.1,i.green),S.push(W=>{let j=.78+.22*Math.cos(W*.8);z.scale.y=j,F.position.y=3.44+2.5*j});for(let[W,j,$]of[[-1.5,2.72,0],[1.6,2.72,0]]){let pt=f(T,W,.1,j,$),Lt=o("#d3dbe6",.4,.4);h(pt,.42,.18,.55,o("#76839f")),h(pt,.3,.3,.45,Lt,0,.18,-.02),h(pt,.42,.42,.16,o("#c58d3f",.6),0,.36,.16),h(pt,.26,.26,.18,Lt,0,.44,.24);for(let Rt of[-.06,.06])h(pt,.05,.05,.02,l(i.green,2.2),Rt,.58,.34)}}),tt("market",-8,0,8.8,T=>{h(T,5.1,.4,5.1,o("#4a4157"),0,-.05,0);let k=f(T,0,0,0,Math.PI/4),z=$=>{let pt=new vs;return pt.moveTo(-2.35-$,1.65+$),pt.lineTo(-.36-$,-2.35),pt.absarc(0,-2.35,.36+$,Math.PI,Math.PI*2,!1),pt.lineTo(2.35+$,1.65+$),pt.closePath(),pt},F=($,pt,Lt,Rt)=>{let _e=c(k,new hr(z(Lt),{depth:pt,bevelEnabled:!1,curveSegments:14}),Rt,0,$,0,!Rt.isMeshBasicMaterial);_e.rotation.x=-s},W=x(4,4,"#a98f78",["#ffd89a","#fff0cf","#ffe7b5"]);for(let $ of[W.map,W.emissiveMap])$.wrapS=$.wrapT=_s,$.repeat.set(.5,.42);let j=o("#cdb79c",.8);F(.35,1.5,.05,j),F(1.85,.12,.14,j),F(1.97,5.6,0,W),F(5.95,.12,.1,j),F(7.57,.22,.12,j),F(7.79,.3,.3,j),F(8.09,.07,.32,l(i.amber,1.4)),F(8.16,.3,.08,j),h(k,2.3,1.2,.9,l("#ffd595",.9),0,.35,2.5),h(k,2.5,.12,1.1,o("#6d5a48"),0,2.72,2.5);for(let $=0;$<7;$++)h(k,.36,.08,.7,o($%2?"#fff1dc":"#2f9d5f"),-1.08+$*.36,1.5,3.15).rotation.x=.4;["#3f9c86","#e8a83c","#8a5bd0","#d9574a"].forEach(($,pt)=>{h(k,.42,.28,.34,o("#8a6239"),-.8+pt*.53,.35,3.12),h(k,.35,.1,.27,o($),-.8+pt*.53,.61,3.12)}),E(k,["CAT-SR"],i.amber,2.7,.95,0,2.24,3.02)}),tt("shield",-8,8,8,T=>{let k=o("#6fc0a6",.55,.25),z=o("#4f9683",.6,.25);h(T,5.1,.4,5.1,o("#33506a"),0,-.05,0),h(T,2.7,.5,2.7,o("#a99c88",.9),0,.35,0),u(T,.95,1.2,1.5,o("#bdb09b",.9),0,.85,0,4).rotation.y=Math.PI/4;let F=f(T,0,2.35,0,Math.PI/4);u(F,.42,.78,2.1,k,0,0,0,9);for(let Rt=0;Rt<9;Rt++)h(F,.09,2,.09,z,Math.cos(Rt*.698)*.6,0,Math.sin(Rt*.698)*.6).rotation.set(Math.sin(Rt*.698)*-.16,0,Math.cos(Rt*.698)*.16);h(F,.95,.42,.55,k,0,1.95,0),d(F,.29,k,0,2.66,0).castShadow=!0,h(F,.34,.08,.04,l(i.cyan,2),0,2.66,.27),u(F,.34,.31,.12,z,0,2.83,0,18);for(let Rt=0;Rt<7;Rt++){let _e=Rt/6*Math.PI,ge=h(F,.05,.42,.05,l(i.cyan,1.4),Math.cos(_e)*.42,2.86+Math.sin(_e)*.2,0);ge.rotation.z=_e-s}let W=h(F,.2,1.3,.2,k,.55,2.2,0);W.rotation.z=-.16,u(F,.24,.1,.3,o("#d6a94a",.3,.8),.68,3.45,0,12);let j=c(F,new ha(.19,.6,10),l(i.amber,2),.68,4.02,0,!1);h(F,.42,.68,.1,l("#5fd8ff",.9),-.5,1.35,.42).rotation.set(-.2,.3,.15);let pt=c(T,new ur(2.75,2),new ke({color:i.cyan,wireframe:!0,transparent:!0,opacity:.16}),0,3.3,0,!1);pt.scale.y=1.32;let Lt=[0,1,2].map(()=>c(T,new ya(.16),l(i.red,2.2),0,0,0,!1));S.push(Rt=>{j.scale.set(1,1+Math.sin(Rt*9)*.12,1),pt.rotation.y=Rt*.12,pt.material.opacity=.16+.06*Math.sin(Rt*2),Lt.forEach((_e,ge)=>{let Ye=Rt*.35+ge/3,Vn=Math.abs(Ye%1-.5),li=ge*2.1+Math.floor(Ye)*1.3;_e.position.set(Math.cos(li)*(2.8+Vn*3),3.6+Vn*2,Math.sin(li)*(2.8+Vn*3))})}),v(T,["ADAPTIVE DEFENSE"],i.cyan,3.9,.9,.85,2.5)}),tt("cinema",0,8,6,T=>{h(T,5.1,.4,5.1,o("#43376f"),0,-.05,0),h(T,4.3,3.3,4.3,o("#3a2d6b"),0,.35,0),h(T,4.6,.22,4.6,o("#251c4c"),0,3.65,0),R(T,4.64,4.64,3.87,i.violet),p(T,j=>{for(let $ of[-.85,0,.85])h(j,.68,1.25,.1,l("#ffd3f0",.85),$,.36,2.17);h(j,3.9,.26,1,o("#5a48a0"),0,1.83,2.55),[i.red,"#4f8dff",i.red].forEach(($,pt)=>h(j,4.62,.07,.07,l($,1.8),0,3.28+pt*.13,2.2)),h(j,4,.06,.05,l(i.red,1.9),0,1.86,3.06);for(let $ of[-1.3,-.43,.43,1.3])h(j,.16,1.5,.1,o("#c9b7f0",.6),$,.36,2.2);for(let $=0;$<12;$++)d(j,.075,l($%2?i.amber:i.pink,2),-1.8+$*.327,1.95,3.08)}),v(T,["FEDHYPERGNN"],i.violet,3.9,.95,2.66,2.15);let k=f(T,2.25,0,2.25,Math.PI/4),z=_(128,768,(j,$,pt)=>{j.fillStyle="#c81f55",j.fillRect(0,0,$,pt),j.strokeStyle="#ffcf5c",j.lineWidth=10,j.strokeRect(8,8,$-16,pt-16),j.fillStyle="#fff3cf",j.font="800 84px 'Segoe UI', Arial, sans-serif",j.textAlign="center",j.textBaseline="middle",["R","A","D","I","O","","C","I","T","Y"].forEach((Lt,Rt)=>j.fillText(Lt,$/2,58+Rt*74-(Rt>5?32:0)))});h(k,.68,3.75,.2,o("#7a1236"),0,2.4,.25),c(k,new $e(.62,3.65),new ke({map:z,color:"#e8e0e4"}),0,4.28,.37,!1);let F=f(T,-.7,4.85,-.7,Math.PI/4),W=f(F);c(W,new Cn(.85,.09,8,36),l(i.violet,1.7),0,0,0,!1);for(let j=0;j<5;j++)c(W,new Cn(.2,.05,6,18),l(i.pink,1.7),Math.cos(j*1.2566)*.48,Math.sin(j*1.2566)*.48,0,!1);S.push(j=>W.rotation.z=j*.6)}),tt("work",8,8,4.4,T=>{h(T,5.1,.4,5.1,o("#2b5862"),0,-.05,0);let k=o("#e8f1f4",.6);h(T,4.3,.75,4.3,k,0,.35,0);for(let F=0;F<4;F++){let W=1.35+F*.2;u(T,W+.12,W,.38,k,0,1.15+F*.48,0,44),u(T,W-.05,W-.05,.1,l(i.green,.45),0,1.53+F*.48,0,44)}d(T,.55,new rn({color:"#c7f7ff",transparent:!0,opacity:.5,roughness:.1}),0,3.05,0),d(T,.2,l(i.cyan,1.4),0,3.2,0);let z=c(T,new Cn(1.5,.07,10,56),l(i.green,1.9),0,3.6,0,!1);z.rotation.x=s,S.push(F=>{z.position.y=3.65+Math.sin(F*1.4)*.28,z.scale.setScalar(1+.05*Math.sin(F*2.8))}),v(T,["PROJECTS"],i.green,3.2,.85,.78,2.2)}),tt("about",0,0,10,T=>{let k=o("#d9d6cb",.7),z="#9fd4ff",F=(W,j,$,pt)=>{let Lt=f(T,W,-.05,j,W+j);Lt.scale.setScalar($),u(Lt,.07,.13,1.1,o("#7a5a44",.9),0,0,0,8);let Rt=[[0,1.2,0],[-.5,1.65,.2],[.5,1.6,-.15],[.1,1.75,.5],[-.1,1.7,-.5],[-.3,2.2,.05],[.35,2.15,.15],[0,2.6,0]].map(ge=>new I(...ge));Rt.forEach(ge=>d(Lt,.13,l(pt,1.3),ge.x,ge.y,ge.z));let _e=[];Rt.forEach((ge,Ye)=>Rt.forEach((Vn,li)=>li>Ye&&ge.distanceTo(Vn)<.95&&_e.push(ge,Vn))),Lt.add(new Xi(new Te().setFromPoints(_e),new Li({color:pt,transparent:!0,opacity:.7})))};for(let[W,j,$]of[[-2.45,2.45,.8],[2.45,-2.45,.8],[-2.45,-2.45,.9]])F(W,j,$,i.green);for(let W=0;W<4;W++)h(T,5.3-W*.32,.17,5.3-W*.32,k,0,-.05+W*.17,0);h(T,3.3,2.3,3.3,o("#c9c5b8",.8),0,.62,0),p(T,W=>{h(W,1,1.5,.05,l("#ffd89a",.9),0,.65,1.66),vt(W,7,3.5,1.95,.63,1.98,k)}),h(T,4.35,.75,4.35,k,0,2.58,0),R(T,4.4,4.4,3.36,z),p(T,W=>E(W,["COLUMBIA UNIVERSITY"],z,4.1,.62,0,2.95,2.36,"#0c2340")),h(T,3.3,.7,3.3,k,0,3.33,0),u(T,1.45,1.55,.75,k,0,4.03,0,8),u(T,1.5,1.5,.08,l(z,1.3),0,4.76,0,40),c(T,new Sn(1.4,36,14,0,Math.PI*2,0,s),o("#a9c3c0",.5,.3),0,4.84,0)});let V={vault:[["BROAD ST","WALL ST"],["BROAD ST","EXCHANGE PL"]],mint:[["BROADWAY","W 42 ST"],["7 AV","W 42 ST"]],library:[["5 AV","W 42 ST"],["5 AV","W 40 ST"]],skills:[["5 AV","W 34 ST"],["5 AV","W 33 ST"]],market:[["5 AV","E 23 ST"],["BROADWAY","E 23 ST"]],shield:[["LIBERTY ISLAND","NY HARBOR"],["LIBERTY ISLAND","NY HARBOR"]],cinema:[["6 AV","W 50 ST"],["6 AV","W 51 ST"]],work:[["5 AV","E 89 ST"],["5 AV","E 88 ST"]],about:[["BROADWAY","W 116 ST"],["AMSTERDAM AV","W 116 ST"]]},et=T=>{let k=.75+T.length*.15,z=_(k*160,80,(F,W,j)=>{F.fillStyle="#0a7a4b",F.fillRect(0,0,W,j),F.strokeStyle=F.fillStyle="#f4fff9",F.lineWidth=3,F.strokeRect(5,5,W-10,j-10),F.font="700 46px 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",F.textAlign="center",F.textBaseline="middle",F.fillText(T,W/2,j/2+3,W-26)});return{width:k,face:new ke({map:z,toneMapped:!1})}},_t={},Vt=T=>_t[T]||=et(T),dt=(T,{width:k,face:z},F)=>{h(T,k+.05,.53,.05,o("#0a5a38"),0,F-.265,.1),c(T,new $e(k,.48),z,0,F,.135,!1)},mt=[];for(let[T,[k,z]]of Object.entries(V)){let{x:F,z:W}=K[T].g.position;for(let[j,$,pt,Lt]of[[-5.32,2.68,k,!0],[2.68,-5.32,z,!0],[-2.75,2.75,k,!1]]){let Rt=f(t,F+j,0,W+$);u(Rt,.06,.08,3.2,o("#8b95ad",.4,.7),0,-.05,0,10),dt(Rt,Vt(pt[1]),2.35),dt(f(Rt,0,0,0,s),Vt(pt[0]),2.92),Rt.userData={size:0,id:T,far:Lt},mt.push(Rt)}}let pe=(T,k)=>{let z=T*2,F=(k%(z*4)+z*4)%(z*4),W=Math.floor(F/z),j=F-W*z-T;return[[j,T,s],[T,-j,Math.PI],[-j,-T,-s],[-T,j,0]][W]},Xt=()=>{let T=f(t),k=o("#ffc21a",.35,.2);h(T,.66,.26,1.35,k,0,.1,0),h(T,.56,.26,.68,o("#11182e",.2,.5),0,.36,-.06),h(T,.58,.05,.62,k,0,.62,-.06),h(T,.32,.1,.12,l("#fff3b8",1.3),0,.67,.1),u(T,.09,.09,.13,l(i.cyan,1.7),0,.67,-.16,12);for(let F of[-.22,.22]){h(T,.14,.09,.03,l(i.white,1.8),F,.2,.68),h(T,.14,.08,.03,l(i.red,1.6),F,.2,-.68);for(let W of[-.42,.42])h(T,.12,.22,.26,o("#0a0c16"),F*1.36,-.05,W)}let z=c(T,new Ji(.75,.8,32),new ke({color:i.cyan,transparent:!0,side:Mn}),0,.02,0,!1);return z.rotation.x=-s,S.push(F=>{let W=F*.7%1;z.scale.setScalar(.6+W*.9),z.material.opacity=.7*(1-W)}),T},te=[[4.5,0,2.2],[4.5,18,2.2],[3.5,5,-1.9],[12.5,0,2.8],[12.5,34,2.8],[12.5,70,2.8],[11.5,20,-2.4],[11.5,60,-2.4]].map(([T,k,z])=>({m:Xt(),r:T,o:k,v:z}));S.push(T=>te.forEach(({m:k,r:z,o:F,v:W})=>{let[j,$,pt]=pe(z,T*W+F);k.position.set(j,0,$),k.rotation.y=pt+(W<0?Math.PI:0)}));let oe=[i.cyan,i.pink].map(T=>{let k=f(t);h(k,.5,.16,.5,o("#dfe5f7",.4,.4)),h(k,.42,.3,.42,o("#c98d4c"),0,-.34,0);for(let z of[-.42,.42])for(let F of[-.42,.42])u(k,.22,.22,.03,l(T,1.1),z,.14,F,16);return k});S.push(T=>oe.forEach((k,z)=>{let F=T*(z?-.17:.22)+z*2,W=z?6:12;k.position.set(Math.cos(F)*W,8.6+z*2.6+Math.sin(T*1.1+z)*.4,Math.sin(F)*W),k.rotation.y=-F}));let lt=new Float32Array(420*3);for(let T=0;T<420;T++){let k=m()*6.283,z=30+m()*70;lt.set([Math.cos(k)*z,-18+m()*62,Math.sin(k)*z],T*3)}t.add(new aa(new Te().setAttribute("position",new gn(lt,3)),new ar({color:"#7d92dd",size:.22,transparent:!0,opacity:.75})));let xt=6,yt=["home","story","lead"],zt=["home","story","psg","lead","uni","me","vault","mint","library","skills","market","shield","cinema","work","about"],St=zt.length-1,re={home:["","Salem"],story:["","How I was drawn to AI"],psg:["","PSG College of Technology"],lead:["","Leading at PSG"],uni:["","Columbia University"],me:["","About me"],vault:["New York Stock Exchange","Privacy"],mint:["Times Square","Language models"],library:["New York Public Library","Compression"],skills:["Empire State Building","Skills"],market:["Flatiron Building","Recommendation"],shield:["Statue of Liberty","Security"],cinema:["Radio City Music Hall","Private recommendation"],work:["Guggenheim Museum","Projects"],about:["Low Library, Columbia","Contact"]},Gt=T=>document.getElementById(T),ee=new Mc(e,Kn);ee.enableDamping=!0,ee.enablePan=!1,ee.enableZoom=!1,ee.minPolarAngle=.75,ee.minAzimuthAngle=Math.PI/4-.75,ee.maxAzimuthAngle=Math.PI/4+.75,Kn.style.touchAction="pan-y";let nt=new Tc(Hn),Tt=new Cc(t,e);nt.addPass(Tt),nt.addPass(new wr(new ct(256,256),.32,.55,.9)),nt.addPass(new Rc);let P=1,Et=1,Mt=-1,ne=!1,at=null,It=new ct,Ht=()=>zt[Math.max(xt,Mt)],Wt=Gp(Gn,Hn,ki),C="globe",y=0,q=!1;function ft(){let T=P>640,k=Ht(),z=K[k],F={to:new I,pos:new I,fov:32,shift:new ct(T?Math.min(210,P*.16):0,T?0:Et*.21)};if(ne&&Mt===St){let W=Math.max(50,16.5/(Math.tan(tn.degToRad(16))*e.aspect));F.to.set(0,2.3,0),F.pos.set(1,.78,1).setLength(W).add(F.to),t.fog.near=W+15,t.fog.far=W+90,T&&(F.shift.x*=.62)}else if(ne){F.to.set(z.g.position.x,z.height*.42,z.g.position.z);let W=k==="skills"?[.42,.72,1]:k==="market"||k==="library"?[.5,.6,1]:[1,.5,1];F.pos.set(...W).setLength((z.height*1.5+13)*(T?1:1.55)).add(F.to)}else{let W=T?Math.max(13.5,z.height*1.55):Math.max(17,z.height*2.3);F.fov=50,F.to.set(z.g.position.x,z.height*.47,z.g.position.z),F.pos.set(.7,0,1).setLength(W).add(F.to).setY(2.7)}return F}let ht=({position:T,userData:k})=>(k.far?!ne&&Mt>=xt&&k.id===Ht():ne)&&T.distanceTo(e.position)>7;function wt(T){ee.target.copy(T.to),e.position.copy(T.pos),e.fov=T.fov,It.copy(T.shift),e.setViewOffset(P,Et,It.x,It.y,P,Et),e.lookAt(T.to),ee.maxPolarAngle=Math.max(1.38,Math.acos((T.pos.y-T.to.y)/T.pos.distanceTo(T.to))+.01),ee.enabled=C==="city"}function Dt(){P=Gn.clientWidth,Et=Gn.clientHeight;let T=Math.min(devicePixelRatio||1,1.75);Hn.setPixelRatio(T),Hn.setSize(P,Et,!1),nt.setPixelRatio(T),nt.setSize(P,Et),e.aspect=P/Et,Wt.resize(P,Et,T),at?at.v=ft():wt(ft())}let ot=zt.map((T,k)=>{let z=document.createElement("button");return z.type="button",z.className="dot",z.setAttribute("aria-label",`Stop ${k+1}: ${re[T][1]}`),z.addEventListener("click",()=>it(k)),Gt("dots").append(z),z});function it(T){if(T>St&&(ne=!1,T=0),T<0||T===Mt)return;Mt=T,T===St&&(ne=!0);let k=zt[T],z=k==="me"||k==="skills"?`<h3>${re[k][1]}</h3>`:"";Vp.innerHTML=z,fe(null),Vp.append(...document.querySelector(`main [data-stop="${k==="me"?"about":k==="about"?"contact":k}"]`).cloneNode(!0).childNodes),zc.hidden=!0,Gn.classList.add("open"),yt.includes(k)?Ct(""):(Ct(re[k][1]),Gt("chapter").classList.toggle("on",!ki)),Gt("count").textContent=`${T+1} of ${St+1}`,Gt("back").disabled=T===0,Gt("next").textContent=T===St?"Start again":"Next",ot.forEach((F,W)=>W===T?F.setAttribute("aria-current","step"):F.removeAttribute("aria-current")),T<xt?(at=null,ee.enabled=!1,jt("globe",()=>yt.includes(k)?Wt.show(k,Ct,st):Wt.to(k,st))):C==="city"?L():(Wt.to("dive"),jt("city",L))}function Ct(T,k=""){let z=Gt("chapter");z.classList.toggle("on",!!T&&!ki),T&&(Gt("topic").textContent=T,z.querySelector("span").textContent=k,(k||T.endsWith("."))&&z.getAnimations().forEach(F=>F.finish()))}function jt(T,k){clearTimeout(y);let z=()=>{C!==T&&(C=T,Wt.hide(),T==="city"&&wt(ft())),Kn.classList.remove("dip"),k(T)};if(C===T)return z();y=setTimeout(()=>{Kn.classList.add("dip"),y=setTimeout(z,ki?0:450)},ki?0:T==="city"?1e3:0)}function L(T){let k=Ht(),z=!!T,F=ft(),W=e.position.distanceTo(F.pos),j=z?1:tn.clamp(W/4.2,1.6,3);at={t:ki?1:0,time:j,from:ee.target.clone(),a:e.position.clone(),f0:e.fov,s0:It.clone(),v:F,walk:!ne&&!z},ee.enabled=!1,zt.slice(xt).forEach(($,pt)=>{let Lt=K[$],Rt=ne||$===k;Rt&&!Lt.want&&(Lt.wait=ki?0:ne?j*.35+pt*.12:j*.55),Rt||(Lt.wait=0),Lt.want=Rt})}function st(){at&&wt(at.v),at=null,Gt("chapter").classList.remove("on"),zc.hidden=!1,zc.scrollTop=0,Gn.contains(document.activeElement)||zc.focus({preventScroll:!0})}Gt("back").disabled=!0,Gt("next").addEventListener("click",()=>Wt.skip()||it(Mt+1)),Gt("back").addEventListener("click",()=>it(Mt-1)),Gn.addEventListener("keydown",T=>{T.key==="ArrowRight"&&Mt<St&&(Wt.skip()||it(Mt+1)),T.key==="ArrowLeft"&&it(Mt-1)});let At=new La,bt=new ct,Ut=T=>{let k=Kn.getBoundingClientRect();bt.set((T.clientX-k.left)/k.width*2-1,-((T.clientY-k.top)/k.height)*2+1),At.setFromCamera(bt,e);let z=At.intersectObjects(Object.values(K).filter(F=>F.want).map(F=>F.hit),!1);return z.length?z[0].object.userData.stop:null},Nt=null,ie=null,gt=null;function fe(T,k){gt=T;let z=Gt("spot");if(z.hidden=!T,!T)return;z.textContent=re[T][0];let F=Gn.getBoundingClientRect(),W=Math.min(k.clientX-F.left+16,P-z.offsetWidth-8),j=Math.max(k.clientY-F.top-z.offsetHeight-10,8);z.style.transform=`translate(${W}px,${j}px)`}Kn.addEventListener("pointerdown",T=>Nt=Gn.classList.contains("loading")?null:[T.clientX,T.clientY]),Kn.addEventListener("pointerup",T=>{if(at||!Nt||Math.hypot(T.clientX-Nt[0],T.clientY-Nt[1])>7)return;if(Mt<0)return it(0);if(C==="globe")return;let k=Ut(T);k&&it(ne?zt.indexOf(k):Mt+1)}),Kn.addEventListener("pointerdown",T=>ie=C==="globe"?[T.clientX,T.clientY]:null);for(let T of["pointerup","pointercancel"])addEventListener(T,()=>ie=null);Kn.addEventListener("pointermove",T=>{ie&&(Wt.turn(T.clientX-ie[0],T.clientY-ie[1]),ie=[T.clientX,T.clientY]),T.pointerType==="mouse"&&(fe(at||C==="globe"?null:Ut(T),T),Kn.classList.toggle("over",!!gt||Mt<0))}),Kn.addEventListener("pointerleave",()=>fe(null));let Kt=!0,kt=0,me=0;for(let T of Object.values(K))Object.assign(T,{pop:0,wait:0,want:!1});t.fog.near=60,Dt(),new IntersectionObserver(([T])=>Kt=T.isIntersecting).observe(Gn),new ResizeObserver(Dt).observe(Gn);let Fe=T=>T*T*(3-2*T),Ln=T=>1+2.7*Math.pow(T-1,3)+1.7*Math.pow(T-1,2);Hn.setAnimationLoop(T=>{let k=Math.min(.05,(T-kt)/1e3);if(kt=T,!(!Kt||document.hidden||document.querySelector("dialog[open]"))){if(ki||(me+=k),Tt.scene=C==="globe"?Wt.scene:t,Tt.camera=C==="globe"?Wt.camera:e,C==="globe"){!q&&!Gn.classList.contains("loading")&&(q=!0,Mt<0&&Wt.to("name",()=>Hn.compileAsync(t,e))),Wt.frame(k),nt.render(),Gn.dataset.ready="true";return}S.forEach(z=>z(me+4));for(let[z,F]of Object.entries(K)){F.wait>0?F.wait-=k:F.pop=ki?+F.want:tn.clamp(F.pop+(F.want?k/.75:-k/.4),0,1);let W=F.want?Ln(F.pop):F.pop*F.pop;F.g.visible=W>.01,F.g.scale.set(.7+.3*W,Math.max(.01,W),.7+.3*W),F.lift+=((z===gt||Mt>=xt&&Mt<St&&z===Ht()?1:0)-F.lift)*Math.min(1,k*9),F.ring.material.opacity=F.lift}for(let z of mt){let F=z.userData;F.size+=((ht(z)?1:0)-F.size)*Math.min(1,k*7),z.visible=F.size>.02,z.scale.setScalar(Math.max(.01,F.size))}if(at){let{v:z}=at;at.t=Math.min(1,at.t+k/at.time);let F=Fe(at.t);ee.target.lerpVectors(at.from,z.to,Fe(Math.min(1,at.t*1.35))),e.position.lerpVectors(at.a,z.pos,F),at.walk&&(e.position.y+=Math.sin(at.t*at.time*9)*.06*Math.sin(at.t*Math.PI)),e.fov=tn.lerp(at.f0,z.fov,F),It.lerpVectors(at.s0,z.shift,F),e.setViewOffset(P,Et,It.x,It.y,P,Et),e.lookAt(ee.target),at.t===1&&st()}else ee.update();nt.render(),Gn.dataset.ready="true"}})}});Qx();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
