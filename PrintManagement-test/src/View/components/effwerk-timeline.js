/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as l,html as i,css as a,nothing as o,repeat as d}from"../lit.js";import{tokens as c,skeleton as p}from"./theme.js";import{T as n,subscribe as f,unsubscribe as u}from"./utils/i18n.js";const h=[60,45,70];class b extends l{static properties={items:{attribute:!1},emptyText:{type:String,attribute:"empty-text"},busy:{type:Boolean,reflect:!0}};static styles=[c,p,a`
      :host {
        display: block;
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 20px;
        /* 界面整体 user-select: none，记录要能抄出去（同 effwerk-readout） */
        -webkit-user-select: text;
        user-select: text;
      }
      ol {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      li {
        position: relative;
        /* 圆点 11 + 圆点到文字 15 = 26（组件库修订 323：原来 11，手机上粗体标题像贴在圆点上；15 和字段组的间距同一档） */
        padding: 0 0 var(--effwerk-timeline-gap, 15px) 26px;
      }
      li:last-child {
        padding-bottom: 0;
      }
      /* 竖线：从这一条圆点的下沿接到下一条圆点的上沿（下一条的 top 4 = 本条底 + 4），最后一条没有 */
      li:not(:last-child)::before {
        content: '';
        position: absolute;
        left: 5px;
        top: 15px;
        bottom: -4px;
        width: 1px;
        background: var(--effwerk-border);
      }
      /* 圆点 11 × 11、描边 2：和标题第一行（行高 20）竖直居中 */
      .dot {
        position: absolute;
        left: 0;
        top: 4px;
        box-sizing: border-box;
        width: 11px;
        height: 11px;
        border-radius: 50%;
        border: 2px solid var(--tone);
        background: var(--effwerk-surface);
        --tone: var(--effwerk-grey);
      }
      .dot.green {
        --tone: var(--effwerk-green);
      }
      .dot.red {
        --tone: var(--effwerk-red);
      }
      .dot.brand {
        --tone: var(--effwerk-brand);
      }
      .dot.current {
        background: var(--tone);
      }
      .title {
        font-weight: 600;
        overflow-wrap: anywhere;
      }
      .meta {
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 16px;
      }
      /* 详情：slot 本身是 display: contents，间距写在里面那一块上——默认内容（detail 文本）和 slot 进来的元素同一套 */
      .detail,
      ::slotted(*) {
        display: block;
        margin-top: 4px;
        font-size: 13px;
        overflow-wrap: anywhere;
      }
      .detail {
        white-space: pre-line;
      }
      .empty {
        color: var(--effwerk-text-placeholder);
      }
    `];constructor(){super(),this.items=[],this.emptyText=""}connectedCallback(){super.connectedCallback(),f(this)}disconnectedCallback(){super.disconnectedCallback(),u(this)}#e=new Set;#t(){const t=new Set,e=[];for(const s of this.items??[]){const r=String(s?.key);if(t.has(r)){this.#e.has(r)||(this.#e.add(r),console.warn("effwerk-timeline: 重复的 key，只保留第一条",s.key));continue}t.add(r),e.push(s)}return e}#i(t){const e=[t.time,t.meta].filter(s=>s!=null&&s!=="");return e.length?i`<div class="meta">${e.join(" · ")}</div>`:o}render(){const t=this.#t();return!t.length&&this.busy?i`<ol class="skel" role="status" aria-label=${n("Loading…")}>
        ${h.map(e=>i`<li aria-hidden="true">
            <span class="dot grey"></span>
            <div class="title"><i class="bone" style=${"width: "+e+"%"}></i></div>
            <div class="meta"><i class="bone" style="width: 30%; height: 10px"></i></div>
          </li>`)}
      </ol>`:t.length?i`<ol>
      ${d(t,e=>e.key,e=>i`<li>
          <span class="dot ${e.tone??"grey"} ${e.current?"current":""}" aria-hidden="true"></span>
          <div class="title">${e.title}</div>
          ${this.#i(e)}
          <slot name="detail-${e.key}">${e.detail?i`<div class="detail">${e.detail}</div>`:o}</slot>
        </li>`)}
    </ol>`:i`<div class="empty" role="status">${this.emptyText||n("No records yet")}</div>`}}customElements.get("effwerk-timeline")||customElements.define("effwerk-timeline",b);export{b as EffwerkTimeline};
