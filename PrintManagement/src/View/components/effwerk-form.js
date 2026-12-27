/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as $,html as l,css as R}from"../lit.js";import{tokens as U}from"./theme.js";import{stateChanged as v}from"./utils/state.js";import{CONTROL_CHANGE as q,digestOf as F,isFormControl as g}from"./utils/formControl.js";import"./effwerk-button.js";import"./effwerk-icon-button.js";import{T as E,subscribe as A,unsubscribe as B}from"./utils/i18n.js";import{motionFactor as N,motionLevel as z,reducedMotion as O}from"./utils/motion.js";const P=["effwerk-input","effwerk-change","effwerk-add","effwerk-remove","effwerk-restore","effwerk-reorder","effwerk-note","effwerk-reupload","effwerk-orient"],D=["pointerdown","pointerup","keydown","input","drop","paste","cut"];let m=0,y=-1;const x=new Set;let L=!1;function V(f){if(f.isTrusted){for(const t of x)t.beforeUserAct();m+=1,y=f.type==="pointerdown"?m:-1}}function M(f){!f.isTrusted||y!==m||(m-=1,y=-1)}function I(){if(!L){L=!0;for(const f of D)window.addEventListener(f,V,!0);window.addEventListener("pointercancel",M,!0)}}class K extends ${static properties={submitLabel:{type:String,attribute:"submit-label"},submitting:{type:Boolean,reflect:!0},allowUnchanged:{type:Boolean,attribute:"allow-unchanged"},enterSubmit:{type:Boolean,attribute:"enter-submit"},submittingLabel:{type:String,attribute:"submitting-label"},floating:{type:Boolean,reflect:!0},guardUnsaved:{type:Boolean,attribute:"guard-unsaved"},result:{attribute:!1},check:{attribute:!1},pristineKey:{attribute:!1},extra:{attribute:!1}};static styles=[U,R`
      :host {
        display: contents;
      }
      /* 提交结果：摆在按钮上面，上 15 归外面的 gap、到按钮 10、14px（同「表单提交的四件套」） */
      .message {
        margin: 0 0 0 3px;
        font-size: 14px;
        /* 服务端那句可能挺长，折行时两行别贴在一起 */
        line-height: 20px;
      }
      .message.is-error {
        color: var(--effwerk-red);
      }
      .message.is-done {
        color: var(--effwerk-green);
      }
      /* ── floating：悬浮提交块──
         排在内容的最后、sticky 贴在可视区底边上方 15：内容长了停在底部、内容从下面滚过；滚到底时停在最后一块下面 */
      .bar {
        position: sticky;
        bottom: 15px;
        /* 压过表格卡片的卡片头（sticky、z-index 4）和它补画的上沿（5）：原来是 1，卡片头滚到块下面时反过来盖住「保存」
           （pm-system 反馈时查出来的）；低于字段的提示气泡（10） */
        z-index: 6;
        display: flex;
        flex-direction: column;
        gap: 10px;
        /* 四周统一 10（用户要的：原来上下 10、左右 15，按钮离左边和离上下不一样）；停靠时左右照旧 0（.docked） */
        padding: 10px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface-raised);
        /* 浮起时描一圈细边框，和滚到后面的内容分得开；停靠时照旧去掉（.docked） */
        box-shadow: var(--effwerk-shadow-floating);
        /* 出现时只快速淡入，不位移（用户要的：原来从下面滑上来，再加上刚出现时停靠态的左右内边距过渡，看着像从右下角移上来） */
        animation: effwerk-form-bar-in calc(0.15s * var(--effwerk-motion, 1)) ease-out;
      }
      /* 收起：先淡出、淡完由脚本拿掉；forwards 停在全透明，等脚本拿掉之前不闪回来。
         淡出、一直显示这两种状态用属性（data-*）不用 class：class 绑定一变就整串重写，会冲掉 #watchDock 加的 docked、settled，
         停靠着的块淡出时就露出浮起态的底色和投影 */
      .bar[data-leaving] {
        pointer-events: none;
        animation: effwerk-form-bar-out calc(0.15s * var(--effwerk-motion, 1)) ease-in forwards;
      }
      /* 给了 summary、一直显示的块：打开面板时就在，不做淡入 */
      .bar[data-pinned] {
        animation: none;
      }
      /* 浮起 / 停靠之间的切换才过渡；刚出现的那一下由 #watchDock 当场判断好，不过渡（.settled 在下一帧才加） */
      .bar.settled {
        transition-property: background-color, box-shadow, padding;
        transition-duration: calc(0.16s * var(--effwerk-motion, 1));
      }
      /* 停在原本的位置（内容没超过可视区，或滚到了底）：不再浮着，去掉底色和投影、左右不留边，
         按钮和字段左边对齐（用户要的）；高度不变，滚动范围不跟着变 */
      .bar.docked {
        padding-inline: 0;
        background: transparent;
        box-shadow: none;
      }
      /* 窄屏（≤ 500）浮起时照旧整条（用户定：修订 356 的「只包住按钮、靠左」改回整条；
         挡住下面内容的问题由层级（z-index 6）和获得焦点时滚到块上面处理） */
      @media (max-width: 500px) {
        /* 没有 summary 时那一格是空的，还占着一道 gap：收起来（浮起、停靠都收）：开关（.options）紧跟在按钮后面，停靠、浮起时不左右跳 */
        .bar:not([data-pinned]) .summary {
          display: none;
        }
        /* 密码框至少 140（中文的「当前账号密码」放得下、「建立账号」旁边 310 宽浮起时也排得开）：按钮的文字长（西文「Create account」这类），旁边剩不到 140 时按钮换到下一行、靠左，
           密码框占满整行（占位文字读得全，原来一直挤在同一行，荷兰语 310 宽只剩 77） */
        .bar[data-password] .buttons {
          flex: 1 1 100%;
          flex-wrap: wrap;
          row-gap: 10px;
        }
        .bar[data-password] ::slotted([slot='password']) {
          flex: 1 1 140px;
          width: auto;
          min-width: 140px;
        }
      }
      /* 块原本位置的下沿：零高度，负的 margin-top 抵掉它前面那段 gap（块和后面内容的距离不变），看它在不在可视区里判断块浮没浮起来 */
      .dock-mark {
        height: 0;
        pointer-events: none;
      }
      @keyframes effwerk-form-bar-in {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes effwerk-form-bar-out {
        from {
          opacity: 1;
        }
        to {
          opacity: 0;
        }
      }
      /* 一行：按钮（或成功提示）在左、summary 在右；成功提示换掉按钮时块的高度不变（按钮 42） */
      .bar .row {
        display: flex;
        align-items: center;
        gap: 10px;
        min-width: 0;
        min-height: var(--effwerk-button-height, 42px);
      }
      .bar .buttons {
        flex: none;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        max-width: 100%;
      }
      /* 按钮位置上的提示（成了的、没在编辑时没成的）：长了折行，不撑出横滚 */
      .bar .done {
        flex: 0 1 auto;
        min-width: 0;
      }
      /* keep 的成功提示后面的 ✕：紧跟在提示后面，不被挤窄 */
      .bar .dismiss {
        flex: none;
      }
      /* 有开关、密码框时一排放不下就折行；没有它们时照旧不折（成功提示长了在原地折字） */
      .bar[data-options] .row,
      .bar[data-password] .row {
        flex-wrap: wrap;
        row-gap: 10px;
      }
      /* 开关：最右边（summary 那一格之后），不被挤窄 */
      .bar .options {
        flex: none;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 100%;
      }
      /* 有密码框时按钮和密码框顶边对齐：密码框下面出了错误说明时按钮不往下掉 */
      .bar[data-password] .buttons {
        align-items: flex-start;
      }
      /* 密码框排在提交按钮前面（插槽在按钮前），宽 220；窄屏占满按钮左边剩下的宽度（上面的 @media） */
      ::slotted([slot='password']) {
        flex: 0 1 220px;
        width: 220px;
        min-width: 0;
      }
      /* 信息长了在右边折行，不把按钮挤窄、不撑出横滚 */
      .bar .summary {
        flex: 1 1 auto;
        min-width: 0;
        text-align: end;
        font-size: 14px;
        line-height: 20px;
        color: var(--effwerk-text);
        overflow-wrap: anywhere;
      }
      .message + .actions {
        margin-top: calc(10px - var(--effwerk-page-gap, 15px));
      }
      /* 按钮按自己的宽度占位，别被竖排 flex 拉成整幅 */
      .actions {
        margin-top: var(--effwerk-form-actions-gap, 0px);
        display: flex;
        /* 装不下就换行（320 的屏上提交 + 两颗自己的按钮排不开一行），不许把外面撑出横滚；
           装得下时和不换行一个像素不差 */
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        align-self: flex-start;
        max-width: 100%;
      }
    `];#b=null;get#t(){return this.#b}set#t(t){const e=this.#b;this.#b=t,v(this,"#baseline",e,t)}#w=!1;get#r(){return this.#w}set#r(t){const e=this.#w;this.#w=t,v(this,"#resultDismissed",e,t)}#g=!1;get#s(){return this.#g}set#s(t){const e=this.#g;this.#g=t,v(this,"#flash",e,t)}#i=0;#n=null;#k=null;#T=!1;#l=!1;#$=!1;#v=null;#h=null;#c=0;#R=!1;#y=!1;#x=0;#S=!1;#u=new Set;#f=null;#D=()=>this.requestUpdate();#V=()=>{this.#s&&this.#E(),this.result&&!this.#r&&(this.#r=!0)};#M=t=>{if(!this.floating)return;const e=t.composedPath(),s=e[0];!(s instanceof Element)||e.includes(this.renderRoot.querySelector(".bar"))||(this.#I(this.#U(s)),this.#F(s,null))};#I(t){t===this.#e||typeof ResizeObserver!="function"||(this.#o??=new ResizeObserver(e=>{const s=e.at(-1)?.contentRect.height??0;this.#d!==null&&s>this.#d&&this.#m(),this.#d=s}),this.#e&&this.#o.unobserve(this.#e),this.#e=t,this.#d=null,this.#o.observe(t))}#o=null;#e=null;#d=null;#K(){if(!this.matches(":focus-within"))return null;let t=this.getRootNode().activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return!t||t===this||this.renderRoot.querySelector(".bar")?.matches(":focus-within")?null:t}#m(t=null){if(!this.floating)return;const e=this.#K();e&&this.#F(e,t,!0)}#U(t){for(let e=t;e&&e!==this;e=e.assignedSlot??e.parentNode??e.host??null)if(g(e))return e;return t}#q=()=>{(window.visualViewport?.scale??1)>1.01||this.#a||(this.#a=requestAnimationFrame(()=>{this.#a=0,this.#m()}))};#a=0;#p=new Set;#H(t){for(let e=t;e&&e!==this;e=e.assignedSlot??e.parentNode??e.host??null)if(e.nodeType===1&&e.matches(":popover-open"))return!0;return!1}#F(t,e,s=!1){const o=requestAnimationFrame(()=>{if(this.#p.delete(o),this.#H(t))return;const i=this.renderRoot.querySelector(".bar:not([data-leaving])");if(!i||i.classList.contains("docked")||!t.isConnected||!t.matches(":focus, :focus-within"))return;const h=this.#z();if(!h)return;const n=i.getBoundingClientRect(),r=window.visualViewport,c=r&&r.scale<=1.01?Math.min(n.top,r.offsetTop+r.height):n.top,u=h.getBoundingClientRect().top,a=t.getBoundingClientRect(),p=this.#U(t),d=p.getBoundingClientRect(),b=d.top-u;if(s&&(a.bottom<=u||a.top>=n.bottom))return;const T=r&&r.scale<=1.01?r.offsetTop:0,S=p!==t&&d.bottom>a.bottom&&d.height<=c-Math.max(u,T)-10?d.bottom:a.bottom;let k=S>c&&a.top<n.bottom?S-c+10:0;if(e?.isConnected){const w=e.getBoundingClientRect();w.height>0&&w.top>=b+u&&w.top<=n.bottom&&w.bottom>c&&(k=Math.max(k,w.bottom-c+10))}const C=Math.min(k,b>=0?Math.min(a.top-u,b):a.top-u);C>0&&(h.scrollTop+=C)});this.#p.add(o)}#_=t=>{if(this.#e&&!(t.relatedTarget instanceof Node&&this.contains(t.relatedTarget))&&(this.#o?.unobserve(this.#e),this.#e=null),!this.floating||t.relatedTarget)return;const e=this.renderRoot.querySelector(".bar");!e||!t.composedPath().includes(e)||setTimeout(()=>this.#A(),0)};#A(){const t=document.activeElement;t&&t!==document.body||this.#X()?.focus({preventScroll:!0})}#G=t=>{if(!this.enterSubmit||t.key!=="Enter"||t.isComposing)return;const e=t.composedPath();e[0]?.localName==="input"&&e.some(s=>s.localName==="effwerk-input")&&(e.some(s=>s.localName==="effwerk-select"||s.localName==="effwerk-multi-select")||(t.preventDefault(),this.submit()))};constructor(){super(),this.submitLabel="",this.submitting=!1,this.allowUnchanged=!1,this.enterSubmit=!1,this.submittingLabel="",this.floating=!1,this.guardUnsaved=!1,this.result=null,this.check=null,this.pristineKey=void 0,this.extra=void 0,this.addEventListener(q,this.#D);for(const t of P)this.addEventListener(t,this.#V,!0);this.addEventListener("keydown",this.#G),this.addEventListener("focusout",this.#_),this.addEventListener("focusin",this.#M)}connectedCallback(){super.connectedCallback(),I(),x.add(this),A(this),this.#f=new MutationObserver(t=>{if(this.requestUpdate(),this.submitting&&this.#P(!0),!this.floating||!this.matches(":focus-within"))return;let e=null;for(const s of t)for(const o of s.addedNodes)if(!(o.nodeType!==1||o.closest('[slot="password"], [slot="options"]'))){if(g(o))e=o;else for(const i of o.querySelectorAll("*"))if(g(i)){e=o;break}}e&&this.#m(e)}),this.#f.observe(this,{childList:!0,subtree:!0}),window.visualViewport?.addEventListener("resize",this.#q)}disconnectedCallback(){super.disconnectedCallback(),x.delete(this),B(this),this.#f?.disconnect(),this.#f=null,this.#o?.disconnect(),this.#o=null,this.#e=null,window.visualViewport?.removeEventListener("resize",this.#q),cancelAnimationFrame(this.#a),this.#a=0;for(const t of this.#p)cancelAnimationFrame(t);this.#p.clear(),this.#E(),this.#C(),this.#B()}#B(){clearTimeout(this.#c),this.#c=0,this.#h=null}#C(){this.#n?.disconnect(),this.#n=null,this.#k=null}#W(){const t=this.renderRoot.querySelector(".dock-mark");if(t===this.#k)return;this.#C();const e=this.renderRoot.querySelector(".bar");if(!t||!e||typeof IntersectionObserver!="function")return;const s=this.#Y(),o=s&&parseFloat(getComputedStyle(s).rowGap)||0;t.style.marginTop=`${-o}px`;const i=parseFloat(getComputedStyle(e).bottom)||0;this.#k=t;const h=this.#z();e.classList.remove("settled");const n=(h?h.getBoundingClientRect().bottom:innerHeight)-i+1;e.classList.toggle("docked",t.getBoundingClientRect().top<n+1),requestAnimationFrame(()=>e.classList.add("settled")),this.#n=new IntersectionObserver(r=>{const c=r[r.length-1];e.classList.toggle("docked",c.isIntersecting)},{root:h,rootMargin:`0px 0px ${-(i-1)}px 0px`,threshold:0}),this.#n.observe(t)}*#N(){let t=this;for(;t;)t=t.assignedSlot??t.parentNode??t.host??null,t?.nodeType===1&&(yield t)}#Y(){for(const t of this.#N())if(t.localName!=="slot"&&getComputedStyle(t).display!=="contents")return t;return null}#z(){for(const t of this.#N()){if(t.localName==="slot")continue;const e=getComputedStyle(t).overflowY;if(e==="auto"||e==="scroll")return t}return null}#E(){clearTimeout(this.#i),this.#i=0,this.#s=!1}get controls(){return[...this.querySelectorAll("*")].filter(t=>g(t)&&t.closest("effwerk-form")===this)}get values(){const t={};for(const e of this.controls){const s=e.getAttribute("name");s&&(t[s]=e.formValue)}return t}get#O(){return this.#x>=m}get dirty(){return this.#O?!1:this.#L()!==this.#t}beforeUserAct(){if(!this.#O||this.#t===null)return;const t=this.#L();this.#x=m,t!==this.#t&&(this.#t=t)}get unsaved(){return this.guardUnsaved&&!!this.submitLabel&&!this.allowUnchanged&&this.#t!==null&&this.dirty}discard(){this.markPristine(),this.requestUpdate()}markPristine(){for(const t of this.controls)t.clearValidation();this.#t=this.#L(),this.#x=m}async submit(){if(this.submitting||this.#S||!this.allowUnchanged&&!this.dirty)return!1;this.#S=!0;try{const t=this.controls;await Promise.all(t.map(i=>i.updateComplete));let e=!0;for(const i of t)i.checkValidity()||(e=!1);const s=this.values,o=this.check?this.check(s)!==!1:!0;return e&&o?(this.dispatchEvent(new CustomEvent("effwerk-form-submit",{detail:{values:s},bubbles:!0,composed:!0})),!0):(await new Promise(i=>requestAnimationFrame(i)),this.#j(),!1)}finally{this.#S=!1}}#j(){const t=this.controls.find(s=>!s.validity.valid||s.shownError);if(!t)return;t.focus?.();const e=O();t.scrollIntoView({block:"center",behavior:e?"auto":"smooth"})}#J(t){let e=t;for(;e&&e.parentElement!==this;)e=e.parentElement;const s=e?.getAttribute("slot");return s==="options"||s==="password"}#L(){return F({controls:this.controls.filter(t=>!this.#J(t)).map(t=>[t.getAttribute("name")??"",t.formValue]),extra:this.extra})}#P(t){if(t)for(const e of this.controls)e.disabled||this.#u.has(e)||(e.disabled=!0,this.#u.add(e));else{for(const e of this.#u)e.disabled=!1;this.#u.clear()}}willUpdate(t){t.has("result")&&(this.#r=!1),this.floating&&t.has("result")&&this.result?.ok&&(clearTimeout(this.#i),this.#i=0,this.#s=!0,this.result.keep||(this.#i=setTimeout(()=>{this.#i=0,this.#s=!1},3e3))),this.floating&&this.allowUnchanged&&!this.#R&&(this.#R=!0,console.warn("effwerk-form: floating 不和 allow-unchanged 一起用（没有「没改动」，悬浮块会一直在）。")),this.#T=!!this.renderRoot?.querySelector?.(".bar")?.matches(":focus-within")}updated(t){(this.#t===null||t.has("pristineKey"))&&this.markPristine(),t.has("submitting")&&this.#P(this.submitting),this.#T&&!this.renderRoot.querySelector(".bar effwerk-button")&&this.#A(),this.floating?this.#W():this.#n&&this.#C(),this.#l&&!this.#$&&this.#m(),this.#$=this.#l,this.#Q()}#Q(){if(!this.guardUnsaved&&!this.#y)return;const t=this.unsaved;t!==this.#y&&(this.#y=t,this.dispatchEvent(new CustomEvent("effwerk-form-unsaved",{detail:{unsaved:t},bubbles:!0,composed:!0})))}#X(){let t=this;for(;t;)if(t=t.assignedSlot??t.parentNode??t.host??null,t?.localName==="effwerk-page")return t;return null}render(){const t=this.result&&!this.#r?this.result:null,e=!this.submitting&&(this.allowUnchanged||this.dirty),s=this.submitting?this.submittingLabel||E("Submitting…"):this.submitLabel;if(this.floating){const o=this.#t!==null&&this.dirty,i=!!this.submitLabel&&(this.submitting||o),h=this.#s&&!i&&t?.ok,n=t&&!t.ok?t:null,r=!!this.querySelector(':scope > [slot="summary"]'),c=!!this.querySelector(':scope > [slot="options"]'),u=!!this.querySelector(':scope > [slot="password"]'),a=r||i||h||!!n,p=!!this.submitLabel&&(i||r&&!h),d=b=>l`
        <div class="bar" ?data-pinned=${r} ?data-options=${c} ?data-password=${u&&p} ?data-leaving=${b} ?inert=${b}>
          ${n&&p?l`<p class="message is-error" role="alert">${n.text}</p>`:""}
          <div class="row">
            ${h?l`<p class="message is-done done" role="status">${t.text}</p>
                  ${t.keep?l`<effwerk-icon-button
                        class="dismiss"
                        icon="close"
                        tone="plain"
                        size="24"
                        icon-size="16"
                        label=${E("Close")}
                        @click=${()=>this.#E()}
                      ></effwerk-icon-button>`:""}`:p?l`<div class="buttons">
                    <slot name="password"></slot>
                    <effwerk-button color="green" ?disabled=${this.submitting||!i} @click=${()=>this.submit()}>${s}</effwerk-button>
                    <slot name="actions"></slot>
                  </div>`:n?l`<p class="message is-error done" role="alert">${n.text}</p>`:""}
            <div class="summary"><slot name="summary"></slot></div>
            ${c?l`<div class="options"><slot name="options"></slot></div>`:""}
          </div>
        </div>
        <div class="dock-mark" aria-hidden="true"></div>
      `;return a?this.#B():this.#l&&this.#v&&z()!=="none"&&(this.#h=this.#v(!0),this.#c=setTimeout(()=>{this.#c=0,this.#h=null,this.requestUpdate()},150*N()+50)),this.#l=a,a&&(this.#v=d),l`
        <slot></slot>
        ${a?d(!1):this.#h??""}
      `}return l`
      <slot></slot>
      ${t?l`<p class="message ${t.ok?"is-done":"is-error"}" role="alert">${t.text}</p>`:""}
      ${this.submitLabel?l`
            <div class="actions">
              <slot name="password"></slot>
              <effwerk-button color="green" ?disabled=${!e} @click=${()=>this.submit()}>${s}</effwerk-button>
              <slot name="actions"></slot>
              <slot name="options"></slot>
            </div>
          `:l`<slot name="actions"></slot>`}
    `}}customElements.get("effwerk-form")||customElements.define("effwerk-form",K);export{K as EffwerkForm};
