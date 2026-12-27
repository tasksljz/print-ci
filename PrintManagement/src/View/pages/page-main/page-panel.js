/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as u,html as a,css as c,nothing as p,staticHtml as f,unsafeStatic as d}from"../../lit.js";import{tokens as m,skeleton as y}from"../../components/theme.js";import{stateChanged as n}from"../../utils/state.js";import*as g from"../../service/loader.js";import*as i from"../../service/router.js";import*as k from"../../service/session.js";import*as w from"../../service/toast.js";import{panelBarPage as b}from"./page-panel/panel-bar.js";import"../../components/effwerk-page.js";import"../../components/effwerk-button.js";import{T as r,subscribe as x,unsubscribe as v}from"../../utils/i18n.js";class $ extends u{static properties={panels:{attribute:!1},query:{attribute:!1}};static styles=[m,b,y,c`
      :host {
        display: contents;
      }

      /* 分区的代码还在加载：几组「字段名 + 灰框」的骨架（theme.js 的 skeleton，200ms 之后才淡入，认动效开关） */
      .skel {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
      .skel .field {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }
      .skel .box {
        height: 42px;
        border-radius: var(--effwerk-radius);
      }

      .failed {
        color: var(--effwerk-text-muted);
        font-size: 14px;
      }

      .failed effwerk-button {
        margin-top: 15px;
      }
    `];#a=null;get#r(){return this.#a}set#r(e){const t=this.#a;this.#a=e,n(this,"#shown",t,e)}#n=!1;get#e(){return this.#n}set#e(e){const t=this.#n;this.#n=e,n(this,"#failed",t,e)}#o=!1;get#t(){return this.#o}set#t(e){const t=this.#o;this.#o=e,n(this,"#slow",t,e)}#s=null;#l=0;#i=0;#h=null;constructor(){super(),this.panels=[],this.query=new URLSearchParams,this.addEventListener("panel-section",e=>{e.stopPropagation(),i.replace(i.withQuery(null,{...o(this.query),panel:e.detail.key}))}),this.addEventListener("effwerk-close",e=>{e.stopPropagation(),i.closeTo(i.withQuery(null,o(this.query)))})}willUpdate(e){if(!e.has("query")&&!e.has("panels"))return;const t=this.query.get("panel"),s=this.panels.find(h=>h.key===t);if(!s){w.warn(r("This management section does not exist or you have no permission to view it")),i.replace(i.withQuery(null,o(this.query)));return}if(s.parent){i.replace(i.withQuery(null,{panel:s.parent,panelSub:s.key}));return}this.#s?.key!==s.key&&(this.#l=0,this.#u(s))}async#u(e){this.#s=e,this.#e=!1,clearTimeout(this.#i),this.#t||(this.#i=setTimeout(()=>this.#t=!0,q));try{await g.load(e.entry,this.#l)}catch{if(this.#s!==e)return;clearTimeout(this.#i),this.#t=!0,this.#e=!0;return}this.#s===e&&(clearTimeout(this.#i),this.#t=!1,this.#r={key:e.key,tag:e.tag})}#p(){this.#l+=1,this.#r=null,this.#u(this.#s)}connectedCallback(){super.connectedCallback(),x(this)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.#i),v(this)}render(){const e=this.#r;if(e&&!this.#e&&e.key===this.query.get("panel"))return this.#h=this.query,this.#c(e,this.query);if(!this.#e&&!this.#t)return e?this.#c(e,this.#h):p;const t=k.personal().user;return a`
      <effwerk-page open fit width="460" icon="/icons/home_storage_gear.svg" heading=${r("Management panel – @{name}",{name:t.name||t.email})}>
        <panel-bar .sections=${this.panels} current=${this.query.get("panel")??""}></panel-bar>
        ${this.#e?a`<div class="failed" role="alert"><div>${r("Loading failed.")}</div><effwerk-button color="outline" @click=${this.#p}>${r("Retry")}</effwerk-button></div>`:a`<div class="skel" role="status" aria-label=${r("Loading…")}>
              ${T.map(s=>a`<div class="field" aria-hidden="true"><i class="bone" style=${"width: "+s+"%"}></i><i class="bone box"></i></div>`)}
            </div>`}
      </effwerk-page>
    `}#c(e,t){const s=d(e.tag);return f`<${s} .query=${t} .sections=${this.panels}></${s}>`}}const q=300,T=[18,26,14,22];function o(l){const e={};for(const t of l.keys())t.startsWith("panel")&&(e[t]=null);return e}customElements.get("page-panel")||customElements.define("page-panel",$);export{$ as PagePanel,o as panelParams};
