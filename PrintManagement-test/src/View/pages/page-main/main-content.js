/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as d,html as i,css as u,nothing as c,staticHtml as f,unsafeStatic as b}from"../../lit.js";import{tokens as m,skeleton as p}from"../../components/theme.js";import{stateChanged as s}from"../../utils/state.js";import*as g from"../../service/loader.js";import"../../components/effwerk-button.js";import{T as r,subscribe as k,unsubscribe as w}from"../../utils/i18n.js";class v extends d{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1}};static styles=[m,p,u`
      :host {
        display: block;
      }

      /* 加载新页签的代码期间：旧页签压暗（200ms 之后，快的不闪）；宿主 inert 挡住鼠标和键盘 */
      :host > * {
        transition: opacity 0s;
      }
      :host([loading]) > :not(.skel) {
        opacity: 0.4;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms;
      }

      /* 还没有旧页签：一张卡片的骨架（同 effwerk-table-card：卡片头一排，下面几行） */
      .skel {
        display: flex;
        flex-direction: column;
        gap: 20px;
        padding: 20px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
      }
      .skel .head {
        height: 38px;
        border-radius: var(--effwerk-radius);
      }

      .failed {
        padding: 15px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        color: var(--effwerk-text-muted);
        font-size: 14px;
      }

      .failed effwerk-button {
        margin-top: 15px;
      }
    `];#o=null;get#t(){return this.#o}set#t(t){const e=this.#o;this.#o=t,s(this,"#shown",e,t)}#n=!1;get#s(){return this.#n}set#s(t){const e=this.#n;this.#n=t,s(this,"#failed",e,t)}#l=!1;get#e(){return this.#l}set#e(t){const e=this.#l;this.#l=t,s(this,"#loading",e,t)}#i=null;#h=0;#d=null;#r=null;constructor(){super(),this.route=null,this.tab=null,this.module=null}willUpdate(t){t.has("tab")&&this.tab&&this.tab.entry!==this.#i?.entry&&(this.#h=0,this.#u(this.tab))}async#u(t){this.#i=t,this.#s=!1,this.#e=!0,this.dispatchEvent(new CustomEvent("main-content-loading",{bubbles:!0}));try{await g.load(t.entry,this.#h)}catch{this.#i===t&&(this.#s=!0,this.#a()),this.#c(t);return}this.#i===t&&(this.#a(),this.#r=new AbortController,this.#d={route:this.route,tab:t,module:this.module},this.#t={tab:t,tag:t.tag},this.#c(t))}#a(){this.#r?.abort(),this.#r=null}#c(t){this.#i===t&&(this.#e=!1),this.dispatchEvent(new CustomEvent("main-content-loaded",{bubbles:!0}))}#f(){this.#h+=1,this.#a(),this.#t=null,this.#u(this.tab)}connectedCallback(){super.connectedCallback(),k(this),this.hasUpdated&&this.tab&&!this.#i&&this.#u(this.tab)}disconnectedCallback(){super.disconnectedCallback(),w(this),this.#a(),this.#t=null,this.#i=null,this.#e=!1}layerChanged(t){(this.#t?this.renderRoot.querySelector(this.#t.tag):null)?.dispatchEvent(new CustomEvent("layer-changed",{detail:t}))}updated(t){t.has("#loading")&&(this.toggleAttribute("loading",this.#e),this.inert=this.#e)}render(){if(this.#s)return i`
        <div class="failed" role="alert">
          <div>${r("Loading failed.")}</div>
          <effwerk-button color="outline" @click=${this.#f}>${r("Retry")}</effwerk-button>
        </div>
      `;const t=this.#t;if(!t)return this.#e?i`
        <div class="skel" role="status" aria-label=${r("Loading…")}>
          ${y.map((l,h)=>i`<i class=${h?"bone":"bone head"} aria-hidden="true" style=${"width: "+l+"%"}></i>`)}
        </div>
      `:c;this.tab&&t.tab.entry===this.tab.entry&&(this.#d={route:this.route,tab:this.tab,module:this.module});const{route:e,tab:o,module:n}=this.#d,a=b(t.tag);return f`<${a} .route=${e} .tab=${o} .module=${n} .signal=${this.#r?.signal}></${a}>`}}const y=[46,90,72,84,64,78];customElements.get("main-content")||customElements.define("main-content",v);export{v as MainContent};
