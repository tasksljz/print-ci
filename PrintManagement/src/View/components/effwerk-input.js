/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as a,html as r,css as f,nothing as o}from"../lit.js";import{tokens as d,fieldLabel as h,fieldHint as p,fieldHelp as u,registerArialCjk as c,fieldRequired as w,fieldError as g}from"./theme.js";import{DASH as l}from"./utils/format.js";import{FormControl as b}from"./utils/formControl.js";import"./effwerk-icon.js";const n=new Set(["email","url"]);let m=0;const y=()=>`effwerk-na-${Date.now().toString(36)}-${m+=1}-${Math.random().toString(36).slice(2,8)}`;class k extends b(a){static properties={label:{type:String},required:{type:Boolean,reflect:!0},hint:{type:String},help:{type:String},value:{type:String},placeholder:{type:String},ariaLabel:{type:String,attribute:"aria-label"},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},error:{type:String},warning:{type:String},type:{type:String},autocomplete:{type:String},noAutofill:{type:Boolean,attribute:"no-autofill",reflect:!0},fit:{type:Boolean,reflect:!0}};static styles=[d,f`
      :host {
        display: block;
        font-family: var(--effwerk-font);
      }

      label {
        ${h}
      }
      /* ✳ 用 Material Symbols 的 asterisk。字形只占画布的 0.7，
         所以画布给 14 得到 10 的字形（和 14px 文字的 cap 高一致），
         外框再锁到 10 × 10 —— 画布大于外框才不会把行内对齐算偏。 */
      .required {
        ${w}
      }
      .hint {
        ${p}
      }

      /* 框和输入框分两层：.control 是外面那个盒子（底色、描边、圆角），
         .field 是里面的 <input>。以后要在框里加前后缀图标、清除按钮就放这一层。

         **高度不写死，由「上下内边距 + 行高」算出来**（@tailwindcss/forms 的做法：
         它对 input 只给 padding 和 line-height，压根没有 height）：

             10 + 20 + 10 + 描边 2 = 42

         好处一：字号一改框跟着长，不会把字挤出去。
         好处二：分数缩放下比「写死 42」准一点。同位置同值实测（墨迹上下留白之差，
         负数=偏上）：

                            DPR 1   1.25    1.5     2
           写死 42            0     -1.6     0      -1
           padding + 行高      0     -0.8   -0.67    -1

         125%（Windows 最常见的缩放）下偏差减半，150% 下略差，100% / 200% 相同。
         代价是「42」不再是一个能直接读到的数，改尺寸得改这两个变量。

         但**消不掉**：剩下的偏移在文字与它自己那一行行盒之间，由字体
         ascent/descent 的小数决定，盒子怎么搭都够不着。

         量这种数据时注意：别按计算坐标去扫像素。框的 y 乘以 1.25 之后小数部分
         各不相同（97→121.25、170→212.5、243→303.75），文字吸附到设备像素而框边
         不会，同一个页面里几个一模一样的字段能测出 -1.6 / -4 / -4.8 三个值 ——
         那是位置伪影。要先从像素里认出框的真实上下边，再在框内找墨迹。 */
      .control {
        box-sizing: border-box;
        display: flex;
        align-items: center;
        width: 100%;
        /* 内边距不在这一层，在里面的 <input> 上：点在框边上也落在 input 本身，
           由浏览器自己聚焦、弹键盘。原来内边距在这里时，点框边落在这个 div 上、靠 pointerdown 里补
           field.focus() —— iOS 先因为 focus 弹出键盘，手指抬起时发现点的是不能输入的元素，又把键盘收了 */
        padding: 0;
        /* 描边留一个变量：账单概要面板的备注框按设计稿是 #777777，比这里的默认深一档 */
        border: 1px solid var(--effwerk-input-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        /* **可编辑时纯白**（不用 --effwerk-field #FCFCFC：能打字的地方一律白底，同 effwerk-textarea / effwerk-upload）。
           只读 / 禁用在下面各自覆盖成 --effwerk-fill-input，不受这条影响。
           留一个变量，个别地方要别的底色从外面给 */
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        /* 文字颜色留一个变量：只读的状态值按含义上色（账号详情的启用绿、停用红）；
           只影响框里的值，label、help、错误各用各的颜色 */
        color: var(--effwerk-input-color, var(--effwerk-text));
        cursor: text;
      }
      .field {
        /* 界面整体是 user-select: none（index.html 根上那条），**可编辑控件要还回来** ——
           项目里只读字段用真的 <input> 而不是 <div>，就为了文字能选中复制 */
        -webkit-user-select: text;
        user-select: text;
        /* 底色、描边、圆角在 .control，这里是「内边距 + 一行文字」，撑满整个框（见 .control 的说明） */
        box-sizing: border-box;
        display: block;
        width: 100%;
        /* input 自带一个固有宽（Chrome 约 173），不清零的话它会顶着外面的
           flex / grid 不让字段变窄 —— 50 宽的字段就是这么被撑开的 */
        min-width: 0;
        margin: 0;
        padding: var(--effwerk-input-padding-y, 10px) 10px;
        border: 0;
        background: none;
        color: inherit;
        cursor: inherit;
        /* input 不继承字体，得显式写 */
        font-family: inherit;
        font-size: 14px;
        /* 撑出框高的就是它 */
        line-height: var(--effwerk-input-line-height, 20px);
        outline: none;
      }
      .field::placeholder {
        color: var(--effwerk-text-placeholder);
      }
      /* 空着、显示占位文字时字体栈换成 --effwerk-font-centered：占位文字是界面文字，
         中文 / 日文 / 韩文界面下 Windows 上汉字坐在 Arial 的基线上偏上约 1.3px（theme.js registerArialCjk 的说明），
         换成 Arial 的别名后居中；有了值就换回 --effwerk-font（条码、编号这些西文、数字在 Arial 上本来就居中）。
         写在 ::placeholder 上不起作用（Chrome 的占位文字按 input 自己的字体排基线，实测不动），所以按 :placeholder-shown 换整个 input 的字体 */
      .field:placeholder-shown {
        font-family: var(--effwerk-font-centered);
      }
      /* 框里右侧的附件（日期框的日历按钮、以后的清除按钮之类）。
         空插槽不占位，所以不影响现有的框。
         **附件不许把框撑高**：框高是「内边距 + 行高」算出来的（42），而日历按钮是 24、
         比 20 的行高高 —— flex 的内容高就跟着变成 24，框长到 46（日期框比旁边的
         输入框高 4）。所以让附件按行高占位（20），自己变成竖直居中的 flex 盒，
         比行高高出的那几个像素上下各溢出一点到内边距里，看着还是居中的。 */
      ::slotted([slot='trailing']) {
        display: flex;
        flex: none;
        align-items: center;
        height: var(--effwerk-input-line-height, 20px);
        /* input 右边自带 10 的内边距：往回收 4，附件离文字仍是 6；右边的 10 由附件自己留 */
        margin-left: -4px;
        margin-right: 10px;
      }

      /* 焦点在里面的 input 上，边框画在外面的盒子上 */
      .control:focus-within {
        border-color: var(--effwerk-border-focus);
      }

      /* 只读：不可点击的控件没有描边（见 docs/COMPONENTS.md 的描边规则） */
      /* 按内容宽：宿主收到内容那么宽，竖排 flex（align-self）、网格（justify-self）里都靠起始边；
         框里的输入框按文字算宽，盖过上面 .field 的 width: 100% —— 不然原生 input 的固有宽把框撑到 240 */
      :host([fit]) {
        width: fit-content;
        max-width: 100%;
        align-self: flex-start;
        justify-self: start;
      }
      :host([fit]) .field {
        field-sizing: content;
        width: auto;
      }

      :host([readonly]) .control {
        border-color: transparent;
        background: var(--effwerk-fill-input);
        cursor: default;
      }
      /* 只读不画光标：只读框照样能点进去选中复制，可有的浏览器会在里面画一根闪着的光标，
         看着像能打字（使用方截图：图片信息里只读的备注框有光标） */
      :host([readonly]) .field {
        caret-color: transparent;
      }
      /* 禁用：底色同只读，但描边还在，整体压灰 */
      :host([disabled]) .control, :host(:disabled) .control {
        border-color: var(--effwerk-input-border, var(--effwerk-border));
        background: var(--effwerk-fill-input);
        opacity: 0.55;
        cursor: default;
      }
      /* 错误压过 focus：聚焦时红框也不让它变灰，否则改着改着就看不见自己错在哪。
         用 class 而不是 :host([error])——— error 不反射了，见上面属性表的说明。 */
      .control.is-error,
      .control.is-error:focus-within {
        border-color: var(--effwerk-red);
      }
      /* 提醒：同错误的画法，换成状态色黄；同样压过 focus */
      .control.is-warning,
      .control.is-warning:focus-within {
        border-color: var(--effwerk-yellow);
      }
      .warning {
        margin: 4px 0 0 3px;
        color: var(--effwerk-yellow);
        font-size: 12px;
        line-height: 12px;
      }

      .error {
        ${g}
      }
      .help-text {
        ${u}
      }

      /* 在 effwerk-fieldset 的 columns 排版里，fieldset 把宿主变成跨三行的 subgrid，
         三块各占一行：标签贴着第 1 行的下沿（同排有人折成两行时，单行的标签仍紧挨自己的框）、
         框第 2 行、说明和错误第 3 行。不在那种网格里时这几条不起作用。 */
      label {
        grid-row: 1;
        align-self: end;
      }
      .control {
        grid-row: 2;
      }
      .below {
        grid-row: 3;
      }
    `];constructor(){super(),this.label="",this.required=!1,this.hint="",this.help="",this.value="",this.placeholder="",this.ariaLabel="",this.readonly=!1,this.disabled=!1,this.error="",this.warning="",this.type="",this.autocomplete="",this.noAutofill=!1}connectedCallback(){super.connectedCallback(),c()}get controlOffset(){const e=this.renderRoot.querySelector(".control");return e?e.getBoundingClientRect().top-this.getBoundingClientRect().top:0}focus(e){this.renderRoot?.querySelector(".field")?.focus(e)}#i(e){if(this.isDisabled||this.readonly||e.target?.closest?.('[slot="trailing"]'))return;const t=this.renderRoot.querySelector(".field");!t||e.target===t||(e.preventDefault(),t.focus())}#r(e,t){this.value=t.target.value,this.error="",this.warning="",this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value,error:this.error},bubbles:!0,composed:!0}))}#o(){return[this.help?"help-text":"",this.shownError?"error":this.#e?"warning":""].filter(Boolean).join(" ")}get#e(){return this.shownError?"":this.warning}#t="";#l(){return this.noAutofill?(this.#t||(this.#t=y()),this.#t):this.getAttribute("name")??""}#n(){const e={value:this.value,placeholder:this.placeholder,onInput:i=>this.#r("effwerk-input",i),onChange:i=>this.#r("effwerk-change",i)},t=r`<input
      id="control"
      class="field"
      type=${n.has(this.type)?"text":this.type||"text"}
      inputmode=${n.has(this.type)?this.type:o}
      name=${this.#l()||o}
      autocomplete=${this.noAutofill?this.type==="password"?"new-password":"off":this.autocomplete||"off"}
      data-1p-ignore=${this.noAutofill?"":o}
      data-lpignore=${this.noAutofill?"true":o}
      data-bwignore=${this.noAutofill?"":o}
      data-form-type=${this.noAutofill?"other":o}
      .value=${e.value}
      placeholder=${e.placeholder}
      ?readonly=${this.readonly}
      ?disabled=${this.isDisabled}
      aria-required=${this.required&&!this.readonly?"true":o}
      aria-label=${this.label||!this.ariaLabel?o:this.ariaLabel}
      aria-invalid=${this.shownError?"true":"false"}
      aria-describedby=${this.#o()||o}
      @input=${e.onInput}
      @change=${e.onChange}
      @keydown=${i=>i.key==="Enter"&&this.requestImplicitSubmit(i)}
    />`;return r`<div
      class="control ${this.shownError?"is-error":this.#e?"is-warning":""}"
      @pointerdown=${this.#i}
    >
      ${t}
      <slot name="trailing"></slot>
    </div>`}render(){const e=this.label?r`<label for="control">
          ${this.required&&!this.readonly?r`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?r`<span class="hint">${this.hint}</span>`:""}
        </label>`:"",t=this.shownError?r`<p class="error" id="error" role="alert">${l} ${this.shownError}</p>`:this.#e?r`<p class="warning" id="warning" role="status">${l} ${this.#e}</p>`:"",i=this.help?r`<p class="help-text" id="help-text">${this.help}</p>`:"",s=i||t?r`<div class="below">${i}${t}</div>`:"";return r`${e}${this.#n()}${s}`}}customElements.get("effwerk-input")||customElements.define("effwerk-input",k);export{k as EffwerkInput};
