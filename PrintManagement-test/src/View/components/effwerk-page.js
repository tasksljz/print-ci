/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as K,html as c,css as V,nothing as X}from"../lit.js";import{tokens as Y,resetButton as J,trimTextBox as Q}from"./theme.js";import"./effwerk-scroll.js";import{showScrim as Z,hideScrim as y,scrimOwner as G}from"./utils/scrim.js";import{stateChanged as d}from"./utils/state.js";import{composedContains as u,cycleTab as ee,deepActiveElement as m,focusFirstOf as te,tabbables as ie}from"./utils/focus.js";import{enterLayer as b,leaveLayer as P,topLayer as R,layers as S,isModalExempt as se,layersMoved as $}from"./utils/modal.js";import{motionLevel as w,motionFactor as k,trackPress as re,pressOrigin as ne}from"./utils/motion.js";import{LayerFocus as oe}from"./utils/layerFocus.js";import{closeLayersIn as ae}from"./utils/placement.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-button.js";import"./effwerk-menu.js";import"./effwerk-confirm.js";import"./effwerk-progress.js";import{T as p,subscribe as le,unsubscribe as fe}from"./utils/i18n.js";function he(){const a=Symbol.for("effwerk.viewportHeight.v1");if(globalThis[a]||typeof window>"u")return;globalThis[a]=!0;const e=document.documentElement,t=()=>{const i=window.innerHeight;i>0&&e.style.setProperty("--effwerk-viewport-height",`${i}px`)};t(),window.addEventListener("resize",t),window.addEventListener("orientationchange",t),window.addEventListener("pageshow",t),document.addEventListener("visibilitychange",t),window.visualViewport?.addEventListener("resize",t)}const ce=901,A=3,O=a=>ce+2*a;re();const pe="cubic-bezier(0.2, 0, 0, 1)",de=250,q="cubic-bezier(0.05, 0.7, 0.1, 1)",N="cubic-bezier(0.3, 0, 0.8, 0.15)",H=()=>!!globalThis.matchMedia?.("(max-width: 700px)").matches,ue="(max-width: 500px)",ge=450,F=()=>!!globalThis.matchMedia?.(ue).matches;function B(a,e){const t=a.getBoundingClientRect();if(!e)return H()?"top center":"top left";const i=Math.min(Math.max(e.left+e.width/2,t.left),t.right)-t.left,s=Math.min(Math.max(e.top+e.height/2,t.top),t.bottom)-t.top;return`${Math.round(i)}px ${Math.round(s)}px`}function D(a,e,t,i){if(!e)return"0px 0px";const s=a.getBoundingClientRect(),r=e.left+e.width/2,n=e.top+e.height/2,o=r-Math.min(Math.max(r,s.left),s.right),l=n-Math.min(Math.max(n,s.top),s.bottom),f=Math.hypot(o,l);if(!f)return"0px 0px";const h=Math.min(f*t,i)/f;return`${Math.round(o*h)}px ${Math.round(l*h)}px`}const me=[{ancestor:"effwerk-popover",message:"effwerk-page 不能放在 effwerk-popover（含 effwerk-menu、effwerk-confirm 的浮层）里：浮层自成层叠上下文，面板会被压在遮罩底下，浮层收起（点外面、Esc）时面板跟着消失、焦点也会乱。请把面板渲染在浮层外面，从浮层里的按钮（例如菜单的 effwerk-select 事件）打开它。"},{ancestor:"effwerk-page",message:"effwerk-page 放在了另一个 effwerk-page 的内容里：外层面板自成层叠上下文，子面板会被压在遮罩底下。子面板必须写成外层面板的兄弟节点（给 level），不要放进它的 slot。"}],U=new Set;function we(a,e){let t=a.assignedSlot??a.parentNode??null;for(;t;){if(t.localName===e)return!0;t=t.assignedSlot??t.parentNode??t.host??null}return!1}const ke=40;function ve(a){const{key:e,altKey:t,ctrlKey:i,metaKey:s,shiftKey:r}=a,n=!t&&!i&&!s;if(e==="Home"||e==="End")return n||i&&!t&&!s?e==="Home"?"top":"bottom":null;if(e==="ArrowUp"||e==="ArrowDown"){const o=e==="ArrowUp";return n?o?"line-up":"line-down":s&&!t&&!i?o?"top":"bottom":t&&!i&&!s?o?"page-up":"page-down":null}return n?e==="PageUp"?"page-up":e==="PageDown"?"page-down":e===" "?r?"page-up":"page-down":e==="ArrowLeft"||e==="ArrowRight"?"none":null:null}function xe(a,e){return e?a.scrollTop>.5:a.scrollTop+a.clientHeight<a.scrollHeight-.5}function E(a){return a?.localName!=="effwerk-scroll"||a.axis==="x"||a.off?null:a.viewport??null}function C(a){return a.scrollHeight-a.clientHeight>1}function ye(a){return a.assignedSlot??a.parentNode??a.host??null}function be(a,e){const t=new Set,i=[...a].reverse();for(;i.length;){const s=i.pop();if(!s||s.nodeType!==1||t.has(s))continue;if(t.add(s),s!==e){const n=E(s);if(n&&C(n))return n}const r=[...s.shadowRoot?.children??[],...s.children];for(let n=r.length-1;n>=0;n-=1)i.push(r[n])}return null}class Se extends K{static properties={open:{type:Boolean,reflect:!0},icon:{type:String},heading:{type:String},width:{type:Number},fit:{type:Boolean,reflect:!0},level:{type:Number},locked:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0},failed:{type:String},menu:{attribute:!1},tools:{attribute:!1},actions:{attribute:!1}};static styles=[Y,J,V`
      :host {
        display: contents;
        /* 标题栏到内容区的间距。**这是唯一的那一份**：标题栏的下外边距和
           滚动分隔线的位置都从它算 —— 分别写死的话，改了间距线就落进滚动区里、
           内容从线上面滑过去（外边距改成 15、线还按 22 画，切进内容 7）。 */
        --effwerk-page-head-gap: 15px;
        /* **滚动口上沿给第一行的字顶留的余量**（WMSTools 反馈）：组名（effwerk-legend）、字段名按 cap 裁了行盒，
           汉字、带变音的大写字母比行盒高出 2–3px；第一块内容的行盒顶要是正好在滚动口上沿，字顶就被裁掉一截
           （Windows 的微软雅黑实测缺 1–2px，macOS / Linux 的字体刚好看不出）。所以这 5 从上面那 15 里挪进滚动口：
           标题栏的下外边距少 5、.content 的上内边距 5，没滚时第一块离标题栏照旧 15；
           滚动分隔线、进度条跟着滚动口上沿走（离标题栏 10），内容区竖条的上端加回 5、离标题栏不变。 */
        --effwerk-page-ink-room: 5px;
      }
      /* 打开时焦点落在面板本身（对话框层，见文件顶上「焦点」），它不是控件，不画焦点框 */
      .dialog:focus {
        outline: none;
      }
      .page {
        position: fixed;
        z-index: var(--effwerk-page-z, 901);
        top: var(--effwerk-page-top, var(--effwerk-edge));
        left: var(--effwerk-page-left, var(--effwerk-edge));
        box-sizing: border-box;
        /* 窄屏上收进视口：能用的宽 = 视口 - 左边距 - 右边留白
           （两边默认都取页面边距 --effwerk-edge：大屏 20、≤ 700 收成 10，见 theme.js）。
           320 的屏上 420 宽的面板会顶出横向滚动条，min() 收到 280。
           .content 也跟着这一份算出来的宽走，所以只在这儿收一次。
           **右边那份单独走 --effwerk-page-gap-right，不拿 --effwerk-page-left 乘 2 顶替** ——
           调用方把面板往右挪（给了较大的 --effwerk-page-left）时，乘 2 会把可用宽算得过窄、
           面板被压扁、一行几个的字段挤成一行一个。项目里现在所有层级都在左上角，这条是留给调用方的口子。 */
        --effwerk-page-w: min(
          var(--effwerk-page-width, 200px),
          var(--effwerk-page-max-width, 1200px),
          calc(100vw - var(--effwerk-page-left, var(--effwerk-edge)) - var(--effwerk-page-gap-right, var(--effwerk-edge)))
        );
        /* **宽度由内容撑开**：min-width 是最小宽 ——
           不给 width 时 200（比 200 还窄的屏不在支持范围），给了就是它；窄屏收进视口。
           内容更宽就跟着长，面板宽度不用谁去手算「三个 150 的开关加两条缝加左右内边距等于多少」。
           ⚠ 表单控件铺满容器、没有自然宽度，表单面板要自己给 width（否则缩到 200 上下） */
        width: fit-content;
        min-width: var(--effwerk-page-w);
        /* **面板最宽 1200**（--effwerk-page-max-width 按面板改）：长列表尽量一屏摆下、不用左右拖；
           超宽屏上也别铺满（一行太长读不下去）。无论如何不超过可视区减左右边距 */
        max-width: min(
          var(--effwerk-page-max-width, 1200px),
          calc(100vw - var(--effwerk-page-left, var(--effwerk-edge)) - var(--effwerk-page-gap-right, var(--effwerk-edge)))
        );
        /* 窗口不够高时上下间距保持一致，内容区自己滚。
           **两行都要留**：iOS Safari 的 100vh 是「工具栏收起时」的高度，面板会比看得见的
           地方高出一截，底下的提交按钮压在工具栏底下、怎么滚都够不着；dvh 才是当前真高度。
           老浏览器不认 dvh，落到上面那行。 */
        max-height: calc(100vh - var(--effwerk-page-top, var(--effwerk-edge)) * 2);
        max-height: calc(100dvh - var(--effwerk-page-top, var(--effwerk-edge)) * 2);
        /* 再和实测的可见高度取小（见 watchViewportHeight）：iOS 有时把 dvh 算得比屏幕高 */
        max-height: calc(min(100dvh, var(--effwerk-viewport-height, 100dvh)) - var(--effwerk-page-top, var(--effwerk-edge)) * 2);
        display: flex;
        flex-direction: column;
        /* 左右内边距不放在这里，而是交给 .head / .body，
           好让滚动条落在右侧那 15px 里、不压内容。
           15 / 10 为实测：标题栏顶 15（字形顶落在 18/19/20）、绿按钮底留 10 */
        padding: 15px 0 0;
        border-radius: 3px;
        background: var(--effwerk-surface);
        /* 深色下外描一圈 1px（组件库修订 451）：黑色投影落在遮罩后近乎纯黑的页面上看不出来，见 theme.js 的 --effwerk-shadow-page */
        box-shadow: var(--effwerk-shadow-page);
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }
      /* **fit**：内容区里某一块（账号列表那张表）吃得到剩余高度、自己滚。.content 本来就是竖排 flex（见那边），
         fit 只多一件事：竖排 flex 落在**滚动口**上（.content 在它里面），.content 吃掉剩余高度。
         **这里不给 .page 设 height** —— 面板高度照旧由内容撑、到 max-height 为止：
         内容少的时候面板就该是矮的（拉满的话，个人设置那一栏底下会空 322）。
         内容长到顶格之后，.body 的高度被 max-height 定住，下面这两条才开始起作用。
         min-height: 0 不能少，否则 flex item 的 auto 最小高会顶着不让它收缩。 */
      :host([fit]) .body::part(viewport) {
        display: flex;
        flex-direction: column;
      }
      :host([fit]) .content {
        flex: 1 1 auto;
        min-height: 0;
        padding-bottom: 0;
      }
      /* **fit 档底下的 15 用一块占位给，不用 padding-bottom**：
         .content 在 fit 档里能收缩（min-height: 0），内容比面板高、又没有一张自己滚的表吃掉剩余高度时，
         它被压到滚动口那么高、里面的块溢出去 —— 可滚范围只算到溢出的最后一块，
         .content 自己的下内边距留在滚动口里面，滚到底时最后一块贴着面板下沿（实测 0，非 fit 档是 15；原始组件包同样如此，
         只是它的设置面板内容短、没溢出）。占位块是 flex 项，前面照样有那道 gap（15），又跟着别的块一起溢出，
         所以算进可滚范围；不溢出时它和原来的 padding-bottom 一样留出 15。 */
      :host([fit]) .content::after {
        content: '';
        flex: none;
        /* 0 高的盒子不算进可滚范围（没有面积的溢出不算，实测），所以给 1px、再收回 1px：底边正好在最后一块 + 15 */
        height: 1px;
        margin-top: -1px;
      }
      :host(:not([open])) .page {
        display: none;
      }
      /* 加载后长大时（#reveal）底色、投影、圆角交给缩放的底板，标题栏和内容不缩放 */
      :host([data-growing]) .page {
        background: transparent;
        box-shadow: none;
      }
      .backing {
        position: absolute;
        z-index: -1;
        inset: 0;
        pointer-events: none;
        border-radius: inherit;
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow-page);
      }
      /* **确认气泡开着时压暗面板**：面板里（含 ⋮）的 effwerk-confirm 展开时派 effwerk-dim，
         面板在自己上面铺一层 --effwerk-dim、拦住点击；气泡在顶层里，不受影响。
         不用 filter（会把里面的浮层关进层叠上下文），也不抬全局遮罩（连毛玻璃一起盖上，太重） */
      .page.dimmed::after {
        content: '';
        position: absolute;
        z-index: 2;
        inset: 0;
        border-radius: inherit;
        background: var(--effwerk-dim);
        /* 深色下面板外面那圈 1px 描边（--effwerk-shadow-page，修订 451）是投影画在盒子外面的，压暗层只盖到边框盒，
           外圈照旧亮着；所以压暗层自己也往外画一圈同色的 1px。只画深色那边：浅色那圈本来透明，画了就成了遮罩上一道深线。
           用投影画（不是 inset: -1px）：不参与点击命中，颜色还能按深浅分开 */
        box-shadow: 0 0 0 1px light-dark(transparent, var(--effwerk-dim));
      }
      /* 对话框层（见文件顶上「对话框的边界包住 ⋮ 浮层」）：在无障碍树里包住面板和 ⋮ 浮层，也是「面板本身」这个焦点落点。
         要拿焦点就得有盒子（不能 display: contents）；absolute 不占文档流，z-index 是 auto、不形成层叠上下文，
         里面两块 fixed 的层叠照旧由外层决定。里面全是 fixed 的，它自己缩成 0 × 0。
         关着时整层藏掉，不留一个空的对话框在无障碍树里 */
      .dialog {
        position: absolute;
      }
      :host(:not([open])) .dialog {
        display: none;
      }
      /* **小屏幕上居中**：面板宽度已经收到 100vw - 左右边距，再按中线摆，两边留白一样宽。
         大屏幕上一律左上角（level 0 / 1 / 2 都是），不居中。 */
      @media (max-width: 700px) {
        .page {
          left: 50%;
          transform: translateX(-50%);
        }
      }

      .head {
        display: flex;
        flex: none;
        align-items: center;
        /* ⋮ 和 ✕ 是 24 见方（比图标框大），所以标题栏 24 高 */
        height: 24px;
        margin: 0 15px calc(var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room));
      }
      /* 内容滚下去之后，标题栏底下画一条很浅的线，把「固定不动的标题栏」和
         「滚过去的内容」分开；没滚时不画，免得平白多一条横线。
         用 ::after 而不是 border-bottom：border 会把标题栏顶高 1px、内容跟着跳；
         而且 .head 左右各有 15 的外边距，靠 left/right: -15px 才能铺满面板宽。 */
      .head {
        position: relative;
      }
      .head.is-scrolled::after {
        content: '';
        position: absolute;
        right: -15px;
        bottom: calc((var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room)) * -1);
        left: -15px;
        height: 1px;
        background: var(--effwerk-border-soft);
      }
      .head effwerk-icon {
        color: var(--effwerk-text);
      }
      /* 叠层的 ✕ 能长按出层级菜单：长按时不出系统的选字、拷贝菜单；
         touch-action 不留双击缩放这类手势（组件库修订 352：没有它时 iOS 按住不动也会把这一下当成手势、派 pointercancel，长按出不来） */
      .head .close {
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
        touch-action: manipulation;
      }
      /* **叠层的 ✕ 画成带边框的按钮**（用户定）：下面还压着面板时 ✕ 用 quiet 档（浅底、细描边，
         同卡片头的图标按钮），一眼和最底层那颗无底无边的 ✕ 分开，提示「这是收起这一层、回到下面那层」；
         图标、位置不变。按钮 30 见方，上下各收 3、不把 24 高的标题栏撑高 */
      .head .close.stacked {
        --effwerk-button-size: 30px;
        margin: -3px 0;
      }
      /* **常用动作按钮**（actions）：标题栏下面一排，在滚动区外面、不跟内容滚。
         上下的间距照标题栏到内容的 15 分：上面是标题栏的下外边距（10）+ 这里的 5，下面是这里的 10 + 内容区上沿的 5（--effwerk-page-ink-room）。
         按钮 38 / 14 / 15（同卡片上的 outline 按钮），间距 10。
         **放不下就横着滚，不挪进 ⋮**（用户定：两处是不同区域的功能）：滚动照规矩走 effwerk-scroll（axis x），
         左右满出到面板边、再用视口的内边距收回 15（同卡片头那一排），滚起来按钮一路铺到面板边；
         上下各让出 4 再用负外边距抵掉，按钮的焦点框不被横滚容器裁掉（布局一个像素没变）。
         **不撑宽面板**（contain: inline-size）：面板宽照旧由内容定 */
      .actions {
        position: relative;
        flex: none;
        min-width: 0;
        margin: calc(var(--effwerk-page-ink-room) - 4px) 0 calc(var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room) - 4px);
        contain: inline-size;
        --effwerk-button-height: 38px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 15px;
      }
      .actions .strip::part(viewport) {
        padding: 4px 15px;
      }
      .actions .row {
        display: flex;
        gap: 10px;
        width: max-content;
      }
      .actions effwerk-button {
        flex: none;
      }
      :host([busy]) .actions effwerk-button {
        opacity: 0.4;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms;
      }
      /* 有这一排时，滚动分隔线画在它下面（标题栏那条不画，见 render） */
      .actions.is-scrolled::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: calc((var(--effwerk-page-head-gap) - var(--effwerk-page-ink-room) - 4px) * -1);
        left: 0;
        height: 1px;
        background: var(--effwerk-border-soft);
      }
      h2 {
        ${Q}
        /* margin-right: auto 把标题右边的空间全吃掉，⋮ 和 ✕ 自然被推到右端 ——
           不需要在中间塞一个空元素撑位。左边的 5 是图标到标题的间距（图标字形本身两边还各有一点留白）。 */
        margin: 0 auto 0 5px;
        font-size: 15px;
        font-weight: 400;
        line-height: 1;
      }

      /* 标题栏固定，只有这里滚。min-height:0 不能少，
         否则 flex item 的默认 min-height:auto 会顶着不让它收缩。 */
      /* **滚的是 effwerk-scroll**（滚动一律走它，COMPONENTS C17）。
         横向不滚（axis="y"）：内容永远不比面板宽（分组 100%、表自己横滚），能超出去的
         只有图标按钮的提示气泡（绝对定位，算进可滚动内容）—— 不封的话附件框右上角
         那个 ? 一挂气泡，面板底下就多一条横滚动条。
         **不再需要 scrollbar-gutter**：自己画的那根条浮在内容上、不占宽，
         有没有滚动条内容都是同一个宽度（gutter 当初就是为了挡住「条一出现内容被挤窄」）。
         滚到头不接力那条在组件里（.view 上的 overscroll-behavior: contain）。 */
      /* **内容区的竖条可以从顶上一排东西的下面开始**（--effwerk-page-scroll-top，缺省同滚动条自己的 inset）：
         内容区第一块是一排要满出到面板边的工具条时（管理面板的 panel-bar），条画在它右端会叠在一起，
         给它「工具条高 + 间距」，条就从工具条下面开始。
         这个值从第一块内容的上沿算：滚动口上沿到第一块内容还有给字顶留的余量（--effwerk-page-ink-room），这里加回去。
         只转给 .body 这一根：.content 里把两个变量都收回，slot 进来的内容里另有的 effwerk-scroll 不受影响 */
      .body {
        flex: 1 1 auto;
        min-height: 0;
        --effwerk-scroll-inset-top: calc(var(--effwerk-page-scroll-top, var(--effwerk-scroll-inset, 2px)) + var(--effwerk-page-ink-room));
      }
      /* 内容左右各 15。**最小宽还是老的「面板宽 - 30」**（默认 390），
         内容更宽就把面板一起撑开，所以这里不能再写死 width。
         滚动条是 effwerk-scroll 自己画的、浮在内容上不占宽，有没有滚动条内容都一样宽 */
      /* **面板里的东西一律竖排 flex + gap**，间距不靠
         「:where(A, B…) + :where(A, B…) { margin-top: 15px }」那种要手工登记的相邻名单：
         那种名单每加一种字段就得往两个名单里各补一次，漏登记的字段前后间距就是 0。
         gap 认的是「块与块之间」，谁都不用登记，新加字段自动就对。

         少数几块要别的间距，自己写 margin-top: calc(总数 - gap)，**注释里把「总数」写出来** ——
         读的人一眼看到的是「这块前面一共留多少」，不是一个减出来的差值。
         （反引号在 css 模板里会截断字符串，注释里别写。） */
      /* 加载中（busy）：已有的内容压暗（200ms 之后，快的请求不闪）；外面那层 inert 挡住鼠标和键盘 */
      .slotted {
        display: contents;
      }
      ::slotted(*) {
        transition: opacity 0s;
      }
      :host([busy]) ::slotted(*) {
        opacity: 0.4;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms;
      }
      /* 还没有内容时那行「正在加载…」：同样 200ms 之后才出现 */
      .loading {
        padding: 20px 0;
        color: var(--effwerk-text-muted);
        font-size: 14px;
        text-align: center;
        opacity: 0;
        animation: appear calc(0.15s * var(--effwerk-motion, 1)) 200ms forwards;
      }
      @keyframes appear {
        to {
          opacity: 1;
        }
      }
      .failed {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        color: var(--effwerk-red);
        font-size: 14px;
      }
      .retry {
        color: var(--effwerk-brand);
        font: inherit;
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      /* 标题栏下沿的进度条：0 高，画在滚动分隔线那条位置上（标题栏的下外边距底下） */
      .progress {
        flex: none;
        --effwerk-progress-offset: -1px;
      }
      /* 面板里 effwerk-table-card 的 flat：去了托盘，卡片头的底色是面板的白底、按钮照旧浅灰
         （缺省按页面底色算、浅色下按钮换白底，见 effwerk-table-card 文件头「窄屏上的托盘」）。自定义属性沿组合树传给 slot 进来的卡片 */
      .content {
        --effwerk-table-card-flat-bg: var(--effwerk-surface);
        --effwerk-table-card-flat-fill: var(--effwerk-fill);
        display: flex;
        flex-direction: column;
        gap: var(--effwerk-page-gap, 15px);
        box-sizing: border-box;
        min-width: calc(var(--effwerk-page-w) - 30px);
        margin: 0 15px;
        padding-top: var(--effwerk-page-ink-room);
        padding-bottom: 15px;
        --effwerk-scroll-inset-top: initial;
        --effwerk-page-scroll-top: initial;
      }

      /* ⋮ 到 ✕ 的间距 */
      .more {
        margin-right: 20px;
      }
      /* 标题栏按钮（tools，修订 457）：彼此 10、到 ⋮ 10；没有 ⋮ 时最后一颗到 ✕ 20（同 ⋮ 到 ✕） */
      .tool {
        margin-right: 10px;
      }
      .tool.last {
        margin-right: 20px;
      }

      /* ⋮ 的浮层不放在 .page 里，而是作为它的兄弟节点浮在外面。

         为什么：.page 是 fixed + z-index，自成层叠上下文，浮层只要还是它的后代，
         就永远浮不到一张盖住面板的遮罩之上 —— 于是只能在面板内部再画第二张遮罩。
         而两张半透明的纸盖同一块圆角像素，抗锯齿覆盖率必然对不上：veil 画方角，
         圆角切掉的那几个像素被压暗两次，发黑（#141414）；veil 跟着描圆角或者靠
         overflow:hidden 裁，面板自己的白边又只被压暗了一部分，发白（#5F5F5F）。
         换半径、换裁法都躲不掉，只要是两层就有边。

         挪出来之后全局只剩一张遮罩。确认气泡原先一出来就把遮罩抬到面板之上（902）、连毛玻璃一起盖住面板；
         **组件库修订 244 起不再抬**：确认气泡（不论在 ⋮ 上还是面板内容里）只让面板压暗一层（.page.dimmed，
         比遮罩轻、不模糊；面板外面那层遮罩照旧在面板底下）。那层压在不透明的面板上，圆角处只差一两个抗锯齿像素，看不出来。

         **子菜单本身不压暗**：只是挑一项、不造成改动，压暗面板反倒像是要表态；面板照常亮着，
         点外面 / Esc 收起菜单（effwerk-menu 的浮层不是 modal）。浮层照旧挪在 .page 外面 ——
         确认气泡是从同一个位置接着弹出来的，要浮在压暗的面板之上。

         位置在打开时照着标题栏里那个真 ⋮ 量一次（#anchor），不写死偏移 ——
         面板是 fixed 的、标题栏也不跟着滚，量完在浮层关掉前不会再变。 */
      .float {
        position: fixed;
        z-index: var(--effwerk-page-float-z, 903);
        /* 浮层是 inline-block，行盒会在 anchor 下面多留 4px */
        line-height: 0;
      }
      .float .anchor {
        display: block;
      }

      /* **手机上铺满宽度、四周留 5**（组件库修订 313 起视口 ≤ 500 全屏，修订 349 改成四周留 5、高随内容，用户定：
         修订 313 的出发点是 PDA 实拍一屏只放得下两张卡、四层留白叠在一起；全屏之后只有一个日期字段的筛选面板也铺满整屏白底，
         看不出是叠在列表上的一层，所以外框离屏幕四边各留 5、圆角和投影照画，高度照大屏随内容、最高到屏幕高减上下 5）：
         视口 ≤ 500（手机、PDA 竖屏；最宽的 Pro Max 440，安卓把显示调到最小也不到 500）时面板宽 = 屏幕宽 - 10，顶部对齐（离上沿 5），
         标题栏和内容左右 10（修订 313 收的这一档不变）。折叠屏展开（600 起）、平板、手机横屏照上面那条居中。
         上、左、右再加上安全区（PWA 的状态栏、横向的刘海），面板不钻进去；底边不让出手势条那一截。
         每一层（level 1、2…）都摆在同一个位置：上一层盖住下一层，下一层比上一层高时露出的那截在遮罩底下。
         界限 500 也写在 FULL_QUERY（开合动画按它换成淡入 + 上移），两处一起改 */
      @media (max-width: 500px) {
        .page {
          --effwerk-page-w: calc(
            100vw - 10px - env(safe-area-inset-left, 0px) - env(safe-area-inset-right, 0px)
          );
          top: calc(5px + env(safe-area-inset-top, 0px));
          left: calc(5px + env(safe-area-inset-left, 0px));
          transform: none;
          width: var(--effwerk-page-w);
          min-width: var(--effwerk-page-w);
          max-width: var(--effwerk-page-w);
          /* 底边离屏幕 5、不再让出底部安全区（用户反馈）：iPhone 底下手势条那一截（34）加 5 是一大块空白，
             修订 400 之前 iOS 把 dvh 算大、面板本来就伸进那一截，修订 400 按实测高度取小之后空白才露出来；
             面板是圆角卡片、里面可以滚，手势条压在它的最下沿上不挡操作（同系统自己的底部弹层） */
          max-height: calc(100vh - 10px - env(safe-area-inset-top, 0px));
          max-height: calc(100dvh - 10px - env(safe-area-inset-top, 0px));
          max-height: calc(min(100dvh, var(--effwerk-viewport-height, 100dvh)) - 10px - env(safe-area-inset-top, 0px));
        }
        .head {
          margin-right: 10px;
          margin-left: 10px;
        }
        .head.is-scrolled::after {
          right: -10px;
          left: -10px;
        }
        .actions .strip::part(viewport) {
          padding-right: 10px;
          padding-left: 10px;
        }
        .content {
          min-width: calc(var(--effwerk-page-w) - 20px);
          margin: 0 10px;
        }
      }
    `];#E;get#i(){return this.#E}set#i(e){const t=this.#E;this.#E=e,d(this,"#menuOpen",t,e)}#C=new Set;#M=!1;get#w(){return this.#M}set#w(e){const t=this.#M;this.#M=e,d(this,"#dimmed",t,e)}#L;get#e(){return this.#L}set#e(e){const t=this.#L;this.#L=e,d(this,"#pending",t,e)}#T;get#r(){return this.#T}set#r(e){const t=this.#T;this.#T=e,d(this,"#anchor",t,e)}#z;get#o(){return this.#z}set#o(e){const t=this.#z;this.#z=e,d(this,"#scrolled",t,e)}#f=new oe(this);#t={element:this,rank:()=>Number(this.level)||0,active:()=>this.open&&this.isConnected&&G()===this,contains:e=>u(this,e),restore:()=>this.#f.restore(()=>this.#c?.focus({preventScroll:!0})),enter:e=>this.#f.enter(this.#Y,e,()=>this.#c?.focus({preventScroll:!0})),focus:()=>this.#G(),reapplyScrim:()=>this.#ee(),box:()=>this.renderRoot?.querySelector(".page")??null,onStackChange:()=>this.#ne()};#P=!1;get#h(){return this.#P}set#h(e){const t=this.#P;this.#P=e,d(this,"#stacked",t,e)}#ne(){this.#h=this.#R().length>0}#R(){const e=S(),t=e.indexOf(this.#t);return t<0?[]:e.slice(0,t).map(i=>i.element).filter(i=>i&&i!==this&&i.localName==="effwerk-page"&&i.open&&i.isConnected)}#A=null;get#n(){return this.#A}set#n(e){const t=this.#A;this.#A=e,d(this,"#jumpItems",t,e)}#k=new Map;#O=0;#p=null;#v=!1;#V(){if(this.locked||this.#s)return;const e=this.#R().reverse(),t=[this],i=[];this.#k=new Map;let s=!1;for(const[o,l]of e.entries()){const f="layer-"+o;if(i.push({value:f,label:l.heading||p("Untitled")}),this.#k.set(f,{to:l,close:[...t]}),l.locked){s=!0;break}t.push(l)}if(!i.length)return;s||(i.push({value:"all",label:p("Close all")}),this.#k.set("all",{to:null,close:[...t]}));const r=this.renderRoot.querySelector(".close");if(!r)return;const n=r.getBoundingClientRect();this.#r={left:n.left,top:n.top,width:n.width,height:n.height},this.#n=i,this.#i=!0}#oe(e){const t=this.#k.get(e);if(this.#n=null,this.#i=!1,!t)return;const i=()=>this.#he(t.close),s=t.close.flatMap(r=>#S in r?r.#re():[]);if(s.length){this.#e={confirm:p("Discard unsaved changes?"),discard:s,run:i};return}if(!t.to){this.#e={confirm:p("Close all @{n} layers?",{n:t.close.length}),run:i};return}i()}#ae=e=>{!this.#h||this.locked||e.pointerType!=="mouse"&&(clearTimeout(this.#O),this.#v=!1,this.#p={x:e.clientX,y:e.clientY},this.#O=setTimeout(()=>{this.#v=!0,this.#V()},ge))};#le=e=>{this.#p&&Math.hypot(e.clientX-this.#p.x,e.clientY-this.#p.y)>10&&this.#d()};#d=()=>{clearTimeout(this.#O),this.#p=null};#fe=e=>{this.#h&&(e.preventDefault(),this.#d(),this.#s||this.#V())};async#he(e){const t=e.filter(r=>r.isConnected&&r.open&&!r.#x),i=[];for(const r of t)i.push(new Promise(n=>{r.#Z(n,{hold:!0})||n()}));await Promise.all(i);const s=r=>r.forEach(n=>n.#l?.style.removeProperty("opacity"));for(const[r,n]of t.entries()){if(n.isConnected&&n.open){n.#I(!1);const o=Date.now()+1e3;for(;n.isConnected&&Date.now()<o;)await new Promise(l=>requestAnimationFrame(l))}if(n.#l?.style.removeProperty("opacity"),n.isConnected&&n.open){s(t.slice(r+1));return}}}#ce(){if(this.#v){this.#v=!1;return}this.#Me()}get#X(){return R()===this.#t}get#c(){return this.renderRoot.querySelector(".dialog")}get#Y(){return this.#s&&this.renderRoot.querySelector(".float")||this.renderRoot.querySelector(".page")}#J(){for(const{ancestor:e,message:t}of me)U.has(e)||!we(this,e)||(U.add(e),console.warn(t,this))}constructor(){super(),this.addEventListener("keydown",e=>{this.#ie=this.#s?e:null},!0),this.addEventListener("keydown",e=>this.#we(e)),this.addEventListener("effwerk-dim",e=>{e.stopPropagation();const t={};this.#C.add(t),this.#w=!0,e.detail.release=()=>{this.#C.delete(t),this.#w=this.#C.size>0}}),this.addEventListener("pointerdown",e=>{this.#D=e.composedPath()[0]??null},!0),this.addEventListener("effwerk-form-unsaved",e=>{const t=e.composedPath()[0];e.detail?.unsaved?this.#S.add(t):this.#S.delete(t)}),this.open=!1,this.icon="article",this.heading="",this.width=0,this.fit=!1,this.level=0,this.locked=!1,this.menu=[],this.tools=[],this.actions=[],this.#e=null,this.#i=!1,this.#o=!1,this.#r=null}createRenderRoot(){const e=super.createRenderRoot();return this.#f.track(e),e}connectedCallback(){super.connectedCallback(),le(this),he(),this.hasUpdated&&this.open&&(this.#me(),this.#b(!0))}disconnectedCallback(){super.disconnectedCallback(),fe(this),cancelAnimationFrame(this.#a),this.#a=0,this.#K(),this.#b(!1),this.#m(!1),y(this),P(this.#t),queueMicrotask(()=>{this.isConnected||this.#te()})}#a=0;#q=null;#x=null;#y=null;#u=null;#N=!1;get#l(){return this.renderRoot?.querySelector(".page")??null}#g=null;#H(){return!!this.renderRoot?.querySelector(".slotted > slot")?.assignedNodes({flatten:!0}).some(t=>t.nodeType===Node.ELEMENT_NODE||t.textContent.trim())}#pe(){const e=this.#l,t=w();if(this.#q=ne(),!(!e||t==="none"||typeof e.animate!="function")){if(!this.failed&&!this.#H()){this.#de(e);return}this.#Q(e,t)}}#de(e){const t=e.animate([{opacity:0},{opacity:0}],{duration:de*k(),fill:"forwards"});e.style.pointerEvents="none",this.#g=t,t.finished.then(()=>this.#m(!0),()=>{})}#m(e){const t=this.#g;if(!t)return;this.#g=null,t.cancel();const i=this.#l;if(!i||(i.style.pointerEvents="",!e||!this.open||!this.isConnected))return;this.#u={width:i.offsetWidth,height:i.offsetHeight},this.#N=!!this.busy||!this.#H();const s=w();s!=="none"&&this.#Q(i,s)}#Q(e,t){const i=k();if(t==="fade"){e.animate([{opacity:0},{opacity:1}],{duration:120*i,easing:"linear"});return}if(F()){e.animate([{opacity:0},{opacity:1}],{duration:110*i,easing:"linear"}),e.animate([{translate:"0px 16px"},{translate:"0px 0px"}],{duration:200*i,easing:q}).finished.then(()=>$(),()=>{});return}const s=this.#q;e.style.transformOrigin=B(e,s),e.animate([{opacity:0},{opacity:1}],{duration:(s?110:80)*i,easing:"linear"}),e.animate([{scale:s?"0.9":"0.94",translate:D(e,s,.35,96)},{scale:"1",translate:"0px 0px"}],{duration:(s?200:180)*i,easing:s?pe:q}).finished.then(()=>{e.style.transformOrigin="",$()},()=>{})}#Z(e,{hold:t=!1}={}){const i=this.#l,s=w();if(this.#g)return this.#m(!1),!1;if(!i||s==="none"||typeof i.animate!="function")return!1;const r=k(),n=this.#q;let o;s==="fade"?o=i.animate([{opacity:1},{opacity:0}],{duration:100*r,easing:"linear",fill:"forwards"}):F()?o=i.animate([{opacity:1,translate:"0px 0px"},{opacity:0,translate:"0px 12px"}],{duration:110*r,easing:N,fill:"forwards"}):(i.style.transformOrigin=B(i,n),o=i.animate([{opacity:1,scale:"1",translate:"0px 0px"},{opacity:0,scale:"0.94",translate:D(i,n,.2,48)}],{duration:110*r,easing:N,fill:"forwards"})),i.style.pointerEvents="none",this.#x=o,t||this.dispatchEvent(new CustomEvent("effwerk-page-closing",{bubbles:!0,composed:!0,detail:{duration:o.effect?.getComputedTiming?.().endTime??0}}));let l;y(this,{holdUntil:new Promise(h=>l=h)});const f=()=>{this.#x=null,t&&(i.style.opacity="0"),o.cancel(),i.style.pointerEvents="",i.style.transformOrigin="";try{e()}finally{requestAnimationFrame(()=>l())}};return o.finished.then(f,f),!0}#b(e){if(!e||typeof ResizeObserver!="function"){this.#y?.disconnect(),this.#u=null;return}const t=this.#l;t&&(this.#y??=new ResizeObserver(()=>this.#ue()),this.#y.disconnect(),this.#u=null,this.#y.observe(t))}#ue(){const e=this.#l;if(!e||!this.open)return;const t={width:e.offsetWidth,height:e.offsetHeight},i=this.#u,s=this.#N;if(this.#u=t,this.#N=!!this.busy||!this.#$,!i||!s)return;const r=t.width-i.width,n=t.height-i.height;r<=1&&n<=1||this.#ge(e,Math.max(r,0),Math.max(n,0))}#ge(e,t,i){const s=w();if(s==="none"||typeof e.animate!="function")return;const r=k(),n=e.querySelector(":scope > .body");if(s==="fade"){n?.animate([{opacity:0},{opacity:1}],{duration:120*r,easing:"linear"});return}const o=e.offsetWidth,l=e.offsetHeight;if(!o||!l)return;const f=20,h=Math.min(t,f),I=Math.min(i,f),v=120*r,M="cubic-bezier(0.2, 0.8, 0.2, 1)",x=H(),g=document.createElement("div");g.className="backing",g.style.transformOrigin=x?"top center":"top left",e.prepend(g),this.toggleAttribute("data-growing",!0);const _=g.animate([{scale:`${(o-h)/o} ${(l-I)/l}`},{scale:"1 1"}],{duration:v,easing:M});if(h>1){const W=x?-h/2:-h,j=x?h/2:0;for(const T of e.querySelector(":scope > .head")?.children??[]){const z=T.matches(".tool, .more, .close")?W:j;z&&T.animate([{translate:`${z}px 0`},{translate:"0 0"}],{duration:v,easing:M})}}n?.animate([{opacity:0},{opacity:1}],{duration:110*r,delay:v*.4,easing:"linear",fill:"backwards"});const L=()=>{g.remove(),this.removeAttribute("data-growing"),$()};_.finished.then(L,L)}#G(){const e=this.#c;e&&te([e],{preventScroll:!0})||(cancelAnimationFrame(this.#a),this.#a=requestAnimationFrame(()=>{if(this.#a=0,!this.open||!this.isConnected||!this.#X)return;const t=m();t&&t!==document.body&&u(this,t)||this.#c?.focus({preventScroll:!0})}))}#me(){b(this.#t,{keepOrder:!0}),this.#F(),this.#B("reattach"),this.#J()}#F(){this.#ee();const e=S(),t=e.indexOf(this.#t);if(!(t<0))for(const i of e.slice(t+1))i.reapplyScrim?.()}#ee(){const e=this.level>0?O(this.level)-1:null;Z(this,void 0,e)}#B(e){const t=m(),i=!!t&&t!==document.body&&u(this,t);if(e==="open"){if(i)return;this.#f.rememberOpener(t)}else if(t&&se(t))return;const s=R();if(s===this.#t){if(i||e==="reattach"&&this.#f.restoreLast())return;this.#G();return}if(!s||e==="reattach")return;const r=!!t&&t!==document.body&&s.contains(t);(e==="open"||i)&&!r&&s.focus()}#te(){cancelAnimationFrame(this.#a),this.#a=0,this.#D=null,P(this.#t),this.#f.release()}#we(e){if(e.defaultPrevented||!this.open)return;if(e.key!=="Tab"){this.#ke(e);return}if(!this.#X)return;const t=this.#c,i=this.#Y;if(!i||!t)return;this.#ie===e&&!this.#s&&m()===t&&this.renderRoot.querySelector(".more")?.focus({preventScroll:!0});const s=this.#s&&i.classList.contains("float")?i.querySelector("effwerk-menu"):null;if(s&&e.composedPath().includes(s))return;const r=ie(i);!r.length&&s?.open&&(e.preventDefault(),s.focus({preventScroll:!0}),m()!==t&&u(i,m()))||ee(e,i,r,{fallback:t})}#ie=null;#ke(e){if(e.isComposing)return;const t=ve(e);if(!t)return;const i=this.#c;if(!i||e.composedPath()[0]!==i||(e.preventDefault(),t==="none"))return;const s=t.endsWith("-up")||t==="top",r=this.#ve(s);if(!r)return;if(t==="top"||t==="bottom"){r.scrollTop=t==="top"?0:r.scrollHeight;return}const n=Math.max(1,Math.round(r.clientHeight*.875)),o=t.startsWith("line")?ke:n;r.scrollBy({top:s?-o:o})}#D=null;#ve(e){const t=this.renderRoot.querySelector(".body"),i=E(t),s=this.#D;if(s?.isConnected&&u(this,s)){let n=!1;for(let o=s;o&&o!==this;o=ye(o)){const l=E(o);if(l&&(o!==t&&(n=!0),xe(l,e)))return l}if(n)return i&&C(i)?i:null}if(i&&C(i))return i;const r=this.renderRoot.querySelector(".content slot");return be(r?.assignedElements({flatten:!0})??[],t)}get#s(){return this.#i||!!this.#e}willUpdate(e){(e.has("busy")||e.has("failed"))&&this.#K()}updated(e){if(e.has("level")){const t=this.open&&S().includes(this.#t),i=O(this.level);this.level>0?(this.style.setProperty("--effwerk-page-z",String(i)),this.style.setProperty("--effwerk-page-float-z",String(i+2))):(this.style.removeProperty("--effwerk-page-z"),this.style.removeProperty("--effwerk-page-float-z")),t&&(b(this.#t),this.#F(),this.#B("reorder"))}e.has("open")&&(this.open?(this.#ye(),b(this.#t),this.#F(),this.#B("open"),this.#J(),this.#pe(),this.#b(!0)):(this.#i=!1,this.#e=null,this.#b(!1),this.#m(!1),y(this),ae(this.renderRoot.querySelector(".content slot")?.assignedElements({flatten:!0})??[]),this.#te())),this.#g&&this.open&&(this.failed||this.#H())&&this.#m(!0)}#xe(e){const t=e.detail.top>0;t!==this.#o&&(this.#o=t)}#ye(){const e=this.renderRoot.querySelector(".body");if(!e)return;const t=()=>{e.viewport&&(e.viewport.scrollTop=0),this.#be()};e.viewport?t():e.updateComplete.then(t)}#be(){this.#o=(this.renderRoot.querySelector(".body")?.viewport?.scrollTop??0)>0}#Se(){const e=this.renderRoot.querySelector(".more");if(!e)return;const t=e.getBoundingClientRect();this.#r={left:t.left,top:t.top,width:t.width,height:t.height},this.#i=!0}#$e(){const e=Array.isArray(this.actions)?this.actions:[];return e.length>A&&!this.#se&&(this.#se=!0,console.warn("effwerk-page 的 actions 最多写 "+A+" 个（RULES §4 版式第 5 条），其余放 menu。",this)),e}#se=!1;#Ee(e,t){if(!(e.disabled||this.#s)){if(e.confirm){const i=t.getBoundingClientRect();this.#r={left:i.left,top:i.top,width:i.width,height:i.height},this.#e={...e,placement:"cover-start"};return}this.#U(e.value)}}#Ce(e){const t=this.menu.find(i=>i.value===e);if(t?.confirm){this.#e=t;return}this.#U(e)}#U(e){this.#e=null,this.dispatchEvent(new CustomEvent("effwerk-menu",{detail:{value:e},bubbles:!0,composed:!0}))}focus(e){this.renderRoot?.querySelector(".dialog")?.focus(e)}#S=new Set;#re(){return[...this.#S].filter(e=>e.isConnected&&e.unsaved&&u(this,e))}#Me(){const e=this.#re();if(!e.length){this.close();return}const t=this.renderRoot.querySelector(".close");if(!t)return;const i=t.getBoundingClientRect();this.#r={left:i.left,top:i.top,width:i.width,height:i.height},this.#e={confirm:p("Discard unsaved changes?"),discard:e}}close(){this.#x||this.open&&this.isConnected&&this.#Z(()=>this.#I(!0))||this.#I(!1)}#Le(){for(const e of this.renderRoot?.querySelectorAll(".head effwerk-icon-button")??[]){if(e.hasAttribute("data-no-hover"))continue;e.setAttribute("data-no-hover","");const t=()=>{e.removeAttribute("data-no-hover"),e.removeEventListener("pointerleave",t),e.removeEventListener("pointerdown",t)};e.addEventListener("pointerleave",t),e.addEventListener("pointerdown",t)}}#I(e){this.#R().at(-1)?.#Le();const t=e&&!this.isConnected;this.open=!1,this.#e=null,t||this.dispatchEvent(new CustomEvent("effwerk-close",{bubbles:!0,composed:!0}))}#Te(){if(!this.#s||!this.#r)return"";const{left:e,top:t,width:i,height:s}=this.#r,r=c`
      <span class="anchor" slot="anchor" style="width:${i}px;height:${s}px"></span>
    `,n=o=>o.stopPropagation();return c`
      <div class="float" style="left:${e}px;top:${t}px">
        ${this.#e?c`
              <effwerk-confirm
                open
                message=${this.#e.confirm}
                color=${this.#e.confirmColor==="green"?"green":"red"}
                placement=${this.#e.placement??"cover-end"}
                @effwerk-confirm=${o=>{n(o);const{discard:l,run:f}=this.#e;if(f){this.#e=null;for(const h of l??[])h.discard?.();f();return}if(!l){this.#U(this.#e.value);return}this.#e=null;for(const h of l)h.discard?.();this.close()}}
                @effwerk-cancel=${o=>{n(o),this.#e=null}}
                @effwerk-open=${n}
                @effwerk-close=${o=>{n(o),this.#e=null}}
              >
                ${r}
              </effwerk-confirm>
            `:c`
              <effwerk-menu
                open
                .items=${this.#n??this.menu}
                @effwerk-select=${o=>{if(n(o),this.#n){this.#oe(o.detail.value);return}this.#Ce(o.detail.value)}}
                @effwerk-open=${n}
                @effwerk-close=${o=>{n(o),this.#i=!1,this.#n&&queueMicrotask(()=>this.#n=this.#i?this.#n:null)}}
              >
                ${r}
              </effwerk-menu>
            `}
      </div>
    `}#_=!1;get#$(){return this.#_}set#$(e){const t=this.#_;this.#_=e,d(this,"#hasContent",t,e)}#ze(e){this.#$=e.target.assignedNodes({flatten:!0}).some(t=>t.nodeType===Node.ELEMENT_NODE||t.textContent.trim())}#W=!1;#j=0;#K(){clearTimeout(this.#j),this.#j=0,this.#W=!1}#Pe=()=>{this.busy||this.#W||(this.#W=!0,this.#j=setTimeout(()=>this.#K(),1e3),this.dispatchEvent(new CustomEvent("effwerk-retry",{bubbles:!0,composed:!0})))};#Re(){const e=this.#$e();return!e.length||this.failed&&!this.busy?"":c`
      <div class="actions ${this.#o?"is-scrolled":""}" ?inert=${this.busy}>
        <effwerk-scroll class="strip" axis="x">
          <div class="row" role="toolbar">
            ${e.map(t=>c`
                <effwerk-button ?disabled=${!!t.disabled} @click=${i=>this.#Ee(t,i.currentTarget)}>${t.label}</effwerk-button>
              `)}
          </div>
        </effwerk-scroll>
      </div>
    `}render(){const e=this.width?`--effwerk-page-width:${this.width}px`:"",t=this.#Re();return c`
      <div class="dialog" role="dialog" aria-modal="true" aria-labelledby=${this.heading?"heading":X} tabindex="-1">
        <section class="page ${this.#w?"dimmed":""}" style=${e}>
          <header class="head ${this.#o&&!t?"is-scrolled":""}">
            <effwerk-icon name=${this.icon} .size=${24}></effwerk-icon>
            <h2 id="heading">${this.heading}</h2>
            ${(this.tools??[]).map((i,s,r)=>c`
                <effwerk-icon-button
                  class="tool ${s===r.length-1&&!this.menu.length?"last":""}"
                  icon=${i.icon}
                  tone="plain"
                  icon-size="24"
                  label=${i.label}
                  ?pressed=${!!i.pressed}
                  ?disabled=${!!i.disabled}
                  @click=${()=>this.dispatchEvent(new CustomEvent("effwerk-tool",{detail:{value:i.value},bubbles:!0,composed:!0}))}
                ></effwerk-icon-button>
              `)}
            ${this.menu.length?c`
                  <effwerk-icon-button
                    class="more"
                    icon="more_vert"
                    tone="plain"
                    icon-size="24"
                    label=${p("More")}
                    aria-haspopup="menu"
                    aria-expanded=${this.#s?"true":"false"}
                    @click=${()=>this.#Se()}
                  ></effwerk-icon-button>
                `:""}
            <effwerk-icon-button
              class="close ${this.#h?"stacked":""}"
              icon="close"
              tone=${this.#h?"quiet":"plain"}
              icon-size="24"
              label=${p("Close")}
              ?disabled=${this.locked}
              @pointerdown=${this.#ae}
              @pointermove=${this.#le}
              @pointerup=${this.#d}
              @pointercancel=${this.#d}
              @pointerleave=${this.#d}
              @contextmenu=${this.#fe}
              @click=${()=>this.#ce()}
            ></effwerk-icon-button>
          </header>
          ${t}
          <effwerk-progress class="progress" ?active=${this.busy}></effwerk-progress>
          <effwerk-scroll class="body" axis="y" @effwerk-scroll=${this.#xe}>
            <div class="content">
              ${this.failed&&!this.busy?c`<div class="failed" role="alert">
                    ${this.failed}<button type="button" class="retry" @click=${this.#Pe}>${p("Retry")}</button>
                  </div>`:""}
              ${this.busy&&!this.#$?c`<div class="loading" role="status">${p("Loading…")}</div>`:""}
              <div class="slotted" ?inert=${this.busy}><slot @slotchange=${this.#ze}></slot></div>
            </div>
          </effwerk-scroll>
        </section>
        ${this.#Te()}
      </div>
    `}}customElements.get("effwerk-page")||customElements.define("effwerk-page",Se);export{Se as EffwerkPage};
