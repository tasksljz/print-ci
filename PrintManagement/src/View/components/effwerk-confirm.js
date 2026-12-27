/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as i,html as r,css as s,nothing as n}from"../lit.js";import{tokens as c}from"./theme.js";import"./effwerk-popover.js";import"./effwerk-round-button.js";import{T as o,subscribe as f,unsubscribe as a}from"./utils/i18n.js";import{stateChanged as l}from"./utils/state.js";class p extends i{static properties={message:{type:String},color:{type:String},placement:{type:String},open:{type:Boolean,reflect:!0}};static styles=[c,s`
      :host {
        display: inline-block;
        /* 气泡比普通浮层浮得更高：底与投影交给 effwerk-popover 的那两个变量 */
        --effwerk-popover-background: var(--effwerk-surface-confirm);
        --effwerk-popover-shadow: var(--effwerk-shadow-confirm);
      }
      /* **宽度按内容来**，不写死 —— 设计稿那张是「确定删除该版本订单？」量出来的 188，
         换成「确定删除？」还占 188 就是一张大白纸，文字缩在中间。
         max-content 取的是「文字一行排开」和「按钮那一排 94」里的大值，所以再短的文案
         也不会窄到挤按钮；长文案到 max-width 就换行，高度跟着长。 */
      .body {
        box-sizing: border-box;
        width: var(--effwerk-confirm-width, max-content);
        max-width: var(--effwerk-confirm-max-width, 260px);
        /* 左右 20（设计稿反推是 19：那句「确定删除该版本订单？」文字宽 150、稿子上卡片 188，取 20 的档位）。
           内边距对住了，宽度才敢交给内容去撑。 */
        padding: 15px 20px;
        text-align: center;
        /* 盖在 .lock 上面（.lock 是 z-index: -1，压在浮层的底色上），所以自己带底色和圆角 */
        position: relative;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface-confirm);
      }
      /* 不在面板里时盖住整个视口的那层（见文件头「拉开层次」）：浮层在顶层里、没有 transform，
         fixed + inset: 0 就是整个视口；z-index: -1 落在浮层里面、气泡内容底下 */
      .lock {
        position: fixed;
        inset: 0;
        z-index: -1;
        background: var(--effwerk-dim);
      }
      p {
        margin: 0;
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 15px;
        /* 行高 24（使用方反馈：16 时长文案换行后几行挤在一起；同 effwerk-notice 卡片的正文） */
        line-height: 24px;
      }
      .actions {
        display: flex;
        justify-content: center;
        /* 两颗之间 20（使用方反馈：30 显得太散；以前是 30） */
        gap: 20px;
        /* 到正文 20（使用方定：和两颗之间的 20 统一；以前是 22） */
        margin-top: 20px;
      }
    `];constructor(){super(),this.message="",this.color="red",this.placement="cover-end",this.open=!1}hide(){this.renderRoot.querySelector("effwerk-popover")?.hide()}updated(e){e.has("open")&&this.open&&this.#s(),e.has("open")&&this.#r(this.open)}#e=null;#o=!1;get#t(){return this.#o}set#t(e){const t=this.#o;this.#o=e,l(this,"#lock",t,e)}#r(e){if(e&&!this.#e&&this.isConnected){const t={release:null};this.dispatchEvent(new CustomEvent("effwerk-dim",{bubbles:!0,composed:!0,detail:t})),this.#e=typeof t.release=="function"?t.release:null,this.#t=!this.#e}else e||(this.#t=!1);if(!e&&this.#e){const t=this.#e;this.#e=null,t()}}async#s(){await this.renderRoot.querySelector("effwerk-popover")?.updateComplete,this.open&&this.renderRoot.querySelector(".cancel")?.focus({preventScroll:!0})}focus(e){if(this.open){this.renderRoot?.querySelector(".cancel")?.focus(e);return}this.querySelector(':scope > [slot="anchor"]')?.focus(e)}#i(e){this.hide(),this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}connectedCallback(){super.connectedCallback(),f(this),this.hasUpdated&&this.open&&this.#r(!0)}disconnectedCallback(){super.disconnectedCallback(),a(this),this.#r(!1)}render(){return r`
      <effwerk-popover
        persistent
        content-role
        placement=${this.placement}
        .open=${this.open}
        @effwerk-open=${()=>this.open=!0}
        @effwerk-close=${()=>this.open=!1}
      >
        <slot name="anchor" slot="anchor"></slot>
        ${this.#t?r`<div class="lock" @mousedown=${e=>e.preventDefault()}></div>`:n}
        <div class="body" role="alertdialog" aria-label=${o("Please confirm")} aria-describedby="message">
          <p id="message">${this.message}</p>
          <div class="actions">
            <effwerk-round-button
              icon="check"
              color=${this.color}
              label=${o("Confirm")}
              @click=${()=>this.#i("effwerk-confirm")}
            ></effwerk-round-button>
            <effwerk-round-button
              class="cancel"
              icon="close"
              color="grey"
              label=${o("Cancel")}
              @click=${()=>this.#i("effwerk-cancel")}
            ></effwerk-round-button>
          </div>
        </div>
      </effwerk-popover>
    `}}customElements.get("effwerk-confirm")||customElements.define("effwerk-confirm",p);export{p as EffwerkConfirm};
