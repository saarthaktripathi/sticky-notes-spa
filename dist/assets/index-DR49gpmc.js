(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))i(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const n of r.addedNodes)n.tagName==="LINK"&&n.rel==="modulepreload"&&i(n)}).observe(document,{childList:!0,subtree:!0});function e(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(o){if(o.ep)return;o.ep=!0;const r=e(o);fetch(o.href,r)}})();/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const I=globalThis,X=I.ShadowRoot&&(I.ShadyCSS===void 0||I.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tt=Symbol(),it=new WeakMap;let gt=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==tt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(X&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=it.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&it.set(e,t))}return t}toString(){return this.cssText}};const At=s=>new gt(typeof s=="string"?s:s+"",void 0,tt),j=(s,...t)=>{const e=s.length===1?s[0]:t.reduce((i,o,r)=>i+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+s[r+1],s[0]);return new gt(e,s,tt)},Ct=(s,t)=>{if(X)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(const e of t){const i=document.createElement("style"),o=I.litNonce;o!==void 0&&i.setAttribute("nonce",o),i.textContent=e.cssText,s.appendChild(i)}},st=X?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(const i of t.cssRules)e+=i.cssText;return At(e)})(s):s;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:xt,defineProperty:Et,getOwnPropertyDescriptor:St,getOwnPropertyNames:Pt,getOwnPropertySymbols:Nt,getPrototypeOf:Ot}=Object,v=globalThis,rt=v.trustedTypes,Tt=rt?rt.emptyScript:"",J=v.reactiveElementPolyfillSupport,D=(s,t)=>s,q={toAttribute(s,t){switch(t){case Boolean:s=s?Tt:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},et=(s,t)=>!xt(s,t),nt={attribute:!0,type:String,converter:q,reflect:!1,useDefault:!1,hasChanged:et};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),v.litPropertyMetadata??(v.litPropertyMetadata=new WeakMap);let E=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=nt){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),o=this.getPropertyDescriptor(t,i,e);o!==void 0&&Et(this.prototype,t,o)}}static getPropertyDescriptor(t,e,i){const{get:o,set:r}=St(this.prototype,t)??{get(){return this[e]},set(n){this[e]=n}};return{get:o,set(n){const l=o==null?void 0:o.call(this);r==null||r.call(this,n),this.requestUpdate(t,l,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??nt}static _$Ei(){if(this.hasOwnProperty(D("elementProperties")))return;const t=Ot(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(D("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(D("properties"))){const e=this.properties,i=[...Pt(e),...Nt(e)];for(const o of i)this.createProperty(o,e[o])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,o]of e)this.elementProperties.set(i,o)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const o=this._$Eu(e,i);o!==void 0&&this._$Eh.set(o,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const o of i)e.unshift(st(o))}else t!==void 0&&e.push(st(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ct(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var i;return(i=e.hostConnected)==null?void 0:i.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var i;return(i=e.hostDisconnected)==null?void 0:i.call(e)})}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){var r;const i=this.constructor.elementProperties.get(t),o=this.constructor._$Eu(t,i);if(o!==void 0&&i.reflect===!0){const n=(((r=i.converter)==null?void 0:r.toAttribute)!==void 0?i.converter:q).toAttribute(e,i.type);this._$Em=t,n==null?this.removeAttribute(o):this.setAttribute(o,n),this._$Em=null}}_$AK(t,e){var r,n;const i=this.constructor,o=i._$Eh.get(t);if(o!==void 0&&this._$Em!==o){const l=i.getPropertyOptions(o),a=typeof l.converter=="function"?{fromAttribute:l.converter}:((r=l.converter)==null?void 0:r.fromAttribute)!==void 0?l.converter:q;this._$Em=o;const c=a.fromAttribute(e,l.type);this[o]=c??((n=this._$Ej)==null?void 0:n.get(o))??c,this._$Em=null}}requestUpdate(t,e,i,o=!1,r){var n;if(t!==void 0){const l=this.constructor;if(o===!1&&(r=this[t]),i??(i=l.getPropertyOptions(t)),!((i.hasChanged??et)(r,e)||i.useDefault&&i.reflect&&r===((n=this._$Ej)==null?void 0:n.get(t))&&!this.hasAttribute(l._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:o,wrapped:r},n){i&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,n??e??this[t]),r!==!0||n!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),o===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var i;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[r,n]of this._$Ep)this[r]=n;this._$Ep=void 0}const o=this.constructor.elementProperties;if(o.size>0)for(const[r,n]of o){const{wrapped:l}=n,a=this[r];l!==!0||this._$AL.has(r)||a===void 0||this.C(r,void 0,n,a)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),(i=this._$EO)==null||i.forEach(o=>{var r;return(r=o.hostUpdate)==null?void 0:r.call(o)}),this.update(e)):this._$EM()}catch(o){throw t=!1,this._$EM(),o}t&&this._$AE(e)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(i=>{var o;return(o=i.hostUpdated)==null?void 0:o.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};E.elementStyles=[],E.shadowRootOptions={mode:"open"},E[D("elementProperties")]=new Map,E[D("finalized")]=new Map,J==null||J({ReactiveElement:E}),(v.reactiveElementVersions??(v.reactiveElementVersions=[])).push("2.1.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const U=globalThis,at=s=>s,F=U.trustedTypes,lt=F?F.createPolicy("lit-html",{createHTML:s=>s}):void 0,mt="$lit$",b=`lit$${Math.random().toFixed(9).slice(2)}$`,$t="?"+b,kt=`<${$t}>`,x=document,M=()=>x.createComment(""),z=s=>s===null||typeof s!="object"&&typeof s!="function",ot=Array.isArray,Dt=s=>ot(s)||typeof(s==null?void 0:s[Symbol.iterator])=="function",K=`[ 	
\f\r]`,k=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,dt=/-->/g,ct=/>/g,w=RegExp(`>|${K}(?:([^\\s"'>=/]+)(${K}*=${K}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),ht=/'/g,pt=/"/g,bt=/^(?:script|style|textarea|title)$/i,Ut=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),f=Ut(1),S=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),ut=new WeakMap,A=x.createTreeWalker(x,129);function vt(s,t){if(!ot(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return lt!==void 0?lt.createHTML(t):t}const Mt=(s,t)=>{const e=s.length-1,i=[];let o,r=t===2?"<svg>":t===3?"<math>":"",n=k;for(let l=0;l<e;l++){const a=s[l];let c,p,d=-1,g=0;for(;g<a.length&&(n.lastIndex=g,p=n.exec(a),p!==null);)g=n.lastIndex,n===k?p[1]==="!--"?n=dt:p[1]!==void 0?n=ct:p[2]!==void 0?(bt.test(p[2])&&(o=RegExp("</"+p[2],"g")),n=w):p[3]!==void 0&&(n=w):n===w?p[0]===">"?(n=o??k,d=-1):p[1]===void 0?d=-2:(d=n.lastIndex-p[2].length,c=p[1],n=p[3]===void 0?w:p[3]==='"'?pt:ht):n===pt||n===ht?n=w:n===dt||n===ct?n=k:(n=w,o=void 0);const $=n===w&&s[l+1].startsWith("/>")?" ":"";r+=n===k?a+kt:d>=0?(i.push(c),a.slice(0,d)+mt+a.slice(d)+b+$):a+b+(d===-2?l:$)}return[vt(s,r+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]};class H{constructor({strings:t,_$litType$:e},i){let o;this.parts=[];let r=0,n=0;const l=t.length-1,a=this.parts,[c,p]=Mt(t,e);if(this.el=H.createElement(c,i),A.currentNode=this.el.content,e===2||e===3){const d=this.el.content.firstChild;d.replaceWith(...d.childNodes)}for(;(o=A.nextNode())!==null&&a.length<l;){if(o.nodeType===1){if(o.hasAttributes())for(const d of o.getAttributeNames())if(d.endsWith(mt)){const g=p[n++],$=o.getAttribute(d).split(b),B=/([.?@])?(.*)/.exec(g);a.push({type:1,index:r,name:B[2],strings:$,ctor:B[1]==="."?Ht:B[1]==="?"?jt:B[1]==="@"?Lt:W}),o.removeAttribute(d)}else d.startsWith(b)&&(a.push({type:6,index:r}),o.removeAttribute(d));if(bt.test(o.tagName)){const d=o.textContent.split(b),g=d.length-1;if(g>0){o.textContent=F?F.emptyScript:"";for(let $=0;$<g;$++)o.append(d[$],M()),A.nextNode(),a.push({type:2,index:++r});o.append(d[g],M())}}}else if(o.nodeType===8)if(o.data===$t)a.push({type:2,index:r});else{let d=-1;for(;(d=o.data.indexOf(b,d+1))!==-1;)a.push({type:7,index:r}),d+=b.length-1}r++}}static createElement(t,e){const i=x.createElement("template");return i.innerHTML=t,i}}function P(s,t,e=s,i){var n,l;if(t===S)return t;let o=i!==void 0?(n=e._$Co)==null?void 0:n[i]:e._$Cl;const r=z(t)?void 0:t._$litDirective$;return(o==null?void 0:o.constructor)!==r&&((l=o==null?void 0:o._$AO)==null||l.call(o,!1),r===void 0?o=void 0:(o=new r(s),o._$AT(s,e,i)),i!==void 0?(e._$Co??(e._$Co=[]))[i]=o:e._$Cl=o),o!==void 0&&(t=P(s,o._$AS(s,t.values),o,i)),t}class zt{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:i}=this._$AD,o=((t==null?void 0:t.creationScope)??x).importNode(e,!0);A.currentNode=o;let r=A.nextNode(),n=0,l=0,a=i[0];for(;a!==void 0;){if(n===a.index){let c;a.type===2?c=new L(r,r.nextSibling,this,t):a.type===1?c=new a.ctor(r,a.name,a.strings,this,t):a.type===6&&(c=new Rt(r,this,t)),this._$AV.push(c),a=i[++l]}n!==(a==null?void 0:a.index)&&(r=A.nextNode(),n++)}return A.currentNode=x,o}p(t){let e=0;for(const i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}}class L{get _$AU(){var t;return((t=this._$AM)==null?void 0:t._$AU)??this._$Cv}constructor(t,e,i,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=o,this._$Cv=(o==null?void 0:o.isConnected)??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return e!==void 0&&(t==null?void 0:t.nodeType)===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=P(this,t,e),z(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==S&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Dt(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(x.createTextNode(t)),this._$AH=t}$(t){var r;const{values:e,_$litType$:i}=t,o=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=H.createElement(vt(i.h,i.h[0]),this.options)),i);if(((r=this._$AH)==null?void 0:r._$AD)===o)this._$AH.p(e);else{const n=new zt(o,this),l=n.u(this.options);n.p(e),this.T(l),this._$AH=n}}_$AC(t){let e=ut.get(t.strings);return e===void 0&&ut.set(t.strings,e=new H(t)),e}k(t){ot(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let i,o=0;for(const r of t)o===e.length?e.push(i=new L(this.O(M()),this.O(M()),this,this.options)):i=e[o],i._$AI(r),o++;o<e.length&&(this._$AR(i&&i._$AB.nextSibling,o),e.length=o)}_$AR(t=this._$AA.nextSibling,e){var i;for((i=this._$AP)==null?void 0:i.call(this,!1,!0,e);t!==this._$AB;){const o=at(t).nextSibling;at(t).remove(),t=o}}setConnected(t){var e;this._$AM===void 0&&(this._$Cv=t,(e=this._$AP)==null||e.call(this,t))}}class W{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,o,r){this.type=1,this._$AH=h,this._$AN=void 0,this.element=t,this.name=e,this._$AM=o,this.options=r,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(t,e=this,i,o){const r=this.strings;let n=!1;if(r===void 0)t=P(this,t,e,0),n=!z(t)||t!==this._$AH&&t!==S,n&&(this._$AH=t);else{const l=t;let a,c;for(t=r[0],a=0;a<r.length-1;a++)c=P(this,l[i+a],e,a),c===S&&(c=this._$AH[a]),n||(n=!z(c)||c!==this._$AH[a]),c===h?t=h:t!==h&&(t+=(c??"")+r[a+1]),this._$AH[a]=c}n&&!o&&this.j(t)}j(t){t===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Ht extends W{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===h?void 0:t}}class jt extends W{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==h)}}class Lt extends W{constructor(t,e,i,o,r){super(t,e,i,o,r),this.type=5}_$AI(t,e=this){if((t=P(this,t,e,0)??h)===S)return;const i=this._$AH,o=t===h&&i!==h||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,r=t!==h&&(i===h||o);o&&this.element.removeEventListener(this.name,this,i),r&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){var e;typeof this._$AH=="function"?this._$AH.call(((e=this.options)==null?void 0:e.host)??this.element,t):this._$AH.handleEvent(t)}}class Rt{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){P(this,t)}}const Z=U.litHtmlPolyfillSupport;Z==null||Z(H,L),(U.litHtmlVersions??(U.litHtmlVersions=[])).push("3.3.3");const Bt=(s,t,e)=>{const i=(e==null?void 0:e.renderBefore)??t;let o=i._$litPart$;if(o===void 0){const r=(e==null?void 0:e.renderBefore)??null;i._$litPart$=o=new L(t.insertBefore(M(),r),r,void 0,e??{})}return o._$AI(s),o};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const C=globalThis;class m extends E{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e;const t=super.createRenderRoot();return(e=this.renderOptions).renderBefore??(e.renderBefore=t.firstChild),t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=Bt(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return S}}var ft;m._$litElement$=!0,m.finalized=!0,(ft=C.litElementHydrateSupport)==null||ft.call(C,{LitElement:m});const G=C.litElementPolyfillSupport;G==null||G({LitElement:m});(C.litElementVersions??(C.litElementVersions=[])).push("4.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const R=s=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(s,t)}):customElements.define(s,t)};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const It={attribute:!0,type:String,converter:q,reflect:!1,hasChanged:et},qt=(s=It,t,e)=>{const{kind:i,metadata:o}=e;let r=globalThis.litPropertyMetadata.get(o);if(r===void 0&&globalThis.litPropertyMetadata.set(o,r=new Map),i==="setter"&&((s=Object.create(s)).wrapped=!0),r.set(e.name,s),i==="accessor"){const{name:n}=e;return{set(l){const a=t.get.call(this);t.set.call(this,l),this.requestUpdate(n,a,s,!0,l)},init(l){return l!==void 0&&this.C(n,void 0,s,l),l}}}if(i==="setter"){const{name:n}=e;return function(l){const a=this[n];t.call(this,l),this.requestUpdate(n,a,s,!0,l)}}throw Error("Unsupported decorator location: "+i)};function yt(s){return(t,e)=>typeof e=="object"?qt(s,t,e):((i,o,r)=>{const n=o.hasOwnProperty(r);return o.constructor.createProperty(r,i),n?Object.getOwnPropertyDescriptor(o,r):void 0})(s,t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function u(s){return yt({...s,state:!0,attribute:!1})}var Ft=Object.defineProperty,Yt=Object.getOwnPropertyDescriptor,O=(s,t,e,i)=>{for(var o=i>1?void 0:i?Yt(t,e):t,r=s.length-1,n;r>=0;r--)(n=s[r])&&(o=(i?n(t,e,o):n(o))||o);return i&&o&&Ft(t,e,o),o};let y=class extends m{constructor(){super(...arguments),this.isEditing=!1,this.editTitle="",this.editContent="",this.editColor="yellow"}connectedCallback(){super.connectedCallback(),this.editTitle=this.note.title,this.editContent=this.note.content,this.editColor=this.note.color}handleEdit(){this.isEditing=!0}handleSave(){this.dispatchEvent(new CustomEvent("update-note",{detail:{id:this.note.id,title:this.editTitle,content:this.editContent,color:this.editColor}})),this.isEditing=!1}handleCancel(){this.editTitle=this.note.title,this.editContent=this.note.content,this.editColor=this.note.color,this.isEditing=!1}handleDelete(){confirm("Are you sure you want to delete this note?")&&this.dispatchEvent(new CustomEvent("delete-note",{detail:{id:this.note.id}}))}handlePin(){this.dispatchEvent(new CustomEvent("toggle-pin",{detail:{id:this.note.id}}))}formatDate(s){const t=new Date,e=new Date(t);e.setDate(e.getDate()-1);const i=new Date(s.getFullYear(),s.getMonth(),s.getDate()),o=new Date(t.getFullYear(),t.getMonth(),t.getDate()),r=new Date(e.getFullYear(),e.getMonth(),e.getDate());return i.getTime()===o.getTime()?`Today at ${s.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})}`:i.getTime()===r.getTime()?`Yesterday at ${s.toLocaleTimeString("en-US",{hour:"2-digit",minute:"2-digit"})}`:s.toLocaleDateString("en-US",{month:"short",day:"numeric",year:s.getFullYear()!==t.getFullYear()?"numeric":void 0})}render(){return this.isEditing?f`
        <div class="card ${this.editColor}">
          <div class="card-header">
            <input
              type="text"
              .value=${this.editTitle}
              @input=${s=>this.editTitle=s.target.value.slice(0,100)}
              maxlength="100"
              style="
                font-size: 1.2rem;
                font-weight: 600;
                border: none;
                border-bottom: 2px solid currentColor;
                background: transparent;
                flex: 1;
                font-family: inherit;
                color: inherit;
              "
              placeholder="Note title"
            />
          </div>

          <textarea
            .value=${this.editContent}
            @input=${s=>this.editContent=s.target.value.slice(0,1e3)}
            maxlength="1000"
            style="
              flex: 1;
              border: none;
              background: transparent;
              font-family: inherit;
              color: inherit;
              font-size: 0.95rem;
              resize: none;
              margin-bottom: 1rem;
            "
            placeholder="Note content"
          ></textarea>

          <div class="footer">
            <div>
              <label style="display: flex; gap: 0.5rem; align-items: center;">
                Color:
                <select
                  .value=${this.editColor}
                  @change=${s=>this.editColor=s.target.value}
                  style="padding: 0.25rem; border-radius: 4px;"
                >
                  <option value="yellow">🟨 Yellow</option>
                  <option value="blue">🟦 Blue</option>
                  <option value="green">🟩 Green</option>
                  <option value="pink">🟧 Pink</option>
                  <option value="orange">🟧 Orange</option>
                </select>
              </label>
            </div>
            <div class="actions">
              <button @click=${this.handleSave} title="Save changes">✓</button>
              <button @click=${this.handleCancel} title="Cancel editing">✕</button>
            </div>
          </div>
        </div>
      `:f`
      <div class="card ${this.note.color}">
        ${this.note.isPinned?f`<div class="pin-badge">📌</div>`:""}

        <div class="card-header">
          <h3 class="title">${this.note.title}</h3>
          <div class="actions">
            <button @click=${this.handlePin} title="Pin/unpin note">
              ${this.note.isPinned?"📌":"📍"}
            </button>
            <button @click=${this.handleEdit} title="Edit note">✏️</button>
            <button @click=${this.handleDelete} title="Delete note">🗑️</button>
          </div>
        </div>

        <div class="content">${this.note.content}</div>

        <div class="footer">
          <div class="timestamp">
            <span title="Created: ${this.note.createdAt.toLocaleString()}">
              Created: ${this.formatDate(this.note.createdAt)}
            </span>
            ${this.note.createdAt.getTime()!==this.note.updatedAt.getTime()?f`
                  <span title="Updated: ${this.note.updatedAt.toLocaleString()}">
                    Updated: ${this.formatDate(this.note.updatedAt)}
                  </span>
                `:""}
          </div>
        </div>
      </div>
    `}};y.styles=j`
    :host {
      display: block;
    }

    .card {
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease-in-out;
      cursor: default;
      user-select: none;
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 300px;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .title {
      font-size: 1.2rem;
      font-weight: 600;
      color: inherit;
      margin: 0;
      word-break: break-word;
      flex: 1;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    button {
      background: rgba(0, 0, 0, 0.1);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    button:hover {
      background: rgba(0, 0, 0, 0.2);
    }

    button:active {
      transform: scale(0.95);
    }

    button:focus {
      outline: 2px solid #4a90e2;
      outline-offset: 2px;
    }

    .content {
      flex: 1;
      font-size: 0.95rem;
      line-height: 1.6;
      color: inherit;
      word-wrap: break-word;
      white-space: pre-wrap;
      margin-bottom: 1rem;
      overflow-y: auto;
      max-height: 200px;
    }

    .footer {
      font-size: 0.8rem;
      color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
    }

    .timestamp {
      display: flex;
      flex-direction: column;
    }

    /* Color variants */
    .card.yellow {
      background-color: #fef3c7;
      color: #78350f;
    }

    .card.blue {
      background-color: #dbeafe;
      color: #1e3a8a;
    }

    .card.green {
      background-color: #dcfce7;
      color: #166534;
    }

    .card.pink {
      background-color: #fbcfe8;
      color: #831843;
    }

    .card.orange {
      background-color: #fed7aa;
      color: #7c2d12;
    }

    .pin-badge {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      font-size: 1.5rem;
      opacity: 0.6;
    }
  `;O([yt({type:Object})],y.prototype,"note",2);O([u()],y.prototype,"isEditing",2);O([u()],y.prototype,"editTitle",2);O([u()],y.prototype,"editContent",2);O([u()],y.prototype,"editColor",2);y=O([R("sticky-note-card")],y);var Vt=Object.defineProperty,Wt=Object.getOwnPropertyDescriptor,Q=(s,t,e,i)=>{for(var o=i>1?void 0:i?Wt(t,e):t,r=s.length-1,n;r>=0;r--)(n=s[r])&&(o=(i?n(t,e,o):n(o))||o);return i&&o&&Vt(t,e,o),o};let N=class extends m{constructor(){super(...arguments),this.noteTitle="",this.noteContent="",this.noteColor="yellow"}handleTitleChange(s){const t=s.target;this.noteTitle=t.value.slice(0,100)}handleContentChange(s){const t=s.target;this.noteContent=t.value.slice(0,1e3)}handleColorChange(s){const t=s.target;this.noteColor=t.value}handleSubmit(){this.noteTitle.trim()&&this.noteContent.trim()&&(this.dispatchEvent(new CustomEvent("create-note",{detail:{title:this.noteTitle.trim(),content:this.noteContent.trim(),color:this.noteColor}})),this.resetForm())}resetForm(){this.noteTitle="",this.noteContent="",this.noteColor="yellow"}getTitleCounterClass(){return this.noteTitle.length>90?"error":this.noteTitle.length>80?"warning":""}getContentCounterClass(){return this.noteContent.length>900?"error":this.noteContent.length>800?"warning":""}render(){const s=this.noteTitle.trim()&&this.noteContent.trim();return f`
      <div class="form-container">
        <h2 class="form-title">✨ Create a New Note</h2>

        <div class="form-group">
          <label for="title">Title</label>
          <input
            id="title"
            type="text"
            .value=${this.noteTitle}
            @input=${this.handleTitleChange}
            placeholder="Enter note title..."
            maxlength="100"
          />
          <div class="char-counter ${this.getTitleCounterClass()}">
            ${this.noteTitle.length}/100
          </div>
        </div>

        <div class="form-group">
          <label for="content">Content</label>
          <textarea
            id="content"
            .value=${this.noteContent}
            @input=${this.handleContentChange}
            placeholder="Enter note content..."
            maxlength="1000"
          ></textarea>
          <div class="char-counter ${this.getContentCounterClass()}">
            ${this.noteContent.length}/1000
          </div>
        </div>

        <div class="form-group">
          <label for="color">Color</label>
          <select
            id="color"
            .value=${this.noteColor}
            @change=${this.handleColorChange}
          >
            <option value="yellow">🟨 Yellow</option>
            <option value="blue">🟦 Blue</option>
            <option value="green">🟩 Green</option>
            <option value="pink">🟧 Pink</option>
            <option value="orange">🟧 Orange</option>
          </select>
        </div>

        <div class="button-group">
          <button class="submit-btn" @click=${this.handleSubmit} ?disabled=${!s}>
            Create Note
          </button>
          <button class="reset-btn" @click=${this.resetForm}>Clear</button>
        </div>
      </div>
    `}};N.styles=j`
    :host {
      display: block;
    }

    .form-container {
      background: white;
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      margin: 0 1rem;
    }

    .form-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #333;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    label {
      font-weight: 500;
      color: #555;
      font-size: 0.9rem;
    }

    input,
    textarea,
    select {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      font-family: inherit;
      font-size: 0.95rem;
      transition: border-color 0.2s;
    }

    input:focus,
    textarea:focus,
    select:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    textarea {
      resize: vertical;
      min-height: 100px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    .char-counter {
      font-size: 0.8rem;
      color: #999;
      text-align: right;
    }

    .char-counter.warning {
      color: #f59e0b;
    }

    .char-counter.error {
      color: #ef4444;
    }

    .button-group {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    button {
      flex: 1;
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.2s;
    }

    .submit-btn {
      background-color: #4a90e2;
      color: white;
    }

    .submit-btn:hover:not(:disabled) {
      background-color: #3675c3;
    }

    .submit-btn:active:not(:disabled) {
      transform: scale(0.98);
    }

    .submit-btn:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    .reset-btn {
      background-color: #e0e0e0;
      color: #333;
    }

    .reset-btn:hover {
      background-color: #d0d0d0;
    }

    .reset-btn:active {
      transform: scale(0.98);
    }
  `;Q([u()],N.prototype,"noteTitle",2);Q([u()],N.prototype,"noteContent",2);Q([u()],N.prototype,"noteColor",2);N=Q([R("sticky-note-form")],N);var Qt=Object.defineProperty,Jt=Object.getOwnPropertyDescriptor,_t=(s,t,e,i)=>{for(var o=i>1?void 0:i?Jt(t,e):t,r=s.length-1,n;r>=0;r--)(n=s[r])&&(o=(i?n(t,e,o):n(o))||o);return i&&o&&Qt(t,e,o),o};let Y=class extends m{constructor(){super(...arguments),this.query=""}handleInput(s){const t=s.target;this.query=t.value,this.dispatchEvent(new CustomEvent("search",{detail:this.query}))}handleClear(){this.query="",this.dispatchEvent(new CustomEvent("search",{detail:""}))}render(){return f`
      <div class="search-container">
        <div class="search-wrapper">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            .value=${this.query}
            @input=${this.handleInput}
            placeholder="Search notes..."
            aria-label="Search notes"
          />
          <button
            class="clear-btn ${this.query?"visible":""}"
            @click=${this.handleClear}
            title="Clear search"
            aria-label="Clear search"
          >
            ✕
          </button>
        </div>
      </div>
    `}};Y.styles=j`
    :host {
      display: block;
    }

    .search-container {
      position: relative;
      width: 300px;
    }

    @media (max-width: 768px) {
      .search-container {
        width: 100%;
      }
    }

    .search-wrapper {
      display: flex;
      align-items: center;
      background: white;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      padding: 0.5rem;
      transition: border-color 0.2s;
    }

    .search-wrapper:focus-within {
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    .search-icon {
      margin: 0 0.5rem;
      font-size: 1.2rem;
      color: #999;
    }

    input {
      flex: 1;
      border: none;
      background: transparent;
      font-size: 0.95rem;
      font-family: inherit;
    }

    input:focus {
      outline: none;
    }

    input::placeholder {
      color: #ccc;
    }

    .clear-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0 0.5rem;
      font-size: 1.1rem;
      color: #999;
      transition: color 0.2s;
      display: none;
    }

    .clear-btn:hover {
      color: #333;
    }

    .clear-btn.visible {
      display: block;
    }
  `;_t([u()],Y.prototype,"query",2);Y=_t([R("search-bar")],Y);var Kt=Object.defineProperty,Zt=Object.getOwnPropertyDescriptor,wt=(s,t,e,i)=>{for(var o=i>1?void 0:i?Zt(t,e):t,r=s.length-1,n;r>=0;r--)(n=s[r])&&(o=(i?n(t,e,o):n(o))||o);return i&&o&&Kt(t,e,o),o};let V=class extends m{constructor(){super(...arguments),this.sortBy="created"}handleSort(s){const t=s.target;this.sortBy=t.value,this.dispatchEvent(new CustomEvent("sort",{detail:this.sortBy}))}render(){return f`
      <div class="sort-container">
        <label class="sort-label">Sort by:</label>
        <select .value=${this.sortBy} @change=${this.handleSort} aria-label="Sort notes by">
          <option value="created">📅 Created (Newest)</option>
          <option value="updated">✏️ Last Updated</option>
          <option value="title">🔤 Title (A-Z)</option>
        </select>
      </div>
    `}};V.styles=j`
    :host {
      display: block;
    }

    .sort-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .sort-label {
      font-weight: 500;
      color: #555;
      font-size: 0.95rem;
    }

    select {
      padding: 0.5rem 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      font-family: inherit;
      font-size: 0.95rem;
      background-color: white;
      cursor: pointer;
      transition: border-color 0.2s;
    }

    select:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    select:hover {
      border-color: #d0d0d0;
    }

    option {
      padding: 0.5rem;
    }
  `;wt([u()],V.prototype,"sortBy",2);V=wt([R("sort-dropdown")],V);var Gt=Object.defineProperty,Xt=Object.getOwnPropertyDescriptor,T=(s,t,e,i)=>{for(var o=i>1?void 0:i?Xt(t,e):t,r=s.length-1,n;r>=0;r--)(n=s[r])&&(o=(i?n(t,e,o):n(o))||o);return i&&o&&Gt(t,e,o),o};let _=class extends m{constructor(){super(),this.notes=[],this.searchQuery="",this.sortBy="created",this.deletedNotes=[],this.darkMode=!1,this.loadNotes()}loadNotes(){try{const s=localStorage.getItem("sticky-notes");s&&(this.notes=JSON.parse(s).map(t=>({...t,createdAt:new Date(t.createdAt),updatedAt:new Date(t.updatedAt)})))}catch(s){console.error("[v0] Error loading notes:",s)}}saveNotes(){try{localStorage.setItem("sticky-notes",JSON.stringify(this.notes))}catch(s){console.error("[v0] Error saving notes:",s)}}getFilteredAndSortedNotes(){let s=this.notes.filter(o=>o.title.toLowerCase().includes(this.searchQuery.toLowerCase())||o.content.toLowerCase().includes(this.searchQuery.toLowerCase()));const t=s.filter(o=>o.isPinned),e=s.filter(o=>!o.isPinned),i=(o,r)=>{switch(this.sortBy){case"title":return o.title.localeCompare(r.title);case"updated":return r.updatedAt.getTime()-o.updatedAt.getTime();case"created":default:return r.createdAt.getTime()-o.createdAt.getTime()}};return[...t.sort(i),...e.sort(i)]}handleCreateNote(s){const{title:t,content:e,color:i}=s.detail,o={id:Date.now().toString(),title:t,content:e,color:i,createdAt:new Date,updatedAt:new Date,isPinned:!1};this.notes=[...this.notes,o],this.saveNotes()}handleDeleteNote(s){const{id:t}=s.detail,e=this.notes.find(i=>i.id===t);e&&(this.notes=this.notes.filter(i=>i.id!==t),this.deletedNotes=[e],this.saveNotes(),setTimeout(()=>{this.deletedNotes=[]},5e3))}handleUpdateNote(s){const{id:t,title:e,content:i,color:o}=s.detail;this.notes=this.notes.map(r=>r.id===t?{...r,title:e,content:i,color:o,updatedAt:new Date}:r),this.saveNotes()}handleTogglePin(s){const{id:t}=s.detail;this.notes=this.notes.map(e=>e.id===t?{...e,isPinned:!e.isPinned}:e),this.saveNotes()}handleSearch(s){this.searchQuery=s.detail}handleSort(s){this.sortBy=s.detail}handleUndelete(){this.deletedNotes.length>0&&(this.notes=[...this.notes,...this.deletedNotes],this.deletedNotes=[],this.saveNotes())}toggleDarkMode(){this.darkMode=!this.darkMode,document.documentElement.style.colorScheme=this.darkMode?"dark":"light"}render(){const s=this.getFilteredAndSortedNotes();return f`
      <div class="container">
        <div class="header">
          <h1 class="title">📌 Sticky Notes</h1>
          <p class="subtitle">Keep track of your thoughts and ideas</p>
        </div>

        <div class="controls">
          <search-bar @search=${this.handleSearch}></search-bar>
          <sort-dropdown @sort=${this.handleSort}></sort-dropdown>
          <button
            @click=${()=>this.toggleDarkMode()}
            style="padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer;"
          >
            ${this.darkMode?"☀️":"🌙"}
          </button>
        </div>

        <sticky-note-form @create-note=${this.handleCreateNote}></sticky-note-form>

        <div class="board">
          ${s.length===0?f`
                <div class="empty-state">
                  <div class="empty-state-icon">📝</div>
                  <div>
                    ${this.searchQuery?"No notes match your search":"No notes yet. Create one to get started!"}
                  </div>
                </div>
              `:s.map(t=>f`
                  <sticky-note-card
                    .note=${t}
                    @delete-note=${this.handleDeleteNote}
                    @update-note=${this.handleUpdateNote}
                    @toggle-pin=${this.handleTogglePin}
                  ></sticky-note-card>
                `)}
        </div>

        ${this.deletedNotes.length>0?f`
              <div class="undo-notification">
                <div>Note deleted. You can undo this action.</div>
                <button class="undo-btn" @click=${this.handleUndelete}>Undo</button>
              </div>
            `:""}
      </div>
    `}};_.styles=j`
    :host {
      display: block;
      width: 100%;
      padding: 2rem 1rem;
      background-color: #f5f5f5;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .header {
      text-align: center;
    }

    .title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 0.5rem;
    }

    .subtitle {
      font-size: 1rem;
      color: #666;
      margin: 0;
    }

    .controls {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
    }

    .board {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem 1rem;
      color: #999;
    }

    .empty-state-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .undo-notification {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: white;
      border-left: 4px solid #4a90e2;
      padding: 1rem;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      z-index: 1000;
    }

    .undo-btn {
      background: #4a90e2;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .undo-btn:hover {
      background: #3675c3;
    }
  `;T([u()],_.prototype,"notes",2);T([u()],_.prototype,"searchQuery",2);T([u()],_.prototype,"sortBy",2);T([u()],_.prototype,"deletedNotes",2);T([u()],_.prototype,"darkMode",2);_=T([R("sticky-notes-app")],_);
