(()=>{var Ds=new Set;function z(r,t){Ds.has(r)||(Ds.add(r),console.warn(`[SpotifyBrowser] config: ${t}`))}function Cn(r,t){let e=Array.from({length:t.length+1},(i,s)=>s);for(let i=1;i<=r.length;i++){let s=[i];for(let n=1;n<=t.length;n++)s[n]=Math.min(e[n]+1,s[n-1]+1,e[n-1]+(r[i-1]===t[n-1]?0:1));e=s}return e[t.length]}function An(r,t){let e=null,i=1/0;for(let s of t){let n=Cn(r.toLowerCase(),s.toLowerCase());n<i&&(i=n,e=s)}return i<=Math.max(2,Math.floor(r.length/4))?e:null}var Rs={entity_id:"entity",spotify_accounts:"accounts",custom_hash:"browser.hash",auto_close:"browser.auto_close",autoclose:"browser.auto_close",auto_close_seconds:"browser.auto_close",home_on_exit:"browser.home_on_exit",homeonexit:"browser.home_on_exit",cache_size:"browser.cache_size",debug:"browser.debug",performance:"appearance.performance",perf:"appearance.performance",animations:"appearance.animations",desktop_style:"appearance.desktop",homescreen:"home",home_order:"home.sort",madeforyou:"home.pinned.items",desktop_madeforyou_pills:null,device_playback:"devices",volume:"devices.volume",external_providers:"integrations",storage_sensor:"storage.sensor",storage_event:"storage.event",storage_script:"storage.script",close_on_disconnect:null,closeondisconnect:null,advanced:null},Tn=["type","view_layout","grid_options","visibility","card_mod"];function ve(r,t,e){if(!(!r||typeof r!="object"||Array.isArray(r)))for(let i of Object.keys(r)){if(t.includes(i))continue;let s=e?`${e}.${i}`:i;if(!e&&i in Rs){let a=Rs[i];z(s,a?`"${i}" was renamed in v2 \u2014 use "${a}" (see README migration table). Ignored.`:`"${i}" was removed in v2 and is ignored (see README migration table).`);continue}let n=An(i,t);z(s,`unknown option "${s}"${n?` \u2014 did you mean "${n}"?`:""}. Ignored.`)}}var E=r=>r===!0,me=r=>t=>Number.isFinite(Number(t))?Number(t):r,I=r=>r==null?null:String(r),Gt=(r,t)=>(e,i)=>{let s=String(e).toLowerCase();return r.includes(s)?s:(z(i,`"${i}: ${e}" is not one of ${r.join("|")} \u2014 using "${t}".`),t)},X=(r,t="appearance.desktop")=>{if(r==null)return null;if(typeof r=="number")return`${r}px`;if(typeof r!="string")return String(r);let e=r.trim();if(e===""){z(t,`"${t}" is empty \u2014 using the default.`);return}return Number.isNaN(Number(e))?e:`${e}px`},Bs=r=>{let t=String(r);return t.startsWith("#")?t:`#${t}`},Pn=r=>{if(!r)return null;let t=String(r);return t.includes(".")?t:`script.${t}`},$i=r=>(t,e)=>Array.isArray(t)?t.filter(i=>i&&typeof i=="object").map((i,s)=>{ve(i,Object.keys(r),`${e}[${s}]`);let n={};for(let[a,o]of Object.entries(r))n[a]=i[a]===void 0?o===E?!1:null:o(i[a],`${e}[${s}].${a}`);return n}):(z(e,`"${e}" must be a list. Ignored.`),[]),Ci={pinned:"pinned",recently_played:"recent",favourite_playlists:"favorites",followed_artists:"artists",favourite_albums:"albums"},In=Object.values(Ci),En=(r,t)=>{if(!Array.isArray(r)){z(t,`"${t}" must be a list of sections. Using default order.`);return}let e=[];for(let i of r){let s=String(i).toLowerCase();if(s==="made_for_you"||s==="madeforyou")continue;let n=Ci[s]||(In.includes(s)?s:null);n?e.push(n):z(`${t}.${i}`,`"${t}" has unknown section "${i}" \u2014 expected one of ${Object.keys(Ci).join(", ")}. Dropped.`)}return e.length?e:void 0},Ai=(r,t)=>{if(!Array.isArray(r))return z(t,`"${t}" must be a list. Ignored.`),[];let e=[],i=(s,n={})=>{s&&e.push({id:String(s),type:"playlist",...n})};return r.forEach((s,n)=>{if(typeof s=="string")i(s);else if(!s||typeof s!="object")z(`${t}[${n}]`,`"${t}[${n}]" is not a valid item. Ignored.`);else if(!s.likedsongs)if(Array.isArray(s.playlists))s.playlists.forEach(a=>i(a));else if(Array.isArray(s.playlists_recommended))s.playlists_recommended.forEach(a=>{a&&(typeof a=="string"?i(a,{recommended:!0}):i(a.id,{...a.title?{title:String(a.title)}:{},recommended:!0}))});else if(s.id){let a={id:String(s.id),type:s.type?String(s.type).toLowerCase():"playlist"};(s.title||s.name)&&(a.title=String(s.title||s.name)),s.recommended===!0&&(a.recommended=!0),e.push(a)}else z(`${t}[${n}]`,`"${t}[${n}]" needs an id. Ignored.`)}),e},Mn=r=>JSON.parse(JSON.stringify(r));function Ti(r,t,e){let i=Mn(t.defaults),s=()=>t.post?t.post(i,r):i;for(let[n,a]of Object.entries(t.fields))a.fields&&(i[n]=Ti(void 0,a,`${e}.${n}`));if(r===void 0)return s();if(r===!0)return"enabled"in i&&(i.enabled=!0),s();if(r===!1)return"enabled"in i?i.enabled=!1:t.onFalse&&t.onFalse(i),s();if(typeof r!="object"||Array.isArray(r)){if(!t.primary)return z(e,`"${e}" expects an object \u2014 using defaults.`),s();let n=t.fields[t.primary],a=n(r,`${e}.${t.primary}`);return a!==void 0&&(i[t.primary]=a),"enabled"in i&&(i.enabled=!0),s()}ve(r,Object.keys(t.fields),e),"enabled"in i&&r.enabled===void 0&&(i.enabled=!0);for(let[n,a]of Object.entries(t.fields)){if(r[n]===void 0)continue;let o=a.fields?Ti(r[n],a,`${e}.${n}`):a(r[n],`${e}.${n}`);o!==void 0&&(i[n]=o)}return s()}var Os=r=>({defaults:{enabled:r,timeout:0},primary:"timeout",fields:{enabled:E,timeout:me(0)}});function Ln(){try{let r=navigator.deviceMemory,t=navigator.hardwareConcurrency;if(typeof r=="number"&&r<=4||typeof t=="number"&&t<=4)return!0}catch{}return!1}var zs={browser:{defaults:{hash:"#spotifyx-browser",cache_size:10,debug:!1},fields:{hash:Bs,auto_close:{...Os(!1),post:r=>({enabled:r.enabled&&r.timeout>0,timeout:r.timeout})},home_on_exit:Os(!0),cache_size:me(10),debug:E}},appearance:{defaults:{theme:"dark"},fields:{theme:Gt(["dark","light","auto"],"dark"),performance:{defaults:{mode:"auto",lite:!1},primary:"mode",fields:{mode:Gt(["auto","high","low"],"auto")},post:r=>({mode:r.mode,lite:r.mode==="low"?!0:r.mode==="high"?!1:Ln()})},animations:{defaults:{page_transition:"fade",browser_open:"fade",blur:!0},onFalse:r=>{r.page_transition="none",r.browser_open="none",r.blur=!1},fields:{page_transition:I,browser_open:I,blur:E}},desktop:{defaults:{mode:"default",width:"85vw",height:"85vh",fullscreen:!1,margin_top:"24px",margin_bottom:"24px",margin_left:"24px",margin_right:"24px"},fields:{mode:Gt(["default","fixed","fullscreen"],"default"),width:X,height:X,fullscreen:E,margin:X,margin_top:X,margin_bottom:X,margin_left:X,margin_right:X},post:(r,t)=>{let e=t&&typeof t=="object"?t:{},i=a=>e[a]!==void 0?X(e[a],`appearance.desktop.${a}`):void 0;e.mode===void 0&&(i("width")!==void 0||i("height")!==void 0)&&(r.mode="fixed");let s=i("margin"),n=s===void 0?"24px":s;for(let a of["top","bottom","left","right"]){let o=i(`margin_${a}`);r[`margin_${a}`]=o===void 0?n:o}return delete r.margin,r}}}},home:{defaults:{sort:["pinned","recent","favorites","artists","albums"],made_for_you:[]},fields:{sort:En,pinned:{defaults:{enabled:!1,scope:"shared",items:[]},primary:"items",fields:{enabled:E,scope:Gt(["shared","account"],"shared"),items:Ai}},made_for_you:{defaults:{content:[]},primary:"content",fields:{content:Ai,pills:()=>{}},post:r=>r.content}},post:(r,t)=>{if(t&&typeof t=="object"&&t.made_for_you!==void 0){z("home.made_for_you",'"home.made_for_you" was folded into "home.pinned.items" in v3 \u2014 its items now show in the pinned row (the "pills" option is gone).');let e=new Set(r.pinned.items.map(i=>i.id));for(let i of r.made_for_you)e.has(i.id)||r.pinned.items.push(i);r.pinned.items.length&&(r.pinned.enabled=!0)}return delete r.made_for_you,r}},devices:{defaults:{default:null,icons:[]},fields:{default:I,icons:$i({name:I,id:I,icon:I}),volume:{defaults:{fallback:25,rules:[],rate_control:!0,optimistic:!0,step:2},primary:"fallback",fields:{fallback:me(25),rules:$i({start:I,end:I,level:me(0)}),rate_control:r=>r===!0,optimistic:r=>r===!0,step:(r,t)=>{let e=Number(r);return!Number.isFinite(e)||e<1?(z(t,`"${t}" must be a number from 1 to 25 \u2014 using 2.`),2):Math.min(25,Math.round(e))}}}}},queue:{defaults:{open_on_desktop:!1},fields:{open_on_desktop:E,miniplayer:{defaults:{enabled:!0,shuffle:!0,previous:!0,next:!0,like:!0,volume:!0,device:!0},fields:{enabled:E,shuffle:E,previous:E,next:E,like:E,volume:E,device:E}}}},sonos:{defaults:{enabled:!1,launch_mode:"local",prefer_sonos:!1,debug:!1,device_map:[]},fields:{enabled:E,launch_mode:Gt(["local","spotifyplus"],"local"),prefer_sonos:E,debug:E,device_map:$i({spotify:I,entity:I,is_sonos:E})}},storage:{defaults:{sensor:"sensor.spotify_browser_data",event:"spotify_browser_store_data",script:null},fields:{sensor:I,event:I,script:Pn}},card:{defaults:{title:"Spotify Browser",label:"launch",icon:"mdi:spotify",color:"#1DB954",mode:"popup",height:null},fields:{title:I,label:I,icon:I,color:I,mode:I,height:I}},integrations:{defaults:{},fields:{lastfm:{defaults:{api_key:null},fields:{api_key:I}}}}},be=class{static parse(t){let e=t&&typeof t=="object"?t:{};ve(e,["entity","accounts",...Object.keys(zs),...Tn],"");let i=(Array.isArray(e.accounts)?e.accounts:[]).filter(a=>a&&typeof a=="object").map((a,o)=>{ve(a,["entity","name","image","hash","default","pinned"],`accounts[${o}]`);let l=a.pinned&&typeof a.pinned=="object"&&!Array.isArray(a.pinned)?a.pinned.items:a.pinned;return{entity:a.entity||null,name:a.name||null,image:a.image||null,hash:a.hash?Bs(a.hash):null,is_default:a.default===!0,pinned:l===void 0?[]:Ai(l,`accounts[${o}].pinned`)}}),s=i.find(a=>a.is_default)?.entity||i[0]?.entity||e.entity;if(!s)throw new Error("SpotifyBrowser: No entity found. Configure 'entity' or 'accounts'.");let n={entity:s,accounts:i};for(let[a,o]of Object.entries(zs))n[a]=Ti(e[a],o,a);return n.appearance.performance.lite&&(n.appearance.animations.blur=!1),n}};var _e=globalThis,Ri=_e.ShadowRoot&&(_e.ShadyCSS===void 0||_e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Oi=Symbol(),qs=new WeakMap,ye=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==Oi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.i,e=this.t;if(Ri&&t===void 0){let i=e!==void 0&&e.length===1;i&&(t=qs.get(e)),t===void 0&&((this.i=t=new CSSStyleSheet).replaceSync(this.cssText),i&&qs.set(e,t))}return t}toString(){return this.cssText}},Dn=r=>new ye(typeof r=="string"?r:r+"",void 0,Oi),m=(r,...t)=>{let e=r.length===1?r[0]:t.reduce(((i,s,n)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+r[n+1]),r[0]);return new ye(e,r,Oi)},Rn=(r,t)=>{if(Ri)r.adoptedStyleSheets=t.map((e=>e instanceof CSSStyleSheet?e:e.styleSheet));else for(let e of t){let i=document.createElement("style"),s=_e.litNonce;s!==void 0&&i.setAttribute("nonce",s),i.textContent=e.cssText,r.appendChild(i)}},Hs=Ri?r=>r:r=>r instanceof CSSStyleSheet?(t=>{let e="";for(let i of t.cssRules)e+=i.cssText;return Dn(e)})(r):r,{is:On,defineProperty:zn,getOwnPropertyDescriptor:Bn,getOwnPropertyNames:qn,getOwnPropertySymbols:Hn,getPrototypeOf:Vn}=Object,Ee=globalThis,Vs=Ee.trustedTypes,Nn=Vs?Vs.emptyScript:"",Un=Ee.reactiveElementPolyfillSupport,Yt=(r,t)=>r,Mi={toAttribute(r,t){switch(t){case Boolean:r=r?Nn:null;break;case Object:case Array:r=r==null?r:JSON.stringify(r)}return r},fromAttribute(r,t){let e=r;switch(t){case Boolean:e=r!==null;break;case Number:e=r===null?null:Number(r);break;case Object:case Array:try{e=JSON.parse(r)}catch{e=null}}return e}},ir=(r,t)=>!On(r,t),Ns={attribute:!0,type:String,converter:Mi,reflect:!1,useDefault:!1,hasChanged:ir};Symbol.metadata??=Symbol("metadata"),Ee.litPropertyMetadata??=new WeakMap;var Z=class extends HTMLElement{static addInitializer(t){this.o(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this.u&&[...this.u.keys()]}static createProperty(t,e=Ns){if(e.state&&(e.attribute=!1),this.o(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){let i=Symbol(),s=this.getPropertyDescriptor(t,i,e);s!==void 0&&zn(this.prototype,t,s)}}static getPropertyDescriptor(t,e,i){let{get:s,set:n}=Bn(this.prototype,t)??{get(){return this[e]},set(a){this[e]=a}};return{get:s,set(a){let o=s?.call(this);n?.call(this,a),this.requestUpdate(t,o,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Ns}static o(){if(this.hasOwnProperty(Yt("elementProperties")))return;let t=Vn(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(Yt("finalized")))return;if(this.finalized=!0,this.o(),this.hasOwnProperty(Yt("properties"))){let e=this.properties,i=[...qn(e),...Hn(e)];for(let s of i)this.createProperty(s,e[s])}let t=this[Symbol.metadata];if(t!==null){let e=litPropertyMetadata.get(t);if(e!==void 0)for(let[i,s]of e)this.elementProperties.set(i,s)}this.u=new Map;for(let[e,i]of this.elementProperties){let s=this.p(e,i);s!==void 0&&this.u.set(s,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){let e=[];if(Array.isArray(t)){let i=new Set(t.flat(1/0).reverse());for(let s of i)e.unshift(Hs(s))}else t!==void 0&&e.push(Hs(t));return e}static p(t,e){let i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this.v=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this.m=null,this._()}_(){this.S=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this.$(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)))}addController(t){(this.P??=new Set).add(t),this.renderRoot!==void 0&&this.isConnected&&t.hostConnected?.()}removeController(t){this.P?.delete(t)}$(){let t=new Map,e=this.constructor.elementProperties;for(let i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this.v=t)}createRenderRoot(){let t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Rn(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this.P?.forEach((t=>t.hostConnected?.()))}enableUpdating(t){}disconnectedCallback(){this.P?.forEach((t=>t.hostDisconnected?.()))}attributeChangedCallback(t,e,i){this._$AK(t,i)}C(t,e){let i=this.constructor.elementProperties.get(t),s=this.constructor.p(t,i);if(s!==void 0&&i.reflect===!0){let n=(i.converter?.toAttribute!==void 0?i.converter:Mi).toAttribute(e,i.type);this.m=t,n==null?this.removeAttribute(s):this.setAttribute(s,n),this.m=null}}_$AK(t,e){let i=this.constructor,s=i.u.get(t);if(s!==void 0&&this.m!==s){let n=i.getPropertyOptions(s),a=typeof n.converter=="function"?{fromAttribute:n.converter}:n.converter?.fromAttribute!==void 0?n.converter:Mi;this.m=s;let o=a.fromAttribute(e,n.type);this[s]=o??this.T?.get(s)??o,this.m=null}}requestUpdate(t,e,i){if(t!==void 0){let s=this.constructor,n=this[t];if(i??=s.getPropertyOptions(t),!((i.hasChanged??ir)(n,e)||i.useDefault&&i.reflect&&n===this.T?.get(t)&&!this.hasAttribute(s.p(t,i))))return;this.M(t,e,i)}this.isUpdatePending===!1&&(this.S=this.k())}M(t,e,{useDefault:i,reflect:s,wrapped:n},a){i&&!(this.T??=new Map).has(t)&&(this.T.set(t,a??e??this[t]),n!==!0||a!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),s===!0&&this.m!==t&&(this.A??=new Set).add(t))}async k(){this.isUpdatePending=!0;try{await this.S}catch(e){Promise.reject(e)}let t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this.v){for(let[s,n]of this.v)this[s]=n;this.v=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[s,n]of i){let{wrapped:a}=n,o=this[s];a!==!0||this._$AL.has(s)||o===void 0||this.M(s,void 0,n,o)}}let t=!1,e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this.P?.forEach((i=>i.hostUpdate?.())),this.update(e)):this.U()}catch(i){throw t=!1,this.U(),i}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this.P?.forEach((e=>e.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}U(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this.S}shouldUpdate(t){return!0}update(t){this.A&&=this.A.forEach((e=>this.C(e,this[e]))),this.U()}updated(t){}firstUpdated(t){}};Z.elementStyles=[],Z.shadowRootOptions={mode:"open"},Z[Yt("elementProperties")]=new Map,Z[Yt("finalized")]=new Map,Un?.({ReactiveElement:Z}),(Ee.reactiveElementVersions??=[]).push("2.1.1");var zi=globalThis,xe=zi.trustedTypes,Us=xe?xe.createPolicy("lit-html",{createHTML:r=>r}):void 0,Bi="$lit$",Q=`lit$${Math.random().toFixed(9).slice(2)}$`,qi="?"+Q,Fn=`<${qi}>`,mt=document,Kt=()=>mt.createComment(""),Xt=r=>r===null||typeof r!="object"&&typeof r!="function",Hi=Array.isArray,sr=r=>Hi(r)||typeof r?.[Symbol.iterator]=="function",Pi=`[ 	
\f\r]`,Qt=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Fs=/-->/g,js=/>/g,ft=RegExp(`>|${Pi}(?:([^\\s"'>=/]+)(${Pi}*=${Pi}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Gs=/'/g,Qs=/"/g,rr=/^(?:script|style|textarea|title)$/i,Vi=r=>(t,...e)=>({_$litType$:r,strings:t,values:e}),c=Vi(1),D=Vi(2),no=Vi(3),T=Symbol.for("lit-noChange"),C=Symbol.for("lit-nothing"),Ys=new WeakMap,gt=mt.createTreeWalker(mt,129);function nr(r,t){if(!Hi(r)||!r.hasOwnProperty("raw"))throw Error("invalid template strings array");return Us!==void 0?Us.createHTML(t):t}var ar=(r,t)=>{let e=r.length-1,i=[],s,n=t===2?"<svg>":t===3?"<math>":"",a=Qt;for(let o=0;o<e;o++){let l=r[o],h,d,p=-1,g=0;for(;g<l.length&&(a.lastIndex=g,d=a.exec(l),d!==null);)g=a.lastIndex,a===Qt?d[1]==="!--"?a=Fs:d[1]!==void 0?a=js:d[2]!==void 0?(rr.test(d[2])&&(s=RegExp("</"+d[2],"g")),a=ft):d[3]!==void 0&&(a=ft):a===ft?d[0]===">"?(a=s??Qt,p=-1):d[1]===void 0?p=-2:(p=a.lastIndex-d[2].length,h=d[1],a=d[3]===void 0?ft:d[3]==='"'?Qs:Gs):a===Qs||a===Gs?a=ft:a===Fs||a===js?a=Qt:(a=ft,s=void 0);let f=a===ft&&r[o+1].startsWith("/>")?" ":"";n+=a===Qt?l+Fn:p>=0?(i.push(h),l.slice(0,p)+Bi+l.slice(p)+Q+f):l+Q+(p===-2?o:f)}return[nr(r,n+(r[e]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),i]},Jt=class r{constructor({strings:t,_$litType$:e},i){let s;this.parts=[];let n=0,a=0,o=t.length-1,l=this.parts,[h,d]=ar(t,e);if(this.el=r.createElement(h,i),gt.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(s=gt.nextNode())!==null&&l.length<o;){if(s.nodeType===1){if(s.hasAttributes())for(let p of s.getAttributeNames())if(p.endsWith(Bi)){let g=d[a++],f=s.getAttribute(p).split(Q),u=/([.?@])?(.*)/.exec(g);l.push({type:1,index:n,name:u[2],strings:f,ctor:u[1]==="."?ke:u[1]==="?"?Se:u[1]==="@"?$e:bt}),s.removeAttribute(p)}else p.startsWith(Q)&&(l.push({type:6,index:n}),s.removeAttribute(p));if(rr.test(s.tagName)){let p=s.textContent.split(Q),g=p.length-1;if(g>0){s.textContent=xe?xe.emptyScript:"";for(let f=0;f<g;f++)s.append(p[f],Kt()),gt.nextNode(),l.push({type:2,index:++n});s.append(p[g],Kt())}}}else if(s.nodeType===8)if(s.data===qi)l.push({type:2,index:n});else{let p=-1;for(;(p=s.data.indexOf(Q,p+1))!==-1;)l.push({type:7,index:n}),p+=Q.length-1}n++}}static createElement(t,e){let i=mt.createElement("template");return i.innerHTML=t,i}};function vt(r,t,e=r,i){if(t===T)return t;let s=i!==void 0?e.N?.[i]:e.O,n=Xt(t)?void 0:t._$litDirective$;return s?.constructor!==n&&(s?._$AO?.(!1),n===void 0?s=void 0:(s=new n(r),s._$AT(r,e,i)),i!==void 0?(e.N??=[])[i]=s:e.O=s),s!==void 0&&(t=vt(r,s._$AS(r,t.values),s,i)),t}var we=class{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}R(t){let{el:{content:e},parts:i}=this._$AD,s=(t?.creationScope??mt).importNode(e,!0);gt.currentNode=s;let n=gt.nextNode(),a=0,o=0,l=i[0];for(;l!==void 0;){if(a===l.index){let h;l.type===2?h=new Me(n,n.nextSibling,this,t):l.type===1?h=new l.ctor(n,l.name,l.strings,this,t):l.type===6&&(h=new Ce(n,this,t)),this._$AV.push(h),l=i[++o]}a!==l?.index&&(n=gt.nextNode(),a++)}return gt.currentNode=mt,s}V(t){let e=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(t,i,e),e+=i.strings.length-2):i._$AI(t[e])),e++}},Me=class or{get _$AU(){return this._$AM?._$AU??this.D}constructor(t,e,i,s){this.type=2,this._$AH=C,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=i,this.options=s,this.D=s?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,e=this._$AM;return e!==void 0&&t?.nodeType===11&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=vt(this,t,e),Xt(t)?t===C||t==null||t===""?(this._$AH!==C&&this._$AR(),this._$AH=C):t!==this._$AH&&t!==T&&this.L(t):t._$litType$!==void 0?this.j(t):t.nodeType!==void 0?this.I(t):sr(t)?this.H(t):this.L(t)}B(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}I(t){this._$AH!==t&&(this._$AR(),this._$AH=this.B(t))}L(t){this._$AH!==C&&Xt(this._$AH)?this._$AA.nextSibling.data=t:this.I(mt.createTextNode(t)),this._$AH=t}j(t){let{values:e,_$litType$:i}=t,s=typeof i=="number"?this._$AC(t):(i.el===void 0&&(i.el=Jt.createElement(nr(i.h,i.h[0]),this.options)),i);if(this._$AH?._$AD===s)this._$AH.V(e);else{let n=new we(s,this),a=n.R(this.options);n.V(e),this.I(a),this._$AH=n}}_$AC(t){let e=Ys.get(t.strings);return e===void 0&&Ys.set(t.strings,e=new Jt(t)),e}H(t){Hi(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,i,s=0;for(let n of t)s===e.length?e.push(i=new or(this.B(Kt()),this.B(Kt()),this,this.options)):i=e[s],i._$AI(n),s++;s<e.length&&(this._$AR(i&&i._$AB.nextSibling,s),e.length=s)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){let i=t.nextSibling;t.remove(),t=i}}setConnected(t){this._$AM===void 0&&(this.D=t,this._$AP?.(t))}},bt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,i,s,n){this.type=1,this._$AH=C,this._$AN=void 0,this.element=t,this.name=e,this._$AM=s,this.options=n,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=C}_$AI(t,e=this,i,s){let n=this.strings,a=!1;if(n===void 0)t=vt(this,t,e,0),a=!Xt(t)||t!==this._$AH&&t!==T,a&&(this._$AH=t);else{let o=t,l,h;for(t=n[0],l=0;l<n.length-1;l++)h=vt(this,o[i+l],e,l),h===T&&(h=this._$AH[l]),a||=!Xt(h)||h!==this._$AH[l],h===C?t=C:t!==C&&(t+=(h??"")+n[l+1]),this._$AH[l]=h}a&&!s&&this.W(t)}W(t){t===C?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}},ke=class extends bt{constructor(){super(...arguments),this.type=3}W(t){this.element[this.name]=t===C?void 0:t}},Se=class extends bt{constructor(){super(...arguments),this.type=4}W(t){this.element.toggleAttribute(this.name,!!t&&t!==C)}},$e=class extends bt{constructor(t,e,i,s,n){super(t,e,i,s,n),this.type=5}_$AI(t,e=this){if((t=vt(this,t,e,0)??C)===T)return;let i=this._$AH,s=t===C&&i!==C||t.capture!==i.capture||t.once!==i.once||t.passive!==i.passive,n=t!==C&&(i===C||s);s&&this.element.removeEventListener(this.name,this,i),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}},Ce=class{constructor(t,e,i){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(t){vt(this,t)}},jn={q:Bi,J:Q,Z:qi,F:1,G:ar,K:we,X:sr,Y:vt,tt:Me,st:bt,it:Se,et:$e,ht:ke,ot:Ce},Gn=zi.litHtmlPolyfillSupport;Gn?.(Jt,Me),(zi.litHtmlVersions??=[]).push("3.3.1");var lr=(r,t,e)=>{let i=e?.renderBefore??t,s=i._$litPart$;if(s===void 0){let n=e?.renderBefore??null;i._$litPart$=s=new Me(t.insertBefore(Kt(),n),n,void 0,e??{})}return s._$AI(r),s},Ni=globalThis;var _=class extends Z{constructor(){super(...arguments),this.renderOptions={host:this},this.rt=void 0}createRenderRoot(){let t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this.rt=lr(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this.rt?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this.rt?.setConnected(!1)}render(){return T}};_._$litElement$=!0,_.finalized=!0,Ni.litElementHydrateSupport?.({LitElement:_});var Qn=Ni.litElementPolyfillSupport;Qn?.({LitElement:_});(Ni.litElementVersions??=[]).push("4.2.1");var{tt:Yn}=jn,Wn=r=>r===null||typeof r!="object"&&typeof r!="function";var Ws=(r,t)=>t===void 0?r?._$litType$!==void 0:r?._$litType$===t,Kn=r=>r?._$litType$?.h!=null;var cr=r=>r.strings===void 0,Ks=()=>document.createComment(""),tt=(r,t,e)=>{let i=r._$AA.parentNode,s=t===void 0?r._$AB:t._$AA;if(e===void 0){let n=i.insertBefore(Ks(),s),a=i.insertBefore(Ks(),s);e=new Yn(n,a,r,r.options)}else{let n=e._$AB.nextSibling,a=e._$AM,o=a!==r;if(o){let l;e._$AQ?.(r),e._$AM=r,e._$AP!==void 0&&(l=r._$AU)!==a._$AU&&e._$AP(l)}if(n!==s||o){let l=e._$AA;for(;l!==n;){let h=l.nextSibling;i.insertBefore(l,s),l=h}}}return e},J=(r,t,e=r)=>(r._$AI(t,e),r),Xn={},Zt=(r,t=Xn)=>r._$AH=t,Li=r=>r._$AH,Ii=r=>{r._$AR(),r._$AA.remove()},hr=r=>{r._$AR()};var R=r=>(...t)=>({_$litDirective$:r,values:t}),B=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this.nt=t,this._$AM=e,this.ct=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};var Wt=(r,t)=>{let e=r._$AN;if(e===void 0)return!1;for(let i of e)i._$AO?.(t,!1),Wt(i,t);return!0},Ae=r=>{let t,e;do{if((t=r._$AM)===void 0)break;e=t._$AN,e.delete(r),r=t}while(e?.size===0)},dr=r=>{for(let t;t=r._$AM;r=t){let e=t._$AN;if(e===void 0)t._$AN=e=new Set;else if(e.has(r))break;e.add(r),ta(t)}};function Jn(r){this._$AN!==void 0?(Ae(this),this._$AM=r,dr(this)):this._$AM=r}function Zn(r,t=!1,e=0){let i=this._$AH,s=this._$AN;if(s!==void 0&&s.size!==0)if(t)if(Array.isArray(i))for(let n=e;n<i.length;n++)Wt(i[n],!1),Ae(i[n]);else i!=null&&(Wt(i,!1),Ae(i));else Wt(this,r)}var ta=r=>{r.type==2&&(r._$AP??=Zn,r._$AQ??=Jn)},te=class extends B{constructor(){super(...arguments),this._$AN=void 0}_$AT(t,e,i){super._$AT(t,e,i),dr(this),this.isConnected=t._$AU}_$AO(t,e=!0){t!==this.isConnected&&(this.isConnected=t,t?this.reconnected?.():this.disconnected?.()),e&&(Wt(this,t),Ae(this))}setValue(t){if(cr(this.nt))this.nt._$AI(t,this);else{let e=[...this.nt._$AH];e[this.ct]=t,this.nt._$AI(e,this,0)}}disconnected(){}reconnected(){}};var Te=class{constructor(t){this.lt=t}disconnect(){this.lt=void 0}reconnect(t){this.lt=t}deref(){return this.lt}},Pe=class{constructor(){this.ut=void 0,this.dt=void 0}get(){return this.ut}pause(){this.ut??=new Promise((t=>this.dt=t))}resume(){this.dt?.(),this.ut=this.dt=void 0}};var Ie=class extends te{constructor(){super(...arguments),this.ft=new Te(this),this.vt=new Pe}render(t,e){return T}update(t,[e,i]){if(this.isConnected||this.disconnected(),e===this.yt)return T;this.yt=e;let s=0,{ft:n,vt:a}=this;return(async(o,l)=>{for await(let h of o)if(await l(h)===!1)return})(e,(async o=>{for(;a.get();)await a.get();let l=n.deref();if(l!==void 0){if(l.yt!==e)return!1;i!==void 0&&(o=i(o,s)),l.commitValue(o,s),s++}return!0})),T}commitValue(t,e){this.setValue(t)}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},ao=R(Ie),oo=R(class extends Ie{constructor(r){if(super(r),r.type!==2)throw Error("asyncAppend can only be used in child expressions")}update(r,t){return this.rt=r,super.update(r,t)}commitValue(r,t){t===0&&hr(this.rt);let e=tt(this.rt);J(e,r)}}),Xs=r=>Kn(r)?r._$litType$.h:r.strings,lo=R(class extends B{constructor(r){super(r),this.bt=new WeakMap}render(r){return[r]}update(r,[t]){let e=Ws(this.gt)?Xs(this.gt):null,i=Ws(t)?Xs(t):null;if(e!==null&&(i===null||e!==i)){let s=Li(r).pop(),n=this.bt.get(e);if(n===void 0){let a=document.createDocumentFragment();n=lr(C,a),n.setConnected(!1),this.bt.set(e,n)}Zt(n,[s]),tt(n,void 0,s)}if(i!==null){if(e===null||e!==i){let s=this.bt.get(i);if(s!==void 0){let n=Li(s).pop();hr(r),tt(r,void 0,n),Zt(r,[n])}}this.gt=t}else this.gt=void 0;return this.render(t)}});var co=R(class extends B{constructor(r){if(super(r),r.type!==1||r.name!=="class"||r.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(r){return" "+Object.keys(r).filter((t=>r[t])).join(" ")+" "}update(r,[t]){if(this.wt===void 0){this.wt=new Set,r.strings!==void 0&&(this._t=new Set(r.strings.join(" ").split(/\s/).filter((i=>i!==""))));for(let i in t)t[i]&&!this._t?.has(i)&&this.wt.add(i);return this.render(t)}let e=r.element.classList;for(let i of this.wt)i in t||(e.remove(i),this.wt.delete(i));for(let i in t){let s=!!t[i];s===this.wt.has(i)||this._t?.has(i)||(s?(e.add(i),this.wt.add(i)):(e.remove(i),this.wt.delete(i)))}return T}}),ea={},pr=R(class extends B{constructor(){super(...arguments),this.St=ea}render(r,t){return t()}update(r,[t,e]){if(Array.isArray(t)){if(Array.isArray(this.St)&&this.St.length===t.length&&t.every(((i,s)=>i===this.St[s])))return T}else if(this.St===t)return T;return this.St=Array.isArray(t)?Array.from(t):t,this.render(t,e)}});var ur=R(class extends B{constructor(){super(...arguments),this.key=C}render(r,t){return this.key=r,t}update(r,[t,e]){return t!==this.key&&(Zt(r),this.key=t),e}}),ho=R(class extends B{constructor(r){if(super(r),r.type!==3&&r.type!==1&&r.type!==4)throw Error("The `live` directive is not allowed on child or event bindings");if(!cr(r))throw Error("`live` bindings can only contain a single expression")}render(r){return r}update(r,[t]){if(t===T||t===C)return t;let e=r.element,i=r.name;if(r.type===3){if(t===e[i])return T}else if(r.type===4){if(!!t===e.hasAttribute(i))return T}else if(r.type===1&&e.getAttribute(i)===t+"")return T;return Zt(r),t}});var Ei=new WeakMap,po=R(class extends te{render(r){return C}update(r,[t]){let e=t!==this.lt;return e&&this.lt!==void 0&&this.$t(void 0),(e||this.Tt!==this.xt)&&(this.lt=t,this.Et=r.options?.host,this.$t(this.xt=r.element)),C}$t(r){if(this.isConnected||(r=void 0),typeof this.lt=="function"){let t=this.Et??globalThis,e=Ei.get(t);e===void 0&&(e=new WeakMap,Ei.set(t,e)),e.get(this.lt)!==void 0&&this.lt.call(this.Et,void 0),e.set(this.lt,r),r!==void 0&&this.lt.call(this.Et,r)}else this.lt.value=r}get Tt(){return typeof this.lt=="function"?Ei.get(this.Et??globalThis)?.get(this.lt):this.lt?.value}disconnected(){this.Tt===this.xt&&this.$t(void 0)}reconnected(){this.$t(this.xt)}}),Js=(r,t,e)=>{let i=new Map;for(let s=t;s<=e;s++)i.set(r[s],s);return i},Le=R(class extends B{constructor(r){if(super(r),r.type!==2)throw Error("repeat() can only be used in text expressions")}Ct(r,t,e){let i;e===void 0?e=t:t!==void 0&&(i=t);let s=[],n=[],a=0;for(let o of r)s[a]=i?i(o,a):a,n[a]=e(o,a),a++;return{values:n,keys:s}}render(r,t,e){return this.Ct(r,t,e).values}update(r,[t,e,i]){let s=Li(r),{values:n,keys:a}=this.Ct(t,e,i);if(!Array.isArray(s))return this.Pt=a,n;let o=this.Pt??=[],l=[],h,d,p=0,g=s.length-1,f=0,u=n.length-1;for(;p<=g&&f<=u;)if(s[p]===null)p++;else if(s[g]===null)g--;else if(o[p]===a[f])l[f]=J(s[p],n[f]),p++,f++;else if(o[g]===a[u])l[u]=J(s[g],n[u]),g--,u--;else if(o[p]===a[u])l[u]=J(s[p],n[u]),tt(r,l[u+1],s[p]),p++,u--;else if(o[g]===a[f])l[f]=J(s[g],n[f]),tt(r,s[p],s[g]),g--,f++;else if(h===void 0&&(h=Js(a,f,u),d=Js(o,p,g)),h.has(o[p]))if(h.has(o[g])){let v=d.get(a[f]),x=v!==void 0?s[v]:null;if(x===null){let b=tt(r,s[p]);J(b,n[f]),l[f]=b}else l[f]=J(x,n[f]),tt(r,s[p],x),s[v]=null;f++}else Ii(s[g]),g--;else Ii(s[p]),p++;for(;f<=u;){let v=tt(r,l[u+1]);J(v,n[f]),l[f++]=v}for(;p<=g;){let v=s[p++];v!==null&&Ii(v)}return this.Pt=a,Zt(r,l),T}}),fr="important",ia=" !"+fr,uo=R(class extends B{constructor(r){if(super(r),r.type!==1||r.name!=="style"||r.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(r){return Object.keys(r).reduce(((t,e)=>{let i=r[e];return i==null?t:t+`${e=e.includes("-")?e:e.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${i};`}),"")}update(r,[t]){let{style:e}=r.element;if(this.Mt===void 0)return this.Mt=new Set(Object.keys(t)),this.render(t);for(let i of this.Mt)t[i]==null&&(this.Mt.delete(i),i.includes("-")?e.removeProperty(i):e[i]=null);for(let i in t){let s=t[i];if(s!=null){this.Mt.add(i);let n=typeof s=="string"&&s.endsWith(ia);i.includes("-")||n?e.setProperty(i,n?s.slice(0,-11):s,n?fr:""):e[i]=s}}return T}}),fo=R(class extends B{constructor(r){if(super(r),r.type!==2)throw Error("templateContent can only be used in child bindings")}render(r){return this.At===r?T:(this.At=r,document.importNode(r.content,!0))}}),St=class extends B{constructor(t){if(super(t),this.gt=C,t.type!==2)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(t){if(t===C||t==null)return this.kt=void 0,this.gt=t;if(t===T)return t;if(typeof t!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(t===this.gt)return this.kt;this.gt=t;let e=[t];return e.raw=e,this.kt={_$litType$:this.constructor.resultType,strings:e,values:[]}}};St.directiveName="unsafeHTML",St.resultType=1;var go=R(St);var ee=class extends St{};ee.directiveName="unsafeSVG",ee.resultType=2;var mo=R(ee),Zs=r=>!Wn(r)&&typeof r.then=="function",tr=1073741823;var Di=class extends te{constructor(){super(...arguments),this.Ot=tr,this.Ut=[],this.ft=new Te(this),this.vt=new Pe}render(...t){return t.find((e=>!Zs(e)))??T}update(t,e){let i=this.Ut,s=i.length;this.Ut=e;let n=this.ft,a=this.vt;this.isConnected||this.disconnected();for(let o=0;o<e.length&&!(o>this.Ot);o++){let l=e[o];if(!Zs(l))return this.Ot=o,l;o<s&&l===i[o]||(this.Ot=tr,s=0,Promise.resolve(l).then((async h=>{for(;a.get();)await a.get();let d=n.deref();if(d!==void 0){let p=d.Ut.indexOf(l);p>-1&&p<d.Ot&&(d.Ot=p,d.setValue(h))}})))}return T}disconnected(){this.ft.disconnect(),this.vt.pause()}reconnected(){this.ft.reconnect(this),this.vt.resume()}},vo=R(Di);var sa=Symbol.for(""),ra=r=>{if(r?.r===sa)return r?._$litStatic$};var er=new Map,gr=r=>(t,...e)=>{let i=e.length,s,n,a=[],o=[],l,h=0,d=!1;for(;h<i;){for(l=t[h];h<i&&(n=e[h],(s=ra(n))!==void 0);)l+=s+t[++h],d=!0;h!==i&&o.push(n),a.push(l),h++}if(h===i&&a.push(t[i]),d){let p=a.join("$$lit$$");(t=er.get(p))===void 0&&(a.raw=a,er.set(p,t=a)),e=o}return r(t,...e)},bo=gr(c),_o=gr(D);window.litDisableBundleWarning||console.warn("Lit has been loaded from a bundle that combines all core features into a single file. To reduce transfer size and parsing cost, consider using the `lit` npm package directly in your project.");function mr(r){if(!r)return"--:--";let t=Math.floor(r/1e3%60);return`${Math.floor(r/(1e3*60)%60)}:${t<10?"0":""}${t}`}var vr=!1;function br(r){vr=!!r}function Y(...r){vr&&console.log("[SpotifyBrowser]",...r)}function w(r){let t=new CustomEvent("haptic",{detail:r,bubbles:!0,composed:!0});window.dispatchEvent(t)}var Re={playlist:"spf-playlist-sort",album:"spf-album-sort",artist:"spf-artist-sort"};function et(r="playlist"){try{return localStorage.getItem(Re[r]||Re.playlist)==="alpha"?"alpha":"recents"}catch{return"recents"}}function Ui(r,t){try{localStorage.setItem(Re[r]||Re.playlist,t==="alpha"?"alpha":"recents")}catch{}}function na(r="playlist"){return{sort_result:et(r)==="alpha"}}function Fi(){return et("playlist")}function _r(r){Ui("playlist",r)}function $t(){return na("playlist")}function it(r){return r?Array.isArray(r)?r:Array.isArray(r.result)?r.result:Array.isArray(r.result?.Items)?r.result.Items:[]:[]}function yr(r){return r?Array.isArray(r)?r:Array.isArray(r.result)?r.result:Array.isArray(r.result?.devices)?r.result.devices:Array.isArray(r.result?.Items)?r.result.Items:Array.isArray(r.devices)?r.devices:[]:[]}function st(r){return{id:r.id||r.Id,name:r.name||r.Name,type:r.type||r.DeviceInfo?.DeviceType||"Speaker",brand:ji(r),isActive:!!(r.is_active||r.IsActive),isSaved:!1}}function ji(r){return r&&(r.brand||r.DeviceInfo?.BrandDisplayName||r.DeviceInfo?.Brand)||null}var aa=typeof window<"u"&&(window.devicePixelRatio||1)>=1.5,A=aa?128:64,L=300;function k(r,t=0){if(!Array.isArray(r)||r.length===0)return"";if(!t)return r[0]?.url||"";let e=null;for(let i of r){let s=i?.width;typeof s!="number"||s<t||!i.url||(!e||s<e.width)&&(e=i)}return(e||r[0])?.url||""}function U(r,t=r?.type,e=0){return r?r.image?r.image:t==="track"&&r.album?.images?.length?k(r.album.images,e):r.images?.length?k(r.images,e):r.album?.images?.length?k(r.album.images,e):r.track?.album?.images?.length?k(r.track.album.images,e):"":""}function ie(r){if(!r)return null;let e=String(r).replace(/%3a/gi,":").match(/spotify:track:[A-Za-z0-9]+/);return e?e[0]:null}function Oe(r){if(!r||typeof r!="string"||!r.startsWith("spotify:"))return null;let t=r.split(":");return t.length<3?null:{type:t[1],id:t[2]}}function rt(r,t){return!r||!t?null:r.states[t]||null}function Gi(r,t){let e=rt(r,t)?.attributes?.media_content_id;return e?e.replace("spotify:track:",""):null}function ze(r,t){let e=rt(r,t);return!e||e.state!=="playing"?null:Gi(r,t)}function xr(r){for(let t of[r.attributes?.media_position_updated_at,r.last_updated]){if(!t)continue;let e=new Date(t).getTime();if(Number.isFinite(e))return e}return null}function Be(r){if(!r)return 0;let t=r.attributes||{},e=t.media_position||0;if(r.state==="playing"&&t.media_position!==void 0){let i=xr(r);i!==null&&(e+=(Date.now()-i)/1e3)}return e}function qe(r,t,e){let i=r?.attributes||{},s=Be(r);e!==void 0&&r?.state==="playing"&&i.media_position!==void 0&&xr(r)!==null&&(s-=(Date.now()-e)/1e3);let n=i.media_duration||0;return!n&&t?.duration_ms&&(n=t.duration_ms/1e3,typeof t.progress_ms=="number"&&(s=t.progress_ms/1e3)),s>0||(s=0),n&&s>n&&(s=n),{position:s,duration:n}}function Ct(r,t,e){let i=rt(r,t);if(!i||i.state!=="playing"||!e)return!1;let s=i.attributes;return s.media_context_content_id===e||s.media_content_id===e}var De=new Map;function oa(r,t,e){let i=.299*r+.587*t+.114*e;if(i<55){let s=55/Math.max(i,1);r*=s,t*=s,e*=s}else if(i>200){let s=200/i;r*=s,t*=s,e*=s}return[Math.min(255,r)|0,Math.min(255,t)|0,Math.min(255,e)|0]}function wr(r){return r?De.has(r)?Promise.resolve(De.get(r)):new Promise(t=>{let e=new Image;e.crossOrigin="anonymous",e.onload=()=>{let i=null;try{let n=document.createElement("canvas");n.width=n.height=32;let a=n.getContext("2d",{willReadFrequently:!0});a.drawImage(e,0,0,32,32);let o=a.getImageData(0,0,32,32).data,l=new Map;for(let d=0;d<o.length;d+=4){if(o[d+3]<125)continue;let p=o[d],g=o[d+1],f=o[d+2],u=p>>4<<8|g>>4<<4|f>>4,v=l.get(u);v||(v={r:0,g:0,b:0,n:0},l.set(u,v)),v.r+=p,v.g+=g,v.b+=f,v.n++}let h=-1;l.forEach(d=>{let p=d.r/d.n,g=d.g/d.n,f=d.b/d.n,u=Math.max(p,g,f),v=Math.min(p,g,f),x=(u+v)/510,b=u===v?0:(u-v)/(255-Math.abs(u+v-255)),y=Math.max(1-Math.abs(x-.5)*1.2,.15),S=d.n*(.25+b)*y;S>h&&(h=S,i=oa(p,g,f))})}catch{i=null}De.set(r,i),t(i)},e.onerror=()=>{De.set(r,null),t(null)},e.src=r}):Promise.resolve(null)}function kr(r,t,e=2){let s=Math.round(Number(r)||0)+(t<0?-1:1)*Math.abs(Number(e)||0);return Math.max(0,Math.min(100,s))}function Sr(r,t,e){let i=[...r];if(t===e||t<0||e<0||t>=i.length||e>=i.length)return i;let[s]=i.splice(t,1);return i.splice(e,0,s),i}function $r(r,t,e){if(!r||!r.length)return 0;let i=0;return r.forEach((s,n)=>{n!==e&&s<t&&i++}),Math.max(0,Math.min(r.length-1,i))}var la={computer:"Computer",smartphone:"Smartphone",phone:"Smartphone",tablet:"Tablet",tv:"TV",speaker:"Speaker",castaudio:"Cast audio",castvideo:"Cast video",avr:"AVR",stb:"Set-top box",audiodongle:"Audio dongle"};function At(r){let t=String(r||"").trim();return t?la[t.toLowerCase()]||t.charAt(0).toUpperCase()+t.slice(1):"Speaker"}function Cr(r,t){let e=String(r??"").trim();return!e||e===t?null:e}function Ar(r,t,e){let i=t.width,s=t.height,n=e.width,a=e.height,o=r?{left:r.left-t.left,top:r.top-t.top,bottom:r.bottom-t.top}:null,l=o?o.left:(i-n)/2,h=Math.min(Math.max(8,l),i-n-8),d=o?o.bottom+6:(s-a)/2;d+a>s-8&&(d=(o?o.top:s)-a-6),d=Math.min(Math.max(8,d),s-a-8);let p=o&&o.top>d?"top left":"bottom left";return{left:h,top:d,origin:p}}function Tr(r,t){let e=new Set((t||[]).map(i=>i.id));return(r||[]).filter(i=>!e.has(i.id))}function Tt(r){if(!r||r<0||isNaN(r))return"0:00";let t=Math.floor(r/60),e=Math.floor(r%60);return`${t}:${e<10?"0":""}${e}`}function ca(r,t,e,i){let s=n=>n==="auto"||n==="scroll";return!!(e&&s(i.overflowY)&&r.scrollHeight>r.clientHeight+1&&(e>0?r.scrollTop+r.clientHeight<r.scrollHeight-1:r.scrollTop>0)||t&&s(i.overflowX)&&r.scrollWidth>r.clientWidth+1&&(t>0?r.scrollLeft+r.clientWidth<r.scrollWidth-1:r.scrollLeft>0))}function Pr(r,t,e=i=>getComputedStyle(i)){return Er(r.composedPath(),r.deltaX,r.deltaY,t,e)}function Ir(r,t,e,i=s=>getComputedStyle(s)){let s=r.touches[0],n=t.x-s.clientX,a=t.y-s.clientY;if(!n&&!a)return!0;let o=Math.abs(a)>=Math.abs(n);return Er(r.composedPath(),o?0:n,o?a:0,e,i)}function Er(r,t,e,i,s){for(let n of r){if(n===i)break;if(!(!n||n.nodeType!==1)&&ca(n,t,e,s(n)))return!0}return!1}function Mr(r,t){return r==="light"||r==="auto"&&t===!1?"light":"dark"}var ha=[{code:"cast_token",test:/Spotify Desktop Player authorization token was not found|Spotify Cast Application could not be activated/i,reopenPicker:!1,duration:8e3,message:`This Chromecast needs SpotifyPlus's one-time Desktop Player token setup. See the SpotifyPlus wiki ("Spotify Desktop Player Token"), then try again.`},{code:"zeroconf",test:/discoverable via Zeroconf/i,reopenPicker:!0,duration:6e3,message:"Device is unreachable on the network. Make sure it's awake and on the same network as Home Assistant, then pick it again."},{code:"no_active_device",test:/no active Spotify player device/i,reopenPicker:!0,duration:4e3,message:"No active Spotify player. Pick a device to start playback."},{code:"stalled_device",test:/did not start playing/i,reopenPicker:!0,duration:6e3,message:null}];function se(r){let t=r?.message||(typeof r=="string"?r:"");if(!t)return null;let e=ha.find(i=>i.test.test(t));return e?{...e,message:e.message||t}:null}function He(r){let t=r?.result;return Array.isArray(t?.items)?{items:t.items,total:t.total}:null}function Ve(r){return r?.result||null}function da(r){return JSON.stringify(r,(t,e)=>e&&typeof e=="object"&&!Array.isArray(e)?Object.keys(e).sort().reduce((i,s)=>(i[s]=e[s],i),{}):e)}var nt=class r{static PLAYBACK_SERVICES=new Set(["player_media_play_context","player_media_play_tracks","player_media_play_track_favorites","player_transfer_playback","add_player_queue_items"]);static MAX_PAGE_LIMIT=10;static MAX_PAGE_CONCURRENCY=4;static CACHED_READ_SERVICES=new Set(["get_artist","get_album","get_track"]);static READ_CACHE_TTL_MS=300*1e3;static READ_CACHE_MAX_ENTRIES=200;static READ_CACHE_PENDING_MS=3e4;static RECENT_TRACKS_LIMIT=30;static RECENT_SHARE_MS=1e4;static DERIVED_MEMO_MAX_ENTRIES=500;static PENDING_PLAY_TTL_MS=12e4;static STALLED_LAUNCH_MS=5e3;static playerHasItem(t){let e=t?.attributes;return!!(e&&(e.media_title||e.media_content_id))}constructor(t,e,i=null,s=null,n=null,a=null){this.hass=t,this.entityId=e,this.deviceResolver=i,this.sonosBridge=null,this.deviceManager=null,this.defaultVolumeConfig=s,this.onNotification=n,this.onError=a,this._resumedAt=Date.now(),this._onVisibility=()=>{typeof document<"u"&&!document.hidden&&(this._resumedAt=Date.now())},typeof document<"u"&&document.addEventListener("visibilitychange",this._onVisibility),this._socketReady=this.hass?.connection?.connected===!0,this._connection=null,this._transferScanTimers=[],this._lastScanAt=0,this._pendingPlay=null,this._readCache=new Map,this._recentRead=null,this._readyScanTimer=null,this._readyScanPromise=null,this._onSocketReady=()=>{this._socketReady=!0,this._resumedAt=Date.now()},this._onSocketDisconnected=()=>{this._socketReady=!1},this._bindConnection()}_bindConnection(){let t=this.hass?.connection||null;t!==this._connection&&(this._connection?.removeEventListener&&(this._connection.removeEventListener("ready",this._onSocketReady),this._connection.removeEventListener("disconnected",this._onSocketDisconnected)),this._connection=t,t?.addEventListener&&(t.addEventListener("ready",this._onSocketReady),t.addEventListener("disconnected",this._onSocketDisconnected)))}_notify(t){this.onNotification&&this.onNotification(t)}_reportError(t){this.onError&&this.onError(t)}_entityActive(){let t=this.hass?.states?.[this.entityId];return["playing","paused","buffering"].includes(t?.state)&&r.playerHasItem(t)}_watchStalledLaunch(t,e,i,s){let n=this._launchWatchId=(this._launchWatchId||0)+1;setTimeout(()=>{if(n!==this._launchWatchId)return;let a=this.hass?.states?.[this.entityId];if(a?.state==="playing"||r.playerHasItem(a))return;this._storePendingPlay(t,e,i);let o={code:"stalled_device",_sbReported:!0,message:`${s} did not start playing. Pick a device to try again.`};this._reportError(o)},r.STALLED_LAUNCH_MS)}_storePendingPlay(t,e,i){this._pendingPlay={uri:t,type:e,extraOptions:i,at:Date.now()}}_takePendingPlay(){let t=this._pendingPlay;return this._pendingPlay=null,!t||Date.now()-t.at>r.PENDING_PLAY_TTL_MS?null:t}hasPendingPlay(){let t=this._pendingPlay;return!t||Date.now()-t.at>r.PENDING_PLAY_TTL_MS?!1:!this._entityActive()}_resolveDefaultVolume(){if(!this.defaultVolumeConfig)return null;let{fallback:t,rules:e}=this.defaultVolumeConfig;if(!e||e.length===0)return t;let i=new Date,s=i.getHours(),n=i.getMinutes(),a=s*60+n;for(let o of e){if(!o.start||!o.end||!o.level)continue;let[l,h]=o.start.split(":").map(Number),[d,p]=o.end.split(":").map(Number),g=l*60+h,f=d*60+p,u=!1;if(g<f?a>=g&&a<f&&(u=!0):(a>=g||a<f)&&(u=!0),u)return Number(o.level)}return Number(t)}updateHass(t){this.hass=t,this.sonosBridge&&this.sonosBridge.setHass(t),this._bindConnection()}setSonosBridge(t){this.sonosBridge=t}setDeviceManager(t){this.deviceManager=t}destroy(){this._onVisibility&&typeof document<"u"&&(document.removeEventListener("visibilitychange",this._onVisibility),this._onVisibility=null),this._connection?.removeEventListener&&(this._connection.removeEventListener("ready",this._onSocketReady),this._connection.removeEventListener("disconnected",this._onSocketDisconnected)),this._connection=null,this._transferScanTimers.forEach(clearTimeout),this._transferScanTimers=[],clearTimeout(this._readyScanTimer),this._readyScanTimer=null,this._readyScanPromise=null,this.clearReadCache()}clearReadCache(){this._readCache.clear(),this._artistGenreCache?.clear(),this._trackArtCache?.clear(),this._recentRead=null}getRecentTracks({since:t=null,limit:e=r.RECENT_TRACKS_LIMIT}={}){let i=o=>{let l=He(typeof o=="string"?JSON.parse(o):null);return l&&l.items.length>e&&(l.items=l.items.slice(0,e)),l},s=this._recentRead;if(t!==null&&s&&s.startedAt>=t&&s.limit>=e)return s.promise.then(i);let n={startedAt:Date.now(),limit:e,promise:null},a=()=>{this._recentRead===n&&(this._recentRead=null)};return n.promise=this.fetchSpotifyPlus("get_player_recent_tracks",{limit:e}).then(o=>o==null?(a(),null):JSON.stringify(o),o=>{throw a(),o}),this._recentRead=n,n.promise.then(i)}_controlEntity({perSpeaker:t=!1}={}){if(this.sonosBridge){let e=this._activeAttributes(),i=this.sonosBridge.activeTarget(e);if(i.isSonos){if(i.entity){let s=t?i.entity:this.sonosBridge.coordinatorFor(i.entity);return this.sonosBridge.log(`control \u2192 ${s} (LOCAL, bypassing SpotifyPlus cloud)`),s}this.sonosBridge.reportUnmapped(e.source||e.sp_device_name)}}return this.entityId}_sonosLaunchLocal(){return!!this.sonosBridge&&this.sonosBridge.launchMode!=="spotifyplus"}async _playSonosLocal(t,e,i,s){if(!t)return!1;if(typeof e=="string"&&e.endsWith(":collection")){if(i==null&&s){let l=await this.sonosBridge.playTrack(t,s);return l&&this.triggerScan(),l}return await this.fetchSpotifyPlus("player_media_play_track_favorites",{shuffle:!1},{expectResponse:!1})?(i!=null&&i>0&&this.sonosBridge.jumpWhenLoaded(t,i,{tries:40,intervalMs:500}),this.triggerScan(),!0):!1}let a=await this.sonosBridge.playContext(t,e,{offsetPosition:i??0});return a&&this.triggerScan(),a}async fetchSpotifyPlus(t,e={},i=!0,s=!0,n=!1){return i!==null&&typeof i=="object"&&({expectResponse:i=!0,logError:s=!0,throwOnError:n=!1}=i),this.hass&&i&&r.CACHED_READ_SERVICES.has(t)?this._cachedRead(t,e,s,n):this._callSpotifyPlus(t,e,i,s,n)}async _cachedRead(t,e,i,s){let n=this._readCache,a=`${t}|${da(e)}`,o=Date.now();for(let[h,d]of n){if(d.expires>o)break;n.delete(h)}let l=n.get(a);if(l&&l.expires<=o&&(n.delete(a),l=null),!l){l={promise:null,expires:o+r.READ_CACHE_PENDING_MS};let h=()=>{n.get(a)===l&&n.delete(a)};l.promise=this._callSpotifyPlus(t,e,!0,!1,!0).then(d=>{let p=d==null?d:JSON.stringify(d);return typeof p!="string"?(h(),d):(l.expires=Date.now()+r.READ_CACHE_TTL_MS,p)}).catch(d=>{throw h(),d}),n.set(a,l),n.size>r.READ_CACHE_MAX_ENTRIES&&n.delete(n.keys().next().value)}try{let h=await l.promise;return typeof h=="string"?JSON.parse(h):h}catch(h){if(s)throw h;return i&&console.warn(`[SpotifyAPI] Failed Call [${t}]:`,JSON.stringify(h,null,2)),null}}async _callSpotifyPlus(t,e={},i=!0,s=!0,n=!1){if(!this.hass)return null;let a={player_media_next_track:"media_next_track",player_media_previous_track:"media_previous_track",player_shuffle:"shuffle_set",player_repeat:"repeat_set"};if(a[t]){let o=a[t],l={entity_id:this._controlEntity()};t==="player_shuffle"&&(l.shuffle=e.state==="true"||e.state===!0),t==="player_repeat"&&(l.repeat=e.state||"all");try{let h=null;if(t==="player_shuffle"&&l.entity_id!==this.entityId){let d=this.hass.states?.[l.entity_id]?.attributes;d?.repeat&&(h=d.repeat)}return await this.hass.callService("media_player",o,l),h&&await this.hass.callService("media_player","repeat_set",{entity_id:l.entity_id,repeat:h}),this.triggerScan(),{success:!0}}catch(h){return console.warn(`[SpotifyAPI] Standard Service Call Failed [${o}]:`,h),null}}try{let o={type:"call_service",domain:"spotifyplus",service:t,service_data:{entity_id:this.entityId,...e}};i&&(o.return_response=!0);let l=await this.hass.callWS(o);return t==="player_transfer_playback"&&this._scheduleTransferScans(),i?l&&l.response?l.response:l:!0}catch(o){let l=o.code||"",h=o.message||"",d=l==="service_validation_error"||h.includes("Validation error");if(r.PLAYBACK_SERVICES.has(t)&&(d||se(o))&&(o._sbReported=!0,this._reportError(o)),n)throw o;return s&&console.warn(`[SpotifyAPI] Failed Call [${t}]:`,JSON.stringify(o,null,2)),null}}async fetchPaginated(t,e,i,s=r.MAX_PAGE_LIMIT){let n=[],a=e.offset||0,o=null,l=!1;for(;n.length<i&&!(o!==null&&a>=o);){let d=[{limit:Math.min(s,i-n.length),offset:a}],p=d[0].limit;for(;o!==null&&d.length<r.MAX_PAGE_CONCURRENCY&&i-n.length-p>=s&&a+p<o;)d.push({limit:s,offset:a+p}),p+=s;let g=await Promise.all(d.map(u=>this.fetchSpotifyPlus(t,{...e,limit:u.limit,offset:u.offset})));n.length===0&&o===null&&!g[0]?.result&&(l=!0);let f=!1;for(let u=0;u<d.length&&!f;u++){let v=g[u]?.result?.items||[];o===null&&(o=g[u]?.result?.total??null),n.push(...v),a+=d[u].limit,f=v.length===0||o!==null&&a>=o}if(f)break}let h={items:n,total:o??n.length,offset:a};return l?{...h,failed:!0}:h}get _connectionUp(){return this._socketReady&&this.hass?.connection?.connected!==!1}get _canScanNow(){return!(typeof document<"u"&&document.hidden||!this._connectionUp||Date.now()-this._resumedAt<4e3)}async triggerScan(){if(!(!this.hass||!this._canScanNow))try{await this.hass.callService("spotifyplus","trigger_scan_interval",{entity_id:this.entityId}),this._lastScanAt=Date.now(),await new Promise(t=>setTimeout(t,40))}catch(t){console.warn("[SpotifyAPI] Trigger Scan Failed:",t)}}scanWhenReady({timeoutMs:t=15e3,dedupeMs:e=4e3}={}){return Date.now()-this._lastScanAt<e?Promise.resolve(!1):this._readyScanPromise?this._readyScanPromise:(this._readyScanPromise=new Promise(i=>{let s=Date.now()+t,n=o=>{clearTimeout(this._readyScanTimer),this._readyScanTimer=null,this._readyScanPromise=null,i(o)},a=async()=>{if(!this.hass)return n(!1);if(this._canScanNow)return await this.triggerScan(),n(!0);if(Date.now()>=s)return n(!1);this._readyScanTimer=setTimeout(a,1e3)};a()}),this._readyScanPromise)}_scheduleTransferScans(){this._transferScanTimers.forEach(clearTimeout),this.triggerScan(),this._transferScanTimers=[2e3,6e3].map(t=>setTimeout(()=>this.triggerScan(),t))}async playMedia(t,e,i=null,s={}){if(!this.hass)return{success:!1,error:"No HASS"};this._pendingPlay=null,this._launchWatchId=(this._launchWatchId||0)+1;let n=this.hass.states[this.entityId],a=n&&["playing","paused","buffering"].includes(n.state),o=null,l=null;if(i)l=typeof i=="object"?i:null,o=l?l.id:i;else if(a)o=null;else if(this.deviceResolver)try{let u=await this.deviceResolver();if(u)l=typeof u=="object"?u:null,o=typeof u=="object"?u.id:u;else return Y("Playback cancelled: No device selected."),{success:!1,error:"No Device Selected"}}catch(u){return console.error("[SpotifyBrowser] Device resolution failed:",u),{success:!1,error:"Device Resolution Failed"}}else console.warn("[SpotifyBrowser] Player idle & no device resolver. Playback may fail.");let h=!!this.sonosBridge&&this.sonosBridge.isSonosTarget(l,a?n?.attributes||{}:{}),d=null;h&&(d=this.sonosBridge.resolveSonosEntity(l,a?n?.attributes||{}:{}),d&&this.sonosBridge.noteLaunch(d)),h&&["playlist","album","artist","show"].includes(e)&&this.sonosBridge.log(`playMedia: Sonos target \u2192 ${s.offset_position!=null?`offset_position=${s.offset_position}`:"offset_uri (no index)"}`);let p=null;if(!i&&!a){let u=this._resolveDefaultVolume();if(u!==null){let v=l?.id||(typeof o=="string"?o:null);!d&&this.deviceManager?.getVolumeCapability(v)===!1?Y(`[SpotifyAPI] Skipping default volume \u2014 ${v} does not support remote volume`):d?(Y("Applying Default Volume (Sonos local):",u),this.setVolume(u/100)):p=u/100}}let f=await(async u=>{let{offset_uri:v,offset_position:x,...b}=s,y={...b};u&&(y.device_id=u);try{if(["playlist","album","artist","show"].includes(e))return h&&this._sonosLaunchLocal()&&await this._playSonosLocal(d,t,x,v)?{success:!0}:(y.context_uri=t,h&&x!=null?y.offset_position=x:v&&(y.offset_uri=v),await this.fetchSpotifyPlus("player_media_play_context",y,{expectResponse:!1,throwOnError:!0}),this.triggerScan(),{success:!0});if(e==="likedsongs")return y.shuffle=!0,await this.fetchSpotifyPlus("player_media_play_track_favorites",y,{expectResponse:!1,throwOnError:!0}),this.triggerScan(),{success:!0};if(u||Array.isArray(t)){let S=Array.isArray(t)?t:[t];y.uris=S.join(","),await this.fetchSpotifyPlus("player_media_play_tracks",y,{expectResponse:!1,throwOnError:!0})}else{let S=Array.isArray(t)?t[0]:t;if(h&&this._sonosLaunchLocal()&&d&&await this.sonosBridge.playTrack(d,S))return this.triggerScan(),{success:!0};await this.hass.callService("media_player","play_media",{entity_id:this.entityId,media_content_id:S,media_content_type:e})}return this.triggerScan(),{success:!0}}catch(S){return console.error("Playback execution failed:",S),{success:!1,error:S}}})(o);return f.success&&p!==null&&this._applyLaunchVolume(p),f.success&&!i&&a&&!r.playerHasItem(n)&&this._watchStalledLaunch(t,e,s,n.attributes?.source||"The active device"),!i&&!a&&f.success===!1&&o&&((f.error?._sbReported||se(f.error))&&this._storePendingPlay(t,e,s),f.error?._sbReported||this._notify(`Playback failed on ${l?.name||o}`)),f}async _applyLaunchVolume(t){let e=await this.setVolume(t,{silent:!0});e?.success||e?.skipped||setTimeout(()=>this.setVolume(t,{silent:!0}),1500)}async transferPlayback(t,{play:e=!0}={}){if(!this._entityActive()){let i=this._takePendingPlay();if(i){let s=await this.playMedia(i.uri,i.type,t,i.extraOptions);return s?.success?{success:!0,replayed:!0}:(this._storePendingPlay(i.uri,i.type,i.extraOptions),{success:!1,replayed:!0,reported:!!s?.error?._sbReported})}}try{return await this.fetchSpotifyPlus("player_transfer_playback",{device_id:t.id,play:e},{expectResponse:!1,throwOnError:!0}),{success:!0}}catch(i){return{success:!1,reported:!!i._sbReported}}}async togglePlayback(t){if(!this.hass)return;let e=t?"media_play":"media_pause";try{await this.hass.callService("media_player",e,{entity_id:this._controlEntity()}),this.triggerScan()}catch(i){console.error(`Failed to ${e}:`,i)}}_activeAttributes(){return this.hass?.states?.[this.entityId]?.attributes||{}}async addToQueue(t){if(!this.hass||!t)return{success:!1};let e=this.sonosBridge?.activeTarget(this._activeAttributes());return e?.isSonos&&e.entity?await this.sonosBridge.addToQueue(e.entity,t):(e?.isSonos&&!e.entity&&this.sonosBridge.reportUnmapped(this._activeAttributes().source),{success:!!await this.fetchSpotifyPlus("add_player_queue_items",{uris:t},{expectResponse:!1})})}_callServiceQuietly(t,e,i){return this.hass.callWS({type:"call_service",domain:t,service:e,service_data:i})}async _command(t,e,i){try{return await this._callServiceQuietly("spotifyplus",t,{entity_id:this.entityId,...i()}),{success:!0}}catch(s){return console.error(`${e} failed:`,s),{success:!1,error:s}}}_joinIds(t){return Array.isArray(t)?t.join(","):t}_hasIds(t){return Array.isArray(t)?t.some(Boolean):!!t}async _idsCommand(t,e,i){return!this.hass||!this._hasIds(i)?{success:!1}:this._command(t,e,()=>({ids:this._joinIds(i)}))}async _checkIds(t,e,i){if(!this.hass||!e)return null;if(!this._hasIds(e))return{};try{let s=Array.isArray(e)?e.slice():String(e).split(","),n=s.join(","),a=await this.fetchSpotifyPlus(t,{ids:n}),o=a?.result??a;if(typeof o=="string")try{o=JSON.parse(o)}catch{}if(o==null)return null;let l=p=>p===!0||p==="true",h={};if(Array.isArray(o))s.forEach((p,g)=>{h[p]=l(o[g])});else if(typeof o=="object"){for(let[p,g]of Object.entries(o))h[p]=l(g);if(s.length&&!s.some(p=>p in h)){let p=Object.values(o);h={},s.forEach((g,f)=>{h[g]=l(p[f])})}}else typeof o=="boolean"&&(h[s[0]]=o);return!Array.isArray(e)&&!n.includes(",")?h[s[0]]===!0:h}catch(s){return console.error(`${i} failed:`,s),null}}_playlistUriList(t,e){let i=Array.isArray(e)?e.filter(Boolean):e?[e]:[];return!this.hass||!t||i.length===0?{error:new Error("Playlist id and track URIs are required")}:{list:i}}async followPlaylist(t,e=!0){return!this.hass||!t?{success:!1}:this._command("follow_playlist","Follow Playlist",()=>({playlist_id:t,public:e}))}async unfollowPlaylist(t){return!this.hass||!t?{success:!1}:this._command("unfollow_playlist","Unfollow Playlist",()=>({playlist_id:t}))}async getCurrentUserProfile(){if(!this.hass)return null;try{return(await this.fetchSpotifyPlus("get_playlist_favorites",{limit_total:1}))?.user_profile}catch(t){return console.warn("Get Current User Profile failed:",t),null}}async getCurrentUserId(){if(this._currentUserId)return this._currentUserId;let t=this.hass?.states?.[this.entityId]?.attributes?.sp_user_id;if(t)return this._currentUserId=t,t;let e=await this.getCurrentUserProfile();return e?.id&&(this._currentUserId=e.id),this._currentUserId||null}async checkUserFollowsPlaylist(t,e){if(!this.hass||!t||!this._hasIds(e))return null;try{let i=this._joinIds(e),s=await this.fetchSpotifyPlus("check_playlist_followers",{playlist_id:t,user_ids:i});return s?.result?Object.values(s.result):null}catch(i){return console.error("Check Playlist Followers failed:",i),null}}async createPlaylist({name:t,description:e="",isPublic:i=!0,collaborative:s=!1}){if(!this.hass||!t)return{success:!1,error:new Error("Playlist name is required")};try{return{success:!0,playlist:(await this.fetchSpotifyPlus("playlist_create",{name:t,description:e,public:s?!1:i,collaborative:s},{throwOnError:!0}))?.result||null}}catch(n){return console.error("Create Playlist failed:",n),{success:!1,error:n}}}async changePlaylistDetails(t,{name:e,description:i="",isPublic:s=!0,collaborative:n=!1}){return!this.hass||!t||!e?{success:!1,error:new Error("Playlist id and name are required")}:this._command("playlist_change","Change Playlist Details",()=>({playlist_id:t,name:e,description:i,public:n?!1:s,collaborative:n}))}async addPlaylistItems(t,e,i=void 0){let{list:s,error:n}=this._playlistUriList(t,e);if(n)return{success:!1,error:n};try{let a=null;for(let o=0;o<s.length;o+=100){let l={playlist_id:t,uris:s.slice(o,o+100).join(",")};Number.isInteger(i)&&(l.position=i+o);let h=await this.fetchSpotifyPlus("playlist_items_add",l,{throwOnError:!0});typeof h?.result=="string"&&(a=h.result)}return{success:!0,snapshotId:a}}catch(a){return console.error("Add Playlist Items failed:",a),{success:!1,error:a}}}async removePlaylistItems(t,e,i=void 0){let{list:s,error:n}=this._playlistUriList(t,e);if(n)return{success:!1,error:n};try{let a=i||null;for(let o=0;o<s.length;o+=100){let l={playlist_id:t,uris:s.slice(o,o+100).join(",")};a&&(l.snapshot_id=a);let h=await this.fetchSpotifyPlus("playlist_items_remove",l,{throwOnError:!0});typeof h?.result=="string"&&(a=h.result)}return{success:!0,snapshotId:a}}catch(a){return console.error("Remove Playlist Items failed:",a),{success:!1,error:a}}}async reorderPlaylistItems(t,e,i,s=1,n=void 0){if(!this.hass||!t)return{success:!1};try{let a={playlist_id:t,range_start:e,insert_before:i,range_length:s};n&&(a.snapshot_id=n);let o=await this.fetchSpotifyPlus("playlist_items_reorder",a,{throwOnError:!0});return{success:!0,snapshotId:typeof o?.result=="string"?o.result:null}}catch(a){return console.error("Reorder Playlist Items failed:",a),{success:!1,error:a}}}async replacePlaylistItems(t,e){let{list:i,error:s}=this._playlistUriList(t,e);if(s)return{success:!1,error:s};if(i.length>100)return{success:!1,error:new Error("playlist_items_replace is limited to 100 tracks")};try{let n=await this.fetchSpotifyPlus("playlist_items_replace",{playlist_id:t,uris:i.join(",")},{throwOnError:!0});return{success:!0,snapshotId:typeof n?.result=="string"?n.result:null}}catch(n){return console.error("Replace Playlist Items failed:",n),{success:!1,error:n}}}async getPlaylistItemsPage(t,e=0,i=50,s=void 0){if(!this.hass||!t)return null;let n={playlist_id:t,offset:e,limit:i};return s&&(n.fields=s),(await this.fetchSpotifyPlus("get_playlist_items",n))?.result||null}async getCurrentUserOwnedPlaylists(){if(!this.hass)return[];let t=await this.fetchSpotifyPlus("get_playlist_favorites",{limit_total:200,...$t()}),e=t?.result?.items||[],i=t?.user_profile?.id||await this.getCurrentUserId();return i&&!this._currentUserId&&(this._currentUserId=i),i?e.filter(s=>s?.owner?.id===i):[]}async followArtist(t){return this._idsCommand("follow_artists","Follow Artist",t)}async unfollowArtist(t){return this._idsCommand("unfollow_artists","Unfollow Artist",t)}async checkArtistsFollowing(t){return this._checkIds("check_artists_following",t,"Check Artists Following")}async checkTrackFavorites(t){return this._checkIds("check_track_favorites",t,"Check Track Favorites")}async getSavedPlaylists(t={}){return He(await this.fetchSpotifyPlus("get_playlist_favorites",t))}async getSavedAlbums(t={}){let e=He(await this.fetchSpotifyPlus("get_album_favorites",t));return e&&{items:e.items.map(i=>i?.album).filter(Boolean),total:e.total}}async getSavedTracks(t={}){return He(await this.fetchSpotifyPlus("get_track_favorites",t))}async getFollowedArtists(t={}){let e=(await this.fetchSpotifyPlus("get_artists_followed",t))?.result,i=Array.isArray(e?.artists?.items)?e.artists:e;if(!Array.isArray(i?.items))return null;let s=i.items;return{items:s,total:i.total,after:i.cursors?.after||s[s.length-1]?.id||null}}async getArtist(t){return Ve(await this.fetchSpotifyPlus("get_artist",{artist_id:t}))}async findArtist(t){return(await this.fetchSpotifyPlus("search_artists",{criteria:t,limit:1}))?.result?.items?.[0]||null}async getAlbum(t){return Ve(await this.fetchSpotifyPlus("get_album",{album_id:t}))}async getTrack(t){return Ve(await this.fetchSpotifyPlus("get_track",{track_id:t}))}async getPlaylist(t){return Ve(await this.fetchSpotifyPlus("get_playlist",{playlist_id:t}))}async getArtistGenres(t){if(!this.hass||!t)return[];if(this._artistGenreCache||(this._artistGenreCache=new Map),this._artistGenreCache.has(t))return this._artistGenreCache.get(t);let e=null;try{e=await this.getArtist(t)}catch{e=null}if(!e)return[];let i=e.genres||[];return this._remember(this._artistGenreCache,t,i),i}async getTrackArt(t){if(!this.hass||!t)return null;if(this._trackArtCache||(this._trackArtCache=new Map),this._trackArtCache.has(t))return this._trackArtCache.get(t);let e=null;try{e=await this.getTrack(t)}catch{e=null}if(!e)return null;let i=e.album?.images?.[0]?.url||null;return this._remember(this._trackArtCache,t,i),i}_remember(t,e,i){t.set(e,i),t.size>r.DERIVED_MEMO_MAX_ENTRIES&&t.delete(t.keys().next().value)}async searchPlaylists(t,e=10,i=0){if(!this.hass||!t)return{items:[],total:0};let{items:s,total:n}=await this.fetchPaginated("search_playlists",{criteria:t,offset:i},e);return{items:s,total:n}}async saveTrackFavorites(t){return this._idsCommand("save_track_favorites","Save Track Favorites",t)}async removeTrackFavorites(t){return this._idsCommand("remove_track_favorites","Remove Track Favorites",t)}async checkAlbumFavorites(t){return this._checkIds("check_album_favorites",t,"Check Album Favorites")}async saveAlbumFavorites(t){return this._idsCommand("save_album_favorites","Save Album Favorites",t)}async removeAlbumFavorites(t){return this._idsCommand("remove_album_favorites","Remove Album Favorites",t)}async setVolume(t,{silent:e=!1}={}){if(!this.hass)return{success:!1};let i=this._controlEntity({perSpeaker:!0});if(i===this.entityId){let s=this._activeAttributes().sp_device_id;if(this.deviceManager?.getVolumeCapability(s)===!1)return Y(`[SpotifyAPI] setVolume: ${s} does not support remote volume \u2014 skipping`),{success:!1,skipped:!0}}try{return await this._callServiceQuietly("media_player","volume_set",{entity_id:i,volume_level:t}),{success:!0}}catch(s){if(console.error("Failed to set volume:",s),!e){let n=se(s);this._notify(n?n.message:(s?.message||"").includes("Cannot control device volume")?"This device doesn't support remote volume control.":"Couldn't change the volume.")}return{success:!1,error:s}}}async seek(t){if(!this.hass)return{success:!1};try{return await this.hass.callService("media_player","media_seek",{entity_id:this._controlEntity(),seek_position:Math.max(0,Math.floor(t))}),this.triggerScan(),{success:!0}}catch(e){return console.error("Failed to seek:",e),{success:!1,error:e}}}};var re=m`
    .art-fallback {
        background-color: var(--spf-bg-card-hover);
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23535353'%3E%3Cpath d='M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z'/%3E%3C/svg%3E");
        background-size: 45%;
        background-repeat: no-repeat;
        background-position: center;
    }
`,F=m`
    * { scrollbar-width: none; -ms-overflow-style: none; }
    ::-webkit-scrollbar { display: none; }
`,$=m`
    ${re}

    :host {
        display: block;
        position: absolute;
        top: 0; left: 0; width: 0; height: 0;
        z-index: 9999;

        /* This is an app-like UI, not a document: suppress the native text
           selection, blue tap highlight, and long-press callout that fire when
           touching/dragging on touch devices (tablet/phone). Inherited, so it
           propagates to every component that uses these shared styles. */
        user-select: none;
        -webkit-user-select: none;
        -webkit-touch-callout: none;
        -webkit-tap-highlight-color: transparent;

        /* Spotify's typeface. The @font-face set is registered at document
           level by styles/fonts.js (ensureAppFonts); falls back cleanly when
           the woff2 files aren't deployed. Inherited by every component. */
        --spf-font-family: 'Circular Std', Roboto, -apple-system, BlinkMacSystemFont, sans-serif;
        font-family: var(--spf-font-family);

        /* Type scale (Spotify-compact, anchored to metrics measured off the
           iOS app). Custom properties inherit across shadow boundaries, so
           components that skip sharedStyles still resolve these. Weights:
           Circular is registered at 400/500/700/900 only — declare those. */
        --spf-text-xs: 11px;     /* eyebrows, fine print */
        --spf-text-sm: 12px;     /* metadata, subtitles */
        --spf-text-base: 13.5px; /* body, list rows, menus */
        --spf-text-md: 15px;     /* emphasized rows, inputs */
        --spf-text-lg: 17px;     /* section headers */
        --spf-text-xl: 22px;     /* page/sheet titles */
        --spf-text-2xl: 26px;    /* large titles */
        --spf-text-hero: 34px;   /* biggest non-banner titles */

        /* Dynamic Island / notch safe area */
        --spf-safe-top: env(safe-area-inset-top, 0px);
        /* Home-indicator safe area (kept off the footer buttons) */
        --spf-safe-bottom: env(safe-area-inset-bottom, 0px);

        /* Colours are not set here: they come from styles/theme.js on the
           app root and inherit into every component. */
    }

    /* Form controls don't inherit font-family by default — keep them on the
       app typeface instead of the UA font. */
    button, input, textarea, select {
        font-family: inherit;
    }

    /* Keep selection/caret behavior for real text fields. */
    input, textarea {
        user-select: text;
        -webkit-user-select: text;
        -webkit-touch-callout: default;
    }

    /* What is left here of the old mobile layout block after the app shell's
       rules moved to spotifyx-browser-app.styles.js and the header/sidebar
       ones to their components. */

    /* ================= MOBILE STYLES ================= */
    @media (max-width: 768px) {
        /* Ensure view containers are padded above mini player and bottom nav */
        .scroll-content {
            padding-bottom: calc(130px + var(--spf-safe-bottom, 0px)) !important;
        }
        .main-scroll-container {
            padding-bottom: calc(130px + var(--spf-safe-bottom, 0px)) !important;
        }
    }

    /* --- Page content --- */

    .scroll-content {
        position: relative;
        z-index: 1;
        /* This is the margin you lost */
        padding: 24px; 
        /* This ensures you can scroll past the bottom player */
        padding-bottom: 100px; 
    }

    @media (max-width: 768px) {
        /* Tighter side margins to match the native app (was 24px). */
        .scroll-content { padding-left: 16px; padding-right: 16px; }
        /* Keep horizontal carousels bleeding exactly to the screen edge. */
        .carousel-layout { margin-left: -16px; margin-right: -16px; padding-left: 16px; padding-right: 16px; }
    }

    /* --- Content Components --- */
    /* .section-title, .section-grid and the carousel .scroll-btn live in
       components/spotifyx-home.styles.js (home is their only consumer). */
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; margin-top: 32px; }
    .see-all-btn { background: none; border: none; color: var(--spf-text-sub); font-weight: 700; cursor: pointer; font-size: var(--spf-text-sm, 12px); letter-spacing: 1px; text-transform: uppercase; transition: color 0.2s; }
    .see-all-btn:hover { color: var(--spf-text-main); text-decoration: underline; }

    .carousel-wrapper { position: relative; }
    .carousel-layout { 
        display: flex; overflow-x: auto; gap: 20px; 
        margin-left: -24px; margin-right: -24px; padding-left: 24px; padding-right: 24px;
        padding-bottom: 10px; 
        scroll-behavior: smooth; scrollbar-width: none; -webkit-overflow-scrolling: touch; 
    }
    .carousel-layout .media-card { min-width: 125px; width: 125px; flex-shrink: 0; }

    /* Media Card */
    .media-card {
        padding: 16px; background: var(--spf-bg-card); border-radius: 8px;
        transition: background 0.3s ease, transform 0.1s ease; 
        cursor: pointer; position: relative; box-sizing: border-box;
        backface-visibility: hidden; 
        
        /* FIX: Enforce minimum width so skeletons don't squish */
        min-width: 125px; 
    }
    
    @media (hover: hover) { 
        .media-card:hover { background: var(--spf-bg-card-hover); } 
        .media-card:active { transform: scale(0.96); background: var(--spf-bg-card-hover); }
    }

    .media-image-wrapper {
        position: relative;
        width: 100%; 
        /* FIX: Reserve square space immediately, even if empty */
        aspect-ratio: 1 / 1; 
        margin-bottom: 12px; 
        box-shadow: 0 4px 8px rgba(var(--spf-shadow-rgb), 0.3); 
    }
    
    .media-image, .card-image-sk { 
        position: absolute; top: 0; left: 0; /* Pin to corners of wrapper */
        width: 100%; height: 100%; 
        border-radius: 4px; background-size: cover; background-position: center; 
    }
    
    .play-btn-overlay {
        position: absolute; top: 50%; left: 50%; 
        width: 48px; height: 48px; border-radius: 50%; 
        background-color: var(--spf-brand); color: var(--spf-on-brand); border: none;
        box-shadow: 0 8px 16px rgba(var(--spf-shadow-rgb), 0.3); 
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; opacity: 0; 
        transform: translate(-50%, -50%) scale(0.5); 
        transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }
    .play-btn-overlay svg { width: 24px; height: 24px; fill: currentColor; }

    @media (hover: hover) { 
        .media-card:hover .play-btn-overlay { opacity: 1; transform: translate(-50%, -50%) scale(1); } 
    }
    .play-btn-overlay:hover { transform: translate(-50%, -50%) scale(1.1) !important; background-color: var(--spf-brand-hover); }
    
    .media-card.artist-card { background: transparent; padding: 10px; }
    /* Circular art: no square shadow box, and hover highlights the circle
       (a ring) instead of drawing a rectangle around a transparent card */
    .media-card.artist-card .media-image-wrapper { box-shadow: none; }
    @media (hover: hover) {
        .media-card.artist-card:hover { background: transparent; }
        .media-card.artist-card:hover .media-image { box-shadow: 0 0 0 3px var(--spf-hover); }
    }
    
    .media-title { font-weight: 700; font-size: var(--spf-text-base, 13.5px); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; margin-bottom: 4px; }
    .media-subtitle { font-size: var(--spf-text-sm, 12px); color: var(--spf-text-sub); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* --- Mobile type scale ---
       Matches the native iOS app, whose text runs a touch smaller. shared-styles
       is imported into every component's shadow root, so this is the single
       place to tune mobile text sizing. It must stay after the base rules above
       so it wins the cascade. */
    @media (max-width: 768px) {
        .media-title { font-size: var(--spf-text-base, 13.5px); }
        .media-subtitle { font-size: var(--spf-text-xs, 11px); }
    }

    /* Hero & artist-pill styles live in spotifyx-context-view.styles.js
       (playlist/artist views are the only consumers and import it).
       .recent-grid-layout lives in components/spotifyx-home.styles.js (home is
       the only consumer). */

    /* Track Rows (also consumed by spotifyx-context-list, which imports only
       sharedStyles — keep these here). The playlist layout's own text and
       like-button rules (.track-name, .track-artist, .is-favorite) are in
       views/spotifyx-playlist-view.js, their only consumer. */
    .track-row {
        overflow: visible;
        display: grid;
        /* num/art | title+artist | action buttons (flush right) */
        grid-template-columns: 40px 1fr auto;
        padding: 8px 16px; border-radius: 4px; align-items: center; cursor: pointer;

        /* FIX: Enforce minimum height to match loaded content */
        min-height: 56px;
        box-sizing: border-box;
    }

    @media (hover: hover) { 
        .track-row:hover { background: var(--spf-hover); } 
        .track-row:active { background: var(--spf-active); }
    }
    
    .track-num { color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); text-align: center; }
    

    .track-actions-right {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 8px;
    }
    
    
    .track-action-btn { background: transparent; border: none; color: var(--spf-text-sub); cursor: pointer; padding: 8px; border-radius: 50%; display: flex; align-items: center; justify-content: center; transition: color 0.2s, background 0.2s; }
    @media (hover: hover) { .track-action-btn:hover { color: var(--spf-text-main); background: var(--spf-hover); } }
    
    
    /* Artist / Skeleton Styles */
    .skeleton-pulse { animation: pulse 1.5s infinite ease-in-out; background: var(--spf-bg-card-hover); }
    .card-image-sk { background: var(--spf-bg-card-hover); }
    .card-text-sk { height: 12px; background: var(--spf-bg-card-hover); margin-bottom: 8px; border-radius: 2px; width: 80%; }
    .card-text-sk.short { width: 50%; }
    @keyframes pulse { 0% { opacity: 0.6; } 50% { opacity: 1; } 100% { opacity: 0.6; } }

    /* ================================================= */
    /* SCROLLBARS: hidden at every width                 */
    /* ================================================= */
    ${F}

    /* Desktop: .scroll-content has always been a scroll container here (it
       used to ask for overflow: overlay so its bar floated). It never scrolls
       (it is as tall as its content), but being one stops its first child's
       top margin collapsing through it; kept so the home layout doesn't move. */
    @media (min-width: 769px) {
        .scroll-content { overflow-y: auto !important; }
    }
`;var Lr=m`
    /* --- THEME: DARK --- */
    :host {
        /* Brand */
        --spf-brand: #1db954;            /* filled buttons, progress, toggles */
        --spf-brand-hover: #1ed760;
        --spf-brand-text: #1db954;       /* brand colour as text or an icon */
        --spf-brand-tint: rgba(30, 215, 96, 0.2);
        --spf-on-brand: #000;            /* text and icons on a brand fill */

        /* Surfaces */
        --spf-bg: #121212;
        --spf-bg-rgb: 18, 18, 18;
        --spf-bg-card: #181818;
        --spf-bg-card-hover: #282828;
        --spf-bg-elevated: #282828;      /* menus, a row lifted while dragged */
        --spf-bg-sunken: #000;           /* desktop sidebar */
        --spf-bg-input: #2a2a2a;
        --spf-bg-pill: #232323;
        --spf-bg-pill-hover: #3a3a3a;
        --spf-popover-rgb: 30, 30, 30;   /* translucent popovers */
        --spf-miniplayer-bg: rgba(40, 40, 40, 0.95);
        --spf-np-bg: #101010;            /* mobile Now Playing, under the tint */
        --spf-skeleton-bg: #282828;
        --spf-art-placeholder: #333;     /* behind artwork that hasn't loaded */
        --spf-btn-bg: rgba(0, 0, 0, 0.3); /* round header buttons */

        /* Text, and the "ink" that overlays, borders and softened text are
           drawn in */
        --spf-text-main: #ffffff;
        --spf-text-sub: #b3b3b3;
        --spf-ink-rgb: 255, 255, 255;
        --spf-hover: rgba(var(--spf-ink-rgb), 0.1);
        --spf-active: rgba(var(--spf-ink-rgb), 0.2);
        --spf-border: rgba(var(--spf-ink-rgb), 0.1);
        --spf-border-subtle: rgba(var(--spf-ink-rgb), 0.05);

        /* A surface in the text colour (pills, the open search box) and what
           is written on it */
        --spf-inverse-bg: #fff;
        --spf-on-inverse: #000;

        /* Over an album-art tint: the hero banners and mobile Now Playing */
        --spf-on-art: #fff;
        --spf-on-art-rgb: 255, 255, 255;
        --spf-on-art-inverse: #000;      /* on a button filled with --spf-on-art */
        --spf-on-art-shadow-rgb: 0, 0, 0; /* text-shadow under hero text */
        --spf-hero-art-filter: blur(20px) brightness(0.6); /* the blurred cover behind a hero */
        --spf-hero-art-opacity: 0.5;
        --spf-hero-fade: linear-gradient(to top, var(--spf-bg) 0%, transparent 25%); /* artist photo into the page */
        --spf-art-tint-opacity: 1;       /* strength of the Now Playing tint */
        --spf-art-shade-rgb: 0, 0, 0;    /* Now Playing: shading towards the bottom */
        --spf-liked-tint-a: #4733b0;     /* Liked Songs page tint */
        --spf-liked-tint-b: #3a2f7a;

        /* On a picture, coloured artwork or a scrim: white in every theme */
        --spf-on-media: #fff;

        /* Scrims (backdrops, overlays on artwork) and shadows */
        --spf-scrim-rgb: 0, 0, 0;
        --spf-shadow-rgb: 0, 0, 0;

        /* Controls */
        --spf-track-bg: #4d4d4d;         /* unfilled part of a slider */
        --spf-switch-off: #535353;
        --spf-thumb: #fff;               /* slider thumbs, switch knobs */

        /* Status */
        --spf-danger: #f15e6c;
        --spf-danger-hover: #ff8b96;
        --spf-delete-rgb: 233, 30, 99;
        --spf-verified: #4cb3ff;
    }

    /* --- THEME: LIGHT --- */
    :host([theme="light"]) {
        /* Brand: the fills keep Spotify green with black on them; green text
           and icons use a darker green that reads on white (5.5:1). */
        --spf-brand: #1db954;
        --spf-brand-hover: #1ed760;
        --spf-brand-text: #117a37;
        --spf-brand-tint: rgba(29, 185, 84, 0.18);
        --spf-on-brand: #000;

        /* Surfaces */
        --spf-bg: #ffffff;
        --spf-bg-rgb: 255, 255, 255;
        --spf-bg-card: #f5f5f5;
        --spf-bg-card-hover: #e9e9e9;
        --spf-bg-elevated: #ffffff;
        --spf-bg-sunken: #f2f2f2;
        --spf-bg-input: #ececec;
        --spf-bg-pill: #ececec;
        --spf-bg-pill-hover: #dedede;
        --spf-popover-rgb: 252, 252, 252;
        --spf-miniplayer-bg: rgba(250, 250, 250, 0.96);
        --spf-np-bg: #fafafa;
        --spf-skeleton-bg: #e4e4e4;
        --spf-art-placeholder: #d9d9d9;
        --spf-btn-bg: rgba(255, 255, 255, 0.6);

        /* Text and ink */
        --spf-text-main: #121212;
        --spf-text-sub: #5e5e5e;
        --spf-ink-rgb: 0, 0, 0;
        --spf-hover: rgba(var(--spf-ink-rgb), 0.06);
        --spf-active: rgba(var(--spf-ink-rgb), 0.12);
        --spf-border: rgba(var(--spf-ink-rgb), 0.12);
        --spf-border-subtle: rgba(var(--spf-ink-rgb), 0.07);

        --spf-inverse-bg: #121212;
        --spf-on-inverse: #fff;

        /* Heroes and Now Playing go light too: dark text on a pale wash of
           the artwork's colour. */
        --spf-on-art: #121212;
        --spf-on-art-rgb: 0, 0, 0;
        --spf-on-art-inverse: #fff;
        --spf-on-art-shadow-rgb: 255, 255, 255;
        --spf-hero-art-filter: blur(20px) brightness(1.15) saturate(1.1);
        --spf-hero-art-opacity: 0.3;
        --spf-hero-fade: linear-gradient(to top, var(--spf-bg) 0%, rgba(var(--spf-bg-rgb), 0.9) 42%, rgba(var(--spf-bg-rgb), 0) 88%);
        --spf-art-tint-opacity: 0.3;
        --spf-art-shade-rgb: 255, 255, 255;
        --spf-liked-tint-a: #b9aef6;
        --spf-liked-tint-b: #d9d3fb;

        --spf-on-media: #fff;

        --spf-scrim-rgb: 0, 0, 0;
        --spf-shadow-rgb: 0, 0, 0;

        --spf-track-bg: #cfcfcf;
        --spf-switch-off: #b0b0b0;
        --spf-thumb: #fff;

        --spf-danger: #c9283a;
        --spf-danger-hover: #a51d2d;
        --spf-delete-rgb: 200, 24, 84;
        --spf-verified: #0d72ea;

        color-scheme: light;
    }
`;var Dr=m`
    /* --- Global Backdrop --- */
    .backdrop {
        position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(var(--spf-scrim-rgb), 0.6);
        opacity: 0; pointer-events: none; 
        transition: opacity 0.3s ease;
        z-index: 9998; 
        backdrop-filter: blur(4px);
    }
    .backdrop.open { opacity: 1; pointer-events: auto; }

    /* --- Main Browser Shell --- */
    .browser-wrapper {
        position: fixed;
        background: var(--spf-bg); 
        color: var(--spf-text-main);
        display: flex; flex-direction: column;
        transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        z-index: 9999;
        overflow: hidden;
        box-shadow: 0 10px 40px rgba(var(--spf-shadow-rgb), 0.5);
        box-sizing: border-box;
    }

    /* ================= DESKTOP STYLES ================= */
    @media (min-width: 769px) {
        .browser-wrapper {
            top: 50%; left: 50%;
            /* On touch tablets the height is locked in px at open time (see
               _captureAppHeight) so the keyboard overlays the window; pointer-fine
               desktops fall back to live 85vh. */
            width: 85vw; max-width: 1200px; height: var(--spf-app-height, 85vh);
            border-radius: 16px;
            box-shadow: 0 20px 50px rgba(var(--spf-shadow-rgb), 0.6);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            
            /* Base State (Hidden) varies by animation */
            pointer-events: none;
            opacity: 0; 
        }

        /* --- FADE (Default) --- */
        .browser-wrapper.anim-fade {
            transform: translate(-50%, -45%) scale(0.95);
            transition: opacity 0.4s ease, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .browser-wrapper.open.anim-fade {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1; pointer-events: auto;
        }

        /* --- SLIDE (Legacy-ish) --- */
        .browser-wrapper.anim-slide {
            transform: translate(-50%, 100vh); /* Start off-screen bottom */
            opacity: 1; /* Visible, just off screen */
            transition: transform 0.5s cubic-bezier(0.19, 1, 0.22, 1);
        }
        .browser-wrapper.open.anim-slide {
            transform: translate(-50%, -50%);
            opacity: 1; pointer-events: auto;
        }

        /* --- NONE --- */
        .browser-wrapper.anim-none {
            transform: translate(-50%, -50%); /* Just center it */
            transition: none !important;
            display: none; /* Hide when closed */
        }
        .browser-wrapper.open.anim-none {
            display: flex;
            opacity: 1; pointer-events: auto;
        }

        /* --- NO BLUR (Opaque Fallback) --- */
        .browser-wrapper.no-blur {
            backdrop-filter: none !important;
            -webkit-backdrop-filter: none !important;
            background: var(--spf-bg) !important; /* Solid Opaque */
            box-shadow: 0 20px 50px rgba(var(--spf-shadow-rgb), 0.9);
        }

        .page-container {
            transition: margin-right 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .browser-wrapper.queue-open .page-container { margin-right: 350px; }
        
        .browser-wrapper.is-dragging .page-container {
            transition: none !important;
        }

        /* While the on-screen keyboard is up (kb-open, toggled by JS), anchor the
           floating window to the top at its full pre-keyboard height so the
           keyboard overlays the lower edge instead of shrinking/reflowing it. */
        .browser-wrapper.open.kb-open {
            top: 0 !important;
            height: var(--spf-app-height, 85vh) !important;
            transform: translateX(-50%) !important;
            border-radius: 0 0 16px 16px;
            transition: none !important;
        }
    }

    /* ================= MOBILE STYLES ================= */
    @media (max-width: 768px) {
        .browser-wrapper {
            /* Anchored to the top with a height locked at open time, so the
               on-screen keyboard overlays the panel instead of resizing it. */
            top: 0; left: 0; width: 100%; height: var(--spf-app-height, 100%);
            max-width: none; max-height: none;
            border-radius: 0;
            margin-top: 0;
            border: none;

            /* Base Mobile Hidden State */
            pointer-events: none;
        }

        /* --- MOBILE FADE (Slide-up panel with fade) --- */
        .browser-wrapper.anim-fade {
            transform: translateY(100%);
            opacity: 0;
            transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease;
        }
        .browser-wrapper.open.anim-fade {
            transform: translateY(0);
            opacity: 1; pointer-events: auto;
        }

        /* --- MOBILE SLIDE --- */
        .browser-wrapper.anim-slide {
            transform: translateY(100%);
            opacity: 1; 
            transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .browser-wrapper.open.anim-slide {
            transform: translateY(0);
            pointer-events: auto;
        }
        
        /* --- MOBILE NONE --- */
        .browser-wrapper.anim-none {
            display: none;
            transform: translateY(0);
        }
        .browser-wrapper.open.anim-none {
            display: block; opacity: 1; pointer-events: auto;
        }

        .browser-wrapper.queue-open .queue-panel::before {
            pointer-events: auto;
        }

        .browser-wrapper.queue-open .page-container { margin-right: 0 !important; }

        /* Mobile Bottom Nav (the mini-player's styles live in its own
           element, components/players/mini-player.js) */
        .mobile-bottom-nav {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            height: calc(60px + var(--spf-safe-bottom, 0px));
            padding-bottom: var(--spf-safe-bottom, 0px);
            background: rgba(var(--spf-bg-rgb), 0.95);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border-top: 1px solid var(--spf-border-subtle);
            display: flex;
            justify-content: space-around;
            align-items: center;
            z-index: 10000;
            box-sizing: border-box;
        }
        .nav-tab {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: var(--spf-text-sub);
            font-size: var(--spf-text-xs, 11px);
            font-weight: 500;
            cursor: pointer;
            gap: 4px;
            flex: 1;
            height: 100%;
            transition: color 0.2s ease;
        }
        .nav-tab svg {
            width: 22px;
            height: 22px;
            fill: currentColor;
        }
        .nav-tab.active {
            color: var(--spf-text-main);
        }
    }

    /* ================= INLINE (inside a dashboard card) =================
       The host fills the card's slot and, through contain: layout, is the box
       every position: fixed layer inside is placed against; paint clips them
       to it and keeps the app's z-indexes below Home Assistant's dialogs.
       Wide layout only (the card shows its launch tile on narrow screens). */
    :host([inline]) {
        position: relative;
        width: 100%; height: 100%;
        z-index: 0;
        contain: layout paint;
        border-radius: inherit;
    }
    .browser-wrapper.inline {
        position: absolute;
        top: 0; left: 0;
        width: 100%; height: 100%;
        max-width: none; max-height: none;
        transform: none;
        opacity: 1; pointer-events: auto;
        border-radius: 0;
        box-shadow: none;
        transition: none;
    }

    /* --- Page & Transitions --- */

    .page-container { position: relative; flex: 1; overflow: hidden; background: var(--spf-bg); box-sizing: border-box; }
    .page {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        overflow-y: auto; overflow-x: hidden;
        background: var(--spf-bg);
        transition: transform 0.3s ease, opacity 0.3s ease;
        padding-top: calc(64px + var(--spf-safe-top)); box-sizing: border-box;
        
        /* GPU Acceleration Hints */
        will-change: transform, opacity;
        backface-visibility: hidden;
        transform: translateZ(0); 
    }
    .page.has-hero { padding-top: 0 !important; }
    /* Mobile search/library own their own top bar (no app header), so drop the page inset. */
    @media (max-width: 768px) {
        .page.search-page { padding-top: 0 !important; }
        /* Home's header is shrunk to just the collapse arrow + avatar, so its
           content clears a much smaller bar (matches the header rule). */
        .page.home-page { padding-top: calc(52px + var(--spf-safe-top)) !important; }
    }
    .page-hidden { display: none; }
    
    .slide-in-right { animation: slideInRight 0.3s forwards; }
    .slide-out-left { animation: slideOutLeft 0.3s forwards; }
    .slide-in-left { animation: slideInLeft 0.3s forwards; }
    .slide-out-right { animation: slideOutRight 0.3s forwards; }
    .fade-in { animation: fadeIn 0.3s forwards; }

    @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
    @keyframes slideOutLeft { from { transform: translateX(0); } to { transform: translateX(-30%); opacity: 0; } }
    @keyframes slideInLeft { from { transform: translateX(-30%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOutRight { from { transform: translateX(0); } to { transform: translateX(100%); } }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

    .browser-wrapper.is-dragging .page-container,
    .browser-wrapper.is-dragging .queue-panel {
        transition: none !important;
    }
`;var Ne=class extends EventTarget{constructor(t,e){super(),this.container=t,this.config=e||{},this.history=[],this.currentPageId=null,this.pageCache=new Map,this._editingPages=new WeakSet,this.maxCacheSize=this.config.browser?.cache_size||10,this.hass=null,this.api=null,this.pinned=null}updateDependencies({hass:t,api:e,config:i,pinned:s}){if(t){this.hass=t;let n=this.pageCache.get(this.currentPageId);n&&(n.hass=t)}e&&(this.api=e,this.pageCache.forEach(n=>n.api=e)),i&&(this.config=i,this.maxCacheSize=this.config.browser?.cache_size||10,this.pageCache.forEach(n=>n.config=i)),s&&(this.pinned=s,this.pageCache.forEach(n=>n.pinned=s))}navigateTo(t,e=null,i="forward"){if(!this.container)return;i==="forward"&&this.currentPageId&&this.currentPageId!==t&&this.history.push(this.currentPageId);let s=this.pageCache.get(t);s?(this.pageCache.delete(t),this.pageCache.set(t,s),this.hass&&(s.hass=this.hass),s.requestUpdate&&s.requestUpdate(),t==="search"?e?.query&&typeof s.search=="function"&&s.search(e.query):(t.startsWith("artist:")||t.startsWith("album:")||t.startsWith("playlist:"))&&e&&s.data!==e&&(s.data=e)):(s=this._createPage(t,e),this._addToCache(t,s));let n=this.currentPageId,a=this.pageCache.get(n),o=this.config?.appearance?.animations?.page_transition||"fade";this._executeTransition(s,a,o,i),this.currentPageId=t,this.dispatchEvent(new CustomEvent("route-changed",{detail:{pageId:t,data:e,direction:i,isHeroPage:this.isHeroPage(t)}}))}goBack(){if(this.history.length===0)return;let t=this.history.pop();this.navigateTo(t,null,"back")}resetToHome(){this.currentPageId!=="home"&&(this.history=[],this.navigateTo("home",null,"back"))}clearCache(){this.pageCache.forEach(t=>{t.parentNode&&t.parentNode.removeChild(t)}),this.pageCache.clear(),this.history=[],this.currentPageId=null}dropPage(t){let e=this.pageCache.get(t);e&&e.parentNode&&e.parentNode.removeChild(e),this.pageCache.delete(t),this.history=this.history.filter(i=>i!==t)}_addToCache(t,e){if(!this.pageCache.has(t)&&(this.pageCache.set(t,e),this.pageCache.size>this.maxCacheSize)){let i=this.pageCache.keys().next().value;if(i==="home"&&this.pageCache.size>1){let n=Array.from(this.pageCache.keys())[1];n&&(i=n)}let s=this.pageCache.get(i);s&&s.parentNode&&s.parentNode.removeChild(s),this.pageCache.delete(i)}}_createPage(t,e){if(t==="home"){let s=document.createElement("spotifyx-home");return s.classList.add("page","home-page"),this._injectProps(s),s.addEventListener("navigate",n=>this.navigateTo(n.detail.pageId,n.detail.data)),s}else if(t==="search"){let s=document.createElement("spotifyx-search");return s.classList.add("page","search-page"),this._injectProps(s),e&&e.query&&s.search(e.query),s.addEventListener("navigate",n=>this.navigateTo(n.detail.pageId,n.detail.data)),s.addEventListener("back",()=>this.goBack()),s}else if(t==="library"){let s=document.createElement("spotifyx-library");return s.classList.add("page","search-page"),this._injectProps(s),s.addEventListener("navigate",n=>this.navigateTo(n.detail.pageId,n.detail.data)),s}else if(t){let s=document.createElement("spotifyx-context-view");return s.classList.add("page","has-hero"),this._injectProps(s),s.pageId=t,s.data=e,s.addEventListener("header-scroll",n=>{this.pageCache.get(this.currentPageId)===s&&this.dispatchEvent(new CustomEvent("header-scroll",{detail:n.detail}))}),s.addEventListener("edit-session-changed",n=>{let a=!!n.detail?.active;a?this._editingPages.add(s):this._editingPages.delete(s),this.dispatchEvent(new CustomEvent("edit-session-changed",{detail:{pageId:s.pageId,active:a}}))}),s.addEventListener("navigate",n=>this.navigateTo(n.detail.pageId,n.detail.data)),s.addEventListener("back",()=>this.goBack()),s}let i=document.createElement("div");return i.classList.add("page"),i.innerHTML="Page not found",i}_injectProps(t){t.hass=this.hass,t.api=this.api,t.config=this.config,t.pinned=this.pinned}_executeTransition(t,e,i,s){if(this.container){if(e===t&&(e=null),i==="none"){t&&t.classList.remove("page-hidden"),e&&e!==t&&e.classList.add("page-hidden"),this.container.contains(t)||this.container.appendChild(t);return}t.classList.remove("page-hidden"),t.classList.remove("slide-in-right","slide-out-left","slide-in-left","slide-out-right","fade-in"),e&&e.classList.remove("slide-in-right","slide-out-left","slide-in-left","slide-out-right","fade-in"),i==="slide"?s==="forward"?e?(t.classList.add("slide-in-right"),e.classList.add("slide-out-left")):t.classList.add("fade-in"):s==="back"?(t.classList.add("slide-in-left"),e&&e.classList.add("slide-out-right")):t.classList.add("fade-in"):i==="fade"&&t.classList.add("fade-in"),this.container.contains(t)||this.container.appendChild(t),e&&e!==t&&setTimeout(()=>{e.classList.remove("slide-out-left","slide-out-right"),e.classList.add("page-hidden")},300)}}isEditing(t=this.currentPageId){let e=this.pageCache.get(t);return!!e&&this._editingPages.has(e)}isHeroPage(t){return t?t==="likedsongs"||t.startsWith("artist:")||t.startsWith("album:")||t.startsWith("playlist:"):!1}};var Rr=m`
    /* The two blocks below came over from sharedStyles and still come first,
       in their old order. The phone overrides are !important, so they win
       over the base rules further down (and over the avatar rule's
       padding-top at the bottom) wherever they sit. */
    @media (max-width: 768px) {
        .search-container.active { width: auto !important; flex: 1; margin-right: 8px; }
        .header { padding: var(--spf-safe-top, 0px) 12px 0 12px !important; }
        .header-left, .header-right { gap: 8px !important; }
    }

    /* --- Dropdown Menu --- */
    .dropdown-menu {
        position: absolute; top: calc(60px + var(--spf-safe-top)); right: 60px;
        background: var(--spf-bg-card-hover); border-radius: 8px;
        width: 180px; box-shadow: 0 8px 24px rgba(var(--spf-shadow-rgb), 0.5);
        display: none; flex-direction: column; z-index: 30;
    }
    .dropdown-menu.visible { display: flex; }

    .menu-item { padding: 12px 16px; cursor: pointer; font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-main); transition: background 0.2s; }
    @media (hover: hover) { .menu-item:hover { background: var(--spf-hover); } }
    .menu-item:active { background: var(--spf-active); }
    .menu-item:first-child { border-radius: 8px 8px 0 0; }
    .menu-item:last-child { border-radius: 0 0 8px 8px; }

    :host {
        display: block;
        position: absolute;
        top: 0; left: 0; width: 100%;
        height: calc(64px + var(--spf-safe-top, 0px)); /* Grows for Dynamic Island */
        z-index: 100002;
        pointer-events: none; /* Allow clicks through empty areas, but children have pointer-events: auto via .header */
    }
    
    /* --- Header --- */
    .header {
        position: absolute; top: 0; left: 0; right: 0;
        height: calc(64px + var(--spf-safe-top, 0px));
        padding-top: var(--spf-safe-top, 0px); /* Push content below Dynamic Island */
        display: flex; justify-content: space-between; align-items: center;
        padding-left: 24px; padding-right: 24px; padding-bottom: 0;
        background: rgba(var(--spf-bg-rgb), 1);
        border-bottom: none !important; /* Force removal */
        z-index: 110; 
        box-sizing: border-box;
        
        /* Smooth transition for background/opacity changes */
        transition: background-color 0.3s ease, border-bottom 0.3s ease, backdrop-filter 0.3s ease;
        
        pointer-events: auto;
    }

    .header.transparent {
        background: rgba(var(--spf-bg-rgb), var(--header-alpha, 0));
        box-shadow: none;
        /* Ensure transition applies here too */
        transition: background-color 0.3s ease, border-bottom 0.3s ease, backdrop-filter 0.3s ease;
    }
    /* Blur only once the header actually has alpha. A resting blur(0px) is
       still an ACTIVE backdrop-filter — iOS WebKit then leaves the content
       region behind the header unpainted (black strip eating the hero
       gradient AND its text). The .blurred class is toggled by the component
       when scrollAlpha > 0. */
    .header.transparent.blurred {
        backdrop-filter: blur(calc(var(--header-alpha, 0) * 20px));
        -webkit-backdrop-filter: blur(calc(var(--header-alpha, 0) * 20px));
    }
    
    .header-center-title {
        position: absolute; left: 50%; transform: translateX(-50%);
        font-weight: 700; font-size: var(--spf-text-lg, 17px); color: var(--spf-text-main);
        opacity: 0; transition: opacity 0.2s ease;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
        max-width: 40%; pointer-events: none; z-index: 120; 
    }

    .header-left, .header-right { display: flex; align-items: center; gap: 16px; }
    .spotifyx-logo { width: 32px; height: 32px; fill: var(--spf-text-main); }

    /* Account avatar (home only): sits right of the logo / collapse arrow */
    .header-avatar {
        width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0;
        background-size: cover; background-position: center;
        background-color: var(--spf-bg-card-hover);
        border: none; padding: 0; cursor: default;
        display: flex; align-items: center; justify-content: center;
        color: rgba(var(--spf-ink-rgb), 0.85);
        transition: transform 0.1s ease, box-shadow 0.2s ease;
    }
    .header-avatar.switchable { cursor: pointer; }
    .header-avatar svg { width: 20px; height: 20px; pointer-events: none; }
    @media (hover: hover) { .header-avatar.switchable:hover { box-shadow: 0 0 0 2px var(--spf-brand); } }
    .header-avatar.switchable:active { transform: scale(0.92); }
    
    .nav-btn {
        background: var(--spf-btn-bg); border: none; color: var(--spf-text-main);
        width: 32px; height: 32px; border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: background 0.2s; flex-shrink: 0;
    }
    @media (hover: hover) { .nav-btn:hover { background: var(--spf-hover); } }
    .nav-btn:active { background: var(--spf-active); }
    .nav-btn svg { pointer-events: none; } 
    
    /* --- Search Box --- */
    .search-container {
        display: flex; align-items: center; justify-content: center; 
        background: var(--spf-btn-bg); 
        border-radius: 50%; width: 40px; height: 40px;
        padding: 0; overflow: hidden;
        transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    }
    @media (hover: hover) { .search-container:not(.active):hover { background: var(--spf-hover); } }
    
    .search-container.active {
        width: 240px; background: var(--spf-inverse-bg); border-radius: 20px;
        padding: 0 8px; justify-content: flex-start; 
    }
    .search-icon-btn {
        width: 40px; height: 40px; 
        background: none; border: none; color: var(--spf-text-main);
        cursor: pointer; padding: 0; margin: 0;
        display: flex; align-items: center; justify-content: center;
        flex-shrink: 0; position: relative; z-index: 2; 
    }
    .search-icon-btn svg { transform: translate(1px, 1px); }
    .search-container.active .search-icon-btn { color: var(--spf-on-inverse); width: 32px; }

    .search-input {
        background: transparent !important; border: none; outline: none;
        color: var(--spf-on-inverse); font-size: var(--spf-text-base, 13.5px); opacity: 0; width: 0; min-width: 0; 
        padding: 0; margin: 0; pointer-events: none; position: relative; z-index: 1; 
        transition: opacity 0.2s, width 0.3s ease; line-height: 40px; 
    }
    .search-container.active .search-input {
        opacity: 1; width: 100%; margin-left: 4px; pointer-events: auto;
    }

    /* Mobile home: the header only carries the collapse arrow + avatar, so shrink
       it and top-align its contents. This lets the page content (Pinned) start
       much higher instead of clearing a 64px bar full of empty space. */
    @media (max-width: 768px) {
        :host([avatarvisible]) { height: calc(48px + var(--spf-safe-top, 0px)); }
        :host([avatarvisible]) .header {
            height: calc(48px + var(--spf-safe-top, 0px));
            align-items: flex-start;
            padding-top: calc(var(--spf-safe-top, 0px) + 4px);
        }
    }
`;var Or="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z",pa="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01",Qi="M8 5v14l11-7z",qr="M6 19h4V5H6v14zm8-14v14h4V5h-4z";function Ue(r){return r?c`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="none"><path d="${Or}"/></svg>`:c`<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="${Or}"/></svg>`}var ua="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7zm-1-5C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z",fa="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z";function at(r,t=18){let e=r?fa:ua;return t==null?c`<svg viewBox="0 0 24 24" fill="currentColor"><path d="${e}"/></svg>`:c`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="currentColor"><path d="${e}"/></svg>`}var ne=c`<svg viewBox="0 0 24 24"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>`;function ae(r){return r?.explicit?c`<span class="explicit-badge" title="Explicit" aria-label="Explicit" style="display: inline-flex; align-items: center; justify-content: center; width: 14px; height: 14px; margin-right: 6px; border-radius: 2px; background: var(--spf-text-sub); color: var(--spf-bg); font-size: 9px; font-weight: 700; line-height: 1; vertical-align: -2px; flex-shrink: 0;">E</span>`:""}var Hr=c`<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="${pa}"/></svg>`,M=c`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/><circle cx="5" cy="12" r="2"/></svg>`;function V(r=null){return r?c`<svg height="${r}" width="${r}" viewBox="0 0 24 24" fill="currentColor"><path d="${Qi}"/></svg>`:c`<svg viewBox="0 0 24 24" fill="currentColor"><path d="${Qi}"/></svg>`}function Fe(r=28){return c`<svg height="${r}" width="${r}" viewBox="0 0 24 24" fill="currentColor"><path d="${qr}"/></svg>`}function W(r=18){return c`<svg width="${r}" height="${r}" viewBox="0 0 24 24" fill="var(--spf-brand)"><rect x="4" y="10" width="3" height="10"><animate attributeName="height" values="5;10;3;10;5" dur="1s" repeatCount="indefinite" /><animate attributeName="y" values="14;9;16;9;14" dur="1s" repeatCount="indefinite" /></rect><rect x="10" y="5" width="3" height="15"><animate attributeName="height" values="10;15;5;15;10" dur="1s" repeatCount="indefinite" /><animate attributeName="y" values="9;4;14;4;9" dur="1s" repeatCount="indefinite" /></rect><rect x="16" y="8" width="3" height="12"><animate attributeName="height" values="8;12;4;12;8" dur="1s" repeatCount="indefinite" /><animate attributeName="y" values="11;7;15;7;11" dur="1s" repeatCount="indefinite" /></rect></svg>`}var Vr=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></svg>`,Nr=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M7 11v2h10v-2H7zm5-9C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/></svg>`,Ur=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M20 9H4v2h16V9zM4 15h16v-2H4v2z"/></svg>`,Fr=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M3 7h18v2H3V7zm0 4h18v2H3v-2zm0 4h18v2H3v-2z"/></svg>`,Pt=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/></svg>`,je=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>`,zr="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z",jr="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z",ga="M6 6h2v12H6zm3.5 6l8.5 6V6z",ma="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z",va="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z";function oe(r,t){return t?c`<svg viewBox="0 0 24 24"><path fill="currentColor" d="${r}"/></svg>`:c`<svg viewBox="0 0 24 24"><path d="${r}"/></svg>`}function ot(r,t=!1){return oe(r?qr:Qi,t)}function Ge(r=!1){return oe(jr,r)}var Yi=c`<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="${jr}"/></svg>`;function Qe(r=!1){return oe(ga,r)}function Ye(r=!1){return oe(ma,r)}function Wi(r=!1){return oe(va,r)}function It(r=null){return r?c`<svg width="${r}" height="${r}" viewBox="0 0 24 24" fill="currentColor"><path d="${zr}"/></svg>`:c`<svg viewBox="0 0 24 24"><path d="${zr}"/></svg>`}var lt=c`<svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>`;function ct(r){return c`<svg width="${r}" height="${r}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>`}var We=c`<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4v14m0 0l-3-3m3 3l3-3M17 20V6m0 0l-3 3m3-3l3 3"/></svg>`,Ke=c`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="2.5"/><circle cx="12" cy="6.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="14.5" r="3.2"/></svg>`,Xe=c`<svg viewBox="0 0 24 24"><rect x="3" y="10" width="4" height="11" rx="1"/><rect x="10" y="5" width="4" height="16" rx="1"/><rect x="17" y="13" width="4" height="8" rx="1"/></svg>`,_t=c`<svg viewBox="0 0 24 24"><path d="M1 18v3h3c0-1.66-1.34-3-3-3zm0-4v2c2.76 0 5 2.24 5 5h2c0-3.87-3.13-7-7-7zm0-4v2c4.97 0 9 4.03 9 9h2c0-6.08-4.93-11-11-11zm20-7H3c-1.1 0-2 .9-2 2v3h2V5h18v14h-7v2h7c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2z"/></svg>`,Je=c`<svg viewBox="0 0 24 24"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg>`,Br="M3 17v2h6v-2H3zM3 5v2h18V5H3zm0 6h12v-2H3v2z";function Et(r=null){return r?c`<svg width="${r}" height="${r}" viewBox="0 0 24 24"><path d="${Br}"/></svg>`:c`<svg viewBox="0 0 24 24"><path d="${Br}"/></svg>`}var ba=c`<svg viewBox="0 0 24 24"><path d="M21 4H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-2 14H5V6h14v12z"/></svg>`;function Mt(r){let t=(r||"").toLowerCase();return t==="computer"?c`<svg viewBox="0 0 24 24"><path d="M20 18c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2H0v2h24v-2h-4zM4 6h16v10H4V6z"/></svg>`:t==="smartphone"||t==="phone"?c`<svg viewBox="0 0 24 24"><path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14z"/></svg>`:t==="tablet"?ba:t==="tv"?c`<svg viewBox="0 0 24 24"><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/></svg>`:c`<svg viewBox="0 0 24 24"><path d="M17 2H7c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-5 2.5a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM12 19a4 4 0 110-8 4 4 0 010 8zm0-2a2 2 0 100-4 2 2 0 000 4z"/></svg>`}var Ki=class extends _{static get properties(){return{backButtonVisible:{type:Boolean},centerTitle:{type:String},titleOpacity:{type:Number},searchVisible:{type:Boolean},menuVisible:{type:Boolean},transparent:{type:Boolean},scrollAlpha:{type:Number},searchQuery:{type:String},closable:{type:Boolean},minimal:{type:Boolean},avatarVisible:{type:Boolean,reflect:!0},avatarUrl:{type:String},avatarSwitchable:{type:Boolean}}}static get styles(){return[$,Rr]}constructor(){super(),this.backButtonVisible=!1,this.centerTitle="",this.searchVisible=!1,this.menuVisible=!1,this.transparent=!1,this.searchQuery="",this.minimal=!1,this.closable=!0,this.avatarVisible=!1,this.avatarUrl="",this.avatarSwitchable=!1,this._boundHandleWindowClick=this._handleWindowClick.bind(this)}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this._boundHandleWindowClick)}disconnectedCallback(){super.disconnectedCallback(),window.removeEventListener("click",this._boundHandleWindowClick)}updated(t){if(t.has("searchVisible")&&this.searchVisible){let e=this.shadowRoot.getElementById("search-input");e&&(e.value=this.searchQuery||"",this._focusOnNextOpen&&(this._focusOnNextOpen=!1,setTimeout(()=>e.focus(),300)))}}focusOnOpen(){this._focusOnNextOpen=!0}_handleWindowClick(t){this.menuVisible&&(t.composedPath().includes(this)||this.dispatchEvent(new CustomEvent("close-menu")))}render(){return c`
            <div
                class="header ${this.transparent?"transparent":""} ${this.transparent&&this.scrollAlpha>.01?"blurred":""}"
                style="--header-alpha: ${this.transparent?this.scrollAlpha:1};"
            >
                <div class="header-left">
                    <button
                        class="nav-btn"
                        id="back-btn"
                        style="display: ${this.backButtonVisible?"flex":"none"}"
                        @pointerdown=${t=>t.stopPropagation()}
                        @click=${()=>this.dispatchEvent(new CustomEvent("back-click"))}
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6" /></svg>
                    </button>
                    ${this.minimal&&!this.backButtonVisible?c`
                    <button
                        class="nav-btn"
                        id="collapse-btn"
                        @pointerdown=${t=>t.stopPropagation()}
                        @click=${()=>this.dispatchEvent(new CustomEvent("collapse-click"))}
                    >
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6 6-6" /></svg>
                    </button>
                    `:""}
                    ${!this.minimal&&!this.backButtonVisible?c`
                    <svg
                        class="spotifyx-logo"
                        viewBox="0 0 168 168"
                        @click=${()=>this.dispatchEvent(new CustomEvent("logo-click"))}
                    >
                        <path d="M83.996.277C37.747.277.253 37.77.253 84.019c0 46.251 37.494 83.741 83.743 83.741 46.254 0 83.744-37.49 83.744-83.741 0-46.246-37.49-83.738-83.745-83.738zM121.49 121.36a4.789 4.789 0 0 1-6.574 1.574c-18.01-11.005-40.69-13.473-67.41-7.36a4.784 4.784 0 0 1-5.78-3.585 4.789 4.789 0 0 1 3.584-5.784c29.175-6.663 54.287-3.889 74.611 8.582a4.785 4.785 0 0 1 1.568 6.573zm9.457-21.207a5.996 5.996 0 0 1-8.22 1.991c-20.59-12.656-51.975-16.316-76.28-8.84a5.995 5.995 0 0 1-7.508-3.968 5.993 5.993 0 0 1 3.967-7.508c27.62-8.49 62.293-4.407 86.048 10.103a5.996 5.996 0 0 1 1.992 8.222zm1.102-22.266c-24.66-14.64-65.388-15.997-88.933-8.845a7.186 7.186 0 0 1-9.004-4.756 7.191 7.191 0 0 1 4.754-9.003c27.094-8.22 72.132-6.655 100.82 10.385a7.195 7.195 0 0 1 2.365 9.855 7.192 7.192 0 0 1-9.855 2.364h-.147z"/>
                    </svg>
                    `:""}
                    ${this.avatarVisible?c`
                    <button
                        class="header-avatar ${this.avatarSwitchable?"switchable":""}"
                        style=${this.avatarUrl?`background-image: url('${this.avatarUrl}')`:""}
                        aria-label=${this.avatarSwitchable?"Switch account":"Account"}
                        @pointerdown=${t=>t.stopPropagation()}
                        @click=${()=>this.dispatchEvent(new CustomEvent("avatar-click"))}
                    >
                        ${this.avatarUrl?"":je}
                    </button>
                    `:""}
                </div>

                <div class="header-center-title" style="opacity: ${this.titleOpacity||0}">
                    ${this.centerTitle}
                </div>

                ${this.minimal?"":c`
                <div class="header-center" style="display: ${this.searchVisible?"flex":"none"}"></div>
                <div class="header-right">
                    <div class="search-container ${this.searchVisible?"active":""}" id="search-container">
                        <button
                            class="search-icon-btn"
                            id="search-toggle"
                            @click=${()=>this.dispatchEvent(new CustomEvent("search-toggle-click"))}
                        >
                            ${ct(20)}
                        </button>
                        <input
                            type="text"
                            class="search-input"
                            id="search-input"
                            placeholder="Search..."
                            @input=${t=>this.dispatchEvent(new CustomEvent("search-input",{detail:t.target.value}))}
                            @keydown=${t=>{t.key==="Enter"&&t.target.blur(),this.dispatchEvent(new CustomEvent("search-keydown",{detail:{key:t.key,value:t.target.value}}))}}
                        >
                    </div>
                    
                    <button 
                        class="nav-btn" 
                        id="queue-btn" 
                        aria-label="Now playing and queue"
                        title="Now playing and queue"
                        style="margin-left: 4px;"
                        @click=${()=>this.dispatchEvent(new CustomEvent("queue-click"))}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"></line><line x1="8" y1="12" x2="21" y2="12"></line><line x1="8" y1="18" x2="21" y2="18"></line><line x1="3" y1="6" x2="3.01" y2="6"></line><line x1="3" y1="12" x2="3.01" y2="12"></line><line x1="3" y1="18" x2="3.01" y2="18"></line></svg>
                    </button>

                    <button 
                        class="nav-btn" 
                        id="menu-btn" 
                        style="margin-left:4px;"
                        @click=${()=>this.dispatchEvent(new CustomEvent("menu-click"))}
                    >
                        ${M}
                    </button>
                    ${this.closable?c`
                    <button 
                        class="nav-btn" 
                        id="close-btn"
                        @click=${()=>this.dispatchEvent(new CustomEvent("close-click"))}
                    >
                        <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                    </button>
                    `:""}
                    
                    <div class="dropdown-menu ${this.menuVisible?"visible":""}" id="dropdown-menu">
                        <div class="menu-item" @click=${()=>this.dispatchEvent(new CustomEvent("menu-item-click",{detail:"menu-library"}))}>Your Library</div>
                        <div class="menu-item" @click=${()=>this.dispatchEvent(new CustomEvent("menu-item-click",{detail:"menu-device"}))}>Device Playback</div>
                        <div class="menu-item" @click=${()=>this.dispatchEvent(new CustomEvent("menu-item-click",{detail:"menu-accounts"}))}>Switch Accounts</div>
                        <div class="menu-item" @click=${()=>this.dispatchEvent(new CustomEvent("menu-item-click",{detail:"menu-refresh"}))}>Refresh Data</div>
                    </div>
                </div>
                `}
            </div>
        `}};customElements.define("spotifyx-header",Ki);var Gr=m`
    :host {
        display: block;
        position: absolute; 
        top: 63px; /* Overlap by 1px to ensure flush visual join */
        right: 0;
        left: auto;
        /* Force height calculation to avoid bottom:0 ambiguity */
        height: calc(100% - 63px);
        width: 350px;
        z-index: 100001;
        transform: translateX(100%);
        transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        pointer-events: none;
        box-sizing: border-box; 
    }
    
    :host * { box-sizing: border-box; } 

    :host([visible]) {
        transform: translateX(0);
        pointer-events: auto;
    }

    .queue-panel {
        position: relative !important;
        top: 0 !important;
        left: 0 !important;
        height: 100% !important;
        width: 100%;
        background: var(--spf-bg); 
        display: flex !important; 
        flex-direction: column !important;
        overflow: hidden; 
    }

    @media (max-width: 768px) {
        :host {
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            transform: translate3d(0, 100%, 0);
        }
        :host([visible]) {
            transform: translate3d(0, 0, 0);
        }
        .queue-panel {
            border-left: none;
        }
    }

    .queue-header-wrapper {
        flex-shrink: 0;
        background: var(--spf-bg);
        border-bottom: 1px solid var(--spf-border-subtle);
        z-index: 5; 
        position: relative;
        box-shadow: 0 4px 12px rgba(var(--spf-shadow-rgb), 0.4); 
        padding: 0 !important; 
        overflow: visible;
    }
`;var q=class{constructor(t,{getController:e=()=>t.playerController,isActive:i=()=>!0,onChange:s=null}={}){this.host=t,this._getController=e,this._isActive=i,this._onChange=s,this._controller=null,this._handle=n=>{this._onChange&&this._onChange(n.detail),this._isActive()&&this.host.requestUpdate()},t.addController(this)}get state(){return this._controller?.state||null}get controller(){return this._controller}hostConnected(){this._sync()}hostUpdated(){this._sync()}hostDisconnected(){this._subscribe(null)}_sync(){let t=this._getController()||null;t!==this._controller&&(this._subscribe(t),t&&this.host.requestUpdate())}_subscribe(t){this._controller&&this._controller.removeEventListener("state-changed",this._handle),this._controller=t,t&&t.addEventListener("state-changed",this._handle)}};var Lt=class{constructor(t,{interval:e=1e3,isActive:i=()=>!0,renderProgress:s=null,watch:n=[]}={}){this.host=t,this.interval=e,this.isActive=i,this.renderProgress=s,this.watch=n,this._timer=null,this._holdUntil=0,this._subscribed=null,this._onStateChanged=this._onStateChanged.bind(this),t.addController(this)}hostConnected(){this._subscribe(),this._syncTicker()}hostUpdated(){this._subscribe(),this._syncTicker()}hostDisconnected(){this._stopTicker(),this._unsubscribe()}get player(){return this.host.playerController||null}get state(){return this.player?.state||{}}get track(){return this.state.track||null}get isPlaying(){return!!this.state.isPlaying}get isShuffle(){return!!this.state.isShuffle}get isLiked(){return!!this.state.isLiked}get repeat(){return this.state.repeat||"off"}get contextName(){return this.state.contextName||null}get contextUri(){return this.state.contextUri||null}get deviceId(){return this.state.deviceId||null}get deviceName(){return this.state.activeDevice||null}get artistLine(){return this.track?.artists?.map(t=>t.name).join(", ")||""}artUrl(t=0){return k(this.track?.album?.images,t)}position(){let t=this.player,e=t?.playbackStateObj?.()||t?.hass?.states?.[t?.config?.entity]||null;return qe(e,this.track)}tick(){if(!this.renderProgress||!this.isActive())return;let t=!!this._holdUntil&&Date.now()<this._holdUntil;this.renderProgress(t?{position:0,duration:0,held:!0}:{...this.position(),held:!1})}holdProgress(t=2500){this._holdUntil=Date.now()+t,this.tick()}_syncTicker(){let t=!!this.isActive();t&&!this._timer?(this._timer=setInterval(()=>this.tick(),this.interval),this.tick()):!t&&this._timer&&this._stopTicker()}_stopTicker(){this._timer&&(clearInterval(this._timer),this._timer=null)}_subscribe(){if(!this.watch.length||this._subscribed===this.player)return;this._unsubscribe();let t=this.player;t?.addEventListener&&(t.addEventListener("state-changed",this._onStateChanged),this._subscribed=t,this._watched=this._pick(t.state))}_unsubscribe(){this._subscribed?.removeEventListener?.("state-changed",this._onStateChanged),this._subscribed=null}_pick(t){return this.watch.map(e=>t?.[e])}_onStateChanged(t){let e=this._pick(t.detail),i=e.some((s,n)=>s!==this._watched?.[n]);this._watched=e,i&&this.isActive()&&this.host.requestUpdate()}playPause(){return this.player?.pause()}next(){if(this.player)return this.holdProgress(),this.player.skipNext()}prev(t={allowRestart:!0}){if(this.player)return this.holdProgress(),this.player.skipPrev(t)}toggleShuffle(){return this.player?.toggleShuffle()}toggleLike(){return this.player?.toggleLike()}cycleRepeat(){return this.player?.cycleRepeat()}seekRatio(t){let e=this.host.api||this.player?.api;if(!e)return null;let{duration:i}=this.position();if(!i)return null;let s=Math.max(0,Math.min(1,t));return e.seek&&e.seek(s*i),s}};var Dt=class{constructor(t,{send:e,getConfig:i=()=>null,throttleMs:s=200,holdMs:n=3e3}={}){this.host=t,this._send=e,this._getConfig=i,this.throttleMs=s,this.holdMs=n,this._held=null,this._holdTimer=null,this._lastSendAt=-1/0,this._lastSent=null,this._pending=null,this._trailingTimer=null,t.addController?.(this)}get rateControl(){return this._getConfig()?.rate_control!==!1}get optimistic(){return this._getConfig()?.optimistic!==!1}get holding(){return this._held!==null}displayed(t){return this._held!==null&&this.optimistic?this._held:Number(t)||0}input(t){let e=Number(t);if(this._hold(e),!this.rateControl){this._sendNow(e);return}let i=Date.now();if(this._trailingTimer===null&&i-this._lastSendAt>=this.throttleMs){this._sendNow(e);return}if(this._pending=e,this._trailingTimer===null){let s=Math.max(0,this.throttleMs-(i-this._lastSendAt));this._trailingTimer=setTimeout(()=>this._flush(),s)}}commit(t){let e=Number(t);this._hold(e);let i=this._trailingTimer!==null;this._clearTrailing(),(i||this._lastSent!==e)&&this._sendNow(e)}hostDisconnected(){this._trailingTimer!==null&&this._flush(),this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=null,this._held=null}_hold(t){this.optimistic&&(this._held=t,this._holdTimer&&clearTimeout(this._holdTimer),this._holdTimer=setTimeout(()=>{this._holdTimer=null,this._held=null,this.host.requestUpdate()},this.holdMs),this.host.requestUpdate())}_flush(){let t=this._pending;this._clearTrailing(),t!==null&&this._sendNow(t)}_clearTrailing(){this._trailingTimer!==null&&clearTimeout(this._trailingTimer),this._trailingTimer=null,this._pending=null}_sendNow(t){this._lastSendAt=Date.now(),this._lastSent=t,this._send?.(t)}};var Xi=class extends _{static get properties(){return{value:{type:Number},min:{type:Number},max:{type:Number},step:{type:Number},disabled:{type:Boolean,reflect:!0}}}static get styles(){return m`
            :host {
                display: block;
                width: 100%;
                height: 100%;
                position: relative;
                cursor: pointer;
                user-select: none;
                touch-action: none; 
            }

            .slider-container {
                position: relative;
                width: 100%;
                height: 100%;
                border-radius: 12px; /* Inherit or force? Let's assume container handles outer radius, but slider needs to fill */
                overflow: hidden;
            }

            /* The 'Track' background is assumed to be the container background provided by parent, 
               but we can add a subtle internal track if needed. 
               For now, we rely on the parent wrapper for the main 'card' background 
               or we make this component FULLY handle the visual.
               
               Plan says: "Encapsulate the 'Tile Card' styles (track, fill, marker)".
            */
            
            /* Disable transition during drag to prevent jank */
            .slider-container.dragging .slider-fill {
                transition: none;
            }

            .slider-track {
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                background: transparent; /* Parent sets the inactive color */
            }

            .slider-fill {
                position: absolute;
                top: 0; left: 0;
                height: 100%;
                background: var(--spf-brand);
                opacity: 0.9;
                transition: width 0.1s linear;
                /* Add a marker at the end */
            }

            .slider-marker {
                position: absolute;
                top: 50%;
                right: 6px; /* Offset from end of fill */
                transform: translateY(-50%);
                width: 4px;
                height: 20px;
                background: rgba(var(--spf-scrim-rgb), 0.5);
                border-radius: 2px;
                pointer-events: none;
            }

            :host([disabled]) {
                cursor: default;
            }

            :host([disabled]) .slider-fill {
                opacity: 0.35;
            }

            :host([disabled]) .native-input {
                cursor: default;
                pointer-events: none;
            }

            /* Native input overlay for accessibility and interaction */
            .native-input {
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                opacity: 0;
                margin: 0;
                padding: 0;
                cursor: pointer;
                z-index: 2;
            }
        `}constructor(){super(),this.value=0,this.min=0,this.max=100,this.step=1,this.disabled=!1,this._isDragging=!1}_handleInput(t){t.stopPropagation(),!this.disabled&&(this.value=Number(t.target.value),this.dispatchEvent(new CustomEvent("input",{detail:{value:this.value},bubbles:!0,composed:!0})))}_handleChange(t){t.stopPropagation(),!this.disabled&&(this.value=Number(t.target.value),this.dispatchEvent(new CustomEvent("change",{detail:{value:this.value},bubbles:!0,composed:!0})))}_handlePointerDown(){this.disabled||(this._isDragging=!0,this.requestUpdate())}_handlePointerUp(){this._isDragging=!1,this.requestUpdate()}render(){let t=this.max-this.min,e=t===0?0:(this.value-this.min)/t*100;return c`
            <div class="slider-container ${this._isDragging?"dragging":""}">
                <div class="slider-track"></div>
                <div class="slider-fill" style="width: ${e}%">
                    <div class="slider-marker"></div>
                </div>
                <input 
                    type="range" 
                    class="native-input"
                    .min=${this.min} 
                    .max=${this.max} 
                    .step=${this.step} 
                    .value=${this.value}
                    ?disabled=${this.disabled}
                    @input=${this._handleInput}
                    @change=${this._handleChange}
                    @pointerdown=${this._handlePointerDown}
                    @pointerup=${this._handlePointerUp}
                    @pointercancel=${this._handlePointerUp}
                >
            </div>
        `}};customElements.define("spotifyx-slider",Xi);var le=r=>r?.id||r?.Id||null,ce=class r{static LIVE_TTL_MS=1e4;constructor(t,e,i){this.hass=t,this.config=e||{},this.storageManager=i,this._storageKey="device_manager",this._now=()=>Date.now(),this._live=null,this._liveScan=null,this._scanSeq=0,this._volumeCapability=null,this._capabilityAsked=null,this._capabilityFetch=null,this._capabilityEpoch=0}updateHass(t){this.hass=t,this.storageManager&&this.storageManager.updateHass(t)}checkAvailability(){return!!this.storageManager}get storageEntityId(){return this.storageManager?.sensorEntity||null}_readData(){if(!this.checkAvailability())return{settings:{version:1},devices:[]};try{let t=this.storageManager.getData(this._storageKey);return t&&!Array.isArray(t)&&typeof t=="object"?{settings:t.settings||{version:1},devices:Array.isArray(t.devices)?t.devices:[]}:{settings:{version:1},devices:[]}}catch(t){return console.error("[DeviceManager] Load failed:",t),{settings:{version:1},devices:[]}}}async getDevices(){return this._readData().devices}async getSettings(){return this._readData().settings}async saveDevices(t){let e=this._readData();return await this._save({settings:e.settings,devices:t})}async updateSetting(t,e){let i=this._readData(),s={...i.settings,[t]:e,last_updated:Date.now()};return await this._save({settings:s,devices:i.devices})}displayName(t,e){return t&&this._readData().devices.find(s=>s.id===t)?.name||e}async fetchMergedDevices(t,e={},i={}){let s=this._volumeCapability?null:this._fetchVolumeCapabilities(t),n=await this.scanLiveDevices(t,i);return s?await s&&this._markAsked(n):await this._ensureVolumeCapabilities(t,n,e),await this.getMergedDevices(n,e,i)}scanLiveDevices(t,{refresh:e=!1}={}){let i=this._liveScan;if(i&&i.api===t&&(i.refresh||!e))return i.promise;let s=this._live;if(!e&&s&&s.api===t&&this._now()-s.at<r.LIVE_TTL_MS)return Promise.resolve([...s.devices]);let n={api:t,refresh:!!e,seq:++this._scanSeq,promise:null};return n.promise=(async()=>{try{let a=await t.fetchSpotifyPlus("get_spotify_connect_devices",{refresh:!!e}),o=it(a);return a!=null&&!(this._live?.api===t&&this._live.seq>n.seq)&&(this._live={api:t,devices:o,at:this._now(),seq:n.seq}),[...o]}finally{this._liveScan===n&&(this._liveScan=null)}})(),this._liveScan=n,n.promise}recentLiveDevices(t){let e=this._live;return!e||e.api!==t||this._now()-e.at>=r.LIVE_TTL_MS?[]:[...e.devices]}async _ensureVolumeCapabilities(t,e,i={}){let s=this._volumeCapability,n=l=>!!l&&!s?.has(l),a=i.sp_device_id||le(e.find(l=>l.is_active||l.IsActive));(!s||n(a)||e.some(l=>n(le(l))&&!this._capabilityAsked?.has(le(l))))&&await this._fetchVolumeCapabilities(t)&&this._markAsked(e)}_markAsked(t){this._volumeCapability&&(this._capabilityAsked||(this._capabilityAsked=new Set),t.forEach(e=>{let i=le(e);i&&this._capabilityAsked.add(i)}))}_fetchVolumeCapabilities(t){let e=this._capabilityFetch;if(e&&e.api===t)return e.promise;let i=this._capabilityEpoch,s={api:t,promise:null};return s.promise=(async()=>{try{let n=await t.fetchSpotifyPlus("get_player_devices",{},!0,!1);if(n==null||i!==this._capabilityEpoch)return!1;let a=this._volumeCapability||(this._volumeCapability=new Map);return yr(n).forEach(o=>{let l=le(o);l&&a.set(l,o.supports_volume!==!1)}),!0}catch(n){return Y("[DeviceManager] Volume capability refresh failed (non-fatal):",n),!1}finally{this._capabilityFetch===s&&(this._capabilityFetch=null)}})(),this._capabilityFetch=s,s.promise}getVolumeCapability(t){return!t||!this._volumeCapability||!this._volumeCapability.has(t)?null:this._volumeCapability.get(t)}clearVolumeCapabilities(){this._volumeCapability=null,this._capabilityAsked=null,this._capabilityFetch=null,this._capabilityEpoch++}async getMergedDevices(t=[],e={},i={}){let s=await this.getDevices(),n=await this.getSettings(),a=new Map,o=new Set;s.forEach(u=>{a.set(u.id,u),o.add(u.id)});let l=new Map,h=e.sp_device_id||null,d=e.sp_device_name||e.source||null,p=h,g=null;if(t.forEach(u=>{l.set(u.id||u.Id,u),(u.is_active||u.IsActive)&&!p&&(p=u.id||u.Id)}),!p&&d){let u=t.find(v=>(v.name||v.Name)===d);if(u&&(p=u.id||u.Id),!p){let v=s.find(x=>x.name===d);v&&(p=v.id)}}let f=[];if(s.forEach(u=>{let v=l.get(u.id),x=u.id===p;x&&(g=u),f.push({id:u.id,name:u.name,type:u.type,brand:ji(v)||u.brand||null,isActive:x,isSaved:!0,isOnline:!!v,is_default:u.is_default,is_backup:u.is_backup,visible:u.visible!==!1,supportsVolume:this.getVolumeCapability(u.id)})}),t.forEach(u=>{let v=st(u);if(!o.has(v.id)){let x=v.id===p;x&&(g=u),f.push({...v,isActive:x,isOnline:!0,visible:!0,supportsVolume:this.getVolumeCapability(v.id)})}}),n.hide_connect_devices&&!i.showHidden&&(f=f.filter(u=>u.isSaved===!0||u.isActive)),n.hide_offline_devices&&(f=f.filter(u=>u.isOnline===!0||u.isActive||u.isSaved===!1)),p){let u=f.findIndex(v=>v.id===p);if(u>0){let[v]=f.splice(u,1);v.isActive=!0,f.unshift(v)}else u===-1&&d&&f.unshift({id:p||"custom-active",name:d,type:"Speaker",isActive:!0,isSaved:!1,isOnline:!0,supportsVolume:this.getVolumeCapability(p)})}return f}async _save(t){if(!this.checkAvailability())return{success:!1};try{return await this.storageManager.saveData(this._storageKey,t)}catch(e){return console.error("[DeviceManager] Save failed:",e),{success:!1,error:e.message}}}};var Ze=m`
    ${F}
    :host { display: contents; }

    .title { font-size: var(--spf-text-2xl, 26px); font-weight: 900; margin: 0 0 18px; flex-shrink: 0; }

    .empty { text-align: center; color: var(--spf-text-sub); padding: 28px 0; font-size: var(--spf-text-base, 13.5px); }
`,ti=m`
    ${F}
    :host { display: contents; }

    .title {
        margin: 0;
        font-size: var(--spf-text-xl, 22px); font-weight: 900;
        color: var(--spf-text-main);
    }

    .empty {
        text-align: center; color: var(--spf-text-sub);
        padding: 28px 12px; font-size: var(--spf-text-base, 13.5px); line-height: 1.5;
    }
`;function _a(r){let t=[],e=!1,i=n=>{if(n.key!=="Escape"||n.isComposing||n.keyCode===229||n.defaultPrevented)return;let a=t[t.length-1];a&&a.close(n)!==!1&&n.preventDefault()},s=()=>{r&&(t.length&&!e?(r.addEventListener("keydown",i),e=!0):!t.length&&e&&(r.removeEventListener("keydown",i),e=!1))};return{push(n){let a=t.indexOf(n);return a!==-1&&t.splice(a,1),t.push(n),s(),n},remove(n){let a=t.indexOf(n);a!==-1&&t.splice(a,1),s()},top(){return t[t.length-1]||null},get size(){return t.length},get listening(){return e},_onKeyDown:i}}var ei=_a(typeof window<"u"?window:null);function ii(r,t=ei){let e={close:r};return t.push(e),()=>t.remove(e)}var Rt=class{constructor(t,{getPanel:e,getBackdrop:i=()=>null,canStart:s=()=>!0,threshold:n=140,fadeDistance:a=500,preventDefault:o=!1,releaseTransition:l="",onDismiss:h,onSnapBack:d,eventTarget:p}){this.host=t,this._getPanel=e,this._getBackdrop=i,this._canStart=s,this.threshold=n,this.fadeDistance=a,this.preventDefault=o,this.releaseTransition=l,this._onDismiss=h,this._onSnapBack=d,this._eventTarget=p,this._listeningOn=null,this._panel=null,this._backdrop=null,this._startY=0,this._pointerId=void 0,this.delta=0,this.dragging=!1,this.start=this.start.bind(this),this._move=this._move.bind(this),this._end=this._end.bind(this),t.addController?.(this)}start(t){if(this.dragging||!this._canStart())return;let e=this._getPanel()||null;if(!e)return;this._panel=e,this._backdrop=this._getBackdrop()||null,this._startY=t.clientY,this._pointerId=t.pointerId,this.delta=0,this.dragging=!0,e.style.transition="none";let i=this._eventTarget||window;this._listeningOn=i,i.addEventListener("pointermove",this._move,{passive:!1}),i.addEventListener("pointerup",this._end),i.addEventListener("pointercancel",this._end)}cancel(){this.dragging=!1,this._removeListeners()}hostDisconnected(){this.cancel()}_move(t){if(!(!this.dragging||!this._panel||this._otherPointer(t))&&(this.preventDefault&&t.preventDefault(),this.delta=Math.max(0,t.clientY-this._startY),this._panel.style.transform=`translateY(${this.delta}px)`,this._backdrop)){let e=this._resolve(this.fadeDistance);this._backdrop.style.opacity=String(Math.max(0,1-this.delta/e))}}_otherPointer(t){return t?.pointerId!==void 0&&this._pointerId!==void 0&&t.pointerId!==this._pointerId}_end(t){if(!this.dragging||this._otherPointer(t))return;this.dragging=!1,this._removeListeners();let e=this._panel,i=this._backdrop;if(!e)return;let s=this._resolve(this.threshold);e.style.transition=this.releaseTransition;let n={panel:e,backdrop:i,delta:this.delta};this.delta>s?this._onDismiss?.(n):(e.style.transform="",i&&(i.style.opacity=""),this._onSnapBack?.(n))}_removeListeners(){let t=this._listeningOn;t&&(this._listeningOn=null,t.removeEventListener("pointermove",this._move),t.removeEventListener("pointerup",this._end),t.removeEventListener("pointercancel",this._end))}_resolve(t){return typeof t!="function"?t:t(this._panel?.offsetHeight||500)}};function he(r,t,{settleMs:e,transition:i,fadeBackdrop:s=!0,waitForTransitionEnd:n=!0,onStart:a,onSettled:o}){i!==void 0&&(r.style.transition=i),r.style.transform="translateY(100%)",s&&t&&(t.style.opacity="0"),a?.();let l=!1,h=()=>{l||(l=!0,o?.(),r.style.transform="",i!==void 0&&(r.style.transition=""),t&&(t.style.opacity=""))};if(n){let d=p=>{p.target===r&&(r.removeEventListener("transitionend",d),h())};r.addEventListener("transitionend",d),setTimeout(()=>r.removeEventListener("transitionend",d),e)}setTimeout(h,e)}var Ji=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},desktopModal:{type:Boolean,reflect:!0,attribute:"desktop-modal"},closeOnEscape:{type:Boolean,attribute:"close-on-escape"},noEscape:{type:Boolean,attribute:"no-escape"}}}static get styles(){return m`
            :host {
                position: fixed; inset: 0;
                z-index: var(--spf-sheet-z, 215000);
                pointer-events: none;
            }
            :host([visible]) { pointer-events: auto; }

            .backdrop {
                position: absolute; inset: 0;
                background: var(--spf-sheet-backdrop, rgba(var(--spf-scrim-rgb), 0.5));
                backdrop-filter: var(--spf-sheet-backdrop-filter, none);
                -webkit-backdrop-filter: var(--spf-sheet-backdrop-filter, none);
                opacity: 0; visibility: hidden;
                transition: opacity 0.32s ease, visibility 0s linear 0.35s;
            }
            :host([visible]) .backdrop {
                opacity: 1; visibility: visible;
                transition: opacity 0.32s ease;
            }

            /* Closed panels hide via translateY(100%) below the wrapper — but
               translated content is still painted, and a programmatic scroll
               of an overflow:hidden ancestor (e.g. focus() revealing an input)
               can drag it into view. visibility:hidden (delayed so the
               slide-out still animates) makes closed sheets unrevealable. */
            .sheet {
                position: absolute; left: 0; right: 0; bottom: 0;
                /* Never climb into the top safe area (notch / Dynamic Island):
                   leave the inset plus 24px of breathing room above the sheet. */
                max-height: min(var(--spf-sheet-max-h, 88%), calc(100% - var(--spf-safe-top, 0px) - 24px));
                display: flex; flex-direction: column;
                background: var(--spf-bg-card);
                border-radius: 16px 16px 0 0;
                box-sizing: border-box;
                padding: var(--spf-sheet-pad-top, 8px) var(--spf-sheet-pad-x, 20px)
                    calc(var(--spf-sheet-pad-bottom, 20px) + var(--spf-safe-bottom, 0px));
                color: var(--spf-text-main);
                box-shadow: 0 -8px 40px rgba(var(--spf-shadow-rgb), 0.5);
                transform: translateY(100%);
                visibility: hidden;
                transition: transform 0.42s cubic-bezier(0.16, 1, 0.3, 1), visibility 0s linear 0.45s;
                will-change: transform;
            }
            :host([visible]) .sheet {
                transform: translateY(0);
                visibility: visible;
                transition: transform 0.42s cubic-bezier(0.16, 1, 0.3, 1);
            }

            /* ---- Desktop/tablet popup variant (opt-in via desktop-modal) ---- */
            @media (min-width: 769px) {
                :host([desktop-modal]) .sheet {
                    left: 50%; right: auto; bottom: auto; top: 50%;
                    width: min(var(--spf-sheet-modal-w, 480px), 92%);
                    max-height: min(var(--spf-sheet-max-h, 88%), 85%);
                    border-radius: 16px;
                    padding: var(--spf-sheet-pad-top, 8px) var(--spf-sheet-pad-x, 20px) var(--spf-sheet-pad-bottom, 20px);
                    box-shadow: 0 25px 60px rgba(var(--spf-shadow-rgb), 0.8);
                    border: 1px solid rgba(var(--spf-ink-rgb), 0.1);
                    transform: translate(-50%, -48%) scale(0.97);
                    opacity: 0;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease, visibility 0s linear 0.3s;
                }
                :host([desktop-modal][visible]) .sheet {
                    transform: translate(-50%, -50%) scale(1);
                    opacity: 1;
                    transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.25s ease;
                }
                :host([desktop-modal]) .grip-area { display: none; }
            }

            .grip-area {
                flex-shrink: 0;
                display: flex; justify-content: center;
                padding: 6px 0 14px;
                cursor: grab;
                touch-action: none; /* let us own the vertical drag */
            }
            .grip-area:active { cursor: grabbing; }
            .grip {
                width: 36px; height: 4px; border-radius: 3px;
                background: rgba(var(--spf-ink-rgb), 0.3);
            }

            .content {
                display: flex; flex-direction: column;
                flex: 1; min-height: 0;
                overflow: hidden;
            }
        `}constructor(){super(),this.visible=!1,this.desktopModal=!1,this.closeOnEscape=!0,this.noEscape=!1,this._overlayEntry={close:()=>{if(this.noEscape||!this.closeOnEscape)return!1;this._close()}},this._drag=new Rt(this,{canStart:()=>!this._isModal,getPanel:()=>this.shadowRoot.querySelector(".sheet"),getBackdrop:()=>this.shadowRoot.querySelector(".backdrop"),threshold:t=>Math.min(140,t*.3),fadeDistance:t=>t,preventDefault:!0,releaseTransition:"",onDismiss:({panel:t,backdrop:e})=>he(t,e,{settleMs:420,waitForTransitionEnd:!1,onStart:()=>this._close()})})}get _isModal(){return this.desktopModal&&typeof window<"u"&&window.matchMedia("(min-width: 769px)").matches}updated(t){t.has("visible")&&this._syncOverlay()}_syncOverlay(){this.visible&&this.isConnected?this._inStack||(ei.push(this._overlayEntry),this._inStack=!0):this._inStack&&(ei.remove(this._overlayEntry),this._inStack=!1)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._syncOverlay()}disconnectedCallback(){super.disconnectedCallback(),this._syncOverlay()}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){return c`
            <div class="backdrop" @click=${this._close}></div>
            <div class="sheet" role="dialog" aria-modal="true">
                <div class="grip-area" @pointerdown=${this._drag.start}>
                    <div class="grip"></div>
                </div>
                <div class="content"><slot></slot></div>
            </div>
        `}};customElements.define("spotifyx-bottom-sheet",Ji);var si=class extends _{static get styles(){return[ti,m`
            :host {
                display: contents;
                --spf-sheet-max-h: 96%;
                /* Below the context menu (215000) and alerts/toasts (230000). */
                --spf-sheet-z: 212000;
            }

            /* ---- Header ---- */
            .head {
                display: flex; align-items: center; justify-content: space-between;
                flex-shrink: 0;
                padding-bottom: 4px;
            }
            .done {
                background: none; border: none; cursor: pointer;
                color: var(--spf-text-main);
                font: inherit; font-size: var(--spf-text-md, 15px); font-weight: 700;
                min-height: 44px; padding: 0 4px;
            }
            .done:active { opacity: 0.6; }

            /* ---- Body ---- */
            .body {
                flex: 1; min-height: 0;
                overflow-y: auto; overflow-x: hidden;
                -webkit-overflow-scrolling: touch;
                padding-bottom: 8px;
            }

            .label {
                display: flex; align-items: center; justify-content: space-between;
                margin: 22px 0 4px;
                font-size: var(--spf-text-xs, 11px); font-weight: 700;
                letter-spacing: 0.08em; text-transform: uppercase;
                color: var(--spf-text-sub);
                min-height: 20px;
            }
            .label:first-child { margin-top: 4px; }

            /* ---- Rows ---- */
            .row {
                display: flex; align-items: center;
                min-height: 60px;
                border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.08);
                position: relative;
                transition: transform 0.15s ease;
            }
            .row.dragging {
                transition: none;
                background: var(--spf-bg-elevated);
                box-shadow: 0 8px 24px rgba(var(--spf-shadow-rgb), 0.5);
                border-radius: 8px;
                border-bottom-color: transparent;
                z-index: 1;
            }
            .row.dragging .grip { cursor: grabbing; }
            .grip:active { cursor: grabbing; }
            .grip, .more {
                flex-shrink: 0;
                width: 44px; height: 44px;
                background: none; border: none; padding: 0;
                color: var(--spf-text-sub);
                display: flex; align-items: center; justify-content: center;
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
            }
            .grip { touch-action: none; cursor: grab; }
            @media (hover: hover) { .more:hover { color: var(--spf-text-main); } }
            .grip svg, .more svg { width: 22px; height: 22px; fill: currentColor; }

            .text { flex: 1; min-width: 0; padding: 8px 0; }
            .name {
                font-size: var(--spf-text-md, 15px); font-weight: 700;
                color: var(--spf-text-main);
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                cursor: text;
            }
            .sub {
                display: flex; align-items: center; gap: 4px;
                margin-top: 2px;
                font-size: var(--spf-text-sm, 12px);
                color: var(--spf-text-sub);
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .sub.default { color: var(--spf-brand-text); }
            .sub svg { width: 12px; height: 12px; fill: currentColor; flex-shrink: 0; }

            .name-input {
                width: 100%; box-sizing: border-box;
                background: transparent;
                border: none; border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.35);
                color: var(--spf-text-main);
                font: inherit; font-size: var(--spf-text-md, 15px); font-weight: 700;
                padding: 0 0 2px; margin: 0;
                outline: none;
                caret-color: var(--spf-brand-text);
            }
            .name-input:focus { border-bottom-color: var(--spf-brand-text); }

            /* ---- Settings ---- */
            .set {
                display: flex; align-items: center; gap: 12px;
                min-height: 64px;
                border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.08);
            }
            .set.child { padding-left: 16px; }
            .set-text { flex: 1; min-width: 0; padding: 10px 0; }
            .set-label { font-size: var(--spf-text-md, 15px); font-weight: 700; color: var(--spf-text-main); }
            .set-desc { font-size: var(--spf-text-sm, 12px); color: var(--spf-text-sub); margin-top: 2px; line-height: 1.35; }

            .switch {
                position: relative; flex-shrink: 0;
                width: 44px; height: 26px;
                display: block; cursor: pointer;
                /* 44px tap target */
                padding: 9px 0; margin: -9px 0;
                box-sizing: content-box;
            }
            .switch input { position: absolute; opacity: 0; width: 0; height: 0; margin: 0; }
            .knob {
                position: absolute; left: 0; top: 9px;
                width: 44px; height: 26px; border-radius: 13px;
                background: var(--spf-switch-off);
                transition: background 0.2s;
            }
            .knob::before {
                content: ""; position: absolute;
                left: 2px; top: 2px; width: 22px; height: 22px; border-radius: 50%;
                background: var(--spf-thumb);
                transition: transform 0.2s;
            }
            .switch input:checked + .knob { background: var(--spf-brand); }
            .switch input:checked + .knob::before { transform: translateX(18px); }

            /* ---- Network devices ---- */
            .refresh {
                width: 44px; height: 44px;
                background: none; border: none; padding: 0; cursor: pointer;
                color: var(--spf-text-sub);
                display: flex; align-items: center; justify-content: center;
            }
            .refresh svg { width: 20px; height: 20px; fill: currentColor; }
            .refresh.spinning svg { animation: spin 1s linear infinite; }
            @keyframes spin { to { transform: rotate(360deg); } }
            .ic {
                flex-shrink: 0; width: 44px;
                display: flex; align-items: center; justify-content: center;
                color: rgba(var(--spf-ink-rgb), 0.85);
            }
            .ic svg { width: 26px; height: 26px; fill: currentColor; }
            /* 44px tap target; the visible pill is drawn by ::before inside it. */
            .add {
                position: relative; flex-shrink: 0;
                min-height: 44px; margin-left: 8px; padding: 0 14px;
                background: none; border: none;
                color: var(--spf-text-main);
                font: inherit; font-size: var(--spf-text-sm, 12px); font-weight: 700;
                cursor: pointer;
                -webkit-tap-highlight-color: transparent;
            }
            .add::before {
                content: ""; position: absolute; left: 0; right: 0; top: 7px; bottom: 7px;
                border: 1px solid rgba(var(--spf-ink-rgb), 0.3); border-radius: 999px;
            }
            .add:active::before { background: rgba(var(--spf-ink-rgb), 0.12); }
            @media (hover: hover) { .add:hover::before { border-color: var(--spf-text-main); } }

            /* ---- Remove all ---- */
            .reset {
                width: 100%; min-height: 56px; margin-top: 12px;
                background: none; border: none; cursor: pointer;
                color: var(--spf-danger);
                font: inherit; font-size: var(--spf-text-base, 13.5px); font-weight: 700;
            }
            .reset:active { opacity: 0.6; }
        `]}static get properties(){return{hass:{type:Object},deviceManager:{type:Object},api:{type:Object},visible:{type:Boolean},_savedDevices:{type:Array,state:!0},_liveDevices:{type:Array,state:!0},_isLoadingLive:{type:Boolean,state:!0},_settings:{type:Object,state:!0},_editingId:{type:String,state:!0},_dragIndex:{type:Number,state:!0}}}constructor(){super(),this._savedDevices=[],this._liveDevices=[],this._isLoadingLive=!1,this._settings={},this._editingId=null,this._dragIndex=null}shouldUpdate(t){return this.visible||t.has("visible")||!this.hasUpdated}updated(t){if(t.has("deviceManager")||t.has("visible")&&this.visible)this.refreshSaved();else if(t.has("hass")&&this.deviceManager&&this.hass){let e=this.deviceManager.storageEntityId,i=t.get("hass");if(i&&e){let s=i.states[e],n=this.hass.states[e];s!==n&&this.refreshSaved()}}t.has("visible")&&this.visible&&this.refreshLive(),t.has("visible")&&!this.visible&&(this._editingId=null,this._cancelDrag())}disconnectedCallback(){super.disconnectedCallback(),this._cancelDrag()}async refreshSaved(){this.deviceManager&&(this._savedDevices=await this.deviceManager.getDevices(),this._settings=await this.deviceManager.getSettings())}async refreshLive(){if(this.api){this._isLoadingLive=!0;try{let t=this.deviceManager?await this.deviceManager.scanLiveDevices(this.api,{refresh:!0}):it(await this.api.fetchSpotifyPlus("get_spotify_connect_devices",{refresh:!0}));this._liveDevices=t.map(st)}catch(t){console.error("Failed to fetch live devices",t)}finally{this._isLoadingLive=!1}}}async handleToggleSetting(t){let e=t.target.getAttribute("data-key"),i=t.target.checked;this._settings={...this._settings||{},[e]:i},this.deviceManager&&await this.deviceManager.updateSetting(e,i)}async handleAdd(t){if(!this.deviceManager)return;let e={id:t.id,name:t.name,type:t.type||"Speaker",is_default:!1,is_backup:!1,visible:!0};this._savedDevices.find(i=>i.id===t.id)||(this._savedDevices=[...this._savedDevices,e],await this.deviceManager.saveDevices(this._savedDevices))}async handleReset(){this.deviceManager&&this.dispatchEvent(new CustomEvent("show-alert",{detail:{title:"Remove all saved devices",message:"This removes every saved device and its order. This can't be undone.",confirmText:"Remove all",onConfirm:async()=>{this._savedDevices=[],this.requestUpdate(),await this.deviceManager.saveDevices([])}},bubbles:!0,composed:!0}))}_openRowMenu(t,e){t.stopPropagation(),this.dispatchEvent(new CustomEvent("open-context-menu",{detail:{header:{name:e.name,subtitle:At(e.type),icon:Mt(e.type)},items:[{id:"dm-default",label:e.is_default?"Default device":"Set as default",icon:"pin"},{id:"dm-rename",label:"Rename",icon:"pencil"},{id:"dm-remove",label:"Remove",icon:"trash",danger:!0}],anchor:t.currentTarget.getBoundingClientRect(),onAction:i=>this._onRowAction(i,e)},bubbles:!0,composed:!0}))}async _onRowAction(t,e){if(this.deviceManager)if(t==="dm-default"){if(e.is_default)return;this._savedDevices=this._savedDevices.map(i=>({...i,is_default:i.id===e.id})),await this.deviceManager.saveDevices(this._savedDevices)}else t==="dm-rename"?this._startRename(e):t==="dm-remove"&&(this._savedDevices=this._savedDevices.filter(i=>i.id!==e.id),await this.deviceManager.saveDevices(this._savedDevices))}async _startRename(t){this._editingId=t.id,await this.updateComplete;let e=this.shadowRoot.querySelector(".name-input");e&&(e.focus({preventScroll:!0}),e.select())}async _commitRename(t,e){if(this._editingId!==t.id)return;let i=Cr(e,t.name);this._editingId=null,!(!i||!this.deviceManager)&&(this._savedDevices=this._savedDevices.map(s=>s.id===t.id?{...s,name:i}:s),await this.deviceManager.saveDevices(this._savedDevices))}_renderRenameInput(t){return c`
            <input class="name-input" type="text" maxlength="100" .value=${t.name}
                @keydown=${e=>{e.key==="Enter"?(e.preventDefault(),this._commitRename(t,e.target.value)):e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this._editingId=null)}}
                @blur=${e=>this._commitRename(t,e.target.value)}>
        `}_rowEls(){return[...this.shadowRoot.querySelectorAll(".row[data-index]")]}_recordMids(){this._dragMids=this._rowEls().map(t=>{let e=t.getBoundingClientRect();return e.top+e.height/2})}_draggedRowEl(){return this._dragIndex==null?null:this.shadowRoot.querySelector(`.row[data-index="${this._dragIndex}"]`)}_onGripDown(t,e){if(t.pointerType==="mouse"&&t.button!==0||this._editingId||this._dragIndex!=null)return;t.preventDefault();let i=t.currentTarget;try{i.setPointerCapture(t.pointerId)}catch{return}this._dragGrip=i,this._dragDoc=i.ownerDocument||i,this._dragPointerId=t.pointerId,this._dragStartY=t.clientY,this._dragIndex=e,this._dragOriginalOrder=this._savedDevices.map(s=>s.id),this._dragStarted=!1,this._recordMids(),this._dragDoc.addEventListener("pointermove",this._onGripMove),this._dragDoc.addEventListener("pointerup",this._onGripUp),this._dragDoc.addEventListener("pointercancel",this._onGripUp),i.addEventListener("lostpointercapture",this._onGripUp),w("light")}_otherPointer(t){return t?.pointerId!==void 0&&this._dragPointerId!==void 0&&t.pointerId!==this._dragPointerId}_cancelDrag(){this._dragIndex==null&&!this._dragGrip||(this._dragOriginalOrder=null,this._onGripUp())}_onGripMove=async t=>{if(this._dragIndex==null||this._otherPointer(t))return;t.preventDefault();let e=t.clientY-this._dragStartY;if(!this._dragStarted){if(Math.abs(e)<=4)return;this._dragStarted=!0}let i=this._draggedRowEl();i&&(i.style.transform=`translateY(${e}px)`);let s=$r(this._dragMids,t.clientY,this._dragIndex);s!==this._dragIndex&&(i&&(i.style.transform=""),this._savedDevices=Sr(this._savedDevices,this._dragIndex,s),this._dragIndex=s,this._dragStartY=t.clientY,await this.updateComplete,this._recordMids())};_onGripUp=async t=>{if(this._otherPointer(t))return;let e=this._dragGrip,i=this._dragDoc;if(i&&(i.removeEventListener("pointermove",this._onGripMove),i.removeEventListener("pointerup",this._onGripUp),i.removeEventListener("pointercancel",this._onGripUp)),e){e.removeEventListener("lostpointercapture",this._onGripUp);try{e.releasePointerCapture(this._dragPointerId)}catch{}}this._dragDoc=null;let s=this._draggedRowEl();s&&(s.style.transform="");let n=this._dragOriginalOrder,a=this._savedDevices.map(l=>l.id),o=!!n&&n.join(`
`)!==a.join(`
`);this._dragGrip=null,this._dragIndex=null,this._dragOriginalOrder=null,o&&this.deviceManager&&(w("medium"),await this.deviceManager.saveDevices(this._savedDevices))};close(){this.dispatchEvent(new CustomEvent("close-dialog",{bubbles:!0,composed:!0}))}_sectionLabel(t,e=""){return c`<div class="label"><span>${t}</span>${e}</div>`}_renderSaved(){return c`
            ${this._sectionLabel("Saved devices")}
            ${this._savedDevices.length===0?c`<div class="empty">No saved devices yet.<br>Add one from the devices below.</div>`:this._savedDevices.map((t,e)=>c`
                    <div class="row ${this._dragIndex===e?"dragging":""}" data-index=${e}>
                        <button class="grip" aria-label="Reorder" @pointerdown=${i=>this._onGripDown(i,e)}>${Ur}</button>
                        <div class="text">
                            ${this._editingId===t.id?this._renderRenameInput(t):c`<div class="name" @click=${()=>this._startRename(t)}>${t.name}</div>`}
                            <div class="sub ${t.is_default?"default":""}">
                                ${t.is_default?c`${Pt}<span>Default · </span>`:""}<span>${At(t.type)}</span>
                            </div>
                        </div>
                        <button class="more" aria-label="More" @click=${i=>this._openRowMenu(i,t)}>${M}</button>
                    </div>
                `)}
        `}_settingRow(t,e,i,{child:s=!1}={}){return c`
            <div class="set ${s?"child":""}">
                <div class="set-text">
                    <div class="set-label">${e}</div>
                    <div class="set-desc">${i}</div>
                </div>
                <label class="switch">
                    <input type="checkbox" data-key=${t}
                           .checked=${this._settings?.[t]===!0}
                           @change=${this.handleToggleSetting}>
                    <span class="knob"></span>
                </label>
            </div>
        `}_renderSettings(){let t=this._settings?.hide_connect_devices===!0;return c`
            ${this._sectionLabel("Settings")}
            ${this._settingRow("hide_connect_devices","Hide Connect devices","Only show saved devices in the picker")}
            ${t?this._settingRow("see_all_devices",'"See all" button',"Lets the picker reveal network devices on demand",{child:!0}):""}
            ${this._settingRow("hide_offline_devices","Hide offline devices","Hide saved devices that aren't available right now")}
        `}_renderNetwork(){let t=Tr(this._liveDevices,this._savedDevices),e=c`
            <button class="refresh ${this._isLoadingLive?"spinning":""}" aria-label="Refresh"
                    @click=${this.refreshLive}>${Je}</button>`;return c`
            ${this._sectionLabel("Other devices on your network",e)}
            ${t.length?t.map(i=>c`
                    <div class="row">
                        <div class="ic">${Mt(i.type)}</div>
                        <div class="text">
                            <div class="name">${i.name}</div>
                            <div class="sub"><span>${At(i.type)}</span></div>
                        </div>
                        <button class="add" @click=${()=>this.handleAdd(i)}>Add</button>
                    </div>`):c`<div class="empty">${this._isLoadingLive?"Scanning\u2026":c`No other devices found.<br>Start playback on a device to see it here.`}</div>`}
        `}_renderResetRow(){return this._savedDevices.length===0?"":c`<button class="reset" @click=${this.handleReset}>Remove all saved devices</button>`}render(){return c`
            <spotifyx-bottom-sheet desktop-modal close-on-escape .visible=${this.visible} @close=${t=>{t.stopPropagation(),this.close()}}>
                <div class="head">
                    <h2 class="title">Manage devices</h2>
                    <button class="done" @click=${this.close}>Done</button>
                </div>
                <div class="body">
                    ${this._renderSaved()}
                    ${this._renderSettings()}
                    ${this._renderNetwork()}
                    ${this._renderResetRow()}
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-popup-devicemanager",si);function de(r,t,e=null){let i=t?.devices?.icons,s=i&&i.length?i.find(a=>a.id&&a.id===r.id||a.name&&a.name===r.name):null,n=s?s.icon:null;return n?n.startsWith("mdi:")?c`<ha-icon icon="${n}"></ha-icon>`:c`<img src="${n}" alt="">`:e??Mt(r.type)}function ri(r,{active:t=!1,onSelect:e,icon:i,subtitle:s,trailing:n=""}={}){return c`
        <div class="row ${t?"active":""}" @click=${()=>e?.(r)}>
            <div class="row-ic">${i??Mt(r.type)}</div>
            <div class="row-text">
                <div class="row-name">${r.name}</div>
                <div class="row-type">${_t}${s}</div>
            </div>
            ${n}
        </div>`}var ni=m`
    .row {
        display: flex; align-items: center; gap: 16px;
        padding: 14px 4px;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    .row:active { background: rgba(var(--spf-ink-rgb), 0.06); }
    .row-ic {
        width: 26px; height: 26px; flex-shrink: 0;
        color: rgba(var(--spf-ink-rgb), 0.85);
        display: flex; align-items: center; justify-content: center;
    }
    .row-ic svg, .row-ic img { width: 100%; height: 100%; fill: currentColor; }
    .row-ic ha-icon { --mdc-icon-size: 26px; }
    .row.active .row-ic { color: var(--spf-brand-text); }
    .row-text { min-width: 0; flex: 1; }
    .row-name {
        font-size: var(--spf-text-md, 15px); font-weight: 700; color: var(--spf-text-main);
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .row.active .row-name { color: var(--spf-brand-text); }
    .row-type {
        display: flex; align-items: center; gap: 6px;
        font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-sub); margin-top: 2px;
        white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    }
    .row-type svg { width: 14px; height: 14px; fill: currentColor; flex-shrink: 0; }
    .row-now { flex-shrink: 0; color: var(--spf-brand-text); display: flex; }
`;var ai=class extends _{static get styles(){return[ti,ni,m`
            .head {
                display: flex; align-items: center; justify-content: space-between;
                flex-shrink: 0;
                padding-bottom: 6px;
            }
            .x {
                width: 44px; height: 44px;
                background: none; border: none; padding: 0; cursor: pointer;
                color: var(--spf-text-main);
                display: flex; align-items: center; justify-content: center;
            }
            .x svg { width: 24px; height: 24px; fill: currentColor; }
            /* Phones dismiss with the grip / backdrop, like the Connect sheet. */
            @media (max-width: 768px) { .x { display: none; } }

            .list {
                flex: 1; min-height: 0;
                overflow-y: auto; overflow-x: hidden;
                -webkit-overflow-scrolling: touch;
            }

            .foot {
                flex-shrink: 0;
                display: flex;
                border-top: 1px solid rgba(var(--spf-ink-rgb), 0.08);
                margin-top: 6px;
            }
            .act {
                flex: 1; min-height: 52px;
                display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
                background: none; border: none; cursor: pointer;
                color: var(--spf-text-sub);
                font: inherit; font-size: var(--spf-text-sm, 12px); font-weight: 700;
                text-align: center; padding: 8px 4px;
                -webkit-tap-highlight-color: transparent;
            }
            .act svg { width: 18px; height: 18px; fill: currentColor; }
            .act:active, .act.on { color: var(--spf-text-main); }
            @media (hover: hover) { .act:hover { color: var(--spf-text-main); } }
        `]}static get properties(){return{devices:{type:Array},config:{type:Object},readonly:{type:Boolean},showRevealButton:{type:Boolean},visible:{type:Boolean},_revealed:{type:Boolean,state:!0}}}constructor(){super(),this.devices=[],this.config={},this.readonly=!0,this.showRevealButton=!1,this.visible=!1,this._revealed=!1}updated(t){t.has("visible")&&!this.visible&&(this._revealed=!1)}_eyeIcon(t){return c`<svg viewBox="0 0 24 24"><path d="${t?"M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z":"M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-4 .7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"}"/></svg>`}_emit(t,e){this.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}_close(){this._emit("close-popups")}_toggleReveal(){this._revealed=!this._revealed,this._emit("toggle-hidden-devices",{visible:this._revealed})}_isDefault(t){return!!t.is_default||this.config?.devices?.default===t.id}render(){let t=this.devices||[];return c`
            <spotifyx-bottom-sheet desktop-modal close-on-escape .visible=${this.visible} @close=${e=>{e.stopPropagation(),this._close()}}>
                <div class="head">
                    <h2 class="title">Connect to a device</h2>
                    <button class="x" aria-label="Close" @click=${this._close}>${It()}</button>
                </div>

                <div class="list">
                    ${t.length===0?c`<div class="empty">No devices found.<br>Start playback on a device to see it here.</div>`:t.map(e=>ri(e,{active:e.isActive,onSelect:i=>this._emit("device-selected",i),icon:de(e,this.config),subtitle:c`<span>${At(e.type)}${this._isDefault(e)?" \xB7 Default":""}</span>`,trailing:e.isActive?c`<div class="row-now">${W(18)}</div>`:""}))}
                </div>

                <div class="foot">
                    <button class="act" @click=${()=>this._emit("refresh-devices")}>
                        ${Je} Refresh
                    </button>
                    ${this.showRevealButton?c`
                        <button class="act ${this._revealed?"on":""}" @click=${this._toggleReveal}>
                            ${this._eyeIcon(this._revealed)} ${this._revealed?"Hide network":"Show network"}
                        </button>`:""}
                    ${this.readonly?"":c`
                        <button class="act" @click=${()=>this._emit("open-manager")}>
                            ${Et()} Manage devices
                        </button>`}
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-popup-devices",ai);var oi=class extends _{static get properties(){return{devices:{type:Array},visible:{type:Boolean},loading:{type:Boolean}}}static get styles(){return[F,m`
             /* --- FLOATING DEVICE LIST --- */
            .floating-volume-container {
                position: absolute;
                top: 100%; /* Drop down below the row */
                margin-top: 4px;
                left: 12px; 
                right: 12px;
                max-height: 240px; /* Increased max height */
                background: rgba(var(--spf-popover-rgb), 0.95);
                border-radius: 12px;
                overflow: hidden;
                z-index: 200; 
                box-shadow: 0 4px 20px rgba(var(--spf-shadow-rgb), 0.6);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                display: flex;
                flex-direction: column;
                align-items: stretch;
                /* overflow-y handled by inner list */
                padding: 0; /* Padding moved to children */
                opacity: 0;
                transform: translateY(-10px) scale(0.95);
                pointer-events: none;
                transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
            }

            .floating-volume-container.visible {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: auto;
            }

            .device-list {
                flex: 1;
                overflow-y: auto;
                overflow-x: hidden;
                padding: 8px;
            }

            .device-row {
                display: flex; 
                align-items: center; 
                padding: 12px;
                cursor: pointer; 
                border-radius: 4px; 
                background: transparent;
                transition: background 0.2s;
            }

            .device-row:hover {
                background: rgba(var(--spf-ink-rgb), 0.1);
            }

            .device-row.active {
                background: var(--spf-brand-tint);
            }

            .device-name {
                flex: 1; 
                color: var(--spf-text-main); 
                font-size: var(--spf-text-base, 13.5px);
                font-weight: 500;
            }
            .device-row.active .device-name {
                color: var(--spf-brand-text);
            }

            .device-icon svg { width: 16px; height: 16px; fill: var(--spf-brand-text); }
            
            .more-devices-row {
                flex-shrink: 0; /* Prevent shrinking */
                border-top: 1px solid rgba(var(--spf-ink-rgb), 0.1);
                padding: 12px 16px; /* Match row padding but slightly more side padding */
                color: var(--spf-text-sub);
                background: rgba(var(--spf-scrim-rgb), 0.2); /* Slightly darker bg for footer */
                display: flex;
                align-items: center;
                cursor: pointer;
                transition: color 0.2s, background 0.2s;
            }
            .more-devices-row:hover {
                color: var(--spf-text-main);
                background: rgba(var(--spf-ink-rgb), 0.1);
            }
            .more-devices-row .device-name {
                color: inherit; /* Inherit hover color */
                font-size: var(--spf-text-base, 13.5px);
            }
            .more-devices-row svg { fill: currentColor; }
        `]}render(){return c`
            <div class="floating-volume-container ${this.visible?"visible":""}">
                ${this.loading?c`<div style="text-align: center; color: var(--spf-text-sub); padding: 20px;">Scanning...</div>`:c`
                    <div class="device-list">
                        ${this.devices.map(t=>c`
                            <div class="device-row ${t.isActive?"active":""}" 
                                 @click=${()=>this._selectDevice(t)}>
                                <div class="device-name">
                                    ${t.name}
                                </div>
                                ${t.isActive?c`<div class="device-icon"><svg viewBox="0 0 24 24"><path d="M10 18l6-6-6-6v12z"/></svg></div>`:""}
                            </div>
                        `)}
                    </div>
                    
                    <!-- Fixed Footer -->
                    <div class="more-devices-row" @click=${this._openManager}>
                        <div class="device-name">More devices...</div>
                        <div class="device-icon">
                            ${Et(20)}
                        </div>
                    </div>
                `}
            </div>
        `}_selectDevice(t){this.dispatchEvent(new CustomEvent("device-selected",{detail:t,bubbles:!0,composed:!0}))}_openManager(){this.dispatchEvent(new CustomEvent("open-manager",{bubbles:!0,composed:!0}))}};customElements.define("spotifyx-device-picker-small",oi);var Zi=class extends _{static get properties(){return{api:{type:Object},config:{type:Object},track:{type:Object},isPlaying:{type:Boolean},isShuffle:{type:Boolean},isLiked:{type:Boolean},deviceManager:{type:Object},playerController:{type:Object},visible:{type:Boolean},_volumeVisible:{type:Boolean,state:!0},_devicesVisible:{type:Boolean,state:!0},_devices:{type:Array,state:!0},_loadingDevices:{type:Boolean,state:!0}}}static get styles(){return m`
            :host {
                display: block;
                width: 100%;
            }
            * { box-sizing: border-box; }

            .queue-now-playing-row {
                position: relative;
                padding: 16px 16px 8px 16px; 
                display: flex;
                flex-direction: column;
            }

            .queue-item-content { 
                display: flex; 
                align-items: center; 
                gap: 16px; 
            }

            .queue-art.large { 
                width: 56px; 
                height: 56px; 
                box-shadow: 0 4px 12px rgba(var(--spf-shadow-rgb), 0.3); 
                border-radius: 4px;
                background-size: cover;
                background-position: center;
                flex-shrink: 0;
                background-color: var(--spf-skeleton-bg);
                animation: imageFadeIn 0.5s ease-out;
                cursor: pointer;
                transition: transform 0.2s ease;
            }

            .queue-art.large:hover {
                transform: scale(1.02);
            }

            @keyframes imageFadeIn {
                0% { opacity: 0; transform: scale(0.95); }
                100% { opacity: 1; transform: scale(1); }
            }

            .queue-info { 
                flex: 1; 
                overflow: hidden; 
                display: flex; 
                flex-direction: column; 
                justify-content: center; 
                margin-right: 12px; 
                gap: 2px; 
                min-width: 0;
            }

            .queue-title { 
                font-size: var(--spf-text-base, 13.5px); 
                font-weight: 700; 
                color: var(--spf-text-main); 
                white-space: nowrap; 
                overflow: hidden; 
                text-overflow: ellipsis;
                line-height: 1.2;
            }
            .queue-title.active { color: var(--spf-brand-text); }
            
            .queue-artist {
                font-size: var(--spf-text-sm, 12px);
                color: var(--spf-text-sub);
                white-space: nowrap; 
                overflow: hidden; 
                text-overflow: ellipsis;
                line-height: 1.2;
            }

            .queue-device-row {
                display: flex;
                align-items: center;
                gap: 4px;
                font-size: var(--spf-text-xs, 11px); 
                font-weight: 500;
                color: var(--spf-brand-text);
                opacity: 0.9;
                margin-top: 2px;
                line-height: 1.2;
                white-space: nowrap; 
                overflow: hidden; 
                text-overflow: ellipsis;
                /* Tap the device name to switch speakers (#5) */
                cursor: pointer;
                background: none; border: none; padding: 0; text-align: left;
                font-family: inherit;
                max-width: 100%;
            }
            .queue-device-row:hover { opacity: 1; text-decoration: underline; }

            .queue-device-row svg {
                width: 12px; height: 12px;
                fill: currentColor;
                flex-shrink: 0;
            }

            .device-name-text {
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }

            /* --- Big Play Button --- */
            .queue-play-btn.large-side-btn {
                width: 48px; height: 48px;
                border-radius: 50%;
                background: var(--spf-inverse-bg); 
                color: var(--spf-on-inverse); 
                border: none;
                box-shadow: 0 4px 12px rgba(var(--spf-shadow-rgb), 0.3);
                display: flex; align-items: center; justify-content: center;
                cursor: pointer; 
                transition: transform 0.2s;
                flex-shrink: 0;
            }

            .queue-play-btn.large-side-btn:hover {
                transform: scale(1.05);
                background: var(--spf-brand-hover);
            }

            .queue-play-btn.large-side-btn svg { fill: var(--spf-on-inverse); width: 28px; height: 28px; }

            /* --- Controls Row --- */
            .queue-mini-controls {
                display: flex;
                align-items: center;
                width: 100%;
                height: 48px;       
                margin-top: 0;    
                padding: 0 8px;    
                box-sizing: border-box;
                justify-content: space-between; 
            }

            .mini-btn {
                background: transparent; 
                border: none; 
                color: var(--spf-text-sub); 
                cursor: pointer; 
                padding: 8px;
                display: flex; 
                align-items: center; 
                justify-content: center;
                transition: color 0.2s, transform 0.2s;
            }

            .mini-btn:hover { color: var(--spf-text-main); transform: scale(1.1); }
            .mini-btn svg { width: 20px; height: 20px; fill: currentColor; }
            .mini-btn.is-favorite { color: var(--spf-brand-text); }
            .mini-btn.is-favorite svg { fill: var(--spf-brand-text); }

            /* --- FLOATING VOLUME --- */
            .floating-volume-container {
                position: absolute;
                bottom: -50px; /* Overlap queue list */
                left: 12px; 
                right: 12px;
                height: 44px;
                background: rgba(var(--spf-popover-rgb), 0.9);
                border-radius: 12px;
                overflow: hidden;
                z-index: 200; /* Above queue content */
                box-shadow: 0 4px 20px rgba(var(--spf-shadow-rgb), 0.6);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
                display: flex;
                flex-direction: column;
                opacity: 0;
                transform: translateY(10px) scale(0.95);
                pointer-events: none;
                transition: opacity 0.3s ease, transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), height 0.2s ease;
            }

            .floating-volume-container.visible {
                opacity: 1;
                transform: translateY(0) scale(1);
                pointer-events: auto;
            }

            /* Grow to fit the capability hint below the slider row */
            .floating-volume-container.disabled {
                height: 62px;
            }

            .volume-row {
                position: relative;
                display: flex;
                align-items: center;
                height: 44px;
                flex-shrink: 0;
            }

            .volume-wrapper {
                flex: 1;
                position: relative;
                overflow: hidden;
            }

            .volume-hint {
                font-size: var(--spf-text-xs, 11px);
                color: rgba(var(--spf-ink-rgb), 0.6);
                text-align: center;
                padding: 0 12px 6px;
                line-height: 1.2;
            }

            .floating-icon {
                position: absolute;
                left: 12px;
                top: 50%;
                transform: translateY(-50%);
                width: 24px;
                height: 24px;
                /* Mix blend mode for visibility over the fill bar if needed */
                z-index: 10;
                pointer-events: none;
                color: var(--spf-on-brand);
                mix-blend-mode: overlay;
                opacity: 0.8;
            }

            /* --- Elapsed / remaining (#12) --- */
            .queue-time-row {
                display: flex;
                justify-content: space-between;
                padding: 0 8px 6px;
                font-size: var(--spf-text-xs, 11px);
                color: var(--spf-text-sub);
                font-variant-numeric: tabular-nums;
                line-height: 1;
            }

            /* --- Progress Bar --- */
            .queue-progress-container {
                position: absolute; 
                bottom: 0;          
                left: 0;            
                width: 100%;        
                height: 2px;        
                margin: 0;
                padding: 0;
                background: rgba(var(--spf-ink-rgb), 0.1);
                z-index: 10;
            }
            
            .queue-progress-bar {
                height: 100%;
                background: var(--spf-brand);
                width: 0%;
                border-radius: 0 2px 2px 0;
                transition: width 0.5s linear;
            }

            .queue-progress-bar::after {
                content: ''; position: absolute; right: -3px; top: -3px;
                width: 8px; height: 8px; background: var(--spf-thumb);
                border-radius: 50%; opacity: 0; transition: opacity 0.2s;
            }

            .queue-now-playing-row:hover .queue-progress-bar::after { opacity: 1; }
        `}constructor(){super(),this._volumeVisible=!1,this._np=new Lt(this,{interval:1e3,isActive:()=>!!this.visible,renderProgress:t=>this._renderProgress(t),watch:["volume","deviceId","activeDevice"]}),this._vol=new Dt(this,{send:t=>this._sendVolume(t/100),getConfig:()=>this.config?.devices?.volume}),this._volumeTimeout=null,this._devices=[],this._devicesVisible=!1,this._loadingDevices=!1,this._deviceTimeout=null}disconnectedCallback(){super.disconnectedCallback(),this._volumeTimeout&&clearTimeout(this._volumeTimeout),this._deviceTimeout&&clearTimeout(this._deviceTimeout),this._volumeTimeout=null,this._deviceTimeout=null}_renderProgress({position:t,duration:e,held:i}){let s=this.shadowRoot?.getElementById("queue-progress-bar");if(!s)return;let n=this.shadowRoot.getElementById("queue-time-cur");if(i){s.style.width="0%",n&&(n.textContent="0:00");return}s.style.width=e?`${t/e*100}%`:"0%";let a=this.shadowRoot.getElementById("queue-time-rem"),o=e>1;n&&(n.textContent=o?Tt(t):"--:--"),a&&(a.textContent=o?`-${Tt(e-t)}`:"--:--")}toggleVolumeOverlay(){this._volumeVisible=!this._volumeVisible,this.requestUpdate(),this._volumeVisible?(this._resetVolumeTimeout(),this.deviceManager&&this._fetchDevices({refresh:!1})):this._volumeTimeout&&clearTimeout(this._volumeTimeout),this.dispatchEvent(new CustomEvent("volume-overlay-toggle",{detail:{visible:this._volumeVisible},bubbles:!0,composed:!0}))}closeOverlays(){this._devicesVisible&&this.toggleDeviceOverlay(),this._volumeVisible&&this.toggleVolumeOverlay()}_resetVolumeTimeout(){this._volumeTimeout&&clearTimeout(this._volumeTimeout),this._volumeTimeout=setTimeout(()=>{this._volumeVisible&&this.toggleVolumeOverlay()},6e3)}toggleDeviceOverlay(){this._devicesVisible=!this._devicesVisible,this._devicesVisible&&this._volumeVisible&&(this._volumeVisible=!1),this._devicesVisible?(this._fetchDevices({refresh:!0}),this._resetDeviceTimeout()):this._deviceTimeout&&clearTimeout(this._deviceTimeout),this.requestUpdate(),this.dispatchEvent(new CustomEvent("volume-overlay-toggle",{detail:{visible:this._devicesVisible},bubbles:!0,composed:!0}))}_resetDeviceTimeout(){this._deviceTimeout&&clearTimeout(this._deviceTimeout),this._deviceTimeout=setTimeout(()=>{this._devicesVisible&&this.toggleDeviceOverlay()},8e3)}async _fetchDevices({refresh:t}){if(this.api){this._loadingDevices=!0,this.requestUpdate();try{if(this.deviceManager){let e=this.playerController?.sourceAttributes?.()||{};this._devices=await this.deviceManager.fetchMergedDevices(this.api,e,{refresh:t})}else{let e=await this.api.fetchSpotifyPlus("get_spotify_connect_devices",{refresh:!0});this._devices=it(e).map(st)}}catch(e){console.error("Failed to fetch devices",e)}finally{this._loadingDevices=!1,this.requestUpdate()}}}_onDeviceSelected(t){t.stopPropagation(),this._devicesVisible&&this.toggleDeviceOverlay(),this.dispatchEvent(new CustomEvent("device-selected",{detail:t.detail,bubbles:!0,composed:!0}))}_sendVolume(t){return this.playerController?this.playerController.setVolume(t):this.api?.setVolume(t)}onVolumeChange(t){this._vol.input(t.detail.value),this._resetVolumeTimeout()}_handleArtClick(t){t.stopPropagation();let e=Oe(this._np.contextUri);if(e&&["playlist","album","artist"].includes(e.type)){this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`${e.type}:${e.id}`},bubbles:!0,composed:!0}));return}let i=this._np.track;i?.album?.id?this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`album:${i.album.id}`},bubbles:!0,composed:!0})):console.warn("[SidebarNowPlaying] Cannot navigate: Missing album ID and no Context",i)}render(){let t=this._np,e=t.track;if(!e||!e.name)return c`
                <div class="queue-now-playing-row">
                    <div class="queue-item-content" style="opacity:0.5">
                        <div class="queue-art large" style="background-color:var(--spf-art-placeholder)"></div>
                        <div class="queue-info">
                            <div class="queue-title">Nothing playing</div>
                            <div class="queue-artist">Select music to start</div>
                        </div>
                    </div>
                </div>`;let i=this.config?.queue?.miniplayer||{enabled:!0},s=t.artUrl(A);return c`
            <div class="queue-now-playing-row">
                <div class="queue-item-content">
                    <div class="queue-art large" 
                         style="${s?`background-image: url('${s}')`:"background-color: var(--spf-art-placeholder)"}"
                         @click=${this._handleArtClick}></div>
                    <div class="queue-info">
                        <div class="queue-title active" title="${e.name||""}">${e.name||"Unknown Track"}</div>
                        <div class="queue-artist" title="${t.artistLine||""}">${t.artistLine||"Unknown Artist"}</div>
                        <button class="queue-device-row" @click=${n=>{n.stopPropagation(),this.toggleDeviceOverlay()}}
                                title="Switch device" aria-label="Switch device">
                            ${_t}
                            <span class="device-name-text">${t.deviceName||"Device"}</span>
                        </button>
                    </div>
                    
                    <button class="queue-play-btn large-side-btn" @click=${()=>t.playPause()}>
                        ${ot(t.isPlaying,!0)}
                    </button>
                </div>
                
                ${this.renderControls(i)}
                ${this.renderFloatingVolume()}
                ${this.renderFloatingDevices()}

                <div class="queue-time-row">
                    <span id="queue-time-cur">--:--</span>
                    <span id="queue-time-rem">--:--</span>
                </div>
                
                <div class="queue-progress-container">
                    <div class="queue-progress-bar" id="queue-progress-bar"></div>
                </div>
            </div>
        `}renderControls(t){if(t.enabled===!1)return"";let e=this._np;return c`
            <div class="queue-mini-controls">
                ${t.shuffle!==!1?c`<button class="mini-btn ${e.isShuffle?"is-favorite":""}" @click=${()=>e.toggleShuffle()}>
                    ${Ge(!0)}
                </button>`:""}

                ${t.device!==!1?c`<button class="mini-btn ${this._devicesVisible?"is-favorite":""}" @click=${()=>this.toggleDeviceOverlay()}>
                    ${_t}
                </button>`:""}

                ${t.previous!==!1?c`<button class="mini-btn" @click=${()=>e.prev({allowRestart:!0})}>${Qe(!0)}</button>`:""}

                ${t.next!==!1?c`<button class="mini-btn" @click=${()=>e.next()}>${Ye(!0)}</button>`:""}

                ${t.like!==!1?c`<button class="mini-btn ${e.isLiked?"is-favorite":""}" @click=${()=>e.toggleLike()}>
                    ${at(e.isLiked,null)}
                </button>`:""}

                ${t.volume!==!1?c`<button class="mini-btn ${this._volumeVisible?"is-favorite":""}" @click=${()=>this.toggleVolumeOverlay()}>
                    ${Wi(!0)}
                </button>`:""}
            </div>
        `}renderFloatingVolume(){let t=this._vol.displayed(this.playerController?.state?.volume||0),e=this._np.deviceId,i=this.deviceManager?.getVolumeCapability(e)===!1;return c`
            <div class="floating-volume-container ${this._volumeVisible?"visible":""} ${i?"disabled":""}">
                <div class="volume-row">
                    <div class="volume-wrapper" style="margin: 3px; width: calc(100% - 6px); height: calc(100% - 6px);">
                        <spotifyx-slider
                            .value=${t}
                            .min=${0}
                            .max=${100}
                            .disabled=${i}
                            @input=${this.onVolumeChange}
                        ></spotifyx-slider>
                    </div>

                    <!-- Icon Overlay (Click through) -->
                    <div class="floating-icon">
                         ${Wi(!0)}
                    </div>
                </div>
                ${i?c`<div class="volume-hint">Volume is controlled on the device</div>`:""}
            </div>
        `}renderFloatingDevices(){return c`
            <spotifyx-device-picker-small
                .devices=${this._devices}
                .visible=${this._devicesVisible}
                .loading=${this._loadingDevices}
                @device-selected=${this._onDeviceSelected}
            ></spotifyx-device-picker-small>
        `}};customElements.define("spotifyx-sidebar-nowplaying",Zi);var Qr=m`
    :host * { box-sizing: border-box; }

    .queue-info { 
        flex: 1; 
        overflow: hidden; 
        display: flex; 
        flex-direction: column; 
        justify-content: center; 
        margin-right: 12px; 
        gap: 2px; 
        min-width: 0;
    }

    .queue-title { 
        font-size: var(--spf-text-base, 13.5px); 
        font-weight: 700; 
        color: var(--spf-text-main); 
        white-space: nowrap; 
        overflow: hidden; 
        text-overflow: ellipsis;
        line-height: 1.2;
    }

    .queue-artist {
        font-size: var(--spf-text-sm, 12px);
        color: var(--spf-text-sub);
        white-space: nowrap; 
        overflow: hidden; 
        text-overflow: ellipsis;
        line-height: 1.2;
    }

    /* "Played ... ago" line under the artist (Recently Played tab). */
    .queue-context-sub {
        font-size: var(--spf-text-xs, 11px);
        color: var(--spf-text-sub);
        opacity: 0.75;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        line-height: 1.2;
    }

    .queue-list { 
        flex: 1 1 auto; /* Grow and shrink as needed */
        min-height: 0;
        overflow-y: auto; 
        padding: 0 0 16px 0; 
        background: var(--spf-bg);
    }

    .queue-item {
        display: flex; 
        align-items: center; 
        padding: 8px 16px; 
        gap: 12px; 
        cursor: pointer;
        transition: background 0.2s;
        border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.03);
    }

    @media (hover: hover) { .queue-item:hover { background: var(--spf-border-subtle); } }

    .queue-art { 
        width: 40px; height: 40px; 
        border-radius: 4px; 
        background-size: cover; 
        background-position: center; 
        flex-shrink: 0;
        background-color: var(--spf-skeleton-bg);
    }

    /* Per-row "..." menu button (queue / recent rows) */
    .row-menu-btn {
        flex-shrink: 0; width: 36px; height: 36px;
        background: transparent; border: none; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        color: var(--spf-text-sub);
    }
    .row-menu-btn:hover { color: var(--spf-text-main); }
    .row-menu-btn svg { fill: currentColor; }

    .queue-empty-state {
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        height: 200px; text-align: center; opacity: 0.5;
    }

    .empty-text { margin-top: 16px; font-weight: 700; font-size: var(--spf-text-md, 15px); }
    .empty-sub { font-size: var(--spf-text-base, 13.5px); }
`;var ya={panel:{row:"row",active:"now",art:"art",info:"meta",title:"name",artist:"sub"},sidebar:{row:"queue-item",active:"",art:"queue-art",info:"queue-info",title:"queue-title",artist:"queue-artist"}};function li(r,{variant:t="sidebar",onClick:e=null,active:i=!1,titleIcon:s=null,trailing:n=null,playedAt:a=""}={}){let o=ya[t],l=k(r?.album?.images,A),h=r?.artists?.map(d=>d.name).join(", ")||"Unknown Artist";return c`
        <div class="${i?`${o.row} ${o.active}`:o.row}" @click=${e}>
            <div class="${o.art} ${l?"":"art-fallback"}" style="${l?`background-image: url('${l}')`:""}"></div>
            <div class="${o.info}">
                <div class="${o.title}" title="${r?.name||""}">${s||""}${r?.name||"Unknown Track"}</div>
                <div class="${o.artist}" title="${h}">${ae(r)}${h}</div>
                ${a?c`<div class="queue-context-sub">${a}</div>`:""}
            </div>
            ${n||""}
        </div>
    `}function ts(r,t={}){return{name:r?.name,artist:r?.artists?.map(e=>e.name).join(", ")||"",album:r?.album?.name||"",uri:r?.uri,id:r?.id,image:k(r?.album?.images,A),...t}}function j(r,t,{anchorEl:e=null,...i}={}){let s=ts(t);e&&(s.anchor=e.getBoundingClientRect()),Object.assign(s,i),r.dispatchEvent(new CustomEvent("open-track-menu",{detail:s,bubbles:!0,composed:!0}))}var es=class extends _{static get properties(){return{items:{type:Array},mode:{type:String},playerController:{type:Object}}}static get styles(){return[$,m`
            /* Rules that sat in sharedStyles but can only match in this
               element's shadow root (.queue-list, .device-refresh-btn). Kept
               between sharedStyles and queueListStyles: their place in the
               cascade before they moved. */
            @media (max-width: 768px) {
                .queue-list { background: var(--spf-bg); }
            }

            /* Re-add device refresh btn styling compatible with new popup */
            .device-refresh-btn {
                margin-top: 16px; background: transparent;
                border: 1px solid var(--spf-border);
                color: var(--spf-text-main); padding: 8px 20px;
                border-radius: 20px; cursor: pointer;
                font-size: var(--spf-text-sm, 12px); font-weight: 700;
                text-transform: uppercase; letter-spacing: 1px;
                transition: all 0.2s;
            }
            .device-refresh-btn:hover { border-color: var(--spf-text-main); background: var(--spf-hover); }
        `,Qr,m`
            :host {
                display: block;
                position: static;
                height: auto;
                width: 100%;
                transform: none;
                z-index: auto;
            }
        `]}constructor(){super(),this.mode="queue"}render(){return!this.items||this.items.length===0?this.renderEmpty():c`
            <div class="queue-list">
                ${this.items.map(t=>this.renderRow(t))}
            </div>
        `}renderRow(t){let e=t.track||t;return li(e,{onClick:()=>this._playTrack(e),playedAt:t.played_at?`${mr(new Date(t.played_at).getTime())} ago`:"",trailing:c`
                <button class="row-menu-btn" @click=${i=>this._trackMenu(i,e)} aria-label="More options">
                    ${M}
                </button>
            `})}_trackMenu(t,e){t.stopPropagation(),j(this,e,{anchorEl:t.currentTarget,context:{surface:"queue",sourceUri:this.playerController?.sourceContextUri()||null}})}renderEmpty(){return this.mode==="recent"?c`
                <div class="queue-empty-state">
                    <div class="empty-text">No recent tracks found</div>
                    <button class="device-refresh-btn" style="margin-top:16px;" @click=${()=>this.playerController?.refreshRecent()}>Refresh</button>
                </div>
            `:c`
            <div class="queue-empty-state">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" style="stroke: var(--spf-art-placeholder)" stroke-width="1"><path d="M9 17H5v-2h4v2zm9-2h-4v2h4v-2zm-9-4H5v-2h4v2zm9-2h-4v2h4v-2zm-9-4H5V3h4v2zm9-2h-4v2h4V3zM3 21h18v-2H3v2z"/></svg>
                <div class="empty-text">Queue is empty</div>
                <div class="empty-sub">Add songs to start listening</div>
                <button class="device-refresh-btn" style="margin-top:16px;" @click=${()=>this.playerController?.refreshQueue()}>Refresh</button>
            </div>
        `}_playTrack(t){this.playerController&&this.playerController.playTrackFromQueue(t)}};customElements.define("spotifyx-sidebar-tracklist",es);var is=class extends _{static get properties(){return{api:{type:Object},config:{type:Object},visible:{type:Boolean,reflect:!0},playerController:{type:Object},deviceManager:{type:Object},_activeTab:{type:String,state:!0},_isVolumeOverlayOpen:{type:Boolean,state:!0}}}static get styles(){return[$,m`
            /* Rules that sat in sharedStyles but can only match in this
               element's shadow root (.queue-panel, .queue-header-wrapper).
               Kept between sharedStyles and queueSidebarStyles: their place in
               the cascade before they moved. */
            @media (min-width: 769px) {
                .queue-header-wrapper {
                    position: relative;
                    padding: 0 !important; /* Critical: Remove wrapper padding */
                    overflow: visible;      /* Allow floating volume to hang out */
                    background: var(--spf-bg);
                    box-shadow: 0 4px 12px rgba(var(--spf-shadow-rgb), 0.3);
                    z-index: 5;
                }
            }
            @media (max-width: 768px) {
                .queue-panel {
                    top: 0 !important;
                    padding-top: 0;
                    height: 100% !important;
                }

                .queue-panel::before {
                    content: '';
                    position: absolute;
                    bottom: 0; left: 0; width: 100%; height: 200vh;
                    background: rgba(var(--spf-scrim-rgb), 0.3);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    z-index: -1;
                    pointer-events: none;
                    opacity: var(--blur-opacity);
                    transition: opacity 0.3s ease;
                }

                .queue-panel.is-dragging::before {
                    transition: none !important;
                }

                .queue-header-wrapper {
                    border-radius: 20px 20px 0 0;
                    border-top: 1px solid var(--spf-border);
                    padding-bottom: 8px;
                    background: var(--spf-bg);
                    box-shadow: 0 -10px 40px rgba(var(--spf-shadow-rgb), 0.5);
                    padding-top: 12px;
                    overflow: hidden;
                }
            }
        `,Gr,m`
            :host {
                display: flex;
                flex-direction: column;
                /* height & overflow handled by queueSidebarStyles to match layout positioning */
            }

            .queue-panel {
                display: flex;
                flex-direction: column;
                height: 100%;
                background-color: var(--spf-bg-sunken);
            }

            .queue-header-wrapper {
                flex-shrink: 0;
            }

            .queue-list-container {
                flex: 1;
                overflow-y: auto;
                position: relative;
                transition: filter 0.3s ease, opacity 0.3s ease;
            }

            .queue-list-container.blurred {
                filter: blur(8px);
                opacity: 0.4;
            }

            /* Rows inherit this (the tracklist host no longer forces auto), so
               taps land on the container itself and reach _handleBlurClick. */
            .queue-list-container.blurred > * {
                pointer-events: none;
            }

            /* Tab Bar Styling */
            .tabs-container {
                display: flex;
                align-items: center;
                justify-content: center;
                background-color: var(--spf-bg);
                border-top: 1px solid rgba(var(--spf-ink-rgb), 0.1);
                padding: 0 16px;
                height: 60px;
                width: 100%;
                flex-shrink: 0; 
                z-index: 20; 
            }

            .tab-button {
                background: transparent;
                border: none;
                color: var(--spf-text-sub);
                padding: 0 16px;
                height: 100%;
                font-size: var(--spf-text-base, 13.5px);
                font-weight: 700;
                cursor: pointer;
                transition: color 0.2s ease;
                position: relative;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .tab-button:hover, .tab-button.active {
                color: var(--spf-text-main);
            }

            .tab-button.active::after {
                content: '';
                position: absolute;
                bottom: 0px; 
                left: 0;
                width: 100%; 
                height: 4px;
                border-radius: 2px 2px 0 0; 
                background-color: var(--spf-brand); 
            }
        `]}constructor(){super(),this._activeTab="queue",this._isVolumeOverlayOpen=!1,this._player=new q(this,{isActive:()=>!!this.visible})}shouldUpdate(t){return this.visible||t.has("visible")||t.has("playerController")||!this.hasUpdated}updated(t){t.has("visible")&&this.visible&&this._refreshCurrentTab()}_refreshCurrentTab(){this._activeTab==="recent"?this.playerController?.refreshRecent():this.playerController?.refreshQueue()}_handleTabClick(t){this._activeTab!==t&&(this._activeTab=t,this._refreshCurrentTab())}_handleBlurClick(t){if(!this._isVolumeOverlayOpen)return;t.stopPropagation();let e=this.shadowRoot.querySelector("spotifyx-sidebar-nowplaying");e&&e.closeOverlays()}render(){let t=this._player.state,e=t?.track,i=t?.queue||[],s=t?.recentTracks||[],n="Up Next",a=this.playerController?.sourceAttributes?.()||{},o=a.sp_context_uri||a.media_playlist;return o&&(o.includes(":playlist:")?n="Next From Playlist":o.includes(":album:")?n="Next From Album":o.includes(":artist:")?n="Next From Artist":o.includes(":collection")&&(n="Next From Liked")),c`
            <div class="queue-panel">
                <div class="queue-header-wrapper">
                    <!-- Mobile Drag Handle could go here -->
                    <spotifyx-sidebar-nowplaying
                        .config=${this.config}
                        .api=${this.api}
                        .deviceManager=${this.deviceManager}
                        .playerController=${this.playerController}
                        .visible=${this.visible}
                        .track=${e}
                        .isPlaying=${t?.isPlaying}
                        .isShuffle=${t?.isShuffle}
                        .isLiked=${t?.isLiked}
                        @volume-overlay-toggle=${l=>this._isVolumeOverlayOpen=l.detail.visible}
                    ></spotifyx-sidebar-nowplaying>
                </div>
                
                <div class="queue-list-container ${this._isVolumeOverlayOpen?"blurred":""}" @click=${this._handleBlurClick}>
                    ${this._activeTab==="queue"?c`<spotifyx-sidebar-tracklist mode="queue" .items=${i} .playerController=${this.playerController}></spotifyx-sidebar-tracklist>`:c`<spotifyx-sidebar-tracklist mode="recent" .items=${s} .playerController=${this.playerController}></spotifyx-sidebar-tracklist>`}
                </div>

                <div class="tabs-container">
                    <button class="tab-button ${this._activeTab==="queue"?"active":""}" @click=${()=>this._handleTabClick("queue")}>
                        ${n}
                    </button>
                    <button class="tab-button ${this._activeTab==="recent"?"active":""}" @click=${()=>this._handleTabClick("recent")}>
                        Recently Played
                    </button>
                </div>
            </div>
        `}};customElements.define("spotifyx-sidebar-player",is);var ss=class extends _{static get properties(){return{playerController:{type:Object},config:{type:Object},active:{type:Boolean}}}static get styles(){return m`
            :host { display: contents; }

            button { font-family: inherit; }

            @media (max-width: 768px) {
                .mobile-mini-player {
                    position: absolute;
                    bottom: calc(60px + var(--spf-safe-bottom, 0px) + 8px);
                    left: 8px;
                    right: 8px;
                    height: 62px;
                    background: var(--spf-miniplayer-bg);
                    backdrop-filter: blur(12px);
                    -webkit-backdrop-filter: blur(12px);
                    border-radius: 8px;
                    border: 1px solid rgba(var(--spf-ink-rgb), 0.08);
                    box-shadow: 0 8px 24px rgba(var(--spf-shadow-rgb), 0.5);
                    display: flex;
                    align-items: center;
                    padding: 8px 8px 8px 10px;
                    z-index: 9999;
                    cursor: pointer;
                    box-sizing: border-box;
                    gap: 10px;
                    overflow: hidden;
                }
                .mini-player-art {
                    width: 44px;
                    height: 44px;
                    border-radius: 4px;
                    background-size: cover;
                    background-position: center;
                    background-color: var(--spf-skeleton-bg);
                    flex-shrink: 0;
                    box-shadow: 0 2px 8px rgba(var(--spf-shadow-rgb), 0.3);
                }
                .mini-player-info {
                    flex: 1;
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    gap: 3px;
                }
                .mini-player-title {
                    font-size: var(--spf-text-base, 13.5px);
                    font-weight: 700;
                    color: var(--spf-text-main);
                    white-space: nowrap;
                    overflow: hidden;
                    text-overflow: ellipsis;
                    line-height: 1.2;
                }
                .mini-player-sep { color: var(--spf-text-sub); }
                .mini-player-artist-inline { color: var(--spf-text-sub); font-weight: 500; }
                .mini-player-device-line {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                    cursor: pointer;
                    color: var(--spf-brand-text);
                    font-size: var(--spf-text-sm, 12px);
                    font-weight: 700;
                    line-height: 1.2;
                    min-width: 0;
                }
                .mini-player-device-line svg {
                    width: 14px; height: 14px; fill: currentColor; flex-shrink: 0;
                }
                .mini-player-device-line span {
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .mini-player-device-btn {
                    background: transparent;
                    border: none;
                    color: var(--spf-text-main);
                    width: 38px;
                    height: 38px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    padding: 0;
                    flex-shrink: 0;
                    border-radius: 50%;
                    transition: transform 0.1s ease, color 0.15s ease;
                }
                .mini-player-device-btn.connected { color: var(--spf-brand-text); }
                .mini-player-device-btn:active { transform: scale(0.9); }
                .mini-player-device-btn svg { width: 22px; height: 22px; }
                .mini-player-play-btn {
                    background: transparent;
                    border: none;
                    color: var(--spf-text-main);
                    width: 32px;
                    height: 32px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    cursor: pointer;
                    padding: 0;
                    flex-shrink: 0;
                    border-radius: 50%;
                    transition: transform 0.1s ease;
                }
                .mini-player-play-btn:active {
                    transform: scale(0.9);
                }
                .mini-player-play-btn svg {
                    width: 24px;
                    height: 24px;
                    fill: currentColor;
                }
                .mini-player-progress {
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    right: 0;
                    height: 2px;
                    background: rgba(var(--spf-ink-rgb), 0.1);
                }
                .mini-player-progress-bar {
                    height: 100%;
                    background: var(--spf-brand);
                    width: 0%;
                    transition: width 0.5s linear;
                }
            }
        `}constructor(){super(),this.playerController=null,this.config=null,this.active=!1,this._progressTimer=null,this._player=new q(this,{isActive:()=>!!this.active})}disconnectedCallback(){super.disconnectedCallback(),this._stopProgressTimer()}updated(){this._syncProgressTimer()}_syncProgressTimer(){let t=!!this.active&&!!this._player.state?.isPlaying;t&&!this._progressTimer?this._progressTimer=setInterval(()=>this._renderProgress(),1e3):t||this._stopProgressTimer(),t&&this._renderProgress()}_stopProgressTimer(){this._progressTimer&&(clearInterval(this._progressTimer),this._progressTimer=null)}_renderProgress(){let t=this.playerController,e=this._player.state;if(!this.active||!t)return;let i=t.playbackStateObj()||t.hass?.states?.[this.config?.entity];if(!i)return;let s=this.shadowRoot?.getElementById("mini-player-progress-bar");if(!s)return;let{position:n,duration:a}=qe(i,e?.track),o=a?n/a*100:0;s.style.width=`${o}%`}_emit(t){this.dispatchEvent(new CustomEvent(t,{bubbles:!0,composed:!0}))}_onBarClick(t){t.target.closest(".mini-player-play-btn")||t.target.closest(".mini-player-device-btn")||this._emit("open-now-playing")}_onDeviceClick(t){t.stopPropagation(),w("light"),this._emit("open-devices")}_onPlayPause(t){t.stopPropagation(),w("medium"),this.playerController?.pause()}render(){let t=this._player.state,e=t?.track;if(!this.active||!e)return c``;let i=k(e.album?.images);return c`
            <div class="mobile-mini-player" @click=${this._onBarClick}>
                <div class="mini-player-art" style="${i?`background-image: url('${i}')`:""}"></div>
                <div class="mini-player-info">
                    <div class="mini-player-title">
                        ${e.name||"Unknown Track"}
                        ${e.artists?.length?c`<span class="mini-player-sep"> • </span><span class="mini-player-artist-inline">${e.artists.map(s=>s.name).join(", ")}</span>`:""}
                    </div>
                    ${t.activeDevice?c`
                        <div class="mini-player-device-line" @click=${this._onDeviceClick}>
                            ${_t}
                            <span>${t.activeDevice}</span>
                        </div>
                    `:""}
                </div>
                <button class="mini-player-device-btn ${t.activeDevice?"connected":""}" @click=${this._onDeviceClick} aria-label="Connect to a device">
                    ${Ke}
                </button>
                <button class="mini-player-play-btn" @click=${this._onPlayPause}>
                    ${ot(t.isPlaying,!0)}
                </button>
                <div class="mini-player-progress">
                    <div class="mini-player-progress-bar" id="mini-player-progress-bar"></div>
                </div>
            </div>
        `}};customElements.define("spotifyx-mini-player",ss);var rs=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},config:{type:Object},api:{type:Object},playerController:{type:Object}}}static get styles(){return m`
            /* Register the accent channels as animatable so the gradient
               cross-fades between tracks instead of snapping. Falls back to an
               instant change where @property is unsupported. */
            @property --np-r { syntax: '<number>'; initial-value: 40; inherits: true; }
            @property --np-g { syntax: '<number>'; initial-value: 40; inherits: true; }
            @property --np-b { syntax: '<number>'; initial-value: 48; inherits: true; }

            :host {
                position: fixed;
                inset: 0;
                z-index: 210000;
                transform: translateY(100%);
                transition: transform 0.42s cubic-bezier(0.16, 1, 0.3, 1);
                pointer-events: none;
                will-change: transform;
                --np-r: 40; --np-g: 40; --np-b: 48;
            }
            :host([visible]) {
                transform: translateY(0);
                pointer-events: auto;
            }

            .np {
                position: absolute; inset: 0;
                display: flex; flex-direction: column;
                padding: calc(12px + var(--spf-safe-top, 0px)) 20px 28px 20px;
                box-sizing: border-box;
                overflow: hidden;
                color: var(--spf-on-art);
                background: var(--spf-np-bg);
            }

            /* Vibrant album-art accent gradient (Spotify-style). The selectors are
               scoped (.np > …) so they out-specify the .np > * content rule below
               and keep their absolute positioning / z-index. */
            .np > .np-bg {
                position: absolute; inset: 0;
                background: linear-gradient(180deg,
                    rgb(var(--np-r) var(--np-g) var(--np-b)) 0%,
                    rgb(var(--np-r) var(--np-g) var(--np-b) / 0.55) 26%,
                    rgb(var(--np-r) var(--np-g) var(--np-b) / 0.12) 46%,
                    var(--spf-np-bg) 72%);
                transition: --np-r 0.6s ease, --np-g 0.6s ease, --np-b 0.6s ease;
                opacity: var(--spf-art-tint-opacity);
                z-index: 0;
            }
            .np > .np-bg-overlay {
                position: absolute; inset: 0;
                background: linear-gradient(180deg, transparent 55%, rgba(var(--spf-art-shade-rgb), 0.45) 100%);
                z-index: 0;
            }
            .np > * { position: relative; z-index: 1; }

            /* Header */
            .np-header {
                display: flex; align-items: center; justify-content: space-between;
                flex-shrink: 0; height: 40px;
            }
            .np-header .np-context {
                font-size: var(--spf-text-base, 13.5px); font-weight: 700; letter-spacing: 0.4px;
                text-transform: uppercase; opacity: 0.95;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                max-width: 60%; text-align: center;
            }
            .icon-btn {
                background: none; border: none; color: var(--spf-on-art); cursor: pointer;
                width: 40px; height: 40px; display: flex; align-items: center; justify-content: center;
                flex-shrink: 0; padding: 0;
            }
            .icon-btn svg { width: 26px; height: 26px; fill: currentColor; }

            /* Album art carousel (swipe left/right to skip) */
            .np-art-wrap {
                flex: 1; position: relative; min-height: 0;
                overflow: hidden; padding: 16px 0;
            }
            .np-track {
                position: absolute; inset: 0;
                touch-action: pan-y; /* we own horizontal drags */
            }
            .np-card {
                position: absolute; top: 50%; left: 50%;
                width: min(78vw, 60vh, 420px);
                aspect-ratio: 1 / 1;
                border-radius: 8px;
                background-size: cover; background-position: center;
                background-color: var(--spf-skeleton-bg);
                transform: translate(-50%, -50%) translateX(var(--cx, 0px));
                will-change: transform;
            }
            /* Shadow only on the centered card — otherwise the off-screen
               neighbours' shadows bleed in as vertical bands at the edges. The
               negative spread keeps it from extending past the art's left/right
               edges, so it grounds the art from below without side shading. */
            .np-card.is-cur { box-shadow: 0 24px 40px -20px rgba(var(--spf-shadow-rgb), 0.6); }
            .np-card.is-prev { --cx: calc(-1 * (min(78vw, 60vh, 420px) + 28px)); }
            .np-card.is-next { --cx: calc(min(78vw, 60vh, 420px) + 28px); }

            /* Track info row */
            .np-info {
                display: flex; align-items: center; gap: 16px;
                flex-shrink: 0; margin-top: 4px;
            }
            .np-info-text { flex: 1; min-width: 0; }
            .np-title {
                font-size: var(--spf-text-xl, 22px); font-weight: 900; line-height: 1.2;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .np-artist {
                font-size: var(--spf-text-md, 15px); color: rgba(var(--spf-on-art-rgb), 0.7); margin-top: 2px;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .np-like {
                flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%;
                border: 2px solid rgba(var(--spf-on-art-rgb), 0.7); background: transparent;
                color: rgba(var(--spf-on-art-rgb), 0.8); cursor: pointer;
                display: flex; align-items: center; justify-content: center; padding: 0;
                transition: all 0.15s ease;
            }
            .np-like svg { width: 18px; height: 18px; fill: currentColor; }
            .np-like.liked {
                background: var(--spf-brand);
                border-color: var(--spf-brand);
                color: var(--spf-on-brand);
            }

            /* Progress */
            .np-progress { flex-shrink: 0; margin-top: 20px; }
            .np-bar {
                position: relative; height: 5px; border-radius: 3px;
                background: rgba(var(--spf-on-art-rgb), 0.28); cursor: pointer;
            }
            .np-bar-fill {
                position: absolute; top: 0; left: 0; height: 100%;
                background: var(--spf-on-art); border-radius: 3px; width: 0%;
            }
            .np-times {
                display: flex; justify-content: space-between;
                font-size: var(--spf-text-xs, 11px); color: rgba(var(--spf-on-art-rgb), 0.65); margin-top: 6px;
                font-variant-numeric: tabular-nums;
            }

            /* Controls */
            .np-controls {
                display: flex; align-items: center; justify-content: space-between;
                flex-shrink: 0; margin-top: 18px;
            }
            .ctrl-btn {
                background: none; border: none; color: var(--spf-on-art); cursor: pointer;
                display: flex; align-items: center; justify-content: center; padding: 8px;
            }
            .ctrl-btn svg { width: 30px; height: 30px; fill: currentColor; }
            .ctrl-btn.active { color: var(--spf-brand-text); }
            .ctrl-btn.active::after {
                content: ''; display: block; position: absolute;
            }
            .np-play {
                width: 68px; height: 68px; border-radius: 50%;
                background: var(--spf-on-art); color: var(--spf-on-art-inverse); border: none; cursor: pointer;
                display: flex; align-items: center; justify-content: center;
                box-shadow: 0 6px 16px rgba(var(--spf-shadow-rgb), 0.35);
                transition: transform 0.12s ease;
            }
            .np-play:active { transform: scale(0.94); }
            .np-play svg { width: 34px; height: 34px; fill: var(--spf-on-art-inverse); }

            /* Bottom actions */
            .np-bottom {
                display: flex; align-items: center; justify-content: space-between;
                flex-shrink: 0; margin-top: 22px;
            }
            .np-device {
                display: flex; align-items: center; gap: 8px;
                background: none; border: none; cursor: pointer; padding: 0;
                color: rgba(var(--spf-on-art-rgb), 0.85); max-width: 70%;
            }
            .np-device.connected { color: var(--spf-brand-text); }
            .np-device svg { width: 20px; height: 20px; fill: currentColor; flex-shrink: 0; }
            .np-device-name {
                font-size: var(--spf-text-base, 13.5px); font-weight: 700;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
        `}constructor(){super(),this.visible=!1,this._swiping=!1,this._committing=!1,this._player=new q(this,{isActive:()=>!!this.visible}),this._seenState=null,this._np=new Lt(this,{interval:500,isActive:()=>!!this.visible,renderProgress:t=>this._renderProgress(t)}),this._onArtMove=this._onArtMove.bind(this),this._onArtUp=this._onArtUp.bind(this)}disconnectedCallback(){super.disconnectedCallback(),this._cleanupSwipeListeners(),this._commitTimer&&clearTimeout(this._commitTimer),this._commitResetTimer&&clearTimeout(this._commitResetTimer)}shouldUpdate(t){return this.visible||t.has("visible")||t.has("playerController")||!this.hasUpdated}updated(t){let e=this._player.state,i=e!==this._seenState;if(this._seenState=e,t.has("visible")&&this.visible){let s=this._np.track?.id;s&&this.playerController?.checkTrackFavorites(s)}if((i||t.has("visible")&&this.visible)&&this._updateAccent(this._np.artUrl()),this._committing&&i){this._committing=!1,this._fired=!1,this._commitTimer&&(clearTimeout(this._commitTimer),this._commitTimer=null),this._commitResetTimer&&(clearTimeout(this._commitResetTimer),this._commitResetTimer=null);let s=this.shadowRoot.getElementById("np-track");s&&(s.style.transition="none",s.style.transform="translateX(0)")}}_renderProgress({position:t,duration:e,held:i}){let s=this.shadowRoot?.getElementById("np-bar-fill"),n=this.shadowRoot?.getElementById("np-time-cur");if(i){s&&(s.style.width="0%"),n&&(n.textContent="0:00");return}let a=this.shadowRoot?.getElementById("np-time-rem");s&&(s.style.width=e?`${Math.min(100,t/e*100)}%`:"0%"),n&&(n.textContent=Tt(t)),a&&(a.textContent=e?`-${Tt(e-t)}`:"--:--")}_handleSeek(t){let e=t.currentTarget.getBoundingClientRect(),i=this._np.seekRatio((t.clientX-e.left)/e.width);if(i===null)return;let s=this.shadowRoot.getElementById("np-bar-fill");s&&(s.style.width=`${i*100}%`)}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_playPause(){w("medium"),this._np.playPause()}_next(){w("light"),this._np.next()}_prev(){w("light"),this._np.prev({allowRestart:!0})}_updateAccent(t){if(t!==this._accentArt){if(this._accentArt=t,!t){this._applyAccent([40,40,48]);return}wr(t).then(e=>{this._accentArt===t&&this._applyAccent(e||[40,40,48])})}}_applyAccent([t,e,i]){this.style.setProperty("--np-r",String(t)),this.style.setProperty("--np-g",String(e)),this.style.setProperty("--np-b",String(i))}_cleanupSwipeListeners(){window.removeEventListener("pointermove",this._onArtMove),window.removeEventListener("pointerup",this._onArtUp),window.removeEventListener("pointercancel",this._onArtUp)}_onArtDown(t){if(this._swiping||this._committing||(this._track=this.shadowRoot.getElementById("np-track"),!this._track))return;this._startX=t.clientX,this._startY=t.clientY,this._dx=0,this._hLock=!1,this._swiping=!0;let e=this.shadowRoot.querySelector(".np-card.is-cur");this._step=(e?e.offsetWidth:this._track.offsetWidth*.8)+28,this._track.style.transition="none",window.addEventListener("pointermove",this._onArtMove,{passive:!1}),window.addEventListener("pointerup",this._onArtUp),window.addEventListener("pointercancel",this._onArtUp)}_onArtMove(t){if(!this._swiping||!this._track)return;let e=t.clientX-this._startX,i=t.clientY-this._startY;if(!this._hLock){if(Math.abs(e)<8&&Math.abs(i)<8)return;if(Math.abs(i)>Math.abs(e)){this._endSwipe(!1);return}this._hLock=!0}t.preventDefault(),this._dx=e,this._track.style.transform=`translateX(${e}px)`}_onArtUp(){if(!this._swiping||!this._track)return;if(!this._hLock){this._endSwipe(!1);return}let t=this._dx,e=this._step||300,i=e*.5;if(t<=-i)return this._commit("next",e);if(t>=i)return this._commit("prev",e);this._endSwipe(!0)}_endSwipe(t){this._cleanupSwipeListeners(),this._swiping=!1;let e=this._track;e&&(e.style.transition=t?"transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)":"none",e.style.transform="translateX(0)")}_commit(t,e){this._cleanupSwipeListeners(),this._swiping=!1,this._committing=!0,this._fired=!1;let i=this._track,s=!!this.shadowRoot.querySelector(t==="next"?".np-card.is-next":".np-card.is-prev"),n=()=>{this._fired||(this._fired=!0,w("light"),t==="next"?this._np.next():this._np.prev({allowRestart:!1}))};if(s&&i){let a=t==="next"?-e:e;i.style.transition="transform 0.26s cubic-bezier(0.16, 1, 0.3, 1)",i.style.transform=`translateX(${a}px)`,i.addEventListener("transitionend",n,{once:!0}),this._commitTimer=setTimeout(n,320)}else i&&(i.style.transition="transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",i.style.transform="translateX(0)"),n();this._commitResetTimer=setTimeout(()=>{if(!this._committing)return;this._committing=!1;let a=this.shadowRoot.getElementById("np-track");a&&(a.style.transition="none",a.style.transform="translateX(0)")},1300)}_toggleShuffle(){w("light"),this._np.toggleShuffle()}_toggleLike(){w("success"),this._np.toggleLike()}_cycleRepeat(){w("light"),this._np.cycleRepeat()}_openDevices(){this.dispatchEvent(new CustomEvent("open-devices",{bubbles:!0,composed:!0}))}_openQueue(){this.dispatchEvent(new CustomEvent("open-queue",{bubbles:!0,composed:!0}))}_openMenu(){let t=this._np.track;t&&j(this,t,{context:{surface:"nowplaying",sourceUri:this._np.contextUri}})}render(){let t=this._np,e=t.artUrl(),i=t.track?.name||"Nothing playing",s=t.artistLine,{isPlaying:n,isShuffle:a,isLiked:o,repeat:l}=t,h=t.deviceName||"This device",d=!!t.deviceName,p=t.contextName||"Now Playing",g=this.playerController?.peekPrev?.()?.album?.images?.[0]?.url||"",f=this.playerController?.peekNext?.()?.album?.images?.[0]?.url||"";return c`
            <div class="np">
                <div class="np-bg"></div>
                <div class="np-bg-overlay"></div>

                <div class="np-header">
                    <button class="icon-btn" @click=${this._close} aria-label="Close">
                        <svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z"/></svg>
                    </button>
                    <div class="np-context">${p}</div>
                    <button class="icon-btn" @click=${this._openMenu} aria-label="More">
                        <svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>
                    </button>
                </div>

                <div class="np-art-wrap">
                    <div class="np-track" id="np-track" @pointerdown=${this._onArtDown}>
                        ${g?c`<div class="np-card is-prev" style="background-image: url('${g}')"></div>`:""}
                        <div class="np-card is-cur" style="${e?`background-image: url('${e}')`:""}"></div>
                        ${f?c`<div class="np-card is-next" style="background-image: url('${f}')"></div>`:""}
                    </div>
                </div>

                <div class="np-info">
                    <div class="np-info-text">
                        <div class="np-title" title="${i}">${i}</div>
                        <div class="np-artist" title="${s}">${s}</div>
                    </div>
                    <button class="np-like ${o?"liked":""}" @click=${this._toggleLike} aria-label="Like">
                        ${o?lt:ne}
                    </button>
                </div>

                <div class="np-progress">
                    <div class="np-bar" @click=${this._handleSeek}>
                        <div class="np-bar-fill" id="np-bar-fill"></div>
                    </div>
                    <div class="np-times">
                        <span id="np-time-cur">0:00</span>
                        <span id="np-time-rem">--:--</span>
                    </div>
                </div>

                <div class="np-controls">
                    <button class="ctrl-btn ${a?"active":""}" @click=${this._toggleShuffle} aria-label="Shuffle">
                        ${Ge()}
                    </button>
                    <button class="ctrl-btn" @click=${this._prev} aria-label="Previous">
                        ${Qe()}
                    </button>
                    <button class="np-play" @click=${this._playPause} aria-label="${n?"Pause":"Play"}">
                        ${ot(n)}
                    </button>
                    <button class="ctrl-btn" @click=${this._next} aria-label="Next">
                        ${Ye()}
                    </button>
                    <button class="ctrl-btn ${l!=="off"?"active":""}" @click=${this._cycleRepeat} aria-label="Repeat">
                        ${l==="one"?c`<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4zm-4-2v-3.5h-.5l-1.5.5v.75l1.1-.35V15z"/></svg>`:c`<svg viewBox="0 0 24 24"><path d="M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z"/></svg>`}
                    </button>
                </div>

                <div class="np-bottom">
                    <button class="np-device ${d?"connected":""}" @click=${this._openDevices} aria-label="Devices">
                        <svg viewBox="0 0 24 24"><path d="M4 6h16v9H4V6zm0 11h16v2H4v-2zM2 4v13h20V4H2z" fill="none"/><path d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h5v2h8v-2h5c1.1 0 1.99-.9 1.99-2L23 5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/></svg>
                        <span class="np-device-name">${h}</span>
                    </button>
                    <button class="icon-btn" @click=${this._openQueue} aria-label="Queue" style="width:auto;">
                        <svg viewBox="0 0 24 24"><path d="M3 10h11v2H3v-2zm0-4h11v2H3V6zm0 8h7v2H3v-2zm13-1v5.55c-.3-.17-.64-.3-1-.36-1.1-.18-2.13.61-2.13 1.71 0 1.1 1.03 1.89 2.13 1.71.96-.16 1.87-1.13 1.87-2.61V8h4V6h-5v7z"/></svg>
                    </button>
                </div>
            </div>
        `}};customElements.define("spotifyx-now-playing-mobile",rs);var ns=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},devices:{type:Array},playerController:{attribute:!1},loading:{type:Boolean},volumeStep:{type:Number}}}static get styles(){return[Ze,ni,m`
            /* --- Active device card --- */
            .card {
                background: var(--spf-bg-input);
                border-radius: 12px;
                padding: 16px;
                flex-shrink: 0;
            }
            .card-top { display: flex; align-items: center; gap: 12px; }
            .card-name {
                flex: 1; min-width: 0;
                font-size: var(--spf-text-xl, 22px); font-weight: 900;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .spk {
                flex-shrink: 0;
                width: 40px; height: 40px;
                color: var(--spf-brand-text);
            }
            .spk svg { width: 100%; height: 100%; }
            /* A custom icon from devices.icons (deviceIconFor). */
            .spk img { display: block; width: 100%; height: 100%; }
            .spk ha-icon { display: flex; --mdc-icon-size: 40px; }

            .card-sub {
                display: flex; align-items: center; gap: 8px;
                margin-top: 6px;
                color: var(--spf-brand-text);
                font-size: var(--spf-text-base, 13.5px); font-weight: 700;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .card-sub svg { width: 16px; height: 16px; flex-shrink: 0; fill: currentColor; }
            .card-sub span { overflow: hidden; text-overflow: ellipsis; }

            .vol-row { display: flex; align-items: center; gap: 12px; margin-top: 18px; }
            .vol-row svg { width: 22px; height: 22px; fill: rgba(var(--spf-ink-rgb), 0.8); flex-shrink: 0; }
            /* The -/+ icons are tap targets: one tap nudges the volume by volumeStep. */
            .vol-btn {
                background: none; border: none; padding: 8px; margin: -8px; cursor: pointer;
                display: flex; align-items: center; justify-content: center; border-radius: 50%;
                color: inherit; -webkit-tap-highlight-color: transparent; flex-shrink: 0;
            }
            .vol-btn:active { background: rgba(var(--spf-ink-rgb), 0.12); }
            .vol-btn:active svg { fill: var(--spf-brand-text); }
            .vol-row.disabled .vol-btn { cursor: default; pointer-events: none; }

            input[type="range"] {
                -webkit-appearance: none; appearance: none;
                flex: 1; height: 6px; border-radius: 3px;
                background: var(--spf-track-bg); outline: none; margin: 0; cursor: pointer;
            }
            input[type="range"]::-webkit-slider-thumb {
                -webkit-appearance: none; appearance: none;
                width: 16px; height: 16px; border-radius: 50%;
                background: var(--spf-thumb); border: none; cursor: pointer;
            }
            input[type="range"]::-moz-range-thumb {
                width: 16px; height: 16px; border-radius: 50%;
                background: var(--spf-thumb); border: none; cursor: pointer;
            }

            .vol-row.disabled input[type="range"] { opacity: 0.4; cursor: default; }
            .vol-row.disabled input[type="range"]::-webkit-slider-thumb { cursor: default; }
            .vol-row.disabled input[type="range"]::-moz-range-thumb { cursor: default; }
            .vol-hint {
                margin-top: 8px;
                font-size: var(--spf-text-sm, 12px);
                color: var(--spf-text-sub);
                text-align: center;
            }

            /* --- Device list --- */
            .list {
                margin-top: 8px;
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                flex: 1; min-height: 0;
            }
            .more {
                display: flex; align-items: center; justify-content: center; gap: 8px;
                margin-top: 6px; padding: 14px;
                color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); font-weight: 700;
                background: none; border: none; cursor: pointer; width: 100%;
                border-top: 1px solid rgba(var(--spf-ink-rgb), 0.08);
            }
            .more svg { width: 18px; height: 18px; fill: currentColor; }
        `]}constructor(){super(),this.visible=!1,this.devices=[],this.loading=!1,this.volumeStep=2,this._volDragging=!1,this._player=new q(this,{isActive:()=>this.visible}),this._vol=new Dt(this,{send:t=>this.dispatchEvent(new CustomEvent("volume-change",{detail:t/100,bubbles:!0,composed:!0})),getConfig:()=>this._config()?.devices?.volume})}_config(){return this.playerController?.config||null}get _state(){return this._player.state}_displayedVolume(){return Math.round(this._vol.displayed(this._state?.volume??0))}updated(){if(this.visible&&!this._volDragging){let t=this.shadowRoot.getElementById("vol-slider");if(t){let e=this._displayedVolume();t.value=String(e),this._sliderFill(t,e)}}}_volLow(){return c`<svg viewBox="0 0 24 24"><path d="M7 9v6h4l5 5V4l-5 5H7z"/></svg>`}_volHigh(){return c`<svg viewBox="0 0 24 24"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0014 7.97v8.05A4.5 4.5 0 0016.5 12zM14 3.23v2.06a7 7 0 010 13.42v2.06a9 9 0 000-17.54z"/></svg>`}_activeDevice(){let t=this._state?.activeDevice;if(t){let i=(this.devices||[]).find(s=>s.name===t);return{name:t,type:i?.type||"Speaker",id:i?.id,supportsVolume:i?.supportsVolume}}let e=(this.devices||[]).find(i=>i.isActive);return e?{name:e.name,type:e.type,id:e.id,supportsVolume:e.supportsVolume}:null}_nowPlayingLine(){let t=this._state?.track;if(!t)return"";let e=t.artists?.map(i=>i.name).join(", ")||"";return e?`${t.name} \u2014 ${e}`:t.name}_sliderFill(t,e){t.style.background=`linear-gradient(to right, var(--spf-brand) ${e}%, var(--spf-track-bg) ${e}%)`}_onVolInput(t){this._volDragging=!0;let e=Number(t.target.value);this._sliderFill(t.target,e),this._vol.input(e)}_onVolStep(t){let e=this.shadowRoot.getElementById("vol-slider"),i=e?Number(e.value):this._displayedVolume(),s=kr(i,t,this.volumeStep);s!==Math.round(i)&&(w("light"),e&&(e.value=String(s),this._sliderFill(e,s)),this._vol.input(s))}_onVolCommit(t){this._volDragging=!1,this._vol.commit(Number(t.target.value))}_select(t){if(t.isActive||t.name===this._state?.activeDevice){this._close();return}w("medium"),this.dispatchEvent(new CustomEvent("device-selected",{detail:t,bubbles:!0,composed:!0}))}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_openManager(){this.dispatchEvent(new CustomEvent("open-manager",{bubbles:!0,composed:!0}))}render(){let t=this._activeDevice(),e=t?.supportsVolume===!1,i=this._displayedVolume(),s=this._nowPlayingLine(),n=this._config(),a=(this.devices||[]).filter(o=>!(o.isActive||t&&o.name===t.name));return c`
            <spotifyx-bottom-sheet .visible=${this.visible}>
                <h2 class="title">Connect</h2>

                ${t?c`
                    <div class="card">
                        <div class="card-top">
                            <div class="card-name">${t.name}</div>
                            <div class="spk">${de(t,n,Ke)}</div>
                        </div>
                        ${s?c`
                            <div class="card-sub">${Xe}<span>${s}</span></div>
                        `:""}
                        <div class="vol-row ${e?"disabled":""}">
                            <button class="vol-btn" aria-label="Volume down" ?disabled=${e}
                                    @click=${()=>this._onVolStep(-1)}>${this._volLow()}</button>
                            <input id="vol-slider" type="range" min="0" max="100" value=${String(i)}
                                   ?disabled=${e}
                                   style="background: linear-gradient(to right, var(--spf-brand) ${i}%, var(--spf-track-bg) ${i}%);"
                                   @input=${this._onVolInput} @change=${this._onVolCommit}>
                            <button class="vol-btn" aria-label="Volume up" ?disabled=${e}
                                    @click=${()=>this._onVolStep(1)}>${this._volHigh()}</button>
                        </div>
                        ${e?c`<div class="vol-hint">Volume is controlled on the device</div>`:""}
                    </div>
                `:""}

                <div class="list">
                    ${this.loading&&a.length===0?c`<div class="empty">Scanning for devices…</div>`:a.length?a.map(o=>ri(o,{onSelect:l=>this._select(l),icon:de(o,n),subtitle:c`${o.type||"Spotify Connect"}`})):c`<div class="empty">No other devices found.</div>`}

                    <button class="more" @click=${this._openManager}>
                        ${Et()}
                        Manage devices
                    </button>
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-connect-panel",ns);var as=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},playerController:{type:Object},_tab:{type:String,state:!0}}}static get styles(){return[re,F,m`
            :host { display: contents; }

            .q-head { flex-shrink: 0; margin-bottom: 8px; }
            .q-title { font-size: var(--spf-text-2xl, 26px); font-weight: 900; }
            .q-sub {
                font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-sub); margin-top: 2px;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .q-sub b { color: var(--spf-text-main); font-weight: 700; }

            .q-scroll {
                flex: 1; min-height: 0;
                overflow-y: auto; -webkit-overflow-scrolling: touch;
                margin: 0 -4px;
            }

            .row {
                display: flex; align-items: center; gap: 14px;
                padding: 10px 4px; cursor: pointer;
            }
            .art {
                width: 52px; height: 52px; border-radius: 4px; flex-shrink: 0;
                background-size: cover; background-position: center;
                background-color: var(--spf-skeleton-bg);
            }
            .meta { flex: 1; min-width: 0; }
            .name {
                font-size: var(--spf-text-md, 15px); font-weight: 700; color: var(--spf-text-main);
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                display: flex; align-items: center; gap: 8px;
            }
            .sub {
                font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-sub); margin-top: 2px;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .row.now .name { color: var(--spf-brand-text); }
            .eq { width: 16px; height: 16px; flex-shrink: 0; display: inline-flex; }
            .eq svg { width: 100%; height: 100%; fill: var(--spf-brand-text); }

            .np-toggle {
                flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%;
                background: var(--spf-inverse-bg); color: var(--spf-on-inverse); border: none; cursor: pointer;
                display: flex; align-items: center; justify-content: center;
            }
            .np-toggle:active { transform: scale(0.94); }
            .np-toggle svg { width: 22px; height: 22px; fill: var(--spf-on-inverse); }

            .row-menu-btn {
                flex-shrink: 0; width: 40px; height: 40px;
                background: transparent; border: none; cursor: pointer;
                display: flex; align-items: center; justify-content: center;
                color: var(--spf-text-sub);
            }
            .row-menu-btn:hover { color: var(--spf-text-main); }
            .row-menu-btn svg { fill: currentColor; }

            .empty { text-align: center; color: var(--spf-text-sub); padding: 40px 0; font-size: var(--spf-text-base, 13.5px); }

            /* Bottom tab switch */
            .tabs {
                flex-shrink: 0; display: flex; gap: 10px; padding-top: 14px;
            }
            .tab {
                flex: 1; padding: 12px; border-radius: 8px; cursor: pointer;
                background: rgba(var(--spf-ink-rgb), 0.08); color: var(--spf-text-sub);
                border: none; font-size: var(--spf-text-base, 13.5px); font-weight: 700; text-align: center;
                transition: color 0.15s ease, background 0.15s ease;
            }
            .tab.active { background: rgba(var(--spf-ink-rgb), 0.18); color: var(--spf-text-main); }
        `]}constructor(){super(),this.visible=!1,this._tab="queue",this._player=new q(this,{isActive:()=>!!this.visible})}get _state(){return this._player.state}shouldUpdate(t){return this.visible||t.has("visible")||t.has("playerController")||!this.hasUpdated}_eqIcon(){return this._state?.isPlaying?c`<span class="eq">${W(16)}</span>`:c`<span class="eq">${Xe}</span>`}_context(){return this.playerController?.sourceAttributes?.().media_playlist||""}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_setTab(t){this._tab!==t&&(this._tab=t,t==="recent"?this.playerController?.refreshRecent():this.playerController?.refreshQueue())}_togglePlay(t){t.stopPropagation(),w("medium"),this.playerController?.pause()}_playTrack(t){t&&(w("light"),this.playerController?.playTrackFromQueue(t))}_trackMenu(t,e){t.stopPropagation(),j(this,e,{anchorEl:t.currentTarget,context:{surface:"queue",sourceUri:this.playerController?.sourceContextUri()||null}})}_row(t,{now:e=!1}={}){return li(t,{variant:"panel",active:e,onClick:()=>e?null:this._playTrack(t),titleIcon:e?this._eqIcon():null,trailing:e?c`
                <button class="np-toggle" @click=${this._togglePlay} aria-label="${this._state?.isPlaying?"Pause":"Play"}">
                    ${ot(this._state?.isPlaying)}
                </button>
            `:c`
                <button class="row-menu-btn" @click=${i=>this._trackMenu(i,t)} aria-label="More options">
                    ${M}
                </button>
            `})}_renderQueueTab(){let t=this._state?.track,e=this._state?.queue||[];return c`
            ${t?this._row(t,{now:!0}):""}
            ${e.length?e.map(i=>this._row(i)):c`<div class="empty">Nothing queued up next.</div>`}
        `}_renderRecentTab(){let t=this._state?.recentTracks||[];return t.length?c`${t.map(e=>this._row(e.track||e))}`:c`<div class="empty">No recently played tracks.</div>`}render(){let t=this._context();return c`
            <spotifyx-bottom-sheet .visible=${this.visible}>
                <div class="q-head">
                    <div class="q-title">Queue</div>
                    ${t?c`<div class="q-sub">Playing <b>${t}</b></div>`:""}
                </div>

                <div class="q-scroll">
                    ${this._tab==="queue"?this._renderQueueTab():this._renderRecentTab()}
                </div>

                <div class="tabs">
                    <button class="tab ${this._tab==="queue"?"active":""}" @click=${()=>this._setTab("queue")}>Queued</button>
                    <button class="tab ${this._tab==="recent"?"active":""}" @click=${()=>this._setTab("recent")}>Recently Played</button>
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-queue-panel",as);var os=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},accounts:{type:Array},activeEntity:{type:String},currentImage:{type:String}}}static get styles(){return[Ze,m`
            .list {
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                flex: 1; min-height: 0;
            }
            .row {
                display: flex; align-items: center; gap: 16px;
                padding: 12px 4px;
                cursor: pointer;
            }
            .av {
                width: 48px; height: 48px; border-radius: 50%; flex-shrink: 0;
                background-size: cover; background-position: center;
                background-color: var(--spf-art-placeholder);
                display: flex; align-items: center; justify-content: center;
                color: rgba(var(--spf-ink-rgb), 0.85);
            }
            .av svg { width: 28px; height: 28px; fill: currentColor; }
            .row-text { min-width: 0; flex: 1; }
            .row-name {
                font-size: var(--spf-text-lg, 17px); font-weight: 700; color: var(--spf-text-main);
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .row.active .row-name { color: var(--spf-brand-text); }
            .badge {
                flex-shrink: 0;
                font-size: var(--spf-text-sm, 12px); font-weight: 700;
                color: var(--spf-on-brand); background: var(--spf-brand);
                padding: 3px 10px; border-radius: 999px;
            }
        `]}constructor(){super(),this.visible=!1,this.accounts=[],this.activeEntity="",this.currentImage=""}_imageFor(t,e){return t.image||(e?this.currentImage:"")||""}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_select(t,e){if(e){this._close();return}w("medium"),this.dispatchEvent(new CustomEvent("account-selected",{detail:t,bubbles:!0,composed:!0}))}render(){let t=this.accounts||[];return c`
            <spotifyx-bottom-sheet .visible=${this.visible}>
                <h2 class="title">Switch account</h2>
                <div class="list">
                    ${t.length?t.map(e=>{let i=e.entity===this.activeEntity,s=this._imageFor(e,i);return c`
                            <div class="row ${i?"active":""}" @click=${()=>this._select(e,i)}>
                                <div class="av" style=${s?`background-image: url('${s}')`:""}>
                                    ${s?"":je}
                                </div>
                                <div class="row-text">
                                    <div class="row-name">${e.name||e.entity}</div>
                                </div>
                                ${i?c`<span class="badge">Current</span>`:""}
                            </div>`}):c`<div class="empty">No accounts configured.</div>`}
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-account-panel",os);var Yr=m`
    :host { display: block; }

    /* Moved from sharedStyles (home is their only consumer: the artist page's
       rails pass their own header and no scroll button, and never expand).
       First in this sheet, so their place in the cascade is unchanged. */
    .section-title { font-size: var(--spf-text-lg, 17px); font-weight: 700; margin-bottom: 16px; margin-top: 32px; }
    .section-title:first-child { margin-top: 0; }
    .section-header .section-title { margin: 0; }

    .section-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(125px, 1fr)); gap: 20px; }

    .scroll-btn {
        position: absolute; top: 45%; transform: translateY(-50%); z-index: 2;
        background: rgba(var(--spf-scrim-rgb), 0.7); color: var(--spf-on-media); border: none; border-radius: 50%;
        width: 32px; height: 32px; cursor: pointer;
        display: flex; align-items: center; justify-content: center;
        opacity: 0; transition: opacity 0.3s; right: -10px;
    }
    .carousel-wrapper:hover .scroll-btn { opacity: 1; }

    /* Tighten the gap above the first home section (Pinned) on mobile + desktop.
       The page already pads down past the header; the extra scroll-content top
       padding + first section margin pushed content too far down. */
    .scroll-content { padding-top: 0; }
    .home-section:first-child .section-header,
    .home-section:first-child .section-title { margin-top: 0; }

    /* --- Native-style pinned grid (mobile): 2 columns, up to 4 rows, then it
       slides sideways as a snapping carousel. --- */
    .pinned-grid-mobile {
        display: grid;
        grid-auto-flow: column;
        grid-template-rows: repeat(4, 56px);
        grid-auto-columns: calc((100% - 10px) / 2);
        gap: 8px 10px;
        overflow-x: auto;
        overflow-y: hidden;
        scroll-snap-type: x mandatory;
        scroll-behavior: smooth;
        scrollbar-width: none;
        padding-bottom: 4px;
    }
    .pinned-grid-mobile::-webkit-scrollbar { display: none; }
    .pinned-grid-mobile .recent-pill {
        width: 100%;
        height: 56px;
        scroll-snap-align: start;
    }
    .pinned-grid-mobile .recent-pill-img { width: 56px; height: 56px; }

    /* --- Global Pills Grid --- */
    .recent-grid-layout {
        display: grid; grid-template-rows: repeat(2, 1fr); 
        grid-auto-flow: column; grid-auto-columns: 180px; 
        gap: 12px; overflow-x: auto; padding-bottom: 16px; 
        scroll-behavior: smooth; scrollbar-width: none;
    }
    .recent-grid-layout::-webkit-scrollbar { display: none; }

    .recent-pill {
        display: flex; align-items: center;
        background: var(--spf-bg-card); border-radius: 4px;
        
        /* FIX: Height is already set here, but ensure flex-shrink doesn't collapse it */
        height: 64px; 
        flex-shrink: 0;
        
        overflow: hidden; 
        transition: background 0.2s, transform 0.1s ease;
        cursor: pointer; border: 1px solid transparent;
        box-sizing: border-box;
    }
    @media (hover: hover) { .recent-pill:hover { background: var(--spf-bg-card-hover); border-color: var(--spf-border); } }
    .recent-pill:active { background: var(--spf-bg-card-hover); transform: scale(0.98); }
    
    .recent-pill-img { width: 64px; height: 64px; background-size: cover; background-position: center; flex-shrink: 0; }
    .recent-pill-text {
        flex: 1; min-width: 0;
        font-size: var(--spf-text-base, 13.5px); font-weight: 700; color: var(--spf-text-main);
        padding: 0 12px; white-space: normal; line-height: 1.3;
        display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
    }
    /* Now-playing visualizer pinned to the far right of the pill. */
    .pill-eq {
        flex-shrink: 0; margin-left: auto; padding-right: 12px;
        display: flex; align-items: center;
    }

    @media (max-width: 768px) {
        .recent-grid-layout { grid-auto-columns: 160px; margin-left: -16px; margin-right: -16px; padding-left: 16px; padding-right: 16px; }
        .recent-pill { height: 56px; }
        .recent-pill-img { width: 56px; height: 56px; }
        .recent-pill-text { font-size: var(--spf-text-sm, 12px); }
    }

    /* Skeleton styles (.skeleton-pulse, @keyframes pulse, .card-*-sk) live in
       shared-styles.js, which spotifyx-home also imports. */
`;var O=Object.freeze({list:"list",card:"card",discography:"discography"}),xa={playlist:"Playlist",album:"Album",track:"Song"};function N(r,t=r?.type,e=O.list){if(!r)return"";if(e===O.card&&r.subtitle)return r.subtitle;if(t==="artist")return"Artist";if(e===O.discography&&t==="album"){let a=r.release_date?r.release_date.split("-")[0]:"",o=r.album_type?r.album_type.charAt(0).toUpperCase()+r.album_type.slice(1):"Album";return a?`${a} \u2022 ${o}`:o}let i=e!==O.card,s=t==="playlist"?r.owner?.display_name||r.owner?.name||(i?"Spotify":""):Array.isArray(r.artists)?r.artists.map(a=>a?.name).filter(Boolean).join(", "):"",n=i?xa[t]:null;return n?s?`${n} \u2022 ${s}`:n:s}var Wr=c`<svg width="24" height="24" fill="var(--spf-text-sub)" viewBox="0 0 24 24"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>`;function ht(r,t=r?.type,{onClick:e=null,subtitle:i,trailing:s=null,playing:n=!1,name:a=r?.name||"",fallbackArt:o=!0}={}){let l=U(r,t,A);return c`
        <div class="row" @click=${e}>
            <div class="art ${t==="artist"?"circle":""} ${!l&&o?"art-fallback":""}" style="${l?`background-image: url('${l}')`:""}"></div>
            <div class="info">
                <div class="name ${n?"playing":""}" title="${a}">${a}</div>
                <div class="sub">${ae(r)}${i??N(r,t)}</div>
            </div>
            ${s||""}
        </div>
    `}function Ot(r){return c`${Array.from({length:r},()=>c`
        <div class="skel skeleton-pulse"><div class="art"></div><div class="skel-lines"><div></div><div></div></div></div>`)}`}function G(r){return c`<div class="empty">${r}</div>`}function wa(r){r.stopPropagation();let t=r.currentTarget.closest(".carousel-wrapper"),e=t?t.querySelector(".carousel-layout"):null;e&&e.scrollBy({left:e.clientWidth*.75,behavior:"smooth"})}var hi=Object.freeze({sectionClass:"artist-section",skeletons:5,scrollButton:!1});function zt({title:r,id:t,items:e=null,type:i,onItem:s,subtitle:n,expanded:a=!1,onToggle:o,seeAll:l,header:h,sectionClass:d="home-section",skeletons:p=6,roundSkeletons:g=i==="artist",scrollButton:f=!0,emptyText:u="No content found."}){let v=!!e&&e.length>0,x;return e===null?x=Array(p).fill(0).map(()=>ls(g)):e.length===0?x=c`<div style="padding:20px; opacity:0.5; white-space:nowrap;">${u}</div>`:x=e.map(b=>{let y=b.type||b._fallbackType||i;if(!n)return ci(b,y,P=>s(b,y,void 0,P));let S=n(b,y);return ci({...b,subtitle:S},y,P=>s(b,y,S,P))}),c`
        <section class="${d}" data-section-id="${t??C}">
            ${h??c`
            <div class="section-header">
                <div style="display: flex; align-items: center;">
                    <h3 class="section-title">${r}</h3>
                    ${o?c`<button class="icon-btn expand-btn" @click=${o} aria-label="Toggle View" style="background:none; border:none; color:var(--spf-text-sub); cursor:pointer; margin-left: 8px; padding: 4px; display: flex; align-items: center;">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="transform: rotate(${a?180:0}deg);">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>`:""}
                </div>
                ${v&&l?c`<button class="see-all-btn" @click=${l}>See All</button>`:c`<button class="see-all-btn" style="display:none">See All</button>`}
            </div>`}
            <div class="carousel-wrapper">
                <div class="${a?"section-grid":"carousel-layout"}" id="${t==null?C:`carousel-${t}`}" data-section="${t??C}">
                    ${x}
                </div>
                ${f?c`
                <button class="scroll-btn right" @click=${wa} style="${v&&e.length>5&&!a?"":"display:none"}">
                    <svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M9 18l6-6-6-6"/></svg>
                </button>`:""}
            </div>
        </section>
    `}function ci(r,t,e){let i=t===!0||t==="artist",s=U(r,r?.type,L),n=r.name||r.title||"Unknown",a=r.subtitle??(r.release_date?.split("-")[0]||r.type||"");return c`
        <div class="media-card interactive ${i?"artist-card":""}" 
             @click=${e}>
            <div class="media-image-wrapper">
                <div class="media-image ${s?"":"art-fallback"}" style="${s?`background-image: url('${s}');`:""} ${i?"border-radius: 50%;":""}"></div>
                ${i?"":c`
                <div class="play-btn-overlay">
                    ${V(24)}
                </div>
                `}
            </div>
            <div class="media-title" title="${n}" style="${i?"text-align: center;":""}">${n}</div>
            ${i?"":c`<div class="media-subtitle">${a}</div>`}
        </div>
    `}function Kr(r,t,e,i,s=!1,n=!1){let a=U(r,"track",A),o=r.name||"Unknown";return c`
        <div class="artist-top-track interactive">
            <div class="track-art-left ${a?"":"art-fallback"}" style="${a?`background-image: url('${a}')`:""}">
                <button class="play-btn-overlay mini" @click=${l=>{l.stopPropagation(),t(l)}}>
                    ${n?W(24):V()}
                </button>
            </div>
            <div class="track-info-middle">
                <div class="track-title" title="${o}" style="${n?"color: var(--spf-brand-text); font-weight: bold;":""}">
                    ${n?c`<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 4px; display:inline-block; vertical-align: middle;"><rect x="4" y="6" width="3" height="12"><animate attributeName="height" values="6;12;4;12;6" dur="0.8s" repeatCount="indefinite" /><animate attributeName="y" values="12;6;14;6;12" dur="0.8s" repeatCount="indefinite" /></rect><rect x="10" y="3" width="3" height="18"><animate attributeName="height" values="10;18;5;18;10" dur="0.9s" repeatCount="indefinite" /><animate attributeName="y" values="10;3;13;3;10" dur="0.9s" repeatCount="indefinite" /></rect><rect x="16" y="8" width="3" height="12"><animate attributeName="height" values="8;12;5;12;8" dur="1.1s" repeatCount="indefinite" /><animate attributeName="y" values="11;8;13;8;11" dur="1.1s" repeatCount="indefinite" /></rect></svg>`:""}
                    ${o}
                </div>
                <!-- Optional Meta info -->
            </div>
            <div class="track-actions-right">
                <button class="track-action-btn" @click=${i} style="${s?"color: var(--spf-brand-text);":""}">
                   ${at(s)}
                </button>
                <button class="track-action-btn" @click=${e}>
                     ${M}
                </button>
            </div>
        </div>
    `}function ls(r=!1){return c`
      <div class="media-card skeleton-pulse ${r?"artist-card":""}">
        <div class="media-image-wrapper">
            <div class="card-image-sk" style="${r?"border-radius:50%":""}"></div>
        </div>
        <div class="card-text-sk"></div>
        <div class="card-text-sk short"></div>
      </div>
    `}function Xr(){return c`
        <div class="artist-top-track skeleton-pulse">
            <div class="track-art-left skeleton-pulse" style="background: var(--spf-bg-card-hover);"></div>
            <div class="track-info-middle">
                <div class="card-text-sk" style="width: 40%; margin-bottom: 4px;"></div>
                <div class="card-text-sk short" style="width: 25%;"></div>
            </div>
        </div>
    `}function Jr(){return c`
        <div class="track-row skeleton-pulse" style="pointer-events: none;">
            <div class="track-num" style="width: 16px; height: 16px; background: rgba(var(--spf-ink-rgb), 0.1); border-radius: 4px;"></div>
            <div class="track-art-small" style="width: 40px; height: 40px; background: rgba(var(--spf-ink-rgb), 0.1); border-radius: 4px; margin-right: 12px;"></div>
            <div class="track-info">
                <div class="card-text-sk" style="width: 40%; margin-bottom: 6px;"></div>
                <div class="card-text-sk short" style="width: 25%;"></div>
            </div>
            <div class="track-actions-right"></div>
        </div>
    `}function Zr(r,t,e,i={}){if(!r)return"";let s=r.artists?r.artists.map(b=>b.name).join(", "):"Unknown",n=r.album?.images?.[0]?.url,a=k(r.album?.images,A)||n,o=ts(r,{artist:s}),{isPlaying:l=!1,isAlbum:h=!1,liked:d=!1,onSave:p,onQueue:g,onMenu:f}=i,u=n&&!h?c`<img src="${a}" style="width: 40px; height: 40px; border-radius: 4px; object-fit: cover;" loading="lazy" decoding="async">`:c`<div class="track-num">${t}</div>`,v=c`
        <div class="track-name" style="${l||h?"":"color: var(--spf-text-main);"}">
            ${l?c`<div class="track-eq" aria-label="Now playing"><span></span><span></span><span></span></div>`:""}
            <span class="track-name-text" title="${r.name}">${r.name}</span>
        </div>`,x=c`
        ${p?c`
            <button class="track-action-btn ${d?"is-favorite":""}" data-action="save" @click=${b=>p(b,r)}>
               ${at(d)}
            </button>`:""}
        ${g?c`
            <button class="track-action-btn" data-action="queue" @click=${b=>g(b,r)}>
               ${Hr}
            </button>`:""}
        ${f?c`
            <button class="track-action-btn" data-action="menu" @click=${b=>f(b,o)}>
                ${M}
            </button>`:""}`;return c`
        <div class="track-row interactive ${l?"playing":""}"
             data-track-id="${r.id}"
             data-uri="${r.uri}"
             @click=${e?b=>e(b,r):null}>

            ${u}

            <div class="track-info">
                ${v}
                <div class="track-artist" title="${s}">${ae(r)}${s}</div>
            </div>

            <div class="track-actions-right">
                ${x}
            </div>
        </div>
    `}function di(r=[]){let t=new Set,e=[];return r.forEach(i=>{i.track&&i.track.album&&!t.has(i.track.album.id)&&(t.add(i.track.album.id),e.push({...i.track.album,name:i.track.name,artists:i.track.artists,type:"album",uri:i.track.album.uri}))}),e}var tn=20,en=20,ka=50,Sa=6e4;function sn({replace:r=!1,offset:t=0,loaded:e=0}={}){return r?{offset:0,limit:Math.min(ka,Math.max(tn,e))}:{offset:t,limit:tn}}function rn(r,t=Date.now()){return t-(r||0)>=Sa}var $a=8;function nn(r,t=[]){if(r==null)return null;let e=Array.isArray(r)?[...r]:[],i=new Set(e.map(s=>s.id));for(let s of t||[]){if(e.length>=$a)break;!s||!s.id||i.has(s.id)||(e.push({...s,type:s.type||s._fallbackType||"album"}),i.add(s.id))}return e}async function an(r,t){return!r||!Array.isArray(t)||t.length===0?[]:(await Promise.all(t.map(async i=>{try{let s=await Ca(r,i);if(!s)return null;let n=i.title||s.name||"";return{id:i.id,type:i.type,name:n,title:n,subtitle:s.subtitle||"",image:s.image||null,uri:s.uri||`spotify:${i.type}:${i.id}`,fixed:!0}}catch(s){return console.warn(`[SpotifyBrowser] pinned: could not load ${i.type} ${i.id}:`,s?.message||s),null}}))).filter(Boolean)}async function Ca(r,t){if(t.recommended)return{image:(await r.fetchSpotifyPlus("get_playlist_cover_image",{playlist_id:t.id}))?.result?.url||null,subtitle:"By Spotify",uri:`spotify:playlist:${t.id}`};if(t.type==="album"){let i=await r.getAlbum(t.id);return i&&{name:i.name,image:k(i.images,L)||void 0,uri:i.uri,subtitle:(i.artists||[]).map(s=>s.name).join(", ")||"Album"}}if(t.type==="artist"){let i=await r.getArtist(t.id);return i&&{name:i.name,image:k(i.images,L)||void 0,uri:i.uri,subtitle:"Artist"}}if(t.type==="track"){let i=await r.getTrack(t.id);return i&&{name:i.name,image:k(i.album?.images,L)||void 0,uri:i.uri,subtitle:(i.artists||[]).map(s=>s.name).join(", ")}}let e=await r.getPlaylist(t.id);return e&&{name:e.name,image:k(e.images,L)||void 0,uri:e.uri,subtitle:e.owner?.display_name?`By ${e.owner.display_name}`:"Playlist"}}function on(){return c`
      <div class="recent-pill skeleton-pulse">
        <div class="recent-pill-img"></div>
        <div class="recent-pill-text" style="width: 60%; height: 12px; background: var(--spf-art-placeholder); border-radius: 4px;"></div>
      </div>
    `}var ln=(r,t)=>N(r,t,O.card),Aa={recent:"album",favorites:"playlist",artists:"artist",albums:"album"},cs=class extends _{static get properties(){return{hass:{type:Object},api:{type:Object},config:{type:Object},_offsets:{type:Object,state:!0},_totals:{type:Object,state:!0},_fetching:{type:Object,state:!0},_sectionData:{type:Object,state:!0},_expandedSections:{type:Object,state:!0}}}static get styles(){return[$,Yr]}constructor(){super(),this._offsets={favorites:0,artists:0,albums:0,recent:0},this._totals={favorites:null,artists:null,albums:null,recent:null},this._fetching={favorites:!1,artists:!1,albums:!1,recent:!1},this._sectionData={},this._expandedSections=new Set,this._hasLoaded=!1,this._lastRefreshAt=0,this._hassSig=void 0}firstUpdated(t){super.firstUpdated(t),this.hass&&this.api&&!this._hasLoaded&&this.loadHomeData()}disconnectedCallback(){super.disconnectedCallback(),this._clearLongPress()}shouldUpdate(t){if(t.has("hass")||t.has("api")||t.has("pinned")){if(this.hass&&this.api&&!this._hasLoaded&&this.loadHomeData(),this._hasLoaded&&this.hass&&this.pinned&&t.has("hass")){let e=t.get("hass");this.pinned.hasDataChanged(e,this.hass)&&this.fetchSectionData("pinned")}t.has("pinned")&&this.pinned&&this.fetchSectionData("pinned")}if(t.has("hass")){let e=this._hassRenderSignature(),i=e!==this._hassSig;if(this._hassSig=e,!i&&t.size===1)return!1}return!0}_hassRenderSignature(){let t=this.api?.entityId||this.config?.entity,e=rt(this.hass,t),i=e?.attributes||{};return[e?.state,i.media_content_id,i.media_context_content_id,!!this.pinned&&this.pinned.checkAvailability(),!!this.pinned&&this.pinned.canEdit()].join("|")}_onPinnedPointerDown(t){if(this._suppressClick=!1,this._clearLongPress(),t.pointerType==="mouse"&&t.button!==0)return;let e=t.target.closest(".interactive");!e||!e.closest('.home-section[data-section-id="pinned"]')||!this.pinned||!this.pinned.canEdit()||(this._lpStartX=t.clientX,this._lpStartY=t.clientY,this._longPressTimer=setTimeout(()=>{this._longPressTimer=null,this._suppressClick=!0,w("medium"),this.dispatchEvent(new CustomEvent("open-reorder",{bubbles:!0,composed:!0}))},500))}_onPinnedPointerMove(t){this._longPressTimer&&(Math.abs(t.clientX-this._lpStartX)>10||Math.abs(t.clientY-this._lpStartY)>10)&&this._clearLongPress()}_clearLongPress(){this._longPressTimer&&(clearTimeout(this._longPressTimer),this._longPressTimer=null)}_onReorderClick(t){t.stopPropagation(),this.dispatchEvent(new CustomEvent("open-reorder",{bubbles:!0,composed:!0}))}_onNavigateSection(t,e){t.stopPropagation(),this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`section:${e}`},bubbles:!0,composed:!0}))}_toggleSectionView(t,e){t.stopPropagation();let i=new Set(this._expandedSections);i.has(e)?i.delete(e):i.add(e),this._expandedSections=i}_onItemClick(t,e,i=""){if(this._suppressClick){this._suppressClick=!1;return}let s=t.id,n=t.name||t.title||"Unknown";if(s==="user-library"){this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:"likedsongs"},bubbles:!0,composed:!0}));return}if(e==="track"){let a=t.uri||`spotify:track:${s}`;this.api.playMedia(a,"track");return}s&&e?this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`${e}:${s}`,data:{title:n,type:e,subtitle:i}},bubbles:!0,composed:!0})):console.warn("[Home] Card click missing id or type:",{id:s,type:e})}_cardTemplate(t,e){let i=ln(t,e);return ci({...t,subtitle:i},e,()=>this._onItemClick(t,e,i))}_recentPillTemplate(t,e=null,i=!1){let s=t.id,n=t.uri,a=t.name||t.title||"Unknown",o=U(t,t.type,A),l=!1;return e&&t.type==="track"&&(s===e||n===`spotify:track:${e}`)&&(l=!0),c`
        <div class="recent-pill interactive" @click=${()=>this._onItemClick(t,t.type)}>
            <div class="recent-pill-img" style="background-image: url('${o}');">
                 ${l?c`<div class="play-btn-overlay mini" style="opacity: 1; background: rgba(var(--spf-scrim-rgb), 0.7);">${W(18)}</div>`:""}
            </div>
            <div class="recent-pill-text" style="${l?"color: var(--spf-brand-text); font-weight: bold;":""}">${a}</div>
            ${i?c`<div class="pill-eq" aria-label="Now playing">${W(18)}</div>`:""}
        </div>
        `}_carouselSection(t,e,i){return zt({title:t,id:e,items:i,type:Aa[e],expanded:this._expandedSections.has(e),onToggle:s=>this._toggleSectionView(s,e),seeAll:s=>this._onNavigateSection(s,e),subtitle:ln,onItem:(s,n,a)=>this._onItemClick(s,n,a)})}render(){if(!this.config)return c``;let t=window.matchMedia("(max-width: 768px)").matches,e=this._getSectionOrder();return this.pinned&&this.pinned.checkAvailability()||(e=e.filter(s=>s!=="pinned")),t?this.renderHomeMobile(e):this.renderHomeDesktop(e)}_pinnedDisplayItems(t){return nn(t,this._sectionData?.recent||[])}renderPinnedSection(t,e,i=null,s,n=!1){let a=!!this.pinned&&this.pinned.canEdit();return n?this.renderPinnedMobile(t,e,this._pinnedDisplayItems(i),s,a):(i=this._pinnedDisplayItems(i),i===null?c`
            <section class="home-section" data-section-id="${e}">
                <div class="carousel-wrapper">
                     <div class="carousel-layout" style="gap: 16px; padding-bottom: 8px;">
                        ${Array(6).fill(0).map(()=>ls())}
                     </div>
                </div>
            </section>
            `:i.length===0?"":c`
        <section class="home-section" data-section-id="${e}">
            <div class="carousel-wrapper">
                 <div class="carousel-layout" style="gap: 16px; padding-bottom: 8px;">
                    ${i.map(o=>this._cardTemplate(o,o.type||"playlist"))}
                 </div>
            </div>
        </section>
        `)}renderPinnedMobile(t,e,i,s,n){let a,o=4;if(i===null)a=Array(8).fill(0).map(()=>on());else if(i.length===0){if(!n)return"";a=c`<div style="padding: 8px 0; color: var(--secondary-text-color); font-size: var(--spf-text-base, 13.5px); opacity: 0.7;">Nothing there.</div>`}else a=i.map(l=>this._recentPillTemplate(l,s,this._isContextPlaying(l.uri))),o=Math.min(4,i.length);return c`
        <section class="home-section" data-section-id="${e}">
            <div class="pinned-grid-mobile" id="grid-${e}" data-section="${e}" style="grid-template-rows: repeat(${o}, 56px);">
                ${a}
            </div>
        </section>
        `}renderHomeDesktop(t){let e=this._sectionData||{},i=this._getPlayingTrackId(),s={pinned:this.renderPinnedSection("Pinned","pinned",e.pinned,i),recent:this._carouselSection("Recently Played","recent",e.recent),favorites:this._carouselSection("Your Favorite Playlists","favorites",e.favorites),artists:this._carouselSection("Followed Artists","artists",e.artists),albums:this._carouselSection("Your Favorite Albums","albums",e.albums)};return c`<div class="scroll-content"
            @pointerdown=${this._onPinnedPointerDown}
            @pointermove=${this._onPinnedPointerMove}
            @pointerup=${this._clearLongPress}
            @pointercancel=${this._clearLongPress}
            @pointerleave=${this._clearLongPress}
        >${t.map(n=>s[n]||"")}</div>`}_getSectionOrder(){return this.config.home?.sort||["pinned","recent","favorites","artists","albums"]}_getPlayingTrackId(){return ze(this.hass,this.api?.entityId||this.config?.entity)}_isContextPlaying(t){if(!t)return!1;let e=this.api?.entityId||this.config?.entity;if(t==="spotify:user-library"){let i=rt(this.hass,e);if(!i||i.state!=="playing")return!1;let s=i.attributes?.media_context_content_id||"";return/collection|liked/i.test(s)}return Ct(this.hass,e,t)}renderHomeMobile(t){let e=this._sectionData||{},i=this._getPlayingTrackId(),s=n=>{if(n==="recent"){let a;return e.recent?e.recent.length===0?a="No recent items.":a=e.recent.map(o=>this._recentPillTemplate(o,i,this._isContextPlaying(o.uri))):a=Array(6).fill(0).map(()=>on()),c`
                    <h3 class="section-title" style="margin-bottom:16px;">Recently Played</h3>
                    <div class="recent-grid-layout" id="grid-recent" data-section="recent" style="margin-bottom: 32px;">
                        ${a}
                    </div>
                `}else{if(n==="pinned")return this.renderPinnedSection("Pinned","pinned",e.pinned,i,!0);if(n==="favorites")return this._carouselSection("Your Playlists","favorites",e.favorites);if(n==="artists")return this._carouselSection("Your Artists","artists",e.artists);if(n==="albums")return this._carouselSection("Your Albums","albums",e.albums)}return""};return c`<div class="scroll-content"
            @pointerdown=${this._onPinnedPointerDown}
            @pointermove=${this._onPinnedPointerMove}
            @pointerup=${this._clearLongPress}
            @pointercancel=${this._clearLongPress}
            @pointerleave=${this._clearLongPress}
        >${t.map(n=>s(n))}</div>`}async loadHomeData(){if(!this.hass||!this.api)return;this._hasLoaded=!0,this._lastRefreshAt=Date.now(),this._offsets={favorites:0,artists:0,albums:0,recent:0};let t=this.pinned&&this.pinned.checkAvailability(),e=this._getSectionOrder();t||(e=e.filter(s=>s!=="pinned"));let i=e.map(s=>this.fetchSectionData(s));await Promise.allSettled(i)}async _resolveConfigPins(){if(!(!this.pinned||!this.api||this._configPinsResolved)){if(!this.pinned.hasConfigItems()){this._configPinsResolved=!0;return}try{let t=await an(this.api,this.pinned.configItems);this.pinned.setResolvedConfigPins(t),this._configPinsResolved=!0}catch(t){console.warn("[SpotifyHome] Could not resolve config pins:",t)}}}refreshSections({since:t=null}={}){if(!(!this._hasLoaded||!this.hass||!this.api)&&rn(this._lastRefreshAt)){this._lastRefreshAt=Date.now();for(let e of this._getSectionOrder())e in this._offsets&&this.fetchSectionData(e,{replace:!0,since:t})}}async fetchSectionData(t,{replace:e=!1,since:i=null}={}){if(this._fetching[t])return;if(this._fetching[t]=!0,this.requestUpdate(),t==="pinned"){await this._resolveConfigPins();let a=await this.pinned.getItems();a&&(this._sectionData={...this._sectionData,pinned:a}),this._fetching.pinned=!1,this.requestUpdate();return}let{offset:s,limit:n}=sn({replace:e,offset:this._offsets[t],loaded:this._sectionData[t]?.length||0});if(s>0&&this._totals[t]!==null&&s>=this._totals[t]){this._fetching[t]=!1;return}try{let a=null,o="playlist";if(t==="favorites")a=await this.api.getSavedPlaylists({limit:n,offset:s,...$t()}),o="playlist";else if(t==="recent"){if(s>0)return;let l=await this.api.getRecentTracks({since:i});if(l){let h=di(l.items.slice(0,en));a={items:h,total:h.length},o="album"}}else if(t==="artists"){if(s>0)return;a=await this.api.getFollowedArtists({limit:n}),o="artist"}else t==="albums"&&(a=await this.api.getSavedAlbums({limit:n,offset:s}),o="album");if(a){a.total!==void 0&&(this._totals[t]=a.total),this._offsets[t]=(e?0:s)+a.items.length;let l=e?[]:this._sectionData[t]||[],h=a.items.map(d=>({...d,_fallbackType:o}));this._sectionData={...this._sectionData,[t]:[...l,...h]}}else s===0&&!this._sectionData[t]&&(this._sectionData={...this._sectionData,[t]:[]})}catch(a){console.error(`Error fetching ${t}: `,a),this._sectionData[t]||(this._sectionData={...this._sectionData,[t]:[]})}finally{this._fetching[t]=!1,this.requestUpdate()}}};customElements.define("spotifyx-home",cs);var dt=m`
    .row {
        display: grid; grid-template-columns: var(--list-row-art, 48px) 1fr auto;
        align-items: center; gap: var(--list-row-gap, 12px); padding: 8px 16px; cursor: pointer; min-height: 64px;
    }
    @media (hover: hover) { .row:hover { background: var(--spf-hover); } }
    .art {
        width: var(--list-row-art, 48px); height: var(--list-row-art, 48px); border-radius: 4px;
        background-size: cover; background-position: center;
        background-color: var(--spf-bg-card-hover);
    }
    .art.circle { border-radius: 50%; }
    .info { min-width: 0; }
    .name { color: var(--spf-text-main); font-size: var(--spf-text-md, 15px); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .name.playing { color: var(--spf-brand-text); }
    .sub { color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); margin-top: 2px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* Skeleton rows. skeleton-pulse (shared) fills the whole row; keep it
       transparent so only the art + text-line shapes read as a skeleton. */
    .skel {
        display: grid; grid-template-columns: var(--list-row-art, 48px) 1fr; gap: var(--list-row-gap, 12px);
        align-items: center; padding: 8px 16px; min-height: 64px;
    }
    .skel.skeleton-pulse { background: transparent; }
    .skel .art { background: var(--spf-skeleton-bg); }
    .skel-lines > div { height: 12px; border-radius: 3px; background: var(--spf-skeleton-bg); }
    .skel-lines > div:first-child { width: 60%; margin-bottom: 8px; }
    .skel-lines > div:last-child { width: 35%; }

    .empty { padding: 48px 24px; text-align: center; color: var(--spf-text-sub); }
`,pi=m`
    .pills {
        position: sticky; z-index: 4;
        display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none;
        background: var(--spf-bg);
    }
    .pills::-webkit-scrollbar { display: none; }
    .pill {
        flex: 0 0 auto; border: none; cursor: pointer; white-space: nowrap;
        padding: 8px 16px; border-radius: 999px; font-size: var(--spf-text-base, 13.5px); font-weight: 700;
        background: var(--spf-bg-pill); color: var(--spf-text-main);
    }
    .pill.active { background: var(--spf-inverse-bg); color: var(--spf-on-inverse); }

    @media (max-width: 768px) {
        .pills { padding: 6px 16px 12px; }
    }
    @media (min-width: 769px) {
        .pills { top: 0; justify-content: flex-start; padding: 16px 16px 12px; }
    }
`;var Bt=class{constructor(t,{getApi:e,getIds:i,chunkSize:s=50,maxPerCheck:n=1/0,verify:a="latest",verifyMs:o=3e3,onToggled:l=null,onCorrected:h=null}){this.host=t,this._getApi=e,this._getIds=i,this._chunkSize=s,this._maxPerCheck=n,this._verify=a,this._verifyMs=o,this._onToggled=l,this._onCorrected=h,this._map={},this._seen=new Set,this._verifyTimers=new Set,t.addController(this)}get map(){return this._map}isLiked(t){return!!this._map[t]}hostDisconnected(){this._clearVerify()}reset(){this._seen=new Set}async check(){let t=this._getApi();if(!t)return;let e=this._getIds();if(!e)return;let i=this._seen,s=[...new Set(e.filter(a=>a&&!i.has(a)))].slice(0,this._maxPerCheck);if(s.length===0)return;let n=[];for(let a=0;a<s.length;a+=this._chunkSize)n.push(s.slice(a,a+this._chunkSize));await Promise.all(n.map(async a=>{a.forEach(l=>i.add(l));let o=await t.checkTrackFavorites(a);o&&typeof o=="object"&&Object.keys(o).length?this._replace({...this._map,...o}):a.forEach(l=>i.delete(l))}))}async toggle(t){let e=this._getApi();if(!e)return;let i=!!this._map[t],s=!i;if(this._replace({...this._map,[t]:s}),!(s?await e.saveTrackFavorites(t):await e.removeTrackFavorites(t)).success){this._replace({...this._map,[t]:i}),this._onToggled?.(s,!1);return}this._onToggled?.(s,!0),this._scheduleVerify(t,s)}_scheduleVerify(t,e){this._verify==="latest"&&this._clearVerify();let i=setTimeout(async()=>{if(this._verifyTimers.delete(i),!this.host.isConnected)return;let s=await this._getApi().checkTrackFavorites(t);this._verify==="latest"?typeof s=="boolean"&&s!==this._map[t]&&this._replace({...this._map,[t]:s}):s!==null&&s!==e&&(this._onCorrected?.(t,s),this._replace({...this._map,[t]:s}))},this._verifyMs);this._verifyTimers.add(i)}_clearVerify(){this._verifyTimers.forEach(clearTimeout),this._verifyTimers.clear()}_replace(t){this._map=t,this.host.requestUpdate()}};var pt=class{constructor(t,{initial:e=!1,verify:i=null,verifyMs:s=3e3,onCorrected:n=null}={}){this.host=t,this._following=e,this._verify=i,this._verifyMs=s,this._onCorrected=n,this._verifyTimers=new Set,t.addController(this)}get following(){return this._following}set following(t){t!==this._following&&(this._following=t,this.host.requestUpdate())}hostDisconnected(){this._verifyTimers.forEach(clearTimeout),this._verifyTimers.clear()}async toggle(t,e){let i=!this._following;return this.following=i,await t(i)?(this._verify&&this._verifyLater(i,e),!0):(this.following=!i,!1)}_verifyLater(t,e){let i=setTimeout(async()=>{this._verifyTimers.delete(i);let s=await this._verify(e);s===null||s===t||(this._onCorrected?.(),this.following=s)},this._verifyMs);this._verifyTimers.add(i)}};var cn=[{type:null,label:"All",key:null},{type:"track",label:"Songs",key:"tracks"},{type:"playlist",label:"Playlists",key:"playlists"},{type:"artist",label:"Artists",key:"artists"},{type:"album",label:"Albums",key:"albums"}],Pa={track:"Song",playlist:"Playlist",artist:"Artist",album:"Album"},hs=class extends _{static get properties(){return{api:{type:Object},config:{type:Object},_results:{type:Object},_query:{type:String},_filter:{type:String,state:!0}}}static get styles(){return[$,dt,pi,m`
            :host { display: block; height: 100%; --list-row-art: 48px; --list-row-gap: 12px; }

            .s-scroll {
                height: 100%; overflow-y: auto; overflow-x: hidden;
                background: var(--spf-bg);
            }

            /* ---- Top bar (mobile owns its own search input) ---- */
            .m-top {
                position: sticky; top: 0; z-index: 5;
                display: flex; align-items: center; gap: 12px;
                padding: calc(var(--spf-safe-top, 0px) + 10px) 16px 10px;
                background: var(--spf-bg);
            }
            .m-bar {
                flex: 1; display: flex; align-items: center; gap: 10px;
                height: 44px; padding: 0 12px; border-radius: 8px; background: var(--spf-bg-input);
            }
            .m-bar svg { flex: 0 0 auto; }
            .m-bar > svg { color: var(--spf-text-sub); } /* the magnifier (searchIcon strokes in currentColor) */
            .m-bar input {
                flex: 1; min-width: 0; border: none; outline: none;
                background: transparent; color: var(--spf-text-main); font-size: var(--spf-text-md, 15px);
            }
            .m-bar input::placeholder { color: var(--spf-text-sub); }
            .m-clear { background: none; border: none; color: var(--spf-text-sub); cursor: pointer; padding: 4px; display: flex; }
            .m-cancel { background: none; border: none; color: var(--spf-text-main); font-size: var(--spf-text-md, 15px); cursor: pointer; white-space: nowrap; padding: 0; }

            .body { padding-bottom: 120px; }
            .section-h { font-size: var(--spf-text-xl, 22px); font-weight: 700; color: var(--spf-text-main); padding: 18px 16px 8px; }

            /* ---- Top result (artist) ---- */
            .top-result { display: flex; align-items: center; gap: 16px; padding: 12px 16px 20px; }
            .top-avatar {
                width: 64px; height: 64px; border-radius: 50%;
                background-size: cover; background-position: center;
                background-color: var(--spf-bg-card-hover); flex: 0 0 auto;
            }
            .top-meta { flex: 1; min-width: 0; }
            .top-name {
                font-size: var(--spf-text-xl, 22px); font-weight: 900; color: var(--spf-text-main);
                display: flex; align-items: center; gap: 6px;
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .verified { color: var(--spf-verified); flex: 0 0 auto; }
            .top-sub { color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); margin-top: 2px; }
            .follow-btn {
                flex: 0 0 auto; background: transparent; color: var(--spf-text-main);
                border: 1px solid rgba(var(--spf-ink-rgb), 0.4); border-radius: 999px;
                padding: 7px 18px; font-size: var(--spf-text-base, 13.5px); font-weight: 700; cursor: pointer;
            }
            .play-btn {
                flex: 0 0 auto; width: 48px; height: 48px; border-radius: 50%;
                background: var(--spf-brand); color: var(--spf-on-brand); border: none; cursor: pointer;
                display: none; align-items: center; justify-content: center;
            }
            .play-btn svg { width: 24px; height: 24px; fill: currentColor; }

            /* ---- Result rows (renderListRow): type badge + trailing button ---- */
            .type-badge { display: none; color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); padding: 4px 10px; background: var(--spf-bg-card-hover); border-radius: 4px; white-space: nowrap; }
            .row-btn { background: none; border: none; color: var(--spf-text-sub); cursor: pointer; padding: 8px; display: flex; }
            @media (hover: hover) { .row-btn:hover { color: var(--spf-text-main); } }

            /* ================= MOBILE ================= */
            @media (max-width: 768px) {
                .pills { top: calc(var(--spf-safe-top, 0px) + 64px); }
            }

            /* ================= DESKTOP ================= */
            @media (min-width: 769px) {
                .body, .pills, .top-result, .row, .skel { max-width: 1100px; margin-left: auto; margin-right: auto; }
                .m-top { display: none; }

                /* Top result becomes a card with a hover play button */
                .top-result {
                    margin: 8px 16px 24px; padding: 20px; border-radius: 8px;
                    background: var(--spf-bg-card);
                    transition: background 0.2s;
                }
                .top-result:hover { background: var(--spf-bg-card-hover); }
                .top-avatar { width: 80px; height: 80px; }
                .top-name { font-size: var(--spf-text-2xl, 26px); }
                .top-result:hover .play-btn { display: flex; }

                /* Rows gain a type badge column + show the add affordance */
                .row { grid-template-columns: var(--list-row-art) 1fr auto auto; }
                .type-badge { display: inline-block; }
            }
        `]}constructor(){super(),this._results=null,this._query="",this._filter=null,this._topFollow=new pt(this,{initial:null}),this._isMobile=window.matchMedia("(max-width: 768px)").matches}firstUpdated(){if(this._isMobile){let t=this.shadowRoot.getElementById("page-search-input");t&&(this._query&&(t.value=this._query),setTimeout(()=>t.focus(),120))}}updated(t){t.has("_query")&&this._query&&this.api&&this._performSearch(this._query)}_onInput(t){let e=t.target.value;this._inputDebounce&&clearTimeout(this._inputDebounce),this._inputDebounce=setTimeout(()=>this.search(e),350)}search(t){t!==this._query&&(this._results=null,this._filter=null,this._topFollow.following=null),this._query=t}refresh(){this._query&&this.api&&this._performSearch(this._query)}_clearQuery(){this._results=null,this._filter=null,this._query="";let t=this.shadowRoot.getElementById("page-search-input");t&&(t.value="",t.focus())}_cancel(){this.dispatchEvent(new CustomEvent("back",{bubbles:!0,composed:!0}))}_setFilter(t){this._filter=t}async _performSearch(t){if(!t)return;let e=this._searchId=(this._searchId||0)+1;try{let i=await this.api.fetchSpotifyPlus("search_all",{criteria:t,criteria_type:"album,artist,playlist,track",limit_total:20});if(e!==this._searchId)return;i&&i.result&&(this._results=i.result,this._checkTopFollow())}catch(i){console.error("Search failed:",i)}}async _checkTopFollow(){this._topFollow.following=null;let t=this._topArtist();if(!t?.id||!this.api)return;let e=this._searchId;try{let i=await this.api.checkArtistsFollowing(t.id);if(e!==this._searchId)return;typeof i=="boolean"?this._topFollow.following=i:Array.isArray(i)?this._topFollow.following=!!i[0]:i&&typeof i=="object"&&(this._topFollow.following=!!i[t.id])}catch{}}_topArtist(){let t=this._results?.artists?.items||[];if(!t.length)return null;let e=(this._query||"").trim().toLowerCase(),i=t[0],s=(i.name||"").toLowerCase();return s&&(s===e||s.startsWith(e)||e.startsWith(s))?i:null}render(){return c`
            <div class="s-scroll">
                ${this._isMobile?c`
                    <div class="m-top">
                        <div class="m-bar">
                            ${ct(20)}
                            <input id="page-search-input" type="text" placeholder="What do you want to listen to?" @input=${this._onInput}>
                            ${this._query?c`
                                <button class="m-clear" @click=${this._clearQuery} aria-label="Clear">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
                                </button>`:""}
                        </div>
                        <button class="m-cancel" @click=${this._cancel}>Cancel</button>
                    </div>
                `:""}

                ${this._query?c`
                    <div class="pills">
                        ${cn.map(t=>c`
                            <button class="pill ${(this._filter||null)===t.type?"active":""}"
                                    @click=${()=>this._setFilter(t.type)}>${t.label}</button>`)}
                    </div>
                `:""}

                <div class="body">${this._renderBody()}</div>
            </div>
        `}_renderBody(){if(!this._query)return G("Search for songs, artists, albums, and playlists.");if(!this._results)return Ot(8);if(this._filter){let i=cn.find(n=>n.type===this._filter),s=this._results[i.key]?.items||[];return s.length?c`${s.map(n=>this._renderRow(n,this._filter))}`:G(`No ${i.label.toLowerCase()} found.`)}let t=this._topArtist(),e=this._mixedItems(t);return!t&&e.length===0?G("No results found."):c`
            ${t?c`<div class="section-h">Top result</div>${this._renderTopResult(t)}`:""}
            ${e.length?c`
                <div class="section-h">Results</div>
                ${e.map(({item:i,type:s})=>this._renderRow(i,s))}
            `:""}
        `}_renderTopResult(t){let e=U(t,"artist",L),i=this._topFollow.following;return c`
            <div class="top-result" @click=${()=>this._navigate("artist",t)}>
                <div class="top-avatar" style="background-image: url('${e}')"></div>
                <div class="top-meta">
                    <div class="top-name">
                        ${t.name}
                        <svg class="verified" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.4 2.4 3.3-.5.6 3.3L21 11l-2.4 2.4.5 3.3-3.3.6L12 21l-2.4-2.4-3.3.5-.6-3.3L3 11l2.4-2.4-.5-3.3 3.3-.6L12 2z"/><path d="M10.6 14.6L7.8 11.8l1.2-1.2 1.6 1.6 4-4 1.2 1.2-5.2 5.2z" style="fill: var(--spf-on-brand)"/></svg>
                    </div>
                    <div class="top-sub">Artist</div>
                </div>
                ${i!==null?c`
                    <button class="follow-btn" @click=${s=>this._toggleFollow(s,t)}>
                        ${i?"Following":"Follow"}
                    </button>`:""}
                <button class="play-btn" @click=${s=>this._playArtist(s,t)} aria-label="Play">
                    ${V()}
                </button>
            </div>
        `}_mixedItems(t){let e=this._results||{},i=[(e.tracks?.items||[]).map(a=>({item:a,type:"track"})),(e.playlists?.items||[]).map(a=>({item:a,type:"playlist"})),(e.albums?.items||[]).map(a=>({item:a,type:"album"})),(e.artists?.items||[]).filter(a=>!t||a.id!==t.id).map(a=>({item:a,type:"artist"}))],s=[],n=Math.max(...i.map(a=>a.length),0);for(let a=0;a<n&&s.length<30;a++)for(let o of i)o[a]&&s.push(o[a]);return s}_renderRow(t,e){let i=e==="track";return ht(t,e,{subtitle:N(t,e,O.list),fallbackArt:!1,onClick:()=>i?this._playTrack(t):this._navigate(e,t),trailing:c`
                <span class="type-badge">${Pa[e]||""}</span>
                ${i?c`
                    <button class="row-btn" @click=${s=>this._trackMenu(s,t)} aria-label="More">
                        ${M}
                    </button>
                `:c`
                    <button class="row-btn" aria-label="Open">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/></svg>
                    </button>
                `}`})}_playTrack(t){this.api?.playMedia(t.uri,"track"),this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:`Playing "${t.name}"`},bubbles:!0,composed:!0}))}_playArtist(t,e){t.stopPropagation(),this.api?.playMedia(e.uri,"artist")}_trackMenu(t,e){t.stopPropagation(),j(this,e,{anchorEl:t.currentTarget})}async _toggleFollow(t,e){if(t.stopPropagation(),!this.api||!e?.id)return;await this._topFollow.toggle(async s=>{let n=s?await this.api.followArtist(e.id):await this.api.unfollowArtist(e.id);return!!n&&n.success!==!1})||this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:"Failed to update follow"},bubbles:!0,composed:!0}))}_navigate(t,e){this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`${t}:${e.id}`,data:{title:e.name,type:t,subtitle:t==="artist"?"Artist":""}},bubbles:!0,composed:!0}))}};customElements.define("spotifyx-search",hs);var qt=m`
    :host {
        display: block;
        width: 100%;
        height: 100%;
    }

    /* Hero & Artist Profile */
    .hero-banner, .artist-hero { 
        position: relative; height: 300px !important; width: 100%; overflow: hidden;
        transition: height 0.3s cubic-bezier(0.2, 0.8, 0.2, 1); will-change: height;
    }
    
    .hero-bg {
        position: absolute; top: 0; left: 0; width: 100%; height: 100%;
        background: var(--spf-bg-card); /* Fallback skeleton color */
        z-index: 0;
        overflow: hidden;
        transition: all 0.5s ease;
        transform-origin: top center; will-change: transform;
    }
    
    .hero-gradient, .artist-hero .hero-gradient { 
        position: absolute; top: 0; left: 0; right: 0; bottom: 0; 
        background: var(--spf-hero-fade);
        z-index: 1; pointer-events: none;
    }
    
    .hero-content, .artist-header-content { 
        position: absolute; bottom: 0; left: 0; width: 100%; 
        z-index: 2; padding: 24px; box-sizing: border-box;
        display: flex; align-items: flex-end; gap: 24px;
    }
    .artist-header-content { flex-direction: column !important; align-items: flex-start !important; justify-content: flex-end; }
    .artist-header-content .hero-actions { margin-top: 0; margin-left: 4px; }
    
    /* Ensure the skeleton art inside the hero is fixed size */
    .hero-art { 
        width: 180px; height: 180px; 
        box-shadow: 0 4px 60px rgba(var(--spf-shadow-rgb), 0.5); 
        background: var(--spf-skeleton-bg); flex-shrink: 0; 
        /* FIX: Prevent collapse if image is missing */
        display: block; 
        position: relative;
        overflow: hidden;
    }
    /* Image inside hero-art */
    .hero-art-img {
        width: 100%; height: 100%;
        object-fit: cover;
        display: block;
    }
    .hero-text { flex: 1; }
    .hero-type { font-size: var(--spf-text-sm, 12px); text-transform: uppercase; font-weight: 700; margin-bottom: 4px; }
    .hero-title { font-size: 3rem; font-weight: 900; margin: 0 0 8px 0; line-height: 1; }
    .hero-subtitle { font-size: var(--spf-text-base, 13.5px); color: rgba(var(--spf-on-art-rgb), 0.7); }
    .hero-actions { display: flex; align-items: center; gap: 16px; margin-top: 16px; }
    .artist-hero-name { position: static; margin-bottom: 16px; font-size: 4rem; font-weight: 900; color: var(--spf-on-art); text-shadow: 0 4px 12px rgba(var(--spf-on-art-shadow-rgb), 0.5); }
    
    .hero-btn-play {
        width: 56px; height: 56px; border-radius: 50%; background: var(--spf-brand); color: var(--spf-on-brand); border: none;
        display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s;
    }
    .hero-btn-play:hover { transform: scale(1.05); background: var(--spf-brand-hover); }
    .hero-btn-play svg { width: 28px; height: 28px; fill: currentColor; }
    
    .hero-btn-fav {
        background: transparent; border: 1px solid rgba(var(--spf-on-art-rgb), 0.3); color: var(--spf-on-art);
        padding: 8px 16px; border-radius: 20px; display: flex; align-items: center; justify-content: center;
        cursor: pointer; transition: all 0.2s; font-size: var(--spf-text-sm, 12px); font-weight: 700; letter-spacing: 1px;
    }
    .hero-btn-fav:hover { border-color: var(--spf-on-art); transform: scale(1.05); }
    .hero-btn-fav.is-favorite { color: var(--spf-brand-text); border-color: var(--spf-brand-text); }

    .artist-track-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 32px; }
    @media (max-width: 600px) { .artist-track-grid { grid-template-columns: 1fr; } .artist-hero-name { font-size: 2.5rem; } }

    .artist-top-track { display: flex; align-items: center; background: rgba(var(--spf-ink-rgb), 0.05); border-radius: 6px; overflow: hidden; transition: background 0.2s; height: 56px; cursor: pointer; position: relative; padding-right: 8px; }
    @media (hover: hover) { 
        .artist-top-track:hover { background: var(--spf-hover); } 
        .artist-top-track:active { background: var(--spf-active); }
    }
    
    .artist-top-track.playing .track-title { color: var(--spf-brand-text); }
    .track-art-left { 
        width: 56px; height: 56px; 
        background-size: cover; background-position: center; 
        position: relative; flex-shrink: 0; margin-right: 12px; 
    }

    /* FIX: Standardize positioning so it matches the hover transform */
    .artist-top-track .play-btn-overlay.mini { 
        width: 32px; height: 32px; 
        
        /* Reset the conflicting centering method */
        bottom: auto; right: auto; margin: 0;
        
        /* Use standard centering (Top/Left 50%) */
        top: 50%; left: 50%; 
        transform: translate(-50%, -50%) scale(0.8); /* Start slightly smaller */
        
        opacity: 0; 
        transition: all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    }

    /* On Row Hover: Reveal and scale to normal */
    @media (hover: hover) { 
        .artist-top-track:hover .play-btn-overlay.mini { 
            opacity: 1; 
            transform: translate(-50%, -50%) scale(1);
        } 
    }
    
    .track-info-middle { flex: 1; overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
    .track-title { font-size: var(--spf-text-base, 13.5px); font-weight: 700; color: var(--spf-text-main); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

    /* Track Rows — the base rules (columns, hover) live in shared-styles.js
       and the text colours in views/spotifyx-playlist-view.js; this block only
       carries the context-view overrides. */
    .track-row {
        overflow: visible;
        display: grid;
        /* num/art | title+artist | action buttons (flush right) */
        grid-template-columns: 40px 1fr auto;
        gap: 16px;
        padding: 8px 16px;
        align-items: center; cursor: pointer;

        /* User Customization: Transparent default, hover effect only */
        background: transparent;
        border-radius: 8px;
        margin: 0 4px 4px 4px;

        /* FIX: Enforce minimum height to match loaded content */
        min-height: 56px;
        box-sizing: border-box;

        /* Long lists: skip layout/paint of off-screen rows. The placeholder
           is the content box (56px row - 2x8px padding); 'auto' then keeps
           each row's last real size. Edit rows (.edit-row) are not affected. */
        content-visibility: auto;
        contain-intrinsic-size: auto 40px;
    }
    /* Inline now-playing layout: equalizer sits left of the green title */
    .track-name { display: flex; align-items: center; gap: 6px; }
    .track-name-text { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

    /* Now-playing equalizer (inline, next to the track title) */
    .track-eq {
        flex: 0 0 auto;
        width: 14px; height: 14px;
        display: flex; align-items: flex-end; justify-content: center;
        gap: 2px; box-sizing: border-box;
    }
    .track-eq span {
        width: 2px; height: 100%; background: var(--spf-brand); border-radius: 1px;
        /* Animate scaleY (compositor-only) instead of height (layout per frame);
           bottom origin keeps the bars growing up from the baseline. */
        transform-origin: bottom;
        animation: track-eq-bounce 0.9s ease-in-out infinite;
    }
    .track-eq span:nth-child(1) { animation-delay: -0.2s; }
    .track-eq span:nth-child(2) { animation-delay: -0.5s; }
    .track-eq span:nth-child(3) { animation-delay: -0.1s; }
    @keyframes track-eq-bounce {
        0%, 100% { transform: scaleY(0.3); }
        50% { transform: scaleY(1); }
    }

    /* Skeleton styles (.skeleton-pulse, @keyframes pulse, .card-*-sk) live in
       shared-styles.js, which every consumer of this module also imports. */

    /* Artist View Specifics */
    .artist-section { margin-bottom: 40px; }
    .artist-section h2 { margin-bottom: 16px; font-size: var(--spf-text-xl, 22px); font-weight: 700; color: var(--spf-text-main); }

    /* ================= SPOTIFY-STYLE MOBILE TRACK LIST ================= */
    @media (max-width: 768px) {
        /* Native-style rows: art/index | title+artist | menu.
           The first column sizes to its content (40px art/eq, or the number),
           so the now-playing equalizer gets its own cell instead of breaking
           the grid. */
        .track-row {
            grid-template-columns: auto 1fr auto !important;
            padding: 6px 16px !important;
            margin: 0 !important;
            border-radius: 0 !important;
            min-height: 64px !important;
            gap: 12px !important;
            /* 64px row - 2x6px padding */
            contain-intrinsic-size: auto 52px;
        }

        /* Album track numbers: keep them, centered in the art column */
        .track-num {
            display: block !important;
            width: 48px;
        }

        /* Show album art thumbnails (playlists / liked songs) */
        .track-row > img:first-child {
            display: block !important;
            width: 48px !important;
            height: 48px !important;
            border-radius: 4px;
            object-fit: cover;
        }

        /* Clean track text (sized to match the native app's mobile list). */
        .track-name {
            font-size: var(--spf-text-base, 13.5px) !important;
            font-weight: 500 !important;
        }

        .track-artist {
            font-size: var(--spf-text-sm, 12px) !important;
            margin-top: 3px !important;
        }

        /* Proper overflow for track info column */
        .track-info {
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: center;
            min-width: 0; /* Critical for text-overflow: ellipsis */
        }

        /* Hide heart and queue buttons — keep only "..." menu */
        .track-action-btn[data-action="save"],
        .track-action-btn[data-action="queue"] {
            display: none !important;
        }

        .track-actions-right {
            gap: 0 !important;
        }
    }
`,ui=m`
    :host {
        display: block !important;
        width: 100% !important;
        height: 100% !important;
        position: relative !important;
        overflow: hidden !important;
    }
    .main-scroll-container {
        width: 100%;
        height: 100%;
        overflow-y: auto;
        overflow-x: hidden;
        overscroll-behavior-y: auto;
        overscroll-behavior-x: none;
        position: relative;
        background: var(--spf-bg);
    }
    .content-wrapper {
        padding: 12px;
        padding-bottom: 100px;
        position: relative;
        background: var(--spf-bg);
    }
    .hero-bg, .hero-bg img { width: 100%; height: 100%; object-fit: cover; }

    /* Pin button: outlined circle when not pinned, green-filled when pinned
       (the playlist view's album save button looks the same). */
    .hero-pin {
        flex-shrink: 0; width: 56px; height: 56px; border-radius: 50%;
        border: 2px solid rgba(var(--spf-on-art-rgb), 0.6); background: transparent;
        color: rgba(var(--spf-on-art-rgb), 0.85); cursor: pointer; padding: 0;
        display: flex; align-items: center; justify-content: center;
        transition: all 0.15s ease;
    }
    .hero-pin svg { width: 26px; height: 26px; fill: currentColor; }
    .hero-pin.pinned {
        background: var(--spf-brand);
        border-color: var(--spf-brand);
        color: var(--spf-on-brand);
    }
`;function ds(r,t){return!!t&&r?.owner?.id===t}function ps(r,{isOwner:t=!1,isFollowing:e}={}){return t||!!r?.collaborative&&e===!0}function fi(r,{isOwner:t=!1,canEdit:e=!1,isFollowing:i,canPin:s=!1,isPinned:n=!1}={}){let a=[];return(t||e)&&a.push({id:"pm-edit",label:"Edit Playlist",icon:"pencil"}),t&&r&&typeof r.public=="boolean"&&typeof r.collaborative=="boolean"&&r.description!==void 0&&(a.push({id:"pm-toggle-public",label:r.public?"Make Private":"Make Public",icon:"lock"}),a.push({id:"pm-toggle-collab",label:r.collaborative?"Remove Collaborative":"Make Collaborative",icon:"people"})),!t&&typeof i=="boolean"&&a.push(i?{id:"pm-unfollow",label:"Remove from Your Library",icon:"heart-filled"}:{id:"pm-follow",label:"Add to Your Library",icon:"heart"}),s&&a.push({id:"pm-pin",label:n?"Unpin from Home":"Pin to Home",icon:"pin"}),t&&a.push({id:"pm-delete",label:"Delete Playlist",icon:"trash",danger:!0}),a}function Ia(r){return String(r).replace(/^(pm|lm)-/,"")}async function hn(r,t,e,{isFollowing:i}={}){let s=!!(t?.canEdit()&&t.sensorEntity),[n,a]=await Promise.all([r.getCurrentUserId().catch(()=>null),s?t.getItems().catch(()=>[]):Promise.resolve([])]),o=ds(e,n);if(!o&&i===void 0&&n)try{let l=await r.checkUserFollowsPlaylist(e.id,n);Array.isArray(l)&&l.length>0&&(i=!!l[0])}catch{}return{isOwner:o,...o||i===void 0?{}:{isFollowing:i},canEdit:ps(e,{isOwner:o,isFollowing:i}),canPin:s,isPinned:s&&!!a.find(l=>l.id===e.id)}}function gi(r,{header:t,items:e,anchor:i=null,actions:s}){K(r,"open-context-menu",{header:t,items:e,anchor:i,onAction:n=>s[Ia(n)]?.()})}function dn(r){return{id:r.id,type:"playlist",name:r.name,images:r.images,uri:r.uri,description:r.description}}function us(r){let t=r?.evicted;if(!t)return null;let e=t.name||t.title;return e?`Removed ${e} to make room`:"Removed the oldest pin to make room"}async function mi(r,t,e){let i=await t.toggle(e);if(i.success){K(r,"pinned-changed");let s=us(i);s&&yt(r,s)}else K(r,"show-alert",{title:"Pinning Failed",message:i.error||"Unknown error",confirmText:"OK",size:"mini"});return i}async function Ht(r,t,e,i){if(!e?.id||!t)return;let s=e.public!==!1,n=!!e.collaborative;if(i==="public"?(s=!s,s&&(n=!1)):(n=!n,n&&(s=!1)),!(await t.changePlaylistDetails(e.id,{name:e.name,description:e.description||"",isPublic:s,collaborative:n})).success)return yt(r,"Couldn't update playlist settings"),!1;let o=n?!1:s;return yt(r,i==="public"?o?"Playlist is now public":"Playlist is now private":n?"Playlist is now collaborative":"Collaborative turned off"),K(r,"playlist-changed",{playlistId:e.id,action:"edit",patch:{public:o,collaborative:n}}),!0}async function pe(r,t,e,i){let{id:s}=e;return(i?await t.followPlaylist(s):await t.unfollowPlaylist(s))?.success?(yt(r,`${i?"Added to":"Removed from"} your library.`),K(r,"playlist-changed",{playlistId:s,action:i?"follow":"unfollow"}),!0):(yt(r,`Failed to ${i?"follow":"unfollow"} playlist.`),!1)}function vi(r,t,e){let{id:i,name:s}=e;K(r,"show-alert",{title:"Delete playlist?",message:`"${s}" will be removed from Your Library.`,confirmText:"Delete",onConfirm:async()=>(await t.unfollowPlaylist(i))?.success?(yt(r,"Playlist deleted"),K(r,"playlist-changed",{playlistId:i,action:"delete"}),!0):(yt(r,"Couldn't delete playlist"),!1)})}function pn(r,t){K(r,"navigate",{pageId:`playlist:${t.id}`,data:{title:t.name,type:"playlist",autoEdit:!0}})}function yt(r,t){K(r,"show-toast",{message:t})}function K(r,t,e){r.dispatchEvent(new CustomEvent(t,{detail:e,bubbles:!0,composed:!0}))}var Ea="https://t.scdn.co/images/3099b3803ad9496896c43f22fe9be8c4.png",Vt=Object.freeze({isLoading:!1,hasMore:!1,loadFailed:!0,name:"Couldn't load this page"}),ue=Object.freeze({isLoading:!1});function un(r){return!!r&&!r.loadFailed&&!r.albumsFailed}async function Ma(r){let t=await r.api.fetchSpotifyPlus("get_playlist",{playlist_id:r.id});if(!t?.result)return;let e=t.result,i=r.user;i.id||(i.id=t.user_profile?.id||await r.api.getCurrentUserId()||null);let s=ds(e,i.id),n=e.tracks?.total??(e.tracks?.items?.length||0),a=!s&&!!i.id&&!!(e.id||r.id);if(r.commit({...e,type:"playlist",isLoading:!1,hasMore:!1,isOwner:s,canEditItems:s,followPending:a,snapshotId:e.snapshotId||e.snapshot_id||null,tracksComplete:(e.tracks?.items?.length||0)>=n,...r.options.autoEdit?{autoEdit:!0}:{}},{cache:!1})){if(a){let l;try{let d=await r.api.checkUserFollowsPlaylist(r.current().id,i.id);d&&Array.isArray(d)&&d.length>0&&(l=!!d[0])}catch{}let h=r.current();if(!h)return;r.commit({canEditItems:!!h.collaborative&&l===!0,followPending:!1,...l!==void 0?{isFollowing:l}:{}},{cache:!1})}r.commit()&&(r.current().tracksComplete||fs(r.claimPager()))}}async function fs(r){let t=r.current(),e=t?.id;if(!e||!t?.tracks?.items)return;let i=t.tracks.total||0,s=t.tracks.items.length;for(;s<i;){let a=await r.api.getPlaylistItemsPage(e,s,50),o=r.current();if(!o?.tracks?.items||o.id!==e)return;let l=a?.items||[];if(l.length===0)break;let h={...o.tracks,items:[...o.tracks.items,...l]};s=h.items.length,r.commit({tracks:h,tracksComplete:s>=(h.total||i)})}let n=r.current();n?.id===e&&!n.tracksComplete&&r.commit({tracksComplete:!0})}async function La(r){let t=await r.api.getAlbum(r.id);if(t){if(!t.tracks||!t.tracks.items||t.tracks.items.length===0){let e=await r.api.fetchSpotifyPlus("get_album_tracks",{album_id:r.id,limit:50});e?.result?.items&&(t.tracks||(t.tracks={}),t.tracks.items=e.result.items,t.tracks.total=e.result.total)}r.commit({...t,type:"album",isLoading:!1,hasMore:!1})}else console.error("[ContextView] Album Load Failed:",t)}async function Da(r){let t=r.id,e=r.api.getArtist(t),i=r.api.fetchPaginated("get_artist_albums",{artist_id:t,include_groups:"album,single"},10),s=(async()=>{try{let h=(await r.api.fetchSpotifyPlus("get_artist_top_tracks",{artist_id:t}))?.result,d=Array.isArray(h)?h:h?.items||h?.tracks||[];if(d.length)return d.slice(0,12)}catch{}try{let l=(await e)?.name;if(!l)return[];let{items:h}=await r.api.fetchPaginated("search_tracks",{criteria:`artist:"${l}"`},10);return h}catch{return[]}})(),n=(async()=>{let l=(await e)?.name;return l?Ra(l,r.options.lastFmApiKey):[]})(),a=await e;if(a&&!r.commit({...a,isLoading:!1}))return;let o=()=>{i.then(({items:h,failed:d})=>{r.commit(d?{albums:[],albumsFailed:!0}:{albums:h})}),s.then(h=>{r.commit({topTracks:h})}),(async()=>{try{let h=(await e)?.name;return h?(await r.api.searchPlaylists(h,10))?.items||[]:[]}catch{return[]}})().then(h=>{r.commit({playlists:h})}),n.then(async h=>{if(h.length>0){let d=await Oa(r.api,h);r.commit({similarArtists:d})}else r.commit({similarArtists:[]})})};if(!a)return o;o()}async function Ra(r,t){if(!t||!r)return[];try{let i=`https://ws.audioscrobbler.com/2.0/?method=artist.getsimilar&artist=${encodeURIComponent(r)}&api_key=${t}&format=json&limit=10`,s=await fetch(i);if(!s.ok)return[];let n=await s.json();if(n?.similarartists?.artist&&Array.isArray(n.similarartists.artist))return n.similarartists.artist.map(a=>({name:a.name}))}catch(e){console.warn("Last.fm fetch failed:",e)}return[]}async function Oa(r,t){let e=t.slice(0,6);return(await Promise.all(e.map(async s=>{try{return await r.findArtist(s.name)}catch{return null}}))).filter(Boolean)}async function za(r){let t=r.id,e=r.options.artistName;e||(e=(await r.api.getArtist(t))?.name||"Artist");let i=50,{items:s,total:n,failed:a}=await r.api.fetchPaginated("get_artist_albums",{artist_id:t,include_groups:"album,single,compilation"},i);a||r.commit({id:t,type:"artist-discography",name:`${e} Discography`,items:s,total:n,offset:s.length,hasMore:s.length<n,isLoading:!1},{replace:!0})}async function Ba(r){if(r.commit({type:"likedsongs",id:"me",isLoading:!0,name:"Liked Songs",images:[{url:Ea}],tracks:null},{replace:!0,cache:!1}))try{let e=await r.api.getSavedTracks({limit:50,offset:0,sort_result:!1});if(!e){r.commit(Vt,{cache:!1});return}let i=e.items,s=e.total??i.length,n=await r.api.getCurrentUserId();r.commit({tracks:{items:i,total:s},total:s,offset:i.length,hasMore:i.length<s,isLoading:!1,uri:n?`spotify:user:${n}:collection`:"spotify:user:me:collection"})}catch(e){console.error("[ContextView] Liked Songs load failed:",e),r.commit(Vt,{cache:!1})}}async function fn(r,t,e,i=null){let n=[],a=null,o="",l=null,h=!1;try{if(t==="recent"){o="Recently Played";let b=await r.api.getRecentTracks({limit:50,since:Date.now()-nt.RECENT_SHARE_MS});b&&(h=!0,e===0&&(n=di(b.items),a=n.length))}else if(t==="favorites"){o="Your Favorite Playlists";let b=await r.api.getSavedPlaylists({limit:50,offset:e,...$t()});b&&(h=!0,n=b.items,a=b.total)}else if(t==="albums"){o="Your Favorite Albums";let b=await r.api.getSavedAlbums({limit:50,offset:e});b&&(h=!0,n=b.items,a=b.total)}else if(t==="artists"){o="Followed Artists";let b={limit:15,sort_result:!1};i&&(b.after=i);let y=await r.api.getFollowedArtists(b);y&&(h=!0,n=y.items,a=y.total,n.length>0&&(l=n[n.length-1].id))}if(!h&&o){r.commit(e===0?Vt:ue,{cache:!1});return}let d=e===0?[]:r.current().items||[],p=new Set(d.map(b=>b.id)),g=n.filter(b=>!p.has(b.id)),f=[...d,...g],u=a!==null&&f.length>=a,v=n.length>0&&g.length===0,x=!1;u||v?x=!1:t==="artists"?x=l!==null&&n.length>0:x=a===null&&n.length>=50||a!==null&&f.length<a,r.commit({isLoading:!1,name:o,items:f,offset:e+n.length,total:a,hasMore:x,_lastFetchCount:n.length,nextCursor:x?l:null})}catch(d){console.error("Error loading section data:",d),r.commit(e===0?Vt:ue,{cache:!1})}}async function gn(r){let t=r.current();!t||t.isLoading||!t.hasMore||r.commit({isLoading:!0},{cache:!1})&&await fn(r,t.id,t.offset,t.nextCursor)}async function mn(r){let t=r.current();if(!t||t.isLoading||!t.hasMore)return;let e=t.type,i=t.offset||0,s=50;if(r.commit({isLoading:!0},{cache:!1}))try{let n=[],a=t.total;if(e==="likedsongs"){let l=await r.api.getSavedTracks({limit:s,offset:i,sort_result:!1}),h=r.current();if(!h)return;if(!l){r.commit(ue,{cache:!1});return}n=l.items,a=l.total||a;let d=h.tracks?.items||[],p=n.length>0?[...d,...n]:d;r.commit({tracks:{items:p,total:a},total:a,offset:i+n.length,hasMore:n.length>0&&p.length<a,isLoading:!1});return}else if(e==="artist-discography"){let l=await r.api.fetchPaginated("get_artist_albums",{artist_id:t.id,include_groups:"album,single,compilation",offset:i},s);if(l.failed){r.commit(ue,{cache:!1});return}n=l.items,a=l.total||a}let o=r.current();if(!o)return;if(n.length>0){let l=[...o.items,...n];r.commit({items:l,total:a,offset:i+n.length,hasMore:l.length<a,isLoading:!1})}else r.commit({isLoading:!1,hasMore:!1},{cache:!1})}catch(n){console.error("[ContextView] Load More Failed:",n),r.commit(ue,{cache:!1})}}var gs={playlist:Ma,album:La,artist:Da,"artist-discography":za,likedsongs:Ba,section:r=>fn(r,r.id,0)};var qa="has-hero";var ms=".main-scroll-container";function Ha(r,{alphaEnd:t=200,textStart:e,textSpan:i}){return{alpha:Math.min(r/t,1),textAlpha:Math.max(0,Math.min((r-e)/i,1))}}function Va(r,t){let e=Math.max(t-100,1),i=Math.max(e-80,0);return{alpha:Math.max(0,Math.min((r-i)/(e-i),1)),textAlpha:Math.max(0,Math.min((r-e)/50,1))}}var xt=class{constructor(t,{getTitle:e,heroImage:i=null,heroContent:s=null,isLite:n=()=>!1,fade:a,mobileFade:o=null,dedupe:l=!1,onNearBottom:h=null,nearBottom:d=200,heroClass:p=qa}){this.host=t,this._getTitle=e,this._heroImage=i,this._heroContent=s,this._isLite=n,this._fade=a,this._mobileFade=o,this._mql=o?window.matchMedia(o.query):null,this._dedupe=l,this._onNearBottom=h,this._nearBottom=d,this._heroClass=p,this._raf=null,this._target=null,this._last=null,this._els={},this._syncTimers=new Set,this.onScroll=this.onScroll.bind(this),t.addController(this)}hostDisconnected(){this._raf&&cancelAnimationFrame(this._raf),this._raf=null,this._syncTimers.forEach(clearTimeout),this._syncTimers.clear()}onScroll(t){this._target=t.currentTarget||t.target,!this._raf&&(this._raf=requestAnimationFrame(()=>{this._raf=null,this._apply(this._target)}))}updateHeaderState(){this._syncHeader(this._find("container",ms),!0)}sync(){this._syncHeader(this._find("container",ms),!1)}syncSoon(){let t=setTimeout(()=>{this._syncTimers.delete(t),this._syncHeader(this._find("container",ms),!1)},0);this._syncTimers.add(t)}_find(t,e){let i=this._els[t];return(!i||!i.isConnected)&&(i=this._els[t]=this.host.shadowRoot?.querySelector(e)),i}_apply(t){if(!t)return;let e=t.scrollTop,i=this._isHeroPage(t);if(!this._isLite()){let s=this._heroImage?this._find("image",this._heroImage):null;if(s)if(e<0){let n=1-e/375;s.style.transform=`translateY(${e}px) scale(${n})`,s.style.transformOrigin="top center"}else s.style.transform="",s.style.transformOrigin="";if(i&&this._heroContent){let n=this._find("content",this._heroContent);if(n){n.style.opacity=Math.max(0,1-e/200);let a=1-e/1e3;a>.8&&(n.style.transform=`scale(${a})`,n.style.transformOrigin="center center")}}}i&&(this._syncHeader(t,!1),this._onNearBottom&&e+t.clientHeight>=t.scrollHeight-this._nearBottom&&this._onNearBottom())}_isHeroPage(t){return this._heroClass===null||t.classList.contains(this._heroClass)}_headerFade(t){if(this._mql&&this._mql.matches){let e=this._find("banner",this._mobileFade.heroBanner);return Va(t,e?e.offsetHeight:375)}return typeof this._fade=="function"?this._fade(t):Ha(t,this._fade)}_syncHeader(t,e){if(!t||!this._isHeroPage(t)||t.getClientRects().length===0)return;let{alpha:i,textAlpha:s}=this._headerFade(t.scrollTop),n=this._getTitle(),a=this._last;this._dedupe&&!e&&a&&a.alpha===i&&a.textAlpha===s&&a.title===n||(this._last={alpha:i,textAlpha:s,title:n},this.host.dispatchEvent(new CustomEvent("header-scroll",{detail:{alpha:i,textAlpha:s,title:n},bubbles:!0,composed:!0})))}},Na=()=>({alpha:1,textAlpha:1});function bi(r,{nearBottom:t}){return new xt(r,{getTitle:()=>r.data?.name||"",heroClass:null,fade:Na,dedupe:!0,nearBottom:t,onNearBottom:()=>{let e=r.data;!e||e.isLoading||!e.hasMore||r.dispatchEvent(new CustomEvent("load-more",{bubbles:!0,composed:!0}))}})}var vs=class extends _{static get properties(){return{data:{type:Object},type:{type:String}}}static get styles(){return[$,dt,m`
                :host { 
                    display: block; 
                    width: 100%; 
                    height: 100%; 
                    position: relative; 
                    z-index: 0;
                    box-sizing: border-box;
                    overflow: hidden; 
                    --list-row-art: 64px;
                    --list-row-gap: 0px;
                }
                .main-scroll-container {
                    width: 100%;
                    height: 100%;
                    overflow-y: auto;
                    overflow-x: hidden;
                    overscroll-behavior-y: auto;
                    overscroll-behavior-x: none;
                    padding-bottom: 50px; /* Spacer */
                    background: var(--spf-bg);
                }

                .content-list {
                    display: flex;
                    flex-direction: column;
                    /* Clear the app header (which overlays the top) + safe
                       area, as on the section page. */
                    padding: calc(64px + var(--spf-safe-top, 0px)) 0 0;
                }

                /* Rows (renderListRow) keep the discography's larger look: 64px
                   art in an 80px column, 12px padding, regular-weight names and
                   subtitles that wrap instead of truncating. */
                .row {
                    grid-template-columns: 80px 1fr auto;
                    padding: 12px; min-height: 56px; box-sizing: border-box; border-radius: 4px;
                }
                @media (hover: hover) { .row:active { background: var(--spf-active); } }
                .info { min-width: auto; }
                .name {
                    font-weight: inherit; margin-bottom: 4px;
                    white-space: normal; overflow: visible; text-overflow: clip;
                }
                .sub { margin-top: 0; white-space: normal; overflow: visible; text-overflow: clip; }
                .empty { padding: 24px; color: inherit; }
            `]}constructor(){super(),this.data={items:[],isLoading:!0},this._scroll=bi(this,{nearBottom:100})}updated(t){t.has("data")&&this._scroll.sync()}updateHeaderState(){this._scroll.updateHeaderState()}render(){let t=this.data?.items||[],e=this.data?.isLoading||!1,i=this.type||this.data?.type||"track";return c`
            <div class="main-scroll-container" @scroll=${this._scroll.onScroll}>
                <div class="content-list">
                    ${t.map(s=>this._renderRow(s,s.type||i))}
                    
                    ${e?Array(10).fill(0).map(()=>Jr()):""}
                </div>
                
                ${!e&&t.length===0?G("No items found"):""}
            </div>
        `}_renderRow(t,e){return ht(t,e,{name:t.name||"Unknown",subtitle:N(t,e,O.discography),onClick:()=>{this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`${e}:${t.id}`,data:t},bubbles:!0,composed:!0}))},trailing:c`<div class="track-actions-right">${Wr}</div>`})}};customElements.define("spotifyx-context-list",vs);var Ua=Symbol("unseen"),Nt=class{constructor(t,{getApi:e,getContext:i,getIsPlaying:s=()=>t.isPlaying,getPlayingTrackId:n=()=>t.playingTrackId,getCurrentTrackId:a=()=>t.currentTrackId,holdMs:o=3e3,trackHoldMs:l=8e3}){this.host=t,this._getApi=e,this._getContext=i,this._getIsPlaying=s,this._getPlayingTrackId=n,this._getCurrentTrackId=a,this.holdMs=o,this.trackHoldMs=l,this._state=null,this._trackId=null,this._stateTimer=null,this._trackTimer=null,this._lastCurrent=Ua,t.addController(this)}get playState(){return this._state}get trackId(){return this._trackId}get isPlaying(){return this._state?this._state==="playing":!!this._getIsPlaying()}get playingTrackId(){return this._trackId?this._trackId:this._getPlayingTrackId()||null}hostUpdated(){let t=this._getCurrentTrackId(),e=t!==this._lastCurrent;this._lastCurrent=t,this._trackId&&e&&t===this._trackId&&this._setTrackId(null)}hostDisconnected(){this._stateTimer&&clearTimeout(this._stateTimer),this._trackTimer&&clearTimeout(this._trackTimer),this._stateTimer=null,this._trackTimer=null}hold(t){this._setState(t),this._stateTimer&&clearTimeout(this._stateTimer),this._stateTimer=setTimeout(()=>{this._setState(null)},this.holdMs)}startTrack(t,{playing:e=!1}={}){this._setTrackId(t),e&&this._setState("playing"),this._trackTimer&&clearTimeout(this._trackTimer),this._trackTimer=setTimeout(()=>{this._setTrackId(null),e&&this._setState(null)},this.trackHoldMs)}heroClick(){let t=this.isPlaying?"paused":"playing";this.hold(t),t==="playing"?this.playContext():this._getApi().togglePlayback(!1)}async playContext(){let{uri:t,type:e}=this._getContext(),i=this._getApi();!t||!i||await i.playMedia(t,e)}_setState(t){t!==this._state&&(this._state=t,this.host.requestUpdate())}_setTrackId(t){t!==this._trackId&&(this._trackId=t,this.host.requestUpdate())}};var Ut=class{constructor(t,{getPinned:e=()=>t.pinned,hasPage:i=()=>!!t.data,getPinId:s,getPinItem:n}){this.host=t,this._getPinned=e,this._hasPage=i,this._getPinId=s,this._getPinItem=n,this._isPinned=!1,this._entity=null,this.toggle=this.toggle.bind(this),t.addController(this)}get isPinned(){return this._isPinned}get entity(){return this._entity}async check(){let t=this._getPinned();if(!t||!this._hasPage())return;if(!t.canEdit()){this._setEntity(null);return}let e=await t.getItems(),i=this._getPinId();this._setPinned(!!e.find(s=>s.id===i)),this._setEntity(this._getPinned().sensorEntity)}async toggle(){let t=this._getPinned();if(!this._entity||!t)return;(await mi(this.host,t,this._getPinItem())).success&&this._setPinned(!this._isPinned)}_setPinned(t){t!==this._isPinned&&(this._isPinned=t,this.host.requestUpdate())}_setEntity(t){t!==this._entity&&(this._entity=t,this.host.requestUpdate())}};var ut=class{constructor(t,{itemSelector:e,onDrop:i,isDraggable:s=null}){this.host=t,this.itemSelector=e,this.onDrop=i,this.isDraggable=s,this.dragIndex=null,this.dropIndex=null,this.dropPosition=null,this._rects=[],this._watch=null,this._onLostRelease=this._onLostRelease.bind(this),t.addController?.(this)}get active(){return this.dragIndex!==null}start(t,e,i){if(t.button!==0&&t.pointerType==="mouse"||this.isDraggable&&!this.isDraggable(e)||!i)return;let s=t.currentTarget;try{s.setPointerCapture(t.pointerId)}catch{return}this._watchRelease(s,t.pointerId),this.dragIndex=e;let n=Array.from(i.querySelectorAll(this.itemSelector));this._rects=n.map((a,o)=>{let l=a.getBoundingClientRect();return{index:o,top:l.top,bottom:l.bottom,midpoint:l.top+l.height/2}}),this.host.requestUpdate()}move(t){if(this.dragIndex===null)return;let e=t.clientY,i=null,s=null;for(let n of this._rects)if(e>=n.top&&e<=n.bottom){i=n.index,s=e<n.midpoint?"before":"after";break}(this.dropIndex!==i||this.dropPosition!==s)&&(this.dropIndex=i,this.dropPosition=s,this.host.requestUpdate())}end(t){if(this.dragIndex===null)return;let{dragIndex:e,dropIndex:i,dropPosition:s}=this;if(this._reset(),t?.target?.releasePointerCapture)try{t.target.releasePointerCapture(t.pointerId)}catch{}i!==null&&e!==i&&this.onDrop(e,i,s),this.host.requestUpdate()}cancel(){this.dragIndex!==null&&(this._reset(),this.host.requestUpdate())}hostDisconnected(){this._reset()}_reset(){this.dragIndex=null,this.dropIndex=null,this.dropPosition=null,this._rects=[],this._unwatchRelease()}_watchRelease(t,e){this._unwatchRelease();let i=t.ownerDocument||null;this._watch={handle:t,doc:i,pointerId:e},t.addEventListener("lostpointercapture",this._onLostRelease);for(let s of["lostpointercapture","pointerup","pointercancel"])i?.addEventListener(s,this._onLostRelease)}_unwatchRelease(){let t=this._watch;if(t){this._watch=null,t.handle.removeEventListener("lostpointercapture",this._onLostRelease);for(let e of["lostpointercapture","pointerup","pointercancel"])t.doc?.removeEventListener(e,this._onLostRelease)}}_onLostRelease(t){!this._watch||t.pointerId!==this._watch.pointerId||this.cancel()}rowClass(t){return this.dragIndex===t?"dragging ghost":this.dropIndex===t&&this.dropPosition==="before"?"drop-before":this.dropIndex===t&&this.dropPosition==="after"?"drop-after":""}static applyMove(t,e,i,s){let n=[...t],[a]=n.splice(e,1),o=s==="after"?i+1:i;return e<o&&o--,n.splice(o,0,a),n}};var Fa="partial-duplicate-over-replace-limit",vn=r=>(r.item?.track||r.item)?.uri;function bn(r,t){r=r||[],t=t||[];let e=!(t.length===r.length&&t.every((g,f)=>g.key===r[f].key)),i=new Set(t.map(g=>g.key)),s=g=>{let f=new Map;for(let u of g){let v=vn(u);f.set(v,(f.get(v)||0)+1)}return f},n=s(r),a=s(t),o=[],l=!1;for(let[g,f]of n){let u=a.get(g)||0;u===0?o.push(g):u<f&&(l=!0)}if(l&&t.length>100)return{tracksChanged:e,blocked:Fa,ops:[]};if(l)return{tracksChanged:e,blocked:null,ops:[{op:"replace",uris:t.map(vn)}]};let h=[];o.length&&h.push({op:"remove",uris:o});let d=r.filter(g=>i.has(g.key)).map(g=>g.key),p=t.map(g=>g.key);for(let g=0;g<p.length;g++){if(d[g]===p[g])continue;let f=d.indexOf(p[g],g);if(f<0){h.push({op:"abort",message:"reorder diff diverged"});break}h.push({op:"reorder",rangeStart:f+1,insertBefore:g+1,rangeLength:1}),d.splice(f,1),d.splice(g,0,p[g])}return{tracksChanged:e,blocked:null,ops:h}}var bs=class extends _{static get properties(){return{api:{type:Object},playlistId:{type:String},name:{type:String},description:{type:String},snapshotId:{type:String},isPublic:{attribute:!1},collaborative:{attribute:!1},tracks:{type:Object},_workingItems:{type:Array,state:!0},_editName:{type:String,state:!0},_editDescription:{type:String,state:!0},_saving:{type:Boolean,state:!0}}}static get styles(){return[$,m`
                /* sharedStyles' :host is the app shell's (absolute, 0x0,
                   z-index 9999); this element is a plain block in the view's
                   scroll container. */
                :host {
                    display: block !important;
                    position: static !important;
                    width: auto !important;
                    height: auto !important;
                    z-index: auto !important;
                }

                .edit-bar {
                    position: sticky; top: 0; z-index: 20;
                    display: flex; align-items: center; justify-content: space-between;
                    gap: 12px;
                    padding: calc(var(--spf-safe-top, 0px) + 12px) 16px 12px;
                    background: var(--spf-bg);
                    border-bottom: 1px solid var(--spf-border-subtle);
                }
                .edit-bar-title { font-size: var(--spf-text-md, 15px); font-weight: 700; color: var(--spf-text-main); }
                .edit-bar-btn {
                    background: transparent; border: none; color: var(--spf-text-sub);
                    font-size: var(--spf-text-md, 15px); font-weight: 700; cursor: pointer; padding: 8px;
                }
                .edit-bar-btn.save { color: var(--spf-brand-text); font-weight: 700; }
                .edit-bar-btn:disabled { opacity: 0.5; cursor: default; }

                .edit-fields {
                    display: flex; flex-direction: column; gap: 14px;
                    padding: 18px 16px 8px;
                }
                .edit-name-input {
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.25);
                    color: var(--spf-text-main);
                    font-size: var(--spf-text-xl, 22px); font-weight: 900; font-family: inherit;
                    padding: 2px 2px 10px;
                    outline: none;
                    caret-color: var(--spf-brand-text);
                }
                .edit-name-input:focus { border-bottom-color: rgba(var(--spf-ink-rgb), 0.55); }
                .edit-desc-input {
                    background: transparent;
                    border: none;
                    border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.15);
                    color: var(--spf-text-sub);
                    font-size: var(--spf-text-base, 13.5px); font-family: inherit;
                    padding: 2px 2px 8px;
                    outline: none; resize: none;
                    caret-color: var(--spf-brand-text);
                }
                .edit-desc-input:focus { border-bottom-color: rgba(var(--spf-ink-rgb), 0.45); color: var(--spf-text-main); }
                .edit-name-input::placeholder, .edit-desc-input::placeholder { color: rgba(var(--spf-ink-rgb), 0.3); }

                .edit-list { padding: 8px 8px 120px; }
                .edit-row {
                    display: flex; align-items: center; gap: 14px;
                    padding: 9px 8px;
                    position: relative;
                    user-select: none;
                    background: var(--spf-bg);
                    z-index: 1;
                }
                .edit-row.dragging {
                    z-index: 100;
                    background: var(--spf-bg-elevated) !important;
                    transform: scale(1.02);
                    box-shadow: 0 15px 40px rgba(var(--spf-shadow-rgb), 0.7);
                    border-radius: 8px;
                    border-bottom: none;
                    cursor: grabbing;
                }
                .edit-row.ghost { opacity: 0.35; }
                .edit-row.drop-before::before {
                    content: ''; position: absolute; top: -1px; left: 0; right: 0;
                    height: 3px; background: var(--spf-brand); z-index: 10;
                }
                .edit-row.drop-after::after {
                    content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
                    height: 3px; background: var(--spf-brand); z-index: 10;
                }
                .edit-remove {
                    background: transparent; border: none;
                    color: var(--spf-text-sub);
                    cursor: pointer; display: flex; padding: 4px; flex-shrink: 0;
                }
                .edit-remove:hover { color: var(--spf-text-main); }
                .edit-remove svg { width: 26px; height: 26px; fill: currentColor; }
                .edit-art {
                    width: 56px; height: 56px; border-radius: 4px; flex-shrink: 0;
                    background-size: cover; background-position: center; background-color: var(--spf-art-placeholder);
                    position: relative;
                    display: flex; align-items: center; justify-content: center;
                }
                .edit-art-play {
                    display: flex; color: var(--spf-on-media);
                    filter: drop-shadow(0 1px 3px rgba(var(--spf-shadow-rgb), 0.7));
                }
                .edit-text { flex: 1; min-width: 0; }
                .edit-name {
                    font-size: var(--spf-text-md, 15px); font-weight: 700; color: var(--spf-text-main);
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .edit-artist {
                    font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-sub); margin-top: 3px;
                    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
                }
                .edit-handle {
                    color: var(--spf-text-sub); cursor: grab; touch-action: none;
                    padding: 10px 4px; display: flex; flex-shrink: 0;
                }
                .edit-handle:hover { color: var(--spf-text-main); }
                .edit-handle svg { fill: currentColor; }
                .edit-empty { text-align: center; color: var(--spf-text-sub); padding: 40px 16px; }
            `]}constructor(){super(),this._workingItems=null,this._origItems=null,this._saving=!1,this._drag=new ut(this,{itemSelector:".edit-row",onDrop:(t,e,i)=>{w("light"),this._workingItems=ut.applyMove(this._workingItems,t,e,i)}})}willUpdate(){this._origItems||(this._origItems=(this.tracks?.items||[]).map((t,e)=>({key:`${(t?.track||t)?.uri||"na"}:${e}`,item:t})),this._workingItems=[...this._origItems],this._editName=this.name||"",this._editDescription=this.description||"")}_toast(t){this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:t},bubbles:!0,composed:!0}))}_done(t){this.dispatchEvent(new CustomEvent("done",{detail:{saved:t}}))}_cancel(){this._saving||this._done(!1)}_removeWorkingItem(t){w("light");let e=[...this._workingItems];e.splice(t,1),this._workingItems=e}async _saveEdits(){if(this._saving||!this.api||!this.playlistId)return;let t=this._origItems||[],e=this._workingItems||[],i=(this._editName||"").trim();if(!i){this._toast("Playlist name can't be empty");return}let s=(this._editDescription||"").trim(),n=i!==(this.name||"")||s!==(this.description||"").trim(),a=bn(t,e);if(!n&&!a.tracksChanged){this._cancel();return}if(a.blocked){this._toast("Spotify can't remove a single copy of a duplicated song in playlists over 100 tracks \u2014 remove all copies instead.");return}this._saving=!0;try{let o=this.snapshotId||null;if(n){let d=await this.api.changePlaylistDetails(this.playlistId,{name:i,description:s,isPublic:this.isPublic!==!1,collaborative:!!this.collaborative});if(!d.success)throw d.error||new Error("details change failed")}for(let d of a.ops){let p;if(d.op==="replace"){if(p=await this.api.replacePlaylistItems(this.playlistId,d.uris),!p.success)throw p.error||new Error("replace failed")}else if(d.op==="remove"){if(p=await this.api.removePlaylistItems(this.playlistId,d.uris,o),!p.success)throw p.error||new Error("remove failed")}else if(d.op==="reorder"){if(p=await this.api.reorderPlaylistItems(this.playlistId,d.rangeStart,d.insertBefore,d.rangeLength,o),!p.success)throw p.error||new Error("reorder failed")}else throw new Error(d.message);o=p.snapshotId||o}let l=e.map(d=>d.item),h={name:i,description:s,tracks:{...this.tracks,items:l,total:l.length},snapshotId:o,tracksComplete:!0};this._done(!0),this._toast("Playlist updated"),this.dispatchEvent(new CustomEvent("playlist-changed",{detail:{playlistId:this.playlistId,action:"items",patch:h},bubbles:!0,composed:!0}))}catch(o){console.error("[PlaylistView] Save edits failed:",o),this._done(!1),this._toast("Couldn't save all changes \u2014 reloading playlist"),this.dispatchEvent(new CustomEvent("playlist-changed",{detail:{playlistId:this.playlistId,action:"items"},bubbles:!0,composed:!0}))}finally{this._saving=!1}}render(){let t=this._workingItems||[];return c`
            <div class="edit-bar">
                <button class="edit-bar-btn" @click=${this._cancel} ?disabled=${this._saving}>Cancel</button>
                <div class="edit-bar-title">Edit playlist</div>
                <button class="edit-bar-btn save" @click=${this._saveEdits} ?disabled=${this._saving}>
                    ${this._saving?"Saving\u2026":"Save"}
                </button>
            </div>
            <div class="edit-fields">
                <input class="edit-name-input" type="text" maxlength="100"
                    placeholder="Playlist name"
                    .value=${this._editName||""}
                    ?disabled=${this._saving}
                    @input=${e=>{this._editName=e.target.value}} />
                <textarea class="edit-desc-input" maxlength="300" rows="2"
                    placeholder="Add a description"
                    .value=${this._editDescription||""}
                    ?disabled=${this._saving}
                    @input=${e=>{this._editDescription=e.target.value}}></textarea>
            </div>
            <div class="track-list edit-list"
                 @pointermove=${e=>this._drag.move(e)}
                 @pointerup=${e=>this._drag.end(e)}
                 @pointercancel=${e=>this._drag.end(e)}>
                ${Le(t,e=>e.key,(e,i)=>this._renderEditRow(e,i))}
                ${t.length===0?c`<div class="edit-empty">All tracks removed — Save to clear the playlist.</div>`:""}
            </div>
        `}_renderEditRow(t,e){let i=t.item?.track||t.item,s=i?.album?.images,n=s&&(k(s,A)||s[s.length-1]?.url)||"";return c`
            <div class="edit-row ${this._drag.rowClass(e)}">
                <button class="edit-remove" title="Remove" ?disabled=${this._saving}
                    @click=${()=>this._removeWorkingItem(e)}>
                    ${Nr}
                </button>
                <div class="edit-art ${n?"":"art-fallback"}" style="${n?`background-image:url('${n}')`:""}">
                    ${n?c`<div class="edit-art-play">${V(22)}</div>`:""}
                </div>
                <div class="edit-text">
                    <div class="edit-name">${i?.name}</div>
                    <div class="edit-artist">${(i?.artists||[]).map(a=>a.name).join(", ")}</div>
                </div>
                <div class="edit-handle"
                    @pointerdown=${a=>this._drag.start(a,e,this.shadowRoot.querySelector(".edit-list"))}>
                    ${Fr}
                </div>
            </div>
        `}};customElements.define("spotifyx-playlist-editor",bs);var ja=[],_s=class extends _{static get properties(){return{data:{type:Object},api:{type:Object},config:{type:Object},pinned:{type:Object},playingTrackId:{type:String},currentTrackId:{type:String},isPlaying:{type:Boolean},pinnedSensorState:{type:Object},_albumLiked:{type:Boolean,state:!0},_artistInfo:{type:Object,state:!0},_genrePills:{type:Array,state:!0},_activeGenre:{type:String,state:!0},_editMode:{type:Boolean,state:!0}}}static get styles(){return[$,m`
                /* Track-row rules that sat in sharedStyles but only render
                   here (renderTrackRowTemplate). Kept
                   between sharedStyles and contextViewStyles: their place in
                   the cascade before they moved. */
                .track-row.playing .track-name { color: var(--spf-brand-text); }
                .track-name { color: var(--spf-text-main); font-size: var(--spf-text-md, 15px); }
                .track-artist { color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); }
                .track-action-btn.is-favorite { color: var(--spf-brand-text); }
                .track-action-btn.is-favorite svg { fill: var(--spf-brand-text); }
            `,qt,ui,m`
                .hero-banner { 
                    height: 375px !important; 
                    min-height: 375px !important; 
                    max-height: 375px !important;
                    display: block !important;
                    position: relative !important;
                    margin-top: 0 !important;
                    width: 100% !important;
                    overflow: visible !important;
                }
                .hero-bg { overflow: visible !important; }

                /* Hero layout/buttons come from spotifyx-context-view.styles.js;
                   only the playlist-specific differences live here. */
                .hero-art { width: 220px; height: 220px; background: var(--spf-skeleton-bg); border-radius: 8px; }
                .hero-text { text-shadow: 0 2px 4px rgba(var(--spf-on-art-shadow-rgb), 0.5); }
                /* Native mobile-only text rows (shown in the mobile media query). */
                .hero-desc, .hero-owner, .hero-meta { display: none; }
                /* Album: shuffle + play grouped and pushed to the right edge as a
                   single unit (mirrors the single right-aligned play button used
                   elsewhere, which lays out reliably). */
                .ha-right { display: flex; align-items: center; gap: 16px; margin-left: auto; }

                /* ================= LIKED SONGS NATIVE STYLING ================= */
                /* Liked Songs has no album art (mirrors the native app), so the
                   hero is just the title + count + controls over the gradient.
                   Shrink the banner accordingly on desktop. The gradient is
                   painted on the banner itself — a composited child div (the old
                   .liked-gradient) left an unpainted strip behind the floating
                   header. 300px keeps the bottom-anchored text clear of the
                   header's 64px zone now that the hero truly starts at the top. */
                .liked-hero .hero-banner {
                    height: 300px !important; min-height: 300px !important; max-height: 300px !important;
                    background: linear-gradient(180deg, var(--spf-liked-tint-a) 0%, var(--spf-liked-tint-b) 45%, var(--spf-bg) 100%);
                }
                .liked-hero .hero-bg { background: transparent; }
                /* Over-scroll guard: a block of the gradient's top colour sitting
                   just above the content, so the rubber-band bounce reveals purple
                   instead of the black page background behind the scroller. */
                .main-scroll-container.liked-hero::before {
                    content: '';
                    position: absolute;
                    left: 0; right: 0; top: -400px; height: 400px;
                    background: var(--spf-liked-tint-a);
                    z-index: 0;
                    pointer-events: none;
                }
                .hero-btn-icon {
                    background: transparent; border: none; color: var(--spf-text-sub);
                    width: 48px; height: 48px; display: flex; align-items: center; justify-content: center;
                    cursor: pointer; transition: color 0.2s;
                }
                .hero-btn-icon:hover { color: var(--spf-on-art); }
                .hero-btn-menu svg { fill: currentColor; width: 26px; height: 26px; }

                /* Album save / playlist follow button — mirrors the now-playing
                   like button: an outlined circle with a plus that becomes a
                   green-filled check when saved. */
                .album-save {
                    flex-shrink: 0; width: 56px; height: 56px; border-radius: 50%;
                    border: 2px solid rgba(var(--spf-on-art-rgb), 0.6); background: transparent;
                    color: rgba(var(--spf-on-art-rgb), 0.85); cursor: pointer; padding: 0;
                    display: flex; align-items: center; justify-content: center;
                    transition: all 0.15s ease;
                }
                .album-save svg { width: 26px; height: 26px; fill: currentColor; }
                .album-save.saved {
                    background: var(--spf-brand);
                    border-color: var(--spf-brand);
                    color: var(--spf-on-brand);
                }

                /* Album: clickable artist row + release line */
                .hero-artist {
                    display: flex; align-items: center; gap: 10px;
                    cursor: pointer; margin-bottom: 6px; width: fit-content;
                }
                .hero-artist-avatar {
                    width: 28px; height: 28px; border-radius: 50%; flex: 0 0 auto;
                    background-size: cover; background-position: center;
                    background-color: var(--spf-bg-card-hover);
                }
                .hero-artist-name {
                    color: var(--spf-text-main); font-size: var(--spf-text-base, 13.5px); font-weight: 700;
                }
                .hero-artist:hover .hero-artist-name { text-decoration: underline; }
                .hero-release {
                    color: var(--spf-text-sub); font-size: var(--spf-text-base, 13.5px); margin-bottom: 4px;
                }

                .genre-pills {
                    display: flex; gap: 8px; overflow-x: auto; scrollbar-width: none;
                    padding: 4px 4px 12px; -webkit-overflow-scrolling: touch;
                }
                .genre-pills::-webkit-scrollbar { display: none; }
                .genre-pill {
                    flex: 0 0 auto; border: none; cursor: pointer; white-space: nowrap;
                    padding: 8px 16px; border-radius: 999px; font-size: var(--spf-text-base, 13.5px); font-weight: 500;
                    background: var(--spf-bg-card); color: var(--spf-text-main); transition: background 0.15s, color 0.15s;
                }
                .genre-pill:hover { background: var(--spf-bg-pill-hover); }
                .genre-pill.active { background: var(--spf-brand); color: var(--spf-on-brand); }

                /* ================= SPOTIFY-STYLE MOBILE HERO ================= */
                @media (max-width: 768px) {
                    .hero-banner {
                        height: auto !important;
                        min-height: auto !important;
                        max-height: none !important;
                        padding-top: calc(64px + var(--spf-safe-top, 0px) + 16px);
                    }

                    /* Gradient fade from blurred bg into content area */
                    .hero-banner::after {
                        content: '';
                        position: absolute;
                        bottom: 0; left: 0; right: 0;
                        height: 50%;
                        background: linear-gradient(to top, var(--spf-bg) 0%, transparent 100%);
                        z-index: 1;
                        pointer-events: none;
                    }

                    .hero-content {
                        position: relative !important;
                        bottom: auto !important;
                        flex-direction: column !important;
                        align-items: center !important;
                        padding: 0 16px 20px !important;
                        gap: 20px !important;
                        z-index: 2 !important;
                    }

                    .hero-art {
                        width: min(68vw, 320px) !important;
                        height: min(68vw, 320px) !important;
                        border-radius: 4px !important;
                        box-shadow: 0 8px 28px rgba(var(--spf-shadow-rgb), 0.55) !important;
                    }

                    .hero-text {
                        width: 100% !important;
                        text-align: left !important;
                        text-shadow: none !important;
                    }

                    .hero-title {
                        font-size: var(--spf-text-xl, 22px) !important;
                        font-weight: 900 !important;
                        line-height: 1.15 !important;
                        margin: 0 0 8px 0 !important;
                    }

                    /* Native hides the type eyebrow on mobile; for non-liked
                       playlists the description/owner/meta rows replace the
                       generic subtitle. */
                    .hero-type { display: none !important; }
                    .main-scroll-container:not(.liked-hero) .hero-subtitle { display: none !important; }

                    .liked-hero .hero-subtitle {
                        font-size: var(--spf-text-base, 13.5px) !important;
                        color: var(--spf-text-sub) !important;
                    }

                    /* Liked Songs: compact, left-aligned header (no art) like iOS.
                       Title sits just under the back button, then the count, then
                       the controls row with the green play pushed to the right. */
                    .liked-hero .hero-banner {
                        height: auto !important; min-height: auto !important; max-height: none !important;
                        padding-top: calc(56px + var(--spf-safe-top, 0px)) !important;
                    }
                    .liked-hero .hero-content {
                        align-items: flex-start !important;
                        gap: 10px !important;
                        padding-bottom: 12px !important;
                    }
                    .liked-hero .hero-actions { margin-top: 10px !important; }
                    .liked-hero .hero-btn-play { margin-left: auto !important; order: 10 !important; }

                    .hero-desc {
                        display: block !important;
                        font-size: var(--spf-text-md, 15px) !important;
                        line-height: 1.4 !important;
                        color: var(--spf-text-main) !important;
                        margin-bottom: 14px !important;
                    }

                    .hero-owner {
                        display: flex !important;
                        align-items: center !important;
                        gap: 8px !important;
                        font-size: var(--spf-text-base, 13.5px) !important;
                        color: var(--spf-text-main) !important;
                        margin-bottom: 6px !important;
                    }
                    .hero-owner svg { width: 24px !important; height: 24px !important; flex: 0 0 auto; }
                    .hero-owner b { font-weight: 700 !important; }

                    .hero-meta {
                        display: block !important;
                        font-size: var(--spf-text-base, 13.5px) !important;
                        color: var(--spf-text-sub) !important;
                    }

                    .hero-actions {
                        width: 100% !important;
                        margin-top: 6px !important;
                        gap: 20px !important;
                        align-items: center !important;
                    }
                    /* Native: secondary actions left, big green play on the right. */
                    .main-scroll-container:not(.liked-hero) .hero-btn-play {
                        order: 10;
                        margin-left: auto;
                    }

                    /* Album: slide the art up so its top lines up with the back
                       button instead of sitting well below the header. */
                    .main-scroll-container.album-hero .hero-banner {
                        padding-top: calc(var(--spf-safe-top, 0px) + 8px) !important;
                    }

                    /* Album: like/pin on the left, shuffle + play grouped right.
                       Cap the hero column + action row to the viewport so the
                       right-aligned play/shuffle can never be pushed off-edge. */
                    .album-hero .hero-content { max-width: 100vw !important; box-sizing: border-box !important; }
                    .album-hero .hero-text,
                    .album-hero .hero-actions { box-sizing: border-box !important; max-width: 100% !important; min-width: 0 !important; }
                    .album-hero .ha-right { gap: 12px !important; }
                    .album-hero .ha-right .hero-btn-play { margin-left: 0 !important; }
                    .album-hero .hero-btn-icon { width: 40px !important; height: 40px !important; }
                    .album-hero .album-save { width: 40px !important; height: 40px !important; }
                    .album-hero .album-save svg { width: 20px !important; height: 20px !important; }

                    .hero-btn-play {
                        width: 48px !important;
                        height: 48px !important;
                    }
                    .hero-btn-play svg {
                        width: 24px !important;
                        height: 24px !important;
                    }

                    /* Shrink fav/pin action circles */
                    .hero-btn-fav,
                    .hero-pin {
                        width: 40px !important;
                        height: 40px !important;
                    }
                    .hero-btn-fav svg,
                    .hero-pin svg {
                        width: 20px !important;
                        height: 20px !important;
                    }

                    .content-wrapper {
                        padding: 0 4px !important;
                        padding-bottom: 100px !important;
                    }
                }
            `]}constructor(){super(),this.playingTrackId=null,this.currentTrackId=null,this.isPlaying=!1,this.pinnedSensorState=void 0,this._hero=new xt(this,{getTitle:()=>this.data?.name||"",heroImage:".hero-banner .hero-bg img",heroContent:".hero-content",isLite:()=>this.config?.appearance?.performance?.lite,fade:{textStart:220,textSpan:60},mobileFade:{query:"(max-width: 768px)",heroBanner:".hero-banner"},dedupe:!0,onNearBottom:()=>this.dispatchEvent(new CustomEvent("load-more",{bubbles:!0,composed:!0}))}),this._follow=new pt(this),this._followCheck=0,this._currentUserId=null,this._pin=new Ut(this,{getPinId:()=>this.data.type==="likedsongs"?"user-library":this.data.id,getPinItem:()=>this._pinItem()}),this._albumLiked=!1,this._artistInfo=null,this._playback=new Nt(this,{getApi:()=>this.api,getContext:()=>({uri:this.data.uri,type:this.data.type})}),this._likes=new Bt(this,{getApi:()=>this.api,getIds:()=>this.data?.tracks?.items?.map(t=>(t.track||t)?.id),onToggled:(t,e)=>this._toast(e?t?"Added to Liked Songs":"Removed from Liked Songs":t?"Failed to save track":"Failed to remove track")}),this._genrePills=[],this._activeGenre=null,this._trackGenres={},this._editMode=!1,this._editSession=0}connectedCallback(){super.connectedCallback()}willUpdate(){let t=this.data?.tracks?.items||ja;t!==this._durationItems&&(this._durationItems=t,this._totalMs=t.reduce((i,s)=>i+((s.track||s)?.duration_ms||0),0));let e=this.data?.type==="likedsongs"?this._activeGenre:null;(t!==this._filterItems||e!==this._filterGenre||this._genrePills!==this._filterPills)&&(this._filterItems=t,this._filterGenre=e,this._filterPills=this._genrePills,this._trackItems=e?t.filter(i=>(this._trackGenres[(i.track||i)?.id]||[]).includes(e)):t)}updated(t){if(t.has("data")){this._editMode&&this.data?.id!==this._editPlaylistId&&(this._editMode=!1);let e=t.get("data"),i=this.data,s=!e||!i||e.id!==i.id||e.type!==i.type;(s||!i?.tracks?.items)&&this._likes.reset();let n=!!i&&!i.isLoading&&(s||!!e?.isLoading);i?.type==="playlist"&&!i.isLoading&&!i.followPending&&(n||e?.followPending)&&this._checkFollowStatus(),s&&this._pin.check();let a=s||e?.tracks?.items!==i?.tracks?.items;a&&this._likes.check(),a&&i?.type==="likedsongs"&&this._enrichGenres(),i?.type==="album"&&(s&&this._checkAlbumLike(),(s||e?.artists!==i.artists)&&this._fetchArtistInfo()),this.data?.autoEdit&&!this._editMode&&this.data.canEditItems&&this.data.tracksComplete&&(this.data.autoEdit=!1,this._enterEditMode())}t.has("_editMode")&&!!t.get("_editMode")!=!!this._editMode&&(this.dispatchEvent(new CustomEvent("edit-session-changed",{detail:{active:!!this._editMode,playlistId:this.data?.id||null},bubbles:!0,composed:!0})),this._editMode||this.updateHeaderState()),t.has("pinnedSensorState")&&this.pinned&&this.pinned.sensorEntity&&t.get("pinnedSensorState")!==void 0&&this._pin.check()}async _checkFollowStatus(){if(!this.data||this.data.type!=="playlist"||!this.api)return;let t=++this._followCheck,e=this.data.id,i=()=>t===this._followCheck&&this.data?.type==="playlist"&&this.data.id===e;if(this.data.isOwner){this._follow.following=!1;return}if(typeof this.data.isFollowing=="boolean"){this._follow.following=this.data.isFollowing;return}if(!this._currentUserId){try{this._currentUserId=await this.api.getCurrentUserId()}catch{}if(!i())return}if(this._currentUserId&&e)try{let s=await this.api.checkUserFollowsPlaylist(e,this._currentUserId);if(!i())return;s&&Array.isArray(s)&&s.length>0&&(this._follow.following=s[0])}catch{}}_pinItem(){return this.data.type==="likedsongs"?{id:"user-library",type:"library",title:"User Library",subtitle:"Your collection & liked songs",image:"https://www.gstatic.com/images/icons/material/system/2x/library_music_white_24dp.png",uri:"spotify:user-library"}:{id:this.data.id,type:this.data.type,name:this.data.name||this.data.title,images:this.data.images,uri:this.data.uri,description:this.data.description}}updateHeaderState(){this._hero.updateHeaderState()}_formatDuration(t){if(!t)return"";let e=Math.round(t/6e4),i=Math.floor(e/60),s=e%60;return i>0?`${i}h ${s}m`:`${s} min`}render(){if(!this.data)return c``;if(this._editMode)return this._renderEditMode();let t=this.data,e=t.description||(t.owner?`By ${t.owner.display_name}`:""),i=t.total||(t.tracks?t.tracks.total:null);if(i!=null){let v=new Intl.NumberFormat().format(i);e?e+=` \u2022 ${v} songs`:e=`${v} songs`}let s=t.type==="likedsongs",n=t.type==="album",a=this._trackItems,o=s?"":t.description||"",l=s?"":t.owner?.display_name||"",h=this._formatDuration(this._totalMs),d=t.followers?.total,g=[d!=null?`${new Intl.NumberFormat().format(d)} saves`:"",h].filter(Boolean).join(" \u2022 "),f=c`
            <button class="hero-btn-play" @click=${()=>this._handleHeroPlayClick()}>
                ${this._playback.isPlaying?Fe(28):V(28)}
            </button>`,u=this._pin.entity&&!s?c`
            <button class="hero-pin ${this._pin.isPinned?"pinned":""}" @click=${this._pin.toggle} aria-label="${this._pin.isPinned?"Unpin":"Pin"}" title="${this._pin.isPinned?"Unpin":"Pin"}">
                ${Pt}
            </button>`:"";try{return c`
                <div class="main-scroll-container has-hero ${s?"liked-hero":""} ${n?"album-hero":""}" @scroll=${this._hero.onScroll}>
                    <div class="hero-banner" style="margin-top: 0; display: block !important; position: relative !important; top: 0; left: 0; z-index: 0;">
                        <div class="hero-bg">
                            ${s?"":c`<img src="${t.images?.[0]?.url}"
                                 style="width: 100%; height: 100%; object-fit: cover; filter: var(--spf-hero-art-filter); transform: scale(1.1); opacity: var(--spf-hero-art-opacity);">`}
                        </div>
                        <div class="hero-content">
                        ${s?"":c`
                        <div class="hero-art ${t.images?.[0]?.url?"":t.isLoading?"skeleton-pulse":"art-fallback"}">
                            ${t.images?.[0]?.url?c`
                                <img src="${t.images[0].url}"
                                     class="hero-art-img"
                                     style="opacity: 0; transition: opacity 0.5s ease;"
                                     onload="this.style.opacity = 1; this.parentElement.classList.remove('skeleton-pulse');"
                                     onerror="this.style.display='none'; this.parentElement.classList.remove('skeleton-pulse'); this.parentElement.classList.add('art-fallback');"
                                >
                            `:""}
                        </div>`}
                            <div class="hero-text">
                                <div class="hero-type">${s?"Playlist":t.type}</div>
                                <h1 class="hero-title">${t.name}</h1>
                                ${o?c`<div class="hero-desc">${o}</div>`:""}
                                <div class="hero-subtitle">${e}</div>
                                ${n&&this._artistInfo?c`
                                    <div class="hero-artist" @click=${this._navigateToArtist} role="button" tabindex="0">
                                        <div class="hero-artist-avatar ${this._artistInfo.image?"":"skeleton-pulse"}"
                                             style="${this._artistInfo.image||t.images?.[0]?.url?`background-image: url('${this._artistInfo.image||t.images[0].url}')`:""}"></div>
                                        <span class="hero-artist-name">${this._artistInfo.name}</span>
                                    </div>
                                `:""}
                                ${n&&this._formatReleaseDate()?c`
                                    <div class="hero-release">${this._albumTypeLabel()} • ${this._formatReleaseDate()}</div>
                                `:""}
                                ${l?c`
                                    <div class="hero-owner">
                                        ${t.owner?.id==="spotify"?c`<svg viewBox="0 0 168 168" aria-hidden="true"><path style="fill: var(--spf-on-art)" d="M84 0C37.6 0 0 37.6 0 84s37.6 84 84 84 84-37.6 84-84S130.4 0 84 0zm38.5 121.2a5.2 5.2 0 0 1-7.2 1.7c-19.6-12-44.3-14.7-73.4-8a5.2 5.2 0 1 1-2.3-10.2c31.8-7.3 59.1-4.2 81.1 9.3a5.2 5.2 0 0 1 1.8 7.2zm10.3-22.9a6.5 6.5 0 0 1-9 2.1c-22.5-13.8-56.7-17.8-83.3-9.8a6.5 6.5 0 1 1-3.8-12.5c30.4-9.2 68.1-4.7 94 11.2a6.5 6.5 0 0 1 2.1 9zm.9-23.8C107 59.6 64.9 58.3 40.7 65.6a7.8 7.8 0 1 1-4.5-15c27.8-8.4 74.3-6.8 103.8 10.7a7.8 7.8 0 1 1-8 13.4z"/></svg>`:""}
                                        <span>By&nbsp;<b>${l}</b></span>
                                    </div>`:""}
                                ${g&&!n?c`<div class="hero-meta">${g}</div>`:""}
                                ${n?c`
                                    <div class="hero-actions">
                                        <button class="album-save ${this._albumLiked?"saved":""}" title="${this._albumLiked?"Remove from library":"Save to library"}" @click=${this._toggleLikeAlbum} aria-label="Save album">
                                            ${this._albumLiked?lt:ne}
                                        </button>
                                        ${u}
                                        <div class="ha-right">
                                            ${f}
                                            <button class="hero-btn-icon hero-btn-shuffle" title="Shuffle play" @click=${()=>this._handleAlbumShuffle()}>
                                                ${Yi}
                                            </button>
                                        </div>
                                    </div>
                                `:c`
                                    <div class="hero-actions">
                                        ${s?c`
                                            <button class="hero-btn-icon" title="Shuffle play" @click=${()=>this._handleShufflePlay()}>
                                                ${Yi}
                                            </button>
                                        `:""}
                                        ${f}
                                        ${t.type==="playlist"&&!t.isOwner?c`
                                            <button class="album-save ${this._follow.following?"saved":""}" title="${this._follow.following?"Remove from Your Library":"Add to Your Library"}" aria-label="Follow playlist" @click=${this._toggleFollowPlaylist}>
                                                ${this._follow.following?lt:ne}
                                            </button>
                                        `:""}
                                        ${u}
                                        ${t.type==="playlist"?c`
                                            <button class="hero-btn-icon hero-btn-menu" title="More options" aria-label="More options" @click=${this._openHeaderMenu}>
                                                ${M}
                                            </button>
                                        `:""}
                                    </div>
                                `}
                            </div>
                        </div>
                    </div>
                    <div class="content-wrapper">
                        ${s&&this._genrePills.length?c`
                            <div class="genre-pills">
                                ${this._genrePills.map(v=>c`
                                    <button class="genre-pill ${this._activeGenre===v.genre?"active":""}"
                                            @click=${()=>this._toggleGenre(v.genre)}>${v.label}</button>
                                `)}
                            </div>
                        `:""}
                        <div class="track-list">
                            ${(()=>{let v=this._playback.playingTrackId;return pr([a,v,this._likes.map,t.type],()=>Le(a,(x,b)=>`${(x.track||x)?.id||"na"}:${b}`,(x,b)=>this.renderTrackRow(x.track||x,b+1,v)))})()}
                            ${s&&this._activeGenre&&a.length===0?c`<div style="padding: 32px 16px; text-align: center; color: var(--spf-text-sub);">No liked songs match this filter yet.</div>`:""}
                        </div>
                    </div>
                </div>
            `}catch(v){return console.error("[PlaylistView] RENDER ERROR:",v),c`<div style="padding: 20px; color: red;">Error Rendering View: ${v.message}</div>`}}renderTrackRow(t,e,i=null){if(!t)return"";try{let s=this.data?.type==="album",n=!!i&&t.id===i;return Zr(t,e,(a,o)=>this._handleTrackClick(a,o,e-1),{isPlaying:n,isAlbum:s,liked:this._likes.isLiked(t.id),onSave:(a,o)=>this._handleSaveTrack(a,o),onQueue:(a,o)=>this._handleQueueTrack(a,o),onMenu:(a,o)=>this._handleTrackMenu(a,o)})}catch(s){return console.error("[PlaylistView] Track Render Error:",s,t),c`<div class="track-row error">Error loading track</div>`}}_handleTrackMenu(t,e){t.stopPropagation();let i={...e,anchor:t.currentTarget.getBoundingClientRect()};if(this.data?.type==="playlist"){let s=e?.uri,n=(this.data.tracks?.items||[]).filter(a=>(a?.track||a)?.uri===s).length;i={...i,context:{surface:"playlist",playlistId:this.data.id,canEditItems:!!this.data.canEditItems,snapshotId:this.data.snapshotId||null,uriCount:n}}}this.dispatchEvent(new CustomEvent("open-track-menu",{detail:i,bubbles:!0,composed:!0}))}_toast(t){this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:t},bubbles:!0,composed:!0}))}_attachTrackGenres(t){if(this._artistGenreLocal)for(let e of t){let i=e.track||e;if(!i?.id||this._trackGenres[i.id])continue;let s=new Set;for(let n of i.artists||[])for(let a of this._artistGenreLocal.get(n?.id)||[])s.add(a);s.size&&(this._trackGenres[i.id]=[...s])}}async _enrichGenres(){if(this.config?.appearance?.performance?.lite||this._enrichingGenres)return;let t=this.data?.tracks?.items;if(!this.api||!t?.length)return;this._enrichedArtists||(this._enrichedArtists=new Set);let e=new Set;for(let s of t){let a=((s.track||s).artists||[]).map(o=>o?.id).filter(Boolean);for(let o of a)this._enrichedArtists.has(o)||e.add(o)}let i=[...e].slice(0,24);if(i.length===0){this._attachTrackGenres(t),this._rebuildGenrePills();return}this._artistGenreLocal||(this._artistGenreLocal=new Map),this._enrichingGenres=!0;try{for(let n=0;n<i.length;n+=4){let a=i.slice(n,n+4),o=await Promise.all(a.map(l=>this.api.getArtistGenres(l)));if(a.forEach((l,h)=>{this._artistGenreLocal.set(l,o[h]||[]),this._enrichedArtists.add(l)}),!this.isConnected)return}this._attachTrackGenres(t),this._rebuildGenrePills()}finally{this._enrichingGenres=!1}}_rebuildGenrePills(){let t=new Map;for(let i of Object.values(this._trackGenres))for(let s of i)t.set(s,(t.get(s)||0)+1);let e=[...t.entries()].filter(([,i])=>i>=2).sort((i,s)=>s[1]-i[1]).slice(0,12).map(([i])=>({genre:i,label:this._titleCase(i)}));this._activeGenre&&!e.some(i=>i.genre===this._activeGenre)&&(this._activeGenre=null),this._genrePills=e}_titleCase(t){return String(t).replace(/\b\w/g,e=>e.toUpperCase())}_toggleGenre(t){this._activeGenre=this._activeGenre===t?null:t}_handleSaveTrack(t,e){if(t.stopPropagation(),!!e?.id)return this._likes.toggle(e.id)}async _handleQueueTrack(t,e){if(t.stopPropagation(),!this.api||!e?.uri)return;let i=await this.api.addToQueue(e.uri);this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:i?.success?"Added to queue":"Failed to add to queue"},bubbles:!0,composed:!0}))}async _handleTrackClick(t,e,i=null){if(t.target.closest("button"))return;let s=this.data.type,n=i!=null&&!this._activeGenre?i:null;if(this._playback.startTrack(e.id,{playing:!0}),s==="likedsongs"){let a=await this.api.getCurrentUserId();if(a){let o=`spotify:user:${a}:collection`;await this.api.playMedia(o,"playlist",null,{offset_uri:e.uri,offset_position:n})}else await this.api.playMedia(e.uri,"track")}else await this.api.playMedia(this.data.uri,s,null,{offset_uri:e.uri,offset_position:n})}_handleShufflePlay(){this._playback.hold("playing"),this._playback.playContext()}_handleHeroPlayClick(){w("light"),this._playback.heroClick()}async _toggleFollowPlaylist(t){t?.stopPropagation();let e=this.data?.id;!e||!this.api||(this._followCheck++,await this._follow.toggle(async i=>{if(!await pe(this,this.api,{id:e},i))return!1;let s=this.data;return s?.id===e&&(s.isFollowing=i,s.isOwner||(s.canEditItems=ps(s,{isFollowing:i}))),!0}))}_openHeaderMenu(t){t?.stopPropagation();let e=this.data;e&&gi(this,{header:{image:e.images?.[0]?.url||"",name:e.name,subtitle:e.owner?.display_name||"Playlist"},items:fi(e,{isOwner:!!e.isOwner,canEdit:!!e.canEditItems,isFollowing:this._follow.following,canPin:!!this._pin.entity,isPinned:this._pin.isPinned}),anchor:t?.currentTarget?.getBoundingClientRect?.()||null,actions:{edit:()=>this._enterEditMode(),"toggle-public":()=>Ht(this,this.api,this.data,"public"),"toggle-collab":()=>Ht(this,this.api,this.data,"collaborative"),pin:()=>this._pin.toggle(),follow:()=>this._toggleFollowPlaylist(),unfollow:()=>this._toggleFollowPlaylist(),delete:()=>vi(this,this.api,this.data)}})}_enterEditMode(){if(this.data?.canEditItems){if(this.data.tracksComplete===!1){this._toast("Tracks are still loading \u2014 try again in a moment.");return}this._editPlaylistId=this.data.id,this._editSession++,this._editMode=!0}}_onEditDone(){this._editMode=!1}_renderEditMode(){let t=this.data;return c`
            <div class="main-scroll-container edit-mode">
                ${ur(this._editSession,c`
                    <spotifyx-playlist-editor
                        .api=${this.api}
                        .playlistId=${t.id}
                        .name=${t.name}
                        .description=${t.description}
                        .snapshotId=${t.snapshotId}
                        .isPublic=${t.public}
                        .collaborative=${t.collaborative}
                        .tracks=${t.tracks}
                        @done=${this._onEditDone}
                    ></spotifyx-playlist-editor>
                `)}
            </div>
        `}async _checkAlbumLike(){if(!(!this.api||!this.data?.id))try{let t=await this.api.checkAlbumFavorites(this.data.id);typeof t=="boolean"?this._albumLiked=t:t&&typeof t=="object"&&(this._albumLiked=t[this.data.id]===!0)}catch{}}async _fetchArtistInfo(){let t=this.data?.artists?.[0];if(!t?.id){this._artistInfo=null;return}if(this._artistInfo?.id!==t.id&&(this._artistInfo={id:t.id,name:t.name,image:""},!!this.api))try{let e=k((await this.api.getArtist(t.id))?.images,A);e&&this._artistInfo?.id===t.id&&(this._artistInfo={...this._artistInfo,image:e})}catch{}}async _toggleLikeAlbum(t){if(t&&t.stopPropagation(),!this.api||!this.data?.id)return;w("success");let e=!this._albumLiked;this._albumLiked=e;let i=e?await this.api.saveAlbumFavorites(this.data.id):await this.api.removeAlbumFavorites(this.data.id);!i||i.success===!1?(this._albumLiked=!e,this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:"Failed to update your library."},bubbles:!0,composed:!0}))):this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:e?"Added to your library.":"Removed from your library."},bubbles:!0,composed:!0}))}_handleAlbumShuffle(){w("light"),this._playback.hold("playing");try{this.api?.fetchSpotifyPlus("player_shuffle",{state:"true"},!1)}catch{}this._playback.playContext()}_navigateToArtist(t){t&&t.stopPropagation();let e=this._artistInfo?.id||this.data?.artists?.[0]?.id;if(!e)return;let i=this._artistInfo?.name||this.data?.artists?.[0]?.name||"";this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`artist:${e}`,data:{title:i,type:"artist",subtitle:"Artist"}},bubbles:!0,composed:!0}))}_albumTypeLabel(){let t=this.data?.album_type||this.data?.type||"album",e=this.data?.total_tracks||this.data?.tracks?.total||this.data?.tracks?.items?.length||0;return t==="single"?e>1&&e<=6?"EP":"Single":t==="compilation"?"Compilation":t==="album"&&e>0&&e<=6?"EP":"Album"}_formatReleaseDate(){let t=this.data?.release_date;if(!t)return"";if(this.data?.release_date_precision==="year"||/^\d{4}$/.test(t))return t.slice(0,4);let i=new Date(t);if(isNaN(i.getTime()))return t;let n=i.getFullYear()===new Date().getFullYear()?{month:"short",day:"numeric"}:{month:"short",day:"numeric",year:"numeric"};return i.toLocaleDateString(void 0,n)}};customElements.define("spotifyx-playlist-view",_s);var ys=class extends _{static get styles(){return[$,qt,ui,m`
                .artist-hero { 
                    height: 375px !important; 
                    min-height: 375px !important; 
                    max-height: 375px !important;
                    display: block !important;
                    position: relative !important;
                    margin-top: 0 !important;
                    width: 100% !important;
                    overflow: visible !important;
                }
                /* Ensure this specific element behaves as expected */
                .artist-hero .hero-bg {
                     height: 100% !important;
                     overflow: visible !important;
                }
            `]}static get properties(){return{data:{type:Object},api:{type:Object},config:{type:Object},pinned:{type:Object},playingTrackId:{type:String},currentTrackId:{type:String},isPlaying:{type:Boolean}}}constructor(){super(),this.playingTrackId=null,this.currentTrackId=null,this.isPlaying=!1,this._pin=new Ut(this,{getPinId:()=>this.data.id,getPinItem:()=>({id:this.data.id,type:this.data.type,name:this.data.name||this.data.title,images:this.data.images,uri:this.data.uri})}),this._likes=new Bt(this,{getApi:()=>this.api,getIds:()=>this.data?.topTracks?.map(t=>t.id||t.track?.id),maxPerCheck:50,verify:"each",onToggled:(t,e)=>{if(e){this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:t?"Added to Liked Songs":"Removed from Liked Songs"},bubbles:!0,composed:!0}));return}this.dispatchEvent(new CustomEvent("show-alert",{detail:{title:"Action Failed",message:"Failed to update favorite.",confirmText:"OK",size:"mini"},bubbles:!0,composed:!0}))},onCorrected:t=>console.warn(`[SpotifyArtistView] Track like mismatch for ${t}. Correcting.`)}),this._playback=new Nt(this,{getApi:()=>this.api,getContext:()=>({uri:this.data.uri,type:"artist"})}),this._hero=new xt(this,{getTitle:()=>this.data?.name||"",heroImage:".artist-hero .hero-bg img",isLite:()=>this.config?.appearance?.performance?.lite,fade:{textStart:150,textSpan:50},dedupe:!0}),this._followCheck=0,this._follow=new pt(this,{verify:t=>this._verifyFollow(t),onCorrected:()=>console.warn("[SpotifyArtistView] Follow state mismatch detected after verification. Correcting.")})}connectedCallback(){super.connectedCallback(),this._pin.check()}disconnectedCallback(){super.disconnectedCallback()}updated(t){if(t.has("data")){let e=t.get("data"),i=!e||e.id!==this.data?.id,s=!i&&!!this.data?.isLoading&&!this.data.topTracks&&!!e.topTracks;(i||s)&&this._likes.reset(),this._pin.check(),(i||s)&&this._checkFollowStatus(),(i||e?.topTracks!==this.data?.topTracks)&&this._likes.check()}this._hero.syncSoon()}async _checkFollowStatus(){if(!this.api||!this.data)return;let t=++this._followCheck,e=this.data.id,i=await this.api.checkArtistsFollowing(e);t!==this._followCheck||this.data?.id!==e||i!==null&&(this._follow.following=i)}async _verifyFollow(t){if(!t||!this.api||this.data?.id!==t)return null;let e=await this.api.checkArtistsFollowing(t);return this.data?.id===t?e:null}async _toggleFollow(){if(!this.api||!this.data)return;let t=this.data.id;this._followCheck++,!await this._follow.toggle(async i=>(i?await this.api.followArtist(t):await this.api.unfollowArtist(t)).success,t)&&this.dispatchEvent(new CustomEvent("show-alert",{detail:{title:"Follow Action Failed",message:"Failed to update follow status.",confirmText:"OK",size:"mini"},bubbles:!0,composed:!0}))}_toggleTrackLike(t,e){if(e&&e.stopPropagation(),!!t)return this._likes.toggle(t.id)}updateHeaderState(){this._hero.updateHeaderState()}_playPopularTrack(t){if(!t||!this.api||!this.data||!this.data.topTracks)return;let e=[...this.data.topTracks],i=t.id,s=e.findIndex(l=>l.id===i||l.track&&l.track.id===i);if(s===-1)return;this._playback.startTrack(i);let[n]=e.splice(s,1);for(let l=e.length-1;l>0;l--){let h=Math.floor(Math.random()*(l+1));[e[l],e[h]]=[e[h],e[l]]}let o=[n,...e].map(l=>l.uri||l.track?.uri).filter(Boolean);o.length!==0&&this.api.playMedia(o,"track",null,{shuffle:!1})}_navigate(t,e,i){i&&i.stopPropagation(),this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:t,data:e},bubbles:!0,composed:!0}))}render(){return this.data?this.renderArtistProfile(this.data):c`<div class="loading-spinner"></div>`}renderArtistProfile(t){return c`
            <div class="main-scroll-container has-hero" @scroll=${this._hero.onScroll}>
                <div class="artist-hero">
                    <div class="hero-bg skeleton-pulse">
                         <img src="${t.images?.[0]?.url}" 
                             style="width: 100%; height: 100%; object-fit: cover; object-position: center 20%; opacity: 0; transition: opacity 0.5s ease;"
                             onload="this.style.opacity = 1; this.parentElement.classList.remove('skeleton-pulse');"
                        >
                    </div>
                    <div class="hero-gradient"></div>
                    <div class="artist-header-content">
                        <h1 class="artist-hero-name">${t.name}</h1>
                        <div class="hero-stats">
                            ${t.followers?.total?c`<span>${t.followers.total.toLocaleString()} followers</span>`:""}
                            ${t.genres?.length?c`<span> • ${t.genres.slice(0,3).join(", ")}</span>`:""}
                        </div>
                        <div class="hero-actions">
                            <button class="hero-btn-play" @click=${()=>this._playback.heroClick()}>
                                ${this._playback.isPlaying?Fe(28):V(28)}
                            </button>
                            ${this._pin.entity?c`
                                <button class="hero-pin ${this._pin.isPinned?"pinned":""}" @click=${this._pin.toggle}
                                        aria-label="${this._pin.isPinned?"Unpin":"Pin"}" title="${this._pin.isPinned?"Unpin":"Pin"}">
                                    ${Pt}
                                </button>
                            `:""}

                            <button class="hero-btn-fav ${this._follow.following?"is-favorite":""}" @click=${this._toggleFollow}>
                                ${this._follow.following?"FOLLOWING":"FOLLOW"}
                            </button>
                        </div>
                    </div>
                </div>
                <div class="content-wrapper">
                    ${t.topTracks===null||t.topTracks?.length?c`
                        <section class="artist-section">
                            <h2>Popular</h2>
                            <div class="artist-track-grid">
                                ${t.topTracks===null?Array(5).fill(0).map(()=>Xr()):t.topTracks.map(e=>this.renderArtistTopTrack(e.track||e))}
                            </div>
                        </section>
                    `:""}
                    
                    ${t.albums===null||t.albums?.length||t.albumsFailed?zt({...hi,header:c`
                            <div class="section-header">
                                <h2 style="margin: 0;">Discography</h2>
                                <button class="see-all-btn" @click=${()=>this._navigate(`artist-discography:${t.id}`,{name:t.name,id:t.id})} style="color: var(--spf-text-sub);">SEE ALL</button>
                            </div>`,items:t.albums,emptyText:"Couldn't load the discography.",type:"album",onItem:(e,i,s,n)=>this._navigate(`album:${e.id}`,e,n)}):""}

                    ${t.playlists===void 0||t.playlists?.length?zt({...hi,header:c`<h2>Appears On</h2>`,items:t.playlists,type:"playlist",onItem:e=>this._navigate(`playlist:${e.id}`,e)}):""}

                    ${t.similarArtists===null||t.similarArtists?.length?zt({...hi,header:c`<h2>Fans Also Like</h2>`,items:t.similarArtists,type:"artist",onItem:(e,i,s,n)=>this._navigate(`artist:${e.id}`,e,n)}):""}
                </div>
            </div>
        `}renderArtistTopTrack(t){let e=this._likes.isLiked(t.id),s=this._playback.playingTrackId===t.id;return Kr(t,()=>this._playPopularTrack(t),n=>{n.preventDefault(),n.stopPropagation(),j(this,t,{anchorEl:n.currentTarget})},n=>this._toggleTrackLike(t,n),e,s)}};customElements.define("spotifyx-artist-view",ys);var xs=class extends _{static get properties(){return{data:{type:Object}}}static get styles(){return[$,dt,m`
                 :host { 
                     display: block; 
                     width: 100%; 
                     height: 100%; 
                     position: relative; 
                     z-index: 0;
                     --list-row-art: 48px;
                     --list-row-gap: 16px;
                 }
                 .section-table-container {
                     padding: 0; /* Remove padding to allow full width rows */
                     /* Clear the app header (which overlays the top) + safe area */
                     padding-top: calc(64px + var(--spf-safe-top, 0px));
                     padding-bottom: 24px;
                     background: var(--spf-bg);
                     min-height: 100%;
                 }

                 /* Rows (renderListRow): 48px art in a 56px column, ruled
                    lines, no minimum height, hover even on touch screens. */
                 .row {
                     grid-template-columns: 56px 1fr; /* Image, Details */
                     min-height: 0;
                     transition: background 0.2s;
                     border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.05);
                 }
                 .row:hover { background: rgba(var(--spf-ink-rgb), 0.1); }
                 .art { box-shadow: 0 2px 4px rgba(var(--spf-shadow-rgb), 0.3); }
                 .sub { margin-top: 4px; }
                 /* "Loading more..." */
                 .empty { padding: 20px; }
                 
                 @media (min-width: 769px) {
                     .row {
                         grid-template-columns: 56px 2fr 1fr; /* Image, Title/Sub, Extra Info? */
                     }
                 }
            `]}constructor(){super(),this._scroll=bi(this,{nearBottom:300})}updated(t){t.has("data")&&this._scroll.sync()}updateHeaderState(){this._scroll.updateHeaderState()}render(){if(!this.data)return c``;let{items:t,isLoading:e}=this.data;return c`
            <div class="main-scroll-container" @scroll=${this._scroll.onScroll} style="height: 100%; overflow-y: auto; overflow-x: hidden; overscroll-behavior-y: auto; overscroll-behavior-x: none; position: relative;">
                <div class="section-table-container">
                    ${t&&t.length>0?t.map(i=>this.renderTableRow(i)):""}
                    ${e?G("Loading more..."):""}
                </div>
            </div>
        `}renderTableRow(t){if(!t)return"";let e=t.type;return ht(t,e,{name:t.name||"Unknown",subtitle:N(t,e,O.list),fallbackArt:!1,onClick:()=>{this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`${e}:${t.id}`,data:t},bubbles:!0,composed:!0}))}})}};customElements.define("spotifyx-section-view",xs);var Ft=class r extends _{static get properties(){return{hass:{type:Object},api:{type:Object},config:{type:Object},pageId:{type:String},data:{type:Object},_contextData:{type:Object,state:!0},pinned:{type:Object}}}static get styles(){return[$,qt]}shouldUpdate(t){let e=this._deriveHassState();return!(t.size===1&&t.has("hass")&&t.get("hass")&&!e)}_deriveHassState(){let t=this.api?.entityId||this.config?.entity,e=ze(this.hass,t),i=Gi(this.hass,t),s=Ct(this.hass,t,this._contextData?.uri),n=this.pinned?.sensorEntity&&this.hass?this.hass.states[this.pinned.sensorEntity]:void 0,a=e!==this._playingTrackId||i!==this._currentTrackId||s!==this._isPlaying||n!==this._pinnedSensorState;return this._playingTrackId=e,this._currentTrackId=i,this._isPlaying=s,this._pinnedSensorState=n,a}constructor(){super(),this._contextData=null,this._currentUserId=null,this._loadGeneration=0,this._pendingLoad=null,this._playingTrackId=null,this._currentTrackId=null,this._isPlaying=!1,this._pinnedSensorState=void 0}updated(t){(t.has("pageId")||t.has("hass")||t.has("api"))&&this.pageId&&this.hass&&this.api&&this.loadPageData()}_handleLoadMore(){return mn(this._loadContext(this.pageId))}_loadSectionMore(){return gn(this._loadContext(this.pageId))}_commit(t,{replace:e=!1,cache:i=!0,pageId:s=this.pageId}={}){t&&(this._contextData=e?t:{...this._contextData,...t}),i&&(un(this._contextData)?r.cacheSet(s,this._contextData):r.invalidate(s))}_loadContext(t,e=null){let i=this,s=this._loadGeneration,n=e||(()=>i.pageId===t&&i._loadGeneration===s);return{get api(){return i.api},user:{get id(){return i._currentUserId},set id(a){i._currentUserId=a}},current:()=>n()?i._contextData:null,commit:(a,o)=>n()?(i._commit(a,{...o,pageId:t}),!0):!1,claimPager:()=>i._pagerContext(t)}}_pagerContext(t){let e=Symbol("playlist-pager");return r.pagerTokens.set(t,e),this._loadContext(t,()=>r.pagerTokens.get(t)===e&&this.pageId===t)}static stateCache=new Map;static MAX_CACHE_ENTRIES=30;static pagerTokens=new Map;static cacheSet(t,e){this.stateCache.has(t)&&this.stateCache.delete(t),this.stateCache.set(t,e),this.stateCache.size>this.MAX_CACHE_ENTRIES&&this.stateCache.delete(this.stateCache.keys().next().value)}static invalidate(t){this.stateCache.delete(t)}static clearAll(){this.stateCache.clear(),this.pagerTokens.clear()}async refresh(t=null){if(this.pageId){if(t&&this._contextData){this._commit(t);return}r.invalidate(this.pageId),r.pagerTokens.delete(this.pageId),this._loadGeneration++,this._contextData=null,await this.loadPageData()}}async loadPageData(){if(!this.pageId)return;let t,e;this.pageId==="likedsongs"?(t="likedsongs",e="me"):[t,e]=this.pageId.split(":");let i=t==="playlist"&&!!this.data?.autoEdit;i&&(this.data.autoEdit=!1);let s=this._pendingLoad;if(s&&s.generation===this._loadGeneration)return i&&(this._contextData?.isLoading?s.options.autoEdit=!0:this._contextData={...this._contextData,autoEdit:!0}),s.promise;if(this._contextData&&this._contextData.id===e&&this._contextData.type===t){i&&(this._contextData={...this._contextData,autoEdit:!0});return}if(r.stateCache.has(this.pageId)){this._contextData=r.stateCache.get(this.pageId),i&&(this._contextData={...this._contextData,autoEdit:!0}),this.requestUpdate(),this._contextData?.type==="playlist"&&this._contextData.tracksComplete===!1&&fs(this._pagerContext(this.pageId));return}let n=this._contextData={type:t,id:e,isLoading:!0,name:"Loading...",items:[],offset:0,total:null,hasMore:!0,images:[],tracks:null,albums:null,playlists:null,topTracks:null,similarArtists:null},a=this,o=Object.assign(this._loadContext(this.pageId),{type:t,id:e,options:{autoEdit:i,artistName:this.data?.name,get lastFmApiKey(){return a.config?.integrations?.lastfm?.api_key}}}),l=this._pendingLoad={generation:this._loadGeneration,options:o.options,promise:null};return l.promise=this._runLoader(t,o,n).finally(()=>{this._pendingLoad===l&&(this._pendingLoad=null)}),l.promise}async _runLoader(t,e,i){let s;try{Object.prototype.hasOwnProperty.call(gs,t)?s=await gs[t](e):(console.warn("[ContextView] No loader for page type:",t),this._contextData={...this._contextData,isLoading:!1,name:"Page not found"})}catch(n){console.error("Failed to load context data",n)}this._contextData===i&&(this._contextData={...i,...Vt}),typeof s=="function"&&s()}updateHeaderState(){if(this._contextData?.loadFailed){this.refresh();return}let t=this.shadowRoot.querySelector("spotifyx-artist-view")||this.shadowRoot.querySelector("spotifyx-playlist-view")||this.shadowRoot.querySelector("spotifyx-context-list")||this.shadowRoot.querySelector("spotifyx-section-view");t&&typeof t.updateHeaderState=="function"&&t.updateHeaderState()}render(){if(!this._contextData)return c`<div class="scroll-content loading"><div class="loading-spinner"></div></div>`;let t=this._contextData.type;return t==="playlist"||t==="album"||t==="likedsongs"?c`
                <spotifyx-playlist-view
                    .data=${this._contextData}
                    .api=${this.api}
                    .config=${this.config}
                    .pinned=${this.pinned}
                    .playingTrackId=${this._playingTrackId}
                    .currentTrackId=${this._currentTrackId}
                    .isPlaying=${this._isPlaying}
                    .pinnedSensorState=${this._pinnedSensorState}
                    @load-more=${this._handleLoadMore}
                ></spotifyx-playlist-view>
            `:t==="artist"?c`
                <spotifyx-artist-view
                    .data=${this._contextData}
                    .api=${this.api}
                    .config=${this.config}
                    .pinned=${this.pinned}
                    .playingTrackId=${this._playingTrackId}
                    .currentTrackId=${this._currentTrackId}
                    .isPlaying=${this._isPlaying}
                ></spotifyx-artist-view>
            `:t==="section"?c`
                <spotifyx-section-view
                    .data=${this._contextData}
                    .api=${this.api}
                    @load-more=${this._loadSectionMore}
                ></spotifyx-section-view>
            `:t==="artist-discography"?c`
                <spotifyx-context-list 
                    .data=${this._contextData} 
                    .type=${"album"}
                    @load-more=${this._handleLoadMore}
                ></spotifyx-context-list>
            `:c`
            <spotifyx-playlist-view
                .data=${this._contextData}
                .api=${this.api}
                .playingTrackId=${this._playingTrackId}
                .currentTrackId=${this._currentTrackId}
                .isPlaying=${this._isPlaying}
                .pinnedSensorState=${this._pinnedSensorState}
            ></spotifyx-playlist-view>
        `}};customElements.define("spotifyx-context-view",Ft);var _n=m`
    :host { display: block; height: 100%; --list-row-art: 56px; --list-row-gap: 14px; }

    .l-scroll {
        height: 100%; overflow-y: auto; overflow-x: hidden;
        background: var(--spf-bg);
    }

    /* ---- Top bar (mobile owns its own title + search affordance) ---- */
    .l-top {
        position: sticky; top: 0; z-index: 5;
        display: flex; align-items: center; gap: 12px;
        /* Explicit row height: 12 + 40 + 8 = 60px total, exactly the pills'
           sticky offset below — otherwise a seam opens between the two bars. */
        height: 40px;
        padding: calc(var(--spf-safe-top, 0px) + 12px) 16px 8px;
        background: var(--spf-bg);
    }
    .l-title { flex: 1; min-width: 0; font-size: var(--spf-text-xl, 22px); font-weight: 900; color: var(--spf-text-main); }
    .l-icon-btn {
        flex: 0 0 auto; background: none; border: none; color: var(--spf-text-main); cursor: pointer;
        padding: 6px; display: flex; align-items: center; justify-content: center;
    }
    @media (hover: hover) { .l-icon-btn:hover { color: var(--spf-text-sub); } }

    .body { padding-bottom: 120px; }

    /* ---- Rows (renderListRow) ---- */
    .row-menu-btn {
        background: none; border: none; cursor: pointer; color: var(--spf-text-sub);
        width: 40px; height: 40px; padding: 0;
        display: flex; align-items: center; justify-content: center;
    }
    @media (hover: hover) { .row-menu-btn:hover { color: var(--spf-text-main); } }
    .art.liked {
        background: linear-gradient(135deg, #4a35d6 0%, #8d7bf0 100%);
        display: flex; align-items: center; justify-content: center;
    }
    /* Sizes and colours the shared heartIcon(true) (its 18px / currentColor attributes give way). */
    .art.liked svg { width: 26px; height: 26px; fill: var(--spf-on-media); }
    /* Flex so the Liked Songs row can lead its subtitle with a pin icon. */
    .sub { display: flex; align-items: center; gap: 5px; }
    .sub .pin { color: var(--spf-brand-text); flex: 0 0 auto; }

    /* ================= MOBILE ================= */
    @media (max-width: 768px) {
        .pills { top: calc(var(--spf-safe-top, 0px) + 60px); }
    }

    /* "+ New" playlist pill: desktop-only — mobile has the l-top icon button. */
    .pill-create { display: none; }

    /* Sort toggle pill — right end of the pills row, same size as the tab pills. */
    .pill-sort {
        margin-left: auto;
        display: inline-flex; align-items: center; gap: 6px;
    }
    .pill-sort svg { color: var(--spf-text-sub); }
    @media (hover: hover) { .pill-sort:hover { color: var(--spf-brand-text); } }

    .scroll-sentinel { height: 1px; }

    /* ================= DESKTOP ================= */
    @media (min-width: 769px) {
        .l-top { display: none; }
        .pill-create { display: inline-flex; }
        /* Constrain the single-column list to a comfortable centered width so the
           rows don't stretch the full width of the modal with empty space. */
        .body, .pills, .row, .skel, .empty {
            max-width: 760px; margin-left: auto; margin-right: auto;
            box-sizing: border-box;
        }
    }
`;var yn=[{type:"playlist",label:"Playlists"},{type:"album",label:"Albums"},{type:"artist",label:"Artists"}],wt=50,Ga=500,ws=class extends _{static get properties(){return{hass:{type:Object},api:{type:Object},config:{type:Object},pinned:{type:Object},_filter:{type:String,state:!0},_recent:{type:Array,state:!0},_playlists:{type:Array,state:!0},_albums:{type:Array,state:!0},_artists:{type:Array,state:!0}}}static get styles(){return[$,dt,pi,_n]}constructor(){super(),this._filter=null,this._recent=null,this._playlists=null,this._albums=null,this._artists=null,this._loading={},this._paging={}}firstUpdated(){this._loadRecent()}shouldUpdate(t){let e=this._playingSignature(),i=e!==this._playingSig;return this._playingSig=e,!(t.has("hass")&&t.size===1&&!i)}_playingSignature(){let t=rt(this.hass,this.config?.entity);if(!t||t.state!=="playing")return"";let e=t.attributes||{};return`${e.media_context_content_id}|${e.media_content_id}`}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.requestUpdate()}updated(){let t=this.renderRoot.querySelector(".scroll-sentinel"),e=this._filter,i=`${e}|${e?this[this._bucketKey(e)]?.length:""}|${this._paging[e]?.visible}`;t===this._observedSentinel&&i===this._observedRowsKey||(this._observedSentinel=t,this._observedRowsKey=i,this._observer?.disconnect(),t&&(this._observer||(this._observer=new IntersectionObserver(s=>{s.some(n=>n.isIntersecting)&&this._filter&&this._loadMore(this._filter)},{root:this.renderRoot.querySelector(".l-scroll"),rootMargin:"300px"})),this._observer.observe(t)))}disconnectedCallback(){super.disconnectedCallback(),this._observer?.disconnect(),this._observer=null,this._observedSentinel=null}async _loadRecent(){if(!(this._recent||this._loading.recent||!this.api)){this._loading.recent=!0;try{let t=b=>b.catch(()=>null),[e,i,s,n]=await Promise.all([this.api.getRecentTracks({limit:50,since:Date.now()-nt.RECENT_SHARE_MS}),t(this.api.getSavedAlbums({limit:12,sort_result:!1})),t(this.api.getSavedPlaylists({limit:12,sort_result:!1})),t(this.api.getFollowedArtists({limit:12,sort_result:!1}))]),a=e?.items||[],o=new Set,l=[],h=[],d=[];for(let b of a){if(l.length>=30)break;let y=b.context;if(y?.type==="playlist"&&y.uri){let P=y.uri.split(":").pop();if(!o.has("p"+P)){o.add("p"+P);let jt={type:"playlist",id:P,uri:y.uri,name:null};l.push(jt),h.push(jt)}}else if(b.track?.album?.id){let P=b.track.album;o.has("a"+P.id)||(o.add("a"+P.id),l.push({type:"album",id:P.id,uri:P.uri,name:P.name,images:P.images,artists:b.track.artists}))}let S=b.track?.artists?.[0];if(S?.id&&d.length<8&&!o.has("r"+S.id)&&l.length<30){o.add("r"+S.id);let P={type:"artist",id:S.id,uri:S.uri||`spotify:artist:${S.id}`,name:S.name};l.push(P),d.push(P)}}let p=i?.items||[],g=s?.items||[],f=n?.items||[],u=[{type:"playlist",prefix:"p",items:g},{type:"album",prefix:"a",items:p},{type:"artist",prefix:"r",items:f}],v=0;for(let b=0;v<12;b++){let y=!1;for(let S of u){if(v>=12)break;let P=S.items[b];if(!P?.id)continue;y=!0;let jt=S.prefix+P.id;o.has(jt)||(o.add(jt),l.push({...P,type:S.type}),v++)}if(!y)break}let x=new Map(f.map(b=>[b.id,b]));await Promise.all([...h.map(async b=>{try{let y=await this.api.getPlaylist(b.id);y&&(b.name=y.name,b.images=y.images,b.owner=y.owner,b.uri=y.uri||b.uri,b.public=y.public,b.collaborative=y.collaborative,b.description=y.description)}catch{}}),...d.map(async b=>{let y=x.get(b.id);if(y?.images?.length){b.images=y.images;return}try{let S=await this.api.getArtist(b.id);S?.images&&(b.images=S.images)}catch{}})]),this._recent=l.filter(b=>b.type!=="playlist"||b.name)}catch(t){console.error("[Library] Recent load failed",t),this._recent=[]}finally{this._loading.recent=!1}}}_bucketKey(t){return t==="playlist"?"_playlists":t==="album"?"_albums":"_artists"}async _fetchPage(t,e){if(t==="playlist")return{items:(await this.api.getSavedPlaylists(e))?.items||[]};if(t==="album")return{items:(await this.api.getSavedAlbums(e))?.items||[]};let{offset:i,...s}=e,n=await this.api.getFollowedArtists(s);return{items:n?.items||[],after:n?.after||null}}async _loadBucket(t){let e=this._bucketKey(t);if(this[e]||this._loading[t]||!this.api)return;this._loading[t]=!0;let i=this._paging[t]={offset:0,after:null,hasMore:!1,visible:wt};try{if(et(t)==="alpha"){let s=await this._fetchPage(t,{limit_total:Ga,sort_result:!0});this[e]=s.items}else{let s=await this._fetchPage(t,{limit:wt,offset:0,sort_result:!1});this[e]=s.items,i.offset=s.items.length,i.after=s.after||null,i.hasMore=s.items.length>=wt}}catch(s){console.error(`[Library] ${t} load failed`,s),this[e]=[]}finally{this._loading[t]=!1,this.requestUpdate()}}async _loadMore(t){let e=this._bucketKey(t),i=this._paging[t],s=this[e];if(!(!i||!s||this._loading[t])){if(et(t)==="alpha"){i.visible<s.length&&(i.visible+=wt,this.requestUpdate());return}if(i.hasMore){this._loading[t]=!0,this.requestUpdate();try{let n=t==="artist"?{limit:wt,after:i.after,sort_result:!1}:{limit:wt,offset:i.offset,sort_result:!1},a=await this._fetchPage(t,n);this[e]=s.concat(a.items),i.offset+=a.items.length,i.after=a.after||null,i.hasMore=a.items.length>=wt}catch(n){console.error(`[Library] ${t} page load failed`,n),i.hasMore=!1}finally{this._loading[t]=!1,this.requestUpdate()}}}}_setFilter(t){this._filter=t,t&&this._loadBucket(t)}playlistChanged({playlistId:t,action:e,patch:i}={}){t&&e==="edit"&&i?this._updatePlaylistRows(t,s=>({...s,...i})):t&&e==="unfollow"?this._updatePlaylistRows(t,()=>null):this.refresh()}_updatePlaylistRows(t,e){let i=(a,o)=>{if(!a?.some(o))return{list:a,dropped:0};let l=[];for(let h of a){let d=o(h)?e(h):h;d&&l.push(d)}return{list:l,dropped:a.length-l.length}},s=i(this._playlists,a=>a.id===t);this._playlists=s.list,this._recent=i(this._recent,a=>a.type==="playlist"&&a.id===t).list;let n=this._paging.playlist;n&&s.dropped&&(n.offset=Math.max(0,n.offset-s.dropped))}refresh(t=!1){this._playlists=null,this._recent=null,delete this._paging.playlist,t&&(this._albums=null,this._artists=null,delete this._paging.album,delete this._paging.artist),this._filter?this._loadBucket(this._filter):this._loadRecent()}_createPlaylist(){this.dispatchEvent(new CustomEvent("open-playlist-dialog",{detail:{mode:"create"},bubbles:!0,composed:!0}))}_toggleSort(){let t=this._filter;t&&(Ui(t,et(t)==="alpha"?"recents":"alpha"),this[this._bucketKey(t)]=null,delete this._paging[t],this._loadBucket(t),this.requestUpdate())}_isPlaying(t){return t?Ct(this.hass,this.config?.entity,t):!1}_navigate(t,e){this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`${t}:${e.id}`,data:{title:e.name,type:t,subtitle:t==="artist"?"Artist":""}},bubbles:!0,composed:!0}))}_navigateLiked(){this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:"likedsongs"},bubbles:!0,composed:!0}))}_openSearch(){this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:"search"},bubbles:!0,composed:!0}))}render(){return c`
            <div class="l-scroll">
                <div class="l-top">
                    <div class="l-title">Your Library</div>
                    <button class="l-icon-btn" @click=${this._openSearch} aria-label="Search">
                        ${ct(24)}
                    </button>
                    <button class="l-icon-btn" @click=${this._createPlaylist} aria-label="Create playlist" title="Create playlist">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>
                    </button>
                </div>

                <div class="pills">
                    ${yn.map(t=>c`
                        <button class="pill ${this._filter===t.type?"active":""}"
                                @click=${()=>this._setFilter(this._filter===t.type?null:t.type)}>${t.label}</button>`)}
                    <button class="pill pill-create" @click=${this._createPlaylist} title="Create playlist">+ New</button>
                    ${this._filter?c`
                        <button class="pill pill-sort" @click=${this._toggleSort} title="Change sort order">
                            ${We}
                            ${et(this._filter)==="alpha"?"A\u2013Z":"Recents"}
                        </button>`:""}
                </div>

                <div class="body">${this._renderBody()}</div>
            </div>
        `}_renderBody(){return this._filter?this._renderBucket(this._filter):c`
            ${this._renderLikedRow()}
            ${this._recent===null?Ot(5):this._recent.map(t=>this._renderRow(t,t.type))}
        `}_renderBucket(t){let e=this[this._bucketKey(t)];if(e===null)return Ot(8);if(!e.length){let o=yn.find(l=>l.type===t)?.label.toLowerCase()||"items";return G(`No ${o} yet.`)}let i=this._paging[t],s=et(t)==="alpha",n=s&&i?e.slice(0,i.visible):e,a=s?n.length<e.length:!!i?.hasMore;return c`
            ${n.map(o=>this._renderRow(o,t))}
            ${this._loading[t]?Ot(2):""}
            ${a&&!this._loading[t]?c`<div class="scroll-sentinel"></div>`:""}
        `}_renderLikedRow(){return c`
            <div class="row" @click=${this._navigateLiked}>
                <div class="art liked">${Ue(!0)}</div>
                <div class="info">
                    <div class="name">Liked Songs</div>
                    <div class="sub">
                        <svg class="pin" width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M16 9V4h1c.55 0 1-.45 1-1s-.45-1-1-1H7c-.55 0-1 .45-1 1s.45 1 1 1h1v5c0 1.66-1.34 3-3 3v2h5.97v7l1 1 1-1v-7H19v-2c-1.66 0-3-1.34-3-3z"/></svg>
                        Playlist
                    </div>
                </div>
            </div>
        `}_renderRow(t,e){return ht(t,e,{subtitle:N(t,e,O.list),playing:this._isPlaying(t.uri),onClick:()=>this._navigate(e,t),trailing:e==="artist"?"":c`
                <button class="row-menu-btn" aria-label="More options"
                        @click=${i=>this._openRowMenu(i,t,e)}>${M}</button>`})}async _openRowMenu(t,e,i){t.stopPropagation();let s=t.currentTarget.getBoundingClientRect(),n=[],a={};if(i==="playlist"){let o=await hn(this.api,this.pinned,e,this._filter==="playlist"?{isFollowing:!0}:{});n=fi(e,o),a={edit:()=>pn(this,e),"toggle-public":()=>Ht(this,this.api,e,"public"),"toggle-collab":()=>Ht(this,this.api,e,"collaborative"),follow:()=>pe(this,this.api,e,!0),unfollow:()=>pe(this,this.api,e,!1),pin:()=>mi(this,this.pinned,dn(e)),delete:()=>vi(this,this.api,e)}}else if(i==="album"){let o=(e.artists||[]).find(l=>l.id);o&&(n.push({id:"lm-artist",label:"Go to Artist",icon:"artist"}),a.artist=()=>this.dispatchEvent(new CustomEvent("navigate",{detail:{pageId:`artist:${o.id}`,data:{title:o.name,type:"artist",subtitle:"Artist"}},bubbles:!0,composed:!0})))}n.length&&gi(this,{header:{image:U(e,i,A),name:e.name,subtitle:i==="playlist"?"Playlist":"Album"},items:n,anchor:s,actions:a})}};customElements.define("spotifyx-library",ws);var xn=m`
    /*
     * Stacking. The host covers the app but deliberately has NO z-index of its
     * own, so it forms no stacking context: the alert and the toasts are two
     * separate layers of the app's stack, and the desktop device picker —
     * rendered by the app root, not in here — sits between them:
     *
     *   241000  toasts          (status messages stay readable over anything)
     *   240000  alert backdrop  (always on top: over the device picker at
     *                            229500, the playlist create sheet at 230000,
     *                            the device manager, every default sheet and
     *                            the context menu at 215000)
     *
     * Keep the numbers together when changing one.
     */
    :host {
        /* OVERRIDE shared-styles 0x0 */
        display: block;
        position: absolute;
        top: 0; left: 0;
        width: 100%; height: 100%;
        z-index: auto;
        pointer-events: none; /* Let clicks pass through empty areas */
    }
    .popup-backdrop { z-index: 240000; }
    .toast-container { z-index: 241000; }

    /* --- Reusable Alert Modal --- */
    .alert-content {
        background: var(--spf-bg-card); border: 1px solid var(--spf-border);
        border-radius: 12px; width: 85%; max-width: 320px;
        padding: 24px; text-align: center;
        box-shadow: 0 12px 40px rgba(var(--spf-shadow-rgb), 0.8);
        transform: scale(0.9); transition: transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
    }
    .alert-content.mini { max-width: 260px; padding: 20px; }
    .alert-content.medium { max-width: 320px; }
    .alert-content.large { max-width: 480px; }
    .popup-backdrop.visible .alert-content { transform: scale(1); }

    .alert-title { font-size: var(--spf-text-lg, 17px); font-weight: 700; color: var(--spf-text-main); margin-bottom: 8px; }
    .alert-message { font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-sub); line-height: 1.5; margin-bottom: 24px; }

    .alert-btn {
        background: transparent; border: 1px solid var(--spf-border);
        color: var(--spf-text-main); padding: 12px; border-radius: 24px;
        font-size: var(--spf-text-base, 13.5px); font-weight: 700; cursor: pointer;
        text-transform: uppercase; letter-spacing: 1px;
        transition: background 0.2s;
    }
    .alert-btn:hover { background: var(--spf-hover); }
    .alert-btn.primary { background: var(--spf-brand); border-color: var(--spf-brand); color: var(--spf-on-brand); }
    .alert-btn.primary:hover { background: var(--spf-brand-hover); }

`;var ks=class extends _{static get properties(){return{blur:{type:Boolean},_toasts:{type:Array},_alert:{type:Object}}}static get styles(){return[$,m`
            /* Rules that sat in sharedStyles but can only match in this
               element's shadow root (alert dialog and toasts, with the toast
               @keyframes). Kept between sharedStyles and popupsStyles: their
               place in the cascade before they moved. */
            /* --- Generic Popup & Dialog --- */
            .popup-backdrop {
                position: absolute; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(var(--spf-scrim-rgb), 0.6); backdrop-filter: blur(8px);
                z-index: 200000; /* Must be > header (100002) */
                display: none; align-items: center; justify-content: center;
                opacity: 0; pointer-events: none; transition: opacity 0.3s;
            }
            .popup-backdrop.visible { opacity: 1; pointer-events: auto; display: flex; }

            .popup-backdrop.no-blur {
                backdrop-filter: none !important;
                -webkit-backdrop-filter: none !important;
                background: rgba(var(--spf-scrim-rgb), 0.9); /* Darker overlay if no glass */
            }

            .popup-content {
                background: var(--spf-bg); width: 90%; max-width: 400px;
                border-radius: 16px; padding: 24px;
                box-shadow: 0 10px 40px rgba(var(--spf-shadow-rgb), 0.8);
                display: flex; flex-direction: column; gap: 16px;
                position: relative;
            }
            .popup-title { margin: 0; font-size: var(--spf-text-lg, 17px); font-weight: 700; text-align: center; color: var(--spf-text-main); }

            /* Alert / Confirm Specifics */
            .alert-dialog { max-width: 320px; text-align: center; }
            .alert-buttons { display: flex; gap: 12px; justify-content: center; margin-top: 8px; }
            .alert-btn { flex: 1; padding: 10px; border-radius: 20px; border: 1px solid var(--spf-border); background: transparent; color: var(--spf-text-main); cursor: pointer; font-weight: 700; }
            .alert-btn.primary { background: var(--spf-brand); color: var(--spf-on-brand); border: none; }

            /* --- Toast Notification --- */
            .toast-container {
                position: absolute; bottom: 80px; left: 50%; transform: translateX(-50%);
                display: flex; flex-direction: column; gap: 8px; z-index: 300; pointer-events: none;
                width: 90%; max-width: 400px;
            }
            .toast-message {
                background: var(--spf-bg-card-hover); color: var(--spf-text-main);
                padding: 12px 16px; border-radius: 8px;
                box-shadow: 0 4px 12px rgba(var(--spf-shadow-rgb), 0.5);
                font-size: var(--spf-text-base, 13.5px); text-align: center;
                opacity: 0; transform: translateY(20px);
                animation: toastEnter 0.3s forwards;
            }
            .toast-message.hiding { animation: toastExit 0.3s forwards; }

            @keyframes toastEnter { to { opacity: 1; transform: translateY(0); } }
            @keyframes toastExit { to { opacity: 0; transform: translateY(-10px); } }
        `,xn]}constructor(){super(),this.blur=!0,this._toasts=[],this._alert=null,this._toastSeq=0,this._unregisterAlert=null}connectedCallback(){super.connectedCallback(),this._syncAlertOverlay()}disconnectedCallback(){super.disconnectedCallback(),this._syncAlertOverlay()}showToast(t,e=3e3){let i=++this._toastSeq;this._toasts=[...this._toasts,{id:i,message:t,hiding:!1}],setTimeout(()=>this._hideToast(i),e)}showAlert(t,e,i,s="OK",n="Cancel",a="medium"){this._alert={title:t,message:e,onConfirm:i,confirmText:s,cancelText:n,size:a},this._syncAlertOverlay(!0)}_hideToast(t){this._toasts.some(e=>e.id===t)&&(this._toasts=this._toasts.map(e=>e.id===t?{...e,hiding:!0}:e),setTimeout(()=>{this._toasts=this._toasts.filter(e=>e.id!==t)},300))}_closeAlert(){this._alert=null,this._syncAlertOverlay()}_confirmAlert(){this._alert&&this._alert.onConfirm&&this._alert.onConfirm(),this._closeAlert()}_syncAlertOverlay(t=!1){let e=!!this._alert&&this.isConnected;this._unregisterAlert&&(t||!e)&&(this._unregisterAlert(),this._unregisterAlert=null),e&&!this._unregisterAlert&&(this._unregisterAlert=ii(()=>this._closeAlert()))}render(){return c`
            <div>
                ${this.renderAlert()}
                ${this.renderToasts()}
            </div>
        `}renderAlert(){if(!this._alert)return"";let t=c`
            <div class="popup-content alert-dialog alert-content ${this._alert.size||"medium"}">
                <h3 class="popup-title alert-title">${this._alert.title}</h3>
                <div class="alert-message">${this._alert.message}</div>
                <div class="alert-buttons">
                    ${this._alert.cancelText?c`<button class="alert-btn" @click=${this._closeAlert}>${this._alert.cancelText}</button>`:""}
                    <button class="alert-btn primary" @click=${this._confirmAlert}>${this._alert.confirmText}</button>
                </div>
            </div>
        `;return c`
            <div class="popup-backdrop visible ${this.blur?"":"no-blur"}">
                ${t}
            </div>
        `}renderToasts(){return this._toasts.length===0?"":c`
            <div class="toast-container">
                ${this._toasts.map(t=>c`
                    <div class="toast-message ${t.hiding?"hiding":""}">${t.message}</div>
                `)}
            </div>
        `}};customElements.define("spotifyx-popups",ks);var Ss=r=>!!r?.fixed||r?.id==="user-library",$s=class extends _{static get properties(){return{items:{type:Array},visible:{type:Boolean},allowBlur:{type:Boolean},_showUriInput:{type:Boolean,state:!0},_uriInputValue:{type:String,state:!0}}}static get styles(){return[$,m`
                /* No box of its own (sharedStyles' :host is a 0x0 absolute
                   z-index box): the sheet is the overlay, stacked as before. */
                :host {
                    display: contents;
                    --spf-sheet-z: 200000;
                    --spf-sheet-modal-w: 500px;
                    --spf-sheet-backdrop: rgba(var(--spf-scrim-rgb), 0.9);
                    /* Header/list/footer bring their own full-bleed spacing. */
                    --spf-sheet-pad-x: 0px;
                    --spf-sheet-pad-bottom: 0px;
                }
                @media (min-width: 769px) {
                    :host { --spf-sheet-pad-top: 0px; }
                }
                spotifyx-bottom-sheet.blur {
                    --spf-sheet-backdrop: rgba(var(--spf-scrim-rgb), 0.7);
                    --spf-sheet-backdrop-filter: blur(12px);
                }

                .dialog-content {
                    display: flex;
                    flex-direction: column;
                    flex: 1;
                    min-height: 0;
                }

                /* Header */
                .dialog-header {
                    padding: 20px;
                    border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.1);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                /* Phones: the sheet's grip already spaces the top. */
                @media (max-width: 768px) {
                    .dialog-header { padding-top: 4px; }
                }

                .dialog-title {
                    margin: 0;
                    font-size: var(--spf-text-lg, 17px);
                    font-weight: bold;
                    color: var(--spf-text-main);
                }

                /* Body & List */
                .dialog-body {
                    flex: 1;
                    min-height: 0;
                    overflow-y: auto;
                    padding: 10px 0;
                    -webkit-overflow-scrolling: touch;
                }

                .reorder-list {
                    list-style: none;
                    padding: 0;
                    margin: 0;
                    position: relative;
                }

                .reorder-item {
                    display: flex;
                    align-items: center;
                    padding: 10px 16px;
                    background: transparent;
                    border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.05);
                    cursor: grab;
                    user-select: none;
                    touch-action: none; 
                    position: relative;
                    transition: background 0.2s;
                    z-index: 1;
                }

                /* Liked Songs row: locked at the top, not draggable. */
                .reorder-item.locked { cursor: default; }
                .reorder-item.locked .handle { opacity: 0.45; }

                /* GHOST & FLOAT LOGIC */
                .reorder-item.dragging {
                    z-index: 100;
                    background: var(--spf-bg-elevated) !important;
                    transform: scale(1.05);
                    box-shadow: 0 15px 40px rgba(var(--spf-shadow-rgb), 0.7);
                    cursor: grabbing;
                    border-radius: 8px;
                    border-bottom: none;
                }

                .reorder-item.ghost {
                    opacity: 0.2;
                    background: rgba(var(--spf-ink-rgb), 0.05);
                }

                /* Drop Indicators */
                .reorder-item.drop-before::before {
                    content: '';
                    position: absolute;
                    top: -1px; left: 0; right: 0;
                    height: 3px;
                    background: var(--spf-brand);
                    z-index: 10;
                }
                
                .reorder-item.drop-after::after {
                    content: '';
                    position: absolute;
                    bottom: -1px; left: 0; right: 0;
                    height: 3px;
                    background: var(--spf-brand);
                    z-index: 10;
                }

                /* Item Content */
                .handle { color: var(--spf-text-sub); margin-right: 12px; display: flex; }
                .item-thumb {
                    width: 44px; height: 44px;
                    border-radius: 4px;
                    background-size: cover;
                    background-position: center;
                    margin-right: 12px;
                    background-color: var(--spf-skeleton-bg);
                    flex-shrink: 0;
                }
                .item-info { flex: 1; min-width: 0; }
                .item-title { font-size: var(--spf-text-md, 15px); color: var(--spf-text-main); font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
                .item-subtitle { font-size: var(--spf-text-sm, 12px); color: var(--spf-text-sub); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

                /* Action Buttons */
                .action-btn {
                    background: none; border: none; color: var(--spf-text-sub);
                    cursor: pointer; padding: 8px; border-radius: 50%;
                    transition: 0.2s;
                    display: flex;
                }
                .action-btn:hover { color: var(--spf-text-main); background: rgba(var(--spf-ink-rgb), 0.1); }
                .action-btn.delete:hover { color: rgb(var(--spf-delete-rgb)); background: rgba(var(--spf-delete-rgb), 0.1); }

                /* Footer */
                .dialog-footer {
                    padding: 16px 20px;
                    border-top: 1px solid rgba(var(--spf-ink-rgb), 0.1);
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                }

                .btn-base {
                    border: none;
                    padding: 10px 24px;
                    border-radius: 24px;
                    font-weight: bold;
                    cursor: pointer;
                    transition: transform 0.1s, background 0.2s;
                }

                .library-toggle-btn {
                    background: transparent;
                    color: var(--spf-text-main);
                    border: 1px solid rgba(var(--spf-ink-rgb), 0.3);
                }

                .library-toggle-btn.active {
                    background: var(--spf-brand);
                    border-color: var(--spf-brand);
                    color: var(--spf-on-brand);
                }

                .close-btn { background: var(--spf-inverse-bg); color: var(--spf-on-inverse); }
                .close-btn:hover { transform: scale(1.04); }
            `]}constructor(){super(),this.items=[],this.visible=!1,this._drag=new ut(this,{itemSelector:".reorder-item",isDraggable:t=>!Ss(this.items[t]),onDrop:(t,e,i)=>this._reorderItems(t,e,i)})}_onRowPointerDown(t,e){t.target.closest("button")||this._drag.start(t,e,this.shadowRoot.querySelector(".reorder-list"))}_reorderItems(t,e,i){let s=ut.applyMove(this.items,t,e,i),n=[...this.items],[a]=n.splice(t,1),o=0;for(;o<n.length&&Ss(n[o]);)o++;s.indexOf(a)<o&&(n.splice(o,0,a),s=n),this.items=s,this._dispatchUpdate()}_handleAddUri(){this._uriInputValue&&(this.dispatchEvent(new CustomEvent("add-custom-uri",{detail:this._uriInputValue})),this._showUriInput=!1,this._uriInputValue="")}_onUriKeyDown(t){t.key==="Enter"?this._handleAddUri():t.key==="Escape"&&!t.isComposing&&(t.preventDefault(),this._showUriInput=!1)}_requestDelete(t,e){e&&(e.stopPropagation(),e.preventDefault()),this.dispatchEvent(new CustomEvent("show-alert",{detail:{title:"Remove item?",message:"This will remove the item from your pinned list.",confirmText:"Delete",cancelText:"Cancel",size:"mini",onConfirm:()=>this.dispatchEvent(new CustomEvent("delete-item",{detail:t}))},bubbles:!0,composed:!0}))}_confirmReset(){this.dispatchEvent(new CustomEvent("show-alert",{detail:{title:"Reset Everything?",message:"This will remove ALL pinned items and restore the default state.",confirmText:"Reset",cancelText:"Cancel",size:"medium",onConfirm:()=>this.dispatchEvent(new CustomEvent("reset-pinned-items"))},bubbles:!0,composed:!0}))}_dispatchUpdate(){this.dispatchEvent(new CustomEvent("reorder",{detail:this.items}))}_close(){this.dispatchEvent(new CustomEvent("close"))}render(){return c`
            <spotifyx-bottom-sheet desktop-modal class=${this.allowBlur?"blur":""} .visible=${this.visible}
                @close=${t=>{t.stopPropagation(),this._close()}}>
                <div class="dialog-content">
                    <div class="dialog-header">
                        <h2 class="dialog-title">Reorder Pinned Items</h2>
                        <button class="action-btn" @click=${this._close}>
                            ${It(24)}
                        </button>
                    </div>

                    <div class="dialog-body">
                        ${this.items.length===0?c`<div style="text-align:center; padding:40px; color:var(--spf-text-sub);">No pinned items found.</div>`:c`
                                <ul class="reorder-list"
                                    @pointermove=${t=>this._drag.move(t)}
                                    @pointerup=${t=>this._drag.end(t)}
                                    @pointercancel=${t=>this._drag.end(t)}>
                                    ${this.items.map((t,e)=>{let i=Ss(t),s=t.id==="user-library"?"Always pinned":"Pinned in card config";return c`
                                        <li class="reorder-item ${i?"locked":""} ${this._drag.rowClass(e)}"
                                            @pointerdown=${n=>this._onRowPointerDown(n,e)}
                                        >
                                            <div class="handle">
                                                ${i?c`<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zM9 6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9V6zm9 14H6V10h12v10z"/></svg>`:c`<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M11 18c0 1.1-.9 2-2 2s-2-.9-2-2 .9-2 2-2 2 .9 2 2zm-2-8c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0-6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm6 4c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>`}
                                            </div>
                                            <div class="item-thumb" style="background-image: url('${t.image||""}')"></div>
                                            <div class="item-info">
                                                <div class="item-title">${t.title||t.name||"(Untitled Item)"}</div>
                                                <div class="item-subtitle">${i?s:t.subtitle||""}</div>
                                            </div>
                                            <div style="display:flex; align-items:center;">
                                                ${i?"":c`
                                                    <button class="action-btn delete" @click=${n=>this._requestDelete(t.id,n)} title="Remove">
                                                        ${Vr}
                                                    </button>
                                                `}
                                            </div>
                                        </li>
                                    `})}
                                </ul>
                            `}
                    </div>

                    <div class="dialog-footer">
                        ${this._showUriInput?c`
                            <div style="display:flex; width:100%; gap:8px;">
                                <input type="text" placeholder="Spotify URI (spotify:type:id)" 
                                    style="flex:1; background:rgba(var(--spf-ink-rgb), 0.1); border:none; border-radius:4px; padding:0 12px; color:var(--spf-text-main); height:40px;"
                                    .value=${this._uriInputValue||""}
                                    @input=${t=>this._uriInputValue=t.target.value}
                                    @keydown=${this._onUriKeyDown}
                                >
                                <button class="btn-base" style="background:var(--spf-brand); color:var(--spf-on-brand); padding:0 16px;" @click=${this._handleAddUri}>Add</button>
                                <button class="btn-base" style="background:transparent; color:var(--spf-text-main); padding:0 16px;" @click=${()=>this._showUriInput=!1}>Cancel</button>
                            </div>
                        `:c`
                            <div style="display:flex; gap:8px;">
                                <button class="btn-base library-toggle-btn" @click=${()=>this._showUriInput=!0}>
                                    + Add Item
                                </button>
                                <button class="btn-base library-toggle-btn" style="border-color: var(--spf-text-main);" @click=${this._confirmReset}>
                                    Reset
                                </button>
                            </div>
                            <button class="btn-base close-btn" @click=${this._close}>Done</button>
                        `}
                    </div>
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-reorder-dialog",$s);var Cs=class r extends _{static DEDUPE_CHECK_CAP=500;static get properties(){return{visible:{type:Boolean,reflect:!0},api:{type:Object},track:{type:Object},_playlists:{type:Array,state:!0},_loading:{type:Boolean,state:!0},_busy:{type:Boolean,state:!0},_filter:{type:String,state:!0},_selected:{type:Object,state:!0},_likedSelected:{type:Boolean,state:!0}}}static get styles(){return[re,F,m`
            :host {
                display: contents;
                --spf-sheet-max-h: 96%;
            }

            .hdr {
                position: relative; flex-shrink: 0;
                display: flex; align-items: center; justify-content: center;
                padding: 2px 0 14px;
            }
            .hdr-cancel {
                position: absolute; left: 0;
                background: transparent; border: none; cursor: pointer;
                color: var(--spf-text-main);
                font-size: var(--spf-text-md, 15px); font-weight: 700; font-family: inherit;
                padding: 6px 4px;
            }
            .hdr-title { font-size: var(--spf-text-lg, 17px); font-weight: 900; color: var(--spf-text-main); }

            .newpl-row { display: flex; justify-content: center; flex-shrink: 0; margin: 2px 0 18px; }
            .newpl {
                background: var(--spf-inverse-bg); color: var(--spf-on-inverse);
                border: none; border-radius: 999px;
                font-size: var(--spf-text-md, 15px); font-weight: 700; font-family: inherit;
                padding: 13px 30px; cursor: pointer;
                transition: transform 0.15s ease;
            }
            .newpl:active { transform: scale(0.97); }

            .search {
                flex-shrink: 0;
                display: flex; align-items: center; gap: 10px;
                background: var(--spf-bg-card-hover);
                border-radius: 8px;
                padding: 11px 12px;
                margin-bottom: 14px;
            }
            .search svg { width: 18px; height: 18px; flex-shrink: 0; stroke: var(--spf-text-sub); }
            .search input {
                flex: 1; min-width: 0;
                background: transparent; border: none; outline: none;
                color: var(--spf-text-main);
                font-size: var(--spf-text-md, 15px); font-family: inherit;
            }
            .search input::placeholder { color: var(--spf-text-sub); }

            .list-label {
                flex-shrink: 0;
                display: flex; align-items: center; gap: 8px;
                background: none; border: none; cursor: pointer;
                font-size: var(--spf-text-base, 13.5px); font-weight: 700; font-family: inherit;
                color: var(--spf-text-main);
                padding: 2px 0 8px;
            }
            .list-label svg { color: var(--spf-text-sub); flex-shrink: 0; }

            .list {
                overflow-y: auto;
                -webkit-overflow-scrolling: touch;
                flex: 1; min-height: 0;
                padding-bottom: 96px; /* keep last rows clear of the Done pill */
            }
            .row {
                display: flex; align-items: center; gap: 14px;
                padding: 9px 2px;
                cursor: pointer;
                border-radius: 6px;
            }
            .row:hover { background: var(--spf-hover); }
            .row.busy { opacity: 0.5; pointer-events: none; }
            .art {
                width: 52px; height: 52px; border-radius: 4px; flex-shrink: 0;
                background-size: cover; background-position: center;
                background-color: var(--spf-art-placeholder);
                display: flex; align-items: center; justify-content: center;
            }
            .art.liked { background: linear-gradient(135deg, #4733f0, #8fb5f5); }
            .art.liked svg { width: 22px; height: 22px; fill: var(--spf-on-media); }
            .row-text { min-width: 0; flex: 1; }
            .row-name {
                font-size: var(--spf-text-md, 15px); font-weight: 700; color: var(--spf-text-main);
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .row-sub { font-size: var(--spf-text-base, 13.5px); color: var(--spf-text-sub); margin-top: 2px; }

            .sel {
                flex-shrink: 0;
                width: 26px; height: 26px; border-radius: 50%;
                border: 1.5px solid var(--spf-text-sub);
                box-sizing: border-box;
                display: flex; align-items: center; justify-content: center;
            }
            .row.selected .sel {
                background: var(--spf-brand);
                border-color: var(--spf-brand);
            }
            .sel svg { width: 15px; height: 15px; fill: var(--spf-on-brand); display: none; }
            .row.selected .sel svg { display: block; }

            .empty, .loading-row {
                text-align: center; color: var(--spf-text-sub);
                padding: 28px 0; font-size: var(--spf-text-base, 13.5px);
            }

            /* Floating Done pill (absolute against the sheet panel). */
            .done-wrap {
                position: absolute;
                left: 0; right: 0;
                bottom: calc(22px + var(--spf-safe-bottom, 0px));
                display: flex; justify-content: center;
                pointer-events: none;
            }
            .done-btn {
                pointer-events: auto;
                background: var(--spf-brand); color: var(--spf-on-brand);
                border: none; border-radius: 999px;
                font-size: var(--spf-text-md, 15px); font-weight: 700; font-family: inherit;
                padding: 14px 44px; cursor: pointer;
                box-shadow: 0 8px 24px rgba(var(--spf-shadow-rgb), 0.5);
                transition: transform 0.15s ease, opacity 0.15s ease;
            }
            .done-btn:active { transform: scale(0.97); }
            .done-btn:disabled { opacity: 0.4; cursor: default; }

            /* Popup variant (tablet/desktop): keep the dialog comfortably tall
               even with only a couple of playlists. */
            @media (min-width: 769px) {
                .list { min-height: 320px; }
            }
        `]}constructor(){super(),this.visible=!1,this.api=null,this.track=null,this._playlists=[],this._loading=!1,this._busy=!1,this._filter="",this._selected=new Set,this._likedSelected=!1,this._likedInitial=!1,this._likedKnown=!1}updated(t){t.has("visible")&&this.visible&&(this._busy=!1,this._filter="",this._selected=new Set,this._likedSelected=!1,this._likedInitial=!1,this._likedKnown=!1,this._loadPlaylists(),this._loadLikedState())}async _loadPlaylists(){if(this.api){this._loading=!0;try{this._playlists=await this.api.getCurrentUserOwnedPlaylists()}catch(t){console.warn("[PlaylistPicker] load failed:",t),this._playlists=[]}finally{this._loading=!1}}}async _loadLikedState(){let t=this.track?.id;if(!(!t||!this.api))try{let e=await this.api.checkTrackFavorites(t);typeof e=="boolean"&&(this._likedInitial=e,this._likedSelected=e,this._likedKnown=!0,this.requestUpdate())}catch{}}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_toast(t){this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:t},bubbles:!0,composed:!0}))}_dispatchChanged(t){this.dispatchEvent(new CustomEvent("playlist-changed",{detail:{playlistId:t,action:"items"},bubbles:!0,composed:!0}))}_newPlaylist(){w("light"),this.dispatchEvent(new CustomEvent("open-playlist-dialog",{detail:{mode:"create",pendingTrackUri:this.track?.uri},bubbles:!0,composed:!0}))}_togglePlaylist(t){if(this._busy)return;w("light");let e=new Set(this._selected);e.has(t)?e.delete(t):e.add(t),this._selected=e}_toggleLiked(){this._busy||(w("light"),this._likedSelected=!this._likedSelected)}_toggleSort(){this._busy||this._loading||(_r(Fi()==="alpha"?"recents":"alpha"),this._loadPlaylists(),this.requestUpdate())}get _hasChanges(){return this._selected.size>0||this._likedSelected!==this._likedInitial}async _done(){if(this._busy||!this.api)return;let t=this.track?.uri,e=(this._playlists||[]).filter(s=>this._selected.has(s.id)),i=this._likedSelected!==this._likedInitial;if(!i&&e.length===0){this._close();return}this._busy=!0,w("light");try{let s=0,n=0,a=!1;i&&this.track?.id&&((this._likedSelected?await this.api.saveTrackFavorites(this.track.id):await this.api.removeTrackFavorites(this.track.id)).success?this._likedSelected?s++:a=!0:n++);let o=[];for(let h of e){if(!t)break;if(await this._playlistContains(h,t)){o.push(h);continue}(await this.api.addPlaylistItems(h.id,[t])).success?(s++,this._dispatchChanged(h.id)):n++}let l=h=>h===1?"Added to 1 playlist":`Added to ${h} playlists`;if(o.length){let h=o.map(d=>`"${d.name}"`).join(", ");s&&this._toast(l(s)),this._close(),this.dispatchEvent(new CustomEvent("show-alert",{detail:{title:"Already added",message:`"${this.track?.name}" is already in ${h}. Add it anyway?`,confirmText:"Add Anyway",onConfirm:async()=>{let d=0;for(let p of o)(await this.api.addPlaylistItems(p.id,[t])).success&&(d++,this._dispatchChanged(p.id));d&&this._toast(l(d))}},bubbles:!0,composed:!0}));return}n?this._toast(s||a?`${s?l(s):"Removed from Liked Songs"} \u2014 some changes failed`:"Couldn't save \u2014 try again."):s?this._toast(l(s)):a&&this._toast("Removed from Liked Songs"),this._close()}finally{this._busy=!1}}async _playlistContains(t,e){if((t?.tracks?.total||0)>r.DEDUPE_CHECK_CAP)return!1;let s=0;for(;s<r.DEDUPE_CHECK_CAP;){let n=await this.api.getPlaylistItemsPage(t.id,s,50,"items(track(uri)),next"),a=n?.items||[];if(a.some(o=>(o?.track||o)?.uri===e))return!0;if(a.length<50||!n?.next)return!1;s+=a.length}return!1}render(){let t=(this._filter||"").trim().toLowerCase(),e=(this._playlists||[]).filter(s=>!t||(s.name||"").toLowerCase().includes(t)),i=!!this.track?.id&&(!t||"liked songs".includes(t));return c`
            <spotifyx-bottom-sheet .visible=${this.visible} desktop-modal>
                <div class="hdr">
                    <button class="hdr-cancel" @click=${this._close}>Cancel</button>
                    <div class="hdr-title">Add to playlist</div>
                </div>

                <div class="newpl-row">
                    <button class="newpl" @click=${this._newPlaylist}>New playlist</button>
                </div>

                <div class="search">
                    ${ct(18)}
                    <input type="text" placeholder="Find playlist"
                        .value=${this._filter}
                        @input=${s=>{this._filter=s.target.value}} />
                </div>

                <button class="list-label" @click=${this._toggleSort} title="Change sort order">
                    ${We}
                    ${Fi()==="alpha"?"A\u2013Z":"Recents"}
                </button>

                <div class="list">
                    ${i?c`
                        <div class="row ${this._likedSelected?"selected":""} ${this._busy?"busy":""}" @click=${this._toggleLiked}>
                            <div class="art liked">
                                ${Ue(!0)}
                            </div>
                            <div class="row-text">
                                <div class="row-name">Liked Songs</div>
                                <div class="row-sub">Playlist</div>
                            </div>
                            <div class="sel">${lt}</div>
                        </div>
                    `:""}
                    ${this._loading?c`<div class="loading-row">Loading your playlists…</div>`:e.map(s=>{let n=k(s.images,A);return c`
                            <div class="row ${this._selected.has(s.id)?"selected":""} ${this._busy?"busy":""}"
                                 @click=${()=>this._togglePlaylist(s.id)}>
                                <div class="art ${n?"":"art-fallback"}" style=${n?`background-image: url('${n}')`:""}></div>
                                <div class="row-text">
                                    <div class="row-name">${s.name}</div>
                                    <div class="row-sub">${s.tracks?.total??0} songs</div>
                                </div>
                                <div class="sel">${lt}</div>
                            </div>
                        `})}
                    ${!this._loading&&e.length===0&&!i?c`<div class="empty">${t?"No playlists match.":"No playlists you can add to yet."}</div>`:""}
                </div>

                <div class="done-wrap">
                    <button class="done-btn" ?disabled=${!this._hasChanges||this._busy} @click=${this._done}>
                        ${this._busy?"Adding\u2026":"Done"}
                    </button>
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-playlist-picker",Cs);var As=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},api:{type:Object},dialogProps:{type:Object},_name:{type:String,state:!0},_saving:{type:Boolean,state:!0}}}static get styles(){return m`
            :host {
                display: contents;
                --spf-sheet-max-h: 96%;
                --spf-sheet-z: 230000; /* above the picker sheet it can be launched from */
            }

            .body {
                flex: 1; min-height: 0;
                display: flex; flex-direction: column;
                align-items: center;
                padding: 0 12px;
            }
            .close-row {
                width: 100%;
                display: flex; justify-content: flex-end;
                flex-shrink: 0;
            }
            .close-btn {
                background: transparent; border: none; cursor: pointer;
                color: var(--spf-text-main);
                width: 44px; height: 44px;
                display: flex; align-items: center; justify-content: center;
            }
            .close-btn svg { width: 26px; height: 26px; fill: currentColor; }

            .heading {
                margin: 10vh 0 0;
                font-size: var(--spf-text-xl, 22px); font-weight: 900;
                color: var(--spf-text-main);
                text-align: center;
            }

            .name-input {
                width: min(480px, 90%);
                margin-top: 48px;
                background: transparent;
                border: none;
                border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.35);
                color: var(--spf-text-main);
                font-size: var(--spf-text-hero, 34px); font-weight: 900; font-family: inherit;
                text-align: center;
                padding: 4px 8px 12px;
                outline: none;
                caret-color: var(--spf-brand-text);
            }
            .name-input::placeholder { color: rgba(var(--spf-ink-rgb), 0.35); }
            .name-input:focus { border-bottom-color: rgba(var(--spf-ink-rgb), 0.6); }

            .create-btn {
                margin-top: 44px;
                background: var(--spf-brand);
                color: var(--spf-on-brand);
                border: none; border-radius: 999px;
                font-size: var(--spf-text-md, 15px); font-weight: 700; font-family: inherit;
                padding: 14px 40px;
                cursor: pointer;
                transition: transform 0.15s ease, opacity 0.15s ease;
            }
            .create-btn:active { transform: scale(0.97); }
            .create-btn:disabled { opacity: 0.4; cursor: default; }

            /* Popup variant (tablet/desktop): compact the phone's airy spacing. */
            @media (min-width: 769px) {
                .body { min-height: 300px; }
                .heading { margin-top: 12px; }
                .name-input { margin-top: 32px; font-size: var(--spf-text-2xl, 26px); }
                .create-btn { margin: 32px 0 8px; }
            }
        `}constructor(){super(),this.visible=!1,this.api=null,this.dialogProps=null,this._name="",this._saving=!1}updated(t){t.has("visible")&&(clearTimeout(this._focusTimer),this.visible&&(this._name="",this._saving=!1,this._focusTimer=setTimeout(()=>{this.shadowRoot.querySelector(".name-input")?.focus({preventScroll:!0})},450)))}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this._focusTimer)}_close(){this._saving||this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_toast(t){this.dispatchEvent(new CustomEvent("show-toast",{detail:{message:t},bubbles:!0,composed:!0}))}async _create(){let t=(this._name||"").trim();if(!(!t||this._saving||!this.api)){this._saving=!0,w("light");try{let e=await this.api.createPlaylist({name:t,description:"",isPublic:!0,collaborative:!1});if(!e.success||!e.playlist){this._toast("Couldn't create playlist");return}let i=this.dialogProps?.pendingTrackUri;if(i){let s=await this.api.addPlaylistItems(e.playlist.id,[i]);this._toast(s.success?`Created "${t}" and added the track`:`Created "${t}" \u2014 couldn't add the track`)}else this._toast(`Created "${t}"`);this.dispatchEvent(new CustomEvent("playlist-created",{detail:{playlist:e.playlist}}))}finally{this._saving=!1}}}render(){return c`
            <spotifyx-bottom-sheet .visible=${this.visible} desktop-modal ?no-escape=${this._saving}
                @close=${t=>{t.stopPropagation(),this._close()}}>
                <div class="body">
                    <div class="close-row">
                        <button class="close-btn" aria-label="Close" @click=${this._close}>
                            ${It()}
                        </button>
                    </div>
                    <h2 class="heading">Give your playlist a name</h2>
                    <input class="name-input" type="text" maxlength="100"
                        placeholder="My playlist"
                        .value=${this._name}
                        @input=${t=>{this._name=t.target.value}}
                        @keydown=${t=>{t.key==="Enter"&&this._create()}} />
                    <button class="create-btn" ?disabled=${!(this._name||"").trim()||this._saving}
                        @click=${this._create}>
                        ${this._saving?"Creating\u2026":"Create"}
                    </button>
                </div>
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-playlist-create-sheet",As);var H=r=>c`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${r}</svg>`,Qa={queue:H(D`<path d="M5 3.5v5M2.5 6h5M11 6h10.5M3.5 12h18M3.5 18h18"/>`),"queue-list":H(D`<rect x="4" y="6" width="16" height="3.6" rx="1.8"/><rect x="4" y="14.4" width="16" height="3.6" rx="1.8"/>`),artist:H(D`<circle cx="12" cy="8" r="3.6"/><path d="M4.8 19.5c1.3-3.1 4-4.7 7.2-4.7s5.9 1.6 7.2 4.7"/>`),playlist:H(D`<path d="M12 17V5.5L19 4v11.5"/><circle cx="9.2" cy="17" r="2.8"/><circle cx="16.2" cy="15.5" r="2.8"/>`),album:H(D`<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.6"/>`),"playlist-add":H(D`<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>`),pencil:H(D`<path d="M4 20h4L19.5 8.5a2.1 2.1 0 0 0-3-3L5 17z"/><path d="M14.5 7.5l3 3"/>`),trash:H(D`<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>`),"minus-circle":H(D`<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>`),heart:at(!1),"heart-filled":at(!0),pin:H(D`<path d="M12 21.5S5 14.6 5 9.5a7 7 0 0 1 14 0c0 5.1-7 12-7 12z"/><circle cx="12" cy="9.5" r="2.4"/>`),lock:H(D`<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>`),people:H(D`<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19c1.1-2.6 3-4 5.5-4s4.4 1.4 5.5 4"/><circle cx="16.8" cy="9.5" r="2.4"/><path d="M16.5 15.2c2 .3 3.4 1.5 4.2 3.4"/>`)},Ts=class extends _{static get properties(){return{visible:{type:Boolean,reflect:!0},header:{type:Object},items:{type:Array},anchor:{type:Object}}}static get styles(){return m`
            :host { display: contents; }

            /* ---- Shared item rows (sheet + popover) ----
               Metrics measured off the Spotify iOS app at 3x: ~13px labels
               (regular), ~22px thin-stroke icons, ~56px row pitch, 46px header
               art, wrapping header text. */
            .menu-header {
                display: flex; align-items: center; gap: 13px;
                padding: 4px 4px 12px;
                border-bottom: 1px solid rgba(var(--spf-ink-rgb), 0.1);
                margin-bottom: 6px;
            }
            .menu-art {
                width: 46px; height: 46px; border-radius: 4px; flex: 0 0 auto;
                background-size: cover; background-position: center;
                background-color: var(--spf-art-placeholder);
            }
            .menu-art--icon { display: flex; align-items: center; justify-content: center; color: rgba(var(--spf-ink-rgb), 0.8); }
            .menu-art--icon svg { width: 26px; height: 26px; fill: currentColor; }
            .menu-info { min-width: 0; }
            .menu-name {
                color: var(--spf-text-main); font-size: var(--spf-text-base, 13.5px); font-weight: 700; line-height: 1.35;
                display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
                overflow: hidden;
            }
            .menu-sub {
                color: rgba(var(--spf-ink-rgb), 0.6); font-size: var(--spf-text-base, 13.5px); margin-top: 2px; line-height: 1.35;
                display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
                overflow: hidden;
            }
            .menu-item {
                display: flex; align-items: center; gap: 15px;
                width: 100%; min-height: 56px; padding: 4px 4px;
                background: none; border: none; cursor: pointer;
                color: var(--spf-text-main); font-size: var(--spf-text-base, 13.5px); font-weight: 400; font-family: inherit; text-align: left;
            }
            .menu-item svg { flex: 0 0 auto; width: 22px; height: 22px; color: rgba(var(--spf-ink-rgb), 0.8); }
            .menu-item.danger, .menu-item.danger svg { color: var(--spf-danger); }
            @media (hover: hover) {
                .menu-item:hover { color: var(--spf-brand-text); }
                .menu-item:hover svg { color: var(--spf-brand-text); }
                .menu-item.danger:hover, .menu-item.danger:hover svg { color: var(--spf-danger-hover); }
            }
            .menu-list { overflow-y: auto; min-height: 0; }

            /* ---- Desktop/tablet anchored popover ---- */
            .pop-overlay {
                position: fixed; inset: 0;
                z-index: var(--spf-sheet-z, 215000);
            }
            .menu-card {
                position: fixed;
                width: 270px;
                max-height: calc(100vh - 16px);
                display: flex; flex-direction: column;
                box-sizing: border-box;
                padding: 12px 14px;
                background: var(--spf-bg-elevated);
                border: 1px solid rgba(var(--spf-ink-rgb), 0.08);
                border-radius: 12px;
                box-shadow: 0 16px 50px rgba(var(--spf-shadow-rgb), 0.7);
                opacity: 0;
                transform: scale(0.95);
                transition: opacity 0.15s ease, transform 0.15s cubic-bezier(0.16, 1, 0.3, 1);
            }
            .menu-card.placed { opacity: 1; transform: scale(1); }
            /* Popover keeps the same visual language, slightly compact. */
            .menu-card .menu-item { min-height: 42px; font-size: var(--spf-text-base, 13.5px); gap: 14px; border-radius: 6px; padding: 4px 8px; }
            .menu-card .menu-item svg { width: 20px; height: 20px; }
            .menu-card .menu-art { width: 40px; height: 40px; }
            .menu-card .menu-name { font-size: var(--spf-text-base, 13.5px); }
            .menu-card .menu-sub { font-size: var(--spf-text-sm, 12px); }
            @media (hover: hover) { .menu-card .menu-item:hover { background: rgba(var(--spf-ink-rgb), 0.08); } }
        `}constructor(){super(),this.visible=!1,this.header=null,this.items=[],this.anchor=null,this._unregister=null}get _isDesktop(){return typeof window<"u"&&window.matchMedia("(min-width: 769px)").matches}updated(t){t.has("visible")&&this.visible&&this._renderedPopover&&this._placePopover(),this._syncOverlay()}_syncOverlay(){let t=this.visible&&this._renderedPopover&&this.isConnected;t&&!this._unregister?this._unregister=ii(()=>this._close()):!t&&this._unregister&&(this._unregister(),this._unregister=null)}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._syncOverlay()}disconnectedCallback(){super.disconnectedCallback(),this._syncOverlay()}_close(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}_pick(t){this.dispatchEvent(new CustomEvent("action",{detail:t,bubbles:!0,composed:!0}))}_placePopover(){let t=this.renderRoot.querySelector(".menu-card");if(!t)return;t.classList.remove("placed");let e=this.renderRoot.querySelector(".pop-overlay"),i=e?e.getBoundingClientRect():{left:0,top:0,width:window.innerWidth,height:window.innerHeight},{left:s,top:n,origin:a}=Ar(this.anchor,i,{width:t.offsetWidth,height:t.offsetHeight});t.style.left=`${s}px`,t.style.top=`${n}px`,t.style.transformOrigin=a,requestAnimationFrame(()=>t.classList.add("placed"))}_renderHeader(){let t=this.header;return t?c`
            <div class="menu-header">
                ${!t.image&&t.icon?c`<div class="menu-art menu-art--icon">${t.icon}</div>`:c`<div class="menu-art" style="${t.image?`background-image: url('${t.image}')`:""}"></div>`}
                <div class="menu-info">
                    <div class="menu-name">${t.name||""}</div>
                    ${t.subtitle?c`<div class="menu-sub">${t.subtitle}</div>`:""}
                </div>
            </div>
        `:""}_renderItems(){return c`
            <div class="menu-list">
                ${(this.items||[]).map(t=>c`
                    <button class="menu-item ${t.danger?"danger":""}" @click=${()=>this._pick(t.id)}>
                        ${Qa[t.icon]||""}
                        ${t.label}
                    </button>
                `)}
            </div>
        `}render(){return this._renderedPopover=!1,this._isDesktop?this.visible?(this._renderedPopover=!0,c`
                <div class="pop-overlay" @click=${t=>{t.target===t.currentTarget&&this._close()}}>
                    <div class="menu-card" role="menu">
                        ${this._renderHeader()}
                        ${this._renderItems()}
                    </div>
                </div>
            `):"":c`
            <spotifyx-bottom-sheet .visible=${this.visible} @close=${t=>{t.stopPropagation(),this._close()}}>
                ${this._renderHeader()}
                ${this._renderItems()}
            </spotifyx-bottom-sheet>
        `}};customElements.define("spotifyx-context-menu",Ts);var Ps="sensor.spotify_browser_data",Ya="spotify_browser_store_data",_i="data",yi=class r{static PENDING_WRITE_MS=1e4;constructor(t,e){this.hass=t,this.config=e||{},this._sensorEntity=this.config.sensor||Ps,this._eventType=this.config.event||Ya,this._writeScript=this.config.script||null,this._pending=new Map,this._pendingAt=0,this._now=()=>Date.now()}updateHass(t){this.hass=t,this._pending.size&&this._blob()}get sensorEntity(){return this._sensorEntity}get _isNonAdmin(){return this.hass?.user?.is_admin===!1}writeStatus(){return!this.hass||this.hass.states[this._sensorEntity]===void 0?"no_backend":this._isNonAdmin?this._writeScript?"ok":"guest_local":"ok"}checkStatus(){if(!this.hass)return"error";let t=this.hass.states[this._sensorEntity];if(!t)return"error";let e=t.attributes[_i];if(e==null)return"empty";if(typeof e=="string")try{let i=JSON.parse(e);if(typeof i!="object"||i===null)return"corrupted"}catch{return"corrupted"}else if(typeof e!="object")return"corrupted";return"ok"}_sensorBlob(t=!1){let e=this.hass?.states?.[this._sensorEntity]?.attributes?.[_i];if(typeof e=="string")try{e=JSON.parse(e)}catch(i){return t&&console.error("[StorageManager] Failed to parse storage attribute:",i),{}}return e&&typeof e=="object"?e:{}}_blob(t=!1){let e=this._sensorBlob(t);if(this._pending.size===0)return e;if(this._now()-this._pendingAt>r.PENDING_WRITE_MS)return this._pending.clear(),e;let i={...e};for(let[s,{json:n}]of this._pending)JSON.stringify(e[s])===n?this._pending.delete(s):n===void 0?delete i[s]:i[s]=JSON.parse(n);return i}_undoPending(t,e){for(let[i,s]of t)this._pending.get(i)===e&&(s?this._pending.set(i,s):this._pending.delete(i))}getData(t){return this.hass&&this._blob(!0)[t]||null}async _write(t){return this._writeScript&&this._isNonAdmin?this._callScript(t):this._fireEvent({[_i]:t})}async _fireEvent(t){if(!this.hass||!this.hass.connection)throw new Error("No Home Assistant connection available.");return this.hass.connection.sendMessagePromise({type:"fire_event",event_type:this._eventType,event_data:t})}async _callScript(t){if(!this.hass)throw new Error("No Home Assistant connection available.");let e=this._writeScript.includes(".")?this._writeScript.split(".").slice(1).join("."):this._writeScript;return this.hass.callService("script",e,{[_i]:t})}async saveData(t,e){if(!this.hass)return{success:!1,error:"No connection"};let i={},s=new Map;try{i.json=JSON.stringify(e);let n={...this._blob(),[t]:e};return s.set(t,this._pending.get(t)),this._pending.set(t,i),this._pendingAt=this._now(),await this._write(n),{success:!0}}catch(n){return console.error("[StorageManager] Save failed:",n),this._undoPending(s,i),{success:!1,error:n.message}}}async resetStorage(){if(!this.hass)return{success:!1,error:"No connection"};console.warn("[StorageManager] Wiping persistent data...");let t={json:void 0},e=new Map(this._pending);for(let i of Object.keys(this._sensorBlob()))e.has(i)||e.set(i,void 0);for(let i of e.keys())this._pending.set(i,t);this._pendingAt=this._now();try{return await this._write({}),{success:!0}}catch(i){return console.error("[StorageManager] Reset failed:",i),this._undoPending(e,t),{success:!1,error:i.message}}}};var Wa='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a35d6"/><stop offset="1" stop-color="#8d7bf0"/></linearGradient></defs><rect width="100" height="100" fill="url(#g)"/><g transform="translate(26,26) scale(2)"><path fill="#fff" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></g></svg>',Ka=`data:image/svg+xml,${encodeURIComponent(Wa)}`,fe={id:"user-library",type:"library",name:"User Library",title:"User Library",subtitle:"Your collection & liked songs",image:Ka,uri:"spotify:user-library",fixed:!0},xi=7;function Xa(r){let t=null,e=1/0;return r.forEach(i=>{let s=typeof i.pinnedAt=="number"?i.pinnedAt:-1/0;s<=e&&(t=i,e=s)}),t}var Is="Pinned by the card config \u2014 edit home.pinned.items to change it",wi=class{constructor(t,e,i){this.hass=t,this.config=e||{},this.storageManager=i,this._entity=this.config.entity||null,this._resolvedConfigPins=null}get _pinnedCfg(){return this.config?.home?.pinned||{}}get scope(){return this._pinnedCfg.scope==="account"?"account":"shared"}get _storageKey(){return this.scope==="account"&&this._entity?`pinned_items:${this._entity}`:"pinned_items"}setAccount(t){!t||t===this._entity||(this._entity=t,this._resolvedConfigPins=null)}get configItems(){let t=Array.isArray(this._pinnedCfg.items)?this._pinnedCfg.items:[],e=(this.config?.accounts||[]).find(n=>n&&n.entity===this._entity),i=Array.isArray(e?.pinned)?e.pinned:[],s=new Set(t.map(n=>n.id));return[...t,...i.filter(n=>n&&!s.has(n.id))]}hasConfigItems(){return this.configItems.length>0}isConfigPinned(t){return this.configItems.some(e=>e.id===t)}setResolvedConfigPins(t){this._resolvedConfigPins=Array.isArray(t)?t:null}_configPins(){let t=this.configItems;if(t.length===0)return[];let e=new Map((this._resolvedConfigPins||[]).map(i=>[i.id,i]));return t.map(i=>e.get(i.id)||{id:i.id,type:i.type,name:i.title||"",title:i.title||"",subtitle:"",image:null,uri:`spotify:${i.type}:${i.id}`,fixed:!0})}_readItems(){let t=this.storageManager?.getData(this._storageKey);return Array.isArray(t)?t:[]}updateHass(t){this.hass=t,this.storageManager&&this.storageManager.updateHass(t)}updateConfig(t){this.config=t||{}}checkAvailability(){return this.hasConfigItems()?!0:this._hasBackend()}_hasBackend(){return this.storageManager?this.storageManager.writeStatus()!=="no_backend":!1}canEdit(){return this.storageManager?this.storageManager.writeStatus()==="ok":!1}get sensorEntity(){return this.storageManager?.sensorEntity||Ps}_normalize(t){let i=(Array.isArray(t)?t:[]).filter(s=>s&&s.id!=="user-library"&&!this.isConfigPinned(s.id)).slice(0,xi);return[{...fe},...i]}_withConfigPins(t){let[e,...i]=t;return[e,...this._configPins(),...i]}async getItems(){if(!this.checkAvailability())return[];try{let t=this._hasBackend()?this._readItems():[];return this._withConfigPins(this._normalize(t))}catch(t){return console.error("[PinnedItemsManager] Failed to fetch items:",t),this._withConfigPins([{...fe}])}}isPinned(t){if(!this.checkAvailability())return!1;if(t==="user-library"||this.isConfigPinned(t))return!0;if(!this._hasBackend())return!1;try{return!!this._normalize(this._readItems()).find(e=>e.id===t)}catch{return!1}}async add(t){if(!this._hasBackend())return{success:!1,error:"No storage configured"};if(t.id==="user-library")return{success:!0};if(this.isConfigPinned(t.id))return{success:!1,error:Is};try{let i=this._normalize(this._readItems()).filter(h=>h.id!=="user-library");if(i.find(h=>h.id===t.id))return{success:!1,error:"Already pinned"};let s=null;i.length>=xi&&(s=Xa(i),i.splice(i.indexOf(s),1));let n=t.name||t.title||t.album?.name||"",a={id:t.id,type:t.type,name:n,title:n,subtitle:t.subtitle||t.description||"",image:t.image||k(t.images,L)||k(t.album?.images,L)||null,uri:t.uri,pinnedAt:Date.now()},o=[{...fe},a,...i].slice(0,1+xi),l=await this._save(o);return s&&l?.success?{...l,evicted:s}:l}catch(e){return console.error("[PinnedItemsManager] Add failed:",e),{success:!1,error:e.message}}}async remove(t){if(!this._hasBackend())return{success:!1,error:"No storage"};if(t==="user-library")return{success:!0};if(this.isConfigPinned(t))return{success:!1,error:Is};try{let e=this._normalize(this._readItems()),i=e.filter(s=>s.id!==t);return i.length===e.length?{success:!0}:await this._save(i)}catch(e){return{success:!1,error:e.message}}}async toggle(t){return this.isConfigPinned(t.id)?{success:!1,error:Is}:this._normalize(this._readItems()).find(s=>s.id===t.id)?await this.remove(t.id):await this.add(t)}async addByUri(t,e){if(!this._hasBackend())return{success:!1,error:"No storage configured"};if(!e||!e.startsWith("spotify:"))return{success:!1,error:"Invalid URI format"};let i=e.split(":"),s=i[1],n=i[2];if(i[1]==="user"&&i[3]==="playlist"&&(s="playlist",n=i[4]),!["album","playlist","track","artist"].includes(s))return{success:!1,error:"URI must be for an Album, Playlist, Track, or Artist."};if(!n)return{success:!1,error:"Invalid URI: Missing ID"};try{let o=null,l="",h="",d=null;if(s==="artist")o=await t.getArtist(n),o&&(l=o.name,h="Artist",d=k(o.images,L)||void 0);else if(s==="album")o=await t.getAlbum(n),o&&(l=o.name,h=o.artists?o.artists.map(g=>g.name).join(", "):"Album",d=k(o.images,L)||void 0);else if(s==="playlist")o=await t.getPlaylist(n),o&&(l=o.name,h=o.description||(o.owner?`By ${o.owner.display_name}`:"Playlist"),d=k(o.images,L)||void 0);else if(s==="track"&&(o=await t.getTrack(n),o)){l=o.name;let g=o.artists?o.artists.map(u=>u.name).join(", "):"",f=o.album?o.album.name:"";h=g?`${g} \u2022 ${f}`:f,d=k(o.album?.images,L)||void 0}if(!o)return{success:!1,error:`Could not fetch details for ${s}`};let p={id:n,type:s,title:l,subtitle:h,image:d,uri:e};return await this.add(p)}catch(o){return{success:!1,error:o.message||"Fetch failed"}}}async reorder(t){if(!this._hasBackend())return{success:!1};try{let e=this._normalize(this._readItems()),i=new Map(e.map(o=>[o.id,o])),s=[],n=new Set;for(let o of t){let l=typeof o=="object"&&o.id?o.id:o;l==="user-library"||this.isConfigPinned(l)||n.has(l)||(n.add(l),typeof o=="object"?s.push(o):i.has(l)&&s.push(i.get(l)))}let a=[{...fe},...s.slice(0,xi)];return await this._save(a)}catch(e){return{success:!1,error:e.message}}}async _save(t){if(!this._hasBackend())return{success:!1};try{return await this.storageManager.saveData(this._storageKey,t)}catch(e){return console.error("[PinnedItemsManager] Save failed:",e),{success:!1,error:e.message}}}hasDataChanged(t,e){if(!t||!e)return!1;let i=this.sensorEntity,s=t.states[i],n=e.states[i];if(!s||!n||s===n)return!1;let a=s.attributes.data,o=n.attributes.data;if(a===o)return!1;let l=p=>{if(typeof p!="string")return p;try{return JSON.parse(p)}catch{return null}},h=l(a)?.[this._storageKey],d=l(o)?.[this._storageKey];return JSON.stringify(h)!==JSON.stringify(d)}async reset(){return this._hasBackend()?await this._save([{...fe}]):{success:!1}}};var ki=class r{constructor(t,e=null){this.hass=t,this.config=e||{enabled:!1,device_map:[]},this.onDegraded=null,this._unmappedNotified=!1,this._lastEntity=null,this._launchGraceUntil=0}get targetEntity(){return this._lastEntity}noteLaunch(t){t&&(this._lastEntity=t,this._launchGraceUntil=Date.now()+3e4,this.log(`noteLaunch: ${t} is the playback target (30s grace)`))}setHass(t){this.hass=t}get enabled(){return!!this.config?.enabled}get launchMode(){return this.config?.launch_mode==="spotifyplus"?"spotifyplus":"local"}reportUnmapped(t){this.log(`Sonos detected but no HA entity resolved for "${t||"unknown"}" \u2192 falling back to SpotifyPlus. Add a device_map entry.`),!this._unmappedNotified&&(this._unmappedNotified=!0,this.onDegraded?.(`Sonos "${t||"device"}" isn't mapped \u2014 some features are limited. Add a sonos.device_map entry.`))}log(...t){this.config?.debug&&console.log("%c[Sonos]","color:#1ed760;font-weight:bold",...t)}get _deviceMap(){return this.config?.device_map||[]}_preferredMappedEntity(){let t=this.hass?.states||{},e=this._deviceMap.map(s=>s.entity).filter(Boolean),i=s=>{for(let n of e){let a=t[n];if(a&&s.includes(a.state)&&a.attributes?.media_title)return{entity:n,state:a.state}}return null};return i(["playing","buffering"])||i(["paused"])}_mapEntryFor(t){if(!t)return null;let e=String(t).toLowerCase();return this._deviceMap.find(i=>i.spotify&&String(i.spotify).toLowerCase()===e)||null}isSonosTarget(t=null,e={}){if(!this.enabled)return!1;let i=t?.name||e?.sp_device_name||e?.source,s=t?.id||e?.sp_device_id;if((this._mapEntryFor(i)||this._mapEntryFor(s))?.is_sonos||t?.brand&&String(t.brand).toLowerCase().includes("sonos")||e?.sp_device_is_brand_sonos===!0||e?.sp_device_is_brand_sonos==="true")return!0;let a=this.resolveSonosEntity(t,e);return!!(a&&this.hass?.entities?.[a]?.platform==="sonos")}resolveSonosEntity(t=null,e={}){let i=t?.name||e?.sp_device_name||e?.source,s=t?.id||e?.sp_device_id,n=this._mapEntryFor(i)||this._mapEntryFor(s);if(n?.entity)return n.entity;if(!i||!this.hass)return null;let a=String(i).toLowerCase().trim(),o=this.hass.entities||{},l=this.hass.states||{},h=Object.keys(l).filter(u=>u.startsWith("media_player.")),d=u=>String(l[u]?.attributes?.friendly_name||"").toLowerCase().trim(),p=u=>o[u]?.platform==="sonos",g=h.filter(p),f=g.length?g:h;return f.find(u=>d(u)===a)||f.find(u=>d(u).includes(a)||a.includes(d(u)))||null}activeTarget(t={}){if(!this.enabled)return{isSonos:!1,entity:null};if(this.config?.prefer_sonos){let e=this._preferredMappedEntity();if(e&&(e.state!=="paused"||!(t?.sp_device_name||t?.source)))return this._lastEntity!==e.entity&&this.log(`activeTarget: preferred mapped speaker ${e.entity} (${e.state})`),this._lastEntity=e.entity,{isSonos:!0,entity:e.entity}}if(this.isSonosTarget(null,t)){let e=this.resolveSonosEntity(null,t);return e&&(this._lastEntity=e),{isSonos:!0,entity:e}}if(t?.sp_device_name||t?.source)return this._lastEntity=null,{isSonos:!1,entity:null};if(this._lastEntity){let e=this.hass?.states?.[this._lastEntity]?.state;if(e==="playing"||e==="paused"||e==="buffering"||Date.now()<this._launchGraceUntil)return{isSonos:!0,entity:this._lastEntity};this._lastEntity=null}for(let e of this._deviceMap){let i=e.entity?this.hass?.states?.[e.entity]:null;if(i?.state==="playing"&&String(i.attributes?.media_content_id||"").startsWith("x-sonos-spotify"))return this._lastEntity=e.entity,this.log(`activeTarget: adopted ${e.entity} (playing Spotify content, no active Connect device)`),{isSonos:!0,entity:e.entity}}return{isSonos:!1,entity:null}}coordinatorFor(t){if(!t||!this.hass)return t;let e=this.hass.states?.[t]?.attributes?.sonos_group;return Array.isArray(e)&&e.length&&e[0]!==t?(this.log(`coordinatorFor(${t}) \u2192 ${e[0]} (grouped)`),e[0]):t}static _normalizeQueueItem(t){let e=ie(t?.media_content_id),i=e?e.split(":")[2]:null,s=t?.media_artist||t?.media_album_artist||"",n=t?.media_image_url?[{url:t.media_image_url}]:[];return{uri:e||t?.media_content_id||"",id:i,name:t?.media_title||"Unknown",artists:s?[{name:s}]:[],album:{name:t?.media_album_name||"",images:n}}}async getQueue(t){if(!t||!this.hass)return null;t=this.coordinatorFor(t);try{let e=await this.hass.callWS({type:"call_service",domain:"sonos",service:"get_queue",service_data:{entity_id:t},return_response:!0}),i=e?.response??e,s=[];Array.isArray(i)?s=i:i&&typeof i=="object"&&(s=i[t]||Object.values(i).find(a=>Array.isArray(a))||[]);let n=s.map(r._normalizeQueueItem);return this.log(`get_queue(${t}) \u2192 ${n.length} items (LOCAL Sonos queue, bypassing SpotifyPlus)`),n}catch(e){return console.warn("[SonosBridge] get_queue failed:",e),null}}async addToQueue(t,e,i="add"){if(!t||!e||!this.hass)return{success:!1};t=this.coordinatorFor(t);try{return this.log(`addToQueue(${t}, ${e}, ${i}) \u2192 LOCAL Sonos enqueue`),await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:e,media_content_type:"music",enqueue:i}),{success:!0}}catch(s){return console.error("[SonosBridge] addToQueue failed:",s),{success:!1,error:s}}}async playContext(t,e,{offsetPosition:i=0}={}){if(!t||!e||!this.hass)return!1;let s=String(e).split(":")[1];if(s!=="playlist"&&s!=="album")return!1;t=this.coordinatorFor(t);try{return this.log(`playContext(${t}, ${e}, offset=${i}) \u2192 LOCAL Sonos launch`),await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:e,media_content_type:s==="playlist"?"playlist":"music",enqueue:"replace"}),i>0&&await this.jumpWhenLoaded(t,i),!0}catch(n){return console.warn("[SonosBridge] playContext failed, falling back to SpotifyPlus:",n),!1}}async playTrack(t,e){if(!t||!e||!this.hass)return!1;t=this.coordinatorFor(t);try{return this.log(`playTrack(${t}, ${e}) \u2192 LOCAL Sonos play`),await this.hass.callService("media_player","play_media",{entity_id:t,media_content_id:e,media_content_type:"music",enqueue:"play"}),!0}catch(i){return console.warn("[SonosBridge] playTrack failed, falling back to SpotifyPlus:",i),!1}}async jumpWhenLoaded(t,e,{tries:i=16,intervalMs:s=500}={}){for(let n=0;n<i;n++){let a=await this.getQueue(t);if(a&&a.length>e)return(await this.playQueuePosition(t,e)).success;await new Promise(o=>setTimeout(o,s))}return this.log(`jumpWhenLoaded(${t}, ${e}) timed out \u2014 playing from start`),!1}async playQueuePosition(t,e){if(!t||e==null||!this.hass)return{success:!1};t=this.coordinatorFor(t);try{return this.log(`playQueuePosition(${t}, ${e}) \u2192 LOCAL Sonos jump`),await this.hass.callService("sonos","play_queue",{entity_id:t,queue_position:e}),{success:!0}}catch(i){return console.error("[SonosBridge] playQueuePosition failed:",i),{success:!1,error:i}}}};var Si=class extends EventTarget{constructor(t){super(),this.api=t,this.hass=null,this.config=null,this.sonosBridge=null,this._sonosQueueBase=0,this.state={track:null,isPlaying:!1,isShuffle:!1,isLiked:!1,queue:[],recentTracks:[],volume:0,isMuted:!1,activeDevice:null,repeat:"off",contextName:null,deviceId:null,contextUri:null},this._lastStateObj=null,this._optimisticTrack=null,this._optimisticFromUri=null,this._richCurrent=null,this._optimisticTimer=null,this._queueBackup=null,this._lastTrackId=null,this._cachedApiQueue=null,this._eosTimer=null,this._eosFiredFor=null,this._queueFetchId=0,this._queueRead=null,this._neighborArtPx=0,this._transferHoldTrack=null,this._transferHoldUntil=0,this._active=!0,this._queueStale=!1,this._soonTimers=[]}setActive(t){if(t=!!t,t!==this._active){if(this._active=t,!t){this._refreshTimer&&(clearTimeout(this._refreshTimer),this._refreshTimer=null,this._queueStale=!0),this._eosTimer&&(clearTimeout(this._eosTimer),this._eosTimer=null),this._soonTimers.length&&(this._clearSoonTimers(),this._queueStale=!0);return}this._likedCheckId=null,this._updateStateFromHass(),this._trimStaleQueue()}}_trimStaleQueue(){if(!this._queueStale||this._optimisticTrack)return;this._queueStale=!1;let t=this.state.track?.uri,e=t?this.state.queue.findIndex(i=>i.uri===t):-1;e!==-1&&(this._sonosQueueBase+=e+1,this._setState({queue:this.state.queue.slice(e+1)}))}beginTransferHold(){this.state.track&&(this._transferHoldTrack=this.state.track,this._transferHoldUntil=Date.now()+15e3)}_transferHoldActive(){return!!this._transferHoldTrack&&Date.now()<this._transferHoldUntil}destroy(){this._optimisticTimer&&clearTimeout(this._optimisticTimer),this._refreshTimer&&clearTimeout(this._refreshTimer),this._eosTimer&&clearTimeout(this._eosTimer),this._optimisticTimer=null,this._refreshTimer=null,this._eosTimer=null,this._clearSoonTimers(),this._queueFetchId++}updateConfig(t){this.config=t}setSonosBridge(t){this.sonosBridge=t}setNeighborArtSize(t){this._neighborArtPx=Number(t)||0}playbackEntityId(){let t=this._sonosContext();return t.isSonos&&t.entity?t.entity:this.config?.entity}playbackStateObj(){return this.hass?.states?.[this.playbackEntityId()]||null}sourceContextUri(){return this._contextUriFrom(this.sourceAttributes())}sourceAttributes(){return this.hass?.states?.[this.config?.entity]?.attributes||{}}_contextUriFrom(t){return t?.sp_context_uri||t?.media_context_content_id||null}_sonosContext(){if(!this.sonosBridge)return{isSonos:!1,entity:null};let t=this.hass?.states?.[this.config?.entity]?.attributes||{};return this.sonosBridge.activeTarget(t)}updateHass(t){t&&(this.hass=t,this._updateStateFromHass())}_updateStateFromHass(){if(!this.hass||!this.config||!this.config.entity)return;let t=this._sonosContext(),e=this.hass.states[this.config.entity],i=!!(t.isSonos&&t.entity&&this.hass.states[t.entity]),s=i?this.hass.states[t.entity]:e;this._lastStateObj=s;let n=i?t.entity:this.config.entity;if(this._lastSourceKey!==n&&(this._lastSourceKey=n,this.sonosBridge?.log(i?`player state \u2190 ${t.entity} (LOCAL Sonos entity)`:`player state \u2190 ${this.config.entity} (SpotifyPlus)`)),!s){console.warn("[PlayerController] Entity not found in HASS:",this.config.entity);return}let a=s.attributes,o=t.isSonos?e?.attributes?.source||a.friendly_name||null:a.source||null,l=o?this.api?.deviceManager?.displayName(e?.attributes?.sp_device_id,o)??o:null,h=this._calculateEffectiveTrack(s);this._active&&h?.id&&h.id!==this._likedCheckId&&(this._likedCheckId=h.id,this.checkTrackFavorites(h.id));let d=!a.media_title&&this._transferHoldActive(),p=this._optimisticTrack||d?!0:s.state==="playing",g={track:h,isPlaying:p,isShuffle:a.shuffle===!0,volume:(a.volume_level||0)*100,isMuted:a.is_volume_muted||!1,activeDevice:l,repeat:a.repeat||"off",contextName:a.media_playlist||null,deviceId:a.sp_device_id||null,contextUri:this._contextUriFrom(e?.attributes)},f=a.media_content_id||a.media_title;if(this._lastTrackId!==f&&(this._lastTrackId=f,this._active?this.state.queue.length===0?this.refreshQueue():this._debounceRefreshQueue():this._queueStale=!0,this._active&&(this.refreshRecent(),this._preloadNeighborArt())),this._optimisticTrack){let u=this._optimisticTrack.uri,v=this._optimisticTrack.name,x=ie(a.media_content_id)||a.media_content_id,b=a.media_title,y=u&&x&&x.includes(u)||v&&b===v,S=this._optimisticFromUri&&x&&x.includes(this._optimisticFromUri);y&&(this._richCurrent=this._optimisticTrack),(y||!S)&&(this._optimisticTrack=null,this._optimisticFromUri=null,this._queueBackup=null,this._optimisticTimer&&clearTimeout(this._optimisticTimer))}this._resyncEOSTimer(s),this._setState(g)}_setState(t){let e={...this.state,...t};return this._statesEqual(this.state,e)?!1:(this.state=e,this.dispatchEvent(new CustomEvent("state-changed",{detail:e})),!0)}_statesEqual(t,e){return t.isPlaying===e.isPlaying&&t.isShuffle===e.isShuffle&&t.isLiked===e.isLiked&&t.volume===e.volume&&t.isMuted===e.isMuted&&t.activeDevice===e.activeDevice&&t.repeat===e.repeat&&t.contextName===e.contextName&&t.contextUri===e.contextUri&&t.deviceId===e.deviceId&&t.queue===e.queue&&t.recentTracks===e.recentTracks&&this._tracksEqual(t.track,e.track)}_tracksEqual(t,e){return t===e?!0:!t||!e?!1:t.uri===e.uri&&t.id===e.id&&t.name===e.name&&t.duration_ms===e.duration_ms&&t.is_optimistic_match===e.is_optimistic_match&&t.artists?.[0]?.name===e.artists?.[0]?.name&&t.album?.images?.[0]?.url===e.album?.images?.[0]?.url}_calculateEffectiveTrack(t){let e=t.attributes;if(!e.media_title)return this._transferHoldActive()?this._transferHoldTrack:(this._richCurrent=null,this._transferHoldTrack=null,null);this._transferHoldTrack=null;let i=ie(e.media_content_id)||e.media_content_id,s=a=>a&&(a.uri===i||a.name===e.media_title);if(this._optimisticTrack){let a=this._optimisticTrack,o=a.uri&&i&&i.includes(a.uri)||a.name&&e.media_title===a.name,l=this._optimisticFromUri&&i&&i.includes(this._optimisticFromUri);if(o||l)return{...a,is_optimistic_match:!0}}if(this._richCurrent&&s(this._richCurrent))return this._richCurrent;let n=this.state.queue.find(a=>s(a));if(!n){let a=this.state.recentTracks.find(o=>s(o)||o.track&&s(o.track));a&&(n=a.track||a)}return!n&&this._cachedApiQueue?.currently_playing&&s(this._cachedApiQueue.currently_playing)&&(n=this._cachedApiQueue.currently_playing),n||(n={name:e.media_title,artists:[{name:e.media_artist}],album:{name:e.media_album_name,images:[{url:e.entity_picture}]},duration_ms:e.media_duration*1e3,id:Oe(i)?.id||null,uri:i}),this._richCurrent=n,n}async refreshQueue({since:t=null}={}){if(!this.api)return;let e=this._queueRead;if(t!==null&&e&&e.at>=t&&e.id===this._queueFetchId)return;let i=this._sonosContext();if(i.isSonos&&i.entity)return this._refreshSonosQueue(i.entity);let s=this._beginQueueRead();try{let n=await this.api.fetchSpotifyPlus("get_player_queue_info");if(s!==this._queueFetchId)return;n&&n.result?(this._cachedApiQueue=n.result,this._queueStale=!1,this._setState({queue:n.result.queue||[]}),this._updateStateFromHass()):this._forgetQueueRead(s)}catch(n){this._forgetQueueRead(s),console.error("[PlayerController] Queue fetch failed",n)}}_beginQueueRead(){let t=++this._queueFetchId;return this._queueRead={id:t,at:Date.now()},t}_forgetQueueRead(t){this._queueRead?.id===t&&(this._queueRead=null)}async _refreshSonosQueue(t){let e=this._beginQueueRead();try{let i=await this.sonosBridge.getQueue(t);if(e!==this._queueFetchId)return;if(!Array.isArray(i)){this._forgetQueueRead(e);return}let s=this.hass?.states?.[t]?.attributes||{},n=Number.isInteger(s.queue_position)?s.queue_position:-1;if(n<0){let a=this.state.track?.uri||this._lastStateObj?.attributes?.media_content_id;n=a?i.findIndex(o=>o.uri===a):-1}this._sonosQueueBase=n>=0?n+1:0,this._cachedSonosQueue=i,this._queueStale=!1,this._setState({queue:i.slice(this._sonosQueueBase)}),this._enrichSonosArt(e)}catch(i){this._forgetQueueRead(e),console.error("[PlayerController] Sonos queue fetch failed",i)}}async _enrichSonosArt(t,e=30){if(!this.api?.getTrackArt)return;let s=(this.state.queue||[]).slice(0,e).filter(a=>a?.id&&!a.album?.images?.length);if(!s.length)return;let n=!1;await Promise.all(s.map(async a=>{let o=await this.api.getTrackArt(a.id);o&&(a.album={...a.album||{},images:[{url:o}]},n=!0)})),!(!n||t!==this._queueFetchId)&&this._setState({queue:[...this.state.queue]})}async refreshRecent({since:t=null}={}){if(this.api)try{let e=await this.api.getRecentTracks({since:t});e&&this._setState({recentTracks:e.items})}catch(e){console.error("[PlayerController] Recent fetch failed",e)}}async checkTrackFavorites(t){if(!this.api||!t)return;let e=await this.api.checkTrackFavorites(t),i;if(typeof e=="boolean")i=e;else if(e&&typeof e=="object")i=e[t]===!0;else return;this._setState({isLiked:i})}async pause(){await this.api.togglePlayback(!this.state.isPlaying)}async next(){await this.api.fetchSpotifyPlus("player_media_next_track")}async prev(){await this.api.fetchSpotifyPlus("player_media_previous_track")}async setVolume(t){await this.api.setVolume(t)}async toggleShuffle(){this._refreshQueueSoon(),await this.api.fetchSpotifyPlus("player_shuffle",{state:!this.state.isShuffle},!1)}async cycleRepeat(){let t={off:"all",all:"one",one:"off"};this._refreshQueueSoon(),await this.api.fetchSpotifyPlus("player_repeat",{state:t[this.state.repeat]||"all"},!1)}_refreshQueueSoon(){if(!this._active){this._queueStale=!0;return}this._clearSoonTimers();for(let t of[500,1500]){let e=setTimeout(()=>{this._soonTimers=this._soonTimers.filter(i=>i!==e),this.refreshQueue()},t);this._soonTimers.push(e)}}_clearSoonTimers(){this._soonTimers.forEach(t=>clearTimeout(t)),this._soonTimers=[]}async toggleLike(){let t=this.state.track;if(!t||!t.id)return;let e=!this.state.isLiked;this._setState({isLiked:e});let i=e?await this.api.saveTrackFavorites(t.id):await this.api.removeTrackFavorites(t.id);i&&i.success===!1?this.api._notify?.("Failed to update your library."):this.api._notify?.(e?"Added to Liked Songs":"Removed from Liked Songs"),this.checkTrackFavorites(t.id)}async playTrackFromQueue(t){if(!this.api||!t||!t.uri)return;this._optimisticFromUri=this.state.track?.uri,this._optimisticTrack=t,this._queueFetchId++;let e=this.state.queue.findIndex(s=>s.uri===t.uri);e!==-1&&(this._queueBackup=[...this.state.queue]),this._optimisticTimer&&clearTimeout(this._optimisticTimer),this._optimisticTimer=setTimeout(()=>{if(this._optimisticTrack&&(this._optimisticTrack=null,this._optimisticFromUri=null,this._queueBackup)){let s=this._queueBackup;this._queueBackup=null,this._setState({queue:s})}},8e3),e!==-1&&this._setState({queue:this.state.queue.slice(e+1)});let i=this._sonosContext();if(i.isSonos&&i.entity&&e!==-1){await this.sonosBridge.playQueuePosition(i.entity,this._sonosQueueBase+e);return}await this._playTrackInContext(t)}async _playTrackInContext(t){if(!this.api||!t||!t.uri)return;let e=this._sonosContext();if(e.isSonos&&e.entity&&Array.isArray(this._cachedSonosQueue)){let o=this._cachedSonosQueue.findIndex(l=>l.uri===t.uri);if(o!==-1){await this.sonosBridge.playQueuePosition(e.entity,o);return}}let s=this.hass?.states?.[this.config?.entity]?.attributes||{},n=s.sp_context_uri||s.media_playlist;if(n&&(n.includes(":playlist:")||n.includes(":album:")||n.includes(":collection"))){let o=await this.api.fetchSpotifyPlus("player_media_play_context",{context_uri:n,offset_uri:t.uri},!1);if(o&&o.success!==!1){this.api.triggerScan();return}}await this.api.playMedia(t.uri,"track")}peekNext(){return this.state.queue&&this.state.queue[0]||null}peekPrev(){if(Array.isArray(this._cachedSonosQueue)&&this._sonosContext().isSonos){let e=this._cachedSonosQueue[this._sonosQueueBase-2];if(e)return e}let t=this.state.track?.uri;for(let e of this.state.recentTracks||[]){let i=e.track||e;if(i&&i.uri&&i.uri!==t)return i}return null}_currentPositionSec(){return Be(this._lastStateObj)}_preloadNeighborArt(){[this.peekNext(),this.peekPrev()].forEach(t=>{let e=k(t?.album?.images,this._neighborArtPx);if(e){let i=new Image;i.src=e}})}_armOptimistic(t,e=null){this._optimisticTrack=t,this._optimisticFromUri=e,this._queueFetchId++,this._optimisticTimer&&clearTimeout(this._optimisticTimer),this._optimisticTimer=setTimeout(()=>{if(this._optimisticTrack=null,this._optimisticFromUri=null,this._queueBackup=null,!this._active){this._queueStale=!0;return}this.refreshQueue(),this.refreshRecent()},8e3)}async skipNext(){let t=this.peekNext();if(t){let e=this.state.track;this._armOptimistic(t,e?.uri),this._setState({track:t,queue:this.state.queue.slice(1),recentTracks:e?[{track:e},...this.state.recentTracks||[]]:this.state.recentTracks||[]}),this._preloadNeighborArt()}this.api&&(await this.api.fetchSpotifyPlus("player_media_next_track"),this.api.triggerScan?.())}async skipPrev({allowRestart:t=!1}={}){if(t&&this._currentPositionSec()>3){this.api&&await this.api.seek(0);return}let e=this.peekPrev();if(!e){this.api&&await this.api.seek(0);return}let i=this.state.track;this._armOptimistic(e,i?.uri),this._setState({track:e,recentTracks:(this.state.recentTracks||[]).filter(s=>(s.track||s)?.uri!==e.uri),queue:i?[i,...this.state.queue||[]]:this.state.queue||[]}),this._preloadNeighborArt(),await this._playTrackInContext(e)}_debounceRefreshQueue(){this._refreshTimer&&clearTimeout(this._refreshTimer),this._refreshTimer=setTimeout(()=>this.refreshQueue(),1e3)}_resyncEOSTimer(t){if(this._eosTimer&&(clearTimeout(this._eosTimer),this._eosTimer=null),!this._active||t.state!=="playing")return;let e=t.attributes.media_position,i=t.attributes.media_duration;if(e===void 0||i===void 0)return;let s=i-Be(t),n=t.attributes.media_content_id||t.attributes.media_title||"";if(this._eosFiredFor!==null&&(this._eosFiredFor!==n||s>0)&&(this._eosFiredFor=null),this._eosFiredFor!==null)return;let a=()=>{this._eosFiredFor=n,this.refreshQueue()};if(s<=0){this._eosTimer=setTimeout(a,300);return}let o=s*1e3+300;o>0&&o<36e5&&(this._eosTimer=setTimeout(a,o))}};var Ja="/local/spotifyx-browser-fonts",Za=[["Book",400],["Medium",500],["Bold",700],["Black",900]];function wn(){if(typeof document>"u"||document.getElementById("spf-circular-font"))return;let r=document.createElement("style");r.id="spf-circular-font",r.textContent=Za.map(([t,e])=>`
        @font-face {
            font-family: 'Circular Std';
            font-weight: ${e};
            font-style: normal;
            font-display: swap;
            src: url('${Ja}/CircularStd-${t}.woff2') format('woff2');
        }`).join(`
`),document.head.appendChild(r)}var to=Object.freeze([]),kn="transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)",Es=class extends _{static get properties(){return{hass:{type:Object},config:{type:Object},api:{type:Object},_isOpen:{type:Boolean},_inline:{type:Boolean,state:!0},_entered:{type:Boolean,state:!0},_currentPageId:{type:String},_currentPageData:{type:Object},_searchVisible:{type:Boolean},_menuVisible:{type:Boolean},_queueVisible:{type:Boolean},_devicePopupVisible:{type:Boolean},_accountSheetVisible:{type:Boolean,state:!0},_currentProfileImg:{type:String,state:!0},_ctxMenuVisible:{type:Boolean,state:!0},_ctxMenuHeader:{type:Object,state:!0},_ctxMenuItems:{type:Array,state:!0},_ctxMenuAnchor:{type:Object,state:!0},_playlistPickerVisible:{type:Boolean,state:!0},_playlistPickerTrack:{type:Object,state:!0},_playlistDialogVisible:{type:Boolean,state:!0},_playlistDialogProps:{type:Object,state:!0},_devices:{type:Array},_currentSearchQuery:{type:String},_isDesktop:{type:Boolean,state:!0},_reorderVisible:{type:Boolean,state:!0},_pinnedItems:{type:Array,state:!0},_deviceManagerVisible:{type:Boolean,state:!0},_showRevealButton:{type:Boolean,state:!0},_nowPlayingVisible:{type:Boolean,state:!0},_connectPanelVisible:{type:Boolean,state:!0},_connectLoading:{type:Boolean,state:!0},_mobileQueueVisible:{type:Boolean,state:!0},_editSessionOnScreen:{type:Boolean,state:!0}}}static get styles(){return[$,Lr,Dr]}constructor(){super(),this.router=null,this._isOpen=!1,this._inline=!1,this._inlineToken=0,this._needsRemount=!1,this._keepPage=!1,this._entered=!1,this.hass=null,this.config={},this.api=null,this.playerController=null,this._lastCloseTime=0,this._lastActivityTime=0,this._idleCheckTimer=null,this._currentPageId="home",this._currentPageData=null,this._searchVisible=!1,this._menuVisible=!1,this._queueVisible=!1,this._devicePopupVisible=!1,this._accountSheetVisible=!1,this._currentProfileImg="",this._ctxMenuVisible=!1,this._ctxMenuHeader=null,this._ctxMenuItems=null,this._ctxMenuAnchor=null,this._menuTrack=null,this._menuContext=null,this._menuOnAction=null,this._playlistPickerVisible=!1,this._playlistPickerTrack=null,this._playlistDialogVisible=!1,this._playlistDialogProps=null,this._devices=[],this._reorderVisible=!1,this._pinnedItems=[],this._deviceManagerVisible=!1,this._showRevealButton=!1,this._queueInitDone=!1,this._nowPlayingVisible=!1,this._pendingNowPlaying=!1,this._pendingNowPlayingTimer=null,this._trackWaitOn=null,this._maybeShowPendingNowPlaying=this._maybeShowPendingNowPlaying.bind(this),this._connectPanelVisible=!1,this._connectLoading=!1,this._mobileQueueVisible=!1,this._editSessionOnScreen=!1,this._panelDrag=new Rt(this,{canStart:()=>!this._isDesktop&&!this._inline,getPanel:()=>this.shadowRoot.querySelector(".browser-wrapper"),getBackdrop:()=>this.shadowRoot.querySelector(".backdrop"),threshold:140,fadeDistance:500,releaseTransition:kn,onDismiss:({panel:t,backdrop:e})=>he(t,e,{transition:kn,fadeBackdrop:!1,settleMs:360,onSettled:()=>{this._isOpen=!1}}),onSnapBack:({panel:t})=>{setTimeout(()=>{t&&(t.style.transition="")},320)}}),this._headerAlpha=1,this._headerTitle="",this._headerTitleOpacity=0,this._isDesktop=window.matchMedia("(min-width: 769px)").matches}shouldUpdate(t){if(t.has("hass")){let e=t.get("hass");if(this._syncServiceHass(),!e||!this.hass)return!0;if(this._applyTheme(),this._hassChangeMatters(e,this.hass)&&this._propagateHass(),t.size===1)return!1}return!0}_hassChangeMatters(t,e){if(this.config&&this.config.entity&&t.states[this.config.entity]!==e.states[this.config.entity])return!0;let i=this.config?.sonos;if(i?.enabled){let n=this.sonosBridge?.targetEntity;if(n&&t.states[n]!==e.states[n])return!0;for(let a of i.device_map||[])if(a.entity&&t.states[a.entity]!==e.states[a.entity])return!0}let s=this.config?.storage?.sensor;return!!(s&&t.states[s]!==e.states[s])}_syncServiceHass(){this.hass&&(this.api&&this.api.updateHass(this.hass),this.storageManager&&this.storageManager.updateHass(this.hass),this.deviceManager&&this.deviceManager.updateHass(this.hass),this.sonosBridge&&this.sonosBridge.setHass(this.hass),this.pinnedManager&&this.pinnedManager.updateHass(this.hass))}_propagateHass(){if(this.hass&&(this.playerController&&this.playerController.updateHass(this.hass),this.router&&this._isOpen&&this.router.updateDependencies({hass:this.hass}),this._deviceManagerVisible)){let t=this.shadowRoot?.querySelector("spotifyx-popup-devicemanager");t&&(t.hass=this.hass)}}firstUpdated(t){wn();let e=this.shadowRoot.querySelector(".page-container");this.router=new Ne(e,this.config),this._bindGlobalListeners(),this.router.addEventListener("route-changed",i=>{let{pageId:s,data:n,isHeroPage:a,direction:o}=i.detail;if(this._setHeaderScroll(a?0:1,"",0),this.router&&this.router.pageCache.has(s)){let l=this.router.pageCache.get(s);setTimeout(()=>{typeof l.updateHeaderState=="function"&&l.updateHeaderState()},0)}s!=="search"&&(this._searchVisible=!1),this._currentPageId=s,this._currentPageData=n,this._syncEditSessionOnScreen(),this.requestUpdate()}),this.router.addEventListener("edit-session-changed",()=>this._syncEditSessionOnScreen()),this.router.addEventListener("header-scroll",i=>{let{alpha:s,title:n,textAlpha:a}=i.detail;s===this._headerAlpha&&n===this._headerTitle&&a===this._headerTitleOpacity||this._setHeaderScroll(s,n,a)}),this._initApi()}_bindGlobalListeners(){this._mediaQuery=window.matchMedia("(min-width: 769px)"),this._onMediaQueryChange=t=>{this._isDesktop=t.matches};try{this._mediaQuery.addEventListener("change",this._onMediaQueryChange)}catch{this._mediaQuery.addListener(this._onMediaQueryChange)}this._isDesktop=this._mediaQuery.matches,this._onOrientation=()=>setTimeout(()=>this._captureAppHeight(),250),window.addEventListener("orientationchange",this._onOrientation),this._onViewportResize=()=>this._updateAppHeight(),window.visualViewport?.addEventListener("resize",this._onViewportResize),window.addEventListener("resize",this._onViewportResize),this._windowBlurredAt=0,this._onAppVisibility=()=>{document.hidden?this._handleAppBackgrounded():this._handleAppForegrounded()},this._onPageHide=()=>this._handleAppBackgrounded(),this._onWindowBlur=()=>{this._windowBlurredAt=Date.now()},this._onWindowFocus=()=>{document.hidden||!this._windowBlurredAt||Date.now()-this._windowBlurredAt<5e3||(this._windowBlurredAt=0,this._handleAppForegrounded())},document.addEventListener("visibilitychange",this._onAppVisibility),window.addEventListener("pagehide",this._onPageHide),window.addEventListener("blur",this._onWindowBlur),window.addEventListener("focus",this._onWindowFocus),this._onUserActivity=t=>{t.isTrusted&&(this._lastActivityTime=Date.now())};for(let t of["pointerdown","keydown","wheel","touchmove"])this.addEventListener(t,this._onUserActivity,{capture:!0,passive:!0});this._onWheelGuard=t=>{!this._isOpen||this._inline||t.ctrlKey||t.defaultPrevented||Pr(t,this)||t.preventDefault()},this.addEventListener("wheel",this._onWheelGuard,{passive:!1}),this._onTouchStartGuard=t=>{let e=t.touches.length===1?t.touches[0]:null;this._touchStart=e?{x:e.clientX,y:e.clientY}:null},this._onTouchMoveGuard=t=>{!this._isOpen||this._inline||!this._touchStart||t.touches.length!==1||!t.cancelable||t.defaultPrevented||Ir(t,this._touchStart,this)||t.preventDefault()},this.addEventListener("touchstart",this._onTouchStartGuard,{passive:!0}),this.addEventListener("touchmove",this._onTouchMoveGuard,{passive:!1})}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this._bindGlobalListeners()}disconnectedCallback(){if(super.disconnectedCallback(),this._isOpen&&(this._needsRemount=!0),this._stopAwaitingTrack(),this._onOrientation&&window.removeEventListener("orientationchange",this._onOrientation),this._onViewportResize&&(window.visualViewport?.removeEventListener("resize",this._onViewportResize),window.removeEventListener("resize",this._onViewportResize)),this._mediaQuery&&this._onMediaQueryChange)try{this._mediaQuery.removeEventListener("change",this._onMediaQueryChange)}catch{this._mediaQuery.removeListener(this._onMediaQueryChange)}if(this._onAppVisibility&&document.removeEventListener("visibilitychange",this._onAppVisibility),this._onPageHide&&window.removeEventListener("pagehide",this._onPageHide),this._onWindowBlur&&window.removeEventListener("blur",this._onWindowBlur),this._onWindowFocus&&window.removeEventListener("focus",this._onWindowFocus),this._onUserActivity)for(let t of["pointerdown","keydown","wheel","touchmove"])this.removeEventListener(t,this._onUserActivity,{capture:!0});this._onWheelGuard&&this.removeEventListener("wheel",this._onWheelGuard),this._onTouchStartGuard&&this.removeEventListener("touchstart",this._onTouchStartGuard),this._onTouchMoveGuard&&this.removeEventListener("touchmove",this._onTouchMoveGuard),this._stopIdleWatch(),this._restoreViewport()}_applyKeyboardOverlayViewport(){let t=document.querySelector('meta[name="viewport"]');if(!t)return;this._origViewport==null&&(this._origViewport=t.getAttribute("content")||"");let e=this._origViewport.replace(/,?\s*interactive-widget\s*=\s*[^,]*/i,"").replace(/^\s*,|,\s*$/g,"").trim();t.setAttribute("content",`${e}, interactive-widget=overlays-content`)}_restoreViewport(){if(this._origViewport==null)return;let t=document.querySelector('meta[name="viewport"]');t&&t.setAttribute("content",this._origViewport),this._origViewport=null}_captureAppHeight(){let t=Math.round(window.innerHeight);t&&(this._fullVH=t),this._updateAppHeight()}_updateAppHeight(){if(!this._isOpen||this._inline)return;let t=this._fullVH||Math.round(window.innerHeight),e=this.shadowRoot?.querySelector(".browser-wrapper");if(!this._isDesktop){this.style.setProperty("--spf-app-height",t+"px");return}Math.round(window.innerHeight)<t-120?(this.style.setProperty("--spf-app-height",t+"px"),e?.classList.add("kb-open")):(this.style.removeProperty("--spf-app-height"),e?.classList.remove("kb-open"))}_resolveTheme(){return Mr(this.config?.appearance?.theme,this.hass?.themes?.darkMode)}_applyTheme(t=!1){let e=this._resolveTheme();if(!t&&e===this._theme)return;this._theme=e,this.setAttribute("theme",e);let i=this._inline?this.parentElement?.closest("ha-card"):null;i&&(i.style.background=getComputedStyle(this).getPropertyValue("--spf-bg").trim())}updated(t){if(this._applyTheme(),this._initApi(),this._ensureManagers(),t.has("hass")&&this.hass&&!t.get("hass")&&this._propagateHass(),t.has("api")&&this.api&&(this.router&&this.router.updateDependencies({api:this.api}),this._loadProfileImage()),t.has("_isDesktop")&&this._syncNeighborArtSize(),t.has("config")&&this.config&&(br(this.config.browser.debug===!0),this.router&&this.router.updateDependencies({config:this.config}),!this._queueInitDone&&this._isDesktop&&(this.config.queue.open_on_desktop&&(this._queueVisible=!0),this._queueInitDone=!0)),t.has("_isOpen"))if(this._isOpen){this._inline||this._applyKeyboardOverlayViewport(),this._inline||this._captureAppHeight(),requestAnimationFrame(()=>requestAnimationFrame(()=>{this._isOpen&&(this._entered=!0)}));let e=this.shadowRoot.querySelector(".page-container");this.router&&e&&(this.router.container=e),this.router&&this.router.updateDependencies({hass:this.hass});let i=this.config.browser.home_on_exit,s=i.enabled!==!1;this._keepPage&&(s=!1),this._keepPage=!1,s&&i.timeout>0&&this._lastCloseTime&&(Date.now()-this._lastCloseTime)/1e3<i.timeout&&(s=!1),s&&this.router.resetToHome(),this._currentPageId&&this.router&&this.router.navigateTo(this._currentPageId,this._currentPageData,"none"),this.playerController?.setActive(!0),this._refreshAfterReturn(),this._showStorageCorruptPrompt(),this._lastActivityTime=Date.now(),this._startIdleWatch()}else this._entered=!1,this._lastCloseTime=Date.now(),this._closeAllPopups(),this._stopIdleWatch(),this.playerController?.setActive(!1),this._restoreViewport(),this.style.removeProperty("--spf-app-height"),this.shadowRoot?.querySelector(".browser-wrapper")?.classList.remove("kb-open");(t.has("_searchVisible")||t.has("_currentPageId"))&&(this._searchCloseTimer&&(clearTimeout(this._searchCloseTimer),this._searchCloseTimer=null),this._searchVisible&&this._currentPageId!=="search"&&(this._searchCloseTimer=setTimeout(()=>{this._searchVisible=!1},3e4)))}async setInline(t){let e=t||document.body,i=!!t;if(e===this.parentNode&&i===this._inline&&!this._needsRemount)return;let s=++this._inlineToken;i||(this._keepPage=!1),!(this._isOpen&&(this._keepPage=i&&this._inline,this._isOpen=!1,await this.updateComplete,s!==this._inlineToken))&&(this._needsRemount=!1,this.parentNode!==e&&e.appendChild(this),this._inline=i,this.toggleAttribute("inline",i),this._applyTheme(!0),i&&(this._isOpen=!0))}open(t={}){this._isOpen=!0,t.nowPlaying&&this._isDesktop?this._queueVisible=!0:t.nowPlaying&&(this._pendingNowPlaying=!0,clearTimeout(this._pendingNowPlayingTimer),this._pendingNowPlayingTimer=setTimeout(()=>{this._pendingNowPlaying=!1,this._stopAwaitingTrack()},2500),this._maybeShowPendingNowPlaying())}_maybeShowPendingNowPlaying(){if(!this._pendingNowPlaying){this._stopAwaitingTrack();return}if(!this.playerController?.state?.track){this._awaitFirstTrack();return}this._pendingNowPlaying=!1,clearTimeout(this._pendingNowPlayingTimer),this._stopAwaitingTrack(),requestAnimationFrame(()=>requestAnimationFrame(()=>{this._nowPlayingVisible=!0}))}_awaitFirstTrack(){let t=this.playerController;!t||this._trackWaitOn===t||(this._stopAwaitingTrack(),this._trackWaitOn=t,t.addEventListener("state-changed",this._maybeShowPendingNowPlaying))}_stopAwaitingTrack(){this._trackWaitOn?.removeEventListener("state-changed",this._maybeShowPendingNowPlaying),this._trackWaitOn=null}_headerScrollProps(){return{transparent:this._headerAlpha<1,scrollAlpha:this._headerAlpha,centerTitle:this._headerTitle,titleOpacity:this._headerTitleOpacity}}_setHeaderScroll(t,e,i){this._headerAlpha=t,this._headerTitle=e,this._headerTitleOpacity=i;let s=this.shadowRoot.querySelector("spotifyx-header");s&&Object.assign(s,this._headerScrollProps())}render(){if(!this.config||!this.hass||!this._isOpen)return c``;let t="";if(this._isDesktop&&!this._inline){let s=this.config.appearance.desktop;if(s.fullscreen||s.mode==="fullscreen"){let n=s.margin_top||"0px",a=s.margin_bottom||"0px",o=s.margin_left||"0px",l=s.margin_right||"0px";t=`
                    position: fixed;
                    top: ${n};
                    left: ${o};
                    width: calc(100vw - ${o} - ${l});
                    height: calc(100vh - ${n} - ${a});
                    max-width: none;
                    max-height: none;
                    border-radius: ${parseInt(n)>0||parseInt(o)>0?"16px":"0"};
                    transform: none !important; /* Override CSS centering transform */
                `}else s.mode==="fixed"&&(t=`
                    width: ${s.width};
                    height: ${s.height};
                    max-width: none;
                    max-height: none;
                `)}let e=this._headerScrollProps(),i=this._editSessionOnScreen||!this._isDesktop&&(this._currentPageId==="search"||this._currentPageId==="library");return c`
            ${this._inline?"":c`<div class="backdrop ${this._entered?"open":""}" @click=${()=>this._animateClose()}></div>`}
            <div class="browser-wrapper ${this._entered?"open":""} ${this._queueVisible?"queue-open":""} ${this._inline?"inline no-blur":`anim-${this.config.appearance.animations.browser_open}`} ${!this._inline&&!this.config.appearance.animations.blur?"no-blur":""}"
                style="${t}"
                @show-toast=${this._handleShowToast}
                @show-alert=${this._handleShowAlert}
                @open-reorder=${this._handleOpenReorder}
                @pinned-changed=${this._handlePinnedChanged}
                @open-track-menu=${this._handleOpenTrackMenu}
                @open-context-menu=${this._handleOpenContextMenu}
                @open-playlist-dialog=${this._handleOpenPlaylistDialog}
                @playlist-changed=${this._handlePlaylistChanged}
            >
                ${i?"":c`
                <spotifyx-header
                    .minimal=${!this._isDesktop}
                    .closable=${!this._inline}
                    @pointerdown=${this._isDesktop?null:this._panelDrag.start}
                    .backButtonVisible=${this.router&&this.router.history.length>0}
                    .searchVisible=${this._currentPageId==="search"||this._searchVisible}
                    .menuVisible=${this._menuVisible}
                    .transparent=${e.transparent}
                    .scrollAlpha=${e.scrollAlpha}
                    .centerTitle=${e.centerTitle}
                    .titleOpacity=${e.titleOpacity}
                    .searchQuery=${this._currentSearchQuery||""}
                    .avatarVisible=${this._currentPageId==="home"}
                    .avatarUrl=${this._resolveAvatar()}
                    .avatarSwitchable=${this.config.accounts.length>1}
                    @avatar-click=${this._handleAvatarClick}
                    @back-click=${()=>this.router.goBack()}
                    @logo-click=${()=>{this.router.resetToHome(),this._menuVisible=!1}}
                    @search-toggle-click=${()=>{this._handleSearchToggleClick(),this._menuVisible=!1}}
                    @search-input=${this._handleSearchInput}
                    @search-keydown=${this._handleSearchKeydown}
                    @queue-click=${()=>{this._queueVisible=!this._queueVisible,this._menuVisible=!1}}
                    @menu-click=${this._handleMenuClick}
                    @close-click=${()=>{this._inline||(this._isOpen=!1)}}
                    @collapse-click=${()=>this._animateClose()}
                    @close-menu=${()=>this._menuVisible=!1}
                    @menu-item-click=${this._handleMenuItemClick}
                >
                </spotifyx-header>
                `}

                <div class="page-container ${this.router?.isHeroPage(this._currentPageId)?"has-hero":""}">
                </div>

                <spotifyx-sidebar-player
                    .api=${this.api}
                    .config=${this.config}
                    .visible=${this._queueVisible}
                    .deviceManager=${this.deviceManager}
                    .playerController=${this.playerController}
                    @navigate=${this._handleNavigate}
                    @device-selected=${s=>this._transferTo(s.detail)}
                    @open-manager=${()=>{this._queueVisible=!1,this._devicePopupVisible=!1,this._deviceManagerVisible=!0}}
                ></spotifyx-sidebar-player>

                <spotifyx-reorder-dialog
                    .visible=${this._reorderVisible}
                    .items=${this._pinnedItems||[]}
                    .allowBlur=${this.config.appearance.animations.blur}
                    @close=${()=>this._reorderVisible=!1}
                    @reorder=${this._handleReorderSave}
                    @delete-item=${this._handleReorderDelete}
                    @add-custom-uri=${this._handleAddCustomUri}
                    @reset-pinned-items=${this._handleResetPinnedItems}
                ></spotifyx-reorder-dialog>

               <spotifyx-popup-devicemanager
                    .hass=${this.hass}
                    .deviceManager=${this.deviceManager}
                    .api=${this.api}
                    .visible=${this._deviceManagerVisible}
                    @close-dialog=${()=>{this._deviceManagerVisible=!1,this._releasePendingDevicePick()}}
                ></spotifyx-popup-devicemanager>

                <!-- Device picker: stacked between the alert and the toasts of
                     spotifyx-popups (see components/spotifyx-popups.styles.js). -->
                <spotifyx-popup-devices
                    style="--spf-sheet-z: 229500;"
                    .devices=${this._devices}
                    .config=${this.config}
                    .readonly=${!this.deviceManager}
                    .showRevealButton=${this._showRevealButton}
                    .visible=${this._devicePopupVisible}
                    @close-popups=${()=>{this._devicePopupVisible=!1,this._releasePendingDevicePick()}}
                    @device-selected=${this._handleDeviceSelected}
                    @toggle-hidden-devices=${this._handleToggleHiddenDevices}
                    @refresh-devices=${this._handleRefreshDevices}
                    @open-manager=${()=>{this._devicePopupVisible=!1,this._deviceManagerVisible=!0}}
                ></spotifyx-popup-devices>

                <spotifyx-popups
                    id="popups"
                    .blur=${this.config.appearance.animations.blur}
                ></spotifyx-popups>

                <spotifyx-context-menu
                    .visible=${this._ctxMenuVisible}
                    .header=${this._ctxMenuHeader}
                    .items=${this._ctxMenuItems||to}
                    .anchor=${this._ctxMenuAnchor}
                    @action=${this._handleMenuAction}
                    @close=${()=>{this._ctxMenuVisible=!1}}
                ></spotifyx-context-menu>

                <spotifyx-playlist-picker
                    .visible=${this._playlistPickerVisible}
                    .api=${this.api}
                    .track=${this._playlistPickerTrack}
                    @close=${()=>{this._playlistPickerVisible=!1}}
                    @open-playlist-dialog=${s=>{s.stopPropagation(),this._playlistPickerVisible=!1,this._handleOpenPlaylistDialog(s)}}
                ></spotifyx-playlist-picker>

                <spotifyx-playlist-create-sheet
                    .visible=${this._playlistDialogVisible}
                    .api=${this.api}
                    .dialogProps=${this._playlistDialogProps}
                    @close=${()=>{this._playlistDialogVisible=!1}}
                    @playlist-created=${this._handlePlaylistCreated}
                ></spotifyx-playlist-create-sheet>

                <spotifyx-account-panel
                    .visible=${this._accountSheetVisible}
                    .accounts=${this.config.accounts}
                    .activeEntity=${this.config.entity}
                    .currentImage=${this._currentProfileImg}
                    @close=${()=>{this._accountSheetVisible=!1}}
                    @account-selected=${this._handleAccountSelected}
                ></spotifyx-account-panel>

                <spotifyx-mini-player
                    .playerController=${this.playerController}
                    .config=${this.config}
                    .active=${this._isOpen&&!this._isDesktop}
                    @open-now-playing=${()=>{this._nowPlayingVisible=!0}}
                    @open-devices=${()=>this._openConnectPanel()}
                ></spotifyx-mini-player>

                ${this._isDesktop?"":c`
                    <spotifyx-now-playing-mobile
                        .visible=${this._nowPlayingVisible}
                        .config=${this.config}
                        .api=${this.api}
                        .playerController=${this.playerController}
                        @close=${()=>this._nowPlayingVisible=!1}
                        @open-devices=${()=>this._openConnectPanel()}
                        @open-queue=${()=>this._openMobileQueue()}
                    ></spotifyx-now-playing-mobile>

                    <spotifyx-connect-panel
                        .visible=${this._connectPanelVisible}
                        .devices=${this._devices}
                        .playerController=${this.playerController}
                        .loading=${this._connectLoading}
                        .volumeStep=${this.config.devices?.volume?.step??2}
                        @close=${()=>this._connectPanelVisible=!1}
                        @device-selected=${s=>{this._connectPanelVisible=!1,this._transferTo(s.detail)}}
                        @volume-change=${s=>this.api?.setVolume(s.detail)}
                        @open-manager=${()=>{this._connectPanelVisible=!1,this._deviceManagerVisible=!0}}
                    ></spotifyx-connect-panel>

                    <spotifyx-queue-panel
                        .visible=${this._mobileQueueVisible}
                        .playerController=${this.playerController}
                        @close=${()=>this._mobileQueueVisible=!1}
                    ></spotifyx-queue-panel>
                `}

                ${this._isDesktop?"":c`
                    <div class="mobile-bottom-nav">
                        <div class="nav-tab ${this._currentPageId==="home"?"active":""}" @click=${()=>this._handleNavTabClick("home")}>
                            <svg viewBox="0 0 24 24">
                                <path fill="currentColor" d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
                            </svg>
                            <span>Home</span>
                        </div>
                        <div class="nav-tab ${this._currentPageId==="search"?"active":""}" @click=${()=>this._handleNavTabClick("search")}>
                            <svg viewBox="0 0 24 24">
                                <path fill="currentColor" d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                            </svg>
                            <span>Search</span>
                        </div>
                        <div class="nav-tab ${this._currentPageId==="library"?"active":""}" @click=${()=>this._handleNavTabClick("library")}>
                            <svg viewBox="0 0 24 24">
                                <path fill="currentColor" d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0-2-.9-2-2V4c0-1.1-.9-2-2-2zm0 14H8V4h12v12z"/>
                            </svg>
                            <span>Your Library</span>
                        </div>
                    </div>
                `}
            </div>
        `}_handleSearchToggleClick(){this._searchVisible=!this._searchVisible,this._searchVisible&&this.shadowRoot.querySelector("spotifyx-header")?.focusOnOpen()}_handleSearchInput(t){let e=t.detail;this._currentSearchQuery=e,this._searchDebounceTimer&&clearTimeout(this._searchDebounceTimer),e&&(this._searchDebounceTimer=setTimeout(()=>{if(this._currentPageId==="search"){let i=this.router?.pageCache.get("search");i?i.search(e):this.router.navigateTo("search",{query:e})}else this.router.navigateTo("search",{query:e})},400))}_handleSearchKeydown(t){if(t.detail.key==="Enter"){let e=t.detail.value;this._searchDebounceTimer&&clearTimeout(this._searchDebounceTimer),e&&this.router.navigateTo("search",{query:e})}}_handleMenuClick(){this._menuVisible=!this._menuVisible}_ensureManagers(){if(this.hass){if(this.storageManager||(this.storageManager=new yi(this.hass,this.config?.storage),this._validateStorage()),!this.pinnedManager&&this.config?.home?.pinned?.enabled)try{this.pinnedManager=new wi(this.hass,this.config,this.storageManager),this.router&&this.router.updateDependencies({pinned:this.pinnedManager})}catch(t){console.error("[SpotifyBrowser] Failed to initialize PinnedItemsManager",t)}if(!this.deviceManager&&this.config)try{this.deviceManager=new ce(this.hass,this.config.devices,this.storageManager),this.api&&this.api.setDeviceManager(this.deviceManager)}catch(t){console.error("[SpotifyBrowser] Failed to initialize DeviceManager",t)}}}_validateStorage(){this.storageManager.checkStatus()==="corrupted"&&!this._storageCorruptPrompted&&(this._storageCorruptPrompted=!0,this._storageCorruptPending=!0,this._showStorageCorruptPrompt())}_showStorageCorruptPrompt(){!this._storageCorruptPending||!this._isOpen||this._popupsEl()&&(this._storageCorruptPending=!1,this.storageManager.checkStatus()==="corrupted"&&this._alert({title:"Storage Error",message:"Persistent storage data appears to be corrupted. Reset checks and saved items to defaults?",confirmText:"Reset Data",cancelText:"Ignore",onConfirm:()=>this.storageManager.resetStorage()}))}_initApi(){this.api||!this.hass||!this.config.entity||(this.api=new nt(this.hass,this.config.entity,this._handleDeviceResolution.bind(this),this.config.devices.volume,t=>this._toast(t),t=>{let e=se(t);if(e){this._toast(e.message,e.duration),e.reopenPicker&&this._openDevicePicker();return}let i=t.code||"",s=t.message||"";i==="service_validation_error"||s.includes("Validation error")?(this._toast("Device unavailable. Please select a player."),this._openDevicePicker()):this._toast(`Error: ${s}`)}),this.sonosBridge=new ki(this.hass,this.config.sonos),this.sonosBridge.onDegraded=t=>this._toast(t,6e3),this.api.setSonosBridge(this.sonosBridge),this.deviceManager&&this.api.setDeviceManager(this.deviceManager),this.playerController=new Si(this.api),this.playerController.updateConfig(this.config),this.playerController.setSonosBridge(this.sonosBridge),this._syncNeighborArtSize(),this.playerController.setActive(this._isOpen),this.hass&&this.playerController.updateHass(this.hass),this._maybeShowPendingNowPlaying(),this._turnOnOffPlayers(),this.requestUpdate())}_syncNeighborArtSize(){this.playerController?.setNeighborArtSize(this._isDesktop?A:0)}_turnOnOffPlayers(){let e=[...new Set([this.config.entity,...this.config.accounts.map(i=>i.entity)].filter(Boolean))].filter(i=>this.hass.states[i]?.state==="off");e.length&&this.hass.callService("media_player","turn_on",{entity_id:e}).catch(i=>console.warn("[SpotifyBrowser] Failed to turn on player(s):",e,i))}_playerAttributes(){return this.hass?.states[this.config?.entity]?.attributes||{}}async _scanDevices(t={}){if(this.deviceManager){this._devices=await this.deviceManager.fetchMergedDevices(this.api,this._playerAttributes(),t);let e=await this.deviceManager.getSettings();this._showRevealButton=!!(e.hide_connect_devices&&e.see_all_devices)}else{let e=await this.api.fetchSpotifyPlus("get_spotify_connect_devices",{refresh:!!t.refresh});this._devices=it(e).map(st)}return this.requestUpdate(),this._devices}async _openDevicePicker(t={}){this._deviceManagerVisible=!1,this._devicePopupVisible=!0,t.refresh&&this._toast("Scanning for devices...");try{await this._scanDevices(t)}catch(e){console.error("[App] Failed to load devices for picker",e),this._toast("Failed to scan devices.")}}async _handleDeviceResolution(){if(this.deviceManager){let e=(await this.deviceManager.getDevices()).find(i=>i.is_default);if(e)return Y("Using Default Device from Manager:",e.name),e}return new Promise(t=>{if(this.deviceManager){let e=this.deviceManager.recentLiveDevices(this.api);this.deviceManager.getMergedDevices(e,this._playerAttributes()).then(i=>{this._devices=i,this.requestUpdate()})}this._deviceManagerVisible=!1,this._devicePopupVisible=!0,this._pendingDeviceResolution=t,this._toast("Scanning for devices..."),this._scanDevices({refresh:!0}).catch(e=>{console.error("[App] Device scan failed",e)})})}_handleDeviceSelected(t){let e=t.detail;if(this._devicePopupVisible=!1,this._deviceManagerVisible=!1,this._pendingDeviceResolution){let i=this._pendingDeviceResolution;this._pendingDeviceResolution=null,i(e),this._toast(`Connecting to ${e.name}...`);return}this._transferTo(e,{evenIfActive:!0})}_releasePendingDevicePick(){let t=this._pendingDeviceResolution;t&&(this._pendingDeviceResolution=null,t(null))}_isActiveDevice(t){return!!t.isActive||t.name===this.playerController?.state?.activeDevice}async _transferTo(t,{evenIfActive:e=!1}={}){if(!t||!this.api)return;let i=this.api.hasPendingPlay();if(!e&&!i&&this._isActiveDevice(t))return;this._toast(i?`Starting playback on ${t.name}...`:`Transferring playback to ${t.name}`),this.playerController?.beginTransferHold();let s=await this.api.transferPlayback(t);s&&!s.success&&!s.reported&&this._toast(`Transfer to ${t.name} failed`)}async _handleMenuItemClick(t){if(this._menuVisible=!1,this.api||this._initApi(),!!this.api)switch(t.detail){case"menu-device":this._openDevicePicker({refresh:!0});break;case"menu-accounts":this._accountSheetVisible=!0;break;case"menu-library":this.router.navigateTo("library");break;case"menu-refresh":this._refreshCurrentPage();break}}_refreshCurrentPage(){this._toast("Refreshing...");let t=Date.now();this.api?.clearReadCache();let e=this.router?.currentPageId,i=this.router?.pageCache.get(e);if(e==="home"){if(i?.fetchSectionData)for(let s of this.config.home?.sort||[])s!=="pinned"&&i.fetchSectionData(s,{replace:!0})}else i?.refresh&&(this.router.isEditing(e)||i.refresh(e==="library"?!0:void 0));this._refreshAfterReturn(t)}switchAccount(t){!t||t===this.config.entity||(this.config={...this.config,entity:t},this.pinnedManager&&(this.pinnedManager.updateConfig(this.config),this.pinnedManager.setAccount(t)),this.api&&this.api.destroy(),this.api=null,this.deviceManager&&this.deviceManager.clearVolumeCapabilities(),this.playerController&&this.playerController.destroy(),this.playerController=null,this._initApi(),this.router&&(this.router.updateDependencies({api:this.api,config:this.config}),this.router.clearCache(),this.router.navigateTo("home")),Ft.clearAll(),this._handlePinnedChanged())}_handleAccountSelected(t){this.switchAccount(t.detail.entity),this._accountSheetVisible=!1}_resolveAvatar(){return(this.config?.accounts||[]).find(i=>i.entity===this.config?.entity)?.image||this._currentProfileImg||""}_handleAvatarClick(){this.config.accounts.length>1&&(this._accountSheetVisible=!0)}async _loadProfileImage(){let t=this.config?.entity;if(!(!this.api||!t||this._profileImgFor===t)){this._profileImgFor=t,this._currentProfileImg="";try{let e=await this.api.getCurrentUserProfile(),i=k(e?.images,A);i&&this.config?.entity===t&&(this._currentProfileImg=i)}catch{}}}_handleMenuAction(t){let e=t.detail,i=this._menuTrack,s=this._menuContext,n=this._menuOnAction;if(this._ctxMenuVisible=!1,n){n(e);return}switch(e){case"tm-queue":this.api.addToQueue(i.uri);break;case"tm-artist":this._nowPlayingVisible=!1,this._mobileQueueVisible=!1,this._navigateToTrackArtist(i);break;case"tm-add-playlist":this._playlistPickerTrack=i,this._playlistPickerVisible=!0;break;case"tm-remove-from-playlist":this._removeTrackFromPlaylist(i,s);break;case"tm-goto-queue":this._isDesktop?this._queueVisible=!0:this._openMobileQueue();break;case"tm-goto-context":{let a=(s?.sourceUri||"").split(":"),o=a[a.length-2],l=a[a.length-1];(o==="playlist"||o==="album")&&l&&(this._nowPlayingVisible=!1,this._mobileQueueVisible=!1,this.router.navigateTo(`${o}:${l}`));break}}}async _removeTrackFromPlaylist(t,e){let i=e?.playlistId;if(!i||!t?.uri||!this.api)return;let s=async()=>{(await this.api.removePlaylistItems(i,[t.uri],e?.snapshotId)).success?(this._toast(`Removed "${t.name}" from playlist`),this._handlePlaylistChanged({detail:{playlistId:i,action:"items"}})):this._toast("Couldn't remove track from playlist")};if((e.uriCount||1)>1){this._alert({title:"Remove all copies?",message:`"${t.name}" appears ${e.uriCount} times in this playlist. Spotify removes every copy at once.`,onConfirm:s,confirmText:"Remove All"});return}s()}async _handlePlaylistChanged(t){let{playlistId:e,action:i,patch:s}=t.detail||{};if(!e)return;let n=this.router?.pageCache.get("library");if(i==="follow"||i==="unfollow"){n?.playlistChanged?.(t.detail);return}let a=`playlist:${e}`;if(Ft.invalidate(a),i==="delete"){this.router?.currentPageId===a&&(this.router.history.length>0?this.router.goBack():this.router.resetToHome()),this.router?.dropPage(a);try{await this.pinnedManager?.remove(e),this._handlePinnedChanged()}catch{}}else{let o=this.router?.pageCache.get(a);o?.refresh&&o.refresh(s||null)}n?.playlistChanged?.(t.detail),(i==="create"||i==="delete")&&this._refreshHomePinned()}_handleOpenPlaylistDialog(t){this._playlistDialogProps=t.detail||{mode:"create"},this._playlistDialogVisible=!0}_handlePlaylistCreated(t){let e=t.detail?.playlist;this._playlistDialogVisible=!1,e?.id&&(this._handlePlaylistChanged({detail:{playlistId:e.id,action:"create"}}),this.router?.navigateTo(`playlist:${e.id}`,{title:e.name}))}async _navigateToTrackArtist(t){let e=t?.artists?.[0]?.name||t?.artist?.split(",")[0]?.trim();if(!e){this._toast("Artist not found");return}try{let i=await this.api.findArtist(e);if(i?.id){this.router.navigateTo(`artist:${i.id}`,{title:i.name});return}}catch{}this.router.navigateTo("search",{query:e})}_handleOpenTrackMenu(t){let e=t.detail||{};w("light"),this._menuTrack=e,this._menuContext=e.context||null,this._menuOnAction=null,this._ctxMenuHeader={image:e.image,name:e.name,subtitle:[e.artist,e.album].filter(Boolean).join(" \u2022 ")},this._ctxMenuItems=this._composeTrackMenuItems(e.context),this._ctxMenuAnchor=e.anchor||null,this._ctxMenuVisible=!0}_composeTrackMenuItems(t){let e=[{id:"tm-queue",label:"Add to Queue",icon:"queue"},{id:"tm-add-playlist",label:"Add to Playlist",icon:"playlist-add"},{id:"tm-artist",label:"Go to Artist",icon:"artist"}];if(t?.surface==="playlist"&&t.canEditItems&&e.push({id:"tm-remove-from-playlist",label:"Remove from this Playlist",icon:"minus-circle",danger:!0}),t?.surface==="nowplaying"&&e.push({id:"tm-goto-queue",label:"Go to Queue",icon:"queue-list"}),t?.surface==="nowplaying"||t?.surface==="queue"){let i=t.sourceUri||"";i.includes(":playlist:")?e.push({id:"tm-goto-context",label:"Go to Playlist",icon:"playlist"}):i.includes(":album:")&&e.push({id:"tm-goto-context",label:"Go to Album",icon:"album"})}return e}_handleOpenContextMenu(t){let{header:e,items:i,onAction:s,anchor:n}=t.detail||{};!e||!i||!i.length||(w("light"),this._menuTrack=null,this._menuContext=null,this._menuOnAction=s||null,this._ctxMenuHeader={image:e.image,name:e.name,subtitle:e.subtitle||e.artist,icon:e.icon},this._ctxMenuItems=i,this._ctxMenuAnchor=n||null,this._ctxMenuVisible=!0)}_syncEditSessionOnScreen(){let t=!!this.router?.isEditing();t&&!this._editSessionOnScreen&&(this._menuVisible=!1),this._editSessionOnScreen=t}_popupsEl(){return this.shadowRoot?.getElementById("popups")||null}_toast(t,e){let i=this._popupsEl();return i?(i.showToast(t,e),!0):!1}_alert({title:t,message:e,onConfirm:i,confirmText:s,cancelText:n,size:a}={}){let o=this._popupsEl();return o?(o.showAlert(t,e,i,s,n,a),!0):!1}_handleShowToast(t){this._toast(t.detail.message,t.detail.duration)}_handleShowAlert(t){this._alert(t.detail)}_handlePinnedChanged(){this.pinnedManager&&(this.pinnedManager.getItems().then(t=>{this._pinnedItems=t}),this._refreshHomePinned())}_refreshHomePinned(){let t=this.router?.pageCache.get("home");t?.fetchSectionData&&t.pinned&&t.fetchSectionData("pinned")}_handleOpenReorder(){this.pinnedManager&&this.pinnedManager.getItems().then(t=>{this._pinnedItems=t,this._reorderVisible=!0,this.requestUpdate()})}_handleReorderSave(t){let e=t.detail;if(!this.pinnedManager)return;Array.isArray(e)&&typeof e[0]=="object"&&(this._pinnedItems=e,this.requestUpdate());let i=this.pinnedManager.reorder(e);this._refreshHomePinned(),i.then(()=>{this._refreshHomePinned()}).catch(s=>{console.error("Reorder failed",s)})}async _handleAddCustomUri(t){let e=t.detail;if(!this.pinnedManager||!this.api)return;this._toast("Fetching item details...");let i=await this.pinnedManager.addByUri(this.api,e);if(i.success){this._toast("Item pinned successfully");let s=us(i);s&&this._toast(s),this.pinnedManager.getItems().then(n=>{this._pinnedItems=n}),this._refreshHomePinned()}else console.error("Failed to add custom URI:",i.error),this._alert({title:"Failed to add item",message:i.error||"Unknown error (Check logs)",cancelText:null})}async _handleResetPinnedItems(){if(!this.pinnedManager)return;this._toast("Resetting pinned items...");let t=await this.pinnedManager.reset();t.success?(this._toast("Pinned items reset to default."),this.pinnedManager.getItems().then(e=>{this._pinnedItems=e}),this._refreshHomePinned()):(console.error("Reset failed",t.error),this._toast("Reset failed: "+t.error))}async _handleRefreshDevices(){this._openDevicePicker({refresh:!0})}async _handleToggleHiddenDevices(t){this._openDevicePicker({showHidden:t.detail.visible})}_handleReorderDelete(t){let e=t.detail;if(this.pinnedManager){this._pinnedItems=(this._pinnedItems||[]).filter(s=>s.id!==e);let i=this.pinnedManager.remove(e);this._refreshHomePinned(),i.then(s=>{s.success?this._refreshHomePinned():this._toast("Failed to remove item: "+(s.error||"Unknown"))}).catch(s=>{console.error("Delete failed",s)})}}_handleNavigate(t){this.router&&this.router.navigateTo(t.detail.pageId,t.detail.data)}_handleNavTabClick(t){this.router&&this._currentPageId!==t&&(t==="home"?this.router.resetToHome():this.router.navigateTo(t))}_openMobileQueue(){this._mobileQueueVisible=!0,this.playerController?.refreshQueue(),this.playerController?.refreshRecent()}async _openConnectPanel(){this._connectPanelVisible=!0,this._connectLoading=!(this._devices&&this._devices.length);try{await this._scanDevices({refresh:!0})}catch(t){console.error("[App] Connect panel device scan failed",t)}finally{this._connectLoading=!1}}_closeAllPopups(){this._searchVisible=!1,this._menuVisible=!1,this._devicePopupVisible=!1,this._ctxMenuVisible=!1,this._ctxMenuHeader=null,this._ctxMenuItems=null,this._ctxMenuAnchor=null,this._menuTrack=null,this._menuContext=null,this._menuOnAction=null,this._playlistPickerVisible=!1,this._playlistPickerTrack=null,this._playlistDialogVisible=!1,this._playlistDialogProps=null,this._accountSheetVisible=!1,this._reorderVisible=!1,this._deviceManagerVisible=!1,this._nowPlayingVisible=!1,this._connectPanelVisible=!1,this._connectLoading=!1,this._mobileQueueVisible=!1,this._pendingNowPlaying=!1,clearTimeout(this._pendingNowPlayingTimer),this._queueVisible=!!(this._isDesktop&&this.config?.queue?.open_on_desktop),this._releasePendingDevicePick()}_animateClose(){if(this._inline)return;if(this._isDesktop){this._isOpen=!1;return}let t=this.shadowRoot.querySelector(".browser-wrapper"),e=this.shadowRoot.querySelector(".backdrop");if(!t){this._isOpen=!1;return}he(t,e,{transition:"transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)",settleMs:420,onSettled:()=>{this._isOpen=!1}})}_handleAppBackgrounded(){this._isDesktop||this._inline||!this._isOpen||(this._isOpen=!1)}_startIdleWatch(){this._stopIdleWatch(),this._idleCheckTimer=setInterval(()=>this._checkIdleClose(),5e3)}_stopIdleWatch(){this._idleCheckTimer&&(clearInterval(this._idleCheckTimer),this._idleCheckTimer=null)}_checkIdleClose(){let t=this.config?.browser?.auto_close;return!this._isOpen||!t?.enabled||!(t.timeout>0)||(Date.now()-this._lastActivityTime)/1e3<t.timeout?!1:this._inline?(this._lastActivityTime=Date.now(),this._closeAllPopups(),this.config.browser.home_on_exit.enabled!==!1&&this.router?.resetToHome(),!1):(document.hidden?this._isOpen=!1:this._animateClose(),!0)}_handleAppForegrounded(){this._isOpen&&(this._checkIdleClose()||setTimeout(()=>this._refreshAfterReturn(),0))}async _refreshAfterReturn(t=Date.now()){this.api&&(await this.api.scanWhenReady(),this.playerController?.refreshQueue({since:t}),this.playerController?.refreshRecent({since:t}),this.router?.pageCache.get("home")?.refreshSections?.({since:t}))}};customElements.define("spotifyx-browser-app",Es);var ge={title:"Spotify Browser",label:"launch",icon:"mdi:spotify",color:"#1DB954"},Sn="(min-width: 769px)",$n="calc(100dvh - var(--header-height, 56px) - env(safe-area-inset-top, 0px))",eo=200,io=2e3,kt=null;function so(r){let t=String(r||"").trim();return t?/^(#|rgb|hsl|var\()/i.test(t)?t:`var(--${t}-color, ${t})`:ge.color}var Ms=class extends HTMLElement{constructor(){super(),this.attachShadow({mode:"open"})}setConfig(t){this._config=t||{};let e=this._config.card&&typeof this._config.card=="object"?this._config.card:{};this._card={title:e.title!=null?String(e.title):ge.title,label:e.label!=null?String(e.label):ge.label,icon:e.icon||ge.icon,color:so(e.color)},this._inlineMode=String(e.mode||"").toLowerCase()==="inline",this._inlineHeight=e.height!=null&&e.height!==""?String(e.height):$n,this._watchWidth(),this.isConnected&&this._render(),kt?.cardConfigured()}set hass(t){this._hass=t,this.isConnected&&kt?.cardHass(this,t)}get hass(){return this._hass}getCardSize(){return this._showsInline()?10:1}getGridOptions(){return this._showsInline()?{rows:8,columns:"full",min_rows:6,min_columns:9}:{rows:1,columns:6,min_rows:1,min_columns:3}}connectedCallback(){this._watchWidth(),this._render()}_watchWidth(){!this._inlineMode||!this.isConnected||(this._wideQuery||(this._wideQuery=window.matchMedia(Sn),this._onWideChange=()=>{this.isConnected&&this._render()}),this._wideQuery.addEventListener("change",this._onWideChange))}disconnectedCallback(){this._wideQuery?.removeEventListener("change",this._onWideChange),kt?.cardDisconnected(this),kt?.inlineCardGone(this)}_showsInline(){return!!this._inlineMode&&window.matchMedia(Sn).matches}get inlineSlot(){return this._showsInline()?this.shadowRoot.querySelector(".inline-slot"):null}_render(){this._showsInline()?this._renderInline():(kt?.inlineCardGone(this),this._renderTile())}_renderInline(){let t=this.shadowRoot.querySelector("ha-card.inline");t||(this.shadowRoot.innerHTML=`
                <style>
                    :host { display: block; }
                    ha-card.inline {
                        overflow: hidden;
                        background: #121212;
                        border: none;
                    }
                    .inline-slot { width: 100%; height: 100%; border-radius: inherit; }
                </style>
                <ha-card class="inline"><div class="inline-slot"></div></ha-card>
            `,t=this.shadowRoot.querySelector("ha-card.inline")),this.style.height=/%\s*$/.test(this._inlineHeight)?"100%":"",t.style.height=$n,t.style.height=this._inlineHeight,kt?.inlineCardReady(this)}_renderTile(){this._inlineMode&&(this.style.height="");let{title:t,label:e,icon:i,color:s}=this._card||ge;this.shadowRoot.innerHTML=`
            <style>
                :host { display: block; height: 100%; }
                ha-card {
                    height: 100%;
                    --tile-color: ${s};
                }
                .tile {
                    display: flex;
                    align-items: center;
                    gap: 12px;
                    height: 100%;
                    box-sizing: border-box;
                    padding: 10px;
                    cursor: pointer;
                    border-radius: var(--ha-card-border-radius, 12px);
                    outline: none;
                    -webkit-tap-highlight-color: transparent;
                }
                .tile:hover,
                .tile:focus-visible {
                    background: color-mix(in srgb, var(--primary-text-color, #212121) 6%, transparent);
                }
                .tile:active {
                    background: color-mix(in srgb, var(--primary-text-color, #212121) 12%, transparent);
                }
                .badge {
                    flex: 0 0 auto;
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--tile-color);
                    background: color-mix(in srgb, var(--tile-color) 20%, transparent);
                }
                .badge ha-icon {
                    --mdc-icon-size: 24px;
                    width: 24px;
                    height: 24px;
                }
                .text {
                    min-width: 0;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                }
                .primary,
                .secondary {
                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;
                }
                .primary {
                    color: var(--primary-text-color, #212121);
                    font-size: 14px;
                    font-weight: 500;
                    line-height: 20px;
                }
                .secondary {
                    color: var(--secondary-text-color, #727272);
                    font-size: 12px;
                    font-weight: 400;
                    line-height: 16px;
                }
            </style>
            <ha-card>
                <div class="tile" role="button" tabindex="0">
                    <div class="badge"><ha-icon></ha-icon></div>
                    <div class="text">
                        <span class="primary"></span>
                        <span class="secondary"></span>
                    </div>
                </div>
            </ha-card>
        `,this.shadowRoot.querySelector("ha-icon").setAttribute("icon",i),this.shadowRoot.querySelector(".primary").textContent=t,this.shadowRoot.querySelector(".secondary").textContent=e;let n=this.shadowRoot.querySelector(".tile"),a=()=>window.dispatchEvent(new CustomEvent("spotifyx-browser-open"));n.addEventListener("click",a),n.addEventListener("keydown",o=>{(o.key==="Enter"||o.key===" ")&&(o.preventDefault(),a())})}};customElements.get("spotifyx-browser-card")||customElements.define("spotifyx-browser-card",Ms);var Ls=class{constructor(){this.app=null,this.config=null,this.initialized=!1,this.hass=null,this._forwardingCards=new Set,this._pollTimer=null,this._inlineCards=new Set,this._inlineOwner=null,this._appInline=!1,this._searched=!1,this._recheckQueued=!1,this._lastTried=null,this._boundCheckHash=this._checkHash.bind(this),this.init()}async init(){for(;!document.querySelector("home-assistant")?.hass;)await new Promise(i=>setTimeout(i,500));let t=document.querySelector("home-assistant");this.hass=t.hass;let e=await this._findLovelaceConfig();if(this._searched=!0,!e){console.warn("[SpotifyBrowser] No 'spotify_browser:' config found in dashboard YAML.");return}this._setup(e)}_setup(t){if(this.app)return;this._lastTried=t;let e=document.querySelector("home-assistant");e&&e.hass&&(this.hass=e.hass);try{this.config=be.parse(t),this.app=document.createElement("spotifyx-browser-app"),this.app.config=this.config,this.app.hass=this.hass,document.body.appendChild(this.app),this.initialized=!0,this._syncInline(),this._checkHash()}catch(i){console.error("[SpotifyBrowser] Init Failed:",i);return}this._updatePoll(),window.addEventListener("spotifyx-browser-open",()=>this._open()),window.addEventListener("spotifyx-browser-open-now-playing",()=>this._open(!0)),window.addEventListener("hashchange",this._boundCheckHash),window.addEventListener("location-changed",this._boundCheckHash)}cardHass(t,e){this._forwardingCards.add(t),this._updatePoll(),this._setHass(e)}cardDisconnected(t){this._forwardingCards.delete(t)&&this._updatePoll()}inlineCardReady(t){this._inlineCards.add(t),this._syncInline()}inlineCardGone(t){this._inlineCards.delete(t)&&queueMicrotask(()=>this._syncInline())}_syncInline(){if(!this.app)return;let t=e=>e&&this._inlineCards.has(e)&&e.isConnected&&e.inlineSlot;t(this._inlineOwner)||(this._inlineOwner=[...this._inlineCards].find(t)||null),!(!this._inlineOwner&&!this._appInline)&&(this._appInline=!!this._inlineOwner,this.app.setInline(this._inlineOwner?this._inlineOwner.inlineSlot:null))}cardConfigured(){!this._searched||this.app||this._recheckQueued||(this._recheckQueued=!0,queueMicrotask(()=>{if(this._recheckQueued=!1,this.app)return;let t=null;try{let e=this._currentLovelace();t=e?this._configFrom(e):null}catch(e){console.error("[SpotifyBrowser] Config lookup failed:",e);return}t&&t!==this._lastTried&&this._setup(t)}))}_setHass(t){!t||t===this.hass||(this.hass=t,this.app&&(this.app.hass=t))}_pullHass(){let t=document.querySelector("home-assistant");t&&t.hass&&this._setHass(t.hass)}_updatePoll(){let t=this.initialized?this._forwardingCards.size===0?eo:io:0;t!==this._pollPeriod&&(this._pollTimer&&clearInterval(this._pollTimer),this._pollTimer=t?setInterval(()=>this._pullHass(),t):null,this._pollPeriod=t)}_checkHash(){if(!this.initialized||!this.config)return;let t=window.location.hash;if(!t)return;let e="-now-playing",i=t.endsWith(e),s=i?t.slice(0,-e.length):t,n=s.includes(this.config.browser.hash),o=this.config.accounts.find(l=>l.hash===s);(n||o)&&(history.replaceState(null,null,window.location.pathname+window.location.search),o&&this.app&&o.entity!==this.app.config.entity&&this.app.switchAccount(o.entity),this._open(i))}_open(t=!1){!this.initialized||!this.app||(this._pollTimer&&this._pullHass(),this.app.open(t?{nowPlaying:!0}:void 0))}_currentLovelace(){return document.querySelector("home-assistant")?.shadowRoot.querySelector("home-assistant-main")?.shadowRoot.querySelector("ha-panel-lovelace")?.lovelace}async _findLovelaceConfig(){let t=null;for(;!t;)t=this._currentLovelace(),t||await new Promise(e=>setTimeout(e,200));return this._configFrom(t)}_configFrom(t){return t.config.spotify_browser?t.config.spotify_browser:this._findCard(t.config.views)||null}_findCard(t){if(Array.isArray(t)){for(let e of t){let i=this._findCard(e);if(i)return i}return null}if(t&&typeof t=="object"){if(t.type==="custom:spotifyx-browser-card")return t;for(let e of["views","sections","cards","card"])if(t[e]){let i=this._findCard(t[e]);if(i)return i}}return null}};kt=new Ls;})();
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2022 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
/**
 * @license
 * Copyright 2020 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
// On-device test hook, appended to a test build (never to the released bundle).
// Build:  npx esbuild index.js --bundle --minify --outfile=x.min.js
//         sed "s/spotify-/spotifyx-/g" x.min.js > x.js   (so it can sit beside the HACS install)
//         sed "s/light/after/" tools/smoke/device-hook.js >> x.js
// Use:    <dashboard url>?sbt=<pageId>[&sbpop=<flag|devices|trackmenu|picker>]  opens a page / popup
//         &sbtheme=dark|light|auto overrides appearance.theme for the visit
//         <dashboard url>?sbt=dump&sbpages=library,search~abc,playlist:<id>,...
//         walks the app and posts a hash of every computed colour per component as the
//         persistent notification sbtest_<label>; two builds that look the same post the
//         same hashes. &sbc=<component tag> lists that component element by element.
;(() => {
  // Test-build hook (not in the released bundle). ?sbt=<pageId> opens a page,
  // &sbpop=<flag|devices|trackmenu> opens a popup, ?sbt=dump walks the app and
  // posts a per-component hash of every computed colour as a persistent
  // notification (id sbtest_<label>); &sbc=<tag> lists that component's values.
  const q = new URLSearchParams(location.search); const t = q.get('sbt'); if (!t) return;
  const LABEL = 'light';
  const P = ['color','background-color','background-image','border-top-color','border-right-color','border-bottom-color','border-left-color','outline-color','box-shadow','text-shadow','fill','stroke','caret-color','text-decoration-color','-webkit-text-fill-color','backdrop-filter','filter'];
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  const deep = (root, sel) => { for (const el of root.querySelectorAll('*')) { if (el.matches(sel)) return el; if (el.shadowRoot) { const r = deep(el.shadowRoot, sel); if (r) return r; } } return null; };
  let _app = null; const app = () => (_app && _app.isConnected) ? _app : (_app = document.querySelector('spotifyx-browser-app') || deep(document, 'spotifyx-browser-app'));
  const acc = {};
  const snap = () => {
    const read = (el, pseudo, comp, key) => { const cs = getComputedStyle(el, pseudo); if (pseudo && pseudo !== '::placeholder' && cs.content === 'none') return; const v = P.map(p => cs.getPropertyValue(p)).join('|').replace(/url\([^)]*\)/g, 'url()'); ((acc[comp] ||= {})[key] ||= new Set()).add(v); };
    const walk = (root, comp) => { for (const el of root.children) { if (el.tagName === 'STYLE' || el.tagName === 'SCRIPT') continue;
      const cls = typeof el.className === 'string' && el.className.trim() ? '.' + el.className.trim().split(/\s+/).sort().join('.') : '';
      const par = el.parentElement ? el.parentElement.tagName.toLowerCase() + (typeof el.parentElement.className === 'string' ? '.' + el.parentElement.className.trim().split(/\s+/).sort().join('.') : '') : '';
      const key = par + '>' + el.tagName.toLowerCase() + cls;
      read(el, null, comp, key); read(el, '::before', comp, key + '::before'); read(el, '::after', comp, key + '::after');
      if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') read(el, '::placeholder', comp, key + '::placeholder');
      if (el.shadowRoot) walk(el.shadowRoot, el.tagName.toLowerCase()); walk(el, comp); } };
    const a = app(); if (a) { read(a, null, 'host', 'app'); walk(a.shadowRoot, 'app'); }
  };
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const pop = async (name) => { const a = app();
    if (name === 'devices') a._openDevicePicker({ refresh: true });
    else if (name === 'trackmenu') { const b = deep(a.shadowRoot, '.track-action-btn[data-action="menu"]'); if (b) b.click(); }
    else if (name === 'picker') { a._playlistPickerTrack = { id: '11dFghVXANMlKmJXsNCbNl', uri: 'spotify:track:11dFghVXANMlKmJXsNCbNl', name: 'Test' }; a._playlistPickerVisible = true; }
    else a[name] = true; };
  const unpop = async (name) => { const a = app(); a._closeAllPopups?.(); if (name.startsWith('_')) a[name] = false; await sleep(500); };
  (async () => {
    for (let i = 0; i < 100 && !(app() && app().router); i++) await sleep(300);
    await sleep(4000);
    const a = app(); if (!a) return;
    const th = q.get('sbtheme'); if (th) { a.config.appearance.theme = th; a._applyTheme(true); }
    const nav = (id, data) => a.router.navigateTo(id, data ?? null);
    if (t !== 'dump') { const [id, arg] = t.split('~'); if (id !== 'home') { await nav(id, arg ? { query: arg } : null); } const p = q.get('sbpop'); if (p) { await sleep(3500); await pop(p); } return; }
    const pages = (q.get('sbpages') || '').split(',').filter(Boolean);
    const log = [];
    snap(); log.push('home');
    for (const pg of pages) { const [id, arg] = pg.split('~'); try { await nav(id, arg ? { query: arg } : null); await sleep(4500); snap(); log.push(id); if (id.startsWith('playlist:')) { await pop('trackmenu'); await sleep(1200); snap(); await unpop('x'); log.push('trackmenu'); } } catch (e) { log.push('ERR ' + id + ' ' + e.message); } }
    for (const p of ['devices', '_deviceManagerVisible', '_reorderVisible', '_accountSheetVisible', '_queueVisible', '_menuVisible', 'picker']) { try { await pop(p); await sleep(1800); snap(); await unpop(p); log.push(p); } catch (e) { log.push('ERR ' + p + ' ' + e.message); } }
    const only = q.get('sbc'); let msg;
    if (only) msg = Object.entries(acc[only] || {}).map(([k, s]) => k + ' = ' + [...s].sort().map(hash).join(',')).sort().join('\n');
    else msg = Object.entries(acc).map(([c, m]) => c + ' ' + Object.keys(m).length + ' ' + hash(Object.entries(m).map(([k, s]) => k + '=' + [...s].sort().join('~')).sort().join('\n'))).sort().join('\n');
    const undef = []; const cs = getComputedStyle(a); for (const n of ['--spf-brand','--spf-bg','--spf-text-main','--spf-ink-rgb','--spf-on-brand','--spf-scrim-rgb']) if (!cs.getPropertyValue(n).trim()) undef.push(n);
    msg = 'label=' + LABEL + ' theme=' + a.getAttribute('theme') + ' haDark=' + a.hass?.themes?.darkMode + ' ' + innerWidth + 'x' + innerHeight + ' dpr=' + devicePixelRatio + ' walked=' + log.join(',') + ' undefinedAtRoot=' + undef.join(',') + '\n' + msg;
    const ha = document.querySelector('home-assistant');
    await ha.hass.callService('persistent_notification', 'create', { notification_id: 'sbtest_' + LABEL + (only ? '_' + only : ''), title: 'sbtest ' + LABEL, message: '```\n' + msg + '\n```' });
    const d = document.createElement('div'); d.textContent = 'sbtest ' + LABEL + ' done'; d.style.cssText = 'position:fixed;top:0;left:0;z-index:999999;background:#0a0;color:#fff;font:20px sans-serif;padding:6px 12px'; document.body.appendChild(d);
  })();
})();
