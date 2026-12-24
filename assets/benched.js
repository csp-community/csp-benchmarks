var li=globalThis,hi=li.ShadowRoot&&(li.ShadyCSS===void 0||li.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,bs=Symbol(),Oo=new WeakMap,Re=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==bs)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o,e=this.t;if(hi&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=Oo.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Oo.set(e,t))}return t}toString(){return this.cssText}},No=s=>new Re(typeof s=="string"?s:s+"",void 0,bs),O=(s,...t)=>{let e=s.length===1?s[0]:t.reduce((i,n,o)=>i+(r=>{if(r._$cssResult$===!0)return r.cssText;if(typeof r=="number")return r;throw Error("Value passed to 'css' function must be a 'css' function result: "+r+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+s[o+1],s[0]);return new Re(e,s,bs)},Bo=(s,t)=>{if(hi)s.adoptedStyleSheets=t.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of t){let i=document.createElement("style"),n=li.litNonce;n!==void 0&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}},ys=hi?s=>s:s=>s instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return No(e)})(s):s;var{is:Wl,defineProperty:Hl,getOwnPropertyDescriptor:Ul,getOwnPropertyNames:Ql,getOwnPropertySymbols:Kl,getPrototypeOf:jl}=Object,ci=globalThis,qo=ci.trustedTypes,Gl=qo?qo.emptyScript:"",Yl=ci.reactiveElementPolyfillSupport,Te=(s,t)=>s,Pe={toAttribute(s,t){switch(t){case Boolean:s=s?Gl:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,t){let e=s;switch(t){case Boolean:e=s!==null;break;case Number:e=s===null?null:Number(s);break;case Object:case Array:try{e=JSON.parse(s)}catch{e=null}}return e}},ui=(s,t)=>!Wl(s,t),Do={attribute:!0,type:String,converter:Pe,reflect:!1,useDefault:!1,hasChanged:ui};Symbol.metadata??=Symbol("metadata"),ci.litPropertyMetadata??=new WeakMap;var Ct=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Do){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(t,i,e);n!==void 0&&Hl(this.prototype,t,n)}}static getPropertyDescriptor(t,e,i){let{get:n,set:o}=Ul(this.prototype,t)??{get(){return this[e]},set(r){this[e]=r}};return{get:n,set(r){let a=n?.call(this);o?.call(this,r),this.requestUpdate(t,a,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Do}static _$Ei(){if(this.hasOwnProperty(Te("elementProperties")))return;let t=jl(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Te("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Te("properties"))){let e=this.properties,i=[...Ql(e),...Kl(e)];for(let n of i)this.createProperty(n,e[n])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,n]of e)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[e,i]of this.elementProperties){let n=this._$Eu(e,i);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let n of i)e.unshift(ys(n))}else t!==void 0&&e.push(ys(t));return e}static _$Eu(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Bo(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){let i=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,i);if(n!==void 0&&i.reflect===!0){let o=(i.converter?.toAttribute!==void 0?i.converter:Pe).toAttribute(e,i.type);this._$Em=t,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){let i=this.constructor,n=i._$Eh.get(t);if(n!==void 0&&this._$Em!==n){let o=i.getPropertyOptions(n),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:Pe;this._$Em=n;let a=r.fromAttribute(e,o.type);this[n]=a??this._$Ej?.get(n)??a,this._$Em=null}}requestUpdate(t,e,i,n=!1,o){if(t!==void 0){let r=this.constructor;if(n===!1&&(o=this[t]),i??=r.getPropertyOptions(t),!((i.hasChanged??ui)(o,e)||i.useDefault&&i.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),o!==!0||r!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),n===!0&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,o]of i){let{wrapped:r}=o,a=this[n];r!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,o,a)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(e)):this._$EM()}catch(i){throw t=!1,this._$EM(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(t){}firstUpdated(t){}};Ct.elementStyles=[],Ct.shadowRootOptions={mode:"open"},Ct[Te("elementProperties")]=new Map,Ct[Te("finalized")]=new Map,Yl?.({ReactiveElement:Ct}),(ci.reactiveElementVersions??=[]).push("2.1.2");var Cs=globalThis,Vo=s=>s,di=Cs.trustedTypes,Wo=di?di.createPolicy("lit-html",{createHTML:s=>s}):void 0,Ss="$lit$",St=`lit$${Math.random().toFixed(9).slice(2)}$`,Ms="?"+St,Xl=`<${Ms}>`,Wt=document,Fe=()=>Wt.createComment(""),Ie=s=>s===null||typeof s!="object"&&typeof s!="function",_s=Array.isArray,Go=s=>_s(s)||typeof s?.[Symbol.iterator]=="function",xs=`[ 	
\f\r]`,$e=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ho=/-->/g,Uo=/>/g,Dt=RegExp(`>|${xs}(?:([^\\s"'>=/]+)(${xs}*=${xs}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Qo=/'/g,Ko=/"/g,Yo=/^(?:script|style|textarea|title)$/i,Ls=s=>(t,...e)=>({_$litType$:s,strings:t,values:e}),F=Ls(1),Xo=Ls(2),Zo=Ls(3),lt=Symbol.for("lit-noChange"),N=Symbol.for("lit-nothing"),jo=new WeakMap,Vt=Wt.createTreeWalker(Wt,129);function Jo(s,t){if(!_s(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return Wo!==void 0?Wo.createHTML(t):t}var tr=(s,t)=>{let e=s.length-1,i=[],n,o=t===2?"<svg>":t===3?"<math>":"",r=$e;for(let a=0;a<e;a++){let l=s[a],h,c,u=-1,d=0;for(;d<l.length&&(r.lastIndex=d,c=r.exec(l),c!==null);)d=r.lastIndex,r===$e?c[1]==="!--"?r=Ho:c[1]!==void 0?r=Uo:c[2]!==void 0?(Yo.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=Dt):c[3]!==void 0&&(r=Dt):r===Dt?c[0]===">"?(r=n??$e,u=-1):c[1]===void 0?u=-2:(u=r.lastIndex-c[2].length,h=c[1],r=c[3]===void 0?Dt:c[3]==='"'?Ko:Qo):r===Ko||r===Qo?r=Dt:r===Ho||r===Uo?r=$e:(r=Dt,n=void 0);let m=r===Dt&&s[a+1].startsWith("/>")?" ":"";o+=r===$e?l+Xl:u>=0?(i.push(h),l.slice(0,u)+Ss+l.slice(u)+St+m):l+St+(u===-2?a:m)}return[Jo(s,o+(s[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},Oe=class s{constructor({strings:t,_$litType$:e},i){let n;this.parts=[];let o=0,r=0,a=t.length-1,l=this.parts,[h,c]=tr(t,e);if(this.el=s.createElement(h,i),Vt.currentNode=this.el.content,e===2||e===3){let u=this.el.content.firstChild;u.replaceWith(...u.childNodes)}for(;(n=Vt.nextNode())!==null&&l.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(let u of n.getAttributeNames())if(u.endsWith(Ss)){let d=c[r++],m=n.getAttribute(u).split(St),p=/([.?@])?(.*)/.exec(d);l.push({type:1,index:o,name:p[2],strings:m,ctor:p[1]==="."?pi:p[1]==="?"?fi:p[1]==="@"?gi:Ut}),n.removeAttribute(u)}else u.startsWith(St)&&(l.push({type:6,index:o}),n.removeAttribute(u));if(Yo.test(n.tagName)){let u=n.textContent.split(St),d=u.length-1;if(d>0){n.textContent=di?di.emptyScript:"";for(let m=0;m<d;m++)n.append(u[m],Fe()),Vt.nextNode(),l.push({type:2,index:++o});n.append(u[d],Fe())}}}else if(n.nodeType===8)if(n.data===Ms)l.push({type:2,index:o});else{let u=-1;for(;(u=n.data.indexOf(St,u+1))!==-1;)l.push({type:7,index:o}),u+=St.length-1}o++}}static createElement(t,e){let i=Wt.createElement("template");return i.innerHTML=t,i}};function Ht(s,t,e=s,i){if(t===lt)return t;let n=i!==void 0?e._$Co?.[i]:e._$Cl,o=Ie(t)?void 0:t._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),o===void 0?n=void 0:(n=new o(s),n._$AT(s,e,i)),i!==void 0?(e._$Co??=[])[i]=n:e._$Cl=n),n!==void 0&&(t=Ht(s,n._$AS(s,t.values),n,i)),t}var mi=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){let{el:{content:e},parts:i}=this._$AD,n=(t?.creationScope??Wt).importNode(e,!0);Vt.currentNode=n;let o=Vt.nextNode(),r=0,a=0,l=i[0];for(;l!==void 0;){if(r===l.index){let h;l.type===2?h=new le(o,o.nextSibling,this,t):l.type===1?h=new l.ctor(o,l.name,l.strings,this,t):l.type===6&&(h=new vi(o,this,t)),this._$AV.push(h),l=i[++a]}r!==l?.index&&(o=Vt.nextNode(),r++)}return Vt.currentNode=Wt,n}p(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},le=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,i,n){this.type=2,this._$AH=N,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Ht(this,t,e),Ie(t)?t===N||t==null||t===""?(this._$AH!==N&&this._$AR(),this._$AH=N):t!==this._$AH&&t!==lt&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Go(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==N&&Ie(this._$AH)?this._$AA.nextSibling.data=t:this.T(Wt.createTextNode(t)),this._$AH=t}$(t){let{values:e,_$litType$:i}=t,n=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=Oe.createElement(Jo(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===n)this._$AH.p(e);else{let o=new mi(n,this),r=o.u(this.options);o.p(e),this.T(r),this._$AH=o}}_$AC(t){let e=jo.get(t.strings);return e===void 0&&jo.set(t.strings,e=new Oe(t)),e}k(t){_s(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,n=0;for(let o of t)n===e.length?e.push(i=new s(this.O(Fe()),this.O(Fe()),this,this.options)):i=e[n],i._$AI(o),n++;n<e.length&&(this._$AR(i&&i._$AB.nextSibling,n),e.length=n)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=Vo(t).nextSibling;Vo(t).remove(),t=i}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Ut=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,n,o){this.type=1,this._$AH=N,this._$AN=void 0,this.element=t,this.name=e,this._$AM=n,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=N}_$AI(t,e=this,i,n){let o=this.strings,r=!1;if(o===void 0)t=Ht(this,t,e,0),r=!Ie(t)||t!==this._$AH&&t!==lt,r&&(this._$AH=t);else{let a=t,l,h;for(t=o[0],l=0;l<o.length-1;l++)h=Ht(this,a[i+l],e,l),h===lt&&(h=this._$AH[l]),r||=!Ie(h)||h!==this._$AH[l],h===N?t=N:t!==N&&(t+=(h??"")+o[l+1]),this._$AH[l]=h}r&&!n&&this.j(t)}j(t){t===N?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},pi=class extends Ut{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===N?void 0:t}},fi=class extends Ut{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==N)}},gi=class extends Ut{constructor(t,e,i,n,o){super(t,e,i,n,o),this.type=5}_$AI(t,e=this){if((t=Ht(this,t,e,0)??N)===lt)return;let i=this._$AH,n=t===N&&i!==N||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,o=t!==N&&(i===N||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},vi=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){Ht(this,t)}},er={M:Ss,P:St,A:Ms,C:1,L:tr,R:mi,D:Go,V:Ht,I:le,H:Ut,N:fi,U:gi,B:pi,F:vi},Zl=Cs.litHtmlPolyfillSupport;Zl?.(Oe,le),(Cs.litHtmlVersions??=[]).push("3.3.3");var ir=(s,t,e)=>{let i=e?.renderBefore??t,n=i._$litPart$;if(n===void 0){let o=e?.renderBefore??null;i._$litPart$=n=new le(t.insertBefore(Fe(),o),o,void 0,e??{})}return n._$AI(s),n};var zs=globalThis,Rt=class extends Ct{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=ir(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return lt}};Rt._$litElement$=!0,Rt.finalized=!0,zs.litElementHydrateSupport?.({LitElement:Rt});var Jl=zs.litElementPolyfillSupport;Jl?.({LitElement:Rt});(zs.litElementVersions??=[]).push("4.2.2");var sr=O`
  :host {
    display: flex;
    position: relative;
    align-items: stretch;
    border-radius: var(--wa-panel-border-radius);
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
    border-style: var(--wa-panel-border-style);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
    padding: 1em;
  }

  /* Appearance modifiers */
  :host([appearance~='plain']) {
    background-color: transparent;
    border-color: transparent;
  }

  :host([appearance~='outlined']) {
    background-color: transparent;
    border-color: var(--wa-color-border-loud, var(--wa-color-brand-border-loud));
  }

  :host([appearance~='filled']) {
    background-color: var(--wa-color-fill-quiet, var(--wa-color-brand-fill-quiet));
    border-color: transparent;
  }

  :host([appearance~='filled-outlined']) {
    border-color: var(--wa-color-border-quiet, var(--wa-color-brand-border-quiet));
  }

  :host([appearance~='accent']) {
    color: var(--wa-color-on-loud, var(--wa-color-brand-on-loud));
    background-color: var(--wa-color-fill-loud, var(--wa-color-brand-fill-loud));
    border-color: transparent;

    [part~='icon'] {
      color: currentColor;
    }
  }

  [part~='icon'] {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-on-quiet);
    font-size: 1.25em;
  }

  ::slotted([slot='icon']) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  [part~='message'] {
    flex: 1 1 auto;
    display: block;
    overflow: hidden;
  }
`;var nr={small:"s",medium:"m",large:"l"},or=new Set;function Tt(s,t){t in nr&&!or.has(`${s}:${t}`)&&(or.add(`${s}:${t}`),console.warn(`[${s}] size="${t}" is deprecated. Use size="${nr[t]}" instead. The long-form value will be removed in the next major version.`))}var ft=O`
  :host([size='xs']) {
    font-size: var(--wa-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    font-size: var(--wa-font-size-s);
  }

  :host([size='m']),
  :host([size='medium']) {
    font-size: var(--wa-font-size-m);
  }

  :host([size='l']),
  :host([size='large']) {
    font-size: var(--wa-font-size-l);
  }

  :host([size='xl']) {
    font-size: var(--wa-font-size-xl);
  }
`;var he=O`
  :where(:root),
  .wa-neutral,
  :host([variant='neutral']) {
    --wa-color-fill-loud: var(--wa-color-neutral-fill-loud);
    --wa-color-fill-normal: var(--wa-color-neutral-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-neutral-fill-quiet);
    --wa-color-border-loud: var(--wa-color-neutral-border-loud);
    --wa-color-border-normal: var(--wa-color-neutral-border-normal);
    --wa-color-border-quiet: var(--wa-color-neutral-border-quiet);
    --wa-color-on-loud: var(--wa-color-neutral-on-loud);
    --wa-color-on-normal: var(--wa-color-neutral-on-normal);
    --wa-color-on-quiet: var(--wa-color-neutral-on-quiet);
  }

  .wa-brand,
  :host([variant='brand']) {
    --wa-color-fill-loud: var(--wa-color-brand-fill-loud);
    --wa-color-fill-normal: var(--wa-color-brand-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-brand-fill-quiet);
    --wa-color-border-loud: var(--wa-color-brand-border-loud);
    --wa-color-border-normal: var(--wa-color-brand-border-normal);
    --wa-color-border-quiet: var(--wa-color-brand-border-quiet);
    --wa-color-on-loud: var(--wa-color-brand-on-loud);
    --wa-color-on-normal: var(--wa-color-brand-on-normal);
    --wa-color-on-quiet: var(--wa-color-brand-on-quiet);
  }

  .wa-success,
  :host([variant='success']) {
    --wa-color-fill-loud: var(--wa-color-success-fill-loud);
    --wa-color-fill-normal: var(--wa-color-success-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-success-fill-quiet);
    --wa-color-border-loud: var(--wa-color-success-border-loud);
    --wa-color-border-normal: var(--wa-color-success-border-normal);
    --wa-color-border-quiet: var(--wa-color-success-border-quiet);
    --wa-color-on-loud: var(--wa-color-success-on-loud);
    --wa-color-on-normal: var(--wa-color-success-on-normal);
    --wa-color-on-quiet: var(--wa-color-success-on-quiet);
  }

  .wa-warning,
  :host([variant='warning']) {
    --wa-color-fill-loud: var(--wa-color-warning-fill-loud);
    --wa-color-fill-normal: var(--wa-color-warning-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-warning-fill-quiet);
    --wa-color-border-loud: var(--wa-color-warning-border-loud);
    --wa-color-border-normal: var(--wa-color-warning-border-normal);
    --wa-color-border-quiet: var(--wa-color-warning-border-quiet);
    --wa-color-on-loud: var(--wa-color-warning-on-loud);
    --wa-color-on-normal: var(--wa-color-warning-on-normal);
    --wa-color-on-quiet: var(--wa-color-warning-on-quiet);
  }

  .wa-danger,
  :host([variant='danger']) {
    --wa-color-fill-loud: var(--wa-color-danger-fill-loud);
    --wa-color-fill-normal: var(--wa-color-danger-fill-normal);
    --wa-color-fill-quiet: var(--wa-color-danger-fill-quiet);
    --wa-color-border-loud: var(--wa-color-danger-border-loud);
    --wa-color-border-normal: var(--wa-color-danger-border-normal);
    --wa-color-border-quiet: var(--wa-color-danger-border-quiet);
    --wa-color-on-loud: var(--wa-color-danger-on-loud);
    --wa-color-on-normal: var(--wa-color-danger-on-normal);
    --wa-color-on-quiet: var(--wa-color-danger-on-quiet);
  }
`;function G(s,t){let e={waitUntilFirstUpdate:!1,...t};return(i,n)=>{let{update:o}=i,r=Array.isArray(s)?s:[s];i.update=function(a){r.forEach(l=>{let h=l;if(a.has(h)){let c=a.get(h),u=this[h];c!==u&&(!e.waitUntilFirstUpdate||this.hasUpdated)&&this[n](c,u)}}),o.call(this,a)}}}var th=Object.defineProperty,eh=Object.getOwnPropertyDescriptor,rr=s=>{throw TypeError(s)},f=(s,t,e,i)=>{for(var n=i>1?void 0:i?eh(t,e):t,o=s.length-1,r;o>=0;o--)(r=s[o])&&(n=(i?r(t,e,n):r(n))||n);return i&&n&&th(t,e,n),n},ar=(s,t,e)=>t.has(s)||rr("Cannot "+e),lr=(s,t,e)=>(ar(s,t,"read from private field"),e?e.call(s):t.get(s)),hr=(s,t,e)=>t.has(s)?rr("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(s):t.set(s,e),cr=(s,t,e,i)=>(ar(s,t,"write to private field"),i?i.call(s,e):t.set(s,e),e);var U=s=>(t,e)=>{e!==void 0?e.addInitializer(()=>{customElements.define(s,t)}):customElements.define(s,t)};var ih={attribute:!0,type:String,converter:Pe,reflect:!1,hasChanged:ui},sh=(s=ih,t,e)=>{let{kind:i,metadata:n}=e,o=globalThis.litPropertyMetadata.get(n);if(o===void 0&&globalThis.litPropertyMetadata.set(n,o=new Map),i==="setter"&&((s=Object.create(s)).wrapped=!0),o.set(e.name,s),i==="accessor"){let{name:r}=e;return{set(a){let l=t.get.call(this);t.set.call(this,a),this.requestUpdate(r,l,s,!0,a)},init(a){return a!==void 0&&this.C(r,void 0,s,a),a}}}if(i==="setter"){let{name:r}=e;return function(a){let l=this[r];t.call(this,a),this.requestUpdate(r,l,s,!0,a)}}throw Error("Unsupported decorator location: "+i)};function y(s){return(t,e)=>typeof e=="object"?sh(s,t,e):((i,n,o)=>{let r=n.hasOwnProperty(o);return n.constructor.createProperty(o,i),r?Object.getOwnPropertyDescriptor(n,o):void 0})(s,t,e)}function ht(s){return y({...s,state:!0,attribute:!1})}var Qt=(s,t,e)=>(e.configurable=!0,e.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(s,t,e),e);function J(s,t){return(e,i,n)=>{let o=r=>r.renderRoot?.querySelector(s)??null;if(t){let{get:r,set:a}=typeof i=="object"?e:n??(()=>{let l=Symbol();return{get(){return this[l]},set(h){this[l]=h}}})();return Qt(e,i,{get(){let l=r.call(this);return l===void 0&&(l=o(this),(l!==null||this.hasUpdated)&&a.call(this,l)),l}})}return Qt(e,i,{get(){return o(this)}})}}var nh=O`
  :host {
    box-sizing: border-box;
  }

  :host *,
  :host *::before,
  :host *::after {
    box-sizing: inherit;
  }

  [hidden],
  :host([hidden]) {
    display: none !important;
  }
`,oh=/;\s+$/;function rh(s){return s.replace(/[A-Z]/g,t=>`-${t.toLowerCase()}`)}function ur(s){let{property:t,value:e,element:i}=s;if(e){let n=i.getAttribute("style")||"";n&&(n.match(oh)||(n+=";"),n+=" ");let o=`${t}: ${e}`;return n.includes(o)?void 0:`${n}${o};`}return null}var wi,H=class extends Rt{constructor(){super(),hr(this,wi,!1),this.initialReflectedProperties=new Map,this.didSSR=!!this.shadowRoot,this.customStates={set:(t,e)=>{if(this.internals?.states)try{e?this.internals.states.add(t):this.internals.states.delete(t)}catch(i){if(String(i).includes("must start with '--'"))console.error("Your browser implements an outdated version of CustomStateSet. Consider using a polyfill");else throw i}},has:t=>{if(!this.internals?.states)return!1;try{return this.internals.states.has(t)}catch{return!1}}};try{this.internals=this.attachInternals()}catch{console.error("Element internals are not supported in your browser. Consider using a polyfill")}this.customStates.set("wa-defined",!0);let s=this.constructor;for(let[t,e]of s.elementProperties)e.default==="inherit"&&e.initial!==void 0&&typeof t=="string"&&this.customStates.set(`initial-${t}-${e.initial}`,!0)}static get styles(){let s=Array.isArray(this.css)?this.css:this.css?[this.css]:[];return[nh,...s]}connectedCallback(){super.connectedCallback(),this.didSSR||this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `)),this.didSSR&&this.updateComplete.then(()=>{this.shadowRoot?.prepend(document.createComment(` Web Awesome: https://webawesome.com/docs/components/${this.localName.replace("wa-","")} `))})}attributeChangedCallback(s,t,e){lr(this,wi)||(this.constructor.elementProperties.forEach((i,n)=>{i.reflect&&this[n]!=null&&this.initialReflectedProperties.set(n,this[n])}),cr(this,wi,!0)),super.attributeChangedCallback(s,t,e)}willUpdate(s){super.willUpdate(s),this.initialReflectedProperties.forEach((t,e)=>{s.has(e)&&this[e]==null&&(this[e]=t)})}firstUpdated(s){super.firstUpdated(s),this.didSSR&&this.shadowRoot?.querySelectorAll("slot").forEach(t=>{t.dispatchEvent(new Event("slotchange",{bubbles:!0,composed:!1,cancelable:!1}))})}update(s){try{super.update(s)}catch(t){if(this.didSSR&&!this.hasUpdated){let e=new Event("lit-hydration-error",{bubbles:!0,composed:!0,cancelable:!1});e.error=t,this.dispatchEvent(e)}throw t}}setStyle(s,t){if(!this.style){let e=ur({property:rh(s),value:t,element:this});e&&this.setAttribute("style",e);return}this.style[s]=t}setStyleProperty(s,t){if(!this.style){let e=ur({property:s,value:t,element:this});e&&this.setAttribute("style",e);return}this.style.setProperty(s,t)}relayNativeEvent(s,t){s.stopImmediatePropagation(),this.dispatchEvent(new s.constructor(s.type,{...s,...t}))}};wi=new WeakMap;f([y()],H.prototype,"dir",2);f([y()],H.prototype,"lang",2);f([y({type:Boolean,reflect:!0,attribute:"did-ssr"})],H.prototype,"didSSR",2);var $t=class extends H{constructor(){super(...arguments),this.variant="brand",this.size="m"}handleSizeChange(){Tt(this.localName,this.size)}render(){return F`
      <div part="icon">
        <slot name="icon"></slot>
      </div>

      <div part="message">
        <slot></slot>
      </div>
    `}};$t.css=[sr,he,ft];f([y({reflect:!0})],$t.prototype,"variant",2);f([y({reflect:!0})],$t.prototype,"appearance",2);f([y({reflect:!0})],$t.prototype,"size",2);f([G("size")],$t.prototype,"handleSizeChange",1);$t=f([U("wa-callout")],$t);var dr=()=>({checkValidity(s){let t=s.input,e={message:"",isValid:!0,invalidKeys:[]};if(!t)return e;let i=!0;if("checkValidity"in t&&(i=t.checkValidity()),i)return e;if(e.isValid=!1,"validationMessage"in t&&(e.message=t.validationMessage),!("validity"in t))return e.invalidKeys.push("customError"),e;for(let n in t.validity){if(n==="valid")continue;let o=n;t.validity[o]&&e.invalidKeys.push(o)}return e}});var bi=class extends Event{constructor(){super("wa-invalid",{bubbles:!0,cancelable:!1,composed:!0})}};var ah=()=>({observedAttributes:["custom-error"],checkValidity(s){let t={message:"",isValid:!0,invalidKeys:[]};return s.customError&&(t.message=s.customError,t.isValid=!1,t.invalidKeys=["customError"]),t}}),ot=class extends H{constructor(){super(),this.name=null,this.disabled=!1,this.required=!1,this.assumeInteractionOn=["input"],this.validators=[],this.valueHasChanged=!1,this.hasInteracted=!1,this.customError=null,this.emittedEvents=[],this.emitInvalid=s=>{s.target===this&&(this.hasInteracted=!0,this.dispatchEvent(new bi))},this.handleInteraction=s=>{let t=this.emittedEvents;t.includes(s.type)||t.push(s.type),t.length===this.assumeInteractionOn?.length&&(this.hasInteracted=!0)},"addEventListener"in this&&this.addEventListener("invalid",this.emitInvalid)}static get validators(){return[ah()]}static get observedAttributes(){let s=new Set(super.observedAttributes||[]);for(let t of this.validators)if(t.observedAttributes)for(let e of t.observedAttributes)s.add(e);return[...s]}connectedCallback(){super.connectedCallback(),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.updateValidity()}):this.updateValidity(),this.assumeInteractionOn.forEach(s=>{this.addEventListener?.(s,this.handleInteraction)})}firstUpdated(...s){super.firstUpdated(...s),this.updateValidity()}willUpdate(s){if(!!1&&s.has("customError")&&(this.customError||(this.customError=null),this.setCustomValidity(this.customError||"")),s.has("value")||s.has("disabled")||s.has("defaultValue")){let t=this.value;this.updateFormValue(t)}s.has("disabled")&&(this.customStates.set("disabled",this.disabled),(this.hasAttribute("disabled")||!!1&&!this.matches(":disabled"))&&this.toggleAttribute("disabled",this.disabled)),super.willUpdate(s),this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>this.updateValidity()):this.updateValidity()}updateFormValue(s){if(Array.isArray(s)){if(this.name){let t=new FormData;for(let e of s)t.append(this.name,e);this.setValue(t,t)}}else this.setValue(s,s)}get labels(){return this.internals.labels}getForm(){return this.internals.form}set form(s){s?this.setAttribute("form",s):this.removeAttribute("form")}get form(){return this.internals.form}get validity(){return this.internals.validity}get willValidate(){return this.internals.willValidate}get validationMessage(){return this.internals.validationMessage}checkValidity(){return this.updateValidity(),this.internals.checkValidity()}reportValidity(){return this.updateValidity(),this.hasInteracted=!0,this.internals.reportValidity()}get validationTarget(){return this.input||void 0}setValidity(...s){let t=s[0],e=s[1],i=s[2];i||(i=this.validationTarget),this.internals.setValidity(t,e,i||void 0),this.requestUpdate("validity"),this.setCustomStates()}setCustomStates(){let s=!!this.required,t=this.internals.validity.valid,e=this.hasInteracted;this.customStates.set("required",s),this.customStates.set("optional",!s),this.customStates.set("invalid",!t),this.customStates.set("valid",t),this.customStates.set("user-invalid",!t&&e),this.customStates.set("user-valid",t&&e)}setCustomValidity(s){if(!s){this.customError=null,this.setValidity({});return}this.customError=s,this.setValidity({customError:!0},s,this.validationTarget)}formResetCallback(){this.resetValidity(),this.hasInteracted=!1,this.valueHasChanged=!1,this.emittedEvents=[],this.updateValidity()}formDisabledCallback(s){this.disabled=s,this.updateValidity()}formStateRestoreCallback(s,t){this.didSSR&&!this.hasUpdated?this.updateComplete.then(()=>{this.value=s,t==="restore"&&this.resetValidity(),this.updateValidity()}):(this.value=s,t==="restore"&&this.resetValidity(),this.updateValidity())}setValue(...s){let[t,e]=s;this.internals.setFormValue(t,e)}get allValidators(){let s=this.constructor.validators||[],t=this.validators||[];return[...s,...t]}resetValidity(){this.setCustomValidity(""),this.setValidity({})}updateValidity(){if(this.disabled||this.hasAttribute("disabled")||!this.willValidate){this.resetValidity();return}let s=this.allValidators;if(!s?.length)return;let t={customError:!!this.customError},e=this.validationTarget||this.input||void 0,i="";for(let n of s){let{isValid:o,message:r,invalidKeys:a}=n.checkValidity(this);o||(i||(i=r),a?.length>=0&&a.forEach(l=>t[l]=!0))}i||(i=this.validationMessage),this.setValidity(t,i,e)}};ot.formAssociated=!0;f([y({reflect:!0})],ot.prototype,"name",2);f([y({type:Boolean})],ot.prototype,"disabled",2);f([y({state:!0,attribute:!1})],ot.prototype,"valueHasChanged",2);f([y({state:!0,attribute:!1})],ot.prototype,"hasInteracted",2);f([y({attribute:"custom-error",reflect:!0})],ot.prototype,"customError",2);f([y({attribute:!1,state:!0,type:Object})],ot.prototype,"validity",1);var ce=class{constructor(s,...t){this.slotNames=[],this.handleSlotChange=e=>{let i=e.target;(this.slotNames.includes("[default]")&&!i.name||i.name&&this.slotNames.includes(i.name))&&this.host.requestUpdate()},(this.host=s).addController(this),this.slotNames=t}hasDefaultSlot(){return this.host.childNodes?[...this.host.childNodes].some(s=>{if(s.nodeType===Node.TEXT_NODE&&s.textContent.trim()!=="")return!0;if(s.nodeType===Node.ELEMENT_NODE){let t=s;if(t.tagName.toLowerCase()==="wa-visually-hidden")return!1;if(!t.hasAttribute("slot"))return!0}return!1}):!1}hasNamedSlot(s){return this.host.querySelector?.(`:scope > [slot="${s}"]`)!==null}test(s,t){return t&&this.host.didSSR&&!this.host.hasUpdated?!!this.host[t]:s==="[default]"?this.hasDefaultSlot():this.hasNamedSlot(s)}hostConnected(){let s=this.host.shadowRoot;s&&"addEventListener"in s&&s.addEventListener("slotchange",this.handleSlotChange)}hostDisconnected(){let s=this.host.shadowRoot;s&&"removeEventListener"in s&&s.removeEventListener("slotchange",this.handleSlotChange)}};var mr=O`
  @layer wa-component {
    :host {
      display: inline-block;

      /* Workaround because Chrome doesn't like :host(:has()) below
       * https://issues.chromium.org/issues/40062355
       * Firefox doesn't like this nested rule, so both are needed */
      &:has(wa-badge) {
        position: relative;
      }
    }

    /* Apply relative positioning only when needed to position wa-badge
     * This avoids creating a new stacking context for every button */
    :host(:has(wa-badge)) {
      position: relative;
    }
  }

  .button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    user-select: none;
    -webkit-user-select: none;
    white-space: nowrap;
    vertical-align: middle;
    transition-property: background, border, box-shadow, color, opacity, transform;
    transition-duration: var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    transform-origin: center;
    cursor: pointer;
    padding: 0 var(--wa-form-control-padding-inline);
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--wa-font-weight-action);
    height: var(--wa-form-control-height);
    width: 100%;

    background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));

    border-color: transparent;
    color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-form-control-border-radius));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-form-control-border-radius));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-form-control-border-radius));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-form-control-border-radius));
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
  }

  /* Hover and active transforms */
  .button:not(.disabled):not(.loading) {
    @media (hover: hover) {
      &:hover {
        transform: var(--wa-button-transform-hover);
      }
    }
    &:active {
      transform: var(--wa-button-transform-active);
    }

    @media (prefers-reduced-motion: reduce) {
      &:hover,
      &:active {
        transform: none;
      }
    }
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
        background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='filled-outlined']) {
    /* Indentation overrides for grouping outlined */
    margin-inline-start: var(--_button-horizontal-indent-outlined);
    margin-block-start: var(--_button-vertical-indent-outlined);

    .button {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      color: var(--wa-color-on-normal, var(--wa-color-neutral-on-normal));
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-normal, var(--wa-color-neutral-fill-normal)),
        var(--wa-color-mix-active)
      );
    }
  }

  :host([appearance='accent']) {
    /* Indentation overrides for grouping */
    margin-inline-start: var(--_button-horizontal-indent);
    margin-block-start: var(--_button-vertical-indent);

    .button {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
    @media (hover: hover) {
      .button:not(.disabled):not(.loading):hover {
        background-color: color-mix(
          in oklab,
          var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
          var(--wa-color-mix-hover)
        );
      }
    }
    .button:not(.disabled):not(.loading):active {
      background-color: color-mix(
        in oklab,
        var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud)),
        var(--wa-color-mix-active)
      );
    }
  }

  /* Focus states */
  .button:focus {
    outline: none;
  }

  .button:focus-visible {
    outline: var(--wa-focus-ring);
    outline-offset: var(--wa-focus-ring-offset);
  }

  /* Disabled state */
  :host([disabled]) {
    opacity: 0.5;
    cursor: not-allowed;

    /* When disabled, prevent mouse events from bubbling up from children */
    .button {
      pointer-events: none;
    }
  }

  /* Keep it last so Safari doesn't stop parsing this block */
  .button::-moz-focus-inner {
    border: 0;
  }

  /* Icon buttons */
  .button.is-icon-button {
    outline-offset: 2px;
    width: var(--wa-form-control-height);
    aspect-ratio: 1;
  }

  /* Icon buttons with a caret need to grow to fit both the icon and the caret */
  .button.is-icon-button.caret {
    width: auto;
    aspect-ratio: auto;
    min-width: var(--wa-form-control-height);
  }

  /* Pill modifier */
  :host([pill]) .button {
    border-start-start-radius: var(--_button-start-start-radius, var(--wa-border-radius-pill));
    border-start-end-radius: var(--_button-start-end-radius, var(--wa-border-radius-pill));
    border-end-start-radius: var(--_button-end-start-radius, var(--wa-border-radius-pill));
    border-end-end-radius: var(--_button-end-end-radius, var(--wa-border-radius-pill));
  }

  /*
   * Label
   */

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    pointer-events: none;
  }

  .label {
    display: inline-block;
  }

  .is-icon-button .label {
    display: flex;
    justify-content: center;
  }

  .label::slotted(wa-icon) {
    align-self: center;
  }

  /*
   * Caret modifier
   */

  wa-icon[part='caret'] {
    display: flex;
    align-self: center;
    align-items: center;

    &::part(svg) {
      width: 0.875em;
      height: 0.875em;
    }

    .button:has(&) .end {
      display: none;
    }
  }

  /*
   * Loading modifier
   */

  .loading {
    position: relative;
    cursor: wait;

    .start,
    .label,
    .end,
    .caret {
      /* Hidden with opacity, not visibility, so the label stays in the accessibility tree */
      opacity: 0;

      /* Unlike visibility: hidden, opacity leaves the content clickable */
      pointer-events: none;
    }

    wa-spinner {
      --indicator-color: currentColor;
      --track-color: color-mix(in oklab, currentColor, transparent 90%);

      position: absolute;
      font-size: 1em;
      height: 1em;
      width: 1em;
      top: calc(50% - 0.5em);
      left: calc(50% - 0.5em);
    }
  }

  /*
   * Badges
   */

  .button ::slotted(wa-badge) {
    border-color: var(--wa-color-surface-default);
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host(:dir(rtl)) ::slotted(wa-badge) {
    translate: -50% -50%;
  }

  /*
  * Button spacing
  */

  slot[name='start']::slotted(*) {
    margin-inline-end: 0.75em;
  }

  slot[name='end']::slotted(*),
  .button:not(.visually-hidden-label) [part='caret'] {
    margin-inline-start: 0.75em;
  }
`;var Es=new Set,ue=new Map,Mt,ks="ltr",As="en",pr=typeof MutationObserver<"u"&&typeof document<"u"&&typeof document.documentElement<"u";if(pr){let s=new MutationObserver(fr);ks=document.documentElement.dir||"ltr",As=document.documentElement.lang||navigator.language,s.observe(document.documentElement,{attributes:!0,attributeFilter:["dir","lang"]})}function Ne(...s){s.map(t=>{let e=t.$code.toLowerCase();ue.has(e)?ue.set(e,Object.assign(Object.assign({},ue.get(e)),t)):ue.set(e,t),Mt||(Mt=t)}),fr()}function fr(){pr&&(ks=document.documentElement.dir||"ltr",As=document.documentElement.lang||navigator.language),[...Es.keys()].map(s=>{typeof s.requestUpdate=="function"&&s.requestUpdate()})}var yi=class{constructor(t){this.host=t,this.host.addController(this)}hostConnected(){Es.add(this.host)}hostDisconnected(){Es.delete(this.host)}dir(){return`${this.host.dir||ks}`.toLowerCase()}lang(){let t=`${this.host.lang||As}`.toLowerCase().replace(/_/g,"-");try{return new Intl.Locale(t),t}catch{return Mt?Mt.$code.toLowerCase():"en"}}getTranslationData(t){var e,i;let n;try{n=new Intl.Locale(t.replace(/_/g,"-"))}catch{return{locale:void 0,language:"",region:"",primary:void 0,secondary:void 0}}let o=n.language.toLowerCase(),r=(i=(e=n.region)===null||e===void 0?void 0:e.toLowerCase())!==null&&i!==void 0?i:"",a=ue.get(`${o}-${r}`),l=ue.get(o);return{locale:n,language:o,region:r,primary:a,secondary:l}}exists(t,e){var i;let{primary:n,secondary:o}=this.getTranslationData((i=e.lang)!==null&&i!==void 0?i:this.lang());return e=Object.assign({includeFallback:!1},e),!!(n&&n[t]||o&&o[t]||e.includeFallback&&Mt&&Mt[t])}term(t,...e){let{primary:i,secondary:n}=this.getTranslationData(this.lang()),o;if(i&&i[t])o=i[t];else if(n&&n[t])o=n[t];else if(Mt&&Mt[t])o=Mt[t];else return console.error(`No translation found for: ${String(t)}`),String(t);return typeof o=="function"?o(...e):o}date(t,e){return t=new Date(t),new Intl.DateTimeFormat(this.lang(),e).format(t)}number(t,e){return t=Number(t),isNaN(t)?"":new Intl.NumberFormat(this.lang(),e).format(t)}relativeTime(t,e,i){return new Intl.RelativeTimeFormat(this.lang(),i).format(t,e)}};var gr={$code:"en",$name:"English",$dir:"ltr",alignCenter:"Align center",alignEnd:"Align end",alignJustify:"Justify",alignment:"Alignment",alignStart:"Align start",allTagsRemoved:"All tags removed",alternativeText:"Alternative text",am:"AM",apply:"Apply",autosizeColumn:"Autosize column",blockquote:"Blockquote",bold:"Bold",bulletList:"Bulleted list",caption:"Caption",captions:"Captions",carousel:"Carousel",cell:"Cell",chooseDate:"Choose date",chooseDecade:"Choose decade",chooseMonth:"Choose month",chooseTime:"Choose time",chooseYear:"Choose year",clearEntry:"Clear entry",clearFilter:"Clear filter",clearFormatting:"Clear formatting",clearSort:"Clear sort",close:"Close",closeCalendar:"Close calendar",closeTimeInput:"Close time picker",code:"Code",codeBlock:"Code block",collapseRow:"Collapse row",colorBlue:"Blue",colorGray:"Gray",colorGreen:"Green",colorOrange:"Orange",colorPink:"Pink",colorPurple:"Purple",colorRed:"Red",colorYellow:"Yellow",column:"Column",columnMenu:"Column options",columnMovedToPosition:(s,t,e)=>`${s} moved to position ${t} of ${e}`,columns:"Columns",compactPageXOfY:(s,t)=>`${s} of ${t}`,completed:"Completed",copied:"Copied",copy:"Copy",createOption:s=>`Create "${s}"`,currentlyPlaying:"currently playing",currentValue:"Current value",date:"Date",datePickerKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the calendar.",day:"Day",dayPeriod:"AM/PM",decrement:"Decrement",deleteColumn:"Delete column",deleteRow:"Delete row",deleteTable:"Delete table",deselectAllRows:"Deselect all rows",disabled:"Disabled",dropFileHere:"Drop file here or click to browse",dropFilesHere:"Drop files here or click to browse",editEmbed:"Edit embed",editImage:"Edit image",editLink:"Edit link",embed:"Embed",embedPlaceholder:"Paste a URL or embed code",embedRemoved:"Embed removed",embedUrl:"Embed URL",empty:"Empty",endDate:"End date",enterAtLeastNumCharacters:s=>`Enter at least ${s} characters`,enterFullscreen:"Enter fullscreen",enterUpToNumCharacters:s=>`Enter up to ${s} characters`,error:"Error",exitFullscreen:"Exit fullscreen",expandRow:"Expand row",filterByColumn:s=>`Filter by ${s}`,filterFrom:"From",filterMax:"Max",filterMin:"Min",filterTo:"To",firstPage:"First page",formatMenu:"More formatting",formatting:"Formatting",goToSlide:(s,t)=>`Go to slide ${s} of ${t}`,heading:"Heading",headingLevel:s=>`Heading ${s}`,hideColumn:"Hide column",hidePassword:"Hide password",highlight:"Highlight",highlightColor:"Highlight color",horizontalRule:"Horizontal rule",hour:"Hour",image:"Image",imageRemoved:"Image removed",imageUrl:"Image URL",incompleteDate:"Enter a valid date.",increment:"Increment",indent:"Indent",inlineWithText:"In line with text",insertColumnAfter:"Insert column after",insertColumnBefore:"Insert column before",insertEmbed:"Insert embed",insertImage:"Insert image",insertLink:"Insert link",insertRowAbove:"Insert row above",insertRowBelow:"Insert row below",insertTable:"Insert table",insertTableOfSize:(s,t)=>`Insert ${s} by ${t} table`,italic:"Italic",jumpBackwardX:s=>`Jump back ${s} pages`,jumpForwardX:s=>`Jump forward ${s} pages`,keyAlt:"Alt",keyCtrl:"Ctrl",keyShift:"Shift",lastPage:"Last page",lightbox:"Lightbox",link:"Link",linkRemoved:"Link removed",linkUrl:"Link URL",lists:"Lists",loading:"Loading",locked:"Locked",mediaLoadError:"Unable to load media",mergeCells:"Merge cells",minute:"Minute",month:"Month",moreOptions:"More Options",moveColumnAfter:"Move column after",moveColumnBefore:"Move column before",moveRowDown:"Move row down",moveRowUp:"Move row up",mute:"Mute",nextDecade:"Next decade",nextMonth:"Next month",nextPage:"Next page",nextSlide:"Next slide",nextVideo:"Next Video",nextYear:"Next year",noColor:"No color",noData:"No data",noOptions:"No options",noResults:"No matching results",noSuggestions:"No suggestions",notCompleted:"Not completed",now:"Now",numCharacters:s=>s===1?"1 character":`${s} characters`,numCharactersRemaining:s=>s===1?"1 character remaining":`${s} characters remaining`,numOptionsAvailable:s=>s===0?"No options available":s===1?"1 option available":`${s} options available`,numOptionsSelected:s=>s===0?"No options selected":s===1?"1 option selected":`${s} options selected`,numRowsCopied:s=>s===1?"1 row copied":`${s} rows copied`,numRowsSelected:s=>s===1?"1 row selected":`${s} rows selected`,openInNewTab:"Open in new tab",openLink:"Open link",optionPosition:(s,t,e)=>`${s}, ${t} of ${e}`,optionsLoadError:"Options could not be loaded",orderedList:"Numbered list",outdent:"Outdent",pageXOfY:(s,t)=>`Page ${s} of ${t}`,pagination:"Pagination",paragraph:"Paragraph",pasteAsPlainText:"Paste as plain text",pause:"Pause",pauseAnimation:"Pause animation",pictureInPicture:"Picture in picture",pinLeft:"Pin left",pinRight:"Pin right",play:"Play",playAnimation:"Play animation",playbackSpeed:"Playback speed",playlist:"Playlist",pm:"PM",previousDecade:"Previous decade",previousMonth:"Previous month",previousPage:"Previous page",previousSlide:"Previous slide",previousVideo:"Previous video",previousYear:"Previous year",progress:"Progress",rangeTooLong:s=>s===1?"Select a range no longer than 1 day":`Select a range no longer than ${s} days`,rangeTooShort:s=>s===1?"Select a range at least 1 day long":`Select a range at least ${s} days long`,readonly:"Read-only",redo:"Redo",remove:"Remove",removeLink:"Remove link",resetColumns:"Reset columns",resize:"Resize",resizeColumn:"Resize column",row:"Row",rowsAndColumns:(s,t)=>`${s} rows, ${t} columns`,rowsPerPage:"Rows per page",scrollableRegion:"Scrollable region",scrollToEnd:"Scroll to end",scrollToStart:"Scroll to start",search:"Search",second:"Second",seek:"Seek",seekProgress:(s,t)=>`${s} of ${t}`,selectAColorFromTheScreen:"Select a color from the screen",selectAllRows:"Select all rows",selectCell:"Select cell",selected:"Selected",selectedDateLabel:s=>`Selected: ${s}`,selectedRangeLabel:s=>`Selected range: ${s}`,selectGroup:"Select group",selectionCleared:"Selection cleared",selectRow:"Select row",selectTable:"Select table",showingNofMRows:(s,t)=>`Showing ${s} of ${t} rows`,showingXtoYofZ:(s,t,e)=>`${s}\u2013${t} of ${e}`,showPassword:"Show password",slideNum:s=>`Slide ${s}`,sortAscending:"Sort ascending",sortColumn:"Sort column",sortDescending:"Sort descending",splitCell:"Split cell",startDate:"Start date",steps:"Steps",stepXOfY:(s,t)=>`Step ${s} of ${t}`,strikethrough:"Strikethrough",subscript:"Subscript",suggestions:"Suggestions",suggestionsAvailable:s=>s===1?"1 suggestion available":`${s} suggestions available`,suggestionsLoadError:"Suggestions could not be loaded",superscript:"Superscript",tableInserted:"Table inserted",tableOptions:"Table options",tableSize:"Table size",tagAdded:s=>`${s} added`,tagAlreadyAdded:s=>`${s} is already added`,tagInputKeyboardHelp:"Press Backspace or Delete to remove this tag.",tagRemoved:s=>`${s} removed`,textColor:"Text color",textStyle:"Text style",time:"Time",timeInputKeyboardHelp:"Use arrow keys to change values; press Alt+Down Arrow to open the time picker.",title:"Title",today:"Today",toggleColorFormat:"Toggle color format",toggleHeaderColumn:"Header column",toggleHeaderRow:"Header row",tooFewTags:s=>s===1?"Add at least 1 tag":`Add at least ${s} tags`,tooManyTags:s=>s===1?"Add no more than 1 tag":`Add no more than ${s} tags`,underline:"Underline",undo:"Undo",unmute:"Unmute",unpin:"Unpin",unpinColumn:"Unpin column",url:"URL",videoPlayer:"Video player",volume:"Volume",wrapTextEnd:"Image at end, text wraps",wrapTextStart:"Image at start, text wraps",year:"Year",zoomIn:"Zoom in",zoomOut:"Zoom out"};Ne(gr);var vr=gr;var rt=class extends yi{lang(){return this.host.didSSR&&!this.host.hasUpdated?this.host.lang||"en":super.lang()}};Ne(vr);var xi={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Ci=s=>(...t)=>({_$litDirective$:s,values:t}),de=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var et=Ci(class extends de{constructor(s){if(super(s),s.type!==xi.ATTRIBUTE||s.name!=="class"||s.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(s){return" "+Object.keys(s).filter(t=>s[t]).join(" ")+" "}update(s,[t]){if(this.st===void 0){this.st=new Set,s.strings!==void 0&&(this.nt=new Set(s.strings.join(" ").split(/\s/).filter(i=>i!=="")));for(let i in t)t[i]&&!this.nt?.has(i)&&this.st.add(i);return this.render(t)}let e=s.element.classList;for(let i of this.st)i in t||(e.remove(i),this.st.delete(i));for(let i in t){let n=!!t[i];n===this.st.has(i)||this.nt?.has(i)||(n?(e.add(i),this.st.add(i)):(e.remove(i),this.st.delete(i)))}return lt}});var ct=s=>s??N;var br=Symbol.for(""),lh=s=>{if(s?.r===br)return s?._$litStatic$};var Rs=(s,...t)=>({_$litStatic$:t.reduce((e,i,n)=>e+(o=>{if(o._$litStatic$!==void 0)return o._$litStatic$;throw Error(`Value passed to 'literal' function must be a 'literal' result: ${o}. Use 'unsafeStatic' to pass non-literal values, but
            take care to ensure page security.`)})(i)+s[n+1],s[0]),r:br}),wr=new Map,Ts=s=>(t,...e)=>{let i=e.length,n,o,r=[],a=[],l,h=0,c=!1;for(;h<i;){for(l=t[h];h<i&&(o=e[h],(n=lh(o))!==void 0);)l+=n+t[++h],c=!0;h!==i&&a.push(o),r.push(l),h++}if(h===i&&r.push(t[i]),c){let u=r.join("$$lit$$");(t=wr.get(u))===void 0&&(r.raw=r,wr.set(u,t=r)),e=a}return s(t,...e)},Si=Ts(F),dm=Ts(Xo),mm=Ts(Zo);var A=class extends ot{constructor(){super(...arguments),this.assumeInteractionOn=["click"],this.hasSlotController=new ce(this,"[default]","start","end"),this.localize=new rt(this),this.invalid=!1,this.isIconButton=!1,this.title="",this.variant="neutral",this.appearance="accent",this.size="m",this.withCaret=!1,this.withStart=!1,this.withEnd=!1,this.disabled=!1,this.loading=!1,this.pill=!1,this.type="button"}static get validators(){return[...super.validators,dr()]}handleSizeChange(){Tt(this.localName,this.size)}constructLightDOMButton(){let s=document.createElement("button");for(let t of this.attributes)t.name!=="style"&&s.setAttribute(t.name,t.value);return s.type=this.type,s.style.position="absolute !important",s.style.width="0 !important",s.style.height="0 !important",s.style.clipPath="inset(50%) !important",s.style.overflow="hidden !important",s.style.whiteSpace="nowrap !important",this.name&&(s.name=this.name),s.value=this.value||"",s}handleClick(s){if(this.disabled||this.loading){s.preventDefault(),s.stopImmediatePropagation();return}if(this.type!=="submit"&&this.type!=="reset"||!this.getForm())return;let e=!1,i=()=>{if(e||(e=!0,window.removeEventListener("click",n),s.defaultPrevented))return;let o=this.constructLightDOMButton();this.parentElement?.append(o),o.click(),o.remove()},n=o=>{o===s&&i()};window.addEventListener("click",n),setTimeout(i)}handleInvalid(){this.dispatchEvent(new bi)}handleLabelSlotChange(){let s=this.labelSlot.assignedNodes({flatten:!0}),t=!1,e=!1,i=!1,n=!1;[...s].forEach(o=>{if(o.nodeType===Node.ELEMENT_NODE){let r=o;r.localName==="wa-icon"?(e=!0,t||(t=r.label!==void 0)):n=!0}else o.nodeType===Node.TEXT_NODE&&(o.textContent?.trim()||"").length>0&&(i=!0)}),this.isIconButton=e&&!i&&!n,this.customStates.set("icon-button",this.isIconButton),this.isIconButton&&!t&&console.warn('Icon buttons must have a label for screen readers. Add <wa-icon label="..."> to remove this warning.',this)}isButton(){return!this.href}isLink(){return!!this.href}handleDisabledChange(){this.customStates.set("disabled",this.disabled),this.updateValidity()}handleHrefChange(){this.customStates.set("link",this.isLink())}handleLoadingChange(){this.customStates.set("loading",this.loading)}setValue(...s){}click(){this.button.click()}focus(s){this.button.focus(s)}blur(){this.button.blur()}render(){let s=this.isLink(),t=s?Rs`a`:Rs`button`;return Si`
      <${t}
        part="base button"
        class=${et({button:!0,caret:this.withCaret,disabled:this.disabled,loading:this.loading,rtl:this.localize.dir()==="rtl","has-label":this.hasSlotController.test("[default]"),"has-start":this.hasSlotController.test("start","withStart"),"has-end":this.hasSlotController.test("end","withEnd"),"is-icon-button":this.isIconButton})}
        ?disabled=${ct(s?void 0:this.disabled)}
        type=${ct(s?void 0:this.type)}
        title=${this.title}
        name=${ct(s?void 0:this.name)}
        value=${ct(s?void 0:this.value)}
        href=${ct(s?this.href:void 0)}
        target=${ct(s?this.target:void 0)}
        download=${ct(s?this.download:void 0)}
        rel=${ct(s&&this.rel?this.rel:void 0)}
        role=${ct(s?void 0:"button")}
        aria-disabled=${ct(s&&this.disabled?"true":void 0)}
        aria-busy=${this.loading?"true":"false"}
        tabindex=${this.disabled?"-1":"0"}
        @invalid=${this.isButton()?this.handleInvalid:null}
        @click=${this.handleClick}
      >
        <slot name="start" part="start" class="start"></slot>
        <slot part="label" class="label" @slotchange=${this.handleLabelSlotChange}></slot>
        <slot name="end" part="end" class="end"></slot>
        ${this.withCaret?Si`
                <wa-icon part="caret" class="caret" library="system" name="chevron-down" variant="solid"></wa-icon>
              `:""}
        ${this.loading?Si`<wa-spinner part="spinner"></wa-spinner>`:""}
      </${t}>
    `}};A.shadowRootOptions={...ot.shadowRootOptions,delegatesFocus:!0};A.css=[mr,he,ft];f([J(".button")],A.prototype,"button",2);f([J("slot:not([name])")],A.prototype,"labelSlot",2);f([ht()],A.prototype,"invalid",2);f([ht()],A.prototype,"isIconButton",2);f([y()],A.prototype,"title",2);f([y({reflect:!0})],A.prototype,"variant",2);f([y({reflect:!0})],A.prototype,"appearance",2);f([y({reflect:!0})],A.prototype,"size",2);f([G("size")],A.prototype,"handleSizeChange",1);f([y({attribute:"with-caret",type:Boolean,reflect:!0})],A.prototype,"withCaret",2);f([y({attribute:"with-start",type:Boolean})],A.prototype,"withStart",2);f([y({attribute:"with-end",type:Boolean})],A.prototype,"withEnd",2);f([y({type:Boolean})],A.prototype,"disabled",2);f([y({type:Boolean,reflect:!0})],A.prototype,"loading",2);f([y({type:Boolean,reflect:!0})],A.prototype,"pill",2);f([y()],A.prototype,"type",2);f([y({reflect:!0})],A.prototype,"name",2);f([y({reflect:!0})],A.prototype,"value",2);f([y({reflect:!0})],A.prototype,"href",2);f([y()],A.prototype,"target",2);f([y()],A.prototype,"rel",2);f([y()],A.prototype,"download",2);f([y({attribute:"formaction"})],A.prototype,"formAction",2);f([y({attribute:"formenctype"})],A.prototype,"formEnctype",2);f([y({attribute:"formmethod"})],A.prototype,"formMethod",2);f([y({attribute:"formnovalidate",type:Boolean})],A.prototype,"formNoValidate",2);f([y({attribute:"formtarget"})],A.prototype,"formTarget",2);f([G("disabled",{waitUntilFirstUpdate:!0})],A.prototype,"handleDisabledChange",1);f([G("href")],A.prototype,"handleHrefChange",1);f([G("loading",{waitUntilFirstUpdate:!0})],A.prototype,"handleLoadingChange",1);A=f([U("wa-button")],A);A.disableWarning?.("change-in-update");var yr=O`
  :host {
    --track-width: 2px;
    --track-color: var(--wa-color-neutral-fill-normal);
    --indicator-color: var(--wa-color-brand-fill-loud);
    --speed: 2s;
    --size: 1em;

    /*
      Resizing a spinner element using anything but font-size will break the animation because the animation uses em
      units. Therefore, if a spinner is used in a flex container without \`flex: none\` applied, the spinner can
      grow/shrink and break the animation. The use of \`flex: none\` on the host element prevents this by always having
      the spinner sized according to its actual dimensions.
    */
    flex: none;
    display: inline-flex;
    width: var(--size);
    height: var(--size);
  }

  svg {
    width: 100%;
    height: 100%;
    aspect-ratio: 1;
    animation: spin var(--speed) linear infinite;
  }

  .track,
  .indicator {
    --radius: calc(var(--size) / 2 - var(--track-width) / 2);
    --circumference: calc(var(--radius) * 2 * 3.141592654);

    cx: calc(var(--size) / 2);
    cy: calc(var(--size) / 2);
    r: var(--radius);
    fill: none;
    stroke-width: var(--track-width);
  }

  .track {
    stroke: var(--track-color);
  }

  .indicator {
    stroke: var(--indicator-color);
    stroke-linecap: round;
    stroke-dasharray: calc(0.597 * var(--circumference)), calc(0.796 * var(--circumference));
    stroke-dashoffset: calc(-0.04 * var(--circumference));
    animation: dash 1.5s ease-in-out infinite;
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: calc(0.008 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.278 * var(--circumference));
    }
    100% {
      stroke-dasharray: calc(0.716 * var(--circumference)), calc(1.194 * var(--circumference));
      stroke-dashoffset: calc(-0.987 * var(--circumference));
    }
  }
`;var Ps=class extends H{constructor(){super(...arguments),this.localize=new rt(this)}render(){return F`
      <svg
        part="base spinner"
        role="progressbar"
        aria-label=${this.localize.term("loading")}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle class="track" />
        <circle class="indicator" />
      </svg>
    `}};Ps.css=yr;Ps=f([U("wa-spinner")],Ps);var xr=class extends Event{constructor(){super("wa-error",{bubbles:!0,cancelable:!1,composed:!0})}};var Cr=class extends Event{constructor(){super("wa-load",{bubbles:!0,cancelable:!1,composed:!0})}};var Sr=O`
  :host {
    --primary-color: currentColor;
    --primary-opacity: 1;
    --secondary-color: currentColor;
    --secondary-opacity: 0.4;
    --rotate-angle: 0deg;

    box-sizing: content-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    vertical-align: -0.125em;
  }

  /* #region Canvas — the box the icon is centered within (mirrors Font Awesome's icon canvas). Orthogonal to font-size. */

  /* Fixed width (default): 1.25em × 1em (20 × 16px) */
  :host(:not([canvas])),
  :host([canvas='fixed']) {
    width: 1.25em;
    height: 1em;
    min-width: 1.25em; /* <-- this is what Safari respects for intrinsic */
    min-height: 1em;
  }

  /* Auto: hug the icon's width. \`auto-width\` is the deprecated alias for canvas="auto". */
  :host([canvas='auto']),
  :host([auto-width]:not([canvas])) {
    width: auto;
    height: 1em;
  }

  /* Square: 1.25em × 1.25em (20 × 20px) */
  :host([canvas='square']) {
    width: 1.25em;
    height: 1.25em;
    min-width: 1.25em;
    min-height: 1.25em;
  }

  /* Roomy: 1.5em × 1.5em (24 × 24px) */
  :host([canvas='roomy']) {
    width: 1.5em;
    height: 1.5em;
    min-width: 1.5em;
    min-height: 1.5em;
  }

  /* #endregion */

  svg {
    /* NOTE: Avoid setting fill here. A stylesheet rule beats SVG presentation attributes, breaking stroke-based
       libraries like Lucide (fill="none" stroke="currentColor") and attribute-based mutators (issue #1733). The default
       library applies fill="currentColor" in its mutator instead. */
    height: 1em;
    overflow: visible;
    width: auto;

    /* Duotone colors with path-specific opacity fallback */
    path[data-duotone-primary] {
      color: var(--primary-color);
      opacity: var(--path-opacity, var(--primary-opacity));
    }

    path[data-duotone-secondary] {
      color: var(--secondary-color);
      opacity: var(--path-opacity, var(--secondary-opacity));
    }
  }

  /* Rotation */
  :host([rotate]) {
    transform: rotate(var(--rotate-angle, 0deg));
  }

  /* Flipping */
  :host([flip='x']) {
    transform: scaleX(-1);
  }
  :host([flip='y']) {
    transform: scaleY(-1);
  }
  :host([flip='both']) {
    transform: scale(-1, -1);
  }

  /* Rotation and Flipping combined */
  :host([rotate][flip='x']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleX(-1);
  }
  :host([rotate][flip='y']) {
    transform: rotate(var(--rotate-angle, 0deg)) scaleY(-1);
  }
  :host([rotate][flip='both']) {
    transform: rotate(var(--rotate-angle, 0deg)) scale(-1, -1);
  }

  /* #region Animations — ported from Font Awesome 7.3 (--fa-* props mapped to wa-icon's --* names) */

  :host([animation='beat']) {
    animation-name: beat;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='bounce']) {
    animation-name: bounce;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
  }

  :host([animation='fade']) {
    animation-name: fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='beat-fade']) {
    animation-name: beat-fade;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip']) {
    animation-name: flip;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.5s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='flip-360']) {
    animation-name: flip-360;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='shake']) {
    animation-name: shake;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.75s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
  }

  :host([animation='spin']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-pulse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, steps(8));
  }

  /* spin-reverse is FA's reverse modifier expressed as a standalone value; reverse any spin via --animation-direction: reverse */
  :host([animation='spin-reverse']) {
    animation-name: spin;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, reverse);
    animation-duration: var(--animation-duration, 2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap']) {
    animation-name: spin-snap;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-4']) {
    animation-name: spin-snap-4;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 2.4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='spin-snap-8']) {
    animation-name: spin-snap-8;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 4s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='buzz']) {
    animation-name: buzz;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.6s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, linear);
  }

  :host([animation='wag']) {
    animation-name: wag;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: bottom center;
  }

  :host([animation='float']) {
    animation-name: float;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 3s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-in-out);
    will-change: transform;
  }

  :host([animation='swing']) {
    animation-name: swing;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 1.2s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
    transform-origin: top center;
  }

  :host([animation='jello']) {
    animation-name: jello;
    animation-delay: var(--animation-delay, 0s);
    animation-direction: var(--animation-direction, normal);
    animation-duration: var(--animation-duration, 0.9s);
    animation-iteration-count: var(--animation-iteration-count, infinite);
    animation-timing-function: var(--animation-timing, ease-out);
  }

  @media (prefers-reduced-motion: reduce) {
    :host([animation='beat']),
    :host([animation='bounce']),
    :host([animation='fade']),
    :host([animation='beat-fade']),
    :host([animation='flip']),
    :host([animation='flip-360']),
    :host([animation='shake']),
    :host([animation='spin']),
    :host([animation='spin-pulse']),
    :host([animation='spin-reverse']),
    :host([animation='spin-snap']),
    :host([animation='spin-snap-4']),
    :host([animation='spin-snap-8']),
    :host([animation='buzz']),
    :host([animation='wag']),
    :host([animation='float']),
    :host([animation='swing']),
    :host([animation='jello']) {
      animation: none !important;
      transition: none !important;
    }
  }

  /* #endregion */

  /* #region Keyframes — ported verbatim from Font Awesome 7.3 */

  @keyframes beat {
    0% {
      transform: scale(1);
    }
    25% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    45% {
      transform: scale(calc(1.22 * var(--beat-scale, 1.22)));
    }
    65% {
      transform: scale(calc(1.25 * var(--beat-scale, 1.25)));
    }
    90% {
      transform: scale(1);
    }
  }

  @keyframes bounce {
    0% {
      transform: scale(1, 1) translateY(0);
      /* No fallback by design (ported from FA 7.3): the first segment uses the user's --animation-timing or the CSS
         initial ease, while the explicit cubic-beziers on later stops drive the bounce physics. */
      animation-timing-function: var(--animation-timing);
    }
    14% {
      transform: scale(var(--bounce-start-scale-x, 1.06), var(--bounce-start-scale-y, 0.94))
        translateY(var(--bounce-anticipation, 3px));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    32% {
      transform: scale(var(--bounce-jump-scale-x, 0.94), var(--bounce-jump-scale-y, 1.12))
        translateY(calc(-1 * var(--bounce-height, 0.5em)));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    52% {
      transform: scale(1, 1) translateY(calc(-1 * var(--bounce-height, 0.5em) * 1.1));
      animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
    }
    70% {
      transform: scale(var(--bounce-land-scale-x, 1.06), var(--bounce-land-scale-y, 0.92)) translateY(0);
      animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
    }
    85% {
      transform: scale(0.98, 1.04) translateY(calc(-2px * var(--bounce-rebound, 1)));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: scale(1, 1) translateY(0);
    }
  }

  @keyframes fade {
    0% {
      opacity: 1;
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    40% {
      opacity: var(--fade-opacity, 0.4);
      transform: scale(0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }

  @keyframes beat-fade {
    0% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    25% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    45% {
      opacity: 1;
      transform: scale(var(--beat-fade-scale, 1.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    65% {
      opacity: calc(var(--beat-fade-opacity, 0.4) + 0.4);
      transform: scale(var(--beat-fade-scale, 1.28));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    100% {
      opacity: var(--beat-fade-opacity, 0.4);
      transform: scale(1);
    }
  }

  @keyframes flip {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    35% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: linear;
    }
    65% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.5));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    92% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes flip-360 {
    0% {
      transform: perspective(2em) scale(1) rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
    }
    8% {
      transform: perspective(2em) scale(var(--flip-anticipation-scale, 0.95))
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), 0deg);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    50% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), calc(var(--flip-angle, -360deg) * 0.6));
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    80% {
      transform: perspective(2em) scale(1)
        rotate3d(
          var(--flip-x, 0),
          var(--flip-y, 1),
          var(--flip-z, 0),
          calc(var(--flip-angle, -360deg) * var(--flip-overshoot, 1.04))
        );
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: perspective(2em) scale(1)
        rotate3d(var(--flip-x, 0), var(--flip-y, 1), var(--flip-z, 0), var(--flip-angle, -360deg));
    }
  }

  @keyframes shake {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(35deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    20% {
      transform: rotate(-22deg) translateX(-1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    35% {
      transform: rotate(15deg) translateX(1px);
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    50% {
      transform: rotate(-9deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    65% {
      transform: rotate(5deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    78% {
      transform: rotate(-3deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    90% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes spin {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    12% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    16.67% {
      transform: rotate(60deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    28.67% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    33.33% {
      transform: rotate(120deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    45.33% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    62% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    66.67% {
      transform: rotate(240deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    78.67% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    83.33% {
      transform: rotate(300deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    95.33% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-4 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    15% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    40% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    65% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    90% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes spin-snap-8 {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    9% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    12.5% {
      transform: rotate(45deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    21.5% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    25% {
      transform: rotate(90deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    34% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    37.5% {
      transform: rotate(135deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    46.5% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    50% {
      transform: rotate(180deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    59% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    62.5% {
      transform: rotate(225deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    71.5% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    75% {
      transform: rotate(270deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    84% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    87.5% {
      transform: rotate(315deg);
      animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    }
    96.5% {
      transform: rotate(360deg);
      animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes buzz {
    0% {
      transform: translateX(0) rotate(0deg);
      animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
    }
    5% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.5deg);
    }
    10% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.5deg);
    }
    15% {
      transform: translateX(var(--buzz-distance, 4px)) rotate(0.3deg);
    }
    20% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px))) rotate(-0.3deg);
    }
    25% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.7)) rotate(0.2deg);
    }
    30% {
      transform: translateX(calc(-1 * var(--buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
    }
    35% {
      transform: translateX(calc(var(--buzz-distance, 4px) * 0.4)) rotate(0.1deg);
    }
    40% {
      transform: translateX(0) rotate(0deg);
    }
    100% {
      transform: translateX(0) rotate(0deg);
    }
  }

  @keyframes wag {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    12% {
      transform: rotate(var(--wag-angle, 12deg));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    24% {
      transform: rotate(2deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    36% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.85));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    48% {
      transform: rotate(1deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
    }
    58% {
      transform: rotate(calc(var(--wag-angle, 12deg) * 0.6));
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes float {
    0% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    15% {
      transform: translateY(calc(-0.4 * var(--float-height, 6px))) translateX(var(--float-drift, 1px))
        rotate(var(--float-tilt, 1deg)) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    35% {
      transform: translateY(calc(-1 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-stretch-x, 0.98), var(--float-stretch-y, 1.03));
      animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
    }
    50% {
      transform: translateY(calc(-0.92 * var(--float-height, 6px))) translateX(calc(-0.5 * var(--float-drift, 1px)))
        rotate(calc(-0.5 * var(--float-tilt, 1deg))) scale(0.995, 1.01);
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
    }
    70% {
      transform: translateY(calc(-0.3 * var(--float-height, 6px))) translateX(calc(-1 * var(--float-drift, 1px)))
        rotate(calc(-1 * var(--float-tilt, 1deg))) scale(1, 1);
      animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
    }
    90% {
      transform: translateY(calc(0.05 * var(--float-height, 6px))) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
      animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
    }
    100% {
      transform: translateY(0) translateX(0) rotate(0deg)
        scale(var(--float-squash-x, 1.02), var(--float-squash-y, 0.98));
    }
  }

  @keyframes swing {
    0% {
      transform: rotate(0deg);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    8% {
      transform: rotate(var(--swing-angle, 22deg));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    18% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.85));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    28% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.65));
      animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
    }
    38% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.45));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: rotate(calc(var(--swing-angle, 22deg) * 0.25));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    56% {
      transform: rotate(calc(-1 * var(--swing-angle, 22deg) * 0.1));
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    64% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(0deg);
    }
  }

  @keyframes jello {
    0% {
      transform: scale(1, 1);
      animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
    }
    12% {
      transform: scale(var(--jello-scale-x, 1.15), calc(2 - var(--jello-scale-x, 1.15)));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    24% {
      transform: scale(calc(2 - var(--jello-scale-y, 1.12)), var(--jello-scale-y, 1.12));
      animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
    }
    36% {
      transform: scale(
        calc(1 + (var(--jello-scale-x, 1.15) - 1) * 0.5),
        calc(2 - (1 + (var(--jello-scale-x, 1.15) - 1) * 0.5))
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    48% {
      transform: scale(
        calc(2 - (1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)),
        calc(1 + (var(--jello-scale-y, 1.12) - 1) * 0.3)
      );
      animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
    }
    58% {
      transform: scale(1.02, 0.98);
      animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    }
    68% {
      transform: scale(1, 1);
    }
    100% {
      transform: scale(1, 1);
    }
  }

  /* #endregion */
`;var $s="",Fs="";function Kt(){return $s||($s=document.querySelector("[data-fa-family]")?.getAttribute("data-fa-family")||"classic"),$s}function Mi(){return Fs||(Fs=document.querySelector("[data-fa-variant]")?.getAttribute("data-fa-variant")||"solid"),Fs}var hh="",Is="";function Mr(){return hh.replace(/\/$/,"")}function ch(s){Is=s}function _r(){if(!Is){let s=document.querySelector("[data-fa-kit-code]");s&&ch(s.getAttribute("data-fa-kit-code")||"")}return Is}var Lr="7.3.0";function Os(s,t,e){let i="solid";return t==="chisel"&&(i="chisel-regular"),t==="etch"&&(i="etch-solid"),t==="graphite"&&(i="graphite-thin"),t==="jelly"&&(i="jelly-regular",e==="duo-regular"&&(i="jelly-duo-regular"),e==="fill-regular"&&(i="jelly-fill-regular")),t==="jelly-duo"&&(i="jelly-duo-regular"),t==="jelly-fill"&&(i="jelly-fill-regular"),t==="notdog"&&(e==="solid"&&(i="notdog-solid"),e==="duo-solid"&&(i="notdog-duo-solid")),t==="notdog-duo"&&(i="notdog-duo-solid"),t==="slab"&&((e==="solid"||e==="regular")&&(i="slab-regular"),e==="press-regular"&&(i="slab-press-regular")),t==="slab-press"&&(i="slab-press-regular"),t==="slab-duo"&&(i="slab-duo-regular"),t==="slab-press-duo"&&(i="slab-press-duo-regular"),t==="thumbprint"&&(i="thumbprint-light"),t==="utility"&&(i="utility-semibold"),t==="utility-duo"&&(i="utility-duo-semibold"),t==="utility-fill"&&(i="utility-fill-semibold"),t==="whiteboard"&&(i="whiteboard-semibold"),t==="mosaic"&&(i="mosaic-solid"),t==="pixel"&&(i="pixel-regular"),t==="vellum"&&(i="vellum-solid"),t==="classic"&&(e==="thin"&&(i="thin"),e==="light"&&(i="light"),e==="regular"&&(i="regular"),e==="solid"&&(i="solid")),t==="duotone"&&(e==="thin"&&(i="duotone-thin"),e==="light"&&(i="duotone-light"),e==="regular"&&(i="duotone-regular"),e==="solid"&&(i="duotone")),t==="sharp"&&(e==="thin"&&(i="sharp-thin"),e==="light"&&(i="sharp-light"),e==="regular"&&(i="sharp-regular"),e==="solid"&&(i="sharp-solid")),t==="sharp-duotone"&&(e==="thin"&&(i="sharp-duotone-thin"),e==="light"&&(i="sharp-duotone-light"),e==="regular"&&(i="sharp-duotone-regular"),e==="solid"&&(i="sharp-duotone-solid")),t==="brands"&&(i="brands"),i}function uh(s,t,e){let i=Os(s,t,e),n=Mr();if(n)return`${n}/${i}/${s}.svg`;let o=_r();return o.length>0?`https://ka-p.fontawesome.com/releases/v${Lr}/svgs/${i}/${s}.svg?token=${encodeURIComponent(o)}`:`https://ka-f.fontawesome.com/releases/v${Lr}/svgs/${i}/${s}.svg`}var dh={name:"default",resolver:(s,t,e)=>uh(s,t||Kt(),e||Mi()),mutator:(s,t)=>{if(s.hasAttribute("fill")||s.setAttribute("fill","currentColor"),t&&!s.hasAttribute("data-duotone-initialized")){let e=t.family||Kt(),{variant:i}=t;if(e==="duotone"||e==="sharp-duotone"||e==="notdog-duo"||e==="notdog"&&i==="duo-solid"||e==="jelly-duo"||e==="jelly"&&i==="duo-regular"||e==="utility-duo"||e==="slab-duo"||e==="slab-press-duo"||e==="thumbprint"){let n=[...s.querySelectorAll("path")],o=n.find(a=>!a.hasAttribute("opacity")),r=n.find(a=>a.hasAttribute("opacity"));if(!o||!r)return;if(o.setAttribute("data-duotone-primary",""),r.setAttribute("data-duotone-secondary",""),t.swapOpacity&&o&&r){let a=r.getAttribute("opacity")||"0.4";o.style.setProperty("--path-opacity",a),r.style.setProperty("--path-opacity","1")}s.setAttribute("data-duotone-initialized","")}}}},zr=dh;var Er={};function mh(s){return`data:image/svg+xml,${encodeURIComponent(s)}`}var _i={solid:{"align-center":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 64c0-17.7-14.3-32-32-32L128 32c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32zm96 128c0-17.7-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 448c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32zM352 320c0-17.7-14.3-32-32-32l-192 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32z"/></svg>',"align-justify":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0-17.7-14.3-32-32-32L32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32zm0 256c0-17.7-14.3-32-32-32L32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32zM0 192c0 17.7 14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160c-17.7 0-32 14.3-32 32zM448 448c0-17.7-14.3-32-32-32L32 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32z"/></svg>',"align-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M288 64c0 17.7-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32L32 352c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"align-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 64c0 17.7-14.3 32-32 32L192 96c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zm0 256c0 17.7-14.3 32-32 32l-224 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l224 0c17.7 0 32 14.3 32 32zM0 192c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 224c-17.7 0-32-14.3-32-32zM448 448c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"arrow-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M169.4 502.6c12.5 12.5 32.8 12.5 45.3 0l160-160c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 402.7 224 32c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 370.7-105.4-105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160z"/></svg>',"arrow-up":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M214.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L160 109.3 160 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-370.7 105.4 105.4c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160z"/></svg>',"arrow-up-right-from-square":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35.8 80-80l0-80c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 80c0 8.8-7.2 16-16 16L80 448c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l80 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L80 96z"/></svg>',backward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M236.3 107.1C247.9 96 265 92.9 279.7 99.2C294.4 105.5 304 120 304 136L304 272.3L476.3 107.2C487.9 96 505 92.9 519.7 99.2C534.4 105.5 544 120 544 136L544 504C544 520 534.4 534.5 519.7 540.8C505 547.1 487.9 544 476.3 532.9L304 367.7L304 504C304 520 294.4 534.5 279.7 540.8C265 547.1 247.9 544 236.3 532.9L44.3 348.9C36.5 341.3 32 330.9 32 320C32 309.1 36.5 298.7 44.3 291.1L236.3 107.1z"/></svg>',"backward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M491 100.8C478.1 93.8 462.3 94.5 450 102.6L192 272.1L192 128C192 110.3 177.7 96 160 96C142.3 96 128 110.3 128 128L128 512C128 529.7 142.3 544 160 544C177.7 544 192 529.7 192 512L192 367.9L450 537.5C462.3 545.6 478 546.3 491 539.3C504 532.3 512 518.8 512 504.1L512 136.1C512 121.4 503.9 107.9 491 100.9z"/></svg>',bars:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-32l384 0c17.7 0 32 14.3 32 32z"/></svg>',"angles-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M77.3 256 214.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256zm192 0L406.7 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L269.3 256z"/></svg>',"angles-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.7 256 297.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L434.7 256zm-192 0L105.3 118.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l160 160c12.5 12.5 12.5 32.8 0 45.3l-160 160c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256z"/></svg>',bold:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l32 0 0 320-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c70.7 0 128-57.3 128-128 0-46.5-24.8-87.3-62-109.7 18.7-22.3 30-51 30-82.3 0-70.7-57.3-128-128-128L32 32zM288 160c0 35.3-28.7 64-64 64l-96 0 0-128 96 0c35.3 0 64 28.7 64 64zM128 416l0-128 128 0c35.3 0 64 28.7 64 64s-28.7 64-64 64l-128 0z"/></svg>',check:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z"/></svg>',"chevron-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M201.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L224 338.7 54.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"/></svg>',"chevron-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z"/></svg>',"chevron-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M311.1 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L243.2 256 73.9 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z"/></svg>',circle:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z"/></svg>',"closed-captioning":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 192C64 156.7 92.7 128 128 128L512 128C547.3 128 576 156.7 576 192L576 448C576 483.3 547.3 512 512 512L128 512C92.7 512 64 483.3 64 448L64 192zM216 272L248 272C252.4 272 256 275.6 256 280C256 293.3 266.7 304 280 304C293.3 304 304 293.3 304 280C304 249.1 278.9 224 248 224L216 224C185.1 224 160 249.1 160 280L160 360C160 390.9 185.1 416 216 416L248 416C278.9 416 304 390.9 304 360C304 346.7 293.3 336 280 336C266.7 336 256 346.7 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 280C208 275.6 211.6 272 216 272zM384 280C384 275.6 387.6 272 392 272L424 272C428.4 272 432 275.6 432 280C432 293.3 442.7 304 456 304C469.3 304 480 293.3 480 280C480 249.1 454.9 224 424 224L392 224C361.1 224 336 249.1 336 280L336 360C336 390.9 361.1 416 392 416L424 416C454.9 416 480 390.9 480 360C480 346.7 469.3 336 456 336C442.7 336 432 346.7 432 360C432 364.4 428.4 368 424 368L392 368C387.6 368 384 364.4 384 360L384 280z"/></svg>',"closed-captioning-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M39 39.1C48.4 29.7 63.6 29.7 72.9 39.1L161.8 128L512 128C547.3 128 576 156.7 576 192L576 448C576 473.5 561.1 495.4 539.6 505.8L601 567.1C610.4 576.5 610.4 591.7 601 601C591.6 610.3 576.4 610.4 567.1 601L39 73.1C29.7 63.7 29.7 48.5 39 39.1zM384 350.1L384 279.9C384 275.5 387.6 271.9 392 271.9L424 271.9C428.4 271.9 432 275.5 432 279.9C432 293.2 442.7 303.9 456 303.9C469.3 303.9 480 293.2 480 279.9C480 249 454.9 223.9 424 223.9L392 223.9C361.1 223.9 336 249 336 279.9L336 302.1L384 350.1zM445.5 411.6C465.7 403.2 480 383.2 480 359.9C480 346.6 469.3 335.9 456 335.9C442.7 335.9 432 346.6 432 359.9C432 364.3 428.4 367.9 424 367.9L401.8 367.9L445.5 411.6zM162.3 264.1C160.8 269.1 160 274.5 160 280L160 360C160 390.9 185.1 416 216 416L248 416C266.1 416 282.1 407.5 292.4 394.2L410.2 512L128 512C92.7 512 64 483.3 64 448L64 192C64 184.2 65.4 176.7 68 169.8L162.3 264.1zM256.1 357.9C256 358.6 256 359.3 256 360C256 364.4 252.4 368 248 368L216 368C211.6 368 208 364.4 208 360L208 309.8L256.1 357.9z"/></svg>',code:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M360.8 1.2c-17-4.9-34.7 5-39.6 22l-128 448c-4.9 17 5 34.7 22 39.6s34.7-5 39.6-22l128-448c4.9-17-5-34.7-22-39.6zm64.6 136.1c-12.5 12.5-12.5 32.8 0 45.3l73.4 73.4-73.4 73.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0zm-274.7 0c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-12.5 12.5-12.5 32.8 0 45.3l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 150.6 182.6c12.5-12.5 12.5-32.8 0-45.3z"/></svg>',compress:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 64c0-17.7-14.3-32-32-32S96 46.3 96 64l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96zM32 320c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32l-96 0zM352 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64zM320 320c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0z"/></svg>',ellipsis:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.3.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 320C96 289.1 121.1 264 152 264C182.9 264 208 289.1 208 320C208 350.9 182.9 376 152 376C121.1 376 96 350.9 96 320zM264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320zM488 264C518.9 264 544 289.1 544 320C544 350.9 518.9 376 488 376C457.1 376 432 350.9 432 320C432 289.1 457.1 264 488 264z"/></svg>',"ellipsis-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M320 208C289.1 208 264 182.9 264 152C264 121.1 289.1 96 320 96C350.9 96 376 121.1 376 152C376 182.9 350.9 208 320 208zM320 432C350.9 432 376 457.1 376 488C376 518.9 350.9 544 320 544C289.1 544 264 518.9 264 488C264 457.1 289.1 432 320 432zM376 320C376 350.9 350.9 376 320 376C289.1 376 264 350.9 264 320C264 289.1 289.1 264 320 264C350.9 264 376 289.1 376 320z"/></svg>',eraser:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M178.5 416l123 0 65.3-65.3-173.5-173.5-126.7 126.7 112 112zM224 480l-45.5 0c-17 0-33.3-6.7-45.3-18.7L17 345C6.1 334.1 0 319.4 0 304s6.1-30.1 17-41L263 17C273.9 6.1 288.6 0 304 0s30.1 6.1 41 17L527 199c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41l-135 135 120 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-288 0z"/></svg>',expand:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 96C110.3 96 96 110.3 96 128L96 224C96 241.7 110.3 256 128 256C145.7 256 160 241.7 160 224L160 160L224 160C241.7 160 256 145.7 256 128C256 110.3 241.7 96 224 96L128 96zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 512C96 529.7 110.3 544 128 544L224 544C241.7 544 256 529.7 256 512C256 494.3 241.7 480 224 480L160 480L160 416zM416 96C398.3 96 384 110.3 384 128C384 145.7 398.3 160 416 160L480 160L480 224C480 241.7 494.3 256 512 256C529.7 256 544 241.7 544 224L544 128C544 110.3 529.7 96 512 96L416 96zM544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480L416 480C398.3 480 384 494.3 384 512C384 529.7 398.3 544 416 544L512 544C529.7 544 544 529.7 544 512L544 416z"/></svg>',eyedropper:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M341.6 29.2l-101.6 101.6-9.4-9.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 101.6-101.6c39-39 39-102.2 0-141.1s-102.2-39-141.1 0zM55.4 323.3c-15 15-23.4 35.4-23.4 56.6l0 42.4-26.6 39.9c-8.5 12.7-6.8 29.6 4 40.4s27.7 12.5 40.4 4l39.9-26.6 42.4 0c21.2 0 41.6-8.4 56.6-23.4l109.4-109.4-45.3-45.3-109.4 109.4c-3 3-7.1 4.7-11.3 4.7l-36.1 0 0-36.1c0-4.2 1.7-8.3 4.7-11.3l109.4-109.4-45.3-45.3-109.4 109.4z"/></svg>',"fill-drip":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M309.7 71.6l-64.4 64.4 33.4 33.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0l-33.4-33.4-96.4 96.4c-2.9 2.9-5.1 6.5-6.3 10.3l321.5 0 53.7-53.7c4.9-4.9 7.6-11.5 7.6-18.3s-2.7-13.5-7.6-18.3L346.3 71.6C341.5 66.7 334.9 64 328 64s-13.5 2.7-18.3 7.6zM58.3 232.4l96.4-96.4-49.4-49.4c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0L200 90.7 264.4 26.3C281.3 9.5 304.1 0 328 0s46.7 9.5 63.6 26.3L517.7 152.4C534.5 169.3 544 192.1 544 216s-9.5 46.7-26.3 63.6L311.6 485.7C294.7 502.5 271.9 512 248 512s-46.7-9.5-63.6-26.3L58.3 359.6C41.5 342.7 32 319.9 32 296s9.5-46.7 26.3-63.6zM512 544c-35.3 0-64-28.7-64-64 0-25.2 32.6-79.6 51.2-108.7 6-9.4 19.5-9.4 25.5 0 18.7 29.1 51.2 83.5 51.2 108.7 0 35.3-28.7 64-64 64z"/></svg>',film:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zM48 368l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 240l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0c-8.8 0-16 7.2-16 16zm304-16c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0zM48 112l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16L64 96c-8.8 0-16 7.2-16 16zM352 96c-8.8 0-16 7.2-16 16l0 32c0 8.8 7.2 16 16 16l32 0c8.8 0 16-7.2 16-16l0-32c0-8.8-7.2-16-16-16l-32 0z"/></svg>',filter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 64C19.1 64 7.4 71.8 2.4 83.8S.2 109.5 9.4 118.6L192 301.3 192 416c0 8.5 3.4 16.6 9.4 22.6l64 64c9.2 9.2 22.9 11.9 34.9 6.9S320 492.9 320 480l0-178.7 182.6-182.6c9.2-9.2 11.9-22.9 6.9-34.9S492.9 64 480 64L32 64z"/></svg>',font:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M285.1 50.7C279.9 39.3 268.5 32 256 32s-23.9 7.3-29.1 18.7L59.5 416 48 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-6.1 0 22-48 208.3 0 22 48-6.1 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l88 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-11.5 0-167.4-365.3zM330.8 304L181.2 304 256 140.8 330.8 304z"/></svg>',forward:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M403.7 107.1C392.1 96 375 92.9 360.3 99.2C345.6 105.5 336 120 336 136L336 272.3L163.7 107.2C152.1 96 135 92.9 120.3 99.2C105.6 105.5 96 120 96 136L96 504C96 520 105.6 534.5 120.3 540.8C135 547.1 152.1 544 163.7 532.9L336 367.7L336 504C336 520 345.6 534.5 360.3 540.8C375 547.1 392.1 544 403.7 532.9L595.7 348.9C603.6 341.4 608 330.9 608 320C608 309.1 603.5 298.7 595.7 291.1L403.7 107.1z"/></svg>',file:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M192 64C156.7 64 128 92.7 128 128L128 512C128 547.3 156.7 576 192 576L448 576C483.3 576 512 547.3 512 512L512 234.5C512 217.5 505.3 201.2 493.3 189.2L386.7 82.7C374.7 70.7 358.5 64 341.5 64L192 64zM453.5 240L360 240C346.7 240 336 229.3 336 216L336 122.5L453.5 240z"/></svg>',"file-audio":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM389.8 307.7C380.7 301.4 368.3 303.6 362 312.7C355.7 321.8 357.9 334.2 367 340.5C390.9 357.2 406.4 384.8 406.4 416C406.4 447.2 390.8 474.9 367 491.5C357.9 497.8 355.7 510.3 362 519.3C368.3 528.3 380.8 530.6 389.8 524.3C423.9 500.5 446.4 460.8 446.4 416C446.4 371.2 424 331.5 389.8 307.7zM208 376C199.2 376 192 383.2 192 392L192 440C192 448.8 199.2 456 208 456L232 456L259.2 490C262.2 493.8 266.8 496 271.7 496L272 496C280.8 496 288 488.8 288 480L288 352C288 343.2 280.8 336 272 336L271.7 336C266.8 336 262.2 338.2 259.2 342L232 376L208 376zM336 448.2C336 458.9 346.5 466.4 354.9 459.8C367.8 449.5 376 433.7 376 416C376 398.3 367.8 382.5 354.9 372.2C346.5 365.5 336 373.1 336 383.8L336 448.3z"/></svg>',"file-code":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM282.2 359.6C290.8 349.5 289.7 334.4 279.6 325.8C269.5 317.2 254.4 318.3 245.8 328.4L197.8 384.4C190.1 393.4 190.1 406.6 197.8 415.6L245.8 471.6C254.4 481.7 269.6 482.8 279.6 474.2C289.6 465.6 290.8 450.4 282.2 440.4L247.6 400L282.2 359.6zM394.2 328.4C385.6 318.3 370.4 317.2 360.4 325.8C350.4 334.4 349.2 349.6 357.8 359.6L392.4 400L357.8 440.4C349.2 450.5 350.3 465.6 360.4 474.2C370.5 482.8 385.6 481.7 394.2 471.6L442.2 415.6C449.9 406.6 449.9 393.4 442.2 384.4L394.2 328.4z"/></svg>',"file-excel":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM292 330.7C284.6 319.7 269.7 316.7 258.7 324C247.7 331.3 244.7 346.3 252 357.3L291.2 416L252 474.7C244.6 485.7 247.6 500.6 258.7 508C269.8 515.4 284.6 512.4 292 501.3L320 459.3L348 501.3C355.4 512.3 370.3 515.3 381.3 508C392.3 500.7 395.3 485.7 388 474.7L348.8 416L388 357.3C395.4 346.3 392.4 331.4 381.3 324C370.2 316.6 355.4 319.6 348 330.7L320 372.7L292 330.7z"/></svg>',"file-image":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM256 320C256 302.3 241.7 288 224 288C206.3 288 192 302.3 192 320C192 337.7 206.3 352 224 352C241.7 352 256 337.7 256 320zM220.6 512L419.4 512C435.2 512 448 499.2 448 483.4C448 476.1 445.2 469 440.1 463.7L343.3 361.9C337.3 355.6 328.9 352 320.1 352L319.8 352C311 352 302.7 355.6 296.6 361.9L199.9 463.7C194.8 469 192 476.1 192 483.4C192 499.2 204.8 512 220.6 512z"/></svg>',"file-pdf":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64C92.7 64 64 92.7 64 128L64 512C64 547.3 92.7 576 128 576L208 576L208 464C208 428.7 236.7 400 272 400L448 400L448 234.5C448 217.5 441.3 201.2 429.3 189.2L322.7 82.7C310.7 70.7 294.5 64 277.5 64L128 64zM389.5 240L296 240C282.7 240 272 229.3 272 216L272 122.5L389.5 240zM272 444C261 444 252 453 252 464L252 592C252 603 261 612 272 612C283 612 292 603 292 592L292 564L304 564C337.1 564 364 537.1 364 504C364 470.9 337.1 444 304 444L272 444zM304 524L292 524L292 484L304 484C315 484 324 493 324 504C324 515 315 524 304 524zM400 444C389 444 380 453 380 464L380 592C380 603 389 612 400 612L432 612C460.7 612 484 588.7 484 560L484 496C484 467.3 460.7 444 432 444L400 444zM420 572L420 484L432 484C438.6 484 444 489.4 444 496L444 560C444 566.6 438.6 572 432 572L420 572zM508 464L508 592C508 603 517 612 528 612C539 612 548 603 548 592L548 548L576 548C587 548 596 539 596 528C596 517 587 508 576 508L548 508L548 484L576 484C587 484 596 475 596 464C596 453 587 444 576 444L528 444C517 444 508 453 508 464z"/></svg>',"file-powerpoint":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM280 320C266.7 320 256 330.7 256 344L256 488C256 501.3 266.7 512 280 512C293.3 512 304 501.3 304 488L304 464L328 464C367.8 464 400 431.8 400 392C400 352.2 367.8 320 328 320L280 320zM328 416L304 416L304 368L328 368C341.3 368 352 378.7 352 392C352 405.3 341.3 416 328 416z"/></svg>',"file-video":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM208 368L208 464C208 481.7 222.3 496 240 496L336 496C353.7 496 368 481.7 368 464L368 440L403 475C406.2 478.2 410.5 480 415 480C424.4 480 432 472.4 432 463L432 368.9C432 359.5 424.4 351.9 415 351.9C410.5 351.9 406.2 353.7 403 356.9L368 391.9L368 367.9C368 350.2 353.7 335.9 336 335.9L240 335.9C222.3 335.9 208 350.2 208 367.9z"/></svg>',"file-word":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM263.4 338.8C260.5 325.9 247.7 317.7 234.8 320.6C221.9 323.5 213.7 336.3 216.6 349.2L248.6 493.2C250.9 503.7 260 511.4 270.8 512C281.6 512.6 291.4 505.9 294.8 495.6L320 419.9L345.2 495.6C348.6 505.8 358.4 512.5 369.2 512C380 511.5 389.1 503.8 391.4 493.2L423.4 349.2C426.3 336.3 418.1 323.4 405.2 320.6C392.3 317.8 379.4 325.9 376.6 338.8L363.4 398.2L342.8 336.4C339.5 326.6 330.4 320 320 320C309.6 320 300.5 326.6 297.2 336.4L276.6 398.2L263.4 338.8z"/></svg>',"file-zipper":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 128C128 92.7 156.7 64 192 64L341.5 64C358.5 64 374.8 70.7 386.8 82.7L493.3 189.3C505.3 201.3 512 217.6 512 234.6L512 512C512 547.3 483.3 576 448 576L192 576C156.7 576 128 547.3 128 512L128 128zM336 122.5L336 216C336 229.3 346.7 240 360 240L453.5 240L336 122.5zM192 136C192 149.3 202.7 160 216 160L264 160C277.3 160 288 149.3 288 136C288 122.7 277.3 112 264 112L216 112C202.7 112 192 122.7 192 136zM192 232C192 245.3 202.7 256 216 256L264 256C277.3 256 288 245.3 288 232C288 218.7 277.3 208 264 208L216 208C202.7 208 192 218.7 192 232zM256 304L224 304C206.3 304 192 318.3 192 336L192 384C192 410.5 213.5 432 240 432C266.5 432 288 410.5 288 384L288 336C288 318.3 273.7 304 256 304zM240 368C248.8 368 256 375.2 256 384C256 392.8 248.8 400 240 400C231.2 400 224 392.8 224 384C224 375.2 231.2 368 240 368z"/></svg>',"forward-step":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M21 36.8c12.9-7 28.7-6.3 41 1.8L320 208.1 320 64c0-17.7 14.3-32 32-32s32 14.3 32 32l0 384c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-144.1-258 169.6c-12.3 8.1-28 8.8-41 1.8S0 454.7 0 440L0 72C0 57.3 8.1 43.8 21 36.8z"/></svg>',gauge:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm320 96c0-26.9-16.5-49.9-40-59.3L280 120c0-13.3-10.7-24-24-24s-24 10.7-24 24l0 172.7c-23.5 9.5-40 32.5-40 59.3 0 35.3 28.7 64 64 64s64-28.7 64-64zM144 176a32 32 0 1 0 0-64 32 32 0 1 0 0 64zm-16 80a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM400 144a32 32 0 1 0 -64 0 32 32 0 1 0 64 0z"/></svg>',gear:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M259.1 73.5C262.1 58.7 275.2 48 290.4 48L350.2 48C365.4 48 378.5 58.7 381.5 73.5L396 143.5C410.1 149.5 423.3 157.2 435.3 166.3L503.1 143.8C517.5 139 533.3 145 540.9 158.2L570.8 210C578.4 223.2 575.7 239.8 564.3 249.9L511 297.3C511.9 304.7 512.3 312.3 512.3 320C512.3 327.7 511.8 335.3 511 342.7L564.4 390.2C575.8 400.3 578.4 417 570.9 430.1L541 481.9C533.4 495 517.6 501.1 503.2 496.3L435.4 473.8C423.3 482.9 410.1 490.5 396.1 496.6L381.7 566.5C378.6 581.4 365.5 592 350.4 592L290.6 592C275.4 592 262.3 581.3 259.3 566.5L244.9 496.6C230.8 490.6 217.7 482.9 205.6 473.8L137.5 496.3C123.1 501.1 107.3 495.1 99.7 481.9L69.8 430.1C62.2 416.9 64.9 400.3 76.3 390.2L129.7 342.7C128.8 335.3 128.4 327.7 128.4 320C128.4 312.3 128.9 304.7 129.7 297.3L76.3 249.8C64.9 239.7 62.3 223 69.8 209.9L99.7 158.1C107.3 144.9 123.1 138.9 137.5 143.7L205.3 166.2C217.4 157.1 230.6 149.5 244.6 143.4L259.1 73.5zM320.3 400C364.5 399.8 400.2 363.9 400 319.7C399.8 275.5 363.9 239.8 319.7 240C275.5 240.2 239.8 276.1 240 320.3C240.2 364.5 276.1 400.2 320.3 400z"/></svg>',"grip-lines":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 288c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 288zm0-128c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 160z"/></svg>',"grip-vertical":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M128 40c0-22.1-17.9-40-40-40L40 0C17.9 0 0 17.9 0 40L0 88c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zm0 192c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM0 424l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 40c0-22.1-17.9-40-40-40L232 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48zM192 232l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40zM320 424c0-22.1-17.9-40-40-40l-48 0c-22.1 0-40 17.9-40 40l0 48c0 22.1 17.9 40 40 40l48 0c22.1 0 40-17.9 40-40l0-48z"/></svg>',heading:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 112 224 0 0-112-16 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-16 0 0 320 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-144-224 0 0 144 16 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l16 0 0-320-16 0C14.3 96 0 81.7 0 64z"/></svg>',highlighter:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M315 315L473.4 99.9 444.1 70.6 229 229 315 315zm-187 5l0 0 0-71.7c0-15.3 7.2-29.6 19.5-38.6L420.6 8.4C428 2.9 437 0 446.2 0 457.6 0 468.5 4.5 476.6 12.6l54.8 54.8c8.1 8.1 12.6 19 12.6 30.5 0 9.2-2.9 18.2-8.4 25.6L334.4 396.5c-9 12.3-23.4 19.5-38.6 19.5l-71.7 0-25.4 25.4c-12.5 12.5-32.8 12.5-45.3 0l-50.7-50.7c-12.5-12.5-12.5-32.8 0-45.3L128 320zM7 466.3l51.7-51.7 70.6 70.6-19.7 19.7c-4.5 4.5-10.6 7-17 7L24 512c-13.3 0-24-10.7-24-24l0-4.7c0-6.4 2.5-12.5 7-17z"/></svg>',image:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32zm64 80a48 48 0 1 1 0 96 48 48 0 1 1 0-96zM272 224c8.4 0 16.1 4.4 20.5 11.5l88 144c4.5 7.4 4.7 16.7 .5 24.3S368.7 416 360 416L88 416c-8.9 0-17.2-5-21.3-12.9s-3.5-17.5 1.6-24.8l56-80c4.5-6.4 11.8-10.2 19.7-10.2s15.2 3.8 19.7 10.2l26.4 37.8 61.4-100.5c4.4-7.1 12.1-11.5 20.5-11.5z"/></svg>',indent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 64C0 46.3 14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64zM192 192c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM0 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32zM127.8 268.6L25.8 347.9C15.3 356.1 0 348.6 0 335.3L0 176.7c0-13.3 15.3-20.8 25.8-12.6l101.9 79.3c8.2 6.4 8.2 18.9 0 25.3z"/></svg>',indeterminate:'<svg part="indeterminate-icon" class="icon" viewBox="0 0 16 16"><g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd" stroke-linecap="round"><g stroke="currentColor" stroke-width="2"><g transform="translate(2.285714 6.857143)"><path d="M10.2857143,1.14285714 L1.14285714,1.14285714"/></g></g></g></svg>',italic:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M128 64c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-58.7 0-133.3 320 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l58.7 0 133.3-320-64 0c-17.7 0-32-14.3-32-32z"/></svg>',link:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M419.5 96c-16.6 0-32.7 4.5-46.8 12.7-15.8-16-34.2-29.4-54.5-39.5 28.2-24 64.1-37.2 101.3-37.2 86.4 0 156.5 70 156.5 156.5 0 41.5-16.5 81.3-45.8 110.6l-71.1 71.1c-29.3 29.3-69.1 45.8-110.6 45.8-86.4 0-156.5-70-156.5-156.5 0-1.5 0-3 .1-4.5 .5-17.7 15.2-31.6 32.9-31.1s31.6 15.2 31.1 32.9c0 .9 0 1.8 0 2.6 0 51.1 41.4 92.5 92.5 92.5 24.5 0 48-9.7 65.4-27.1l71.1-71.1c17.3-17.3 27.1-40.9 27.1-65.4 0-51.1-41.4-92.5-92.5-92.5zM275.2 173.3c-1.9-.8-3.8-1.9-5.5-3.1-12.6-6.5-27-10.2-42.1-10.2-24.5 0-48 9.7-65.4 27.1L91.1 258.2c-17.3 17.3-27.1 40.9-27.1 65.4 0 51.1 41.4 92.5 92.5 92.5 16.5 0 32.6-4.4 46.7-12.6 15.8 16 34.2 29.4 54.6 39.5-28.2 23.9-64 37.2-101.3 37.2-86.4 0-156.5-70-156.5-156.5 0-41.5 16.5-81.3 45.8-110.6l71.1-71.1c29.3-29.3 69.1-45.8 110.6-45.8 86.6 0 156.5 70.6 156.5 156.9 0 1.3 0 2.6 0 3.9-.4 17.7-15.1 31.6-32.8 31.2s-31.6-15.1-31.2-32.8c0-.8 0-1.5 0-2.3 0-33.7-18-63.3-44.8-79.6z"/></svg>',"link-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-122-122c4.2-3.4 8.3-7.1 12.1-10.9l71.1-71.1c29.3-29.3 45.8-69.1 45.8-110.6 0-86.4-70-156.5-156.5-156.5-37.3 0-73.1 13.3-101.3 37.2 20.3 10.1 38.7 23.5 54.5 39.5 14.1-8.3 30.2-12.7 46.8-12.7 51.1 0 92.5 41.4 92.5 92.5 0 24.5-9.7 48-27.1 65.4l-71.1 71.1c-3.9 3.9-8.1 7.4-12.6 10.5l-47.5-47.5c16.5-.9 29.7-14.4 30.2-31.1 0-1.3 0-2.6 0-3.9 0-86.3-69.9-156.9-156.5-156.9-19.2 0-37.9 3.5-55.5 10.2L41-24.9zM225.9 160c.6 0 1.1 0 1.7 0 15.1 0 29.5 3.7 42.1 10.2 1.8 1.2 3.6 2.3 5.5 3.1 26.8 16.3 44.8 45.9 44.8 79.6 0 .4 0 .8 0 1.2L225.9 160zM346.2 416L192 261.8c1.2 84.6 69.6 152.9 154.1 154.1zM139.7 209.5l-45.3-45.3-48.6 48.6c-29.3 29.3-45.8 69.1-45.8 110.6 0 86.4 70 156.5 156.5 156.5 37.2 0 73.1-13.3 101.3-37.2-20.3-10.1-38.8-23.5-54.6-39.5-14 8.2-30.1 12.6-46.7 12.6-51.1 0-92.5-41.4-92.5-92.5 0-24.5 9.7-48 27.1-65.4l48.6-48.6z"/></svg>',"list-ol":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 72C0 58.8 10.7 48 24 48l48 0c13.3 0 24 10.7 24 24l0 104 24 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-96 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-80-24 0C10.7 96 0 85.3 0 72zM30.4 301.2C41.8 292.6 55.7 288 70 288l4.9 0c33.7 0 61.1 27.4 61.1 61.1 0 19.6-9.4 37.9-25.2 49.4l-24 17.5 33.2 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-90.7 0C13.1 464 0 450.9 0 434.7 0 425.3 4.5 416.5 12.1 411l70.5-51.3c3.4-2.5 5.4-6.4 5.4-10.6 0-7.2-5.9-13.1-13.1-13.1L70 336c-3.9 0-7.7 1.3-10.8 3.6L38.4 355.2c-10.6 8-25.6 5.8-33.6-4.8S-1 324.8 9.6 316.8l20.8-15.6zM224 64l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zm0 160l256 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-256 0c-17.7 0-32-14.3-32-32s14.3-32 32-32z"/></svg>',"list-ul":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 144a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM192 64c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L192 64zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zm0 160c-17.7 0-32 14.3-32 32s14.3 32 32 32l288 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-288 0zM48 464a48 48 0 1 0 0-96 48 48 0 1 0 0 96zM96 256a48 48 0 1 0 -96 0 48 48 0 1 0 96 0z"/></svg>',"magnifying-glass":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>',"magnifying-glass-minus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM136 184c-13.3 0-24 10.7-24 24s10.7 24 24 24l144 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-144 0z"/></svg>',"magnifying-glass-plus":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.3.1 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free (Icons: CC BY 4.0, Fonts: SIL OFL 1.1, Code: MIT License) Copyright 2026 Fonticons, Inc. --><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376C296.3 401.1 253.9 416 208 416 93.1 416 0 322.9 0 208S93.1 0 208 0 416 93.1 416 208zM208 112c-13.3 0-24 10.7-24 24l0 48-48 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l48 0 0 48c0 13.3 10.7 24 24 24s24-10.7 24-24l0-48 48 0c13.3 0 24-10.7 24-24s-10.7-24-24-24l-48 0 0-48c0-13.3-10.7-24-24-24z"/></svg>',minus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"/></svg>',outdent:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M.4 64c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0C14.8 96 .4 81.7 .4 64zm192 128c0-17.7 14.3-32 32-32l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32zm32 96l192 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32zM.4 448c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-384 0c-17.7 0-32-14.3-32-32zM.7 268.6c-8.2-6.4-8.2-18.9 0-25.3l101.9-79.3c10.5-8.2 25.8-.7 25.8 12.6l0 158.6c0 13.3-15.3 20.8-25.8 12.6L.7 268.6z"/></svg>',palette:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M512 256c0 .9 0 1.8 0 2.7-.4 36.5-33.6 61.3-70.1 61.3L344 320c-26.5 0-48 21.5-48 48 0 3.4 .4 6.7 1 9.9 2.1 10.2 6.5 20 10.8 29.9 6.1 13.8 12.1 27.5 12.1 42 0 31.8-21.6 60.7-53.4 62-3.5 .1-7 .2-10.6 .2-141.4 0-256-114.6-256-256S114.6 0 256 0 512 114.6 512 256zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm0-96a32 32 0 1 0 0-64 32 32 0 1 0 0 64zM288 96a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm96 96a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"/></svg>',paragraph:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M160 0L416 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-416-48 0 0 416c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-160-48 0C71.6 320 0 248.4 0 160S71.6 0 160 0z"/></svg>',paste:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M64 0C28.7 0 0 28.7 0 64L0 384c0 35.3 28.7 64 64 64l112 0 0-224c0-61.9 50.1-112 112-112l64 0 0-48c0-35.3-28.7-64-64-64L64 0zM248 112l-144 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l144 0c13.3 0 24 10.7 24 24s-10.7 24-24 24zm40 48c-35.3 0-64 28.7-64 64l0 224c0 35.3 28.7 64 64 64l160 0c35.3 0 64-28.7 64-64l0-165.5c0-17-6.7-33.3-18.7-45.3l-58.5-58.5c-12-12-28.3-18.7-45.3-18.7L288 160z"/></svg>',pause:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"/></svg>',"picture-in-picture":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M448 32c35.3 0 64 28.7 64 64l0 112-64 0 0-112-384 0 0 320 144 0 0 64-144 0-6.5-.3c-30.1-3.1-54.1-27-57.1-57.1L0 416 0 96C0 62.9 25.2 35.6 57.5 32.3L64 32 448 32zm16 224c26.5 0 48 21.5 48 48l0 128c0 26.5-21.5 48-48 48l-160 0c-26.5 0-48-21.5-48-48l0-128c0-26.5 21.5-48 48-48l160 0z"/></svg>',play:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"/></svg>',"play-circle":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zM188.3 147.1c-7.6 4.2-12.3 12.3-12.3 20.9l0 176c0 8.7 4.7 16.7 12.3 20.9s16.8 4.1 24.3-.5l144-88c7.1-4.4 11.5-12.1 11.5-20.5s-4.4-16.1-11.5-20.5l-144-88c-7.4-4.5-16.7-4.7-24.3-.5z"/></svg>',plus:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 128C352 110.3 337.7 96 320 96C302.3 96 288 110.3 288 128L288 288L128 288C110.3 288 96 302.3 96 320C96 337.7 110.3 352 128 352L288 352L288 512C288 529.7 302.3 544 320 544C337.7 544 352 529.7 352 512L352 352L512 352C529.7 352 544 337.7 544 320C544 302.3 529.7 288 512 288L352 288L352 128z"/></svg>',"quote-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 216C0 149.7 53.7 96 120 96l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64L0 216zm256 0c0-66.3 53.7-120 120-120l8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-8 0c-30.9 0-56 25.1-56 56l0 8 64 0c35.3 0 64 28.7 64 64l0 64c0 35.3-28.7 64-64 64l-64 0c-35.3 0-64-28.7-64-64l0-136z"/></svg>',"rotate-left":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"/></svg>',"rotate-right":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M309.5-18.9c-4.1-8-12.4-13.1-21.4-13.1s-17.3 5.1-21.4 13.1L193.1 125.3 33.2 150.7c-8.9 1.4-16.3 7.7-19.1 16.3s-.5 18 5.8 24.4l114.4 114.5-25.2 159.9c-1.4 8.9 2.3 17.9 9.6 23.2s16.9 6.1 25 2L288.1 417.6 432.4 491c8 4.1 17.7 3.3 25-2s11-14.2 9.6-23.2L441.7 305.9 556.1 191.4c6.4-6.4 8.6-15.8 5.8-24.4s-10.1-14.9-19.1-16.3L383 125.3 309.5-18.9z"/></svg>',strikethrough:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 157.5C96 88.2 152.2 32 221.5 32L368 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L221.5 96c-34 0-61.5 27.5-61.5 61.5 0 31 23.1 57.2 53.9 61l44.1 5.5 222 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32s14.3-32 32-32l83.1 0C103 204.6 96 181.8 96 157.5zM349.2 336l65.5 0c.9 6.1 1.4 12.2 1.4 18.5 0 69.3-56.2 125.5-125.5 125.5L144 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l146.5 0c34 0 61.5-27.5 61.5-61.5 0-6.4-1-12.7-2.8-18.5z"/></svg>',subscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64zM544 320c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16c-15.8 7.9-22.2 27.1-14.3 42.9 5.6 11.2 16.9 17.7 28.6 17.7l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128z"/></svg>',superscript:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M544 32c0-11.1-5.7-21.4-15.2-27.2s-21.2-6.4-31.1-1.4l-32 16C449.9 27.3 443.5 46.5 451.4 62.3 457 73.5 468.3 80 480 80l0 80c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-128zM96 64C78.3 64 64 78.3 64 96s14.3 32 32 32l15.3 0 89.6 128-89.6 128-15.3 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l32 0c10.4 0 20.2-5.1 26.2-13.6L240 311.8 325.8 434.4c6 8.6 15.8 13.6 26.2 13.6l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-15.3 0-89.6-128 89.6-128 15.3 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-32 0c-10.4 0-20.2 5.1-26.2 13.6L240 200.2 154.2 77.6C148.2 69.1 138.4 64 128 64L96 64z"/></svg>',table:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 32c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64l-320 0-6.5-.3C25.2 476.4 0 449.1 0 416L0 96C0 60.7 28.7 32 64 32l320 0zM64 320l0 96 128 0 0-96-128 0zm192 0l0 96 128 0 0-96-128 0zM64 256l128 0 0-96-128 0 0 96zm192 0l128 0 0-96-128 0 0 96z"/></svg>',"table-cells":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zm0 128l0 64-64 0 0-64 64 0zM256 288l-64 0 0-64 64 0 0 64zm-64 64l64 0 0 64-64 0 0-64zm-64-64l-64 0 0-64 64 0 0 64zM64 352l64 0 0 64-64 0 0-64zm0-192l0-64 64 0 0 64-64 0zm128 0l0-64 64 0 0 64-64 0zM64 32C28.7 32 0 60.7 0 96L0 416c0 35.3 28.7 64 64 64l320 0c35.3 0 64-28.7 64-64l0-320c0-35.3-28.7-64-64-64L64 32z"/></svg>',"table-cells-large":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M384 96l-128 0 0 128 128 0 0-128zm64 128l0 192c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 128zM64 288l0 128 128 0 0-128-128 0zm128-64l0-128-128 0 0 128 128 0zm64 64l0 128 128 0 0-128-128 0z"/></svg>',"table-columns":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 96C0 60.7 28.7 32 64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96zm64 64l0 256 128 0 0-256-128 0zm320 0l-128 0 0 256 128 0 0-256z"/></svg>',"text-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9L322.7 256.9 368.2 96 471 96 465 120.2c-4.3 17.1 6.1 34.5 23.3 38.8s34.5-6.1 38.8-23.3l11-44.1C545.6 61.3 522.7 32 491.5 32l-319 0c-19.8 0-37.3 12.1-44.5 30.1l-87-87zM180.4 114.5l4.6-18.5 116.7 0-30.8 109-90.5-90.5zM241 310.8L211.3 416 160 416c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-42.2 0 15.1-53.3-51.9-51.9z"/></svg>',thumbtack:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M32 32C32 14.3 46.3 0 64 0L320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-29.5 0 10.3 134.1c37.1 21.2 65.8 56.4 78.2 99.7l3.8 13.4c2.8 9.7 .8 20-5.2 28.1S362 352 352 352L32 352c-10 0-19.5-4.7-25.5-12.7s-8-18.4-5.2-28.1L5 297.8c12.4-43.3 41-78.5 78.2-99.7L93.5 64 64 64C46.3 64 32 49.7 32 32zM160 400l64 0 0 112c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-112z"/></svg>',trash:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M136.7 5.9L128 32 32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l384 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-96 0-8.7-26.1C306.9-7.2 294.7-16 280.9-16L167.1-16c-13.8 0-26 8.8-30.4 21.9zM416 144L32 144 53.1 467.1C54.7 492.4 75.7 512 101 512L347 512c25.3 0 46.3-19.6 47.9-44.9L416 144z"/></svg>',underline:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M0 32C0 14.3 14.3 0 32 0L96 0c17.7 0 32 14.3 32 32S113.7 64 96 64l0 160c0 53 43 96 96 96s96-43 96-96l0-160c-17.7 0-32-14.3-32-32S270.3 0 288 0l64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l0 160c0 88.4-71.6 160-160 160S32 312.4 32 224L32 64C14.3 64 0 49.7 0 32zM0 480c0-17.7 14.3-32 32-32l320 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 512c-17.7 0-32-14.3-32-32z"/></svg>',"up-down":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M406.6 502.6l96-96c9.2-9.2 11.9-22.9 6.9-34.9S492.9 352 480 352l-64 0 0-320c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 320-64 0c-12.9 0-24.6 7.8-29.6 19.8s-2.2 25.7 6.9 34.9l96 96c12.5 12.5 32.8 12.5 45.3 0zM150.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-96 96c-9.2 9.2-11.9 22.9-6.9 34.9S19.1 160 32 160l64 0 0 320c0 17.7 14.3 32 32 32s32-14.3 32-32l0-320 64 0c12.9 0 24.6-7.8 29.6-19.8s2.2-25.7-6.9-34.9l-96-96z"/></svg>',upload:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free 7.1.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M352 173.3L352 384C352 401.7 337.7 416 320 416C302.3 416 288 401.7 288 384L288 173.3L246.6 214.7C234.1 227.2 213.8 227.2 201.3 214.7C188.8 202.2 188.8 181.9 201.3 169.4L297.3 73.4C309.8 60.9 330.1 60.9 342.6 73.4L438.6 169.4C451.1 181.9 451.1 202.2 438.6 214.7C426.1 227.2 405.8 227.2 393.3 214.7L352 173.3zM320 464C364.2 464 400 428.2 400 384L480 384C515.3 384 544 412.7 544 448L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 448C96 412.7 124.7 384 160 384L240 384C240 428.2 275.8 464 320 464zM464 488C477.3 488 488 477.3 488 464C488 450.7 477.3 440 464 440C450.7 440 440 450.7 440 464C440 477.3 450.7 488 464 488z"/></svg>',user:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M224 248a120 120 0 1 0 0-240 120 120 0 1 0 0 240zm-29.7 56C95.8 304 16 383.8 16 482.3 16 498.7 29.3 512 45.7 512l356.6 0c16.4 0 29.7-13.3 29.7-29.7 0-98.5-79.8-178.3-178.3-178.3l-59.4 0z"/></svg>',volume:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM441.1 107c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C443.3 170.7 464 210.9 464 256s-20.7 85.3-53.2 111.8c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5c43.2-35.2 70.9-88.9 70.9-149s-27.7-113.8-70.9-149zm-60.5 74.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-low":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM380.6 181.5c-10.3-8.4-25.4-6.8-33.8 3.5s-6.8 25.4 3.5 33.8C361.1 227.6 368 241 368 256s-6.9 28.4-17.7 37.3c-10.3 8.4-11.8 23.5-3.5 33.8s23.5 11.8 33.8 3.5C402.1 312.9 416 286.1 416 256s-13.9-56.9-35.5-74.5z"/></svg>',"volume-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M48 352l48 0 134.1 119.2c6.4 5.7 14.6 8.8 23.1 8.8 19.2 0 34.8-15.6 34.8-34.8l0-378.4c0-19.2-15.6-34.8-34.8-34.8-8.5 0-16.7 3.1-23.1 8.8L96 160 48 160c-26.5 0-48 21.5-48 48l0 96c0 26.5 21.5 48 48 48zM367 175c-9.4 9.4-9.4 24.6 0 33.9l47 47-47 47c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l47-47 47 47c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-47-47 47-47c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-47 47-47-47c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',xmark:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M55.1 73.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L147.2 256 9.9 393.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192.5 301.3 329.9 438.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.8 256 375.1 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192.5 210.7 55.1 73.4z"/></svg>'},regular:{calendar:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M216 64C229.3 64 240 74.7 240 88L240 128L400 128L400 88C400 74.7 410.7 64 424 64C437.3 64 448 74.7 448 88L448 128L480 128C515.3 128 544 156.7 544 192L544 480C544 515.3 515.3 544 480 544L160 544C124.7 544 96 515.3 96 480L96 192C96 156.7 124.7 128 160 128L192 128L192 88C192 74.7 202.7 64 216 64zM216 176L160 176C151.2 176 144 183.2 144 192L144 240L496 240L496 192C496 183.2 488.8 176 480 176L216 176zM144 288L144 480C144 488.8 151.2 496 160 496L480 496C488.8 496 496 488.8 496 480L496 288L144 288z"/></svg>',"circle-question":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M464 256a208 208 0 1 0 -416 0 208 208 0 1 0 416 0zM0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0zm256-80c-17.7 0-32 14.3-32 32 0 13.3-10.7 24-24 24s-24-10.7-24-24c0-44.2 35.8-80 80-80s80 35.8 80 80c0 47.2-36 67.2-56 74.5l0 3.8c0 13.3-10.7 24-24 24s-24-10.7-24-24l0-8.1c0-20.5 14.8-35.2 30.1-40.2 6.4-2.1 13.2-5.5 18.2-10.3 4.3-4.2 7.7-10 7.7-19.6 0-17.7-14.3-32-32-32zM224 368a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"/></svg>',"circle-xmark":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M256 48a208 208 0 1 1 0 416 208 208 0 1 1 0-416zm0 464a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM167 167c-9.4 9.4-9.4 24.6 0 33.9l55 55-55 55c-9.4 9.4-9.4 24.6 0 33.9s24.6 9.4 33.9 0l55-55 55 55c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-55-55 55-55c9.4-9.4 9.4-24.6 0-33.9s-24.6-9.4-33.9 0l-55 55-55-55c-9.4-9.4-24.6-9.4-33.9 0z"/></svg>',clock:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M528 320C528 434.9 434.9 528 320 528C205.1 528 112 434.9 112 320C112 205.1 205.1 112 320 112C434.9 112 528 205.1 528 320zM64 320C64 461.4 178.6 576 320 576C461.4 576 576 461.4 576 320C576 178.6 461.4 64 320 64C178.6 64 64 178.6 64 320zM296 184L296 320C296 328 300 335.5 306.7 340L402.7 404C413.7 411.4 428.6 408.4 436 397.3C443.4 386.2 440.4 371.4 429.3 364L344 307.2L344 184C344 170.7 333.3 160 320 160C306.7 160 296 170.7 296 184z"/></svg>',copy:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M384 336l-192 0c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l133.5 0c4.2 0 8.3 1.7 11.3 4.7l58.5 58.5c3 3 4.7 7.1 4.7 11.3L400 320c0 8.8-7.2 16-16 16zM192 384l192 0c35.3 0 64-28.7 64-64l0-197.5c0-17-6.7-33.3-18.7-45.3L370.7 18.7C358.7 6.7 342.5 0 325.5 0L192 0c-35.3 0-64 28.7-64 64l0 256c0 35.3 28.7 64 64 64zM64 128c-35.3 0-64 28.7-64 64L0 448c0 35.3 28.7 64 64 64l192 0c35.3 0 64-28.7 64-64l0-16-48 0 0 16c0 8.8-7.2 16-16 16L64 464c-8.8 0-16-7.2-16-16l0-256c0-8.8 7.2-16 16-16l16 0 0-48-16 0z"/></svg>',eye:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288 80C222.8 80 169.2 109.6 128.1 147.7 89.6 183.5 63 226 49.4 256 63 286 89.6 328.5 128.1 364.3 169.2 402.4 222.8 432 288 432s118.8-29.6 159.9-67.7C486.4 328.5 513 286 526.6 256 513 226 486.4 183.5 447.9 147.7 406.8 109.6 353.2 80 288 80zM95.4 112.6C142.5 68.8 207.2 32 288 32s145.5 36.8 192.6 80.6c46.8 43.5 78.1 95.4 93 131.1 3.3 7.9 3.3 16.7 0 24.6-14.9 35.7-46.2 87.7-93 131.1-47.1 43.7-111.8 80.6-192.6 80.6S142.5 443.2 95.4 399.4c-46.8-43.5-78.1-95.4-93-131.1-3.3-7.9-3.3-16.7 0-24.6 14.9-35.7 46.2-87.7 93-131.1zM288 336c44.2 0 80-35.8 80-80 0-29.6-16.1-55.5-40-69.3-1.4 59.7-49.6 107.9-109.3 109.3 13.8 23.9 39.7 40 69.3 40zm-79.6-88.4c2.5 .3 5 .4 7.6 .4 35.3 0 64-28.7 64-64 0-2.6-.2-5.1-.4-7.6-37.4 3.9-67.2 33.7-71.1 71.1zm45.6-115c10.8-3 22.2-4.5 33.9-4.5 8.8 0 17.5 .9 25.8 2.6 .3 .1 .5 .1 .8 .2 57.9 12.2 101.4 63.7 101.4 125.2 0 70.7-57.3 128-128 128-61.6 0-113-43.5-125.2-101.4-1.8-8.6-2.8-17.5-2.8-26.6 0-11 1.4-21.8 4-32 .2-.7 .3-1.3 .5-1.9 11.9-43.4 46.1-77.6 89.5-89.5z"/></svg>',"eye-slash":'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M41-24.9c-9.4-9.4-24.6-9.4-33.9 0S-2.3-.3 7 9.1l528 528c9.4 9.4 24.6 9.4 33.9 0s9.4-24.6 0-33.9l-96.4-96.4c2.7-2.4 5.4-4.8 8-7.2 46.8-43.5 78.1-95.4 93-131.1 3.3-7.9 3.3-16.7 0-24.6-14.9-35.7-46.2-87.7-93-131.1-47.1-43.7-111.8-80.6-192.6-80.6-56.8 0-105.6 18.2-146 44.2L41-24.9zM176.9 111.1c32.1-18.9 69.2-31.1 111.1-31.1 65.2 0 118.8 29.6 159.9 67.7 38.5 35.7 65.1 78.3 78.6 108.3-13.6 30-40.2 72.5-78.6 108.3-3.1 2.8-6.2 5.6-9.4 8.4L393.8 328c14-20.5 22.2-45.3 22.2-72 0-70.7-57.3-128-128-128-26.7 0-51.5 8.2-72 22.2l-39.1-39.1zm182 182l-108-108c11.1-5.8 23.7-9.1 37.1-9.1 44.2 0 80 35.8 80 80 0 13.4-3.3 26-9.1 37.1zM103.4 173.2l-34-34c-32.6 36.8-55 75.8-66.9 104.5-3.3 7.9-3.3 16.7 0 24.6 14.9 35.7 46.2 87.7 93 131.1 47.1 43.7 111.8 80.6 192.6 80.6 37.3 0 71.2-7.9 101.5-20.6L352.2 422c-20 6.4-41.4 10-64.2 10-65.2 0-118.8-29.6-159.9-67.7-38.5-35.7-65.1-78.3-78.6-108.3 10.4-23.1 28.6-53.6 54-82.8z"/></svg>',star:'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--! Font Awesome Free 7.0.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2025 Fonticons, Inc. --><path d="M288.1-32c9 0 17.3 5.1 21.4 13.1L383 125.3 542.9 150.7c8.9 1.4 16.3 7.7 19.1 16.3s.5 18-5.8 24.4L441.7 305.9 467 465.8c1.4 8.9-2.3 17.9-9.6 23.2s-17 6.1-25 2L288.1 417.6 143.8 491c-8 4.1-17.7 3.3-25-2s-11-14.2-9.6-23.2L134.4 305.9 20 191.4c-6.4-6.4-8.6-15.8-5.8-24.4s10.1-14.9 19.1-16.3l159.9-25.4 73.6-144.2c4.1-8 12.4-13.1 21.4-13.1zm0 76.8L230.3 158c-3.5 6.8-10 11.6-17.6 12.8l-125.5 20 89.8 89.9c5.4 5.4 7.9 13.1 6.7 20.7l-19.8 125.5 113.3-57.6c6.8-3.5 14.9-3.5 21.8 0l113.3 57.6-19.8-125.5c-1.2-7.6 1.3-15.3 6.7-20.7l89.8-89.9-125.5-20c-7.6-1.2-14.1-6-17.6-12.8L288.1 44.8z"/></svg>'}},kr=new Map,ph={name:"system",resolver:(s,t="classic",e="solid")=>{let i=a=>{let l=a?.[e]?.[s]??(_i[e]??_i.solid)[s]??_i.regular[s]??_i.regular["circle-question"];return l?mh(l):""},n=Os(s,Kt(),Mi()),o=Er[n];if(!o)return i();let r=kr.get(n);return r||(r=o().then(a=>a.default,()=>{}),kr.set(n,r)),r.then(i)},mutator:s=>{s.hasAttribute("fill")||s.setAttribute("fill","currentColor")}},Ar=ph;var fh=[zr,Ar],Rr=new Set;function Tr(s){Rr.add(s)}function Pr(s){Rr.delete(s)}function Li(s){return fh.find(t=>t.name===s)}var{I:dp}=er;var $r=(s,t)=>t===void 0?s?._$litType$!==void 0:s?._$litType$===t;var Be=Symbol(),zi=Symbol(),Ns,Bs=new Map,Q=class extends H{constructor(){super(...arguments),this.svg=null,this.autoWidth=!1,this.swapOpacity=!1,this.label="",this.library="default",this.rotate=0,this.resolveIcon=async(s,t)=>{let e;if(t?.spriteSheet){this.hasUpdated||await this.updateComplete,this.svg=F`<svg part="svg">
        <use part="use" href="${s}"></use>
      </svg>`,await this.updateComplete;let i=this.shadowRoot.querySelector("[part='svg']");return typeof t.mutator=="function"&&t.mutator(i,this),this.svg}try{if(e=await fetch(s,{mode:"cors"}),!e.ok)return e.status===410?Be:zi}catch{return zi}try{let i=document.createElement("div");i.innerHTML=await e.text();let n=i.firstElementChild;if(n?.tagName?.toLowerCase()!=="svg")return Be;Ns||(Ns=new DOMParser);let r=Ns.parseFromString(n.outerHTML,"text/html").body.querySelector("svg");return r?(r.part.add("svg"),document.adoptNode(r)):Be}catch{return Be}}}connectedCallback(){super.connectedCallback(),Tr(this)}firstUpdated(s){super.firstUpdated(s),this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`),this.setIcon()}disconnectedCallback(){super.disconnectedCallback(),Pr(this)}async getIconSource(){let s=Li(this.library),t=this.family||Kt();if(this.name&&s){let e=this.canvas==="auto"||this.autoWidth,i;try{i=await s.resolver(this.name,t,this.variant,e)}catch{i=void 0}return{url:i,fromLibrary:!0}}return{url:this.src,fromLibrary:!1}}handleLabelChange(){typeof this.label=="string"&&this.label.length>0?(this.setAttribute("role","img"),this.setAttribute("aria-label",this.label),this.removeAttribute("aria-hidden")):(this.removeAttribute("role"),this.removeAttribute("aria-label"),this.setAttribute("aria-hidden","true"))}async setIcon(){let{url:s,fromLibrary:t}=await this.getIconSource(),e=t?Li(this.library):void 0;if(!s){this.svg=null;return}let i=Bs.get(s);i||(i=this.resolveIcon(s,e),Bs.set(s,i));let n=await i;n===zi&&Bs.delete(s);let o=await this.getIconSource();if(s===o.url){if($r(n)){this.svg=n;return}switch(n){case zi:case Be:this.svg=null,this.dispatchEvent(new xr);break;default:this.svg=n.cloneNode(!0),e?.mutator?.(this.svg,this),this.dispatchEvent(new Cr)}}}willUpdate(s){return this.style||this.setStyleProperty("--rotate-angle",`${this.rotate}deg`),super.willUpdate(s)}updated(s){super.updated(s);let t=Li(this.library);this.hasAttribute("rotate")&&this.style.setProperty("--rotate-angle",`${this.rotate}deg`);let e=this.shadowRoot?.querySelector("svg");e&&t?.mutator?.(e,this)}render(){return this.hasUpdated?this.svg:F`<svg part="svg" width="16" height="16" viewBox="0 0 16 16"></svg>`}};Q.css=Sr;f([ht()],Q.prototype,"svg",2);f([y({reflect:!0})],Q.prototype,"name",2);f([y({reflect:!0})],Q.prototype,"family",2);f([y({reflect:!0})],Q.prototype,"variant",2);f([y({reflect:!0})],Q.prototype,"canvas",2);f([y({attribute:"auto-width",type:Boolean,reflect:!0})],Q.prototype,"autoWidth",2);f([y({attribute:"swap-opacity",type:Boolean,reflect:!0})],Q.prototype,"swapOpacity",2);f([y()],Q.prototype,"src",2);f([y()],Q.prototype,"label",2);f([y({reflect:!0})],Q.prototype,"library",2);f([y({type:Number,reflect:!0})],Q.prototype,"rotate",2);f([y({type:String,reflect:!0})],Q.prototype,"flip",2);f([y({type:String,reflect:!0})],Q.prototype,"animation",2);f([G("label")],Q.prototype,"handleLabelChange",1);f([G(["family","name","library","variant","src","autoWidth","canvas","swapOpacity"],{waitUntilFirstUpdate:!0})],Q.prototype,"setIcon",1);Q=f([U("wa-icon")],Q);var Fr=O`
  :host {
    --spacing: var(--wa-space-l);

    /* Internal calculated properties */
    --inner-border-radius: calc(var(--wa-panel-border-radius) - var(--wa-panel-border-width));

    display: flex;
    flex-direction: column;
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-panel-border-radius);
    border-style: var(--wa-panel-border-style);
    box-shadow: var(--wa-shadow-s);
    border-width: var(--wa-panel-border-width);
    color: var(--wa-color-text-normal);
  }

  /* Appearance modifiers */
  :host([appearance='plain']) {
    background-color: transparent;
    border-color: transparent;
    box-shadow: none;
  }

  :host([appearance='outlined']) {
    background-color: var(--wa-color-surface-default);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='filled']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: transparent;
  }

  :host([appearance='filled-outlined']) {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-surface-border);
  }

  :host([appearance='accent']) {
    color: var(--wa-color-neutral-on-loud);
    background-color: var(--wa-color-neutral-fill-loud);
    border-color: transparent;
  }

  /* Take care of top and bottom radii */
  .media,
  :host(:not([with-media])) .header,
  :host(:not([with-media], [with-header])) .body {
    border-start-start-radius: var(--inner-border-radius);
    border-start-end-radius: var(--inner-border-radius);
  }

  :host(:not([with-footer])) .body,
  .footer {
    border-end-start-radius: var(--inner-border-radius);
    border-end-end-radius: var(--inner-border-radius);
  }

  .media {
    display: flex;
    overflow: hidden;

    &::slotted(*) {
      display: block;
      width: 100%;
      border-radius: 0 !important;
    }
  }

  /* Round all corners for plain appearance */
  :host([appearance='plain']) .media {
    border-radius: var(--inner-border-radius);

    &::slotted(*) {
      border-radius: inherit !important;
    }
  }

  .header {
    display: block;
    border-block-end-style: inherit;
    border-block-end-color: var(--wa-color-surface-border);
    border-block-end-width: var(--wa-panel-border-width);
    padding: calc(var(--spacing) / 2) var(--spacing);
  }

  .body {
    display: block;
    padding: var(--spacing);
  }

  .footer {
    display: block;
    border-block-start-style: inherit;
    border-block-start-color: var(--wa-color-surface-border);
    border-block-start-width: var(--wa-panel-border-width);
    padding: var(--spacing);
  }

  /* Push slots to sides when the action slots renders */
  .has-actions {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  :host(:not([with-header])) .header,
  :host(:not([with-footer])) .footer,
  :host(:not([with-media])) .media {
    display: none;
  }

  /* Orientation Styles */
  :host([orientation='horizontal']) {
    flex-direction: row;

    .media {
      border-start-start-radius: var(--inner-border-radius);
      border-end-start-radius: var(--inner-border-radius);
      border-start-end-radius: 0;

      &::slotted(*) {
        block-size: 100%;
        inline-size: 100%;
        object-fit: cover;
      }
    }
  }

  :host([orientation='horizontal']) .body slot::slotted(*) {
    display: block;
    height: 100%;
    margin: 0;
  }

  :host([orientation='horizontal']) slot[name='actions']::slotted(*) {
    display: flex;
    align-items: center;
    padding: var(--spacing);
  }
`;var at=class extends H{constructor(){super(...arguments),this.hasSlotController=new ce(this,"footer","header","media","header-actions","footer-actions","actions"),this.appearance="outlined",this.withHeader=!1,this.withMedia=!1,this.withFooter=!1,this.withHeaderActions=!1,this.withFooterActions=!1,this.orientation="vertical"}willUpdate(s){this.withHeader=this.hasSlotController.test("header","withHeader"),this.withMedia=this.hasSlotController.test("media","withMedia"),this.withFooter=this.hasSlotController.test("footer","withFooter"),super.willUpdate(s)}render(){if(this.orientation==="horizontal")return F`
        <slot name="media" part="media" class="media"></slot>
        <div part="body" class="body"><slot></slot></div>
        <slot name="actions" part="actions" class="actions"></slot>
      `;let s=this.hasSlotController.test("header-actions","withHeaderActions"),t=this.hasSlotController.test("footer-actions","withFooterActions");return F`
      <slot name="media" part="media" class="media"></slot>

      <div
        part="header"
        class=${et({header:!0,"has-actions":s})}
      >
        <slot name="header"></slot>
        <slot name="header-actions"></slot>
      </div>

      <div part="body" class="body"><slot></slot></div>

      <div
        part="footer"
        class=${et({footer:!0,"has-actions":t})}
      >
        <slot name="footer"></slot>
        <slot name="footer-actions"></slot>
      </div>
    `}};at.css=[ft,Fr];f([y({reflect:!0})],at.prototype,"appearance",2);f([y({attribute:"with-header",type:Boolean,reflect:!0})],at.prototype,"withHeader",2);f([y({attribute:"with-media",type:Boolean,reflect:!0})],at.prototype,"withMedia",2);f([y({attribute:"with-footer",type:Boolean,reflect:!0})],at.prototype,"withFooter",2);f([y({attribute:"with-header-actions",type:Boolean,reflect:!0})],at.prototype,"withHeaderActions",2);f([y({attribute:"with-footer-actions",type:Boolean,reflect:!0})],at.prototype,"withFooterActions",2);f([y({reflect:!0})],at.prototype,"orientation",2);at=f([U("wa-card")],at);at.disableWarning?.("change-in-update");var Ir=O`
  :host {
    --current-text-color: var(--wa-color-brand-on-loud);

    display: block;
    color: var(--wa-color-text-normal);
    -webkit-user-select: none;
    user-select: none;

    position: relative;
    display: flex;
    align-items: center;
    font: inherit;
    padding: 0.5em 1em 0.5em 0.25em;
    border-radius: var(--wa-border-radius-s);
    line-height: var(--wa-line-height-condensed);
    transition: var(--wa-transition-fast) background-color var(--wa-transition-easing);
    cursor: pointer;
  }

  :host(:focus) {
    outline: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled), :state(current)):is(:state(hover), :hover)) {
      background-color: var(--wa-color-neutral-fill-normal);
      color: var(--wa-color-neutral-on-normal);
    }
  }

  :host(:state(current)),
  :host(:state(disabled):state(current)) {
    background-color: var(--wa-form-control-activated-color);
    color: var(--current-text-color);
    opacity: 1;
  }

  :host(:state(disabled)) {
    outline: none;
    opacity: 0.5;
    cursor: not-allowed;
  }

  .label {
    flex: 1 1 auto;
    display: inline-block;
  }

  .check {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: var(--wa-font-size-smaller);
    visibility: hidden;
    width: 2em;
  }

  :host(:state(selected)) .check {
    visibility: visible;
  }

  .start,
  .end {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
  }

  .start::slotted(*) {
    margin-inline-end: 0.5em;
  }

  .end::slotted(*) {
    margin-inline-start: 0.5em;
  }

  @media (forced-colors: active) {
    :host(:hover:not([aria-disabled='true'])) {
      outline: dashed 1px SelectedItem;
      outline-offset: -1px;
    }
  }
`;function qe(s,t=0){if(!s||!globalThis.Node)return"";if(typeof s[Symbol.iterator]=="function")return(Array.isArray(s)?s:[...s]).map(n=>qe(n,--t)).join("");let e=s;if(e.nodeType===Node.TEXT_NODE)return e.textContent??"";if(e.nodeType===Node.ELEMENT_NODE){let i=e;if(i.hasAttribute("slot")||i.matches("style, script"))return"";if(i instanceof HTMLSlotElement){let n=i.assignedNodes({flatten:!0});if(n.length>0)return qe(n,--t)}return t>-1?qe(i,--t):i.textContent??""}return e.hasChildNodes()?qe(e.childNodes,--t):""}var ut=class extends H{constructor(){super(...arguments),this.localize=new rt(this),this.cachedDefaultLabel="",this.isInitialized=!1,this.isDefaultLabelDirty=!0,this.current=!1,this.value="",this.disabled=!1,this.selected=!1,this.defaultSelected=!1,this._label="",this.handleHover=s=>{s.type==="mouseenter"?this.customStates.set("hover",!0):s.type==="mouseleave"&&this.customStates.set("hover",!1)}}set label(s){let t=this._label;this._label=s||"",this._label!==t&&this.requestUpdate("label",t)}get label(){return this._label?this._label:this.defaultLabel}get defaultLabel(){return(this.isDefaultLabelDirty||!this.cachedDefaultLabel)&&this.updateDefaultLabel(),this.cachedDefaultLabel}connectedCallback(){super.connectedCallback(),this.setAttribute("role","option"),this.setAttribute("aria-selected","false"),this.addEventListener("mouseenter",this.handleHover),this.addEventListener("mouseleave",this.handleHover)}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("mouseenter",this.handleHover),this.removeEventListener("mouseleave",this.handleHover)}handleDefaultSlotChange(){if(this.isDefaultLabelDirty=!0,!this.isInitialized){this.isInitialized=!0;return}let s=this.closest("wa-select, wa-combobox");s&&customElements.whenDefined(s.localName).then(()=>s.handleDefaultSlotChange?.())}willUpdate(s){s.has("defaultSelected")&&(this.didSSR&&this.hasUpdated||!this.didSSR)&&this.syncDefaultSelected(),super.willUpdate(s)}syncDefaultSelected(){if("closest"in this&&!this.closest("wa-combobox, wa-select")?.hasInteracted&&this.defaultSelected){let s=this.selected;this.selected=this.defaultSelected,this.requestUpdate("selected",s)}}updated(s){s.has("disabled")&&(this.setAttribute("aria-disabled",this.disabled?"true":"false"),this.customStates.set("disabled",this.disabled)),s.has("selected")&&(this.setAttribute("aria-selected",this.selected?"true":"false"),this.customStates.set("selected",this.selected)),s.has("value")&&(typeof this.value!="string"&&(this.value=String(this.value)),this.handleDefaultSlotChange()),s.has("current")&&this.customStates.set("current",this.current),super.updated(s)}async firstUpdated(s){if(super.firstUpdated(s),this.didSSR&&!this.hasUpdated?(await this.updateComplete,this.syncDefaultSelected()):this.syncDefaultSelected(),this.selected&&!this.defaultSelected){let t=this.closest("wa-select, wa-combobox");t&&!t.hasInteracted&&(await customElements.whenDefined(t?.localName),await t.updateComplete,t.selectionChanged?.())}}updateDefaultLabel(){let s=this.cachedDefaultLabel;this.cachedDefaultLabel=qe(this).trim(),this.isDefaultLabelDirty=!1;let t=this.cachedDefaultLabel!==s;return!this._label&&t&&this.requestUpdate("label",s),t}render(){let s=this.selected;return this.didSSR&&!this.hasUpdated?(this.updateComplete.then(()=>{this.requestUpdate()}),N):F`
      ${s?F`<wa-icon
            part="checked-icon"
            class="check"
            name="check"
            library="system"
            variant="solid"
            aria-hidden="true"
          ></wa-icon>`:F`<span part="checked-icon" class="check" aria-hidden="true"></span>`}
      <slot part="start" name="start" class="start"></slot>
      <slot part="label" class="label" @slotchange=${this.handleDefaultSlotChange}></slot>
      <slot part="end" name="end" class="end"></slot>
    `}};ut.css=Ir;f([J(".label")],ut.prototype,"defaultSlot",2);f([ht()],ut.prototype,"current",2);f([y({reflect:!0})],ut.prototype,"value",2);f([y({type:Boolean})],ut.prototype,"disabled",2);f([y({type:Boolean,attribute:!1})],ut.prototype,"selected",2);f([y({type:Boolean,attribute:"selected"})],ut.prototype,"defaultSelected",2);f([y()],ut.prototype,"label",1);ut=f([U("wa-option")],ut);var Or=O`
  :host {
    --tag-max-size: 10ch;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);
  }

  /* Add ellipses to multi select options */
  :host wa-tag::part(content) {
    display: initial;
    white-space: nowrap;
    text-overflow: ellipsis;
    overflow: hidden;
    max-width: var(--tag-max-size);
  }

  :host .disabled [part~='combobox'] {
    opacity: 0.5;
    cursor: not-allowed;
    outline: none;
  }

  :host .enabled:is(.open, :focus-within) [part~='combobox'] {
    outline-color: var(--wa-color-focus);
  }

  /** The popup */
  .select {
    flex: 1 1 auto;
    display: inline-flex;
    width: 100%;
    position: relative;
    vertical-align: middle;

    /* Pass through from select to the popup */
    --show-duration: inherit;
    --hide-duration: inherit;

    &::part(popup) {
      z-index: 900;
    }

    &[data-current-placement^='top']::part(popup) {
      transform-origin: bottom;
    }

    &[data-current-placement^='bottom']::part(popup) {
      transform-origin: top;
    }
  }

  /* Combobox */
  .combobox {
    flex: 1;
    display: flex;
    width: 100%;
    min-width: 0;
    align-items: center;
    justify-content: start;

    min-height: var(--wa-form-control-height);

    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
    border-radius: var(--wa-form-control-border-radius);
    border-style: var(--wa-form-control-border-style);
    border-width: var(--wa-form-control-border-width);
    color: var(--wa-form-control-value-color);
    cursor: pointer;
    font-family: inherit;
    font-weight: var(--wa-form-control-value-font-weight);
    line-height: var(--wa-form-control-value-line-height);
    overflow: hidden;
    padding: 0 var(--wa-form-control-padding-inline);
    position: relative;
    vertical-align: middle;
    transition:
      background-color var(--wa-transition-normal),
      border-color var(--wa-transition-normal),
      outline-color var(--wa-transition-fast);
    transition-timing-function: var(--wa-transition-easing);
    outline: var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent;
    outline-offset: var(--wa-focus-ring-offset);

    /* Pills */
    :host([pill]) & {
      border-radius: var(--wa-border-radius-pill);
    }
  }

  /* Appearance modifiers */
  :host([appearance='outlined']) .combobox {
    background-color: var(--wa-form-control-background-color);
    border-color: var(--wa-form-control-border-color);
  }

  :host([appearance='filled']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-color-neutral-fill-quiet);
  }

  :host([appearance='filled-outlined']) .combobox {
    background-color: var(--wa-color-neutral-fill-quiet);
    border-color: var(--wa-form-control-border-color);
  }

  .display-input {
    position: relative;
    width: 100%;
    font: inherit;
    border: none;
    background: none;
    line-height: var(--wa-form-control-value-line-height);
    color: var(--wa-form-control-value-color);
    cursor: inherit;
    overflow: hidden;
    padding: 0;
    margin: 0;
    -webkit-appearance: none;

    &:focus {
      outline: none;
    }

    &::placeholder {
      color: var(--wa-form-control-placeholder-color);
    }
  }

  /*
   * Tags can be any content, so check for a non-empty container rather than wa-tag. has-selection forces a restyle
   * when the selection changes, since WebKit doesn't re-evaluate :has(:not(:empty)) when tags are cleared.
   */
  .select.multiple.has-selection {
    --_padding-with-tags: calc(var(--wa-form-control-height) * 0.1 - var(--wa-form-control-border-width));

    & .combobox:has(.tags:not(:empty)) {
      padding-block: var(--_padding-with-tags);
      padding-inline-start: var(--_padding-with-tags);
    }
  }

  /* Visually hide the display input when multiple is enabled */
  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .display-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
  }

  .value-input {
    position: absolute;
    z-index: -1;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    opacity: 0;
    padding: 0;
    margin: 0;
  }

  .tags {
    display: flex;
    flex: 1;
    align-items: center;
    flex-wrap: wrap;
    gap: 0.25em;

    /* Nested inside the box, so a step down from the box's radius */
    & wa-tag:not([pill]) {
      border-radius: var(--wa-border-radius-s);
    }

    .disabled & {
      cursor: not-allowed !important;
    }
  }

  /* Start and End */

  .start,
  .end {
    flex: 0;
    display: inline-flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
  }

  .end::slotted(*) {
    margin-inline-start: var(--wa-form-control-padding-inline);
  }

  .start::slotted(*) {
    margin-inline-end: var(--wa-form-control-padding-inline);
  }

  .select.multiple.has-selection .combobox:has(.tags:not(:empty)) .start::slotted(*) {
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - var(--_padding-with-tags));
  }

  /* Clear button */
  [part~='clear-button'] {
    flex: 0 0 auto;
    display: inline-flex;
    align-self: stretch;
    align-items: center;
    justify-content: center;
    inline-size: 1.5em;
    font-size: inherit;
    color: var(--wa-color-neutral-on-quiet);
    border: none;
    background: none;
    padding: 0;
    transition: color var(--wa-transition-normal);
    cursor: pointer;
    /* The box is wider than the glyph, so overhang half that growth on each side. Keeps the glyph
       on the same trailing axis as the segmented-field pickers' clear buttons. */
    margin-inline-start: calc(var(--wa-form-control-padding-inline) - 0.125em);
    margin-inline-end: -0.125em;

    &:focus {
      outline: none;
    }

    @media (hover: hover) {
      &:hover {
        color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
      }
    }

    &:active {
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
    }
  }

  /* Expand icon */
  .expand-icon {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    color: var(--wa-color-neutral-on-quiet);
    transition: rotate var(--wa-transition-slow) var(--wa-transition-easing);
    rotate: 0deg;
    margin-inline-start: var(--wa-form-control-padding-inline);

    .open & {
      rotate: -180deg;
    }
  }

  /* Listbox */
  .listbox {
    display: block;
    position: relative;
    font: inherit;
    box-shadow: var(--wa-shadow-m);
    background: var(--wa-color-surface-raised);
    border-color: var(--wa-color-surface-border);
    border-radius: var(--wa-border-radius-m);
    border-style: var(--wa-border-style);
    border-width: var(--wa-border-width-s);
    padding: 0.25em;
    overflow: auto;
    overscroll-behavior: none;

    /* Make sure it adheres to the popup's auto size */
    max-width: var(--auto-size-available-width);
    max-height: var(--auto-size-available-height);

    &::slotted(wa-divider) {
      --spacing: 0.5em;
    }
  }

  /* Space options with half the listbox's padding */
  .listbox slot:not([name]) {
    display: flex;
    flex-direction: column;
    gap: 0.125em;
  }

  slot:not([name])::slotted(small) {
    display: block;
    font-size: var(--wa-font-size-smaller);
    font-weight: var(--wa-font-weight-semibold);
    color: var(--wa-color-text-quiet);
    padding-block: 0.5em;
    padding-inline: 2.25em;
  }
`;function gh(s,t){return{top:Math.round(s.getBoundingClientRect().top-t.getBoundingClientRect().top),left:Math.round(s.getBoundingClientRect().left-t.getBoundingClientRect().left)}}function qs(s,t,e="vertical",i="smooth"){let n=gh(s,t),o=n.top+t.scrollTop,r=n.left+t.scrollLeft,a=t.scrollLeft,l=t.scrollLeft+t.offsetWidth,h=t.scrollTop,c=t.scrollTop+t.offsetHeight;(e==="horizontal"||e==="both")&&(r<a?t.scrollTo({left:r,behavior:i}):r+s.clientWidth>l&&t.scrollTo({left:r-t.offsetWidth+s.clientWidth,behavior:i})),(e==="vertical"||e==="both")&&(o<h?t.scrollTo({top:o,behavior:i}):o+s.clientHeight>c&&t.scrollTo({top:o-t.offsetHeight+s.clientHeight,behavior:i}))}var Nr=class extends Event{constructor(){super("wa-clear",{bubbles:!0,cancelable:!1,composed:!0})}};var Br=(s={})=>{let{validationElement:t,validationProperty:e}=s;t||typeof document<"u"&&"createElement"in document&&(t=Object.assign(document.createElement("input"),{required:!0})),e||(e="value");let i={observedAttributes:["required"],message:t?.validationMessage,checkValidity(n){let o={message:"",isValid:!0,invalidKeys:[]};return(n.required??n.hasAttribute("required"))&&!n[e]&&(o.message=typeof i.message=="function"?i.message(n):i.message||"",o.isValid=!1,o.invalidKeys.push("valueMissing")),o}};return i};var qr=O`
  :host {
    display: flex;
    flex-direction: column;
  }

  /* Treat wrapped labels, inputs, and hints as direct children of the host element */
  [part~='form-control'] {
    display: contents;
  }

  /* Label */
  :is([part~='form-control-label'], [part~='label']):has(*:not(:empty)),
  :is([part~='form-control-label'], [part~='label']).has-label {
    display: inline-flex;
    color: var(--wa-form-control-label-color);
    font-weight: var(--wa-form-control-label-font-weight);
    line-height: var(--wa-form-control-label-line-height);
    margin-block-end: 0.5em;
  }

  :host([required]) :is([part~='form-control-label'], [part~='label'])::after {
    content: var(--wa-form-control-required-content);
    margin-inline-start: var(--wa-form-control-required-content-offset);
    color: var(--wa-form-control-required-content-color);
  }

  /* Help text */
  [part~='hint'] {
    display: block;
    color: var(--wa-form-control-hint-color);
    font-weight: var(--wa-form-control-hint-font-weight);
    line-height: var(--wa-form-control-hint-line-height);
    margin-block-start: 0.5em;
    font-size: var(--wa-font-size-smaller);

    &:not(.has-slotted, .has-hint, .has-count) {
      display: none;
    }
  }
`;var Dr=class extends Event{constructor(){super("wa-show",{bubbles:!0,cancelable:!0,composed:!0})}};var Vr=class extends Event{constructor(s){super("wa-hide",{bubbles:!0,cancelable:!0,composed:!0}),this.detail=s}};var Wr=class extends Event{constructor(){super("wa-after-hide",{bubbles:!0,cancelable:!1,composed:!0})}};var Hr=class extends Event{constructor(){super("wa-after-show",{bubbles:!0,cancelable:!1,composed:!0})}};var jt=[];function Ur(s){Ds(s),jt.push(s)}function Ds(s){for(let t=jt.length-1;t>=0;t--)if(jt[t]===s){jt.splice(t,1);break}}function Qr(s){return jt.length>0&&jt[jt.length-1]===s}function Vs(s,t){return new Promise(e=>{function i(n){n.target===s&&(s.removeEventListener(t,i),e())}s.addEventListener(t,i)})}async function Ws(s,t){s.getAnimations(),s.classList.add(t),await new Promise(i=>requestAnimationFrame(()=>i()));let e=[];for(let i of s.getAnimations())i instanceof CSSAnimation&&i.effect?.getComputedTiming().endTime!==1/0&&e.push(i.finished);await Promise.allSettled(e),s.classList.remove(t)}var De=class extends de{constructor(t){if(super(t),this.it=N,t.type!==xi.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===N||t==null)return this._t=void 0,this.it=t;if(t===lt)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.it)return this._t;this.it=t;let e=[t];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};De.directiveName="unsafeHTML",De.resultType=1;var Kr=Ci(De);var R=class extends ot{constructor(){super(...arguments),this.assumeInteractionOn=["blur","input"],this.cachedOptions=null,this.hasSlotController=new ce(this,"hint","label"),this.localize=new rt(this),this.selectionOrder=new Map,this.typeToSelectString="",this.slotChangePending=!1,this.displayLabel="",this.selectedOptions=[],this.name="",this._defaultValue=null,this.size="m",this.placeholder="",this.multiple=!1,this.maxOptionsVisible=3,this.disabled=!1,this.withClear=!1,this.open=!1,this.appearance="outlined",this.pill=!1,this.label="",this.placement="bottom",this.hint="",this.withLabel=!1,this.withHint=!1,this.required=!1,this.getTag=s=>F`
        <wa-tag
          part="tag"
          exportparts="
            content:tag__content,
            remove-button:tag__remove-button,
            remove-button__base:tag__remove-button__base,
            remove-button__button:tag__remove-button__button
          "
          ?pill=${this.pill}
          size=${this.size}
          with-remove
          data-value=${s.value}
          @wa-remove=${t=>this.handleTagRemove(t,s)}
        >
          ${s.label}
        </wa-tag>
      `,this.handleDocumentFocusIn=s=>{let t=s.composedPath();this&&!t.includes(this)&&this.hide()},this.handleDocumentKeyDown=s=>{let t=s.target,e=t.closest('[part~="clear-button"]')!==null,i=t.closest("wa-button")!==null;if(!(e||i)){if(s.key==="Escape"&&this.open&&Qr(this)&&(s.preventDefault(),s.stopPropagation(),this.hide(),this.displayInput.focus({preventScroll:!0})),s.key==="Enter"||s.key===" "&&this.typeToSelectString===""){if(s.preventDefault(),s.stopImmediatePropagation(),!this.open){this.show();return}this.currentOption&&!this.currentOption.disabled&&(this.valueHasChanged=!0,this.hasInteracted=!0,this.multiple?this.toggleOptionSelection(this.currentOption):this.setSelectedOptions(this.currentOption),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})));return}if(["ArrowUp","ArrowDown","Home","End"].includes(s.key)){let n=this.getAllOptions(),o=n.indexOf(this.currentOption),r=Math.max(0,o);if(s.preventDefault(),!this.open&&(this.show(),this.currentOption))return;s.key==="ArrowDown"?(r=o+1,r>n.length-1&&(r=0)):s.key==="ArrowUp"?(r=o-1,r<0&&(r=n.length-1)):s.key==="Home"?r=0:s.key==="End"&&(r=n.length-1),this.setCurrentOption(n[r])}if(s.key?.length===1||s.key==="Backspace"){let n=this.getAllOptions();if(s.metaKey||s.ctrlKey||s.altKey)return;if(!this.open){if(s.key==="Backspace")return;this.show()}s.stopPropagation(),s.preventDefault(),clearTimeout(this.typeToSelectTimeout),this.typeToSelectTimeout=window.setTimeout(()=>this.typeToSelectString="",1e3),s.key==="Backspace"?this.typeToSelectString=this.typeToSelectString.slice(0,-1):this.typeToSelectString+=s.key.toLowerCase();for(let o of n)if(o.label.toLowerCase().startsWith(this.typeToSelectString)){this.setCurrentOption(o);break}}}},this.handleDocumentMouseDown=s=>{let t=s.composedPath();this&&!t.includes(this)&&this.hide()}}static get validators(){let s=[Br({validationElement:Object.assign(document.createElement("select"),{required:!0})})];return[...super.validators,...s]}get validationTarget(){return this.valueInput}set defaultValue(s){this._defaultValue=this.convertDefaultValue(s)}get defaultValue(){return this.convertDefaultValue(this._defaultValue)}rawValuesEqual(s,t){return s==null&&t==null?!0:s==null||t==null||s.length!==t.length?!1:s.every((e,i)=>e===t[i])}convertDefaultValue(s){return!(this.multiple||this.hasAttribute("multiple"))&&Array.isArray(s)&&(s=s[0]),s}set value(s){let t=this.value;s instanceof FormData&&(s=s.getAll(this.name)),s!=null&&!Array.isArray(s)&&(s=[s]);let e=this._value;this._value=s??null,this.rawValuesEqual(e,this._value)||(this.valueHasChanged=!0,this.requestUpdate("value",t))}get value(){let s=this._value??this.defaultValue??null;s!=null&&(s=Array.isArray(s)?s:[s]),this.optionValues=new Set(this.getAllOptions().filter(e=>!e.disabled).map(e=>e.value));let t=s;return s!=null&&(t=s.filter(e=>this.optionValues.has(e)),t=this.multiple?t:t[0],t=t??null),t}handleSizeChange(){Tt(this.localName,this.size)}connectedCallback(){super.connectedCallback(),this.processSlotChange(),this.open=!1}disconnectedCallback(){super.disconnectedCallback(),this.removeOpenListeners(),this.cachedOptions=null}updateDefaultValue(){let t=this.getAllOptions().filter(e=>e.hasAttribute("selected")||e.defaultSelected);if(t.length>0){let e=t.map(i=>i.value);this._defaultValue=this.multiple?e:e[0]}this.hasAttribute("value")&&(this._defaultValue=this.getAttribute("value")||null)}addOpenListeners(){document.addEventListener("focusin",this.handleDocumentFocusIn),document.addEventListener("keydown",this.handleDocumentKeyDown),document.addEventListener("mousedown",this.handleDocumentMouseDown),Ur(this),this.getRootNode()!==document&&this.getRootNode().addEventListener("focusin",this.handleDocumentFocusIn)}removeOpenListeners(){document.removeEventListener("focusin",this.handleDocumentFocusIn),document.removeEventListener("keydown",this.handleDocumentKeyDown),document.removeEventListener("mousedown",this.handleDocumentMouseDown),Ds(this),this.getRootNode()!==document&&this.getRootNode().removeEventListener("focusin",this.handleDocumentFocusIn)}handleFocus(){this.displayInput.setSelectionRange(0,0)}handleLabelClick(){this.displayInput.focus()}handleComboboxClick(s){s.preventDefault()}handleComboboxMouseDown(s){let e=s.composedPath().some(i=>i instanceof Element&&i.tagName.toLowerCase()==="wa-button");this.disabled||e||(s.preventDefault(),this.displayInput.focus({preventScroll:!0}),this.open=!this.open)}handleComboboxKeyDown(s){s.stopPropagation(),this.handleDocumentKeyDown(s)}handleClearClick(s){s.stopPropagation(),this.hasInteracted=!0,this.valueHasChanged=!0,this.value!==null&&(this.displayLabel="",this.selectionOrder.clear(),this.setSelectedOptions([]),this.displayInput.focus({preventScroll:!0}),this.updateComplete.then(()=>{this.dispatchEvent(new Nr),this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}handleClearMouseDown(s){s.stopPropagation(),s.preventDefault()}handleOptionClick(s){let e=s.target.closest("wa-option");e&&!e.disabled&&(this.hasInteracted=!0,this.valueHasChanged=!0,this.multiple?this.toggleOptionSelection(e):this.setSelectedOptions(e),this.updateComplete.then(()=>this.displayInput.focus({preventScroll:!0})),this.requestUpdate("value"),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}),this.multiple||(this.hide(),this.displayInput.focus({preventScroll:!0})))}handleDefaultSlotChange(){this.slotChangePending||(this.slotChangePending=!0,queueMicrotask(()=>{this.slotChangePending=!1,this.processSlotChange()}))}processSlotChange(){if(customElements.get("wa-option")||customElements.whenDefined("wa-option").then(()=>this.handleDefaultSlotChange()),this.didSSR&&!this.hasUpdated){this.updateComplete.then(()=>{this.handleDefaultSlotChange()});return}this.cachedOptions=null;let s=this.getAllOptions();this.updateDefaultValue();let t=this.value;if(t==null||!this.valueHasChanged&&!this.hasInteracted){this.selectionChanged();return}Array.isArray(t)||(t=[t]);let e=s.filter(i=>t.includes(i.value));this.setSelectedOptions(e)}handleTagRemove(s,t){if(s.stopPropagation(),this.disabled)return;this.hasInteracted=!0,this.valueHasChanged=!0;let e=t;if(!e){let i=s.target.closest("wa-tag[data-value]");if(i){let n=i.dataset.value;e=this.selectedOptions.find(o=>o.value===n)}}e&&(this.toggleOptionSelection(e,!1),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}))}getAllOptions(){return this.cachedOptions?this.cachedOptions:this?.querySelectorAll?(this.cachedOptions=[...this.querySelectorAll("wa-option")],this.cachedOptions):[]}getFirstOption(){return this.querySelector("wa-option")}setCurrentOption(s){this.getAllOptions().forEach(e=>{e.current=!1,e.tabIndex=-1}),s&&(this.currentOption=s,s.current=!0,s.tabIndex=0,s.focus({preventScroll:!0}),this.open&&!this.listbox.hidden&&qs(s,this.listbox,"vertical","auto"))}setSelectedOptions(s){let t=this.getAllOptions(),e=Array.isArray(s)?s:[s];t.forEach(i=>{e.includes(i)||(i.selected=!1)}),e.length&&e.forEach(i=>i.selected=!0),this.selectionChanged()}toggleOptionSelection(s,t){t===!0||t===!1?s.selected=t:s.selected=!s.selected,this.selectionChanged()}selectionChanged(){let t=this.getAllOptions().filter(r=>{if(!this.hasInteracted&&!this.valueHasChanged){let a=this.defaultValue,l=Array.isArray(a)?a:[a];return r.hasAttribute("selected")||r.defaultSelected||r.selected||l?.includes(r.value)}return r.selected}),e=new Set(t.map(r=>r.value));for(let r of this.selectionOrder.keys())e.has(r)||this.selectionOrder.delete(r);let n=(this.selectionOrder.size>0?Math.max(...this.selectionOrder.values()):-1)+1;for(let r of t)this.selectionOrder.has(r.value)||this.selectionOrder.set(r.value,n++);this.selectedOptions=t.sort((r,a)=>{let l=this.selectionOrder.get(r.value)??0,h=this.selectionOrder.get(a.value)??0;return l-h});let o=new Set(this.selectedOptions.map(r=>r.value));if(o.size>0||this._value){let r=this._value;if(this._value==null){let a=this.defaultValue??[];this._value=Array.isArray(a)?a:[a]}this._value=this._value?.filter(a=>!this.optionValues?.has(a))??null,this._value?.unshift(...o),this.requestUpdate("value",r)}if(this.multiple)this.placeholder&&!this.value?.length?this.displayLabel="":this.displayLabel=this.localize.term("numOptionsSelected",this.selectedOptions.length);else{let r=this.selectedOptions[0];this.displayLabel=r?.label??""}this.updateComplete.then(()=>{this.updateValidity()})}get tags(){return this.selectedOptions.map((s,t)=>{if(t<this.maxOptionsVisible||this.maxOptionsVisible<=0){let e=this.getTag(s,t);return e?typeof e=="string"?Kr(e):e:null}else if(t===this.maxOptionsVisible)return F`
          <wa-tag
            part="tag"
            exportparts="
              content:tag__content,
              remove-button:tag__remove-button,
              remove-button__base:tag__remove-button__base,
              remove-button__button:tag__remove-button__button
            "
            ?pill=${this.pill}
            size=${this.size}
            >+${this.selectedOptions.length-t}</wa-tag
          >
        `;return null})}updated(s){super.updated(s),(s.has("value")||s.has("displayLabel"))&&this.customStates.set("blank",!this.value&&!this.displayLabel)}handleDisabledChange(){this.disabled&&this.open&&(this.open=!1)}handleValueChange(){let s=this.getAllOptions(),t=Array.isArray(this.value)?this.value:[this.value],e=s.filter(i=>t.includes(i.value));this.setSelectedOptions(e),this.updateValidity()}async handleOpenChange(){if(this.open&&!this.disabled){this.setCurrentOption(this.selectedOptions[0]||this.getFirstOption());let s=new Dr;if(this.dispatchEvent(s),s.defaultPrevented){this.open=!1;return}this.addOpenListeners(),this.listbox.hidden=!1,this.popup.active=!0,requestAnimationFrame(()=>{this.setCurrentOption(this.currentOption)}),await Ws(this.popup.popup,"show"),this.currentOption&&qs(this.currentOption,this.listbox,"vertical","auto"),this.dispatchEvent(new Hr)}else{let s=new Vr;if(this.dispatchEvent(s),s.defaultPrevented){this.open=!1;return}this.removeOpenListeners(),await Ws(this.popup.popup,"hide"),this.listbox.hidden=!0,this.popup.active=!1,this.dispatchEvent(new Wr)}}async show(){if(this.open||this.disabled){this.open=!1;return}return this.open=!0,Vs(this,"wa-after-show")}async hide(){if(!this.open||this.disabled){this.open=!1;return}return this.open=!1,Vs(this,"wa-after-hide")}focus(s){this.displayInput.focus(s)}blur(){this.displayInput.blur()}formResetCallback(){this.selectionOrder.clear(),this.value=this.defaultValue,super.formResetCallback(),this.handleValueChange(),this.updateComplete.then(()=>{this.dispatchEvent(new InputEvent("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))})}render(){let s=this.hasSlotController.test("label","withLabel"),t=this.hasSlotController.test("hint","withHint"),e=this.label?!0:!!s,i=this.hint?!0:!!t,n=(this.hasUpdated||!1)&&this.withClear&&!this.disabled&&(this.displayLabel||this.value&&this.value.length>0);return F`
      <div
        part="form-control"
        class=${et({"form-control":!0,"form-control-has-label":e})}
      >
        <label
          id="label"
          part="form-control-label label"
          class=${et({label:!0,"has-label":e})}
          aria-hidden=${e?"false":"true"}
          @click=${this.handleLabelClick}
        >
          <slot name="label">${this.label}</slot>
        </label>

        <div part="form-control-input" class="form-control-input">
          <wa-popup
            class=${et({select:!0,open:this.open,disabled:this.disabled,enabled:!this.disabled,multiple:this.multiple,"has-selection":this.selectedOptions.length>0})}
            placement=${this.placement}
            flip
            shift
            sync="width"
            auto-size="vertical"
            auto-size-padding="10"
          >
            <div
              part="combobox"
              class="combobox"
              slot="anchor"
              @keydown=${this.handleComboboxKeyDown}
              @mousedown=${this.handleComboboxMouseDown}
              @click=${this.handleComboboxClick}
            >
              <slot part="start" name="start" class="start"></slot>

              <input
                part="display-input"
                class="display-input"
                type="text"
                placeholder=${this.placeholder}
                .disabled=${this.disabled}
                .value=${this.displayLabel}
                ?required=${this.required}
                autocomplete="off"
                spellcheck="false"
                autocapitalize="off"
                readonly
                aria-invalid=${!this.validity.valid}
                aria-controls="listbox"
                aria-expanded=${this.open?"true":"false"}
                aria-haspopup="listbox"
                aria-labelledby="label"
                aria-disabled=${this.disabled?"true":"false"}
                aria-describedby="hint"
                role="combobox"
                tabindex="0"
                @focus=${this.handleFocus}
              />

              <!-- Tags need to wait for first hydration before populating otherwise it will create a hydration mismatch. -->
              ${this.multiple&&this.hasUpdated?F`<div part="tags" class="tags" @wa-remove=${this.handleTagRemove}>${this.tags}</div>`:""}

              <input
                class="value-input"
                type="text"
                ?disabled=${this.disabled}
                ?required=${this.required}
                .value=${Array.isArray(this.value)?this.value.join(", "):this.value}
                tabindex="-1"
                aria-hidden="true"
                @focus=${()=>this.focus()}
              />

              ${n?F`
                    <button
                      part="clear-button"
                      type="button"
                      aria-label=${this.localize.term("clearEntry")}
                      @mousedown=${this.handleClearMouseDown}
                      @click=${this.handleClearClick}
                      tabindex="-1"
                    >
                      <slot name="clear-icon">
                        <wa-icon name="circle-xmark" library="system" variant="regular"></wa-icon>
                      </slot>
                    </button>
                  `:""}

              <slot name="end" part="end" class="end"></slot>

              <slot name="expand-icon" part="expand-icon" class="expand-icon">
                <wa-icon library="system" name="chevron-down" variant="solid"></wa-icon>
              </slot>
            </div>

            <div
              id="listbox"
              role="listbox"
              aria-expanded=${this.open?"true":"false"}
              aria-multiselectable=${this.multiple?"true":"false"}
              aria-labelledby="label"
              part="listbox"
              class="listbox"
              tabindex="-1"
              @mouseup=${this.handleOptionClick}
            >
              <slot @slotchange=${this.handleDefaultSlotChange}></slot>
            </div>
          </wa-popup>
        </div>

        <slot
          id="hint"
          name="hint"
          part="hint"
          class=${et({"has-slotted":i})}
          aria-hidden=${i?"false":"true"}
          >${this.hint}</slot
        >
      </div>
    `}};R.css=[Or,qr,ft];f([J(".select")],R.prototype,"popup",2);f([J(".combobox")],R.prototype,"combobox",2);f([J(".display-input")],R.prototype,"displayInput",2);f([J(".value-input")],R.prototype,"valueInput",2);f([J(".listbox")],R.prototype,"listbox",2);f([ht()],R.prototype,"displayLabel",2);f([ht()],R.prototype,"currentOption",2);f([ht()],R.prototype,"selectedOptions",2);f([y({reflect:!0})],R.prototype,"name",2);f([y({attribute:!1})],R.prototype,"defaultValue",1);f([y({attribute:"value",reflect:!1})],R.prototype,"value",1);f([y({reflect:!0})],R.prototype,"size",2);f([G("size")],R.prototype,"handleSizeChange",1);f([y()],R.prototype,"placeholder",2);f([y({type:Boolean,reflect:!0})],R.prototype,"multiple",2);f([y({attribute:"max-options-visible",type:Number})],R.prototype,"maxOptionsVisible",2);f([y({type:Boolean})],R.prototype,"disabled",2);f([y({attribute:"with-clear",type:Boolean})],R.prototype,"withClear",2);f([y({type:Boolean,reflect:!0})],R.prototype,"open",2);f([y({reflect:!0})],R.prototype,"appearance",2);f([y({type:Boolean,reflect:!0})],R.prototype,"pill",2);f([y()],R.prototype,"label",2);f([y({reflect:!0})],R.prototype,"placement",2);f([y({attribute:"hint"})],R.prototype,"hint",2);f([y({attribute:"with-label",type:Boolean})],R.prototype,"withLabel",2);f([y({attribute:"with-hint",type:Boolean})],R.prototype,"withHint",2);f([y({type:Boolean,reflect:!0})],R.prototype,"required",2);f([y({attribute:!1})],R.prototype,"getTag",2);f([G("disabled",{waitUntilFirstUpdate:!0})],R.prototype,"handleDisabledChange",1);f([G("value",{waitUntilFirstUpdate:!0})],R.prototype,"handleValueChange",1);f([G("open",{waitUntilFirstUpdate:!0})],R.prototype,"handleOpenChange",1);R=f([U("wa-select")],R);R.disableWarning?.("change-in-update");var jr=class extends Event{constructor(){super("wa-remove",{bubbles:!0,cancelable:!1,composed:!0})}};var Gr=O`
  @layer wa-component {
    :host {
      display: inline-flex;
      gap: 0.5em;
      border-radius: var(--wa-border-radius-m);
      align-items: center;
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
      border-style: var(--wa-border-style);
      border-width: var(--wa-border-width-s);
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      font-size: inherit;
      line-height: 1;
      white-space: nowrap;
      user-select: none;
      -webkit-user-select: none;
      height: calc(var(--wa-form-control-height) * 0.8);
      line-height: calc(var(--wa-form-control-height) - var(--wa-form-control-border-width) * 2);
      padding: 0 0.75em;
    }

    /* Appearance modifiers */
    :host([appearance='outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: transparent;
      border-color: var(--wa-color-border-loud, var(--wa-color-neutral-border-loud));
    }

    :host([appearance='filled']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: transparent;
    }

    :host([appearance='filled-outlined']) {
      color: var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));
      background-color: var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet));
      border-color: var(--wa-color-border-normal, var(--wa-color-neutral-border-normal));
    }

    :host([appearance='accent']) {
      color: var(--wa-color-on-loud, var(--wa-color-neutral-on-loud));
      background-color: var(--wa-color-fill-loud, var(--wa-color-neutral-fill-loud));
      border-color: transparent;
    }
  }

  .content {
    font-size: var(--wa-font-size-smaller);
  }

  [part='remove-button'] {
    line-height: 1;
  }

  [part='remove-button']::part(button) {
    padding: 0;
    height: 1em;
    width: 1em;
    color: currentColor;
  }

  @media (hover: hover) {
    :host(:hover) > [part='remove-button']::part(button) {
      background-color: transparent;
      color: color-mix(in oklab, currentColor, var(--wa-color-mix-hover));
    }
  }

  :host(:active) > [part='remove-button']::part(button) {
    background-color: transparent;
    color: color-mix(in oklab, currentColor, var(--wa-color-mix-active));
  }

  /*
   * Pill modifier
   */
  :host([pill]) {
    border-radius: var(--wa-border-radius-pill);
  }
`;var _t=class extends H{constructor(){super(...arguments),this.localize=new rt(this),this.variant="neutral",this.appearance="filled-outlined",this.size="m",this.pill=!1,this.withRemove=!1}handleSizeChange(){Tt(this.localName,this.size)}handleRemoveClick(){this.dispatchEvent(new jr)}render(){return F`
      <slot part="content" class="content"></slot>

      ${this.withRemove?F`
            <wa-button
              part="remove-button"
              exportparts="base:remove-button__base, button:remove-button__button"
              class="remove"
              appearance="plain"
              size=${this.size}
              @click=${this.handleRemoveClick}
              tabindex="-1"
            >
              <wa-icon name="xmark" library="system" variant="solid" label=${this.localize.term("remove")}></wa-icon>
            </wa-button>
          `:""}
    `}};_t.css=[Gr,he,ft];f([y({reflect:!0})],_t.prototype,"variant",2);f([y({reflect:!0})],_t.prototype,"appearance",2);f([y({reflect:!0})],_t.prototype,"size",2);f([G("size")],_t.prototype,"handleSizeChange",1);f([y({type:Boolean,reflect:!0})],_t.prototype,"pill",2);f([y({attribute:"with-remove",type:Boolean})],_t.prototype,"withRemove",2);_t=f([U("wa-tag")],_t);var Yr=class extends Event{constructor(){super("wa-reposition",{bubbles:!0,cancelable:!1,composed:!0})}};var Xr=O`
  :host {
    --arrow-color: black;
    --arrow-size: var(--wa-tooltip-arrow-size);
    --popup-border-width: 0px;
    --show-duration: var(--wa-transition-fast);
    --hide-duration: var(--wa-transition-fast);

    /*
     * These properties are computed to account for the arrow's dimensions after being rotated 45º. The constant
     * 0.7071 is derived from sin(45) to calculate the length of the arrow after rotation.
     *
     * The diamond will be translated inward by --arrow-base-offset, the border thickness, to centralise it on
     * the inner edge of the popup border. This also means we need to increase the size of the arrow by the
     * same amount to compensate.
     *
     * A diamond shaped clipping mask is used to avoid overlap of popup content. This extends slightly inward so
     * the popup border is covered with no sub-pixel rounding artifacts. The diamond corners are mitred at 22.5º
     * to properly merge any arrow border with the popup border. The constant 1.4142 is derived from 1 + tan(22.5).
     *
     */
    --arrow-base-offset: var(--popup-border-width);
    --arrow-size-diagonal: calc((var(--arrow-size) + var(--arrow-base-offset)) * 0.7071);
    --arrow-padding-offset: calc(var(--arrow-size-diagonal) - var(--arrow-size));
    --arrow-size-div: calc(var(--arrow-size-diagonal) * 2);
    --arrow-clipping-corner: calc(var(--arrow-base-offset) * 1.4142);

    display: contents;
  }

  .popup {
    position: absolute;
    isolation: isolate;
    max-width: var(--auto-size-available-width, none);
    max-height: var(--auto-size-available-height, none);

    /* Clear UA styles for [popover] */
    :where(&) {
      inset: unset;
      padding: unset;
      margin: unset;
      width: unset;
      height: unset;
      color: unset;
      background: unset;
      border: unset;
      overflow: unset;
    }
  }

  .popup-fixed {
    position: fixed;
  }

  .popup:not(.popup-active) {
    display: none;
  }

  .arrow {
    position: absolute;
    width: var(--arrow-size-div);
    height: var(--arrow-size-div);
    background: var(--arrow-color);
    z-index: 3;
    clip-path: polygon(
      var(--arrow-clipping-corner) 100%,
      var(--arrow-base-offset) calc(100% - var(--arrow-base-offset)),
      calc(var(--arrow-base-offset) - 2px) calc(100% - var(--arrow-base-offset)),
      calc(100% - var(--arrow-base-offset)) calc(var(--arrow-base-offset) - 2px),
      calc(100% - var(--arrow-base-offset)) var(--arrow-base-offset),
      100% var(--arrow-clipping-corner),
      100% 100%
    );
    rotate: 45deg;
  }

  :host([data-current-placement|='left']) .arrow {
    rotate: -45deg;
  }

  :host([data-current-placement|='right']) .arrow {
    rotate: 135deg;
  }

  :host([data-current-placement|='bottom']) .arrow {
    rotate: 225deg;
  }

  /* Hover bridge */
  .popup-hover-bridge:not(.popup-hover-bridge-visible) {
    display: none;
  }

  .popup-hover-bridge {
    position: fixed;
    z-index: 899;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    clip-path: polygon(
      var(--hover-bridge-top-left-x, 0) var(--hover-bridge-top-left-y, 0),
      var(--hover-bridge-top-right-x, 0) var(--hover-bridge-top-right-y, 0),
      var(--hover-bridge-bottom-right-x, 0) var(--hover-bridge-bottom-right-y, 0),
      var(--hover-bridge-bottom-left-x, 0) var(--hover-bridge-bottom-left-y, 0)
    );
  }

  /* Built-in animations */
  .show {
    animation: show var(--show-duration) ease;
  }

  .hide {
    animation: show var(--hide-duration) ease reverse;
  }

  @keyframes show {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  .show-with-scale {
    animation: show-with-scale var(--show-duration) ease;
  }

  .hide-with-scale {
    animation: show-with-scale var(--hide-duration) ease reverse;
  }

  @keyframes show-with-scale {
    from {
      opacity: 0;
      scale: 0.8;
    }
    to {
      opacity: 1;
      scale: 1;
    }
  }
`;var gt=Math.min,dt=Math.max,We=Math.round,He=Math.floor,vt=s=>({x:s,y:s}),vh={left:"right",right:"left",bottom:"top",top:"bottom"};function Hs(s,t,e){return dt(s,gt(t,e))}function Gt(s,t){return typeof s=="function"?s(t):s}function Ft(s){return s.split("-")[0]}function Yt(s){return s.split("-")[1]}function Us(s){return s==="x"?"y":"x"}function ki(s){return s==="y"?"height":"width"}function wt(s){let t=s[0];return t==="t"||t==="b"?"y":"x"}function Ai(s){return Us(wt(s))}function ta(s,t,e){e===void 0&&(e=!1);let i=Yt(s),n=Ai(s),o=ki(n),r=n==="x"?i===(e?"end":"start")?"right":"left":i==="start"?"bottom":"top";return t.reference[o]>t.floating[o]&&(r=Ve(r)),[r,Ve(r)]}function ea(s){let t=Ve(s);return[Ei(s),t,Ei(t)]}function Ei(s){return s.includes("start")?s.replace("start","end"):s.replace("end","start")}var Zr=["left","right"],Jr=["right","left"],wh=["top","bottom"],bh=["bottom","top"];function yh(s,t,e){switch(s){case"top":case"bottom":return e?t?Jr:Zr:t?Zr:Jr;case"left":case"right":return t?wh:bh;default:return[]}}function ia(s,t,e,i){let n=Yt(s),o=yh(Ft(s),e==="start",i);return n&&(o=o.map(r=>r+"-"+n),t&&(o=o.concat(o.map(Ei)))),o}function Ve(s){let t=Ft(s);return vh[t]+s.slice(t.length)}function xh(s){var t,e,i,n;return{top:(t=s.top)!=null?t:0,right:(e=s.right)!=null?e:0,bottom:(i=s.bottom)!=null?i:0,left:(n=s.left)!=null?n:0}}function Qs(s){return typeof s!="number"?xh(s):{top:s,right:s,bottom:s,left:s}}function Xt(s){let{x:t,y:e,width:i,height:n}=s;return{width:i,height:n,top:e,left:t,right:t+i,bottom:e+n,x:t,y:e}}function sa(s,t,e){let{reference:i,floating:n}=s,o=wt(t),r=Ai(t),a=ki(r),l=Ft(t),h=o==="y",c=i.x+i.width/2-n.width/2,u=i.y+i.height/2-n.height/2,d=i[a]/2-n[a]/2,m;switch(l){case"top":m={x:c,y:i.y-n.height};break;case"bottom":m={x:c,y:i.y+i.height};break;case"right":m={x:i.x+i.width,y:u};break;case"left":m={x:i.x-n.width,y:u};break;default:m={x:i.x,y:i.y}}let p=Yt(t);return p&&(m[r]+=d*(p==="end"?1:-1)*(e&&h?-1:1)),m}async function na(s,t){var e;t===void 0&&(t={});let{x:i,y:n,platform:o,rects:r,elements:a,strategy:l}=s,{boundary:h="clippingAncestors",rootBoundary:c="viewport",elementContext:u="floating",altBoundary:d=!1,padding:m=0}=Gt(t,s),p=Qs(m),w=a[d?u==="floating"?"reference":"floating":u],v=Xt(await o.getClippingRect({element:(e=await(o.isElement==null?void 0:o.isElement(w)))==null||e?w:w.contextElement||await(o.getDocumentElement==null?void 0:o.getDocumentElement(a.floating)),boundary:h,rootBoundary:c,strategy:l})),x=u==="floating"?{x:i,y:n,width:r.floating.width,height:r.floating.height}:r.reference,M=await(o.getOffsetParent==null?void 0:o.getOffsetParent(a.floating)),C=await(o.isElement==null?void 0:o.isElement(M))&&await(o.getScale==null?void 0:o.getScale(M))||{x:1,y:1},k=Xt(o.convertOffsetParentRelativeRectToViewportRelativeRect?await o.convertOffsetParentRelativeRectToViewportRelativeRect({elements:a,rect:x,offsetParent:M,strategy:l}):x);return{top:(v.top-k.top+p.top)/C.y,bottom:(k.bottom-v.bottom+p.bottom)/C.y,left:(v.left-k.left+p.left)/C.x,right:(k.right-v.right+p.right)/C.x}}var Ch=50,oa=async(s,t,e)=>{let{placement:i="bottom",strategy:n="absolute",middleware:o=[],platform:r}=e,a=r.detectOverflow?r:{...r,detectOverflow:na},l=await(r.isRTL==null?void 0:r.isRTL(t)),h=await r.getElementRects({reference:s,floating:t,strategy:n}),{x:c,y:u}=sa(h,i,l),d=i,m=0,p={};for(let g=0;g<o.length;g++){let w=o[g];if(!w)continue;let{name:v,fn:x}=w,{x:M,y:C,data:k,reset:z}=await x({x:c,y:u,initialPlacement:i,placement:d,strategy:n,middlewareData:p,rects:h,platform:a,elements:{reference:s,floating:t}});c=M??c,u=C??u,p[v]={...p[v],...k},z&&m<Ch&&(m++,typeof z=="object"&&(z.placement&&(d=z.placement),z.rects&&(h=z.rects===!0?await r.getElementRects({reference:s,floating:t,strategy:n}):z.rects),{x:c,y:u}=sa(h,d,l)),g=-1)}return{x:c,y:u,placement:d,strategy:n,middlewareData:p}},ra=s=>({name:"arrow",options:s,async fn(t){let{x:e,y:i,placement:n,rects:o,platform:r,elements:a,middlewareData:l}=t,{element:h,padding:c=0}=Gt(s,t)||{};if(h==null)return{};let u=Qs(c),d={x:e,y:i},m=Ai(n),p=ki(m),g=await r.getDimensions(h),w=m==="y",v=w?"top":"left",x=w?"bottom":"right",M=w?"clientHeight":"clientWidth",C=o.reference[p]+o.reference[m]-d[m]-o.floating[p],k=d[m]-o.reference[m],z=await(r.getOffsetParent==null?void 0:r.getOffsetParent(h)),E=z?z[M]:0;(!E||!await(r.isElement==null?void 0:r.isElement(z)))&&(E=a.floating[M]||o.floating[p]);let _=C/2-k/2,b=E/2-g[p]/2-1,L=gt(u[v],b),T=gt(u[x],b),$=E-g[p]-T,q=E/2-g[p]/2+_,D=Hs(L,q,$),K=!l.arrow&&Yt(n)!=null&&q!==D&&o.reference[p]/2-(q<L?L:T)-g[p]/2<0,j=K?q<L?q-L:q-$:0;return{[m]:d[m]+j,data:{[m]:D,centerOffset:q-D-j,...K&&{alignmentOffset:j}},reset:K}}});var aa=function(s){return s===void 0&&(s={}),{name:"flip",options:s,async fn(t){var e,i;let{placement:n,middlewareData:o,rects:r,initialPlacement:a,platform:l,elements:h}=t,{mainAxis:c=!0,crossAxis:u=!0,fallbackPlacements:d,fallbackStrategy:m="bestFit",fallbackAxisSideDirection:p="none",flipAlignment:g=!0,...w}=Gt(s,t);if((e=o.arrow)!=null&&e.alignmentOffset)return{};let v=Ft(n),x=wt(a),M=Ft(a)===a,C=await(l.isRTL==null?void 0:l.isRTL(h.floating)),k=d||(M||!g?[Ve(a)]:ea(a)),z=p!=="none";!d&&z&&k.push(...ia(a,g,p,C));let E=[a,...k],_=await l.detectOverflow(t,w),b=[],L=((i=o.flip)==null?void 0:i.overflows)||[];if(c&&b.push(_[v]),u){let D=ta(n,r,C);b.push(_[D[0]],_[D[1]])}if(L=[...L,{placement:n,overflows:b}],!b.every(D=>D<=0)){var T,$;let D=(((T=o.flip)==null?void 0:T.index)||0)+1,K=E[D];if(K&&(!(u==="alignment"?x!==wt(K):!1)||L.every(W=>wt(W.placement)===x?W.overflows[0]>0:!0)))return{data:{index:D,overflows:L},reset:{placement:K}};let j=($=L.filter(V=>V.overflows[0]<=0).sort((V,W)=>V.overflows[1]-W.overflows[1])[0])==null?void 0:$.placement;if(!j)switch(m){case"bestFit":{var q;let V=(q=L.filter(W=>{if(z){let nt=wt(W.placement);return nt===x||nt==="y"}return!0}).map(W=>[W.placement,W.overflows.filter(nt=>nt>0).reduce((nt,Ae)=>nt+Ae,0)]).sort((W,nt)=>W[1]-nt[1])[0])==null?void 0:q[0];V&&(j=V);break}case"initialPlacement":j=a;break}if(n!==j)return{reset:{placement:j}}}return{}}}};var Sh=new Set(["left","top"]);async function Mh(s,t){let{placement:e,platform:i,elements:n}=s,o=await(i.isRTL==null?void 0:i.isRTL(n.floating)),r=Ft(e),a=Yt(e),l=wt(e)==="y",h=Sh.has(r)?-1:1,c=o&&l?-1:1,u=Gt(t,s),{mainAxis:d,crossAxis:m,alignmentAxis:p}=typeof u=="number"?{mainAxis:u,crossAxis:0,alignmentAxis:null}:{mainAxis:u.mainAxis||0,crossAxis:u.crossAxis||0,alignmentAxis:u.alignmentAxis};return a&&typeof p=="number"&&(m=a==="end"?p*-1:p),l?{x:m*c,y:d*h}:{x:d*h,y:m*c}}var la=function(s){return s===void 0&&(s=0),{name:"offset",options:s,async fn(t){var e,i;let{x:n,y:o,placement:r,middlewareData:a}=t,l=await Mh(t,s);return r===((e=a.offset)==null?void 0:e.placement)&&(i=a.arrow)!=null&&i.alignmentOffset?{}:{x:n+l.x,y:o+l.y,data:{...l,placement:r}}}}},ha=function(s){return s===void 0&&(s={}),{name:"shift",options:s,async fn(t){let{x:e,y:i,placement:n,platform:o}=t,{mainAxis:r=!0,crossAxis:a=!1,limiter:l={fn:x=>{let{x:M,y:C}=x;return{x:M,y:C}}},...h}=Gt(s,t),c={x:e,y:i},u=await o.detectOverflow(t,h),d=wt(n),m=Us(d),p=c[m],g=c[d],w=(x,M)=>Hs(M+u[x==="y"?"top":"left"],M,M-u[x==="y"?"bottom":"right"]);r&&(p=w(m,p)),a&&(g=w(d,g));let v=l.fn({...t,[m]:p,[d]:g});return{...v,data:{x:v.x-e,y:v.y-i,enabled:{[m]:r,[d]:a}}}}}};var ca=function(s){return s===void 0&&(s={}),{name:"size",options:s,async fn(t){let{placement:e,rects:i,platform:n,elements:o}=t,{apply:r=()=>{},...a}=Gt(s,t),l=await n.detectOverflow(t,a),h=Ft(e),c=Yt(e),u=wt(e)==="y",{width:d,height:m}=i.floating,p,g;h==="top"||h==="bottom"?(p=h,g=c===(await(n.isRTL==null?void 0:n.isRTL(o.floating))?"start":"end")?"left":"right"):(g=h,p=c==="end"?"top":"bottom");let w=m-l.top-l.bottom,v=d-l.left-l.right,x=gt(m-l[p],w),M=gt(d-l[g],v),C=t.middlewareData.shift,k=!C,z=x,E=M;C!=null&&C.enabled.x&&(E=v),C!=null&&C.enabled.y&&(z=w),k&&!c&&(u?E=d-2*dt(l.left,l.right):z=m-2*dt(l.top,l.bottom)),await r({...t,availableWidth:E,availableHeight:z});let _=await n.getDimensions(o.floating);return d!==_.width||m!==_.height?{reset:{rects:!0}}:{}}}};function Ri(){return typeof window<"u"}function Jt(s){return da(s)?(s.nodeName||"").toLowerCase():"#document"}function Z(s){var t;return(s==null||(t=s.ownerDocument)==null?void 0:t.defaultView)||window}function bt(s){var t;return(t=(da(s)?s.ownerDocument:s.document)||window.document)==null?void 0:t.documentElement}function da(s){return Ri()?s instanceof Node||s instanceof Z(s).Node:!1}function mt(s){return Ri()?s instanceof Element||s instanceof Z(s).Element:!1}function zt(s){return Ri()?s instanceof HTMLElement||s instanceof Z(s).HTMLElement:!1}function ua(s){return!Ri()||typeof ShadowRoot>"u"?!1:s instanceof ShadowRoot||s instanceof Z(s).ShadowRoot}function Ue(s){let{overflow:t,overflowX:e,overflowY:i,display:n}=pt(s);return/auto|scroll|overlay|hidden|clip/.test(t+i+e)&&n!=="inline"&&n!=="contents"}function ma(s){return/^(table|td|th)$/.test(Jt(s))}function Qe(s){try{if(s.matches(":popover-open"))return!0}catch{}try{return s.matches(":modal")}catch{return!1}}var _h=/transform|translate|scale|rotate|perspective|filter/,Lh=/paint|layout|strict|content/,Zt=s=>!!s&&s!=="none",Ks;function me(s){let t=mt(s)?pt(s):s;return Zt(t.transform)||Zt(t.translate)||Zt(t.scale)||Zt(t.rotate)||Zt(t.perspective)||!Ti()&&(Zt(t.backdropFilter)||Zt(t.filter))||_h.test(t.willChange||"")||Lh.test(t.contain||"")}function pa(s){let t=It(s);for(;zt(t)&&!pe(t);){if(me(t))return t;if(Qe(t))return null;t=It(t)}return null}function Ti(){return Ks==null&&(Ks=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Ks}function pe(s){return/^(html|body|#document)$/.test(Jt(s))}function pt(s){return Z(s).getComputedStyle(s)}function Ke(s){return mt(s)?{scrollLeft:s.scrollLeft,scrollTop:s.scrollTop}:{scrollLeft:s.scrollX,scrollTop:s.scrollY}}function It(s){if(Jt(s)==="html")return s;let t=s.assignedSlot||s.parentNode||ua(s)&&s.host||bt(s);return ua(t)?t.host:t}function fa(s){let t=It(s);return pe(t)?(s.ownerDocument||s).body:zt(t)&&Ue(t)?t:fa(t)}function Lt(s,t,e){var i;t===void 0&&(t=[]),e===void 0&&(e=!0);let n=fa(s),o=n===((i=s.ownerDocument)==null?void 0:i.body),r=Z(n);if(o){let a=Pi(r);return t.concat(r,r.visualViewport||[],Ue(n)?n:[],a&&e?Lt(a):[])}else return t.concat(n,Lt(n,[],e))}function Pi(s){return s.parent&&Object.getPrototypeOf(s.parent)?s.frameElement:null}function wa(s){let t=pt(s),e=parseFloat(t.width)||0,i=parseFloat(t.height)||0,n=zt(s),o=n?s.offsetWidth:e,r=n?s.offsetHeight:i,a=We(e)!==o||We(i)!==r;return a&&(e=o,i=r),{width:e,height:i,$:a}}function Gs(s){return mt(s)?s:s.contextElement}function fe(s){let t=Gs(s);if(!zt(t))return vt(1);let e=t.getBoundingClientRect(),{width:i,height:n,$:o}=wa(t),r=(o?We(e.width):e.width)/i,a=(o?We(e.height):e.height)/n;return(!r||!Number.isFinite(r))&&(r=1),(!a||!Number.isFinite(a))&&(a=1),{x:r,y:a}}var zh=vt(0);function ba(s){let t=Z(s);return!Ti()||!t.visualViewport?zh:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function Eh(s,t,e){return t===void 0&&(t=!1),!!e&&t&&e===Z(s)}function te(s,t,e,i){t===void 0&&(t=!1),e===void 0&&(e=!1);let n=s.getBoundingClientRect(),o=Gs(s),r=vt(1);t&&(i?mt(i)&&(r=fe(i)):r=fe(s));let a=Eh(o,e,i)?ba(o):vt(0),l=(n.left+a.x)/r.x,h=(n.top+a.y)/r.y,c=n.width/r.x,u=n.height/r.y;if(o&&i){let d=Z(o),m=mt(i)?Z(i):i,p=d,g=Pi(p);for(;g&&m!==p;){let w=fe(g),v=g.getBoundingClientRect(),x=pt(g),M=v.left+(g.clientLeft+parseFloat(x.paddingLeft))*w.x,C=v.top+(g.clientTop+parseFloat(x.paddingTop))*w.y;l*=w.x,h*=w.y,c*=w.x,u*=w.y,l+=M,h+=C,p=Z(g),g=Pi(p)}}return Xt({width:c,height:u,x:l,y:h})}function $i(s,t){let e=Ke(s).scrollLeft;return t?t.left+e:te(bt(s)).left+e}function ya(s,t){let e=s.getBoundingClientRect(),i=e.left+t.scrollLeft-$i(s,e),n=e.top+t.scrollTop;return{x:i,y:n}}function kh(s){let{elements:t,rect:e,offsetParent:i,strategy:n}=s,o=n==="fixed",r=bt(i),a=t?Qe(t.floating):!1;if(i===r||a&&o)return e;let l={scrollLeft:0,scrollTop:0},h=vt(1),c=vt(0),u=zt(i);if((u||!o)&&((Jt(i)!=="body"||Ue(r))&&(l=Ke(i)),u)){let m=te(i);h=fe(i),c.x=m.x+i.clientLeft,c.y=m.y+i.clientTop}let d=r&&!u&&!o?ya(r,l):vt(0);return{width:e.width*h.x,height:e.height*h.y,x:e.x*h.x-l.scrollLeft*h.x+c.x+d.x,y:e.y*h.y-l.scrollTop*h.y+c.y+d.y}}function Ah(s){return s.getClientRects?Array.from(s.getClientRects()):[]}function Rh(s){let t=Ke(s),e=s.ownerDocument.body,i=dt(s.scrollWidth,s.clientWidth,e.scrollWidth,e.clientWidth),n=dt(s.scrollHeight,s.clientHeight,e.scrollHeight,e.clientHeight),o=-t.scrollLeft+$i(s),r=-t.scrollTop;return pt(e).direction==="rtl"&&(o+=dt(s.clientWidth,e.clientWidth)-i),{width:i,height:n,x:o,y:r}}var Th=25;function Ph(s,t,e){e===void 0&&(e="viewport");let i=e==="layoutViewport",n=Z(s),o=bt(s),r=n.visualViewport,a=o.clientWidth,l=o.clientHeight,h=0,c=0;if(r){let d=!Ti()||t==="fixed";i?d||(h=-r.offsetLeft,c=-r.offsetTop):(a=r.width,l=r.height,d&&(h=r.offsetLeft,c=r.offsetTop))}if($i(o)<=0){let d=o.ownerDocument,m=d.body,p=getComputedStyle(m),g=d.compatMode==="CSS1Compat"&&parseFloat(p.marginLeft)+parseFloat(p.marginRight)||0,w=Math.abs(o.clientWidth-m.clientWidth-g),v=getComputedStyle(o).scrollbarGutter==="stable both-edges"?w/2:w;v<=Th&&(a-=v)}return{width:a,height:l,x:h,y:c}}function $h(s,t){let e=te(s,!0,t==="fixed"),i=e.top+s.clientTop,n=e.left+s.clientLeft,o=fe(s),r=s.clientWidth*o.x,a=s.clientHeight*o.y,l=n*o.x,h=i*o.y;return{width:r,height:a,x:l,y:h}}function ga(s,t,e){let i;if(t==="viewport"||t==="layoutViewport")i=Ph(s,e,t);else if(t==="document")i=Rh(bt(s));else if(mt(t))i=$h(t,e);else{let n=ba(s);i={x:t.x-n.x,y:t.y-n.y,width:t.width,height:t.height}}return Xt(i)}function Fh(s,t){let e=t.get(s);if(e)return e;let i=Lt(s,[],!1).filter(a=>mt(a)&&Jt(a)!=="body"),n=null,o=pt(s).position==="fixed",r=o?It(s):s;for(;mt(r)&&!pe(r);){let a=pt(r),l=me(r),h=n?n.position:o?"fixed":"";!l&&(h==="fixed"||h==="absolute"&&a.position==="static")?i=i.filter(u=>u!==r):n=a,r=It(r)}return t.set(s,i),i}function Ih(s){let{element:t,boundary:e,rootBoundary:i,strategy:n}=s,r=[...e==="clippingAncestors"?Qe(t)?[]:Fh(t,this._c):[].concat(e),i],a=ga(t,r[0],n),l=a.top,h=a.right,c=a.bottom,u=a.left;for(let d=1;d<r.length;d++){let m=ga(t,r[d],n);l=dt(m.top,l),h=gt(m.right,h),c=gt(m.bottom,c),u=dt(m.left,u)}return{width:h-u,height:c-l,x:u,y:l}}function Oh(s){let{width:t,height:e}=wa(s);return{width:t,height:e}}function Nh(s,t,e){let i=zt(t),n=bt(t),o=e==="fixed",r=te(s,!0,o,t),a={scrollLeft:0,scrollTop:0},l=vt(0);if((i||!o)&&((Jt(t)!=="body"||Ue(n))&&(a=Ke(t)),i)){let d=te(t,!0,o,t);l.x=d.x+t.clientLeft,l.y=d.y+t.clientTop}!i&&n&&(l.x=$i(n));let h=n&&!i&&!o?ya(n,a):vt(0),c=r.left+a.scrollLeft-l.x-h.x,u=r.top+a.scrollTop-l.y-h.y;return{x:c,y:u,width:r.width,height:r.height}}function js(s){return pt(s).position==="static"}function va(s,t){if(!zt(s)||pt(s).position==="fixed")return null;if(t)return t(s);let e=s.offsetParent;return bt(s)===e&&(e=e.ownerDocument.body),e}function xa(s,t){let e=Z(s);if(Qe(s))return e;if(!zt(s)){let n=It(s);for(;n&&!pe(n);){if(mt(n)&&!js(n))return n;n=It(n)}return e}let i=va(s,t);for(;i&&ma(i)&&js(i);)i=va(i,t);return i&&pe(i)&&js(i)&&!me(i)?e:i||pa(s)||e}var Bh=async function(s){let t=this.getOffsetParent||xa,e=this.getDimensions,i=await e(s.floating);return{reference:Nh(s.reference,await t(s.floating),s.strategy),floating:{x:0,y:0,width:i.width,height:i.height}}};function qh(s){return pt(s).direction==="rtl"}var je={convertOffsetParentRelativeRectToViewportRelativeRect:kh,getDocumentElement:bt,getClippingRect:Ih,getOffsetParent:xa,getElementRects:Bh,getClientRects:Ah,getDimensions:Oh,getScale:fe,isElement:mt,isRTL:qh};function Ca(s,t){return s.x===t.x&&s.y===t.y&&s.width===t.width&&s.height===t.height}function Dh(s,t,e){let i=null,n,o=bt(s);function r(){var c;clearTimeout(n),(c=i)==null||c.disconnect(),i=null}function a(c,u){c===void 0&&(c=!1),u===void 0&&(u=1),r();let d=s.getBoundingClientRect(),{left:m,top:p,width:g,height:w}=d;if(c||t(),!g||!w)return;let v=He(p),x=He(o.clientWidth-(m+g)),M=He(o.clientHeight-(p+w)),C=He(m),z={rootMargin:-v+"px "+-x+"px "+-M+"px "+-C+"px",threshold:dt(0,gt(1,u))||1},E=!0;function _(b){let L=b[0].intersectionRatio;if(!Ca(d,s.getBoundingClientRect()))return a();if(L!==u){if(!E)return a();L?a(!1,L):n=setTimeout(()=>{a(!1,1e-7)},1e3)}E=!1}try{i=new IntersectionObserver(_,{...z,root:o.ownerDocument})}catch{i=new IntersectionObserver(_,z)}i.observe(s)}let l=Z(s),h=()=>a(e);return l.addEventListener("resize",h),a(!0),()=>{l.removeEventListener("resize",h),r()}}function Sa(s,t,e,i){i===void 0&&(i={});let{ancestorScroll:n=!0,ancestorResize:o=!0,elementResize:r=typeof ResizeObserver=="function",layoutShift:a=typeof IntersectionObserver=="function",animationFrame:l=!1}=i,h=Gs(s),c=n||o?[...h?Lt(h):[],...t?Lt(t):[]]:[];c.forEach(v=>{n&&v.addEventListener("scroll",e),o&&v.addEventListener("resize",e)});let u=h&&a?Dh(h,e,o):null,d=-1,m=null;r&&(m=new ResizeObserver(v=>{let[x]=v;x&&x.target===h&&m&&t&&(m.unobserve(t),cancelAnimationFrame(d),d=requestAnimationFrame(()=>{var M;(M=m)==null||M.observe(t)})),e()}),h&&!l&&m.observe(h),t&&m.observe(t));let p,g=l?te(s):null;l&&w();function w(){let v=te(s);g&&!Ca(g,v)&&e(),g=v,p=requestAnimationFrame(w)}return e(),()=>{var v;c.forEach(x=>{n&&x.removeEventListener("scroll",e),o&&x.removeEventListener("resize",e)}),u?.(),(v=m)==null||v.disconnect(),m=null,l&&cancelAnimationFrame(p)}}var Ma=la;var _a=ha,La=aa,Ys=ca;var za=ra;var Ea=(s,t,e)=>{let i=new Map,n=e??{},o={...je,...n.platform,_c:i};return oa(s,t,{...n,platform:o})};function ka(s){return Vh(s)}function Xs(s){return s.assignedSlot?s.assignedSlot:s.parentNode instanceof ShadowRoot?s.parentNode.host:s.parentNode}function Vh(s){for(let t=s;t;t=Xs(t))if(t instanceof Element&&getComputedStyle(t).display==="none")return null;for(let t=Xs(s);t;t=Xs(t)){if(!(t instanceof Element))continue;let e=getComputedStyle(t);if(e.display!=="contents"&&(e.position!=="static"||me(e)||t.tagName==="BODY"))return t}return null}function Aa(s){return s!==null&&typeof s=="object"&&"getBoundingClientRect"in s&&("contextElement"in s?s instanceof Element:!0)}var Wh=!!globalThis?.HTMLElement?.prototype.hasOwnProperty("popover"),I=class extends H{constructor(){super(...arguments),this.localize=new rt(this),this.SUPPORTS_POPOVER=!1,this.active=!1,this.placement="top",this.boundary="viewport",this.distance=0,this.skidding=0,this.arrow=!1,this.arrowPlacement="anchor",this.arrowPadding=10,this.flip=!1,this.flipFallbackPlacements="",this.flipFallbackStrategy="best-fit",this.flipPadding=0,this.shift=!1,this.shiftPadding=0,this.autoSizePadding=0,this.hoverBridge=!1,this.updateHoverBridge=()=>{if(this.hoverBridge&&this.anchorEl&&this.popup){let s=this.anchorEl.getBoundingClientRect(),t=this.popup.getBoundingClientRect(),e=this.placement.includes("top")||this.placement.includes("bottom"),i=0,n=0,o=0,r=0,a=0,l=0,h=0,c=0;e?s.top<t.top?(i=s.left,n=s.bottom,o=s.right,r=s.bottom,a=t.left,l=t.top,h=t.right,c=t.top):(i=t.left,n=t.bottom,o=t.right,r=t.bottom,a=s.left,l=s.top,h=s.right,c=s.top):s.left<t.left?(i=s.right,n=s.top,o=t.left,r=t.top,a=s.right,l=s.bottom,h=t.left,c=t.bottom):(i=t.right,n=t.top,o=s.left,r=s.top,a=t.right,l=t.bottom,h=s.left,c=s.bottom),this.style.setProperty("--hover-bridge-top-left-x",`${i}px`),this.style.setProperty("--hover-bridge-top-left-y",`${n}px`),this.style.setProperty("--hover-bridge-top-right-x",`${o}px`),this.style.setProperty("--hover-bridge-top-right-y",`${r}px`),this.style.setProperty("--hover-bridge-bottom-left-x",`${a}px`),this.style.setProperty("--hover-bridge-bottom-left-y",`${l}px`),this.style.setProperty("--hover-bridge-bottom-right-x",`${h}px`),this.style.setProperty("--hover-bridge-bottom-right-y",`${c}px`)}}}async connectedCallback(){super.connectedCallback(),await this.updateComplete,this.SUPPORTS_POPOVER=Wh,this.start()}disconnectedCallback(){super.disconnectedCallback(),this.stop()}async updated(s){super.updated(s),s.has("active")&&(this.active?this.start():this.stop()),s.has("anchor")&&this.handleAnchorChange(),this.active&&(await this.updateComplete,this.reposition())}async handleAnchorChange(){if(await this.stop(),this.anchor&&typeof this.anchor=="string"){let s=this.getRootNode();this.anchorEl=s.getElementById(this.anchor)}else this.anchor instanceof Element||Aa(this.anchor)?this.anchorEl=this.anchor:this.anchorEl=this.querySelector('[slot="anchor"]');this.anchorEl instanceof HTMLSlotElement&&(this.anchorEl=this.anchorEl.assignedElements({flatten:!0})[0]),this.anchorEl&&this.start()}start(){if(!this.anchorEl||!this.active||!this.isConnected)return;this.cleanup?.(),this.cleanup=void 0,this.popup?.showPopover?.();let s=Sa(this.anchorEl,this.popup,()=>{this.reposition()});if(!this.active||!this.isConnected){s();return}this.cleanup=s}async stop(){return new Promise(s=>{this.popup?.hidePopover?.(),this.cleanup?(this.cleanup(),this.cleanup=void 0,this.removeAttribute("data-current-placement"),this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height"),requestAnimationFrame(()=>s())):s()})}reposition(){if(!this.active||!this.anchorEl||!this.popup)return;let s=[Ma({mainAxis:this.distance,crossAxis:this.skidding})];this.sync?s.push(Ys({apply:({rects:i})=>{let n=this.sync==="width"||this.sync==="both",o=this.sync==="height"||this.sync==="both";this.popup.style.width=n?`${i.reference.width}px`:"",this.popup.style.height=o?`${i.reference.height}px`:""}})):(this.popup.style.width="",this.popup.style.height="");let t;this.SUPPORTS_POPOVER&&!Aa(this.anchor)&&this.boundary==="scroll"&&(t=Lt(this.anchorEl).filter(i=>i instanceof Element)),this.flip&&s.push(La({boundary:this.flipBoundary||t,fallbackPlacements:this.flipFallbackPlacements,fallbackStrategy:this.flipFallbackStrategy==="best-fit"?"bestFit":"initialPlacement",padding:this.flipPadding})),this.shift&&s.push(_a({boundary:this.shiftBoundary||t,padding:this.shiftPadding})),this.autoSize?s.push(Ys({boundary:this.autoSizeBoundary||t,padding:this.autoSizePadding,apply:({availableWidth:i,availableHeight:n})=>{this.autoSize==="vertical"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-height",`${n}px`):this.style.removeProperty("--auto-size-available-height"),this.autoSize==="horizontal"||this.autoSize==="both"?this.style.setProperty("--auto-size-available-width",`${i}px`):this.style.removeProperty("--auto-size-available-width")}})):(this.style.removeProperty("--auto-size-available-width"),this.style.removeProperty("--auto-size-available-height")),this.arrow&&s.push(za({element:this.arrowEl,padding:this.arrowPadding}));let e=this.SUPPORTS_POPOVER?i=>je.getOffsetParent(i,ka):je.getOffsetParent;Ea(this.anchorEl,this.popup,{placement:this.placement,middleware:s,strategy:this.SUPPORTS_POPOVER?"absolute":"fixed",platform:{...je,getOffsetParent:e}}).then(({x:i,y:n,middlewareData:o,placement:r})=>{let a=this.localize.dir()==="rtl",l={top:"bottom",right:"left",bottom:"top",left:"right"}[r.split("-")[0]];if(this.setAttribute("data-current-placement",r),Object.assign(this.popup.style,{left:`${i}px`,top:`${n}px`}),this.arrow){let h=o.arrow.x,c=o.arrow.y,u="",d="",m="",p="";if(this.arrowPlacement==="start"){let g=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";u=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"",d=a?g:"",p=a?"":g}else if(this.arrowPlacement==="end"){let g=typeof h=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:"";d=a?"":g,p=a?g:"",m=typeof c=="number"?`calc(${this.arrowPadding}px - var(--arrow-padding-offset))`:""}else this.arrowPlacement==="center"?(p=typeof h=="number"?"calc(50% - var(--arrow-size-diagonal))":"",u=typeof c=="number"?"calc(50% - var(--arrow-size-diagonal))":""):(p=typeof h=="number"?`${h}px`:"",u=typeof c=="number"?`${c}px`:"");Object.assign(this.arrowEl.style,{top:u,right:d,bottom:m,left:p,[l]:"calc(var(--arrow-base-offset) - var(--arrow-size-diagonal))"})}}),requestAnimationFrame(()=>this.updateHoverBridge()),this.dispatchEvent(new Yr)}render(){return F`
      <slot name="anchor" @slotchange=${this.handleAnchorChange}></slot>

      <span
        part="hover-bridge"
        class=${et({"popup-hover-bridge":!0,"popup-hover-bridge-visible":this.hoverBridge&&this.active})}
      ></span>

      <div
        popover="manual"
        part="popup"
        class=${et({popup:!0,"popup-active":this.active,"popup-fixed":!this.SUPPORTS_POPOVER,"popup-has-arrow":this.arrow})}
      >
        <slot></slot>
        ${this.arrow?F`<div part="arrow" class="arrow" role="presentation"></div>`:""}
      </div>
    `}};I.css=Xr;f([J(".popup")],I.prototype,"popup",2);f([J(".arrow")],I.prototype,"arrowEl",2);f([y({attribute:!1,type:Boolean})],I.prototype,"SUPPORTS_POPOVER",2);f([y()],I.prototype,"anchor",2);f([y({type:Boolean,reflect:!0})],I.prototype,"active",2);f([y({reflect:!0})],I.prototype,"placement",2);f([y()],I.prototype,"boundary",2);f([y({type:Number})],I.prototype,"distance",2);f([y({type:Number})],I.prototype,"skidding",2);f([y({type:Boolean})],I.prototype,"arrow",2);f([y({attribute:"arrow-placement"})],I.prototype,"arrowPlacement",2);f([y({attribute:"arrow-padding",type:Number})],I.prototype,"arrowPadding",2);f([y({type:Boolean})],I.prototype,"flip",2);f([y({attribute:"flip-fallback-placements",converter:{fromAttribute:s=>s.split(" ").map(t=>t.trim()).filter(t=>t!==""),toAttribute:s=>s.join(" ")}})],I.prototype,"flipFallbackPlacements",2);f([y({attribute:"flip-fallback-strategy"})],I.prototype,"flipFallbackStrategy",2);f([y({type:Object})],I.prototype,"flipBoundary",2);f([y({attribute:"flip-padding",type:Number})],I.prototype,"flipPadding",2);f([y({type:Boolean})],I.prototype,"shift",2);f([y({type:Object})],I.prototype,"shiftBoundary",2);f([y({attribute:"shift-padding",type:Number})],I.prototype,"shiftPadding",2);f([y({attribute:"auto-size"})],I.prototype,"autoSize",2);f([y()],I.prototype,"sync",2);f([y({type:Object})],I.prototype,"autoSizeBoundary",2);f([y({attribute:"auto-size-padding",type:Number})],I.prototype,"autoSizePadding",2);f([y({attribute:"hover-bridge",type:Boolean})],I.prototype,"hoverBridge",2);I=f([U("wa-popup")],I);function P(s){var t=s.width,e=s.height;if(t<0)throw new Error("Negative width is not allowed for Size");if(e<0)throw new Error("Negative height is not allowed for Size");return{width:t,height:e}}function yt(s,t){return s.width===t.width&&s.height===t.height}var Hh=(function(){function s(t){var e=this;this._resolutionListener=function(){return e._onResolutionChanged()},this._resolutionMediaQueryList=null,this._observers=[],this._window=t,this._installResolutionListener()}return s.prototype.dispose=function(){this._uninstallResolutionListener(),this._window=null},Object.defineProperty(s.prototype,"value",{get:function(){return this._window.devicePixelRatio},enumerable:!1,configurable:!0}),s.prototype.subscribe=function(t){var e=this,i={next:t};return this._observers.push(i),{unsubscribe:function(){e._observers=e._observers.filter(function(n){return n!==i})}}},s.prototype._installResolutionListener=function(){if(this._resolutionMediaQueryList!==null)throw new Error("Resolution listener is already installed");var t=this._window.devicePixelRatio;this._resolutionMediaQueryList=this._window.matchMedia("all and (resolution: ".concat(t,"dppx)")),this._resolutionMediaQueryList.addListener(this._resolutionListener)},s.prototype._uninstallResolutionListener=function(){this._resolutionMediaQueryList!==null&&(this._resolutionMediaQueryList.removeListener(this._resolutionListener),this._resolutionMediaQueryList=null)},s.prototype._reinstallResolutionListener=function(){this._uninstallResolutionListener(),this._installResolutionListener()},s.prototype._onResolutionChanged=function(){var t=this;this._observers.forEach(function(e){return e.next(t._window.devicePixelRatio)}),this._reinstallResolutionListener()},s})();function Ra(s){return new Hh(s)}var Uh=(function(){function s(t,e,i){var n;this._canvasElement=null,this._bitmapSizeChangedListeners=[],this._suggestedBitmapSize=null,this._suggestedBitmapSizeChangedListeners=[],this._devicePixelRatioObservable=null,this._canvasElementResizeObserver=null,this._canvasElement=t,this._canvasElementClientSize=P({width:this._canvasElement.clientWidth,height:this._canvasElement.clientHeight}),this._transformBitmapSize=e??(function(o){return o}),this._allowResizeObserver=(n=i?.allowResizeObserver)!==null&&n!==void 0?n:!0,this._chooseAndInitObserver()}return s.prototype.dispose=function(){var t,e;if(this._canvasElement===null)throw new Error("Object is disposed");(t=this._canvasElementResizeObserver)===null||t===void 0||t.disconnect(),this._canvasElementResizeObserver=null,(e=this._devicePixelRatioObservable)===null||e===void 0||e.dispose(),this._devicePixelRatioObservable=null,this._suggestedBitmapSizeChangedListeners.length=0,this._bitmapSizeChangedListeners.length=0,this._canvasElement=null},Object.defineProperty(s.prototype,"canvasElement",{get:function(){if(this._canvasElement===null)throw new Error("Object is disposed");return this._canvasElement},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"canvasElementClientSize",{get:function(){return this._canvasElementClientSize},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"bitmapSize",{get:function(){return P({width:this.canvasElement.width,height:this.canvasElement.height})},enumerable:!1,configurable:!0}),s.prototype.resizeCanvasElement=function(t){this._canvasElementClientSize=P(t),this.canvasElement.style.width="".concat(this._canvasElementClientSize.width,"px"),this.canvasElement.style.height="".concat(this._canvasElementClientSize.height,"px"),this._invalidateBitmapSize()},s.prototype.subscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeBitmapSizeChanged=function(t){this._bitmapSizeChangedListeners=this._bitmapSizeChangedListeners.filter(function(e){return e!==t})},Object.defineProperty(s.prototype,"suggestedBitmapSize",{get:function(){return this._suggestedBitmapSize},enumerable:!1,configurable:!0}),s.prototype.subscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners.push(t)},s.prototype.unsubscribeSuggestedBitmapSizeChanged=function(t){this._suggestedBitmapSizeChangedListeners=this._suggestedBitmapSizeChangedListeners.filter(function(e){return e!==t})},s.prototype.applySuggestedBitmapSize=function(){if(this._suggestedBitmapSize!==null){var t=this._suggestedBitmapSize;this._suggestedBitmapSize=null,this._resizeBitmap(t),this._emitSuggestedBitmapSizeChanged(t,this._suggestedBitmapSize)}},s.prototype._resizeBitmap=function(t){var e=this.bitmapSize;yt(e,t)||(this.canvasElement.width=t.width,this.canvasElement.height=t.height,this._emitBitmapSizeChanged(e,t))},s.prototype._emitBitmapSizeChanged=function(t,e){var i=this;this._bitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._suggestNewBitmapSize=function(t){var e=this._suggestedBitmapSize,i=P(this._transformBitmapSize(t,this._canvasElementClientSize)),n=yt(this.bitmapSize,i)?null:i;e===null&&n===null||e!==null&&n!==null&&yt(e,n)||(this._suggestedBitmapSize=n,this._emitSuggestedBitmapSizeChanged(e,n))},s.prototype._emitSuggestedBitmapSizeChanged=function(t,e){var i=this;this._suggestedBitmapSizeChangedListeners.forEach(function(n){return n.call(i,t,e)})},s.prototype._chooseAndInitObserver=function(){var t=this;if(!this._allowResizeObserver){this._initDevicePixelRatioObservable();return}Qh().then(function(e){return e?t._initResizeObserver():t._initDevicePixelRatioObservable()})},s.prototype._initDevicePixelRatioObservable=function(){var t=this;if(this._canvasElement!==null){var e=Ta(this._canvasElement);if(e===null)throw new Error("No window is associated with the canvas");this._devicePixelRatioObservable=Ra(e),this._devicePixelRatioObservable.subscribe(function(){return t._invalidateBitmapSize()}),this._invalidateBitmapSize()}},s.prototype._invalidateBitmapSize=function(){var t,e;if(this._canvasElement!==null){var i=Ta(this._canvasElement);if(i!==null){var n=(e=(t=this._devicePixelRatioObservable)===null||t===void 0?void 0:t.value)!==null&&e!==void 0?e:i.devicePixelRatio,o=this._canvasElement.getClientRects(),r=o[0]!==void 0?Kh(o[0],n):P({width:this._canvasElementClientSize.width*n,height:this._canvasElementClientSize.height*n});this._suggestNewBitmapSize(r)}}},s.prototype._initResizeObserver=function(){var t=this;this._canvasElement!==null&&(this._canvasElementResizeObserver=new ResizeObserver(function(e){var i=e.find(function(r){return r.target===t._canvasElement});if(!(!i||!i.devicePixelContentBoxSize||!i.devicePixelContentBoxSize[0])){var n=i.devicePixelContentBoxSize[0],o=P({width:n.inlineSize,height:n.blockSize});t._suggestNewBitmapSize(o)}}),this._canvasElementResizeObserver.observe(this._canvasElement,{box:"device-pixel-content-box"}))},s})();function Zs(s,t){if(t.type==="device-pixel-content-box")return new Uh(s,t.transform,t.options);throw new Error("Unsupported binding target")}function Ta(s){return s.ownerDocument.defaultView}function Qh(){return new Promise(function(s){var t=new ResizeObserver(function(e){s(e.every(function(i){return"devicePixelContentBoxSize"in i})),t.disconnect()});t.observe(document.body,{box:"device-pixel-content-box"})}).catch(function(){return!1})}function Kh(s,t){return P({width:Math.round(s.left*t+s.width*t)-Math.round(s.left*t),height:Math.round(s.top*t+s.height*t)-Math.round(s.top*t)})}var Pa=(function(){function s(t,e,i){if(e.width===0||e.height===0)throw new TypeError("Rendering target could only be created on a media with positive width and height");if(this._mediaSize=e,i.width===0||i.height===0)throw new TypeError("Rendering target could only be created using a bitmap with positive integer width and height");this._bitmapSize=i,this._context=t}return s.prototype.useMediaCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),this._context.scale(this._horizontalPixelRatio,this._verticalPixelRatio),t({context:this._context,mediaSize:this._mediaSize})}finally{this._context.restore()}},s.prototype.useBitmapCoordinateSpace=function(t){try{return this._context.save(),this._context.setTransform(1,0,0,1,0,0),t({context:this._context,mediaSize:this._mediaSize,bitmapSize:this._bitmapSize,horizontalPixelRatio:this._horizontalPixelRatio,verticalPixelRatio:this._verticalPixelRatio})}finally{this._context.restore()}},Object.defineProperty(s.prototype,"_horizontalPixelRatio",{get:function(){return this._bitmapSize.width/this._mediaSize.width},enumerable:!1,configurable:!0}),Object.defineProperty(s.prototype,"_verticalPixelRatio",{get:function(){return this._bitmapSize.height/this._mediaSize.height},enumerable:!1,configurable:!0}),s})();function Et(s,t){var e=s.canvasElementClientSize;if(e.width===0||e.height===0)return null;var i=s.bitmapSize;if(i.width===0||i.height===0)return null;var n=s.canvasElement.getContext("2d",t);return n===null?null:new Pa(n,e,i)}var xl={title:"",visible:!0,hitTestTolerance:3,lastValueVisible:!0,priceLineVisible:!0,priceLineSource:0,priceLineWidth:1,priceLineColor:"",priceLineStyle:2,baseLineVisible:!0,baseLineWidth:1,baseLineColor:"#B2B5BE",baseLineStyle:0,priceFormat:{type:"price",precision:2,minMove:.01}},$a,Fa;function se(s,t){let e=(function(i,n){switch(i){case 0:default:return[];case 1:return[n,n];case 2:return[2*n,2*n];case 3:return[6*n,6*n];case 4:return[n,4*n]}})(t,s.lineWidth);return s.setLineDash(e),e}function Cl(s,t,e,i){s.beginPath();let n=s.lineWidth%2?.5:0;s.moveTo(e,t+n),s.lineTo(i,t+n),s.stroke()}function Y(s,t){if(!s)throw new Error("Assertion failed"+(t?": "+t:""))}function tt(s){if(s===void 0)throw new Error("Value is undefined");return s}function S(s){if(s===null)throw new Error("Value is null");return s}function Nt(s){return S(tt(s))}(function(s){s[s.Simple=0]="Simple",s[s.WithSteps=1]="WithSteps",s[s.Curved=2]="Curved"})($a||($a={})),(function(s){s[s.Solid=0]="Solid",s[s.Dotted=1]="Dotted",s[s.Dashed=2]="Dashed",s[s.LargeDashed=3]="LargeDashed",s[s.SparseDotted=4]="SparseDotted"})(Fa||(Fa={}));var B=class{constructor(){this.t=[]}i(t,e,i){let n={h:t,l:e,o:i===!0};this.t.push(n)}_(t){let e=this.t.findIndex(i=>t===i.h);e>-1&&this.t.splice(e,1)}u(t){this.t=this.t.filter(e=>e.l!==t)}p(t,e,i){let n=[...this.t];this.t=this.t.filter(o=>!o.o),n.forEach(o=>o.h(t,e,i))}v(){return this.t.length>0}m(){this.t=[]}};function it(s,...t){for(let e of t)for(let i in e)e[i]!==void 0&&Object.prototype.hasOwnProperty.call(e,i)&&!["__proto__","constructor","prototype"].includes(i)&&(typeof e[i]!="object"||e[i]===null||s[i]===void 0||Array.isArray(e[i])?s[i]=e[i]:it(s[i],e[i]));return s}function xe(s){return typeof s=="number"&&isFinite(s)}function si(s){return typeof s=="number"&&s%1==0}function ai(s){return typeof s=="string"}function Fi(s){return typeof s=="boolean"}function kt(s){let t=s;if(!t||typeof t!="object")return t;let e,i,n;for(i in e=Array.isArray(t)?[]:{},t)Object.prototype.hasOwnProperty.call(t,i)&&(n=t[i],e[i]=n&&typeof n=="object"?kt(n):n);return e}function Ia(s){return s!==null}function fn(s){return s===null?void 0:s}var Sl="-apple-system, BlinkMacSystemFont, 'Trebuchet MS', Roboto, Ubuntu, sans-serif";function ji(s,t,e){return t===void 0&&(t=Sl),`${e=e!==void 0?`${e} `:""}${s}px ${t}`}var gn=class{constructor(t){this.M={S:1,C:5,P:NaN,k:"",T:"",R:"",D:"",I:0,V:0,B:0,A:0,L:0},this.O=t}N(){let t=this.M,e=this.F(),i=this.W();return t.P===e&&t.T===i||(t.P=e,t.T=i,t.k=ji(e,i),t.A=2.5/12*e,t.I=t.A,t.V=e/12*t.C,t.B=e/12*t.C,t.L=0),t.R=this.H(),t.D=this.U(),this.M}H(){return this.O.N().layout.textColor}U(){return this.O.$()}F(){return this.O.N().layout.fontSize}W(){return this.O.N().layout.fontFamily}};function Js(s){return s<0?0:s>255?255:Math.round(s)||0}function Oa(s){return .199*s[0]+.687*s[1]+.114*s[2]}var vn=class{constructor(t,e){this.j=new Map,this.q=t,e&&(this.j=e)}Y(t,e){if(t==="transparent")return t;let i=this.K(t),n=i[3];return`rgba(${i[0]}, ${i[1]}, ${i[2]}, ${e*n})`}Z(t){let e=this.K(t);return{G:`rgb(${e[0]}, ${e[1]}, ${e[2]})`,X:Oa(e)>160?"black":"white"}}J(t){return Oa(this.K(t))}tt(t,e,i){let[n,o,r,a]=this.K(t),[l,h,c,u]=this.K(e),d=[Js(n+i*(l-n)),Js(o+i*(h-o)),Js(r+i*(c-r)),(m=a+i*(u-a),m<=0||m>1?Math.min(Math.max(m,0),1):Math.round(1e4*m)/1e4)];var m;return`rgba(${d[0]}, ${d[1]}, ${d[2]}, ${d[3]})`}K(t){let e=this.j.get(t);if(e)return e;let i=(function(r){let a=document.createElement("div");a.style.display="none",document.body.appendChild(a),a.style.color=r;let l=window.getComputedStyle(a).color;return document.body.removeChild(a),l})(t),n=i.match(/^rgba?\s*\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d*\.?\d+))?\)$/);if(!n){if(this.q.length)for(let r of this.q){let a=r(t);if(a)return this.j.set(t,a),a}throw new Error(`Failed to parse color: ${t}`)}let o=[parseInt(n[1],10),parseInt(n[2],10),parseInt(n[3],10),n[4]?parseFloat(n[4]):1];return this.j.set(t,o),o}},wn=class{constructor(){this.it=[]}nt(t){this.it=t}st(t,e,i){this.it.forEach(n=>{n.st(t,e,i)})}},Bt=class{st(t,e,i){t.useBitmapCoordinateSpace(n=>this.et(n,e,i))}},bn=class extends Bt{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){if(this.rt===null||this.rt.lt===null)return;let n=this.rt.lt,o=this.rt,r=Math.max(1,Math.floor(e))%2/2,a=l=>{t.beginPath();for(let h=n.to-1;h>=n.from;--h){let c=o.ot[h],u=Math.round(c._t*e)+r,d=c.ut*i,m=l*i+r;t.moveTo(u,d),t.arc(u,d,m,0,2*Math.PI)}t.fill()};o.ct>0&&(t.fillStyle=o.dt,a(o.ft+o.ct)),t.fillStyle=o.vt,a(o.ft)}};function jh(){return{ot:[{_t:0,ut:0,wt:0,Mt:0}],vt:"",dt:"",ft:0,ct:0,lt:null}}var Gh={from:0,to:1},yn=class{constructor(t,e,i){this.gt=new wn,this.bt=[],this.St=[],this.xt=!0,this.O=t,this.Ct=e,this.yt=i,this.gt.nt(this.bt)}Pt(t){this.kt(),this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.gt}kt(){let t=this.yt.Dt();t.length!==this.bt.length&&(this.St=t.map(jh),this.bt=this.St.map(e=>{let i=new bn;return i.ht(e),i}),this.gt.nt(this.bt))}Rt(){let t=this.Ct.N().mode===2||!this.Ct.It(),e=this.yt.Vt(),i=this.Ct.Bt(),n=this.O.Et();this.kt(),e.forEach((o,r)=>{let a=this.St[r],l=o.At(i),h=o.Lt();!t&&l!==null&&o.It()&&h!==null?(a.vt=l.zt,a.ft=l.ft,a.ct=l.Ot,a.ot[0].Mt=l.Mt,a.ot[0].ut=o.Ft().Nt(l.Mt,h.Wt),a.dt=l.Ht??this.O.Ut(a.ot[0].ut/o.Ft().$t()),a.ot[0].wt=i,a.ot[0]._t=n.jt(i),a.lt=Gh):a.lt=null})}},xn=class extends Bt{constructor(t){super(),this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;let o=this.qt.Yt.It,r=this.qt.Kt.It;if(!o&&!r)return;let a=Math.round(this.qt._t*i),l=Math.round(this.qt.ut*n);t.lineCap="butt",o&&a>=0&&(t.lineWidth=Math.floor(this.qt.Yt.ct*i),t.strokeStyle=this.qt.Yt.R,t.fillStyle=this.qt.Yt.R,se(t,this.qt.Yt.Zt),(function(h,c,u,d){h.beginPath();let m=h.lineWidth%2?.5:0;h.moveTo(c+m,u),h.lineTo(c+m,d),h.stroke()})(t,a,0,e.height)),r&&l>=0&&(t.lineWidth=Math.floor(this.qt.Kt.ct*n),t.strokeStyle=this.qt.Kt.R,t.fillStyle=this.qt.Kt.R,se(t,this.qt.Kt.Zt),Cl(t,l,0,e.width))}},Cn=class{constructor(t,e){this.xt=!0,this.Gt={Yt:{ct:1,Zt:0,R:"",It:!1},Kt:{ct:1,Zt:0,R:"",It:!1},_t:0,ut:0},this.Xt=new xn(this.Gt),this.Jt=t,this.yt=e}Pt(){this.xt=!0}Tt(t){return this.xt&&(this.Rt(),this.xt=!1),this.Xt}Rt(){let t=this.Jt.It(),e=this.yt.Qt().N().crosshair,i=this.Gt;if(e.mode===2)return i.Kt.It=!1,void(i.Yt.It=!1);i.Kt.It=t&&this.Jt.ti(this.yt),i.Yt.It=t&&this.Jt.ii(),i.Kt.ct=e.horzLine.width,i.Kt.Zt=e.horzLine.style,i.Kt.R=e.horzLine.color,i.Yt.ct=e.vertLine.width,i.Yt.Zt=e.vertLine.style,i.Yt.R=e.vertLine.color,i._t=this.Jt.ni(),i.ut=this.Jt.si()}};function ps(s,t,e,i,n,o){s.save(),s.globalCompositeOperation="copy",s.fillStyle=o,s.fillRect(t,e,i,n),s.restore()}function Na(s,t,e,i,n,o){s.beginPath(),s.roundRect?s.roundRect(t,e,i,n,o):(s.lineTo(t+i-o[1],e),o[1]!==0&&s.arcTo(t+i,e,t+i,e+o[1],o[1]),s.lineTo(t+i,e+n-o[2]),o[2]!==0&&s.arcTo(t+i,e+n,t+i-o[2],e+n,o[2]),s.lineTo(t+o[3],e+n),o[3]!==0&&s.arcTo(t,e+n,t,e+n-o[3],o[3]),s.lineTo(t,e+o[0]),o[0]!==0&&s.arcTo(t,e,t+o[0],e,o[0]))}function Ba(s,t,e,i,n,o,r=0,a=[0,0,0,0],l=""){if(s.save(),!r||!l||l===o)return Na(s,t,e,i,n,a),s.fillStyle=o,s.fill(),void s.restore();let h=r/2;var c;Na(s,t+h,e+h,i-r,n-r,(c=-h,a.map(u=>u===0?u:u+c))),o!=="transparent"&&(s.fillStyle=o,s.fill()),l!=="transparent"&&(s.lineWidth=r,s.strokeStyle=l,s.closePath(),s.stroke()),s.restore()}function Ml(s,t,e,i,n,o,r){s.save(),s.globalCompositeOperation="copy";let a=s.createLinearGradient(0,0,0,n);a.addColorStop(0,o),a.addColorStop(1,r),s.fillStyle=a,s.fillRect(t,e,i,n),s.restore()}var Gi=class{constructor(t,e){this.ht(t,e)}ht(t,e){this.qt=t,this.ei=e}$t(t,e){return this.qt.It?t.P+t.A+t.I:0}st(t,e,i,n){if(!this.qt.It||this.qt.ri.length===0)return;let o=this.qt.R,r=this.ei.G,a=t.useBitmapCoordinateSpace(l=>{let h=l.context;h.font=e.k;let c=this.hi(l,e,i,n),u=c.ai;return c.li?Ba(h,u.oi,u._i,u.ui,u.ci,r,u.di,[u.ft,0,0,u.ft],r):Ba(h,u.fi,u._i,u.ui,u.ci,r,u.di,[0,u.ft,u.ft,0],r),this.qt.pi&&(h.fillStyle=o,h.fillRect(u.fi,u.mi,u.wi-u.fi,u.Mi)),this.qt.gi&&(h.fillStyle=e.D,h.fillRect(c.li?u.bi-u.di:0,u._i,u.di,u.Si-u._i)),c});t.useMediaCoordinateSpace(({context:l})=>{let h=a.xi;l.font=e.k,l.textAlign=a.li?"right":"left",l.textBaseline="middle",l.fillStyle=o,l.fillText(this.qt.ri,h.Ci,(h._i+h.Si)/2+h.yi)})}hi(t,e,i,n){let{context:o,bitmapSize:r,mediaSize:a,horizontalPixelRatio:l,verticalPixelRatio:h}=t,c=this.qt.pi||!this.qt.Pi?e.C:0,u=this.qt.ki?e.S:0,d=e.A+this.ei.Ti,m=e.I+this.ei.Ri,p=e.V,g=e.B,w=this.qt.ri,v=e.P,x=i.Di(o,w),M=Math.ceil(i.Ii(o,w)),C=v+d+m,k=e.S+p+g+M+c,z=Math.max(1,Math.floor(h)),E=Math.round(C*h);E%2!=z%2&&(E+=1);let _=u>0?Math.max(1,Math.floor(u*l)):0,b=Math.round(k*l),L=Math.round(c*l),T=this.ei.Vi??this.ei.Bi??this.ei.Ei,$=Math.round(T*h)-Math.floor(.5*h),q=Math.floor($+z/2-E/2),D=q+E,K=n==="right",j=K?a.width-u:u,V=K?r.width-_:_,W,nt,Ae;return K?(W=V-b,nt=V-L,Ae=j-c-p-u):(W=V+b,nt=V+L,Ae=j+c+p),{li:K,ai:{_i:q,mi:$,Si:D,ui:b,ci:E,ft:2*l,di:_,oi:W,fi:V,wi:nt,Mi:z,bi:r.width},xi:{_i:q/h,Si:D/h,Ci:Ae,yi:x}}}},Ce=class{constructor(t){this.Ai={Ei:0,G:"#000",Ri:0,Ti:0},this.Li={ri:"",It:!1,pi:!0,Pi:!1,Ht:"",R:"#FFF",gi:!1,ki:!1},this.zi={ri:"",It:!1,pi:!1,Pi:!0,Ht:"",R:"#FFF",gi:!0,ki:!0},this.xt=!0,this.Oi=new(t||Gi)(this.Li,this.Ai),this.Ni=new(t||Gi)(this.zi,this.Ai)}ri(){return this.Fi(),this.Li.ri}Ei(){return this.Fi(),this.Ai.Ei}Pt(){this.xt=!0}$t(t,e=!1){return Math.max(this.Oi.$t(t,e),this.Ni.$t(t,e))}Wi(){return this.Ai.Vi??null}Hi(){return this.Ai.Vi??this.Ai.Bi??this.Ei()}Ui(t){this.Ai.Bi=t??void 0}$i(){return this.Fi(),this.Li.It||this.zi.It}ji(){return this.Fi(),this.Li.It}Tt(t){return this.Fi(),this.Li.pi=this.Li.pi&&t.N().ticksVisible,this.zi.pi=this.zi.pi&&t.N().ticksVisible,this.Oi.ht(this.Li,this.Ai),this.Ni.ht(this.zi,this.Ai),this.Oi}qi(){return this.Fi(),this.Oi.ht(this.Li,this.Ai),this.Ni.ht(this.zi,this.Ai),this.Ni}Fi(){this.xt&&(this.Li.pi=!0,this.zi.pi=!1,this.Yi(this.Li,this.zi,this.Ai))}},Sn=class extends Ce{constructor(t,e,i){super(),this.Jt=t,this.Ki=e,this.Zi=i}Yi(t,e,i){if(t.It=!1,this.Jt.N().mode===2)return;let n=this.Jt.N().horzLine;if(!n.labelVisible)return;let o=this.Ki.Lt();if(!this.Jt.It()||this.Ki.Gi()||o===null)return;let r=this.Ki.Xi().Z(n.labelBackgroundColor);i.G=r.G,t.R=r.X;let a=2/12*this.Ki.P();i.Ti=a,i.Ri=a;let l=this.Zi(this.Ki);i.Ei=l.Ei,t.ri=this.Ki.Ji(l.Mt,o),t.It=!0}},Yh=/[1-9]/g,Yi=class{constructor(){this.qt=null}ht(t){this.qt=t}st(t,e){if(this.qt===null||this.qt.It===!1||this.qt.ri.length===0)return;let i=t.useMediaCoordinateSpace(({context:d})=>(d.font=e.k,Math.round(e.Qi.Ii(d,S(this.qt).ri,Yh))));if(i<=0)return;let n=e.tn,o=i+2*n,r=o/2,a=this.qt.nn,l=this.qt.Ei,h=Math.floor(l-r)+.5;h<0?(l+=Math.abs(0-h),h=Math.floor(l-r)+.5):h+o>a&&(l-=Math.abs(a-(h+o)),h=Math.floor(l-r)+.5);let c=h+o,u=Math.ceil(0+e.S+e.C+e.A+e.P+e.I);t.useBitmapCoordinateSpace(({context:d,horizontalPixelRatio:m,verticalPixelRatio:p})=>{let g=S(this.qt);d.fillStyle=g.G;let w=Math.round(h*m),v=Math.round(0*p),x=Math.round(c*m),M=Math.round(u*p),C=Math.round(2*m);if(d.beginPath(),d.moveTo(w,v),d.lineTo(w,M-C),d.arcTo(w,M,w+C,M,C),d.lineTo(x-C,M),d.arcTo(x,M,x,M-C,C),d.lineTo(x,v),d.fill(),g.pi){let k=Math.round(g.Ei*m),z=v,E=Math.round((z+e.C)*p);d.fillStyle=g.R;let _=Math.max(1,Math.floor(m)),b=Math.floor(.5*m);d.fillRect(k-b,z,_,E-z)}}),t.useMediaCoordinateSpace(({context:d})=>{let m=S(this.qt),p=0+e.S+e.C+e.A+e.P/2;d.font=e.k,d.textAlign="left",d.textBaseline="middle",d.fillStyle=m.R;let g=e.Qi.Di(d,"Apr0");d.translate(h+n,p+g),d.fillText(m.ri,0,0)})}},Mn=class{constructor(t,e,i){this.xt=!0,this.Xt=new Yi,this.Gt={It:!1,G:"#4c525e",R:"white",ri:"",nn:0,Ei:NaN,pi:!0},this.Ct=t,this.sn=e,this.Zi=i}Pt(){this.xt=!0}Tt(){return this.xt&&(this.Rt(),this.xt=!1),this.Xt.ht(this.Gt),this.Xt}Rt(){let t=this.Gt;if(t.It=!1,this.Ct.N().mode===2)return;let e=this.Ct.N().vertLine;if(!e.labelVisible)return;let i=this.sn.Et();if(i.Gi())return;t.nn=i.nn();let n=this.Zi();if(n===null)return;t.Ei=n.Ei;let o=i.en(this.Ct.Bt());t.ri=i.rn(S(o)),t.It=!0;let r=this.sn.Xi().Z(e.labelBackgroundColor);t.G=r.G,t.R=r.X,t.pi=i.N().ticksVisible}},Xi=class{constructor(){this.hn=null,this.an=0}ln(){return this.an}_n(t){this.an=t}Ft(){return this.hn}un(t){this.hn=t}cn(t){return[]}dn(){return[]}It(){return!0}},qa;(function(s){s[s.Normal=0]="Normal",s[s.Magnet=1]="Magnet",s[s.Hidden=2]="Hidden",s[s.MagnetOHLC=3]="MagnetOHLC"})(qa||(qa={}));var _n=class extends Xi{constructor(t,e){super(),this.yt=null,this.fn=NaN,this.pn=0,this.vn=!1,this.mn=new Map,this.wn=!1,this.Mn=new WeakMap,this.gn=new WeakMap,this.bn=NaN,this.Sn=NaN,this.xn=NaN,this.Cn=NaN,this.sn=t,this.yn=e,this.Pn=((n,o)=>r=>{let a=o(),l=n();if(r===S(this.yt).kn())return{Mt:l,Ei:a};{let h=S(r.Lt());return{Mt:r.Tn(a,h),Ei:a}}})(()=>this.fn,()=>this.Sn);let i=((n,o)=>()=>{let r=this.sn.Et().Rn(n()),a=o();return r&&Number.isFinite(a)?{wt:r,Ei:a}:null})(()=>this.pn,()=>this.ni());this.Dn=new Mn(this,t,i)}N(){return this.yn}In(t,e){this.xn=t,this.Cn=e}Vn(){this.xn=NaN,this.Cn=NaN}Bn(){return this.xn}En(){return this.Cn}An(t,e,i){this.wn||(this.wn=!0),this.vn=!0,this.Ln(t,e,i)}Bt(){return this.pn}ni(){return this.bn}si(){return this.Sn}It(){return this.vn}zn(){this.vn=!1,this.On(),this.fn=NaN,this.bn=NaN,this.Sn=NaN,this.yt=null,this.Vn(),this.Nn()}Fn(t){if(!this.yn.doNotSnapToHiddenSeriesIndices)return t;let e=this.sn,i=e.Et(),n=null,o=null;for(let h of e.Wn()){let c=h.Un().Hn(t,-1);if(c){if(c.$n===t)return t;(n===null||c.$n>n)&&(n=c.$n)}let u=h.Un().Hn(t,1);if(u){if(u.$n===t)return t;(o===null||u.$n<o)&&(o=u.$n)}}let r=[n,o].filter(Ia);if(r.length===0)return t;let a=i.jt(t),l=r.map(h=>Math.abs(a-i.jt(h)));return r[l.indexOf(Math.min(...l))]}jn(t){let e=this.Mn.get(t);e||(e=new Cn(this,t),this.Mn.set(t,e));let i=this.gn.get(t);return i||(i=new yn(this.sn,this,t),this.gn.set(t,i)),[e,i]}ti(t){return t===this.yt&&this.yn.horzLine.visible}ii(){return this.yn.vertLine.visible}qn(t,e){this.vn&&this.yt===t||this.mn.clear();let i=[];return this.yt===t&&i.push(this.Yn(this.mn,e,this.Pn)),i}dn(){return this.vn?[this.Dn]:[]}Kn(){return this.yt}Nn(){this.sn.Zn().forEach(t=>{this.Mn.get(t)?.Pt(),this.gn.get(t)?.Pt()}),this.mn.forEach(t=>t.Pt()),this.Dn.Pt()}Gn(t){return t&&!t.kn().Gi()?t.kn():null}Ln(t,e,i){this.Xn(t,e,i)&&this.Nn()}Xn(t,e,i){let n=this.bn,o=this.Sn,r=this.fn,a=this.pn,l=this.yt,h=this.Gn(i);this.pn=t,this.bn=isNaN(t)?NaN:this.sn.Et().jt(t),this.yt=i;let c=h!==null?h.Lt():null;return h!==null&&c!==null?(this.fn=e,this.Sn=h.Nt(e,c)):(this.fn=NaN,this.Sn=NaN),n!==this.bn||o!==this.Sn||a!==this.pn||r!==this.fn||l!==this.yt}On(){let t=this.sn.Jn().map(i=>i.Un().Qn()).filter(Ia),e=t.length===0?null:Math.max(...t);this.pn=e!==null?e:NaN}Yn(t,e,i){let n=t.get(e);return n===void 0&&(n=new Sn(this,e,i),t.set(e,n)),n}};function fs(s){return s==="left"||s==="right"}var X=class s{constructor(t){this.ts=new Map,this.ns=[],this.ss=t}es(t,e){let i=(function(n,o){return n===void 0?o:{rs:Math.max(n.rs,o.rs),hs:n.hs||o.hs}})(this.ts.get(t),e);this.ts.set(t,i)}ls(){return this.ss}_s(t){let e=this.ts.get(t);return e===void 0?{rs:this.ss}:{rs:Math.max(this.ss,e.rs),hs:e.hs}}us(){this.cs(),this.ns=[{ds:0}]}fs(t){this.cs(),this.ns=[{ds:1,Wt:t}]}ps(t){this.vs(),this.ns.push({ds:5,Wt:t})}cs(){this.vs(),this.ns.push({ds:6})}ws(){this.cs(),this.ns=[{ds:4}]}Ms(t){this.cs(),this.ns.push({ds:2,Wt:t})}gs(t){this.cs(),this.ns.push({ds:3,Wt:t})}bs(){return this.ns}Ss(t){for(let e of t.ns)this.xs(e);this.ss=Math.max(this.ss,t.ss),t.ts.forEach((e,i)=>{this.es(i,e)})}static Cs(){return new s(2)}static ys(){return new s(3)}xs(t){switch(t.ds){case 0:this.us();break;case 1:this.fs(t.Wt);break;case 2:this.Ms(t.Wt);break;case 3:this.gs(t.Wt);break;case 4:this.ws();break;case 5:this.ps(t.Wt);break;case 6:this.vs()}}vs(){let t=this.ns.findIndex(e=>e.ds===5);t!==-1&&this.ns.splice(t,1)}},Zi=class{formatTickmarks(t){return t.map(e=>this.format(e))}},Da=".";function At(s,t){if(!xe(s))return"n/a";if(!si(t))throw new TypeError("invalid length");if(t<0||t>16)throw new TypeError("invalid length");return t===0?s.toString():("0000000000000000"+s.toString()).slice(-t)}var Se=class extends Zi{constructor(t,e){if(super(),e||(e=1),xe(t)&&si(t)||(t=100),t<0)throw new TypeError("invalid base");this.Ki=t,this.Ps=e,this.ks()}format(t){let e=t<0?"\u2212":"";return t=Math.abs(t),e+this.Ts(t)}ks(){if(this.Rs=0,this.Ki>0&&this.Ps>0){let t=this.Ki;for(;t>1;)t/=10,this.Rs++}}Ts(t){let e=this.Ki/this.Ps,i=Math.floor(t),n="",o=this.Rs!==void 0?this.Rs:NaN;if(e>1){let r=+(Math.round(t*e)-i*e).toFixed(this.Rs);r>=e&&(r-=e,i+=1),n=Da+At(+r.toFixed(this.Rs)*this.Ps,o)}else i=Math.round(t*e)/e,o>0&&(n=Da+At(0,o));return i.toFixed(0)+n}},Ji=class extends Se{constructor(t=100){super(t)}format(t){return`${super.format(t)}%`}},Ln=class extends Zi{constructor(t){super(),this.Ds=t}format(t){let e="";return t<0&&(e="-",t=-t),t<995?e+this.Is(t):t<999995?e+this.Is(t/1e3)+"K":t<999999995?(t=1e3*Math.round(t/1e3),e+this.Is(t/1e6)+"M"):(t=1e6*Math.round(t/1e6),e+this.Is(t/1e9)+"B")}Is(t){let e,i=Math.pow(10,this.Ds);return e=(t=Math.round(t*i)/i)>=1e-15&&t<1?t.toFixed(this.Ds).replace(/\.?0+$/,""):String(t),e.replace(/(\.[1-9]*)0+$/,(n,o)=>o)}},Xh=/[2-9]/g,Me=class{constructor(t=50){this.Vs=0,this.Bs=1,this.Es=1,this.As={},this.Ls=new Map,this.zs=t}Os(){this.Vs=0,this.Ls.clear(),this.Bs=1,this.Es=1,this.As={}}Ii(t,e,i){return this.Ns(t,e,i).width}Di(t,e,i){let n=this.Ns(t,e,i);return((n.actualBoundingBoxAscent||0)-(n.actualBoundingBoxDescent||0))/2}Ns(t,e,i){let n=i||Xh,o=String(e).replace(n,"0");if(this.Ls.has(o))return tt(this.Ls.get(o)).Fs;if(this.Vs===this.zs){let a=this.As[this.Es];delete this.As[this.Es],this.Ls.delete(a),this.Es++,this.Vs--}t.save(),t.textBaseline="middle";let r=t.measureText(o);return t.restore(),r.width===0&&e.length||(this.Ls.set(o,{Fs:r,Ws:this.Bs}),this.As[this.Bs]=o,this.Vs++,this.Bs++),r}},zn=class{constructor(t){this.Hs=null,this.M=null,this.Us="right",this.$s=t}js(t,e,i){this.Hs=t,this.M=e,this.Us=i}st(t){this.M!==null&&this.Hs!==null&&this.Hs.st(t,this.M,this.$s,this.Us)}},ts=class{constructor(t,e,i){this.qs=t,this.$s=new Me(50),this.Ys=e,this.O=i,this.F=-1,this.Xt=new zn(this.$s)}Tt(){let t=this.O.Ks(this.Ys);if(t===null)return null;let e=t.Zs(this.Ys)?t.Gs():this.Ys.Ft();if(e===null)return null;let i=t.Xs(e);if(i==="overlay")return null;let n=this.O.Js();return n.P!==this.F&&(this.F=n.P,this.$s.Os()),this.Xt.js(this.qs.qi(),n,i),this.Xt}},Zh=7,En=class extends Bt{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}Qs(t,e){if(!this.qt?.It)return null;let{ut:i,ct:n,te:o=Zh,ie:r}=this.qt;return e>=i-n-o&&e<=i+n+o?{ne:this.qt,se:Math.abs(e-i),ee:2,re:"price-line",ie:r}:null}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null||this.qt.It===!1)return;let o=Math.round(this.qt.ut*n);o<0||o>e.height||(t.lineCap="butt",t.strokeStyle=this.qt.R,t.lineWidth=Math.floor(this.qt.ct*i),se(t,this.qt.Zt),Cl(t,o,0,e.width))}},ni=class{constructor(t){this.he={ut:0,R:"rgba(0, 0, 0, 0)",ct:1,Zt:0,It:!1},this.ae=new En,this.xt=!0,this.le=t,this.oe=t.Qt(),this.ae.ht(this.he)}Pt(){this.xt=!0}Tt(){return this.le.It()?(this.xt&&(this._e(),this.xt=!1),this.ae):null}},kn=class extends ni{constructor(t){super(t)}_e(){this.he.It=!1;let t=this.le.Ft(),e=t.ue().ue;if(e!==2&&e!==3)return;let i=this.le.N();if(!i.baseLineVisible||!this.le.It())return;let n=this.le.Lt();n!==null&&(this.he.It=!0,this.he.ut=t.Nt(n.Wt,n.Wt),this.he.R=i.baseLineColor,this.he.ct=i.baseLineWidth,this.he.Zt=i.baseLineStyle)}},An=class extends Bt{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}ce(){return this.qt}et({context:t,horizontalPixelRatio:e,verticalPixelRatio:i}){let n=this.qt;if(n===null)return;let o=Math.max(1,Math.floor(e)),r=o%2/2,a=Math.round(n.de.x*e)+r,l=n.de.y*i;t.fillStyle=n.fe,t.beginPath();let h=Math.max(2,1.5*n.pe)*e;t.arc(a,l,h,0,2*Math.PI,!1),t.fill(),t.fillStyle=n.ve,t.beginPath(),t.arc(a,l,n.ft*e,0,2*Math.PI,!1),t.fill(),t.lineWidth=o,t.strokeStyle=n.me,t.beginPath(),t.arc(a,l,n.ft*e+o/2,0,2*Math.PI,!1),t.stroke()}},Jh=[{we:0,Me:.25,ge:4,be:10,Se:.25,xe:0,Ce:.4,ye:.8},{we:.25,Me:.525,ge:10,be:14,Se:0,xe:0,Ce:.8,ye:0},{we:.525,Me:1,ge:14,be:14,Se:0,xe:0,Ce:0,ye:0}],Rn=class{constructor(t){this.Xt=new An,this.xt=!0,this.Pe=!0,this.ke=performance.now(),this.Te=this.ke-1,this.Re=t}De(){this.Te=this.ke-1,this.Pt()}Ie(){if(this.Pt(),this.Re.N().lastPriceAnimation===2){let t=performance.now(),e=this.Te-t;if(e>0)return void(e<650&&(this.Te+=2600));this.ke=t,this.Te=t+2600}}Pt(){this.xt=!0}Ve(){this.Pe=!0}It(){return this.Re.N().lastPriceAnimation!==0}Be(){switch(this.Re.N().lastPriceAnimation){case 0:return!1;case 1:return!0;case 2:return performance.now()<=this.Te}}Tt(){return this.xt?(this.Rt(),this.xt=!1,this.Pe=!1):this.Pe&&(this.Ee(),this.Pe=!1),this.Xt}Rt(){this.Xt.ht(null);let t=this.Re.Qt().Et(),e=t.Ae(),i=this.Re.Lt();if(e===null||i===null)return;let n=this.Re.Le(!0);if(n.ze||!e.Oe(n.$n))return;let o={x:t.jt(n.$n),y:this.Re.Ft().Nt(n.Mt,i.Wt)},r=n.R,a=this.Re.N().lineWidth,l=this.Ne(this.Fe(),r);this.Xt.ht({fe:r,pe:a,ve:l.ve,me:l.me,ft:l.ft,de:o})}Ee(){let t=this.Xt.ce();if(t!==null){let e=this.Ne(this.Fe(),t.fe);t.ve=e.ve,t.me=e.me,t.ft=e.ft}}Fe(){return this.Be()?performance.now()-this.ke:2599}We(t,e,i,n){let o=i+(n-i)*e;return this.Re.Qt().Xi().Y(t,o)}Ne(t,e){let i=t%2600/2600,n;for(let h of Jh)if(i>=h.we&&i<=h.Me){n=h;break}Y(n!==void 0,"Last price animation internal logic error");let o=(i-n.we)/(n.Me-n.we);return{ve:this.We(e,o,n.Se,n.xe),me:this.We(e,o,n.Ce,n.ye),ft:(r=o,a=n.ge,l=n.be,a+(l-a)*r)};var r,a,l}},Tn=class extends ni{constructor(t){super(t)}_e(){let t=this.he;t.It=!1;let e=this.le.N();if(!e.priceLineVisible||!this.le.It())return;let i=this.le.Le(e.priceLineSource===0);i.ze||(t.It=!0,t.ut=i.Ei,t.R=this.le.He(i.R),t.ct=e.priceLineWidth,t.Zt=e.priceLineStyle)}},Pn=class extends Ce{constructor(t){super(),this.Jt=t}Yi(t,e,i){t.It=!1,e.It=!1;let n=this.Jt;if(!n.It())return;let o=n.N(),r=o.lastValueVisible,a=n.Ue()!=="",l=o.seriesLastValueMode===0,h=n.Le(!1);if(h.ze)return;r&&(t.ri=this.$e(h,r,l),t.It=t.ri.length!==0),(a||l)&&(e.ri=this.je(h,r,a,l),e.It=e.ri.length>0);let c=n.He(h.R),u=this.Jt.Qt().Xi().Z(c);i.G=u.G,i.Ei=h.Ei,e.Ht=n.Qt().Ut(h.Ei/n.Ft().$t()),t.Ht=c,t.R=u.X,e.R=u.X}je(t,e,i,n){let o="",r=this.Jt.Ue();return i&&r.length!==0&&(o+=`${r} `),e&&n&&(o+=this.Jt.Ft().qe()?t.Ye:t.Ke),o.trim()}$e(t,e,i){return e?i?this.Jt.Ft().qe()?t.Ke:t.Ye:t.ri:""}};function Va(s,t,e,i){let n=Number.isFinite(t),o=Number.isFinite(e);return n&&o?s(t,e):n||o?n?t:e:i}var st=class s{constructor(t,e){this.Ze=t,this.Ge=e}Xe(t){return t!==null&&this.Ze===t.Ze&&this.Ge===t.Ge}Je(){return new s(this.Ze,this.Ge)}Qe(){return this.Ze}tr(){return this.Ge}ir(){return this.Ge-this.Ze}Gi(){return this.Ge===this.Ze||Number.isNaN(this.Ge)||Number.isNaN(this.Ze)}Ss(t){return t===null?this:new s(Va(Math.min,this.Qe(),t.Qe(),-1/0),Va(Math.max,this.tr(),t.tr(),1/0))}nr(t){if(!xe(t)||this.Ge-this.Ze===0)return;let e=.5*(this.Ge+this.Ze),i=this.Ge-e,n=this.Ze-e;i*=t,n*=t,this.Ge=e+i,this.Ze=e+n}sr(t){xe(t)&&(this.Ge+=t,this.Ze+=t)}er(){return{minValue:this.Ze,maxValue:this.Ge}}static rr(t){return t===null?null:new s(t.minValue,t.maxValue)}},es=class s{constructor(t,e){this.hr=t,this.ar=e||null}lr(){return this.hr}_r(){return this.ar}er(){return{priceRange:this.hr===null?null:this.hr.er(),margins:this.ar||void 0}}static rr(t){return t===null?null:new s(st.rr(t.priceRange),t.margins)}},tc=[2,4,8,16,32,64,128,256,512],ec="Custom series with conflation reducer must have a priceValueBuilder method",$n=class extends ni{constructor(t,e){super(t),this.ur=e}_e(){let t=this.he;t.It=!1;let e=this.ur.N();if(!this.le.It()||!e.lineVisible)return;let i=this.ur.cr();i!==null&&(t.It=!0,t.ut=i,t.R=e.color,t.ct=e.lineWidth,t.Zt=e.lineStyle,t.te=e.hitTestTolerance,t.ie=this.ur.N().id)}},Fn=class extends Ce{constructor(t,e){super(),this.Re=t,this.ur=e}Yi(t,e,i){t.It=!1,e.It=!1;let n=this.ur.N(),o=n.axisLabelVisible,r=n.title!=="",a=this.Re;if(!o||!a.It())return;let l=this.ur.cr();if(l===null)return;r&&(e.ri=n.title,e.It=!0),e.Ht=a.Qt().Ut(l/a.Ft().$t()),t.ri=this.dr(n.price),t.It=!0;let h=this.Re.Qt().Xi().Z(n.axisLabelColor||n.color);i.G=h.G;let c=n.axisLabelTextColor||h.X;t.R=c,e.R=c,i.Ei=l}dr(t){let e=this.Re.Lt();return e===null?"":this.Re.Ft().Ji(t,e.Wt)}},In=class{constructor(t,e){this.Re=t,this.yn=e,this.pr=new $n(t,this),this.qs=new Fn(t,this),this.vr=new ts(this.qs,t,t.Qt())}mr(t){it(this.yn,t),this.Pt(),this.Re.Qt().wr()}N(){return this.yn}Mr(){return this.pr}gr(){return this.vr}br(){return this.qs}Pt(){this.pr.Pt(),this.qs.Pt()}cr(){let t=this.Re,e=t.Ft();if(t.Qt().Et().Gi()||e.Gi())return null;let i=t.Lt();return i===null?null:e.Nt(this.yn.price,i.Wt)}},On=class{constructor(){this.Sr=new WeakMap}Cr(t,e,i){let n=1/e*i;if(t>=n)return 1;let o=n/t,r=Math.pow(2,Math.floor(Math.log2(o)));return Math.min(r,512)}yr(t,e,i,n=!1,o){if(t.length===0||e<=1)return t;let r=this.Pr(e);if(r<=1)return t;let a=this.kr(t),l=a.Tr.get(r);return l!==void 0||(l=this.Rr(t,r,i,n,o,a.Tr),a.Tr.set(r,l)),l}Dr(t,e,i,n,o=!1,r){if(i<1||t.length===0)return t;let a=this.kr(t),l=a.Tr.get(i);if(!l)return this.yr(t,i,n,o,r);let h=this.Ir(t,e,i,l,o,n,r);return a.Tr.set(i,h),h}Pr(t){if(t<=2)return 2;for(let e of tc)if(t<=e)return e;return 512}Vr(t){if(t.length===0)return 0;let e=t[0],i=t[t.length-1];return 31*t.length+17*e.$n+13*i.$n}Rr(t,e,i,n=!1,o,r=new Map){if(e===2)return this.Br(t,2,i,n,o);let a=e/2,l=r.get(a);return l||(l=this.Rr(t,a,i,n,o,r),r.set(a,l)),this.Er(l,i,n,o)}Br(t,e,i,n=!1,o){let r=this.Ar(t,e,i,n,o);return this.Lr(r,n)}Er(t,e,i=!1,n){let o=this.Ar(t,2,e,i,n);return this.Lr(o,i)}Ar(t,e,i,n=!1,o){let r=[];for(let a=0;a<t.length;a+=e)if(t.length-a>=e){let l=this.zr(t[a],t[a+1],i,n,o);l.Or=!1,r.push(l)}else if(r.length===0)r.push(this.Nr(t[a],!0));else{let l=r[r.length-1];r[r.length-1]=this.Fr(l,t[a],i,n,o)}return r}Wr(t,e){return(t??1)+(e??1)}zr(t,e,i,n=!1,o){if(!n||!i||!o){let h=t.Wt[1]>e.Wt[1]?t.Wt[1]:e.Wt[1],c=t.Wt[2]<e.Wt[2]?t.Wt[2]:e.Wt[2];return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:h,Kr:c,Zr:e.Wt[3],Gr:this.Wr(t.Gr,e.Gr),Xr:void 0,Or:!1}}let r=i(this.Jr(t,o),this.Jr(e,o)),a=o(r),l=a.length?a[a.length-1]:0;return{Hr:t.$n,Ur:e.$n,$r:t.wt,jr:e.wt,qr:t.Wt[0],Yr:Math.max(t.Wt[1],l),Kr:Math.min(t.Wt[2],l),Zr:l,Gr:this.Wr(t.Gr,e.Gr),Xr:r,Or:!1}}Fr(t,e,i,n=!1,o){if(!n||!i||!o)return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:t.Yr>e.Wt[1]?t.Yr:e.Wt[1],Kr:t.Kr<e.Wt[2]?t.Kr:e.Wt[2],Zr:e.Wt[3],Gr:t.Gr+(e.Gr??1),Xr:t.Xr,Or:!1};let r=t.Xr,a=this.Jr(e,o),l=r?{data:r,index:t.Hr,originalTime:t.$r,time:t.$r,priceValues:o(r)}:null,h=l?i(l,a):a.data,c=l?o(h):a.priceValues,u=c.length?c[c.length-1]:0;return{Hr:t.Hr,Ur:e.$n,$r:t.$r,jr:e.wt,qr:t.qr,Yr:Math.max(t.Yr,u),Kr:Math.min(t.Kr,u),Zr:u,Gr:t.Gr+(e.Gr??1),Xr:h,Or:!1}}Qr(t,e,i,n,o,r,a=!1,l){let h=e===n?o:t[e];if(i-e===1)return this.Nr(h,!0);let c=e+1===n?o:t[e+1],u=this.zr(h,c,r,a,l);for(let d=e+2;d<i;d++){let m=d===n?o:t[d];u=this.Fr(u,m,r,a,l)}return u}Jr(t,e){let i=t.ce??{};return{data:t.ce,index:t.$n,originalTime:t.th,time:t.wt,priceValues:e(i)}}ih(t,e=!1){let i=e===!0,n=!!t.Xr;return{$n:t.Hr,wt:t.$r,th:t.$r,Wt:[i?t.Zr:t.qr,t.Yr,t.Kr,t.Zr],Gr:t.Gr,ce:i?n?t.Xr:{wt:t.$r}:void 0}}Lr(t,e=!1){return t.map(i=>this.ih(i,e))}Ir(t,e,i,n,o=!1,r,a){if(n.length===0)return n;let l=t.length-1,h=Math.floor(l/i)*i;if(Math.min(h+i,t.length)-h<i&&t.length>i){let c=t.slice();return c[c.length-1]=e,this.yr(c,i,r,o,a)}if(Math.floor((l-1)/i)===Math.floor(l/i)||n.length===1){let c=Math.min(h+i,t.length),u=c-h;if(u<=0)return n;let d=u===1?this.Nr(h===l?e:t[h],!0):this.Qr(t,h,c,l,e,r,o,a);return n[n.length-1]=this.ih(d,o),n}{let c=t.slice();return c[c.length-1]=e,this.yr(c,i,r,o,a)}}Nr(t,e=!1){return{Hr:t.$n,Ur:t.$n,$r:t.wt,jr:t.wt,qr:t.Wt[0],Yr:t.Wt[1],Kr:t.Wt[2],Zr:t.Wt[3],Gr:t.Gr??1,Xr:t.ce,Or:e}}kr(t){let e=this.nh(t),i=this.Vr(t);return e.sh!==i&&(e.Tr.clear(),e.sh=i),e}nh(t){let e=this.Sr.get(t);return e===void 0&&(e={sh:this.Vr(t),Tr:new Map},this.Sr.set(t,e)),e}},Nn=class extends Xi{constructor(t){super(),this.sn=t}Qt(){return this.sn}},ic={Bar:(s,t,e,i)=>{let n=t.upColor,o=t.downColor,r=S(s(e,i)),a=Nt(r.Wt[0])<=Nt(r.Wt[3]);return{eh:r.R??(a?n:o)}},Candlestick:(s,t,e,i)=>{let n=t.upColor,o=t.downColor,r=t.borderUpColor,a=t.borderDownColor,l=t.wickUpColor,h=t.wickDownColor,c=S(s(e,i)),u=Nt(c.Wt[0])<=Nt(c.Wt[3]);return{eh:c.R??(u?n:o),rh:c.Ht??(u?r:a),hh:c.ah??(u?l:h)}},Custom:(s,t,e,i)=>({eh:S(s(e,i)).R??t.color}),Area:(s,t,e,i)=>{let n=S(s(e,i));return{eh:n.vt??t.lineColor,vt:n.vt??t.lineColor,oh:n.oh??t.topColor,_h:n._h??t.bottomColor}},Baseline:(s,t,e,i)=>{let n=S(s(e,i));return{eh:n.Wt[3]>=t.baseValue.price?t.topLineColor:t.bottomLineColor,uh:n.uh??t.topLineColor,dh:n.dh??t.bottomLineColor,fh:n.fh??t.topFillColor1,ph:n.ph??t.topFillColor2,mh:n.mh??t.bottomFillColor1,wh:n.wh??t.bottomFillColor2}},Line:(s,t,e,i)=>{let n=S(s(e,i));return{eh:n.R??t.color,vt:n.R??t.color}},Histogram:(s,t,e,i)=>({eh:S(s(e,i)).R??t.color})},Bn=class{constructor(t){this.Mh=(e,i)=>i!==void 0?i.Wt:this.Re.Un().gh(e),this.Re=t,this.bh=ic[t.Sh()]}xh(t,e){return this.bh(this.Mh,this.Re.N(),t,e)}};function _l(s,t,e,i,n=0,o=t.length){let r=o-n;for(;0<r;){let a=r>>1,l=n+a;i(t[l],e)===s?(n=l+1,r-=a+1):r=a}return n}var ne=_l.bind(null,!0),ko=_l.bind(null,!1),Wa;(function(s){s[s.NearestLeft=-1]="NearestLeft",s[s.None=0]="None",s[s.NearestRight=1]="NearestRight"})(Wa||(Wa={}));var Ot=30,qn=class{constructor(){this.Ch=[],this.yh=new Map,this.Ph=new Map,this.kh=[]}Th(){return this.Rh()>0?this.Ch[this.Ch.length-1]:null}Dh(){return this.Rh()>0?this.Ih(0):null}Qn(){return this.Rh()>0?this.Ih(this.Ch.length-1):null}Rh(){return this.Ch.length}Gi(){return this.Rh()===0}Oe(t){return this.Vh(t,0)!==null}gh(t){return this.Hn(t)}Hn(t,e=0){let i=this.Vh(t,e);return i===null?null:{...this.Bh(i),$n:this.Ih(i)}}Eh(){return this.Ch}Ah(t,e,i){if(this.Gi())return null;let n=null;for(let o of i)n=Ii(n,this.Lh(t,e,o));return n}ht(t){this.Ph.clear(),this.yh.clear(),this.Ch=t,this.kh=t.map(e=>e.$n)}zh(){return this.kh}Ih(t){return this.Ch[t].$n}Bh(t){return this.Ch[t]}Vh(t,e){let i=this.Oh(t);if(i===null&&e!==0)switch(e){case-1:return this.Nh(t);case 1:return this.Fh(t);default:throw new TypeError("Unknown search mode")}return i}Nh(t){let e=this.Wh(t);return e>0&&(e-=1),e!==this.Ch.length&&this.Ih(e)<t?e:null}Fh(t){let e=this.Hh(t);return e!==this.Ch.length&&t<this.Ih(e)?e:null}Oh(t){let e=this.Wh(t);return e===this.Ch.length||t<this.Ch[e].$n?null:e}Wh(t){return ne(this.Ch,t,(e,i)=>e.$n<i)}Hh(t){return ko(this.Ch,t,(e,i)=>e.$n>i)}Uh(t,e,i){let n=null;for(let o=t;o<e;o++){let r=this.Ch[o].Wt[i];Number.isNaN(r)||(n===null?n={$h:r,jh:r}:(r<n.$h&&(n.$h=r),r>n.jh&&(n.jh=r)))}return n}Lh(t,e,i){if(this.Gi())return null;let n=null,o=S(this.Dh()),r=S(this.Qn()),a=Math.max(t,o),l=Math.min(e,r),h=Math.ceil(a/Ot)*Ot,c=Math.max(h,Math.floor(l/Ot)*Ot);{let d=this.Wh(a),m=this.Hh(Math.min(l,h,e));n=Ii(n,this.Uh(d,m,i))}let u=this.yh.get(i);u===void 0&&(u=new Map,this.yh.set(i,u));for(let d=Math.max(h+1,a);d<c;d+=Ot){let m=Math.floor(d/Ot),p=u.get(m);if(p===void 0){let g=this.Wh(m*Ot),w=this.Hh((m+1)*Ot-1);p=this.Uh(g,w,i),u.set(m,p)}n=Ii(n,p)}{let d=this.Wh(c),m=this.Hh(l);n=Ii(n,this.Uh(d,m,i))}return n}};function Ii(s,t){return s===null?t:t===null?s:{$h:Math.min(s.$h,t.$h),jh:Math.max(s.jh,t.jh)}}function tn(){return new qn}var is={setLineStyle:se},Dn=class{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,is)}Yh(t,e,i){this.qh.drawBackground?.(t,is)}},Vn=class{constructor(t){this.Ls=null,this.Kh=t}Tt(){let t=this.Kh.renderer();if(t===null)return null;if(this.Ls?.Zh===t)return this.Ls.Gh;let e=new Dn(t);return this.Ls={Zh:t,Gh:e},e}Xh(){return this.Kh.zOrder?.()??"normal"}},ss=class{constructor(t){this.Jh=null,this.Qh=t}ta(){return this.Qh}Nn(){this.Qh.updateAllViews?.()}jn(){let t=this.Qh.paneViews?.()??[];if(this.Jh?.Zh===t)return this.Jh.Gh;let e=t.map(i=>new Vn(i));return this.Jh={Zh:t,Gh:e},e}Qs(t,e){return this.Qh.hitTest?.(t,e)??null}},sc=class extends ss{cn(){return[]}},Wn=class{constructor(t){this.qh=t}st(t,e,i){this.qh.draw(t,is)}Yh(t,e,i){this.qh.drawBackground?.(t,is)}},ns=class{constructor(t){this.Ls=null,this.Kh=t}Tt(){let t=this.Kh.renderer();if(t===null)return null;if(this.Ls?.Zh===t)return this.Ls.Gh;let e=new Wn(t);return this.Ls={Zh:t,Gh:e},e}Xh(){return this.Kh.zOrder?.()??"normal"}};function Ll(s){return{ri:s.text(),Ei:s.coordinate(),Vi:s.fixedCoordinate?.(),R:s.textColor(),G:s.backColor(),It:s.visible?.()??!0,pi:s.tickVisible?.()??!0}}var Hn=class{constructor(t,e){this.Xt=new Yi,this.ia=t,this.na=e}Tt(){return this.Xt.ht({nn:this.na.nn(),...Ll(this.ia)}),this.Xt}},Un=class extends Ce{constructor(t,e){super(),this.ia=t,this.Ki=e}Yi(t,e,i){let n=Ll(this.ia);i.G=n.G,t.R=n.R;let o=2/12*this.Ki.P();i.Ti=o,i.Ri=o,i.Ei=n.Ei,i.Vi=n.Vi,t.ri=n.ri,t.It=n.It,t.pi=n.pi}},Qn=class extends ss{constructor(t,e){super(t),this.sa=null,this.ea=null,this.ra=null,this.ha=null,this.Re=e}dn(){let t=this.Qh.timeAxisViews?.()??[];if(this.sa?.Zh===t)return this.sa.Gh;let e=this.Re.Qt().Et(),i=t.map(n=>new Hn(n,e));return this.sa={Zh:t,Gh:i},i}qn(){let t=this.Qh.priceAxisViews?.()??[];if(this.ea?.Zh===t)return this.ea.Gh;let e=this.Re.Ft(),i=t.map(n=>new Un(n,e));return this.ea={Zh:t,Gh:i},i}aa(){let t=this.Qh.priceAxisPaneViews?.()??[];if(this.ra?.Zh===t)return this.ra.Gh;let e=t.map(i=>new ns(i));return this.ra={Zh:t,Gh:e},e}la(){let t=this.Qh.timeAxisPaneViews?.()??[];if(this.ha?.Zh===t)return this.ha.Gh;let e=t.map(i=>new ns(i));return this.ha={Zh:t,Gh:e},e}oa(t,e){return this.Qh.autoscaleInfo?.(t,e)??null}};function Oi(s,t,e,i){s.forEach(n=>{t(n).forEach(o=>{o.Xh()===e&&i.push(o)})})}function Ni(s){return s.jn()}function nc(s){return s.aa()}function oc(s){return s.la()}var rc=["Area","Line","Baseline"],_e=class extends Nn{constructor(t,e,i,n,o){super(t),this.qt=tn(),this.pr=new Tn(this),this._a=[],this.ua=new kn(this),this.ca=null,this.da=null,this.fa=null,this.pa=[],this.va=new On,this.ma=new Map,this.wa=null,this.yn=i,this.Ma=e;let r=new Pn(this);if(this.mn=[r],this.vr=new ts(r,this,t),rc.includes(this.Ma)&&(this.ca=new Rn(this)),this.ga(),this.Kh=n(this,this.Qt(),o),this.Ma==="Custom"){let a=this.Kh;a.ba&&this.Sa(a.ba)}}m(){this.fa!==null&&clearTimeout(this.fa)}He(t){return this.yn.priceLineColor||t}Le(t){let e={ze:!0},i=this.Ft();if(this.Qt().Et().Gi()||i.Gi()||this.qt.Gi())return e;let n=this.Qt().Et().Ae(),o=this.Lt();if(n===null||o===null)return e;let r,a;if(t){let u=this.qt.Th();if(u===null)return e;r=u,a=u.$n}else{let u=this.qt.Hn(n.bi(),-1);if(u===null||(r=this.qt.gh(u.$n),r===null))return e;a=u.$n}let l=r.Wt[3],h=this.xa().xh(a,{Wt:r}),c=i.Nt(l,o.Wt);return{ze:!1,Mt:l,ri:i.Ji(l,o.Wt),Ye:i.Ca(l),Ke:i.ya(l,o.Wt),R:h.eh,Ei:c,$n:a}}xa(){return this.da!==null||(this.da=new Bn(this)),this.da}N(){return this.yn}mr(t){let e=this.Qt(),{priceScaleId:i,visible:n,priceFormat:o}=t;i!==void 0&&i!==this.yn.priceScaleId&&e.Pa(this,i),n!==void 0&&n!==this.yn.visible&&e.ka();let r=t.conflationThresholdFactor!==void 0;it(this.yn,t),Object.prototype.hasOwnProperty.call(t,"autoscaleInfoProvider")&&t.autoscaleInfoProvider===void 0&&(this.yn.autoscaleInfoProvider=void 0),r&&(this.ma.clear(),this.Qt().wr()),o!==void 0&&(this.ga(),e.Ta()),e.Ra(this),e.Da(),this.Kh.Pt("options")}ht(t,e){this.qt.ht(t),this.ma.clear();let i=this.Qt().Et().N();i.enableConflation&&i.precomputeConflationOnInit&&this.Ia(i.precomputeConflationPriority),this.Va(),this.ca!==null&&(e&&e.Ba?this.ca.Ie():t.length===0&&this.ca.De());let n=this.Qt().Ks(this);this.Qt().Ea(n),this.Qt().Ra(this),this.Qt().Da(),this.Qt().wr()}Va(){this.Kh.Pt("data")}Aa(t){let e=new In(this,t);return this._a.push(e),this.Qt().Ra(this),e}La(t){let e=this._a.indexOf(t);e!==-1&&this._a.splice(e,1),this.Qt().Ra(this)}za(){return this._a}Sh(){return this.Ma}Lt(){let t=this.Oa();return t===null?null:{Wt:t.Wt[3],Na:t.wt}}Oa(){let t=this.Qt().Et().Ae();if(t===null)return null;let e=t.Fa();return this.qt.Hn(e,1)}Un(){return this.qt}Sa(t){this.wa=t,this.ma.clear()}Wa(){return!!this.Qt().Et().N().enableConflation&&this.Ha()>1}Dr(t){if(!this.Wa())return;let e=this.Ha();if(!this.ma.has(e))return;let i=this.Ma==="Custom",n=i&&this.wa||void 0,o=i&&this.Kh.Ua?l=>{let h=l,c=this.Kh.Ua(h);return Array.isArray(c)?c:[typeof c=="number"?c:0]}:void 0,r=this.va.Dr(this.qt.Eh(),t,e,n,i,o),a=tn();a.ht(r),this.ma.set(e,a)}$a(){let t=this.Qt().Et().N().enableConflation;if(this.Ma==="Custom"&&this.wa===null)return this.qt;if(!t)return this.qt;let e=this.Ha(),i=this.ma.get(e);return i||(this.ja(e),this.ma.get(e)??this.qt)}qa(t){let e=this.qt.gh(t);return e===null?null:this.Ma==="Bar"||this.Ma==="Candlestick"||this.Ma==="Custom"?{qr:e.Wt[0],Yr:e.Wt[1],Kr:e.Wt[2],Zr:e.Wt[3]}:e.Wt[3]}Ya(t){let e=[];Oi(this.pa,Ni,"top",e);let i=this.ca;return i!==null&&i.It()&&(this.fa===null&&i.Be()&&(this.fa=setTimeout(()=>{this.fa=null,this.Qt().Ka()},0)),i.Ve(),e.unshift(i)),e}jn(){let t=[];this.Za()||t.push(this.ua),t.push(this.Kh,this.pr);let e=this._a.map(i=>i.Mr());return t.push(...e),Oi(this.pa,Ni,"normal",t),t}Ga(){let t=this.Kh.Ga?.()??null;if(t===null)return null;let e=[];this.Za()||e.push(this.ua),e.push(...t.Xa),Oi(this.pa,Ni,"normal",e);let i=[];i.push(...t.Ya,this.pr);let n=this._a.map(o=>o.Mr());return i.push(...n),{Xa:e,Ya:i}}Ja(){return this.Qa(Ni,"bottom")}tl(t){return this.Qa(nc,t)}il(t){return this.Qa(oc,t)}nl(t,e){return this.pa.map(i=>i.Qs(t,e)).filter(i=>i!==null)}cn(){return[this.vr,...this._a.map(t=>t.gr())]}qn(t,e){if(e!==this.hn&&!this.Za())return[];let i=[...this.mn];for(let n of this._a)i.push(n.br());return this.pa.forEach(n=>{i.push(...n.qn())}),i}dn(){let t=[];return this.pa.forEach(e=>{t.push(...e.dn())}),t}oa(t,e){if(this.yn.autoscaleInfoProvider!=null){let i=this.yn.autoscaleInfoProvider(()=>{let n=this.sl(t,e);return n===null?null:n.er()});return es.rr(i)}return this.sl(t,e)}Zh(){let t=this.yn.priceFormat;return t.base??1/t.minMove}el(){return this.rl}Nn(){this.Kh.Pt();for(let t of this.mn)t.Pt();for(let t of this._a)t.Pt();this.pr.Pt(),this.ua.Pt(),this.ca?.Pt(),this.pa.forEach(t=>t.Nn())}Ft(){return S(super.Ft())}At(t){if(!((this.Ma==="Line"||this.Ma==="Area"||this.Ma==="Baseline")&&this.yn.crosshairMarkerVisible))return null;let e=this.qt.gh(t);return e===null?null:{Mt:e.Wt[3],ft:this.hl(),Ht:this.al(),Ot:this.ll(),zt:this.ol(t)}}Ue(){return this.yn.title}It(){return this.yn.visible}_l(t){this.pa.push(new Qn(t,this))}ul(t){this.pa=this.pa.filter(e=>e.ta()!==t)}cl(){if(this.Ma==="Custom")return t=>this.Kh.Ua(t)}dl(){if(this.Ma==="Custom")return t=>this.Kh.fl(t)}pl(){return this.qt.zh()}Za(){return!fs(this.Ft().vl())}sl(t,e){if(!si(t)||!si(e)||this.qt.Gi())return null;let i=this.Ma==="Line"||this.Ma==="Area"||this.Ma==="Baseline"||this.Ma==="Histogram"?[3]:[2,1],n=this.qt.Ah(t,e,i),o=n!==null?new st(n.$h,n.jh):null,r=null;if(this.Sh()==="Histogram"){let a=this.yn.base,l=new st(a,a);o=o!==null?o.Ss(l):l}return this.pa.forEach(a=>{let l=a.oa(t,e);if(l?.priceRange){let h=new st(l.priceRange.minValue,l.priceRange.maxValue);o=o!==null?o.Ss(h):h}l?.margins&&(r=l.margins)}),new es(o,r)}hl(){switch(this.Ma){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerRadius}return 0}al(){switch(this.Ma){case"Line":case"Area":case"Baseline":{let t=this.yn.crosshairMarkerBorderColor;if(t.length!==0)return t}}return null}ll(){switch(this.Ma){case"Line":case"Area":case"Baseline":return this.yn.crosshairMarkerBorderWidth}return 0}ol(t){switch(this.Ma){case"Line":case"Area":case"Baseline":{let e=this.yn.crosshairMarkerBackgroundColor;if(e.length!==0)return e}}return this.xa().xh(t).eh}ga(){switch(this.yn.priceFormat.type){case"custom":{let t=this.yn.priceFormat.formatter;this.rl={format:t,formatTickmarks:this.yn.priceFormat.tickmarksFormatter??(e=>e.map(t))};break}case"volume":this.rl=new Ln(this.yn.priceFormat.precision);break;case"percent":this.rl=new Ji(Math.pow(10,this.yn.priceFormat.precision));break;default:{let t=Math.pow(10,this.yn.priceFormat.precision);this.rl=new Se(t,this.yn.priceFormat.minMove*t)}}this.hn!==null&&this.hn.ml()}Qa(t,e){let i=[];return Oi(this.pa,t,e,i),i}Ha(){let{wl:t,Ml:e,gl:i}=this.bl();return this.va.Cr(t,e,i)}bl(){let t=this.Qt().Et(),e=t.wl(),i=window.devicePixelRatio||1,n=t.N().conflationThresholdFactor;return{wl:e,Ml:i,gl:this.yn.conflationThresholdFactor??n??1}}Sl(t){let e=this.qt.Eh(),i;if(this.Ma==="Custom"&&this.wa!==null){let o=this.cl();if(!o)throw new Error(ec);i=this.va.yr(e,t,this.wa,!0,r=>o(r))}else i=this.va.yr(e,t);let n=tn();return n.ht(i),n}ja(t){let e=this.Sl(t);this.ma.set(t,e)}Ia(t){if(this.Ma==="Custom"&&(this.wa===null||!this.cl()))return;this.ma.clear();let e=this.Qt().Et().xl();for(let i of e){let n=()=>{this.Cl(i)},o=typeof window=="object"&&window||typeof self=="object"&&self||void 0;o?.scheduler?.postTask?o.scheduler.postTask(()=>{n()},{priority:t}):Promise.resolve().then(()=>n())}}Cl(t){if(this.ma.has(t)||this.qt.Eh().length===0)return;let e=this.Sl(t);this.ma.set(t,e)}},ac=[3],lc=[0,1,2,3],Kn=class{constructor(t){this.yn=t}yl(t,e,i){let n=t;if(this.yn.mode===0)return n;let o=i.kn(),r=o.Lt();if(r===null)return n;let a=o.Nt(t,r),l=i.Pl().filter(c=>c instanceof _e).reduce((c,u)=>{if(i.Zs(u)||!u.It())return c;let d=u.Ft(),m=u.Un();if(d.Gi()||!m.Oe(e))return c;let p=m.gh(e);if(p===null)return c;let g=Nt(u.Lt()),w=this.yn.mode===3?lc:ac;return c.concat(w.map(v=>d.Nt(p.Wt[v],g.Wt)))},[]);if(l.length===0)return n;l.sort((c,u)=>Math.abs(c-a)-Math.abs(u-a));let h=l[0];return n=o.Tn(h,r),n}};function Je(s,t,e){return Math.min(Math.max(s,t),e)}function Bi(s,t,e){return t-s<=e}var jn=class extends Bt{constructor(){super(...arguments),this.qt=null}ht(t){this.qt=t}et({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(this.qt===null)return;let o=Math.max(1,Math.floor(i));t.lineWidth=o,(function(r,a){r.save(),r.lineWidth%2&&r.translate(.5,.5),a(),r.restore()})(t,()=>{let r=S(this.qt);if(r.kl){t.strokeStyle=r.Tl,se(t,r.Rl),t.beginPath();for(let a of r.Dl){let l=Math.round(a.Il*i);t.moveTo(l,-o),t.lineTo(l,e.height+o)}t.stroke()}if(r.Vl){t.strokeStyle=r.Bl,se(t,r.El),t.beginPath();for(let a of r.Al){let l=Math.round(a.Il*n);t.moveTo(-o,l),t.lineTo(e.width+o,l)}t.stroke()}})}},Gn=class{constructor(t){this.Xt=new jn,this.xt=!0,this.yt=t}Pt(){this.xt=!0}Tt(){if(this.xt){let t=this.yt.Qt().N().grid,e={Vl:t.horzLines.visible,kl:t.vertLines.visible,Bl:t.horzLines.color,Tl:t.vertLines.color,El:t.horzLines.style,Rl:t.vertLines.style,Al:this.yt.kn().Ll(),Dl:(this.yt.Qt().Et().Ll()||[]).map(i=>({Il:i.coord}))};this.Xt.ht(e),this.xt=!1}return this.Xt}},Yn=class{constructor(t){this.Kh=new Gn(t)}Mr(){return this.Kh}},en={zl:4,Ol:1e-4};function we(s,t){let e=100*(s-t)/t;return t<0?-e:e}function hc(s,t){let e=we(s.Qe(),t),i=we(s.tr(),t);return new st(e,i)}function ti(s,t){let e=100*(s-t)/t+100;return t<0?-e:e}function cc(s,t){let e=ti(s.Qe(),t),i=ti(s.tr(),t);return new st(e,i)}function os(s,t){let e=Math.abs(s);if(e<1e-15)return 0;let i=Math.log10(e+t.Ol)+t.zl;return s<0?-i:i}function ei(s,t){let e=Math.abs(s);if(e<1e-15)return 0;let i=Math.pow(10,e-t.zl)-t.Ol;return s<0?-i:i}function Ge(s,t){if(s===null)return null;let e=os(s.Qe(),t),i=os(s.tr(),t);return new st(e,i)}function be(s,t){if(s===null)return null;let e=ei(s.Qe(),t),i=ei(s.tr(),t);return new st(e,i)}function sn(s){if(s===null)return en;let t=Math.abs(s.tr()-s.Qe());if(t>=1||t<1e-15)return en;let e=Math.ceil(Math.abs(Math.log10(t))),i=en.zl+e;return{zl:i,Ol:1/Math.pow(10,i)}}var ii=class{constructor(t,e){if(this.Nl=t,this.Fl=e,(function(i){if(i<0)return!1;if(i>1e18)return!0;for(let n=i;n>1;n/=10)if(n%10!=0)return!1;return!0})(this.Nl))this.Wl=[2,2.5,2];else{this.Wl=[];for(let i=this.Nl;i!==1;){if(i%2==0)this.Wl.push(2),i/=2;else{if(i%5!=0)throw new Error("unexpected base");this.Wl.push(2,2.5),i/=5}if(this.Wl.length>100)throw new Error("something wrong with base")}}}Hl(t,e,i){let n=this.Nl===0?0:1/this.Nl,o=Math.pow(10,Math.max(0,Math.ceil(Math.log10(t-e)))),r=0,a=this.Fl[0];for(;;){let u=Bi(o,n,1e-14)&&o>n+1e-14,d=Bi(o,i*a,1e-14),m=Bi(o,1,1e-14);if(!(u&&d&&m))break;o/=a,a=this.Fl[++r%this.Fl.length]}if(o<=n+1e-14&&(o=n),o=Math.max(1,o),this.Wl.length>0&&(l=o,h=1,c=1e-14,Math.abs(l-h)<c))for(r=0,a=this.Wl[0];Bi(o,i*a,1e-14)&&o>n+1e-14;)o/=a,a=this.Wl[++r%this.Wl.length];var l,h,c;return o}},rs=class{constructor(t,e,i,n){this.Ul=[],this.Ki=t,this.Nl=e,this.$l=i,this.jl=n}Hl(t,e){if(t<e)throw new Error("high < low");let i=this.Ki.$t(),n=(t-e)*this.ql()/i,o=new ii(this.Nl,[2,2.5,2]),r=new ii(this.Nl,[2,2,2.5]),a=new ii(this.Nl,[2.5,2,2]),l=[];return l.push(o.Hl(t,e,n),r.Hl(t,e,n),a.Hl(t,e,n)),(function(h){if(h.length<1)throw Error("array is empty");let c=h[0];for(let u=1;u<h.length;++u)h[u]<c&&(c=h[u]);return c})(l)}Yl(){let t=this.Ki,e=t.Lt();if(e===null)return void(this.Ul=[]);let i=t.$t(),n=this.$l(i-1,e),o=this.$l(0,e),r=this.Ki.N().entireTextOnly?this.Kl()/2:0,a=r,l=i-1-r,h=Math.max(n,o),c=Math.min(n,o);if(h===c)return void(this.Ul=[]);let u=this.Hl(h,c);if(this.Zl(e,u,h,c,a,l),t.Gl()&&this.Xl(u,c,h)){let p=this.Ki.Jl();this.Ql(e,u,a,l,p,2*p)}let d=this.Ul.map(p=>p.io),m=this.Ki.no(d);for(let p=0;p<this.Ul.length;p++)this.Ul[p].so=m[p]}Ll(){return this.Ul}Kl(){return this.Ki.P()}ql(){return Math.ceil(this.Kl()*this.Ki.N().tickMarkDensity)}Zl(t,e,i,n,o,r){let a=this.Ul,l=this.Ki,h=i%e;h+=h<0?e:0;let c=i>=n?1:-1,u=null,d=0;for(let m=i-h;m>n;m-=e){let p=this.jl(m,t,!0);u!==null&&Math.abs(p-u)<this.ql()||p<o||p>r||(d<a.length?(a[d].Il=p,a[d].so=l.eo(m),a[d].io=m):a.push({Il:p,so:l.eo(m),io:m}),d++,u=p,l.ro()&&(e=this.Hl(m*c,n)))}a.length=d}Ql(t,e,i,n,o,r){let a=this.Ul,l=this.ho(t,i,o,r),h=this.ho(t,n,-r,-o),c=this.jl(0,t,!0)-this.jl(e,t,!0);a.length>0&&a[0].Il-l.Il<c/2&&a.shift(),a.length>0&&h.Il-a[a.length-1].Il<c/2&&a.pop(),a.unshift(l),a.push(h)}ho(t,e,i,n){let o=(i+n)/2,r=this.$l(e+i,t),a=this.$l(e+n,t),l=Math.min(r,a),h=Math.max(r,a),c=Math.max(.1,this.Hl(h,l)),u=this.$l(e+o,t),d=u-u%c,m=this.jl(d,t,!0);return{so:this.Ki.eo(d),Il:m,io:d}}Xl(t,e,i){let n=Nt(this.Ki.lr());return this.Ki.ro()&&(n=be(n,this.Ki.ao())),n.Qe()-e<t&&i-n.tr()<t}};function zl(s){return s.slice().sort((t,e)=>S(t.ln())-S(e.ln()))}var Ha;(function(s){s[s.Normal=0]="Normal",s[s.Logarithmic=1]="Logarithmic",s[s.Percentage=2]="Percentage",s[s.IndexedTo100=3]="IndexedTo100"})(Ha||(Ha={}));var Ua=new Ji,Qa=new Se(100,1);function El(s){return{visible:!0,autoScale:!0,...kt(s)}}var Xn=class{constructor(t,e,i,n,o){this.lo=0,this.oo=null,this.hr=null,this._o=null,this.uo={co:!1,do:null},this.fo=!1,this.po=0,this.vo=0,this.mo=new B,this.wo=new B,this.Mo=[],this.bo=null,this.So=null,this.xo=null,this.Co=null,this.yo=null,this.rl=Qa,this.Po=sn(null),this.ko=t,this.yn=e,this.To=i,this.Ro=n,this.Do=o,this.Io=new rs(this,100,this.Vo.bind(this),this.Bo.bind(this))}vl(){return this.ko}N(){return this.yn}mr(t){if(it(this.yn,t),this.ml(),t.mode!==void 0&&this.Eo({ue:t.mode}),t.scaleMargins!==void 0){let e=tt(t.scaleMargins.top),i=tt(t.scaleMargins.bottom);if(e<0||e>1)throw new Error(`Invalid top margin - expect value between 0 and 1, given=${e}`);if(i<0||i>1)throw new Error(`Invalid bottom margin - expect value between 0 and 1, given=${i}`);if(e+i>1)throw new Error(`Invalid margins - sum of margins must be less than 1, given=${e+i}`);this.Ao(),this.xo=null}}Lo(){return this.yn.autoScale}zo(){return this.fo}ro(){return this.yn.mode===1}qe(){return this.yn.mode===2}Oo(){return this.yn.mode===3}ao(){return this.Po}ue(){return{hs:this.yn.autoScale,No:this.yn.invertScale,ue:this.yn.mode}}Eo(t){let e=this.ue(),i=null;t.hs!==void 0&&(this.yn.autoScale=t.hs),t.ue!==void 0&&(this.yn.mode=t.ue,t.ue!==2&&t.ue!==3||(this.yn.autoScale=!0),this.uo.co=!1),e.ue===1&&t.ue!==e.ue&&((function(o,r){if(o===null)return!1;let a=ei(o.Qe(),r),l=ei(o.tr(),r);return isFinite(a)&&isFinite(l)})(this.hr,this.Po)?(i=be(this.hr,this.Po),i!==null&&this.Fo(i)):this.yn.autoScale=!0),t.ue===1&&t.ue!==e.ue&&(i=Ge(this.hr,this.Po),i!==null&&this.Fo(i));let n=e.ue!==this.yn.mode;n&&(e.ue===2||this.qe())&&this.ml(),n&&(e.ue===3||this.Oo())&&this.ml(),t.No!==void 0&&e.No!==t.No&&(this.yn.invertScale=t.No,this.Wo()),this.wo.p(e,this.ue())}Ho(){return this.wo}P(){return this.To.fontSize}$t(){return this.lo}Uo(t){this.lo!==t&&(this.lo=t,this.Ao(),this.xo=null)}$o(){if(this.oo)return this.oo;let t=this.$t()-this.jo()-this.qo();return this.oo=t,t}lr(){return this.Yo(),this.hr}Fo(t,e){let i=this.hr;(e||i===null&&t!==null||i!==null&&!i.Xe(t))&&(this.xo=null,this.hr=t)}Ko(t){this.Fo(t),this.Zo(t!==null)}Gi(){return this.Yo(),this.lo===0||!this.hr||this.hr.Gi()}Go(t){return this.No()?t:this.$t()-1-t}Nt(t,e){return this.qe()?t=we(t,e):this.Oo()&&(t=ti(t,e)),this.Bo(t,e)}Xo(t,e,i){this.Yo();let n=this.qo(),o=S(this.lr()),r=o.Qe(),a=o.tr(),l=this.$o()-1,h=this.No(),c=l/(a-r),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,m=this.Jo();for(let p=u;p<d;p++){let g=t[p],w=g.Mt;if(isNaN(w))continue;let v=w;m!==null&&(v=m(g.Mt,e));let x=n+c*(v-r),M=h?x:this.lo-1-x;g.ut=M}}Qo(t,e,i){this.Yo();let n=this.qo(),o=S(this.lr()),r=o.Qe(),a=o.tr(),l=this.$o()-1,h=this.No(),c=l/(a-r),u=i===void 0?0:i.from,d=i===void 0?t.length:i.to,m=this.Jo();for(let p=u;p<d;p++){let g=t[p],w=g.qr,v=g.Yr,x=g.Kr,M=g.Zr;m!==null&&(w=m(g.qr,e),v=m(g.Yr,e),x=m(g.Kr,e),M=m(g.Zr,e));let C=n+c*(w-r),k=h?C:this.lo-1-C;g.t_=k,C=n+c*(v-r),k=h?C:this.lo-1-C,g.i_=k,C=n+c*(x-r),k=h?C:this.lo-1-C,g.n_=k,C=n+c*(M-r),k=h?C:this.lo-1-C,g.s_=k}}Tn(t,e){let i=this.Vo(t,e);return this.e_(i,e)}e_(t,e){let i=t;return this.qe()?i=(function(n,o){return o<0&&(n=-n),n/100*o+o})(i,e):this.Oo()&&(i=(function(n,o){return n-=100,o<0&&(n=-n),n/100*o+o})(i,e)),i}Pl(){return this.Mo}Dt(){return this.So||(this.So=zl(this.Mo)),this.So}r_(t){this.Mo.indexOf(t)===-1&&(this.Mo.push(t),this.ml(),this.h_())}a_(t){let e=this.Mo.indexOf(t);if(e===-1)throw new Error("source is not attached to scale");this.Mo.splice(e,1),this.Mo.length===0&&(this.Eo({hs:!0}),this.Fo(null)),this.ml(),this.h_()}Lt(){let t=null;for(let e of this.Mo){let i=e.Lt();i!==null&&(t===null||i.Na<t.Na)&&(t=i)}return t===null?null:t.Wt}No(){return this.yn.invertScale}Ll(){let t=this.Lt()===null;if(this.xo!==null&&(t||this.xo.l_===t))return this.xo.Ll;this.Io.Yl();let e=this.Io.Ll();return this.xo={Ll:e,l_:t},this.mo.p(),e}o_(){return this.mo}__(t){this.qe()||this.Oo()||this.Co===null&&this._o===null&&(this.Gi()||(this.Co=this.lo-t,this._o=S(this.lr()).Je()))}u_(t){if(this.qe()||this.Oo()||this.Co===null)return;this.Eo({hs:!1}),(t=this.lo-t)<0&&(t=0);let e=(this.Co+.2*(this.lo-1))/(t+.2*(this.lo-1)),i=S(this._o).Je();e=Math.max(e,.1),i.nr(e),this.Fo(i)}c_(){this.qe()||this.Oo()||(this.Co=null,this._o=null)}d_(t){this.Lo()||this.yo===null&&this._o===null&&(this.Gi()||(this.yo=t,this._o=S(this.lr()).Je()))}f_(t){if(this.Lo()||this.yo===null)return;let e=S(this.lr()).ir()/(this.$o()-1),i=t-this.yo;this.No()&&(i*=-1);let n=i*e,o=S(this._o).Je();o.sr(n),this.Fo(o,!0),this.xo=null}p_(){this.Lo()||this.yo!==null&&(this.yo=null,this._o=null)}el(){return this.rl||this.ml(),this.rl}Ji(t,e){switch(this.yn.mode){case 2:return this.v_(we(t,e));case 3:return this.el().format(ti(t,e));default:return this.dr(t)}}eo(t){switch(this.yn.mode){case 2:return this.v_(t);case 3:return this.el().format(t);default:return this.dr(t)}}no(t){switch(this.yn.mode){case 2:return this.m_(t);case 3:return this.el().formatTickmarks(t);default:return this.w_(t)}}Ca(t){return this.dr(t,S(this.bo).el())}ya(t,e){return t=we(t,e),this.v_(t,Ua)}M_(){return this.Mo}g_(t){this.uo={do:t,co:!1}}Nn(){this.Mo.forEach(t=>t.Nn())}Gl(){return this.yn.ensureEdgeTickMarksVisible&&this.Lo()}Jl(){return this.P()/2}ml(){this.xo=null;let t=1/0;this.bo=null;for(let i of this.Mo)i.ln()<t&&(t=i.ln(),this.bo=i);let e=100;this.bo!==null&&(e=Math.round(this.bo.Zh())),this.rl=Qa,this.qe()?(this.rl=Ua,e=100):this.Oo()?(this.rl=new Se(100,1),e=100):this.bo!==null&&(this.rl=this.bo.el()),this.Io=new rs(this,e,this.Vo.bind(this),this.Bo.bind(this)),this.Io.Yl()}h_(){this.So=null}b_(){return this.bo===null||this.qe()||this.Oo()?1:1/this.bo.Zh()}Xi(){return this.Do}Zo(t){this.fo=t}jo(){return this.No()?this.yn.scaleMargins.bottom*this.$t()+this.vo:this.yn.scaleMargins.top*this.$t()+this.po}qo(){return this.No()?this.yn.scaleMargins.top*this.$t()+this.po:this.yn.scaleMargins.bottom*this.$t()+this.vo}Yo(){this.uo.co||(this.uo.co=!0,this.S_())}Ao(){this.oo=null}Bo(t,e){if(this.Yo(),this.Gi())return 0;t=this.ro()&&t?os(t,this.Po):t;let i=S(this.lr()),n=this.qo()+(this.$o()-1)*(t-i.Qe())/i.ir();return this.Go(n)}Vo(t,e){if(this.Yo(),this.Gi())return 0;let i=this.Go(t),n=S(this.lr()),o=n.Qe()+n.ir()*((i-this.qo())/(this.$o()-1));return this.ro()?ei(o,this.Po):o}Wo(){this.xo=null,this.Io.Yl()}S_(){if(this.zo()&&!this.Lo())return;let t=this.uo.do;if(t===null)return;let e=null,i=this.M_(),n=0,o=0;for(let l of i){if(!l.It())continue;let h=l.Lt();if(h===null)continue;let c=l.oa(t.Fa(),t.bi()),u=c&&c.lr();if(u!==null){switch(this.yn.mode){case 1:u=Ge(u,this.Po);break;case 2:u=hc(u,h.Wt);break;case 3:u=cc(u,h.Wt)}if(e=e===null?u:e.Ss(S(u)),c!==null){let d=c._r();d!==null&&(n=Math.max(n,d.above),o=Math.max(o,d.below))}}}if(this.Gl()&&(n=Math.max(n,this.Jl()),o=Math.max(o,this.Jl())),n===this.po&&o===this.vo||(this.po=n,this.vo=o,this.xo=null,this.Ao()),e!==null){if(e.Qe()===e.tr()){this.ro()&&(e=be(e,this.Po));let l=this.ro()?1e-8:1e-14,h=Math.max(5*this.b_(),Math.abs(e.Qe())*l);e=new st(e.Qe()-h,e.tr()+h),this.ro()&&(e=Ge(e,this.Po))}if(this.ro()){let l=be(e,this.Po),h=sn(l);if(r=h,a=this.Po,r.zl!==a.zl||r.Ol!==a.Ol){let c=this._o!==null?be(this._o,this.Po):null;this.Po=h,e=Ge(l,h),c!==null&&(this._o=Ge(c,h))}}this.Fo(e)}else this.hr===null&&(this.Fo(new st(-.5,.5)),this.Po=sn(null));var r,a}Jo(){return this.qe()?we:this.Oo()?ti:this.ro()?t=>os(t,this.Po):null}x_(t,e,i){return e==null?(i===void 0&&(i=this.el()),i.format(t)):e(t)}C_(t,e,i){return e==null?(i===void 0&&(i=this.el()),i.formatTickmarks(t)):e(t)}dr(t,e){return this.x_(t,this.Ro.priceFormatter,e)}w_(t,e){let i=this.Ro.priceFormatter;return this.C_(t,this.Ro.tickmarksPriceFormatter??(i?n=>n.map(i):void 0),e)}v_(t,e){return this.x_(t,this.Ro.percentageFormatter,e)}m_(t,e){let i=this.Ro.percentageFormatter;return this.C_(t,this.Ro.tickmarksPercentageFormatter??(i?n=>n.map(i):void 0),e)}};function Ka(s){return s instanceof _e}var oi=class{constructor(t,e){this.Mo=[],this.y_=new Map,this.lo=0,this.P_=0,this.k_=1,this.So=null,this.T_=null,this.R_=!1,this.D_=new B,this.pa=[],this.na=t,this.sn=e,this.I_=new Yn(this);let i=e.N();this.V_=this.B_("left",i.leftPriceScale),this.E_=this.B_("right",i.rightPriceScale),this.V_.Ho().i(this.A_.bind(this,this.V_),this),this.E_.Ho().i(this.A_.bind(this,this.E_),this),this.L_(i)}L_(t){if(t.leftPriceScale&&this.V_.mr(t.leftPriceScale),t.rightPriceScale&&this.E_.mr(t.rightPriceScale),t.localization&&(this.V_.ml(),this.E_.ml()),t.overlayPriceScales){let e=Array.from(this.y_.values());for(let i of e){let n=S(i[0].Ft());n.mr(t.overlayPriceScales),t.localization&&n.ml()}}}z_(t){switch(t){case"left":return this.V_;case"right":return this.E_}return this.y_.has(t)?tt(this.y_.get(t))[0].Ft():null}m(){this.Qt().O_().u(this),this.V_.Ho().u(this),this.E_.Ho().u(this),this.Mo.forEach(t=>{t.m&&t.m()}),this.pa=this.pa.filter(t=>{let e=t.ta();return e.detached&&e.detached(),!1}),this.D_.p()}N_(){return this.k_}F_(t){this.k_=t}Qt(){return this.sn}nn(){return this.P_}$t(){return this.lo}W_(t){this.P_=t,this.H_()}Uo(t){this.lo=t,this.V_.Uo(t),this.E_.Uo(t),this.Mo.forEach(e=>{if(this.Zs(e)){let i=e.Ft();i!==null&&i.Uo(t)}}),this.H_()}U_(t){this.R_=t}j_(){return this.R_}q_(){return this.Mo.filter(Ka)}Pl(){return this.Mo}Zs(t){let e=t.Ft();return e===null||this.V_!==e&&this.E_!==e}r_(t,e,i){this.Y_(t,e,i?t.ln():this.Mo.length)}a_(t,e){let i=this.Mo.indexOf(t);Y(i!==-1,"removeDataSource: invalid data source"),this.Mo.splice(i,1),e||this.Mo.forEach((r,a)=>r._n(a));let n=S(t.Ft()).vl();if(this.y_.has(n)){let r=tt(this.y_.get(n)),a=r.indexOf(t);a!==-1&&(r.splice(a,1),r.length===0&&this.y_.delete(n))}let o=t.Ft();o&&o.Pl().indexOf(t)>=0&&(o.a_(t),this.K_(o)),this.Z_()}Xs(t){return t===this.V_?"left":t===this.E_?"right":"overlay"}G_(){return this.V_}X_(){return this.E_}J_(t,e){t.__(e)}Q_(t,e){t.u_(e),this.H_()}tu(t){t.c_()}iu(t,e){t.d_(e)}nu(t,e){t.f_(e),this.H_()}su(t){t.p_()}H_(){this.Mo.forEach(t=>{t.Nn()})}kn(){let[t,e]=this.eu(),i=null;return t.N().visible&&t.Pl().length!==0?i=t:e.N().visible&&e.Pl().length!==0?i=e:this.Mo.length!==0&&(i=this.Mo[0].Ft()),i===null&&(i=this.Gs()??t),i}Gs(){let[t,e]=this.eu();return t.N().visible?t:e.N().visible?e:null}K_(t){t!==null&&t.Lo()&&this.ru(t)}hu(t){let e=this.na.Ae();t.Eo({hs:!0}),e!==null&&t.g_(e),this.H_()}au(){this.ru(this.V_),this.ru(this.E_)}lu(){this.K_(this.V_),this.K_(this.E_),this.Mo.forEach(t=>{this.Zs(t)&&this.K_(t.Ft())}),this.H_(),this.sn.wr()}Dt(){return this.So===null&&(this.So=zl(this.Mo)),this.So}ou(){let t=this.Dt(),e=this.sn.uu()?._u,i=this.sn.N().hoveredSeriesOnTop,n=this.T_;if(n!==null&&n.Zh===t&&n.cu===e&&n.du===i)return n.fu;let o=(function(r,a,l){if(!l)return r;let h=r.indexOf(a);if(h===-1||h===r.length-1)return r;let c=[];for(let u=0;u<r.length;u++)u!==h&&c.push(r[u]);return c.push(r[h]),c})(t,e,i);return this.T_={Zh:t,cu:e,du:i,fu:o},o}pu(t,e){e=Je(e,0,this.Mo.length-1);let i=this.Mo.indexOf(t);Y(i!==-1,"setSeriesOrder: invalid data source"),this.Mo.splice(i,1),this.Mo.splice(e,0,t),this.Mo.forEach((n,o)=>n._n(o)),this.Z_();for(let n of[this.V_,this.E_])n.h_(),n.ml();this.sn.wr()}Vt(){return this.Dt().filter(Ka)}vu(){return this.D_}mu(){return this.I_}_l(t){this.pa.push(new sc(t))}ul(t){this.pa=this.pa.filter(e=>e.ta()!==t),t.detached&&t.detached(),this.sn.wr()}wu(){return this.pa}nl(t,e){return this.pa.map(i=>i.Qs(t,e)).filter(i=>i!==null)}ru(t){let e=t.M_();if(e&&e.length>0&&!this.na.Gi()){let i=this.na.Ae();i!==null&&t.g_(i)}t.Nn()}Y_(t,e,i){let n=this.z_(e);if(n===null&&(n=this.B_(e,this.sn.N().overlayPriceScales)),this.Mo.splice(i,0,t),!fs(e)){let o=this.y_.get(e)||[];o.push(t),this.y_.set(e,o)}t._n(i),n.r_(t),t.un(n),this.K_(n),this.Z_()}Z_(){this.So=null,this.T_=null}eu(){return this.sn.N().defaultVisiblePriceScaleId==="left"?[this.V_,this.E_]:[this.E_,this.V_]}A_(t,e,i){e.ue!==i.ue&&this.ru(t)}B_(t,e){let i=new Xn(t,El(e),this.sn.N().layout,this.sn.N().localization,this.sn.Xi());return i.Uo(this.$t()),i}};function Zn(s,t){return t===null||s.ee===2&&t.ee!==2||(t.ee!==2||s.ee===2)&&s.se!==t.se&&s.se<t.se}function kl(s){return{ie:s.ie,ne:s.ne}}function uc(s,t){return!t||s==="top"&&t!=="top"||s==="normal"&&t==="bottom"}function dc(s){return{se:s.distance??0,ee:s.hitTestPriority??(s.itemType==="marker"?2:0),re:s.itemType??"primitive",Mu:s.cursorStyle,ie:s.externalId}}function qi(s){return{_u:s._u,gu:kl(s.bu),Mu:s.bu.Mu,re:s.bu.re??"primitive"}}function mc(s,t,e,i){let n=null;for(let o of s){let r=o.Qs?.(t,e,i)??null;if(r===null){let a=o.Tt(i);r=a!==null&&a.Qs?a.Qs(t,e):null}if(r!==null){let a={Su:o,bu:r};(n===null||Zn(a.bu,n.bu))&&(n=a)}}return n}function pc(s){return s.jn!==void 0}function Al(s,t,e){let i=[s,...s.Dt()].reverse(),n=(function(a,l,h){let c,u,d;for(let m of a){let p=m.nl?.(l,h)??[];for(let g of p){let w=dc(g);(uc(g.zOrder,c?.zOrder)||g.zOrder===c?.zOrder&&u!==void 0&&Zn(w,u)||g.zOrder===c?.zOrder&&u===void 0)&&(c=g,u=w,d=m)}}return c&&d&&u?{bu:u,xu:c,_u:d}:null})(i,t,e);if(n?.xu.zOrder==="top")return qi(n);let o=null,r=null;for(let a of i){if(n&&n._u===a&&n.xu.zOrder!=="bottom"&&!n.xu.isBackground)return o??qi(n);if(pc(a)){let l=mc(a.jn(s),t,e,s);if(l!==null){let h={_u:a,Su:l.Su,gu:kl(l.bu),Mu:l.bu.Mu,re:l.bu.re??"primitive"};(o===null||Zn(l.bu,r))&&(o=h,r=l.bu)}}if(n&&n._u===a&&n.xu.zOrder!=="bottom"&&n.xu.isBackground)return o??qi(n)}return o!==null?o:n?.xu?qi(n):null}var Jn=class{constructor(t,e,i=50){this.Vs=0,this.Bs=1,this.Es=1,this.Ls=new Map,this.As=new Map,this.Cu=t,this.yu=e,this.zs=i}Pu(t){let e=t.time,i=this.yu.cacheKey(e),n=this.Ls.get(i);if(n!==void 0)return n.ku;if(this.Vs===this.zs){let r=this.As.get(this.Es);this.As.delete(this.Es),this.Ls.delete(tt(r)),this.Es++,this.Vs--}let o=this.Cu(t);return this.Ls.set(i,{ku:o,Ws:this.Bs}),this.As.set(this.Bs,i),this.Vs++,this.Bs++,o}},ie=class{constructor(t,e){Y(t<=e,"right should be >= left"),this.Tu=t,this.Ru=e}Fa(){return this.Tu}bi(){return this.Ru}Du(){return this.Ru-this.Tu+1}Oe(t){return this.Tu<=t&&t<=this.Ru}Xe(t){return this.Tu===t.Fa()&&this.Ru===t.bi()}};function ja(s,t){return s===null||t===null?s===t:s.Xe(t)}var to=class{constructor(){this.Iu=new Map,this.Ls=null,this.Vu=!1}Bu(t){this.Vu=t,this.Ls=null}Eu(t,e){this.Au(e),this.Ls=null;for(let i=e;i<t.length;++i){let n=t[i],o=this.Iu.get(n.timeWeight);o===void 0&&(o=[],this.Iu.set(n.timeWeight,o)),o.push({index:i,time:n.time,weight:n.timeWeight,originalTime:n.originalTime})}}Lu(t,e,i,n,o){let r=Math.ceil(e/t);return this.Ls!==null&&this.Ls.zu===r&&o===this.Ls.Ou&&i===this.Ls.Nu||(this.Ls={Ou:o,Nu:i,Ll:this.Fu(r,i,n),zu:r}),this.Ls.Ll}Au(t){if(t===0)return void this.Iu.clear();let e=[];this.Iu.forEach((i,n)=>{t<=i[0].index?e.push(n):i.splice(ne(i,t,o=>o.index<t),1/0)});for(let i of e)this.Iu.delete(i)}Fu(t,e,i){let n=[],o=r=>!e||i.has(r.index);for(let r of Array.from(this.Iu.keys()).sort((a,l)=>l-a)){if(!this.Iu.get(r))continue;let a=n;n=[];let l=a.length,h=0,c=tt(this.Iu.get(r)),u=c.length,d=1/0,m=-1/0;for(let p=0;p<u;p++){let g=c[p],w=g.index;for(;h<l;){let v=a[h],x=v.index;if(!(x<w&&o(v))){d=x;break}h++,n.push(v),m=x,d=1/0}if(d-w>=t&&w-m>=t&&o(g))n.push(g),m=w;else if(this.Vu)return a}for(;h<l;h++)o(a[h])&&n.push(a[h])}return n}},ye=class s{constructor(t){this.Wu=t}Hu(){return this.Wu===null?null:new ie(Math.floor(this.Wu.Fa()),Math.ceil(this.Wu.bi()))}Uu(){return this.Wu}static $u(){return new s(null)}};function fc(s,t){return s.weight>t.weight?s:t}var eo=class{constructor(t,e,i,n){this.P_=0,this.ju=null,this.qu=[],this.yo=null,this.Co=null,this.Yu=new to,this.Ku=new Map,this.Zu=ye.$u(),this.Gu=!0,this.Xu=new B,this.Ju=new B,this.Qu=new B,this.tc=null,this.nc=0,this.sc=null,this.ec=new Map,this.rc=-1,this.hc=[],this.ac=1,this.yn=e,this.Ro=i,this.lc=e.rightOffset,this.oc=e.barSpacing,this.sn=t,this._c(e),this.yu=n,this.uc(),this.Yu.Bu(e.uniformDistribution),this.cc(),this.dc()}N(){return this.yn}fc(t){it(this.Ro,t),this.vc(),this.uc()}mr(t){it(this.yn,t),this.yn.fixLeftEdge&&this.mc(),this.yn.fixRightEdge&&this.wc(),t.barSpacing!==void 0&&this.sn.Ms(t.barSpacing),t.rightOffset!==void 0&&this.sn.gs(t.rightOffset),this._c(t),t.minBarSpacing===void 0&&t.maxBarSpacing===void 0||this.sn.Ms(t.barSpacing??this.oc),t.ignoreWhitespaceIndices!==void 0&&t.ignoreWhitespaceIndices!==this.yn.ignoreWhitespaceIndices&&this.dc(),this.vc(),this.uc(),t.enableConflation===void 0&&t.conflationThresholdFactor===void 0||this.cc(),this.Qu.p()}Rn(t){return this.qu[t]?.time??null}en(t){return this.qu[t]??null}Mc(t,e){if(this.qu.length<1)return null;if(this.yu.key(t)>this.yu.key(this.qu[this.qu.length-1].time))return e?this.qu.length-1:null;let i=ne(this.qu,this.yu.key(t),(n,o)=>this.yu.key(n.time)<o);return this.yu.key(t)<this.yu.key(this.qu[i].time)?e?i:null:i}Gi(){return this.P_===0||this.qu.length===0||this.ju===null}gc(){return this.qu.length>0}Ae(){return this.bc(),this.Zu.Hu()}Sc(){return this.bc(),this.Zu.Uu()}xc(){let t=this.Ae();if(t===null)return null;let e={from:t.Fa(),to:t.bi()};return this.Cc(e)}Cc(t){let e=Math.round(t.from),i=Math.round(t.to),n=S(this.yc()),o=S(this.Pc());return{from:S(this.en(Math.max(n,e))),to:S(this.en(Math.min(o,i)))}}kc(t){return{from:S(this.Mc(t.from,!0)),to:S(this.Mc(t.to,!0))}}nn(){return this.P_}W_(t){if(!isFinite(t)||t<=0||this.P_===t)return;let e=this.Sc(),i=this.P_;if(this.P_=t,this.Gu=!0,this.yn.lockVisibleTimeRangeOnResize&&i!==0){let n=this.oc*t/i;this.oc=n}if(this.yn.fixLeftEdge&&e!==null&&e.Fa()<=0){let n=i-t;this.lc-=Math.round(n/this.oc)+1,this.Gu=!0}this.Tc(),this.Rc()}jt(t){if(this.Gi()||!si(t))return 0;let e=this.Dc()+this.lc-t;return this.P_-(e+.5)*this.oc-1}Ic(t,e){let i=this.Dc(),n=e===void 0?0:e.from,o=e===void 0?t.length:e.to;for(let r=n;r<o;r++){let a=t[r].wt,l=i+this.lc-a,h=this.P_-(l+.5)*this.oc-1;t[r]._t=h}}Vc(t,e){let i=Math.ceil(this.Bc(t));return e&&this.yn.ignoreWhitespaceIndices&&!this.Ec(i)?this.Ac(i):i}gs(t){this.Gu=!0,this.lc=t,this.Rc(),this.sn.Lc(),this.sn.wr()}zc(t){this.tc!==null&&(this.tc.Oc-=t);let e=this.lc;this.gs(e-t),this.nc+=e-this.lc}Nc(){return this.lc+this.nc}wl(){return this.oc}Ms(t){let e=this.oc;if(this.Fc(t),this.yn.rightOffsetPixels!==void 0&&e!==0){let i=this.lc*e/this.oc;this.lc=i}this.Rc(),this.sn.Lc(),this.sn.wr()}Oc(){return this.lc}Ll(){if(this.Gi())return null;if(this.sc!==null)return this.sc;let t=this.oc,e=5*(this.sn.N().layout.fontSize+4)/8*(this.yn.tickMarkMaxCharacterLength||8),i=Math.round(e/t),n=S(this.Ae()),o=Math.max(n.Fa(),n.Fa()-i),r=Math.max(n.bi(),n.bi()-i),a=this.Yu.Lu(t,e,this.yn.ignoreWhitespaceIndices,this.ec,this.rc),l=this.yc()+i,h=this.Pc()-i,c=this.Wc(),u=this.yn.fixLeftEdge||c,d=this.yn.fixRightEdge||c,m=0;for(let p of a){if(!(o<=p.index&&p.index<=r))continue;let g;m<this.hc.length?(g=this.hc[m],g.coord=this.jt(p.index),g.label=this.Hc(p),g.weight=p.weight):(g={needAlignCoordinate:!1,coord:this.jt(p.index),label:this.Hc(p),weight:p.weight},this.hc.push(g)),this.oc>e/2&&!c?g.needAlignCoordinate=!1:g.needAlignCoordinate=u&&p.index<=l||d&&p.index>=h,m++}return this.hc.length=m,this.sc=this.hc,this.hc}Uc(){let t;this.Gu=!0,this.Ms(this.yn.barSpacing),t=this.yn.rightOffsetPixels!==void 0?this.yn.rightOffsetPixels/this.wl():this.yn.rightOffset,this.gs(t)}$c(t){this.Gu=!0,this.ju=t,this.Rc(),this.mc()}jc(t,e){let i=this.Bc(t),n=this.wl(),o=n+e*(n/10);this.Ms(o),this.yn.rightBarStaysOnScroll||this.gs(this.Oc()+(i-this.Bc(t)))}__(t){this.yo&&this.p_(),this.Co===null&&this.tc===null&&(this.Gi()||(this.Co=t,this.qc()))}u_(t){if(this.tc===null)return;let e=Je(this.P_-t,0,this.P_),i=Je(this.P_-S(this.Co),0,this.P_);e!==0&&i!==0&&this.Ms(this.tc.wl*e/i)}c_(){this.Co!==null&&(this.Co=null,this.Yc())}d_(t){this.yo===null&&this.tc===null&&(this.Gi()||(this.yo=t,this.qc()))}f_(t){if(this.yo===null)return;let e=(this.yo-t)/this.wl();this.lc=S(this.tc).Oc+e,this.Gu=!0,this.Rc()}p_(){this.yo!==null&&(this.yo=null,this.Yc())}Kc(){this.Zc(this.yn.rightOffset)}Zc(t,e=400){if(!isFinite(t))throw new RangeError("offset is required and must be finite number");if(!isFinite(e)||e<=0)throw new RangeError("animationDuration (optional) must be finite positive number");let i=this.lc,n=performance.now();this.sn.ps({Gc:o=>(o-n)/e>=1,Xc:o=>{let r=Math.max(0,(o-n)/e);return r>=1?t:i+(t-i)*r},sr:o=>{let r=(performance.now()-n)/e;r<1&&(i-=o/(1-r))}})}Pt(t,e){this.Gu=!0,this.qu=t,this.Yu.Eu(t,e),this.Rc()}Jc(){return this.Xu}Qc(){return this.Ju}td(){return this.Qu}Dc(){return this.ju||0}nd(t,e){let i=t.Du(),n=e&&this.yn.rightOffsetPixels||0;this.Fc((this.P_-n)/i),this.lc=t.bi()-this.Dc(),e&&(this.lc=n?n/this.wl():this.yn.rightOffset),this.Rc(),this.Gu=!0,this.sn.Lc(),this.sn.wr()}sd(){let t=this.yc(),e=this.Pc();if(t===null||e===null)return;let i=!this.yn.rightOffsetPixels&&this.yn.rightOffset||0;this.nd(new ie(t,e+i),!0)}ed(t){let e=new ie(t.from,t.to);this.nd(e)}rn(t){return this.Ro.timeFormatter!=null?this.Ro.timeFormatter(t.originalTime):this.yu.formatHorzItem(t.time)}dc(){if(!this.yn.ignoreWhitespaceIndices)return;this.ec.clear();let t=this.sn.Jn();for(let e of t)for(let i of e.pl())this.ec.set(i,!0);this.rc++}rd(){return this.ac}xl(){let t=1/(window.devicePixelRatio||1),e=this.yn.minBarSpacing;if(e>=t)return[1];let i=[1],n=2;for(;n<=512;)e<t/n&&i.push(n),n*=2;return i}Wc(){let t=this.sn.N().handleScroll,e=this.sn.N().handleScale;return!(t.horzTouchDrag||t.mouseWheel||t.pressedMouseMove||t.vertTouchDrag||e.axisDoubleClickReset.time||e.axisPressedMouseMove.time||e.mouseWheel||e.pinch)}yc(){return this.qu.length===0?null:0}Pc(){return this.qu.length===0?null:this.qu.length-1}hd(t){return(this.P_-1-t)/this.oc}Bc(t){let e=this.hd(t),i=this.Dc()+this.lc-e;return Math.round(1e6*i)/1e6}Fc(t){let e=this.oc;this.oc=t,this.Tc(),e!==this.oc&&(this.Gu=!0,this.ad(),this.cc())}bc(){if(!this.Gu)return;if(this.Gu=!1,this.Gi())return void this.ld(ye.$u());let t=this.Dc(),e=this.P_/this.oc,i=this.lc+t,n=new ie(i-e+1,i);this.ld(new ye(n))}Tc(){let t=Je(this.oc,this.od(),this._d());this.oc!==t&&(this.oc=t,this.Gu=!0)}_d(){return this.yn.maxBarSpacing>0?this.yn.maxBarSpacing:.5*this.P_}od(){return this.yn.fixLeftEdge&&this.yn.fixRightEdge&&this.qu.length!==0?this.P_/this.qu.length:this.yn.minBarSpacing}cc(){if(!this.yn.enableConflation)return void(this.ac=1);let t=1/(window.devicePixelRatio||1)*(this.yn.conflationThresholdFactor??1);if(this.oc>=t)return void(this.ac=1);let e=t/this.oc,i=Math.pow(2,Math.floor(Math.log2(e)));this.ac=Math.min(i,512)}Rc(){let t=this.ud();t!==null&&this.lc<t&&(this.lc=t,this.Gu=!0);let e=this.dd();this.lc>e&&(this.lc=e,this.Gu=!0)}ud(){let t=this.yc(),e=this.ju;return t===null||e===null?null:t-e-1+(this.yn.fixLeftEdge?this.P_/this.oc:Math.min(2,this.qu.length,this.P_/this.oc))}dd(){return this.yn.fixRightEdge?0:this.P_/this.oc-Math.min(2,this.qu.length,this.P_/this.oc)}qc(){this.tc={wl:this.wl(),Oc:this.Oc()}}Yc(){this.tc=null}Hc(t){let e=this.Ku.get(t.weight);return e===void 0&&(e=new Jn(i=>this.fd(i),this.yu),this.Ku.set(t.weight,e)),e.Pu(t)}fd(t){return this.yu.formatTickmark(t,this.Ro)}ld(t){let e=this.Zu;this.Zu=t,ja(e.Hu(),this.Zu.Hu())||this.Xu.p(),ja(e.Uu(),this.Zu.Uu())||this.Ju.p(),this.ad()}ad(){this.sc=null}vc(){this.ad(),this.Ku.clear()}uc(){this.yu.updateFormatter(this.Ro)}mc(){if(!this.yn.fixLeftEdge)return;let t=this.yc();if(t===null)return;let e=this.Ae();if(e===null)return;let i=e.Fa()-t;if(i<0){let n=this.lc-i-1;this.gs(n)}this.Tc()}wc(){this.Rc(),this.Tc()}Ec(t){return!this.yn.ignoreWhitespaceIndices||this.ec.get(t)||!1}Ac(t){let e=(function*(n){let o=Math.round(n),r=o<n,a=1;for(;;)r?(yield o+a,yield o-a):(yield o-a,yield o+a),a++})(t),i=this.Pc();for(;i;){let n=e.next().value;if(this.ec.get(n))return n;if(n<0||n>i)break}return t}_c(t){if(t.rightOffsetPixels!==void 0){let e=t.rightOffsetPixels/(t.barSpacing||this.oc);this.sn.gs(e)}}},Ga,Ya,Xa,ri,Za;(function(s){s[s.OnTouchEnd=0]="OnTouchEnd",s[s.OnNextTap=1]="OnNextTap"})(Ga||(Ga={}));var io=class{constructor(t,e,i){this.pd=null,this.vd=[],this.md=[],this.wd=null,this.P_=0,this.Md=null,this.gd=new B,this.bd=new B,this.Sd=null,this.xd=t,this.yn=e,this.yu=i,this.Do=new vn(this.yn.layout.colorParsers),this.Cd=new gn(this),this.na=new eo(this,e.timeScale,this.yn.localization,i),this.Ct=new _n(this,e.crosshair),this.yd=new Kn(e.crosshair),e.addDefaultPane&&(this.Pd(0),this.vd[0].F_(2)),this.kd=this.Td(0),this.Rd=this.Td(1)}Ta(){this.Dd(X.ys())}wr(){this.Dd(X.Cs())}Ka(){this.Dd(new X(1))}Ra(t){let e=this.Id(t);this.Dd(e)}uu(){return this.Md}Vd(t){if(this.Md?._u===t?._u&&this.Md?.gu?.ie===t?.gu?.ie&&this.Md?.gu?.ne===t?.gu?.ne&&this.Md?.Mu===t?.Mu&&this.Md?.re===t?.re)return;let e=this.Md;this.Md=t,e!==null&&this.Ra(e._u),t!==null&&t._u!==e?._u&&this.Ra(t._u)}N(){return this.yn}mr(t){it(this.yn,t),this.vd.forEach(e=>e.L_(t)),t.timeScale!==void 0&&this.na.mr(t.timeScale),t.localization!==void 0&&this.na.fc(t.localization),(t.leftPriceScale||t.rightPriceScale)&&this.gd.p(),this.kd=this.Td(0),this.Rd=this.Td(1),this.Ta()}Bd(t,e,i=0){let n=this.vd[i];if(n===void 0)return;if(t==="left")return it(this.yn,{leftPriceScale:e}),n.L_({leftPriceScale:e}),this.gd.p(),void this.Ta();if(t==="right")return it(this.yn,{rightPriceScale:e}),n.L_({rightPriceScale:e}),this.gd.p(),void this.Ta();let o=this.Ed(t,i);o!==null&&(o.Ft.mr(e),this.gd.p())}Ed(t,e){let i=this.vd[e];if(i===void 0)return null;let n=i.z_(t);return n!==null?{Kn:i,Ft:n}:null}Et(){return this.na}Zn(){return this.vd}Ad(){return this.Ct}Ld(){return this.bd}zd(t,e){t.Uo(e),this.Lc()}W_(t){this.P_=t,this.na.W_(this.P_),this.vd.forEach(e=>e.W_(t)),this.Lc()}Od(t){this.vd.length!==1&&(Y(t>=0&&t<this.vd.length,"Invalid pane index"),this.vd.splice(t,1),this.Ta())}Nd(t,e){if(this.vd.length<2)return;Y(t>=0&&t<this.vd.length,"Invalid pane index");let i=this.vd[t],n=this.vd.reduce((u,d)=>u+d.N_(),0),o=this.vd.reduce((u,d)=>u+d.$t(),0),r=o-30*(this.vd.length-1);e=Math.min(r,Math.max(30,e));let a=n/o,l=i.$t();i.F_(e*a);let h=e-l,c=this.vd.length-1;for(let u of this.vd)if(u!==i){let d=Math.min(r,Math.max(30,u.$t()-h/c));h-=u.$t()-d,c-=1;let m=d*a;u.F_(m)}this.Ta()}Fd(t,e){Y(t>=0&&t<this.vd.length&&e>=0&&e<this.vd.length,"Invalid pane index");let i=this.vd[t],n=this.vd[e];this.vd[t]=n,this.vd[e]=i,this.Ta()}Wd(t,e){if(Y(t>=0&&t<this.vd.length&&e>=0&&e<this.vd.length,"Invalid pane index"),t===e)return;let[i]=this.vd.splice(t,1);this.vd.splice(e,0,i),this.Ta()}J_(t,e,i){t.J_(e,i)}Q_(t,e,i){t.Q_(e,i),this.Da(),this.Dd(this.Hd(t,2))}tu(t,e){t.tu(e),this.Dd(this.Hd(t,2))}iu(t,e,i){e.Lo()||t.iu(e,i)}nu(t,e,i){e.Lo()||(t.nu(e,i),this.Da(),this.Dd(this.Hd(t,2)))}su(t,e){e.Lo()||(t.su(e),this.Dd(this.Hd(t,2)))}hu(t,e){t.hu(e),this.Dd(this.Hd(t,2))}Ud(t){this.na.__(t)}$d(t,e){let i=this.Et();if(i.Gi()||e===0)return;let n=i.nn();t=Math.max(1,Math.min(t,n)),i.jc(t,e),this.Lc()}jd(t){this.qd(0),this.Yd(t),this.Kd()}Zd(t){this.na.u_(t),this.Lc()}Gd(){this.na.c_(),this.wr()}qd(t){this.na.d_(t)}Yd(t){this.na.f_(t),this.Lc()}Kd(){this.na.p_(),this.wr()}Jn(){return this.md}Wn(){return this.wd===null&&(this.wd=this.md.filter(t=>t.It())),this.wd}ka(){this.wd=null}Xd(t,e,i,n,o){this.Ct.In(t,e);let r=NaN,a=this.na.Vc(t,!0),l=this.na.Ae();l!==null&&(a=Math.min(Math.max(l.Fa(),a),l.bi())),a=this.Ct.Fn(a);let h=n.kn(),c=h.Lt();if(c!==null&&(r=h.Tn(e,c)),r=this.yd.yl(r,a,n),this.Ct.An(a,r,n),this.Ka(),!o){let u=Al(n,t,e);this.Vd(u&&{_u:u._u,gu:u.gu,Mu:u.Mu||null,re:u.re}),this.bd.p(this.Ct.Bt(),{x:t,y:e},i)}}Jd(t,e,i){let n=i.kn(),o=n.Lt(),r=n.Nt(t,S(o)),a=this.na.Mc(e,!0),l=this.na.jt(S(a));this.Xd(l,r,null,i,!0)}Qd(t){this.Ad().zn(),this.Ka(),t||this.bd.p(null,null,null)}Da(){let t=this.Ct.Kn();if(t!==null){let e=this.Ct.Bn(),i=this.Ct.En();this.Xd(e,i,null,t)}this.Ct.Nn()}tf(t,e,i){let n=this.na.Rn(0);e!==void 0&&i!==void 0&&this.na.Pt(e,i);let o=this.na.Rn(0),r=this.na.Dc(),a=this.na.Ae();if(a!==null&&n!==null&&o!==null){let l=a.Oe(r),h=this.yu.key(n)>this.yu.key(o),c=t!==null&&t>r&&!h,u=this.na.N().allowShiftVisibleRangeOnWhitespaceReplacement,d=l&&(i!==void 0||u)&&this.na.N().shiftVisibleRangeOnNewBar;if(c&&!d){let m=t-r;return this.na.$c(t),this.na.zc(m),void this.if(m)}}this.na.$c(t)}Ea(t){t!==null&&t.lu()}Ks(t){if((function(i){return i instanceof oi})(t))return t;let e=this.vd.find(i=>i.Dt().includes(t));return e===void 0?null:e}Lc(){this.vd.forEach(t=>t.lu()),this.Da()}m(){this.vd.forEach(t=>t.m()),this.vd.length=0,this.yn.localization.priceFormatter=void 0,this.yn.localization.percentageFormatter=void 0,this.yn.localization.timeFormatter=void 0}nf(){return this.Cd}Js(){return this.Cd.N()}O_(){return this.gd}sf(t,e){let i=this.Pd(e);this.ef(t,i),this.md.push(t),this.ka(),this.md.length===1?this.Ta():this.wr()}rf(t){let e=this.Ks(t),i=this.md.indexOf(t);Y(i!==-1,"Series not found");let n=S(e);this.md.splice(i,1),n.a_(t),t.m&&t.m(),this.ka(),this.na.dc(),this.hf(n)}Pa(t,e){let i=S(this.Ks(t));i.a_(t,!0),i.r_(t,e,!0)}sd(){let t=X.Cs();t.us(),this.Dd(t)}af(t){let e=X.Cs();e.fs(t),this.Dd(e)}ws(){let t=X.Cs();t.ws(),this.Dd(t)}Ms(t){let e=X.Cs();e.Ms(t),this.Dd(e)}gs(t){let e=X.Cs();e.gs(t),this.Dd(e)}ps(t){this.pd=t;let e=X.Cs();e.ps(t),this.Dd(e)}cs(){this.pd=null;let t=X.Cs();t.cs(),this.Dd(t)}lf(){let t=this.yn.defaultVisiblePriceScaleId,e=this.yn.leftPriceScale.visible;return e!==this.yn.rightPriceScale.visible?e?"left":"right":t}_f(t,e){if(Y(e>=0,"Index should be greater or equal to 0"),e===this.uf(t))return;let i=S(this.Ks(t));i.a_(t);let n=this.Pd(e);this.ef(t,n);let o=!1;i.Pl().length===0&&(o=this.hf(i)),o||this.Ta()}cf(){return this.Rd}$(){return this.kd}Ut(t){let e=this.Rd,i=this.kd;if(e===i)return e;if(t=Math.max(0,Math.min(100,Math.round(100*t))),this.Sd===null||this.Sd.oh!==i||this.Sd._h!==e)this.Sd={oh:i,_h:e,df:new Map};else{let o=this.Sd.df.get(t);if(o!==void 0)return o}let n=this.Do.tt(i,e,t/100);return this.Sd.df.set(t,n),n}ff(t){return this.vd.indexOf(t)}Xi(){return this.Do}pf(){return this.vf()}vf(t){let e=new oi(this.na,this);this.vd.push(e);let i=t??this.vd.length-1,n=X.ys();return n.es(i,{rs:0,hs:!0}),this.Dd(n),e}Pd(t){return Y(t>=0,"Index should be greater or equal to 0"),(t=Math.min(this.vd.length,t))<this.vd.length?this.vd[t]:this.vf(t)}uf(t){return this.vd.findIndex(e=>e.q_().includes(t))}Hd(t,e){let i=new X(e);if(t!==null){let n=this.vd.indexOf(t);i.es(n,{rs:e})}return i}Id(t,e){return e===void 0&&(e=2),this.Hd(this.Ks(t),e)}Dd(t){this.xd&&this.xd(t),this.vd.forEach(e=>e.mu().Mr().Pt())}ef(t,e){let i=t.N().priceScaleId,n=i!==void 0?i:this.lf();e.r_(t,n),fs(n)||t.mr(t.N())}Td(t){let e=this.yn.layout;return e.background.type==="gradient"?t===0?e.background.topColor:e.background.bottomColor:e.background.color}hf(t){return!t.j_()&&t.Pl().length===0&&this.vd.length>1&&(this.vd.splice(this.ff(t),1),this.Ta(),!0)}if(t){this.pd!==null&&this.pd.sr(t)}};function Rl(s){if(s>=1)return 0;let t=0;for(;t<8;t++){let e=Math.round(s);if(Math.abs(e-s)<1e-8)return t;s*=10}return t}function so(s){return!xe(s)&&!ai(s)}function Tl(s){return xe(s)}(function(s){s[s.Disabled=0]="Disabled",s[s.Continuous=1]="Continuous",s[s.OnDataUpdate=2]="OnDataUpdate"})(Ya||(Ya={})),(function(s){s[s.LastBar=0]="LastBar",s[s.LastVisible=1]="LastVisible"})(Xa||(Xa={})),(function(s){s.Solid="solid",s.VerticalGradient="gradient"})(ri||(ri={})),(function(s){s[s.Year=0]="Year",s[s.Month=1]="Month",s[s.DayOfMonth=2]="DayOfMonth",s[s.Time=3]="Time",s[s.TimeWithSeconds=4]="TimeWithSeconds"})(Za||(Za={}));var Ja=s=>s.getUTCFullYear();function gc(s,t,e){return t.replace(/yyyy/g,(i=>At(Ja(i),4))(s)).replace(/yy/g,(i=>At(Ja(i)%100,2))(s)).replace(/MMMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"long"}))(s,e)).replace(/MMM/g,((i,n)=>new Date(i.getUTCFullYear(),i.getUTCMonth(),1).toLocaleString(n,{month:"short"}))(s,e)).replace(/MM/g,(i=>At((n=>n.getUTCMonth()+1)(i),2))(s)).replace(/dd/g,(i=>At((n=>n.getUTCDate())(i),2))(s))}var as=class{constructor(t="yyyy-MM-dd",e="default"){this.mf=t,this.wf=e}Pu(t){return gc(t,this.mf,this.wf)}},no=class{constructor(t){this.Mf=t||"%h:%m:%s"}Pu(t){return this.Mf.replace("%h",At(t.getUTCHours(),2)).replace("%m",At(t.getUTCMinutes(),2)).replace("%s",At(t.getUTCSeconds(),2))}},vc={gf:"yyyy-MM-dd",bf:"%h:%m:%s",Sf:" ",xf:"default"},oo=class{constructor(t={}){let e={...vc,...t};this.Cf=new as(e.gf,e.xf),this.yf=new no(e.bf),this.Pf=e.Sf}Pu(t){return`${this.Cf.Pu(t)}${this.Pf}${this.yf.Pu(t)}`}};function Di(s){return 60*s*60*1e3}function nn(s){return 60*s*1e3}var Vi=[{kf:(tl=1,1e3*tl),Tf:10},{kf:nn(1),Tf:20},{kf:nn(5),Tf:21},{kf:nn(30),Tf:22},{kf:Di(1),Tf:30},{kf:Di(3),Tf:31},{kf:Di(6),Tf:32},{kf:Di(12),Tf:33}],tl;function el(s,t){if(s.getUTCFullYear()!==t.getUTCFullYear())return 70;if(s.getUTCMonth()!==t.getUTCMonth())return 60;if(s.getUTCDate()!==t.getUTCDate())return 50;for(let e=Vi.length-1;e>=0;--e)if(Math.floor(t.getTime()/Vi[e].kf)!==Math.floor(s.getTime()/Vi[e].kf))return Vi[e].Tf;return 0}function on(s){let t=s;if(ai(s)&&(t=Ao(s)),!so(t))throw new Error("time must be of type BusinessDay");let e=new Date(Date.UTC(t.year,t.month-1,t.day,0,0,0,0));return{Rf:Math.round(e.getTime()/1e3),Df:t}}function il(s){if(!Tl(s))throw new Error("time must be of type isUTCTimestamp");return{Rf:s}}var wc=/^\d\d\d\d-\d\d-\d\d$/;function Ao(s){if(!wc.test(s))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);let t=new Date(s);if(isNaN(t.getTime()))throw new Error(`Invalid date string=${s}, expected format=yyyy-mm-dd`);return{day:t.getUTCDate(),month:t.getUTCMonth()+1,year:t.getUTCFullYear()}}function sl(s){ai(s.time)&&(s.time=Ao(s.time))}var ls=class{options(){return this.yn}setOptions(t){this.yn=t,this.updateFormatter(t.localization)}preprocessData(t){Array.isArray(t)?(function(e){e.forEach(sl)})(t):sl(t)}createConverterToInternalObj(t){return S((function(e){return e.length===0?null:so(e[0].time)||ai(e[0].time)?on:il})(t))}key(t){return typeof t=="object"&&"Rf"in t?t.Rf:this.key(this.convertHorzItemToInternal(t))}cacheKey(t){let e=t;return e.Df===void 0?new Date(1e3*e.Rf).getTime():new Date(Date.UTC(e.Df.year,e.Df.month-1,e.Df.day)).getTime()}convertHorzItemToInternal(t){return Tl(e=t)?il(e):so(e)?on(e):on(Ao(e));var e}updateFormatter(t){if(!this.yn)return;let e=t.dateFormat;this.yn.timeScale.timeVisible?this.If=new oo({gf:e,bf:this.yn.timeScale.secondsVisible?"%h:%m:%s":"%h:%m",Sf:"   ",xf:t.locale}):this.If=new as(e,t.locale)}formatHorzItem(t){let e=t;return this.If.Pu(new Date(1e3*e.Rf))}formatTickmark(t,e){let i=(function(o,r,a){switch(o){case 0:case 10:return r?a?4:3:2;case 20:case 21:case 22:case 30:case 31:case 32:case 33:return r?3:2;case 50:return 2;case 60:return 1;case 70:return 0}})(t.weight,this.yn.timeScale.timeVisible,this.yn.timeScale.secondsVisible),n=this.yn.timeScale;if(n.tickMarkFormatter!==void 0){let o=n.tickMarkFormatter(t.originalTime,i,e.locale);if(o!==null)return o}return(function(o,r,a){let l={timeZone:"UTC"};switch(r){case 0:l.year="numeric";break;case 1:l.month="short";break;case 2:l.day="numeric";break;case 3:l.hour12=!1,l.hour="2-digit",l.minute="2-digit";break;case 4:l.hour12=!1,l.hour="2-digit",l.minute="2-digit",l.second="2-digit"}return(o.Df===void 0?new Date(1e3*o.Rf):new Date(Date.UTC(o.Df.year,o.Df.month-1,o.Df.day))).toLocaleString(a,l)})(t.time,i,e.locale)}maxTickMarkWeight(t){let e=t.reduce(fc,t[0]).weight;return e>30&&e<50&&(e=30),e}fillWeightsForPoints(t,e){(function(i,n=0){if(i.length===0)return;let o=n===0?null:i[n-1].time.Rf,r=o!==null?new Date(1e3*o):null,a=0;for(let l=n;l<i.length;++l){let h=i[l],c=new Date(1e3*h.time.Rf);r!==null&&(h.timeWeight=el(c,r)),a+=h.time.Rf-(o||h.time.Rf),o=h.time.Rf,r=c}if(n===0&&i.length>1){let l=Math.ceil(a/(i.length-1)),h=new Date(1e3*(i[0].time.Rf-l));i[0].timeWeight=el(new Date(1e3*i[0].time.Rf),h)}})(t,e)}static Vf(t){return it({localization:{dateFormat:"dd MMM 'yy"}},t??{})}},Le=typeof window<"u";function nl(){return!!Le&&window.navigator.userAgent.toLowerCase().indexOf("firefox")>-1}function rn(){return!!Le&&/iPhone|iPad|iPod/.test(window.navigator.platform)}function bc(s,t){switch(s){case"custom":return t!==void 0?"custom-object":"series";case"price-line":return"custom-price-line";case"marker":return"series-marker";case"primitive":return"primitive";default:return"series"}}function ro(s){return s+s%2}function yc(s){Le&&window.chrome!==void 0&&s.addEventListener("mousedown",t=>{if(t.button===1)return t.preventDefault(),!1})}var ze=class{constructor(t,e,i){this.Bf=0,this.Ef=null,this.Af={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Lf=0,this.zf=null,this.Of={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY},this.Nf=null,this.Ff=!1,this.Wf=null,this.Hf=null,this.Uf=!1,this.$f=!1,this.jf=!1,this.qf=null,this.Yf=null,this.Kf=null,this.Zf=null,this.Gf=null,this.Xf=null,this.Jf=null,this.Qf=0,this.tp=!1,this.ip=!1,this.np=!1,this.sp=0,this.ep=null,this.rp=!rn(),this.hp=n=>{this.ap(n)},this.lp=n=>{if(this.op(n)){let o=this._p(n);if(++this.Lf,this.zf&&this.Lf>1){let{up:r}=this.cp(xt(n),this.Of);r<30&&!this.jf&&this.dp(o,this.pp.fp),this.vp()}}else{let o=this._p(n);if(++this.Bf,this.Ef&&this.Bf>1){let{up:r}=this.cp(xt(n),this.Af);r<5&&!this.$f&&this.mp(o,this.pp.wp),this.Mp()}}},this.gp=t,this.pp=e,this.yn=i,this.bp()}m(){this.qf!==null&&(this.qf(),this.qf=null),this.Yf!==null&&(this.Yf(),this.Yf=null),this.Zf!==null&&(this.Zf(),this.Zf=null),this.Gf!==null&&(this.Gf(),this.Gf=null),this.Xf!==null&&(this.Xf(),this.Xf=null),this.Kf!==null&&(this.Kf(),this.Kf=null),this.Sp(),this.Mp()}xp(t){this.Zf&&this.Zf();let e=this.Cp.bind(this);if(this.Zf=()=>{this.gp.removeEventListener("mousemove",e)},this.gp.addEventListener("mousemove",e),this.op(t))return;let i=this._p(t);this.mp(i,this.pp.yp),this.rp=!0}Mp(){this.Ef!==null&&clearTimeout(this.Ef),this.Bf=0,this.Ef=null,this.Af={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}vp(){this.zf!==null&&clearTimeout(this.zf),this.Lf=0,this.zf=null,this.Of={_t:Number.NEGATIVE_INFINITY,ut:Number.POSITIVE_INFINITY}}Cp(t){if(this.np||this.Hf!==null||this.op(t))return;let e=this._p(t);this.mp(e,this.pp.Pp),this.rp=!0}kp(t){let e=an(t.changedTouches,S(this.ep));if(e===null||(this.sp=Wi(t),this.Jf!==null)||this.ip)return;this.tp=!0;let i=this.cp(xt(e),S(this.Hf)),{Tp:n,Rp:o,up:r}=i;if(this.Uf||!(r<5)){if(!this.Uf){let a=.5*n,l=o>=a&&!this.yn.Dp(),h=a>o&&!this.yn.Ip();l||h||(this.ip=!0),this.Uf=!0,this.jf=!0,this.Sp(),this.vp()}if(!this.ip){let a=this._p(t,e);this.dp(a,this.pp.Vp),ge(t)}}}Bp(t){if(t.button!==0)return;let e=this.cp(xt(t),S(this.Wf)),{up:i}=e;if(i>=5&&(this.$f=!0,this.Mp()),this.$f){let n=this._p(t);this.mp(n,this.pp.Ep)}}cp(t,e){let i=Math.abs(e._t-t._t),n=Math.abs(e.ut-t.ut);return{Tp:i,Rp:n,up:i+n}}Ap(t){let e=an(t.changedTouches,S(this.ep));if(e===null&&t.touches.length===0&&(e=t.changedTouches[0]),e===null)return;this.ep=null,this.sp=Wi(t),this.Sp(),this.Hf=null,this.Xf&&(this.Xf(),this.Xf=null);let i=this._p(t,e);if(this.dp(i,this.pp.Lp),++this.Lf,this.zf&&this.Lf>1){let{up:n}=this.cp(xt(e),this.Of);n<30&&!this.jf&&this.dp(i,this.pp.fp),this.vp()}else this.jf||(this.dp(i,this.pp.zp),this.pp.zp&&ge(t));this.Lf===0&&ge(t),t.touches.length===0&&this.Ff&&(this.Ff=!1,ge(t))}ap(t){if(t.button!==0)return;let e=this._p(t);if(this.Wf=null,this.np=!1,this.Gf&&(this.Gf(),this.Gf=null),nl()&&this.gp.ownerDocument.documentElement.removeEventListener("mouseleave",this.hp),!this.op(t))if(this.mp(e,this.pp.Op),++this.Bf,this.Ef&&this.Bf>1){let{up:i}=this.cp(xt(t),this.Af);i<5&&!this.$f&&this.mp(e,this.pp.wp),this.Mp()}else this.$f||this.mp(e,this.pp.Np)}Sp(){this.Nf!==null&&(clearTimeout(this.Nf),this.Nf=null)}Fp(t){if(this.ep!==null)return;let e=t.changedTouches[0];this.ep=e.identifier,this.sp=Wi(t);let i=this.gp.ownerDocument.documentElement;this.jf=!1,this.Uf=!1,this.ip=!1,this.Hf=xt(e),this.Xf&&(this.Xf(),this.Xf=null);{let o=this.kp.bind(this),r=this.Ap.bind(this);this.Xf=()=>{i.removeEventListener("touchmove",o),i.removeEventListener("touchend",r)},i.addEventListener("touchmove",o,{passive:!1}),i.addEventListener("touchend",r,{passive:!1}),this.Sp(),this.Nf=setTimeout(this.Wp.bind(this,t),240)}let n=this._p(t,e);this.dp(n,this.pp.Hp),this.zf||(this.Lf=0,this.zf=setTimeout(this.vp.bind(this),500),this.Of=xt(e))}Up(t){if(t.button!==0)return;let e=this.gp.ownerDocument.documentElement;nl()&&e.addEventListener("mouseleave",this.hp),this.$f=!1,this.Wf=xt(t),this.Gf&&(this.Gf(),this.Gf=null);{let n=this.Bp.bind(this),o=this.ap.bind(this);this.Gf=()=>{e.removeEventListener("mousemove",n),e.removeEventListener("mouseup",o)},e.addEventListener("mousemove",n),e.addEventListener("mouseup",o)}if(this.np=!0,this.op(t))return;let i=this._p(t);this.mp(i,this.pp.$p),this.Ef||(this.Bf=0,this.Ef=setTimeout(this.Mp.bind(this),500),this.Af=xt(t))}bp(){this.gp.addEventListener("mouseenter",this.xp.bind(this)),this.gp.addEventListener("touchcancel",this.Sp.bind(this));{let t=this.gp.ownerDocument,e=i=>{this.pp.jp&&(i.composed&&this.gp.contains(i.composedPath()[0])||i.target&&this.gp.contains(i.target)||this.pp.jp())};this.Yf=()=>{t.removeEventListener("touchstart",e)},this.qf=()=>{t.removeEventListener("mousedown",e)},t.addEventListener("mousedown",e),t.addEventListener("touchstart",e,{passive:!0})}rn()&&(this.Kf=()=>{this.gp.removeEventListener("dblclick",this.lp)},this.gp.addEventListener("dblclick",this.lp)),this.gp.addEventListener("mouseleave",this.qp.bind(this)),this.gp.addEventListener("touchstart",this.Fp.bind(this),{passive:!0}),yc(this.gp),this.gp.addEventListener("mousedown",this.Up.bind(this)),this.Yp(),this.gp.addEventListener("touchmove",()=>{},{passive:!1})}Yp(){this.pp.Kp===void 0&&this.pp.Zp===void 0&&this.pp.Gp===void 0||(this.gp.addEventListener("touchstart",t=>this.Xp(t.touches),{passive:!0}),this.gp.addEventListener("touchmove",t=>{if(t.touches.length===2&&this.Jf!==null&&this.pp.Zp!==void 0){let e=ol(t.touches[0],t.touches[1])/this.Qf;this.pp.Zp(this.Jf,e),ge(t)}},{passive:!1}),this.gp.addEventListener("touchend",t=>{this.Xp(t.touches)}))}Xp(t){t.length===1&&(this.tp=!1),t.length!==2||this.tp||this.Ff?this.Jp():this.Qp(t)}Qp(t){let e=this.gp.getBoundingClientRect()||{left:0,top:0};this.Jf={_t:(t[0].clientX-e.left+(t[1].clientX-e.left))/2,ut:(t[0].clientY-e.top+(t[1].clientY-e.top))/2},this.Qf=ol(t[0],t[1]),this.pp.Kp!==void 0&&this.pp.Kp(),this.Sp()}Jp(){this.Jf!==null&&(this.Jf=null,this.pp.Gp!==void 0&&this.pp.Gp())}qp(t){if(this.Zf&&this.Zf(),this.op(t)||!this.rp)return;let e=this._p(t);this.mp(e,this.pp.tv),this.rp=!rn()}Wp(t){let e=an(t.touches,S(this.ep));if(e===null)return;let i=this._p(t,e);this.dp(i,this.pp.iv),this.jf=!0,this.Ff=!0}op(t){return t.sourceCapabilities&&t.sourceCapabilities.firesTouchEvents!==void 0?t.sourceCapabilities.firesTouchEvents:Wi(t)<this.sp+500}dp(t,e){e&&e.call(this.pp,t)}mp(t,e){e&&e.call(this.pp,t)}_p(t,e){let i=e||t,n=this.gp.getBoundingClientRect()||{left:0,top:0};return{clientX:i.clientX,clientY:i.clientY,pageX:i.pageX,pageY:i.pageY,screenX:i.screenX,screenY:i.screenY,localX:i.clientX-n.left,localY:i.clientY-n.top,ctrlKey:t.ctrlKey,altKey:t.altKey,shiftKey:t.shiftKey,metaKey:t.metaKey,nv:!t.type.startsWith("mouse")&&t.type!=="contextmenu"&&t.type!=="click",sv:t.type,ev:i.target,Su:t.view,rv:()=>{t.type!=="touchstart"&&ge(t)}}}};function ol(s,t){let e=s.clientX-t.clientX,i=s.clientY-t.clientY;return Math.sqrt(e*e+i*i)}function ge(s){s.cancelable&&s.preventDefault()}function xt(s){return{_t:s.pageX,ut:s.pageY}}function Wi(s){return s.timeStamp||performance.now()}function an(s,t){for(let e=0;e<s.length;++e)if(s[e].identifier===t)return s[e];return null}var ao=class{constructor(t,e,i){this.hv=null,this.av=null,this.lv=!0,this.ov=null,this._v=t,this.uv=t.cv()[e],this.dv=t.cv()[i],this.fv=document.createElement("tr"),this.fv.style.height="1px",this.pv=document.createElement("td"),this.pv.style.position="relative",this.pv.style.padding="0",this.pv.style.margin="0",this.pv.setAttribute("colspan","3"),this.vv(),this.fv.appendChild(this.pv),this.lv=this._v.N().layout.panes.enableResize,this.lv?this.mv():(this.hv=null,this.av=null)}m(){this.av!==null&&this.av.m()}wv(){return this.fv}Mv(){return P({width:this.uv.Mv().width,height:1})}gv(){return P({width:this.uv.gv().width,height:1*window.devicePixelRatio})}bv(t,e,i){let n=this.gv();t.fillStyle=this._v.N().layout.panes.separatorColor,t.fillRect(e,i,n.width,n.height)}Pt(){this.vv(),this._v.N().layout.panes.enableResize!==this.lv&&(this.lv=this._v.N().layout.panes.enableResize,this.lv?this.mv():(this.hv!==null&&(this.pv.removeChild(this.hv.Sv),this.pv.removeChild(this.hv.xv),this.hv=null),this.av!==null&&(this.av.m(),this.av=null)))}mv(){let t=document.createElement("div"),e=t.style;e.position="fixed",e.display="none",e.zIndex="49",e.top="0",e.left="0",e.width="100%",e.height="100%",e.cursor="row-resize",this.pv.appendChild(t);let i=document.createElement("div"),n=i.style;n.position="absolute",n.zIndex="50",n.top="-4px",n.height="9px",n.width="100%",n.backgroundColor="",n.cursor="row-resize",this.pv.appendChild(i);let o={yp:this.Cv.bind(this),tv:this.yv.bind(this),$p:this.Pv.bind(this),Hp:this.Pv.bind(this),Ep:this.kv.bind(this),Vp:this.kv.bind(this),Op:this.Tv.bind(this),Lp:this.Tv.bind(this)};this.av=new ze(i,o,{Dp:()=>!1,Ip:()=>!0}),this.hv={xv:i,Sv:t}}vv(){this.pv.style.backgroundColor=this._v.N().layout.panes.separatorColor}Cv(t){this.hv!==null&&(this.hv.xv.style.backgroundColor=this._v.N().layout.panes.separatorHoverColor)}yv(t){this.hv!==null&&this.ov===null&&(this.hv.xv.style.backgroundColor="")}Pv(t){if(this.hv===null)return;let e=this.uv.Rv().N_()+this.dv.Rv().N_(),i=e/(this.uv.Mv().height+this.dv.Mv().height),n=30*i;e<=2*n||(this.ov={Dv:t.pageY,Iv:this.uv.Rv().N_(),Vv:e-n,Bv:e,Ev:i,Av:n},this.hv.Sv.style.display="block")}kv(t){let e=this.ov;if(e===null)return;let i=(t.pageY-e.Dv)*e.Ev,n=Je(e.Iv+i,e.Av,e.Vv);this.uv.Rv().F_(n),this.dv.Rv().F_(e.Bv-n),this._v.Qt().Ta()}Tv(t){this.ov!==null&&this.hv!==null&&(this.ov=null,this.hv.Sv.style.display="none")}};function ln(s,t){return s.Lv-t.Lv}function hn(s,t,e){let i=(s.Lv-t.Lv)/(s.wt-t.wt);return Math.sign(i)*Math.min(Math.abs(i),e)}var lo=class{constructor(t,e,i,n){this.zv=null,this.Ov=null,this.Nv=null,this.Fv=null,this.Wv=null,this.Hv=0,this.Uv=0,this.$v=t,this.jv=e,this.qv=i,this.Ps=n}Yv(t,e){if(this.zv!==null){if(this.zv.wt===e)return void(this.zv.Lv=t);if(Math.abs(this.zv.Lv-t)<this.Ps)return}this.Fv=this.Nv,this.Nv=this.Ov,this.Ov=this.zv,this.zv={wt:e,Lv:t}}we(t,e){if(this.zv===null||this.Ov===null||e-this.zv.wt>50)return;let i=0,n=hn(this.zv,this.Ov,this.jv),o=ln(this.zv,this.Ov),r=[n],a=[o];if(i+=o,this.Nv!==null){let h=hn(this.Ov,this.Nv,this.jv);if(Math.sign(h)===Math.sign(n)){let c=ln(this.Ov,this.Nv);if(r.push(h),a.push(c),i+=c,this.Fv!==null){let u=hn(this.Nv,this.Fv,this.jv);if(Math.sign(u)===Math.sign(n)){let d=ln(this.Nv,this.Fv);r.push(u),a.push(d),i+=d}}}}let l=0;for(let h=0;h<r.length;++h)l+=a[h]/i*r[h];Math.abs(l)<this.$v||(this.Wv={Lv:t,wt:e},this.Uv=l,this.Hv=(function(h,c){let u=Math.log(c);return Math.log(1*u/-h)/u})(Math.abs(l),this.qv))}Xc(t){let e=S(this.Wv),i=this.Kv(t);return e.Lv+this.Uv*(Math.pow(this.qv,i)-1)/Math.log(this.qv)}sr(t){this.Wv!==null&&(this.Wv.Lv=this.Wv.Lv-t)}Gc(t){return this.Wv===null||this.Kv(t)===this.Hv}Kv(t){let e=S(this.Wv),i=Math.max(0,t-e.wt);return Math.min(i,this.Hv)}},ho=class{constructor(t,e){this.Zv=void 0,this.Gv=void 0,this.Xv=void 0,this.vn=!1,this.Jv=t,this.Qv=e,this.tm()}Pt(){this.tm()}im(){this.Zv&&this.Jv.removeChild(this.Zv),this.Gv&&this.Jv.removeChild(this.Gv),this.Zv=void 0,this.Gv=void 0}nm(){return this.vn!==this.sm()||this.Xv!==this.rm()}rm(){return this.Qv.Qt().Xi().J(this.Qv.N().layout.textColor)>160?"dark":"light"}sm(){return this.Qv.N().layout.attributionLogo}hm(){let t=new URL(location.href);return t.hostname?"&utm_source="+t.hostname+t.pathname:""}tm(){this.nm()&&(this.im(),this.vn=this.sm(),this.vn&&(this.Xv=this.rm(),this.Gv=document.createElement("style"),this.Gv.innerText="a#tv-attr-logo{--fill:#131722;--stroke:#fff;position:absolute;left:10px;bottom:10px;height:19px;width:35px;margin:0;padding:0;border:0;z-index:3;}a#tv-attr-logo[data-dark]{--fill:#D1D4DC;--stroke:#131722;}",this.Zv=document.createElement("a"),this.Zv.href=`https://www.tradingview.com/?utm_medium=lwc-link&utm_campaign=lwc-chart${this.hm()}&utm_content=lwc-5.3.0`,this.Zv.title="Charting by TradingView",this.Zv.id="tv-attr-logo",this.Zv.target="_blank",this.Zv.innerHTML='<svg xmlns="http://www.w3.org/2000/svg" width="35" height="19" fill="none"><g fill-rule="evenodd" clip-path="url(#a)" clip-rule="evenodd"><path fill="var(--stroke)" d="M2 0H0v10h6v9h21.4l.5-1.3 6-15 1-2.7H23.7l-.5 1.3-.2.6a5 5 0 0 0-7-.9V0H2Zm20 17h4l5.2-13 .8-2h-7l-1 2.5-.2.5-1.5 3.8-.3.7V17Zm-.8-10a3 3 0 0 0 .7-2.7A3 3 0 1 0 16.8 7h4.4ZM14 7V2H2v6h6v9h4V7h2Z"/><path fill="var(--fill)" d="M14 2H2v6h6v9h6V2Zm12 15h-7l6-15h7l-6 15Zm-7-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/></g><defs><clipPath id="a"><path fill="var(--stroke)" d="M0 0h35v19H0z"/></clipPath></defs></svg>',this.Zv.toggleAttribute("data-dark",this.Xv==="dark"),this.Jv.appendChild(this.Gv),this.Jv.appendChild(this.Zv)))}};function oe(s,t){let e=S(s.ownerDocument).createElement("canvas");s.appendChild(e);let i=Zs(e,{type:"device-pixel-content-box",options:{allowResizeObserver:!0},transform:(n,o)=>({width:Math.max(n.width,o.width),height:Math.max(n.height,o.height)})});return i.resizeCanvasElement(t),i}function re(s){s.width=1,s.height=1,s.getContext("2d")?.clearRect(0,0,1,1)}function Ui(s,t,e,i){s.Yh&&s.Yh(t,e,i)}function Xe(s,t,e,i){s.st(t,e,i)}function co(s,t,e,i){Pl(s(e,i),t,i)}function Pl(s,t,e){for(let i of s){let n=i.Tt(e);n!==null&&t(n)}}function cn(s,t){return e=>(function(i){return i.Ft!==void 0})(e)?(e.Ft()?.vl()??"")!==t?[]:e.tl?.(s)??[]:[]}function rl(s,t,e,i){if(!s.length)return;let n=0,o=s[0].$t(i,!0),r=t===1?e/2-(s[0].Hi()-o/2):s[0].Hi()-o/2-e/2;r=Math.max(0,r);for(let a=1;a<s.length;a++){let l=s[a],h=s[a-1],c=h.$t(i,!1),u=l.Hi(),d=h.Hi();if(t===1?u>d-c:u<d+c){let m=d-c*t;l.Ui(m);let p=m-t*c/2;if((t===1?p<0:p>e)&&r>0){let g=t===1?-1-p:p-e,w=Math.min(g,r);for(let v=n;v<s.length;v++)s[v].Ui(s[v].Hi()+t*w);r-=w}}else n=a,r=t===1?d-c-u:u-(d+c)}}var hs=class{constructor(t,e,i,n){this.Ki=null,this.am=null,this.lm=!1,this.om=new Me(200),this._m=null,this.um=0,this.dm=!1,this.fm=()=>{this.dm||this.yt.pm().Qt().wr()},this.vm=()=>{this.dm||this.yt.pm().Qt().wr()},this.yt=t,this.yn=e,this.To=e.layout,this.Cd=i,this.wm=n==="left",this.Mm=cn("normal",n),this.gm=cn("top",n),this.bm=cn("bottom",n),this.pv=document.createElement("div"),this.pv.style.height="100%",this.pv.style.overflow="hidden",this.pv.style.width="25px",this.pv.style.left="0",this.pv.style.position="relative",this.Sm=oe(this.pv,P({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);let o=this.Sm.canvasElement;o.style.position="absolute",o.style.zIndex="1",o.style.left="0",o.style.top="0",this.xm=oe(this.pv,P({width:16,height:16})),this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);let r=this.xm.canvasElement;r.style.position="absolute",r.style.zIndex="2",r.style.left="0",r.style.top="0";let a={$p:this.Pv.bind(this),Hp:this.Pv.bind(this),Ep:this.kv.bind(this),Vp:this.kv.bind(this),jp:this.Cm.bind(this),Op:this.Tv.bind(this),Lp:this.Tv.bind(this),wp:this.ym.bind(this),fp:this.ym.bind(this),yp:this.Pm.bind(this),tv:this.yv.bind(this)};this.av=new ze(this.xm.canvasElement,a,{Dp:()=>!this.yn.handleScroll.vertTouchDrag,Ip:()=>!0})}m(){this.av.m(),this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm),re(this.xm.canvasElement),this.xm.dispose(),this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),re(this.Sm.canvasElement),this.Sm.dispose(),this.Ki!==null&&this.Ki.o_().u(this),this.Ki=null}wv(){return this.pv}P(){return this.To.fontSize}km(){let t=this.Cd.N();return this._m!==t.k&&(this.om.Os(),this._m=t.k),t}Tm(){if(this.Ki===null)return 0;let t=0,e=this.km(),i=S(this.Sm.canvasElement.getContext("2d",{colorSpace:this.yt.pm().N().layout.colorSpace}));i.save();let n=this.Ki.Ll();i.font=this.Rm(),n.length>0&&(t=Math.max(this.om.Ii(i,n[0].so),this.om.Ii(i,n[n.length-1].so)));let o=this.Dm();for(let h=o.length;h--;){let c=this.om.Ii(i,o[h].ri());c>t&&(t=c)}let r=this.Ki.Lt();if(r!==null&&this.am!==null&&(a=this.yn.crosshair).mode!==2&&a.horzLine.visible&&a.horzLine.labelVisible){let h=this.Ki.Tn(1,r),c=this.Ki.Tn(this.am.height-2,r);t=Math.max(t,this.om.Ii(i,this.Ki.Ji(Math.floor(Math.min(h,c))+.11111111111111,r)),this.om.Ii(i,this.Ki.Ji(Math.ceil(Math.max(h,c))-.11111111111111,r)))}var a;i.restore();let l=t||34;return ro(Math.ceil(e.S+e.C+e.V+e.B+5+l))}Im(t){this.am!==null&&yt(this.am,t)||(this.am=t,this.dm=!0,this.Sm.resizeCanvasElement(t),this.xm.resizeCanvasElement(t),this.dm=!1,this.pv.style.width=`${t.width}px`,this.pv.style.height=`${t.height}px`)}Vm(){return S(this.am).width}un(t){this.Ki!==t&&(this.Ki!==null&&this.Ki.o_().u(this),this.Ki=t,t.o_().i(this.mo.bind(this),this))}Ft(){return this.Ki}Os(){let t=this.yt.Rv();this.yt.pm().Qt().hu(t,S(this.Ft()))}Bm(t){if(this.am===null)return;let e={colorSpace:this.yt.pm().N().layout.colorSpace};if(t!==1){this.Em(),this.Sm.applySuggestedBitmapSize();let n=Et(this.Sm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Am(o),this.Lm(o)}),this.yt.zm(n,this.bm),this.Om(n),this.yt.zm(n,this.Mm),this.Nm(n))}this.xm.applySuggestedBitmapSize();let i=Et(this.xm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.Fm(i),this.yt.zm(i,this.gm))}gv(){return this.Sm.bitmapSize}bv(t,e,i,n){let o=this.gv();if(o.width>0&&o.height>0&&(t.drawImage(this.Sm.canvasElement,e,i),n)){let r=this.xm.canvasElement;t.drawImage(r,e,i)}}Pt(){this.Ki?.Ll()}Pv(t){if(this.Ki===null||this.Ki.Gi()||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.pm().Qt(),i=this.yt.Rv();this.lm=!0,e.J_(i,this.Ki,t.localY)}kv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.pm().Qt(),i=this.yt.Rv(),n=this.Ki;e.Q_(i,n,t.localY)}Cm(){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let t=this.yt.pm().Qt(),e=this.yt.Rv(),i=this.Ki;this.lm&&(this.lm=!1,t.tu(e,i))}Tv(t){if(this.Ki===null||!this.yn.handleScale.axisPressedMouseMove.price)return;let e=this.yt.pm().Qt(),i=this.yt.Rv();this.lm=!1,e.tu(i,this.Ki)}ym(t){this.yn.handleScale.axisDoubleClickReset.price&&this.Os()}Pm(t){this.Ki!==null&&(!this.yt.pm().Qt().N().handleScale.axisPressedMouseMove.price||this.Ki.qe()||this.Ki.Oo()||this.Wm(1))}yv(t){this.Wm(0)}Dm(){let t=[],e=this.Ki===null?void 0:this.Ki;return(i=>{for(let n=0;n<i.length;++n){let o=i[n].qn(this.yt.Rv(),e);for(let r=0;r<o.length;r++)t.push(o[r])}})(this.yt.Rv().Dt()),t}Am({context:t,bitmapSize:e}){let{width:i,height:n}=e,o=this.yt.Rv().Qt(),r=o.$(),a=o.cf();r===a?ps(t,0,0,i,n,r):Ml(t,0,0,i,n,r,a)}Lm({context:t,bitmapSize:e,horizontalPixelRatio:i}){if(this.am===null||this.Ki===null||!this.Ki.N().borderVisible)return;t.fillStyle=this.Ki.N().borderColor;let n=Math.max(1,Math.floor(this.km().S*i)),o;o=this.wm?e.width-n:0,t.fillRect(o,0,n,e.height)}Om(t){if(this.am===null||this.Ki===null)return;let e=this.Ki.Ll(),i=this.Ki.N(),n=this.km(),o=this.wm?this.am.width-n.C:0;i.borderVisible&&i.ticksVisible&&t.useBitmapCoordinateSpace(({context:r,horizontalPixelRatio:a,verticalPixelRatio:l})=>{r.fillStyle=i.borderColor;let h=Math.max(1,Math.floor(l)),c=Math.floor(.5*l),u=Math.round(n.C*a);r.beginPath();for(let d of e)r.rect(Math.floor(o*a),Math.round(d.Il*l)-c,u,h);r.fill()}),t.useMediaCoordinateSpace(({context:r})=>{r.font=this.Rm(),r.fillStyle=i.textColor??this.To.textColor,r.textAlign=this.wm?"right":"left",r.textBaseline="middle";let a=this.wm?Math.round(o-n.V):Math.round(o+n.C+n.V),l=e.map(h=>this.om.Di(r,h.so));for(let h=e.length;h--;){let c=e[h];r.fillText(c.so,a,c.Il+l[h])}})}Em(){if(this.am===null||this.Ki===null)return;let t=this.am.height/2,e=[],i=this.Ki.Dt().slice(),n=this.yt.Rv(),o=this.km();this.Ki===n.Gs()&&this.yt.Rv().Dt().forEach(l=>{n.Zs(l)&&i.push(l)});let r=this.Ki.Pl()[0],a=this.Ki;i.forEach(l=>{let h=l.qn(n,a);h.forEach(c=>{c.$i()&&c.Wi()===null&&(c.Ui(null),e.push(c))}),r===l&&h.length>0&&(t=h[0].Ei())}),this.Ki.N().alignLabels&&this.Hm(e,o,t)}Hm(t,e,i){if(this.am===null)return;let n=t.filter(r=>r.Ei()<=i),o=t.filter(r=>r.Ei()>i);n.sort((r,a)=>a.Ei()-r.Ei()),n.length&&o.length&&o.push(n[0]),o.sort((r,a)=>r.Ei()-a.Ei());for(let r of t){let a=Math.floor(r.$t(e)/2),l=r.Ei();l>-a&&l<a&&r.Ui(a),l>this.am.height-a&&l<this.am.height+a&&r.Ui(this.am.height-a)}rl(n,1,this.am.height,e),rl(o,-1,this.am.height,e)}Nm(t){if(this.am===null)return;let e=this.Dm(),i=this.km(),n=this.wm?"right":"left";e.forEach(o=>{o.ji()&&o.Tt(S(this.Ki)).st(t,i,this.om,n)})}Fm(t){if(this.am===null||this.Ki===null)return;let e=this.yt.pm().Qt(),i=[],n=this.yt.Rv(),o=e.Ad().qn(n,this.Ki);o.length&&i.push(o);let r=this.km(),a=this.wm?"right":"left";i.forEach(l=>{l.forEach(h=>{h.Tt(S(this.Ki)).st(t,r,this.om,a)})})}Wm(t){this.pv.style.cursor=t===1?"ns-resize":"default"}mo(){let t=this.Tm();this.um<t&&this.yt.pm().Qt().Ta(),this.um=t}Rm(){return ji(this.To.fontSize,this.To.fontFamily)}};function xc(s,t){return s.Ja?.(t)??[]}function un(s,t){return s.jn?.(t)??[]}function al(s,t){return s.cn?.(t)??[]}function Cc(s,t){return s.Ya?.(t)??[]}var uo=class s{constructor(t,e){this.am=P({width:0,height:0}),this.Um=null,this.$m=null,this.jm=null,this.qm=null,this.Ym=!1,this.Km=new B,this.Zm=new B,this.Gm=0,this.Xm=!1,this.Jm=null,this.Qm=!1,this.tw=null,this.iw=null,this.dm=!1,this.fm=()=>{this.dm||this.nw===null||this.sn().wr()},this.vm=()=>{this.dm||this.nw===null||this.sn().wr()},this.Qv=t,this.nw=e,this.nw.vu().i(this.sw.bind(this),this,!0),this.ew=document.createElement("td"),this.ew.style.padding="0",this.ew.style.position="relative";let i=document.createElement("div");i.style.width="100%",i.style.height="100%",i.style.position="relative",i.style.overflow="hidden",this.rw=document.createElement("td"),this.rw.style.padding="0",this.hw=document.createElement("td"),this.hw.style.padding="0",this.ew.appendChild(i),this.Sm=oe(i,P({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);let n=this.Sm.canvasElement;n.style.position="absolute",n.style.zIndex="1",n.style.left="0",n.style.top="0",this.xm=oe(i,P({width:16,height:16})),this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);let o=this.xm.canvasElement;o.style.position="absolute",o.style.zIndex="2",o.style.left="0",o.style.top="0",this.fv=document.createElement("tr"),this.fv.appendChild(this.rw),this.fv.appendChild(this.ew),this.fv.appendChild(this.hw),this.aw(),this.av=new ze(this.xm.canvasElement,this,{Dp:()=>this.Jm===null&&!this.Qv.N().handleScroll.vertTouchDrag,Ip:()=>this.Jm===null&&!this.Qv.N().handleScroll.horzTouchDrag})}m(){this.Um!==null&&this.Um.m(),this.$m!==null&&this.$m.m(),this.jm=null,this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm),re(this.xm.canvasElement),this.xm.dispose(),this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),re(this.Sm.canvasElement),this.Sm.dispose(),this.nw!==null&&(this.nw.vu().u(this),this.nw.m()),this.av.m()}Rv(){return S(this.nw)}lw(t){this.nw!==null&&this.nw.vu().u(this),this.nw=t,this.nw!==null&&this.nw.vu().i(s.prototype.sw.bind(this),this,!0),this.aw(),this.Qv.cv().indexOf(this)===this.Qv.cv().length-1?(this.jm=this.jm??new ho(this.ew,this.Qv),this.jm.Pt()):(this.jm?.im(),this.jm=null)}pm(){return this.Qv}wv(){return this.fv}aw(){if(this.nw!==null&&(this.ow(),this.sn().Jn().length!==0)){if(this.Um!==null){let t=this.nw.G_();this.Um.un(S(t))}if(this.$m!==null){let t=this.nw.X_();this.$m.un(S(t))}}}_w(){this.Um!==null&&this.Um.Pt(),this.$m!==null&&this.$m.Pt()}N_(){return this.nw!==null?this.nw.N_():0}F_(t){this.nw&&this.nw.F_(t)}yp(t){if(!this.nw)return;this.uw();let e=t.localX,i=t.localY;this.cw(e,i,t)}$p(t){this.uw(),this.dw(),this.cw(t.localX,t.localY,t)}Pp(t){if(!this.nw)return;this.uw();let e=t.localX,i=t.localY;this.cw(e,i,t)}Np(t){this.nw!==null&&(this.uw(),this.cw(t.localX,t.localY,t),this.fw(t))}wp(t){this.nw!==null&&this.pw(this.Zm,t)}fp(t){this.wp(t)}Ep(t){this.uw(),this.mw(t),this.cw(t.localX,t.localY,t)}Op(t){this.nw!==null&&(this.uw(),this.Xm=!1,this.ww(t))}zp(t){this.nw!==null&&this.fw(t)}iv(t){if(this.Xm=!0,this.Jm===null){let e={x:t.localX,y:t.localY};this.Mw(e,e,t)}}tv(t){this.nw!==null&&(this.uw(),this.nw.Qt().Vd(null),this.gw())}bw(){return this.Km}Sw(){return this.Zm}Kp(){this.Gm=1,this.sn().cs()}Zp(t,e){if(!this.Qv.N().handleScale.pinch)return;let i=5*(e-this.Gm);this.Gm=e,this.sn().$d(t._t,i)}Hp(t){this.Xm=!1,this.Qm=this.Jm!==null,this.dw();let e=this.sn().Ad();this.Jm!==null&&e.It()&&(this.tw={x:e.ni(),y:e.si()},this.Jm={x:t.localX,y:t.localY})}Vp(t){if(this.nw===null)return;let e=t.localX,i=t.localY;if(this.Jm!==null){this.Qm=!1;let n=S(this.tw),o=n.x+(e-this.Jm.x),r=n.y+(i-this.Jm.y);return void this.cw(o,r,t)}this.mw(t)}Lp(t){this.pm().N().trackingMode.exitMode===0&&(this.Qm=!0),this.xw(),this.ww(t)}Qs(t,e){let i=this.nw;return i===null?null:Al(i,t,e)}Cw(t,e){S(e==="left"?this.Um:this.$m).Im(P({width:t,height:this.am.height}))}Mv(){return this.am}Im(t){yt(this.am,t)||(this.am=t,this.dm=!0,this.Sm.resizeCanvasElement(t),this.xm.resizeCanvasElement(t),this.dm=!1,this.ew.style.width=t.width+"px",this.ew.style.height=t.height+"px")}yw(){let t=S(this.nw);t.K_(t.G_()),t.K_(t.X_());for(let e of t.Pl())if(t.Zs(e)){let i=e.Ft();i!==null&&t.K_(i),e.Nn()}for(let e of t.wu())e.Nn()}gv(){return this.Sm.bitmapSize}bv(t,e,i,n){let o=this.gv();if(o.width>0&&o.height>0&&(t.drawImage(this.Sm.canvasElement,e,i),n)){let r=this.xm.canvasElement;t!==null&&t.drawImage(r,e,i)}}Bm(t){if(t===0||this.nw===null)return;t>1&&this.yw(),this.Um!==null&&this.Um.Bm(t),this.$m!==null&&this.$m.Bm(t);let e={colorSpace:this.Qv.N().layout.colorSpace};if(t!==1){this.Sm.applySuggestedBitmapSize();let n=Et(this.Sm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Am(o)}),this.nw&&(this.Pw(n,xc),this.kw(n),this.Pw(n,un),this.Pw(n,al)))}this.xm.applySuggestedBitmapSize();let i=Et(this.xm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.Tw(i),this.Pw(i,Cc),this.Pw(i,al))}Rw(){return this.Um}Dw(){return this.$m}zm(t,e){this.Pw(t,e)}sw(){this.nw!==null&&this.nw.vu().u(this),this.nw=null}fw(t){this.pw(this.Km,t)}pw(t,e){let i=e.localX,n=e.localY;t.v()&&t.p(this.sn().Et().Vc(i),{x:i,y:n},e)}Am({context:t,bitmapSize:e}){let{width:i,height:n}=e,o=this.sn(),r=o.$(),a=o.cf();r===a?ps(t,0,0,i,n,a):Ml(t,0,0,i,n,r,a)}kw(t){let e=S(this.nw),i=e.mu().Mr().Tt(e);i!==null&&i.st(t,!1)}Tw(t){this.Iw(t,un,Xe,this.sn().Ad())}Pw(t,e){let i=S(this.nw),n=e===un?this.Vw():null,o=n===null?null:this.Bw(n,i),r=i.wu();if(o===null||n===null){let h=i.ou();return this.Ew(t,e,Ui,r,h),void this.Ew(t,e,Xe,r,h)}let a=i.Dt(),l=h=>h===n?o.Xa:void 0;this.Ew(t,e,Ui,r,a,l),this.Ew(t,e,Xe,r,a,l),this.Iw(t,e,Ui,n,o.Ya),this.Iw(t,e,Xe,n,o.Ya)}Ew(t,e,i,n,o,r){for(let a of n)this.Iw(t,e,i,a);if(r!==void 0)for(let a of o)this.Iw(t,e,i,a,r(a));else for(let a of o)this.Iw(t,e,i,a)}Vw(){let t=S(this.nw),e=t.Qt().uu()?._u;if(!t.Qt().N().hoveredSeriesOnTop||e===void 0)return null;for(let i of t.Dt())if(i===e)return i;return null}Bw(t,e){let i=t.Ga?.(e)??null;return i===null||i.Ya.length===0?null:i}Iw(t,e,i,n,o){let r=S(this.nw),a=r.Qt().uu(),l=a!==null&&a._u===n,h=a!==null&&l&&a.gu!==void 0?a.gu.ne:void 0,c=u=>i(u,t,l,h);o===void 0?co(e,c,n,r):Pl(o,c,r)}ow(){if(this.nw===null)return;let t=this.Qv,e=this.nw.G_().N().visible,i=this.nw.X_().N().visible;e||this.Um===null||(this.rw.removeChild(this.Um.wv()),this.Um.m(),this.Um=null),i||this.$m===null||(this.hw.removeChild(this.$m.wv()),this.$m.m(),this.$m=null);let n=t.Qt().nf();e&&this.Um===null&&(this.Um=new hs(this,t.N(),n,"left"),this.rw.appendChild(this.Um.wv())),i&&this.$m===null&&(this.$m=new hs(this,t.N(),n,"right"),this.hw.appendChild(this.$m.wv()))}Aw(t){return t.nv&&this.Xm||this.Jm!==null}cw(t,e,i){t=Math.max(0,Math.min(t,this.am.width-1)),e=Math.max(0,Math.min(e,this.am.height-1)),this.sn().Xd(t,e,i,S(this.nw))}gw(){this.sn().Qd()}xw(){this.Qm&&(this.Jm=null,this.gw())}Mw(t,e,i){this.Jm=t,this.Qm=!1,this.cw(e.x,e.y,i);let n=this.sn().Ad();this.tw={x:n.ni(),y:n.si()}}sn(){return this.Qv.Qt()}ww(t){if(!this.Ym)return;let e=this.sn(),i=this.Rv();if(e.su(i,i.kn()),this.qm=null,this.Ym=!1,e.Kd(),this.iw!==null){let n=performance.now(),o=e.Et();this.iw.we(o.Oc(),n),this.iw.Gc(n)||e.ps(this.iw)}}uw(){this.Jm=null}dw(){if(this.nw){if(this.sn().cs(),document.activeElement!==document.body&&document.activeElement!==document.documentElement)S(document.activeElement).blur();else{let t=document.getSelection();t!==null&&t.removeAllRanges()}!this.nw.kn().Gi()&&this.sn().Et().Gi()}}mw(t){if(this.nw===null)return;let e=this.sn(),i=e.Et();if(i.Gi())return;let n=this.Qv.N(),o=n.handleScroll,r=n.kineticScroll;if((!o.pressedMouseMove||t.nv)&&(!o.horzTouchDrag&&!o.vertTouchDrag||!t.nv))return;let a=this.nw.kn(),l=performance.now();if(this.qm!==null||this.Aw(t)||(this.qm={x:t.clientX,y:t.clientY,Rf:l,Lw:t.localX,zw:t.localY}),this.qm!==null&&!this.Ym&&(this.qm.x!==t.clientX||this.qm.y!==t.clientY)){if(t.nv&&r.touch||!t.nv&&r.mouse){let h=i.wl();this.iw=new lo(.2/h,7/h,.997,15/h),this.iw.Yv(i.Nc(),this.qm.Rf)}else this.iw=null;a.Gi()||e.iu(this.nw,a,t.localY),e.qd(t.localX),this.Ym=!0}this.Ym&&(a.Gi()||e.nu(this.nw,a,t.localY),e.Yd(t.localX),this.iw!==null&&this.iw.Yv(i.Nc(),l))}},cs=class{constructor(t,e,i,n,o){this.xt=!0,this.am=P({width:0,height:0}),this.fm=()=>this.Bm(3),this.wm=t==="left",this.Cd=i.nf,this.yn=e,this.Ow=n,this.Nw=o,this.pv=document.createElement("div"),this.pv.style.width="25px",this.pv.style.height="100%",this.pv.style.overflow="hidden",this.Sm=oe(this.pv,P({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm)}m(){this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),re(this.Sm.canvasElement),this.Sm.dispose()}wv(){return this.pv}Mv(){return this.am}Im(t){yt(this.am,t)||(this.am=t,this.Sm.resizeCanvasElement(t),this.pv.style.width=`${t.width}px`,this.pv.style.height=`${t.height}px`,this.xt=!0)}Bm(t){if(t<3&&!this.xt||this.am.width===0||this.am.height===0)return;this.xt=!1,this.Sm.applySuggestedBitmapSize();let e=Et(this.Sm,{colorSpace:this.yn.layout.colorSpace});e!==null&&e.useBitmapCoordinateSpace(i=>{this.Am(i),this.Lm(i)})}gv(){return this.Sm.bitmapSize}bv(t,e,i){let n=this.gv();n.width>0&&n.height>0&&t.drawImage(this.Sm.canvasElement,e,i)}Lm({context:t,bitmapSize:e,horizontalPixelRatio:i,verticalPixelRatio:n}){if(!this.Ow())return;t.fillStyle=this.yn.timeScale.borderColor;let o=Math.floor(this.Cd.N().S*i),r=Math.floor(this.Cd.N().S*n),a=this.wm?e.width-o:0;t.fillRect(a,0,o,r)}Am({context:t,bitmapSize:e}){ps(t,0,0,e.width,e.height,this.Nw())}};function Ro(s){return t=>t.il?.(s)??[]}var Sc=Ro("normal"),Mc=Ro("top"),_c=Ro("bottom"),mo=class{constructor(t,e){this.Fw=null,this.Ww=null,this.M=null,this.Hw=!1,this.am=P({width:0,height:0}),this.Uw=new B,this.om=new Me(5),this.dm=!1,this.fm=()=>{this.dm||this.Qv.Qt().wr()},this.vm=()=>{this.dm||this.Qv.Qt().wr()},this.Qv=t,this.yu=e,this.yn=t.N().layout,this.Zv=document.createElement("tr"),this.$w=document.createElement("td"),this.$w.style.padding="0",this.jw=document.createElement("td"),this.jw.style.padding="0",this.pv=document.createElement("td"),this.pv.style.height="25px",this.pv.style.padding="0",this.qw=document.createElement("div"),this.qw.style.width="100%",this.qw.style.height="100%",this.qw.style.position="relative",this.qw.style.overflow="hidden",this.pv.appendChild(this.qw),this.Sm=oe(this.qw,P({width:16,height:16})),this.Sm.subscribeSuggestedBitmapSizeChanged(this.fm);let i=this.Sm.canvasElement;i.style.position="absolute",i.style.zIndex="1",i.style.left="0",i.style.top="0",this.xm=oe(this.qw,P({width:16,height:16})),this.xm.subscribeSuggestedBitmapSizeChanged(this.vm);let n=this.xm.canvasElement;n.style.position="absolute",n.style.zIndex="2",n.style.left="0",n.style.top="0",this.Zv.appendChild(this.$w),this.Zv.appendChild(this.pv),this.Zv.appendChild(this.jw),this.Yw(),this.Qv.Qt().O_().i(this.Yw.bind(this),this),this.av=new ze(this.xm.canvasElement,this,{Dp:()=>!0,Ip:()=>!this.Qv.N().handleScroll.horzTouchDrag})}m(){this.av.m(),this.Fw!==null&&this.Fw.m(),this.Ww!==null&&this.Ww.m(),this.xm.unsubscribeSuggestedBitmapSizeChanged(this.vm),re(this.xm.canvasElement),this.xm.dispose(),this.Sm.unsubscribeSuggestedBitmapSizeChanged(this.fm),re(this.Sm.canvasElement),this.Sm.dispose()}wv(){return this.Zv}Kw(){return this.Fw}Zw(){return this.Ww}$p(t){if(this.Hw)return;this.Hw=!0;let e=this.Qv.Qt();!e.Et().Gi()&&this.Qv.N().handleScale.axisPressedMouseMove.time&&e.Ud(t.localX)}Hp(t){this.$p(t)}jp(){let t=this.Qv.Qt();!t.Et().Gi()&&this.Hw&&(this.Hw=!1,this.Qv.N().handleScale.axisPressedMouseMove.time&&t.Gd())}Ep(t){let e=this.Qv.Qt();!e.Et().Gi()&&this.Qv.N().handleScale.axisPressedMouseMove.time&&e.Zd(t.localX)}Vp(t){this.Ep(t)}Op(){this.Hw=!1;let t=this.Qv.Qt();t.Et().Gi()&&!this.Qv.N().handleScale.axisPressedMouseMove.time||t.Gd()}Lp(){this.Op()}wp(){this.Qv.N().handleScale.axisDoubleClickReset.time&&this.Qv.Qt().ws()}fp(){this.wp()}yp(){this.Qv.Qt().N().handleScale.axisPressedMouseMove.time&&this.Wm(1)}tv(){this.Wm(0)}Mv(){return this.am}Gw(){return this.Uw}Xw(t,e,i){yt(this.am,t)||(this.am=t,this.dm=!0,this.Sm.resizeCanvasElement(t),this.xm.resizeCanvasElement(t),this.dm=!1,this.pv.style.width=`${t.width}px`,this.pv.style.height=`${t.height}px`,this.Uw.p(t)),this.Fw!==null&&this.Fw.Im(P({width:e,height:t.height})),this.Ww!==null&&this.Ww.Im(P({width:i,height:t.height}))}Jw(){let t=this.Qw();return Math.ceil(t.S+t.C+t.P+t.A+t.I+t.tM)}Pt(){this.Qv.Qt().Et().Ll()}gv(){return this.Sm.bitmapSize}bv(t,e,i,n){let o=this.gv();if(o.width>0&&o.height>0&&(t.drawImage(this.Sm.canvasElement,e,i),n)){let r=this.xm.canvasElement;t.drawImage(r,e,i)}}Bm(t){if(t===0)return;let e={colorSpace:this.yn.colorSpace};if(t!==1){this.Sm.applySuggestedBitmapSize();let n=Et(this.Sm,e);n!==null&&(n.useBitmapCoordinateSpace(o=>{this.Am(o),this.Lm(o),this.iM(n,_c)}),this.Om(n),this.iM(n,Sc)),this.Fw!==null&&this.Fw.Bm(t),this.Ww!==null&&this.Ww.Bm(t)}this.xm.applySuggestedBitmapSize();let i=Et(this.xm,e);i!==null&&(i.useBitmapCoordinateSpace(({context:n,bitmapSize:o})=>{n.clearRect(0,0,o.width,o.height)}),this.nM([...this.Qv.Qt().Jn(),this.Qv.Qt().Ad()],i),this.iM(i,Mc))}iM(t,e){let i=this.Qv.Qt().Jn();for(let n of i)co(e,o=>Ui(o,t,!1,void 0),n,void 0);for(let n of i)co(e,o=>Xe(o,t,!1,void 0),n,void 0)}Am({context:t,bitmapSize:e}){ps(t,0,0,e.width,e.height,this.Qv.Qt().cf())}Lm({context:t,bitmapSize:e,verticalPixelRatio:i}){if(this.Qv.N().timeScale.borderVisible){t.fillStyle=this.sM();let n=Math.max(1,Math.floor(this.Qw().S*i));t.fillRect(0,0,e.width,n)}}Om(t){let e=this.Qv.Qt().Et(),i=e.Ll();if(!i||i.length===0)return;let n=this.yu.maxTickMarkWeight(i),o=this.Qw(),r=e.N();r.borderVisible&&r.ticksVisible&&t.useBitmapCoordinateSpace(({context:a,horizontalPixelRatio:l,verticalPixelRatio:h})=>{a.strokeStyle=this.sM(),a.fillStyle=this.sM();let c=Math.max(1,Math.floor(l)),u=Math.floor(.5*l);a.beginPath();let d=Math.round(o.C*h);for(let m=i.length;m--;){let p=Math.round(i[m].coord*l);a.rect(p-u,0,c,d)}a.fill()}),t.useMediaCoordinateSpace(({context:a})=>{let l=o.S+o.C+o.A+o.P/2;a.textAlign="center",a.textBaseline="middle",a.fillStyle=this.H(),a.font=this.Rm();for(let h of i)if(h.weight<n){let c=h.needAlignCoordinate?this.eM(a,h.coord,h.label):h.coord;a.fillText(h.label,c,l)}this.Qv.N().timeScale.allowBoldLabels&&(a.font=this.rM());for(let h of i)if(h.weight>=n){let c=h.needAlignCoordinate?this.eM(a,h.coord,h.label):h.coord;a.fillText(h.label,c,l)}})}eM(t,e,i){let n=this.om.Ii(t,i),o=n/2,r=Math.floor(e-o)+.5;return r<0?e+=Math.abs(0-r):r+n>this.am.width&&(e-=Math.abs(this.am.width-(r+n))),e}nM(t,e){let i=this.Qw();for(let n of t)for(let o of n.dn())o.Tt().st(e,i)}sM(){return this.Qv.N().timeScale.borderColor}H(){return this.yn.textColor}F(){return this.yn.fontSize}Rm(){return ji(this.F(),this.yn.fontFamily)}rM(){return ji(this.F(),this.yn.fontFamily,"bold")}Qw(){this.M===null&&(this.M={S:1,L:NaN,A:NaN,I:NaN,tn:NaN,C:5,P:NaN,k:"",Qi:new Me,tM:0});let t=this.M,e=this.Rm();if(t.k!==e){let i=this.F();t.P=i,t.k=e,t.A=3*i/12,t.I=3*i/12,t.tn=9*i/12,t.L=0,t.tM=4*i/12,t.Qi.Os()}return this.M}Wm(t){this.pv.style.cursor=t===1?"ew-resize":"default"}Yw(){let t=this.Qv.Qt(),e=t.N();e.leftPriceScale.visible||this.Fw===null||(this.$w.removeChild(this.Fw.wv()),this.Fw.m(),this.Fw=null),e.rightPriceScale.visible||this.Ww===null||(this.jw.removeChild(this.Ww.wv()),this.Ww.m(),this.Ww=null);let i={nf:this.Qv.Qt().nf()},n=()=>e.leftPriceScale.borderVisible&&t.Et().N().borderVisible,o=()=>t.cf();e.leftPriceScale.visible&&this.Fw===null&&(this.Fw=new cs("left",e,i,n,o),this.$w.appendChild(this.Fw.wv())),e.rightPriceScale.visible&&this.Ww===null&&(this.Ww=new cs("right",e,i,n,o),this.jw.appendChild(this.Ww.wv()))}},Lc=!!Le&&!(!navigator.userAgentData||!Array.isArray(navigator.userAgentData.brands))&&navigator.userAgentData.brands.some(s=>s.brand.includes("Chromium"))&&!!Le&&(navigator?.userAgentData?.platform?navigator.userAgentData.platform==="Windows":navigator.userAgent.toLowerCase().indexOf("win")>=0),po=class{constructor(t,e,i){var n;this.hM=[],this.aM=[],this.lM=0,this.lo=0,this.P_=0,this.oM=0,this._M=0,this.uM=null,this.cM=!1,this.Km=new B,this.Zm=new B,this.bd=new B,this.dM=null,this.fM=null,this.Jv=t,this.yn=e,this.yu=i,this.Zv=document.createElement("div"),this.Zv.classList.add("tv-lightweight-charts"),this.Zv.style.overflow="hidden",this.Zv.style.direction="ltr",this.Zv.style.width="100%",this.Zv.style.height="100%",(n=this.Zv).style.userSelect="none",n.style.webkitUserSelect="none",n.style.msUserSelect="none",n.style.MozUserSelect="none",n.style.webkitTapHighlightColor="transparent",this.pM=document.createElement("table"),this.pM.setAttribute("cellspacing","0"),this.Zv.appendChild(this.pM),this.vM=this.mM.bind(this),dn(this.yn)&&this.wM(!0),this.sn=new io(this.xd.bind(this),this.yn,i),this.Qt().Ld().i(this.MM.bind(this),this),this.gM=new mo(this,this.yu),this.pM.appendChild(this.gM.wv());let o=e.autoSize&&this.bM(),r=this.yn.width,a=this.yn.height;if(o||r===0||a===0){let l=t.getBoundingClientRect();r=r||l.width,a=a||l.height}this.SM(r,a),this.xM(),t.appendChild(this.Zv),this.CM(),this.sn.Et().td().i(this.sn.Ta.bind(this.sn),this),this.sn.O_().i(this.sn.Ta.bind(this.sn),this)}Qt(){return this.sn}N(){return this.yn}cv(){return this.hM}yM(){return this.gM}m(){this.wM(!1),this.lM!==0&&window.cancelAnimationFrame(this.lM),this.sn.Ld().u(this),this.sn.Et().td().u(this),this.sn.O_().u(this),this.sn.m();for(let t of this.hM)this.pM.removeChild(t.wv()),t.bw().u(this),t.Sw().u(this),t.m();this.hM=[];for(let t of this.aM)this.PM(t);this.aM=[],S(this.gM).m(),this.Zv.parentElement!==null&&this.Zv.parentElement.removeChild(this.Zv),this.bd.m(),this.Km.m(),this.Zm.m(),this.kM()}SM(t,e,i=!1){if(this.lo===e&&this.P_===t)return;let n=(function(a){let l=Math.floor(a.width),h=Math.floor(a.height);return P({width:l-l%2,height:h-h%2})})(P({width:t,height:e}));this.lo=n.height,this.P_=n.width;let o=this.lo+"px",r=this.P_+"px";if(this.TM()||(S(this.Zv).style.height=o,S(this.Zv).style.width=r),this.pM.style.height=o,this.pM.style.width=r,i){this.lM!==0&&(window.cancelAnimationFrame(this.lM),this.lM=0),this.cM=!1;let a=X.ys();this.uM!==null&&(a.Ss(this.uM),this.uM=null),this.RM(a,performance.now())}else this.sn.Ta()}Bm(t){t===void 0&&(t=X.ys());for(let e=0;e<this.hM.length;e++)this.hM[e].Bm(t._s(e).rs);this.yn.timeScale.visible&&this.gM.Bm(t.ls())}mr(t){let e=dn(this.yn);this.sn.mr(t);let i=dn(this.yn);i!==e&&this.wM(i),t.layout?.panes&&this.DM(),this.CM(),this.IM(t)}bw(){return this.Km}Sw(){return this.Zm}Ld(){return this.bd}VM(t=!1){this.uM!==null&&(this.RM(this.uM,performance.now()),this.uM=null);let e=this.BM(null),i=document.createElement("canvas");i.width=e.width,i.height=e.height;let n=S(i.getContext("2d"));return this.BM(n,t),i}EM(t){return t==="left"&&!this.AM()||t==="right"&&!this.LM()||this.hM.length===0?0:S(t==="left"?this.hM[0].Rw():this.hM[0].Dw()).Vm()}TM(){return this.yn.autoSize&&this.dM!==null}xv(){return this.Zv}zM(t){this.fM=t,this.fM?this.xv().style.setProperty("cursor",t):this.xv().style.removeProperty("cursor")}OM(){return this.fM}NM(t){return tt(this.hM[t]).Mv()}DM(){this.aM.forEach(t=>{t.Pt()})}IM(t){(t.autoSize!==void 0||!this.dM||t.width===void 0&&t.height===void 0)&&(t.autoSize&&!this.dM&&this.bM(),t.autoSize===!1&&this.dM!==null&&this.kM(),t.autoSize||t.width===void 0&&t.height===void 0||this.SM(t.width||this.P_,t.height||this.lo))}BM(t,e){let i=0,n=0,o=this.hM[0],r=(l,h)=>{let c=0;for(let u=0;u<this.hM.length;u++){let d=this.hM[u],m=S(l==="left"?d.Rw():d.Dw()),p=m.gv();if(t!==null&&m.bv(t,h,c,e),c+=p.height,u<this.hM.length-1){let g=this.aM[u],w=g.gv();t!==null&&g.bv(t,h,c),c+=w.height}}};this.AM()&&(r("left",0),i+=S(o.Rw()).gv().width);for(let l=0;l<this.hM.length;l++){let h=this.hM[l],c=h.gv();if(t!==null&&h.bv(t,i,n,e),n+=c.height,l<this.hM.length-1){let u=this.aM[l],d=u.gv();t!==null&&u.bv(t,i,n),n+=d.height}}i+=o.gv().width,this.LM()&&(r("right",i),i+=S(o.Dw()).gv().width);let a=(l,h,c)=>{S(l==="left"?this.gM.Kw():this.gM.Zw()).bv(S(t),h,c)};if(this.yn.timeScale.visible){let l=this.gM.gv();if(t!==null){let h=0;this.AM()&&(a("left",h,n),h=S(o.Rw()).gv().width),this.gM.bv(t,h,n,e),h+=l.width,this.LM()&&a("right",h,n)}n+=l.height}return P({width:i,height:n})}FM(){let t=0,e=0,i=0;for(let w of this.hM)this.AM()&&(e=Math.max(e,S(w.Rw()).Tm(),this.yn.leftPriceScale.minimumWidth)),this.LM()&&(i=Math.max(i,S(w.Dw()).Tm(),this.yn.rightPriceScale.minimumWidth)),t+=w.N_();e=ro(e),i=ro(i);let n=this.P_,o=this.lo,r=Math.max(n-e-i,0),a=1*this.aM.length,l=this.yn.timeScale.visible,h=l?Math.max(this.gM.Jw(),this.yn.timeScale.minimumHeight):0;var c;h=(c=h)+c%2;let u=a+h,d=o<u?0:o-u,m=d/t,p=0,g=window.devicePixelRatio||1;for(let w=0;w<this.hM.length;++w){let v=this.hM[w];v.lw(this.sn.Zn()[w]);let x=0,M=0;M=w===this.hM.length-1?d-p:Math.round(v.N_()*m*g)/g,x=Math.max(M,2),p+=x,v.Im(P({width:r,height:x})),this.AM()&&v.Cw(e,"left"),this.LM()&&v.Cw(i,"right"),v.Rv()&&this.sn.zd(v.Rv(),x)}this.gM.Xw(P({width:l?r:0,height:h}),l?e:0,l?i:0),this.sn.W_(r),this.oM!==e&&(this.oM=e),this._M!==i&&(this._M=i)}wM(t){t?this.Zv.addEventListener("wheel",this.vM,{passive:!1}):this.Zv.removeEventListener("wheel",this.vM)}WM(t){switch(t.deltaMode){case t.DOM_DELTA_PAGE:return 120;case t.DOM_DELTA_LINE:return 32}return Lc?1/window.devicePixelRatio:1}mM(t){if(!(t.deltaX!==0&&this.yn.handleScroll.mouseWheel||t.deltaY!==0&&this.yn.handleScale.mouseWheel))return;let e=this.WM(t),i=e*t.deltaX/100,n=-e*t.deltaY/100;if(t.cancelable&&t.preventDefault(),n!==0&&this.yn.handleScale.mouseWheel){let o=Math.sign(n)*Math.min(1,Math.abs(n)),r=t.clientX-this.Zv.getBoundingClientRect().left;this.Qt().$d(r,o)}i!==0&&this.yn.handleScroll.mouseWheel&&this.Qt().jd(-80*i)}RM(t,e){let i=t.ls();i===3&&this.HM(),i!==3&&i!==2||(this.UM(t),this.$M(t,e),this.gM.Pt(),this.hM.forEach(n=>{n._w()}),this.uM?.ls()===3&&(this.uM.Ss(t),this.HM(),this.UM(this.uM),this.$M(this.uM,e),t=this.uM,this.uM=null)),this.Bm(t)}$M(t,e){for(let i of t.bs())this.xs(i,e)}UM(t){let e=this.sn.Zn();for(let i=0;i<e.length;i++)t._s(i).hs&&e[i].au()}xs(t,e){let i=this.sn.Et();switch(t.ds){case 0:i.sd();break;case 1:i.ed(t.Wt);break;case 2:i.Ms(t.Wt);break;case 3:i.gs(t.Wt);break;case 4:i.Uc();break;case 5:i.gs(t.Wt.Xc(e))}}xd(t){this.uM!==null?this.uM.Ss(t):this.uM=t,this.cM||(this.cM=!0,this.lM=window.requestAnimationFrame(e=>{if(this.cM=!1,this.lM=0,this.uM!==null){let i=this.uM;this.uM=null,this.RM(i,e);for(let n of i.bs())if(n.ds===5&&!n.Wt.Gc(e)){this.Qt().ps(n.Wt);break}}}))}HM(){this.xM()}PM(t){this.pM.removeChild(t.wv()),t.m()}xM(){let t=this.sn.Zn(),e=t.length,i=this.hM.length;for(let n=e;n<i;n++){let o=tt(this.hM.pop());this.pM.removeChild(o.wv()),o.bw().u(this),o.Sw().u(this),o.m();let r=this.aM.pop();r!==void 0&&this.PM(r)}for(let n=i;n<e;n++){let o=new uo(this,t[n]);if(o.bw().i(this.jM.bind(this,o),this),o.Sw().i(this.qM.bind(this,o),this),this.hM.push(o),n>0){let r=new ao(this,n-1,n);this.aM.push(r),this.pM.insertBefore(r.wv(),this.gM.wv())}this.pM.insertBefore(o.wv(),this.gM.wv())}for(let n=0;n<e;n++){let o=t[n],r=this.hM[n];r.Rv()!==o?r.lw(o):r.aw()}this.CM(),this.FM()}YM(t,e,i,n){let o=new Map;t!==null&&this.sn.Jn().forEach(c=>{let u=c.Un().Hn(t);u!==null&&o.set(c,u)});let r;if(t!==null){let c=this.sn.Et().en(t)?.originalTime;c!==void 0&&(r=c)}let a=this.Qt().uu(),l=this.KM(n),h=(function(c,u){let d=c!==null&&c._u instanceof _e?c._u:void 0,m=c?.gu?.ie,p=u!==void 0&&u!==-1?u:void 0;return c===null||c.re===void 0?{ZM:d,GM:m}:{ZM:d,GM:m,XM:{ds:c.re,JM:(g=c._u,w=c.re,g instanceof oi?"pane-primitive":w==="marker"||w==="primitive"?"series-primitive":"series"),QM:bc(c.re,m),q_:d,tg:m,ig:p}};var g,w})(a,l);return{th:r,$n:t??void 0,ng:e??void 0,ig:l!==-1?l:void 0,ZM:h.ZM,sg:o,GM:h.GM,XM:h.XM,eg:i??void 0}}KM(t){let e=-1;if(t)e=this.hM.indexOf(t);else{let i=this.Qt().Ad().Kn();i!==null&&(e=this.Qt().Zn().indexOf(i))}return e}jM(t,e,i,n){this.Km.p(()=>this.YM(e,i,n,t))}qM(t,e,i,n){this.Zm.p(()=>this.YM(e,i,n,t))}MM(t,e,i){this.zM(this.Qt().uu()?.Mu??null),this.bd.p(()=>this.YM(t,e,i))}CM(){let t=this.yn.timeScale.visible?"":"none";this.gM.wv().style.display=t}AM(){return this.hM[0].Rv().G_().N().visible}LM(){return this.hM[0].Rv().X_().N().visible}bM(){return"ResizeObserver"in window&&(this.dM=new ResizeObserver(t=>{let e=t[t.length-1];if(!e)return;let i=e.contentRect.width,n=e.contentRect.height;this.SM(i,n,!0)}),this.dM.observe(this.Jv,{box:"border-box"}),!0)}kM(){this.dM!==null&&this.dM.disconnect(),this.dM=null}};function dn(s){return!!(s.handleScroll.mouseWheel||s.handleScale.mouseWheel)}function zc(s){return s.open===void 0&&s.value===void 0}function Ec(s){return(function(t){return t.open!==void 0})(s)||(function(t){return t.value!==void 0})(s)}function ll(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.color!==void 0&&(o.R=e.color),o}function kc(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.lineColor!==void 0&&(o.vt=e.lineColor),e.topColor!==void 0&&(o.oh=e.topColor),e.bottomColor!==void 0&&(o._h=e.bottomColor),o}function Ac(s,t,e,i){let n=e.value,o={$n:t,wt:s,Wt:[n,n,n,n],th:i};return e.topLineColor!==void 0&&(o.uh=e.topLineColor),e.bottomLineColor!==void 0&&(o.dh=e.bottomLineColor),e.topFillColor1!==void 0&&(o.fh=e.topFillColor1),e.topFillColor2!==void 0&&(o.ph=e.topFillColor2),e.bottomFillColor1!==void 0&&(o.mh=e.bottomFillColor1),e.bottomFillColor2!==void 0&&(o.wh=e.bottomFillColor2),o}function Rc(s,t,e,i){let n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),n}function Tc(s,t,e,i){let n={$n:t,wt:s,Wt:[e.open,e.high,e.low,e.close],th:i};return e.color!==void 0&&(n.R=e.color),e.borderColor!==void 0&&(n.Ht=e.borderColor),e.wickColor!==void 0&&(n.ah=e.wickColor),n}function Pc(s,t,e,i,n){let o=tt(n)(e),r=Math.max(...o),a=Math.min(...o),l=o[o.length-1],h=[l,r,a,l],{time:c,color:u,...d}=e;return{$n:t,wt:s,Wt:h,th:i,ce:d,R:u}}function ve(s){return s.Wt!==void 0}function hl(s,t){return t.customValues!==void 0&&(s.rg=t.customValues),s}function ee(s){return(t,e,i,n,o,r)=>(function(a,l){return l?l(a):zc(a)})(i,r)?hl({wt:t,$n:e,th:n},i):hl(s(t,e,i,n,o),i)}function cl(s){return{Candlestick:ee(Tc),Bar:ee(Rc),Area:ee(kc),Baseline:ee(Ac),Histogram:ee(ll),Line:ee(ll),Custom:ee(Pc)}[s]}function ul(s){return{$n:0,hg:new Map,Na:s}}function dl(s,t){if(s!==void 0&&s.length!==0)return{ag:t.key(s[0].wt),lg:t.key(s[s.length-1].wt)}}function ml(s){let t;return s.forEach(e=>{t===void 0&&(t=e.th)}),tt(t)}var fo=class{constructor(t){this.og=new Map,this._g=new Map,this.ug=new Map,this.cg=[],this.yu=t}m(){this.og.clear(),this._g.clear(),this.ug.clear(),this.cg=[]}dg(t,e){let i=this.og.size!==0,n=!1,o=this._g.get(t);if(o!==void 0)if(this._g.size===1)i=!1,n=!0,this.og.clear();else for(let l of this.cg)l.pointData.hg.delete(t)&&(n=!0);let r=[];if(e.length!==0){let l=e.map(m=>m.time),h=this.yu.createConverterToInternalObj(e),c=cl(t.Sh()),u=t.cl(),d=t.dl();r=e.map((m,p)=>{let g=h(m.time),w=this.yu.key(g),v=this.og.get(w);v===void 0&&(v=ul(g),this.og.set(w,v),n=!0);let x=c(g,v.$n,m,l[p],u,d);return v.hg.set(t,x),x})}i&&this.fg(),this.pg(t,r);let a=-1;if(n){let l=[];this.og.forEach(h=>{l.push({timeWeight:0,time:h.Na,pointData:h,originalTime:ml(h.hg)})}),l.sort((h,c)=>this.yu.key(h.time)-this.yu.key(c.time)),a=this.vg(l)}return this.mg(t,a,(function(l,h,c){let u=dl(l,c),d=dl(h,c);if(u!==void 0&&d!==void 0)return{wg:!1,Ba:u.lg>=d.lg&&u.ag>=d.ag}})(this._g.get(t),o,this.yu))}rf(t){return this.dg(t,[])}Mg(t,e,i){if(i&&t.Wa())throw new Error("Historical updates are not supported when conflation is enabled. Conflation requires data to be processed in order.");let n=e;(function(v){v.th===void 0&&(v.th=v.time)})(n),this.yu.preprocessData(e);let o=this.yu.createConverterToInternalObj([e])(e.time),r=this.ug.get(t);if(!i&&r!==void 0&&this.yu.key(o)<this.yu.key(r))throw new Error(`Cannot update oldest data, last time=${r}, new time=${o}`);let a=this.og.get(this.yu.key(o));if(i&&a===void 0)throw new Error("Cannot update non-existing data point when historicalUpdate is true");let l=a===void 0;a===void 0&&(a=ul(o),this.og.set(this.yu.key(o),a));let h=cl(t.Sh()),c=t.cl(),u=t.dl(),d=h(o,a.$n,e,n.th,c,u),m=!i&&!l&&r!==void 0&&this.yu.key(o)===this.yu.key(r);a.hg.set(t,d),i?this.gg(t,d,a.$n):m&&t.Wa()&&ve(d)?(t.Dr(d),this.bg(t,d)):this.bg(t,d);let p={Ba:ve(d),wg:i};if(!l)return this.mg(t,-1,p);let g={timeWeight:0,time:a.Na,pointData:a,originalTime:ml(a.hg)},w=ne(this.cg,this.yu.key(g.time),(v,x)=>this.yu.key(v.time)<x);this.cg.splice(w,0,g);for(let v=w;v<this.cg.length;++v)Hi(this.cg[v].pointData,v);return this.yu.fillWeightsForPoints(this.cg,w),this.mg(t,w,p)}Sg(t,e){let i=this._g.get(t);if(i===void 0||e<=0)return[[],this.xg()];e=Math.min(e,i.length);let n=i.splice(-e).reverse();i.length===0?this.ug.delete(t):this.ug.set(t,i[i.length-1].wt);for(let o of n){let r=this.og.get(this.yu.key(o.wt));if(r&&(r.hg.delete(t),r.hg.size===0)){this.og.delete(this.yu.key(r.Na)),this.cg.splice(r.$n,1);for(let a=r.$n;a<this.cg.length;++a)Hi(this.cg[a].pointData,a)}}return[n,this.mg(t,this.cg.length-1,{wg:!1,Ba:!1})]}bg(t,e){let i=this._g.get(t);i===void 0&&(i=[],this._g.set(t,i));let n=i.length!==0?i[i.length-1]:null;n===null||this.yu.key(e.wt)>this.yu.key(n.wt)?ve(e)&&i.push(e):ve(e)?i[i.length-1]=e:i.splice(-1,1),this.ug.set(t,e.wt)}gg(t,e,i){let n=this._g.get(t);n===void 0&&(n=[],this._g.set(t,n));let o=ne(n,i,(l,h)=>l.$n<h),r=o<n.length&&n[o].$n===i,a=this.ug.get(t);(a===void 0||this.yu.key(e.wt)>this.yu.key(a))&&this.ug.set(t,e.wt),ve(e)?r?n[o]=e:n.splice(o,0,e):r&&n.splice(o,1)}pg(t,e){e.length!==0?(this._g.set(t,e.filter(ve)),this.ug.set(t,e[e.length-1].wt)):(this._g.delete(t),this.ug.delete(t))}fg(){for(let t of this.cg)t.pointData.hg.size===0&&this.og.delete(this.yu.key(t.time))}vg(t){let e=-1;for(let i=0;i<this.cg.length&&i<t.length;++i){let n=this.cg[i],o=t[i];if(this.yu.key(n.time)!==this.yu.key(o.time)){e=i;break}o.timeWeight=n.timeWeight,Hi(o.pointData,i)}if(e===-1&&this.cg.length!==t.length&&(e=Math.min(this.cg.length,t.length)),e===-1)return this.cg=t,-1;for(let i=e;i<t.length;++i)Hi(t[i].pointData,i);return this.yu.fillWeightsForPoints(t,e),this.cg=t,e}Cg(){if(this._g.size===0)return null;let t=0;return this._g.forEach(e=>{e.length!==0&&(t=Math.max(t,e[e.length-1].$n))}),t}mg(t,e,i){let n=this.xg();if(e!==-1)this._g.forEach((o,r)=>{n.q_.set(r,{ce:o,yg:r===t?i:void 0})}),this._g.has(t)||n.q_.set(t,{ce:[],yg:i}),n.Et.Pg=this.cg,n.Et.kg=e;else{let o=this._g.get(t);n.q_.set(t,{ce:o||[],yg:i})}return n}xg(){return{q_:new Map,Et:{Dc:this.Cg()}}}};function Hi(s,t){s.$n=t,s.hg.forEach(e=>{e.$n=t})}function $c(s,t){return s._t<t}function Fc(s,t){return t<s._t}function go(s,t,e,i){return ne(s,t,$c,e,i)}function vo(s,t,e,i){return ko(s,t,Fc,e,i)}function Qi(s,t,e){return{se:s,ee:t,re:e}}function pl(s,t,e,i){return s>=t-i&&s<=e+i}function Ze(s,t,e,i,n,o){let r=n-e,a=o-i;if(r===0&&a===0)return Math.hypot(s-e,t-i);let l=((s-e)*r+(t-i)*a)/(r*r+a*a),h=Math.max(0,Math.min(1,l)),c=e+r*h,u=i+a*h;return Math.hypot(s-c,t-u)}var mn=[0,0];function Ic(s,t,e){return t===void 0||t.wt!==s.wt-1?s._t-e/2:(t._t+s._t)/2}function Oc(s,t,e){return t===void 0||t.wt!==s.wt+1?s._t+e/2:(s._t+t._t)/2}function Nc(s,t,e,i,n,o,r){if(t===null||t.from>=t.to||s.length===0)return null;let a=n/2+o,l=go(s,e-a,t.from,t.to),h=vo(s,e+a,l,t.to);if(l>=h)return null;let c=Number.POSITIVE_INFINITY;for(let u=l;u<h;u++){let d=s[u],m=u>t.from?s[u-1]:void 0,p=u<t.to-1?s[u+1]:void 0,g=Ic(d,m,n)-o,w=Oc(d,p,n)+o;if(e<g||e>w)continue;r(d,mn);let v=mn[0],x=mn[1],M=Math.min(v,x),C=Math.max(v,x),k=M-o,z=C+o;if(i>=M&&i<=C)c=Math.min(c,0);else if(i>=k&&i<=z){let E=Math.min(Math.abs(i-M),Math.abs(C-i));c=Math.min(c,E)}}return Number.isFinite(c)?Qi(c,0,"series-range"):null}function Bc(s,t){return s.wt<t}function qc(s,t){return t<s.wt}function Dc(s,t,e){let i=t.Fa(),n=t.bi(),o=ne(s,i,Bc),r=ko(s,n,qc);if(!e)return{from:o,to:r};let a=o,l=r;return o>0&&o<s.length&&s[o].wt>=i&&(a=o-1),r>0&&r<s.length&&s[r-1].wt<=n&&(l=r+1),{from:a,to:l}}var us=class{constructor(t,e,i){this.Tg=!0,this.Rg=!0,this.Dg=!0,this.Ig=[],this.Vg=null,this.Bg=-1,this.le=t,this.oe=e,this.Eg=i}Pt(t){this.Tg=!0,t==="data"&&(this.Rg=!0),t==="options"&&(this.Dg=!0)}Tt(){return this.le.It()?(this.Ag(),this.Vg===null?null:this.Lg):null}Qs(t,e){return this.le.It()?(this.Ag(),this.Vg===null?null:this.zg(t,e)):null}zg(t,e){return null}Og(){this.Ig=this.Ig.map(t=>({...t,...this.le.xa().xh(t.wt)}))}Ng(){this.Vg=null}Ag(){let t=this.oe.Et(),e=t.N().enableConflation?t.rd():0;e!==this.Bg&&(this.Rg=!0,this.Bg=e),this.Rg&&(this.Fg(),this.Rg=!1),this.Dg&&(this.Og(),this.Dg=!1),this.Tg&&(this.Wg(),this.Tg=!1)}Wg(){let t=this.le.Ft(),e=this.oe.Et();if(this.Ng(),e.Gi()||t.Gi())return;let i=e.Ae();if(i===null||this.le.Un().Rh()===0)return;let n=this.le.Lt();n!==null&&(this.Vg=Dc(this.Ig,i,this.Eg),this.Hg(t,e,n.Wt),this.Ug())}},wo=class{constructor(t,e){this.$g=t,this.Ki=e}st(t,e,i){this.$g.draw(t,this.Ki,e,i)}};function Vc(s){switch(s){case"point":return 2;case"range":return 0;default:return 1}}var bo=class extends us{constructor(t,e,i){super(t,e,!1),this.Kh=i,this.$g=this.Kh.renderer(),this.Lg=new wo(this.$g,n=>this.jg(n))}get ba(){return this.Kh.conflationReducer}Ua(t){return this.Kh.priceValueBuilder(t)}fl(t){return this.Kh.isWhitespace(t)}zg(t,e){let i=this.$g.hitTest?.(t,e,r=>this.jg(r));if(i!=null)return{se:(n=i).distance,ee:Vc(n.type),re:"custom",Mu:n.cursorStyle,ie:n.objectId,ne:n.hitTestData};var n;let o=Nc(this.Ig,this.Vg,t,e,this.oe.Et().wl(),this.le.N().hitTestTolerance,(r,a)=>{let l=r.qg,h=NaN,c=NaN;if(l!==void 0&&!this.Kh.isWhitespace(l))for(let u of this.Kh.priceValueBuilder(l)){let d=this.jg(u);d!==null&&(h=Number.isNaN(h)?d:Math.min(h,d),c=Number.isNaN(c)?d:Math.max(c,d))}a[0]=h,a[1]=c});return o===null?null:{...o,re:"custom"}}Fg(){let t=this.le.xa();this.Ig=this.le.$a().Eh().map(e=>({wt:e.$n,_t:NaN,...t.xh(e.$n),qg:e.ce}))}Hg(t,e){e.Ic(this.Ig,fn(this.Vg))}Ug(){this.Kh.update({bars:this.Ig.map(Wc),barSpacing:this.oe.Et().wl(),visibleRange:this.Vg,conflationFactor:this.oe.Et().rd()},this.le.N())}jg(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}};function Wc(s){return{x:s._t,time:s.wt,originalData:s.qg,barColor:s.eh}}var Hc={color:"#2196f3"},Uc=(s,t,e)=>{let i=Nt(e);return new bo(s,t,i)};function To(s){let t={value:s.Wt[3],time:s.th};return s.rg!==void 0&&(t.customValues=s.rg),t}function fl(s){let t=To(s);return s.R!==void 0&&(t.color=s.R),t}function Qc(s){let t=To(s);return s.vt!==void 0&&(t.lineColor=s.vt),s.oh!==void 0&&(t.topColor=s.oh),s._h!==void 0&&(t.bottomColor=s._h),t}function Kc(s){let t=To(s);return s.uh!==void 0&&(t.topLineColor=s.uh),s.dh!==void 0&&(t.bottomLineColor=s.dh),s.fh!==void 0&&(t.topFillColor1=s.fh),s.ph!==void 0&&(t.topFillColor2=s.ph),s.mh!==void 0&&(t.bottomFillColor1=s.mh),s.wh!==void 0&&(t.bottomFillColor2=s.wh),t}function $l(s){let t={open:s.Wt[0],high:s.Wt[1],low:s.Wt[2],close:s.Wt[3],time:s.th};return s.rg!==void 0&&(t.customValues=s.rg),t}function jc(s){let t=$l(s);return s.R!==void 0&&(t.color=s.R),t}function Gc(s){let t=$l(s),{R:e,Ht:i,ah:n}=s;return e!==void 0&&(t.color=e),i!==void 0&&(t.borderColor=i),n!==void 0&&(t.wickColor=n),t}function Ki(s){return{Area:Qc,Line:fl,Baseline:Kc,Histogram:fl,Bar:jc,Candlestick:Gc,Custom:Yc}[s]}function Yc(s){let t=s.th;return{...s.ce,time:t}}var Xc={vertLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},horzLine:{color:"#9598A1",width:1,style:3,visible:!0,labelVisible:!0,labelBackgroundColor:"#131722"},mode:1,doNotSnapToHiddenSeriesIndices:!1},Zc={vertLines:{color:"#D6DCDE",style:0,visible:!0},horzLines:{color:"#D6DCDE",style:0,visible:!0}},Jc={background:{type:"solid",color:"#FFFFFF"},textColor:"#191919",fontSize:12,fontFamily:Sl,panes:{enableResize:!0,separatorColor:"#E0E3EB",separatorHoverColor:"rgba(178, 181, 189, 0.2)"},attributionLogo:!0,colorSpace:"srgb",colorParsers:[]},pn={autoScale:!0,mode:0,invertScale:!1,alignLabels:!0,borderVisible:!0,borderColor:"#2B2B43",entireTextOnly:!1,visible:!1,ticksVisible:!1,scaleMargins:{bottom:.1,top:.2},minimumWidth:0,ensureEdgeTickMarksVisible:!1,tickMarkDensity:2.5},tu={rightOffset:0,barSpacing:6,minBarSpacing:.5,maxBarSpacing:0,fixLeftEdge:!1,fixRightEdge:!1,lockVisibleTimeRangeOnResize:!1,rightBarStaysOnScroll:!1,borderVisible:!0,borderColor:"#2B2B43",visible:!0,timeVisible:!1,secondsVisible:!0,shiftVisibleRangeOnNewBar:!0,allowShiftVisibleRangeOnWhitespaceReplacement:!1,ticksVisible:!1,uniformDistribution:!1,minimumHeight:0,allowBoldLabels:!0,ignoreWhitespaceIndices:!1,enableConflation:!1,conflationThresholdFactor:1,precomputeConflationOnInit:!1,precomputeConflationPriority:"background"};function gl(){return{addDefaultPane:!0,hoveredSeriesOnTop:!0,width:0,height:0,autoSize:!1,layout:Jc,crosshair:Xc,grid:Zc,overlayPriceScales:{...pn},leftPriceScale:{...pn,visible:!1},rightPriceScale:{...pn,visible:!0},defaultVisiblePriceScaleId:"right",timeScale:tu,localization:{locale:Le?navigator.language:"",dateFormat:"dd MMM 'yy"},handleScroll:{mouseWheel:!0,pressedMouseMove:!0,horzTouchDrag:!0,vertTouchDrag:!0},handleScale:{axisPressedMouseMove:{time:!0,price:!0},axisDoubleClickReset:{time:!0,price:!0},mouseWheel:!0,pinch:!0},kineticScroll:{mouse:!1,touch:!0},trackingMode:{exitMode:1}}}var ds=class{constructor(t,e,i){this._v=t,this.Yg=e,this.Kg=i??0}applyOptions(t){this._v.Qt().Bd(this.Yg,t,this.Kg)}options(){let t=this._v.Qt(),e=t.Ed(this.Yg,this.Kg);return e==null?El(t.N().overlayPriceScales):e.Ft.N()}width(){return fs(this.Yg)?this._v.EM(this.Yg):0}setVisibleRange(t){this.setAutoScale(!1),this.Ki().Ko(new st(t.from,t.to))}getVisibleRange(){let t,e,i=this.Ki().lr();if(i===null)return null;if(this.Ki().ro()){let n=this.Ki().b_(),o=Rl(n);i=be(i,this.Ki().ao()),t=Number((Math.round(i.Qe()/n)*n).toFixed(o)),e=Number((Math.round(i.tr()/n)*n).toFixed(o))}else t=i.Qe(),e=i.tr();return{from:t,to:e}}setAutoScale(t){this.applyOptions({autoScale:t})}Ki(){return S(this._v.Qt().Ed(this.Yg,this.Kg)).Ft}},yo=class{constructor(t,e,i,n){this._v=t,this.yt=i,this.Zg=e,this.Gg=n}getHeight(){return this.yt.$t()}setHeight(t){let e=this._v.Qt(),i=e.ff(this.yt);e.Nd(i,t)}getStretchFactor(){return this.yt.N_()}setStretchFactor(t){this.yt.F_(t),this._v.Qt().Ta()}paneIndex(){return this._v.Qt().ff(this.yt)}moveTo(t){let e=this.paneIndex();e!==t&&(Y(t>=0&&t<this._v.cv().length,"Invalid pane index"),this._v.Qt().Wd(e,t))}getSeries(){return this.yt.q_().map(t=>this.Zg(t))??[]}getHTMLElement(){let t=this._v.cv();return t&&t.length!==0&&t[this.paneIndex()]?t[this.paneIndex()].wv():null}attachPrimitive(t){this.yt._l(t),t.attached&&t.attached({chart:this.Gg,requestUpdate:()=>this.yt.Qt().Ta()})}detachPrimitive(t){this.yt.ul(t)}priceScale(t){if(this.yt.z_(t)===null)throw new Error(`Cannot find price scale with id: ${t}`);return new ds(this._v,t,this.paneIndex())}setPreserveEmptyPane(t){this.yt.U_(t)}preserveEmptyPane(){return this.yt.j_()}addCustomSeries(t,e={},i=0){return this.Gg.addCustomSeries(t,e,i)}addSeries(t,e={}){return this.Gg.addSeries(t,e,this.paneIndex())}},eu={color:"#FF0000",price:0,lineStyle:2,lineWidth:1,hitTestTolerance:7,lineVisible:!0,axisLabelVisible:!0,title:"",axisLabelColor:"",axisLabelTextColor:""},ms=class{constructor(t){this.ur=t}applyOptions(t){this.ur.mr(t)}options(){return this.ur.N()}Xg(){return this.ur}},xo=class{constructor(t,e,i,n,o,r){this.Jg=new B,this.le=t,this.Qg=e,this.tb=i,this.yu=o,this.Gg=n,this.ib=r}m(){this.Jg.m()}priceFormatter(){return this.le.el()}priceToCoordinate(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Nt(t,e.Wt)}coordinateToPrice(t){let e=this.le.Lt();return e===null?null:this.le.Ft().Tn(t,e.Wt)}barsInLogicalRange(t){if(t===null)return null;let e=new ye(new ie(t.from,t.to)).Hu(),i=this.le.Un();if(i.Gi())return null;let n=i.Hn(e.Fa(),1),o=i.Hn(e.bi(),-1),r=S(i.Dh()),a=S(i.Qn());if(n!==null&&o!==null&&n.$n>o.$n)return{barsBefore:t.from-r,barsAfter:a-t.to};let l={barsBefore:n===null||n.$n===r?t.from-r:n.$n-r,barsAfter:o===null||o.$n===a?a-t.to:a-o.$n};return n!==null&&o!==null&&(l.from=n.th,l.to=o.th),l}setData(t){this.yu,this.le.Sh(),this.Qg.nb(this.le,t),this.sb("full")}update(t,e=!1){this.le.Sh(),this.Qg.eb(this.le,t,e),this.sb("update")}pop(t=1){let e=this.Qg.rb(this.le,t);e.length!==0&&this.sb("update");let i=Ki(this.seriesType());return e.map(n=>i(n))}dataByIndex(t,e){let i=this.le.Un().Hn(t,e);return i===null?null:Ki(this.seriesType())(i)}data(){let t=Ki(this.seriesType());return this.le.Un().Eh().map(e=>t(e))}subscribeDataChanged(t){this.Jg.i(t)}unsubscribeDataChanged(t){this.Jg._(t)}applyOptions(t){this.le.mr(t)}options(){return kt(this.le.N())}priceScale(){return this.tb.priceScale(this.le.Ft().vl(),this.getPane().paneIndex())}createPriceLine(t){let e=it(kt(eu),t),i=this.le.Aa(e);return new ms(i)}removePriceLine(t){this.le.La(t.Xg())}priceLines(){return this.le.za().map(t=>new ms(t))}seriesType(){return this.le.Sh()}lastValueData(t){let e=this.le.Le(t);return e.ze?{noData:!0}:{noData:!1,price:e.Mt,color:e.R}}attachPrimitive(t){this.le._l(t),t.attached&&t.attached({chart:this.Gg,series:this,requestUpdate:()=>this.le.Qt().Ta(),horzScaleBehavior:this.yu})}detachPrimitive(t){this.le.ul(t),t.detached&&t.detached(),this.le.Qt().Ta()}getPane(){let t=this.le,e=S(this.le.Qt().Ks(t));return this.ib(e)}moveToPane(t){this.le.Qt()._f(this.le,t)}seriesOrder(){let t=this.le.Qt().Ks(this.le);return t===null?-1:t.q_().indexOf(this.le)}setSeriesOrder(t){let e=this.le.Qt().Ks(this.le);e!==null&&e.pu(this.le,t)}sb(t){this.Jg.v()&&this.Jg.p(t)}},Co=class{constructor(t,e,i){this.hb=new B,this.Ju=new B,this.Uw=new B,this.sn=t,this.na=t.Et(),this.gM=e,this.na.Jc().i(this.ab.bind(this)),this.na.Qc().i(this.lb.bind(this)),this.gM.Gw().i(this.ob.bind(this)),this.yu=i}m(){this.na.Jc().u(this),this.na.Qc().u(this),this.gM.Gw().u(this),this.hb.m(),this.Ju.m(),this.Uw.m()}scrollPosition(){return this.na.Oc()}scrollToPosition(t,e){e?this.na.Zc(t,1e3):this.sn.gs(t)}scrollToRealTime(){this.na.Kc()}getVisibleRange(){let t=this.na.xc();return t===null?null:{from:t.from.originalTime,to:t.to.originalTime}}setVisibleRange(t){let e={from:this.yu.convertHorzItemToInternal(t.from),to:this.yu.convertHorzItemToInternal(t.to)},i=this.na.kc(e);this.sn.af(i)}getVisibleLogicalRange(){let t=this.na.Sc();return t===null?null:{from:t.Fa(),to:t.bi()}}setVisibleLogicalRange(t){Y(t.from<=t.to,"The from index cannot be after the to index."),this.sn.af(t)}resetTimeScale(){this.sn.ws()}fitContent(){this.sn.sd()}logicalToCoordinate(t){let e=this.sn.Et();return e.Gi()?null:e.jt(t)}coordinateToLogical(t){return this.na.Gi()?null:this.na.Vc(t)}timeToIndex(t,e){let i=this.yu.convertHorzItemToInternal(t);return this.na.Mc(i,e)}timeToCoordinate(t){let e=this.timeToIndex(t,!1);return e===null?null:this.na.jt(e)}coordinateToTime(t){let e=this.sn.Et(),i=e.Vc(t),n=e.en(i);return n===null?null:n.originalTime}width(){return this.gM.Mv().width}height(){return this.gM.Mv().height}subscribeVisibleTimeRangeChange(t){this.hb.i(t)}unsubscribeVisibleTimeRangeChange(t){this.hb._(t)}subscribeVisibleLogicalRangeChange(t){this.Ju.i(t)}unsubscribeVisibleLogicalRangeChange(t){this.Ju._(t)}subscribeSizeChange(t){this.Uw.i(t)}unsubscribeSizeChange(t){this.Uw._(t)}applyOptions(t){this.na.mr(t)}options(){return{...kt(this.na.N()),barSpacing:this.na.wl()}}ab(){this.hb.v()&&this.hb.p(this.getVisibleRange())}lb(){this.Ju.v()&&this.Ju.p(this.getVisibleLogicalRange())}ob(t){this.Uw.p(t.width,t.height)}};function vl(s){return(function(t){if(Fi(t.handleScale)){let i=t.handleScale;t.handleScale={axisDoubleClickReset:{time:i,price:i},axisPressedMouseMove:{time:i,price:i},mouseWheel:i,pinch:i}}else if(t.handleScale!==void 0){let{axisPressedMouseMove:i,axisDoubleClickReset:n}=t.handleScale;Fi(i)&&(t.handleScale.axisPressedMouseMove={time:i,price:i}),Fi(n)&&(t.handleScale.axisDoubleClickReset={time:n,price:n})}let e=t.handleScroll;Fi(e)&&(t.handleScroll={horzTouchDrag:e,vertTouchDrag:e,mouseWheel:e,pressedMouseMove:e})})(s),s}var So=class{constructor(t,e,i){this._b=new Map,this.ub=new Map,this.cb=new B,this.fb=new B,this.pb=new B,this.vd=new WeakMap,this.mb=new fo(e);let n=i===void 0?kt(gl()):it(kt(gl()),vl(i));this.wb=e,this._v=new po(t,n,e),this._v.bw().i(r=>{this.cb.v()&&this.cb.p(this.Mb(r()))},this),this._v.Sw().i(r=>{this.fb.v()&&this.fb.p(this.Mb(r()))},this),this._v.Ld().i(r=>{this.pb.v()&&this.pb.p(this.Mb(r()))},this);let o=this._v.Qt();this.gb=new Co(o,this._v.yM(),this.wb)}remove(){this._v.bw().u(this),this._v.Sw().u(this),this._v.Ld().u(this),this.gb.m(),this._v.m(),this._b.clear(),this.ub.clear(),this.cb.m(),this.fb.m(),this.pb.m(),this.mb.m()}resize(t,e,i){this.autoSizeActive()||this._v.SM(t,e,i)}addCustomSeries(t,e={},i=0){let n=(o=>({type:"Custom",isBuiltIn:!1,defaultOptions:{...Hc,...o.defaultOptions()},bb:Uc,Sb:o}))(Nt(t));return this.xb(n,e,i)}addSeries(t,e={},i=0){return this.xb(t,e,i)}removeSeries(t){let e=tt(this._b.get(t)),i=this.mb.rf(e);this._v.Qt().rf(e),this.Cb(i),this._b.delete(t),this.ub.delete(e)}nb(t,e){this.Cb(this.mb.dg(t,e))}eb(t,e,i){this.Cb(this.mb.Mg(t,e,i))}rb(t,e){let[i,n]=this.mb.Sg(t,e);return i.length!==0&&this.Cb(n),i}subscribeClick(t){this.cb.i(t)}unsubscribeClick(t){this.cb._(t)}subscribeCrosshairMove(t){this.pb.i(t)}unsubscribeCrosshairMove(t){this.pb._(t)}subscribeDblClick(t){this.fb.i(t)}unsubscribeDblClick(t){this.fb._(t)}priceScale(t,e=0){return new ds(this._v,t,e)}timeScale(){return this.gb}applyOptions(t){this._v.mr(vl(t))}options(){return this._v.N()}takeScreenshot(t=!1,e=!1){let i,n;try{e||(i=this._v.Qt().N().crosshair.mode,this._v.mr({crosshair:{mode:2}})),n=this._v.VM(t)}finally{e||i===void 0||this._v.Qt().mr({crosshair:{mode:i}})}return n}addPane(t=!1){let e=this._v.Qt().pf();return e.U_(t),this.yb(e)}removePane(t){this._v.Qt().Od(t)}swapPanes(t,e){this._v.Qt().Fd(t,e)}autoSizeActive(){return this._v.TM()}chartElement(){return this._v.xv()}panes(){return this._v.Qt().Zn().map(t=>this.yb(t))}paneSize(t=0){let e=this._v.NM(t);return{height:e.height,width:e.width}}setCrosshairPosition(t,e,i){let n=this._b.get(i);if(n===void 0)return;let o=this._v.Qt().Ks(n);o!==null&&this._v.Qt().Jd(t,e,o)}clearCrosshairPosition(){this._v.Qt().Qd(!0)}horzBehaviour(){return this.wb}xb(t,e={},i=0){Y(t.bb!==void 0),(function(l){if(l===void 0||l.type==="custom")return;let h=l;h.minMove!==void 0&&h.precision===void 0&&(h.precision=Rl(h.minMove))})(e.priceFormat),t.type==="Candlestick"&&(function(l){l.borderColor!==void 0&&(l.borderUpColor=l.borderColor,l.borderDownColor=l.borderColor),l.wickColor!==void 0&&(l.wickUpColor=l.wickColor,l.wickDownColor=l.wickColor)})(e);let n=it(kt(xl),kt(t.defaultOptions),e),o=t.bb,r=new _e(this._v.Qt(),t.type,n,o,t.Sb);this._v.Qt().sf(r,i);let a=new xo(r,this,this,this,this.wb,l=>this.yb(l));return this._b.set(a,r),this.ub.set(r,a),a}Cb(t){let e=this._v.Qt();for(let i of t.q_.keys())i.Va();e.tf(t.Et.Dc,t.Et.Pg,t.Et.kg),t.q_.forEach((i,n)=>n.ht(i.ce,i.yg)),e.Et().dc(),e.Lc()}Pb(t){return tt(this.ub.get(t))}kb(t){return t!==void 0&&this.ub.has(t)?this.Pb(t):void 0}Mb(t){let e=new Map;t.sg.forEach((o,r)=>{let a=r.Sh(),l=Ki(a)(o);if(a!=="Custom")Y(Ec(l));else{let h=r.dl();Y(!h||h(l)===!1)}e.set(this.Pb(r),l)});let i=this.kb(t.ZM),n=t.XM===void 0?void 0:{type:t.XM.ds,sourceKind:t.XM.JM,objectKind:t.XM.QM,series:this.kb(t.XM.q_),objectId:t.XM.tg,paneIndex:t.XM.ig};return{time:t.th,logical:t.$n,point:t.ng,paneIndex:t.ig,hoveredInfo:n,hoveredSeries:i,hoveredObjectId:t.GM,seriesData:e,sourceEvent:t.eg}}yb(t){let e=this.vd.get(t);return e||(e=new yo(this._v,i=>this.Pb(i),t,this),this.vd.set(t,e)),e}};function iu(s){if(ai(s)){let t=document.getElementById(s);return Y(t!==null,`Cannot find element in DOM with id=${s}`),t}return s}function su(s,t,e){let i=iu(s),n=new So(i,t,e);return t.setOptions(n.options()),n}function Po(s,t){return su(s,new ls,ls.Vf(t))}function Ye(s,t,e,i){return Math.hypot(e-s,i-t)}function nu(s,t,e,i,n,o,r,a=0){if(t.length===0||i.from>=t.length||i.to<=0)return;let{context:l,horizontalPixelRatio:h,verticalPixelRatio:c}=s,u=t[i.from],d=o(s,u),m=u;if(i.to-i.from<2){let p=n/2;l.beginPath();let g={_t:u._t-p,ut:u.ut},w={_t:u._t+p,ut:u.ut};l.moveTo(g._t*h,g.ut*c),l.lineTo(w._t*h,w.ut*c),r(s,d,g,w)}else{let p=a>0,g=0,w=(x,M)=>{if(r(s,d,m,M),l.beginPath(),d=x,m=M,p){let C=g%a;l.lineDashOffset=C,g=C}},v=m;l.beginPath(),l.moveTo(u._t*h,u.ut*c);for(let x=i.from+1;x<i.to;++x){v=t[x];let M=v._t*h,C=v.ut*c,k=o(s,v);switch(e){case 0:if(l.lineTo(M,C),p){let z=t[x-1],E=z._t*h,_=z.ut*c;g+=Ye(E,_,M,C)}break;case 1:{let z=t[x-1],E=z.ut*c;l.lineTo(M,E),p&&(g+=Math.abs(v._t-z._t)*h),k!==d&&(w(k,v),l.lineTo(M,E)),l.lineTo(M,C),p&&(g+=Math.abs(v.ut-z.ut)*c);break}case 2:{let[z,E]=Il(t,x),_=z._t*h,b=z.ut*c,L=E._t*h,T=E.ut*c;if(l.bezierCurveTo(_,b,L,T,M,C),p){let $=t[x-1],q=$._t*h,D=$.ut*c,K=Ye(q,D,M,C),j=Ye(q,D,_,b)+Ye(_,b,L,T)+Ye(L,T,M,C);g+=(K+j)/2}break}}e!==1&&k!==d&&(w(k,v),l.moveTo(M,C))}(m!==v||m===v&&e===1)&&r(s,d,m,v),p&&(l.lineDashOffset=0)}}function Fl(s,t){let e=t._t-s._t;return e!==0?(t.ut-s.ut)/e:0}function wl(s,t,e,i){return t===null?i:(function(n,o,r,a){if(n<=0||r<=0)return 0;let l=(o*r+a*n)/(n+r);return(Math.sign(o)+Math.sign(a))*Math.min(Math.abs(o),Math.abs(a),.5*Math.abs(l))})(Math.abs(t._t-s._t),Fl(s,t),e,i)}function bl(s,t,e){return{_t:s._t+t,ut:s.ut+t*e}}function Il(s,t){let e=s[t-1],i=s[t],n=i._t-e._t,o=Fl(e,i),r=t>1?s[t-2]:null,a=t<s.length-1?s[t+1]:null,l=n/3;return[bl(e,l,wl(e,r,n,o)),bl(i,-l,wl(i,a,n,o))]}function ou(s,t){let e=s.context;e.strokeStyle=t,e.stroke()}var Mo=class extends Bt{constructor(){super(...arguments),this.rt=null}ht(t){this.rt=t}et(t){if(this.rt===null)return;let{ot:e,lt:i,Tb:n,Rb:o,ct:r,Zt:a,Db:l}=this.rt;if(i===null)return;let h=t.context;h.lineCap="butt",h.lineWidth=r*t.verticalPixelRatio;let c=se(h,a);h.lineJoin="round";let u=this.Ib.bind(this),d=(function(m){return m.reduce((p,g)=>p+g,0)})(c);o!==void 0&&nu(t,e,o,i,n,u,ou,d),l&&(function(m,p,g,w,v){if(w.to-w.from<=0)return;let{horizontalPixelRatio:x,verticalPixelRatio:M,context:C}=m,k=null,z=Math.max(1,Math.floor(x))%2/2,E=g*M+z;for(let _=w.to-1;_>=w.from;--_){let b=p[_];if(b){let L=v(m,b);L!==k&&(k!==null&&C.fill(),C.beginPath(),C.fillStyle=L,k=L);let T=Math.round(b._t*x)+z,$=b.ut*M;C.moveTo(T,$),C.arc(T,$,E,0,2*Math.PI)}}C.fill()})(t,e,l,i,u)}},_o=class extends Mo{Ib(t,e){return e.vt}};function yl(s,t,e,i,n){let o=1-n;return o*o*o*s+3*o*o*n*t+3*o*n*n*e+n*n*n*i}function ru(s,t,e,i,n,o,r,a){switch(n){case 1:{let l=Ze(s,t,e._t,e.ut,i._t,e.ut),h=Ze(s,t,i._t,e.ut,i._t,i.ut),c=Math.min(l,h);return c<=a?c:null}case 2:{let[l,h]=Il(o,r),c=(function(u,d,m){let p=Number.POSITIVE_INFINITY,g=m[0];for(let w=1;w<=12;w++){let v=w/12,x={_t:yl(m[0]._t,m[1]._t,m[2]._t,m[3]._t,v),ut:yl(m[0].ut,m[1].ut,m[2].ut,m[3].ut,v)};p=Math.min(p,Ze(u,d,g._t,g.ut,x._t,x.ut)),g=x}return p})(s,t,[e,l,h,i]);return c<=a?c:null}default:{let l=Ze(s,t,e._t,e.ut,i._t,i.ut);return l<=a?l:null}}}var Lo=class extends us{constructor(t,e){super(t,e,!0)}Hg(t,e,i){e.Ic(this.Ig,fn(this.Vg)),t.Xo(this.Ig,i,fn(this.Vg))}Vb(t,e){return{wt:t,Mt:e,_t:NaN,ut:NaN}}Fg(){let t=this.le.xa();this.Ig=this.le.$a().Eh().map(e=>{let i;if((e.Gr??1)>1){let n=e.Wt[1],o=e.Wt[2],r=e.Wt[3];i=Math.abs(n-r)>Math.abs(o-r)?n:o}else i=e.Wt[3];return this.Bb(e.$n,i,t)})}},zo=class extends Lo{zg(t,e){let i=this.le.N();return(function(n,o,r,a,l,h,c,u=0,d=0){if(o===null||o.from>=o.to||n.length===0)return null;let m=Math.max(h/2,c??0)+d,p=Number.POSITIVE_INFINITY;if(c!==void 0){let C=c+d,k=go(n,r-C,o.from,o.to),z=vo(n,r+C,k,o.to);for(let E=k;E<z;E++){let _=n[E];if(!pl(r,_._t,_._t,c+d))continue;let b=Math.hypot(r-_._t,a-_.ut);b<=c+d&&(p=Math.min(p,b))}}if(o.to-o.from<2){let C=n[o.from],k=Math.max(u/2,m),z=Ze(r,a,C._t-k,C.ut,C._t+k,C.ut);return z<=m&&(p=Math.min(p,z)),Number.isFinite(p)?Qi(p,2,"series-point"):null}let g=Number.POSITIVE_INFINITY,w=go(n,r-m,o.from,o.to),v=vo(n,r+m,w,o.to),x=Math.max(o.from+1,w),M=Math.min(o.to,v+1);for(let C=x;C<M;C++){let k=n[C-1],z=n[C];if(!pl(r,k._t,z._t,m))continue;let E=ru(r,a,k,z,l,n,C,m);E!==null&&(g=Math.min(g,E))}return Number.isFinite(p)?Qi(p,2,"series-point"):Number.isFinite(g)?Qi(g,1,"series-line"):null})(this.Ig,this.Vg,t,e,i.lineType,i.lineVisible?i.lineWidth:1,i.pointMarkersVisible?i.pointMarkersRadius||i.lineWidth/2+2:void 0,this.oe.Et().wl(),i.hitTestTolerance)}},Eo=class extends zo{constructor(){super(...arguments),this.Lg=new _o}Bb(t,e,i){return{...this.Vb(t,e),...i.xh(t)}}Ug(){let t=this.le.N(),e={ot:this.Ig,Zt:t.lineStyle,Rb:t.lineVisible?t.lineType:void 0,ct:t.lineWidth,Db:t.pointMarkersVisible?t.pointMarkersRadius||t.lineWidth/2+2:void 0,lt:this.Vg,Tb:this.oe.Et().wl()};this.Lg.ht(e)}},$o={type:"Line",isBuiltIn:!0,defaultOptions:{color:"#2196f3",lineStyle:0,lineWidth:3,lineType:0,lineVisible:!0,crosshairMarkerVisible:!0,crosshairMarkerRadius:4,crosshairMarkerBorderColor:"",crosshairMarkerBorderWidth:2,crosshairMarkerBackgroundColor:"",lastPriceAnimation:0,pointMarkersVisible:!1},bb:(s,t)=>new Eo(s,t)};var j1={...xl,color:"#2196f3"};var Ol=["median","mean","min","max","ops","peak_memory","value"],Nl=["overview","trend","comparison"],au=["view","metric","x-axis","benchmark","machine","python","memory","theme"],gs=[["--_benched-accent-color","#3e96ff"],["--wa-color-orange-60","#f46a45"],["--wa-color-green-60","#00ac49"],["--wa-color-purple-60","#b678f5"],["--wa-color-pink-60","#e66ba3"],["--wa-color-cyan-60","#00a3c0"],["--wa-color-indigo-60","#808aff"],["--wa-color-yellow-60","#da7e00"],["--wa-color-red-60","#f3676c"]];function vs(s){let t=s.currentTarget.value;return typeof t=="string"?t:""}function Ee(s){return s==null?"\u2014":s.toLocaleString(void 0,{maximumSignificantDigits:6})}function Bl(s){return{tickMarkMaxCharacterLength:11,tickMarkFormatter:t=>{let e=s.get(Number(t))??"";return e.length<=8?e:/^[a-f0-9]+$/i.test(e)?e.slice(0,8):`${e.slice(0,4)}\u2026${e.slice(-3)}`}}}function qt(s){let t=s?.match(/^(\d+)\.(\d+)/);return t?`${t[1]}.${t[2]}`:s??"unknown"}function ws(s){let t=s?.machine.metadata?.memory_gib;return typeof t=="number"&&Number.isFinite(t)?String(t):"unknown"}function Fo(s){return s==="unknown"?"Unknown":`${s} GiB`}function ke(s,t){return s===null?new Set(t):new Set(s.split(",").filter(e=>t.includes(e)))}function ae(s,t){let e=document.createElement("canvas");e.width=e.height=1,e.hidden=!0,e.style.color=t,s.append(e);let i=e.getContext("2d",{willReadFrequently:!0});i.fillStyle=getComputedStyle(e).color,i.fillRect(0,0,1,1);let[n,o,r,a]=i.getImageData(0,0,1,1).data;return e.remove(),`rgba(${n}, ${o}, ${r}, ${a/255})`}function ql(s){let t=Math.max(0,...s.filter(Number.isFinite).map(i=>Math.abs(i))),e=t===0?2:Math.min(12,Math.max(0,2-Math.floor(Math.log10(t))));return{type:"price",precision:e,minMove:10**-e}}function Dl(s){if(typeof s!="object"||s===null)throw new Error("report must be an object");let t=s;if(t.schema_version!==1)throw new Error(`unsupported report schema version ${String(t.schema_version)}`);if(!Array.isArray(t.runs)||!Array.isArray(t.benchmarks)||!Array.isArray(t.warnings))throw new Error("report is missing runs, benchmarks, or warnings");return t}function Vl(s,t,e){let i=document.createElement("table");i.className="benched-table",i.setAttribute("aria-label",e);let n=i.createTHead().insertRow();for(let r of s){let a=document.createElement("th");a.scope="col",a.textContent=r,n.append(a)}let o=i.createTBody();for(let r of t){let a=o.insertRow();for(let l of r){let h=a.insertCell();h.textContent=l}}return i}var Io=class extends HTMLElement{static get observedAttributes(){return["src","view","metric","benchmark","machine","python","memory","x-axis","hide-controls","data-theme"]}report;charts=new Map;chartResizeObserver;chartVisibilityObserver;chartRenderers=new Map;request;media;themeObserver;inheritedChartStyle;theme="light";handleMediaChange=t=>{this.inheritsTheme()?this.updateInheritedTheme():!this.savedTheme()&&!this.getAttribute("data-theme")&&this.setTheme(t.matches?"dark":"light")};handleThemeChange=t=>{this.inheritsTheme()||this.setTheme(t.detail)};connectedCallback(){this.media=matchMedia("(prefers-color-scheme: dark)"),this.theme=this.preferredTheme(),this.applyTheme(),this.media.addEventListener("change",this.handleMediaChange),window.addEventListener("benched-theme-change",this.handleThemeChange),this.observeInheritedTheme(),this.load()}disconnectedCallback(){this.request?.abort(),this.removeChart(),this.media?.removeEventListener("change",this.handleMediaChange),window.removeEventListener("benched-theme-change",this.handleThemeChange),this.themeObserver?.disconnect()}attributeChangedCallback(t,e,i){if(!(!this.isConnected||e===i))if(t==="src")this.load();else if(t==="data-theme"){let n=this.preferredTheme(),o=n!==this.theme;this.setTheme(n),!o&&this.report&&this.render()}else this.report&&this.render()}set data(t){this.request?.abort(),this.report=Dl(t),this.isConnected&&this.render()}get data(){return this.report}get view(){let t=this.getAttribute("view");return t&&Nl.includes(t)?t:"overview"}get metric(){let t=this.getAttribute("metric");return t&&Ol.includes(t)?t:"median"}get xAxis(){return this.getAttribute("x-axis")==="time"?"time":"version"}get hiddenControls(){let t=this.getAttribute("hide-controls")?.split(",")??[];return new Set(t.map(e=>e.trim()).filter(e=>au.includes(e)))}savedTheme(){try{let t=localStorage.getItem("benched-theme");return t==="light"||t==="dark"?t:null}catch{return null}}preferredTheme(){let t=this.getAttribute("data-theme");return t==="light"||t==="dark"?t:t==="inherit"?this.inheritedTheme():this.savedTheme()??(this.media?.matches?"dark":"light")}inheritsTheme(){return this.getAttribute("data-theme")==="inherit"}inheritedTheme(){let t=this.parentElement??document.documentElement;for(let i=t;i;i=i.parentElement){let n=i.getAttribute("data-theme");if(n==="light"||n==="dark")return n;if(i.classList.contains("dark"))return"dark";if(i.classList.contains("light"))return"light";if(n==="auto"||i.getAttribute("data-mode")==="auto")return this.media?.matches?"dark":"light"}for(let i=t;i;i=i.parentElement){let n=ae(i,getComputedStyle(i).backgroundColor).match(/^rgba?\(\s*([\d.]+)[, ]+\s*([\d.]+)[, ]+\s*([\d.]+)(?:[, /]+\s*([\d.]+))?\s*\)$/);if(!n||n[4]!==void 0&&Number(n[4])===0)continue;return Number(n[1])*.2126+Number(n[2])*.7152+Number(n[3])*.0722<128?"dark":"light"}let e=getComputedStyle(t).colorScheme.split(/\s+/);return e[0]==="dark"||e[0]==="light"?e[0]:this.media?.matches?"dark":"light"}observeInheritedTheme(){this.themeObserver?.disconnect(),this.inheritedChartStyle=this.chartStyleSignature(),this.themeObserver=new MutationObserver(()=>{this.inheritsTheme()&&this.updateInheritedTheme()});for(let t=this.parentElement;t;t=t.parentElement)this.themeObserver.observe(t,{attributes:!0,attributeFilter:["class","style","data-theme","data-mode"]})}updateInheritedTheme(){let t=this.inheritedTheme();if(t!==this.theme){this.setTheme(t),this.inheritedChartStyle=this.chartStyleSignature();return}let e=this.chartStyleSignature();e!==this.inheritedChartStyle&&(this.inheritedChartStyle=e,this.report&&this.render())}chartStyleSignature(){let t=getComputedStyle(this);return[t.color,t.getPropertyValue("--benched-text-color"),t.getPropertyValue("--_benched-text-color"),t.getPropertyValue("--_benched-grid-color"),...gs.map(([e])=>t.getPropertyValue(e))].join("\0")}applyTheme(){this.classList.toggle("wa-dark",this.theme==="dark"),this.classList.toggle("wa-light",this.theme==="light"),this.dataset.resolvedTheme=this.theme}setTheme(t){if(!(t!=="light"&&t!=="dark")){if(this.theme===t){this.applyTheme();return}this.theme=t,this.applyTheme(),this.report&&this.render()}}toggleTheme(){let t=this.theme==="dark"?"light":"dark";try{localStorage.setItem("benched-theme",t)}catch{}window.dispatchEvent(new CustomEvent("benched-theme-change",{detail:t}))}async load(){this.request?.abort();let t=this.getAttribute("src");if(!t){this.report=void 0,this.renderMessage("No report data source.");return}this.renderMessage("Loading report\u2026","status");let e=new AbortController;this.request=e;try{let i=await fetch(t,{signal:e.signal});if(!i.ok)throw new Error(`${i.status} ${i.statusText}`);this.report=Dl(await i.json()),this.render()}catch(i){if(e.signal.aborted)return;let n=i instanceof Error?i.message:String(i);this.report=void 0,this.renderMessage(`Unable to load report: ${n}`,"alert")}}renderMessage(t,e="status"){this.removeChart();let i=document.createElement("wa-callout");i.className="benched-message",i.setAttribute("appearance",e==="alert"?"accent":"outlined"),i.setAttribute("role",e),i.textContent=t,this.replaceChildren(i)}renderViewMessage(t,e){let i=document.createElement("wa-callout");i.className="benched-message benched-view-message",i.setAttribute("appearance","outlined"),i.setAttribute("role","status"),i.textContent=e,t.replaceChildren(i)}render(){this.removeChart();let t=this.report;if(!t)return;if(t.benchmarks.length===0){this.renderMessage("No benchmark data matches this report.");return}this.innerHTML=`
      <wa-card class="benched-card" appearance="outlined" with-header>
        <div slot="header" class="benched-header">
          <div><strong>Benched report</strong><small></small></div>
          <div class="benched-controls" aria-label="Report controls"></div>
        </div>
        <div class="benched-warnings"></div>
        <section class="benched-view" aria-live="polite"></section>
      </wa-card>
    `;let e=this.querySelector(".benched-header small");e&&(e.textContent=`${t.runs.length} runs \xB7 ${t.benchmarks.length} benchmarks`),this.renderControls(),this.renderWarnings();let i=this.querySelector(".benched-view");i&&(this.view==="overview"&&this.renderOverview(i),this.view==="trend"&&this.renderTrend(i),this.view==="comparison"&&this.renderComparison(i))}select(t,e,i,n){let o=document.createElement("wa-select");o.className=e,o.setAttribute("label",t),o.setAttribute("size","small");for(let[r,a]of i){let l=document.createElement("wa-option");l.setAttribute("value",r),l.textContent=a,o.append(l)}return o.value=n,o}filterPanel(t,e,i,n,o){let r=document.createElement("fieldset");r.className=`benched-filter-panel ${e}`;let a=document.createElement("legend");a.textContent=t;let l=document.createElement("div");for(let[h,c]of i){let u=document.createElement("wa-button"),d=n.has(h);u.setAttribute("size","small"),u.setAttribute("appearance",d?"filled":"outlined"),u.setAttribute("variant",d?"brand":"neutral"),u.setAttribute("aria-pressed",String(d)),u.textContent=c,u.addEventListener("click",()=>{let m=new Set(n);if(m.has(h)){if(m.size===1)return;m.delete(h)}else m.add(h);o(m)}),l.append(u)}return r.append(a,l),r}updateSelectionAttribute(t,e,i){e.size===i.length?this.removeAttribute(t):this.setAttribute(t,i.filter(n=>e.has(n)).join(","))}renderControls(){let t=this.report,e=this.hiddenControls,i=this.querySelector(".benched-controls"),n=[...new Set(t.runs.map(b=>b.machine.id).filter(b=>!!b))].sort(),o=ke(this.getAttribute("machine"),n),r=[...new Set(t.runs.map(b=>qt(b.environment.python_version)).filter(b=>!!b))].sort(),a=this.getAttribute("python"),l=ke(a?.split(",").map(b=>qt(b)).join(",")??null,r),h=[...new Set(t.runs.map(b=>ws(b)).filter(b=>b!=="unknown"))].sort((b,L)=>Number(b)-Number(L)),c=ke(this.getAttribute("memory"),h),u=this.visibleBenchmarks(),d=this.getAttribute("benchmark")??"",m=t.benchmarks.find(b=>b.benchmark_id===d&&!u.includes(b)),p=m?[m,...u]:u,g=p.findIndex(b=>b.benchmark_id===d),w=this.select("View","benched-view-select",Nl.map(b=>[b,b[0].toUpperCase()+b.slice(1)]),this.view),v=this.select("Metric","benched-metric-select",Ol.map(b=>[b,b]),this.metric),x=this.select("X axis","benched-x-axis-select",[["version","Package version"],["time","Time"]],this.xAxis),M=this.filterPanel("Machine","benched-machine-select",n.map(b=>[b,b]),o,b=>this.updateSelectionAttribute("machine",b,n)),C=this.filterPanel("Python","benched-python-select",r.map(b=>[b,b]),l,b=>this.updateSelectionAttribute("python",b,r)),k=this.filterPanel("Memory","benched-memory-select",h.map(b=>[b,Fo(b)]),c,b=>this.updateSelectionAttribute("memory",b,h)),z=this.select("Benchmark","benched-benchmark-select",[["all","All benchmarks"],...p.map((b,L)=>[`benchmark-${L}`,b.name])],g<0?"all":`benchmark-${g}`),E=document.createElement("wa-button");E.className="benched-theme-toggle",E.setAttribute("appearance","plain"),E.setAttribute("size","small"),E.setAttribute("aria-label",`Switch to ${this.theme==="dark"?"light":"dark"} mode`),E.setAttribute("title",`Switch to ${this.theme==="dark"?"light":"dark"} mode`),E.innerHTML=this.theme==="dark"?`<svg data-icon="sun" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="4"></circle>
            <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"></path>
          </svg>`:`<svg data-icon="moon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"></path>
          </svg>`,z.toggleAttribute("disabled",p.length===0),w.addEventListener("change",b=>this.setAttribute("view",vs(b))),v.addEventListener("change",b=>this.setAttribute("metric",vs(b))),x.addEventListener("change",b=>this.setAttribute("x-axis",vs(b))),z.addEventListener("change",b=>{let L=vs(b),T=p[Number(L.replace("benchmark-",""))];T?this.setAttribute("benchmark",T.benchmark_id):this.removeAttribute("benchmark")}),E.addEventListener("click",()=>this.toggleTheme()),e.has("view")||i.append(w),this.view!=="overview"&&!e.has("metric")&&i.append(v),this.view==="trend"&&!e.has("x-axis")&&i.append(x),e.has("benchmark")||i.append(z),!e.has("theme")&&!this.inheritsTheme()&&i.append(E);let _=document.createElement("div");_.className="benched-filter-panels",e.has("machine")||_.append(M),e.has("python")||_.append(C),h.length>0&&!e.has("memory")&&_.append(k),_.childElementCount>0&&i.append(_),i.childElementCount===0&&i.remove()}renderWarnings(){let t=this.report,e=this.querySelector(".benched-warnings");for(let i of t.warnings){let n=document.createElement("wa-callout");n.setAttribute("appearance","outlined"),n.textContent=i,e.append(n)}}activeMachines(){let t=this.report,e=[...new Set(t.runs.map(i=>i.machine.id).filter(Boolean))];return ke(this.getAttribute("machine"),e)}activePythonVersions(){let t=this.report,e=[...new Set(t.runs.map(o=>qt(o.environment.python_version)))],n=this.getAttribute("python")?.split(",").map(o=>qt(o)).join(",");return ke(n??null,e)}activeMemory(){let t=this.report,e=[...new Set(t.runs.map(i=>ws(i)).filter(i=>i!=="unknown"))];return ke(this.getAttribute("memory"),e)}activeRuns(){let t=this.report,e=this.activeMachines(),i=this.activePythonVersions(),n=this.activeMemory(),o=this.hasAttribute("machine"),r=this.hasAttribute("python"),a=this.hasAttribute("memory");return t.runs.filter(l=>(!o||e.has(l.machine.id??""))&&(!r||i.has(qt(l.environment.python_version)))&&(!a||n.has(ws(l))))}visibleBenchmarks(){let t=this.report;if(!this.hasAttribute("machine")&&!this.hasAttribute("python")&&!this.hasAttribute("memory"))return t.benchmarks;let e=new Set(this.activeRuns().map(i=>i.run_id));return t.benchmarks.filter(i=>i.series.some(n=>e.has(n.run_id)))}activeBenchmark(){let t=this.visibleBenchmarks(),e=this.getAttribute("benchmark");return t.find(i=>i.benchmark_id===e)}displayedBenchmarks(){let t=this.visibleBenchmarks(),e=this.getAttribute("benchmark");if(!e)return t;let i=t.find(n=>n.benchmark_id===e);return i?[i]:[]}points(t){let e=new Set(this.activeRuns().map(i=>i.run_id));return t.series.filter(i=>e.has(i.run_id))}pointsBySeries(t){let e=this.report,i=new Map(e.runs.map(o=>[o.run_id,o])),n=new Map;for(let o of this.points(t)){let r=i.get(o.run_id),a=r?.machine.id??"unknown",l=qt(r?.environment.python_version),h=ws(r),c=`${a}\0${l}\0${h}`,u=`${a} \xB7 Python ${l}${h==="unknown"?"":` \xB7 ${Fo(h)}`}`,d=n.get(c)??{label:u,machine:a,python:l,memory:h,points:[]};d.points.push(o),n.set(c,d)}return[...n.values()].sort((o,r)=>o.label.localeCompare(r.label))}renderOverview(t){let e=this.activeRuns(),i=this.visibleBenchmarks();if(e.length===0||i.length===0){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}let n=new Set(e.map(u=>u.machine.id).filter(Boolean)),o=new Set(e.map(u=>qt(u.environment.python_version))),r=[["Runs",String(e.length)],["Benchmarks",String(i.length)],["Machines",String(n.size)],["Python Versions",String(o.size)]],a=document.createElement("div");a.className="benched-summary-grid";for(let[u,d]of r){let m=document.createElement("wa-card"),p=document.createElement("strong"),g=document.createElement("span");p.textContent=d,g.textContent=u,m.append(p,g),a.append(m)}let l=document.createElement("h2");l.textContent="Benchmarks";let h=document.createElement("ul");h.className="benched-benchmark-list";let c=new Map(e.map(u=>[u.run_id,u]));for(let u of i){let d=this.points(u),m=d.map(M=>c.get(M.run_id)).filter(M=>!!M),p=new Set(m.map(M=>M.machine.id)),g=new Set(m.map(M=>qt(M.environment.python_version))),w=document.createElement("li"),v=document.createElement("a"),x=document.createElement("span");v.href=`#${encodeURIComponent(u.benchmark_id)}`,v.textContent=u.name,v.addEventListener("click",M=>{M.preventDefault(),this.setAttribute("benchmark",u.benchmark_id),this.setAttribute("view","trend")}),x.textContent=`${d.length} points \xB7 ${p.size} machines \xB7 ${g.size} Python versions`,w.append(v,x),h.append(w)}t.append(a,l,h)}renderTrend(t){if(!this.hasAttribute("benchmark")){this.renderTrendMatrix(t);return}let e=this.activeBenchmark();if(!e){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}let i=this.report,n=new Map(i.runs.map(_=>[_.run_id,_])),o=this.pointsBySeries(e).map(_=>({..._,points:_.points.filter(b=>b.metrics[this.metric]!=null)})).filter(_=>_.points.length>0),r=o.flatMap(_=>_.points);if(r.length===0){this.renderViewMessage(t,`No ${this.metric} data matches the selected filters.`);return}let a=document.createElement("h2");a.textContent=e.name;let l=document.createElement("output");l.className="benched-chart-value",l.setAttribute("aria-live","polite"),l.textContent=o.length===1?`${o[0].label} \xB7 ${this.metric}: ${Ee(o[0].points[o[0].points.length-1]?.metrics[this.metric])} ${e.unit}`:`${o.length} series \xB7 ${this.metric}`;let h=document.createElement("div");h.className="benched-chart-legend",h.setAttribute("aria-label","Chart series");let c=document.createElement("div");c.className="benched-chart",c.setAttribute("aria-label",`${e.name} ${this.metric} by ${this.xAxis==="version"?"package version":"time"}`),t.append(a,l,h,c);let u=getComputedStyle(this),d=ae(this,u.getPropertyValue("--_benched-text-color").trim()||u.getPropertyValue("--benched-text-color").trim()||u.color),m=ae(this,u.getPropertyValue("--_benched-grid-color").trim()||"#d8dee9"),p=new Map,g=new Map;if(this.xAxis==="version"){let _=r.map(b=>n.get(b.run_id)).filter(b=>!!b).sort((b,L)=>b.started_at.localeCompare(L.started_at));for(let b of _){let L=b.subject.version??b.subject.revision??b.run_id;if(g.has(L))continue;let T=g.size+1;g.set(L,T),p.set(T,L)}}let w=_=>{let b=n.get(_.run_id);if(this.xAxis==="version"){let L=b?.subject.version??b?.subject.revision??_.run_id;return g.get(L)}return Math.floor(Date.parse(b?.started_at??"")/1e3)},v=Po(c,{autoSize:!0,height:480,handleScale:!1,handleScroll:!1,layout:{attributionLogo:!1,background:{type:ri.Solid,color:"transparent"},textColor:d},grid:{vertLines:{color:m},horzLines:{color:m}},localization:this.xAxis==="version"?{timeFormatter:_=>p.get(Number(_))??"unknown"}:void 0,timeScale:this.xAxis==="version"?Bl(p):void 0}),x=ql(r.map(_=>_.metrics[this.metric])),M=o.map((_,b)=>{let[L,T]=gs[b%gs.length],$=ae(this,u.getPropertyValue(L).trim()||T),q=v.addSeries($o,{color:$,priceFormat:x,title:_.label}),D=new Map;for(let V of _.points)D.set(w(V),V.metrics[this.metric]);q?.setData([...D].sort(([V],[W])=>Number(V)-Number(W)).map(([V,W])=>({time:V,value:W})));let K=document.createElement("span"),j=document.createElement("i");return j.style.backgroundColor=$,K.append(j,_.label),h.append(K),{line:q,label:_.label}});v.subscribeCrosshairMove(_=>{for(let b of M){if(!b.line)continue;let L=_.seriesData.get(b.line);if(L&&"value"in L){l.textContent=`${b.label} \xB7 ${this.metric}: ${Ee(L.value)} ${e.unit}`;break}}}),this.trackChart(c,v);let C=o.flatMap(_=>_.points.map(b=>{let L=n.get(b.run_id);return{group:_,point:b,run:L}})).sort((_,b)=>(b.run?.started_at??"").localeCompare(_.run?.started_at??"")),k=C.slice(0,100).map(({group:_,point:b,run:L})=>[L?.started_at??b.run_id,L?.subject.version??"\u2014",[_.machine,...Object.entries(L?.machine.labels??{}).map(([T,$])=>`${T}=${$}`)].join(" \xB7 "),L?.environment.python_version??_.python,Fo(_.memory),Ee(b.metrics[this.metric])]),z=document.createElement("details");z.className="benched-exact-values",z.open=C.length<=100;let E=document.createElement("summary");E.textContent=`Recent values (${k.length} of ${C.length})`,z.append(E,Vl(["Run","Package","Machine","Python","Memory",this.metric],k,`${e.name} recent trend values`)),t.append(z)}renderTrendMatrix(t){let e=this.visibleBenchmarks(),i=this.activeRuns();if(i.length===0||e.length===0){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}let n=document.createElement("h2");n.textContent="Benchmark trends";let o=document.createElement("p");o.className="benched-trend-description",o.textContent=`Each line averages ${this.metric} across selected results at each ${this.xAxis==="version"?"package version":"day"}.`;let r=document.createElement("div");r.className="benched-trend-grid",t.append(n,o,r);let a=new Map(i.map(v=>[v.run_id,v])),l=new Map,h=new Map;if(this.xAxis==="version")for(let v of[...i].sort((x,M)=>x.started_at.localeCompare(M.started_at))){let x=v.subject.version??v.subject.revision??v.run_id;if(h.has(x))continue;let M=h.size+1;h.set(x,M),l.set(M,x)}let c=v=>{let x=a.get(v.run_id);if(this.xAxis==="version"){let C=x?.subject.version??x?.subject.revision??v.run_id;return h.get(C)}let M=Date.parse(x?.started_at??"");return Math.floor(M/864e5)*86400},u=getComputedStyle(this),d=ae(this,u.getPropertyValue("--_benched-text-color").trim()||u.getPropertyValue("--benched-text-color").trim()||u.color),m=ae(this,u.getPropertyValue("--_benched-grid-color").trim()||"#d8dee9"),[p,g]=gs[0],w=ae(this,u.getPropertyValue(p).trim()||g);for(let v of e){let x=new Map,M=this.points(v).filter(L=>L.metrics[this.metric]!=null);if(M.length===0)continue;for(let L of M){let T=c(L),$=x.get(T)??[];$.push(L.metrics[this.metric]),x.set(T,$)}let C=[...x].sort(([L],[T])=>Number(L)-Number(T)).map(([L,T])=>({time:L,value:T.reduce(($,q)=>$+q,0)/T.length})),k=document.createElement("wa-card");k.className="benched-trend-card",k.setAttribute("appearance","outlined"),k.setAttribute("with-header","");let z=document.createElement("div");z.className="benched-trend-card-header",z.setAttribute("slot","header");let E=document.createElement("a");E.href=`#${encodeURIComponent(v.benchmark_id)}`,E.textContent=v.name,E.addEventListener("click",L=>{L.preventDefault(),this.setAttribute("benchmark",v.benchmark_id)});let _=document.createElement("span");_.textContent=`${Ee(C[C.length-1].value)} ${v.unit}`,z.append(E,_);let b=document.createElement("div");b.className="benched-mini-chart",b.setAttribute("aria-label",`${v.name} aggregate ${this.metric} by ${this.xAxis==="version"?"package version":"time"}`),k.append(z,b),r.append(k),this.renderChartWhenVisible(b,()=>{let L=Po(b,{autoSize:!0,height:240,handleScale:!1,handleScroll:!1,layout:{attributionLogo:!1,background:{type:ri.Solid,color:"transparent"},textColor:d},grid:{vertLines:{color:m},horzLines:{color:m}},localization:this.xAxis==="version"?{timeFormatter:$=>l.get(Number($))??"unknown"}:void 0,timeScale:this.xAxis==="version"?Bl(l):void 0});L.addSeries($o,{color:w,priceFormat:ql(C.map($=>$.value))}).setData(C),this.trackChart(b,L)})}r.childElementCount===0&&this.renderViewMessage(t,`No ${this.metric} data matches the selected filters.`)}renderComparison(t){let e=this.displayedBenchmarks().flatMap(i=>this.pointsBySeries(i).map(n=>{let o=n.points.map(h=>h.metrics[this.metric]).filter(h=>h!=null),r=o[o.length-2],a=o[o.length-1],l=r==null||a==null||r===0?null:(a-r)/r*100;return[i.name,n.label,Ee(r),Ee(a),l==null?"\u2014":`${l>=0?"+":""}${l.toFixed(2)}%`]}));if(e.length===0){this.renderViewMessage(t,"No benchmark data matches the selected filters.");return}t.append(Vl(["Benchmark","Context",`Previous ${this.metric}`,`Latest ${this.metric}`,"Change"],e,"Latest benchmark comparison"))}trackChart(t,e){this.charts.set(t,e),this.chartResizeObserver??=new ResizeObserver(i=>{for(let n of i)this.charts.get(n.target)?.timeScale().fitContent()}),this.chartResizeObserver.observe(t),requestAnimationFrame(()=>{requestAnimationFrame(()=>{this.charts.get(t)===e&&e.timeScale().fitContent()})})}renderChartWhenVisible(t,e){if(!("IntersectionObserver"in window)){e();return}this.chartRenderers.set(t,e),this.chartVisibilityObserver??=new IntersectionObserver(i=>{for(let n of i){let o=n.target;n.isIntersecting?this.charts.has(o)||this.chartRenderers.get(o)?.():this.removeTrackedChart(o)}},{rootMargin:"480px 0px"}),this.chartVisibilityObserver.observe(t)}removeTrackedChart(t){let e=this.charts.get(t);e&&(this.chartResizeObserver?.unobserve(t),e.remove(),this.charts.delete(t))}removeChart(){this.chartVisibilityObserver?.disconnect(),this.chartVisibilityObserver=void 0,this.chartRenderers.clear(),this.chartResizeObserver?.disconnect(),this.chartResizeObserver=void 0;for(let t of this.charts.values())t.remove();this.charts.clear()}};customElements.get("benched-report")||customElements.define("benched-report",Io);export{Io as BenchedReport,ql as chartPriceFormat};
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/unsafe-html.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@awesome.me/webawesome/dist/chunks/chunk.LCEGCF5S.js:
@awesome.me/webawesome/dist/chunks/chunk.RPQJAXXR.js:
@awesome.me/webawesome/dist/chunks/chunk.G5ZZIGWB.js:
@awesome.me/webawesome/dist/chunks/chunk.XNTP7DEQ.js:
@awesome.me/webawesome/dist/chunks/chunk.PZAN6FPN.js:
@awesome.me/webawesome/dist/chunks/chunk.7VGCIHDG.js:
@awesome.me/webawesome/dist/chunks/chunk.AOKMSJXD.js:
@awesome.me/webawesome/dist/chunks/chunk.C6MKRB3S.js:
@awesome.me/webawesome/dist/components/callout/callout.js:
@awesome.me/webawesome/dist/chunks/chunk.R7QX4M6R.js:
@awesome.me/webawesome/dist/chunks/chunk.VC3BPUZJ.js:
@awesome.me/webawesome/dist/chunks/chunk.KBXNFZQL.js:
@awesome.me/webawesome/dist/chunks/chunk.RWNXKUCF.js:
@awesome.me/webawesome/dist/chunks/chunk.S35PLDPD.js:
@awesome.me/webawesome/dist/chunks/chunk.35XIIBFX.js:
@awesome.me/webawesome/dist/chunks/chunk.CZIZ2N7K.js:
@awesome.me/webawesome/dist/chunks/chunk.R2GT5Y4P.js:
@awesome.me/webawesome/dist/chunks/chunk.W7A2VLCT.js:
@awesome.me/webawesome/dist/chunks/chunk.AT4ZOBT7.js:
@awesome.me/webawesome/dist/chunks/chunk.YDQCS2HK.js:
@awesome.me/webawesome/dist/chunks/chunk.WDIIGUNP.js:
@awesome.me/webawesome/dist/chunks/chunk.O74G5RVH.js:
@awesome.me/webawesome/dist/chunks/chunk.PM4OOGCP.js:
@awesome.me/webawesome/dist/chunks/chunk.HGBRCPUS.js:
@awesome.me/webawesome/dist/chunks/chunk.JE7SQLHI.js:
@awesome.me/webawesome/dist/chunks/chunk.NRKYOGEO.js:
@awesome.me/webawesome/dist/chunks/chunk.L5A4HNJK.js:
@awesome.me/webawesome/dist/chunks/chunk.BC3PCNTX.js:
@awesome.me/webawesome/dist/chunks/chunk.N556ZCKP.js:
@awesome.me/webawesome/dist/components/button/button.js:
@awesome.me/webawesome/dist/chunks/chunk.ATI2KDM5.js:
@awesome.me/webawesome/dist/chunks/chunk.YKC4SGGJ.js:
@awesome.me/webawesome/dist/components/card/card.js:
@awesome.me/webawesome/dist/chunks/chunk.C3KOHXUM.js:
@awesome.me/webawesome/dist/chunks/chunk.Q4VQU45W.js:
@awesome.me/webawesome/dist/components/option/option.js:
@awesome.me/webawesome/dist/chunks/chunk.BXKMHNCQ.js:
@awesome.me/webawesome/dist/chunks/chunk.DITA2S5A.js:
@awesome.me/webawesome/dist/chunks/chunk.JTOY5KP3.js:
@awesome.me/webawesome/dist/chunks/chunk.GWSUX3V5.js:
@awesome.me/webawesome/dist/chunks/chunk.JPBXG7RE.js:
@awesome.me/webawesome/dist/chunks/chunk.4ZAKP7NY.js:
@awesome.me/webawesome/dist/chunks/chunk.MQODJ75V.js:
@awesome.me/webawesome/dist/chunks/chunk.3NKIHICW.js:
@awesome.me/webawesome/dist/chunks/chunk.PX3HMKF7.js:
@awesome.me/webawesome/dist/chunks/chunk.3H2FQERJ.js:
@awesome.me/webawesome/dist/chunks/chunk.F25QOBDY.js:
@awesome.me/webawesome/dist/chunks/chunk.JATN5J6W.js:
@awesome.me/webawesome/dist/chunks/chunk.M22PYPNQ.js:
@awesome.me/webawesome/dist/chunks/chunk.HPULLNVR.js:
@awesome.me/webawesome/dist/chunks/chunk.DC5HFJMQ.js:
@awesome.me/webawesome/dist/chunks/chunk.NTHRIVL2.js:
@awesome.me/webawesome/dist/chunks/chunk.ZWQCGLB5.js:
@awesome.me/webawesome/dist/chunks/chunk.HS5AYC6E.js:
@awesome.me/webawesome/dist/chunks/chunk.DC6YZU3I.js:
@awesome.me/webawesome/dist/components/select/select.js:
  (*! Copyright 2026 Fonticons, Inc. - https://webawesome.com/license *)

@lit/reactive-element/decorators/query-assigned-elements.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/class-map.js:
lit-html/directives/if-defined.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/static.js:
lit-html/directive-helpers.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lightweight-charts/dist/lightweight-charts.production.mjs:
  (*!
   * @license
   * TradingView Lightweight Charts™ v5.3.0
   * Copyright (c) 2026 TradingView, Inc.
   * Licensed under Apache License 2.0 https://www.apache.org/licenses/LICENSE-2.0
   *)
*/
//# sourceMappingURL=index.js.map
