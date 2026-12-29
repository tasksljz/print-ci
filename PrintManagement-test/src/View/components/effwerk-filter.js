/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as P,html as u,css as z,nothing as g,live as T}from"../lit.js";import{tokens as E,resetButton as D,trimTextBox as y,trimLine as L}from"./theme.js";import{countText as v,formatIsoDay as b}from"./utils/format.js";import{partsOf as $}from"./utils/calendar.js";import{stateChanged as q}from"./utils/state.js";import{toggleSegmentStyles as O,renderToggleSegment as B}from"./utils/toggleSegment.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-menu.js";import"./effwerk-date-range.js";import{T as h,subscribe as R,unsubscribe as j}from"./utils/i18n.js";const A=(p,e)=>p?.from===e?.from&&p?.to===e?.to,S=p=>p.from===p.to?b(p.from):[b(p.from),b(p.to)];let m=!1,C=!1;const x=new Set;function I(){if(C||!globalThis.document)return;C=!0,document.addEventListener("pointerdown",()=>m=!0,!0);const p=()=>{if(!m)return;m=!1;const e=[...x];x.clear(),setTimeout(()=>{for(const t of e)t()},0)};document.addEventListener("pointerup",p,!0),document.addEventListener("pointercancel",p,!0)}class d extends P{static properties={count:{},active:{type:Boolean,reflect:!0},label:{type:String},disabled:{type:Boolean,reflect:!0},noPanel:{type:Boolean,reflect:!0,attribute:"no-panel"},groups:{attribute:!1},toggles:{attribute:!1},searchable:{type:Boolean,reflect:!0},search:{type:String},searchPlaceholder:{type:String,attribute:"search-placeholder"},searchDelay:{type:Number,attribute:"search-delay"}};static styles=[E,D,O,z`
      :host {
        /* 底色在宿主上先算好再往下传（同 effwerk-sort）：能点的几块摆在 effwerk-menu / 浮层的 anchor 槽里，
           按组合树从它们继承变量，而它们的 :host 又声明了一遍 --effwerk-fill —— 写在本元素上的覆盖（effwerk-table-card 的 flat 换白底）传不进去 */
        --filter-fill: var(--effwerk-fill);
        --toggle-fill: var(--filter-fill);
        display: inline-block;
        flex: none;
        font-family: var(--effwerk-font);
      }
      :host([disabled]) {
        opacity: 0.55;
        pointer-events: none;
      }
      .box {
        position: relative;
        display: flex;
        align-items: stretch;
        height: 38px;
        white-space: nowrap;
      }
      /* **外框只画一圈**（用户定）：整颗的描边由 .box::after 一次画完（盖在各段上面、不挡点击），
         各段的上、下、右描边一律透明、只占位，段与段之间只有分隔线（每一段自己的左描边，第一段的透明）——
         以前每段各画自己的上下描边，接缝处（条数 + 放大镜这类）在缩放 125% / 150% 时会错开、粗细不一。
         描边占位不变，所以菜单的锚点（.pick）照旧是那一段连同左边那条分隔线、上下描边的整块，
         cover-start 盖上去左边正好压在分隔线上、上沿压在 pill 的上沿上；翻成 cover-end 时最后一段右沿对齐整颗的右沿。
         各段的圆角照旧写（段的底色、悬停色不出外框的圆角）。 */
      .box::after {
        content: '';
        position: absolute;
        inset: 0;
        z-index: 1;
        box-sizing: border-box;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        pointer-events: none;
      }
      /* 一段都没有（no-panel、没给条数、没别的段）就不画外框 */
      .box:not(:has(> *))::after {
        display: none;
      }
      .main,
      .pick {
        display: flex;
        align-items: center;
        box-sizing: border-box;
        height: 38px;
        border: 1px solid transparent;
        border-left-color: var(--effwerk-border-button);
        background: var(--filter-fill);
        color: var(--effwerk-text);
        line-height: 1;
      }
      .main {
        position: relative;
        gap: 6px;
        padding: 0 12px;
        border-radius: var(--effwerk-radius);
      }
      /* no-panel：条数那一格只是一段文字，不是按钮 —— 没有悬停、不换光标（盒子照旧，是整颗 pill 的第一段） */
      .main.static {
        cursor: default;
        /* 条数一格至少是正方形（见文件头「条数格」）：数字居中，左右内边距收到 8，两位数也还是正方形 */
        justify-content: center;
        min-width: 38px;
        padding: 0 8px;
      }
      /* 右边接着下一段时这一格没有右描边，那 1px 是下一段的左描边（分隔线）：算上它才是 38 × 38 */
      .box.has-tail .main.static {
        min-width: 37px;
      }
      @media (hover: hover) and (pointer: fine) {
        .main.static:hover {
          background: var(--filter-fill);
        }
      }
      /* no-panel 又没给条数：没有 .main，第一段自己圆左边两个角、画左描边（它本来就有，是分隔线那条） */
      .box > effwerk-menu:first-child > .pick {
        border-radius: var(--effwerk-radius) 0 0 var(--effwerk-radius);
      }
      /* 第一段的左描边是外框那条（.box::after 画），自己的只占位 */
      .box > .main,
      .box > effwerk-menu:first-child > .pick,
      .box > .date:first-child .pick,
      .box > .toggle:first-child,
      .box > .find:first-child {
        border-left-color: transparent;
      }
      .box > .toggle:first-child {
        border-radius: var(--effwerk-radius) 0 0 var(--effwerk-radius);
      }
      .box > effwerk-menu:first-child:last-child > .pick,
      .box > .toggle:first-child:last-child,
      .box > .find:first-child {
        border-radius: var(--effwerk-radius);
      }
      /* 右边还接着东西（快速筛选段 / 搜索）时 pill 不画右描边、右边不圆 —— 那条边是下一段的分隔线 */
      .box.has-tail .main {
        border-right: 0;
        border-radius: var(--effwerk-radius) 0 0 var(--effwerk-radius);
      }
      .pick {
        gap: 8px;
        padding: 0 14px 0 11px;
        border-right: 0;
        border-radius: 0;
        font-size: 14px;
      }
      effwerk-menu:last-child > .pick,
      .date:last-child .pick {
        border-right: 1px solid transparent;
        border-radius: 0 var(--effwerk-radius) var(--effwerk-radius) 0;
      }
      /* 日期段：菜单 + 一个 0 × 0 的日历定位点，摆在一层里；首段 / 末段同上面的快捷段 */
      .date {
        position: relative;
        display: flex;
      }
      .box > .date:first-child .pick {
        border-radius: var(--effwerk-radius) 0 0 var(--effwerk-radius);
      }
      .box > .date:first-child:last-child .pick {
        border-radius: var(--effwerk-radius);
      }
      /* 日历（effwerk-date-range 只画浮层）：一条 0 高、和这一段一样宽的定位条贴在它顶上，浮层盖住这一段（cover-start）、
         至少和它一样宽（日历和宿主等宽）；不占地方、不挡点击 */
      .date > effwerk-date-range {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 0;
      }
      .spot {
        display: block;
        width: 0;
        height: 0;
      }
      /* 收起态：字段名 13、淡色（说明筛的是哪个日期、哪一项），值 14 正文色；日期段一段的两头之间是 commit 图标（同 effwerk-date-range 的框）。
         普通快捷段选了值时也写字段名，和值之间是 .pick 的 gap 8 */
      .pick .field {
        font-size: 13px;
        color: var(--effwerk-text-muted);
        ${y}
      }
      .days {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .days .text {
        font-variant-numeric: tabular-nums;
      }
      .pick .days effwerk-icon {
        --effwerk-icon-width: 16px;
        --effwerk-icon-height: 16px;
      }
      /* 日期段的菜单：两列（说明靠左、日期在右边那一格），项靠左；快捷项多时不封到 6 项 */
      .date effwerk-menu {
        --effwerk-menu-item-align: flex-start;
        --effwerk-menu-max-items: 12;
      }
      /* 悬停**换底色，不用 filter**（同 effwerk-sort）：两半各自反馈，filter 还会让按钮自成层叠上下文。
         混 3% 黑和 brightness(.97) 是同一个色（244 → 237） */
      @media (hover: hover) and (pointer: fine) {
        .main:hover,
        .pick:hover {
          background: color-mix(in srgb, var(--filter-fill) 97%, var(--effwerk-shade));
        }
      }
      /* 键盘焦点框（resetButton 的 2px 蓝框，画在段外面 1px）：**焦点所在的段往上提一层**（用户反馈）——
         后面的段（定位了的、带底色的）按文档顺序画在它上面，框的右边被下一段盖掉，只剩上、下、左三边；提上来才四边都在，
         也压得过 .box::after 那圈外框（z 1） */
      .main:focus-visible,
      .pick:focus-visible,
      .find:focus-visible {
        position: relative;
        z-index: 2;
      }
      .main effwerk-icon {
        color: var(--effwerk-icon);
        /* tune 的字形在 20 的画布里是 14 宽、左右各空 3：外框收到 14，左内边距 12 和到条数的 6 才是真的 */
        --effwerk-icon-width: 14px;
      }
      /* 条数：16px、#666666。
         **这里故意不加 trimTextBox** —— 苹方没有可用的 cap 高度度量，text-box-edge: cap 会退回按
         ascent 裁，居中之后数字整体掉下去约 1px（实测墨迹中心 207.05 对盒子中心 206）。
         行高 1 的行盒本身就是正的（ascent - descent - cap ≈ 0），交给 flex 居中反而准。
         本机没有 Arial（Android、Linux）时才裁（theme.js 的 trimLine） */
      .count {
        ${L}
        font-size: 16px;
        color: var(--effwerk-text-count);
      }
      /* 筛选条件生效中：左上角 6px 绿点，离外沿 3（absolute 从描边里面量，所以写 2） */
      .dot {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--effwerk-green);
        pointer-events: none;
      }
      .pick .text {
        ${y}
      }
      .pick effwerk-icon {
        /* 同 effwerk-select 收起态的 ⌃⌄：8 × 14。
           **颜色是 --effwerk-icon #777777**（不跟着文字走 #444444）——
           和 pill 上那个 tune、右边那颗放大镜一个色：这一排里图标归图标那档灰，文字才是 #444444 */
        --effwerk-icon-width: 8px;
        --effwerk-icon-height: 14px;
        color: var(--effwerk-icon);
      }
      /* 开关段的样子在 utils/toggleSegment.js（和 effwerk-toggles 共用）；第一段圆左边两个角写在上面 .box > .toggle:first-child */
      /* 搜索：收起是一颗 38 见方的放大镜，展开是一段白底输入区 + ✕。
         **分隔线照旧是自己的左描边**（同快速筛选段），所以它永远排在最后、右边两个角归它圆 */
      .find {
        display: flex;
        align-items: center;
        box-sizing: border-box;
        height: 38px;
        border: 1px solid transparent;
        border-left-color: var(--effwerk-border-button);
        border-radius: 0 var(--effwerk-radius) var(--effwerk-radius) 0;
        background: var(--filter-fill);
        color: var(--effwerk-text);
        line-height: 1;
      }
      button.find {
        justify-content: center;
        /* 正方形：38 高的一排里放大镜那颗就该是 38 × 38 */
        width: 38px;
      }
      @media (hover: hover) and (pointer: fine) {
        button.find:hover {
          background: color-mix(in srgb, var(--filter-fill) 97%, var(--effwerk-shade));
        }
      }
      button.find effwerk-icon {
        color: var(--effwerk-icon);
      }
      /* 展开态：**白底**（项目里凡是能打字的一律白底），宽度一个变量说了算。
         右内边距 8 是给 ✕ 留的（24 的按钮到边 8），左边 12 对齐 pill 的内缩 */
      .find.is-open {
        gap: 8px;
        width: var(--effwerk-filter-search-width, 180px);
        max-width: 100%;
        padding: 0 8px 0 12px;
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
      }
      .find input {
        /* 界面整体是 user-select: none（index.html 根上那条），**可编辑控件要还回来**（同 effwerk-select 的检索框） */
        -webkit-user-select: text;
        user-select: text;
        flex: 1 1 auto;
        min-width: 0;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: var(--effwerk-text);
        font-family: inherit;
        font-size: 14px;
        line-height: 1;
        outline: none;
      }
      .find input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      effwerk-menu {
        display: block;
        /* **宽度跟着最长那一项走，最窄和快速筛选段等宽**；盖住那一段、上沿压着 pill 上沿（锚点带着描边）。
           长相照下拉的展开态（同 effwerk-sort / 分页条那几颗） */
        --effwerk-popover-min-width: 100%;
        --effwerk-menu-width: 100%;
        --effwerk-menu-min-width: 0px;
        --effwerk-menu-max-items: 6;
        --effwerk-menu-gap: 5px;
        --effwerk-menu-item-radius: var(--effwerk-radius);
        --effwerk-popover-border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        --effwerk-popover-background: var(--effwerk-field);
        --effwerk-menu-item-hover: var(--effwerk-fill-hover);
        --effwerk-menu-item-selected: var(--effwerk-fill-selected);
      }
    `];#n=!1;get#e(){return this.#n}set#e(e){const t=this.#n;this.#n=e,q(this,"#open",t,e)}#i=null;constructor(){super();for(const e of["effwerk-open","effwerk-close","effwerk-select"])this.addEventListener(e,t=>t.stopPropagation());this.count=void 0,this.active=!1,this.label="",this.disabled=!1,this.noPanel=!1,this.groups=[],this.toggles=[],this.searchable=!1,this.search="",this.searchPlaceholder="",this.searchDelay=300}disconnectedCallback(){super.disconnectedCallback(),j(this),this.#r()}#r(){this.#i!=null&&(clearTimeout(this.#i),this.#i=null)}#o="";#s="";#a(e){this.#r(),e!==this.#o&&(this.#o=e,this.dispatchEvent(new CustomEvent("effwerk-search",{detail:{value:e},bubbles:!0,composed:!0})))}#p(e){this.search=e.target.value,this.#s=this.search,this.#r();const t=this.search;if(!this.searchDelay){this.#a(t);return}this.#i=setTimeout(()=>this.#a(t),this.searchDelay)}#l(){if(this.search){this.search="",this.#s="",this.#a(""),this.#e=!0,this.updateComplete.then(()=>this.#f());return}this.#r(),this.#e=!1}#f(){this.renderRoot.querySelector(".find input")?.focus()}focus(e){this.renderRoot?.querySelector("button.main, .pick, .find, .find input")?.focus(e)}#b(){const e=()=>{this.search||!this.#e||this.renderRoot.activeElement?.closest(".find")||(this.#e=!1)};m?x.add(e):setTimeout(e,0)}#k(e){if(e.key==="Enter"){e.preventDefault(),this.#a(this.search);return}e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.#l())}#m(){this.#e=!0,this.updateComplete.then(()=>this.#f())}static#c(e){const t=e?.options??[];return t.find(r=>String(r?.value)===String(e.value))??t[0]}static#d(e){const t=(e?.options??[]).slice(1),r=[].concat(e?.value??[]).map(String),i=t.filter(n=>r.includes(String(n?.value)));return i.length===t.length?[]:i}#w(e,t){const r=e.options??[],i=r.slice(1),n=d.#d(e),l=n.length?n:i,o=r.find(a=>String(a?.value)===String(t));if(!o)return;let f;if(o===r[0])f=[];else if(l.includes(o)){if(l.length===1)return;f=l.filter(a=>a!==o)}else f=i.filter(a=>a===o||l.includes(a));if(f.length===i.length&&(f=[]),f.length===n.length&&f.every(a=>n.includes(a)))return;const k=f.map(a=>a.value);this.groups=(this.groups??[]).map(a=>a===e?{...a,value:k}:a),this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{key:e.key,value:k},bubbles:!0,composed:!0}))}#v(e,t){if(e.multiple){this.#w(e,t);return}const r=(e.options??[]).find(i=>String(i?.value)===String(t));!r||r===d.#c(e)||(this.groups=(this.groups??[]).map(i=>i===e?{...i,value:r.value}:i),this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{key:e.key,value:r.value},bubbles:!0,composed:!0})))}#x(e){this.dispatchEvent(new CustomEvent("effwerk-group-open",{detail:{key:e.key},bubbles:!0,composed:!0}))}static#t(e){const t=e?.from,r=e?.to;return!$(t)||!$(r)?null:t<=r?{from:t,to:r}:{from:r,to:t}}#h(e,t){const r=d.#t(e.value),i=d.#t(t);!i&&e.required||(r?.from??"")===(i?.from??"")&&(r?.to??"")===(i?.to??"")||(this.groups=(this.groups??[]).map(n=>n===e?{...n,value:i}:n),this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{key:e.key,value:i},bubbles:!0,composed:!0})))}async#g(e,t,r){if(t==="custom"){const n=r.currentTarget;await n.updateComplete,n.parentElement?.querySelector("effwerk-date-range")?.showPicker();return}const i=d.#u(e)[Number(String(t).slice(1))];this.#h(e,t===""?null:i??null)}static#u(e){return(e.presets??[]).filter(t=>d.#t(t))}#y(e){const t=d.#t(e.value),r=d.#u(e),i=t?r.findIndex(a=>A(d.#t(a),t)):-1,n=t?i>=0?"p"+i:"custom":"",l=e.label??h("Quick filter"),o=e.allLabel||h("All @{label}",{label:l}),f=[...e.required?[]:[{value:"",label:h("All")}],...r.map((a,w)=>({value:"p"+w,label:a.label,count:S(d.#t(a))})),{value:"custom",label:h("Custom…"),count:n==="custom"?S(t):void 0}],k=t?t.from===t.to?b(t.from):b(t.from)+" – "+b(t.to):e.required?l:o;return u`
      <span class="date">
        <!-- 点这一段（连同菜单里的项）的 click 不许冒到宿主上：外面在宿主上接的 @click 是「开筛选面板」 -->
        <effwerk-menu
          placement="cover-start"
          .items=${f}
          .selected=${n}
          @click=${a=>a.stopPropagation()}
          @effwerk-select=${a=>this.#g(e,a.detail.value,a)}
        >
          <button
            slot="anchor"
            type="button"
            class="pick"
            aria-haspopup="menu"
            aria-label=${h("@{label}: @{value}",{label:l,value:k})}
            ?disabled=${this.disabled}
          >
            ${t?u`<span class="field">${l}</span>
                  <span class="days">
                    <span class="text">${b(t.from)}</span>
                    ${t.from===t.to?g:u`<effwerk-icon name="commit" aria-hidden="true"></effwerk-icon>
                          <span class="text">${b(t.to)}</span>`}
                  </span>`:u`<span class="text">${e.required?l:o}</span>`}
            <effwerk-icon name="unfold_more"></effwerk-icon>
          </button>
        </effwerk-menu>
        <!-- 「自定义…」的日历：只画浮层，定位点在这一段的左上角；它的 effwerk-change 截在这儿，对外换成带 key 的那条（C28） -->
        <effwerk-date-range
          .value=${t}
          ?required=${!!e.required}
          today=${e.today??""}
          min=${e.min??""}
          max=${e.max??""}
          @click=${a=>a.stopPropagation()}
          @effwerk-change=${a=>{a.stopPropagation(),this.#h(e,a.detail.value)}}
        >
          <span slot="anchor" class="spot"></span>
        </effwerk-date-range>
      </span>
    `}static#$(e,t){const r=(e.options??[])[0],i=e.label;return!!i&&!!t&&t!==r&&i!==r?.label}#S(e){const t=e.options??[],r=!!e.multiple,i=r?d.#d(e):[],n=r?i.length?i[0]:t[0]:d.#c(e),l=s=>r?i.length?i.includes(s):s!==t[0]:s===n,o=s=>s.count!=null&&s.count!==""&&Number(s.count)===0;let f=t.map((s,c)=>({option:s,index:c}));const k=({option:s,index:c})=>c>0&&!l(s)&&o(s);if(e.zero==="last"||r&&e.zero==="hide"){const s=c=>r?c.index>0&&o(c.option):k(c);f=[...f.filter(c=>!s(c)),...f.filter(s)]}else e.zero==="hide"&&(f=f.filter(s=>!k(s)));const a=r&&i.length>1?h("@{n} items",{n:i.length}):n?.label??"",w=r?i.length>0&&!!e.label&&e.label!==t[0]?.label:d.#$(e,n);return u`
      <!-- 点这一段（连同菜单里的项）的 click 不许冒到宿主上：外面在宿主上接的 @click 是「开筛选面板」 -->
      <effwerk-menu
        placement="cover-start"
        ?searchable=${e.searchable??t.length-1>10}
        ?multiple=${r}
        ?counting=${!!e.counting}
        search-placeholder=${e.searchPlaceholder??""}
        .items=${f.map(({option:s,index:c})=>({value:s.value,label:s.label,sublabel:s.sublabel,color:s.color,keywords:s.keywords,pinned:c===0,count:s.count!=null&&s.count!==""?v(s.count):void 0,mixed:r&&c===0&&i.length>0,disabled:s.disabled||c>0&&!l(s)&&o(s)||r&&c===0&&i.length===0||r&&c>0&&l(s)&&(i.length||t.length-1)===1}))}
        .selected=${r?(i.length?i:t).map(s=>s.value):n?.value}
        @click=${s=>s.stopPropagation()}
        @effwerk-open=${()=>this.#x(e)}
        @effwerk-select=${s=>this.#v(e,s.detail.value)}
      >
        <button
          slot="anchor"
          type="button"
          class="pick"
          aria-haspopup="menu"
          aria-label=${h("@{label}: @{value}",{label:e.label??h("Quick filter"),value:a})}
          ?disabled=${this.disabled}
        >
          ${w?u`<span class="field">${e.label}</span>`:g}
          <span class="text">${a}</span>
          <effwerk-icon name="unfold_more"></effwerk-icon>
        </button>
      </effwerk-menu>
    `}#C(e){return B(e,{disabled:this.disabled,onFlip:t=>{this.toggles=this.toggles.map(r=>r===e?{...r,checked:t}:r),this.dispatchEvent(new CustomEvent("effwerk-toggle",{detail:{key:e.key,checked:t},bubbles:!0,composed:!0}))}})}#P(e){return e?u`
      <div class="find is-open" @click=${t=>t.stopPropagation()}>
        <input
          type="text"
          .value=${T(this.search??"")}
          placeholder=${this.searchPlaceholder||h("Type a keyword")}
          aria-label=${h("Search keyword")}
          autocomplete="off"
          ?disabled=${this.disabled}
          @input=${this.#p}
          @keydown=${this.#k}
        />
        <effwerk-icon-button
          icon="close"
          tone="plain"
          size="24"
          icon-size="14"
          label=${this.search?h("Clear keyword"):h("Close the search box")}
          ?disabled=${this.disabled}
          @click=${()=>this.#l()}
        ></effwerk-icon-button>
      </div>
    `:u`
        <button
          type="button"
          class="find"
          aria-label=${h("Search by keyword")}
          aria-expanded="false"
          ?disabled=${this.disabled}
          @click=${t=>{t.stopPropagation(),this.#m()}}
        >
          <effwerk-icon name="search"></effwerk-icon>
        </button>
      `}createRenderRoot(){const e=super.createRenderRoot();return e.addEventListener("focusout",()=>this.#b()),e}connectedCallback(){super.connectedCallback(),R(this),I()}willUpdate(e){if(e.has("search")){const t=this.search??"";t!==this.#s&&(this.#r(),this.#o=t,this.#s=t)}}render(){const e=this.count!=null&&this.count!=="",t=(this.groups??[]).filter(o=>o?.options?.length||o?.type==="date"),r=(this.toggles??[]).filter(o=>o?.key!=null),i=this.searchable&&(this.#e||!!this.search),n=this.active,l=this.noPanel?e?u`<span class="main static"><span class="count">${v(this.count)}</span></span>`:"":u`<button
          type="button"
          class="main"
          aria-label=${this.label||h("Filter the list")}
          aria-pressed=${n?"true":"false"}
          ?disabled=${this.disabled}
        >
          ${n?u`<span class="dot"></span>`:""}
          <effwerk-icon name="tune"></effwerk-icon>
          ${e?u`<span class="count">${v(this.count)}</span>`:""}
        </button>`;return u`
      <div class="box ${l&&(t.length||r.length||this.searchable)?"has-tail":""}">
        ${l}
        ${t.map(o=>o.type==="date"?this.#y(o):this.#S(o))}
        ${r.map(o=>this.#C(o))}
        ${this.searchable?this.#P(i):""}
      </div>
    `}}customElements.get("effwerk-filter")||customElements.define("effwerk-filter",d);export{d as EffwerkFilter};
