/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as t,html as r,css as o,nothing as e}from"../lit.js";import{tokens as a}from"./theme.js";import{T as i,subscribe as s,unsubscribe as n}from"./utils/i18n.js";class c extends t{static properties={active:{type:Boolean,reflect:!0}};static styles=[a,o`
      :host {
        display: block;
        position: relative;
        height: 0;
        pointer-events: none;
      }
      .track {
        position: absolute;
        top: var(--effwerk-progress-offset, 0px);
        right: 0;
        left: 0;
        height: 2px;
        overflow: hidden;
        opacity: 0;
        transition: opacity 0s;
      }
      :host([active]) .track {
        opacity: 1;
        transition: opacity calc(0.15s * var(--effwerk-motion, 1)) var(--effwerk-progress-delay, 200ms);
      }
      /* 走动只动 transform（交给 GPU 合成，不重排、不重画；以前动 left，每一帧都要重排）。
         减少动效（系统设置，或动效开关 --effwerk-motion: 0）：不走，整条半透明常亮——
         开关那一路靠乘法：时长 × 0 = 动画当场结束、回到底下这几条的样子（宽 100%、半透明） */
      .bar {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: calc(100% - 70% * var(--effwerk-motion, 1));
        border-radius: 1px;
        background: var(--effwerk-brand);
        opacity: calc(1 - 0.5 * (1 - var(--effwerk-motion, 1)));
      }
      :host([active]) .bar {
        animation: run calc(1.2s * var(--effwerk-motion, 1)) ease-in-out infinite;
      }
      @keyframes run {
        from {
          transform: translateX(-100%);
        }
        to {
          /* 条子宽 30%：走到 100% / 30% ≈ 334% 才整条出右沿 */
          transform: translateX(334%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        :host([active]) .bar {
          width: 100%;
          opacity: 0.5;
          animation: none;
        }
      }
    `];constructor(){super(),this.active=!1}connectedCallback(){super.connectedCallback(),s(this)}disconnectedCallback(){super.disconnectedCallback(),n(this)}render(){return r`<div
      class="track"
      role=${this.active?"progressbar":e}
      aria-label=${this.active?i("Loading…"):e}
      aria-hidden=${this.active?e:"true"}
    >
      <div class="bar"></div>
    </div>`}}customElements.get("effwerk-progress")||customElements.define("effwerk-progress",c);export{c as EffwerkProgress};
