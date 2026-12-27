/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as d,html as p,css as h}from"../../../lit.js";import{tokens as b,trimLine as g}from"../../../components/theme.js";import*as n from"../../../service/session.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-icon.js";import"../../../components/effwerk-confirm.js";import"../../../components/effwerk-scroll.js";import"../../../components/effwerk-tabs.js";import{T as a,subscribe as m,unsubscribe as w}from"../../../utils/i18n.js";import{stateChanged as k}from"../../../utils/state.js";const O=h`
  effwerk-page:has(> panel-bar) {
    --effwerk-page-scroll-top: 49px;
  }
`,l=c=>c.stopPropagation();class v extends d{static properties={sections:{attribute:!1},current:{type:String}};static styles=[b,h`
      :host {
        display: block;
        margin-bottom: 15px;
      }
      /* 下面多一排页签时：页签到内容只隔面板内容区的 15（工具条自己的 15 不再叠上去，用户定 2026-12-25：30 显得太空） */
      :host([has-tabs]) {
        margin-bottom: 0;
      }

      /* 一排不换行，放不下就横滚（见文件头）。contain: inline-size：这一排不许反过来把面板撑宽。
         **两边都满出面板内容区的 15、再用视口的左右内边距收回来**：没滚时第一件、最后一件照旧离面板边 15，
         滚起来一路滑到面板边上，不在内边距那条线上被切开。
         右端和面板竖向滚动条的位置重合：竖条由外面的面板从这一排下面开始画（见 panelBarPage），不在这里让 */
      .strip {
        contain: inline-size;
        margin-inline: -15px;
      }
      .strip::part(viewport) {
        padding-inline: 15px;
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        width: max-content;
      }
      /* 滚起来又有浮层开着：视口往下多撑 320 装下浮层（布局高度不变），撑出来的那块不收指针 */
      .strip.is-scrollable.is-reaching::part(viewport) {
        padding-bottom: 320px;
        margin-bottom: -320px;
        pointer-events: none;
      }
      .row > * {
        pointer-events: auto;
      }

      /* 合在一起的分区的页签：在工具条下面，间距同面板内容区的 15 */
      effwerk-tabs {
        margin-top: 15px;
      }

      effwerk-select {
        --effwerk-select-height: 34px;
        --effwerk-select-font-size: 14px;
      }

      /* 退出不收缩、文字不换行（英文 Sign out、德语 Abmelden 一样是一行）：放不下时整排横滚（外面的 effwerk-scroll） */
      effwerk-confirm {
        flex: none;
      }

      button {
        white-space: nowrap;
        display: flex;
        align-items: center;
        gap: 5px;
        box-sizing: border-box;
        height: 34px;
        padding: 0 10px 0 6px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
        cursor: pointer;
      }

      /* 本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine） */
      button > span {
        ${g}
      }

      /* 退出在飞：按钮灰掉（同 effwerk-button 的禁用） */
      button:disabled {
        opacity: 0.45;
        cursor: default;
      }

      @media (hover: hover) and (pointer: fine) {
        button:hover:not(:disabled) {
          filter: brightness(0.97);
        }
      }

      effwerk-icon {
        color: var(--effwerk-icon);
      }
    `];#t=new Set;#s=null;#r=null;#o=!1;#n=!1;#a=!1;get#i(){return this.#a}set#i(e){const s=this.#a;this.#a=e,k(this,"#leaving",s,e)}constructor(){super(),this.sections=[],this.current="",this.addEventListener("effwerk-open",this.#l),this.addEventListener("effwerk-close",this.#c),this.addEventListener("pointerenter",e=>{e.pointerType!=="touch"&&(this.#o=!0,this.#e())}),this.addEventListener("pointerleave",()=>{this.#o=!1,this.#e()}),this.addEventListener("focusin",()=>{this.#n=!0,this.#e()}),this.addEventListener("focusout",()=>{queueMicrotask(()=>{this.#n=this.matches(":focus-within"),this.#e()})})}#l=e=>{const s=e.composedPath()[0];this.#t.add(s),this.#e(),s?.reposition?.()};#c=e=>{this.#t.delete(e.composedPath()[0]),this.#e()};#u=e=>{this.#l(e),l(e)};#d=e=>{this.#c(e),l(e)};#f(){const e=this.renderRoot?.querySelector(".strip"),s=this.renderRoot?.querySelector(".row");if(!e||!s)return;const i=s.getBoundingClientRect().width>this.clientWidth+.5;e.toggleAttribute("off",!i),e.classList.toggle("is-scrollable",i)}#e(){const e=this.renderRoot?.querySelector(".strip");if(!e)return;for(const i of this.#t)(!i.isConnected||!i.open)&&this.#t.delete(i);const s=!!this.renderRoot.querySelector(".row [open]");e.classList.toggle("is-reaching",this.#o||this.#n||this.#t.size>0||s)}#p(){const e=this.renderRoot?.querySelector(".row");this.#s||!e||(this.#s=new ResizeObserver(()=>this.#f()),this.#s.observe(this),this.#s.observe(e),this.#r=new MutationObserver(()=>this.#e()),this.#r.observe(e,{subtree:!0,attributes:!0,attributeFilter:["open"]}))}firstUpdated(){this.#p()}updated(){this.#f()}#h(e){e.stopPropagation();const s=e.detail.value;s!==this.current&&this.dispatchEvent(new CustomEvent("panel-section",{detail:{key:s},bubbles:!0,composed:!0}))}async#b(){if(this.#i)return;this.#i=!0;const e={done:Promise.resolve()};this.dispatchEvent(new CustomEvent("panel-logout",{detail:e,bubbles:!0,composed:!0}));try{await e.done}finally{this.#i=!1}}connectedCallback(){super.connectedCallback(),m(this),this.hasUpdated&&this.#p()}disconnectedCallback(){super.disconnectedCallback(),w(this),this.#s?.disconnect(),this.#s=null,this.#r?.disconnect(),this.#r=null,this.#t.clear(),this.#o=!1,this.#n=!1}render(){const e=this.sections.filter(t=>!t.parent),s=new Map;for(const t of e)t.group&&s.set(t.group.key,[...s.get(t.group.key)??[],t]);const i=[];for(const t of e){const o=t.group?s.get(t.group.key):null;!o||o.length<2?i.push({value:t.key,label:n.labelOf(t)}):o[0]===t&&i.push({value:o.some(u=>u.key===this.current)?this.current:t.key,label:n.labelOf(t.group)})}const f=e.find(t=>t.key===this.current),r=f?.group?s.get(f.group.key):null;return this.toggleAttribute("has-tabs",!!r&&r.length>1),p`<effwerk-scroll class="strip" axis="x" bars="none" off><div class="row">
      <effwerk-select aria-label=${a("Section")} .options=${i} .value=${this.current} @effwerk-change=${this.#h}></effwerk-select>
      <effwerk-confirm
        placement="cover-end"
        color="green"
        message=${a("Sign out now?")}
        @effwerk-open=${this.#u}
        @effwerk-close=${this.#d}
        @effwerk-cancel=${l}
        @effwerk-confirm=${t=>{l(t),this.#b()}}
      >
        <button slot="anchor" ?disabled=${this.#i}>
          <effwerk-icon name="/icons/logout.svg"></effwerk-icon>
          <span>${this.#i?a("Signing out…"):a("Sign out")}</span>
        </button>
      </effwerk-confirm>
    </div></effwerk-scroll>
    ${r&&r.length>1?p`<effwerk-tabs label=${n.labelOf(r[0].group)} .tabs=${r.map(t=>({key:t.key,label:n.labelOf(t)}))} selected=${this.current} @effwerk-change=${this.#h}></effwerk-tabs>`:""}`}}customElements.get("panel-bar")||customElements.define("panel-bar",v);export{v as PanelBar,O as panelBarPage};
