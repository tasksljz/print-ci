/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as d,html as l,css as f,nothing as c,repeat as u}from"../lit.js";import{tokens as b,resetButton as h,registerArialCjk as k,trimLine as g}from"./theme.js";import"./effwerk-scroll.js";import{deepActiveElement as p}from"./utils/focus.js";class y extends d{static properties={tabs:{attribute:!1},selected:{type:String,reflect:!0},label:{type:String}};static styles=[b,h,f`
      /* 条本身：白底卡片。**滚的是里面那个 effwerk-scroll**（项目里所有滚动都走它，
         见 docs/COMPONENTS.md）—— 条高照旧 68 = 内边距 14 × 2 + 页签 38 + 描边 2，
         只是那 14 从「滚动容器的内边距」变成了「内容自己的内边距」，两种算法下
         尾部那 14 都算进可滚动范围（滚到最后右边仍旧留 14）。 */
      :host {
        display: block;
        box-sizing: border-box;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        font-family: var(--effwerk-font);
      }
      /* ⚠ **min-width: max-content 不能少**：横滚时尾部那圈内边距要留得住。
         规则是「只有**直接排布溢出内容的那个盒子**的尾部内边距算进可滚动范围」——
         内容不撑到 max-content 的话，这排东西的盒子只有滚动口那么宽、页签溢出到它外面，
         它的右内边距就没人算了（实测滚到最后右边是 0，应该是 14）。 */
      .strip {
        display: flex;
        gap: 10px;
        padding: 14px;
        min-width: max-content;
      }
      /* 单个页签：38 高，同 effwerk-date-picker 的 pill / 新建按钮，一排看着齐；左右内边距 14。
         flex: none —— 条能横滚了，页签就不该再被压窄（文字会挤成两行）。 */
      .tab {
        flex: none;
        height: 38px;
        padding: 0 14px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-field);
        color: var(--effwerk-text);
        /* 文字居中靠 line-height: 1 的行盒，不按 cap 裁：Windows 上中文坐在 Arial 的基线上，
           按 Arial 的大写字母高度裁出来的行盒居中之后汉字偏上约 1px；字体栈换成 --effwerk-font-centered，
           中文界面在 Windows 上把基线挪到汉字居中的位置（theme.js 的 registerArialCjk）。macOS / iOS 是苹方，line-height: 1 居中同样准（同 effwerk-select 的 .label） */
        font-family: var(--effwerk-font-centered);
        font-size: 15px;
        line-height: 1;
      }
      .tab > span {
        /* 本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine） */
        display: block;
        ${g}
      }
      /* 悬停只在有真悬停的设备上（C18）；写在选中那条前面，选中色压得住它 */
      @media (hover: hover) and (pointer: fine) {
        .tab:hover {
          background: var(--effwerk-fill);
        }
      }
      /* 选中：灰底 + 深一档的描边。规则写在 :hover 后面，
         鼠标停在当前页签上时它保持选中色，不被冲淡（同下拉列表的做法）。 */
      .tab[aria-selected='true'] {
        border-color: var(--effwerk-border-button-strong);
        background: var(--effwerk-fill-button);
      }
      /* 禁用的页签：其他控件那一档 .55（两档的分工见 theme.js 的 lockedBox） */
      .tab:disabled {
        opacity: 0.55;
      }
      /* 禁用的页签悬停不变色；**选中又被禁用的那个排除在外** —— 它要保持选中色（见文件顶上「禁用的页签」） */
      @media (hover: hover) and (pointer: fine) {
        .tab:disabled:not([aria-selected='true']):hover {
          background: var(--effwerk-field);
        }
      }
    `];constructor(){super(),this.tabs=[],this.selected="",this.label=""}connectedCallback(){super.connectedCallback(),k()}#e=null;get#t(){const e=new Set,n=[],t=(this.tabs??[]).filter(s=>{const i=String(s.key);return e.has(i)?(n.push(i),!1):(e.add(i),!0)}),r=n.length?JSON.stringify([...new Set(n)]):"";return r&&r!==this.#r&&console.warn("effwerk-tabs 的 key 重复："+[...new Set(n)].join("、")+"。重复的页签只保留第一个，其余不显示（key 按 String() 比）。",this),this.#r=r,t}#r="";#n(e){return(e.find(t=>String(t.key)===String(this.selected)&&!t.disabled)??e.find(t=>!t.disabled))?.key}willUpdate(e){if(!e.has("tabs"))return;const n=this.renderRoot?.activeElement;this.#e=n?.classList?.contains("tab")?n.dataset.key:null}updated(){const e=this.#e;if(this.#e=null,e==null)return;const n=p();if(n&&n!==document.body)return;const t=[...this.renderRoot.querySelectorAll(".tab")],r=this.#n(this.#t);(t.find(i=>i.dataset.key===e&&!i.disabled)??(r==null?void 0:t.find(i=>i.dataset.key===String(r))))?.focus({preventScroll:!0})}focus(e){this.renderRoot?.querySelector('.tab[tabindex="0"]')?.focus(e)}#i(e){String(e)!==String(this.selected)&&(this.selected=e,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:e},bubbles:!0,composed:!0})))}#s(e){if(e.altKey||e.ctrlKey||e.metaKey||!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;const t=[...this.renderRoot.querySelectorAll(".tab")].filter(a=>!a.disabled);if(!t.length)return;const r=t.indexOf(e.target);let s=0;e.key==="End"?s=t.length-1:e.key==="ArrowRight"?s=(r+1)%t.length:e.key==="ArrowLeft"&&(s=r<0?t.length-1:(r-1+t.length)%t.length),e.preventDefault();const i=t[s];i.focus();const o=this.#t.find(a=>String(a.key)===i.dataset.key);o&&this.#i(o.key)}render(){const e=this.#t,n=this.#n(e),t=n==null?null:String(n);return l`
      <effwerk-scroll axis="x">
        <nav class="strip" role="tablist" aria-label=${this.label||c} @keydown=${this.#s}>
          ${u(e,r=>String(r.key),r=>l`
              <button
                class="tab"
                data-key=${r.key}
                role="tab"
                aria-selected=${String(r.key)===String(this.selected)?"true":"false"}
                tabindex=${String(r.key)===t?"0":"-1"}
                ?disabled=${!!r.disabled}
                @click=${()=>this.#i(r.key)}
              >
                <span>${r.label}</span>
              </button>
            `)}
        </nav>
      </effwerk-scroll>
    `}}customElements.get("effwerk-tabs")||customElements.define("effwerk-tabs",y);export{y as EffwerkTabs};
