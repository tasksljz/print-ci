/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as i,html as t,css as o,nothing as s}from"../lit.js";import{tokens as n,resetButton as a,trimTextBox as l}from"./theme.js";import{FormControl as f}from"./utils/formControl.js";import"./effwerk-icon.js";class c extends f(i){static properties={label:{type:String},ariaLabel:{type:String,attribute:"aria-label"},checked:{type:Boolean,reflect:!0},indeterminate:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};static styles=[n,a,o`
      :host {
        /* inline-flex 不是 inline-block：inline-block 里那颗按钮坐在行盒的基线上、底下垫着降部，
           宿主会比方块高出一截（当时实测 21 对 16），放进表格那一格居中时方块偏上 2.5 */
        display: inline-flex;
        vertical-align: middle;
        font-family: var(--effwerk-font);
      }
      :host([disabled]),
      :host(:disabled) {
        opacity: 0.55;
      }
      /* 在 effwerk-fieldset 的 columns 排版里，fieldset 把宿主变成跨三行的 subgrid（字段名 / 控件 / 说明）：
         复选框落在第 2 行（控件行），在这一行里竖向居中 —— 和同排输入框的框居中对齐，不再顶在字段名那一行。
         横向照旧铺满格子（和改之前一样，整格都是这颗按钮，点哪儿都切）。不在 fieldset 里时宿主是 inline-flex，这两条不起作用 */
      button {
        grid-row: 2;
        align-self: center;
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 1;
        text-align: left;
        /* 列表项一律 default 那条管的是「整行可点」的东西；这是一颗明确的按钮，照项目惯例给手型 */
        cursor: pointer;
      }
      button:disabled {
        cursor: default;
      }
      /* 点击范围往外撑一圈（各 8），落在方块附近也算点中 */
      button::before {
        content: '';
        position: absolute;
        inset: -8px;
      }
      .box {
        display: grid;
        place-items: center;
        flex: none;
        box-sizing: border-box;
        width: var(--effwerk-checkbox-size, 20px);
        height: var(--effwerk-checkbox-size, 20px);
        /* **描边要深到 #999999**（--effwerk-border-input），不跟输入框那条变量走 —— 那条没人定义时退回
           --effwerk-border #DDDDDD，白方块压在 #F4F4F4 的表格行上几乎看不见（反馈过截图：找不到框在哪）。
           输入框是 42 高的大框，淡描边也认得出；20 的小方块只剩一圈线，得靠对比度 */
        border: 1px solid var(--effwerk-checkbox-border, var(--effwerk-border-input));
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        transition: background-color calc(0.1s * var(--effwerk-motion, 1)) ease, border-color calc(0.1s * var(--effwerk-motion, 1)) ease;
      }
      /* 悬停只压深描边（没选时）；选中的本来就是最深的一档 */
      @media (hover: hover) and (pointer: fine) {
        button:hover:not(:disabled) .box {
          border-color: var(--effwerk-border-focus);
        }
      }
      .box.is-on {
        border-color: var(--effwerk-border-focus);
        background: var(--effwerk-border-focus);
      }
      .box effwerk-icon {
        color: var(--effwerk-text-inverse);
        /* ✓ / - 用 20 档的字形缩到 16 的画布：✓ 约 10 × 7、- 约 10 × 1，20 的方块（内框 18）里四周都留得开 */
        --effwerk-icon-width: 16px;
        --effwerk-icon-height: 16px;
      }
      button:focus-visible {
        outline: none;
      }
      button:focus-visible .box {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 2px;
      }
      .text {
        ${l}
        white-space: nowrap;
      }
      @media (prefers-reduced-motion: reduce) {
        .box {
          transition: none;
        }
      }
    `];constructor(){super(),this.label="",this.ariaLabel="",this.checked=!1,this.indeterminate=!1,this.disabled=!1}get formValue(){return this.checked}set formValue(e){this.checked=!!e,this.indeterminate=!1}focus(e){this.renderRoot?.querySelector("button")?.focus(e)}#e(e){e.stopPropagation(),!this.isDisabled&&(this.checked=this.indeterminate?!0:!this.checked,this.indeterminate=!1,this.dispatchEvent(new CustomEvent("effwerk-change",{detail:{checked:this.checked},bubbles:!0,composed:!0})))}render(){const e=this.indeterminate,r=e||this.checked;return t`
      <button
        type="button"
        role="checkbox"
        aria-checked=${e?"mixed":this.checked?"true":"false"}
        aria-label=${this.label||!this.ariaLabel?s:this.ariaLabel}
        ?disabled=${this.isDisabled}
        @click=${this.#e}
      >
        <span class="box ${r?"is-on":""}" aria-hidden="true">
          ${r?t`<effwerk-icon name=${e?"remove":"check"} size="16"></effwerk-icon>`:""}
        </span>
        ${this.label?t`<span class="text">${this.label}</span>`:""}
      </button>
    `}}customElements.get("effwerk-checkbox")||customElements.define("effwerk-checkbox",c);export{c as EffwerkCheckbox};
