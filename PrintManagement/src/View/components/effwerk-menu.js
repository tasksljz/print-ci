/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as b,html as r,css as g,nothing as k}from"../lit.js";import{tokens as x,resetButton as v,trimTextBox as h,statusColor as d,visuallyHidden as y,skeleton as $,checkMark as S,pickOption as C}from"./theme.js";import"./effwerk-scroll.js";import"./effwerk-popover.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import{stateChanged as p}from"./utils/state.js";import{T as c,subscribe as R,unsubscribe as B}from"./utils/i18n.js";function A(l,e){return String(l.label).toLowerCase().includes(e)||l.sublabel!=null&&String(l.sublabel).toLowerCase().includes(e)?!0:(l.keywords==null?[]:[].concat(l.keywords)).some(n=>String(n).toLowerCase().includes(e))}function w(l){try{return l?.matches(":focus-visible")??!1}catch{return!1}}class u extends b{static properties={items:{attribute:!1},selected:{},placement:{type:String},open:{type:Boolean,reflect:!0},searchable:{type:Boolean,reflect:!0},searchPlaceholder:{type:String,attribute:"search-placeholder"},multiple:{type:Boolean},counting:{type:Boolean}};static#f(e){return typeof e=="number"&&Number.isFinite(e)||typeof e=="string"&&/^\d[\d.,\s]*\+?$/.test(e.trim())}static styles=[x,v,$,S,g`
      :host {
        display: inline-block;
      }
      effwerk-popover {
        --effwerk-popover-offset: 4px;
      }
      ul {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        /* 设计稿量的是 72 × 102；**列表自己不留内边距**：
           浮层那一圈 5px 走 --effwerk-menu-padding，加在下面 .scroll 上（滚动区外面，理由见那边）。
           两个字的两项菜单总宽 72、高 90 */
        list-style: none;
        /* **宽度跟着最长那一项走，最窄 72**：
           两个字的项（「删除」「下载」）是设计稿的 72；「下载账单明细」这种长文案自己撑宽，
           不会在 72 里折成两行或者探出框。**最宽不超过视口减两边各 20**，文字不折行 */
        width: var(--effwerk-menu-width, max-content);
        /* 最小宽度含 .scroll 那圈内边距：默认 5px 时列表最窄 62，浮层总宽仍是 72 */
        min-width: calc(var(--effwerk-menu-min-width, 72px) - var(--effwerk-menu-padding, 5px) * 2);
        max-width: calc(100vw - 40px);
      }
      /* 项多了（页码能有几十项）就封顶自己滚。
         **封的是「显示几项」，高度按项算**（同 effwerk-select）：给像素值的话，
         项高 / 间距一改，「显示 6 项」就会变成 5 项半 —— 最上面那项被切掉一截。
         默认 999 项 = 实际上不封顶，和不给这个变量时一样有多高算多高。
         **滚的是 effwerk-scroll**（滚动一律走它，COMPONENTS C17），高度封在它身上。 */
      .scroll {
        /* **按浮层的圆角裁一下**：项贴满浮层之后，首尾两项的方角底色（悬停 / 选中）
           会在浮层的圆角外面戳出一个角 */
        border-radius: var(--effwerk-radius);
        overflow: hidden;
        /* 浮层内边距加在**这一层**（滚动区外面），不加在列表上：列表在滚动区里面，
           内边距留在里面的话内容会从它底下滑过去，封了项数的菜单上下两头各露一缕邻项 */
        padding: var(--effwerk-menu-padding, 5px);
        /* 只算项（不含上面那圈内边距）：N × (项高 + 项间距) - 项间距，可视区正好是整数项，上下两头不露半项 */
        max-height: calc(
          var(--effwerk-menu-max-items, 999) *
            (var(--effwerk-menu-item-height, 40px) + var(--effwerk-menu-gap, 0px)) -
            var(--effwerk-menu-gap, 0px)
        );
      }
      /* 项距只加在「前面还有看得见的项」的项上：检索过滤掉的项（.out）不占位置，也不留一道项距 */
      /* 有检索行时列表铺满浮层：检索行按占位文字比项宽时，项的底色（悬停 / 选中）也铺到同样宽 */
      :host([searchable]) ul {
        width: var(--effwerk-menu-width, 100%);
      }
      li:not(.out) ~ li:not(.out) {
        margin-top: var(--effwerk-menu-gap, 0px);
      }
      /* 检索过滤掉的项：高度收成 0、看不见、读屏也读不到，**宽度照算** ——
         列表是 max-content，项一藏就按剩下的最长那项缩窄，打一个字菜单宽一下窄一下 */
      li.out {
        height: 0;
        overflow: hidden;
        visibility: hidden;
        scroll-snap-align: none;
      }
      /* 检索行：放大镜 + 关键字输入 + ✕，在滚动区外面（项多了滚的只有列表），下面一条浅线和列表分开；
         长相同 effwerk-select 的检索行，高 = 项高，左右内缩对齐项的文字 */
      .search {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: var(--effwerk-menu-item-height, 40px);
        margin: var(--effwerk-menu-padding, 5px) var(--effwerk-menu-padding, 5px) 0;
        padding: 0 calc(var(--effwerk-menu-item-padding-x, 14px) - 4px) 0 var(--effwerk-menu-item-padding-x, 14px);
        border-bottom: 1px solid var(--effwerk-border-soft);
        /* 和列表一样最宽到视口减两边各 20（列表 max-width 那条；这里少两边各 5 的外边距），占位文字再长也不探出屏幕 */
        max-width: calc(100vw - 40px);
      }
      .search effwerk-icon {
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        flex: none;
        color: var(--effwerk-icon);
      }
      /* 关键字那一格：输入框和一份看不见的占位文字叠在同一格里。
         **菜单最窄放得下整句占位文字**：以前检索框不撑宽、菜单宽度只由项决定，
         项都短（「工具」「食品」）时占位文字被截成「输入关键」；按文字量而不是写死一个像素数，
         换了语言（「Stichwort eingeben」）或给了 search-placeholder 都刚好放下。
         那份文字 overflow: hidden，最小宽度贡献是 0：视口窄到放不下时（菜单最宽 = 视口减 40）照旧截断，不撑出屏幕 */
      .search .field {
        position: relative;
        align-self: stretch;
        flex: 1 1 auto;
        min-width: 0;
      }
      .search .sizer {
        display: block;
        height: 0;
        overflow: hidden;
        visibility: hidden;
        white-space: pre;
        font-family: var(--effwerk-font);
        font-size: 14px;
      }
      /* ✕ 没打字时也占着位置（只是看不见、点不到）：打第一个字时菜单不会宽一下 */
      .search effwerk-icon-button.idle {
        visibility: hidden;
      }
      .search input {
        /* 界面整体是 user-select: none，可编辑控件要还回来（同 effwerk-select） */
        -webkit-user-select: text;
        user-select: text;
        /* 铺满上面那一格（宽 = 占位文字的宽），输入框自己不撑：
           它在流里的话固有宽度（约 20 个字）会把菜单撑得很宽 */
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
        outline: none;
      }
      .search input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      /* 没有匹配项时那一行：和项一样高、一样内缩，淡色 */
      .empty-hint {
        display: flex;
        align-items: center;
        height: var(--effwerk-menu-item-height, 40px);
        padding-inline: var(--effwerk-menu-item-padding-x, 14px);
        color: var(--effwerk-text-muted);
        font-size: 14px;
        white-space: nowrap;
      }
      /* **逐项吸附**：滚停一定是某一项对齐到顶，不会上下两头各露半项。
         项高整齐、没有「不该吸」的位置，所以用 mandatory（同 effwerk-select 的列表）。
         **只能写在真正滚的那层上**，所以从外面用 ::part(viewport) 设（见 effwerk-scroll）。
         这儿不用配 scroll-padding —— 上下内边距已经挪到滚动区外面，第一项的顶边
         就是滚动口的顶边，吸附点天然从 0 起。 */
      .scroll::part(viewport) {
        scroll-snap-type: y mandatory;
      }
      li {
        scroll-snap-align: start;
      }
      button {
        border-radius: var(--effwerk-menu-item-radius, var(--effwerk-radius));
        display: flex;
        align-items: center;
        /* 缺省靠左，同 effwerk-select 的列表（用户定：整个框架下拉里的文字一律左对齐；以前缺省居中） */
        justify-content: var(--effwerk-menu-item-align, flex-start);
        width: 100%;
        /* 撑宽时文字离框边的余量；border-box 让它算在 100% 里面，不把项顶出列表 */
        box-sizing: border-box;
        padding-inline: var(--effwerk-menu-item-padding-x, 14px);
        white-space: nowrap;
        /* 项高也走变量：上面 .scroll 的算式按它算，两处得是同一个数 */
        height: var(--effwerk-menu-item-height, 40px);
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
      }
      button > span {
        ${h}
      }
      /* **当前值那一项没有悬停效果**（排除 .is-selected）—— 光靠「选中写在后面」压不过：
         悬停这条多一个 :not(:disabled)，优先级 (0,2,1) 比选中那条 (0,1,1) 高，
         鼠标一停上去当前项就被冲成悬停色 */
      /* 项的悬停 / 选中缺省按「不描边的浮层」那档（深色下往亮里挪）；
         菜单摆在下拉长相的浮层里（描边 + field 底：筛选、排序、页码）时，外面把这两个变量指回 fill-hover / fill-selected，和 effwerk-select 一套 */
      @media (hover: hover) and (pointer: fine) {
        button:hover:not(:disabled):not(.is-selected) {
          background: var(--effwerk-menu-item-hover, var(--effwerk-fill-hover-raised));
        }
      }
      /* 当前值另描一圈 1px 浅灰（同 effwerk-select 的选中项）：只靠底色，和悬停只差一档灰、分不清 */
      button.is-selected {
        background: var(--effwerk-menu-item-selected, var(--effwerk-fill-selected-raised));
        box-shadow: inset 0 0 0 1px var(--effwerk-menu-item-selected-border, var(--effwerk-border-button-strong));
      }
      button:disabled {
        color: var(--effwerk-text-placeholder);
      }
      /* 键盘焦点框往里画：resetButton 的框画在项外面 1px，上、左、右被滚动口裁掉、只剩下边一条蓝线；
         手指点开的菜单不画（ul 没有 .ring），理由见文件顶上「键盘焦点框只给真用键盘的人」。
         **按 :focus 加 .ring 画，不靠 :focus-visible**：旧版安卓 WebView（Chromium 86 之前）不认 :focus-visible，
         resetButton 那条整条作废，项拿到焦点时画的是浏览器自己的 :focus 蓝框（同样在项外面、被裁剩下边）；
         这里先把 :focus 的框一律去掉，只在 .ring 时自己画，新旧浏览器一个样 */
      button:focus {
        outline: none;
      }
      ul.ring button:focus {
        outline: 2px solid var(--effwerk-brand);
        outline-offset: -2px;
      }
      /* 两行的项：项高写在滚动区上（.scroll 的 max-height 算式在那一层读它） */
      .scroll.two-line {
        --effwerk-menu-item-height: 52px;
      }
      /* **项高随内容**（同 effwerk-select）：两行的列表里没带副标签的项照旧一行的 40，
         只有带副标签的项是 52；「最多显示 N 项」照旧按 52 封顶 */
      ul.two-line > li.one > button {
        height: 40px;
      }
      ul.two-line {
        width: max-content;
        --effwerk-menu-item-align: flex-start;
      }
      .two {
        display: flex;
        flex-direction: column;
        gap: 7px;
        min-width: 0;
        text-align: left;
        text-box: none;
      }
      .two > span {
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        white-space: nowrap;
        ${h}
      }
      .two > .sub {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      button:disabled .two > .sub {
        color: var(--effwerk-text-placeholder);
      }
      /* 条数一格：靠右、淡色、等宽数字 */
      button:has(.count) {
        gap: 15px;
      }
      .count {
        flex: none;
        margin-left: auto;
        color: var(--effwerk-text-count);
        font-variant-numeric: tabular-nums;
        ${h}
      }
      /* 一段（[头, 尾]）：两头之间是 commit 图标，16 见方、颜色跟着这一格（同 effwerk-filter 日期段的收起态） */
      .count.span {
        display: flex;
        align-items: center;
        gap: 4px;
      }
      .count effwerk-icon {
        --effwerk-icon-width: 16px;
        --effwerk-icon-height: 16px;
      }
      /* 项前面的图标：20 见方、--effwerk-icon 色，和标签隔 10；有一项带图标时整张菜单靠左，没带的项留同宽的空位 */
      button:has(.icon) {
        gap: 10px;
      }
      .icon {
        flex: none;
        width: 20px;
        height: 20px;
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        color: var(--effwerk-icon);
      }
      button:disabled .icon {
        opacity: 0.4;
      }
      ul.iconed {
        --effwerk-menu-item-align: flex-start;
      }
      button:disabled .count {
        color: var(--effwerk-text-placeholder);
      }
      /* 项前面的圆点：8 见方、和标签隔 8；颜色经 --c 给（写在条数那几条后面：同优先级，后写的 gap 赢） */
      button:has(.dot) {
        gap: 8px;
      }
      .dot {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--c, transparent);
      }
      button:disabled .dot {
        opacity: 0.4;
      }
      /* 条数那一格画成圆点（countColor）：同项前面的圆点，8 见方 */
      .count .cdot {
        display: block;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background: var(--c);
      }
      button:disabled .cdot {
        opacity: 0.4;
      }
      /* 已生效的项（on）：项左边贴着一道 2 × 16 的绿色短线 */
      button[data-on] {
        position: relative;
      }
      button[data-on]::before {
        content: '';
        position: absolute;
        left: 3px;
        top: 50%;
        width: 2px;
        height: 16px;
        margin-top: -8px;
        border-radius: 1px;
        background: var(--effwerk-green);
      }
      .sr {
        ${y}
      }
      /* 有圆点又有条数时，圆点和标签照旧隔 8，条数靠右另隔 15 */
      button:has(.dot) .count {
        margin-left: auto;
        padding-left: 7px;
      }
      /* 条数在取或已取到（ul.counts，条数是数字时）：条数一格至少约 4 个数字宽、靠右，取数前后菜单不变宽（组件库修订 467） */
      ul.counts .count.num {
        min-width: 4ch;
        text-align: end;
      }
      .count .bone {
        width: 22px;
        height: 10px;
        margin-left: auto;
      }
      /* 选中项的底色和灰条同色，灰条压深一档才看得见 */
      ul:not(.multi) button.is-selected .count .bone {
        background: var(--effwerk-border-button-strong);
      }
      /* 多选：选中靠复选框表示，项本身不铺选中底色和描边、照常有悬停（组件库修订 467） */
      ul.multi button.is-selected {
        background: transparent;
        box-shadow: none;
      }
      @media (hover: hover) and (pointer: fine) {
        ul.multi button.is-selected:hover:not(:disabled) {
          background: var(--effwerk-menu-item-hover, var(--effwerk-fill-hover-raised));
        }
      }
      button:has(.cbox) {
        gap: 10px;
      }
      /* 复选框后面跟状态圆点：圆点和字照旧隔 8（按钮的 gap 是 10） */
      button:has(.cbox) .dot {
        margin-right: -2px;
      }
      /* 多选时按钮的 gap 是 10：条数照旧和字隔 15（有圆点时同样） */
      button:has(.cbox) .count {
        padding-left: 5px;
      }
      /* 项上的字不能被选中、禁用项点了一点反应都没有（组件库修订 467，见 theme.js 的 pickOption） */
      ul button {
        ${C}
      }
      ul button:disabled {
        pointer-events: none;
      }
    `];constructor(){super(),this.items=[],this.selected=void 0,this.placement="cover-end",this.open=!1,this.searchable=!1,this.searchPlaceholder="",this.multiple=!1,this.counting=!1}#o(e){return this.multiple?[].concat(this.selected??[]).includes(e.value):e.value===this.selected}#l="";get#e(){return this.#l}set#e(e){const o=this.#l;this.#l=e,p(this,"#query",o,e)}#a=!1;get#t(){return this.#a}set#t(e){const o=this.#a;this.#a=e,p(this,"#ring",o,e)}#c=-1/0;#n=null;#r=void 0;connectedCallback(){super.connectedCallback(),R(this)}disconnectedCallback(){super.disconnectedCallback(),B(this)}willUpdate(e){if(e.has("open")&&!this.open&&(this.#n=null),e.has("open")&&this.open&&(this.#e="",this.#t=!1,this.#c=-1/0),this.#r=void 0,e.has("items")&&this.open){const n=[...this.renderRoot.querySelectorAll('li > button[role^="menuitem"]')].indexOf(this.renderRoot.activeElement),i=e.get("items")??[];n>=0&&n<i.length&&(this.#r={value:i[n].value})}}#m(){const e=this.#n,o=this.#r;if(this.#n=null,this.#r=void 0,!this.open)return;const n=[...this.renderRoot.querySelectorAll('li > button[role^="menuitem"]')],i=this.renderRoot.activeElement;if(o){const f=this.items.findIndex(m=>m.value===o.value),a=n[f];if(a&&!a.disabled){i!==a&&(a.focus({preventScroll:!0}),this.#s(a));return}}if(e==null||e<0||i&&!i.disabled&&!o)return;const s=this.#i(),t=s[Math.min(e,s.length-1)];t&&(t.focus({preventScroll:!0}),this.#s(t))}#h(e){const o=this.searchable?this.#e.trim().toLowerCase():"";return!o||e.pinned||A(e,o)}updated(e){e.has("items")&&this.#m(),!(!e.has("open")||!this.open)&&(this.#y(),this.#b())}async#b(){if(await this.#w?.updateComplete,!this.open)return;const e=this.#d({preventScroll:!0});w(e)&&(this.#t=!0)}#u(){this.renderRoot.querySelector(".search input")?.focus({preventScroll:!0})}#g(e){this.#e=e.target.value,this.updateComplete.then(()=>{const o=this.renderRoot.querySelector(".scroll")?.viewport;o&&(o.scrollTop=0)})}#k(){this.#e="",this.#u()}#x(e){if(e.key==="Tab"){this.hide();return}if(e.altKey||e.ctrlKey||e.metaKey||e.key!=="ArrowDown"&&e.key!=="Enter")return;const o=this.#i(),n=o[0];if(n){if(e.preventDefault(),e.key==="Enter"){(this.#e.trim()?o.find(s=>!s.hasAttribute("data-pinned")):n)?.click();return}n.focus({preventScroll:!0}),this.#s(n)}}#d(e){const o=this.#i(),n=o.find(i=>i.classList.contains("is-selected"))??o[0];return n?.focus(e),n}focus(e){if(this.open){w(this.#d(e))&&(this.#t=!0);return}this.querySelector(':scope > [slot="anchor"]')?.focus(e)}#i(){return[...this.renderRoot.querySelectorAll('li:not(.out) > button[role^="menuitem"]')].filter(e=>!e.disabled)}#v(e){if(e.key==="Tab"){this.hide();return}if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.key.length===1&&e.key!==" "&&(this.#c=e.timeStamp),e.key==="Enter"&&e.timeStamp-this.#c<500){e.preventDefault();return}if(this.searchable&&e.key.length===1&&e.key!==" "&&e.target?.closest?.(".search")==null){this.#u();return}if(!["ArrowDown","ArrowUp","Home","End"].includes(e.key))return;this.#t=!0;const o=this.#i();if(!o.length)return;e.preventDefault();const n=o.indexOf(e.target);if(this.searchable&&e.key==="ArrowUp"&&n===0){this.#u();return}let i=0;e.key==="End"?i=o.length-1:e.key==="ArrowDown"?i=(n+1)%o.length:e.key==="ArrowUp"&&(i=n<0?o.length-1:(n-1+o.length)%o.length),o[i].focus({preventScroll:!0}),this.#s(o[i])}#s(e){const o=this.renderRoot.querySelector(".scroll")?.viewport;if(!o)return;const n=o.getBoundingClientRect(),i=e.getBoundingClientRect();i.top<n.top?o.scrollTop-=n.top-i.top:i.bottom>n.bottom&&(o.scrollTop+=i.bottom-n.bottom)}async#y(){const e=this.renderRoot.querySelector(".scroll"),o=this.renderRoot.querySelector(".is-selected");if(!e||!o)return;e.viewport||await e.updateComplete;const n=e.viewport;if(!n||!this.open)return;let i=n.getBoundingClientRect();if(!i.height&&(await new Promise(f=>requestAnimationFrame(f)),!this.open||(i=n.getBoundingClientRect(),!i.height)))return;const s=o.getBoundingClientRect(),t=n.scrollTop+s.top-i.top-(i.height-s.height)/2;n.scrollTop=Math.max(0,Math.round(t/this.#p)*this.#p)}get#p(){const e=this.renderRoot.querySelectorAll("li:not(.out)");if(e.length>1){const o=e[1].getBoundingClientRect().top-e[0].getBoundingClientRect().top;if(o>0)return o}return e[0]?.getBoundingClientRect().height||1}get#w(){return this.renderRoot.querySelector("effwerk-popover")}hide(){this.#n=null,this.#w?.hide()}#$(e){e.disabled||(this.multiple?this.#n=this.#i().indexOf(this.renderRoot.activeElement):this.hide(),this.dispatchEvent(new CustomEvent("effwerk-select",{detail:{value:e.value},bubbles:!0,composed:!0})))}render(){const e=this.items.some(t=>t.sublabel)?"two-line":"",o=this.items.some(t=>t.color),n=this.items.some(t=>t.icon),i=this.searchable&&!this.items.some(t=>this.#h(t)),s=this.counting||this.items.some(t=>!t.countColor&&u.#f(t.count));return r`
      <effwerk-popover
        placement=${this.placement}
        .open=${this.open}
        @effwerk-open=${()=>this.open=!0}
        @effwerk-close=${()=>this.open=!1}
      >
        <slot name="anchor" slot="anchor"></slot>
        ${this.searchable?this.#S():""}
        <!-- no-focus：项自己用方向键移焦点，项多了溢出时滚动口也不自己进 Tab 序列（见 effwerk-scroll） -->
        <effwerk-scroll class="scroll ${e}" axis="y" no-focus>
        <ul role="menu" class=${[e,n?"iconed":"",this.multiple?"multi":"",s?"counts":"",this.#t?"ring":""].filter(Boolean).join(" ")} @keydown=${this.#v}>
          ${i?r`<li role="none"><div class="empty-hint">${c("No matches")}</div></li>`:""}
          ${this.items.map(t=>r`
              <li role="none" class=${[this.#h(t)?"":"out",e&&!t.sublabel?"one":""].filter(Boolean).join(" ")}>
                <button
                  role=${this.multiple?"menuitemcheckbox":"menuitem"}
                  tabindex="-1"
                  class=${this.#o(t)?"is-selected":""}
                  aria-current=${!this.multiple&&this.#o(t)?"true":"false"}
                  aria-checked=${this.multiple?t.mixed?"mixed":String(this.#o(t)):k}
                  ?disabled=${t.disabled}
                  ?data-pinned=${t.pinned}
                  ?data-on=${t.on}
                  @click=${()=>this.#$(t)}
                >
                  ${this.multiple?r`<span class="cbox ${this.#o(t)||t.mixed?"on":""}" aria-hidden="true">${t.mixed?r`<effwerk-icon name="remove" size="16"></effwerk-icon>`:this.#o(t)?r`<effwerk-icon name="check" size="16"></effwerk-icon>`:""}</span>`:""}
                  ${t.color?r`<span class="dot" aria-hidden="true" style=${"--c:"+d(t.color)}></span>`:o?r`<span class="dot" aria-hidden="true"></span>`:""}
                  ${t.icon?r`<effwerk-icon class="icon" name=${t.icon} aria-hidden="true"></effwerk-icon>`:n?r`<span class="icon" aria-hidden="true"></span>`:""}
                  ${t.sublabel?r`<span class="two"><span>${t.label}</span> <span class="sub">${t.sublabel}</span></span>`:r`<span>${t.label}</span>`}
                  ${t.on?r`<span class="sr">${c("(on)")}</span>`:""}
                  ${t.countColor?r` <span class="count"
                        ><span class="cdot" role="img" aria-label=${t.count??""} title=${t.count??""} style=${"--c:"+d(t.countColor)}></span
                      ></span>`:Array.isArray(t.count)?r` <span class="count span"
                        >${t.count[0]}<effwerk-icon name="commit" aria-hidden="true"></effwerk-icon>${t.count[1]}</span
                      >`:t.count!=null&&t.count!==""?r` <span class=${u.#f(t.count)?"count num":"count"}>${t.count}</span>`:this.counting?r` <span class="count num" aria-hidden="true"><span class="bone"></span></span>`:""}
                </button>
              </li>
            `)}
        </ul>
        </effwerk-scroll>
      </effwerk-popover>
    `}#S(){const e=this.searchPlaceholder||c("Type a keyword");return r`
      <div class="search">
        <effwerk-icon name="manage_search" aria-hidden="true"></effwerk-icon>
        <span class="field">
          <span class="sizer" aria-hidden="true">${e}</span>
          <input
            type="text"
            .value=${this.#e}
            placeholder=${e}
            aria-label=${c("Search options")}
            autocomplete="off"
            @input=${this.#g}
            @keydown=${this.#x}
          />
        </span>
        <effwerk-icon-button
          class=${this.#e?"":"idle"}
          icon="close"
          tone="plain"
          size="24"
          icon-size="14"
          label=${c("Clear keyword")}
          aria-hidden=${this.#e?"false":"true"}
          @click=${this.#k}
        ></effwerk-icon-button>
      </div>
    `}}customElements.get("effwerk-menu")||customElements.define("effwerk-menu",u);export{u as EffwerkMenu};
