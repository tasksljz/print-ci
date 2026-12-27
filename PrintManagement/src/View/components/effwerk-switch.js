/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as o,html as a,css as s,nothing as l}from"../lit.js";import{tokens as n,resetButton as c,trimLine as d,fieldLabel as f}from"./theme.js";import{FormControl as h}from"./utils/formControl.js";class p extends h(o){static properties={label:{type:String},fit:{type:Boolean,reflect:!0},labelSpace:{type:Boolean,reflect:!0,attribute:"label-space"},checked:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};static styles=[n,c,s`
      :host {
        display: block;
      }

      /* 整行只是底板：不可点、不给手型、不给悬停反馈 —— 能点的只有右边那颗滑块按钮 */
      /* 在 effwerk-fieldset 的 columns 排版里，fieldset 把宿主变成跨三行的 subgrid（字段名 / 控件 / 说明）：
         开关没有字段名那一行，那条 42 高的框落在第 2 行（控件行），就和同排输入框、下拉的框上下对齐；
         同排都是开关时第 1 行没有内容、高 0，不多出空白。不在 fieldset 里时宿主不是网格，这两条 grid-row 不起作用 */
      .row {
        grid-row: 2;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        box-sizing: border-box;
        width: 100%;
        min-height: 42px;
        padding: 0 12px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-switch-background, light-dark(#eaeaea, #2a2a2a));
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 14px;
        line-height: 1;
        text-align: left;
      }
      /* fit：宽度跟着文字走 —— 宿主收成内容那么宽，文字和滑块挨着排、中间固定 20。
         max-width 100%：放进窄容器也不顶出去（文字不折行，装不下由外面的容器换行） */
      :host([fit]) {
        display: inline-block;
        width: max-content;
        max-width: 100%;
        vertical-align: top;
      }
      :host([fit]) .row {
        justify-content: flex-start;
        gap: 20px;
      }
      /* 放不下时文字省略号，别从宿主里溢出去（滑块不收）：fit 被 max-width 卡住时，
         以及不写 fit 而格子比「标签 + 滑块」窄时（组件库修订 405：原来只有 fit 这一档有，缺省档的文字不肯缩，整行顶出灰底）。
         不裁、用行高 1 的行盒，本机没有 Arial（Android、Linux）时才裁（theme.js 的 trimLine）（居中实测差 0；修订 405 起缺省档也这样，原来缺省档用 trimTextBox）。
         **只横向裁、纵向不裁**（overflow-x: clip + overflow-y: visible）：省略号照常，降部不被削平；
         不用 hidden + 上下各撑 3 再用等量负外边距抵掉：16px 以上的降部 + 抗锯齿会超出那 3（同 effwerk-select 的 .label）。
         前面那条 hidden 留给不认 clip 的老浏览器。
         **标签不折行**：一行开关折成两行读着别扭，宁可这一格按文字的实际长度变宽
         （放不下由外面的容器去换行，见 effwerk-fieldset 的 inline 排法；字段组里由 fieldMinWidth 换到独占一行）。 */
      .text {
        white-space: nowrap;
        min-width: 0;
        overflow: hidden;
        overflow-x: clip;
        overflow-y: visible;
        text-overflow: ellipsis;
        ${d}
      }
      /* label-space：顶上那一行空白。**照抄别的控件那一行字段名**（theme.js 的 fieldLabel 片段 +
         同一个字体 + 一个不占宽的空格当内容），高度和下外边距自然和 effwerk-input 那行字段名一模一样 ——
         不在这里另写 20 / 22：字体栈、字号、--effwerk-input-label-gap 一改，两边一起变。
         行高也在 fieldLabel 里写死 20：原来 line-height: normal，空格落到 Arial 17 高、
         中文字段名落到 CJK 字体 19 高（Windows 差得更多），并排的框差 2 像素 */
      .label-space {
        grid-row: 1;
        ${f}
        font-family: var(--effwerk-font);
        visibility: hidden;
      }
      :host([disabled]) .row, :host(:disabled) .row {
        opacity: 0.55;
      }

      /* 外框 40 × 20：宽度按轨、高度按滑块（滑块比轨高，上下各探出 3）。
         占位用外框，轨和滑块都绝对定位在里面，切换时不会把行撑高。 */
      .switch {
        position: relative;
        flex: none;
        width: 40px;
        height: 20px;
        border-radius: 10px;
      }
      /* 点击范围往外撑一圈（上下 8、左右 6），不用非得戳中那 40 × 20 ——
         行高 42 里滑块上下各剩 11、到标签有 12、到行右沿有 12，撑出去的这圈碰不到标签 */
      .switch::before {
        content: '';
        position: absolute;
        inset: -8px -6px;
      }
      /* 悬停反馈只给滑块：轨压深一点。**不用 filter**（会连滑块的白一起压灰，看着像禁用） */
      @media (hover: hover) and (pointer: fine) {
        .switch:hover:not(:disabled) .track {
          background: color-mix(in srgb, var(--effwerk-switch-track, light-dark(#c4c4c4, #4a4a4a)) 85%, var(--effwerk-shade));
        }
      }
      @media (hover: hover) and (pointer: fine) {
        :host([checked]) .switch:hover:not(:disabled) .track {
          background: color-mix(in srgb, var(--effwerk-green) 88%, #000000);
        }
      }
      .switch:disabled {
        cursor: default;
      }
      /* 键盘聚焦的圈画在滑块外面，不再是整行 */
      .switch:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 3px;
      }
      /* 轨 40 × 14，垂直居中（上下各让 3 给滑块） */
      .track {
        position: absolute;
        top: 3px;
        left: 0;
        box-sizing: border-box;
        width: 40px;
        height: 14px;
        border-radius: 7px;
        background: var(--effwerk-switch-track, light-dark(#c4c4c4, #4a4a4a));
        transition: background calc(0.15s * var(--effwerk-motion, 1)) ease;
      }
      :host([checked]) .track {
        background: var(--effwerk-green);
      }
      /* 滑块 20 × 20，压在轨上 */
      .knob {
        position: absolute;
        top: 0;
        left: 0;
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: var(--effwerk-surface);
        /* 描一圈 + 一点点均匀的散影，**不要向下偏移** —— 偏移过 0 1px 2px，
           下面有影上面没有，白圆看着就像整个偏上了（几何上量出来是正中）。
           投影不对称，眼睛读到的中心就跟着偏。 */
        box-shadow: var(--effwerk-shadow-knob);
        transition: transform calc(0.15s * var(--effwerk-motion, 1)) ease;
      }
      /* 行程 = 轨宽 - 滑块宽 = 20 */
      :host([checked]) .knob {
        transform: translateX(20px);
      }
      /* 系统开了「减少动态效果」就别滑了，直接跳过去 */
      @media (prefers-reduced-motion: reduce) {
        .track,
        .knob {
          transition: none;
        }
      }
    `];constructor(){super(),this.label="",this.fit=!1,this.labelSpace=!1,this.checked=!1,this.disabled=!1}get fieldMinWidth(){if(this.fit)return 0;const e=this.renderRoot?.querySelector(".row"),i=e?.querySelector(".text"),r=e?.querySelector(".switch");if(!i||!r)return 0;const t=getComputedStyle(e);return Math.ceil(i.scrollWidth+r.offsetWidth+(parseFloat(t.columnGap)||0)+parseFloat(t.paddingLeft)+parseFloat(t.paddingRight))}get formValue(){return this.checked}set formValue(e){this.checked=!!e}focus(e){this.renderRoot?.querySelector(".switch")?.focus(e)}#e(){this.isDisabled||(this.checked=!this.checked,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){return a`
      ${this.labelSpace?a`<div class="label-space" aria-hidden="true">&nbsp;</div>`:""}
      <div class="row">
        <!-- 标签只是文字，点它不切（见文件头）；读屏靠滑块按钮上的 aria-label 念出它 -->
        <span class="text">${this.label}</span>
        <button
          type="button"
          class="switch"
          role="switch"
          aria-checked=${this.checked?"true":"false"}
          aria-label=${this.label||l}
          ?disabled=${this.isDisabled}
          @click=${this.#e}
        >
          <span class="track"></span>
          <span class="knob"></span>
        </button>
      </div>
    `}}customElements.get("effwerk-switch")||customElements.define("effwerk-switch",p);export{p as EffwerkSwitch};
