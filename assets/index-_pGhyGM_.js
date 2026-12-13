const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./tela-BJeyFlif.js","./cadastro-CsYhI1FA.js","./chunk.UPMWBJLC-DmX_6CD-.js","./aparencia-Dp2I-3Ez.js","./carga-nq2nmx4j.js","./dialogo-B8bT68pT.js","./tela-DBu8bB4u.js","./ficha-CCSsTpua.js","./tela-DN1_uC_Z.js","./tela-Dvu5V_lD.js","./tela-BX5QVW0D.js","./tela-DI_0tpU9.js","./tela-CuBUN-WP.js","./backup-Dz00IvWV.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();function e(e){return e}var t=e({name:`habits`,displayName:`Kobi Habits`,apiEndpoint:``,themeColor:`#c026d3`,targets:[`pwa`],features:{hoje:!0,diario:!0,conquistas:!0,arquivo:!0,ajustes:!0,tutorial:!0,sobre:!0}}),n=globalThis,r=n.ShadowRoot&&(n.ShadyCSS===void 0||n.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,i=Symbol(),a=new WeakMap,o=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(r&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=a.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&a.set(t,e))}return e}toString(){return this.cssText}},s=e=>new o(typeof e==`string`?e:e+``,void 0,i),c=(e,...t)=>new o(e.length===1?e[0]:t.reduce((t,n,r)=>t+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e==`number`)return e;throw Error(`Value passed to 'css' function must be a 'css' function result: `+e+`. Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.`)})(n)+e[r+1],e[0]),e,i),l=(e,t)=>{if(r)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let r of t){let t=document.createElement(`style`),i=n.litNonce;i!==void 0&&t.setAttribute(`nonce`,i),t.textContent=r.cssText,e.appendChild(t)}},u=r?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return s(t)})(e):e,{is:d,defineProperty:f,getOwnPropertyDescriptor:p,getOwnPropertyNames:ee,getOwnPropertySymbols:te,getPrototypeOf:ne}=Object,re=globalThis,ie=re.trustedTypes,ae=ie?ie.emptyScript:``,oe=re.reactiveElementPolyfillSupport,se=(e,t)=>e,ce={toAttribute(e,t){switch(t){case Boolean:e=e?ae:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},le=(e,t)=>!d(e,t),ue={attribute:!0,type:String,converter:ce,reflect:!1,useDefault:!1,hasChanged:le};Symbol.metadata??=Symbol(`metadata`),re.litPropertyMetadata??=new WeakMap;var de=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=ue){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&f(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=p(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??ue}static _$Ei(){if(this.hasOwnProperty(se(`elementProperties`)))return;let e=ne(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(se(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(se(`properties`))){let e=this.properties,t=[...ee(e),...te(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(u(e))}else e!==void 0&&t.push(u(e));return t}static _$Eu(e,t){let n=t.attribute;return n===!1?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return l(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&n.reflect===!0){let i=(n.converter?.toAttribute===void 0?ce:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?ce:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(r===!1&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??le)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),i!==!0||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];e!==!0||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};de.elementStyles=[],de.shadowRootOptions={mode:`open`},de[se(`elementProperties`)]=new Map,de[se(`finalized`)]=new Map,oe?.({ReactiveElement:de}),(re.reactiveElementVersions??=[]).push(`2.1.2`);var fe=globalThis,pe=e=>e,me=fe.trustedTypes,he=me?me.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,ge=`$lit$`,_e=`lit$${Math.random().toFixed(9).slice(2)}$`,ve=`?`+_e,ye=`<${ve}>`,be=document,xe=()=>be.createComment(``),Se=e=>e===null||typeof e!=`object`&&typeof e!=`function`,Ce=Array.isArray,we=e=>Ce(e)||typeof e?.[Symbol.iterator]==`function`,Te=`[ 	
\f\r]`,Ee=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,De=/-->/g,Oe=/>/g,ke=RegExp(`>|${Te}(?:([^\\s"'>=/]+)(${Te}*=${Te}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,`g`),Ae=/'/g,je=/"/g,Me=/^(?:script|style|textarea|title)$/i,m=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),Ne=Symbol.for(`lit-noChange`),h=Symbol.for(`lit-nothing`),Pe=new WeakMap,Fe=be.createTreeWalker(be,129);function Ie(e,t){if(!Ce(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return he===void 0?t:he.createHTML(t)}var Le=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Ee;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Ee?c[1]===`!--`?o=De:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=ke):(Me.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=ke):o=Oe:o===ke?c[0]===`>`?(o=i??Ee,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?ke:c[3]===`"`?je:Ae):o===je||o===Ae?o=ke:o===De||o===Oe?o=Ee:(o=ke,i=void 0);let d=o===ke&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Ee?n+ye:l>=0?(r.push(s),n.slice(0,l)+ge+n.slice(l)+_e+d):n+_e+(l===-2?t:d)}return[Ie(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},Re=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=Le(t,n);if(this.el=e.createElement(l,r),Fe.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=Fe.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(ge)){let t=u[o++],n=i.getAttribute(e).split(_e),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?Ue:r[1]===`?`?We:r[1]===`@`?Ge:He}),i.removeAttribute(e)}else e.startsWith(_e)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(Me.test(i.tagName)){let e=i.textContent.split(_e),t=e.length-1;if(t>0){i.textContent=me?me.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],xe()),Fe.nextNode(),c.push({type:2,index:++a});i.append(e[t],xe())}}}else if(i.nodeType===8){if(i.data===ve)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(_e,e+1))!==-1;)c.push({type:7,index:a}),e+=_e.length-1}}a++}}static createElement(e,t){let n=be.createElement(`template`);return n.innerHTML=e,n}};function ze(e,t,n=e,r){if(t===Ne)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Se(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ze(e,i._$AS(e,t.values),i,r)),t}var Be=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??be).importNode(t,!0);Fe.currentNode=r;let i=Fe.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new Ve(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new Ke(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=Fe.nextNode(),a++)}return Fe.currentNode=be,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},Ve=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ze(this,e,t),Se(e)?e===h||e==null||e===``?(this._$AH!==h&&this._$AR(),this._$AH=h):e!==this._$AH&&e!==Ne&&this._(e):e._$litType$===void 0?e.nodeType===void 0?we(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==h&&Se(this._$AH)?this._$AA.nextSibling.data=e:this.T(be.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=Re.createElement(Ie(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new Be(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=Pe.get(e.strings);return t===void 0&&Pe.set(e.strings,t=new Re(e)),t}k(t){Ce(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(xe()),this.O(xe()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=pe(e).nextSibling;pe(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},He=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=h}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ze(this,e,t,0),a=!Se(e)||e!==this._$AH&&e!==Ne,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=ze(this,r[n+o],t,o),s===Ne&&(s=this._$AH[o]),a||=!Se(s)||s!==this._$AH[o],s===h?e=h:e!==h&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},Ue=class extends He{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},We=class extends He{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},Ge=class extends He{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ze(this,e,t,0)??h)===Ne)return;let n=this._$AH,r=e===h&&n!==h||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==h&&(n===h||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},Ke=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ze(this,e)}},qe={M:ge,P:_e,A:ve,C:1,L:Le,R:Be,D:we,V:ze,I:Ve,H:He,N:We,U:Ge,B:Ue,F:Ke};(0,fe.litHtmlPolyfillSupport)?.(Re,Ve),(fe.litHtmlVersions??=[]).push(`3.3.3`);var Je=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new Ve(t.insertBefore(xe(),e),e,void 0,n??{})}return i._$AI(e),i},Ye=globalThis,Xe=class extends de{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Je(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return Ne}};Xe._$litElement$=!0,Xe.finalized=!0,Ye.litElementHydrateSupport?.({LitElement:Xe}),(0,Ye.litElementPolyfillSupport)?.({LitElement:Xe}),(Ye.litElementVersions??=[]).push(`4.2.2`);var Ze=Object.create,Qe=Object.defineProperty,$e=Object.getOwnPropertyDescriptor,et=(e,t)=>(t=Symbol[e])?t:Symbol.for(`Symbol.`+e),tt=e=>{throw TypeError(e)},nt=(e,t,n)=>t in e?Qe(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,rt=(e,t)=>Qe(e,`name`,{value:t,configurable:!0}),g=e=>[,,,Ze(e?.[et(`metadata`)]??null)],it=[`class`,`method`,`getter`,`setter`,`accessor`,`field`,`value`,`get`,`set`],at=e=>e!==void 0&&typeof e!=`function`?tt(`Function expected`):e,ot=(e,t,n,r,i)=>({kind:it[e],name:t,metadata:r,addInitializer:e=>n._?tt(`Already initialized`):i.push(at(e||null))}),_=(e,t)=>nt(t,et(`metadata`),e[3]),v=(e,t,n,r)=>{for(var i=0,a=e[t>>1],o=a&&a.length;i<o;i++)t&1?a[i].call(n):r=a[i].call(n,r);return r},y=(e,t,n,r,i,a)=>{var o,s,c,l,u,d=t&7,f=!!(t&8),p=!!(t&16),ee=d>3?e.length+1:d?f?1:2:0,te=it[d+5],ne=d>3&&(e[ee-1]=[]),re=e[ee]||(e[ee]=[]),ie=d&&(!p&&!f&&(i=i.prototype),d<5&&(d>3||!p)&&$e(d<4?i:{get[n](){return lt(this,a)},set[n](e){return ut(this,a,e)}},n));d?p&&d<4&&rt(a,(d>2?`set `:d>1?`get `:``)+n):rt(i,n);for(var ae=r.length-1;ae>=0;ae--)l=ot(d,n,c={},e[3],re),d&&(l.static=f,l.private=p,u=l.access={has:p?e=>ct(i,e):e=>n in e},d^3&&(u.get=p?e=>(d^1?lt:dt)(e,i,d^4?a:ie.get):e=>e[n]),d>2&&(u.set=p?(e,t)=>ut(e,i,t,d^4?a:ie.set):(e,t)=>e[n]=t)),s=(0,r[ae])(d?d<4?p?a:ie[te]:d>4?void 0:{get:ie.get,set:ie.set}:i,l),c._=1,d^4||s===void 0?at(s)&&(d>4?ne.unshift(s):d?p?a=s:ie[te]=s:i=s):typeof s!=`object`||!s?tt(`Object expected`):(at(o=s.get)&&(ie.get=o),at(o=s.set)&&(ie.set=o),at(o=s.init)&&ne.unshift(o));return d||_(e,i),ie&&Qe(i,n,ie),p?d^4?a:ie:i},b=(e,t,n)=>nt(e,typeof t==`symbol`?t:t+``,n),st=(e,t,n)=>t.has(e)||tt(`Cannot `+n),ct=(e,t)=>Object(t)===t?e.has(t):tt(`Cannot use the "in" operator on this value`),lt=(e,t,n)=>(st(e,t,`read from private field`),n?n.call(e):t.get(e)),x=(e,t,n)=>t.has(e)?tt(`Cannot add the same private member more than once`):t instanceof WeakSet?t.add(e):t.set(e,n),ut=(e,t,n,r)=>(st(e,t,`write to private field`),r?r.call(e,n):t.set(e,n),n),dt=(e,t,n)=>(st(e,t,`access private method`),n);function ft({erro:e,armazenamento:t},n,r){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
      <h2>${e.banco}</h2>
      <pre class="detalhe">${n}</pre>
      <kk-button variant="danger" outline @click=${()=>{r()}}>
        <kk-icon slot="prefix" name="trash"></kk-icon>
        ${t.apagarTudo}
      </kk-button>
    </div>
  `}function pt(e,t){switch(t){case`instancia-dupla`:return e.memoriaInstanciaDupla;case`navegador-antigo`:return e.memoriaNavegadorAntigo;case`indisponivel`:return e.memoriaIndisponivel;default:return e.memoriaOrigemInsegura}}function mt(){navigator.storage?.persist?.().catch(()=>!1)}function ht(e,t){addEventListener(`unhandledrejection`,n=>{n.preventDefault(),console.error(`${e}: uma a\xE7\xE3o falhou.`,n.reason),t()})}var gt=Symbol.for(`kobi.basePath`),_t=globalThis;function vt(e){_t[gt]=e}function yt(e=``){if(!_t[gt]){let e=[...document.scripts],t=e.find(e=>e.hasAttribute(`data-kobi`));vt(t?t.getAttribute(`data-kobi`):(e.find(e=>/\/kit(-autoloader|\.min)?\.js($|\?)/.test(e.src))?.getAttribute(`src`)??``).split(`/`).slice(0,-1).join(`/`))}return(_t[gt]??``).replace(/\/$/,``)+(e?`/${e.replace(/^\//,``)}`:``)}function bt(){let[e=``,t=``]=location.hash.replace(/^#\/?/,``).split(`?`),n=e.split(`/`).filter(e=>e!==``);return{modulo:n[0]??`home`,args:n.slice(1),query:new URLSearchParams(t)}}function xt(e){location.hash=e.startsWith(`#`)?e:`#/${e.replace(/^\//,``)}`}function St(e){addEventListener(`hashchange`,()=>e(bt())),e(bt())}var Ct=new Set;function wt(e,t){Ct.has(e)||(Ct.add(e),addEventListener(`hashchange`,()=>{bt().modulo!==e&&t()}))}var Tt;function Et(e){Tt=e}function Dt(){if(Tt===void 0)throw Error("a casca não tem frases: falta o `ligarFrases`");return Tt()}var Ot=()=>{};function kt(e){Ot=e}function At(){Ot()}function jt(e){return m`
    <div class="aviso">
      <kk-icon
        class="aviso__icone"
        style="color: color-mix(in oklab, ${e.cor} 70%, var(--kk-color-neutral-1000))"
        name=${e.icone}
      ></kk-icon>
      <h2>${Dt().emBreve.titulo}</h2>
      <p>${Dt().emBreve.texto(e.rotulo)}</p>
      ${Dt().emBreve.ajuda===void 0?h:m`<p class="discreto">${Dt().emBreve.ajuda}</p>`}
      <kk-button variant="primary" @click=${()=>xt(`home`)}>
        ${Dt().emBreve.voltar}
      </kk-button>
    </div>
  `}function Mt(){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="map-question"></kk-icon>
      <h2>${Dt().erro.naoEncontrado}</h2>
      <p>${Dt().erro.naoEncontradoTexto}</p>
      <kk-button variant="primary" @click=${()=>xt(`home`)}>
        ${Dt().emBreve.voltar}
      </kk-button>
    </div>
  `}function Nt(){return m`
    <div class="carregando">
      <kk-spinner></kk-spinner>
      <p>${Dt().app.carregando}</p>
    </div>
  `}function Pt(e){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="cloud-off"></kk-icon>
      <h2>${Dt().erro.telaNaoVeio}</h2>
      <p>${Dt().erro.telaNaoVeioTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${()=>location.reload()}>
        ${Dt().erro.telaNaoVeioRecarregar}
      </kk-button>
    </div>
  `}function Ft(){return m`<div class="carregando"><kk-spinner></kk-spinner></div>`}function It(e,t){return m`
    <div class="aviso">
      <kk-icon class="aviso__icone" name="alert-triangle"></kk-icon>
      <h2>${Dt().erro.cargaFalhou}</h2>
      <p>${Dt().erro.cargaFalhouTexto}</p>
      <pre class="detalhe">${e}</pre>
      <kk-button variant="primary" @click=${t}>
        <kk-icon slot="prefix" name="refresh"></kk-icon>${Dt().erro.cargaTentarDeNovo}
      </kk-button>
    </div>
  `}function Lt(e){return e instanceof Error?e.message:String(e)}function Rt({telas:e,modulo:t,pronto:n}){let r=new Map,i=new Set,a=new Map;function o(t){let n=e[t];n===void 0||r.has(t)||i.has(t)||(i.add(t),n().then(e=>{r.set(t,e),At()}).catch(e=>{i.delete(t),a.set(t,String(e)),At()}))}function s(e,t,n){let i=a.get(e);if(i!==void 0)return{cabecalho:{titulo:t,voltarPara:`home`},conteudo:Pt(i)};let s=r.get(e);return s===void 0?(o(e),{cabecalho:{titulo:t,voltarPara:`home`},conteudo:Nt()}):{cabecalho:{titulo:s.titulo?.(n)??t,capaPropria:s.capaPropria?.(n)??!1,voltarPara:s.voltarPara?.(n)??`home`,aoVoltar:()=>s.aoVoltar?.(n)??!1,acoes:s.acoes?.(n)},conteudo:s.conteudo(n)}}function c(r){let i=t(r.modulo);return i===void 0?{cabecalho:{titulo:Dt().erro.naoEncontrado,voltarPara:`home`},conteudo:Mt()}:e[i.id]===void 0||!n(i.id)?{cabecalho:{titulo:i.rotulo,voltarPara:`home`},conteudo:jt(i)}:s(i.id,i.rotulo,r)}return{doModulo:c,avulsa:s}}function zt(e,t){let n=!0;St(r=>{e(r),scrollTo({top:0}),n||document.querySelector(`#conteudo`)?.focus({preventScroll:!0}),n=!1,t?.(r)})}var Bt={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Vt=e=>(...t)=>({_$litDirective$:e,values:t}),Ht=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,n){this._$Ct=e,this._$AM=t,this._$Ci=n}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Ut}=qe,Wt=(e,t)=>t===void 0?e?._$litType$!==void 0:e?._$litType$===t,Gt=e=>e.strings===void 0,Kt={},qt=(e,t=Kt)=>e._$AH=t,Jt=Vt(class extends Ht{constructor(){super(...arguments),this.key=h}render(e,t){return this.key=e,t}update(e,[t,n]){return t!==this.key&&(qt(e),this.key=t),n}});async function Yt(e,t,n,r={}){let i=document.createElement(`kk-dialog`);i.setAttribute(`label`,e),r.semCabecalho===!0&&i.setAttribute(`no-header`,``),r.formulario===!0&&i.setAttribute(`has-form`,``),r.classe!==void 0&&(i.className=r.classe);let a=e=>i.answer(e),o=()=>{Je(n(a,i,o),i)};return o(),i.ask(t)}function Xt(e,t){return Yt(t.titulo,!1,n=>m`
      ${t.texto??``}
      <kk-button slot="footer" @click=${()=>n(!1)}>${e.cancelar}</kk-button>
      <kk-button
        slot="footer"
        variant=${t.variante??`primary`}
        @click=${()=>n(!0)}
      >
        ${t.rotuloConfirmar??e.confirmar}
      </kk-button>
    `)}async function Zt(e,t){if(!await Xt(e,t))return!1;try{await t.operacao()}catch(e){return console.error(`${t.titulo}: a opera\xE7\xE3o falhou.`,e),t.avisar(t.falha,`danger`),!1}return t.feito!==void 0&&t.avisar(t.feito,`success`),!0}function Qt(e,t){let{classe:n,titulo:r,corpo:i,recusa:a=``,fechar:o,salvar:s,excluir:c}=t;return m`${Jt(n,m`
      <kk-dialog
        open
        class=${n}
        label=${r}
        has-form
        @kk-after-hide=${e=>{e.target===e.currentTarget&&o()}}
      >
        <div class="formulario">
          ${i} ${a===``?h:m`<p class="erro" role="alert">${a}</p>`}
        </div>

        <div slot="footer" class="dialogo__acoes">
          ${c===void 0?h:m`
                <kk-button
                  name="excluir"
                  class="dialogo__excluir"
                  variant="danger"
                  outline
                  @click=${c}
                >
                  <kk-icon slot="prefix" name="trash"></kk-icon>${e.excluir}
                </kk-button>
              `}
          <kk-button name="cancelar" @click=${o}>${e.cancelar}</kk-button>
          <kk-button name="salvar" variant="primary" @click=${s}>
            <kk-icon slot="prefix" name="check"></kk-icon>${t.rotuloSalvar??e.salvar}
          </kk-button>
        </div>
      </kk-dialog>
    `)}`}var $t=6;function en(e){return e instanceof Error&&e.name===`SenhaErrada`}function tn(e){let t=e.querySelector(`kk-input[name="senha"]`);Promise.resolve(t?.updateComplete).then(()=>t?.focus())}function nn({frases:e,cofre:t,passos:n,logo:r,cor:i,chave:a,rotaDaAcessibilidade:o,notificar:s,apagarTudo:c}){function l(){try{localStorage.setItem(a,`1`)}catch{}}function u(t,n){return m`
      <div
        class="bv__passos"
        role="progressbar"
        aria-valuemin="1"
        aria-valuemax=${n}
        aria-valuenow=${t+1}
        aria-valuetext=${e().boasVindas.passo(t+1,n)}
      >
        ${Array.from({length:n},(e,n)=>m`<span class="bv__ponto" ?data-atual=${n===t}></span>`)}
      </div>
    `}function d(t,n){let r=e().boasVindas.passos[t.id]??{titulo:``,texto:``};return m`
      <div class="bv" style="--cor: ${t.cor}">
        <span class="bv__icone"><kk-icon name=${t.icone}></kk-icon></span>
        <h2 class="bv__titulo">${r.titulo}</h2>
        <p class="bv__texto">${r.texto}</p>
        ${t.id===`acessibilidade`&&n!==void 0?m`
              <kk-button
                class="bv__acao"
                variant="primary"
                outline
                @click=${()=>{n(),xt(o)}}
              >
                <kk-icon slot="prefix" name="accessible"></kk-icon>${e().boasVindas.abrirAcessibilidade}
              </kk-button>
            `:h}
      </div>
    `}function f(){let t=0;return Yt(e().boasVindas.passos[n[0]?.id??``]?.titulo??``,void 0,(i,a,o)=>{let s=n[t]??n[0],c=t===n.length-1;return m`
          <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
          ${s===void 0?h:d(s,()=>i(void 0))}
          ${u(t,n.length)}
          ${t===0?h:m`
                <kk-button slot="footer" @click=${()=>{--t,o()}}>
                  <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                </kk-button>
              `}
          <kk-button
            slot="footer"
            variant="primary"
            @click=${()=>{c?i(void 0):(t+=1,o())}}
          >
            ${c?e().acoes.fechar:e().boasVindas.proximo}
            <kk-icon slot="suffix" name=${c?`check`:`arrow-right`}></kk-icon>
          </kk-button>
        `},{semCabecalho:!0,classe:`bv__dialogo`})}function p(a){return new Promise(o=>{let s=0,c=``,f=``,p=!1,ee=``,te=!1,ne=n.length+1,re=async()=>{if(!te){if(ee=c.length<$t?e().senha.curta($t):c===f?p?``:e().senha.precisaCiente:e().senha.naoConfere,ee!==``){ae();return}te=!0,ae();try{let e=await t.criarSenha(c);l(),o(e)}catch(t){console.error(`Boas-vindas: a senha não foi criada.`,t),ee=e().senha.naoCriada,te=!1,ae()}}},ie=()=>m`
        <form
          class="bv bv--senha"
          style="--cor: ${i}"
          @submit=${e=>{e.preventDefault(),re()}}
        >
          <span class="bv__icone"><kk-icon name="lock"></kk-icon></span>
          <h2 class="bv__titulo">${e().senha.criarTitulo}</h2>
          <p class="bv__texto">${e().senha.criarTexto}</p>

          <kk-input
            id="senha-nova"
            name="senha"
            type="password"
            password-toggle
            autocomplete="new-password"
            label=${e().senha.senha}
            help-text=${e().senha.regra($t)}
            .value=${c}
            @kk-input=${e=>{c=e.target.value}}
          ></kk-input>
          <kk-password-strength for="senha-nova" min-length=${$t}></kk-password-strength>
          <kk-input
            name="confirmar"
            type="password"
            password-toggle
            autocomplete="new-password"
            label=${e().senha.confirmar}
            .value=${f}
            @kk-input=${e=>{f=e.target.value}}
          ></kk-input>

          <kk-checkbox
            name="ciente"
            ?checked=${p}
            @kk-change=${e=>{p=e.target.checked}}
          >
            ${e().senha.ciente}
          </kk-checkbox>

          ${ee===``?h:m`<p class="erro" role="alert">${ee}</p>`}

          <kk-button name="criar" variant="primary" ?loading=${te} @click=${()=>{re()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${e().senha.criar}
          </kk-button>
        </form>
      `,ae=()=>{let t=s>=n.length,i=n[s];Je(m`
            <main class="primeira" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt=${e().app.nome} width="72" height="72" />
              ${t||i===void 0?ie():d(i)}
              ${u(s,ne)}
              ${t?h:m`
                    <div class="primeira__acoes">
                      ${s===0?h:m`
                            <kk-button
                              name="voltar"
                              @click=${()=>{--s,ae()}}
                            >
                              <kk-icon slot="prefix" name="arrow-left"></kk-icon>${e().boasVindas.voltar}
                            </kk-button>
                          `}
                      <kk-button
                        name="proximo"
                        variant="primary"
                        @click=${()=>{s+=1,ae(),s>=n.length&&tn(a)}}
                      >
                        ${e().boasVindas.proximo}<kk-icon slot="suffix" name="arrow-right"></kk-icon>
                      </kk-button>
                    </div>
                  `}
            </main>
          `,a)};a.removeAttribute(`aria-busy`),ae()})}function ee(n){return new Promise(i=>{let a=``,o=``,s=!1,l=async()=>{if(!s){if(a===``){o=e().senha.vazia,d();return}s=!0,o=``,d();try{i(await t.abrirComSenha(a))}catch(t){en(t)||console.error(`Bloqueio: a chave não abriu.`,t),o=en(t)?e().senha.errada:e().senha.naoAbriu,s=!1,a=``,d(),tn(n)}}},u=async()=>{await Xt(e().acoes,{titulo:e().senha.esqueciTitulo,texto:e().senha.esqueciTexto,rotuloConfirmar:e().senha.esqueciApagar,variante:`danger`})&&await c()},d=()=>{Je(m`
            <main class="bloqueio" id="conteudo" tabindex="-1">
              <img class="bv__logo" src=${r} alt="" width="72" height="72" />
              <h1 class="bloqueio__nome">${e().app.nome}</h1>
              <form
                class="bloqueio__form"
                @submit=${e=>{e.preventDefault(),l()}}
              >
                <kk-input
                  name="senha"
                  type="password"
                  password-toggle
                  autocomplete="current-password"
                  label=${e().senha.senha}
                  .value=${a}
                  @kk-input=${e=>{a=e.target.value}}
                  @keydown=${e=>{e.key===`Enter`&&(e.preventDefault(),l())}}
                ></kk-input>
                ${o===``?h:m`<p class="erro" role="alert">${o}</p>`}
                <kk-button
                  name="entrar"
                  variant="primary"
                  ?loading=${s}
                  @click=${()=>{l()}}
                >
                  <kk-icon slot="prefix" name="lock-open"></kk-icon>${e().senha.entrar}
                </kk-button>
              </form>
              <kk-button class="bloqueio__esqueci" variant="text" size="small" @click=${()=>{u()}}>
                ${e().senha.esqueci}
              </kk-button>
            </main>
          `,n)};n.removeAttribute(`aria-busy`),d(),tn(n)})}function te(){let n=``,r=!1;return Yt(e().senha.trocar,void 0,(i,a,o)=>{let c=e(),l=e=>a.querySelector(`kk-input[name="${e}"]`)?.value??``,u=async()=>{if(r)return;let e=l(`nova`);if(n=e.length<$t?c.senha.curta($t):e===l(`confirmar`)?``:c.senha.naoConfere,n!==``)o();else{r=!0,o();try{await t.trocarSenha(l(`atual`),e),s(c.senha.trocada),i(void 0)}catch(e){en(e)||console.error(`Sobre: a senha não foi trocada.`,e),n=en(e)?c.senha.errada:c.senha.naoTrocada,r=!1,o()}}};return m`
          <div class="formulario">
            <kk-input
              name="atual"
              type="password"
              password-toggle
              autocomplete="current-password"
              label=${c.senha.atual}
            ></kk-input>
            <kk-input
              id="senha-trocada"
              name="nova"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.nova}
              help-text=${c.senha.regra($t)}
            ></kk-input>
            <kk-password-strength for="senha-trocada" min-length=${$t}></kk-password-strength>
            <kk-input
              name="confirmar"
              type="password"
              password-toggle
              autocomplete="new-password"
              label=${c.senha.confirmar}
            ></kk-input>
            ${n===``?h:m`<p class="erro" role="alert">${n}</p>`}
          </div>
          <kk-button slot="footer" @click=${()=>i(void 0)}>${c.acoes.cancelar}</kk-button>
          <kk-button slot="footer" variant="primary" ?loading=${r} @click=${()=>{u()}}>
            <kk-icon slot="prefix" name="lock"></kk-icon>${c.senha.trocar}
          </kk-button>
        `},{formulario:!0})}return{primeiraAbertura:p,desbloquear:ee,reverBoasVindas:f,trocarASenha:te}}function rn(){let e=null;document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`?e=Date.now():(e!==null&&Date.now()-e>=3e5&&location.reload(),e=null)})}var an=null,on=new Set;function sn(){for(let e of[...on])e()}function cn(e){e.preventDefault(),an=e,sn()}typeof window<`u`&&(window.addEventListener(`beforeinstallprompt`,cn),window.addEventListener(`appinstalled`,()=>{an=null,sn()}));function ln(){return typeof navigator>`u`||!(/iPad|iPhone|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)?!1:!(navigator.standalone===!0||matchMedia(`(display-mode: standalone)`).matches)}function un(){return an!==null}async function dn(){let e=an;if(e===null)return!1;an=null,sn();let{outcome:t}=await e.prompt();return t===`accepted`}function fn(e){return on.add(e),()=>on.delete(e)}var pn=globalThis,mn=pn.ShadowRoot&&(pn.ShadyCSS===void 0||pn.ShadyCSS.nativeShadow)&&`adoptedStyleSheets`in Document.prototype&&`replace`in CSSStyleSheet.prototype,hn=Symbol(),gn=new WeakMap,_n=class{constructor(e,t,n){if(this._$cssResult$=!0,n!==hn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(mn&&e===void 0){let n=t!==void 0&&t.length===1;n&&(e=gn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),n&&gn.set(t,e))}return e}toString(){return this.cssText}},vn=e=>new _n(typeof e==`string`?e:e+``,void 0,hn),yn=(e,t)=>{if(mn)e.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let n of t){let t=document.createElement(`style`),r=pn.litNonce;r!==void 0&&t.setAttribute(`nonce`,r),t.textContent=n.cssText,e.appendChild(t)}},bn=mn?e=>e:e=>e instanceof CSSStyleSheet?(e=>{let t=``;for(let n of e.cssRules)t+=n.cssText;return vn(t)})(e):e,{is:xn,defineProperty:Sn,getOwnPropertyDescriptor:Cn,getOwnPropertyNames:wn,getOwnPropertySymbols:Tn,getPrototypeOf:En}=Object,Dn=globalThis,On=Dn.trustedTypes,kn=On?On.emptyScript:``,An=Dn.reactiveElementPolyfillSupport,jn=(e,t)=>e,Mn={toAttribute(e,t){switch(t){case Boolean:e=e?kn:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let n=e;switch(t){case Boolean:n=e!==null;break;case Number:n=e===null?null:Number(e);break;case Object:case Array:try{n=JSON.parse(e)}catch{n=null}}return n}},Nn=(e,t)=>!xn(e,t),Pn={attribute:!0,type:String,converter:Mn,reflect:!1,useDefault:!1,hasChanged:Nn};Symbol.metadata??=Symbol(`metadata`),Dn.litPropertyMetadata??=new WeakMap;var Fn=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Pn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let n=Symbol(),r=this.getPropertyDescriptor(e,n,t);r!==void 0&&Sn(this.prototype,e,r)}}static getPropertyDescriptor(e,t,n){let{get:r,set:i}=Cn(this.prototype,e)??{get(){return this[t]},set(e){this[t]=e}};return{get:r,set(t){let a=r?.call(this);i?.call(this,t),this.requestUpdate(e,a,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Pn}static _$Ei(){if(this.hasOwnProperty(jn(`elementProperties`)))return;let e=En(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(jn(`finalized`)))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(jn(`properties`))){let e=this.properties,t=[...wn(e),...Tn(e)];for(let n of t)this.createProperty(n,e[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[e,n]of t)this.elementProperties.set(e,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let n=new Set(e.flat(1/0).reverse());for(let e of n)t.unshift(bn(e))}else e!==void 0&&t.push(bn(e));return t}static _$Eu(e,t){let n=t.attribute;return!1===n?void 0:typeof n==`string`?n:typeof e==`string`?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let n of t.keys())this.hasOwnProperty(n)&&(e.set(n,this[n]),delete this[n]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return yn(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,n){this._$AK(e,n)}_$ET(e,t){let n=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,n);if(r!==void 0&&!0===n.reflect){let i=(n.converter?.toAttribute===void 0?Mn:n.converter).toAttribute(t,n.type);this._$Em=e,i==null?this.removeAttribute(r):this.setAttribute(r,i),this._$Em=null}}_$AK(e,t){let n=this.constructor,r=n._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let e=n.getPropertyOptions(r),i=typeof e.converter==`function`?{fromAttribute:e.converter}:e.converter?.fromAttribute===void 0?Mn:e.converter;this._$Em=r;let a=i.fromAttribute(t,e.type);this[r]=a??this._$Ej?.get(r)??a,this._$Em=null}}requestUpdate(e,t,n,r=!1,i){if(e!==void 0){let a=this.constructor;if(!1===r&&(i=this[e]),n??=a.getPropertyOptions(e),!((n.hasChanged??Nn)(i,t)||n.useDefault&&n.reflect&&i===this._$Ej?.get(e)&&!this.hasAttribute(a._$Eu(e,n))))return;this.C(e,t,n)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(e,t,{useDefault:n,reflect:r,wrapped:i},a){n&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,a??t??this[e]),!0!==i||a!==void 0)||(this._$AL.has(e)||(this.hasUpdated||n||(t=void 0),this._$AL.set(e,t)),!0===r&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[e,t]of this._$Ep)this[e]=t;this._$Ep=void 0}let e=this.constructor.elementProperties;if(e.size>0)for(let[t,n]of e){let{wrapped:e}=n,r=this[t];!0!==e||this._$AL.has(t)||r===void 0||this.C(t,void 0,n,r)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(e=>e.hostUpdate?.()),this.update(t)):this._$EM()}catch(t){throw e=!1,this._$EM(),t}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(e){}firstUpdated(e){}};Fn.elementStyles=[],Fn.shadowRootOptions={mode:`open`},Fn[jn(`elementProperties`)]=new Map,Fn[jn(`finalized`)]=new Map,An?.({ReactiveElement:Fn}),(Dn.reactiveElementVersions??=[]).push(`2.1.2`);var In=globalThis,Ln=e=>e,Rn=In.trustedTypes,zn=Rn?Rn.createPolicy(`lit-html`,{createHTML:e=>e}):void 0,Bn=`$lit$`,Vn=`lit$${Math.random().toFixed(9).slice(2)}$`,Hn=`?`+Vn,Un=`<${Hn}>`,Wn=document,Gn=()=>Wn.createComment(``),Kn=e=>e===null||typeof e!=`object`&&typeof e!=`function`,qn=Array.isArray,Jn=e=>qn(e)||typeof e?.[Symbol.iterator]==`function`,Yn=`[ 	
\f\r]`,Xn=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Zn=/-->/g,Qn=/>/g,$n=RegExp(`>|${Yn}(?:([^\\s"'>=/]+)(${Yn}*=${Yn}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,`g`),er=/'/g,tr=/"/g,nr=/^(?:script|style|textarea|title)$/i,rr=(e=>(t,...n)=>({_$litType$:e,strings:t,values:n}))(1),ir=Symbol.for(`lit-noChange`),S=Symbol.for(`lit-nothing`),ar=new WeakMap,or=Wn.createTreeWalker(Wn,129);function sr(e,t){if(!qn(e)||!e.hasOwnProperty(`raw`))throw Error(`invalid template strings array`);return zn===void 0?t:zn.createHTML(t)}var cr=(e,t)=>{let n=e.length-1,r=[],i,a=t===2?`<svg>`:t===3?`<math>`:``,o=Xn;for(let t=0;t<n;t++){let n=e[t],s,c,l=-1,u=0;for(;u<n.length&&(o.lastIndex=u,c=o.exec(n),c!==null);)u=o.lastIndex,o===Xn?c[1]===`!--`?o=Zn:c[1]===void 0?c[2]===void 0?c[3]!==void 0&&(o=$n):(nr.test(c[2])&&(i=RegExp(`</`+c[2],`g`)),o=$n):o=Qn:o===$n?c[0]===`>`?(o=i??Xn,l=-1):c[1]===void 0?l=-2:(l=o.lastIndex-c[2].length,s=c[1],o=c[3]===void 0?$n:c[3]===`"`?tr:er):o===tr||o===er?o=$n:o===Zn||o===Qn?o=Xn:(o=$n,i=void 0);let d=o===$n&&e[t+1].startsWith(`/>`)?` `:``;a+=o===Xn?n+Un:l>=0?(r.push(s),n.slice(0,l)+Bn+n.slice(l)+Vn+d):n+Vn+(l===-2?t:d)}return[sr(e,a+(e[n]||`<?>`)+(t===2?`</svg>`:t===3?`</math>`:``)),r]},lr=class e{constructor({strings:t,_$litType$:n},r){let i;this.parts=[];let a=0,o=0,s=t.length-1,c=this.parts,[l,u]=cr(t,n);if(this.el=e.createElement(l,r),or.currentNode=this.el.content,n===2||n===3){let e=this.el.content.firstChild;e.replaceWith(...e.childNodes)}for(;(i=or.nextNode())!==null&&c.length<s;){if(i.nodeType===1){if(i.hasAttributes())for(let e of i.getAttributeNames())if(e.endsWith(Bn)){let t=u[o++],n=i.getAttribute(e).split(Vn),r=/([.?@])?(.*)/.exec(t);c.push({type:1,index:a,name:r[2],strings:n,ctor:r[1]===`.`?mr:r[1]===`?`?hr:r[1]===`@`?gr:pr}),i.removeAttribute(e)}else e.startsWith(Vn)&&(c.push({type:6,index:a}),i.removeAttribute(e));if(nr.test(i.tagName)){let e=i.textContent.split(Vn),t=e.length-1;if(t>0){i.textContent=Rn?Rn.emptyScript:``;for(let n=0;n<t;n++)i.append(e[n],Gn()),or.nextNode(),c.push({type:2,index:++a});i.append(e[t],Gn())}}}else if(i.nodeType===8){if(i.data===Hn)c.push({type:2,index:a});else{let e=-1;for(;(e=i.data.indexOf(Vn,e+1))!==-1;)c.push({type:7,index:a}),e+=Vn.length-1}}a++}}static createElement(e,t){let n=Wn.createElement(`template`);return n.innerHTML=e,n}};function ur(e,t,n=e,r){if(t===ir)return t;let i=r===void 0?n._$Cl:n._$Co?.[r],a=Kn(t)?void 0:t._$litDirective$;return i?.constructor!==a&&(i?._$AO?.(!1),a===void 0?i=void 0:(i=new a(e),i._$AT(e,n,r)),r===void 0?n._$Cl=i:(n._$Co??=[])[r]=i),i!==void 0&&(t=ur(e,i._$AS(e,t.values),i,r)),t}var dr=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:n}=this._$AD,r=(e?.creationScope??Wn).importNode(t,!0);or.currentNode=r;let i=or.nextNode(),a=0,o=0,s=n[0];for(;s!==void 0;){if(a===s.index){let t;s.type===2?t=new fr(i,i.nextSibling,this,e):s.type===1?t=new s.ctor(i,s.name,s.strings,this,e):s.type===6&&(t=new _r(i,this,e)),this._$AV.push(t),s=n[++o]}a!==s?.index&&(i=or.nextNode(),a++)}return or.currentNode=Wn,r}p(e){let t=0;for(let n of this._$AV)n!==void 0&&(n.strings===void 0?n._$AI(e[t]):(n._$AI(e,n,t),t+=n.strings.length-2)),t++}},fr=class e{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,n,r){this.type=2,this._$AH=S,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=n,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=ur(this,e,t),Kn(e)?e===S||e==null||e===``?(this._$AH!==S&&this._$AR(),this._$AH=S):e!==this._$AH&&e!==ir&&this._(e):e._$litType$===void 0?e.nodeType===void 0?Jn(e)?this.k(e):this._(e):this.T(e):this.$(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==S&&Kn(this._$AH)?this._$AA.nextSibling.data=e:this.T(Wn.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:n}=e,r=typeof n==`number`?this._$AC(e):(n.el===void 0&&(n.el=lr.createElement(sr(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===r)this._$AH.p(t);else{let e=new dr(r,this),n=e.u(this.options);e.p(t),this.T(n),this._$AH=e}}_$AC(e){let t=ar.get(e.strings);return t===void 0&&ar.set(e.strings,t=new lr(e)),t}k(t){qn(this._$AH)||(this._$AH=[],this._$AR());let n=this._$AH,r,i=0;for(let a of t)i===n.length?n.push(r=new e(this.O(Gn()),this.O(Gn()),this,this.options)):r=n[i],r._$AI(a),i++;i<n.length&&(this._$AR(r&&r._$AB.nextSibling,i),n.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let t=Ln(e).nextSibling;Ln(e).remove(),e=t}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},pr=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,n,r,i){this.type=1,this._$AH=S,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=i,n.length>2||n[0]!==``||n[1]!==``?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=S}_$AI(e,t=this,n,r){let i=this.strings,a=!1;if(i===void 0)e=ur(this,e,t,0),a=!Kn(e)||e!==this._$AH&&e!==ir,a&&(this._$AH=e);else{let r=e,o,s;for(e=i[0],o=0;o<i.length-1;o++)s=ur(this,r[n+o],t,o),s===ir&&(s=this._$AH[o]),a||=!Kn(s)||s!==this._$AH[o],s===S?e=S:e!==S&&(e+=(s??``)+i[o+1]),this._$AH[o]=s}a&&!r&&this.j(e)}j(e){e===S?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??``)}},mr=class extends pr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===S?void 0:e}},hr=class extends pr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==S)}},gr=class extends pr{constructor(e,t,n,r,i){super(e,t,n,r,i),this.type=5}_$AI(e,t=this){if((e=ur(this,e,t,0)??S)===ir)return;let n=this._$AH,r=e===S&&n!==S||e.capture!==n.capture||e.once!==n.once||e.passive!==n.passive,i=e!==S&&(n===S||r);r&&this.element.removeEventListener(this.name,this,n),i&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH==`function`?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},_r=class{constructor(e,t,n){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(e){ur(this,e)}};(0,In.litHtmlPolyfillSupport)?.(lr,fr),(In.litHtmlVersions??=[]).push(`3.3.3`);var vr=(e,t,n)=>{let r=n?.renderBefore??t,i=r._$litPart$;if(i===void 0){let e=n?.renderBefore??null;r._$litPart$=i=new fr(t.insertBefore(Gn(),e),e,void 0,n??{})}return i._$AI(e),i},yr=globalThis,br=class extends Fn{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=vr(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ir}};br._$litElement$=!0,br.finalized=!0,yr.litElementHydrateSupport?.({LitElement:br}),(0,yr.litElementPolyfillSupport)?.({LitElement:br}),(yr.litElementVersions??=[]).push(`4.2.2`);var xr=[`pt-BR`,`en`,`es-ES`];function Sr(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Cr(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=xr.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=Sr(e);return xr.find(e=>e.split(`-`)[0]===r)??`en`}var wr=new Set([`ar`,`arc`,`ckb`,`dv`,`fa`,`he`,`iw`,`ji`,`ks`,`ku`,`mzn`,`nqo`,`ps`,`sd`,`syr`,`ug`,`ur`,`yi`]),Tr=new Set([`Adlm`,`Arab`,`Hebr`,`Mand`,`Nkoo`,`Rohg`,`Samr`,`Syrc`,`Thaa`]);function Er(e){let{lingua:t,escrita:n}=Sr(e);return n===``?wr.has(t)?`rtl`:`ltr`:Tr.has(n)?`rtl`:`ltr`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};function Dr(e,t){let n=t===void 0?String(Math.abs(e)):Math.abs(e).toFixed(t),[r=`0`,i=``]=n.split(`.`);return{n:Number(n),i:Number(r),v:i.length,f:Number(i||`0`)}}var Or=({i:e,v:t})=>t===0&&e!==0&&e%1e6==0,kr={pt:e=>e.i===0||e.i===1?`one`:Or(e)?`many`:`other`,en:({i:e,v:t})=>e===1&&t===0?`one`:`other`,es:e=>e.n===1?`one`:Or(e)?`many`:`other`};function Ar(e,t,n){let r=kr[Sr(e).lingua]??kr[Sr(Cr(e)).lingua];return r===void 0?`other`:r(Dr(t,n))}var jr=`pt-BR`;function Mr(e){jr=e}function Nr(e,t){return e===0?t.zero??t.other:t[Ar(jr,e)]??t.other}var Pr={app:{carregando:`Carregando...`,acaoFalhou:`Não foi possível concluir. Tente de novo.`},modulos:{anotacoes:`Anotações`,calendario:`Calendário`,tutorial:`Tutorial`,sobre:`Sobre`},acoes:{voltar:`Voltar`,pularParaConteudo:`Pular para o conteúdo`,fechar:`Fechar`,cancelar:`Cancelar`,confirmar:`Confirmar`,salvar:`Salvar`,criar:`Criar`,renomear:`Renomear`,excluir:`Excluir`,editar:`Editar`,obrigatorio:`Preencha este campo.`},boasVindas:{voltar:`Voltar`,proximo:`Próximo`,passo:(e,t)=>`Passo ${e} de ${t}`},instalacao:{instalar:`Instalar na tela inicial`,instalarIos:`Como instalar no iPhone`},painel:{semEventos:`Nada marcado para hoje.`},anotacoes:{nova:`Nova anotação`,todas:`Todas`,arquivadas:`Arquivadas`,semAnotacoes:`Nenhuma anotação por aqui. Toque em + para criar a primeira.`,semArquivadas:`Nada arquivado.`,semTitulo:`(sem título)`,semPasta:`Sem pasta`,salvando:`Salvando...`,fixar:`Fixar`,desafixar:`Desafixar`,arquivar:`Arquivar`,excluir:`Excluir anotação`,excluida:`Anotação excluída.`},pasta:{nova:`Nova pasta`,novaTexto:`Como quer chamar a pasta?`,placeholder:`Nome da pasta`,renomear:`Renomear pasta`,excluir:`Excluir pasta`,excluirTexto:`As anotações dela voltam para “Sem pasta”.`,erroVazio:`Dê um nome à pasta.`},leitura:{apresentar:`Apresentar (rolagem automática)`,ler:`Ler em voz alta`,pausarLeitura:`Pausar leitura`,retomarLeitura:`Retomar leitura`,pausar:`Pausar`,continuar:`Continuar`,maisDevagar:`Mais devagar`,maisRapido:`Mais rápido`,velocidade:e=>`Vel. ${e}`},calendario:{vista:`Visualização`,vistas:{dia:`Dia`,semana:`Semana`,mes:`Mês`,ano:`Ano`,agenda:`Agenda`},meses:[`Janeiro`,`Fevereiro`,`Março`,`Abril`,`Maio`,`Junho`,`Julho`,`Agosto`,`Setembro`,`Outubro`,`Novembro`,`Dezembro`],semana:[`Seg`,`Ter`,`Qua`,`Qui`,`Sex`,`Sáb`,`Dom`],diasDaSemana:[`Segunda`,`Terça`,`Quarta`,`Quinta`,`Sexta`,`Sábado`,`Domingo`],semanaInicial:[`S`,`T`,`Q`,`Q`,`S`,`S`,`D`],mes:`Mês`,ano:`Ano`,anterior:`Período anterior`,proximo:`Próximo período`,hoje:`Hoje`,novoEvento:`Novo evento`,editarEvento:`Editar evento`,novoAs:(e,t)=>`Novo evento em ${e}, ${t}`,novoEm:e=>`Novo evento em ${e}`,dicaDoArraste:`Arraste para mudar o horário ou o dia, e puxe a borda de baixo para mudar a duração. No teclado: Alt+↑/↓ move, Alt+Shift+↑/↓ muda a duração.`,titulo:`Título`,tipo:`Tipo`,diaInteiro:`Dia inteiro`,dataInicio:`Data de início`,horaInicio:`Hora de início`,dataFim:`Data de fim`,horaFim:`Hora de fim`,descricao:`Descrição`,descricaoPlaceholder:`Detalhes (opcional)...`,eventoSalvo:`Evento salvo.`,excluirEvento:`Excluir evento`,eventoExcluido:`Evento excluído.`,eventos:e=>Nr(e,{one:`${e} evento`,other:`${e} eventos`}),semEventos:`Nenhum evento nesta semana.`,tipos:`Tipos de evento`,novoTipo:`Novo tipo`,tipoNome:`Nome`,cor:`Cor`,icone:`Ícone`,tipoSemNome:`Sem nome`,excluirTipo:`Excluir tipo`,tipoEmUsoTitulo:`Tipo em uso`,tipoEmUsoTexto:`Este tipo tem eventos e não pode ser excluído.`,dataInvalida:`A data de início não é uma data válida.`,eventoNaoSalvo:`O evento não pôde ser salvo. Confira os campos e tente de novo.`,eventoNaoExcluido:`O evento não pôde ser excluído.`,eventoNaoMovido:`O novo horário não pôde ser gravado, e o evento voltou para onde estava.`,tipoNaoSalvo:`O tipo não pôde ser salvo.`,tipoNaoExcluido:`O tipo não pôde ser excluído. Ele pode ter ganhado eventos agora há pouco.`},perfil:{abaSobre:`Sobre você`,abaAcessibilidade:`Acessibilidade`,idiomaSecao:`Idioma`,idioma:`Idioma do aplicativo`,congregacao:`Congregação`,telefone:`Telefone`,email:`E-mail`},acessibilidade:{normas:`O app segue as Diretrizes de Acessibilidade para Conteúdo Web (WCAG 2.2, nível AA), o padrão internacional do W3C, e a Lei Brasileira de Inclusão da Pessoa com Deficiência (Lei nº 13.146/2015), que garante o acesso à informação e à comunicação também nos meios digitais.`,visao:`Visão`,movimentoSecao:`Movimento e atenção`,toqueSecao:`Toque e teclado`,avisosSecao:`Audição`,sistemaSecao:`O que o seu aparelho já oferece`,texto:`Tamanho do texto`,textoAjuda:`Para baixa visão ou vista cansada. Aumenta o texto e tudo em volta dele, sem precisar de zoom e sem rolar para os lados.`,grau:e=>e===100?`Padrão`:`${e}%`,tema:`Tema escuro`,temaAjuda:`Para sensibilidade à luz, enxaqueca ou uso à noite. A lua da barra de cima faz o mesmo.`,contraste:`Contraste reforçado`,contrasteAjuda:`Para baixa visão e daltonismo. O texto secundário fica tão escuro quanto o principal, e as bordas de campos e cartões ficam marcadas.`,sublinhar:`Sublinhar os links`,sublinharAjuda:`Para quem não distingue bem as cores. O link deixa de depender da cor para ser achado.`,espacamento:`Espaçar letras e palavras`,espacamentoAjuda:`Para dislexia e baixa visão. Afasta letras e palavras na medida que a WCAG recomenda.`,movimento:`Reduzir movimento`,movimentoSistema:`O seu aparelho já pede menos movimento, e o app obedece.`,foco:`Destacar onde está o foco`,focoAjuda:`Para quem usa teclado, controle ou acionador. O contorno do item selecionado fica mais grosso e mais fácil de achar.`,alvos:`Botões maiores`,alvosAjuda:`Para tremor, pouca precisão no toque ou dedos grandes. Botões e campos passam a ter 48 pixels de altura.`,vibrar:`Vibrar nos avisos de erro`,vibrarAjuda:`Para pessoas surdas ou com pouca audição, e para quem deixa o celular no silencioso. O aviso na tela chega junto com uma vibração.`,semVibracao:`Este aparelho não deixa o navegador vibrar (é o caso do iPhone). Os avisos continuam aparecendo na tela, com ícone e cor.`,leitorTitulo:`Leitor de tela`,fonteTitulo:`A letra do app`,zoomTitulo:`Zoom, tema e movimento do sistema`,zoomTexto:`O zoom com dois dedos funciona em toda tela, e o app segue o modo escuro e o “reduzir movimento” que você já tiver ligado no aparelho.`,restaurar:`Voltar tudo ao padrão`,restaurado:`As preferências de acessibilidade voltaram ao padrão.`},sobre:{seloOffline:`100% offline`,seloPrivado:`Privado`,seloSemRastreio:`Sem rastreadores`,seloAcessivel:`Acessível`,acessibilidadeTitulo:`Feito para todos`,email:`luizcmarin@gmail.com`},backup:{titulo:`Backup e restauração`,resumo:`O que vai no arquivo`,registros:`Registros`,tamanho:`Tamanho`,chaves:`Preferências`,baixar:`Baixar backup`,gerando:`Gerando...`,baixado:e=>`Backup gerado: ${e}. Guarde o arquivo em lugar seguro.`,falhou:`Não foi possível gerar o backup. Tente de novo.`,restaurarTitulo:`Restaurar`,escolher:`Escolher arquivo`,escolhido:`Arquivo lido`,quando:`Gerado em`,lendo:`Lendo...`,confirmarTitulo:`Restaurar este backup?`,confirmarTexto:(e,t)=>`${Nr(e,{one:`1 registro`,other:`${e} registros`})}, gerados em ${t}, vão substituir o que está neste aparelho. Não há como desfazer.`,restaurado:e=>`${Nr(e,{one:`1 registro restaurado`,other:`${e} registros restaurados`})}. Recarregando...`,restauracaoFalhou:`A restauração falhou. Nada foi alterado.`,desconhecidos:e=>`O arquivo traz dados que esta versão não conhece e vai ignorar: ${e}.`,maisNovo:`Este backup veio de uma versão mais nova do app. Atualize o app neste aparelho e tente de novo.`},emBreve:{titulo:`Em breve`,voltar:`Voltar ao início`},erro:{telaNaoVeioRecarregar:`Recarregar`,cargaTentarDeNovo:`Tentar de novo`},armazenamento:{memoriaOrigemInsegura:`Este endereço não é uma origem confiável: os dados ficam num armazenamento de reserva. Abra o app por HTTPS para usar o armazenamento definitivo.`,memoriaIndisponivel:`O navegador não liberou o armazenamento definitivo neste aparelho: os dados ficam num armazenamento de reserva e podem se perder. Verifique o espaço livre e as permissões de dados do site.`,apagarTudo:`Apagar todos os dados deste aparelho`,apagarTudoTitulo:`Apagar tudo deste aparelho?`,apagarTudoConfirmar:`Apagar tudo`,apagarTudoFalhou:`Não foi possível apagar tudo. Tente de novo.`},atualizacao:{acao:`Recarregar`},convite:{tile:`Compartilhar`,tileResumo:`Convide alguém`,dica:`Aponte a câmera para o código, ou use um dos botões abaixo.`,whatsapp:`WhatsApp`,compartilhar:`Compartilhar`,copiar:`Copiar`,copiado:`Convite copiado. É só colar onde quiser.`,naoCopiou:`Não foi possível copiar o convite.`},guia:{lido:`Lido`,lidos:(e,t)=>`Lidos: ${e} de ${t}`,leitura:e=>`${e} min de leitura`,tudoLido:`Você leu o Tutorial inteiro!`,abrir:e=>`Abrir ${e}`,todos:`Todos os tópicos`,proximo:`Próximo tópico`,nesteTopico:`Neste tópico`},rodape:{direitos:e=>`© ${e} Luiz Marin`,termos:`Termos de uso`,privacidade:`Privacidade`,contato:`Contato`},novidades:{titulo:`O que há de novo`,abrir:`Abrir`,entendi:`Entendi`}},Fr=864e5;function Ir(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Lr(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Ir(t)}T${n}:${r}`}function Rr(e=new Date){return Ir(e).slice(0,7)}function zr(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Ir(new Date(n,r-1,i+t))}function Br(e,t){return new Date(e,t,0).getDate()}function Vr(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),Br(n,r));return`${e}-${String(i).padStart(2,`0`)}`}function Hr(e,t){if(e===``||t===``)return 0;let[n=0,r=1,i=1]=e.split(`-`).map(Number),[a=0,o=1,s=1]=t.split(`-`).map(Number),c=new Date(a,o-1,s).getTime()-new Date(n,r-1,i).getTime();return Math.round(c/Fr)}function Ur(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Wr(e,t){return zr(e,-((Ur(e)-t+7)%7))}function Gr(e,t){let n=Wr(e,t);return Array.from({length:7},(e,t)=>zr(n,t))}var Kr=1;function qr(e,t){let n=Ir(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Gr(n,Kr);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Rr(t);return{de:`${e}-01`,ate:Vr(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Jr={decimal:`,`,milhar:`.`};function Yr(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(Number(`${a}e${n}`)),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Xr=[`B`,`KB`,`MB`,`GB`,`TB`];function Zr(e,t=Jr){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Xr.length-1),r=n===0?0:1;return`${Yr(e/1024**n,r,r,t)} ${Xr[n]}`}var Qr=`\xA0`;function $r(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function ei(e,t){return`${e}${Qr}${t}`}var ti=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,ni=(e,t)=>`${e}:${t}`,ri=e=>e%12||12,ii=(e,t)=>(n,r)=>`${ri(n)}:${r}${Qr}${n<12?e:t}`,ai=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,oi={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ti,entreDataEHora:`, `,hora12:ii(`AM`,`PM`),hora24:ti,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ai(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} – ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:$r},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:ii(`AM`,`PM`),entreDataEHora:`, `,hora12:ii(`AM`,`PM`),hora24:ti,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ai(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} – ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${Qr}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:ei},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:ni,entreDataEHora:`, `,hora12:ii(`a.${Qr}m.`,`p.${Qr}m.`),hora24:ni,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ai(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}–${t} ${n} ${r}`}};function si(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function ci(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var li=e=>e===void 0||e===0||Number.isNaN(e),ui=e=>(Ur(e)+6)%7,di=class{c;constructor(e){this.c=e}decimal(e,t,n){return Yr(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Yr(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Zr(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Yr(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(ui(e)+1)}inicialDe(e){return this.inicial(ui(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=ci(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return li(e)?``:this.dataDeISO(Ir(e))}diaMes(e){if(e===void 0||e===``)return``;let t=ci(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(li(e))return``;let t=Lr(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=si(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=si(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=si(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return li(e)?``:this.comMes(Ir(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=si(e),[a,o,s]=si(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} – ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Ir(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=qr(`semana`,t);return this.faixa(e,n)}let[n,r]=si(Ir(t));return e===`mes`?this.mesEAno(n,r):String(n)}},fi=new Map;function pi(e){let t=Cr(e),n=fi.get(t);return n===void 0&&(n=new di(oi[t]),fi.set(t,n)),n}var mi=pi(`pt-BR`);function hi(e){mi=pi(e)}function gi(e,t,n){return mi.decimal(e,t,n)}function _i(e){return mi.numero(e)}function vi(e){return mi.dataDeISO(e)}function yi(e){return mi.dataHora(e)}function bi(e){return mi.mes(e)}function xi(e){return mi.diaDaSemana(e)}var Si=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`;(()=>{let e=new Map;return Si.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,Si.split(`|`).indexOf(`|`)),e})(),(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})();function Ci(e){Mr(e),hi(e)}var wi=`modulepreload`,Ti=function(e,t){return new URL(e,t).href},Ei={},Di={},Oi=function(e){return e.pathname.endsWith(`.css`)},ki=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ai=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Ti(t,n);let r=s(t),i=Oi(r);return ki(Ei,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Di[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:wi,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Di[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Di[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},ji=`pt-BR`;function Mi(e,...t){let n={...e};for(let e of t)for(let[t,r]of Object.entries(e)){let e=n[t];n[t]=typeof e==`object`&&e&&!Array.isArray(e)?{...e,...r}:r}return n}function Ni(e,t){return Mi(e,t)}function Pi(e,t){Ci(e),document.documentElement.dir=Er(e),document.documentElement.lang=e;try{localStorage.setItem(t,e)}catch{}}var Fi=`O caderno dos seus hábitos: marque o dia num toque, veja a sequência crescer, escreva o diário e ganhe as conquistas. Tudo fica no seu aparelho, sem nuvem, e funciona sem internet depois da primeira abertura.`;function Ii(e){return Nr(e,{one:`${e} dia`,other:`${e} dias`})}function Li(e){return Nr(e,{one:`${e} vez`,other:`${e} vezes`})}var Ri={app:{nome:`Kobi Habits`},home:{saudacao:`Kobi Habits`,sub:Fi},modulos:{hoje:`Hoje`,diario:`Diário`,conquistas:`Conquistas`,arquivo:`Arquivo`,ajustes:`Ajustes`,mais:`Mais`},abas:{rotulo:`As telas principais`},secoes:{habitos:`Os hábitos`,aplicativo:`Aplicativo`},acoes:{tema:`Alternar tema claro/escuro`},boasVindas:{abrirAcessibilidade:`Abrir a Acessibilidade`,passos:{bemVindo:{titulo:`Bem-vindo ao Kobi Habits`,texto:Fi},marcar:{titulo:`Um toque por dia`,texto:`Crie o hábito, com a cor e o desenho que quiser, e toque no anel quando fizer. O que se faz mais de uma vez por dia enche o anel aos poucos. Esqueceu de marcar? O botão Ontem resolve no dia seguinte.`},diario:{titulo:`O caminho, e não só a marca`,texto:`Escreva no diário como foi, veja a estatística de cada hábito e ganhe as conquistas pelo caminho. A sequência de ontem ainda vale hoje: o dia só acaba à meia-noite.`},privado:{titulo:`Os dados ficam aqui`,texto:`Tudo fica só neste aparelho: cifrado, com senha, sem nuvem e sem rastreador. Guarde uma cópia de segurança de vez em quando, em lugar seguro.`},acessibilidade:{titulo:`Feito para todos`,texto:`Texto maior, contraste reforçado, menos movimento e botões maiores: tudo em Ajustes › Acessibilidade, e vale na hora.`}},rever:`Rever as boas-vindas`},instalacao:{textoIos:`No iPhone e no iPad, abra o Kobi Habits no Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”. Instale: aberto só no navegador, o iPhone pode apagar o que você guardou depois de sete dias sem uso.`},tutorial:{intro:`Como usar cada tela do Kobi Habits, passo a passo. Na primeira vez, leia os tópicos de "Para começar"; depois, volte aqui sempre que tiver dúvida numa tela.`,paraComecar:`Para começar`,modulos:`As telas`},senha:{criarTitulo:`Crie a sua senha`,criarTexto:`A senha tranca o banco deste aparelho: sem ela, os dados não abrem — nem para nós. Ela é pedida a cada abertura e quando o app fica mais de cinco minutos fora.`,senha:`Senha`,confirmar:`Repita a senha`,regra:e=>`Pelo menos ${e} caracteres. Uma frase curta é mais fácil de lembrar.`,ciente:`Entendi que, se eu esquecer a senha, os dados deste aparelho não podem ser recuperados — só um backup os traz de volta.`,criar:`Criar a senha e começar`,curta:e=>`A senha precisa de pelo menos ${e} caracteres.`,naoConfere:`As duas senhas não são iguais.`,precisaCiente:`Marque que você entendeu o que acontece se a senha for esquecida.`,naoCriada:`Não foi possível criar a senha. Tente de novo.`,entrar:`Entrar`,vazia:`Digite a senha.`,errada:`Senha errada.`,naoAbriu:`Não foi possível abrir o banco com esta senha.`,esqueci:`Esqueci a senha`,esqueciTitulo:`Esqueceu a senha?`,esqueciTexto:`Não há como recuperá-la: ela é a única chave dos dados deste aparelho. O caminho é apagar tudo e começar de novo — e, se você tiver um backup, restaurá-lo depois em Sobre.`,esqueciApagar:`Apagar tudo e recomeçar`,trocar:`Trocar a senha`,atual:`Senha atual`,nova:`Nova senha`,trocada:`Senha trocada.`,naoTrocada:`Não foi possível trocar a senha.`},ajustes:{abas:`Partes dos ajustes`,abaCalendario:`Calendário`,abaAcessibilidade:`Acessibilidade`,salvando:`Salvando…`,salvoAs:e=>`Salvo em ${e}.`,calendarioIntro:`O que o cartão de cada hábito mostra em Hoje. Vale para todos os hábitos deste aparelho.`,calendario:`O cartão mostra`,destacarHoje:`Contornar o dia de hoje`,destacarHojeAjuda:`O quadrado de hoje ganha um contorno, para achar o dia de relance.`,nomesDosDias:`Iniciais dos dias da semana`,nomesDosDiasAjuda:`Uma letra sobre cada coluna do calendário: D, S, T, Q, Q, S, S.`,numerosDosDias:`Número do dia em cada quadrado`,numerosDosDiasAjuda:`Escreve o dia do mês dentro do quadrado.`},avisos:{vezes:`Escreva um número inteiro de 1 a 99.`,generico:`Confira este campo.`},hoje:{novo:`Novo hábito`,vazio:`Nenhum hábito ainda`,vazioTexto:`Comece por um só, pequeno: beber água, ler dez páginas, caminhar. Os outros vêm depois.`,feitosHoje:(e,t)=>Nr(t,{one:`${e} de ${t} hábito feito hoje`,other:`${e} de ${t} hábitos feitos hoje`}),tudoFeito:`Tudo feito hoje. Bom trabalho!`,marcar:(e,t,n)=>`${e}: ${t} de ${Li(n)} hoje. Tocar para marcar mais uma.`,desmarcar:e=>`${e}: feito hoje. Tocar para desmarcar.`,sequencia:e=>Nr(e,{one:`1 dia seguido`,other:`${e} dias seguidos`}),semSequencia:`Comece hoje`,ontem:`Ontem`,ontemFeito:e=>`${e}: ontem marcado.`,ontemDesfeito:e=>`${e}: ontem desmarcado.`,ontemRotulo:(e,t)=>t?`Desmarcar ontem em ${e}`:`Marcar ontem como feito em ${e}`,nota:e=>`Escrever no diário de ${e}`,estatistica:e=>`Ver a estatística de ${e}`,editar:e=>`Editar ${e}`,calendario:e=>`Os últimos dias de ${e}`,diaFeito:e=>`${e}: feito`,diaParcial:(e,t,n)=>`${e}: ${t} de ${n}`,diaEmBranco:e=>`${e}: em branco`,naoMarcou:`Não foi possível marcar. Tente de novo.`},habito:{novo:`Novo hábito`,editar:`Editar o hábito`,nome:`Nome`,nomeAjuda:`Curto e no infinitivo: Ler 10 páginas, Beber água.`,semNome:`Dê um nome ao hábito.`,vezes:`Vezes por dia`,vezesAjuda:`Quantas vezes por dia ele se cumpre. Mudar depois não muda os dias que já passaram.`,vezesTortas:`As vezes por dia vão de 1 a 99.`,cor:`Cor`,icone:`Desenho`,salvo:`Hábito salvo.`,naoSalvo:`Não foi possível salvar o hábito.`,excluirTitulo:`Excluir o hábito?`,excluirTexto:e=>`${e} sai de vez, com todos os dias marcados e as notas do diário dele. Para guardar o que foi feito, arquive em vez de excluir.`,excluido:`Hábito excluído.`,naoExcluido:`Não foi possível excluir o hábito.`},estatistica:{titulo:e=>e,naoAchado:`Este hábito não existe mais.`,atual:`Sequência atual`,melhor:`Melhor sequência`,total:`Dias feitos`,aproveitamento:`Aproveitamento`,aproveitamentoAjuda:`A parte dos dias feitos desde que o hábito começou.`,maiorIntervalo:`Maior pausa`,dias:Ii,porMes:e=>`Dias feitos em ${e}`,anoAnterior:`Ano anterior`,anoSeguinte:`Ano seguinte`,mes:(e,t)=>`${e}: ${Ii(t)}`,calendario:e=>`O ano de ${e}`,sequencias:`As maiores sequências`,nenhumaSequencia:`Nenhum dia feito ainda.`,faixa:(e,t,n)=>`${e} a ${t} — ${Ii(n)}`,subir:`Subir na lista`,descer:`Descer na lista`,arquivar:`Arquivar`,arquivado:`Hábito arquivado. Ele está em Mais › Arquivo.`,naoArquivado:`Não foi possível arquivar o hábito.`,arquivarTitulo:`Arquivar o hábito?`,arquivarTexto:e=>`${e} sai de Hoje, e tudo o que foi marcado fica guardado. Ele volta quando você quiser, pelo Arquivo.`},diario:{nova:`Nova nota`,vazio:`O diário está em branco`,vazioTexto:`Uma linha por dia já basta: como foi, o que ajudou, o que atrapalhou. Ler depois mostra o caminho.`,semHabito:`Crie um hábito em Hoje para escrever no diário dele.`,habito:`Hábito`,todos:`Todos os hábitos`,filtro:`Mostrar as notas de`,texto:`O que você quer lembrar?`,semTexto:`Escreva alguma coisa na nota.`,editar:`Editar a nota`,salva:`Nota salva.`,naoSalva:`Não foi possível salvar a nota.`,excluirTitulo:`Excluir a nota?`,excluida:`Nota excluída.`,naoExcluida:`Não foi possível excluir a nota.`,naSequencia:e=>e===0?`Escrita fora de sequência`:Nr(e,{one:`No 1º dia seguido`,other:`No ${e}º dia seguido`}),nenhumaDoHabito:`Este hábito ainda não tem nota.`},conquistas:{ganhou:e=>`Conquista nova: ${e}!`,resumo:(e,t)=>`${e} de ${t} conquistas`,ganha:e=>`Ganha em ${e}`,falta:`Ainda não`,secreta:`Secreta`,secretaTexto:`Ela aparece quando acontecer.`,descricoes:{primeiro_habito:`Criar o primeiro hábito.`,tres_num_dia:`Criar três hábitos no mesmo dia.`,dia_completo:`Fazer todos os hábitos do dia, com três ou mais em uso.`,semana:`Fazer um hábito sete dias seguidos.`,mes:`Fazer um hábito trinta dias seguidos.`,cem_dias:`Fazer um hábito cem dias seguidos.`,ano:`Fazer um hábito 365 dias seguidos.`,marcas_365:`Somar 365 dias feitos num hábito, seguidos ou não.`,de_volta:`Voltar a um hábito depois de três semanas parado.`,antes_tarde:`Marcar cinco dias pelo botão Ontem.`,ano_novo:`Criar um hábito no dia 1º de janeiro e fazê-lo no mesmo dia.`,pausa:`Arquivar um hábito.`,para_depois:`Ficar uma semana sem marcar um hábito novo.`,primeira_nota:`Escrever a primeira nota do diário.`,diario_em_dia:`Escrever dez notas no diário.`,cem_paginas:`Escrever cem notas no diário.`,inspirado:`Escrever uma nota com mais de quinhentas letras.`,prevenido:`Fazer uma cópia de segurança em Sobre.`}},arquivo:{vazio:`Nada no arquivo`,vazioTexto:`O hábito arquivado sai de Hoje e guarda tudo o que foi marcado. Arquive pela estatística dele.`,desde:e=>`Arquivado em ${e}`,restaurar:`Trazer de volta`,restaurado:`O hábito voltou para Hoje.`,naoRestaurado:`Não foi possível trazer o hábito de volta.`,excluir:`Excluir`},acessibilidade:{intro:`O Kobi Habits é para todo mundo. Escolha abaixo o que facilita o seu uso — cada opção diz para quem foi pensada. Vale só neste aparelho e muda na hora: experimente à vontade.`,movimentoAjuda:`Para quem sente tontura ou enjoo, ou se distrai com animações. Desliga as transições.`,leitorTexto:`Para pessoas cegas. Ligue o VoiceOver (iPhone: Ajustes › Acessibilidade) ou o TalkBack (Android: Configurações › Acessibilidade): o Kobi Habits foi escrito para ser lido em voz alta, e os avisos são anunciados.`,fonteTexto:`O Kobi Habits usa a Noto Sans, uma letra de desenho simples e aberto, feita para ser lida com conforto na tela. Se a letra parecer pequena, aumente o Tamanho do texto, acima.`},sobre:{oQueFaz:`O que ele faz`,recHoje:`Hoje`,recHojeTexto:`Os seus hábitos num toque, com o anel do dia e o calendário de cada um`,recSequencia:`A sequência`,recSequenciaTexto:`Os dias seguidos de cada hábito, e a de ontem ainda vale hoje`,recEstatistica:`Estatística`,recEstatisticaTexto:`A melhor sequência, os dias por mês e o ano inteiro de cada hábito`,recDiario:`Diário`,recDiarioTexto:`Uma nota por dia em cada hábito, com a sequência daquele momento`,recConquistas:`Conquistas`,recConquistasTexto:`Medalhas pelos marcos do caminho, algumas secretas`,privacidadeTitulo:`Os dados não saem do aparelho`,privacidadeTexto:`Os seus hábitos e o seu diário ficam só aqui: cifrados, com senha, sem nuvem, e saem só no backup que você mesmo gera.`,acessibilidadeTexto:`O Kobi Habits segue a WCAG 2.2 (nível AA) e a Lei Brasileira de Inclusão. Texto, contraste, movimento e tamanho dos botões se ajustam em Ajustes › Acessibilidade.`},backup:{explicacao:`O backup é um arquivo com tudo o que está neste aparelho: os hábitos, os dias marcados, o diário, as conquistas e os ajustes. Guarde o arquivo fora do aparelho — ele não é cifrado. Desinstalar o app ou limpar o navegador apaga tudo, e este arquivo é o único caminho de volta.`,restaurarExplicacao:`Escolha um arquivo de backup do Kobi Habits.`,restaurar:`Restaurar tudo`,restaurarTudoExplicacao:`SUBSTITUI tudo o que está neste aparelho pelo que vier do arquivo, e não há como desfazer — faça um backup do estado atual antes.`,invalido:`Este arquivo não é um backup do Kobi Habits.`,stores:{habitos:`Hábitos`,marcas:`Dias marcados`,notas:`Notas do diário`,conquistas:`Conquistas`,config:`Ajustes`}},emBreve:{texto:e=>`${e} ainda está sendo construído.`},erro:{banco:`Não foi possível abrir o banco local.`,naoEncontrado:`Página não encontrada`,naoEncontradoTexto:`Este endereço não leva a nenhuma tela do app.`,telaNaoVeio:`Esta tela não carregou`,telaNaoVeioTexto:`Uma parte do aplicativo não chegou, quase sempre porque ele foi atualizado com a aba aberta. Recarregar resolve.`,cargaFalhou:`Não foi possível ler os dados`,cargaFalhouTexto:`O banco deste aparelho não respondeu. Tentar de novo costuma resolver.`},armazenamento:{memoriaInstanciaDupla:`O Kobi Habits já está aberto em outra janela, e só uma por vez pode usar o armazenamento definitivo. Feche a outra janela e recarregue esta — o que você marcar aqui até lá não será guardado.`,memoriaNavegadorAntigo:`A versão do Safari deste aparelho ainda não tem o armazenamento definitivo. O que você marcar fica num armazenamento de reserva, que funciona, mas é mais frágil.`,apagarTudoTexto:`Isto remove o banco e as preferências guardados neste aparelho, e não há como desfazer. Desinstalar o app não faz esta limpeza — o navegador guarda os dados mesmo sem o atalho.`},atualizacao:{titulo:`Kobi Habits atualizado`,texto:`Uma versão nova do Kobi Habits foi baixada.`},recursos:{}},zi=`habits_idioma`,C=Ni(Pr,Ri);Et(()=>C);function Bi(){Pi(ji,zi)}var Vi=[{id:`hoje`,get rotulo(){return C.modulos.hoje},icone:`calendar-check`,cor:`#c026d3`},{id:`diario`,get rotulo(){return C.modulos.diario},icone:`notebook`,cor:`#5650e8`},{id:`conquistas`,get rotulo(){return C.modulos.conquistas},icone:`trophy`,cor:`#b07614`},{id:`arquivo`,get rotulo(){return C.modulos.arquivo},icone:`archive`,cor:`#7048e8`},{id:`ajustes`,get rotulo(){return C.modulos.ajustes},icone:`adjustments`,cor:`#dc3545`},{id:`tutorial`,get rotulo(){return C.modulos.tutorial},icone:`help-circle`,cor:`#0ca678`},{id:`sobre`,get rotulo(){return C.modulos.sobre},icone:`info-circle`,cor:`#6c757d`}],Hi=[`hoje`,`diario`,`conquistas`],Ui=`hoje`,Wi=[{id:`habitos`,get titulo(){return C.secoes.habitos},itens:[{tipo:`modulo`,id:`arquivo`}]},{id:`aplicativo`,get titulo(){return C.secoes.aplicativo},itens:[{tipo:`modulo`,id:`ajustes`},{tipo:`modulo`,id:`tutorial`},{tipo:`modulo`,id:`sobre`}]}],Gi=new Map(Vi.map(e=>[e.id,e]));function Ki(e){return Gi.get(e)}function qi(e){return e===`home`||Hi.includes(e)}function Ji(){return Wi.flatMap(e=>e.itens)}function Yi(e){return t.features[e]===!0}var Xi={success:`circle-check`,danger:`alert-triangle`,warning:`alert-triangle`,neutral:`info-circle`,primary:`sparkles`};function Zi(e,...t){let n=Object.assign(document.createElement(`kk-alert`),{variant:e,closable:!0}),r=document.createElement(`kk-icon`);return r.setAttribute(`slot`,`icon`),r.setAttribute(`name`,Xi[e]),n.append(r,...t),document.body.append(n),n}function Qi(e,t=`success`,n){let r=Zi(t,e);r.duration=4e3,r.toast(),t===`danger`?n?.([120,80,120]):t===`warning`&&n?.(160)}function $i(e,t){let n=document.createElement(`strong`);n.textContent=e.titulo;let r=document.createElement(`kk-button`);r.setAttribute(`size`,`small`),r.setAttribute(`variant`,`primary`),r.textContent=e.acao,r.addEventListener(`click`,t),Zi(`primary`,n,` ${e.texto} `,r).toast()}var ea=`false`,ta=`false`,na=ea===`true`,ra=ta===`true`;function ia(e={}){let{immediate:t=!1,onNeedReload:n,onNeedRefresh:r,onOfflineReady:i,onRegistered:a,onRegisteredSW:o,onRegisterError:s}=e,c,l,u,d=async(e=!0)=>{await l,na||u?.()};async function f(){if(`serviceWorker`in navigator){if(c=await Ai(async()=>{let{Workbox:e}=await import(`./workbox-window.prod.es5-Bd17z0YL.js`);return{Workbox:e}},[],import.meta.url).then(({Workbox:e})=>new e(`./sw.js`,{scope:`./`,type:`classic`})).catch(e=>{s?.(e)}),!c)return;if(u=()=>{c?.messageSkipWaiting()},!ra){if(na)c.addEventListener(`activated`,e=>{(e.isUpdate||e.isExternal)&&(n?n():window.location.reload())}),c.addEventListener(`installed`,e=>{e.isUpdate||i?.()});else{let e=!1,t=()=>{e=!0,c?.addEventListener(`controlling`,e=>{e.isUpdate&&(n?n():window.location.reload())}),r?.()};c.addEventListener(`installed`,n=>{n.isUpdate===void 0?n.isExternal===void 0?!e&&i?.():n.isExternal?t():!e&&i?.():n.isUpdate||i?.()}),c.addEventListener(`waiting`,t)}}c.register({immediate:t}).then(e=>{o?o(`./sw.js`,e):a?.(e)}).catch(e=>{s?.(e)})}}return l=f(),d}function aa(){let e=ia({onNeedRefresh(){$i(C.atualizacao,()=>{e(!0)})}})}var oa=`chave-do-aparelho`,sa=`chave-protegida`,ca=6e5,la=32,ua=class extends Error{constructor(){super(`a senha não confere`),this.name=`SenhaErrada`}};function da(e){return e instanceof Uint8Array||e instanceof ArrayBuffer?new Uint8Array(e):null}async function fa(e,t,n){let r=await crypto.subtle.importKey(`raw`,new TextEncoder().encode(e),`PBKDF2`,!1,[`deriveKey`]);return crypto.subtle.deriveKey({name:`PBKDF2`,hash:`SHA-256`,salt:t.slice(),iterations:n},r,{name:`AES-GCM`,length:256},!1,[`encrypt`,`decrypt`])}async function pa(e,t){let n=crypto.getRandomValues(new Uint8Array(16)),r=crypto.getRandomValues(new Uint8Array(12)),i=await fa(t,n,ca);return{versao:1,iteracoes:ca,sal:n,iv:r,cifrada:new Uint8Array(await crypto.subtle.encrypt({name:`AES-GCM`,iv:r},i,e.slice()))}}function ma(e){async function t(){let t=await e.ler(sa);if(t==null)return null;let n=da(t.sal),r=da(t.iv),i=da(t.cifrada);if(n===null||r===null||i===null||typeof t.iteracoes!=`number`)throw Error(`a chave protegida deste aparelho está ilegível`);return{versao:1,iteracoes:t.iteracoes,sal:n,iv:r,cifrada:i}}async function n(){return await t()!==null}async function r(n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);if(await t()!==null)throw Error(`este aparelho já tem senha`);let r=await e.ler(oa),i=da(r);if(r!=null&&(i===null||i.byteLength!==la))throw Error(`a chave deste aparelho não tem o tamanho certo`);let a=i??crypto.getRandomValues(new Uint8Array(la));return await e.gravar(sa,await pa(a,n)),i!==null&&await e.apagar(oa),a}async function i(e){let n=await t();if(n===null)throw Error(`este aparelho ainda não tem senha`);let r=await fa(e,n.sal,n.iteracoes),i;try{i=new Uint8Array(await crypto.subtle.decrypt({name:`AES-GCM`,iv:n.iv.slice()},r,n.cifrada.slice()))}catch{throw new ua}if(i.byteLength!==la)throw Error(`a chave protegida deste aparelho não tem o tamanho certo`);return i}async function a(t,n){if(n.length<6)throw Error(`a senha tem menos de 6 caracteres`);let r=await i(t);await e.gravar(sa,await pa(r,n))}return{temSenha:n,criarSenha:r,abrirComSenha:i,trocarSenha:a}}var ha=`kv`;function ga(e){let t,n=()=>{t??=new Promise((t,n)=>{let r=indexedDB.open(e,1);r.onupgradeneeded=()=>r.result.createObjectStore(ha),r.onsuccess=()=>t(r.result),r.onerror=()=>n(r.error??Error(`IndexedDB não abriu`))});let n=t;return n.catch(()=>{t===n&&(t=void 0)}),t};return{async ler(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(ha,`readonly`).objectStore(ha).get(e);i.onsuccess=()=>n(i.result),i.onerror=()=>r(i.error??Error(`leitura do IndexedDB falhou`))})},async gravar(e,t){let r=await n();return new Promise((n,i)=>{let a=r.transaction(ha,`readwrite`);a.objectStore(ha).put(t,e),a.oncomplete=()=>n(),a.onerror=()=>i(a.error??Error(`gravação no IndexedDB falhou`))})},async apagar(e){let t=await n();return new Promise((n,r)=>{let i=t.transaction(ha,`readwrite`);i.objectStore(ha).delete(e),i.oncomplete=()=>n(),i.onerror=()=>r(i.error??Error(`exclusão no IndexedDB falhou`))})},async fechar(){t!==void 0&&((await t.catch(()=>void 0))?.close(),t=void 0)}}}var _a=ga(`habits_fallback`),va=ma(_a);function ya(e){return new Promise(t=>setTimeout(t,e))}var ba=10,xa=100,Sa=`workbox-expiration`,Ca=`cache-entries`;function wa(e,t){return t.startsWith(`${e}_`)||t.startsWith(`${e}-`)}function Ta(){return new URL(`./`,location.href).href}function Ea(e,t){return n=>wa(e,n)||n.endsWith(`-${t}`)}async function Da(e){let t=await navigator.storage?.getDirectory?.();if(t!==void 0){for(let n=0;n<ba;n++){let n=[];for await(let r of t.keys())wa(e,r)&&n.push(r);if(n.length===0)return;let r=!1;for(let e of n)try{await t.removeEntry(e,{recursive:!0})}catch{r=!0}if(!r)return;await ya(xa)}throw Error(`o OPFS do app não saiu`)}}async function Oa(e,t){let n=await navigator.serviceWorker?.getRegistrations?.()??[];await Promise.all(n.filter(({scope:e})=>e===t).map(e=>e.unregister()));let r=Ea(e,t),i=await globalThis.caches?.keys?.()??[];await Promise.all(i.filter(r).map(e=>caches.delete(e)))}function ka(e){return new Promise(t=>{let n=indexedDB.deleteDatabase(e);n.onsuccess=()=>t(!0),n.onerror=()=>t(!1),n.onblocked=()=>t(!1)})}async function Aa(e){for(let t=0;t<ba;t++){let t=(await indexedDB.databases?.()??[]).map(({name:e})=>e).filter(t=>t!==void 0&&wa(e,t));if(t.length===0||(await Promise.all(t.map(ka))).every(Boolean))return;await ya(xa)}throw Error(`o IndexedDB do app não saiu`)}function ja(e){return new Promise(t=>{let n=indexedDB.open(e);n.onupgradeneeded=()=>n.transaction?.abort(),n.onsuccess=()=>{let e=n.result;e.onversionchange=()=>e.close(),t(e)},n.onerror=()=>t(null)})}async function Ma(e){if(!(await indexedDB.databases?.()??[]).some(({name:e})=>e===Sa))return 0;let t=await ja(Sa);if(t===null)return 0;try{return t.objectStoreNames.contains(Ca)?await new Promise((n,r)=>{let i=0,a=t.transaction(Ca,`readwrite`),o=a.objectStore(Ca).openCursor();o.onsuccess=()=>{let t=o.result;if(t===null)return;let{cacheName:n}=t.value;typeof n==`string`&&e(n)&&(t.delete(),i+=1),t.continue()},a.oncomplete=()=>n(i),a.onerror=()=>r(a.error??Error(`as datas do cache não saíram`)),a.onabort=()=>r(a.error??Error(`as datas do cache não saíram`))}):0}finally{t.close()}}async function Na(e,t){let n=Ea(e,t);for(let e=0;e<ba;e++){await ya(xa);let e=(await globalThis.caches?.keys?.()??[]).filter(n);await Promise.all(e.map(e=>caches.delete(e)));let t=await Ma(n);if(e.length===0&&t===0)return}}function Pa(e,t){let n=[];for(let r=0;r<e.length;r+=1){let i=e.key(r);i!==null&&wa(t,i)&&n.push(i)}for(let t of n)e.removeItem(t)}async function Fa({app:e,fechar:t}){let n=Ta(),r=[t,()=>Da(e),()=>Oa(e,n),()=>Aa(e),()=>Ma(Ea(e,n)),()=>Pa(localStorage,e),()=>Pa(sessionStorage,e),()=>Na(e,n)],i=[];for(let e of r)try{await e()}catch(e){i.push(e)}if(i.length>0)throw AggregateError(i,`parte do ${e} ficou no aparelho`)}function Ia({novoWorker:e,antesDeGravar:t}){let n,r=0,i=new Map,a,o=!1;function s(){if(o)throw Error(`o banco foi fechado`);return n===void 0&&(n=e(),n.addEventListener(`error`,e=>{let t=Error(`worker do banco falhou: ${e.message}`);for(let e of i.values())e.rejeitar(t);i.clear()})),n}let c=!1;function l(){c||(c=!0,document.addEventListener(`visibilitychange`,()=>{document.visibilityState===`hidden`&&n!==void 0&&f({op:`otimizar`}).catch(()=>void 0)}))}function u(e){return a??=new Promise((t,n)=>{l();let r=s();if(r.addEventListener(`error`,e=>{n(Error(`o worker do banco não subiu: ${e.message||`o script não carregou`}`))},{once:!0}),r.addEventListener(`message`,e=>{let r=e.data;if(`tipo`in r){r.tipo===`pronto`?t({versaoSqlite:r.versaoSqlite,persistente:r.persistente,cifrado:r.cifrado,...r.motivo===void 0?{}:{motivo:r.motivo}}):n(Error(r.erro));return}let a=i.get(r.seq);a!==void 0&&(i.delete(r.seq),r.ok?a.resolver(r.valor):a.rejeitar(Error(r.erro)))}),e===null)return;let a={tipo:`abrir`,chave:e};r.postMessage(a)})}function d(){o=!0,n?.terminate(),n=void 0,a=void 0;let e=Error(`o banco foi fechado`);for(let t of i.values())t.rejeitar(e);i.clear()}function f(e){return new Promise((t,n)=>{let a=s(),o=++r;i.set(o,{resolver:t,rejeitar:n});let c={seq:o,operacao:e};a.postMessage(c)})}function p(e){return{async todos(){return await f({op:`todos`,store:e})},async obter(t){return await f({op:`obter`,store:e,id:t})},async contar(){return Number(await f({op:`contar`,store:e}))},async salvar(n){return t?.(e),Number(await f({op:`salvar`,store:e,registro:n}))},async excluir(n){t?.(e),await f({op:`excluir`,store:e,id:n})},async substituirTudo(n){t?.(e),await f({op:`substituirTudo`,store:e,registros:n})}}}async function ee(e){return t?.(...e.map(e=>e.store)),(await f({op:`salvarLote`,itens:e})).map(Number)}async function te(e){await f({op:`restaurar`,stores:e})}async function ne(e,t=[]){return await f({op:`consulta`,nome:e,parametros:t})}return{abrirBanco:u,fecharBanco:d,repositorio:p,salvarLote:ee,restaurarStores:te,consultar:ne}}var{abrirBanco:La,fecharBanco:Ra,repositorio:za,salvarLote:Ba,restaurarStores:Va}=Ia({novoWorker:()=>new Worker(new URL(new URL(`worker-Dw0oJFju.js`,import.meta.url).href,``+import.meta.url),{type:`module`})});function Ha(){return Fa({app:`habits`,fechar:async()=>{Ra(),await _a.fechar()}})}function Ua(e,t){return e>=Math.max(1,t)?0:e+1}function Wa(e){return e.vezes>=Math.max(1,e.meta)}function Ga(e){return[...new Set(e.filter(Wa).map(e=>e.dia))].sort()}function Ka(e){let t=[],n;for(let r of e)n!==void 0&&zr(n.fim,1)===r?(n.fim=r,n.dias+=1):(n!==void 0&&t.push(n),n={inicio:r,fim:r,dias:1});return n!==void 0&&t.push(n),t}function qa(e,t){let n=Ka(e).at(-1);return n===void 0?0:n.fim===t||n.fim===zr(t,-1)?n.dias:0}function Ja(e){return Ka(e).reduce((e,t)=>Math.max(e,t.dias),0)}function Ya(e,t){let n=Array.from({length:12},()=>0),r=`${String(t).padStart(4,`0`)}-`;for(let t of e){if(!t.startsWith(r))continue;let e=Number(t.slice(5,7))-1;n[e]=(n[e]??0)+1}return n}function Xa(e){let t=0;for(let n=1;n<e.length;n+=1)t=Math.max(t,Hr(e[n-1]??``,e[n]??``)-1);return t}function Za(e,t,n){let r=e[0]!==void 0&&e[0]<t?e[0]:t;if(r>n)return 0;let i=Hr(r,n)+1,a=e.filter(e=>e>=r&&e<=n).length;return Math.round(Math.min(a,i)/i*1e4)}function Qa(e,t,n){let r=Wr(e,n),i=Math.max(1,t);return Array.from({length:i},(e,t)=>{let n=zr(r,-7*(i-1-t));return Array.from({length:7},(e,t)=>zr(n,t))})}function $a(e,t){let n=Wr(`${String(e).padStart(4,`0`)}-01-01`,t),r=`${String(e).padStart(4,`0`)}-12-31`,i=[];for(let e=n;e<=r;e=zr(e,7))i.push(Array.from({length:7},(t,n)=>zr(e,n)));return i}var eo=[`primeiro_habito`,`tres_num_dia`,`dia_completo`,`semana`,`mes`,`cem_dias`,`ano`,`marcas_365`,`de_volta`,`antes_tarde`,`ano_novo`,`pausa`,`para_depois`,`primeira_nota`,`diario_em_dia`,`cem_paginas`,`inspirado`],to={semana:7,mes:30,cem_dias:100,ano:365};function no(e){let{hoje:t,habitos:n,notas:r}=e,i=n.map(e=>Ga(e.marcas)),a=i.reduce((e,t)=>Math.max(e,Ja(t)),0),o=n.filter(e=>!e.arquivado),s=new Map;for(let e of n)s.set(e.criado,(s.get(e.criado)??0)+1);let c={primeiro_habito:n.length>0,tres_num_dia:[...s.values()].some(e=>e>=3),dia_completo:o.length>=3&&o.every(e=>e.marcas.some(e=>e.dia===t&&Wa(e))),semana:a>=to.semana,mes:a>=to.mes,cem_dias:a>=to.cem_dias,ano:a>=to.ano,marcas_365:i.some(e=>e.length>=365),de_volta:i.some(e=>Xa(e)>=21),antes_tarde:n.reduce((e,t)=>e+t.marcas.filter(e=>e.depois).length,0)>=5,ano_novo:n.some((e,t)=>e.criado.slice(5)===`01-01`&&(i[t]??[]).includes(e.criado)),pausa:n.some(e=>e.arquivado),para_depois:n.some(e=>e.marcas.length===0&&e.criado<=t&&Hr(e.criado,t)>=7),primeira_nota:r.length>=1,diario_em_dia:r.length>=10,cem_paginas:r.length>=100,inspirado:r.some(e=>e>=500)};return eo.filter(e=>c[e])}var ro={calendario:`semanas`,destacarHoje:!0,nomesDosDias:!0,numerosDosDias:!1},io=za(`habitos`),ao=za(`marcas`),oo=za(`notas`),so=za(`conquistas`),co=za(`config`);function lo(){return Ir()}function uo(e){return{dia:e.dia,vezes:e.vezes,meta:e.meta,depois:e.depois===1}}async function fo(){return(await io.todos()).sort((e,t)=>e.ordem-t.ordem||e.id-t.id)}async function po(e){let t={nome:e.nome.trim(),cor:e.cor,icone:e.icone,vezes:Math.min(99,Math.max(1,Math.trunc(e.vezes)))};if(e.id!==void 0)return await io.salvar({id:e.id,...t}),await Oo(),e.id;let n=(await fo()).reduce((e,t)=>Math.max(e,t.ordem),0)+1,r=await io.salvar({...t,ordem:n,arquivado:0,arquivado_em:``,criado_em:Date.now()});return await Oo(),r}async function mo(e){await io.excluir(e)}async function ho(e,t){await io.salvar({id:e,arquivado:+!!t,arquivado_em:t?lo():``}),await Oo()}async function go(e,t){let n=(await fo()).filter(e=>e.arquivado===0),r=n.findIndex(t=>t.id===e),i=n[r+t],a=n[r];if(a===void 0||i===void 0)return;let o=n.map(e=>e.id);o[r]=i.id,o[r+t]=a.id;for(let[e,t]of o.entries())await io.salvar({id:t,ordem:e+1})}async function _o(){return await ao.todos()}function vo(e){let t=new Map;for(let n of e){let e=t.get(n.habito_id)??[];e.push(n),t.set(n.habito_id,e)}return t}async function yo(e,t,n=!1){let r=(await _o()).find(n=>n.habito_id===e.id&&n.dia===t),i=r?.meta??e.vezes,a=Ua(r?.vezes??0,i);return a===0?r!==void 0&&await ao.excluir(r.id):r===void 0?await ao.salvar({habito_id:e.id,dia:t,vezes:a,meta:i,depois:+!!n,criado_em:Date.now()}):await ao.salvar({id:r.id,vezes:a}),await Oo(),a}async function bo(e){let t=zr(lo(),-1),n=(await _o()).find(n=>n.habito_id===e.id&&n.dia===t);return n!==void 0&&n.vezes>=n.meta?(await ao.excluir(n.id),await Oo(),!1):(n===void 0?await ao.salvar({habito_id:e.id,dia:t,vezes:e.vezes,meta:e.vezes,depois:1,criado_em:Date.now()}):await ao.salvar({id:n.id,vezes:n.meta,depois:1}),await Oo(),!0)}async function xo(){return(await oo.todos()).sort((e,t)=>(e.dia<t.dia?1:e.dia>t.dia?-1:0)||t.criado_em-e.criado_em)}async function So(e){let t=e.texto.trim();if(e.id!==void 0)return await oo.salvar({id:e.id,habito_id:e.habitoId,texto:t}),await Oo(),e.id;let n=lo(),r=qa(Ga((await _o()).filter(t=>t.habito_id===e.habitoId).map(uo)),n),i=await oo.salvar({habito_id:e.habitoId,dia:n,texto:t,sequencia:r,criado_em:Date.now()});return await Oo(),i}async function Co(e){await oo.excluir(e)}async function wo(){return await so.todos()}var To=new Set;function Eo(e){return To.add(e),()=>To.delete(e)}async function Do(e){let t=new Set((await wo()).map(e=>e.conquista)),n=e.filter(e=>!t.has(e)),r=lo();for(let e of n)await so.salvar({conquista:e,dia:r,criado_em:Date.now()});if(n.length>0)for(let e of To)e(n)}async function Oo(){let[e,t,n]=await Promise.all([fo(),_o(),xo()]),r=vo(t);await Do(no({hoje:lo(),habitos:e.map(e=>({criado:Ir(e.criado_em),arquivado:e.arquivado===1,marcas:(r.get(e.id)??[]).map(uo)})),notas:n.map(e=>e.texto.length)}))}function ko(){return Do([`prevenido`])}function Ao(e){return{id:e.id,calendario:e.calendario===`semana`?`semana`:`semanas`,destacarHoje:e.destacar_hoje===1,nomesDosDias:e.nomes_dos_dias===1,numerosDosDias:e.numeros_dos_dias===1}}async function jo(){let[e]=(await co.todos()).sort((e,t)=>e.id-t.id);return e===void 0?{...ro}:Ao(e)}async function Mo(e){let t=await jo(),n={...t,...e},r=await co.salvar({...t.id===void 0?{}:{id:t.id},calendario:n.calendario,destacar_hoje:+!!n.destacarHoje,nomes_dos_dias:+!!n.nomesDosDias,numeros_dos_dias:+!!n.numerosDosDias});return{...n,id:r}}var w=e=>e??h;function No(e){e.preventDefault(),document.querySelector(`#conteudo`)?.focus()}function Po({frases:e,marca:t,logo:n,ano:r,tema:i,atalhos:a,faixa:o}){function s(){let n=e();return m`
      <footer class="rodape">
        <kk-signature>
          <nav class="rodape__links">
            <button class="rodape__link" @click=${()=>xt(`sobre/termos`)}>${n.rodape.termos}</button>
            <button class="rodape__link" @click=${()=>xt(`sobre/privacidade`)}>
              ${n.rodape.privacidade}
            </button>
            <a class="rodape__link" href=${`mailto:${n.sobre.email}?subject=${encodeURIComponent(t)}`}>
              ${n.rodape.contato}
            </a>
          </nav>
          ${r===``?h:m`<span>${n.rodape.direitos(r)}</span>`}
        </kk-signature>
      </footer>
    `}return(t,r,c)=>{let l=e(),u=i.temaAtual()===`escuro`,d=n();return m`
      <a class="pular" href="#conteudo" @click=${No}>${l.acoes.pularParaConteudo}</a>

      <header class="barra">
        ${t.voltarPara===void 0?m`<img class="barra__logo" src=${d.src} alt="" width="30" height=${w(d.altura)} />`:m`
              <kk-icon-button
                name="arrow-left"
                label=${l.acoes.voltar}
                @click=${()=>{t.aoVoltar?.()!==!0&&xt(t.voltarPara??`home`)}}
              ></kk-icon-button>
            `}

        <h1 class="barra__titulo">${l.app.nome}</h1>

        <div class="barra__acoes">
          ${t.acoes??h}
          ${a?.()??h}
          <kk-icon-button
            name=${u?`sun`:`moon`}
            label=${l.acoes.tema}
            @click=${()=>{i.alternarTema(),c()}}
          ></kk-icon-button>
        </div>
      </header>

      ${o?.()??h}

      <main class="conteudo" id="conteudo" tabindex="-1">
        ${t.capaPropria===!0||t.titulo===l.app.nome?h:m`<h2 class="conteudo__titulo">${t.titulo}</h2>`}
        ${r}
      </main>

      ${s()}
    `}}var Fo=`#ffffff`,Io=`#0f1115`;function Lo(e){let t=()=>document.documentElement.classList.contains(`kk-theme-dark`)?`escuro`:`claro`,n=t=>{let n=t===`escuro`,r=document.documentElement.classList;r.toggle(`kk-theme-dark`,n),r.toggle(`kk-theme-light`,!n),document.querySelector(`meta[name="theme-color"]`)?.setAttribute(`content`,n?Io:Fo);try{localStorage.setItem(e,t)}catch{}};return{temaAtual:t,aplicarTema:n,alternarTema:()=>{let e=t()===`escuro`?`claro`:`escuro`;return n(e),e}}}var{temaAtual:Ro,aplicarTema:zo,alternarTema:Bo}=Lo(`habits_tema`),Vo=Po({frases:()=>C,marca:`Kobi Habits`,logo:()=>({src:`./icons/kobi-habits.svg`}),ano:{projetos:{loja:{versao:`2.0.18`,build:`2026-12-12T22:19:24.728Z`},bioma:{versao:`2.0.0`,build:`2026-12-13T18:24:34.208Z`},admin:{versao:`2.0.23`,build:`2026-12-13T18:24:34.208Z`},note:{versao:`2.0.13`,build:`2026-12-12T21:57:31.053Z`},ui:{versao:`2.0.50`,build:`2026-12-13T16:02:05.649Z`},dev:{versao:`2.0.39`,build:`2026-12-13T18:17:02.884Z`},corretor:{versao:`2.0.14`,build:`2026-12-12T22:01:28.980Z`},gota:{versao:`0.1.11`,build:`2026-12-12T22:01:48.139Z`},jogos:{versao:`2.0.16`,build:`2026-12-12T22:02:07.983Z`},habits:{versao:`0.1.3`,build:`2026-12-13T16:07:24.008Z`},org:{versao:`2.0.12`,build:`2026-12-12T22:01:00.121Z`},vendas:{versao:`2.0.15`,build:`2026-12-12T22:02:59.320Z`},sql:{versao:`3.54.1`,build:`2026-12-11T19:31:41.408Z`}},componentesUi:101,pacotes:[{nome:`@kobi/admin`,versao:`2.0.23`,caminho:`apps/admin`},{nome:`@kobi/corretor`,versao:`2.0.14`,caminho:`apps/corretor`},{nome:`kobi-dev`,versao:`2.0.39`,caminho:`apps/dev`},{nome:`@kobi/gota`,versao:`0.1.11`,caminho:`apps/gota`},{nome:`@kobi/habits`,versao:`0.1.3`,caminho:`apps/habits`},{nome:`@kobi/jogos`,versao:`2.0.16`,caminho:`apps/jogos`},{nome:`@kobi/kobigo`,versao:`2.0.18`,caminho:`apps/kobigo`},{nome:`@kobi/note`,versao:`2.0.13`,caminho:`apps/note`},{nome:`@kobi/org`,versao:`2.0.12`,caminho:`apps/org`},{nome:`@kobi/vendas`,versao:`2.0.15`,caminho:`apps/vendas`},{nome:`@bioma/dicionario`,versao:`2.0.0`,caminho:`packages/dicionario`},{nome:`@kobi/idiomas`,versao:`2.0.0`,caminho:`packages/idiomas`},{nome:`@kobi/kit`,versao:`2.0.50`,caminho:`packages/kit`},{nome:`@bioma/sabores`,versao:`2.0.0`,caminho:`packages/sabores`},{nome:`@bioma/sql`,versao:`3.54.1`,caminho:`packages/sql`},{nome:`@bioma/validacao`,versao:`2.0.0`,caminho:`packages/validacao`},{nome:`@bioma/wasm`,versao:`2.0.0`,caminho:`packages/wasm`}],sementes:{not_anotacao_modelos:7,not_calendario_tipos:6,not_categorias_financeiro:17,not_conexoes_grupos:39,not_criacao_modulos:63,not_cronologia_eventos:645,not_estoque_alimentos:32,not_faq:63,not_guias:15,not_imite_cartoes:89,not_itens_checklist:96,not_kits_checklist:6,not_perguntas:1337,not_personagens:122,not_poesias:261,not_principios:112,not_receitas:4},codigo:{loja:{arquivos:940,linhas:150740,testes:61},admin:{arquivos:86,linhas:25812,testes:12},note:{arquivos:291,linhas:86004,testes:38},org:{arquivos:106,linhas:27452,testes:27},corretor:{arquivos:66,linhas:16965,testes:7},gota:{arquivos:73,linhas:14643,testes:8},vendas:{arquivos:16,linhas:1624,testes:1},jogos:{arquivos:99,linhas:13023,testes:16},habits:{arquivos:54,linhas:5569,testes:5},dev:{arquivos:44,linhas:13069,testes:20},ui:{arquivos:458,linhas:71400,testes:124},bioma:{arquivos:167,linhas:52252,testes:77}},atividade:{loja:[0,0,0,0,0,0,71,80,79,72,9,23],admin:[22,25,27,17,17,13,17,13,10,31,16,22],note:[33,28,54,22,6,4,9,7,4,42,12,22],org:[0,0,74,8,1,2,8,8,4,47,8,30],corretor:[0,0,0,0,0,0,0,0,18,44,6,31],gota:[0,0,0,0,0,0,0,0,0,14,19,29],vendas:[0,0,0,0,0,5,11,9,7,20,8,14],jogos:[0,0,0,0,0,0,0,0,0,0,0,44],habits:[0,0,0,0,0,0,0,0,0,0,0,4],dev:[11,18,18,17,22,22,33,24,21,44,14,27],ui:[15,17,36,11,7,4,16,20,12,52,8,32],bioma:[19,22,53,17,29,16,34,31,41,90,30,59]}}.projetos.habits?.build.slice(0,4)??``,tema:{temaAtual:Ro,alternarTema:Bo}});function Ho(){return[...Hi.flatMap(e=>{let t=Ki(e);return t===void 0?[]:[{id:e,icone:t.icone,rotulo:t.rotulo}]}),{id:`home`,icone:`layout-grid`,rotulo:C.modulos.mais}]}function Uo(e){let t=Hi.includes(e)?e:`home`;return rr`
    <nav class="abas" aria-label=${C.abas.rotulo}>
      ${Ho().map(e=>rr`
          <button
            class="abas__aba"
            data-aba=${e.id}
            aria-current=${e.id===t?`page`:`false`}
            @click=${()=>xt(e.id)}
          >
            <kk-icon class="abas__icone" name=${e.icone}></kk-icon>
            <span class="abas__rotulo">${e.rotulo}</span>
          </button>
        `)}
    </nav>
  `}function Wo(e,t,n,r){return rr`${Vo(e,t,n)}${Uo(r)}`}function Go(e,t){return e.filter(e=>!t.has(e.id))}function Ko({chave:e,recursos:t,textoDe:n,frases:r}){let i=!1;function a(){try{let t=JSON.parse(localStorage.getItem(e)??`[]`);return new Set(Array.isArray(t)?t.filter(e=>typeof e==`string`):[])}catch{return new Set}}function o(n){try{localStorage.setItem(e,JSON.stringify(t.map(e=>e.id).filter(e=>n.has(e))))}catch{}}function s(e,t,n){return m`
      <li class="novidades__recurso">
        <strong>${t.titulo}</strong>
        <p>${t.texto}</p>
        ${e.rota===void 0?h:m`
              <kk-button size="small" @click=${()=>n(e.rota)}>
                ${r().abrir}
                <kk-icon slot="suffix" name="arrow-right"></kk-icon>
              </kk-button>
            `}
      </li>
    `}async function c(){if(i)return!0;let e=Go(t,a()).filter(({id:e})=>n(e)!==void 0);if(e.length===0||document.querySelector(`kk-dialog[open]`)!==null)return!1;i=!0;try{let t=await Yt(r().titulo,void 0,t=>m`
          <ul class="novidades__lista">
            ${e.map(e=>{let r=n(e.id);return r===void 0?h:s(e,r,t)})}
          </ul>
          <kk-button slot="footer" variant="primary" @click=${()=>t(void 0)}>
            ${r().entendi}
          </kk-button>
        `,{classe:`novidades__dialogo`});o(new Set([...a(),...e.map(({id:e})=>e)])),t!==void 0&&xt(t)}finally{i=!1}return!0}return{mostrarNovidades:c,darTudoComoVistoNaInstalacao:()=>o(new Set(t.map(({id:e})=>e)))}}var{mostrarNovidades:qo,darTudoComoVistoNaInstalacao:Jo}=Ko({chave:`habits_novidades_vistas`,recursos:[],textoDe:e=>C.recursos[e],frases:()=>C.novidades});function Yo(e){return m`
    <button
      class="tile"
      style="--cor: ${e.cor}"
      data-modulo-tile=${e.modulo??h}
      data-acao-tile=${e.acao??h}
      ?data-em-breve=${e.selo!==void 0}
      ?disabled=${e.ocupado===!0}
      @click=${()=>e.aoTocar()}
    >
      <kk-icon class="tile__icone" name=${e.icone}></kk-icon>
      <span class="tile__rotulo">${e.rotulo}</span>
      ${e.selo===void 0?h:m`<span class="tile__selo">${e.selo}</span>`}
      ${e.resumo===void 0?h:m`<span class="tile__resumo">${e.resumo}</span>`}
    </button>
  `}function Xo(e,{selo:t,resumo:n}={}){return Yo({cor:e.cor,icone:e.icone,rotulo:e.rotulo,resumo:n,selo:t,modulo:e.id,aoTocar:()=>xt(e.id)})}function Zo(e,t){return m`
    ${t?h:m`<hr class="divisor" />`}
    ${e===void 0?h:m`<h2 class="secao">${e}</h2>`}
  `}function Qo(e,t){return m`${e.map((e,n)=>{let r=e.itens.map(t).filter(e=>e!==h);return r.length===0?h:m`
      ${Zo(e.titulo,n===0)}
      <div class="tiles">${r}</div>
    `})}`}function $o(){return Qo(Wi,e=>{let t=Ki(e.id);return t===void 0?S:Xo(t,{selo:Yi(t.id)?void 0:C.emBreve.titulo})})}async function es({acoes:e,armazenamento:t},n){if(await Xt(e,{titulo:t.apagarTudoTitulo,texto:t.apagarTudoTexto,rotuloConfirmar:t.apagarTudoConfirmar,variante:`danger`})){try{await n()}catch{Qi(t.apagarTudoFalhou,`warning`);return}location.reload()}}function ts(){return es(C,Ha)}var ns=[100,115,130,150],rs={texto:100,movimento:!1,contraste:!1,foco:!1,alvos:!1,espacamento:!1,sublinhar:!1},is=`kk-a11y-`;function as(e){let t=[];for(let[n,r]of Object.entries(e))r===!0?t.push(`${is}${n}`):typeof r==`number`&&r!==100&&t.push(`kk-a11y-${n}-${r}`);return t}function os(e,t){let n=null;try{n=JSON.parse(localStorage.getItem(e)??`null`)}catch{}if(typeof n!=`object`||!n)return t;let r=n,i={...t};for(let[e,n]of Object.entries(t)){let t=r[e];typeof n==`boolean`&&typeof t==`boolean`&&(i[e]=t),typeof n==`number`&&ns.includes(t)&&(i[e]=t)}return i}function ss(e,t=document.documentElement){for(let e of[...t.classList])e.startsWith(`kk-a11y-`)&&t.classList.remove(e);t.classList.add(...as(e))}function cs(e,t){ss(t);try{localStorage.setItem(e,JSON.stringify(t))}catch{}}var ls={...rs,vibrar:!1};function us(){return typeof navigator<`u`&&typeof navigator.vibrate==`function`}function ds(e){let t=()=>os(e,ls);return{lerAcessibilidade:t,aplicarAcessibilidade:e=>ss(e),mudarAcessibilidade:n=>{let r={...t(),...n};return cs(e,r),r},vibrar:e=>{!us()||!t().vibrar||navigator.vibrate(e)}}}var fs=ds(`habits_acessibilidade`),{vibrar:ps}=fs;function ms(e,t=`success`){Qi(e,t,ps)}var{primeiraAbertura:hs,desbloquear:gs,reverBoasVindas:_s,trocarASenha:vs}=nn({frases:()=>C,cofre:va,passos:[{id:`bemVindo`,icone:`calendar-check`,cor:`#c026d3`},{id:`marcar`,icone:`flame`,cor:`#b07614`},{id:`diario`,icone:`notebook`,cor:`#5650e8`},{id:`privado`,icone:`shield-lock`,cor:`#dc3545`},{id:`acessibilidade`,icone:`accessible`,cor:`#0d6efd`}],logo:`./icons/kobi-habits.svg`,cor:`#c026d3`,chave:`habits_boasvindas`,rotaDaAcessibilidade:`ajustes/acessibilidade`,apagarTudo:ts,notificar:ms}),ys={calendario:[`semanas`,`semana`],conquista:[`primeiro_habito`,`tres_num_dia`,`dia_completo`,`semana`,`mes`,`cem_dias`,`ano`,`marcas_365`,`de_volta`,`antes_tarde`,`ano_novo`,`pausa`,`para_depois`,`primeira_nota`,`diario_em_dia`,`cem_paginas`,`inspirado`,`prevenido`],cor:[`laranja`,`vermelho`,`rosa`,`roxo`,`anil`,`azul`,`ciano`,`verde`,`oliva`,`ambar`,`marrom`,`grafite`],icone:`star.run.walk.bike.barbell.stretching.yoga.swimming.book.pencil.school.language.music.brush.droplet.apple.salad.pill.dental.bed.sun.heart.plant.home.wallet.device_mobile_off.smoking_no.bottle_off.coffee_off.mood_smile`.split(`.`)},bs={calendario:{semanas:`As últimas semanas`,semana:`Só a última semana`},conquista:{primeiro_habito:`Primeiro passo`,tres_num_dia:`Mãos à obra`,dia_completo:`Dia completo`,semana:`Uma semana`,mes:`Um mês`,cem_dias:`Cem dias`,ano:`Um ano inteiro`,marcas_365:`365 marcas`,de_volta:`De volta`,antes_tarde:`Antes tarde`,ano_novo:`Ano novo, hábito novo`,pausa:`Uma pausa`,para_depois:`Fica para depois`,primeira_nota:`Primeira página`,diario_em_dia:`Diário em dia`,cem_paginas:`Cem páginas`,inspirado:`Inspirado`,prevenido:`Prevenido`},cor:{laranja:`Laranja`,vermelho:`Vermelho`,rosa:`Rosa`,roxo:`Roxo`,anil:`Anil`,azul:`Azul`,ciano:`Ciano`,verde:`Verde`,oliva:`Oliva`,ambar:`Âmbar`,marrom:`Marrom`,grafite:`Grafite`},icone:{star:`Estrela`,run:`Correr`,walk:`Caminhar`,bike:`Pedalar`,barbell:`Musculação`,stretching:`Alongar`,yoga:`Ioga`,swimming:`Nadar`,book:`Ler`,pencil:`Escrever`,school:`Estudar`,language:`Idioma`,music:`Música`,brush:`Desenhar`,droplet:`Beber água`,apple:`Fruta`,salad:`Comer bem`,pill:`Remédio`,dental:`Dentes`,bed:`Dormir cedo`,sun:`Acordar cedo`,heart:`Cuidar de si`,plant:`Plantas`,home:`Casa em ordem`,wallet:`Guardar dinheiro`,device_mobile_off:`Menos celular`,smoking_no:`Sem cigarro`,bottle_off:`Sem álcool`,coffee_off:`Menos café`,mood_smile:`Bom humor`}};function xs(e,t){return bs[e][t]??t}function Ss(e){return ys[e].map(t=>rr`<kk-option value=${t}>${xs(e,t)}</kk-option>`)}function Cs(e,t){return ys[e].includes(t)?t:void 0}var ws={$code:`pt`,$name:`Português (Brasil)`,$dir:`ltr`,aboutAllRightsReserved:`Todos os direitos reservados.`,aboutContact:`Contato:`,aboutDocuments:`Documentos`,aboutSeeAlso:`Veja também`,aboutVersion:e=>`Vers\xE3o ${e}`,actions:`Ações`,browseFiles:`Escolher arquivos`,calendar:`Calendário`,calendarChooseMonth:`Escolher o mês`,calendarChooseYear:`Escolher o ano`,calendarCollapse:`Mostrar só a semana`,calendarExpand:`Mostrar o mês inteiro`,calendarNextMonth:`Próximo mês`,calendarNextWeek:`Próxima semana`,calendarNextYear:`Próximo ano`,calendarNextYears:`Próximos anos`,calendarPreviousMonth:`Mês anterior`,calendarPreviousWeek:`Semana anterior`,calendarPreviousYear:`Ano anterior`,calendarPreviousYears:`Anos anteriores`,calendarRangeDays:e=>e===1?`1 dia`:`${e} dias`,calendarRangeIncomplete:`Escolha o fim do período.`,calendarTime:`Hora`,calendarWeek:`Semana`,calendarWeekNumber:e=>`Semana ${e}`,cancel:`Cancelar`,carousel:`Carrossel`,clearEntry:`Limpar entrada`,clearFilters:`Limpar filtros`,clearSignature:`Limpar assinatura`,close:`Fechar`,copied:`Copiado`,copy:`Copiar`,currentValue:`Valor atual`,deleteItem:`Excluir registro`,dropFiles:`Solte os arquivos aqui`,editItem:`Editar registro`,editorAlignCenter:`Centralizar`,editorAlignJustify:`Justificar`,editorAlignLeft:`Alinhar à esquerda`,editorAlignRight:`Alinhar à direita`,editorArea:`Área de edição`,editorBackgroundColor:`Cor de fundo`,editorBlockType:`Tipo de bloco`,editorBold:`Negrito`,editorBulletList:`Lista`,editorClearFormat:`Limpar formatação`,editorColorBlue:`Azul`,editorColorBrown:`Marrom`,editorColorCyan:`Ciano`,editorColorDefault:`Padrão`,editorColorGray:`Cinza`,editorColorGreen:`Verde`,editorColorLime:`Limão`,editorColorOrange:`Laranja`,editorColorPewter:`Estanho`,editorColorPink:`Rosa`,editorColorRed:`Vermelho`,editorColorTeal:`Azul-petróleo`,editorColorViolet:`Violeta`,editorColorYellow:`Amarelo`,editorFootnote:`Dica`,editorFootnotePlaceholder:`Texto da nota`,editorFootnoteText:`O texto aparece no rodapé, numerado na leitura.`,editorHeading1:`Título 1`,editorHeading2:`Título 2`,editorHeading3:`Título 3`,editorHeading4:`Título 4`,editorHighlight:`Destaque`,editorHorizontalRule:`Linha horizontal`,editorImage:`Imagem`,editorInsert:`Inserir`,editorItalic:`Itálico`,editorLineBreak:`Quebra de linha`,editorLink:`Link`,editorLinkText:`Endereço do link.`,editorNoColor:`Sem cor`,editorNumberedList:`Lista numerada`,editorParagraph:`Parágrafo`,editorParagraphBordered:`Emoldurado`,editorParagraphColumns:`Duas colunas`,editorParagraphDropCap:`Capitular`,editorParagraphEpigraph:`Epígrafe`,editorParagraphEpigraphSubtitle:`Subtítulo da epígrafe`,editorParagraphFinePrint:`Letra miúda`,editorParagraphFootnotes:`Nota de rodapé`,editorParagraphIndented:`Recuado`,editorParagraphSmallCaps:`Versaletes`,editorParagraphSmallCapsSubtitle:`Subtítulo dos versaletes`,editorParagraphSpaced:`Espaçado`,editorParagraphStyle:`Estilo de parágrafo`,editorPoetry:`Bloco de poesia`,editorPoetryDedication:`Dedicatória`,editorPoetryRefrain:`Refrão`,editorPoetryScripture:`Escritura`,editorPoetrySource:`Fonte`,editorPoetryTheme:`Texto tema`,editorPoetryVerse:`Verso`,editorQuote:`Citação`,editorRedo:`Refazer`,editorSource:`Código-fonte`,editorStrikethrough:`Tachado`,editorTable:`Tabela`,editorTableColumnAfter:`Inserir coluna à direita`,editorTableColumnBefore:`Inserir coluna à esquerda`,editorTableColumnDelete:`Excluir coluna`,editorTableDelete:`Excluir tabela`,editorTableHeader:`Linha de cabeçalho`,editorTableRowAbove:`Inserir linha acima`,editorTableRowBelow:`Inserir linha abaixo`,editorTableRowDelete:`Excluir linha`,editorTableSize:`Tamanho da tabela`,editorTextColor:`Cor do texto`,editorToolbar:`Barra de formatação`,editorTypoDoubleQuotes:`Aspas duplas`,editorTypoEmDash:`Travessão`,editorTypoEnDash:`Meia-risca`,editorTypography:`Tipografia`,editorTypoNbsp:`Espaço inseparável`,editorTypoSingleQuotes:`Aspas simples`,editorUnderline:`Sublinhado`,editorUndo:`Desfazer`,error:`Erro`,finish:`Concluir`,firstPage:`Primeira página`,ganttToday:`Hoje`,goToSlide:(e,t)=>`V\xE1 para o slide ${e} de ${t}`,hidePassword:`Esconder a senha`,alpha:`Alfa`,hsv:`HSV`,hue:`Matiz`,lastPage:`Última página`,loading:`Carregando`,menu:`Menu`,newItem:`Novo registro`,next:`Avançar`,nextPage:`Próxima página`,nextSlide:`Próximo slide`,no:`Não`,noResults:`Nenhum resultado encontrado`,nothingHere:`Nada por aqui.`,numOptionsSelected:e=>e===0?`Nenhuma opção selecionada`:e===1?`1 opção selecionada`:`${e} op\xE7\xF5es selecionadas`,occupancyFree:`Livres`,occupancyFreeCount:(e,t)=>`${e} de ${t} livres`,occupancyNights:e=>e===1?`1 noite`:`${e} noites`,occupancyToday:`Hoje`,otpCode:`Código de verificação`,otpIncomplete:e=>`Preencha as ${e} casas do c\xF3digo.`,page:e=>`P\xE1gina ${e}`,pagination:`Paginação`,passwordFair:`Razoável`,passwordGood:`Boa`,passwordStrength:`Força da senha`,passwordStrong:`Forte`,passwordWeak:`Fraca`,more:`Mais`,expandAll:`Expandir tudo`,collapseAll:`Recolher tudo`,columns:`Colunas`,exportCsv:`Exportar CSV`,statusOnline:`Online`,statusAway:`Ausente`,statusBusy:`Ocupado`,statusOffline:`Offline`,stepWithError:`etapa com erro`,previous:`Voltar`,previousPage:`Página anterior`,previousSlide:`Slide anterior`,progress:`Progresso`,remove:`Remover`,resize:`Mudar o tamanho`,resultsPerPage:`Registros por página`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} de ${e})`,save:`Salvar`,search:`Pesquisar`,signaturePad:`Assine aqui`,scrollToEnd:`Rolar até o final`,scrollToStart:`Rolar até o início`,selectAColorFromTheScreen:`Selecionar uma cor da tela`,filterColumn:e=>`Filtrar ${e}`,resizeColumn:e=>`Largura da coluna ${e}`,kanbanSelected:e=>e===0?`Nenhum cartão selecionado`:e===1?`1 cartão selecionado`:`${e} cart\xF5es selecionados`,selectAll:`Selecionar tudo`,selectRow:`Selecionar a linha`,showingResults:(e,t,n)=>`Mostrando ${e}\u2013${t} de ${n}`,showPassword:`Mostrar senha`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Recolher: ${e}`,kanbanExpand:e=>`Abrir: ${e}`,kanbanNowhere:e=>`${e} n\xE3o tem para onde ir.`,kanbanChecklist:(e,t)=>`Checklist: ${e} de ${t} itens feitos`,kanbanPriorityHigh:`Alta`,kanbanPriorityLow:`Baixa`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgente`,sortableCanceled:e=>`${e} voltou para onde estava.`,sortableDropped:(e,t,n,r)=>`${e} solto na posi\xE7\xE3o ${t} de ${n}${r?` em ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} pego, na posi\xE7\xE3o ${t} de ${n}. Use as setas para mover, Espa\xE7o para soltar e Esc para cancelar.`,sortableMoved:(e,t,n)=>`Posi\xE7\xE3o ${e} de ${t}${n?` em ${n}`:``}.`,sortablePicked:e=>`${e} escolhido. Toque no destino.`,sparklineSummary:(e,t,n)=>`m\xEDnimo ${e}, m\xE1ximo ${t}, \xFAltimo ${n}`,sparklineTristate:(e,t,n)=>`${e} acima, ${t} abaixo, ${n} no zero`,sortAscending:`Ordenar em ordem crescente`,sortClear:`Remover ordenação`,sortDescending:`Ordenar em ordem decrescente`,stepCompleted:`concluída`,stepNum:(e,t)=>`Etapa ${e} de ${t}`,toggleColorFormat:`Trocar o formato de cor`,typeAndEnter:`Digite e aperte Enter.`,useTyped:e=>`Usar \u201C${e}\u201D`,valueMissing:`Preencha este campo.`,yes:`Sim`},Ts={$code:`en`,$name:`English`,$dir:`ltr`,aboutAllRightsReserved:`All rights reserved.`,aboutContact:`Contact:`,aboutDocuments:`Documents`,aboutSeeAlso:`See also`,aboutVersion:e=>`Version ${e}`,actions:`Actions`,alpha:`Alpha`,browseFiles:`Browse files`,calendar:`Calendar`,calendarChooseMonth:`Choose the month`,calendarChooseYear:`Choose the year`,calendarCollapse:`Show only the week`,calendarExpand:`Show the whole month`,calendarNextMonth:`Next month`,calendarNextWeek:`Next week`,calendarNextYear:`Next year`,calendarNextYears:`Next years`,calendarPreviousMonth:`Previous month`,calendarPreviousWeek:`Previous week`,calendarPreviousYear:`Previous year`,calendarPreviousYears:`Previous years`,calendarRangeDays:e=>e===1?`1 day`:`${e} days`,calendarRangeIncomplete:`Choose the end of the range.`,calendarTime:`Time`,calendarWeek:`Week`,calendarWeekNumber:e=>`Week ${e}`,cancel:`Cancel`,carousel:`Carousel`,clearEntry:`Clear entry`,clearFilters:`Clear filters`,clearSignature:`Clear signature`,close:`Close`,copied:`Copied`,copy:`Copy`,currentValue:`Current value`,deleteItem:`Delete item`,dropFiles:`Drop files here`,editItem:`Edit item`,editorAlignCenter:`Align center`,editorAlignJustify:`Justify`,editorAlignLeft:`Align left`,editorAlignRight:`Align right`,editorArea:`Editing area`,editorBackgroundColor:`Background color`,editorBlockType:`Block type`,editorBold:`Bold`,editorBulletList:`Bulleted list`,editorClearFormat:`Clear formatting`,editorColorBlue:`Blue`,editorColorBrown:`Brown`,editorColorCyan:`Cyan`,editorColorDefault:`Default`,editorColorGray:`Gray`,editorColorGreen:`Green`,editorColorLime:`Lime`,editorColorOrange:`Orange`,editorColorPewter:`Pewter`,editorColorPink:`Pink`,editorColorRed:`Red`,editorColorTeal:`Teal`,editorColorViolet:`Violet`,editorColorYellow:`Yellow`,editorFootnote:`Footnote`,editorFootnotePlaceholder:`Note text`,editorFootnoteText:`The text appears at the foot of the page, numbered when read.`,editorHeading1:`Heading 1`,editorHeading2:`Heading 2`,editorHeading3:`Heading 3`,editorHeading4:`Heading 4`,editorHighlight:`Highlight`,editorHorizontalRule:`Horizontal rule`,editorImage:`Image`,editorInsert:`Insert`,editorItalic:`Italic`,editorLineBreak:`Line break`,editorLink:`Link`,editorLinkText:`Link address.`,editorNoColor:`No color`,editorNumberedList:`Numbered list`,editorParagraph:`Paragraph`,editorParagraphBordered:`Bordered`,editorParagraphColumns:`Two columns`,editorParagraphDropCap:`Drop cap`,editorParagraphEpigraph:`Epigraph`,editorParagraphEpigraphSubtitle:`Epigraph subtitle`,editorParagraphFinePrint:`Fine print`,editorParagraphFootnotes:`Footnotes`,editorParagraphIndented:`Indented`,editorParagraphSmallCaps:`Small caps`,editorParagraphSmallCapsSubtitle:`Small caps subtitle`,editorParagraphSpaced:`Spaced`,editorParagraphStyle:`Paragraph style`,editorPoetry:`Poetry block`,editorPoetryDedication:`Dedication`,editorPoetryRefrain:`Refrain`,editorPoetryScripture:`Scripture`,editorPoetrySource:`Source`,editorPoetryTheme:`Theme text`,editorPoetryVerse:`Verse`,editorQuote:`Quote`,editorRedo:`Redo`,editorSource:`Source code`,editorStrikethrough:`Strikethrough`,editorTable:`Table`,editorTableColumnAfter:`Insert column right`,editorTableColumnBefore:`Insert column left`,editorTableColumnDelete:`Delete column`,editorTableDelete:`Delete table`,editorTableHeader:`Header row`,editorTableRowAbove:`Insert row above`,editorTableRowBelow:`Insert row below`,editorTableRowDelete:`Delete row`,editorTableSize:`Table size`,editorTextColor:`Text color`,editorToolbar:`Formatting toolbar`,editorTypoDoubleQuotes:`Double quotes`,editorTypoEmDash:`Em dash`,editorTypoEnDash:`En dash`,editorTypography:`Typography`,editorTypoNbsp:`Non-breaking space`,editorTypoSingleQuotes:`Single quotes`,editorUnderline:`Underline`,editorUndo:`Undo`,error:`Error`,finish:`Finish`,firstPage:`First page`,ganttToday:`Today`,goToSlide:(e,t)=>`Go to slide ${e} of ${t}`,hidePassword:`Hide password`,hsv:`HSV`,hue:`Hue`,lastPage:`Last page`,loading:`Loading`,menu:`Menu`,newItem:`New item`,next:`Next`,nextPage:`Next page`,nextSlide:`Next slide`,no:`No`,noResults:`No results found`,nothingHere:`Nothing here.`,numOptionsSelected:e=>e===0?`No options selected`:e===1?`1 option selected`:`${e} options selected`,occupancyFree:`Available`,occupancyFreeCount:(e,t)=>`${e} of ${t} available`,occupancyNights:e=>e===1?`1 night`:`${e} nights`,occupancyToday:`Today`,otpCode:`Verification code`,otpIncomplete:e=>`Fill in all ${e} characters of the code.`,page:e=>`Page ${e}`,pagination:`Pagination`,passwordFair:`Fair`,passwordGood:`Good`,passwordStrength:`Password strength`,passwordStrong:`Strong`,passwordWeak:`Weak`,more:`More`,expandAll:`Expand all`,collapseAll:`Collapse all`,columns:`Columns`,exportCsv:`Export CSV`,statusOnline:`Online`,statusAway:`Away`,statusBusy:`Busy`,statusOffline:`Offline`,stepWithError:`step with an error`,previous:`Previous`,previousPage:`Previous page`,previousSlide:`Previous slide`,progress:`Progress`,remove:`Remove`,resize:`Resize`,resultsPerPage:`Results per page`,sankeyLink:(e,t,n,r)=>`${e} \u2192 ${t}: ${n} (${r} of ${e})`,save:`Save`,search:`Search`,signaturePad:`Sign here`,scrollToEnd:`Scroll to end`,scrollToStart:`Scroll to start`,selectAColorFromTheScreen:`Select a color from the screen`,filterColumn:e=>`Filter ${e}`,resizeColumn:e=>`Resize column ${e}`,kanbanSelected:e=>e===0?`No cards selected`:e===1?`1 card selected`:`${e} cards selected`,selectAll:`Select all`,selectRow:`Select row`,showingResults:(e,t,n)=>`Showing ${e}\u2013${t} of ${n}`,showPassword:`Show password`,slideNum:e=>`Slide ${e}`,kanbanCollapse:e=>`Collapse: ${e}`,kanbanExpand:e=>`Expand: ${e}`,kanbanNowhere:e=>`${e} has nowhere to go.`,kanbanChecklist:(e,t)=>`Checklist: ${e} of ${t} items done`,kanbanPriorityHigh:`High`,kanbanPriorityLow:`Low`,kanbanPriorityNormal:`Normal`,kanbanPriorityUrgent:`Urgent`,sortableCanceled:e=>`${e} is back where it was.`,sortableDropped:(e,t,n,r)=>`${e} dropped at position ${t} of ${n}${r?` in ${r}`:``}.`,sortableGrabbed:(e,t,n)=>`${e} grabbed, at position ${t} of ${n}. Use the arrow keys to move, Space to drop and Escape to cancel.`,sortableMoved:(e,t,n)=>`Position ${e} of ${t}${n?` in ${n}`:``}.`,sortablePicked:e=>`${e} picked. Tap the destination.`,sparklineSummary:(e,t,n)=>`minimum ${e}, maximum ${t}, last ${n}`,sparklineTristate:(e,t,n)=>`${e} up, ${t} down, ${n} even`,sortAscending:`Sort ascending`,sortClear:`Clear sorting`,sortDescending:`Sort descending`,stepCompleted:`completed`,stepNum:(e,t)=>`Step ${e} of ${t}`,toggleColorFormat:`Toggle color format`,typeAndEnter:`Type and press Enter.`,useTyped:e=>`Use \u201C${e}\u201D`,valueMissing:`Please fill out this field.`,yes:`Yes`};function Es(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getMonth()+1).padStart(2,`0`),r=String(t.getDate()).padStart(2,`0`);return`${t.getFullYear()}-${n}-${r}`}function Ds(e=new Date){let t=e instanceof Date?e:new Date(e),n=String(t.getHours()).padStart(2,`0`),r=String(t.getMinutes()).padStart(2,`0`);return`${Es(t)}T${n}:${r}`}function Os(e=new Date){return Es(e).slice(0,7)}function ks(e,t){let[n=0,r=1,i=1]=e.split(`-`).map(Number);return Es(new Date(n,r-1,i+t))}function As(e,t){return new Date(e,t,0).getDate()}function js(e,t){let[n=0,r=1]=e.split(`-`).map(Number),i=Math.min(Math.max(1,Math.trunc(t)),As(n,r));return`${e}-${String(i).padStart(2,`0`)}`}var Ms=/[̀-ͯ]/g;function Ns(e){return e.normalize(`NFD`).replace(Ms,``)}function Ps(e){return Ns(e).toLowerCase().trim()}function Fs(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return new Date(t,n-1,r).getDay()}function Is(e,t){return ks(e,-((Fs(e)-t+7)%7))}function Ls(e,t){let n=Is(e,t);return Array.from({length:7},(e,t)=>ks(n,t))}var Rs=1;function zs(e,t){let n=Es(t);if(e===`dia`)return{de:n,ate:n};if(e===`semana`||e===`agenda`){let e=Ls(n,Rs);return{de:e[0]??n,ate:e[6]??n}}if(e===`mes`){let e=Os(t);return{de:`${e}-01`,ate:js(e,31)}}let r=t.getFullYear();return{de:`${r}-01-01`,ate:`${r}-12-31`}}var Bs=[`pt-BR`,`en`,`es-ES`];function Vs(e){let[t=``,...n]=e.trim().replaceAll(`_`,`-`).split(`-`),r=``,i=``;for(let e of n){if(e.length===1)break;r===``&&i===``&&/^[a-z]{4}$/i.test(e)?r=e[0]?.toUpperCase()+e.slice(1).toLowerCase():i===``&&/^([a-z]{2}|\d{3})$/i.test(e)&&(i=e.toUpperCase())}return{lingua:t.toLowerCase(),escrita:r,regiao:i}}function Hs(e){let t=e.trim().replaceAll(`_`,`-`).toLowerCase(),n=Bs.find(e=>e.toLowerCase()===t);if(n!==void 0)return n;let{lingua:r}=Vs(e);return Bs.find(e=>e.split(`-`)[0]===r)??`en`}new Set(`AG AS BD BR BS BT BW BZ CA CO DM DO ET GT GU HK HN ID IL IN JM JP KE KH KR LA MH MM MO MT MX MZ NI NP PA PE PH PK PR PT PY SA SG SV TH TT TW UM US VE VI WS YE ZA ZW`.split(` `)),new Set(`AE AF BH DJ DZ EG IQ IR JO KW LY OM QA SD SY`.split(` `)),{...Object.fromEntries(`BH DZ EG IL IQ JO KW LY OM QA SA SD SY YE`.split(` `).map(e=>[e,[5,6]]))};var Us={decimal:`,`,milhar:`.`};function Ws(e,t,n,r){if(!Number.isFinite(e))return String(e);let i=e<0,a=Math.abs(e),o=Math.round(+`${a}e${n}`),s=Number.isFinite(o)?String(o).padStart(n+1,`0`):a.toFixed(n).replace(`.`,``),c=n===0?s:s.slice(0,-n),l=n===0?``:s.slice(-n);for(;l.length>t&&l.endsWith(`0`);)l=l.slice(0,-1);let u=c.length<(r.agrupamentoMinimo??4)?c:c.replace(/\B(?=(\d{3})+(?!\d))/g,r.milhar),d=l===``?u:`${u}${r.decimal}${l}`;return i&&/[1-9]/.test(d)?`-${d}`:d}var Gs=[`B`,`KB`,`MB`,`GB`,`TB`];function Ks(e,t=Us){if(!(e>0))return`0 B`;let n=Math.min(Math.floor(Math.log(e)/Math.log(1024)),Gs.length-1),r=n===0?0:1;return`${Ws(e/1024**n,r,r,t)} ${Gs[n]}`}var qs=`\xA0`;function Js(e,t){return e.startsWith(`-`)?`-${t}${e.slice(1)}`:t+e}function Ys(e,t){return`${e}${qs}${t}`}var Xs=(e,t)=>`${String(e).padStart(2,`0`)}:${t}`,Zs=(e,t)=>`${e}:${t}`,Qs=e=>e%12||12,$s=(e,t)=>(n,r)=>`${Qs(n)}:${r}${qs}${n<12?e:t}`,ec=(e,t,n=``)=>e===void 0?``:`${t}${e}${n}`,tc={"pt-BR":{pontuacao:{decimal:`,`,milhar:`.`},porcento:e=>`${e}%`,moeda:{simbolo:`R$`,depois:!1,casas:2,escrever:(e,t)=>`${t} ${e}`},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Xs,entreDataEHora:`, `,hora12:$s(`AM`,`PM`),hora24:Xs,iniciais:`STQQSSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`janeiro`,`fevereiro`,`março`,`abril`,`maio`,`junho`,`julho`,`agosto`,`setembro`,`outubro`,`novembro`,`dezembro`],mesesCurtos:[`jan.`,`fev.`,`mar.`,`abr.`,`mai.`,`jun.`,`jul.`,`ago.`,`set.`,`out.`,`nov.`,`dez.`],diasDaSemana:[`segunda-feira`,`terça-feira`,`quarta-feira`,`quinta-feira`,`sexta-feira`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ec(r,` de `)}`,comMes:(e,t,n)=>`${e} de ${t} de ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,faixa:(e,t,n,r)=>`${e} \u2013 ${t} de ${n} de ${r}`},en:{pontuacao:{decimal:`.`,milhar:`,`},porcento:e=>`${e}%`,moeda:{simbolo:`$`,depois:!1,casas:2,escrever:Js},data:(e,t,n)=>`${t}/${e}/${n}`,diaMes:(e,t)=>`${t}/${e}`,hora:$s(`AM`,`PM`),entreDataEHora:`, `,hora12:$s(`AM`,`PM`),hora24:Xs,iniciais:`MTWTFSS`,porExtenso:(e,t,n)=>`${t} ${e}, ${n}`,meses:[`January`,`February`,`March`,`April`,`May`,`June`,`July`,`August`,`September`,`October`,`November`,`December`],mesesCurtos:[`Jan`,`Feb`,`Mar`,`Apr`,`May`,`Jun`,`Jul`,`Aug`,`Sep`,`Oct`,`Nov`,`Dec`],diasDaSemana:[`Monday`,`Tuesday`,`Wednesday`,`Thursday`,`Friday`,`Saturday`,`Sunday`],longa:(e,t,n,r)=>`${e}, ${n} ${t}${ec(r,`, `)}`,comMes:(e,t,n)=>`${t} ${e}, ${n}`,mesEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${n} ${e} \u2013 ${t}, ${r}`},"es-ES":{pontuacao:{decimal:`,`,milhar:`.`,agrupamentoMinimo:5},porcento:e=>`${e}${qs}%`,moeda:{simbolo:`€`,depois:!0,casas:2,escrever:Ys},data:(e,t,n)=>`${e}/${t}/${n}`,diaMes:(e,t)=>`${e}/${t}`,hora:Zs,entreDataEHora:`, `,hora12:$s(`a.${qs}m.`,`p.${qs}m.`),hora24:Zs,iniciais:`LMXJVSD`,porExtenso:(e,t,n)=>`${e} de ${t} de ${n}`,meses:[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],mesesCurtos:[`ene`,`feb`,`mar`,`abr`,`may`,`jun`,`jul`,`ago`,`sept`,`oct`,`nov`,`dic`],diasDaSemana:[`lunes`,`martes`,`miércoles`,`jueves`,`viernes`,`sábado`,`domingo`],longa:(e,t,n,r)=>`${e}, ${t} de ${n}${ec(r,` de `)}`,comMes:(e,t,n)=>`${e} ${t} ${n}`,mesEAno:(e,t)=>`${e} de ${t}`,mesCurtoEAno:(e,t)=>`${e} ${t}`,faixa:(e,t,n,r)=>`${e}\u2013${t} ${n} ${r}`}};function nc(e){let[t=0,n=1,r=1]=e.split(`-`).map(Number);return[t,n,r]}function rc(e){let[t,n,r]=e.split(`-`);return t===void 0||n===void 0||r===void 0?null:[t,n,r.slice(0,2)]}var ic=e=>e===void 0||e===0||Number.isNaN(e),ac=e=>(Fs(e)+6)%7,oc=class{constructor(e){this.c=e}c;decimal(e,t,n){return Ws(e,t,Math.max(t,n),this.c.pontuacao)}numero(e){return this.decimal(e,0,3)}enxuto(e){return Ws(Number(e)||0,0,2,{decimal:this.c.pontuacao.decimal,milhar:``})}porcento(e,t=1,n=0){return this.c.porcento(this.decimal(e,n,t))}comPorcento(e){return this.c.porcento(e)}tamanho(e){return Ks(e,this.c.pontuacao)}numeroCom(e,t={}){if(!Number.isFinite(e))return String(e);let n=t.minimoDeCasas??0,r=Math.max(n,t.maximoDeCasas??Math.max(3,n)),i=e;if(t.minimoSignificativo!==void 0||t.maximoSignificativo!==void 0){let a=t.maximoSignificativo??21,o=Math.min(t.minimoSignificativo??1,a);i=Number(e.toPrecision(a));let s=Math.abs(i),c=s===0?1:Math.floor(Math.log10(s))+1;r=Math.max(0,a-c),n=Math.min(r,Math.max(0,o-c))}let{decimal:a,milhar:o,agrupamentoMinimo:s=4}=this.c.pontuacao,c=Ws(i,n,r,{decimal:a,milhar:``}),l=c.startsWith(`-`),[u=`0`,d]=(l?c.slice(1):c).split(a),f=u.padStart(t.minimoDeInteiros??1,`0`),p=t.agrupar===!1||f.length<s?f:f.replace(/\B(?=(\d{3})+(?!\d))/g,o);return`${l?`-`:``}${p}${d===void 0?``:`${a}${d}`}`}moeda(){let{simbolo:e,depois:t,casas:n}=this.c.moeda;return{simbolo:e,depois:t,casas:n}}comSimbolo(e,t){return this.c.moeda.escrever(e,t)}dinheiroDeCentavos(e){let{simbolo:t,casas:n}=this.c.moeda;return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}dinheiroNaMoeda(e,t,n=2){return this.comSimbolo(this.decimal(Number(e??0)/100,n,n),t)}campoDeCentavos(e){if(e===void 0||e===0)return``;let{casas:t}=this.c.moeda;return this.decimal(e/100,t,t)}centavosDoCampo(e){let t=Number(e.replace(/\D/g,``));return this.c.moeda.casas===0?t*100:t}mascaraDeDinheiro(e){return this.campoDeCentavos(this.centavosDoCampo(e))}mes(e){return this.c.meses[e-1]??``}mesCurto(e){return this.c.mesesCurtos[e-1]??``}diaDaSemana(e){return this.c.diasDaSemana[e-1]??``}inicial(e){return[...this.c.iniciais][e-1]??``}diaDaSemanaDe(e){return this.diaDaSemana(ac(e)+1)}inicialDe(e){return this.inicial(ac(e)+1)}hora(e,t,n=`idioma`){return n===`12`?this.c.hora12(e,t):n===`24`?this.c.hora24(e,t):this.c.hora(e,t)}horaDe(e,{segundos:t=!1,ciclo:n=`idioma`}={}){let r=String(e.getMinutes()).padStart(2,`0`),i=String(e.getSeconds()).padStart(2,`0`);return this.hora(e.getHours(),t?`${r}:${i}`:r,n)}dataDeISO(e){if(e===void 0||e===``)return``;let t=rc(e);return t===null?e:this.c.data(t[2],t[1],t[0])}data(e){return ic(e)?``:this.dataDeISO(Es(e))}diaMes(e){if(e===void 0||e===``)return``;let t=rc(e);return t===null?e:this.c.diaMes(t[2],t[1])}dataHora(e){if(ic(e))return``;let t=Ds(e);return this.prazo(t.slice(0,16))}prazo(e,t=`idioma`){if(e===void 0||e===``)return``;let[n=``,r=``]=e.split(`T`),i=this.dataDeISO(n);if(r===``)return i;let[a=`0`,o=`00`]=r.split(`:`);return`${i}${this.c.entreDataEHora}${this.hora(Number(a),o.slice(0,2),t)}`}dataLonga(e,{comAno:t=!1}={}){let[n,r,i]=nc(e),a=this.diaDaSemanaDe(e),o=this.mes(r);return t?this.c.longa(a,i,o,n):this.c.longa(a,i,o)}porExtenso(e){let[t,n,r]=nc(e);return this.c.porExtenso(r,this.mes(n),t)}comMes(e){let[t,n,r]=nc(e);return this.c.comMes(r,this.mesCurto(n),t)}dataComMes(e){return ic(e)?``:this.comMes(Es(e))}dataNoEstilo(e,t=`short`){return t===`medium`?this.comMes(e):t===`long`?this.porExtenso(e):t===`full`?this.dataLonga(e,{comAno:!0}):this.dataDeISO(e)}comHora(e,t,n=`idioma`){let[r=`0`,...i]=t.split(`:`);return`${e}${this.c.entreDataEHora}${this.hora(Number(r),i.join(`:`),n)}`}mesEAno(e,t){return this.c.mesEAno(this.mes(t),e)}mesCurtoEAno(e,t){return(this.c.mesCurtoEAno??this.c.mesEAno)(this.mesCurto(t),e)}faixa(e,t){let[n,r,i]=nc(e),[a,o,s]=nc(t);return n===a&&r===o?this.c.faixa(i,s,this.mesCurto(r),n):`${this.comMes(e)} \u2013 ${this.comMes(t)}`}periodo(e,t){if(e===`dia`)return this.dataLonga(Es(t),{comAno:!0});if(e===`semana`||e===`agenda`){let{de:e,ate:n}=zs(`semana`,t);return this.faixa(e,n)}let[n,r]=nc(Es(t));return e===`mes`?this.mesEAno(n,r):String(n)}},sc=new Map;function cc(e){let t=Hs(e),n=sc.get(t);return n===void 0&&(n=new oc(tc[t]),sc.set(t,n)),n}var lc=cc(`pt-BR`);function uc(e){return lc.tamanho(e)}function dc(e){return lc.dataHora(e)}var fc={pt:()=>Ai(()=>import(`./pt-BR.LXFIPOXP-CO1Bmn_N.js`),[],import.meta.url),en:()=>Ai(()=>import(`./en.2BCZ6F3S-CxHkdRBu.js`),[],import.meta.url),es:()=>Ai(()=>import(`./es-ES.ZJZPIZCW-vppzxLtP.js`),[],import.meta.url)},pc=`_|-|‐‑|‒|–|—|―|〜|・|,|、|;|:|!|¡|?|¿|.|…|。|·|'‘’‚|‹|›|"“”„|«|»|(|)|[|]|{|}|〈|〉|《|》|「|」|『|』|【|】|§|¶|@|*|/|\\|&|#|%|‰|†|‡|•|′|″|\`|´|^|¯|¨|¸|°|©|®|+|±|÷|×|<|=|>|¬|||¦|~|¤|¢|$|£|¥|฿|₩|₪|€|₱|₴|₹|₺|₽`,mc=(()=>{let e=new Map;return pc.split(`|`).forEach((t,n)=>{for(let r of t===`|`?[`|`]:[...t])e.set(r,n)}),e.set(`|`,pc.split(`|`).indexOf(`|`)),e})(),T={Espaco:0,Pontuacao:1,Simbolo:2,Digito:3,Latina:10,Grega:11,Cirilica:12,Hebraica:13,Arabe:14,Outra:15,Hangul:16,Kana:17,Ideograma:18},hc=2097152,gc={es:{ñ:[`n`,1]}},_c={ł:`l`,đ:`d`,ð:`d`,ø:`o`,ı:`i`,ħ:`h`,ŧ:`t`},vc={ß:`ss`,æ:`ae`,œ:`oe`,ĳ:`ij`},yc=`абвгґдђѓеєжзѕиіїйјклљмнњопрстћќуўфхцчџшщъыьэюя`,bc=`ءأؤإئا`,xc=`αβγδεζηθικλμνξοπρστυφχψω`,Sc=(()=>{let e={あ:`あかさたなはまやらわがざだばぱぁゃゎ`,い:`いきしちにひみりぎじぢびぴぃゐ`,う:`うくすつぬふむゆるぐずづぶぷぅっゅゔ`,え:`えけせてねへめれげぜでべぺぇゑ`,お:`おこそとのほもよろをごぞどぼぽぉょ`},t=new Map;for(let[n,r]of Object.entries(e))for(let e of r)t.set(e,n);return t})(),Cc=`ぁぃぅぇぉっゃゅょゎゕゖ`,wc=`あいうえおつやゆよわかけ`,Tc=e=>e!==e.toLowerCase();function Ec(e){let t=0;for(;/\p{Nd}/u.test(String.fromCodePoint(e-t-1));)t++;return t%10}var Dc=e=>/\p{M}/u.test(e);function Oc(e,{lingua:t,numerico:n}){let r=[],i=[],a=[],o=gc[t]??{},s=(e,t)=>e*hc+t,c=(e,t=0,n=0)=>{r.push(e),i.push(t),a.push(n)},l=e=>{i.length>0&&(i[i.length-1]=(i.at(-1)??0)*1024+(e&1023))},u=[...e.normalize(`NFC`)];for(let e=0;e<u.length;e++){let t=u[e]??``,r=t.codePointAt(0)??0,i=t.toLowerCase(),a=+!!Tc(t);if(t===`ـ`||/[​-‏⁠﻿]/.test(t))continue;if(/\s/u.test(t)){c(s(T.Espaco,r));continue}if(/\p{Nd}/u.test(t)){if(!n){c(s(T.Digito,65536+Ec(r)));continue}let t=``;for(;e<u.length&&/\p{Nd}/u.test(u[e]??``);)t+=String(Ec(u[e]?.codePointAt(0)??48)),e++;e--;let i=t.replace(/^0+(?=\d)/,``);c(s(T.Digito,i.length),0,t.length-i.length);for(let e of i)c(s(T.Digito,65536+Number(e)));continue}let d=o[i];if(d!==void 0){c(s(T.Latina,(d[0].charCodeAt(0)-97)*4+d[1]),0,a);continue}if(r>=44032&&r<=55203){c(s(T.Hangul,r));continue}if(/\p{Script=Han}/u.test(t)){c(s(T.Ideograma,65536+r));continue}let f=yc.indexOf(i);if(f>=0){c(s(T.Cirilica,f),0,a);continue}if(r>=1569&&r<=1610){let e=bc.indexOf(t);t===`آ`?(c(s(T.Arabe,1575),0),c(s(T.Arabe,1575),bc.indexOf(`ا`))):e>=0?c(s(T.Arabe,1575),e):c(s(T.Arabe,r));continue}let p=mc.get(t);if(p!==void 0){c(s(T.Pontuacao,p));continue}let ee=[...i.normalize(`NFKD`)],te=i.normalize(`NFD`)===i.normalize(`NFKD`)?0:2,ne=ee.filter(Dc).map(e=>e.codePointAt(0)??0),re=ee.filter(e=>!Dc(e)),ie=ne.reduce((e,t)=>e*1024+(t&1023),0);if(re.length===0)for(let e of ne)l(e);else re.forEach((t,n)=>{let r=n===0?ie:0,i=a+te,l=kc(t,s,o,u[e-1]),d=+!/[ぁぃぅぇぉっゃゅょゎゕゖァィゥェォッャュョヮヵヶー]/u.test(t),f=/[\u3041-\u3096\u30a1-\u30fa\u30fc]/u.test(t)?d:0;for(let[e,t]of l.entries())c(t,e===0?r:0,i+f)})}return{primario:r,secundario:i,terciario:a}}function kc(e,t,n,r){let i=e.codePointAt(0)??0;if(e>=`a`&&e<=`z`)return[t(T.Latina,(i-97)*4)];if(/\p{Nd}/u.test(e))return[t(T.Digito,65536+Ec(i))];let a=n[e];if(a!==void 0)return[t(T.Latina,(a[0].charCodeAt(0)-97)*4+a[1])];let o=_c[e];if(o!==void 0)return[t(T.Latina,(o.charCodeAt(0)-97)*4)+3];let s=vc[e];if(s!==void 0)return[...s].map(e=>t(T.Latina,(e.charCodeAt(0)-97)*4));if(/\p{Script=Latin}/u.test(e))return[t(T.Latina,4096+i)];let c=xc.indexOf(e===`ς`?`σ`:e);if(c>=0)return[t(T.Grega,c)];if(/\p{Script=Greek}/u.test(e))return[t(T.Grega,4096+i)];let l=yc.indexOf(e);if(l>=0)return[t(T.Cirilica,l)];if(/\p{Script=Cyrillic}/u.test(e))return[t(T.Cirilica,4096+i)];if(/\p{Script=Hebrew}/u.test(e))return[t(T.Hebraica,i)];if(/\p{Script=Arabic}/u.test(e))return[t(T.Arabe,i)];if(/[ぁ-ゖァ-ヺー]/u.test(e)){let n=e;if(n===`ー`){let e=(r??``).normalize(`NFD`)[0]??``,i=/[ァ-ヺ]/u.test(e)?String.fromCharCode(e.charCodeAt(0)-96):e,a=Sc.get(i);if(a===void 0)return[t(T.Pontuacao,0)];n=a}/[ァ-ヶ]/u.test(n)&&(n=String.fromCharCode(n.charCodeAt(0)-96));let i=Cc.indexOf(n);return i>=0&&(n=wc[i]??n),[t(T.Kana,n.charCodeAt(0))]}return/\p{P}/u.test(e)?[t(T.Pontuacao,4096+i)]:/\p{S}/u.test(e)?[t(T.Simbolo,i)]:[t(T.Outra,i)]}var Ac=new Map;function jc(e,t){let n=`${t.lingua}\0${+!!t.numerico}\0${e}`,r=Ac.get(n);return r===void 0&&(Ac.size>2e4&&Ac.clear(),r=Oc(e,t),Ac.set(n,r)),r}function Mc(e,t){let n=Math.min(e.length,t.length);for(let r=0;r<n;r++){let n=(e[r]??0)-(t[r]??0);if(n!==0)return n<0?-1:1}return e.length===t.length?0:e.length<t.length?-1:1}function Nc(e,t){return e<t?-1:+(e>t)}function Pc(e,t,n,r={}){let{lingua:i}=Vs(Hs(e)),a={lingua:i,numerico:r.numerico===!0},o=jc(t,a),s=jc(n,a);return Mc(o.primario,s.primario)||Mc(o.secundario,s.secundario)||Mc(o.terciario,s.terciario)||Nc(t,n)}var Fc=new Set,Ic=new Map,Lc,Rc=new Map,zc=`ltr`,Bc=`en`,Vc=typeof MutationObserver<`u`&&typeof document<`u`&&typeof document.documentElement<`u`;Vc&&(zc=document.documentElement.dir||`ltr`,Bc=document.documentElement.lang||navigator.language,Uc(Bc),new MutationObserver(()=>{let e=Wc(document.documentElement.lang||navigator.language);e===void 0?Gc():e.then(Gc)}).observe(document.documentElement,{attributes:!0,attributeFilter:[`dir`,`lang`]}));function Hc(...e){for(let t of e){let e=t.$code.toLowerCase(),n=Ic.get(e);Ic.set(e,n?{...n,...t}:t),Lc??=t}Gc()}function Uc(e){Wc(e)}function Wc(e){let t=Vs(e).lingua.toLowerCase();if(Ic.has(t))return;let n=fc[t];if(n===void 0)return;let r=Rc.get(t);return r===void 0&&(r=n().then(e=>Hc(e.default),e=>console.error(`Kobi Kit: os r\xF3tulos de "${t}" n\xE3o chegaram.`,e)),Rc.set(t,r)),r}function Gc(){Vc&&(zc=document.documentElement.dir||`ltr`,Bc=document.documentElement.lang||navigator.language,Uc(Bc));for(let e of Fc)e.requestUpdate()}function Kc(e){let t=Vs(e),n=t.lingua,r=t.regiao.toLowerCase();return n===``?{regional:void 0,idioma:void 0}:{regional:r?Ic.get(`${n}-${r}`):void 0,idioma:Ic.get(n)}}var qc=class{constructor(e){this.host=e,this.host.addController(this)}host;hostConnected(){Fc.add(this.host),this.host.lang&&Uc(this.host.lang)}hostDisconnected(){Fc.delete(this.host)}dir(){return`${this.host.dir||zc}`.toLowerCase()}lang(){return`${this.host.lang||Bc}`.toLowerCase()}exists(e,t){let{includeFallback:n=!1,lang:r=this.lang()}=t??{},{regional:i,idioma:a}=Kc(r);return!!(i?.[e]??a?.[e]??(n?Lc?.[e]:void 0))}term(e,...t){let{regional:n,idioma:r}=Kc(this.lang()),i=n?.[e]??r?.[e]??Lc?.[e];return i===void 0?(console.error(`Nenhuma tradu\xE7\xE3o encontrada para: ${String(e)}`),String(e)):typeof i==`function`?i(...t):String(i)}escrita(){return cc(this.lang())}comparar(e,t,n){return Pc(this.lang(),e,t,n)}};Hc(Ts);var Jc=Ts,Yc,Xc=({a:class extends qc{static#e=Yc=()=>(Hc(Jc),this)}}.a,Yc());Hc(ws);var Zc=c`
  :host {
    display: inline-flex;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: max(12px, 0.75em);
    font-weight: var(--kk-font-weight-semibold);
    letter-spacing: var(--kk-letter-spacing-normal);
    line-height: 1;
    border-radius: var(--kk-border-radius-small);
    border: solid 1px var(--kk-color-neutral-0);
    white-space: nowrap;
    padding: 0.35em 0.6em;
    user-select: none;
    -webkit-user-select: none;
    cursor: inherit;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .badge {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* Modificador pill */
  .badge--pill {
    border-radius: var(--kk-border-radius-pill);
  }

  /* Modificador pulse */
  .badge--pulse {
    --kk-badge-pulse-color: var(--kk-tema-bg);
    animation: pulse 1.5s infinite;
  }

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 var(--kk-badge-pulse-color);
    }
    70% {
      box-shadow: 0 0 0 0.5rem transparent;
    }
    100% {
      box-shadow: 0 0 0 0 transparent;
    }
  }
`,Qc=[`primary`,`accent`,`success`,`warning`,`danger`,`info`,`inverse`,`secondary`,`neutral`];function $c(e){return typeof e==`string`&&Qc.includes(e)}function el(e,t){if($c(e))return e;if($c(t))return t}var tl=c`
  :host([tema='primary']),
  .tema--primary {
    --kk-tema-bg: var(--kk-primary-bg);
    --kk-tema-bg-subtle: var(--kk-primary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-primary-bg-muted);
    --kk-tema-fg: var(--kk-primary-fg);
    --kk-tema-fg-emphasis: var(--kk-primary-fg-emphasis);
    --kk-tema-contrast: var(--kk-primary-contrast);
    --kk-tema-border: var(--kk-primary-border);
  }

  :host([tema='accent']),
  .tema--accent {
    --kk-tema-bg: var(--kk-accent-bg);
    --kk-tema-bg-subtle: var(--kk-accent-bg-subtle);
    --kk-tema-bg-muted: var(--kk-accent-bg-muted);
    --kk-tema-fg: var(--kk-accent-fg);
    --kk-tema-fg-emphasis: var(--kk-accent-fg-emphasis);
    --kk-tema-contrast: var(--kk-accent-contrast);
    --kk-tema-border: var(--kk-accent-border);
  }

  :host([tema='success']),
  .tema--success {
    --kk-tema-bg: var(--kk-success-bg);
    --kk-tema-bg-subtle: var(--kk-success-bg-subtle);
    --kk-tema-bg-muted: var(--kk-success-bg-muted);
    --kk-tema-fg: var(--kk-success-fg);
    --kk-tema-fg-emphasis: var(--kk-success-fg-emphasis);
    --kk-tema-contrast: var(--kk-success-contrast);
    --kk-tema-border: var(--kk-success-border);
  }

  :host([tema='warning']),
  .tema--warning {
    --kk-tema-bg: var(--kk-warning-bg);
    --kk-tema-bg-subtle: var(--kk-warning-bg-subtle);
    --kk-tema-bg-muted: var(--kk-warning-bg-muted);
    --kk-tema-fg: var(--kk-warning-fg);
    --kk-tema-fg-emphasis: var(--kk-warning-fg-emphasis);
    --kk-tema-contrast: var(--kk-warning-contrast);
    --kk-tema-border: var(--kk-warning-border);
  }

  :host([tema='danger']),
  .tema--danger {
    --kk-tema-bg: var(--kk-danger-bg);
    --kk-tema-bg-subtle: var(--kk-danger-bg-subtle);
    --kk-tema-bg-muted: var(--kk-danger-bg-muted);
    --kk-tema-fg: var(--kk-danger-fg);
    --kk-tema-fg-emphasis: var(--kk-danger-fg-emphasis);
    --kk-tema-contrast: var(--kk-danger-contrast);
    --kk-tema-border: var(--kk-danger-border);
  }

  :host([tema='info']),
  .tema--info {
    --kk-tema-bg: var(--kk-info-bg);
    --kk-tema-bg-subtle: var(--kk-info-bg-subtle);
    --kk-tema-bg-muted: var(--kk-info-bg-muted);
    --kk-tema-fg: var(--kk-info-fg);
    --kk-tema-fg-emphasis: var(--kk-info-fg-emphasis);
    --kk-tema-contrast: var(--kk-info-contrast);
    --kk-tema-border: var(--kk-info-border);
  }

  :host([tema='inverse']),
  .tema--inverse {
    --kk-tema-bg: var(--kk-inverse-bg);
    --kk-tema-bg-subtle: var(--kk-inverse-bg-subtle);
    --kk-tema-bg-muted: var(--kk-inverse-bg-muted);
    --kk-tema-fg: var(--kk-inverse-fg);
    --kk-tema-fg-emphasis: var(--kk-inverse-fg-emphasis);
    --kk-tema-contrast: var(--kk-inverse-contrast);
    --kk-tema-border: var(--kk-inverse-border);
  }

  :host([tema='secondary']),
  .tema--secondary {
    --kk-tema-bg: var(--kk-secondary-bg);
    --kk-tema-bg-subtle: var(--kk-secondary-bg-subtle);
    --kk-tema-bg-muted: var(--kk-secondary-bg-muted);
    --kk-tema-fg: var(--kk-secondary-fg);
    --kk-tema-fg-emphasis: var(--kk-secondary-fg-emphasis);
    --kk-tema-contrast: var(--kk-secondary-contrast);
    --kk-tema-border: var(--kk-secondary-border);
  }

  :host([tema='neutral']),
  .tema--neutral {
    --kk-tema-bg: var(--kk-neutral-bg);
    --kk-tema-bg-subtle: var(--kk-neutral-bg-subtle);
    --kk-tema-bg-muted: var(--kk-neutral-bg-muted);
    --kk-tema-fg: var(--kk-neutral-fg);
    --kk-tema-fg-emphasis: var(--kk-neutral-fg-emphasis);
    --kk-tema-contrast: var(--kk-neutral-contrast);
    --kk-tema-border: var(--kk-neutral-border);
  }
`,E=Vt(class extends Ht{constructor(e){if(super(e),e.type!==Bt.ATTRIBUTE||e.name!==`class`||e.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(e){return` `+Object.keys(e).filter(t=>e[t]).join(` `)+` `}update(e,[t]){if(this.st===void 0){this.st=new Set,e.strings!==void 0&&(this.nt=new Set(e.strings.join(` `).split(/\s/).filter(e=>e!==``)));for(let e in t)t[e]&&!this.nt?.has(e)&&this.st.add(e);return this.render(t)}let n=e.element.classList;for(let e of this.st)e in t||(n.remove(e),this.st.delete(e));for(let e in t){let r=!!t[e];r===this.st.has(e)||this.nt?.has(e)||(r?(n.add(e),this.st.add(e)):(n.remove(e),this.st.delete(e)))}return Ne}}),D=c`
  @layer kobi.components {
    :host {
      box-sizing: border-box;
    }

    :host *,
    :host *::before,
    :host *::after {
      box-sizing: inherit;
    }

    [hidden] {
      display: none !important;
    }
  }
`,nl={attribute:!0,type:String,converter:ce,reflect:!1,hasChanged:le},rl=(e=nl,t,n)=>{let{kind:r,metadata:i}=n,a=globalThis.litPropertyMetadata.get(i);if(a===void 0&&globalThis.litPropertyMetadata.set(i,a=new Map),r===`setter`&&((e=Object.create(e)).wrapped=!0),a.set(n.name,e),r===`accessor`){let{name:r}=n;return{set(n){let i=t.get.call(this);t.set.call(this,n),this.requestUpdate(r,i,e,!0,n)},init(t){return t!==void 0&&this.C(r,void 0,e,t),t}}}if(r===`setter`){let{name:r}=n;return function(n){let i=this[r];t.call(this,n),this.requestUpdate(r,i,e,!0,n)}}throw Error(`Unsupported decorator location: `+r)};function O(e){return(t,n)=>typeof n==`object`?rl(e,t,n):((e,t,n)=>{let r=t.hasOwnProperty(n);return t.constructor.createProperty(n,e),r?Object.getOwnPropertyDescriptor(t,n):void 0})(e,t,n)}function k(e){return O({...e,state:!0,attribute:!1})}var il=(e,t,n)=>(n.configurable=!0,n.enumerable=!0,Reflect.decorate&&typeof t!=`object`&&Object.defineProperty(e,t,n),n);function al(e,t){return(n,r,i)=>{let a=t=>t.renderRoot?.querySelector(e)??null;if(t){let{get:e,set:t}=typeof r==`object`?n:i??(()=>{let e=Symbol();return{get(){return this[e]},set(t){this[e]=t}}})();return il(n,r,{get(){let n=e.call(this);return n===void 0&&(n=a(this),(n!==null||this.hasUpdated)&&t.call(this,n)),n}})}return il(n,r,{get(){return a(this)}})}}var ol=new WeakMap,sl=(e=`value`)=>(t,n)=>{n.addInitializer(function(){let t={observada:e,destino:String(n.name)},r=ol.get(this);r?r.push(t):ol.set(this,[t])})};function cl(e,t,n){let r=ol.get(e);if(!r)return;let i=e.constructor,a=e;for(let{observada:e,destino:o}of r){let r=i.getPropertyOptions(e);if(t!==(typeof r.attribute==`string`?r.attribute:e))continue;let s=r.converter||ce,c=(typeof s==`function`?s:s?.fromAttribute??ce.fromAttribute)(n,r.type);a[e]!==c&&(a[o]=c)}}var ll=new WeakMap;function A(e,t){let n=Array.isArray(e)?e:[e],r=t?.waitUntilFirstUpdate??!1;return(e,t)=>{t.addInitializer(function(){let t={propriedades:n,handler:e,esperarPrimeiroRender:r},i=ll.get(this);i?i.push(t):ll.set(this,[t])})}}function ul(e,t){let n=ll.get(e);if(!n)return;let r=e,i=new Set;for(let a=0;a<10;a++){let a=!1;for(let[o,{propriedades:s,handler:c,esperarPrimeiroRender:l}]of n.entries())if(!l||e.hasUpdated)for(let n of s){if(!t.has(n))continue;let s=`${o}:${n}`;if(i.has(s))continue;let l=t.get(n),u=r[n];l!==u&&(i.add(s),a=!0,c.call(e,l,u))}if(!a)return}}var dl=[`badInput`,`customError`,`patternMismatch`,`rangeOverflow`,`rangeUnderflow`,`stepMismatch`,`tooLong`,`tooShort`,`typeMismatch`,`valueMissing`];function fl(e){return{...Object.fromEntries(dl.map(t=>[t,e[t]===!0])),valid:!dl.some(t=>e[t])}}var pl=class{states=void 0;#e;#t=fl({});#n=``;#r;constructor(e){this.#e=e}get form(){return this.#e.closest(`form`)}get validity(){return this.#t}get validationMessage(){return this.#t.valid?``:this.#n}setFormValue(){}setValidity(e={},t=``,n){this.#t=fl(e),this.#n=t,this.#r=n}checkValidity(){return this.#t.valid?!0:(this.#e.dispatchEvent(new Event(`invalid`,{cancelable:!0})),!1)}reportValidity(){if(this.#t.valid)return!0;let e=new Event(`invalid`,{cancelable:!0});if(this.#e.dispatchEvent(e)){let e=this.#r;typeof e?.reportValidity==`function`?e.reportValidity():e?.focus()}return!1}};function ml(e){return typeof e.attachInternals==`function`?e.attachInternals():new pl(e)}var hl,gl,_l,vl,yl,bl,xl,j=class extends (_l=Xe,gl=[O()],hl=[O()],_l){constructor(){super(),b(this,`_internals`),x(this,yl,v(vl,8,this)),v(vl,11,this),x(this,bl,v(vl,12,this)),v(vl,15,this),x(this,xl,!1),b(this,`initialReflectedProperties`,new Map),this._internals=ml(this),Object.entries(this.constructor.dependencies).forEach(([e,t])=>{this.constructor.define(e,t)})}emit(e,t){let n=new CustomEvent(e,{bubbles:!0,cancelable:!1,composed:!0,detail:{},...t});return this.dispatchEvent(n),n}static define(e,t=this,n={}){let r=customElements.get(e);if(!r){try{customElements.define(e,t,n)}catch{customElements.define(e,class extends t{},n)}return}let i=` (unknown version)`,a=i;`version`in t&&t.version&&(i=` v${t.version}`),`version`in r&&r.version&&(a=` v${r.version}`),!(i&&a&&i===a)&&console.warn(`Attempted to register <${e}>${i}, but <${e}>${a} has already been registered.`)}addState(e){this._internals.states&&this._internals.states.add(e.startsWith(`--`)?e:`--${e}`)}removeState(e){this._internals.states&&this._internals.states.delete(e.startsWith(`--`)?e:`--${e}`)}toggleState(e,t){let n=e.startsWith(`--`)?e:`--${e}`;this._internals.states&&(typeof t==`boolean`?t?this._internals.states.add(n):this._internals.states.delete(n):this._internals.states.has(n)?this._internals.states.delete(n):this._internals.states.add(n))}attributeChangedCallback(e,t,n){lt(this,xl)||(this.constructor.elementProperties.forEach((e,t)=>{let n=t;e.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),ut(this,xl,!0)),cl(this,e,n),super.attributeChangedCallback(e,t,n)}update(e){ul(this,e),super.update(e)}willUpdate(e){super.willUpdate(e),this.initialReflectedProperties.forEach((t,n)=>{let r=n;e.has(r)&&this[r]==null&&(this[r]=t)})}};vl=g(_l),yl=new WeakMap,bl=new WeakMap,xl=new WeakMap,y(vl,4,`dir`,gl,j,yl),y(vl,4,`lang`,hl,j,bl),_(vl,j),b(j,`version`,`0.0.0`),b(j,`dependencies`,{});var Sl,Cl,wl,Tl,El,Dl,Ol,kl,Al,jl,Ml=class extends (El=j,Tl=[O({reflect:!0})],wl=[O({reflect:!0})],Cl=[O({type:Boolean,reflect:!0})],Sl=[O({type:Boolean,reflect:!0})],El){constructor(){super(...arguments),x(this,Ol,v(Dl,8,this,``)),v(Dl,11,this),x(this,kl,v(Dl,12,this,`primary`)),v(Dl,15,this),x(this,Al,v(Dl,16,this,!1)),v(Dl,19,this),x(this,jl,v(Dl,20,this,!1)),v(Dl,23,this)}render(){return m`
      <span
        part="base"
        class=${E({badge:!0,[`tema--${el(this.tema,this.variant)??`primary`}`]:!0,"badge--pill":this.pill,"badge--pulse":this.pulse})}
        role="status"
      >
        <slot></slot>
      </span>
    `}};Dl=g(El),Ol=new WeakMap,kl=new WeakMap,Al=new WeakMap,jl=new WeakMap,y(Dl,4,`tema`,Tl,Ml,Ol),y(Dl,4,`variant`,wl,Ml,kl),y(Dl,4,`pill`,Cl,Ml,Al),y(Dl,4,`pulse`,Sl,Ml,jl),_(Dl,Ml),b(Ml,`styles`,[D,tl,Zc]);var Nl=c`
  :host {
    --kk-about-logo-size: 6rem;

    display: block;
  }

  h2 {
    margin: 0;
  }

  /* ── A capa ─────────────────────────────────────────────────────────────── */

  .cover {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-x-small);
    padding: var(--kk-spacing-large) var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
    text-align: center;
  }

  /* A medida é pela largura: a figura de um mascote é mais alta do que larga. */
  .cover__logo,
  ::slotted([slot='logo']) {
    inline-size: var(--kk-about-logo-size);
    block-size: auto;
  }

  .cover__name {
    font-size: var(--kk-font-size-x-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .cover__tagline {
    max-inline-size: 34rem;
    margin: 0;
    line-height: var(--kk-line-height-loose);
  }

  /* ── Os selos e os recursos ─────────────────────────────────────────────── */

  .badges {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--kk-spacing-2x-small);
    margin-block: var(--kk-spacing-medium);
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-3x-small) var(--kk-spacing-x-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-pill);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .section {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
  }

  /* Duas colunas mesmo no telefone: são cartões curtos, e uma coluna só alongaria a lista. */
  .features {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--kk-spacing-x-small);
  }

  .feature {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    padding: var(--kk-spacing-small);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  /* A cor da área misturada ao texto: o ícone passa no contraste nos dois temas. */
  .feature__icon {
    font-size: var(--kk-font-size-x-large);
    color: color-mix(in oklab, var(--kk-about-feature-color) 70%, var(--kk-color-neutral-1000));
  }

  .feature__title {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .feature__text {
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-x-small);
  }

  /* ── Os avisos ──────────────────────────────────────────────────────────── */

  .notice {
    display: flex;
    gap: var(--kk-spacing-small);
    margin-block-start: var(--kk-spacing-large);
    padding: var(--kk-spacing-medium);
    border-radius: var(--kk-border-radius-large);
    background-color: var(--kk-color-neutral-100);
  }

  .notice--button {
    align-items: center;
    inline-size: 100%;
    border: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .notice--button:focus-visible,
  .row:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .notice__icon {
    flex: none;
    font-size: var(--kk-font-size-2x-large);
    color: var(--kk-primary-fg);
  }

  .notice__body p {
    margin-block: var(--kk-spacing-3x-small) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  /* ── As linhas (ações e documentos) ─────────────────────────────────────── */

  .rows {
    display: flex;
    flex-direction: column;
    overflow: hidden;
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-large);
  }

  .actions {
    margin-block-start: var(--kk-spacing-large);
  }

  .row {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-small);
    inline-size: 100%;
    min-block-size: 3rem;
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium);
    border: none;
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  .row:last-child {
    border-block-end: none;
  }

  @media (hover: hover) {
    .row:hover {
      background-color: var(--kk-color-neutral-50);
    }
  }

  .row__icon {
    flex: none;
    font-size: var(--kk-font-size-large);
    color: var(--kk-primary-fg);
  }

  .row__label {
    flex: 1;
  }

  .row__arrow {
    flex: none;
    margin-inline-start: auto;
    color: var(--kk-color-text-muted);
  }

  .row--danger,
  .row--danger .row__icon {
    color: var(--kk-danger-fg);
  }

  /* ── O pé ───────────────────────────────────────────────────────────────── */

  .legal,
  .contact {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: var(--kk-spacing-3x-small);
    margin-block: var(--kk-spacing-large) 0;
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
    text-align: center;
  }

  .contact {
    margin-block-start: var(--kk-spacing-x-small);
  }

  .contact a {
    color: var(--kk-primary-fg);
  }

  /* ── O documento ────────────────────────────────────────────────────────── */

  .doc {
    line-height: var(--kk-line-height-loose);
  }

  .doc__subtitle {
    margin-block: 0 var(--kk-spacing-large);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-font-size-small);
  }

  .doc__heading {
    margin-block: var(--kk-spacing-large) var(--kk-spacing-x-small);
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc p {
    margin-block: 0 var(--kk-spacing-small);
  }

  .doc__list {
    margin-block: 0 var(--kk-spacing-small);
    padding-inline-start: var(--kk-spacing-large);
  }

  .doc__list li {
    margin-block-end: var(--kk-spacing-2x-small);
  }

  .doc__definitions {
    margin: 0;
  }

  .doc__definition {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-3x-small);
    padding-block: var(--kk-spacing-2x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
  }

  .doc__definition:last-child {
    border-block-end: 0;
  }

  .doc__definition dt {
    min-inline-size: 10rem;
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__definition dd {
    flex: 1;
    min-inline-size: 12rem;
    margin: 0;
    color: var(--kk-color-text-muted);
  }

  /* A tabela e o texto de licença rolam sozinhos: a página nunca rola na horizontal. */
  .doc__scroll {
    overflow-x: auto;
    margin-block-end: var(--kk-spacing-small);
  }

  .doc__table {
    inline-size: 100%;
    border-collapse: collapse;
    font-size: var(--kk-font-size-small);
  }

  .doc__table th,
  .doc__table td {
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-x-small);
    border-block-end: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    text-align: start;
    vertical-align: top;
  }

  .doc__table th {
    color: var(--kk-color-text-muted);
    font-weight: var(--kk-font-weight-semibold);
  }

  .doc__code {
    overflow-x: auto;
    margin-block: 0 var(--kk-spacing-medium);
    padding: var(--kk-spacing-small);
    border-radius: var(--kk-border-radius-medium);
    background-color: var(--kk-color-neutral-100);
    font-family: var(--kk-font-mono);
    font-size: var(--kk-font-size-x-small);
    line-height: var(--kk-line-height-normal);
    white-space: pre-wrap;
  }

  .doc__see {
    margin-block-start: var(--kk-spacing-large);
  }
`,Pl=class{host;slotNames=[];constructor(e,...t){this.host=e,e.addController(this),this.slotNames=t}hasDefaultSlot(){return[...this.host.childNodes].some(e=>{if(e.nodeType===e.TEXT_NODE&&e.textContent.trim()!==``)return!0;if(e.nodeType===e.ELEMENT_NODE){let t=e;if(t.tagName.toLowerCase()===`kk-visually-hidden`)return!1;if(!t.hasAttribute(`slot`))return!0}return!1})}hasNamedSlot(e){return this.host.querySelector(`:scope > [slot="${e}"]`)!==null}test(e){return e===`[default]`?this.hasDefaultSlot():this.hasNamedSlot(e)}hostConnected(){this.host.shadowRoot.addEventListener(`slotchange`,this.handleSlotChange)}hostDisconnected(){this.host.shadowRoot.removeEventListener(`slotchange`,this.handleSlotChange)}handleSlotChange=e=>{let t=e.target;(this.slotNames.includes(`[default]`)&&!t.name||t.name&&this.slotNames.includes(t.name))&&this.host.requestUpdate()}},Fl={name:`default`,resolver:(e,t)=>yt(`assets/icons/${t}/${e}.svg`)},Il=[`bandeiras`,`pagamentos`,`social`].map(e=>({name:e,resolver:t=>yt(`assets/${e}/${t}.svg`)})),Ll={caret:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-down":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M6 9l6 6l6 -6" /> </svg>
  `,"chevron-left":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M15 6l-6 6l6 6" /> </svg>
  `,"chevron-right":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M9 6l6 6l-6 6" /> </svg>
  `,calendar:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 7a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-12" /> <path d="M16 3v4" /> <path d="M8 3v4" /> <path d="M4 11h16" /> <path d="M11 15h1" /> <path d="M12 15v3" /> </svg>
  `,copy:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M7 9.667a2.667 2.667 0 0 1 2.667 -2.667h8.666a2.667 2.667 0 0 1 2.667 2.667v8.666a2.667 2.667 0 0 1 -2.667 2.667h-8.666a2.667 2.667 0 0 1 -2.667 -2.667l0 -8.666" /> <path d="M4.012 16.737a2.005 2.005 0 0 1 -1.012 -1.737v-10c0 -1.1 .9 -2 2 -2h10c.75 0 1.158 .385 1.5 1" /> </svg>
  `,eye:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0" /> <path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6" /> </svg>
  `,"eye-off":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M10.585 10.587a2 2 0 0 0 2.829 2.828" /> <path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87" /> <path d="M3 3l18 18" /> </svg>
  `,"color-picker":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M11 7l6 6" /> <path d="M4 16l11.7 -11.7a1 1 0 0 1 1.4 0l2.6 2.6a1 1 0 0 1 0 1.4l-11.7 11.7h-4v-4" /> </svg>
  `,menu:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M4 6l16 0" /> <path d="M4 12l16 0" /> <path d="M4 18l16 0" /> </svg>
  `,"grip-vertical":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M8 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M8 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 5a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 12a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> <path d="M14 19a1 1 0 1 0 2 0a1 1 0 1 0 -2 0" /> </svg>
  `,user:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M12 2a5 5 0 1 1 -5 5l.005 -.217a5 5 0 0 1 4.995 -4.783z" /> <path d="M14 14a5 5 0 0 1 5 5v1a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-1a5 5 0 0 1 5 -5h4z" /> </svg>
  `,"player-play":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M6 4v16a1 1 0 0 0 1.524 .852l13 -8a1 1 0 0 0 0 -1.704l-13 -8a1 1 0 0 0 -1.524 .852z" /> </svg>
  `,"player-pause":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M9 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> <path d="M17 4h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h2a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2z" /> </svg>
  `,star:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M8.243 7.34l-6.38 .925l-.113 .023a1 1 0 0 0 -.44 1.684l4.622 4.499l-1.09 6.355l-.013 .11a1 1 0 0 0 1.464 .944l5.706 -3l5.693 3l.1 .046a1 1 0 0 0 1.352 -1.1l-1.091 -6.355l4.624 -4.5l.078 -.085a1 1 0 0 0 -.633 -1.62l-6.38 -.926l-2.852 -5.78a1 1 0 0 0 -1.794 0l-2.853 5.78z" /> </svg>
  `,x:`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"> <path d="M18 6l-12 12" /> <path d="M6 6l12 12" /> </svg>
  `,"circle-x":`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"> <path d="M17 3.34a10 10 0 1 1 -14.995 8.984l-.005 -.324l.005 -.324a10 10 0 0 1 14.995 -8.336zm-6.489 5.8a1 1 0 0 0 -1.218 1.567l1.292 1.293l-1.292 1.293l-.083 .094a1 1 0 0 0 1.497 1.32l1.293 -1.292l1.293 1.292l.094 .083a1 1 0 0 0 1.32 -1.497l-1.292 -1.293l1.292 -1.293l.083 -.094a1 1 0 0 0 -1.497 -1.32l-1.293 1.292l-1.293 -1.292l-.094 -.083z" /> </svg>
  `,check:`
    <svg part="checked-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor">
          <g transform="translate(3.428571, 3.428571)">
            <path d="M0,5.71428571 L3.42857143,9.14285714"></path>
            <path d="M9.14285714,0 L3.42857143,9.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,indeterminate:`
    <svg part="indeterminate-icon" class="checkbox__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round">
        <g stroke="currentColor" stroke-width="2">
          <g transform="translate(2.285714, 6.857143)">
            <path d="M10.2857143,1.14285714 L1.14285714,1.14285714"></path>
          </g>
        </g>
      </g>
    </svg>
  `,radio:`
    <svg part="checked-icon" class="radio__icon" viewBox="0 0 16 16">
      <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
        <g fill="currentColor">
          <circle cx="8" cy="8" r="3.42857143"></circle>
        </g>
      </g>
    </svg>
  `},Rl=[Fl,{name:`system`,resolver:e=>e in Ll?`data:image/svg+xml,${encodeURIComponent(Ll[e])}`:``},...Il],zl=[];function Bl(e){zl.push(e)}function Vl(e){zl=zl.filter(t=>t!==e)}function Hl(e){return Rl.find(t=>t.name===e)}var Ul=c`
  :host {
    display: inline-block;
    width: 1em;
    height: 1em;
    box-sizing: content-box !important;
  }

  svg {
    display: block;
    height: 100%;
    width: 100%;
  }
`,Wl=Symbol(),Gl=Symbol(),Kl,ql=new Map,Jl,Yl,Xl,Zl,Ql,$l,eu,tu,nu,M,ru,iu,au,ou,su,cu,N=class extends (nu=j,tu=[k()],eu=[O({reflect:!0})],$l=[O()],Ql=[O()],Zl=[O({reflect:!0})],Xl=[O({reflect:!0})],Yl=[A(`label`)],Jl=[A([`name`,`src`,`library`,`variant`])],nu){constructor(){super(...arguments),v(M,5,this),b(this,`initialRender`,!1),x(this,ru,v(M,8,this,null)),v(M,11,this),x(this,iu,v(M,12,this)),v(M,15,this),x(this,au,v(M,16,this)),v(M,19,this),x(this,ou,v(M,20,this,``)),v(M,23,this),x(this,su,v(M,24,this,`default`)),v(M,27,this),x(this,cu,v(M,28,this,`outline`)),v(M,31,this)}async resolveIcon(e,t){let n;if(t?.spriteSheet)return this.svg=m`<svg part="svg">
        <use part="use" href="${e}"></use>
      </svg>`,this.svg;try{if(n=await fetch(e,{mode:`cors`}),!n.ok)return n.status===410?Wl:Gl}catch{return Gl}try{let e=document.createElement(`div`);e.innerHTML=await n.text();let t=e.firstElementChild;if(t?.tagName?.toLowerCase()!==`svg`)return Wl;Kl||=new DOMParser;let r=Kl.parseFromString(t.outerHTML,`text/html`).body.querySelector(`svg`);return r?(r.part.add(`svg`),document.adoptNode(r)):Wl}catch{return Wl}}connectedCallback(){super.connectedCallback(),Bl(this)}firstUpdated(){this.initialRender=!0,this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Vl(this)}getIconSource(){let e=Hl(this.library);return this.name&&e?{url:e.resolver(this.name,this.variant),fromLibrary:!0}:{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label==`string`&&this.label.length>0?(this.setAttribute(`role`,`img`),this.setAttribute(`aria-label`,this.label),this.removeAttribute(`aria-hidden`)):(this.removeAttribute(`role`),this.removeAttribute(`aria-label`),this.setAttribute(`aria-hidden`,`true`))}async setIcon(){let{url:e,fromLibrary:t}=this.getIconSource(),n=t?Hl(this.library):void 0;if(!e){this.svg=null;return}let r=ql.get(e);if(r||(r=this.resolveIcon(e,n),ql.set(e,r)),!this.initialRender)return;let i=await r;if(i===Gl&&ql.delete(e),e===this.getIconSource().url){if(Wt(i)){if(this.svg=i,n){await this.updateComplete;let e=this.shadowRoot.querySelector(`[part='svg']`);typeof n.mutator==`function`&&e&&n.mutator(e)}return}switch(i){case Gl:case Wl:this.svg=null,this.emit(`kk-error`);break;default:this.svg=i.cloneNode(!0),n?.mutator?.(this.svg),this.emit(`kk-load`)}}}render(){return this.svg}};M=g(nu),ru=new WeakMap,iu=new WeakMap,au=new WeakMap,ou=new WeakMap,su=new WeakMap,cu=new WeakMap,y(M,4,`svg`,tu,N,ru),y(M,4,`name`,eu,N,iu),y(M,4,`src`,$l,N,au),y(M,4,`label`,Ql,N,ou),y(M,4,`library`,Zl,N,su),y(M,4,`variant`,Xl,N,cu),y(M,1,`handleLabelChange`,Yl,N),y(M,1,`setIcon`,Jl,N),_(M,N),b(N,`styles`,[D,Ul]);var lu,uu,du,fu,pu,mu,hu,gu,_u,vu,yu,bu,xu,Su,Cu,wu,P,Tu,Eu,Du,Ou,ku,Au,ju,Mu,Nu,Pu,Fu,Iu,Lu,Ru,zu,Bu=class extends (wu=j,Cu=[O()],Su=[O()],xu=[O()],bu=[O()],yu=[O()],vu=[O()],_u=[O()],gu=[O()],hu=[O({attribute:`features-label`})],mu=[O({attribute:!1})],pu=[O({attribute:!1})],fu=[O({attribute:!1})],du=[O({attribute:!1})],uu=[O({attribute:!1})],lu=[O({attribute:!1})],wu){constructor(){super(...arguments),b(this,`localize`,new Xc(this)),b(this,`hasSlotController`,new Pl(this,`logo`,`name`)),x(this,Tu,v(P,8,this,``)),v(P,11,this),x(this,Eu,v(P,12,this,``)),v(P,15,this),x(this,Du,v(P,16,this,``)),v(P,19,this),x(this,Ou,v(P,20,this,``)),v(P,23,this),x(this,ku,v(P,24,this,``)),v(P,27,this),x(this,Au,v(P,28,this,``)),v(P,31,this),x(this,ju,v(P,32,this,``)),v(P,35,this),x(this,Mu,v(P,36,this,``)),v(P,39,this),x(this,Nu,v(P,40,this,``)),v(P,43,this),x(this,Pu,v(P,44,this,[])),v(P,47,this),x(this,Fu,v(P,48,this,[])),v(P,51,this),x(this,Iu,v(P,52,this,[])),v(P,55,this),x(this,Lu,v(P,56,this,[])),v(P,59,this),x(this,Ru,v(P,60,this,[])),v(P,63,this),x(this,zu,v(P,64,this,null)),v(P,67,this)}escolher(e,t){this.emit(`kk-about-select`,{detail:{kind:e,id:t}})}seta(){return m`<kk-icon class="row__arrow" name=${this.localize.dir()===`rtl`?`chevron-left`:`chevron-right`}
      library="system"></kk-icon>`}linhaDeDocumento(e){return m`<button class="row" type="button" data-document=${e.id} @click=${()=>this.escolher(`document`,e.id)}>
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.title}</span>
      ${this.seta()}
    </button>`}trechos(e){return m`${e.map(e=>e.strong===!0?m`<strong>${e.text}</strong>`:e.text)}`}bloco(e){switch(e.type){case`heading`:return m`<h2 class="doc__heading">${e.text}</h2>`;case`paragraph`:return m`<p>${this.trechos(e.parts)}</p>`;case`list`:return m`<ul class="doc__list">${e.items.map(e=>m`<li>${this.trechos(e)}</li>`)}</ul>`;case`definitions`:return m`<dl class="doc__definitions">
          ${e.items.map(e=>m`<div class="doc__definition">
              <dt>${e.term}</dt>
              <dd>${e.text}</dd>
            </div>`)}
        </dl>`;case`table`:return m`<div class="doc__scroll">
          <table class="doc__table">
            <thead>
              <tr>${e.columns.map(e=>m`<th>${e}</th>`)}</tr>
            </thead>
            <tbody>
              ${e.rows.map(e=>m`<tr>${e.map(e=>m`<td>${e}</td>`)}</tr>`)}
            </tbody>
          </table>
        </div>`;case`code`:return m`<pre class="doc__code">${e.text}</pre>`;case`see`:{let t=e.documents.map(e=>this.documents.find(t=>t.id===e)).filter(e=>e!==void 0);return t.length===0?h:m`<nav class="doc__see" aria-label=${this.localize.term(`aboutSeeAlso`)}>
          <h2 class="doc__heading">${this.localize.term(`aboutSeeAlso`)}</h2>
          <div class="rows">${t.map(e=>this.linhaDeDocumento(e))}</div>
        </nav>`}}}renderDocumento(e){return m`<article part="document" class="doc">
      ${e.subtitle===``?h:m`<p class="doc__subtitle">${e.subtitle}</p>`}
      ${e.blocks.map(e=>this.bloco(e))}
    </article>`}renderCapa(){return m`<section part="cover" class="cover">
      ${this.logo!==``||this.hasSlotController.test(`logo`)?m`<slot name="logo"><img class="cover__logo" src=${this.logo} alt="" /></slot>`:h}
      <h2 class="cover__name"><slot name="name">${this.name}</slot></h2>
      ${this.version===``?h:m`<kk-badge class="cover__version" variant="primary" pill>${this.localize.term(`aboutVersion`,this.version)}</kk-badge>`}
      ${this.tagline===``?h:m`<p class="cover__tagline">${this.tagline}</p>`}
    </section>`}renderAviso(e){let t=m`<kk-icon class="notice__icon" name=${e.icon}></kk-icon>
      <div class="notice__body">
        <strong>${e.title}</strong>
        <p>${e.text}</p>
      </div>`,n=e.id;return n===void 0?m`<div class="notice">${t}</div>`:m`<button class="notice notice--button" type="button" data-notice=${n} @click=${()=>this.escolher(`notice`,n)}>
          ${t} ${this.seta()}
        </button>`}renderAcao(e){return m`<button
      class=${e.danger===!0?`row row--danger`:`row`}
      type="button"
      data-action=${e.id}
      @click=${()=>this.escolher(`action`,e.id)}
    >
      <kk-icon class="row__icon" name=${e.icon}></kk-icon>
      <span class="row__label">${e.label}</span>
      ${e.badge===void 0?h:m`<kk-badge variant=${e.badge.variant} pill>${e.badge.label}</kk-badge>`}
      ${this.seta()}
    </button>`}renderLegal(){return this.author===``?h:m`<p part="legal" class="legal">© ${[this.year,this.author].filter(e=>e!==``).join(` `)}. ${this.license===``?this.localize.term(`aboutAllRightsReserved`):this.license}</p>`}render(){return this.document===null?m`
      ${this.renderCapa()}
      ${this.badges.length===0?h:m`<div part="badges" class="badges">
            ${this.badges.map(e=>m`<span class="badge"><kk-icon name=${e.icon}></kk-icon>${e.label}</span>`)}
          </div>`}
      ${this.features.length===0?h:m`${this.featuresLabel===``?h:m`<h2 class="section">${this.featuresLabel}</h2>`}
            <div part="features" class="features">
              ${this.features.map(e=>m`<div class="feature" style="--kk-about-feature-color: ${e.color}">
                  <kk-icon class="feature__icon" name=${e.icon}></kk-icon>
                  <span class="feature__title">${e.title}</span>
                  <span class="feature__text">${e.text}</span>
                </div>`)}
            </div>`}
      ${this.notices.map(e=>this.renderAviso(e))}
      <slot></slot>
      ${this.actions.length===0?h:m`<div part="actions" class="rows actions">${this.actions.map(e=>this.renderAcao(e))}</div>`}
      ${this.documents.length===0?h:m`<h2 class="section">${this.localize.term(`aboutDocuments`)}</h2>
            <div part="documents" class="rows">${this.documents.map(e=>this.linhaDeDocumento(e))}</div>`}
      ${this.renderLegal()}
      ${this.email===``?h:m`<p class="contact">
            <kk-icon name="mail"></kk-icon>
            ${this.localize.term(`aboutContact`)}
            <a href=${`mailto:${this.email}`}>${this.email}</a>
          </p>`}
      <slot name="footer"></slot>
    `:this.renderDocumento(this.document)}};P=g(wu),Tu=new WeakMap,Eu=new WeakMap,Du=new WeakMap,Ou=new WeakMap,ku=new WeakMap,Au=new WeakMap,ju=new WeakMap,Mu=new WeakMap,Nu=new WeakMap,Pu=new WeakMap,Fu=new WeakMap,Iu=new WeakMap,Lu=new WeakMap,Ru=new WeakMap,zu=new WeakMap,y(P,4,`name`,Cu,Bu,Tu),y(P,4,`version`,Su,Bu,Eu),y(P,4,`tagline`,xu,Bu,Du),y(P,4,`logo`,bu,Bu,Ou),y(P,4,`author`,yu,Bu,ku),y(P,4,`year`,vu,Bu,Au),y(P,4,`license`,_u,Bu,ju),y(P,4,`email`,gu,Bu,Mu),y(P,4,`featuresLabel`,hu,Bu,Nu),y(P,4,`badges`,mu,Bu,Pu),y(P,4,`features`,pu,Bu,Fu),y(P,4,`notices`,fu,Bu,Iu),y(P,4,`actions`,du,Bu,Lu),y(P,4,`documents`,uu,Bu,Ru),y(P,4,`document`,lu,Bu,zu),_(P,Bu),b(Bu,`styles`,[D,Nl]),b(Bu,`dependencies`,{"kk-badge":Ml,"kk-icon":N}),Bu.define(`kk-about`);var Vu=e=>{let{activeElement:t}=document;t&&e.contains(t)&&document.activeElement?.blur()};function Hu(e,t){return new Promise(n=>{function r(i){i.target===e&&(e.removeEventListener(t,r),n())}e.addEventListener(t,r)})}var Uu=c`
  :host {
    display: inline-block;
    color: var(--kk-color-neutral-600);
    font-size: x-medium;
  }

  .icon-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    background: none;
    border: none;
    border-radius: var(--kk-border-radius-medium);
    font-size: inherit;
    color: inherit;
    padding: var(--kk-spacing-x-small);
    cursor: pointer;
    transition: var(--kk-transition-x-fast) color;
    -webkit-appearance: none;
  }

  .icon-button:hover:not(.icon-button--disabled),
  .icon-button:focus-visible:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:active:not(.icon-button--disabled) {
    color: var(--kk-primary-fg);
  }

  .icon-button:focus {
    outline: none;
  }

  .icon-button--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .icon-button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .icon-button__icon {
    pointer-events: none;
  }
`,Wu=Symbol.for(``),Gu=e=>{if(e?.r===Wu)return e?._$litStatic$},Ku=(e,...t)=>({_$litStatic$:t.reduce((t,n,r)=>t+(e=>{if(e._$litStatic$!==void 0)return e._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${e}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(n)+e[r+1],e[0]),r:Wu}),qu=new Map,Ju=(e=>(t,...n)=>{let r=n.length,i,a,o=[],s=[],c,l=0,u=!1;for(;l<r;){for(c=t[l];l<r&&(a=n[l],(i=Gu(a))!==void 0);)c+=i+t[++l],u=!0;l!==r&&s.push(a),o.push(c),l++}if(l===r&&o.push(t[r]),u){let e=o.join(`$$lit$$`);(t=qu.get(e))===void 0&&(o.raw=o,qu.set(e,t=o)),n=s}return e(t,...n)})(m),Yu={fromAttribute:e=>e??``,toAttribute:e=>e===``?null:e},Xu=new WeakMap,Zu=new WeakMap,Qu=new WeakMap,$u=new WeakSet,ed=new WeakMap,td=class{host;form;options;constructor(e,t){this.host=e,e.addController(this),this.options={form:e=>{let t=e.form;if(t){let n=e.getRootNode().querySelector(`#${t}`);if(n)return n}return e.closest(`form`)},name:e=>e.name,value:e=>e.value,defaultValue:e=>e.defaultValue,disabled:e=>e.disabled??!1,reportValidity:e=>typeof e.reportValidity!=`function`||e.reportValidity(),checkValidity:e=>typeof e.checkValidity!=`function`||e.checkValidity(),setValue:(e,t)=>e.value=t,assumeInteractionOn:[`kk-input`],...t}}hostConnected(){let e=this.options.form(this.host);e&&this.attachForm(e),ed.set(this.host,[]),this.options.assumeInteractionOn.forEach(e=>{this.host.addEventListener(e,this.handleInteraction)})}hostDisconnected(){this.detachForm(),ed.delete(this.host),this.options.assumeInteractionOn.forEach(e=>{this.host.removeEventListener(e,this.handleInteraction)})}hostUpdated(){let e=this.options.form(this.host);e||this.detachForm(),e&&this.form!==e&&(this.detachForm(),this.attachForm(e)),this.host.hasUpdated&&this.setValidity(this.host.validity.valid)}attachForm(e){e?(this.form=e,Xu.has(this.form)?Xu.get(this.form).add(this.host):Xu.set(this.form,new Set([this.host])),this.form.addEventListener(`formdata`,this.handleFormData),this.form.addEventListener(`submit`,this.handleFormSubmit),this.form.addEventListener(`reset`,this.handleFormReset),Zu.has(this.form)||(Zu.set(this.form,this.form.reportValidity),this.form.reportValidity=()=>this.reportFormValidity()),Qu.has(this.form)||(Qu.set(this.form,this.form.checkValidity),this.form.checkValidity=()=>this.checkFormValidity())):this.form=void 0}detachForm(){if(!this.form)return;let e=Xu.get(this.form);e&&(e.delete(this.host),e.size<=0&&(this.form.removeEventListener(`formdata`,this.handleFormData),this.form.removeEventListener(`submit`,this.handleFormSubmit),this.form.removeEventListener(`reset`,this.handleFormReset),Zu.has(this.form)&&(this.form.reportValidity=Zu.get(this.form),Zu.delete(this.form)),Qu.has(this.form)&&(this.form.checkValidity=Qu.get(this.form),Qu.delete(this.form)),this.form=void 0))}handleFormData=e=>{let t=this.options.disabled(this.host),n=this.options.name(this.host),r=this.options.value(this.host),i=this.host.tagName.toLowerCase()===`kk-button`;this.host.isConnected&&!t&&!i&&typeof n==`string`&&n.length>0&&typeof r<`u`&&(Array.isArray(r)?r.forEach(t=>{e.formData.append(n,t.toString())}):e.formData.append(n,r.toString()))};handleFormSubmit=e=>{let t=this.options.disabled(this.host),n=this.options.reportValidity;this.form&&!this.form.noValidate&&Xu.get(this.form)?.forEach(e=>{this.setUserInteracted(e,!0)}),this.form&&!this.form.noValidate&&!t&&!n(this.host)&&(e.preventDefault(),e.stopImmediatePropagation())};handleFormReset=()=>{this.options.setValue(this.host,this.options.defaultValue(this.host)),this.setUserInteracted(this.host,!1),ed.set(this.host,[])};handleInteraction=e=>{let t=ed.get(this.host);t.includes(e.type)||t.push(e.type),t.length===this.options.assumeInteractionOn.length&&this.setUserInteracted(this.host,!0)};checkFormValidity=()=>this.formularioValido(`checkValidity`);reportFormValidity=()=>this.formularioValido(`reportValidity`);formularioValido(e){if(this.form&&!this.form.noValidate){let t=this.form.querySelectorAll(`*`);for(let n of t)if(typeof n[e]==`function`&&!n[e]())return!1}return!0}setUserInteracted(e,t){t?$u.add(e):$u.delete(e),e.requestUpdate()}doAction(e,t){this.form&&rd(this.form,e,t)}getForm(){return this.form??null}reset(e){this.doAction(`reset`,e)}submit(e){this.doAction(`submit`,e)}setValidity(e){let t=this.host,n=!!$u.has(t),r=!!t.required;t.toggleAttribute(`data-required`,r),t.toggleAttribute(`data-optional`,!r),t.toggleAttribute(`data-invalid`,!e),t.toggleAttribute(`data-valid`,e),t.toggleAttribute(`data-user-invalid`,!e&&n),t.toggleAttribute(`data-user-valid`,e&&n)}updateValidity(){let e=this.host;this.setValidity(e.validity.valid)}},nd=Object.freeze({badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:!0,valueMissing:!1});function rd(e,t,n){let r=document.createElement(`button`);r.type=t,r.style.position=`absolute`,r.style.width=`0`,r.style.height=`0`,r.style.clipPath=`inset(50%)`,r.style.overflow=`hidden`,r.style.whiteSpace=`nowrap`,n&&(r.name=n.name,r.value=n.value,[`formaction`,`formenctype`,`formmethod`,`formnovalidate`,`formtarget`].forEach(e=>{n.hasAttribute(e)&&r.setAttribute(e,n.getAttribute(e))})),e.append(r),r.click(),r.remove()}var id,ad,od,sd,cd,ld,ud,dd,fd,pd,md,hd,gd,_d,F,vd,yd,bd,xd,Sd,Cd,wd,Td,Ed,Dd,Od,kd,Ad,I=class extends (_d=j,gd=[al(`.icon-button`)],hd=[k()],md=[O()],pd=[O()],fd=[O()],dd=[O()],ud=[O()],ld=[O()],cd=[O()],sd=[O()],od=[O({type:Boolean,reflect:!0})],ad=[O()],id=[O({reflect:!0})],_d){constructor(){super(...arguments),x(this,vd,v(F,8,this)),v(F,11,this),x(this,yd,v(F,12,this,!1)),v(F,15,this),x(this,bd,v(F,16,this)),v(F,19,this),x(this,xd,v(F,20,this)),v(F,23,this),x(this,Sd,v(F,24,this,`outline`)),v(F,27,this),x(this,Cd,v(F,28,this)),v(F,31,this),x(this,wd,v(F,32,this)),v(F,35,this),x(this,Td,v(F,36,this)),v(F,39,this),x(this,Ed,v(F,40,this)),v(F,43,this),x(this,Dd,v(F,44,this,``)),v(F,47,this),x(this,Od,v(F,48,this,!1)),v(F,51,this),x(this,kd,v(F,52,this,`button`)),v(F,55,this),x(this,Ad,v(F,56,this)),v(F,59,this)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleClick(e){if(this.disabled)e.preventDefault(),e.stopPropagation();else if(this.type!==`button`){let e=this.form?this.getRootNode().querySelector(`#${this.form}`):this.closest(`form`);e&&rd(e,this.type)}}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}render(){let e=!!this.href,t=e?Ku`a`:Ku`button`;return Ju`
      <${t}
        part="base"
        class=${E({"icon-button":!0,"icon-button--disabled":!e&&this.disabled,"icon-button--focused":this.hasFocus})}
        ?disabled=${w(e?void 0:this.disabled)}
        type=${w(e?void 0:this.type)}
        href=${w(e?this.href:void 0)}
        target=${w(e?this.target:void 0)}
        download=${w(e?this.download:void 0)}
        rel=${w(e&&this.target?`noreferrer noopener`:void 0)}
        role=${w(e?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        aria-label="${this.label}"
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @click=${this.handleClick}
      >
        <kk-icon
          class="icon-button__icon"
          name=${w(this.name)}
          library=${w(this.library)}
          variant=${this.variant}
          src=${w(this.src)}
          aria-hidden="true"
        ></kk-icon>
      </${t}>
    `}};F=g(_d),vd=new WeakMap,yd=new WeakMap,bd=new WeakMap,xd=new WeakMap,Sd=new WeakMap,Cd=new WeakMap,wd=new WeakMap,Td=new WeakMap,Ed=new WeakMap,Dd=new WeakMap,Od=new WeakMap,kd=new WeakMap,Ad=new WeakMap,y(F,4,`button`,gd,I,vd),y(F,4,`hasFocus`,hd,I,yd),y(F,4,`name`,md,I,bd),y(F,4,`library`,pd,I,xd),y(F,4,`variant`,fd,I,Sd),y(F,4,`src`,dd,I,Cd),y(F,4,`href`,ud,I,wd),y(F,4,`target`,ld,I,Td),y(F,4,`download`,cd,I,Ed),y(F,4,`label`,sd,I,Dd),y(F,4,`disabled`,od,I,Od),y(F,4,`type`,ad,I,kd),y(F,4,`form`,id,I,Ad),_(F,I),b(I,`styles`,[D,Uu]),b(I,`dependencies`,{"kk-icon":N});var jd=c`
  :host {
    display: contents;

    /* A margem zera aqui, e a parte base a herda de quem usa. */
    margin: 0;

    /*
     * **A tinta é chapada, e a barra é lateral.** Foi o desenho pedido nas quatro
     * referências de packages/kit/referencias/: um bloco de aviso é lido de
     * relance, e um véu que desbota tira do corpo justamente a cor que diz de que
     * tipo de aviso se trata — a metade de baixo de um alerta longo ficava igual à
     * de um alerta de outra variante. A barra à esquerda corre a altura inteira e
     * responde a mesma pergunta sem depender de o topo estar visível.
     *
     * O kk-card e o kk-stat continuam com a faixa no topo e o véu que desce: lá o
     * conteúdo é painel, não aviso, e o degradê é o que separa o cabeçalho do
     * corpo. É por isso que a força da tinta ainda vem do tema — o
     * --kk-tint-strength é o mesmo dos três — e só o alcance saiu: sem degradê
     * não há até onde descer.
     */
    --kk-alert-tint-strength: var(--kk-tint-strength);
  }

  .alert {
    /*
     * A cor do tema (styles/tema.styles.ts), ou a que o app der em
     * --kk-alert-accent-color: a barra, o ícone, a contagem regressiva e a tinta
     * saem dela só, e seguem juntos por construção.
     */
    --_acento: var(--kk-alert-accent-color, var(--kk-tema-bg));

    /*
     * A mistura é com o fundo do painel, e não com transparent: chapada, ela é
     * uma cor só, e uma cor com alfa por cima de um fundo que já pode ser
     * translúcido (o alerta flutuante empilhado) mudaria de tom conforme o que
     * estivesse atrás dele.
     */
    --kk-alert-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-alert-tint-strength),
      var(--kk-panel-background-color)
    );

    position: relative;
    display: flex;
    align-items: stretch;
    background-color: var(--kk-alert-tint-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-inline-start-width: calc(var(--kk-panel-border-width) * 3);
    border-inline-start-color: var(--_acento);
    border-radius: var(--kk-border-radius-medium);
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-normal);
    line-height: 1.6;
    color: var(--kk-color-neutral-700);
    margin: inherit;
    overflow: hidden;

    /*
     * Abrir e fechar é CSS: opacidade e escala, com o display saindo de none pelo
     * allow-discrete — ele entra no começo ao abrir e só sai no FIM ao fechar — e o
     * @starting-style dando o ponto de partida. Ele vale também para o PRIMEIRO desenho,
     * e é isso que a classe alert--transicao segura: um <kk-alert open> nasceria a 80 % e
     * cresceria à vista — e o botão de fechar andaria debaixo de quem já foi clicá-lo. Ela
     * só entra depois do primeiro desenho, na primeira troca de open. Quem espera o fim é
     * o componente, pelo getAnimations().
     */
    opacity: 1;
    scale: 1;
    transition:
      opacity var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      scale var(--kk-alert-transition, var(--kk-transition-medium)) ease,
      display var(--kk-alert-transition, var(--kk-transition-medium)) allow-discrete;

    /*
     * NÃO declare container-type aqui. Como o :host é display: contents, é este .alert
     * que participa do layout do avô — e com contenção de tamanho inline ele para de
     * tirar a largura do próprio conteúdo. Em contexto de bloco ainda funcionava, mas
     * dentro de um flex o alerta encolhia para 2px e virava um risco na tela. Vale o
     * mesmo raciocínio do card.styles.ts, onde isto está explicado por extenso.
     */
  }

  .alert:not(.alert--open) {
    display: none;
    opacity: 0;
    scale: 0.8;
  }

  @starting-style {
    .alert--open.alert--transicao {
      opacity: 0;
      scale: 0.8;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .alert {
      transition: none;
    }
  }

  .alert:not(.alert--has-icon) .alert__icon,
  .alert:not(.alert--closable) .alert__close-button {
    display: none;
  }

  .alert__icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-large);
    padding-inline-start: var(--kk-spacing-large);
    color: var(--_acento);
  }

  .alert--has-countdown {
    border-block-end: none;
  }

  .alert__message {
    flex: 1 1 auto;
    display: block;
    padding: var(--kk-spacing-large);
    overflow: hidden;
  }

  /* O ícone e o traço trazem a cor do tipo de aviso; o título fica no texto, para o contraste. */
  .alert__heading {
    margin-block-end: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-semibold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-1000);
  }

  .alert__action {
    display: flex;
    flex-wrap: wrap;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-small);
  }

  .alert__action[hidden] {
    display: none;
  }

  .alert__close-button {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    font-size: var(--kk-font-size-medium);
    margin-inline-end: var(--kk-spacing-medium);
    align-self: center;
  }

  .alert__countdown {
    position: absolute;
    inset-block-end: 0;
    inset-inline-start: 0;
    width: 100%;
    height: calc(var(--kk-panel-border-width) * 3);
    background-color: var(--kk-panel-border-color);
    display: flex;
  }

  .alert__countdown--ltr {
    justify-content: flex-end;
  }

  .alert__countdown .alert__countdown-elapsed {
    height: 100%;
    width: 0;
    background-color: var(--_acento);
  }

  .alert__timer {
    display: none;
  }
`;function Md(){return document.documentElement.classList.contains(`kk-a11y-movimento`)?!0:window.matchMedia(`(prefers-reduced-motion: reduce)`).matches}async function Nd(e,...t){await e.updateComplete,await Promise.allSettled(t.flatMap(e=>e.getAnimations()).map(e=>e.finished))}var Pd,Fd,Id,Ld,Rd,zd,Bd,Vd,Hd,Ud,Wd,Gd,Kd,qd,L,Jd,Yd,Xd,Zd,Qd,$d,ef,tf,nf,rf,af,of=class e extends (qd=j,Kd=[al(`[part~="base"]`)],Gd=[al(`.alert__countdown-elapsed`)],Wd=[O({type:Boolean,reflect:!0})],Ud=[O()],Hd=[O({type:Boolean,reflect:!0})],Vd=[O({reflect:!0})],Bd=[O({reflect:!0})],zd=[O({type:Number})],Rd=[O({type:String,reflect:!0})],Ld=[k()],Id=[k()],Fd=[A(`open`,{waitUntilFirstUpdate:!0})],Pd=[A(`duration`)],qd){constructor(){super(...arguments),v(L,5,this),b(this,`autoHideTimeout`),b(this,`remainingTimeInterval`),b(this,`countdownAnimation`),b(this,`hasSlotController`,new Pl(this,`icon`,`heading`,`action`)),b(this,`localize`,new Xc(this)),b(this,`origemDoFoco`),x(this,Jd,v(L,8,this)),v(L,11,this),x(this,Yd,v(L,12,this)),v(L,15,this),x(this,Xd,v(L,16,this,!1)),v(L,19,this),x(this,Zd,v(L,20,this,``)),v(L,23,this),x(this,Qd,v(L,24,this,!1)),v(L,27,this),x(this,$d,v(L,28,this,``)),v(L,31,this),x(this,ef,v(L,32,this,`primary`)),v(L,35,this),x(this,tf,v(L,36,this,1/0)),v(L,39,this),x(this,nf,v(L,40,this)),v(L,43,this),x(this,rf,v(L,44,this,this.duration)),v(L,47,this),x(this,af,v(L,48,this,!1)),v(L,51,this)}static get toastStack(){return this.currentToastStack||=Object.assign(document.createElement(`div`),{className:`kk-toast-stack`}),this.currentToastStack}restartAutoHide(){this.handleCountdownChange(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),this.open&&this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.duration),this.remainingTime=this.duration,this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100))}pauseAutoHide(){this.countdownAnimation?.pause(),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval)}resumeAutoHide(){this.duration<1/0&&(this.autoHideTimeout=window.setTimeout(()=>{this.hide()},this.remainingTime),this.remainingTimeInterval=window.setInterval(()=>{this.remainingTime-=100},100),this.countdownAnimation?.play())}handleCountdownChange(){if(this.open&&this.duration<1/0&&this.countdown){let{countdownElement:e}=this;this.countdownAnimation=e.animate([{width:`100%`},{width:`0`}],{duration:this.duration,easing:`linear`})}}handleFocusIn(e){let t=e.relatedTarget;t instanceof HTMLElement&&!this.contains(t)&&t!==this&&(this.origemDoFoco=t)}handleCloseClick(){this.hide()}async handleOpenChange(){if(this.transicao=!0,this.open)this.emit(`kk-show`),this.duration<1/0&&this.restartAutoHide(),await Nd(this,this.base),this.emit(`kk-after-show`);else{let e=this.matches(`:focus-within`);Vu(this),this.emit(`kk-hide`),clearTimeout(this.autoHideTimeout),clearInterval(this.remainingTimeInterval),await Nd(this,this.base),e&&this.origemDoFoco?.isConnected&&this.origemDoFoco.focus(),this.origemDoFoco=void 0,this.emit(`kk-after-hide`)}}handleDurationChange(){this.restartAutoHide()}async show(){if(!this.open)return this.open=!0,Hu(this,`kk-after-show`)}async hide(){if(this.open)return this.open=!1,Hu(this,`kk-after-hide`)}async toast(){return new Promise(t=>{this.handleCountdownChange(),e.toastStack.parentElement===null&&document.body.append(e.toastStack),e.toastStack.appendChild(this),requestAnimationFrame(()=>{this.clientWidth,this.show()}),this.addEventListener(`kk-after-hide`,()=>{e.toastStack.removeChild(this),t(),e.toastStack.querySelector(`kk-alert`)===null&&e.toastStack.remove()},{once:!0})})}render(){return m`
      <div
        part="base"
        class=${E({alert:!0,"alert--open":this.open,"alert--transicao":this.transicao,"alert--closable":this.closable,"alert--has-countdown":!!this.countdown,"alert--has-icon":this.hasSlotController.test(`icon`),[`tema--${el(this.tema,this.variant)??`primary`}`]:!0})}
        role="alert"
        aria-hidden=${this.open?`false`:`true`}
        @mouseenter=${this.pauseAutoHide}
        @mouseleave=${this.resumeAutoHide}
        @focusin=${this.handleFocusIn}
      >
        <div part="icon" class="alert__icon">
          <slot name="icon"></slot>
        </div>

        <div part="message" class="alert__message" aria-live="polite">
          ${this.heading||this.hasSlotController.test(`heading`)?m`<div part="heading" class="alert__heading"><slot name="heading">${this.heading}</slot></div>`:h}
          <slot></slot>
          <div part="action" class="alert__action" ?hidden=${!this.hasSlotController.test(`action`)}>
            <slot name="action"></slot>
          </div>
        </div>

        ${this.closable?m`
              <kk-icon-button
                part="close-button"
                exportparts="base:close-button__base"
                class="alert__close-button"
                name="x"
                library="system"
                label=${this.localize.term(`close`)}
                @click=${this.handleCloseClick}
              ></kk-icon-button>
            `:``}

        <div role="timer" class="alert__timer">${this.remainingTime}</div>

        ${this.countdown?m`
              <div
                class=${E({alert__countdown:!0,"alert__countdown--ltr":this.countdown===`ltr`})}
              >
                <div class="alert__countdown-elapsed"></div>
              </div>
            `:``}
      </div>
    `}};L=g(qd),Jd=new WeakMap,Yd=new WeakMap,Xd=new WeakMap,Zd=new WeakMap,Qd=new WeakMap,$d=new WeakMap,ef=new WeakMap,tf=new WeakMap,nf=new WeakMap,rf=new WeakMap,af=new WeakMap,y(L,4,`base`,Kd,of,Jd),y(L,4,`countdownElement`,Gd,of,Yd),y(L,4,`open`,Wd,of,Xd),y(L,4,`heading`,Ud,of,Zd),y(L,4,`closable`,Hd,of,Qd),y(L,4,`tema`,Vd,of,$d),y(L,4,`variant`,Bd,of,ef),y(L,4,`duration`,zd,of,tf),y(L,4,`countdown`,Rd,of,nf),y(L,4,`remainingTime`,Ld,of,rf),y(L,4,`transicao`,Id,of,af),y(L,1,`handleOpenChange`,Fd,of),y(L,1,`handleDurationChange`,Pd,of),_(L,of),b(of,`styles`,[D,tl,jd]),b(of,`dependencies`,{"kk-icon-button":I}),b(of,`currentToastStack`),of.define(`kk-alert`),Ml.define(`kk-badge`);var sf=c`
  :host {
    --kk-spinner-track-width: 2px;
    --kk-spinner-track-color: var(--kk-color-neutral-agnostic);
    --kk-spinner-indicator-color: var(--kk-color-primary-600);
    --kk-spinner-speed: 2s;

    display: inline-flex;
    width: 1em;
    height: 1em;
    flex: none;
  }

  .spinner {
    flex: 1 1 auto;
    height: 100%;
    width: 100%;
  }

  .spinner__track,
  .spinner__indicator {
    fill: none;
    stroke-width: var(--kk-spinner-track-width);
    r: calc(0.5em - var(--kk-spinner-track-width) / 2);
    cx: 0.5em;
    cy: 0.5em;
    transform-origin: 50% 50%;
  }

  .spinner__track {
    stroke: var(--kk-spinner-track-color);
    transform-origin: 0% 0%;
  }

  .spinner__indicator {
    stroke: var(--kk-spinner-indicator-color);
    stroke-linecap: round;
    stroke-dasharray: 150% 75%;
    animation: spin var(--kk-spinner-speed) linear infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
      stroke-dasharray: 0.05em, 3em;
    }

    50% {
      transform: rotate(450deg);
      stroke-dasharray: 1.375em, 1.375em;
    }

    100% {
      transform: rotate(1080deg);
      stroke-dasharray: 0.05em, 3em;
    }
  }
`,cf=class extends j{static styles=[D,sf];localize=new Xc(this);render(){return m`
      <svg part="base" class="spinner" role="progressbar" aria-label=${this.localize.term(`loading`)}>
        <circle class="spinner__track"></circle>
        <circle class="spinner__indicator"></circle>
      </svg>
    `}};function lf(e){return e.validity.valid?``:e.validationMessage===``?` `:e.validationMessage}function uf(e,t){let n=new CustomEvent(`kk-invalid`,{bubbles:!1,composed:!1,cancelable:!0,detail:{}});t||n.preventDefault(),e.dispatchEvent(n)||t?.preventDefault()}var df=class{host;interacaoEm;vistos=new Set;interagiu=!1;constructor(e,t){this.host=e,this.interacaoEm=t?.interacaoEm??[`kk-blur`,`kk-input`],e.addController(this)}hostConnected(){this.host.addEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.addEventListener(e,this.aoInteragir)}hostDisconnected(){this.host.removeEventListener(`invalid`,this.aoInvalidar);for(let e of this.interacaoEm)this.host.removeEventListener(e,this.aoInteragir)}aoInvalidar=e=>{this.conferindo||this.marcarInteragido(),uf(this.host,e)};conferindo=!1;conferir(e){this.conferindo=!0;try{return e()}finally{this.conferindo=!1}}aoInteragir=e=>{this.vistos.add(e.type),!(this.vistos.size<this.interacaoEm.length)&&this.marcarInteragido()};marcarInteragido(){this.interagiu||(this.interagiu=!0,this.host.updateValidity())}esquecerInteracao(){this.vistos.clear(),this.interagiu=!1}aplicar(e,t){let n=this.host.required===!0;t(`--required`,n),t(`--optional`,!n),t(`--valid`,e),t(`--invalid`,!e),t(`--user-valid`,e&&this.interagiu),t(`--user-invalid`,!e&&this.interagiu)}doCampo(e,t,n){this.aplicar(t.validity.valid,n),e.setValidity(t.validity,lf(t),t)}},ff=c`
  :host {
    display: inline-block;
    position: relative;
    width: auto;
    cursor: pointer;
  }

  .button {
    display: inline-flex;
    align-items: stretch;
    justify-content: center;
    width: 100%;
    border-style: solid;
    border-width: var(--kk-input-border-width);
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-font-weight-semibold);
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    padding: 0;
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) color,
      var(--kk-transition-x-fast) border,
      var(--kk-transition-x-fast) box-shadow;
    cursor: inherit;
  }

  .button::-moz-focus-inner {
    border: 0;
  }

  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .button {
    opacity: 0.5;
    cursor: not-allowed;
  }

  /* Desabilitado, os eventos de mouse dos filhos não sobem. */
  :host(:state(--disabled)) .button * {
    pointer-events: none;
  }

  .button__prefix,
  .button__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .button__label {
    display: inline-block;
  }

  .button__label::slotted(kk-icon) {
    vertical-align: -2px;
  }

  /*
   * Botão padrão
   */

  /* Default */
  .button--standard.button--default {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:hover {
    background-color: var(--kk-color-primary-50);
    border-color: var(--kk-color-primary-300);
    color: var(--kk-primary-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--default:active {
    background-color: var(--kk-color-primary-100);
    border-color: var(--kk-color-primary-400);
    color: var(--kk-primary-fg);
  }

  /* Com tema: a cor cheia do papel (styles/tema.styles.ts), uma regra para todos. */
  .button--standard.button--tema {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O passar do mouse puxa a cor cheia na direção do texto que vai sobre ela. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:hover {
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-tema-contrast));
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--standard.button--tema:active {
    background-color: var(--kk-tema-bg);
    border-color: var(--kk-tema-bg);
  }

  /*
   * Botão de contorno
   */

  .button--outline {
    background: none;
    border: solid 1px;
  }

  /* Default */
  .button--outline.button--default {
    border-color: var(--kk-input-border-color);
    color: var(--kk-color-neutral-700);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default.button--checked {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--default:active {
    border-color: var(--kk-color-primary-700);
    background-color: var(--kk-color-primary-700);
    color: var(--kk-color-neutral-0);
  }

  /* Com tema */
  .button--outline.button--tema {
    border-color: var(--kk-tema-bg);
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema.button--checked {
    background-color: var(--kk-tema-bg);
    color: var(--kk-tema-contrast);
  }

  /* O apertar afunda a cor cheia na direção do texto da página: escurece no claro e clareia no escuro. */
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--outline.button--tema:active {
    border-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    background-color: color-mix(in oklab, var(--kk-tema-bg) calc(100% - var(--kk-tint-strength)), var(--kk-color-neutral-1000));
    color: var(--kk-tema-contrast);
  }

  @media (forced-colors: active) {
    :host(:not(:state(--disabled))) .button.button--outline.button--checked {
      outline: solid 2px transparent;
    }
  }

  /*
   * Botão de texto
   */

  .button--text {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:hover {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:focus-visible {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--text:active {
    background-color: transparent;
    border-color: transparent;
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .button--small {
    height: auto;
    min-height: var(--kk-input-height-small);
    font-size: var(--kk-button-font-size-small);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
  }

  .button--medium {
    height: auto;
    min-height: var(--kk-input-height-medium);
    font-size: var(--kk-button-font-size-medium);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
  }

  .button--large {
    height: auto;
    min-height: var(--kk-input-height-large);
    font-size: var(--kk-button-font-size-large);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
  }

  /*
   * Modificador pill
   */

  .button--pill.button--small {
    border-radius: var(--kk-input-height-small);
  }

  .button--pill.button--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .button--pill.button--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Modificador circle
   */

  .button--circle {
    padding-inline: 0;
  }

  .button--circle.button--small {
    width: var(--kk-input-height-small);
    border-radius: 50%;
  }

  .button--circle.button--medium {
    width: var(--kk-input-height-medium);
    border-radius: 50%;
  }

  .button--circle.button--large {
    width: var(--kk-input-height-large);
    border-radius: 50%;
  }

  .button--circle .button__prefix,
  .button--circle .button__suffix,
  .button--circle .button__caret {
    display: none;
  }

  /*
   * Modificador caret
   */

  .button--caret .button__suffix {
    display: none;
  }

  .button--caret .button__caret {
    height: auto;
  }

  /*
   * Modificador loading
   */

  :host(:state(--loading)) .button {
    position: relative;
    cursor: wait;
  }

  :host(:state(--loading)) .button .button__prefix,
  :host(:state(--loading)) .button .button__label,
  :host(:state(--loading)) .button .button__suffix,
  :host(:state(--loading)) .button .button__caret {
    visibility: hidden;
  }

  :host(:state(--loading)) .button kk-spinner {
    --kk-spinner-indicator-color: currentColor;
    position: absolute;
    font-size: 1em;
    height: 1em;
    width: 1em;
    inset-block-start: calc(50% - 0.5em);
    inset-inline-start: calc(50% - 0.5em);
  }

  /*
   * Badges
   */

  .button ::slotted(kk-badge) {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  .button--rtl ::slotted(kk-badge) {
    inset-inline-end: auto;
    inset-inline-start: 0;
    translate: -50% -50%;
  }

  /*
   * Espaçamento dos botões
   */

  .button--has-label.button--small .button__label {
    padding-inline: var(--kk-spacing-small);
  }

  .button--has-label.button--medium .button__label {
    padding-inline: var(--kk-spacing-medium);
  }

  .button--has-label.button--large .button__label {
    padding-inline: var(--kk-spacing-large);
  }

  .button--has-prefix.button--small {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--small .button__label {
    padding-inline-start: var(--kk-spacing-x-small);
  }

  .button--has-prefix.button--medium {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--medium .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-prefix.button--large .button__label {
    padding-inline-start: var(--kk-spacing-small);
  }

  .button--has-suffix.button--small,
  .button--caret.button--small {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--small .button__label,
  .button--caret.button--small .button__label {
    padding-inline-end: var(--kk-spacing-x-small);
  }

  .button--has-suffix.button--medium,
  .button--caret.button--medium {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--medium .button__label,
  .button--caret.button--medium .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large,
  .button--caret.button--large {
    padding-inline-end: var(--kk-spacing-small);
  }

  .button--has-suffix.button--large .button__label,
  .button--caret.button--large .button__label {
    padding-inline-end: var(--kk-spacing-small);
  }

  /*
   * Modificador swipe
   *
   * Placa de ícone na cor da variante encostada na borda, corpo claro, e um
   * painel da mesma cor que entra deslizando da esquerda no hover.
   *
   * swipe é FORMA, não é cor: quem escolhe a cor continua sendo o tema (ou a
   * variante). Sem tema, vale o --kk-tema-bg da raiz, o primário.
   *
   * Os seletores levam .button junto (.button.button--swipe) porque as regras
   * de variant lá em cima têm duas classes; sem isso o swipe perde a disputa
   * de especificidade em vez de vencer por vir depois.
   */

  .button--swipe {
    --kk-button-accent-color: var(--kk-tema-bg);
  }

  .button.button--swipe {
    position: relative;
    overflow: hidden;
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-color-neutral-700);
    box-shadow: var(--kk-shadow-large);
    /*
     * A cor do rótulo acompanha o painel: no x-fast herdado o texto ficaria
     * branco no branco enquanto o painel ainda estivesse a caminho.
     */
    transition:
      var(--kk-transition-x-fast) background-color,
      var(--kk-transition-x-fast) border-color,
      var(--kk-transition-medium) color;
  }

  /* A placa encosta na borda — o respiro do prefixo é dela, não do botão. */
  .button.button--swipe.button--has-prefix {
    padding-inline-start: 0;
  }

  .button--swipe .button__decor {
    position: absolute;
    inset: 0;
    z-index: 0;
    background-color: var(--kk-button-accent-color);
    translate: -100% 0;
    transition: var(--kk-transition-medium) translate;
  }

  /* Tudo o que é conteúdo passa por cima do painel. */
  .button--swipe .button__prefix,
  .button--swipe .button__label,
  .button--swipe .button__suffix,
  .button--swipe .button__caret,
  .button--swipe kk-spinner {
    position: relative;
    z-index: 1;
  }

  .button--swipe .button__prefix {
    align-self: stretch;
    justify-content: center;
    padding-inline: var(--kk-spacing-small);
    background-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  .button--swipe.button--has-label .button__label,
  .button--swipe.button--has-prefix .button__label {
    padding-inline: var(--kk-spacing-small) var(--kk-spacing-large);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:hover,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button.button--swipe:focus-visible {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-button-accent-color);
    color: var(--kk-tema-contrast);
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:hover .button__decor,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--swipe:focus-visible .button__decor {
    translate: 0 0;
  }

  /*
   * Modificador expand
   *
   * Fechado é um círculo com o ícone do slot prefix; no hover — e no foco de
   * teclado, que o original não previa — cresce em pílula, o ícone sobe para
   * fora de vista e o rótulo ocupa o lugar. O rótulo está sempre no DOM, só
   * recortado: quem usa leitor de tela ouve o botão fechado do mesmo jeito.
   *
   * A largura não é animada — não há como transicionar até "auto". Quem cresce
   * é a coluna do rótulo (0fr → 1fr) e o botão vai atrás; o min-width segura o
   * círculo enquanto ela está fechada. É também por isso que o ícone sai do
   * fluxo: no estado fechado ele não pode ter voto na largura.
   */

  .button.button--expand {
    position: relative;
    overflow: hidden;
    padding-inline: 0;
    /* Raio de pílula numa caixa quadrada é um círculo — sem animar o raio. */
    border-radius: var(--kk-border-radius-pill);
  }

  .button--expand.button--small {
    min-width: var(--kk-input-height-small);
  }

  .button--expand.button--medium {
    min-width: var(--kk-input-height-medium);
  }

  .button--expand.button--large {
    min-width: var(--kk-input-height-large);
  }

  /* O circle fixa a largura e esconde o prefixo; com expand os dois têm de ceder. */
  .button--expand.button--circle {
    width: auto;
  }

  .button--expand .button__prefix {
    display: flex;
    position: absolute;
    inset: 0;
    justify-content: center;
    transition: var(--kk-transition-medium) translate;
  }

  .button--expand .button__reveal {
    display: grid;
    grid-template-columns: 0fr;
    padding-inline: 0;
    transition:
      var(--kk-transition-medium) grid-template-columns,
      var(--kk-transition-medium) padding-inline;
  }

  .button--expand .button__label {
    min-width: 0;
    overflow: hidden;
  }

  /* O respiro do rótulo é do invólucro, que fecha junto com a coluna. */
  .button--expand.button--has-label .button__label,
  .button--expand.button--has-prefix .button__label {
    padding-inline: 0;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__prefix,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__prefix {
    translate: 0 -200%;
  }

  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:hover .button__reveal,
  :host(:not(:state(--disabled)):not(:state(--loading))) .button--expand:focus-visible .button__reveal {
    grid-template-columns: 1fr;
    padding-inline: var(--kk-spacing-large);
  }

  /*
   * Sem movimento: os dois estados continuam existindo, o caminho entre eles é
   * que deixa de ser desenhado.
   */
  @media (prefers-reduced-motion: reduce) {
    .button--swipe .button__decor,
    .button--expand .button__prefix,
    .button--expand .button__reveal {
      transition: none;
    }
  }

  /*
   * O grupo aceita botões de todo tipo (com tooltip, gatilho de dropdown...), e por isso o botão nem
   * sempre é filho direto do grupo — o ::slotted não o alcança. O grupo põe estas classes nos
   * botões, e a folha as desenha aqui.
   */

  :host([data-kk-button-group__button--first]:not([data-kk-button-group__button--last])) .button {
    border-start-end-radius: 0;
    border-end-end-radius: 0;
  }

  :host([data-kk-button-group__button--inner]) .button {
    border-radius: 0;
  }

  :host([data-kk-button-group__button--last]:not([data-kk-button-group__button--first])) .button {
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* Todos menos o primeiro. */
  :host([data-kk-button-group__button]:not([data-kk-button-group__button--first])) {
    margin-inline-start: calc(-1 * var(--kk-input-border-width));
  }

  /* Add a visual separator between solid buttons */
  :host(
      [data-kk-button-group__button]:not(
          [data-kk-button-group__button--first],
          [data-kk-button-group__button--radio],
          [variant='default']
        ):not(:hover)
    )
    .button:after {
    content: '';
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    inset-block-end: 0;
    border-inline-start: solid 1px var(--kk-color-neutral-agnostic-strong);
    mix-blend-mode: multiply;
  }

  /* O botão sob o ponteiro, com foco ou marcado sobe, para o anel de foco não ficar cortado. */
  :host([data-kk-button-group__button--hover]) {
    z-index: 1;
  }

  /* Foco e marcado ficam sempre por cima. */
  :host([data-kk-button-group__button--focus]),
  :host([data-kk-button-group__button][checked]) {
    z-index: 2;
  }
`,pf,mf,hf,gf,_f,vf,yf,bf,xf,Sf,Cf,wf,Tf,Ef,Df,Of,kf,Af,jf,Mf,Nf,Pf,Ff,If,Lf,Rf,zf,Bf,Vf,Hf,Uf,R,Wf,Gf,Kf,qf,Jf,Yf,Xf,Zf,Qf,$f,ep,tp,np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp,gp,_p,z=class extends (Uf=j,Hf=[al(`.button`)],Vf=[k()],Bf=[k()],zf=[O()],Rf=[O({reflect:!0})],Lf=[O({reflect:!0})],If=[O({reflect:!0})],Ff=[O({type:Boolean,reflect:!0})],Pf=[O({type:Boolean,reflect:!0})],Nf=[O({type:Boolean,reflect:!0})],Mf=[O({type:Boolean,reflect:!0})],jf=[O({type:Boolean,reflect:!0})],Af=[O({type:Boolean,reflect:!0})],kf=[O({type:Boolean,reflect:!0})],Of=[O({type:Boolean,reflect:!0})],Df=[O()],Ef=[O()],Tf=[O()],wf=[O()],Cf=[O()],Sf=[O()],xf=[O()],bf=[O()],yf=[O({attribute:`formaction`})],vf=[O({attribute:`formenctype`})],_f=[O({attribute:`formmethod`})],gf=[O({attribute:`formnovalidate`,type:Boolean})],hf=[O({attribute:`formtarget`})],mf=[A(`disabled`,{waitUntilFirstUpdate:!0})],pf=[A(`loading`,{waitUntilFirstUpdate:!0})],Uf){constructor(){super(...arguments),v(R,5,this),b(this,`formControlController`,new td(this,{assumeInteractionOn:[`click`]})),b(this,`hasSlotController`,new Pl(this,`[default]`,`prefix`,`suffix`)),b(this,`localize`,new Xc(this)),x(this,Wf,v(R,8,this)),v(R,11,this),x(this,Gf,v(R,12,this,!1)),v(R,15,this),x(this,Kf,v(R,16,this,!1)),v(R,19,this),x(this,qf,v(R,20,this,``)),v(R,23,this),x(this,Jf,v(R,24,this,``)),v(R,27,this),x(this,Yf,v(R,28,this,`default`)),v(R,31,this),x(this,Xf,v(R,32,this,`medium`)),v(R,35,this),x(this,Zf,v(R,36,this,!1)),v(R,39,this),x(this,Qf,v(R,40,this,!1)),v(R,43,this),x(this,$f,v(R,44,this,!1)),v(R,47,this),x(this,ep,v(R,48,this,!1)),v(R,51,this),x(this,tp,v(R,52,this,!1)),v(R,55,this),x(this,np,v(R,56,this,!1)),v(R,59,this),x(this,rp,v(R,60,this,!1)),v(R,63,this),x(this,ip,v(R,64,this,!1)),v(R,67,this),x(this,ap,v(R,68,this,`button`)),v(R,71,this),x(this,op,v(R,72,this,``)),v(R,75,this),x(this,sp,v(R,76,this,``)),v(R,79,this),x(this,cp,v(R,80,this,``)),v(R,83,this),x(this,lp,v(R,84,this)),v(R,87,this),x(this,up,v(R,88,this,`noreferrer noopener`)),v(R,91,this),x(this,dp,v(R,92,this)),v(R,95,this),x(this,fp,v(R,96,this)),v(R,99,this),x(this,pp,v(R,100,this)),v(R,103,this),x(this,mp,v(R,104,this)),v(R,107,this),x(this,hp,v(R,108,this)),v(R,111,this),x(this,gp,v(R,112,this)),v(R,115,this),x(this,_p,v(R,116,this)),v(R,119,this)}get validity(){return this.isButton()?this.button.validity:nd}get validationMessage(){return this.isButton()?this.button.validationMessage:``}firstUpdated(){this.isButton()&&this.formControlController.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleClick(){this.type===`submit`&&this.formControlController.submit(this),this.type===`reset`&&this.formControlController.reset(this)}handleInvalid(e){this.formControlController.setValidity(!1),uf(this,e)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.isButton()&&this.formControlController.updateValidity()}handleLoadingChange(){this.toggleState(`--loading`,this.loading)}click(){this.button.click()}focus(e){this.button.focus(e)}blur(){this.button.blur()}checkValidity(){return!this.isButton()||this.button.checkValidity()}getForm(){return this.formControlController.getForm()}reportValidity(){return!this.isButton()||this.button.reportValidity()}setCustomValidity(e){this.isButton()&&(this.button.setCustomValidity(e),this.formControlController.updateValidity())}render(){let e=el(this.tema,this.variant),t=this.variant===`text`,n=this.isLink(),r=n?Ku`a`:Ku`button`;return Ju`
      <${r}
        part="base"
        class=${E({button:!0,"button--default":!e&&!t,"button--tema":!!e&&!t,[`tema--${e}`]:!!e,"button--text":t,"button--small":this.size===`small`,"button--medium":this.size===`medium`,"button--large":this.size===`large`,"button--caret":this.caret,"button--circle":this.circle,"button--disabled":this.disabled,"button--focused":this.hasFocus,"button--loading":this.loading,"button--standard":!this.outline,"button--outline":this.outline,"button--pill":this.pill,"button--swipe":this.swipe,"button--expand":this.expand,"button--rtl":this.localize.dir()===`rtl`,"button--has-label":this.hasSlotController.test(`[default]`),"button--has-prefix":this.hasSlotController.test(`prefix`),"button--has-suffix":this.hasSlotController.test(`suffix`)})}
        ?disabled=${w(n?void 0:this.disabled)}
        type=${w(n?void 0:this.type)}
        title=${this.title}
        name=${w(n?void 0:this.name)}
        value=${w(n?void 0:this.value)}
        href=${w(n&&!this.disabled?this.href:void 0)}
        target=${w(n?this.target:void 0)}
        download=${w(n?this.download:void 0)}
        rel=${w(n?this.rel:void 0)}
        role=${w(n?void 0:`button`)}
        aria-disabled=${this.disabled?`true`:`false`}
        tabindex=${this.disabled?`-1`:`0`}
        @blur=${this.handleBlur}
        @focus=${this.handleFocus}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        ${this.swipe?Ju`<span part="decor" class="button__decor"></span>`:``}
        <slot name="prefix" part="prefix" class="button__prefix"></slot>
        ${this.expand?Ju`<span class="button__reveal"><slot part="label" class="button__label"></slot></span>`:Ju`<slot part="label" class="button__label"></slot>`}
        <slot name="suffix" part="suffix" class="button__suffix"></slot>
        ${this.caret?Ju` <kk-icon part="caret" class="button__caret" library="system" name="caret"></kk-icon> `:``}
        ${this.loading?Ju`<kk-spinner part="spinner"></kk-spinner>`:``}
      </${r}>
    `}};R=g(Uf),Wf=new WeakMap,Gf=new WeakMap,Kf=new WeakMap,qf=new WeakMap,Jf=new WeakMap,Yf=new WeakMap,Xf=new WeakMap,Zf=new WeakMap,Qf=new WeakMap,$f=new WeakMap,ep=new WeakMap,tp=new WeakMap,np=new WeakMap,rp=new WeakMap,ip=new WeakMap,ap=new WeakMap,op=new WeakMap,sp=new WeakMap,cp=new WeakMap,lp=new WeakMap,up=new WeakMap,dp=new WeakMap,fp=new WeakMap,pp=new WeakMap,mp=new WeakMap,hp=new WeakMap,gp=new WeakMap,_p=new WeakMap,y(R,4,`button`,Hf,z,Wf),y(R,4,`hasFocus`,Vf,z,Gf),y(R,4,`invalid`,Bf,z,Kf),y(R,4,`title`,zf,z,qf),y(R,4,`tema`,Rf,z,Jf),y(R,4,`variant`,Lf,z,Yf),y(R,4,`size`,If,z,Xf),y(R,4,`caret`,Ff,z,Zf),y(R,4,`disabled`,Pf,z,Qf),y(R,4,`loading`,Nf,z,$f),y(R,4,`outline`,Mf,z,ep),y(R,4,`pill`,jf,z,tp),y(R,4,`circle`,Af,z,np),y(R,4,`swipe`,kf,z,rp),y(R,4,`expand`,Of,z,ip),y(R,4,`type`,Df,z,ap),y(R,4,`name`,Ef,z,op),y(R,4,`value`,Tf,z,sp),y(R,4,`href`,wf,z,cp),y(R,4,`target`,Cf,z,lp),y(R,4,`rel`,Sf,z,up),y(R,4,`download`,xf,z,dp),y(R,4,`form`,bf,z,fp),y(R,4,`formAction`,yf,z,pp),y(R,4,`formEnctype`,vf,z,mp),y(R,4,`formMethod`,_f,z,hp),y(R,4,`formNoValidate`,gf,z,gp),y(R,4,`formTarget`,hf,z,_p),y(R,1,`handleDisabledChange`,mf,z),y(R,1,`handleLoadingChange`,pf,z),_(R,z),b(z,`styles`,[D,tl,ff]),b(z,`dependencies`,{"kk-icon":N,"kk-spinner":cf}),z.define(`kk-button`);var vp=c`
  :host {
    --kk-card-border-color: var(--kk-color-neutral-200);
    --kk-card-border-radius: var(--kk-border-radius-medium);
    --kk-card-border-width: 1px;
    --kk-card-padding: var(--kk-spacing-large);
    --kk-card-image-size: 12rem;
    /*
     * A tinta do papel sai da folha de tema, onde a receita é única para cartão,
     * alerta e indicador. Ficam como botões do componente para quem precise de um
     * cartão mais ou menos tingido que os irmãos — o que não pode é cada componente
     * escolher a própria força e a família se desfazer.
     */
    --kk-card-tint-extent: var(--kk-tint-extent);
    --kk-card-tint-strength: var(--kk-tint-strength);

    /*
     * NÃO declare container-type aqui.
     *
     * Houve uma tentativa de pôr container-type: inline-size neste :host, para uma
     * consulta @container que reduzia o padding abaixo de 300px. Só que essa
     * propriedade aplica contenção de tamanho inline — o conteúdo deixa de contribuir
     * para a largura do próprio elemento —, e num elemento dimensionado pelo conteúdo,
     * como este, as duas coisas juntas resolvem para ZERO. O cartão sumia da tela: 0px
     * em bloco comum, 0px como item de flex, 0px até com max-width declarado, porque
     * max-width limita mas não define largura. Sobrava um risco vertical.
     *
     * Contenção inline só é segura em elemento de largura definida — e um cartão, que
     * tanto ocupa a linha inteira quanto fica lado a lado num flex, não é um deles. Se
     * o padding responsivo voltar a fazer falta, ele tem de vir de outro mecanismo (um
     * atributo size, por exemplo), não de container query no host.
     */
    display: inline-block;
  }

  .card {
    display: flex;
    flex-direction: column;
    background-color: var(--kk-panel-background-color);
    box-shadow: var(--kk-shadow-x-small);
    border: solid var(--kk-card-border-width) var(--kk-card-border-color);
    border-radius: var(--kk-card-border-radius);
  }

  /*
   * O cartão com tema: uma faixa de acento no topo e o corpo tingido pela mesma
   * cor, desbotando para o fundo do painel.
   *
   * É a mesma gramática de kk-alert e kk-stat — faixa de acento e véu da mesma cor —,
   * e isso é de propósito: um alerta, um cartão de destaque e um indicador lado a
   * lado têm de parecer da mesma família. A receita do véu (força e alcance) está em
   * themes/kobi.css, com o porquê escrito lá; aqui fica só a montagem.
   *
   * O acento é o do papel (styles/tema.styles.ts), ou o que o app der em
   * --kk-card-accent-color, e a tinta sai dele: um segundo token por papel seria uma
   * segunda chance de as duas discordarem. Sem tema, nenhuma regra daqui se aplica.
   */
  .card--tema {
    --_acento: var(--kk-card-accent-color, var(--kk-tema-bg));
    --kk-card-tint-color: color-mix(
      in oklab,
      var(--_acento) var(--kk-card-tint-strength),
      transparent
    );

    border-block-start-width: calc(var(--kk-card-border-width) * 3);
    border-block-start-color: var(--_acento);
    background-image: linear-gradient(
      to bottom,
      var(--kk-card-tint-color),
      transparent var(--kk-card-tint-extent)
    );
  }

  .card__image {
    display: flex;
    border-start-start-radius: var(--kk-card-border-radius);
    border-start-end-radius: var(--kk-card-border-radius);
    margin: calc(-1 * var(--kk-card-border-width));
    overflow: hidden;
  }

  .card__image::slotted(img) {
    display: block;
    width: 100%;
  }

  .card:not(.card--has-image) .card__image {
    display: none;
  }

  .card__header {
    display: block;
    border-block-end: solid var(--kk-card-border-width) var(--kk-card-border-color);
    padding: calc(var(--kk-card-padding) / 2) var(--kk-card-padding);
  }

  .card:not(.card--has-header) .card__header {
    display: none;
  }

  .card:not(.card--has-image) .card__header {
    border-start-start-radius: var(--kk-card-border-radius);
    border-start-end-radius: var(--kk-card-border-radius);
  }

  .card__body {
    display: block;
    padding: var(--kk-card-padding);
  }

  .card--has-footer .card__footer {
    display: block;
    border-block-start: solid var(--kk-card-border-width) var(--kk-card-border-color);
    padding: var(--kk-card-padding);
  }

  .card:not(.card--has-footer) .card__footer {
    display: none;
  }

  /*
   * O cartão horizontal é uma grade de duas colunas — imagem e conteúdo —, e não um
   * flex em linha: o conteúdo precisa empilhar cabeçalho, corpo e rodapé por dentro,
   * o que exige uma coluna própria em vez de virar mais um irmão da imagem.
   */
  .card--horizontal {
    display: grid;
    grid-template-columns: var(--kk-card-image-size) minmax(0, 1fr);
    grid-template-rows: auto 1fr auto;
  }

  .card--horizontal .card__image {
    grid-row: 1 / -1;
    block-size: 100%;
    margin: calc(-1 * var(--kk-card-border-width));
    margin-inline-end: 0;
    border-radius: 0;
    border-start-start-radius: var(--kk-card-border-radius);
    border-end-start-radius: var(--kk-card-border-radius);
  }

  .card--horizontal .card__image::slotted(img) {
    block-size: 100%;
    object-fit: cover;
  }

  /* Sem imagem, o conteúdo toma a largura toda em vez de deixar a coluna vazia. */
  .card--horizontal:not(.card--has-image) {
    grid-template-columns: minmax(0, 1fr);
  }

  .card--horizontal .card__header,
  .card--horizontal .card__body,
  .card--horizontal .card__footer {
    grid-column: -2;
  }
`,yp,bp,xp,Sp,Cp,wp,Tp,Ep,Dp=class extends (Sp=j,xp=[O({reflect:!0})],bp=[O({reflect:!0})],yp=[O({reflect:!0})],Sp){constructor(){super(...arguments),b(this,`hasSlotController`,new Pl(this,`footer`,`header`,`image`)),x(this,wp,v(Cp,8,this,`vertical`)),v(Cp,11,this),x(this,Tp,v(Cp,12,this,``)),v(Cp,15,this),x(this,Ep,v(Cp,16,this,`default`)),v(Cp,19,this)}render(){let e=el(this.tema,this.variant);return m`
      <div
        part="base"
        class=${E({card:!0,"card--horizontal":this.orientation===`horizontal`,"card--has-footer":this.hasSlotController.test(`footer`),"card--has-image":this.hasSlotController.test(`image`),"card--has-header":this.hasSlotController.test(`header`),"card--tema":e!==void 0,[`tema--${e}`]:e!==void 0})}
      >
        <slot name="image" part="image" class="card__image"></slot>
        <slot name="header" part="header" class="card__header"></slot>
        <slot part="body" class="card__body"></slot>
        <slot name="footer" part="footer" class="card__footer"></slot>
      </div>
    `}};Cp=g(Sp),wp=new WeakMap,Tp=new WeakMap,Ep=new WeakMap,y(Cp,4,`orientation`,xp,Dp,wp),y(Cp,4,`tema`,bp,Dp,Tp),y(Cp,4,`variant`,yp,Dp,Ep),_(Cp,Dp),b(Dp,`styles`,[D,tl,vp]),Dp.define(`kk-card`);var Op=c`
  :host {
    display: inline-block;
  }

  /* flex, não inline-flex: esticado pela grade (o host vira bloco), o rótulo acompanha
     a largura e a linha inteira responde ao toque. Solto, o host inline-block encolhe nele. */
  .checkbox {
    position: relative;
    display: flex;
    align-items: flex-start;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .checkbox--small {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-small);
    font-size: var(--kk-input-font-size-small);
  }

  .checkbox--medium {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-medium);
    font-size: var(--kk-input-font-size-medium);
  }

  .checkbox--large {
    --kk-checkbox-toggle-size: var(--kk-toggle-size-large);
    font-size: var(--kk-input-font-size-large);
  }

  .checkbox__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-checkbox-toggle-size);
    height: var(--kk-checkbox-toggle-size);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
    border-radius: 2px;
    background-color: var(--kk-input-background-color);
    color: var(--kk-color-neutral-0);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) box-shadow;
  }

  .checkbox__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  .checkbox__checked-icon,
  .checkbox__indeterminate-icon {
    display: inline-flex;
    width: var(--kk-checkbox-toggle-size);
    height: var(--kk-checkbox-toggle-size);
  }

  /* Hover */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--kk-input-border-color-hover);
    background-color: var(--kk-input-background-color-hover);
  }

  /* Focus */
  .checkbox:not(.checkbox--checked):not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Marcado/indeterminado */
  .checkbox--checked .checkbox__control,
  .checkbox--indeterminate .checkbox__control {
    border-color: var(--kk-color-primary-600);
    background-color: var(--kk-color-primary-600);
  }

  /* Marcado/indeterminado + hover */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__control:hover,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__control:hover {
    border-color: var(--kk-color-primary-500);
    background-color: var(--kk-color-primary-500);
  }

  /* Marcado/indeterminado + foco */
  .checkbox.checkbox--checked:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control,
  .checkbox.checkbox--indeterminate:not(.checkbox--disabled) .checkbox__input:focus-visible ~ .checkbox__control {
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .checkbox--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .checkbox__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    line-height: var(--kk-checkbox-toggle-size);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .checkbox__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }
`,kp=Vt(class extends Ht{constructor(e){if(super(e),e.type!==Bt.PROPERTY&&e.type!==Bt.ATTRIBUTE&&e.type!==Bt.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Gt(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===Ne||t===h)return t;let n=e.element,r=e.name;if(e.type===Bt.PROPERTY){if(t===n[r])return Ne}else if(e.type===Bt.BOOLEAN_ATTRIBUTE){if(!!t===n.hasAttribute(r))return Ne}else if(e.type===Bt.ATTRIBUTE&&n.getAttribute(r)===t+``)return Ne;return qt(e),t}}),Ap=c`
  .form-control .form-control__label {
    display: none;
  }

  .form-control .form-control__help-text {
    display: none;
  }

  /* Label */
  .form-control--has-label .form-control__label {
    display: inline-block;
    color: var(--kk-input-label-color);
    margin-block-end: var(--kk-spacing-3x-small);
  }

  .form-control--has-label.form-control--small .form-control__label {
    font-size: var(--kk-input-label-font-size-small);
  }

  .form-control--has-label.form-control--medium .form-control__label {
    font-size: var(--kk-input-label-font-size-medium);
  }

  .form-control--has-label.form-control--large .form-control__label {
    font-size: var(--kk-input-label-font-size-large);
  }

  :host([required]) .form-control--has-label .form-control__label::after {
    content: var(--kk-input-required-content);
    margin-inline-start: var(--kk-input-required-content-offset);
    color: var(--kk-input-required-content-color);
  }

  /* Texto de ajuda */
  .form-control--has-help-text .form-control__help-text {
    display: block;
    color: var(--kk-input-help-text-color);
    margin-block-start: var(--kk-spacing-3x-small);
  }

  .form-control--has-help-text.form-control--small .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-small);
  }

  .form-control--has-help-text.form-control--medium .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  .form-control--has-help-text.form-control--large .form-control__help-text {
    font-size: var(--kk-input-help-text-font-size-large);
  }

  .form-control--has-help-text.form-control--radio-group .form-control__help-text {
    margin-block-start: var(--kk-spacing-2x-small);
  }

  /* Validation */
  :host(:state(--invalid)) .form-control__label {
    color: var(--kk-danger-fg);
  }

  :host(:state(--invalid)) .form-control__help-text {
    color: var(--kk-danger-fg);
  }
`,jp,Mp,Np,Pp,Fp,Ip,Lp,Rp,zp,Bp,Vp,Hp,Up,Wp,Gp,Kp,B,qp,Jp,Yp,Xp,Zp,Qp,$p,em,tm,nm,rm,im,am=class extends (Kp=j,Gp=[al(`input[type="checkbox"]`)],Wp=[k()],Up=[O()],Hp=[O()],Vp=[O()],Bp=[O({reflect:!0})],zp=[O({type:Boolean,reflect:!0})],Rp=[O({type:Boolean,reflect:!0})],Lp=[O({type:Boolean,reflect:!0})],Ip=[sl(`checked`)],Fp=[O({reflect:!0,converter:Yu})],Pp=[O({type:Boolean,reflect:!0})],Np=[O({attribute:`help-text`})],Mp=[A(`disabled`,{waitUntilFirstUpdate:!0})],jp=[A([`checked`,`indeterminate`,`value`],{waitUntilFirstUpdate:!0})],Kp){constructor(){super(...arguments),v(B,5,this),b(this,`validade`,new df(this,{interacaoEm:[`kk-input`]})),b(this,`hasSlotController`,new Pl(this,`help-text`)),x(this,qp,v(B,8,this)),v(B,11,this),x(this,Jp,v(B,12,this,!1)),v(B,15,this),x(this,Yp,v(B,16,this,``)),v(B,19,this),x(this,Xp,v(B,20,this,``)),v(B,23,this),x(this,Zp,v(B,24,this)),v(B,27,this),x(this,Qp,v(B,28,this,`medium`)),v(B,31,this),x(this,$p,v(B,32,this,!1)),v(B,35,this),x(this,em,v(B,36,this,!1)),v(B,39,this),x(this,tm,v(B,40,this,!1)),v(B,43,this),b(this,`defaultChecked`,v(B,56,this,!1)),v(B,59,this),x(this,nm,v(B,44,this,``)),v(B,47,this),x(this,rm,v(B,48,this,!1)),v(B,51,this),x(this,im,v(B,52,this,``)),v(B,55,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleClick(){this.checked=!this.checked,this.indeterminate=!1,this.emit(`kk-change`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.input.indeterminate=this.indeterminate,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return m`
      <div
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${E({checkbox:!0,"checkbox--checked":this.checked,"checkbox--disabled":this.disabled,"checkbox--focused":this.hasFocus,"checkbox--indeterminate":this.indeterminate,"checkbox--small":this.size===`small`,"checkbox--medium":this.size===`medium`,"checkbox--large":this.size===`large`})}
        >
          <input
            class="checkbox__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${w(this.value)}
            .indeterminate=${kp(this.indeterminate)}
            .checked=${kp(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
          />

          <span
            part="control${this.checked?` control--checked`:``}${this.indeterminate?` control--indeterminate`:``}"
            class="checkbox__control"
          >
            ${this.checked?m`
                  <kk-icon part="checked-icon" class="checkbox__checked-icon" library="system" name="check"></kk-icon>
                `:``}
            ${!this.checked&&this.indeterminate?m`
                  <kk-icon
                    part="indeterminate-icon"
                    class="checkbox__indeterminate-icon"
                    library="system"
                    name="indeterminate"
                  ></kk-icon>
                `:``}
          </span>

          <div part="label" class="checkbox__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};B=g(Kp),qp=new WeakMap,Jp=new WeakMap,Yp=new WeakMap,Xp=new WeakMap,Zp=new WeakMap,Qp=new WeakMap,$p=new WeakMap,em=new WeakMap,tm=new WeakMap,nm=new WeakMap,rm=new WeakMap,im=new WeakMap,y(B,4,`input`,Gp,am,qp),y(B,4,`hasFocus`,Wp,am,Jp),y(B,4,`title`,Up,am,Yp),y(B,4,`name`,Hp,am,Xp),y(B,4,`value`,Vp,am,Zp),y(B,4,`size`,Bp,am,Qp),y(B,4,`disabled`,zp,am,$p),y(B,4,`checked`,Rp,am,em),y(B,4,`indeterminate`,Lp,am,tm),y(B,4,`form`,Fp,am,nm),y(B,4,`required`,Pp,am,rm),y(B,4,`helpText`,Np,am,im),y(B,1,`handleDisabledChange`,Mp,am),y(B,1,`handleStateChange`,jp,am),y(B,5,`defaultChecked`,Ip,am),_(B,am),b(am,`styles`,[D,Ap,Op]),b(am,`dependencies`,{"kk-icon":N}),b(am,`formAssociated`,!0),am.define(`kk-checkbox`);var om=c`
  :host {
    display: contents;
  }

  .dialog {
    padding: 0;
    border: none;
    background: none;
    max-width: 100vw;
    max-height: 100vh;
    overflow: visible;
  }

  .dialog::backdrop {
    background-color: var(--kk-overlay-background-color);
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
    opacity: 0;
  }

  /*
   * :modal, e não :show-modal — o segundo não existe em CSS, e um seletor
   * inválido derruba a regra inteira em silêncio, e o painel ficaria parado em
   * opacity 0 depois do showModal(): aberto de fato, prendendo o foco
   * inclusive, mas invisível.
   */
  .dialog:modal::backdrop {
    opacity: 1;
  }

  @starting-style {
    .dialog:modal::backdrop {
      opacity: 0;
    }
  }

  .dialog__panel {
    display: flex;
    flex-direction: column;
    z-index: 2;
    width: var(--kk-dialog-width, auto);
    max-width: calc(100vw - var(--kk-spacing-2x-large));
    max-height: calc(100vh - var(--kk-spacing-2x-large));
    background-color: var(--kk-panel-background-color);
    border-radius: var(--kk-border-radius-large);
    box-shadow: var(--kk-shadow-x-large);
    overflow: hidden;

    /* Estado de partida da animação */
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-dialog-transition, var(--kk-transition-slow)),
      scale var(--kk-dialog-transition, var(--kk-transition-slow)),
      display var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete,
      overlay var(--kk-dialog-transition, var(--kk-transition-slow)) allow-discrete;
  }

  .dialog:modal .dialog__panel {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .dialog:modal .dialog__panel {
      opacity: 0;
      scale: 0.9;
    }
  }

  .dialog__header {
    display: flex;
    align-items: center;
    padding: var(--kk-spacing-large);
  }

  .dialog__title {
    flex: 1 1 auto;
    font-size: var(--kk-font-size-large);
    line-height: var(--kk-line-height-dense);
    margin: 0;
  }

  .dialog__header-actions {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-x-small);
  }

  .dialog__body {
    flex: 1 1 auto;
    padding: var(--kk-spacing-large);
    overflow: auto;
    -webkit-overflow-scrolling: touch;
  }

  .dialog__footer {
    flex: 0 0 auto;
    padding: var(--kk-spacing-large);
    text-align: end;
    display: grid;
    grid-auto-flow: column;
    gap: 16px;
  }
`,sm,cm,lm,um,dm,fm,pm,mm,hm,gm,_m,vm,ym,bm=class extends (pm=j,fm=[al(`.dialog`)],dm=[O({type:Boolean,reflect:!0})],um=[O({reflect:!0})],lm=[O({attribute:`no-header`,type:Boolean,reflect:!0})],cm=[O({attribute:`has-form`,type:Boolean,reflect:!0})],sm=[A(`open`,{waitUntilFirstUpdate:!0})],pm){constructor(){super(...arguments),v(mm,5,this),b(this,`hasSlotController`,new Pl(this,`footer`)),b(this,`localize`,new Xc(this)),x(this,hm,v(mm,8,this)),v(mm,11,this),x(this,gm,v(mm,12,this,!1)),v(mm,15,this),x(this,_m,v(mm,16,this,``)),v(mm,19,this),x(this,vm,v(mm,20,this,!1)),v(mm,23,this),x(this,ym,v(mm,24,this,!1)),v(mm,27,this),b(this,`resposta`)}requestClose(e){this.emit(`kk-request-close`,{cancelable:!0,detail:{source:e}}).defaultPrevented||this.hasForm&&e===`overlay`||this.hide()}firstUpdated(){this.open&&this.abrir()}abrir(){if(this.dialog.open)return;this.dialog.showModal();let e=this.emit(`kk-initial-focus`,{cancelable:!0});this.hasForm&&!e.defaultPrevented&&this.focarPrimeiroCampo()}focarPrimeiroCampo(){let e=this.querySelector(`:is(kk-input, kk-select, kk-textarea):not([disabled], [readonly])`);e!==null&&Promise.resolve(e.updateComplete).then(()=>e.focus())}fechar(){this.dialog.open&&this.dialog.close()}handleOpenChange(){this.open?(this.emit(`kk-show`),this.abrir(),this.emit(`kk-after-show`)):(this.emit(`kk-hide`),this.fechar(),this.emit(`kk-after-hide`))}async show(){this.open||=!0}async hide(){this.open&&=!1}async ask(e){return this.resposta=e,this.isConnected||document.body.append(this),new Promise(e=>{let t=n=>{n.target===this&&(this.removeEventListener(`kk-after-hide`,t),this.remove(),e(this.resposta))};this.addEventListener(`kk-after-hide`,t),this.updateComplete.then(()=>this.show())})}answer(e){this.resposta=e,this.hide()}handleCancel(e){e.preventDefault(),this.requestClose(`keyboard`)}handleClose(){this.open=!1}render(){return m`
      <dialog
        part="base"
        class="dialog"
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
        @click=${e=>e.target===this.dialog&&this.requestClose(`overlay`)}
      >
        <div
          part="panel"
          class="dialog__panel"
          role="dialog"
          aria-label=${w(this.noHeader?this.label:void 0)}
          aria-labelledby=${w(this.noHeader?void 0:`title`)}
        >
          ${this.noHeader?``:m`
                <header part="header" class="dialog__header">
                  <h2 part="title" class="dialog__title" id="title">
                    <slot name="label"> ${this.label.length>0?this.label:`﻿`} </slot>
                  </h2>
                  <div part="header-actions" class="dialog__header-actions">
                    <slot name="header-actions"></slot>
                    <kk-icon-button
                      part="close-button"
                      exportparts="base:close-button__base"
                      class="dialog__close"
                      name="x"
                      label=${this.localize.term(`close`)}
                      library="system"
                      @click="${()=>this.requestClose(`close-button`)}"
                    ></kk-icon-button>
                  </div>
                </header>
              `}
          <div part="body" class="dialog__body"><slot></slot></div>

          ${this.hasSlotController.test(`footer`)?m`
                <footer part="footer" class="dialog__footer">
                  <slot name="footer"></slot>
                </footer>
              `:``}
        </div>
      </dialog>
    `}};mm=g(pm),hm=new WeakMap,gm=new WeakMap,_m=new WeakMap,vm=new WeakMap,ym=new WeakMap,y(mm,4,`dialog`,fm,bm,hm),y(mm,4,`open`,dm,bm,gm),y(mm,4,`label`,um,bm,_m),y(mm,4,`noHeader`,lm,bm,vm),y(mm,4,`hasForm`,cm,bm,ym),y(mm,1,`handleOpenChange`,sm,bm),_(mm,bm),b(bm,`styles`,[D,om]),b(bm,`dependencies`,{"kk-icon-button":I}),bm.define(`kk-dialog`);var xm=c`
  :host {
    --kk-empty-state-icon-size: var(--kk-font-size-2x-large);
    --kk-empty-state-max-width: 30rem;

    display: block;
    color: var(--kk-color-text-muted);
    font-family: var(--kk-font-sans);
  }

  [hidden] {
    display: none !important;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--kk-spacing-small);
    padding: var(--kk-spacing-2x-large) var(--kk-spacing-medium);
    text-align: center;
  }

  .empty-state__icon {
    display: flex;
    font-size: var(--kk-empty-state-icon-size);
    line-height: 1;
    opacity: 0.6;
  }

  .empty-state__text {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-2x-small);
    max-inline-size: var(--kk-empty-state-max-width);
  }

  .empty-state__heading {
    color: var(--kk-fg-1);
    font-weight: var(--kk-font-weight-semibold);
  }

  /* Sem título, a frase é o recado inteiro, e o padrão "Nada por aqui." fica na cor apagada. */
  .empty-state:not(.empty-state--has-heading) .empty-state__heading {
    color: inherit;
    font-weight: inherit;
  }

  .empty-state__body {
    line-height: var(--kk-line-height-dense);
  }

  .empty-state__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--kk-spacing-x-small);
    margin-block-start: var(--kk-spacing-x-small);
  }

  /* A linha apagada no meio da ficha: à esquerda, sem respiro, no tamanho do texto em volta. */
  .empty-state--small {
    flex-direction: row;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--kk-spacing-x-small);
    padding: 0;
    text-align: start;
  }

  .empty-state--small .empty-state__icon {
    align-self: center;
    font-size: inherit;
  }

  .empty-state--small .empty-state__text {
    flex-direction: row;
    flex-wrap: wrap;
    gap: 0 var(--kk-spacing-x-small);
    max-inline-size: none;
  }

  .empty-state--small .empty-state__actions {
    margin-block-start: 0;
  }

  .empty-state--large {
    gap: var(--kk-spacing-medium);
    padding-block: var(--kk-spacing-3x-large);
  }

  .empty-state--large .empty-state__icon {
    font-size: var(--kk-font-size-4x-large);
  }

  .empty-state--large .empty-state__heading {
    font-size: var(--kk-font-size-large);
  }
`,Sm,Cm,wm,Tm,Em,Dm,Om,km,Am,jm,Mm=class extends (Em=j,Tm=[O()],wm=[O()],Cm=[O()],Sm=[O({reflect:!0})],Em){constructor(){super(...arguments),b(this,`hasSlotController`,new Pl(this,`[default]`,`heading`,`icon`,`action`)),b(this,`localize`,new Xc(this)),x(this,Om,v(Dm,8,this,``)),v(Dm,11,this),x(this,km,v(Dm,12,this,``)),v(Dm,15,this),x(this,Am,v(Dm,16,this,`default`)),v(Dm,19,this),x(this,jm,v(Dm,20,this,`medium`)),v(Dm,23,this)}render(){let e=this.heading!==``||this.hasSlotController.test(`heading`),t=this.hasSlotController.test(`[default]`),n=this.icon!==``||this.hasSlotController.test(`icon`),r=this.hasSlotController.test(`action`),i=!e&&!t;return m`
      <div
        part="base"
        class=${E({"empty-state":!0,[`empty-state--${this.size}`]:!0,"empty-state--has-heading":e})}
      >
        <div part="icon" class="empty-state__icon" aria-hidden="true" ?hidden=${!n}>
          <slot name="icon">
            ${this.icon===``?h:m`<kk-icon name=${this.icon} library=${this.library}></kk-icon>`}
          </slot>
        </div>

        <div class="empty-state__text">
          <div part="heading" class="empty-state__heading" ?hidden=${!e&&!i}>
            <slot name="heading">${i?this.localize.term(`nothingHere`):this.heading}</slot>
          </div>
          <div part="body" class="empty-state__body" ?hidden=${!t}><slot></slot></div>
        </div>

        <div part="actions" class="empty-state__actions" ?hidden=${!r}>
          <slot name="action"></slot>
        </div>
      </div>
    `}};Dm=g(Em),Om=new WeakMap,km=new WeakMap,Am=new WeakMap,jm=new WeakMap,y(Dm,4,`heading`,Tm,Mm,Om),y(Dm,4,`icon`,wm,Mm,km),y(Dm,4,`library`,Cm,Mm,Am),y(Dm,4,`size`,Sm,Mm,jm),_(Dm,Mm),b(Mm,`styles`,[D,xm]),b(Mm,`dependencies`,{"kk-icon":N}),Mm.define(`kk-empty-state`),N.define(`kk-icon`),I.define(`kk-icon-button`);var Nm=c`
  :host {
    display: block;
  }

  .input {
    flex: 1 1 auto;
    display: inline-flex;
    align-items: stretch;
    justify-content: start;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: text;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  /* Campo padrão */
  .input--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  :host(:not(:state(--disabled))) .input--standard:hover {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--standard .input__control {
    color: var(--kk-input-color-focus);
  }

  :host(:state(--disabled)) .input.input--standard {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  :host(:state(--disabled)) .input.input--standard .input__control {
    color: var(--kk-input-color-disabled);
  }

  :host(:state(--disabled)) .input.input--standard .input__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Validation */
  :host(:state(--invalid)) .input--standard {
    border-color: var(--kk-color-danger-600);
  }

  :host(:state(--invalid):state(--focused)) .input--standard {
    /*
     * Sem light-dark() aqui: dentro de uma folha de componente ele não passa pelo
     * rebaixamento do build do Note, e o Safari anterior ao 17.5 descartava o
     * anel inteiro. Metade do vermelho sobre o fundo serve aos dois temas.
     */
    box-shadow: 0 0 0 var(--kk-focus-ring-width) color-mix(in srgb, var(--kk-color-danger-600), transparent 50%);
  }

  /* Campo preenchido */
  .input--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  :host(:not(:state(--disabled))) .input--filled:hover {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  :host(:state(--focused):not(:state(--disabled))) .input--filled {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  :host(:state(--disabled)) .input.input--filled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .input__control {
    flex: 1 1 auto;
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    min-width: 0;
    height: 100%;
    color: var(--kk-input-color);
    border: none;
    box-shadow: none;
    padding: 0;
    margin: 0;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .input__control::-webkit-search-decoration,
  .input__control::-webkit-search-cancel-button,
  .input__control::-webkit-search-results-button,
  .input__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .input__control:-webkit-autofill,
  .input__control:-webkit-autofill:hover,
  .input__control:-webkit-autofill:focus,
  .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-background-color-hover) inset !important;
    -webkit-text-fill-color: var(--kk-color-primary-500);
    caret-color: var(--kk-input-color);
  }

  .input--filled .input__control:-webkit-autofill,
  .input--filled .input__control:-webkit-autofill:hover,
  .input--filled .input__control:-webkit-autofill:focus,
  .input--filled .input__control:-webkit-autofill:active {
    box-shadow: 0 0 0 var(--kk-input-height-large) var(--kk-input-filled-background-color) inset !important;
  }

  .input__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  :host(:not(:state(--disabled))) .input:hover .input__control {
    color: var(--kk-input-color-hover);
  }

  .input__control:focus {
    outline: none;
  }

  /*
   * Sem fundo próprio: prefixo e sufixo são partes do campo, não etiquetas
   * grudadas nele. Pintá-los com um tom seu os separava do miolo — e separava
   * de um jeito que nenhum ajuste de token consertava, porque o campo tem três
   * fundos (normal, preenchido, desabilitado) e um tom fixo só podia acertar
   * um. Transparente, os três acertam sozinhos.
   */
  .input__prefix,
  .input__suffix {
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    cursor: default;
    background-color: transparent;
  }

  .input__prefix ::slotted(kk-icon),
  .input__suffix ::slotted(kk-icon) {
    color: var(--kk-input-icon-color);
  }

  /*
   * Modificadores de tamanho
   */

  .input--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    height: var(--kk-input-height-small);
  }

  .input--small .input__control {
    height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-small);
  }

  .input--small .input__clear,
  .input--small .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-small) * 2);
  }

  .input--small .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
    padding-inline-end: var(--kk-input-spacing-small);
  }

  .input--small .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .input--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    height: var(--kk-input-height-medium);
  }

  .input--medium .input__control {
    height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-medium);
  }

  .input--medium .input__clear,
  .input--medium .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-medium) * 2);
  }

  .input--medium .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
    padding-inline-end: var(--kk-input-spacing-medium);
  }

  .input--medium .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .input--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    height: var(--kk-input-height-large);
  }

  .input--large .input__control {
    height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    padding: 0 var(--kk-input-spacing-large);
  }

  .input--large .input__clear,
  .input--large .input__password-toggle {
    width: calc(1em + var(--kk-input-spacing-large) * 2);
  }

  .input--large .input__prefix ::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
    padding-inline-end: var(--kk-input-spacing-large);
  }

  .input--large .input__suffix ::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  /*
   * Modificador pill
   */

  .input--pill.input--small {
    border-radius: var(--kk-input-height-small);
  }

  .input--pill.input--medium {
    border-radius: var(--kk-input-height-medium);
  }

  .input--pill.input--large {
    border-radius: var(--kk-input-height-large);
  }

  /*
   * Limpar + mostrar senha
   */

  .input__clear,
  .input__password-toggle {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .input__clear:hover,
  .input__password-toggle:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .input__clear:focus,
  .input__password-toggle:focus {
    outline: none;
  }

  /* Sem o botão de senha do próprio Edge. */
  ::-ms-reveal {
    display: none;
  }

  /* Sem as setas do campo numérico do navegador. */
  .input--no-spin-buttons input[type='number']::-webkit-outer-spin-button,
  .input--no-spin-buttons input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    display: none;
  }

  .input--no-spin-buttons input[type='number'] {
    -moz-appearance: textfield;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    :host(:state(--focused)) .input--standard,
    :host(:state(--focused)) .input--filled {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,Pm,Fm,Im,Lm,Rm,zm,Bm,Vm,Hm,Um,Wm,Gm,Km,qm,Jm,Ym,Xm,Zm,Qm,$m,eh,th,nh,rh,ih,ah,oh,sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,_h,V,vh,yh,bh,xh,Sh,Ch,wh,Th,Eh,Dh,Oh,kh,Ah,jh,Mh,Nh,Ph,Fh,Ih,Lh,Rh,zh,Bh,Vh,Hh,Uh,Wh,Gh,Kh,qh,Jh,Yh,Xh,H=class extends (_h=j,gh=[al(`.input__control`)],hh=[k()],mh=[O()],ph=[O({reflect:!0})],fh=[O()],dh=[O()],uh=[sl()],lh=[O({reflect:!0})],ch=[O({type:Boolean,reflect:!0})],sh=[O({type:Boolean,reflect:!0})],oh=[O()],ah=[O({attribute:`help-text`})],ih=[O({type:Boolean})],rh=[O({type:Boolean,reflect:!0})],nh=[O()],th=[O({type:Boolean,reflect:!0})],eh=[O({attribute:`password-toggle`,type:Boolean})],$m=[O({attribute:`password-visible`,type:Boolean})],Qm=[O({attribute:`no-spin-buttons`,type:Boolean})],Zm=[O({reflect:!0,converter:Yu})],Xm=[O({type:Boolean,reflect:!0})],Ym=[O()],Jm=[O({type:Number})],qm=[O({type:Number})],Km=[O()],Gm=[O()],Wm=[O()],Um=[O()],Hm=[O({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],Vm=[O()],Bm=[O({type:Boolean})],zm=[O()],Rm=[O({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],Lm=[O()],Im=[A(`disabled`,{waitUntilFirstUpdate:!0})],Fm=[A(`step`,{waitUntilFirstUpdate:!0})],Pm=[A(`value`,{waitUntilFirstUpdate:!0})],_h){constructor(){super(...arguments),v(V,5,this),b(this,`validade`,new df(this,{interacaoEm:[`kk-blur`,`kk-input`]})),b(this,`hasSlotController`,new Pl(this,`help-text`,`label`)),b(this,`localize`,new Xc(this)),x(this,vh,v(V,8,this)),v(V,11,this),x(this,yh,v(V,12,this,!1)),v(V,15,this),x(this,bh,v(V,16,this,``)),v(V,19,this),b(this,`__numberInput`,Object.assign(document.createElement(`input`),{type:`number`})),b(this,`__dateInput`,Object.assign(document.createElement(`input`),{type:`date`})),x(this,xh,v(V,20,this,`text`)),v(V,23,this),x(this,Sh,v(V,24,this,``)),v(V,27,this),x(this,Ch,v(V,28,this,``)),v(V,31,this),b(this,`defaultValue`,v(V,140,this,``)),v(V,143,this),x(this,wh,v(V,32,this,`medium`)),v(V,35,this),x(this,Th,v(V,36,this,!1)),v(V,39,this),x(this,Eh,v(V,40,this,!1)),v(V,43,this),x(this,Dh,v(V,44,this,``)),v(V,47,this),x(this,Oh,v(V,48,this,``)),v(V,51,this),x(this,kh,v(V,52,this,!1)),v(V,55,this),x(this,Ah,v(V,56,this,!1)),v(V,59,this),x(this,jh,v(V,60,this,``)),v(V,63,this),x(this,Mh,v(V,64,this,!1)),v(V,67,this),x(this,Nh,v(V,68,this,!1)),v(V,71,this),x(this,Ph,v(V,72,this,!1)),v(V,75,this),x(this,Fh,v(V,76,this,!1)),v(V,79,this),x(this,Ih,v(V,80,this,``)),v(V,83,this),x(this,Lh,v(V,84,this,!1)),v(V,87,this),x(this,Rh,v(V,88,this)),v(V,91,this),x(this,zh,v(V,92,this)),v(V,95,this),x(this,Bh,v(V,96,this)),v(V,99,this),x(this,Vh,v(V,100,this)),v(V,103,this),x(this,Hh,v(V,104,this)),v(V,107,this),x(this,Uh,v(V,108,this)),v(V,111,this),x(this,Wh,v(V,112,this)),v(V,115,this),x(this,Gh,v(V,116,this,!0)),v(V,119,this),x(this,Kh,v(V,120,this)),v(V,123,this),x(this,qh,v(V,124,this)),v(V,127,this),x(this,Jh,v(V,128,this)),v(V,131,this),x(this,Yh,v(V,132,this,!0)),v(V,135,this),x(this,Xh,v(V,136,this)),v(V,139,this)}get valueAsDate(){return this.__dateInput.type=this.type,this.__dateInput.value=this.value,this.input?.valueAsDate||this.__dateInput.valueAsDate}set valueAsDate(e){this.__dateInput.type=this.type,this.__dateInput.valueAsDate=e,this.value=this.__dateInput.value}get valueAsNumber(){return this.__numberInput.value=this.value,this.input?.valueAsNumber||this.__numberInput.valueAsNumber}set valueAsNumber(e){this.__numberInput.valueAsNumber=e,this.value=this.__numberInput.value}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.removeState(`--focused`),this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleClearClick(e){e.preventDefault(),this.value!==``&&(this.value=``,this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)),this.input.focus()}handleFocus(){this.hasFocus=!0,this.addState(`--focused`),this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.updateValidity(),this.emit(`kk-input`)}handleKeyDown(e){let t=e.metaKey||e.ctrlKey||e.shiftKey||e.altKey;e.key===`Enter`&&!t&&setTimeout(()=>{if(!e.defaultPrevented&&!e.isComposing){let e=this._internals.form;typeof e?.requestSubmit==`function`?e.requestSubmit():e?.dispatchEvent(new Event(`submit`,{bubbles:!0,cancelable:!0}))}})}handlePasswordToggle(){this.passwordVisible=!this.passwordVisible}handleDisabledChange(){this.toggleState(`--disabled`,this.disabled),this.input.disabled=this.disabled,this.updateValidity()}handleStepChange(){this.input.step=String(this.step),this.updateValidity()}async handleValueChange(){this._internals.setFormValue(this.value),await this.updateComplete,this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}showPicker(){`showPicker`in HTMLInputElement.prototype&&this.input.showPicker()}stepUp(){this.input.stepUp(),this.value!==this.input.value&&(this.value=this.input.value)}stepDown(){this.input.stepDown(),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&!this.readonly&&(typeof this.value==`number`||this.value.length>0);return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${E({input:!0,"input--small":this.size===`small`,"input--medium":this.size===`medium`,"input--large":this.size===`large`,"input--pill":this.pill,"input--standard":!this.filled,"input--filled":this.filled,"input--disabled":this.disabled,"input--focused":this.hasFocus,"input--empty":!this.value,"input--no-spin-buttons":this.noSpinButtons})}
          >
            <span part="prefix" class="input__prefix">
              <slot name="prefix"></slot>
            </span>

            <input
              part="input"
              id="input"
              class="input__control"
              type=${this.type===`password`&&this.passwordVisible?`text`:this.type}
              title=${this.title}
              name=${w(this.name)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${w(this.placeholder)}
              minlength=${w(this.minlength)}
              maxlength=${w(this.maxlength)}
              min=${w(this.min)}
              max=${w(this.max)}
              step=${w(this.step)}
              .value=${kp(this.value)}
              autocapitalize=${w(this.autocapitalize)}
              autocomplete=${w(this.autocomplete)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${this.spellcheck}
              pattern=${w(this.pattern)}
              enterkeyhint=${w(this.enterkeyhint)}
              inputmode=${w(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @keydown=${this.handleKeyDown}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            />

            ${i?m`
                  <button
                    part="clear-button"
                    class="input__clear"
                    type="button"
                    aria-label=${this.localize.term(`clearEntry`)}
                    @click=${this.handleClearClick}
                    tabindex="-1"
                  >
                    <slot name="clear-icon">
                      <kk-icon name="circle-x" library="system"></kk-icon>
                    </slot>
                  </button>
                `:``}
            ${this.passwordToggle&&!this.disabled?m`
                  <button
                    part="password-toggle-button"
                    class="input__password-toggle"
                    type="button"
                    aria-label=${this.localize.term(this.passwordVisible?`hidePassword`:`showPassword`)}
                    @click=${this.handlePasswordToggle}
                    tabindex="-1"
                  >
                    ${this.passwordVisible?m`
                          <slot name="show-password-icon">
                            <kk-icon name="eye-off" library="system"></kk-icon>
                          </slot>
                        `:m`
                          <slot name="hide-password-icon">
                            <kk-icon name="eye" library="system"></kk-icon>
                          </slot>
                        `}
                  </button>
                `:``}

            <span part="suffix" class="input__suffix">
              <slot name="suffix"></slot>
            </span>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};V=g(_h),vh=new WeakMap,yh=new WeakMap,bh=new WeakMap,xh=new WeakMap,Sh=new WeakMap,Ch=new WeakMap,wh=new WeakMap,Th=new WeakMap,Eh=new WeakMap,Dh=new WeakMap,Oh=new WeakMap,kh=new WeakMap,Ah=new WeakMap,jh=new WeakMap,Mh=new WeakMap,Nh=new WeakMap,Ph=new WeakMap,Fh=new WeakMap,Ih=new WeakMap,Lh=new WeakMap,Rh=new WeakMap,zh=new WeakMap,Bh=new WeakMap,Vh=new WeakMap,Hh=new WeakMap,Uh=new WeakMap,Wh=new WeakMap,Gh=new WeakMap,Kh=new WeakMap,qh=new WeakMap,Jh=new WeakMap,Yh=new WeakMap,Xh=new WeakMap,y(V,4,`input`,gh,H,vh),y(V,4,`hasFocus`,hh,H,yh),y(V,4,`title`,mh,H,bh),y(V,4,`type`,ph,H,xh),y(V,4,`name`,fh,H,Sh),y(V,4,`value`,dh,H,Ch),y(V,4,`size`,lh,H,wh),y(V,4,`filled`,ch,H,Th),y(V,4,`pill`,sh,H,Eh),y(V,4,`label`,oh,H,Dh),y(V,4,`helpText`,ah,H,Oh),y(V,4,`clearable`,ih,H,kh),y(V,4,`disabled`,rh,H,Ah),y(V,4,`placeholder`,nh,H,jh),y(V,4,`readonly`,th,H,Mh),y(V,4,`passwordToggle`,eh,H,Nh),y(V,4,`passwordVisible`,$m,H,Ph),y(V,4,`noSpinButtons`,Qm,H,Fh),y(V,4,`form`,Zm,H,Ih),y(V,4,`required`,Xm,H,Lh),y(V,4,`pattern`,Ym,H,Rh),y(V,4,`minlength`,Jm,H,zh),y(V,4,`maxlength`,qm,H,Bh),y(V,4,`min`,Km,H,Vh),y(V,4,`max`,Gm,H,Hh),y(V,4,`step`,Wm,H,Uh),y(V,4,`autocapitalize`,Um,H,Wh),y(V,4,`autocorrect`,Hm,H,Gh),y(V,4,`autocomplete`,Vm,H,Kh),y(V,4,`autofocus`,Bm,H,qh),y(V,4,`enterkeyhint`,zm,H,Jh),y(V,4,`spellcheck`,Rm,H,Yh),y(V,4,`inputmode`,Lm,H,Xh),y(V,1,`handleDisabledChange`,Im,H),y(V,1,`handleStepChange`,Fm,H),y(V,1,`handleValueChange`,Pm,H),y(V,5,`defaultValue`,uh,H),_(V,H),b(H,`styles`,[D,Ap,Nm]),b(H,`dependencies`,{"kk-icon":N}),b(H,`formAssociated`,!0),H.define(`kk-input`);var Zh=c`
  :host {
    display: block;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([hidden]) {
    display: none;
  }

  :host(:focus) {
    outline: none;
  }

  .option {
    position: relative;
    display: flex;
    align-items: center;
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-normal);
    line-height: var(--kk-line-height-normal);
    letter-spacing: var(--kk-letter-spacing-normal);
    color: var(--kk-color-neutral-700);
    padding: var(--kk-spacing-x-small) var(--kk-spacing-medium) var(--kk-spacing-x-small) var(--kk-spacing-x-small);
    transition: var(--kk-transition-fast) fill;
    cursor: pointer;
  }

  .option--hover:not(.option--current):not(.option--disabled) {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-1000);
  }

  .option--current,
  .option--current.option--disabled {
    background-color: var(--kk-color-primary-600);
    color: var(--kk-color-neutral-0);
    opacity: 1;
  }

  .option--disabled {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .option__label {
    flex: 1 1 auto;
    display: inline-block;
    line-height: var(--kk-line-height-dense);
  }

  .option .option__check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    visibility: hidden;
    padding-inline-end: var(--kk-spacing-2x-small);
  }

  .option--selected .option__check {
    visibility: visible;
  }

  .option__prefix,
  .option__suffix {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .option__prefix::slotted(*) {
    margin-inline-end: var(--kk-spacing-x-small);
  }

  .option__suffix::slotted(*) {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) .option {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`,Qh,$h,eg,tg,ng,rg,ig,ag,og,sg,cg,U,lg,ug,dg,fg,pg,mg,hg,gg=class extends (cg=j,sg=[al(`.option__label`)],og=[k()],ag=[k()],ig=[k()],rg=[O({reflect:!0})],ng=[O({attribute:!1})],tg=[O({type:Boolean,reflect:!0})],eg=[A(`disabled`)],$h=[A(`selected`)],Qh=[A(`value`)],cg){constructor(){super(...arguments),v(U,5,this),b(this,`isInitialized`,!1),x(this,lg,v(U,8,this)),v(U,11,this),x(this,ug,v(U,12,this,!1)),v(U,15,this),x(this,dg,v(U,16,this,!1)),v(U,19,this),x(this,fg,v(U,20,this,!1)),v(U,23,this),x(this,pg,v(U,24,this,``)),v(U,27,this),x(this,mg,v(U,28,this,!1)),v(U,31,this),x(this,hg,v(U,32,this,!1)),v(U,35,this)}connectedCallback(){super.connectedCallback(),this.setAttribute(`role`,`option`),this.setAttribute(`aria-selected`,`false`)}handleDefaultSlotChange(){this.isInitialized?customElements.whenDefined(`kk-select`).then(()=>{let e=this.closest(`kk-select`);e&&e.handleDefaultSlotChange()}):this.isInitialized=!0}handleMouseEnter(){this.hasHover=!0}handleMouseLeave(){this.hasHover=!1}handleDisabledChange(){this.setAttribute(`aria-disabled`,this.disabled?`true`:`false`)}handleSelectedChange(){this.setAttribute(`aria-selected`,this.selected?`true`:`false`)}handleValueChange(){typeof this.value!=`string`&&(this.value=String(this.value)),this.value.includes(` `)&&!this.custom&&(console.error(`Option values cannot include a space. All spaces have been replaced with underscores.`,this),this.value=this.value.replaceAll(` `,`_`))}getTextLabel(){let e=this.childNodes,t=``;return[...e].forEach(e=>{e.nodeType===Node.ELEMENT_NODE&&(e.hasAttribute(`slot`)||(t+=e.textContent)),e.nodeType===Node.TEXT_NODE&&(t+=e.textContent)}),t.trim()}render(){return m`
      <div
        part="base"
        class=${E({option:!0,"option--current":this.current,"option--disabled":this.disabled,"option--selected":this.selected,"option--hover":this.hasHover})}
        @mouseenter=${this.handleMouseEnter}
        @mouseleave=${this.handleMouseLeave}
      >
        <kk-icon part="checked-icon" class="option__check" name="check" library="system" aria-hidden="true"></kk-icon>
        <slot part="prefix" name="prefix" class="option__prefix"></slot>
        <slot part="label" class="option__label" @slotchange=${this.handleDefaultSlotChange}></slot>
        <slot part="suffix" name="suffix" class="option__suffix"></slot>
      </div>
    `}};U=g(cg),lg=new WeakMap,ug=new WeakMap,dg=new WeakMap,fg=new WeakMap,pg=new WeakMap,mg=new WeakMap,hg=new WeakMap,y(U,4,`defaultSlot`,sg,gg,lg),y(U,4,`current`,og,gg,ug),y(U,4,`selected`,ag,gg,dg),y(U,4,`hasHover`,ig,gg,fg),y(U,4,`value`,rg,gg,pg),y(U,4,`custom`,ng,gg,mg),y(U,4,`disabled`,tg,gg,hg),y(U,1,`handleDisabledChange`,eg,gg),y(U,1,`handleSelectedChange`,$h,gg),y(U,1,`handleValueChange`,Qh,gg),_(U,gg),b(gg,`styles`,[D,Zh]),b(gg,`dependencies`,{"kk-icon":N}),gg.define(`kk-option`);var _g=c`
  :host {
    --kk-password-strength-height: var(--kk-spacing-3x-small);
    --kk-password-strength-gap: var(--kk-spacing-3x-small);
    --kk-password-strength-track-color: var(--kk-color-neutral-200);
    --kk-password-strength-weak-color: var(--kk-color-danger-600);
    --kk-password-strength-fair-color: var(--kk-color-warning-600);
    --kk-password-strength-good-color: var(--kk-color-primary-600);
    --kk-password-strength-strong-color: var(--kk-color-success-600);

    display: block;
  }

  .forca {
    --forca-cor: var(--kk-password-strength-track-color);
  }

  .forca--weak {
    --forca-cor: var(--kk-password-strength-weak-color);
  }

  .forca--fair {
    --forca-cor: var(--kk-password-strength-fair-color);
  }

  .forca--good {
    --forca-cor: var(--kk-password-strength-good-color);
  }

  .forca--strong {
    --forca-cor: var(--kk-password-strength-strong-color);
  }

  .forca__medidor {
    display: flex;
    gap: var(--kk-password-strength-gap);
  }

  .forca__segmento {
    flex: 1 1 0;
    block-size: var(--kk-password-strength-height);
    border-radius: var(--kk-border-radius-pill);
    background-color: var(--kk-password-strength-track-color);
    transition: background-color var(--kk-transition-medium);
  }

  .forca__segmento--aceso {
    background-color: var(--forca-cor);
  }

  .forca__texto {
    margin-block-start: var(--kk-spacing-3x-small);
    color: var(--kk-color-text-muted);
    font-size: var(--kk-input-help-text-font-size-medium);
  }

  /* Vazio, o texto não guarda linha — mas fica no lugar, porque é a região viva. */
  .forca__texto--vazio {
    margin: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .forca__segmento {
      transition: none;
    }
  }

  @media (forced-colors: active) {
    .forca__segmento {
      border: solid 1px CanvasText;
    }

    .forca__segmento--aceso {
      background-color: Highlight;
    }
  }
`,vg=[`weak`,`fair`,`good`,`strong`],yg={minLength:1,extraLength:1,longPassword:1,lowercase:1,uppercase:1,numbers:1,special:1,multipleSpecial:1};function bg(e,t=8,n={}){if(e===``)return 0;let r={...yg,...n},i=e.match(/[^\dA-Za-z]/g)?.length??0;return[[e.length>=t,r.minLength],[e.length>=t+4,r.extraLength],[e.length>=16,r.longPassword],[/[a-z]/.test(e),r.lowercase],[/[A-Z]/.test(e),r.uppercase],[/\d/.test(e),r.numbers],[i>0,r.special],[i>1,r.multipleSpecial]].reduce((e,[t,n])=>e+(t?n:0),0)}function xg(e,t=[2,4,6]){if(e<=0)return null;let n=t.findIndex(t=>e<=t);return vg[n===-1?vg.length-1:n]??null}var Sg,Cg,wg,Tg,Eg,Dg,Og,kg,Ag,jg,Mg,W,Ng,Pg,Fg,Ig,Lg,Rg,zg,Bg,Vg,Hg,Ug=class extends (Mg=j,jg=[k()],Ag=[O({attribute:`for`})],kg=[O({attribute:!1})],Og=[O({attribute:`min-length`,type:Number})],Dg=[O({type:Number})],Eg=[O({converter:{fromAttribute:e=>(e??``).split(`,`).map(e=>Number(e.trim())).filter(Number.isFinite)}})],Tg=[O({attribute:!1})],wg=[O({attribute:!1})],Cg=[O({attribute:!1})],Sg=[O()],Mg){constructor(){super(...arguments),b(this,`localize`,new Xc(this)),b(this,`hasSlotController`,new Pl(this,`[default]`)),b(this,`campo`,null),x(this,Ng,v(W,8,this,``)),v(W,11,this),x(this,Pg,v(W,12,this,``)),v(W,15,this),x(this,Fg,v(W,16,this,``)),v(W,19,this),x(this,Ig,v(W,20,this,8)),v(W,23,this),x(this,Lg,v(W,24,this,4)),v(W,27,this),x(this,Rg,v(W,28,this,[2,4,6])),v(W,31,this),x(this,zg,v(W,32,this,{})),v(W,35,this),x(this,Bg,v(W,36,this)),v(W,39,this),x(this,Vg,v(W,40,this,{})),v(W,43,this),x(this,Hg,v(W,44,this,``)),v(W,47,this),b(this,`nivelAnterior`,null),b(this,`aoDigitar`,()=>{this.senhaDoCampo=String(this.campo?.value??``)})}get level(){return xg(this.score,this.thresholds)}get score(){let e=this.htmlFor?this.senhaDoCampo:this.value;return e===``?0:this.scorer?this.scorer(e):bg(e,this.minLength,this.weights)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.ligarCampo()}disconnectedCallback(){super.disconnectedCallback(),this.desligarCampo()}firstUpdated(){this.ligarCampo()}updated(e){super.updated(e),e.has(`htmlFor`)&&this.hasUpdated&&e.get(`htmlFor`)!==void 0&&this.ligarCampo();let t=this.level;t!==this.nivelAnterior&&(this.nivelAnterior=t,this.emit(`kk-strength-change`,{detail:{level:t,score:this.score}}))}ligarCampo(){if(this.desligarCampo(),!this.htmlFor)return;let e=this.getRootNode();this.campo=e.getElementById?.(this.htmlFor)??null,this.campo!==null&&(this.campo.addEventListener(`input`,this.aoDigitar),this.campo.addEventListener(`kk-input`,this.aoDigitar),this.aoDigitar())}desligarCampo(){this.campo?.removeEventListener(`input`,this.aoDigitar),this.campo?.removeEventListener(`kk-input`,this.aoDigitar),this.campo=null}textoDoNivel(e){return this.messages[e]??this.localize.term({weak:`passwordWeak`,fair:`passwordFair`,good:`passwordGood`,strong:`passwordStrong`}[e])}render(){let e=this.level,t=e===null?0:vg.indexOf(e)+1,n=Math.max(1,Math.round(this.segments)),r=Math.ceil(t/vg.length*n);return m`
      <div part="base" class=${E({forca:!0,[`forca--${e}`]:e!==null})}>
        <div
          part="meter"
          class="forca__medidor"
          role="meter"
          aria-label=${this.label||this.localize.term(`passwordStrength`)}
          aria-valuemin="0"
          aria-valuemax=${vg.length}
          aria-valuenow=${t}
          aria-valuetext=${e===null?h:this.textoDoNivel(e)}
        >
          ${Array.from({length:n},(e,t)=>m`<span
              part="segment"
              class=${E({forca__segmento:!0,"forca__segmento--aceso":t<r})}
            ></span>`)}
        </div>
        <div
          part="text"
          class=${E({forca__texto:!0,"forca__texto--vazio":e===null&&!this.hasSlotController.test(`[default]`)})}
          aria-live="polite"
        >
          ${e===null?m`<slot></slot>`:this.textoDoNivel(e)}
        </div>
      </div>
    `}};W=g(Mg),Ng=new WeakMap,Pg=new WeakMap,Fg=new WeakMap,Ig=new WeakMap,Lg=new WeakMap,Rg=new WeakMap,zg=new WeakMap,Bg=new WeakMap,Vg=new WeakMap,Hg=new WeakMap,y(W,4,`senhaDoCampo`,jg,Ug,Ng),y(W,4,`htmlFor`,Ag,Ug,Pg),y(W,4,`value`,kg,Ug,Fg),y(W,4,`minLength`,Og,Ug,Ig),y(W,4,`segments`,Dg,Ug,Lg),y(W,4,`thresholds`,Eg,Ug,Rg),y(W,4,`weights`,Tg,Ug,zg),y(W,4,`scorer`,wg,Ug,Bg),y(W,4,`messages`,Cg,Ug,Vg),y(W,4,`label`,Sg,Ug,Hg),_(W,Ug),b(Ug,`styles`,[D,_g]),Ug.define(`kk-password-strength`);var Wg=c`
  :host {
    --kk-progress-bar-height: 1rem;
    --kk-progress-bar-track-color: var(--kk-color-neutral-200);
    --kk-progress-bar-indicator-color: var(--kk-color-primary-600);
    --kk-progress-bar-label-color: var(--kk-color-neutral-0);

    display: block;
  }

  .progress-bar {
    position: relative;
    background-color: var(--kk-progress-bar-track-color);
    height: var(--kk-progress-bar-height);
    border-radius: var(--kk-border-radius-pill);
    box-shadow: inset var(--kk-shadow-small);
    overflow: hidden;
  }

  .progress-bar__indicator {
    height: 100%;
    font-family: var(--kk-font-sans);
    font-size: 12px;
    font-weight: var(--kk-font-weight-normal);
    background-color: var(--kk-progress-bar-indicator-color);
    color: var(--kk-progress-bar-label-color);
    text-align: center;
    line-height: var(--kk-progress-bar-height);
    white-space: nowrap;
    overflow: hidden;
    transition:
      400ms width,
      400ms background-color;
    user-select: none;
    -webkit-user-select: none;
  }

  /* Indeterminate */
  .progress-bar--indeterminate .progress-bar__indicator {
    position: absolute;
    animation: indeterminate 2.5s infinite cubic-bezier(0.37, 0, 0.63, 1);
  }

  .progress-bar--indeterminate.progress-bar--rtl .progress-bar__indicator {
    animation-name: indeterminate-rtl;
  }

  @media (forced-colors: active) {
    .progress-bar {
      outline: solid 1px SelectedItem;
      background-color: var(--kk-color-neutral-0);
    }

    .progress-bar__indicator {
      outline: solid 1px SelectedItem;
      background-color: SelectedItem;
    }
  }

  @keyframes indeterminate {
    0% {
      left: -50%;
      width: 50%;
    }
    75%,
    100% {
      left: 100%;
      width: 50%;
    }
  }

  @keyframes indeterminate-rtl {
    0% {
      right: -50%;
      width: 50%;
    }
    75%,
    100% {
      right: 100%;
      width: 50%;
    }
  }
`,Gg=`important`,Kg=` !`+Gg,qg=Vt(class extends Ht{constructor(e){if(super(e),e.type!==Bt.ATTRIBUTE||e.name!==`style`||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,n)=>{let r=e[n];return r==null?t:t+`${n=n.includes(`-`)?n:n.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,`-$&`).toLowerCase()}:${r};`},``)}update(e,[t]){let{style:n}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let e of this.ft)t[e]??(this.ft.delete(e),e.includes(`-`)?n.removeProperty(e):n[e]=null);for(let e in t){let r=t[e];if(r!=null){this.ft.add(e);let t=typeof r==`string`&&r.endsWith(Kg);e.includes(`-`)||t?n.setProperty(e,t?r.slice(0,-11):r,t?Gg:``):n[e]=r}}return Ne}}),Jg,Yg,Xg,Zg,Qg,$g,e_,t_,n_=class extends (Zg=j,Xg=[O({type:Number,reflect:!0})],Yg=[O({type:Boolean,reflect:!0})],Jg=[O()],Zg){constructor(){super(...arguments),b(this,`localize`,new Xc(this)),x(this,$g,v(Qg,8,this,0)),v(Qg,11,this),x(this,e_,v(Qg,12,this,!1)),v(Qg,15,this),x(this,t_,v(Qg,16,this,``)),v(Qg,19,this)}render(){return m`
      <div
        part="base"
        class=${E({"progress-bar":!0,"progress-bar--indeterminate":this.indeterminate,"progress-bar--rtl":this.localize.dir()===`rtl`})}
        role="progressbar"
        title=${w(this.title)}
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow=${this.indeterminate?0:this.value}
      >
        <div part="indicator" class="progress-bar__indicator" style=${qg({width:`${this.value}%`})}>
          ${this.indeterminate?``:m` <slot part="label" class="progress-bar__label"></slot> `}
        </div>
      </div>
    `}};Qg=g(Zg),$g=new WeakMap,e_=new WeakMap,t_=new WeakMap,y(Qg,4,`value`,Xg,n_,$g),y(Qg,4,`indeterminate`,Yg,n_,e_),y(Qg,4,`label`,Jg,n_,t_),_(Qg,n_),b(n_,`styles`,[D,Wg]),n_.define(`kk-progress-bar`);var r_=c`
  /*
   * A porcentagem é o VALOR do anel, e por isso ela é registrada: sem o
   * \`@property\`, uma custom property é texto, e um valor que não seja número
   * (\`50%\` no lugar de \`0.5\`) invalida o \`calc()\` do \`stroke-dashoffset\` — o
   * indicador some da tela **sem erro nenhum**. Registrada, o valor torto cai no
   * \`initial-value\` e o anel aparece vazio, que é o erro para o lado seguro.
   *
   * \`inherits: true\` porque quem escreve a porcentagem é o \`.progress-ring\` (o
   * componente a põe no \`style\` da base) e quem a lê é o \`circle\` lá dentro,
   * dois níveis abaixo.
   *
   * E é o registro que faz o navegador INTERPOLAR a porcentagem: é por isso que a
   * transição do indicador não está no \`stroke-dashoffset\` — ver a transição no
   * \`.progress-ring\`, abaixo.
   */
  @property --kk-progress-ring-percentage {
    syntax: '<number>';
    inherits: true;
    initial-value: 0;
  }

  :host {
    --kk-progress-ring-size: 128px;
    --kk-progress-ring-track-width: 4px;
    --kk-progress-ring-track-color: var(--kk-color-neutral-200);
    --kk-progress-ring-indicator-width: var(--kk-progress-ring-track-width);
    --kk-progress-ring-indicator-color: var(--kk-color-primary-600);
    --kk-progress-ring-indicator-transition-duration: 0.35s;

    display: inline-flex;
  }

  /*
   * A transição mora AQUI, e não no indicador, porque é aqui que a porcentagem
   * muda: quem a escreve é o \`style\` da base. O indicador só a lê — e como ela
   * é interpolada, o \`stroke-dashoffset\` dele é recalculado a cada quadro, sem
   * ninguém animar o \`stroke-dashoffset\` e sem ninguém calculá-lo em
   * JavaScript.
   */
  .progress-ring {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    position: relative;
    transition-property: --kk-progress-ring-percentage;
    transition-duration: var(--kk-progress-ring-indicator-transition-duration);
  }

  .progress-ring__image {
    width: var(--kk-progress-ring-size);
    height: var(--kk-progress-ring-size);
    rotate: -90deg;
    transform-origin: 50% 50%;
  }

  .progress-ring__track,
  .progress-ring__indicator {
    --kk-progress-ring-radius: calc(var(--kk-progress-ring-size) / 2 - max(var(--kk-progress-ring-track-width), var(--kk-progress-ring-indicator-width)) * 0.5);
    --kk-progress-ring-circumference: calc(var(--kk-progress-ring-radius) * 2 * 3.141592654);

    fill: none;
    r: var(--kk-progress-ring-radius);
    cx: calc(var(--kk-progress-ring-size) / 2);
    cy: calc(var(--kk-progress-ring-size) / 2);
  }

  .progress-ring__track {
    stroke: var(--kk-progress-ring-track-color);
    stroke-width: var(--kk-progress-ring-track-width);
  }

  .progress-ring__indicator {
    stroke: var(--kk-progress-ring-indicator-color);
    stroke-width: var(--kk-progress-ring-indicator-width);
    stroke-linecap: round;
    stroke-dasharray: var(--kk-progress-ring-circumference) var(--kk-progress-ring-circumference);
    stroke-dashoffset: calc(var(--kk-progress-ring-circumference) - var(--kk-progress-ring-percentage) * var(--kk-progress-ring-circumference));
  }

  .progress-ring__label {
    display: flex;
    align-items: center;
    justify-content: center;
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    text-align: center;
    user-select: none;
    -webkit-user-select: none;
  }
`,i_,a_,o_,s_,c_,l_,u_=class extends (o_=j,a_=[O({type:Number,reflect:!0})],i_=[O()],o_){constructor(){super(...arguments),b(this,`localize`,new Xc(this)),x(this,c_,v(s_,8,this,0)),v(s_,11,this),x(this,l_,v(s_,12,this,``)),v(s_,15,this)}render(){return m`
      <div
        part="base"
        class="progress-ring"
        role="progressbar"
        aria-label=${this.label.length>0?this.label:this.localize.term(`progress`)}
        aria-describedby="label"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="${this.value}"
        style="--kk-progress-ring-percentage: ${this.value/100}"
      >
        <svg class="progress-ring__image">
          <circle class="progress-ring__track"></circle>
          <circle class="progress-ring__indicator"></circle>
        </svg>

        <slot id="label" part="label" class="progress-ring__label"></slot>
      </div>
    `}};s_=g(o_),c_=new WeakMap,l_=new WeakMap,y(s_,4,`value`,a_,u_,c_),y(s_,4,`label`,i_,u_,l_),_(s_,u_),b(u_,`styles`,[D,r_]),u_.define(`kk-progress-ring`);var d_=c`
  :host {
    display: block;
    font-family: var(--kk-font-sans);
  }

  :host([variant='pills']) {
    position: sticky;
    inset-block-start: var(--kk-scrollspy-top, 0px);
    z-index: 1;
    background-color: var(--kk-scrollspy-background, var(--kk-page-background-color));
  }

  .scrollspy__titulo {
    display: block;
    margin-block-end: var(--kk-spacing-2x-small);
    font-size: var(--kk-font-size-small);
  }

  .scrollspy__itens {
    margin: 0;
    padding: 0;
    list-style: none;
  }

  .scrollspy__item {
    border: 0;
    background: none;
    color: var(--kk-color-neutral-700);
    font: inherit;
    font-size: var(--kk-font-size-small);
    cursor: pointer;
  }

  .scrollspy__item:hover,
  .scrollspy__item[aria-current] {
    color: var(--kk-scrollspy-color, var(--kk-primary-fg));
  }

  .scrollspy__item[aria-current] {
    font-weight: var(--kk-font-weight-semibold);
  }

  .scrollspy__item:focus-visible {
    outline: var(--kk-focus-ring);
    outline-offset: calc(-1 * var(--kk-focus-ring-width));
  }

  /* O sumário: em pé, com o fio do lado, mais forte na seção atual. */
  .scrollspy--list .scrollspy__item {
    inline-size: 100%;
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-small);
    border-inline-start: 2px solid var(--kk-color-neutral-200);
    line-height: var(--kk-line-height-dense);
    text-align: start;
  }

  .scrollspy--list .scrollspy__item[aria-current] {
    border-inline-start-color: var(--kk-scrollspy-color, var(--kk-primary-fg));
  }

  /* A fileira: uma linha só, que rola de lado. Grudada, duas linhas tomariam o lugar do texto no celular. */
  .scrollspy--pills .scrollspy__itens {
    position: relative;
    display: flex;
    gap: var(--kk-spacing-x-small);
    padding-block: var(--kk-spacing-x-small);
    overflow-x: auto;
    overscroll-behavior-x: contain;
    scrollbar-width: none;
  }

  .scrollspy--pills .scrollspy__itens::-webkit-scrollbar {
    display: none;
  }

  .scrollspy--pills .scrollspy__item {
    padding: var(--kk-spacing-2x-small) var(--kk-spacing-small);
    border: 1px solid var(--kk-color-neutral-200);
    border-radius: var(--kk-border-radius-pill);
    white-space: nowrap;
  }

  .scrollspy--pills .scrollspy__item:hover,
  .scrollspy--pills .scrollspy__item[aria-current] {
    border-color: var(--kk-scrollspy-color, var(--kk-primary-fg));
  }
`;function f_(e,t){return{top:Math.round(e.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(e.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function p_(e,t,n=`vertical`,r=`smooth`){let i=f_(e,t),a=i.top+t.scrollTop,o=i.left+t.scrollLeft,s=t.scrollLeft,c=t.scrollLeft+t.offsetWidth,l=t.scrollTop,u=t.scrollTop+t.offsetHeight;(n===`horizontal`||n===`both`)&&(o<s?t.scrollTo({left:o,behavior:r}):o+e.clientWidth>c&&t.scrollTo({left:o-t.offsetWidth+e.clientWidth,behavior:r})),(n===`vertical`||n===`both`)&&(a<l?t.scrollTo({top:a,behavior:r}):a+e.clientHeight>u&&t.scrollTo({top:a-t.offsetHeight+e.clientHeight,behavior:r}))}var m_=.3,h_=3,g_=0;function __(e){if(e.assignedSlot!==null)return e.assignedSlot;if(e.parentElement!==null)return e.parentElement;let t=e.getRootNode();return t instanceof ShadowRoot?t.host:null}var v_=12,y_,b_,x_,S_,C_,w_,T_,E_,G,D_,O_,k_,A_,j_,M_,N_,P_=class extends (E_=j,T_=[al(`.scrollspy__itens`)],w_=[O({type:Array})],C_=[O()],S_=[O()],x_=[O({reflect:!0})],b_=[O()],y_=[O({reflect:!0})],E_){constructor(){super(...arguments),b(this,`quadro`,0),b(this,`alvos`,[]),b(this,`rolagem`,null),b(this,`medidor`,null),b(this,`vigia`,null),b(this,`tamanho`,null),b(this,`escolhida`,!1),x(this,D_,v(G,8,this)),v(G,11,this),x(this,O_,v(G,12,this,[])),v(G,15,this),x(this,k_,v(G,16,this,``)),v(G,19,this),x(this,A_,v(G,20,this,``)),v(G,23,this),x(this,j_,v(G,24,this,`list`)),v(G,27,this),x(this,M_,v(G,28,this,``)),v(G,31,this),x(this,N_,v(G,32,this,``)),v(G,35,this),b(this,`agendar`,()=>{this.quadro===0&&(this.quadro=requestAnimationFrame(()=>{this.quadro=0,this.conferir()}))}),b(this,`soltar`,()=>{this.escolhida=!1})}connectedCallback(){super.connectedCallback(),document.addEventListener(`scroll`,this.agendar,{capture:!0,passive:!0}),window.addEventListener(`resize`,this.agendar);for(let e of[`wheel`,`touchmove`,`keydown`,`pointerdown`])window.addEventListener(e,this.soltar,{capture:!0,passive:!0});this.hasUpdated&&(this.medirABarra(),this.vigiar())}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener(`scroll`,this.agendar,{capture:!0}),window.removeEventListener(`resize`,this.agendar);for(let e of[`wheel`,`touchmove`,`keydown`,`pointerdown`])window.removeEventListener(e,this.soltar,{capture:!0});cancelAnimationFrame(this.quadro),this.quadro=0,this.medidor?.disconnect(),this.medidor=null,this.vigia?.disconnect(),this.vigia=null,this.tamanho?.disconnect(),this.tamanho=null,this.alvos=[]}updated(e){super.updated(e),e.has(`below`)&&this.medirABarra(),e.has(`titles`)&&this.vigiar(),e.has(`items`)&&(this.alvos=[],this.escolhida=!1,this.agendar()),e.has(`active`)&&this.mostrarAAtual()}medirABarra(){if(this.medidor?.disconnect(),this.medidor=null,this.below===``)return;let e=document.querySelector(this.below);e!==null&&(this.medidor=new ResizeObserver(()=>this.style.setProperty(`--kk-scrollspy-top`,`${e.offsetHeight}px`)),this.medidor.observe(e))}vigiar(){this.vigia?.disconnect(),this.tamanho?.disconnect(),this.vigia=null,this.tamanho=null,this.titles!==``&&this.parentElement!==null&&(this.vigia=new MutationObserver(this.agendar),this.vigia.observe(this.parentElement,{childList:!0,characterData:!0,subtree:!0}),this.tamanho=new ResizeObserver(this.agendar),this.tamanho.observe(this),this.agendar())}acharOsTitulos(){let e=[...this.parentElement?.querySelectorAll(this.titles)??[]].filter(e=>e.getClientRects().length>0),t=e.map(e=>(e.id===``&&(g_+=1,e.id=`kk-secao-${g_}`),{id:e.id,label:e.textContent.trim()}));this.alvos=e,this.acharARolagem();let{caixa:n,altura:r}=this.medidas(),i=n.scrollHeight-this.offsetHeight<=r||t.length<h_?[]:t;return i.length===this.items.length&&i.every((e,t)=>e.id===this.items[t].id&&e.label===this.items[t].label)?!0:(this.items=i,i.length===0&&(this.active=``),!1)}medidas(){return this.rolagem===null?{caixa:document.documentElement,alto:0,altura:window.innerHeight}:{caixa:this.rolagem,alto:this.rolagem.getBoundingClientRect().top,altura:this.rolagem.clientHeight}}procurar(e){let t=`#${CSS.escape(e)}`;for(let e=this.parentElement;e!==null;e=e.parentElement){let n=e.querySelector(t);if(n!==null)return n}return this.getRootNode().querySelector(t)}acharOsAlvos(){this.alvos.length===this.items.length&&this.alvos.every(e=>e.isConnected)||(this.alvos=this.items.map(e=>this.procurar(e.id)).filter(e=>e!==null),this.acharARolagem())}acharARolagem(){if(this.rolagem=null,this.alvos.length!==0){for(let e=__(this.alvos[0]);e!==null&&e!==document.body&&e!==document.documentElement;e=__(e))if(e instanceof HTMLElement&&/auto|scroll/.test(getComputedStyle(e).overflowY)){this.rolagem=e;break}}}conferir(){if(this.titles===``)this.acharOsAlvos();else if(!this.acharOsTitulos()||this.items.length===0)return;if(this.escolhida||this.alvos.length===0)return;let{caixa:e,alto:t,altura:n}=this.medidas(),r=e.scrollHeight-n-e.scrollTop,i=e.scrollTop>0?Math.max(n*m_,n-r):n*m_,a=e=>e.getBoundingClientRect().top-t<=i;if(this.titles!==``&&!a(this.alvos[0])){this.active=``;return}let o=this.alvos[0];for(let e of this.alvos)a(e)&&(o=e);this.active=e.scrollTop>0?o.id:this.alvos[0].id}mostrarAAtual(){if(this.variant!==`pills`)return;let e=this.fileira?.querySelector(`[aria-current]`)??null;this.fileira!==null&&e!==null&&p_(e,this.fileira,`horizontal`,Md()?`auto`:`smooth`)}irPara(e){this.titles===``&&this.acharOsAlvos();let t=this.alvos.find(t=>t.id===e);if(t===void 0)return;this.escolhida=!0,this.active=e;let n=this.variant===`pills`?(Number.parseFloat(getComputedStyle(this).top)||0)+this.offsetHeight+v_:Number.parseFloat(getComputedStyle(t).scrollMarginTop)||0,{alto:r}=this.medidas();(this.rolagem??window).scrollBy({top:t.getBoundingClientRect().top-r-n,behavior:Md()?`auto`:`smooth`}),t.hasAttribute(`tabindex`)||t.setAttribute(`tabindex`,`-1`),t.focus({preventScroll:!0})}render(){return this.titles!==``&&this.items.length===0?h:m`
      <nav part="base" class="scrollspy scrollspy--${this.variant}" aria-label=${this.label||h}>
        ${this.variant===`list`&&this.label!==``?m`<strong part="heading" class="scrollspy__titulo" aria-hidden="true">${this.label}</strong>`:h}
        <ul class="scrollspy__itens">
          ${this.items.map(e=>m`
              <li>
                <button
                  part="item"
                  type="button"
                  class="scrollspy__item"
                  aria-current=${e.id===this.active?`location`:h}
                  @click=${()=>this.irPara(e.id)}
                >
                  ${e.label}
                </button>
              </li>
            `)}
        </ul>
      </nav>
    `}};G=g(E_),D_=new WeakMap,O_=new WeakMap,k_=new WeakMap,A_=new WeakMap,j_=new WeakMap,M_=new WeakMap,N_=new WeakMap,y(G,4,`fileira`,T_,P_,D_),y(G,4,`items`,w_,P_,O_),y(G,4,`titles`,C_,P_,k_),y(G,4,`label`,S_,P_,A_),y(G,4,`variant`,x_,P_,j_),y(G,4,`below`,b_,P_,M_),y(G,4,`active`,y_,P_,N_),_(G,P_),b(P_,`styles`,[D,d_]),P_.define(`kk-scrollspy`);var F_=c`
  :host {
    display: inline-block;
  }

  .tag {
    display: flex;
    align-items: center;
    border: solid 1px;
    line-height: 1;
    white-space: nowrap;
    user-select: none;
    -webkit-user-select: none;
  }

  .tag__remove::part(base) {
    color: inherit;
    padding: 0;
  }

  /* A cor é a do tema (styles/tema.styles.ts): uma regra para todos os papéis. */
  .tag:not(.tag--text) {
    background-color: var(--kk-tema-bg-subtle);
    border-color: var(--kk-tema-border);
    color: var(--kk-tema-fg-emphasis);
  }

  .tag:not(.tag--text):active > kk-icon-button {
    color: var(--kk-tema-fg);
  }

  /*
   * Modificadores de tamanho
   */

  .tag--small {
    font-size: var(--kk-button-font-size-small);
    height: calc(var(--kk-input-height-small) * 0.8);
    line-height: calc(var(--kk-input-height-small) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-small);
    padding: 0 var(--kk-spacing-x-small);
  }

  .tag--medium {
    font-size: var(--kk-button-font-size-medium);
    height: calc(var(--kk-input-height-medium) * 0.8);
    line-height: calc(var(--kk-input-height-medium) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-medium);
    padding: 0 var(--kk-spacing-small);
  }

  .tag--large {
    font-size: var(--kk-button-font-size-large);
    height: calc(var(--kk-input-height-large) * 0.8);
    line-height: calc(var(--kk-input-height-large) - var(--kk-input-border-width) * 2);
    border-radius: var(--kk-input-border-radius-large);
    padding: 0 var(--kk-spacing-medium);
  }

  .tag__remove {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  /*
   * Modificador pill
   */

  .tag--pill {
    border-radius: var(--kk-border-radius-pill);
  }
`,I_,L_,R_,z_,B_,V_,H_,U_,W_,G_,K_,q_,J_=class extends (V_=j,B_=[O({reflect:!0})],z_=[O({reflect:!0})],R_=[O({reflect:!0})],L_=[O({type:Boolean,reflect:!0})],I_=[O({type:Boolean})],V_){constructor(){super(...arguments),b(this,`localize`,new Xc(this)),x(this,U_,v(H_,8,this,``)),v(H_,11,this),x(this,W_,v(H_,12,this,`neutral`)),v(H_,15,this),x(this,G_,v(H_,16,this,`medium`)),v(H_,19,this),x(this,K_,v(H_,20,this,!1)),v(H_,23,this),x(this,q_,v(H_,24,this,!1)),v(H_,27,this)}handleRemoveClick(){this.emit(`kk-remove`)}render(){let e=el(this.tema,this.variant),t=!e&&this.variant===`text`;return m`
      <span
        part="base"
        class=${E({tag:!0,[`tema--${e??`neutral`}`]:!t,"tag--text":t,"tag--small":this.size===`small`,"tag--medium":this.size===`medium`,"tag--large":this.size===`large`,"tag--pill":this.pill,"tag--removable":this.removable})}
      >
        <slot part="content" class="tag__content"></slot>

        ${this.removable?m`
              <kk-icon-button
                part="remove-button"
                exportparts="base:remove-button__base"
                name="x"
                library="system"
                label=${this.localize.term(`remove`)}
                class="tag__remove"
                @click=${this.handleRemoveClick}
                tabindex="-1"
              ></kk-icon-button>
            `:``}
      </span>
    `}};H_=g(V_),U_=new WeakMap,W_=new WeakMap,G_=new WeakMap,K_=new WeakMap,q_=new WeakMap,y(H_,4,`tema`,B_,J_,U_),y(H_,4,`variant`,z_,J_,W_),y(H_,4,`size`,R_,J_,G_),y(H_,4,`pill`,L_,J_,K_),y(H_,4,`removable`,I_,J_,q_),_(H_,J_),b(J_,`styles`,[D,tl,F_]),b(J_,`dependencies`,{"kk-icon-button":I});var Y_=c`
  :host {
    display: block;
  }

  /** O popup. */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;
  }

  /*
   * Abrir e fechar a lista é CSS: opacidade e escala no painel do popup, com o @starting-style
   * dando o ponto de partida quando ele entra no top layer. A origem da escala vem do lado que
   * o posicionador escolheu (data-current-placement), e é por isso que o componente só desativa
   * o popup depois da transição. Quem espera o fim é o componente, pelo getAnimations().
   */
  .select::part(popup) {
    opacity: 0;
    scale: 0.9;
    transition:
      opacity var(--kk-select-transition, var(--kk-transition-fast)) ease,
      scale var(--kk-select-transition, var(--kk-transition-fast)) ease;
  }

  .select--open::part(popup) {
    opacity: 1;
    scale: 1;
  }

  @starting-style {
    .select--open::part(popup) {
      opacity: 0;
      scale: 0.9;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .select::part(popup) {
      transition: none;
    }
  }

  .select[data-current-placement^='top']::part(popup) {
    transform-origin: bottom;
  }

  .select[data-current-placement^='bottom']::part(popup) {
    transform-origin: top;
  }

  /* Combobox */
  .select__combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    position: relative;
    align-items: center;
    justify-content: start;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    overflow: hidden;
    cursor: pointer;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
  }

  .select__display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    color: var(--kk-input-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;
  }

  .select__display-input::placeholder {
    color: var(--kk-input-placeholder-color);
  }

  .select:not(.select--disabled):hover .select__display-input {
    color: var(--kk-input-color-hover);
  }

  .select__display-input:focus {
    outline: none;
  }

  /* Com multiple, o campo de exibição fica escondido da vista. */
  .select--multiple:not(.select--placeholder-visible, .select--searchable) .select__display-input {
    position: absolute;
    z-index: -1;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  /* Com a procura, o cursor de texto; com multiple, o campo vem depois das etiquetas e divide a linha com elas. */
  .select--searchable:not(.select--disabled) .select__display-input {
    cursor: text;
  }

  .select--searchable.select--multiple .select__tags {
    flex: 0 1 auto;
    min-width: 0;
  }

  .select--searchable.select--multiple .select__display-input {
    order: 1;
    flex: 1 1 4rem;
    width: auto;
    min-width: 4rem;
  }

  .select--searchable.select--multiple:not(.select--placeholder-visible) .select__display-input {
    margin-inline-start: var(--kk-spacing-x-small);
  }

  .select--searchable.select--multiple :is(.select__clear, .select__suffix, .select__expand-icon) {
    order: 2;
  }

  .select__value-input {
    position: absolute;
    inset-block-start: 0;
    inset-inline-start: 0;
    width: 100%;
    height: 100%;
    padding: 0;
    margin: 0;
    opacity: 0;
    z-index: -1;
  }

  .select__tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    margin-inline-start: var(--kk-spacing-2x-small);
  }

  .select__tags::slotted(kk-tag) {
    cursor: pointer !important;
  }

  .select--disabled .select__tags,
  .select--disabled .select__tags::slotted(kk-tag) {
    cursor: not-allowed !important;
  }

  /* Select padrão */
  .select--standard .select__combobox {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  .select--standard.select--disabled .select__combobox {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    color: var(--kk-input-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  .select--standard:not(.select--disabled).select--open .select__combobox,
  .select--standard:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  /* Select preenchido */
  .select--filled .select__combobox {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  .select--filled:hover:not(.select--disabled) .select__combobox {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  .select--filled.select--disabled .select__combobox {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .select--filled:not(.select--disabled).select--open .select__combobox,
  .select--filled:not(.select--disabled).select--focused .select__combobox {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
  }

  /* Sizes */
  .select--small .select__combobox {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
    min-height: var(--kk-input-height-small);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-small);
  }

  .select--small .select__clear {
    margin-inline-start: var(--kk-input-spacing-small);
  }

  .select--small .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-small);
  }

  .select--small.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-block: 2px;
    padding-inline-start: 0;
  }

  .select--small .select__tags {
    gap: 2px;
  }

  .select--medium .select__combobox {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
    min-height: var(--kk-input-height-medium);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-medium);
  }

  .select--medium .select__clear {
    margin-inline-start: var(--kk-input-spacing-medium);
  }

  .select--medium .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-medium);
  }

  .select--medium.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 3px;
  }

  .select--medium .select__tags {
    gap: 3px;
  }

  .select--large .select__combobox {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
    min-height: var(--kk-input-height-large);
    padding-block: 0;
    padding-inline: var(--kk-input-spacing-large);
  }

  .select--large .select__clear {
    margin-inline-start: var(--kk-input-spacing-large);
  }

  .select--large .select__prefix::slotted(*) {
    margin-inline-end: var(--kk-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__prefix::slotted(*) {
    margin-inline-start: var(--kk-input-spacing-large);
  }

  .select--large.select--multiple:not(.select--placeholder-visible) .select__combobox {
    padding-inline-start: 0;
    padding-block: 4px;
  }

  .select--large .select__tags {
    gap: 4px;
  }

  /* Pills */
  .select--pill.select--small .select__combobox {
    border-radius: var(--kk-input-height-small);
  }

  .select--pill.select--medium .select__combobox {
    border-radius: var(--kk-input-height-medium);
  }

  .select--pill.select--large .select__combobox {
    border-radius: var(--kk-input-height-large);
  }

  /* Prefixo e sufixo. */
  .select__prefix,
  .select__suffix {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--kk-input-placeholder-color);
  }

  .select__suffix::slotted(*) {
    margin-inline-start: var(--kk-spacing-small);
  }

  /* Botão de limpar */
  .select__clear {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: inherit;
    color: var(--kk-input-icon-color);
    border: none;
    background: none;
    padding: 0;
    transition: var(--kk-transition-fast) color;
    cursor: pointer;
  }

  .select__clear:hover {
    color: var(--kk-input-icon-color-hover);
  }

  .select__clear:focus {
    outline: none;
  }

  /* Ícone de expandir */
  .select__expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    transition: var(--kk-transition-medium) rotate ease;
    rotate: 0;
    margin-inline-start: var(--kk-spacing-small);
  }

  .select--open .select__expand-icon {
    rotate: -180deg;
  }

  /* Listbox */
  .select__listbox {
    display: block;
    position: relative;
    font-family: var(--kk-font-sans);
    font-size: var(--kk-font-size-medium);
    font-weight: var(--kk-font-weight-normal);
    box-shadow: var(--kk-shadow-large);
    background: var(--kk-panel-background-color);
    border: solid var(--kk-panel-border-width) var(--kk-panel-border-color);
    border-radius: var(--kk-border-radius-medium);
    padding-block: var(--kk-spacing-x-small);
    padding-inline: 0;
    overflow: auto;
    overscroll-behavior: none;

    /* Obedece ao tamanho automático do popup. */
    max-width: var(--kk-popup-auto-size-available-width);
    max-height: var(--kk-popup-auto-size-available-height);
  }

  .select__listbox ::slotted(kk-divider) {
    --kk-divider-spacing: var(--kk-spacing-x-small);
  }

  .select__listbox ::slotted(small) {
    display: block;
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-text-muted);
    padding-block: var(--kk-spacing-2x-small);
    padding-inline: var(--kk-spacing-x-large);
  }

  .select__mensagem,
  .select__digitado {
    padding-block: var(--kk-spacing-x-small);
    padding-inline: var(--kk-spacing-medium);
    line-height: var(--kk-line-height-dense);
  }

  .select__mensagem {
    color: var(--kk-color-text-muted);
  }

  .select__digitado {
    color: var(--kk-color-neutral-700);
    cursor: pointer;
    overflow-wrap: anywhere;
  }

  .select__digitado:hover {
    background-color: var(--kk-color-neutral-100);
    color: var(--kk-color-neutral-1000);
  }

  /* Só para o leitor de tela. */
  .select__aviso {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    .select--focused .select__combobox,
    .select--open .select__combobox {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,X_=class extends Ht{constructor(e){if(super(e),this.it=h,e.type!==Bt.CHILD)throw Error(this.constructor.directiveName+`() can only be used in child bindings`)}render(e){if(e===h||e==null)return this._t=void 0,this.it=e;if(e===Ne)return e;if(typeof e!=`string`)throw Error(this.constructor.directiveName+`() called with a non-string value`);if(e===this.it)return this._t;this.it=e;let t=[e];return t.raw=t,this._t={_$litType$:this.constructor.resultType,strings:t,values:[]}}};X_.directiveName=`unsafeHTML`,X_.resultType=1;var Z_=Vt(X_),Q_=c`
  :host {
    --kk-popup-arrow-color: var(--kk-color-neutral-1000);
    --kk-popup-arrow-size: 6px;

    /*
     * Estas contas descontam o tamanho da seta depois do giro de 45º. A constante 0,7071 é o
     * sen(45), que dá a diagonal do contêiner da seta depois de girado.
     */
    --kk-popup-arrow-size-diagonal: calc(var(--kk-popup-arrow-size) * 0.7071);
    --kk-popup-arrow-padding-offset: calc(var(--kk-popup-arrow-size-diagonal) - var(--kk-popup-arrow-size));

    display: contents;
  }

  /*
   * O popup e a ponte de hover moram na camada superior, pela Popover API: é o que os livra de serem
   * cortados pelo overflow de um ancestral ou presos no transform dele. Os estilos que o navegador dá a um
   * popover são de painel avulso, e por isso os dois elementos são despidos deles primeiro.
   */
  .popup,
  .popup-hover-bridge {
    margin: 0;
    border: none;
    padding: 0;
    width: auto;
    height: auto;
    overflow: visible;
    color: inherit;
    background: transparent;
  }

  .popup {
    position: fixed;
    inset: auto;
    isolation: isolate;
    max-width: var(--kk-popup-auto-size-available-width, none);
    max-height: var(--kk-popup-auto-size-available-height, none);
  }

  /* A âncora saiu de vista pela rolagem: não há mais o que apontar, e o popup sai do caminho. */
  :host([data-anchor-hidden]) .popup,
  :host([data-anchor-hidden]) .popup-hover-bridge {
    visibility: hidden;
  }

  .popup__arrow {
    position: absolute;
    width: calc(var(--kk-popup-arrow-size-diagonal) * 2);
    height: calc(var(--kk-popup-arrow-size-diagonal) * 2);
    rotate: 45deg;
    background: var(--kk-popup-arrow-color);
    z-index: -1;
  }

  /* Ponte de hover */
  .popup-hover-bridge {
    position: fixed;
    inset: 0;
    clip-path: polygon(
      var(--kk-popup-hover-bridge-top-left-x, 0) var(--kk-popup-hover-bridge-top-left-y, 0),
      var(--kk-popup-hover-bridge-top-right-x, 0) var(--kk-popup-hover-bridge-top-right-y, 0),
      var(--kk-popup-hover-bridge-bottom-right-x, 0) var(--kk-popup-hover-bridge-bottom-right-y, 0),
      var(--kk-popup-hover-bridge-bottom-left-x, 0) var(--kk-popup-hover-bridge-bottom-left-y, 0)
    );
  }

  /*
   * O Safari sem a API de popover (antes do 17): nada esconde o [popover]
   * fechado, e não há camada do topo. O estado aberto é o atributo que o
   * internal/popover.ts escreve, e a camada é o z-index dos menus.
   */
  @supports not selector(:popover-open) {
    .popup:not([data-popover-aberto]),
    .popup-hover-bridge:not([data-popover-aberto]) {
      display: none;
    }

    .popup,
    .popup-hover-bridge {
      z-index: var(--kk-z-index-dropdown);
    }
  }
`,$_=typeof HTMLElement<`u`&&typeof HTMLElement.prototype.showPopover==`function`,e1=`data-popover-aberto`;function t1(e){return $_?e.matches(`:popover-open`):e.hasAttribute(e1)}function n1(e){t1(e)||($_?e.showPopover():e.setAttribute(e1,``))}function r1(e){t1(e)&&($_?e.hidePopover():e.removeAttribute(e1))}var i1={top:`bottom`,bottom:`top`,left:`right`,right:`left`};function a1(e){return e.split(`-`)[0]}function o1(e){return e.split(`-`)[1]}function s1(e){return e===`top`||e===`bottom`}function c1(e){let t=o1(e),n=i1[a1(e)];return t===void 0?n:`${n}-${t}`}function l1(e,t){let n={esquerda:0,topo:0,direita:window.innerWidth,base:window.innerHeight},r=e===void 0?[]:Array.isArray(e)?e:[e];for(let e of r){let t=e.getBoundingClientRect();n.esquerda=Math.max(n.esquerda,t.left),n.topo=Math.max(n.topo,t.top),n.direita=Math.min(n.direita,t.right),n.base=Math.min(n.base,t.bottom)}return{esquerda:n.esquerda+t,topo:n.topo+t,direita:n.direita-t,base:n.base-t}}function u1(e,t,n,r,i,a){let o=a1(r),s=o1(r),c=0,l=0;return s1(o)?(l=o===`top`?e.top-n-i:e.bottom+i,c=s===`start`?e.left:s===`end`?e.right-t:e.left+(e.width-t)/2,c+=a):(c=o===`left`?e.left-t-i:e.right+i,l=s===`start`?e.top:s===`end`?e.bottom-n:e.top+(e.height-n)/2,l+=a),{x:c,y:l}}function d1(e,t,n,r,i){return Math.max(0,i.esquerda-e)+Math.max(0,i.topo-t)+Math.max(0,e+n-i.direita)+Math.max(0,t+r-i.base)}function f1(e,t,n,r,i,a){switch(i){case`top`:return Math.max(0,a.topo-t);case`bottom`:return Math.max(0,t+r-a.base);case`left`:return Math.max(0,a.esquerda-e);case`right`:return Math.max(0,e+n-a.direita)}}function p1(e,t,n,r){let i=r.direita-r.esquerda,a=r.base-r.topo;switch(t){case`top`:return{largura:i,altura:e.top-r.topo-n};case`bottom`:return{largura:i,altura:r.base-e.bottom-n};case`left`:return{largura:e.left-r.esquerda-n,altura:a};case`right`:return{largura:r.direita-e.right-n,altura:a}}}function m1(e){let t=e.contextElement??(e instanceof Element?e:void 0);if(t===void 0)return!1;let n=t.getBoundingClientRect();if(n.width===0&&n.height===0)return!0;for(let e=t.parentElement;e!==null;e=e.parentElement){let t=getComputedStyle(e);if(!/auto|scroll|hidden|clip/.test(t.overflow+t.overflowX+t.overflowY))continue;let r=e.getBoundingClientRect();if(n.bottom<=r.top||n.top>=r.bottom||n.right<=r.left||n.left>=r.right)return!0}return!1}function h1(e,t,n){let r=n.distancia??0,i=n.desvio??0,a=e.getBoundingClientRect();if(n.espelhar!==void 0){let e=n.espelhar===`width`||n.espelhar===`both`,r=n.espelhar===`height`||n.espelhar===`both`;t.style.width=e?`${a.width}px`:``,t.style.height=r?`${a.height}px`:``}else t.style.width=``,t.style.height=``;let o=t.offsetWidth,s=t.offsetHeight,c=n.posicionamento,l=l1(n.virarLimite,n.virarPreenchimento??0);if(n.virar===!0){let e=[n.posicionamento,...n.virarAlternativas??[c1(n.posicionamento)]],t=n.posicionamento,u=1/0,d=!1;for(let n of e){let{x:e,y:c}=u1(a,o,s,n,r,i);if(f1(e,c,o,s,a1(n),l)===0){t=n,d=!0;break}let f=d1(e,c,o,s,l);f<u&&(u=f,t=n)}c=d||(n.virarEstrategia??`melhor-encaixe`)===`melhor-encaixe`?t:n.posicionamento}let u=a1(c),{x:d,y:f}=u1(a,o,s,c,r,i);if(n.deslizar===!0){let e=l1(n.deslizarLimite,n.deslizarPreenchimento??0);s1(u)?d=Math.min(Math.max(d,e.esquerda),Math.max(e.esquerda,e.direita-o)):f=Math.min(Math.max(f,e.topo),Math.max(e.topo,e.base-s))}let p=n.medirEspaco===!0?p1(a,u,r,l1(n.medirLimite,n.medirPreenchimento??0)):{largura:1/0,altura:1/0},ee={};if(n.seta!==void 0){let e=n.setaPreenchimento??0,t=s1(u)?n.seta.offsetWidth:n.seta.offsetHeight;if(s1(u)){let n=a.left+a.width/2-d-t/2;ee.x=Math.min(Math.max(n,e),o-t-e)}else{let n=a.top+a.height/2-f-t/2;ee.y=Math.min(Math.max(n,e),s-t-e)}}return{x:Math.round(d),y:Math.round(f),posicionamento:c,espacoLivre:p,ancoraOculta:m1(e),seta:ee}}function g1(e,t,n){let r=e.contextElement??(e instanceof Element?e:void 0),i=[window];for(let e=r?.parentElement??null;e!==null;e=e.parentElement){let t=getComputedStyle(e);/auto|scroll|overlay/.test(t.overflow+t.overflowX+t.overflowY)&&i.push(e)}for(let e of i)e.addEventListener(`scroll`,n,{passive:!0,capture:!0});window.addEventListener(`resize`,n,{passive:!0});let a=new ResizeObserver(n);return r!==void 0&&a.observe(r),a.observe(t),n(),()=>{for(let e of i)e.removeEventListener(`scroll`,n,{capture:!0});window.removeEventListener(`resize`,n),a.disconnect()}}function _1(e){return(Array.isArray(e)?e:String(e).split(` `)).map(e=>e.trim()).filter(e=>e!==``)}function v1(e){return typeof e==`object`&&!!e&&`getBoundingClientRect`in e&&(`contextElement`in e?e.contextElement instanceof Element:!0)}var y1,b1,x1,S1,C1,w1,T1,E1,D1,O1,k1,A1,j1,M1,N1,P1,F1,I1,L1,R1,z1,B1,V1,H1,U1,K,W1,G1,K1,q1,J1,Y1,X1,Z1,Q1,$1,e0,t0,n0,r0,i0,a0,o0,s0,c0,l0,u0,d0,f0,p0,q=class extends (U1=j,H1=[al(`.popup`)],V1=[al(`.popup__arrow`)],B1=[al(`.popup-hover-bridge`)],z1=[O()],R1=[O({type:Boolean,reflect:!0})],L1=[O({reflect:!0})],I1=[O({type:Number})],F1=[O({type:Number})],P1=[O({type:Boolean})],N1=[O({attribute:`arrow-placement`})],M1=[O({attribute:`arrow-padding`,type:Number})],j1=[O({type:Boolean})],A1=[O({attribute:`flip-fallback-placements`,converter:{fromAttribute:e=>e.split(` `).map(e=>e.trim()).filter(e=>e!==``),toAttribute:e=>e.join(` `)}})],k1=[O({attribute:`flip-fallback-strategy`})],O1=[O({type:Object})],D1=[O({attribute:`flip-padding`,type:Number})],E1=[O({type:Boolean})],T1=[O({type:Object})],w1=[O({attribute:`shift-padding`,type:Number})],C1=[O({attribute:`auto-size`})],S1=[O()],x1=[O({type:Object})],b1=[O({attribute:`auto-size-padding`,type:Number})],y1=[O({attribute:`hover-bridge`,type:Boolean})],U1){constructor(){super(...arguments),b(this,`anchorEl`),b(this,`cleanup`),b(this,`localize`,new Xc(this)),x(this,W1,v(K,8,this)),v(K,11,this),x(this,G1,v(K,12,this)),v(K,15,this),x(this,K1,v(K,16,this)),v(K,19,this),x(this,q1,v(K,20,this)),v(K,23,this),x(this,J1,v(K,24,this,!1)),v(K,27,this),x(this,Y1,v(K,28,this,`top`)),v(K,31,this),x(this,X1,v(K,32,this,0)),v(K,35,this),x(this,Z1,v(K,36,this,0)),v(K,39,this),x(this,Q1,v(K,40,this,!1)),v(K,43,this),x(this,$1,v(K,44,this,`anchor`)),v(K,47,this),x(this,e0,v(K,48,this,10)),v(K,51,this),x(this,t0,v(K,52,this,!1)),v(K,55,this),x(this,n0,v(K,56,this,``)),v(K,59,this),x(this,r0,v(K,60,this,`best-fit`)),v(K,63,this),x(this,i0,v(K,64,this)),v(K,67,this),x(this,a0,v(K,68,this,0)),v(K,71,this),x(this,o0,v(K,72,this,!1)),v(K,75,this),x(this,s0,v(K,76,this)),v(K,79,this),x(this,c0,v(K,80,this,0)),v(K,83,this),x(this,l0,v(K,84,this)),v(K,87,this),x(this,u0,v(K,88,this)),v(K,91,this),x(this,d0,v(K,92,this)),v(K,95,this),x(this,f0,v(K,96,this,0)),v(K,99,this),x(this,p0,v(K,100,this,!1)),v(K,103,this),b(this,`updateHoverBridge`,()=>{if(this.hoverBridge&&this.anchorEl){let e=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),n=this.placement.includes(`top`)||this.placement.includes(`bottom`),r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=0;n?e.top<t.top?(r=e.left,i=e.bottom,a=e.right,o=e.bottom,s=t.left,c=t.top,l=t.right,u=t.top):(r=t.left,i=t.bottom,a=t.right,o=t.bottom,s=e.left,c=e.top,l=e.right,u=e.top):e.left<t.left?(r=e.right,i=e.top,a=t.left,o=t.top,s=e.right,c=e.bottom,l=t.left,u=t.bottom):(r=t.right,i=t.top,a=e.left,o=e.top,s=t.right,c=t.bottom,l=e.left,u=e.bottom),this.style.setProperty(`--kk-popup-hover-bridge-top-left-x`,`${r}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-left-y`,`${i}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-x`,`${a}px`),this.style.setProperty(`--kk-popup-hover-bridge-top-right-y`,`${o}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-x`,`${s}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-left-y`,`${c}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-x`,`${l}px`),this.style.setProperty(`--kk-popup-hover-bridge-bottom-right-y`,`${u}px`)}})}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(e){super.updated(e),(e.has(`active`)||e.has(`hoverBridge`))&&this.syncTopLayer(),e.has(`active`)&&(this.active?this.start():this.stop()),e.has(`anchor`)&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}syncTopLayer(){if(!this.isConnected||!this.popup||!this.hoverBridgeEl)return;let e=this.active&&this.hoverBridge;e&&!t1(this.hoverBridgeEl)&&r1(this.popup),e?n1(this.hoverBridgeEl):r1(this.hoverBridgeEl),this.active?n1(this.popup):r1(this.popup)}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor==`string`){let e=this.getRootNode();this.anchorEl=e.getElementById(this.anchor)}else this.anchorEl=this.anchor instanceof Element||v1(this.anchor)?this.anchor:this.querySelector(`[slot="anchor"]`);this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.active&&this.start()}start(){!this.anchorEl||!this.active||(this.cleanup=g1(this.anchorEl,this.popup,()=>{this.reposition()}))}async stop(){return new Promise(e=>{this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute(`data-current-placement`),this.removeAttribute(`data-anchor-hidden`),this.style.removeProperty(`--kk-popup-auto-size-available-width`),this.style.removeProperty(`--kk-popup-auto-size-available-height`),requestAnimationFrame(()=>e())):e()})}reposition(){if(!this.active||!this.anchorEl)return;let{x:e,y:t,posicionamento:n,espacoLivre:r,ancoraOculta:i,seta:a}=h1(this.anchorEl,this.popup,{posicionamento:this.placement,distancia:this.distance,desvio:this.skidding,virar:this.flip,...this.flipFallbackPlacements.length>0?{virarAlternativas:_1(this.flipFallbackPlacements)}:{},virarEstrategia:this.flipFallbackStrategy===`best-fit`?`melhor-encaixe`:`inicial`,virarLimite:this.flipBoundary,virarPreenchimento:this.flipPadding,deslizar:this.shift,deslizarLimite:this.shiftBoundary,deslizarPreenchimento:this.shiftPadding,medirEspaco:!!this.autoSize,medirLimite:this.autoSizeBoundary,medirPreenchimento:this.autoSizePadding,...this.sync?{espelhar:this.sync}:{},...this.arrow?{seta:this.arrowEl,setaPreenchimento:this.arrowPadding}:{}});if(this.setAttribute(`data-current-placement`,n),this.toggleAttribute(`data-anchor-hidden`,i),this.autoSize===`vertical`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-height`,`${r.altura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-height`),this.autoSize===`horizontal`||this.autoSize===`both`?this.style.setProperty(`--kk-popup-auto-size-available-width`,`${r.largura}px`):this.style.removeProperty(`--kk-popup-auto-size-available-width`),Object.assign(this.popup.style,{left:`${e}px`,top:`${t}px`}),this.arrow){let e=this.localize.dir()===`rtl`,t={top:`bottom`,right:`left`,bottom:`top`,left:`right`}[n.split(`-`)[0]],r=``,i=``,o=``,s=``;if(this.arrowPlacement===`start`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;r=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``,i=e?t:``,s=e?``:t}else if(this.arrowPlacement===`end`){let t=typeof a.x==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``;i=e?``:t,s=e?t:``,o=typeof a.y==`number`?`calc(${this.arrowPadding}px - var(--kk-popup-arrow-padding-offset))`:``}else this.arrowPlacement===`center`?(s=typeof a.x==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``,r=typeof a.y==`number`?`calc(50% - var(--kk-popup-arrow-size-diagonal))`:``):(s=typeof a.x==`number`?`${a.x}px`:``,r=typeof a.y==`number`?`${a.y}px`:``);Object.assign(this.arrowEl.style,{top:r,right:i,bottom:o,left:s,[t]:`calc(var(--kk-popup-arrow-size-diagonal) * -1)`})}requestAnimationFrame(()=>this.updateHoverBridge()),this.emit(`kk-reposition`)}render(){return m`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span part="hover-bridge" class="popup-hover-bridge" popover="manual"></span>

      <div
        part="popup"
        popover="manual"
        class=${E({popup:!0,"popup--has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?m`<div part="arrow" class="popup__arrow" role="presentation"></div>`:``}
      </div>
    `}};K=g(U1),W1=new WeakMap,G1=new WeakMap,K1=new WeakMap,q1=new WeakMap,J1=new WeakMap,Y1=new WeakMap,X1=new WeakMap,Z1=new WeakMap,Q1=new WeakMap,$1=new WeakMap,e0=new WeakMap,t0=new WeakMap,n0=new WeakMap,r0=new WeakMap,i0=new WeakMap,a0=new WeakMap,o0=new WeakMap,s0=new WeakMap,c0=new WeakMap,l0=new WeakMap,u0=new WeakMap,d0=new WeakMap,f0=new WeakMap,p0=new WeakMap,y(K,4,`popup`,H1,q,W1),y(K,4,`arrowEl`,V1,q,G1),y(K,4,`hoverBridgeEl`,B1,q,K1),y(K,4,`anchor`,z1,q,q1),y(K,4,`active`,R1,q,J1),y(K,4,`placement`,L1,q,Y1),y(K,4,`distance`,I1,q,X1),y(K,4,`skidding`,F1,q,Z1),y(K,4,`arrow`,P1,q,Q1),y(K,4,`arrowPlacement`,N1,q,$1),y(K,4,`arrowPadding`,M1,q,e0),y(K,4,`flip`,j1,q,t0),y(K,4,`flipFallbackPlacements`,A1,q,n0),y(K,4,`flipFallbackStrategy`,k1,q,r0),y(K,4,`flipBoundary`,O1,q,i0),y(K,4,`flipPadding`,D1,q,a0),y(K,4,`shift`,E1,q,o0),y(K,4,`shiftBoundary`,T1,q,s0),y(K,4,`shiftPadding`,w1,q,c0),y(K,4,`autoSize`,C1,q,l0),y(K,4,`sync`,S1,q,u0),y(K,4,`autoSizeBoundary`,x1,q,d0),y(K,4,`autoSizePadding`,b1,q,f0),y(K,4,`hoverBridge`,y1,q,p0),_(K,q),b(q,`styles`,[D,Q_]);var m0=`,`,h0,g0,_0,v0,y0,b0,x0,S0,C0,w0,T0,E0,D0,O0,k0,A0,j0,M0,N0,P0,F0,I0,L0,R0,z0,B0,V0,H0,U0,W0,G0,K0,q0,J0,Y0,X0,Z0,Q0,$0,J,ev,tv,nv,rv,iv,av,ov,sv,cv,lv,uv,dv,fv,pv,mv,hv,gv,_v,vv,yv,bv,xv,Sv,Cv,wv,Tv,Ev,Dv,Ov,kv,Av,jv,Mv,Nv,Y=class extends ($0=j,Q0=[al(`.select`)],Z0=[al(`.select__combobox`)],X0=[al(`.select__display-input`)],Y0=[al(`.select__value-input`)],J0=[al(`.select__listbox`)],q0=[k()],K0=[k()],G0=[k()],W0=[k()],U0=[k()],H0=[k()],V0=[k()],B0=[k()],z0=[k()],R0=[O()],L0=[k()],I0=[O({attribute:`value`})],F0=[O({reflect:!0})],P0=[O()],N0=[O({type:Boolean,reflect:!0})],M0=[O({attribute:`max-options-visible`,type:Number})],j0=[O({type:Boolean,reflect:!0})],A0=[O({attribute:`allow-custom`,type:Boolean,reflect:!0})],k0=[O({type:Number})],O0=[O({type:Boolean,reflect:!0})],D0=[O({type:Boolean})],E0=[O({type:Boolean,reflect:!0})],T0=[O({type:Boolean,reflect:!0})],w0=[O({type:Boolean,reflect:!0})],C0=[O()],S0=[O({reflect:!0})],x0=[O({attribute:`help-text`})],b0=[O({reflect:!0,converter:Yu})],y0=[O({type:Boolean,reflect:!0})],v0=[O()],_0=[A(`disabled`,{waitUntilFirstUpdate:!0})],g0=[A([`defaultValue`,`value`],{waitUntilFirstUpdate:!0})],h0=[A(`open`,{waitUntilFirstUpdate:!0})],$0){constructor(){super(...arguments),v(J,5,this),b(this,`validade`,new df(this,{interacaoEm:[`kk-blur`,`kk-input`]})),b(this,`hasSlotController`,new Pl(this,`help-text`,`label`)),b(this,`localize`,new Xc(this)),b(this,`typeToSelectString`,``),b(this,`typeToSelectTimeout`),b(this,`closeWatcher`),x(this,ev,v(J,8,this)),v(J,11,this),x(this,tv,v(J,12,this)),v(J,15,this),x(this,nv,v(J,16,this)),v(J,19,this),x(this,rv,v(J,20,this)),v(J,23,this),x(this,iv,v(J,24,this)),v(J,27,this),b(this,`vigiaDosRotulos`,new MutationObserver(()=>{this.multiple?this.requestUpdate():this.displayLabel=this.selectedOptions[0]?.getTextLabel()??``})),x(this,av,v(J,28,this,!1)),v(J,31,this),x(this,ov,v(J,32,this,``)),v(J,35,this),x(this,sv,v(J,36,this)),v(J,39,this),x(this,cv,v(J,40,this,[])),v(J,43,this),x(this,lv,v(J,44,this,!1)),v(J,47,this),x(this,uv,v(J,48,this,``)),v(J,51,this),x(this,dv,v(J,52,this,!1)),v(J,55,this),x(this,fv,v(J,56,this,!1)),v(J,59,this),x(this,pv,v(J,60,this,[])),v(J,63,this),x(this,mv,v(J,64,this,``)),v(J,67,this),b(this,`_value`,``),x(this,hv,v(J,68,this,``)),v(J,71,this),x(this,gv,v(J,72,this,`medium`)),v(J,75,this),x(this,_v,v(J,76,this,``)),v(J,79,this),x(this,vv,v(J,80,this,!1)),v(J,83,this),x(this,yv,v(J,84,this,3)),v(J,87,this),x(this,bv,v(J,88,this,!1)),v(J,91,this),x(this,xv,v(J,92,this,!1)),v(J,95,this),x(this,Sv,v(J,96,this)),v(J,99,this),x(this,Cv,v(J,100,this,!1)),v(J,103,this),x(this,wv,v(J,104,this,!1)),v(J,107,this),x(this,Tv,v(J,108,this,!1)),v(J,111,this),x(this,Ev,v(J,112,this,!1)),v(J,115,this),x(this,Dv,v(J,116,this,!1)),v(J,119,this),x(this,Ov,v(J,120,this,``)),v(J,123,this),x(this,kv,v(J,124,this,`bottom`)),v(J,127,this),x(this,Av,v(J,128,this,``)),v(J,131,this),x(this,jv,v(J,132,this,``)),v(J,135,this),x(this,Mv,v(J,136,this,!1)),v(J,139,this),x(this,Nv,v(J,140,this,e=>m`
      <kk-tag
        part="tag"
        exportparts="
              base:tag__base,
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base
            "
        ?pill=${this.pill}
        size=${this.size}
        removable
        @kk-remove=${t=>this.handleTagRemove(t,e)}
      >
        ${e.getTextLabel()}
      </kk-tag>
    `)),v(J,143,this),b(this,`handleDocumentFocusIn`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}),b(this,`handleDocumentKeyDown`,e=>{let t=e.target,n=t.closest(`.select__clear`)!==null,r=t.closest(`kk-icon-button`)!==null;if(!(n||r)){if(e.key===`Escape`&&this.open&&!this.closeWatcher&&(e.preventDefault(),e.stopPropagation(),this.procura=``,this.hide(),this.displayInput.focus({preventScroll:!0})),this.comProcura){this.teclarNaProcura(e);return}if(e.key===`Enter`||e.key===` `&&this.typeToSelectString===``){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if([`ArrowUp`,`ArrowDown`,`Home`,`End`].includes(e.key)){let t=this.getAllOptions(),n=t.indexOf(this.currentOption),r=Math.max(0,n);if(e.preventDefault(),!this.open&&(this.show(),this.currentOption))return;e.key===`ArrowDown`?(r=n+1,r>t.length-1&&(r=0)):e.key===`ArrowUp`?(r=n-1,r<0&&(r=t.length-1)):e.key===`Home`?r=0:e.key===`End`&&(r=t.length-1),this.setCurrentOption(t[r])}if(e.key&&e.key.length===1||e.key===`Backspace`){let t=this.getAllOptions();if(e.metaKey||e.ctrlKey||e.altKey)return;if(!this.open){if(e.key===`Backspace`)return;this.show()}e.stopPropagation(),e.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString=``,1e3),e.key===`Backspace`?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=e.key.toLowerCase();let n=Ps(this.typeToSelectString);for(let e of t)if(Ps(e.getTextLabel()).startsWith(n)){this.setCurrentOption(e);break}}}}),b(this,`handleDocumentMouseDown`,e=>{let t=e.composedPath();this&&!t.includes(this)&&this.hide()}),b(this,`antesDeDigitar`,()=>{this.comProcura&&!this.open&&(this.displayInput.value=``)}),b(this,`aoDigitar`,()=>{if(this.comProcura){if(this.procura=this.displayInput.value,this.allowCustom&&this.multiple&&this.procura.includes(m0)){let e=this.procura.split(m0),t=e.pop()??``;for(let t of e)this.procura=t,this.confirmarODigitado();this.procura=t}this.open?this.filtrar():this.open=!0}}),b(this,`apertarNaLista`,e=>{this.comProcura&&e.preventDefault()})}get value(){return this._value}set value(e){e=this.multiple?Array.isArray(e)?e:e.split(` `):Array.isArray(e)?e.join(` `):e,this._value!==e&&(this.valueHasChanged=!0,this._value=e)}get validity(){return this.valueInput.validity}get validationMessage(){return this.valueInput.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this.updateValidity()}connectedCallback(){super.connectedCallback(),setTimeout(()=>{this.handleDefaultSlotChange()}),this.vigiaDosRotulos.observe(this,{characterData:!0,subtree:!0}),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.vigiaDosRotulos.disconnect()}addOpenListeners(){document.addEventListener(`focusin`,this.handleDocumentFocusIn),document.addEventListener(`keydown`,this.handleDocumentKeyDown),document.addEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().addEventListener(`focusin`,this.handleDocumentFocusIn),`CloseWatcher`in window&&(this.closeWatcher?.destroy(),this.closeWatcher=new CloseWatcher,this.closeWatcher.onclose=()=>{this.open&&(this.procura=``,this.hide(),this.displayInput.focus({preventScroll:!0}))})}removeOpenListeners(){document.removeEventListener(`focusin`,this.handleDocumentFocusIn),document.removeEventListener(`keydown`,this.handleDocumentKeyDown),document.removeEventListener(`mousedown`,this.handleDocumentMouseDown),this.getRootNode()!==document&&this.getRootNode().removeEventListener(`focusin`,this.handleDocumentFocusIn),this.closeWatcher?.destroy()}handleFocus(){this.hasFocus=!0,this.comProcura||this.displayInput.setSelectionRange(0,0),this.emit(`kk-focus`)}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}get comProcura(){return this.searchable||this.allowCustom}get cheio(){return this.multiple&&this.max!==void 0&&this.selectedOptions.length>=this.max}teclarNaProcura(e){if(!(e.isComposing||e.composedPath().some(e=>e instanceof J_))){if(e.key===`Enter`){if(e.preventDefault(),e.stopImmediatePropagation(),!this.open){this.show();return}let t=this.getAllOptions().find(e=>e.current&&!e.hidden);t?this.escolherNaProcura(t):this.confirmarODigitado();return}if(e.key===`ArrowDown`||e.key===`ArrowUp`){if(e.preventDefault(),!this.open){this.show();return}let t=this.getAllOptions().filter(e=>!e.hidden);if(t.length===0)return;let n=t.findIndex(e=>e.current),r=e.key===`ArrowDown`?n+1:(n===-1?t.length:n)-1;this.setCurrentOption(t[(r+t.length)%t.length]);return}if(e.key===`Backspace`&&this.multiple&&this.displayInput.value===``){let t=this.selectedOptions.at(-1);t&&!t.disabled&&(e.preventDefault(),this.escolherNaProcura(t))}}}filtrar(){if(!this.comProcura)return;let e=Ps(this.procura.trim()),t=this.getAllOptions();for(let n of t)n.hidden=e!==``&&!Ps(n.getTextLabel()).includes(e);let n=t.filter(e=>!e.hidden),r=e===``?void 0:this.opcaoDeTexto(e);if(this.semOpcaoAVista=n.length===0,this.digitadoExiste=r!==void 0,!this.open)return;let i;e===``?(i=n.find(e=>e.current),!i&&!this.allowCustom&&(i=this.selectedOptions[0]??n[0])):i=r??(this.allowCustom?void 0:n.find(e=>!e.disabled)),this.setCurrentOption(i??null)}opcaoDeTexto(e){return this.getAllOptions().find(t=>Ps(t.getTextLabel())===e)}escolherNaProcura(e){e.disabled||this.cheio&&!e.selected||(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(e):this.setSelectedOptions(e),this.depoisDeEscolher())}confirmarODigitado(){let e=this.procura.trim();if(!this.allowCustom||e===``||this.cheio)return;let t=this.opcaoDeTexto(Ps(e));if(t?.selected&&this.multiple){this.procura=``,this.filtrar();return}if(t){this.escolherNaProcura(t);return}let n=this.criarLivre(e);this.livres=this.multiple?[...this.livres,n]:[n],this.escolherNaProcura(n)}depoisDeEscolher(){this.procura=``,this.allowCustom&&this.setCurrentOption(null),this.multiple?this.filtrar():this.open&&this.hide(),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)})}criarLivre(e){let t=document.createElement(`kk-option`);return t.custom=!0,t.value=e,t.textContent=e,t}conferirOsLivres(e){if(!this.allowCustom)return;let t=new Set(this.opcoesDaLista().map(e=>e.value)),n=e.filter((n,r)=>n!==``&&!t.has(n)&&e.indexOf(n)===r).map(e=>this.livres.find(t=>t.value===e)??this.criarLivre(e));n.length===this.livres.length&&n.every((e,t)=>e===this.livres[t])||(this.livres=n)}handleLabelClick(){this.displayInput.focus()}handleComboboxMouseDown(e){let t=e.composedPath(),n=t.some(e=>e instanceof Element&&e.tagName.toLowerCase()===`kk-icon-button`);this.disabled||n||this.comProcura&&this.open&&t.includes(this.displayInput)||(e.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(e){e.key!==`Tab`&&(e.stopPropagation(),this.handleDocumentKeyDown(e))}handleClearClick(e){e.stopPropagation(),this.valueHasChanged=!0,this.value!==``&&(this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.emit(`kk-clear`),this.emit(`kk-input`),this.emit(`kk-change`)}))}handleClearMouseDown(e){e.stopPropagation(),e.preventDefault()}handleOptionClick(e){let t=e.target.closest(`kk-option`),n=this.value;t&&!t.disabled&&(this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(t):this.setSelectedOptions(t),this.procura=``,this.multiple&&this.filtrar(),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.value!==n&&this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){customElements.get(`kk-option`)||customElements.whenDefined(`kk-option`).then(()=>this.handleDefaultSlotChange());let e=this.valueHasChanged?this.value:this.defaultValue,t=Array.isArray(e)?e:this.multiple?e.split(` `):[e];this.conferirOsLivres(t);let n=this.getAllOptions();this.setSelectedOptions(n.filter(e=>t.includes(e.value))),this.open&&this.filtrar()}handleTagRemove(e,t){e.stopPropagation(),this.valueHasChanged=!0,this.disabled||(this.toggleOptionSelection(t,!1),this.updateComplete.then(()=>{this.emit(`kk-input`),this.emit(`kk-change`)}))}opcoesDaLista(){return[...this.querySelectorAll(`kk-option`)]}getAllOptions(){return[...this.opcoesDaLista(),...this.livres]}getFirstOption(){return this.querySelector(`kk-option`)}setCurrentOption(e){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),e&&(this.currentOption=e,e.current=!0,this.comProcura?p_(e,this.listbox,`vertical`,`auto`):(e.tabIndex=0,e.focus())),this.comProcura&&(this.displayInput.ariaActiveDescendantElement=e)}setSelectedOptions(e){let t=this.getAllOptions(),n=Array.isArray(e)?e:[e];t.forEach(e=>{e.selected=!1}),n.length&&n.forEach(e=>{e.selected=!0}),this.selectionChanged()}toggleOptionSelection(e,t){this.cheio&&!e.selected&&t!==!1||(e.selected=t===!0||t===!1?t:!e.selected,this.selectionChanged())}selectionChanged(){let e=this.getAllOptions();this.selectedOptions=e.filter(e=>e.selected);let t=this.valueHasChanged;if(this.multiple){let e=this.selectedOptions.map(e=>e.value);this.value=e,this.displayLabel=this.placeholder&&this.value.length===0?``:this.localize.term(`numOptionsSelected`,this.selectedOptions.length);let t=new FormData;e.forEach(e=>{t.append(this.name,e)}),this._internals.setFormValue(t)}else{let e=this.selectedOptions[0],t=e?.value??``;this.value=t,this.displayLabel=e?.getTextLabel?.()??``,this._internals.setFormValue(t)}this.valueHasChanged=t,this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((e,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let n=this.getTag(e,t);return m`<div @kk-remove=${t=>this.handleTagRemove(t,e)}>
          ${typeof n==`string`?Z_(n):n}
        </div>`}return t===this.maxOptionsVisible?m`<kk-tag size=${this.size}>+${this.selectedOptions.length-t}</kk-tag>`:m``})}handleDisabledChange(){this.disabled&&(this.open=!1,this.handleOpenChange())}attributeChangedCallback(e,t,n){if(super.attributeChangedCallback(e,t,n),e===`value`){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}}handleValueChange(){if(!this.valueHasChanged){let e=this.valueHasChanged;this.value=this.defaultValue,this.valueHasChanged=e}let e=Array.isArray(this.value)?this.value:[this.value];this.conferirOsLivres(e);let t=this.getAllOptions();this.setSelectedOptions(t.filter(t=>e.includes(t.value)))}async handleOpenChange(){this.open&&!this.disabled?(this.comProcura?(this.setCurrentOption(null),this.filtrar()):this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption()),this.emit(`kk-show`),this.addOpenListeners(),this.popup.active=!0,requestAnimationFrame(()=>{this.comProcura||this.setCurrentOption(this.currentOption)}),await Nd(this,this.popup.popup),this.currentOption&&p_(this.currentOption,this.listbox,`vertical`,`auto`),this.emit(`kk-after-show`)):(this.confirmarODigitado(),this.procura=``,this.emit(`kk-hide`),this.removeOpenListeners(),await Nd(this,this.popup.popup),this.open||(this.popup.active=!1,this.filtrar()),this.emit(`kk-after-hide`))}async show(){if(this.open||this.disabled)this.open=!1;else return this.open=!0,Hu(this,`kk-after-show`)}async hide(){if(!this.open||this.disabled)this.open=!1;else return this.open=!1,Hu(this,`kk-after-hide`)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.valueInput.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.valueInput,(e,t)=>this.toggleState(e,t))}focus(e){this.displayInput.focus(e)}blur(){this.displayInput.blur()}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t,i=this.clearable&&!this.disabled&&this.value.length>0,a=this.placeholder&&this.value&&this.value.length<=0,{comProcura:o}=this,s=o&&this.open?this.procura:o&&this.multiple?``:this.displayLabel,c=o&&this.multiple&&this.value.length>0?``:o&&this.open&&this.displayLabel||this.placeholder,l=this.procura.trim(),u=this.allowCustom&&l!==``&&!this.digitadoExiste&&!this.cheio,d=!o||!this.semOpcaoAVista||u?``:l===``&&this.allowCustom?this.localize.term(`typeAndEnter`):this.localize.term(`noResults`);return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          id="label"
          part="form-control-label"
          class="form-control__label"
          aria-hidden=${n?`false`:`true`}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <kk-popup
            class=${E({select:!0,"select--standard":!0,"select--filled":this.filled,"select--pill":this.pill,"select--open":this.open,"select--disabled":this.disabled,"select--multiple":this.multiple,"select--searchable":o,"select--focused":this.hasFocus,"select--placeholder-visible":a,"select--top":this.placement===`top`,"select--bottom":this.placement===`bottom`,"select--small":this.size===`small`,"select--medium":this.size===`medium`,"select--large":this.size===`large`})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="select__combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
            >
              <slot part="prefix" name="prefix" class="select__prefix"></slot>

              <input
                part="display-input"
                class="select__display-input"
                type="text"
                placeholder=${c}
                .disabled=${this.disabled}
                .value=${kp(s)}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                ?readonly=${!o}
                aria-autocomplete=${o?`list`:`none`}
                aria-controls="listbox"
                aria-expanded=${this.open?`true`:`false`}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?`true`:`false`}
                aria-describedby="help-text"
                role="combobox"
                tabindex="0"
                @beforeinput=${this.antesDeDigitar}
                @input=${this.aoDigitar}
                @focus=${this.handleFocus}
                @blur=${this.handleBlur}
              />

              ${this.multiple?m`<div part="tags" class="select__tags">${this.tags}</div>`:``}

              <input
                class="select__value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(`, `):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${i?m`
                    <button
                      part="clear-button"
                      class="select__clear"
                      type="button"
                      aria-label=${this.localize.term(`clearEntry`)}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <kk-icon name="circle-x" library="system"></kk-icon>
                      </slot>
                    </button>
                  `:``}

              <slot name="suffix" part="suffix" class="select__suffix"></slot>

              <slot name="expand-icon" part="expand-icon" class="select__expand-icon">
                <kk-icon library="system" name="chevron-down"></kk-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?`true`:`false`}
              aria-multiselectable=${this.multiple?`true`:`false`}
              aria-labelledby="label"
              part="listbox"
              class="select__listbox"
              tabindex="-1"
              @mousedown=${this.apertarNaLista}
              @mouseup=${this.handleOptionClick}
              @slotchange=${this.handleDefaultSlotChange}
            >
              <slot></slot>
              ${this.livres}
              ${u?m`<div
                      part="custom-option"
                      class="select__digitado"
                      role="option"
                      aria-selected="false"
                      @mouseup=${()=>this.confirmarODigitado()}
                    >
                      ${this.localize.term(`useTyped`,l)}
                    </div>`:``}
              ${d===``?``:m`<div
                      part="message"
                      class="select__mensagem"
                      role="option"
                      aria-disabled="true"
                      aria-selected="false"
                    >
                      ${d}
                    </div>`}
            </div>
          </kk-popup>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
        <span class="select__aviso" aria-live="polite">${this.open?d:``}</span>
      </div>
    `}};J=g($0),ev=new WeakMap,tv=new WeakMap,nv=new WeakMap,rv=new WeakMap,iv=new WeakMap,av=new WeakMap,ov=new WeakMap,sv=new WeakMap,cv=new WeakMap,lv=new WeakMap,uv=new WeakMap,dv=new WeakMap,fv=new WeakMap,pv=new WeakMap,mv=new WeakMap,hv=new WeakMap,gv=new WeakMap,_v=new WeakMap,vv=new WeakMap,yv=new WeakMap,bv=new WeakMap,xv=new WeakMap,Sv=new WeakMap,Cv=new WeakMap,wv=new WeakMap,Tv=new WeakMap,Ev=new WeakMap,Dv=new WeakMap,Ov=new WeakMap,kv=new WeakMap,Av=new WeakMap,jv=new WeakMap,Mv=new WeakMap,Nv=new WeakMap,y(J,4,`popup`,Q0,Y,ev),y(J,4,`combobox`,Z0,Y,tv),y(J,4,`displayInput`,X0,Y,nv),y(J,4,`valueInput`,Y0,Y,rv),y(J,4,`listbox`,J0,Y,iv),y(J,4,`hasFocus`,q0,Y,av),y(J,4,`displayLabel`,K0,Y,ov),y(J,4,`currentOption`,G0,Y,sv),y(J,4,`selectedOptions`,W0,Y,cv),y(J,4,`valueHasChanged`,U0,Y,lv),y(J,4,`procura`,H0,Y,uv),y(J,4,`semOpcaoAVista`,V0,Y,dv),y(J,4,`digitadoExiste`,B0,Y,fv),y(J,4,`livres`,z0,Y,pv),y(J,4,`name`,R0,Y,mv),y(J,3,`value`,L0,Y),y(J,4,`defaultValue`,I0,Y,hv),y(J,4,`size`,F0,Y,gv),y(J,4,`placeholder`,P0,Y,_v),y(J,4,`multiple`,N0,Y,vv),y(J,4,`maxOptionsVisible`,M0,Y,yv),y(J,4,`searchable`,j0,Y,bv),y(J,4,`allowCustom`,A0,Y,xv),y(J,4,`max`,k0,Y,Sv),y(J,4,`disabled`,O0,Y,Cv),y(J,4,`clearable`,D0,Y,wv),y(J,4,`open`,E0,Y,Tv),y(J,4,`filled`,T0,Y,Ev),y(J,4,`pill`,w0,Y,Dv),y(J,4,`label`,C0,Y,Ov),y(J,4,`placement`,S0,Y,kv),y(J,4,`helpText`,x0,Y,Av),y(J,4,`form`,b0,Y,jv),y(J,4,`required`,y0,Y,Mv),y(J,4,`getTag`,v0,Y,Nv),y(J,1,`handleDisabledChange`,_0,Y),y(J,1,`handleValueChange`,g0,Y),y(J,1,`handleOpenChange`,h0,Y),_(J,Y),b(Y,`styles`,[D,Ap,Y_]),b(Y,`dependencies`,{"kk-icon":N,"kk-option":gg,"kk-popup":q,"kk-tag":J_}),b(Y,`formAssociated`,!0),Y.define(`kk-select`),cf.define(`kk-spinner`);var Pv=c`
  :host {
    --kk-stat-icon-size: 3rem;

    display: block;
  }

  /*
   * O cartão é inline-block por natureza; num painel de indicadores ele precisa
   * preencher a célula da grade, senão cada um fica com a largura do próprio texto e
   * a faixa sai desalinhada.
   */
  .stat {
    inline-size: 100%;
  }

  .stat__layout {
    display: flex;
    align-items: center;
    gap: var(--kk-spacing-medium);
  }

  .stat__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 auto;
    inline-size: var(--kk-stat-icon-size);
    block-size: var(--kk-stat-icon-size);
    border-radius: var(--kk-border-radius-large);
    font-size: calc(var(--kk-stat-icon-size) / 2);
    /* O calmo, e não o suave: o quadro fica sobre o véu do cartão, que tem a força do suave. */
    background-color: var(--kk-tema-bg-muted);
    color: var(--kk-tema-fg-emphasis);
  }

  .stat__info {
    display: flex;
    flex-direction: column;
    gap: var(--kk-spacing-3x-small);
    min-inline-size: 0;
  }

  .stat__label {
    font-size: var(--kk-font-size-small);
    font-weight: var(--kk-font-weight-semibold);
    color: var(--kk-color-neutral-700);
  }

  .stat__description {
    font-size: var(--kk-font-size-x-small);
    color: var(--kk-color-text-muted);
  }

  .stat__value {
    font-size: var(--kk-font-size-large);
    font-weight: var(--kk-font-weight-bold);
    line-height: var(--kk-line-height-dense);
    color: var(--kk-color-neutral-900);
  }

  .stat__trend {
    display: inline-flex;
    align-items: center;
    gap: var(--kk-spacing-3x-small);
    font-size: var(--kk-font-size-x-small);
    font-weight: var(--kk-font-weight-semibold);
  }

  .stat__trend--up {
    color: var(--kk-success-fg);
  }

  .stat__trend--down {
    color: var(--kk-danger-fg);
  }

  .stat__trend-label {
    font-weight: var(--kk-font-weight-normal);
    color: var(--kk-color-text-muted);
  }
`,Fv,Iv,Lv,Rv,zv,Bv,Vv,Hv,Uv,Wv,X,Gv,Kv,qv,Jv,Yv,Xv,Zv,Qv,$v,ey=class extends (Wv=j,Uv=[O()],Hv=[O()],Vv=[O()],Bv=[O()],zv=[O()],Rv=[O({reflect:!0})],Lv=[O({reflect:!0})],Iv=[O({type:Number})],Fv=[O({attribute:`trend-label`})],Wv){constructor(){super(...arguments),b(this,`localize`,new Xc(this)),b(this,`hasSlotController`,new Pl(this,`description`,`footer`,`icon`,`label`,`value`)),x(this,Gv,v(X,8,this,``)),v(X,11,this),x(this,Kv,v(X,12,this,``)),v(X,15,this),x(this,qv,v(X,16,this,``)),v(X,19,this),x(this,Jv,v(X,20,this,``)),v(X,23,this),x(this,Yv,v(X,24,this,`default`)),v(X,27,this),x(this,Xv,v(X,28,this,``)),v(X,31,this),x(this,Zv,v(X,32,this,`primary`)),v(X,35,this),x(this,Qv,v(X,36,this)),v(X,39,this),x(this,$v,v(X,40,this,``)),v(X,43,this)}renderTendencia(){if(this.trend===void 0||this.trend===0)return h;let e=this.trend>0;return m`
      <span
        part="trend"
        class=${E({stat__trend:!0,"stat__trend--up":e,"stat__trend--down":!e})}
      >
        <kk-icon name=${e?`trending-up`:`trending-down`}></kk-icon>
        ${this.localizarPercentual(this.trend)}
        ${this.trendLabel?m`<span class="stat__trend-label">${this.trendLabel}</span>`:h}
      </span>
    `}localizarPercentual(e){let t=this.localize.escrita(),n=Math.round(Math.abs(e)*10)/10,r=n===0?``:e<0?`-`:`+`;return t.comPorcento(`${r}${t.numeroCom(n,{maximoDeCasas:1})}`)}render(){let e=el(this.tema,this.variant)??`primary`;return m`
      <kk-card part="base" class="stat" tema=${e} exportparts="base:card, body:card-body">
        <div class="stat__layout">
          ${this.icon!==``||this.hasSlotController.test(`icon`)?m`
                <div part="icon" class="stat__icon tema--${e}">
                  <slot name="icon">
                    ${this.icon?m`<kk-icon name=${this.icon} library=${this.library}></kk-icon>`:h}
                  </slot>
                </div>
              `:h}

          <div class="stat__info">
            <span part="label" class="stat__label"><slot name="label">${this.label}</slot></span>
            ${this.description||this.hasSlotController.test(`description`)?m`
                  <span part="description" class="stat__description">
                    <slot name="description">${this.description}</slot>
                  </span>
                `:h}
            <span part="value" class="stat__value"><slot name="value">${this.value}</slot></span>
            ${this.renderTendencia()}
          </div>
        </div>

        <slot name="footer"></slot>
      </kk-card>
    `}};X=g(Wv),Gv=new WeakMap,Kv=new WeakMap,qv=new WeakMap,Jv=new WeakMap,Yv=new WeakMap,Xv=new WeakMap,Zv=new WeakMap,Qv=new WeakMap,$v=new WeakMap,y(X,4,`label`,Uv,ey,Gv),y(X,4,`value`,Hv,ey,Kv),y(X,4,`description`,Vv,ey,qv),y(X,4,`icon`,Bv,ey,Jv),y(X,4,`library`,zv,ey,Yv),y(X,4,`tema`,Rv,ey,Xv),y(X,4,`variant`,Lv,ey,Zv),y(X,4,`trend`,Iv,ey,Qv),y(X,4,`trendLabel`,Fv,ey,$v),_(X,ey),b(ey,`styles`,[D,tl,Pv]),b(ey,`dependencies`,{"kk-card":Dp,"kk-icon":N}),ey.define(`kk-stat`);var ty=c`
  :host {
    display: inline-block;
  }

  :host([size='small']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-small);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-small) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-small);
  }

  :host([size='medium']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-medium);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-medium) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-medium);
  }

  :host([size='large']) {
    align-content: center;
    padding-inline-end: var(--kk-spacing-medium);
    --kk-switch-height: var(--kk-toggle-size-large);
    --kk-switch-thumb-size: calc(var(--kk-toggle-size-large) + 4px);
    --kk-switch-width: calc(var(--kk-switch-height) * 2);

    font-size: var(--kk-input-font-size-large);
  }

  .switch {
    position: relative;
    display: flex; /* esticado pela grade, a linha inteira responde ao toque (como o kk-checkbox) */
    align-items: center;
    font-family: var(--kk-input-font-family);
    font-size: inherit;
    font-weight: var(--kk-input-font-weight);
    color: var(--kk-input-label-color);
    vertical-align: middle;
    cursor: pointer;
  }

  .switch__control {
    flex: 0 0 auto;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--kk-switch-width);
    height: var(--kk-switch-height);
    background-color: var(--kk-color-neutral-400);
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    border-radius: var(--kk-switch-height);
    transition:
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) background-color;
  }

  .switch__control .switch__thumb {
    width: var(--kk-switch-thumb-size);
    height: var(--kk-switch-thumb-size);
    background-color: var(--kk-color-neutral-0);
    border-radius: 50%;
    border: solid var(--kk-input-border-width) var(--kk-color-neutral-400);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / -2);
    transition:
      var(--kk-transition-fast) translate ease,
      var(--kk-transition-fast) background-color,
      var(--kk-transition-fast) border-color,
      var(--kk-transition-fast) box-shadow;
  }

  .switch__input {
    position: absolute;
    opacity: 0;
    padding: 0;
    margin: 0;
    pointer-events: none;
  }

  /* Hover */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-neutral-400);
  }

  /* Focus */
  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-neutral-400);
    border-color: var(--kk-color-neutral-400);
  }

  .switch:not(.switch--checked):not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Checked */
  .switch--checked .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch--checked .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    translate: calc((var(--kk-switch-width) - var(--kk-switch-height)) / 2);
  }

  /* Marcado + hover */
  .switch.switch--checked:not(.switch--disabled) .switch__control:hover {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
  }

  /* Marcado + foco */
  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control {
    background-color: var(--kk-color-primary-600);
    border-color: var(--kk-color-primary-600);
  }

  .switch.switch--checked:not(.switch--disabled) .switch__input:focus-visible ~ .switch__control .switch__thumb {
    background-color: var(--kk-color-neutral-0);
    border-color: var(--kk-color-primary-600);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  /* Disabled */
  .switch--disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  .switch__label {
    display: inline-block;
    line-height: var(--kk-switch-height);
    margin-inline-start: 0.5em;
    user-select: none;
    -webkit-user-select: none;
  }

  :host([required]) .switch__label::after {
    content: var(--kk-input-required-content);
    color: var(--kk-input-required-content-color);
    margin-inline-start: var(--kk-input-required-content-offset);
  }

  @media (forced-colors: active) {
    .switch.switch--checked:not(.switch--disabled) .switch__control:hover .switch__thumb,
    .switch--checked .switch__control .switch__thumb {
      background-color: ButtonText;
    }
  }
`,ny,ry,iy,ay,oy,sy,cy,ly,uy,dy,fy,py,my,hy,gy,Z,_y,vy,yy,by,xy,Sy,Cy,wy,Ty,Ey,Dy,Oy=class extends (gy=j,hy=[al(`input[type="checkbox"]`)],my=[k()],py=[O()],fy=[O()],dy=[O()],uy=[O({reflect:!0})],ly=[O({type:Boolean,reflect:!0})],cy=[O({type:Boolean,reflect:!0})],sy=[sl(`checked`)],oy=[O({reflect:!0,converter:Yu})],ay=[O({type:Boolean,reflect:!0})],iy=[O({attribute:`help-text`})],ry=[A([`checked`,`value`],{waitUntilFirstUpdate:!0})],ny=[A(`disabled`,{waitUntilFirstUpdate:!0})],gy){constructor(){super(...arguments),v(Z,5,this),b(this,`validade`,new df(this,{interacaoEm:[`kk-input`]})),b(this,`hasSlotController`,new Pl(this,`help-text`)),x(this,_y,v(Z,8,this)),v(Z,11,this),x(this,vy,v(Z,12,this,!1)),v(Z,15,this),x(this,yy,v(Z,16,this,``)),v(Z,19,this),x(this,by,v(Z,20,this,``)),v(Z,23,this),x(this,xy,v(Z,24,this)),v(Z,27,this),x(this,Sy,v(Z,28,this,`medium`)),v(Z,31,this),x(this,Cy,v(Z,32,this,!1)),v(Z,35,this),x(this,wy,v(Z,36,this,!1)),v(Z,39,this),b(this,`defaultChecked`,v(Z,52,this,!1)),v(Z,55,this),x(this,Ty,v(Z,40,this,``)),v(Z,43,this),x(this,Ey,v(Z,44,this,!1)),v(Z,47,this),x(this,Dy,v(Z,48,this,``)),v(Z,51,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.checked=this.defaultChecked,this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleInput(){this.emit(`kk-input`)}handleClick(){this.checked=!this.checked,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleKeyDown(e){e.key===`ArrowLeft`&&(e.preventDefault(),this.checked=!1,this.emit(`kk-change`),this.emit(`kk-input`)),e.key===`ArrowRight`&&(e.preventDefault(),this.checked=!0,this.emit(`kk-change`),this.emit(`kk-input`))}handleStateChange(){this._internals.setFormValue(this.checked?this.value||`on`:null),this.input.checked=this.checked,this.updateValidity()}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}click(){this.input.click()}focus(e){this.input.focus(e)}blur(){this.input.blur()}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`help-text`),t=this.helpText?!0:!!e;return m`
      <div
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-help-text":t})}
      >
        <label
          part="base"
          class=${E({switch:!0,"switch--checked":this.checked,"switch--disabled":this.disabled,"switch--focused":this.hasFocus,"switch--small":this.size===`small`,"switch--medium":this.size===`medium`,"switch--large":this.size===`large`})}
        >
          <input
            class="switch__input"
            type="checkbox"
            title=${this.title}
            name=${this.name}
            value=${w(this.value)}
            .checked=${kp(this.checked)}
            .disabled=${this.disabled}
            .required=${this.required}
            role="switch"
            aria-checked=${this.checked?`true`:`false`}
            aria-describedby="help-text"
            @click=${this.handleClick}
            @input=${this.handleInput}
            @blur=${this.handleBlur}
            @focus=${this.handleFocus}
            @keydown=${this.handleKeyDown}
          />

          <span part="control" class="switch__control">
            <span part="thumb" class="switch__thumb"></span>
          </span>

          <div part="label" class="switch__label">
            <slot></slot>
          </div>
        </label>

        <div
          aria-hidden=${t?`false`:`true`}
          class="form-control__help-text"
          id="help-text"
          part="form-control-help-text"
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Z=g(gy),_y=new WeakMap,vy=new WeakMap,yy=new WeakMap,by=new WeakMap,xy=new WeakMap,Sy=new WeakMap,Cy=new WeakMap,wy=new WeakMap,Ty=new WeakMap,Ey=new WeakMap,Dy=new WeakMap,y(Z,4,`input`,hy,Oy,_y),y(Z,4,`hasFocus`,my,Oy,vy),y(Z,4,`title`,py,Oy,yy),y(Z,4,`name`,fy,Oy,by),y(Z,4,`value`,dy,Oy,xy),y(Z,4,`size`,uy,Oy,Sy),y(Z,4,`disabled`,ly,Oy,Cy),y(Z,4,`checked`,cy,Oy,wy),y(Z,4,`form`,oy,Oy,Ty),y(Z,4,`required`,ay,Oy,Ey),y(Z,4,`helpText`,iy,Oy,Dy),y(Z,1,`handleStateChange`,ry,Oy),y(Z,1,`handleDisabledChange`,ny,Oy),y(Z,5,`defaultChecked`,sy,Oy),_(Z,Oy),b(Oy,`styles`,[D,Ap,ty]),b(Oy,`formAssociated`,!0),Oy.define(`kk-switch`);var ky=c`
  :host {
    display: block;
  }

  .textarea {
    display: grid;
    align-items: center;
    position: relative;
    width: 100%;
    font-family: var(--kk-input-font-family);
    font-weight: var(--kk-input-font-weight);
    line-height: var(--kk-line-height-normal);
    letter-spacing: var(--kk-input-letter-spacing);
    vertical-align: middle;
    transition:
      var(--kk-transition-fast) color,
      var(--kk-transition-fast) border,
      var(--kk-transition-fast) box-shadow,
      var(--kk-transition-fast) background-color;
    cursor: text;
  }

  /* Textarea padrão */
  .textarea--standard {
    background-color: var(--kk-input-background-color);
    border: solid var(--kk-input-border-width) var(--kk-input-border-color);
  }

  .textarea--standard:hover:not(.textarea--disabled) {
    background-color: var(--kk-input-background-color-hover);
    border-color: var(--kk-input-border-color-hover);
  }
  .textarea--standard:hover:not(.textarea--disabled) .textarea__control {
    color: var(--kk-input-color-hover);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) {
    background-color: var(--kk-input-background-color-focus);
    border-color: var(--kk-input-border-color-focus);
    color: var(--kk-input-color-focus);
    box-shadow: 0 0 0 var(--kk-focus-ring-width) var(--kk-input-focus-ring-color);
  }

  .textarea--standard.textarea--focused:not(.textarea--disabled) .textarea__control {
    color: var(--kk-input-color-focus);
  }

  .textarea--standard.textarea--disabled {
    background-color: var(--kk-input-background-color-disabled);
    border-color: var(--kk-input-border-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea--standard.textarea--disabled .textarea__control {
    color: var(--kk-input-color-disabled);
  }

  .textarea--standard.textarea--disabled .textarea__control::placeholder {
    color: var(--kk-input-placeholder-color-disabled);
  }

  /* Textarea preenchida */
  .textarea--filled {
    border: none;
    background-color: var(--kk-input-filled-background-color);
    color: var(--kk-input-color);
  }

  .textarea--filled:hover:not(.textarea--disabled) {
    background-color: var(--kk-input-filled-background-color-hover);
  }

  .textarea--filled.textarea--focused:not(.textarea--disabled) {
    background-color: var(--kk-input-filled-background-color-focus);
    outline: var(--kk-focus-ring);
    outline-offset: var(--kk-focus-ring-offset);
  }

  .textarea--filled.textarea--disabled {
    background-color: var(--kk-input-filled-background-color-disabled);
    opacity: 0.5;
    cursor: not-allowed;
  }

  .textarea__control {
    font-family: inherit;
    font-size: inherit;
    font-weight: inherit;
    line-height: 1.4;
    color: var(--kk-input-color);
    border: none;
    background: none;
    box-shadow: none;
    cursor: inherit;
    -webkit-appearance: none;
  }

  .textarea__control::-webkit-search-decoration,
  .textarea__control::-webkit-search-cancel-button,
  .textarea__control::-webkit-search-results-button,
  .textarea__control::-webkit-search-results-decoration {
    -webkit-appearance: none;
  }

  .textarea__control::placeholder {
    color: var(--kk-input-placeholder-color);
    user-select: none;
    -webkit-user-select: none;
  }

  .textarea__control:focus {
    outline: none;
  }

  /*
   * Modificadores de tamanho
   */

  .textarea--small {
    border-radius: var(--kk-input-border-radius-small);
    font-size: var(--kk-input-font-size-small);
  }

  .textarea--small .textarea__control {
    padding: 0.5em var(--kk-input-spacing-small);
  }

  .textarea--medium {
    border-radius: var(--kk-input-border-radius-medium);
    font-size: var(--kk-input-font-size-medium);
  }

  .textarea--medium .textarea__control {
    padding: 0.5em var(--kk-input-spacing-medium);
  }

  .textarea--large {
    border-radius: var(--kk-input-border-radius-large);
    font-size: var(--kk-input-font-size-large);
  }

  .textarea--large .textarea__control {
    padding: 0.5em var(--kk-input-spacing-large);
  }

  /*
   * Tipos de redimensionamento
   */

  .textarea--resize-none .textarea__control {
    resize: none;
  }

  .textarea--resize-vertical .textarea__control {
    resize: vertical;
  }

  /*
   * Quem cresce com o texto é o CSS (field-sizing: content), e não um ResizeObserver
   * medindo o scrollHeight a cada tecla. Com ele o navegador ignora o atributo rows,
   * então o mínimo volta pelo lh: --rows linhas mais o padding vertical, que é 0.5em de
   * cada lado em todos os tamanhos.
   */
  .textarea--resize-auto .textarea__control {
    field-sizing: content;
    min-height: calc(var(--rows) * 1lh + 1em);
    resize: none;
  }

  /*
   * O alto contraste do sistema (forced-colors) apaga toda box-shadow, e o anel
   * de foco deste campo é uma: quem navega por teclado perdia de vista em que
   * campo está. Ali o foco vira contorno na cor de destaque do sistema.
   */
  @media (forced-colors: active) {
    .textarea--focused {
      outline: var(--kk-focus-ring-width) solid Highlight;
      outline-offset: var(--kk-focus-ring-offset);
    }
  }
`,Ay,jy,My,Ny,Py,Fy,Iy,Ly,Ry,zy,By,Vy,Hy,Uy,Wy,Gy,Ky,qy,Jy,Yy,Xy,Zy,Qy,$y,e2,t2,n2,r2,i2,Q,a2,o2,s2,c2,l2,u2,d2,f2,p2,m2,h2,g2,_2,v2,y2,b2,x2,S2,C2,w2,T2,E2,D2,O2,k2,$=class extends (i2=j,r2=[al(`.textarea__control`)],n2=[k()],t2=[O()],e2=[O()],$y=[O()],Qy=[O({reflect:!0})],Zy=[O({type:Boolean,reflect:!0})],Xy=[O()],Yy=[O({attribute:`help-text`})],Jy=[O()],qy=[O({type:Number})],Ky=[O()],Gy=[O({type:Boolean,reflect:!0})],Wy=[O({type:Boolean,reflect:!0})],Uy=[O({reflect:!0,converter:Yu})],Hy=[O({type:Boolean,reflect:!0})],Vy=[O({type:Number})],By=[O({type:Number})],zy=[O()],Ry=[O({converter:{fromAttribute:e=>e!==`off`,toAttribute:e=>e?`on`:`off`}})],Ly=[O()],Iy=[O({type:Boolean})],Fy=[O()],Py=[O({type:Boolean,converter:{fromAttribute:e=>!(!e||e===`false`),toAttribute:e=>e?`true`:`false`}})],Ny=[O()],My=[sl()],jy=[A(`disabled`,{waitUntilFirstUpdate:!0})],Ay=[A(`value`,{waitUntilFirstUpdate:!0})],i2){constructor(){super(...arguments),v(Q,5,this),b(this,`validade`,new df(this,{interacaoEm:[`kk-blur`,`kk-input`]})),b(this,`hasSlotController`,new Pl(this,`help-text`,`label`)),x(this,a2,v(Q,8,this)),v(Q,11,this),x(this,o2,v(Q,12,this,!1)),v(Q,15,this),x(this,s2,v(Q,16,this,``)),v(Q,19,this),x(this,c2,v(Q,20,this,``)),v(Q,23,this),x(this,l2,v(Q,24,this,``)),v(Q,27,this),x(this,u2,v(Q,28,this,`medium`)),v(Q,31,this),x(this,d2,v(Q,32,this,!1)),v(Q,35,this),x(this,f2,v(Q,36,this,``)),v(Q,39,this),x(this,p2,v(Q,40,this,``)),v(Q,43,this),x(this,m2,v(Q,44,this,``)),v(Q,47,this),x(this,h2,v(Q,48,this,4)),v(Q,51,this),x(this,g2,v(Q,52,this,`vertical`)),v(Q,55,this),x(this,_2,v(Q,56,this,!1)),v(Q,59,this),x(this,v2,v(Q,60,this,!1)),v(Q,63,this),x(this,y2,v(Q,64,this,``)),v(Q,67,this),x(this,b2,v(Q,68,this,!1)),v(Q,71,this),x(this,x2,v(Q,72,this)),v(Q,75,this),x(this,S2,v(Q,76,this)),v(Q,79,this),x(this,C2,v(Q,80,this)),v(Q,83,this),x(this,w2,v(Q,84,this,!0)),v(Q,87,this),x(this,T2,v(Q,88,this)),v(Q,91,this),x(this,E2,v(Q,92,this)),v(Q,95,this),x(this,D2,v(Q,96,this)),v(Q,99,this),x(this,O2,v(Q,100,this,!0)),v(Q,103,this),x(this,k2,v(Q,104,this)),v(Q,107,this),b(this,`defaultValue`,v(Q,108,this,``)),v(Q,111,this)}get validity(){return this.input.validity}get validationMessage(){return this.input.validationMessage}formResetCallback(){this.validade.esquecerInteracao(),this.value=this.defaultValue,this._internals.setFormValue(this.value),this.updateValidity()}firstUpdated(){this._internals.setFormValue(this.value),this.updateValidity()}handleBlur(){this.hasFocus=!1,this.emit(`kk-blur`)}handleChange(){this.value=this.input.value,this.emit(`kk-change`)}handleFocus(){this.hasFocus=!0,this.emit(`kk-focus`)}handleInput(){this.value=this.input.value,this.emit(`kk-input`)}handleDisabledChange(){this.input.disabled=this.disabled,this.updateValidity()}handleValueChange(){this._internals.setFormValue(this.value)}updated(e){super.updated(e),e.has(`value`)&&this.updateValidity()}focus(e){this.input.focus(e)}blur(){this.input.blur()}select(){this.input.select()}scrollPosition(e){if(e)typeof e.top==`number`&&(this.input.scrollTop=e.top),typeof e.left==`number`&&(this.input.scrollLeft=e.left);else return{top:this.input.scrollTop,left:this.input.scrollTop}}setSelectionRange(e,t,n=`none`){this.input.setSelectionRange(e,t,n)}setRangeText(e,t,n,r=`preserve`){let i=t??this.input.selectionStart,a=n??this.input.selectionEnd;this.input.setRangeText(e,i,a,r),this.value!==this.input.value&&(this.value=this.input.value)}checkValidity(){return this.validade.conferir(()=>this._internals.checkValidity())}getForm(){return this._internals.form}reportValidity(){return this.validade.conferir(()=>this._internals.reportValidity())}setCustomValidity(e){this.input.setCustomValidity(e),this.updateValidity()}updateValidity(){this.toggleState(`--empty`,!this.value),this.validade.doCampo(this._internals,this.input,(e,t)=>this.toggleState(e,t))}render(){let e=this.hasSlotController.test(`label`),t=this.hasSlotController.test(`help-text`),n=this.label?!0:!!e,r=this.helpText?!0:!!t;return m`
      <div
        part="form-control"
        class=${E({"form-control":!0,"form-control--small":this.size===`small`,"form-control--medium":this.size===`medium`,"form-control--large":this.size===`large`,"form-control--has-label":n,"form-control--has-help-text":r})}
      >
        <label
          part="form-control-label"
          class="form-control__label"
          for="input"
          aria-hidden=${n?`false`:`true`}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <div
            part="base"
            class=${E({textarea:!0,"textarea--small":this.size===`small`,"textarea--medium":this.size===`medium`,"textarea--large":this.size===`large`,"textarea--standard":!this.filled,"textarea--filled":this.filled,"textarea--disabled":this.disabled,"textarea--focused":this.hasFocus,"textarea--empty":!this.value,"textarea--resize-none":this.resize===`none`,"textarea--resize-vertical":this.resize===`vertical`,"textarea--resize-auto":this.resize===`auto`})}
          >
            <textarea
              part="textarea"
              id="input"
              class="textarea__control"
              title=${this.title}
              name=${w(this.name)}
              .value=${kp(this.value)}
              ?disabled=${this.disabled}
              ?readonly=${this.readonly}
              ?required=${this.required}
              placeholder=${w(this.placeholder)}
              rows=${w(this.rows)}
              style=${qg({"--rows":String(this.rows)})}
              minlength=${w(this.minlength)}
              maxlength=${w(this.maxlength)}
              autocapitalize=${w(this.autocapitalize)}
              autocorrect=${this.autocorrect?`on`:`off`}
              ?autofocus=${this.autofocus}
              spellcheck=${w(this.spellcheck)}
              enterkeyhint=${w(this.enterkeyhint)}
              inputmode=${w(this.inputmode)}
              aria-describedby="help-text"
              @change=${this.handleChange}
              @input=${this.handleInput}
              @focus=${this.handleFocus}
              @blur=${this.handleBlur}
            ></textarea>
          </div>
        </div>

        <div
          part="form-control-help-text"
          id="help-text"
          class="form-control__help-text"
          aria-hidden=${r?`false`:`true`}
        >
          <slot name="help-text">${this.helpText}</slot>
        </div>
      </div>
    `}};Q=g(i2),a2=new WeakMap,o2=new WeakMap,s2=new WeakMap,c2=new WeakMap,l2=new WeakMap,u2=new WeakMap,d2=new WeakMap,f2=new WeakMap,p2=new WeakMap,m2=new WeakMap,h2=new WeakMap,g2=new WeakMap,_2=new WeakMap,v2=new WeakMap,y2=new WeakMap,b2=new WeakMap,x2=new WeakMap,S2=new WeakMap,C2=new WeakMap,w2=new WeakMap,T2=new WeakMap,E2=new WeakMap,D2=new WeakMap,O2=new WeakMap,k2=new WeakMap,y(Q,4,`input`,r2,$,a2),y(Q,4,`hasFocus`,n2,$,o2),y(Q,4,`title`,t2,$,s2),y(Q,4,`name`,e2,$,c2),y(Q,4,`value`,$y,$,l2),y(Q,4,`size`,Qy,$,u2),y(Q,4,`filled`,Zy,$,d2),y(Q,4,`label`,Xy,$,f2),y(Q,4,`helpText`,Yy,$,p2),y(Q,4,`placeholder`,Jy,$,m2),y(Q,4,`rows`,qy,$,h2),y(Q,4,`resize`,Ky,$,g2),y(Q,4,`disabled`,Gy,$,_2),y(Q,4,`readonly`,Wy,$,v2),y(Q,4,`form`,Uy,$,y2),y(Q,4,`required`,Hy,$,b2),y(Q,4,`minlength`,Vy,$,x2),y(Q,4,`maxlength`,By,$,S2),y(Q,4,`autocapitalize`,zy,$,C2),y(Q,4,`autocorrect`,Ry,$,w2),y(Q,4,`autocomplete`,Ly,$,T2),y(Q,4,`autofocus`,Iy,$,E2),y(Q,4,`enterkeyhint`,Fy,$,D2),y(Q,4,`spellcheck`,Py,$,O2),y(Q,4,`inputmode`,Ny,$,k2),y(Q,1,`handleDisabledChange`,jy,$),y(Q,1,`handleValueChange`,Ay,$),y(Q,5,`defaultValue`,My,$),_(Q,$),b($,`styles`,[D,Ap,ky]),b($,`formAssociated`,!0),$.define(`kk-textarea`),vt(`./ui`);var A2=document.querySelector(`#app`),j2=Rt({telas:{hoje:async()=>(await Ai(async()=>{let{telaHoje:e}=await import(`./tela-BJeyFlif.js`);return{telaHoje:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url)).telaHoje,diario:async()=>(await Ai(async()=>{let{telaDiario:e}=await import(`./tela-DBu8bB4u.js`);return{telaDiario:e}},__vite__mapDeps([6,2,1,4,3,7]),import.meta.url)).telaDiario,conquistas:async()=>(await Ai(async()=>{let{telaConquistas:e}=await import(`./tela-DN1_uC_Z.js`);return{telaConquistas:e}},__vite__mapDeps([8,2,4,3]),import.meta.url)).telaConquistas,arquivo:async()=>(await Ai(async()=>{let{telaArquivo:e}=await import(`./tela-Dvu5V_lD.js`);return{telaArquivo:e}},__vite__mapDeps([9,2,4,3,5]),import.meta.url)).telaArquivo,ajustes:async()=>(await Ai(async()=>{let{telaAjustes:e}=await import(`./tela-BX5QVW0D.js`);return{telaAjustes:e}},__vite__mapDeps([10,2,4,7]),import.meta.url)).telaAjustes,tutorial:async()=>(await Ai(async()=>{let{telaTutorial:e}=await import(`./tela-DI_0tpU9.js`);return{telaTutorial:e}},__vite__mapDeps([11,2]),import.meta.url)).telaTutorial,sobre:async()=>(await Ai(async()=>{let{telaSobre:e}=await import(`./tela-CuBUN-WP.js`);return{telaSobre:e}},__vite__mapDeps([12,13,2,5]),import.meta.url)).telaSobre},modulo:Ki,pronto:Yi});function M2(e){if(e.modulo===`home`)return{cabecalho:{titulo:C.modulos.mais},conteudo:$o()};let t=j2.doModulo(e);if(qi(e.modulo)&&t.cabecalho.voltarPara===`home`){let{voltarPara:e,...n}=t.cabecalho;return{...t,cabecalho:n}}return t}var N2={modulo:Ui,args:[],query:new URLSearchParams};function P2(e){return e.modulo===`hoje`&&e.args.length===0||e.modulo===`home`}function F2(){if(A2===null)return;let e=N2,{cabecalho:n,conteudo:r}=M2(e);document.title=e.modulo===`hoje`?t.displayName:`${n.titulo} — ${t.displayName}`,document.documentElement.dataset.modulo=e.modulo,vr(Wo(n,r,F2,e.modulo),A2)}function I2(e){A2!==null&&vr(ft(C,e,ts),A2)}var L2;async function R2(){if(Bi(),A2===null)return;let e;try{let t=!await va.temSenha();t&&Jo(),e=t?await hs(A2):await gs(A2)}catch(e){I2(String(e));return}rn(),vr(Nt(),A2),kt(F2);try{L2=await La(e),L2.persistente||ms(pt(C.armazenamento,L2.motivo),`warning`),mt()}catch(e){I2(String(e));return}A2?.removeAttribute(`aria-busy`),ht(`Kobi Habits`,()=>ms(C.app.acaoFalhou,`danger`)),Eo(e=>{for(let t of e)ms(C.conquistas.ganhou(xs(`conquista`,t)),`success`)}),Oo(),fn(F2),zt(e=>{N2=e,F2()},e=>{P2(e)&&qo()}),aa(),P2(N2)&&qo()}window.__habits={estado:()=>L2,repositorio:za,apagarDados:Ha,navegacao:{MODULOS:Vi,HOME:Wi,ABAS:Hi},backup:()=>Ai(()=>import(`./backup-Dz00IvWV.js`).then(e=>e.t),[],import.meta.url)},location.hash===``&&xt(Ui),R2().catch(e=>{console.error(`Kobi Habits: a abertura falhou.`,e),window.__falhaDaAbertura?.(e)});export{Ji as $,wo as A,yo as B,bo as C,Lt as Ct,ko as D,m as Dt,ho as E,xt as Et,go as F,Xa as G,Wa as H,jo as I,qa as J,Ja as K,Mo as L,_o as M,xo as N,uo as O,h as Ot,vo as P,Va as Q,po as R,ro as S,It as St,Co as T,wt as Tt,Ya as U,Za as V,Ga as W,Qa as X,Ka as Y,za as Z,ns as _,Zt as _t,Ts as a,gi as at,zo as b,Yt as bt,Ss as c,_i as ct,_s as d,zr as dt,Ki as et,vs as f,S as ft,ls as g,un as gt,ps as h,ln as ht,Es as i,vi as it,fo as j,lo as k,xs as l,Ur as lt,fs as m,dn as mt,dc as n,Ai as nt,ws as o,xi as ot,ms as p,rr as pt,$a as q,uc as r,yi as rt,Cs as s,bi as st,qg as t,C as tt,ys as u,Ir as ut,us as v,Qt as vt,mo as w,At as wt,Ro as x,Ft as xt,ts as y,Xt as yt,So as z};