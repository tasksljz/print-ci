/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as w,html as a,css as k,nothing as o}from"../lit.js";import{tokens as g,lockedBox as b}from"./theme.js";import{stateChanged as h}from"./utils/state.js";import{toggleRows as d}from"./utils/selection.js";import{hasConditions as u,normalizeConditions as m}from"./utils/filterPresets.js";import"./effwerk-page.js";import"./effwerk-table-card.js";import"./effwerk-table.js";import"./effwerk-filter.js";import"./effwerk-select.js";import"./effwerk-button.js";import"./effwerk-confirm.js";import"./effwerk-icon-button.js";import{T as l,subscribe as y,unsubscribe as $}from"./utils/i18n.js";const v=p=>901+2*p;class f extends w{static properties={open:{type:Boolean,reflect:!0},level:{type:Number},width:{type:Number},icon:{type:String},busy:{type:Boolean,reflect:!0},selection:{attribute:!1},columns:{attribute:!1},cell:{attribute:!1},rowActions:{attribute:!1},frozen:{type:Number},rowKey:{attribute:"row-key"},stack:{type:String},stackBelow:{type:Number,attribute:"stack-below"},viewToggle:{type:Boolean,attribute:"view-toggle"},searchable:{type:Boolean},match:{attribute:!1},actions:{attribute:!1},filter:{attribute:!1}};static styles=[g,k`
      :host {
        display: contents;
      }
      /* 动作那一排：两个下拉 + 执行按钮，**工具条那一档**（34 高、14px，同管理面板顶上那排），间距 10。
         宽度跟着内容走（在 effwerk-page 的竖排 flex 里不写 align-self 会被拉满），装不下换行 */
      .actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        align-self: flex-start;
        gap: 10px;
        max-width: 100%;
      }
      .actions[hidden] {
        display: none;
      }
      .actions effwerk-select {
        --effwerk-select-height: 34px;
      }
      .actions effwerk-button {
        --effwerk-button-height: 34px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 14px;
      }
      /* 在飞时移出按钮点不动：inert 屏幕上一点变化都没有，配 lockedBox 才看得出锁着（同 RULES §4 版式第 6 条「提交的四件套」） */
      effwerk-table[inert] {
        ${b}
      }
      /* 行 / 表头 ✕ 的确认气泡：挪到面板外面（同 effwerk-page 的 ⋮ 浮层）—— 面板自成层叠上下文，
         气泡要浮到面板之上；位置在点开时照着那颗 ✕ 量一次。不铺遮罩，
         面板压暗一层（组件库修订 244：气泡的 effwerk-dim 转给面板，见 #renderAsking） */
      .float {
        position: fixed;
        line-height: 0;
      }
      .float .anchor {
        display: block;
      }
    `];#k=null;get#g(){return this.#k}set#g(e){const t=this.#k;this.#k=e,h(this,"#action",t,e)}#b={};get#n(){return this.#b}set#n(e){const t=this.#b;this.#b=e,h(this,"#values",t,e)}#a=null;get#e(){return this.#a}set#e(e){const t=this.#a;this.#a=e,h(this,"#conditions",t,e)}#h="";get#s(){return this.#h}set#s(e){const t=this.#h;this.#h=e,h(this,"#keyword",t,e)}get#x(){return this.#i&&u(this.#e)||this.searchable&&!!this.#s.trim()}#E(e,t){if(typeof this.match=="function")return this.match(e,t);const n=t.toLocaleLowerCase();return(this.columns??[]).some(r=>{let s=this.cell?this.cell(r,e):void 0;return typeof s!="string"&&typeof s!="number"&&(s=e?.[r.key]),s!=null&&String(s).toLocaleLowerCase().includes(n)})}#r=null;get#c(){return this.#r}set#c(e){const t=this.#r;this.#r=e,h(this,"#asking",t,e)}#m=!1;get#f(){return this.#m}set#f(e){const t=this.#m;this.#m=e,h(this,"#hasActionSlot",t,e)}#y=null;get#u(){return this.#y}set#u(e){const t=this.#y;this.#y=e,h(this,"#filterPanel",t,e)}constructor(){super(),this.open=!1,this.level=0,this.width=700,this.icon="article",this.busy=!1,this.selection=new Map,this.columns=[],this.cell=void 0,this.rowActions=null,this.frozen=0,this.rowKey="id",this.stack="",this.stackBelow=void 0,this.viewToggle=!1,this.searchable=!1,this.match=null,this.actions=[],this.filter=null}disconnectedCallback(){super.disconnectedCallback(),$(this),this.#t(),this.#p?.disconnect(),this.#v=null}get#d(){const e=this.selection;return e instanceof Map?e:d(new Map,Array.isArray(e)?e:[],!0,this.rowKey)}get#i(){return!!this.#u&&typeof this.filter=="function"}#F(e){const t=this.#e;let n=e;this.#i&&u(t)&&(n=n.filter(s=>this.filter(s,t)));const r=this.searchable?this.#s.trim():"";return r&&(n=n.filter(s=>this.#E(s,r))),n}willUpdate(e){if(e.has("open")&&this.open&&(this.#a=null,this.#h=""),e.has("open")&&!this.open&&this.#t(),e.has("selection")&&this.open&&this.hasUpdated){const t=e.get("selection");(r=>r instanceof Map?r.size:Array.isArray(r)?r.length:0)(t)>0&&this.#d.size===0&&(this.open=!1,this.#t(),queueMicrotask(()=>this.#l("effwerk-close")))}}#l(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#M(){this.open=!1,this.#l("effwerk-close")}#A(e){if(!e.length)return;const t=d(this.#d,e,!1,this.rowKey);this.#l("effwerk-selection-change",{selection:t,keys:[...t.keys()],rows:[...t.values()],removed:e})}#C(e,t){if(e.stopPropagation(),this.busy)return;const{rows:n=[],anchor:r}=e.detail??{};if(!n.length)return;if(!r){this.#A(n);return}const s=r.getBoundingClientRect();this.#c={left:s.left,top:s.top,width:s.width,height:s.height,rows:n,all:t},cancelAnimationFrame(this.#w);const i=()=>{if(!this.#r)return;const c=r.getBoundingClientRect();if(!r.isConnected||Math.abs(c.left-s.left)>1||Math.abs(c.top-s.top)>1){this.#t();return}this.#w=requestAnimationFrame(i)};this.#w=requestAnimationFrame(i)}#$=!1;get#o(){return this.#$}set#o(e){const t=this.#$;this.#$=e,h(this,"#tableStacked",t,e)}#p=null;#v=null;updated(){const e=this.renderRoot.querySelector("effwerk-table");if(e===this.#v||(this.#p?.disconnect(),this.#v=e,!e))return;const t=()=>this.#o=e.hasAttribute("stacked");this.#p??=new MutationObserver(t),this.#p.observe(e,{attributeFilter:["stacked"]}),t()}#w=0;#t(){cancelAnimationFrame(this.#w),this.#r&&(this.#c=null)}#N(e){const t=e.target.assignedElements({flatten:!0}).find(n=>n.localName==="effwerk-filter-panel");this.#u=t??null}#L(){const e=this.#u;!e||this.busy||(e.level=this.level+1,e.conditions=this.#e,e.open=!0)}get#z(){return(this.actions??[]).filter(e=>e?.key!=null)}#S(){const e=this.#z;return e.find(t=>t.key===this.#g)??e[0]??null}static#B(e){return(e.options??[]).map(t=>t!=null&&typeof t=="object"?{value:String(t.value),label:t.label??String(t.value)}:{value:String(t),label:String(t)})}#R(e,t){const n=this.#n[e.key]?.[t.key];return n??(t.value!=null?String(t.value):f.#B(t)[0]?.value??"")}#P(e,t,n){this.#n={...this.#n,[e.key]:{...this.#n[e.key],[t.key]:n}}}#q(e){const t=this.#S();if(!t||this.busy||!e.length)return;const n={};for(const r of t.fields??[])n[r.key]=this.#R(t,r);this.#l("effwerk-selection-action",{action:t.key,values:n,rows:e,selection:this.#d})}#K(e){const t=this.#z,n=this.#S();if(!n)return o;const r=s=>s.stopPropagation();return a`
      ${t.length>1?a`<effwerk-select
            aria-label=${l("Action")}
            .options=${t.map(s=>({value:String(s.key),label:s.label??String(s.key)}))}
            .value=${String(n.key)}
            ?disabled=${this.busy}
            @effwerk-change=${s=>{r(s),this.#g=t.find(i=>String(i.key)===s.detail.value)?.key??null}}
          ></effwerk-select>`:o}
      ${(n.fields??[]).map(s=>a`<effwerk-select
          aria-label=${s.label??s.key}
          .options=${f.#B(s)}
          .value=${this.#R(n,s)}
          ?disabled=${this.busy}
          @effwerk-change=${i=>{r(i),this.#P(n,s,i.detail.value)}}
        ></effwerk-select>`)}
      <effwerk-button color=${n.color==="red"?"red":"green"} ?disabled=${this.busy||!e.length} @click=${()=>this.#q(e)}>
        ${this.busy?l("Submitting…"):n.submit??n.label??n.key}
      </effwerk-button>
    `}#T(){const e=this.#c;if(!e)return o;const t=i=>i.stopPropagation(),n=this.#x,r=e.rows.length,s=e.all?n?l("Remove the @{n} filtered rows?",{n:r}):l("Remove all @{n} rows?",{n:r}):l("Remove this row?");return a`
      <div class="float" style="left:${e.left}px;top:${e.top}px;z-index:${v(this.level)+2}">
        <effwerk-confirm
          open
          placement="cover-start"
          message=${s}
          @effwerk-confirm=${i=>{t(i);const c=e.rows;this.#t(),this.#A(c)}}
          @effwerk-cancel=${i=>{t(i),this.#t()}}
          @effwerk-open=${t}
          @effwerk-dim=${i=>{t(i),this.renderRoot.querySelector("effwerk-page")?.dispatchEvent(new CustomEvent("effwerk-dim",{detail:i.detail}))}}
          @effwerk-close=${i=>{t(i),this.#t()}}
        >
          <span class="anchor" slot="anchor" style="width:${e.width}px;height:${e.height}px"></span>
        </effwerk-confirm>
      </div>
    `}connectedCallback(){super.connectedCallback(),y(this)}render(){const e=[...this.#d.values()],t=this.#F(e),n=this.#x,r=this.#i&&u(this.#e),s=i=>i.stopPropagation();return a`
      <effwerk-page
        ?open=${this.open}
        level=${this.level}
        width=${this.width}
        icon=${this.icon}
        heading=${l("Selected @{n}",{n:e.length})}
        @effwerk-close=${i=>{s(i),this.#M()}}
      >
        ${this.open?a`
              <div class="actions" ?hidden=${!this.#S()&&!this.#f}>
                <slot
                  name="actions"
                  @slotchange=${i=>this.#f=i.target.assignedNodes().length>0}
                >${this.#f?o:this.#K(t)}</slot>
              </div>
              <effwerk-table-card>
                ${this.#i||this.searchable?a`<effwerk-filter
                      slot="head"
                      label=${l("Filter the selection")}
                      count=${t.length}
                      ?no-panel=${!this.#i}
                      ?active=${r}
                      ?searchable=${this.searchable}
                      search=${this.#s}
                      search-delay="0"
                      ?disabled=${this.busy}
                      @click=${()=>this.#i&&this.#L()}
                      @effwerk-search=${i=>{s(i),this.#s=String(i.detail?.value??"")}}
                    ></effwerk-filter>`:o}
                <effwerk-table
                  variant="card"
                  aria-label=${l("Selected")}
                  selection-mode="remove"
                  empty-text=${n?l("Nothing in the selection matches"):l("No rows selected yet")}
                  ?clear-filters=${n&&!this.busy}
                  @effwerk-clear-filters=${i=>{s(i),this.#e=null,this.#s=""}}
                  .rowKey=${this.rowKey}
                  .columns=${this.columns??[]}
                  .rows=${t}
                  .cell=${this.cell??((i,c)=>c?.[i.key]??"")}
                  .rowActions=${this.rowActions}
                  .frozen=${this.frozen??0}
                  stack=${this.stack||o}
                  stack-below=${this.stackBelow??o}
                  ?inert=${this.busy}
                  @effwerk-selection-change=${i=>this.#C(i,!1)}
                  @effwerk-selection-clear=${i=>this.#C(i,!0)}
                ></effwerk-table>
                ${this.viewToggle?a`<effwerk-icon-button
                      slot="head"
                      tone="quiet"
                      size="38"
                      icon=${this.#o?"table_rows_header":"view_agenda"}
                      label=${this.#o?l("Show as a list"):l("Show as cards")}
                      ?disabled=${this.busy}
                      @click=${()=>this.#l("effwerk-view-change",{view:this.#o?"list":"card"})}
                    ></effwerk-icon-button>`:o}
              </effwerk-table-card>
            `:o}
      </effwerk-page>
      <!-- 筛选面板是**面板的兄弟**，不能塞进 effwerk-page 的槽里（.page 自成层叠上下文，子面板浮不上来）。
           它派的 effwerk-close / effwerk-change / effwerk-input 在这儿截住：
           effwerk-close 漏出去会被外面当成「关闭已选面板」 -->
      <slot
        name="filter"
        @slotchange=${this.#N}
        @effwerk-filter-apply=${i=>{s(i),this.#e=i.detail?.reset?null:m(i.detail?.conditions)}}
        @effwerk-close=${s}
        @effwerk-change=${s}
        @effwerk-input=${s}
      ></slot>
      ${this.#T()}
    `}}customElements.get("effwerk-selection-panel")||customElements.define("effwerk-selection-panel",f);export{f as EffwerkSelectionPanel};
