/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as w,html as s,css as x,nothing as m}from"../lit.js";import{tokens as k,resetButton as v,trimLine as p,fieldLabel as g,fieldHint as y,fieldHelp as $,fieldRequired as S,fieldError as E,searchInput as C}from"./theme.js";import"./effwerk-scroll.js";import{stateChanged as f}from"./utils/state.js";import{DASH as q}from"./utils/format.js";import{FormControl as L}from"./utils/formControl.js";import{fieldSpillStyles as z,observeSpill as R}from"./utils/fieldSpill.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-popover.js";import{T as h,subscribe as B,unsubscribe as N}from"./utils/i18n.js";function O(l,e){return String(l.label).toLowerCase().includes(e)||l.sublabel!=null&&String(l.sublabel).toLowerCase().includes(e)?!0:(l.keywords==null?[]:[].concat(l.keywords)).some(r=>String(r).toLowerCase().includes(e))}class P extends L(w){static properties={label:{type:String},hint:{type:String},help:{type:String},required:{type:Boolean},placeholder:{type:String},readonly:{type:Boolean,reflect:!0},error:{type:String},disabled:{type:Boolean,reflect:!0},searchable:{type:Boolean,reflect:!0},searchPlaceholder:{type:String,attribute:"search-placeholder"},maxRows:{type:Number,attribute:"max-rows"},foldRows:{type:Number,attribute:"fold-rows"},options:{attribute:!1},values:{attribute:!1}};static styles=[k,v,z,x`
      :host {
        display: block;
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }
      label {
        ${g}
      }
      /* **放进 effwerk-fieldset columns 时**（字段组把宿主变成跨三行的 subgrid）：标签在第 1 行、贴着行底（同 effwerk-select）；
         框连同说明、错误（.control）从第 2 行顶上往下摆，选得多、框长高时同排照旧**顶部对齐**（见 utils/fieldSpill.js）。
         以前宿主上的 contain 让 subgrid 失效，多出的高度平分进三行，同排下拉的标签被推到中间、说明被推到最底下。 */
      label {
        grid-row: 1;
        align-self: end;
      }
      .control {
        /* **宽度由容器给，不许反过来去撑容器**（contain: inline-size；修订 402 以前写在宿主上）。

           收起态是 flex-wrap 的标签区，换行只在「被给定宽度」之后才发生；
           作为**固有宽度**它报的仍旧是「所有选中标签排成一行」（max-content，实测 630）
           和「最长那一个标签」（min-content，实测 412 —— 已经超过面板内容框的 390）。
           放进任何「宽度跟着内容走」的容器里就会被它顶宽 —— effwerk-page 正是这种
           （420 起、660 封顶）：**选得越多面板越宽**，实测 420 → 599 → 660。加上这条之后面板恒 420，标签按设计换行。

           写在这一层而不是宿主上：宿主上的 containment 会让字段组的 subgrid 失效（见上一条）。
           ⚠ 代价照旧：**不能放进 shrink-to-fit 的容器里**（浮动、inline-block、fit-content 的父级），
           那种地方框的宽度只剩标签那么宽。（反引号在 css 模板里会截断字符串，注释里别写。） */
        contain: inline-size;
        /* 浮层的 .panel 按它定宽（100cqi，见 .panel） */
        container-type: inline-size;
      }
      .hint {
        ${y}
      }
      .required {
        ${S}
      }

      effwerk-popover {
        display: block;
        /* 浮层和收起态等宽、整块盖住，同日期框 */
        --effwerk-popover-min-width: 100%;
      }

      /* 收起态：标签铺在框里，装不下就换行把框撑高（不裁、不滚） */
      .box {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        width: 100%;
        min-height: 42px;
        /* 标签四周统一离框 5（用户要的：以前左 10、上下 5，看着不统一）；
           右边让出那颗 ⌃⌄（8 + 间距 6）：它不参与换行，见下面 .box effwerk-icon */
        position: relative;
        padding: 5px 24px 5px 5px;
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        color: var(--effwerk-text);
        /* 字号跟下拉同一个变量：默认 14，要别的（顶栏那种 16）从外面给 */
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: 1;
        text-align: left;
      }
      .placeholder {
        flex: 1 1 auto;
        /* 占位文字照旧离框左边 10，和 effwerk-input 的文字对齐（框的左内边距是 5） */
        margin-left: 5px;
        color: var(--effwerk-text-placeholder);
      }
      .placeholder > span {
        /* 本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine）；原来的 trimTextBox 写在行内的 span 上，一直没有起作用 */
        display: block;
        ${p}
      }
      .box effwerk-icon {
        /* 同 effwerk-select：设计稿实测 8 × 14，不是 20 见方 */
        --effwerk-icon-width: 8px;
        --effwerk-icon-height: 14px;
        /* **不参与标签的换行**：以前它是标签区里最后一个 flex 项，标签刚好排满一行时
           只有它被挤到下一行，框白白多出一行（310 宽实测 42 → 62）。改成贴在右边让出来的那一格里，
           竖直对齐最后一行标签的中线（内边距 5 + 标签 30 的一半 - 图标 14 的一半 = 13） */
        position: absolute;
        right: 10px;
        bottom: 13px;
        color: var(--effwerk-text);
      }
      /* 只读：不可点击的控件没有描边，也不给那个展开箭头 */
      :host([readonly]) .box {
        padding-right: 5px;
        border-color: transparent;
        background: var(--effwerk-fill-input);
        cursor: default;
      }
      :host([disabled]) .box, :host(:disabled) .box {
        background: var(--effwerk-fill-input);
        opacity: 0.55;
        cursor: default;
      }
      /* 只读 / 禁用时框本身就是 #EEEEEE，标签再用同一个灰就糊成一片 ——
         换成标签那档的 #E5E5E5（同「每月 1 日」那种灰底标签），才看得出一颗一颗。 */
      :host([readonly]) .box .chip,
      :host([disabled]) .box .chip, :host(:disabled) .box .chip {
        background: var(--effwerk-fill-tag);
      }

      /* 标签。收起态里是纯灰底；浮层里没选中的是白底描边，选中的深色实底 + 前面一个 ✕ */
      .chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        height: 30px;
        padding: 0 10px;
        border: 1px solid transparent;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-input);
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 1;
        white-space: nowrap;
        /* **长标签不许把框撑破**（320 的屏上客户全名一个标签就 300 宽）：封到框的内容宽
           （收起态右边那颗 ⌃⌄ 的位置已经由框的右内边距让出来），文字省略号。装得下时一点不变 */
        max-width: 100%;
      }
      .chip > span {
        /* 不裁切，按字体上下沿居中、行高 1（用户在 iPhone 上比过定的）：
           trimTextBox 按大写字母高度和基线裁，苹方的汉字比这个范围靠下，标签里的字偏下约 1px。
           本机没有 Arial（Android、Linux）时才裁（theme.js 的 trimLine） */
        ${p}
        /* 只横向裁、纵向不裁：纵向也裁会把降部贴着框底削平 */
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
      }
      /* 收起态排不下的标签（fold-rows）：由 #fold() 按实际排版逐个打标，不画 */
      .box > .chip.folded {
        display: none;
      }
      /* 「+N」：同一颗灰底标签，字用次要色，看得出不是一个选中的值 */
      .box > .chip.more {
        flex: none;
        color: var(--effwerk-text-muted);
      }
      .chip effwerk-icon {
        --effwerk-icon-width: 10px;
        --effwerk-icon-height: 10px;
        margin: 0;
        color: var(--effwerk-text-muted);
      }

      /* 浮层：长相同下拉的展开态 */
      .panel {
        box-sizing: border-box;
        /* **和收起态等宽**：浮层在顶层里，可用宽度是整个视口，
           一片横排的标签按 max-content 摊成一行（实测 378 宽的框，浮层 948–1272、超出视口）。
           100cqi = .control（它的 container-type）的内容宽，标签照设计在这个宽度里换行 */
        width: 100cqi;
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
      }
      .search {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 42px;
        padding: 0 10px;
        border-bottom: 1px solid var(--effwerk-border-soft);
      }
      .search effwerk-icon {
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        color: var(--effwerk-icon);
      }
      .search input {
        ${C}
      }
      .search input::placeholder {
        color: var(--effwerk-text-placeholder);
      }

      /* 标签区：最多 max-rows 行，超了滚。
         一行的高度 = 标签 30 + 缝 8，所以 N 行 = N × 38 - 8 + 上下内边距 20。 */
      .options {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        box-sizing: border-box;
        padding: 10px;
      }
      /* **滚的是 effwerk-scroll**（项目里所有滚动都走它，见 docs/COMPONENTS.md），高度封在它身上 */
      .scroll {
        max-height: calc(var(--effwerk-multi-max-rows, 5) * 38px - 8px + 20px);
      }
      /* 没选中的：白底 + 描边；选中的：深色实底 + ✕（规则写在后面，压过未选中） */
      .options .chip {
        border-color: var(--effwerk-border-button);
        background: var(--effwerk-surface);
        /* 列表项一律 default（resetButton 给按钮的是 pointer，这里压回来） */
        cursor: default;
      }
      /* 禁用的项不跟悬停变 */
      @media (hover: hover) and (pointer: fine) {
        .options .chip:hover:not(:disabled) {
          background: var(--effwerk-fill-hover);
        }
      }
      /* 选中的：深色实底 + 反色字（深色模式反过来：浅底深字），组件库修订 329（用户从 5 个方案里选 B）。
         以前是 #EEEEEE 灰底，和白底描边的没选中的差得不明显。底色就是正文色、字是反色，不另加色值；
         悬停往反色里掺一点（浅色下浅一档、深色下深一档） */
      .options .chip[aria-selected='true'] {
        border-color: transparent;
        background: var(--effwerk-text);
        color: var(--effwerk-text-inverse);
      }
      @media (hover: hover) and (pointer: fine) {
        .options .chip[aria-selected='true']:hover:not(:disabled) {
          background: color-mix(in srgb, var(--effwerk-text), var(--effwerk-text-inverse) 15%);
        }
      }
      .options .chip[aria-selected='true'] effwerk-icon {
        color: var(--effwerk-text-inverse);
      }
      .options .chip[aria-selected='true'] .two > .sub {
        color: color-mix(in srgb, var(--effwerk-text-inverse) 75%, transparent);
      }
      /* 选中又禁用的（点不掉）：整颗淡到一半，看得出是选中的、又和能点的分得开；
         只把字换成占位色的话深底上的字发灰、✕ 照旧亮白，和能点的几乎一样 */
      .options .chip[aria-selected='true']:disabled {
        color: var(--effwerk-text-inverse);
        opacity: 0.45;
      }
      .options .chip:disabled {
        color: var(--effwerk-text-placeholder);
        cursor: default;
      }
      /* 带副标签的选项：一行一项、两行字。一行 = 项 50 + 缝 6，
         所以 max-rows 行 = N × 56 - 6 + 上下内边距 20 */
      .options.two-line {
        flex-direction: column;
        flex-wrap: nowrap;
        gap: 6px;
      }
      .scroll.two-line {
        max-height: calc(var(--effwerk-multi-max-rows, 5) * 56px - 6px + 20px);
      }
      .options.two-line .chip {
        width: 100%;
        height: 50px;
        padding: 0 12px;
        gap: 10px;
      }
      .chip > .two {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
        overflow: visible;
        text-box: none;
        text-align: left;
      }
      .two > span {
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        white-space: nowrap;
        /* 不裁切，按字体上下沿居中、行高 1（用户在 iPhone 上比过定的）：
           trimTextBox 按大写字母高度和基线裁，苹方的汉字比这个范围靠下，标签里的字偏下约 1px。
           本机没有 Arial（Android、Linux）时才裁（theme.js 的 trimLine） */
        ${p}
      }
      .two > .sub {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      .chip:disabled .two > .sub {
        color: var(--effwerk-text-placeholder);
      }
      .empty {
        padding: 10px;
        color: var(--effwerk-text-muted);
        font-size: 14px;
      }
      /* 错误态：红框 + 框下面一行 12px 红字，同 effwerk-input 一份规格。
         提交时必填没填由 utils/formControl.js 亮出来，外面也能直接给 error */
      .box.is-error {
        border-color: var(--effwerk-red);
      }
      .help-text {
        ${$}
      }
      .error {
        ${E}
      }

      /* 开着、浮层盖住框时框里的标签整个不画，框恒 42（见 #open 那条注释）；
         浮层整块浮到字段上方时（effwerk-popover 的 floating-above）框露在外面，标签照画 */
      effwerk-popover[open]:not([floating-above]) > .box > :is(.chip, .placeholder) {
        display: none;
      }
    `];#o;get#e(){return this.#o}set#e(e){const t=this.#o;this.#o=e,f(this,"#open",t,e)}#l;get#t(){return this.#l}set#t(e){const t=this.#l;this.#l=e,f(this,"#query",t,e)}#a;get#i(){return this.#a}set#i(e){const t=this.#a;this.#a=e,f(this,"#ordered",t,e)}#n;get#r(){return this.#n}set#r(e){const t=this.#n;this.#n=e,f(this,"#unfolded",t,e)}#f;#s;#h=-1;constructor(){super(),this.foldRows=2,this.#r=!1,this.label="",this.hint="",this.help="",this.required=!1,this.placeholder="",this.readonly=!1,this.disabled=!1,this.error="",this.searchPlaceholder="",this.maxRows=5,this.options=[],this.values=[],this.#e=!1,this.#t="",this.#i=null}updated(e){e.has("maxRows")&&this.style.setProperty("--effwerk-multi-max-rows",String(Math.max(1,this.maxRows||5))),e.has("readonly")&&!this.readonly&&(this.#r=!1),this.#d()}#p(){if(getComputedStyle(this).display!=="grid"||!this.parentElement)return!0;const e=this.getBoundingClientRect().top;return![...this.parentElement.children].some(t=>{if(t===this)return!1;const r=t.getBoundingClientRect();return r.height>0&&Math.abs(r.top-e)<1})}#d(){const e=this.renderRoot?.querySelector(".box");if(!e)return;const t=e.querySelector(".chip.more"),r=[...e.querySelectorAll(".chip:not(.more)")];for(const o of r)o.classList.remove("folded");if(!t)return;t.classList.add("folded");const i=Math.max(0,Math.floor(this.foldRows??0));if(!i||this.#r||r.length<2||this.#p())return;const a=r.map(o=>o.offsetTop),u=[...new Set(a)].sort((o,n)=>o-n);if(u.length<=i)return;const d=u[i-1],c=r.filter((o,n)=>a[n]<=d);r.forEach((o,n)=>a[n]>d&&o.classList.add("folded")),t.classList.remove("folded");const b=()=>t.firstElementChild.textContent=`+${r.length-c.length}`;for(b();t.offsetTop>d&&c.length>1;)c.pop().classList.add("folded"),b()}#u(e){const{key:t}=e;!this.#e||!this.#c||t.length!==1||t===" "||e.altKey||e.ctrlKey||e.metaKey||this.renderRoot.querySelector(".search input")?.focus()}get formValue(){return[...this.values??[]].sort()}set formValue(e){this.values=e}focus(e){this.renderRoot?.querySelector(".box")?.focus(e)}get selectedOptions(){return this.options.filter(e=>this.values.includes(e.value))}#b(){const e=this.options.filter(r=>this.values.includes(r.value)),t=this.options.filter(r=>!this.values.includes(r.value));this.#i=[...e,...t]}get#c(){return this.searchable??this.options.length>10}get visibleOptions(){const e=this.#i&&this.#i.length===this.options.length?this.#i:this.options,t=this.#c?this.#t.trim().toLowerCase():"";return t?e.filter(r=>O(r,t)):e}#w(){this.readonly||this.isDisabled||(this.#e=!this.#e,this.#e&&(this.#t="",this.#b()))}#x(e){if(e.disabled)return;const t=!this.values.includes(e.value);this.values=t?[...this.values,e.value]:this.values.filter(r=>r!==e.value),this.error="",this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{values:this.values,value:e.value,selected:t},bubbles:!0,composed:!0}))}#m(){return s`
      <div class="search">
        <effwerk-icon name="manage_search"></effwerk-icon>
        <input
          type="text"
          .value=${this.#t}
          placeholder=${this.searchPlaceholder||h("Type a keyword")}
          aria-label=${h("Search options")}
          autocomplete="off"
          @input=${e=>this.#t=e.target.value}
        />
        ${this.#t?s`
              <effwerk-icon-button
                icon="close"
                tone="plain"
                size="24"
                icon-size="14"
                label=${h("Clear keyword")}
                @click=${()=>{this.#t="",this.renderRoot.querySelector(".search input")?.focus()}}
              ></effwerk-icon-button>
            `:""}
      </div>
    `}connectedCallback(){super.connectedCallback(),B(this),this.#s=new ResizeObserver(()=>{this.clientWidth!==this.#h&&(this.#h=this.clientWidth,this.#d())}),this.#s.observe(this),this.#f=R(this),document.fonts?.ready.then(()=>this.isConnected&&this.#d())}disconnectedCallback(){super.disconnectedCallback(),N(this),this.#s?.disconnect(),this.#s=null,this.#f?.(),this.#f=null,this.#h=-1}render(){const e=this.selectedOptions,t=this.visibleOptions,r=this.options.some(i=>i.sublabel)?"two-line":"";return s`
      ${this.label?s`<label>
            ${this.required&&!this.readonly?s`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?s`<span class="hint">${this.hint}</span>`:""}
          </label>`:""}

      <div class="control">
      <effwerk-popover
        placement="cover-start"
        .field=${this.label?this:null}
        ?open=${this.#e}
        ?disabled=${this.readonly||this.isDisabled}
        @effwerk-close=${i=>{i.stopPropagation(),this.#e=!1}}
      >
        <button
          slot="anchor"
          class="box ${this.shownError?"is-error":""}"
          ?disabled=${this.isDisabled}
          aria-invalid=${this.shownError?"true":"false"}
          aria-haspopup="listbox"
          aria-expanded=${this.#e||this.#r?"true":"false"}
          aria-label=${this.label||m}
          @click=${i=>{i.stopPropagation(),this.readonly&&!this.isDisabled&&(this.#r||this.renderRoot.querySelector(".box > .more:not(.folded)"))&&(this.#r=!this.#r),this.#w()}}
          @keydown=${this.#u}
        >
          ${e.length?s`${e.map(i=>s`<span class="chip"><span>${i.label}</span></span>`)}<span
                    class="chip more folded"
                    ><span></span
                  ></span>`:s`<span class="placeholder"><span>${this.placeholder}</span></span>`}
          ${this.readonly?"":s`<effwerk-icon name="unfold_more"></effwerk-icon>`}
        </button>

        <div class="panel">
          ${this.#c?this.#m():""}
          <effwerk-scroll class="scroll ${r}" axis="y">
            <div class="options ${r}" role="listbox" aria-multiselectable="true">
              ${t.length===0?s`<div class="empty">${h("No matches")}</div>`:""}
              ${t.map(i=>{const a=this.values.includes(i.value);return s`
                  <button
                    class="chip"
                    role="option"
                    aria-selected=${a?"true":"false"}
                    ?disabled=${i.disabled}
                    @click=${()=>this.#x(i)}
                  >
                    ${a&&!r?s`<effwerk-icon name="close"></effwerk-icon>`:""}
                    ${i.sublabel?s`<span class="two"><span>${i.label}</span> <span class="sub">${i.sublabel}</span></span>`:s`<span>${i.label}</span>`}
                  </button>
                `})}
            </div>
          </effwerk-scroll>
        </div>
      </effwerk-popover>
      ${this.help?s`<p class="help-text">${this.help}</p>`:""}
      ${this.shownError?s`<p class="error" role="alert">${q} ${this.shownError}</p>`:""}
      </div>
      <i class="spill" aria-hidden="true"></i>
    `}}customElements.get("effwerk-multi-select")||customElements.define("effwerk-multi-select",P);export{P as EffwerkMultiSelect};
