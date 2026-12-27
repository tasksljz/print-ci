/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as r,html as n,css as c,nothing as a}from"../lit.js";import{tokens as l}from"./theme.js";import"./effwerk-icon-button.js";import{stateChanged as d}from"./utils/state.js";import{T as i,subscribe as p,unsubscribe as h}from"./utils/i18n.js";class u extends r{static properties={text:{type:String},size:{type:Number},iconSize:{type:Number,attribute:"icon-size"},tone:{type:String,reflect:!0},label:{type:String},copiedLabel:{type:String,attribute:"copied-label"},duration:{type:Number},disabled:{type:Boolean,reflect:!0}};static styles=[l,c`
      :host {
        display: inline-block;
        vertical-align: middle;
      }
      /* 复制成功：✓ 用提交按钮的绿，底色、描边不变 */
      .copied {
        --effwerk-icon-button-color: var(--effwerk-green);
      }
      /* 读屏用的状态行、execCommand 退路用的临时 textarea：都不占位、看不见 */
      .sr,
      textarea {
        position: absolute;
        width: 1px;
        height: 1px;
        margin: -1px;
        padding: 0;
        border: 0;
        overflow: hidden;
        clip-path: inset(50%);
        white-space: nowrap;
        opacity: 0;
      }
    `];constructor(){super(),this.text="",this.size=0,this.iconSize=0,this.tone="",this.label="",this.copiedLabel="",this.duration=1e4,this.disabled=!1}#i=!1;get#e(){return this.#i}set#e(e){const t=this.#i;this.#i=e,d(this,"#copied",t,e)}#t=0;connectedCallback(){super.connectedCallback(),p(this)}disconnectedCallback(){super.disconnectedCallback(),h(this),this.#s()}willUpdate(e){e.has("text")&&e.get("text")!==void 0&&this.#s()}focus(e){this.renderRoot?.querySelector("effwerk-icon-button")?.focus(e)}#s(){clearTimeout(this.#t),this.#t=0,this.#e=!1}#r=async()=>{if(this.disabled)return;const e=this.text??"";let t=null;try{navigator.clipboard?.writeText?await navigator.clipboard.writeText(e):this.#o(e)}catch(s){try{this.#o(e)}catch(o){t=o??s}}if(this.isConnected){if(t){this.dispatchEvent(new CustomEvent("effwerk-copy-failed",{detail:{text:e,error:t},bubbles:!0,composed:!0}));return}clearTimeout(this.#t),this.#e=!0,this.#t=setTimeout(()=>this.#s(),Math.max(0,Number(this.duration)||0)),this.dispatchEvent(new CustomEvent("effwerk-copy",{detail:{text:e},bubbles:!0,composed:!0}))}};#o(e){const t=document.createElement("textarea");t.value=e,t.setAttribute("readonly",""),t.setAttribute("aria-hidden","true"),t.tabIndex=-1,this.renderRoot.append(t);try{if(t.select(),!document.execCommand("copy"))throw new Error("execCommand copy failed")}finally{t.remove(),this.focus({preventScroll:!0})}}render(){const e=this.#e,t=e?this.copiedLabel||i("Copied"):this.label||i("Copy");return n`
      <effwerk-icon-button
        class=${e?"copied":""}
        icon=${e?"check":"content_copy"}
        .size=${this.size}
        .iconSize=${this.iconSize}
        tone=${this.tone||a}
        label=${t}
        ?disabled=${this.disabled}
        @click=${this.#r}
      ></effwerk-icon-button>
      <span class="sr" role="status">${e?t:""}</span>
    `}}customElements.get("effwerk-copy-button")||customElements.define("effwerk-copy-button",u);export{u as EffwerkCopyButton};
