/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as n,html as i,css as s,nothing as t}from"../lit.js";import{tokens as a,resetButton as f,tooltip as l}from"./theme.js";import"./effwerk-icon.js";import{stateChanged as u}from"./utils/state.js";import{watchTip as p}from"./utils/tooltip.js";import{reducedMotion as o}from"./utils/motion.js";class c extends n{static properties={icon:{type:String},size:{type:Number},iconSize:{type:Number,attribute:"icon-size"},tone:{type:String,reflect:!0},pressed:{type:Boolean,reflect:!0},dot:{type:Boolean,reflect:!0},busy:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},label:{type:String}};static styles=[a,f,l,s`
      :host {
        display: inline-block;
        /* 提示气泡相对它定位 */
        position: relative;
      }
      button {
        /* 绿点（dot）相对它定位 */
        position: relative;
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: var(--effwerk-button-size, 32px);
        height: var(--effwerk-button-size, 32px);
        border: 1px solid var(--effwerk-border-button-strong);
        border-radius: var(--effwerk-icon-button-radius, var(--effwerk-radius));
        background: var(--effwerk-fill-button);
        color: var(--effwerk-icon-button-color, var(--effwerk-icon));
      }
      :host([tone='quiet']) button {
        border-color: var(--effwerk-border-button);
        background: var(--effwerk-fill);
      }
      /* 按下 / 启用中：底色压深两档、图标转深色。放在三种 tone 之后，谁都压得过 ——
         开关式按钮（图片上传的「编辑图片」）靠它显示「现在是开着的」。
         **只给 aria-pressed 是不够的**：那只是无障碍语义，屏幕上一点变化都没有 */
      /* 描边压深一档：和底色一样就看不出边了（带描边的是能点的） */
      :host([pressed]) button {
        border-color: color-mix(in srgb, var(--effwerk-fill-pressed) 85%, var(--effwerk-shade));
        background: var(--effwerk-fill-pressed);
        color: var(--effwerk-text);
      }

      /* plain：无底无边，页面标题栏的 ⋮ / ✕ 用 */
      :host([tone='plain']) button {
        border-color: transparent;
        background: none;
        color: var(--effwerk-icon-button-color, var(--effwerk-text));
      }
      /* plain 悬停时给一层浅底做反馈。放在有色块里（比如上传那条红色错误提示）时
         这层灰会脏，把 --effwerk-icon-button-hover 设成 transparent 就没有了。
         **悬停只给有悬停的精确指针**：触摸屏点过之后 :hover 会粘在按钮上，
         点了叠层面板的 ✕、下面那层同一位置的 ✕ 就一直画着悬停的灰底；触摸照旧有按下（:active）的反馈。
         **data-no-hover**：宿主带它时不画悬停（effwerk-page 收起一层后，露出来那层标题栏的按钮正好在指针底下，
         等指针离开或按下再去掉，见 effwerk-page「露出来的那层先不画悬停」） */
      @media (hover: hover) and (pointer: fine) {
        :host(:not([data-no-hover])[tone='plain']) button:hover {
          background: var(--effwerk-icon-button-hover, var(--effwerk-fill));
        }
        :host(:not([data-no-hover])) button:hover {
          filter: brightness(0.95);
        }
        :host(:not([data-no-hover])[tone='plain']) button:hover {
          filter: none;
        }
      }
      button:active {
        filter: brightness(0.9);
      }
      /* 左上角 6px 绿点，离外沿 3（absolute 从描边里面量，所以写 2）—— 同 effwerk-filter 的 .dot */
      .dot {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 6px;
        height: 6px;
        border-radius: 50%;
        background: var(--effwerk-green);
        pointer-events: none;
      }
      /* busy：图标旋转。.spin 由 #spinning 控制（busy 撤掉后转完这一圈才去掉） */
      .spin effwerk-icon {
        animation: effwerk-icon-button-spin 0.8s linear infinite;
      }
      @keyframes effwerk-icon-button-spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes effwerk-icon-button-breathe {
        50% {
          opacity: 0.35;
        }
      }
      /* 减少动效（系统设置，或页面的动效开关 --effwerk-motion: 0，见 theme.js 文件头）：不转，改成一呼一吸
         （动效开关那一路由 #calm 打上 .calm：组件的 @media 看不到页面上的变量） */
      .spin.calm effwerk-icon {
        animation: effwerk-icon-button-breathe 1.6s ease-in-out infinite;
      }
      @media (prefers-reduced-motion: reduce) {
        .spin effwerk-icon {
          animation: effwerk-icon-button-breathe 1.6s ease-in-out infinite;
        }
      }
      /* 有底色按钮的禁用档 .45（两档的分工见 theme.js 的 lockedBox） */
      button:disabled {
        opacity: 0.45;
        filter: none;
      }
    `];constructor(){super(),this.icon="",this.size=0,this.iconSize=0,this.tone="",this.pressed=!1,this.dot=!1,this.busy=!1,this.disabled=!1,this.label="",p(this),this.addEventListener("click",e=>{this.busy&&(e.preventDefault(),e.stopImmediatePropagation())})}#t=!1;get#e(){return this.#t}set#e(e){const r=this.#t;this.#t=e,u(this,"#spinning",r,e)}willUpdate(e){e.has("busy")&&(this.busy?(this.#e=!0,this.#i=o()):this.#e&&o()&&(this.#e=!1))}#i=!1;#o=()=>{this.busy||(this.#e=!1)};focus(e){this.renderRoot?.querySelector("button")?.focus(e)}render(){const e=this.size?`--effwerk-button-size:${this.size}px`:"";return i`
      <button
        style=${e}
        ?disabled=${this.disabled}
        aria-label=${this.label||t}
        aria-pressed=${this.pressed?"true":t}
        aria-busy=${this.busy?"true":t}
        class=${this.#e?this.#i?"spin calm":"spin":""}
        @animationiteration=${this.#o}
      >
        <effwerk-icon name=${this.icon} .size=${this.iconSize}></effwerk-icon>
        ${this.dot?i`<span class="dot" aria-hidden="true"></span>`:t}
      </button>
      ${this.label?i`<span class="tip" popover="manual">${this.label}</span>`:""}
    `}}customElements.get("effwerk-icon-button")||customElements.define("effwerk-icon-button",c);export{c as EffwerkIconButton};
