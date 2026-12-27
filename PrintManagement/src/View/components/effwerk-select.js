/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as R,html as a,css as E,nothing as d}from"../lit.js";import{tokens as q,resetButton as z,trimTextBox as k,trimLine as y,fieldLabel as A,fieldHint as B,fieldHelp as L,registerArialCjk as O,fieldRequired as N,fieldError as D,searchInput as M,checkMark as P,pickOption as T}from"./theme.js";import"./effwerk-scroll.js";import{showScrim as W,hideScrim as $,scrimOwner as j,isScrim as F}from"./utils/scrim.js";import{resolveFlip as H,anchorVisible as V,clampToViewport as S,viewportRect as I,watchLayout as U,placeFixed as K,scrollMovesAnchor as Y,scrollSnapshot as G,scrolledSince as X,OPEN_GRACE as _,MARGIN as m}from"./utils/placement.js";import{stateChanged as g}from"./utils/state.js";import{layoutScale as C}from"./utils/motion.js";import{DASH as Z}from"./utils/format.js";import{FormControl as J}from"./utils/formControl.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import{T as b,subscribe as Q,unsubscribe as ee}from"./utils/i18n.js";function te(w,e){return String(w.label).toLowerCase().includes(e)||w.sublabel!=null&&String(w.sublabel).toLowerCase().includes(e)?!0:(w.keywords==null?[]:[].concat(w.keywords)).some(i=>String(i).toLowerCase().includes(e))}class ie extends J(R){static properties={options:{attribute:!1},value:{type:String},multiple:{type:Boolean,reflect:!0},values:{attribute:!1},selectAll:{type:Boolean,attribute:"select-all"},placeholder:{type:String},variant:{type:String,reflect:!0},icon:{type:String,reflect:!0},modal:{type:Boolean,reflect:!0},searchable:{type:Boolean,reflect:!0},showSublabel:{type:Boolean,attribute:"show-sublabel",reflect:!0},searchPlaceholder:{type:String,attribute:"search-placeholder"},width:{type:Number},label:{type:String},field:{type:String},hint:{type:String},help:{type:String},required:{type:Boolean},error:{type:String},ariaLabel:{type:String,attribute:"aria-label"},disabled:{type:Boolean,reflect:!0},open:{type:Boolean,reflect:!0}};static styles=[q,z,P,E`
      :host {
        display: inline-block;
        position: relative;
        font-family: var(--effwerk-font);
        /* 收起态、浮层的字体栈：--effwerk-font 前面插上 Arial 的别名（theme.js 的 registerArialCjk）。
           苹方、Helvetica Neue 排在别名前面，所以 macOS / iOS 和以前逐字相同 */
        --effwerk-select-font: var(--effwerk-font-centered);
      }

      /* 字段名那一行。**和 effwerk-input 是同一份规格**（theme.js 的 fieldLabel /
         fieldHint 片段），所以下拉和挨着它的输入框标题永远齐平。
         label 没给就整个不画，布局一个像素都不动。 */
      label {
        ${A}
      }
      /* ✳ 同 effwerk-input：画布 14 得到 10 的字形，外框再锁到 10 × 10。
         ⚠ 必须写在这儿 —— 下面那条裸的 effwerk-icon 选择器（收起态那个 ⌃⌄ 是 8 × 14）
         会一并命中它，靠 .required 的优先级压回来。 */
      .required {
        ${N}
      }
      .hint {
        ${B}
      }

      /* 收起态 + 浮层包一层，**浮层的定位基准是它、不是 :host** ——
         基准留在 :host 上的话，一加 label 那一行，.panel 会从
         label 顶上开始算，「盖住收起态」当场变成「盖住 label」。
         没有 label 时它撑满 :host，几何和以前逐像素相同。
         浮层画进顶层之后（文件顶上）基准是 #reflow 量的这一格的视口矩形，道理不变 */
      .anchor {
        display: block;
        position: relative;
      }
      .box {
        display: flex;
        align-items: center;
        gap: 15px;
        box-sizing: border-box;
        width: var(--effwerk-select-width, auto);
        /* 宽度照旧随文本走，但**不许顶出外面的容器**：320 的屏上
           一个长的公司名自然宽 300 多，比顶栏能给的还宽。 */
        max-width: 100%;
        height: var(--effwerk-select-height, 44px);
        padding: 0 15px 0 15px;
        /* 描边和输入框走同一个变量（--effwerk-input-border）：表单里输入框和下拉挨着摆，两种灰一眼就看得出来。
           没给变量时还是 --effwerk-border */
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        /* 收起态的底色单独一个变量：工具条上和浅底按钮并排时给 --effwerk-fill，
           浮层照旧走 --effwerk-input-background（白），不跟着变灰 */
        background: var(--effwerk-select-box-background, var(--effwerk-input-background, light-dark(#ffffff, #141414)));
        color: var(--effwerk-text);
        /* 收起态和浮层（下面 .panel）用同一份字体栈：中文界面在 Windows 上把基线挪到汉字居中的位置（theme.js 的 registerArialCjk） */
        font-family: var(--effwerk-select-font);
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: 1;
        text-align: left;
      }
      .box:disabled {
        color: var(--effwerk-text-placeholder);
        /* 禁用不能选，底色同其它控件的禁用态 #EEEEEE（可编辑的才白底） */
        background: var(--effwerk-fill-input);
      }
      .label {
        /* **窄到装不下就省略号**（框已经 max-width: 100%，收不住的只剩这行字）。
           **只横向裁、纵向不裁**：省略号要 overflow 不是 visible，但 hidden 把纵向一起裁了 ——
           text-box 把行盒裁到 cap–baseline，降部（g / y / 括号底）和 0 / 8 的 overshoot 都在盒子外面。
           不用「上下各补 3 再用负外边距抵掉」：16px 的 Arial 降部 + 抗锯齿超过 3，125% / 150% 下仍切掉最底下一行像素（实测）。
           overflow-x: clip 配 overflow-y: visible 是合法组合（hidden 配 visible 会被算成 auto），
           省略号照常、纵向一点不裁；前面那条 hidden 留给不认 clip 的老浏览器 */
        flex: 1 1 auto;
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        white-space: nowrap;
        /* **故意不加 trimTextBox**（同 effwerk-filter 的 .count）：苹方没有可用的 cap 高度度量，
           text-box-edge: cap 按它裁出的行盒偏高（15px 时 12.9），居中之后字整体往下掉约 1px，
           和前面的图标（icon）、后面的 ⌃⌄ 对不齐；框是 line-height: 1，行盒本身就是正的，交给 flex 居中反而准。
           本机没有 Arial（Android、Linux）时才裁（theme.js 的 trimLine） */
        ${y}
      }
      .label.empty {
        color: var(--effwerk-text-placeholder);
      }
      /* 多选收起态**宽度固定按最长的一项**（组件库修订 479，用户定：选一项、选三项框一样宽，
         不按连起来的字变宽变窄、也不比最长的那一项宽）：每一项（连同占位文字）各画一份看不见、高 0 的「量尺」叠在同一格里，
         格宽 = 最长的那一项；真正显示的字（.label，样式照上面）width: 0 + min-width: 100%，不参与定宽、铺满这一格，放不下省略号。
         量尺放在 .label 外面：.label 的文字只有显示的那些 */
      .fit {
        flex: 1 1 auto;
        min-width: 0;
        display: grid;
      }
      .fit > * {
        grid-area: 1 / 1;
      }
      .fit > .label {
        width: 0;
        min-width: 100%;
      }
      .fit > .sizer {
        height: 0;
        overflow: hidden;
        visibility: hidden;
        white-space: nowrap;
      }
      /* 值前面的字段名（field）：13 号、淡色，同 effwerk-filter 快捷段的字段名；框里各件之间是 15，字段名到值要 8（同快捷段），收回 7 */
      .field {
        flex: none;
        margin-inline-end: -7px;
        font-size: 13px;
        color: var(--effwerk-text-muted);
        white-space: nowrap;
        ${y}
      }
      effwerk-icon {
        /* 设计稿实测 8 × 14（20 的字形裁出中间那块），不是 20 见方；小档的框用 --effwerk-select-chevron 把高度改小：
           方框和字形一起按比例缩（宽 8 : 14、字形 20 : 14），只改方框的话字形不变、两头被裁掉 */
        --effwerk-icon-width: calc(var(--effwerk-select-chevron, 14px) * 4 / 7);
        --effwerk-icon-height: var(--effwerk-select-chevron, 14px);
        --effwerk-icon-size: calc(var(--effwerk-select-chevron, 14px) * 10 / 7);
        color: var(--effwerk-text);
      }
      /* 收起态的 ⌃⌄ 是内联 SVG、不用 effwerk-icon（看上去、量出来的大小同上一条：8 × 14，
         --effwerk-select-chevron 改高度、宽按 4 : 7 跟着缩，字形同 unfold_more 的 20 档裁出中间 8 × 14，viewBox 就是那一块）。
         原因：effwerk-icon 是 mask 图标，顶栏收放逐帧过渡 --effwerk-select-chevron 时，iOS Safari 上 mask 在过渡中途会整段消失
         （先是逐帧改 mask 大小，修订（217）改成 scale 后慢速滚动时仍然出现，用户录屏）；内联 SVG 只是普通的矢量重画，不经 mask。
         颜色走 fill: currentColor，禁用时的淡色照下面那条 */
      .chevron {
        flex: none;
        display: block;
        width: calc(var(--effwerk-select-chevron, 14px) * 4 / 7);
        height: var(--effwerk-select-chevron, 14px);
        fill: currentColor;
        color: var(--effwerk-text);
      }
      /* 框前面的图标（icon）：20 见方，颜色同文字。**写在裸 effwerk-icon 那条后面、带类名**，压过上面的 8 × 14。
         框的 gap 是 15（文字到 ⌃⌄），图标到文字要 10：右边收回 5 */
      .lead {
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        flex: none;
        margin-right: -5px;
        color: var(--effwerk-select-icon-color, var(--effwerk-text));
      }
      /* 禁用时 ⌃⌄ 和前面的图标淡成占位色：裸 effwerk-icon、.lead 那两条写死了正文色，
         只淡文字的话箭头还是黑的，看不出整块点不动。图标再压 0.5 透明度（修订（一三九），用户嫌和文字一样灰还不够淡）：
         图标笔画比字细、又不承载内容，比文字再淡一档才看着「点不动」；用透明度而不是另找一个灰，深色模式跟着走 */
      .box:disabled effwerk-icon,
      .box:disabled .chevron {
        color: var(--effwerk-text-placeholder);
        opacity: 0.5;
      }
      /* 浮层最上面那一行：只有同一个图标，**缩到 16 × 16**（展开后它只是个标记，不和选项抢眼）。
         高 = 收起态的框高减上下描边；左内缩 = 收起态的左内缩 + 2（20 和 16 差 4，两边各 2），
         所以它和收起态那个 20 的图标**中心重合**，展开时原地缩小、不偏移。 */
      .lead-row {
        display: flex;
        flex: none;
        align-items: center;
        box-sizing: border-box;
        height: calc(var(--effwerk-select-height, 44px) - 2px);
        padding: 0 17px;
      }
      .lead-row .lead {
        --effwerk-icon-width: 16px;
        --effwerk-icon-height: 16px;
        margin-right: 0;
      }
      /* 往上翻（底对底盖住收起态）时这一行挪到最下面 */
      .panel.y-bottom .lead-row {
        order: 1;
      }

      /* 展开态那个框。设计稿里它和收起态是同一副长相 —— 1px 描边、圆角 3、
         白底，只是长高了装选项，所以描边和底色都跟收起态走同一组变量。
         检索行要固定在顶上、只有下面的列表滚，所以框和滚动区拆成两层。 */
      .panel {
        /* 项高 / 项间距 / 列表内边距。前两个进 max-height 的算式，内边距加在 .scroll 上，也都被下面的
           li、.option 用到 —— 写成变量是为了「最多显示 N 项」这件事不会因为
           有人单独改了项高就悄悄失效。compact 形态在下面整组覆盖。 */
        --effwerk-option-height: 40px;
        --effwerk-option-gap: 8px;
        font-family: var(--effwerk-select-font);
        --effwerk-list-padding: 5px;

        /* 顶层里的浮层（popover="manual"）：先撤掉 UA 给 [popover] 的 inset: 0 + margin: auto（居中）、
           padding、overflow: auto、Canvas 字色 —— 描边、底色下面自己给。位置（top / left）、最小宽度
           （= 收起态那一格的宽，以前的 min-width: 100%）、两边都装不下时的 max-height 由 #reflow 写在行内样式上 */
        position: fixed;
        inset: auto;
        top: 0;
        left: 0;
        margin: 0;
        padding: 0;
        overflow: visible;
        color: inherit;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        /* **窄屏上不许顶出视口**：浮层宽度是随最长一项自适应的（客户名单那张 397），
           320 的屏上会整块伸到视口外，还把整页顶出横滚。浮层贴着触发器的左边
           （主界面上是 20），右边也留 20 —— 所以减的是两倍的边距。
           要在别处改这个边距就覆盖 --effwerk-select-panel-inset。 */
        max-width: calc(100vw - var(--effwerk-select-panel-inset, 40px));
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        box-shadow: var(--effwerk-shadow);
      }

      /* 检索行：放大镜 + 关键字输入 + ✕，下面一条浅线和列表分开。
         行高同选项，内边距 12 对齐选项文字的左内缩。 */
      .search {
        display: flex;
        flex: none;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: calc(var(--effwerk-option-height) + 12px);
        padding: 0 12px;
        border-bottom: 1px solid var(--effwerk-border-soft);
      }
      .search effwerk-icon {
        /* 放大镜按 20 画布显示 20，和框里其它 20 档图标一致 */
        --effwerk-icon-width: 20px;
        --effwerk-icon-height: 20px;
        color: var(--effwerk-icon);
      }
      .search input {
        ${M}
      }
      .search input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      /* 没有匹配项时那一行，跟选项一样的内缩，颜色淡下去 */
      .empty-hint {
        padding: 0 12px;
        color: var(--effwerk-text-muted);
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: var(--effwerk-option-height);
        white-space: nowrap;
      }

      .list {
        box-sizing: border-box;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      /* **滚的是 effwerk-scroll**（项目里所有滚动都走它，见 docs/COMPONENTS.md）：
         高度、吸附、滚到头不接力都落在它身上 —— 只能写在滚动容器上的那几条
         （scroll-snap-type / scroll-padding / overscroll-behavior）从外面用 ::part 设。 */
      .scroll {
        flex: 1 1 auto;
        min-height: 0;
        /* **列表的内边距加在这一层（滚动口外面），不加在列表上**（同 effwerk-menu 的 .scroll）：
           加在列表上的话内边距在滚动口里面，滚到中间时上下那道空里露着邻项、内容从它底下滑过去，
           停下来时上边、下边看着不一样（使用方反馈）。挪到外面以后那道空永远是空的，竖条也画在它里面（下面）。 */
        padding: var(--effwerk-list-padding);

        /* 最多显示 N 项，多出来的滚动。
           N 项的高度 = N × 行距 - 最后一项后面多算的那个间距（宿主是 content-box，内边距另算在外面）。
           外层再套一个 60vh：矮窗口下 N 项本身就放不下，先服从视口。
           **dvh 那行是给 iOS 的**（100vh 算的是工具栏收起时的高度，浮层会比看得见的
           地方长出一截），不认 dvh 的落回上面那行。 */
        max-height: min(
          calc(
            var(--effwerk-select-max-items, 6) *
              (var(--effwerk-option-height) + var(--effwerk-option-gap)) -
              var(--effwerk-option-gap)
          ),
          60vh
        );
        max-height: min(
          calc(
            var(--effwerk-select-max-items, 6) *
              (var(--effwerk-option-height) + var(--effwerk-option-gap)) -
              var(--effwerk-option-gap)
          ),
          60dvh
        );
      }
      .scroll::part(viewport) {
        /* 滚到头不要把滚动接力给后面的页面 */
        overscroll-behavior: contain;
        /* 逐项吸附：停下来时一定是某一项对齐到顶，不会停在两项中间。
           mandatory 而不是 proximity —— 项高整齐，没有「不该吸」的位置。 */
        scroll-snap-type: y mandatory;
        /* 不用配 scroll-padding：内边距在滚动口外面，第一项的顶边就是滚动口的顶边 */
      }
      /* **竖条和别处一样**（6 宽、离边 2）：浮在内容上、半透明、只在滚动或指针停留时出现，
         叠在选项右边 3 上（选项文字离右边 12，压不到字）。滚得起来时不另外让位——四边始终同一个内边距（5；紧凑 6）。
         以前（修订（一〇五）起）滚得起来时左右让到 10，（一四二）又把上下跟着加到 10，使用方嫌太空；
         （一四三）把条收细成 3 塞进那道空里，又和别处的条不一样 */
      :host(:not([open])) .panel {
        display: none;
      }
      /* 盖在收起态之上：选中项正好压住收起态，不会收起态和列表里同时露出两个
         一样的值。默认顶对顶 / 左对齐；贴到视口边上就翻成底对底 / 右对齐 ——
         仍旧盖着收起态，只是往上、往左长。位置由 #reflow 算好写在行内样式上，
         .y-top / .y-bottom 只剩给图标那一行换位置用（.lead-row 那条） */
      li {
        /* 吸附点落在 li 上：项顶边对齐吸附口顶边 */
        scroll-snap-align: start;
      }
      li + li {
        margin-top: var(--effwerk-option-gap);
      }
      /* 列表项一律 default —— resetButton 给按钮的是 pointer，这里压回来 */
      .option {
        cursor: default;
        display: flex;
        align-items: center;
        /* 默认靠左；窄菜单配短选项时外面给 center，见文件顶上 --effwerk-select-option-align */
        justify-content: var(--effwerk-select-option-align, flex-start);
        box-sizing: border-box;
        width: var(--effwerk-select-option-width, 100%);
        height: var(--effwerk-option-height);
        padding: 0 12px;
        border-radius: var(--effwerk-radius);
        color: var(--effwerk-text);
        font-size: var(--effwerk-select-font-size, 14px);
        line-height: 1;
        white-space: nowrap;
      }
      /* text-box 只对块容器的行生效，flex 里的裸文本是匿名 item 选不中，
         所以选项文字得先包一层 span。
         **装不下就省略号**（浮层被 max-width 收窄的那一档）：只横向裁、纵向不裁，
         降部和 overshoot 不被削平，同收起态那行文字（.label 那条有细节）。 */
      .option > span {
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        ${k}
      }
      /* 悬停 / 键盘游标 */
      .option.active {
        background: var(--effwerk-fill-hover);
      }
      /* 选中压过悬停 —— 两条规则优先级相同，靠源码顺序定胜负。
         鼠标扫到当前值上时它不该被冲淡成悬停色。
         **选中另描一圈 1px 浅灰**（同页签的选中态 --effwerk-border-button-strong）：
         悬停（fill-hover）和选中（fill-selected）只差一档灰，打开时已选项又正好在指针下面、和悬停项挨着，
         光靠底色分不清。描边用 inset box-shadow，不占尺寸、不改项高和吸附 */
      .option[aria-selected='true'] {
        background: var(--effwerk-fill-selected);
        box-shadow: inset 0 0 0 1px var(--effwerk-border-button-strong);
      }
      /* 多选（组件库修订 467）：选中靠复选框表示，项不铺选中底色和描边，悬停照旧 */
      :host([multiple]) .option {
        gap: 10px;
      }
      :host([multiple]) .option[aria-selected='true'] {
        background: none;
        box-shadow: none;
      }
      :host([multiple]) .option.active {
        background: var(--effwerk-fill-hover);
      }
      /* 「全选」不在键盘游标里，悬停照样有底色 */
      @media (hover: hover) and (pointer: fine) {
        .option.all:hover:not(:disabled) {
          background: var(--effwerk-fill-hover);
        }
      }
      /* 「全选」那一行：检索框下面、列表上面，不跟着滚，下面一道分界线（同检索行） */
      .all-row {
        flex: none;
        padding: var(--effwerk-list-padding);
        border-bottom: 1px solid var(--effwerk-border-soft);
      }
      /* 项上的字不能被选中、禁用项点了一点反应都没有（组件库修订 467，见 theme.js 的 pickOption） */
      .option {
        ${T}
      }
      .option:disabled {
        pointer-events: none;
        color: var(--effwerk-text-placeholder);
        background: none;
      }

      /* 两行的项：整份列表只要有一项带副标签（.panel.two-line）就换这一档项高 / 项间距，
         max-height 的算式按这一档算（「最多显示 N 项」按两行的项封顶）。主标签同字号、正文色，副标签 12、淡一档，两行隔 7。
         **项高随内容**（用户定）：没带副标签的项照旧一行的 40，只有带副标签的项是 52
         （以前整份列表一律 52，主菜单里只有一个父模块带副标签时，单行的项上下空得太多）；
         两个单行的项之间照旧隔 8，挨着两行的项隔 4。项高不再整齐，逐项吸附照样按每项的顶边对齐 */
      .panel.two-line {
        --effwerk-option-height: 52px;
        --effwerk-option-gap: 4px;
      }
      .panel.two-line li.one .option {
        height: 40px;
      }
      .panel.two-line li.one + li.one {
        margin-top: 8px;
      }
      .option > .two {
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
        ${k}
      }
      .two > .sub {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      .option:disabled .two > .sub {
        color: var(--effwerk-text-placeholder);
      }
      /* 收起态的副标签（show-sublabel）：跟在主标签后面，同一行；框窄时 .label 的省略号先吃掉它 */
      .label > .sub {
        margin-left: 8px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }

      /* 紧凑形态：effwerk-date-picker 里的月 / 年 */
      /* 带图标的：左 6、右 8，同旁边带图标的按钮（图标贴左边、⌃⌄ 贴右边）；
         不带图标的照旧左右 15。紧凑形态有它自己的一档，不在此列 */
      :host([icon]:not([icon='']):not([variant='compact'])) .box {
        padding: 0 8px 0 6px;
      }
      /* 浮层最上面那一行跟着：左内缩 = 收起态的左内缩 6 + 2（见 .lead-row），图标照旧中心重合 */
      :host([icon]:not([icon='']):not([variant='compact'])) .lead-row {
        padding: 0 8px;
      }
      :host([variant='compact']) .box {
        width: var(--effwerk-select-width, auto);
        height: 34px;
        gap: 6px;
        padding: 0 7px 0 10px;
        border-color: transparent;
        background: var(--effwerk-fill-stepper);
        font-size: 15px;
      }
      /* 只覆盖这三个度量，max-height 的算式和 li / .option 都跟着变，
         不用再写一遍。12 个月份于是只显 6 个，其余滚动。
         项间距 6（原来 2：选中项和悬停项挨在一起分不开，看着挤，使用方反馈） */
      :host([variant='compact']) .panel {
        --effwerk-option-height: 32px;
        --effwerk-option-gap: 6px;
        --effwerk-list-padding: 6px;
      }
      :host([variant='compact']) .lead-row {
        height: 32px;
        padding: 0 12px;
      }
      :host([variant='compact']) .box .lead {
        /* 紧凑形态的 gap 是 6：图标到文字照样 10 */
        margin-right: 4px;
      }
      :host([variant='compact']) .search {
        height: 34px;
        gap: 6px;
        padding: 0 10px;
      }
      :host([variant='compact']) .search input,
      :host([variant='compact']) .empty-hint {
        font-size: 14px;
      }
      :host([variant='compact']) .option {
        width: 100%;
        padding: 0 10px;
        font-size: 14px;
      }

      /* modal 形态（客户选择）：展开时铺一层全局遮罩（见 ./utils/scrim.js），
         整个控件浮到遮罩之上，列表盖在收起态之上、左上角对齐。 */
      :host([modal][open]) {
        z-index: var(--effwerk-select-z, 901);
      }
      /* 错误态：红框 + 框下面一行 12px 红字，同 effwerk-input 一份规格。
         提交时必填没填由 utils/formControl.js 亮出来，外面也能直接给 error */
      .box.is-error {
        border-color: var(--effwerk-red);
      }
      .error {
        ${D}
      }
      .help-text {
        ${L}
      }

      /* effwerk-fieldset 的 columns 排版里三块各占一行，同 effwerk-input。 */
      label {
        grid-row: 1;
        align-self: end;
      }
      .anchor {
        grid-row: 2;
      }
      .below {
        grid-row: 3;
      }
    `];#g;#x=0;#p=new Map;#h=null;#t=null;#l=0;#i=new Map;#d;#u;get#e(){return this.#u}set#e(e){const t=this.#u;this.#u=e,g(this,"#active",t,e)}#w;get#r(){return this.#w}set#r(e){const t=this.#w;this.#w=e,g(this,"#query",t,e)}#b;get#a(){return this.#b}set#a(e){const t=this.#b;this.#b=e,g(this,"#flipX",t,e)}#v;get#o(){return this.#v}set#o(e){const t=this.#v;this.#v=e,g(this,"#flipY",t,e)}constructor(){super(),this.options=[],this.value="",this.placeholder="",this.variant="",this.icon="",this.modal=!1,this.showSublabel=!1,this.searchPlaceholder="",this.width=0,this.label="",this.hint="",this.help="",this.required=!1,this.multiple=!1,this.values=[],this.selectAll=!1,this.error="",this.ariaLabel="",this.disabled=!1,this.open=!1,this.#e=-1,this.#r="",this.#a=!1,this.#o=!1,this.#g=e=>{if(e?.type==="scroll"&&Y(this,e)&&X(this.#p,e)&&performance.now()-this.#x>=_){this.hide();return}this.#S()},this.#d=e=>{const t=e.composedPath();this.modal&&j()===this&&F(t[0])||t.includes(this)||this.hide()}}connectedCallback(){super.connectedCallback(),O(),Q(this),this.hasUpdated&&this.#$(),this.hasUpdated&&this.open&&this.#k()}disconnectedCallback(){super.disconnectedCallback(),ee(this),this.#t?.disconnect(),this.#t=null,this.#i.clear(),cancelAnimationFrame(this.#l),this.#l=0,this.#y(),$(this)}#k(){document.addEventListener("pointerdown",this.#d,!0),this.modal&&W(this,()=>this.hide());const e=this.renderRoot.querySelector(".panel");e?.isConnected&&!e.matches(":popover-open")&&e.showPopover(),this.#x=performance.now(),this.#p=G(this),this.#S(),this.#h?.(),this.#h=U(this,this.#g,{resize:[this.renderRoot.querySelector(".anchor"),e]})}#y(){this.#p=new Map,document.removeEventListener("pointerdown",this.#d,!0),this.#h?.(),this.#h=null;const e=this.renderRoot?.querySelector?.(".panel");e?.matches(":popover-open")&&e.hidePopover()}updated(e){["label","hint","required","width","variant"].some(t=>e.has(t))&&this.#$(),e.has("open")&&(this.open?(this.isConnected&&this.#k(),this.updateComplete.then(()=>this.#P())):(this.#y(),this.#a=!1,this.#o=!1,$(this)))}#$(){this.#t?.disconnect(),this.#t=null,this.#i.clear();const e=this.renderRoot.querySelector("label");e&&this.isConnected&&!this.width&&this.variant!=="compact"&&(this.#t=new ResizeObserver(t=>{if(!t.every(i=>this.#i.get(i.target)===i.contentRect.width)){for(const i of t)this.#i.has(i.target)&&this.#i.set(i.target,i.contentRect.width);cancelAnimationFrame(this.#l),this.#l=requestAnimationFrame(()=>{this.#l=0,this.#m()})}}),this.#t.observe(e)),this.#m(),this.#t&&document.fonts?.ready.then(()=>this.isConnected&&this.#m())}#m(){const e=this.renderRoot.querySelector(".box");if(!e)return;const t=this.renderRoot.querySelector("label");let i=0,r=!1;if(t&&!this.width&&this.variant!=="compact"){const l=getComputedStyle(e).getPropertyValue("--effwerk-select-width").trim();if((l===""||l==="auto")&&getComputedStyle(t).whiteSpace==="nowrap"){const f=document.createRange();f.selectNodeContents(t);const s=f.getBoundingClientRect().width;if(!(s>0&&e.getBoundingClientRect().width>0))return;const c=C(e),h=Math.ceil(s/c)+20;r=!0;const n=e.style.minWidth;n&&(e.style.minWidth="");const p=e.getBoundingClientRect().width/c;n&&(e.style.minWidth=n),i=p>=h?h:Math.min(h,Math.floor(this.#D(e)/c+.01))}}this.#M(r);const o=i?`${i}px`:"";e.style.minWidth!==o&&(e.style.minWidth=o)}#D(e){const t=document.createElement("span");t.setAttribute("aria-hidden","true"),t.style.cssText="display: block; height: 0; overflow: hidden; min-width: 0; white-space: normal; word-spacing: 100000px; visibility: hidden",t.textContent="x x";const i=e.style.minWidth;e.style.minWidth="",e.append(t);const r=getComputedStyle(this),o=C(e),l=()=>{const n=this.getBoundingClientRect(),p=(parseFloat(r.paddingLeft)+parseFloat(r.paddingRight)+parseFloat(r.borderLeftWidth)+parseFloat(r.borderRightWidth))*o;return{width:n.width-p,right:n.right}};let{width:f,right:s}=l();const c=n=>n.assignedSlot??n.parentElement??(n.parentNode instanceof ShadowRoot?n.parentNode.host:null);let h=c(this);for(;h&&getComputedStyle(h).display==="contents";)h=c(h);if(h){const n=getComputedStyle(h),v=h.getBoundingClientRect().left+(h.clientLeft+h.clientWidth-parseFloat(n.paddingRight))*o;if(s>v+.5){const u=this.renderRoot.querySelector("label"),x=u?.style.display??"";u&&(u.style.display="none"),{width:f}=l(),u&&(u.style.display=x)}}return t.remove(),e.style.minWidth=i,f}#M(e){const t=new Set;if(e&&this.#t){const i=r=>r.assignedSlot??r.parentElement??(r.parentNode instanceof ShadowRoot?r.parentNode.host:null);for(let r=i(this);r;r=i(r))getComputedStyle(r).display!=="contents"&&t.add(r)}for(const i of this.#i.keys())t.has(i)||(this.#t?.unobserve(i),this.#i.delete(i));for(const i of t)this.#i.has(i)||(this.#i.set(i,-1),this.#t.observe(i))}#S(){if(!this.open)return;const e=this.renderRoot.querySelector(".panel");if(!e?.matches(":popover-open"))return;const t=this.renderRoot.querySelector(".anchor")??this,i=t.getBoundingClientRect();e.style.minWidth=`${i.width}px`,e.style.maxHeight="";const{width:r,height:o}=e.getBoundingClientRect(),l=I(),f=this.getBoundingClientRect().top,s=f<i.top&&f-4-o>=l.top+m?f-4:i.bottom,c=H("cover-start",{top:i.top,bottom:s,left:i.left,right:i.right,width:i.width,height:i.height},{width:r,height:o},4,l);let h=c.y,n=o;const p=l.bottom-m-Math.max(i.top,l.top+m),v=Math.min(i.bottom,l.bottom-m)-(l.top+m);o>p&&o>v&&(h=v>p,n=Math.max(h?v:p,0),e.style.maxHeight=`${n}px`),this.#a=c.x,this.#o=h;const u=h?(n===o?s:i.bottom)-n:i.top,x=c.x?i.right-r:i.left;K(e,S(u,n,l.top,l.bottom),S(x,r,l.left,l.right)),e.style.visibility=V(t,l)?"":"hidden"}async#P(){const e=this.renderRoot.querySelector(".list"),t=this.renderRoot.querySelector(".scroll");t&&!t.viewport&&await t.updateComplete;const i=t?.viewport;if(!e||!i||!this.open||i.scrollHeight<=i.clientHeight)return;const r=e.querySelector(".option"),o=e.querySelector('.option[aria-selected="true"]');if(!r||!o)return;const l=o.offsetTop-r.offsetTop;if(!this.#o){i.scrollTop=l;return}i.scrollTop=l-(i.clientHeight-o.offsetHeight)}get formValue(){return this.multiple?this.values??[]:this.value}set formValue(e){this.multiple?this.values=e:this.value=e}get#c(){return this.searchable??this.options.length>10}#s(e){return(this.values??[]).includes(e.value)}#n(e){return this.required&&this.#s(e)&&(this.values??[]).length===1}#C(e){const t=new Set(e),i=this.options.map(o=>o.value).filter(o=>t.has(o)),r=new Set(i);return[...i,...[...t].filter(o=>!r.has(o))]}get#R(){if(!this.required)return!1;const e=new Set(this.#f.map(t=>t.value));return(this.values??[]).every(t=>e.has(t))}#E(e){this.values=e,this.error="",this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{values:e},bubbles:!0,composed:!0}))}get#f(){return this.visibleOptions.filter(e=>!e.disabled)}get#q(){const e=this.#f,t=e.filter(i=>this.#s(i)).length;return t===0?"none":t===e.length?"all":"some"}#T(){const e=this.#f,t=this.#q,i=this.values??[];let r;if(t==="all"){if(this.#R)return;const o=new Set(e.map(l=>l.value));r=i.filter(l=>!o.has(l))}else r=this.#C([...i,...e.map(o=>o.value)]);this.#E(r),this.updateComplete.then(()=>{const o=this.renderRoot.activeElement;this.open&&this.renderRoot.querySelector(".option.all")?.disabled&&(!o||o.disabled)&&this.focus({preventScroll:!0})})}#z(e,t,i){return a`<span class="cbox ${e||t?"on":""} ${i?"off":""}" aria-hidden="true">${t?a`<effwerk-icon name="remove" .size=${16}></effwerk-icon>`:e?a`<effwerk-icon name="check" .size=${16}></effwerk-icon>`:""}</span>`}get selected(){return this.options.find(e=>e.value===this.value)}get visibleOptions(){const e=this.#c?this.#r.trim().toLowerCase():"";return e?this.options.filter(t=>te(t,e)):this.options}show(){this.isDisabled||(this.#r="",this.#e=this.options.findIndex(e=>e.value===this.value),this.open=!0,this.#c&&this.updateComplete.then(()=>this.focus({preventScroll:!0})))}#A(){this.renderRoot.querySelector(".search input")?.focus()}#W(e){this.#r=e.target.value;const t=this.visibleOptions;this.#e=t.findIndex(i=>!i.disabled&&!(this.multiple&&this.#n(i))),this.updateComplete.then(()=>{const i=this.renderRoot.querySelector(".scroll")?.viewport;i&&(i.scrollTop=0)})}#j(){this.#r="",this.#e=this.options.findIndex(e=>e.value===this.value),this.#A()}#F(e){const t=this.visibleOptions,i=t.length;if(!i)return;let r=this.#e<0?e>0?-1:i:this.#e;for(let o=0;o<i;o+=1)if(r=(r+e+i)%i,!t[r].disabled&&!(this.multiple&&this.#n(t[r]))){this.#e=r;return}}hide(){const e=this.renderRoot?.querySelector?.(".panel"),t=!!e&&e.contains(this.renderRoot.activeElement);this.open=!1,t&&this.focus()}focus(e){this.renderRoot?.querySelector(".box")?.focus(e)}#B(e){if(!e.disabled){if(this.multiple){if(this.#n(e))return;const t=this.values??[],i=this.#C(this.#s(e)?t.filter(r=>r!==e.value):[...t,e.value]);this.#E(i);return}this.hide(),e.value!==this.value&&(this.value=e.value,this.error="",this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{value:e.value,option:e},bubbles:!0,composed:!0})))}}#L(e){const{key:t}=e;if(t==="Escape"&&this.open){this.hide(),e.stopPropagation(),e.preventDefault();return}if(!this.open&&(t==="ArrowDown"||t==="ArrowUp"||t==="Enter"||t===" ")){this.show(),e.preventDefault();return}if(this.open){if(this.#c&&!this.#N(e)&&t.length===1&&t!==" "&&!e.altKey&&!e.ctrlKey&&!e.metaKey){this.#A();return}if(t==="ArrowDown"||t==="ArrowUp")this.#F(t==="ArrowDown"?1:-1),e.preventDefault();else if(t==="Enter"||t===" "&&!this.#N(e)){const i=this.visibleOptions[this.#e];i&&this.#B(i),e.preventDefault()}}}#H(e){e.key!=="Escape"||!this.open||(this.hide(),e.stopPropagation(),e.preventDefault())}get#O(){return this.open&&this.#e>=0&&this.#e<this.visibleOptions.length?"option-"+this.#e:d}#N(e){return e.target?.closest?.(".search")!=null}render(){const e=this.selected,t=this.visibleOptions,i=this.multiple?this.options.filter(s=>this.#s(s)):[],r=this.multiple&&this.selectAll?this.#q:"",o=r&&(this.#f.length===0||r==="all"&&this.#R),l=this.width?`--effwerk-select-width:${this.width}px`:"",f=this.label?a`<label for="control">
          ${this.required?a`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?a`<span class="hint">${this.hint}</span>`:""}
        </label>`:"";return a`
      ${f}
      <div class="anchor" style=${l}>
        <button
          id="control"
          class="box ${this.shownError?"is-error":""}"
          aria-invalid=${this.shownError?"true":"false"}
          aria-describedby=${[this.help?"help-text":"",this.shownError?"error":""].filter(Boolean).join(" ")||d}
          ?disabled=${this.isDisabled}
          aria-label=${this.label||!this.ariaLabel?d:this.ariaLabel}
          role="combobox"
          aria-haspopup="listbox"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="listbox"
          aria-activedescendant=${this.#O}
          @click=${()=>this.open?this.hide():this.show()}
          @keydown=${this.#L}
        >
          ${this.icon?a`<effwerk-icon class="lead" name=${this.icon} aria-hidden="true"></effwerk-icon>`:d}
          ${this.field?a`<span class="field">${this.field}</span>`:d}${this.multiple?a`<span class="fit"><span class="label ${i.length?"":"empty"}">${i.length?i.map(s=>s.label).join(b(", ")):this.placeholder}</span>${[...this.options.map(s=>s.label),this.placeholder].map(s=>a`<span class="sizer" aria-hidden="true">${s}</span>`)}</span>`:a`<span class="label ${e?"":"empty"}">${e?.label??this.placeholder}${this.showSublabel&&e?.sublabel?a`<span class="sub">${e.sublabel}</span>`:d}</span>`}
          <svg class="chevron" viewBox="288 -816 384 672" aria-hidden="true"><path d="M480-144 318-306l51-51 111 111 111-111 51 51-162 162ZM369-603l-51-51 162-162 162 162-51 51-111-111-111 111Z"/></svg>
        </button>
        <div
          class="panel ${this.options.some(s=>s.sublabel)?"two-line":""} ${this.#o?"y-bottom":"y-top"} ${this.#a?"x-right":"x-left"}"
          popover="manual"
          @keydown=${this.#H}
        >
          ${this.icon?a`<div class="lead-row" aria-hidden="true" @click=${()=>this.hide()}><effwerk-icon class="lead" name=${this.icon}></effwerk-icon></div>`:d}
          ${this.#c?this.#V():""}
          ${r?a`<div class="all-row"><button class="option all" role="option" aria-selected=${r==="all"?"true":"false"}
                ?disabled=${o} @click=${()=>this.#T()}>
                ${this.#z(r==="all",r==="some",o)}<span>${b("Select all")}</span>
              </button></div>`:""}
          <effwerk-scroll class="scroll" axis="y">
            <ul class="list" id="listbox" role="listbox" aria-label=${this.label||this.ariaLabel||d}>
              ${t.length===0?a`<li role="none"><div class="empty-hint">${b("No matches")}</div></li>`:""}
              ${t.map((s,c)=>a`
                  <li role="none" class=${s.sublabel?"two":"one"}>
                    <button
                      id=${"option-"+c}
                      class="option ${c===this.#e?"active":""}"
                      role="option"
                      ?disabled=${s.disabled||this.multiple&&this.#n(s)}
                      aria-selected=${(this.multiple?this.#s(s):s.value===this.value)?"true":"false"}
                      aria-disabled=${s.disabled?"true":"false"}
                      @click=${()=>this.#B(s)}
                      @mouseenter=${()=>s.disabled||(this.#e=c)}
                    >
                      ${this.multiple?this.#z(this.#s(s),!1,s.disabled||this.#n(s)):""}${s.sublabel?a`<span class="two"><span>${s.label}</span> <span class="sub">${s.sublabel}</span></span>`:a`<span>${s.label}</span>`}
                    </button>
                  </li>
                `)}
            </ul>
          </effwerk-scroll>
        </div>
      </div>
      ${this.help||this.shownError?a`<div class="below">
            ${this.help?a`<p class="help-text" id="help-text">${this.help}</p>`:""}${this.shownError?a`<p class="error" id="error" role="alert">${Z} ${this.shownError}</p>`:""}
          </div>`:""}
    `}#V(){return a`
      <div class="search">
        <effwerk-icon name="manage_search"></effwerk-icon>
        <input
          type="text"
          .value=${this.#r}
          placeholder=${this.searchPlaceholder||b("Type a keyword")}
          aria-label=${b("Search options")}
          aria-controls="listbox"
          aria-activedescendant=${this.#O}
          autocomplete="off"
          @input=${this.#W}
          @keydown=${this.#L}
        />
        ${this.#r?a`
              <effwerk-icon-button
                icon="close"
                tone="plain"
                size="24"
                icon-size="14"
                label=${b("Clear keyword")}
                @click=${this.#j}
              ></effwerk-icon-button>
            `:""}
      </div>
    `}}customElements.get("effwerk-select")||customElements.define("effwerk-select",ie);export{ie as EffwerkSelect};
