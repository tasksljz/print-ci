/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as m,html as h,css as y,nothing as x}from"../lit.js";import{tokens as v,resetButton as S,trimLine as R}from"./theme.js";import{toggleRows as w}from"./utils/selection.js";import{composedContains as g,deepActiveElement as C}from"./utils/focus.js";import"./effwerk-scroll.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-legend.js";import{T as p,subscribe as F,unsubscribe as T}from"./utils/i18n.js";import{layoutScale as n}from"./utils/motion.js";class u extends m{static styles=[v,S,y`
      /* 卡片本身就是宿主（同 effwerk-tabs 那条白底卡片）：白底 + 1px #DDDDDD + 圆角 3 + 内边距 14。
         宽度由外面给 —— 铺满页签组件那一栏（窄屏跟着收，320 的屏上是 280）。
         唯一例外是 data-fit（见下一条）。 */
      :host {
        /* 卡片内边距。**卡片头吸顶时要按同一个数往两边铺**（见 .head 那条），
           所以写成变量，两处不会各写各的。 */
        --effwerk-card-pad: 14px;
        /* 卡片自己的底色（宿主、吸顶的卡片头、钉住时补画的上沿都用它，一处说了算）：
           平常是白底；槽里的表是一行一张卡（stacked）时沉成托盘色，见下面 data-stacked 那条 */
        --table-card-bg: var(--effwerk-surface);
        display: block;
        /* 卡片自己不滚（高度由内容撑着，滚的是外面那层 effwerk-scroll）。
           **要让卡片里的内容自己滚，把内容包进 effwerk-scroll**（所有滚动都走它，
           RULES §4「页面版式」第 10 条）—— 那根条是自己画的：浮在内容上、不占宽、没有箭头。
           ⚠ 反引号在 css 模板里会截断字符串，注释里别写 */
        box-sizing: border-box;
        /* 给 .frame-track 当定位基准（relative + z-index: auto 不建层叠上下文，层级照旧） */
        position: relative;
        padding: var(--effwerk-card-pad);
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--table-card-bg);
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }

      /* 组名（label）：画在卡片外面左上，同 effwerk-fieldset 的组名（effwerk-legend，到框 6）。
         宿主就是那个框（描边画在宿主上），组名只能绝对定位到框外：底边贴着框的外沿（100% 是内边距框，再加 1 的描边），
         effwerk-legend 自己的下外边距 6 就是到框的距离；占的高度由宿主的上外边距让出来（#watchLabel 量了写进变量）。 */
      :host([label]:not([label=''])) {
        margin-top: var(--table-card-label-space, 17px); /* 量到之前的占位：15 号字按 cap 裁约 11 + 到框 6 */
      }
      .label {
        position: absolute;
        left: -1px;
        right: -1px;
        bottom: calc(100% + 1px);
      }

      /* 卡片头：一排 38 高的东西（月份 pill / ＋ / 筛选 pill / 排序），间距 10、到表 15。
         align-items: center —— 现在摆进去的都是 38 高，哪天混进别的高度也不至于顶歪。

         **装不下就横着滚，不换行**：
         那一排在 .strip（effwerk-scroll）里，装得下时它是 off（一点都不裁），
         装不下才开横滚 —— 见下面 .strip 那几条和 #syncStrip。 */
      .head {
        /* **卡片头吸顶**：滚到内容区顶就钉住，和底下那条表头
           一起留在视野里 —— 出库那种几百行的列表，翻到中间还能直接点 ＋ / 筛选 / 排序。
           滚动的是外面那个 main-content，sticky 认的就是它（中间的页签组件、卡片都没有 overflow）。

           **钉住的那一整条（滚动口顶 → 表头）必须是「重叠」的几块，不能是「对接」的几块**
           （对接的话滚过去之后表头顶上露出半行字）：
           两个独立的层在同一条线上对接，各自按设备像素取整，**分数缩放下必然差 1 个设备像素**，
           行就从那条线里透出来。实测（真实页面，塞 60 行、每 0.5px 滚一档、扫缝里的像素）：
           100% / 150% / 200% 干净，**125% 漏 36/123 档、175% 漏 30/123 档，漏出来的是字**。
           所以这一整条拆成三块，块与块之间一律**叠 1px**：

             滚动口顶 ─ ::before（白，往下叠进卡片头 1px）
                      ─ .head 自己（按钮那一排 + 下面那条缝，缝是**内边距**，背景连着画）
                      ─ 表头（吸顶落点 = 卡片头画到哪儿；**它自己的白底往上铺过那条缝再压进卡片头 1px**，
                        接缝落在那块白的中间。⚠ 落点不减 1 让表头钻进去：
                        那会把表头圆角最上面一行盖掉、钉住之后两个上角变直角，见 #syncStickyTop）

           ⚠ **缝不用 box-shadow 补**（margin-bottom + 0 15px 0 白那种）：
           投影「不画在自己边框盒底下」那层裁剪在分数缩放下自己就会取整漏一线，
           实测把投影加长到 16 / 18px 都没用，只有换成真实的背景才归零。

           **吸住之后卡片的上沿是平的**（没有上边框和两个上圆角）——
           卡片自己那条上边框随卡片一起滚走，于是钉的位置是**上内边距**那么深
           （--effwerk-card-head-top，14），不含边框。按钮在钉住的那一刻不跳：
           自然位置离卡片外沿 15，卡片上沿刚好滚出去 1px 时开始钉。

           z-index 压过表里那几层：固定列 1 / 组标题 2 / 表头和横滚那档的 dock 3 / 一行一张卡那档钉住的组名 3。

           ⚠ **sticky 自成层叠上下文**，卡片头里的 modal 浮层（例如月份选择，z-index 901）
           会被关在里面、画到遮罩（900）底下 —— 见下面 #freeze 那段，浮层一开就让位。 */
        position: sticky;
        /* + 外面给的吸顶偏移（--effwerk-table-card-sticky-offset，默认 0）：卡片上面还有别的钉住的东西
           （比如页面把卡片的标题做成了吸顶）时，调用方把它的高度填进来，整张卡片的落点一起往下挪 */
        top: calc(var(--effwerk-card-head-top, 0px) + var(--effwerk-table-card-sticky-offset, 0px));
        z-index: 4;
        display: block;
        /* 卡片头到表那条缝。**一处说了算**：这条内边距、发给表的吸顶偏移
           （#syncStickyTop 量的是连着它在内的整块高）都从它来 */
        --effwerk-card-head-gap: 15px;
        /* **缝是卡片头自己的内边距**：背景一口气画到表头那儿，中间不再有接缝 */
        padding-bottom: var(--effwerk-card-head-gap);
        /* **底色要铺满卡片的内容框**（左右各满出一个内边距再补回来）：位置一个像素不动，
           但背景铺到了描边根上 —— 表横滚那一档自己也满出 14，不铺的话行会从两头
           那两条缝里穿过去。 */
        margin-inline: calc(var(--effwerk-card-pad) * -1);
        padding-inline: var(--effwerk-card-pad);
        background: var(--table-card-bg);
      }
      /* 卡片头**上面**那一截（钉住时 = 滚动口顶到按钮那一排）：一块白，行从它底下滑过去。

         - **往下叠进卡片头 1px**（高 = 上内边距 + 1），和卡片头之间没有接缝；
           **z-index: -1** 让它画在卡片头的背景之上、按钮之下（.head 是 sticky + z-index，
           自己是层叠上下文），叠进去的那 1px 不会盖到按钮的描边
         - **左右只到卡片描边的内沿**（left / right: 0，.head 已经满出到内沿了）——
           卡片自己的左右描边照旧由卡片画，钉住之后也是连着的
         - **绝对定位**：绝对定位的孩子不是 flex 项，不会被排进那一排
         - **不画描边**：没钉住时它落在卡片上内边距里，碰不到卡片自己的上边框，
           卡片的边框和圆角原样是卡片画的；
           只把**上面两个角收成内圆角**（圆角 - 描边 1），不然白底的方角会盖掉圆角那道弧
         - **没钉住时上沿离卡片的上描边留 1px**（使用方反馈）：
           卡片头滚下去再滚回顶部，分数缩放下 sticky 的落点按设备像素取整，实测比自然位置高零点几像素
           （125% 下离外沿 14.8，不是 15）。上沿要是正好贴着描边，就跟着落进那 1px 描边里，
           取整后整行描边被这块底色盖掉（深色下明显），再滚 1px 又回来。
           留出的那 1px 是卡片自己的内边距、底色一样，看不出来；没钉住时上面也没有行要挡。
           钉住之后的上沿见 is-stuck 那条 */
      .head::before {
        content: '';
        position: absolute;
        z-index: -1;
        left: 0;
        right: 0;
        top: calc(var(--effwerk-card-head-top, 0px) * -1 + 1px);
        height: var(--effwerk-card-head-top, 0px);
        border-radius: calc(var(--effwerk-radius) - 1px) calc(var(--effwerk-radius) - 1px) 0 0;
        background: var(--table-card-bg);
      }
      /* **吸住之后上沿是平的**：两个内圆角也去掉。is-stuck 由 #syncStuck 打。
         顺带堵住横滚那档 —— 行横滚进卡片内边距之后，会从那两个圆角缺口里露出来 */
      .head.is-stuck::before {
        border-radius: 0;
        /* 吸住时再往上多铺 1px：白底的上沿正好落在滚动区的裁切线上，125% 这种缩放下
           两边各自取整，滚上去的行会在滚动区最上面那一行设备像素里透出一条混色的线。
           多铺的那 1px 在滚动区外面、本来就被裁掉，看不见。
           只在吸住时铺：没吸住时往上 1px 是卡片自己的上描边，铺了就把边框盖掉 */
        top: calc(var(--effwerk-card-head-top, 0px) * -1 - 1px);
        height: calc(var(--effwerk-card-head-top, 0px) + 2px);
      }
      /* **一行一张卡（表的 stacked）钉住时，卡片头下沿画一条底边**（用户要的）：
         表格那档钉住的表头本身就把卡片头和行隔开，卡片那档没有表头，卡从按钮底下直接滑进去、像被切掉一截。
         同顶栏的底边：1px --effwerk-border，铺满卡片的内容框（.head 已经满出到描边内沿），不加投影。
         is-lined 由 #syncStuck 打（钉住 + 表是 stacked）；没钉住、表格那档都不画。
         **底边离按钮和顶上离按钮一样远**（组件库修订 439，用户 iPhone 截图：≤ 700 托盘、flat 钉住时上面 10、下面 14 不一致，用上面的；宽屏托盘上下本来都是 14）：
         上面是钉住深度 --effwerk-card-head-top，下面那条缝是 --effwerk-card-head-gap（15，没钉住时卡片头到第一张卡）。
         缝不改（一改钉住那一刻卡就跳），**底边往上挪，按钮底到底边上沿 = 钉住深度**（所以再减底边自己那 1px，就是下面 ::after 的 height），底色也只画到底边为止 ——
         底边下面那一截透明，卡从底边底下直接滑进去，不在线下面再留一条空带 */
      .head.is-lined {
        --head-lined-cut: max(0px, var(--effwerk-card-head-gap) - var(--effwerk-card-head-top, 0px) - 1px);
        background: linear-gradient(var(--table-card-bg), var(--table-card-bg)) top / 100% calc(100% - var(--head-lined-cut)) no-repeat;
      }
      .head.is-lined::after {
        content: '';
        position: absolute;
        left: 0;
        right: 0;
        bottom: var(--head-lined-cut);
        height: 1px;
        background: var(--effwerk-border);
      }
      /* 表分组时（effwerk-table 的 group，宿主 data-grouped 由表打，组件库修订 465）这条底边收起：
         底边改画在贴着卡片头的组名下面（表的 .group-row.stuck），不然钉住的那一排上下各一条线。
         钉住的组名被下一组顶上来、它的底边淡出时，这条按表写的 --table-group-head-line（= 1 - 钉住的组名里最大的淡出：两个同时钉住时按最亮的那条补）淡入，交叉淡化（组件库修订 478） */
      :host([data-grouped]) .head.is-lined::after { opacity: var(--table-group-head-line, 0); }
      /* 这个变量只给自己的表写：宿主上先给 0 切断继承，嵌在外层卡片里的卡片不读外层的值（宿主的行内样式照样优先） */
      :host { --table-group-head-line: 0; }
      /* 卡片头里开着 modal 浮层的那一档：sticky 换成 relative + 等量的 top，
         位置一个像素不差，但 **relative + z-index: auto 不建层叠上下文** ——
         浮层那个 901 于是照旧顶到根上、压得住遮罩。见 #freeze。 */
      .head.is-free {
        position: relative;
        z-index: auto;
      }
      /* 那一档 .head 不再是层叠上下文，::before 的 -1 会沉到卡片底色下面去 ——
         换成 0 浮回来，并收掉叠进去的那 1px（不然会盖住按钮的上描边）：
         下沿停在卡片头的上沿（bottom: 100%），上沿照旧按钉没钉住走上面两条。
         浮层开着时遮罩压着、页面锁着不滚，这一档只是静止的一帧 */
      .head.is-free::before {
        z-index: 0;
        height: auto;
        bottom: 100%;
      }
      /* [hidden] 的 display: none 来自 UA 样式表，**会被上面 .head 那条写了 display 的规则压过去**
         （这里是 display: block；effwerk-table 的动作行是 flex，同一个道理：行藏着却还占着 margin-bottom）。所以显式写一条。 */
      .head[hidden] {
        display: none;
      }
      /* **卡片滚到底时，钉住的那一摞一起走**（只在给了吸顶偏移时）。
         表头最先碰到自己的底（表的最后一行），它被顶走的时候卡片头 / 补画的上沿 / 外面的标题还钉着 ——
         表头钻到卡片头和标题底下，上沿框出一个空盒子。所以卡片头多一条下外边距（sticky 按外边距盒子算够不够地方），
         正好让它和表头同一刻开始被顶走；紧跟着一个 0 高的块用等量负外边距抵掉（相邻外边距折叠成 0，布局一个像素不动）。
         值由 #syncTail 量好了发过来，没给偏移时是 0 */
      .head {
        margin-bottom: var(--effwerk-table-card-head-tail, 0px);
      }
      .head-tail {
        margin-top: calc(var(--effwerk-table-card-head-tail, 0px) * -1);
      }
      /* **钉在别的东西底下时，上边框和上圆角要留着**。
         只钉在滚动区顶的卡片（没给 --effwerk-table-card-sticky-offset）上沿是平的 —— 上边框、上圆角随卡片滚走；
         可卡片上面钉着标题时，「标题 + 卡片」要像没滚动时那样整整齐齐：卡片框的上沿得一直在。
         真边框已经滚走了，所以由这一条补画：

         - 一个 0 高的 sticky 块，**钉住时正好落在卡片上沿该在的地方**（offset + 描边 + 内边距，
           它自然位置就在内容框顶上），::before 往上、往两边各铺出「描边 + 内边距」——
           画上边框和两个上圆角，**高只有圆角那么高**（没有圆角时 1px，至少留那条上边框）
         - ⚠ **左右边框不许补画成一整截**（反馈过截图「线条歪了」）：.frame 是 sticky 的独立合成层，
           卡片左沿在分数缩放下落在半个设备像素上（35px × 1.25 = 43.75），这一层里画的竖线
           和卡片自己的边框取整方向不同 —— 125% 下糊成三列（249/227/244），175% 下整体偏左半个像素，
           接到下面真边框（221 一列）那儿就是一道台阶。所以只补圆角那一小截，往下由卡片自己的边框接着画；
           内边距那条带子里的白底本来就有人铺（表头 ::before 的 cap / 卡片头 ::before）
         - **给了偏移就一直由它画上沿，卡片自己的上边框改成透明**（data-framed，#syncCap 按「有没有偏移」打，
           **不按滚动位置打**）。没钉住时它的自然位置就是卡片上沿，和真边框同一个地方；钉住之后 sticky 把它留住 ——
           换谁来画这件事从头到尾不发生。⚠ 第一版是「越过那条线才打 data-framed」，反馈上来**滚动时上沿偶尔闪一下**：
           scroll 事件比合成器慢一帧，越线那一帧真边框已经滑到标题底下、补画的还没出来。
           也别两份一起画（真边框不透明 + 补画那条）：分数缩放下两条的抗锯齿各算各的，圆角会压深一圈
         - z-index 5：压过卡片头（4）、横滚那档的 dock 和表头（3），卡片头 ::before 那截白也在它底下；
           **不往下多叠**，底下就是卡片头那一排按钮，叠进去会盖掉按钮的上描边
         - 1px 描边和 :host 的 border 是一对，都走 --effwerk-border（#DDDDDD），改一处要改两处 */
      /* - **套一层绝对定位的轨道**（.frame-track，铺卡片的内容框）：sticky 只能在包含块里走，
           轨道的下沿往上收（--effwerk-table-card-frame-tail，#syncTail 量的），补画的上沿就和表头
           同一刻开始被顶走，不会留在原地框出一个空盒子。放在流里的话它的下沿就是卡片内容框底，收不上去 */
      .frame-track {
        display: none;
        position: absolute;
        z-index: 5;
        top: var(--effwerk-card-pad);
        left: var(--effwerk-card-pad);
        right: var(--effwerk-card-pad);
        bottom: calc(var(--effwerk-card-pad) + var(--effwerk-table-card-frame-tail, 0px));
        pointer-events: none;
      }
      .frame {
        position: sticky;
        top: calc(var(--effwerk-table-card-sticky-offset, 0px) + 1px + var(--effwerk-card-pad));
        height: 0;
      }
      /* 卡少时跟着收窄（使用方需求：一直是卡（stack="on"）而一排放不满时，铺满的卡片右边一大片空白）：
         按内容宽 —— 卡片头那一排的自然宽和表「放下这些卡」的宽度（221）取宽的，卡片靠左；一排放满时 fit-content 就是铺满。
         没有行（空态、出错）、表格那档、stack="auto" 都不打，宽度照旧由外面给 */
      /* **一排放不下再一张卡时照旧铺满**（同表那一档的 min-width）：--effwerk-table-card-fit-next 是「再多一张」要的卡片宽
         （(张数 + 1) × 310 - 10，加两边内边距和边框），外面给的宽（100%）不到它就铺满；算自然宽时这个百分比按 0，不撑开外面 */
      :host([data-fit]) {
        width: fit-content;
        max-width: 100%;
        min-width: min(100%, max(0px, var(--effwerk-table-card-fit-next, 0px) - 100%) * 9999);
      }
      /* 卡片头那一排在横滚区里、不撑宽度：拿 0 高的 .head-tail 按量下来的自然宽（--effwerk-table-card-row-width）撑着，
         同表那一档的 width + max-width: 100% —— 按内容宽时算的是这个宽度，外面再窄就收到 100%、卡片头照旧横滚。
         不能写成卡片的 min-width: min(100%, …)：外面也按内容宽时百分比算不出来，卡片头被切掉一截 */
      :host([data-fit]) .head-tail {
        width: var(--effwerk-table-card-row-width, 0px);
        max-width: 100%;
      }
      /* **一行一张卡时卡片是托盘**（使用方反馈：深色手机上卡片和里面一张张卡同色，只靠 1px 细线分开，
         一眼分不出哪些字段属于同一张）：底色沉成页面底色，一张张卡照旧白底（深色 #1c1c1c）浮在上面 ——
         托盘 < 卡 < 值的灰底，三层依次亮一档。data-stacked 由 #syncFit 按槽里表的 stacked 打（stack="auto" 宽了换回表格时照旧白底）。
         项目要别的颜色给 --effwerk-table-card-stack-bg，给 var(--effwerk-surface) 就是修订 291 之前的样子 */
      /* **浅色下托盘比页面浅一档**（用户反馈：浅色下托盘和页面同为 #F4F4F4，卡片摆在灰页面上时托盘
         看着比页面还「重」；用户定托盘不比页面深，比过加深一档、白底 + 描边、浅一档 + 投影，选 #F9F9F9，看过实际效果后再浅一档到 #FCFCFC、接近白，修订 299（续））。深色照旧页面底色 */
      :host([data-stacked]) {
        --table-card-bg: var(--effwerk-table-card-stack-bg, light-dark(var(--effwerk-field), var(--effwerk-page)));
      }
      /* 窄屏托盘、flat：见文件头「窄屏上的托盘」 */
      @media (max-width: 700px) {
        :host([data-stacked]) {
          --effwerk-card-pad: 10px;
        }
      }
      @media (max-width: 500px) {
        :host([flat][data-stacked]) {
          --effwerk-card-pad: 0px;
          --table-card-bg: var(--effwerk-table-card-flat-bg, var(--effwerk-page));
          /* 在宿主上算成颜色再往下传：直接在按钮上写 --effwerk-fill: …var(--effwerk-fill)… 是自己引用自己 */
          --table-card-flat-fill: var(--effwerk-table-card-flat-fill, light-dark(var(--effwerk-surface), var(--effwerk-fill)));
          border-color: transparent;
          border-radius: 0;
          /* 卡片头那一排横滚时铺到屏幕边（用户反馈：横滚区的小箭头要贴边）：
             没有框，看得见的边就是屏幕边 —— 透明描边 1 + 页面边距（--effwerk-edge，手机上 10；面板里内容离面板边同样是 10）。
             第一件照旧和卡对齐（视口内边距同样加上这一截） */
          --table-card-bleed: calc(1px + var(--effwerk-edge, 10px));
          /* 钉住时卡片头离滚动口顶留 10（用户 iPhone 截图：钉住的按钮贴着顶栏说明行和它下面那条线）：
             没有内边距，按内边距算的钉住深度是 0；这里另给一个，同 ≤ 700 托盘的内边距。#syncStickyTop 读它，
             并且不超过卡片头本来离滚动口顶的距离（面板里是 6，组件库修订 445：不然没滚动就被推下去、画出底边） */
          --table-card-flat-pin: 10px;
        }
        /* 钉住时卡片头的底边铺满屏幕宽（用户定：没有框，钉住的那一排和底下滑过的卡分不出边界；
           修订 321 另铺过整条白底，用户嫌底色一钉住就变、效果不好，撤掉）。左右满出 --table-card-bleed，同横滚区 */
        :host([flat][data-stacked]) .head.is-lined::after {
          left: calc(var(--table-card-bleed) * -1);
          right: calc(var(--table-card-bleed) * -1);
        }
        :host([flat][data-stacked]) ::slotted([slot='head']),
        :host([flat][data-stacked]) .row > * {
          --effwerk-fill: var(--table-card-flat-fill);
        }
      }
      :host([data-framed]) {
        border-top-color: transparent;
      }
      :host([data-framed]) .frame-track {
        display: block;
      }
      .frame::before {
        content: '';
        position: absolute;
        top: calc((1px + var(--effwerk-card-pad)) * -1);
        left: calc((1px + var(--effwerk-card-pad)) * -1 + var(--effwerk-table-card-frame-left, 0px));
        right: calc((1px + var(--effwerk-card-pad)) * -1 + var(--effwerk-table-card-frame-right, 0px));
        box-sizing: border-box;
        height: max(var(--effwerk-radius), 1px);
        border: 1px solid var(--effwerk-border);
        border-bottom: 0;
        border-radius: var(--effwerk-radius) var(--effwerk-radius) 0 0;
        background: var(--table-card-bg);
      }
      /* **圆角外面那一小块要擦掉**：卡片真正的左右边框还在底下一路滚上来，
         不擦的话它们从圆角的缺口里露出来，两个角看着就是方的（实测缺口那个像素是描边的 221）。
         做法同表格固定列第一格的「橡皮」：一块不带圆角的方块垫在 ::before 底下，
         只有圆角那么高，颜色是**卡片外面的底色**（--effwerk-table-card-behind，默认白，
         卡片摆在灰底上时调用方覆盖）。z-index -1 在 .frame 自己的层叠上下文里（sticky + z 5），
         所以在 ::before 下面、在卡片内容上面 */
      .frame::after {
        content: '';
        position: absolute;
        z-index: -1;
        top: calc((1px + var(--effwerk-card-pad)) * -1);
        left: calc((1px + var(--effwerk-card-pad)) * -1 + var(--effwerk-table-card-frame-left, 0px));
        right: calc((1px + var(--effwerk-card-pad)) * -1 + var(--effwerk-table-card-frame-right, 0px));
        /* 比 ::before 矮 1px：擦到圆弧快结束就停，卡片自己的边框从圆弧末端底下接上来，
           两层取整差的那一点被压在一起 —— 一样高的话分数缩放下中间空出一行白（175% 实测） */
        height: max(calc(var(--effwerk-radius) - 1px), 0px);
        background: var(--effwerk-table-card-behind, var(--effwerk-surface));
      }
      /* **那一排装不下就横着滚**，不换行。

         - 滚动容器照项目规矩用 effwerk-scroll（axis x）。**装得下时给 off**（overflow: visible）：
           一点都不裁，排序菜单、按钮的提示气泡照旧往下探出去；**装不下才开滚**（#syncStrip）
         - **左右满出卡片内边距、再用视口的内边距收回来**（同表格横滚那档）：没滚时第一件
           离卡片边 14，滚起来内容一路铺到卡片描边根上，滚到最后右边也留 14
         - **contain: inline-size**：这一排不许反过来撑卡片 —— 页签组件的宽度是 fit-content，
           一排不换行的按钮报出来的最小宽是整排的宽，不拦的话卡片会被顶宽、整页横滚，
           而不是这一排自己滚（同 effwerk-multi-select 那条）
         - .row 宽度写 max-content：溢出的是它自己的盒子，视口的右内边距才算得进可滚范围 */
      .strip {
        margin-inline: calc((var(--effwerk-card-pad) + var(--table-card-bleed, 0px)) * -1);
        contain: inline-size;
      }
      .strip::part(viewport) {
        padding-inline: calc(var(--effwerk-card-pad) + var(--table-card-bleed, 0px));
      }
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        width: max-content;
      }
      /* ⚠ **滚起来那一档，可滚的宽度只算这一排按钮本身**。
         藏着的提示气泡（theme.js 的 .tip：visibility: hidden 但仍是绝对定位的盒子）照样算进
         滚动容器的可滚范围 —— 最后一颗按钮带一条长提示（「导出全部（按当前筛选和排序…）」300 宽、
         在 38 的按钮下居中）就往右多撑出 100 多，手指一甩滑过头、右边空一大截（iOS 上实测；
         鼠标、Chromium 同样多出这一截，只是滚轮很少一路滚到底）。
         所以这一排**横向 clip**：裁掉的东西不算可滚范围；纵向照旧 visible（clip 不会像 hidden 那样
         把另一轴带成 auto），往下探的菜单、气泡不受影响。左右各让出 4 再用负外边距抵掉，
         首尾那件的焦点框不被切（布局一个像素没变）。
         浮层（菜单、下拉）从组件库修订（七十四）起画在顶层里，这条裁不着它们；判断触发器还看不看得见时
         clipRect 按轴收（utils/placement.js），也不会因为这条就以为它被滚走了 */
      .strip.is-scrollable .row {
        overflow-x: clip;
        padding-inline: 4px;
        margin-inline: -4px;
      }
      /* ⚠ **滚起来那一档，往下探出去的提示气泡不能被裁**（菜单、下拉的浮层从组件库修订（七十四）起画在顶层里，
         不再靠这一条；有浮层开着时照旧撑开，无害）：横滚的容器纵向一定也裁
         （一轴不是 visible，另一轴的 visible 会被算成 auto），排序那颗 pill 的字段菜单
         （6 项 292 高）、按钮的提示气泡都画在这一排下面，一开滚就只剩 38 高的一条。

         所以滚动视口**往下多撑 320 再用等量负外边距抵掉**：裁切框大到装得下菜单，
         布局高度一个像素没变（卡片头的高、发给表头的吸顶偏移都不受影响）。
         多出来的那一大块压在表头和行上面，所以视口 **pointer-events: none**、
         里面那几件再还回 auto —— 点表头、点行都穿过去。

         **只在要往下探的时候撑**（is-reaching，见 #syncReach）：鼠标 / 笔停在
         卡片头上（提示气泡）、键盘焦点在这一排里（焦点的提示气泡）、这一排里有浮层开着（effwerk-open /
         effwerk-close）。**平时不撑、视口照常收指针**：iOS 上（实测）滚动容器自己 pointer-events: none 时
         手指按在里面的按钮上也滑不动 —— 触摸滚动认的是滚动容器本身能不能被点中，
         不像滚轮那样顺着按钮的祖先链找（鼠标、Chromium 的触摸模拟都复现不了）。撑开那几档里滚轮照旧能横滚
         （滚轮认祖先链），手指那时要么没在滑（悬停、键盘），要么正开着菜单。

         **不画滚动条**（bars="none"）：这一排只有 38 高，条压在按钮上或者缝里都碍眼；
         装不下时最右边那件被卡片边切开，本身就是「后面还有」的信号 */
      /* **滚起来那一档，上下各多给 2px 裁切余量**（同上一条，等量负外边距抵掉、布局不动）：
         视口纵向是 hidden，高正好等于按钮的 38 —— 125% 这类缩放下 38 是 47.5 个设备像素，
         按钮的下描边落在半个像素上被裁掉，整排按钮看着没有底边（反馈过截图） */
      .strip.is-scrollable::part(viewport) {
        padding-block: 2px;
        margin-block: -2px;
      }
      .strip.is-scrollable.is-reaching::part(viewport) {
        padding-bottom: 320px;
        margin-bottom: -320px;
        pointer-events: none;
      }
      ::slotted([slot='head']),
      .picker {
        pointer-events: auto;
      }
      /* loading：第一次取数据，卡片头那一排压暗（200ms 之后，快的请求不闪）；.row 上的 inert 挡住鼠标和键盘（见文件头「第一次取数据」）。
         用 animation 不用 transition：卡片通常一画出来就带着 loading，第一帧没有「之前的值」，transition 不起作用、当场就暗了 */
      :host([loading]) .row {
        animation: effwerk-card-dim calc(0.15s * var(--effwerk-motion, 1)) 200ms both;
      }
      @keyframes effwerk-card-dim {
        from {
          opacity: 1;
        }
        to {
          opacity: 0.4;
        }
      }
      /* blank：卡片头只留 blank-keep 的那几件（见文件头「一条数据都没有」） */
      :host([blank]) ::slotted([slot='head']:not([blank-keep])) {
        display: none !important;
      }
      /* ───────── 多选入口 ─────────
         盒子照卡片上那些浅底按钮（同 effwerk-filter 那颗 pill）：38 高、1px #DDDDDD、底 #F4F4F4、圆角 3。
         - 没开多选：只有图标的方块 38 × 38（1 + 11 + 图标 14 + 11 + 1），和旁边的 ＋ 一样大
         - 多选中：「图标 + 已选条数」，1 + 12 + 14 + 6 + 条数 + 12 + 1（同筛选 pill），**描边压深一档**表示开着
         assignment 的字形在 20 的画布里是 14 宽，外框收到 14（同 tune / sort 那两个） */
      .picker {
        display: flex;
        flex: none;
        align-items: center;
        gap: 6px;
        box-sizing: border-box;
        height: 38px;
        padding: 0 11px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill);
        color: var(--effwerk-text);
        line-height: 1;
        white-space: nowrap;
      }
      .picker.is-on {
        padding: 0 12px;
        border-color: var(--effwerk-border-strong);
      }
      /* 悬停换底色，不用 filter（filter 会让按钮自成层叠上下文，同 effwerk-filter） */
      @media (hover: hover) and (pointer: fine) {
        .picker:hover {
          background: color-mix(in srgb, var(--effwerk-fill) 97%, var(--effwerk-shade));
        }
      }
      .picker:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 2px;
      }
      .picker effwerk-icon {
        color: var(--effwerk-icon);
        --effwerk-icon-width: 14px;
      }
      .picker.is-on effwerk-icon {
        color: var(--effwerk-text);
      }
      /* 条数 16px #666666，**不加 trimTextBox**（苹方裁不到 cap，数字会掉 1px，同筛选 pill）；本机没有 Arial（Android、Linux）时才裁 */
      .picker .count {
        ${R}
        font-size: 16px;
        color: var(--effwerk-text-count);
      }
    `];#g=!1;#m=0;get#e(){return this.blank?this.#m>0:this.#g||!!this.selectable||!!this.customFields}#r;#y=new Set;#c=!1;#d=!1;#f=!1;#s=new Set;#o=null;static OVERLAP=1;#S=0;#l=null;#R=0;#C;#n=()=>this.#M();#h=null;static properties={blank:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},selectable:{type:Boolean,reflect:!0},selecting:{type:Boolean,reflect:!0},selection:{attribute:!1},customFields:{type:Boolean,attribute:"custom-fields",reflect:!0},flat:{type:Boolean,reflect:!0},label:{type:String,reflect:!0},labelNote:{type:String,attribute:"label-note"}};#p=!1;#i=null;constructor(){super(),this.blank=!1,this.loading=!1,this.selectable=!1,this.selecting=!1,this.selection=new Map,this.customFields=!1,this.flat=!1,this.addEventListener("effwerk-selection-change",e=>{if(e.target===this)return;const t=e.target;if(t?.localName!=="effwerk-table"||!this.selecting)return;e.stopImmediatePropagation();const{rows:r=[],checked:a}=e.detail??{};this.#b(w(this.#t,r,a,t.rowKey))}),this.addEventListener("effwerk-open",e=>this.#B(e,!0),{capture:!0}),this.addEventListener("effwerk-close",e=>this.#B(e,!1),{capture:!0}),this.addEventListener("effwerk-open",e=>this.#L(e,!0),{capture:!0}),this.addEventListener("effwerk-close",e=>this.#L(e,!1),{capture:!0})}connectedCallback(){super.connectedCallback(),F(this),this.updateComplete.then(()=>this.isConnected&&this.#H()),this.hasUpdated&&this.#F()}firstUpdated(){this.#F()}#F(){this.#o?.disconnect(),this.#o=new MutationObserver(()=>{this.#a(),this.#v()}),this.#o.observe(this,{subtree:!0,attributes:!0,attributeFilter:["open","stack-fit","stacked"]}),this.#v(),this.#r?.disconnect(),this.#r=new ResizeObserver(()=>{this.#w(),this.#D()});const e=this.renderRoot.querySelector(".head");e&&this.#r.observe(e);const t=this.renderRoot.querySelector(".row");t&&this.#r.observe(t),this.#r.observe(this),this.#w(),this.#T()}#q(){if(this.label){if(!this.#p&&(this.hasAttribute("role")||this.hasAttribute("aria-label")))return;this.#p=!0,this.setAttribute("role","group"),this.setAttribute("aria-label",this.label)}else this.#p&&(this.#p=!1,this.removeAttribute("role"),this.removeAttribute("aria-label"))}#T(){this.#i?.disconnect(),this.#i=null;const e=this.renderRoot.querySelector(".label");if(!e){this.style.removeProperty("--table-card-label-space");return}const t=()=>{const r=e.getBoundingClientRect().height/n(this)+6;this.style.setProperty("--table-card-label-space",`${r}px`)};this.#i=new ResizeObserver(t),this.#i.observe(e),t()}willUpdate(e){(e.has("selecting")||e.has("selectable"))&&this.hasUpdated&&(!this.selecting||!this.selectable)&&this.#t.size&&(this.#b(new Map,{quiet:!0}),this.#P()),!this.selectable&&this.selecting&&(this.selecting=!1)}updated(e){e.has("label")&&(this.#q(),this.hasUpdated&&this.#T()),(e.has("selectable")||e.has("blank")||e.has("customFields"))&&this.toggleAttribute("data-head",this.#e),this.#w(),(e.has("selecting")||e.has("selection")||e.has("selectable")||e.has("blank"))&&this.#E()}get#t(){const e=this.selection;return e instanceof Map?e:w(new Map,Array.isArray(e)?e:[],!0,this.#u()[0]?.rowKey)}#x=new WeakSet;#u(){return(this.renderRoot?.querySelector("slot:not([name])")?.assignedElements({flatten:!0})??[]).filter(e=>e.localName==="effwerk-table")}#v(){const e=this.#u().filter(t=>t.hasAttribute("stack-fit")).map(t=>Number(t.getAttribute("stack-fit"))||1);this.toggleAttribute("data-fit",e.length>0),this.toggleAttribute("data-stacked",this.#u().some(t=>t.hasAttribute("stacked"))),e.length?this.style.setProperty("--effwerk-table-card-fit-next",`calc(${(Math.max(...e)+1)*310-10}px + 2 * var(--effwerk-card-pad, 14px) + 2px)`):this.style.removeProperty("--effwerk-table-card-fit-next")}#D(){const e=this.renderRoot?.querySelector(".row");e&&this.style.setProperty("--effwerk-table-card-row-width",`${Math.ceil(e.getBoundingClientRect().width/n(this))}px`)}#E(){this.#v();const e=this.selectable&&this.selecting,t=[...this.#t.keys()];for(const r of this.#u()){if(r.blank!==this.blank&&(r.blank=this.blank),r.selectionMode==="remove"||!this.selectable&&!this.#x.has(r))continue;this.selectable?this.#x.add(r):this.#x.delete(r);const a=e?"check":"";r.selectionMode!==a&&(r.selectionMode=a);const i=r.selected??[];i.length===t.length&&i.every((o,l)=>o===t[l])||(r.selected=t)}}#b(e,{quiet:t=!1}={}){this.selection=e,t||this.#P()}#k(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#P(){const e=this.#t;this.#k("effwerk-selection-change",{selection:e,keys:[...e.keys()],rows:[...e.values()]})}clearSelection(){this.#t.size&&this.#b(new Map)}deselect(e){const t=new Map(this.#t);let r=!1;for(const a of e??[])r=t.delete(a)||r;r&&this.#b(t)}#N(){if(!this.selecting){this.selecting=!0,this.#k("effwerk-selection-mode",{selecting:!0});return}const e=this.#t;if(!e.size){this.selecting=!1,this.#k("effwerk-selection-mode",{selecting:!1});return}this.#k("effwerk-selection-open",{selection:e,rows:[...e.values()]})}#O(){const e=this.selecting,t=this.#t.size,r=e?t?p("@{n} selected, view the selection",{n:t}):p("0 selected, click to leave multiple selection"):p("Multiple selection");return h`
      <button
        type="button"
        class="picker ${e?"is-on":""}"
        aria-label=${r}
        aria-pressed=${e?"true":"false"}
        @click=${this.#N}
      >
        <effwerk-icon name="assignment"></effwerk-icon>
        ${e?h`<span class="count">${t}</span>`:""}
      </button>
    `}disconnectedCallback(){super.disconnectedCallback(),T(this),this.#r?.disconnect(),this.#r=void 0,this.#o?.disconnect(),this.#o=null,this.#i?.disconnect(),this.#i=null,this.#A()}#W(e,t){const r=this.#l;if(!r)return 1/0;const a=n(this);let i=0;if(r!==window){const l=getComputedStyle(r);i=r.getBoundingClientRect().top/a+(parseFloat(l.borderTopWidth)||0)+(parseFloat(l.paddingTop)||0)}const s=r===window?window.scrollY:r.scrollTop,o=parseFloat(t.getPropertyValue("--effwerk-table-card-sticky-offset"))||0;return this.getBoundingClientRect().top/a-i+s+e-o}#w(){const e=this.renderRoot?.querySelector(".head");if(!e)return;this.#X();const t=getComputedStyle(this),r=parseFloat(t.borderTopWidth)||0,a=parseFloat(t.paddingTop)||0;this.#S=r+a;const i=parseFloat(t.getPropertyValue("--table-card-flat-pin"))||0,s=i>a?Math.min(i,this.#W(r,t)):0,o=s>a?Math.floor(s+.05):Math.round(a),l=this.#e?o:0,c=this.#e?l+Math.round(e.getBoundingClientRect().height/n(this)):Math.round(a);this.style.setProperty("--effwerk-card-head-top",`${l}px`),this.style.setProperty("--effwerk-table-sticky-top",`${c}px`);const d=this.#e?Math.round(parseFloat(getComputedStyle(e).paddingBottom)||0)+u.OVERLAP:0;this.style.setProperty("--effwerk-table-sticky-lift",`${d}px`),this.#$(),this.#M()}#z(){const e=this.renderRoot?.querySelector("slot:not([name])")?.assignedElements({flatten:!0}).find(o=>o.shadowRoot?.querySelector(".thead"));if(!e)return null;const t=e.hasAttribute("data-dock")?e.shadowRoot.querySelector(".dock"):e.shadowRoot.querySelector(".scroller .thead"),r=t?.parentElement;if(!r)return null;const a=n(this),i=o=>{const l=getComputedStyle(o);return o.getBoundingClientRect().bottom/a-(parseFloat(l.borderBottomWidth)||0)-(parseFloat(l.paddingBottom)||0)};return(parseFloat(this.style.getPropertyValue("--effwerk-table-sticky-top"))||0)+t.getBoundingClientRect().height/a+(i(this)-i(r))}#$(){const e=getComputedStyle(this),t=parseFloat(e.getPropertyValue("--effwerk-table-card-sticky-offset"))||0;this.#R=t;const r=t>0?this.#z():null;let a=0,i=0;if(r!=null){const o=parseFloat(e.borderTopWidth)||0,l=parseFloat(e.paddingTop)||0;a=Math.max(0,r-o-l);const c=this.renderRoot?.querySelector(".head");if(this.#e&&c){const d=parseFloat(this.style.getPropertyValue("--effwerk-card-head-top"))||0;i=Math.max(0,r-d-c.getBoundingClientRect().height/n(this))}}this.style.setProperty("--effwerk-table-card-frame-tail",`${a}px`),this.style.setProperty("--effwerk-table-card-head-tail",`${i}px`);const s=r==null?null:this.stickyDepth;t>0&&s!==this.#C&&(this.#C=s,this.dispatchEvent(new CustomEvent("effwerk-sticky-depth",{bubbles:!0,detail:{depth:s}})))}get stickyDepth(){const e=this.#z();if(e==null)return null;const t=getComputedStyle(this);return e+(parseFloat(t.paddingBottom)||0)+(parseFloat(t.borderBottomWidth)||0)}#M(){const e=this.renderRoot?.querySelector(".head");if(!e)return;const t=this.#e&&(e.getBoundingClientRect().top-this.getBoundingClientRect().top)/n(this)>this.#S+.5;e.classList.toggle("is-stuck",t),e.classList.toggle("is-lined",t&&!!this.querySelector(":scope > effwerk-table[stacked]")),this.#U()}#U(){const e=getComputedStyle(this),t=parseFloat(e.borderTopWidth)||0,r=Math.round(parseFloat(e.paddingTop)||0),a=n(this);let i=0;const s=this.#l;if(s&&s!==window){const f=getComputedStyle(s);i=s.getBoundingClientRect().top/a+(parseFloat(f.borderTopWidth)||0)+(parseFloat(f.paddingTop)||0)}const o=parseFloat(e.getPropertyValue("--effwerk-table-card-sticky-offset"))||0,l=this.getBoundingClientRect().top/a;this.toggleAttribute("data-framed",o>0),o!==this.#R&&this.#$();const c=this.getBoundingClientRect(),d=window.devicePixelRatio||1,b=f=>Math.round(f*d)/d-f;if(this.style.setProperty("--effwerk-table-card-frame-left",`${b(c.left)}px`),this.style.setProperty("--effwerk-table-card-frame-right",`${-b(c.right)}px`),this.#e){this.style.setProperty("--effwerk-table-sticky-cap","0px"),this.style.setProperty("--effwerk-table-sticky-cap-radius","0px");return}const k=o>0||l+t<i+o-.5;this.style.setProperty("--effwerk-table-sticky-cap",`${r+(k?u.OVERLAP:0)}px`),this.style.setProperty("--effwerk-table-sticky-cap-radius",k?"0px":"calc(var(--effwerk-radius) - 1px)")}#H(){this.#A();let e=this.assignedSlot||this.parentNode,t=window;for(;e;){if(e.nodeType===Node.DOCUMENT_FRAGMENT_NODE){e=e.host??null;continue}if(e.nodeType!==Node.ELEMENT_NODE)break;const{overflowY:r}=getComputedStyle(e);if(r==="auto"||r==="scroll"){t=e;break}e=e.assignedSlot||e.parentNode}this.#l=t,t.addEventListener("scroll",this.#n,{passive:!0}),window.addEventListener("resize",this.#n,{passive:!0}),this.#h=new MutationObserver(this.#n),this.#h.observe(this,{subtree:!0,attributeFilter:["stacked"]}),this.#w()}#A(){this.#l?.removeEventListener("scroll",this.#n),window.removeEventListener("resize",this.#n),this.#h?.disconnect(),this.#h=null,this.#l=null}#B(e,t){const r=e.composedPath()[0];r?.localName!=="effwerk-popover"||!r.modal||(t?this.#y.add(r):this.#y.delete(r),this.#y.size?this.#V():this.#I())}#V(){const e=this.renderRoot?.querySelector(".head");if(!e||!this.#e||e.classList.contains("is-free"))return;const t=e.getBoundingClientRect().top;e.style.position="static";const r=e.getBoundingClientRect().top;e.style.position="",e.style.top=`${Math.round((t-r)/n(this))}px`,e.classList.add("is-free")}#I(){const e=this.renderRoot?.querySelector(".head");e&&(e.classList.remove("is-free"),e.style.top="")}#L(e,t){const r=e.composedPath()[0],a=this.renderRoot?.querySelector(".head");r?.localName!=="effwerk-popover"||!a||!g(a,r)||(t?this.#s.add(r):this.#s.delete(r),this.#a(),t&&r.reposition?.())}#_=e=>{e.pointerType!=="touch"&&(this.#c=!0,this.#a())};#j=e=>{e.pointerType!=="touch"&&(this.#c=!1,this.#a())};#K=e=>{this.#f=e.pointerType==="touch",this.#f&&(this.#c=!1,this.#d=!1,this.#a())};#Y=()=>{this.#f||(this.#d=!0,this.#a())};#G=()=>{queueMicrotask(()=>{const e=this.renderRoot?.querySelector(".head");this.#d=!this.#f&&!!e&&g(e,C()),this.#a()})};#a(){const e=this.renderRoot?.querySelector(".strip");if(!e)return;for(const r of this.#s)(!r.isConnected||!r.open)&&this.#s.delete(r);const t=!!this.querySelector('[slot="head"][open], [slot="head"] [open]');e.classList.toggle("is-reaching",this.#c||this.#d||this.#s.size>0||t)}#X(){const e=this.renderRoot?.querySelector(".head"),t=this.renderRoot?.querySelector(".strip"),r=this.renderRoot?.querySelector(".row");if(!e||!t||!r)return;const a=getComputedStyle(e),i=e.clientWidth-(parseFloat(a.paddingLeft)||0)-(parseFloat(a.paddingRight)||0),s=this.#e&&r.getBoundingClientRect().width/n(e)>i+.5;t.toggleAttribute("off",!s),t.classList.toggle("is-scrollable",s)}#J(e){const t=e.target.assignedNodes({flatten:!0}),r=t.some(i=>i.nodeType!==Node.TEXT_NODE||i.textContent.trim()!==""),a=t.filter(i=>i.nodeType===Node.ELEMENT_NODE&&i.hasAttribute("blank-keep")).length;a!==this.#m&&(this.#m=a,this.toggleAttribute("data-head",this.#e),this.requestUpdate()),r!==this.#g&&(this.#g=r,this.toggleAttribute("data-head",this.#e),this.requestUpdate())}#Q(){return h`<effwerk-icon-button
      class="custom-fields"
      icon="view_column"
      tone="quiet"
      size="38"
      label=${p("Custom fields")}
      @click=${()=>this.dispatchEvent(new CustomEvent("effwerk-custom-fields",{bubbles:!0,composed:!0}))}
    ></effwerk-icon-button>`}render(){return h`
      ${this.label?h`<effwerk-legend class="label" aria-hidden="true" note=${this.labelNote||x}>${this.label}</effwerk-legend>`:""}
      <div class="frame-track" aria-hidden="true"><div class="frame"></div></div>
      <div
        class="head"
        ?hidden=${!this.#e}
        @pointerenter=${this.#_}
        @pointerleave=${this.#j}
        @pointerdown=${{handleEvent:this.#K,capture:!0}}
        @focusin=${this.#Y}
        @focusout=${this.#G}
      >
        <effwerk-scroll class="strip" axis="x" bars="none" off>
          <div class="row" ?inert=${this.loading}>
            ${this.selectable&&!this.blank?this.#O():""}
            <slot name="head" @slotchange=${this.#J}></slot>
            ${this.customFields&&!this.blank?this.#Q():""}
          </div>
        </effwerk-scroll>
      </div>
      <div class="head-tail"></div>
      <slot @slotchange=${()=>this.#E()}></slot>
    `}}customElements.get("effwerk-table-card")||customElements.define("effwerk-table-card",u);export{u as EffwerkTableCard};
