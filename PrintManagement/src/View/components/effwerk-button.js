/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as e,html as r,css as o}from"../lit.js";import{tokens as i,resetButton as n,trimTextBox as s}from"./theme.js";class l extends e{static formAssociated=!0;#t=typeof this.attachInternals=="function"?this.attachInternals():null;get#e(){return!!this.closest?.("fieldset:disabled")}static properties={color:{type:String,reflect:!0},type:{type:String},disabled:{type:Boolean,reflect:!0}};static styles=[i,n,o`
      :host {
        display: inline-block;
      }
      /* 每种颜色都带 1px 描边（设计语言：带描边的是能点的）。
         实心的三种描边 = 同一个底色压深一档（混 15% 黑），outline 用 --effwerk-border-button-outline。
         描边算在尺寸里：高度 border-box，左右内边距各让出 1，外框尺寸和没有描边时一样（104 × 42 仍是 104 × 42） */
      button {
        --fill: var(--effwerk-green);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        height: var(--effwerk-button-height, 42px);
        /* 实测 104 × 42：文字 63 + 左右各 20（其中 1 是描边） */
        padding: 0 calc(var(--effwerk-button-padding-x, 20px) - 1px);
        border: 1px solid color-mix(in srgb, var(--fill) 85%, black);
        border-radius: var(--effwerk-radius);
        background: var(--fill);
        color: var(--effwerk-text-on-fill);
        font-family: var(--effwerk-font);
        font-size: var(--effwerk-button-font-size, 16px);
        line-height: 1;
        letter-spacing: 0.5px;
        white-space: nowrap;
      }
      button > span {
        ${s}
      }
      :host([color='grey']) button {
        --fill: var(--effwerk-grey);
      }
      :host([color='red']) button {
        --fill: var(--effwerk-red);
      }
      /* 亮底 + 深描边 + 正文色字（组件库修订 448：和只读字段、输入框分得开），38 档和 pill 一样是 38 整。
         不是 green / grey / red 的一律按 outline 画（默认值、没升级之前没有 color 属性、写错的值），
         这样漏写或写错颜色都不会误成绿色 */
      :host(:not([color='green']):not([color='grey']):not([color='red'])) button {
        --fill: var(--effwerk-fill-button-outline);
        border-color: var(--effwerk-border-button-outline);
        color: var(--effwerk-text-button-outline);
      }
      @media (hover: hover) and (pointer: fine) {
        button:hover {
          filter: brightness(0.94);
        }
      }
      button:active {
        filter: brightness(0.88);
      }
      /* 实心按钮的禁用档 .45（两档的分工见 theme.js 的 lockedBox） */
      button:disabled {
        opacity: 0.45;
        filter: none;
      }
    `];constructor(){super(),this.color="outline",this.type="button",this.disabled=!1,this.addEventListener("click",()=>{const t=this.#t?.form;!t||this.disabled||this.#e||(this.type==="submit"?t.requestSubmit():this.type==="reset"&&t.reset())})}get form(){return this.#t?.form??null}focus(t){this.renderRoot?.querySelector("button")?.focus(t)}formDisabledCallback(){queueMicrotask(()=>this.requestUpdate())}render(){return r`
      <button type="button" ?disabled=${this.disabled||this.#e}>
        <span><slot></slot></span>
      </button>
    `}}customElements.get("effwerk-button")||customElements.define("effwerk-button",l);export{l as EffwerkButton};
