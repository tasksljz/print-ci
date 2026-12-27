/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as u,html as p,css as b,nothing as h,live as f}from"../../../lit.js";import{tokens as k}from"../../../components/theme.js";import{stateChanged as m}from"../../../utils/state.js";import*as c from"./permrequires.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-checkbox.js";import"../../../components/effwerk-icon-button.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-button.js";import{T as o,locale as w,subscribe as x,unsubscribe as g}from"../../../utils/i18n.js";import{DASH as v}from"../../../utils/format.js";class $ extends u{static properties={groups:{attribute:!1},checked:{attribute:!1},base:{attribute:!1},extras:{attribute:!1},unsaved:{attribute:!1},open:{attribute:!1},level:{type:Number},all:{type:Boolean},readonly:{type:Boolean},disabled:{type:Boolean,reflect:!0}};static styles=[k,b`
      /* 宽度不跟内容走：effwerk-page 按内容撑宽（fit-content），说明、「…依赖此权限」这类长句（勾得越多越长）会把面板撑宽；
         这里不报自己的内容宽（inline-size 包含），宽度由面板（width 给的最小宽和别的字段）定，长句在里面换行 */
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
        min-width: 0;
        contain: inline-size;
      }

      /* 筛选条按内容宽（同列表卡片头的那颗），太窄时不顶出面板 */
      effwerk-filter {
        align-self: flex-start;
        max-width: 100%;
      }

      /* 一个模块一组：自己画的小方框（RULES §4 版式第 7 条：自己给竖排 flex），组头浅灰底 */
      /* 外框深一档（--effwerk-border-button-strong，同悬浮提交块的描边），组和组分得开；
         overflow 用 clip 不用 hidden：hidden 会让组头的 sticky 失效 */
      .group {
        display: flex;
        flex-direction: column;
        min-width: 0;
        border: 1px solid var(--effwerk-border-button-strong);
        border-radius: var(--effwerk-radius);
        overflow: clip;
      }

      /* 组头：展开后往下滚时钉在滚动区顶上；名称中等粗细，和下面各项分开 */
      .head {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 8px 15px;
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text);
        font-size: 14px;
        font-weight: 500;
      }

      /* 组头的勾选框只按内容宽（点空白处不该勾上整组），条数和展开按钮靠右 */
      .head > .title {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
      }

      .title > effwerk-checkbox,
      .title > .name {
        flex: none;
        max-width: 100%;
      }

      /* 副标题（manifest sublabel）：跟在名字后面同一行，灰字，放不下就省略 */
      .title > .sub {
        min-width: 0;
        overflow: hidden;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        font-weight: normal;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* 一类模块的框（effwerk-fieldset 一列）：第一行「已选 n / N」+「选择」，下面是已选模块的组 */
      .pick {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        color: var(--effwerk-text);
        font-size: 14px;
      }

      .pick effwerk-button {
        flex: none;
        --effwerk-button-height: 34px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 14px;
      }

      .head > .count {
        margin-left: auto;
      }

      /* 展开时组头和第一项之间一条浅边线（画在组头上，钉住时跟着走） */
      .head:not(:last-child) {
        border-bottom: 1px solid var(--effwerk-border);
      }

      .head + .perm {
        border-top: 0;
      }

      .head .fold {
        flex: none;
        margin-right: -6px;
      }

      .head .count {
        color: var(--effwerk-text-muted);
        font-size: 13px;
        font-weight: normal;
        font-variant-numeric: tabular-nums;
        white-space: nowrap;
      }

      /* 锁住的复选框自己不收点击，交给外面一层出依赖提示 */
      .tap {
        display: inline-flex;
        min-width: 0;
      }

      .tap > effwerk-checkbox[disabled] {
        pointer-events: none;
      }

      /* 一项权限：第一行复选框（显示名）+ 来历标记；下面一行说明和依赖；点了锁住的勾再一行依赖提示 */
      .perm {
        display: flex;
        flex-direction: column;
        gap: 2px;
        min-width: 0;
        padding: 8px 15px 10px;
        border-top: 1px solid var(--effwerk-border-soft);
      }

      .line {
        display: flex;
        align-items: center;
        gap: 8px;
        min-height: 28px;
        font-size: 14px;
        color: var(--effwerk-text);
      }

      /* 只读：✓ / - 占复选框那一格（20 宽 + 8 间距），名字对齐 */
      .mark {
        flex: none;
        width: 20px;
        text-align: center;
        color: var(--effwerk-green);
      }

      .mark.no {
        color: var(--effwerk-text-placeholder);
      }

      .meta,
      .locked {
        display: flex;
        flex-wrap: wrap;
        gap: 2px 10px;
        padding-left: 28px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 18px;
      }

      .meta .needs,
      .locked {
        color: var(--effwerk-text-label);
      }

      .tag {
        padding: 0 6px;
        border-radius: var(--effwerk-radius);
        font-size: 12px;
        line-height: 20px;
        white-space: nowrap;
      }

      .tag.role {
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text-muted);
      }

      .tag.extra {
        background: color-mix(in srgb, var(--effwerk-green) 14%, transparent);
        color: var(--effwerk-green);
      }

      .tag.unsaved {
        background: color-mix(in srgb, var(--effwerk-yellow) 14%, transparent);
        color: var(--effwerk-yellow);
      }

      .tag.excluded {
        background: color-mix(in srgb, var(--effwerk-red) 12%, transparent);
        color: var(--effwerk-red);
      }

      /* 已排除的那一项：名字划掉（复选框的标签取 --effwerk-text，覆盖写在元素本身上才生效，theme.js 文件头） */
      .perm.excluded effwerk-checkbox {
        --effwerk-text: var(--effwerk-red);
      }

      .perm.extra effwerk-checkbox {
        --effwerk-text: var(--effwerk-green);
      }

      .empty {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }
    `];#a={module:"",q:"",only:!1};get#e(){return this.#a}set#e(e){const t=this.#a;this.#a=e,m(this,"#filter",t,e)}#n=new Set;get#t(){return this.#n}set#t(e){const t=this.#n;this.#n=e,m(this,"#open",t,e)}#s=null;#o="";get#r(){return this.#o}set#r(e){const t=this.#o;this.#o=e,m(this,"#hint",t,e)}constructor(){super(),this.groups=[],this.checked=new Set,this.base=null,this.extras={},this.unsaved=new Set,this.level=2,this.all=!1,this.readonly=!1,this.disabled=!1}connectedCallback(){super.connectedCallback(),x(this)}disconnectedCallback(){super.disconnectedCallback(),g(this)}#i(){return Object.fromEntries(this.groups.flatMap(e=>e.perms.filter(t=>t.requires?.length).map(t=>[t.perm,t.requires])))}#p(e){const t=new Map(this.groups.flatMap(r=>r.perms.map(l=>[l.perm,l.label])));return new Intl.ListFormat(w(),{type:"conjunction"}).format(e.map(r=>o("“@{name}”",{name:t.get(r)??r})))}#h(e){return this.all||this.checked.has(e)}#d(e,t){const r=this.#e.q.trim().toLowerCase(),l=r&&[t.label,t.sublabel??""].some(n=>n.toLowerCase().includes(r));return r&&!l&&![e.label,e.help??"",e.perm].some(n=>n.toLowerCase().includes(r))?!1:!this.#e.only||this.#h(e.perm)}#c(e,t=this.checked){return this.all||e.perms.some(r=>t?.has(r.perm))}#f(e){return!!this.base&&!this.all&&this.#c(e,this.base)}#b(e){return this.#s??=new Map,this.#s.has(e)||this.#s.set(e,new Set(this.groups.filter(t=>t.permGroup?.key===e&&this.#c(t)).map(t=>t.module))),this.#s.get(e)}get#l(){return this.groups.filter(e=>!e.permGroup||this.#b(e.permGroup.key).has(e.module)||this.#c(e)||this.#f(e))}async#k(e){await import("./panel-perm-pick.js");const t=this.groups.filter(s=>s.permGroup?.key===e);if(!t.length)return;const r=new Set(this.#l.filter(s=>s.permGroup?.key===e).map(s=>s.module)),l=new Set(t.filter(s=>this.#f(s)).map(s=>s.module)),n=()=>this.dispatchEvent(new CustomEvent("panel-user-ext-layer",{detail:{template:null},bubbles:!0,composed:!0})),a=p`<panel-perm-pick
      .level=${this.level}
      .heading=${t[0].permGroup.label}
      .modules=${t.map(s=>({module:s.module,label:s.label,sublabel:s.sublabel}))}
      .selected=${r}
      .locked=${l}
      @panel-perm-pick-close=${s=>{s.stopPropagation(),n()}}
      @panel-perm-pick=${s=>{s.stopPropagation(),this.#w(e,t,r,s.detail.selected),n()}}
    ></panel-perm-pick>`;this.dispatchEvent(new CustomEvent("panel-user-ext-layer",{detail:{template:a},bubbles:!0,composed:!0}))}#w(e,t,r,l){const n=new Set(this.checked);for(const a of t)if(l.has(a.module)&&!r.has(a.module))for(const s of c.closure([a.permGroup.perm],this.#i()))n.add(s);else if(!l.has(a.module)&&!this.#f(a))for(const s of a.perms)n.delete(s.perm);this.#s.set(e,new Set(l)),this.#m(n)}#m(e){this.#r="",this.dispatchEvent(new CustomEvent("panel-perm-change",{detail:{checked:e},bubbles:!0}))}#x(e,t){const r=new Set(this.checked);if(t)for(const l of c.closure([e],this.#i()))r.add(l);else r.delete(e);this.#m(r)}#g(e,t){const r=new Set(this.checked);for(const l of e.perms)t?r.add(l.perm):r.delete(l.perm);this.#m(t?c.closure([...r],this.#i()):r)}#v(){const e=this.#e,t=this.#l,r=new Map(t.map(i=>[i.module,i.perms.filter(d=>this.#d(d,i)).length])),l=[...r.values()].reduce((i,d)=>i+d,0),n=t.filter(i=>!e.module||i.module===e.module).flatMap(i=>i.perms.filter(d=>this.#d(d,i))),a=[{value:"",label:o("All modules"),count:l},...t.map(i=>({value:i.module,label:i.label,...i.sublabel?{sublabel:i.sublabel}:{},count:r.get(i.module)}))],s=this.all?[]:[{key:"only",label:this.base?o("Only permissions it has"):o("Only ticked"),checked:e.only}];return p`<effwerk-filter
      no-panel
      searchable
      count=${n.length}
      .search=${e.q}
      .groups=${[{key:"module",label:o("Module"),value:e.module,options:a}]}
      .toggles=${s}
      @effwerk-change=${i=>{i.stopPropagation(),this.#e={...this.#e,module:i.detail.value}}}
      @effwerk-toggle=${i=>{i.stopPropagation(),this.#e={...this.#e,only:i.detail.checked}}}
      @effwerk-search=${i=>{i.stopPropagation(),this.#e={...this.#e,q:i.detail.value}}}
    ></effwerk-filter>`}#$(e){const t=this.#e;return this.#t.has(e.module)||t.q.trim()||t.only||t.module||this.#l.length===1?!0:e.perms.some(r=>this.unsaved?.has(r.perm))}#y(e){const t=new Set(this.#t);t.has(e)?t.delete(e):t.add(e),this.#t=t,this.dispatchEvent(new CustomEvent("panel-perm-open",{detail:{open:t}}))}willUpdate(e){e.has("open")&&this.open&&(this.#t=new Set(this.open))}#S(e){return e.length<=2?o("@{names} needs it; untick that one first to untick this one.",{names:this.#p(e),n:e.length,plural:"@{names} need it; untick those first to untick this one."}):o("@{names} and others (@{n} in total) need it; untick them first to untick this one.",{names:this.#p(e.slice(0,2)),n:e.length})}#u(e,t){const r=e.perms.length,l=e.perms.filter(s=>this.#h(s.perm)).length,n=!this.readonly&&!this.all,a=this.#$(e);return p`
      <section class="group" data-module=${e.module} ?data-open=${a}>
        <div class="head">
          <div class="title">
          ${n?p`<effwerk-checkbox
                label=${e.label}
                .checked=${f(l===r)}
                .indeterminate=${f(l>0&&l<r)}
                ?disabled=${this.disabled}
                @effwerk-change=${s=>{s.stopPropagation(),this.#g(e,l<r)}}
              ></effwerk-checkbox>`:p`<span class="name">${e.label}</span>`}
          ${e.sublabel?p`<span class="sub" title=${e.sublabel}>${e.sublabel}</span>`:h}
          </div>
          <span class="count">${this.all?o("All"):l+" / "+r}</span>
          <effwerk-icon-button
            class="fold"
            icon=${a?"/icons/unfold_less.svg":"/icons/unfold_more.svg"}
            tone="plain"
            size="28"
            icon-size="20"
            label=${a?o("Collapse"):o("Expand")}
            aria-expanded=${a?"true":"false"}
            @click=${()=>this.#y(e.module)}
          ></effwerk-icon-button>
        </div>
        ${a?t.map(s=>this.#G(s)):h}
      </section>
    `}#G(e){const t=this.#h(e.perm),r=!this.readonly&&!this.all,l=r&&t?c.requiredBy(e.perm,this.checked,this.#i()):[],n=!this.base||this.all?"":this.base.has(e.perm)?t?"role":"excluded":t?"extra":"",a={role:o("Role"),extra:o("Extra"),excluded:o("Excluded")}[n];return p`
      <div class="perm ${n}" data-perm=${e.perm}>
        <div class="line">
          ${r||this.all?p`<span
                class="tap"
                @click=${()=>{l.length&&!this.disabled&&(this.#r=this.#r===e.perm?"":e.perm)}}
                ><effwerk-checkbox
                  label=${e.label}
                  .checked=${f(t)}
                  ?disabled=${this.all||this.disabled||l.length>0}
                  @effwerk-change=${s=>{s.stopPropagation(),this.#x(e.perm,s.detail.checked)}}
                ></effwerk-checkbox
              ></span>`:p`<span class="mark ${t?"":"no"}" aria-label=${t?o("Has it"):o("Does not have it")}>${t?"✓":v}</span><span>${e.label}</span>`}
          ${a?p`<span class="tag ${n}">${a}</span>`:h}
          ${this.unsaved?.has(e.perm)?p`<span class="tag unsaved">${o("Unsaved")}</span>`:h}
        </div>
        ${e.help||e.requires?.length?p`<div class="meta">
              ${e.help?p`<span>${e.help}</span>`:h}
              ${e.requires?.length?p`<span class="needs">${o("Needs @{names}",{names:this.#p(e.requires)})}</span>`:h}
            </div>`:h}
        ${l.length&&this.#r===e.perm?p`<div class="locked" role="status">${this.#S(l)}</div>`:h}
        ${this.extras?.[e.perm]?this.extras[e.perm](t):h}
      </div>
    `}#E(e,t){const r=this.#e,l=this.groups.filter(s=>s.permGroup?.key===e),n=this.#l.filter(s=>s.permGroup?.key===e).length;if(!t.length&&(r.q.trim()||r.only||r.module))return h;const a=!this.readonly&&!this.all;return p`<effwerk-fieldset class="box" data-perm-group=${e} label=${l[0].permGroup.label} columns="1">
      <div class="pick">
        <span>${o("Selected @{n} / @{total}",{n,total:l.length})}</span>
        ${a?p`<effwerk-button ?disabled=${this.disabled} @click=${()=>this.#k(e)}>${o("Select")}</effwerk-button>`:h}
      </div>
      ${t.map(s=>this.#u(s.group,s.rows))}
    </effwerk-fieldset>`}render(){const e=this.#e,t=this.#l.filter(s=>!e.module||s.module===e.module).map(s=>({group:s,rows:s.perms.filter(i=>this.#d(i,s))})).filter(s=>s.rows.length),l=[...new Set(this.groups.filter(s=>s.permGroup).map(s=>s.permGroup.key))].map(s=>this.#E(s,t.filter(i=>i.group.permGroup?.key===s))),n=t.filter(s=>!s.group.permGroup),a=l.some(s=>s!==h);return p`
      ${this.#v()}
      ${l}
      ${n.map(s=>this.#u(s.group,s.rows))}
      ${t.length||a?h:p`<p class="empty">${o("No permissions match")}</p>`}
    `}}customElements.get("panel-perm-list")||customElements.define("panel-perm-list",$);export{$ as PanelPermList};
