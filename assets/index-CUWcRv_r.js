const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./MoonPost-pEVi1YNo.js","./CodeBlock-Dy7MkCa5.js","./CodeBlock-CpkHc1ny.css","./Footnote-CZQbfJ1X.js","./Footnote-QNMOfMfE.css","./CramerPost-CSxUdx9z.js","./CramerPost-Dh9y2edU.css","./CellularAutomataPost-Dpw9i9DB.js","./CellularAutomataPost-B0ybst46.css","./ShadersPost-COP5ox7F.js","./ShadersPost-CsWqU08l.css","./NestedWidgetsPost-D1NCudoF.js","./NestedWidgetsPost-KQh_8mvl.css"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
* @vue/shared v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**//*! #__NO_SIDE_EFFECTS__ */function Af(n,e){const t=new Set(n.split(","));return i=>t.has(i)}const bt={},zs=[],$n=()=>{},V0=()=>!1,Ol=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),Cf=n=>n.startsWith("onUpdate:"),ln=Object.assign,Rf=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},H0=Object.prototype.hasOwnProperty,at=(n,e)=>H0.call(n,e),We=Array.isArray,Vs=n=>ra(n)==="[object Map]",kl=n=>ra(n)==="[object Set]",Id=n=>ra(n)==="[object Date]",Ze=n=>typeof n=="function",Nt=n=>typeof n=="string",Ti=n=>typeof n=="symbol",St=n=>n!==null&&typeof n=="object",tm=n=>(St(n)||Ze(n))&&Ze(n.then)&&Ze(n.catch),nm=Object.prototype.toString,ra=n=>nm.call(n),G0=n=>ra(n).slice(8,-1),im=n=>ra(n)==="[object Object]",Pf=n=>Nt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,Ro=Af(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),Bl=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},W0=/-(\w)/g,si=Bl(n=>n.replace(W0,(e,t)=>t?t.toUpperCase():"")),$0=/\B([A-Z])/g,Tr=Bl(n=>n.replace($0,"-$1").toLowerCase()),zl=Bl(n=>n.charAt(0).toUpperCase()+n.slice(1)),cc=Bl(n=>n?`on${zl(n)}`:""),yr=(n,e)=>!Object.is(n,e),Ja=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},rm=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},fu=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let Dd;const sm=()=>Dd||(Dd=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function bi(n){if(We(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],r=Nt(i)?K0(i):bi(i);if(r)for(const s in r)e[s]=r[s]}return e}else if(Nt(n)||St(n))return n}const X0=/;(?![^(]*\))/g,q0=/:([^]+)/,Y0=/\/\*[^]*?\*\//g;function K0(n){const e={};return n.replace(Y0,"").split(X0).forEach(t=>{if(t){const i=t.split(q0);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function pt(n){let e="";if(Nt(n))e=n;else if(We(n))for(let t=0;t<n.length;t++){const i=pt(n[t]);i&&(e+=i+" ")}else if(St(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const j0="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",Z0=Af(j0);function om(n){return!!n||n===""}function J0(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=Vl(n[i],e[i]);return t}function Vl(n,e){if(n===e)return!0;let t=Id(n),i=Id(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=Ti(n),i=Ti(e),t||i)return n===e;if(t=We(n),i=We(e),t||i)return t&&i?J0(n,e):!1;if(t=St(n),i=St(e),t||i){if(!t||!i)return!1;const r=Object.keys(n).length,s=Object.keys(e).length;if(r!==s)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=e.hasOwnProperty(o);if(a&&!l||!a&&l||!Vl(n[o],e[o]))return!1}}return String(n)===String(e)}function am(n,e){return n.findIndex(t=>Vl(t,e))}const lm=n=>!!(n&&n.__v_isRef===!0),he=n=>Nt(n)?n:n==null?"":We(n)||St(n)&&(n.toString===nm||!Ze(n.toString))?lm(n)?he(n.value):JSON.stringify(n,cm,2):String(n),cm=(n,e)=>lm(e)?cm(n,e.value):Vs(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,r],s)=>(t[uc(i,s)+" =>"]=r,t),{})}:kl(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>uc(t))}:Ti(e)?uc(e):St(e)&&!We(e)&&!im(e)?String(e):e,uc=(n,e="")=>{var t;return Ti(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let ni;class Q0{constructor(e=!1){this.detached=e,this._active=!0,this.effects=[],this.cleanups=[],this.parent=ni,!e&&ni&&(this.index=(ni.scopes||(ni.scopes=[])).push(this)-1)}get active(){return this._active}run(e){if(this._active){const t=ni;try{return ni=this,e()}finally{ni=t}}}on(){ni=this}off(){ni=this.parent}stop(e){if(this._active){let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.scopes)for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);if(!this.detached&&this.parent&&!e){const r=this.parent.scopes.pop();r&&r!==this&&(this.parent.scopes[this.index]=r,r.index=this.index)}this.parent=void 0,this._active=!1}}}function ev(n,e=ni){e&&e.active&&e.effects.push(n)}function tv(){return ni}let Qr;class Lf{constructor(e,t,i,r){this.fn=e,this.trigger=t,this.scheduler=i,this.active=!0,this.deps=[],this._dirtyLevel=4,this._trackId=0,this._runnings=0,this._shouldSchedule=!1,this._depsLength=0,ev(this,r)}get dirty(){if(this._dirtyLevel===2||this._dirtyLevel===3){this._dirtyLevel=1,Ar();for(let e=0;e<this._depsLength;e++){const t=this.deps[e];if(t.computed&&(nv(t.computed),this._dirtyLevel>=4))break}this._dirtyLevel===1&&(this._dirtyLevel=0),Cr()}return this._dirtyLevel>=4}set dirty(e){this._dirtyLevel=e?4:0}run(){if(this._dirtyLevel=0,!this.active)return this.fn();let e=hr,t=Qr;try{return hr=!0,Qr=this,this._runnings++,Ud(this),this.fn()}finally{Nd(this),this._runnings--,Qr=t,hr=e}}stop(){this.active&&(Ud(this),Nd(this),this.onStop&&this.onStop(),this.active=!1)}}function nv(n){return n.value}function Ud(n){n._trackId++,n._depsLength=0}function Nd(n){if(n.deps.length>n._depsLength){for(let e=n._depsLength;e<n.deps.length;e++)um(n.deps[e],n);n.deps.length=n._depsLength}}function um(n,e){const t=n.get(e);t!==void 0&&e._trackId!==t&&(n.delete(e),n.size===0&&n.cleanup())}let hr=!0,du=0;const fm=[];function Ar(){fm.push(hr),hr=!1}function Cr(){const n=fm.pop();hr=n===void 0?!0:n}function If(){du++}function Df(){for(du--;!du&&hu.length;)hu.shift()()}function dm(n,e,t){if(e.get(n)!==n._trackId){e.set(n,n._trackId);const i=n.deps[n._depsLength];i!==e?(i&&um(i,n),n.deps[n._depsLength++]=e):n._depsLength++}}const hu=[];function hm(n,e,t){If();for(const i of n.keys()){let r;i._dirtyLevel<e&&(r??(r=n.get(i)===i._trackId))&&(i._shouldSchedule||(i._shouldSchedule=i._dirtyLevel===0),i._dirtyLevel=e),i._shouldSchedule&&(r??(r=n.get(i)===i._trackId))&&(i.trigger(),(!i._runnings||i.allowRecurse)&&i._dirtyLevel!==2&&(i._shouldSchedule=!1,i.scheduler&&hu.push(i.scheduler)))}Df()}const pm=(n,e)=>{const t=new Map;return t.cleanup=n,t.computed=e,t},pu=new WeakMap,es=Symbol(""),mu=Symbol("");function Mn(n,e,t){if(hr&&Qr){let i=pu.get(n);i||pu.set(n,i=new Map);let r=i.get(t);r||i.set(t,r=pm(()=>i.delete(t))),dm(Qr,r)}}function Gi(n,e,t,i,r,s){const o=pu.get(n);if(!o)return;let a=[];if(e==="clear")a=[...o.values()];else if(t==="length"&&We(n)){const l=Number(i);o.forEach((c,u)=>{(u==="length"||!Ti(u)&&u>=l)&&a.push(c)})}else switch(t!==void 0&&a.push(o.get(t)),e){case"add":We(n)?Pf(t)&&a.push(o.get("length")):(a.push(o.get(es)),Vs(n)&&a.push(o.get(mu)));break;case"delete":We(n)||(a.push(o.get(es)),Vs(n)&&a.push(o.get(mu)));break;case"set":Vs(n)&&a.push(o.get(es));break}If();for(const l of a)l&&hm(l,4);Df()}const iv=Af("__proto__,__v_isRef,__isVue"),mm=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(Ti)),Fd=rv();function rv(){const n={};return["includes","indexOf","lastIndexOf"].forEach(e=>{n[e]=function(...t){const i=ht(this);for(let s=0,o=this.length;s<o;s++)Mn(i,"get",s+"");const r=i[e](...t);return r===-1||r===!1?i[e](...t.map(ht)):r}}),["push","pop","shift","unshift","splice"].forEach(e=>{n[e]=function(...t){Ar(),If();const i=ht(this)[e].apply(this,t);return Df(),Cr(),i}}),n}function sv(n){Ti(n)||(n=String(n));const e=ht(this);return Mn(e,"has",n),e.hasOwnProperty(n)}class gm{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){const r=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!r;if(t==="__v_isReadonly")return r;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(r?s?vv:ym:s?xm:vm).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const o=We(e);if(!r){if(o&&at(Fd,t))return Reflect.get(Fd,t,i);if(t==="hasOwnProperty")return sv}const a=Reflect.get(e,t,i);return(Ti(t)?mm.has(t):iv(t))||(r||Mn(e,"get",t),s)?a:wn(a)?o&&Pf(t)?a:a.value:St(a)?r?bm(a):Gl(a):a}}class _m extends gm{constructor(e=!1){super(!1,e)}set(e,t,i,r){let s=e[t];if(!this._isShallow){const l=as(s);if(!Js(i)&&!as(i)&&(s=ht(s),i=ht(i)),!We(e)&&wn(s)&&!wn(i))return l?!1:(s.value=i,!0)}const o=We(e)&&Pf(t)?Number(t)<e.length:at(e,t),a=Reflect.set(e,t,i,r);return e===ht(r)&&(o?yr(i,s)&&Gi(e,"set",t,i):Gi(e,"add",t,i)),a}deleteProperty(e,t){const i=at(e,t);e[t];const r=Reflect.deleteProperty(e,t);return r&&i&&Gi(e,"delete",t,void 0),r}has(e,t){const i=Reflect.has(e,t);return(!Ti(t)||!mm.has(t))&&Mn(e,"has",t),i}ownKeys(e){return Mn(e,"iterate",We(e)?"length":es),Reflect.ownKeys(e)}}class ov extends gm{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const av=new _m,lv=new ov,cv=new _m(!0);const Uf=n=>n,Hl=n=>Reflect.getPrototypeOf(n);function _a(n,e,t=!1,i=!1){n=n.__v_raw;const r=ht(n),s=ht(e);t||(yr(e,s)&&Mn(r,"get",e),Mn(r,"get",s));const{has:o}=Hl(r),a=i?Uf:t?Of:Vo;if(o.call(r,e))return a(n.get(e));if(o.call(r,s))return a(n.get(s));n!==r&&n.get(e)}function va(n,e=!1){const t=this.__v_raw,i=ht(t),r=ht(n);return e||(yr(n,r)&&Mn(i,"has",n),Mn(i,"has",r)),n===r?t.has(n):t.has(n)||t.has(r)}function xa(n,e=!1){return n=n.__v_raw,!e&&Mn(ht(n),"iterate",es),Reflect.get(n,"size",n)}function Od(n,e=!1){!e&&!Js(n)&&!as(n)&&(n=ht(n));const t=ht(this);return Hl(t).has.call(t,n)||(t.add(n),Gi(t,"add",n,n)),this}function kd(n,e,t=!1){!t&&!Js(e)&&!as(e)&&(e=ht(e));const i=ht(this),{has:r,get:s}=Hl(i);let o=r.call(i,n);o||(n=ht(n),o=r.call(i,n));const a=s.call(i,n);return i.set(n,e),o?yr(e,a)&&Gi(i,"set",n,e):Gi(i,"add",n,e),this}function Bd(n){const e=ht(this),{has:t,get:i}=Hl(e);let r=t.call(e,n);r||(n=ht(n),r=t.call(e,n)),i&&i.call(e,n);const s=e.delete(n);return r&&Gi(e,"delete",n,void 0),s}function zd(){const n=ht(this),e=n.size!==0,t=n.clear();return e&&Gi(n,"clear",void 0,void 0),t}function ya(n,e){return function(i,r){const s=this,o=s.__v_raw,a=ht(o),l=e?Uf:n?Of:Vo;return!n&&Mn(a,"iterate",es),o.forEach((c,u)=>i.call(r,l(c),l(u),s))}}function Sa(n,e,t){return function(...i){const r=this.__v_raw,s=ht(r),o=Vs(s),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=r[n](...i),u=t?Uf:e?Of:Vo;return!e&&Mn(s,"iterate",l?mu:es),{next(){const{value:f,done:d}=c.next();return d?{value:f,done:d}:{value:a?[u(f[0]),u(f[1])]:u(f),done:d}},[Symbol.iterator](){return this}}}}function Qi(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function uv(){const n={get(s){return _a(this,s)},get size(){return xa(this)},has:va,add:Od,set:kd,delete:Bd,clear:zd,forEach:ya(!1,!1)},e={get(s){return _a(this,s,!1,!0)},get size(){return xa(this)},has:va,add(s){return Od.call(this,s,!0)},set(s,o){return kd.call(this,s,o,!0)},delete:Bd,clear:zd,forEach:ya(!1,!0)},t={get(s){return _a(this,s,!0)},get size(){return xa(this,!0)},has(s){return va.call(this,s,!0)},add:Qi("add"),set:Qi("set"),delete:Qi("delete"),clear:Qi("clear"),forEach:ya(!0,!1)},i={get(s){return _a(this,s,!0,!0)},get size(){return xa(this,!0)},has(s){return va.call(this,s,!0)},add:Qi("add"),set:Qi("set"),delete:Qi("delete"),clear:Qi("clear"),forEach:ya(!0,!0)};return["keys","values","entries",Symbol.iterator].forEach(s=>{n[s]=Sa(s,!1,!1),t[s]=Sa(s,!0,!1),e[s]=Sa(s,!1,!0),i[s]=Sa(s,!0,!0)}),[n,t,e,i]}const[fv,dv,hv,pv]=uv();function Nf(n,e){const t=e?n?pv:hv:n?dv:fv;return(i,r,s)=>r==="__v_isReactive"?!n:r==="__v_isReadonly"?n:r==="__v_raw"?i:Reflect.get(at(t,r)&&r in i?t:i,r,s)}const mv={get:Nf(!1,!1)},gv={get:Nf(!1,!0)},_v={get:Nf(!0,!1)};const vm=new WeakMap,xm=new WeakMap,ym=new WeakMap,vv=new WeakMap;function xv(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function yv(n){return n.__v_skip||!Object.isExtensible(n)?0:xv(G0(n))}function Gl(n){return as(n)?n:Ff(n,!1,av,mv,vm)}function Sm(n){return Ff(n,!1,cv,gv,xm)}function bm(n){return Ff(n,!0,lv,_v,ym)}function Ff(n,e,t,i,r){if(!St(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=r.get(n);if(s)return s;const o=yv(n);if(o===0)return n;const a=new Proxy(n,o===2?i:t);return r.set(n,a),a}function Po(n){return as(n)?Po(n.__v_raw):!!(n&&n.__v_isReactive)}function as(n){return!!(n&&n.__v_isReadonly)}function Js(n){return!!(n&&n.__v_isShallow)}function Mm(n){return n?!!n.__v_raw:!1}function ht(n){const e=n&&n.__v_raw;return e?ht(e):n}function Sv(n){return Object.isExtensible(n)&&rm(n,"__v_skip",!0),n}const Vo=n=>St(n)?Gl(n):n,Of=n=>St(n)?bm(n):n;class wm{constructor(e,t,i,r){this.getter=e,this._setter=t,this.dep=void 0,this.__v_isRef=!0,this.__v_isReadonly=!1,this.effect=new Lf(()=>e(this._value),()=>Qa(this,this.effect._dirtyLevel===2?2:3)),this.effect.computed=this,this.effect.active=this._cacheable=!r,this.__v_isReadonly=i}get value(){const e=ht(this);return(!e._cacheable||e.effect.dirty)&&yr(e._value,e._value=e.effect.run())&&Qa(e,4),Em(e),e.effect._dirtyLevel>=2&&Qa(e,2),e._value}set value(e){this._setter(e)}get _dirty(){return this.effect.dirty}set _dirty(e){this.effect.dirty=e}}function bv(n,e,t=!1){let i,r;const s=Ze(n);return s?(i=n,r=$n):(i=n.get,r=n.set),new wm(i,r,s||!r,t)}function Em(n){var e;hr&&Qr&&(n=ht(n),dm(Qr,(e=n.dep)!=null?e:n.dep=pm(()=>n.dep=void 0,n instanceof wm?n:void 0)))}function Qa(n,e=4,t,i){n=ht(n);const r=n.dep;r&&hm(r,e)}function wn(n){return!!(n&&n.__v_isRef===!0)}function Ie(n){return Am(n,!1)}function Tm(n){return Am(n,!0)}function Am(n,e){return wn(n)?n:new Mv(n,e)}class Mv{constructor(e,t){this.__v_isShallow=t,this.dep=void 0,this.__v_isRef=!0,this._rawValue=t?e:ht(e),this._value=t?e:Vo(e)}get value(){return Em(this),this._value}set value(e){const t=this.__v_isShallow||Js(e)||as(e);e=t?e:ht(e),yr(e,this._rawValue)&&(this._rawValue,this._rawValue=e,this._value=t?e:Vo(e),Qa(this,4))}}function Ve(n){return wn(n)?n.value:n}const wv={get:(n,e,t)=>Ve(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const r=n[e];return wn(r)&&!wn(t)?(r.value=t,!0):Reflect.set(n,e,t,i)}};function Cm(n){return Po(n)?n:new Proxy(n,wv)}/**
* @vue/runtime-core v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function pr(n,e,t,i){try{return i?n(...i):n()}catch(r){sa(r,e,t)}}function ri(n,e,t,i){if(Ze(n)){const r=pr(n,e,t,i);return r&&tm(r)&&r.catch(s=>{sa(s,e,t)}),r}if(We(n)){const r=[];for(let s=0;s<n.length;s++)r.push(ri(n[s],e,t,i));return r}}function sa(n,e,t,i=!0){const r=e?e.vnode:null;if(e){let s=e.parent;const o=e.proxy,a=`https://vuejs.org/error-reference/#runtime-${t}`;for(;s;){const c=s.ec;if(c){for(let u=0;u<c.length;u++)if(c[u](n,o,a)===!1)return}s=s.parent}const l=e.appContext.config.errorHandler;if(l){Ar(),pr(l,null,10,[n,o,a]),Cr();return}}Ev(n,t,r,i)}function Ev(n,e,t,i=!0){console.error(n)}let Ho=!1,gu=!1;const nn=[];let _i=0;const Hs=[];let or=null,Xr=0;const Rm=Promise.resolve();let kf=null;function Wl(n){const e=kf||Rm;return n?e.then(this?n.bind(this):n):e}function Tv(n){let e=_i+1,t=nn.length;for(;e<t;){const i=e+t>>>1,r=nn[i],s=Go(r);s<n||s===n&&r.pre?e=i+1:t=i}return e}function $l(n){(!nn.length||!nn.includes(n,Ho&&n.allowRecurse?_i+1:_i))&&(n.id==null?nn.push(n):nn.splice(Tv(n.id),0,n),Pm())}function Pm(){!Ho&&!gu&&(gu=!0,kf=Rm.then(Im))}function Av(n){const e=nn.indexOf(n);e>_i&&nn.splice(e,1)}function Cv(n){We(n)?Hs.push(...n):(!or||!or.includes(n,n.allowRecurse?Xr+1:Xr))&&Hs.push(n),Pm()}function Vd(n,e,t=Ho?_i+1:0){for(;t<nn.length;t++){const i=nn[t];if(i&&i.pre){if(n&&i.id!==n.uid)continue;nn.splice(t,1),t--,i()}}}function Lm(n){if(Hs.length){const e=[...new Set(Hs)].sort((t,i)=>Go(t)-Go(i));if(Hs.length=0,or){or.push(...e);return}for(or=e,Xr=0;Xr<or.length;Xr++){const t=or[Xr];t.active!==!1&&t()}or=null,Xr=0}}const Go=n=>n.id==null?1/0:n.id,Rv=(n,e)=>{const t=Go(n)-Go(e);if(t===0){if(n.pre&&!e.pre)return-1;if(e.pre&&!n.pre)return 1}return t};function Im(n){gu=!1,Ho=!0,nn.sort(Rv);try{for(_i=0;_i<nn.length;_i++){const e=nn[_i];e&&e.active!==!1&&pr(e,e.i,e.i?15:14)}}finally{_i=0,nn.length=0,Lm(),Ho=!1,kf=null,(nn.length||Hs.length)&&Im()}}let Qt=null,Xl=null;function pl(n){const e=Qt;return Qt=n,Xl=n&&n.type.__scopeId||null,e}function ai(n){Xl=n}function li(){Xl=null}function Dm(n,e=Qt,t){if(!e||n._n)return n;const i=(...r)=>{i._d&&th(-1);const s=pl(e);let o;try{o=n(...r)}finally{pl(s),i._d&&th(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function Wo(n,e){if(Qt===null)return n;const t=jl(Qt),i=n.dirs||(n.dirs=[]);for(let r=0;r<e.length;r++){let[s,o,a,l=bt]=e[r];s&&(Ze(s)&&(s={mounted:s,updated:s}),s.deep&&lr(o),i.push({dir:s,instance:t,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function Lr(n,e,t,i){const r=n.dirs,s=e&&e.dirs;for(let o=0;o<r.length;o++){const a=r[o];s&&(a.oldValue=s[o].value);let l=a.dir[i];l&&(Ar(),ri(l,t,8,[n.el,a,n,e]),Cr())}}function Um(n,e){n.shapeFlag&6&&n.component?Um(n.component.subTree,e):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}/*! #__NO_SIDE_EFFECTS__ */function jt(n,e){return Ze(n)?ln({name:n.name},e,{setup:n}):n}const Lo=n=>!!n.type.__asyncLoader;/*! #__NO_SIDE_EFFECTS__ */function Cn(n){Ze(n)&&(n={loader:n});const{loader:e,loadingComponent:t,errorComponent:i,delay:r=200,timeout:s,suspensible:o=!0,onError:a}=n;let l=null,c,u=0;const f=()=>(u++,l=null,d()),d=()=>{let h;return l||(h=l=e().catch(_=>{if(_=_ instanceof Error?_:new Error(String(_)),a)return new Promise((g,p)=>{a(_,()=>g(f()),()=>p(_),u+1)});throw _}).then(_=>h!==l&&l?l:(_&&(_.__esModule||_[Symbol.toStringTag]==="Module")&&(_=_.default),c=_,_)))};return jt({name:"AsyncComponentWrapper",__asyncLoader:d,get __asyncResolved(){return c},setup(){const h=Jt;if(c)return()=>fc(c,h);const _=S=>{l=null,sa(S,h,13,!i)};if(o&&h.suspense||aa)return d().then(S=>()=>fc(S,h)).catch(S=>(_(S),()=>i?yt(i,{error:S}):null));const g=Ie(!1),p=Ie(),m=Ie(!!r);return r&&setTimeout(()=>{m.value=!1},r),s!=null&&setTimeout(()=>{if(!g.value&&!p.value){const S=new Error(`Async component timed out after ${s}ms.`);_(S),p.value=S}},s),d().then(()=>{g.value=!0,h.parent&&Bf(h.parent.vnode)&&(h.parent.effect.dirty=!0,$l(h.parent.update))}).catch(S=>{_(S),p.value=S}),()=>{if(g.value&&c)return fc(c,h);if(p.value&&i)return yt(i,{error:p.value});if(t&&!m.value)return yt(t)}}})}function fc(n,e){const{ref:t,props:i,children:r,ce:s}=e.vnode,o=yt(n,i,r);return o.ref=t,o.ce=s,delete e.vnode.ce,o}const Bf=n=>n.type.__isKeepAlive;function Pv(n,e){Nm(n,"a",e)}function Lv(n,e){Nm(n,"da",e)}function Nm(n,e,t=Jt){const i=n.__wdc||(n.__wdc=()=>{let r=t;for(;r;){if(r.isDeactivated)return;r=r.parent}return n()});if(ql(e,i,t),t){let r=t.parent;for(;r&&r.parent;)Bf(r.parent.vnode)&&Iv(i,e,t,r),r=r.parent}}function Iv(n,e,t,i){const r=ql(e,n,i,!0);zf(()=>{Rf(i[e],r)},t)}function ql(n,e,t=Jt,i=!1){if(t){const r=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...o)=>{Ar();const a=oa(t),l=ri(e,t,n,o);return a(),Cr(),l});return i?r.unshift(s):r.push(s),s}}const Ki=n=>(e,t=Jt)=>{(!aa||n==="sp")&&ql(n,(...i)=>e(...i),t)},Dv=Ki("bm"),Ci=Ki("m"),Uv=Ki("bu"),Nv=Ki("u"),ji=Ki("bum"),zf=Ki("um"),Fv=Ki("sp"),Ov=Ki("rtg"),kv=Ki("rtc");function Bv(n,e=Jt){ql("ec",n,e)}const zv="components",Fm=Symbol.for("v-ndc");function Om(n){return Nt(n)?Vv(zv,n,!1)||n:n||Fm}function Vv(n,e,t=!0,i=!1){const r=Qt||Jt;if(r){const s=r.type;{const a=Dx(s,!1);if(a&&(a===e||a===si(e)||a===zl(si(e))))return s}const o=Hd(r[n]||s[n],e)||Hd(r.appContext[n],e);return!o&&i?s:o}}function Hd(n,e){return n&&(n[e]||n[si(e)]||n[zl(si(e))])}function wt(n,e,t,i){let r;const s=t;if(We(n)||Nt(n)){r=new Array(n.length);for(let o=0,a=n.length;o<a;o++)r[o]=e(n[o],o,void 0,s)}else if(typeof n=="number"){r=new Array(n);for(let o=0;o<n;o++)r[o]=e(o+1,o,void 0,s)}else if(St(n))if(n[Symbol.iterator])r=Array.from(n,(o,a)=>e(o,a,void 0,s));else{const o=Object.keys(n);r=new Array(o.length);for(let a=0,l=o.length;a<l;a++){const c=o[a];r[a]=e(n[c],c,a,s)}}else r=[];return r}function Vf(n,e,t={},i,r){if(Qt.isCE||Qt.parent&&Lo(Qt.parent)&&Qt.parent.isCE)return e!=="default"&&(t.name=e),yt("slot",t,i);let s=n[e];s&&s._c&&(s._d=!1),de();const o=s&&km(s(t)),a=ls(tt,{key:(t.key||o&&o.key||`_${e}`)+(!o&&i?"_fb":"")},o||[],o&&n._===1?64:-2);return!r&&a.scopeId&&(a.slotScopeIds=[a.scopeId+"-s"]),s&&s._c&&(s._d=!0),a}function km(n){return n.some(e=>ig(e)?!(e.type===Sr||e.type===tt&&!km(e.children)):!0)?n:null}const _u=n=>n?sg(n)?jl(n):_u(n.parent):null,Io=ln(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>_u(n.parent),$root:n=>_u(n.root),$emit:n=>n.emit,$options:n=>Hf(n),$forceUpdate:n=>n.f||(n.f=()=>{n.effect.dirty=!0,$l(n.update)}),$nextTick:n=>n.n||(n.n=Wl.bind(n.proxy)),$watch:n=>dx.bind(n)}),dc=(n,e)=>n!==bt&&!n.__isScriptSetup&&at(n,e),Hv={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:r,props:s,accessCache:o,type:a,appContext:l}=n;let c;if(e[0]!=="$"){const h=o[e];if(h!==void 0)switch(h){case 1:return i[e];case 2:return r[e];case 4:return t[e];case 3:return s[e]}else{if(dc(i,e))return o[e]=1,i[e];if(r!==bt&&at(r,e))return o[e]=2,r[e];if((c=n.propsOptions[0])&&at(c,e))return o[e]=3,s[e];if(t!==bt&&at(t,e))return o[e]=4,t[e];vu&&(o[e]=0)}}const u=Io[e];let f,d;if(u)return e==="$attrs"&&Mn(n.attrs,"get",""),u(n);if((f=a.__cssModules)&&(f=f[e]))return f;if(t!==bt&&at(t,e))return o[e]=4,t[e];if(d=l.config.globalProperties,at(d,e))return d[e]},set({_:n},e,t){const{data:i,setupState:r,ctx:s}=n;return dc(r,e)?(r[e]=t,!0):i!==bt&&at(i,e)?(i[e]=t,!0):at(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:r,propsOptions:s}},o){let a;return!!t[o]||n!==bt&&at(n,o)||dc(e,o)||(a=s[0])&&at(a,o)||at(i,o)||at(Io,o)||at(r.config.globalProperties,o)},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:at(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function Gd(n){return We(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let vu=!0;function Gv(n){const e=Hf(n),t=n.proxy,i=n.ctx;vu=!1,e.beforeCreate&&Wd(e.beforeCreate,n,"bc");const{data:r,computed:s,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:f,mounted:d,beforeUpdate:h,updated:_,activated:g,deactivated:p,beforeDestroy:m,beforeUnmount:S,destroyed:x,unmounted:T,render:L,renderTracked:A,renderTriggered:E,errorCaptured:P,serverPrefetch:y,expose:b,inheritAttrs:U,components:X,directives:H,filters:Z}=e;if(c&&Wv(c,i,null),o)for(const ne in o){const $=o[ne];Ze($)&&(i[ne]=$.bind(t))}if(r){const ne=r.call(t,t);St(ne)&&(n.data=Gl(ne))}if(vu=!0,s)for(const ne in s){const $=s[ne],Se=Ze($)?$.bind(t,t):Ze($.get)?$.get.bind(t,t):$n,ye=!Ze($)&&Ze($.set)?$.set.bind(t):$n,_e=Et({get:Se,set:ye});Object.defineProperty(i,ne,{enumerable:!0,configurable:!0,get:()=>_e.value,set:De=>_e.value=De})}if(a)for(const ne in a)Bm(a[ne],i,t,ne);if(l){const ne=Ze(l)?l.call(t):l;Reflect.ownKeys(ne).forEach($=>{Vm($,ne[$])})}u&&Wd(u,n,"c");function j(ne,$){We($)?$.forEach(Se=>ne(Se.bind(t))):$&&ne($.bind(t))}if(j(Dv,f),j(Ci,d),j(Uv,h),j(Nv,_),j(Pv,g),j(Lv,p),j(Bv,P),j(kv,A),j(Ov,E),j(ji,S),j(zf,T),j(Fv,y),We(b))if(b.length){const ne=n.exposed||(n.exposed={});b.forEach($=>{Object.defineProperty(ne,$,{get:()=>t[$],set:Se=>t[$]=Se})})}else n.exposed||(n.exposed={});L&&n.render===$n&&(n.render=L),U!=null&&(n.inheritAttrs=U),X&&(n.components=X),H&&(n.directives=H)}function Wv(n,e,t=$n){We(n)&&(n=xu(n));for(const i in n){const r=n[i];let s;St(r)?"default"in r?s=el(r.from||i,r.default,!0):s=el(r.from||i):s=el(r),wn(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:o=>s.value=o}):e[i]=s}}function Wd(n,e,t){ri(We(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function Bm(n,e,t,i){const r=i.includes(".")?eg(t,i):()=>t[i];if(Nt(n)){const s=e[n];Ze(s)&&Kn(r,s)}else if(Ze(n))Kn(r,n.bind(t));else if(St(n))if(We(n))n.forEach(s=>Bm(s,e,t,i));else{const s=Ze(n.handler)?n.handler.bind(t):e[n.handler];Ze(s)&&Kn(r,s,n)}}function Hf(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:r,optionsCache:s,config:{optionMergeStrategies:o}}=n.appContext,a=s.get(e);let l;return a?l=a:!r.length&&!t&&!i?l=e:(l={},r.length&&r.forEach(c=>ml(l,c,o,!0)),ml(l,e,o)),St(e)&&s.set(e,l),l}function ml(n,e,t,i=!1){const{mixins:r,extends:s}=e;s&&ml(n,s,t,!0),r&&r.forEach(o=>ml(n,o,t,!0));for(const o in e)if(!(i&&o==="expose")){const a=$v[o]||t&&t[o];n[o]=a?a(n[o],e[o]):e[o]}return n}const $v={data:$d,props:Xd,emits:Xd,methods:wo,computed:wo,beforeCreate:cn,created:cn,beforeMount:cn,mounted:cn,beforeUpdate:cn,updated:cn,beforeDestroy:cn,beforeUnmount:cn,destroyed:cn,unmounted:cn,activated:cn,deactivated:cn,errorCaptured:cn,serverPrefetch:cn,components:wo,directives:wo,watch:qv,provide:$d,inject:Xv};function $d(n,e){return e?n?function(){return ln(Ze(n)?n.call(this,this):n,Ze(e)?e.call(this,this):e)}:e:n}function Xv(n,e){return wo(xu(n),xu(e))}function xu(n){if(We(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function cn(n,e){return n?[...new Set([].concat(n,e))]:e}function wo(n,e){return n?ln(Object.create(null),n,e):e}function Xd(n,e){return n?We(n)&&We(e)?[...new Set([...n,...e])]:ln(Object.create(null),Gd(n),Gd(e??{})):e}function qv(n,e){if(!n)return e;if(!e)return n;const t=ln(Object.create(null),n);for(const i in e)t[i]=cn(n[i],e[i]);return t}function zm(){return{app:null,config:{isNativeTag:V0,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Yv=0;function Kv(n,e){return function(i,r=null){Ze(i)||(i=ln({},i)),r!=null&&!St(r)&&(r=null);const s=zm(),o=new WeakSet;let a=!1;const l=s.app={_uid:Yv++,_component:i,_props:r,_container:null,_context:s,_instance:null,version:Nx,get config(){return s.config},set config(c){},use(c,...u){return o.has(c)||(c&&Ze(c.install)?(o.add(c),c.install(l,...u)):Ze(c)&&(o.add(c),c(l,...u))),l},mixin(c){return s.mixins.includes(c)||s.mixins.push(c),l},component(c,u){return u?(s.components[c]=u,l):s.components[c]},directive(c,u){return u?(s.directives[c]=u,l):s.directives[c]},mount(c,u,f){if(!a){const d=yt(i,r);return d.appContext=s,f===!0?f="svg":f===!1&&(f=void 0),u&&e?e(d,c):n(d,c,f),a=!0,l._container=c,c.__vue_app__=l,jl(d.component)}},unmount(){a&&(n(null,l._container),delete l._container.__vue_app__)},provide(c,u){return s.provides[c]=u,l},runWithContext(c){const u=Do;Do=l;try{return c()}finally{Do=u}}};return l}}let Do=null;function Vm(n,e){if(Jt){let t=Jt.provides;const i=Jt.parent&&Jt.parent.provides;i===t&&(t=Jt.provides=Object.create(i)),t[n]=e}}function el(n,e,t=!1){const i=Jt||Qt;if(i||Do){const r=i?i.parent==null?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:Do._context.provides;if(r&&n in r)return r[n];if(arguments.length>1)return t&&Ze(e)?e.call(i&&i.proxy):e}}const Hm={},Gm=()=>Object.create(Hm),Wm=n=>Object.getPrototypeOf(n)===Hm;function jv(n,e,t,i=!1){const r={},s=Gm();n.propsDefaults=Object.create(null),$m(n,e,r,s);for(const o in n.propsOptions[0])o in r||(r[o]=void 0);t?n.props=i?r:Sm(r):n.type.props?n.props=r:n.props=s,n.attrs=s}function Zv(n,e,t,i){const{props:r,attrs:s,vnode:{patchFlag:o}}=n,a=ht(r),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let f=0;f<u.length;f++){let d=u[f];if(Yl(n.emitsOptions,d))continue;const h=e[d];if(l)if(at(s,d))h!==s[d]&&(s[d]=h,c=!0);else{const _=si(d);r[_]=yu(l,a,_,h,n,!1)}else h!==s[d]&&(s[d]=h,c=!0)}}}else{$m(n,e,r,s)&&(c=!0);let u;for(const f in a)(!e||!at(e,f)&&((u=Tr(f))===f||!at(e,u)))&&(l?t&&(t[f]!==void 0||t[u]!==void 0)&&(r[f]=yu(l,a,f,void 0,n,!0)):delete r[f]);if(s!==a)for(const f in s)(!e||!at(e,f))&&(delete s[f],c=!0)}c&&Gi(n.attrs,"set","")}function $m(n,e,t,i){const[r,s]=n.propsOptions;let o=!1,a;if(e)for(let l in e){if(Ro(l))continue;const c=e[l];let u;r&&at(r,u=si(l))?!s||!s.includes(u)?t[u]=c:(a||(a={}))[u]=c:Yl(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(s){const l=ht(t),c=a||bt;for(let u=0;u<s.length;u++){const f=s[u];t[f]=yu(r,l,f,c[f],n,!at(c,f))}}return o}function yu(n,e,t,i,r,s){const o=n[t];if(o!=null){const a=at(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Ze(l)){const{propsDefaults:c}=r;if(t in c)i=c[t];else{const u=oa(r);i=c[t]=l.call(null,e),u()}}else i=l}o[0]&&(s&&!a?i=!1:o[1]&&(i===""||i===Tr(t))&&(i=!0))}return i}const Jv=new WeakMap;function Xm(n,e,t=!1){const i=t?Jv:e.propsCache,r=i.get(n);if(r)return r;const s=n.props,o={},a=[];let l=!1;if(!Ze(n)){const u=f=>{l=!0;const[d,h]=Xm(f,e,!0);ln(o,d),h&&a.push(...h)};!t&&e.mixins.length&&e.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!s&&!l)return St(n)&&i.set(n,zs),zs;if(We(s))for(let u=0;u<s.length;u++){const f=si(s[u]);qd(f)&&(o[f]=bt)}else if(s)for(const u in s){const f=si(u);if(qd(f)){const d=s[u],h=o[f]=We(d)||Ze(d)?{type:d}:ln({},d);if(h){const _=jd(Boolean,h.type),g=jd(String,h.type);h[0]=_>-1,h[1]=g<0||_<g,(_>-1||at(h,"default"))&&a.push(f)}}}const c=[o,a];return St(n)&&i.set(n,c),c}function qd(n){return n[0]!=="$"&&!Ro(n)}function Yd(n){return n===null?"null":typeof n=="function"?n.name||"":typeof n=="object"&&n.constructor&&n.constructor.name||""}function Kd(n,e){return Yd(n)===Yd(e)}function jd(n,e){return We(e)?e.findIndex(t=>Kd(t,n)):Ze(e)&&Kd(e,n)?0:-1}const qm=n=>n[0]==="_"||n==="$stable",Gf=n=>We(n)?n.map(mi):[mi(n)],Qv=(n,e,t)=>{if(e._n)return e;const i=Dm((...r)=>Gf(e(...r)),t);return i._c=!1,i},Ym=(n,e,t)=>{const i=n._ctx;for(const r in n){if(qm(r))continue;const s=n[r];if(Ze(s))e[r]=Qv(r,s,i);else if(s!=null){const o=Gf(s);e[r]=()=>o}}},Km=(n,e)=>{const t=Gf(e);n.slots.default=()=>t},jm=(n,e,t)=>{for(const i in e)(t||i!=="_")&&(n[i]=e[i])},ex=(n,e,t)=>{const i=n.slots=Gm();if(n.vnode.shapeFlag&32){const r=e._;r?(jm(i,e,t),t&&rm(i,"_",r,!0)):Ym(e,i)}else e&&Km(n,e)},tx=(n,e,t)=>{const{vnode:i,slots:r}=n;let s=!0,o=bt;if(i.shapeFlag&32){const a=e._;a?t&&a===1?s=!1:jm(r,e,t):(s=!e.$stable,Ym(e,r)),o=e}else e&&(Km(n,e),o={default:1});if(s)for(const a in r)!qm(a)&&o[a]==null&&delete r[a]};function Su(n,e,t,i,r=!1){if(We(n)){n.forEach((d,h)=>Su(d,e&&(We(e)?e[h]:e),t,i,r));return}if(Lo(i)&&!r)return;const s=i.shapeFlag&4?jl(i.component):i.el,o=r?null:s,{i:a,r:l}=n,c=e&&e.r,u=a.refs===bt?a.refs={}:a.refs,f=a.setupState;if(c!=null&&c!==l&&(Nt(c)?(u[c]=null,at(f,c)&&(f[c]=null)):wn(c)&&(c.value=null)),Ze(l))pr(l,a,12,[o,u]);else{const d=Nt(l),h=wn(l);if(d||h){const _=()=>{if(n.f){const g=d?at(f,l)?f[l]:u[l]:l.value;r?We(g)&&Rf(g,s):We(g)?g.includes(s)||g.push(s):d?(u[l]=[s],at(f,l)&&(f[l]=u[l])):(l.value=[s],n.k&&(u[n.k]=l.value))}else d?(u[l]=o,at(f,l)&&(f[l]=o)):h&&(l.value=o,n.k&&(u[n.k]=o))};o?(_.id=-1,gn(_,t)):_()}}}const Zm=Symbol("_vte"),nx=n=>n.__isTeleport,Uo=n=>n&&(n.disabled||n.disabled===""),Zd=n=>typeof SVGElement<"u"&&n instanceof SVGElement,Jd=n=>typeof MathMLElement=="function"&&n instanceof MathMLElement,bu=(n,e)=>{const t=n&&n.to;return Nt(t)?e?e(t):null:t},ix={name:"Teleport",__isTeleport:!0,process(n,e,t,i,r,s,o,a,l,c){const{mc:u,pc:f,pbc:d,o:{insert:h,querySelector:_,createText:g,createComment:p}}=c,m=Uo(e.props);let{shapeFlag:S,children:x,dynamicChildren:T}=e;if(n==null){const L=e.el=g(""),A=e.anchor=g(""),E=e.target=bu(e.props,_),P=e.targetStart=g(""),y=e.targetAnchor=g("");h(L,t,i),h(A,t,i),P[Zm]=y,E&&(h(P,E),h(y,E),o==="svg"||Zd(E)?o="svg":(o==="mathml"||Jd(E))&&(o="mathml"));const b=(U,X)=>{S&16&&u(x,U,X,r,s,o,a,l)};m?b(t,A):E&&b(E,y)}else{e.el=n.el,e.targetStart=n.targetStart;const L=e.anchor=n.anchor,A=e.target=n.target,E=e.targetAnchor=n.targetAnchor,P=Uo(n.props),y=P?t:A,b=P?L:E;if(o==="svg"||Zd(A)?o="svg":(o==="mathml"||Jd(A))&&(o="mathml"),T?(d(n.dynamicChildren,T,y,r,s,o,a),Wf(n,e,!0)):l||f(n,e,y,b,r,s,o,a,!1),m)P?e.props&&n.props&&e.props.to!==n.props.to&&(e.props.to=n.props.to):ba(e,t,L,c,1);else if((e.props&&e.props.to)!==(n.props&&n.props.to)){const U=e.target=bu(e.props,_);U&&ba(e,U,null,c,0)}else P&&ba(e,A,E,c,1)}Jm(e)},remove(n,e,t,{um:i,o:{remove:r}},s){const{shapeFlag:o,children:a,anchor:l,targetStart:c,targetAnchor:u,target:f,props:d}=n;if(f&&(r(c),r(u)),s&&r(l),o&16){const h=s||!Uo(d);for(let _=0;_<a.length;_++){const g=a[_];i(g,e,t,h,!!g.dynamicChildren)}}},move:ba,hydrate:rx};function ba(n,e,t,{o:{insert:i},m:r},s=2){s===0&&i(n.targetAnchor,e,t);const{el:o,anchor:a,shapeFlag:l,children:c,props:u}=n,f=s===2;if(f&&i(o,e,t),(!f||Uo(u))&&l&16)for(let d=0;d<c.length;d++)r(c[d],e,t,2);f&&i(a,e,t)}function rx(n,e,t,i,r,s,{o:{nextSibling:o,parentNode:a,querySelector:l}},c){const u=e.target=bu(e.props,l);if(u){const f=u._lpa||u.firstChild;if(e.shapeFlag&16)if(Uo(e.props))e.anchor=c(o(n),e,a(n),t,i,r,s),e.targetAnchor=f;else{e.anchor=o(n);let d=f;for(;d;)if(d=o(d),d&&d.nodeType===8&&d.data==="teleport anchor"){e.targetAnchor=d,u._lpa=e.targetAnchor&&o(e.targetAnchor);break}c(f,e,u,t,i,r,s)}Jm(e)}return e.anchor&&o(e.anchor)}const AL=ix;function Jm(n){const e=n.ctx;if(e&&e.ut){let t=n.children[0].el;for(;t&&t!==n.targetAnchor;)t.nodeType===1&&t.setAttribute("data-v-owner",e.uid),t=t.nextSibling;e.ut()}}const gn=yx;function sx(n){return ox(n)}function ox(n,e){const t=sm();t.__VUE__=!0;const{insert:i,remove:r,patchProp:s,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:f,nextSibling:d,setScopeId:h=$n,insertStaticContent:_}=n,g=(I,N,K,Y=null,z=null,V=null,B=void 0,w=null,v=!!N.dynamicChildren)=>{if(I===N)return;I&&!mo(I,N)&&(Y=we(I),De(I,z,V,!0),I=null),N.patchFlag===-2&&(v=!1,N.dynamicChildren=null);const{type:M,ref:D,shapeFlag:F}=N;switch(M){case Kl:p(I,N,K,Y);break;case Sr:m(I,N,K,Y);break;case tl:I==null&&S(N,K,Y,B);break;case tt:X(I,N,K,Y,z,V,B,w,v);break;default:F&1?L(I,N,K,Y,z,V,B,w,v):F&6?H(I,N,K,Y,z,V,B,w,v):(F&64||F&128)&&M.process(I,N,K,Y,z,V,B,w,v,$e)}D!=null&&z&&Su(D,I&&I.ref,V,N||I,!N)},p=(I,N,K,Y)=>{if(I==null)i(N.el=a(N.children),K,Y);else{const z=N.el=I.el;N.children!==I.children&&c(z,N.children)}},m=(I,N,K,Y)=>{I==null?i(N.el=l(N.children||""),K,Y):N.el=I.el},S=(I,N,K,Y)=>{[I.el,I.anchor]=_(I.children,N,K,Y,I.el,I.anchor)},x=({el:I,anchor:N},K,Y)=>{let z;for(;I&&I!==N;)z=d(I),i(I,K,Y),I=z;i(N,K,Y)},T=({el:I,anchor:N})=>{let K;for(;I&&I!==N;)K=d(I),r(I),I=K;r(N)},L=(I,N,K,Y,z,V,B,w,v)=>{N.type==="svg"?B="svg":N.type==="math"&&(B="mathml"),I==null?A(N,K,Y,z,V,B,w,v):y(I,N,z,V,B,w,v)},A=(I,N,K,Y,z,V,B,w)=>{let v,M;const{props:D,shapeFlag:F,transition:O,dirs:J}=I;if(v=I.el=o(I.type,V,D&&D.is,D),F&8?u(v,I.children):F&16&&P(I.children,v,null,Y,z,hc(I,V),B,w),J&&Lr(I,null,Y,"created"),E(v,I,I.scopeId,B,Y),D){for(const te in D)te!=="value"&&!Ro(te)&&s(v,te,null,D[te],V,Y);"value"in D&&s(v,"value",null,D.value,V),(M=D.onVnodeBeforeMount)&&di(M,Y,I)}J&&Lr(I,null,Y,"beforeMount");const Q=ax(z,O);Q&&O.beforeEnter(v),i(v,N,K),((M=D&&D.onVnodeMounted)||Q||J)&&gn(()=>{M&&di(M,Y,I),Q&&O.enter(v),J&&Lr(I,null,Y,"mounted")},z)},E=(I,N,K,Y,z)=>{if(K&&h(I,K),Y)for(let V=0;V<Y.length;V++)h(I,Y[V]);if(z){let V=z.subTree;if(N===V){const B=z.vnode;E(I,B,B.scopeId,B.slotScopeIds,z.parent)}}},P=(I,N,K,Y,z,V,B,w,v=0)=>{for(let M=v;M<I.length;M++){const D=I[M]=w?ar(I[M]):mi(I[M]);g(null,D,N,K,Y,z,V,B,w)}},y=(I,N,K,Y,z,V,B)=>{const w=N.el=I.el;let{patchFlag:v,dynamicChildren:M,dirs:D}=N;v|=I.patchFlag&16;const F=I.props||bt,O=N.props||bt;let J;if(K&&Ir(K,!1),(J=O.onVnodeBeforeUpdate)&&di(J,K,N,I),D&&Lr(N,I,K,"beforeUpdate"),K&&Ir(K,!0),(F.innerHTML&&O.innerHTML==null||F.textContent&&O.textContent==null)&&u(w,""),M?b(I.dynamicChildren,M,w,K,Y,hc(N,z),V):B||$(I,N,w,null,K,Y,hc(N,z),V,!1),v>0){if(v&16)U(w,F,O,K,z);else if(v&2&&F.class!==O.class&&s(w,"class",null,O.class,z),v&4&&s(w,"style",F.style,O.style,z),v&8){const Q=N.dynamicProps;for(let te=0;te<Q.length;te++){const le=Q[te],se=F[le],me=O[le];(me!==se||le==="value")&&s(w,le,se,me,z,K)}}v&1&&I.children!==N.children&&u(w,N.children)}else!B&&M==null&&U(w,F,O,K,z);((J=O.onVnodeUpdated)||D)&&gn(()=>{J&&di(J,K,N,I),D&&Lr(N,I,K,"updated")},Y)},b=(I,N,K,Y,z,V,B)=>{for(let w=0;w<N.length;w++){const v=I[w],M=N[w],D=v.el&&(v.type===tt||!mo(v,M)||v.shapeFlag&70)?f(v.el):K;g(v,M,D,null,Y,z,V,B,!0)}},U=(I,N,K,Y,z)=>{if(N!==K){if(N!==bt)for(const V in N)!Ro(V)&&!(V in K)&&s(I,V,N[V],null,z,Y);for(const V in K){if(Ro(V))continue;const B=K[V],w=N[V];B!==w&&V!=="value"&&s(I,V,w,B,z,Y)}"value"in K&&s(I,"value",N.value,K.value,z)}},X=(I,N,K,Y,z,V,B,w,v)=>{const M=N.el=I?I.el:a(""),D=N.anchor=I?I.anchor:a("");let{patchFlag:F,dynamicChildren:O,slotScopeIds:J}=N;J&&(w=w?w.concat(J):J),I==null?(i(M,K,Y),i(D,K,Y),P(N.children||[],K,D,z,V,B,w,v)):F>0&&F&64&&O&&I.dynamicChildren?(b(I.dynamicChildren,O,K,z,V,B,w),(N.key!=null||z&&N===z.subTree)&&Wf(I,N,!0)):$(I,N,K,D,z,V,B,w,v)},H=(I,N,K,Y,z,V,B,w,v)=>{N.slotScopeIds=w,I==null?N.shapeFlag&512?z.ctx.activate(N,K,Y,B,v):Z(N,K,Y,z,V,B,v):ae(I,N,v)},Z=(I,N,K,Y,z,V,B)=>{const w=I.component=Cx(I,Y,z);if(Bf(I)&&(w.ctx.renderer=$e),Rx(w,!1,B),w.asyncDep){if(z&&z.registerDep(w,j,B),!I.el){const v=w.subTree=yt(Sr);m(null,v,N,K)}}else j(w,I,N,K,z,V,B)},ae=(I,N,K)=>{const Y=N.component=I.component;if(_x(I,N,K))if(Y.asyncDep&&!Y.asyncResolved){ne(Y,N,K);return}else Y.next=N,Av(Y.update),Y.effect.dirty=!0,Y.update();else N.el=I.el,Y.vnode=N},j=(I,N,K,Y,z,V,B)=>{const w=()=>{if(I.isMounted){let{next:D,bu:F,u:O,parent:J,vnode:Q}=I;{const Ue=Qm(I);if(Ue){D&&(D.el=Q.el,ne(I,D,B)),Ue.asyncDep.then(()=>{I.isUnmounted||w()});return}}let te=D,le;Ir(I,!1),D?(D.el=Q.el,ne(I,D,B)):D=Q,F&&Ja(F),(le=D.props&&D.props.onVnodeBeforeUpdate)&&di(le,J,D,Q),Ir(I,!0);const se=pc(I),me=I.subTree;I.subTree=se,g(me,se,f(me.el),we(me),I,z,V),D.el=se.el,te===null&&vx(I,se.el),O&&gn(O,z),(le=D.props&&D.props.onVnodeUpdated)&&gn(()=>di(le,J,D,Q),z)}else{let D;const{el:F,props:O}=N,{bm:J,m:Q,parent:te}=I,le=Lo(N);if(Ir(I,!1),J&&Ja(J),!le&&(D=O&&O.onVnodeBeforeMount)&&di(D,te,N),Ir(I,!0),F&&k){const se=()=>{I.subTree=pc(I),k(F,I.subTree,I,z,null)};le?N.type.__asyncLoader().then(()=>!I.isUnmounted&&se()):se()}else{const se=I.subTree=pc(I);g(null,se,K,Y,I,z,V),N.el=se.el}if(Q&&gn(Q,z),!le&&(D=O&&O.onVnodeMounted)){const se=N;gn(()=>di(D,te,se),z)}(N.shapeFlag&256||te&&Lo(te.vnode)&&te.vnode.shapeFlag&256)&&I.a&&gn(I.a,z),I.isMounted=!0,N=K=Y=null}},v=I.effect=new Lf(w,$n,()=>$l(M),I.scope),M=I.update=()=>{v.dirty&&v.run()};M.i=I,M.id=I.uid,Ir(I,!0),M()},ne=(I,N,K)=>{N.component=I;const Y=I.vnode.props;I.vnode=N,I.next=null,Zv(I,N.props,Y,K),tx(I,N.children,K),Ar(),Vd(I),Cr()},$=(I,N,K,Y,z,V,B,w,v=!1)=>{const M=I&&I.children,D=I?I.shapeFlag:0,F=N.children,{patchFlag:O,shapeFlag:J}=N;if(O>0){if(O&128){ye(M,F,K,Y,z,V,B,w,v);return}else if(O&256){Se(M,F,K,Y,z,V,B,w,v);return}}J&8?(D&16&&Ee(M,z,V),F!==M&&u(K,F)):D&16?J&16?ye(M,F,K,Y,z,V,B,w,v):Ee(M,z,V,!0):(D&8&&u(K,""),J&16&&P(F,K,Y,z,V,B,w,v))},Se=(I,N,K,Y,z,V,B,w,v)=>{I=I||zs,N=N||zs;const M=I.length,D=N.length,F=Math.min(M,D);let O;for(O=0;O<F;O++){const J=N[O]=v?ar(N[O]):mi(N[O]);g(I[O],J,K,null,z,V,B,w,v)}M>D?Ee(I,z,V,!0,!1,F):P(N,K,Y,z,V,B,w,v,F)},ye=(I,N,K,Y,z,V,B,w,v)=>{let M=0;const D=N.length;let F=I.length-1,O=D-1;for(;M<=F&&M<=O;){const J=I[M],Q=N[M]=v?ar(N[M]):mi(N[M]);if(mo(J,Q))g(J,Q,K,null,z,V,B,w,v);else break;M++}for(;M<=F&&M<=O;){const J=I[F],Q=N[O]=v?ar(N[O]):mi(N[O]);if(mo(J,Q))g(J,Q,K,null,z,V,B,w,v);else break;F--,O--}if(M>F){if(M<=O){const J=O+1,Q=J<D?N[J].el:Y;for(;M<=O;)g(null,N[M]=v?ar(N[M]):mi(N[M]),K,Q,z,V,B,w,v),M++}}else if(M>O)for(;M<=F;)De(I[M],z,V,!0),M++;else{const J=M,Q=M,te=new Map;for(M=Q;M<=O;M++){const Pe=N[M]=v?ar(N[M]):mi(N[M]);Pe.key!=null&&te.set(Pe.key,M)}let le,se=0;const me=O-Q+1;let Ue=!1,Ce=0;const ve=new Array(me);for(M=0;M<me;M++)ve[M]=0;for(M=J;M<=F;M++){const Pe=I[M];if(se>=me){De(Pe,z,V,!0);continue}let Je;if(Pe.key!=null)Je=te.get(Pe.key);else for(le=Q;le<=O;le++)if(ve[le-Q]===0&&mo(Pe,N[le])){Je=le;break}Je===void 0?De(Pe,z,V,!0):(ve[Je-Q]=M+1,Je>=Ce?Ce=Je:Ue=!0,g(Pe,N[Je],K,null,z,V,B,w,v),se++)}const Re=Ue?lx(ve):zs;for(le=Re.length-1,M=me-1;M>=0;M--){const Pe=Q+M,Je=N[Pe],G=Pe+1<D?N[Pe+1].el:Y;ve[M]===0?g(null,Je,K,G,z,V,B,w,v):Ue&&(le<0||M!==Re[le]?_e(Je,K,G,2):le--)}}},_e=(I,N,K,Y,z=null)=>{const{el:V,type:B,transition:w,children:v,shapeFlag:M}=I;if(M&6){_e(I.component.subTree,N,K,Y);return}if(M&128){I.suspense.move(N,K,Y);return}if(M&64){B.move(I,N,K,$e);return}if(B===tt){i(V,N,K);for(let F=0;F<v.length;F++)_e(v[F],N,K,Y);i(I.anchor,N,K);return}if(B===tl){x(I,N,K);return}if(Y!==2&&M&1&&w)if(Y===0)w.beforeEnter(V),i(V,N,K),gn(()=>w.enter(V),z);else{const{leave:F,delayLeave:O,afterLeave:J}=w,Q=()=>i(V,N,K),te=()=>{F(V,()=>{Q(),J&&J()})};O?O(V,Q,te):te()}else i(V,N,K)},De=(I,N,K,Y=!1,z=!1)=>{const{type:V,props:B,ref:w,children:v,dynamicChildren:M,shapeFlag:D,patchFlag:F,dirs:O,cacheIndex:J}=I;if(F===-2&&(z=!1),w!=null&&Su(w,null,K,I,!0),J!=null&&(N.renderCache[J]=void 0),D&256){N.ctx.deactivate(I);return}const Q=D&1&&O,te=!Lo(I);let le;if(te&&(le=B&&B.onVnodeBeforeUnmount)&&di(le,N,I),D&6)fe(I.component,K,Y);else{if(D&128){I.suspense.unmount(K,Y);return}Q&&Lr(I,null,N,"beforeUnmount"),D&64?I.type.remove(I,N,K,$e,Y):M&&!M.hasOnce&&(V!==tt||F>0&&F&64)?Ee(M,N,K,!1,!0):(V===tt&&F&384||!z&&D&16)&&Ee(v,N,K),Y&&je(I)}(te&&(le=B&&B.onVnodeUnmounted)||Q)&&gn(()=>{le&&di(le,N,I),Q&&Lr(I,null,N,"unmounted")},K)},je=I=>{const{type:N,el:K,anchor:Y,transition:z}=I;if(N===tt){ee(K,Y);return}if(N===tl){T(I);return}const V=()=>{r(K),z&&!z.persisted&&z.afterLeave&&z.afterLeave()};if(I.shapeFlag&1&&z&&!z.persisted){const{leave:B,delayLeave:w}=z,v=()=>B(K,V);w?w(I.el,V,v):v()}else V()},ee=(I,N)=>{let K;for(;I!==N;)K=d(I),r(I),I=K;r(N)},fe=(I,N,K)=>{const{bum:Y,scope:z,update:V,subTree:B,um:w,m:v,a:M}=I;Qd(v),Qd(M),Y&&Ja(Y),z.stop(),V&&(V.active=!1,De(B,I,N,K)),w&&gn(w,N),gn(()=>{I.isUnmounted=!0},N),N&&N.pendingBranch&&!N.isUnmounted&&I.asyncDep&&!I.asyncResolved&&I.suspenseId===N.pendingId&&(N.deps--,N.deps===0&&N.resolve())},Ee=(I,N,K,Y=!1,z=!1,V=0)=>{for(let B=V;B<I.length;B++)De(I[B],N,K,Y,z)},we=I=>{if(I.shapeFlag&6)return we(I.component.subTree);if(I.shapeFlag&128)return I.suspense.next();const N=d(I.anchor||I.el),K=N&&N[Zm];return K?d(K):N};let Oe=!1;const ze=(I,N,K)=>{I==null?N._vnode&&De(N._vnode,null,null,!0):g(N._vnode||null,I,N,null,null,null,K),Oe||(Oe=!0,Vd(),Lm(),Oe=!1),N._vnode=I},$e={p:g,um:De,m:_e,r:je,mt:Z,mc:P,pc:$,pbc:b,n:we,o:n};let it,k;return{render:ze,hydrate:it,createApp:Kv(ze,it)}}function hc({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function Ir({effect:n,update:e},t){n.allowRecurse=e.allowRecurse=t}function ax(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function Wf(n,e,t=!1){const i=n.children,r=e.children;if(We(i)&&We(r))for(let s=0;s<i.length;s++){const o=i[s];let a=r[s];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=r[s]=ar(r[s]),a.el=o.el),!t&&a.patchFlag!==-2&&Wf(o,a)),a.type===Kl&&(a.el=o.el)}}function lx(n){const e=n.slice(),t=[0];let i,r,s,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(r=t[t.length-1],n[r]<c){e[i]=r,t.push(i);continue}for(s=0,o=t.length-1;s<o;)a=s+o>>1,n[t[a]]<c?s=a+1:o=a;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,o=t[s-1];s-- >0;)t[s]=o,o=e[o];return t}function Qm(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:Qm(e)}function Qd(n){if(n)for(let e=0;e<n.length;e++)n[e].active=!1}const cx=Symbol.for("v-scx"),ux=()=>el(cx);function fx(n,e){return $f(n,null,e)}const Ma={};function Kn(n,e,t){return $f(n,e,t)}function $f(n,e,{immediate:t,deep:i,flush:r,once:s,onTrack:o,onTrigger:a}=bt){if(e&&s){const A=e;e=(...E)=>{A(...E),L()}}const l=Jt,c=A=>i===!0?A:lr(A,i===!1?1:void 0);let u,f=!1,d=!1;if(wn(n)?(u=()=>n.value,f=Js(n)):Po(n)?(u=()=>c(n),f=!0):We(n)?(d=!0,f=n.some(A=>Po(A)||Js(A)),u=()=>n.map(A=>{if(wn(A))return A.value;if(Po(A))return c(A);if(Ze(A))return pr(A,l,2)})):Ze(n)?e?u=()=>pr(n,l,2):u=()=>(h&&h(),ri(n,l,3,[_])):u=$n,e&&i){const A=u;u=()=>lr(A())}let h,_=A=>{h=x.onStop=()=>{pr(A,l,4),h=x.onStop=void 0}},g;if(aa)if(_=$n,e?t&&ri(e,l,3,[u(),d?[]:void 0,_]):u(),r==="sync"){const A=ux();g=A.__watcherHandles||(A.__watcherHandles=[])}else return $n;let p=d?new Array(n.length).fill(Ma):Ma;const m=()=>{if(!(!x.active||!x.dirty))if(e){const A=x.run();(i||f||(d?A.some((E,P)=>yr(E,p[P])):yr(A,p)))&&(h&&h(),ri(e,l,3,[A,p===Ma?void 0:d&&p[0]===Ma?[]:p,_]),p=A)}else x.run()};m.allowRecurse=!!e;let S;r==="sync"?S=m:r==="post"?S=()=>gn(m,l&&l.suspense):(m.pre=!0,l&&(m.id=l.uid),S=()=>$l(m));const x=new Lf(u,$n,S),T=tv(),L=()=>{x.stop(),T&&Rf(T.effects,x)};return e?t?m():p=x.run():r==="post"?gn(x.run.bind(x),l&&l.suspense):x.run(),g&&g.push(L),L}function dx(n,e,t){const i=this.proxy,r=Nt(n)?n.includes(".")?eg(i,n):()=>i[n]:n.bind(i,i);let s;Ze(e)?s=e:(s=e.handler,t=e);const o=oa(this),a=$f(r,s.bind(i),t);return o(),a}function eg(n,e){const t=e.split(".");return()=>{let i=n;for(let r=0;r<t.length&&i;r++)i=i[t[r]];return i}}function lr(n,e=1/0,t){if(e<=0||!St(n)||n.__v_skip||(t=t||new Set,t.has(n)))return n;if(t.add(n),e--,wn(n))lr(n.value,e,t);else if(We(n))for(let i=0;i<n.length;i++)lr(n[i],e,t);else if(kl(n)||Vs(n))n.forEach(i=>{lr(i,e,t)});else if(im(n)){for(const i in n)lr(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&lr(n[i],e,t)}return n}const hx=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${si(e)}Modifiers`]||n[`${Tr(e)}Modifiers`];function px(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||bt;let r=t;const s=e.startsWith("update:"),o=s&&hx(i,e.slice(7));o&&(o.trim&&(r=t.map(u=>Nt(u)?u.trim():u)),o.number&&(r=t.map(fu)));let a,l=i[a=cc(e)]||i[a=cc(si(e))];!l&&s&&(l=i[a=cc(Tr(e))]),l&&ri(l,n,6,r);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,ri(c,n,6,r)}}function tg(n,e,t=!1){const i=e.emitsCache,r=i.get(n);if(r!==void 0)return r;const s=n.emits;let o={},a=!1;if(!Ze(n)){const l=c=>{const u=tg(c,e,!0);u&&(a=!0,ln(o,u))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!a?(St(n)&&i.set(n,null),null):(We(s)?s.forEach(l=>o[l]=null):ln(o,s),St(n)&&i.set(n,o),o)}function Yl(n,e){return!n||!Ol(e)?!1:(e=e.slice(2).replace(/Once$/,""),at(n,e[0].toLowerCase()+e.slice(1))||at(n,Tr(e))||at(n,e))}function pc(n){const{type:e,vnode:t,proxy:i,withProxy:r,propsOptions:[s],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:f,data:d,setupState:h,ctx:_,inheritAttrs:g}=n,p=pl(n);let m,S;try{if(t.shapeFlag&4){const T=r||i,L=T;m=mi(c.call(L,T,u,f,h,d,_)),S=a}else{const T=e;m=mi(T.length>1?T(f,{attrs:a,slots:o,emit:l}):T(f,null)),S=e.props?a:mx(a)}}catch(T){No.length=0,sa(T,n,1),m=yt(Sr)}let x=m;if(S&&g!==!1){const T=Object.keys(S),{shapeFlag:L}=x;T.length&&L&7&&(s&&T.some(Cf)&&(S=gx(S,s)),x=Qs(x,S,!1,!0))}return t.dirs&&(x=Qs(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(t.dirs):t.dirs),t.transition&&(x.transition=t.transition),m=x,pl(p),m}const mx=n=>{let e;for(const t in n)(t==="class"||t==="style"||Ol(t))&&((e||(e={}))[t]=n[t]);return e},gx=(n,e)=>{const t={};for(const i in n)(!Cf(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function _x(n,e,t){const{props:i,children:r,component:s}=n,{props:o,children:a,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?eh(i,o,c):!!o;if(l&8){const u=e.dynamicProps;for(let f=0;f<u.length;f++){const d=u[f];if(o[d]!==i[d]&&!Yl(c,d))return!0}}}else return(r||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?eh(i,o,c):!0:!!o;return!1}function eh(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let r=0;r<i.length;r++){const s=i[r];if(e[s]!==n[s]&&!Yl(t,s))return!0}return!1}function vx({vnode:n,parent:e},t){for(;e;){const i=e.subTree;if(i.suspense&&i.suspense.activeBranch===n&&(i.el=n.el),i===n)(n=e.vnode).el=t,e=e.parent;else break}}const xx=n=>n.__isSuspense;function yx(n,e){e&&e.pendingBranch?We(n)?e.effects.push(...n):e.effects.push(n):Cv(n)}const tt=Symbol.for("v-fgt"),Kl=Symbol.for("v-txt"),Sr=Symbol.for("v-cmt"),tl=Symbol.for("v-stc"),No=[];let Nn=null;function de(n=!1){No.push(Nn=n?null:[])}function Sx(){No.pop(),Nn=No[No.length-1]||null}let $o=1;function th(n){$o+=n,n<0&&Nn&&(Nn.hasOnce=!0)}function ng(n){return n.dynamicChildren=$o>0?Nn||zs:null,Sx(),$o>0&&Nn&&Nn.push(n),n}function ge(n,e,t,i,r,s){return ng(C(n,e,t,i,r,s,!0))}function ls(n,e,t,i,r){return ng(yt(n,e,t,i,r,!0))}function ig(n){return n?n.__v_isVNode===!0:!1}function mo(n,e){return n.type===e.type&&n.key===e.key}const rg=({key:n})=>n??null,nl=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?Nt(n)||wn(n)||Ze(n)?{i:Qt,r:n,k:e,f:!!t}:n:null);function C(n,e=null,t=null,i=0,r=null,s=n===tt?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&rg(e),ref:e&&nl(e),scopeId:Xl,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:r,dynamicChildren:null,appContext:null,ctx:Qt};return a?(Xf(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=Nt(t)?8:16),$o>0&&!o&&Nn&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Nn.push(l),l}const yt=bx;function bx(n,e=null,t=null,i=0,r=null,s=!1){if((!n||n===Fm)&&(n=Sr),ig(n)){const a=Qs(n,e,!0);return t&&Xf(a,t),$o>0&&!s&&Nn&&(a.shapeFlag&6?Nn[Nn.indexOf(n)]=a:Nn.push(a)),a.patchFlag=-2,a}if(Ux(n)&&(n=n.__vccOpts),e){e=Mx(e);let{class:a,style:l}=e;a&&!Nt(a)&&(e.class=pt(a)),St(l)&&(Mm(l)&&!We(l)&&(l=ln({},l)),e.style=bi(l))}const o=Nt(n)?1:xx(n)?128:nx(n)?64:St(n)?4:Ze(n)?2:0;return C(n,e,t,i,r,o,s,!0)}function Mx(n){return n?Mm(n)||Wm(n)?ln({},n):n:null}function Qs(n,e,t=!1,i=!1){const{props:r,ref:s,patchFlag:o,children:a,transition:l}=n,c=e?Ex(r||{},e):r,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&rg(c),ref:e&&e.ref?t&&s?We(s)?s.concat(nl(e)):[s,nl(e)]:nl(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==tt?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Qs(n.ssContent),ssFallback:n.ssFallback&&Qs(n.ssFallback),el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Um(u,l.clone(u)),u}function Ye(n=" ",e=0){return yt(Kl,null,n,e)}function wx(n,e){const t=yt(tl,null,n);return t.staticCount=e,t}function Vt(n="",e=!1){return e?(de(),ls(Sr,null,n)):yt(Sr,null,n)}function mi(n){return n==null||typeof n=="boolean"?yt(Sr):We(n)?yt(tt,null,n.slice()):typeof n=="object"?ar(n):yt(Kl,null,String(n))}function ar(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Qs(n)}function Xf(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(We(e))t=16;else if(typeof e=="object")if(i&65){const r=e.default;r&&(r._c&&(r._d=!1),Xf(n,r()),r._c&&(r._d=!0));return}else{t=32;const r=e._;!r&&!Wm(e)?e._ctx=Qt:r===3&&Qt&&(Qt.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else Ze(e)?(e={default:e,_ctx:Qt},t=32):(e=String(e),i&64?(t=16,e=[Ye(e)]):t=8);n.children=e,n.shapeFlag|=t}function Ex(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const r in i)if(r==="class")e.class!==i.class&&(e.class=pt([e.class,i.class]));else if(r==="style")e.style=bi([e.style,i.style]);else if(Ol(r)){const s=e[r],o=i[r];o&&s!==o&&!(We(s)&&s.includes(o))&&(e[r]=s?[].concat(s,o):o)}else r!==""&&(e[r]=i[r])}return e}function di(n,e,t,i=null){ri(n,e,7,[t,i])}const Tx=zm();let Ax=0;function Cx(n,e,t){const i=n.type,r=(e?e.appContext:n.appContext)||Tx,s={uid:Ax++,vnode:n,type:i,parent:e,appContext:r,root:null,next:null,subTree:null,effect:null,update:null,scope:new Q0(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(r.provides),accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Xm(i,r),emitsOptions:tg(i,r),emit:null,emitted:null,propsDefaults:bt,inheritAttrs:i.inheritAttrs,ctx:bt,data:bt,props:bt,attrs:bt,slots:bt,refs:bt,setupState:bt,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=px.bind(null,s),n.ce&&n.ce(s),s}let Jt=null,gl,Mu;{const n=sm(),e=(t,i)=>{let r;return(r=n[t])||(r=n[t]=[]),r.push(i),s=>{r.length>1?r.forEach(o=>o(s)):r[0](s)}};gl=e("__VUE_INSTANCE_SETTERS__",t=>Jt=t),Mu=e("__VUE_SSR_SETTERS__",t=>aa=t)}const oa=n=>{const e=Jt;return gl(n),n.scope.on(),()=>{n.scope.off(),gl(e)}},nh=()=>{Jt&&Jt.scope.off(),gl(null)};function sg(n){return n.vnode.shapeFlag&4}let aa=!1;function Rx(n,e=!1,t=!1){e&&Mu(e);const{props:i,children:r}=n.vnode,s=sg(n);jv(n,i,s,e),ex(n,r,t);const o=s?Px(n,e):void 0;return e&&Mu(!1),o}function Px(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Hv);const{setup:i}=t;if(i){const r=n.setupContext=i.length>1?Ix(n):null,s=oa(n);Ar();const o=pr(i,n,0,[n.props,r]);if(Cr(),s(),tm(o)){if(o.then(nh,nh),e)return o.then(a=>{ih(n,a,e)}).catch(a=>{sa(a,n,0)});n.asyncDep=o}else ih(n,o,e)}else og(n,e)}function ih(n,e,t){Ze(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:St(e)&&(n.setupState=Cm(e)),og(n,t)}let rh;function og(n,e,t){const i=n.type;if(!n.render){if(!e&&rh&&!i.render){const r=i.template||Hf(n).template;if(r){const{isCustomElement:s,compilerOptions:o}=n.appContext.config,{delimiters:a,compilerOptions:l}=i,c=ln(ln({isCustomElement:s,delimiters:a},o),l);i.render=rh(r,c)}}n.render=i.render||$n}{const r=oa(n);Ar();try{Gv(n)}finally{Cr(),r()}}}const Lx={get(n,e){return Mn(n,"get",""),n[e]}};function Ix(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,Lx),slots:n.slots,emit:n.emit,expose:e}}function jl(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Cm(Sv(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Io)return Io[t](n)},has(e,t){return t in e||t in Io}})):n.proxy}function Dx(n,e=!0){return Ze(n)?n.displayName||n.name:n.name||e&&n.__name}function Ux(n){return Ze(n)&&"__vccOpts"in n}const Et=(n,e)=>bv(n,e,aa),Nx="3.4.34";/**
* @vue/runtime-dom v3.4.34
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/const Fx="http://www.w3.org/2000/svg",Ox="http://www.w3.org/1998/Math/MathML",Oi=typeof document<"u"?document:null,sh=Oi&&Oi.createElement("template"),kx={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const r=e==="svg"?Oi.createElementNS(Fx,n):e==="mathml"?Oi.createElementNS(Ox,n):t?Oi.createElement(n,{is:t}):Oi.createElement(n);return n==="select"&&i&&i.multiple!=null&&r.setAttribute("multiple",i.multiple),r},createText:n=>Oi.createTextNode(n),createComment:n=>Oi.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Oi.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,r,s){const o=t?t.previousSibling:e.lastChild;if(r&&(r===s||r.nextSibling))for(;e.insertBefore(r.cloneNode(!0),t),!(r===s||!(r=r.nextSibling)););else{sh.innerHTML=i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n;const a=sh.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}e.insertBefore(a,t)}return[o?o.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},Bx=Symbol("_vtc");function zx(n,e,t){const i=n[Bx];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const oh=Symbol("_vod"),Vx=Symbol("_vsh"),Hx=Symbol(""),Gx=/(^|;)\s*display\s*:/;function Wx(n,e,t){const i=n.style,r=Nt(t);let s=!1;if(t&&!r){if(e)if(Nt(e))for(const o of e.split(";")){const a=o.slice(0,o.indexOf(":")).trim();t[a]==null&&il(i,a,"")}else for(const o in e)t[o]==null&&il(i,o,"");for(const o in t)o==="display"&&(s=!0),il(i,o,t[o])}else if(r){if(e!==t){const o=i[Hx];o&&(t+=";"+o),i.cssText=t,s=Gx.test(t)}}else e&&n.removeAttribute("style");oh in n&&(n[oh]=s?i.display:"",n[Vx]&&(i.display="none"))}const ah=/\s*!important$/;function il(n,e,t){if(We(t))t.forEach(i=>il(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=$x(n,e);ah.test(t)?n.setProperty(Tr(i),t.replace(ah,""),"important"):n[i]=t}}const lh=["Webkit","Moz","ms"],mc={};function $x(n,e){const t=mc[e];if(t)return t;let i=si(e);if(i!=="filter"&&i in n)return mc[e]=i;i=zl(i);for(let r=0;r<lh.length;r++){const s=lh[r]+i;if(s in n)return mc[e]=s}return e}const ch="http://www.w3.org/1999/xlink";function uh(n,e,t,i,r,s=Z0(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(ch,e.slice(6,e.length)):n.setAttributeNS(ch,e,t):t==null||s&&!om(t)?n.removeAttribute(e):n.setAttribute(e,s?"":Ti(t)?String(t):t)}function Xx(n,e,t,i){if(e==="innerHTML"||e==="textContent"){if(t==null)return;n[e]=t;return}const r=n.tagName;if(e==="value"&&r!=="PROGRESS"&&!r.includes("-")){const o=r==="OPTION"?n.getAttribute("value")||"":n.value,a=t==null?"":String(t);(o!==a||!("_value"in n))&&(n.value=a),t==null&&n.removeAttribute(e),n._value=t;return}let s=!1;if(t===""||t==null){const o=typeof n[e];o==="boolean"?t=om(t):t==null&&o==="string"?(t="",s=!0):o==="number"&&(t=0,s=!0)}try{n[e]=t}catch{}s&&n.removeAttribute(e)}function qr(n,e,t,i){n.addEventListener(e,t,i)}function qx(n,e,t,i){n.removeEventListener(e,t,i)}const fh=Symbol("_vei");function Yx(n,e,t,i,r=null){const s=n[fh]||(n[fh]={}),o=s[e];if(i&&o)o.value=i;else{const[a,l]=Kx(e);if(i){const c=s[e]=Jx(i,r);qr(n,a,c,l)}else o&&(qx(n,a,o,l),s[e]=void 0)}}const dh=/(?:Once|Passive|Capture)$/;function Kx(n){let e;if(dh.test(n)){e={};let i;for(;i=n.match(dh);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Tr(n.slice(2)),e]}let gc=0;const jx=Promise.resolve(),Zx=()=>gc||(jx.then(()=>gc=0),gc=Date.now());function Jx(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;ri(Qx(i,t.value),e,5,[i])};return t.value=n,t.attached=Zx(),t}function Qx(n,e){if(We(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>r=>!r._stopped&&i&&i(r))}else return e}const hh=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,ey=(n,e,t,i,r,s)=>{const o=r==="svg";e==="class"?zx(n,i,o):e==="style"?Wx(n,t,i):Ol(e)?Cf(e)||Yx(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):ty(n,e,i,o))?(Xx(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&uh(n,e,i,o,s,e!=="value")):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),uh(n,e,i,o))};function ty(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&hh(e)&&Ze(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const r=n.tagName;if(r==="IMG"||r==="VIDEO"||r==="CANVAS"||r==="SOURCE")return!1}return hh(e)&&Nt(t)?!1:e in n}const _l=n=>{const e=n.props["onUpdate:modelValue"]||!1;return We(e)?t=>Ja(e,t):e};function ny(n){n.target.composing=!0}function ph(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const Gs=Symbol("_assign"),qf={created(n,{modifiers:{lazy:e,trim:t,number:i}},r){n[Gs]=_l(r);const s=i||r.props&&r.props.type==="number";qr(n,e?"change":"input",o=>{if(o.target.composing)return;let a=n.value;t&&(a=a.trim()),s&&(a=fu(a)),n[Gs](a)}),t&&qr(n,"change",()=>{n.value=n.value.trim()}),e||(qr(n,"compositionstart",ny),qr(n,"compositionend",ph),qr(n,"change",ph))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:r,number:s}},o){if(n[Gs]=_l(o),n.composing)return;const a=(s||n.type==="number")&&!/^0\d/.test(n.value)?fu(n.value):n.value,l=e??"";a!==l&&(document.activeElement===n&&n.type!=="range"&&(i&&e===t||r&&n.value.trim()===l)||(n.value=l))}},ag={deep:!0,created(n,e,t){n[Gs]=_l(t),qr(n,"change",()=>{const i=n._modelValue,r=iy(n),s=n.checked,o=n[Gs];if(We(i)){const a=am(i,r),l=a!==-1;if(s&&!l)o(i.concat(r));else if(!s&&l){const c=[...i];c.splice(a,1),o(c)}}else if(kl(i)){const a=new Set(i);s?a.add(r):a.delete(r),o(a)}else o(lg(n,s))})},mounted:mh,beforeUpdate(n,e,t){n[Gs]=_l(t),mh(n,e,t)}};function mh(n,{value:e,oldValue:t},i){n._modelValue=e,We(e)?n.checked=am(e,i.props.value)>-1:kl(e)?n.checked=e.has(i.props.value):e!==t&&(n.checked=Vl(e,lg(n,!0)))}function iy(n){return"_value"in n?n._value:n.value}function lg(n,e){const t=e?"_trueValue":"_falseValue";return t in n?n[t]:e}const ry=["ctrl","shift","alt","meta"],sy={stop:n=>n.stopPropagation(),prevent:n=>n.preventDefault(),self:n=>n.target!==n.currentTarget,ctrl:n=>!n.ctrlKey,shift:n=>!n.shiftKey,alt:n=>!n.altKey,meta:n=>!n.metaKey,left:n=>"button"in n&&n.button!==0,middle:n=>"button"in n&&n.button!==1,right:n=>"button"in n&&n.button!==2,exact:(n,e)=>ry.some(t=>n[`${t}Key`]&&!e.includes(t))},CL=(n,e)=>{const t=n._withMods||(n._withMods={}),i=e.join(".");return t[i]||(t[i]=(r,...s)=>{for(let o=0;o<e.length;o++){const a=sy[e[o]];if(a&&a(r,e))return}return n(r,...s)})},oy={esc:"escape",space:" ",up:"arrow-up",left:"arrow-left",right:"arrow-right",down:"arrow-down",delete:"backspace"},RL=(n,e)=>{const t=n._withKeys||(n._withKeys={}),i=e.join(".");return t[i]||(t[i]=r=>{if(!("key"in r))return;const s=Tr(r.key);if(e.some(o=>o===s||oy[o]===s))return n(r)})},ay=ln({patchProp:ey},kx);let gh;function ly(){return gh||(gh=sx(ay))}const cy=(...n)=>{const e=ly().createApp(...n),{mount:t}=e;return e.mount=i=>{const r=fy(i);if(!r)return;const s=e._component;!Ze(s)&&!s.render&&!s.template&&(s.template=r.innerHTML),r.innerHTML="";const o=t(r,!1,uy(r));return r instanceof Element&&(r.removeAttribute("v-cloak"),r.setAttribute("data-v-app","")),o},e};function uy(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function fy(n){return Nt(n)?document.querySelector(n):n}function dy(n){return{all:n=n||new Map,on:function(e,t){var i=n.get(e);i?i.push(t):n.set(e,[t])},off:function(e,t){var i=n.get(e);i&&(t?i.splice(i.indexOf(t)>>>0,1):n.set(e,[]))},emit:function(e,t){var i=n.get(e);i&&i.slice().map(function(r){r(t)}),(i=n.get("*"))&&i.slice().map(function(r){r(e,t)})}}}const cg=dy();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yf="166",hy=0,_h=1,py=2,ug=1,my=2,Fi=3,br=0,vn=1,zi=2,mr=0,Ws=1,wu=2,vh=3,xh=4,gy=5,Yr=100,_y=101,vy=102,xy=103,yy=104,Sy=200,by=201,My=202,wy=203,Eu=204,Tu=205,Ey=206,Ty=207,Ay=208,Cy=209,Ry=210,Py=211,Ly=212,Iy=213,Dy=214,Uy=0,Ny=1,Fy=2,vl=3,Oy=4,ky=5,By=6,zy=7,fg=0,Vy=1,Hy=2,gr=0,Gy=1,Wy=2,$y=3,Xy=4,qy=5,Yy=6,Ky=7,dg=300,eo=301,to=302,Au=303,Cu=304,Zl=306,Ru=1e3,jr=1001,Pu=1002,sn=1003,jy=1004,wa=1005,ii=1006,_c=1007,Zr=1008,$i=1009,hg=1010,pg=1011,Xo=1012,Kf=1013,cs=1014,Vi=1015,la=1016,jf=1017,Zf=1018,no=1020,mg=35902,gg=1021,_g=1022,Fn=1023,vg=1024,xg=1025,$s=1026,io=1027,yg=1028,Jf=1029,Sg=1030,Qf=1031,ed=1033,rl=33776,sl=33777,ol=33778,al=33779,Lu=35840,Iu=35841,Du=35842,Uu=35843,Nu=36196,Fu=37492,Ou=37496,ku=37808,Bu=37809,zu=37810,Vu=37811,Hu=37812,Gu=37813,Wu=37814,$u=37815,Xu=37816,qu=37817,Yu=37818,Ku=37819,ju=37820,Zu=37821,ll=36492,Ju=36494,Qu=36495,bg=36283,ef=36284,tf=36285,nf=36286,Zy=3200,Jy=3201,Qy=0,eS=1,cr="",hi="srgb",Rr="srgb-linear",td="display-p3",Jl="display-p3-linear",xl="linear",xt="srgb",yl="rec709",Sl="p3",vs=7680,yh=519,tS=512,nS=513,iS=514,Mg=515,rS=516,sS=517,oS=518,aS=519,Sh=35044,bh="300 es",Hi=2e3,bl=2001;class ho{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vc=Math.PI/180,rf=180/Math.PI;function ca(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]).toLowerCase()}function _n(n,e,t){return Math.max(e,Math.min(t,n))}function lS(n,e){return(n%e+e)%e}function xc(n,e,t){return(1-t)*n+t*e}function go(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class lt{constructor(e=0,t=0){lt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,i,r,s,o,a,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],_=i[8],g=r[0],p=r[3],m=r[6],S=r[1],x=r[4],T=r[7],L=r[2],A=r[5],E=r[8];return s[0]=o*g+a*S+l*L,s[3]=o*p+a*x+l*A,s[6]=o*m+a*T+l*E,s[1]=c*g+u*S+f*L,s[4]=c*p+u*x+f*A,s[7]=c*m+u*T+f*E,s[2]=d*g+h*S+_*L,s[5]=d*p+h*x+_*A,s[8]=d*m+h*T+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,_=t*f+i*d+r*h;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=f*g,e[1]=(r*c-u*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(u*t-r*l)*g,e[5]=(r*s-a*t)*g,e[6]=h*g,e[7]=(i*l-c*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(yc.makeScale(e,t)),this}rotate(e){return this.premultiply(yc.makeRotation(-e)),this}translate(e,t){return this.premultiply(yc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new et;function wg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ml(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function cS(){const n=Ml("canvas");return n.style.display="block",n}const Mh={};function Eg(n){n in Mh||(Mh[n]=!0,console.warn(n))}function uS(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const wh=new et().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Eh=new et().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ea={[Rr]:{transfer:xl,primaries:yl,toReference:n=>n,fromReference:n=>n},[hi]:{transfer:xt,primaries:yl,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Jl]:{transfer:xl,primaries:Sl,toReference:n=>n.applyMatrix3(Eh),fromReference:n=>n.applyMatrix3(wh)},[td]:{transfer:xt,primaries:Sl,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Eh),fromReference:n=>n.applyMatrix3(wh).convertLinearToSRGB()}},fS=new Set([Rr,Jl]),mt={enabled:!0,_workingColorSpace:Rr,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!fS.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Ea[e].toReference,r=Ea[t].fromReference;return r(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ea[n].primaries},getTransfer:function(n){return n===cr?xl:Ea[n].transfer}};function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Sc(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let xs;class dS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xs===void 0&&(xs=Ml("canvas")),xs.width=e.width,xs.height=e.height;const i=xs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=xs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ml("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Xs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hS=0;class Tg{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hS++}),this.uuid=ca(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bc(r[o].image)):s.push(bc(r[o]))}else s=bc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dS.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pS=0;class pn extends ho{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,i=jr,r=jr,s=ii,o=Zr,a=Fn,l=$i,c=pn.DEFAULT_ANISOTROPY,u=cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=ca(),this.name="",this.source=new Tg(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ru:e.x=e.x-Math.floor(e.x);break;case jr:e.x=e.x<0?0:1;break;case Pu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ru:e.y=e.y-Math.floor(e.y);break;case jr:e.y=e.y<0?0:1;break;case Pu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=dg;pn.DEFAULT_ANISOTROPY=1;class Yt{constructor(e=0,t=0,i=0,r=1){Yt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],_=l[9],g=l[2],p=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+g)<.1&&Math.abs(_+p)<.1&&Math.abs(c+h+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,T=(h+1)/2,L=(m+1)/2,A=(u+d)/4,E=(f+g)/4,P=(_+p)/4;return x>T&&x>L?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=A/i,s=E/i):T>L?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=A/r,s=P/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=E/s,r=P/s),this.set(i,r,s,t),this}let S=Math.sqrt((p-_)*(p-_)+(f-g)*(f-g)+(d-u)*(d-u));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(f-g)/S,this.z=(d-u)/S,this.w=Math.acos((c+h+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mS extends ho{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Yt(0,0,e,t),this.scissorTest=!1,this.viewport=new Yt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new pn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Tg(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mr extends mS{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ag extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gS extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=sn,this.minFilter=sn,this.wrapR=jr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ua{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3];const d=s[o+0],h=s[o+1],_=s[o+2],g=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=_,e[t+3]=g;return}if(f!==g||l!==d||c!==h||u!==_){let p=1-a;const m=l*d+c*h+u*_+f*g,S=m>=0?1:-1,x=1-m*m;if(x>Number.EPSILON){const L=Math.sqrt(x),A=Math.atan2(L,m*S);p=Math.sin(p*A)/L,a=Math.sin(a*A)/L}const T=a*S;if(l=l*p+d*T,c=c*p+h*T,u=u*p+_*T,f=f*p+g*T,p===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=L,c*=L,u*=L,f*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],_=s[o+3];return e[t]=a*_+u*f+l*h-c*d,e[t+1]=l*_+u*d+c*f-a*h,e[t+2]=c*_+u*h+a*d-l*f,e[t+3]=u*_-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),h=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"YXZ":this._x=d*u*f+c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"ZXY":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f-d*h*_;break;case"ZYX":this._x=d*u*f-c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f+d*h*_;break;case"YZX":this._x=d*u*f+c*h*_,this._y=c*h*f+d*u*_,this._z=c*u*_-d*h*f,this._w=c*u*f-d*h*_;break;case"XZY":this._x=d*u*f-c*h*_,this._y=c*h*f-d*u*_,this._z=c*u*_+d*h*f,this._w=c*u*f+d*h*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){const h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>f){const h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){const h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_n(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class oe{constructor(e=0,t=0,i=0){oe.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Th.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Mc.copy(this).projectOnVector(e),this.sub(Mc)}reflect(e){return this.sub(Mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(_n(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mc=new oe,Th=new ua;class fa{constructor(e=new oe(1/0,1/0,1/0),t=new oe(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qn):Qn.fromBufferAttribute(s,o),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ta.copy(i.boundingBox)),Ta.applyMatrix4(e.matrixWorld),this.union(Ta)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Aa.subVectors(this.max,_o),ys.subVectors(e.a,_o),Ss.subVectors(e.b,_o),bs.subVectors(e.c,_o),er.subVectors(Ss,ys),tr.subVectors(bs,Ss),Dr.subVectors(ys,bs);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Dr.z,Dr.y,er.z,0,-er.x,tr.z,0,-tr.x,Dr.z,0,-Dr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Dr.y,Dr.x,0];return!wc(t,ys,Ss,bs,Aa)||(t=[1,0,0,0,1,0,0,0,1],!wc(t,ys,Ss,bs,Aa))?!1:(Ca.crossVectors(er,tr),t=[Ca.x,Ca.y,Ca.z],wc(t,ys,Ss,bs,Aa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pi=[new oe,new oe,new oe,new oe,new oe,new oe,new oe,new oe],Qn=new oe,Ta=new fa,ys=new oe,Ss=new oe,bs=new oe,er=new oe,tr=new oe,Dr=new oe,_o=new oe,Aa=new oe,Ca=new oe,Ur=new oe;function wc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ur.fromArray(n,s);const a=r.x*Math.abs(Ur.x)+r.y*Math.abs(Ur.y)+r.z*Math.abs(Ur.z),l=e.dot(Ur),c=t.dot(Ur),u=i.dot(Ur);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const _S=new fa,vo=new oe,Ec=new oe;class nd{constructor(e=new oe,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):_S.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vo.subVectors(e,this.center);const t=vo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(vo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vo.copy(e.center).add(Ec)),this.expandByPoint(vo.copy(e.center).sub(Ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Li=new oe,Tc=new oe,Ra=new oe,nr=new oe,Ac=new oe,Pa=new oe,Cc=new oe;class vS{constructor(e=new oe,t=new oe(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Tc.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Tc);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ra),a=nr.dot(this.direction),l=-nr.dot(Ra),c=nr.lengthSq(),u=Math.abs(1-o*o);let f,d,h,_;if(u>0)if(f=o*l-a,d=o*a-l,_=s*u,f>=0)if(d>=-_)if(d<=_){const g=1/u;f*=g,d*=g,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Tc).addScaledVector(Ra,d),h}intersectSphere(e,t){Li.subVectors(e.center,this.origin);const i=Li.dot(this.direction),r=Li.dot(Li)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,i,r,s){Ac.subVectors(t,e),Pa.subVectors(i,e),Cc.crossVectors(Ac,Pa);let o=this.direction.dot(Cc),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;nr.subVectors(this.origin,e);const l=a*this.direction.dot(Pa.crossVectors(nr,Pa));if(l<0)return null;const c=a*this.direction.dot(Ac.cross(nr));if(c<0||l+c>o)return null;const u=-a*nr.dot(Cc);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ht{constructor(e,t,i,r,s,o,a,l,c,u,f,d,h,_,g,p){Ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,h,_,g,p)}set(e,t,i,r,s,o,a,l,c,u,f,d,h,_,g,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=r,m[1]=s,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=d,m[3]=h,m[7]=_,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ms.setFromMatrixColumn(e,0).length(),s=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){const d=o*u,h=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+h*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,h=l*f,_=c*u,g=c*f;t[0]=d+g*a,t[4]=_*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,h=l*f,_=c*u,g=c*f;t[0]=d-g*a,t[4]=-o*f,t[8]=_+h*a,t[1]=h+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,h=o*f,_=a*u,g=a*f;t[0]=l*u,t[4]=_*c-h,t[8]=d*c+g,t[1]=l*f,t[5]=g*c+d,t[9]=h*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,h=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*f,t[8]=_*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+_,t[10]=d-g*f}else if(e.order==="XZY"){const d=o*l,h=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+g,t[5]=o*u,t[9]=h*f-_,t[2]=_*f-h,t[6]=a*u,t[10]=g*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xS,e,yS)}lookAt(e,t,i){const r=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),ir.crossVectors(i,Rn),ir.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),ir.crossVectors(i,Rn)),ir.normalize(),La.crossVectors(Rn,ir),r[0]=ir.x,r[4]=La.x,r[8]=Rn.x,r[1]=ir.y,r[5]=La.y,r[9]=Rn.y,r[2]=ir.z,r[6]=La.z,r[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],_=i[2],g=i[6],p=i[10],m=i[14],S=i[3],x=i[7],T=i[11],L=i[15],A=r[0],E=r[4],P=r[8],y=r[12],b=r[1],U=r[5],X=r[9],H=r[13],Z=r[2],ae=r[6],j=r[10],ne=r[14],$=r[3],Se=r[7],ye=r[11],_e=r[15];return s[0]=o*A+a*b+l*Z+c*$,s[4]=o*E+a*U+l*ae+c*Se,s[8]=o*P+a*X+l*j+c*ye,s[12]=o*y+a*H+l*ne+c*_e,s[1]=u*A+f*b+d*Z+h*$,s[5]=u*E+f*U+d*ae+h*Se,s[9]=u*P+f*X+d*j+h*ye,s[13]=u*y+f*H+d*ne+h*_e,s[2]=_*A+g*b+p*Z+m*$,s[6]=_*E+g*U+p*ae+m*Se,s[10]=_*P+g*X+p*j+m*ye,s[14]=_*y+g*H+p*ne+m*_e,s[3]=S*A+x*b+T*Z+L*$,s[7]=S*E+x*U+T*ae+L*Se,s[11]=S*P+x*X+T*j+L*ye,s[15]=S*y+x*H+T*ne+L*_e,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],_=e[3],g=e[7],p=e[11],m=e[15];return _*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*h-i*l*h)+g*(+t*l*h-t*c*d+s*o*d-r*o*h+r*c*u-s*l*u)+p*(+t*c*f-t*a*h-s*o*f+i*o*h+s*a*u-i*c*u)+m*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],_=e[12],g=e[13],p=e[14],m=e[15],S=f*p*c-g*d*c+g*l*h-a*p*h-f*l*m+a*d*m,x=_*d*c-u*p*c-_*l*h+o*p*h+u*l*m-o*d*m,T=u*g*c-_*f*c+_*a*h-o*g*h-u*a*m+o*f*m,L=_*f*l-u*g*l-_*a*d+o*g*d+u*a*p-o*f*p,A=t*S+i*x+r*T+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return e[0]=S*E,e[1]=(g*d*s-f*p*s-g*r*h+i*p*h+f*r*m-i*d*m)*E,e[2]=(a*p*s-g*l*s+g*r*c-i*p*c-a*r*m+i*l*m)*E,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*h-i*l*h)*E,e[4]=x*E,e[5]=(u*p*s-_*d*s+_*r*h-t*p*h-u*r*m+t*d*m)*E,e[6]=(_*l*s-o*p*s-_*r*c+t*p*c+o*r*m-t*l*m)*E,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*h+t*l*h)*E,e[8]=T*E,e[9]=(_*f*s-u*g*s-_*i*h+t*g*h+u*i*m-t*f*m)*E,e[10]=(o*g*s-_*a*s+_*i*c-t*g*c-o*i*m+t*a*m)*E,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*h-t*a*h)*E,e[12]=L*E,e[13]=(u*g*r-_*f*r+_*i*d-t*g*d-u*i*p+t*f*p)*E,e[14]=(_*a*r-o*g*r-_*i*l+t*g*l+o*i*p-t*a*p)*E,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*E,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,_=s*f,g=o*u,p=o*f,m=a*f,S=l*c,x=l*u,T=l*f,L=i.x,A=i.y,E=i.z;return r[0]=(1-(g+m))*L,r[1]=(h+T)*L,r[2]=(_-x)*L,r[3]=0,r[4]=(h-T)*A,r[5]=(1-(d+m))*A,r[6]=(p+S)*A,r[7]=0,r[8]=(_+x)*E,r[9]=(p-S)*E,r[10]=(1-(d+g))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ms.set(r[0],r[1],r[2]).length();const o=Ms.set(r[4],r[5],r[6]).length(),a=Ms.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],ei.copy(this);const c=1/s,u=1/o,f=1/a;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=f,ei.elements[9]*=f,ei.elements[10]*=f,t.setFromRotationMatrix(ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Hi){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r);let h,_;if(a===Hi)h=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===bl)h=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Hi){const l=this.elements,c=1/(t-e),u=1/(i-r),f=1/(o-s),d=(t+e)*c,h=(i+r)*u;let _,g;if(a===Hi)_=(o+s)*f,g=-2*f;else if(a===bl)_=s*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ms=new oe,ei=new Ht,xS=new oe(0,0,0),yS=new oe(1,1,1),ir=new oe,La=new oe,Rn=new oe,Ah=new Ht,Ch=new ua;class Xi{constructor(e=0,t=0,i=0,r=Xi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-_n(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Xi.DEFAULT_ORDER="XYZ";class Cg{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let SS=0;const Rh=new oe,ws=new ua,Ii=new Ht,Ia=new oe,xo=new oe,bS=new oe,MS=new ua,Ph=new oe(1,0,0),Lh=new oe(0,1,0),Ih=new oe(0,0,1),Dh={type:"added"},wS={type:"removed"},Es={type:"childadded",child:null},Rc={type:"childremoved",child:null};class kn extends ho{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:SS++}),this.uuid=ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=kn.DEFAULT_UP.clone();const e=new oe,t=new Xi,i=new ua,r=new oe(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ht},normalMatrix:{value:new et}}),this.matrix=new Ht,this.matrixWorld=new Ht,this.matrixAutoUpdate=kn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.multiply(ws),this}rotateOnWorldAxis(e,t){return ws.setFromAxisAngle(e,t),this.quaternion.premultiply(ws),this}rotateX(e){return this.rotateOnAxis(Ph,e)}rotateY(e){return this.rotateOnAxis(Lh,e)}rotateZ(e){return this.rotateOnAxis(Ih,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ph,e)}translateY(e){return this.translateOnAxis(Lh,e)}translateZ(e){return this.translateOnAxis(Ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ia.copy(e):Ia.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(xo,Ia,this.up):Ii.lookAt(Ia,xo,this.up),this.quaternion.setFromRotationMatrix(Ii),r&&(Ii.extractRotation(r.matrixWorld),ws.setFromRotationMatrix(Ii),this.quaternion.premultiply(ws.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),Es.child=e,this.dispatchEvent(Es),Es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wS),Rc.child=e,this.dispatchEvent(Rc),Rc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ii.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ii),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),Es.child=e,this.dispatchEvent(Es),Es.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,e,bS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,MS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}kn.DEFAULT_UP=new oe(0,1,0);kn.DEFAULT_MATRIX_AUTO_UPDATE=!0;kn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ti=new oe,Di=new oe,Pc=new oe,Ui=new oe,Ts=new oe,As=new oe,Uh=new oe,Lc=new oe,Ic=new oe,Dc=new oe;class vi{constructor(e=new oe,t=new oe,i=new oe){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ti.subVectors(e,t),r.cross(ti);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ti.subVectors(r,t),Di.subVectors(i,t),Pc.subVectors(e,t);const o=ti.dot(ti),a=ti.dot(Di),l=ti.dot(Pc),c=Di.dot(Di),u=Di.dot(Pc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,h=(c*l-a*u)*d,_=(o*u-a*l)*d;return s.set(1-h-_,_,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static isFrontFacing(e,t,i,r){return ti.subVectors(i,t),Di.subVectors(e,t),ti.cross(Di).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),ti.cross(Di).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let o,a;Ts.subVectors(r,i),As.subVectors(s,i),Lc.subVectors(e,i);const l=Ts.dot(Lc),c=As.dot(Lc);if(l<=0&&c<=0)return t.copy(i);Ic.subVectors(e,r);const u=Ts.dot(Ic),f=As.dot(Ic);if(u>=0&&f<=u)return t.copy(r);const d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ts,o);Dc.subVectors(e,s);const h=Ts.dot(Dc),_=As.dot(Dc);if(_>=0&&h<=_)return t.copy(s);const g=h*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(i).addScaledVector(As,a);const p=u*_-h*f;if(p<=0&&f-u>=0&&h-_>=0)return Uh.subVectors(s,r),a=(f-u)/(f-u+(h-_)),t.copy(r).addScaledVector(Uh,a);const m=1/(p+g+d);return o=g*m,a=d*m,t.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Rg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rr={h:0,s:0,l:0},Da={h:0,s:0,l:0};function Uc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ke{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=hi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=mt.workingColorSpace){if(e=lS(e,1),t=_n(t,0,1),i=_n(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Uc(o,s,e+1/3),this.g=Uc(o,s,e),this.b=Uc(o,s,e-1/3)}return mt.toWorkingColorSpace(this,r),this}setStyle(e,t=hi){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=hi){const i=Rg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=Sc(e.r),this.g=Sc(e.g),this.b=Sc(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=hi){return mt.fromWorkingColorSpace(tn.copy(this),e),Math.round(_n(tn.r*255,0,255))*65536+Math.round(_n(tn.g*255,0,255))*256+Math.round(_n(tn.b*255,0,255))}getHexString(e=hi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.fromWorkingColorSpace(tn.copy(this),t);const i=tn.r,r=tn.g,s=tn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=hi){mt.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,i=tn.g,r=tn.b;return e!==hi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(rr),this.setHSL(rr.h+e,rr.s+t,rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rr),e.getHSL(Da);const i=xc(rr.h,Da.h,t),r=xc(rr.s,Da.s,t),s=xc(rr.l,Da.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ke;Ke.NAMES=Rg;let ES=0;class Ql extends ho{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ES++}),this.uuid=ca(),this.name="",this.type="Material",this.blending=Ws,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Tu,this.blendEquation=Yr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ke(0,0,0),this.blendAlpha=0,this.depthFunc=vl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vs,this.stencilZFail=vs,this.stencilZPass=vs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ws&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Eu&&(i.blendSrc=this.blendSrc),this.blendDst!==Tu&&(i.blendDst=this.blendDst),this.blendEquation!==Yr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==vl&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==vs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==vs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}onBeforeRender(){console.warn("Material: onBeforeRender() has been removed.")}}class Pg extends Ql{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=fg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new oe,Ua=new lt;class Mi{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Sh,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return Eg("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ua.fromBufferAttribute(this,t),Ua.applyMatrix3(e),this.setXY(t,Ua.x,Ua.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=go(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=mn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=go(t,this.array)),t}setX(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=go(t,this.array)),t}setY(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=go(t,this.array)),t}setZ(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=go(t,this.array)),t}setW(e,t){return this.normalized&&(t=mn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=mn(t,this.array),i=mn(i,this.array),r=mn(r,this.array),s=mn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Sh&&(e.usage=this.usage),e}}class Lg extends Mi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ig extends Mi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ts extends Mi{constructor(e,t,i){super(new Float32Array(e),t,i)}}let TS=0;const Hn=new Ht,Nc=new kn,Cs=new oe,Pn=new fa,yo=new fa,Xt=new oe;class ds extends ho{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TS++}),this.uuid=ca(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wg(e)?Ig:Lg)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new et().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,i){return Hn.makeTranslation(e,t,i),this.applyMatrix4(Hn),this}scale(e,t,i){return Hn.makeScale(e,t,i),this.applyMatrix4(Hn),this}lookAt(e){return Nc.lookAt(e),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const t=[];for(let i=0,r=e.length;i<r;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ts(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new oe(-1/0,-1/0,-1/0),new oe(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Pn.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,Pn.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,Pn.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(Pn.min),this.boundingBox.expandByPoint(Pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nd);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new oe,1/0);return}if(e){const i=this.boundingSphere.center;if(Pn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(Pn.min,yo.min),Pn.expandByPoint(Xt),Xt.addVectors(Pn.max,yo.max),Pn.expandByPoint(Xt)):(Pn.expandByPoint(yo.min),Pn.expandByPoint(yo.max))}Pn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Xt.fromBufferAttribute(a,c),l&&(Cs.fromBufferAttribute(e,c),Xt.add(Cs)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Mi(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<i.count;P++)a[P]=new oe,l[P]=new oe;const c=new oe,u=new oe,f=new oe,d=new lt,h=new lt,_=new lt,g=new oe,p=new oe;function m(P,y,b){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,P),h.fromBufferAttribute(s,y),_.fromBufferAttribute(s,b),u.sub(c),f.sub(c),h.sub(d),_.sub(d);const U=1/(h.x*_.y-_.x*h.y);isFinite(U)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(f,-h.y).multiplyScalar(U),p.copy(f).multiplyScalar(h.x).addScaledVector(u,-_.x).multiplyScalar(U),a[P].add(g),a[y].add(g),a[b].add(g),l[P].add(p),l[y].add(p),l[b].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let P=0,y=S.length;P<y;++P){const b=S[P],U=b.start,X=b.count;for(let H=U,Z=U+X;H<Z;H+=3)m(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const x=new oe,T=new oe,L=new oe,A=new oe;function E(P){L.fromBufferAttribute(r,P),A.copy(L);const y=a[P];x.copy(y),x.sub(L.multiplyScalar(L.dot(y))).normalize(),T.crossVectors(A,y);const U=T.dot(l[P])<0?-1:1;o.setXYZW(P,x.x,x.y,x.z,U)}for(let P=0,y=S.length;P<y;++P){const b=S[P],U=b.start,X=b.count;for(let H=U,Z=U+X;H<Z;H+=3)E(e.getX(H+0)),E(e.getX(H+1)),E(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);const r=new oe,s=new oe,o=new oe,a=new oe,l=new oe,c=new oe,u=new oe,f=new oe;if(e)for(let d=0,h=e.count;d<h;d+=3){const _=e.getX(d+0),g=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u);let h=0,_=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?h=l[g]*a.data.stride+a.offset:h=l[g]*u;for(let m=0;m<u;m++)d[_++]=c[h++]}return new Mi(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ds,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){const d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){const h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nh=new Ht,Nr=new vS,Na=new nd,Fh=new oe,Rs=new oe,Ps=new oe,Ls=new oe,Fc=new oe,Fa=new oe,Oa=new lt,ka=new lt,Ba=new lt,Oh=new oe,kh=new oe,Bh=new oe,za=new oe,Va=new oe;class Xn extends kn{constructor(e=new ds,t=new Pg){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Fa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],f=s[l];u!==0&&(Fc.fromBufferAttribute(f,e),o?Fa.addScaledVector(Fc,u):Fa.addScaledVector(Fc.sub(t),u))}t.add(Fa)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Na.copy(i.boundingSphere),Na.applyMatrix4(s),Nr.copy(e.ray).recast(e.near),!(Na.containsPoint(Nr.origin)===!1&&(Nr.intersectSphere(Na,Fh)===null||Nr.origin.distanceToSquared(Fh)>(e.far-e.near)**2))&&(Nh.copy(s).invert(),Nr.copy(e.ray).applyMatrix4(Nh),!(i.boundingBox!==null&&Nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Nr)))}_computeIntersections(e,t,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const p=d[_],m=o[p.materialIndex],S=Math.max(p.start,h.start),x=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let T=S,L=x;T<L;T+=3){const A=a.getX(T),E=a.getX(T+1),P=a.getX(T+2);r=Ha(this,m,e,i,c,u,f,A,E,P),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),g=Math.min(a.count,h.start+h.count);for(let p=_,m=g;p<m;p+=3){const S=a.getX(p),x=a.getX(p+1),T=a.getX(p+2);r=Ha(this,o,e,i,c,u,f,S,x,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const p=d[_],m=o[p.materialIndex],S=Math.max(p.start,h.start),x=Math.min(l.count,Math.min(p.start+p.count,h.start+h.count));for(let T=S,L=x;T<L;T+=3){const A=T,E=T+1,P=T+2;r=Ha(this,m,e,i,c,u,f,A,E,P),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,h.start),g=Math.min(l.count,h.start+h.count);for(let p=_,m=g;p<m;p+=3){const S=p,x=p+1,T=p+2;r=Ha(this,o,e,i,c,u,f,S,x,T),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function AS(n,e,t,i,r,s,o,a){let l;if(e.side===vn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===br,a),l===null)return null;Va.copy(a),Va.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Va);return c<t.near||c>t.far?null:{distance:c,point:Va.clone(),object:n}}function Ha(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Rs),n.getVertexPosition(l,Ps),n.getVertexPosition(c,Ls);const u=AS(n,e,t,i,Rs,Ps,Ls,za);if(u){r&&(Oa.fromBufferAttribute(r,a),ka.fromBufferAttribute(r,l),Ba.fromBufferAttribute(r,c),u.uv=vi.getInterpolation(za,Rs,Ps,Ls,Oa,ka,Ba,new lt)),s&&(Oa.fromBufferAttribute(s,a),ka.fromBufferAttribute(s,l),Ba.fromBufferAttribute(s,c),u.uv1=vi.getInterpolation(za,Rs,Ps,Ls,Oa,ka,Ba,new lt)),o&&(Oh.fromBufferAttribute(o,a),kh.fromBufferAttribute(o,l),Bh.fromBufferAttribute(o,c),u.normal=vi.getInterpolation(za,Rs,Ps,Ls,Oh,kh,Bh,new oe),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:l,c,normal:new oe,materialIndex:0};vi.getNormal(Rs,Ps,Ls,f.normal),u.face=f}return u}class da extends ds{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],f=[];let d=0,h=0;_("z","y","x",-1,-1,i,t,e,o,s,0),_("z","y","x",1,-1,i,t,-e,o,s,1),_("x","z","y",1,1,e,i,t,r,o,2),_("x","z","y",1,-1,e,i,-t,r,o,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ts(c,3)),this.setAttribute("normal",new ts(u,3)),this.setAttribute("uv",new ts(f,2));function _(g,p,m,S,x,T,L,A,E,P,y){const b=T/E,U=L/P,X=T/2,H=L/2,Z=A/2,ae=E+1,j=P+1;let ne=0,$=0;const Se=new oe;for(let ye=0;ye<j;ye++){const _e=ye*U-H;for(let De=0;De<ae;De++){const je=De*b-X;Se[g]=je*S,Se[p]=_e*x,Se[m]=Z,c.push(Se.x,Se.y,Se.z),Se[g]=0,Se[p]=0,Se[m]=A>0?1:-1,u.push(Se.x,Se.y,Se.z),f.push(De/E),f.push(1-ye/P),ne+=1}}for(let ye=0;ye<P;ye++)for(let _e=0;_e<E;_e++){const De=d+_e+ae*ye,je=d+_e+ae*(ye+1),ee=d+(_e+1)+ae*(ye+1),fe=d+(_e+1)+ae*ye;l.push(De,je,fe),l.push(je,ee,fe),$+=6}a.addGroup(h,$,y),h+=$,d+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ro(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function un(n){const e={};for(let t=0;t<n.length;t++){const i=ro(n[t]);for(const r in i)e[r]=i[r]}return e}function CS(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Dg(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const RS={clone:ro,merge:un};var PS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Ql{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PS,this.fragmentShader=LS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=CS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ug extends kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ht,this.projectionMatrix=new Ht,this.projectionMatrixInverse=new Ht,this.coordinateSystem=Hi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const sr=new oe,zh=new lt,Vh=new lt;class Dn extends Ug{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=rf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return rf*2*Math.atan(Math.tan(vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,zh,Vh),t.subVectors(Vh,zh)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Is=-90,Ds=1;class IS extends kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Dn(Is,Ds,e,t);r.layers=this.layers,this.add(r);const s=new Dn(Is,Ds,e,t);s.layers=this.layers,this.add(s);const o=new Dn(Is,Ds,e,t);o.layers=this.layers,this.add(o);const a=new Dn(Is,Ds,e,t);a.layers=this.layers,this.add(a);const l=new Dn(Is,Ds,e,t);l.layers=this.layers,this.add(l);const c=new Dn(Is,Ds,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===Hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===bl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Ng extends pn{constructor(e,t,i,r,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:eo,super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DS extends Mr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ng(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:ii}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new da(5,5,5),s=new oi({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:vn,blending:mr});s.uniforms.tEquirect.value=t;const o=new Xn(r,s),a=t.minFilter;return t.minFilter===Zr&&(t.minFilter=ii),new IS(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}}const Oc=new oe,US=new oe,NS=new et;class Hr{constructor(e=new oe(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Oc.subVectors(i,t).cross(US.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Oc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||NS.getNormalMatrix(e),r=this.coplanarPoint(Oc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Fr=new nd,Ga=new oe;class Fg{constructor(e=new Hr,t=new Hr,i=new Hr,r=new Hr,s=new Hr,o=new Hr){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hi){const i=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],u=r[5],f=r[6],d=r[7],h=r[8],_=r[9],g=r[10],p=r[11],m=r[12],S=r[13],x=r[14],T=r[15];if(i[0].setComponents(l-s,d-c,p-h,T-m).normalize(),i[1].setComponents(l+s,d+c,p+h,T+m).normalize(),i[2].setComponents(l+o,d+u,p+_,T+S).normalize(),i[3].setComponents(l-o,d-u,p-_,T-S).normalize(),i[4].setComponents(l-a,d-f,p-g,T-x).normalize(),t===Hi)i[5].setComponents(l+a,d+f,p+g,T+x).normalize();else if(t===bl)i[5].setComponents(a,f,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Fr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Fr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Fr)}intersectsSprite(e){return Fr.center.set(0,0,0),Fr.radius=.7071067811865476,Fr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Fr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ga.x=r.normal.x>0?e.max.x:e.min.x,Ga.y=r.normal.y>0?e.max.y:e.min.y,Ga.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Og(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function FS(n){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const u=l.array,f=l._updateRange,d=l.updateRanges;if(n.bindBuffer(c,a),f.count===-1&&d.length===0&&n.bufferSubData(c,0,u),d.length!==0){for(let h=0,_=d.length;h<_;h++){const g=d[h];n.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}f.count!==-1&&(n.bufferSubData(c,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count),f.count=-1),l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}class hs extends ds{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],_=[],g=[],p=[];for(let m=0;m<u;m++){const S=m*d-o;for(let x=0;x<c;x++){const T=x*f-s;_.push(T,-S,0),g.push(0,0,1),p.push(x/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<a;S++){const x=S+c*m,T=S+c*(m+1),L=S+1+c*(m+1),A=S+1+c*m;h.push(x,T,A),h.push(T,L,A)}this.setIndex(h),this.setAttribute("position",new ts(_,3)),this.setAttribute("normal",new ts(g,3)),this.setAttribute("uv",new ts(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.width,e.height,e.widthSegments,e.heightSegments)}}var OS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kS=`#ifdef USE_ALPHAHASH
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
#endif`,BS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GS=`#ifdef USE_AOMAP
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
#endif`,WS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$S=`#ifdef USE_BATCHING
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
#endif`,XS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,KS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jS=`#ifdef USE_IRIDESCENCE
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
#endif`,ZS=`#ifdef USE_BUMPMAP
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
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ib=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ob=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ab=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lb=`vec3 transformedNormal = objectNormal;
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
#endif`,cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ub=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,db=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hb="gl_FragColor = linearToOutputTexel( gl_FragColor );",pb=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,mb=`#ifdef USE_ENVMAP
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
#endif`,gb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_b=`#ifdef USE_ENVMAP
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
#endif`,vb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xb=`#ifdef USE_ENVMAP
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
#endif`,yb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wb=`#ifdef USE_GRADIENTMAP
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
}`,Eb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ab=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cb=`uniform bool receiveShadow;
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
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Pb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ub=`PhysicalMaterial material;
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
#endif`,Nb=`struct PhysicalMaterial {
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
}`,Fb=`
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
#endif`,Ob=`#if defined( RE_IndirectDiffuse )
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
#endif`,kb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$b=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xb=`#if defined( USE_POINTS_UV )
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
#endif`,qb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jb=`#ifdef USE_MORPHTARGETS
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
#endif`,Qb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,u1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S1=`float getShadowMask() {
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
}`,b1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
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
#endif`,T1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,C1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#ifdef USE_TRANSMISSION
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
#endif`,I1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
	#endif
}`,W1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,X1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y1=`uniform float scale;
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
}`,K1=`uniform vec3 diffuse;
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
}`,j1=`#include <common>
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
}`,Z1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,sM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,lM=`#define TOON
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
}`,cM=`#define TOON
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
}`,uM=`uniform float size;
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
}`,fM=`uniform vec3 diffuse;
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
}`,dM=`#include <common>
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
}`,hM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,mM=`uniform vec3 diffuse;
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
}`,Qe={alphahash_fragment:OS,alphahash_pars_fragment:kS,alphamap_fragment:BS,alphamap_pars_fragment:zS,alphatest_fragment:VS,alphatest_pars_fragment:HS,aomap_fragment:GS,aomap_pars_fragment:WS,batching_pars_vertex:$S,batching_vertex:XS,begin_vertex:qS,beginnormal_vertex:YS,bsdfs:KS,iridescence_fragment:jS,bumpmap_pars_fragment:ZS,clipping_planes_fragment:JS,clipping_planes_pars_fragment:QS,clipping_planes_pars_vertex:eb,clipping_planes_vertex:tb,color_fragment:nb,color_pars_fragment:ib,color_pars_vertex:rb,color_vertex:sb,common:ob,cube_uv_reflection_fragment:ab,defaultnormal_vertex:lb,displacementmap_pars_vertex:cb,displacementmap_vertex:ub,emissivemap_fragment:fb,emissivemap_pars_fragment:db,colorspace_fragment:hb,colorspace_pars_fragment:pb,envmap_fragment:mb,envmap_common_pars_fragment:gb,envmap_pars_fragment:_b,envmap_pars_vertex:vb,envmap_physical_pars_fragment:Rb,envmap_vertex:xb,fog_vertex:yb,fog_pars_vertex:Sb,fog_fragment:bb,fog_pars_fragment:Mb,gradientmap_pars_fragment:wb,lightmap_pars_fragment:Eb,lights_lambert_fragment:Tb,lights_lambert_pars_fragment:Ab,lights_pars_begin:Cb,lights_toon_fragment:Pb,lights_toon_pars_fragment:Lb,lights_phong_fragment:Ib,lights_phong_pars_fragment:Db,lights_physical_fragment:Ub,lights_physical_pars_fragment:Nb,lights_fragment_begin:Fb,lights_fragment_maps:Ob,lights_fragment_end:kb,logdepthbuf_fragment:Bb,logdepthbuf_pars_fragment:zb,logdepthbuf_pars_vertex:Vb,logdepthbuf_vertex:Hb,map_fragment:Gb,map_pars_fragment:Wb,map_particle_fragment:$b,map_particle_pars_fragment:Xb,metalnessmap_fragment:qb,metalnessmap_pars_fragment:Yb,morphinstance_vertex:Kb,morphcolor_vertex:jb,morphnormal_vertex:Zb,morphtarget_pars_vertex:Jb,morphtarget_vertex:Qb,normal_fragment_begin:e1,normal_fragment_maps:t1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:r1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:l1,iridescence_pars_fragment:c1,opaque_fragment:u1,packing:f1,premultiplied_alpha_fragment:d1,project_vertex:h1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:_1,shadowmap_pars_fragment:v1,shadowmap_pars_vertex:x1,shadowmap_vertex:y1,shadowmask_pars_fragment:S1,skinbase_vertex:b1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:E1,specularmap_fragment:T1,specularmap_pars_fragment:A1,tonemapping_fragment:C1,tonemapping_pars_fragment:R1,transmission_fragment:P1,transmission_pars_fragment:L1,uv_pars_fragment:I1,uv_pars_vertex:D1,uv_vertex:U1,worldpos_vertex:N1,background_vert:F1,background_frag:O1,backgroundCube_vert:k1,backgroundCube_frag:B1,cube_vert:z1,cube_frag:V1,depth_vert:H1,depth_frag:G1,distanceRGBA_vert:W1,distanceRGBA_frag:$1,equirect_vert:X1,equirect_frag:q1,linedashed_vert:Y1,linedashed_frag:K1,meshbasic_vert:j1,meshbasic_frag:Z1,meshlambert_vert:J1,meshlambert_frag:Q1,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:rM,meshphong_frag:sM,meshphysical_vert:oM,meshphysical_frag:aM,meshtoon_vert:lM,meshtoon_frag:cM,points_vert:uM,points_frag:fM,shadow_vert:dM,shadow_frag:hM,sprite_vert:pM,sprite_frag:mM},Te={common:{diffuse:{value:new Ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ke(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},gi={basic:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:Qe.meshbasic_vert,fragmentShader:Qe.meshbasic_frag},lambert:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Qe.meshlambert_vert,fragmentShader:Qe.meshlambert_frag},phong:{uniforms:un([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},specular:{value:new Ke(1118481)},shininess:{value:30}}]),vertexShader:Qe.meshphong_vert,fragmentShader:Qe.meshphong_frag},standard:{uniforms:un([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag},toon:{uniforms:un([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ke(0)}}]),vertexShader:Qe.meshtoon_vert,fragmentShader:Qe.meshtoon_frag},matcap:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:Qe.meshmatcap_vert,fragmentShader:Qe.meshmatcap_frag},points:{uniforms:un([Te.points,Te.fog]),vertexShader:Qe.points_vert,fragmentShader:Qe.points_frag},dashed:{uniforms:un([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qe.linedashed_vert,fragmentShader:Qe.linedashed_frag},depth:{uniforms:un([Te.common,Te.displacementmap]),vertexShader:Qe.depth_vert,fragmentShader:Qe.depth_frag},normal:{uniforms:un([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:Qe.meshnormal_vert,fragmentShader:Qe.meshnormal_frag},sprite:{uniforms:un([Te.sprite,Te.fog]),vertexShader:Qe.sprite_vert,fragmentShader:Qe.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qe.background_vert,fragmentShader:Qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:Qe.backgroundCube_vert,fragmentShader:Qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qe.cube_vert,fragmentShader:Qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qe.equirect_vert,fragmentShader:Qe.equirect_frag},distanceRGBA:{uniforms:un([Te.common,Te.displacementmap,{referencePosition:{value:new oe},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qe.distanceRGBA_vert,fragmentShader:Qe.distanceRGBA_frag},shadow:{uniforms:un([Te.lights,Te.fog,{color:{value:new Ke(0)},opacity:{value:1}}]),vertexShader:Qe.shadow_vert,fragmentShader:Qe.shadow_frag}};gi.physical={uniforms:un([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ke(0)},specularColor:{value:new Ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:Qe.meshphysical_vert,fragmentShader:Qe.meshphysical_frag};const Wa={r:0,b:0,g:0},Or=new Xi,gM=new Ht;function _M(n,e,t,i,r,s,o){const a=new Ke(0);let l=s===!0?0:1,c,u,f=null,d=0,h=null;function _(S){let x=S.isScene===!0?S.background:null;return x&&x.isTexture&&(x=(S.backgroundBlurriness>0?t:e).get(x)),x}function g(S){let x=!1;const T=_(S);T===null?m(a,l):T&&T.isColor&&(m(T,1),x=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(S,x){const T=_(x);T&&(T.isCubeTexture||T.mapping===Zl)?(u===void 0&&(u=new Xn(new da(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:ro(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,A,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Or.copy(x.backgroundRotation),Or.x*=-1,Or.y*=-1,Or.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Or.y*=-1,Or.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(gM.makeRotationFromEuler(Or)),u.material.toneMapped=mt.getTransfer(T.colorSpace)!==xt,(f!==T||d!==T.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=T,d=T.version,h=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Xn(new hs(2,2),new oi({name:"BackgroundMaterial",uniforms:ro(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=mt.getTransfer(T.colorSpace)!==xt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||d!==T.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,d=T.version,h=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function m(S,x){S.getRGB(Wa,Dg(n)),i.buffers.color.setClear(Wa.r,Wa.g,Wa.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(S,x=1){a.set(S),l=x,m(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,m(a,l)},render:g,addToRenderList:p}}function vM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(b,U,X,H,Z){let ae=!1;const j=f(H,X,U);s!==j&&(s=j,c(s.object)),ae=h(b,H,X,Z),ae&&_(b,H,X,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ae||o)&&(o=!1,T(b,U,X,H),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,U,X){const H=X.wireframe===!0;let Z=i[b.id];Z===void 0&&(Z={},i[b.id]=Z);let ae=Z[U.id];ae===void 0&&(ae={},Z[U.id]=ae);let j=ae[H];return j===void 0&&(j=d(l()),ae[H]=j),j}function d(b){const U=[],X=[],H=[];for(let Z=0;Z<t;Z++)U[Z]=0,X[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:X,attributeDivisors:H,object:b,attributes:{},index:null}}function h(b,U,X,H){const Z=s.attributes,ae=U.attributes;let j=0;const ne=X.getAttributes();for(const $ in ne)if(ne[$].location>=0){const ye=Z[$];let _e=ae[$];if(_e===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(_e=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(_e=b.instanceColor)),ye===void 0||ye.attribute!==_e||_e&&ye.data!==_e.data)return!0;j++}return s.attributesNum!==j||s.index!==H}function _(b,U,X,H){const Z={},ae=U.attributes;let j=0;const ne=X.getAttributes();for(const $ in ne)if(ne[$].location>=0){let ye=ae[$];ye===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(ye=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(ye=b.instanceColor));const _e={};_e.attribute=ye,ye&&ye.data&&(_e.data=ye.data),Z[$]=_e,j++}s.attributes=Z,s.attributesNum=j,s.index=H}function g(){const b=s.newAttributes;for(let U=0,X=b.length;U<X;U++)b[U]=0}function p(b){m(b,0)}function m(b,U){const X=s.newAttributes,H=s.enabledAttributes,Z=s.attributeDivisors;X[b]=1,H[b]===0&&(n.enableVertexAttribArray(b),H[b]=1),Z[b]!==U&&(n.vertexAttribDivisor(b,U),Z[b]=U)}function S(){const b=s.newAttributes,U=s.enabledAttributes;for(let X=0,H=U.length;X<H;X++)U[X]!==b[X]&&(n.disableVertexAttribArray(X),U[X]=0)}function x(b,U,X,H,Z,ae,j){j===!0?n.vertexAttribIPointer(b,U,X,Z,ae):n.vertexAttribPointer(b,U,X,H,Z,ae)}function T(b,U,X,H){g();const Z=H.attributes,ae=X.getAttributes(),j=U.defaultAttributeValues;for(const ne in ae){const $=ae[ne];if($.location>=0){let Se=Z[ne];if(Se===void 0&&(ne==="instanceMatrix"&&b.instanceMatrix&&(Se=b.instanceMatrix),ne==="instanceColor"&&b.instanceColor&&(Se=b.instanceColor)),Se!==void 0){const ye=Se.normalized,_e=Se.itemSize,De=e.get(Se);if(De===void 0)continue;const je=De.buffer,ee=De.type,fe=De.bytesPerElement,Ee=ee===n.INT||ee===n.UNSIGNED_INT||Se.gpuType===Kf;if(Se.isInterleavedBufferAttribute){const we=Se.data,Oe=we.stride,ze=Se.offset;if(we.isInstancedInterleavedBuffer){for(let $e=0;$e<$.locationSize;$e++)m($.location+$e,we.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let $e=0;$e<$.locationSize;$e++)p($.location+$e);n.bindBuffer(n.ARRAY_BUFFER,je);for(let $e=0;$e<$.locationSize;$e++)x($.location+$e,_e/$.locationSize,ee,ye,Oe*fe,(ze+_e/$.locationSize*$e)*fe,Ee)}else{if(Se.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)m($.location+we,Se.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let we=0;we<$.locationSize;we++)p($.location+we);n.bindBuffer(n.ARRAY_BUFFER,je);for(let we=0;we<$.locationSize;we++)x($.location+we,_e/$.locationSize,ee,ye,_e*fe,_e/$.locationSize*we*fe,Ee)}}else if(j!==void 0){const ye=j[ne];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv($.location,ye);break;case 3:n.vertexAttrib3fv($.location,ye);break;case 4:n.vertexAttrib4fv($.location,ye);break;default:n.vertexAttrib1fv($.location,ye)}}}}S()}function L(){P();for(const b in i){const U=i[b];for(const X in U){const H=U[X];for(const Z in H)u(H[Z].object),delete H[Z];delete U[X]}delete i[b]}}function A(b){if(i[b.id]===void 0)return;const U=i[b.id];for(const X in U){const H=U[X];for(const Z in H)u(H[Z].object),delete H[Z];delete U[X]}delete i[b.id]}function E(b){for(const U in i){const X=i[U];if(X[b.id]===void 0)continue;const H=X[b.id];for(const Z in H)u(H[Z].object),delete H[Z];delete X[b.id]}}function P(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:p,disableUnusedAttributes:S}}function xM(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let h=0;for(let _=0;_<f;_++)h+=u[_];t.update(h,i,1)}function l(c,u,f,d){if(f===0)return;const h=e.get("WEBGL_multi_draw");if(h===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{h.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let _=0;for(let g=0;g<f;g++)_+=u[g];for(let g=0;g<d.length;g++)t.update(_,i,d[g])}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function yM(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const E=A===la&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==$i&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Vi&&!E)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const f=t.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),h=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=h>0,L=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,maxTextures:d,maxVertexTextures:h,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:m,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:T,maxSamples:L}}function SM(n){const e=this;let t=null,i=0,r=!1,s=!1;const o=new Hr,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){const _=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!r||_===null||_.length===0||s&&!p)s?u(null):c();else{const S=s?0:i,x=S*4;let T=m.clippingState||null;l.value=T,T=u(_,d,x,h);for(let L=0;L!==x;++L)T[L]=t[L];m.clippingState=T,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,_){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=l.value,_!==!0||p===null){const m=h+g*4,S=d.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<m)&&(p=new Float32Array(m));for(let x=0,T=h;x!==g;++x,T+=4)o.copy(f[x]).applyMatrix4(S,a),o.normal.toArray(p,T),p[T+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function bM(n){let e=new WeakMap;function t(o,a){return a===Au?o.mapping=eo:a===Cu&&(o.mapping=to),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Au||a===Cu)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new DS(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class kg extends Ug{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Os=4,Hh=[.125,.215,.35,.446,.526,.582],Kr=20,kc=new kg,Gh=new Ke;let Bc=null,zc=0,Vc=0,Hc=!1;const Gr=(1+Math.sqrt(5))/2,Us=1/Gr,Wh=[new oe(-Gr,Us,0),new oe(Gr,Us,0),new oe(-Us,0,Gr),new oe(Us,0,Gr),new oe(0,Gr,-Us),new oe(0,Gr,Us),new oe(-1,1,-1),new oe(1,1,-1),new oe(-1,1,1),new oe(1,1,1)];class $h{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bc,zc,Vc),this._renderer.xr.enabled=Hc,e.scissorTest=!1,$a(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===eo||e.mapping===to?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bc=this._renderer.getRenderTarget(),zc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Hc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ii,minFilter:ii,generateMipmaps:!1,type:la,format:Fn,colorSpace:Rr,depthBuffer:!1},r=Xh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xh(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=MM(s)),this._blurMaterial=wM(s,e,t)}return r}_compileMaterial(e){const t=new Xn(this._lodPlanes[0],e);this._renderer.compile(t,kc)}_sceneToCubeUV(e,t,i,r){const a=new Dn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Gh),u.toneMapping=gr,u.autoClear=!1;const h=new Pg({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),_=new Xn(new da,h);let g=!1;const p=e.background;p?p.isColor&&(h.color.copy(p),e.background=null,g=!0):(h.color.copy(Gh),g=!0);for(let m=0;m<6;m++){const S=m%3;S===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):S===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const x=this._cubeSize;$a(r,S*x,m>2?x:0,x,x),u.setRenderTarget(r),g&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===eo||e.mapping===to;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=qh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new Xn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;$a(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,kc)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Wh[(r-s-1)%Wh.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,f=new Xn(this._lodPlanes[r],c),d=c.uniforms,h=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Kr-1),g=s/_,p=isFinite(s)?1+Math.floor(u*g):Kr;p>Kr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Kr}`);const m=[];let S=0;for(let E=0;E<Kr;++E){const P=E/g,y=Math.exp(-P*P/2);m.push(y),E===0?S+=y:E<p&&(S+=2*y)}for(let E=0;E<m.length;E++)m[E]=m[E]/S;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;const T=this._sizeLods[r],L=3*T*(r>x-Os?r-x+Os:0),A=4*(this._cubeSize-T);$a(t,L,A,3*T,2*T),l.setRenderTarget(t),l.render(f,kc)}}function MM(n){const e=[],t=[],i=[];let r=n;const s=n-Os+1+Hh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);t.push(a);let l=1/a;o>n-Os?l=Hh[o-n+Os-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,_=6,g=3,p=2,m=1,S=new Float32Array(g*_*h),x=new Float32Array(p*_*h),T=new Float32Array(m*_*h);for(let A=0;A<h;A++){const E=A%3*2/3-1,P=A>2?0:-1,y=[E,P,0,E+2/3,P,0,E+2/3,P+1,0,E,P,0,E+2/3,P+1,0,E,P+1,0];S.set(y,g*_*A),x.set(d,p*_*A);const b=[A,A,A,A,A,A];T.set(b,m*_*A)}const L=new ds;L.setAttribute("position",new Mi(S,g)),L.setAttribute("uv",new Mi(x,p)),L.setAttribute("faceIndex",new Mi(T,m)),e.push(L),r>Os&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Xh(n,e,t){const i=new Mr(n,e,t);return i.texture.mapping=Zl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $a(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function wM(n,e,t){const i=new Float32Array(Kr),r=new oe(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Kr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:id(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function qh(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Yh(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function id(){return`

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
	`}function EM(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===Au||l===Cu,u=l===eo||l===to;if(c||u){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $h(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new $h(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function TM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Eg("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function AM(n,e,t,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const g=d.morphAttributes[_];for(let p=0,m=g.length;p<m;p++)e.remove(g[p])}d.removeEventListener("dispose",o),delete r[d.id];const h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){const d=f.attributes;for(const _ in d)e.update(d[_],n.ARRAY_BUFFER);const h=f.morphAttributes;for(const _ in h){const g=h[_];for(let p=0,m=g.length;p<m;p++)e.update(g[p],n.ARRAY_BUFFER)}}function c(f){const d=[],h=f.index,_=f.attributes.position;let g=0;if(h!==null){const S=h.array;g=h.version;for(let x=0,T=S.length;x<T;x+=3){const L=S[x+0],A=S[x+1],E=S[x+2];d.push(L,A,A,E,E,L)}}else if(_!==void 0){const S=_.array;g=_.version;for(let x=0,T=S.length/3-1;x<T;x+=3){const L=x+0,A=x+1,E=x+2;d.push(L,A,A,E,E,L)}}else return;const p=new(wg(d)?Ig:Lg)(d,1);p.version=g;const m=s.get(f);m&&e.remove(m),s.set(f,p)}function u(f){const d=s.get(f);if(d){const h=f.index;h!==null&&d.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function CM(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function c(d,h,_){_!==0&&(n.drawElementsInstanced(i,h,s,d*o,_),t.update(h,i,_))}function u(d,h,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,_);let p=0;for(let m=0;m<_;m++)p+=h[m];t.update(p,i,1)}function f(d,h,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)c(d[m]/o,h[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,g,0,_);let m=0;for(let S=0;S<_;S++)m+=h[S];for(let S=0;S<g.length;S++)t.update(m,i,g[S])}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function RM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function PM(n,e,t){const i=new WeakMap,r=new Yt;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let y=function(){E.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();const h=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let x=0;h===!0&&(x=1),_===!0&&(x=2),g===!0&&(x=3);let T=a.attributes.position.count*x,L=1;T>e.maxTextureSize&&(L=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const A=new Float32Array(T*L*4*f),E=new Ag(A,T,L,f);E.type=Vi,E.needsUpdate=!0;const P=x*4;for(let b=0;b<f;b++){const U=p[b],X=m[b],H=S[b],Z=T*L*4*b;for(let ae=0;ae<U.count;ae++){const j=ae*P;h===!0&&(r.fromBufferAttribute(U,ae),A[Z+j+0]=r.x,A[Z+j+1]=r.y,A[Z+j+2]=r.z,A[Z+j+3]=0),_===!0&&(r.fromBufferAttribute(X,ae),A[Z+j+4]=r.x,A[Z+j+5]=r.y,A[Z+j+6]=r.z,A[Z+j+7]=0),g===!0&&(r.fromBufferAttribute(H,ae),A[Z+j+8]=r.x,A[Z+j+9]=r.y,A[Z+j+10]=r.z,A[Z+j+11]=H.itemSize===4?r.w:1)}}d={count:f,texture:E,size:new lt(T,L)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let g=0;g<c.length;g++)h+=c[g];const _=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function LM(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}class Bg extends pn{constructor(e,t,i,r,s,o,a,l,c,u=$s){if(u!==$s&&u!==io)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===$s&&(i=cs),i===void 0&&u===io&&(i=no),super(null,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=l!==void 0?l:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const zg=new pn,Kh=new Bg(1,1),Vg=new Ag,Hg=new gS,Gg=new Ng,jh=[],Zh=[],Jh=new Float32Array(16),Qh=new Float32Array(9),ep=new Float32Array(4);function po(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=jh[r];if(s===void 0&&(s=new Float32Array(r),jh[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Gt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Wt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ec(n,e){let t=Zh[e];t===void 0&&(t=new Int32Array(e),Zh[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function IM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function DM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2fv(this.addr,e),Wt(t,e)}}function UM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;n.uniform3fv(this.addr,e),Wt(t,e)}}function NM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4fv(this.addr,e),Wt(t,e)}}function FM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;ep.set(i),n.uniformMatrix2fv(this.addr,!1,ep),Wt(t,i)}}function OM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Qh.set(i),n.uniformMatrix3fv(this.addr,!1,Qh),Wt(t,i)}}function kM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Gt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Gt(t,i))return;Jh.set(i),n.uniformMatrix4fv(this.addr,!1,Jh),Wt(t,i)}}function BM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function zM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2iv(this.addr,e),Wt(t,e)}}function VM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3iv(this.addr,e),Wt(t,e)}}function HM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4iv(this.addr,e),Wt(t,e)}}function GM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function WM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;n.uniform2uiv(this.addr,e),Wt(t,e)}}function $M(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;n.uniform3uiv(this.addr,e),Wt(t,e)}}function XM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;n.uniform4uiv(this.addr,e),Wt(t,e)}}function qM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Kh.compareFunction=Mg,s=Kh):s=zg,t.setTexture2D(e||s,r)}function YM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Hg,r)}function KM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Gg,r)}function jM(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Vg,r)}function ZM(n){switch(n){case 5126:return IM;case 35664:return DM;case 35665:return UM;case 35666:return NM;case 35674:return FM;case 35675:return OM;case 35676:return kM;case 5124:case 35670:return BM;case 35667:case 35671:return zM;case 35668:case 35672:return VM;case 35669:case 35673:return HM;case 5125:return GM;case 36294:return WM;case 36295:return $M;case 36296:return XM;case 35678:case 36198:case 36298:case 36306:case 35682:return qM;case 35679:case 36299:case 36307:return YM;case 35680:case 36300:case 36308:case 36293:return KM;case 36289:case 36303:case 36311:case 36292:return jM}}function JM(n,e){n.uniform1fv(this.addr,e)}function QM(n,e){const t=po(e,this.size,2);n.uniform2fv(this.addr,t)}function ew(n,e){const t=po(e,this.size,3);n.uniform3fv(this.addr,t)}function tw(n,e){const t=po(e,this.size,4);n.uniform4fv(this.addr,t)}function nw(n,e){const t=po(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function iw(n,e){const t=po(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function rw(n,e){const t=po(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function sw(n,e){n.uniform1iv(this.addr,e)}function ow(n,e){n.uniform2iv(this.addr,e)}function aw(n,e){n.uniform3iv(this.addr,e)}function lw(n,e){n.uniform4iv(this.addr,e)}function cw(n,e){n.uniform1uiv(this.addr,e)}function uw(n,e){n.uniform2uiv(this.addr,e)}function fw(n,e){n.uniform3uiv(this.addr,e)}function dw(n,e){n.uniform4uiv(this.addr,e)}function hw(n,e,t){const i=this.cache,r=e.length,s=ec(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||zg,s[o])}function pw(n,e,t){const i=this.cache,r=e.length,s=ec(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Hg,s[o])}function mw(n,e,t){const i=this.cache,r=e.length,s=ec(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Gg,s[o])}function gw(n,e,t){const i=this.cache,r=e.length,s=ec(t,r);Gt(i,s)||(n.uniform1iv(this.addr,s),Wt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Vg,s[o])}function _w(n){switch(n){case 5126:return JM;case 35664:return QM;case 35665:return ew;case 35666:return tw;case 35674:return nw;case 35675:return iw;case 35676:return rw;case 5124:case 35670:return sw;case 35667:case 35671:return ow;case 35668:case 35672:return aw;case 35669:case 35673:return lw;case 5125:return cw;case 36294:return uw;case 36295:return fw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}class vw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ZM(t.type)}}class xw{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_w(t.type)}}class yw{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,t[a.id],i)}}}const Gc=/(\w+)(\])?(\[|\.)?/g;function tp(n,e){n.seq.push(e),n.map[e.id]=e}function Sw(n,e,t){const i=n.name,r=i.length;for(Gc.lastIndex=0;;){const s=Gc.exec(i),o=Gc.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){tp(t,c===void 0?new vw(a,n,e):new xw(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new yw(a),tp(t,f)),t=f}}}class cl{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Sw(s,o,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in t&&i.push(o)}return i}}function np(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const bw=37297;let Mw=0;function ww(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function Ew(n){const e=mt.getPrimaries(mt.workingColorSpace),t=mt.getPrimaries(n);let i;switch(e===t?i="":e===Sl&&t===yl?i="LinearDisplayP3ToLinearSRGB":e===yl&&t===Sl&&(i="LinearSRGBToLinearDisplayP3"),n){case Rr:case Jl:return[i,"LinearTransferOETF"];case hi:case td:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ip(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ww(n.getShaderSource(e),o)}else return r}function Tw(n,e){const t=Ew(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Aw(n,e){let t;switch(e){case Gy:t="Linear";break;case Wy:t="Reinhard";break;case $y:t="OptimizedCineon";break;case Xy:t="ACESFilmic";break;case Yy:t="AgX";break;case Ky:t="Neutral";break;case qy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Cw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function Rw(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Pw(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),o=s.name;let a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Eo(n){return n!==""}function rp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function sp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Lw=/^[ \t]*#include +<([\w\d./]+)>/gm;function sf(n){return n.replace(Lw,Dw)}const Iw=new Map;function Dw(n,e){let t=Qe[e];if(t===void 0){const i=Iw.get(e);if(i!==void 0)t=Qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sf(t)}const Uw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function op(n){return n.replace(Uw,Nw)}function Nw(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function ap(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Fw(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ug?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===my?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fi&&(e="SHADOWMAP_TYPE_VSM"),e}function Ow(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case eo:case to:e="ENVMAP_TYPE_CUBE";break;case Zl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kw(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case to:e="ENVMAP_MODE_REFRACTION";break}return e}function Bw(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fg:e="ENVMAP_BLENDING_MULTIPLY";break;case Vy:e="ENVMAP_BLENDING_MIX";break;case Hy:e="ENVMAP_BLENDING_ADD";break}return e}function zw(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Vw(n,e,t,i){const r=n.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Fw(t),c=Ow(t),u=kw(t),f=Bw(t),d=zw(t),h=Cw(t),_=Rw(s),g=r.createProgram();let p,m,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Eo).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Eo).join(`
`),m.length>0&&(m+=`
`)):(p=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),m=[ap(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?Qe.tonemapping_pars_fragment:"",t.toneMapping!==gr?Aw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Qe.colorspace_pars_fragment,Tw("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Eo).join(`
`)),o=sf(o),o=rp(o,t),o=sp(o,t),a=sf(a),a=rp(a,t),a=sp(a,t),o=op(o),a=op(a),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const x=S+p+o,T=S+m+a,L=np(r,r.VERTEX_SHADER,x),A=np(r,r.FRAGMENT_SHADER,T);r.attachShader(g,L),r.attachShader(g,A),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function E(U){if(n.debug.checkShaderErrors){const X=r.getProgramInfoLog(g).trim(),H=r.getShaderInfoLog(L).trim(),Z=r.getShaderInfoLog(A).trim();let ae=!0,j=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(ae=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,L,A);else{const ne=ip(r,L,"vertex"),$=ip(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+X+`
`+ne+`
`+$)}else X!==""?console.warn("THREE.WebGLProgram: Program Info Log:",X):(H===""||Z==="")&&(j=!1);j&&(U.diagnostics={runnable:ae,programLog:X,vertexShader:{log:H,prefix:p},fragmentShader:{log:Z,prefix:m}})}r.deleteShader(L),r.deleteShader(A),P=new cl(r,g),y=Pw(r,g)}let P;this.getUniforms=function(){return P===void 0&&E(this),P};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(g,bw)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mw++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=L,this.fragmentShader=A,this}let Hw=0;class Gw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ww(e),t.set(e,i)),i}}class Ww{constructor(e){this.id=Hw++,this.code=e,this.usedTimes=0}}function $w(n,e,t,i,r,s,o){const a=new Cg,l=new Gw,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let h=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,b,U,X,H){const Z=X.fog,ae=H.geometry,j=y.isMeshStandardMaterial?X.environment:null,ne=(y.isMeshStandardMaterial?t:e).get(y.envMap||j),$=ne&&ne.mapping===Zl?ne.image.height:null,Se=_[y.type];y.precision!==null&&(h=r.getMaxPrecision(y.precision),h!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",h,"instead."));const ye=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,_e=ye!==void 0?ye.length:0;let De=0;ae.morphAttributes.position!==void 0&&(De=1),ae.morphAttributes.normal!==void 0&&(De=2),ae.morphAttributes.color!==void 0&&(De=3);let je,ee,fe,Ee;if(Se){const ot=gi[Se];je=ot.vertexShader,ee=ot.fragmentShader}else je=y.vertexShader,ee=y.fragmentShader,l.update(y),fe=l.getVertexShaderID(y),Ee=l.getFragmentShaderID(y);const we=n.getRenderTarget(),Oe=H.isInstancedMesh===!0,ze=H.isBatchedMesh===!0,$e=!!y.map,it=!!y.matcap,k=!!ne,I=!!y.aoMap,N=!!y.lightMap,K=!!y.bumpMap,Y=!!y.normalMap,z=!!y.displacementMap,V=!!y.emissiveMap,B=!!y.metalnessMap,w=!!y.roughnessMap,v=y.anisotropy>0,M=y.clearcoat>0,D=y.dispersion>0,F=y.iridescence>0,O=y.sheen>0,J=y.transmission>0,Q=v&&!!y.anisotropyMap,te=M&&!!y.clearcoatMap,le=M&&!!y.clearcoatNormalMap,se=M&&!!y.clearcoatRoughnessMap,me=F&&!!y.iridescenceMap,Ue=F&&!!y.iridescenceThicknessMap,Ce=O&&!!y.sheenColorMap,ve=O&&!!y.sheenRoughnessMap,Re=!!y.specularMap,Pe=!!y.specularColorMap,Je=!!y.specularIntensityMap,G=J&&!!y.transmissionMap,xe=J&&!!y.thicknessMap,ce=!!y.gradientMap,ue=!!y.alphaMap,Me=y.alphaTest>0,He=!!y.alphaHash,rt=!!y.extensions;let Rt=gr;y.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Rt=n.toneMapping);const Ot={shaderID:Se,shaderType:y.type,shaderName:y.name,vertexShader:je,fragmentShader:ee,defines:y.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:h,batching:ze,batchingColor:ze&&H._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&H.instanceColor!==null,instancingMorph:Oe&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Rr,alphaToCoverage:!!y.alphaToCoverage,map:$e,matcap:it,envMap:k,envMapMode:k&&ne.mapping,envMapCubeUVHeight:$,aoMap:I,lightMap:N,bumpMap:K,normalMap:Y,displacementMap:d&&z,emissiveMap:V,normalMapObjectSpace:Y&&y.normalMapType===eS,normalMapTangentSpace:Y&&y.normalMapType===Qy,metalnessMap:B,roughnessMap:w,anisotropy:v,anisotropyMap:Q,clearcoat:M,clearcoatMap:te,clearcoatNormalMap:le,clearcoatRoughnessMap:se,dispersion:D,iridescence:F,iridescenceMap:me,iridescenceThicknessMap:Ue,sheen:O,sheenColorMap:Ce,sheenRoughnessMap:ve,specularMap:Re,specularColorMap:Pe,specularIntensityMap:Je,transmission:J,transmissionMap:G,thicknessMap:xe,gradientMap:ce,opaque:y.transparent===!1&&y.blending===Ws&&y.alphaToCoverage===!1,alphaMap:ue,alphaTest:Me,alphaHash:He,combine:y.combine,mapUv:$e&&g(y.map.channel),aoMapUv:I&&g(y.aoMap.channel),lightMapUv:N&&g(y.lightMap.channel),bumpMapUv:K&&g(y.bumpMap.channel),normalMapUv:Y&&g(y.normalMap.channel),displacementMapUv:z&&g(y.displacementMap.channel),emissiveMapUv:V&&g(y.emissiveMap.channel),metalnessMapUv:B&&g(y.metalnessMap.channel),roughnessMapUv:w&&g(y.roughnessMap.channel),anisotropyMapUv:Q&&g(y.anisotropyMap.channel),clearcoatMapUv:te&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:le&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:ve&&g(y.sheenRoughnessMap.channel),specularMapUv:Re&&g(y.specularMap.channel),specularColorMapUv:Pe&&g(y.specularColorMap.channel),specularIntensityMapUv:Je&&g(y.specularIntensityMap.channel),transmissionMapUv:G&&g(y.transmissionMap.channel),thicknessMapUv:xe&&g(y.thicknessMap.channel),alphaMapUv:ue&&g(y.alphaMap.channel),vertexTangents:!!ae.attributes.tangent&&(Y||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ae.attributes.uv&&($e||ue),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:H.isSkinnedMesh===!0,morphTargets:ae.morphAttributes.position!==void 0,morphNormals:ae.morphAttributes.normal!==void 0,morphColors:ae.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:De,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:$e&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===zi,flipSided:y.side===vn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:rt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&y.extensions.multiDraw===!0||ze)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ot.vertexUv1s=c.has(1),Ot.vertexUv2s=c.has(2),Ot.vertexUv3s=c.has(3),c.clear(),Ot}function m(y){const b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(const U in y.defines)b.push(U),b.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(S(b,y),x(b,y),b.push(n.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function S(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapCubeUVHeight),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.morphAttributeCount),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function x(y,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.skinning&&a.enable(4),b.morphTargets&&a.enable(5),b.morphNormals&&a.enable(6),b.morphColors&&a.enable(7),b.premultipliedAlpha&&a.enable(8),b.shadowMapEnabled&&a.enable(9),b.doubleSided&&a.enable(10),b.flipSided&&a.enable(11),b.useDepthPacking&&a.enable(12),b.dithering&&a.enable(13),b.transmission&&a.enable(14),b.sheen&&a.enable(15),b.opaque&&a.enable(16),b.pointsUvs&&a.enable(17),b.decodeVideoTexture&&a.enable(18),b.alphaToCoverage&&a.enable(19),y.push(a.mask)}function T(y){const b=_[y.type];let U;if(b){const X=gi[b];U=RS.clone(X.uniforms)}else U=y.uniforms;return U}function L(y,b){let U;for(let X=0,H=u.length;X<H;X++){const Z=u[X];if(Z.cacheKey===b){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new Vw(n,b,y,s),u.push(U)),U}function A(y){if(--y.usedTimes===0){const b=u.indexOf(y);u[b]=u[u.length-1],u.pop(),y.destroy()}}function E(y){l.remove(y)}function P(){l.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:T,acquireProgram:L,releaseProgram:A,releaseShaderCache:E,programs:u,dispose:P}}function Xw(){let n=new WeakMap;function e(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function t(s){n.delete(s)}function i(s,o,a){n.get(s)[o]=a}function r(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:r}}function qw(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function cp(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,h,_,g,p){let m=n[e];return m===void 0?(m={id:f.id,object:f,geometry:d,material:h,groupOrder:_,renderOrder:f.renderOrder,z:g,group:p},n[e]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=h,m.groupOrder=_,m.renderOrder=f.renderOrder,m.z=g,m.group=p),e++,m}function a(f,d,h,_,g,p){const m=o(f,d,h,_,g,p);h.transmission>0?i.push(m):h.transparent===!0?r.push(m):t.push(m)}function l(f,d,h,_,g,p){const m=o(f,d,h,_,g,p);h.transmission>0?i.unshift(m):h.transparent===!0?r.unshift(m):t.unshift(m)}function c(f,d){t.length>1&&t.sort(f||qw),i.length>1&&i.sort(d||lp),r.length>1&&r.sort(d||lp)}function u(){for(let f=e,d=n.length;f<d;f++){const h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Yw(){let n=new WeakMap;function e(i,r){const s=n.get(i);let o;return s===void 0?(o=new cp,n.set(i,[o])):r>=s.length?(o=new cp,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Kw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new oe,color:new Ke};break;case"SpotLight":t={position:new oe,direction:new oe,color:new Ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new oe,color:new Ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new oe,skyColor:new Ke,groundColor:new Ke};break;case"RectAreaLight":t={color:new Ke,position:new oe,halfWidth:new oe,halfHeight:new oe};break}return n[e.id]=t,t}}}function jw(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Zw=0;function Jw(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qw(n){const e=new Kw,t=jw(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new oe);const r=new oe,s=new Ht,o=new Ht;function a(c){let u=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let h=0,_=0,g=0,p=0,m=0,S=0,x=0,T=0,L=0,A=0,E=0;c.sort(Jw);for(let y=0,b=c.length;y<b;y++){const U=c[y],X=U.color,H=U.intensity,Z=U.distance,ae=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=X.r*H,f+=X.g*H,d+=X.b*H;else if(U.isLightProbe){for(let j=0;j<9;j++)i.probe[j].addScaledVector(U.sh.coefficients[j],H);E++}else if(U.isDirectionalLight){const j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ne=U.shadow,$=t.get(U);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,i.directionalShadow[h]=$,i.directionalShadowMap[h]=ae,i.directionalShadowMatrix[h]=U.shadow.matrix,S++}i.directional[h]=j,h++}else if(U.isSpotLight){const j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(X).multiplyScalar(H),j.distance=Z,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,i.spot[g]=j;const ne=U.shadow;if(U.map&&(i.spotLightMap[L]=U.map,L++,ne.updateMatrices(U),U.castShadow&&A++),i.spotLightMatrix[g]=ne.matrix,U.castShadow){const $=t.get(U);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,i.spotShadow[g]=$,i.spotShadowMap[g]=ae,T++}g++}else if(U.isRectAreaLight){const j=e.get(U);j.color.copy(X).multiplyScalar(H),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),i.rectArea[p]=j,p++}else if(U.isPointLight){const j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){const ne=U.shadow,$=t.get(U);$.shadowIntensity=ne.intensity,$.shadowBias=ne.bias,$.shadowNormalBias=ne.normalBias,$.shadowRadius=ne.radius,$.shadowMapSize=ne.mapSize,$.shadowCameraNear=ne.camera.near,$.shadowCameraFar=ne.camera.far,i.pointShadow[_]=$,i.pointShadowMap[_]=ae,i.pointShadowMatrix[_]=U.shadow.matrix,x++}i.point[_]=j,_++}else if(U.isHemisphereLight){const j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(H),j.groundColor.copy(U.groundColor).multiplyScalar(H),i.hemi[m]=j,m++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;const P=i.hash;(P.directionalLength!==h||P.pointLength!==_||P.spotLength!==g||P.rectAreaLength!==p||P.hemiLength!==m||P.numDirectionalShadows!==S||P.numPointShadows!==x||P.numSpotShadows!==T||P.numSpotMaps!==L||P.numLightProbes!==E)&&(i.directional.length=h,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=m,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=T+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=E,P.directionalLength=h,P.pointLength=_,P.spotLength=g,P.rectAreaLength=p,P.hemiLength=m,P.numDirectionalShadows=S,P.numPointShadows=x,P.numSpotShadows=T,P.numSpotMaps=L,P.numLightProbes=E,i.version=Zw++)}function l(c,u){let f=0,d=0,h=0,_=0,g=0;const p=u.matrixWorldInverse;for(let m=0,S=c.length;m<S;m++){const x=c[m];if(x.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),f++}else if(x.isSpotLight){const T=i.spot[h];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),h++}else if(x.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),T.halfWidth.set(x.width*.5,0,0),T.halfHeight.set(0,x.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(x.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(x.matrixWorld),T.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const T=i.hemi[g];T.direction.setFromMatrixPosition(x.matrixWorld),T.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:i}}function up(n){const e=new Qw(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function eE(n){let e=new WeakMap;function t(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new up(n),e.set(r,[a])):s>=o.length?(a=new up(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}class tE extends Ql{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nE extends Ql{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const iE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rE=`uniform sampler2D shadow_pass;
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
}`;function sE(n,e,t){let i=new Fg;const r=new lt,s=new lt,o=new Yt,a=new tE({depthPacking:Jy}),l=new nE,c={},u=t.maxTextureSize,f={[br]:vn,[vn]:br,[zi]:zi},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:iE,fragmentShader:rE}),h=d.clone();h.defines.HORIZONTAL_PASS=1;const _=new ds;_.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Xn(_,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ug;let m=this.type;this.render=function(A,E,P){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),X=n.state;X.setBlending(mr),X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const H=m!==Fi&&this.type===Fi,Z=m===Fi&&this.type!==Fi;for(let ae=0,j=A.length;ae<j;ae++){const ne=A[ae],$=ne.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const Se=$.getFrameExtents();if(r.multiply(Se),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Se.x),r.x=s.x*Se.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Se.y),r.y=s.y*Se.y,$.mapSize.y=s.y)),$.map===null||H===!0||Z===!0){const _e=this.type!==Fi?{minFilter:sn,magFilter:sn}:{};$.map!==null&&$.map.dispose(),$.map=new Mr(r.x,r.y,_e),$.map.texture.name=ne.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const ye=$.getViewportCount();for(let _e=0;_e<ye;_e++){const De=$.getViewport(_e);o.set(s.x*De.x,s.y*De.y,s.x*De.z,s.y*De.w),X.viewport(o),$.updateMatrices(ne,_e),i=$.getFrustum(),T(E,P,$.camera,ne,this.type)}$.isPointLightShadow!==!0&&this.type===Fi&&S($,P),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(y,b,U)};function S(A,E){const P=e.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,h.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Mr(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(E,null,P,d,g,null),h.uniforms.shadow_pass.value=A.mapPass.texture,h.uniforms.resolution.value=A.mapSize,h.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(E,null,P,h,g,null)}function x(A,E,P,y){let b=null;const U=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(U!==void 0)b=U;else if(b=P.isPointLight===!0?l:a,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const X=b.uuid,H=E.uuid;let Z=c[X];Z===void 0&&(Z={},c[X]=Z);let ae=Z[H];ae===void 0&&(ae=b.clone(),Z[H]=ae,E.addEventListener("dispose",L)),b=ae}if(b.visible=E.visible,b.wireframe=E.wireframe,y===Fi?b.side=E.shadowSide!==null?E.shadowSide:E.side:b.side=E.shadowSide!==null?E.shadowSide:f[E.side],b.alphaMap=E.alphaMap,b.alphaTest=E.alphaTest,b.map=E.map,b.clipShadows=E.clipShadows,b.clippingPlanes=E.clippingPlanes,b.clipIntersection=E.clipIntersection,b.displacementMap=E.displacementMap,b.displacementScale=E.displacementScale,b.displacementBias=E.displacementBias,b.wireframeLinewidth=E.wireframeLinewidth,b.linewidth=E.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const X=n.properties.get(b);X.light=P}return b}function T(A,E,P,y,b){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&b===Fi)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const H=e.update(A),Z=A.material;if(Array.isArray(Z)){const ae=H.groups;for(let j=0,ne=ae.length;j<ne;j++){const $=ae[j],Se=Z[$.materialIndex];if(Se&&Se.visible){const ye=x(A,Se,y,b);A.onBeforeShadow(n,A,E,P,H,ye,$),n.renderBufferDirect(P,null,H,ye,A,$),A.onAfterShadow(n,A,E,P,H,ye,$)}}}else if(Z.visible){const ae=x(A,Z,y,b);A.onBeforeShadow(n,A,E,P,H,ae,null),n.renderBufferDirect(P,null,H,ae,A,null),A.onAfterShadow(n,A,E,P,H,ae,null)}}const X=A.children;for(let H=0,Z=X.length;H<Z;H++)T(X[H],E,P,y,b)}function L(A){A.target.removeEventListener("dispose",L);for(const P in c){const y=c[P],b=A.target.uuid;b in y&&(y[b].dispose(),delete y[b])}}}function oE(n){function e(){let G=!1;const xe=new Yt;let ce=null;const ue=new Yt(0,0,0,0);return{setMask:function(Me){ce!==Me&&!G&&(n.colorMask(Me,Me,Me,Me),ce=Me)},setLocked:function(Me){G=Me},setClear:function(Me,He,rt,Rt,Ot){Ot===!0&&(Me*=Rt,He*=Rt,rt*=Rt),xe.set(Me,He,rt,Rt),ue.equals(xe)===!1&&(n.clearColor(Me,He,rt,Rt),ue.copy(xe))},reset:function(){G=!1,ce=null,ue.set(-1,0,0,0)}}}function t(){let G=!1,xe=null,ce=null,ue=null;return{setTest:function(Me){Me?Ee(n.DEPTH_TEST):we(n.DEPTH_TEST)},setMask:function(Me){xe!==Me&&!G&&(n.depthMask(Me),xe=Me)},setFunc:function(Me){if(ce!==Me){switch(Me){case Uy:n.depthFunc(n.NEVER);break;case Ny:n.depthFunc(n.ALWAYS);break;case Fy:n.depthFunc(n.LESS);break;case vl:n.depthFunc(n.LEQUAL);break;case Oy:n.depthFunc(n.EQUAL);break;case ky:n.depthFunc(n.GEQUAL);break;case By:n.depthFunc(n.GREATER);break;case zy:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ce=Me}},setLocked:function(Me){G=Me},setClear:function(Me){ue!==Me&&(n.clearDepth(Me),ue=Me)},reset:function(){G=!1,xe=null,ce=null,ue=null}}}function i(){let G=!1,xe=null,ce=null,ue=null,Me=null,He=null,rt=null,Rt=null,Ot=null;return{setTest:function(ot){G||(ot?Ee(n.STENCIL_TEST):we(n.STENCIL_TEST))},setMask:function(ot){xe!==ot&&!G&&(n.stencilMask(ot),xe=ot)},setFunc:function(ot,pe,Ae){(ce!==ot||ue!==pe||Me!==Ae)&&(n.stencilFunc(ot,pe,Ae),ce=ot,ue=pe,Me=Ae)},setOp:function(ot,pe,Ae){(He!==ot||rt!==pe||Rt!==Ae)&&(n.stencilOp(ot,pe,Ae),He=ot,rt=pe,Rt=Ae)},setLocked:function(ot){G=ot},setClear:function(ot){Ot!==ot&&(n.clearStencil(ot),Ot=ot)},reset:function(){G=!1,xe=null,ce=null,ue=null,Me=null,He=null,rt=null,Rt=null,Ot=null}}}const r=new e,s=new t,o=new i,a=new WeakMap,l=new WeakMap;let c={},u={},f=new WeakMap,d=[],h=null,_=!1,g=null,p=null,m=null,S=null,x=null,T=null,L=null,A=new Ke(0,0,0),E=0,P=!1,y=null,b=null,U=null,X=null,H=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ae=!1,j=0;const ne=n.getParameter(n.VERSION);ne.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(ne)[1]),ae=j>=1):ne.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),ae=j>=2);let $=null,Se={};const ye=n.getParameter(n.SCISSOR_BOX),_e=n.getParameter(n.VIEWPORT),De=new Yt().fromArray(ye),je=new Yt().fromArray(_e);function ee(G,xe,ce,ue){const Me=new Uint8Array(4),He=n.createTexture();n.bindTexture(G,He),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let rt=0;rt<ce;rt++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(xe,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(xe+rt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return He}const fe={};fe[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Ee(n.DEPTH_TEST),s.setFunc(vl),K(!1),Y(_h),Ee(n.CULL_FACE),I(mr);function Ee(G){c[G]!==!0&&(n.enable(G),c[G]=!0)}function we(G){c[G]!==!1&&(n.disable(G),c[G]=!1)}function Oe(G,xe){return u[G]!==xe?(n.bindFramebuffer(G,xe),u[G]=xe,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=xe),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=xe),!0):!1}function ze(G,xe){let ce=d,ue=!1;if(G){ce=f.get(xe),ce===void 0&&(ce=[],f.set(xe,ce));const Me=G.textures;if(ce.length!==Me.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let He=0,rt=Me.length;He<rt;He++)ce[He]=n.COLOR_ATTACHMENT0+He;ce.length=Me.length,ue=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ce)}function $e(G){return h!==G?(n.useProgram(G),h=G,!0):!1}const it={[Yr]:n.FUNC_ADD,[_y]:n.FUNC_SUBTRACT,[vy]:n.FUNC_REVERSE_SUBTRACT};it[xy]=n.MIN,it[yy]=n.MAX;const k={[Sy]:n.ZERO,[by]:n.ONE,[My]:n.SRC_COLOR,[Eu]:n.SRC_ALPHA,[Ry]:n.SRC_ALPHA_SATURATE,[Ay]:n.DST_COLOR,[Ey]:n.DST_ALPHA,[wy]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[Cy]:n.ONE_MINUS_DST_COLOR,[Ty]:n.ONE_MINUS_DST_ALPHA,[Py]:n.CONSTANT_COLOR,[Ly]:n.ONE_MINUS_CONSTANT_COLOR,[Iy]:n.CONSTANT_ALPHA,[Dy]:n.ONE_MINUS_CONSTANT_ALPHA};function I(G,xe,ce,ue,Me,He,rt,Rt,Ot,ot){if(G===mr){_===!0&&(we(n.BLEND),_=!1);return}if(_===!1&&(Ee(n.BLEND),_=!0),G!==gy){if(G!==g||ot!==P){if((p!==Yr||x!==Yr)&&(n.blendEquation(n.FUNC_ADD),p=Yr,x=Yr),ot)switch(G){case Ws:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wu:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Ws:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wu:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}m=null,S=null,T=null,L=null,A.set(0,0,0),E=0,g=G,P=ot}return}Me=Me||xe,He=He||ce,rt=rt||ue,(xe!==p||Me!==x)&&(n.blendEquationSeparate(it[xe],it[Me]),p=xe,x=Me),(ce!==m||ue!==S||He!==T||rt!==L)&&(n.blendFuncSeparate(k[ce],k[ue],k[He],k[rt]),m=ce,S=ue,T=He,L=rt),(Rt.equals(A)===!1||Ot!==E)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Ot),A.copy(Rt),E=Ot),g=G,P=!1}function N(G,xe){G.side===zi?we(n.CULL_FACE):Ee(n.CULL_FACE);let ce=G.side===vn;xe&&(ce=!ce),K(ce),G.blending===Ws&&G.transparent===!1?I(mr):I(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),s.setFunc(G.depthFunc),s.setTest(G.depthTest),s.setMask(G.depthWrite),r.setMask(G.colorWrite);const ue=G.stencilWrite;o.setTest(ue),ue&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),V(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):we(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(G){y!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),y=G)}function Y(G){G!==hy?(Ee(n.CULL_FACE),G!==b&&(G===_h?n.cullFace(n.BACK):G===py?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):we(n.CULL_FACE),b=G}function z(G){G!==U&&(ae&&n.lineWidth(G),U=G)}function V(G,xe,ce){G?(Ee(n.POLYGON_OFFSET_FILL),(X!==xe||H!==ce)&&(n.polygonOffset(xe,ce),X=xe,H=ce)):we(n.POLYGON_OFFSET_FILL)}function B(G){G?Ee(n.SCISSOR_TEST):we(n.SCISSOR_TEST)}function w(G){G===void 0&&(G=n.TEXTURE0+Z-1),$!==G&&(n.activeTexture(G),$=G)}function v(G,xe,ce){ce===void 0&&($===null?ce=n.TEXTURE0+Z-1:ce=$);let ue=Se[ce];ue===void 0&&(ue={type:void 0,texture:void 0},Se[ce]=ue),(ue.type!==G||ue.texture!==xe)&&($!==ce&&(n.activeTexture(ce),$=ce),n.bindTexture(G,xe||fe[G]),ue.type=G,ue.texture=xe)}function M(){const G=Se[$];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function D(){try{n.compressedTexImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function F(){try{n.compressedTexImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function O(){try{n.texSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.texSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Q(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function le(){try{n.texStorage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function me(){try{n.texImage2D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(G){De.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),De.copy(G))}function ve(G){je.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),je.copy(G))}function Re(G,xe){let ce=l.get(xe);ce===void 0&&(ce=new WeakMap,l.set(xe,ce));let ue=ce.get(G);ue===void 0&&(ue=n.getUniformBlockIndex(xe,G.name),ce.set(G,ue))}function Pe(G,xe){const ue=l.get(xe).get(G);a.get(xe)!==ue&&(n.uniformBlockBinding(xe,ue,G.__bindingPointIndex),a.set(xe,ue))}function Je(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),c={},$=null,Se={},u={},f=new WeakMap,d=[],h=null,_=!1,g=null,p=null,m=null,S=null,x=null,T=null,L=null,A=new Ke(0,0,0),E=0,P=!1,y=null,b=null,U=null,X=null,H=null,De.set(0,0,n.canvas.width,n.canvas.height),je.set(0,0,n.canvas.width,n.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:Ee,disable:we,bindFramebuffer:Oe,drawBuffers:ze,useProgram:$e,setBlending:I,setMaterial:N,setFlipSided:K,setCullFace:Y,setLineWidth:z,setPolygonOffset:V,setScissorTest:B,activeTexture:w,bindTexture:v,unbindTexture:M,compressedTexImage2D:D,compressedTexImage3D:F,texImage2D:me,texImage3D:Ue,updateUBOMapping:Re,uniformBlockBinding:Pe,texStorage2D:le,texStorage3D:se,texSubImage2D:O,texSubImage3D:J,compressedTexSubImage2D:Q,compressedTexSubImage3D:te,scissor:Ce,viewport:ve,reset:Je}}function fp(n,e,t,i){const r=aE(i);switch(t){case gg:return n*e;case vg:return n*e;case xg:return n*e*2;case yg:return n*e/r.components*r.byteLength;case Jf:return n*e/r.components*r.byteLength;case Sg:return n*e*2/r.components*r.byteLength;case Qf:return n*e*2/r.components*r.byteLength;case _g:return n*e*3/r.components*r.byteLength;case Fn:return n*e*4/r.components*r.byteLength;case ed:return n*e*4/r.components*r.byteLength;case rl:case sl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ol:case al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Iu:case Uu:return Math.max(n,16)*Math.max(e,8)/4;case Lu:case Du:return Math.max(n,8)*Math.max(e,8)/2;case Nu:case Fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ou:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case zu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case qu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Zu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ll:case Ju:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case bg:case ef:return Math.ceil(n/4)*Math.ceil(e/4)*8;case tf:case nf:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function aE(n){switch(n){case $i:case hg:return{byteLength:1,components:1};case Xo:case pg:case la:return{byteLength:2,components:1};case jf:case Zf:return{byteLength:2,components:4};case cs:case Kf:case Vi:return{byteLength:4,components:1};case mg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function lE(n,e,t,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,u=new WeakMap;let f;const d=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(w,v){return h?new OffscreenCanvas(w,v):Ml("canvas")}function g(w,v,M){let D=1;const F=B(w);if((F.width>M||F.height>M)&&(D=M/Math.max(F.width,F.height)),D<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const O=Math.floor(D*F.width),J=Math.floor(D*F.height);f===void 0&&(f=_(O,J));const Q=v?_(O,J):f;return Q.width=O,Q.height=J,Q.getContext("2d").drawImage(w,0,0,O,J),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+F.width+"x"+F.height+") to ("+O+"x"+J+")."),Q}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+F.width+"x"+F.height+")."),w;return w}function p(w){return w.generateMipmaps&&w.minFilter!==sn&&w.minFilter!==ii}function m(w){n.generateMipmap(w)}function S(w,v,M,D,F=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let O=v;if(v===n.RED&&(M===n.FLOAT&&(O=n.R32F),M===n.HALF_FLOAT&&(O=n.R16F),M===n.UNSIGNED_BYTE&&(O=n.R8)),v===n.RED_INTEGER&&(M===n.UNSIGNED_BYTE&&(O=n.R8UI),M===n.UNSIGNED_SHORT&&(O=n.R16UI),M===n.UNSIGNED_INT&&(O=n.R32UI),M===n.BYTE&&(O=n.R8I),M===n.SHORT&&(O=n.R16I),M===n.INT&&(O=n.R32I)),v===n.RG&&(M===n.FLOAT&&(O=n.RG32F),M===n.HALF_FLOAT&&(O=n.RG16F),M===n.UNSIGNED_BYTE&&(O=n.RG8)),v===n.RG_INTEGER&&(M===n.UNSIGNED_BYTE&&(O=n.RG8UI),M===n.UNSIGNED_SHORT&&(O=n.RG16UI),M===n.UNSIGNED_INT&&(O=n.RG32UI),M===n.BYTE&&(O=n.RG8I),M===n.SHORT&&(O=n.RG16I),M===n.INT&&(O=n.RG32I)),v===n.RGB&&M===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),v===n.RGBA){const J=F?xl:mt.getTransfer(D);M===n.FLOAT&&(O=n.RGBA32F),M===n.HALF_FLOAT&&(O=n.RGBA16F),M===n.UNSIGNED_BYTE&&(O=J===xt?n.SRGB8_ALPHA8:n.RGBA8),M===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),M===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function x(w,v){let M;return w?v===null||v===cs||v===no?M=n.DEPTH24_STENCIL8:v===Vi?M=n.DEPTH32F_STENCIL8:v===Xo&&(M=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===cs||v===no?M=n.DEPTH_COMPONENT24:v===Vi?M=n.DEPTH_COMPONENT32F:v===Xo&&(M=n.DEPTH_COMPONENT16),M}function T(w,v){return p(w)===!0||w.isFramebufferTexture&&w.minFilter!==sn&&w.minFilter!==ii?Math.log2(Math.max(v.width,v.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?v.mipmaps.length:1}function L(w){const v=w.target;v.removeEventListener("dispose",L),E(v),v.isVideoTexture&&u.delete(v)}function A(w){const v=w.target;v.removeEventListener("dispose",A),y(v)}function E(w){const v=i.get(w);if(v.__webglInit===void 0)return;const M=w.source,D=d.get(M);if(D){const F=D[v.__cacheKey];F.usedTimes--,F.usedTimes===0&&P(w),Object.keys(D).length===0&&d.delete(M)}i.remove(w)}function P(w){const v=i.get(w);n.deleteTexture(v.__webglTexture);const M=w.source,D=d.get(M);delete D[v.__cacheKey],o.memory.textures--}function y(w){const v=i.get(w);if(w.depthTexture&&w.depthTexture.dispose(),w.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(v.__webglFramebuffer[D]))for(let F=0;F<v.__webglFramebuffer[D].length;F++)n.deleteFramebuffer(v.__webglFramebuffer[D][F]);else n.deleteFramebuffer(v.__webglFramebuffer[D]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[D])}else{if(Array.isArray(v.__webglFramebuffer))for(let D=0;D<v.__webglFramebuffer.length;D++)n.deleteFramebuffer(v.__webglFramebuffer[D]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let D=0;D<v.__webglColorRenderbuffer.length;D++)v.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[D]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const M=w.textures;for(let D=0,F=M.length;D<F;D++){const O=i.get(M[D]);O.__webglTexture&&(n.deleteTexture(O.__webglTexture),o.memory.textures--),i.remove(M[D])}i.remove(w)}let b=0;function U(){b=0}function X(){const w=b;return w>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+r.maxTextures),b+=1,w}function H(w){const v=[];return v.push(w.wrapS),v.push(w.wrapT),v.push(w.wrapR||0),v.push(w.magFilter),v.push(w.minFilter),v.push(w.anisotropy),v.push(w.internalFormat),v.push(w.format),v.push(w.type),v.push(w.generateMipmaps),v.push(w.premultiplyAlpha),v.push(w.flipY),v.push(w.unpackAlignment),v.push(w.colorSpace),v.join()}function Z(w,v){const M=i.get(w);if(w.isVideoTexture&&z(w),w.isRenderTargetTexture===!1&&w.version>0&&M.__version!==w.version){const D=w.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{je(M,w,v);return}}t.bindTexture(n.TEXTURE_2D,M.__webglTexture,n.TEXTURE0+v)}function ae(w,v){const M=i.get(w);if(w.version>0&&M.__version!==w.version){je(M,w,v);return}t.bindTexture(n.TEXTURE_2D_ARRAY,M.__webglTexture,n.TEXTURE0+v)}function j(w,v){const M=i.get(w);if(w.version>0&&M.__version!==w.version){je(M,w,v);return}t.bindTexture(n.TEXTURE_3D,M.__webglTexture,n.TEXTURE0+v)}function ne(w,v){const M=i.get(w);if(w.version>0&&M.__version!==w.version){ee(M,w,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+v)}const $={[Ru]:n.REPEAT,[jr]:n.CLAMP_TO_EDGE,[Pu]:n.MIRRORED_REPEAT},Se={[sn]:n.NEAREST,[jy]:n.NEAREST_MIPMAP_NEAREST,[wa]:n.NEAREST_MIPMAP_LINEAR,[ii]:n.LINEAR,[_c]:n.LINEAR_MIPMAP_NEAREST,[Zr]:n.LINEAR_MIPMAP_LINEAR},ye={[tS]:n.NEVER,[aS]:n.ALWAYS,[nS]:n.LESS,[Mg]:n.LEQUAL,[iS]:n.EQUAL,[oS]:n.GEQUAL,[rS]:n.GREATER,[sS]:n.NOTEQUAL};function _e(w,v){if(v.type===Vi&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===ii||v.magFilter===_c||v.magFilter===wa||v.magFilter===Zr||v.minFilter===ii||v.minFilter===_c||v.minFilter===wa||v.minFilter===Zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,$[v.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,$[v.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,$[v.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Se[v.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Se[v.minFilter]),v.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,ye[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===sn||v.minFilter!==wa&&v.minFilter!==Zr||v.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){const M=e.get("EXT_texture_filter_anisotropic");n.texParameterf(w,M.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,r.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function De(w,v){let M=!1;w.__webglInit===void 0&&(w.__webglInit=!0,v.addEventListener("dispose",L));const D=v.source;let F=d.get(D);F===void 0&&(F={},d.set(D,F));const O=H(v);if(O!==w.__cacheKey){F[O]===void 0&&(F[O]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,M=!0),F[O].usedTimes++;const J=F[w.__cacheKey];J!==void 0&&(F[w.__cacheKey].usedTimes--,J.usedTimes===0&&P(v)),w.__cacheKey=O,w.__webglTexture=F[O].texture}return M}function je(w,v,M){let D=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(D=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(D=n.TEXTURE_3D);const F=De(w,v),O=v.source;t.bindTexture(D,w.__webglTexture,n.TEXTURE0+M);const J=i.get(O);if(O.version!==J.__version||F===!0){t.activeTexture(n.TEXTURE0+M);const Q=mt.getPrimaries(mt.workingColorSpace),te=v.colorSpace===cr?null:mt.getPrimaries(v.colorSpace),le=v.colorSpace===cr||Q===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let se=g(v.image,!1,r.maxTextureSize);se=V(v,se);const me=s.convert(v.format,v.colorSpace),Ue=s.convert(v.type);let Ce=S(v.internalFormat,me,Ue,v.colorSpace,v.isVideoTexture);_e(D,v);let ve;const Re=v.mipmaps,Pe=v.isVideoTexture!==!0,Je=J.__version===void 0||F===!0,G=O.dataReady,xe=T(v,se);if(v.isDepthTexture)Ce=x(v.format===io,v.type),Je&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,Ce,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Ce,se.width,se.height,0,me,Ue,null));else if(v.isDataTexture)if(Re.length>0){Pe&&Je&&t.texStorage2D(n.TEXTURE_2D,xe,Ce,Re[0].width,Re[0].height);for(let ce=0,ue=Re.length;ce<ue;ce++)ve=Re[ce],Pe?G&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve.width,ve.height,me,Ue,ve.data):t.texImage2D(n.TEXTURE_2D,ce,Ce,ve.width,ve.height,0,me,Ue,ve.data);v.generateMipmaps=!1}else Pe?(Je&&t.texStorage2D(n.TEXTURE_2D,xe,Ce,se.width,se.height),G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,se.width,se.height,me,Ue,se.data)):t.texImage2D(n.TEXTURE_2D,0,Ce,se.width,se.height,0,me,Ue,se.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Pe&&Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ce,Re[0].width,Re[0].height,se.depth);for(let ce=0,ue=Re.length;ce<ue;ce++)if(ve=Re[ce],v.format!==Fn)if(me!==null)if(Pe){if(G)if(v.layerUpdates.size>0){const Me=fp(ve.width,ve.height,v.format,v.type);for(const He of v.layerUpdates){const rt=ve.data.subarray(He*Me/ve.data.BYTES_PER_ELEMENT,(He+1)*Me/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,He,ve.width,ve.height,1,me,rt,0,0)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ve.width,ve.height,se.depth,me,ve.data,0,0)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ce,Ce,ve.width,ve.height,se.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?G&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ce,0,0,0,ve.width,ve.height,se.depth,me,Ue,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ce,Ce,ve.width,ve.height,se.depth,0,me,Ue,ve.data)}else{Pe&&Je&&t.texStorage2D(n.TEXTURE_2D,xe,Ce,Re[0].width,Re[0].height);for(let ce=0,ue=Re.length;ce<ue;ce++)ve=Re[ce],v.format!==Fn?me!==null?Pe?G&&t.compressedTexSubImage2D(n.TEXTURE_2D,ce,0,0,ve.width,ve.height,me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,ce,Ce,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?G&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,ve.width,ve.height,me,Ue,ve.data):t.texImage2D(n.TEXTURE_2D,ce,Ce,ve.width,ve.height,0,me,Ue,ve.data)}else if(v.isDataArrayTexture)if(Pe){if(Je&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ce,se.width,se.height,se.depth),G)if(v.layerUpdates.size>0){const ce=fp(se.width,se.height,v.format,v.type);for(const ue of v.layerUpdates){const Me=se.data.subarray(ue*ce/se.data.BYTES_PER_ELEMENT,(ue+1)*ce/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ue,se.width,se.height,1,me,Ue,Me)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,me,Ue,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,se.width,se.height,se.depth,0,me,Ue,se.data);else if(v.isData3DTexture)Pe?(Je&&t.texStorage3D(n.TEXTURE_3D,xe,Ce,se.width,se.height,se.depth),G&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,me,Ue,se.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,se.width,se.height,se.depth,0,me,Ue,se.data);else if(v.isFramebufferTexture){if(Je)if(Pe)t.texStorage2D(n.TEXTURE_2D,xe,Ce,se.width,se.height);else{let ce=se.width,ue=se.height;for(let Me=0;Me<xe;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ce,ce,ue,0,me,Ue,null),ce>>=1,ue>>=1}}else if(Re.length>0){if(Pe&&Je){const ce=B(Re[0]);t.texStorage2D(n.TEXTURE_2D,xe,Ce,ce.width,ce.height)}for(let ce=0,ue=Re.length;ce<ue;ce++)ve=Re[ce],Pe?G&&t.texSubImage2D(n.TEXTURE_2D,ce,0,0,me,Ue,ve):t.texImage2D(n.TEXTURE_2D,ce,Ce,me,Ue,ve);v.generateMipmaps=!1}else if(Pe){if(Je){const ce=B(se);t.texStorage2D(n.TEXTURE_2D,xe,Ce,ce.width,ce.height)}G&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,me,Ue,se)}else t.texImage2D(n.TEXTURE_2D,0,Ce,me,Ue,se);p(v)&&m(D),J.__version=O.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function ee(w,v,M){if(v.image.length!==6)return;const D=De(w,v),F=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+M);const O=i.get(F);if(F.version!==O.__version||D===!0){t.activeTexture(n.TEXTURE0+M);const J=mt.getPrimaries(mt.workingColorSpace),Q=v.colorSpace===cr?null:mt.getPrimaries(v.colorSpace),te=v.colorSpace===cr||J===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const le=v.isCompressedTexture||v.image[0].isCompressedTexture,se=v.image[0]&&v.image[0].isDataTexture,me=[];for(let ue=0;ue<6;ue++)!le&&!se?me[ue]=g(v.image[ue],!0,r.maxCubemapSize):me[ue]=se?v.image[ue].image:v.image[ue],me[ue]=V(v,me[ue]);const Ue=me[0],Ce=s.convert(v.format,v.colorSpace),ve=s.convert(v.type),Re=S(v.internalFormat,Ce,ve,v.colorSpace),Pe=v.isVideoTexture!==!0,Je=O.__version===void 0||D===!0,G=F.dataReady;let xe=T(v,Ue);_e(n.TEXTURE_CUBE_MAP,v);let ce;if(le){Pe&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Re,Ue.width,Ue.height);for(let ue=0;ue<6;ue++){ce=me[ue].mipmaps;for(let Me=0;Me<ce.length;Me++){const He=ce[Me];v.format!==Fn?Ce!==null?Pe?G&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me,0,0,He.width,He.height,Ce,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me,Re,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me,0,0,He.width,He.height,Ce,ve,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me,Re,He.width,He.height,0,Ce,ve,He.data)}}}else{if(ce=v.mipmaps,Pe&&Je){ce.length>0&&xe++;const ue=B(me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Re,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(se){Pe?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,me[ue].width,me[ue].height,Ce,ve,me[ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,me[ue].width,me[ue].height,0,Ce,ve,me[ue].data);for(let Me=0;Me<ce.length;Me++){const rt=ce[Me].image[ue].image;Pe?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me+1,0,0,rt.width,rt.height,Ce,ve,rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me+1,Re,rt.width,rt.height,0,Ce,ve,rt.data)}}else{Pe?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ce,ve,me[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,Re,Ce,ve,me[ue]);for(let Me=0;Me<ce.length;Me++){const He=ce[Me];Pe?G&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me+1,0,0,Ce,ve,He.image[ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Me+1,Re,Ce,ve,He.image[ue])}}}p(v)&&m(n.TEXTURE_CUBE_MAP),O.__version=F.version,v.onUpdate&&v.onUpdate(v)}w.__version=v.version}function fe(w,v,M,D,F,O){const J=s.convert(M.format,M.colorSpace),Q=s.convert(M.type),te=S(M.internalFormat,J,Q,M.colorSpace);if(!i.get(v).__hasExternalTextures){const se=Math.max(1,v.width>>O),me=Math.max(1,v.height>>O);F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?t.texImage3D(F,O,te,se,me,v.depth,0,J,Q,null):t.texImage2D(F,O,te,se,me,0,J,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,w),Y(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,D,F,i.get(M).__webglTexture,0,K(v)):(F===n.TEXTURE_2D||F>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&F<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,D,F,i.get(M).__webglTexture,O),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(w,v,M){if(n.bindRenderbuffer(n.RENDERBUFFER,w),v.depthBuffer){const D=v.depthTexture,F=D&&D.isDepthTexture?D.type:null,O=x(v.stencilBuffer,F),J=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=K(v);Y(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,O,v.width,v.height):M?n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,O,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,O,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,w)}else{const D=v.textures;for(let F=0;F<D.length;F++){const O=D[F],J=s.convert(O.format,O.colorSpace),Q=s.convert(O.type),te=S(O.internalFormat,J,Q,O.colorSpace),le=K(v);M&&Y(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,te,v.width,v.height):Y(v)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,te,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(w,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,w),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Z(v.depthTexture,0);const D=i.get(v.depthTexture).__webglTexture,F=K(v);if(v.depthTexture.format===$s)Y(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,D,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,D,0);else if(v.depthTexture.format===io)Y(v)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,D,0,F):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function Oe(w){const v=i.get(w),M=w.isWebGLCubeRenderTarget===!0;if(w.depthTexture&&!v.__autoAllocateDepthBuffer){if(M)throw new Error("target.depthTexture not supported in Cube render targets");we(v.__webglFramebuffer,w)}else if(M){v.__webglDepthbuffer=[];for(let D=0;D<6;D++)t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[D]),v.__webglDepthbuffer[D]=n.createRenderbuffer(),Ee(v.__webglDepthbuffer[D],w,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),Ee(v.__webglDepthbuffer,w,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function ze(w,v,M){const D=i.get(w);v!==void 0&&fe(D.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),M!==void 0&&Oe(w)}function $e(w){const v=w.texture,M=i.get(w),D=i.get(v);w.addEventListener("dispose",A);const F=w.textures,O=w.isWebGLCubeRenderTarget===!0,J=F.length>1;if(J||(D.__webglTexture===void 0&&(D.__webglTexture=n.createTexture()),D.__version=v.version,o.memory.textures++),O){M.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0){M.__webglFramebuffer[Q]=[];for(let te=0;te<v.mipmaps.length;te++)M.__webglFramebuffer[Q][te]=n.createFramebuffer()}else M.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){M.__webglFramebuffer=[];for(let Q=0;Q<v.mipmaps.length;Q++)M.__webglFramebuffer[Q]=n.createFramebuffer()}else M.__webglFramebuffer=n.createFramebuffer();if(J)for(let Q=0,te=F.length;Q<te;Q++){const le=i.get(F[Q]);le.__webglTexture===void 0&&(le.__webglTexture=n.createTexture(),o.memory.textures++)}if(w.samples>0&&Y(w)===!1){M.__webglMultisampledFramebuffer=n.createFramebuffer(),M.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,M.__webglMultisampledFramebuffer);for(let Q=0;Q<F.length;Q++){const te=F[Q];M.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,M.__webglColorRenderbuffer[Q]);const le=s.convert(te.format,te.colorSpace),se=s.convert(te.type),me=S(te.internalFormat,le,se,te.colorSpace,w.isXRRenderTarget===!0),Ue=K(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,me,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,M.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(M.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(M.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(O){t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture),_e(n.TEXTURE_CUBE_MAP,v);for(let Q=0;Q<6;Q++)if(v.mipmaps&&v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)fe(M.__webglFramebuffer[Q][te],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,te);else fe(M.__webglFramebuffer[Q],w,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);p(v)&&m(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){for(let Q=0,te=F.length;Q<te;Q++){const le=F[Q],se=i.get(le);t.bindTexture(n.TEXTURE_2D,se.__webglTexture),_e(n.TEXTURE_2D,le),fe(M.__webglFramebuffer,w,le,n.COLOR_ATTACHMENT0+Q,n.TEXTURE_2D,0),p(le)&&m(n.TEXTURE_2D)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(Q=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,D.__webglTexture),_e(Q,v),v.mipmaps&&v.mipmaps.length>0)for(let te=0;te<v.mipmaps.length;te++)fe(M.__webglFramebuffer[te],w,v,n.COLOR_ATTACHMENT0,Q,te);else fe(M.__webglFramebuffer,w,v,n.COLOR_ATTACHMENT0,Q,0);p(v)&&m(Q),t.unbindTexture()}w.depthBuffer&&Oe(w)}function it(w){const v=w.textures;for(let M=0,D=v.length;M<D;M++){const F=v[M];if(p(F)){const O=w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,J=i.get(F).__webglTexture;t.bindTexture(O,J),m(O),t.unbindTexture()}}}const k=[],I=[];function N(w){if(w.samples>0){if(Y(w)===!1){const v=w.textures,M=w.width,D=w.height;let F=n.COLOR_BUFFER_BIT;const O=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=i.get(w),Q=v.length>1;if(Q)for(let te=0;te<v.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,J.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglFramebuffer);for(let te=0;te<v.length;te++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(F|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(F|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,J.__webglColorRenderbuffer[te]);const le=i.get(v[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,M,D,0,0,M,D,F,n.NEAREST),l===!0&&(k.length=0,I.length=0,k.push(n.COLOR_ATTACHMENT0+te),w.depthBuffer&&w.resolveDepthBuffer===!1&&(k.push(O),I.push(O),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,I)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,k))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let te=0;te<v.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,J.__webglColorRenderbuffer[te]);const le=i.get(v[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,J.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,J.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const v=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function K(w){return Math.min(r.maxSamples,w.samples)}function Y(w){const v=i.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function z(w){const v=o.render.frame;u.get(w)!==v&&(u.set(w,v),w.update())}function V(w,v){const M=w.colorSpace,D=w.format,F=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||M!==Rr&&M!==cr&&(mt.getTransfer(M)===xt?(D!==Fn||F!==$i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",M)),v}function B(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=U,this.setTexture2D=Z,this.setTexture2DArray=ae,this.setTexture3D=j,this.setTextureCube=ne,this.rebindTextures=ze,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=Oe,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=Y}function cE(n,e){function t(i,r=cr){let s;const o=mt.getTransfer(r);if(i===$i)return n.UNSIGNED_BYTE;if(i===jf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===mg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hg)return n.BYTE;if(i===pg)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===Kf)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===Vi)return n.FLOAT;if(i===la)return n.HALF_FLOAT;if(i===gg)return n.ALPHA;if(i===_g)return n.RGB;if(i===Fn)return n.RGBA;if(i===vg)return n.LUMINANCE;if(i===xg)return n.LUMINANCE_ALPHA;if(i===$s)return n.DEPTH_COMPONENT;if(i===io)return n.DEPTH_STENCIL;if(i===yg)return n.RED;if(i===Jf)return n.RED_INTEGER;if(i===Sg)return n.RG;if(i===Qf)return n.RG_INTEGER;if(i===ed)return n.RGBA_INTEGER;if(i===rl||i===sl||i===ol||i===al)if(o===xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===rl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===rl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lu||i===Iu||i===Du||i===Uu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Iu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Du)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nu||i===Fu||i===Ou)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nu||i===Fu)return o===xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ou)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ku||i===Bu||i===zu||i===Vu||i===Hu||i===Gu||i===Wu||i===$u||i===Xu||i===qu||i===Yu||i===Ku||i===ju||i===Zu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ku)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Hu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===qu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ku)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ju)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zu)return o===xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ll||i===Ju||i===Qu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ll)return o===xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===bg||i===ef||i===tf||i===nf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ef)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===no?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class uE extends Dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xa extends kn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fE={type:"move"};class Wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new oe,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new oe),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new oe,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new oe),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),m=this._getHandJoint(c,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,_=.005;c.inputState.pinching&&d>h+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fE)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Xa;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const dE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,hE=`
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

}`;class pE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new pn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new oi({vertexShader:dE,fragmentShader:hE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xn(new hs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mE extends ho{constructor(e,t){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,_=null;const g=new pE,p=t.getContextAttributes();let m=null,S=null;const x=[],T=[],L=new lt;let A=null;const E=new Dn;E.layers.enable(1),E.viewport=new Yt;const P=new Dn;P.layers.enable(2),P.viewport=new Yt;const y=[E,P],b=new uE;b.layers.enable(1),b.layers.enable(2);let U=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let fe=x[ee];return fe===void 0&&(fe=new Wc,x[ee]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(ee){let fe=x[ee];return fe===void 0&&(fe=new Wc,x[ee]=fe),fe.getGripSpace()},this.getHand=function(ee){let fe=x[ee];return fe===void 0&&(fe=new Wc,x[ee]=fe),fe.getHandSpace()};function H(ee){const fe=T.indexOf(ee.inputSource);if(fe===-1)return;const Ee=x[fe];Ee!==void 0&&(Ee.update(ee.inputSource,ee.frame,c||o),Ee.dispatchEvent({type:ee.type,data:ee.inputSource}))}function Z(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",ae);for(let ee=0;ee<x.length;ee++){const fe=T[ee];fe!==null&&(T[ee]=null,x[ee].disconnect(fe))}U=null,X=null,g.reset(),e.setRenderTarget(m),h=null,d=null,f=null,r=null,S=null,je.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){s=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(ee){if(r=ee,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",ae),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const fe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,fe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),S=new Mr(h.framebufferWidth,h.framebufferHeight,{format:Fn,type:$i,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let fe=null,Ee=null,we=null;p.depth&&(we=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,fe=p.stencil?io:$s,Ee=p.stencil?no:cs);const Oe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};f=new XRWebGLBinding(r,t),d=f.createProjectionLayer(Oe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new Mr(d.textureWidth,d.textureHeight,{format:Fn,type:$i,depthTexture:new Bg(d.textureWidth,d.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,fe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),je.setContext(r),je.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ae(ee){for(let fe=0;fe<ee.removed.length;fe++){const Ee=ee.removed[fe],we=T.indexOf(Ee);we>=0&&(T[we]=null,x[we].disconnect(Ee))}for(let fe=0;fe<ee.added.length;fe++){const Ee=ee.added[fe];let we=T.indexOf(Ee);if(we===-1){for(let ze=0;ze<x.length;ze++)if(ze>=T.length){T.push(Ee),we=ze;break}else if(T[ze]===null){T[ze]=Ee,we=ze;break}if(we===-1)break}const Oe=x[we];Oe&&Oe.connect(Ee)}}const j=new oe,ne=new oe;function $(ee,fe,Ee){j.setFromMatrixPosition(fe.matrixWorld),ne.setFromMatrixPosition(Ee.matrixWorld);const we=j.distanceTo(ne),Oe=fe.projectionMatrix.elements,ze=Ee.projectionMatrix.elements,$e=Oe[14]/(Oe[10]-1),it=Oe[14]/(Oe[10]+1),k=(Oe[9]+1)/Oe[5],I=(Oe[9]-1)/Oe[5],N=(Oe[8]-1)/Oe[0],K=(ze[8]+1)/ze[0],Y=$e*N,z=$e*K,V=we/(-N+K),B=V*-N;fe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(B),ee.translateZ(V),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert();const w=$e+V,v=it+V,M=Y-B,D=z+(we-B),F=k*it/v*w,O=I*it/v*w;ee.projectionMatrix.makePerspective(M,D,F,O,w,v),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}function Se(ee,fe){fe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(fe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(r===null)return;g.texture!==null&&(ee.near=g.depthNear,ee.far=g.depthFar),b.near=P.near=E.near=ee.near,b.far=P.far=E.far=ee.far,(U!==b.near||X!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,X=b.far,E.near=U,E.far=X,P.near=U,P.far=X,E.updateProjectionMatrix(),P.updateProjectionMatrix(),ee.updateProjectionMatrix());const fe=ee.parent,Ee=b.cameras;Se(b,fe);for(let we=0;we<Ee.length;we++)Se(Ee[we],fe);Ee.length===2?$(b,E,P):b.projectionMatrix.copy(E.projectionMatrix),ye(ee,b,fe)};function ye(ee,fe,Ee){Ee===null?ee.matrix.copy(fe.matrixWorld):(ee.matrix.copy(Ee.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(fe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(fe.projectionMatrix),ee.projectionMatrixInverse.copy(fe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=rf*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let _e=null;function De(ee,fe){if(u=fe.getViewerPose(c||o),_=fe,u!==null){const Ee=u.views;h!==null&&(e.setRenderTargetFramebuffer(S,h.framebuffer),e.setRenderTarget(S));let we=!1;Ee.length!==b.cameras.length&&(b.cameras.length=0,we=!0);for(let ze=0;ze<Ee.length;ze++){const $e=Ee[ze];let it=null;if(h!==null)it=h.getViewport($e);else{const I=f.getViewSubImage(d,$e);it=I.viewport,ze===0&&(e.setRenderTargetTextures(S,I.colorTexture,d.ignoreDepthValues?void 0:I.depthStencilTexture),e.setRenderTarget(S))}let k=y[ze];k===void 0&&(k=new Dn,k.layers.enable(ze),k.viewport=new Yt,y[ze]=k),k.matrix.fromArray($e.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray($e.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(it.x,it.y,it.width,it.height),ze===0&&(b.matrix.copy(k.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),we===!0&&b.cameras.push(k)}const Oe=r.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){const ze=f.getDepthInformation(Ee[0]);ze&&ze.isValid&&ze.texture&&g.init(e,ze,r.renderState)}}for(let Ee=0;Ee<x.length;Ee++){const we=T[Ee],Oe=x[Ee];we!==null&&Oe!==void 0&&Oe.update(we,fe,c||o)}_e&&_e(ee,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),_=null}const je=new Og;je.setAnimationLoop(De),this.setAnimationLoop=function(ee){_e=ee},this.dispose=function(){}}}const kr=new Xi,gE=new Ht;function _E(n,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Dg(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function r(p,m,S,x,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?s(p,m):m.isMeshToonMaterial?(s(p,m),f(p,m)):m.isMeshPhongMaterial?(s(p,m),u(p,m)):m.isMeshStandardMaterial?(s(p,m),d(p,m),m.isMeshPhysicalMaterial&&h(p,m,T)):m.isMeshMatcapMaterial?(s(p,m),_(p,m)):m.isMeshDepthMaterial?s(p,m):m.isMeshDistanceMaterial?(s(p,m),g(p,m)):m.isMeshNormalMaterial?s(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,S,x):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===vn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===vn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const S=e.get(m),x=S.envMap,T=S.envMapRotation;x&&(p.envMap.value=x,kr.copy(T),kr.x*=-1,kr.y*=-1,kr.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(kr.y*=-1,kr.z*=-1),p.envMapRotation.value.setFromMatrix4(gE.makeRotationFromEuler(kr)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,S,x){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*S,p.scale.value=x*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function h(p,m,S){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===vn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const S=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vE(n,e,t,i){let r={},s={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,x){const T=x.program;i.uniformBlockBinding(S,T)}function c(S,x){let T=r[S.id];T===void 0&&(_(S),T=u(S),r[S.id]=T,S.addEventListener("dispose",p));const L=x.program;i.updateUBOMapping(S,L);const A=e.render.frame;s[S.id]!==A&&(d(S),s[S.id]=A)}function u(S){const x=f();S.__bindingPointIndex=x;const T=n.createBuffer(),L=S.__size,A=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,L,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,T),T}function f(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(S){const x=r[S.id],T=S.uniforms,L=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,E=T.length;A<E;A++){const P=Array.isArray(T[A])?T[A]:[T[A]];for(let y=0,b=P.length;y<b;y++){const U=P[y];if(h(U,A,y,L)===!0){const X=U.__offset,H=Array.isArray(U.value)?U.value:[U.value];let Z=0;for(let ae=0;ae<H.length;ae++){const j=H[ae],ne=g(j);typeof j=="number"||typeof j=="boolean"?(U.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,X+Z,U.__data)):j.isMatrix3?(U.__data[0]=j.elements[0],U.__data[1]=j.elements[1],U.__data[2]=j.elements[2],U.__data[3]=0,U.__data[4]=j.elements[3],U.__data[5]=j.elements[4],U.__data[6]=j.elements[5],U.__data[7]=0,U.__data[8]=j.elements[6],U.__data[9]=j.elements[7],U.__data[10]=j.elements[8],U.__data[11]=0):(j.toArray(U.__data,Z),Z+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,X,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(S,x,T,L){const A=S.value,E=x+"_"+T;if(L[E]===void 0)return typeof A=="number"||typeof A=="boolean"?L[E]=A:L[E]=A.clone(),!0;{const P=L[E];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return L[E]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function _(S){const x=S.uniforms;let T=0;const L=16;for(let E=0,P=x.length;E<P;E++){const y=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,U=y.length;b<U;b++){const X=y[b],H=Array.isArray(X.value)?X.value:[X.value];for(let Z=0,ae=H.length;Z<ae;Z++){const j=H[Z],ne=g(j),$=T%L;$!==0&&L-$<ne.boundary&&(T+=L-$),X.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),X.__offset=T,T+=ne.storage}}}const A=T%L;return A>0&&(T+=L-A),S.__size=T,S.__cache={},this}function g(S){const x={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(x.boundary=4,x.storage=4):S.isVector2?(x.boundary=8,x.storage=8):S.isVector3||S.isColor?(x.boundary=16,x.storage=12):S.isVector4?(x.boundary=16,x.storage=16):S.isMatrix3?(x.boundary=48,x.storage=48):S.isMatrix4?(x.boundary=64,x.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),x}function p(S){const x=S.target;x.removeEventListener("dispose",p);const T=o.indexOf(x.__bindingPointIndex);o.splice(T,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function m(){for(const S in r)n.deleteBuffer(r[S]);o=[],r={},s={}}return{bind:l,update:c,dispose:m}}class xE{constructor(e={}){const{canvas:t=cS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;const h=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const m=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=hi,this.toneMapping=gr,this.toneMappingExposure=1;const x=this;let T=!1,L=0,A=0,E=null,P=-1,y=null;const b=new Yt,U=new Yt;let X=null;const H=new Ke(0);let Z=0,ae=t.width,j=t.height,ne=1,$=null,Se=null;const ye=new Yt(0,0,ae,j),_e=new Yt(0,0,ae,j);let De=!1;const je=new Fg;let ee=!1,fe=!1;const Ee=new Ht,we=new oe,Oe=new Yt,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function it(){return E===null?ne:1}let k=i;function I(R,W){return t.getContext(R,W)}try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yf}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",Me,!1),k===null){const W="webgl2";if(k=I(W,R),k===null)throw I(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let N,K,Y,z,V,B,w,v,M,D,F,O,J,Q,te,le,se,me,Ue,Ce,ve,Re,Pe,Je;function G(){N=new TM(k),N.init(),Re=new cE(k,N),K=new yM(k,N,e,Re),Y=new oE(k),z=new RM(k),V=new Xw,B=new lE(k,N,Y,V,K,Re,z),w=new bM(x),v=new EM(x),M=new FS(k),Pe=new vM(k,M),D=new AM(k,M,z,Pe),F=new LM(k,D,M,z),Ue=new PM(k,K,B),le=new SM(V),O=new $w(x,w,v,N,K,Pe,le),J=new _E(x,V),Q=new Yw,te=new eE(N),me=new _M(x,w,v,Y,F,d,l),se=new sE(x,F,K),Je=new vE(k,z,K,Y),Ce=new xM(k,N,z),ve=new CM(k,N,z),z.programs=O.programs,x.capabilities=K,x.extensions=N,x.properties=V,x.renderLists=Q,x.shadowMap=se,x.state=Y,x.info=z}G();const xe=new mE(x,k);this.xr=xe,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const R=N.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=N.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ne},this.setPixelRatio=function(R){R!==void 0&&(ne=R,this.setSize(ae,j,!1))},this.getSize=function(R){return R.set(ae,j)},this.setSize=function(R,W,ie=!0){if(xe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ae=R,j=W,t.width=Math.floor(R*ne),t.height=Math.floor(W*ne),ie===!0&&(t.style.width=R+"px",t.style.height=W+"px"),this.setViewport(0,0,R,W)},this.getDrawingBufferSize=function(R){return R.set(ae*ne,j*ne).floor()},this.setDrawingBufferSize=function(R,W,ie){ae=R,j=W,ne=ie,t.width=Math.floor(R*ie),t.height=Math.floor(W*ie),this.setViewport(0,0,R,W)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(ye)},this.setViewport=function(R,W,ie,re){R.isVector4?ye.set(R.x,R.y,R.z,R.w):ye.set(R,W,ie,re),Y.viewport(b.copy(ye).multiplyScalar(ne).round())},this.getScissor=function(R){return R.copy(_e)},this.setScissor=function(R,W,ie,re){R.isVector4?_e.set(R.x,R.y,R.z,R.w):_e.set(R,W,ie,re),Y.scissor(U.copy(_e).multiplyScalar(ne).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(R){Y.setScissorTest(De=R)},this.setOpaqueSort=function(R){$=R},this.setTransparentSort=function(R){Se=R},this.getClearColor=function(R){return R.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor.apply(me,arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha.apply(me,arguments)},this.clear=function(R=!0,W=!0,ie=!0){let re=0;if(R){let q=!1;if(E!==null){const be=E.texture.format;q=be===ed||be===Qf||be===Jf}if(q){const be=E.texture.type,Le=be===$i||be===cs||be===Xo||be===no||be===jf||be===Zf,Ne=me.getClearColor(),Fe=me.getClearAlpha(),Xe=Ne.r,qe=Ne.g,Ge=Ne.b;Le?(h[0]=Xe,h[1]=qe,h[2]=Ge,h[3]=Fe,k.clearBufferuiv(k.COLOR,0,h)):(_[0]=Xe,_[1]=qe,_[2]=Ge,_[3]=Fe,k.clearBufferiv(k.COLOR,0,_))}else re|=k.COLOR_BUFFER_BIT}W&&(re|=k.DEPTH_BUFFER_BIT),ie&&(re|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(re)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Q.dispose(),te.dispose(),V.dispose(),w.dispose(),v.dispose(),F.dispose(),Pe.dispose(),Je.dispose(),O.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",Ae),xe.removeEventListener("sessionend",ke),ct.stop()};function ce(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=z.autoReset,W=se.enabled,ie=se.autoUpdate,re=se.needsUpdate,q=se.type;G(),z.autoReset=R,se.enabled=W,se.autoUpdate=ie,se.needsUpdate=re,se.type=q}function Me(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function He(R){const W=R.target;W.removeEventListener("dispose",He),rt(W)}function rt(R){Rt(R),V.remove(R)}function Rt(R){const W=V.get(R).programs;W!==void 0&&(W.forEach(function(ie){O.releaseProgram(ie)}),R.isShaderMaterial&&O.releaseShaderCache(R))}this.renderBufferDirect=function(R,W,ie,re,q,be){W===null&&(W=ze);const Le=q.isMesh&&q.matrixWorld.determinant()<0,Ne=O0(R,W,ie,re,q);Y.setMaterial(re,Le);let Fe=ie.index,Xe=1;if(re.wireframe===!0){if(Fe=D.getWireframeAttribute(ie),Fe===void 0)return;Xe=2}const qe=ie.drawRange,Ge=ie.attributes.position;let ut=qe.start*Xe,Pt=(qe.start+qe.count)*Xe;be!==null&&(ut=Math.max(ut,be.start*Xe),Pt=Math.min(Pt,(be.start+be.count)*Xe)),Fe!==null?(ut=Math.max(ut,0),Pt=Math.min(Pt,Fe.count)):Ge!=null&&(ut=Math.max(ut,0),Pt=Math.min(Pt,Ge.count));const Lt=Pt-ut;if(Lt<0||Lt===1/0)return;Pe.setup(q,re,Ne,ie,Fe);let Tn,ft=Ce;if(Fe!==null&&(Tn=M.get(Fe),ft=ve,ft.setIndex(Tn)),q.isMesh)re.wireframe===!0?(Y.setLineWidth(re.wireframeLinewidth*it()),ft.setMode(k.LINES)):ft.setMode(k.TRIANGLES);else if(q.isLine){let Be=re.linewidth;Be===void 0&&(Be=1),Y.setLineWidth(Be*it()),q.isLineSegments?ft.setMode(k.LINES):q.isLineLoop?ft.setMode(k.LINE_LOOP):ft.setMode(k.LINE_STRIP)}else q.isPoints?ft.setMode(k.POINTS):q.isSprite&&ft.setMode(k.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)ft.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(N.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Be=q._multiDrawStarts,Zt=q._multiDrawCounts,dt=q._multiDrawCount,Jn=Fe?M.get(Fe).bytesPerElement:1,_s=V.get(re).currentProgram.getUniforms();for(let An=0;An<dt;An++)_s.setValue(k,"_gl_DrawID",An),ft.render(Be[An]/Jn,Zt[An])}else if(q.isInstancedMesh)ft.renderInstances(ut,Lt,q.count);else if(ie.isInstancedBufferGeometry){const Be=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Zt=Math.min(ie.instanceCount,Be);ft.renderInstances(ut,Lt,Zt)}else ft.render(ut,Lt)};function Ot(R,W,ie){R.transparent===!0&&R.side===zi&&R.forceSinglePass===!1?(R.side=vn,R.needsUpdate=!0,ga(R,W,ie),R.side=br,R.needsUpdate=!0,ga(R,W,ie),R.side=zi):ga(R,W,ie)}this.compile=function(R,W,ie=null){ie===null&&(ie=R),p=te.get(ie),p.init(W),S.push(p),ie.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),R!==ie&&R.traverseVisible(function(q){q.isLight&&q.layers.test(W.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();const re=new Set;return R.traverse(function(q){const be=q.material;if(be)if(Array.isArray(be))for(let Le=0;Le<be.length;Le++){const Ne=be[Le];Ot(Ne,ie,q),re.add(Ne)}else Ot(be,ie,q),re.add(be)}),S.pop(),p=null,re},this.compileAsync=function(R,W,ie=null){const re=this.compile(R,W,ie);return new Promise(q=>{function be(){if(re.forEach(function(Le){V.get(Le).currentProgram.isReady()&&re.delete(Le)}),re.size===0){q(R);return}setTimeout(be,10)}N.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let ot=null;function pe(R){ot&&ot(R)}function Ae(){ct.stop()}function ke(){ct.start()}const ct=new Og;ct.setAnimationLoop(pe),typeof self<"u"&&ct.setContext(self),this.setAnimationLoop=function(R){ot=R,xe.setAnimationLoop(R),R===null?ct.stop():ct.start()},xe.addEventListener("sessionstart",Ae),xe.addEventListener("sessionend",ke),this.render=function(R,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(W),W=xe.getCamera()),R.isScene===!0&&R.onBeforeRender(x,R,W,E),p=te.get(R,S.length),p.init(W),S.push(p),Ee.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),je.setFromProjectionMatrix(Ee),fe=this.localClippingEnabled,ee=le.init(this.clippingPlanes,fe),g=Q.get(R,m.length),g.init(),m.push(g),xe.enabled===!0&&xe.isPresenting===!0){const be=x.xr.getDepthSensingMesh();be!==null&&$t(be,W,-1/0,x.sortObjects)}$t(R,W,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort($,Se),$e=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,$e&&me.addToRenderList(g,R),this.info.render.frame++,ee===!0&&le.beginShadows();const ie=p.state.shadowsArray;se.render(ie,R,W),ee===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const re=g.opaque,q=g.transmissive;if(p.setupLights(),W.isArrayCamera){const be=W.cameras;if(q.length>0)for(let Le=0,Ne=be.length;Le<Ne;Le++){const Fe=be[Le];fi(re,q,R,Fe)}$e&&me.render(R);for(let Le=0,Ne=be.length;Le<Ne;Le++){const Fe=be[Le];Ri(g,R,Fe,Fe.viewport)}}else q.length>0&&fi(re,q,R,W),$e&&me.render(R),Ri(g,R,W);E!==null&&(B.updateMultisampleRenderTarget(E),B.updateRenderTargetMipmap(E)),R.isScene===!0&&R.onAfterRender(x,R,W),Pe.resetDefaultState(),P=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],ee===!0&&le.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function $t(R,W,ie,re){if(R.visible===!1)return;if(R.layers.test(W.layers)){if(R.isGroup)ie=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(W);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||je.intersectsSprite(R)){re&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ee);const Le=F.update(R),Ne=R.material;Ne.visible&&g.push(R,Le,Ne,ie,Oe.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||je.intersectsObject(R))){const Le=F.update(R),Ne=R.material;if(re&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),Oe.copy(Le.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(Ee)),Array.isArray(Ne)){const Fe=Le.groups;for(let Xe=0,qe=Fe.length;Xe<qe;Xe++){const Ge=Fe[Xe],ut=Ne[Ge.materialIndex];ut&&ut.visible&&g.push(R,Le,ut,ie,Oe.z,Ge)}}else Ne.visible&&g.push(R,Le,Ne,ie,Oe.z,null)}}const be=R.children;for(let Le=0,Ne=be.length;Le<Ne;Le++)$t(be[Le],W,ie,re)}function Ri(R,W,ie,re){const q=R.opaque,be=R.transmissive,Le=R.transparent;p.setupLightsView(ie),ee===!0&&le.setGlobalState(x.clippingPlanes,ie),re&&Y.viewport(b.copy(re)),q.length>0&&Zi(q,W,ie),be.length>0&&Zi(be,W,ie),Le.length>0&&Zi(Le,W,ie),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function fi(R,W,ie,re){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[re.id]===void 0&&(p.state.transmissionRenderTarget[re.id]=new Mr(1,1,{generateMipmaps:!0,type:N.has("EXT_color_buffer_half_float")||N.has("EXT_color_buffer_float")?la:$i,minFilter:Zr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));const be=p.state.transmissionRenderTarget[re.id],Le=re.viewport||b;be.setSize(Le.z,Le.w);const Ne=x.getRenderTarget();x.setRenderTarget(be),x.getClearColor(H),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),$e?me.render(ie):x.clear();const Fe=x.toneMapping;x.toneMapping=gr;const Xe=re.viewport;if(re.viewport!==void 0&&(re.viewport=void 0),p.setupLightsView(re),ee===!0&&le.setGlobalState(x.clippingPlanes,re),Zi(R,ie,re),B.updateMultisampleRenderTarget(be),B.updateRenderTargetMipmap(be),N.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ge=0,ut=W.length;Ge<ut;Ge++){const Pt=W[Ge],Lt=Pt.object,Tn=Pt.geometry,ft=Pt.material,Be=Pt.group;if(ft.side===zi&&Lt.layers.test(re.layers)){const Zt=ft.side;ft.side=vn,ft.needsUpdate=!0,ma(Lt,ie,re,Tn,ft,Be),ft.side=Zt,ft.needsUpdate=!0,qe=!0}}qe===!0&&(B.updateMultisampleRenderTarget(be),B.updateRenderTargetMipmap(be))}x.setRenderTarget(Ne),x.setClearColor(H,Z),Xe!==void 0&&(re.viewport=Xe),x.toneMapping=Fe}function Zi(R,W,ie){const re=W.isScene===!0?W.overrideMaterial:null;for(let q=0,be=R.length;q<be;q++){const Le=R[q],Ne=Le.object,Fe=Le.geometry,Xe=re===null?Le.material:re,qe=Le.group;Ne.layers.test(ie.layers)&&ma(Ne,W,ie,Fe,Xe,qe)}}function ma(R,W,ie,re,q,be){R.onBeforeRender(x,W,ie,re,q,be),R.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),q.transparent===!0&&q.side===zi&&q.forceSinglePass===!1?(q.side=vn,q.needsUpdate=!0,x.renderBufferDirect(ie,W,re,q,R,be),q.side=br,q.needsUpdate=!0,x.renderBufferDirect(ie,W,re,q,R,be),q.side=zi):x.renderBufferDirect(ie,W,re,q,R,be),R.onAfterRender(x,W,ie,re,q,be)}function ga(R,W,ie){W.isScene!==!0&&(W=ze);const re=V.get(R),q=p.state.lights,be=p.state.shadowsArray,Le=q.state.version,Ne=O.getParameters(R,q.state,be,W,ie),Fe=O.getProgramCacheKey(Ne);let Xe=re.programs;re.environment=R.isMeshStandardMaterial?W.environment:null,re.fog=W.fog,re.envMap=(R.isMeshStandardMaterial?v:w).get(R.envMap||re.environment),re.envMapRotation=re.environment!==null&&R.envMap===null?W.environmentRotation:R.envMapRotation,Xe===void 0&&(R.addEventListener("dispose",He),Xe=new Map,re.programs=Xe);let qe=Xe.get(Fe);if(qe!==void 0){if(re.currentProgram===qe&&re.lightsStateVersion===Le)return Pd(R,Ne),qe}else Ne.uniforms=O.getUniforms(R),R.onBeforeCompile(Ne,x),qe=O.acquireProgram(Ne,Fe),Xe.set(Fe,qe),re.uniforms=Ne.uniforms;const Ge=re.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ge.clippingPlanes=le.uniform),Pd(R,Ne),re.needsLights=B0(R),re.lightsStateVersion=Le,re.needsLights&&(Ge.ambientLightColor.value=q.state.ambient,Ge.lightProbe.value=q.state.probe,Ge.directionalLights.value=q.state.directional,Ge.directionalLightShadows.value=q.state.directionalShadow,Ge.spotLights.value=q.state.spot,Ge.spotLightShadows.value=q.state.spotShadow,Ge.rectAreaLights.value=q.state.rectArea,Ge.ltc_1.value=q.state.rectAreaLTC1,Ge.ltc_2.value=q.state.rectAreaLTC2,Ge.pointLights.value=q.state.point,Ge.pointLightShadows.value=q.state.pointShadow,Ge.hemisphereLights.value=q.state.hemi,Ge.directionalShadowMap.value=q.state.directionalShadowMap,Ge.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ge.spotShadowMap.value=q.state.spotShadowMap,Ge.spotLightMatrix.value=q.state.spotLightMatrix,Ge.spotLightMap.value=q.state.spotLightMap,Ge.pointShadowMap.value=q.state.pointShadowMap,Ge.pointShadowMatrix.value=q.state.pointShadowMatrix),re.currentProgram=qe,re.uniformsList=null,qe}function Rd(R){if(R.uniformsList===null){const W=R.currentProgram.getUniforms();R.uniformsList=cl.seqWithValue(W.seq,R.uniforms)}return R.uniformsList}function Pd(R,W){const ie=V.get(R);ie.outputColorSpace=W.outputColorSpace,ie.batching=W.batching,ie.batchingColor=W.batchingColor,ie.instancing=W.instancing,ie.instancingColor=W.instancingColor,ie.instancingMorph=W.instancingMorph,ie.skinning=W.skinning,ie.morphTargets=W.morphTargets,ie.morphNormals=W.morphNormals,ie.morphColors=W.morphColors,ie.morphTargetsCount=W.morphTargetsCount,ie.numClippingPlanes=W.numClippingPlanes,ie.numIntersection=W.numClipIntersection,ie.vertexAlphas=W.vertexAlphas,ie.vertexTangents=W.vertexTangents,ie.toneMapping=W.toneMapping}function O0(R,W,ie,re,q){W.isScene!==!0&&(W=ze),B.resetTextureUnits();const be=W.fog,Le=re.isMeshStandardMaterial?W.environment:null,Ne=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Rr,Fe=(re.isMeshStandardMaterial?v:w).get(re.envMap||Le),Xe=re.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,qe=!!ie.attributes.tangent&&(!!re.normalMap||re.anisotropy>0),Ge=!!ie.morphAttributes.position,ut=!!ie.morphAttributes.normal,Pt=!!ie.morphAttributes.color;let Lt=gr;re.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Lt=x.toneMapping);const Tn=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,ft=Tn!==void 0?Tn.length:0,Be=V.get(re),Zt=p.state.lights;if(ee===!0&&(fe===!0||R!==y)){const Vn=R===y&&re.id===P;le.setState(re,R,Vn)}let dt=!1;re.version===Be.__version?(Be.needsLights&&Be.lightsStateVersion!==Zt.state.version||Be.outputColorSpace!==Ne||q.isBatchedMesh&&Be.batching===!1||!q.isBatchedMesh&&Be.batching===!0||q.isBatchedMesh&&Be.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&Be.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&Be.instancing===!1||!q.isInstancedMesh&&Be.instancing===!0||q.isSkinnedMesh&&Be.skinning===!1||!q.isSkinnedMesh&&Be.skinning===!0||q.isInstancedMesh&&Be.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Be.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Be.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Be.instancingMorph===!1&&q.morphTexture!==null||Be.envMap!==Fe||re.fog===!0&&Be.fog!==be||Be.numClippingPlanes!==void 0&&(Be.numClippingPlanes!==le.numPlanes||Be.numIntersection!==le.numIntersection)||Be.vertexAlphas!==Xe||Be.vertexTangents!==qe||Be.morphTargets!==Ge||Be.morphNormals!==ut||Be.morphColors!==Pt||Be.toneMapping!==Lt||Be.morphTargetsCount!==ft)&&(dt=!0):(dt=!0,Be.__version=re.version);let Jn=Be.currentProgram;dt===!0&&(Jn=ga(re,W,q));let _s=!1,An=!1,oc=!1;const kt=Jn.getUniforms(),Ji=Be.uniforms;if(Y.useProgram(Jn.program)&&(_s=!0,An=!0,oc=!0),re.id!==P&&(P=re.id,An=!0),_s||y!==R){kt.setValue(k,"projectionMatrix",R.projectionMatrix),kt.setValue(k,"viewMatrix",R.matrixWorldInverse);const Vn=kt.map.cameraPosition;Vn!==void 0&&Vn.setValue(k,we.setFromMatrixPosition(R.matrixWorld)),K.logarithmicDepthBuffer&&kt.setValue(k,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(re.isMeshPhongMaterial||re.isMeshToonMaterial||re.isMeshLambertMaterial||re.isMeshBasicMaterial||re.isMeshStandardMaterial||re.isShaderMaterial)&&kt.setValue(k,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,An=!0,oc=!0)}if(q.isSkinnedMesh){kt.setOptional(k,q,"bindMatrix"),kt.setOptional(k,q,"bindMatrixInverse");const Vn=q.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),kt.setValue(k,"boneTexture",Vn.boneTexture,B))}q.isBatchedMesh&&(kt.setOptional(k,q,"batchingTexture"),kt.setValue(k,"batchingTexture",q._matricesTexture,B),kt.setOptional(k,q,"batchingIdTexture"),kt.setValue(k,"batchingIdTexture",q._indirectTexture,B),kt.setOptional(k,q,"batchingColorTexture"),q._colorsTexture!==null&&kt.setValue(k,"batchingColorTexture",q._colorsTexture,B));const ac=ie.morphAttributes;if((ac.position!==void 0||ac.normal!==void 0||ac.color!==void 0)&&Ue.update(q,ie,Jn),(An||Be.receiveShadow!==q.receiveShadow)&&(Be.receiveShadow=q.receiveShadow,kt.setValue(k,"receiveShadow",q.receiveShadow)),re.isMeshGouraudMaterial&&re.envMap!==null&&(Ji.envMap.value=Fe,Ji.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),re.isMeshStandardMaterial&&re.envMap===null&&W.environment!==null&&(Ji.envMapIntensity.value=W.environmentIntensity),An&&(kt.setValue(k,"toneMappingExposure",x.toneMappingExposure),Be.needsLights&&k0(Ji,oc),be&&re.fog===!0&&J.refreshFogUniforms(Ji,be),J.refreshMaterialUniforms(Ji,re,ne,j,p.state.transmissionRenderTarget[R.id]),cl.upload(k,Rd(Be),Ji,B)),re.isShaderMaterial&&re.uniformsNeedUpdate===!0&&(cl.upload(k,Rd(Be),Ji,B),re.uniformsNeedUpdate=!1),re.isSpriteMaterial&&kt.setValue(k,"center",q.center),kt.setValue(k,"modelViewMatrix",q.modelViewMatrix),kt.setValue(k,"normalMatrix",q.normalMatrix),kt.setValue(k,"modelMatrix",q.matrixWorld),re.isShaderMaterial||re.isRawShaderMaterial){const Vn=re.uniformsGroups;for(let lc=0,z0=Vn.length;lc<z0;lc++){const Ld=Vn[lc];Je.update(Ld,Jn),Je.bind(Ld,Jn)}}return Jn}function k0(R,W){R.ambientLightColor.needsUpdate=W,R.lightProbe.needsUpdate=W,R.directionalLights.needsUpdate=W,R.directionalLightShadows.needsUpdate=W,R.pointLights.needsUpdate=W,R.pointLightShadows.needsUpdate=W,R.spotLights.needsUpdate=W,R.spotLightShadows.needsUpdate=W,R.rectAreaLights.needsUpdate=W,R.hemisphereLights.needsUpdate=W}function B0(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(R,W,ie){V.get(R.texture).__webglTexture=W,V.get(R.depthTexture).__webglTexture=ie;const re=V.get(R);re.__hasExternalTextures=!0,re.__autoAllocateDepthBuffer=ie===void 0,re.__autoAllocateDepthBuffer||N.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),re.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,W){const ie=V.get(R);ie.__webglFramebuffer=W,ie.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(R,W=0,ie=0){E=R,L=W,A=ie;let re=!0,q=null,be=!1,Le=!1;if(R){const Fe=V.get(R);Fe.__useDefaultFramebuffer!==void 0?(Y.bindFramebuffer(k.FRAMEBUFFER,null),re=!1):Fe.__webglFramebuffer===void 0?B.setupRenderTarget(R):Fe.__hasExternalTextures&&B.rebindTextures(R,V.get(R.texture).__webglTexture,V.get(R.depthTexture).__webglTexture);const Xe=R.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(Le=!0);const qe=V.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(qe[W])?q=qe[W][ie]:q=qe[W],be=!0):R.samples>0&&B.useMultisampledRTT(R)===!1?q=V.get(R).__webglMultisampledFramebuffer:Array.isArray(qe)?q=qe[ie]:q=qe,b.copy(R.viewport),U.copy(R.scissor),X=R.scissorTest}else b.copy(ye).multiplyScalar(ne).floor(),U.copy(_e).multiplyScalar(ne).floor(),X=De;if(Y.bindFramebuffer(k.FRAMEBUFFER,q)&&re&&Y.drawBuffers(R,q),Y.viewport(b),Y.scissor(U),Y.setScissorTest(X),be){const Fe=V.get(R.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+W,Fe.__webglTexture,ie)}else if(Le){const Fe=V.get(R.texture),Xe=W||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Fe.__webglTexture,ie||0,Xe)}P=-1},this.readRenderTargetPixels=function(R,W,ie,re,q,be,Le){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){Y.bindFramebuffer(k.FRAMEBUFFER,Ne);try{const Fe=R.texture,Xe=Fe.format,qe=Fe.type;if(!K.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=R.width-re&&ie>=0&&ie<=R.height-q&&k.readPixels(W,ie,re,q,Re.convert(Xe),Re.convert(qe),be)}finally{const Fe=E!==null?V.get(E).__webglFramebuffer:null;Y.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(R,W,ie,re,q,be,Le){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=V.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Le!==void 0&&(Ne=Ne[Le]),Ne){Y.bindFramebuffer(k.FRAMEBUFFER,Ne);try{const Fe=R.texture,Xe=Fe.format,qe=Fe.type;if(!K.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=R.width-re&&ie>=0&&ie<=R.height-q){const Ge=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.bufferData(k.PIXEL_PACK_BUFFER,be.byteLength,k.STREAM_READ),k.readPixels(W,ie,re,q,Re.convert(Xe),Re.convert(qe),0),k.flush();const ut=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);await uS(k,ut,4);try{k.bindBuffer(k.PIXEL_PACK_BUFFER,Ge),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,be)}finally{k.deleteBuffer(Ge),k.deleteSync(ut)}return be}}finally{const Fe=E!==null?V.get(E).__webglFramebuffer:null;Y.bindFramebuffer(k.FRAMEBUFFER,Fe)}}},this.copyFramebufferToTexture=function(R,W=null,ie=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,R=arguments[1]);const re=Math.pow(2,-ie),q=Math.floor(R.image.width*re),be=Math.floor(R.image.height*re),Le=W!==null?W.x:0,Ne=W!==null?W.y:0;B.setTexture2D(R,0),k.copyTexSubImage2D(k.TEXTURE_2D,ie,0,0,Le,Ne,q,be),Y.unbindTexture()},this.copyTextureToTexture=function(R,W,ie=null,re=null,q=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture function signature has changed."),re=arguments[0]||null,R=arguments[1],W=arguments[2],q=arguments[3]||0,ie=null);let be,Le,Ne,Fe,Xe,qe;ie!==null?(be=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,Ne=ie.min.x,Fe=ie.min.y):(be=R.image.width,Le=R.image.height,Ne=0,Fe=0),re!==null?(Xe=re.x,qe=re.y):(Xe=0,qe=0);const Ge=Re.convert(W.format),ut=Re.convert(W.type);B.setTexture2D(W,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const Pt=k.getParameter(k.UNPACK_ROW_LENGTH),Lt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Tn=k.getParameter(k.UNPACK_SKIP_PIXELS),ft=k.getParameter(k.UNPACK_SKIP_ROWS),Be=k.getParameter(k.UNPACK_SKIP_IMAGES),Zt=R.isCompressedTexture?R.mipmaps[q]:R.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,Zt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Zt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ne),k.pixelStorei(k.UNPACK_SKIP_ROWS,Fe),R.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,q,Xe,qe,be,Le,Ge,ut,Zt.data):R.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,q,Xe,qe,Zt.width,Zt.height,Ge,Zt.data):k.texSubImage2D(k.TEXTURE_2D,q,Xe,qe,be,Le,Ge,ut,Zt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Pt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Tn),k.pixelStorei(k.UNPACK_SKIP_ROWS,ft),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Be),q===0&&W.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),Y.unbindTexture()},this.copyTextureToTexture3D=function(R,W,ie=null,re=null,q=0){R.isTexture!==!0&&(console.warn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ie=arguments[0]||null,re=arguments[1]||null,R=arguments[2],W=arguments[3],q=arguments[4]||0);let be,Le,Ne,Fe,Xe,qe,Ge,ut,Pt;const Lt=R.isCompressedTexture?R.mipmaps[q]:R.image;ie!==null?(be=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,Ne=ie.max.z-ie.min.z,Fe=ie.min.x,Xe=ie.min.y,qe=ie.min.z):(be=Lt.width,Le=Lt.height,Ne=Lt.depth,Fe=0,Xe=0,qe=0),re!==null?(Ge=re.x,ut=re.y,Pt=re.z):(Ge=0,ut=0,Pt=0);const Tn=Re.convert(W.format),ft=Re.convert(W.type);let Be;if(W.isData3DTexture)B.setTexture3D(W,0),Be=k.TEXTURE_3D;else if(W.isDataArrayTexture||W.isCompressedArrayTexture)B.setTexture2DArray(W,0),Be=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,W.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,W.unpackAlignment);const Zt=k.getParameter(k.UNPACK_ROW_LENGTH),dt=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Jn=k.getParameter(k.UNPACK_SKIP_PIXELS),_s=k.getParameter(k.UNPACK_SKIP_ROWS),An=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Fe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Xe),k.pixelStorei(k.UNPACK_SKIP_IMAGES,qe),R.isDataTexture||R.isData3DTexture?k.texSubImage3D(Be,q,Ge,ut,Pt,be,Le,Ne,Tn,ft,Lt.data):W.isCompressedArrayTexture?k.compressedTexSubImage3D(Be,q,Ge,ut,Pt,be,Le,Ne,Tn,Lt.data):k.texSubImage3D(Be,q,Ge,ut,Pt,be,Le,Ne,Tn,ft,Lt),k.pixelStorei(k.UNPACK_ROW_LENGTH,Zt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,dt),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Jn),k.pixelStorei(k.UNPACK_SKIP_ROWS,_s),k.pixelStorei(k.UNPACK_SKIP_IMAGES,An),q===0&&W.generateMipmaps&&k.generateMipmap(Be),Y.unbindTexture()},this.initRenderTarget=function(R){V.get(R).__webglFramebuffer===void 0&&B.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?B.setTextureCube(R,0):R.isData3DTexture?B.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?B.setTexture2DArray(R,0):B.setTexture2D(R,0),Y.unbindTexture()},this.resetState=function(){L=0,A=0,E=null,Y.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===td?"display-p3":"srgb",t.unpackColorSpace=mt.workingColorSpace===Jl?"display-p3":"srgb"}}class rd extends kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class dp extends pn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=sn,u=sn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yE{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=hp();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function hp(){return(typeof performance>"u"?Date:performance).now()}class Tt{constructor(e){this.value=e}clone(){return new Tt(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yf);var SE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,bE=`varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;

void main()
{
    vec2 uv = vUv * gl_FragCoord.y / gl_FragCoord.x;
     uv = vUv;
     uv.x *= uAspect;
    
    vec3 bgColor = vec3(0.02);
    float spacing = 0.04;
    
    vec2 cell = fract(uv / spacing) - 0.5;

    
    float thickness = 0.035;
    float armLength = 0.22;

    
    float horizontal = step(abs(cell.y), thickness * 0.5)
                     * step(abs(cell.x), armLength * 0.5);

    float vertical = step(abs(cell.x), thickness * 0.5)
                   * step(abs(cell.y), armLength * 0.5);

    float plus = max(horizontal, vertical);

    vec3 pink = vec3(1., 0.55, 0.64);
    vec3 orange = vec3(1., 0.55, 0.);
    vec3 maize = vec3(1., .95, .4);
    vec3 babyblue = vec3(.5, .8, .96);
    vec3 purpleblue = vec3(.4, .4, .8);

    vec3 skycolor1 = mix(pink, maize, vUv.y - .5);
    vec3 skycolor2 = mix(orange, babyblue, vUv.y + 0.2);
    vec3 skycolor3 = mix(babyblue, purpleblue, vUv.y - .1);
    vec3 skycolor4 = mix(purpleblue, pink, -1.*(vUv.y - .5));

    vec3 skycolors[4] = vec3[4](skycolor1, skycolor2, skycolor3, skycolor4);
    float t = fract(uProgress * .2 + .7) * 4.0;
    int index = int(floor(t));
    int nextIndex = (index + 1) % 4;
    float blend = fract(t);
    vec3 finalskycolor = mix(skycolors[index], skycolors[nextIndex], blend);

    
    vec3 plusColor = vec3(0.3);

    vec3 skycolor = mix(skycolor1, skycolor2, uProgress);
    skycolor = finalskycolor;

    
    plusColor = mix(plusColor, skycolor, .5);

    vec3 color = mix(bgColor, plusColor, plus);

    gl_FragColor = vec4(skycolor, 1.0);

    
    

    
}`,ME=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,wE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float DOT = 2.0;

float bayer2(vec2 a)
{
    a = floor(a);
    return fract(a.x / 2.0 + a.y * a.y * 0.75);
}

float bayer4(vec2 a)
{
    return bayer2(0.5 * a) * 0.25 + bayer2(a);
}

float bayer8(vec2 a)
{
    return bayer4(0.5 * a) * 0.25 + bayer2(a);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    vec2 p = uv * 1.3 - vec2(0.0, uProgress * 0.3);
    float field = fbm(p + vec2(uProgress * 0.07, 0.0), 2);
    
    float light = smoothstep(0.38, 0.68, field);

    
    float threshold = bayer8(gl_FragCoord.xy / DOT);
    float on = step(threshold + 0.001, light);

    
    vec3 accent = mix(uAccentEdge, uAccent, light);
    
    vec3 tint = uBg + accent * (uFg.g - uBg.g);
    vec3 fg = mix(uFg, tint, 0.4);

    gl_FragColor = vec4(mix(uBg, fg, on), 1.0);
}`,Wg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,$g=`varying vec2 vUv;

precision mediump float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

const float PI = 3.14159265;

float sdBox(vec2 p, vec2 halfSize)
{
    vec2 d = abs(p) - halfSize;
    return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}

float hash(vec2 p)
{
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(float x)
{
    float i = floor(x);
    float f = fract(x);
    float u = f * f * (3.0 - 2.0 * f);
    return mix(hash(vec2(i, 0.0)), hash(vec2(i + 1.0, 0.0)), u);
}

mat2 rotate(float a)
{
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    float spacing = 0.04;

    
    
    float bandCenter = mix(-0.25, 1.25, fract(uProgress * 0.5));
    
    vec2 cellId = floor(uv / spacing);
    vec2 cellCenter = (cellId + 0.5) * spacing;

    
    
    float bend = 0.06 * sin(cellCenter.x * 3.0 + uProgress * 2.0)
               + 0.05 * (noise(cellCenter.x * 5.0 + uProgress * 1.5) - 0.5)
               + 0.03 * (hash(cellId) - 0.5);
    float band = exp(-pow((cellCenter.y + bend - bandCenter) / 0.12, 2.0));

    
    vec2 cell = fract(uv / spacing) - 0.5;
    cell = rotate(band * PI * 0.25) * cell;
    cell /= 1.0 + 0.25 * band;

    
    float thickness = 0.035;
    float armLength = 0.22;

    float d = min(
        sdBox(cell, vec2(armLength, thickness) * 0.5),
        sdBox(cell, vec2(thickness, armLength) * 0.5)
    );
    
    float aa = fwidth(d);
    float crossMask = 1.0 - smoothstep(-aa, aa, d);

    
    
    vec3 fg = mix(uFg, uFg + (uFg - uBg) * 0.35, band);
    
    
    vec3 accent = mix(uAccentEdge, uAccent, smoothstep(0.35, 0.9, band));
    fg = mix(fg, accent, smoothstep(0.0, 0.45, band) * 0.85);

    vec3 color = mix(uBg, fg, crossMask);

    gl_FragColor = vec4(color, 1.0);
}`,Xg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,qg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform float uIndexStrength;

uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float LEVELS = 16.0;

const float INDEX_EVERY = 5.0;

float contour(float level, float halfWidth)
{
    
    float d = abs(fract(level - 0.5) - 0.5) / max(fwidth(level), 1e-4);
    return 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    vec2 p = uv * 2.2 - vec2(0.0, uProgress * 0.25);
    
    p += 0.35 * vec2(fbm(p + 3.7, 2), fbm(p - 8.3, 2));
    
    float height = fbm(p, 3);

    
    float level = height * LEVELS - uProgress * 0.6;

    float minor = contour(level, 0.5);
    float index = contour(level / INDEX_EVERY, 0.8);

    
    vec3 color = mix(uBg, uFg, 0.1 * height);
    
    color = mix(color, uFg, minor * 0.5);
    vec3 indexColor = mix(uFg, uAccentEdge, 0.15);
    color = mix(color, indexColor, index * uIndexStrength);

    gl_FragColor = vec4(color, 1.0);
}`,Yg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Kg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float CELL = 0.11;

const float HALF_WIDTH = 0.014;

const float FLIP_RATE = 0.3;

float tileLine(vec2 q)
{
    float d = min(
        abs(length(q - vec2(0.5)) - 0.5),
        abs(length(q + vec2(0.5)) - 0.5)
    );
    float aa = fwidth(d);
    return 1.0 - smoothstep(HALF_WIDTH - aa, HALF_WIDTH + aa, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;
    
    uv.y -= uProgress * 0.2;

    vec2 cellId = floor(uv / CELL);
    
    vec2 q = fract(uv / CELL) - 0.5;

    
    
    
    float phase = uProgress * FLIP_RATE + hash12(cellId + 7.3);
    float flips = floor(phase) + step(0.5, hash12(cellId));
    float fade = smoothstep(0.8, 1.0, fract(phase));

    
    float current = tileLine(mod(flips, 2.0) < 0.5 ? q : vec2(-q.x, q.y));
    float next = tileLine(mod(flips, 2.0) < 0.5 ? vec2(-q.x, q.y) : q);
    float line = mix(current, next, fade);

    
    float tint = smoothstep(0.55, 0.75, fbm(uv * 1.5 + 2.0, 2));
    vec3 accent = mix(uAccentEdge, uAccent, tint);
    vec3 fg = mix(uFg, uBg + accent * (uFg.g - uBg.g) * 1.4, tint * 0.7);

    gl_FragColor = vec4(mix(uBg, fg, line), 1.0);
}`,jg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Zg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccentEdge;

const float RING = 0.009;

const float TAU = 6.2831853;

float rings(float r)
{
    
    float d = abs(fract(r) - 0.5);
    float aa = fwidth(r);
    
    return smoothstep(0.3 - aa, 0.3 + aa, d);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    
    
    float stretch = 0.02 + 0.008 * sin(uProgress * 0.6);
    float angle = 0.6 + uProgress * 0.35;
    vec2 offset = 0.006 * vec2(cos(angle), sin(angle));
    
    vec2 origin = vec2(-0.35, 0.55);

    
    float rA = length(uv - origin + offset) / RING;
    float rB = length(uv - origin - offset) / (RING * (1.0 + stretch));

    
    
    float band = 0.5 - 0.5 * cos(TAU * (rA - rB));

    
    float fine = max(rings(rA), rings(rB));

    
    vec3 bandColor = mix(uFg, uBg + uAccentEdge * (uFg.g - uBg.g) * 1.3, 0.4);
    vec3 color = mix(uBg, bandColor, band * 0.6);
    color = mix(color, uFg, fine * mix(0.15, 0.4, band));

    gl_FragColor = vec4(color, 1.0);
}`,EE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,TE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float TAU = 6.2831853;

vec3 starLayer(vec2 uv, float px, float cell, float density, float radius, float speed, float bright, float seed)
{
    uv.y -= uProgress * speed;
    vec2 id = floor(uv / cell);
    vec2 local = fract(uv / cell);

    float h = hash12(id + seed);
    if (h > density) return vec3(0.0);

    
    vec2 pos = 0.25 + 0.5 * vec2(hash12(id + seed + 1.7), hash12(id + seed + 4.1));
    float d = length(local - pos) * cell;

    
    float h2 = hash12(id + seed + 9.3);
    float level = mix(0.25, 1.0, h2 * h2 * h2);
    
    level *= 0.8 + 0.2 * sin(h2 * TAU * 7.0 + uProgress * 3.0);

    float r = radius * mix(0.7, 1.3, h2);
    float core = 1.0 - smoothstep(r - px, r + px, d);
    
    float halo = exp(-d / (r * 3.0)) * 0.12 * step(0.6, h2);

    
    vec3 tint = hash12(id + seed + 2.9) < 0.25 ? mix(uFg, uAccentEdge, 0.6) : uFg;
    return tint * (core + halo) * level * bright;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    float haze = smoothstep(0.45, 0.8, fbm(uv * 0.9 - vec2(0.0, uProgress * 0.03), 3));
    vec3 color = uBg + mix(uAccentEdge, uAccent, haze) * haze * 0.025;

    float px = fwidth(uv.y);

    
    color += starLayer(uv, px, 0.03, 0.45, 0.0011, 0.03, 0.45, 0.0);
    color += starLayer(uv, px, 0.06, 0.35, 0.0015, 0.1, 0.7, 31.0);
    color += starLayer(uv, px, 0.13, 0.3, 0.002, 0.25, 1.0, 57.0);

    gl_FragColor = vec4(color, 1.0);
}`,AE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,CE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform float uBrightness;
uniform float uSaturation;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const vec3 PINK = vec3(1.0, 0.55, 0.64);
const vec3 ORANGE = vec3(1.0, 0.55, 0.0);
const vec3 MAIZE = vec3(1.0, 0.95, 0.4);
const vec3 BABYBLUE = vec3(0.5, 0.8, 0.96);
const vec3 PURPLEBLUE = vec3(0.4, 0.4, 0.8);

vec3 skyState(float i, float y)
{
    if (i < 0.5) return mix(PINK, MAIZE, clamp(y - 0.5, 0.0, 1.0));
    if (i < 1.5) return mix(ORANGE, BABYBLUE, clamp(y + 0.2, 0.0, 1.0));
    if (i < 2.5) return mix(BABYBLUE, PURPLEBLUE, clamp(y - 0.1, 0.0, 1.0));
    return mix(PURPLEBLUE, PINK, clamp(0.5 - y, 0.0, 1.0));
}

void main()
{
    float y = vUv.y;

    
    float t = fract(uProgress * 0.2 + 0.7) * 4.0;
    float i = floor(t);
    vec3 sky = mix(skyState(i, y), skyState(mod(i + 1.0, 4.0), y), fract(t));

    
    
    float grey = dot(sky, vec3(0.299, 0.587, 0.114));
    sky = mix(vec3(grey), sky, uSaturation);
    sky *= uBrightness * mix(0.6, 1.0, smoothstep(0.0, 0.8, y));

    
    vec2 uv = vUv;
    uv.x *= uAspect;
    float glow = exp(-pow(length((uv - vec2(0.5 * uAspect, -0.15)) * vec2(0.6, 1.4)), 2.0) * 3.0);
    sky += skyState(i, 0.0) * glow * uBrightness * 0.35;

    
    sky += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(sky, 1.0);
}`,Jg=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,Qg=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float ROWS_DESKTOP = 60.0;
const float ROWS_MOBILE = 48.0;
const vec2 CELL_DOTS = vec2(6.0, 9.0);

const float LEVELS = 10.0;

const float ROWS_PER_SCREEN = 15.0;

vec2 glyph(float level)
{
    if (level < 0.5) return vec2(0.0, 0.0);              
    if (level < 1.5) return vec2(0.0, 396.0);            
    if (level < 2.5) return vec2(31.0, 0.0);             
    if (level < 3.5) return vec2(12672.0, 12672.0);      
    if (level < 4.5) return vec2(4255.0, 4224.0);        
    if (level < 5.5) return vec2(992.0, 31744.0);        
    if (level < 6.5) return vec2(4782.0, 21632.0);       
    if (level < 7.5) return vec2(812100.0, 8803.0);      
    if (level < 8.5) return vec2(338922.0, 32074.0);     
    return vec2(476917.0, 24078.0);                      
}

float glyphBit(vec2 bits, float col, float row)
{
    float pack = row < 3.5 ? bits.x : bits.y;
    float rowInPack = row < 3.5 ? row : row - 4.0;
    float rowsBelow = (row < 3.5 ? 3.0 : 2.0) - rowInPack;
    float rowBits = mod(floor(pack / exp2(5.0 * rowsBelow)), 32.0);
    return mod(floor(rowBits / exp2(4.0 - col)), 2.0);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    float px = fwidth(uv.y);

    float rows = mix(ROWS_DESKTOP, ROWS_MOBILE, uIsMobile);
    vec2 cellSize = vec2(CELL_DOTS.x / CELL_DOTS.y, 1.0) / rows;

    
    vec2 screenCell = floor(vec2(uv.x, 1.0 - uv.y) / cellSize);
    vec2 local = fract(vec2(uv.x, 1.0 - uv.y) / cellSize);

    
    vec2 cell = screenCell + vec2(0.0, floor(uProgress * ROWS_PER_SCREEN));

    
    
    float redraw = floor(uProgress * 3.0 + hash12(vec2(cell.y, 7.3)));

    
    
    vec2 p = (cell + 0.5) * cellSize * vec2(1.0, -1.0) * 2.2;
    float field = fbm(p + vec2(redraw * 0.035, redraw * 0.02), 3);
    
    float light = smoothstep(0.34, 0.74, field);

    
    float jitter = hash12(cell + redraw * 13.1) - 0.5;
    float level = clamp(floor(light * LEVELS + jitter * 1.2), 0.0, LEVELS - 1.0);

    
    vec2 dotPos = local * CELL_DOTS;
    vec2 dotId = floor(dotPos);
    float col = dotId.x;
    float row = dotId.y - 1.0;
    float inGlyph = step(0.0, row) * step(row, 6.0) * step(col, 4.0);
    float lit = inGlyph * glyphBit(glyph(level), col, clamp(row, 0.0, 6.0));

    
    float dotSize = cellSize.y / CELL_DOTS.y;
    vec2 d = abs(fract(dotPos) - 0.5) * dotSize;
    float sd = length(max(d - dotSize * 0.22, 0.0)) - dotSize * 0.18;
    float dotMask = 1.0 - smoothstep(-px * 0.5, px * 0.5, sd);

    
    float strength = mix(0.55, 1.0, level / (LEVELS - 1.0));
    vec3 accent = mix(uAccentEdge, uAccent, light);
    
    
    float delta = uFg.g - uBg.g;
    vec3 tint = uBg + (delta > 0.0 ? accent : accent - 1.0) * abs(delta);
    vec3 fg = mix(uFg, tint, 0.35 * light);

    vec3 color = mix(uBg, fg, lit * dotMask * strength);
    gl_FragColor = vec4(color, 1.0);
}`,RE=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,PE=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uTeal;
uniform vec3 uViolet;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

float curtain(vec2 uv, float baseY, float height, float t, float seed)
{
    
    float warp = fbm(vec2(uv.x * 0.6 + t * 0.3, seed + t * 0.1), 3);
    float edgeY = baseY
        + 0.35 * (fbm(vec2(uv.x * 0.9 + warp * 1.5 - t * 0.2, seed + 3.7), 3) - 0.5)
        + 0.02 * sin(uv.x * 7.0 + t * 1.3 + seed);

    float above = uv.y - edgeY;
    
    float body = smoothstep(-0.03, 0.015, above) * exp(-max(above, 0.0) / height);

    
    
    float rx = (uv.x + warp * 0.4 + above * 0.3) - t * 0.05;
    float rays = 0.6 * valueNoise(vec2(rx * 14.0, seed)) + 0.4 * valueNoise(vec2(rx * 37.0, seed + 5.0));
    rays = mix(0.3, 1.0, smoothstep(0.25, 0.8, rays));

    
    float strength = smoothstep(0.25, 0.7, fbm(vec2(uv.x * 0.7 - t * 0.15, seed + 9.1), 2));

    return body * rays * strength;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    float t = uTime * 0.015 + uProgress * 0.6;

    
    
    float top = curtain(uv, 0.74, 0.12, t, 0.0);
    float bottom = curtain(uv, 0.02, 0.09, t * 0.8, 21.0);
    
    top *= smoothstep(0.55, 0.8, uv.y);
    bottom *= 1.0 - smoothstep(0.15, 0.4, uv.y);

    
    vec3 topColor = mix(uTeal, uViolet, smoothstep(0.85, 1.05, uv.y) * 0.6);
    vec3 bottomColor = mix(uViolet, uTeal, smoothstep(0.0, 0.25, uv.y) * 0.35);

    vec3 color = uBg + topColor * top + bottomColor * bottom;

    
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}`,e_=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,t_=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float CELL = 0.025;

const float MAJOR = 5.0;

const float MINOR_WIDTH = 0.5;
const float MAJOR_WIDTH = 0.9;

const float MINOR_INK = 0.4;
const float MAJOR_INK = 0.85;

float gridLines(vec2 g, float halfWidth)
{
    
    vec2 d = abs(fract(g - 0.5) - 0.5) / max(fwidth(g), 1e-4);
    vec2 line = 1.0 - smoothstep(halfWidth - 0.5, halfWidth + 0.5, d);
    return max(line.x, line.y);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    vec2 p = uv + vec2(0.0, -uProgress * 0.25);

    float minor = gridLines(p / CELL, MINOR_WIDTH);
    float major = gridLines(p / (CELL * MAJOR), MAJOR_WIDTH);

    
    float evenness = mix(0.75, 1.0, valueNoise(p * 9.0));
    float ink = max(minor * MINOR_INK, major * MAJOR_INK) * evenness;

    vec3 color = mix(uBg, uFg, ink);

    
    
    float mottle = fbm(p * 2.5, 3) - 0.5;
    float grain = hash12(gl_FragCoord.xy) - 0.5;
    color *= 1.0 + mottle * 0.06 + grain * 0.025;

    gl_FragColor = vec4(color, 1.0);
}`,n_=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,i_=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const float TAU = 6.2831853;

const float CELL = 0.16;

const float TINT = 0.5;

const float SATURATION = 0.8;

vec2 seedPoint(vec2 id)
{
    vec2 h = vec2(hash12(id), hash12(id + 17.3));
    return 0.5 + 0.32 * sin(h * TAU + uProgress * mix(vec2(0.4), vec2(0.9), h.yx));
}

float voronoi(vec2 x, out vec2 cellId, out vec2 toSeed)
{
    vec2 n = floor(x);
    vec2 f = fract(x);

    vec2 mg = vec2(0.0);
    vec2 mr = vec2(0.0);
    float md = 8.0;
    for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++)
    {
        vec2 g = vec2(float(i), float(j));
        vec2 r = g + seedPoint(n + g) - f;
        float d = dot(r, r);
        if (d < md)
        {
            md = d;
            mr = r;
            mg = g;
        }
    }

    md = 8.0;
    for (int j = -2; j <= 2; j++)
    for (int i = -2; i <= 2; i++)
    {
        vec2 g = mg + vec2(float(i), float(j));
        vec2 r = g + seedPoint(n + g) - f;
        if (dot(mr - r, mr - r) > 1e-5)
            md = min(md, dot(0.5 * (mr + r), normalize(r - mr)));
    }

    cellId = n + mg;
    toSeed = mr;
    return md;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    vec2 p = (uv - vec2(0.0, uProgress * 0.2)) / CELL;
    
    float px = fwidth(p.y);

    vec2 cellId;
    vec2 toSeed;
    float edge = voronoi(p, cellId, toSeed);

    
    
    float h = hash12(cellId + 3.1);
    vec3 accent = mix(uAccentEdge, uAccent, 0.5 + 0.5 * sin(h * TAU + uProgress * 0.6));
    float grey = dot(accent, vec3(0.299, 0.587, 0.114));
    accent = mix(vec3(grey), accent, SATURATION);
    float amount = TINT * step(0.25, hash12(cellId + 8.7));

    
    amount *= mix(0.6, 1.0, smoothstep(0.0, 0.7, length(toSeed)));
    amount *= mix(0.7, 1.0, valueNoise(p * 2.3 + h * 10.0));

    
    
    float delta = uFg.g - uBg.g;
    vec3 color = uBg + (delta > 0.0 ? accent : accent - 1.0) * abs(delta) * amount;

    
    float line = 1.0 - smoothstep(0.6 * px, 1.6 * px, edge);
    float glow = exp(-edge / 0.06) * 0.15;
    color = mix(color, uFg, clamp(line + glow, 0.0, 1.0));

    
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}`,r_=`varying vec2 vUv;
uniform float uProgress;

precision mediump float;

void main()
{
    vec3 newPos = position;
    
    gl_Position = projectionMatrix * modelViewMatrix * vec4(newPos, 1.0);
    vUv = uv;
}`,s_=`varying vec2 vUv;

precision highp float;

uniform float uAspect;
uniform float uProgress;
uniform float uTime;
uniform float uIsMobile;

uniform vec3 uBg;
uniform vec3 uFg;

uniform vec3 uAccent;
uniform vec3 uAccentEdge;

float hash12(vec2 p)
{
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
}

float valueNoise(vec2 p)
{
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);

    float a = hash12(i);
    float b = hash12(i + vec2(1.0, 0.0));
    float c = hash12(i + vec2(0.0, 1.0));
    float d = hash12(i + vec2(1.0, 1.0));

    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int octaves)
{
    const mat2 octaveTurn = mat2(0.8, 0.6, -0.6, 0.8);
    float sum = 0.0;
    float amplitude = 0.5;
    float total = 0.0;
    
    for (int i = 0; i < 6; i++)
    {
        if (i >= octaves) break;
        sum += amplitude * valueNoise(p);
        total += amplitude;
        p = octaveTurn * p * 2.03 + 17.1;
        amplitude *= 0.5;
    }
    return sum / total;
}

float fbm(vec2 p)
{
    return fbm(p, 5);
}

const int MAX_ITER = 80;

const float BAILOUT = 256.0;

vec2 cmul(vec2 a, vec2 b)
{
    return vec2(a.x * b.x - a.y * b.y, a.x * b.y + a.y * b.x);
}

vec2 juliaC(float progress)
{
    float theta = 2.1 + progress * 0.25;
    vec2 e1 = vec2(cos(theta), sin(theta));
    vec2 e2 = vec2(cos(2.0 * theta), sin(2.0 * theta));
    
    vec2 edge = 0.5 * e1 - 0.25 * e2;
    float r = 0.99 + 0.025 * sin(progress * 0.7);
    return edge * r;
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    float scale = mix(2.8, 3.6, uIsMobile);
    vec2 p = (uv - vec2(0.5 * uAspect, 0.5)) * scale;
    float a = uProgress * 0.04;
    p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;

    
    float px = fwidth(p.y);

    vec2 c = juliaC(uProgress);
    vec2 z = p;
    vec2 dz = vec2(1.0, 0.0);
    float n = 0.0;
    float zz = dot(z, z);
    for (int i = 0; i < MAX_ITER; i++)
    {
        if (zz > BAILOUT) break;
        dz = 2.0 * cmul(z, dz);
        z = cmul(z, z) + c;
        zz = dot(z, z);
        n += 1.0;
    }
    float escaped = step(BAILOUT, zz);
    
    
    float zzSafe = max(zz, BAILOUT);

    
    float dist = 0.25 * sqrt(zzSafe / max(dot(dz, dz), 1e-20)) * log(zzSafe);
    float distPx = dist / px;

    
    float line = escaped * (1.0 - smoothstep(0.5, 1.5, distPx));
    float glow = escaped * exp(-dist / 0.04);

    
    
    float smoothN = n - log2(log2(zzSafe)) + 3.0;
    float bands = smoothN * 0.5;
    float bandPx = abs(fract(bands - 0.5) - 0.5) / max(fwidth(bands), 1e-4);
    float contour = escaped * (1.0 - smoothstep(0.3, 1.3, bandPx));
    contour *= 1.0 - smoothstep(0.08, 0.3, fwidth(bands));
    
    contour *= smoothstep(14.0, 4.0, smoothN);

    
    float fill = 1.0 - escaped;

    
    
    float delta = uFg.g - uBg.g;
    vec3 accent = mix(uAccentEdge, uAccent, glow);
    vec3 tint = (delta > 0.0 ? accent : accent - 1.0) * abs(delta);

    vec3 color = uBg;
    color += tint * (glow * 0.35 + fill * 0.12);
    color += (uFg - uBg) * contour * 0.3;
    color = mix(color, uFg, line * 0.9);

    
    color += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;

    gl_FragColor = vec4(color, 1.0);
}`;const nt=(n,e,t)=>new Tt(new Ke(n,e,t)),Ns={pink:new Ke(1,.55,.64),maize:new Ke(1,.95,.4),babyblue:new Ke(.5,.8,.96),purpleblue:new Ke(.4,.4,.8)},LE={about:{edge:Ns.babyblue,center:Ns.purpleblue},writing:{edge:Ns.purpleblue,center:Ns.pink},projects:{edge:Ns.maize,center:Ns.pink,light:{edge:new Ke(.85,.66,.1)}}};function qs(n,e){const{light:t,...i}=LE[n];return e==="light"?{...i,...t}:i}const o_=[];function Ft(n){return o_.push(n),n}const IE=Ft({id:"sunset",name:"Sunset",vertexShader:SE,fragmentShader:bE,mode:"dark"}),DE=Ft({id:"dark_dither",name:"Dark Dither",vertexShader:ME,fragmentShader:wE,mode:"dark",uniforms:{uBg:nt(.025,.025,.025),uFg:nt(.13,.13,.13)}}),UE=Ft({id:"light_crosses",name:"Light Crosses",vertexShader:Wg,fragmentShader:$g,mode:"light",uniforms:{uBg:nt(.92,.92,.92),uFg:nt(.76,.76,.76)}}),NE=Ft({id:"dark_crosses",name:"Dark Crosses",vertexShader:Wg,fragmentShader:$g,mode:"dark",uniforms:{uBg:nt(.02,.02,.02),uFg:nt(.24,.24,.24)}}),FE=Ft({id:"light_topography",name:"Light Topography",vertexShader:Xg,fragmentShader:qg,mode:"light",uniforms:{uBg:nt(.92,.91,.89),uFg:nt(.75,.74,.72),uIndexStrength:new Tt(.4)}}),OE=Ft({id:"dark_topography",name:"Dark Topography",vertexShader:Xg,fragmentShader:qg,mode:"dark",uniforms:{uBg:nt(.02,.02,.02),uFg:nt(.24,.24,.24),uIndexStrength:new Tt(.8)}});Ft({id:"light_truchet",name:"Light Truchet",vertexShader:Yg,fragmentShader:Kg,mode:"light",uniforms:{uBg:nt(.92,.92,.91),uFg:nt(.7,.7,.69)}});Ft({id:"dark_truchet",name:"Dark Truchet",vertexShader:Yg,fragmentShader:Kg,mode:"dark",uniforms:{uBg:nt(.02,.02,.02),uFg:nt(.2,.2,.2)}});const kE=Ft({id:"light_moire",name:"Light Moiré",vertexShader:jg,fragmentShader:Zg,mode:"light",uniforms:{uBg:nt(.92,.92,.91),uFg:nt(.76,.76,.75)}}),BE=Ft({id:"dark_moire",name:"Dark Moiré",vertexShader:jg,fragmentShader:Zg,mode:"dark",uniforms:{uBg:nt(.02,.02,.02),uFg:nt(.13,.13,.13)}}),zE=Ft({id:"starfield",name:"Starfield",vertexShader:EE,fragmentShader:TE,mode:"dark",uniforms:{uBg:nt(.012,.014,.022),uFg:nt(.75,.76,.8)}}),VE=Ft({id:"dusk",name:"Dusk",vertexShader:AE,fragmentShader:CE,mode:"dark",uniforms:{uBrightness:new Tt(.2),uSaturation:new Tt(.7)}}),HE=Ft({id:"light_ascii",name:"Light ASCII",vertexShader:Jg,fragmentShader:Qg,mode:"light",uniforms:{uBg:nt(.92,.92,.91),uFg:nt(.82,.82,.81)}}),GE=Ft({id:"dark_ascii",name:"Dark ASCII",vertexShader:Jg,fragmentShader:Qg,mode:"dark",uniforms:{uBg:nt(.02,.02,.02),uFg:nt(.12,.12,.12)}}),WE=Ft({id:"aurora",name:"Aurora",vertexShader:RE,fragmentShader:PE,mode:"dark",animated:!0,uniforms:{uBg:nt(.012,.015,.024),uTeal:nt(.025,.16,.13),uViolet:nt(.1,.05,.16)}}),$E=Ft({id:"graph_paper",name:"Graph Paper",vertexShader:e_,fragmentShader:t_,mode:"light",uniforms:{uBg:nt(.94,.93,.9),uFg:nt(.62,.76,.8)}}),XE=Ft({id:"blueprint",name:"Blueprint",vertexShader:e_,fragmentShader:t_,mode:"dark",uniforms:{uBg:nt(.035,.075,.15),uFg:nt(.3,.42,.58)}}),qE=Ft({id:"light_voronoi",name:"Light Voronoi",vertexShader:n_,fragmentShader:i_,mode:"light",uniforms:{uBg:nt(.92,.92,.91),uFg:nt(.74,.74,.73)}}),YE=Ft({id:"dark_voronoi",name:"Dark Voronoi",vertexShader:n_,fragmentShader:i_,mode:"dark",uniforms:{uBg:nt(.025,.025,.03),uFg:nt(.15,.15,.16)}}),KE=Ft({id:"light_julia",name:"Light Julia",vertexShader:r_,fragmentShader:s_,mode:"light",uniforms:{uBg:nt(.92,.92,.91),uFg:nt(.7,.7,.69)}}),jE=Ft({id:"dark_julia",name:"Dark Julia",vertexShader:r_,fragmentShader:s_,mode:"dark",uniforms:{uBg:nt(.02,.02,.025),uFg:nt(.17,.17,.18)}}),a_=[IE,DE,UE,NE,FE,OE,kE,BE,zE,VE,HE,GE,WE,$E,XE,qE,YE,KE,jE];o_.filter(n=>!a_.includes(n)).map(n=>({...n,name:`${n.name} (dev)`}));const wl=a_,l_="themeId",ZE="dark_crosses";function JE(){const n=Math.max(0,wl.findIndex(e=>e.id===ZE));try{const e=wl.findIndex(t=>t.id===localStorage.getItem(l_));return e===-1?n:e}catch{return n}}const of=Ie(JE()),Dt=Et(()=>wl[of.value]);function QE(){of.value=(of.value+1)%wl.length}Kn(Dt,n=>{try{localStorage.setItem(l_,n.id)}catch{}});function ki(n){if(n===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return n}function c_(n,e){n.prototype=Object.create(e.prototype),n.prototype.constructor=n,n.__proto__=e}/*!
 * GSAP 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Bn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},so={duration:.5,overwrite:!1,delay:0},sd,on,Mt,qn=1e8,vt=1/qn,af=Math.PI*2,eT=af/4,tT=0,u_=Math.sqrt,nT=Math.cos,iT=Math.sin,Kt=function(e){return typeof e=="string"},It=function(e){return typeof e=="function"},qi=function(e){return typeof e=="number"},od=function(e){return typeof e>"u"},Ai=function(e){return typeof e=="object"},xn=function(e){return e!==!1},ad=function(){return typeof window<"u"},qa=function(e){return It(e)||Kt(e)},f_=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},an=Array.isArray,lf=/(?:-?\.?\d|\.)+/gi,d_=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,ks=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,$c=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,h_=/[+-]=-?[.\d]+/,p_=/[^,'"\[\]\s]+/gi,rT=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,At,pi,cf,ld,zn={},El={},m_,g_=function(e){return(El=us(e,zn))&&En},cd=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},qo=function(e,t){return!t&&console.warn(e)},__=function(e,t){return e&&(zn[e]=t)&&El&&(El[e]=t)||zn},Yo=function(){return 0},sT={suppressEvents:!0,isStart:!0,kill:!1},ul={suppressEvents:!0,kill:!1},oT={suppressEvents:!0},ud={},_r=[],uf={},v_,In={},Xc={},pp=30,fl=[],fd="",dd=function(e){var t=e[0],i,r;if(Ai(t)||It(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(r=fl.length;r--&&!fl[r].targetTest(t););i=fl[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new H_(e[r],i)))||e.splice(r,1);return e},ns=function(e){return e._gsap||dd(Yn(e))[0]._gsap},x_=function(e,t,i){return(i=e[t])&&It(i)?e[t]():od(i)&&e.getAttribute&&e.getAttribute(t)||i},yn=function(e,t){return(e=e.split(",")).forEach(t)||e},Ut=function(e){return Math.round(e*1e5)/1e5||0},qt=function(e){return Math.round(e*1e7)/1e7||0},Ys=function(e,t){var i=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+r:i==="-"?e-r:i==="*"?e*r:e/r},aT=function(e,t){for(var i=t.length,r=0;e.indexOf(t[r])<0&&++r<i;);return r<i},Tl=function(){var e=_r.length,t=_r.slice(0),i,r;for(uf={},_r.length=0,i=0;i<e;i++)r=t[i],r&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},y_=function(e,t,i,r){_r.length&&!on&&Tl(),e.render(t,i,on&&t<0&&(e._initted||e._startAt)),_r.length&&!on&&Tl()},S_=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(p_).length<2?t:Kt(e)?e.trim():e},b_=function(e){return e},jn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},lT=function(e){return function(t,i){for(var r in i)r in t||r==="duration"&&e||r==="ease"||(t[r]=i[r])}},us=function(e,t){for(var i in t)e[i]=t[i];return e},mp=function n(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=Ai(t[i])?n(e[i]||(e[i]={}),t[i]):t[i]);return e},Al=function(e,t){var i={},r;for(r in e)r in t||(i[r]=e[r]);return i},Fo=function(e){var t=e.parent||At,i=e.keyframes?lT(an(e.keyframes)):jn;if(xn(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},cT=function(e,t){for(var i=e.length,r=i===t.length;r&&i--&&e[i]===t[i];);return i<0},M_=function(e,t,i,r,s){var o=e[r],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[r]=t,t._prev=o,t.parent=t._dp=e,t},tc=function(e,t,i,r){i===void 0&&(i="_first"),r===void 0&&(r="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[r]===t&&(e[r]=s),t._next=t._prev=t.parent=null},wr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},is=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},uT=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},ff=function(e,t,i,r){return e._startAt&&(on?e._startAt.revert(ul):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},fT=function n(e){return!e||e._ts&&n(e.parent)},gp=function(e){return e._repeat?oo(e._tTime,e=e.duration()+e._rDelay)*e:0},oo=function(e,t){var i=Math.floor(e/=t);return e&&i===e?i-1:i},Cl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},nc=function(e){return e._end=qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||vt)||0))},ic=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=qt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),nc(e),i._dirty||is(i,e)),e},w_=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Cl(e.rawTime(),t),(!t._dur||ha(0,t.totalDuration(),i)-t._tTime>vt)&&t.render(i,!0)),is(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-vt}},xi=function(e,t,i,r){return t.parent&&wr(t),t._start=qt((qi(i)?i:i||e!==At?Wn(e,i,t):e._time)+t._delay),t._end=qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),M_(e,t,"_first","_last",e._sort?"_start":0),df(t)||(e._recent=t),r||w_(e,t),e._ts<0&&ic(e,e._tTime),e},E_=function(e,t){return(zn.ScrollTrigger||cd("scrollTrigger",t))&&zn.ScrollTrigger.create(t,e)},T_=function(e,t,i,r,s){if(pd(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!on&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&v_!==Un.frame)return _r.push(e),e._lazy=[s,r],1},dT=function n(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||n(t))},df=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},hT=function(e,t,i,r){var s=e.ratio,o=t<0||!t&&(!e._start&&dT(e)&&!(!e._initted&&df(e))||(e._ts<0||e._dp._ts<0)&&!df(e))?0:1,a=e._rDelay,l=0,c,u,f;if(a&&e._repeat&&(l=ha(0,e._tDur,t),u=oo(l,a),e._yoyo&&u&1&&(o=1-o),u!==oo(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||on||r||e._zTime===vt||!t&&e._zTime){if(!e._initted&&T_(e,t,r,i,l))return;for(f=e._zTime,e._zTime=t||(i?vt:0),i||(i=t&&!f),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&ff(e,t,i,!0),e._onUpdate&&!i&&On(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&On(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&wr(e,1),!i&&!on&&(On(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},pT=function(e,t,i){var r;if(i>t)for(r=e._first;r&&r._start<=i;){if(r.data==="isPause"&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=i;){if(r.data==="isPause"&&r._start<t)return r;r=r._prev}},ao=function(e,t,i,r){var s=e._repeat,o=qt(t)||0,a=e._tTime/e._tDur;return a&&!r&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:qt(o*(s+1)+e._rDelay*s):o,a>0&&!r&&ic(e,e._tTime=e._tDur*a),e.parent&&nc(e),i||is(e.parent,e),e},_p=function(e){return e instanceof fn?is(e):ao(e,e._dur)},mT={_start:0,endTime:Yo,totalDuration:Yo},Wn=function n(e,t,i){var r=e.labels,s=e._recent||mT,o=e.duration()>=qn?s.endTime(!1):e._dur,a,l,c;return Kt(t)&&(isNaN(t)||t in r)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in r||(r[t]=o),r[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(an(i)?i[0]:i).totalDuration()),a>1?n(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Oo=function(e,t,i){var r=qi(t[1]),s=(r?2:1)+(e<2?0:1),o=t[s],a,l;if(r&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=xn(l.vars.inherit)&&l.parent;o.immediateRender=xn(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new zt(t[0],o,t[s+1])},Pr=function(e,t){return e||e===0?t(e):t},ha=function(e,t,i){return i<e?e:i>t?t:i},rn=function(e,t){return!Kt(e)||!(t=rT.exec(e))?"":t[1]},gT=function(e,t,i){return Pr(i,function(r){return ha(e,t,r)})},hf=[].slice,A_=function(e,t){return e&&Ai(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Ai(e[0]))&&!e.nodeType&&e!==pi},_T=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(r){var s;return Kt(r)&&!t||A_(r,1)?(s=i).push.apply(s,Yn(r)):i.push(r)})||i},Yn=function(e,t,i){return Mt&&!t&&Mt.selector?Mt.selector(e):Kt(e)&&!i&&(cf||!lo())?hf.call((t||ld).querySelectorAll(e),0):an(e)?_T(e,i):A_(e)?hf.call(e,0):e?[e]:[]},pf=function(e){return e=Yn(e)[0]||qo("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Yn(t,i.querySelectorAll?i:i===e?qo("Invalid scope")||ld.createElement("div"):e)}},C_=function(e){return e.sort(function(){return .5-Math.random()})},R_=function(e){if(It(e))return e;var t=Ai(e)?e:{each:e},i=rs(t.ease),r=t.from||0,s=parseFloat(t.base)||0,o={},a=r>0&&r<1,l=isNaN(r)||a,c=t.axis,u=r,f=r;return Kt(r)?u=f={center:.5,edges:.5,end:1}[r]||0:!a&&l&&(u=r[0],f=r[1]),function(d,h,_){var g=(_||t).length,p=o[g],m,S,x,T,L,A,E,P,y;if(!p){if(y=t.grid==="auto"?0:(t.grid||[1,qn])[1],!y){for(E=-qn;E<(E=_[y++].getBoundingClientRect().left)&&y<g;);y<g&&y--}for(p=o[g]=[],m=l?Math.min(y,g)*u-.5:r%y,S=y===qn?0:l?g*f/y-.5:r/y|0,E=0,P=qn,A=0;A<g;A++)x=A%y-m,T=S-(A/y|0),p[A]=L=c?Math.abs(c==="y"?T:x):u_(x*x+T*T),L>E&&(E=L),L<P&&(P=L);r==="random"&&C_(p),p.max=E-P,p.min=P,p.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(y>g?g-1:c?c==="y"?g/y:y:Math.max(y,g/y))||0)*(r==="edges"?-1:1),p.b=g<0?s-g:s,p.u=rn(t.amount||t.each)||0,i=i&&g<0?B_(i):i}return g=(p[d]-p.min)/p.max||0,qt(p.b+(i?i(g):g)*p.v)+p.u}},mf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var r=qt(Math.round(parseFloat(i)/e)*e*t);return(r-r%1)/t+(qi(i)?0:rn(i))}},P_=function(e,t){var i=an(e),r,s;return!i&&Ai(e)&&(r=i=e.radius||qn,e.values?(e=Yn(e.values),(s=!qi(e[0]))&&(r*=r)):e=mf(e.increment)),Pr(t,i?It(e)?function(o){return s=e(o),Math.abs(s-o)<=r?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=qn,u=0,f=e.length,d,h;f--;)s?(d=e[f].x-a,h=e[f].y-l,d=d*d+h*h):d=Math.abs(e[f]-a),d<c&&(c=d,u=f);return u=!r||c<=r?e[u]:o,s||u===o||qi(o)?u:u+rn(o)}:mf(e))},L_=function(e,t,i,r){return Pr(an(e)?!t:i===!0?!!(i=0):!r,function(){return an(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(r=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*r)/r})},vT=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(r){return t.reduce(function(s,o){return o(s)},r)}},xT=function(e,t){return function(i){return e(parseFloat(i))+(t||rn(i))}},yT=function(e,t,i){return D_(e,t,0,1,i)},I_=function(e,t,i){return Pr(i,function(r){return e[~~t(r)]})},ST=function n(e,t,i){var r=t-e;return an(e)?I_(e,n(0,e.length),t):Pr(i,function(s){return(r+(s-e)%r)%r+e})},bT=function n(e,t,i){var r=t-e,s=r*2;return an(e)?I_(e,n(0,e.length-1),t):Pr(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>r?s-o:o)})},Ko=function(e){for(var t=0,i="",r,s,o,a;~(r=e.indexOf("random(",t));)o=e.indexOf(")",r),a=e.charAt(r+7)==="[",s=e.substr(r+7,o-r-7).match(a?p_:lf),i+=e.substr(t,r-t)+L_(a?s:+s[0],a?0:+s[1],+s[2]||1e-5),t=o+1;return i+e.substr(t,e.length-t)},D_=function(e,t,i,r,s){var o=t-e,a=r-i;return Pr(s,function(l){return i+((l-e)/o*a||0)})},MT=function n(e,t,i,r){var s=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!s){var o=Kt(e),a={},l,c,u,f,d;if(i===!0&&(r=1)&&(i=null),o)e={p:e},t={p:t};else if(an(e)&&!an(t)){for(u=[],f=e.length,d=f-2,c=1;c<f;c++)u.push(n(e[c-1],e[c]));f--,s=function(_){_*=f;var g=Math.min(d,~~_);return u[g](_-g)},i=t}else r||(e=us(an(e)?[]:{},e));if(!u){for(l in t)hd.call(a,e,l,"get",t[l]);s=function(_){return _d(_,a)||(o?e.p:e)}}}return Pr(i,s)},vp=function(e,t,i){var r=e.labels,s=qn,o,a,l;for(o in r)a=r[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},On=function(e,t,i){var r=e.vars,s=r[t],o=Mt,a=e._ctx,l,c,u;if(s)return l=r[t+"Params"],c=r.callbackScope||e,i&&_r.length&&Tl(),a&&(Mt=a),u=l?s.apply(c,l):s.call(c),Mt=o,u},To=function(e){return wr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!on),e.progress()<1&&On(e,"onInterrupt"),e},Bs,U_=[],N_=function(e){if(e)if(e=!e.name&&e.default||e,ad()||e.headless){var t=e.name,i=It(e),r=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Yo,render:_d,add:hd,kill:BT,modifier:kT,rawVars:0},o={targetTest:0,get:0,getSetter:gd,aliases:{},register:0};if(lo(),e!==r){if(In[t])return;jn(r,jn(Al(e,s),o)),us(r.prototype,us(s,Al(e,o))),In[r.prop=t]=r,e.targetTest&&(fl.push(r),ud[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}__(t,r),e.register&&e.register(En,r,Sn)}else U_.push(e)},_t=255,Ao={aqua:[0,_t,_t],lime:[0,_t,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,_t],navy:[0,0,128],white:[_t,_t,_t],olive:[128,128,0],yellow:[_t,_t,0],orange:[_t,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[_t,0,0],pink:[_t,192,203],cyan:[0,_t,_t],transparent:[_t,_t,_t,0]},qc=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*_t+.5|0},F_=function(e,t,i){var r=e?qi(e)?[e>>16,e>>8&_t,e&_t]:0:Ao.black,s,o,a,l,c,u,f,d,h,_;if(!r){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),Ao[e])r=Ao[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&_t,r&_t,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&_t,e&_t]}else if(e.substr(0,3)==="hsl"){if(r=_=e.match(lf),!t)l=+r[0]%360/360,c=+r[1]/100,u=+r[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,r.length>3&&(r[3]*=1),r[0]=qc(l+1/3,s,o),r[1]=qc(l,s,o),r[2]=qc(l-1/3,s,o);else if(~e.indexOf("="))return r=e.match(d_),i&&r.length<4&&(r[3]=1),r}else r=e.match(lf)||Ao.transparent;r=r.map(Number)}return t&&!_&&(s=r[0]/_t,o=r[1]/_t,a=r[2]/_t,f=Math.max(s,o,a),d=Math.min(s,o,a),u=(f+d)/2,f===d?l=c=0:(h=f-d,c=u>.5?h/(2-f-d):h/(f+d),l=f===s?(o-a)/h+(o<a?6:0):f===o?(a-s)/h+2:(s-o)/h+4,l*=60),r[0]=~~(l+.5),r[1]=~~(c*100+.5),r[2]=~~(u*100+.5)),i&&r.length<4&&(r[3]=1),r},O_=function(e){var t=[],i=[],r=-1;return e.split(vr).forEach(function(s){var o=s.match(ks)||[];t.push.apply(t,o),i.push(r+=o.length+1)}),t.c=i,t},xp=function(e,t,i){var r="",s=(e+r).match(vr),o=t?"hsla(":"rgba(",a=0,l,c,u,f;if(!s)return e;if(s=s.map(function(d){return(d=F_(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),i&&(u=O_(e),l=i.c,l.join(r)!==u.c.join(r)))for(c=e.replace(vr,"1").split(ks),f=c.length-1;a<f;a++)r+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:i).shift());if(!c)for(c=e.split(vr),f=c.length-1;a<f;a++)r+=c[a]+s[a];return r+c[f]},vr=function(){var n="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in Ao)n+="|"+e+"\\b";return new RegExp(n+")","gi")}(),wT=/hsl[a]?\(/,k_=function(e){var t=e.join(" "),i;if(vr.lastIndex=0,vr.test(t))return i=wT.test(t),e[1]=xp(e[1],i),e[0]=xp(e[0],i,O_(e[1])),!0},jo,Un=function(){var n=Date.now,e=500,t=33,i=n(),r=i,s=1e3/240,o=s,a=[],l,c,u,f,d,h,_=function g(p){var m=n()-r,S=p===!0,x,T,L,A;if((m>e||m<0)&&(i+=m-t),r+=m,L=r-i,x=L-o,(x>0||S)&&(A=++f.frame,d=L-f.time*1e3,f.time=L=L/1e3,o+=x+(x>=s?4:s-x),T=1),S||(l=c(g)),T)for(h=0;h<a.length;h++)a[h](L,d,A,p)};return f={time:0,frame:0,tick:function(){_(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){m_&&(!cf&&ad()&&(pi=cf=window,ld=pi.document||{},zn.gsap=En,(pi.gsapVersions||(pi.gsapVersions=[])).push(En.version),g_(El||pi.GreenSockGlobals||!pi.gsap&&pi||{}),U_.forEach(N_)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),c=u||function(p){return setTimeout(p,o-f.time*1e3+1|0)},jo=1,_(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),jo=0,c=Yo},lagSmoothing:function(p,m){e=p||1/0,t=Math.min(m||33,e)},fps:function(p){s=1e3/(p||240),o=f.time*1e3+s},add:function(p,m,S){var x=m?function(T,L,A,E){p(T,L,A,E),f.remove(x)}:p;return f.remove(p),a[S?"unshift":"push"](x),lo(),x},remove:function(p,m){~(m=a.indexOf(p))&&a.splice(m,1)&&h>=m&&h--},_listeners:a},f}(),lo=function(){return!jo&&Un.wake()},st={},ET=/^[\d.\-M][\d.\-,\s]/,TT=/["']/g,AT=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),r=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[r]=isNaN(c)?c.replace(TT,"").trim():+c,r=l.substr(a+1).trim();return t},CT=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),r=e.indexOf("(",t);return e.substring(t,~r&&r<i?e.indexOf(")",i+1):i)},RT=function(e){var t=(e+"").split("("),i=st[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[AT(t[1])]:CT(e).split(",").map(S_)):st._CE&&ET.test(e)?st._CE("",e):i},B_=function(e){return function(t){return 1-e(1-t)}},z_=function n(e,t){for(var i=e._first,r;i;)i instanceof fn?n(i,t):i.vars.yoyoEase&&(!i._yoyo||!i._repeat)&&i._yoyo!==t&&(i.timeline?n(i.timeline,t):(r=i._ease,i._ease=i._yEase,i._yEase=r,i._yoyo=t)),i=i._next},rs=function(e,t){return e&&(It(e)?e:st[e]||RT(e))||t},ps=function(e,t,i,r){i===void 0&&(i=function(l){return 1-t(1-l)}),r===void 0&&(r=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:r},o;return yn(e,function(a){st[a]=zn[a]=s,st[o=a.toLowerCase()]=i;for(var l in s)st[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=st[a+"."+l]=s[l]}),s},V_=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Yc=function n(e,t,i){var r=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/af*(Math.asin(1/r)||0),a=function(u){return u===1?1:r*Math.pow(2,-10*u)*iT((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:V_(a);return s=af/s,l.config=function(c,u){return n(e,c,u)},l},Kc=function n(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},r=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:V_(i);return r.config=function(s){return n(e,s)},r};yn("Linear,Quad,Cubic,Quart,Quint,Strong",function(n,e){var t=e<5?e+1:e;ps(n+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});st.Linear.easeNone=st.none=st.Linear.easeIn;ps("Elastic",Yc("in"),Yc("out"),Yc());(function(n,e){var t=1/e,i=2*t,r=2.5*t,s=function(a){return a<t?n*a*a:a<i?n*Math.pow(a-1.5/e,2)+.75:a<r?n*(a-=2.25/e)*a+.9375:n*Math.pow(a-2.625/e,2)+.984375};ps("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);ps("Expo",function(n){return n?Math.pow(2,10*(n-1)):0});ps("Circ",function(n){return-(u_(1-n*n)-1)});ps("Sine",function(n){return n===1?1:-nT(n*eT)+1});ps("Back",Kc("in"),Kc("out"),Kc());st.SteppedEase=st.steps=zn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,r=e+(t?0:1),s=t?1:0,o=1-vt;return function(a){return((r*ha(0,o,a)|0)+s)*i}}};so.ease=st["quad.out"];yn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(n){return fd+=n+","+n+"Params,"});var H_=function(e,t){this.id=tT++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:x_,this.set=t?t.getSetter:gd},Zo=function(){function n(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ao(this,+t.duration,1,1),this.data=t.data,Mt&&(this._ctx=Mt,Mt.data.push(this)),jo||Un.wake()}var e=n.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ao(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,r){if(lo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(ic(this,i),!s._dp||s.parent||w_(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&xi(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!r||this._initted&&Math.abs(this._zTime)===vt||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),y_(this,i,r)),this},e.time=function(i,r){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+gp(this))%(this._dur+this._rDelay)||(i?this._dur:0),r):this._time},e.totalProgress=function(i,r){return arguments.length?this.totalTime(this.totalDuration()*i,r):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>0?1:0},e.progress=function(i,r){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+gp(this),r):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,r){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,r):this._repeat?oo(this._tTime,s)+1:1},e.timeScale=function(i,r){if(!arguments.length)return this._rts===-vt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Cl(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-vt?0:this._rts,this.totalTime(ha(-Math.abs(this._delay),this._tDur,s),r!==!1),nc(this),uT(this)},e.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(lo(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==vt&&(this._tTime-=vt)))),this):this._ps},e.startTime=function(i){if(arguments.length){this._start=i;var r=this.parent||this._dp;return r&&(r._sort||!this.parent)&&xi(r,this,i-this._delay),this}return this._start},e.endTime=function(i){return this._start+(xn(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var r=this.parent||this._dp;return r?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Cl(r.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=oT);var r=on;return on=i,(this._initted||this._startAt)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),on=r,this},e.globalTime=function(i){for(var r=this,s=arguments.length?i:r.rawTime();r;)s=r._start+s/(Math.abs(r._ts)||1),r=r._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,_p(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var r=this._time;return this._rDelay=i,_p(this),r?this.time(r):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,r){return this.totalTime(Wn(this,i),xn(r))},e.restart=function(i,r){return this.play().totalTime(i?-this._delay:0,xn(r))},e.play=function(i,r){return i!=null&&this.seek(i,r),this.reversed(!1).paused(!1)},e.reverse=function(i,r){return i!=null&&this.seek(i||this.totalDuration(),r),this.reversed(!0).paused(!1)},e.pause=function(i,r){return i!=null&&this.seek(i,r),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-vt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-vt,this},e.isActive=function(){var i=this.parent||this._dp,r=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=r&&s<this.endTime(!0)-vt)},e.eventCallback=function(i,r,s){var o=this.vars;return arguments.length>1?(r?(o[i]=r,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=r)):delete o[i],this):o[i]},e.then=function(i){var r=this;return new Promise(function(s){var o=It(i)?i:b_,a=function(){var c=r.then;r.then=null,It(o)&&(o=o(r))&&(o.then||o===r)&&(r.then=c),s(o),r.then=c};r._initted&&r.totalProgress()===1&&r._ts>=0||!r._tTime&&r._ts<0?a():r._prom=a})},e.kill=function(){To(this)},n}();jn(Zo.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-vt,_prom:0,_ps:!1,_rts:1});var fn=function(n){c_(e,n);function e(i,r){var s;return i===void 0&&(i={}),s=n.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=xn(i.sortChildren),At&&xi(i.parent||At,ki(s),r),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&E_(ki(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(r,s,o){return Oo(0,arguments,this),this},t.from=function(r,s,o){return Oo(1,arguments,this),this},t.fromTo=function(r,s,o,a){return Oo(2,arguments,this),this},t.set=function(r,s,o){return s.duration=0,s.parent=this,Fo(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new zt(r,s,Wn(this,o),1),this},t.call=function(r,s,o){return xi(this,zt.delayedCall(0,r,s),o)},t.staggerTo=function(r,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new zt(r,o,Wn(this,l)),this},t.staggerFrom=function(r,s,o,a,l,c,u){return o.runBackwards=1,Fo(o).immediateRender=xn(o.immediateRender),this.staggerTo(r,s,o,a,l,c,u)},t.staggerFromTo=function(r,s,o,a,l,c,u,f){return a.startAt=o,Fo(a).immediateRender=xn(a.immediateRender),this.staggerTo(r,s,a,l,c,u,f)},t.render=function(r,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=r<=0?0:qt(r),f=this._zTime<0!=r<0&&(this._initted||!c),d,h,_,g,p,m,S,x,T,L,A,E;if(this!==At&&u>l&&r>=0&&(u=l),u!==this._tTime||o||f){if(a!==this._time&&c&&(u+=this._time-a,r+=this._time-a),d=u,T=this._start,x=this._ts,m=!x,f&&(c||(a=this._zTime),(r||!s)&&(this._zTime=r)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&r<0)return this.totalTime(p*100+r,s,o);if(d=qt(u%p),u===l?(g=this._repeat,d=c):(g=~~(u/p),g&&g===u/p&&(d=c,g--),d>c&&(d=c)),L=oo(this._tTime,p),!a&&this._tTime&&L!==g&&this._tTime-L*p-this._dur<=0&&(L=g),A&&g&1&&(d=c-d,E=1),g!==L&&!this._lock){var P=A&&L&1,y=P===(A&&g&1);if(g<L&&(P=!P),a=P?0:u%c?c:u,this._lock=1,this.render(a||(E?0:qt(g*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&On(this,"onRepeat"),this.vars.repeatRefresh&&!E&&(this.invalidate()._lock=1),a&&a!==this._time||m!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,y&&(this._lock=2,a=P?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!E&&this.invalidate()),this._lock=0,!this._ts&&!m)return this;z_(this,E)}}if(this._hasPause&&!this._forcing&&this._lock<2&&(S=pT(this,qt(a),qt(d)),S&&(u-=d-(d=S._start))),this._tTime=u,this._time=d,this._act=!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=r,a=0),!a&&d&&!s&&!g&&(On(this,"onStart"),this._tTime!==u))return this;if(d>=a&&r>=0)for(h=this._first;h;){if(_=h._next,(h._act||d>=h._start)&&h._ts&&S!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(d-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(d-h._start)*h._ts,s,o),d!==this._time||!this._ts&&!m){S=0,_&&(u+=this._zTime=-vt);break}}h=_}else{h=this._last;for(var b=r<0?r:d;h;){if(_=h._prev,(h._act||b<=h._end)&&h._ts&&S!==h){if(h.parent!==this)return this.render(r,s,o);if(h.render(h._ts>0?(b-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(b-h._start)*h._ts,s,o||on&&(h._initted||h._startAt)),d!==this._time||!this._ts&&!m){S=0,_&&(u+=this._zTime=b?-vt:vt);break}}h=_}}if(S&&!s&&(this.pause(),S.render(d>=a?0:-vt)._zTime=d>=a?1:-1,this._ts))return this._start=T,nc(this),this.render(r,s,o);this._onUpdate&&!s&&On(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(T===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((r||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&wr(this,1),!s&&!(r<0&&!a)&&(u||a||!l)&&(On(this,u===l&&r>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(r,s){var o=this;if(qi(s)||(s=Wn(this,s,r)),!(r instanceof Zo)){if(an(r))return r.forEach(function(a){return o.add(a,s)}),this;if(Kt(r))return this.addLabel(r,s);if(It(r))r=zt.delayedCall(0,r);else return this}return this!==r?xi(this,r,s):this},t.getChildren=function(r,s,o,a){r===void 0&&(r=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-qn);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof zt?s&&l.push(c):(o&&l.push(c),r&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(r){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===r)return s[o]},t.remove=function(r){return Kt(r)?this.removeLabel(r):It(r)?this.killTweensOf(r):(tc(this,r),r===this._recent&&(this._recent=this._last),is(this))},t.totalTime=function(r,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(Un.time-(this._ts>0?r/this._ts:(this.totalDuration()-r)/-this._ts))),n.prototype.totalTime.call(this,r,s),this._forcing=0,this):this._tTime},t.addLabel=function(r,s){return this.labels[r]=Wn(this,s),this},t.removeLabel=function(r){return delete this.labels[r],this},t.addPause=function(r,s,o){var a=zt.delayedCall(0,s||Yo,o);return a.data="isPause",this._hasPause=1,xi(this,a,Wn(this,r))},t.removePause=function(r){var s=this._first;for(r=Wn(this,r);s;)s._start===r&&s.data==="isPause"&&wr(s),s=s._next},t.killTweensOf=function(r,s,o){for(var a=this.getTweensOf(r,o),l=a.length;l--;)ur!==a[l]&&a[l].kill(r,s);return this},t.getTweensOf=function(r,s){for(var o=[],a=Yn(r),l=this._first,c=qi(s),u;l;)l instanceof zt?aT(l._targets,a)&&(c?(!ur||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(r,s){s=s||{};var o=this,a=Wn(o,r),l=s,c=l.startAt,u=l.onStart,f=l.onStartParams,d=l.immediateRender,h,_=zt.to(o,jn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||vt,onStart:function(){if(o.pause(),!h){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());_._dur!==p&&ao(_,p,0,1).render(_._time,!0,!0),h=1}u&&u.apply(_,f||[])}},s));return d?_.render(0):_},t.tweenFromTo=function(r,s,o){return this.tweenTo(s,jn({startAt:{time:Wn(this,r)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(r){return r===void 0&&(r=this._time),vp(this,Wn(this,r))},t.previousLabel=function(r){return r===void 0&&(r=this._time),vp(this,Wn(this,r),1)},t.currentLabel=function(r){return arguments.length?this.seek(r,!0):this.previousLabel(this._time+vt)},t.shiftChildren=function(r,s,o){o===void 0&&(o=0);for(var a=this._first,l=this.labels,c;a;)a._start>=o&&(a._start+=r,a._end+=r),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=r);return is(this)},t.invalidate=function(r){var s=this._first;for(this._lock=0;s;)s.invalidate(r),s=s._next;return n.prototype.invalidate.call(this,r)},t.clear=function(r){r===void 0&&(r=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),r&&(this.labels={}),is(this)},t.totalDuration=function(r){var s=0,o=this,a=o._last,l=qn,c,u,f;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-r:r));if(o._dirty){for(f=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,xi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!f&&!o._dp||f&&f.smoothChildTiming)&&(o._start+=u/o._ts,o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;ao(o,o===At&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(r){if(At._ts&&(y_(At,Cl(r,At)),v_=Un.frame),Un.frame>=pp){pp+=Bn.autoSleep||120;var s=At._first;if((!s||!s._ts)&&Bn.autoSleep&&Un._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||Un.sleep()}}},e}(Zo);jn(fn.prototype,{_lock:0,_hasPause:0,_forcing:0});var PT=function(e,t,i,r,s,o,a){var l=new Sn(this._pt,e,t,0,1,Y_,null,s),c=0,u=0,f,d,h,_,g,p,m,S;for(l.b=i,l.e=r,i+="",r+="",(m=~r.indexOf("random("))&&(r=Ko(r)),o&&(S=[i,r],o(S,e,t),i=S[0],r=S[1]),d=i.match($c)||[];f=$c.exec(r);)_=f[0],g=r.substring(c,f.index),h?h=(h+1)%5:g.substr(-5)==="rgba("&&(h=1),_!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:g||u===1?g:",",s:p,c:_.charAt(1)==="="?Ys(p,_)-p:parseFloat(_)-p,m:h&&h<4?Math.round:0},c=$c.lastIndex);return l.c=c<r.length?r.substring(c,r.length):"",l.fp=a,(h_.test(r)||m)&&(l.e=0),this._pt=l,l},hd=function(e,t,i,r,s,o,a,l,c,u){It(r)&&(r=r(s||0,e,o));var f=e[t],d=i!=="get"?i:It(f)?c?e[t.indexOf("set")||!It(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():f,h=It(f)?c?NT:X_:md,_;if(Kt(r)&&(~r.indexOf("random(")&&(r=Ko(r)),r.charAt(1)==="="&&(_=Ys(d,r)+(rn(d)||0),(_||_===0)&&(r=_))),!u||d!==r||gf)return!isNaN(d*r)&&r!==""?(_=new Sn(this._pt,e,t,+d||0,r-(d||0),typeof f=="boolean"?OT:q_,0,h),c&&(_.fp=c),a&&_.modifier(a,this,e),this._pt=_):(!f&&!(t in e)&&cd(t,r),PT.call(this,e,t,d,r,h,l||Bn.stringFilter,c))},LT=function(e,t,i,r,s){if(It(e)&&(e=ko(e,s,t,i,r)),!Ai(e)||e.style&&e.nodeType||an(e)||f_(e))return Kt(e)?ko(e,s,t,i,r):e;var o={},a;for(a in e)o[a]=ko(e[a],s,t,i,r);return o},G_=function(e,t,i,r,s,o){var a,l,c,u;if(In[e]&&(a=new In[e]).init(s,a.rawVars?t[e]:LT(t[e],r,s,o,i),i,r,o)!==!1&&(i._pt=l=new Sn(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==Bs))for(c=i._ptLookup[i._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ur,gf,pd=function n(e,t,i){var r=e.vars,s=r.ease,o=r.startAt,a=r.immediateRender,l=r.lazy,c=r.onUpdate,u=r.runBackwards,f=r.yoyoEase,d=r.keyframes,h=r.autoRevert,_=e._dur,g=e._startAt,p=e._targets,m=e.parent,S=m&&m.data==="nested"?m.vars.targets:p,x=e._overwrite==="auto"&&!sd,T=e.timeline,L,A,E,P,y,b,U,X,H,Z,ae,j,ne;if(T&&(!d||!s)&&(s="none"),e._ease=rs(s,so.ease),e._yEase=f?B_(rs(f===!0?s:f,so.ease)):0,f&&e._yoyo&&!e._repeat&&(f=e._yEase,e._yEase=e._ease,e._ease=f),e._from=!T&&!!r.runBackwards,!T||d&&!r.stagger){if(X=p[0]?ns(p[0]).harness:0,j=X&&r[X.prop],L=Al(r,ud),g&&(g._zTime<0&&g.progress(1),t<0&&u&&a&&!h?g.render(-1,!0):g.revert(u&&_?ul:sT),g._lazy=0),o){if(wr(e._startAt=zt.set(p,jn({data:"isStart",overwrite:!1,parent:m,immediateRender:!0,lazy:!g&&xn(l),startAt:null,delay:0,onUpdate:c&&function(){return On(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(on||!a&&!h)&&e._startAt.revert(ul),a&&_&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(u&&_&&!g){if(t&&(a=!1),E=jn({overwrite:!1,data:"isFromStart",lazy:a&&!g&&xn(l),immediateRender:a,stagger:0,parent:m},L),j&&(E[X.prop]=j),wr(e._startAt=zt.set(p,E)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(on?e._startAt.revert(ul):e._startAt.render(-1,!0)),e._zTime=t,!a)n(e._startAt,vt,vt);else if(!t)return}for(e._pt=e._ptCache=0,l=_&&xn(l)||l&&!_,A=0;A<p.length;A++){if(y=p[A],U=y._gsap||dd(p)[A]._gsap,e._ptLookup[A]=Z={},uf[U.id]&&_r.length&&Tl(),ae=S===p?A:S.indexOf(y),X&&(H=new X).init(y,j||L,e,ae,S)!==!1&&(e._pt=P=new Sn(e._pt,y,H.name,0,1,H.render,H,0,H.priority),H._props.forEach(function($){Z[$]=P}),H.priority&&(b=1)),!X||j)for(E in L)In[E]&&(H=G_(E,L,e,ae,y,S))?H.priority&&(b=1):Z[E]=P=hd.call(e,y,E,"get",L[E],ae,S,0,r.stringFilter);e._op&&e._op[A]&&e.kill(y,e._op[A]),x&&e._pt&&(ur=e,At.killTweensOf(y,Z,e.globalTime(t)),ne=!e.parent,ur=0),e._pt&&l&&(uf[U.id]=1)}b&&K_(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!ne,d&&t<=0&&T.render(qn,!0,!0)},IT=function(e,t,i,r,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,f,d,h;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,h=e._targets.length;h--;){if(u=d[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return gf=1,e.vars[t]="+=0",pd(e,a),gf=0,l?qo(t+" not eligible for reset"):1;c.push(u)}for(h=c.length;h--;)f=c[h],u=f._pt||f,u.s=(r||r===0)&&!s?r:u.s+(r||0)+o*u.c,u.c=i-u.s,f.e&&(f.e=Ut(i)+rn(f.e)),f.b&&(f.b=u.s+rn(f.b))},DT=function(e,t){var i=e[0]?ns(e[0]).harness:0,r=i&&i.aliases,s,o,a,l;if(!r)return t;s=us({},t);for(o in r)if(o in s)for(l=r[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},UT=function(e,t,i,r){var s=t.ease||r||"power1.inOut",o,a;if(an(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ko=function(e,t,i,r,s){return It(e)?e.call(t,i,r,s):Kt(e)&&~e.indexOf("random(")?Ko(e):e},W_=fd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",$_={};yn(W_+",id,stagger,delay,duration,paused,scrollTrigger",function(n){return $_[n]=1});var zt=function(n){c_(e,n);function e(i,r,s,o){var a;typeof r=="number"&&(s.duration=r,r=s,s=null),a=n.call(this,o?r:Fo(r))||this;var l=a.vars,c=l.duration,u=l.delay,f=l.immediateRender,d=l.stagger,h=l.overwrite,_=l.keyframes,g=l.defaults,p=l.scrollTrigger,m=l.yoyoEase,S=r.parent||At,x=(an(i)||f_(i)?qi(i[0]):"length"in r)?[i]:Yn(i),T,L,A,E,P,y,b,U;if(a._targets=x.length?dd(x):qo("GSAP target "+i+" not found. https://gsap.com",!Bn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,_||d||qa(c)||qa(u)){if(r=a.vars,T=a.timeline=new fn({data:"nested",defaults:g||{},targets:S&&S.data==="nested"?S.vars.targets:x}),T.kill(),T.parent=T._dp=ki(a),T._start=0,d||qa(c)||qa(u)){if(E=x.length,b=d&&R_(d),Ai(d))for(P in d)~W_.indexOf(P)&&(U||(U={}),U[P]=d[P]);for(L=0;L<E;L++)A=Al(r,$_),A.stagger=0,m&&(A.yoyoEase=m),U&&us(A,U),y=x[L],A.duration=+ko(c,ki(a),L,y,x),A.delay=(+ko(u,ki(a),L,y,x)||0)-a._delay,!d&&E===1&&A.delay&&(a._delay=u=A.delay,a._start+=u,A.delay=0),T.to(y,A,b?b(L,y,x):0),T._ease=st.none;T.duration()?c=u=0:a.timeline=0}else if(_){Fo(jn(T.vars.defaults,{ease:"none"})),T._ease=rs(_.ease||r.ease||"none");var X=0,H,Z,ae;if(an(_))_.forEach(function(j){return T.to(x,j,">")}),T.duration();else{A={};for(P in _)P==="ease"||P==="easeEach"||UT(P,_[P],A,_.easeEach);for(P in A)for(H=A[P].sort(function(j,ne){return j.t-ne.t}),X=0,L=0;L<H.length;L++)Z=H[L],ae={ease:Z.e,duration:(Z.t-(L?H[L-1].t:0))/100*c},ae[P]=Z.v,T.to(x,ae,X),X+=ae.duration;T.duration()<c&&T.to({},{duration:c-T.duration()})}}c||a.duration(c=T.duration())}else a.timeline=0;return h===!0&&!sd&&(ur=ki(a),At.killTweensOf(x),ur=0),xi(S,ki(a),s),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(f||!c&&!_&&a._start===qt(S._time)&&xn(f)&&fT(ki(a))&&S.data!=="nested")&&(a._tTime=-vt,a.render(Math.max(0,-u)||0)),p&&E_(ki(a),p),a}var t=e.prototype;return t.render=function(r,s,o){var a=this._time,l=this._tDur,c=this._dur,u=r<0,f=r>l-vt&&!u?l:r<vt?0:r,d,h,_,g,p,m,S,x,T;if(!c)hT(this,r,s,o);else if(f!==this._tTime||!r||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u){if(d=f,x=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(g*100+r,s,o);if(d=qt(f%g),f===l?(_=this._repeat,d=c):(_=~~(f/g),_&&_===qt(f/g)&&(d=c,_--),d>c&&(d=c)),m=this._yoyo&&_&1,m&&(T=this._yEase,d=c-d),p=oo(this._tTime,g),d===a&&!o&&this._initted&&_===p)return this._tTime=f,this;_!==p&&(x&&this._yEase&&z_(x,m),this.vars.repeatRefresh&&!m&&!this._lock&&this._time!==g&&this._initted&&(this._lock=o=1,this.render(qt(g*_),!0).invalidate()._lock=0))}if(!this._initted){if(T_(this,u?r:d,o,s,f))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&_!==p))return this;if(c!==this._dur)return this.render(r,s,o)}if(this._tTime=f,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),this.ratio=S=(T||this._ease)(d/c),this._from&&(this.ratio=S=1-S),d&&!a&&!s&&!_&&(On(this,"onStart"),this._tTime!==f))return this;for(h=this._pt;h;)h.r(S,h.d),h=h._next;x&&x.render(r<0?r:x._dur*x._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=r),this._onUpdate&&!s&&(u&&ff(this,r,s,o),On(this,"onUpdate")),this._repeat&&_!==p&&this.vars.onRepeat&&!s&&this.parent&&On(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(u&&!this._onUpdate&&ff(this,r,!0,!0),(r||!c)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&wr(this,1),!s&&!(u&&!a)&&(f||a||m)&&(On(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(r){return(!r||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(r),n.prototype.invalidate.call(this,r)},t.resetTo=function(r,s,o,a,l){jo||Un.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||pd(this,c),u=this._ease(c/this._dur),IT(this,r,s,o,a,u,c,l)?this.resetTo(r,s,o,a,1):(ic(this,0),this.parent||M_(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(r,s){if(s===void 0&&(s="all"),!r&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?To(this):this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(r,s,ur&&ur.vars.overwrite!==!0)._first||To(this),this.parent&&o!==this.timeline.totalDuration()&&ao(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=r?Yn(r):a,c=this._ptLookup,u=this._pt,f,d,h,_,g,p,m;if((!s||s==="all")&&cT(a,l))return s==="all"&&(this._pt=0),To(this);for(f=this._op=this._op||[],s!=="all"&&(Kt(s)&&(g={},yn(s,function(S){return g[S]=1}),s=g),s=DT(a,s)),m=a.length;m--;)if(~l.indexOf(a[m])){d=c[m],s==="all"?(f[m]=s,_=d,h={}):(h=f[m]=f[m]||{},_=s);for(g in _)p=d&&d[g],p&&((!("kill"in p.d)||p.d.kill(g)===!0)&&tc(this,p,"_pt"),delete d[g]),h!=="all"&&(h[g]=1)}return this._initted&&!this._pt&&u&&To(this),this},e.to=function(r,s){return new e(r,s,arguments[2])},e.from=function(r,s){return Oo(1,arguments)},e.delayedCall=function(r,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:r,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(r,s,o){return Oo(2,arguments)},e.set=function(r,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(r,s)},e.killTweensOf=function(r,s,o){return At.killTweensOf(r,s,o)},e}(Zo);jn(zt.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});yn("staggerTo,staggerFrom,staggerFromTo",function(n){zt[n]=function(){var e=new fn,t=hf.call(arguments,0);return t.splice(n==="staggerFromTo"?5:4,0,0),e[n].apply(e,t)}});var md=function(e,t,i){return e[t]=i},X_=function(e,t,i){return e[t](i)},NT=function(e,t,i,r){return e[t](r.fp,i)},FT=function(e,t,i){return e.setAttribute(t,i)},gd=function(e,t){return It(e[t])?X_:od(e[t])&&e.setAttribute?FT:md},q_=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},OT=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Y_=function(e,t){var i=t._pt,r="";if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;i;)r=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+r,i=i._next;r+=t.c}t.set(t.t,t.p,r,t)},_d=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},kT=function(e,t,i,r){for(var s=this._pt,o;s;)o=s._next,s.p===r&&s.modifier(e,t,i),s=o},BT=function(e){for(var t=this._pt,i,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?tc(this,t,"_pt"):t.dep||(i=1),t=r;return!i},zT=function(e,t,i,r){r.mSet(e,t,r.m.call(r.tween,i,r.mt),r)},K_=function(e){for(var t=e._pt,i,r,s,o;t;){for(i=t._next,r=s;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:o)?t._prev._next=t:s=t,(t._next=r)?r._prev=t:o=t,t=i}e._pt=s},Sn=function(){function n(t,i,r,s,o,a,l,c,u){this.t=i,this.s=s,this.c=o,this.p=r,this.r=a||q_,this.d=l||this,this.set=c||md,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=n.prototype;return e.modifier=function(i,r,s){this.mSet=this.mSet||this.set,this.set=zT,this.m=i,this.mt=s,this.tween=r},n}();yn(fd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",function(n){return ud[n]=1});zn.TweenMax=zn.TweenLite=zt;zn.TimelineLite=zn.TimelineMax=fn;At=new fn({sortChildren:!1,defaults:so,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Bn.stringFilter=k_;var ss=[],dl={},VT=[],yp=0,HT=0,jc=function(e){return(dl[e]||VT).map(function(t){return t()})},_f=function(){var e=Date.now(),t=[];e-yp>2&&(jc("matchMediaInit"),ss.forEach(function(i){var r=i.queries,s=i.conditions,o,a,l,c;for(a in r)o=pi.matchMedia(r[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),jc("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(r){return i.add(null,r)})}),yp=e,jc("matchMedia"))},j_=function(){function n(t,i){this.selector=i&&pf(i),this.data=[],this._r=[],this.isReverted=!1,this.id=HT++,t&&this.add(t)}var e=n.prototype;return e.add=function(i,r,s){It(i)&&(s=r,r=i,i=It);var o=this,a=function(){var c=Mt,u=o.selector,f;return c&&c!==o&&c.data.push(o),s&&(o.selector=pf(s)),Mt=o,f=r.apply(o,arguments),It(f)&&o._r.push(f),Mt=c,o.selector=u,o.isReverted=!1,f};return o.last=a,i===It?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var r=Mt;Mt=null,i(this),Mt=r},e.getTweens=function(){var i=[];return this.data.forEach(function(r){return r instanceof n?i.push.apply(i,r.getTweens()):r instanceof zt&&!(r.parent&&r.parent.data==="nested")&&i.push(r)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,r){var s=this;if(i?function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,f){return f.g-u.g||-1/0}).forEach(function(u){return u.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof fn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof zt)&&c.revert&&c.revert(i);s._r.forEach(function(u){return u(i,s)}),s.isReverted=!0}():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),r)for(var o=ss.length;o--;)ss[o].id===this.id&&ss.splice(o,1)},e.revert=function(i){this.kill(i||{})},n}(),GT=function(){function n(t){this.contexts=[],this.scope=t,Mt&&Mt.data.push(this)}var e=n.prototype;return e.add=function(i,r,s){Ai(i)||(i={matches:i});var o=new j_(0,s||this.scope),a=o.conditions={},l,c,u;Mt&&!o.selector&&(o.selector=Mt.selector),this.contexts.push(o),r=o.add("onMatch",r),o.queries=i;for(c in i)c==="all"?u=1:(l=pi.matchMedia(i[c]),l&&(ss.indexOf(o)<0&&ss.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(_f):l.addEventListener("change",_f)));return u&&r(o,function(f){return o.add(null,f)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(r){return r.kill(i,!0)})},n}(),Rl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(r){return N_(r)})},timeline:function(e){return new fn(e)},getTweensOf:function(e,t){return At.getTweensOf(e,t)},getProperty:function(e,t,i,r){Kt(e)&&(e=Yn(e)[0]);var s=ns(e||{}).get,o=i?b_:S_;return i==="native"&&(i=""),e&&(t?o((In[t]&&In[t].get||s)(e,t,i,r)):function(a,l,c){return o((In[a]&&In[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Yn(e),e.length>1){var r=e.map(function(u){return En.quickSetter(u,t,i)}),s=r.length;return function(u){for(var f=s;f--;)r[f](u)}}e=e[0]||{};var o=In[t],a=ns(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var f=new o;Bs._pt=0,f.init(e,i?u+i:u,Bs,0,[e]),f.render(1,f),Bs._pt&&_d(1,Bs)}:a.set(e,l);return o?c:function(u){return c(e,l,i?u+i:u,a,1)}},quickTo:function(e,t,i){var r,s=En.to(e,us((r={},r[t]="+=0.1",r.paused=!0,r),i||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return At.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=rs(e.ease,so.ease)),mp(so,e||{})},config:function(e){return mp(Bn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,r=e.plugins,s=e.defaults,o=e.extendTimeline;(r||"").split(",").forEach(function(a){return a&&!In[a]&&!zn[a]&&qo(t+" effect requires "+a+" plugin.")}),Xc[t]=function(a,l,c){return i(Yn(a),jn(l||{},s),c)},o&&(fn.prototype[t]=function(a,l,c){return this.add(Xc[t](a,Ai(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){st[e]=rs(t)},parseEase:function(e,t){return arguments.length?rs(e,t):st},getById:function(e){return At.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new fn(e),r,s;for(i.smoothChildTiming=xn(e.smoothChildTiming),At.remove(i),i._dp=0,i._time=i._tTime=At._time,r=At._first;r;)s=r._next,(t||!(!r._dur&&r instanceof zt&&r.vars.onComplete===r._targets[0]))&&xi(i,r,r._start-r._delay),r=s;return xi(At,i,0),i},context:function(e,t){return e?new j_(e,t):Mt},matchMedia:function(e){return new GT(e)},matchMediaRefresh:function(){return ss.forEach(function(e){var t=e.conditions,i,r;for(r in t)t[r]&&(t[r]=!1,i=1);i&&e.revert()})||_f()},addEventListener:function(e,t){var i=dl[e]||(dl[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=dl[e],r=i&&i.indexOf(t);r>=0&&i.splice(r,1)},utils:{wrap:ST,wrapYoyo:bT,distribute:R_,random:L_,snap:P_,normalize:yT,getUnit:rn,clamp:gT,splitColor:F_,toArray:Yn,selector:pf,mapRange:D_,pipe:vT,unitize:xT,interpolate:MT,shuffle:C_},install:g_,effects:Xc,ticker:Un,updateRoot:fn.updateRoot,plugins:In,globalTimeline:At,core:{PropTween:Sn,globals:__,Tween:zt,Timeline:fn,Animation:Zo,getCache:ns,_removeLinkedListItem:tc,reverting:function(){return on},context:function(e){return e&&Mt&&(Mt.data.push(e),e._ctx=Mt),Mt},suppressOverwrites:function(e){return sd=e}}};yn("to,from,fromTo,delayedCall,set,killTweensOf",function(n){return Rl[n]=zt[n]});Un.add(fn.updateRoot);Bs=Rl.to({},{duration:0});var WT=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},$T=function(e,t){var i=e._targets,r,s,o;for(r in t)for(s=i.length;s--;)o=e._ptLookup[s][r],o&&(o=o.d)&&(o._pt&&(o=WT(o,r)),o&&o.modifier&&o.modifier(t[r],e,i[s],r))},Zc=function(e,t){return{name:e,rawVars:1,init:function(r,s,o){o._onInit=function(a){var l,c;if(Kt(s)&&(l={},yn(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}$T(a,s)}}}},En=Rl.registerPlugin({name:"attr",init:function(e,t,i,r,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],r,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)on?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Zc("roundProps",mf),Zc("modifiers"),Zc("snap",P_))||Rl;zt.version=fn.version=En.version="3.12.5";m_=1;ad()&&lo();st.Power0;st.Power1;st.Power2;st.Power3;st.Power4;st.Linear;st.Quad;st.Cubic;st.Quart;st.Quint;st.Strong;st.Elastic;st.Back;st.SteppedEase;st.Bounce;st.Sine;st.Expo;st.Circ;/*!
 * CSSPlugin 3.12.5
 * https://gsap.com
 *
 * Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
*/var Sp,fr,Ks,vd,Jr,bp,xd,XT=function(){return typeof window<"u"},Yi={},Wr=180/Math.PI,js=Math.PI/180,Fs=Math.atan2,Mp=1e8,yd=/([A-Z])/g,qT=/(left|right|width|margin|padding|x)/i,YT=/[\s,\(]\S/,yi={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},vf=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},KT=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},jT=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},ZT=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},Z_=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},J_=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},JT=function(e,t,i){return e.style[t]=i},QT=function(e,t,i){return e.style.setProperty(t,i)},eA=function(e,t,i){return e._gsap[t]=i},tA=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},nA=function(e,t,i,r,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},iA=function(e,t,i,r,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Ct="transform",bn=Ct+"Origin",rA=function n(e,t){var i=this,r=this.target,s=r.style,o=r._gsap;if(e in Yi&&s){if(this.tfm=this.tfm||{},e!=="transform")e=yi[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Bi(r,a)}):this.tfm[e]=o.x?o[e]:Bi(r,e),e===bn&&(this.tfm.zOrigin=o.zOrigin);else return yi.transform.split(",").forEach(function(a){return n.call(i,a,t)});if(this.props.indexOf(Ct)>=0)return;o.svg&&(this.svgo=r.getAttribute("data-svg-origin"),this.props.push(bn,t,"")),e=Ct}(s||t)&&this.props.push(e,t,s[e])},Q_=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},sA=function(){var e=this.props,t=this.target,i=t.style,r=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(yd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)r[o]=this.tfm[o];r.svg&&(r.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=xd(),(!s||!s.isStart)&&!i[Ct]&&(Q_(i),r.zOrigin&&i[bn]&&(i[bn]+=" "+r.zOrigin+"px",r.zOrigin=0,r.renderTransform()),r.uncache=1)}},e0=function(e,t){var i={target:e,props:[],revert:sA,save:rA};return e._gsap||En.core.getCache(e),t&&t.split(",").forEach(function(r){return i.save(r)}),i},t0,xf=function(e,t){var i=fr.createElementNS?fr.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):fr.createElement(e);return i&&i.style?i:fr.createElement(e)},wi=function n(e,t,i){var r=getComputedStyle(e);return r[t]||r.getPropertyValue(t.replace(yd,"-$1").toLowerCase())||r.getPropertyValue(t)||!i&&n(e,co(t)||t,1)||""},wp="O,Moz,ms,Ms,Webkit".split(","),co=function(e,t,i){var r=t||Jr,s=r.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(wp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?wp[o]:"")+e},yf=function(){XT()&&window.document&&(Sp=window,fr=Sp.document,Ks=fr.documentElement,Jr=xf("div")||{style:{}},xf("div"),Ct=co(Ct),bn=Ct+"Origin",Jr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",t0=!!co("perspective"),xd=En.core.reverting,vd=1)},Jc=function n(e){var t=xf("svg",this.ownerSVGElement&&this.ownerSVGElement.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=this.parentNode,r=this.nextSibling,s=this.style.cssText,o;if(Ks.appendChild(t),t.appendChild(this),this.style.display="block",e)try{o=this.getBBox(),this._gsapBBox=this.getBBox,this.getBBox=n}catch{}else this._gsapBBox&&(o=this._gsapBBox());return i&&(r?i.insertBefore(this,r):i.appendChild(this)),Ks.removeChild(t),this.style.cssText=s,o},Ep=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},n0=function(e){var t;try{t=e.getBBox()}catch{t=Jc.call(e,!0)}return t&&(t.width||t.height)||e.getBBox===Jc||(t=Jc.call(e,!0)),t&&!t.width&&!t.x&&!t.y?{x:+Ep(e,["x","cx","x1"])||0,y:+Ep(e,["y","cy","y1"])||0,width:0,height:0}:t},i0=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&n0(e))},fs=function(e,t){if(t){var i=e.style,r;t in Yi&&t!==bn&&(t=Ct),i.removeProperty?(r=t.substr(0,2),(r==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(r==="--"?t:t.replace(yd,"-$1").toLowerCase())):i.removeAttribute(t)}},dr=function(e,t,i,r,s,o){var a=new Sn(e._pt,t,i,0,1,o?J_:Z_);return e._pt=a,a.b=r,a.e=s,e._props.push(i),a},Tp={deg:1,rad:1,turn:1},oA={grid:1,flex:1},Er=function n(e,t,i,r){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Jr.style,l=qT.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),f=100,d=r==="px",h=r==="%",_,g,p,m;if(r===o||!s||Tp[r]||Tp[o])return s;if(o!=="px"&&!d&&(s=n(e,t,i,"px")),m=e.getCTM&&i0(e),(h||o==="%")&&(Yi[t]||~t.indexOf("adius")))return _=m?e.getBBox()[l?"width":"height"]:e[u],Ut(h?s/_*f:s/100*_);if(a[l?"width":"height"]=f+(d?o:r),g=~t.indexOf("adius")||r==="em"&&e.appendChild&&!c?e:e.parentNode,m&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===fr||!g.appendChild)&&(g=fr.body),p=g._gsap,p&&h&&p.width&&l&&p.time===Un.time&&!p.uncache)return Ut(s/p.width*f);if(h&&(t==="height"||t==="width")){var S=e.style[t];e.style[t]=f+r,_=e[u],S?e.style[t]=S:fs(e,t)}else(h||o==="%")&&!oA[wi(g,"display")]&&(a.position=wi(e,"position")),g===e&&(a.position="static"),g.appendChild(Jr),_=Jr[u],g.removeChild(Jr),a.position="absolute";return l&&h&&(p=ns(g),p.time=Un.time,p.width=g[u]),Ut(d?_*s/f:_&&s?f/_*s:0)},Bi=function(e,t,i,r){var s;return vd||yf(),t in yi&&t!=="transform"&&(t=yi[t],~t.indexOf(",")&&(t=t.split(",")[0])),Yi[t]&&t!=="transform"?(s=Qo(e,r),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Ll(wi(e,bn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||r||~(s+"").indexOf("calc("))&&(s=Pl[t]&&Pl[t](e,t,i)||wi(e,t)||x_(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?Er(e,t,s,i)+i:s},aA=function(e,t,i,r){if(!i||i==="none"){var s=co(t,e,1),o=s&&wi(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=wi(e,"borderTopColor"))}var a=new Sn(this._pt,e.style,t,0,1,Y_),l=0,c=0,u,f,d,h,_,g,p,m,S,x,T,L;if(a.b=i,a.e=r,i+="",r+="",r==="auto"&&(g=e.style[t],e.style[t]=r,r=wi(e,t)||r,g?e.style[t]=g:fs(e,t)),u=[i,r],k_(u),i=u[0],r=u[1],d=i.match(ks)||[],L=r.match(ks)||[],L.length){for(;f=ks.exec(r);)p=f[0],S=r.substring(l,f.index),_?_=(_+1)%5:(S.substr(-5)==="rgba("||S.substr(-5)==="hsla(")&&(_=1),p!==(g=d[c++]||"")&&(h=parseFloat(g)||0,T=g.substr((h+"").length),p.charAt(1)==="="&&(p=Ys(h,p)+T),m=parseFloat(p),x=p.substr((m+"").length),l=ks.lastIndex-x.length,x||(x=x||Bn.units[t]||T,l===r.length&&(r+=x,a.e+=x)),T!==x&&(h=Er(e,t,g,x)||0),a._pt={_next:a._pt,p:S||c===1?S:",",s:h,c:m-h,m:_&&_<4||t==="zIndex"?Math.round:0});a.c=l<r.length?r.substring(l,r.length):""}else a.r=t==="display"&&r==="none"?J_:Z_;return h_.test(r)&&(a.e=0),this._pt=a,a},Ap={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},lA=function(e){var t=e.split(" "),i=t[0],r=t[1]||"50%";return(i==="top"||i==="bottom"||r==="left"||r==="right")&&(e=i,i=r,r=e),t[0]=Ap[i]||i,t[1]=Ap[r]||r,t.join(" ")},cA=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,r=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)r.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Yi[a]&&(l=1,a=a==="transformOrigin"?bn:Ct),fs(i,a);l&&(fs(i,Ct),o&&(o.svg&&i.removeAttribute("transform"),Qo(i,1),o.uncache=1,Q_(r)))}},Pl={clearProps:function(e,t,i,r,s){if(s.data!=="isFromStart"){var o=e._pt=new Sn(e._pt,t,i,0,0,cA);return o.u=r,o.pr=-10,o.tween=s,e._props.push(i),1}}},Jo=[1,0,0,1,0,0],r0={},s0=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},Cp=function(e){var t=wi(e,Ct);return s0(t)?Jo:t.substr(7).match(d_).map(Ut)},Sd=function(e,t){var i=e._gsap||ns(e),r=e.style,s=Cp(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Jo:s):(s===Jo&&!e.offsetParent&&e!==Ks&&!i.svg&&(l=r.display,r.display="block",o=e.parentNode,(!o||!e.offsetParent)&&(c=1,a=e.nextElementSibling,Ks.appendChild(e)),s=Cp(e),l?r.display=l:fs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Ks.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},Sf=function(e,t,i,r,s,o){var a=e._gsap,l=s||Sd(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,f=a.xOffset||0,d=a.yOffset||0,h=l[0],_=l[1],g=l[2],p=l[3],m=l[4],S=l[5],x=t.split(" "),T=parseFloat(x[0])||0,L=parseFloat(x[1])||0,A,E,P,y;i?l!==Jo&&(E=h*p-_*g)&&(P=T*(p/E)+L*(-g/E)+(g*S-p*m)/E,y=T*(-_/E)+L*(h/E)-(h*S-_*m)/E,T=P,L=y):(A=n0(e),T=A.x+(~x[0].indexOf("%")?T/100*A.width:T),L=A.y+(~(x[1]||x[0]).indexOf("%")?L/100*A.height:L)),r||r!==!1&&a.smooth?(m=T-c,S=L-u,a.xOffset=f+(m*h+S*g)-m,a.yOffset=d+(m*_+S*p)-S):a.xOffset=a.yOffset=0,a.xOrigin=T,a.yOrigin=L,a.smooth=!!r,a.origin=t,a.originIsAbsolute=!!i,e.style[bn]="0px 0px",o&&(dr(o,a,"xOrigin",c,T),dr(o,a,"yOrigin",u,L),dr(o,a,"xOffset",f,a.xOffset),dr(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",T+" "+L)},Qo=function(e,t){var i=e._gsap||new H_(e);if("x"in i&&!t&&!i.uncache)return i;var r=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=wi(e,bn)||"0",u,f,d,h,_,g,p,m,S,x,T,L,A,E,P,y,b,U,X,H,Z,ae,j,ne,$,Se,ye,_e,De,je,ee,fe;return u=f=d=g=p=m=S=x=T=0,h=_=1,i.svg=!!(e.getCTM&&i0(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(r[Ct]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ct]!=="none"?l[Ct]:"")),r.scale=r.rotate=r.translate="none"),E=Sd(e,i.svg),i.svg&&(i.uncache?($=e.getBBox(),c=i.xOrigin-$.x+"px "+(i.yOrigin-$.y)+"px",ne=""):ne=!t&&e.getAttribute("data-svg-origin"),Sf(e,ne||c,!!ne||i.originIsAbsolute,i.smooth!==!1,E)),L=i.xOrigin||0,A=i.yOrigin||0,E!==Jo&&(U=E[0],X=E[1],H=E[2],Z=E[3],u=ae=E[4],f=j=E[5],E.length===6?(h=Math.sqrt(U*U+X*X),_=Math.sqrt(Z*Z+H*H),g=U||X?Fs(X,U)*Wr:0,S=H||Z?Fs(H,Z)*Wr+g:0,S&&(_*=Math.abs(Math.cos(S*js))),i.svg&&(u-=L-(L*U+A*H),f-=A-(L*X+A*Z))):(fe=E[6],je=E[7],ye=E[8],_e=E[9],De=E[10],ee=E[11],u=E[12],f=E[13],d=E[14],P=Fs(fe,De),p=P*Wr,P&&(y=Math.cos(-P),b=Math.sin(-P),ne=ae*y+ye*b,$=j*y+_e*b,Se=fe*y+De*b,ye=ae*-b+ye*y,_e=j*-b+_e*y,De=fe*-b+De*y,ee=je*-b+ee*y,ae=ne,j=$,fe=Se),P=Fs(-H,De),m=P*Wr,P&&(y=Math.cos(-P),b=Math.sin(-P),ne=U*y-ye*b,$=X*y-_e*b,Se=H*y-De*b,ee=Z*b+ee*y,U=ne,X=$,H=Se),P=Fs(X,U),g=P*Wr,P&&(y=Math.cos(P),b=Math.sin(P),ne=U*y+X*b,$=ae*y+j*b,X=X*y-U*b,j=j*y-ae*b,U=ne,ae=$),p&&Math.abs(p)+Math.abs(g)>359.9&&(p=g=0,m=180-m),h=Ut(Math.sqrt(U*U+X*X+H*H)),_=Ut(Math.sqrt(j*j+fe*fe)),P=Fs(ae,j),S=Math.abs(P)>2e-4?P*Wr:0,T=ee?1/(ee<0?-ee:ee):0),i.svg&&(ne=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!s0(wi(e,Ct)),ne&&e.setAttribute("transform",ne))),Math.abs(S)>90&&Math.abs(S)<270&&(s?(h*=-1,S+=g<=0?180:-180,g+=g<=0?180:-180):(_*=-1,S+=S<=0?180:-180)),t=t||i.uncache,i.x=u-((i.xPercent=u&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=f-((i.yPercent=f&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-f)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=d+o,i.scaleX=Ut(h),i.scaleY=Ut(_),i.rotation=Ut(g)+a,i.rotationX=Ut(p)+a,i.rotationY=Ut(m)+a,i.skewX=S+a,i.skewY=x+a,i.transformPerspective=T+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(r[bn]=Ll(c)),i.xOffset=i.yOffset=0,i.force3D=Bn.force3D,i.renderTransform=i.svg?fA:t0?o0:uA,i.uncache=0,i},Ll=function(e){return(e=e.split(" "))[0]+" "+e[1]},Qc=function(e,t,i){var r=rn(t);return Ut(parseFloat(t)+parseFloat(Er(e,"x",i+"px",r)))+r},uA=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,o0(e,t)},Br="0deg",So="0px",zr=") ",o0=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,u=i.rotationY,f=i.rotationX,d=i.skewX,h=i.skewY,_=i.scaleX,g=i.scaleY,p=i.transformPerspective,m=i.force3D,S=i.target,x=i.zOrigin,T="",L=m==="auto"&&e&&e!==1||m===!0;if(x&&(f!==Br||u!==Br)){var A=parseFloat(u)*js,E=Math.sin(A),P=Math.cos(A),y;A=parseFloat(f)*js,y=Math.cos(A),o=Qc(S,o,E*y*-x),a=Qc(S,a,-Math.sin(A)*-x),l=Qc(S,l,P*y*-x+x)}p!==So&&(T+="perspective("+p+zr),(r||s)&&(T+="translate("+r+"%, "+s+"%) "),(L||o!==So||a!==So||l!==So)&&(T+=l!==So||L?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+zr),c!==Br&&(T+="rotate("+c+zr),u!==Br&&(T+="rotateY("+u+zr),f!==Br&&(T+="rotateX("+f+zr),(d!==Br||h!==Br)&&(T+="skew("+d+", "+h+zr),(_!==1||g!==1)&&(T+="scale("+_+", "+g+zr),S.style[Ct]=T||"translate(0, 0)"},fA=function(e,t){var i=t||this,r=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,u=i.skewY,f=i.scaleX,d=i.scaleY,h=i.target,_=i.xOrigin,g=i.yOrigin,p=i.xOffset,m=i.yOffset,S=i.forceCSS,x=parseFloat(o),T=parseFloat(a),L,A,E,P,y;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=js,c*=js,L=Math.cos(l)*f,A=Math.sin(l)*f,E=Math.sin(l-c)*-d,P=Math.cos(l-c)*d,c&&(u*=js,y=Math.tan(c-u),y=Math.sqrt(1+y*y),E*=y,P*=y,u&&(y=Math.tan(u),y=Math.sqrt(1+y*y),L*=y,A*=y)),L=Ut(L),A=Ut(A),E=Ut(E),P=Ut(P)):(L=f,P=d,A=E=0),(x&&!~(o+"").indexOf("px")||T&&!~(a+"").indexOf("px"))&&(x=Er(h,"x",o,"px"),T=Er(h,"y",a,"px")),(_||g||p||m)&&(x=Ut(x+_-(_*L+g*E)+p),T=Ut(T+g-(_*A+g*P)+m)),(r||s)&&(y=h.getBBox(),x=Ut(x+r/100*y.width),T=Ut(T+s/100*y.height)),y="matrix("+L+","+A+","+E+","+P+","+x+","+T+")",h.setAttribute("transform",y),S&&(h.style[Ct]=y)},dA=function(e,t,i,r,s){var o=360,a=Kt(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Wr:1),c=l-r,u=r+c+"deg",f,d;return a&&(f=s.split("_")[1],f==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),f==="cw"&&c<0?c=(c+o*Mp)%o-~~(c/o)*o:f==="ccw"&&c>0&&(c=(c-o*Mp)%o-~~(c/o)*o)),e._pt=d=new Sn(e._pt,t,i,r,c,KT),d.e=u,d.u="deg",e._props.push(i),d},Rp=function(e,t){for(var i in t)e[i]=t[i];return e},hA=function(e,t,i){var r=Rp({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,u,f,d,h,_;r.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Ct]=t,a=Qo(i,1),fs(i,Ct),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Ct],o[Ct]=t,a=Qo(i,1),o[Ct]=c);for(l in Yi)c=r[l],u=a[l],c!==u&&s.indexOf(l)<0&&(h=rn(c),_=rn(u),f=h!==_?Er(i,l,c,_):parseFloat(c),d=parseFloat(u),e._pt=new Sn(e._pt,a,l,f,d-f,vf),e._pt.u=_||0,e._props.push(l));Rp(a,r)};yn("padding,margin,Width,Radius",function(n,e){var t="Top",i="Right",r="Bottom",s="Left",o=(e<3?[t,i,r,s]:[t+s,t+i,r+i,r+s]).map(function(a){return e<2?n+a:"border"+a+n});Pl[e>1?"border"+n:n]=function(a,l,c,u,f){var d,h;if(arguments.length<4)return d=o.map(function(_){return Bi(a,_,c)}),h=d.join(" "),h.split(d[0]).length===5?d[0]:h;d=(u+"").split(" "),h={},o.forEach(function(_,g){return h[_]=d[g]=d[g]||d[(g-1)/2|0]}),a.init(l,h,f)}});var a0={name:"css",register:yf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,r,s){var o=this._props,a=e.style,l=i.vars.startAt,c,u,f,d,h,_,g,p,m,S,x,T,L,A,E,P;vd||yf(),this.styles=this.styles||e0(e),P=this.styles.props,this.tween=i;for(g in t)if(g!=="autoRound"&&(u=t[g],!(In[g]&&G_(g,t,i,r,e,s)))){if(h=typeof u,_=Pl[g],h==="function"&&(u=u.call(i,r,e,s),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Ko(u)),_)_(this,e,g,u,i)&&(E=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),u+="",vr.lastIndex=0,vr.test(c)||(p=rn(c),m=rn(u)),m?p!==m&&(c=Er(e,g,c,m)+m):p&&(u+=p),this.add(a,"setProperty",c,u,r,s,0,0,g),o.push(g),P.push(g,0,a[g]);else if(h!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(i,r,e,s):l[g],Kt(c)&&~c.indexOf("random(")&&(c=Ko(c)),rn(c+"")||c==="auto"||(c+=Bn.units[g]||rn(Bi(e,g))||""),(c+"").charAt(1)==="="&&(c=Bi(e,g))):c=Bi(e,g),d=parseFloat(c),S=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),S&&(u=u.substr(2)),f=parseFloat(u),g in yi&&(g==="autoAlpha"&&(d===1&&Bi(e,"visibility")==="hidden"&&f&&(d=0),P.push("visibility",0,a.visibility),dr(this,a,"visibility",d?"inherit":"hidden",f?"inherit":"hidden",!f)),g!=="scale"&&g!=="transform"&&(g=yi[g],~g.indexOf(",")&&(g=g.split(",")[0]))),x=g in Yi,x){if(this.styles.save(g),T||(L=e._gsap,L.renderTransform&&!t.parseTransform||Qo(e,t.parseTransform),A=t.smoothOrigin!==!1&&L.smooth,T=this._pt=new Sn(this._pt,a,Ct,0,1,L.renderTransform,L,0,-1),T.dep=1),g==="scale")this._pt=new Sn(this._pt,L,"scaleY",L.scaleY,(S?Ys(L.scaleY,S+f):f)-L.scaleY||0,vf),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){P.push(bn,0,a[bn]),u=lA(u),L.svg?Sf(e,u,0,A,0,this):(m=parseFloat(u.split(" ")[2])||0,m!==L.zOrigin&&dr(this,L,"zOrigin",L.zOrigin,m),dr(this,a,g,Ll(c),Ll(u)));continue}else if(g==="svgOrigin"){Sf(e,u,1,A,0,this);continue}else if(g in r0){dA(this,L,g,d,S?Ys(d,S+u):u);continue}else if(g==="smoothOrigin"){dr(this,L,"smooth",L.smooth,u);continue}else if(g==="force3D"){L[g]=u;continue}else if(g==="transform"){hA(this,u,e);continue}}else g in a||(g=co(g)||g);if(x||(f||f===0)&&(d||d===0)&&!YT.test(u)&&g in a)p=(c+"").substr((d+"").length),f||(f=0),m=rn(u)||(g in Bn.units?Bn.units[g]:p),p!==m&&(d=Er(e,g,c,m)),this._pt=new Sn(this._pt,x?L:a,g,d,(S?Ys(d,S+f):f)-d,!x&&(m==="px"||g==="zIndex")&&t.autoRound!==!1?ZT:vf),this._pt.u=m||0,p!==m&&m!=="%"&&(this._pt.b=c,this._pt.r=jT);else if(g in a)aA.call(this,e,g,c,S?S+u:u);else if(g in e)this.add(e,g,c||e[g],S?S+u:u,r,s);else if(g!=="parseTransform"){cd(g,u);continue}x||(g in a?P.push(g,0,a[g]):P.push(g,1,c||e[g])),o.push(g)}}E&&K_(this)},render:function(e,t){if(t.tween._time||!xd())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Bi,aliases:yi,getSetter:function(e,t,i){var r=yi[t];return r&&r.indexOf(",")<0&&(t=r),t in Yi&&t!==bn&&(e._gsap.x||Bi(e,"x"))?i&&bp===i?t==="scale"?tA:eA:(bp=i||{})&&(t==="scale"?nA:iA):e.style&&!od(e.style[t])?JT:~t.indexOf("-")?QT:gd(e,t)},core:{_removeProperty:fs,_getMatrix:Sd}};En.utils.checkPrefix=co;En.core.getStyleSaver=e0;(function(n,e,t,i){var r=yn(n+","+e+","+t,function(s){Yi[s]=1});yn(e,function(s){Bn.units[s]="deg",r0[s]=1}),yi[r[13]]=n+","+e,yn(i,function(s){var o=s.split(":");yi[o[1]]=r[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");yn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(n){Bn.units[n]="px"});En.registerPlugin(a0);var Ei=En.registerPlugin(a0)||En;Ei.core.Tween;const Pp=Ie(0),bf=Ie(!1),Mf={value:0};function pA(){Pp.value+=1,Ei.to(Mf,{value:Pp.value,duration:1.3,ease:"power2.inOut",overwrite:!0})}const l0=n=>(ai("data-v-27e3f28e"),n=n(),li(),n),mA={class:"fixed top-0 left-0 w-full h-[15vh] flex justify-between items-center gap-4 z-[1000] header"},gA={key:1,href:"#start",class:"flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90 max-[500px]:hidden","aria-label":"Zack Stout, home"},_A={class:"hidden max-[500px]:flex shrink-0"},vA=["aria-hidden","title","aria-label"],xA=l0(()=>C("span",{class:"bg-icon text-lg leading-none"},"↻",-1)),yA={class:"max-[360px]:hidden"},SA={class:"nav"},bA=["aria-hidden","title","aria-label"],MA=l0(()=>C("span",{class:"bg-icon text-lg leading-none"},"↻",-1)),wA=jt({__name:"Header",props:{bgAction:{}},setup(n){const e=n,t=Et(()=>e.bgAction==="reroll"?{label:"Reroll",shortLabel:"Reroll",title:"Reroll the scenery",onClick:pA}:{label:Dt.value.name,shortLabel:"Theme",title:`Change background (current: ${Dt.value.name})`,onClick:QE}),i=Et(()=>e.bgAction==="reroll"&&!bf.value);function r(){cg.emit("scrollTop",null)}const s=["blog","resume","projects","photos","/villages","/phyllotaxis","/trees","/moon"],o=Ie(!s.some(c=>window.location.href.includes(c))),a=Ie(window.location.href);window.addEventListener("hashchange",()=>{o.value=!s.some(c=>window.location.href.includes(c)),a.value=window.location.href});function l(c){return c==="home"?o.value?"opacity-90 underline underline-offset-4":"opacity-60":a.value.includes(c)?"opacity-90 underline underline-offset-4":"opacity-60"}return(c,u)=>(de(),ge("div",mA,[o.value?(de(),ge("div",{key:0,onClick:r,class:"flex justify-center items-center shrink-0 whitespace-nowrap cursor-pointer opacity-80 hover:opacity-90 max-[500px]:hidden","aria-label":"Zack Stout, back to top"}," ZACK STOUT ")):(de(),ge("a",gA," ZACK STOUT ")),C("span",_A,[c.bgAction?(de(),ge("button",{key:0,class:pt(["bg-btn",{"invisible !opacity-0":i.value}]),"aria-hidden":i.value,title:t.value.title,"aria-label":t.value.title,onClick:u[0]||(u[0]=(...f)=>t.value.onClick&&t.value.onClick(...f))},[xA,C("span",yA,he(t.value.shortLabel),1)],10,vA)):Vt("",!0)]),C("div",SA,[C("a",{href:"#start",class:pt(["cursor-pointer hover:opacity-90",l("home")])},"Home ",2),C("a",{href:"#/blog",class:pt(["cursor-pointer hover:opacity-90",l("blog")])},"Writing ",2),C("a",{href:"#/projects",class:pt(["cursor-pointer hover:opacity-90",l("projects")])},"Projects",2),C("a",{href:"#/resume",class:pt(["cursor-pointer hover:opacity-90",l("resume")])},"About",2),c.bgAction?(de(),ge("span",{key:0,class:pt(["nav-divider max-[500px]:!hidden",{"invisible !opacity-0":i.value}]),"aria-hidden":"true"},null,2)):Vt("",!0),c.bgAction?(de(),ge("button",{key:1,class:pt(["bg-btn max-[500px]:!hidden",{"invisible !opacity-0":i.value}]),"aria-hidden":i.value,title:t.value.title,"aria-label":t.value.title,onClick:u[1]||(u[1]=(...f)=>t.value.onClick&&t.value.onClick(...f))},[MA,C("span",null,he(t.value.label),1)],10,bA)):Vt("",!0)])]))}}),Zn=(n,e)=>{const t=n.__vccOpts||n;for(const[i,r]of e)t[i]=r;return t},EA=Zn(wA,[["__scopeId","data-v-27e3f28e"]]);var TA=`varying vec2 vUv;

void main()
{
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    vUv = uv;
}`,AA=`varying vec2 vUv;

uniform float uTime;
uniform float uAspect;
uniform float uProgress;
uniform float uIsMobile;

uniform float uSeed;

uniform float uEnd;
uniform float uBurst;
uniform float uBurstSeed;
uniform float uGlow;
uniform vec2 uFireworkCenter;

mat2 rotate2D(const in float r){
    float c = cos(r);
    float s = sin(r);
    return mat2(c, -s, s, c);
}

float random(in vec2 st) {

    return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453);

}

float wavelet(vec2 p, float phase, float k) {
    float d = 0.0, s = 1.0, m=0.0, a = 0.0;
    for (float i = 0.0; i < 4.0; i++) {
        vec2 q = p*s;
        a = random(floor(q)) * 1e3;
        
        
        
        q = (fract(q) - 0.5) * rotate2D(a);
        d += sin(q.x * 10.0 + phase) * smoothstep(.25, 0.0, dot(q,q)) / s;
        p = p * mat2(0.54,-0.84, 0.84, 0.54) + i;
        m += 1.0 / s;
        s *= k; 
    }
    return d / m;
}

float wavelet(vec3 p, float k) {
    return wavelet(p.xy, p.z, k);
}

float wavelet(vec3 p) {
    return wavelet(p, 1.24);
} 

float wavelet(vec2 p, float phase) {
    return wavelet(p, phase, 1.24);
} 

float wavelet(vec2 p) {
    return wavelet(p, 0.0, 1.24);
} 

vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}

vec4 permute(vec4 x) {
     return mod289(((x*34.0)+1.0)*x);
}

vec4 taylorInvSqrt(vec4 r)
{
  return 1.79284291400159 - 0.85373472095314 * r;
}

float snoise(vec3 v)
  {
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  
  
  
  
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; 
  vec3 x3 = x0 - D.yyy;      

  i = mod289(i);
  vec4 p = permute( permute( permute(
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 ))
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

  float n_ = 0.142857142857; 
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  
  
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  m = m * m;
  return 42.0 * dot( m*m, vec4( dot(p0,x0), dot(p1,x1),
                                dot(p2,x2), dot(p3,x3) ) );
  }

float rand(vec2 co){
    return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
}

float srand(vec2 co){
    return rand(co + floor(uSeed + .5) * vec2(17.13, 31.7));
}

float ssnoise(vec3 v){
    return snoise(v + vec3(0., 0., uSeed * 1.7));
}

vec3 hsv2rgb(vec3 c)
{
    vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
    vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
    return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
}

void main()
{
    vec2 uv = vUv;
    uv.x *= uAspect;

    
    
    float planeSize = uIsMobile > .5 ? 1.8 : 2.4;
    vec2 suv = (vUv - .5) * planeSize / 1.535 + .5;

    
    
    vec2 fireP = vec2(suv.x * uAspect, suv.y);
    vec2 fireCenter = vec2(uFireworkCenter.x * uAspect, uFireworkCenter.y);

    
    
    float ringLight = 0.;
    if (uBurst > 0.) {
        vec2 toP = fireP - fireCenter;
        float dist = length(toP);
        vec2 outward = toP / max(dist, 1e-4);
        float push = 0.;
        for (int k = 0; k < 3; k++){
            float fk = float(k);
            
            float tk = uBurst - fk * .07;
            if (tk <= 0.) continue;
            
            float offset = dist - tk * 2.2;
            float strength = (1. - smoothstep(0., .45, tk)) * (1. - fk * .3);
            float band = exp(-offset * offset / .0016);
            push += sin(offset * 70.) * band * strength * .012;
            ringLight += band * strength;
        }
        
        vec2 shift = outward * push;
        suv -= vec2(shift.x / uAspect, shift.y);
        uv -= shift * 1.535 / planeSize;
    }
    float sx = suv.x * uAspect;

    
    vec3 sky = vec3(.7, .8, .9);
    vec3 darksky = vec3(.2, .2, .9);

    vec3 gold = vec3(.8, .5, .2); 
    vec3 mag = vec3(.9, .1, .9); 

    vec3 c = vec3(0.0);

    for (int i=0; i < 9; i++){
        vec2 tgt = vec2(.5 + rand(uv), .5 + rand(uv));
        tgt.x *= uAspect;

        float x = .002 / distance(uv, tgt);
        

        c += hsv2rgb(vec3(.7 + uProgress * 1.15, 1., x));
    }

    
    float timeInterval = 1./7.;
    timeInterval *= .9;

    
    
    float rerollDip = sin(3.14159265 * fract(uSeed));

    
    float starTime = timeInterval * 1.;
    float starTransition = .1;

   

    if (uProgress < starTime + starTransition){
       
    

    for (int i=0; i < 12; i++){
        

        float offset = -1. * srand(vec2(i * 7)) * .1;

        
        float s1 = smoothstep(starTime - starTransition, starTime + offset, uProgress);
        
        s1 *= 1. - rerollDip;
        float s2 = smoothstep(starTime + starTransition, starTime + offset, uProgress);

        
        vec2 ctr = vec2(1.5 - srand(vec2(i * 30)), srand(vec2(i + 12)));

        float xOffset = uIsMobile > .5 ? .01 : .75;
        float xScl = uIsMobile > .5 ? .3 : .5;
        ctr.x = ctr.x * xScl + xOffset;
        ctr.y = ctr.y * .5 + 0.25;

        
        ctr = mix(vec2(.5 * uAspect, .5), ctr, s1);

        float e1 = distance(uv,ctr);
        
        e1 = step(e1, .15);

        float r = 0.0005 + 0.0015 * srand(vec2(i + 3));
        r += .0003 * sin(uTime * 2. + float(i) * 3.);

        vec3 c1 = hsv2rgb(vec3(.6 + .25 * srand(vec2(i)), 1., r / distance(uv, ctr)));

        
        c += c1 * e1 * s1 * s2;
    }

    }
   
   
   

   
    float mtnTime = timeInterval * 2.;
    float mtnTransition = .1;

    if (uProgress < mtnTime + mtnTransition && uProgress > mtnTime - mtnTransition){
    
    vec2 uvC = uv;
    uvC *= 40.;
    uvC = floor(uvC);
    float offset = uvC.x + uvC.y;
    offset = floor(offset);

    float t = mtnTime + 0.01 * 0.;

    float ms1 = smoothstep(t - mtnTransition, t, uProgress);
    float ms2 = smoothstep(t + mtnTransition, t, uProgress);

    
   

    vec3 mtn = gold;
    mtn = mix(mtn, mag, uv.y - .2); 

    float d = distance(uv, vec2(.5 * uAspect, .5));
    float sunSize = .2;
    sunSize = mix(0., sunSize, ms1);

    
    float distort = 1.;
    
    distort = ssnoise(vec3(20. * vec2(uv.x - .5 * uAspect, uv.y - .5), 1.)) * .2;
    sunSize += mix(0., distort, 1. - ms2);

    float drawMtn = 1.;

    
    for (int i=0; i < 6; i++){
      float y = .5 - pow(float(i) / 6., 2.) * .25;
      y += mix(0., distort * .08, 1. - ms2);
      float h = .1 + pow(float(i) / 6., 4.) * .005;
      if (abs(uv.y - y) < h * .05 && distance(uv, vec2(.5 * uAspect, .5)) < sunSize){
        
        drawMtn = 0.;
        mtn = vec3(.05);
        break;
      } 
      
    }

    if (drawMtn > .5){
      mtn = mix(mtn, vec3(0.05), 1. - step(d, sunSize));
    }

    
    
    
    
    
    
    
    

    
    float mtnIn = ms1 * (1. - rerollDip);

    for (int i=0; i < 16; i++){
        float w = .6 + srand(vec2(i)) * .4;
        float xx = srand(vec2(i + 2)) * 2.;
        float y = .1 + srand(vec2(i + 1)) * .1;

        y += mix(0., .2, pow(mtnIn, .5));
        y -= mix(.2, 0., pow(ms2, .5));

        vec3 bg = vec3(.3, .8, .6);
        bg.b += srand(vec2(i + 20)) * .6 * cos(uTime * .3 + float(i));

        
        float amt = step(abs(uv.x - xx), w);

        
        amt = step(abs(uv.x -xx), w * -1. * (uv.y - y));

        

        
        c = mix(c, bg, mtnIn * ms2 * amt);
    }

    
    c += mtn * ms1 * ms2;

  }

   

    
    float treeTime = timeInterval * 3.;
    float treeTransition = .1;

    if (uProgress < treeTime + treeTransition && uProgress > treeTime - treeTransition){

    float ts1 = smoothstep(treeTime - treeTransition, treeTime, uProgress);
    float ts2 = smoothstep(treeTime + treeTransition, treeTime, uProgress);

    float timeOffset = cos(uTime * .2 + uv.x * uv.x) * .4;
    vec3 tree = mix(sky, darksky, 1. - uv.y + timeOffset);

    
    float hill = cos(uv.x * 4.) * .1;
    vec3 hillColor = vec3(.3, .8, .6);

    float hill3 = cos(uv.x * 2.) * .07;
    float hill3Cut = .4 - uv.y;
    
    hill3Cut += abs(fract(uv.x * 40.) - .5) * (ts1) * .05;
    hill3 = step(hill3, hill3Cut);
    tree = mix(tree, hillColor * .7, hill3);

    

    tree = mix(tree, hillColor, .4 - pow(ts1, 20.) - uv.y + hill);

float hillCut = -.6 + pow(ts1, .02) - uv.y;
     
    hillCut += abs(fract(uv.x * 20.) - .5) * (ts1) * .1;

    hill = step(hill, hillCut);

    tree = mix(tree, hillColor * .85, hill);

   

    
    
    
    
    

    
    
    
    

    

    
    float limit = (ts1  -.3) * (ts2 +.3);
    limit = pow(limit, 8.);
    limit *= 60.;
    
    limit = min(limit, 20.);

    
    
    
    
    
    
    
    
    
    
    
    
    
    

     float hill2 = cos(uv.x * 6.) * .08;
     float hill2Cut = -.6 + ts2 * .9 - uv.y;

     
    hill2Cut += abs(fract(uv.x * 10.) - .5) * (ts1) * .2;

    hill2 = step(hill2, hill2Cut);

    
    
    

    tree = mix(tree, hillColor * 1., hill2);

    
    
    float size = ssnoise(vec3(uv, 1. + (ts1 + ts2) * .3));
    vec3 treeBg = vec3(.7, .3, .3);
    float treeBg2 = ssnoise(vec3(floor(uv * size * (8. + 4. * cos((ts1 + ts2) * .3))), 1.)) * .5;
    treeBg.g += treeBg2 * .2;

    
    

    
    
    

    vec3 darkbrown = vec3(.3, .2, .1);
    vec3 tan = vec3(.8, .6, .4);
    
    float barkEdge = snoise(vec3(uv * .1, 1. + (ts1 + ts2) * .4));
    
    barkEdge += snoise(vec3(uv * 50., 1. + (ts1 + ts2) * .4)) * .005;

    float edge = uIsMobile > .5 ? .3 : 1.1;
    float barkEdge2 = step(barkEdge, edge - uv.x);
    float barkEdgeTan = step(barkEdge, edge + .01 - uv.x);
    float barkEdge3 = step(barkEdge, edge + .02 - uv.x);
    tree = mix( tree, darkbrown, barkEdge3);
    tree = mix(tree, tan, barkEdgeTan);
    tree = mix(tree, treeBg, barkEdge2);

    c += tree * ts1 * ts2;
    }

   

    
    float villageTime = timeInterval * 4.;
    float villageTransition = .1;

    if (uProgress < villageTime + villageTransition && uProgress > villageTime - villageTransition){

    float vs1 = smoothstep(villageTime - villageTransition, villageTime, uProgress);
    float vs2 = smoothstep(villageTime + villageTransition, villageTime, uProgress);

    vec3 village = mix(darksky, sky, 1. - uv.y);

    float goldOffset = .3;
    float magOffset = .6;
    village = mix(village, gold, goldOffset + (1.2 * vs1 - uv.y) * 1.);

    village = mix(village, vec3(1., .2, .1), magOffset + 2.5 * pow(1. - vs2, 4.) - uv.y * 3.);

    
    

    
    float cityY = snoise(vec3(uv.x * 10., 1., 1.)) * 3.;
    
    float pp = uProgress * 3.;

    cityY = ssnoise(vec3(floor(uv.x * 100. + 50. * cos(pp * .1)) * (.02 + .01 * cos(pp * .2)), 2., 3. + .2 * cos(pp))* 3.);

    village = mix(village, vec3(.05), step(uv.y, cityY));

    c += village * vs1 * vs2;

    }

   

    
    
    float tideTime = timeInterval * 5. * .95;
    float tideTransition = .1;

    if (uProgress < tideTime + tideTransition && uProgress > tideTime - tideTransition){

    float tps1 = smoothstep(tideTime - tideTransition, tideTime, uProgress);
    float tps2 = smoothstep(tideTime + tideTransition, tideTime, uProgress);

    vec3 tide = vec3(uv, .5);
    vec3 slate = vec3(.44, .5, .86);
    vec3 seaweed = vec3(.2, .5, .1);
    vec3 cerulean = vec3(0., .48, .65);
    vec3 slate2 = vec3(.2, .3, .3);

    float rockyNoise = ssnoise(vec3(uv * 15., .5));
    rockyNoise = step(rockyNoise, .6);
    vec3 rock = mix(seaweed, slate2, rockyNoise);

    
    float edgeNoise = snoise(vec3(uv.y * 70., 1., 2.));
    edgeNoise += snoise(vec3(uv.y * 2., 3., 4. + uProgress * 2.)) * 7.;

    
    float rockEdge = uIsMobile > .5 ? .4 : 1.;
    edgeNoise = step(edgeNoise * .005, uv.x - rockEdge);
    vec3 bg = mix(seaweed, vec3(1.) - vec3(.8,.8,.9), edgeNoise);

    float bgNoise = ssnoise(vec3(uv * 4., 1.));
    bgNoise += ssnoise(vec3(uv * 10., 2. + uProgress * 3.)) * (tps1);
    bgNoise = pow(bgNoise, 3.);
    bgNoise = abs(bgNoise);
    bgNoise = smoothstep(.25, .26, bgNoise);
    
    tide = mix(rock, cerulean * 1.1, bgNoise);

    vec3 edge = vec3(1.) - vec3(.8, .8, .9);
    float waterNoise = ssnoise(vec3(uv * 4., 1. + uProgress * 5.));
    waterNoise += ssnoise(vec3(uv * 60., 3. + uProgress * 2.));
    waterNoise = step(waterNoise, 1.2);

    
    vec3 cloud = vec3(1.);
    cloud = mix(cloud, vec3(1., .8, .8), rand(floor(uv * 8.)));

  
    edge = mix(cloud, cerulean, waterNoise);

    
    
    tide = mix(edge, tide, edgeNoise);

    c += tide * tps1 * tps2;

    }

   

    
    float diveTime = timeInterval * 6. * .99;
    float diveTransition = .1;

    if (uProgress < diveTime + diveTransition && uProgress > diveTime - diveTransition){

    float ds1 = smoothstep(diveTime - diveTransition, diveTime, uProgress);
    float ds2 = smoothstep(diveTime + diveTransition, diveTime, uProgress);

    
    float descent = smoothstep(diveTime - diveTransition, diveTime + diveTransition, uProgress);

    
    vec3 surfaceColor = mix(vec3(.10, .28, .55), vec3(.04, .10, .30), descent);
    vec3 deepColor = vec3(.01, .02, .10);
    vec3 dive = mix(deepColor, surfaceColor, smoothstep(-.1, 1.1, suv.y));

    
    float shaftX = sx + suv.y * .35;
    float shaft = ssnoise(vec3(shaftX * 3.5, 0., 21. + descent * .8)) * .5 + .5;
    shaft = smoothstep(.5, .9, shaft) * smoothstep(.15, 1., suv.y);
    dive += vec3(.30, .55, .85) * shaft * .26 * (1. - descent * .7);

    
    
    for (int i = 0; i < 4; i++){
        float near = float(i) / 3.;
        float x = sx * mix(1.4, 3.2, near) + float(i) * 13.7;
        float ridge = ssnoise(vec3(x, float(i) * 3.1, 7.)) * .5
            + ssnoise(vec3(x * 2.3, float(i) * 3.1, 9.)) * .3
            + ssnoise(vec3(x * 6., float(i) * 3.1, 11.)) * .12;
        float base = mix(.34, .04, near) + descent * mix(.05, .28, near);
        float h = base + ridge * mix(.06, .2, near);
        float inside = smoothstep(h + .004, h - .004, suv.y);
        
        vec3 ridgeColor = mix(vec3(.07, .17, .38), vec3(.005, .01, .04), near);
        ridgeColor = mix(ridgeColor, surfaceColor, .25 * (1. - near));
        dive = mix(dive, ridgeColor, inside);
    }

    c += dive * ds1 * ds2;

    }

   

    

    if (uEnd > 0.) {
        
        vec2 p = fireP;
        vec2 center = fireCenter;
        float gather = smoothstep(0., 1., uEnd);

        
        float lightsShown = uBurst > 0. ? smoothstep(.8, 1., uBurst) : 1.;
        float bright = smoothstep(0., .4, uEnd) * lightsShown * (1. + uGlow);

        for (int i = 0; i < 20; i++){
            float fi = float(i);
            
            vec2 start = vec2(srand(vec2(fi, 3.)) * uAspect, srand(vec2(fi, 5.)));
            
            float a = 6.2831 * rand(vec2(fi, 7. + uBurstSeed * 3.1));
            float rr = .055 * sqrt(rand(vec2(fi, 11. + uBurstSeed * 3.1)));
            vec2 home = center + vec2(cos(a), sin(a)) * rr;
            vec2 pos = mix(start, home, gather);

            float d = distance(p, pos);
            float r = .0012 + .0016 * srand(vec2(fi, 13.));
            vec3 col = hsv2rgb(vec3(.08 + .07 * srand(vec2(fi, 17.)), .85, 1.));
            c += col * (r / d) * exp(-d * 25.) * bright;
        }

        if (uBurst > 0.) {
            float t = uBurst;

            
            float dc = distance(p, center);
            c += vec3(1., .9, .7) * exp(-dc * 22.) * pow(1. - t, 6.) * .9;

            
            c += vec3(.35, .6, .9) * ringLight * .07;

            
            
            for (int i = 0; i < 36; i++){
                float fi = float(i);
                float r1 = rand(vec2(fi, 23. + uBurstSeed));
                float r2 = rand(vec2(fi, 29. + uBurstSeed));
                float r3 = rand(vec2(fi, 31. + uBurstSeed));
                float r4 = rand(vec2(fi, 37. + uBurstSeed));
                
                float size = rand(vec2(fi, 43. + uBurstSeed)) < .4 ? .5 : 1.;

                float heading = 6.2831 * (fi / 36. + .3 * r1);
                
                float curl = (r2 - .5) * 6.;
                float bodyLength = (.07 + .07 * r3) * size;
                
                float swum = (.22 + .2 * r4) * (1. - pow(1. - t, 5.));
                float fade = 1. - smoothstep(.2, .5, t);

                
                vec2 headDir = vec2(cos(heading + curl * swum * .5), sin(heading + curl * swum * .5));
                if (distance(p, center + headDir * swum) > bodyLength + .08) continue;

                float waveSize = (.01 + .008 * r1) * size;
                float bodyGlow = 0.;
                vec2 prev = vec2(0.);
                for (int j = 0; j <= 12; j++){
                    float along = float(j) / 12.;
                    float u = max(swum - bodyLength * along, 0.);
                    float h = heading + curl * u * .5;
                    vec2 dir = vec2(cos(h), sin(h));
                    vec2 normal = vec2(-dir.y, dir.x);
                    
                    float wave = sin(u * 42. / size - t * 24. + r2 * 6.2831) * waveSize * smoothstep(0., .06, u);
                    vec2 point = center + dir * u + normal * wave;

                    if (j > 0) {
                        vec2 pa = p - point;
                        vec2 ba = prev - point;
                        float k = clamp(dot(pa, ba) / (dot(ba, ba) + 1e-6), 0., 1.);
                        
                        float segAlong = (float(j) - 1. + k) / 12.;
                        float width = mix(.0035, .0004, segAlong) * size;
                        float d = max(length(pa - ba * k) - width, 0.);
                        float taper = mix(1., .25, segAlong);
                        bodyGlow = max(bodyGlow, taper * (.0011 * size / max(d, .0006)) * exp(-d * 55. / size));
                    }
                    prev = point;
                }

                
                
                float r5 = rand(vec2(fi, 41. + uBurstSeed));
                vec3 swimCol = r5 < .333 ? vec3(.45, .8, 1.)
                    : r5 < .667 ? vec3(.55, .85, .3)
                    : vec3(.75, .5, 1.);
                vec3 col = mix(vec3(1., .78, .35), swimCol, smoothstep(.05, .3, t));
                c += col * bodyGlow * fade * 1.6;
            }
        }
    }

    
    gl_FragColor = vec4(c, 1.);

}`;function bd(n){try{return new xE(n)}catch{return null}}function Md(n){for(;n.children.length>0;)Md(n.children[0]),n.remove(n.children[0]);n.geometry&&n.geometry.dispose(),n.material&&(Object.keys(n.material).forEach(e=>{n.material[e]&&n.material[e]!==null&&typeof n.material[e].dispose=="function"&&n.material[e].dispose()}),n.material.dispose())}const Il={x:.5,y:.55},dn={end:0,burst:0,seed:0,pulse:0,hover:0},Dl=Ie(!1),c0=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches;let wf=null,Ul=null,Co=!1;function CA(n){dn.end=n;const e=n>.95;if(e!==Dl.value){if(!e){u0(),dn.end=n;return}Dl.value=!0,c0()||(wf=Ei.fromTo(dn,{pulse:0},{pulse:.6,duration:1.4,ease:"sine.inOut",yoyo:!0,repeat:-1}))}}function Ya(n){Ei.to(dn,{hover:n?1:0,duration:.3,overwrite:"auto"})}function Lp(){if(!Co){if(Co=!0,c0()){Ul=Ei.fromTo(dn,{hover:2},{hover:0,duration:1.2,ease:"power2.out",onComplete:()=>void(Co=!1)});return}dn.seed+=1,Ul=Ei.fromTo(dn,{burst:0},{burst:1,duration:2.2,ease:"none",onComplete:()=>{dn.burst=0,Co=!1}})}}function u0(){Ul?.kill(),Ul=null,Co=!1,wf?.kill(),wf=null,Ei.killTweensOf(dn),Object.assign(dn,{end:0,burst:0,seed:0,pulse:0,hover:0}),Dl.value=!1}const RA=jt({__name:"Background",props:{progress:{}},setup(n){const e=n,t=Ie(null),i=new Ke("rgb(10, 10, 10)");let r=null,s,o=null,a,l=null;const c=Ie(!1),u=()=>window.innerWidth<500,f=()=>window.innerWidth/window.innerHeight,d={uTime:new Tt(0),uAspect:new Tt(f()),uProgress:new Tt(e.progress),uIsMobile:new Tt(u()?1:0),uSeed:new Tt(Mf.value),uEnd:new Tt(0),uBurst:new Tt(0),uBurstSeed:new Tt(0),uGlow:new Tt(0),uFireworkCenter:new Tt(new lt(Il.x,Il.y))};function h(){const m=u()?1.8:2.4;return new hs(m*f(),m,1,1)}function _(){d.uProgress.value=e.progress,d.uSeed.value=Mf.value,d.uEnd.value=dn.end,d.uBurst.value=dn.burst,d.uBurstSeed.value=dn.seed,d.uGlow.value=Math.max(dn.pulse,dn.hover),o.render(r,s),l=window.requestAnimationFrame(_)}function g(){o&&(d.uAspect.value=f(),d.uIsMobile.value=u()?1:0,a.geometry.dispose(),a.geometry=h(),s.aspect=f(),s.updateProjectionMatrix(),o.setSize(window.innerWidth,window.innerHeight))}Ci(()=>{if(!t.value)return;const m=document.createElement("canvas");if(o=bd({canvas:m}),!o){c.value=!0;return}t.value.appendChild(m),o.setPixelRatio(Math.min(window.devicePixelRatio,2)),o.setSize(window.innerWidth,window.innerHeight),r=new rd,r.background=i;const S=new oi({vertexShader:TA,fragmentShader:AA,uniforms:d});a=new Xn(h(),S),a.rotation.x=-Math.PI/2,r.add(a),s=new Dn(75,f(),.1,100),s.position.set(0,1,0),s.lookAt(0,0,0),r.add(s),_(),window.addEventListener("resize",g)}),ji(()=>{window.removeEventListener("resize",g),l!=null&&window.cancelAnimationFrame(l),r&&Md(r),o?.dispose()});const p=Et(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden",background:c.value?`#${i.getHexString()}`:void 0}));return(m,S)=>(de(),ge("div",{ref_key:"bg",ref:t,style:bi(p.value)},[Vf(m.$slots,"default")],4))}}),wd=[{id:"start",label:"Start"},{id:"stars",label:"Stars"},{id:"mountains",label:"Mountains"},{id:"forests",label:"Forests"},{id:"villages",label:"Villages"},{id:"tidepools",label:"Tide pools"},{id:"depths",label:"Depths"}],ea=["zackstout","gmail.com"].join("@"),Nl=`mailto:${ea}`,ta="https://www.linkedin.com/in/zack-stout-01/",Ef="https://www.github.com/zackstout",PA="modulepreload",LA=function(n,e){return new URL(n,e).href},Ip={},Ln=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){const s=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),a=o?.nonce||o?.getAttribute("nonce");r=Promise.all(t.map(l=>{if(l=LA(l,i),l in Ip)return;Ip[l]=!0;const c=l.endsWith(".css"),u=c?'[rel="stylesheet"]':"";if(!!i)for(let h=s.length-1;h>=0;h--){const _=s[h];if(_.href===l&&(!c||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${u}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":PA,c||(d.as="script",d.crossOrigin=""),d.href=l,a&&d.setAttribute("nonce",a),document.head.appendChild(d),c)return new Promise((h,_)=>{d.addEventListener("load",h),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${l}`)))})}))}return r.then(()=>e()).catch(s=>{const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=s,window.dispatchEvent(o),!o.defaultPrevented)throw s})},IA=[{slug:"moon",title:"Lunar Phases: Let's Draw the Moon",date:"2024-07-26",summary:"Recreating the phases of the moon in code: one circle cutting another, driven by the tangent function and rendered with SVG masks.",section:"stars",component:Cn(()=>Ln(()=>import("./MoonPost-pEVi1YNo.js"),__vite__mapDeps([0,1,2,3,4]),import.meta.url))},{slug:"cramer",title:"Claw Machines and Cramer's Rule",date:"2026-12-03",summary:"Advent of Code 2024, Day 13: each claw machine is a 2×2 linear system, and Cramer's rule solves it in one step, even when the prize is 10 trillion units away.",section:"mountains",component:Cn(()=>Ln(()=>import("./CramerPost-CSxUdx9z.js"),__vite__mapDeps([5,1,2,3,4,6]),import.meta.url))},{slug:"evolution",title:"Evolving Sunflowers and Trees",date:"2026-12-16",summary:"Two genetic algorithms. With one gene, plants find 137.5°, the angle sunflowers use, without ever hearing about φ. With seven, trees grow wide alone in a field and race upward in a forest.",section:"forests",draft:!0,component:Cn(()=>Ln(()=>import("./EvolutionPost-BQCwqpZk.js"),[],import.meta.url))},{slug:"cellular-automata",title:"Cellular Automaton Towns",date:"2026-11-19",summary:"Every cell follows one rule and sees only its eight neighbors, yet together they build walls, streets and courtyards. Towns from a cellular automaton, on the GPU.",section:"villages",component:Cn(()=>Ln(()=>import("./CellularAutomataPost-Dpw9i9DB.js"),__vite__mapDeps([7,3,4,8]),import.meta.url))},{slug:"shaders",title:"An Intro to Shaders",date:"2026-08-20",summary:"A fragment shader draws by asking every pixel the same question at once. A circle, an animation and the Mandelbrot set, drawn the familiar way and the shader way, with a live race at the end.",section:"depths",component:Cn(()=>Ln(()=>import("./ShadersPost-COP5ox7F.js"),__vite__mapDeps([9,1,2,3,4,10]),import.meta.url))},{slug:"painting-behind-the-words",title:"Painting Behind the Words",date:"2026-12-16",summary:"How the shader backgrounds on this site work, and the rules I learned for making a background interesting without getting in the way of the text.",section:"depths",draft:!0,component:Cn(()=>Ln(()=>import("./PaintingPost-BY7dpJGJ.js"),[],import.meta.url))},{slug:"nested-widgets",title:"Groups of Groups",date:"2026-09-24",summary:"Nested widgets in the Screenfeed editor: one problem I solved, and one I didn't.",section:"forests",component:Cn(()=>Ln(()=>import("./NestedWidgetsPost-D1NCudoF.js"),__vite__mapDeps([11,1,2,12]),import.meta.url))},{slug:"bayes",title:"Bayes' Theorem and Intuition",date:"2026-12-16",summary:"Why a positive test can mean less than you think, and how to update a belief one clue at a time.",section:"mountains",draft:!0,component:Cn(()=>Ln(()=>import("./BayesPost-B2Bk_l5r.js"),[],import.meta.url))},{slug:"information-theory",title:"Measuring Surprise",date:"2026-12-16",summary:"Information theory from Twenty Questions to Huffman codes, and Shannon's limit on how far a message can be compressed.",draft:!0,component:Cn(()=>Ln(()=>import("./InformationTheoryPost-BirQFdM9.js"),[],import.meta.url))},{slug:"hanoi",title:"The Towers of Hanoi in Binary",date:"2026-12-16",summary:"The Towers of Hanoi puzzle, and the binary counter hiding inside its solution.",draft:!0,component:Cn(()=>Ln(()=>import("./HanoiPost-BstWg-a_.js"),[],import.meta.url))},{slug:"lorenz",title:"The Lorenz Attractor",date:"2026-12-16",summary:"Chaos, the butterfly effect, and simulating thousands of particles on the GPU.",draft:!0,component:Cn(()=>Ln(()=>import("./LorenzPost-j2sdq2bK.js"),[],import.meta.url))},{slug:"hyperbolic",title:"Hyperbolic Geometry by Inversion",date:"2026-12-16",summary:"The infinite hyperbolic plane inside a disk, tiled by inverting circles, one pixel at a time.",draft:!0,component:Cn(()=>Ln(()=>import("./HyperbolicPost-COMTg27O.js"),[],import.meta.url))},{slug:"paths",title:"Finding the Shortest Path",date:"2026-12-16",summary:"BFS, Dijkstra and A* are one algorithm with three different queues. What each one is for, and why A* can guess and still be exact.",section:"mountains",draft:!0,component:Cn(()=>Ln(()=>import("./PathsPost-DYmNnqfx.js"),[],import.meta.url))}],f0=IA.filter(n=>!n.draft).sort((n,e)=>e.date.localeCompare(n.date)),Ed=n=>f0.find(e=>e.slug===n),d0=n=>{const[e,t,i]=n.split("-").map(Number);return new Date(e,t-1,i).toLocaleDateString("en-US",{month:"long",day:"numeric",year:"numeric"})},eu=n=>/\.(mp4|webm)$/i.test(n.src),Gn=(n,e)=>e.map(({file:t,poster:i,...r})=>({...r,src:`media/${n}/${t}`,poster:i&&`media/${n}/${i}`})),Dp=n=>{const e=Ed(n);return!!e&&!e.draft},DA=[{id:"moon-phases",section:"stars",title:"Lunar Phases: Let's Draw the Moon",summary:"A post about recreating the phases of the moon in code: modeling each phase as one circle cutting another, driving the motion with the tangent function, and rendering it with SVG masks.",tech:["SVG","TypeScript","Trigonometry"],links:[{label:"Read the post",href:"#/blog/moon"},{label:"Try it",href:"#/moon"}],mediaAspect:"16 / 9",media:Gn("moon-phases",[{file:"phases.mp4",poster:"phases.jpg",alt:"The moon cycling through its phases, its shadow cut by a second circle that slides out to infinity and back"},{file:"moon-post.webp",alt:"A passage from the post: R₁² = R₂² + D² gives the shadow circle's size, and the circle's trip out to infinity and back leads to the tangent function"}]),year:2024},{id:"advent-of-code",section:"mountains",title:"Advent of Code",summary:"Five Decembers of Advent of Code, a yearly set of increasingly hard algorithm puzzles, solved by hand to keep my fundamentals sharp. This year's solutions come with a written reflection on each day.",tech:["JavaScript","TypeScript","Data structures & algorithms","Linear algebra"],links:[...Dp("cramer")?[{label:"Read: Cramer's rule",href:"#/blog/cramer"}]:[],{label:"2026",href:"https://github.com/zackstout/advent-of-code-2026"},{label:"2025",href:"https://github.com/zackstout/aoc-2025"},{label:"2024",href:"https://github.com/zackstout/advent-of-code-2024"},{label:"2023",href:"https://github.com/zackstout/aoc-2023"},{label:"2022",href:"https://github.com/zackstout/advent-of-code-2022"}],mediaAspect:"4 / 3",media:Gn("advent-of-code",[{file:"cramer.webp",alt:"Cramer's rule as geometry, from the 2024 Day 13 post: two gold parallelograms of equal area, built from the button vectors A and B and the prize C"},{file:"cramer-post.png",alt:"The opening of the Cramer's rule post: the claw machine puzzle's input, explained in prose and rewritten as a system of two equations"}]),year:2026},{id:"cinematic-weather",kind:"professional",context:"Screenfeed · 2025–2026",title:"Cinematic Weather",summary:"A full-screen weather display for digital signage, where the sky behind the forecast matches the conditions: falling snow through pink clouds at dusk, lightning and rain at night. Over it sit the city, the current temperature, a written outlook, and the next five hours. The hardest parts were performance and asset optimization.",tech:["Vue","TypeScript","GSAP","SVG","Canvas"],links:[],media:Gn("cinematic-weather",[{file:"dusk-snow.webm",poster:"dusk-snow.jpg",alt:"Minneapolis at 25° with snow falling through pink dusk clouds, and snow in every hour of the forecast"},{file:"night-storm.webm",poster:"night-storm.jpg",alt:"Kansas City at 64° on a stormy night: rain, dark clouds and the moon, with lightning forking down the right side"}])},{id:"screenfeed-intros",kind:"professional",context:"Screenfeed",title:"Intro Icon Animations",summary:"Short animated intros that open each signage template: the template's icon animates inside a rounded frame before the live content appears, whether stock prices, flight times, traffic, weather maps, Power BI dashboards or TikTok feeds. I really enjoyed building these: each one was a small, self-contained piece of SVG animation.",tech:["Vue","TypeScript","GSAP","SVG","Canvas"],links:[],media:Gn("screenfeed-intros",[{file:"financial-graphics.webm",fit:{scale:.914,shift:[.67,-.67],fill:"#fff"},poster:"financial-graphics.jpg",alt:"A candlestick chart icon animating inside a rounded frame on white"},{file:"flight-status-board.webm",fit:{scale:.87,fill:"rgb(46 112 137)"},poster:"flight-status-board.jpg",alt:"A white airplane icon animates inside a rounded frame on a teal background, introducing a flight status board"},{file:"power-bi.webm",poster:"power-bi.jpg",alt:"A rounded frame on white that cycles through blue chart icons: bars, a line, a pie"},{file:"tiktok.webm",fit:{scale:.819,fill:"rgb(46 112 137)"},poster:"tiktok.jpg",alt:"A phone outline that shrinks into a rounded frame and trades places with the TikTok note logo, on a teal background"},{file:"weather-maps.webm",fit:{scale:1.222},poster:"weather-maps.jpg",alt:"A sun and cloud icon animates into a rounded frame, introducing a weather map"},{file:"traffic-maps.webm",fit:{scale:1.2},poster:"traffic-maps.jpg",alt:"A traffic cone icon building up inside a rounded frame on a teal background"}])},{id:"screenfeed-editor",kind:"professional",context:"Screenfeed · 2018–2026",title:"Signage Editor",summary:"A Canva-style editor for building digital signage: drag configurable widgets onto a canvas, then connect their text and values to live data from Google Sheets or uploaded CSVs. I designed and built the data connections and their UX, and solved the tricky cases of nested, recursive widgets. The code is proprietary, so there's no repo to share.",tech:["Vue","Pinia","Recursive data structures","UX design"],links:[...Dp("nested-widgets")?[{label:"Read: Groups of Groups",href:"#/blog/nested-widgets"}]:[],{label:"More on my About page",href:"#/resume"}],showWithoutMedia:!0,mediaAspect:"16 / 10",media:Gn("screenfeed-editor",[{file:"canvas.webp",alt:"The editor canvas with widgets placed on a sign, and the widget panel beside it",pending:!0},{file:"data-connection.webp",alt:"Connecting a widget's text to a column in a Google Sheet",pending:!0}])},{id:"phyllotaxis",section:"forests",title:"Evolving the Golden Angle",summary:"A genetic algorithm where each plant's only gene is how far to turn between seeds, and plants that pack their seeds most evenly get to breed. The code never mentions φ, yet about three runs in four settle on 137.5°, the golden angle sunflowers use. The rest get stuck at 99.5°, another angle real plants occasionally use.",tech:["TypeScript","Genetic algorithms","Canvas"],links:[{label:"Try it",href:"#/phyllotaxis"}],mediaAspect:"16 / 9",media:Gn("phyllotaxis",[{file:"golden-angle.webp",alt:"Three generations into a run: the best flower head has already found 137.18°, close to the golden angle, while the population of 50 heads is still a mix of sunflower spirals, pinwheels and stars"}]),year:2026},{id:"field-and-forest",section:"forests",title:"Field and Forest",summary:"Part two of the golden-angle project: seven genes grow a branching tree, and trees that catch the most light for the least wood get to breed. The same population evolves twice. Alone in a field, the trees become low, wide shrubs. Side by side in a forest, they race each other upward on bare trunks until the race costs about everything the light is worth.",tech:["TypeScript","Genetic algorithms","Canvas"],links:[{label:"Try it",href:"#/trees"},{label:"Part one",href:"#/phyllotaxis"}],mediaAspect:"16 / 9",media:Gn("field-and-forest",[{file:"side-by-side.webp",alt:"A finished run: alone in a field, the best tree is a 14-meter shrub branching from the ground; in a forest, a row of 30-meter trees stands on bare trunks with their crowns touching, each with the faint cloud of its population behind it and its shadows on the ground"}]),year:2026},{id:"villages",section:"villages",title:"Cellular Automaton Towns",summary:"Towns that grow from a cellular automaton. Every cell follows one simple rule and sees only its eight neighbors, yet together they build walls, streets and courtyards. Click to found a settlement, and switch rules to see different kinds of towns.",tech:["WebGL","GLSL","Three.js","Cellular automata"],links:[{label:"Read the post",href:"#/blog/cellular-automata"},{label:"Try it",href:"#/villages"}],mediaAspect:"1 / 1",media:Gn("villages",[{file:"growth.mp4",poster:"growth.jpg",alt:"The Islands rule at work: scattered reefs of random cells pull together into smooth green islands with white surf, in a blue sea"},{file:"rule30.png",alt:"Rule 30, the simpler 1D case: one live cell at the top grows row by row into a chaotic triangle, each cell tinted by the neighborhood that made it"}]),year:2026},{id:"bard",section:"tidepools",title:"Bard: Visualizing Shakespeare",summary:"Interactive D3 visualizations of Shakespeare's plays: who speaks when, scene by scene, and how the characters interact.",tech:["Vue","TypeScript","D3.js"],links:[{label:"Code",href:"https://github.com/zackstout/bard"}],mediaAspect:"16 / 10",media:Gn("bard",[{file:"hamlet.webp",alt:"Hamlet's page: a list of the plays down the side, and each character's lines charted as ridges across the five acts, so you can see who speaks when"},{file:"characters.webp",alt:"Two bar charts for Hamlet: how many lines each character speaks, led by Hamlet, and which pairs of characters talk to each other most, led by Hamlet and Horatio"}])},{id:"music-theory-guitar",section:"tidepools",title:"Music Theory for Guitar",summary:"A tool for visualizing music theory on the guitar neck and finding new chord voicings. Building it taught me most of the music theory I know.",tech:["Vue","TypeScript"],links:[{label:"Code",href:"https://github.com/zackstout/Music-Theory-Guitar"}],mediaAspect:"1600 / 567",media:Gn("music-theory-guitar",[{file:"chords.webp",alt:"Major 7th chosen from a row of chord types, with A as the root: its notes, A, C#, E and Ab, are lit up in color across the whole guitar neck"}])},{id:"learn-flags",section:"tidepools",title:"Flags of the World",summary:"A spaced-practice trainer for the flags of 250 countries and territories. You unlock flags a few at a time, quiz yourself on them to build a score for each one, and work your way across every region of the world.",tech:["Vue","TypeScript"],links:[{label:"Code",href:"https://github.com/zackstout/learn-flags"}],mediaAspect:"16 / 10",media:Gn("learn-flags",[{file:"regions.webp",alt:"The top of the page: progress across all 250 flags and each region, then Eastern Asia's flags with each one's capital, languages, bordering countries and score"},{file:"quiz.webp",alt:"A review quiz asking which country Suriname's flag belongs to, with four nearby countries as the choices"}])},{id:"shaders",section:"depths",title:"Shader Backgrounds",summary:"The backgrounds on this site are GLSL fragment shaders rendered with Three.js. The home page is a single shader driven by scroll position, and its Reroll button reseeds the noise to make new scenery. They grew out of earlier experiments: an underwater scene, wood grain from noise, and particles tracing a Lorenz attractor.",tech:["GLSL","Three.js","WebGL"],links:[{label:"Read: An Intro to Shaders",href:"#/blog/shaders"},{label:"This site's shaders",href:"https://github.com/zackstout/personal-webgl/tree/master/src/components/shaders"},{label:"Experiments",href:"https://github.com/zackstout/three-shaders"}],mediaAspect:"16 / 9",media:Gn("shaders",[{file:"synthwave.webp",alt:"A synthwave scene: a striped yellow-to-pink sun setting behind cyan wireframe mountains, over a magenta grid running to the horizon"},{file:"disco.webp",alt:"A faceted mirror ball hanging over a glowing dance floor of pink, violet and blue tiles, with a red-blue split along the edges"},{file:"kaleidoscope.webp",alt:"A mirrored burst of cyan and blue rays from a central point, with fractal fringes along the edges of each band"},{file:"mandelbrot.webp",alt:"The Mandelbrot set drawn by a fragment shader, from the post An Intro to Shaders: the black set, its edge lit in blue and gold where nearby points escape"}])}],Td=DA.filter(n=>!n.draft).map(n=>({...n,media:n.media?.filter(e=>!e.pending)})).filter(n=>n.showWithoutMedia||n.media&&n.media.length>0),Up=wd.map(n=>n.id),UA=Td.filter(n=>n.kind==="professional"),Np=Td.filter(n=>n.kind!=="professional"),tu=n=>Td.some(e=>e.id===n),NA=[{title:"Professional work",projects:UA},{title:"From the journey",projects:Np.filter(n=>n.section).sort((n,e)=>Up.indexOf(n.section)-Up.indexOf(e.section))},{title:"More projects",projects:Np.filter(n=>!n.section).sort((n,e)=>(e.year??0)-(n.year??0))}].filter(n=>n.projects.length>0);function Fp(n){return n.context?n.context:wd.find(e=>e.id===n.section)?.label??""}/*!
 * ScrollToPlugin 3.12.5
 * https://gsap.com
 *
 * @license Copyright 2008-2024, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license or for
 * Club GSAP members, the agreement issued with that membership.
 * @author: Jack Doyle, jack@greensock.com
 */let hn,h0,Wi,Si,xr,p0,m0,Ka,g0=()=>typeof window<"u",_0=()=>hn||g0()&&(hn=window.gsap)&&hn.registerPlugin&&hn,v0=n=>typeof n=="string",Op=n=>typeof n=="function",na=(n,e)=>{let t=e==="x"?"Width":"Height",i="scroll"+t,r="client"+t;return n===Wi||n===Si||n===xr?Math.max(Si[i],xr[i])-(Wi["inner"+t]||Si[r]||xr[r]):n[i]-n["offset"+t]},ia=(n,e)=>{let t="scroll"+(e==="x"?"Left":"Top");return n===Wi&&(n.pageXOffset!=null?t="page"+e.toUpperCase()+"Offset":n=Si[t]!=null?Si:xr),()=>n[t]},FA=(n,e,t,i)=>{if(Op(n)&&(n=n(e,t,i)),typeof n!="object")return v0(n)&&n!=="max"&&n.charAt(1)!=="="?{x:n,y:n}:{y:n};if(n.nodeType)return{y:n,x:n};{let r={},s;for(s in n)r[s]=s!=="onAutoKill"&&Op(n[s])?n[s](e,t,i):n[s];return r}},x0=(n,e)=>{if(n=p0(n)[0],!n||!n.getBoundingClientRect)return console.warn("scrollTo target doesn't exist. Using 0")||{x:0,y:0};let t=n.getBoundingClientRect(),i=!e||e===Wi||e===xr,r=i?{top:Si.clientTop-(Wi.pageYOffset||Si.scrollTop||xr.scrollTop||0),left:Si.clientLeft-(Wi.pageXOffset||Si.scrollLeft||xr.scrollLeft||0)}:e.getBoundingClientRect(),s={x:t.left-r.left,y:t.top-r.top};return!i&&e&&(s.x+=ia(e,"x")(),s.y+=ia(e,"y")()),s},kp=(n,e,t,i,r)=>!isNaN(n)&&typeof n!="object"?parseFloat(n)-r:v0(n)&&n.charAt(1)==="="?parseFloat(n.substr(2))*(n.charAt(0)==="-"?-1:1)+i-r:n==="max"?na(e,t)-r:Math.min(na(e,t),x0(n,e)[t]-r),Bp=()=>{hn=_0(),g0()&&hn&&typeof document<"u"&&document.body&&(Wi=window,xr=document.body,Si=document.documentElement,p0=hn.utils.toArray,hn.config({autoKillThreshold:7}),m0=hn.config(),h0=1)};const pa={version:"3.12.5",name:"scrollTo",rawVars:1,register(n){hn=n,Bp()},init(n,e,t,i,r){h0||Bp();let s=this,o=hn.getProperty(n,"scrollSnapType");s.isWin=n===Wi,s.target=n,s.tween=t,e=FA(e,i,n,r),s.vars=e,s.autoKill=!!e.autoKill,s.getX=ia(n,"x"),s.getY=ia(n,"y"),s.x=s.xPrev=s.getX(),s.y=s.yPrev=s.getY(),Ka||(Ka=hn.core.globals().ScrollTrigger),hn.getProperty(n,"scrollBehavior")==="smooth"&&hn.set(n,{scrollBehavior:"auto"}),o&&o!=="none"&&(s.snap=1,s.snapInline=n.style.scrollSnapType,n.style.scrollSnapType="none"),e.x!=null?(s.add(s,"x",s.x,kp(e.x,n,"x",s.x,e.offsetX||0),i,r),s._props.push("scrollTo_x")):s.skipX=1,e.y!=null?(s.add(s,"y",s.y,kp(e.y,n,"y",s.y,e.offsetY||0),i,r),s._props.push("scrollTo_y")):s.skipY=1},render(n,e){let t=e._pt,{target:i,tween:r,autoKill:s,xPrev:o,yPrev:a,isWin:l,snap:c,snapInline:u}=e,f,d,h,_,g;for(;t;)t.r(n,t.d),t=t._next;f=l||!e.skipX?e.getX():o,d=l||!e.skipY?e.getY():a,h=d-a,_=f-o,g=m0.autoKillThreshold,e.x<0&&(e.x=0),e.y<0&&(e.y=0),s&&(!e.skipX&&(_>g||_<-g)&&f<na(i,"x")&&(e.skipX=1),!e.skipY&&(h>g||h<-g)&&d<na(i,"y")&&(e.skipY=1),e.skipX&&e.skipY&&(r.kill(),e.vars.onAutoKill&&e.vars.onAutoKill.apply(r,e.vars.onAutoKillParams||[]))),l?Wi.scrollTo(e.skipX?f:e.x,e.skipY?d:e.y):(e.skipY||(i.scrollTop=e.y),e.skipX||(i.scrollLeft=e.x)),c&&(n===1||n===0)&&(d=i.scrollTop,f=i.scrollLeft,u?i.style.scrollSnapType=u:i.style.removeProperty("scroll-snap-type"),i.scrollTop=d+1,i.scrollLeft=f+1,i.scrollTop=d,i.scrollLeft=f),e.xPrev=e.x,e.yPrev=e.y,Ka&&Ka.update()},kill(n){let e=n==="scrollTo",t=this._props.indexOf(n);return(e||n==="scrollTo_x")&&(this.skipX=1),(e||n==="scrollTo_y")&&(this.skipY=1),t>-1&&this._props.splice(t,1),!this._props.length}};pa.max=na;pa.getOffset=x0;pa.buildGetter=ia;_0()&&hn.registerPlugin(pa);const gt=n=>(ai("data-v-4f67bc99"),n=n(),li(),n),OA={class:"fixed left-0 top-0 h-full z-20 sidebar flex items-center justify-center pointer-events-none","aria-label":"Sections"},kA={class:"relative flex flex-col items-center space-y-3 pointer-events-auto"},BA=gt(()=>C("div",{class:"absolute top-3 bottom-3 left-1/2 -translate-x-1/2 w-px bg-white/25"},null,-1)),zA=["title","aria-label","aria-current","onClick"],VA={id:"start",class:"section"},HA={class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},GA=gt(()=>C("p",{class:"text-2xl opacity-90 leading-tight"},"Creative front-end developer",-1)),WA=gt(()=>C("p",{class:"text-lg opacity-90 leading-snug"}," 8 years building digital signage software at Screenfeed, most recently as a senior developer. Looking for my next role. ",-1)),$A={class:"headline-links flex flex-wrap gap-x-5 gap-y-1"},XA=["href"],qA=gt(()=>C("a",{href:"#/projects"},"See my work →",-1)),YA=["href"],KA={class:"section-body"},jA=gt(()=>C("p",null," I like work where careful logic meets visual craft: interfaces that are clear to use, and animation and graphics that make them feel alive. ",-1)),ZA={id:"stars",class:"section"},JA=gt(()=>C("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"the stars",-1)),QA=gt(()=>C("p",{class:"text-2xl font-normal"},"Beginnings",-1)),e2={class:"section-body"},t2=gt(()=>C("p",null," ✨ I studied mathematics and philosophy, and for me both began with the night sky. It invites wonder, but it also invites analysis: we can chart orbits, gorgeous conic sections, with precision. ",-1)),n2=gt(()=>C("p",null,[Ye(" The first time I wrote code that sent a circle along a perfect parabola, I was hooked. That math still drives my animation work, like "),C("a",{class:"p-link",href:"#/blog/moon"},"drawing the phases of the moon →")],-1)),i2={id:"mountains",class:"section"},r2=gt(()=>C("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Mountains",-1)),s2=gt(()=>C("p",{class:"text-2xl"},"A rocky ascent",-1)),o2={class:"section-body"},a2=gt(()=>C("p",null," ⛰️ Learning to code was a climb: a bootcamp, then teaching at one, then eight years on the job at Screenfeed. Every new vista opens paths you couldn't see from below. ",-1)),l2=gt(()=>C("a",{class:"p-link",href:"https://github.com/zackstout/advent-of-code-2026",target:"_blank",rel:"noopener"},"Advent of Code every December",-1)),c2=gt(()=>C("a",{class:"p-link",href:"#/blog/cramer"},"claw machines and Cramer's rule →",-1)),u2={id:"forests",class:"section"},f2=gt(()=>C("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Forests",-1)),d2=gt(()=>C("p",{class:"text-2xl"},"Growth, and finding patterns",-1)),h2={class:"section-body"},p2=gt(()=>C("p",null," 🌳 A forest is a system: every part is connected, and growth in one place changes what's around it. ",-1)),m2={key:0},g2=gt(()=>C("a",{class:"p-link",href:"#/phyllotaxis"},"find it on their own →",-1)),_2={key:1},v2=gt(()=>C("a",{class:"p-link",href:"#/trees"},"race each other toward the light →",-1)),x2={id:"villages",class:"section relative"},y2=gt(()=>C("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Villages",-1)),S2=gt(()=>C("p",{class:"text-2xl"},"The need for community",-1)),b2={class:"section-body"},M2=gt(()=>C("p",null," 🏛️ No one accomplishes anything alone. I am so grateful for my fiancé Malika, our dog Apollo, our friends and family. ",-1)),w2=gt(()=>C("p",null," At work, my best results have come from working closely with others: shaping data structures with back-end developers, turning designs into working products, and, as a bootcamp TA, helping new developers get unstuck. ",-1)),E2={key:0},T2=gt(()=>C("a",{class:"p-link",href:"#/villages"},"build towns and islands →",-1)),A2={id:"tidepools",class:"section"},C2=gt(()=>C("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"Tide Pools",-1)),R2=gt(()=>C("p",{class:"text-2xl"},"Microcosms, tiny worlds",-1)),P2={class:"section-body"},L2=wx('<p data-v-4f67bc99> 🔍 I love getting lost in small worlds until I understand them well enough to build something: <a class="p-link" href="https://github.com/zackstout/Music-Theory-Guitar" data-v-4f67bc99>music theory</a>, <a class="p-link" href="https://github.com/zackstout/bard" data-v-4f67bc99>Shakespeare</a>, <a class="p-link" href="https://github.com/zackstout/learn-flags" data-v-4f67bc99>flags of the world</a>, <a class="p-link" href="https://github.com/zackstout/three-shaders" data-v-4f67bc99>shaders</a>, <a class="p-link" href="https://github.com/zackstout/advent-of-code-2026" data-v-4f67bc99>algorithm puzzles</a>. Also Greek tragedy, checkmating patterns, tilings of the plane, seabirds, gardening and <i data-v-4f67bc99>Sonnets to Orpheus</i>. </p>',1),I2={id:"depths",class:"section mb-64"},D2=gt(()=>C("p",{class:"text-5xl max-[500px]:text-4xl font-bold uppercase"},"The Depths",-1)),U2=gt(()=>C("p",{class:"text-2xl"},"Diving below",-1)),N2={class:"section-body"},F2=gt(()=>C("p",null," 🤿 One of my greatest joys has been learning to scuba dive. Underwater, I have learned to truly relax and perceive my surroundings. ",-1)),O2=["href"],k2=["href"],B2=jt({__name:"Journey",setup(n){Ei.registerPlugin(pa);const e=Ie(null),t=Ie(null),i=Ie(0);function r(E){const P=e.value?.getBoundingClientRect().height;i.value=E.target?.scrollTop/P,g(),s()}function s(){const E=t.value,P=document.getElementById(h[h.length-1].id);if(!E||!P)return;const b=P.getBoundingClientRect().top-E.getBoundingClientRect().top+E.scrollTop-E.clientHeight/2,U=E.scrollHeight-E.clientHeight,X=(E.scrollTop-b)/Math.max(U-b,1);CA(Math.min(Math.max(X,0),1))}function o(E){t.value?.scrollBy({top:E.deltaY})}const a={left:`${Il.x*100}%`,top:`${(1-Il.y)*100}%`},l=!!Ed("cramer"),c=tu("phyllotaxis"),u=tu("field-and-forest"),f=tu("villages"),d="Zack Stout".toUpperCase().split(""),h=wd,_=Ie(h[0].id);function g(){const E=t.value;if(!E)return;const P=E.getBoundingClientRect().top+E.clientHeight/2;let y=h[0].id;for(const{id:b}of h){const U=document.getElementById(b);U&&U.getBoundingClientRect().top<=P&&(y=b)}y!==_.value&&p(y),_.value=y,bf.value=y!==h[0].id}function p(E){location.hash.startsWith("#/")||history.replaceState(history.state,"",`#${E}`)}function m(){const E=location.hash.slice(1);h.some(P=>P.id===E)&&Ei.set(t.value,{scrollTo:`#${E}`})}function S(E){return Ei.to(t.value,{scrollTo:`#${E}`,overwrite:!0})}function x(E){return h[h.findIndex(P=>P.id===E)+1]}let T=null;function L(E){const y=(T??h.findIndex(b=>b.id===_.value))+E;y<0||y>=h.length||(T=y,S(h[y].id).eventCallback("onComplete",()=>{T=null}))}function A(E){if(E.altKey||E.ctrlKey||E.metaKey||E.shiftKey)return;const P={ArrowDown:1,PageDown:1,ArrowUp:-1,PageUp:-1}[E.key];P&&(E.preventDefault(),L(P))}return Ci(()=>{m(),requestAnimationFrame(m),g(),s(),cg.on("scrollTop",()=>{S("start")}),window.addEventListener("keydown",A)}),ji(()=>{window.removeEventListener("keydown",A),u0(),bf.value=!1}),(E,P)=>(de(),ge(tt,null,[yt(RA,{progress:i.value},null,8,["progress"]),C("nav",OA,[C("div",kA,[BA,(de(!0),ge(tt,null,wt(Ve(h),y=>(de(),ge("button",{key:y.id,class:"dot-button group",title:y.label,"aria-label":y.label,"aria-current":y.id===_.value?"true":void 0,onClick:b=>S(y.id)},[C("span",{class:pt(["dot",{"dot-active":y.id===_.value}])},null,2)],8,zA))),128))])]),Ve(Dl)?(de(),ge("button",{key:0,class:"firework-button",style:a,"aria-label":"Set off a firework",onClick:P[0]||(P[0]=(...y)=>Ve(Lp)&&Ve(Lp)(...y)),onMouseenter:P[1]||(P[1]=y=>Ve(Ya)(!0)),onMouseleave:P[2]||(P[2]=y=>Ve(Ya)(!1)),onFocus:P[3]||(P[3]=y=>Ve(Ya)(!0)),onBlur:P[4]||(P[4]=y=>Ve(Ya)(!1)),onWheelPassive:o},null,32)):Vt("",!0),C("div",{class:"w-full overflow-scroll absolute inset-0 z-10 fade-under-header",ref_key:"scrollWrapper",ref:t,onScroll:r},[C("div",{class:"flex relative items-start justify-start flex-col w-1/2 content-container pb-[50vh]",ref_key:"mainContent",ref:e},[C("div",VA,[C("p",HA,he(Ve(d).join("")),1),GA,WA,C("div",$A,[C("a",{href:Ve(Nl)},he(Ve(ea)),9,XA),qA,C("a",{href:Ve(ta),target:"_blank",rel:"noopener"},"LinkedIn",8,YA)]),C("div",KA,[jA,C("button",{class:"start-button",onClick:P[5]||(P[5]=y=>S("stars"))}," Start the journey ↓ ")])]),C("div",ZA,[JA,QA,C("div",e2,[t2,n2,C("button",{class:"next-button",onClick:P[6]||(P[6]=y=>S(x("stars").id))}," Next: "+he(x("stars").label)+" ↓ ",1)])]),C("div",i2,[r2,s2,C("div",o2,[a2,C("p",null,[Ye(" I'm still climbing. Lately that means WebGL shaders (like this site's backgrounds) and "),l2,l?(de(),ge(tt,{key:0},[Ye(". One favorite: "),c2],64)):(de(),ge(tt,{key:1},[Ye(" →")],64))]),C("button",{class:"next-button",onClick:P[7]||(P[7]=y=>S(x("mountains").id))}," Next: "+he(x("mountains").label)+" ↓ ",1)])]),C("div",u2,[f2,d2,C("div",h2,[p2,Ve(c)?(de(),ge("p",m2,[Ye(" Some patterns are hiding in plain sight. A sunflower turns about 137.5° between one seed and the next: the golden angle. Give a population of plants that turn as their only gene, let the ones that pack their seeds best breed, and they "),g2])):Vt("",!0),Ve(u)?(de(),ge("p",_2,[Ye(" Give them a few more genes and they grow into trees, and then their neighbors start to matter. Alone in a field, they evolve into low, wide shrubs. Side by side in a forest, they "),v2])):Vt("",!0),C("button",{class:"next-button",onClick:P[8]||(P[8]=y=>S(x("forests").id))}," Next: "+he(x("forests").label)+" ↓ ",1)])]),C("div",x2,[y2,S2,C("div",b2,[M2,w2,Ve(f)?(de(),ge("p",E2,[Ye(" Good structure comes from local cooperation, not a master plan. In a cellular automaton, every cell follows one simple rule and sees only its neighbors, yet together they "),T2])):Vt("",!0),C("button",{class:"next-button",onClick:P[9]||(P[9]=y=>S(x("villages").id))}," Next: "+he(x("villages").label)+" ↓ ",1)])]),C("div",A2,[C2,R2,C("div",P2,[L2,C("button",{class:"next-button",onClick:P[10]||(P[10]=y=>S(x("tidepools").id))}," Next: "+he(x("tidepools").label)+" ↓ ",1)])]),C("div",I2,[D2,U2,C("div",N2,[F2,C("p",null,[Ye(" I'm looking for my next role in front-end or creative web development. If that sounds like a fit, let's talk: "),C("a",{class:"p-link",href:Ve(Nl)},he(Ve(ea)),9,O2),Ye(" · "),C("a",{class:"p-link",href:Ve(ta),target:"_blank",rel:"noopener"},"LinkedIn",8,k2)])])]),C("div",{class:"absolute bottom-16 rounded-md border border-white px-3 py-1 opacity-80 hover:opacity-100 cursor-pointer",onClick:P[11]||(P[11]=y=>S("start"))}," Return to Top ")],512)],544)],64))}}),nu=Zn(B2,[["__scopeId","data-v-4f67bc99"]]),ms=jt({__name:"ThemeBackground",props:{progress:{},page:{}},setup(n){const e=n,t=Ie(null);let i,r,s,o,a=null;const l=new yE,c=Ie(!1),u=Et(()=>{const E=Dt.value.uniforms?.uBg?.value;return E instanceof Ke?`rgb(${Math.round(E.r*255)}, ${Math.round(E.g*255)}, ${Math.round(E.b*255)})`:Dt.value.mode==="light"?"rgb(235, 235, 233)":"rgb(10, 10, 10)"}),f=()=>window.innerWidth<500,d=window.matchMedia("(prefers-reduced-motion: reduce)"),h=()=>!!Dt.value.animated&&!d.matches,_=()=>window.innerWidth/window.innerHeight,g={uTime:new Tt(0),uAspect:new Tt(_()),uProgress:new Tt(e.progress),uIsMobile:new Tt(f()?1:0),uAccent:new Tt(qs(e.page,Dt.value.mode).center),uAccentEdge:new Tt(qs(e.page,Dt.value.mode).edge)};function p(){const E=f()?1.5:1.6;return new hs(E*_(),E,80,80)}function m(){const E=new oi({vertexShader:Dt.value.vertexShader,fragmentShader:Dt.value.fragmentShader,uniforms:{...g,...Dt.value.uniforms},transparent:!0});return E.blending=wu,E}function S(){g.uProgress.value=e.progress,h()&&(g.uTime.value=l.getElapsedTime()),s.render(i,r)}function x(){if(T(),!h()){S();return}const E=()=>{S(),a=window.requestAnimationFrame(E)};E()}function T(){a!=null&&(window.cancelAnimationFrame(a),a=null)}function L(){g.uAspect.value=_(),g.uIsMobile.value=f()?1:0,o.geometry.dispose(),o.geometry=p(),r.aspect=_(),r.updateProjectionMatrix(),s.setSize(window.innerWidth,window.innerHeight),S()}Ci(()=>{if(!t.value)return;const E=document.createElement("canvas"),P=bd({canvas:E});if(!P){c.value=!0;return}s=P,t.value.appendChild(E),i=new rd,i.background=new Ke("rgb(10, 10, 10)"),o=new Xn(p(),m()),o.rotation.x=-Math.PI/2,i.add(o),r=new Dn(75,_(),.1,100),r.position.set(0,1,0),r.lookAt(0,0,0),i.add(r),s.setSize(window.innerWidth,window.innerHeight),s.setPixelRatio(Math.min(window.devicePixelRatio,2)),x(),window.addEventListener("resize",L),d.addEventListener("change",x)}),Kn(()=>e.progress,()=>{s&&!h()&&S()}),Kn(Dt,()=>{const E=qs(e.page,Dt.value.mode);g.uAccent.value=E.center,g.uAccentEdge.value=E.edge,o&&(o.material.dispose(),o.material=m(),x())}),ji(()=>{window.removeEventListener("resize",L),d.removeEventListener("change",x),T(),i&&Md(i),s?.dispose()});const A=Et(()=>({position:"absolute",right:0,top:0,width:"100%",height:"100%",zIndex:1,overflowX:"hidden",background:c.value?u.value:void 0}));return(E,P)=>(de(),ge("div",{ref_key:"bg",ref:t,style:bi(A.value)},[Vf(E.$slots,"default")],4))}}),z2=Symbol("footnotes");function PL(n){n&&(n.scrollIntoView({behavior:"smooth",block:"center"}),n.classList.remove("flash"),n.offsetWidth,n.classList.add("flash"))}const V2=n=>(ai("data-v-9eb9154e"),n=n(),li(),n),H2={class:"post"},G2={class:"notes","aria-label":"Notes"},W2=V2(()=>C("h3",null,"Notes",-1)),$2=jt({__name:"PostLayout",props:{post:{}},setup(n){const e=Ie(null);return Vm(z2,{count:0,list:e}),(t,i)=>(de(),ge("article",H2,[C("h1",null,he(t.post.title),1),C("h2",null,he(Ve(d0)(t.post.date)),1),Vf(t.$slots,"default",{},void 0,!0),C("section",G2,[W2,C("ol",{ref_key:"notesList",ref:e},null,512)])]))}}),X2=Zn($2,[["__scopeId","data-v-9eb9154e"]]),Bo=Ie(window.location.hash);window.addEventListener("hashchange",()=>{Bo.value=window.location.hash});const gs=n=>(ai("data-v-3fae74be"),n=n(),li(),n),q2={class:"h-full w-full relative"},Y2=gs(()=>C("div",{class:"text-4xl uppercase font-bold mb-8"},"writing",-1)),K2=gs(()=>C("hr",{class:"w-full mb-8"},null,-1)),j2=gs(()=>C("a",{href:"#/blog",class:"back mb-6"},"← All writing",-1)),Z2=gs(()=>C("hr",{class:"w-full mb-4"},null,-1)),J2=gs(()=>C("a",{href:"#/blog",class:"back"},"← All writing",-1)),Q2={key:1,class:"flex flex-col space-y-4"},eC=gs(()=>C("p",null,"There's no post here.",-1)),tC=gs(()=>C("a",{href:"#/blog"},"← All writing",-1)),nC=[eC,tC],iC={key:2,class:"index"},rC=["href"],sC={key:0,class:"draft"},oC={class:"date"},aC={class:"summary"},lC=jt({__name:"Blog",setup(n){const e=Ie(0),t=Ie();function i(o){const a=t.value?.getBoundingClientRect().height??1;e.value=o.target.scrollTop/a}const r=Et(()=>Bo.value.match(/^#\/blog\/([^/?#]+)/)?.[1]??null),s=Et(()=>r.value?Ed(r.value):void 0);return Kn(r,async()=>{await Wl(),t.value?.scrollTo(0,0)}),(o,a)=>(de(),ge("div",q2,[yt(ms,{progress:e.value,page:"writing"},null,8,["progress"]),C("div",{class:"w-full h-full flex flex-col justify-start items-start overflow-scroll absolute inset-0 z-[5] main pb-40 top-padding fade-under-header",ref_key:"mainContent",ref:t,onScroll:i},[Y2,K2,s.value?(de(),ge(tt,{key:0},[j2,(de(),ls(X2,{post:s.value,key:s.value.slug},{default:Dm(()=>[(de(),ls(Om(s.value.component)))]),_:1},8,["post"])),Z2,J2],64)):r.value?(de(),ge("div",Q2,nC)):(de(),ge("ul",iC,[(de(!0),ge(tt,null,wt(Ve(f0),l=>(de(),ge("li",{key:l.slug},[C("a",{href:`#/blog/${l.slug}`,class:"title"},he(l.title),9,rC),l.draft?(de(),ge("span",sC,"draft")):Vt("",!0),C("div",oC,he(Ve(d0)(l.date)),1),C("p",aC,he(l.summary),1)]))),128))]))],544)]))}}),iu=Zn(lC,[["__scopeId","data-v-3fae74be"]]),cC="Zack Stout",uC="Front-End Developer",fC="Minneapolis, MN",dC="www.zackstout.com",hC="https://www.zackstout.com",y0="I'm a front-end developer with eight years at Screenfeed, most recently as a senior developer, building Vue and TypeScript apps for digital signage. I'm at my best where product UI meets graphics and motion.",S0=[{label:"Languages",items:["TypeScript","JavaScript","HTML","CSS / Sass","Python"]},{label:"Front end",items:["Vue 3","Pinia","Vue Router","React","Tailwind CSS","Responsive design"]},{label:"Graphics & motion",items:["WebGL","Three.js","GLSL shaders","GSAP","SVG","HTML Canvas","D3.js"]},{label:"Back end",items:["Node","Express","REST APIs"]},{label:"Problem solving",items:["Data structures & algorithms","Algorithm puzzles (Advent of Code)","Mathematics (geometry, linear algebra)"]},{label:"Tools & practice",items:["Git & GitHub","Vite","Webpack","Vitest","Jest","Performance optimization"]}],b0=[{title:"Senior Developer",org:"Screenfeed",place:"Minneapolis, MN",dates:"Oct 2018 - Nov 2026",note:"Promoted from Front End Developer in 2025",bullets:["Built a Canva-style editor that lets customers design their own digital signage: a canvas of drag-and-drop widgets, each configurable in many ways.","Designed and built the editor's data connections, so widget text and values update live from sources like Google Sheets and uploaded CSVs. This included the UX for attaching a data source to any element on the canvas.","Built the editor's recursive, nested widgets: groups inside groups, each passing data and layout down to what's inside it.","Implemented designs for digital signage products, working with back-end developers to shape the data structures behind them.","Kept products responsive across screen sizes and fast on low-powered signage playback devices.","Built shared solutions used across products, such as data refreshing, and migrated state management from Vuex to Pinia.","Created detailed SVG and Canvas animations with GSAP."]},{title:"Web Dev Bootcamp Teaching Assistant",org:"University of Minnesota",place:"Minneapolis, MN",dates:"Feb 2018 - Oct 2018",bullets:["Helped bootcamp students debug full-stack JavaScript projects, led review sessions and graded assignments."]}],M0=[{degree:"Web Development Bootcamp",org:"Prime Digital Academy",place:"Minneapolis, MN",dates:"Aug 2017 - Jan 2018"},{degree:"BA Mathematics and Philosophy",org:"Reed College",place:"Portland, OR",dates:"Sep 2012 - Jan 2015"},{degree:"Undergraduate Work (Liberal Arts)",org:"Deep Springs College",place:"Deep Springs, CA",dates:"Sep 2010 - Jun 2012"}],pC="resume.pdf",mC="Zack-Stout-Resume.pdf",ci=n=>(ai("data-v-f6351fb0"),n=n(),li(),n),gC={class:"w-full h-full relative"},_C=ci(()=>C("div",{class:"text-4xl uppercase font-bold"},"about",-1)),vC={class:"flex flex-col mt-8 space-y-8"},xC=ci(()=>C("hr",null,null,-1)),yC={class:"px-2 space-y-4"},SC=ci(()=>C("p",null," I love exploring where math, art and nature meet: crafting animations, simulating natural processes and making art with code. ",-1)),bC=ci(()=>C("p",null," I live in Minneapolis with my fiancé and our wonderful dog, Apollo, and I enjoy playing guitar, carving linoleum block prints, photographing insects and plants, and scuba diving. ",-1)),MC=ci(()=>C("hr",null,null,-1)),wC={class:"p-2 space-y-8"},EC={class:"space-y-2"},TC=ci(()=>C("div",{class:"text-lg uppercase font-bold"},"skills",-1)),AC={class:"space-y-4"},CC={class:"w-44 shrink-0 font-bold"},RC={class:"space-y-2"},PC=ci(()=>C("div",{class:"text-lg uppercase font-bold"},"work experience",-1)),LC={class:"space-y-4"},IC={class:"flex justify-between"},DC={key:0,class:"italic opacity-80"},UC={class:"italic shrink-0 pl-4"},NC={class:"space-y-2"},FC=ci(()=>C("div",{class:"text-lg uppercase font-bold"},"education",-1)),OC={class:"space-y-4"},kC={class:"italic shrink-0 pl-4"},BC=ci(()=>C("hr",null,null,-1)),zC={class:"p-2 space-y-4"},VC=ci(()=>C("p",null," I'm looking for my next full-time role in front-end or creative web development, and I'm also open to freelance projects. I'd love to hear from you. ",-1)),HC=ci(()=>C("p",null," I'm based in Minneapolis and open to remote, hybrid or on-site work. ",-1)),GC=["href"],WC=["href","download"],$C=["href"],XC=["href"],qC=jt({__name:"Resume",setup(n){const e=Ie(0),t=Ie(null);function i(o){const a=t.value?.getBoundingClientRect().height;e.value=o.target?.scrollTop/a}const r={},s=b0.map(o=>({...o,bullets:[...o.bullets,...r[o.org]??[]]}));return(o,a)=>(de(),ge("div",gC,[yt(ms,{progress:e.value,page:"about"},null,8,["progress"]),C("div",{ref_key:"mainContent",ref:t,class:"w-full h-full flex flex-col justify-start items-start top-padding pb-24 overflow-scroll absolute inset-0 z-[5] main fade-under-header",onScroll:i},[_C,C("div",vC,[xC,C("div",yC,[C("p",null,he(Ve(y0)),1),SC,bC]),MC,C("div",wC,[C("div",EC,[TC,C("div",AC,[(de(!0),ge(tt,null,wt(Ve(S0),l=>(de(),ge("div",{key:l.label,class:"flex max-[500px]:flex-col max-[500px]:space-y-1"},[C("div",CC,he(l.label),1),C("div",null,he(l.items.join(", ")),1)]))),128))])]),C("div",RC,[PC,C("div",LC,[(de(!0),ge(tt,null,wt(Ve(s),l=>(de(),ge("div",{key:l.org+l.title},[C("div",IC,[C("div",null,[C("div",null,[C("b",null,he(l.title),1),Ye(" - "+he(l.org)+", "+he(l.place),1)]),l.note?(de(),ge("div",DC,he(l.note),1)):Vt("",!0)]),C("div",UC,he(l.dates),1)]),C("ul",null,[(de(!0),ge(tt,null,wt(l.bullets,c=>(de(),ge("li",{key:c,class:pt({todo:c.startsWith("[TODO")})},he(c),3))),128))])]))),128))])]),C("div",NC,[FC,C("div",OC,[(de(!0),ge(tt,null,wt(Ve(M0),l=>(de(),ge("div",{key:l.org,class:"flex justify-between"},[C("div",null,[C("div",null,[C("b",null,he(l.degree),1),Ye(" - "+he(l.org)+", "+he(l.place),1)])]),C("div",kC,he(l.dates),1)]))),128))])])]),BC,C("div",zC,[VC,HC,C("p",null,[Ye(" You can email me at "),C("a",{href:Ve(Nl)},he(Ve(ea)),9,GC),Ye(". ")]),C("p",null,[Ye(" You can also "),C("a",{href:Ve(pC),download:Ve(mC)},"download my résumé (PDF)",8,WC),Ye(". ")]),C("p",null,[Ye(" Here I am on "),C("a",{href:Ve(ta)},"LinkedIn",8,$C),Ye(" and "),C("a",{href:Ve(Ef)},"GitHub",8,XC),Ye(". ")])])])],544)]))}}),zp=Zn(qC,[["__scopeId","data-v-f6351fb0"]]),Ad=n=>(ai("data-v-24d9a544"),n=n(),li(),n),YC={class:"sheet"},KC={class:"headline"},jC={class:"contacts"},ZC=["href"],JC=Ad(()=>C("h2",null,"Skills",-1)),QC={class:"skill-label"},eR=Ad(()=>C("h2",null,"Experience",-1)),tR={class:"entry-head"},nR={class:"dates"},iR={key:0,class:"note"},rR=Ad(()=>C("h2",null,"Education",-1)),sR={class:"dates"},Vp="resume-print-font",oR=jt({__name:"ResumePrint",setup(n){const e=i=>i.replace(/^https?:\/\/(www\.)?/,"").replace(/\/$/,""),t=[{label:ea,href:Nl},{label:dC,href:hC},{label:e(ta),href:ta},{label:e(Ef),href:Ef}];return Ci(()=>{if(document.documentElement.classList.add("resume-print"),!document.getElementById(Vp)){const i=document.createElement("link");i.id=Vp,i.rel="stylesheet",i.href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:ital,wght@0,400;0,600;1,400&display=swap",document.head.appendChild(i)}}),zf(()=>document.documentElement.classList.remove("resume-print")),(i,r)=>(de(),ge("div",YC,[C("header",null,[C("h1",null,he(Ve(cC)),1),C("div",KC,he(Ve(uC))+" · "+he(Ve(fC)),1),C("div",jC,[(de(),ge(tt,null,wt(t,s=>C("a",{key:s.href,href:s.href},he(s.label),9,ZC)),64))])]),C("section",null,[C("p",null,he(Ve(y0)),1)]),C("section",null,[JC,(de(!0),ge(tt,null,wt(Ve(S0),s=>(de(),ge("div",{key:s.label,class:"skill-row"},[C("div",QC,he(s.label),1),C("div",null,he(s.items.join(", ")),1)]))),128))]),C("section",null,[eR,(de(!0),ge(tt,null,wt(Ve(b0),s=>(de(),ge("div",{key:s.org+s.title,class:"entry"},[C("div",tR,[C("div",null,[C("b",null,he(s.title),1),Ye(" · "+he(s.org)+", "+he(s.place),1)]),C("div",nR,he(s.dates),1)]),s.note?(de(),ge("div",iR,he(s.note),1)):Vt("",!0),C("ul",null,[(de(!0),ge(tt,null,wt(s.bullets,o=>(de(),ge("li",{key:o},he(o),1))),128))])]))),128))]),C("section",null,[rR,(de(!0),ge(tt,null,wt(Ve(M0),s=>(de(),ge("div",{key:s.org,class:"entry-head school"},[C("div",null,[C("b",null,he(s.degree),1),Ye(" · "+he(s.org)+", "+he(s.place),1)]),C("div",sR,he(s.dates),1)]))),128))])]))}}),Hp=Zn(oR,[["__scopeId","data-v-24d9a544"]]),aR={key:0,class:"placeholder"},lR={class:"font-bold uppercase tracking-wider"},cR={class:"path"},uR=["src","poster","aria-label","controls"],fR=["src","alt"],dR=jt({__name:"MediaTile",props:{media:{},aspect:{}},setup(n){const e=n,t=Ie(null),i=Ie(!1),r=!1,s=window.matchMedia("(prefers-reduced-motion: reduce)").matches,o=e.media.fit&&!(s&&eu(e.media))?e.media.fit:void 0,a=o&&{transform:`translate(${o.shift?.[0]??0}%, ${o.shift?.[1]??0}%) scale(${o.scale})`};let l=null;return Ci(()=>{s||!t.value||(l=new IntersectionObserver(([c])=>{const u=t.value;u&&(c.isIntersecting?u.play().catch(()=>{}):u.pause())},{threshold:.25}),l.observe(t.value))}),ji(()=>l?.disconnect()),(c,u)=>Ve(r)||!i.value?(de(),ge("div",{key:0,class:"frame",style:bi({aspectRatio:e.aspect??"1 / 1",background:Ve(o)?.fill})},[e.media.pending||i.value?(de(),ge("div",aR,[C("div",lR,he(Ve(eu)(e.media)?"Video":"Screenshot")+he(i.value&&!e.media.pending?" missing":""),1),C("div",null,he(e.media.alt),1),C("div",cR,he(e.media.src),1)])):Ve(eu)(e.media)?(de(),ge("video",{key:1,ref_key:"video",ref:t,src:e.media.src,poster:e.media.poster,"aria-label":e.media.alt,controls:Ve(s),style:bi(Ve(a)),muted:"",loop:"",playsinline:"",preload:"metadata",onError:u[0]||(u[0]=f=>i.value=!0)},null,44,uR)):(de(),ge("img",{key:2,src:e.media.src,alt:e.media.alt,loading:"lazy",decoding:"async",style:bi(Ve(a)),onError:u[1]||(u[1]=f=>i.value=!0)},null,44,fR))],4)):Vt("",!0)}}),hR=Zn(dR,[["__scopeId","data-v-29730737"]]),w0=n=>(ai("data-v-d243d943"),n=n(),li(),n),pR={class:"w-full h-full relative"},mR=w0(()=>C("div",{class:"text-4xl uppercase font-bold mb-6"},"Projects",-1)),gR=w0(()=>C("p",{class:"max-w-3xl mb-8"},[Ye(" Professional work first, then personal projects, each tied to a section of the story on the "),C("a",{href:"#start"},"home page"),Ye(". More experiments are on my "),C("a",{href:"https://github.com/zackstout",target:"_blank",rel:"noopener"},"GitHub"),Ye(". ")],-1)),_R={class:"text-lg uppercase font-bold mt-10 mb-4"},vR={class:"flex flex-col space-y-5"},xR=["id"],yR={key:0,class:"text-xs uppercase tracking-wider opacity-60"},SR={class:"text-base font-bold"},bR={key:2,class:"flex flex-wrap gap-2"},MR={key:3,class:"flex flex-wrap gap-x-5 gap-y-1"},wR=["href","target","rel"],ER=jt({__name:"Projects",setup(n){const e=Ie(0),t=Ie(null);function i(a){const l=t.value?.getBoundingClientRect().height;e.value=a.target?.scrollTop/l}const r=a=>!a.startsWith("#"),s=a=>(a.mediaAspect??"1 / 1")==="1 / 1",o=a=>Math.min(a.media?.length??1,s(a)?3:2);return(a,l)=>(de(),ge("div",pR,[yt(ms,{progress:e.value,page:"projects"},null,8,["progress"]),C("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col space-y-2 overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:t,onScroll:i},[mR,gR,(de(!0),ge(tt,null,wt(Ve(NA),(c,u)=>(de(),ge("section",{key:c.title,class:"w-full max-w-3xl mb-12"},[C("hr",{class:pt(["divider",{"mt-8":u>0}])},null,2),C("div",_R,he(c.title),1),C("div",vR,[(de(!0),ge(tt,null,wt(c.projects,f=>(de(),ge("article",{id:f.id,key:f.id,class:"card"},[Ve(Fp)(f)?(de(),ge("div",yR,he(Ve(Fp)(f)),1)):Vt("",!0),C("div",SR,he(f.title),1),C("p",null,he(f.summary),1),f.media?.length?(de(),ge("div",{key:1,class:pt(["media-grid",[`cols-${o(f)}`,{square:s(f)}]])},[(de(!0),ge(tt,null,wt(f.media,d=>(de(),ls(hR,{key:d.src,media:d,aspect:f.mediaAspect},null,8,["media","aspect"]))),128))],2)):Vt("",!0),f.tech.length?(de(),ge("div",bR,[(de(!0),ge(tt,null,wt(f.tech,d=>(de(),ge("span",{key:d,class:"tag"},he(d),1))),128))])):Vt("",!0),f.links.length?(de(),ge("div",MR,[(de(!0),ge(tt,null,wt(f.links,d=>(de(),ge("a",{key:d.href,href:d.href,target:r(d.href)?"_blank":void 0,rel:r(d.href)?"noopener":void 0},he(d.label)+" →",9,wR))),128))])):Vt("",!0)],8,xR))),128))])]))),128))],544)]))}}),Gp=Zn(ER,[["__scopeId","data-v-d243d943"]]),TR={class:"w-full h-full flex justify-start items-start p-40"},AR=C("div",{class:"text-5xl uppercase font-bold"},"Oops! not found",-1),CR=[AR],RR=jt({__name:"NotFound",setup(n){return(e,t)=>(de(),ge("div",TR,CR))}});function Fl(n){let e=n*2654435769;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var PR=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}`,LR=`uniform sampler2D uState;
uniform float uN;

uniform float uBirth;
uniform float uSurvive;

varying vec2 vUv;

float alive(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 0.0;
  return step(0.5, texture2D(uState, (cell + 0.5) / uN).r);
}

float bit(float mask, float n) {
  return mod(floor(mask / exp2(n) + 0.001), 2.0);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  float self = step(0.5, state.r);

  float n = 0.0;
  for (int dx = -1; dx <= 1; dx++) {
    for (int dy = -1; dy <= 1; dy++) {
      if (dx == 0 && dy == 0) continue;
      n += alive(cell + vec2(float(dx), float(dy)));
    }
  }

  float next = self > 0.5 ? bit(uSurvive, n) : bit(uBirth, n);
  float age = next == self ? min(state.g + 1.0 / 255.0, 1.0) : 0.0;
  gl_FragColor = vec4(next, age, 0.0, 1.0);
}`,IR=`uniform sampler2D uState;
uniform float uN;
uniform vec2 uCenter; 
uniform float uRadius; 
uniform float uDensity;
uniform float uSalt;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7)) + uSalt * 17.13) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  if (length(cell + 0.5 - uCenter) < uRadius && hash(cell) < uDensity) {
    state = vec4(1.0, 0.0, 0.0, 1.0);
  }
  gl_FragColor = state;
}`,DR=`uniform sampler2D uState;
uniform float uN;

varying vec2 vUv;

#define ROLE_GROUND 0.0
#define ROLE_COURT 0.25
#define ROLE_WALL 0.5
#define ROLE_ROOF 0.75

#define REACH 32

float alive(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 0.0;
  return step(0.5, texture2D(uState, (cell + 0.5) / uN).r);
}

float hitsWall(vec2 cell, vec2 dir) {
  bool diagonal = dir.x != 0.0 && dir.y != 0.0;
  for (int k = 1; k <= REACH; k++) {
    vec2 p = cell + dir * float(k);
    if (alive(p) > 0.5) return 1.0;
    if (diagonal && alive(p - vec2(dir.x, 0.0)) > 0.5) return 1.0;
  }
  return 0.0;
}

float settledGround(vec2 cell) {
  if (cell.x < 0.0 || cell.y < 0.0 || cell.x >= uN || cell.y >= uN) return 1.0;
  vec4 s = texture2D(uState, (cell + 0.5) / uN);
  return s.r < 0.5 && s.g * 255.0 > 6.0 ? 1.0 : 0.0;
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  float role;
  float frontier = 0.0;

  if (state.r > 0.5) {
    
    float n4 = alive(cell + vec2(1.0, 0.0)) + alive(cell - vec2(1.0, 0.0))
      + alive(cell + vec2(0.0, 1.0)) + alive(cell - vec2(0.0, 1.0));
    role = n4 < 4.0 ? ROLE_WALL : ROLE_ROOF;
    frontier = max(
      max(settledGround(cell + vec2(1.0, 0.0)), settledGround(cell - vec2(1.0, 0.0))),
      max(settledGround(cell + vec2(0.0, 1.0)), settledGround(cell - vec2(0.0, 1.0))));
  } else {
    
    float hits = hitsWall(cell, vec2(1.0, 0.0)) + hitsWall(cell, vec2(-1.0, 0.0))
      + hitsWall(cell, vec2(0.0, 1.0)) + hitsWall(cell, vec2(0.0, -1.0))
      + hitsWall(cell, vec2(1.0, 1.0)) + hitsWall(cell, vec2(-1.0, 1.0))
      + hitsWall(cell, vec2(1.0, -1.0)) + hitsWall(cell, vec2(-1.0, -1.0));
    role = hits > 7.5 ? ROLE_COURT : ROLE_GROUND;
  }

  gl_FragColor = vec4(role, state.g, frontier, 1.0);
}`,UR=`uniform sampler2D uRoles;
uniform float uN;
uniform vec3 uGround;
uniform vec3 uCourt;
uniform vec3 uWall;
uniform vec3 uRoof;

uniform vec3 uNew;

uniform float uGroundGrain;

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 roles = texture2D(uRoles, (cell + 0.5) / uN);
  float role = roles.r;
  float age = roles.g * 255.0;
  float grain = hash(cell) - 0.5;

  vec3 color;
  if (role < 0.125) {
    color = uGround * (1.0 + grain * uGroundGrain);
  } else if (role < 0.375) {
    
    color = uCourt * (1.0 + grain * 0.25);
  } else {
    color = (role < 0.625 ? uWall : uRoof) * (1.0 + grain * 0.08);
    
    if (roles.b > 0.5) color = mix(uNew, color, smoothstep(0.0, 10.0, age));
  }

  gl_FragColor = vec4(color, 1.0);
}`,NR=`uniform sampler2D uState;

uniform sampler2D uSeed;
uniform float uN;

uniform float uRow;

uniform float uRule;

varying vec2 vUv;

float alive(float x, float y) {
  x = mod(x + uN, uN);
  return step(0.5, texture2D(uState, (vec2(x, y) + 0.5) / uN).r);
}

float bit(float mask, float n) {
  return mod(floor(mask / exp2(n) + 0.001), 2.0);
}

void main() {
  vec2 cell = floor(vUv * uN);
  
  float row = uN - 1.0 - cell.y;

  if (row < uRow - 0.5) {
    
    gl_FragColor = texture2D(uState, (cell + 0.5) / uN);
  } else if (row > uRow + 0.5) {
    
    gl_FragColor = vec4(0.0, 1.0, 0.0, 1.0);
  } else if (row < 0.5) {
    float s = step(0.5, texture2D(uSeed, vec2((cell.x + 0.5) / uN, 0.5)).r);
    gl_FragColor = vec4(s, 1.0, 0.0, 1.0);
  } else {
    float above = cell.y + 1.0;
    float pattern = 4.0 * alive(cell.x - 1.0, above) + 2.0 * alive(cell.x, above) + alive(cell.x + 1.0, above);
    gl_FragColor = vec4(bit(uRule, pattern), 1.0, pattern / 7.0, 1.0);
  }
}`,FR=`uniform sampler2D uState;
uniform float uN;
uniform vec3 uGround;

uniform vec3 uSeedColor;

uniform vec3 uColors[8];

varying vec2 vUv;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
}

void main() {
  vec2 cell = floor(vUv * uN);
  vec4 state = texture2D(uState, (cell + 0.5) / uN);
  vec3 color = uGround;

  if (state.r > 0.5) {
    if (cell.y > uN - 1.5) {
      color = uSeedColor;
    } else {
      int pattern = int(floor(state.b * 7.0 + 0.5));
      for (int i = 0; i < 8; i++) {
        if (i == pattern) color = uColors[i];
      }
    }
    color *= 1.0 + (hash(cell) - 0.5) * 0.1;

    
    vec2 f = fract(vUv * uN);
    float edge = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
    float px = fwidth(vUv.x * uN);
    color = mix(uGround, color, smoothstep(0.0, px, edge - 0.08));
  }

  gl_FragColor = vec4(color, 1.0);
}`;const Cd=n=>(ai("data-v-f3a6a5aa"),n=n(),li(),n),OR={class:"w-full h-full relative"},kR=Cd(()=>C("div",{class:"text-4xl uppercase font-bold mb-2"},"Villages",-1)),BR={key:0,class:"max-w-2xl mb-6 opacity-80"},zR={key:1,class:"max-w-2xl mb-6 opacity-80"},VR={key:2,class:"w-full max-w-2xl map map-fallback"},HR={key:3,class:"w-full max-w-2xl"},GR={class:"flex flex-wrap gap-2 mb-3",role:"group","aria-label":"Mode"},WR=["aria-pressed"],$R=["aria-pressed"],XR={key:0,class:"flex flex-wrap gap-2 mb-3",role:"group","aria-label":"Rule"},qR=["aria-pressed","title","onClick"],YR={class:"flex flex-wrap items-center gap-2 mb-3",role:"group","aria-label":"Rule"},KR=["aria-pressed","title","onClick"],jR={class:"ml-auto text-sm flex items-center gap-2"},ZR=["value"],JR=["aria-label"],QR=["aria-pressed","title","onClick"],eP={class:"flex gap-px"},tP={class:"text-[10px] opacity-60 tabular-nums"},nP={class:"flex flex-wrap items-center gap-2 mb-3"},iP=Cd(()=>C("span",{class:"text-sm opacity-70"},"Start",-1)),rP=Cd(()=>C("span",{class:"text-sm opacity-70 ml-4"},"Color",-1)),sP=["aria-label"],oP={class:"flex flex-wrap items-center gap-2 mt-3"},aP={key:1,class:"ml-auto text-xs opacity-60 tabular-nums"},lP={key:2,class:"ml-auto text-xs opacity-60 tabular-nums"},cP=12,ru=400,uP=150,fP=60,dP="anneal",hP=jt({__name:"Villages",setup(n){const e=[{id:"anneal",name:"Islands",birth:[4,6,7,8],survive:[3,5,6,7,8],blurb:"B4678/S35678",seeding:{count:30,radius:[5,20],density:[.3,.55]},palette:{dark:{ground:"#123247",court:"#2f9c9a",wall:"#86b86a",roof:"#3d7448",fresh:"#d9f2ec",groundGrain:.14},light:{ground:"#a9cfe0",court:"#5fbcb4",wall:"#5d9a4a",roof:"#8cbf72",fresh:"#ffffff",groundGrain:.06}}},{id:"maze",name:"Maze",birth:[3],survive:[1,2,3,4,5],blurb:"B3/S12345",seeding:{count:5,radius:[3,6],density:[.4,.5]}},{id:"morley",name:"Dancers",birth:[3,6,8],survive:[2,4,5],blurb:"B368/S245",seeding:{count:25,radius:[5,9],density:[.2,.55]}},{id:"diamonds",name:"Caverns",birth:[3,5,6,7,8],survive:[5,6,7,8],blurb:"B35678/S5678",seeding:{count:12,radius:[5,34],density:[.48,.8]}},{id:"walled",name:"Enclaves",birth:[4,5,6,7,8],survive:[2,3,4,5],blurb:"B45678/S2345",seeding:{count:16,radius:[6,14],density:[.5,.6]}}],t=pe=>pe.reduce((Ae,ke)=>Ae|1<<ke,0),i=[{rule:30,name:"Chaos"},{rule:90,name:"Sierpinski"},{rule:110,name:"Computer"},{rule:184,name:"Traffic"},{rule:150,name:"Fractal"},{rule:45,name:"Weave"}],r=[7,6,5,4,3,2,1,0].map(pe=>({p:pe,bits:[pe>>2&1,pe>>1&1,pe&1]})),s={"2d":192,"1d":128};let o=s["2d"];const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=Ie(0),c=Ie(null),u=Ie(null),f=Ie(Math.max(0,e.findIndex(pe=>pe.id===dP))),d=Et(()=>e[f.value]),h=Ie(!a),_=Ie(0),g=Ie(1),p=Ie("2d"),m=Ie(30),S=Ie("single"),x=Ie("pattern"),T=Et(()=>m.value.toString(2).padStart(8,"0"));function L(pe){const Ae=c.value?.getBoundingClientRect().height??1;l.value=pe.target.scrollTop/Ae}let A,E,P,y,b,U,X=new Uint8Array(o*4),H=new dp(X,o,1,Fn),Z=null;const ae=Ie(!1);let j=null,ne=0,$=0,Se=0;const ye=()=>new Mr(o,o,{minFilter:sn,magFilter:sn,depthBuffer:!1}),_e=(pe,Ae)=>new oi({vertexShader:PR,fragmentShader:pe,uniforms:Ae}),De=_e(LR,{uState:{value:null},uN:{value:o},uBirth:{value:0},uSurvive:{value:0}}),je=_e(IR,{uState:{value:null},uN:{value:o},uCenter:{value:new lt},uRadius:{value:6},uDensity:{value:.5},uSalt:{value:0}}),ee=_e(DR,{uState:{value:null},uN:{value:o}}),fe=_e(UR,{uRoles:{value:null},uN:{value:o},uGround:{value:new Ke},uCourt:{value:new Ke},uWall:{value:new Ke},uRoof:{value:new Ke},uNew:{value:new Ke},uGroundGrain:{value:0}}),Ee=_e(NR,{uState:{value:null},uSeed:{value:H},uN:{value:o},uRow:{value:0},uRule:{value:30}}),we=_e(FR,{uState:{value:null},uN:{value:o},uGround:{value:new Ke},uSeedColor:{value:new Ke},uColors:{value:Array.from({length:8},()=>new Ke)}}),Oe=[De,je,ee,fe,Ee,we],ze={dark:["#e07cc2","#f0a04b","#4fc1b0","#e8645a","#5b9cf0","#e8d35a","#9a7cf0","#7cc96b"],light:["#b8478f","#d07a1e","#1f8f82","#c8423a","#2f6fc4","#a88a0c","#6e4fc8","#4f9a3e"]},$e=Et(()=>ze[Dt.value.mode]),it={dark:{ground:"#141519",court:"#f0b45c",wall:"#a49c90",roof:"#4c4741"},light:{ground:"#ebe7df",court:"#e39a3b",wall:"#5d554c",roof:"#b3a693"}};function k(pe,Ae){const ke=parseInt(Ae.slice(1),16);pe.setRGB((ke>>16&255)/255,(ke>>8&255)/255,(ke&255)/255)}const I=()=>p.value==="2d";function N(){const pe=Dt.value.mode,Ae=it[pe],ke=I()&&d.value.palette?.[pe]||Ae,ct=fe.uniforms;k(ct.uGround.value,ke.ground),k(ct.uCourt.value,ke.court),k(ct.uWall.value,ke.wall),k(ct.uRoof.value,ke.roof),ke.fresh?k(ct.uNew.value,ke.fresh):ct.uNew.value.copy(qs("projects",pe).center),ct.uGroundGrain.value=ke.groundGrain??0;const $t=we.uniforms;k($t.uGround.value,Ae.ground),k($t.uSeedColor.value,Ae.wall),ze[pe].forEach((Ri,fi)=>k($t.uColors.value[fi],Ri))}function K(){De.uniforms.uBirth.value=t(d.value.birth),De.uniforms.uSurvive.value=t(d.value.survive),Ee.uniforms.uRule.value=m.value}const Y=()=>b[0];function z(pe,Ae){y.material=pe,A.setRenderTarget(Ae),A.render(E,P)}function V(pe){pe.uniforms.uState.value=b[0].texture,z(pe,b[1]),b.reverse()}function B(){if(p.value==="1d"){if(_.value>=o)return;Ee.uniforms.uRow.value=_.value,V(Ee)}else V(De);_.value+=1}function w(){if(p.value==="1d"&&x.value==="pattern"){we.uniforms.uState.value=Y().texture,z(we,null);return}ee.uniforms.uState.value=Y().texture,z(ee,U),fe.uniforms.uRoles.value=U.texture,z(fe,null)}function v(pe,Ae,ke,ct){const $t=je.uniforms;$t.uCenter.value.set(pe,Ae),$t.uRadius.value=ke,$t.uDensity.value=ct,$t.uSalt.value=Se=(Se+1)%1e3,V(je)}function M(){for(const pe of b)A.setRenderTarget(pe),A.setClearColor(0,0),A.clear()}function D(){if(a){for(let pe=0;pe<uP;pe++)B();ne=0}else ne=ru;w()}function F(){X.fill(0);const pe=Fl(g.value);for(let Ae=0;Ae<o;Ae++){const ke=S.value==="single"?Ae===o>>1:pe()<.5;X[Ae*4]=ke?255:0}H.needsUpdate=!0}function O(pe){if(M(),_.value=0,pe){for(let Ae=0;Ae<o;Ae++)B();ne=0}else ne=o;w()}function J(){F(),O(a)}function Q(pe){m.value=Math.max(0,Math.min(255,Math.round(pe)||0)),K(),O(!0)}function te(pe){Q(m.value^1<<pe)}function le(pe){S.value=pe,J()}function se(pe){x.value=pe,w()}function me(pe){const Ae=Math.max(0,Math.min(o-1,Math.floor(pe)))*4;X[Ae]=X[Ae]?0:255,H.needsUpdate=!0,O(!0)}function Ue(){o=s[p.value];for(const pe of[...b,U])pe.setSize(o,o);for(const pe of Oe)pe.uniforms.uN&&(pe.uniforms.uN.value=o);H.dispose(),X=new Uint8Array(o*4),H=new dp(X,o,1,Fn),Ee.uniforms.uSeed.value=H}function Ce(pe){p.value!==pe&&(p.value=pe,Ue(),N(),ve())}function ve(){if(p.value==="1d")return J();const pe=Fl(g.value);M(),_.value=0;const Ae=o*.12,{count:ke,radius:ct,density:$t}=d.value.seeding,Ri=([fi,Zi])=>fi+pe()*(Zi-fi);for(let fi=0;fi<ke;fi++){const Zi=Ae+pe()*(o-2*Ae),ma=Ae+pe()*(o-2*Ae);v(Zi,ma,Ri(ct),Ri($t))}D()}function Re(){g.value+=1,ve()}function Pe(){h.value=!1,B(),w()}function Je(){h.value=!h.value,h.value&&ne===0&&(ne=p.value==="1d"?o-_.value:ru)}function G(pe){f.value=pe,K(),N(),ve()}function xe(pe){if(Z=requestAnimationFrame(xe),!h.value||ne<=0){$=pe;return}const Ae=p.value==="1d"?fP:cP,ke=Math.min(Math.floor((pe-$)*Ae/1e3),4,ne);if(!(ke<1)){$=ke===4?pe:$+ke*1e3/Ae;for(let ct=0;ct<ke;ct++)B();ne-=ke,w()}}let ce=!1,ue=null;function Me(pe){const Ae=pe.currentTarget.getBoundingClientRect();return{x:(pe.clientX-Ae.left)/Ae.width*o,y:(1-(pe.clientY-Ae.top)/Ae.height)*o}}function He(pe){const Ae=Me(pe);ue&&Math.hypot(Ae.x-ue.x,Ae.y-ue.y)<4||(ue=Ae,v(Ae.x,Ae.y,5,.55),a?w():(ne=ru,h.value||w()))}function rt(pe){if(p.value==="1d")return me(Me(pe).x);ce=!0,ue=null,pe.currentTarget.setPointerCapture(pe.pointerId),He(pe)}function Rt(pe){ce&&He(pe)}function Ot(){ce=!1}function ot(){if(!u.value)return;const pe=u.value.clientWidth;A.setSize(pe,pe,!1),w()}return Ci(()=>{if(!u.value)return;const pe=document.createElement("canvas"),Ae=bd({canvas:pe,antialias:!1});if(!Ae){ae.value=!0;return}A=Ae,pe.className="map-canvas",u.value.appendChild(pe),A.setPixelRatio(Math.min(window.devicePixelRatio,2)),A.autoClear=!1,E=new rd,P=new kg(-1,1,1,-1,0,1),y=new Xn(new hs(2,2),De),E.add(y),b=[ye(),ye()],U=ye(),N(),K(),ot(),ve(),j=new ResizeObserver(ot),j.observe(u.value),Z=requestAnimationFrame(xe)}),Kn(Dt,()=>{N(),A&&w()}),ji(()=>{Z!=null&&cancelAnimationFrame(Z),j?.disconnect(),b?.forEach(pe=>pe.dispose()),U?.dispose(),H.dispose(),y?.geometry.dispose(),Oe.forEach(pe=>pe.dispose()),A?.dispose()}),(pe,Ae)=>(de(),ge("div",OR,[yt(ms,{progress:l.value,page:"projects"},null,8,["progress"]),C("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:c,onScroll:L},[kR,p.value==="2d"?(de(),ge("p",BR," A town that builds itself. Every cell follows the same rule and only looks at its eight neighbors. Click or drag on the map to found a settlement. ")):(de(),ge("p",zR," The simpler case: one row of cells, where each cell looks only at itself and its two neighbors. Each row below is the next generation. Click a box in the rule to flip it, or click the map to flip a cell in the starting row. ")),ae.value?(de(),ge("div",VR," This browser can't run WebGL, so the map can't be shown. ")):(de(),ge("div",HR,[C("div",GR,[C("button",{class:pt(["btn",{active:p.value==="1d"}]),"aria-pressed":p.value==="1d",onClick:Ae[0]||(Ae[0]=ke=>Ce("1d"))},"1D · two neighbors",10,WR),C("button",{class:pt(["btn",{active:p.value==="2d"}]),"aria-pressed":p.value==="2d",onClick:Ae[1]||(Ae[1]=ke=>Ce("2d"))},"2D · eight neighbors",10,$R)]),p.value==="2d"?(de(),ge("div",XR,[(de(),ge(tt,null,wt(e,(ke,ct)=>C("button",{key:ke.id,class:pt(["btn",{active:ct===f.value}]),"aria-pressed":ct===f.value,title:ke.blurb,onClick:$t=>G(ct)},he(ke.name),11,qR)),64))])):(de(),ge(tt,{key:1},[C("div",YR,[(de(),ge(tt,null,wt(i,ke=>C("button",{key:ke.rule,class:pt(["btn",{active:ke.rule===m.value}]),"aria-pressed":ke.rule===m.value,title:ke.name,onClick:ct=>Q(ke.rule)},he(ke.rule),11,KR)),64)),C("label",jR,[Ye(" Rule "),C("input",{type:"number",min:"0",max:"255",class:"btn w-20 tabular-nums",value:m.value,onChange:Ae[2]||(Ae[2]=ke=>Q(+ke.target.value))},null,40,ZR)])]),C("div",{class:"legend mb-3",role:"group","aria-label":`Rule ${m.value} table`},[(de(!0),ge(tt,null,wt(Ve(r),({p:ke,bits:ct})=>(de(),ge("button",{key:ke,class:"case","aria-pressed":!!(m.value>>ke&1),title:`${ct.join("")} → ${m.value>>ke&1}`,onClick:$t=>te(ke)},[C("span",eP,[(de(!0),ge(tt,null,wt(ct,($t,Ri)=>(de(),ge("span",{key:Ri,class:pt(["tile",{on:$t}])},null,2))),128))]),C("span",{class:pt(["tile",{on:m.value>>ke&1}]),style:bi(m.value>>ke&1?{background:$e.value[ke]}:{})},null,6),C("span",tP,he(m.value>>ke&1),1)],8,QR))),128))],8,JR),C("div",nP,[iP,C("button",{class:pt(["btn",{active:S.value==="single"}]),onClick:Ae[3]||(Ae[3]=ke=>le("single"))},"One cell",2),C("button",{class:pt(["btn",{active:S.value==="random"}]),onClick:Ae[4]||(Ae[4]=ke=>le("random"))},"Random",2),rP,C("button",{class:pt(["btn",{active:x.value==="pattern"}]),onClick:Ae[5]||(Ae[5]=ke=>se("pattern"))},"By neighborhood",2),C("button",{class:pt(["btn",{active:x.value==="town"}]),onClick:Ae[6]||(Ae[6]=ke=>se("town"))},"Town",2)])],64)),C("div",{ref_key:"mapEl",ref:u,class:pt(["map",{"map-1d":p.value==="1d"}]),onPointerdown:rt,onPointermove:Rt,onPointerup:Ot,onPointercancel:Ot,role:"img","aria-label":p.value==="1d"?`Elementary automaton, rule ${m.value}`:`Town map grown by the ${d.value.name} rule`},null,42,sP),C("div",oP,[C("button",{class:"btn",onClick:Je},he(h.value?"Pause":"Play"),1),C("button",{class:"btn",onClick:Pe},"Step"),C("button",{class:"btn",onClick:ve},"Reset"),p.value==="2d"||S.value==="random"?(de(),ge("button",{key:0,class:"btn",onClick:Re},"Reroll")):Vt("",!0),p.value==="2d"?(de(),ge("span",aP,he(d.value.blurb)+" · generation "+he(_.value),1)):(de(),ge("span",lP," Rule "+he(m.value)+" = "+he(T.value)+" in binary · row "+he(_.value),1))])]))],544)]))}}),Wp=Zn(hP,[["__scopeId","data-v-f3a6a5aa"]]),E0=Math.PI/180,T0=Math.sqrt(2*Math.PI/Math.sqrt(3));function pP(n,e){const t=[];for(let i=0;i<e;i++){const r=Math.sqrt(i+.5),s=i*n*E0;t.push({x:r*Math.cos(s),y:r*Math.sin(s)})}return t}let os=new Float64Array(0),uo=new Float64Array(0),$r=new Float64Array(0);function A0(n,e){os.length<e&&(os=new Float64Array(e),uo=new Float64Array(e),$r=new Float64Array(e));for(let t=0;t<e;t++){const i=Math.sqrt(t+.5),r=t*n*E0;os[t]=i*Math.cos(r),uo[t]=i*Math.sin(r)}}function C0(n,e){A0(n,e);let t=1/0;for(let i=1;i<e;i++){const r=os[i],s=uo[i];for(let o=0;o<i;o++){const a=os[o]-r,l=uo[o]-s,c=a*a+l*l;c<t&&(t=c)}}return Math.sqrt(t)/T0}function mP(n,e){A0(n,e),$r.fill(1/0,0,e);for(let i=1;i<e;i++)for(let r=0;r<i;r++){const s=os[r]-os[i],o=uo[r]-uo[i],a=s*s+o*o;a<$r[r]&&($r[r]=a),a<$r[i]&&($r[i]=a)}const t=new Float64Array(e);for(let i=0;i<e;i++)t[i]=Math.sqrt($r[i])/T0;return t}const Vr=180*(3-Math.sqrt(5)),hl={population:50,seedsStart:30,seeds:300,growGenerations:100,elite:2,tournament:3,mutation:6,mutationFloor:.02,mutationDecay:.94};function gP(n){const e=(n%360+360)%360;return e>180?360-e:e}function R0(n){return n.sort((e,t)=>t.fitness-e.fitness)}function Tf(n,e){return{theta:n,fitness:C0(n,e)}}function P0(n,e){const t=e.growGenerations>0?Math.min(1,n/e.growGenerations):1;return Math.round(e.seedsStart+(e.seeds-e.seedsStart)*t)}function _P(n){return Math.sqrt(-2*Math.log(1-n()))*Math.cos(2*Math.PI*n())}function $p(n,e=hl){const t=Fl(n),i=P0(0,e),r=[];for(let s=0;s<e.population;s++)r.push(Tf(t()*180,i));return{settings:e,generation:0,seeds:i,plants:R0(r),mutation:e.mutation,random:t}}function Xp(n){let e=n.plants[Math.floor(n.random()*n.plants.length)];for(let t=1;t<n.settings.tournament;t++){const i=n.plants[Math.floor(n.random()*n.plants.length)];i.fitness>e.fitness&&(e=i)}return e}function vP(n){const{settings:e,random:t}=n,i=P0(n.generation+1,e),r=n.plants.slice(0,e.elite),s=i===n.seeds?r:r.map(o=>Tf(o.theta,i));for(;s.length<e.population;){const o=Xp(n).theta,a=Xp(n).theta,l=-.25+1.5*t(),c=o+(a-o)*l+_P(t)*n.mutation;s.push(Tf(gP(c),i))}return{...n,generation:n.generation+1,seeds:i,plants:R0(s),mutation:Math.max(e.mutationFloor,n.mutation*e.mutationDecay)}}function xP(n){const e=n.plants[0],t=n.plants.reduce((i,r)=>i+r.theta,0)/n.plants.length;return{generation:n.generation,seeds:n.seeds,bestTheta:e.theta,bestFitness:e.fitness,meanTheta:t}}const rc=n=>(ai("data-v-e1767d31"),n=n(),li(),n),yP={class:"w-full h-full relative"},SP=rc(()=>C("div",{class:"text-4xl uppercase font-bold mb-2"},"Phyllotaxis",-1)),bP=rc(()=>C("p",{class:"max-w-2xl mb-6 opacity-80"}," Sunflowers turn about 137.5° between one seed and the next. Here, each plant's DNA is just that angle, and the plants whose seeds pack tightest get to breed. Nobody tells them about the golden ratio. ",-1)),MP={class:"w-full max-w-5xl"},wP={class:"flex flex-wrap items-center gap-2 mb-4"},EP=["disabled"],TP=["disabled"],AP={class:"flex gap-1 ml-2",role:"group","aria-label":"Speed"},CP=["aria-pressed","onClick"],RP={class:"flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm"},PP={class:"flex items-center gap-2"},LP={class:"tabular-nums w-8"},IP={class:"flex items-center gap-2"},DP={class:"grid gap-8 md:grid-cols-2"},UP=["aria-label"],NP={class:"caption"},FP={class:"text-base opacity-100"},OP={class:"tabular-nums font-bold"},kP=rc(()=>C("span",{class:"block"},"Pink seeds are crowded by a neighbor.",-1)),BP={class:"flex flex-col gap-6"},zP={class:"caption"},VP={class:"caption"},HP=["aria-label"],GP={class:"caption"},WP={class:"mt-8"},$P={class:"caption"},XP=rc(()=>C("p",{class:"max-w-2xl mt-10 opacity-80"},[Ye(" Next, in part two: give the plants seven genes instead of one, and they grow into whole trees. Alone in a field, or side by side in a forest, they evolve very different shapes. "),C("a",{href:"#/trees",class:"underline underline-offset-2"},"Field and forest →")],-1)),ja=150,su=.05,qP=4,YP=jt({__name:"Phyllotaxis",setup(n){const e=[{label:"Slow",rate:2},{label:"Medium",rate:6},{label:"Fast",rate:24}],t=window.matchMedia("(prefers-reduced-motion: reduce)").matches,i=Ie(0),r=Ie(null),s=Ie(null),o=Ie(null),a=Ie(null),l=Ie(null),c=Ie(null),u=Ie(1),f=Ie(!t),d=Ie(1),h=Ie(hl.seeds),_=Ie(!0),g=Tm($p(u.value,x())),p=Gl([]),m=Et(()=>g.value.plants[0]),S=Et(()=>g.value.generation>=ja);function x(){return{...hl,seeds:h.value,seedsStart:_.value?Math.min(hl.seedsStart,h.value):h.value}}function T(z){const V=r.value?.getBoundingClientRect().height??1;i.value=z.target.scrollTop/V}function L(){const z=xP(g.value);p.push({best:z.bestTheta,mean:z.meanTheta,mutation:g.value.mutation})}function A(){g.value=$p(u.value,x()),p.splice(0),L(),ae(g.value.seeds),f.value=!t,it()}function E(){u.value+=1,A()}function P(){S.value||(g.value=vP(g.value),L())}function y(){f.value=!1,P(),it()}function b(){for(f.value=!1;!S.value;)P();it()}function U(){S.value?A():f.value=!f.value}Kn([h,_],A);const X=Math.round(180/su)+1;let H=null,Z=null;function ae(z,V=!1){H?.seeds===z||Z?.seeds===z||(Z={seeds:z,fitness:new Float32Array(X),next:0},V&&j(1/0))}function j(z){if(!Z)return!1;const V=performance.now()+z;for(;Z.next<X;)if(Z.fitness[Z.next]=C0(Z.next*su,Z.seeds),Z.next++,!(Z.next&15)&&performance.now()>V)return!1;return H={seeds:Z.seeds,fitness:Z.fitness,max:Z.fitness.reduce((B,w)=>Math.max(B,w),0)},Z=null,!0}function ne(){const z=Dt.value.mode,V=qs("projects",z);return{ink:r.value?getComputedStyle(r.value).color:"#888",seed:z==="dark"?"#b8e08c":"#79b85a",seedInner:z==="dark"?"#2f6b3a":"#1f4d2b",crowded:`#${V.center.getHexString()}`,golden:`#${V.edge.getHexString()}`}}function $(z){if(!z)return null;const V=Math.min(window.devicePixelRatio,2),B=z.clientWidth,w=z.clientHeight;(z.width!==Math.round(B*V)||z.height!==Math.round(w*V))&&(z.width=Math.round(B*V),z.height=Math.round(w*V));const v=z.getContext("2d");return v.setTransform(V,0,0,V,0,0),v.clearRect(0,0,B,w),{ctx:v,w:B,h:w}}const Se=Math.sqrt(2*Math.PI/Math.sqrt(3))*.92;function ye(z,V,B,w,v,M,D){const F=M/(Math.sqrt(B)+Se/2),O=Se/2*F;pP(V,B).forEach((J,Q)=>{z.fillStyle=D(Q),z.beginPath(),z.arc(w+J.x*F,v+J.y*F,O,0,Math.PI*2),z.fill()})}function _e(z,V,B){const w=parseInt(z.slice(1),16),v=parseInt(V.slice(1),16),M=D=>Math.round((w>>D&255)*(1-B)+(v>>D&255)*B);return`#${(M(16)<<16|M(8)<<8|M(0)).toString(16).padStart(6,"0")}`}function De(z){const V=$(s.value);if(!V)return;const{theta:B}=m.value,w=g.value.seeds,v=mP(B,w),M=Array.from(v,(F,O)=>_e(z.crowded,_e(z.seedInner,z.seed,Math.sqrt(O/w)),Math.min(1,Math.max(0,(F-.45)/.4)))),D=Math.min(V.w,V.h);ye(V.ctx,B,w,V.w/2,V.h/2,D/2-6,F=>M[F])}function je(z){const V=$(o.value);if(!V)return;const B=g.value.plants,w=10,v=Math.ceil(B.length/w),M=Math.min(V.w/w,V.h/v),D=(V.w-M*w)/2,F=g.value.seeds,O=Array.from({length:F},(J,Q)=>_e(z.seedInner,z.seed,Math.sqrt(Q/F)));B.forEach((J,Q)=>{const te=D+Q%w*M+M/2,le=Math.floor(Q/w)*M+M/2;ye(V.ctx,J.theta,g.value.seeds,te,le,M/2-3,se=>O[se])})}const ee={left:8,right:8,top:10,bottom:22};function fe(z,V,B,w,v){z.fillStyle=V.ink,z.font="11px sans-serif",z.globalAlpha=.6;for(const M of[0,45,90,135,180])z.textAlign=M===0?"left":M===180?"right":"center",z.fillText(`${M}°`,v(M),w-6);z.globalAlpha=.25,z.fillRect(ee.left,w-ee.bottom,B-ee.left-ee.right,1),z.globalAlpha=1}function Ee(z,V,B,w,v){z.strokeStyle=V.golden,z.lineWidth=1,z.setLineDash([3,3]),z.beginPath(),z.moveTo(B,w),z.lineTo(B,v),z.stroke(),z.setLineDash([])}function we(z){const V=$(a.value);if(!V||!H)return;const{ctx:B,w,h:v}=V,M=J=>ee.left+J/180*(w-ee.left-ee.right),D=v-ee.bottom,F=J=>D-J/H.max*(D-ee.top);fe(B,z,w,v,M),Ee(B,z,M(Vr),ee.top,D),B.fillStyle=z.seed,B.globalAlpha=.35;const O=new Float32Array(Math.ceil(w)+1);H.fitness.forEach((J,Q)=>{const te=Math.round(M(Q*su));J>O[te]&&(O[te]=J)}),B.beginPath(),B.moveTo(M(0),D);for(let J=Math.round(M(0));J<=Math.round(M(180));J++)B.lineTo(J,F(O[J]));B.lineTo(M(180),D),B.closePath(),B.fill(),B.globalAlpha=1,B.fillStyle=z.crowded,B.strokeStyle=z.ink,B.lineWidth=1;for(const J of g.value.plants)B.beginPath(),B.arc(M(J.theta),Math.max(ee.top,F(J.fitness)),3.5,0,Math.PI*2),B.fill(),B.globalAlpha=.5,B.stroke(),B.globalAlpha=1}function Oe(z){const V=$(l.value);if(!V)return;const{ctx:B,w,h:v}=V,M=6,D=v-6,F=34,O=te=>F+te/ja*(w-F-ee.right),J=te=>D-te/180*(D-M);B.fillStyle=z.ink,B.font="11px sans-serif",B.textAlign="right",B.globalAlpha=.6;for(const te of[0,90,180])B.fillText(`${te}°`,F-6,J(te)+4);B.globalAlpha=1,B.strokeStyle=z.golden,B.setLineDash([3,3]),B.beginPath(),B.moveTo(F,J(Vr)),B.lineTo(w-ee.right,J(Vr)),B.stroke(),B.setLineDash([]);const Q=(te,le,se,me)=>{B.strokeStyle=le,B.globalAlpha=se,B.lineWidth=me,B.beginPath(),p.forEach((Ue,Ce)=>Ce?B.lineTo(O(Ce),J(Ue[te])):B.moveTo(O(Ce),J(Ue[te]))),B.stroke(),B.globalAlpha=1};Q("mean",z.ink,.35,1.5),Q("best",z.seed,1,2)}const ze=[100,10,1,.1,.01,.001];function $e(z){const V=$(c.value);if(!V)return;const{ctx:B,w,h:v}=V,M=6,D=v-6,F=34,O=Math.log10(ze[0]),J=Math.log10(ze[ze.length-1]),Q=se=>F+se/ja*(w-F-ee.right),te=se=>{const me=Math.log10(Math.min(ze[0],Math.max(ze[ze.length-1],se)));return M+(O-me)/(O-J)*(D-M)};B.font="11px sans-serif",B.textAlign="right",ze.forEach((se,me)=>{B.fillStyle=z.ink,B.globalAlpha=.1,B.fillRect(F,Math.round(te(se)),w-F-ee.right,1),me%2===0&&(B.globalAlpha=.6,B.fillText(`${se}°`,F-6,te(se)+4))}),B.globalAlpha=1;const le=(se,me,Ue,Ce,ve)=>{B.strokeStyle=me,B.globalAlpha=Ue,B.lineWidth=Ce,B.setLineDash(ve),B.beginPath(),p.forEach((Re,Pe)=>Pe?B.lineTo(Q(Pe),te(se(Re))):B.moveTo(Q(Pe),te(se(Re)))),B.stroke(),B.setLineDash([]),B.globalAlpha=1};le(se=>se.mutation,z.ink,.4,1.5,[3,3]),le(se=>Math.abs(se.best-Vr),z.seed,1,2,[])}function it(){const z=ne();De(z),je(z),we(z),Oe(z),$e(z)}let k=null,I=0;function N(z){k=requestAnimationFrame(N);let V=!1;if(!Z&&H&&H.seeds!==g.value.seeds&&ae(g.value.seeds),j(qP)){const B=ne();we(B)}f.value&&!S.value&&z-I>=1e3/e[d.value].rate&&(I=z,P(),V=!0,S.value&&(f.value=!1)),V&&it()}let K=null;Ci(()=>{L(),ae(g.value.seeds,!0),it(),K=new ResizeObserver(()=>it()),[s,o,a,l,c].forEach(z=>z.value&&K.observe(z.value)),k=requestAnimationFrame(N)}),Kn(Dt,()=>Wl(it)),ji(()=>{k!=null&&cancelAnimationFrame(k),K?.disconnect()});const Y=(z,V=3)=>z.toFixed(V);return(z,V)=>(de(),ge("div",yP,[yt(ms,{progress:i.value,page:"projects"},null,8,["progress"]),C("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:r,onScroll:T},[SP,bP,C("div",MP,[C("div",wP,[C("button",{class:"btn",onClick:U},he(S.value?"Run again":f.value?"Pause":"Play"),1),C("button",{class:"btn",disabled:S.value,onClick:y},"Step",8,EP),C("button",{class:"btn",disabled:S.value,onClick:b},"Skip to end",8,TP),C("button",{class:"btn",onClick:A},"Restart"),C("button",{class:"btn",onClick:E},"New run"),C("div",AP,[(de(),ge(tt,null,wt(e,(B,w)=>C("button",{key:B.label,class:pt(["btn",{active:w===d.value}]),"aria-pressed":w===d.value,onClick:v=>d.value=w},he(B.label),11,CP)),64))])]),C("div",RP,[C("label",PP,[Ye(" Seeds in a full-grown head "),Wo(C("input",{"onUpdate:modelValue":V[0]||(V[0]=B=>h.value=B),type:"range",min:"30",max:"400",step:"10"},null,512),[[qf,h.value,void 0,{number:!0}]]),C("span",LP,he(h.value),1)]),C("label",IP,[Wo(C("input",{"onUpdate:modelValue":V[1]||(V[1]=B=>_.value=B),type:"checkbox"},null,512),[[ag,_.value]]),Ye(" Start with small heads (30 seeds) and grow them ")])]),C("div",DP,[C("figure",null,[C("canvas",{ref_key:"headCanvas",ref:s,class:"w-full aspect-square",role:"img","aria-label":`Best flower head: ${Y(m.value.theta)} degrees between seeds`},null,8,UP),C("figcaption",NP,[C("div",FP,[Ye(" Best: "),C("span",OP,he(Y(m.value.theta))+"°",1)]),Ye(" Seeds pack "+he(Math.round(m.value.fitness*100))+"% as far apart as a perfect honeycomb · "+he(g.value.seeds)+" seeds · generation "+he(g.value.generation)+" of "+he(ja)+" ",1),kP])]),C("div",BP,[C("figure",null,[C("canvas",{ref_key:"gridCanvas",ref:o,class:"w-full aspect-[2/1]",role:"img","aria-label":"Every plant in the population"},null,512),C("figcaption",zP," The population, fittest first. Mutation: ±"+he(Y(g.value.mutation,2))+"° ",1)]),C("figure",null,[C("canvas",{ref_key:"historyCanvas",ref:l,class:"w-full h-28",role:"img","aria-label":"Best and average angle by generation"},null,512),C("figcaption",VP," Best angle (green) and average angle (faint) by generation. Dashed: the golden angle, "+he(Y(Ve(Vr)))+"°. ",1),C("canvas",{ref_key:"zoomCanvas",ref:c,class:"w-full h-24 mt-3",role:"img","aria-label":`Best plant's distance from the golden angle: ${Y(Math.abs(m.value.theta-Ve(Vr)))} degrees`},null,8,HP),C("figcaption",GP," Zoomed in: how far the best plant is from the golden angle (green, log scale), and the mutation size (dashed). Now "+he(Y(Math.abs(m.value.theta-Ve(Vr))))+"° away. ",1)])])]),C("figure",WP,[C("canvas",{ref_key:"landscapeCanvas",ref:a,class:"w-full h-44",role:"img","aria-label":"How well seeds pack at every angle from 0 to 180 degrees, with the population marked"},null,512),C("figcaption",$P," The landscape: how well "+he(g.value.seeds)+" seeds pack at every angle from 0° to 180°. The GA never sees this curve, only the scores of its own plants (the dots). ",1)]),XP])],544)]))}}),qp=Zn(YP,[["__scopeId","data-v-e1767d31"]]),sc={trunk:[0,1],reach:[.05,1],spread:[0,90],asym:[0,1],shrink:[.4,.95],rise:[-1,1],depth:[1,7]},L0=Object.keys(sc),I0=40,KP=20,jP=.5,ZP=128,JP=.3,Zs={leafWeight:1,wind:1,woodDensity:6,strength:4e3,buckling:.0034,minRadius:.01,forks:2,woodCost:.5,leafCost:.1},zo=Math.PI/180;function QP(n,e){if(e===2)return n;const t=Math.log2(ZP)/Math.log2(e),[i,r]=sc.depth;return 1+(n-i)*(t-1)/(r-i)}function e3(n,e){const t=Array.from({length:n},(r,s)=>n===1?0:-1+2*s/(n-1));let i=0;return t.forEach((r,s)=>{const o=Math.abs(t[i]);(Math.abs(r)<o-1e-9||Math.abs(r)<o+1e-9&&Math.sign(r)===e)&&(i=s)}),{ts:t,leader:i}}function t3(n,e=Zs){const t=[],i=[],r=QP(n.depth,e.forks),s=Math.floor(r),o=r-s,a=jP,l=n.spread*zo,c=n.trunk*I0;t.push({x0:0,y0:0,x1:0,y1:c,radius:0,level:0,parent:-1});function u(p,m,S,x,T,L){const A=L<=s?1:o;if(L>s+1||A===0){i.push({x:m,y:S,r:a,segment:p});return}L===s+1&&i.push({x:m,y:S,r:a*(1-o),segment:p});const E=L%2===0?1:-1,{ts:P,leader:y}=e3(e.forks,E),b=[{turn:P[y]*l*(1-n.asym),len:T},...P.filter((U,X)=>X!==y).map(U=>({turn:U*l,len:T*(1-.75*n.asym)}))];for(const U of b){let X=x+U.turn;X*=1-JP*n.rise,X=Math.max(-170*zo,Math.min(170*zo,X));const H=U.len*A,Z=m+Math.sin(X)*H,ae=S+Math.cos(X)*H,j=t.length;t.push({x0:m,y0:S,x1:Z,y1:ae,radius:0,level:L,parent:p}),u(j,Z,ae,X,U.len*n.shrink,L+1)}}u(0,0,c,0,n.reach*KP,1),n3(t,i,e);let f=0;for(const p of t)f+=Math.PI*p.radius*p.radius*Math.hypot(p.x1-p.x0,p.y1-p.y0);let d=0,h=c,_=0,g=0;for(const p of i)d+=2*p.r,p.r!==0&&(h=Math.max(h,p.y+p.r),_=Math.min(_,p.x-p.r),g=Math.max(g,p.x+p.r));return{segments:t,leaves:i,wood:f,leafWidth:d,height:h,left:_,right:g}}function n3(n,e,t){const i=n.length,r=new Float64Array(i),s=new Float64Array(i),o=new Float64Array(i),a=new Float64Array(i),l=new Float64Array(i);for(const c of e){const u=c.segment,f=t.leafWeight*2*c.r,d=t.wind*2*c.r;r[u]+=f,s[u]+=f*c.x,o[u]+=d,a[u]+=d*c.y}for(let c=i-1;c>=0;c--){const u=n[c],f=Math.abs(s[c]-r[c]*u.x0),d=Math.abs(a[c]-o[c]*u.y0),h=Math.hypot(u.x1-u.x0,u.y1-u.y0),_=h+l[c];u.radius=Math.max(t.minRadius,Math.cbrt((f+d)/t.strength),t.buckling*_**1.5);const g=t.woodDensity*Math.PI*u.radius*u.radius*h;r[c]+=g,s[c]+=g*(u.x0+u.x1)/2,u.parent>=0&&(r[u.parent]+=r[c],s[u.parent]+=s[c],o[u.parent]+=o[c],a[u.parent]+=a[c],l[u.parent]=Math.max(l[u.parent],_))}}const fo=[-60,-40,-20,0,20,40,60].map(n=>({angle:n*zo,weight:Math.cos(n*zo)})),i3=fo.reduce((n,e)=>n+e.weight,0),ou=.05;function D0(n,e,t){fo.forEach(({angle:i},r)=>{const s=Math.cos(i),o=Math.sin(i),a=e===void 0?void 0:e*Math.cos(i);let l=1/0,c=-1/0;if(a===void 0){for(const _ of n)for(const g of _.tree.leaves){if(g.r===0)continue;const p=(_.x+g.x)*s+g.y*o;l=Math.min(l,p-g.r),c=Math.max(c,p+g.r)}if(l>c)return}else l=0,c=a;const u=Math.max(1,a===void 0?Math.ceil((c-l)/ou):Math.round(a/ou)),f=a===void 0?ou:a/u,d=new Float64Array(u).fill(1/0),h=new Int32Array(u).fill(-1);for(let _=0;_<n.length;_++){const g=n[_];for(const p of g.tree.leaves){if(p.r===0||p.y<0)continue;const S=(g.x+p.x)*s+p.y*o,x=-p.y;let T=Math.floor((S-p.r-l)/f);const L=Math.floor((S+p.r-l)/f);if(a===void 0)for(let A=Math.max(0,T);A<=Math.min(u-1,L);A++)x<d[A]&&(d[A]=x,h[A]=_);else{const A=Math.min(L,T+u-1);for(;T<=A;T++){const E=(T%u+u)%u;x<d[E]&&(d[E]=x,h[E]=_)}}}}t(r,l,f,h)})}function Yp(n,e){const t=new Array(n.length).fill(0);return D0(n,e,(i,r,s,o)=>{const a=fo[i].weight;for(let l=0;l<o.length;l++)o[l]>=0&&(t[o[l]]+=a*s)}),t.map(i=>i/i3)}function r3(n){const e=[];return D0(n,void 0,(t,i,r,s)=>{const o=1/Math.cos(fo[t].angle);let a=0;for(;a<s.length;){const l=s[a];let c=a+1;for(;c<s.length&&s[c]===l;)c++;l>=0&&e.push({sun:t,x0:(i+a*r)*o,x1:(i+c*r)*o,owner:l}),a=c}}),e}function s3(n,e=Zs){return e.woodCost*n.wood+e.leafCost*n.leafWidth}const U0={population:60,elite:2,tournament:3,mutation:.15,mutationFloor:.01,mutationDecay:.98,rowSize:5,spacing:6,shuffles:3,constants:Zs};function o3(n){return Math.sqrt(-2*Math.log(1-n()))*Math.cos(2*Math.PI*n())}function a3(n,e,t){const i=t-e;let r=(n-e)%(2*i);return r<0&&(r+=2*i),e+(r>i?2*i-r:r)}function l3(n){const e={};for(const t of L0){const[i,r]=sc[t];e[t]=i+(r-i)*n()}return e}function c3(n,e){const t=n.slice();for(let i=t.length-1;i>0;i--){const r=Math.floor(e()*(i+1));[t[i],t[r]]=[t[r],t[i]]}return t}function N0(n,e,t,i){const r=t.constants,s=e.map(a=>t3(a,r)),o=new Array(s.length).fill(0);if(n==="field")s.forEach((a,l)=>o[l]=Yp([{tree:a,x:0}])[0]);else{const{rowSize:a,spacing:l,shuffles:c}=t,u=new Array(s.length).fill(0);for(let f=0;f<c;f++){const d=c3(s.map((h,_)=>_),i);for(let h=0;h<d.length;h+=a){const _=d.slice(h,h+a),g=_.slice();for(let m=0;g.length<a;m++)g.push(d[m]);const p=Yp(g.map((m,S)=>({tree:s[m],x:S*l})),a*l);_.forEach((m,S)=>{o[m]+=p[S],u[m]++})}}for(let f=0;f<s.length;f++)o[f]/=u[f]}return e.map((a,l)=>({genome:a,tree:s[l],light:o[l],fitness:o[l]-s3(s[l],r)})).sort((a,l)=>l.fitness-a.fitness)}function au(n,e,t=U0){const i=Fl(e),r=[];for(let s=0;s<t.population;s++)r.push(l3(i));return{world:n,settings:t,generation:0,trees:N0(n,r,t,i),mutation:t.mutation,random:i}}function Kp(n){let e=n.trees[Math.floor(n.random()*n.trees.length)];for(let t=1;t<n.settings.tournament;t++){const i=n.trees[Math.floor(n.random()*n.trees.length)];i.fitness>e.fitness&&(e=i)}return e}function u3(n){const{settings:e,random:t}=n,i=n.trees.slice(0,e.elite).map(r=>r.genome);for(;i.length<e.population;){const r=Kp(n).genome,s=Kp(n).genome,o={};for(const a of L0){const[l,c]=sc[a],u=-.25+1.5*t(),f=r[a]+(s[a]-r[a])*u+o3(t)*n.mutation*(c-l);o[a]=a3(f,l,c)}i.push(o)}return{...n,generation:n.generation+1,trees:N0(n.world,i,e,t),mutation:Math.max(e.mutationFloor,n.mutation*e.mutationDecay)}}function jp(n){const e=n.trees.length,t=i=>n.trees.reduce((r,s)=>r+i(s),0)/e;return{generation:n.generation,bestFitness:n.trees[0].fitness,meanFitness:t(i=>i.fitness),meanLight:t(i=>i.light),meanHeight:t(i=>i.tree.height),meanTrunk:t(i=>i.genome.trunk),meanWood:t(i=>i.tree.wood)}}const ui=n=>(ai("data-v-d37bd6e2"),n=n(),li(),n),f3={class:"w-full h-full relative"},d3=ui(()=>C("div",{class:"text-4xl uppercase font-bold mb-2"},"Field and forest",-1)),h3=ui(()=>C("p",{class:"max-w-2xl mb-6 opacity-80"},[Ye(" In "),C("a",{href:"#/phyllotaxis",class:"underline underline-offset-2"},"part one"),Ye(", one gene found one angle. Here, seven genes grow a whole tree: how tall the trunk is, how wide the branches spread, how many times they fork. Trees that catch the most light for the least wood get to breed. The same population evolves twice: once with every tree alone in a field, and once side by side in a forest, where neighbors shade each other. ")],-1)),p3={class:"w-full max-w-5xl"},m3={class:"flex flex-wrap items-center gap-2 mb-4"},g3=["disabled"],_3=["disabled"],v3={class:"flex gap-1 ml-2",role:"group","aria-label":"Speed"},x3=["aria-pressed","onClick"],y3={class:"flex flex-wrap items-center gap-x-6 gap-y-2 mb-6 text-sm"},S3={class:"flex items-center gap-2"},b3={class:"tabular-nums w-8"},M3={class:"flex items-center gap-2"},w3=ui(()=>C("span",{id:"forks-label"},"Branches per fork",-1)),E3={class:"flex gap-1",role:"group","aria-labelledby":"forks-label"},T3=["aria-pressed","onClick"],A3={class:"opacity-70"},C3={class:"grid gap-8 md:grid-cols-2"},R3=ui(()=>C("div",{class:"world-title"},"Alone in a field",-1)),P3=["aria-label"],L3={class:"caption"},I3={class:"text-base opacity-100"},D3={class:"tabular-nums font-bold"},U3=ui(()=>C("span",{class:"block mt-1"}," Faint: the whole population, on top of each other. Under the ground: the tree's shadow with the sun at seven angles, low on the left (top) to low on the right (bottom). The shadow's width is the light it catches. ",-1)),N3=ui(()=>C("figcaption",{class:"caption"},"The field population, fittest first.",-1)),F3=ui(()=>C("div",{class:"world-title"},"In a forest",-1)),O3=["aria-label"],k3={class:"caption"},B3={class:"text-base opacity-100"},z3={class:"tabular-nums font-bold"},V3=ui(()=>C("span",{class:"block mt-1"}," The middle tree's shadow is green: the light it catches. Its neighbors' shadows are gray. When the sun is low, a tall crown's shadow lands far from its trunk. ",-1)),H3=ui(()=>C("figcaption",{class:"caption"}," The forest population, fittest first. Each tree is scored in rows of five, 6 m apart, among others from the same population. ",-1)),G3={class:"grid gap-8 md:grid-cols-2 mt-8"},W3=["aria-label"],$3=ui(()=>C("figcaption",{class:"caption"},[Ye(" Average height by generation: "),C("span",{class:"key",style:{color:"var(--field)"}},"field"),Ye(" and "),C("span",{class:"key",style:{color:"var(--forest)"}},"forest"),Ye(". ")],-1)),X3=ui(()=>C("figcaption",{class:"caption"}," Light caught minus wood spent, on average. Forest trees race each other upward until the race costs about everything the light is worth. ",-1)),lu=250,Za=45,cu=3,Zp=1,q3=.05,Y3=jt({__name:"Trees",setup(n){const e=fo.length*(cu+Zp),t={middle:.85,others:.2},i=[{label:"Slow",rate:4},{label:"Medium",rate:12},{label:"Fast",rate:40}],r=["field","forest"],s=[2,3,4],o=window.matchMedia("(prefers-reduced-motion: reduce)").matches,a=Ie(0),l=Ie(null),c=Ie(null),u=Ie(null),f=Ie(null),d=Ie(null),h={field:c,forest:u},_={field:f,forest:d},g=Ie(null),p=Ie(null),m=Ie(1),S=Ie(!o),x=Ie(1),T=Ie(Zs.woodCost),L=Ie(Zs.forks);function A(){return{...U0,constants:{...Zs,woodCost:T.value,forks:L.value}}}const E=Sm({field:au("field",m.value,A()),forest:au("forest",m.value,A())}),P=Tm({field:[],forest:[]}),y=Et(()=>E.field.generation),b=Et(()=>y.value>=lu);function U(M){const D=l.value?.getBoundingClientRect().height??1;a.value=M.target.scrollTop/D}function X(){const M={...P.value};for(const D of r){const F=jp(E[D]);M[D]=[...M[D],{height:F.meanHeight,net:F.meanFitness}]}P.value=M}function H(){for(const M of r)E[M]=au(M,m.value,A());P.value={field:[],forest:[]},X(),S.value=!o,Y()}function Z(){m.value+=1,H()}function ae(){if(!b.value){for(const M of r)E[M]=u3(E[M]);X()}}function j(){S.value=!1,ae(),Y()}function ne(){for(S.value=!1;!b.value;)ae();Y()}function $(){b.value?H():S.value=!S.value}Kn([T,L],H);function Se(M){const D=E[M].trees[0],F=jp(E[M]);return{height:D.tree.height,trunk:D.genome.trunk*I0,spread:D.genome.spread,leaves:D.tree.leaves.filter(O=>O.r>0).length,light:D.light,cost:D.light-D.fitness,meanHeight:F.meanHeight}}const ye=Et(()=>Se("field")),_e=Et(()=>Se("forest"));function De(){return{ink:l.value?getComputedStyle(l.value).color:"#888",...je.value}}const je=Et(()=>{const M=Dt.value.mode,D=qs("projects",M);return{bark:M==="dark"?"#c9a27e":"#6b4a2b",leaf:M==="dark"?"#9fd47a":"#3f8f3f",field:`#${D.center.getHexString()}`,forest:`#${D.edge.getHexString()}`}});function ee(M){if(!M)return null;const D=Math.min(window.devicePixelRatio,2),F=M.clientWidth,O=M.clientHeight;(M.width!==Math.round(F*D)||M.height!==Math.round(O*D))&&(M.width=Math.round(F*D),M.height=Math.round(O*D));const J=M.getContext("2d");return J.setTransform(D,0,0,D,0,0),J.clearRect(0,0,F,O),{ctx:J,w:F,h:O}}function fe(M,D,F,O,J,Q,te=1){M.strokeStyle=Q.bark,M.globalAlpha=te,M.lineCap="round";for(const le of D.segments)M.lineWidth=Math.max(.6,le.radius*2*J),M.beginPath(),M.moveTo(F+le.x0*J,O-le.y0*J),M.lineTo(F+le.x1*J,O-le.y1*J),M.stroke();M.fillStyle=Q.leaf,M.globalAlpha=.7*te;for(const le of D.leaves)le.r<=0||(M.beginPath(),M.arc(F+le.x*J,O-le.y*J,Math.max(.6,le.r*J),0,Math.PI*2),M.fill());M.globalAlpha=1}function Ee(M,D,F,O){M.fillStyle=D.ink,M.globalAlpha=.25,M.fillRect(0,F,O,1),M.globalAlpha=1}function we(M,D,F,O,J){M.font="10px sans-serif",M.textAlign="left";for(let Q=10;Q<Za;Q+=10){const te=F-Q*O;M.fillStyle=D.ink,M.globalAlpha=.08,M.fillRect(0,Math.round(te),J,1),M.globalAlpha=.45,M.fillText(`${Q} m`,2,te-3)}M.globalAlpha=1}let Oe=null;function ze(M,D,F,O,J,Q){const te=Math.min(window.devicePixelRatio,2);Oe??=document.createElement("canvas"),Oe.width=Math.round(D*te),Oe.height=Math.round(F*te);const le=Oe.getContext("2d");le.setTransform(te,0,0,te,0,0),le.clearRect(0,0,D,F);for(const se of M)fe(le,se,D/2,O,J,Q,q3);return Oe}function $e(M,D,F,O,J,Q,te){for(const le of r3(D)){M.fillStyle=le.owner===F?te.leaf:te.ink,M.globalAlpha=le.owner===F?t.middle:t.others;const se=O+le.x0*Q,me=fo.length-1-le.sun;M.fillRect(se,J+2+me*(cu+Zp),O+le.x1*Q-se,cu)}M.globalAlpha=1}function it(M,D){const F=ee(h[M].value);if(!F)return;const{ctx:O}=F,J=F.h-e-2,Q=(J-4)/Za;we(O,D,J,Q,F.w);const te=E[M].trees;let le;if(M==="field")le=[{tree:te[0].tree,x:0}];else{const Ue=E[M].settings.spacing,Ce=te.slice(0,E[M].settings.rowSize),ve=Math.max(...Ce.map(Pe=>Math.max(-Pe.tree.left,Pe.tree.right))),Re=Math.max(0,Math.floor((F.w/2/Q-ve)/Ue));le=[];for(let Pe=-Re;Pe<=Re;Pe++){const Je=(Pe%Ce.length+Ce.length)%Ce.length;le.push({tree:Ce[Je].tree,x:Pe*Ue})}}const se=Math.floor(le.length/2),me=ze(te.map(Ue=>Ue.tree),F.w,F.h,J,Q,D);for(const Ue of le)O.drawImage(me,Ue.x*Q,0,F.w,F.h);for(const Ue of le)fe(O,Ue.tree,F.w/2+Ue.x*Q,J,Q,D);$e(O,le,se,F.w/2,J,Q,D),Ee(O,D,J,F.w)}function k(){let M=15,D=15;for(const F of r)for(const O of E[F].trees)M=Math.max(M,O.tree.height),D=Math.max(D,2*Math.max(-O.tree.left,O.tree.right));return{tall:Math.min(Za,M),wide:Math.min(Za,D)}}function I(M,D,F){const O=ee(_[M].value);if(!O)return;const J=E[M].trees,Q=10,te=Math.ceil(J.length/Q),le=O.w/Q,se=O.h/te,me=Math.min((se-3)/F.tall,(le-2)/F.wide);O.ctx.save(),J.forEach((Ue,Ce)=>{const ve=Ce%Q*le,Re=Math.floor(Ce/Q)*se;O.ctx.save(),O.ctx.beginPath(),O.ctx.rect(ve,Re,le,se),O.ctx.clip(),fe(O.ctx,Ue.tree,ve+le/2,Re+se-2,me,D),O.ctx.restore()}),O.ctx.restore()}const N={left:40,right:8,top:8,bottom:8};function K(M,D,F,O,J){const Q=ee(M);if(!Q)return;const{ctx:te,w:le,h:se}=Q,me=O[0],Ue=O[O.length-1],Ce=Re=>N.left+Re/lu*(le-N.left-N.right),ve=Re=>se-N.bottom-(Math.min(Ue,Math.max(me,Re))-me)/(Ue-me)*(se-N.top-N.bottom);te.font="11px sans-serif",te.textAlign="right";for(const Re of O)te.fillStyle=D.ink,te.globalAlpha=Re===0?.35:.1,te.fillRect(N.left,Math.round(ve(Re)),le-N.left-N.right,1),te.globalAlpha=.6,te.fillText(`${Re}${J}`,N.left-6,ve(Re)+4);te.globalAlpha=1;for(const Re of r)te.strokeStyle=D[Re],te.lineWidth=2,te.beginPath(),P.value[Re].forEach((Pe,Je)=>Je?te.lineTo(Ce(Je),ve(F(Pe))):te.moveTo(Ce(Je),ve(F(Pe)))),te.stroke()}function Y(){const M=De(),D=k();for(const F of r)it(F,M),I(F,M,D);K(g.value,M,F=>F.height,[0,10,20,30,40,50]," m"),K(p.value,M,F=>F.net,[-10,-5,0,5,10,15],"")}let z=null,V=0;function B(M){z=requestAnimationFrame(B),S.value&&!b.value&&M-V>=1e3/i[x.value].rate&&(V=M,ae(),b.value&&(S.value=!1),Y())}let w=null;Ci(()=>{X(),Y(),w=new ResizeObserver(()=>Y()),[c,u,f,d,g,p].forEach(M=>M.value&&w.observe(M.value)),z=requestAnimationFrame(B)}),Kn(Dt,()=>Wl(Y)),ji(()=>{z!=null&&cancelAnimationFrame(z),w?.disconnect()});const v=(M,D=1)=>M.toFixed(D);return(M,D)=>(de(),ge("div",f3,[yt(ms,{progress:a.value,page:"projects"},null,8,["progress"]),C("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:l,style:bi({"--field":je.value.field,"--forest":je.value.forest}),onScroll:U},[d3,h3,C("div",p3,[C("div",m3,[C("button",{class:"btn",onClick:$},he(b.value?"Run again":S.value?"Pause":"Play"),1),C("button",{class:"btn",disabled:b.value,onClick:j},"Step",8,g3),C("button",{class:"btn",disabled:b.value,onClick:ne},"Skip to end",8,_3),C("button",{class:"btn",onClick:H},"Restart"),C("button",{class:"btn",onClick:Z},"New run"),C("div",v3,[(de(),ge(tt,null,wt(i,(F,O)=>C("button",{key:F.label,class:pt(["btn",{active:O===x.value}]),"aria-pressed":O===x.value,onClick:J=>x.value=O},he(F.label),11,x3)),64))])]),C("div",y3,[C("label",S3,[Ye(" Cost of wood "),Wo(C("input",{"onUpdate:modelValue":D[0]||(D[0]=F=>T.value=F),type:"range",min:"0.15",max:"1",step:"0.05"},null,512),[[qf,T.value,void 0,{number:!0}]]),C("span",b3,he(v(T.value,2)),1)]),C("div",M3,[w3,C("div",E3,[(de(),ge(tt,null,wt(s,F=>C("button",{key:F,class:pt(["btn",{active:F===L.value}]),"aria-pressed":F===L.value,onClick:O=>L.value=F},he(F),11,T3)),64))])]),C("span",A3,"Generation "+he(y.value)+" of "+he(lu),1)]),C("div",C3,[C("figure",null,[R3,C("canvas",{ref_key:"fieldStrip",ref:c,class:"w-full aspect-[4/3]",role:"img","aria-label":`Best lone tree: ${v(ye.value.height)} meters tall`},null,8,P3),C("figcaption",L3,[C("div",I3,[Ye(" Best: "),C("span",D3,he(v(ye.value.height))+" m",1),Ye(" tall ")]),Ye(" Trunk "+he(v(ye.value.trunk))+" m · branches spread "+he(v(ye.value.spread,0))+"° · "+he(ye.value.leaves)+" leaves · catches "+he(v(ye.value.light))+", spends "+he(v(ye.value.cost))+" on wood ",1),U3]),C("canvas",{ref_key:"fieldGrid",ref:f,class:"w-full aspect-[10/9] mt-4",role:"img","aria-label":"Every tree in the field population"},null,512),N3]),C("figure",null,[F3,C("canvas",{ref_key:"forestStrip",ref:u,class:"w-full aspect-[4/3]",role:"img","aria-label":`Best forest tree: ${v(_e.value.height)} meters tall`},null,8,O3),C("figcaption",k3,[C("div",B3,[Ye(" Best: "),C("span",z3,he(v(_e.value.height))+" m",1),Ye(" tall ")]),Ye(" Trunk "+he(v(_e.value.trunk))+" m · branches spread "+he(v(_e.value.spread,0))+"° · "+he(_e.value.leaves)+" leaves · catches "+he(v(_e.value.light))+", spends "+he(v(_e.value.cost))+" on wood ",1),V3]),C("canvas",{ref_key:"forestGrid",ref:d,class:"w-full aspect-[10/9] mt-4",role:"img","aria-label":"Every tree in the forest population"},null,512),H3])]),C("div",G3,[C("figure",null,[C("canvas",{ref_key:"heightCanvas",ref:g,class:"w-full h-36",role:"img","aria-label":`Average height: field ${v(ye.value.meanHeight)} meters, forest ${v(_e.value.meanHeight)} meters`},null,8,W3),$3]),C("figure",null,[C("canvas",{ref_key:"netCanvas",ref:p,class:"w-full h-36",role:"img","aria-label":"Average light caught minus wood spent, by generation, for each world"},null,512),X3])])])],36)]))}}),Jp=Zn(Y3,[["__scopeId","data-v-d37bd6e2"]]),bo="http://www.w3.org/2000/svg",LL=(n,e)=>{const t=document.createElementNS(bo,"svg");for(let i=0;i<7;i++)for(let r=0;r<4;r++){const s=document.createElementNS(bo,"circle");s.setAttribute("cx",(n+r*(n*2)).toString()),s.setAttribute("cy",(n+i*(n*2)).toString()),s.setAttribute("r",e.toString()),s.setAttribute("fill","white");const o=document.createElementNS(bo,"mask");o.setAttribute("id",`moon-mask-${r}-${i}`),o.appendChild(s),t.appendChild(o);const a=document.createElementNS(bo,"circle"),l=i*4+r;let c=!1;l>=7&&l<=20&&(c=!0),a.setAttribute("cx",(n+r*(n*2)).toString()),a.setAttribute("cy",(n+i*(n*2)).toString()),a.setAttribute("r",e.toString()),a.setAttribute("fill",c?"white":"black"),a.setAttribute("stroke","white"),a.setAttribute("stroke-width","2"),t.appendChild(a);const u=l/28,f=Math.tan(u*2*Math.PI);let d=n*f,h=Math.sqrt(d*d+n*n);d>99999&&(d=-99999,h=99999);const _=document.createElementNS(bo,"circle");_.setAttribute("cx",(n+r*(n*2)+d).toString()),_.setAttribute("cy",(n+i*(n*2)).toString()),_.setAttribute("r",h.toString()),_.setAttribute("fill",c?"black":"white"),_.setAttribute("mask",`url(#moon-mask-${r}-${i})`),t.appendChild(_)}return t},IL=n=>{const e=n.getContext("2d"),t=n.width,i=n.height,r=-2*Math.PI,s=2*Math.PI,o=-5,a=5;function l(d){return(d-r)/(s-r)*t}function c(d){return i-(d-o)/(a-o)*i}e.fillStyle="#fafafa",e.fillRect(0,0,t,i),e.strokeStyle="#ddd",e.lineWidth=1;for(let d=Math.ceil(r);d<=s;d++){const h=l(d);e.beginPath(),e.moveTo(h,0),e.lineTo(h,i),e.stroke()}for(let d=Math.ceil(o);d<=a;d++){const h=c(d);e.beginPath(),e.moveTo(0,h),e.lineTo(t,h),e.stroke()}e.strokeStyle="#333",e.lineWidth=2,e.beginPath(),e.moveTo(0,c(0)),e.lineTo(t,c(0)),e.stroke(),e.beginPath(),e.moveTo(l(0),0),e.lineTo(l(0),i),e.stroke(),e.strokeStyle="#2563eb",e.lineWidth=2.5,e.beginPath();let u=!1;const f=.005;for(let d=r;d<=s;d+=f){const h=Math.tan(d);if(!Number.isFinite(h)||Math.abs(h)>a){u=!1;continue}const _=l(d),g=c(h);u?e.lineTo(_,g):(e.moveTo(_,g),u=!0)}e.stroke()},K3=(n,e)=>{const t=(n%1+1)%1,i=t>=.25&&t<.75,r=e*500,s=Math.max(-r,Math.min(r,e*Math.tan(2*Math.PI*t)));return{invert:i,offset:s,radius:Math.hypot(s,e)}},j3=["cx","cy","r"],Z3=["cx","cy","r","fill"],J3=["clip-path"],Q3=["cx","cy","r","fill"],eL=["cx","cy","r","fill"],tL=["cx","cy","r","stroke","stroke-width"],nL={key:0},iL=["cx","cy","r","stroke","stroke-width"],rL=["x1","y1","x2","y2","stroke","stroke-width"],sL=["cx","cy","r","fill"],oL=["cx","cy","r","fill"],aL=["cx","cy","r","fill"],Qp=jt({__name:"MoonDisk",props:{t:{},r:{},x:{default:0},y:{default:0},construction:{type:Boolean,default:!1},lit:{default:"#f4f1e8"},dark:{default:"#24242c"},accent:{default:"#fbbf24"}},setup(n){const e=n,t=`moon-clip-${Math.random().toString(36).slice(2)}`,i=Et(()=>K3(e.t,e.r));return(r,s)=>(de(),ge("g",null,[C("defs",null,[C("clipPath",{id:t},[C("circle",{cx:r.x,cy:r.y,r:r.r},null,8,j3)])]),C("circle",{cx:r.x,cy:r.y,r:r.r,fill:r.dark},null,8,Z3),C("g",{"clip-path":`url(#${t})`},[i.value.invert?(de(),ge("circle",{key:0,cx:r.x,cy:r.y,r:r.r,fill:r.lit},null,8,Q3)):Vt("",!0),C("circle",{cx:r.x+i.value.offset,cy:r.y,r:i.value.radius,fill:i.value.invert?r.dark:r.lit},null,8,eL)],8,J3),C("circle",{cx:r.x,cy:r.y,r:r.r,fill:"none",stroke:r.lit,"stroke-width":r.r*.03,"stroke-opacity":"0.6"},null,8,tL),r.construction?(de(),ge("g",nL,[C("circle",{cx:r.x+i.value.offset,cy:r.y,r:i.value.radius,fill:"none",stroke:r.accent,"stroke-width":r.r*.025},null,8,iL),C("line",{x1:r.x,y1:r.y,x2:r.x+i.value.offset,y2:r.y,stroke:r.accent,"stroke-width":r.r*.02,"stroke-dasharray":"6 6","stroke-opacity":"0.7"},null,8,rL),C("circle",{cx:r.x+i.value.offset,cy:r.y,r:r.r*.05,fill:r.accent},null,8,sL),C("circle",{cx:r.x,cy:r.y-r.r,r:r.r*.04,fill:r.accent},null,8,oL),C("circle",{cx:r.x,cy:r.y+r.r,r:r.r*.04,fill:r.accent},null,8,aL)])):Vt("",!0)]))}}),F0=n=>(ai("data-v-d460d6b6"),n=n(),li(),n),lL={class:"w-full h-full relative"},cL=F0(()=>C("div",{class:"text-4xl uppercase font-bold mb-2"},"Lunar Phases",-1)),uL=F0(()=>C("p",{class:"max-w-2xl mb-6 opacity-80"},[Ye(" Every phase of the moon is one circle cutting another. The second circle always meets the moon at its top and bottom, and its center slides out along the tangent function: off to infinity at the half moons, and back in from the other side. "),C("a",{href:"#/blog/moon"},"Read how it works →")],-1)),fL={class:"w-full max-w-4xl"},dL={class:"flex flex-wrap items-center gap-x-4 gap-y-2 mb-4 text-sm"},hL={class:"flex items-center gap-2 grow"},pL={class:"tabular-nums w-24"},mL={class:"flex items-center gap-2"},gL={class:"stage"},_L=["viewBox","aria-label"],vL=["x","y","width","height"],xL={class:"days",role:"group","aria-label":"Pick a day"},yL=["aria-label","aria-pressed","onClick"],SL={viewBox:"-12 -12 24 24"},Ni=28,bL=8,Mo=100,ML=jt({__name:"Moon",setup(n){const e=window.matchMedia("(prefers-reduced-motion: reduce)").matches,t=Ie(0),i=Ie(null);function r(g){const p=i.value?.getBoundingClientRect().height??1;t.value=g.target.scrollTop/p}const s=Ie(e?10:0),o=Ie(!e),a=Ie(!0),l=Et(()=>s.value/Ni),c=Et(()=>Math.round(s.value)%Ni),u={x:-3.2*Mo,y:-1.8*Mo,w:6.4*Mo,h:3.6*Mo};let f=0,d=0;function h(g){o.value&&d&&(s.value=(s.value+(g-d)/1e3*(Ni/bL))%Ni),d=g,f=requestAnimationFrame(h)}Ci(()=>f=requestAnimationFrame(h)),ji(()=>cancelAnimationFrame(f));function _(g){o.value=!1,s.value=g}return(g,p)=>(de(),ge("div",lL,[yt(ms,{progress:t.value,page:"projects"},null,8,["progress"]),C("div",{class:"top-padding w-full h-full flex justify-start items-start pb-24 flex-col overflow-scroll absolute inset-0 z-[5] main fade-under-header",ref_key:"mainContent",ref:i,onScroll:r},[cL,uL,C("div",fL,[C("div",dL,[C("button",{class:"btn",onClick:p[0]||(p[0]=m=>o.value=!o.value)},he(o.value?"Pause":"Play"),1),C("label",hL,[Ye(" Day "),Wo(C("input",{"onUpdate:modelValue":p[1]||(p[1]=m=>s.value=m),class:"grow",type:"range",min:"0",max:Ni,step:"0.01","aria-label":"Day of the cycle",onInput:p[2]||(p[2]=m=>o.value=!1)},null,544),[[qf,s.value,void 0,{number:!0}]]),C("span",pL,he(s.value.toFixed(1))+" of "+he(Ni),1)]),C("label",mL,[Wo(C("input",{"onUpdate:modelValue":p[3]||(p[3]=m=>a.value=m),type:"checkbox"},null,512),[[ag,a.value]]),Ye(" Show the sliding circle ")])]),C("figure",gL,[(de(),ge("svg",{viewBox:`${u.x} ${u.y} ${u.w} ${u.h}`,xmlns:"http://www.w3.org/2000/svg",role:"img","aria-label":`The moon on day ${s.value.toFixed(1)} of ${Ni}`},[C("rect",{x:u.x,y:u.y,width:u.w,height:u.h,fill:"#0b0b10"},null,8,vL),yt(Qp,{t:l.value,r:Mo,construction:a.value},null,8,["t","construction"])],8,_L))]),C("div",xL,[(de(),ge(tt,null,wt(Ni,m=>C("button",{key:m,type:"button",class:pt(["day",{active:m-1===c.value}]),"aria-label":`Day ${m-1}`,"aria-pressed":m-1===c.value,onClick:S=>_(m-1)},[(de(),ge("svg",SL,[yt(Qp,{t:(m-1)/Ni,r:10},null,8,["t"])]))],10,yL)),64))])])],544)]))}}),em=Zn(ML,[["__scopeId","data-v-d460d6b6"]]),wL={class:"w-full h-full relative"},EL=jt({__name:"App",setup(n){const e=["start","stars","mountains","forests","villages","tidepools","depths"],t={"/":nu,"/resume":zp,"/resume/print":Hp,"/blog":iu,"/projects":Gp,"/villages":Wp,"/phyllotaxis":qp,"/trees":Jp,"/moon":em},i=Et(()=>{const o=t[Bo.value.slice(1)||"/"];return o||(Bo.value.startsWith("#/blog/")?iu:e.some(a=>Bo.value.includes(a))?nu:RR)}),r=[zp,iu,Gp,Wp,qp,Jp,em],s=Et(()=>r.includes(i.value)?"theme":i.value===nu?"reroll":null);return fx(()=>{const o=r.includes(i.value)?Dt.value.mode:"dark";document.documentElement.dataset.mode=o}),(o,a)=>(de(),ge("div",wL,[(de(),ls(Om(i.value))),i.value!==Hp?(de(),ls(EA,{key:0,"bg-action":s.value},null,8,["bg-action"])):Vt("",!0)]))}});let uu;const TL=()=>(uu||(uu=cy(EL),uu.mount("#app")),Promise.resolve());TL();export{ls as A,Om as B,ji as C,Kn as D,Wl as E,tt as F,el as G,z2 as H,PL as I,RL as J,CL as K,AL as T,Zn as _,IL as a,de as b,ge as c,jt as d,C as e,Ye as f,yt as g,wx as h,wt as i,bi as j,Gl as k,Et as l,LL as m,pt as n,Ci as o,Vt as p,Ex as q,Ie as r,Vf as s,he as t,Ve as u,ai as v,Dm as w,li as x,Wo as y,qf as z};
