/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as r,html as t,css as i,nothing as n}from"../lit.js";import{tokens as l,resetButton as s,tooltip as f}from"./theme.js";import"./effwerk-icon.js";import{watchTip as a}from"./utils/tooltip.js";class c extends r{static properties={icon:{type:String},color:{type:String,reflect:!0},size:{type:Number},iconSize:{type:Number,attribute:"icon-size"},disabled:{type:Boolean,reflect:!0},label:{type:String}};static styles=[l,s,f,i`
      :host {
        display: inline-block;
        /* 提示气泡相对它定位 */
        position: relative;
      }
      /* 每种颜色都带 1px 描边（设计语言：带描边的是能点的）：
         描边 = 同一个底色压深一档（混 15% 黑，同 effwerk-button）；算在直径里（border-box），外径不变 */
      button {
        --fill: var(--effwerk-grey);
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        width: var(--effwerk-round-size, 32px);
        height: var(--effwerk-round-size, 32px);
        border: 1px solid color-mix(in srgb, var(--fill) 85%, black);
        border-radius: 50%;
        /* 圆是底色，图标跟着 color 走白 —— 图标用 CSS mask 上色，所以设 color 就行 */
        background: var(--fill);
        color: var(--effwerk-text-on-fill);
      }
      :host([color='green']) button {
        --fill: var(--effwerk-green);
      }
      :host([color='red']) button {
        --fill: var(--effwerk-red);
      }
      :host([color='ink']) button {
        --fill: var(--effwerk-ink);
      }
      /* 压在遮罩 / 图片上的那档：**半透明黑 + 白图标**，底下的图透出来一点。
         描边照样是它压深一档（仍是半透明），压在图上时也看得出圆的边 */
      :host([color='dark']) button {
        --fill: var(--effwerk-fill-overlay);
      }
      /* ⚠ 这一档不能靠下面那条 filter: brightness 给反馈 —— 半透明黑的三个通道本来就是 0，
         乘多少都还是黑，屏幕上一点变化都没有。改成加深不透明度 */
      @media (hover: hover) and (pointer: fine) {
        :host([color='dark']) button:hover {
          background: var(--effwerk-fill-overlay-strong);
          filter: none;
        }
      }
      :host([color='dark']) button:active {
        background: var(--effwerk-fill-overlay-strong);
        filter: none;
      }
      @media (hover: hover) and (pointer: fine) {
        button:hover {
          filter: brightness(0.92);
        }
      }
      button:active {
        filter: brightness(0.85);
      }
      /* 实心按钮的禁用档 .45（两档的分工见 theme.js 的 lockedBox） */
      button:disabled {
        opacity: 0.45;
        filter: none;
      }
      effwerk-icon {
        display: block;
        flex: none;
      }
    `];constructor(){super(),this.icon="check",this.color="grey",this.size=0,this.iconSize=0,this.disabled=!1,this.label="",a(this)}focus(e){this.renderRoot?.querySelector("button")?.focus(e)}render(){const e=this.size||32,o=this.iconSize||Math.round(e*.625);return t`
      <button
        style=${"--effwerk-round-size:"+e+"px"}
        ?disabled=${this.disabled}
        aria-label=${this.label||n}
      >
        <effwerk-icon name=${this.icon} .size=${o}></effwerk-icon>
      </button>
      ${this.label?t`<span class="tip" popover="manual">${this.label}</span>`:""}
    `}}customElements.get("effwerk-round-button")||customElements.define("effwerk-round-button",c);export{c as EffwerkRoundButton};
