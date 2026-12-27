/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{css as e}from"../lit.js";const s=e`
  :host {
    /* 分组照用途排（底色 / 填充、边框、文字、状态色与焦点、遮罩 / 阴影、尺寸与字体），和示例页「设计变量」那张表一致。
       **别名**：值写成另一个变量的 var(...) 的那几个是别名 —— 名字照旧能用、也照旧能单独覆盖（C53 不删不改名），
       但不再有自己的色值：本来就同值的直接指过去，几乎看不出差别的几档灰并成一档。新代码用主名（被指向的那个）。 */

    /* ── 底色 / 填充 ── */
    --effwerk-surface: var(--effwerk-theme-surface, light-dark(#ffffff, #1c1c1c));       /* 卡片 / 浮层的白底 */
    --effwerk-fill: var(--effwerk-theme-fill, light-dark(#f4f4f4, #262626));          /* 浅灰底：表格行、月份 pill、quiet 按钮 */
    --effwerk-page: var(--effwerk-theme-page, light-dark(var(--effwerk-fill), #121212));       /* 页面底色 */
    /* 悬停 / 键盘游标。比选中浅一档：两者同色的话，鼠标扫过时分不出
       「哪个是当前值」和「鼠标停在哪」。和子菜单的悬停底色是同一个值。
       深色下两者要拉开得比浅色更多才看得出（组件库修订（一一五）：原先 #2b2b2b 对 #333333 只差 8 级，使用方分不清）：
       悬停 = fill（#262626），选中 #3a3a3a，表头 / 按下再亮一档 #474747 */
    --effwerk-fill-hover: var(--effwerk-theme-fill-hover, light-dark(var(--effwerk-fill), #262626));
    --effwerk-fill-input: var(--effwerk-theme-fill-input, light-dark(#eeeeee, #2a2a2a));    /* 详情面板只读字段 */
    /* **不描边的浮层**（effwerk-popover 的默认长相：⋮ 子菜单、确认、图块上的小菜单）的底与项。
       浅色下是 surface / fill-hover / fill-selected 的别名（白盒子靠投影就和卡片分得开）；
       深色下黑投影压在深底上看不见、surface 又和卡片同色，浮层和背后的卡片糊成一片，
       所以深色下**比卡片亮一档**（#2a2a2a 对卡片 #1c1c1c、页面 #121212），外面再描一圈（见 --effwerk-shadow-raised；浅色下也描一圈）；
       项的悬停 / 选中也跟着往亮里挪（悬停 #363636、选中 #444444），不然悬停 #262626 落在 #2a2a2a 上反而是「变暗」、几乎看不出 */
    --effwerk-surface-raised: var(--effwerk-theme-surface-raised, light-dark(var(--effwerk-surface), #2a2a2a));
    /* 确认气泡（effwerk-confirm）的底：深色下再亮一档，和压暗的面板拉开（见 --effwerk-shadow-confirm） */
    --effwerk-surface-confirm: var(--effwerk-theme-surface-confirm, light-dark(var(--effwerk-surface), #303030));
    --effwerk-fill-hover-raised: var(--effwerk-theme-fill-hover-raised, light-dark(var(--effwerk-fill-hover), #363636));
    --effwerk-fill-selected-raised: var(--effwerk-theme-fill-selected-raised, light-dark(var(--effwerk-fill-selected), #444444));
    /* 中灰底：下拉 / 日历 / 菜单的选中项。原先几档只差一两级的灰（标签 #E3E3E3、分隔线 #E0E0E0、
       行内图标按钮 #E7E7E7）肉眼分不出，并到这一档 */
    --effwerk-fill-selected: var(--effwerk-theme-fill-selected, light-dark(#e5e5e5, #3a3a3a));
    --effwerk-fill-tag: var(--effwerk-fill-selected);     /* 「每月 1 日」标签、上传的文件行 */
    --effwerk-fill-button: var(--effwerk-theme-fill-button, var(--effwerk-fill-selected));  /* 表格行内图标按钮、页签 */
    /* 文字按钮 effwerk-button 的 outline 档（功能按钮：查看详情、发送测试这类）的底。和只读字段（fill-input）、
       可编辑的输入框（field）都要一眼分得开（组件库修订 448，用户定）：浅色白底，深色比只读字段 #2a2a2a 亮两档 */
    --effwerk-fill-button-outline: var(--effwerk-theme-fill-button-outline, light-dark(#ffffff, #4a4a4a));
    --effwerk-fill-header: var(--effwerk-theme-fill-header, light-dark(#cacaca, #474747));   /* 表头 */
    /* 按下 / 启用中的图标按钮（图片上传的「编辑图片」那种开关式按钮）。
       比默认底（--effwerk-fill-button）深两档才看得出「它现在是开着的」—— 同色系里差一点点等于没变 */
    --effwerk-fill-pressed: var(--effwerk-theme-fill-pressed, var(--effwerk-fill-header));
    --effwerk-field: var(--effwerk-theme-field, light-dark(#fcfcfc, #181818));         /* 输入框填充 */
    /* 滚动条滑块。比表头的 #CACACA 略深一点点，在白底浮层上看得见又不抢戏 */
    /* 滑块的颜色。原生那档（theme.js 的 scrollbar）只用得上第一个，
       自己画的那根（effwerk-scroll）两个都用：平时 thumb，指针压上去换 hover 那档。 */
    --effwerk-scrollbar-thumb: var(--effwerk-theme-scrollbar-thumb, light-dark(#c4c4c4, #474747));
    --effwerk-scrollbar-thumb-hover: var(--effwerk-theme-scrollbar-thumb-hover, light-dark(#a8a8a8, #5c5c5c));

    /* ── 边框 ── */
    /* 可点击的控件都有 1px 描边，不可点击的（标签、只读字段）没有 */
    --effwerk-border: var(--effwerk-theme-border, light-dark(#dddddd, #353535));        /* 浅描边：下拉框、卡片、分隔 */
    --effwerk-border-button: var(--effwerk-theme-border-button, var(--effwerk-border));  /* 卡片上的浅底按钮：effwerk-date-picker 的 pill、新建 */
    --effwerk-fill-stepper: var(--effwerk-border);   /* 日期步进器的底 */
    --effwerk-border-soft: var(--effwerk-theme-border-soft, light-dark(var(--effwerk-fill-selected), #2c2c2c)); /* 列表里的细分隔线、图块的描边 */
    --effwerk-border-input: var(--effwerk-theme-border-input, light-dark(#999999, #6a6a6a));  /* 备注输入框、复选框 */
    --effwerk-border-button-strong: var(--effwerk-theme-border-button-strong, light-dark(#d2d2d2, #424242)); /* 表格行内的图标按钮 */
    /* effwerk-button outline 档的描边（组件库修订 448）：浅色同 border-input 的深度，深色再亮一点，配 fill-button-outline */
    --effwerk-border-button-outline: var(--effwerk-theme-border-button-outline, light-dark(#999999, #7a7a7a));
    --effwerk-border-strong: var(--effwerk-theme-border-strong, light-dark(#95989a, #6f7072)); /* effwerk-date-picker 的浮层 */
    /* 输入框聚焦、复选框选中 / 悬停。用更深的灰而不是品牌蓝：界面上的描边一水儿是灰的，
       蓝色不是同一个色系，跳出来太扎眼。
       比默认描边（--effwerk-border、--effwerk-input-border）都深，默认态下看得出变化。
       ⚠ **和 --effwerk-text 同值，但故意不做成它的别名**：别名在每个组件的 :host 上现算，
       页面在元素上改 --effwerk-text（框架页面账号编辑里绿 / 红 / 灰的权限复选框就是这么给标签上色的）
       会把聚焦框和选中的方块一起染掉。 */
    --effwerk-border-focus: var(--effwerk-theme-border-focus, light-dark(#444444, #d8d8d8));

    /* ── 文字 ── */
    --effwerk-text: var(--effwerk-theme-text, light-dark(#444444, #d8d8d8));          /* 正文 */
    --effwerk-text-label: var(--effwerk-theme-text-label, light-dark(#555555, #c2c2c2));    /* 字段名 */
    /* 次要文字：说明、空态、表头字、条数。原先表头 #636363、条数 #666666、说明 #686868 三档，
       并成这一档 */
    --effwerk-text-muted: var(--effwerk-theme-text-muted, light-dark(#666666, #9c9c9c));
    --effwerk-text-header: var(--effwerk-text-muted);  /* 表头文字 */
    /* 卡片头 pill 上的条数（筛选 pill、多选入口、表格读数那一格）：16px 的数字，比正文浅一档 */
    --effwerk-text-count: var(--effwerk-text-muted);
    --effwerk-text-placeholder: var(--effwerk-theme-text-placeholder, light-dark(#aaaaaa, #6c6c6c));
    /* effwerk-button outline 档的字（组件库修订 448）：浅色同正文，深色压在 #4a4a4a 上再白一点 */
    --effwerk-text-button-outline: var(--effwerk-theme-text-button-outline, light-dark(#444444, #f0f0f0));
    --effwerk-text-inverse: var(--effwerk-surface);  /* 深底上的字：提示气泡、选中的复选框 */
    /* 实心彩色底（绿 / 红 / 灰的按钮、圆按钮、步骤的圆点、图片上的角标）上的字。
       浅色下是 text-inverse 的别名（和修订之前一样，在元素上覆盖 text-inverse 照旧管用）；
       深色下 text-inverse 跟着 surface 变成深灰，压在绿底上看不清，所以拆开、固定白字 */
    --effwerk-text-on-fill: var(--effwerk-theme-text-on-fill, light-dark(var(--effwerk-text-inverse), #ffffff));
    --effwerk-icon: var(--effwerk-theme-icon, light-dark(#777777, #a3a3a3));          /* 图标 */

    /* ── 状态色与焦点 ── */
    --effwerk-green: var(--effwerk-theme-green, light-dark(#00bf5c, #1ec46c));
    --effwerk-red: var(--effwerk-theme-red, light-dark(#ff1010, #ff5c5c));
    --effwerk-grey: var(--effwerk-theme-grey, #8b8b8b);
    /* 另外几种状态色（使用方要的：状态多于绿 / 红 / 灰时，菜单、快速筛选选项前的圆点和页面里的状态点用同一套，不再照抄图表的系列色）：
       取 effwerk-chart 的系列色（深浅两档都调过对比度；深色一档随修订（178）提亮，修订（179））；只用来画圆点这类小色块，不做大面积的底 */
    --effwerk-yellow: var(--effwerk-theme-yellow, light-dark(#eda100, #dd9301));
    --effwerk-blue: var(--effwerk-theme-blue, light-dark(#0083d0, #43abff));
    --effwerk-orange: var(--effwerk-theme-orange, light-dark(#eb6834, #fe7643));
    --effwerk-purple: var(--effwerk-theme-purple, light-dark(#6250d6, #9f94fe));
    --effwerk-pink: var(--effwerk-theme-pink, light-dark(#e87ba4, #ff689e));
    /* 深色实心按钮：只有一处用 —— effwerk-round-button 的深色档（时间选择的 ✓）。比 --effwerk-text 深且偏蓝，
       和绿 ✓ 红 ✕ 那两种「表态」区分开：这个只是「就这样」。 */
    --effwerk-ink: var(--effwerk-theme-ink, light-dark(#2f4156, #6f8db0));
    /* 键盘焦点框：只用在两处 —— 共享片段 resetButton 的 button:focus-visible（所有按钮）和 effwerk-scroll 可聚焦时的视口。
       界面上唯一的蓝，正因为扎眼才拿来标「键盘现在在这儿」 */
    --effwerk-brand: var(--effwerk-theme-brand, light-dark(#0083d0, #4aa8f0));

    /* ── 遮罩 / 阴影 ── */
    /* **压在遮罩 / 图片上的那档按钮底色**（图片放大层的 ✕ 和 ← →）：半透明黑，
       底下的东西透出来一点。不透明的深灰压在暗底上看着是一块死板的方块，
       半透明才「浮」在图上面。hover / active 那档加深不透明度 ——
       ⚠ 半透明黑上 filter: brightness() 是没反应的（通道本来就是 0）。 */
    --effwerk-fill-overlay: var(--effwerk-theme-fill-overlay, light-dark(#00000050, #00000070));
    --effwerk-fill-overlay-strong: var(--effwerk-theme-fill-overlay-strong, light-dark(#00000080, #000000a0));
    /* 悬停时压在图片上的一层薄黑（图片上传的图块）：不用 filter（会把里面的提示气泡关进层叠上下文），铺底色 */
    --effwerk-fill-veil: var(--effwerk-theme-fill-veil, light-dark(rgb(0 0 0 / 0.06), rgb(0 0 0 / 0.22)));
    /* 浮层的投影 */
    --effwerk-shadow: var(--effwerk-theme-shadow, 0 2px 10px light-dark(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.6)));
    /* 面板（effwerk-page）的投影：深色下外加一圈 1px 灰边（组件库修订 451，用户在原型里选的方案 A）——
       深色页面底 #121212 盖上遮罩后接近纯黑，黑色投影在上面只能再压暗两三级，面板边界看不出来；
       不提亮面板底色（会拉近面板里字段、按钮的对比）。浅色照旧只有投影（透明的边不占地方）。
       确认气泡压暗面板时那层外面另画的一圈只认深浅（深色画、浅色不画），主题覆盖这一项时不跟着变 */
    --effwerk-shadow-page: var(--effwerk-theme-shadow-page, 0 0 0 1px light-dark(transparent, #3d3d3d), var(--effwerk-shadow));
    /* 不描边的浮层（effwerk-popover 默认：⋮ 菜单、表格行尾菜单、确认以外的小浮层）的投影：前面加一圈 1px 灰边
       （用投影画、不占尺寸，浮层大小、位置两种模式一样）。深色下的亮边是组件库修订（186）加的；
       浅色下原来只有一层淡投影，白色浮层压在白色面板上分不开，组件库修订 306 也描一圈（用户在效果图里选的），
       和悬浮提交块（--effwerk-shadow-floating）同一档：浅色 #d2d2d2、深色 #5a5a5a */
    --effwerk-shadow-raised: var(--effwerk-theme-shadow-raised, 0 0 0 1px light-dark(#d2d2d2, #5a5a5a), var(--effwerk-shadow));
    /* 悬浮提交块（effwerk-form floating）浮起时的投影：两种模式都描一圈 1px 灰边（用户选的）——
       浅色下块和面板都是白底，只靠一层淡投影分不开，滚到块后面的内容和块混在一起；修订 306 起普通浮层（--effwerk-shadow-raised）也是这一圈 */
    --effwerk-shadow-floating: var(--effwerk-theme-shadow-floating, 0 0 0 1px light-dark(#d2d2d2, #5a5a5a), var(--effwerk-shadow));
    /* 确认气泡（effwerk-confirm）：要表态的那一问比别的浮层浮得更高——投影更大更深，
       深色下亮边亮一档、底也比普通浮层亮一档；背后的面板同时压一层 --effwerk-dim */
    --effwerk-shadow-confirm: var(--effwerk-theme-shadow-confirm, 0 0 0 1px light-dark(transparent, #5a5a5a), 0 10px 32px light-dark(rgba(0, 0, 0, 0.24), rgba(0, 0, 0, 0.75)),
      0 2px 6px light-dark(rgba(0, 0, 0, 0.12), rgba(0, 0, 0, 0.5)));
    /* 确认气泡开着时压在所在面板上的那层（effwerk-page 的 .page::after）：只压暗、不模糊，比全局遮罩轻 */
    --effwerk-dim: var(--effwerk-theme-dim, light-dark(rgba(0, 0, 0, 0.16), rgba(0, 0, 0, 0.45)));
    /* 开关滑块那颗白圆：描一圈 + 一点点均匀的散影，不向下偏移（理由见 effwerk-switch 的 .knob） */
    --effwerk-shadow-knob: var(--effwerk-theme-shadow-knob, 0 0 0 1px light-dark(rgb(0 0 0 / 0.06), rgb(0 0 0 / 0.3)), 0 0 2px light-dark(rgb(0 0 0 / 0.12), rgb(0 0 0 / 0.4)));
    /* 悬停「压深一档」时混进去的颜色：color-mix(in srgb, <底色> 97%, var(--effwerk-shade))。
       浅色下是黑（和修订之前混 black 一样）；深色下底色已经很暗、再混黑看不出变化，改混白、往亮里走一档。
       实心彩色底（绿、红）的描边和悬停照旧混黑：那是「同色压深」，两种模式都成立
       （effwerk-button / effwerk-round-button 的描边、effwerk-filter-status 选中那段的环和悬停、effwerk-switch 打开时的悬停写的 #000000；只有这几处混黑） */
    --effwerk-shade: var(--effwerk-theme-shade, light-dark(#000000, #ffffff));
    /* 和 ./utils/scrim.js 的默认值保持一致 */
    --effwerk-scrim: var(--effwerk-theme-scrim, rgba(0, 0, 0, 0.55));
    /* 遮罩背后的模糊（毛玻璃），同样和 scrim.js 的默认值一致；0 = 只压暗不模糊 */
    --effwerk-scrim-blur: 6px;

    /* ── 尺寸与字体 ── */
    /* **页面边距**：内容区、顶栏、登录 / 初始化卡片、面板到视口那一圈都用它。
       大屏 20（设计稿量的），**窄屏收一半**，见下面那条媒体查询。 */
    --effwerk-edge: 20px;
    --effwerk-radius: 3px;
    /* 全是系统自带字体，不引入任何字体文件。
       苹方排最前，理由是**确定性**：设计稿就是拿它画的，macOS 上中西文全部命中
       苹方 = 和设计稿逐字一致。不用 -apple-system —— 那是个别名，解析成哪个
       SF Pro 变体由系统版本决定，对一个逐像素还原设计稿的项目等于引入一个
       量不了也控制不住的变量。

       macOS   PingFang SC 接中西文（= 设计稿）
       Windows 苹方不存在 → Helvetica Neue 也没有 → Arial 接西文，
               Microsoft YaHei UI / 微软雅黑 接中文
               （YaHei UI 是 Win 8.1 起的版本，西文和数字比老雅黑好，所以排前面）
       Linux   Source Han Sans SC / Noto Sans CJK SC 兜底

       「中文字体不能排最前，会抢走西文」这条通行说法**不适用于苹方**：那条规则
       防的是拉丁字形很差的中文字体（典型就是微软雅黑，它的西文明显偏宽），而
       苹方是苹果按中西文双文种设计的完整字族。Apple 自家中文站正是这么排的：
       SF Pro SC, SF Pro Text, …, PingFang SC, … —— 能覆盖中西文的字体排第一。

       别在最前面加 system-ui 或 "Segoe UI"：Windows 上西文会从 Arial 换成
       Segoe UI，数字明显更宽 —— 实测下拉最长项 +22px、帐期 +16px，
       按文本自适应的控件宽度会全部跑偏，和设计稿的实测值对不上。 */
    /* Arial 那一位写成 var(--effwerk-font-native, Arial)：Android 没有 Arial，下面 registerArialCjk 在根上把它设成
       sans-serif（手机自带的、跟着界面语言走的字体），中文界面的汉字、数字、西文都出自同一个字体，按它自己的度量居中（组件库修订 437）。
       别的系统不设这个变量，就是 Arial；苹方、Helvetica Neue 排在它前面，macOS / iOS 走不到它 */
    --effwerk-font: "PingFang SC", "Helvetica Neue", var(--effwerk-font-native, Arial), "Hiragino Sans GB",
    "Microsoft YaHei UI", "Microsoft YaHei", "Source Han Sans SC", "Noto Sans CJK SC",
    sans-serif;
    /* **一行字靠 line-height: 1 + flex 居中的控件用这一份**（下拉收起态、页签；
       输入框、扫码字段空着显示占位文字时也用它）：
       界面语言是中文 / 日文 / 韩文时（<html lang>，下面那条），--effwerk-font 前面插上 Arial 的别名 effwerk-arial-zh，
       Windows 上把基线挪到汉字居中的位置（为什么见下面 registerArialCjk）；别的语言界面就是 --effwerk-font（Arial 的西文本来就居中）。
       苹方、Helvetica Neue 排在别名前面：macOS / iOS 走不到它，和 --effwerk-font 逐字相同。别名由 registerArialCjk 登记，本文件加载时已调 */
    --effwerk-font-centered: var(--effwerk-font);
  }
  :host(:lang(zh)),
  :host(:lang(ja)),
  :host(:lang(ko)) {
    --effwerk-font-centered: "PingFang SC", "Helvetica Neue", effwerk-arial-zh, var(--effwerk-font);
  }

  /* **窄屏（≤ 700）页面边距收一半**：320 的屏上一圈 20 要吃掉八分之一个屏宽，
     而这一圈本来只是「别让内容贴着视口边」。门槛取 700 —— 和 effwerk-page
     「小屏幕居中」那条是同一个数，两件事在同一档一起发生。

     ⚠ **媒体查询里用不了自定义属性**，所以 700 这个数在 effwerk-page、effwerk-table-card、
     effwerk-notice 和框架页面的 pages/authapi.js、工作台的卡片 main-dashboard.js（方案 accountcenter 的系统状态卡片照它）里各写了一遍（页面边距 --effwerk-edge 的值仍旧
     只在这儿定这一次）。改门槛要一起改，搜 max-width: 700px 找得全。 */
  @media (max-width: 700px) {
    :host {
      --effwerk-edge: 10px;
    }
  }
`,a=Symbol.for("effwerk.arialCjk.v4");function l(){if(globalThis[a]||typeof FontFace>"u"||!document.fonts)return;globalThis[a]=!0;const r=new FontFace("effwerk-arial-zh",'local("Arial"), local("ArialMT")',{ascentOverride:"100.85%",descentOverride:"10.85%"});document.fonts.add(r);const t=document.documentElement.style,f=(o,i)=>new FontFace(o,i).load().then(()=>!0,()=>!1);r.load().catch(async()=>{t.setProperty("--effwerk-line-trim","trim-both"),await f("effwerk-probe-roboto",'local("Roboto"), local("Roboto-Regular")')&&(await f("effwerk-probe-liberation",'local("Liberation Sans"), local("LiberationSans"), local("Arimo"), local("Arimo-Regular")')||t.setProperty("--effwerk-font-native","sans-serif"))})}l();const n=e`
  text-box-trim: trim-both;
  text-box-edge: cap alphabetic;
`,w=e`
  text-box-trim: var(--effwerk-line-trim, none);
  text-box-edge: cap alphabetic;
`,p=e`
  .tip {
    position: absolute;
    /* 只要压过同层的兄弟控件即可；页面级浮层在 900 以上，够不着这里 */
    z-index: 10;
    /* 默认位置：竖向在按钮下方 6（--effwerk-tooltip-top / -bottom 是一对），
       横向在按钮正下方居中（--effwerk-tooltip-left / -shift 是一对），
       竖向位移 --effwerk-tooltip-shift-y 默认 0（开在按钮侧边时配 top: 50% 给 -50% 就是竖直居中，表格选择列那颗 ✕ 就这么开）。
       贴边时由 utils/tooltip.js 量过之后写 data-x / data-y 改掉，见下面那几条 */
    top: var(--effwerk-tooltip-top, calc(100% + 6px));
    bottom: var(--effwerk-tooltip-bottom, auto);
    left: var(--effwerk-tooltip-left, 50%);
    transform: translate(var(--effwerk-tooltip-shift, -50%), var(--effwerk-tooltip-shift-y, 0));
    padding: 5px 8px;
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-text);
    color: var(--effwerk-text-inverse);
    font-family: var(--effwerk-font);
    font-size: 12px;
    line-height: 1;
    white-space: nowrap;
    /* 气泡自己不吃鼠标，否则贴着按钮下沿会把 hover 抢走、闪个不停 */
    pointer-events: none;
    opacity: 0;
    visibility: hidden;
    transition: opacity calc(0.12s * var(--effwerk-motion, 1)), visibility calc(0.12s * var(--effwerk-motion, 1));
    ${n}
  }
  /* 顶层（utils/tooltip.js）：.tip 带 popover="manual"，开着时按算好的视口坐标 fixed 摆着，
     祖先的 overflow 裁不着它。盖掉 popover 的缺省样子（inset 0、margin auto、边框、overflow auto、Canvas 底色由上面的 background 盖） */
  .tip[popover] {
    right: auto;
    margin: 0;
    border: 0;
    overflow: visible;
  }
  /* 要出来之前量默认位置：关着的气泡临时照老样子（绝对定位、按 --effwerk-tooltip-*）排一次版。
     量的时候按透明、不过渡算：这一份会成为进顶层时「之前的样式」，透明才有 0.4s 延迟的淡入（不然一进来就是 1） */
  .tip[popover][data-measure] {
    display: block;
    opacity: 0;
    visibility: hidden;
    transition: none;
  }
  .tip:popover-open {
    position: fixed;
    top: var(--effwerk-tip-y);
    left: var(--effwerk-tip-x);
    bottom: auto;
    transform: none;
  }
  /* 刚进顶层的元素没有「之前的样式」，从透明开始过渡，0.4s 延迟照旧。
     @starting-style 里的声明和平常的一起按优先级排：要压过下面的 button:hover ~ .tip（0,2,1），所以写成 .tip.tip（0,3,0） */
  @starting-style {
    .tip.tip:popover-open {
      opacity: 0;
      visibility: hidden;
    }
  }
  /* 悬停只在真能悬停的设备上给。
     触摸屏没有「悬停」这回事，但点一下之后 :hover 会赖着不走（sticky hover），
     于是手指抬起来 0.4s 气泡自己冒出来、要点别处才消失 —— 看着像点击才有提示。
     hover: none 的设备直接不匹配这条规则，问题从根上没有。
     用 hover / pointer（主输入设备）而不是 any-hover，插着鼠标的平板才走悬停那套。 */
  @media (hover: hover) and (pointer: fine) {
    /* 等一下再出，免得鼠标扫过一排按钮时气泡乱闪 */
    button:hover ~ .tip {
      opacity: 1;
      visibility: visible;
      transition-delay: 0.4s;
    }
    /* 按下去就收掉，别让它压在刚展开的菜单上 */
    button:active ~ .tip {
      opacity: 0;
      visibility: hidden;
      transition-delay: 0s;
    }
  }
  /* 键盘 focus 立刻给，不分设备 —— 原生 title 在这种情况下压根不出现。
     手指点击只会让按钮 focus，不会 focus-visible，所以碰不出气泡。 */
  button:focus-visible ~ .tip {
    opacity: 1;
    visibility: visible;
    transition-delay: 0s;
  }
  /* 同一时间只亮一个：焦点亮着这颗的气泡时鼠标进了旁边另一颗，utils/tooltip.js 给这颗写 data-muted、收起来。
     和上面两条同一档（元素 + 伪类/属性 + 类），写在后面压得过 */
  button ~ .tip[data-muted] {
    opacity: 0;
    visibility: hidden;
    transition-delay: 0s;
  }
`,c=e`
  scrollbar-width: thin;
  /* 两个值分别是滑块和轨道；轨道透明，让浮层自己的底色透出来 */
  scrollbar-color: var(--effwerk-scrollbar-thumb) transparent;
  @media (hover: hover) and (pointer: fine) {
    /* 平时滑块透明 = 看不见，宽度照旧占着 */
    scrollbar-color: transparent transparent;
    /* 指针进到这块（滚轮多半就在这儿滚）或里面有焦点（键盘滚）时现身 */
    &:hover,
    &:focus-within {
      scrollbar-color: var(--effwerk-scrollbar-thumb) transparent;
    }
  }
`,h=e`
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: var(--effwerk-clamp-lines, 2);
  line-clamp: var(--effwerk-clamp-lines, 2);
  overflow: hidden;
  overflow-wrap: anywhere;
  padding-block: 1px;
  margin-block: -1px;
`,b=e`
  display: flex;
  align-items: center;
  line-height: 20px;
  /* **缺省不折行**：框可以窄（实际用过 50 宽的字段），标签折成两三行只会把一排
     字段搞得高低不齐。窄到装不下时由外面那层决定怎么办（flex 的自动最小尺寸
     会把格子撑到标签这么宽，实在放不下就换行）。
     **effwerk-fieldset 的 columns 排版里改成「放不下才折行」**：
     那里同一排字段按行对齐（subgrid），一个标签折成两行，同排的输入框一起往下，
     不再高低不齐 —— 由 fieldset 给这两个变量，别处不用管。 */
  white-space: var(--effwerk-field-label-white-space, nowrap);
  flex-wrap: var(--effwerk-field-label-wrap, nowrap);
  margin-bottom: var(--effwerk-input-label-gap, 2px);
  margin-left: 3px;
  color: var(--effwerk-text-label);
  font-size: 14px;
`,v=e`
  margin-left: 6px;
  color: var(--effwerk-text-placeholder);
  font-size: 12px;
`,u=e`
  margin: 4px 0 0 3px;
  color: var(--effwerk-text-placeholder);
  font-size: 12px;
  line-height: 16px;
`,g=e`
  --effwerk-icon-width: 10px;
  --effwerk-icon-height: 10px;
  margin-right: 4px;
  vertical-align: middle;
`,x=e`
  margin: 4px 0 0 3px;
  color: var(--effwerk-red);
  font-size: 12px;
  line-height: 12px;
`,m=e`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
`,y=e`
  grid-row: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  box-sizing: border-box;
  width: 100%;
  height: 42px;
  padding: 0 10px;
  border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
  border-radius: var(--effwerk-radius);
  background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
  color: var(--effwerk-text);
  font-size: 14px;
  line-height: 20px;
  text-align: left;
  white-space: nowrap;
  cursor: pointer;
`,S=e`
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
  font-size: var(--effwerk-select-font-size, 14px);
  line-height: 1;
  outline: none;
`,A=e`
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
`,C=e`
  .cbox {
    flex: none;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: 18px;
    height: 18px;
    border: 1px solid var(--effwerk-checkbox-border, var(--effwerk-border-input));
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-surface);
  }
  .cbox.on {
    border-color: var(--effwerk-border-focus);
    background: var(--effwerk-border-focus);
  }
  .cbox effwerk-icon {
    color: var(--effwerk-text-inverse);
    --effwerk-icon-width: 16px;
    --effwerk-icon-height: 16px;
  }
  button:disabled .cbox,
  .cbox.off {
    opacity: 0.4;
  }
`,z=e`
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  -webkit-tap-highlight-color: transparent;
`,j=e`
  /* 令牌：一颗胶囊，整体；使用方要改外观用 ::part(token-<v>) */
  .rt-token {
    display: inline-block;
    padding: 0 6px;
    margin: 0 1px;
    border-radius: 999px;
    background: color-mix(in srgb, var(--effwerk-blue) 14%, transparent);
    color: var(--effwerk-blue);
    line-height: 20px;
    white-space: nowrap;
    -webkit-user-select: all;
    user-select: all;
  }
  /* 待办：每项前面一个方框（正文显示里只看、正文编辑里能点） */
  ul.rt-todo {
    list-style: none;
    padding-left: 26px;
  }
  ul.rt-todo > li {
    position: relative;
  }
  ul.rt-todo > li::before {
    content: '';
    position: absolute;
    left: -24px;
    top: 3px;
    width: 14px;
    height: 14px;
    border: 2px solid var(--effwerk-text-muted);
    border-radius: 3px;
    box-sizing: content-box;
  }
  ul.rt-todo > li[data-done]::before {
    background: var(--effwerk-green);
    border-color: var(--effwerk-green);
  }
  ul.rt-todo > li[data-done]::after {
    content: '';
    position: absolute;
    left: -18px;
    top: 5px;
    width: 5px;
    height: 10px;
    border: solid var(--effwerk-text-inverse);
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
  ul.rt-todo > li[data-done] {
    color: var(--effwerk-text-muted);
    text-decoration: line-through;
  }
`,H=e`
  button {
    margin: 0;
    padding: 0;
    border: 0;
    background: none;
    font: inherit;
    color: inherit;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
    /* 触屏不画浏览器默认的点按高亮：iOS 的那层半透明深色按按钮当时的位置画、松手后还留一会儿，
       点开的浮层盖在按钮上时它浮在浮层上面 —— 筛选段的菜单（cover 定位）里当前项只被盖住左半截，像底色宽度不对。
       按下、悬停的反馈由各组件自己的样式给 */
    -webkit-tap-highlight-color: transparent;
  }
  button:disabled {
    cursor: default;
  }
  button:focus-visible {
    outline: 2px solid var(--effwerk-brand);
    outline-offset: 1px;
  }
`,F=e`
  opacity: 0.55;
`,k=Object.freeze({green:"var(--effwerk-green)",red:"var(--effwerk-red)",grey:"var(--effwerk-grey)",yellow:"var(--effwerk-yellow)",blue:"var(--effwerk-blue)",orange:"var(--effwerk-orange)",purple:"var(--effwerk-purple)",pink:"var(--effwerk-pink)"});function O(r){return k[r]??String(r)}const E=e`
  .bone {
    position: relative;
    display: block;
    height: 12px;
    overflow: hidden;
    border-radius: 6px;
    background: var(--effwerk-fill-selected);
    animation: effwerk-bone-in calc(0.15s * var(--effwerk-motion, 1)) 0.2s both;
  }
  .bone::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, transparent, var(--effwerk-fill), transparent);
    opacity: var(--effwerk-motion, 1);
    transform: translateX(-100%);
    animation: effwerk-bone-shine calc(1.4s * var(--effwerk-motion, 1)) 0.35s ease-in-out infinite;
  }
  @keyframes effwerk-bone-in {
    from {
      opacity: 0;
    }
  }
  @keyframes effwerk-bone-shine {
    to {
      transform: translateX(100%);
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .bone::after {
      display: none;
    }
  }
`;export{C as checkMark,h as clampLines,x as fieldError,u as fieldHelp,v as fieldHint,b as fieldLabel,g as fieldRequired,F as lockedBox,z as pickOption,y as pickerBox,l as registerArialCjk,H as resetButton,j as richMarks,c as scrollbar,S as searchInput,A as selectMenu,E as skeleton,O as statusColor,s as tokens,p as tooltip,w as trimLine,n as trimTextBox,m as visuallyHidden};
