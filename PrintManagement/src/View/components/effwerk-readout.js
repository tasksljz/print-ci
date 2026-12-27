/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as s,html as e,css as n}from"../lit.js";import{tokens as a,fieldLabel as o,fieldHint as d,skeleton as f,visuallyHidden as p}from"./theme.js";import{DASH as h,formatTyped as u}from"./utils/format.js";import{T as t,subscribe as c,unsubscribe as m}from"./utils/i18n.js";class x extends s{static properties={label:{type:String},value:{type:String},hint:{type:String},emptyText:{type:String,attribute:"empty-text"},multiline:{type:Boolean,reflect:!0},type:{type:String},busy:{type:Boolean,reflect:!0},tone:{type:String,reflect:!0}};static styles=[a,f,n`
      :host {
        display: block;
        /* **不写就会把格子顶宽**：放在 flex / grid 的格子里（.fieldcell、fieldset 的 columns）时，
           这里装的是一整段文字（地址、一串单号），它的 min-content 比格子给的
           宽度宽得多，宽度当场不算数。effwerk-input 是靠内部那个 input 上的
           min-width: 0 压掉同一件事的（input 自带约 173 的固有宽）。 */
        min-width: 0;
        /* 在 effwerk-fieldset 的 columns 排版里，fieldset 把宿主变成跨三行的 subgrid（display: grid，只继承行）：
           宿主自己的列不定义就是一条按内容定宽的 auto 列，单行长值不折行时它的最小宽度就是整段文字的宽度，
           把格子顶宽、压到右边一格（使用方反馈：iOS Safari 上明显，Chromium 同样会撑宽）。
           定成一条 minmax(0, 1fr)：格子多宽由 fieldset 定，值的长短撑不宽它。不在那种网格里时这条不起作用。 */
        grid-template-columns: minmax(0, 1fr);
      }
      /* 同 effwerk-input：标签、灰格各占 subgrid 的第 1、2 行，标签贴着第 1 行的下沿。
         不写行号时靠自动落位：没有标签的格子会把灰格落进第 1 行（标签行），和同排的灰格错开；
         WebKit 下自动落位的多行格还会把那一行算矮，灰格塌成一条、文字掉到格子外。 */
      .label {
        ${o}
        grid-row: 1;
        align-self: end;
      }
      .hint {
        ${d}
      }
      /* 不可点击的控件没有描边（见 docs/COMPONENTS.md 的描边规则），所以只有底色和圆角。
         高度由内边距 + 行高算出来，见文件头。 */
      .box {
        grid-row: 2;
        /* 网格项的最小宽度默认按内容（auto）：单行长值不折行时会按整段文字的宽度撑开格子 */
        min-width: 0;
        /* 横排：值 + 右侧的 trailing 按钮（没有按钮时只有值，长相不变） */
        display: flex;
        align-items: center;
        box-sizing: border-box;
        padding: var(--effwerk-readout-padding-y, 5px) 10px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-readout-background, var(--effwerk-fill-input));
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: var(--effwerk-readout-line-height, 20px);
        /* 界面整体是 user-select: none（index.html 根上那条），**要显示的数据得还回来** ——
           单号、SKU、金额这些是要抄出去用的。项目里只读字段用真的 input 而不是 div
           就为了这件事，这儿是 div，所以自己还。 */
        -webkit-user-select: text;
        user-select: text;
      }
      /* 单行：长了省略号。**只横向裁、纵向不裁** —— overflow: hidden 会把 j p g 的降部
         和 0 8 的 overshoot 贴着框底削平。
         overflow-x: hidden 顶不了 clip：一轴是 hidden 时另一轴的 visible 会被算成 auto。 */
      /* 至少一个行高：empty-text="" 又没有值时（例如加载中的空格子）span 是空的，
         flex 里的空块高 0，框会塌成只剩内边距 */
      .text {
        flex: 1;
        min-width: 0;
        min-height: var(--effwerk-readout-line-height, 20px);
      }
      :host(:not([multiline])) .text {
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        white-space: nowrap;
        text-overflow: ellipsis;
      }
      /* 骨架：灰条在一行的高度里竖直居中（块级元素默认贴着行框的顶上） */
      :host([busy]) .text {
        display: flex;
        align-items: center;
      }
      :host([busy]) .bone {
        width: 40%;
      }
      /* tone="danger"：只改值的颜色，骨架的灰条不跟着变 */
      :host([tone='danger']:not([busy])) .text {
        color: var(--effwerk-red);
      }
      /* 只给读屏的那句（同 effwerk-chart 的 .sr） */
      .sr {
        ${p}
      }
      /* 多行：有几行是几行，框跟着长。pre-line 让数据里的换行照画，
         anywhere 管一长串没有空格的单号，不然它会把格子顶宽。 */
      :host([multiline]) .text {
        white-space: pre-line;
        overflow-wrap: anywhere;
      }
      /* 多行时按钮跟第一行走，不跟着整块居中 */
      :host([multiline]) .box {
        align-items: flex-start;
      }
      /* 右侧的按钮：**不许把框撑高**，按行高占位、自己竖直居中，比行高高的部分上下溢进内边距
         （同 effwerk-input 的 ::slotted([slot='trailing']) 那条的推导）；按钮本身能点，不跟着格子选中文字 */
      ::slotted([slot='trailing']) {
        display: flex;
        flex: none;
        align-items: center;
        height: var(--effwerk-readout-line-height, 20px);
        margin-left: 6px;
        /* 右边距和上下一样：按钮离上下沿 = 上下内边距 - (24 - 行高) / 2（默认 3），
           框的左右内边距是 10，多出来的那段用负 margin 收回，按钮离右沿也就是同一个数 */
        margin-right: calc(var(--effwerk-readout-padding-y, 5px) - (24px - var(--effwerk-readout-line-height, 20px)) / 2 - 10px);
        -webkit-user-select: none;
        user-select: none;
      }
    `];constructor(){super(),this.label="",this.value="",this.hint="",this.emptyText=h,this.multiline=!1,this.type="",this.tone=""}connectedCallback(){super.connectedCallback(),c(this)}disconnectedCallback(){super.disconnectedCallback(),m(this)}render(){const i=this.busy?e`<i class="bone" role="img" aria-label=${t("Loading…")}></i>`:this.value==null||this.value===""?this.emptyText:u(this.type,this.value),r=this.label?e`<span class="label"
          >${this.label}${this.hint?e`<span class="hint">${this.hint}</span>`:""}</span
        >`:"",l=this.tone==="danger"&&!this.busy?e`<span class="sr"> ${t("Needs attention")}</span>`:"";return e`${r}<div class="box"><span class="text">${i}</span>${l}<slot name="trailing"></slot></div>`}}customElements.get("effwerk-readout")||customElements.define("effwerk-readout",x);export{x as EffwerkReadout};
