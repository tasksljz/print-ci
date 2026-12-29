/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as p,html as s,css as u,nothing as d,repeat as g}from"../lit.js";import{tokens as m,trimTextBox as k,visuallyHidden as b}from"./theme.js";import{stateChanged as w}from"./utils/state.js";import{T as c,subscribe as x,unsubscribe as v}from"./utils/i18n.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-confirm.js";class y extends p{static properties={label:{type:String},ariaLabel:{type:String,attribute:"aria-label"},emptyText:{type:String,attribute:"empty-text"},columns:{attribute:!1},items:{attribute:!1},cell:{attribute:!1},removeMessage:{attribute:!1}};static styles=[m,u`
      :host {
        display: block;
        position: relative;
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 20px;
        --row-height: var(--effwerk-sort-list-row-height, 56px);
        --divider: var(--effwerk-table-divider, light-dark(#ececec, #2c2c2c));
      }
      /* 标题、框、添加那一行：照 effwerk-table 原来紧凑表那一档（紧凑表已退役，这里沿用这套尺寸：标题 14、离框 6；框 1px、圆角 3、上下 14、左右收 10；动作行离表 10） */
      .head {
        margin: 0 0 6px 3px;
        color: var(--effwerk-text-label);
        font-size: 14px;
        line-height: 14px;
      }
      .head > span {
        ${k}
      }
      .box {
        box-sizing: border-box;
        padding: 14px 10px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
      }
      :host(:not([data-action])) .box {
        padding-top: 10px;
      }
      .actions {
        display: flex;
        margin-bottom: 10px;
      }
      .actions[hidden] {
        display: none;
      }
      /* 表头、数据行、拿在手里的那一行共用一套网格：删除 24 | 各列 | 手柄 32 */
      .thead,
      .row,
      .preview {
        display: grid;
        grid-template-columns: var(--tracks);
        align-items: center;
        column-gap: 10px;
        box-sizing: border-box;
        padding: 0 10px;
      }
      /* 表头和 effwerk-table 同一套长相、同一组变量（组件库修订 375：缺省浅灰实底，项目可以换成线条表头） */
      .thead {
        height: 44px;
        border-radius: var(--effwerk-table-head-radius, var(--effwerk-radius));
        background:
          linear-gradient(to top, var(--effwerk-table-head-line, transparent) 1px, transparent 1px),
          var(--effwerk-table-head, light-dark(#e2e2e2, #363636));
        color: var(--effwerk-table-head-text, light-dark(#333333, #e0e0e0));
        font-size: var(--effwerk-table-head-size, 14px);
        font-weight: var(--effwerk-table-head-weight, normal);
      }
      ul {
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .row,
      .preview {
        height: var(--row-height);
      }
      .preview {
        -webkit-user-select: none;
        user-select: none;
      }
      .row {
        border-bottom: 1px solid var(--divider);
      }
      @media (hover: hover) and (pointer: fine) {
        .row:not(.is-fixed):hover {
          background: var(--effwerk-table-hover, light-dark(#fafafa, #212121));
        }
      }
      .cell {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      /* 落点：和行同高的空白虚线框（同 image-upload 的 .placeholder） */
      .placeholder {
        box-sizing: border-box;
        height: var(--row-height);
        border: 2px dashed var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-hover);
      }
      /* 拿在手里的那一行：fixed 相对视口、跟着指针；不挡命中（落点按矩形算） */
      .preview {
        position: fixed;
        z-index: 30;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow);
        cursor: grabbing;
        pointer-events: none;
      }
      /* 只从手柄拿起来：手柄上长按不出系统菜单、不选字（这几件会把手势收走，拖动当场断掉） */
      .handle {
        touch-action: none;
        cursor: grab;
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      .lock {
        display: flex;
        justify-content: center;
        color: var(--effwerk-text-placeholder);
      }
      .empty {
        margin: 0;
        padding: 18px 10px;
        color: var(--effwerk-text-muted);
      }
      /* 读屏用的提示（「已移到第 N 行」）：看不见、不占位 */
      .announce {
        ${b}
      }
      @media (prefers-reduced-motion: reduce) {
        .preview {
          box-shadow: none;
          outline: 1px solid var(--effwerk-border-strong);
        }
      }
    `];#n=null;get#e(){return this.#n}set#e(e){const t=this.#n;this.#n=e,w(this,"#drag",t,e)}#i=null;#r=0;#c=null;#o=null;constructor(){super(),this.label="",this.ariaLabel="",this.emptyText="",this.columns=[],this.items=[],this.cell=null,this.removeMessage=null}connectedCallback(){super.connectedCallback(),x(this)}disconnectedCallback(){super.disconnectedCallback(),v(this),this.#l()}firstUpdated(){this.#p()}updated(){if(this.#o==null)return;const e=this.#o;this.#o=null,this.#w(e)?.querySelector(".handle")?.focus()}#d=null;get#t(){const e=new Set,t=[];for(const i of this.items??[]){const r=String(i.key);if(e.has(r)){this.#d!==this.items&&console.warn(`effwerk-sort-list: key 重复（${r}），只保留第一项`),this.#d=this.items;continue}e.add(r),t.push(i)}return t}#w(e){return[...this.renderRoot.querySelectorAll(".row")].find(t=>t.dataset.key===String(e))}#a(e){return this.#t.findIndex(t=>String(t.key)===String(e))}get#h(){return this.#t.filter(e=>e.fixed).length}#f(e,t){const i=this.#t,r=this.#a(e);if(r<0||t<this.#h||t>=i.length||t===r||i[r].fixed)return!1;const n=i.slice(),[a]=n.splice(r,1);return n.splice(t,0,a),this.dispatchEvent(new CustomEvent("effwerk-reorder",{detail:{keys:n.map(o=>o.key),items:n,key:a.key,item:a,from:r,to:t},bubbles:!0,composed:!0})),!0}#x(e){const t=this.#t.filter(i=>i!==e);this.dispatchEvent(new CustomEvent("effwerk-remove",{detail:{key:e.key,item:e,items:t},bubbles:!0,composed:!0}))}#p=()=>{const e=this.renderRoot.querySelector('slot[name="action"]'),t=!!e&&e.assignedElements().length>0;this.toggleAttribute("data-action",t);const i=this.renderRoot.querySelector(".actions");i&&(i.hidden=!t)};#v(e,t){if(e.button>0||t.fixed||this.#e||!e.composedPath().some(r=>r.classList?.contains("handle")))return;const i=e.currentTarget.getBoundingClientRect();this.#i={key:t.key,pointer:e.pointerId,x:e.clientX,y:e.clientY,dy:e.clientY-i.top,left:i.left,width:i.width},e.preventDefault(),this.setPointerCapture(e.pointerId),this.addEventListener("pointermove",this.#u),this.addEventListener("pointerup",this.#g),this.addEventListener("pointercancel",this.#s),this.addEventListener("lostpointercapture",this.#s),this.#y(e.clientX,e.clientY)}#y(e,t){const i=this.#i;this.#i=null,this.#c=$(this),this.#e={key:i.key,pointer:i.pointer,x:e,y:t,dy:i.dy,left:i.left,width:i.width,at:this.#a(i.key)},this.#r=requestAnimationFrame(this.#k)}#u=e=>{this.#e&&e.pointerId===this.#e.pointer&&this.#m(e.clientX,e.clientY)};#g=e=>{const t=this.#e;t&&e.pointerId!==t.pointer||(this.#l(),t&&t.at>=0&&this.#f(t.key,t.at))};#s=e=>{(!this.#e||e.pointerId===this.#e.pointer)&&this.#l()};#l(){this.removeEventListener("pointermove",this.#u),this.removeEventListener("pointerup",this.#g),this.removeEventListener("pointercancel",this.#s),this.removeEventListener("lostpointercapture",this.#s),cancelAnimationFrame(this.#r),this.#r=0,this.#i=null,this.#e=null}#m(e,t){const i=this.#e,r=this.renderRoot.querySelector("ul")?.getBoundingClientRect();if(!r)return;const n=this.renderRoot.querySelector(".row, .placeholder")?.getBoundingClientRect().height??56,a=e<r.left||e>r.right||t<r.top-n||t>r.bottom+n;let o=-1;if(!a){o=0;for(const l of this.renderRoot.querySelectorAll(".row")){if(l.dataset.key===String(i.key))continue;const f=l.getBoundingClientRect();f.top+f.height/2<t&&(o+=1)}o=Math.max(o,this.#h)}this.#e={...i,x:e,y:t,at:o}}#k=()=>{const e=this.#e;if(!e)return;const t=this.#c,i=t===document.scrollingElement?{top:0,bottom:window.innerHeight}:t.getBoundingClientRect(),r=40,n=i.top+r-e.y,a=e.y-(i.bottom-r),o=n>0?-Math.min(n,r)/4:a>0?Math.min(a,r)/4:0;if(o){const l=t.scrollTop;t.scrollTop=l+o,t.scrollTop!==l&&this.#m(e.x,e.y)}this.#r=requestAnimationFrame(this.#k)};#$(e,t){if(e.key!=="ArrowUp"&&e.key!=="ArrowDown")return;e.preventDefault();const i=this.#a(t.key)+(e.key==="ArrowUp"?-1:1);if(!this.#f(t.key,i))return;this.#o=t.key;const r=this.renderRoot.querySelector(".announce");r&&(r.textContent=c("Moved to position @{n} of @{total}",{n:i+1,total:this.#t.length}))}#S(e,t){return typeof this.cell=="function"?this.cell(e,t):t[e.key]??""}#b(e,t=!1){const i=!e.fixed&&!e.required;return s`
      ${i&&!t?s`<effwerk-confirm
            class="remove"
            placement="cover-start"
            message=${typeof this.removeMessage=="function"?this.removeMessage(e):c("Delete this row?")}
            @effwerk-confirm=${r=>{r.stopPropagation(),this.#x(e)}}
            @effwerk-cancel=${r=>r.stopPropagation()}
            @effwerk-close=${r=>r.stopPropagation()}
          >
            <effwerk-icon-button slot="anchor" icon="close" tone="plain" size="24" icon-size="14" label=${c("Delete")}></effwerk-icon-button>
          </effwerk-confirm>`:s`<span></span>`}
      ${(this.columns??[]).map(r=>s`<span class="cell">${this.#S(r,e)}</span>`)}
      ${e.fixed?s`<span class="lock" title=${c("Locked, cannot be moved")}><effwerk-icon name="lock" aria-label=${c("Locked, cannot be moved")}></effwerk-icon></span>`:s`<effwerk-icon-button
            class="handle"
            icon="drag_handle"
            tone="plain"
            label=${c("Drag to reorder")}
            ?pressed=${t}
            tabindex=${t?"-1":d}
            @keydown=${t?null:r=>this.#$(r,e)}
          ></effwerk-icon-button>`}
    `}render(){const e=this.#t,t=this.#e,i=t?e.find(o=>String(o.key)===String(t.key)):null,r=!!i&&t.at>=0,n=(r?e.filter(o=>o!==i):e).map(o=>({item:o}));r&&n.splice(t.at,0,{placeholder:!0});const a=["24px",...(this.columns??[]).map(o=>o.width||"1fr"),"32px"].join(" ");return s`
      ${this.label?s`<div class="head"><span>${this.label}</span></div>`:d}
      <div class="box" style="--tracks: ${a}">
        <div class="actions"><slot name="action" @slotchange=${this.#p}></slot></div>
        <div class="thead" aria-hidden="true">
          <span></span>
          ${(this.columns??[]).map(o=>s`<span class="cell">${o.label??""}</span>`)}
          <span></span>
        </div>
        ${e.length?s`<ul role="list" aria-label=${this.label||this.ariaLabel||d}>
              ${g(n,o=>o.placeholder?"\0placeholder":String(o.item.key),o=>o.placeholder?s`<li class="placeholder" aria-hidden="true"></li>`:s`<li
                        class="row ${o.item.fixed?"is-fixed":""}"
                        data-key=${String(o.item.key)}
                        @pointerdown=${l=>this.#v(l,o.item)}
                      >
                        ${this.#b(o.item)}
                      </li>`)}
            </ul>`:s`<p class="empty" role="status">${this.emptyText||c("None")}</p>`}
      </div>
      ${i?s`<div
            class="preview"
            aria-hidden="true"
            style="--tracks: ${a}; top: ${t.y-t.dy}px; left: ${t.left}px; width: ${t.width}px"
          >
            ${this.#b(i,!0)}
          </div>`:d}
      <span class="announce" aria-live="polite"></span>
    `}}const $=h=>{for(let e=h;e&&e!==document.documentElement;){if(e instanceof Element){const{overflowY:t}=getComputedStyle(e);if((t==="auto"||t==="scroll")&&e.scrollHeight>e.clientHeight)return e}e=e.assignedSlot??e.parentElement??e.getRootNode().host}return document.scrollingElement};customElements.get("effwerk-sort-list")||customElements.define("effwerk-sort-list",y);export{y as EffwerkSortList};
