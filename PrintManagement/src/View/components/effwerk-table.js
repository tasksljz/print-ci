/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as I,html as o,css as O,nothing as p,live as C}from"../lit.js";import{tokens as _,resetButton as W,trimTextBox as j,clampLines as y,skeleton as H,registerArialCjk as G,trimLine as K,selectMenu as U}from"./theme.js";import"./effwerk-scroll.js";import{stateChanged as $}from"./utils/state.js";import{sortRows as X}from"./utils/sort.js";import{keyOf as Y,stateOf as A,toggleKeys as V,headToggleChecked as Z}from"./utils/selection.js";import"./effwerk-button.js";import"./effwerk-checkbox.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-menu.js";import"./effwerk-readout.js";import"./effwerk-progress.js";import{T as u,locale as J,subscribe as Q,unsubscribe as ee}from"./utils/i18n.js";import{DASH as te,formatTyped as R}from"./utils/format.js";import{layoutScale as z}from"./utils/motion.js";const re=Object.freeze({stacked:!0}),L=600,m=20,M=40,P=1,ie=globalThis.CSS?.supports?.("timeline-scope","--effwerk-table-x")??!1,se=20,oe=50,ae=[50,100,200],D=6,N=[62,78,48,70,55,66],T="effwerk-table-page-size",F=()=>{try{const g=Number(localStorage.getItem(T));return Number.isFinite(g)&&g>0?Math.floor(g):null}catch{return null}},le=Symbol("no-group"),ne=g=>{try{localStorage.setItem(T,String(g))}catch{}},ce=g=>{for(let e=g;e&&e!==document.documentElement;){if(e instanceof Element){const{overflowY:t}=getComputedStyle(e);if((t==="auto"||t==="scroll")&&e.scrollHeight>e.clientHeight)return e}e=e.assignedSlot??e.parentElement??e.getRootNode().host}return document.scrollingElement},E=new CSSStyleSheet,B=()=>{const g=window.devicePixelRatio||1;E.replaceSync(":host { --hairline: "+Math.max(1,Math.floor(g))/g+"px; }"),matchMedia("(resolution: "+g+"dppx)").addEventListener("change",B,{once:!0})};B();class de extends I{static properties={variant:{type:String,reflect:!0},label:{type:String},ariaLabel:{type:String,attribute:"aria-label"},blank:{type:Boolean,reflect:!0},emptyText:{type:String,attribute:"empty-text"},clearFilters:{type:Boolean,attribute:"clear-filters"},pending:{type:String},busy:{type:Boolean,reflect:!0},failed:{type:String},editable:{type:Boolean},pickable:{type:Boolean},openable:{type:Boolean},frozen:{type:Number,reflect:!0},pageSize:{type:Number,attribute:"page-size"},pageSizes:{attribute:!1},total:{type:Number},page:{type:Number},columns:{attribute:!1},rows:{attribute:!1},sort:{attribute:!1},cell:{attribute:!1},rowActions:{attribute:!1},rowMenu:{attribute:!1},selectionMode:{type:String,attribute:"selection-mode",reflect:!0},rowKey:{attribute:"row-key"},selected:{attribute:!1},reorderable:{type:Boolean,reflect:!0},reorderHandle:{type:String,attribute:"reorder-handle",reflect:!0},rowLocked:{attribute:!1},stack:{type:String,reflect:!0},stackBelow:{type:Number,attribute:"stack-below"},stackItem:{attribute:!1},stackCompact:{type:Boolean,attribute:"stack-compact"},group:{attribute:!1},groupCollapsible:{type:Boolean,attribute:"group-collapsible"},groupLabel:{attribute:!1}};static styles=[_,W,H,O`
      :host {
        display: block;
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }

      /* 标题在框外：14px、左内缩 3、到框 6（紧凑形态已退役，照旧不动；字段组的组名修订 455 起是 15）。 */
      .head {
        margin-bottom: 6px;
        color: var(--effwerk-text-label);
        font-size: 14px;
        line-height: 14px;
      }
      .title {
        margin-left: 3px;
      }
      .title > span {
        ${j}
      }

      /* 框：规格照表单分组（1px #DDDDDD、圆角 3、内边距 14）。
         动作按钮在**框内**左上角，表格在它下面。 */
      /* 框只留上下内边距。**左右一律交给里面的东西自己收** ——
         动作行自己内缩 14，表格那层自己留 10。
         别写成「框留 14 + 滚动区用负外边距抵消掉再加回 10」：渲染结果一样，
         但 DevTools 里框的内边距和实际画出来的对不上，看着像表比框宽。 */
      .box {
        /* 上下内边距 14；左右一律 10 —— 动作按钮和表格两头都按这个数内缩，
           写成一个变量，两处不会各写各的。 */
        --effwerk-table-pad: 14px;
        --effwerk-table-inset: 10px;
        box-sizing: border-box;
        padding: var(--effwerk-table-pad) 0;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
      }
      /* 动作按钮在框内**左上角**（和表格左端那 10 对齐） */
      .actions {
        display: flex;
        justify-content: flex-start;
        /* 框不再有左右内边距，动作按钮自己内缩，和表格两头那 10 对齐 */
        padding: 0 var(--effwerk-table-inset);
        margin-bottom: 10px;
      }
      /* **必须显式写这条** —— [hidden] 的 display: none 来自 UA 样式表，
         被上面那条 .actions { display: flex } 压过去了：动作行藏着却还占着
         margin-bottom: 10，框顶到表头实测 24（14 + 10）而不是 14。
         （反引号在 css 模板里会截断字符串，注释里别写。） */
      .actions[hidden] {
        display: none;
      }
      /* 没有动作按钮时上边距收到 10 —— 14 是给按钮留的呼吸，没按钮就显得空。 */
      :host(:not([data-action])) .box {
        padding-top: 10px;
      }

      /* **只横向滚，而且只在真需要的时候才滚。** 纵向永远不滚也不设高度上限 ——
         表有多高就多高，装不下由外面那层页面（effwerk-page 的 .body）的滚动条管。

         为什么要「按需」开：一个元素上做不到「横向滚 + 纵向不裁」——
         overflow-x: auto 会把 overflow-y: visible 强制变成 auto（规范：一轴不是
         visible/clip 时，另一轴的 visible 算作 auto）；换成 clip 也不行，
         clip 碰上另一轴是 auto/scroll 时又被改写成 hidden（实测计算值就是 hidden，
         overflow-clip-margin 跟着失效）。
         所以装得下的时候干脆别当滚动容器：overflow 保持 visible，
         行尾 ✕ 的提示气泡、聚焦圈都能正常探出去。装不下才切成滚动容器，
         那一档纵向被裁是 CSS 规则决定的，躲不掉。
         **card 形态还多一条理由**：滚动容器会顶替 main-content 成为下面那条 sticky
         表头的滚动祖先，一直开着表头就再也钉不到页面顶上去了。
         （反引号在 css 模板里会截断字符串，注释里别写。） */
      /* **滚的是 effwerk-scroll**（项目里所有滚动都走它，见 docs/COMPONENTS.md）：
         装得下时给它 off（overflow: visible，什么都不裁，气泡照旧探得出去），
         装不下才让它当滚动容器；纵向裁不裁由 axis 定（见 render 里那两个绑定）。 */
      /* **两头那 10 都在可滚范围里**（内边距加在**滚动口**上，不是加在行上）：
         没滚时左边留 10、滚到最后右边留 10，**横滚中内容一路铺到框边** ——
         那正是「这边还有，接着滚」的信号。
         唯一的例外是有固定列的时候，见下面 .has-frozen 那条。 */
      .scroller::part(viewport) {
        padding-inline: var(--effwerk-table-inset);
      }
      /* ⚠ 这儿**不用**像 effwerk-tabs / effwerk-image-upload 那样给内容补一份尾部内边距：
         那两处溢出的是**网格 / flex 的项**（盒子自己没变宽），滚动口的右内边距算不进可滚动范围；
         这儿溢出的是 .table 自己的边框盒（min-width: min-content 把它撑宽了），
         这种情况滚动口的右内边距是算得进的 —— 补了就成 20（实测末格到框 30 而不是 20）。 */
      /* **有固定列：左边那 10 改成外边距，于是横滚全程都留着** —— 固定列钉在这条内缩线上
         （不是框的描边），那条白要是被它的底色盖掉，整张表看着就贴在框边上。
         没有固定列的表不走这条：那时左沿露出来的是行的中段，和右边一样该铺到框边。 */
      .scroller.has-frozen {
        margin-left: var(--effwerk-table-inset);
      }
      .scroller.has-frozen::part(viewport) {
        padding-left: 0;
      }
      /* **最后一行行尾按钮的提示气泡要朝上开**（其余行照旧朝下）。

         气泡是绝对定位的普通后代，朝下开的话末行那个有两宗罪：一是**被滚动区切掉**
         （它贴着下沿，实测超出 14，只露 6px 的一条黑边）；二是**算进可滚动高度** ——
         两行的表实测 clientHeight 166、scrollHeight 180，多出来的 14 正好是气泡那截，
         于是「没东西可滚」也冒出一条滚动条。

         翻上去两宗一起解决：气泡落在上一行（只有一行时落在表头）身上，还在滚动区里，
         看得全；而**朝上溢出不算可滚内容**（滚动原点在左上，上方的东西够不着也不计入
         scrollHeight），所以假滚动条也不会回来。做法同 effwerk-popover 贴到视口边上就翻面
         那条：往哪边探不出去就往哪边开，变量对在 theme.js 的 tooltip 片段里。
         气泡出来之前会自己量、贴边换方向（utils/tooltip.js），但那只管露出来的那一刻；
         「藏着的气泡算进可滚动高度」这一宗量一次管不着，所以这对变量留着（它们是默认位置，装得下就照它们）。

         别拿 overflow: hidden 把那一格裁掉 —— 假滚动条是治好了，气泡也跟着没了
         （整列都裁的话每行只露 6px，只裁末行的话末行还是看不见）。
         裁是治不了「看得见」这件事的，只能换个方向开。
         （反引号在 css 模板里会截断字符串，注释里别写。） */
      /* **只在真滚起来那一档** —— 装得下时 .scroller 是 visible，
         什么都不裁，气泡照旧朝下挂在卡片外面（那是它本来的样子，别乱翻）。 */
      :host([variant='card']) .scroller.is-scrollable .tbody .row:last-child .cell-action effwerk-icon-button {
        --effwerk-tooltip-top: auto;
        --effwerk-tooltip-bottom: calc(100% + 6px);
      }
      .scroller.is-scrollable::part(viewport) {
        /* 不做滚动吸附（不按行、按列吸附），滚到哪儿停在哪儿。
           纵向裁不裁交给 axis="x"（组件里那条 overflow-y: hidden）——
           不裁的话绝对定位的提示气泡会算进可滚动内容，鼠标一悬停就冒出一条竖滚动条。 */
        /* **横滚条不压最后一行**：effwerk-scroll 的条浮在内容上、不占布局，
           贴着滚动区底边画（条 6、离边 2）—— 不留位置的话正好盖在最后一行的下半截上。
           滚起来这一档才在底下让出「条 + 上下各 2」，条就画在最后一行下面；装得下时没有条，也不多留。 */
        padding-bottom: calc(var(--effwerk-scroll-size, 6px) + var(--effwerk-scroll-inset, 2px) * 2);
      }
      /* 装得下时填满宽度（1fr 列跟着撑），装不下才长出去让外面滚。
         **表头 44、行 56、行距 0（细线分开）、单元格 14 / 表头 14、行内左右各 20** ——
         两种形态一份规格，卡片里那张表和表单里的小表长一样。 */
      .table {
        min-width: max-content;
        font-size: 14px;
        /* 表体的几样颜色：外面能覆盖的是 --effwerk-table-* 那几个（写在表上或祖先上都行，
           同行高那几个变量），这儿只是把「给了用给的、没给用缺省」算一次，下面几处共用 */
        --table-row: var(--effwerk-table-row, var(--effwerk-table-behind, var(--effwerk-surface)));
        --table-divider: var(--effwerk-table-divider, light-dark(#ececec, #2c2c2c));
        --table-hover: var(--effwerk-table-hover, light-dark(#fafafa, #212121));
        --table-selected: var(--effwerk-table-selected, light-dark(#f4f4f4, #272727));
      }
      .row {
        display: grid;
        align-items: center;
        box-sizing: border-box;
        /* **左右各 20**：末列（金额这种靠右的列、行尾按钮）到行右边
           和首列到行左边一样宽 —— 原来右边只有 10，两头不对称。
           **右边这 20 两种状态都要有**：没滚动时它是末列到框边的留白，
           滚到最后一列时同样留 20 —— 内容顶着框边收尾会显得没排完。
           滚动区满出的是**框**的内边距，行自己这两条不动。 */
        padding: 0 20px;
        /* 列与列之间留一个 COLUMN_GAP：文件名、地址这种撑满 1fr 列的长文本，不留缝就直接贴上下一列的字
           （附件表里「…-160.pdf箱唛」连成一串）。
           **缝是从格子自己的宽里让出来的，不是加在外面**，见 #track。 */
        column-gap: ${m}px;
        border-radius: var(--effwerk-radius);
        /* **行距 20**（14px 的字）—— 折成两行的单元格（「WX1115部分仓储+部分快速中转 荷兰」
           这种）行高 1 时两行字贴在一起，糊成一团。
           **不影响单行的居中**：墨迹相对行盒中心的偏移是 (ascent - descent - cap) / 2，
           推导上和行高无关，实测 14 → 20 之后单行仍是 0.00。 */
        line-height: 20px;
      }
      /* 文字单元格：**最多两行**（片段在 theme.js，两种形态用的是同一份）——
         物料描述、地址这种长文本折下来七八行，行是写死的 56 高，那截字会压在上下两行上。
         **行尾放按钮那格不能走这条** —— clamp / trim 都是按文字算的盒子（实测 12 高），
         而按钮是 inline-block 坐在基线上，居中的是那个行盒不是按钮，
         按钮因此比行中心高 4。 */
      .row > span:not(.cell-action):not(.frozen) {
        ${y}
      }
      /* 列的 subText：值和浅色的第二行各占一行、放不下省略号（格子本身照旧是两行的 clamp，这两行正好放下）；
         第二行 12 / 16、--effwerk-text-muted，同 Demo 状态列的变更时间 */
      .cell-two {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .cell-main,
      .cell-sub {
        overflow: hidden;
        min-width: 0;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .cell-sub {
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 16px;
      }
      /* 冻结格的里层才是被 clamp 的那个块（外层要撑满行高、当背景板，见下面那段） */
      .row > .frozen > span {
        ${y}
        min-width: 0;
      }
      /* **表头不折行**（使用方反馈：「最近一次错误」在窄屏上折成两行）：fr 列的下限至少是表头文字的宽
         （#syncHeads 量、#track 用），所以 fr 列的表头总是一整行；定宽的列放不下时一行省略号，不折成两行 */
      .row.thead > span:not(.cell-action):not(.frozen),
      .row.thead > .frozen:not(.select-cell) > span {
        display: block;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      /* **图片列**：cell() 返回一个 <img> 就是一张行内缩略图（货品列表那种）。

         **样式只能画在这儿** —— 单元格在组件的影子里，调用方的页面 CSS 够不着，
         不给就得每个调用方在每张 <img> 上写一遍行内样式。

         认的是「这一格里直接放着图」（:has()），不用在列定义上另开字段。多张图 + 点开放大
         是 effwerk-thumbs 那个组件，这儿只把那一格让出来。
         那一格因此**不走 clamp**：clamp 把格子变成 -webkit-box + overflow hidden，
         那是按文字行算的盒子，图片塞进去高度对不上（同行尾按钮那格的道理）。 */
      /* ⚠ 排除链要和上面那条 clamp **一模一样**再加 :has —— 比的是优先级：
         clamp 那条是 (0,3,1)，只写 .row > span:has(…) 只有 (0,1,2)，**输**，
         display 还是 clamp 的（实测算出来是 flow-root，图片格于是按文字行高收成 50）。
         补齐之后 (0,3,2) 才压得过它。 */
      .row > span:not(.cell-action):not(.frozen):has(> img, > effwerk-thumbs) {
        display: flex;
        align-items: center;
      }
      .row img {
        display: block;
        box-sizing: border-box;
        /* 48 见方：56 的行里上下各留 4。**行高调矮了跟着收**（行高 - 8，上下仍各留 4），
           调高了照旧封顶 48 —— 缩略图只是认得出是哪张，不该跟着行一起长 */
        width: var(--effwerk-table-thumb, min(48px, calc(var(--effwerk-table-row-height, 56px) - 8px)));
        height: var(--effwerk-table-thumb, min(48px, calc(var(--effwerk-table-row-height, 56px) - 8px)));
        /* 圆的（设计稿就是圆头像那种）；要方的把这个变量改成 --effwerk-radius */
        border-radius: var(--effwerk-table-thumb-radius, 50%);
        /* **cover 不是 contain**：横图放进方格子里，contain 会上下留两条白边，
           一排缩略图里就它两头是白的，看着像没加载完（同 effwerk-image-upload 那条）。*/
        object-fit: cover;
        /* 图没加载出来时那一格不是个空洞 */
        background: var(--effwerk-fill-input);
        /* 缩略图只是认得出是哪张：长按不出系统的「存储图片 / 拷贝」菜单（iOS 认这一条；
           安卓 Chrome 不认，靠框架整页拦 contextmenu，DESIGN §7.11「长按图片」），也不拖出去 */
        -webkit-touch-callout: none;
        -webkit-user-drag: none;
      }
      /* **effwerk-thumbs 同一个口径**：单元格在这个影子里，所以这条规则够得着它。
         缩略图大小改由表来定（--effwerk-table-thumb，不给就按行高算，同上面那条 img），
         行调矮了缩略图自己收，不会顶出行外。
         ⚠ 这条会盖掉祖先上继承下来的 --effwerk-thumbs-size —— 在表里要换大小用
         --effwerk-table-thumb；单独给某一个 thumbs 写 size 属性 / 行内 style 仍旧压得过它 */
      .row effwerk-thumbs {
        --effwerk-thumbs-size: var(--effwerk-table-thumb, min(48px, calc(var(--effwerk-table-row-height, 56px) - 8px)));
      }
      /* **列上给了 align 就按它摆**（'center' / 'end'，不给就靠左）：
         每箱件数、箱数、毛重这种数字列居中读着齐得多。
         **表头那一格跟着一起摆** —— 只摆数据的话列名和数对不上一条线（表头走的是同一个
         #renderCell，所以这几条选择器把两边一起覆盖了）。 */
      .row > span.align-center {
        text-align: center;
      }
      /* 靠右列后面紧跟的靠左列（见 WIDE_GAP）：轨道已经加宽了这么多（#track），这里让出来 */
      .row > span.after-end:not(.frozen),
      .row > .frozen.after-end > span {
        padding-left: ${M-m}px;
      }
      .row > span.align-end {
        text-align: right;
      }
      /* 冻结的那几格外层是 flex、里层那块宽度按内容算 —— 光给 text-align 不动地方，
         得让 flex 去摆（text-align 照旧继承下去，两条一起给才两种情况都对）。 */
      .row > .frozen.align-center {
        justify-content: center;
      }
      .row > .frozen.align-end {
        justify-content: flex-end;
      }
      /* ───────── 固定列 ─────────
         横着滚的时候前 N 列钉在左边。偏移由 #syncFrozen 量出来、按变量发下来。 */
      .row > .frozen {
        position: sticky;
        z-index: 1;
        /* **撑满整行的高**（56），否则背景只有这一格自己那么高（单行 22 / 两行 42），
           底下滑过去的两行文字会从上下两头露出来。
           撑开之后把里层那块居中回来 —— 外层是 flex，里层照旧是块，clamp 不受影响 */
        align-self: stretch;
        display: flex;
        align-items: center;
        /* **背景跟着行走**：表头、数据行各有自己的底色（--row-bg）—— inherit 拿的是行自己那份
           计算值，以后改配色也不用同步。没有背景的话，滚过去的文字会从这几格底下透出来 */
        background-color: var(--row-bg, inherit);
        /* **背景往左铺一条，把「本该露出滚动内容」的缝盖住**：
           第一列铺到表的左沿（行内左 20），其余各铺一个列缝。
           内边距 + 等量负外边距：格子在轨道里的位置一点没动，只是背景盒子变宽了
           （同「名字那格上下各撑 3」那条的路子，只是换了个方向）。 */
        margin-left: calc(var(--frozen-bleed) * -1);
        padding-left: var(--frozen-bleed);
        --frozen-bleed: ${m}px;
      }
      /* **相邻两格叠 1px（FROZEN_OVERLAP），不是刚好挨着**：两格各是一个 sticky 层、各自按设备像素取整，
         125% 这种缩放下接缝会空出一个设备像素，底下横滚过去的文字从缝里透成一条竖虚线（实测选择列和订单号之间）。
         **这 1px 由前一格往右多铺，叠在列缝里**——原来是后一格往左多铺 1，
         后一格在上层，正好压住前一格内容的最后一个像素：内容撑满格子时（68 宽的列放 48 的缩略图）右边被切掉一条。
         往右铺的那 1px 落在后一格的底色范围里（同色），谁在上都不压内容。 */
      .row > .frozen:not(.frozen-end) {
        margin-right: -${P}px;
        padding-right: ${P}px;
      }
      /* **固定区最后一格的底色往右也铺一个列缝**（使用方反馈）：它和后面可横滚的列之间那条缝原来没人盖，
         一滚开缝里就露出滚过去的内容、紧贴着固定列的字（内容撑满时右边留白是 0），看着两列粘在一起。
         铺上之后滚开时右边照样留一个列缝的白，和没滚时一样；投影画在这个盒子的右沿，也就跟着落到留白的外沿。
         等量负外边距：格子在轨道里的位置、后一列的位置都不动；#syncFrozen 只用左沿，不受影响。 */
      .row > .frozen-end {
        margin-right: -${m}px;
        padding-right: ${m}px;
      }
      /* 第一格两件事：
         1. **只铺到行自己的左内边距**（= 表的左沿）。再往左是滚动区让出来的那条留白，
            本来就在可视范围外面（外边距，见 .scroller 那条）—— 盖了就把那 10 的白吃掉，
            整张表看着贴在框边上
         2. **把行的左圆角接过来画**，两层：格子自己的底色换成「表底下那层」的颜色
            （--effwerk-table-behind，默认卡片白）当**橡皮**，真正的行底色画在 ::before 上、
            带左边那两个圆角
         为什么不交给滚动区那扇窗去裁：窗只圆得了**整块滚动区**的外两个角，
         而行是一行行排下来的（中间隔着行距，默认 0），**每一行的左端都该是圆的**
         （窗口裁剪，逐像素比出来就是「每行的角没了」）。
         也不能只给这一格加圆角：钉住之后行还往左延伸着，圆角切口底下露出来的正是
         行自己的同色底，看着还是方角。 */
      .row > .frozen:first-child {
        --frozen-bleed: var(--frozen-lip, 0px);
        background-color: var(--effwerk-table-behind, var(--effwerk-surface));
      }
      .row > .frozen:first-child::before {
        content: '';
        position: absolute;
        inset: 0;
        z-index: -1;
        background-color: var(--row-bg);
        border-start-start-radius: var(--effwerk-radius);
        border-end-start-radius: var(--effwerk-radius);
      }
      /* **表体的行不圆角、底下一条细线**：这一格上下撑满了行的边框带（见 .tbody .row > .frozen:first-child），
         背景板会把行自己底边那条细线在这一段盖掉 —— 由它自己把细线照样画一遍，和行的细线落在同一条线上 */
      .tbody .row > .frozen:first-child::before {
        box-sizing: border-box;
        border-bottom: 1px solid var(--table-divider);
        border-radius: 0;
      }
      /* **真滚开了才画那道分隔**（is-scrolled 由 .scroller 的 scroll 打上；
         反引号在 css 模板里会截断字符串，注释里别写）——
         没滚时左右本来就是同一片表，凭空一条竖影只会让人以为表裂了。
         投影不描边：描边会占一列像素、把格子往右挤，投影不占布局。 */
      .scroller.is-scrolled .row > .frozen-end,
      .dock-clip.is-scrolled .row > .frozen-end {
        box-shadow: 6px 0 6px -6px light-dark(rgb(0 0 0 / 20%), rgb(0 0 0 / 60%));
      }
      /* ───────── 选中的行（选择列 check 档）：换一档淡灰底，给了 --effwerk-table-selected-border 才描边 ─────────
         **表体每一行本来就有一圈 1px 透明边框**（见下面 .tbody .row 那条，内边距同时各减 1，位置一个像素不动），
         描边时**只换边框颜色** —— 圆角就是行自己的圆角，天然同步。

         描边时唯一要补的是第一格钉住的格子：它的背景板（橡皮 + ::before 画行底色和左圆角）往左铺到行的左沿、
         上下也撑满整行（盖住那 1px 边框带，见 .tbody .row > .frozen:first-child），会把行自己的左边框和左圆角盖掉 ——
         所以选中时由它的 ::before 把「左 + 上 + 下」三条边和左圆角照样画一遍，和行的边框落在同一条线上。
         横滚时这一格钉在左边，边框照旧闭合、左端照旧是圆的。
         反引号在 css 模板里会截断字符串，注释里别写。 */
      /* 选中：**换一档淡灰底**（比表头浅得多，不和表头撞色），默认不描边；
         给了 --effwerk-table-selected-border 才描一圈。悬停压不过它（写在悬停那条后面、同优先级之上） */
      .tbody .row.is-selected,
      .tbody .row.is-selected:hover {
        --row-bg: var(--table-selected);
        border-color: var(--effwerk-table-selected-border, transparent);
        border-bottom-color: var(--effwerk-table-selected-border, var(--table-divider));
      }
      .tbody .row.is-selected > .frozen:first-child::before {
        border: 1px solid var(--effwerk-table-selected-border, transparent);
        border-bottom-color: var(--effwerk-table-selected-border, var(--table-divider));
        border-right: 0;
      }
      /* 正在拖的那一行（reorderable）：选中的淡灰底 + 一圈深一点的边框，看得出手里拿的是哪一行
         （选中默认不描边，拖的时候要描；固定列第一格的背景板照样把边框画一遍） */
      .tbody .row.is-dragging,
      .tbody .row.is-dragging:hover {
        --row-bg: var(--table-selected);
        border-color: var(--effwerk-table-selected-border, var(--effwerk-border-button-strong));
      }
      .tbody .row.is-dragging > .frozen:first-child::before {
        border: 1px solid var(--effwerk-table-selected-border, var(--effwerk-border-button-strong));
        border-right: 0;
      }
      /* 按钮那格自己 flex 居中，和行等高；多颗按钮之间 10 */
      .cell-action {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        height: 100%;
      }
      /* 行尾一格（组件库修订 430）：rowActions 的按钮、✕、拖动手柄、⋯ / ⋮ 同在这一格里，相邻两颗一律隔 10（上面的 gap），
         和最后一列数据之间照旧是列缝；整组靠右（组件库修订 425）：格宽按最宽的一行量，少一颗的行空出左边，
         同一种按钮每行落在同一个位置。手柄、⋮ 各套一层 32 宽的壳：锁住的行、没有菜单项的行留出空位，⋯ 不往左挪 */
      .cell-tail {
        justify-content: flex-end;
      }
      .cell-tail > .cell-drag,
      .cell-tail > .cell-menu {
        display: flex;
        flex: none;
        width: 32px;
      }
      /* 拖动手柄（reorderable）：手指按住拖时页面不跟着滚（触屏上 pointer 事件才收得全） */
      .cell-drag effwerk-icon-button {
        touch-action: none;
        cursor: grab;
      }
      .cell-drag effwerk-icon-button[pressed] {
        cursor: grabbing;
      }
      .cell-drag effwerk-icon-button[disabled] {
        cursor: default;
      }
      /* 拖动排序只从手柄拿起来：手柄上长按不出系统菜单、不选字（这几件会把手势收走，拖动当场断掉）；
         行上别处照常（不是手型、能选字） */
      .cell-drag {
        -webkit-touch-callout: none;
        -webkit-user-select: none;
        user-select: none;
      }
      /* 落点：和被拖的那行（那张卡）一样高的空白虚线框（同 effwerk-sort-list 的 .placeholder） */
      .drag-placeholder {
        box-sizing: border-box;
        border: 2px dashed var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-hover);
      }
      /* 拿在手里的那一行（那张卡）：fixed 相对视口、跟着指针；左右按表的可视区裁掉；不挡命中（落点按矩形算） */
      .drag-layer {
        position: fixed;
        z-index: 30;
        overflow-x: clip;
        pointer-events: none;
      }
      .drag-layer .stack,
      .drag-layer .stack .item {
        width: auto;
        min-width: 0;
      }
      .drag-preview,
      .tbody .row.drag-preview,
      .tbody .row.drag-preview:hover,
      .stack .item.drag-preview {
        --row-bg: var(--effwerk-surface);
        border-color: transparent;
        border-radius: var(--effwerk-radius);
        box-shadow: var(--effwerk-shadow);
        cursor: grabbing;
      }
      @media (prefers-reduced-motion: reduce) {
        .drag-preview,
        .tbody .row.drag-preview,
        .stack .item.drag-preview {
          box-shadow: none;
          outline: 1px solid var(--effwerk-border-strong);
        }
      }
      /* 读屏用的提示（「已移到第 N 行」）：看不见、不占位 */
      .announce {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
      }
      /* **数据格里的文字要能选中复制**。整个界面是 user-select: none（index.html 根上
         那一条），但表里装的是单号、SKU、物料编码、金额这些**要抄出去用**的
         东西 —— 看得见抄不走没有意义。

         **只给数据行**：表头是列名、行尾那格是按钮，都没有可抄的内容。
         冻结格外面多套了一层 span（里层才是被 clamp 的块），外层选中了里层跟着继承，
         不用另写一条。 */
      .tbody .row > span:not(.cell-action) {
        -webkit-user-select: text;
        user-select: text;
      }
      /* 表头高 / 行高 / 行距都走变量（默认 44 / 56 / 0），见文件顶上那段 @cssprop。
         **每处用的时候带默认值，不在 :host 上定义** —— 定义在 :host 上会挡住祖先那份的继承 */
      .thead {
        height: var(--effwerk-table-head-height, 44px);
        /* 底色走一个变量：固定列第一格要拿它画自己那层圆角块（见「固定列」那节） */
        /* 浅灰实底 + 深字、**不加粗**；
           字重、字号、下沿的线、圆角也走变量：项目可以换成「线条表头」（不画色块、字重 500、下沿一条线），见文件头 @cssprop */
        --row-bg: var(--effwerk-table-head, light-dark(#e2e2e2, #363636));
        /* 下沿那条线（缺省不画）画成背景的最上一层（不用 border / box-shadow：钉住那档表头自己不画底、由 ::after 画，
           固定列那几格又各有自己的背景板 —— 几处都铺同一层，线才连得上，见下面 .thead > .frozen 和 ::after） */
        --head-line: linear-gradient(to top, var(--effwerk-table-head-line, transparent) 1px, transparent 1px);
        background: var(--head-line), var(--row-bg);
        color: var(--effwerk-table-head-text, light-dark(#333333, #e0e0e0));
        font-size: var(--effwerk-table-head-size, 14px);
        font-weight: var(--effwerk-table-head-weight, normal);
        border-radius: var(--effwerk-table-head-radius, var(--effwerk-radius));
      }
      /* 表头里的固定格：背景板上同样铺那条线，横滚时线不在固定列那一段断开；
         第一格的圆角跟着表头的圆角变量（数据行那几格照旧，见「固定列」那节） */
      .thead > .frozen:first-child::before {
        background: var(--head-line), var(--row-bg);
        border-start-start-radius: var(--effwerk-table-head-radius, var(--effwerk-radius));
        border-end-start-radius: var(--effwerk-table-head-radius, var(--effwerk-radius));
      }
      .thead > .frozen:not(:first-child) {
        background: var(--head-line), var(--row-bg);
      }
      /* **表体的行带一圈 1px 透明边框，内边距各减 1**（左右各 19）：内容位置和表头（左右各 20、没有边框）逐像素对齐，
         行高照旧（border-box）。透明边框底下铺的还是行底色（background 默认铺到边框盒），看上去和没边框一样。
         留这圈边框是给「选中」换颜色用的（见上面选中的行那段）—— 平时就在，选中时不会把行顶高、文字不跳 */
      /* 数据行：**白底（表底下那层的颜色）、不圆角，底边一条细线**分开行与行（行距默认 0）。
         底色仍是实色不是透明 —— 固定列那几格拿它当背景板，透明的话横滚过去的字会从底下透出来 */
      .tbody .row {
        height: var(--effwerk-table-row-height, 56px);
        --row-bg: var(--table-row);
        background: var(--row-bg);
        border: 1px solid transparent;
        border-bottom-color: var(--table-divider);
        border-radius: 0;
        padding: 0 19px;
      }
      /* 悬停：每一行都有（不只是可点的行），只铺极淡的一层，提示鼠标停在哪一行；比选中再浅一档 */
      @media (hover: hover) and (pointer: fine) {
        .tbody .row:hover {
          --row-bg: var(--table-hover);
        }
      }
      /* 第一格钉住的格子上下多撑一条边框（按实际粗细 --hairline；缩放 125% 时是 0.8px，写死 1px 会盖掉上一行的底线），盖住那条边框带：它的底色 / 左圆角要和行的外沿（含边框）对齐，
         不然钉住横滚时圆角上下各缺一个像素、选中的边框也接不上。只给表体（表头没有边框） */
      .tbody .row > .frozen:first-child {
        margin-block: calc(var(--hairline, 1px) * -1);
      }
      .tbody .row + .row,
      .thead + .tbody {
        margin-top: var(--effwerk-table-row-gap, 0px);
      }
      /* 可点的行不换手型 —— 列表项一律 default（同下拉选项、时间项、多选标签）。
         「能不能点」靠悬停底色告诉用户，不靠光标 */
      .tbody .row.pick {
        cursor: default;
      }
      /* 状态行（「账单生成中...」）：一条正常的行，只是文字压灰 */
      .row .pending {
        grid-column: 1 / -1;
        color: var(--effwerk-text-muted);
      }
      /* 重新加载中（busy）、加载失败而旧行还在（failed）：数据行压暗。200ms 之后才压暗（快的请求不闪），恢复是当场的。
         busy 时整块表体 inert（鼠标、键盘都进不去）；failed 只压暗、照常能点 */
      .tbody .row,
      .stack .item,
      .group-pin > * {
        transition: opacity 0s;
      }
      .box.dim .tbody .row:not(.failed-row),
      .box.dim .stack .item,
      .box.dim .group-pin > * {
        opacity: 0.4;
      }
      /* 组标题只压暗里面的图标和文字：底色照旧不透明，钉住时盖得住底下滑过的行和卡；横滚那档钉住的那份（.gdock）也在 .box 里，一起压暗。
         压在 .group-pin 的子元素上，和 .group-pin 自己的淡出（--group-fade）、收起组条整条的淡出各管各的，busy 的 200ms 延迟不拖慢滚动时的淡出 */
      :host([busy]) .gdock-clip > .group-row { pointer-events: none; }
      :host([busy]) .tbody .row,
      :host([busy]) .stack .item,
      :host([busy]) .group-pin > * {
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms;
      }
      :host([busy]) .group-pin > .group-chev { transition: opacity calc(0.15s * var(--effwerk-motion, 1)) 200ms, transform calc(0.15s * var(--effwerk-motion, 1)); }
      /* 加载失败那一行：说明 + 重试，一格跨满 */
      .failed-row > .failed,
      .stack-failed {
        grid-column: 1 / -1;
      }
      .failed,
      .stack-failed {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        color: var(--effwerk-red);
      }
      .retry {
        color: var(--effwerk-brand);
        font: inherit;
        text-decoration: underline;
        text-underline-offset: 3px;
      }
      /* 骨架行（灰条本身是 theme.js 的 skeleton）：数字列的灰条跟着靠右 / 居中 */
      .skel .align-end .bone {
        margin-left: auto;
      }
      .skel .align-center .bone {
        margin: 0 auto;
      }
      .item.skel {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }
      .empty {
        padding: 16px 0;
        color: var(--effwerk-text-muted);
        font-size: 14px;
        text-align: center;
      }
      .empty.failed {
        justify-content: center;
        color: var(--effwerk-red);
      }
      /* ---- 分组小标题（group，组件库修订 465）---- */
      .group-row {
        display: flex;
        align-items: center;
        box-sizing: border-box;
        width: 100%;
        min-height: 40px;
        margin: 0;
        padding: 0 20px;
        border: 0;
        border-bottom: 1px solid var(--effwerk-table-divider, light-dark(#ececec, #2c2c2c));
        background: var(--effwerk-fill);
        color: var(--effwerk-text);
        font: inherit;
        font-size: 14px;
        font-weight: 500;
        text-align: start;
        /* 滚动时钉在表头下面（表格那档）；一行一张卡那档的钉住深度见 .in-stack。
           z-index 2：比数据行里钉住的固定列（frozen，1）高一档，往上滑过的固定列不盖住它；比表头（3）低一档，滚到表底被推走时不盖住表头 */
        position: sticky;
        top: calc(var(--effwerk-table-sticky-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px) + var(--effwerk-table-head-height, 44px));
        z-index: 2;
      }
      button.group-row { cursor: pointer; }
      @media (hover: hover) and (pointer: fine) {
        button.group-row:not(.in-stack):hover { background: var(--effwerk-fill-input); }
        button.group-row.in-stack.closed:hover { border-color: var(--effwerk-border-button-strong, var(--effwerk-border)); }
      }
      .group-pin { display: inline-flex; align-items: center; gap: 10px; min-width: 0; }
      .group-label { display: inline-flex; align-items: center; gap: 8px; min-width: 0; }
      .group-count { color: var(--effwerk-text-muted); font-weight: normal; }
      /* 收起 / 展开的图标在组名前面（用户定）：expand_circle_down，收起朝下、展开转 180 度朝上；淡色 */
      .group-chev {
        flex: none;
        margin-inline-start: -2px;
        color: var(--effwerk-text-muted);
        transform: rotate(180deg);
        transition: transform calc(0.15s * var(--effwerk-motion, 1));
      }
      @media (prefers-reduced-motion: reduce) {
        .group-chev { transition: none; }
      }
      .closed > .group-pin > .group-chev { transform: none; }
      /* 一行一张卡：跨满整排；展开的组名和收起的组条同一套内边距、描边（展开时透明），图标和组名上下对齐（用户定） */
      .group-row.in-stack {
        grid-column: 1 / -1;
        min-height: 30px;
        padding: 0 12px;
        border: 1px solid transparent;
        background: var(--table-card-bg, var(--effwerk-page));
        /* 卡片头底边下面那条缝是透明的（卡从底边底下滑进去，组件库修订 439），组名钉在底边下面、盖住这条缝 */
        top: calc(var(--effwerk-table-sticky-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px) - var(--effwerk-table-sticky-lift, 0px) + var(--effwerk-card-head-top, 0px) + 2px);
        z-index: 3;
      }
      /* 贴着钉住的卡片头时（stuck，#syncGroupPins 打）和底下滑过的卡分开：底色往下多铺 8，再画一条底边（同卡片头钉住时那条），
         左右铺满托盘；box-shadow / 绝对定位都不占流内高度，钉住那一刻卡不跳。卡片头自己那条底边由卡片收起（宿主 data-grouped） */
      .group-row.in-stack.stuck { box-shadow: 0 8px 0 var(--table-card-bg, var(--effwerk-page)); }
      .group-row.in-stack.stuck::after {
        content: '';
        position: absolute;
        /* 左右和卡片头那条底边同长：#syncStackPins 量卡片头那条线写 --gline-l / --gline-r */
        left: var(--gline-l, 0px);
        right: var(--gline-r, 0px);
        bottom: -9px;
        height: 1px;
        background: var(--effwerk-border);
        pointer-events: none;
      }
      /* 钉住的组名被下一个顶上来时淡出（#syncGroupPins 写 --group-fade）：只淡文字和图标，底色留着，底下滑过的卡不透出来 */
      .group-row.in-stack > .group-pin { opacity: var(--group-fade, 1); }
      /* 收起的组下面没有行：不钉（钉着会和下一组钉住的组名叠在一起），跟着滚走 */
      .group-row.closed { position: relative; top: auto; }
      /* 一行一张卡那档收起的组画成一张合起来的卡（同卡的描边、圆角、底色），全部收起时一页是一列卡、不是几行散字 */
      button.group-row.in-stack.closed {
        min-height: 46px;
        border-color: var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--table-row);
      }
      /* 表比卡片宽、横着滚的那一档：滚动区成了 sticky 的滚动祖先、纵向不滚，组标题在里面钉不住
         （偏移反而把第一个组标题推到第一行上面）：里面那份退回静态、文字横向钉在左边，纵向钉住交给滚动区外面的 .gdock（同表头的 dock） */
      .scroller.is-scrollable .group-row:not(.in-stack) { position: static; }
      .scroller.is-scrollable .group-row:not(.in-stack) > .group-pin { position: sticky; left: 20px; }
      .gdock { display: none; }
      :host([variant='card'][data-dock]) .gdock {
        display: block;
        position: sticky;
        top: calc(var(--effwerk-table-sticky-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px) + var(--effwerk-table-head-height, 44px));
        height: 0;
        z-index: 3;
      }
      .gdock-clip { position: absolute; left: 0; right: 0; top: 0; height: 41px; overflow: hidden; pointer-events: none; }
      .gdock-clip > .group-row { position: absolute; top: 0; width: auto; pointer-events: auto; will-change: transform; }
      .gdock-clip[hidden] { display: none; }
      /* 「清除筛选条件」：那句话下面 15（同字段行距），居中；卡片上的 38 档 */
      .empty-action {
        display: flex;
        justify-content: center;
        margin-top: 15px;
      }
      .empty-action effwerk-button {
        --effwerk-button-height: 38px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 15px;
      }

      /* 分页条：一行 38 高的东西 —— 两格读数 + 两颗按钮，间距按控件通用的 10。
         左对齐（同卡片头那一排），到表 15（同卡片头到表）。
         紧凑表里跟着表格两头那 10 内缩；card 形态表本来就从卡片内边缘开始画，不缩。 */
      .pager {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 15px;
        padding-inline: var(--effwerk-table-inset);
      }
      :host([variant='card']) .pager {
        padding-inline: 0;
      }
      /* 读数那两格：盒子照筛选 pill（38 高、1px #DDDDDD、底 #F4F4F4、圆角 3、左右 10）。
         数字 #666666；字号、字体栈见下。
         **数字不加 trimTextBox**：苹方裁不到 cap，会把数字整体压低 1px
         ，行高 1 交给 flex 居中反而准；本机没有 Arial（Android、Linux）时才裁（theme.js 的 trimLine，下面 .pill > b、.pill > span）。 */
      .pill {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        height: 38px;
        padding: 0 10px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill);
        color: var(--effwerk-text);
        /* **整颗统一 14px**（用户定）。
           字体栈用 --effwerk-font-centered（挂上时 registerArialCjk）：pill 是 line-height: 1 + flex 居中，
           Windows 上照 Arial 本来的度量，汉字偏上约 0.09em（用户截图实量 15px 高约 2px），数字也偏上约 1px；
           整颗换成别名之后汉字、数字都落在中线下方不到 0.5px（用户截图实量），同一排对齐。
           （只给说明词换、数字留 Arial 的话，数字比汉字高约 1.5px，对不齐。）
           macOS / iOS 是苹方，排在别名前面，不受影响 */
        font-family: var(--effwerk-font-centered);
        font-size: 14px;
        line-height: 1;
        white-space: nowrap;
      }
      .pill > b,
      .pill > span {
        ${K}
      }
      .pill b {
        color: var(--effwerk-text-count);
        font-weight: normal;
      }
      /* 「每页」这个说明词：淡色，同筛选快捷段收起态的字段名（effwerk-filter 的 .pick .field） */
      .pill .label {
        color: var(--effwerk-text-muted);
      }
      @media (hover: hover) and (pointer: fine) {
        .pill:hover {
          filter: brightness(0.97);
        }
      }
      /* 只有一页时的页码：一格读数，不是按钮 —— 不给手型、不给悬停反馈 */
      .pill.is-static {
        cursor: default;
      }
      @media (hover: hover) and (pointer: fine) {
        .pill.is-static:hover {
          filter: none;
        }
      }
      /* 两颗菜单：浮层**和触发器等宽、盖住它**（同下拉、同日期框那套），
         最多露 6 项，再多自己滚。 */
      .pager effwerk-menu {
        ${U}
      }

      /* ───────── card：主界面卡片里那张列表 ─────────
         框、标题、框内动作都归外面那张卡片，这儿只剩表格本身。 */
      :host([variant='card']) .box {
        padding: 0;
        border: 0;
        border-radius: 0;
      }
      /* 装得下的那一档**一点都不动**：表就从卡片的内容框边开始画，
         「列起点 55 / 271 / 368」那套实测值照旧。 */
      :host([variant='card']) .scroller {
        margin-inline: 0;
      }
      :host([variant='card']) .scroller::part(viewport) {
        padding-inline: 0;
      }
      /* **滚起来这一档才满出卡片的左右内边距**（-14），再用视口的内边距收回同样的 14 ——
         中间那段表用满整张卡片的宽度，不会在离边 14 的地方就被切掉；没滚时第一列、滚到底时最后一列
         照旧离卡片边 14，**和卡片头那一排、和装得下那一档对齐**（只收回 10 的话
         横滚的表比卡片头往左多出 4）。**装得下那一档一点不动**（「列起点 55 / 271 / 368」那套实测值）。
         有固定列时左边那 14 由外边距让出来（满出 14 再收回 14 = 0），固定列横滚全程都在原位。 */
      :host([variant='card']) .scroller.is-scrollable {
        margin-inline: calc(var(--effwerk-table-bleed, 14px) * -1);
      }
      :host([variant='card']) .scroller.is-scrollable::part(viewport) {
        padding-inline: var(--effwerk-table-bleed, 14px);
      }
      /* 有固定列时左边那 14 改成外边距（满出 14 再收回 14 = 0） */
      :host([variant='card']) .scroller.is-scrollable.has-frozen {
        margin-left: 0;
      }
      :host([variant='card']) .scroller.is-scrollable.has-frozen::part(viewport) {
        padding-left: 0;
      }
      /* **min-content 不是 max-content** —— 定宽的那几列按自己的宽度算进去，
         最后那条 1fr（备注 / 目的仓）只算它自己的最小宽；用 max-content 的话，
         一条长备注就能把整张表撑出去、平白多一条横滚动条。
         紧凑表那边相反（那些表本来就是「有多宽算多宽，横着滚」）。 */
      :host([variant='card']) .table {
        min-width: min-content;
      }
      /* **翻页之后那条 scrollIntoView 要让开吸顶的卡片头**（见 updated()）——
         不让的话表顶正好落在滚动区顶、整个被卡片头那条白盖住，看着像翻页翻丢了。 */
      :host([variant='card']) {
        /* + 卡片外面给的吸顶偏移（--effwerk-table-card-sticky-offset，卡片上面还钉着别的东西时），默认 0 */
        scroll-margin-top: calc(var(--effwerk-table-sticky-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px));
      }
      /* **滚到顶就钉住表头**：滚动的是外面那个 main-content，sticky 认的就是它
         （中间的卡片、控制器、这个组件都没有 overflow，不会把它截住）。
         z-index 压过数据行 —— 行是未定位的，本来也争不过 sticky，写上是防止
         以后有人给行加定位。 */
      :host([variant='card']) .thead {
        position: sticky;
        /* **比固定列的 1 高一档**：要压过数据行里那几格固定列（它们是 z-index 1） */
        /* **贴着滚动区顶钉，不留缝**。不用 top: 10 + 一条同色投影把那 10 补成卡片底：
           那条白是**横在内容上的一道空缝**：行滑到内容区顶就被它截断，屏幕上是
           「一行字切掉一半、底下空一条白」（反馈过截图）。补底的白只为那 10 存在，
           缝没了它也就不用了 —— 行直接被表头自己的边切住，那才是钉住该有的样子。

           **落点由外面给**（--effwerk-table-sticky-top，effwerk-table-card 量出来发的）：
           卡片头自己也吸顶，表头得钉在它底下，不然两块叠在一起。没人给就是 0
           （摆在别的地方、上面没有吸顶的东西时就该贴着滚动区顶钉）。 */
        top: calc(var(--effwerk-table-sticky-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px));
        /* 3：再比钉住的组标题（2，组件库修订 465）高一档——滚到表底时最后一组的组标题先被表体推上去，不能盖住还钉着的表头 */
        z-index: 3;
        /* **底下不画补缝的投影**（0 5px 0 surface 那种，把行距那 5 盖成卡片底）。 */
      }
      /* **横滚那一档，滚动区里这份表头退回静态定位**：那时滚动祖先换成了 .scroller，
         sticky 在它里面钉不住（它纵向压根不滚）—— 留着只是个不动的定位元素，
         干脆退回静态。**钉住的活那一档交给下面的 dock**。 */
      :host([variant='card']) .scroller.is-scrollable .thead {
        position: static;
      }

      /* **钉住的表头自己带一整块不透明的白底，从卡片头底下那条缝一直铺到表头下沿**。

         症状（反馈过截图）：卡片头和表头都钉住之后，**表头四个圆角外面**透出滚上去的行 ——
         圆角把自己的底色切掉了，切口里本来就是空的。卡片头盖得住上面，盖不住表头自己的角。

         做法同固定列第一格的「橡皮」，只是铺得更大：
         - 表头自己不画底色、不圆角（圆角会连底色一起裁，白底的角照样空着）
         - ::before 是白底：**往上铺过卡片头底下那条缝、再压进卡片头 1px**
           （--effwerk-table-sticky-lift，effwerk-table-card 量出来发的）。**别铺到滚动区顶**：开 modal 浮层时卡片头
           让位成 relative、不在上层（见 effwerk-table-card 的 #freeze），铺高了会盖掉按钮
         - **左右各多铺 1px**：白底的边要是和行的边落在同一条线上，分数缩放下两边的抗锯齿
           各算各的，**行的颜色会从表头左右那一列设备像素里透出来**（反馈过截图，125% / 150% 都有，
           看着就是圆角那儿漏了）。多铺 1 就把那条线让到行外面去了，那 1px 底下本来就是卡片的白
         - **card 那档白底只铺到表头的上半截**（bottom: 50%）：要盖的只是**上面两个圆角**。
           下面两个圆角外面就是正滑进表头底下的行，那儿该是透明的、让行露出来 ——
           铺满的话下面两个角变成两块白（反馈过截图，把圆角调大一眼就看出来）；
           更不能往下多铺，给了行距（--effwerk-table-row-gap，默认 0）时底下会冒一条行距那么宽的白（见上面 .thead 那条）。
           一半是圆角能取到的最大值（44 高的表头圆角最多 22），圆角怎么调都盖得住上面两个角。
         - ::after 才是真正的灰底 + 圆角，叠在白底上

         于是「工具栏 → 缝 → 表头」在表头这一层里就是**连成一片的不透明白**，
         卡片头压在它上面（z 4 对 2）。两层重叠的是整整一条缝（16），不是一条线 ——
         缩放取整怎么差也差不出一条透明的缝。卡片头仍在上层，它里面的排序菜单、提示气泡
         照旧盖得住表头。

         两个伪元素都是绝对定位的，不占网格格子（普通伪元素会变成第一个网格项、把列挤歪）；
         z-index -1 在表头自己的层叠上下文里（sticky + z 3），画在格子底下、表头底色之上。
         固定列第一格的橡皮和圆角照旧叠在上面，不受影响。
         只给真钉住的那份（card 装得下那档）：横滚那档这份是静态的
         （伪元素会跑到别的定位祖先上去），钉住的活归 dock，dock 那块本来就是白底。
         反引号在 css 模板里会截断字符串，注释里别写。 */
      :host([variant='card']) .scroller:not(.is-scrollable) .thead {
        background: none;
        border-radius: 0;
        box-shadow: none;
      }
      :host([variant='card']) .scroller:not(.is-scrollable) .thead::before,
      :host([variant='card']) .scroller:not(.is-scrollable) .thead::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        z-index: -1;
      }
      :host([variant='card']) .scroller:not(.is-scrollable) .thead::before {
        left: -1px;
        right: -1px;
      }
      :host([variant='card']) .scroller:not(.is-scrollable) .thead::before {
        /* 往上铺 = 卡片头底下那条缝（lift）+ 卡片头槽空着时的上内边距（cap，effwerk-table-card 发的，
           有卡片头时是 0）。头槽空着时表头钉在内边距那条线上，上面那一截只能靠这块白挡行 */
        top: calc((var(--effwerk-table-sticky-lift, 0px) + var(--effwerk-table-sticky-cap, 0px)) * -1);
        bottom: 50%;
        background: var(--effwerk-table-behind, var(--effwerk-surface));
      }
      :host([variant='card']) .scroller:not(.is-scrollable) .thead::after {
        top: 0;
        bottom: 0;
        border-radius: var(--effwerk-table-head-radius, var(--effwerk-radius));
        background: var(--head-line), var(--row-bg);
      }

      /* ───────── 横滚那一档的钉住表头（dock） ─────────

         症状是「表比卡片宽、横着滚起来之后，表头跟着数据一起滚出视野」。
         根子在上一条：滚动区一开，它就顶替 main-content 成了 sticky 的滚动祖先，
         而它纵向不滚，表头自然钉不住。这是 CSS 规则，**在同一个元素上躲不掉** ——
         一个元素做不到「横向滚 + 纵向不裁」（见 .scroller 那段的推导）。

         所以那一档改由 dock 顶上：**表头另画一份摆在滚动区外面**，
         它的滚动祖先仍旧是 main-content，照旧按 --effwerk-table-sticky-top（effwerk-table-card 量出来发的）钉得住；
         滚动区里那份留着撑轨道、只把自己画没（opacity: 0，见下）。

         几条讲究：
         - **横向跟手走滚动时间线**（见下面 @supports 那段）：整张表头 transform 往左挪、
           固定列那几格反着挪回来；不支持的浏览器才退回抄 scrollLeft（dock 那块自己是 overflow: hidden 的
           滚动容器，抄过来之后固定列的 sticky left 和真滚动区一模一样）。一律抄 scrollLeft 的话
           合成器滚的那几帧表头总比行晚，快速拖动时对不上
         - **不占流内高度**（高 = 表头高 + 滚动区等量负外边距，里面那块绝对定位）：真表头还在滚动区里原位撑着，
           行高、轨道、表的自然宽、横滚的阈值一个数都没变
         - 里面那块高 = 上面补的白（--effwerk-table-sticky-cap / -lift，见 .dock-clip）+ 表头 44 + 行距那条缝（默认 0），底色是卡片白 ——
           数据行从它底下滑过去，上下两条缝都得有人盖（同真表头身上那两条同色投影）
         - 左右的几何**照抄 .scroller.is-scrollable**（满出 14、再收回 14；有固定列时
           左边换成 0 的外边距），两块的内容框因此落在同一条线上，抄 scrollLeft 才对得齐
         - 轨道和 --frozen-* 由 #syncDock 从真表头身上抄**解析后的用值**：
           两张网格各自去算 1fr / auto 会差出一截（表头那格是空的、数据行那格有按钮）
         （反引号在 css 模板里会截断字符串，注释里别写。） */
      .dock {
        display: none;
      }
      :host([variant='card'][data-dock]) .dock {
        display: block;
        position: sticky;
        /* 同滚动区里那份表头：钉在卡片头底下 */
        top: calc(var(--effwerk-table-sticky-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px));
        /* **高 = 表头高，滚动区用等量负外边距拉回原位**：height: 0 的话，
           sticky 按 0 高的盒子算「够不够地方」，滚到表底时它要等表的最后一行都滚过了才被顶走 ——
           画出来的那 44 高的表头就挂在表底下、压到卡片下面的东西上（布局模板 390 宽实测压住下一块的标题）。
           现在和滚动区里那份表头同一刻被顶走。盒子本身透明、和 .dock-clip 叠在同一块地方，点击照旧落在 clip 上 */
        height: var(--effwerk-table-head-height, 44px);
        /* 压过数据行里那几格固定列（1）和钉住的组标题（2）；滚动区里那份表头同为 3 */
        z-index: 3;
      }
      :host([variant='card'][data-dock]) .scroller {
        margin-top: calc(var(--effwerk-table-head-height, 44px) * -1);
      }
      :host([variant='card'][data-dock]) .dock-clip {
        position: absolute;
        /* 白底往上多铺一截、表头位置用等量的上内边距补回来（一个像素不动），铺多高由 effwerk-table-card 发过来：
           - 卡片头槽空着时是 --effwerk-table-sticky-cap（盖住卡片的上内边距；有卡片头时是 0）
           - 有卡片头时是 --effwerk-table-sticky-lift（卡片头底下那条缝 + 压进卡片头 1px，同装得下那档
             表头 ::before 的铺法）—— 表头正好钉在卡片头底下、不往里钻（钻进去会盖掉圆角最上面一行），
             「卡片头 / dock」的接缝得由 dock 自己的白底从底下垫住，不然分数缩放下两层对接那条线会漏行 */
        top: calc((var(--effwerk-table-sticky-cap, 0px) + var(--effwerk-table-sticky-lift, 0px)) * -1);
        left: 0;
        right: 0;
        box-sizing: border-box;
        /* 表头 + 底下那条行距（默认 44 + 0 = 44）+ 上面那截 cap / lift。
           几个数都跟着变量走 —— 写死的话行距一改，dock 底下那条白就和真表头下面的缝对不上 */
        height: calc(
          var(--effwerk-table-head-height, 44px) + var(--effwerk-table-row-gap, 0px) + var(--effwerk-table-sticky-cap, 0px) +
            var(--effwerk-table-sticky-lift, 0px)
        );
        padding: calc(var(--effwerk-table-sticky-cap, 0px) + var(--effwerk-table-sticky-lift, 0px)) var(--effwerk-table-bleed, 14px) var(--effwerk-table-row-gap, 0px);
        margin-inline: calc(var(--effwerk-table-bleed, 14px) * -1);
        /* **白底只铺到表头上半截**（同装得下那档表头 ::before 的 bottom: 50%）：
           要盖的是上面那截 cap 和表头上沿两个圆角外面。整块铺满的话，表头下面那条行距也是白的 ——
           钉住时表头底下恒多一条行距那么宽的白边（反馈过截图）。下半截和行距透明，行从表头底下滑进去 */
        background: linear-gradient(var(--effwerk-surface), var(--effwerk-surface)) top / 100%
          calc(
            var(--effwerk-table-sticky-cap, 0px) + var(--effwerk-table-sticky-lift, 0px) +
              var(--effwerk-table-head-height, 44px) / 2
          )
          no-repeat;
        overflow: hidden;
      }
      /* **没钉住时上面两个角收成内圆角**（使用方反馈：iPhone 上没有卡片头的卡片横滚时上面两个圆角成了方角）：
         白底往上铺到卡片的上内边距、左右铺满到卡片描边，方角就盖住了描边内侧那道弧。
         圆角由 effwerk-table-card 按钉没钉住发（--effwerk-table-sticky-cap-radius：没钉住 = 圆角 - 描边 1，钉住 / 有卡片头 = 0），
         同卡片头 ::before 和它的 is-stuck：钉住之后上沿是平的，滚上去的行不会从两个角里露出来 */
      :host([variant='card'][data-dock]) .dock-clip {
        border-start-start-radius: var(--effwerk-table-sticky-cap-radius, 0px);
        border-start-end-radius: var(--effwerk-table-sticky-cap-radius, 0px);
      }
      :host([variant='card'][data-dock]) .dock-clip.has-frozen {
        margin-left: 0;
        padding-left: 0;
      }
      /* **横向跟手交给浏览器的滚动时间线，不等 scroll 事件**（使用方反馈「快速拖动时表头和行不同步」）。
         触控板、触屏、滚轮的横滚是合成器线程直接滚的：行当帧就到了新位置，scroll 事件要等主线程空下来才派，
         抄 scrollLeft 的表头因此至少晚一帧，拖得越快差得越多（主线程忙的时候能差出好几列）。
         改成：滚动口挂一条命名的横向滚动时间线（经 ::part 挂上去，名字归这个组件的影子树），
         .box 上用 timeline-scope 把名字放给兄弟节点 dock，dock 里的表头按时间线做 transform ——
         动画由合成器按同一个滚动位置算，和行同一帧画出来。
         - **整张表头往左挪 = 已滚的距离**：进度 0→1 对应 scrollLeft 0→最大可滚，
           最大可滚由 #syncDock 量好发成 --effwerk-table-dock-range（尺寸变了才重量）
         - **固定列那几格反着挪同样的距离**：dock-clip 这时不滚（scrollLeft 一直是 0），
           格子上的 sticky left 不起作用，靠这一反一正留在原地，和数据行里钉住的那几格对齐
         - 不支持 timeline-scope 的浏览器（没有这条 @supports）照旧由 #syncDockScroll 抄 scrollLeft；
           两条路由同一个判断（DOCK_TIMELINE）决定，不会叠在一起挪两次 */
      @supports (timeline-scope: --effwerk-table-x) {
        .box {
          timeline-scope: --effwerk-table-x;
        }
        :host([variant='card'][data-dock]) .scroller::part(viewport) {
          scroll-timeline: --effwerk-table-x x;
        }
        :host([variant='card'][data-dock]) .dock-clip > .table {
          animation: effwerk-table-dock-x auto linear both;
          animation-timeline: --effwerk-table-x;
        }
        :host([variant='card'][data-dock]) .dock-clip .thead > .frozen {
          animation: effwerk-table-dock-pin auto linear both;
          animation-timeline: --effwerk-table-x;
        }
      }
      @keyframes effwerk-table-dock-x {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(calc(var(--effwerk-table-dock-range, 0px) * -1));
        }
      }
      @keyframes effwerk-table-dock-pin {
        from {
          transform: translateX(0);
        }
        to {
          transform: translateX(var(--effwerk-table-dock-range, 0px));
        }
      }
      /* 滚动区里那份只留着占位、撑轨道，画交给 dock 那份 —— 两份都画着的话，
         两张网格但凡差出半个像素就是一层重影。
         **用 opacity 不用 visibility**：visibility: hidden 会把它从无障碍树里摘掉，
         而列名的语义（columnheader / aria-sort）就挂在它身上（dock 那份是 aria-hidden）。 */
      :host([variant='card'][data-dock]) .scroller .thead {
        opacity: 0;
      }
      /* ───────── 选择列 ─────────
         最左边一列，**始终是钉住的**（套的是固定列那一套：外层撑满行高当背景板、里层装控件）。
         里层**不走两行 clamp**：clamp 的 overflow: hidden 会把复选框往外撑的点击圈、聚焦圈一起裁掉。
         选择器写满 (0,3,1) 才压得过上面那条冻结格里层的 clamp (0,2,1)。 */
      /* **控件左右边距一致**（原来右边多一个列缝，左 18 右 38）：
         这一格的背景板往左铺到了行的左沿（负外边距 = 行内左 20）、往右铺满后面那个列缝，
         内容盒 = 20 + 轨道 20 + 列缝 20 = 60 宽，表体里还上下各撑 1px 盖住行边框带、整格 56 高。
         左右内边距收成 0、水平居中；**竖直方向停在顶上那个 56 高的范围里居中**（里层高 56、最多到整格高）：
         - 默认行高 56：复选框 20 左右各 20、上下各 18；✕ 24 上下各 16、左右各 18
         - 行高另设得更高：控件照旧离顶 18，不跟着往下居中（顶部位置和默认高度一致）
         - 表头（44）/ 行高设得更矮：里层被整格高封顶，控件在里面居中
         和上面那条冻结格第一格同优先级 (0,3,0)，靠写在后面压过它 */
      .row > .frozen.select-cell {
        padding-left: 0;
        /* **右边也铺满后面那个列缝**（不论它是不是固定区最后一格）：内容盒 = 行内左 20 + 轨道 20 + 列缝 20，
           控件在里面居中，左右边距就一样了（见 SELECT_TRACK）。后面还有钉住的列时，那一格照旧往左铺一个列缝、
           叠在这一格上面（同色），也就不需要那 1px 防接缝了 */
        padding-right: 0;
        margin-right: -${m}px;
        justify-content: center;
        align-items: flex-start;
      }
      .row > .frozen.select-cell > span {
        display: flex;
        align-items: center;
        /* 封顶写成行高变量，不写 max-height: 100% —— 格子的高是网格轨道给的，轨道又按内容撑，
           百分比在这儿是循环依赖、会被当成没写，行高设成 40 时这层照旧 56，把整行撑出去 */
        height: min(56px, var(--effwerk-table-row-height, 56px));
        overflow: visible;
        padding-block: 0;
        margin-block: 0;
      }
      .thead > .frozen.select-cell > span {
        height: min(56px, var(--effwerk-table-head-height, 44px));
      }
      /* 整格可点（check 档点方块外面也切），但它是「一颗控件」不是可抄的数据：不给选中文字 */
      .tbody .row > .select-cell {
        -webkit-user-select: none;
        user-select: none;
      }
      .select-cell effwerk-icon-button {
        /* ✕ 放在浅灰的行上，悬停不上底（灰底压灰底是脏的），反馈交给手型和提示气泡。同 effwerk-upload 红块里那颗 */
        --effwerk-icon-button-hover: transparent;
        /* **提示气泡开在按钮右边**（朝下开会被切掉；这是有意的方向，贴边换方向只在它装不下时才改，utils/tooltip.js）——
           朝下开会落进下一行，而下一行的选择格是钉住的（sticky z 1、DOM 在后面），把气泡盖掉半截；
           末行朝下还会被面板滚动区切掉。开在右边就只压在本行的第一列上，哪一行都完整 */
        /* 竖直居中 */
        --effwerk-tooltip-top: 50%;
        --effwerk-tooltip-bottom: auto;
        --effwerk-tooltip-shift-y: -50%;
        --effwerk-tooltip-left: calc(100% + 6px);
        --effwerk-tooltip-shift: 0;
      }
      /* 同一行里后面还有钉住的格子（frozen 列，同样 z 1）会盖住往右开的气泡：悬停 / 聚焦时这一格抬一档 */
      .row > .frozen.select-cell:hover,
      .row > .frozen.select-cell:focus-within {
        z-index: 2;
      }
      :host([variant='card']) .empty {
        padding: 20px;
      }

      /* ───────── 一行一张卡（stacked，见文件头「一行一张卡」那段）─────────
         **每一行一张带细边框的卡**（使用方反馈：「卡与卡之间一条铺满的细线」分不清一张一张，
         比过「细线两头留白」「浅灰底不描边」，用户选这一种）：1px #DDDDDD、圆角 3、内边距上下 10、左右 12（见 .item），卡与卡之间 10；
         底色、悬停、选中照表体的几档颜色。卡里：缩略图 / 复选框 / 文字之间 15、字段区到上面 10（头部有副标题时 15）、字段之间横竖都是 10，都是已有的档位 */
      .stack {
        font-size: 14px;
        line-height: 20px;
        --table-row: var(--effwerk-table-row, var(--effwerk-table-behind, var(--effwerk-surface)));
        --table-hover: var(--effwerk-table-hover, light-dark(#fafafa, #212121));
        --table-selected: var(--effwerk-table-selected, light-dark(#f4f4f4, #272727));
      }
      /* 卡排成网格：每张至少 300，一排放得下几张放几张 —— 窄的时候（不到 610）就是一列。
         **比 300 还窄时卡跟着缩**（使用方反馈：手机最窄按 320、保险到 310，那时表只剩不到 300 宽，
         写死的 300 把卡撑出外框、右边被切掉）：min(300px, 100%)，一列时就是表的宽度 */
      .stack > .tbody {
        position: relative;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(300px, 100%), 1fr));
        gap: 10px;
      }
      /* stack="on"：列表铺满外面给的宽度 —— 页签组件多是 fit-content，不撑的话卡片只有表格自然宽那么宽。
         **只给 on**：auto 是「窄了才换成卡」，在这儿撑宽外面就又不窄了，会来回切 */
      /* **只有几张卡时不铺满**（使用方反馈：宽屏上只有一两张卡，右边一大片空白）：最宽到放下全部卡一排那么宽
         （张数 × 300 + 缝 10，--stack-n 由 render 按这一页的行数给），外面 fit-content 的卡片跟着收窄；卡多了照旧铺满。
         没有行（空态、正在加载、出错）时不给 --stack-n，照旧铺满 */
      /* **一排再也放不下一张时照旧铺满**（使用方反馈：手机上筛选到只剩 1 张，卡只有 300 宽、右边空一块；
         2 张时铺满）：只有一排还放得下再一张（(张数 + 1) × 310 - 10 不超过可用宽）才收到「放下这些卡」那么宽，
         放不下就是一排已经放满（一列的窄屏上永远如此），和张数多的时候一样铺满。
         两处各判断一次：width 按视口（100vw）判断 —— 外面一层层 fit-content 时，自然宽由它定；
         min-width 按实际可用宽（100%）判断 —— 视口够宽、可用宽不够（页面两边的留白）时补上。
         min-width 里的百分比在算自然宽时不起作用（循环的百分比按 0），不会把 fit-content 撑开；
         「max(0px, 差) * 9999」是不等式的写法：差为正（放不下）时是个很大的数、被 min() 夹成铺满，否则为 0 */
      :host([stack='on']) .stack {
        --stack-next: calc((var(--stack-n, 9999) + 1) * 310px - 10px);
        width: min(100vw, calc(var(--stack-n, 9999) * 310px - 10px + max(0px, var(--stack-next) - 100vw) * 9999));
        min-width: min(100%, max(0px, var(--stack-next) - 100%) * 9999);
        max-width: 100%;
      }
      .stack-pending {
        grid-column: 1 / -1;
      }
      /* 多选时最上面「选择本页全部」那条：和第一张卡隔 10（同卡与卡） */
      .stack-bar {
        display: flex;
        margin-bottom: 10px;
      }
      .stack-pending {
        color: var(--effwerk-text-muted);
      }
      /* 重新加载的进度条：绝对定位，**不占网格的行** —— 跨满一行（0 高）的话，网格的行距 10 就加在它和第一项之间，
         卡片头到第一张卡成了 25（表格那档是 15），「选择本页全部」、失败行、状态行到下一项也多一次 10。
         第一项紧贴网格上沿，各项之间只隔一次 10；条子画在网格上沿往上 6，落在卡片头和第一项之间的空隙里 */
      .stack effwerk-progress {
        position: absolute;
        top: 0;
        right: 0;
        left: 0;
        --effwerk-progress-offset: -6px;
      }
      /* **卡的内边距上下 10、左右 12**（用户定：PDA 实拍一屏只放得下两张卡）：
         比四边 15 收紧，连同关键数字那行上下 6、字段区到上面 10，一屏多放下一张。所有宽度都这样（宽屏上卡也是 300 上下一张，同一种卡长得一样） */
      .item {
        --row-bg: var(--table-row);
        padding: 10px 12px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--row-bg);
      }
      /* **浅色下卡一直白底，悬停、选中只加深描边**（用户截图：浅色下悬停的卡 #FAFAFA、选中的卡 #F4F4F4，
         和托盘几乎同色，卡和托盘分不开）：悬停描边 --effwerk-border-button-strong，选中、拖着描边 --effwerk-border-strong。
         深色照旧换底色（悬停 #212121、选中 #272727 比卡 #1C1C1C 亮，层次够），描边照上面 */
      @media (hover: hover) and (pointer: fine) {
        .item:hover {
          --row-bg: light-dark(var(--table-row), var(--table-hover));
          border-color: light-dark(var(--effwerk-border-button-strong), var(--effwerk-border));
        }
      }
      .item.is-selected,
      .item.is-selected:hover,
      .item.is-dragging,
      .item.is-dragging:hover {
        --row-bg: light-dark(var(--table-row), var(--table-selected));
      }
      /* 选中的卡：描边加深一档、卡里值的灰底跟着加深一档 ——
         深色下选中底（#272727）和值的灰底（#2a2a2a）几乎同色，不加深的话灰底被吃掉、选中的卡反而看不出字段 */
      .item.is-selected,
      .item.is-selected:hover {
        border-color: var(--effwerk-table-selected-border, light-dark(var(--effwerk-border-strong), var(--effwerk-border-button-strong)));
      }
      .item.is-selected effwerk-readout {
        --effwerk-readout-background: var(--effwerk-fill-selected);
      }
      .item.is-dragging,
      .item.is-dragging:hover {
        border-color: var(--effwerk-table-selected-border, light-dark(var(--effwerk-border-strong), var(--effwerk-border-button-strong)));
      }
      .item.pick {
        cursor: default;
      }
      /* stackItem 自己画的那一块：占满复选框和行尾按钮之间 */
      .item-own {
        flex: 1;
        min-width: 0;
      }
      .item-top {
        display: flex;
        align-items: center;
        gap: 15px;
      }
      /* **头部和下面的字段之间一条分界线**（使用方反馈：卡里标题和字段糊在一起、看不出一张卡从哪儿开始）：
         线两头和内容对齐（在卡的内边距里，不铺到卡的边框，用户比过「铺满卡宽」「头部铺浅底」两种，嫌框太多），
         线到上下各 15（10 时头部和字段挤在一起，用户比过 10、12、15 选的）。下面没有东西（stackItem 自己画、或者只有标题）时不画。
         --effwerk-table-stack-divider 改颜色，给 transparent 就是不要这条线（留白照旧，卡的高度不跳） */
      .item-top.has-body {
        padding-bottom: 15px;
        border-bottom: 1px solid var(--effwerk-table-stack-divider, var(--effwerk-border));
      }
      .item-top.has-body + .item-key,
      .item-top.has-body + .item-fields {
        margin-top: 15px;
      }
      /* **有副标题（或标签）列时标题和行尾按钮垂直居中**（用户要的：头部两行时整块和按钮居中，标题贴着卡的上沿、比按钮高一截）：
         头部和行尾按钮靠上排，头部上面空 5（按钮 32、标题行 22，(32 - 22) / 2），标题那一行的中线就是按钮的中线；
         缩略图、复选框、拖动手柄照旧对整个头部居中 */
      .item-top.has-sub {
        align-items: flex-start;
      }
      .item-top.has-sub > .item-head {
        padding-top: 5px;
      }
      .item-top.has-sub > .item-media,
      .item-top.has-sub > .stack-lead,
      .item-top.has-sub > .item-grip {
        align-self: center;
      }
      /* 关键数字紧跟在分界线下面时，分界线就当它的上线，它只留下面那一条（两条线挤在一起是重复） */
      .item-top.has-body + .item-key {
        margin-top: 0;
        border-top: 0;
      }
      .stack-lead {
        display: flex;
        align-items: center;
        -webkit-user-select: none;
        user-select: none;
      }
      .stack-lead effwerk-icon-button {
        --effwerk-icon-button-hover: transparent;
      }
      /* remove 档最上面那条「全部移出」的字：字号、颜色同 check 档那条复选框的字；
         ✕ 的按钮 24、图标 14，四周各空 5，再隔 3 就和复选框到字的 8 看起来一样 */
      .stack-lead-text {
        margin-left: 3px;
        color: var(--effwerk-text);
        font-size: 14px;
      }
      .item-media {
        display: flex;
        flex: none;
        min-width: var(--effwerk-table-thumb, 48px);
      }
      /* **没有图的那张画一个同尺寸的灰色占位**（用户要的：只留空位的话标题像是缩进了一截、看着不工整）：
         底色同值的灰底；--effwerk-table-thumb-placeholder 改颜色，给 transparent 就是只留空位 */
      .item-media:not(:has(img, effwerk-thumbs))::before {
        content: '';
        display: block;
        width: var(--effwerk-table-thumb, 48px);
        height: var(--effwerk-table-thumb, 48px);
        border-radius: var(--effwerk-table-thumb-radius, 50%);
        background: var(--effwerk-table-thumb-placeholder, var(--effwerk-fill-input));
      }
      .item-media img {
        display: block;
        box-sizing: border-box;
        width: var(--effwerk-table-thumb, 48px);
        height: var(--effwerk-table-thumb, 48px);
        border-radius: var(--effwerk-table-thumb-radius, 50%);
        object-fit: cover;
        background: var(--effwerk-fill-input);
      }
      .item-media effwerk-thumbs {
        --effwerk-thumbs-size: var(--effwerk-table-thumb, 48px);
      }
      /* 标题和副标题、标签上下隔 10（5 时三行挤在一起太密，用户比过 5、8、10 选的）；
         副标题和标签同一行放不下、标签换到下一行时隔 5（.item-sub 自己的行距） */
      .item-head {
        display: flex;
        flex: 1;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }
      /* 标题 15、正文色（16 / 600 用户嫌太大、太粗、太深；字重见下面） */
      /* **标题缺省只占一行**（用户要的：标题折成两行时这张卡的头部比别的高，分界线高低不齐），长了省略号；
         --effwerk-table-stack-title-lines 改成 2 就是最多两行 */
      /* **标题中等粗细 500**（用户要的：iPhone 深色下标题 15 和字段的值 14 看着一样大、卡片层次不够；
         比过 16、17、16 + 500、15 + 600，选了 15 + 500：字号不变，卡片高度、标题和行尾按钮的对齐都不动；600 中文长标题偏重） */
      .item-title {
        ${y}
        --effwerk-clamp-lines: var(--effwerk-table-stack-title-lines, 1);
        font-size: 15px;
        font-weight: 500;
        line-height: 22px;
      }
      /* **有副标题（或标签）列时头部一律按两行的高度**：某一行没有副标题也留出那一行，
         每张卡的分界线在同一个高度。高 = 标题的行数 × 22 + 缝 10 + 副标题 20（上面空的 5 另算）；整张表没有副标题列时不留 */
      .item-head.has-sub {
        min-height: calc(var(--effwerk-table-stack-title-lines, 1) * 22px + 30px);
      }
      /* 小标签另起一行（列的 stackBreak，用户要的：副标题是一句说明时（站内消息的正文这类），短的那几张卡标签跟在后面、长的换到下一行，
         一张张卡高低、位置不一）：副标题占满一行、标签和附加文字一律在下一行，隔 5（同放不下换行时）；头部按三行的高度（标题 + 缝 10 + 副标题 20 + 5 + 标签 20） */
      .item-head.has-sub.tag-break {
        min-height: calc(var(--effwerk-table-stack-title-lines, 1) * 22px + 55px);
      }
      .item-sub.tag-break > .item-sub-text {
        flex-basis: 100%;
        min-height: 20px;
      }
      /* 副标题一行：副标题 + 标签（tag），放不下就换行 */
      .item-sub {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px 10px;
        min-width: 0;
        color: var(--effwerk-text-muted);
      }
      /* 副标题只占一行，放不下就省略号（用户要的：单号这类折成两行难认） */
      .item-sub-text {
        overflow: hidden;
        min-width: 0;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      /* 小标签后面的附加文字（列的 stackNote，用户要的：状态和变更时间两行塞进标签里，标签成了两行高的大块、头部被撑高）：
         标签只放一行的短值，时间这类画在标签外面、浅色、同一行；标签 + 附加文字是一组，放不下时整组换到下一行（不把时间单独甩下去） */
      .item-tag-group {
        display: inline-flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 5px 10px;
        min-width: 0;
        max-width: 100%;
      }
      .item-tag-note {
        font-size: 12px;
        line-height: 20px;
        white-space: nowrap;
      }
      .item-tag {
        max-width: 100%;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        padding: 0 8px;
        border-radius: 10px;
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text);
        font-size: 12px;
        line-height: 20px;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      /* 行尾那几颗（rowActions / ✕ / 拖动手柄 / ⋯）钉在右上角，不跟着标题的行数往下居中 */
      /* 行首手柄（reorder-handle="start"）：钉住时那一格把手柄居中；一张张卡那档摆在左上角 */
      .row > .grip-cell {
        justify-content: center;
      }
      .item-grip {
        display: flex;
        flex: none;
        align-self: flex-start;
      }
      .item-tail {
        display: flex;
        flex: none;
        align-self: flex-start;
        gap: 10px;
      }
      /* 关键数字（key）：单独一行，上下各一条细线把它和标题、字段隔开 */
      .item-key {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        margin-top: 10px;
        padding: 6px 0;
        border-top: 1px solid var(--effwerk-border);
        border-bottom: 1px solid var(--effwerk-border);
      }
      .item-key-label {
        ${y}
        min-width: 0;
        color: var(--effwerk-text-muted);
      }
      /* 关键数字 15、不加粗（标题是 500，它照旧 400）：靠单独一行、两条细线和靠右显出来，不靠放大加粗
         （22 / 600 用户嫌太大、太粗、太深） */
      .item-key-value {
        flex: none;
        font-size: 15px;
        line-height: 22px;
      }
      /* 其余的列：两列 effwerk-readout（字段名 + 灰底的值），每张卡同一个位置是同一列 */
      .item-fields {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        margin-top: 10px;
      }
      .item-key + .item-fields {
        margin-top: 10px;
      }
      /* 列上写了 stack: 'wide' 的字段独占一行：网格按顺序排，前面剩下的半格留空 */
      .item-fields > .wide {
        grid-column: 1 / -1;
      }
      /* **紧凑卡片**（stack-compact，组件库修订 466）：一张网格，列 = 拖动手柄 | 复选框 | 缩略图 | 文字 | 行尾按钮，
         行 = 标题 | 副标题 | 摘要；行尾按钮只跨前两行，摘要从文字那一列铺到最右边（按钮下面）。
         没有的那几块（手柄、复选框、缩略图、副标题）不占位：列宽 auto、缝写在各块自己的 margin 上 */
      .item-top.compact {
        display: grid;
        grid-template-columns: auto auto auto minmax(0, 1fr) auto;
        grid-template-areas:
          'grip lead media title tail'
          'grip lead media sub tail'
          'grip lead media meta meta';
        grid-template-rows: auto auto 1fr;
        align-items: start;
        /* 基础 .item-top 的 gap 15 不要：网格的缝连空列也画 */
        gap: 2px 0;
      }
      /* 同标准卡片：只有字能选中复制（缩略图、按钮不算） */
      .item-top.compact > .item-title,
      .item-top.compact > .item-sub-text,
      .item-top.compact > .item-meta {
        -webkit-user-select: text;
        user-select: text;
      }
      .item-top.compact > .item-grip {
        grid-area: grip;
        margin-right: 15px;
      }
      .item-top.compact > .stack-lead {
        grid-area: lead;
        align-self: center;
        margin-right: 15px;
      }
      .item-top.compact > .item-media {
        grid-area: media;
        align-self: center;
        margin-right: 15px;
      }
      /* 标题上面空 5：标题行 22、按钮 32，标题的中线就是按钮的中线（同标准卡片有副标题时） */
      .item-top.compact > .item-title {
        grid-area: title;
        padding-top: 5px;
      }
      .item-top.compact > .item-sub-text {
        grid-area: sub;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }
      .item-top.compact > .item-tail {
        grid-area: tail;
        margin-left: 15px;
      }
      /* 摘要：一项一个盒子、放不下按项换行，一项过长（比一整行还长）时省略号。
         「·」画在每一项自己左边 15 的空里（正中）；里面那层往左伸出 15，换到新一行的那一项（和第一项）的空连同点
         落在外面那层的左边界外、被 overflow 裁掉——所以行首、行尾都没有点（用户定） */
      .item-meta {
        grid-area: meta;
        min-width: 0;
        overflow: hidden;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }
      .item-meta-in {
        display: flex;
        flex-wrap: wrap;
        margin-left: -15px;
      }
      .item-part {
        position: relative;
        box-sizing: border-box;
        max-width: 100%;
        overflow: hidden;
        padding-left: 15px;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .item-part::before {
        content: '·';
        position: absolute;
        left: 5px;
      }
      /* 同表格的数据格：卡上的字能选中复制（单号、金额要抄出去用） */
      .item-head,
      .item-key {
        -webkit-user-select: text;
        user-select: text;
      }
    `];#k;#W;#j=0;#we=!1;#ve=-1;#w=0;#a=0;#v;#x;#R;#H=!1;#G=null;#xe;#f;get#g(){return this.#f}set#g(e){const t=this.#f;this.#f=e,$(this,"#page",t,e)}#y;get#$(){return this.#y}set#$(e){const t=this.#y;this.#y=e,$(this,"#size",t,e)}#z;#L=null;#K=!1;#U=!1;get#e(){return this.#U}set#e(e){const t=this.#U;this.#U=e,this.toggleAttribute("stacked",e),$(this,"#stacked",t,e)}get#ye(){const e=Number(this.stackBelow);return e>0?e:L}#X=1/0;#$e=-1;#Y=-1;#V=null;get#r(){return this.#V}set#r(e){const t=this.#V;this.#V=e,$(this,"#drag",t,e)}#Z=null;#M=null;#P=0;#ze=null;#D=null;#N=null;constructor(){super();for(const e of["effwerk-open","effwerk-close","effwerk-select"])this.addEventListener(e,t=>t.stopPropagation());this.#k=!1,this.#W=()=>{this.#Ge(),this.#Q({fromResize:!0}),this.#ee(),this.#B(),this.#te()},this.variant="",this.label="",this.ariaLabel="",this.blank=!1,this.emptyText="",this.clearFilters=!1,this.group=null,this.groupCollapsible=!1,this.groupLabel=null,this.pending="",this.busy=!1,this.failed="",this.stack="",this.stackBelow=L,this.stackItem=null,this.stackCompact=!1,this.#v=!1,this.#x=!1,this.editable=!1,this.pickable=!1,this.openable=!1,this.frozen=0,this.pageSize=oe,this.pageSizes=ae,this.total=null,this.page=1,this.#y=F(),this.#z=!1,this.#f=1,this.columns=[],this.rows=[],this.sort=null,this.cell=(e,t)=>t?.[e.key]??"",this.rowActions=null,this.rowMenu=null,this.selectionMode="",this.rowKey="id",this.selected=[],this.reorderable=!1,this.reorderHandle="end",this.rowLocked=null}get#i(){return this.variant==="card"}get#l(){const e=Number(this.pageSize);if(!Number.isFinite(e)||e<=0)return 0;const t=Number(this.#c?this.#z?this.#$:e:this.#$??e);return Number.isFinite(t)&&t>0?Math.floor(t):e}static rememberedPageSize(e){const t=F();return t!=null&&Array.isArray(e)&&e.includes(t)?t:null}get#c(){return this.total!=null&&Number.isFinite(Number(this.total))}get effectivePageSize(){return this.#l}get#J(){if(!this.#c)return this.#g;const e=Math.floor(Number(this.page));return Math.min(Math.max(Number.isFinite(e)?e:1,1),this.#T)}get#Se(){return[...new Set([...this.pageSizes??[],this.#l])].sort((t,r)=>t-r).map(t=>({value:t,label:String(t)}))}get#T(){const e=this.#l;if(!e)return 1;const t=this.#c?Math.max(0,Number(this.total)):this.rows.length;return Math.max(1,Math.ceil(t/e))}get#lt(){const e=this.#l;return this.#c?e?(this.#J-1)*e:0:!e||this.rows.length<=e?0:(this.#g-1)*e}#nt(e){this.#G={x:e.clientX,y:e.clientY}}#Ce(e,t,r){const i=this.#G;this.#G=null,!(i&&Math.hypot(e.clientX-i.x,e.clientY-i.y)>4)&&this.#ae("effwerk-pick",t,r)}get#ct(){const e=this.#xe,t=J();if(e&&e.rows===this.rows&&e.sort===this.sort&&e.columns===this.columns&&e.lang===t)return e.entries;const r=X(this.rows,this.sort,this.columns);return this.#xe={rows:this.rows,sort:this.sort,columns:this.columns,lang:t,entries:r},r}get#m(){const e=this.#ct,t=this.#l;if(this.#c||!t||e.length<=t)return e;const r=(this.#g-1)*t;return e.slice(r,r+t)}#dt(e){return!this.sort?.key||e.key!==this.sort.key?p:this.sort.direction==="desc"?"descending":"ascending"}#d=()=>{!this.group||this.#S||(this.#S=requestAnimationFrame(()=>{this.#S=0,this.#ht()}))};#S=0;#h=[];#p=void 0;#ht(){const e=this.renderRoot;e&&(this.#ut(e),this.#ft(e),this.#pt(e))}#ft(e){const t=[...e.querySelectorAll(".scroller .group-row:not(.in-stack)")],r=this.hasAttribute("data-dock"),i=r?[]:t.map(s=>s.getBoundingClientRect().top);t.forEach((s,a)=>{const c=!r&&a+1<t.length&&!s.classList.contains("closed")&&i[a+1]<=i[a]+.5;s.style.visibility=c?"hidden":""})}#pt(e){const t=e.querySelector(".gdock-clip");if(!t){this.#p=void 0;return}if(!this.hasAttribute("data-dock")){t.hidden=!0,this.#p=void 0;return}const r=t.parentElement.getBoundingClientRect().top,i=[...e.querySelectorAll(".scroller .group-row:not(.in-stack):not(.closed)")];let s=-1;for(let k=0;k<i.length&&i[k].getBoundingClientRect().top<r-.5;k++)s=k;if(s<0){t.hidden=!0,this.#p=void 0;return}const a=i[s],c=a.getBoundingClientRect().height,n=[...e.querySelectorAll(".scroller .group-row:not(.in-stack)")],l=n[n.indexOf(a)+1],h=e.querySelector(".scroller .tbody");let d=0;if(l&&(d=Math.min(0,l.getBoundingClientRect().top-r-c)),h&&(d=Math.min(d,h.getBoundingClientRect().bottom-r-c)),this.#p!==a.dataset.gkey||!t.firstElementChild){this.#p=a.dataset.gkey;const k=a.cloneNode(!0);k.removeAttribute("role"),k.removeAttribute("aria-expanded"),k.tabIndex=-1,k.addEventListener("click",()=>{this.busy||a.click()}),t.replaceChildren(k)}const f=e.querySelector(".scroller").getBoundingClientRect(),w=t.parentElement.getBoundingClientRect(),b=a.getBoundingClientRect(),v=a.querySelector(".group-pin")?.getBoundingClientRect(),S=Math.max(b.left,f.left),q=Math.min(b.right,f.right);t.style.left=`${f.left-w.left}px`,t.style.right="auto",t.style.width=`${f.width}px`;const x=t.firstElementChild;x.style.left=`${S-f.left}px`,x.style.width=`${Math.max(0,q-S)}px`,v&&(x.style.paddingLeft=`${v.left-S}px`),x.style.transform=d?`translateY(${d}px)`:"",t.style.height=`${c}px`,t.hidden=!1}#ut(e){const t=[...e.querySelectorAll(".group-row.in-stack")],r=this.closest("effwerk-table-card");if(!t.length){this.#F(!1);return}const i=r?.shadowRoot?.querySelector(".head");let s=null;if(i){const l=i.getBoundingClientRect(),h=getComputedStyle(i,"::after"),d=parseFloat(h.left),f=parseFloat(h.right);s={left:l.left+(Number.isFinite(d)?d:0),right:l.right-(Number.isFinite(f)?f:0)}}let a=!1;const c=!!i?.classList.contains("is-stuck");let n=-1/0;if(i){const l=parseFloat(getComputedStyle(i,"::after").bottom);n=i.getBoundingClientRect().bottom-(Number.isFinite(l)?l:0)}t.forEach((l,h)=>{const d=l.getBoundingClientRect(),f=l.classList.contains("closed"),w=c&&!f&&d.top-n<4;l.classList.toggle("stuck",w);let b=1;if(c){if(w){const v=t[h+1]?.getBoundingClientRect();v&&(b=Math.min(b,(v.top-d.top)/d.height))}d.top<n&&(b=Math.min(b,(d.bottom-n)/d.height))}b=Math.max(0,Math.min(1,b)),l.style.opacity=f&&b<1?String(b):"",l.style.setProperty("--group-fade",f?"1":String(b)),l.style.visibility=b===0?"hidden":"",w&&b>0&&(a=!0,s&&(l.style.setProperty("--gline-l",`${s.left-d.left}px`),l.style.setProperty("--gline-r",`${d.right-s.right}px`)))}),this.#F(a)}#F(e){const t=e?this.closest("effwerk-table-card"):this.#u;if(!e){this.#u?.removeAttribute("data-grouped"),this.#u=null;return}this.#u&&this.#u!==t&&this.#u.removeAttribute("data-grouped"),t?.setAttribute("data-grouped",""),this.#u=t}#u=null;#Ee(){if(!this.#h.length){this.#h=[window];for(let e=this.parentNode??this.getRootNode().host;e;e=e.parentNode??e.host)e instanceof Element&&this.#h.push(e),e instanceof Element&&e.shadowRoot&&this.#h.push(e.shadowRoot);for(const e of this.#h)e.addEventListener("scroll",this.#d,{passive:!0,capture:!0});window.addEventListener("resize",this.#d,{passive:!0})}}#Ae(){for(const e of this.#h)e.removeEventListener("scroll",this.#d,{capture:!0});this.#h.length&&window.removeEventListener("resize",this.#d),this.#h=[],cancelAnimationFrame(this.#S),this.#S=0}connectedCallback(){super.connectedCallback(),this.group&&(this.#Ee(),this.#d());const e=this.renderRoot;e&&!e.adoptedStyleSheets.includes(E)&&(e.adoptedStyleSheets=[...e.adoptedStyleSheets,E]),Q(this),G(),this.#R=new ResizeObserver(this.#W),this.#R.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.#Ae(),this.#F(!1),ee(this),this.#R?.disconnect(),this.#R=null,cancelAnimationFrame(this.#w),this.#w=0,cancelAnimationFrame(this.#a),this.#a=0,this.#ge(),this.#Z?.()}#Q({fromResize:e=!1}={}){const t=this.renderRoot?.querySelector(".scroller");if(this.#e){t?.toggleAttribute("off",!0);const l=this.#Re(),h=this.#Y>0&&l>0?this.#$e+(l-this.#Y):this.clientWidth;if(this.#i&&(this.stack==="on"||this.stack==="auto"&&h<this.#ye&&h<this.#X-.5))return;this.#Le(e,!1);return}const r=t?.querySelector(".table"),i=t?.viewport;if(!t||!r||!i)return;const s=r.style.width;r.style.width=this.#i?"min-content":"max-content";const a=r.offsetWidth;r.style.width=s;let c;if(this.#i)c=this.clientWidth;else{const l=getComputedStyle(i);c=i.clientWidth-parseFloat(l.paddingLeft)-parseFloat(l.paddingRight)}const n=a>c+.5;if(this.#i&&(this.stack==="on"||this.stack==="auto"&&n&&c<this.#ye)){this.#X=a,this.#$e=c,this.#Y=this.#Re(),this.#k=!1,t.classList.remove("is-scrollable"),this.#Le(e,!0);return}if(t.toggleAttribute("off",!n),cancelAnimationFrame(this.#a),this.#a=0,n!==this.#k){if(e){this.#a=requestAnimationFrame(()=>{this.#a=0,this.#Q(),this.#ee(),this.#B(),this.#te()});return}this.#k=n,t.classList.toggle("is-scrollable",n)}}#Re(){for(let e=this.parentElement;e;e=e.parentElement)if(e.clientWidth>0)return e.clientWidth;return 0}#Le(e,t){if(cancelAnimationFrame(this.#a),this.#a=0,!e){this.#e=t;return}this.#a=requestAnimationFrame(()=>{this.#a=0,this.#e=t})}#B(){const e=this.renderRoot?.querySelector(".scroller"),t=e?.querySelector(".table"),r=t?.querySelector(".row");if(!t||!e||!r)return;const i=this.#Ue;e.classList.toggle("has-frozen",i>0);for(const h of[...t.style].filter(d=>d.startsWith("--frozen-")))t.style.removeProperty(h);const s=getComputedStyle(r).gridTemplateColumns.split(" ").map(h=>Number.parseFloat(h)),a=e.viewport;if(!a){if(this.#H)return;this.#H=!0,Promise.resolve(e.updateComplete).then(()=>{this.#H=!1,this.#B()});return}const c=Number.parseFloat(getComputedStyle(a).paddingLeft),n=Number.parseFloat(getComputedStyle(r).paddingLeft);let l=n;if(i){t.style.setProperty("--frozen-lip",`${n}px`);for(let h=0;h<i;h+=1){const d=h===0?-c:l-m;t.style.setProperty(`--frozen-${h}`,`${d}px`),l+=(s[h]||0)+m}}}#ee(){const e=this.renderRoot?.querySelector(".scroller .table");if(!e)return;let t=0,r=0,i=0;const s=[],a=z(e);for(const n of e.querySelectorAll(".tbody .row > .cell-tail")){r+=1;const l=[...n.children];if(!l.length)continue;i+=1,l.forEach(d=>d.getBoundingClientRect().width===0&&d.updateComplete&&s.push(d));const h=(l.at(-1).getBoundingClientRect().right-l[0].getBoundingClientRect().left)/a;t=Math.max(t,h)}if(s.length&&this.#ve!==this.#j&&(this.#ve=this.#j,Promise.all(s.map(n=>n.updateComplete)).then(()=>{this.isConnected&&(cancelAnimationFrame(this.#w),this.#w=requestAnimationFrame(()=>{this.#w=0,this.isConnected&&this.#W()}))}).catch(()=>{})),!r||i&&!t){e.style.removeProperty("--tail-w");return}const c=`${Math.ceil(t)}px`;e.style.getPropertyValue("--tail-w")!==c&&e.style.setProperty("--tail-w",c)}#bt(e){e.currentTarget.classList.toggle("is-scrolled",e.detail.left>.5),this.#re(),this.#d()}#te(){const e=this.#i&&this.#k;this.group&&e!==this.hasAttribute("data-dock")&&this.#d(),this.toggleAttribute("data-dock",e);const t=this.renderRoot?.querySelector(".dock-clip"),r=this.renderRoot?.querySelector(".scroller"),i=r?.querySelector(".table"),s=i?.querySelector(".thead"),a=t?.querySelector(".table"),c=t?.querySelector(".thead");if(!e||!t||!s||!c)return;c.style.gridTemplateColumns=getComputedStyle(s).gridTemplateColumns,a.style.width=`${i.getBoundingClientRect().width/z(i)}px`;for(const l of[...a.style].filter(h=>h.startsWith("--frozen-")))a.style.removeProperty(l);for(const l of[...i.style].filter(h=>h.startsWith("--frozen-")))a.style.setProperty(l,i.style.getPropertyValue(l));t.classList.toggle("has-frozen",r.classList.contains("has-frozen"));const n=r.viewport;n&&a.style.setProperty("--effwerk-table-dock-range",`${Math.max(0,n.scrollWidth-n.clientWidth)}px`),this.#re()}#re(){const e=this.renderRoot?.querySelector(".scroller"),t=this.renderRoot?.querySelector(".dock-clip");!e||!t||(t.scrollLeft=ie?0:e.viewport?.scrollLeft??0,t.classList.toggle("is-scrolled",e.classList.contains("is-scrolled")))}#gt(){const e=this.renderRoot?.querySelector(".scroller")?.viewport;e&&(e.scrollLeft=0,this.#re())}#Me(e){const t=e.target.name==="action",r=e.target.assignedNodes({flatten:!0}).some(i=>i.nodeType!==Node.TEXT_NODE||i.textContent.trim()!=="");(t?this.#x:this.#v)!==r&&(t?this.#x=r:this.#v=r,this.requestUpdate(),this.#Pe())}#Pe(){this.toggleAttribute("data-head",!!this.label||this.#v),this.toggleAttribute("data-action",this.#x)}willUpdate(e){(e.has("busy")||e.has("failed"))&&this.#ge(),e.has("columns")&&this.#e&&(this.#X=1/0),e.has("pageSize")&&this.hasUpdated&&(this.#y=null,this.#z=!1);const t=e.has("rows")&&!e.has("sort")&&this.#mt();this.#D=e.has("rows")?null:this.#D,(e.has("rows")||e.has("sort"))&&!t&&(this.#f=1),this.#f>this.#T&&(this.#f=this.#T),(e.has("page")||e.has("rows"))&&(this.#K=e.has("page")&&this.#L!=null&&Number(this.page)===this.#L,this.#L=null),["rows","rowActions","rowMenu","columns","sort","pageSize","page","total","#page","#size","reorderable"].some(i=>e.has(i))&&(this.#j+=1)}updated(e){if(e.has("label")&&this.#Pe(),this.#p=void 0,this.group?(this.isConnected&&this.#Ee(),this.#d()):e.has("group")&&(this.#Ae(),this.#F(!1)),this.stack==="on"&&this.#e&&(this.rows.length>0||this.busy)){const t=String(this.#Xe||1);this.getAttribute("stack-fit")!==t&&this.setAttribute("stack-fit",t)}else this.removeAttribute("stack-fit");if(this.#Ge(),this.#ee(),this.#Q(),this.#B(),this.#te(),e.has("columns")&&e.get("columns")&&this.#gt(),(e.has("#page")||this.#K)&&this.scrollIntoView({block:"start",inline:"nearest"}),this.#K=!1,this.#N!=null&&e.has("rows")){const t=this.rows.findIndex(r=>this.#t(r)===this.#N);this.#N=null,this.renderRoot.querySelector(`.tbody > [data-index="${t}"] .cell-drag effwerk-icon-button`)?.focus()}}get#s(){return!!this.reorderable&&!this.sort?.key&&!this.group}#ie(e){return typeof this.rowLocked=="function"&&!!this.rowLocked(e)}#mt(){const e=this.#D;return!e||e.length!==this.rows.length?!1:this.rows.every((t,r)=>this.#t(t)===e[r])}#De(e,t,r,i){const s=t.map(a=>this.#t(a));this.#D=s,this.dispatchEvent(new CustomEvent("effwerk-reorder",{detail:{keys:s,rows:t,key:this.#t(e),row:e,from:r,to:i},bubbles:!0,composed:!0}))}#Ne(e){return this.rows.every((t,r)=>!this.#ie(t)||e[r]===t)}#kt(e,t){const r=this.rows,i=r.indexOf(e);if(i<0||t<0||t>=r.length||t===i)return!1;const s=r.slice();return s.splice(i,1),s.splice(t,0,e),this.#Ne(s)?(this.#De(e,s,i,t),!0):!1}#se(e){return this.rows.find(t=>this.#t(t)===e)}#Te(e,t){const r=this.#se(e);if(!r)return null;const i=this.rows.indexOf(r),s=this.#m.filter(l=>l.row!==r),a=this.rows.filter(l=>l!==r);if(!s.length)return{next:this.rows,from:i,to:i};const c=t<s.length?a.indexOf(s[t].row):a.indexOf(s[s.length-1].row)+1,n=a.slice();return n.splice(c,0,r),this.#Ne(n)?{next:n,from:i,to:c}:null}#wt(e,t){const r=this.#m.filter(i=>this.#t(i.row)!==e).length;for(let i=0;i<=r;i+=1)for(const s of i?[t-i,t+i]:[t])if(s>=0&&s<=r&&this.#Te(e,s))return s;return-1}#vt(e,t){if(!this.#s||e.button>0||this.#ie(t)||this.#r||!e.composedPath().some(s=>s.classList?.contains("cell-drag")))return;const r=e.currentTarget.getBoundingClientRect(),i=this.renderRoot.querySelector(".scroller")?.getBoundingClientRect()??r;this.#M={key:this.#t(t),x:e.clientX,y:e.clientY,dy:e.clientY-r.top,left:r.left,width:r.width,height:r.height,clipLeft:Math.max(r.left,i.left),clipRight:Math.min(r.right,i.right)},e.preventDefault(),window.addEventListener("pointermove",this.#Be),window.addEventListener("pointerup",this.#qe),window.addEventListener("pointercancel",this.#q),this.#Z=this.#q,this.#xt(e.clientX,e.clientY)}#xt(e,t){const r=this.#M;this.#M=null,this.#ze=ce(this);const i=this.#m.filter(a=>this.#t(a.row)!==r.key),s=this.#m.findIndex(a=>this.#t(a.row)===r.key);this.#Fe(!0),this.#r={...r,x:e,y:t,at:s<0?-1:Math.min(s,i.length)},this.#P=requestAnimationFrame(this.#Oe)}#Fe(e){const t=this.renderRoot?.querySelector(".scroller .table");t&&(e&&!this.#e?t.style.minWidth=`${t.getBoundingClientRect().width/z(t)}px`:t.style.removeProperty("min-width"))}#Be=e=>{this.#r&&(e.preventDefault(),this.#Ie(e.clientX,e.clientY))};#qe=()=>{const e=this.#r;if(this.#q(),!e||e.at<0)return;const t=this.#Te(e.key,e.at);t&&t.to!==t.from&&this.#De(this.#se(e.key),t.next,t.from,t.to)};#q=()=>{window.removeEventListener("pointermove",this.#Be),window.removeEventListener("pointerup",this.#qe),window.removeEventListener("pointercancel",this.#q),cancelAnimationFrame(this.#P),this.#P=0,this.#M=null,this.#Z=null,this.#r&&this.#Fe(!1),this.#r=null};#Ie(e,t){const r=this.#r,i=this.renderRoot.querySelector(this.#e?".stack > .tbody":".table > .tbody");if(!i)return;const s=i.getBoundingClientRect(),a=e<s.left||e>s.right||t<s.top-r.height||t>s.bottom+r.height;let c=-1;if(!a){c=0;for(const n of i.querySelectorAll(":scope > [data-key]")){if(n.dataset.key===String(r.key))continue;const l=n.getBoundingClientRect();(this.#e?l.bottom<t||l.top<=t&&l.left+l.width/2<e:l.top+l.height/2<t)&&(c+=1)}c=this.#wt(r.key,c)}this.#r={...r,x:e,y:t,at:c}}#Oe=()=>{const e=this.#r;if(!e)return;const t=this.#ze,r=t===document.scrollingElement?{top:0,bottom:window.innerHeight}:t.getBoundingClientRect(),i=40,s=r.top+i-e.y,a=e.y-(r.bottom-i),c=s>0?-Math.min(s,i)/4:a>0?Math.min(a,i)/4:0;if(c){const n=t.scrollTop;t.scrollTop=n+c,t.scrollTop!==n&&this.#Ie(e.x,e.y)}this.#P=requestAnimationFrame(this.#Oe)};#oe(e){return this.#r!=null&&this.#r.key===this.#t(e)}#b=new Set;#_e(e,t,r){if(!this.group)return e.map(r);const i=new Map;for(const c of e){if(c.placeholder)continue;const n=this.group(c.row).key;i.set(n,(i.get(n)??0)+1)}const s=[];let a=le;for(const c of e){if(c.placeholder){s.push(r(c));continue}const n=this.group(c.row);n.key!==a&&(a=n.key,s.push(this.#yt(n,n.count??i.get(n.key),t))),!(this.groupCollapsible&&this.#b.has(n.key))&&s.push(r(c))}return s}#yt(e,t,r){const i=this.groupCollapsible&&this.#b.has(e.key),s=o`<span class="group-pin"
      >${this.groupCollapsible?o`<effwerk-icon class="group-chev" name="expand_circle_down" aria-hidden="true"></effwerk-icon>`:""}<span
        class="group-label"
        >${this.groupLabel?this.groupLabel(e,{count:t,closed:i,stacked:r}):e.label}</span
      ><span class="group-count">${t}</span></span
    >`,a="group-row"+(r?" in-stack":"")+(i?" closed":"");return this.groupCollapsible?o`<button
      type="button"
      class=${a}
      data-gkey=${e.key}
      aria-expanded=${i?"false":"true"}
      @click=${()=>this.#$t(e.key)}
    >
      ${s}
    </button>`:o`<div class=${a} data-gkey=${e.key} role=${r?"presentation":"row"}>${s}</div>`}#$t(e){this.#b.has(e)?this.#b.delete(e):this.#b.add(e),this.#p=void 0,this.requestUpdate()}#We(e){const t=this.#r;if(!t||t.at<0)return e;const r=e.filter(i=>this.#t(i.row)!==t.key);return r.length===e.length?e:(r.splice(t.at,0,{placeholder:!0}),r)}#je(){return o`<div class="drag-placeholder" aria-hidden="true" style="height: ${this.#r.height}px"></div>`}#zt(){const e=this.#r,t=e&&this.#se(e.key);if(!t)return"";const r=this.rows.indexOf(t),i=Math.max(0,e.clipRight-e.clipLeft),s=this.#e?o`<div class="stack"><div class="item drag-preview">${this.#it(t,r)}</div></div>`:o`<div class="table" style="min-width: 0; width: ${e.width}px; margin-left: ${e.left-e.clipLeft}px">
          <div class="tbody"><div class="row drag-preview" style=${this.#Ke}>${this.#st(t,r)}</div></div>
        </div>`;return o`<div
      class="drag-layer"
      aria-hidden="true"
      inert
      style="top: ${e.y-e.dy}px; left: ${this.#e?e.left:e.clipLeft}px; width: ${this.#e?e.width:i}px"
    >
      ${s}
    </div>`}#St(e,t){if(e.key!=="ArrowUp"&&e.key!=="ArrowDown")return;e.preventDefault();const r=this.rows.indexOf(t)+(e.key==="ArrowUp"?-1:1);if(!this.#kt(t,r))return;this.#N=this.#t(t);const i=this.renderRoot.querySelector(".announce");i&&(i.textContent=u("Moved to position @{n} of @{total}",{n:r+1,total:this.rows.length}))}#C(e,t=this.#ne,r=!1){const i=r?"cell-drag":"cell-action cell-drag";return r&&(t=p),this.#ie(e)?o`<span class=${i} role=${t}></span>`:o`<span class=${i} role=${t}>
      <effwerk-icon-button
        icon="drag_handle"
        tone="plain"
        label=${u("Drag to reorder")}
        ?pressed=${this.#oe(e)}
        @keydown=${s=>this.#St(s,e)}
        @click=${s=>s.stopPropagation()}
      ></effwerk-icon-button>
    </span>`}#He(e,t=this.#ne){return this.#_?o`<span class="frozen grip-cell" role=${t} style="left:var(--frozen-${this.#n})"
      >${e?this.#C(e,p):""}</span
    >`:e?this.#C(e):o`<span role=${t}></span>`}#ae(e,t,r){this.dispatchEvent(new CustomEvent(e,{detail:{index:t,row:r},bubbles:!0,composed:!0}))}#Ct(e,t){const r=String(e.width??"1fr"),i=r.endsWith("fr"),s=this.#et(t)?M-m:0;if(!i){const l=(this.#i?m:0)-s;return l?`calc(${r} ${l>0?"-":"+"} ${Math.abs(l)}px)`:r}const a=this.#i?100-m:56,c=e.min==null?"":`, ${this.#i?`calc(${e.min} - ${m}px)`:e.min}`,n=`max(${a}px${c}, var(--head-min-${t}, 0px))`;return`minmax(${s?`calc(${n} + ${s}px)`:n}, ${r})`}#Ge(){const e=this.renderRoot?.querySelector(".scroller .table"),t=e?.querySelector(":scope > .thead");if(!t)return;const r=[...t.children].slice(this.#ce,this.#ce+this.columns.length),i=document.createRange(),s=z(e);r.forEach((a,c)=>{const n=`--head-min-${c}`;if(!String(this.columns[c]?.width??"1fr").endsWith("fr")){e.style.removeProperty(n);return}const l=a.classList.contains("frozen")?a.firstElementChild:a;i.selectNodeContents(l);const h=`${Math.ceil(i.getBoundingClientRect().width/s)}px`;e.style.getPropertyValue(n)!==h&&e.style.setProperty(n,h)})}get#Ke(){const e=`${this.#n?`${se}px `:""}${this.#o?"32px ":""}`,t=(this.editable?1:0)+(this.#s&&!this.#o?1:0)+(this.#le||this.rowMenu?1:0),r=this.#E()?` var(--tail-w, ${Math.max(0,t*42-10)}px)`:"",i=this.columns.map((s,a)=>this.#Ct(s,a)).join(" ");return`grid-template-columns:${e}${i}${r}`}#E(){return this.#le||this.rowMenu||this.editable||this.rowActions||this.#s&&!this.#o?1:0}get#le(){return this.openable&&this.rowMenu&&!this.#we&&(this.#we=!0,console.warn("effwerk-table: openable and rowMenu are mutually exclusive; the ⋯ button is not drawn.")),this.openable&&!this.rowMenu}get#ne(){return this.#e?p:"cell"}get#n(){return this.selectionMode==="check"||this.selectionMode==="remove"?1:0}get#o(){return this.#s&&this.reorderHandle==="start"?1:0}get#ce(){return this.#n+this.#o}get#Ue(){return this.#n+(this.#_?this.#o:0)+this.#_}#de={list:null,set:new Set};get#A(){const e=this.selected??[];return this.#de.list!==e&&(this.#de={list:e,set:new Set(e)}),this.#de.set}#t(e){return Y(e,this.rowKey)}#I(e,t,r){const i=e.map(s=>this.#t(s)).filter(s=>s!=null);i.length&&(this.selected=V(this.selected,i,t),this.dispatchEvent(new CustomEvent("effwerk-selection-change",{detail:{selected:this.selected,keys:i,rows:e,checked:t,anchor:r},bubbles:!0,composed:!0})))}get#he(){const e=this.#m;return!this.group||!this.groupCollapsible||!this.#b.size?e:e.filter(t=>!this.#b.has(this.group(t.row).key))}get#Xe(){const e=this.#he;if(!this.group)return e.length;const t=new Map;for(const r of e){const i=this.group(r.row).key;t.set(i,(t.get(i)??0)+1)}return Math.max(0,...t.values())}#Ye(){const e=this.#he.map(r=>r.row),t=A(e.map(r=>this.#t(r)),this.#A);this.#I(e,Z(t))}#O(e,t,r){if(this.#e)return o`<span
        class="stack-lead"
        @click=${s=>{s.stopPropagation(),r?.()}}
        >${t}</span
      >`;const i=this.#Ue===1?" frozen-end":"";return o`<span
      role=${e}
      class=${"frozen select-cell"+i}
      style="left:var(--frozen-0)"
      @click=${s=>{s.stopPropagation(),r?.()}}
      ><span>${t}</span></span
    >`}#Ve(){if(this.selectionMode==="remove"){const r=this.rows??[],i=s=>this.dispatchEvent(new CustomEvent("effwerk-selection-clear",{detail:{rows:r,anchor:s},bubbles:!0,composed:!0}));return this.#O("columnheader",o`<effwerk-icon-button
            icon="close"
            tone="plain"
            size="24"
            icon-size="14"
            label=${u("Remove all")}
            ?disabled=${!r.length}
            @click=${s=>{s.stopPropagation(),i(s.currentTarget)}}
          ></effwerk-icon-button
          >${this.#e?o`<span class="stack-lead-text">${u("Remove all")}</span>`:p}`,this.#e?()=>r.length&&i(this.renderRoot.querySelector(".stack-bar effwerk-icon-button")):void 0)}const e=this.#he.map(r=>this.#t(r.row)),t=A(e,this.#A);return this.#O("columnheader",o`<effwerk-checkbox
        aria-label=${t==="all"?u("Deselect this page"):u("Select this whole page")}
        label=${this.#e?u("Select this whole page"):p}
        .checked=${C(t==="all")}
        .indeterminate=${C(t==="some")}
        ?disabled=${!e.length}
        @effwerk-change=${r=>{r.stopPropagation(),this.#Ye()}}
      ></effwerk-checkbox>`,()=>e.length&&this.#Ye())}#fe(e){if(this.selectionMode==="remove")return this.#O("cell",o`<effwerk-icon-button
          icon="close"
          tone="plain"
          size="24"
          icon-size="14"
          label=${u("Remove")}
          @click=${r=>{r.stopPropagation(),this.#I([e],!1,r.currentTarget)}}
        ></effwerk-icon-button>`);const t=this.#A.has(this.#t(e));return this.#O("cell",o`<effwerk-checkbox
        aria-label=${u("Select this row")}
        .checked=${C(t)}
        @effwerk-change=${r=>{r.stopPropagation(),this.#I([e],r.detail.checked)}}
      ></effwerk-checkbox>`,()=>this.#I([e],!t))}get#_(){const e=Math.floor(Number(this.frozen));return!Number.isFinite(e)||e<=0?0:Math.min(e,this.columns.length)}#Ze(e){return o`
      <div class="row thead" role="row" style=${e}>
        ${this.#n?this.#Ve():""}
        ${this.#o?this.#He(null,"columnheader"):""}
        ${this.columns.map((t,r)=>this.#Je(r,t.label,"columnheader",this.#dt(t)))}
        ${Array.from({length:this.#E()},()=>o`<span role="columnheader"></span>`)}
      </div>
    `}#Je(e,t,r="cell",i=p){const s=this.#_,a=this.#Qe(e),c=e+this.#ce;if(e>=s)return o`<span role=${r} aria-sort=${i} class=${a||p}>${t}</span>`;const n=e===s-1;return o`<span
      role=${r}
      aria-sort=${i}
      class=${(n?"frozen frozen-end":"frozen")+(a?" "+a:"")}
      style="left:var(--frozen-${c})"
      ><span>${t}</span></span
    >`}#Et(e,t){const r=this.rowMenu(e,t)??[];return o`
      <span class="cell-menu">
        ${r.length?o`
              <effwerk-menu
                .items=${r}
                @click=${i=>i.stopPropagation()}
                @effwerk-select=${i=>{i.stopPropagation(),this.dispatchEvent(new CustomEvent("effwerk-row-menu",{detail:{value:i.detail.value,index:t,row:e},bubbles:!0,composed:!0}))}}
              >
                <!-- 和 openable 的 ⋯ 一样：默认 tone、32 见方、图标 20 -->
                <effwerk-icon-button slot="anchor" icon="more_vert" label=${u("More")}></effwerk-icon-button>
              </effwerk-menu>
            `:""}
      </span>
    `}#pe(e,t){if(!this.#E())return"";const r=o`
      ${this.rowActions?this.rowActions(e,t):""}
      ${this.editable?o`<effwerk-icon-button
            icon="close"
            label=${u("Delete row")}
            @click=${i=>{i.stopPropagation(),this.#ae("effwerk-remove",t,e)}}
          ></effwerk-icon-button>`:""}
      ${this.#s&&!this.#o?this.#C(e,p,!0):""}
      ${this.#le?o`<effwerk-icon-button
            icon="more_horiz"
            label=${u("Open")}
            @click=${i=>{i.stopPropagation(),this.#ae("effwerk-pick",t,e)}}
          ></effwerk-icon-button>`:""}
      ${this.rowMenu?this.#Et(e,t):""}
    `;return this.#e?r:o`<span class="cell-action cell-tail" role=${this.#ne}>${r}</span>`}#Qe(e){const t=this.columns[e]?.align,r=t==="center"||t==="end"?`align-${t}`:"";return this.#et(e)?r?r+" after-end":"after-end":r}#et(e){if(e===0||this.columns[e-1]?.align!=="end")return!1;const t=this.columns[e]?.align;return t!=="end"&&t!=="center"}#ue=!1;#be=0;#ge(){clearTimeout(this.#be),this.#be=0,this.#ue=!1}get#tt(){return!!this.failed&&!this.busy&&this.rows.length>0}#me(){return o`<button type="button" class="retry" @click=${()=>{this.busy||this.#ue||(this.#ue=!0,this.#be=setTimeout(()=>this.#ge(),1e3),this.dispatchEvent(new CustomEvent("effwerk-retry",{bubbles:!0,composed:!0})))}}>${u("Retry")}</button>`}#At(e){const t=Math.min(this.pageSize||D,D);return o`${Array.from({length:t},(r,i)=>o`<div class="row skel" aria-hidden="true" style=${e}>
        ${this.#n?o`<span></span>`:""}
        ${this.#o?o`<span></span>`:""}
        ${this.columns.map((s,a)=>o`<span class=${this.#Qe(a)||p}><i class="bone" style=${"width: "+(s.label?N[(i+a)%N.length]:70)+"%"}></i></span>`)}
        ${this.#E()>0?o`<span></span>`:""}
      </div>`)}`}#Rt(){return o`<div class="stack" aria-hidden="true" style="--stack-n: 1">
      ${[0,1,2].map(()=>o`<div class="item skel">
          <i class="bone" style="width: 45%"></i><i class="bone" style="width: 70%"></i><i class="bone" style="width: 30%"></i>
        </div>`)}
    </div>`}render(){const e=this.#Ke,t=this.busy&&this.rows.length===0,r=(!this.blank||t)&&(this.rows.length>0||t||this.#i&&!!this.pending),i=this.rows.length===0&&!this.pending&&!t,s=this.#m,a=this.#T;return o`
      <div class="head" ?hidden=${!this.label&&!this.#v}>
        <span class="title">
          <slot name="title" @slotchange=${this.#Me}
            ><span>${this.label}</span></slot
          >
        </span>
      </div>

      <div class="box ${this.rows.length&&(this.busy||this.failed)?"dim":""}">
      <div class="actions" ?hidden=${!this.#x}>
        <slot name="action" @slotchange=${this.#Me}></slot>
      </div>
      <!-- 横滚那一档钉在页面上的那份表头，见样式里「dock」那段。**必须排在滚动区前面**：
           sticky 是从它在流里的位置起算的，摆在后面就成了「滚到表底才钉」。
           里面是表头的第二份，语义归滚动区里那份，所以整块 aria-hidden -->
      ${this.#i&&r&&!this.#e?o`
            <div class="dock" aria-hidden="true">
              <div class="dock-clip">
                <div class="table">${this.#Ze(e)}</div>
              </div>
            </div>
          `:""}
      <!-- 横滚那一档钉住的组标题（分组时），同上面的 dock：滚动区里那份钉不住，外面另画一份，内容由 #syncGroupDock 克隆 -->
      ${this.#i&&r&&!this.#e&&this.group?o`<div class="gdock" aria-hidden="true"><div class="gdock-clip" hidden></div></div>`:""}
      <!-- off 是命令式打的（见 #syncScrollable）：装得下时它不当滚动容器，
           一点都不裁 —— 行尾按钮的提示气泡、聚焦圈都要探得出去 -->
      <effwerk-scroll
        class="scroller"
        axis="x"
        @effwerk-scroll=${this.#bt}
      >
        ${this.#e?t?this.#Rt():this.#Lt(s):o`<div class="table" role="table" aria-label=${this.label||this.ariaLabel||p}>
          ${r?this.#Ze(e):""}
          <div class="tbody" role="rowgroup" ?inert=${this.busy}>
            <!-- 重新加载的进度条（0 高，不推动行）；加载失败的那一行（有旧行时才在这里，没有行时代替空态） -->
            ${r&&!t?o`<effwerk-progress ?active=${this.busy}></effwerk-progress>`:""}
            ${t?this.#At(e):""}
            ${this.#tt?o`<div class="row failed-row" role="row" style=${e}>
                  <span class="failed" role="alert">${this.failed}${this.#me()}</span>
                </div>`:""}
            <!-- 状态行（后台有事在做）：一格跨满整行 -->
            ${this.pending?o`
                  <div class="row" role="row" style=${e}>
                    <span class="pending" role="cell">${this.pending}</span>
                  </div>
                `:""}
            ${this.#_e(this.#We(s),!1,c=>{if(c.placeholder)return this.#je();const{row:n,index:l}=c;return o`
                <div
                  class="row ${this.pickable?"pick":""} ${this.selectionMode==="check"&&this.#A.has(this.#t(n))?"is-selected":""} ${this.#oe(n)?"is-dragging":""}"
                  role="row"
                  style=${e}
                  data-key=${this.#s?String(this.#t(n)):p}
                  data-index=${this.#s?l:p}
                  @pointerdown=${this.pickable||this.#s?h=>this.#ot(h,n):null}
                  @click=${this.pickable?h=>this.#Ce(h,l,n):null}
                >
                  ${this.#st(n,l)}
                </div>
              `})}
          </div>
        </div>`}
      </effwerk-scroll>
      <!-- 空态放在滚动区**外面**：表比框宽时（明细行有 19 列）它会跟着表居中到可视区外，
           看着就是一行空白（「还没有明细行」跑到 700 多像素外） -->
      ${i?this.failed&&!this.busy?o`<div class="empty failed" role="alert">${this.failed}${this.#me()}</div>`:o`<div class="empty">
              ${this.emptyText||u("None")}
              ${this.clearFilters&&!this.blank?o`<div class="empty-action">
                    <effwerk-button
                      @click=${()=>this.dispatchEvent(new CustomEvent("effwerk-clear-filters",{bubbles:!0,composed:!0}))}
                      >${u("Clear filters")}</effwerk-button
                    >
                  </div>`:""}
            </div>`:""}
      ${t?o`<span class="announce" role="status">${this.emptyText||u("Loading…")}</span>`:""}
      ${this.#Tt(a)?this.#Ft(a):""}
      ${this.reorderable?o`<span class="announce" aria-live="polite"></span>`:""}
      ${this.#r?this.#zt():""}
      </div>
    `}get#rt(){const e=this.columns??[],t=d=>e.findIndex(f=>f.stack===d),r=d=>e[d].stack==null;let i=t("media");i<0&&(i=e.findIndex((d,f)=>r(f)&&!d.label));let s=t("title");s<0&&(s=e.findIndex((d,f)=>r(f)&&f!==i));const a=t("sub"),c=t("tag"),n=t("key"),l=new Set([i,s,a,c,n]),h=e.map((d,f)=>f).filter(d=>!l.has(d)&&(r(d)||e[d].stack==="wide"));return{media:i,title:s,sub:a,tag:c,key:n,fields:h}}#Lt(e){return o`
      <div
        class="stack"
        role="list"
        aria-label=${this.label||this.ariaLabel||p}
        style=${e.length>0?"--stack-n: "+(this.#Xe||1):p}
      >
        <!-- 多选时最上面那条「选择本页全部」，同表头那个三态复选框（只看这一页） -->
        ${this.#n&&this.rows.length>0?o`<div class="stack-bar">${this.#Ve()}</div>`:""}
        <div class="tbody" ?inert=${this.busy}>
          ${this.rows.length?o`<effwerk-progress ?active=${this.busy}></effwerk-progress>`:""}
          ${this.#tt?o`<div class="stack-failed" role="alert">${this.failed}${this.#me()}</div>`:""}
          ${this.pending?o`<div class="stack-pending">${this.pending}</div>`:""}
          ${this.#_e(this.#We(e),!0,t=>{if(t.placeholder)return this.#je();const{row:r,index:i}=t;return o`
              <div
                class="item ${this.pickable?"pick":""} ${this.selectionMode==="check"&&this.#A.has(this.#t(r))?"is-selected":""} ${this.#oe(r)?"is-dragging":""}"
                role="listitem"
                data-key=${this.#s?String(this.#t(r)):p}
                data-index=${this.#s?i:p}
                @pointerdown=${this.pickable||this.#s?s=>this.#ot(s,r):null}
                @click=${this.pickable?s=>this.#Ce(s,i,r):null}
              >
                ${this.#it(r,i)}
              </div>
            `})}
        </div>
      </div>
    `}#it(e,t){const r=this.#rt,i=(d,f)=>f<0?null:R(this.columns[f].type,this.cell(this.columns[f],d,re)),s=d=>d!=null&&d!==""&&d!==p,a=this.#E()>0,c=i(e,r.key),n=this.#Dt,l=n?this.columns[r.title].subText(e):i(e,r.sub),h=r.sub>=0||r.tag>=0||n;return this.stackCompact&&!this.stackItem?this.#Pt(e,t,r,i,s,l,a):o`
      <div class="item-top ${!this.stackItem&&(r.key>=0||r.fields.length)?"has-body":""} ${!this.stackItem&&h?"has-sub":""}">
        ${this.#o?o`<span class="item-grip">${this.#C(e)}</span>`:""}
        ${this.#n?this.#fe(e):""}
        ${this.stackItem?o`<div class="item-own">${this.stackItem(e,t)}</div>`:this.#Nt(r,i(e,r.media),i(e,r.title),l,i(e,r.tag),r.tag>=0?this.columns[r.tag].stackNote?.(e):null,h,r.tag>=0&&this.columns[r.tag].stackBreak===!0)}
        ${a?o`<span class="item-tail">${this.#pe(e,t)}</span>`:""}
      </div>
      ${!this.stackItem&&r.key>=0?o`<div class="item-key">
            <span class="item-key-label">${this.columns[r.key].label}</span>
            <span class="item-key-value">${s(c)?c:te}</span>
          </div>`:""}
      ${!this.stackItem&&r.fields.length?o`<div class="item-fields">
            ${r.fields.map(d=>{const f=i(e,d);return o`<effwerk-readout
                class=${this.columns[d].stack==="wide"?"wide":p}
                label=${this.columns[d].label||p}
                .value=${s(f)?f:""}
              ></effwerk-readout>`})}
          </div>`:""}
    `}#st(e,t){return o`
      ${this.#n?this.#fe(e):""}
      ${this.#o?this.#He(e):""}
      ${this.columns.map((r,i)=>this.#Je(i,this.#Mt(r,e,R(r.type,this.cell(r,e)))))}
      ${this.#pe(e,t)}
    `}#Mt(e,t,r){const i=e.subText?.(t);return i==null||i===""||i===p?r:o`<span class="cell-two"><span class="cell-main">${r}</span><span class="cell-sub">${i}</span></span>`}#Pt(e,t,r,i,s,a,c){const n=i(e,r.title),l=i(e,r.media),h=[r.tag,...r.fields,r.key].filter(d=>d>=0).map(d=>({column:this.columns[d],v:i(e,d)})).filter(d=>s(d.v));return o`
      <div class="item-top compact">
        ${this.#o?o`<span class="item-grip">${this.#C(e)}</span>`:""}
        ${this.#n?this.#fe(e):""}
        ${r.media>=0?o`<span class="item-media">${s(l)?l:""}</span>`:""}
        ${s(n)?o`<span class="item-title">${n}</span>`:""}
        ${s(a)?o`<span class="item-sub-text">${a}</span>`:""}
        ${h.length?o`<span class="item-meta"><span class="item-meta-in">${h.map(({column:d,v:f})=>o`<span class="item-part"
                >${d.align==="end"&&d.label?o`<span class="item-part-label">${d.label}</span> `:""}${f}</span
              >`)}</span></span>`:""}
        ${c?o`<span class="item-tail">${this.#pe(e,t)}</span>`:""}
      </div>
    `}get#Dt(){const e=this.#rt;return e.sub<0&&e.title>=0&&typeof this.columns[e.title].subText=="function"}#ot(e,t){this.pickable&&this.#nt(e),this.#vt(e,t)}#Nt(e,t,r,i,s,a,c,n){const l=d=>d!=null&&d!==""&&d!==p,h=n&&l(s);return o`
      ${e.media>=0?o`<span class="item-media">${l(t)?t:""}</span>`:""}
      <div class="item-head ${c?"has-sub":""} ${n?"tag-break":""}">
        ${l(r)?o`<span class="item-title">${r}</span>`:""}
        ${l(i)||l(s)?o`<span class="item-sub ${h?"tag-break":""}"
              >${l(i)||h?o`<span class="item-sub-text">${l(i)?i:""}</span>`:""}${l(s)?l(a)?o`<span class="item-tag-group"><span class="item-tag">${s}</span><span class="item-tag-note">${a}</span></span>`:o`<span class="item-tag">${s}</span>`:""}</span
            >`:""}
      </div>
    `}#Tt(e){if(this.#c)return this.#l>0&&(e>1||Number(this.total)>Math.min(...this.#Se.map(r=>r.value)));if(e>1||this.#z)return!0;const t=Number(this.pageSize);return this.#$!=null&&Number.isFinite(t)&&t>0&&this.rows.length>t}#Ft(e){const t=this.#J;return o`
      <div class="pager">
        <effwerk-menu
          placement="cover-start-up"
          .items=${this.#Se}
          .selected=${this.#l}
          @effwerk-select=${r=>this.#Bt(r.detail.value)}
        >
          <button slot="anchor" class="pill" aria-label=${u("Rows per page")}>
            <span class="label">${u("Per page")}</span> <b>${this.#l}</b>
          </button>
        </effwerk-menu>
        <effwerk-icon-button
          icon="arrow_back"
          label=${u("Previous page")}
          size="38"
          ?disabled=${t<=1}
          @click=${()=>this.#ke(Math.max(1,t-1))}
        ></effwerk-icon-button>
        <!-- **只有一页时页码不可点**：菜单里就一个「1」，点开也无处可去 —— 换成一格读数
             （不可点的就不摆成按钮，同「可点的控件才有描边」那条的精神） -->
        ${e<2?o`<span class="pill is-static">
              <b>${t}</b> <span>/</span> <b>${e}</b>
            </span>`:o`
              <effwerk-menu
                placement="cover-start-up"
                .items=${Array.from({length:e},(r,i)=>({value:i+1,label:String(i+1)}))}
                .selected=${t}
                @effwerk-select=${r=>this.#ke(r.detail.value)}
              >
                <button slot="anchor" class="pill" aria-label=${u("Page @{page} of @{pages}, open to jump to a page",{page:t,pages:e})}>
                  <b>${t}</b> <span>/</span> <b>${e}</b>
                </button>
              </effwerk-menu>
            `}
        <effwerk-icon-button
          icon="arrow_forward"
          label=${u("Next page")}
          size="38"
          ?disabled=${t>=e}
          @click=${()=>this.#ke(Math.min(e,t+1))}
        ></effwerk-icon-button>
      </div>
    `}#Bt(e){const t=this.#lt,r=e===this.#l;this.#z=!0,this.#$=e,ne(e);const i=Math.floor(t/e)+1;if(this.#c){r||this.#at(i,e);return}this.#g=i}#ke(e){if(!this.#c){this.#g=e;return}e!==this.#J&&this.#at(e,this.#l)}#at(e,t){this.#L=e,this.dispatchEvent(new CustomEvent("effwerk-page-change",{detail:{page:e,pageSize:t},bubbles:!0,composed:!0}))}}customElements.get("effwerk-table")||customElements.define("effwerk-table",de);export{de as EffwerkTable};
