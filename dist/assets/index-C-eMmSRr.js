(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const s of o)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(o){const s={};return o.integrity&&(s.integrity=o.integrity),o.referrerPolicy&&(s.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?s.credentials="include":o.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(o){if(o.ep)return;o.ep=!0;const s=t(o);fetch(o.href,s)}})();/**
* @vue/shared v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function al(n){const e=Object.create(null);for(const t of n.split(","))e[t]=1;return t=>t in e}const ot={},ho=[],bn=()=>{},uu=()=>!1,_r=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),yr=n=>n.startsWith("onUpdate:"),Dt=Object.assign,ll=(n,e)=>{const t=n.indexOf(e);t>-1&&n.splice(t,1)},dh=Object.prototype.hasOwnProperty,Je=(n,e)=>dh.call(n,e),Be=Array.isArray,po=n=>us(n)==="[object Map]",du=n=>us(n)==="[object Set]",jl=n=>us(n)==="[object Date]",Ge=n=>typeof n=="function",yt=n=>typeof n=="string",An=n=>typeof n=="symbol",nt=n=>n!==null&&typeof n=="object",hu=n=>(nt(n)||Ge(n))&&Ge(n.then)&&Ge(n.catch),pu=Object.prototype.toString,us=n=>pu.call(n),hh=n=>us(n).slice(8,-1),mu=n=>us(n)==="[object Object]",cl=n=>yt(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,ko=al(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),xr=n=>{const e=Object.create(null);return t=>e[t]||(e[t]=n(t))},ph=/-\w/g,pn=xr(n=>n.replace(ph,e=>e.slice(1).toUpperCase())),mh=/\B([A-Z])/g,Hi=xr(n=>n.replace(mh,"-$1").toLowerCase()),gu=xr(n=>n.charAt(0).toUpperCase()+n.slice(1)),zr=xr(n=>n?`on${gu(n)}`:""),Sn=(n,e)=>!Object.is(n,e),$s=(n,...e)=>{for(let t=0;t<n.length;t++)n[t](...e)},_u=(n,e,t,i=!1)=>{Object.defineProperty(n,e,{configurable:!0,enumerable:!1,writable:i,value:t})},fl=n=>{const e=parseFloat(n);return isNaN(e)?n:e};let $l;const Tr=()=>$l||($l=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function ul(n){if(Be(n)){const e={};for(let t=0;t<n.length;t++){const i=n[t],o=yt(i)?xh(i):ul(i);if(o)for(const s in o)e[s]=o[s]}return e}else if(yt(n)||nt(n))return n}const gh=/;(?![^(]*\))/g,_h=/:([^]+)/,yh=/\/\*[^]*?\*\//g;function xh(n){const e={};return n.replace(yh,"").split(gh).forEach(t=>{if(t){const i=t.split(_h);i.length>1&&(e[i[0].trim()]=i[1].trim())}}),e}function vr(n){let e="";if(yt(n))e=n;else if(Be(n))for(let t=0;t<n.length;t++){const i=vr(n[t]);i&&(e+=i+" ")}else if(nt(n))for(const t in n)n[t]&&(e+=t+" ");return e.trim()}const Th="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",vh=al(Th);function yu(n){return!!n||n===""}function Mh(n,e){if(n.length!==e.length)return!1;let t=!0;for(let i=0;t&&i<n.length;i++)t=dl(n[i],e[i]);return t}function dl(n,e){if(n===e)return!0;let t=jl(n),i=jl(e);if(t||i)return t&&i?n.getTime()===e.getTime():!1;if(t=An(n),i=An(e),t||i)return n===e;if(t=Be(n),i=Be(e),t||i)return t&&i?Mh(n,e):!1;if(t=nt(n),i=nt(e),t||i){if(!t||!i)return!1;const o=Object.keys(n).length,s=Object.keys(e).length;if(o!==s)return!1;for(const a in n){const r=n.hasOwnProperty(a),l=e.hasOwnProperty(a);if(r&&!l||!r&&l||!dl(n[a],e[a]))return!1}}return String(n)===String(e)}const xu=n=>!!(n&&n.__v_isRef===!0),Ft=n=>yt(n)?n:n==null?"":Be(n)||nt(n)&&(n.toString===pu||!Ge(n.toString))?xu(n)?Ft(n.value):JSON.stringify(n,Tu,2):String(n),Tu=(n,e)=>xu(e)?Tu(n,e.value):po(e)?{[`Map(${e.size})`]:[...e.entries()].reduce((t,[i,o],s)=>(t[Hr(i,s)+" =>"]=o,t),{})}:du(e)?{[`Set(${e.size})`]:[...e.values()].map(t=>Hr(t))}:An(e)?Hr(e):nt(e)&&!Be(e)&&!mu(e)?String(e):e,Hr=(n,e="")=>{var t;return An(n)?`Symbol(${(t=n.description)!=null?t:e})`:n};/**
* @vue/reactivity v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Wt;class Sh{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this.__v_skip=!0,this.parent=Wt,!e&&Wt&&(this.index=(Wt.scopes||(Wt.scopes=[])).push(this)-1)}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].pause();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes)for(e=0,t=this.scopes.length;e<t;e++)this.scopes[e].resume();for(e=0,t=this.effects.length;e<t;e++)this.effects[e].resume()}}run(e){if(this._active){const t=Wt;try{return Wt=this,e()}finally{Wt=t}}}on(){++this._on===1&&(this.prevScope=Wt,Wt=this)}off(){this._on>0&&--this._on===0&&(Wt=this.prevScope,this.prevScope=void 0)}stop(e){if(this._active){this._active=!1;let t,i;for(t=0,i=this.effects.length;t<i;t++)this.effects[t].stop();for(this.effects.length=0,t=0,i=this.cleanups.length;t<i;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){for(t=0,i=this.scopes.length;t<i;t++)this.scopes[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){const o=this.parent.scopes.pop();o&&o!==this&&(this.parent.scopes[this.index]=o,o.index=this.index)}this.parent=void 0}}}function Eh(){return Wt}let st;const kr=new WeakSet;class vu{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Wt&&Wt.active&&Wt.effects.push(this)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,kr.has(this)&&(kr.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Su(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Kl(this),Eu(this);const e=st,t=mn;st=this,mn=!0;try{return this.fn()}finally{bu(this),st=e,mn=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ml(e);this.deps=this.depsTail=void 0,Kl(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?kr.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Da(this)&&this.run()}get dirty(){return Da(this)}}let Mu=0,Go,Vo;function Su(n,e=!1){if(n.flags|=8,e){n.next=Vo,Vo=n;return}n.next=Go,Go=n}function hl(){Mu++}function pl(){if(--Mu>0)return;if(Vo){let e=Vo;for(Vo=void 0;e;){const t=e.next;e.next=void 0,e.flags&=-9,e=t}}let n;for(;Go;){let e=Go;for(Go=void 0;e;){const t=e.next;if(e.next=void 0,e.flags&=-9,e.flags&1)try{e.trigger()}catch(i){n||(n=i)}e=t}}if(n)throw n}function Eu(n){for(let e=n.deps;e;e=e.nextDep)e.version=-1,e.prevActiveLink=e.dep.activeLink,e.dep.activeLink=e}function bu(n){let e,t=n.depsTail,i=t;for(;i;){const o=i.prevDep;i.version===-1?(i===t&&(t=o),ml(i),bh(i)):e=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=o}n.deps=e,n.depsTail=t}function Da(n){for(let e=n.deps;e;e=e.nextDep)if(e.dep.version!==e.version||e.dep.computed&&(Au(e.dep.computed)||e.dep.version!==e.version))return!0;return!!n._dirty}function Au(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===es)||(n.globalVersion=es,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Da(n))))return;n.flags|=2;const e=n.dep,t=st,i=mn;st=n,mn=!0;try{Eu(n);const o=n.fn(n._value);(e.version===0||Sn(o,n._value))&&(n.flags|=128,n._value=o,e.version++)}catch(o){throw e.version++,o}finally{st=t,mn=i,bu(n),n.flags&=-3}}function ml(n,e=!1){const{dep:t,prevSub:i,nextSub:o}=n;if(i&&(i.nextSub=o,n.prevSub=void 0),o&&(o.prevSub=i,n.nextSub=void 0),t.subs===n&&(t.subs=i,!i&&t.computed)){t.computed.flags&=-5;for(let s=t.computed.deps;s;s=s.nextDep)ml(s,!0)}!e&&!--t.sc&&t.map&&t.map.delete(t.key)}function bh(n){const{prevDep:e,nextDep:t}=n;e&&(e.nextDep=t,n.prevDep=void 0),t&&(t.prevDep=e,n.nextDep=void 0)}let mn=!0;const wu=[];function Xn(){wu.push(mn),mn=!1}function qn(){const n=wu.pop();mn=n===void 0?!0:n}function Kl(n){const{cleanup:e}=n;if(n.cleanup=void 0,e){const t=st;st=void 0;try{e()}finally{st=t}}}let es=0;class Ah{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class gl{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!st||!mn||st===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==st)t=this.activeLink=new Ah(st,this),st.deps?(t.prevDep=st.depsTail,st.depsTail.nextDep=t,st.depsTail=t):st.deps=st.depsTail=t,Lu(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){const i=t.nextDep;i.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=i),t.prevDep=st.depsTail,t.nextDep=void 0,st.depsTail.nextDep=t,st.depsTail=t,st.deps===t&&(st.deps=i)}return t}trigger(e){this.version++,es++,this.notify(e)}notify(e){hl();try{for(let t=this.subs;t;t=t.prevSub)t.sub.notify()&&t.sub.dep.notify()}finally{pl()}}}function Lu(n){if(n.dep.sc++,n.sub.flags&4){const e=n.dep.computed;if(e&&!n.dep.subs){e.flags|=20;for(let i=e.deps;i;i=i.nextDep)Lu(i)}const t=n.dep.subs;t!==n&&(n.prevSub=t,t&&(t.nextSub=n)),n.dep.subs=n}}const Ua=new WeakMap,Pi=Symbol(""),Na=Symbol(""),ts=Symbol("");function It(n,e,t){if(mn&&st){let i=Ua.get(n);i||Ua.set(n,i=new Map);let o=i.get(t);o||(i.set(t,o=new gl),o.map=i,o.key=t),o.track()}}function Hn(n,e,t,i,o,s){const a=Ua.get(n);if(!a){es++;return}const r=l=>{l&&l.trigger()};if(hl(),e==="clear")a.forEach(r);else{const l=Be(n),c=l&&cl(t);if(l&&t==="length"){const f=Number(i);a.forEach((u,d)=>{(d==="length"||d===ts||!An(d)&&d>=f)&&r(u)})}else switch((t!==void 0||a.has(void 0))&&r(a.get(t)),c&&r(a.get(ts)),e){case"add":l?c&&r(a.get("length")):(r(a.get(Pi)),po(n)&&r(a.get(Na)));break;case"delete":l||(r(a.get(Pi)),po(n)&&r(a.get(Na)));break;case"set":po(n)&&r(a.get(Pi));break}}pl()}function Gi(n){const e=Ze(n);return e===n?e:(It(e,"iterate",ts),rn(n)?e:e.map(gn))}function Mr(n){return It(n=Ze(n),"iterate",ts),n}function Tn(n,e){return Yn(n)?To(Di(n)?gn(e):e):gn(e)}const wh={__proto__:null,[Symbol.iterator](){return Gr(this,Symbol.iterator,n=>Tn(this,n))},concat(...n){return Gi(this).concat(...n.map(e=>Be(e)?Gi(e):e))},entries(){return Gr(this,"entries",n=>(n[1]=Tn(this,n[1]),n))},every(n,e){return In(this,"every",n,e,void 0,arguments)},filter(n,e){return In(this,"filter",n,e,t=>t.map(i=>Tn(this,i)),arguments)},find(n,e){return In(this,"find",n,e,t=>Tn(this,t),arguments)},findIndex(n,e){return In(this,"findIndex",n,e,void 0,arguments)},findLast(n,e){return In(this,"findLast",n,e,t=>Tn(this,t),arguments)},findLastIndex(n,e){return In(this,"findLastIndex",n,e,void 0,arguments)},forEach(n,e){return In(this,"forEach",n,e,void 0,arguments)},includes(...n){return Vr(this,"includes",n)},indexOf(...n){return Vr(this,"indexOf",n)},join(n){return Gi(this).join(n)},lastIndexOf(...n){return Vr(this,"lastIndexOf",n)},map(n,e){return In(this,"map",n,e,void 0,arguments)},pop(){return Po(this,"pop")},push(...n){return Po(this,"push",n)},reduce(n,...e){return Zl(this,"reduce",n,e)},reduceRight(n,...e){return Zl(this,"reduceRight",n,e)},shift(){return Po(this,"shift")},some(n,e){return In(this,"some",n,e,void 0,arguments)},splice(...n){return Po(this,"splice",n)},toReversed(){return Gi(this).toReversed()},toSorted(n){return Gi(this).toSorted(n)},toSpliced(...n){return Gi(this).toSpliced(...n)},unshift(...n){return Po(this,"unshift",n)},values(){return Gr(this,"values",n=>Tn(this,n))}};function Gr(n,e,t){const i=Mr(n),o=i[e]();return i!==n&&!rn(n)&&(o._next=o.next,o.next=()=>{const s=o._next();return s.done||(s.value=t(s.value)),s}),o}const Lh=Array.prototype;function In(n,e,t,i,o,s){const a=Mr(n),r=a!==n&&!rn(n),l=a[e];if(l!==Lh[e]){const u=l.apply(n,s);return r?gn(u):u}let c=t;a!==n&&(r?c=function(u,d){return t.call(this,Tn(n,u),d,n)}:t.length>2&&(c=function(u,d){return t.call(this,u,d,n)}));const f=l.call(a,c,i);return r&&o?o(f):f}function Zl(n,e,t,i){const o=Mr(n),s=o!==n&&!rn(n);let a=t,r=!1;o!==n&&(s?(r=i.length===0,a=function(c,f,u){return r&&(r=!1,c=Tn(n,c)),t.call(this,c,Tn(n,f),u,n)}):t.length>3&&(a=function(c,f,u){return t.call(this,c,f,u,n)}));const l=o[e](a,...i);return r?Tn(n,l):l}function Vr(n,e,t){const i=Ze(n);It(i,"iterate",ts);const o=i[e](...t);return(o===-1||o===!1)&&Tl(t[0])?(t[0]=Ze(t[0]),i[e](...t)):o}function Po(n,e,t=[]){Xn(),hl();const i=Ze(n)[e].apply(n,t);return pl(),qn(),i}const Rh=al("__proto__,__v_isRef,__isVue"),Ru=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(An));function Ch(n){An(n)||(n=String(n));const e=Ze(this);return It(e,"has",n),e.hasOwnProperty(n)}class Cu{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,i){if(t==="__v_skip")return e.__v_skip;const o=this._isReadonly,s=this._isShallow;if(t==="__v_isReactive")return!o;if(t==="__v_isReadonly")return o;if(t==="__v_isShallow")return s;if(t==="__v_raw")return i===(o?s?Hh:Uu:s?Du:Pu).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(i)?e:void 0;const a=Be(e);if(!o){let l;if(a&&(l=wh[t]))return l;if(t==="hasOwnProperty")return Ch}const r=Reflect.get(e,t,Pt(e)?e:i);if((An(t)?Ru.has(t):Rh(t))||(o||It(e,"get",t),s))return r;if(Pt(r)){const l=a&&cl(t)?r:r.value;return o&&nt(l)?Fa(l):l}return nt(r)?o?Fa(r):yl(r):r}}class Iu extends Cu{constructor(e=!1){super(!1,e)}set(e,t,i,o){let s=e[t];const a=Be(e)&&cl(t);if(!this._isShallow){const c=Yn(s);if(!rn(i)&&!Yn(i)&&(s=Ze(s),i=Ze(i)),!a&&Pt(s)&&!Pt(i))return c||(s.value=i),!0}const r=a?Number(t)<e.length:Je(e,t),l=Reflect.set(e,t,i,Pt(e)?e:o);return e===Ze(o)&&(r?Sn(i,s)&&Hn(e,"set",t,i):Hn(e,"add",t,i)),l}deleteProperty(e,t){const i=Je(e,t);e[t];const o=Reflect.deleteProperty(e,t);return o&&i&&Hn(e,"delete",t,void 0),o}has(e,t){const i=Reflect.has(e,t);return(!An(t)||!Ru.has(t))&&It(e,"has",t),i}ownKeys(e){return It(e,"iterate",Be(e)?"length":Pi),Reflect.ownKeys(e)}}class Ih extends Cu{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}}const Ph=new Iu,Dh=new Ih,Uh=new Iu(!0);const Oa=n=>n,xs=n=>Reflect.getPrototypeOf(n);function Nh(n,e,t){return function(...i){const o=this.__v_raw,s=Ze(o),a=po(s),r=n==="entries"||n===Symbol.iterator&&a,l=n==="keys"&&a,c=o[n](...i),f=t?Oa:e?To:gn;return!e&&It(s,"iterate",l?Na:Pi),Dt(Object.create(c),{next(){const{value:u,done:d}=c.next();return d?{value:u,done:d}:{value:r?[f(u[0]),f(u[1])]:f(u),done:d}}})}}function Ts(n){return function(...e){return n==="delete"?!1:n==="clear"?void 0:this}}function Oh(n,e){const t={get(o){const s=this.__v_raw,a=Ze(s),r=Ze(o);n||(Sn(o,r)&&It(a,"get",o),It(a,"get",r));const{has:l}=xs(a),c=e?Oa:n?To:gn;if(l.call(a,o))return c(s.get(o));if(l.call(a,r))return c(s.get(r));s!==a&&s.get(o)},get size(){const o=this.__v_raw;return!n&&It(Ze(o),"iterate",Pi),o.size},has(o){const s=this.__v_raw,a=Ze(s),r=Ze(o);return n||(Sn(o,r)&&It(a,"has",o),It(a,"has",r)),o===r?s.has(o):s.has(o)||s.has(r)},forEach(o,s){const a=this,r=a.__v_raw,l=Ze(r),c=e?Oa:n?To:gn;return!n&&It(l,"iterate",Pi),r.forEach((f,u)=>o.call(s,c(f),c(u),a))}};return Dt(t,n?{add:Ts("add"),set:Ts("set"),delete:Ts("delete"),clear:Ts("clear")}:{add(o){const s=Ze(this),a=xs(s),r=Ze(o),l=!e&&!rn(o)&&!Yn(o)?r:o;return a.has.call(s,l)||Sn(o,l)&&a.has.call(s,o)||Sn(r,l)&&a.has.call(s,r)||(s.add(l),Hn(s,"add",l,l)),this},set(o,s){!e&&!rn(s)&&!Yn(s)&&(s=Ze(s));const a=Ze(this),{has:r,get:l}=xs(a);let c=r.call(a,o);c||(o=Ze(o),c=r.call(a,o));const f=l.call(a,o);return a.set(o,s),c?Sn(s,f)&&Hn(a,"set",o,s):Hn(a,"add",o,s),this},delete(o){const s=Ze(this),{has:a,get:r}=xs(s);let l=a.call(s,o);l||(o=Ze(o),l=a.call(s,o)),r&&r.call(s,o);const c=s.delete(o);return l&&Hn(s,"delete",o,void 0),c},clear(){const o=Ze(this),s=o.size!==0,a=o.clear();return s&&Hn(o,"clear",void 0,void 0),a}}),["keys","values","entries",Symbol.iterator].forEach(o=>{t[o]=Nh(o,n,e)}),t}function _l(n,e){const t=Oh(n,e);return(i,o,s)=>o==="__v_isReactive"?!n:o==="__v_isReadonly"?n:o==="__v_raw"?i:Reflect.get(Je(t,o)&&o in i?t:i,o,s)}const Fh={get:_l(!1,!1)},Bh={get:_l(!1,!0)},zh={get:_l(!0,!1)};const Pu=new WeakMap,Du=new WeakMap,Uu=new WeakMap,Hh=new WeakMap;function kh(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function Gh(n){return n.__v_skip||!Object.isExtensible(n)?0:kh(hh(n))}function yl(n){return Yn(n)?n:xl(n,!1,Ph,Fh,Pu)}function Vh(n){return xl(n,!1,Uh,Bh,Du)}function Fa(n){return xl(n,!0,Dh,zh,Uu)}function xl(n,e,t,i,o){if(!nt(n)||n.__v_raw&&!(e&&n.__v_isReactive))return n;const s=Gh(n);if(s===0)return n;const a=o.get(n);if(a)return a;const r=new Proxy(n,s===2?i:t);return o.set(n,r),r}function Di(n){return Yn(n)?Di(n.__v_raw):!!(n&&n.__v_isReactive)}function Yn(n){return!!(n&&n.__v_isReadonly)}function rn(n){return!!(n&&n.__v_isShallow)}function Tl(n){return n?!!n.__v_raw:!1}function Ze(n){const e=n&&n.__v_raw;return e?Ze(e):n}function Wh(n){return!Je(n,"__v_skip")&&Object.isExtensible(n)&&_u(n,"__v_skip",!0),n}const gn=n=>nt(n)?yl(n):n,To=n=>nt(n)?Fa(n):n;function Pt(n){return n?n.__v_isRef===!0:!1}function Wo(n){return Xh(n,!1)}function Xh(n,e){return Pt(n)?n:new qh(n,e)}class qh{constructor(e,t){this.dep=new gl,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:Ze(e),this._value=t?e:gn(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){const t=this._rawValue,i=this.__v_isShallow||rn(e)||Yn(e);e=i?e:Ze(e),Sn(e,t)&&(this._rawValue=e,this._value=i?e:gn(e),this.dep.trigger())}}function Yh(n){return Pt(n)?n.value:n}const jh={get:(n,e,t)=>e==="__v_raw"?n:Yh(Reflect.get(n,e,t)),set:(n,e,t,i)=>{const o=n[e];return Pt(o)&&!Pt(t)?(o.value=t,!0):Reflect.set(n,e,t,i)}};function Nu(n){return Di(n)?n:new Proxy(n,jh)}class $h{constructor(e,t,i){this.fn=e,this.setter=t,this._value=void 0,this.dep=new gl(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=es-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&st!==this)return Su(this,!0),!0}get value(){const e=this.dep.track();return Au(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}}function Kh(n,e,t=!1){let i,o;return Ge(n)?i=n:(i=n.get,o=n.set),new $h(i,o,t)}const vs={},ir=new WeakMap;let Ai;function Zh(n,e=!1,t=Ai){if(t){let i=ir.get(t);i||ir.set(t,i=[]),i.push(n)}}function Jh(n,e,t=ot){const{immediate:i,deep:o,once:s,scheduler:a,augmentJob:r,call:l}=t,c=S=>o?S:rn(S)||o===!1||o===0?kn(S,1):kn(S);let f,u,d,p,_=!1,v=!1;if(Pt(n)?(u=()=>n.value,_=rn(n)):Di(n)?(u=()=>c(n),_=!0):Be(n)?(v=!0,_=n.some(S=>Di(S)||rn(S)),u=()=>n.map(S=>{if(Pt(S))return S.value;if(Di(S))return c(S);if(Ge(S))return l?l(S,2):S()})):Ge(n)?e?u=l?()=>l(n,2):n:u=()=>{if(d){Xn();try{d()}finally{qn()}}const S=Ai;Ai=f;try{return l?l(n,3,[p]):n(p)}finally{Ai=S}}:u=bn,e&&o){const S=u,P=o===!0?1/0:o;u=()=>kn(S(),P)}const m=Eh(),h=()=>{f.stop(),m&&m.active&&ll(m.effects,f)};if(s&&e){const S=e;e=(...P)=>{S(...P),h()}}let b=v?new Array(n.length).fill(vs):vs;const x=S=>{if(!(!(f.flags&1)||!f.dirty&&!S))if(e){const P=f.run();if(o||_||(v?P.some((I,L)=>Sn(I,b[L])):Sn(P,b))){d&&d();const I=Ai;Ai=f;try{const L=[P,b===vs?void 0:v&&b[0]===vs?[]:b,p];b=P,l?l(e,3,L):e(...L)}finally{Ai=I}}}else f.run()};return r&&r(x),f=new vu(u),f.scheduler=a?()=>a(x,!1):x,p=S=>Zh(S,!1,f),d=f.onStop=()=>{const S=ir.get(f);if(S){if(l)l(S,4);else for(const P of S)P();ir.delete(f)}},e?i?x(!0):b=f.run():a?a(x.bind(null,!0),!0):f.run(),h.pause=f.pause.bind(f),h.resume=f.resume.bind(f),h.stop=h,h}function kn(n,e=1/0,t){if(e<=0||!nt(n)||n.__v_skip||(t=t||new Map,(t.get(n)||0)>=e))return n;if(t.set(n,e),e--,Pt(n))kn(n.value,e,t);else if(Be(n))for(let i=0;i<n.length;i++)kn(n[i],e,t);else if(du(n)||po(n))n.forEach(i=>{kn(i,e,t)});else if(mu(n)){for(const i in n)kn(n[i],e,t);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&kn(n[i],e,t)}return n}/**
* @vue/runtime-core v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function ds(n,e,t,i){try{return i?n(...i):n()}catch(o){Sr(o,e,t)}}function wn(n,e,t,i){if(Ge(n)){const o=ds(n,e,t,i);return o&&hu(o)&&o.catch(s=>{Sr(s,e,t)}),o}if(Be(n)){const o=[];for(let s=0;s<n.length;s++)o.push(wn(n[s],e,t,i));return o}}function Sr(n,e,t,i=!0){const o=e?e.vnode:null,{errorHandler:s,throwUnhandledErrorInProduction:a}=e&&e.appContext.config||ot;if(e){let r=e.parent;const l=e.proxy,c=`https://vuejs.org/error-reference/#runtime-${t}`;for(;r;){const f=r.ec;if(f){for(let u=0;u<f.length;u++)if(f[u](n,l,c)===!1)return}r=r.parent}if(s){Xn(),ds(s,null,10,[n,l,c]),qn();return}}Qh(n,t,o,i,a)}function Qh(n,e,t,i=!0,o=!1){if(o)throw n;console.error(n)}const zt=[];let yn=-1;const mo=[];let ti=null,ao=0;const Ou=Promise.resolve();let or=null;function ep(n){const e=or||Ou;return n?e.then(this?n.bind(this):n):e}function tp(n){let e=yn+1,t=zt.length;for(;e<t;){const i=e+t>>>1,o=zt[i],s=ns(o);s<n||s===n&&o.flags&2?e=i+1:t=i}return e}function vl(n){if(!(n.flags&1)){const e=ns(n),t=zt[zt.length-1];!t||!(n.flags&2)&&e>=ns(t)?zt.push(n):zt.splice(tp(e),0,n),n.flags|=1,Fu()}}function Fu(){or||(or=Ou.then(zu))}function np(n){Be(n)?mo.push(...n):ti&&n.id===-1?ti.splice(ao+1,0,n):n.flags&1||(mo.push(n),n.flags|=1),Fu()}function Jl(n,e,t=yn+1){for(;t<zt.length;t++){const i=zt[t];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;zt.splice(t,1),t--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function Bu(n){if(mo.length){const e=[...new Set(mo)].sort((t,i)=>ns(t)-ns(i));if(mo.length=0,ti){ti.push(...e);return}for(ti=e,ao=0;ao<ti.length;ao++){const t=ti[ao];t.flags&4&&(t.flags&=-2),t.flags&8||t(),t.flags&=-2}ti=null,ao=0}}const ns=n=>n.id==null?n.flags&2?-1:1/0:n.id;function zu(n){try{for(yn=0;yn<zt.length;yn++){const e=zt[yn];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),ds(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;yn<zt.length;yn++){const e=zt[yn];e&&(e.flags&=-2)}yn=-1,zt.length=0,Bu(),or=null,(zt.length||mo.length)&&zu()}}let sn=null,Hu=null;function sr(n){const e=sn;return sn=n,Hu=n&&n.type.__scopeId||null,e}function ip(n,e=sn,t){if(!e||n._n)return n;const i=(...o)=>{i._d&&cc(-1);const s=sr(e);let a;try{a=n(...o)}finally{sr(s),i._d&&cc(1)}return a};return i._n=!0,i._c=!0,i._d=!0,i}function op(n,e){if(sn===null)return n;const t=wr(sn),i=n.dirs||(n.dirs=[]);for(let o=0;o<e.length;o++){let[s,a,r,l=ot]=e[o];s&&(Ge(s)&&(s={mounted:s,updated:s}),s.deep&&kn(a),i.push({dir:s,instance:t,value:a,oldValue:void 0,arg:r,modifiers:l}))}return n}function yi(n,e,t,i){const o=n.dirs,s=e&&e.dirs;for(let a=0;a<o.length;a++){const r=o[a];s&&(r.oldValue=s[a].value);let l=r.dir[i];l&&(Xn(),wn(l,t,8,[n.el,r,n,e]),qn())}}function sp(n,e){if(kt){let t=kt.provides;const i=kt.parent&&kt.parent.provides;i===t&&(t=kt.provides=Object.create(i)),t[n]=e}}function Ks(n,e,t=!1){const i=om();if(i||_o){let o=_o?_o._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(o&&n in o)return o[n];if(arguments.length>1)return t&&Ge(e)?e.call(i&&i.proxy):e}}const rp=Symbol.for("v-scx"),ap=()=>Ks(rp);function Zs(n,e,t){return ku(n,e,t)}function ku(n,e,t=ot){const{immediate:i,deep:o,flush:s,once:a}=t,r=Dt({},t),l=e&&i||!e&&s!=="post";let c;if(os){if(s==="sync"){const p=ap();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=bn,p.resume=bn,p.pause=bn,p}}const f=kt;r.call=(p,_,v)=>wn(p,f,_,v);let u=!1;s==="post"?r.scheduler=p=>{Vt(p,f&&f.suspense)}:s!=="sync"&&(u=!0,r.scheduler=(p,_)=>{_?p():vl(p)}),r.augmentJob=p=>{e&&(p.flags|=4),u&&(p.flags|=2,f&&(p.id=f.uid,p.i=f))};const d=Jh(n,e,r);return os&&(c?c.push(d):l&&d()),d}function lp(n,e,t){const i=this.proxy,o=yt(n)?n.includes(".")?Gu(i,n):()=>i[n]:n.bind(i,i);let s;Ge(e)?s=e:(s=e.handler,t=e);const a=hs(this),r=ku(o,s.bind(i),t);return a(),r}function Gu(n,e){const t=e.split(".");return()=>{let i=n;for(let o=0;o<t.length&&i;o++)i=i[t[o]];return i}}const cp=Symbol("_vte"),fp=n=>n.__isTeleport,up=Symbol("_leaveCb");function Ml(n,e){n.shapeFlag&6&&n.component?(n.transition=e,Ml(n.component.subTree,e)):n.shapeFlag&128?(n.ssContent.transition=e.clone(n.ssContent),n.ssFallback.transition=e.clone(n.ssFallback)):n.transition=e}function Vu(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Ql(n,e){let t;return!!((t=Object.getOwnPropertyDescriptor(n,e))&&!t.configurable)}const rr=new WeakMap;function Xo(n,e,t,i,o=!1){if(Be(n)){n.forEach((v,m)=>Xo(v,e&&(Be(e)?e[m]:e),t,i,o));return}if(qo(i)&&!o){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Xo(n,e,t,i.component.subTree);return}const s=i.shapeFlag&4?wr(i.component):i.el,a=o?null:s,{i:r,r:l}=n,c=e&&e.r,f=r.refs===ot?r.refs={}:r.refs,u=r.setupState,d=Ze(u),p=u===ot?uu:v=>Ql(f,v)?!1:Je(d,v),_=(v,m)=>!(m&&Ql(f,m));if(c!=null&&c!==l){if(ec(e),yt(c))f[c]=null,p(c)&&(u[c]=null);else if(Pt(c)){const v=e;_(c,v.k)&&(c.value=null),v.k&&(f[v.k]=null)}}if(Ge(l))ds(l,r,12,[a,f]);else{const v=yt(l),m=Pt(l);if(v||m){const h=()=>{if(n.f){const b=v?p(l)?u[l]:f[l]:_()||!n.k?l.value:f[n.k];if(o)Be(b)&&ll(b,s);else if(Be(b))b.includes(s)||b.push(s);else if(v)f[l]=[s],p(l)&&(u[l]=f[l]);else{const x=[s];_(l,n.k)&&(l.value=x),n.k&&(f[n.k]=x)}}else v?(f[l]=a,p(l)&&(u[l]=a)):m&&(_(l,n.k)&&(l.value=a),n.k&&(f[n.k]=a))};if(a){const b=()=>{h(),rr.delete(n)};b.id=-1,rr.set(n,b),Vt(b,t)}else ec(n),h()}}}function ec(n){const e=rr.get(n);e&&(e.flags|=8,rr.delete(n))}Tr().requestIdleCallback;Tr().cancelIdleCallback;const qo=n=>!!n.type.__asyncLoader,Wu=n=>n.type.__isKeepAlive;function dp(n,e){Xu(n,"a",e)}function hp(n,e){Xu(n,"da",e)}function Xu(n,e,t=kt){const i=n.__wdc||(n.__wdc=()=>{let o=t;for(;o;){if(o.isDeactivated)return;o=o.parent}return n()});if(Er(e,i,t),t){let o=t.parent;for(;o&&o.parent;)Wu(o.parent.vnode)&&pp(i,e,t,o),o=o.parent}}function pp(n,e,t,i){const o=Er(e,n,i,!0);Yu(()=>{ll(i[e],o)},t)}function Er(n,e,t=kt,i=!1){if(t){const o=t[n]||(t[n]=[]),s=e.__weh||(e.__weh=(...a)=>{Xn();const r=hs(t),l=wn(e,t,n,a);return r(),qn(),l});return i?o.unshift(s):o.push(s),s}}const jn=n=>(e,t=kt)=>{(!os||n==="sp")&&Er(n,(...i)=>e(...i),t)},mp=jn("bm"),qu=jn("m"),gp=jn("bu"),_p=jn("u"),yp=jn("bum"),Yu=jn("um"),xp=jn("sp"),Tp=jn("rtg"),vp=jn("rtc");function Mp(n,e=kt){Er("ec",n,e)}const Sp=Symbol.for("v-ndc");function go(n,e,t,i){let o;const s=t,a=Be(n);if(a||yt(n)){const r=a&&Di(n);let l=!1,c=!1;r&&(l=!rn(n),c=Yn(n),n=Mr(n)),o=new Array(n.length);for(let f=0,u=n.length;f<u;f++)o[f]=e(l?c?To(gn(n[f])):gn(n[f]):n[f],f,void 0,s)}else if(typeof n=="number"){o=new Array(n);for(let r=0;r<n;r++)o[r]=e(r+1,r,void 0,s)}else if(nt(n))if(n[Symbol.iterator])o=Array.from(n,(r,l)=>e(r,l,void 0,s));else{const r=Object.keys(n);o=new Array(r.length);for(let l=0,c=r.length;l<c;l++){const f=r[l];o[l]=e(n[f],f,l,s)}}else o=[];return o}const Ba=n=>n?gd(n)?wr(n):Ba(n.parent):null,Yo=Dt(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>Ba(n.parent),$root:n=>Ba(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>$u(n),$forceUpdate:n=>n.f||(n.f=()=>{vl(n.update)}),$nextTick:n=>n.n||(n.n=ep.bind(n.proxy)),$watch:n=>lp.bind(n)}),Wr=(n,e)=>n!==ot&&!n.__isScriptSetup&&Je(n,e),Ep={get({_:n},e){if(e==="__v_skip")return!0;const{ctx:t,setupState:i,data:o,props:s,accessCache:a,type:r,appContext:l}=n;if(e[0]!=="$"){const d=a[e];if(d!==void 0)switch(d){case 1:return i[e];case 2:return o[e];case 4:return t[e];case 3:return s[e]}else{if(Wr(i,e))return a[e]=1,i[e];if(o!==ot&&Je(o,e))return a[e]=2,o[e];if(Je(s,e))return a[e]=3,s[e];if(t!==ot&&Je(t,e))return a[e]=4,t[e];za&&(a[e]=0)}}const c=Yo[e];let f,u;if(c)return e==="$attrs"&&It(n.attrs,"get",""),c(n);if((f=r.__cssModules)&&(f=f[e]))return f;if(t!==ot&&Je(t,e))return a[e]=4,t[e];if(u=l.config.globalProperties,Je(u,e))return u[e]},set({_:n},e,t){const{data:i,setupState:o,ctx:s}=n;return Wr(o,e)?(o[e]=t,!0):i!==ot&&Je(i,e)?(i[e]=t,!0):Je(n.props,e)||e[0]==="$"&&e.slice(1)in n?!1:(s[e]=t,!0)},has({_:{data:n,setupState:e,accessCache:t,ctx:i,appContext:o,props:s,type:a}},r){let l;return!!(t[r]||n!==ot&&r[0]!=="$"&&Je(n,r)||Wr(e,r)||Je(s,r)||Je(i,r)||Je(Yo,r)||Je(o.config.globalProperties,r)||(l=a.__cssModules)&&l[r])},defineProperty(n,e,t){return t.get!=null?n._.accessCache[e]=0:Je(t,"value")&&this.set(n,e,t.value,null),Reflect.defineProperty(n,e,t)}};function tc(n){return Be(n)?n.reduce((e,t)=>(e[t]=null,e),{}):n}let za=!0;function bp(n){const e=$u(n),t=n.proxy,i=n.ctx;za=!1,e.beforeCreate&&nc(e.beforeCreate,n,"bc");const{data:o,computed:s,methods:a,watch:r,provide:l,inject:c,created:f,beforeMount:u,mounted:d,beforeUpdate:p,updated:_,activated:v,deactivated:m,beforeDestroy:h,beforeUnmount:b,destroyed:x,unmounted:S,render:P,renderTracked:I,renderTriggered:L,errorCaptured:H,serverPrefetch:ae,expose:M,inheritAttrs:w,components:re,directives:oe,filters:N}=e;if(c&&Ap(c,i,null),a)for(const ee in a){const W=a[ee];Ge(W)&&(i[ee]=W.bind(t))}if(o){const ee=o.call(t,t);nt(ee)&&(n.data=yl(ee))}if(za=!0,s)for(const ee in s){const W=s[ee],ie=Ge(W)?W.bind(t,t):Ge(W.get)?W.get.bind(t,t):bn,ce=!Ge(W)&&Ge(W.set)?W.set.bind(t):bn,ue=Ko({get:ie,set:ce});Object.defineProperty(i,ee,{enumerable:!0,configurable:!0,get:()=>ue.value,set:_e=>ue.value=_e})}if(r)for(const ee in r)ju(r[ee],i,t,ee);if(l){const ee=Ge(l)?l.call(t):l;Reflect.ownKeys(ee).forEach(W=>{sp(W,ee[W])})}f&&nc(f,n,"c");function V(ee,W){Be(W)?W.forEach(ie=>ee(ie.bind(t))):W&&ee(W.bind(t))}if(V(mp,u),V(qu,d),V(gp,p),V(_p,_),V(dp,v),V(hp,m),V(Mp,H),V(vp,I),V(Tp,L),V(yp,b),V(Yu,S),V(xp,ae),Be(M))if(M.length){const ee=n.exposed||(n.exposed={});M.forEach(W=>{Object.defineProperty(ee,W,{get:()=>t[W],set:ie=>t[W]=ie,enumerable:!0})})}else n.exposed||(n.exposed={});P&&n.render===bn&&(n.render=P),w!=null&&(n.inheritAttrs=w),re&&(n.components=re),oe&&(n.directives=oe),ae&&Vu(n)}function Ap(n,e,t=bn){Be(n)&&(n=Ha(n));for(const i in n){const o=n[i];let s;nt(o)?"default"in o?s=Ks(o.from||i,o.default,!0):s=Ks(o.from||i):s=Ks(o),Pt(s)?Object.defineProperty(e,i,{enumerable:!0,configurable:!0,get:()=>s.value,set:a=>s.value=a}):e[i]=s}}function nc(n,e,t){wn(Be(n)?n.map(i=>i.bind(e.proxy)):n.bind(e.proxy),e,t)}function ju(n,e,t,i){let o=i.includes(".")?Gu(t,i):()=>t[i];if(yt(n)){const s=e[n];Ge(s)&&Zs(o,s)}else if(Ge(n))Zs(o,n.bind(t));else if(nt(n))if(Be(n))n.forEach(s=>ju(s,e,t,i));else{const s=Ge(n.handler)?n.handler.bind(t):e[n.handler];Ge(s)&&Zs(o,s,n)}}function $u(n){const e=n.type,{mixins:t,extends:i}=e,{mixins:o,optionsCache:s,config:{optionMergeStrategies:a}}=n.appContext,r=s.get(e);let l;return r?l=r:!o.length&&!t&&!i?l=e:(l={},o.length&&o.forEach(c=>ar(l,c,a,!0)),ar(l,e,a)),nt(e)&&s.set(e,l),l}function ar(n,e,t,i=!1){const{mixins:o,extends:s}=e;s&&ar(n,s,t,!0),o&&o.forEach(a=>ar(n,a,t,!0));for(const a in e)if(!(i&&a==="expose")){const r=wp[a]||t&&t[a];n[a]=r?r(n[a],e[a]):e[a]}return n}const wp={data:ic,props:oc,emits:oc,methods:Ho,computed:Ho,beforeCreate:Nt,created:Nt,beforeMount:Nt,mounted:Nt,beforeUpdate:Nt,updated:Nt,beforeDestroy:Nt,beforeUnmount:Nt,destroyed:Nt,unmounted:Nt,activated:Nt,deactivated:Nt,errorCaptured:Nt,serverPrefetch:Nt,components:Ho,directives:Ho,watch:Rp,provide:ic,inject:Lp};function ic(n,e){return e?n?function(){return Dt(Ge(n)?n.call(this,this):n,Ge(e)?e.call(this,this):e)}:e:n}function Lp(n,e){return Ho(Ha(n),Ha(e))}function Ha(n){if(Be(n)){const e={};for(let t=0;t<n.length;t++)e[n[t]]=n[t];return e}return n}function Nt(n,e){return n?[...new Set([].concat(n,e))]:e}function Ho(n,e){return n?Dt(Object.create(null),n,e):e}function oc(n,e){return n?Be(n)&&Be(e)?[...new Set([...n,...e])]:Dt(Object.create(null),tc(n),tc(e??{})):e}function Rp(n,e){if(!n)return e;if(!e)return n;const t=Dt(Object.create(null),n);for(const i in e)t[i]=Nt(n[i],e[i]);return t}function Ku(){return{app:null,config:{isNativeTag:uu,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let Cp=0;function Ip(n,e){return function(i,o=null){Ge(i)||(i=Dt({},i)),o!=null&&!nt(o)&&(o=null);const s=Ku(),a=new WeakSet,r=[];let l=!1;const c=s.app={_uid:Cp++,_component:i,_props:o,_container:null,_context:s,_instance:null,version:fm,get config(){return s.config},set config(f){},use(f,...u){return a.has(f)||(f&&Ge(f.install)?(a.add(f),f.install(c,...u)):Ge(f)&&(a.add(f),f(c,...u))),c},mixin(f){return s.mixins.includes(f)||s.mixins.push(f),c},component(f,u){return u?(s.components[f]=u,c):s.components[f]},directive(f,u){return u?(s.directives[f]=u,c):s.directives[f]},mount(f,u,d){if(!l){const p=c._ceVNode||an(i,o);return p.appContext=s,d===!0?d="svg":d===!1&&(d=void 0),n(p,f,d),l=!0,c._container=f,f.__vue_app__=c,wr(p.component)}},onUnmount(f){r.push(f)},unmount(){l&&(wn(r,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(f,u){return s.provides[f]=u,c},runWithContext(f){const u=_o;_o=c;try{return f()}finally{_o=u}}};return c}}let _o=null;const Pp=(n,e)=>e==="modelValue"||e==="model-value"?n.modelModifiers:n[`${e}Modifiers`]||n[`${pn(e)}Modifiers`]||n[`${Hi(e)}Modifiers`];function Dp(n,e,...t){if(n.isUnmounted)return;const i=n.vnode.props||ot;let o=t;const s=e.startsWith("update:"),a=s&&Pp(i,e.slice(7));a&&(a.trim&&(o=t.map(f=>yt(f)?f.trim():f)),a.number&&(o=t.map(fl)));let r,l=i[r=zr(e)]||i[r=zr(pn(e))];!l&&s&&(l=i[r=zr(Hi(e))]),l&&wn(l,n,6,o);const c=i[r+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[r])return;n.emitted[r]=!0,wn(c,n,6,o)}}const Up=new WeakMap;function Zu(n,e,t=!1){const i=t?Up:e.emitsCache,o=i.get(n);if(o!==void 0)return o;const s=n.emits;let a={},r=!1;if(!Ge(n)){const l=c=>{const f=Zu(c,e,!0);f&&(r=!0,Dt(a,f))};!t&&e.mixins.length&&e.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!s&&!r?(nt(n)&&i.set(n,null),null):(Be(s)?s.forEach(l=>a[l]=null):Dt(a,s),nt(n)&&i.set(n,a),a)}function br(n,e){return!n||!_r(e)?!1:(e=e.slice(2).replace(/Once$/,""),Je(n,e[0].toLowerCase()+e.slice(1))||Je(n,Hi(e))||Je(n,e))}function sc(n){const{type:e,vnode:t,proxy:i,withProxy:o,propsOptions:[s],slots:a,attrs:r,emit:l,render:c,renderCache:f,props:u,data:d,setupState:p,ctx:_,inheritAttrs:v}=n,m=sr(n);let h,b;try{if(t.shapeFlag&4){const S=o||i,P=S;h=vn(c.call(P,S,f,u,p,d,_)),b=r}else{const S=e;h=vn(S.length>1?S(u,{attrs:r,slots:a,emit:l}):S(u,null)),b=e.props?r:Np(r)}}catch(S){jo.length=0,Sr(S,n,1),h=an(ui)}let x=h;if(b&&v!==!1){const S=Object.keys(b),{shapeFlag:P}=x;S.length&&P&7&&(s&&S.some(yr)&&(b=Op(b,s)),x=vo(x,b,!1,!0))}return t.dirs&&(x=vo(x,null,!1,!0),x.dirs=x.dirs?x.dirs.concat(t.dirs):t.dirs),t.transition&&Ml(x,t.transition),h=x,sr(m),h}const Np=n=>{let e;for(const t in n)(t==="class"||t==="style"||_r(t))&&((e||(e={}))[t]=n[t]);return e},Op=(n,e)=>{const t={};for(const i in n)(!yr(i)||!(i.slice(9)in e))&&(t[i]=n[i]);return t};function Fp(n,e,t){const{props:i,children:o,component:s}=n,{props:a,children:r,patchFlag:l}=e,c=s.emitsOptions;if(e.dirs||e.transition)return!0;if(t&&l>=0){if(l&1024)return!0;if(l&16)return i?rc(i,a,c):!!a;if(l&8){const f=e.dynamicProps;for(let u=0;u<f.length;u++){const d=f[u];if(Ju(a,i,d)&&!br(c,d))return!0}}}else return(o||r)&&(!r||!r.$stable)?!0:i===a?!1:i?a?rc(i,a,c):!0:!!a;return!1}function rc(n,e,t){const i=Object.keys(e);if(i.length!==Object.keys(n).length)return!0;for(let o=0;o<i.length;o++){const s=i[o];if(Ju(e,n,s)&&!br(t,s))return!0}return!1}function Ju(n,e,t){const i=n[t],o=e[t];return t==="style"&&nt(i)&&nt(o)?!dl(i,o):i!==o}function Bp({vnode:n,parent:e,suspense:t},i){for(;e;){const o=e.subTree;if(o.suspense&&o.suspense.activeBranch===n&&(o.suspense.vnode.el=o.el=i,n=o),o===n)(n=e.vnode).el=i,e=e.parent;else break}t&&t.activeBranch===n&&(t.vnode.el=i)}const Qu={},ed=()=>Object.create(Qu),td=n=>Object.getPrototypeOf(n)===Qu;function zp(n,e,t,i=!1){const o={},s=ed();n.propsDefaults=Object.create(null),nd(n,e,o,s);for(const a in n.propsOptions[0])a in o||(o[a]=void 0);t?n.props=i?o:Vh(o):n.type.props?n.props=o:n.props=s,n.attrs=s}function Hp(n,e,t,i){const{props:o,attrs:s,vnode:{patchFlag:a}}=n,r=Ze(o),[l]=n.propsOptions;let c=!1;if((i||a>0)&&!(a&16)){if(a&8){const f=n.vnode.dynamicProps;for(let u=0;u<f.length;u++){let d=f[u];if(br(n.emitsOptions,d))continue;const p=e[d];if(l)if(Je(s,d))p!==s[d]&&(s[d]=p,c=!0);else{const _=pn(d);o[_]=ka(l,r,_,p,n,!1)}else p!==s[d]&&(s[d]=p,c=!0)}}}else{nd(n,e,o,s)&&(c=!0);let f;for(const u in r)(!e||!Je(e,u)&&((f=Hi(u))===u||!Je(e,f)))&&(l?t&&(t[u]!==void 0||t[f]!==void 0)&&(o[u]=ka(l,r,u,void 0,n,!0)):delete o[u]);if(s!==r)for(const u in s)(!e||!Je(e,u))&&(delete s[u],c=!0)}c&&Hn(n.attrs,"set","")}function nd(n,e,t,i){const[o,s]=n.propsOptions;let a=!1,r;if(e)for(let l in e){if(ko(l))continue;const c=e[l];let f;o&&Je(o,f=pn(l))?!s||!s.includes(f)?t[f]=c:(r||(r={}))[f]=c:br(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,a=!0)}if(s){const l=Ze(t),c=r||ot;for(let f=0;f<s.length;f++){const u=s[f];t[u]=ka(o,l,u,c[u],n,!Je(c,u))}}return a}function ka(n,e,t,i,o,s){const a=n[t];if(a!=null){const r=Je(a,"default");if(r&&i===void 0){const l=a.default;if(a.type!==Function&&!a.skipFactory&&Ge(l)){const{propsDefaults:c}=o;if(t in c)i=c[t];else{const f=hs(o);i=c[t]=l.call(null,e),f()}}else i=l;o.ce&&o.ce._setProp(t,i)}a[0]&&(s&&!r?i=!1:a[1]&&(i===""||i===Hi(t))&&(i=!0))}return i}const kp=new WeakMap;function id(n,e,t=!1){const i=t?kp:e.propsCache,o=i.get(n);if(o)return o;const s=n.props,a={},r=[];let l=!1;if(!Ge(n)){const f=u=>{l=!0;const[d,p]=id(u,e,!0);Dt(a,d),p&&r.push(...p)};!t&&e.mixins.length&&e.mixins.forEach(f),n.extends&&f(n.extends),n.mixins&&n.mixins.forEach(f)}if(!s&&!l)return nt(n)&&i.set(n,ho),ho;if(Be(s))for(let f=0;f<s.length;f++){const u=pn(s[f]);ac(u)&&(a[u]=ot)}else if(s)for(const f in s){const u=pn(f);if(ac(u)){const d=s[f],p=a[u]=Be(d)||Ge(d)?{type:d}:Dt({},d),_=p.type;let v=!1,m=!0;if(Be(_))for(let h=0;h<_.length;++h){const b=_[h],x=Ge(b)&&b.name;if(x==="Boolean"){v=!0;break}else x==="String"&&(m=!1)}else v=Ge(_)&&_.name==="Boolean";p[0]=v,p[1]=m,(v||Je(p,"default"))&&r.push(u)}}const c=[a,r];return nt(n)&&i.set(n,c),c}function ac(n){return n[0]!=="$"&&!ko(n)}const Sl=n=>n==="_"||n==="_ctx"||n==="$stable",El=n=>Be(n)?n.map(vn):[vn(n)],Gp=(n,e,t)=>{if(e._n)return e;const i=ip((...o)=>El(e(...o)),t);return i._c=!1,i},od=(n,e,t)=>{const i=n._ctx;for(const o in n){if(Sl(o))continue;const s=n[o];if(Ge(s))e[o]=Gp(o,s,i);else if(s!=null){const a=El(s);e[o]=()=>a}}},sd=(n,e)=>{const t=El(e);n.slots.default=()=>t},rd=(n,e,t)=>{for(const i in e)(t||!Sl(i))&&(n[i]=e[i])},Vp=(n,e,t)=>{const i=n.slots=ed();if(n.vnode.shapeFlag&32){const o=e._;o?(rd(i,e,t),t&&_u(i,"_",o,!0)):od(e,i)}else e&&sd(n,e)},Wp=(n,e,t)=>{const{vnode:i,slots:o}=n;let s=!0,a=ot;if(i.shapeFlag&32){const r=e._;r?t&&r===1?s=!1:rd(o,e,t):(s=!e.$stable,od(e,o)),a=e}else e&&(sd(n,e),a={default:1});if(s)for(const r in o)!Sl(r)&&a[r]==null&&delete o[r]},Vt=$p;function Xp(n){return qp(n)}function qp(n,e){const t=Tr();t.__VUE__=!0;const{insert:i,remove:o,patchProp:s,createElement:a,createText:r,createComment:l,setText:c,setElementText:f,parentNode:u,nextSibling:d,setScopeId:p=bn,insertStaticContent:_}=n,v=(g,A,R,B=null,D=null,k=null,q=void 0,j=null,ne=!!A.dynamicChildren)=>{if(g===A)return;g&&!Do(g,A)&&(B=Re(g),_e(g,D,k,!0),g=null),A.patchFlag===-2&&(ne=!1,A.dynamicChildren=null);const{type:T,ref:y,shapeFlag:O}=A;switch(T){case Ar:m(g,A,R,B);break;case ui:h(g,A,R,B);break;case Js:g==null&&b(A,R,B,q);break;case Ht:re(g,A,R,B,D,k,q,j,ne);break;default:O&1?P(g,A,R,B,D,k,q,j,ne):O&6?oe(g,A,R,B,D,k,q,j,ne):(O&64||O&128)&&T.process(g,A,R,B,D,k,q,j,ne,Ne)}y!=null&&D?Xo(y,g&&g.ref,k,A||g,!A):y==null&&g&&g.ref!=null&&Xo(g.ref,null,k,g,!0)},m=(g,A,R,B)=>{if(g==null)i(A.el=r(A.children),R,B);else{const D=A.el=g.el;A.children!==g.children&&c(D,A.children)}},h=(g,A,R,B)=>{g==null?i(A.el=l(A.children||""),R,B):A.el=g.el},b=(g,A,R,B)=>{[g.el,g.anchor]=_(g.children,A,R,B,g.el,g.anchor)},x=({el:g,anchor:A},R,B)=>{let D;for(;g&&g!==A;)D=d(g),i(g,R,B),g=D;i(A,R,B)},S=({el:g,anchor:A})=>{let R;for(;g&&g!==A;)R=d(g),o(g),g=R;o(A)},P=(g,A,R,B,D,k,q,j,ne)=>{if(A.type==="svg"?q="svg":A.type==="math"&&(q="mathml"),g==null)I(A,R,B,D,k,q,j,ne);else{const T=g.el&&g.el._isVueCE?g.el:null;try{T&&T._beginPatch(),ae(g,A,D,k,q,j,ne)}finally{T&&T._endPatch()}}},I=(g,A,R,B,D,k,q,j)=>{let ne,T;const{props:y,shapeFlag:O,transition:z,dirs:$}=g;if(ne=g.el=a(g.type,k,y&&y.is,y),O&8?f(ne,g.children):O&16&&H(g.children,ne,null,B,D,Xr(g,k),q,j),$&&yi(g,null,B,"created"),L(ne,g,g.scopeId,q,B),y){for(const ve in y)ve!=="value"&&!ko(ve)&&s(ne,ve,null,y[ve],k,B);"value"in y&&s(ne,"value",null,y.value,k),(T=y.onVnodeBeforeMount)&&_n(T,B,g)}$&&yi(g,null,B,"beforeMount");const Q=Yp(D,z);Q&&z.beforeEnter(ne),i(ne,A,R),((T=y&&y.onVnodeMounted)||Q||$)&&Vt(()=>{try{T&&_n(T,B,g),Q&&z.enter(ne),$&&yi(g,null,B,"mounted")}finally{}},D)},L=(g,A,R,B,D)=>{if(R&&p(g,R),B)for(let k=0;k<B.length;k++)p(g,B[k]);if(D){let k=D.subTree;if(A===k||fd(k.type)&&(k.ssContent===A||k.ssFallback===A)){const q=D.vnode;L(g,q,q.scopeId,q.slotScopeIds,D.parent)}}},H=(g,A,R,B,D,k,q,j,ne=0)=>{for(let T=ne;T<g.length;T++){const y=g[T]=j?zn(g[T]):vn(g[T]);v(null,y,A,R,B,D,k,q,j)}},ae=(g,A,R,B,D,k,q)=>{const j=A.el=g.el;let{patchFlag:ne,dynamicChildren:T,dirs:y}=A;ne|=g.patchFlag&16;const O=g.props||ot,z=A.props||ot;let $;if(R&&xi(R,!1),($=z.onVnodeBeforeUpdate)&&_n($,R,A,g),y&&yi(A,g,R,"beforeUpdate"),R&&xi(R,!0),(O.innerHTML&&z.innerHTML==null||O.textContent&&z.textContent==null)&&f(j,""),T?M(g.dynamicChildren,T,j,R,B,Xr(A,D),k):q||W(g,A,j,null,R,B,Xr(A,D),k,!1),ne>0){if(ne&16)w(j,O,z,R,D);else if(ne&2&&O.class!==z.class&&s(j,"class",null,z.class,D),ne&4&&s(j,"style",O.style,z.style,D),ne&8){const Q=A.dynamicProps;for(let ve=0;ve<Q.length;ve++){const ye=Q[ve],fe=O[ye],pe=z[ye];(pe!==fe||ye==="value")&&s(j,ye,fe,pe,D,R)}}ne&1&&g.children!==A.children&&f(j,A.children)}else!q&&T==null&&w(j,O,z,R,D);(($=z.onVnodeUpdated)||y)&&Vt(()=>{$&&_n($,R,A,g),y&&yi(A,g,R,"updated")},B)},M=(g,A,R,B,D,k,q)=>{for(let j=0;j<A.length;j++){const ne=g[j],T=A[j],y=ne.el&&(ne.type===Ht||!Do(ne,T)||ne.shapeFlag&198)?u(ne.el):R;v(ne,T,y,null,B,D,k,q,!0)}},w=(g,A,R,B,D)=>{if(A!==R){if(A!==ot)for(const k in A)!ko(k)&&!(k in R)&&s(g,k,A[k],null,D,B);for(const k in R){if(ko(k))continue;const q=R[k],j=A[k];q!==j&&k!=="value"&&s(g,k,j,q,D,B)}"value"in R&&s(g,"value",A.value,R.value,D)}},re=(g,A,R,B,D,k,q,j,ne)=>{const T=A.el=g?g.el:r(""),y=A.anchor=g?g.anchor:r("");let{patchFlag:O,dynamicChildren:z,slotScopeIds:$}=A;$&&(j=j?j.concat($):$),g==null?(i(T,R,B),i(y,R,B),H(A.children||[],R,y,D,k,q,j,ne)):O>0&&O&64&&z&&g.dynamicChildren&&g.dynamicChildren.length===z.length?(M(g.dynamicChildren,z,R,D,k,q,j),(A.key!=null||D&&A===D.subTree)&&ad(g,A,!0)):W(g,A,R,y,D,k,q,j,ne)},oe=(g,A,R,B,D,k,q,j,ne)=>{A.slotScopeIds=j,g==null?A.shapeFlag&512?D.ctx.activate(A,R,B,q,ne):N(A,R,B,D,k,q,ne):te(g,A,ne)},N=(g,A,R,B,D,k,q)=>{const j=g.component=im(g,B,D);if(Wu(g)&&(j.ctx.renderer=Ne),sm(j,!1,q),j.asyncDep){if(D&&D.registerDep(j,V,q),!g.el){const ne=j.subTree=an(ui);h(null,ne,A,R),g.placeholder=ne.el}}else V(j,g,A,R,D,k,q)},te=(g,A,R)=>{const B=A.component=g.component;if(Fp(g,A,R))if(B.asyncDep&&!B.asyncResolved){ee(B,A,R);return}else B.next=A,B.update();else A.el=g.el,B.vnode=A},V=(g,A,R,B,D,k,q)=>{const j=()=>{if(g.isMounted){let{next:O,bu:z,u:$,parent:Q,vnode:ve}=g;{const he=ld(g);if(he){O&&(O.el=ve.el,ee(g,O,q)),he.asyncDep.then(()=>{Vt(()=>{g.isUnmounted||T()},D)});return}}let ye=O,fe;xi(g,!1),O?(O.el=ve.el,ee(g,O,q)):O=ve,z&&$s(z),(fe=O.props&&O.props.onVnodeBeforeUpdate)&&_n(fe,Q,O,ve),xi(g,!0);const pe=sc(g),Pe=g.subTree;g.subTree=pe,v(Pe,pe,u(Pe.el),Re(Pe),g,D,k),O.el=pe.el,ye===null&&Bp(g,pe.el),$&&Vt($,D),(fe=O.props&&O.props.onVnodeUpdated)&&Vt(()=>_n(fe,Q,O,ve),D)}else{let O;const{el:z,props:$}=A,{bm:Q,m:ve,parent:ye,root:fe,type:pe}=g,Pe=qo(A);xi(g,!1),Q&&$s(Q),!Pe&&(O=$&&$.onVnodeBeforeMount)&&_n(O,ye,A),xi(g,!0);{fe.ce&&fe.ce._hasShadowRoot()&&fe.ce._injectChildStyle(pe,g.parent?g.parent.type:void 0);const he=g.subTree=sc(g);v(null,he,R,B,g,D,k),A.el=he.el}if(ve&&Vt(ve,D),!Pe&&(O=$&&$.onVnodeMounted)){const he=A;Vt(()=>_n(O,ye,he),D)}(A.shapeFlag&256||ye&&qo(ye.vnode)&&ye.vnode.shapeFlag&256)&&g.a&&Vt(g.a,D),g.isMounted=!0,A=R=B=null}};g.scope.on();const ne=g.effect=new vu(j);g.scope.off();const T=g.update=ne.run.bind(ne),y=g.job=ne.runIfDirty.bind(ne);y.i=g,y.id=g.uid,ne.scheduler=()=>vl(y),xi(g,!0),T()},ee=(g,A,R)=>{A.component=g;const B=g.vnode.props;g.vnode=A,g.next=null,Hp(g,A.props,B,R),Wp(g,A.children,R),Xn(),Jl(g),qn()},W=(g,A,R,B,D,k,q,j,ne=!1)=>{const T=g&&g.children,y=g?g.shapeFlag:0,O=A.children,{patchFlag:z,shapeFlag:$}=A;if(z>0){if(z&128){ce(T,O,R,B,D,k,q,j,ne);return}else if(z&256){ie(T,O,R,B,D,k,q,j,ne);return}}$&8?(y&16&&Te(T,D,k),O!==T&&f(R,O)):y&16?$&16?ce(T,O,R,B,D,k,q,j,ne):Te(T,D,k,!0):(y&8&&f(R,""),$&16&&H(O,R,B,D,k,q,j,ne))},ie=(g,A,R,B,D,k,q,j,ne)=>{g=g||ho,A=A||ho;const T=g.length,y=A.length,O=Math.min(T,y);let z;for(z=0;z<O;z++){const $=A[z]=ne?zn(A[z]):vn(A[z]);v(g[z],$,R,null,D,k,q,j,ne)}T>y?Te(g,D,k,!0,!1,O):H(A,R,B,D,k,q,j,ne,O)},ce=(g,A,R,B,D,k,q,j,ne)=>{let T=0;const y=A.length;let O=g.length-1,z=y-1;for(;T<=O&&T<=z;){const $=g[T],Q=A[T]=ne?zn(A[T]):vn(A[T]);if(Do($,Q))v($,Q,R,null,D,k,q,j,ne);else break;T++}for(;T<=O&&T<=z;){const $=g[O],Q=A[z]=ne?zn(A[z]):vn(A[z]);if(Do($,Q))v($,Q,R,null,D,k,q,j,ne);else break;O--,z--}if(T>O){if(T<=z){const $=z+1,Q=$<y?A[$].el:B;for(;T<=z;)v(null,A[T]=ne?zn(A[T]):vn(A[T]),R,Q,D,k,q,j,ne),T++}}else if(T>z)for(;T<=O;)_e(g[T],D,k,!0),T++;else{const $=T,Q=T,ve=new Map;for(T=Q;T<=z;T++){const be=A[T]=ne?zn(A[T]):vn(A[T]);be.key!=null&&ve.set(be.key,T)}let ye,fe=0;const pe=z-Q+1;let Pe=!1,he=0;const et=new Array(pe);for(T=0;T<pe;T++)et[T]=0;for(T=$;T<=O;T++){const be=g[T];if(fe>=pe){_e(be,D,k,!0);continue}let Me;if(be.key!=null)Me=ve.get(be.key);else for(ye=Q;ye<=z;ye++)if(et[ye-Q]===0&&Do(be,A[ye])){Me=ye;break}Me===void 0?_e(be,D,k,!0):(et[Me-Q]=T+1,Me>=he?he=Me:Pe=!0,v(be,A[Me],R,null,D,k,q,j,ne),fe++)}const ze=Pe?jp(et):ho;for(ye=ze.length-1,T=pe-1;T>=0;T--){const be=Q+T,Me=A[be],Ce=A[be+1],C=be+1<y?Ce.el||cd(Ce):B;et[T]===0?v(null,Me,R,C,D,k,q,j,ne):Pe&&(ye<0||T!==ze[ye]?ue(Me,R,C,2):ye--)}}},ue=(g,A,R,B,D=null)=>{const{el:k,type:q,transition:j,children:ne,shapeFlag:T}=g;if(T&6){ue(g.component.subTree,A,R,B);return}if(T&128){g.suspense.move(A,R,B);return}if(T&64){q.move(g,A,R,Ne);return}if(q===Ht){i(k,A,R);for(let O=0;O<ne.length;O++)ue(ne[O],A,R,B);i(g.anchor,A,R);return}if(q===Js){x(g,A,R);return}if(B!==2&&T&1&&j)if(B===0)j.beforeEnter(k),i(k,A,R),Vt(()=>j.enter(k),D);else{const{leave:O,delayLeave:z,afterLeave:$}=j,Q=()=>{g.ctx.isUnmounted?o(k):i(k,A,R)},ve=()=>{k._isLeaving&&k[up](!0),O(k,()=>{Q(),$&&$()})};z?z(k,Q,ve):ve()}else i(k,A,R)},_e=(g,A,R,B=!1,D=!1)=>{const{type:k,props:q,ref:j,children:ne,dynamicChildren:T,shapeFlag:y,patchFlag:O,dirs:z,cacheIndex:$,memo:Q}=g;if(O===-2&&(D=!1),j!=null&&(Xn(),Xo(j,null,R,g,!0),qn()),$!=null&&(A.renderCache[$]=void 0),y&256){A.ctx.deactivate(g);return}const ve=y&1&&z,ye=!qo(g);let fe;if(ye&&(fe=q&&q.onVnodeBeforeUnmount)&&_n(fe,A,g),y&6)de(g.component,R,B);else{if(y&128){g.suspense.unmount(R,B);return}ve&&yi(g,null,A,"beforeUnmount"),y&64?g.type.remove(g,A,R,Ne,B):T&&!T.hasOnce&&(k!==Ht||O>0&&O&64)?Te(T,A,R,!1,!0):(k===Ht&&O&384||!D&&y&16)&&Te(ne,A,R),B&&Ue(g)}const pe=Q!=null&&$==null;(ye&&(fe=q&&q.onVnodeUnmounted)||ve||pe)&&Vt(()=>{fe&&_n(fe,A,g),ve&&yi(g,null,A,"unmounted"),pe&&(g.el=null)},R)},Ue=g=>{const{type:A,el:R,anchor:B,transition:D}=g;if(A===Ht){J(R,B);return}if(A===Js){S(g);return}const k=()=>{o(R),D&&!D.persisted&&D.afterLeave&&D.afterLeave()};if(g.shapeFlag&1&&D&&!D.persisted){const{leave:q,delayLeave:j}=D,ne=()=>q(R,k);j?j(g.el,k,ne):ne()}else k()},J=(g,A)=>{let R;for(;g!==A;)R=d(g),o(g),g=R;o(A)},de=(g,A,R)=>{const{bum:B,scope:D,job:k,subTree:q,um:j,m:ne,a:T}=g;lc(ne),lc(T),B&&$s(B),D.stop(),k&&(k.flags|=8,_e(q,g,A,R)),j&&Vt(j,A),Vt(()=>{g.isUnmounted=!0},A)},Te=(g,A,R,B=!1,D=!1,k=0)=>{for(let q=k;q<g.length;q++)_e(g[q],A,R,B,D)},Re=g=>{if(g.shapeFlag&6)return Re(g.component.subTree);if(g.shapeFlag&128)return g.suspense.next();const A=d(g.anchor||g.el),R=A&&A[cp];return R?d(R):A};let we=!1;const Ee=(g,A,R)=>{let B;g==null?A._vnode&&(_e(A._vnode,null,null,!0),B=A._vnode.component):v(A._vnode||null,g,A,null,null,null,R),A._vnode=g,we||(we=!0,Jl(B),Bu(),we=!1)},Ne={p:v,um:_e,m:ue,r:Ue,mt:N,mc:H,pc:W,pbc:M,n:Re,o:n};return{render:Ee,hydrate:void 0,createApp:Ip(Ee)}}function Xr({type:n,props:e},t){return t==="svg"&&n==="foreignObject"||t==="mathml"&&n==="annotation-xml"&&e&&e.encoding&&e.encoding.includes("html")?void 0:t}function xi({effect:n,job:e},t){t?(n.flags|=32,e.flags|=4):(n.flags&=-33,e.flags&=-5)}function Yp(n,e){return(!n||n&&!n.pendingBranch)&&e&&!e.persisted}function ad(n,e,t=!1){const i=n.children,o=e.children;if(Be(i)&&Be(o))for(let s=0;s<i.length;s++){const a=i[s];let r=o[s];r.shapeFlag&1&&!r.dynamicChildren&&((r.patchFlag<=0||r.patchFlag===32)&&(r=o[s]=zn(o[s]),r.el=a.el),!t&&r.patchFlag!==-2&&ad(a,r)),r.type===Ar&&(r.patchFlag===-1&&(r=o[s]=zn(r)),r.el=a.el),r.type===ui&&!r.el&&(r.el=a.el)}}function jp(n){const e=n.slice(),t=[0];let i,o,s,a,r;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(o=t[t.length-1],n[o]<c){e[i]=o,t.push(i);continue}for(s=0,a=t.length-1;s<a;)r=s+a>>1,n[t[r]]<c?s=r+1:a=r;c<n[t[s]]&&(s>0&&(e[i]=t[s-1]),t[s]=i)}}for(s=t.length,a=t[s-1];s-- >0;)t[s]=a,a=e[a];return t}function ld(n){const e=n.subTree.component;if(e)return e.asyncDep&&!e.asyncResolved?e:ld(e)}function lc(n){if(n)for(let e=0;e<n.length;e++)n[e].flags|=8}function cd(n){if(n.placeholder)return n.placeholder;const e=n.component;return e?cd(e.subTree):null}const fd=n=>n.__isSuspense;function $p(n,e){e&&e.pendingBranch?Be(n)?e.effects.push(...n):e.effects.push(n):np(n)}const Ht=Symbol.for("v-fgt"),Ar=Symbol.for("v-txt"),ui=Symbol.for("v-cmt"),Js=Symbol.for("v-stc"),jo=[];let Jt=null;function mt(n=!1){jo.push(Jt=n?null:[])}function Kp(){jo.pop(),Jt=jo[jo.length-1]||null}let is=1;function cc(n,e=!1){is+=n,n<0&&Jt&&e&&(Jt.hasOnce=!0)}function ud(n){return n.dynamicChildren=is>0?Jt||ho:null,Kp(),is>0&&Jt&&Jt.push(n),n}function xt(n,e,t,i,o,s){return ud(je(n,e,t,i,o,s,!0))}function dd(n,e,t,i,o){return ud(an(n,e,t,i,o,!0))}function hd(n){return n?n.__v_isVNode===!0:!1}function Do(n,e){return n.type===e.type&&n.key===e.key}const pd=({key:n})=>n??null,Qs=({ref:n,ref_key:e,ref_for:t})=>(typeof n=="number"&&(n=""+n),n!=null?yt(n)||Pt(n)||Ge(n)?{i:sn,r:n,k:e,f:!!t}:n:null);function je(n,e=null,t=null,i=0,o=null,s=n===Ht?0:1,a=!1,r=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:e,key:e&&pd(e),ref:e&&Qs(e),scopeId:Hu,slotScopeIds:null,children:t,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:s,patchFlag:i,dynamicProps:o,dynamicChildren:null,appContext:null,ctx:sn};return r?(bl(l,t),s&128&&n.normalize(l)):t&&(l.shapeFlag|=yt(t)?8:16),is>0&&!a&&Jt&&(l.patchFlag>0||s&6)&&l.patchFlag!==32&&Jt.push(l),l}const an=Zp;function Zp(n,e=null,t=null,i=0,o=null,s=!1){if((!n||n===Sp)&&(n=ui),hd(n)){const r=vo(n,e,!0);return t&&bl(r,t),is>0&&!s&&Jt&&(r.shapeFlag&6?Jt[Jt.indexOf(n)]=r:Jt.push(r)),r.patchFlag=-2,r}if(cm(n)&&(n=n.__vccOpts),e){e=Jp(e);let{class:r,style:l}=e;r&&!yt(r)&&(e.class=vr(r)),nt(l)&&(Tl(l)&&!Be(l)&&(l=Dt({},l)),e.style=ul(l))}const a=yt(n)?1:fd(n)?128:fp(n)?64:nt(n)?4:Ge(n)?2:0;return je(n,e,t,i,o,a,s,!0)}function Jp(n){return n?Tl(n)||td(n)?Dt({},n):n:null}function vo(n,e,t=!1,i=!1){const{props:o,ref:s,patchFlag:a,children:r,transition:l}=n,c=e?em(o||{},e):o,f={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&pd(c),ref:e&&e.ref?t&&s?Be(s)?s.concat(Qs(e)):[s,Qs(e)]:Qs(e):s,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:r,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:e&&n.type!==Ht?a===-1?16:a|16:a,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&vo(n.ssContent),ssFallback:n.ssFallback&&vo(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Ml(f,l.clone(f)),f}function md(n=" ",e=0){return an(Ar,null,n,e)}function Qp(n,e){const t=an(Js,null,n);return t.staticCount=e,t}function $o(n="",e=!1){return e?(mt(),dd(ui,null,n)):an(ui,null,n)}function vn(n){return n==null||typeof n=="boolean"?an(ui):Be(n)?an(Ht,null,n.slice()):hd(n)?zn(n):an(Ar,null,String(n))}function zn(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:vo(n)}function bl(n,e){let t=0;const{shapeFlag:i}=n;if(e==null)e=null;else if(Be(e))t=16;else if(typeof e=="object")if(i&65){const o=e.default;o&&(o._c&&(o._d=!1),bl(n,o()),o._c&&(o._d=!0));return}else{t=32;const o=e._;!o&&!td(e)?e._ctx=sn:o===3&&sn&&(sn.slots._===1?e._=1:(e._=2,n.patchFlag|=1024))}else Ge(e)?(e={default:e,_ctx:sn},t=32):(e=String(e),i&64?(t=16,e=[md(e)]):t=8);n.children=e,n.shapeFlag|=t}function em(...n){const e={};for(let t=0;t<n.length;t++){const i=n[t];for(const o in i)if(o==="class")e.class!==i.class&&(e.class=vr([e.class,i.class]));else if(o==="style")e.style=ul([e.style,i.style]);else if(_r(o)){const s=e[o],a=i[o];a&&s!==a&&!(Be(s)&&s.includes(a))?e[o]=s?[].concat(s,a):a:a==null&&s==null&&!yr(o)&&(e[o]=a)}else o!==""&&(e[o]=i[o])}return e}function _n(n,e,t,i=null){wn(n,e,7,[t,i])}const tm=Ku();let nm=0;function im(n,e,t){const i=n.type,o=(e?e.appContext:n.appContext)||tm,s={uid:nm++,vnode:n,type:i,parent:e,appContext:o,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Sh(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:e?e.provides:Object.create(o.provides),ids:e?e.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:id(i,o),emitsOptions:Zu(i,o),emit:null,emitted:null,propsDefaults:ot,inheritAttrs:i.inheritAttrs,ctx:ot,data:ot,props:ot,attrs:ot,slots:ot,refs:ot,setupState:ot,setupContext:null,suspense:t,suspenseId:t?t.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return s.ctx={_:s},s.root=e?e.root:s,s.emit=Dp.bind(null,s),n.ce&&n.ce(s),s}let kt=null;const om=()=>kt||sn;let lr,Ga;{const n=Tr(),e=(t,i)=>{let o;return(o=n[t])||(o=n[t]=[]),o.push(i),s=>{o.length>1?o.forEach(a=>a(s)):o[0](s)}};lr=e("__VUE_INSTANCE_SETTERS__",t=>kt=t),Ga=e("__VUE_SSR_SETTERS__",t=>os=t)}const hs=n=>{const e=kt;return lr(n),n.scope.on(),()=>{n.scope.off(),lr(e)}},fc=()=>{kt&&kt.scope.off(),lr(null)};function gd(n){return n.vnode.shapeFlag&4}let os=!1;function sm(n,e=!1,t=!1){e&&Ga(e);const{props:i,children:o}=n.vnode,s=gd(n);zp(n,i,s,e),Vp(n,o,t||e);const a=s?rm(n,e):void 0;return e&&Ga(!1),a}function rm(n,e){const t=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,Ep);const{setup:i}=t;if(i){Xn();const o=n.setupContext=i.length>1?lm(n):null,s=hs(n),a=ds(i,n,0,[n.props,o]),r=hu(a);if(qn(),s(),(r||n.sp)&&!qo(n)&&Vu(n),r){if(a.then(fc,fc),e)return a.then(l=>{uc(n,l)}).catch(l=>{Sr(l,n,0)});n.asyncDep=a}else uc(n,a)}else _d(n)}function uc(n,e,t){Ge(e)?n.type.__ssrInlineRender?n.ssrRender=e:n.render=e:nt(e)&&(n.setupState=Nu(e)),_d(n)}function _d(n,e,t){const i=n.type;n.render||(n.render=i.render||bn);{const o=hs(n);Xn();try{bp(n)}finally{qn(),o()}}}const am={get(n,e){return It(n,"get",""),n[e]}};function lm(n){const e=t=>{n.exposed=t||{}};return{attrs:new Proxy(n.attrs,am),slots:n.slots,emit:n.emit,expose:e}}function wr(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Nu(Wh(n.exposed)),{get(e,t){if(t in e)return e[t];if(t in Yo)return Yo[t](n)},has(e,t){return t in e||t in Yo}})):n.proxy}function cm(n){return Ge(n)&&"__vccOpts"in n}const Ko=(n,e)=>Kh(n,e,os),fm="3.5.32";/**
* @vue/runtime-dom v3.5.32
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Va;const dc=typeof window<"u"&&window.trustedTypes;if(dc)try{Va=dc.createPolicy("vue",{createHTML:n=>n})}catch{}const yd=Va?n=>Va.createHTML(n):n=>n,um="http://www.w3.org/2000/svg",dm="http://www.w3.org/1998/Math/MathML",Bn=typeof document<"u"?document:null,hc=Bn&&Bn.createElement("template"),hm={insert:(n,e,t)=>{e.insertBefore(n,t||null)},remove:n=>{const e=n.parentNode;e&&e.removeChild(n)},createElement:(n,e,t,i)=>{const o=e==="svg"?Bn.createElementNS(um,n):e==="mathml"?Bn.createElementNS(dm,n):t?Bn.createElement(n,{is:t}):Bn.createElement(n);return n==="select"&&i&&i.multiple!=null&&o.setAttribute("multiple",i.multiple),o},createText:n=>Bn.createTextNode(n),createComment:n=>Bn.createComment(n),setText:(n,e)=>{n.nodeValue=e},setElementText:(n,e)=>{n.textContent=e},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>Bn.querySelector(n),setScopeId(n,e){n.setAttribute(e,"")},insertStaticContent(n,e,t,i,o,s){const a=t?t.previousSibling:e.lastChild;if(o&&(o===s||o.nextSibling))for(;e.insertBefore(o.cloneNode(!0),t),!(o===s||!(o=o.nextSibling)););else{hc.innerHTML=yd(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const r=hc.content;if(i==="svg"||i==="mathml"){const l=r.firstChild;for(;l.firstChild;)r.appendChild(l.firstChild);r.removeChild(l)}e.insertBefore(r,t)}return[a?a.nextSibling:e.firstChild,t?t.previousSibling:e.lastChild]}},pm=Symbol("_vtc");function mm(n,e,t){const i=n[pm];i&&(e=(e?[e,...i]:[...i]).join(" ")),e==null?n.removeAttribute("class"):t?n.setAttribute("class",e):n.className=e}const pc=Symbol("_vod"),gm=Symbol("_vsh"),_m=Symbol(""),ym=/(?:^|;)\s*display\s*:/;function xm(n,e,t){const i=n.style,o=yt(t);let s=!1;if(t&&!o){if(e)if(yt(e))for(const a of e.split(";")){const r=a.slice(0,a.indexOf(":")).trim();t[r]==null&&er(i,r,"")}else for(const a in e)t[a]==null&&er(i,a,"");for(const a in t)a==="display"&&(s=!0),er(i,a,t[a])}else if(o){if(e!==t){const a=i[_m];a&&(t+=";"+a),i.cssText=t,s=ym.test(t)}}else e&&n.removeAttribute("style");pc in n&&(n[pc]=s?i.display:"",n[gm]&&(i.display="none"))}const mc=/\s*!important$/;function er(n,e,t){if(Be(t))t.forEach(i=>er(n,e,i));else if(t==null&&(t=""),e.startsWith("--"))n.setProperty(e,t);else{const i=Tm(n,e);mc.test(t)?n.setProperty(Hi(i),t.replace(mc,""),"important"):n[i]=t}}const gc=["Webkit","Moz","ms"],qr={};function Tm(n,e){const t=qr[e];if(t)return t;let i=pn(e);if(i!=="filter"&&i in n)return qr[e]=i;i=gu(i);for(let o=0;o<gc.length;o++){const s=gc[o]+i;if(s in n)return qr[e]=s}return e}const _c="http://www.w3.org/1999/xlink";function yc(n,e,t,i,o,s=vh(e)){i&&e.startsWith("xlink:")?t==null?n.removeAttributeNS(_c,e.slice(6,e.length)):n.setAttributeNS(_c,e,t):t==null||s&&!yu(t)?n.removeAttribute(e):n.setAttribute(e,s?"":An(t)?String(t):t)}function xc(n,e,t,i,o){if(e==="innerHTML"||e==="textContent"){t!=null&&(n[e]=e==="innerHTML"?yd(t):t);return}const s=n.tagName;if(e==="value"&&s!=="PROGRESS"&&!s.includes("-")){const r=s==="OPTION"?n.getAttribute("value")||"":n.value,l=t==null?n.type==="checkbox"?"on":"":String(t);(r!==l||!("_value"in n))&&(n.value=l),t==null&&n.removeAttribute(e),n._value=t;return}let a=!1;if(t===""||t==null){const r=typeof n[e];r==="boolean"?t=yu(t):t==null&&r==="string"?(t="",a=!0):r==="number"&&(t=0,a=!0)}try{n[e]=t}catch{}a&&n.removeAttribute(o||e)}function lo(n,e,t,i){n.addEventListener(e,t,i)}function vm(n,e,t,i){n.removeEventListener(e,t,i)}const Tc=Symbol("_vei");function Mm(n,e,t,i,o=null){const s=n[Tc]||(n[Tc]={}),a=s[e];if(i&&a)a.value=i;else{const[r,l]=Sm(e);if(i){const c=s[e]=Am(i,o);lo(n,r,c,l)}else a&&(vm(n,r,a,l),s[e]=void 0)}}const vc=/(?:Once|Passive|Capture)$/;function Sm(n){let e;if(vc.test(n)){e={};let i;for(;i=n.match(vc);)n=n.slice(0,n.length-i[0].length),e[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Hi(n.slice(2)),e]}let Yr=0;const Em=Promise.resolve(),bm=()=>Yr||(Em.then(()=>Yr=0),Yr=Date.now());function Am(n,e){const t=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=t.attached)return;wn(wm(i,t.value),e,5,[i])};return t.value=n,t.attached=bm(),t}function wm(n,e){if(Be(e)){const t=n.stopImmediatePropagation;return n.stopImmediatePropagation=()=>{t.call(n),n._stopped=!0},e.map(i=>o=>!o._stopped&&i&&i(o))}else return e}const Mc=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,Lm=(n,e,t,i,o,s)=>{const a=o==="svg";e==="class"?mm(n,i,a):e==="style"?xm(n,t,i):_r(e)?yr(e)||Mm(n,e,t,i,s):(e[0]==="."?(e=e.slice(1),!0):e[0]==="^"?(e=e.slice(1),!1):Rm(n,e,i,a))?(xc(n,e,i),!n.tagName.includes("-")&&(e==="value"||e==="checked"||e==="selected")&&yc(n,e,i,a,s,e!=="value")):n._isVueCE&&(Cm(n,e)||n._def.__asyncLoader&&(/[A-Z]/.test(e)||!yt(i)))?xc(n,pn(e),i,s,e):(e==="true-value"?n._trueValue=i:e==="false-value"&&(n._falseValue=i),yc(n,e,i,a))};function Rm(n,e,t,i){if(i)return!!(e==="innerHTML"||e==="textContent"||e in n&&Mc(e)&&Ge(t));if(e==="spellcheck"||e==="draggable"||e==="translate"||e==="autocorrect"||e==="sandbox"&&n.tagName==="IFRAME"||e==="form"||e==="list"&&n.tagName==="INPUT"||e==="type"&&n.tagName==="TEXTAREA")return!1;if(e==="width"||e==="height"){const o=n.tagName;if(o==="IMG"||o==="VIDEO"||o==="CANVAS"||o==="SOURCE")return!1}return Mc(e)&&yt(t)?!1:e in n}function Cm(n,e){const t=n._def.props;if(!t)return!1;const i=pn(e);return Array.isArray(t)?t.some(o=>pn(o)===i):Object.keys(t).some(o=>pn(o)===i)}const Sc=n=>{const e=n.props["onUpdate:modelValue"]||!1;return Be(e)?t=>$s(e,t):e};function Im(n){n.target.composing=!0}function Ec(n){const e=n.target;e.composing&&(e.composing=!1,e.dispatchEvent(new Event("input")))}const jr=Symbol("_assign");function bc(n,e,t){return e&&(n=n.trim()),t&&(n=fl(n)),n}const Pm={created(n,{modifiers:{lazy:e,trim:t,number:i}},o){n[jr]=Sc(o);const s=i||o.props&&o.props.type==="number";lo(n,e?"change":"input",a=>{a.target.composing||n[jr](bc(n.value,t,s))}),(t||s)&&lo(n,"change",()=>{n.value=bc(n.value,t,s)}),e||(lo(n,"compositionstart",Im),lo(n,"compositionend",Ec),lo(n,"change",Ec))},mounted(n,{value:e}){n.value=e??""},beforeUpdate(n,{value:e,oldValue:t,modifiers:{lazy:i,trim:o,number:s}},a){if(n[jr]=Sc(a),n.composing)return;const r=(s||n.type==="number")&&!/^0\d/.test(n.value)?fl(n.value):n.value,l=e??"";if(r===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&e===t||o&&n.value.trim()===l)||(n.value=l)}},Dm=Dt({patchProp:Lm},hm);let Ac;function Um(){return Ac||(Ac=Xp(Dm))}const Nm=(...n)=>{const e=Um().createApp(...n),{mount:t}=e;return e.mount=i=>{const o=Fm(i);if(!o)return;const s=e._component;!Ge(s)&&!s.render&&!s.template&&(s.template=o.innerHTML),o.nodeType===1&&(o.textContent="");const a=t(o,!1,Om(o));return o instanceof Element&&(o.removeAttribute("v-cloak"),o.setAttribute("data-v-app","")),a},e};function Om(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function Fm(n){return yt(n)?document.querySelector(n):n}const Al=(n,e)=>{const t=n.__vccOpts||n;for(const[i,o]of e)t[i]=o;return t},Bm={},zm={class:"header ui-overlay"};function Hm(n,e){return mt(),xt("header",zm,[...e[0]||(e[0]=[Qp('<h1 class="title" data-v-0cedafa0><span class="icon" data-v-0cedafa0>🏯</span> 中国古诗词地图 </h1><p class="subtitle" data-v-0cedafa0>3D交互式诗词文化体验</p><div class="dynasties" data-v-0cedafa0><span class="dynasties-label" data-v-0cedafa0>朝代：</span><span class="dynasty-tag" data-v-0cedafa0>唐</span><span class="dynasty-tag" data-v-0cedafa0>宋</span><span class="dynasty-tag" data-v-0cedafa0>元</span><span class="dynasty-tag" data-v-0cedafa0>明</span><span class="dynasty-tag" data-v-0cedafa0>清</span></div>',3)])])}const km=Al(Bm,[["render",Hm],["__scopeId","data-v-0cedafa0"]]),Zo=[{id:1,locationId:13,location:"幽州",coordinates:[0,9],poet:"陈维崧",dynasty:"清",poemTitle:"山水",famousLine:"明月松间照，清泉石上流",fullText:`【山水】
陈维崧 · 清代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:2,locationId:13,location:"幽州",coordinates:[0,9],poet:"王世贞",dynasty:"明",poemTitle:"凉州词（其1）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其1）】
王世贞 · 明代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"waterfall"},{id:3,locationId:3,location:"长安",coordinates:[-8,6],poet:"黄庭坚",dynasty:"宋",poemTitle:"思乡（其1）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其1）】
黄庭坚 · 宋代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:4,locationId:3,location:"长安",coordinates:[-8,6],poet:"李白",dynasty:"唐",poemTitle:"无题（其1）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其1）】
李白 · 唐代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:5,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"徐再思",dynasty:"元",poemTitle:"凉州词（其1）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其1）】
徐再思 · 元代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:6,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"贯云石",dynasty:"元",poemTitle:"出塞（其1）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其1）】
贯云石 · 元代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:7,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"周邦彦",dynasty:"宋",poemTitle:"送别（其1）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其1）】
周邦彦 · 宋代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:8,locationId:18,location:"江州",coordinates:[0,-3],poet:"龚自珍",dynasty:"清",poemTitle:"咏史（其1）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其1）】
龚自珍 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:9,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"杜牧",dynasty:"唐",poemTitle:"送别（其1）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其1）】
杜牧 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"birds"},{id:10,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"高适",dynasty:"唐",poemTitle:"行路难（其1）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其1）】
高适 · 唐代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:11,locationId:13,location:"幽州",coordinates:[0,9],poet:"吴文英",dynasty:"宋",poemTitle:"秋兴（其1）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其1）】
吴文英 · 宋代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"waterfall"},{id:12,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"文徵明",dynasty:"明",poemTitle:"秋兴（其1）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其1）】
文徵明 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:13,locationId:3,location:"长安",coordinates:[-8,6],poet:"何景明",dynasty:"明",poemTitle:"山水（其1）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其1）】
何景明 · 明代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:14,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"吴伟业",dynasty:"清",poemTitle:"饮酒（其1）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其1）】
吴伟业 · 清代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"birds"},{id:15,locationId:7,location:"成都",coordinates:[-12,1],poet:"袁凯",dynasty:"明",poemTitle:"边塞（其1）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其1）】
袁凯 · 明代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:16,locationId:10,location:"杭州",coordinates:[9,-3],poet:"王士祯",dynasty:"清",poemTitle:"山水（其1）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其1）】
王士祯 · 清代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:17,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"袁枚",dynasty:"清",poemTitle:"无题（其1）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其1）】
袁枚 · 清代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"birds"},{id:18,locationId:10,location:"杭州",coordinates:[9,-3],poet:"杜甫",dynasty:"唐",poemTitle:"咏史（其1）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其1）】
杜甫 · 唐代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"petals"},{id:19,locationId:8,location:"苏州",coordinates:[10,-1],poet:"晏殊",dynasty:"宋",poemTitle:"夜雨寄北（其1）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其1）】
晏殊 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:20,locationId:11,location:"金陵",coordinates:[7,4],poet:"祝允明",dynasty:"明",poemTitle:"江雪（其1）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其1）】
祝允明 · 明代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:21,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"李清照",dynasty:"宋",poemTitle:"闺怨（其2）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其2）】
李清照 · 宋代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"ink"},{id:22,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"吴文英",dynasty:"宋",poemTitle:"枫桥夜泊（其2）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其2）】
吴文英 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"waterfall"},{id:23,locationId:3,location:"长安",coordinates:[-8,6],poet:"于谦",dynasty:"明",poemTitle:"无题（其2）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其2）】
于谦 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:24,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"张养浩",dynasty:"元",poemTitle:"江雪（其2）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其2）】
张养浩 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:25,locationId:3,location:"长安",coordinates:[-8,6],poet:"马致远",dynasty:"元",poemTitle:"望岳（其2）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其2）】
马致远 · 元代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:26,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"祝允明",dynasty:"明",poemTitle:"秋兴（其2）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其2）】
祝允明 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:27,locationId:3,location:"长安",coordinates:[-8,6],poet:"韩愈",dynasty:"唐",poemTitle:"边塞（其2）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其2）】
韩愈 · 唐代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:28,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"范仲淹",dynasty:"宋",poemTitle:"边塞（其2）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其2）】
范仲淹 · 宋代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:29,locationId:4,location:"西湖",coordinates:[9,-2],poet:"李梦阳",dynasty:"明",poemTitle:"枫桥夜泊（其2）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其2）】
李梦阳 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:30,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"柳宗元",dynasty:"唐",poemTitle:"思乡（其2）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其2）】
柳宗元 · 唐代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:31,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"王昌龄",dynasty:"唐",poemTitle:"登楼有感（其2）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其2）】
王昌龄 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:32,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"李梦阳",dynasty:"明",poemTitle:"怀古（其2）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其2）】
李梦阳 · 明代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:33,locationId:18,location:"江州",coordinates:[0,-3],poet:"白居易",dynasty:"唐",poemTitle:"枫桥夜泊（其2）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其2）】
白居易 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"waterfall"},{id:34,locationId:4,location:"西湖",coordinates:[9,-2],poet:"文天祥",dynasty:"宋",poemTitle:"田园（其2）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其2）】
文天祥 · 宋代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"petals"},{id:35,locationId:11,location:"金陵",coordinates:[7,4],poet:"李贺",dynasty:"唐",poemTitle:"怀古（其2）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其2）】
李贺 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:36,locationId:7,location:"成都",coordinates:[-12,1],poet:"纳兰性德",dynasty:"清",poemTitle:"思乡（其2）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其2）】
纳兰性德 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:37,locationId:11,location:"金陵",coordinates:[7,4],poet:"温庭筠",dynasty:"唐",poemTitle:"怀古（其2）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其2）】
温庭筠 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:38,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"晏殊",dynasty:"宋",poemTitle:"夜雨寄北（其2）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其2）】
晏殊 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"birds"},{id:39,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"郑板桥",dynasty:"清",poemTitle:"秋兴（其2）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其2）】
郑板桥 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:40,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"吴伟业",dynasty:"清",poemTitle:"枫桥夜泊（其2）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其2）】
吴伟业 · 清代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:41,locationId:3,location:"长安",coordinates:[-8,6],poet:"孟郊",dynasty:"唐",poemTitle:"无题（其3）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其3）】
孟郊 · 唐代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:42,locationId:1,location:"庐山",coordinates:[-4,5],poet:"顾炎武",dynasty:"清",poemTitle:"闺怨（其3）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其3）】
顾炎武 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:43,locationId:13,location:"幽州",coordinates:[0,9],poet:"王之涣",dynasty:"唐",poemTitle:"春景（其3）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其3）】
王之涣 · 唐代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"waterfall"},{id:44,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"温庭筠",dynasty:"唐",poemTitle:"登楼有感（其3）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其3）】
温庭筠 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:45,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"杨慎",dynasty:"明",poemTitle:"怀古（其3）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其3）】
杨慎 · 明代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:46,locationId:13,location:"幽州",coordinates:[0,9],poet:"杨慎",dynasty:"明",poemTitle:"无题（其3）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其3）】
杨慎 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"waterfall"},{id:47,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"陈维崧",dynasty:"清",poemTitle:"咏史（其3）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其3）】
陈维崧 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:48,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"祝允明",dynasty:"明",poemTitle:"无题（其3）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其3）】
祝允明 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"birds"},{id:49,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"吴伟业",dynasty:"清",poemTitle:"行路难（其3）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其3）】
吴伟业 · 清代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:50,locationId:13,location:"幽州",coordinates:[0,9],poet:"袁枚",dynasty:"清",poemTitle:"思乡（其3）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其3）】
袁枚 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"waterfall"},{id:51,locationId:18,location:"江州",coordinates:[0,-3],poet:"姜夔",dynasty:"宋",poemTitle:"山水（其3）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其3）】
姜夔 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:52,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"王世贞",dynasty:"明",poemTitle:"春景（其3）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其3）】
王世贞 · 明代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"birds"},{id:53,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"高启",dynasty:"明",poemTitle:"饮酒（其3）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其3）】
高启 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"ink"},{id:54,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"元好问",dynasty:"元",poemTitle:"思乡（其3）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其3）】
元好问 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:55,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"郑光祖",dynasty:"元",poemTitle:"凉州词（其3）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其3）】
郑光祖 · 元代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"birds"},{id:56,locationId:13,location:"幽州",coordinates:[0,9],poet:"辛弃疾",dynasty:"宋",poemTitle:"登楼有感（其3）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其3）】
辛弃疾 · 宋代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:57,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"马致远",dynasty:"元",poemTitle:"行路难（其3）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其3）】
马致远 · 元代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:58,locationId:11,location:"金陵",coordinates:[7,4],poet:"袁枚",dynasty:"清",poemTitle:"秋兴（其3）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其3）】
袁枚 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:59,locationId:8,location:"苏州",coordinates:[10,-1],poet:"李梦阳",dynasty:"明",poemTitle:"咏史（其3）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其3）】
李梦阳 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"petals"},{id:60,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"王昌龄",dynasty:"唐",poemTitle:"凉州词（其3）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其3）】
王昌龄 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"birds"},{id:61,locationId:13,location:"幽州",coordinates:[0,9],poet:"李梦阳",dynasty:"明",poemTitle:"出塞（其4）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其4）】
李梦阳 · 明代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:62,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"柳宗元",dynasty:"唐",poemTitle:"田园（其4）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其4）】
柳宗元 · 唐代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"ink"},{id:63,locationId:9,location:"扬州",coordinates:[8,2],poet:"袁凯",dynasty:"明",poemTitle:"凉州词（其4）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其4）】
袁凯 · 明代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:64,locationId:10,location:"杭州",coordinates:[9,-3],poet:"于谦",dynasty:"明",poemTitle:"枫桥夜泊（其4）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其4）】
于谦 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:65,locationId:10,location:"杭州",coordinates:[9,-3],poet:"韦应物",dynasty:"唐",poemTitle:"山水（其4）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其4）】
韦应物 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:66,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"欧阳修",dynasty:"宋",poemTitle:"望岳（其4）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其4）】
欧阳修 · 宋代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:67,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"范成大",dynasty:"宋",poemTitle:"夜雨寄北（其4）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其4）】
范成大 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:68,locationId:7,location:"成都",coordinates:[-12,1],poet:"苏轼",dynasty:"宋",poemTitle:"夜雨寄北（其4）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其4）】
苏轼 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:69,locationId:10,location:"杭州",coordinates:[9,-3],poet:"刘禹锡",dynasty:"唐",poemTitle:"送别（其4）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其4）】
刘禹锡 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"petals"},{id:70,locationId:11,location:"金陵",coordinates:[7,4],poet:"祝允明",dynasty:"明",poemTitle:"思乡（其4）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其4）】
祝允明 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:71,locationId:4,location:"西湖",coordinates:[9,-2],poet:"王世贞",dynasty:"明",poemTitle:"闺怨（其4）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其4）】
王世贞 · 明代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"petals"},{id:72,locationId:1,location:"庐山",coordinates:[-4,5],poet:"钱谦益",dynasty:"清",poemTitle:"咏史（其4）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其4）】
钱谦益 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:73,locationId:7,location:"成都",coordinates:[-12,1],poet:"苏轼",dynasty:"宋",poemTitle:"出塞（其4）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其4）】
苏轼 · 宋代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:74,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"唐寅",dynasty:"明",poemTitle:"枫桥夜泊（其4）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其4）】
唐寅 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:75,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"柳宗元",dynasty:"唐",poemTitle:"秋兴（其4）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其4）】
柳宗元 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"waterfall"},{id:76,locationId:13,location:"幽州",coordinates:[0,9],poet:"王世贞",dynasty:"明",poemTitle:"出塞（其4）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其4）】
王世贞 · 明代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:77,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"白居易",dynasty:"唐",poemTitle:"饮酒（其4）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其4）】
白居易 · 唐代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"birds"},{id:78,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"黄庭坚",dynasty:"宋",poemTitle:"怀古（其4）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其4）】
黄庭坚 · 宋代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:79,locationId:4,location:"西湖",coordinates:[9,-2],poet:"晏几道",dynasty:"宋",poemTitle:"闺怨（其4）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其4）】
晏几道 · 宋代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"petals"},{id:80,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"张养浩",dynasty:"元",poemTitle:"望岳（其4）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其4）】
张养浩 · 元代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"birds"},{id:81,locationId:10,location:"杭州",coordinates:[9,-3],poet:"苏轼",dynasty:"宋",poemTitle:"行路难（其5）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其5）】
苏轼 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"petals"},{id:82,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"王士祯",dynasty:"清",poemTitle:"凉州词（其5）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其5）】
王士祯 · 清代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:83,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"晏几道",dynasty:"宋",poemTitle:"行路难（其5）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其5）】
晏几道 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:84,locationId:7,location:"成都",coordinates:[-12,1],poet:"乔吉",dynasty:"元",poemTitle:"登楼有感（其5）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其5）】
乔吉 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:85,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"祝允明",dynasty:"明",poemTitle:"咏史（其5）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其5）】
祝允明 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:86,locationId:18,location:"江州",coordinates:[0,-3],poet:"岑参",dynasty:"唐",poemTitle:"山水（其5）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其5）】
岑参 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:87,locationId:11,location:"金陵",coordinates:[7,4],poet:"元稹",dynasty:"唐",poemTitle:"送别（其5）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其5）】
元稹 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"birds"},{id:88,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"范成大",dynasty:"宋",poemTitle:"山水（其5）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其5）】
范成大 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:89,locationId:11,location:"金陵",coordinates:[7,4],poet:"柳永",dynasty:"宋",poemTitle:"行路难（其5）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其5）】
柳永 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:90,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"文天祥",dynasty:"宋",poemTitle:"饮酒（其5）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其5）】
文天祥 · 宋代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"ink"},{id:91,locationId:7,location:"成都",coordinates:[-12,1],poet:"顾炎武",dynasty:"清",poemTitle:"夜雨寄北（其5）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其5）】
顾炎武 · 清代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:92,locationId:9,location:"扬州",coordinates:[8,2],poet:"徐再思",dynasty:"元",poemTitle:"夜雨寄北（其5）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其5）】
徐再思 · 元代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:93,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"王安石",dynasty:"宋",poemTitle:"枫桥夜泊（其5）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其5）】
王安石 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:94,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"元好问",dynasty:"元",poemTitle:"边塞（其5）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其5）】
元好问 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:95,locationId:13,location:"幽州",coordinates:[0,9],poet:"王之涣",dynasty:"唐",poemTitle:"江雪（其5）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其5）】
王之涣 · 唐代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"waterfall"},{id:96,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"杨慎",dynasty:"明",poemTitle:"夜雨寄北（其5）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其5）】
杨慎 · 明代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:97,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"龚自珍",dynasty:"清",poemTitle:"饮酒（其5）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其5）】
龚自珍 · 清代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:98,locationId:17,location:"益州",coordinates:[-11,0],poet:"钱谦益",dynasty:"清",poemTitle:"登楼有感（其5）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其5）】
钱谦益 · 清代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:99,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"范成大",dynasty:"宋",poemTitle:"思乡（其5）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其5）】
范成大 · 宋代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:100,locationId:8,location:"苏州",coordinates:[10,-1],poet:"龚自珍",dynasty:"清",poemTitle:"闺怨（其5）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其5）】
龚自珍 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"petals"},{id:101,locationId:13,location:"幽州",coordinates:[0,9],poet:"孟浩然",dynasty:"唐",poemTitle:"行路难（其6）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其6）】
孟浩然 · 唐代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"waterfall"},{id:102,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"郑板桥",dynasty:"清",poemTitle:"望岳（其6）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其6）】
郑板桥 · 清代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:103,locationId:8,location:"苏州",coordinates:[10,-1],poet:"唐寅",dynasty:"明",poemTitle:"春景（其6）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其6）】
唐寅 · 明代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:104,locationId:9,location:"扬州",coordinates:[8,2],poet:"袁枚",dynasty:"清",poemTitle:"咏史（其6）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其6）】
袁枚 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:105,locationId:1,location:"庐山",coordinates:[-4,5],poet:"乔吉",dynasty:"元",poemTitle:"夜雨寄北（其6）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其6）】
乔吉 · 元代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"waterfall"},{id:106,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"王士祯",dynasty:"清",poemTitle:"思乡（其6）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其6）】
王士祯 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:107,locationId:7,location:"成都",coordinates:[-12,1],poet:"黄景仁",dynasty:"清",poemTitle:"行路难（其6）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其6）】
黄景仁 · 清代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"petals"},{id:108,locationId:7,location:"成都",coordinates:[-12,1],poet:"李贺",dynasty:"唐",poemTitle:"思乡（其6）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其6）】
李贺 · 唐代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:109,locationId:11,location:"金陵",coordinates:[7,4],poet:"祝允明",dynasty:"明",poemTitle:"行路难（其6）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其6）】
祝允明 · 明代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:110,locationId:1,location:"庐山",coordinates:[-4,5],poet:"黄景仁",dynasty:"清",poemTitle:"送别（其6）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其6）】
黄景仁 · 清代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:111,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"王世贞",dynasty:"明",poemTitle:"思乡（其6）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其6）】
王世贞 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:112,locationId:4,location:"西湖",coordinates:[9,-2],poet:"龚自珍",dynasty:"清",poemTitle:"江雪（其6）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其6）】
龚自珍 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:113,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"元好问",dynasty:"元",poemTitle:"边塞（其6）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其6）】
元好问 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:114,locationId:17,location:"益州",coordinates:[-11,0],poet:"吴伟业",dynasty:"清",poemTitle:"怀古（其6）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其6）】
吴伟业 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:115,locationId:17,location:"益州",coordinates:[-11,0],poet:"徐再思",dynasty:"元",poemTitle:"凉州词（其6）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其6）】
徐再思 · 元代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:116,locationId:8,location:"苏州",coordinates:[10,-1],poet:"刘禹锡",dynasty:"唐",poemTitle:"出塞（其6）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其6）】
刘禹锡 · 唐代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:117,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"白居易",dynasty:"唐",poemTitle:"山水（其6）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其6）】
白居易 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"birds"},{id:118,locationId:9,location:"扬州",coordinates:[8,2],poet:"元好问",dynasty:"元",poemTitle:"怀古（其6）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其6）】
元好问 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:119,locationId:1,location:"庐山",coordinates:[-4,5],poet:"袁枚",dynasty:"清",poemTitle:"咏史（其6）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其6）】
袁枚 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:120,locationId:13,location:"幽州",coordinates:[0,9],poet:"黄庭坚",dynasty:"宋",poemTitle:"望岳（其6）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其6）】
黄庭坚 · 宋代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:121,locationId:11,location:"金陵",coordinates:[7,4],poet:"姜夔",dynasty:"宋",poemTitle:"秋兴（其7）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其7）】
姜夔 · 宋代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:122,locationId:18,location:"江州",coordinates:[0,-3],poet:"韦应物",dynasty:"唐",poemTitle:"送别（其7）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其7）】
韦应物 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:123,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"高启",dynasty:"明",poemTitle:"出塞（其7）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其7）】
高启 · 明代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:124,locationId:9,location:"扬州",coordinates:[8,2],poet:"文徵明",dynasty:"明",poemTitle:"秋兴（其7）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其7）】
文徵明 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:125,locationId:3,location:"长安",coordinates:[-8,6],poet:"刘禹锡",dynasty:"唐",poemTitle:"出塞（其7）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其7）】
刘禹锡 · 唐代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"ink"},{id:126,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"孟浩然",dynasty:"唐",poemTitle:"秋兴（其7）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其7）】
孟浩然 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:127,locationId:10,location:"杭州",coordinates:[9,-3],poet:"乔吉",dynasty:"元",poemTitle:"凉州词（其7）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其7）】
乔吉 · 元代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:128,locationId:13,location:"幽州",coordinates:[0,9],poet:"韩愈",dynasty:"唐",poemTitle:"山水（其7）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其7）】
韩愈 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:129,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"范成大",dynasty:"宋",poemTitle:"思乡（其7）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其7）】
范成大 · 宋代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:130,locationId:4,location:"西湖",coordinates:[9,-2],poet:"关汉卿",dynasty:"元",poemTitle:"思乡（其7）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其7）】
关汉卿 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:131,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"苏轼",dynasty:"宋",poemTitle:"怀古（其7）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其7）】
苏轼 · 宋代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:132,locationId:7,location:"成都",coordinates:[-12,1],poet:"王昌龄",dynasty:"唐",poemTitle:"怀古（其7）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其7）】
王昌龄 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:133,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"何景明",dynasty:"明",poemTitle:"怀古（其7）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其7）】
何景明 · 明代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:134,locationId:4,location:"西湖",coordinates:[9,-2],poet:"王之涣",dynasty:"唐",poemTitle:"山水（其7）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其7）】
王之涣 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:135,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"祝允明",dynasty:"明",poemTitle:"思乡（其7）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其7）】
祝允明 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:136,locationId:1,location:"庐山",coordinates:[-4,5],poet:"祝允明",dynasty:"明",poemTitle:"饮酒（其7）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其7）】
祝允明 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:137,locationId:4,location:"西湖",coordinates:[9,-2],poet:"韩愈",dynasty:"唐",poemTitle:"夜雨寄北（其7）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其7）】
韩愈 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:138,locationId:8,location:"苏州",coordinates:[10,-1],poet:"杜牧",dynasty:"唐",poemTitle:"夜雨寄北（其7）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其7）】
杜牧 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:139,locationId:10,location:"杭州",coordinates:[9,-3],poet:"龚自珍",dynasty:"清",poemTitle:"秋兴（其7）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其7）】
龚自珍 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"petals"},{id:140,locationId:13,location:"幽州",coordinates:[0,9],poet:"袁枚",dynasty:"清",poemTitle:"边塞（其7）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其7）】
袁枚 · 清代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:141,locationId:3,location:"长安",coordinates:[-8,6],poet:"岳飞",dynasty:"宋",poemTitle:"望岳（其8）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其8）】
岳飞 · 宋代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:142,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"欧阳修",dynasty:"宋",poemTitle:"出塞（其8）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其8）】
欧阳修 · 宋代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"ink"},{id:143,locationId:4,location:"西湖",coordinates:[9,-2],poet:"徐再思",dynasty:"元",poemTitle:"怀古（其8）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其8）】
徐再思 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:144,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"何景明",dynasty:"明",poemTitle:"边塞（其8）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其8）】
何景明 · 明代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"birds"},{id:145,locationId:9,location:"扬州",coordinates:[8,2],poet:"王之涣",dynasty:"唐",poemTitle:"思乡（其8）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其8）】
王之涣 · 唐代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:146,locationId:3,location:"长安",coordinates:[-8,6],poet:"王士祯",dynasty:"清",poemTitle:"秋兴（其8）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其8）】
王士祯 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:147,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"李梦阳",dynasty:"明",poemTitle:"咏史（其8）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其8）】
李梦阳 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"birds"},{id:148,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"王士祯",dynasty:"清",poemTitle:"夜雨寄北（其8）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其8）】
王士祯 · 清代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"waterfall"},{id:149,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"陈维崧",dynasty:"清",poemTitle:"田园（其8）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其8）】
陈维崧 · 清代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"birds"},{id:150,locationId:8,location:"苏州",coordinates:[10,-1],poet:"郑光祖",dynasty:"元",poemTitle:"夜雨寄北（其8）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其8）】
郑光祖 · 元代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:151,locationId:17,location:"益州",coordinates:[-11,0],poet:"顾炎武",dynasty:"清",poemTitle:"闺怨（其8）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其8）】
顾炎武 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"petals"},{id:152,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"李贺",dynasty:"唐",poemTitle:"送别（其8）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其8）】
李贺 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:153,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"柳永",dynasty:"宋",poemTitle:"行路难（其8）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其8）】
柳永 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:154,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"文天祥",dynasty:"宋",poemTitle:"田园（其8）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其8）】
文天祥 · 宋代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:155,locationId:10,location:"杭州",coordinates:[9,-3],poet:"何景明",dynasty:"明",poemTitle:"夜雨寄北（其8）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其8）】
何景明 · 明代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:156,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"吴伟业",dynasty:"清",poemTitle:"江雪（其8）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其8）】
吴伟业 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:157,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"元稹",dynasty:"唐",poemTitle:"行路难（其8）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其8）】
元稹 · 唐代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:158,locationId:1,location:"庐山",coordinates:[-4,5],poet:"于谦",dynasty:"明",poemTitle:"饮酒（其8）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其8）】
于谦 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:159,locationId:1,location:"庐山",coordinates:[-4,5],poet:"王士祯",dynasty:"清",poemTitle:"山水（其8）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其8）】
王士祯 · 清代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:160,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"李贺",dynasty:"唐",poemTitle:"秋兴（其8）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其8）】
李贺 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:161,locationId:17,location:"益州",coordinates:[-11,0],poet:"高启",dynasty:"明",poemTitle:"枫桥夜泊（其9）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其9）】
高启 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:162,locationId:4,location:"西湖",coordinates:[9,-2],poet:"顾炎武",dynasty:"清",poemTitle:"无题（其9）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其9）】
顾炎武 · 清代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:163,locationId:17,location:"益州",coordinates:[-11,0],poet:"辛弃疾",dynasty:"宋",poemTitle:"无题（其9）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其9）】
辛弃疾 · 宋代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:164,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"刘禹锡",dynasty:"唐",poemTitle:"出塞（其9）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其9）】
刘禹锡 · 唐代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"birds"},{id:165,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"陈维崧",dynasty:"清",poemTitle:"怀古（其9）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其9）】
陈维崧 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:166,locationId:9,location:"扬州",coordinates:[8,2],poet:"白朴",dynasty:"元",poemTitle:"田园（其9）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其9）】
白朴 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"ink"},{id:167,locationId:17,location:"益州",coordinates:[-11,0],poet:"于谦",dynasty:"明",poemTitle:"怀古（其9）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其9）】
于谦 · 明代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:168,locationId:4,location:"西湖",coordinates:[9,-2],poet:"孟浩然",dynasty:"唐",poemTitle:"凉州词（其9）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其9）】
孟浩然 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:169,locationId:3,location:"长安",coordinates:[-8,6],poet:"龚自珍",dynasty:"清",poemTitle:"饮酒（其9）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其9）】
龚自珍 · 清代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"ink"},{id:170,locationId:10,location:"杭州",coordinates:[9,-3],poet:"纳兰性德",dynasty:"清",poemTitle:"思乡（其9）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其9）】
纳兰性德 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:171,locationId:11,location:"金陵",coordinates:[7,4],poet:"辛弃疾",dynasty:"宋",poemTitle:"枫桥夜泊（其9）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其9）】
辛弃疾 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"birds"},{id:172,locationId:13,location:"幽州",coordinates:[0,9],poet:"袁凯",dynasty:"明",poemTitle:"咏史（其9）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其9）】
袁凯 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:173,locationId:13,location:"幽州",coordinates:[0,9],poet:"王世贞",dynasty:"明",poemTitle:"江雪（其9）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其9）】
王世贞 · 明代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"waterfall"},{id:174,locationId:11,location:"金陵",coordinates:[7,4],poet:"唐寅",dynasty:"明",poemTitle:"无题（其9）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其9）】
唐寅 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"birds"},{id:175,locationId:9,location:"扬州",coordinates:[8,2],poet:"纳兰性德",dynasty:"清",poemTitle:"春景（其9）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其9）】
纳兰性德 · 清代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"ink"},{id:176,locationId:13,location:"幽州",coordinates:[0,9],poet:"张养浩",dynasty:"元",poemTitle:"闺怨（其9）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其9）】
张养浩 · 元代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:177,locationId:9,location:"扬州",coordinates:[8,2],poet:"李贺",dynasty:"唐",poemTitle:"望岳（其9）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其9）】
李贺 · 唐代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:178,locationId:4,location:"西湖",coordinates:[9,-2],poet:"晏殊",dynasty:"宋",poemTitle:"望岳（其9）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其9）】
晏殊 · 宋代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"petals"},{id:179,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"陆游",dynasty:"宋",poemTitle:"无题（其9）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其9）】
陆游 · 宋代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:180,locationId:4,location:"西湖",coordinates:[9,-2],poet:"姜夔",dynasty:"宋",poemTitle:"枫桥夜泊（其9）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其9）】
姜夔 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:181,locationId:18,location:"江州",coordinates:[0,-3],poet:"黄景仁",dynasty:"清",poemTitle:"闺怨（其10）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其10）】
黄景仁 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:182,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"韩愈",dynasty:"唐",poemTitle:"田园（其10）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其10）】
韩愈 · 唐代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"ink"},{id:183,locationId:10,location:"杭州",coordinates:[9,-3],poet:"徐再思",dynasty:"元",poemTitle:"田园（其10）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其10）】
徐再思 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"petals"},{id:184,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"岑参",dynasty:"唐",poemTitle:"枫桥夜泊（其10）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其10）】
岑参 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"birds"},{id:185,locationId:8,location:"苏州",coordinates:[10,-1],poet:"白朴",dynasty:"元",poemTitle:"思乡（其10）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其10）】
白朴 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:186,locationId:11,location:"金陵",coordinates:[7,4],poet:"王昌龄",dynasty:"唐",poemTitle:"饮酒（其10）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其10）】
王昌龄 · 唐代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"birds"},{id:187,locationId:10,location:"杭州",coordinates:[9,-3],poet:"纳兰性德",dynasty:"清",poemTitle:"出塞（其10）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其10）】
纳兰性德 · 清代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:188,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"于谦",dynasty:"明",poemTitle:"凉州词（其10）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其10）】
于谦 · 明代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"waterfall"},{id:189,locationId:8,location:"苏州",coordinates:[10,-1],poet:"秦观",dynasty:"宋",poemTitle:"边塞（其10）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其10）】
秦观 · 宋代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:190,locationId:13,location:"幽州",coordinates:[0,9],poet:"文徵明",dynasty:"明",poemTitle:"送别（其10）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其10）】
文徵明 · 明代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:191,locationId:13,location:"幽州",coordinates:[0,9],poet:"吴伟业",dynasty:"清",poemTitle:"山水（其10）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其10）】
吴伟业 · 清代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:192,locationId:3,location:"长安",coordinates:[-8,6],poet:"张养浩",dynasty:"元",poemTitle:"行路难（其10）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其10）】
张养浩 · 元代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:193,locationId:3,location:"长安",coordinates:[-8,6],poet:"贯云石",dynasty:"元",poemTitle:"边塞（其10）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其10）】
贯云石 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:194,locationId:13,location:"幽州",coordinates:[0,9],poet:"陆游",dynasty:"宋",poemTitle:"边塞（其10）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其10）】
陆游 · 宋代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:195,locationId:10,location:"杭州",coordinates:[9,-3],poet:"刘禹锡",dynasty:"唐",poemTitle:"登楼有感（其10）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其10）】
刘禹锡 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:196,locationId:1,location:"庐山",coordinates:[-4,5],poet:"贾岛",dynasty:"唐",poemTitle:"思乡（其10）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其10）】
贾岛 · 唐代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"waterfall"},{id:197,locationId:9,location:"扬州",coordinates:[8,2],poet:"郑光祖",dynasty:"元",poemTitle:"望岳（其10）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其10）】
郑光祖 · 元代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:198,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"文徵明",dynasty:"明",poemTitle:"无题（其10）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其10）】
文徵明 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:199,locationId:17,location:"益州",coordinates:[-11,0],poet:"乔吉",dynasty:"元",poemTitle:"边塞（其10）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其10）】
乔吉 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:200,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"李梦阳",dynasty:"明",poemTitle:"秋兴（其10）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其10）】
李梦阳 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:201,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"孟浩然",dynasty:"唐",poemTitle:"夜雨寄北（其11）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其11）】
孟浩然 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:202,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"顾炎武",dynasty:"清",poemTitle:"江雪（其11）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其11）】
顾炎武 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:203,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"温庭筠",dynasty:"唐",poemTitle:"山水（其11）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其11）】
温庭筠 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"birds"},{id:204,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"元稹",dynasty:"唐",poemTitle:"枫桥夜泊（其11）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其11）】
元稹 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:205,locationId:4,location:"西湖",coordinates:[9,-2],poet:"王昌龄",dynasty:"唐",poemTitle:"无题（其11）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其11）】
王昌龄 · 唐代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:206,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"袁凯",dynasty:"明",poemTitle:"秋兴（其11）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其11）】
袁凯 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:207,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"杨万里",dynasty:"宋",poemTitle:"夜雨寄北（其11）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其11）】
杨万里 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"birds"},{id:208,locationId:10,location:"杭州",coordinates:[9,-3],poet:"马致远",dynasty:"元",poemTitle:"望岳（其11）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其11）】
马致远 · 元代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"petals"},{id:209,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"马致远",dynasty:"元",poemTitle:"秋兴（其11）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其11）】
马致远 · 元代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:210,locationId:17,location:"益州",coordinates:[-11,0],poet:"韩愈",dynasty:"唐",poemTitle:"枫桥夜泊（其11）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其11）】
韩愈 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:211,locationId:9,location:"扬州",coordinates:[8,2],poet:"黄景仁",dynasty:"清",poemTitle:"秋兴（其11）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其11）】
黄景仁 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:212,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"贯云石",dynasty:"元",poemTitle:"送别（其11）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其11）】
贯云石 · 元代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"birds"},{id:213,locationId:13,location:"幽州",coordinates:[0,9],poet:"吴文英",dynasty:"宋",poemTitle:"送别（其11）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其11）】
吴文英 · 宋代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:214,locationId:17,location:"益州",coordinates:[-11,0],poet:"王安石",dynasty:"宋",poemTitle:"枫桥夜泊（其11）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其11）】
王安石 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:215,locationId:7,location:"成都",coordinates:[-12,1],poet:"元稹",dynasty:"唐",poemTitle:"出塞（其11）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其11）】
元稹 · 唐代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:216,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"晏殊",dynasty:"宋",poemTitle:"登楼有感（其11）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其11）】
晏殊 · 宋代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:217,locationId:8,location:"苏州",coordinates:[10,-1],poet:"李商隐",dynasty:"唐",poemTitle:"凉州词（其11）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其11）】
李商隐 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:218,locationId:1,location:"庐山",coordinates:[-4,5],poet:"李贺",dynasty:"唐",poemTitle:"思乡（其11）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其11）】
李贺 · 唐代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"waterfall"},{id:219,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"元好问",dynasty:"元",poemTitle:"思乡（其11）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其11）】
元好问 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:220,locationId:3,location:"长安",coordinates:[-8,6],poet:"范仲淹",dynasty:"宋",poemTitle:"江雪（其11）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其11）】
范仲淹 · 宋代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:221,locationId:8,location:"苏州",coordinates:[10,-1],poet:"龚自珍",dynasty:"清",poemTitle:"江雪（其12）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其12）】
龚自珍 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:222,locationId:9,location:"扬州",coordinates:[8,2],poet:"苏轼",dynasty:"宋",poemTitle:"秋兴（其12）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其12）】
苏轼 · 宋代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:223,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"岳飞",dynasty:"宋",poemTitle:"闺怨（其12）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其12）】
岳飞 · 宋代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"birds"},{id:224,locationId:1,location:"庐山",coordinates:[-4,5],poet:"李梦阳",dynasty:"明",poemTitle:"闺怨（其12）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其12）】
李梦阳 · 明代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:225,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"陆游",dynasty:"宋",poemTitle:"行路难（其12）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其12）】
陆游 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:226,locationId:11,location:"金陵",coordinates:[7,4],poet:"孟郊",dynasty:"唐",poemTitle:"怀古（其12）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其12）】
孟郊 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:227,locationId:17,location:"益州",coordinates:[-11,0],poet:"郑板桥",dynasty:"清",poemTitle:"出塞（其12）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其12）】
郑板桥 · 清代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:228,locationId:8,location:"苏州",coordinates:[10,-1],poet:"刘禹锡",dynasty:"唐",poemTitle:"无题（其12）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其12）】
刘禹锡 · 唐代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:229,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"龚自珍",dynasty:"清",poemTitle:"春景（其12）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其12）】
龚自珍 · 清代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"ink"},{id:230,locationId:8,location:"苏州",coordinates:[10,-1],poet:"元稹",dynasty:"唐",poemTitle:"怀古（其12）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其12）】
元稹 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:231,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"孟浩然",dynasty:"唐",poemTitle:"山水（其12）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其12）】
孟浩然 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:232,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"朱熹",dynasty:"宋",poemTitle:"怀古（其12）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其12）】
朱熹 · 宋代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:233,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"杜牧",dynasty:"唐",poemTitle:"枫桥夜泊（其12）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其12）】
杜牧 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:234,locationId:4,location:"西湖",coordinates:[9,-2],poet:"刘禹锡",dynasty:"唐",poemTitle:"无题（其12）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其12）】
刘禹锡 · 唐代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:235,locationId:4,location:"西湖",coordinates:[9,-2],poet:"马致远",dynasty:"元",poemTitle:"无题（其12）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其12）】
马致远 · 元代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:236,locationId:8,location:"苏州",coordinates:[10,-1],poet:"杨慎",dynasty:"明",poemTitle:"秋兴（其12）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其12）】
杨慎 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"petals"},{id:237,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"于谦",dynasty:"明",poemTitle:"夜雨寄北（其12）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其12）】
于谦 · 明代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:238,locationId:8,location:"苏州",coordinates:[10,-1],poet:"陈维崧",dynasty:"清",poemTitle:"秋兴（其12）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其12）】
陈维崧 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"petals"},{id:239,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"李梦阳",dynasty:"明",poemTitle:"送别（其12）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其12）】
李梦阳 · 明代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"ink"},{id:240,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"马致远",dynasty:"元",poemTitle:"江雪（其12）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其12）】
马致远 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:241,locationId:8,location:"苏州",coordinates:[10,-1],poet:"元好问",dynasty:"元",poemTitle:"山水（其13）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其13）】
元好问 · 元代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:242,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"李白",dynasty:"唐",poemTitle:"望岳（其13）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其13）】
李白 · 唐代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:243,locationId:8,location:"苏州",coordinates:[10,-1],poet:"郑光祖",dynasty:"元",poemTitle:"春景（其13）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其13）】
郑光祖 · 元代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:244,locationId:17,location:"益州",coordinates:[-11,0],poet:"马致远",dynasty:"元",poemTitle:"无题（其13）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其13）】
马致远 · 元代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"petals"},{id:245,locationId:13,location:"幽州",coordinates:[0,9],poet:"李梦阳",dynasty:"明",poemTitle:"田园（其13）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其13）】
李梦阳 · 明代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:246,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"唐寅",dynasty:"明",poemTitle:"行路难（其13）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其13）】
唐寅 · 明代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"waterfall"},{id:247,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"唐寅",dynasty:"明",poemTitle:"登楼有感（其13）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其13）】
唐寅 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"ink"},{id:248,locationId:9,location:"扬州",coordinates:[8,2],poet:"顾炎武",dynasty:"清",poemTitle:"秋兴（其13）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其13）】
顾炎武 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:249,locationId:17,location:"益州",coordinates:[-11,0],poet:"李贺",dynasty:"唐",poemTitle:"凉州词（其13）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其13）】
李贺 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:250,locationId:4,location:"西湖",coordinates:[9,-2],poet:"高适",dynasty:"唐",poemTitle:"登楼有感（其13）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其13）】
高适 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:251,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"袁枚",dynasty:"清",poemTitle:"秋兴（其13）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其13）】
袁枚 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:252,locationId:17,location:"益州",coordinates:[-11,0],poet:"王维",dynasty:"唐",poemTitle:"山水（其13）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其13）】
王维 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:253,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"马致远",dynasty:"元",poemTitle:"边塞（其13）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其13）】
马致远 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:254,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"黄景仁",dynasty:"清",poemTitle:"江雪（其13）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其13）】
黄景仁 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:255,locationId:1,location:"庐山",coordinates:[-4,5],poet:"关汉卿",dynasty:"元",poemTitle:"山水（其13）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其13）】
关汉卿 · 元代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:256,locationId:13,location:"幽州",coordinates:[0,9],poet:"朱熹",dynasty:"宋",poemTitle:"边塞（其13）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其13）】
朱熹 · 宋代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:257,locationId:3,location:"长安",coordinates:[-8,6],poet:"岑参",dynasty:"唐",poemTitle:"边塞（其13）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其13）】
岑参 · 唐代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:258,locationId:13,location:"幽州",coordinates:[0,9],poet:"高启",dynasty:"明",poemTitle:"咏史（其13）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其13）】
高启 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:259,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"顾炎武",dynasty:"清",poemTitle:"闺怨（其13）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其13）】
顾炎武 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"birds"},{id:260,locationId:3,location:"长安",coordinates:[-8,6],poet:"刘禹锡",dynasty:"唐",poemTitle:"江雪（其13）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其13）】
刘禹锡 · 唐代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:261,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"杜甫",dynasty:"唐",poemTitle:"行路难（其14）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其14）】
杜甫 · 唐代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"birds"},{id:262,locationId:11,location:"金陵",coordinates:[7,4],poet:"文徵明",dynasty:"明",poemTitle:"秋兴（其14）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其14）】
文徵明 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:263,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"朱熹",dynasty:"宋",poemTitle:"闺怨（其14）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其14）】
朱熹 · 宋代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"ink"},{id:264,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"郑光祖",dynasty:"元",poemTitle:"登楼有感（其14）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其14）】
郑光祖 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:265,locationId:10,location:"杭州",coordinates:[9,-3],poet:"文徵明",dynasty:"明",poemTitle:"望岳（其14）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其14）】
文徵明 · 明代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"petals"},{id:266,locationId:1,location:"庐山",coordinates:[-4,5],poet:"王实甫",dynasty:"元",poemTitle:"怀古（其14）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其14）】
王实甫 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"waterfall"},{id:267,locationId:13,location:"幽州",coordinates:[0,9],poet:"高启",dynasty:"明",poemTitle:"思乡（其14）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其14）】
高启 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"waterfall"},{id:268,locationId:7,location:"成都",coordinates:[-12,1],poet:"高启",dynasty:"明",poemTitle:"边塞（其14）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其14）】
高启 · 明代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:269,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"晏几道",dynasty:"宋",poemTitle:"凉州词（其14）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其14）】
晏几道 · 宋代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:270,locationId:10,location:"杭州",coordinates:[9,-3],poet:"顾炎武",dynasty:"清",poemTitle:"凉州词（其14）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其14）】
顾炎武 · 清代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:271,locationId:3,location:"长安",coordinates:[-8,6],poet:"于谦",dynasty:"明",poemTitle:"无题（其14）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其14）】
于谦 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:272,locationId:1,location:"庐山",coordinates:[-4,5],poet:"于谦",dynasty:"明",poemTitle:"咏史（其14）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其14）】
于谦 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:273,locationId:1,location:"庐山",coordinates:[-4,5],poet:"龚自珍",dynasty:"清",poemTitle:"怀古（其14）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其14）】
龚自珍 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"waterfall"},{id:274,locationId:4,location:"西湖",coordinates:[9,-2],poet:"晏殊",dynasty:"宋",poemTitle:"登楼有感（其14）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其14）】
晏殊 · 宋代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:275,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"白居易",dynasty:"唐",poemTitle:"秋兴（其14）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其14）】
白居易 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:276,locationId:9,location:"扬州",coordinates:[8,2],poet:"柳永",dynasty:"宋",poemTitle:"出塞（其14）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其14）】
柳永 · 宋代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"ink"},{id:277,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"孟郊",dynasty:"唐",poemTitle:"闺怨（其14）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其14）】
孟郊 · 唐代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"ink"},{id:278,locationId:3,location:"长安",coordinates:[-8,6],poet:"杨万里",dynasty:"宋",poemTitle:"山水（其14）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其14）】
杨万里 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:279,locationId:4,location:"西湖",coordinates:[9,-2],poet:"祝允明",dynasty:"明",poemTitle:"山水（其14）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其14）】
祝允明 · 明代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:280,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"杨慎",dynasty:"明",poemTitle:"望岳（其14）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其14）】
杨慎 · 明代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"birds"},{id:281,locationId:17,location:"益州",coordinates:[-11,0],poet:"马致远",dynasty:"元",poemTitle:"饮酒（其15）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其15）】
马致远 · 元代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"petals"},{id:282,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"杜甫",dynasty:"唐",poemTitle:"无题（其15）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其15）】
杜甫 · 唐代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"waterfall"},{id:283,locationId:11,location:"金陵",coordinates:[7,4],poet:"马致远",dynasty:"元",poemTitle:"枫桥夜泊（其15）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其15）】
马致远 · 元代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"birds"},{id:284,locationId:11,location:"金陵",coordinates:[7,4],poet:"贯云石",dynasty:"元",poemTitle:"怀古（其15）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其15）】
贯云石 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:285,locationId:4,location:"西湖",coordinates:[9,-2],poet:"辛弃疾",dynasty:"宋",poemTitle:"凉州词（其15）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其15）】
辛弃疾 · 宋代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:286,locationId:3,location:"长安",coordinates:[-8,6],poet:"袁凯",dynasty:"明",poemTitle:"枫桥夜泊（其15）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其15）】
袁凯 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:287,locationId:13,location:"幽州",coordinates:[0,9],poet:"黄景仁",dynasty:"清",poemTitle:"怀古（其15）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其15）】
黄景仁 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"waterfall"},{id:288,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"文徵明",dynasty:"明",poemTitle:"无题（其15）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其15）】
文徵明 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:289,locationId:4,location:"西湖",coordinates:[9,-2],poet:"乔吉",dynasty:"元",poemTitle:"登楼有感（其15）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其15）】
乔吉 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:290,locationId:4,location:"西湖",coordinates:[9,-2],poet:"范成大",dynasty:"宋",poemTitle:"送别（其15）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其15）】
范成大 · 宋代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"petals"},{id:291,locationId:4,location:"西湖",coordinates:[9,-2],poet:"乔吉",dynasty:"元",poemTitle:"思乡（其15）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其15）】
乔吉 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:292,locationId:11,location:"金陵",coordinates:[7,4],poet:"苏轼",dynasty:"宋",poemTitle:"秋兴（其15）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其15）】
苏轼 · 宋代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:293,locationId:17,location:"益州",coordinates:[-11,0],poet:"贯云石",dynasty:"元",poemTitle:"出塞（其15）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其15）】
贯云石 · 元代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:294,locationId:13,location:"幽州",coordinates:[0,9],poet:"于谦",dynasty:"明",poemTitle:"秋兴（其15）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其15）】
于谦 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"waterfall"},{id:295,locationId:4,location:"西湖",coordinates:[9,-2],poet:"晏殊",dynasty:"宋",poemTitle:"枫桥夜泊（其15）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其15）】
晏殊 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:296,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"王世贞",dynasty:"明",poemTitle:"咏史（其15）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其15）】
王世贞 · 明代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"birds"},{id:297,locationId:17,location:"益州",coordinates:[-11,0],poet:"晏几道",dynasty:"宋",poemTitle:"江雪（其15）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其15）】
晏几道 · 宋代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:298,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"王安石",dynasty:"宋",poemTitle:"山水（其15）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其15）】
王安石 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:299,locationId:11,location:"金陵",coordinates:[7,4],poet:"王士祯",dynasty:"清",poemTitle:"怀古（其15）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其15）】
王士祯 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:300,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"王安石",dynasty:"宋",poemTitle:"出塞（其15）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其15）】
王安石 · 宋代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"birds"},{id:301,locationId:17,location:"益州",coordinates:[-11,0],poet:"黄景仁",dynasty:"清",poemTitle:"枫桥夜泊（其16）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其16）】
黄景仁 · 清代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:302,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"郑板桥",dynasty:"清",poemTitle:"凉州词（其16）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其16）】
郑板桥 · 清代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:303,locationId:13,location:"幽州",coordinates:[0,9],poet:"龚自珍",dynasty:"清",poemTitle:"闺怨（其16）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其16）】
龚自珍 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:304,locationId:3,location:"长安",coordinates:[-8,6],poet:"贯云石",dynasty:"元",poemTitle:"山水（其16）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其16）】
贯云石 · 元代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:305,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"何景明",dynasty:"明",poemTitle:"行路难（其16）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其16）】
何景明 · 明代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:306,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"苏轼",dynasty:"宋",poemTitle:"怀古（其16）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其16）】
苏轼 · 宋代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:307,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"马致远",dynasty:"元",poemTitle:"思乡（其16）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其16）】
马致远 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:308,locationId:10,location:"杭州",coordinates:[9,-3],poet:"柳永",dynasty:"宋",poemTitle:"咏史（其16）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其16）】
柳永 · 宋代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"petals"},{id:309,locationId:17,location:"益州",coordinates:[-11,0],poet:"何景明",dynasty:"明",poemTitle:"送别（其16）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其16）】
何景明 · 明代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"petals"},{id:310,locationId:9,location:"扬州",coordinates:[8,2],poet:"黄景仁",dynasty:"清",poemTitle:"无题（其16）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其16）】
黄景仁 · 清代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:311,locationId:18,location:"江州",coordinates:[0,-3],poet:"范成大",dynasty:"宋",poemTitle:"田园（其16）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其16）】
范成大 · 宋代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:312,locationId:7,location:"成都",coordinates:[-12,1],poet:"吴伟业",dynasty:"清",poemTitle:"江雪（其16）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其16）】
吴伟业 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:313,locationId:18,location:"江州",coordinates:[0,-3],poet:"陈维崧",dynasty:"清",poemTitle:"边塞（其16）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其16）】
陈维崧 · 清代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:314,locationId:7,location:"成都",coordinates:[-12,1],poet:"柳宗元",dynasty:"唐",poemTitle:"夜雨寄北（其16）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其16）】
柳宗元 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:315,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"李清照",dynasty:"宋",poemTitle:"江雪（其16）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其16）】
李清照 · 宋代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:316,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"晏殊",dynasty:"宋",poemTitle:"行路难（其16）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其16）】
晏殊 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:317,locationId:8,location:"苏州",coordinates:[10,-1],poet:"关汉卿",dynasty:"元",poemTitle:"山水（其16）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其16）】
关汉卿 · 元代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:318,locationId:10,location:"杭州",coordinates:[9,-3],poet:"文徵明",dynasty:"明",poemTitle:"田园（其16）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其16）】
文徵明 · 明代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"petals"},{id:319,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"白朴",dynasty:"元",poemTitle:"无题（其16）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其16）】
白朴 · 元代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"birds"},{id:320,locationId:3,location:"长安",coordinates:[-8,6],poet:"黄庭坚",dynasty:"宋",poemTitle:"江雪（其16）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其16）】
黄庭坚 · 宋代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:321,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"文徵明",dynasty:"明",poemTitle:"边塞（其17）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其17）】
文徵明 · 明代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:322,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"关汉卿",dynasty:"元",poemTitle:"无题（其17）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其17）】
关汉卿 · 元代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:323,locationId:3,location:"长安",coordinates:[-8,6],poet:"温庭筠",dynasty:"唐",poemTitle:"咏史（其17）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其17）】
温庭筠 · 唐代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:324,locationId:13,location:"幽州",coordinates:[0,9],poet:"韦应物",dynasty:"唐",poemTitle:"送别（其17）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其17）】
韦应物 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:325,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"顾炎武",dynasty:"清",poemTitle:"怀古（其17）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其17）】
顾炎武 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:326,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"顾炎武",dynasty:"清",poemTitle:"春景（其17）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其17）】
顾炎武 · 清代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"ink"},{id:327,locationId:4,location:"西湖",coordinates:[9,-2],poet:"乔吉",dynasty:"元",poemTitle:"枫桥夜泊（其17）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其17）】
乔吉 · 元代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:328,locationId:9,location:"扬州",coordinates:[8,2],poet:"文徵明",dynasty:"明",poemTitle:"思乡（其17）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其17）】
文徵明 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:329,locationId:8,location:"苏州",coordinates:[10,-1],poet:"于谦",dynasty:"明",poemTitle:"登楼有感（其17）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其17）】
于谦 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:330,locationId:9,location:"扬州",coordinates:[8,2],poet:"黄景仁",dynasty:"清",poemTitle:"边塞（其17）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其17）】
黄景仁 · 清代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:331,locationId:18,location:"江州",coordinates:[0,-3],poet:"朱熹",dynasty:"宋",poemTitle:"望岳（其17）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其17）】
朱熹 · 宋代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:332,locationId:17,location:"益州",coordinates:[-11,0],poet:"韦应物",dynasty:"唐",poemTitle:"夜雨寄北（其17）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其17）】
韦应物 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:333,locationId:18,location:"江州",coordinates:[0,-3],poet:"陈维崧",dynasty:"清",poemTitle:"无题（其17）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其17）】
陈维崧 · 清代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"waterfall"},{id:334,locationId:9,location:"扬州",coordinates:[8,2],poet:"于谦",dynasty:"明",poemTitle:"望岳（其17）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其17）】
于谦 · 明代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:335,locationId:17,location:"益州",coordinates:[-11,0],poet:"吴伟业",dynasty:"清",poemTitle:"行路难（其17）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其17）】
吴伟业 · 清代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"petals"},{id:336,locationId:3,location:"长安",coordinates:[-8,6],poet:"刘禹锡",dynasty:"唐",poemTitle:"怀古（其17）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其17）】
刘禹锡 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:337,locationId:3,location:"长安",coordinates:[-8,6],poet:"陈维崧",dynasty:"清",poemTitle:"思乡（其17）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其17）】
陈维崧 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:338,locationId:8,location:"苏州",coordinates:[10,-1],poet:"吴文英",dynasty:"宋",poemTitle:"边塞（其17）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其17）】
吴文英 · 宋代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:339,locationId:18,location:"江州",coordinates:[0,-3],poet:"刘禹锡",dynasty:"唐",poemTitle:"夜雨寄北（其17）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其17）】
刘禹锡 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"waterfall"},{id:340,locationId:1,location:"庐山",coordinates:[-4,5],poet:"陈维崧",dynasty:"清",poemTitle:"登楼有感（其17）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其17）】
陈维崧 · 清代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:341,locationId:18,location:"江州",coordinates:[0,-3],poet:"柳宗元",dynasty:"唐",poemTitle:"山水（其18）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其18）】
柳宗元 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:342,locationId:11,location:"金陵",coordinates:[7,4],poet:"祝允明",dynasty:"明",poemTitle:"思乡（其18）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其18）】
祝允明 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:343,locationId:17,location:"益州",coordinates:[-11,0],poet:"何景明",dynasty:"明",poemTitle:"江雪（其18）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其18）】
何景明 · 明代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:344,locationId:13,location:"幽州",coordinates:[0,9],poet:"孟浩然",dynasty:"唐",poemTitle:"夜雨寄北（其18）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其18）】
孟浩然 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"waterfall"},{id:345,locationId:4,location:"西湖",coordinates:[9,-2],poet:"温庭筠",dynasty:"唐",poemTitle:"春景（其18）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其18）】
温庭筠 · 唐代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:346,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"文徵明",dynasty:"明",poemTitle:"出塞（其18）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其18）】
文徵明 · 明代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"ink"},{id:347,locationId:18,location:"江州",coordinates:[0,-3],poet:"于谦",dynasty:"明",poemTitle:"登楼有感（其18）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其18）】
于谦 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:348,locationId:17,location:"益州",coordinates:[-11,0],poet:"乔吉",dynasty:"元",poemTitle:"咏史（其18）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其18）】
乔吉 · 元代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"petals"},{id:349,locationId:11,location:"金陵",coordinates:[7,4],poet:"王实甫",dynasty:"元",poemTitle:"江雪（其18）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其18）】
王实甫 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:350,locationId:18,location:"江州",coordinates:[0,-3],poet:"钱谦益",dynasty:"清",poemTitle:"出塞（其18）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其18）】
钱谦益 · 清代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:351,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"乔吉",dynasty:"元",poemTitle:"田园（其18）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其18）】
乔吉 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:352,locationId:7,location:"成都",coordinates:[-12,1],poet:"杨慎",dynasty:"明",poemTitle:"秋兴（其18）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其18）】
杨慎 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"petals"},{id:353,locationId:1,location:"庐山",coordinates:[-4,5],poet:"李梦阳",dynasty:"明",poemTitle:"枫桥夜泊（其18）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其18）】
李梦阳 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"waterfall"},{id:354,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"元好问",dynasty:"元",poemTitle:"出塞（其18）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其18）】
元好问 · 元代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"birds"},{id:355,locationId:7,location:"成都",coordinates:[-12,1],poet:"马致远",dynasty:"元",poemTitle:"行路难（其18）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其18）】
马致远 · 元代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"petals"},{id:356,locationId:10,location:"杭州",coordinates:[9,-3],poet:"王之涣",dynasty:"唐",poemTitle:"田园（其18）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其18）】
王之涣 · 唐代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"petals"},{id:357,locationId:3,location:"长安",coordinates:[-8,6],poet:"岳飞",dynasty:"宋",poemTitle:"边塞（其18）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其18）】
岳飞 · 宋代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:358,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"高启",dynasty:"明",poemTitle:"望岳（其18）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其18）】
高启 · 明代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:359,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"元好问",dynasty:"元",poemTitle:"春景（其18）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其18）】
元好问 · 元代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"birds"},{id:360,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"韦应物",dynasty:"唐",poemTitle:"望岳（其18）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其18）】
韦应物 · 唐代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:361,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"吴伟业",dynasty:"清",poemTitle:"登楼有感（其19）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其19）】
吴伟业 · 清代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"ink"},{id:362,locationId:17,location:"益州",coordinates:[-11,0],poet:"黄庭坚",dynasty:"宋",poemTitle:"夜雨寄北（其19）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其19）】
黄庭坚 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:363,locationId:7,location:"成都",coordinates:[-12,1],poet:"韩愈",dynasty:"唐",poemTitle:"行路难（其19）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其19）】
韩愈 · 唐代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"petals"},{id:364,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"李梦阳",dynasty:"明",poemTitle:"凉州词（其19）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其19）】
李梦阳 · 明代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"waterfall"},{id:365,locationId:17,location:"益州",coordinates:[-11,0],poet:"陈维崧",dynasty:"清",poemTitle:"山水（其19）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其19）】
陈维崧 · 清代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"petals"},{id:366,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"温庭筠",dynasty:"唐",poemTitle:"山水（其19）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其19）】
温庭筠 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"birds"},{id:367,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"白朴",dynasty:"元",poemTitle:"田园（其19）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其19）】
白朴 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"birds"},{id:368,locationId:8,location:"苏州",coordinates:[10,-1],poet:"贯云石",dynasty:"元",poemTitle:"江雪（其19）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其19）】
贯云石 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:369,locationId:17,location:"益州",coordinates:[-11,0],poet:"郑板桥",dynasty:"清",poemTitle:"边塞（其19）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其19）】
郑板桥 · 清代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:370,locationId:18,location:"江州",coordinates:[0,-3],poet:"吴伟业",dynasty:"清",poemTitle:"怀古（其19）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其19）】
吴伟业 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"waterfall"},{id:371,locationId:9,location:"扬州",coordinates:[8,2],poet:"文天祥",dynasty:"宋",poemTitle:"凉州词（其19）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其19）】
文天祥 · 宋代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:372,locationId:3,location:"长安",coordinates:[-8,6],poet:"吴文英",dynasty:"宋",poemTitle:"枫桥夜泊（其19）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其19）】
吴文英 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:373,locationId:1,location:"庐山",coordinates:[-4,5],poet:"纳兰性德",dynasty:"清",poemTitle:"边塞（其19）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其19）】
纳兰性德 · 清代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:374,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"孟浩然",dynasty:"唐",poemTitle:"江雪（其19）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其19）】
孟浩然 · 唐代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:375,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"范仲淹",dynasty:"宋",poemTitle:"闺怨（其19）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其19）】
范仲淹 · 宋代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"ink"},{id:376,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"王实甫",dynasty:"元",poemTitle:"咏史（其19）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其19）】
王实甫 · 元代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"birds"},{id:377,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"王士祯",dynasty:"清",poemTitle:"枫桥夜泊（其19）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其19）】
王士祯 · 清代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"birds"},{id:378,locationId:11,location:"金陵",coordinates:[7,4],poet:"郑光祖",dynasty:"元",poemTitle:"田园（其19）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其19）】
郑光祖 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"birds"},{id:379,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"岳飞",dynasty:"宋",poemTitle:"饮酒（其19）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其19）】
岳飞 · 宋代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"birds"},{id:380,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"陈维崧",dynasty:"清",poemTitle:"田园（其19）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其19）】
陈维崧 · 清代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"ink"},{id:381,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"元稹",dynasty:"唐",poemTitle:"秋兴（其20）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其20）】
元稹 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:382,locationId:10,location:"杭州",coordinates:[9,-3],poet:"关汉卿",dynasty:"元",poemTitle:"秋兴（其20）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其20）】
关汉卿 · 元代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"petals"},{id:383,locationId:3,location:"长安",coordinates:[-8,6],poet:"杨万里",dynasty:"宋",poemTitle:"思乡（其20）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其20）】
杨万里 · 宋代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:384,locationId:4,location:"西湖",coordinates:[9,-2],poet:"李梦阳",dynasty:"明",poemTitle:"怀古（其20）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其20）】
李梦阳 · 明代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:385,locationId:4,location:"西湖",coordinates:[9,-2],poet:"王世贞",dynasty:"明",poemTitle:"行路难（其20）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其20）】
王世贞 · 明代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"petals"},{id:386,locationId:18,location:"江州",coordinates:[0,-3],poet:"黄景仁",dynasty:"清",poemTitle:"春景（其20）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其20）】
黄景仁 · 清代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"waterfall"},{id:387,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"杨万里",dynasty:"宋",poemTitle:"凉州词（其20）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其20）】
杨万里 · 宋代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"ink"},{id:388,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"晏几道",dynasty:"宋",poemTitle:"咏史（其20）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其20）】
晏几道 · 宋代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:389,locationId:9,location:"扬州",coordinates:[8,2],poet:"张养浩",dynasty:"元",poemTitle:"田园（其20）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其20）】
张养浩 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"ink"},{id:390,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"李梦阳",dynasty:"明",poemTitle:"饮酒（其20）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其20）】
李梦阳 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:391,locationId:10,location:"杭州",coordinates:[9,-3],poet:"何景明",dynasty:"明",poemTitle:"边塞（其20）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其20）】
何景明 · 明代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:392,locationId:8,location:"苏州",coordinates:[10,-1],poet:"元好问",dynasty:"元",poemTitle:"春景（其20）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其20）】
元好问 · 元代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:393,locationId:18,location:"江州",coordinates:[0,-3],poet:"杜牧",dynasty:"唐",poemTitle:"枫桥夜泊（其20）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其20）】
杜牧 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"waterfall"},{id:394,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"王实甫",dynasty:"元",poemTitle:"出塞（其20）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其20）】
王实甫 · 元代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"birds"},{id:395,locationId:1,location:"庐山",coordinates:[-4,5],poet:"钱谦益",dynasty:"清",poemTitle:"边塞（其20）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其20）】
钱谦益 · 清代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:396,locationId:17,location:"益州",coordinates:[-11,0],poet:"王世贞",dynasty:"明",poemTitle:"夜雨寄北（其20）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其20）】
王世贞 · 明代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"petals"},{id:397,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"文徵明",dynasty:"明",poemTitle:"登楼有感（其20）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其20）】
文徵明 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:398,locationId:1,location:"庐山",coordinates:[-4,5],poet:"白居易",dynasty:"唐",poemTitle:"春景（其20）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其20）】
白居易 · 唐代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"waterfall"},{id:399,locationId:7,location:"成都",coordinates:[-12,1],poet:"杨慎",dynasty:"明",poemTitle:"饮酒（其20）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其20）】
杨慎 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"petals"},{id:400,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"王维",dynasty:"唐",poemTitle:"秋兴（其20）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其20）】
王维 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:401,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"袁凯",dynasty:"明",poemTitle:"送别（其21）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其21）】
袁凯 · 明代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:402,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"郑光祖",dynasty:"元",poemTitle:"送别（其21）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其21）】
郑光祖 · 元代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:403,locationId:13,location:"幽州",coordinates:[0,9],poet:"唐寅",dynasty:"明",poemTitle:"凉州词（其21）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其21）】
唐寅 · 明代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"waterfall"},{id:404,locationId:13,location:"幽州",coordinates:[0,9],poet:"王实甫",dynasty:"元",poemTitle:"田园（其21）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其21）】
王实甫 · 元代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:405,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"王士祯",dynasty:"清",poemTitle:"秋兴（其21）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其21）】
王士祯 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:406,locationId:8,location:"苏州",coordinates:[10,-1],poet:"李贺",dynasty:"唐",poemTitle:"登楼有感（其21）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其21）】
李贺 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:407,locationId:7,location:"成都",coordinates:[-12,1],poet:"吴伟业",dynasty:"清",poemTitle:"登楼有感（其21）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其21）】
吴伟业 · 清代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:408,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"文天祥",dynasty:"宋",poemTitle:"夜雨寄北（其21）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其21）】
文天祥 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:409,locationId:18,location:"江州",coordinates:[0,-3],poet:"贯云石",dynasty:"元",poemTitle:"边塞（其21）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其21）】
贯云石 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"waterfall"},{id:410,locationId:18,location:"江州",coordinates:[0,-3],poet:"龚自珍",dynasty:"清",poemTitle:"田园（其21）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其21）】
龚自珍 · 清代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:411,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"周邦彦",dynasty:"宋",poemTitle:"山水（其21）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其21）】
周邦彦 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:412,locationId:8,location:"苏州",coordinates:[10,-1],poet:"郑光祖",dynasty:"元",poemTitle:"枫桥夜泊（其21）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其21）】
郑光祖 · 元代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:413,locationId:18,location:"江州",coordinates:[0,-3],poet:"关汉卿",dynasty:"元",poemTitle:"春景（其21）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其21）】
关汉卿 · 元代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"waterfall"},{id:414,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"杜甫",dynasty:"唐",poemTitle:"咏史（其21）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其21）】
杜甫 · 唐代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"birds"},{id:415,locationId:17,location:"益州",coordinates:[-11,0],poet:"范仲淹",dynasty:"宋",poemTitle:"思乡（其21）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其21）】
范仲淹 · 宋代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:416,locationId:11,location:"金陵",coordinates:[7,4],poet:"郑光祖",dynasty:"元",poemTitle:"边塞（其21）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其21）】
郑光祖 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"birds"},{id:417,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"岳飞",dynasty:"宋",poemTitle:"出塞（其21）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其21）】
岳飞 · 宋代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"birds"},{id:418,locationId:13,location:"幽州",coordinates:[0,9],poet:"顾炎武",dynasty:"清",poemTitle:"凉州词（其21）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其21）】
顾炎武 · 清代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"waterfall"},{id:419,locationId:18,location:"江州",coordinates:[0,-3],poet:"何景明",dynasty:"明",poemTitle:"出塞（其21）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其21）】
何景明 · 明代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:420,locationId:9,location:"扬州",coordinates:[8,2],poet:"李白",dynasty:"唐",poemTitle:"行路难（其21）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其21）】
李白 · 唐代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:421,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"王昌龄",dynasty:"唐",poemTitle:"山水（其22）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其22）】
王昌龄 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:422,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"元好问",dynasty:"元",poemTitle:"思乡（其22）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其22）】
元好问 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"waterfall"},{id:423,locationId:9,location:"扬州",coordinates:[8,2],poet:"王维",dynasty:"唐",poemTitle:"夜雨寄北（其22）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其22）】
王维 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:424,locationId:3,location:"长安",coordinates:[-8,6],poet:"张养浩",dynasty:"元",poemTitle:"无题（其22）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其22）】
张养浩 · 元代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:425,locationId:11,location:"金陵",coordinates:[7,4],poet:"陆游",dynasty:"宋",poemTitle:"田园（其22）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其22）】
陆游 · 宋代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"birds"},{id:426,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"徐再思",dynasty:"元",poemTitle:"江雪（其22）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其22）】
徐再思 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:427,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"文徵明",dynasty:"明",poemTitle:"登楼有感（其22）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其22）】
文徵明 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:428,locationId:17,location:"益州",coordinates:[-11,0],poet:"郑光祖",dynasty:"元",poemTitle:"枫桥夜泊（其22）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其22）】
郑光祖 · 元代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:429,locationId:17,location:"益州",coordinates:[-11,0],poet:"郑光祖",dynasty:"元",poemTitle:"春景（其22）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其22）】
郑光祖 · 元代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:430,locationId:13,location:"幽州",coordinates:[0,9],poet:"李白",dynasty:"唐",poemTitle:"闺怨（其22）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其22）】
李白 · 唐代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:431,locationId:17,location:"益州",coordinates:[-11,0],poet:"乔吉",dynasty:"元",poemTitle:"思乡（其22）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其22）】
乔吉 · 元代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"petals"},{id:432,locationId:8,location:"苏州",coordinates:[10,-1],poet:"王世贞",dynasty:"明",poemTitle:"闺怨（其22）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其22）】
王世贞 · 明代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"petals"},{id:433,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"贾岛",dynasty:"唐",poemTitle:"秋兴（其22）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其22）】
贾岛 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:434,locationId:18,location:"江州",coordinates:[0,-3],poet:"马致远",dynasty:"元",poemTitle:"行路难（其22）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其22）】
马致远 · 元代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"waterfall"},{id:435,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"元好问",dynasty:"元",poemTitle:"饮酒（其22）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其22）】
元好问 · 元代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"birds"},{id:436,locationId:11,location:"金陵",coordinates:[7,4],poet:"姜夔",dynasty:"宋",poemTitle:"送别（其22）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其22）】
姜夔 · 宋代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"birds"},{id:437,locationId:11,location:"金陵",coordinates:[7,4],poet:"陈维崧",dynasty:"清",poemTitle:"出塞（其22）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其22）】
陈维崧 · 清代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"birds"},{id:438,locationId:10,location:"杭州",coordinates:[9,-3],poet:"贯云石",dynasty:"元",poemTitle:"怀古（其22）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其22）】
贯云石 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:439,locationId:3,location:"长安",coordinates:[-8,6],poet:"何景明",dynasty:"明",poemTitle:"登楼有感（其22）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其22）】
何景明 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"ink"},{id:440,locationId:3,location:"长安",coordinates:[-8,6],poet:"王世贞",dynasty:"明",poemTitle:"江雪（其22）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其22）】
王世贞 · 明代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:441,locationId:11,location:"金陵",coordinates:[7,4],poet:"吴伟业",dynasty:"清",poemTitle:"望岳（其23）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其23）】
吴伟业 · 清代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"birds"},{id:442,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"晏几道",dynasty:"宋",poemTitle:"山水（其23）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其23）】
晏几道 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:443,locationId:18,location:"江州",coordinates:[0,-3],poet:"乔吉",dynasty:"元",poemTitle:"咏史（其23）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其23）】
乔吉 · 元代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:444,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"高启",dynasty:"明",poemTitle:"无题（其23）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其23）】
高启 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:445,locationId:3,location:"长安",coordinates:[-8,6],poet:"黄景仁",dynasty:"清",poemTitle:"枫桥夜泊（其23）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其23）】
黄景仁 · 清代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:446,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"李商隐",dynasty:"唐",poemTitle:"江雪（其23）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其23）】
李商隐 · 唐代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:447,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"唐寅",dynasty:"明",poemTitle:"登楼有感（其23）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其23）】
唐寅 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:448,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"于谦",dynasty:"明",poemTitle:"无题（其23）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其23）】
于谦 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"waterfall"},{id:449,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"关汉卿",dynasty:"元",poemTitle:"秋兴（其23）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其23）】
关汉卿 · 元代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:450,locationId:1,location:"庐山",coordinates:[-4,5],poet:"何景明",dynasty:"明",poemTitle:"秋兴（其23）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其23）】
何景明 · 明代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"waterfall"},{id:451,locationId:18,location:"江州",coordinates:[0,-3],poet:"元好问",dynasty:"元",poemTitle:"饮酒（其23）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其23）】
元好问 · 元代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:452,locationId:4,location:"西湖",coordinates:[9,-2],poet:"文天祥",dynasty:"宋",poemTitle:"春景（其23）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其23）】
文天祥 · 宋代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:453,locationId:17,location:"益州",coordinates:[-11,0],poet:"袁凯",dynasty:"明",poemTitle:"枫桥夜泊（其23）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其23）】
袁凯 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:454,locationId:9,location:"扬州",coordinates:[8,2],poet:"元好问",dynasty:"元",poemTitle:"登楼有感（其23）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其23）】
元好问 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"ink"},{id:455,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"龚自珍",dynasty:"清",poemTitle:"夜雨寄北（其23）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其23）】
龚自珍 · 清代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"birds"},{id:456,locationId:11,location:"金陵",coordinates:[7,4],poet:"祝允明",dynasty:"明",poemTitle:"山水（其23）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其23）】
祝允明 · 明代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"birds"},{id:457,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"黄景仁",dynasty:"清",poemTitle:"凉州词（其23）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其23）】
黄景仁 · 清代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"waterfall"},{id:458,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"欧阳修",dynasty:"宋",poemTitle:"登楼有感（其23）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其23）】
欧阳修 · 宋代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:459,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"李梦阳",dynasty:"明",poemTitle:"枫桥夜泊（其23）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其23）】
李梦阳 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"birds"},{id:460,locationId:7,location:"成都",coordinates:[-12,1],poet:"乔吉",dynasty:"元",poemTitle:"登楼有感（其23）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其23）】
乔吉 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:461,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"陈维崧",dynasty:"清",poemTitle:"怀古（其24）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其24）】
陈维崧 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:462,locationId:13,location:"幽州",coordinates:[0,9],poet:"何景明",dynasty:"明",poemTitle:"行路难（其24）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其24）】
何景明 · 明代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"waterfall"},{id:463,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"袁枚",dynasty:"清",poemTitle:"行路难（其24）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其24）】
袁枚 · 清代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"waterfall"},{id:464,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"徐再思",dynasty:"元",poemTitle:"怀古（其24）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其24）】
徐再思 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:465,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"孟郊",dynasty:"唐",poemTitle:"山水（其24）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其24）】
孟郊 · 唐代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:466,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"龚自珍",dynasty:"清",poemTitle:"咏史（其24）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其24）】
龚自珍 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:467,locationId:4,location:"西湖",coordinates:[9,-2],poet:"晏几道",dynasty:"宋",poemTitle:"枫桥夜泊（其24）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其24）】
晏几道 · 宋代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"petals"},{id:468,locationId:13,location:"幽州",coordinates:[0,9],poet:"贯云石",dynasty:"元",poemTitle:"饮酒（其24）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其24）】
贯云石 · 元代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:469,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"陆游",dynasty:"宋",poemTitle:"凉州词（其24）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其24）】
陆游 · 宋代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"birds"},{id:470,locationId:7,location:"成都",coordinates:[-12,1],poet:"吴伟业",dynasty:"清",poemTitle:"江雪（其24）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其24）】
吴伟业 · 清代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:471,locationId:11,location:"金陵",coordinates:[7,4],poet:"祝允明",dynasty:"明",poemTitle:"闺怨（其24）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其24）】
祝允明 · 明代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"birds"},{id:472,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"李梦阳",dynasty:"明",poemTitle:"饮酒（其24）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其24）】
李梦阳 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"birds"},{id:473,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"乔吉",dynasty:"元",poemTitle:"行路难（其24）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其24）】
乔吉 · 元代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:474,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"马致远",dynasty:"元",poemTitle:"山水（其24）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其24）】
马致远 · 元代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"birds"},{id:475,locationId:18,location:"江州",coordinates:[0,-3],poet:"元好问",dynasty:"元",poemTitle:"登楼有感（其24）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其24）】
元好问 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:476,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"王世贞",dynasty:"明",poemTitle:"登楼有感（其24）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其24）】
王世贞 · 明代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"waterfall"},{id:477,locationId:10,location:"杭州",coordinates:[9,-3],poet:"贾岛",dynasty:"唐",poemTitle:"出塞（其24）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其24）】
贾岛 · 唐代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"petals"},{id:478,locationId:7,location:"成都",coordinates:[-12,1],poet:"顾炎武",dynasty:"清",poemTitle:"咏史（其24）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其24）】
顾炎武 · 清代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"petals"},{id:479,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"钱谦益",dynasty:"清",poemTitle:"行路难（其24）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其24）】
钱谦益 · 清代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"ink"},{id:480,locationId:11,location:"金陵",coordinates:[7,4],poet:"郑板桥",dynasty:"清",poemTitle:"登楼有感（其24）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其24）】
郑板桥 · 清代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"birds"},{id:481,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"文徵明",dynasty:"明",poemTitle:"望岳（其25）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其25）】
文徵明 · 明代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"ink"},{id:482,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"文天祥",dynasty:"宋",poemTitle:"秋兴（其25）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其25）】
文天祥 · 宋代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"ink"},{id:483,locationId:11,location:"金陵",coordinates:[7,4],poet:"顾炎武",dynasty:"清",poemTitle:"闺怨（其25）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其25）】
顾炎武 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"birds"},{id:484,locationId:16,location:"邯郸",coordinates:[-3,7],poet:"王昌龄",dynasty:"唐",poemTitle:"咏史（其25）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其25）】
王昌龄 · 唐代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"birds"},{id:485,locationId:17,location:"益州",coordinates:[-11,0],poet:"杜甫",dynasty:"唐",poemTitle:"登楼有感（其25）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其25）】
杜甫 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:486,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"杜牧",dynasty:"唐",poemTitle:"送别（其25）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其25）】
杜牧 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"birds"},{id:487,locationId:8,location:"苏州",coordinates:[10,-1],poet:"王士祯",dynasty:"清",poemTitle:"春景（其25）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其25）】
王士祯 · 清代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:488,locationId:13,location:"幽州",coordinates:[0,9],poet:"姜夔",dynasty:"宋",poemTitle:"江雪（其25）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其25）】
姜夔 · 宋代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"waterfall"},{id:489,locationId:3,location:"长安",coordinates:[-8,6],poet:"郑光祖",dynasty:"元",poemTitle:"江雪（其25）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其25）】
郑光祖 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:490,locationId:17,location:"益州",coordinates:[-11,0],poet:"徐再思",dynasty:"元",poemTitle:"江雪（其25）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其25）】
徐再思 · 元代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:491,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"孟浩然",dynasty:"唐",poemTitle:"江雪（其25）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其25）】
孟浩然 · 唐代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"birds"},{id:492,locationId:7,location:"成都",coordinates:[-12,1],poet:"姜夔",dynasty:"宋",poemTitle:"凉州词（其25）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其25）】
姜夔 · 宋代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:493,locationId:17,location:"益州",coordinates:[-11,0],poet:"岑参",dynasty:"唐",poemTitle:"江雪（其25）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其25）】
岑参 · 唐代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:494,locationId:9,location:"扬州",coordinates:[8,2],poet:"袁枚",dynasty:"清",poemTitle:"怀古（其25）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其25）】
袁枚 · 清代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"ink"},{id:495,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"徐再思",dynasty:"元",poemTitle:"望岳（其25）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其25）】
徐再思 · 元代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:496,locationId:8,location:"苏州",coordinates:[10,-1],poet:"白朴",dynasty:"元",poemTitle:"边塞（其25）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其25）】
白朴 · 元代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"petals"},{id:497,locationId:13,location:"幽州",coordinates:[0,9],poet:"李商隐",dynasty:"唐",poemTitle:"咏史（其25）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其25）】
李商隐 · 唐代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"waterfall"},{id:498,locationId:13,location:"幽州",coordinates:[0,9],poet:"于谦",dynasty:"明",poemTitle:"饮酒（其25）",famousLine:"人生得意须尽欢，莫使金樽空对月",fullText:`【饮酒（其25）】
于谦 · 明代

君不见黄河之水天上来，奔流到海不复回。
君不见高堂明镜悲白发，朝如青丝暮成雪。
人生得意须尽欢，莫使金樽空对月。
天生我材必有用，千金散尽还复来。`,effectType:"waterfall"},{id:499,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"王维",dynasty:"唐",poemTitle:"怀古（其25）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其25）】
王维 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"birds"},{id:500,locationId:13,location:"幽州",coordinates:[0,9],poet:"王士祯",dynasty:"清",poemTitle:"山水（其25）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其25）】
王士祯 · 清代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"waterfall"},{id:501,locationId:3,location:"长安",coordinates:[-8,6],poet:"王世贞",dynasty:"明",poemTitle:"枫桥夜泊（其26）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其26）】
王世贞 · 明代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:502,locationId:18,location:"江州",coordinates:[0,-3],poet:"于谦",dynasty:"明",poemTitle:"无题（其26）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其26）】
于谦 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"waterfall"},{id:503,locationId:17,location:"益州",coordinates:[-11,0],poet:"李商隐",dynasty:"唐",poemTitle:"怀古（其26）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其26）】
李商隐 · 唐代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"petals"},{id:504,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"刘禹锡",dynasty:"唐",poemTitle:"闺怨（其26）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其26）】
刘禹锡 · 唐代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:505,locationId:8,location:"苏州",coordinates:[10,-1],poet:"李白",dynasty:"唐",poemTitle:"田园（其26）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其26）】
李白 · 唐代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"petals"},{id:506,locationId:9,location:"扬州",coordinates:[8,2],poet:"黄庭坚",dynasty:"宋",poemTitle:"咏史（其26）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其26）】
黄庭坚 · 宋代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"ink"},{id:507,locationId:8,location:"苏州",coordinates:[10,-1],poet:"辛弃疾",dynasty:"宋",poemTitle:"咏史（其26）",famousLine:"东风不与周郎便，铜雀春深锁二乔",fullText:`【咏史（其26）】
辛弃疾 · 宋代

折戟沉沙铁未销，自将磨洗认前朝。
东风不与周郎便，铜雀春深锁二乔。
朱雀桥边野草花，乌衣巷口夕阳斜。
旧时王谢堂前燕，飞入寻常百姓家。`,effectType:"petals"},{id:508,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"乔吉",dynasty:"元",poemTitle:"送别（其26）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其26）】
乔吉 · 元代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"ink"},{id:509,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"姜夔",dynasty:"宋",poemTitle:"闺怨（其26）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其26）】
姜夔 · 宋代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"ink"},{id:510,locationId:9,location:"扬州",coordinates:[8,2],poet:"柳永",dynasty:"宋",poemTitle:"山水（其26）",famousLine:"明月松间照，清泉石上流",fullText:`【山水（其26）】
柳永 · 宋代

空山新雨后，天气晚来秋。
明月松间照，清泉石上流。
竹喧归浣女，莲动下渔舟。
随意春芳歇，王孙自可留。`,effectType:"ink"},{id:511,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"顾炎武",dynasty:"清",poemTitle:"枫桥夜泊（其26）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其26）】
顾炎武 · 清代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:512,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"顾炎武",dynasty:"清",poemTitle:"思乡（其26）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其26）】
顾炎武 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"waterfall"},{id:513,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"李白",dynasty:"唐",poemTitle:"夜雨寄北（其26）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其26）】
李白 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:514,locationId:1,location:"庐山",coordinates:[-4,5],poet:"杨慎",dynasty:"明",poemTitle:"望岳（其26）",famousLine:"会当凌绝顶，一览众山小",fullText:`【望岳（其26）】
杨慎 · 明代

岱宗夫如何？齐鲁青未了。
造化钟神秀，阴阳割昏晓。
荡胸生曾云，决眦入归鸟。
会当凌绝顶，一览众山小。`,effectType:"waterfall"},{id:515,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"范成大",dynasty:"宋",poemTitle:"出塞（其26）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其26）】
范成大 · 宋代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"ink"},{id:516,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"元稹",dynasty:"唐",poemTitle:"边塞（其26）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其26）】
元稹 · 唐代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"birds"},{id:517,locationId:13,location:"幽州",coordinates:[0,9],poet:"黄庭坚",dynasty:"宋",poemTitle:"行路难（其26）",famousLine:"长风破浪会有时，直挂云帆济沧海",fullText:`【行路难（其26）】
黄庭坚 · 宋代

金樽清酒斗十千，玉盘珍羞直万钱。
停杯投箸不能食，拔剑四顾心茫然。
欲渡黄河冰塞川，将登太行雪满山。
长风破浪会有时，直挂云帆济沧海。`,effectType:"waterfall"},{id:518,locationId:18,location:"江州",coordinates:[0,-3],poet:"顾炎武",dynasty:"清",poemTitle:"闺怨（其26）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其26）】
顾炎武 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"waterfall"},{id:519,locationId:10,location:"杭州",coordinates:[9,-3],poet:"徐再思",dynasty:"元",poemTitle:"登楼有感（其26）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其26）】
徐再思 · 元代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"petals"},{id:520,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"袁枚",dynasty:"清",poemTitle:"闺怨（其26）",famousLine:"忽见陌头杨柳色，悔教夫婿觅封侯",fullText:`【闺怨（其26）】
袁枚 · 清代

闺中少妇不知愁，春日凝妆上翠楼。
忽见陌头杨柳色，悔教夫婿觅封侯。
寒蝉凄切，对长亭晚，骤雨初歇。
都门帐饮无绪，留恋处，兰舟催发。`,effectType:"birds"},{id:521,locationId:7,location:"成都",coordinates:[-12,1],poet:"杜甫",dynasty:"唐",poemTitle:"凉州词（其27）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其27）】
杜甫 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"petals"},{id:522,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"高启",dynasty:"明",poemTitle:"思乡（其27）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其27）】
高启 · 明代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"birds"},{id:523,locationId:17,location:"益州",coordinates:[-11,0],poet:"祝允明",dynasty:"明",poemTitle:"春景（其27）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其27）】
祝允明 · 明代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"petals"},{id:524,locationId:10,location:"杭州",coordinates:[9,-3],poet:"高启",dynasty:"明",poemTitle:"江雪（其27）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其27）】
高启 · 明代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"petals"},{id:525,locationId:17,location:"益州",coordinates:[-11,0],poet:"李白",dynasty:"唐",poemTitle:"秋兴（其27）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其27）】
李白 · 唐代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"petals"},{id:526,locationId:13,location:"幽州",coordinates:[0,9],poet:"贾岛",dynasty:"唐",poemTitle:"春景（其27）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其27）】
贾岛 · 唐代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"waterfall"},{id:527,locationId:6,location:"滕王阁",coordinates:[2,-6],poet:"李商隐",dynasty:"唐",poemTitle:"凉州词（其27）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其27）】
李商隐 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"birds"},{id:528,locationId:4,location:"西湖",coordinates:[9,-2],poet:"元好问",dynasty:"元",poemTitle:"送别（其27）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其27）】
元好问 · 元代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"petals"},{id:529,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"岑参",dynasty:"唐",poemTitle:"凉州词（其27）",famousLine:"羌笛何须怨杨柳，春风不度玉门关",fullText:`【凉州词（其27）】
岑参 · 唐代

黄河远上白云间，一片孤城万仞山。
羌笛何须怨杨柳，春风不度玉门关。
葡萄美酒夜光杯，欲饮琵琶马上催。
醉卧沙场君莫笑，古来征战几人回。`,effectType:"birds"},{id:530,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"温庭筠",dynasty:"唐",poemTitle:"枫桥夜泊（其27）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其27）】
温庭筠 · 唐代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"waterfall"},{id:531,locationId:3,location:"长安",coordinates:[-8,6],poet:"晏殊",dynasty:"宋",poemTitle:"江雪（其27）",famousLine:"孤舟蓑笠翁，独钓寒江雪",fullText:`【江雪（其27）】
晏殊 · 宋代

千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
月黑雁飞高，单于夜遁逃。
欲将轻骑逐，大雪满弓刀。`,effectType:"ink"},{id:532,locationId:1,location:"庐山",coordinates:[-4,5],poet:"高适",dynasty:"唐",poemTitle:"田园（其27）",famousLine:"采菊东篱下，悠然见南山",fullText:`【田园（其27）】
高适 · 唐代

结庐在人境，而无车马喧。
问君何能尔？心远地自偏。
采菊东篱下，悠然见南山。
山气日夕佳，飞鸟相与还。`,effectType:"waterfall"},{id:533,locationId:18,location:"江州",coordinates:[0,-3],poet:"元好问",dynasty:"元",poemTitle:"枫桥夜泊（其27）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其27）】
元好问 · 元代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"waterfall"},{id:534,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"郑光祖",dynasty:"元",poemTitle:"春景（其27）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其27）】
郑光祖 · 元代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"ink"},{id:535,locationId:9,location:"扬州",coordinates:[8,2],poet:"李清照",dynasty:"宋",poemTitle:"夜雨寄北（其27）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其27）】
李清照 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:536,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"李商隐",dynasty:"唐",poemTitle:"夜雨寄北（其27）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其27）】
李商隐 · 唐代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:537,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"张养浩",dynasty:"元",poemTitle:"送别（其27）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其27）】
张养浩 · 元代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"ink"},{id:538,locationId:18,location:"江州",coordinates:[0,-3],poet:"杜甫",dynasty:"唐",poemTitle:"送别（其27）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其27）】
杜甫 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:539,locationId:14,location:"洛阳",coordinates:[-5,4],poet:"钱谦益",dynasty:"清",poemTitle:"枫桥夜泊（其27）",famousLine:"姑苏城外寒山寺，夜半钟声到客船",fullText:`【枫桥夜泊（其27）】
钱谦益 · 清代

月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
日暮乡关何处是，烟波江上使人愁。
正是江南好风景，落花时节又逢君。`,effectType:"ink"},{id:540,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"唐寅",dynasty:"明",poemTitle:"边塞（其27）",famousLine:"黄沙百战穿金甲，不破楼兰终不还",fullText:`【边塞（其27）】
唐寅 · 明代

青海长云暗雪山，孤城遥望玉门关。
黄沙百战穿金甲，不破楼兰终不还。
大漠孤烟直，长河落日圆。
萧关逢候骑，都护在燕然。`,effectType:"ink"},{id:541,locationId:11,location:"金陵",coordinates:[7,4],poet:"袁枚",dynasty:"清",poemTitle:"秋兴（其28）",famousLine:"自古逢秋悲寂寥，我言秋日胜春朝",fullText:`【秋兴（其28）】
袁枚 · 清代

自古逢秋悲寂寥，我言秋日胜春朝。
晴空一鹤排云上，便引诗情到碧霄。
银烛秋光冷画屏，轻罗小扇扑流萤。
天阶夜色凉如水，卧看牵牛织女星。`,effectType:"birds"},{id:542,locationId:18,location:"江州",coordinates:[0,-3],poet:"元好问",dynasty:"元",poemTitle:"出塞（其28）",famousLine:"但使龙城飞将在，不教胡马度阴山",fullText:`【出塞（其28）】
元好问 · 元代

秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
骝马新跨白玉鞍，战罢沙场月色寒。
城头铁鼓声犹震，匣里金刀血未干。`,effectType:"waterfall"},{id:543,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"文天祥",dynasty:"宋",poemTitle:"夜雨寄北（其28）",famousLine:"何当共剪西窗烛，却话巴山夜雨时",fullText:`【夜雨寄北（其28）】
文天祥 · 宋代

君问归期未有期，巴山夜雨涨秋池。
何当共剪西窗烛，却话巴山夜雨时。
独在异乡为异客，每逢佳节倍思亲。
遥知兄弟登高处，遍插茱萸少一人。`,effectType:"ink"},{id:544,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"元稹",dynasty:"唐",poemTitle:"登楼有感（其28）",famousLine:"欲穷千里目，更上一层楼",fullText:`【登楼有感（其28）】
元稹 · 唐代

高楼百余尺，直上几千寻。
凭轩望千里，山河入半岑。
白日依山尽，黄河入海流。
欲穷千里目，更上一层楼。`,effectType:"ink"},{id:545,locationId:1,location:"庐山",coordinates:[-4,5],poet:"乔吉",dynasty:"元",poemTitle:"怀古（其28）",famousLine:"大江东去，浪淘尽千古风流人物",fullText:`【怀古（其28）】
乔吉 · 元代

大江东去，浪淘尽，千古风流人物。
故垒西边，人道是，三国周郎赤壁。
乱石穿空，惊涛拍岸，卷起千堆雪。
江山如画，一时多少豪杰。`,effectType:"waterfall"},{id:546,locationId:2,location:"黄鹤楼",coordinates:[-1,0],poet:"岑参",dynasty:"唐",poemTitle:"春景（其28）",famousLine:"春风又绿江南岸，明月何时照我还",fullText:`【春景（其28）】
岑参 · 唐代

京口瓜洲一水间，钟山只隔数重山。
春风又绿江南岸，明月何时照我还。
千里莺啼绿映红，水村山郭酒旗风。
南朝四百八十寺，多少楼台烟雨中。`,effectType:"birds"},{id:547,locationId:15,location:"咸阳",coordinates:[-7,5],poet:"钱谦益",dynasty:"清",poemTitle:"思乡（其28）",famousLine:"举头望明月，低头思故乡",fullText:`【思乡（其28）】
钱谦益 · 清代

床前明月光，疑是地上霜。
举头望明月，低头思故乡。
露从今夜白，月是故乡明。
何日平胡虏，良人罢远征。`,effectType:"ink"},{id:548,locationId:5,location:"岳阳楼",coordinates:[-2,-4],poet:"岑参",dynasty:"唐",poemTitle:"送别（其28）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其28）】
岑参 · 唐代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"waterfall"},{id:549,locationId:12,location:"荆州",coordinates:[-3,-2],poet:"李梦阳",dynasty:"明",poemTitle:"无题（其28）",famousLine:"春蚕到死丝方尽，蜡炬成灰泪始干",fullText:`【无题（其28）】
李梦阳 · 明代

相见时难别亦难，东风无力百花残。
春蚕到死丝方尽，蜡炬成灰泪始干。
晓镜但愁云鬓改，夜吟应觉月光寒。
蓬山此去无多路，青鸟殷勤为探看。`,effectType:"ink"},{id:550,locationId:3,location:"长安",coordinates:[-8,6],poet:"唐寅",dynasty:"明",poemTitle:"送别（其28）",famousLine:"海内存知己，天涯若比邻",fullText:`【送别（其28）】
唐寅 · 明代

城阙辅三秦，风烟望五津。
与君离别意，同是宦游人。
海内存知己，天涯若比邻。
无为在歧路，儿女共沾巾。`,effectType:"ink"}],Gm={class:"search-panel ui-overlay"},Vm={class:"search-box"},Wm={key:0,class:"search-results"},Xm={class:"result-category"},qm=["onClick"],Ym={class:"result-name"},jm={class:"result-count"},$m={class:"result-category"},Km={class:"result-name"},Zm={class:"result-category"},Jm=["onClick"],Qm={class:"poem-result-title"},eg={class:"poem-result-meta"},tg={key:1,class:"no-results"},ng={__name:"SearchPanel",emits:["select-location"],setup(n){const e=Wo(""),t=Wo([]),i=()=>{if(!e.value.trim()){t.value=[];return}e.value.toLowerCase(),t.value=Zo.filter(u=>u.location.includes(e.value)||u.poet.includes(e.value)||u.poemTitle.includes(e.value)||u.famousLine.includes(e.value))},o=()=>{e.value="",t.value=[]},s=Ko(()=>{const u=new Set;return t.value.filter(d=>u.has(d.locationId)?!1:(u.add(d.locationId),!0)).map(d=>({id:d.locationId,name:d.location,position:d.coordinates}))}),a=Ko(()=>{const u=new Set;return t.value.filter(d=>u.has(d.poet)?!1:(u.add(d.poet),!0)).map(d=>d.poet)}),r=Ko(()=>t.value.slice(0,10)),l=u=>Zo.filter(d=>d.locationId===u).length,c=u=>{o();const d=Zo.find(p=>p.locationId===u.id);d&&(u.effectType=d.effectType),emit("select-location",u)},f=u=>{o(),emit("select-location",{id:u.locationId,name:u.location,position:u.coordinates,effectType:u.effectType})};return(u,d)=>(mt(),xt("div",Gm,[je("div",Vm,[d[1]||(d[1]=je("span",{class:"search-icon"},"🔍",-1)),op(je("input",{type:"text","onUpdate:modelValue":d[0]||(d[0]=p=>e.value=p),placeholder:"搜索地点、诗人、诗词名...",onInput:i},null,544),[[Pm,e.value]]),e.value?(mt(),xt("button",{key:0,class:"clear-btn",onClick:o},"×")):$o("",!0)]),t.value.length>0?(mt(),xt("div",Wm,[je("div",Xm,[d[2]||(d[2]=je("h4",null,"📍 地点",-1)),(mt(!0),xt(Ht,null,go(s.value,p=>(mt(),xt("div",{key:p.id,class:"result-item",onClick:_=>c(p)},[je("span",Ym,Ft(p.name),1),je("span",jm,Ft(l(p.id))+" 首诗词",1)],8,qm))),128))]),je("div",$m,[d[3]||(d[3]=je("h4",null,"👤 诗人",-1)),(mt(!0),xt(Ht,null,go(a.value,p=>(mt(),xt("div",{key:p,class:"result-item"},[je("span",Km,Ft(p),1)]))),128))]),je("div",Zm,[d[4]||(d[4]=je("h4",null,"📜 诗词",-1)),(mt(!0),xt(Ht,null,go(r.value,p=>(mt(),xt("div",{key:p.id,class:"result-item poem-item",onClick:_=>f(p)},[je("div",null,[je("div",Qm,Ft(p.poemTitle),1),je("div",eg,Ft(p.poet)+" · "+Ft(p.location),1)])],8,Jm))),128))])])):$o("",!0),e.value&&t.value.length===0?(mt(),xt("div",tg," 未找到相关结果 ")):$o("",!0)]))}},ig=Al(ng,[["__scopeId","data-v-19c59d03"]]),og={class:"info-panel ui-overlay"},sg={class:"panel-header"},rg={class:"dynasty-filters"},ag=["onClick"],lg={class:"poems-list"},cg={key:0,class:"empty-state"},fg={class:"poem-header"},ug={class:"poet-info"},dg={class:"poet-avatar"},hg={class:"poet-name"},pg={class:"poem-dynasty"},mg=["onClick"],gg={class:"poem-title"},_g={class:"famous-line"},yg={class:"full-poem"},xg={class:"poem-content"},Tg={__name:"InfoPanel",props:{location:Object,poems:Array,selectedDynasty:String},emits:["close","select-dynasty","play-audio"],setup(n){const e=["all","唐","宋","元","明","清"];return(t,i)=>(mt(),xt("div",og,[je("div",sg,[je("h2",null,[i[1]||(i[1]=je("span",{class:"location-icon"},"📍",-1)),md(" "+Ft(n.location.name),1)]),je("button",{class:"close-btn",onClick:i[0]||(i[0]=o=>t.$emit("close"))},"×")]),je("div",rg,[(mt(),xt(Ht,null,go(e,o=>je("button",{key:o,class:vr({active:n.selectedDynasty===o}),onClick:s=>t.$emit("select-dynasty",o)},Ft(o==="all"?"全部":o)+"朝 ",11,ag)),64))]),je("div",lg,[n.poems.length===0?(mt(),xt("div",cg," 该朝代暂无诗词记录 ")):$o("",!0),(mt(!0),xt(Ht,null,go(n.poems,o=>(mt(),xt("div",{key:o.id,class:"poem-card"},[je("div",fg,[je("div",ug,[je("div",dg,Ft(o.poet.charAt(0)),1),je("div",null,[je("div",hg,Ft(o.poet),1),je("div",pg,Ft(o.dynasty)+"代",1)])]),je("button",{class:"audio-btn",onClick:s=>t.$emit("play-audio",o.fullText)}," 🔊 ",8,mg)]),je("h3",gg,Ft(o.poemTitle),1),je("blockquote",_g,' "'+Ft(o.famousLine)+'" ',1),je("details",yg,[i[2]||(i[2]=je("summary",null,"查看全诗",-1)),je("div",xg,[(mt(!0),xt(Ht,null,go(o.fullText.split(`
`),(s,a)=>(mt(),xt("p",{key:a},Ft(s),1))),128))])])]))),128))])]))}},vg=Al(Tg,[["__scopeId","data-v-62a7ae79"]]);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="162",Vi={ROTATE:0,DOLLY:1,PAN:2},Wi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Mg=0,wc=1,Sg=2,xd=1,Td=2,Fn=3,di=0,Yt=1,on=2,ai=0,yo=1,cr=2,Lc=3,Rc=4,Eg=5,Ri=100,bg=101,Ag=102,Cc=103,Ic=104,wg=200,Lg=201,Rg=202,Cg=203,Wa=204,Xa=205,Ig=206,Pg=207,Dg=208,Ug=209,Ng=210,Og=211,Fg=212,Bg=213,zg=214,Hg=0,kg=1,Gg=2,fr=3,Vg=4,Wg=5,Xg=6,qg=7,vd=0,Yg=1,jg=2,li=0,$g=1,Kg=2,Zg=3,Jg=4,Qg=5,e_=6,t_=7,Md=300,Mo=301,So=302,qa=303,Ya=304,Lr=306,ja=1e3,un=1001,$a=1002,Bt=1003,Pc=1004,Uo=1005,Xt=1006,$r=1007,Ii=1008,ci=1009,n_=1010,i_=1011,Ll=1012,Sd=1013,si=1014,Gn=1015,ss=1016,Ed=1017,bd=1018,Ui=1020,o_=1021,dn=1023,s_=1024,r_=1025,Ni=1026,Eo=1027,a_=1028,Ad=1029,l_=1030,wd=1031,Ld=1033,Kr=33776,Zr=33777,Jr=33778,Qr=33779,Dc=35840,Uc=35841,Nc=35842,Oc=35843,Rd=36196,Fc=37492,Bc=37496,zc=37808,Hc=37809,kc=37810,Gc=37811,Vc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,jc=37817,$c=37818,Kc=37819,Zc=37820,Jc=37821,ea=36492,Qc=36494,ef=36495,c_=36283,tf=36284,nf=36285,of=36286,f_=3200,u_=3201,Cd=0,d_=1,ii="",xn="srgb",pi="srgb-linear",Rl="display-p3",Rr="display-p3-linear",ur="linear",at="srgb",dr="rec709",hr="p3",Xi=7680,sf=519,h_=512,p_=513,m_=514,Id=515,g_=516,__=517,y_=518,x_=519,rf=35044,af="300 es",Ka=1035,Vn=2e3,pr=2001;class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const s=o.indexOf(t);s!==-1&&o.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const o=i.slice(0);for(let s=0,a=o.length;s<a;s++)o[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tr=Math.PI/180,Za=180/Math.PI;function wo(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function T_(n,e){return(n%e+e)%e}function ta(n,e,t){return(1-t)*n+t*e}function lf(n){return(n&n-1)===0&&n!==0}function Ja(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function No(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const v_={DEG2RAD:tr};class se{constructor(e=0,t=0){se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6],this.y=o[1]*t+o[4]*i+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),o=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*o+e.x,this.y=s*o+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xe{constructor(e,t,i,o,s,a,r,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,a,r,l,c)}set(e,t,i,o,s,a,r,l,c){const f=this.elements;return f[0]=e,f[1]=o,f[2]=r,f[3]=t,f[4]=s,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,a=i[0],r=i[3],l=i[6],c=i[1],f=i[4],u=i[7],d=i[2],p=i[5],_=i[8],v=o[0],m=o[3],h=o[6],b=o[1],x=o[4],S=o[7],P=o[2],I=o[5],L=o[8];return s[0]=a*v+r*b+l*P,s[3]=a*m+r*x+l*I,s[6]=a*h+r*S+l*L,s[1]=c*v+f*b+u*P,s[4]=c*m+f*x+u*I,s[7]=c*h+f*S+u*L,s[2]=d*v+p*b+_*P,s[5]=d*m+p*x+_*I,s[8]=d*h+p*S+_*L,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],f=e[8];return t*a*f-t*r*c-i*s*f+i*r*l+o*s*c-o*a*l}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],f=e[8],u=f*a-r*c,d=r*l-f*s,p=c*s-a*l,_=t*u+i*d+o*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/_;return e[0]=u*v,e[1]=(o*c-f*i)*v,e[2]=(r*i-o*a)*v,e[3]=d*v,e[4]=(f*t-o*l)*v,e[5]=(o*s-r*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,o,s,a,r){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*r)+a+e,-o*c,o*l,-o*(-c*a+l*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(na.makeScale(e,t)),this}rotate(e){return this.premultiply(na.makeRotation(-e)),this}translate(e,t){return this.premultiply(na.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<9;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const na=new Xe;function Pd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function M_(){const n=mr("canvas");return n.style.display="block",n}const cf={};function S_(n){n in cf||(cf[n]=!0,console.warn(n))}const ff=new Xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),uf=new Xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ms={[pi]:{transfer:ur,primaries:dr,toReference:n=>n,fromReference:n=>n},[xn]:{transfer:at,primaries:dr,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Rr]:{transfer:ur,primaries:hr,toReference:n=>n.applyMatrix3(uf),fromReference:n=>n.applyMatrix3(ff)},[Rl]:{transfer:at,primaries:hr,toReference:n=>n.convertSRGBToLinear().applyMatrix3(uf),fromReference:n=>n.applyMatrix3(ff).convertLinearToSRGB()}},E_=new Set([pi,Rr]),tt={enabled:!0,_workingColorSpace:pi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!E_.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,e,t){if(this.enabled===!1||e===t||!e||!t)return n;const i=Ms[e].toReference,o=Ms[t].fromReference;return o(i(n))},fromWorkingColorSpace:function(n,e){return this.convert(n,this._workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this._workingColorSpace)},getPrimaries:function(n){return Ms[n].primaries},getTransfer:function(n){return n===ii?ur:Ms[n].transfer}};function xo(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let qi;class Dd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qi===void 0&&(qi=mr("canvas")),qi.width=e.width,qi.height=e.height;const i=qi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const o=i.getImageData(0,0,e.width,e.height),s=o.data;for(let a=0;a<s.length;a++)s[a]=xo(s[a]/255)*255;return i.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xo(t[i]/255)*255):t[i]=xo(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let b_=0;class Ud{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=wo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},o=this.data;if(o!==null){let s;if(Array.isArray(o)){s=[];for(let a=0,r=o.length;a<r;a++)o[a].isDataTexture?s.push(oa(o[a].image)):s.push(oa(o[a]))}else s=oa(o);i.url=s}return t||(e.images[this.uuid]=i),i}}function oa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let A_=0;class jt extends ki{constructor(e=jt.DEFAULT_IMAGE,t=jt.DEFAULT_MAPPING,i=un,o=un,s=Xt,a=Ii,r=dn,l=ci,c=jt.DEFAULT_ANISOTROPY,f=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=wo(),this.name="",this.source=new Ud(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=o,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ja:e.x=e.x-Math.floor(e.x);break;case un:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ja:e.y=e.y-Math.floor(e.y);break;case un:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}}jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=Md;jt.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,i=0,o=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,o){return this.x=e,this.y=t,this.z=i,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*o+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*o+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*o+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*o+a[15]*s,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,o,s;const l=e.elements,c=l[0],f=l[4],u=l[8],d=l[1],p=l[5],_=l[9],v=l[2],m=l[6],h=l[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(_-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(_+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,S=(p+1)/2,P=(h+1)/2,I=(f+d)/4,L=(u+v)/4,H=(_+m)/4;return x>S&&x>P?x<.01?(i=0,o=.707106781,s=.707106781):(i=Math.sqrt(x),o=I/i,s=L/i):S>P?S<.01?(i=.707106781,o=0,s=.707106781):(o=Math.sqrt(S),i=I/o,s=H/o):P<.01?(i=.707106781,o=.707106781,s=0):(s=Math.sqrt(P),i=L/s,o=H/s),this.set(i,o,s,t),this}let b=Math.sqrt((m-_)*(m-_)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(b)<.001&&(b=1),this.x=(m-_)/b,this.y=(u-v)/b,this.z=(d-f)/b,this.w=Math.acos((c+p+h-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class w_ extends ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const o={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);const s=new jt(o,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let r=0;r<a;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let o=0,s=this.textures.length;o<s;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,o=e.textures.length;i<o;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Ud(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Fi extends w_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Nd extends jt{constructor(e=null,t=1,i=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class L_ extends jt{constructor(e=null,t=1,i=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:o},this.magFilter=Bt,this.minFilter=Bt,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Bi{constructor(e=0,t=0,i=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=o}static slerpFlat(e,t,i,o,s,a,r){let l=i[o+0],c=i[o+1],f=i[o+2],u=i[o+3];const d=s[a+0],p=s[a+1],_=s[a+2],v=s[a+3];if(r===0){e[t+0]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u;return}if(r===1){e[t+0]=d,e[t+1]=p,e[t+2]=_,e[t+3]=v;return}if(u!==v||l!==d||c!==p||f!==_){let m=1-r;const h=l*d+c*p+f*_+u*v,b=h>=0?1:-1,x=1-h*h;if(x>Number.EPSILON){const P=Math.sqrt(x),I=Math.atan2(P,h*b);m=Math.sin(m*I)/P,r=Math.sin(r*I)/P}const S=r*b;if(l=l*m+d*S,c=c*m+p*S,f=f*m+_*S,u=u*m+v*S,m===1-r){const P=1/Math.sqrt(l*l+c*c+f*f+u*u);l*=P,c*=P,f*=P,u*=P}}e[t]=l,e[t+1]=c,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,o,s,a){const r=i[o],l=i[o+1],c=i[o+2],f=i[o+3],u=s[a],d=s[a+1],p=s[a+2],_=s[a+3];return e[t]=r*_+f*u+l*p-c*d,e[t+1]=l*_+f*d+c*u-r*p,e[t+2]=c*_+f*p+r*d-l*u,e[t+3]=f*_-r*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,o){return this._x=e,this._y=t,this._z=i,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,o=e._y,s=e._z,a=e._order,r=Math.cos,l=Math.sin,c=r(i/2),f=r(o/2),u=r(s/2),d=l(i/2),p=l(o/2),_=l(s/2);switch(a){case"XYZ":this._x=d*f*u+c*p*_,this._y=c*p*u-d*f*_,this._z=c*f*_+d*p*u,this._w=c*f*u-d*p*_;break;case"YXZ":this._x=d*f*u+c*p*_,this._y=c*p*u-d*f*_,this._z=c*f*_-d*p*u,this._w=c*f*u+d*p*_;break;case"ZXY":this._x=d*f*u-c*p*_,this._y=c*p*u+d*f*_,this._z=c*f*_+d*p*u,this._w=c*f*u-d*p*_;break;case"ZYX":this._x=d*f*u-c*p*_,this._y=c*p*u+d*f*_,this._z=c*f*_-d*p*u,this._w=c*f*u+d*p*_;break;case"YZX":this._x=d*f*u+c*p*_,this._y=c*p*u+d*f*_,this._z=c*f*_-d*p*u,this._w=c*f*u-d*p*_;break;case"XZY":this._x=d*f*u-c*p*_,this._y=c*p*u-d*f*_,this._z=c*f*_+d*p*u,this._w=c*f*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,o=Math.sin(i);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],o=t[4],s=t[8],a=t[1],r=t[5],l=t[9],c=t[2],f=t[6],u=t[10],d=i+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(f-l)*p,this._y=(s-c)*p,this._z=(a-o)*p}else if(i>r&&i>u){const p=2*Math.sqrt(1+i-r-u);this._w=(f-l)/p,this._x=.25*p,this._y=(o+a)/p,this._z=(s+c)/p}else if(r>u){const p=2*Math.sqrt(1+r-i-u);this._w=(s-c)/p,this._x=(o+a)/p,this._y=.25*p,this._z=(l+f)/p}else{const p=2*Math.sqrt(1+u-i-r);this._w=(a-o)/p,this._x=(s+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const o=Math.min(1,t/i);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,o=e._y,s=e._z,a=e._w,r=t._x,l=t._y,c=t._z,f=t._w;return this._x=i*f+a*r+o*c-s*l,this._y=o*f+a*l+s*r-i*c,this._z=s*f+a*c+i*l-o*r,this._w=a*f-i*r-o*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,o=this._y,s=this._z,a=this._w;let r=a*e._w+i*e._x+o*e._y+s*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=i,this._y=o,this._z=s,this;const l=1-r*r;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*o+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,r),u=Math.sin((1-t)*f)/c,d=Math.sin(t*f)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=o*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),o=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(o*Math.sin(e),o*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(e=0,t=0,i=0){F.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(df.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(df.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*o,this.y=s[1]*t+s[4]*i+s[7]*o,this.z=s[2]*t+s[5]*i+s[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,o=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*o+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*o+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*o+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*o+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,o=this.z,s=e.x,a=e.y,r=e.z,l=e.w,c=2*(a*o-r*i),f=2*(r*t-s*o),u=2*(s*i-a*t);return this.x=t+l*c+a*u-r*f,this.y=i+l*f+r*c-s*u,this.z=o+l*u+s*f-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,o=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*o,this.y=s[1]*t+s[5]*i+s[9]*o,this.z=s[2]*t+s[6]*i+s[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,o=e.y,s=e.z,a=t.x,r=t.y,l=t.z;return this.x=o*l-s*r,this.y=s*a-i*l,this.z=i*r-o*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return sa.copy(this).projectOnVector(e),this.sub(sa)}reflect(e){return this.sub(sa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,o=this.z-e.z;return t*t+i*i+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const o=Math.sin(t)*e;return this.x=o*Math.sin(i),this.y=Math.cos(t)*e,this.z=o*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const sa=new F,df=new Bi;class ps{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ln.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ln.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ln.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=s.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,ln):ln.fromBufferAttribute(s,a),ln.applyMatrix4(e.matrixWorld),this.expandByPoint(ln);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ss.copy(i.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}const o=e.children;for(let s=0,a=o.length;s<a;s++)this.expandByObject(o[s],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,ln),ln.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Oo),Es.subVectors(this.max,Oo),Yi.subVectors(e.a,Oo),ji.subVectors(e.b,Oo),$i.subVectors(e.c,Oo),$n.subVectors(ji,Yi),Kn.subVectors($i,ji),Ti.subVectors(Yi,$i);let t=[0,-$n.z,$n.y,0,-Kn.z,Kn.y,0,-Ti.z,Ti.y,$n.z,0,-$n.x,Kn.z,0,-Kn.x,Ti.z,0,-Ti.x,-$n.y,$n.x,0,-Kn.y,Kn.x,0,-Ti.y,Ti.x,0];return!ra(t,Yi,ji,$i,Es)||(t=[1,0,0,0,1,0,0,0,1],!ra(t,Yi,ji,$i,Es))?!1:(bs.crossVectors($n,Kn),t=[bs.x,bs.y,bs.z],ra(t,Yi,ji,$i,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ln).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ln).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Pn=[new F,new F,new F,new F,new F,new F,new F,new F],ln=new F,Ss=new ps,Yi=new F,ji=new F,$i=new F,$n=new F,Kn=new F,Ti=new F,Oo=new F,Es=new F,bs=new F,vi=new F;function ra(n,e,t,i,o){for(let s=0,a=n.length-3;s<=a;s+=3){vi.fromArray(n,s);const r=o.x*Math.abs(vi.x)+o.y*Math.abs(vi.y)+o.z*Math.abs(vi.z),l=e.dot(vi),c=t.dot(vi),f=i.dot(vi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>r)return!1}return!0}const R_=new ps,Fo=new F,aa=new F;class Cr{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):R_.setFromPoints(e).getCenter(i);let o=0;for(let s=0,a=e.length;s<a;s++)o=Math.max(o,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fo.subVectors(e,this.center);const t=Fo.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),o=(i-this.radius)*.5;this.center.addScaledVector(Fo,o/i),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(aa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fo.copy(e.center).add(aa)),this.expandByPoint(Fo.copy(e.center).sub(aa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Dn=new F,la=new F,As=new F,Zn=new F,ca=new F,ws=new F,fa=new F;class Ir{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Dn.copy(this.origin).addScaledVector(this.direction,t),Dn.distanceToSquared(e))}distanceSqToSegment(e,t,i,o){la.copy(e).add(t).multiplyScalar(.5),As.copy(t).sub(e).normalize(),Zn.copy(this.origin).sub(la);const s=e.distanceTo(t)*.5,a=-this.direction.dot(As),r=Zn.dot(this.direction),l=-Zn.dot(As),c=Zn.lengthSq(),f=Math.abs(1-a*a);let u,d,p,_;if(f>0)if(u=a*l-r,d=a*r-l,_=s*f,u>=0)if(d>=-_)if(d<=_){const v=1/f;u*=v,d*=v,p=u*(u+a*d+2*r)+d*(a*u+d+2*l)+c}else d=s,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;else d<=-_?(u=Math.max(0,-(-a*s+r)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=_?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(a*s+r)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=a>0?-s:s,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),o&&o.copy(la).addScaledVector(As,d),p}intersectSphere(e,t){Dn.subVectors(e.center,this.origin);const i=Dn.dot(this.direction),o=Dn.dot(Dn)-i*i,s=e.radius*e.radius;if(o>s)return null;const a=Math.sqrt(s-o),r=i-a,l=i+a;return l<0?null:r<0?this.at(l,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,o,s,a,r,l;const c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,o=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,o=(e.min.x-d.x)*c),f>=0?(s=(e.min.y-d.y)*f,a=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,a=(e.min.y-d.y)*f),i>a||s>o||((s>i||isNaN(i))&&(i=s),(a<o||isNaN(o))&&(o=a),u>=0?(r=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(r=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||r>o)||((r>i||i!==i)&&(i=r),(l<o||o!==o)&&(o=l),o<0)?null:this.at(i>=0?i:o,t)}intersectsBox(e){return this.intersectBox(e,Dn)!==null}intersectTriangle(e,t,i,o,s){ca.subVectors(t,e),ws.subVectors(i,e),fa.crossVectors(ca,ws);let a=this.direction.dot(fa),r;if(a>0){if(o)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Zn.subVectors(this.origin,e);const l=r*this.direction.dot(ws.crossVectors(Zn,ws));if(l<0)return null;const c=r*this.direction.dot(ca.cross(Zn));if(c<0||l+c>a)return null;const f=-r*Zn.dot(fa);return f<0?null:this.at(f/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,i,o,s,a,r,l,c,f,u,d,p,_,v,m){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,o,s,a,r,l,c,f,u,d,p,_,v,m)}set(e,t,i,o,s,a,r,l,c,f,u,d,p,_,v,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=o,h[1]=s,h[5]=a,h[9]=r,h[13]=l,h[2]=c,h[6]=f,h[10]=u,h[14]=d,h[3]=p,h[7]=_,h[11]=v,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,o=1/Ki.setFromMatrixColumn(e,0).length(),s=1/Ki.setFromMatrixColumn(e,1).length(),a=1/Ki.setFromMatrixColumn(e,2).length();return t[0]=i[0]*o,t[1]=i[1]*o,t[2]=i[2]*o,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,o=e.y,s=e.z,a=Math.cos(i),r=Math.sin(i),l=Math.cos(o),c=Math.sin(o),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){const d=a*f,p=a*u,_=r*f,v=r*u;t[0]=l*f,t[4]=-l*u,t[8]=c,t[1]=p+_*c,t[5]=d-v*c,t[9]=-r*l,t[2]=v-d*c,t[6]=_+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*f,p=l*u,_=c*f,v=c*u;t[0]=d+v*r,t[4]=_*r-p,t[8]=a*c,t[1]=a*u,t[5]=a*f,t[9]=-r,t[2]=p*r-_,t[6]=v+d*r,t[10]=a*l}else if(e.order==="ZXY"){const d=l*f,p=l*u,_=c*f,v=c*u;t[0]=d-v*r,t[4]=-a*u,t[8]=_+p*r,t[1]=p+_*r,t[5]=a*f,t[9]=v-d*r,t[2]=-a*c,t[6]=r,t[10]=a*l}else if(e.order==="ZYX"){const d=a*f,p=a*u,_=r*f,v=r*u;t[0]=l*f,t[4]=_*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-_,t[2]=-c,t[6]=r*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,_=r*l,v=r*c;t[0]=l*f,t[4]=v-d*u,t[8]=_*u+p,t[1]=u,t[5]=a*f,t[9]=-r*f,t[2]=-c*f,t[6]=p*u+_,t[10]=d-v*u}else if(e.order==="XZY"){const d=a*l,p=a*c,_=r*l,v=r*c;t[0]=l*f,t[4]=-u,t[8]=c*f,t[1]=d*u+v,t[5]=a*f,t[9]=p*u-_,t[2]=_*u-p,t[6]=r*f,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(C_,e,I_)}lookAt(e,t,i){const o=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),Jn.crossVectors(i,Kt),Jn.lengthSq()===0&&(Math.abs(i.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),Jn.crossVectors(i,Kt)),Jn.normalize(),Ls.crossVectors(Kt,Jn),o[0]=Jn.x,o[4]=Ls.x,o[8]=Kt.x,o[1]=Jn.y,o[5]=Ls.y,o[9]=Kt.y,o[2]=Jn.z,o[6]=Ls.z,o[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,o=t.elements,s=this.elements,a=i[0],r=i[4],l=i[8],c=i[12],f=i[1],u=i[5],d=i[9],p=i[13],_=i[2],v=i[6],m=i[10],h=i[14],b=i[3],x=i[7],S=i[11],P=i[15],I=o[0],L=o[4],H=o[8],ae=o[12],M=o[1],w=o[5],re=o[9],oe=o[13],N=o[2],te=o[6],V=o[10],ee=o[14],W=o[3],ie=o[7],ce=o[11],ue=o[15];return s[0]=a*I+r*M+l*N+c*W,s[4]=a*L+r*w+l*te+c*ie,s[8]=a*H+r*re+l*V+c*ce,s[12]=a*ae+r*oe+l*ee+c*ue,s[1]=f*I+u*M+d*N+p*W,s[5]=f*L+u*w+d*te+p*ie,s[9]=f*H+u*re+d*V+p*ce,s[13]=f*ae+u*oe+d*ee+p*ue,s[2]=_*I+v*M+m*N+h*W,s[6]=_*L+v*w+m*te+h*ie,s[10]=_*H+v*re+m*V+h*ce,s[14]=_*ae+v*oe+m*ee+h*ue,s[3]=b*I+x*M+S*N+P*W,s[7]=b*L+x*w+S*te+P*ie,s[11]=b*H+x*re+S*V+P*ce,s[15]=b*ae+x*oe+S*ee+P*ue,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],o=e[8],s=e[12],a=e[1],r=e[5],l=e[9],c=e[13],f=e[2],u=e[6],d=e[10],p=e[14],_=e[3],v=e[7],m=e[11],h=e[15];return _*(+s*l*u-o*c*u-s*r*d+i*c*d+o*r*p-i*l*p)+v*(+t*l*p-t*c*d+s*a*d-o*a*p+o*c*f-s*l*f)+m*(+t*c*u-t*r*p-s*a*u+i*a*p+s*r*f-i*c*f)+h*(-o*r*f-t*l*u+t*r*d+o*a*u-i*a*d+i*l*f)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],o=e[2],s=e[3],a=e[4],r=e[5],l=e[6],c=e[7],f=e[8],u=e[9],d=e[10],p=e[11],_=e[12],v=e[13],m=e[14],h=e[15],b=u*m*c-v*d*c+v*l*p-r*m*p-u*l*h+r*d*h,x=_*d*c-f*m*c-_*l*p+a*m*p+f*l*h-a*d*h,S=f*v*c-_*u*c+_*r*p-a*v*p-f*r*h+a*u*h,P=_*u*l-f*v*l-_*r*d+a*v*d+f*r*m-a*u*m,I=t*b+i*x+o*S+s*P;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/I;return e[0]=b*L,e[1]=(v*d*s-u*m*s-v*o*p+i*m*p+u*o*h-i*d*h)*L,e[2]=(r*m*s-v*l*s+v*o*c-i*m*c-r*o*h+i*l*h)*L,e[3]=(u*l*s-r*d*s-u*o*c+i*d*c+r*o*p-i*l*p)*L,e[4]=x*L,e[5]=(f*m*s-_*d*s+_*o*p-t*m*p-f*o*h+t*d*h)*L,e[6]=(_*l*s-a*m*s-_*o*c+t*m*c+a*o*h-t*l*h)*L,e[7]=(a*d*s-f*l*s+f*o*c-t*d*c-a*o*p+t*l*p)*L,e[8]=S*L,e[9]=(_*u*s-f*v*s-_*i*p+t*v*p+f*i*h-t*u*h)*L,e[10]=(a*v*s-_*r*s+_*i*c-t*v*c-a*i*h+t*r*h)*L,e[11]=(f*r*s-a*u*s-f*i*c+t*u*c+a*i*p-t*r*p)*L,e[12]=P*L,e[13]=(f*v*o-_*u*o+_*i*d-t*v*d-f*i*m+t*u*m)*L,e[14]=(_*r*o-a*v*o-_*i*l+t*v*l+a*i*m-t*r*m)*L,e[15]=(a*u*o-f*r*o+f*i*l-t*u*l-a*i*d+t*r*d)*L,this}scale(e){const t=this.elements,i=e.x,o=e.y,s=e.z;return t[0]*=i,t[4]*=o,t[8]*=s,t[1]*=i,t[5]*=o,t[9]*=s,t[2]*=i,t[6]*=o,t[10]*=s,t[3]*=i,t[7]*=o,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,o))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),o=Math.sin(t),s=1-i,a=e.x,r=e.y,l=e.z,c=s*a,f=s*r;return this.set(c*a+i,c*r-o*l,c*l+o*r,0,c*r+o*l,f*r+i,f*l-o*a,0,c*l-o*r,f*l+o*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,o,s,a){return this.set(1,i,s,0,e,1,a,0,t,o,1,0,0,0,0,1),this}compose(e,t,i){const o=this.elements,s=t._x,a=t._y,r=t._z,l=t._w,c=s+s,f=a+a,u=r+r,d=s*c,p=s*f,_=s*u,v=a*f,m=a*u,h=r*u,b=l*c,x=l*f,S=l*u,P=i.x,I=i.y,L=i.z;return o[0]=(1-(v+h))*P,o[1]=(p+S)*P,o[2]=(_-x)*P,o[3]=0,o[4]=(p-S)*I,o[5]=(1-(d+h))*I,o[6]=(m+b)*I,o[7]=0,o[8]=(_+x)*L,o[9]=(m-b)*L,o[10]=(1-(d+v))*L,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,i){const o=this.elements;let s=Ki.set(o[0],o[1],o[2]).length();const a=Ki.set(o[4],o[5],o[6]).length(),r=Ki.set(o[8],o[9],o[10]).length();this.determinant()<0&&(s=-s),e.x=o[12],e.y=o[13],e.z=o[14],cn.copy(this);const c=1/s,f=1/a,u=1/r;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=f,cn.elements[5]*=f,cn.elements[6]*=f,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,t.setFromRotationMatrix(cn),i.x=s,i.y=a,i.z=r,this}makePerspective(e,t,i,o,s,a,r=Vn){const l=this.elements,c=2*s/(t-e),f=2*s/(i-o),u=(t+e)/(t-e),d=(i+o)/(i-o);let p,_;if(r===Vn)p=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(r===pr)p=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,o,s,a,r=Vn){const l=this.elements,c=1/(t-e),f=1/(i-o),u=1/(a-s),d=(t+e)*c,p=(i+o)*f;let _,v;if(r===Vn)_=(a+s)*u,v=-2*u;else if(r===pr)_=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let o=0;o<16;o++)if(t[o]!==i[o])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ki=new F,cn=new ct,C_=new F(0,0,0),I_=new F(1,1,1),Jn=new F,Ls=new F,Kt=new F,hf=new ct,pf=new Bi;class Ln{constructor(e=0,t=0,i=0,o=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,o=this._order){return this._x=e,this._y=t,this._z=i,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const o=e.elements,s=o[0],a=o[4],r=o[8],l=o[1],c=o[5],f=o[9],u=o[2],d=o[6],p=o[10];switch(t){case"XYZ":this._y=Math.asin(bt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-f,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pf.setFromEuler(this),this.setFromQuaternion(pf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class Cl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let P_=0;const mf=new F,Zi=new Bi,Un=new ct,Rs=new F,Bo=new F,D_=new F,U_=new Bi,gf=new F(1,0,0),_f=new F(0,1,0),yf=new F(0,0,1),N_={type:"added"},O_={type:"removed"},ua={type:"childadded",child:null},da={type:"childremoved",child:null};class At extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P_++}),this.uuid=wo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new F,t=new Ln,i=new Bi,o=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new ct},normalMatrix:{value:new Xe}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Cl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.multiply(Zi),this}rotateOnWorldAxis(e,t){return Zi.setFromAxisAngle(e,t),this.quaternion.premultiply(Zi),this}rotateX(e){return this.rotateOnAxis(gf,e)}rotateY(e){return this.rotateOnAxis(_f,e)}rotateZ(e){return this.rotateOnAxis(yf,e)}translateOnAxis(e,t){return mf.copy(e).applyQuaternion(this.quaternion),this.position.add(mf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gf,e)}translateY(e){return this.translateOnAxis(_f,e)}translateZ(e){return this.translateOnAxis(yf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Rs.copy(e):Rs.set(e,t,i);const o=this.parent;this.updateWorldMatrix(!0,!1),Bo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Bo,Rs,this.up):Un.lookAt(Rs,Bo,this.up),this.quaternion.setFromRotationMatrix(Un),o&&(Un.extractRotation(o.matrixWorld),Zi.setFromRotationMatrix(Un),this.quaternion.premultiply(Zi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(N_),ua.child=e,this.dispatchEvent(ua),ua.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(O_),da.child=e,this.dispatchEvent(da),da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Un.multiply(e.parent.matrixWorld)),e.applyMatrix4(Un),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,o=this.children.length;i<o;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const o=this.children;for(let s=0,a=o.length;s<a;s++)o[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,e,D_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bo,U_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,o=t.length;i<o;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,o=t.length;i<o;i++){const s=t[i];(s.matrixWorldAutoUpdate===!0||e===!0)&&s.updateMatrixWorld(e)}}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){const o=this.children;for(let s=0,a=o.length;s<a;s++){const r=o[s];r.matrixWorldAutoUpdate===!0&&r.updateWorldMatrix(!1,!0)}}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),o.maxGeometryCount=this._maxGeometryCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function s(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=s(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(s(e.materials,this.material[l]));o.material=r}else o.material=s(e.materials,this.material);if(this.children.length>0){o.children=[];for(let r=0;r<this.children.length;r++)o.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];o.animations.push(s(e.animations,l))}}if(t){const r=a(e.geometries),l=a(e.materials),c=a(e.textures),f=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),_=a(e.nodes);r.length>0&&(i.geometries=r),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=o,i;function a(r){const l=[];for(const c in r){const f=r[c];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const o=e.children[i];this.add(o.clone())}return this}}At.DEFAULT_UP=new F(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new F,Nn=new F,ha=new F,On=new F,Ji=new F,Qi=new F,xf=new F,pa=new F,ma=new F,ga=new F;class En{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,o){o.subVectors(i,t),fn.subVectors(e,t),o.cross(fn);const s=o.lengthSq();return s>0?o.multiplyScalar(1/Math.sqrt(s)):o.set(0,0,0)}static getBarycoord(e,t,i,o,s){fn.subVectors(o,t),Nn.subVectors(i,t),ha.subVectors(e,t);const a=fn.dot(fn),r=fn.dot(Nn),l=fn.dot(ha),c=Nn.dot(Nn),f=Nn.dot(ha),u=a*c-r*r;if(u===0)return s.set(0,0,0),null;const d=1/u,p=(c*l-r*f)*d,_=(a*f-r*l)*d;return s.set(1-p-_,_,p)}static containsPoint(e,t,i,o){return this.getBarycoord(e,t,i,o,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,o,s,a,r,l){return this.getBarycoord(e,t,i,o,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(r,On.z),l)}static isFrontFacing(e,t,i,o){return fn.subVectors(i,t),Nn.subVectors(e,t),fn.cross(Nn).dot(o)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,o){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,i,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Nn.subVectors(this.a,this.b),fn.cross(Nn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,o,s){return En.getInterpolation(e,this.a,this.b,this.c,t,i,o,s)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,o=this.b,s=this.c;let a,r;Ji.subVectors(o,i),Qi.subVectors(s,i),pa.subVectors(e,i);const l=Ji.dot(pa),c=Qi.dot(pa);if(l<=0&&c<=0)return t.copy(i);ma.subVectors(e,o);const f=Ji.dot(ma),u=Qi.dot(ma);if(f>=0&&u<=f)return t.copy(o);const d=l*u-f*c;if(d<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Ji,a);ga.subVectors(e,s);const p=Ji.dot(ga),_=Qi.dot(ga);if(_>=0&&p<=_)return t.copy(s);const v=p*c-l*_;if(v<=0&&c>=0&&_<=0)return r=c/(c-_),t.copy(i).addScaledVector(Qi,r);const m=f*_-p*u;if(m<=0&&u-f>=0&&p-_>=0)return xf.subVectors(s,o),r=(u-f)/(u-f+(p-_)),t.copy(o).addScaledVector(xf,r);const h=1/(m+v+d);return a=v*h,r=d*h,t.copy(i).addScaledVector(Ji,a).addScaledVector(Qi,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},Cs={h:0,s:0,l:0};function _a(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class $e{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,o=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.toWorkingColorSpace(this,o),this}setHSL(e,t,i,o=tt.workingColorSpace){if(e=T_(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=_a(a,s,e+1/3),this.g=_a(a,s,e),this.b=_a(a,s,e-1/3)}return tt.toWorkingColorSpace(this,o),this}setStyle(e,t=xn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=o[1],r=o[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=o[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){const i=Od[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xo(e.r),this.g=xo(e.g),this.b=xo(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return tt.fromWorkingColorSpace(Ct.copy(this),e),Math.round(bt(Ct.r*255,0,255))*65536+Math.round(bt(Ct.g*255,0,255))*256+Math.round(bt(Ct.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,o=Ct.g,s=Ct.b,a=Math.max(i,o,s),r=Math.min(i,o,s);let l,c;const f=(r+a)/2;if(r===a)l=0,c=0;else{const u=a-r;switch(c=f<=.5?u/(a+r):u/(2-a-r),a){case i:l=(o-s)/u+(o<s?6:0);break;case o:l=(s-i)/u+2;break;case s:l=(i-o)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=f,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=xn){tt.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,o=Ct.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(o*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(Cs);const i=ta(Qn.h,Cs.h,t),o=ta(Qn.s,Cs.s,t),s=ta(Qn.l,Cs.l,t);return this.setHSL(i,o,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,o=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*o,this.g=s[1]*t+s[4]*i+s[7]*o,this.b=s[2]*t+s[5]*i+s[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new $e;$e.NAMES=Od;let F_=0;class Lo extends ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=wo(),this.name="",this.type="Material",this.blending=yo,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wa,this.blendDst=Xa,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(i):o&&o.isVector3&&i&&i.isVector3?o.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==yo&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Wa&&(i.blendSrc=this.blendSrc),this.blendDst!==Xa&&(i.blendDst=this.blendDst),this.blendEquation!==Ri&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function o(s){const a=[];for(const r in s){const l=s[r];delete l.metadata,a.push(l)}return a}if(t){const s=o(e.textures),a=o(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const o=t.length;i=new Array(o);for(let s=0;s!==o;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class ri extends Lo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=vd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const _t=new F,Is=new se;class Qt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rf,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return S_("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let o=0,s=this.itemSize;o<s;o++)this.array[e+o]=t.array[i+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Is.fromBufferAttribute(this,t),Is.applyMatrix3(e),this.setXY(t,Is.x,Is.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=No(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=No(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=No(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=No(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=No(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,o){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),o=Gt(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this}setXYZW(e,t,i,o,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),i=Gt(i,this.array),o=Gt(o,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=o,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rf&&(e.usage=this.usage),e}}class Fd extends Qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Bd extends Qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends Qt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let B_=0;const tn=new ct,ya=new At,eo=new F,Zt=new ps,zo=new ps,St=new F;class Ut extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:B_++}),this.uuid=wo(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Pd(e)?Bd:Fd)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return tn.makeRotationFromQuaternion(e),this.applyMatrix4(tn),this}rotateX(e){return tn.makeRotationX(e),this.applyMatrix4(tn),this}rotateY(e){return tn.makeRotationY(e),this.applyMatrix4(tn),this}rotateZ(e){return tn.makeRotationZ(e),this.applyMatrix4(tn),this}translate(e,t,i){return tn.makeTranslation(e,t,i),this.applyMatrix4(tn),this}scale(e,t,i){return tn.makeScale(e,t,i),this.applyMatrix4(tn),this}lookAt(e){return ya.lookAt(e),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(eo).negate(),this.translate(eo.x,eo.y,eo.z),this}setFromPoints(e){const t=[];for(let i=0,o=e.length;i<o;i++){const s=e[i];t.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new ft(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,o=t.length;i<o;i++){const s=t[i];Zt.setFromBufferAttribute(s),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Zt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Zt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Zt.min),this.boundingBox.expandByPoint(Zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){const i=this.boundingSphere.center;if(Zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const r=t[s];zo.setFromBufferAttribute(r),this.morphTargetsRelative?(St.addVectors(Zt.min,zo.min),Zt.expandByPoint(St),St.addVectors(Zt.max,zo.max),Zt.expandByPoint(St)):(Zt.expandByPoint(zo.min),Zt.expandByPoint(zo.max))}Zt.getCenter(i);let o=0;for(let s=0,a=e.count;s<a;s++)St.fromBufferAttribute(e,s),o=Math.max(o,i.distanceToSquared(St));if(t)for(let s=0,a=t.length;s<a;s++){const r=t[s],l=this.morphTargetsRelative;for(let c=0,f=r.count;c<f;c++)St.fromBufferAttribute(r,c),l&&(eo.fromBufferAttribute(e,c),St.add(eo)),o=Math.max(o,i.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,o=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),r=[],l=[];for(let H=0;H<i.count;H++)r[H]=new F,l[H]=new F;const c=new F,f=new F,u=new F,d=new se,p=new se,_=new se,v=new F,m=new F;function h(H,ae,M){c.fromBufferAttribute(i,H),f.fromBufferAttribute(i,ae),u.fromBufferAttribute(i,M),d.fromBufferAttribute(s,H),p.fromBufferAttribute(s,ae),_.fromBufferAttribute(s,M),f.sub(c),u.sub(c),p.sub(d),_.sub(d);const w=1/(p.x*_.y-_.x*p.y);isFinite(w)&&(v.copy(f).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(w),m.copy(u).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(w),r[H].add(v),r[ae].add(v),r[M].add(v),l[H].add(m),l[ae].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let H=0,ae=b.length;H<ae;++H){const M=b[H],w=M.start,re=M.count;for(let oe=w,N=w+re;oe<N;oe+=3)h(e.getX(oe+0),e.getX(oe+1),e.getX(oe+2))}const x=new F,S=new F,P=new F,I=new F;function L(H){P.fromBufferAttribute(o,H),I.copy(P);const ae=r[H];x.copy(ae),x.sub(P.multiplyScalar(P.dot(ae))).normalize(),S.crossVectors(I,ae);const w=S.dot(l[H])<0?-1:1;a.setXYZW(H,x.x,x.y,x.z,w)}for(let H=0,ae=b.length;H<ae;++H){const M=b[H],w=M.start,re=M.count;for(let oe=w,N=w+re;oe<N;oe+=3)L(e.getX(oe+0)),L(e.getX(oe+1)),L(e.getX(oe+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const o=new F,s=new F,a=new F,r=new F,l=new F,c=new F,f=new F,u=new F;if(e)for(let d=0,p=e.count;d<p;d+=3){const _=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);o.fromBufferAttribute(t,_),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),f.subVectors(a,s),u.subVectors(o,s),f.cross(u),r.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),r.add(f),l.add(f),c.add(f),i.setXYZ(_,r.x,r.y,r.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)o.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),f.subVectors(a,s),u.subVectors(o,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)St.fromBufferAttribute(e,t),St.normalize(),e.setXYZ(t,St.x,St.y,St.z)}toNonIndexed(){function e(r,l){const c=r.array,f=r.itemSize,u=r.normalized,d=new c.constructor(l.length*f);let p=0,_=0;for(let v=0,m=l.length;v<m;v++){r.isInterleavedBufferAttribute?p=l[v]*r.data.stride+r.offset:p=l[v]*f;for(let h=0;h<f;h++)d[_++]=c[p++]}return new Qt(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,i=this.index.array,o=this.attributes;for(const r in o){const l=o[r],c=e(l,i);t.setAttribute(r,c)}const s=this.morphAttributes;for(const r in s){const l=[],c=s[r];for(let f=0,u=c.length;f<u;f++){const d=c[f],p=e(d,i);l.push(p)}t.morphAttributes[r]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,l=a.length;r<l;r++){const c=a[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const o={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];f.push(p.toJSON(e.data))}f.length>0&&(o[l]=f,s=!0)}s&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const o=e.attributes;for(const c in o){const f=o[c];this.setAttribute(c,f.clone(t))}const s=e.morphAttributes;for(const c in s){const f=[],u=s[c];for(let d=0,p=u.length;d<p;d++)f.push(u[d].clone(t));this.morphAttributes[c]=f}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,f=a.length;c<f;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Tf=new ct,Mi=new Ir,Ps=new Cr,vf=new F,to=new F,no=new F,io=new F,xa=new F,Ds=new F,Us=new se,Ns=new se,Os=new se,Mf=new F,Sf=new F,Ef=new F,Fs=new F,Bs=new F;class gt extends At{constructor(e=new Ut,t=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const r=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(e,t){const i=this.geometry,o=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(o,e);const r=this.morphTargetInfluences;if(s&&r){Ds.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const f=r[l],u=s[l];f!==0&&(xa.fromBufferAttribute(u,e),a?Ds.addScaledVector(xa,f):Ds.addScaledVector(xa.sub(t),f))}t.add(Ds)}return t}raycast(e,t){const i=this.geometry,o=this.material,s=this.matrixWorld;o!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),Mi.copy(e.ray).recast(e.near),!(Ps.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(Ps,vf)===null||Mi.origin.distanceToSquared(vf)>(e.far-e.near)**2))&&(Tf.copy(s).invert(),Mi.copy(e.ray).applyMatrix4(Tf),!(i.boundingBox!==null&&Mi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mi)))}_computeIntersections(e,t,i){let o;const s=this.geometry,a=this.material,r=s.index,l=s.attributes.position,c=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(r!==null)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const m=d[_],h=a[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,P=x;S<P;S+=3){const I=r.getX(S),L=r.getX(S+1),H=r.getX(S+2);o=zs(this,h,e,i,c,f,u,I,L,H),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,p.start),v=Math.min(r.count,p.start+p.count);for(let m=_,h=v;m<h;m+=3){const b=r.getX(m),x=r.getX(m+1),S=r.getX(m+2);o=zs(this,a,e,i,c,f,u,b,x,S),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,v=d.length;_<v;_++){const m=d[_],h=a[m.materialIndex],b=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let S=b,P=x;S<P;S+=3){const I=S,L=S+1,H=S+2;o=zs(this,h,e,i,c,f,u,I,L,H),o&&(o.faceIndex=Math.floor(S/3),o.face.materialIndex=m.materialIndex,t.push(o))}}else{const _=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=_,h=v;m<h;m+=3){const b=m,x=m+1,S=m+2;o=zs(this,a,e,i,c,f,u,b,x,S),o&&(o.faceIndex=Math.floor(m/3),t.push(o))}}}}function z_(n,e,t,i,o,s,a,r){let l;if(e.side===Yt?l=i.intersectTriangle(a,s,o,!0,r):l=i.intersectTriangle(o,s,a,e.side===di,r),l===null)return null;Bs.copy(r),Bs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Bs);return c<t.near||c>t.far?null:{distance:c,point:Bs.clone(),object:n}}function zs(n,e,t,i,o,s,a,r,l,c){n.getVertexPosition(r,to),n.getVertexPosition(l,no),n.getVertexPosition(c,io);const f=z_(n,e,t,i,to,no,io,Fs);if(f){o&&(Us.fromBufferAttribute(o,r),Ns.fromBufferAttribute(o,l),Os.fromBufferAttribute(o,c),f.uv=En.getInterpolation(Fs,to,no,io,Us,Ns,Os,new se)),s&&(Us.fromBufferAttribute(s,r),Ns.fromBufferAttribute(s,l),Os.fromBufferAttribute(s,c),f.uv1=En.getInterpolation(Fs,to,no,io,Us,Ns,Os,new se)),a&&(Mf.fromBufferAttribute(a,r),Sf.fromBufferAttribute(a,l),Ef.fromBufferAttribute(a,c),f.normal=En.getInterpolation(Fs,to,no,io,Mf,Sf,Ef,new F),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));const u={a:r,b:l,c,normal:new F,materialIndex:0};En.getNormal(to,no,io,u.normal),f.face=u}return f}class Ro extends Ut{constructor(e=1,t=1,i=1,o=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:o,heightSegments:s,depthSegments:a};const r=this;o=Math.floor(o),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],f=[],u=[];let d=0,p=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,o,a,2),_("x","z","y",1,-1,e,i,-t,o,a,3),_("x","y","z",1,-1,e,t,i,o,s,4),_("x","y","z",-1,-1,e,t,-i,o,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(u,2));function _(v,m,h,b,x,S,P,I,L,H,ae){const M=S/L,w=P/H,re=S/2,oe=P/2,N=I/2,te=L+1,V=H+1;let ee=0,W=0;const ie=new F;for(let ce=0;ce<V;ce++){const ue=ce*w-oe;for(let _e=0;_e<te;_e++){const Ue=_e*M-re;ie[v]=Ue*b,ie[m]=ue*x,ie[h]=N,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[m]=0,ie[h]=I>0?1:-1,f.push(ie.x,ie.y,ie.z),u.push(_e/L),u.push(1-ce/H),ee+=1}}for(let ce=0;ce<H;ce++)for(let ue=0;ue<L;ue++){const _e=d+ue+te*ce,Ue=d+ue+te*(ce+1),J=d+(ue+1)+te*(ce+1),de=d+(ue+1)+te*ce;l.push(_e,Ue,de),l.push(Ue,J,de),W+=6}r.addGroup(p,W,ae),p+=W,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function bo(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const o=n[t][i];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=o.clone():Array.isArray(o)?e[t][i]=o.slice():e[t][i]=o}}return e}function Ot(n){const e={};for(let t=0;t<n.length;t++){const i=bo(n[t]);for(const o in i)e[o]=i[o]}return e}function H_(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zd(n){return n.getRenderTarget()===null?n.outputColorSpace:tt.workingColorSpace}const k_={clone:bo,merge:Ot};var G_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,V_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Lo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=G_,this.fragmentShader=V_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bo(e.uniforms),this.uniformsGroups=H_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const a=this.uniforms[o].value;a&&a.isTexture?t.uniforms[o]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[o]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[o]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[o]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[o]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[o]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[o]={type:"m4",value:a.toArray()}:t.uniforms[o]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const o in this.extensions)this.extensions[o]===!0&&(i[o]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Hd extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ei=new F,bf=new se,Af=new se;class nn extends Hd{constructor(e=50,t=1,i=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Za*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ei.x,ei.y).multiplyScalar(-e/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ei.x,ei.y).multiplyScalar(-e/ei.z)}getViewSize(e,t){return this.getViewBounds(e,bf,Af),t.subVectors(Af,bf)}setViewOffset(e,t,i,o,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(tr*.5*this.fov)/this.zoom,i=2*t,o=this.aspect*i,s=-.5*o;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*o/l,t-=a.offsetY*i/c,o*=a.width/l,i*=a.height/c}const r=this.filmOffset;r!==0&&(s+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+o,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const oo=-90,so=1;class W_ extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new nn(oo,so,e,t);o.layers=this.layers,this.add(o);const s=new nn(oo,so,e,t);s.layers=this.layers,this.add(s);const a=new nn(oo,so,e,t);a.layers=this.layers,this.add(a);const r=new nn(oo,so,e,t);r.layers=this.layers,this.add(r);const l=new nn(oo,so,e,t);l.layers=this.layers,this.add(l);const c=new nn(oo,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,o,s,a,r,l]=t;for(const c of t)this.remove(c);if(e===Vn)i.up.set(0,1,0),i.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===pr)i.up.set(0,-1,0),i.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,r,l,c,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,o),e.render(t,s),e.setRenderTarget(i,1,o),e.render(t,a),e.setRenderTarget(i,2,o),e.render(t,r),e.setRenderTarget(i,3,o),e.render(t,l),e.setRenderTarget(i,4,o),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,o),e.render(t,f),e.setRenderTarget(u,d,p),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class kd extends jt{constructor(e,t,i,o,s,a,r,l,c,f){e=e!==void 0?e:[],t=t!==void 0?t:Mo,super(e,t,i,o,s,a,r,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class X_ extends Fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},o=[i,i,i,i,i,i];this.texture=new kd(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Ro(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Yt,blending:ai});s.uniforms.tEquirect.value=t;const a=new gt(o,s),r=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Xt),new W_(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,o){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,o);e.setRenderTarget(s)}}const Ta=new F,q_=new F,Y_=new Xe;class ni{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,o){return this.normal.set(e,t,i),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const o=Ta.subVectors(i,t).cross(q_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ta),o=this.normal.dot(i);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/o;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Y_.getNormalMatrix(e),o=this.coplanarPoint(Ta).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-o.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Cr,Hs=new F;class Il{constructor(e=new ni,t=new ni,i=new ni,o=new ni,s=new ni,a=new ni){this.planes=[e,t,i,o,s,a]}set(e,t,i,o,s,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(i),r[3].copy(o),r[4].copy(s),r[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Vn){const i=this.planes,o=e.elements,s=o[0],a=o[1],r=o[2],l=o[3],c=o[4],f=o[5],u=o[6],d=o[7],p=o[8],_=o[9],v=o[10],m=o[11],h=o[12],b=o[13],x=o[14],S=o[15];if(i[0].setComponents(l-s,d-c,m-p,S-h).normalize(),i[1].setComponents(l+s,d+c,m+p,S+h).normalize(),i[2].setComponents(l+a,d+f,m+_,S+b).normalize(),i[3].setComponents(l-a,d-f,m-_,S-b).normalize(),i[4].setComponents(l-r,d-u,m-v,S-x).normalize(),t===Vn)i[5].setComponents(l+r,d+u,m+v,S+x).normalize();else if(t===pr)i[5].setComponents(r,u,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(e){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(e.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(e){const t=this.planes,i=e.center,o=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const o=t[i];if(Hs.x=o.normal.x>0?e.max.x:e.min.x,Hs.y=o.normal.y>0?e.max.y:e.min.y,Hs.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Hs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gd(){let n=null,e=!1,t=null,i=null;function o(s,a){t(s,a),i=n.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(o),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function j_(n,e){const t=e.isWebGL2,i=new WeakMap;function o(c,f){const u=c.array,d=c.usage,p=u.byteLength,_=n.createBuffer();n.bindBuffer(f,_),n.bufferData(f,u,d),c.onUploadCallback();let v;if(u instanceof Float32Array)v=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=n.SHORT;else if(u instanceof Uint32Array)v=n.UNSIGNED_INT;else if(u instanceof Int32Array)v=n.INT;else if(u instanceof Int8Array)v=n.BYTE;else if(u instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:_,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function s(c,f,u){const d=f.array,p=f._updateRange,_=f.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&_.length===0&&n.bufferSubData(u,0,d),_.length!==0){for(let v=0,m=_.length;v<m;v++){const h=_[v];t?n.bufferSubData(u,h.start*d.BYTES_PER_ELEMENT,d,h.start,h.count):n.bufferSubData(u,h.start*d.BYTES_PER_ELEMENT,d.subarray(h.start,h.start+h.count))}f.clearUpdateRanges()}p.count!==-1&&(t?n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),f.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);const f=i.get(c);f&&(n.deleteBuffer(f.buffer),i.delete(c))}function l(c,f){if(c.isGLBufferAttribute){const d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);if(u===void 0)i.set(c,o(c,f));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(u.buffer,c,f),u.version=c.version}}return{get:a,remove:r,update:l}}class ms extends Ut{constructor(e=1,t=1,i=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:o};const s=e/2,a=t/2,r=Math.floor(i),l=Math.floor(o),c=r+1,f=l+1,u=e/r,d=t/l,p=[],_=[],v=[],m=[];for(let h=0;h<f;h++){const b=h*d-a;for(let x=0;x<c;x++){const S=x*u-s;_.push(S,-b,0),v.push(0,0,1),m.push(x/r),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<r;b++){const x=b+c*h,S=b+c*(h+1),P=b+1+c*(h+1),I=b+1+c*h;p.push(x,S,I),p.push(S,P,I)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.width,e.height,e.widthSegments,e.heightSegments)}}var $_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,K_=`#ifdef USE_ALPHAHASH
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
#endif`,Z_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,J_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Q_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ey=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ty=`#ifdef USE_AOMAP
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
#endif`,ny=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iy=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,oy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ry=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ay=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ly=`#ifdef USE_IRIDESCENCE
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
#endif`,cy=`#ifdef USE_BUMPMAP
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
#endif`,fy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,uy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,py=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,my=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,gy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,_y=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,yy=`#define PI 3.141592653589793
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
} // validated`,xy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ty=`vec3 transformedNormal = objectNormal;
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
#endif`,vy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,My=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ey=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,by="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ay=`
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
}`,wy=`#ifdef USE_ENVMAP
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
#endif`,Ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ry=`#ifdef USE_ENVMAP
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
#endif`,Cy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Iy=`#ifdef USE_ENVMAP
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
#endif`,Py=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Dy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ny=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Oy=`#ifdef USE_GRADIENTMAP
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
}`,Fy=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,By=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ky=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Gy=`#ifdef USE_ENVMAP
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
#endif`,Vy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yy=`PhysicalMaterial material;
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
#endif`,jy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,$y=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Ky=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qy=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,o0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s0=`#if defined( USE_POINTS_UV )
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
#endif`,r0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,l0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,c0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,u0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,d0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,h0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,y0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,A0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,F0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G0=`#ifndef saturate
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,V0=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,W0=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,K0=`uniform sampler2D t2D;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ex=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tx=`#include <common>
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
}`,nx=`#if DEPTH_PACKING == 3200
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
}`,ix=`#define DISTANCE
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
}`,ox=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`uniform vec3 diffuse;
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
}`,cx=`#include <common>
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
}`,fx=`uniform vec3 diffuse;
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define LAMBERT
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
}`,hx=`#define MATCAP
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
}`,px=`#define MATCAP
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
}`,mx=`#define NORMAL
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
}`,gx=`#define NORMAL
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
}`,_x=`#define PHONG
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
}`,yx=`#define PHONG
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
}`,xx=`#define STANDARD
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
}`,Tx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Ex=`uniform vec3 diffuse;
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
}`,bx=`#include <common>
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
}`,Ax=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Lx=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:$_,alphahash_pars_fragment:K_,alphamap_fragment:Z_,alphamap_pars_fragment:J_,alphatest_fragment:Q_,alphatest_pars_fragment:ey,aomap_fragment:ty,aomap_pars_fragment:ny,batching_pars_vertex:iy,batching_vertex:oy,begin_vertex:sy,beginnormal_vertex:ry,bsdfs:ay,iridescence_fragment:ly,bumpmap_pars_fragment:cy,clipping_planes_fragment:fy,clipping_planes_pars_fragment:uy,clipping_planes_pars_vertex:dy,clipping_planes_vertex:hy,color_fragment:py,color_pars_fragment:my,color_pars_vertex:gy,color_vertex:_y,common:yy,cube_uv_reflection_fragment:xy,defaultnormal_vertex:Ty,displacementmap_pars_vertex:vy,displacementmap_vertex:My,emissivemap_fragment:Sy,emissivemap_pars_fragment:Ey,colorspace_fragment:by,colorspace_pars_fragment:Ay,envmap_fragment:wy,envmap_common_pars_fragment:Ly,envmap_pars_fragment:Ry,envmap_pars_vertex:Cy,envmap_physical_pars_fragment:Gy,envmap_vertex:Iy,fog_vertex:Py,fog_pars_vertex:Dy,fog_fragment:Uy,fog_pars_fragment:Ny,gradientmap_pars_fragment:Oy,lightmap_fragment:Fy,lightmap_pars_fragment:By,lights_lambert_fragment:zy,lights_lambert_pars_fragment:Hy,lights_pars_begin:ky,lights_toon_fragment:Vy,lights_toon_pars_fragment:Wy,lights_phong_fragment:Xy,lights_phong_pars_fragment:qy,lights_physical_fragment:Yy,lights_physical_pars_fragment:jy,lights_fragment_begin:$y,lights_fragment_maps:Ky,lights_fragment_end:Zy,logdepthbuf_fragment:Jy,logdepthbuf_pars_fragment:Qy,logdepthbuf_pars_vertex:e0,logdepthbuf_vertex:t0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:o0,map_particle_pars_fragment:s0,metalnessmap_fragment:r0,metalnessmap_pars_fragment:a0,morphinstance_vertex:l0,morphcolor_vertex:c0,morphnormal_vertex:f0,morphtarget_pars_vertex:u0,morphtarget_vertex:d0,normal_fragment_begin:h0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:y0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:v0,iridescence_pars_fragment:M0,opaque_fragment:S0,packing:E0,premultiplied_alpha_fragment:b0,project_vertex:A0,dithering_fragment:w0,dithering_pars_fragment:L0,roughnessmap_fragment:R0,roughnessmap_pars_fragment:C0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:P0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:O0,skinning_vertex:F0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:H0,tonemapping_fragment:k0,tonemapping_pars_fragment:G0,transmission_fragment:V0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:j0,background_vert:$0,background_frag:K0,backgroundCube_vert:Z0,backgroundCube_frag:J0,cube_vert:Q0,cube_frag:ex,depth_vert:tx,depth_frag:nx,distanceRGBA_vert:ix,distanceRGBA_frag:ox,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:lx,meshbasic_vert:cx,meshbasic_frag:fx,meshlambert_vert:ux,meshlambert_frag:dx,meshmatcap_vert:hx,meshmatcap_frag:px,meshnormal_vert:mx,meshnormal_frag:gx,meshphong_vert:_x,meshphong_frag:yx,meshphysical_vert:xx,meshphysical_frag:Tx,meshtoon_vert:vx,meshtoon_frag:Mx,points_vert:Sx,points_frag:Ex,shadow_vert:bx,shadow_frag:Ax,sprite_vert:wx,sprite_frag:Lx},xe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Mn={basic:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new $e(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Ot([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Ot([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Ot([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new $e(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Ot([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Ot([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Ot([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Ot([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Ot([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Ot([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Ot([xe.common,xe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Ot([xe.lights,xe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Mn.physical={uniforms:Ot([Mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const ks={r:0,b:0,g:0},Ei=new Ln,Rx=new ct;function Cx(n,e,t,i,o,s,a){const r=new $e(0);let l=s===!0?0:1,c,f,u=null,d=0,p=null;function _(m,h){let b=!1,x=h.isScene===!0?h.background:null;x&&x.isTexture&&(x=(h.backgroundBlurriness>0?t:e).get(x)),x===null?v(r,l):x&&x.isColor&&(v(x,1),b=!0);const S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Lr)?(f===void 0&&(f=new gt(new Ro(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:bo(Mn.backgroundCube.uniforms),vertexShader:Mn.backgroundCube.vertexShader,fragmentShader:Mn.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(f)),Ei.copy(h.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),f.material.uniforms.envMap.value=x,f.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(Ei)),f.material.toneMapped=tt.getTransfer(x.colorSpace)!==at,(u!==x||d!==x.version||p!==n.toneMapping)&&(f.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),f.layers.enableAll(),m.unshift(f,f.geometry,f.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new gt(new ms(2,2),new hi({name:"BackgroundMaterial",uniforms:bo(Mn.background.uniforms),vertexShader:Mn.background.vertexShader,fragmentShader:Mn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,c.material.toneMapped=tt.getTransfer(x.colorSpace)!==at,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,h){m.getRGB(ks,zd(n)),i.buffers.color.setClear(ks.r,ks.g,ks.b,h,a)}return{getClearColor:function(){return r},setClearColor:function(m,h=1){r.set(m),l=h,v(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(r,l)},render:_}}function Ix(n,e,t,i){const o=n.getParameter(n.MAX_VERTEX_ATTRIBS),s=i.isWebGL2?null:e.get("OES_vertex_array_object"),a=i.isWebGL2||s!==null,r={},l=m(null);let c=l,f=!1;function u(N,te,V,ee,W){let ie=!1;if(a){const ce=v(ee,V,te);c!==ce&&(c=ce,p(c.object)),ie=h(N,ee,V,W),ie&&b(N,ee,V,W)}else{const ce=te.wireframe===!0;(c.geometry!==ee.id||c.program!==V.id||c.wireframe!==ce)&&(c.geometry=ee.id,c.program=V.id,c.wireframe=ce,ie=!0)}W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(ie||f)&&(f=!1,H(N,te,V,ee),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function d(){return i.isWebGL2?n.createVertexArray():s.createVertexArrayOES()}function p(N){return i.isWebGL2?n.bindVertexArray(N):s.bindVertexArrayOES(N)}function _(N){return i.isWebGL2?n.deleteVertexArray(N):s.deleteVertexArrayOES(N)}function v(N,te,V){const ee=V.wireframe===!0;let W=r[N.id];W===void 0&&(W={},r[N.id]=W);let ie=W[te.id];ie===void 0&&(ie={},W[te.id]=ie);let ce=ie[ee];return ce===void 0&&(ce=m(d()),ie[ee]=ce),ce}function m(N){const te=[],V=[],ee=[];for(let W=0;W<o;W++)te[W]=0,V[W]=0,ee[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:te,enabledAttributes:V,attributeDivisors:ee,object:N,attributes:{},index:null}}function h(N,te,V,ee){const W=c.attributes,ie=te.attributes;let ce=0;const ue=V.getAttributes();for(const _e in ue)if(ue[_e].location>=0){const J=W[_e];let de=ie[_e];if(de===void 0&&(_e==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),_e==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;ce++}return c.attributesNum!==ce||c.index!==ee}function b(N,te,V,ee){const W={},ie=te.attributes;let ce=0;const ue=V.getAttributes();for(const _e in ue)if(ue[_e].location>=0){let J=ie[_e];J===void 0&&(_e==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),_e==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const de={};de.attribute=J,J&&J.data&&(de.data=J.data),W[_e]=de,ce++}c.attributes=W,c.attributesNum=ce,c.index=ee}function x(){const N=c.newAttributes;for(let te=0,V=N.length;te<V;te++)N[te]=0}function S(N){P(N,0)}function P(N,te){const V=c.newAttributes,ee=c.enabledAttributes,W=c.attributeDivisors;V[N]=1,ee[N]===0&&(n.enableVertexAttribArray(N),ee[N]=1),W[N]!==te&&((i.isWebGL2?n:e.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,te),W[N]=te)}function I(){const N=c.newAttributes,te=c.enabledAttributes;for(let V=0,ee=te.length;V<ee;V++)te[V]!==N[V]&&(n.disableVertexAttribArray(V),te[V]=0)}function L(N,te,V,ee,W,ie,ce){ce===!0?n.vertexAttribIPointer(N,te,V,W,ie):n.vertexAttribPointer(N,te,V,ee,W,ie)}function H(N,te,V,ee){if(i.isWebGL2===!1&&(N.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();const W=ee.attributes,ie=V.getAttributes(),ce=te.defaultAttributeValues;for(const ue in ie){const _e=ie[ue];if(_e.location>=0){let Ue=W[ue];if(Ue===void 0&&(ue==="instanceMatrix"&&N.instanceMatrix&&(Ue=N.instanceMatrix),ue==="instanceColor"&&N.instanceColor&&(Ue=N.instanceColor)),Ue!==void 0){const J=Ue.normalized,de=Ue.itemSize,Te=t.get(Ue);if(Te===void 0)continue;const Re=Te.buffer,we=Te.type,Ee=Te.bytesPerElement,Ne=i.isWebGL2===!0&&(we===n.INT||we===n.UNSIGNED_INT||Ue.gpuType===Sd);if(Ue.isInterleavedBufferAttribute){const Ie=Ue.data,g=Ie.stride,A=Ue.offset;if(Ie.isInstancedInterleavedBuffer){for(let R=0;R<_e.locationSize;R++)P(_e.location+R,Ie.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Ie.meshPerAttribute*Ie.count)}else for(let R=0;R<_e.locationSize;R++)S(_e.location+R);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let R=0;R<_e.locationSize;R++)L(_e.location+R,de/_e.locationSize,we,J,g*Ee,(A+de/_e.locationSize*R)*Ee,Ne)}else{if(Ue.isInstancedBufferAttribute){for(let Ie=0;Ie<_e.locationSize;Ie++)P(_e.location+Ie,Ue.meshPerAttribute);N.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Ue.meshPerAttribute*Ue.count)}else for(let Ie=0;Ie<_e.locationSize;Ie++)S(_e.location+Ie);n.bindBuffer(n.ARRAY_BUFFER,Re);for(let Ie=0;Ie<_e.locationSize;Ie++)L(_e.location+Ie,de/_e.locationSize,we,J,de*Ee,de/_e.locationSize*Ie*Ee,Ne)}}else if(ce!==void 0){const J=ce[ue];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(_e.location,J);break;case 3:n.vertexAttrib3fv(_e.location,J);break;case 4:n.vertexAttrib4fv(_e.location,J);break;default:n.vertexAttrib1fv(_e.location,J)}}}}I()}function ae(){re();for(const N in r){const te=r[N];for(const V in te){const ee=te[V];for(const W in ee)_(ee[W].object),delete ee[W];delete te[V]}delete r[N]}}function M(N){if(r[N.id]===void 0)return;const te=r[N.id];for(const V in te){const ee=te[V];for(const W in ee)_(ee[W].object),delete ee[W];delete te[V]}delete r[N.id]}function w(N){for(const te in r){const V=r[te];if(V[N.id]===void 0)continue;const ee=V[N.id];for(const W in ee)_(ee[W].object),delete ee[W];delete V[N.id]}}function re(){oe(),f=!0,c!==l&&(c=l,p(c.object))}function oe(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:re,resetDefaultState:oe,dispose:ae,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:S,disableUnusedAttributes:I}}function Px(n,e,t,i){const o=i.isWebGL2;let s;function a(f){s=f}function r(f,u){n.drawArrays(s,f,u),t.update(u,s,1)}function l(f,u,d){if(d===0)return;let p,_;if(o)p=n,_="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](s,f,u,d),t.update(u,s,d)}function c(f,u,d){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<d;_++)this.render(f[_],u[_]);else{p.multiDrawArraysWEBGL(s,f,0,u,0,d);let _=0;for(let v=0;v<d;v++)_+=u[v];t.update(_,s,1)}}this.setMode=a,this.render=r,this.renderInstances=l,this.renderMultiDraw=c}function Dx(n,e,t){let i;function o(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const L=e.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const a=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let r=t.precision!==void 0?t.precision:"highp";const l=s(r);l!==r&&(console.warn("THREE.WebGLRenderer:",r,"not supported, using",l,"instead."),r=l);const c=a||e.has("WEBGL_draw_buffers"),f=t.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),h=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,S=a||e.has("OES_texture_float"),P=x&&S,I=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:o,getMaxPrecision:s,precision:r,logarithmicDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:m,maxVaryings:h,maxFragmentUniforms:b,vertexTextures:x,floatFragmentTextures:S,floatVertexTextures:P,maxSamples:I}}function Ux(n){const e=this;let t=null,i=0,o=!1,s=!1;const a=new ni,r=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||o;return o=d,i=u.length,p},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,p){const _=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,h=n.get(u);if(!o||_===null||_.length===0||s&&!m)s?f(null):c();else{const b=s?0:i,x=b*4;let S=h.clippingState||null;l.value=S,S=f(_,d,x,p);for(let P=0;P!==x;++P)S[P]=t[P];h.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,p,_){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,_!==!0||m===null){const h=p+v*4,b=d.matrixWorldInverse;r.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let x=0,S=p;x!==v;++x,S+=4)a.copy(u[x]).applyMatrix4(b,r),a.normal.toArray(m,S),m[S+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function Nx(n){let e=new WeakMap;function t(a,r){return r===qa?a.mapping=Mo:r===Ya&&(a.mapping=So),a}function i(a){if(a&&a.isTexture){const r=a.mapping;if(r===qa||r===Ya)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new X_(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",o),t(c.texture,a.mapping)}else return null}}return a}function o(a){const r=a.target;r.removeEventListener("dispose",o);const l=e.get(r);l!==void 0&&(e.delete(r),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Vd extends Hd{constructor(e=-1,t=1,i=1,o=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=o,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,o,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=o,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let s=i-e,a=i+e,r=o+t,l=o-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,r-=f*this.view.offsetY,l=r-f*this.view.height}this.projectionMatrix.makeOrthographic(s,a,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const co=4,wf=[.125,.215,.35,.446,.526,.582],Ci=20,va=new Vd,Lf=new $e;let Ma=null,Sa=0,Ea=0;const wi=(1+Math.sqrt(5))/2,ro=1/wi,Rf=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,wi,ro),new F(0,wi,-ro),new F(ro,0,wi),new F(-ro,0,wi),new F(wi,ro,0),new F(-wi,ro,0)];class Cf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,o=100){Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel(),this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,o,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ma,Sa,Ea),e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Mo||e.mapping===So?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ma=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),Ea=this._renderer.getActiveMipmapLevel();const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:ss,format:dn,colorSpace:pi,depthBuffer:!1},o=If(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=If(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ox(s)),this._blurMaterial=Fx(s,e,t)}return o}_compileMaterial(e){const t=new gt(this._lodPlanes[0],e);this._renderer.compile(t,va)}_sceneToCubeUV(e,t,i,o){const r=new nn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,d=f.toneMapping;f.getClearColor(Lf),f.toneMapping=li,f.autoClear=!1;const p=new ri({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),_=new gt(new Ro,p);let v=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Lf),v=!0);for(let h=0;h<6;h++){const b=h%3;b===0?(r.up.set(0,l[h],0),r.lookAt(c[h],0,0)):b===1?(r.up.set(0,0,l[h]),r.lookAt(0,c[h],0)):(r.up.set(0,l[h],0),r.lookAt(0,0,c[h]));const x=this._cubeSize;Gs(o,b*x,h>2?x:0,x,x),f.setRenderTarget(o),v&&f.render(_,r),f.render(e,r)}_.geometry.dispose(),_.material.dispose(),f.toneMapping=d,f.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,o=e.mapping===Mo||e.mapping===So;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pf());const s=o?this._cubemapMaterial:this._equirectMaterial,a=new gt(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=e;const l=this._cubeSize;Gs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,va)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;for(let o=1;o<this._lodPlanes.length;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Rf[(o-1)%Rf.length];this._blur(e,o-1,o,s,a)}t.autoClear=i}_blur(e,t,i,o,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,o,"latitudinal",s),this._halfBlur(a,e,i,i,o,"longitudinal",s)}_halfBlur(e,t,i,o,s,a,r){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,u=new gt(this._lodPlanes[o],c),d=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ci-1),v=s/_,m=isFinite(s)?1+Math.floor(f*v):Ci;m>Ci&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);const h=[];let b=0;for(let L=0;L<Ci;++L){const H=L/v,ae=Math.exp(-H*H/2);h.push(ae),L===0?b+=ae:L<m&&(b+=2*ae)}for(let L=0;L<h.length;L++)h[L]=h[L]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-i;const S=this._sizeLods[o],P=3*S*(o>x-co?o-x+co:0),I=4*(this._cubeSize-S);Gs(t,P,I,3*S,2*S),l.setRenderTarget(t),l.render(u,va)}}function Ox(n){const e=[],t=[],i=[];let o=n;const s=n-co+1+wf.length;for(let a=0;a<s;a++){const r=Math.pow(2,o);t.push(r);let l=1/r;a>n-co?l=wf[a-n+co-1]:a===0&&(l=0),i.push(l);const c=1/(r-2),f=-c,u=1+c,d=[f,f,u,f,u,u,f,f,u,u,f,u],p=6,_=6,v=3,m=2,h=1,b=new Float32Array(v*_*p),x=new Float32Array(m*_*p),S=new Float32Array(h*_*p);for(let I=0;I<p;I++){const L=I%3*2/3-1,H=I>2?0:-1,ae=[L,H,0,L+2/3,H,0,L+2/3,H+1,0,L,H,0,L+2/3,H+1,0,L,H+1,0];b.set(ae,v*_*I),x.set(d,m*_*I);const M=[I,I,I,I,I,I];S.set(M,h*_*I)}const P=new Ut;P.setAttribute("position",new Qt(b,v)),P.setAttribute("uv",new Qt(x,m)),P.setAttribute("faceIndex",new Qt(S,h)),e.push(P),o>co&&o--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function If(n,e,t){const i=new Fi(n,e,t);return i.texture.mapping=Lr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Gs(n,e,t,i,o){n.viewport.set(e,t,i,o),n.scissor.set(e,t,i,o)}function Fx(n,e,t){const i=new Float32Array(Ci),o=new F(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Pf(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pl(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Df(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Pl(){return`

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
	`}function Bx(n){let e=new WeakMap,t=null;function i(r){if(r&&r.isTexture){const l=r.mapping,c=l===qa||l===Ya,f=l===Mo||l===So;if(c||f)if(r.isRenderTargetTexture&&r.needsPMREMUpdate===!0){r.needsPMREMUpdate=!1;let u=e.get(r);return t===null&&(t=new Cf(n)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),e.set(r,u),u.texture}else{if(e.has(r))return e.get(r).texture;{const u=r.image;if(c&&u&&u.height>0||f&&u&&o(u)){t===null&&(t=new Cf(n));const d=c?t.fromEquirectangular(r):t.fromCubemap(r);return e.set(r,d),r.addEventListener("dispose",s),d.texture}else return null}}}return r}function o(r){let l=0;const c=6;for(let f=0;f<c;f++)r[f]!==void 0&&l++;return l===c}function s(r){const l=r.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function zx(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let o;switch(i){case"WEBGL_depth_texture":o=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=n.getExtension(i)}return e[i]=o,o}return{has:function(i){return t(i)!==null},init:function(i){i.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(i){const o=t(i);return o===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),o}}}function Hx(n,e,t,i){const o={},s=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);for(const _ in d.morphAttributes){const v=d.morphAttributes[_];for(let m=0,h=v.length;m<h;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete o[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function r(u,d){return o[d.id]===!0||(d.addEventListener("dispose",a),o[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const _ in d)e.update(d[_],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const _ in p){const v=p[_];for(let m=0,h=v.length;m<h;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,_=u.attributes.position;let v=0;if(p!==null){const b=p.array;v=p.version;for(let x=0,S=b.length;x<S;x+=3){const P=b[x+0],I=b[x+1],L=b[x+2];d.push(P,I,I,L,L,P)}}else if(_!==void 0){const b=_.array;v=_.version;for(let x=0,S=b.length/3-1;x<S;x+=3){const P=x+0,I=x+1,L=x+2;d.push(P,I,I,L,L,P)}}else return;const m=new(Pd(d)?Bd:Fd)(d,1);m.version=v;const h=s.get(u);h&&e.remove(h),s.set(u,m)}function f(u){const d=s.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:l,getWireframeAttribute:f}}function kx(n,e,t,i){const o=i.isWebGL2;let s;function a(p){s=p}let r,l;function c(p){r=p.type,l=p.bytesPerElement}function f(p,_){n.drawElements(s,_,r,p*l),t.update(_,s,1)}function u(p,_,v){if(v===0)return;let m,h;if(o)m=n,h="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),h="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[h](s,_,r,p*l,v),t.update(_,s,v)}function d(p,_,v){if(v===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<v;h++)this.render(p[h]/l,_[h]);else{m.multiDrawElementsWEBGL(s,_,0,r,p,0,v);let h=0;for(let b=0;b<v;b++)h+=_[b];t.update(h,s,1)}}this.setMode=a,this.setIndex=c,this.render=f,this.renderInstances=u,this.renderMultiDraw=d}function Gx(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,r){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=r*(s/3);break;case n.LINES:t.lines+=r*(s/2);break;case n.LINE_STRIP:t.lines+=r*(s-1);break;case n.LINE_LOOP:t.lines+=r*s;break;case n.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:i}}function Vx(n,e){return n[0]-e[0]}function Wx(n,e){return Math.abs(e[1])-Math.abs(n[1])}function Xx(n,e,t){const i={},o=new Float32Array(8),s=new WeakMap,a=new Et,r=[];for(let c=0;c<8;c++)r[c]=[c,0];function l(c,f,u){const d=c.morphTargetInfluences;if(e.isWebGL2===!0){const _=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,v=_!==void 0?_.length:0;let m=s.get(f);if(m===void 0||m.count!==v){let oe=function(){w.dispose(),s.delete(f),f.removeEventListener("dispose",oe)};var p=oe;m!==void 0&&m.texture.dispose();const h=f.morphAttributes.position!==void 0,b=f.morphAttributes.normal!==void 0,x=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],P=f.morphAttributes.normal||[],I=f.morphAttributes.color||[];let L=0;h===!0&&(L=1),b===!0&&(L=2),x===!0&&(L=3);let H=f.attributes.position.count*L,ae=1;H>e.maxTextureSize&&(ae=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const M=new Float32Array(H*ae*4*v),w=new Nd(M,H,ae,v);w.type=Gn,w.needsUpdate=!0;const re=L*4;for(let N=0;N<v;N++){const te=S[N],V=P[N],ee=I[N],W=H*ae*4*N;for(let ie=0;ie<te.count;ie++){const ce=ie*re;h===!0&&(a.fromBufferAttribute(te,ie),M[W+ce+0]=a.x,M[W+ce+1]=a.y,M[W+ce+2]=a.z,M[W+ce+3]=0),b===!0&&(a.fromBufferAttribute(V,ie),M[W+ce+4]=a.x,M[W+ce+5]=a.y,M[W+ce+6]=a.z,M[W+ce+7]=0),x===!0&&(a.fromBufferAttribute(ee,ie),M[W+ce+8]=a.x,M[W+ce+9]=a.y,M[W+ce+10]=a.z,M[W+ce+11]=ee.itemSize===4?a.w:1)}}m={count:v,texture:w,size:new se(H,ae)},s.set(f,m),f.addEventListener("dispose",oe)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,t);else{let h=0;for(let x=0;x<d.length;x++)h+=d[x];const b=f.morphTargetsRelative?1:1-h;u.getUniforms().setValue(n,"morphTargetBaseInfluence",b),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(n,"morphTargetsTextureSize",m.size)}else{const _=d===void 0?0:d.length;let v=i[f.id];if(v===void 0||v.length!==_){v=[];for(let S=0;S<_;S++)v[S]=[S,0];i[f.id]=v}for(let S=0;S<_;S++){const P=v[S];P[0]=S,P[1]=d[S]}v.sort(Wx);for(let S=0;S<8;S++)S<_&&v[S][1]?(r[S][0]=v[S][0],r[S][1]=v[S][1]):(r[S][0]=Number.MAX_SAFE_INTEGER,r[S][1]=0);r.sort(Vx);const m=f.morphAttributes.position,h=f.morphAttributes.normal;let b=0;for(let S=0;S<8;S++){const P=r[S],I=P[0],L=P[1];I!==Number.MAX_SAFE_INTEGER&&L?(m&&f.getAttribute("morphTarget"+S)!==m[I]&&f.setAttribute("morphTarget"+S,m[I]),h&&f.getAttribute("morphNormal"+S)!==h[I]&&f.setAttribute("morphNormal"+S,h[I]),o[S]=L,b+=L):(m&&f.hasAttribute("morphTarget"+S)===!0&&f.deleteAttribute("morphTarget"+S),h&&f.hasAttribute("morphNormal"+S)===!0&&f.deleteAttribute("morphNormal"+S),o[S]=0)}const x=f.morphTargetsRelative?1:1-b;u.getUniforms().setValue(n,"morphTargetBaseInfluence",x),u.getUniforms().setValue(n,"morphTargetInfluences",o)}}return{update:l}}function qx(n,e,t,i){let o=new WeakMap;function s(l){const c=i.render.frame,f=l.geometry,u=e.get(l,f);if(o.get(u)!==c&&(e.update(u),o.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),o.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),o.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;o.get(d)!==c&&(d.update(),o.set(d,c))}return u}function a(){o=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Wd extends jt{constructor(e,t,i,o,s,a,r,l,c,f){if(f=f!==void 0?f:Ni,f!==Ni&&f!==Eo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&f===Ni&&(i=si),i===void 0&&f===Eo&&(i=Ui),super(null,o,s,a,r,l,f,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Bt,this.minFilter=l!==void 0?l:Bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Xd=new jt,qd=new Wd(1,1);qd.compareFunction=Id;const Yd=new Nd,jd=new L_,$d=new kd,Uf=[],Nf=[],Of=new Float32Array(16),Ff=new Float32Array(9),Bf=new Float32Array(4);function Co(n,e,t){const i=n[0];if(i<=0||i>0)return n;const o=e*t;let s=Uf[o];if(s===void 0&&(s=new Float32Array(o),Uf[o]=s),e!==0){i.toArray(s,0);for(let a=1,r=0;a!==e;++a)r+=t,n[a].toArray(s,r)}return s}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function vt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Pr(n,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Yx(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function jx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),vt(t,e)}}function $x(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),vt(t,e)}}function Kx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),vt(t,e)}}function Zx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(Tt(t,i))return;Bf.set(i),n.uniformMatrix2fv(this.addr,!1,Bf),vt(t,i)}}function Jx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(Tt(t,i))return;Ff.set(i),n.uniformMatrix3fv(this.addr,!1,Ff),vt(t,i)}}function Qx(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(Tt(t,i))return;Of.set(i),n.uniformMatrix4fv(this.addr,!1,Of),vt(t,i)}}function eT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function tT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),vt(t,e)}}function nT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),vt(t,e)}}function iT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),vt(t,e)}}function oT(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function sT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),vt(t,e)}}function rT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),vt(t,e)}}function aT(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),vt(t,e)}}function lT(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o);const s=this.type===n.SAMPLER_2D_SHADOW?qd:Xd;t.setTexture2D(e||s,o)}function cT(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture3D(e||jd,o)}function fT(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTextureCube(e||$d,o)}function uT(n,e,t){const i=this.cache,o=t.allocateTextureUnit();i[0]!==o&&(n.uniform1i(this.addr,o),i[0]=o),t.setTexture2DArray(e||Yd,o)}function dT(n){switch(n){case 5126:return Yx;case 35664:return jx;case 35665:return $x;case 35666:return Kx;case 35674:return Zx;case 35675:return Jx;case 35676:return Qx;case 5124:case 35670:return eT;case 35667:case 35671:return tT;case 35668:case 35672:return nT;case 35669:case 35673:return iT;case 5125:return oT;case 36294:return sT;case 36295:return rT;case 36296:return aT;case 35678:case 36198:case 36298:case 36306:case 35682:return lT;case 35679:case 36299:case 36307:return cT;case 35680:case 36300:case 36308:case 36293:return fT;case 36289:case 36303:case 36311:case 36292:return uT}}function hT(n,e){n.uniform1fv(this.addr,e)}function pT(n,e){const t=Co(e,this.size,2);n.uniform2fv(this.addr,t)}function mT(n,e){const t=Co(e,this.size,3);n.uniform3fv(this.addr,t)}function gT(n,e){const t=Co(e,this.size,4);n.uniform4fv(this.addr,t)}function _T(n,e){const t=Co(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function yT(n,e){const t=Co(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function xT(n,e){const t=Co(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function TT(n,e){n.uniform1iv(this.addr,e)}function vT(n,e){n.uniform2iv(this.addr,e)}function MT(n,e){n.uniform3iv(this.addr,e)}function ST(n,e){n.uniform4iv(this.addr,e)}function ET(n,e){n.uniform1uiv(this.addr,e)}function bT(n,e){n.uniform2uiv(this.addr,e)}function AT(n,e){n.uniform3uiv(this.addr,e)}function wT(n,e){n.uniform4uiv(this.addr,e)}function LT(n,e,t){const i=this.cache,o=e.length,s=Pr(t,o);Tt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));for(let a=0;a!==o;++a)t.setTexture2D(e[a]||Xd,s[a])}function RT(n,e,t){const i=this.cache,o=e.length,s=Pr(t,o);Tt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));for(let a=0;a!==o;++a)t.setTexture3D(e[a]||jd,s[a])}function CT(n,e,t){const i=this.cache,o=e.length,s=Pr(t,o);Tt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));for(let a=0;a!==o;++a)t.setTextureCube(e[a]||$d,s[a])}function IT(n,e,t){const i=this.cache,o=e.length,s=Pr(t,o);Tt(i,s)||(n.uniform1iv(this.addr,s),vt(i,s));for(let a=0;a!==o;++a)t.setTexture2DArray(e[a]||Yd,s[a])}function PT(n){switch(n){case 5126:return hT;case 35664:return pT;case 35665:return mT;case 35666:return gT;case 35674:return _T;case 35675:return yT;case 35676:return xT;case 5124:case 35670:return TT;case 35667:case 35671:return vT;case 35668:case 35672:return MT;case 35669:case 35673:return ST;case 5125:return ET;case 36294:return bT;case 36295:return AT;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return LT;case 35679:case 36299:case 36307:return RT;case 35680:case 36300:case 36308:case 36293:return CT;case 36289:case 36303:case 36311:case 36292:return IT}}class DT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dT(t.type)}}class UT{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PT(t.type)}}class NT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const o=this.seq;for(let s=0,a=o.length;s!==a;++s){const r=o[s];r.setValue(e,t[r.id],i)}}}const ba=/(\w+)(\])?(\[|\.)?/g;function zf(n,e){n.seq.push(e),n.map[e.id]=e}function OT(n,e,t){const i=n.name,o=i.length;for(ba.lastIndex=0;;){const s=ba.exec(i),a=ba.lastIndex;let r=s[1];const l=s[2]==="]",c=s[3];if(l&&(r=r|0),c===void 0||c==="["&&a+2===o){zf(t,c===void 0?new DT(r,n,e):new UT(r,n,e));break}else{let u=t.map[r];u===void 0&&(u=new NT(r),zf(t,u)),t=u}}}class nr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const s=e.getActiveUniform(t,o),a=e.getUniformLocation(t,s.name);OT(s,a,this)}}setValue(e,t,i,o){const s=this.map[t];s!==void 0&&s.setValue(e,i,o)}setOptional(e,t,i){const o=t[i];o!==void 0&&this.setValue(e,i,o)}static upload(e,t,i,o){for(let s=0,a=t.length;s!==a;++s){const r=t[s],l=i[r.id];l.needsUpdate!==!1&&r.setValue(e,l.value,o)}}static seqWithValue(e,t){const i=[];for(let o=0,s=e.length;o!==s;++o){const a=e[o];a.id in t&&i.push(a)}return i}}function Hf(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const FT=37297;let BT=0;function zT(n,e){const t=n.split(`
`),i=[],o=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=o;a<s;a++){const r=a+1;i.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return i.join(`
`)}function HT(n){const e=tt.getPrimaries(tt.workingColorSpace),t=tt.getPrimaries(n);let i;switch(e===t?i="":e===hr&&t===dr?i="LinearDisplayP3ToLinearSRGB":e===dr&&t===hr&&(i="LinearSRGBToLinearDisplayP3"),n){case pi:case Rr:return[i,"LinearTransferOETF"];case xn:case Rl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function kf(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),o=n.getShaderInfoLog(e).trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+o+`

`+zT(n.getShaderSource(e),a)}else return o}function kT(n,e){const t=HT(e);return`vec4 ${n}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function GT(n,e){let t;switch(e){case $g:t="Linear";break;case Kg:t="Reinhard";break;case Zg:t="OptimizedCineon";break;case Jg:t="ACESFilmic";break;case e_:t="AgX";break;case t_:t="Neutral";break;case Qg:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function VT(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(fo).join(`
`)}function WT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fo).join(`
`)}function XT(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qT(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let o=0;o<i;o++){const s=n.getActiveAttrib(e,o),a=s.name;let r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:r}}return t}function fo(n){return n!==""}function Gf(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qa(n){return n.replace(YT,$T)}const jT=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function $T(n,e){let t=We[e];if(t===void 0){const i=jT.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qa(t)}const KT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(n){return n.replace(KT,ZT)}function ZT(n,e,t,i){let o="";for(let s=parseInt(e);s<parseInt(t);s++)o+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return o}function Xf(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(e+=`precision ${n.precision} sampler3D;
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
		`),n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function JT(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Td?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(e="SHADOWMAP_TYPE_VSM"),e}function QT(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Mo:case So:e="ENVMAP_TYPE_CUBE";break;case Lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ev(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case So:e="ENVMAP_MODE_REFRACTION";break}return e}function tv(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case vd:e="ENVMAP_BLENDING_MULTIPLY";break;case Yg:e="ENVMAP_BLENDING_MIX";break;case jg:e="ENVMAP_BLENDING_ADD";break}return e}function nv(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function iv(n,e,t,i){const o=n.getContext(),s=t.defines;let a=t.vertexShader,r=t.fragmentShader;const l=JT(t),c=QT(t),f=ev(t),u=tv(t),d=nv(t),p=t.isWebGL2?"":VT(t),_=WT(t),v=XT(s),m=o.createProgram();let h,b,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(fo).join(`
`),h.length>0&&(h+=`
`),b=[p,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(fo).join(`
`),b.length>0&&(b+=`
`)):(h=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fo).join(`
`),b=[p,Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?We.tonemapping_pars_fragment:"",t.toneMapping!==li?GT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,kT("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fo).join(`
`)),a=Qa(a),a=Gf(a,t),a=Vf(a,t),r=Qa(r),r=Gf(r,t),r=Vf(r,t),a=Wf(a),r=Wf(r),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,h=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+h,b=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===af?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===af?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const S=x+h+a,P=x+b+r,I=Hf(o,o.VERTEX_SHADER,S),L=Hf(o,o.FRAGMENT_SHADER,P);o.attachShader(m,I),o.attachShader(m,L),t.index0AttributeName!==void 0?o.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(m,0,"position"),o.linkProgram(m);function H(re){if(n.debug.checkShaderErrors){const oe=o.getProgramInfoLog(m).trim(),N=o.getShaderInfoLog(I).trim(),te=o.getShaderInfoLog(L).trim();let V=!0,ee=!0;if(o.getProgramParameter(m,o.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(o,m,I,L);else{const W=kf(o,I,"vertex"),ie=kf(o,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(m,o.VALIDATE_STATUS)+`

Material Name: `+re.name+`
Material Type: `+re.type+`

Program Info Log: `+oe+`
`+W+`
`+ie)}else oe!==""?console.warn("THREE.WebGLProgram: Program Info Log:",oe):(N===""||te==="")&&(ee=!1);ee&&(re.diagnostics={runnable:V,programLog:oe,vertexShader:{log:N,prefix:h},fragmentShader:{log:te,prefix:b}})}o.deleteShader(I),o.deleteShader(L),ae=new nr(o,m),M=qT(o,m)}let ae;this.getUniforms=function(){return ae===void 0&&H(this),ae};let M;this.getAttributes=function(){return M===void 0&&H(this),M};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=o.getProgramParameter(m,FT)),w},this.destroy=function(){i.releaseStatesOfProgram(this),o.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BT++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=L,this}let ov=0;class sv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,o=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(o)===!1&&(a.add(o),o.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new rv(e),t.set(e,i)),i}}class rv{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}}function av(n,e,t,i,o,s,a){const r=new Cl,l=new sv,c=new Set,f=[],u=o.isWebGL2,d=o.logarithmicDepthBuffer,p=o.vertexTextures;let _=o.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return c.add(M),M===0?"uv":`uv${M}`}function h(M,w,re,oe,N){const te=oe.fog,V=N.geometry,ee=M.isMeshStandardMaterial?oe.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||ee),ie=W&&W.mapping===Lr?W.image.height:null,ce=v[M.type];M.precision!==null&&(_=o.getMaxPrecision(M.precision),_!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",_,"instead."));const ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,_e=ue!==void 0?ue.length:0;let Ue=0;V.morphAttributes.position!==void 0&&(Ue=1),V.morphAttributes.normal!==void 0&&(Ue=2),V.morphAttributes.color!==void 0&&(Ue=3);let J,de,Te,Re;if(ce){const Qe=Mn[ce];J=Qe.vertexShader,de=Qe.fragmentShader}else J=M.vertexShader,de=M.fragmentShader,l.update(M),Te=l.getVertexShaderID(M),Re=l.getFragmentShaderID(M);const we=n.getRenderTarget(),Ee=N.isInstancedMesh===!0,Ne=N.isBatchedMesh===!0,Ie=!!M.map,g=!!M.matcap,A=!!W,R=!!M.aoMap,B=!!M.lightMap,D=!!M.bumpMap,k=!!M.normalMap,q=!!M.displacementMap,j=!!M.emissiveMap,ne=!!M.metalnessMap,T=!!M.roughnessMap,y=M.anisotropy>0,O=M.clearcoat>0,z=M.iridescence>0,$=M.sheen>0,Q=M.transmission>0,ve=y&&!!M.anisotropyMap,ye=O&&!!M.clearcoatMap,fe=O&&!!M.clearcoatNormalMap,pe=O&&!!M.clearcoatRoughnessMap,Pe=z&&!!M.iridescenceMap,he=z&&!!M.iridescenceThicknessMap,et=$&&!!M.sheenColorMap,ze=$&&!!M.sheenRoughnessMap,be=!!M.specularMap,Me=!!M.specularColorMap,Ce=!!M.specularIntensityMap,C=Q&&!!M.transmissionMap,le=Q&&!!M.thicknessMap,Le=!!M.gradientMap,U=!!M.alphaMap,ge=M.alphaTest>0,X=!!M.alphaHash,me=!!M.extensions;let Se=li;M.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(Se=n.toneMapping);const Ye={isWebGL2:u,shaderID:ce,shaderType:M.type,shaderName:M.name,vertexShader:J,fragmentShader:de,defines:M.defines,customVertexShaderID:Te,customFragmentShaderID:Re,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:_,batching:Ne,instancing:Ee,instancingColor:Ee&&N.instanceColor!==null,instancingMorph:Ee&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:pi,alphaToCoverage:!!M.alphaToCoverage,map:Ie,matcap:g,envMap:A,envMapMode:A&&W.mapping,envMapCubeUVHeight:ie,aoMap:R,lightMap:B,bumpMap:D,normalMap:k,displacementMap:p&&q,emissiveMap:j,normalMapObjectSpace:k&&M.normalMapType===d_,normalMapTangentSpace:k&&M.normalMapType===Cd,metalnessMap:ne,roughnessMap:T,anisotropy:y,anisotropyMap:ve,clearcoat:O,clearcoatMap:ye,clearcoatNormalMap:fe,clearcoatRoughnessMap:pe,iridescence:z,iridescenceMap:Pe,iridescenceThicknessMap:he,sheen:$,sheenColorMap:et,sheenRoughnessMap:ze,specularMap:be,specularColorMap:Me,specularIntensityMap:Ce,transmission:Q,transmissionMap:C,thicknessMap:le,gradientMap:Le,opaque:M.transparent===!1&&M.blending===yo&&M.alphaToCoverage===!1,alphaMap:U,alphaTest:ge,alphaHash:X,combine:M.combine,mapUv:Ie&&m(M.map.channel),aoMapUv:R&&m(M.aoMap.channel),lightMapUv:B&&m(M.lightMap.channel),bumpMapUv:D&&m(M.bumpMap.channel),normalMapUv:k&&m(M.normalMap.channel),displacementMapUv:q&&m(M.displacementMap.channel),emissiveMapUv:j&&m(M.emissiveMap.channel),metalnessMapUv:ne&&m(M.metalnessMap.channel),roughnessMapUv:T&&m(M.roughnessMap.channel),anisotropyMapUv:ve&&m(M.anisotropyMap.channel),clearcoatMapUv:ye&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:et&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:ze&&m(M.sheenRoughnessMap.channel),specularMapUv:be&&m(M.specularMap.channel),specularColorMapUv:Me&&m(M.specularColorMap.channel),specularIntensityMapUv:Ce&&m(M.specularIntensityMap.channel),transmissionMapUv:C&&m(M.transmissionMap.channel),thicknessMapUv:le&&m(M.thicknessMap.channel),alphaMapUv:U&&m(M.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(k||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ie||U),fog:!!te,useFog:M.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Ue,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&re.length>0,shadowMapType:n.shadowMap.type,toneMapping:Se,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ie&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===at,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===on,flipSided:M.side===Yt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:me&&M.extensions.derivatives===!0,extensionFragDepth:me&&M.extensions.fragDepth===!0,extensionDrawBuffers:me&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:me&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:me&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:me&&M.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ye.vertexUv1s=c.has(1),Ye.vertexUv2s=c.has(2),Ye.vertexUv3s=c.has(3),c.clear(),Ye}function b(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const re in M.defines)w.push(re),w.push(M.defines[re]);return M.isRawShaderMaterial===!1&&(x(w,M),S(w,M),w.push(n.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function x(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapCubeUVHeight),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.morphAttributeCount),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function S(M,w){r.disableAll(),w.isWebGL2&&r.enable(0),w.supportsVertexTextures&&r.enable(1),w.instancing&&r.enable(2),w.instancingColor&&r.enable(3),w.instancingMorph&&r.enable(4),w.matcap&&r.enable(5),w.envMap&&r.enable(6),w.normalMapObjectSpace&&r.enable(7),w.normalMapTangentSpace&&r.enable(8),w.clearcoat&&r.enable(9),w.iridescence&&r.enable(10),w.alphaTest&&r.enable(11),w.vertexColors&&r.enable(12),w.vertexAlphas&&r.enable(13),w.vertexUv1s&&r.enable(14),w.vertexUv2s&&r.enable(15),w.vertexUv3s&&r.enable(16),w.vertexTangents&&r.enable(17),w.anisotropy&&r.enable(18),w.alphaHash&&r.enable(19),w.batching&&r.enable(20),M.push(r.mask),r.disableAll(),w.fog&&r.enable(0),w.useFog&&r.enable(1),w.flatShading&&r.enable(2),w.logarithmicDepthBuffer&&r.enable(3),w.skinning&&r.enable(4),w.morphTargets&&r.enable(5),w.morphNormals&&r.enable(6),w.morphColors&&r.enable(7),w.premultipliedAlpha&&r.enable(8),w.shadowMapEnabled&&r.enable(9),w.useLegacyLights&&r.enable(10),w.doubleSided&&r.enable(11),w.flipSided&&r.enable(12),w.useDepthPacking&&r.enable(13),w.dithering&&r.enable(14),w.transmission&&r.enable(15),w.sheen&&r.enable(16),w.opaque&&r.enable(17),w.pointsUvs&&r.enable(18),w.decodeVideoTexture&&r.enable(19),w.alphaToCoverage&&r.enable(20),M.push(r.mask)}function P(M){const w=v[M.type];let re;if(w){const oe=Mn[w];re=k_.clone(oe.uniforms)}else re=M.uniforms;return re}function I(M,w){let re;for(let oe=0,N=f.length;oe<N;oe++){const te=f[oe];if(te.cacheKey===w){re=te,++re.usedTimes;break}}return re===void 0&&(re=new iv(n,w,M,s),f.push(re)),re}function L(M){if(--M.usedTimes===0){const w=f.indexOf(M);f[w]=f[f.length-1],f.pop(),M.destroy()}}function H(M){l.remove(M)}function ae(){l.dispose()}return{getParameters:h,getProgramCacheKey:b,getUniforms:P,acquireProgram:I,releaseProgram:L,releaseShaderCache:H,programs:f,dispose:ae}}function lv(){let n=new WeakMap;function e(s){let a=n.get(s);return a===void 0&&(a={},n.set(s,a)),a}function t(s){n.delete(s)}function i(s,a,r){n.get(s)[a]=r}function o(){n=new WeakMap}return{get:e,remove:t,update:i,dispose:o}}function cv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function qf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Yf(){const n=[];let e=0;const t=[],i=[],o=[];function s(){e=0,t.length=0,i.length=0,o.length=0}function a(u,d,p,_,v,m){let h=n[e];return h===void 0?(h={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:v,group:m},n[e]=h):(h.id=u.id,h.object=u,h.geometry=d,h.material=p,h.groupOrder=_,h.renderOrder=u.renderOrder,h.z=v,h.group=m),e++,h}function r(u,d,p,_,v,m){const h=a(u,d,p,_,v,m);p.transmission>0?i.push(h):p.transparent===!0?o.push(h):t.push(h)}function l(u,d,p,_,v,m){const h=a(u,d,p,_,v,m);p.transmission>0?i.unshift(h):p.transparent===!0?o.unshift(h):t.unshift(h)}function c(u,d){t.length>1&&t.sort(u||cv),i.length>1&&i.sort(d||qf),o.length>1&&o.sort(d||qf)}function f(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:o,init:s,push:r,unshift:l,finish:f,sort:c}}function fv(){let n=new WeakMap;function e(i,o){const s=n.get(i);let a;return s===void 0?(a=new Yf,n.set(i,[a])):o>=s.length?(a=new Yf,s.push(a)):a=s[o],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function uv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new $e};break;case"SpotLight":t={position:new F,direction:new F,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function dv(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let hv=0;function pv(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function mv(n,e){const t=new uv,i=dv(),o={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)o.probe.push(new F);const s=new F,a=new ct,r=new ct;function l(f,u){let d=0,p=0,_=0;for(let re=0;re<9;re++)o.probe[re].set(0,0,0);let v=0,m=0,h=0,b=0,x=0,S=0,P=0,I=0,L=0,H=0,ae=0;f.sort(pv);const M=u===!0?Math.PI:1;for(let re=0,oe=f.length;re<oe;re++){const N=f[re],te=N.color,V=N.intensity,ee=N.distance,W=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=te.r*V*M,p+=te.g*V*M,_+=te.b*V*M;else if(N.isLightProbe){for(let ie=0;ie<9;ie++)o.probe[ie].addScaledVector(N.sh.coefficients[ie],V);ae++}else if(N.isDirectionalLight){const ie=t.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity*M),N.castShadow){const ce=N.shadow,ue=i.get(N);ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,o.directionalShadow[v]=ue,o.directionalShadowMap[v]=W,o.directionalShadowMatrix[v]=N.shadow.matrix,S++}o.directional[v]=ie,v++}else if(N.isSpotLight){const ie=t.get(N);ie.position.setFromMatrixPosition(N.matrixWorld),ie.color.copy(te).multiplyScalar(V*M),ie.distance=ee,ie.coneCos=Math.cos(N.angle),ie.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ie.decay=N.decay,o.spot[h]=ie;const ce=N.shadow;if(N.map&&(o.spotLightMap[L]=N.map,L++,ce.updateMatrices(N),N.castShadow&&H++),o.spotLightMatrix[h]=ce.matrix,N.castShadow){const ue=i.get(N);ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,o.spotShadow[h]=ue,o.spotShadowMap[h]=W,I++}h++}else if(N.isRectAreaLight){const ie=t.get(N);ie.color.copy(te).multiplyScalar(V),ie.halfWidth.set(N.width*.5,0,0),ie.halfHeight.set(0,N.height*.5,0),o.rectArea[b]=ie,b++}else if(N.isPointLight){const ie=t.get(N);if(ie.color.copy(N.color).multiplyScalar(N.intensity*M),ie.distance=N.distance,ie.decay=N.decay,N.castShadow){const ce=N.shadow,ue=i.get(N);ue.shadowBias=ce.bias,ue.shadowNormalBias=ce.normalBias,ue.shadowRadius=ce.radius,ue.shadowMapSize=ce.mapSize,ue.shadowCameraNear=ce.camera.near,ue.shadowCameraFar=ce.camera.far,o.pointShadow[m]=ue,o.pointShadowMap[m]=W,o.pointShadowMatrix[m]=N.shadow.matrix,P++}o.point[m]=ie,m++}else if(N.isHemisphereLight){const ie=t.get(N);ie.skyColor.copy(N.color).multiplyScalar(V*M),ie.groundColor.copy(N.groundColor).multiplyScalar(V*M),o.hemi[x]=ie,x++}}b>0&&(e.isWebGL2?n.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=xe.LTC_FLOAT_1,o.rectAreaLTC2=xe.LTC_FLOAT_2):(o.rectAreaLTC1=xe.LTC_HALF_1,o.rectAreaLTC2=xe.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(o.rectAreaLTC1=xe.LTC_FLOAT_1,o.rectAreaLTC2=xe.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(o.rectAreaLTC1=xe.LTC_HALF_1,o.rectAreaLTC2=xe.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),o.ambient[0]=d,o.ambient[1]=p,o.ambient[2]=_;const w=o.hash;(w.directionalLength!==v||w.pointLength!==m||w.spotLength!==h||w.rectAreaLength!==b||w.hemiLength!==x||w.numDirectionalShadows!==S||w.numPointShadows!==P||w.numSpotShadows!==I||w.numSpotMaps!==L||w.numLightProbes!==ae)&&(o.directional.length=v,o.spot.length=h,o.rectArea.length=b,o.point.length=m,o.hemi.length=x,o.directionalShadow.length=S,o.directionalShadowMap.length=S,o.pointShadow.length=P,o.pointShadowMap.length=P,o.spotShadow.length=I,o.spotShadowMap.length=I,o.directionalShadowMatrix.length=S,o.pointShadowMatrix.length=P,o.spotLightMatrix.length=I+L-H,o.spotLightMap.length=L,o.numSpotLightShadowsWithMaps=H,o.numLightProbes=ae,w.directionalLength=v,w.pointLength=m,w.spotLength=h,w.rectAreaLength=b,w.hemiLength=x,w.numDirectionalShadows=S,w.numPointShadows=P,w.numSpotShadows=I,w.numSpotMaps=L,w.numLightProbes=ae,o.version=hv++)}function c(f,u){let d=0,p=0,_=0,v=0,m=0;const h=u.matrixWorldInverse;for(let b=0,x=f.length;b<x;b++){const S=f[b];if(S.isDirectionalLight){const P=o.directional[d];P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(h),d++}else if(S.isSpotLight){const P=o.spot[_];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(h),P.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(h),_++}else if(S.isRectAreaLight){const P=o.rectArea[v];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(h),r.identity(),a.copy(S.matrixWorld),a.premultiply(h),r.extractRotation(a),P.halfWidth.set(S.width*.5,0,0),P.halfHeight.set(0,S.height*.5,0),P.halfWidth.applyMatrix4(r),P.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){const P=o.point[p];P.position.setFromMatrixPosition(S.matrixWorld),P.position.applyMatrix4(h),p++}else if(S.isHemisphereLight){const P=o.hemi[m];P.direction.setFromMatrixPosition(S.matrixWorld),P.direction.transformDirection(h),m++}}}return{setup:l,setupView:c,state:o}}function jf(n,e){const t=new mv(n,e),i=[],o=[];function s(){i.length=0,o.length=0}function a(u){i.push(u)}function r(u){o.push(u)}function l(u){t.setup(i,u)}function c(u){t.setupView(i,u)}return{init:s,state:{lightsArray:i,shadowsArray:o,lights:t},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:r}}function gv(n,e){let t=new WeakMap;function i(s,a=0){const r=t.get(s);let l;return r===void 0?(l=new jf(n,e),t.set(s,[l])):a>=r.length?(l=new jf(n,e),r.push(l)):l=r[a],l}function o(){t=new WeakMap}return{get:i,dispose:o}}class _v extends Lo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class yv extends Lo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`;function vv(n,e,t){let i=new Il;const o=new se,s=new se,a=new Et,r=new _v({depthPacking:u_}),l=new yv,c={},f=t.maxTextureSize,u={[di]:Yt,[Yt]:di,[on]:on},d=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:xv,fragmentShader:Tv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new Ut;_.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new gt(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xd;let h=this.type;this.render=function(I,L,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;const ae=n.getRenderTarget(),M=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),re=n.state;re.setBlending(ai),re.buffers.color.setClear(1,1,1,1),re.buffers.depth.setTest(!0),re.setScissorTest(!1);const oe=h!==Fn&&this.type===Fn,N=h===Fn&&this.type!==Fn;for(let te=0,V=I.length;te<V;te++){const ee=I[te],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const ie=W.getFrameExtents();if(o.multiply(ie),s.copy(W.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(s.x=Math.floor(f/ie.x),o.x=s.x*ie.x,W.mapSize.x=s.x),o.y>f&&(s.y=Math.floor(f/ie.y),o.y=s.y*ie.y,W.mapSize.y=s.y)),W.map===null||oe===!0||N===!0){const ue=this.type!==Fn?{minFilter:Bt,magFilter:Bt}:{};W.map!==null&&W.map.dispose(),W.map=new Fi(o.x,o.y,ue),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ce=W.getViewportCount();for(let ue=0;ue<ce;ue++){const _e=W.getViewport(ue);a.set(s.x*_e.x,s.y*_e.y,s.x*_e.z,s.y*_e.w),re.viewport(a),W.updateMatrices(ee,ue),i=W.getFrustum(),S(L,H,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Fn&&b(W,H),W.needsUpdate=!1}h=this.type,m.needsUpdate=!1,n.setRenderTarget(ae,M,w)};function b(I,L){const H=e.update(v);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Fi(o.x,o.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,H,d,v,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,H,p,v,null)}function x(I,L,H,ae){let M=null;const w=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(w!==void 0)M=w;else if(M=H.isPointLight===!0?l:r,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){const re=M.uuid,oe=L.uuid;let N=c[re];N===void 0&&(N={},c[re]=N);let te=N[oe];te===void 0&&(te=M.clone(),N[oe]=te,L.addEventListener("dispose",P)),M=te}if(M.visible=L.visible,M.wireframe=L.wireframe,ae===Fn?M.side=L.shadowSide!==null?L.shadowSide:L.side:M.side=L.shadowSide!==null?L.shadowSide:u[L.side],M.alphaMap=L.alphaMap,M.alphaTest=L.alphaTest,M.map=L.map,M.clipShadows=L.clipShadows,M.clippingPlanes=L.clippingPlanes,M.clipIntersection=L.clipIntersection,M.displacementMap=L.displacementMap,M.displacementScale=L.displacementScale,M.displacementBias=L.displacementBias,M.wireframeLinewidth=L.wireframeLinewidth,M.linewidth=L.linewidth,H.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const re=n.properties.get(M);re.light=H}return M}function S(I,L,H,ae,M){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&M===Fn)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);const oe=e.update(I),N=I.material;if(Array.isArray(N)){const te=oe.groups;for(let V=0,ee=te.length;V<ee;V++){const W=te[V],ie=N[W.materialIndex];if(ie&&ie.visible){const ce=x(I,ie,ae,M);I.onBeforeShadow(n,I,L,H,oe,ce,W),n.renderBufferDirect(H,null,oe,ce,I,W),I.onAfterShadow(n,I,L,H,oe,ce,W)}}}else if(N.visible){const te=x(I,N,ae,M);I.onBeforeShadow(n,I,L,H,oe,te,null),n.renderBufferDirect(H,null,oe,te,I,null),I.onAfterShadow(n,I,L,H,oe,te,null)}}const re=I.children;for(let oe=0,N=re.length;oe<N;oe++)S(re[oe],L,H,ae,M)}function P(I){I.target.removeEventListener("dispose",P);for(const H in c){const ae=c[H],M=I.target.uuid;M in ae&&(ae[M].dispose(),delete ae[M])}}}function Mv(n,e,t){const i=t.isWebGL2;function o(){let U=!1;const ge=new Et;let X=null;const me=new Et(0,0,0,0);return{setMask:function(Se){X!==Se&&!U&&(n.colorMask(Se,Se,Se,Se),X=Se)},setLocked:function(Se){U=Se},setClear:function(Se,Ye,Qe,it,ht){ht===!0&&(Se*=it,Ye*=it,Qe*=it),ge.set(Se,Ye,Qe,it),me.equals(ge)===!1&&(n.clearColor(Se,Ye,Qe,it),me.copy(ge))},reset:function(){U=!1,X=null,me.set(-1,0,0,0)}}}function s(){let U=!1,ge=null,X=null,me=null;return{setTest:function(Se){Se?Ee(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(Se){ge!==Se&&!U&&(n.depthMask(Se),ge=Se)},setFunc:function(Se){if(X!==Se){switch(Se){case Hg:n.depthFunc(n.NEVER);break;case kg:n.depthFunc(n.ALWAYS);break;case Gg:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Vg:n.depthFunc(n.EQUAL);break;case Wg:n.depthFunc(n.GEQUAL);break;case Xg:n.depthFunc(n.GREATER);break;case qg:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=Se}},setLocked:function(Se){U=Se},setClear:function(Se){me!==Se&&(n.clearDepth(Se),me=Se)},reset:function(){U=!1,ge=null,X=null,me=null}}}function a(){let U=!1,ge=null,X=null,me=null,Se=null,Ye=null,Qe=null,it=null,ht=null;return{setTest:function(Ke){U||(Ke?Ee(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(Ke){ge!==Ke&&!U&&(n.stencilMask(Ke),ge=Ke)},setFunc:function(Ke,rt,wt){(X!==Ke||me!==rt||Se!==wt)&&(n.stencilFunc(Ke,rt,wt),X=Ke,me=rt,Se=wt)},setOp:function(Ke,rt,wt){(Ye!==Ke||Qe!==rt||it!==wt)&&(n.stencilOp(Ke,rt,wt),Ye=Ke,Qe=rt,it=wt)},setLocked:function(Ke){U=Ke},setClear:function(Ke){ht!==Ke&&(n.clearStencil(Ke),ht=Ke)},reset:function(){U=!1,ge=null,X=null,me=null,Se=null,Ye=null,Qe=null,it=null,ht=null}}}const r=new o,l=new s,c=new a,f=new WeakMap,u=new WeakMap;let d={},p={},_=new WeakMap,v=[],m=null,h=!1,b=null,x=null,S=null,P=null,I=null,L=null,H=null,ae=new $e(0,0,0),M=0,w=!1,re=null,oe=null,N=null,te=null,V=null;const ee=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,ie=0;const ce=n.getParameter(n.VERSION);ce.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(ce)[1]),W=ie>=1):ce.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(ce)[1]),W=ie>=2);let ue=null,_e={};const Ue=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),de=new Et().fromArray(Ue),Te=new Et().fromArray(J);function Re(U,ge,X,me){const Se=new Uint8Array(4),Ye=n.createTexture();n.bindTexture(U,Ye),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Qe=0;Qe<X;Qe++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(ge,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ge+Qe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ye}const we={};we[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(we[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),r.setClear(0,0,0,1),l.setClear(1),c.setClear(0),Ee(n.DEPTH_TEST),l.setFunc(fr),q(!1),j(wc),Ee(n.CULL_FACE),D(ai);function Ee(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function Ne(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Ie(U,ge){return p[U]!==ge?(n.bindFramebuffer(U,ge),p[U]=ge,i&&(U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=ge),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=ge)),!0):!1}function g(U,ge){let X=v,me=!1;if(U){X=_.get(ge),X===void 0&&(X=[],_.set(ge,X));const Se=U.textures;if(X.length!==Se.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Ye=0,Qe=Se.length;Ye<Qe;Ye++)X[Ye]=n.COLOR_ATTACHMENT0+Ye;X.length=Se.length,me=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,me=!0);if(me)if(t.isWebGL2)n.drawBuffers(X);else if(e.has("WEBGL_draw_buffers")===!0)e.get("WEBGL_draw_buffers").drawBuffersWEBGL(X);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function A(U){return m!==U?(n.useProgram(U),m=U,!0):!1}const R={[Ri]:n.FUNC_ADD,[bg]:n.FUNC_SUBTRACT,[Ag]:n.FUNC_REVERSE_SUBTRACT};if(i)R[Cc]=n.MIN,R[Ic]=n.MAX;else{const U=e.get("EXT_blend_minmax");U!==null&&(R[Cc]=U.MIN_EXT,R[Ic]=U.MAX_EXT)}const B={[wg]:n.ZERO,[Lg]:n.ONE,[Rg]:n.SRC_COLOR,[Wa]:n.SRC_ALPHA,[Ng]:n.SRC_ALPHA_SATURATE,[Dg]:n.DST_COLOR,[Ig]:n.DST_ALPHA,[Cg]:n.ONE_MINUS_SRC_COLOR,[Xa]:n.ONE_MINUS_SRC_ALPHA,[Ug]:n.ONE_MINUS_DST_COLOR,[Pg]:n.ONE_MINUS_DST_ALPHA,[Og]:n.CONSTANT_COLOR,[Fg]:n.ONE_MINUS_CONSTANT_COLOR,[Bg]:n.CONSTANT_ALPHA,[zg]:n.ONE_MINUS_CONSTANT_ALPHA};function D(U,ge,X,me,Se,Ye,Qe,it,ht,Ke){if(U===ai){h===!0&&(Ne(n.BLEND),h=!1);return}if(h===!1&&(Ee(n.BLEND),h=!0),U!==Eg){if(U!==b||Ke!==w){if((x!==Ri||I!==Ri)&&(n.blendEquation(n.FUNC_ADD),x=Ri,I=Ri),Ke)switch(U){case yo:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFunc(n.ONE,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case yo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case cr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Lc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}S=null,P=null,L=null,H=null,ae.set(0,0,0),M=0,b=U,w=Ke}return}Se=Se||ge,Ye=Ye||X,Qe=Qe||me,(ge!==x||Se!==I)&&(n.blendEquationSeparate(R[ge],R[Se]),x=ge,I=Se),(X!==S||me!==P||Ye!==L||Qe!==H)&&(n.blendFuncSeparate(B[X],B[me],B[Ye],B[Qe]),S=X,P=me,L=Ye,H=Qe),(it.equals(ae)===!1||ht!==M)&&(n.blendColor(it.r,it.g,it.b,ht),ae.copy(it),M=ht),b=U,w=!1}function k(U,ge){U.side===on?Ne(n.CULL_FACE):Ee(n.CULL_FACE);let X=U.side===Yt;ge&&(X=!X),q(X),U.blending===yo&&U.transparent===!1?D(ai):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),r.setMask(U.colorWrite);const me=U.stencilWrite;c.setTest(me),me&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),T(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Ee(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function q(U){re!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),re=U)}function j(U){U!==Mg?(Ee(n.CULL_FACE),U!==oe&&(U===wc?n.cullFace(n.BACK):U===Sg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),oe=U}function ne(U){U!==N&&(W&&n.lineWidth(U),N=U)}function T(U,ge,X){U?(Ee(n.POLYGON_OFFSET_FILL),(te!==ge||V!==X)&&(n.polygonOffset(ge,X),te=ge,V=X)):Ne(n.POLYGON_OFFSET_FILL)}function y(U){U?Ee(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function O(U){U===void 0&&(U=n.TEXTURE0+ee-1),ue!==U&&(n.activeTexture(U),ue=U)}function z(U,ge,X){X===void 0&&(ue===null?X=n.TEXTURE0+ee-1:X=ue);let me=_e[X];me===void 0&&(me={type:void 0,texture:void 0},_e[X]=me),(me.type!==U||me.texture!==ge)&&(ue!==X&&(n.activeTexture(X),ue=X),n.bindTexture(U,ge||we[U]),me.type=U,me.texture=ge)}function $(){const U=_e[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ye(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function fe(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function he(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function be(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(U){de.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),de.copy(U))}function Ce(U){Te.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Te.copy(U))}function C(U,ge){let X=u.get(ge);X===void 0&&(X=new WeakMap,u.set(ge,X));let me=X.get(U);me===void 0&&(me=n.getUniformBlockIndex(ge,U.name),X.set(U,me))}function le(U,ge){const me=u.get(ge).get(U);f.get(ge)!==me&&(n.uniformBlockBinding(ge,me,U.__bindingPointIndex),f.set(ge,me))}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ue=null,_e={},p={},_=new WeakMap,v=[],m=null,h=!1,b=null,x=null,S=null,P=null,I=null,L=null,H=null,ae=new $e(0,0,0),M=0,w=!1,re=null,oe=null,N=null,te=null,V=null,de.set(0,0,n.canvas.width,n.canvas.height),Te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),l.reset(),c.reset()}return{buffers:{color:r,depth:l,stencil:c},enable:Ee,disable:Ne,bindFramebuffer:Ie,drawBuffers:g,useProgram:A,setBlending:D,setMaterial:k,setFlipSided:q,setCullFace:j,setLineWidth:ne,setPolygonOffset:T,setScissorTest:y,activeTexture:O,bindTexture:z,unbindTexture:$,compressedTexImage2D:Q,compressedTexImage3D:ve,texImage2D:ze,texImage3D:be,updateUBOMapping:C,uniformBlockBinding:le,texStorage2D:he,texStorage3D:et,texSubImage2D:ye,texSubImage3D:fe,compressedTexSubImage2D:pe,compressedTexSubImage3D:Pe,scissor:Me,viewport:Ce,reset:Le}}function Sv(n,e,t,i,o,s,a){const r=o.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new se,u=new WeakMap;let d;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,y){return _?new OffscreenCanvas(T,y):mr("canvas")}function m(T,y,O,z){let $=1;const Q=ne(T);if((Q.width>z||Q.height>z)&&($=z/Math.max(Q.width,Q.height)),$<1||y===!0)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const ve=y?Ja:Math.floor,ye=ve($*Q.width),fe=ve($*Q.height);d===void 0&&(d=v(ye,fe));const pe=O?v(ye,fe):d;return pe.width=ye,pe.height=fe,pe.getContext("2d").drawImage(T,0,0,ye,fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ye+"x"+fe+")."),pe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function h(T){const y=ne(T);return lf(y.width)&&lf(y.height)}function b(T){return r?!1:T.wrapS!==un||T.wrapT!==un||T.minFilter!==Bt&&T.minFilter!==Xt}function x(T,y){return T.generateMipmaps&&y&&T.minFilter!==Bt&&T.minFilter!==Xt}function S(T){n.generateMipmap(T)}function P(T,y,O,z,$=!1){if(r===!1)return y;if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Q=y;if(y===n.RED&&(O===n.FLOAT&&(Q=n.R32F),O===n.HALF_FLOAT&&(Q=n.R16F),O===n.UNSIGNED_BYTE&&(Q=n.R8)),y===n.RED_INTEGER&&(O===n.UNSIGNED_BYTE&&(Q=n.R8UI),O===n.UNSIGNED_SHORT&&(Q=n.R16UI),O===n.UNSIGNED_INT&&(Q=n.R32UI),O===n.BYTE&&(Q=n.R8I),O===n.SHORT&&(Q=n.R16I),O===n.INT&&(Q=n.R32I)),y===n.RG&&(O===n.FLOAT&&(Q=n.RG32F),O===n.HALF_FLOAT&&(Q=n.RG16F),O===n.UNSIGNED_BYTE&&(Q=n.RG8)),y===n.RG_INTEGER&&(O===n.UNSIGNED_BYTE&&(Q=n.RG8UI),O===n.UNSIGNED_SHORT&&(Q=n.RG16UI),O===n.UNSIGNED_INT&&(Q=n.RG32UI),O===n.BYTE&&(Q=n.RG8I),O===n.SHORT&&(Q=n.RG16I),O===n.INT&&(Q=n.RG32I)),y===n.RGBA){const ve=$?ur:tt.getTransfer(z);O===n.FLOAT&&(Q=n.RGBA32F),O===n.HALF_FLOAT&&(Q=n.RGBA16F),O===n.UNSIGNED_BYTE&&(Q=ve===at?n.SRGB8_ALPHA8:n.RGBA8),O===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),O===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function I(T,y,O){return x(T,O)===!0||T.isFramebufferTexture&&T.minFilter!==Bt&&T.minFilter!==Xt?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function L(T){return T===Bt||T===Pc||T===Uo?n.NEAREST:n.LINEAR}function H(T){const y=T.target;y.removeEventListener("dispose",H),M(y),y.isVideoTexture&&u.delete(y)}function ae(T){const y=T.target;y.removeEventListener("dispose",ae),re(y)}function M(T){const y=i.get(T);if(y.__webglInit===void 0)return;const O=T.source,z=p.get(O);if(z){const $=z[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&w(T),Object.keys(z).length===0&&p.delete(O)}i.remove(T)}function w(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const O=T.source,z=p.get(O);delete z[y.__cacheKey],a.memory.textures--}function re(T){const y=i.get(T);if(T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(y.__webglFramebuffer[z]))for(let $=0;$<y.__webglFramebuffer[z].length;$++)n.deleteFramebuffer(y.__webglFramebuffer[z][$]);else n.deleteFramebuffer(y.__webglFramebuffer[z]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[z])}else{if(Array.isArray(y.__webglFramebuffer))for(let z=0;z<y.__webglFramebuffer.length;z++)n.deleteFramebuffer(y.__webglFramebuffer[z]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let z=0;z<y.__webglColorRenderbuffer.length;z++)y.__webglColorRenderbuffer[z]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[z]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const O=T.textures;for(let z=0,$=O.length;z<$;z++){const Q=i.get(O[z]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(O[z])}i.remove(T)}let oe=0;function N(){oe=0}function te(){const T=oe;return T>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+o.maxTextures),oe+=1,T}function V(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function ee(T,y){const O=i.get(T);if(T.isVideoTexture&&q(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){const z=T.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Te(O,T,y);return}}t.bindTexture(n.TEXTURE_2D,O.__webglTexture,n.TEXTURE0+y)}function W(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Te(O,T,y);return}t.bindTexture(n.TEXTURE_2D_ARRAY,O.__webglTexture,n.TEXTURE0+y)}function ie(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Te(O,T,y);return}t.bindTexture(n.TEXTURE_3D,O.__webglTexture,n.TEXTURE0+y)}function ce(T,y){const O=i.get(T);if(T.version>0&&O.__version!==T.version){Re(O,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+y)}const ue={[ja]:n.REPEAT,[un]:n.CLAMP_TO_EDGE,[$a]:n.MIRRORED_REPEAT},_e={[Bt]:n.NEAREST,[Pc]:n.NEAREST_MIPMAP_NEAREST,[Uo]:n.NEAREST_MIPMAP_LINEAR,[Xt]:n.LINEAR,[$r]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},Ue={[h_]:n.NEVER,[x_]:n.ALWAYS,[p_]:n.LESS,[Id]:n.LEQUAL,[m_]:n.EQUAL,[y_]:n.GEQUAL,[g_]:n.GREATER,[__]:n.NOTEQUAL};function J(T,y,O){if(y.type===Gn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Xt||y.magFilter===$r||y.magFilter===Uo||y.magFilter===Ii||y.minFilter===Xt||y.minFilter===$r||y.minFilter===Uo||y.minFilter===Ii)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),O?(n.texParameteri(T,n.TEXTURE_WRAP_S,ue[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,ue[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,ue[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,_e[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,_e[y.minFilter])):(n.texParameteri(T,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(T,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(y.wrapS!==un||y.wrapT!==un)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(T,n.TEXTURE_MAG_FILTER,L(y.magFilter)),n.texParameteri(T,n.TEXTURE_MIN_FILTER,L(y.minFilter)),y.minFilter!==Bt&&y.minFilter!==Xt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ue[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Bt||y.minFilter!==Uo&&y.minFilter!==Ii||y.type===Gn&&e.has("OES_texture_float_linear")===!1||r===!1&&y.type===ss&&e.has("OES_texture_half_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,o.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function de(T,y){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",H));const z=y.source;let $=p.get(z);$===void 0&&($={},p.set(z,$));const Q=V(y);if(Q!==T.__cacheKey){$[Q]===void 0&&($[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,O=!0),$[Q].usedTimes++;const ve=$[T.__cacheKey];ve!==void 0&&($[T.__cacheKey].usedTimes--,ve.usedTimes===0&&w(y)),T.__cacheKey=Q,T.__webglTexture=$[Q].texture}return O}function Te(T,y,O){let z=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(z=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(z=n.TEXTURE_3D);const $=de(T,y),Q=y.source;t.bindTexture(z,T.__webglTexture,n.TEXTURE0+O);const ve=i.get(Q);if(Q.version!==ve.__version||$===!0){t.activeTexture(n.TEXTURE0+O);const ye=tt.getPrimaries(tt.workingColorSpace),fe=y.colorSpace===ii?null:tt.getPrimaries(y.colorSpace),pe=y.colorSpace===ii||ye===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Pe=b(y)&&h(y.image)===!1;let he=m(y.image,Pe,!1,o.maxTextureSize);he=j(y,he);const et=h(he)||r,ze=s.convert(y.format,y.colorSpace);let be=s.convert(y.type),Me=P(y.internalFormat,ze,be,y.colorSpace,y.isVideoTexture);J(z,y,et);let Ce;const C=y.mipmaps,le=r&&y.isVideoTexture!==!0&&Me!==Rd,Le=ve.__version===void 0||$===!0,U=Q.dataReady,ge=I(y,he,et);if(y.isDepthTexture)Me=n.DEPTH_COMPONENT,r?y.type===Gn?Me=n.DEPTH_COMPONENT32F:y.type===si?Me=n.DEPTH_COMPONENT24:y.type===Ui?Me=n.DEPTH24_STENCIL8:Me=n.DEPTH_COMPONENT16:y.type===Gn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),y.format===Ni&&Me===n.DEPTH_COMPONENT&&y.type!==Ll&&y.type!==si&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),y.type=si,be=s.convert(y.type)),y.format===Eo&&Me===n.DEPTH_COMPONENT&&(Me=n.DEPTH_STENCIL,y.type!==Ui&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),y.type=Ui,be=s.convert(y.type))),Le&&(le?t.texStorage2D(n.TEXTURE_2D,1,Me,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Me,he.width,he.height,0,ze,be,null));else if(y.isDataTexture)if(C.length>0&&et){le&&Le&&t.texStorage2D(n.TEXTURE_2D,ge,Me,C[0].width,C[0].height);for(let X=0,me=C.length;X<me;X++)Ce=C[X],le?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ce.width,Ce.height,ze,be,Ce.data):t.texImage2D(n.TEXTURE_2D,X,Me,Ce.width,Ce.height,0,ze,be,Ce.data);y.generateMipmaps=!1}else le?(Le&&t.texStorage2D(n.TEXTURE_2D,ge,Me,he.width,he.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he.width,he.height,ze,be,he.data)):t.texImage2D(n.TEXTURE_2D,0,Me,he.width,he.height,0,ze,be,he.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){le&&Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Me,C[0].width,C[0].height,he.depth);for(let X=0,me=C.length;X<me;X++)Ce=C[X],y.format!==dn?ze!==null?le?U&&t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ce.width,Ce.height,he.depth,ze,Ce.data,0,0):t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Me,Ce.width,Ce.height,he.depth,0,Ce.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Ce.width,Ce.height,he.depth,ze,be,Ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Me,Ce.width,Ce.height,he.depth,0,ze,be,Ce.data)}else{le&&Le&&t.texStorage2D(n.TEXTURE_2D,ge,Me,C[0].width,C[0].height);for(let X=0,me=C.length;X<me;X++)Ce=C[X],y.format!==dn?ze!==null?le?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Ce.width,Ce.height,ze,Ce.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Me,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Ce.width,Ce.height,ze,be,Ce.data):t.texImage2D(n.TEXTURE_2D,X,Me,Ce.width,Ce.height,0,ze,be,Ce.data)}else if(y.isDataArrayTexture)le?(Le&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,Me,he.width,he.height,he.depth),U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,ze,be,he.data)):t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,he.width,he.height,he.depth,0,ze,be,he.data);else if(y.isData3DTexture)le?(Le&&t.texStorage3D(n.TEXTURE_3D,ge,Me,he.width,he.height,he.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,ze,be,he.data)):t.texImage3D(n.TEXTURE_3D,0,Me,he.width,he.height,he.depth,0,ze,be,he.data);else if(y.isFramebufferTexture){if(Le)if(le)t.texStorage2D(n.TEXTURE_2D,ge,Me,he.width,he.height);else{let X=he.width,me=he.height;for(let Se=0;Se<ge;Se++)t.texImage2D(n.TEXTURE_2D,Se,Me,X,me,0,ze,be,null),X>>=1,me>>=1}}else if(C.length>0&&et){if(le&&Le){const X=ne(C[0]);t.texStorage2D(n.TEXTURE_2D,ge,Me,X.width,X.height)}for(let X=0,me=C.length;X<me;X++)Ce=C[X],le?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,ze,be,Ce):t.texImage2D(n.TEXTURE_2D,X,Me,ze,be,Ce);y.generateMipmaps=!1}else if(le){if(Le){const X=ne(he);t.texStorage2D(n.TEXTURE_2D,ge,Me,X.width,X.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,be,he)}else t.texImage2D(n.TEXTURE_2D,0,Me,ze,be,he);x(y,et)&&S(z),ve.__version=Q.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Re(T,y,O){if(y.image.length!==6)return;const z=de(T,y),$=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+O);const Q=i.get($);if($.version!==Q.__version||z===!0){t.activeTexture(n.TEXTURE0+O);const ve=tt.getPrimaries(tt.workingColorSpace),ye=y.colorSpace===ii?null:tt.getPrimaries(y.colorSpace),fe=y.colorSpace===ii||ve===ye?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);const pe=y.isCompressedTexture||y.image[0].isCompressedTexture,Pe=y.image[0]&&y.image[0].isDataTexture,he=[];for(let X=0;X<6;X++)!pe&&!Pe?he[X]=m(y.image[X],!1,!0,o.maxCubemapSize):he[X]=Pe?y.image[X].image:y.image[X],he[X]=j(y,he[X]);const et=he[0],ze=h(et)||r,be=s.convert(y.format,y.colorSpace),Me=s.convert(y.type),Ce=P(y.internalFormat,be,Me,y.colorSpace),C=r&&y.isVideoTexture!==!0,le=Q.__version===void 0||z===!0,Le=$.dataReady;let U=I(y,et,ze);J(n.TEXTURE_CUBE_MAP,y,ze);let ge;if(pe){C&&le&&t.texStorage2D(n.TEXTURE_CUBE_MAP,U,Ce,et.width,et.height);for(let X=0;X<6;X++){ge=he[X].mipmaps;for(let me=0;me<ge.length;me++){const Se=ge[me];y.format!==dn?be!==null?C?Le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me,0,0,Se.width,Se.height,be,Se.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me,Ce,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me,0,0,Se.width,Se.height,be,Me,Se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me,Ce,Se.width,Se.height,0,be,Me,Se.data)}}}else{if(ge=y.mipmaps,C&&le){ge.length>0&&U++;const X=ne(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,U,Ce,X.width,X.height)}for(let X=0;X<6;X++)if(Pe){C?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,he[X].width,he[X].height,be,Me,he[X].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ce,he[X].width,he[X].height,0,be,Me,he[X].data);for(let me=0;me<ge.length;me++){const Ye=ge[me].image[X].image;C?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me+1,0,0,Ye.width,Ye.height,be,Me,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me+1,Ce,Ye.width,Ye.height,0,be,Me,Ye.data)}}else{C?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,be,Me,he[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Ce,be,Me,he[X]);for(let me=0;me<ge.length;me++){const Se=ge[me];C?Le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me+1,0,0,be,Me,Se.image[X]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,me+1,Ce,be,Me,Se.image[X])}}}x(y,ze)&&S(n.TEXTURE_CUBE_MAP),Q.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function we(T,y,O,z,$,Q){const ve=s.convert(O.format,O.colorSpace),ye=s.convert(O.type),fe=P(O.internalFormat,ve,ye,O.colorSpace);if(!i.get(y).__hasExternalTextures){const Pe=Math.max(1,y.width>>Q),he=Math.max(1,y.height>>Q);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,Q,fe,Pe,he,y.depth,0,ve,ye,null):t.texImage2D($,Q,fe,Pe,he,0,ve,ye,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),k(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,z,$,i.get(O).__webglTexture,0,D(y)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,z,$,i.get(O).__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ee(T,y,O){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer&&!y.stencilBuffer){let z=r===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(O||k(y)){const $=y.depthTexture;$&&$.isDepthTexture&&($.type===Gn?z=n.DEPTH_COMPONENT32F:$.type===si&&(z=n.DEPTH_COMPONENT24));const Q=D(y);k(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Q,z,y.width,y.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,z,y.width,y.height)}else n.renderbufferStorage(n.RENDERBUFFER,z,y.width,y.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,T)}else if(y.depthBuffer&&y.stencilBuffer){const z=D(y);O&&k(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,z,n.DEPTH24_STENCIL8,y.width,y.height):k(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,z,n.DEPTH24_STENCIL8,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,T)}else{const z=y.textures;for(let $=0;$<z.length;$++){const Q=z[$],ve=s.convert(Q.format,Q.colorSpace),ye=s.convert(Q.type),fe=P(Q.internalFormat,ve,ye,Q.colorSpace),pe=D(y);O&&k(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,fe,y.width,y.height):k(y)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,fe,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,fe,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ee(y.depthTexture,0);const z=i.get(y.depthTexture).__webglTexture,$=D(y);if(y.depthTexture.format===Ni)k(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,z,0);else if(y.depthTexture.format===Eo)k(y)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,z,0);else throw new Error("Unknown depthTexture format")}function Ie(T){const y=i.get(T),O=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ne(y.__webglFramebuffer,T)}else if(O){y.__webglDepthbuffer=[];for(let z=0;z<6;z++)t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[z]),y.__webglDepthbuffer[z]=n.createRenderbuffer(),Ee(y.__webglDepthbuffer[z],T,!1)}else t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer=n.createRenderbuffer(),Ee(y.__webglDepthbuffer,T,!1);t.bindFramebuffer(n.FRAMEBUFFER,null)}function g(T,y,O){const z=i.get(T);y!==void 0&&we(z.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),O!==void 0&&Ie(T)}function A(T){const y=T.texture,O=i.get(T),z=i.get(y);T.addEventListener("dispose",ae);const $=T.textures,Q=T.isWebGLCubeRenderTarget===!0,ve=$.length>1,ye=h(T)||r;if(ve||(z.__webglTexture===void 0&&(z.__webglTexture=n.createTexture()),z.__version=y.version,a.memory.textures++),Q){O.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(r&&y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[fe]=[];for(let pe=0;pe<y.mipmaps.length;pe++)O.__webglFramebuffer[fe][pe]=n.createFramebuffer()}else O.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(r&&y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let fe=0;fe<y.mipmaps.length;fe++)O.__webglFramebuffer[fe]=n.createFramebuffer()}else O.__webglFramebuffer=n.createFramebuffer();if(ve)if(o.drawBuffers)for(let fe=0,pe=$.length;fe<pe;fe++){const Pe=i.get($[fe]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(r&&T.samples>0&&k(T)===!1){O.__webglMultisampledFramebuffer=n.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let fe=0;fe<$.length;fe++){const pe=$[fe];O.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,O.__webglColorRenderbuffer[fe]);const Pe=s.convert(pe.format,pe.colorSpace),he=s.convert(pe.type),et=P(pe.internalFormat,Pe,he,pe.colorSpace,T.isXRRenderTarget===!0),ze=D(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,et,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,O.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=n.createRenderbuffer(),Ee(O.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),J(n.TEXTURE_CUBE_MAP,y,ye);for(let fe=0;fe<6;fe++)if(r&&y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)we(O.__webglFramebuffer[fe][pe],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else we(O.__webglFramebuffer[fe],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);x(y,ye)&&S(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ve){for(let fe=0,pe=$.length;fe<pe;fe++){const Pe=$[fe],he=i.get(Pe);t.bindTexture(n.TEXTURE_2D,he.__webglTexture),J(n.TEXTURE_2D,Pe,ye),we(O.__webglFramebuffer,T,Pe,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,0),x(Pe,ye)&&S(n.TEXTURE_2D)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(r?fe=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(fe,z.__webglTexture),J(fe,y,ye),r&&y.mipmaps&&y.mipmaps.length>0)for(let pe=0;pe<y.mipmaps.length;pe++)we(O.__webglFramebuffer[pe],T,y,n.COLOR_ATTACHMENT0,fe,pe);else we(O.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,fe,0);x(y,ye)&&S(fe),t.unbindTexture()}T.depthBuffer&&Ie(T)}function R(T){const y=h(T)||r,O=T.textures;for(let z=0,$=O.length;z<$;z++){const Q=O[z];if(x(Q,y)){const ve=T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,ye=i.get(Q).__webglTexture;t.bindTexture(ve,ye),S(ve),t.unbindTexture()}}}function B(T){if(r&&T.samples>0&&k(T)===!1){const y=T.textures,O=T.width,z=T.height;let $=n.COLOR_BUFFER_BIT;const Q=[],ve=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ye=i.get(T),fe=y.length>1;if(fe)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){Q.push(n.COLOR_ATTACHMENT0+pe),T.depthBuffer&&Q.push(ve);const Pe=ye.__ignoreDepthValues!==void 0?ye.__ignoreDepthValues:!1;if(Pe===!1&&(T.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),fe&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]),Pe===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[ve]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[ve])),fe){const he=i.get(y[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,O,z,0,0,O,z,$,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q)}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,ye.__webglColorRenderbuffer[pe]);const Pe=i.get(y[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ye.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,Pe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}}function D(T){return Math.min(o.maxSamples,T.samples)}function k(T){const y=i.get(T);return r&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function q(T){const y=a.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function j(T,y){const O=T.colorSpace,z=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===Ka||O!==pi&&O!==ii&&(tt.getTransfer(O)===at?r===!1?e.has("EXT_sRGB")===!0&&z===dn?(T.format=Ka,T.minFilter=Xt,T.generateMipmaps=!1):y=Dd.sRGBToLinear(y):(z!==dn||$!==ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function ne(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(f.width=T.naturalWidth||T.width,f.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(f.width=T.displayWidth,f.height=T.displayHeight):(f.width=T.width,f.height=T.height),f}this.allocateTextureUnit=te,this.resetTextureUnits=N,this.setTexture2D=ee,this.setTexture2DArray=W,this.setTexture3D=ie,this.setTextureCube=ce,this.rebindTextures=g,this.setupRenderTarget=A,this.updateRenderTargetMipmap=R,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=we,this.useMultisampledRTT=k}function Ev(n,e,t){const i=t.isWebGL2;function o(s,a=ii){let r;const l=tt.getTransfer(a);if(s===ci)return n.UNSIGNED_BYTE;if(s===Ed)return n.UNSIGNED_SHORT_4_4_4_4;if(s===bd)return n.UNSIGNED_SHORT_5_5_5_1;if(s===n_)return n.BYTE;if(s===i_)return n.SHORT;if(s===Ll)return n.UNSIGNED_SHORT;if(s===Sd)return n.INT;if(s===si)return n.UNSIGNED_INT;if(s===Gn)return n.FLOAT;if(s===ss)return i?n.HALF_FLOAT:(r=e.get("OES_texture_half_float"),r!==null?r.HALF_FLOAT_OES:null);if(s===o_)return n.ALPHA;if(s===dn)return n.RGBA;if(s===s_)return n.LUMINANCE;if(s===r_)return n.LUMINANCE_ALPHA;if(s===Ni)return n.DEPTH_COMPONENT;if(s===Eo)return n.DEPTH_STENCIL;if(s===Ka)return r=e.get("EXT_sRGB"),r!==null?r.SRGB_ALPHA_EXT:null;if(s===a_)return n.RED;if(s===Ad)return n.RED_INTEGER;if(s===l_)return n.RG;if(s===wd)return n.RG_INTEGER;if(s===Ld)return n.RGBA_INTEGER;if(s===Kr||s===Zr||s===Jr||s===Qr)if(l===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(s===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(s===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Jr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Dc||s===Uc||s===Nc||s===Oc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(s===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Uc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Nc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Oc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Rd)return r=e.get("WEBGL_compressed_texture_etc1"),r!==null?r.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Fc||s===Bc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(s===Fc)return l===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(s===Bc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===zc||s===Hc||s===kc||s===Gc||s===Vc||s===Wc||s===Xc||s===qc||s===Yc||s===jc||s===$c||s===Kc||s===Zc||s===Jc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(s===zc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Hc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===kc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Gc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Vc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Wc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Xc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===qc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Yc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===jc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===$c)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Kc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Zc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Jc)return l===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===ea||s===Qc||s===ef)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(s===ea)return l===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===c_||s===tf||s===nf||s===of)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(s===ea)return r.COMPRESSED_RED_RGTC1_EXT;if(s===tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===nf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===of)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ui?i?n.UNSIGNED_INT_24_8:(r=e.get("WEBGL_depth_texture"),r!==null?r.UNSIGNED_INT_24_8_WEBGL:null):n[s]!==void 0?n[s]:null}return{convert:o}}class bv extends nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Wn extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Av={type:"move"};class Aa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let o=null,s=null,a=null;const r=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),h=this._getHandJoint(c,v);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=f.position.distanceTo(u.position),p=.02,_=.005;c.inputState.pinching&&d>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(o=t.getPose(e.targetRaySpace,i),o===null&&s!==null&&(o=s),o!==null&&(r.matrix.fromArray(o.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,o.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(o.linearVelocity)):r.hasLinearVelocity=!1,o.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(o.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Av)))}return r!==null&&(r.visible=o!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Rv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const o=new jt,s=e.properties.get(o);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}render(e,t){if(this.texture!==null){if(this.mesh===null){const i=t.cameras[0].viewport,o=new hi({extensions:{fragDepth:!0},vertexShader:wv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new gt(new ms(20,20),o)}e.render(this.mesh,t)}}reset(){this.texture=null,this.mesh=null}}class Cv extends ki{constructor(e,t){super();const i=this;let o=null,s=1,a=null,r="local-floor",l=1,c=null,f=null,u=null,d=null,p=null,_=null;const v=new Rv,m=t.getContextAttributes();let h=null,b=null;const x=[],S=[],P=new se;let I=null;const L=new nn;L.layers.enable(1),L.viewport=new Et;const H=new nn;H.layers.enable(2),H.viewport=new Et;const ae=[L,H],M=new bv;M.layers.enable(1),M.layers.enable(2);let w=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let de=x[J];return de===void 0&&(de=new Aa,x[J]=de),de.getTargetRaySpace()},this.getControllerGrip=function(J){let de=x[J];return de===void 0&&(de=new Aa,x[J]=de),de.getGripSpace()},this.getHand=function(J){let de=x[J];return de===void 0&&(de=new Aa,x[J]=de),de.getHandSpace()};function oe(J){const de=S.indexOf(J.inputSource);if(de===-1)return;const Te=x[de];Te!==void 0&&(Te.update(J.inputSource,J.frame,c||a),Te.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){o.removeEventListener("select",oe),o.removeEventListener("selectstart",oe),o.removeEventListener("selectend",oe),o.removeEventListener("squeeze",oe),o.removeEventListener("squeezestart",oe),o.removeEventListener("squeezeend",oe),o.removeEventListener("end",N),o.removeEventListener("inputsourceschange",te);for(let J=0;J<x.length;J++){const de=S[J];de!==null&&(S[J]=null,x[J].disconnect(de))}w=null,re=null,v.reset(),e.setRenderTarget(h),p=null,d=null,u=null,o=null,b=null,Ue.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return o},this.setSession=async function(J){if(o=J,o!==null){if(h=e.getRenderTarget(),o.addEventListener("select",oe),o.addEventListener("selectstart",oe),o.addEventListener("selectend",oe),o.addEventListener("squeeze",oe),o.addEventListener("squeezestart",oe),o.addEventListener("squeezeend",oe),o.addEventListener("end",N),o.addEventListener("inputsourceschange",te),m.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(P),o.renderState.layers===void 0||e.capabilities.isWebGL2===!1){const de={antialias:o.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(o,t,de),o.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Fi(p.framebufferWidth,p.framebufferHeight,{format:dn,type:ci,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let de=null,Te=null,Re=null;m.depth&&(Re=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=m.stencil?Eo:Ni,Te=m.stencil?Ui:si);const we={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:s};u=new XRWebGLBinding(o,t),d=u.createProjectionLayer(we),o.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new Fi(d.textureWidth,d.textureHeight,{format:dn,type:ci,depthTexture:new Wd(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});const Ee=e.properties.get(b);Ee.__ignoreDepthValues=d.ignoreDepthValues}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await o.requestReferenceSpace(r),Ue.setContext(o),Ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode};function te(J){for(let de=0;de<J.removed.length;de++){const Te=J.removed[de],Re=S.indexOf(Te);Re>=0&&(S[Re]=null,x[Re].disconnect(Te))}for(let de=0;de<J.added.length;de++){const Te=J.added[de];let Re=S.indexOf(Te);if(Re===-1){for(let Ee=0;Ee<x.length;Ee++)if(Ee>=S.length){S.push(Te),Re=Ee;break}else if(S[Ee]===null){S[Ee]=Te,Re=Ee;break}if(Re===-1)break}const we=x[Re];we&&we.connect(Te)}}const V=new F,ee=new F;function W(J,de,Te){V.setFromMatrixPosition(de.matrixWorld),ee.setFromMatrixPosition(Te.matrixWorld);const Re=V.distanceTo(ee),we=de.projectionMatrix.elements,Ee=Te.projectionMatrix.elements,Ne=we[14]/(we[10]-1),Ie=we[14]/(we[10]+1),g=(we[9]+1)/we[5],A=(we[9]-1)/we[5],R=(we[8]-1)/we[0],B=(Ee[8]+1)/Ee[0],D=Ne*R,k=Ne*B,q=Re/(-R+B),j=q*-R;de.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(j),J.translateZ(q),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const ne=Ne+q,T=Ie+q,y=D-j,O=k+(Re-j),z=g*Ie/T*ne,$=A*Ie/T*ne;J.projectionMatrix.makePerspective(y,O,z,$,ne,T),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function ie(J,de){de===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(de.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(o===null)return;v.texture!==null&&(J.near=v.depthNear,J.far=v.depthFar),M.near=H.near=L.near=J.near,M.far=H.far=L.far=J.far,(w!==M.near||re!==M.far)&&(o.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,re=M.far,L.near=w,L.far=re,H.near=w,H.far=re,L.updateProjectionMatrix(),H.updateProjectionMatrix(),J.updateProjectionMatrix());const de=J.parent,Te=M.cameras;ie(M,de);for(let Re=0;Re<Te.length;Re++)ie(Te[Re],de);Te.length===2?W(M,L,H):M.projectionMatrix.copy(L.projectionMatrix),ce(J,M,de)};function ce(J,de,Te){Te===null?J.matrix.copy(de.matrixWorld):(J.matrix.copy(Te.matrixWorld),J.matrix.invert(),J.matrix.multiply(de.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(de.projectionMatrix),J.projectionMatrixInverse.copy(de.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Za*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null};let ue=null;function _e(J,de){if(f=de.getViewerPose(c||a),_=de,f!==null){const Te=f.views;p!==null&&(e.setRenderTargetFramebuffer(b,p.framebuffer),e.setRenderTarget(b));let Re=!1;Te.length!==M.cameras.length&&(M.cameras.length=0,Re=!0);for(let Ee=0;Ee<Te.length;Ee++){const Ne=Te[Ee];let Ie=null;if(p!==null)Ie=p.getViewport(Ne);else{const A=u.getViewSubImage(d,Ne);Ie=A.viewport,Ee===0&&(e.setRenderTargetTextures(b,A.colorTexture,d.ignoreDepthValues?void 0:A.depthStencilTexture),e.setRenderTarget(b))}let g=ae[Ee];g===void 0&&(g=new nn,g.layers.enable(Ee),g.viewport=new Et,ae[Ee]=g),g.matrix.fromArray(Ne.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.projectionMatrix.fromArray(Ne.projectionMatrix),g.projectionMatrixInverse.copy(g.projectionMatrix).invert(),g.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),Ee===0&&(M.matrix.copy(g.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Re===!0&&M.cameras.push(g)}const we=o.enabledFeatures;if(we&&we.includes("depth-sensing")){const Ee=u.getDepthInformation(Te[0]);Ee&&Ee.isValid&&Ee.texture&&v.init(e,Ee,o.renderState)}}for(let Te=0;Te<x.length;Te++){const Re=S[Te],we=x[Te];Re!==null&&we!==void 0&&we.update(Re,de,c||a)}v.render(e,M),ue&&ue(J,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const Ue=new Gd;Ue.setAnimationLoop(_e),this.setAnimationLoop=function(J){ue=J},this.dispose=function(){}}}const bi=new Ln,Iv=new ct;function Pv(n,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function i(m,h){h.color.getRGB(m.fogColor.value,zd(n)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function o(m,h,b,x,S){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),u(m,h)):h.isMeshPhongMaterial?(s(m,h),f(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,S)):h.isMeshMatcapMaterial?(s(m,h),_(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),v(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&r(m,h)):h.isPointsMaterial?l(m,h,b,x):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Yt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Yt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const b=e.get(h),x=b.envMap,S=b.envMapRotation;if(x&&(m.envMap.value=x,bi.copy(S),bi.x*=-1,bi.y*=-1,bi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),m.envMapRotation.value.setFromMatrix4(Iv.makeRotationFromEuler(bi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap){m.lightMap.value=h.lightMap;const P=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=h.lightMapIntensity*P,t(h.lightMap,m.lightMapTransform)}h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function r(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,x){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=x*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function f(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function u(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),e.get(h).envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Yt&&m.clearcoatNormalScale.value.negate())),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,h){h.matcap&&(m.matcap.value=h.matcap)}function v(m,h){const b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:o}}function Dv(n,e,t,i){let o={},s={},a=[];const r=t.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(b,x){const S=x.program;i.uniformBlockBinding(b,S)}function c(b,x){let S=o[b.id];S===void 0&&(_(b),S=f(b),o[b.id]=S,b.addEventListener("dispose",m));const P=x.program;i.updateUBOMapping(b,P);const I=e.render.frame;s[b.id]!==I&&(d(b),s[b.id]=I)}function f(b){const x=u();b.__bindingPointIndex=x;const S=n.createBuffer(),P=b.__size,I=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,P,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,S),S}function u(){for(let b=0;b<r;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const x=o[b.id],S=b.uniforms,P=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let I=0,L=S.length;I<L;I++){const H=Array.isArray(S[I])?S[I]:[S[I]];for(let ae=0,M=H.length;ae<M;ae++){const w=H[ae];if(p(w,I,ae,P)===!0){const re=w.__offset,oe=Array.isArray(w.value)?w.value:[w.value];let N=0;for(let te=0;te<oe.length;te++){const V=oe[te],ee=v(V);typeof V=="number"||typeof V=="boolean"?(w.__data[0]=V,n.bufferSubData(n.UNIFORM_BUFFER,re+N,w.__data)):V.isMatrix3?(w.__data[0]=V.elements[0],w.__data[1]=V.elements[1],w.__data[2]=V.elements[2],w.__data[3]=0,w.__data[4]=V.elements[3],w.__data[5]=V.elements[4],w.__data[6]=V.elements[5],w.__data[7]=0,w.__data[8]=V.elements[6],w.__data[9]=V.elements[7],w.__data[10]=V.elements[8],w.__data[11]=0):(V.toArray(w.__data,N),N+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,re,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,x,S,P){const I=b.value,L=x+"_"+S;if(P[L]===void 0)return typeof I=="number"||typeof I=="boolean"?P[L]=I:P[L]=I.clone(),!0;{const H=P[L];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return P[L]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function _(b){const x=b.uniforms;let S=0;const P=16;for(let L=0,H=x.length;L<H;L++){const ae=Array.isArray(x[L])?x[L]:[x[L]];for(let M=0,w=ae.length;M<w;M++){const re=ae[M],oe=Array.isArray(re.value)?re.value:[re.value];for(let N=0,te=oe.length;N<te;N++){const V=oe[N],ee=v(V),W=S%P;W!==0&&P-W<ee.boundary&&(S+=P-W),re.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),re.__offset=S,S+=ee.storage}}}const I=S%P;return I>0&&(S+=P-I),b.__size=S,b.__cache={},this}function v(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const S=a.indexOf(x.__bindingPointIndex);a.splice(S,1),n.deleteBuffer(o[x.id]),delete o[x.id],delete s[x.id]}function h(){for(const b in o)n.deleteBuffer(o[b]);a=[],o={},s={}}return{bind:l,update:c,dispose:h}}class Kd{constructor(e={}){const{canvas:t=M_(),context:i=null,depth:o=!0,stencil:s=!0,alpha:a=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;const p=new Uint32Array(4),_=new Int32Array(4);let v=null,m=null;const h=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xn,this._useLegacyLights=!1,this.toneMapping=li,this.toneMappingExposure=1;const x=this;let S=!1,P=0,I=0,L=null,H=-1,ae=null;const M=new Et,w=new Et;let re=null;const oe=new $e(0);let N=0,te=t.width,V=t.height,ee=1,W=null,ie=null;const ce=new Et(0,0,te,V),ue=new Et(0,0,te,V);let _e=!1;const Ue=new Il;let J=!1,de=!1,Te=null;const Re=new ct,we=new se,Ee=new F,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ie(){return L===null?ee:1}let g=i;function A(E,G){for(let K=0;K<E.length;K++){const Z=E[K],Y=t.getContext(Z,G);if(Y!==null)return Y}return null}try{const E={alpha:!0,depth:o,stencil:s,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",ge,!1),g===null){const G=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&G.shift(),g=A(G,E),g===null)throw A(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&g instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),g.getShaderPrecisionFormat===void 0&&(g.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let R,B,D,k,q,j,ne,T,y,O,z,$,Q,ve,ye,fe,pe,Pe,he,et,ze,be,Me,Ce;function C(){R=new zx(g),B=new Dx(g,R,e),R.init(B),be=new Ev(g,R,B),D=new Mv(g,R,B),k=new Gx(g),q=new lv,j=new Sv(g,R,D,q,B,be,k),ne=new Nx(x),T=new Bx(x),y=new j_(g,B),Me=new Ix(g,R,y,B),O=new Hx(g,y,k,Me),z=new qx(g,O,y,k),he=new Xx(g,B,j),fe=new Ux(q),$=new av(x,ne,T,R,B,Me,fe),Q=new Pv(x,q),ve=new fv,ye=new gv(R,B),Pe=new Cx(x,ne,T,D,z,d,l),pe=new vv(x,z,B),Ce=new Dv(g,k,B,D),et=new Px(g,R,k,B),ze=new kx(g,R,k,B),k.programs=$.programs,x.capabilities=B,x.extensions=R,x.properties=q,x.renderLists=ve,x.shadowMap=pe,x.state=D,x.info=k}C();const le=new Cv(x,g);this.xr=le,this.getContext=function(){return g},this.getContextAttributes=function(){return g.getContextAttributes()},this.forceContextLoss=function(){const E=R.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=R.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(E){E!==void 0&&(ee=E,this.setSize(te,V,!1))},this.getSize=function(E){return E.set(te,V)},this.setSize=function(E,G,K=!0){if(le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}te=E,V=G,t.width=Math.floor(E*ee),t.height=Math.floor(G*ee),K===!0&&(t.style.width=E+"px",t.style.height=G+"px"),this.setViewport(0,0,E,G)},this.getDrawingBufferSize=function(E){return E.set(te*ee,V*ee).floor()},this.setDrawingBufferSize=function(E,G,K){te=E,V=G,ee=K,t.width=Math.floor(E*K),t.height=Math.floor(G*K),this.setViewport(0,0,E,G)},this.getCurrentViewport=function(E){return E.copy(M)},this.getViewport=function(E){return E.copy(ce)},this.setViewport=function(E,G,K,Z){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,G,K,Z),D.viewport(M.copy(ce).multiplyScalar(ee).round())},this.getScissor=function(E){return E.copy(ue)},this.setScissor=function(E,G,K,Z){E.isVector4?ue.set(E.x,E.y,E.z,E.w):ue.set(E,G,K,Z),D.scissor(w.copy(ue).multiplyScalar(ee).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(E){D.setScissorTest(_e=E)},this.setOpaqueSort=function(E){W=E},this.setTransparentSort=function(E){ie=E},this.getClearColor=function(E){return E.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(E=!0,G=!0,K=!0){let Z=0;if(E){let Y=!1;if(L!==null){const Ae=L.texture.format;Y=Ae===Ld||Ae===wd||Ae===Ad}if(Y){const Ae=L.texture.type,De=Ae===ci||Ae===si||Ae===Ll||Ae===Ui||Ae===Ed||Ae===bd,Oe=Pe.getClearColor(),Fe=Pe.getClearAlpha(),qe=Oe.r,He=Oe.g,ke=Oe.b;De?(p[0]=qe,p[1]=He,p[2]=ke,p[3]=Fe,g.clearBufferuiv(g.COLOR,0,p)):(_[0]=qe,_[1]=He,_[2]=ke,_[3]=Fe,g.clearBufferiv(g.COLOR,0,_))}else Z|=g.COLOR_BUFFER_BIT}G&&(Z|=g.DEPTH_BUFFER_BIT),K&&(Z|=g.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),g.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),ve.dispose(),ye.dispose(),q.dispose(),ne.dispose(),T.dispose(),z.dispose(),Me.dispose(),Ce.dispose(),$.dispose(),le.dispose(),le.removeEventListener("sessionstart",ht),le.removeEventListener("sessionend",Ke),Te&&(Te.dispose(),Te=null),rt.stop()};function Le(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const E=k.autoReset,G=pe.enabled,K=pe.autoUpdate,Z=pe.needsUpdate,Y=pe.type;C(),k.autoReset=E,pe.enabled=G,pe.autoUpdate=K,pe.needsUpdate=Z,pe.type=Y}function ge(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function X(E){const G=E.target;G.removeEventListener("dispose",X),me(G)}function me(E){Se(E),q.remove(E)}function Se(E){const G=q.get(E).programs;G!==void 0&&(G.forEach(function(K){$.releaseProgram(K)}),E.isShaderMaterial&&$.releaseShaderCache(E))}this.renderBufferDirect=function(E,G,K,Z,Y,Ae){G===null&&(G=Ne);const De=Y.isMesh&&Y.matrixWorld.determinant()<0,Oe=lh(E,G,K,Z,Y);D.setMaterial(Z,De);let Fe=K.index,qe=1;if(Z.wireframe===!0){if(Fe=O.getWireframeAttribute(K),Fe===void 0)return;qe=2}const He=K.drawRange,ke=K.attributes.position;let pt=He.start*qe,$t=(He.start+He.count)*qe;Ae!==null&&(pt=Math.max(pt,Ae.start*qe),$t=Math.min($t,(Ae.start+Ae.count)*qe)),Fe!==null?(pt=Math.max(pt,0),$t=Math.min($t,Fe.count)):ke!=null&&(pt=Math.max(pt,0),$t=Math.min($t,ke.count));const Mt=$t-pt;if(Mt<0||Mt===1/0)return;Me.setup(Y,Z,Oe,K,Fe);let Cn,ut=et;if(Fe!==null&&(Cn=y.get(Fe),ut=ze,ut.setIndex(Cn)),Y.isMesh)Z.wireframe===!0?(D.setLineWidth(Z.wireframeLinewidth*Ie()),ut.setMode(g.LINES)):ut.setMode(g.TRIANGLES);else if(Y.isLine){let Ve=Z.linewidth;Ve===void 0&&(Ve=1),D.setLineWidth(Ve*Ie()),Y.isLineSegments?ut.setMode(g.LINES):Y.isLineLoop?ut.setMode(g.LINE_LOOP):ut.setMode(g.LINE_STRIP)}else Y.isPoints?ut.setMode(g.POINTS):Y.isSprite&&ut.setMode(g.TRIANGLES);if(Y.isBatchedMesh)ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)ut.renderInstances(pt,Mt,Y.count);else if(K.isInstancedBufferGeometry){const Ve=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Nr=Math.min(K.instanceCount,Ve);ut.renderInstances(pt,Mt,Nr)}else ut.render(pt,Mt)};function Ye(E,G,K){E.transparent===!0&&E.side===on&&E.forceSinglePass===!1?(E.side=Yt,E.needsUpdate=!0,ys(E,G,K),E.side=di,E.needsUpdate=!0,ys(E,G,K),E.side=on):ys(E,G,K)}this.compile=function(E,G,K=null){K===null&&(K=E),m=ye.get(K),m.init(),b.push(m),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),E!==K&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(G.layers)&&(m.pushLight(Y),Y.castShadow&&m.pushShadow(Y))}),m.setupLights(x._useLegacyLights);const Z=new Set;return E.traverse(function(Y){const Ae=Y.material;if(Ae)if(Array.isArray(Ae))for(let De=0;De<Ae.length;De++){const Oe=Ae[De];Ye(Oe,K,Y),Z.add(Oe)}else Ye(Ae,K,Y),Z.add(Ae)}),b.pop(),m=null,Z},this.compileAsync=function(E,G,K=null){const Z=this.compile(E,G,K);return new Promise(Y=>{function Ae(){if(Z.forEach(function(De){q.get(De).currentProgram.isReady()&&Z.delete(De)}),Z.size===0){Y(E);return}setTimeout(Ae,10)}R.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let Qe=null;function it(E){Qe&&Qe(E)}function ht(){rt.stop()}function Ke(){rt.start()}const rt=new Gd;rt.setAnimationLoop(it),typeof self<"u"&&rt.setContext(self),this.setAnimationLoop=function(E){Qe=E,le.setAnimationLoop(E),E===null?rt.stop():rt.start()},le.addEventListener("sessionstart",ht),le.addEventListener("sessionend",Ke),this.render=function(E,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,G,L),m=ye.get(E,b.length),m.init(),b.push(m),Re.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),Ue.setFromProjectionMatrix(Re),de=this.localClippingEnabled,J=fe.init(this.clippingPlanes,de),v=ve.get(E,h.length),v.init(),h.push(v),wt(E,G,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(W,ie),this.info.render.frame++,J===!0&&fe.beginShadows();const K=m.state.shadowsArray;if(pe.render(K,E,G),J===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),(le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1)&&Pe.render(v,E),m.setupLights(x._useLegacyLights),G.isArrayCamera){const Z=G.cameras;for(let Y=0,Ae=Z.length;Y<Ae;Y++){const De=Z[Y];mi(v,E,De,De.viewport)}}else mi(v,E,G);L!==null&&(j.updateMultisampleRenderTarget(L),j.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(x,E,G),Me.resetDefaultState(),H=-1,ae=null,b.pop(),b.length>0?m=b[b.length-1]:m=null,h.pop(),h.length>0?v=h[h.length-1]:v=null};function wt(E,G,K,Z){if(E.visible===!1)return;if(E.layers.test(G.layers)){if(E.isGroup)K=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(G);else if(E.isLight)m.pushLight(E),E.castShadow&&m.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ue.intersectsSprite(E)){Z&&Ee.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Re);const De=z.update(E),Oe=E.material;Oe.visible&&v.push(E,De,Oe,K,Ee.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ue.intersectsObject(E))){const De=z.update(E),Oe=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ee.copy(E.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ee.copy(De.boundingSphere.center)),Ee.applyMatrix4(E.matrixWorld).applyMatrix4(Re)),Array.isArray(Oe)){const Fe=De.groups;for(let qe=0,He=Fe.length;qe<He;qe++){const ke=Fe[qe],pt=Oe[ke.materialIndex];pt&&pt.visible&&v.push(E,De,pt,K,Ee.z,ke)}}else Oe.visible&&v.push(E,De,Oe,K,Ee.z,null)}}const Ae=E.children;for(let De=0,Oe=Ae.length;De<Oe;De++)wt(Ae[De],G,K,Z)}function mi(E,G,K,Z){const Y=E.opaque,Ae=E.transmissive,De=E.transparent;m.setupLightsView(K),J===!0&&fe.setGlobalState(x.clippingPlanes,K),Ae.length>0&&gs(Y,Ae,G,K),Z&&D.viewport(M.copy(Z)),Y.length>0&&_s(Y,G,K),Ae.length>0&&_s(Ae,G,K),De.length>0&&_s(De,G,K),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function gs(E,G,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;const Ae=B.isWebGL2;Te===null&&(Te=new Fi(1,1,{generateMipmaps:!0,type:R.has("EXT_color_buffer_half_float")?ss:ci,minFilter:Ii,samples:Ae?4:0})),x.getDrawingBufferSize(we),Ae?Te.setSize(we.x,we.y):Te.setSize(Ja(we.x),Ja(we.y));const De=x.getRenderTarget();x.setRenderTarget(Te),x.getClearColor(oe),N=x.getClearAlpha(),N<1&&x.setClearColor(16777215,.5),x.clear();const Oe=x.toneMapping;x.toneMapping=li,_s(E,K,Z),j.updateMultisampleRenderTarget(Te),j.updateRenderTargetMipmap(Te);let Fe=!1;for(let qe=0,He=G.length;qe<He;qe++){const ke=G[qe],pt=ke.object,$t=ke.geometry,Mt=ke.material,Cn=ke.group;if(Mt.side===on&&pt.layers.test(Z.layers)){const ut=Mt.side;Mt.side=Yt,Mt.needsUpdate=!0,Vl(pt,K,Z,$t,Mt,Cn),Mt.side=ut,Mt.needsUpdate=!0,Fe=!0}}Fe===!0&&(j.updateMultisampleRenderTarget(Te),j.updateRenderTargetMipmap(Te)),x.setRenderTarget(De),x.setClearColor(oe,N),x.toneMapping=Oe}function _s(E,G,K){const Z=G.isScene===!0?G.overrideMaterial:null;for(let Y=0,Ae=E.length;Y<Ae;Y++){const De=E[Y],Oe=De.object,Fe=De.geometry,qe=Z===null?De.material:Z,He=De.group;Oe.layers.test(K.layers)&&Vl(Oe,G,K,Fe,qe,He)}}function Vl(E,G,K,Z,Y,Ae){E.onBeforeRender(x,G,K,Z,Y,Ae),E.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(x,G,K,Z,E,Ae),Y.transparent===!0&&Y.side===on&&Y.forceSinglePass===!1?(Y.side=Yt,Y.needsUpdate=!0,x.renderBufferDirect(K,G,Z,Y,E,Ae),Y.side=di,Y.needsUpdate=!0,x.renderBufferDirect(K,G,Z,Y,E,Ae),Y.side=on):x.renderBufferDirect(K,G,Z,Y,E,Ae),E.onAfterRender(x,G,K,Z,Y,Ae)}function ys(E,G,K){G.isScene!==!0&&(G=Ne);const Z=q.get(E),Y=m.state.lights,Ae=m.state.shadowsArray,De=Y.state.version,Oe=$.getParameters(E,Y.state,Ae,G,K),Fe=$.getProgramCacheKey(Oe);let qe=Z.programs;Z.environment=E.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(E.isMeshStandardMaterial?T:ne).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?G.environmentRotation:E.envMapRotation,qe===void 0&&(E.addEventListener("dispose",X),qe=new Map,Z.programs=qe);let He=qe.get(Fe);if(He!==void 0){if(Z.currentProgram===He&&Z.lightsStateVersion===De)return Xl(E,Oe),He}else Oe.uniforms=$.getUniforms(E),E.onBuild(K,Oe,x),E.onBeforeCompile(Oe,x),He=$.acquireProgram(Oe,Fe),qe.set(Fe,He),Z.uniforms=Oe.uniforms;const ke=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ke.clippingPlanes=fe.uniform),Xl(E,Oe),Z.needsLights=fh(E),Z.lightsStateVersion=De,Z.needsLights&&(ke.ambientLightColor.value=Y.state.ambient,ke.lightProbe.value=Y.state.probe,ke.directionalLights.value=Y.state.directional,ke.directionalLightShadows.value=Y.state.directionalShadow,ke.spotLights.value=Y.state.spot,ke.spotLightShadows.value=Y.state.spotShadow,ke.rectAreaLights.value=Y.state.rectArea,ke.ltc_1.value=Y.state.rectAreaLTC1,ke.ltc_2.value=Y.state.rectAreaLTC2,ke.pointLights.value=Y.state.point,ke.pointLightShadows.value=Y.state.pointShadow,ke.hemisphereLights.value=Y.state.hemi,ke.directionalShadowMap.value=Y.state.directionalShadowMap,ke.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ke.spotShadowMap.value=Y.state.spotShadowMap,ke.spotLightMatrix.value=Y.state.spotLightMatrix,ke.spotLightMap.value=Y.state.spotLightMap,ke.pointShadowMap.value=Y.state.pointShadowMap,ke.pointShadowMatrix.value=Y.state.pointShadowMatrix),Z.currentProgram=He,Z.uniformsList=null,He}function Wl(E){if(E.uniformsList===null){const G=E.currentProgram.getUniforms();E.uniformsList=nr.seqWithValue(G.seq,E.uniforms)}return E.uniformsList}function Xl(E,G){const K=q.get(E);K.outputColorSpace=G.outputColorSpace,K.batching=G.batching,K.instancing=G.instancing,K.instancingColor=G.instancingColor,K.instancingMorph=G.instancingMorph,K.skinning=G.skinning,K.morphTargets=G.morphTargets,K.morphNormals=G.morphNormals,K.morphColors=G.morphColors,K.morphTargetsCount=G.morphTargetsCount,K.numClippingPlanes=G.numClippingPlanes,K.numIntersection=G.numClipIntersection,K.vertexAlphas=G.vertexAlphas,K.vertexTangents=G.vertexTangents,K.toneMapping=G.toneMapping}function lh(E,G,K,Z,Y){G.isScene!==!0&&(G=Ne),j.resetTextureUnits();const Ae=G.fog,De=Z.isMeshStandardMaterial?G.environment:null,Oe=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:pi,Fe=(Z.isMeshStandardMaterial?T:ne).get(Z.envMap||De),qe=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,He=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!K.morphAttributes.position,pt=!!K.morphAttributes.normal,$t=!!K.morphAttributes.color;let Mt=li;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Mt=x.toneMapping);const Cn=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ut=Cn!==void 0?Cn.length:0,Ve=q.get(Z),Nr=m.state.lights;if(J===!0&&(de===!0||E!==ae)){const en=E===ae&&Z.id===H;fe.setState(Z,E,en)}let lt=!1;Z.version===Ve.__version?(Ve.needsLights&&Ve.lightsStateVersion!==Nr.state.version||Ve.outputColorSpace!==Oe||Y.isBatchedMesh&&Ve.batching===!1||!Y.isBatchedMesh&&Ve.batching===!0||Y.isInstancedMesh&&Ve.instancing===!1||!Y.isInstancedMesh&&Ve.instancing===!0||Y.isSkinnedMesh&&Ve.skinning===!1||!Y.isSkinnedMesh&&Ve.skinning===!0||Y.isInstancedMesh&&Ve.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ve.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ve.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ve.instancingMorph===!1&&Y.morphTexture!==null||Ve.envMap!==Fe||Z.fog===!0&&Ve.fog!==Ae||Ve.numClippingPlanes!==void 0&&(Ve.numClippingPlanes!==fe.numPlanes||Ve.numIntersection!==fe.numIntersection)||Ve.vertexAlphas!==qe||Ve.vertexTangents!==He||Ve.morphTargets!==ke||Ve.morphNormals!==pt||Ve.morphColors!==$t||Ve.toneMapping!==Mt||B.isWebGL2===!0&&Ve.morphTargetsCount!==ut)&&(lt=!0):(lt=!0,Ve.__version=Z.version);let gi=Ve.currentProgram;lt===!0&&(gi=ys(Z,G,Y));let ql=!1,Io=!1,Or=!1;const Lt=gi.getUniforms(),_i=Ve.uniforms;if(D.useProgram(gi.program)&&(ql=!0,Io=!0,Or=!0),Z.id!==H&&(H=Z.id,Io=!0),ql||ae!==E){Lt.setValue(g,"projectionMatrix",E.projectionMatrix),Lt.setValue(g,"viewMatrix",E.matrixWorldInverse);const en=Lt.map.cameraPosition;en!==void 0&&en.setValue(g,Ee.setFromMatrixPosition(E.matrixWorld)),B.logarithmicDepthBuffer&&Lt.setValue(g,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Lt.setValue(g,"isOrthographic",E.isOrthographicCamera===!0),ae!==E&&(ae=E,Io=!0,Or=!0)}if(Y.isSkinnedMesh){Lt.setOptional(g,Y,"bindMatrix"),Lt.setOptional(g,Y,"bindMatrixInverse");const en=Y.skeleton;en&&(B.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),Lt.setValue(g,"boneTexture",en.boneTexture,j)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(Lt.setOptional(g,Y,"batchingTexture"),Lt.setValue(g,"batchingTexture",Y._matricesTexture,j));const Fr=K.morphAttributes;if((Fr.position!==void 0||Fr.normal!==void 0||Fr.color!==void 0&&B.isWebGL2===!0)&&he.update(Y,K,gi),(Io||Ve.receiveShadow!==Y.receiveShadow)&&(Ve.receiveShadow=Y.receiveShadow,Lt.setValue(g,"receiveShadow",Y.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(_i.envMap.value=Fe,_i.flipEnvMap.value=Fe.isCubeTexture&&Fe.isRenderTargetTexture===!1?-1:1),Io&&(Lt.setValue(g,"toneMappingExposure",x.toneMappingExposure),Ve.needsLights&&ch(_i,Or),Ae&&Z.fog===!0&&Q.refreshFogUniforms(_i,Ae),Q.refreshMaterialUniforms(_i,Z,ee,V,Te),nr.upload(g,Wl(Ve),_i,j)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(nr.upload(g,Wl(Ve),_i,j),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Lt.setValue(g,"center",Y.center),Lt.setValue(g,"modelViewMatrix",Y.modelViewMatrix),Lt.setValue(g,"normalMatrix",Y.normalMatrix),Lt.setValue(g,"modelMatrix",Y.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const en=Z.uniformsGroups;for(let Br=0,uh=en.length;Br<uh;Br++)if(B.isWebGL2){const Yl=en[Br];Ce.update(Yl,gi),Ce.bind(Yl,gi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return gi}function ch(E,G){E.ambientLightColor.needsUpdate=G,E.lightProbe.needsUpdate=G,E.directionalLights.needsUpdate=G,E.directionalLightShadows.needsUpdate=G,E.pointLights.needsUpdate=G,E.pointLightShadows.needsUpdate=G,E.spotLights.needsUpdate=G,E.spotLightShadows.needsUpdate=G,E.rectAreaLights.needsUpdate=G,E.hemisphereLights.needsUpdate=G}function fh(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,G,K){q.get(E.texture).__webglTexture=G,q.get(E.depthTexture).__webglTexture=K;const Z=q.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=K===void 0,Z.__autoAllocateDepthBuffer||R.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,G){const K=q.get(E);K.__webglFramebuffer=G,K.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(E,G=0,K=0){L=E,P=G,I=K;let Z=!0,Y=null,Ae=!1,De=!1;if(E){const Fe=q.get(E);Fe.__useDefaultFramebuffer!==void 0?(D.bindFramebuffer(g.FRAMEBUFFER,null),Z=!1):Fe.__webglFramebuffer===void 0?j.setupRenderTarget(E):Fe.__hasExternalTextures&&j.rebindTextures(E,q.get(E.texture).__webglTexture,q.get(E.depthTexture).__webglTexture);const qe=E.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(De=!0);const He=q.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(He[G])?Y=He[G][K]:Y=He[G],Ae=!0):B.isWebGL2&&E.samples>0&&j.useMultisampledRTT(E)===!1?Y=q.get(E).__webglMultisampledFramebuffer:Array.isArray(He)?Y=He[K]:Y=He,M.copy(E.viewport),w.copy(E.scissor),re=E.scissorTest}else M.copy(ce).multiplyScalar(ee).floor(),w.copy(ue).multiplyScalar(ee).floor(),re=_e;if(D.bindFramebuffer(g.FRAMEBUFFER,Y)&&B.drawBuffers&&Z&&D.drawBuffers(E,Y),D.viewport(M),D.scissor(w),D.setScissorTest(re),Ae){const Fe=q.get(E.texture);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_CUBE_MAP_POSITIVE_X+G,Fe.__webglTexture,K)}else if(De){const Fe=q.get(E.texture),qe=G||0;g.framebufferTextureLayer(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,Fe.__webglTexture,K||0,qe)}H=-1},this.readRenderTargetPixels=function(E,G,K,Z,Y,Ae,De){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=q.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&De!==void 0&&(Oe=Oe[De]),Oe){D.bindFramebuffer(g.FRAMEBUFFER,Oe);try{const Fe=E.texture,qe=Fe.format,He=Fe.type;if(qe!==dn&&be.convert(qe)!==g.getParameter(g.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const ke=He===ss&&(R.has("EXT_color_buffer_half_float")||B.isWebGL2&&R.has("EXT_color_buffer_float"));if(He!==ci&&be.convert(He)!==g.getParameter(g.IMPLEMENTATION_COLOR_READ_TYPE)&&!(He===Gn&&(B.isWebGL2||R.has("OES_texture_float")||R.has("WEBGL_color_buffer_float")))&&!ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=E.width-Z&&K>=0&&K<=E.height-Y&&g.readPixels(G,K,Z,Y,be.convert(qe),be.convert(He),Ae)}finally{const Fe=L!==null?q.get(L).__webglFramebuffer:null;D.bindFramebuffer(g.FRAMEBUFFER,Fe)}}},this.copyFramebufferToTexture=function(E,G,K=0){const Z=Math.pow(2,-K),Y=Math.floor(G.image.width*Z),Ae=Math.floor(G.image.height*Z);j.setTexture2D(G,0),g.copyTexSubImage2D(g.TEXTURE_2D,K,0,0,E.x,E.y,Y,Ae),D.unbindTexture()},this.copyTextureToTexture=function(E,G,K,Z=0){const Y=G.image.width,Ae=G.image.height,De=be.convert(K.format),Oe=be.convert(K.type);j.setTexture2D(K,0),g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,K.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,K.unpackAlignment),G.isDataTexture?g.texSubImage2D(g.TEXTURE_2D,Z,E.x,E.y,Y,Ae,De,Oe,G.image.data):G.isCompressedTexture?g.compressedTexSubImage2D(g.TEXTURE_2D,Z,E.x,E.y,G.mipmaps[0].width,G.mipmaps[0].height,De,G.mipmaps[0].data):g.texSubImage2D(g.TEXTURE_2D,Z,E.x,E.y,De,Oe,G.image),Z===0&&K.generateMipmaps&&g.generateMipmap(g.TEXTURE_2D),D.unbindTexture()},this.copyTextureToTexture3D=function(E,G,K,Z,Y=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Ae=Math.round(E.max.x-E.min.x),De=Math.round(E.max.y-E.min.y),Oe=E.max.z-E.min.z+1,Fe=be.convert(Z.format),qe=be.convert(Z.type);let He;if(Z.isData3DTexture)j.setTexture3D(Z,0),He=g.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)j.setTexture2DArray(Z,0),He=g.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL,Z.flipY),g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),g.pixelStorei(g.UNPACK_ALIGNMENT,Z.unpackAlignment);const ke=g.getParameter(g.UNPACK_ROW_LENGTH),pt=g.getParameter(g.UNPACK_IMAGE_HEIGHT),$t=g.getParameter(g.UNPACK_SKIP_PIXELS),Mt=g.getParameter(g.UNPACK_SKIP_ROWS),Cn=g.getParameter(g.UNPACK_SKIP_IMAGES),ut=K.isCompressedTexture?K.mipmaps[Y]:K.image;g.pixelStorei(g.UNPACK_ROW_LENGTH,ut.width),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,ut.height),g.pixelStorei(g.UNPACK_SKIP_PIXELS,E.min.x),g.pixelStorei(g.UNPACK_SKIP_ROWS,E.min.y),g.pixelStorei(g.UNPACK_SKIP_IMAGES,E.min.z),K.isDataTexture||K.isData3DTexture?g.texSubImage3D(He,Y,G.x,G.y,G.z,Ae,De,Oe,Fe,qe,ut.data):Z.isCompressedArrayTexture?g.compressedTexSubImage3D(He,Y,G.x,G.y,G.z,Ae,De,Oe,Fe,ut.data):g.texSubImage3D(He,Y,G.x,G.y,G.z,Ae,De,Oe,Fe,qe,ut),g.pixelStorei(g.UNPACK_ROW_LENGTH,ke),g.pixelStorei(g.UNPACK_IMAGE_HEIGHT,pt),g.pixelStorei(g.UNPACK_SKIP_PIXELS,$t),g.pixelStorei(g.UNPACK_SKIP_ROWS,Mt),g.pixelStorei(g.UNPACK_SKIP_IMAGES,Cn),Y===0&&Z.generateMipmaps&&g.generateMipmap(He),D.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?j.setTextureCube(E,0):E.isData3DTexture?j.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?j.setTexture2DArray(E,0):j.setTexture2D(E,0),D.unbindTexture()},this.resetState=function(){P=0,I=0,L=null,D.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=e===Rl?"display-p3":"srgb",t.unpackColorSpace=tt.workingColorSpace===Rr?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}}class Uv extends Kd{}Uv.prototype.isWebGL1Renderer=!0;class Dl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=i}clone(){return new Dl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Nv extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class el extends Lo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const $f=new ct,tl=new Ir,Vs=new Cr,Ws=new F;class Kf extends At{constructor(e=new Ut,t=new el){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,o=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vs.copy(i.boundingSphere),Vs.applyMatrix4(o),Vs.radius+=s,e.ray.intersectsSphere(Vs)===!1)return;$f.copy(o).invert(),tl.copy(e.ray).applyMatrix4($f);const r=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let _=d,v=p;_<v;_++){const m=c.getX(_);Ws.fromBufferAttribute(u,m),Zf(Ws,m,l,o,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let _=d,v=p;_<v;_++)Ws.fromBufferAttribute(u,_),Zf(Ws,_,l,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const o=t[i[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=o.length;s<a;s++){const r=o[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}}function Zf(n,e,t,i,o,s,a){const r=tl.distanceSqToPoint(n);if(r<t){const l=new F;tl.closestPointToPoint(n,l),l.applyMatrix4(i);const c=o.ray.origin.distanceTo(l);if(c<o.near||c>o.far)return;s.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:e,face:null,object:a})}}class Rn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,o=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(o),t.push(s),o=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let o=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let r=0,l=s-1,c;for(;r<=l;)if(o=Math.floor(r+(l-r)/2),c=i[o]-a,c<0)r=o+1;else if(c>0)l=o-1;else{l=o;break}if(o=l,i[o]===a)return o/(s-1);const f=i[o],d=i[o+1]-f,p=(a-f)/d;return(o+p)/(s-1)}getTangent(e,t){let o=e-1e-4,s=e+1e-4;o<0&&(o=0),s>1&&(s=1);const a=this.getPoint(o),r=this.getPoint(s),l=t||(a.isVector2?new se:new F);return l.copy(r).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new F,o=[],s=[],a=[],r=new F,l=new ct;for(let p=0;p<=e;p++){const _=p/e;o[p]=this.getTangentAt(_,new F)}s[0]=new F,a[0]=new F;let c=Number.MAX_VALUE;const f=Math.abs(o[0].x),u=Math.abs(o[0].y),d=Math.abs(o[0].z);f<=c&&(c=f,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),r.crossVectors(o[0],i).normalize(),s[0].crossVectors(o[0],r),a[0].crossVectors(o[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),a[p]=a[p-1].clone(),r.crossVectors(o[p-1],o[p]),r.length()>Number.EPSILON){r.normalize();const _=Math.acos(bt(o[p-1].dot(o[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(r,_))}a[p].crossVectors(o[p],s[p])}if(t===!0){let p=Math.acos(bt(s[0].dot(s[e]),-1,1));p/=e,o[0].dot(r.crossVectors(s[0],s[e]))>0&&(p=-p);for(let _=1;_<=e;_++)s[_].applyMatrix4(l.makeRotationAxis(o[_],p*_)),a[_].crossVectors(o[_],s[_])}return{tangents:o,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ul extends Rn{constructor(e=0,t=0,i=1,o=1,s=0,a=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=o,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=r,this.aRotation=l}getPoint(e,t=new se){const i=t,o=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=o;for(;s>o;)s-=o;s<Number.EPSILON&&(a?s=0:s=o),this.aClockwise===!0&&!a&&(s===o?s=-o:s=s-o);const r=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*f-p*u+this.aX,c=d*u+p*f+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Ov extends Ul{constructor(e,t,i,o,s,a){super(e,t,i,i,o,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Nl(){let n=0,e=0,t=0,i=0;function o(s,a,r,l){n=s,e=r,t=-3*s+3*a-2*r-l,i=2*s-2*a+r+l}return{initCatmullRom:function(s,a,r,l,c){o(a,r,c*(r-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,r,l,c,f,u){let d=(a-s)/c-(r-s)/(c+f)+(r-a)/f,p=(r-a)/f-(l-a)/(f+u)+(l-r)/u;d*=f,p*=f,o(a,r,d,p)},calc:function(s){const a=s*s,r=a*s;return n+e*s+t*a+i*r}}}const Xs=new F,wa=new Nl,La=new Nl,Ra=new Nl;class Zd extends Rn{constructor(e=[],t=!1,i="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=o}getPoint(e,t=new F){const i=t,o=this.points,s=o.length,a=(s-(this.closed?0:1))*e;let r=Math.floor(a),l=a-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:l===0&&r===s-1&&(r=s-2,l=1);let c,f;this.closed||r>0?c=o[(r-1)%s]:(Xs.subVectors(o[0],o[1]).add(o[0]),c=Xs);const u=o[r%s],d=o[(r+1)%s];if(this.closed||r+2<s?f=o[(r+2)%s]:(Xs.subVectors(o[s-1],o[s-2]).add(o[s-1]),f=Xs),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(f),p);v<1e-4&&(v=1),_<1e-4&&(_=v),m<1e-4&&(m=v),wa.initNonuniformCatmullRom(c.x,u.x,d.x,f.x,_,v,m),La.initNonuniformCatmullRom(c.y,u.y,d.y,f.y,_,v,m),Ra.initNonuniformCatmullRom(c.z,u.z,d.z,f.z,_,v,m)}else this.curveType==="catmullrom"&&(wa.initCatmullRom(c.x,u.x,d.x,f.x,this.tension),La.initCatmullRom(c.y,u.y,d.y,f.y,this.tension),Ra.initCatmullRom(c.z,u.z,d.z,f.z,this.tension));return i.set(wa.calc(l),La.calc(l),Ra.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new F().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Jf(n,e,t,i,o){const s=(i-e)*.5,a=(o-t)*.5,r=n*n,l=n*r;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*r+s*n+t}function Fv(n,e){const t=1-n;return t*t*e}function Bv(n,e){return 2*(1-n)*n*e}function zv(n,e){return n*n*e}function Jo(n,e,t,i){return Fv(n,e)+Bv(n,t)+zv(n,i)}function Hv(n,e){const t=1-n;return t*t*t*e}function kv(n,e){const t=1-n;return 3*t*t*n*e}function Gv(n,e){return 3*(1-n)*n*n*e}function Vv(n,e){return n*n*n*e}function Qo(n,e,t,i,o){return Hv(n,e)+kv(n,t)+Gv(n,i)+Vv(n,o)}class Jd extends Rn{constructor(e=new se,t=new se,i=new se,o=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=o}getPoint(e,t=new se){const i=t,o=this.v0,s=this.v1,a=this.v2,r=this.v3;return i.set(Qo(e,o.x,s.x,a.x,r.x),Qo(e,o.y,s.y,a.y,r.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Wv extends Rn{constructor(e=new F,t=new F,i=new F,o=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=o}getPoint(e,t=new F){const i=t,o=this.v0,s=this.v1,a=this.v2,r=this.v3;return i.set(Qo(e,o.x,s.x,a.x,r.x),Qo(e,o.y,s.y,a.y,r.y),Qo(e,o.z,s.z,a.z,r.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Qd extends Rn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xv extends Rn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eh extends Rn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){const i=t,o=this.v0,s=this.v1,a=this.v2;return i.set(Jo(e,o.x,s.x,a.x),Jo(e,o.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class th extends Rn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){const i=t,o=this.v0,s=this.v1,a=this.v2;return i.set(Jo(e,o.x,s.x,a.x),Jo(e,o.y,s.y,a.y),Jo(e,o.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class nh extends Rn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){const i=t,o=this.points,s=(o.length-1)*e,a=Math.floor(s),r=s-a,l=o[a===0?a:a-1],c=o[a],f=o[a>o.length-2?o.length-1:a+1],u=o[a>o.length-3?o.length-1:a+2];return i.set(Jf(r,l.x,c.x,f.x,u.x),Jf(r,l.y,c.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const o=e.points[t];this.points.push(new se().fromArray(o))}return this}}var gr=Object.freeze({__proto__:null,ArcCurve:Ov,CatmullRomCurve3:Zd,CubicBezierCurve:Jd,CubicBezierCurve3:Wv,EllipseCurve:Ul,LineCurve:Qd,LineCurve3:Xv,QuadraticBezierCurve:eh,QuadraticBezierCurve3:th,SplineCurve:nh});class qv extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gr[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),o=this.getCurveLengths();let s=0;for(;s<o.length;){if(o[s]>=i){const a=o[s]-i,r=this.curves[s],l=r.getLength(),c=l===0?0:1-a/l;return r.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,o=this.curves.length;i<o;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let o=0,s=this.curves;o<s.length;o++){const a=s[o],r=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(r);for(let c=0;c<l.length;c++){const f=l[c];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const o=e.curves[t];this.curves.push(new gr[o.type]().fromJSON(o))}return this}}class Qf extends qv{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Qd(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,o){const s=new eh(this.currentPoint.clone(),new se(e,t),new se(i,o));return this.curves.push(s),this.currentPoint.set(i,o),this}bezierCurveTo(e,t,i,o,s,a){const r=new Jd(this.currentPoint.clone(),new se(e,t),new se(i,o),new se(s,a));return this.curves.push(r),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new nh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,o,s,a){const r=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+r,t+l,i,o,s,a),this}absarc(e,t,i,o,s,a){return this.absellipse(e,t,i,i,o,s,a),this}ellipse(e,t,i,o,s,a,r,l){const c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+c,t+f,i,o,s,a,r,l),this}absellipse(e,t,i,o,s,a,r,l){const c=new Ul(e,t,i,o,s,a,r,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ol extends Ut{constructor(e=1,t=1,i=1,o=32,s=1,a=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:o,heightSegments:s,openEnded:a,thetaStart:r,thetaLength:l};const c=this;o=Math.floor(o),s=Math.floor(s);const f=[],u=[],d=[],p=[];let _=0;const v=[],m=i/2;let h=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(f),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function b(){const S=new F,P=new F;let I=0;const L=(t-e)/i;for(let H=0;H<=s;H++){const ae=[],M=H/s,w=M*(t-e)+e;for(let re=0;re<=o;re++){const oe=re/o,N=oe*l+r,te=Math.sin(N),V=Math.cos(N);P.x=w*te,P.y=-M*i+m,P.z=w*V,u.push(P.x,P.y,P.z),S.set(te,L,V).normalize(),d.push(S.x,S.y,S.z),p.push(oe,1-M),ae.push(_++)}v.push(ae)}for(let H=0;H<o;H++)for(let ae=0;ae<s;ae++){const M=v[ae][H],w=v[ae+1][H],re=v[ae+1][H+1],oe=v[ae][H+1];f.push(M,w,oe),f.push(w,re,oe),I+=6}c.addGroup(h,I,0),h+=I}function x(S){const P=_,I=new se,L=new F;let H=0;const ae=S===!0?e:t,M=S===!0?1:-1;for(let re=1;re<=o;re++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),_++;const w=_;for(let re=0;re<=o;re++){const N=re/o*l+r,te=Math.cos(N),V=Math.sin(N);L.x=ae*V,L.y=m*M,L.z=ae*te,u.push(L.x,L.y,L.z),d.push(0,M,0),I.x=te*.5+.5,I.y=V*.5*M+.5,p.push(I.x,I.y),_++}for(let re=0;re<o;re++){const oe=P+re,N=w+re;S===!0?f.push(N,N+1,oe):f.push(N+1,N,oe),H+=3}c.addGroup(h,H,S===!0?1:2),h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ol(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fl extends Ol{constructor(e=1,t=1,i=32,o=1,s=!1,a=0,r=Math.PI*2){super(0,e,t,i,o,s,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:r}}static fromJSON(e){return new Fl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Dr extends Qf{constructor(e){super(e),this.uuid=wo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,o=this.holes.length;i<o;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const o=e.holes[t];this.holes.push(new Qf().fromJSON(o))}return this}}const Yv={triangulate:function(n,e,t=2){const i=e&&e.length,o=i?e[0]*t:n.length;let s=ih(n,0,o,t,!0);const a=[];if(!s||s.next===s.prev)return a;let r,l,c,f,u,d,p;if(i&&(s=Jv(n,e,s,t)),n.length>80*t){r=c=n[0],l=f=n[1];for(let _=t;_<o;_+=t)u=n[_],d=n[_+1],u<r&&(r=u),d<l&&(l=d),u>c&&(c=u),d>f&&(f=d);p=Math.max(c-r,f-l),p=p!==0?32767/p:0}return rs(s,a,t,r,l,p,0),a}};function ih(n,e,t,i,o){let s,a;if(o===cM(n,e,t,i)>0)for(s=e;s<t;s+=i)a=eu(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=eu(s,n[s],n[s+1],a);return a&&Ur(a,a.next)&&(ls(a),a=a.next),a}function zi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ur(t,t.next)||dt(t.prev,t,t.next)===0)){if(ls(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function rs(n,e,t,i,o,s,a){if(!n)return;!a&&s&&iM(n,i,o,s);let r=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?$v(n,i,o,s):jv(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),ls(n),n=c.next,r=c.next;continue}if(n=c,n===r){a?a===1?(n=Kv(zi(n),e,t),rs(n,e,t,i,o,s,2)):a===2&&Zv(n,e,t,i,o,s):rs(zi(n),e,t,i,o,s,1);break}}}function jv(n){const e=n.prev,t=n,i=n.next;if(dt(e,t,i)>=0)return!1;const o=e.x,s=t.x,a=i.x,r=e.y,l=t.y,c=i.y,f=o<s?o<a?o:a:s<a?s:a,u=r<l?r<c?r:c:l<c?l:c,d=o>s?o>a?o:a:s>a?s:a,p=r>l?r>c?r:c:l>c?l:c;let _=i.next;for(;_!==e;){if(_.x>=f&&_.x<=d&&_.y>=u&&_.y<=p&&uo(o,r,s,l,a,c,_.x,_.y)&&dt(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function $v(n,e,t,i){const o=n.prev,s=n,a=n.next;if(dt(o,s,a)>=0)return!1;const r=o.x,l=s.x,c=a.x,f=o.y,u=s.y,d=a.y,p=r<l?r<c?r:c:l<c?l:c,_=f<u?f<d?f:d:u<d?u:d,v=r>l?r>c?r:c:l>c?l:c,m=f>u?f>d?f:d:u>d?u:d,h=nl(p,_,e,t,i),b=nl(v,m,e,t,i);let x=n.prevZ,S=n.nextZ;for(;x&&x.z>=h&&S&&S.z<=b;){if(x.x>=p&&x.x<=v&&x.y>=_&&x.y<=m&&x!==o&&x!==a&&uo(r,f,l,u,c,d,x.x,x.y)&&dt(x.prev,x,x.next)>=0||(x=x.prevZ,S.x>=p&&S.x<=v&&S.y>=_&&S.y<=m&&S!==o&&S!==a&&uo(r,f,l,u,c,d,S.x,S.y)&&dt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;x&&x.z>=h;){if(x.x>=p&&x.x<=v&&x.y>=_&&x.y<=m&&x!==o&&x!==a&&uo(r,f,l,u,c,d,x.x,x.y)&&dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;S&&S.z<=b;){if(S.x>=p&&S.x<=v&&S.y>=_&&S.y<=m&&S!==o&&S!==a&&uo(r,f,l,u,c,d,S.x,S.y)&&dt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Kv(n,e,t){let i=n;do{const o=i.prev,s=i.next.next;!Ur(o,s)&&oh(o,i,i.next,s)&&as(o,s)&&as(s,o)&&(e.push(o.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),ls(i),ls(i.next),i=n=s),i=i.next}while(i!==n);return zi(i)}function Zv(n,e,t,i,o,s){let a=n;do{let r=a.next.next;for(;r!==a.prev;){if(a.i!==r.i&&rM(a,r)){let l=sh(a,r);a=zi(a,a.next),l=zi(l,l.next),rs(a,e,t,i,o,s,0),rs(l,e,t,i,o,s,0);return}r=r.next}a=a.next}while(a!==n)}function Jv(n,e,t,i){const o=[];let s,a,r,l,c;for(s=0,a=e.length;s<a;s++)r=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=ih(n,r,l,i,!1),c===c.next&&(c.steiner=!0),o.push(sM(c));for(o.sort(Qv),s=0;s<o.length;s++)t=eM(o[s],t);return t}function Qv(n,e){return n.x-e.x}function eM(n,e){const t=tM(n,e);if(!t)return e;const i=sh(t,n);return zi(i,i.next),zi(t,t.next)}function tM(n,e){let t=e,i=-1/0,o;const s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>i&&(i=d,o=t.x<t.next.x?t:t.next,d===s))return o}t=t.next}while(t!==e);if(!o)return null;const r=o,l=o.x,c=o.y;let f=1/0,u;t=o;do s>=t.x&&t.x>=l&&s!==t.x&&uo(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(s-t.x),as(t,n)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&nM(o,t)))&&(o=t,f=u)),t=t.next;while(t!==r);return o}function nM(n,e){return dt(n.prev,n,e.prev)<0&&dt(e.next,n,n.next)<0}function iM(n,e,t,i){let o=n;do o.z===0&&(o.z=nl(o.x,o.y,e,t,i)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==n);o.prevZ.nextZ=null,o.prevZ=null,oM(o)}function oM(n){let e,t,i,o,s,a,r,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,r=0,e=0;e<c&&(r++,i=i.nextZ,!!i);e++);for(l=c;r>0||l>0&&i;)r!==0&&(l===0||!i||t.z<=i.z)?(o=t,t=t.nextZ,r--):(o=i,i=i.nextZ,l--),s?s.nextZ=o:n=o,o.prevZ=s,s=o;t=i}s.nextZ=null,c*=2}while(a>1);return n}function nl(n,e,t,i,o){return n=(n-t)*o|0,e=(e-i)*o|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function sM(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function uo(n,e,t,i,o,s,a,r){return(o-a)*(e-r)>=(n-a)*(s-r)&&(n-a)*(i-r)>=(t-a)*(e-r)&&(t-a)*(s-r)>=(o-a)*(i-r)}function rM(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!aM(n,e)&&(as(n,e)&&as(e,n)&&lM(n,e)&&(dt(n.prev,n,e.prev)||dt(n,e.prev,e))||Ur(n,e)&&dt(n.prev,n,n.next)>0&&dt(e.prev,e,e.next)>0)}function dt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ur(n,e){return n.x===e.x&&n.y===e.y}function oh(n,e,t,i){const o=Ys(dt(n,e,t)),s=Ys(dt(n,e,i)),a=Ys(dt(t,i,n)),r=Ys(dt(t,i,e));return!!(o!==s&&a!==r||o===0&&qs(n,t,e)||s===0&&qs(n,i,e)||a===0&&qs(t,n,i)||r===0&&qs(t,e,i))}function qs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ys(n){return n>0?1:n<0?-1:0}function aM(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&oh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function as(n,e){return dt(n.prev,n,n.next)<0?dt(n,e,n.next)>=0&&dt(n,n.prev,e)>=0:dt(n,e,n.prev)<0||dt(n,n.next,e)<0}function lM(n,e){let t=n,i=!1;const o=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&o<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function sh(n,e){const t=new il(n.i,n.x,n.y),i=new il(e.i,e.x,e.y),o=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=o,o.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function eu(n,e,t,i){const o=new il(n,e,t);return i?(o.next=i.next,o.prev=i,i.next.prev=o,i.next=o):(o.prev=o,o.next=o),o}function ls(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function il(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function cM(n,e,t,i){let o=0;for(let s=e,a=t-i;s<t;s+=i)o+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return o}class fi{static area(e){const t=e.length;let i=0;for(let o=t-1,s=0;s<t;o=s++)i+=e[o].x*e[s].y-e[s].x*e[o].y;return i*.5}static isClockWise(e){return fi.area(e)<0}static triangulateShape(e,t){const i=[],o=[],s=[];tu(e),nu(i,e);let a=e.length;t.forEach(tu);for(let l=0;l<t.length;l++)o.push(a),a+=t[l].length,nu(i,t[l]);const r=Yv.triangulate(i,o);for(let l=0;l<r.length;l+=3)s.push(r.slice(l,l+3));return s}}function tu(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function nu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Bl extends Ut{constructor(e=new Dr([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,o=[],s=[];for(let r=0,l=e.length;r<l;r++){const c=e[r];a(c)}this.setAttribute("position",new ft(o,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(r){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,_=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const h=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:fM;let x,S=!1,P,I,L,H;h&&(x=h.getSpacedPoints(f),S=!0,d=!1,P=h.computeFrenetFrames(f,!1),I=new F,L=new F,H=new F),d||(m=0,p=0,_=0,v=0);const ae=r.extractPoints(c);let M=ae.shape;const w=ae.holes;if(!fi.isClockWise(M)){M=M.reverse();for(let g=0,A=w.length;g<A;g++){const R=w[g];fi.isClockWise(R)&&(w[g]=R.reverse())}}const oe=fi.triangulateShape(M,w),N=M;for(let g=0,A=w.length;g<A;g++){const R=w[g];M=M.concat(R)}function te(g,A,R){return A||console.error("THREE.ExtrudeGeometry: vec does not exist"),g.clone().addScaledVector(A,R)}const V=M.length,ee=oe.length;function W(g,A,R){let B,D,k;const q=g.x-A.x,j=g.y-A.y,ne=R.x-g.x,T=R.y-g.y,y=q*q+j*j,O=q*T-j*ne;if(Math.abs(O)>Number.EPSILON){const z=Math.sqrt(y),$=Math.sqrt(ne*ne+T*T),Q=A.x-j/z,ve=A.y+q/z,ye=R.x-T/$,fe=R.y+ne/$,pe=((ye-Q)*T-(fe-ve)*ne)/(q*T-j*ne);B=Q+q*pe-g.x,D=ve+j*pe-g.y;const Pe=B*B+D*D;if(Pe<=2)return new se(B,D);k=Math.sqrt(Pe/2)}else{let z=!1;q>Number.EPSILON?ne>Number.EPSILON&&(z=!0):q<-Number.EPSILON?ne<-Number.EPSILON&&(z=!0):Math.sign(j)===Math.sign(T)&&(z=!0),z?(B=-j,D=q,k=Math.sqrt(y)):(B=q,D=j,k=Math.sqrt(y/2))}return new se(B/k,D/k)}const ie=[];for(let g=0,A=N.length,R=A-1,B=g+1;g<A;g++,R++,B++)R===A&&(R=0),B===A&&(B=0),ie[g]=W(N[g],N[R],N[B]);const ce=[];let ue,_e=ie.concat();for(let g=0,A=w.length;g<A;g++){const R=w[g];ue=[];for(let B=0,D=R.length,k=D-1,q=B+1;B<D;B++,k++,q++)k===D&&(k=0),q===D&&(q=0),ue[B]=W(R[B],R[k],R[q]);ce.push(ue),_e=_e.concat(ue)}for(let g=0;g<m;g++){const A=g/m,R=p*Math.cos(A*Math.PI/2),B=_*Math.sin(A*Math.PI/2)+v;for(let D=0,k=N.length;D<k;D++){const q=te(N[D],ie[D],B);Re(q.x,q.y,-R)}for(let D=0,k=w.length;D<k;D++){const q=w[D];ue=ce[D];for(let j=0,ne=q.length;j<ne;j++){const T=te(q[j],ue[j],B);Re(T.x,T.y,-R)}}}const Ue=_+v;for(let g=0;g<V;g++){const A=d?te(M[g],_e[g],Ue):M[g];S?(L.copy(P.normals[0]).multiplyScalar(A.x),I.copy(P.binormals[0]).multiplyScalar(A.y),H.copy(x[0]).add(L).add(I),Re(H.x,H.y,H.z)):Re(A.x,A.y,0)}for(let g=1;g<=f;g++)for(let A=0;A<V;A++){const R=d?te(M[A],_e[A],Ue):M[A];S?(L.copy(P.normals[g]).multiplyScalar(R.x),I.copy(P.binormals[g]).multiplyScalar(R.y),H.copy(x[g]).add(L).add(I),Re(H.x,H.y,H.z)):Re(R.x,R.y,u/f*g)}for(let g=m-1;g>=0;g--){const A=g/m,R=p*Math.cos(A*Math.PI/2),B=_*Math.sin(A*Math.PI/2)+v;for(let D=0,k=N.length;D<k;D++){const q=te(N[D],ie[D],B);Re(q.x,q.y,u+R)}for(let D=0,k=w.length;D<k;D++){const q=w[D];ue=ce[D];for(let j=0,ne=q.length;j<ne;j++){const T=te(q[j],ue[j],B);S?Re(T.x,T.y+x[f-1].y,x[f-1].x+R):Re(T.x,T.y,u+R)}}}J(),de();function J(){const g=o.length/3;if(d){let A=0,R=V*A;for(let B=0;B<ee;B++){const D=oe[B];we(D[2]+R,D[1]+R,D[0]+R)}A=f+m*2,R=V*A;for(let B=0;B<ee;B++){const D=oe[B];we(D[0]+R,D[1]+R,D[2]+R)}}else{for(let A=0;A<ee;A++){const R=oe[A];we(R[2],R[1],R[0])}for(let A=0;A<ee;A++){const R=oe[A];we(R[0]+V*f,R[1]+V*f,R[2]+V*f)}}i.addGroup(g,o.length/3-g,0)}function de(){const g=o.length/3;let A=0;Te(N,A),A+=N.length;for(let R=0,B=w.length;R<B;R++){const D=w[R];Te(D,A),A+=D.length}i.addGroup(g,o.length/3-g,1)}function Te(g,A){let R=g.length;for(;--R>=0;){const B=R;let D=R-1;D<0&&(D=g.length-1);for(let k=0,q=f+m*2;k<q;k++){const j=V*k,ne=V*(k+1),T=A+B+j,y=A+D+j,O=A+D+ne,z=A+B+ne;Ee(T,y,O,z)}}}function Re(g,A,R){l.push(g),l.push(A),l.push(R)}function we(g,A,R){Ne(g),Ne(A),Ne(R);const B=o.length/3,D=b.generateTopUV(i,o,B-3,B-2,B-1);Ie(D[0]),Ie(D[1]),Ie(D[2])}function Ee(g,A,R,B){Ne(g),Ne(A),Ne(B),Ne(A),Ne(R),Ne(B);const D=o.length/3,k=b.generateSideWallUV(i,o,D-6,D-3,D-2,D-1);Ie(k[0]),Ie(k[1]),Ie(k[3]),Ie(k[1]),Ie(k[2]),Ie(k[3])}function Ne(g){o.push(l[g*3+0]),o.push(l[g*3+1]),o.push(l[g*3+2])}function Ie(g){s.push(g.x),s.push(g.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return uM(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const r=t[e.shapes[s]];i.push(r)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new gr[o.type]().fromJSON(o)),new Bl(i,e.options)}}const fM={generateTopUV:function(n,e,t,i,o){const s=e[t*3],a=e[t*3+1],r=e[i*3],l=e[i*3+1],c=e[o*3],f=e[o*3+1];return[new se(s,a),new se(r,l),new se(c,f)]},generateSideWallUV:function(n,e,t,i,o,s){const a=e[t*3],r=e[t*3+1],l=e[t*3+2],c=e[i*3],f=e[i*3+1],u=e[i*3+2],d=e[o*3],p=e[o*3+1],_=e[o*3+2],v=e[s*3],m=e[s*3+1],h=e[s*3+2];return Math.abs(r-f)<Math.abs(a-c)?[new se(a,1-l),new se(c,1-u),new se(d,1-_),new se(v,1-h)]:[new se(r,1-l),new se(f,1-u),new se(p,1-_),new se(m,1-h)]}};function uM(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,o=n.length;i<o;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class zl extends Ut{constructor(e=.5,t=1,i=32,o=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:o,thetaStart:s,thetaLength:a},i=Math.max(3,i),o=Math.max(1,o);const r=[],l=[],c=[],f=[];let u=e;const d=(t-e)/o,p=new F,_=new se;for(let v=0;v<=o;v++){for(let m=0;m<=i;m++){const h=s+m/i*a;p.x=u*Math.cos(h),p.y=u*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),_.x=(p.x/t+1)/2,_.y=(p.y/t+1)/2,f.push(_.x,_.y)}u+=d}for(let v=0;v<o;v++){const m=v*(i+1);for(let h=0;h<i;h++){const b=h+m,x=b,S=b+i+1,P=b+i+2,I=b+1;r.push(x,S,I),r.push(S,P,I)}}this.setIndex(r),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zl(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Hl extends Ut{constructor(e=new Dr([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],o=[],s=[],a=[];let r=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let f=0;f<e.length;f++)c(e[f]),this.addGroup(r,l,f),r+=l,l=0;this.setIndex(i),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(s,3)),this.setAttribute("uv",new ft(a,2));function c(f){const u=o.length/3,d=f.extractPoints(t);let p=d.shape;const _=d.holes;fi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,h=_.length;m<h;m++){const b=_[m];fi.isClockWise(b)===!0&&(_[m]=b.reverse())}const v=fi.triangulateShape(p,_);for(let m=0,h=_.length;m<h;m++){const b=_[m];p=p.concat(b)}for(let m=0,h=p.length;m<h;m++){const b=p[m];o.push(b.x,b.y,0),s.push(0,0,1),a.push(b.x,b.y)}for(let m=0,h=v.length;m<h;m++){const b=v[m],x=b[0]+u,S=b[1]+u,P=b[2]+u;i.push(x,S,P),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return dM(t,e)}static fromJSON(e,t){const i=[];for(let o=0,s=e.shapes.length;o<s;o++){const a=t[e.shapes[o]];i.push(a)}return new Hl(i,e.curveSegments)}}function dM(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const o=n[t];e.shapes.push(o.uuid)}else e.shapes.push(n.uuid);return e}class Ao extends Ut{constructor(e=1,t=32,i=16,o=0,s=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:o,phiLength:s,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+r,Math.PI);let c=0;const f=[],u=new F,d=new F,p=[],_=[],v=[],m=[];for(let h=0;h<=i;h++){const b=[],x=h/i;let S=0;h===0&&a===0?S=.5/t:h===i&&l===Math.PI&&(S=-.5/t);for(let P=0;P<=t;P++){const I=P/t;u.x=-e*Math.cos(o+I*s)*Math.sin(a+x*r),u.y=e*Math.cos(a+x*r),u.z=e*Math.sin(o+I*s)*Math.sin(a+x*r),_.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(I+S,1-x),b.push(c++)}f.push(b)}for(let h=0;h<i;h++)for(let b=0;b<t;b++){const x=f[h][b+1],S=f[h][b],P=f[h+1][b],I=f[h+1][b+1];(h!==0||a>0)&&p.push(x,S,I),(h!==i-1||l<Math.PI)&&p.push(S,P,I)}this.setIndex(p),this.setAttribute("position",new ft(_,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ao(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class kl extends Ut{constructor(e=new th(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,o=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:o,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const r=new F,l=new F,c=new se;let f=new F;const u=[],d=[],p=[],_=[];v(),this.setIndex(_),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(p,2));function v(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),b(),h()}function m(x){f=e.getPointAt(x/t,f);const S=a.normals[x],P=a.binormals[x];for(let I=0;I<=o;I++){const L=I/o*Math.PI*2,H=Math.sin(L),ae=-Math.cos(L);l.x=ae*S.x+H*P.x,l.y=ae*S.y+H*P.y,l.z=ae*S.z+H*P.z,l.normalize(),d.push(l.x,l.y,l.z),r.x=f.x+i*l.x,r.y=f.y+i*l.y,r.z=f.z+i*l.z,u.push(r.x,r.y,r.z)}}function h(){for(let x=1;x<=t;x++)for(let S=1;S<=o;S++){const P=(o+1)*(x-1)+(S-1),I=(o+1)*x+(S-1),L=(o+1)*x+S,H=(o+1)*(x-1)+S;_.push(P,I,H),_.push(I,L,H)}}function b(){for(let x=0;x<=t;x++)for(let S=0;S<=o;S++)c.x=x/t,c.y=S/o,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new kl(new gr[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class cs extends Lo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cd,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class rh extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}}const Ca=new ct,iu=new F,ou=new F;class hM{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Il,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;iu.setFromMatrixPosition(e.matrixWorld),t.position.copy(iu),ou.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ou),t.updateMatrixWorld(),Ca.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ca),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ca)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class pM extends hM{constructor(){super(new Vd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ia extends rh{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new pM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class mM extends rh{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const su=new ct;class gM{constructor(e,t,i=0,o=1/0){this.ray=new Ir(e,t),this.near=i,this.far=o,this.camera=null,this.layers=new Cl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return su.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(su),this}intersectObject(e,t=!0,i=[]){return ol(e,this,i,t),i.sort(ru),i}intersectObjects(e,t=!0,i=[]){for(let o=0,s=e.length;o<s;o++)ol(e[o],this,i,t);return i.sort(ru),i}}function ru(n,e){return n.distance-e.distance}function ol(n,e,t,i){if(n.layers.test(e.layers)&&n.raycast(e,t),i===!0){const o=n.children;for(let s=0,a=o.length;s<a;s++)ol(o[s],e,t,!0)}}class au{constructor(e=1,t=0,i=0){return this.radius=e,this.phi=t,this.theta=i,this}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(bt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);const lu={type:"change"},Pa={type:"start"},cu={type:"end"},js=new Ir,fu=new ni,_M=Math.cos(70*v_.DEG2RAD);class yM extends ki{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Vi.ROTATE,MIDDLE:Vi.DOLLY,RIGHT:Vi.PAN},this.touches={ONE:Wi.ROTATE,TWO:Wi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return r.phi},this.getAzimuthalAngle=function(){return r.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(C){C.addEventListener("keydown",ye),this._domElementKeyEvents=C},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",ye),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(lu),i.update(),s=o.NONE},this.update=function(){const C=new F,le=new Bi().setFromUnitVectors(e.up,new F(0,1,0)),Le=le.clone().invert(),U=new F,ge=new Bi,X=new F,me=2*Math.PI;return function(Ye=null){const Qe=i.object.position;C.copy(Qe).sub(i.target),C.applyQuaternion(le),r.setFromVector3(C),i.autoRotate&&s===o.NONE&&re(M(Ye)),i.enableDamping?(r.theta+=l.theta*i.dampingFactor,r.phi+=l.phi*i.dampingFactor):(r.theta+=l.theta,r.phi+=l.phi);let it=i.minAzimuthAngle,ht=i.maxAzimuthAngle;isFinite(it)&&isFinite(ht)&&(it<-Math.PI?it+=me:it>Math.PI&&(it-=me),ht<-Math.PI?ht+=me:ht>Math.PI&&(ht-=me),it<=ht?r.theta=Math.max(it,Math.min(ht,r.theta)):r.theta=r.theta>(it+ht)/2?Math.max(it,r.theta):Math.min(ht,r.theta)),r.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,r.phi)),r.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(f,i.dampingFactor):i.target.add(f),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor);let Ke=!1;if(i.zoomToCursor&&I||i.object.isOrthographicCamera)r.radius=ce(r.radius);else{const rt=r.radius;r.radius=ce(r.radius*c),Ke=rt!=r.radius}if(C.setFromSpherical(r),C.applyQuaternion(Le),Qe.copy(i.target).add(C),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,f.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),f.set(0,0,0)),i.zoomToCursor&&I){let rt=null;if(i.object.isPerspectiveCamera){const wt=C.length();rt=ce(wt*c);const mi=wt-rt;i.object.position.addScaledVector(S,mi),i.object.updateMatrixWorld(),Ke=!!mi}else if(i.object.isOrthographicCamera){const wt=new F(P.x,P.y,0);wt.unproject(i.object);const mi=i.object.zoom;i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Ke=mi!==i.object.zoom;const gs=new F(P.x,P.y,0);gs.unproject(i.object),i.object.position.sub(gs).add(wt),i.object.updateMatrixWorld(),rt=C.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;rt!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(rt).add(i.object.position):(js.origin.copy(i.object.position),js.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(js.direction))<_M?e.lookAt(i.target):(fu.setFromNormalAndCoplanarPoint(i.object.up,i.target),js.intersectPlane(fu,i.target))))}else if(i.object.isOrthographicCamera){const rt=i.object.zoom;i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),rt!==i.object.zoom&&(i.object.updateProjectionMatrix(),Ke=!0)}return c=1,I=!1,Ke||U.distanceToSquared(i.object.position)>a||8*(1-ge.dot(i.object.quaternion))>a||X.distanceToSquared(i.target)>a?(i.dispatchEvent(lu),U.copy(i.object.position),ge.copy(i.object.quaternion),X.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Pe),i.domElement.removeEventListener("pointerdown",j),i.domElement.removeEventListener("pointercancel",T),i.domElement.removeEventListener("wheel",z),i.domElement.removeEventListener("pointermove",ne),i.domElement.removeEventListener("pointerup",T),i.domElement.getRootNode().removeEventListener("keydown",Q,{capture:!0}),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",ye),i._domElementKeyEvents=null)};const i=this,o={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=o.NONE;const a=1e-6,r=new au,l=new au;let c=1;const f=new F,u=new se,d=new se,p=new se,_=new se,v=new se,m=new se,h=new se,b=new se,x=new se,S=new F,P=new se;let I=!1;const L=[],H={};let ae=!1;function M(C){return C!==null?2*Math.PI/60*i.autoRotateSpeed*C:2*Math.PI/60/60*i.autoRotateSpeed}function w(C){const le=Math.abs(C*.01);return Math.pow(.95,i.zoomSpeed*le)}function re(C){l.theta-=C}function oe(C){l.phi-=C}const N=function(){const C=new F;return function(Le,U){C.setFromMatrixColumn(U,0),C.multiplyScalar(-Le),f.add(C)}}(),te=function(){const C=new F;return function(Le,U){i.screenSpacePanning===!0?C.setFromMatrixColumn(U,1):(C.setFromMatrixColumn(U,0),C.crossVectors(i.object.up,C)),C.multiplyScalar(Le),f.add(C)}}(),V=function(){const C=new F;return function(Le,U){const ge=i.domElement;if(i.object.isPerspectiveCamera){const X=i.object.position;C.copy(X).sub(i.target);let me=C.length();me*=Math.tan(i.object.fov/2*Math.PI/180),N(2*Le*me/ge.clientHeight,i.object.matrix),te(2*U*me/ge.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(N(Le*(i.object.right-i.object.left)/i.object.zoom/ge.clientWidth,i.object.matrix),te(U*(i.object.top-i.object.bottom)/i.object.zoom/ge.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function ee(C){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function W(C){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function ie(C,le){if(!i.zoomToCursor)return;I=!0;const Le=i.domElement.getBoundingClientRect(),U=C-Le.left,ge=le-Le.top,X=Le.width,me=Le.height;P.x=U/X*2-1,P.y=-(ge/me)*2+1,S.set(P.x,P.y,1).unproject(i.object).sub(i.object.position).normalize()}function ce(C){return Math.max(i.minDistance,Math.min(i.maxDistance,C))}function ue(C){u.set(C.clientX,C.clientY)}function _e(C){ie(C.clientX,C.clientX),h.set(C.clientX,C.clientY)}function Ue(C){_.set(C.clientX,C.clientY)}function J(C){d.set(C.clientX,C.clientY),p.subVectors(d,u).multiplyScalar(i.rotateSpeed);const le=i.domElement;re(2*Math.PI*p.x/le.clientHeight),oe(2*Math.PI*p.y/le.clientHeight),u.copy(d),i.update()}function de(C){b.set(C.clientX,C.clientY),x.subVectors(b,h),x.y>0?ee(w(x.y)):x.y<0&&W(w(x.y)),h.copy(b),i.update()}function Te(C){v.set(C.clientX,C.clientY),m.subVectors(v,_).multiplyScalar(i.panSpeed),V(m.x,m.y),_.copy(v),i.update()}function Re(C){ie(C.clientX,C.clientY),C.deltaY<0?W(w(C.deltaY)):C.deltaY>0&&ee(w(C.deltaY)),i.update()}function we(C){let le=!1;switch(C.code){case i.keys.UP:C.ctrlKey||C.metaKey||C.shiftKey?oe(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(0,i.keyPanSpeed),le=!0;break;case i.keys.BOTTOM:C.ctrlKey||C.metaKey||C.shiftKey?oe(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(0,-i.keyPanSpeed),le=!0;break;case i.keys.LEFT:C.ctrlKey||C.metaKey||C.shiftKey?re(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(i.keyPanSpeed,0),le=!0;break;case i.keys.RIGHT:C.ctrlKey||C.metaKey||C.shiftKey?re(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):V(-i.keyPanSpeed,0),le=!0;break}le&&(C.preventDefault(),i.update())}function Ee(C){if(L.length===1)u.set(C.pageX,C.pageY);else{const le=Me(C),Le=.5*(C.pageX+le.x),U=.5*(C.pageY+le.y);u.set(Le,U)}}function Ne(C){if(L.length===1)_.set(C.pageX,C.pageY);else{const le=Me(C),Le=.5*(C.pageX+le.x),U=.5*(C.pageY+le.y);_.set(Le,U)}}function Ie(C){const le=Me(C),Le=C.pageX-le.x,U=C.pageY-le.y,ge=Math.sqrt(Le*Le+U*U);h.set(0,ge)}function g(C){i.enableZoom&&Ie(C),i.enablePan&&Ne(C)}function A(C){i.enableZoom&&Ie(C),i.enableRotate&&Ee(C)}function R(C){if(L.length==1)d.set(C.pageX,C.pageY);else{const Le=Me(C),U=.5*(C.pageX+Le.x),ge=.5*(C.pageY+Le.y);d.set(U,ge)}p.subVectors(d,u).multiplyScalar(i.rotateSpeed);const le=i.domElement;re(2*Math.PI*p.x/le.clientHeight),oe(2*Math.PI*p.y/le.clientHeight),u.copy(d)}function B(C){if(L.length===1)v.set(C.pageX,C.pageY);else{const le=Me(C),Le=.5*(C.pageX+le.x),U=.5*(C.pageY+le.y);v.set(Le,U)}m.subVectors(v,_).multiplyScalar(i.panSpeed),V(m.x,m.y),_.copy(v)}function D(C){const le=Me(C),Le=C.pageX-le.x,U=C.pageY-le.y,ge=Math.sqrt(Le*Le+U*U);b.set(0,ge),x.set(0,Math.pow(b.y/h.y,i.zoomSpeed)),ee(x.y),h.copy(b);const X=(C.pageX+le.x)*.5,me=(C.pageY+le.y)*.5;ie(X,me)}function k(C){i.enableZoom&&D(C),i.enablePan&&B(C)}function q(C){i.enableZoom&&D(C),i.enableRotate&&R(C)}function j(C){i.enabled!==!1&&(L.length===0&&(i.domElement.setPointerCapture(C.pointerId),i.domElement.addEventListener("pointermove",ne),i.domElement.addEventListener("pointerup",T)),!ze(C)&&(he(C),C.pointerType==="touch"?fe(C):y(C)))}function ne(C){i.enabled!==!1&&(C.pointerType==="touch"?pe(C):O(C))}function T(C){switch(et(C),L.length){case 0:i.domElement.releasePointerCapture(C.pointerId),i.domElement.removeEventListener("pointermove",ne),i.domElement.removeEventListener("pointerup",T),i.dispatchEvent(cu),s=o.NONE;break;case 1:const le=L[0],Le=H[le];fe({pointerId:le,pageX:Le.x,pageY:Le.y});break}}function y(C){let le;switch(C.button){case 0:le=i.mouseButtons.LEFT;break;case 1:le=i.mouseButtons.MIDDLE;break;case 2:le=i.mouseButtons.RIGHT;break;default:le=-1}switch(le){case Vi.DOLLY:if(i.enableZoom===!1)return;_e(C),s=o.DOLLY;break;case Vi.ROTATE:if(C.ctrlKey||C.metaKey||C.shiftKey){if(i.enablePan===!1)return;Ue(C),s=o.PAN}else{if(i.enableRotate===!1)return;ue(C),s=o.ROTATE}break;case Vi.PAN:if(C.ctrlKey||C.metaKey||C.shiftKey){if(i.enableRotate===!1)return;ue(C),s=o.ROTATE}else{if(i.enablePan===!1)return;Ue(C),s=o.PAN}break;default:s=o.NONE}s!==o.NONE&&i.dispatchEvent(Pa)}function O(C){switch(s){case o.ROTATE:if(i.enableRotate===!1)return;J(C);break;case o.DOLLY:if(i.enableZoom===!1)return;de(C);break;case o.PAN:if(i.enablePan===!1)return;Te(C);break}}function z(C){i.enabled===!1||i.enableZoom===!1||s!==o.NONE||(C.preventDefault(),i.dispatchEvent(Pa),Re($(C)),i.dispatchEvent(cu))}function $(C){const le=C.deltaMode,Le={clientX:C.clientX,clientY:C.clientY,deltaY:C.deltaY};switch(le){case 1:Le.deltaY*=16;break;case 2:Le.deltaY*=100;break}return C.ctrlKey&&!ae&&(Le.deltaY*=10),Le}function Q(C){C.key==="Control"&&(ae=!0,i.domElement.getRootNode().addEventListener("keyup",ve,{passive:!0,capture:!0}))}function ve(C){C.key==="Control"&&(ae=!1,i.domElement.getRootNode().removeEventListener("keyup",ve,{passive:!0,capture:!0}))}function ye(C){i.enabled===!1||i.enablePan===!1||we(C)}function fe(C){switch(be(C),L.length){case 1:switch(i.touches.ONE){case Wi.ROTATE:if(i.enableRotate===!1)return;Ee(C),s=o.TOUCH_ROTATE;break;case Wi.PAN:if(i.enablePan===!1)return;Ne(C),s=o.TOUCH_PAN;break;default:s=o.NONE}break;case 2:switch(i.touches.TWO){case Wi.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;g(C),s=o.TOUCH_DOLLY_PAN;break;case Wi.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;A(C),s=o.TOUCH_DOLLY_ROTATE;break;default:s=o.NONE}break;default:s=o.NONE}s!==o.NONE&&i.dispatchEvent(Pa)}function pe(C){switch(be(C),s){case o.TOUCH_ROTATE:if(i.enableRotate===!1)return;R(C),i.update();break;case o.TOUCH_PAN:if(i.enablePan===!1)return;B(C),i.update();break;case o.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;k(C),i.update();break;case o.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;q(C),i.update();break;default:s=o.NONE}}function Pe(C){i.enabled!==!1&&C.preventDefault()}function he(C){L.push(C.pointerId)}function et(C){delete H[C.pointerId];for(let le=0;le<L.length;le++)if(L[le]==C.pointerId){L.splice(le,1);return}}function ze(C){for(let le=0;le<L.length;le++)if(L[le]==C.pointerId)return!0;return!1}function be(C){let le=H[C.pointerId];le===void 0&&(le=new se,H[C.pointerId]=le),le.set(C.pageX,C.pageY)}function Me(C){const le=C.pointerId===L[0]?L[1]:L[0];return H[le]}i.domElement.addEventListener("contextmenu",Pe),i.domElement.addEventListener("pointerdown",j),i.domElement.addEventListener("pointercancel",T),i.domElement.addEventListener("wheel",z,{passive:!1}),i.domElement.getRootNode().addEventListener("keydown",Q,{passive:!0,capture:!0}),this.update()}}let hn,oi,qt,Li,Gl=[],sl=null,fs,Oi,rl=null;function xM(n){hn=new Nv,hn.background=new $e(657946),hn.fog=new Dl(657946,50,150);const e=n.clientWidth,t=n.clientHeight;return oi=new nn(45,e/t,.1,1e3),oi.position.set(0,30,50),qt=new Kd({antialias:!0}),qt.setSize(e,t),qt.setPixelRatio(Math.min(window.devicePixelRatio,2)),qt.shadowMap.enabled=!0,qt.shadowMap.type=Td,n.appendChild(qt.domElement),Li=new yM(oi,qt.domElement),Li.enableDamping=!0,Li.dampingFactor=.05,Li.minDistance=20,Li.maxDistance=100,Li.maxPolarAngle=Math.PI/2.2,vM(),MM(),LM(),window.addEventListener("resize",()=>{const i=n.clientWidth,o=n.clientHeight;oi.aspect=i/o,oi.updateProjectionMatrix(),qt.setSize(i,o)}),ah(),hn}function TM(n){sl=n}function vM(){const n=new mM(4210784,.5);hn.add(n);const e=new Ia(16777215,1.2);e.position.set(20,40,20),e.castShadow=!0,e.shadow.mapSize.width=2048,e.shadow.mapSize.height=2048,hn.add(e);const t=new Ia(6324479,.4);t.position.set(-20,20,-20),hn.add(t);const i=new Ia(16764032,.3);i.position.set(0,30,-30),hn.add(i)}function MM(){const n=new Wn,e=new ms(40,35),t=new cs({color:1714746,side:on,roughness:.8}),i=new gt(e,t);i.rotation.x=-Math.PI/2,i.receiveShadow=!0,n.add(i);const o=[new se(-15,8),new se(-12,10),new se(-8,12),new se(-3,13),new se(2,12),new se(6,10),new se(10,8),new se(14,4),new se(16,0),new se(15,-4),new se(12,-8),new se(8,-10),new se(4,-12),new se(0,-13),new se(-5,-12),new se(-9,-10),new se(-13,-6),new se(-16,-2),new se(-17,2),new se(-16,6),new se(-15,8)],s=new Dr(o),a={depth:.5,bevelEnabled:!0,bevelThickness:.1,bevelSize:.2,bevelSegments:3},r=new Bl(s,a),l=new cs({color:2968175,roughness:.7,metalness:.1}),c=new gt(r,l);c.rotation.x=-Math.PI/2,c.position.y=.01,c.castShadow=!0,n.add(c),SM(n),EM(n),bM(n),hn.add(n)}function SM(n){[{pos:[-8,6],name:"长安",scale:[3,2.5]},{pos:[8,5],name:"金陵",scale:[2.5,2]},{pos:[0,8],name:"燕京",scale:[2.5,2]},{pos:[-3,-2],name:"荆州",scale:[3,2.5]},{pos:[10,-3],name:"吴越",scale:[3,2]},{pos:[-12,2],name:"巴蜀",scale:[3,3]},{pos:[2,-6],name:"潇湘",scale:[2.5,2.5]}].forEach(t=>{const i=new Ro(t.scale[0],.3,t.scale[1]),o=new cs({color:new $e().setHSL(.55+Math.random()*.1,.4,.35),roughness:.8}),s=new gt(i,o);s.position.set(t.pos[0],.15,t.pos[1]),s.castShadow=!0,n.add(s)})}function EM(n){[[-14,8,-12,6,-10,4,-8,2,-5,0,-2,-2,0,-4,3,-6,6,-8],[-10,10,-8,8,-6,6,-4,5,-2,6,0,5,3,4,6,3,10,2,14,1]].forEach((t,i)=>{const o=[];for(let c=0;c<t.length;c+=2)o.push(new F(t[c],.3,t[c+1]));const s=new Zd(o),a=new kl(s,64,.15,8,!1),r=new cs({color:4886722,roughness:.3,metalness:.3,transparent:!0,opacity:.8}),l=new gt(a,r);n.add(l)})}function bM(n){[{pos:[-10,7],height:2},{pos:[-6,10],height:1.8},{pos:[0,10],height:2.2},{pos:[5,8],height:1.5},{pos:[-14,0],height:2.5},{pos:[-8,-5],height:1.8},{pos:[8,-6],height:1.5}].forEach(t=>{const i=new Fl(1.2,t.height,8),o=new cs({color:3824202,roughness:.9}),s=new gt(i,o);s.position.set(t.pos[0],t.height/2+.5,t.pos[1]),s.castShadow=!0,n.add(s)})}function AM(n,e){rl=e,n.forEach(t=>{const i=new Wn,o=new Ao(.5,32,32),s=new ri({color:16763904,transparent:!0,opacity:.3}),a=new gt(o,s);i.add(a);const r=new Ao(.25,16,16),l=new ri({color:16768324}),c=new gt(r,l);i.add(c),i.position.set(t.position[0],1.5,t.position[1]),i.userData={location:t},Gl.push(i),hn.add(i),wM(i)})}function wM(n){const e=n.position.y;let t=Math.random()*Math.PI*2;function i(){t+=.02,n.position.y=e+Math.sin(t)*.3,n.rotation.y+=.01,n.children[0].material.opacity=.2+Math.sin(t*2)*.15,requestAnimationFrame(i)}i()}function LM(){fs=new gM,Oi=new se,qt.domElement.addEventListener("click",RM),qt.domElement.addEventListener("mousemove",CM)}function RM(n){const e=qt.domElement.getBoundingClientRect();Oi.x=(n.clientX-e.left)/e.width*2-1,Oi.y=-((n.clientY-e.top)/e.height)*2+1,fs.setFromCamera(Oi,oi);const t=fs.intersectObjects(Gl,!0);if(t.length>0){let i=t[0].object;for(;i.parent&&!i.userData.location;)i=i.parent;i.userData.location&&rl&&rl(i.userData.location)}}function CM(n){const e=qt.domElement.getBoundingClientRect();Oi.x=(n.clientX-e.left)/e.width*2-1,Oi.y=-((n.clientY-e.top)/e.height)*2+1,fs.setFromCamera(Oi,oi);const t=fs.intersectObjects(Gl,!0);qt.domElement.style.cursor=t.length>0?"pointer":"grab"}function ah(){requestAnimationFrame(ah),Li.update(),sl&&sl.update(),qt.render(hn,oi)}class IM{constructor(e){this.scene=e,this.activeEffects=new Map}playEffect(e,t){switch(this.stopEffect(e),e){case"waterfall":this.createWaterfallEffect(t);break;case"birds":this.createBirdsEffect(t);break;case"petals":this.createPetalsEffect(t);break;case"ink":this.createInkEffect(t);break;default:this.createWaterfallEffect(t)}}stopEffect(e){if(this.activeEffects.has(e)){const t=this.activeEffects.get(e);t.particles&&this.scene.remove(t.particles),t.group&&this.scene.remove(t.group),t.interval&&clearInterval(t.interval),this.activeEffects.delete(e)}}createWaterfallEffect(e){const i=new Ut,o=new Float32Array(800*3),s=[],a=new Float32Array(800);for(let c=0;c<800;c++)o[c*3]=e[0]+(Math.random()-.5)*3,o[c*3+1]=e[1]+8+Math.random()*5,o[c*3+2]=e[1]+(Math.random()-.5)*1.5,s.push({x:(Math.random()-.5)*.05,y:-.15-Math.random()*.1,z:(Math.random()-.5)*.05}),a[c]=Math.random()*2+1;i.setAttribute("position",new Qt(o,3)),i.setAttribute("size",new Qt(a,1));const r=new el({color:8965375,transparent:!0,opacity:.7,size:.15,blending:cr,depthWrite:!1}),l=new Kf(i,r);this.scene.add(l),this.activeEffects.set("waterfall",{particles:l,velocities:s,particleCount:800,baseY:e[1]+8,baseX:e[0],baseZ:e[1]})}createBirdsEffect(e){const t=new Wn,i=[];for(let o=0;o<12;o++){const s=this.createBird();s.position.set(e[0]+(Math.random()-.5)*6,3+Math.random()*3,e[1]+(Math.random()-.5)*6),s.userData={phase:Math.random()*Math.PI*2,speed:.02+Math.random()*.02,radius:2+Math.random()*2,centerX:e[0],centerZ:e[1]},i.push(s),t.add(s)}this.scene.add(t),this.activeEffects.set("birds",{group:t,birds:i})}createBird(){const e=new Wn,t=new Ao(.08,8,8),i=new ri({color:1710618}),o=new gt(t,i);e.add(o);const s=new Dr;s.moveTo(0,0),s.quadraticCurveTo(.15,.05,.3,0),s.quadraticCurveTo(.15,-.02,0,0);const a=new Hl(s),r=new ri({color:2763306,side:on}),l=new gt(a,r);l.position.set(-.05,0,0),l.userData.offset=0,e.add(l);const c=new gt(a,r);return c.position.set(.05,0,0),c.rotation.y=Math.PI,c.userData.offset=Math.PI,e.add(c),e.userData.leftWing=l,e.userData.rightWing=c,e}createPetalsEffect(e){const i=new Ut,o=new Float32Array(300*3),s=[],a=[],r=[16758465,16761035,16738740,16748964];for(let f=0;f<300;f++)o[f*3]=e[0]+(Math.random()-.5)*8,o[f*3+1]=6+Math.random()*4,o[f*3+2]=e[1]+(Math.random()-.5)*8,s.push({x:Math.random()*Math.PI,y:Math.random()*Math.PI,z:Math.random()*Math.PI,speedX:(Math.random()-.5)*.02,speedY:(Math.random()-.5)*.03,speedZ:(Math.random()-.5)*.02}),a.push({x:(Math.random()-.5)*.02,y:-.02-Math.random()*.02,z:(Math.random()-.5)*.02});i.setAttribute("position",new Qt(o,3));const l=new el({color:r[Math.floor(Math.random()*r.length)],transparent:!0,opacity:.8,size:.12,blending:cr}),c=new Kf(i,l);this.scene.add(c),this.activeEffects.set("petals",{particles:c,velocities:a,rotations:s,particleCount:300,baseX:e[0],baseZ:e[1]})}createInkEffect(e){const t=new Wn,i=[];for(let r=0;r<8;r++){const l=new zl(.1,.15,32),c=new ri({color:1710618,transparent:!0,opacity:.8,side:on}),f=new gt(l,c);f.rotation.x=-Math.PI/2,f.position.set(e[0]+(Math.random()-.5)*2,.6,e[1]+(Math.random()-.5)*2),f.userData={scale:.1,maxScale:1.5+Math.random(),speed:.005+Math.random()*.005},i.push(f),t.add(f)}const o=new Ao(.1,16,16),s=new ri({color:657930,transparent:!0,opacity:.9}),a=setInterval(()=>{const r=new gt(o,s);r.position.set(e[0]+(Math.random()-.5)*3,5,e[1]+(Math.random()-.5)*3),r.userData={falling:!0,speed:.1},t.add(r)},300);this.scene.add(t),this.activeEffects.set("ink",{group:t,rings:i,interval:a})}update(){this.activeEffects.forEach((e,t)=>{switch(t){case"waterfall":this.updateWaterfall(e);break;case"birds":this.updateBirds(e);break;case"petals":this.updatePetals(e);break;case"ink":this.updateInk(e);break}})}updateWaterfall(e){const t=e.particles.geometry.attributes.position.array;for(let i=0;i<e.particleCount;i++)t[i*3]+=e.velocities[i].x,t[i*3+1]+=e.velocities[i].y,t[i*3+2]+=e.velocities[i].z,t[i*3+1]<e.baseY-2&&(t[i*3]=e.baseX+(Math.random()-.5)*3,t[i*3+1]=e.baseY+5+Math.random()*3,t[i*3+2]=e.baseZ+(Math.random()-.5)*1.5);e.particles.geometry.attributes.position.needsUpdate=!0}updateBirds(e){const t=Date.now()*.001;e.birds.forEach(i=>{const o=i.userData;o.phase+=o.speed,i.position.x=o.centerX+Math.cos(o.phase)*o.radius,i.position.z=o.centerZ+Math.sin(o.phase*.7)*o.radius*.7,i.position.y+=Math.sin(o.phase*3)*.01,i.rotation.y=o.phase+Math.PI/2;const s=Math.sin(t*10+i.userData.leftWing.userData.offset)*.5;i.userData.leftWing.rotation.z=s,i.userData.rightWing.rotation.z=-s})}updatePetals(e){const t=e.particles.geometry.attributes.position.array;for(let i=0;i<e.particleCount;i++)t[i*3]+=e.velocities[i].x+Math.sin(Date.now()*.001+i)*.005,t[i*3+1]+=e.velocities[i].y,t[i*3+2]+=e.velocities[i].z,t[i*3+1]<.5&&(t[i*3]=e.baseX+(Math.random()-.5)*8,t[i*3+1]=6+Math.random()*4,t[i*3+2]=e.baseZ+(Math.random()-.5)*8);e.particles.geometry.attributes.position.needsUpdate=!0}updateInk(e){e.rings.forEach(t=>{t.userData.scale<t.userData.maxScale&&(t.userData.scale+=t.userData.speed,t.scale.set(t.userData.scale,t.userData.scale,1),t.material.opacity=Math.max(0,.8-t.userData.scale/t.userData.maxScale*.8))}),e.group.children.forEach(t=>{t.userData.falling&&(t.position.y-=t.userData.speed,t.userData.speed+=.005,t.position.y<.7&&(t.userData.falling=!1,t.material.opacity=0))})}}const PM={id:"app"},DM={__name:"App",setup(n){const e=Wo(null),t=Wo(null),i=Wo("all"),o=f=>{t.value=f,l(f)},s=Ko(()=>{if(!t.value)return[];let f=Zo.filter(u=>u.locationId===t.value.id);return i.value!=="all"&&(f=f.filter(u=>u.dynasty===i.value)),f}),a=f=>{i.value=f},r=()=>{t.value&&window.effectManager.stopEffect(t.value.effectType),t.value=null,i.value="all"},l=f=>{f.effectType&&window.effectManager.playEffect(f.effectType,f.position)},c=f=>{const u=new SpeechSynthesisUtterance(f);u.lang="zh-CN",u.rate=.8,speechSynthesis.speak(u)};return qu(()=>{const f=xM(e.value);window.effectManager=new IM(f),TM(window.effectManager);const u=Zo.reduce((d,p)=>(d.find(_=>_.id===p.locationId)||d.push({id:p.locationId,name:p.location,position:p.coordinates,effectType:p.effectType}),d),[]);AM(u,d=>{t.value=d,l(d)})}),Zs(t,(f,u)=>{u&&u.id!==(f==null?void 0:f.id)&&window.effectManager.stopEffect(u.effectType)}),(f,u)=>(mt(),xt("div",PM,[je("div",{id:"scene-container",ref_key:"sceneContainer",ref:e},null,512),an(km),an(ig,{onSelectLocation:o}),t.value?(mt(),dd(vg,{key:0,location:t.value,poems:s.value,"selected-dynasty":i.value,onClose:r,onSelectDynasty:a,onPlayAudio:c},null,8,["location","poems","selected-dynasty"])):$o("",!0)]))}};Nm(DM).mount("#app");
