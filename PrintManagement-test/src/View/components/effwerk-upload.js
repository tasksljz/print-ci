/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as x,html as n,css as b,repeat as k}from"../lit.js";import{tokens as v,resetButton as $,trimTextBox as y,trimLine as z,fieldLabel as S,fieldHint as E,fieldRequired as D,fieldError as C}from"./theme.js";import{formatSize as g,fileExt as u,usedCount as M,usedSize as R,validateFiles as T,acceptAttr as F}from"./utils/upload.js";import{stateChanged as h}from"./utils/state.js";import{DASH as m}from"./utils/format.js";import{FormControl as A}from"./utils/formControl.js";import"./effwerk-icon.js";import"./effwerk-icon-button.js";import"./effwerk-readout.js";import"./effwerk-popover.js";import"./effwerk-menu.js";import"./effwerk-confirm.js";import{T as o,subscribe as q,unsubscribe as B}from"./utils/i18n.js";const I=new Set(["effwerk-add","effwerk-remove","effwerk-restore","effwerk-reorder","effwerk-note","effwerk-reupload"]),L={format:()=>o("Format not supported"),size:()=>o("File too large"),count:()=>o("Too many files"),total:()=>o("Total size exceeded")},U=400,c=44,w=18;class P extends A(x){static properties={label:{type:String},hint:{type:String},multiple:{type:Boolean,reflect:!0},max:{type:Number},maxSize:{type:Number,attribute:"max-size"},maxTotal:{type:Number,attribute:"max-total"},notes:{type:Boolean,reflect:!0},noteMax:{type:Number,attribute:"note-max"},sortable:{type:Boolean,reflect:!0},editing:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},required:{type:Boolean},disabled:{type:Boolean,reflect:!0},error:{type:String},accept:{attribute:!1},files:{attribute:!1}};static styles=[v,$,b`
      :host {
        display: block;
        font-family: var(--effwerk-font);
        color: var(--effwerk-text);
      }

      /* label 那一行照 effwerk-input：flex 对中线、14px、12px 的补充说明、左缩 3 */
      label {
        display: flex;
        align-items: center;
        margin-bottom: 2px;
        margin-left: 3px;
        color: var(--effwerk-text-label);
        font-size: 14px;
      }
      .hint {
        ${E}
      }

      /* 外框照卡片：1px #DDDDDD、圆角 3、白底；内边距 8，行之间也 8。
         框能拿焦点（tabindex -1：点了框就能 Ctrl+V 粘贴），拿到时不画浏览器的焦点环，键盘焦点才描深一档 */
      .control {
        display: flex;
        flex-direction: column;
        gap: 8px;
        box-sizing: border-box;
        padding: 8px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
      }
      .control:focus {
        outline: none;
      }
      .control:focus-visible {
        border-color: var(--effwerk-border-focus);
      }
      /* 有文件拖在框上：描边换成聚焦那档深灰、底色微微发灰。
         不用虚线框 —— 界面上的虚线只给拖动排序的落点，这个瞬时状态不用它 */
      .control.is-dropping {
        border-color: var(--effwerk-border-focus);
        background: var(--effwerk-fill);
      }

      /* 头部：＋、两行说明、编辑开关、? */
      .head {
        display: flex;
        align-items: center;
        gap: 10px;
      }
      .meta {
        display: flex;
        flex: 1 1 auto;
        flex-direction: column;
        gap: 4px;
        min-width: 0;
      }
      /* 两行都按段折：放得下一行的段不从中间断开（「每个文件最大 50 MB」「2 hinzugefügt」整段换到下一行；
         flex 按段的整段宽决定换不换行），比整行还宽的那一段才在段里折（max-width: 100%），不裁字。
         分隔的 ｜ 画在段的左边、段外（绝对定位），落到行首的那一段的 ｜ 在框外，由 clip-path 裁掉：
         换行后第二行不以一根竖线开头（320 宽德语实测） */
      .count,
      .limit {
        display: flex;
        flex-wrap: wrap;
        column-gap: calc(1em + 12px);
        row-gap: 7px; /* 比段里折行的行距宽，看得出哪里是两段的分界 */
        margin: 0;
        line-height: 1;
        clip-path: inset(-0.5em 0);
      }
      .count {
        font-size: 14px;
      }
      .limit {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }
      .seg {
        position: relative;
        max-width: 100%;
        ${y}
      }
      .sep {
        position: absolute;
        right: calc(100% + 6px);
        color: var(--effwerk-text-placeholder);
      }
      /* 右边两颗按钮（样子由属性给：28 见方带边框）：「编辑文件」在前、「?」最后（用户定），都不被挤小 */
      .edit-toggle,
      .head > effwerk-popover {
        flex: none;
      }

      /* 文件行：灰底，和只读字段一个底色 */
      .files {
        display: flex;
        flex-direction: column;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .file {
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        min-height: 50px;
        padding: 0 8px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-input);
      }
      /* 开了描述、而这一行有描述（或正在写）：折成两排，第一排 [+][类型][文件名]……[⋮]，第二排描述铺满 */
      .file.has-desc {
        flex-wrap: wrap;
        row-gap: 8px;
        padding-block: 8px;
      }
      .file.has-desc .text {
        padding-block: 0;
      }
      .file.has-desc > .desc,
      .file.has-desc > .desc-edit {
        flex: 1 1 100%;
        max-width: 100%;
      }
      /* 行首有手柄时描述跟手柄后面的第一项（类型标签，新加的行是「+」）左边对齐（用户定）：手柄宽 24 + 间距 8 */
      .file.has-handle.has-desc > .desc,
      .file.has-handle.has-desc > .desc-edit {
        flex-basis: calc(100% - 32px);
        max-width: calc(100% - 32px);
        margin-inline-start: 32px;
      }
      /* 这次新加的：名字前面一个 + */
      .plus {
        color: var(--effwerk-text-muted);
        font-size: 14px;
        line-height: 1;
      }
      .badge {
        flex: none;
        padding: 8px;
        border-radius: 3px;
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 1;
      }
      .text {
        display: flex;
        flex: 1 1 0;
        min-width: 0;
        padding-block: 8px;
      }
      /* 文件名最多折两行（窄屏不再只剩四五个字），再长省略号；整串字母没空格的也能断。
         两行时不裁行盒（trimLine 裁到大写字母高度，配 overflow: hidden 会削掉汉字顶部） */
      .name {
        display: -webkit-box;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
        overflow: hidden;
        min-width: 0;
        font-size: 14px;
        line-height: 1.3;
        overflow-wrap: anywhere;
      }
      /* 出错 / 标了删除的那行，名字压暗一档：这条要么没传上去、要么就要没了；标了删除的再划掉 */
      .file.is-error .name,
      .file.is-removed .name {
        color: var(--effwerk-text-placeholder);
      }
      .file.is-removed .name {
        text-decoration: line-through;
      }
      .actions {
        display: flex;
        flex: none;
        align-items: center;
        gap: 6px;
      }
      /* 确认气泡、文件信息浮层的锚点：叠在 ⋮ 上的一个空格子。收着时不接指针（点的还是 ⋮）；
         **开着时接**：浮层里的面板跟着它继承 pointer-events，不还回来的话 ✕、✓ 点不到，
         那一下穿过去落在底下的 ⋮ 上、菜单又开出来（原型在 iPhone 上就是这样） */
      .actions.has-menu {
        position: relative;
      }
      .ghost {
        position: absolute;
        inset-block-start: 0;
        inset-inline-end: 0;
        width: 36px;
        height: 36px;
        pointer-events: none;
      }
      .ghost[open] {
        pointer-events: auto;
      }
      .ghost-anchor {
        display: block;
        width: 36px;
        height: 36px;
      }

      /* 进度条：轨 6 高、绿条，右边固定 120 宽，不跟着名字挤 */
      .bar {
        flex: none;
        overflow: hidden;
        width: 120px;
        height: 6px;
        border-radius: 3px;
        background: var(--effwerk-fill-stepper);
      }
      .bar > i {
        display: block;
        height: 100%;
        border-radius: 3px;
        background: var(--effwerk-green);
        transition: width calc(0.2s * var(--effwerk-motion, 1)) ease;
      }

      /* 出错：一块淡红底 + 红字，后面跟（重试、）✕，留在第一排右边、和 ⋮ 同一个位置（用户定）。
         淡红是把 --effwerk-red 兑淡的（color-mix），不另开一个色号。
         话写短（「格式不支持」「上传未完成」）；外面给的长话在块里折行，块最多占这一排的 65%，名字照样留在左边。
         重试和 ✕ 的框 32、中间隔 8（两个图标之间约 20），手机上不容易点错（用户） */
      .error {
        display: flex;
        flex: 0 1 auto;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        min-width: 0;
        max-width: 65%;
        padding: 2px 2px 2px 10px;
        border-radius: var(--effwerk-radius);
        background: color-mix(in srgb, var(--effwerk-red) 12%, var(--effwerk-surface));
        color: var(--effwerk-red);
        font-size: 14px;
      }
      .error > span {
        flex: 1 1 auto;
        min-width: 0;
        line-height: 1.4;
        overflow-wrap: anywhere;
      }
      .error effwerk-icon-button {
        flex: none;
        /* 红块里的按钮不要悬停底色 —— 灰底压在浅红上会脏，反馈交给指针和提示气泡 */
        --effwerk-icon-button-hover: transparent;
      }

      /* 「撤销删除」照图片上传叠在图上的那颗：深底白字 + 撤销图标，浅色、深色都一样，最醒目
         （这条还在、提交后才删，要人看见）；满了撤不回时只写一句淡字 */
      button.undo {
        display: inline-flex;
        flex: 0 1 auto;
        min-width: 38px;
        overflow: hidden;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        height: 38px;
        padding: 0 14px 0 10px;
        border-radius: var(--effwerk-radius);
        background: rgba(20, 20, 20, 0.92);
        color: #ffffff;
        font-size: 14px;
        white-space: nowrap;
        cursor: pointer;
      }
      button.undo effwerk-icon {
        flex: none;
        color: #ffffff;
      }
      button.undo span {
        overflow: hidden;
      }
      /* 放不下文字（#fitUndo 量出来的）：只画图标，名字在提示气泡里 */
      button.undo.compact {
        justify-content: center;
        padding: 0 9px;
      }
      button.undo.compact span {
        display: none;
      }
      /* 标了删除的那一行，文件名至少留几个字，不让「撤销删除」把它挤没 */
      .file.is-removed .text {
        min-width: min(5em, 40%);
      }
      @media (hover: hover) and (pointer: fine) {
        button.undo:hover {
          background: #000000;
        }
      }
      button.undo:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 1px;
      }
      .removed-note {
        flex: 0 1 auto;
        min-width: 0;
        overflow: hidden;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        text-overflow: ellipsis;
        white-space: nowrap;
      }

      /* 描述：一排灰字（长了省略号，悬停看全文）；编辑时是一个 38 高的实线输入框，框里提示「添加描述」 */
      .desc {
        overflow: hidden;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 1.3;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .desc-input {
        /* 界面整体是 user-select: none（index.html 根上那条），能打字的地方要还回来 */
        -webkit-user-select: text;
        user-select: text;
        box-sizing: border-box;
        width: 100%;
        height: 38px;
        margin: 0;
        padding: 0 10px;
        border: 1px solid var(--effwerk-border-input);
        border-radius: var(--effwerk-radius);
        outline: none;
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        color: var(--effwerk-text);
        font-family: inherit;
        font-size: 14px;
      }
      .desc-input::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      .desc-input:focus {
        border-color: var(--effwerk-border-focus);
      }
      /* 输入框 + 点别处时问「保存描述的修改？」的气泡（贴在框的右下角，不盖住刚写的字） */
      .desc-edit {
        position: relative;
        display: block;
      }
      .desc-edit .ghost {
        inset-block-start: auto;
        inset-block-end: 0;
        height: 38px;
      }
      .desc-edit .ghost-anchor {
        height: 38px;
      }

      /* 拖动排序：手柄在行首、不画底色（用户定：同表格 reorder-handle="start" 的手柄，plain 图标）；
         挪不了的行（红行、标了删除、上传中）留同宽的空位，类型标签照样对齐。拖起来的那行藏起（还在 DOM 里），落点一个虚线框，
         一张小卡跟着手指走 */
      .handle {
        display: inline-flex;
        flex: none;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 32px;
        color: var(--effwerk-text);
      }
      .handle.grip {
        cursor: grab;
        touch-action: none;
        -webkit-touch-callout: none;
        user-select: none;
      }
      .files > li.is-dragging {
        display: none;
      }
      .files > li.placeholder {
        box-sizing: border-box;
        border: 2px dashed var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-fill-hover);
      }
      .drag-preview {
        position: fixed;
        z-index: 30;
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        height: 44px;
        padding: 0 8px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        box-shadow: var(--effwerk-shadow);
        color: var(--effwerk-text);
        font-size: 14px;
        opacity: 0.92;
        pointer-events: none;
        transform: translateY(-50%);
      }
      .drag-preview .name {
        display: block;
        white-space: nowrap;
        text-overflow: ellipsis;
      }

      /* 两个浮层（支持格式 / 文件信息）：长相照下拉展开态 —— 1px #DDDDDD + 底 #FCFCFC */
      .panel {
        box-sizing: border-box;
        padding: 10px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-field);
      }
      /* 标题栏分成左右两区，两区之间 space-between —— 分区之后位置由结构决定，
         左边以后要加东西（副标题、状态点）也不用再动 ✕ 的位置。 */
      .panel-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        /* 和下面两块内容同一个上限（格式那片 260、文件信息那三个框 260）——
           不封的话浮层是 max-content，长标题会把整个面板撑宽，标题上那条省略号永远轮不到生效 */
        max-width: var(--effwerk-upload-panel-max, 260px);
        margin-bottom: 10px;
        font-size: 14px;
        line-height: 1;
      }
      .panel-head .side {
        display: flex;
        align-items: center;
        gap: 2px;
      }
      /* 左边（图标 + 标题）让它缩：flex 子项缺省 min-width: auto，不给 0 的话标题再长也挤不出省略号；右边那颗 ✕ 不缩 */
      .panel-head .side:first-child {
        min-width: 0;
      }
      .panel-head .side:last-child {
        flex: none;
      }
      /* 标题：墨迹和左边的图标对齐（行高 1）、长了能省略、笔画不被切 ——
         行高 1 的框只有 14 高，所以只横向裁、纵向不裁，西文降部有地方待。
         本机没有 Arial（Android、Linux）时才裁行盒（theme.js 的 trimLine） */
      .panel-head .title {
        ${z}
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      .panel-head effwerk-icon {
        flex: none;
        color: var(--effwerk-text);
      }
      /* 「?」贴着框的右上角：提示气泡（100 宽）居中的话往右探出框 6，窄屏上把整页撑出横滚
         （藏着的气泡也算进可滚动宽度）。**往哪边探不出去就往哪边开**：右对齐、向左长 */
      effwerk-icon-button[icon='help'] {
        --effwerk-tooltip-left: 100%;
        --effwerk-tooltip-shift: -100%;
      }
      .formats {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      /* 「?」浮层（上传说明）：上限是两列的 effwerk-readout（同文件信息浮层），下面「支持格式」一组标签 */
      .rules {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
      }
      .formats-block {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      .formats-label {
        ${S}
      }
      .chip {
        padding: 5px 8px;
        border-radius: 2px;
        background: var(--effwerk-fill-tag);
        color: var(--effwerk-text);
        font-size: 13px;
        line-height: 1;
      }
      .info {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: var(--effwerk-upload-panel-max, 260px);
      }
      .info-row {
        display: flex;
        gap: 10px;
      }
      .info-row > * {
        flex: 1 1 0;
        min-width: 0;
      }

      :host([readonly]) .control {
        background: var(--effwerk-surface);
      }
      /* 只读而一个文件都没有：框里一行淡字，不留空框（同 effwerk-media-upload 的 .empty-hint） */
      .empty-hint {
        margin: 0;
        padding: 6px 2px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }

      /* ── 表单那一套：必填 ✳、错误态、禁用 ──
         ✳ 同 effwerk-input：画布 14 得到 10 的字形，外框锁 10 × 10 */
      .required {
        ${D}
      }
      /* 错误态：红框 + 框下面一行 12px 红字，同 effwerk-input 一份规格 */
      .control.is-error {
        border-color: var(--effwerk-red);
      }
      /* 叫 form-error 不叫 error：.error 已经是文件行上那块红色提示的名字 */
      .form-error {
        ${C}
      }
      /* 禁用（自己的 disabled、effwerk-form 提交中锁住、外面禁用的 fieldset）：整块压暗、
         里面的按钮一个都点不了（模板上给了 inert） */
      :host([disabled]) .control,
      :host(:disabled) .control {
        opacity: 0.55;
      }
    `];#b;get#s(){return this.#b}set#s(e){const t=this.#b;this.#b=e,h(this,"#dropping",t,e)}#k=null;get#l(){return this.#k}set#l(e){const t=this.#k;this.#k=e,h(this,"#menuInfo",t,e)}#v=null;get#d(){return this.#v}set#d(e){const t=this.#v;this.#v=e,h(this,"#menuConfirm",t,e)}#$=null;get#n(){return this.#$}set#n(e){const t=this.#$;this.#$=e,h(this,"#descAsk",t,e)}#y="";#z=null;get#i(){return this.#z}set#i(e){const t=this.#z;this.#z=e,h(this,"#descEditing",t,e)}#S=null;get#e(){return this.#S}set#e(e){const t=this.#S;this.#S=e,h(this,"#drag",t,e)}constructor(){super(),this.label="",this.hint="",this.multiple=!1,this.max=0,this.maxSize=0,this.maxTotal=0,this.notes=!1,this.noteMax=100,this.sortable=!1,this.editing=!1,this.readonly=!1,this.required=!1,this.disabled=!1,this.error="",this.accept=[],this.files=[],this.#s=!1;for(const e of["effwerk-open","effwerk-close","effwerk-select","effwerk-confirm","effwerk-cancel"])this.addEventListener(e,t=>t.stopPropagation())}connectedCallback(){super.connectedCallback(),q(this),this.#A.observe(this)}disconnectedCallback(){super.disconnectedCallback(),B(this),this.#A.disconnect(),this.#e&&this.#R()}#f=null;#E=!1;#c=null;#u=null;#T=0;get#r(){const e=this.formValue.length;return!this.multiple&&e>=1||this.max>0&&e>=this.max}get#m(){return!this.multiple||this.readonly?!1:this.sortable||this.notes||this.files.some(e=>e.status!=="error"&&e.status!=="uploading"&&!e.removed&&this.#C(e).includes("remove"))}get#h(){return this.editing&&this.#m}willUpdate(e){super.willUpdate?.(e),this.editing&&!this.#m&&(this.editing=!1),this.#i!=null&&(!this.notes||this.#h||!this.files.some(i=>i.id===this.#i))&&(this.#i=null,this.#n=null);const t=this.renderRoot?.querySelector?.(".head"),s=this.renderRoot?.activeElement;if(!t||!s||!t.contains(s)||!(this.readonly||this.#r))return;const r=new Set((e.get("files")??[]).map(i=>i.id));this.#f=this.files.filter(i=>!r.has(i.id)).map(i=>i.id)}updated(e){if(this.#f&&this.#V(),this.#c!=null){const t=this.#a(this.#c)?.querySelector(".actions effwerk-icon-button");this.#c=null,t&&Promise.resolve(t.updateComplete).then(()=>t.focus())}if(this.#u!=null&&e.has("files")){const t=this.#a(this.#u);this.#u=null;const s=!this.renderRoot.activeElement&&(document.activeElement===document.body||document.activeElement===this),r=t?.querySelector("button.undo, .actions effwerk-icon-button");s&&r&&Promise.resolve(r.updateComplete).then(()=>r.focus())}if(this.#E&&e.has("files")){this.#E=!1;const t=new Set((e.get("files")??[]).map(r=>r.id)),s=this.files.find(r=>!t.has(r.id));s&&this.#a(s.id)?.scrollIntoView({block:"nearest"})}this.#F()}#F(){for(const e of this.renderRoot?.querySelectorAll("button.undo")??[]){e.classList.remove("compact");const t=e.querySelector("span");t&&t.scrollWidth>t.clientWidth+1&&e.classList.add("compact")}}#A=new ResizeObserver(()=>this.#F());#a(e){return this.renderRoot?.querySelector(`.files > .file[data-id="${CSS.escape(String(e))}"]`)}#q(e=[]){const t=[...this.renderRoot?.querySelectorAll(".files > .file")??[]],s=new Set(this.formValue.map(i=>String(i.id))),r=[...t.filter(i=>e.map(String).includes(i.dataset.id)).reverse(),...t.filter(i=>s.has(i.dataset.id)),...t];for(const i of r){const l=i.querySelector("effwerk-icon-button, button");if(l)return l}return null}#V(){if(!(!this.renderRoot.activeElement&&(!document.activeElement||document.activeElement===document.body))){this.#f=null;return}const t=this.#q(this.#f);t&&(this.#f=null,Promise.resolve(t.updateComplete).then(()=>t.focus()))}#t(e,t){I.has(e)&&(this.error=""),this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}get formValue(){return(this.files??[]).filter(e=>!e.removed&&e.status!=="error").map(({removed:e,...t})=>t)}set formValue(e){this.files=e??[]}get formCustomValidity(){return(this.files??[]).some(e=>!e.removed&&e.status==="uploading")?o("Files are still uploading"):""}formDataEntries(e){return e.map(t=>t.file).filter(t=>t instanceof File)}#G(){this.readonly||this.isDisabled||this.renderRoot.querySelector('input[type="file"]')?.click()}focus(e){if(this.readonly)return;const t=this.renderRoot?.querySelector(".head .add");t?t.focus(e):this.#q()?.focus(e)}#Y(e){const t=[...e.target.files];e.target.value="",this.#D(t)}#D(e,t=[]){if(!e.length&&!t.length||this.readonly||this.#r)return;const s=this.multiple?this.files.filter(a=>!a.removed):[],{accepted:r,rejected:i}=T(e,{files:s,multiple:this.multiple,max:this.max,maxSize:this.maxSize,maxTotal:this.maxTotal,accept:this.accept}),l=[...t,...i];let d=this.multiple?this.files:this.files.filter(a=>a.status!=="error");l.length&&(d=[...l.map(({file:a,error:f,reason:p})=>({id:`rejected-${Date.now()}-${Math.random().toString(36).slice(2,7)}`,name:a.name,size:a.size,status:"error",error:L[p]?.()??f})),...d]),this.#E=!0,d!==this.files&&(this.files=d),l.length&&this.#t("effwerk-reject",{rejected:l}),r.length&&this.#t("effwerk-add",{files:r,replace:!this.multiple})}#g(e){this.#B(e),this.#t("effwerk-remove",{id:e.id})}#X(e){this.#B(e),this.#t("effwerk-restore",{id:e.id})}#B(e){const t=this.renderRoot?.activeElement;t&&this.#a(e.id)?.contains(t)&&(this.#u=e.id)}#W(e){this.files=this.files.filter(t=>t!==e),this.#t("effwerk-dismiss",{id:e.id})}#I(e){return[...e.dataTransfer?.types??[]].includes("Files")}#Z(e){if(!(this.readonly||this.isDisabled||!this.#I(e))){if(e.preventDefault(),this.#r){e.dataTransfer.dropEffect="none",this.#s=!1;return}e.dataTransfer.dropEffect="copy",this.#s=!0}}#J(e){e.currentTarget.contains(e.relatedTarget)||(this.#s=!1)}#K(e){if(this.readonly||this.isDisabled||!this.#I(e)||(e.preventDefault(),this.#s=!1,this.#r))return;const s=[...e.dataTransfer.items??[]].map(a=>a.kind==="file"?a.webkitGetAsEntry?.():null).filter(a=>a?.isDirectory),r=new Set(s.map(a=>a.name)),i=[...e.dataTransfer.files],l=i.filter(a=>!r.has(a.name)),d=i.filter(a=>r.has(a.name)).map(a=>({file:a,error:o("Folders are not supported")}));this.#D(l,d)}#Q(e){if(this.readonly||this.isDisabled)return;const t=e.composedPath()[0];if(t instanceof HTMLElement&&(t.matches("input, textarea")||t.isContentEditable))return;const s=[...e.clipboardData?.files??[]];s.length&&(e.preventDefault(),this.#D(s))}#C(e){return e.actions?e.actions:this.readonly?["download","info"]:e.added?["remove","info"]:["remove","download","info"]}#ee(){const e=M(this.files),t=this.files.filter(d=>d.added&&d.status!=="error").length,s=this.files.filter(d=>d.removed).length,r=R(this.files),i=this.multiple?o("@{n} in total",{n:e}):"",l=this.multiple&&r?[o("File size @{size}",{size:g(r).replace(" "," ")})]:[];return n`
      <div class="head">
        ${this.#r?"":n`<effwerk-icon-button
              class="add"
              icon="add_2"
              tone="quiet"
              size="38"
              label=${o("Add files")}
              @click=${this.#G}
            ></effwerk-icon-button>`}
        <div class="meta">
          ${i?n`
                <p class="count">
                  <span class="seg">${i}</span>${t?n`<span class="seg"><span class="sep">｜</span>${o("@{n} files added",{n:t})}</span>`:""}${s?n`<span class="seg"><span class="sep">｜</span>${o("@{n} files removed",{n:s})}</span>`:""}
                </p>
              `:""}
          ${l.length?n`<p class="limit">
                ${l.map((d,a)=>n`<span class="seg">${a?n`<span class="sep">｜</span>`:""}${d}</span>`)}
              </p>`:""}
        </div>
        ${this.#te()} ${this.accept?.length||this.#M().length?this.#ie():""}
      </div>
    `}#te(){return this.#m?n`<effwerk-icon-button
      class="edit-toggle"
      icon="app_registration"
      size="28"
      icon-size="20"
      ?pressed=${this.editing}
      label=${this.editing?o("Stop editing"):o("Edit files")}
      @click=${()=>this.editing=!this.editing}
    ></effwerk-icon-button>`:""}#M(){const e=t=>`${t} MB`;if(!this.multiple){const t=this.maxSize||this.maxTotal;return t?[[o("Max file size"),e(t)]]:[]}return[...this.maxSize?[[o("Max size per file"),e(this.maxSize)]]:[],...this.maxTotal?[[o("Max total size"),e(this.maxTotal)]]:[],...this.max>0?[[o("Max number of files"),String(this.max)]]:[]]}#ie(){return n`
      <effwerk-popover placement="cover-end">
        <effwerk-icon-button
          slot="anchor"
          class="help"
          icon="help"
          size="28"
          icon-size="18"
          label=${o("Upload information")}
        ></effwerk-icon-button>
        <div class="panel">
          ${this.#L("help",o("Upload information"))}
          <div class="info">
            ${this.#M().length?n`<div class="rules">
                  ${this.#M().map(([e,t])=>n`<effwerk-readout label=${e} .value=${t}></effwerk-readout>`)}
                </div>`:""}
            ${this.accept?.length?n`<div class="formats-block">
                  <span class="formats-label">${o("Supported formats")}</span>
                  <div class="formats">
                    ${this.accept.map(e=>n`<span class="chip">${String(e).toUpperCase()}</span>`)}
                  </div>
                </div>`:""}
          </div>
        </div>
      </effwerk-popover>
    `}#se(e){return n`
      <effwerk-popover
        class="ghost"
        placement="cover-end"
        .open=${this.#l===e.id}
        @effwerk-close=${()=>{this.#l===e.id&&(this.#l=null,this.#U())}}
      >
        <span slot="anchor" class="ghost-anchor"></span>
        <div class="panel">
          ${this.#L("info_i",o("File information"))}
          <div class="info">
            <effwerk-readout label=${o("File name")} .value=${e.name??""} multiline></effwerk-readout>
            <div class="info-row">
              <effwerk-readout label=${o("File size")} .value=${g(e.size)}></effwerk-readout>
              <effwerk-readout label=${o("File type")} .value=${e.ext||u(e.name)}></effwerk-readout>
            </div>
          </div>
        </div>
      </effwerk-popover>
    `}#L(e,t){return n`
      <div class="panel-head">
        <div class="side">
          <effwerk-icon name=${e}></effwerk-icon>
          <span class="title">${t}</span>
        </div>
        <div class="side">${this.#re()}</div>
      </div>
    `}#re(){return n`
      <!-- 和页面标题栏那颗 ✕ 一模一样：tone=plain + icon-size 24（close.svg 是 24 档，画出来正好 14 的 ✕） -->
      <effwerk-icon-button
        icon="close"
        tone="plain"
        icon-size="24"
        label=${o("Close")}
        @click=${e=>e.currentTarget.closest("effwerk-popover")?.hide()}
      ></effwerk-icon-button>
    `}#oe(e){if(e.status==="uploading"){const r=Math.round(Math.min(1,Math.max(0,e.progress??0))*100);return n`
        <div
          class="bar"
          role="progressbar"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow=${r}
          aria-label=${o("Upload progress of @{name}",{name:e.name})}
        >
          <i style=${"width:"+r+"%"}></i>
        </div>
      `}if(e.removed)return this.#r?n`<span class="removed-note" title=${o("Deleted on submit")}>${o("Deleted on submit")}</span>`:n`<button type="button" class="undo" aria-label=${o("Undo deletion")} title=${o("Undo deletion")} @click=${()=>this.#X(e)}>
            <effwerk-icon name="undo" .size=${20}></effwerk-icon><span>${o("Undo deletion")}</span>
          </button>`;if(e.status==="error")return n`
        <div class="error">
          <span>${e.error}</span>
          ${e.retry?n`<effwerk-icon-button
                icon="refresh"
                tone="plain"
                size="32"
                icon-size="20"
                label=${o("Retry")}
                @click=${()=>this.#t("effwerk-reupload",{id:e.id})}
              ></effwerk-icon-button>`:""}
          <effwerk-icon-button
            icon="close"
            tone="plain"
            size="32"
            icon-size="14"
            label=${o("Remove file")}
            @click=${()=>this.#W(e)}
          ></effwerk-icon-button>
        </div>
      `;if(this.#h)return this.#ce(e);const t=this.#C(e),s=this.#ne(e,t);return s.length?this.#ae(e,t,s):""}#ne(e,t){if(e.actions&&!e.actions.length)return[];const s=!this.#m;return[...s&&this.notes&&!this.readonly?[{value:"note",label:o("Edit description")}]:[],...t.includes("download")?[{value:"download",label:o("Download")}]:[],...t.includes("info")?[{value:"info",label:o("File information")}]:[],...s&&t.includes("remove")?[{value:"remove",label:o("Delete")}]:[]]}#ae(e,t,s){return n`
      <div class="actions has-menu">
        <effwerk-menu .items=${s} @effwerk-select=${r=>this.#de(r,e)}>
          <effwerk-icon-button
            slot="anchor"
            icon="more_vert"
            size="36"
            icon-size="20"
            label=${o("More actions")}
            @click=${this.#le}
          ></effwerk-icon-button>
        </effwerk-menu>
        ${e.added&&t.includes("remove")?n`<effwerk-confirm
              class="ghost"
              message=${o("Delete this file?")}
              .open=${this.#d===e.id}
              @effwerk-confirm=${()=>this.#g(e)}
              @effwerk-close=${()=>{this.#d===e.id&&(this.#d=null,this.#U())}}
              ><span slot="anchor" class="ghost-anchor"></span
            ></effwerk-confirm>`:""}
        ${t.includes("info")?this.#se(e):""}
      </div>
    `}#le={capture:!0,handleEvent:e=>{performance.now()>=this.#T||(e.stopPropagation(),e.preventDefault())}};#U(){this.#T=performance.now()+U}#de(e,t){const s=e.detail.value;setTimeout(()=>{this.isConnected&&(s==="download"?this.#t("effwerk-download",{id:t.id}):s==="info"?this.#l=t.id:s==="note"?this.#fe(t):s==="remove"&&(t.added?this.#d=t.id:this.#g(t)))},0)}#fe(e){this.#i=e.id,this.updateComplete.then(()=>{const t=this.#a(e.id)?.querySelector(".desc-input");t?.focus(),t?.setSelectionRange(t.value.length,t.value.length)})}#ce(e){const t=this.#C(e).includes("remove");return n`<div class="actions">
      ${t&&e.added?n`<effwerk-confirm message=${o("Delete this file?")} @effwerk-confirm=${()=>this.#g(e)}>
            <effwerk-icon-button slot="anchor" icon="delete" size="36" icon-size="20" label=${o("Delete")}></effwerk-icon-button>
          </effwerk-confirm>`:t?n`<effwerk-icon-button
              icon="delete"
              size="36"
              icon-size="20"
              label=${o("Delete")}
              @click=${()=>this.#g(e)}
            ></effwerk-icon-button>`:""}
    </div>`}#he(e){return!this.#h||!this.sortable?"":e.status==="error"||e.status==="uploading"||e.removed?n`<span class="handle"></span>`:n`<span class="handle grip" title=${o("Drag to reorder")} @pointerdown=${t=>this.#ge(t,e)}>
      <effwerk-icon name="drag_handle" .size=${20}></effwerk-icon>
    </span>`}#pe(e){const t=this.notes?String(e.note??"").trim():"",s=this.notes&&this.#i===e.id&&!this.readonly,r=Array.isArray(e.actions)&&!e.actions.length,i=this.notes&&this.#h&&!r&&e.status!=="error"&&e.status!=="uploading"&&!e.removed,l=["file",e.status==="error"?"is-error":"",e.removed?"is-removed":"",t||s||i?"has-desc":"",this.#e?.id===e.id?"is-dragging":"",this.#h&&this.sortable?"has-handle":""].join(" ");return n`
      <li data-id=${e.id} class=${l}>
        ${this.#he(e)} ${e.added?n`<span class="plus">+</span>`:""}
        <span class="badge">${e.ext||u(e.name)||m}</span>
        <div class="text"><span class="name" title=${e.name??""}>${e.name}</span></div>
        ${this.#oe(e)} ${i?this.#ue(e,t):s?this.#me(e,t):t?n`<span class="desc" title=${t}>${t}</span>`:""}
      </li>
    `}#ue(e,t){const s=async r=>{const i=String(r.value??"").trim();i!==t&&this.#t("effwerk-note",{id:e.id,note:i}),await this.updateComplete;const l=this.files.find(d=>d.id===e.id);r.value=String(l?.note??"").trim()};return n`<div class="desc-edit">
      <input
        class="desc-input"
        maxlength=${this.noteMax}
        placeholder=${o("Add description")}
        aria-label=${o("Add description")}
        .value=${t}
        @change=${r=>s(r.target)}
        @keydown=${r=>{r.isComposing||r.keyCode===229||r.key==="Enter"&&(r.preventDefault(),s(r.target))}}
      />
    </div>`}#me(e,t){const s=this.#n===e.id,r=()=>{this.#n===e.id&&(this.#n=null),this.#i===e.id&&(this.#i=null)};return n`<div class="desc-edit">
      <input
        class="desc-input"
        maxlength=${this.noteMax}
        placeholder=${o("Add description")}
        aria-label=${o("Add description")}
        .value=${s?this.#y:t}
        ?readonly=${s}
        @keydown=${i=>{if(!s&&!(i.isComposing||i.keyCode===229))if(i.key==="Enter"){i.preventDefault();const l=String(i.target.value??"").trim();this.#c=e.id,r(),l!==t&&this.#t("effwerk-note",{id:e.id,note:l})}else i.key==="Escape"&&(i.stopPropagation(),this.#c=e.id,r())}}
        @blur=${i=>{if(s||this.#i!==e.id||!this.isConnected)return;const l=String(i.target.value??"").trim();if(l===t)return r();this.#y=l,this.#n=e.id}}
      />
      <effwerk-confirm
        class="ghost"
        color="green"
        placement="bottom-end"
        message=${o("Save the changes to the description?")}
        .open=${s}
        @effwerk-confirm=${()=>{const i=this.#y;r(),i!==t&&this.#t("effwerk-note",{id:e.id,note:i})}}
        @effwerk-cancel=${r}
        ><span slot="anchor" class="ghost-anchor"></span
      ></effwerk-confirm>
    </div>`}#ge(e,t){if(e.button!==0||this.isDisabled||this.#e)return;const s=this.renderRoot.activeElement;s?.matches?.(".desc-input")&&s.blur(),e.preventDefault();const r=e.currentTarget.closest("li")?.getBoundingClientRect();this.#e={id:t.id,pointer:e.pointerId,at:this.files.findIndex(i=>i.id===t.id),x:e.clientX,y:e.clientY,h:r?.height??50,w:Math.min(280,r?.width??280),grab:r?e.clientX-r.left:20},this.setPointerCapture(e.pointerId),this.addEventListener("pointermove",this.#P),this.addEventListener("pointerup",this.#j),this.addEventListener("pointercancel",this.#O)}#P=e=>{const t=this.#e;!t||e.pointerId!==t.pointer||(this.#e={...t,x:e.clientX,y:e.clientY,at:this.#N(e.clientX,e.clientY)},this.#xe(e.clientX,e.clientY))};#_=0;#w=0;#o=0;#x=null;#we(){let e=this;for(;e&&(e=e.assignedSlot??e.parentElement??e.parentNode?.host??null,e instanceof Element);){const t=getComputedStyle(e).overflowY;if((t==="auto"||t==="scroll")&&e.scrollHeight>e.clientHeight)return e}return document.scrollingElement}#xe(e,t){this.#_=t,this.#x??=this.#we();const s=this.#x;if(!s)return this.#p();const i=s===document.scrollingElement?{top:0,bottom:innerHeight}:s.getBoundingClientRect(),l=this.renderRoot.querySelector(".files")?.getBoundingClientRect();if(!l||e<l.left||e>l.right)return this.#p();const d=t-i.top,a=i.bottom-t;let f=0;if(d<c?f=-Math.ceil(Math.min(c,c-d)/c*w):a<c&&(f=Math.ceil(Math.min(c,c-a)/c*w)),this.#w=f,!f)return this.#p();this.#o||(this.#o=requestAnimationFrame(this.#H))}#H=()=>{this.#o=0;const e=this.#e,t=this.#x;if(!e||!t||!this.#w)return;const s=t.scrollTop;if(t.scrollTop=s+this.#w,t.scrollTop===s)return this.#p();this.#e={...e,at:this.#N(e.x,this.#_)},this.#o=requestAnimationFrame(this.#H)};#p(){this.#o&&cancelAnimationFrame(this.#o),this.#o=0,this.#w=0}#N(e,t){const s=this.renderRoot.querySelector(".files");if(!s)return-1;const r=s.getBoundingClientRect();if(e<r.left||e>r.right||t<r.top-20||t>r.bottom+20)return-1;const i=this.files.filter(a=>a.id!==this.#e.id),l=i.findIndex(a=>a.status!=="error");let d=i.length;for(let a=0;a<i.length;a++){const f=this.#a(i[a].id);if(!f)continue;const p=f.getBoundingClientRect();if(t<p.top+p.height/2){d=a;break}}return Math.max(d,l<0?i.length:l)}#R(){this.removeEventListener("pointermove",this.#P),this.removeEventListener("pointerup",this.#j),this.removeEventListener("pointercancel",this.#O),this.#p(),this.#x=null,this.#e=null}#j=e=>{const t=this.#e;if(t&&e.pointerId!==t.pointer||(this.#R(),!t||t.at<0))return;const s=this.files.map(i=>i.id),r=s.filter(i=>i!==t.id);r.splice(t.at,0,t.id),!r.every((i,l)=>i===s[l])&&this.#t("effwerk-reorder",{ids:r})};#O=e=>{(!this.#e||e.pointerId===this.#e.pointer)&&this.#R()};#be(){const e=this.#e,t=[];let s=0;for(const i of this.files)(!e||i.id!==e.id)&&(e&&e.at===s&&t.push({key:"__placeholder"}),s++),t.push({key:i.id,file:i});e&&e.at===s&&t.push({key:"__placeholder"});const r=e?this.files.find(i=>i.id===e.id):null;return n`<ul class="files">
        ${k(t,i=>i.key,i=>i.file?this.#pe(i.file):n`<li class="placeholder" style=${"height:"+e.h+"px"}></li>`)}
      </ul>
      ${r?n`<div class="drag-preview" style=${"left:"+(e.x-e.grab)+"px;top:"+e.y+"px;width:"+e.w+"px"}>
            <span class="handle"><effwerk-icon name="drag_handle" .size=${20}></effwerk-icon></span><span class="badge">${r.ext||u(r.name)||m}</span><span class="name">${r.name}</span>
          </div>`:""}`}render(){return n`
      ${this.label?n`<label
            >${this.required&&!this.readonly?n`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?n`<span class="hint">${this.hint}</span>`:""}</label
          >`:""}
      <div
        class="control ${this.#s?"is-dropping":""} ${this.shownError?"is-error":""}"
        tabindex="-1"
        ?inert=${this.isDisabled}
        aria-disabled=${this.isDisabled?"true":"false"}
        aria-invalid=${this.shownError?"true":"false"}
        @dragover=${this.#Z}
        @dragleave=${this.#J}
        @drop=${this.#K}
        @paste=${this.#Q}
      >
        ${this.readonly||this.#r&&!this.multiple?"":this.#ee()}
        ${this.files.length?this.#be():this.readonly?n`<p class="empty-hint">${o("No files yet")}</p>`:""}
      </div>
      ${this.shownError?n`<p class="form-error" role="alert">${m} ${this.shownError}</p>`:""}
      <input type="file" hidden ?multiple=${this.multiple} accept=${F(this.accept??[])} @change=${this.#Y} />
    `}}customElements.get("effwerk-upload")||customElements.define("effwerk-upload",P);export{P as EffwerkUpload};
