/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as u,html as h,css as p,nothing as d}from"../lit.js";import{tokens as b}from"./theme.js";import{stateChanged as m}from"./utils/state.js";import{subscribe as g,unsubscribe as w}from"./utils/i18n.js";import"./effwerk-legend.js";import{layoutScale as x}from"./utils/motion.js";class y extends u{static properties={label:{type:String},labelNote:{type:String,attribute:"label-note"},inline:{type:Boolean,reflect:!0},columns:{type:Number},itemMin:{type:Number,attribute:"item-min"}};static styles=[b,p`
      /* 容器查询的锚点放在 :host 上，不能放 .box —— 容器查不到自己，
         规则只对容器的**后代**生效。判断的是框的宽度，不是屏幕宽度：
         同一个组件可能出现在 420 的面板里，也可能在 690 的卡片里。 */
      :host {
        display: block;
      }
      /* 容器查询的锚点只给「自动排」那一路。
         **container-type 隐含 contain: inline-size，元素的宽度就不再受内容影响** ——
         inline 那一路要靠内容把外面的面板撑开，所以它不能挂容器查询。 */
      :host(:not([inline])) {
        container-type: inline-size;
      }
      /* **没组名就不画框** —— 一个没有标题的描边框只是多一层框，
         它此时的作用只剩「把这几个字段排在一起」，那就只当排版容器用。 */
      :host(:not([data-legend])) .box {
        padding: 0;
        border: 0;
      }
      .box {
        /* 网格而不是 flex-wrap：换行之后每一列还是等宽的。
           flex 换行时最后一个会把整行吃掉（420 的面板上就是 188 / 188 / 390），
           三个字段看着一大两小。 */
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(var(--effwerk-fieldset-basis, 170px), 1fr));
    gap: 15px;
        box-sizing: border-box;
        padding: 14px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
      }
      /* min-width: 0 是关键 —— 不写的话网格项的最小尺寸是内容宽度，
         窄屏上字段撑不下去就把框顶出横向滚动条。 */
      ::slotted(*) {
        min-width: 0;
      }
      /* inline 排法：**每个成员按自己的实际宽度**，放不下就换行。
         用 flex 而不是 grid —— 固定列数排不成「宽度各随内容」，
         auto-fit 又在算 max-content 时只按一列算，外面 fit-content 的面板撑不开。

         梯子于是变成：
           1. 位置够   每个取 max(下限 150, 自己的内容宽)，面板被撑到刚好装下一行
           2. 位置不够 换行（flex-wrap），面板不超过视口
         中间不再「压窄成 100」—— 压窄就意味着标签要折行，那条已经不要了。 */
      :host([inline]) .box {
        display: flex;
        flex-wrap: wrap;
      }
      :host([inline]) ::slotted(*) {
        flex: 0 0 auto;
        min-width: var(--effwerk-fieldset-item-min, 150px);
      }
      /* 复选框、写了 fit 的开关本来就按文字的宽度：不给 150 的下限，挨着排、之间就是缝 15（组里的间距统一） */
      :host([inline]) ::slotted(effwerk-checkbox),
      :host([inline]) ::slotted(effwerk-switch[fit]) {
        min-width: 0;
      }

      /* 三个及以上封顶 200：框一宽，三个字段不该跟着摊到 260 那么肥。
         **只在框装得下 3 × 200 + 2 × 15 = 630 时才封**（加上左右内边距 14 和描边 1
         就是 :host 的 660）—— 更窄的时候字段已经换行了，还卡着 200 只会让它填不满整行。 */
      @container (min-width: 660px) {
        :host([data-cols='many']) .box:not(.columns) {
          grid-template-columns: repeat(
            auto-fit,
            minmax(var(--effwerk-fieldset-basis, 170px), var(--effwerk-fieldset-max, 200px))
          );
        }
      }

      /* ── 固定列数（columns）──
         上面「三个及以上封顶 200」那条排除了 .columns（它的 :host(...) 选择器比这里的特异性高，不排除就把这里压掉）。 */
      .box.columns {
        grid-template-columns: repeat(var(--effwerk-fieldset-columns), minmax(0, 1fr));
        /* 行距不用 row-gap：字段是跨三行的 subgrid，父网格的 15 会被拆进字段内部（实测排与排之间成了 22.5）。
           改由每个字段底下的 15（见下面 margin-bottom）给，最后一排多出来的那 15 由这里抵掉：
           有框时顶替下内边距（15 ≈ 14），没框时由宿主的负外边距收回。 */
        row-gap: 0;
        padding-bottom: 0;
      }
      :host(:not([data-legend])) .box.columns {
        margin-bottom: -15px;
      }
      /* 每个字段跨三行、用 subgrid 继承这三行：同一排的标签行、控件行、下方那行各自一样高，
         标签折成两行时同排的控件一起往下。行内不要 15 的间距（标签和框之间照旧是标签自己的 2）。
         标签「放不下才折行」的两个变量从这里传进字段（theme.js 的 fieldLabel）；
         下拉铺满格子（固定宽度那一档，RULES §4 版式第 9 条）。
         列写成 minmax(0, 1fr)：缺省的隐式列是 auto，字段里没有空格的长内容（多行文本框里的长网址）
         会按最长的那个词把框撑出格子、整个面板横滚；给 0 的下限后框就是格子那么宽，长内容在框里折行（同 effwerk-readout）。 */
      .box.columns ::slotted(*) {
        display: grid;
        grid-row: span 3;
        grid-template-rows: subgrid;
        grid-template-columns: minmax(0, 1fr);
        row-gap: 0;
        /* subgrid 的外边距算进它边上的那一行：底下的 15 就是排与排之间的距离 */
        margin-bottom: 15px;
        --effwerk-field-label-white-space: normal;
        --effwerk-field-label-wrap: wrap;
        --effwerk-select-width: 100%;
      }
      /* 框窄到 N 列放不下（每格不到 --effwerk-fieldset-item-min）时少一列（列数由 #fit 算好写进 --effwerk-fieldset-columns）：
         跨列的写在行内 style 上，少了列时它会撑出隐式列、把框顶宽，所以一律铺满整行；
         这里要 !important 才压得过（影子树里的 !important 优先于外面的普通声明）。 */
      .box.columns.reduced ::slotted([style*='grid-column']),
      .box.columns ::slotted([data-full-row]) {
        grid-column: 1 / -1 !important;
      }
    `];#o;#t=null;#i=null;#l=0;#n=null;get#e(){return this.#n}set#e(t){const e=this.#n;this.#n=t,m(this,"#fit",e,t)}#r;get#s(){return this.#r}set#s(t){const e=this.#r;this.#r=t,m(this,"#count",e,t)}constructor(){super(),this.label="",this.labelNote="",this.inline=!1,this.columns=0,this.itemMin=0,this.#s=0,this.#o=!1}updated(t){t.has("label")&&this.#f(),this.#c(),this.#a()}#a(){if(!this.#t)return;const t=this.renderRoot.querySelector(".box.columns");cancelAnimationFrame(this.#l),this.#l=requestAnimationFrame(()=>t.isConnected&&this.#h(t))}disconnectedCallback(){super.disconnectedCallback(),w(this),this.#t?.disconnect(),this.#t=null,this.#i?.disconnect(),this.#i=null,cancelAnimationFrame(this.#l)}connectedCallback(){super.connectedCallback(),g(this),this.#i=new MutationObserver(t=>{t.some(e=>e.target.parentElement===this)&&this.requestUpdate()}),this.#i.observe(this,{subtree:!0,attributes:!0,attributeFilter:["fit","style","full-row-below"]}),this.hasUpdated&&this.#c()}#c(){const t=this.renderRoot?.querySelector(".box.columns");if(!t){this.#t?.disconnect(),this.#t=null;return}this.#t||(this.#t=new ResizeObserver(()=>this.#a()),this.#t.observe(t))}#h(t){const e=getComputedStyle(t),i=t.clientWidth-parseFloat(e.paddingLeft)-parseFloat(e.paddingRight),s=parseFloat(e.columnGap)||15,n=this.itemMin>0?this.itemMin:parseFloat(getComputedStyle(this).getPropertyValue("--effwerk-fieldset-item-min"))||150,o=Math.max(n,this.#d()),l=Math.max(1,Math.floor((i+s)/(o+s)));l!==this.#e&&(this.#e=l),this.#m(i,s)}#f(t){const e=t?t.assignedElements().length>0:this.#o;this.#o=e,this.label||e?this.setAttribute("data-legend",""):this.removeAttribute("data-legend")}#d(){const t=this.renderRoot.querySelector(".box slot");let e=0;const i=x(this);for(const s of t?.assignedElements()??[]){const n=s.shadowRoot,o=n?.querySelector("label")??n?.querySelector("effwerk-input")?.shadowRoot?.querySelector("label")??(s.localName==="effwerk-readout"?n?.querySelector(".label"):null);if(!o)continue;const l=o.getAttribute("style");o.style.setProperty("white-space","nowrap"),o.style.setProperty("flex-wrap","nowrap"),o.style.setProperty("width","max-content");const r=o.getBoundingClientRect().width/i+(parseFloat(getComputedStyle(o).marginLeft)||0);l===null?o.removeAttribute("style"):o.setAttribute("style",l),e=Math.max(e,Math.ceil(r))}return e}#m(t,e){const i=Math.floor(this.columns),s=this.#e?Math.min(i,this.#e):i,n=(t-e*(s-1))/s;let o=!1;for(const l of this.children){if(l.slot)continue;const r=Math.max(l.fieldMinWidth||0,parseFloat(l.getAttribute("full-row-below"))||0);let a=!1;if(r>0&&s>1){const f=/span\s+(\d+)/.exec(l.style.gridColumn||""),c=l.style.gridColumn?f&&s===i?Math.min(+f[1],s):s:1;a=c<s&&r>n*c+e*(c-1)}l.hasAttribute("data-full-row")!==a&&(l.toggleAttribute("data-full-row",a),o=!0)}o&&this.requestUpdate()}#u(t){this.#f(t.target)}#p(t){this.#s=t.target.assignedElements().length,this.#s>=3?this.setAttribute("data-cols","many"):this.removeAttribute("data-cols"),this.requestUpdate(),this.#a()}#b(t){if(t<1)return"";const e=new Array(t).fill(null);let i=0;for(const n of this.children){if(n.slot)continue;const o=/span\s+(\d+)/.exec(n.style.gridColumn||""),l=n.hasAttribute("data-full-row")?t:n.style.gridColumn?o&&t===Math.floor(this.columns)?Math.min(+o[1],t):t:1;if(i+l>t&&(i=0),l===1){const r=n.localName==="effwerk-switch"&&n.hasAttribute("fit");e[i]=(e[i]??!0)&&r}i=(i+l)%t}if(!e.some(Boolean))return"";const s=e.map(n=>n?"max-content":"minmax(0, 1fr)");return e.every(Boolean)&&(s[t-1]="minmax(0, 1fr)"),s.join(" ")}render(){const t=!this.inline&&this.columns>0?Math.floor(this.columns):0,e=t&&this.#e?Math.min(t,this.#e):t,i=t?this.#b(e):"";return h`
      <slot name="legend" @slotchange=${this.#u}>
        ${this.label?h`<effwerk-legend note=${this.labelNote||d}>${this.label}</effwerk-legend>`:""}
      </slot>
      <div
        class="box ${t?"columns":""} ${e<t?"reduced":""}"
        style=${t?"--effwerk-fieldset-columns:"+e+(i?";grid-template-columns:"+i:""):""}
        role="group"
        aria-label=${this.label||d}
      >
        <slot @slotchange=${this.#p}></slot>
      </div>
    `}}customElements.get("effwerk-fieldset")||customElements.define("effwerk-fieldset",y);export{y as EffwerkFieldset};
