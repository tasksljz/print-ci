/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as R,html as i,css as q,nothing as p}from"../lit.js";import{tokens as C,resetButton as B,trimTextBox as D,fieldLabel as E,fieldHint as M,fieldHelp as A,fieldRequired as Y,fieldError as P,pickerBox as T}from"./theme.js";import{DASH as z,dayMask as I,formatIsoDay as b}from"./utils/format.js";import{isoOf as k,leadDays as L,monthTitle as O,partsOf as n,shiftMonth as $,todayIso as F,weekdays as H}from"./utils/calendar.js";import{stateChanged as u}from"./utils/state.js";import{FormControl as N}from"./utils/formControl.js";import"./effwerk-icon-button.js";import"./effwerk-popover.js";import"./effwerk-select.js";import"./effwerk-scroll.js";import"./effwerk-icon.js";import{T as m,subscribe as W,unsubscribe as U}from"./utils/i18n.js";function S(c,e){const t=L(c,e),r=new Date(c,e,0).getDate();return{lead:t,days:r,rows:Math.ceil((t+r)/7)}}const y=(c,e)=>`${c}-${String(e).padStart(2,"0")}`;function V(c,e){const t=n(c),r=new Date(t.year,t.month-1,t.day+e);return k(r.getFullYear(),r.getMonth()+1,r.getDate())}const x=34,ie=34;class j extends N(R){static properties={label:{type:String},ariaLabel:{type:String,attribute:"aria-label"},hint:{type:String},help:{type:String},required:{type:Boolean},value:{attribute:!1},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},error:{type:String},min:{type:String},max:{type:String},presets:{attribute:!1},pastYears:{type:Number,attribute:"past-years"},futureYears:{type:Number,attribute:"future-years"},today:{type:String},fit:{type:Boolean,reflect:!0}};static styles=[C,B,q`
      :host {
        display: block;
        font-family: var(--effwerk-font);
      }
      /* 整个字段（label / 框 / 说明）放在浮层的 anchor 里：effwerk-fieldset 的 columns 里接着做一层 subgrid、占满三行，
         label / 框 / 说明各落一行，和同排的字段对齐（同 effwerk-date-input 里那个输入框）；不在那种网格里时从上往下排 */
      .field {
        display: grid;
        grid-template-rows: inherit;
        grid-row: 1 / -1;
      }
      label {
        ${E}
        grid-row: 1;
        align-self: end;
      }
      /* ✳ 同 effwerk-select：画布 14 得到 10 的字形，外框锁到 10 × 10 */
      .required {
        ${Y}
      }
      .hint {
        ${M}
      }
      /* 框：同表单里的 effwerk-input / effwerk-select（42 高、白底、1px 描边、圆角 3） */
      .box {
        ${T}
      }
      .box:focus-visible,
      :host([data-open]) .box {
        border-color: var(--effwerk-border-focus);
        outline: none;
      }
      .box.empty .day-text {
        color: var(--effwerk-text-placeholder);
      }
      .box .sep {
        flex: none;
        color: var(--effwerk-text-muted);
        --effwerk-icon-size: 18px;
      }
      /* 框按格子的宽，不按里面的内容撑开：原来两个日子 + 图标的单行宽（中文掩码约 280）就是框的最小宽，
         手机上的两列字段组、320 屏上的一列里框伸出面板右边。现在框（和外面的 .field）最小宽 0，内容窄了在框里收：
         日历图标放不下就整个换到第二行、被框裁掉（框可以折行、只有一行高；点框照样打开），不画半个图标；
         两个日子（.days，一个整体）也放不下才截成省略号。.days 和框里那一行一样高（40）、自己竖向居中，所以折行时也在正中。
         effwerk-fieldset 的 columns 按 fieldMinWidth（不含日历图标的单行宽）让它铺满整行，所以字段组里一般截不到日子 */
      .field,
      .box {
        min-width: 0;
      }
      .box {
        flex-wrap: wrap;
        align-content: flex-start;
        row-gap: 0;
        overflow: hidden;
      }
      .box .days {
        flex: 0 1 auto;
        display: flex;
        align-items: center;
        gap: 8px;
        min-width: 0;
        height: 40px;
      }
      .box .day-text {
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* fit：宽度随内容走（同 effwerk-select 的自动宽度那一档）—— 一行里只有它、不用和谁对齐时用（工具条、卡片头这类横排）。
         宿主变成行内块，框按「日子 图标 日子 + 日历图标」的宽；中间不再留空、日历图标紧跟在后面隔 8。
         浮层照旧至少和框一样宽，日历自己 256 起，所以框窄时浮层比框宽 */
      /* 宽度写死成 fit-content：放进竖排 flex（effwerk-page 的 .content、表单的字段区）时 align-items: stretch 也拉不满它，
         调用方不用再补 align-self（effwerk-select 的自动宽度那档要补，RULES §4 版式第 9 条）；max-width 不让它顶出容器 */
      :host([fit]) {
        display: inline-block;
        width: fit-content;
        max-width: 100%;
        vertical-align: top;
      }
      :host([fit]) .box {
        width: auto;
      }
      /* 日历图标推到最右（原来在它前面放一个 flex: 1 的空 span，多占一个 8 的 gap）；fit 那档框随内容宽、自然紧跟在后面隔 8。
         框窄了它整个换到第二行、被裁掉（见上面「框按格子的宽」） */
      .box .cal {
        flex: none;
        align-self: center;
        margin-left: auto;
      }
      .box.is-error {
        border-color: var(--effwerk-red);
      }
      /* 只读：灰底无描边、不能点（带描边的才是能点的）；禁用：灰底留描边、整块压灰（同 effwerk-input） */
      :host([readonly]) .box {
        border-color: transparent;
        background: var(--effwerk-fill-input);
        cursor: default;
      }
      .box:disabled {
        background: var(--effwerk-fill-input);
        opacity: 0.55;
        cursor: default;
      }
      .below {
        grid-row: 3;
      }
      .help-text {
        ${A}
      }
      .error {
        ${P}
      }
      /* 框不超过 360 时和框等宽、整块盖住；更宽时停在 360、右上角对齐压在日历图标上（同 effwerk-date-input）。
         自己的触发器（anchor 槽，effwerk-filter 的日期段）照旧和它等宽、左上角对齐 */
      effwerk-popover {
        --effwerk-popover-min-width: min(100%, 360px);
      }
      effwerk-popover.own-anchor {
        --effwerk-popover-min-width: 100%;
      }

      /* 浮层里那一块（不叫 .panel：effwerk-popover 自己的浮层就叫 panel）：同 effwerk-calendar（下拉展开态那一套：底、1px 描边、圆角 3、内边距 10） */
      .picker {
        display: flex;
        flex-direction: column;
        gap: 10px;
        box-sizing: border-box;
        min-width: 256px;
        padding: 10px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-field);
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }
      .head {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .head .grow {
        flex: 1 1 auto;
      }

      /* 快捷选项：一排小按钮，窄了就折行（不横滚：几项而已，折一行比藏起来好找） */
      .presets {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      .preset {
        height: 28px;
        padding: 0 10px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill);
        color: var(--effwerk-text);
        font-size: 13px;
        cursor: pointer;
      }
      .preset[aria-pressed='true'] {
        background: var(--effwerk-fill-pressed);
      }
      .preset:disabled {
        color: var(--effwerk-text-placeholder);
        cursor: default;
      }
      @media (hover: hover) and (pointer: fine) {
        .preset:not(:disabled):not([aria-pressed='true']):hover {
          background: var(--effwerk-fill-selected);
        }
      }

      /* 7 列 32 起、跟着面板宽度长（同 effwerk-calendar 的 .grid） */
      .weekdays,
      .grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(32px, 1fr));
        gap: 2px;
      }
      .weekday {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 24px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      .weekday > span,
      .day > span {
        ${D}
      }

      /* 高度封在宿主上，里面那层自己滚（effwerk-scroll 文件头）；display 别覆盖，宿主得是它自己的竖排 flex */
      /* 竖条不压日子格（使用方反馈）：列表往右伸进面板的内边距里（-10），里面的内容右边让出同样的 10，
         条（6 宽、离边 2）就画在这条空当里；日子格的宽度不变，和上面钉着的星期表头照旧一列对一列 */
      effwerk-scroll.months {
        height: min(var(--effwerk-date-range-height, 300px), 45vh);
        margin-right: -10px;
      }
      .months > [role='grid'] {
        padding-right: 10px;
      }
      /* 月与月之间留 20（使用方反馈：6 时上个月最后一排和下个月标题挤在一起，分不清界）。
         吸顶的标题只能停在月份块的内容框里：内容框原来到最后一排的底，标题被推走前会盖住最后一排
         （滚到月底时只剩半个标题、下面一片空，看不到最后一周，使用方反馈）；
         所以日子格往下收一排（-ROW），内容框只到最后一排的顶，标题在最后一排滚上来之前就让开，
         收掉的那一排补进下内边距（20 + ROW），总高不变（没画出来的月份占位照旧） */
      .month {
        padding-bottom: calc(20px + ${x}px);
      }
      .month > .grid {
        margin-bottom: -${x}px;
      }
      /* 月份标题滚到顶上时吸住：底色同面板，压住滚上去的日子格 */
      .title {
        position: sticky;
        top: 0;
        z-index: 1;
        display: flex;
        align-items: center;
        height: 28px;
        margin: 0 0 6px;
        background: var(--effwerk-field);
        color: var(--effwerk-text-muted);
        font-size: 15px;
        font-weight: normal;
      }
      .title > span {
        display: flex;
        align-items: center;
        height: 24px;
        padding: 0 8px;
        border-radius: var(--effwerk-radius);
      }
      /* 正在看的那个月（吸在列表顶上的那个标题）：灰底 pill，同顶上年份下拉的底色（使用方要的）——
         滚着看的时候一眼知道现在在哪个月；滚走了就换成下一个 */
      .title.current > span {
        background: var(--effwerk-fill-stepper);
        color: var(--effwerk-text);
      }
      .day {
        display: flex;
        align-items: center;
        justify-content: center;
        height: 32px;
        border-radius: var(--effwerk-radius);
        font-size: 14px;
        line-height: 1;
      }
      /* 区间里的日子（两头、中间）不接悬停色：悬停规则比 .edge / .in-range 更具体，不排除的话鼠标一停就冲淡成悬停色
         （使用方反馈，同 effwerk-calendar 的选中）。它们照样能点：点一下就是重新选一段的开头 */
      @media (hover: hover) and (pointer: fine) {
        .day:not(:disabled):not(.edge):not(.in-range):hover {
          background: var(--effwerk-fill-hover);
        }
      }
      /* 今天：只把字加粗，不描边、不占底色——描一圈浅边看着像「选中」或「焦点」，叫人困惑（使用方反馈） */
      .day.today {
        font-weight: bold;
      }
      /* 中间的日子是选中色，两头深一档（同按下态的底）（悬停排除了它们，见上） */
      .day.in-range {
        background: var(--effwerk-fill-selected);
      }
      /* 两头：深一档的底 + 一圈深色描边（使用方反馈：只靠底色分不清哪两天是头尾），描边同输入框聚焦时的颜色；
         今天正好是头尾时两样都有（深底、深描边、粗字） */
      .day.edge {
        background: var(--effwerk-fill-pressed);
        box-shadow: inset 0 0 0 1px var(--effwerk-border-focus);
      }
      .day:disabled {
        color: var(--effwerk-text-placeholder);
        cursor: default;
      }
    `];#m;get#t(){return this.#m}set#t(e){const t=this.#m;this.#m=e,u(this,"#open",t,e)}#y;get#e(){return this.#y}set#e(e){const t=this.#y;this.#y=e,u(this,"#start",t,e)}#g;get#a(){return this.#g}set#a(e){const t=this.#g;this.#g=e,u(this,"#hover",t,e)}#w;get#r(){return this.#w}set#r(e){const t=this.#w;this.#w=e,u(this,"#shown",t,e)}#b;get#s(){return this.#b}set#s(e){const t=this.#b;this.#b=e,u(this,"#focusDay",t,e)}#k;get#h(){return this.#k}set#h(e){const t=this.#k;this.#k=e,u(this,"#viewYear",t,e)}#x;get#f(){return this.#x}set#f(e){const t=this.#x;this.#x=e,u(this,"#topMonth",t,e)}#u=null;#d=0;constructor(){super(),this.label="",this.ariaLabel="",this.hint="",this.help="",this.required=!1,this.value=null,this.readonly=!1,this.disabled=!1,this.error="",this.min="",this.max="",this.presets=[],this.pastYears=5,this.futureYears=5,this.today="",this.#t=!1,this.#e="",this.#a="",this.#r=new Set,this.#s="",this.#h=0,this.#f=""}get#n(){const e=this.value?.from,t=this.value?.to;return!n(e)||!n(t)?null:e<=t?{from:e,to:t}:{from:t,to:e}}get#v(){return n(this.today)?this.today:F()}get#o(){return n(this.min)?this.min:""}get#i(){return n(this.max)?this.max:""}#c(e){return(!this.#o||e>=this.#o)&&(!this.#i||e<=this.#i)}get#p(){const e=n(this.#o),t=n(this.#i);let r=n(this.#v).year;e&&r<e.year&&(r=e.year),t&&r>t.year&&(r=t.year);const s=e??{year:r-Math.max(0,this.pastYears),month:1},o=t??{year:r+Math.max(0,this.futureYears),month:12};return{lo:{year:s.year,month:s.month},hi:{year:o.year,month:o.month}}}get#A(){const{lo:e,hi:t}=this.#p,r=[];for(let s=e;s.year*12+s.month<=t.year*12+t.month;s=$(s.year,s.month,1))r.push(s);return r}get formCustomValidity(){const e=this.#n;return e&&this.#o&&e.from<this.#o?m("Not before @{date}",{date:b(this.#o)}):e&&this.#i&&e.to>this.#i?m("Not after @{date}",{date:b(this.#i)}):""}formDataEntries(e){return e?[e.from,e.to]:[]}focus(e){const t=this.renderRoot?.querySelector(".box");if(t){t.focus(e);return}this.renderRoot?.querySelector('slot[name="anchor"]')?.assignedElements({flatten:!0})[0]?.focus(e)}get fieldMinWidth(){const e=this.renderRoot?.querySelector(".box");if(!e)return 0;const t=e.querySelector(".cal"),r=e.getAttribute("style");e.style.setProperty("width","max-content"),t?.style.setProperty("display","none");const s=e.offsetWidth;return t?.style.removeProperty("display"),r===null?e.removeAttribute("style"):e.setAttribute("style",r),s}showPicker(){this.readonly||this.isDisabled||this.#t||this.#l(!0)}get#$(){return!!this.querySelector(':scope > [slot="anchor"]')}updated(e){if(!e.has("#open"))return;if(this.toggleAttribute("data-open",this.#t),!this.#t){this.#R();return}const t=this.renderRoot.querySelector(".field"),r=this.renderRoot.querySelector(".box"),s=this.renderRoot.querySelector("effwerk-popover");if(!s)return;const o=t&&r?r.getBoundingClientRect().top-t.getBoundingClientRect().top:0;s.style.setProperty("--effwerk-popover-cover-top",`${Math.round(o)}px`),s.field=t&&r?this:null,s.reposition(),this.updateComplete.then(async()=>{this.#Y(s),s.reposition(),await this.#S(this.#s,"start"),this.#B(),this.renderRoot.querySelector(`.day[data-iso="${this.#s}"]`)?.focus({preventScroll:!0})})}#Y(e){const t=this.renderRoot.querySelector("effwerk-scroll.months"),r=e.shadowRoot?.querySelector(".layer");if(!t||!r)return;t.style.height="";const s=r.getBoundingClientRect().height,o=t.getBoundingClientRect().height,a=window.visualViewport,d=a?a.offsetTop:0,h=d+(a?a.height:window.innerHeight),f=e.getBoundingClientRect(),l=parseFloat(getComputedStyle(e).getPropertyValue("--effwerk-popover-cover-top"))||0,g=h-8-(f.top+l),w=(e.field?e.field.getBoundingClientRect().top-4:f.bottom)-(d+8);if(s<=g||s<=w)return;const v=o-(s-Math.max(g,w));v>=80&&(t.style.height=`${Math.floor(v)}px`)}#C(e,t){const r=[-1,0,1].map(s=>$(e,t,s)).map(s=>y(s.year,s.month));r.every(s=>this.#r.has(s))||(this.#r=new Set([...this.#r,...r]))}async#S(e,t){const r=n(e);if(!r)return;this.#C(r.year,r.month),await this.updateComplete;const s=this.renderRoot.querySelector("effwerk-scroll.months")?.viewport;if(s){if(t==="start"){const o=this.renderRoot.querySelector(`.month[data-month="${y(r.year,r.month)}"]`);o&&(s.scrollTop+=o.getBoundingClientRect().top-s.getBoundingClientRect().top)}else this.renderRoot.querySelector(`.day[data-iso="${e}"]`)?.scrollIntoView({block:"nearest"});this.#D()}}#B(){this.#R();const e=this.renderRoot.querySelector("effwerk-scroll.months")?.viewport;if(!(!e||typeof IntersectionObserver>"u")){this.#u=new IntersectionObserver(t=>{const r=t.filter(s=>s.isIntersecting).map(s=>s.target.dataset.month);r.some(s=>!this.#r.has(s))&&(this.#r=new Set([...this.#r,...r]))},{root:e,rootMargin:"400px 0px"});for(const t of this.renderRoot.querySelectorAll(".month"))this.#u.observe(t)}}#R(){this.#u?.disconnect(),this.#u=null,cancelAnimationFrame(this.#d),this.#d=0}#D(){const e=this.renderRoot.querySelector("effwerk-scroll.months")?.viewport;if(!e)return;const t=e.getBoundingClientRect().top+1,r=[...this.renderRoot.querySelectorAll(".month")].find(s=>s.getBoundingClientRect().bottom>t);r&&(this.#f=r.dataset.month,this.#h=Number(r.dataset.month.slice(0,4)))}#P(){this.#d||(this.#d=requestAnimationFrame(()=>{this.#d=0,this.#D()}))}#T(e){e.stopPropagation();const t=Number(e.detail.value),{lo:r}=this.#p,s=t===r.year?r.month:1;this.#S(k(t,s,1),"start")}get#z(){const{lo:e,hi:t}=this.#p,r=[];for(let s=e.year;s<=t.year;s++)r.push({value:String(s),label:String(s)});return r}#q(e){const t=this.#n;this.error="",!((t?.from??"")===(e?.from??"")&&(t?.to??"")===(e?.to??""))&&(this.value=e,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:e,error:""},bubbles:!0,composed:!0})))}#I(e){if(!this.#c(e))return;if(this.#s=e,!this.#e){this.#e=e,this.#a="";return}const t=this.#e<=e?{from:this.#e,to:e}:{from:e,to:this.#e};this.#l(!1),this.#q(t)}#L(e){this.#l(!1),this.#q(e.from<=e.to?{from:e.from,to:e.to}:{from:e.to,to:e.from})}#O(){this.#l(!1),this.#q(null)}#F(e){return!!n(e?.from)&&!!n(e?.to)&&this.#c(e.from)&&this.#c(e.to)}#E(e){if(!this.#e)return;const t=e.target.closest?.(".day")?.dataset.iso;t&&t!==this.#a&&(this.#a=t)}async#H(e){const t={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!t||!e.target.closest?.(".day"))return;e.preventDefault();const r=V(this.#s||e.target.dataset.iso,t),{lo:s,hi:o}=this.#p,a=r.slice(0,7);a<y(s.year,s.month)||a>y(o.year,o.month)||this.#c(r)&&(this.#s=r,await this.#S(r,"nearest"),this.renderRoot.querySelector(`.day[data-iso="${r}"]`)?.focus())}#l(e){if(e){const t=this.#n,{lo:r,hi:s}=this.#p;let o=t?.from||this.#v;const a=k(r.year,r.month,1),d=k(s.year,s.month,S(s.year,s.month).days);(o<a||this.#o&&o<this.#o)&&(o=this.#o||a),(o>d||this.#i&&o>this.#i)&&(o=this.#i||d),this.#s=o;const h=n(o);this.#h=h.year,this.#f=y(h.year,h.month),this.#C(h.year,h.month)}this.#t=e,e||(this.#e="",this.#a="")}connectedCallback(){super.connectedCallback(),W(this),this.hasUpdated&&this.#t&&this.updateComplete.then(()=>this.#B())}disconnectedCallback(){super.disconnectedCallback(),U(this),this.#R()}get#N(){if(this.#e){const t=this.#a||this.#e;return this.#e<=t?{lo:this.#e,hi:t}:{lo:t,hi:this.#e}}const e=this.#n;return e?{lo:e.from,hi:e.to}:null}#W({year:e,month:t},r,s){const o=y(e,t),a=S(e,t),d=this.#r.has(o),h=[];if(d){for(let f=0;f<a.lead;f++)h.push(i`<span></span>`);for(let f=1;f<=a.days;f++){const l=k(e,t,f),g=r&&(l===r.lo||l===r.hi),w=r&&l>r.lo&&l<r.hi;h.push(i`
          <button
            class="day ${g?"edge":""} ${w?"in-range":""} ${l===s?"today":""}"
            role="gridcell"
            data-iso=${l}
            tabindex=${l===this.#s?0:-1}
            aria-selected=${g||w?"true":"false"}
            aria-label=${l}
            ?disabled=${!this.#c(l)}
            @click=${()=>this.#I(l)}
          >
            <span>${f}</span>
          </button>
        `)}}return i`
      <section class="month" data-month=${o}>
        <h3 class="title ${o===this.#f?"current":""}"><span>${O(e,t)}</span></h3>
        <div class="grid" role="row" style=${d?"":"height: "+(a.rows*x-2)+"px"}>${h}</div>
      </section>
    `}#U(){const e=this.#N,t=this.#v,r=Array.isArray(this.presets)?this.presets:[],s=this.#n;return i`
      <div class="picker">
        <div class="head">
          <effwerk-select
            .searchable=${!1}
            variant="compact"
            aria-label=${m("Year")}
            .options=${this.#z}
            .value=${String(this.#h)}
            @effwerk-change=${this.#T}
          ></effwerk-select>
          <span class="grow"></span>
          ${s&&!this.required?i`<button type="button" class="preset" @click=${this.#O}>${m("Clear")}</button>`:p}
        </div>
        ${r.length?i`<div class="presets">
              ${r.map(o=>i`<button
                  type="button"
                  class="preset"
                  aria-pressed=${s&&s.from===o.from&&s.to===o.to?"true":"false"}
                  ?disabled=${!this.#F(o)}
                  @click=${()=>this.#L(o)}
                >
                  ${o.label}
                </button>`)}
            </div>`:p}
        <div class="weekdays" aria-hidden="true">
          ${H().map(o=>i`<div class="weekday"><span>${o}</span></div>`)}
        </div>
        <effwerk-scroll class="months" axis="y" no-focus @effwerk-scroll=${this.#P}>
          <div
            role="grid"
            aria-label=${m("Choose a date range")}
            @mouseover=${this.#E}
            @focusin=${this.#E}
            @mouseleave=${()=>this.#a=""}
            @keydown=${this.#H}
          >
            ${this.#A.map(o=>this.#W(o,e,t))}
          </div>
        </effwerk-scroll>
      </div>
    `}#M(e){return i`<span class="day-text">${e?b(e):I()}</span>`}#V(){const e=this.#n,t=this.label?i`<label for="box">
          ${this.required&&!this.readonly?i`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?i`<span class="hint">${this.hint}</span>`:""}
        </label>`:"",r=[this.help?"help-text":"",this.shownError?"error":""].filter(Boolean).join(" "),s=e?b(e.from)+" – "+b(e.to):"";return i`
      <!-- 整个字段在 anchor 里（盖的时候从 label 底下开始量）；只有点框才开合：label、说明、错误上的点击截在这儿 -->
      <div
        class="field"
        slot="anchor"
        @click=${o=>o.target.closest?.(".box")||o.stopPropagation()}
      >
        ${t}
        <button
          id="box"
          type="button"
          class="box ${e?"":"empty"} ${this.shownError?"is-error":""}"
          ?disabled=${this.isDisabled}
          aria-haspopup="dialog"
          aria-expanded=${this.#t?"true":"false"}
          aria-invalid=${this.shownError?"true":"false"}
          aria-describedby=${r||p}
          aria-label=${this.label||!this.ariaLabel?p:this.ariaLabel}
          aria-description=${s||m("Choose a date range")}
        >
          <span class="days">
            ${this.#M(e?.from)}
            ${e&&e.from===e.to?p:i`<effwerk-icon class="sep" name="commit" size="20" aria-hidden="true"></effwerk-icon>
                  ${this.#M(e?.to)}`}
          </span>
          ${this.readonly?p:i`<effwerk-icon class="cal" name="date_range" size="24" aria-hidden="true"></effwerk-icon>`}
        </button>
        ${this.help||this.shownError?i`<div class="below">
              ${this.help?i`<p class="help-text" id="help-text">${this.help}</p>`:""}${this.shownError?i`<p class="error" id="error" role="alert">${z} ${this.shownError}</p>`:""}
            </div>`:""}
      </div>
    `}render(){return i`
      <effwerk-popover
        class=${this.#$?"own-anchor":""}
        subgrid
        placement=${this.#$?"cover-start":"cover-end"}
        ?open=${this.#t}
        ?disabled=${this.readonly||this.isDisabled}
        @effwerk-open=${()=>this.#l(!0)}
        @effwerk-close=${e=>{e.stopPropagation(),this.#l(!1)}}
      >
        <!-- 调用方往 anchor 槽里放了触发器就只画它（文件头「换一个触发器」），否则画整个字段 -->
        ${this.#$?i`<slot name="anchor" slot="anchor"></slot>`:this.#V()}
        ${this.#t?this.#U():p}
      </effwerk-popover>
    `}}customElements.get("effwerk-date-range")||customElements.define("effwerk-date-range",j);export{j as EffwerkDateRange};
