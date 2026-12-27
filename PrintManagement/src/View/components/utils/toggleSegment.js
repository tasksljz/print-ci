/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{html as n,css as i}from"../../lit.js";import{trimTextBox as l}from"../theme.js";const d=i`
  /* 段里的对齐（用户定）：文字 align-self: center 居中；滑块撑满这一段、上下各留同样的 10（align-self: stretch + margin-block），
     高度由段的高度减去两个 10 得出（38 高的段里内容区 36 → 轨 16），**上下的距离由同一个 margin 保证对称**，不写固定高度、不做按像素的补偿 */
  .toggle {
    display: flex;
    align-items: stretch;
    gap: 8px;
    box-sizing: border-box;
    height: 38px;
    padding: 0 12px 0 11px;
    border: 1px solid transparent;
    border-left-color: var(--effwerk-border-button);
    border-right: 0;
    border-radius: 0;
    background: var(--toggle-fill, var(--effwerk-fill));
    color: var(--effwerk-text);
    font-size: 14px;
    line-height: 1;
    white-space: nowrap;
  }
  .toggle:last-child {
    border-right: 1px solid transparent;
    border-radius: 0 var(--effwerk-radius) var(--effwerk-radius) 0;
  }
  .toggle .text {
    align-self: center;
    ${l}
  }
  /* 滑块照 effwerk-switch 缩一档：轨宽 28、高随段（38 高时 16）、白圆高 = 轨高 - 4（38 高时 12，上下左右各空 2）。
     白圆在轨里**用 flex 垂直居中**（用户定）：轨是 flex 容器、白圆是它的子项，上下各空 2 由居中得出，不再写 top；
     左边空 2 是轨的左内边距。**左右切换照旧用 transform**：justify-content 没有过渡，换成 flex-end 白圆会跳过去、不滑 */
  .toggle .track {
    position: relative;
    flex: none;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    appearance: none;
    margin: 10px 0;
    padding: 0 2px;
    border: 0;
    cursor: pointer;
    width: 28px;
    border-radius: 999px;
    background: var(--effwerk-switch-track, light-dark(#c4c4c4, #4a4a4a));
    transition: background calc(0.15s * var(--effwerk-motion, 1)) ease;
  }
  .toggle .track:disabled {
    cursor: default;
  }
  .toggle .track::after {
    content: '';
    flex: none;
    height: calc(100% - 4px);
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--effwerk-surface);
    box-shadow: var(--effwerk-shadow-knob);
    transition: transform calc(0.15s * var(--effwerk-motion, 1)) ease;
  }
  .toggle .track[aria-checked='true'] {
    background: var(--effwerk-green);
  }
  .toggle .track[aria-checked='true']::after {
    /* 行程 = 轨宽 - 左右各空 2 - 白圆宽（translate 的百分比按白圆自己的宽算，白圆随轨高变也对） */
    transform: translateX(calc(24px - 100%));
  }
  @media (prefers-reduced-motion: reduce) {
    .toggle .track,
    .toggle .track::after {
      transition: none;
    }
  }
`;function f(e,{disabled:t=!1,onFlip:a}){const r=!!e.checked;return n`<div class="toggle" @click=${o=>o.stopPropagation()}>
    <span class="text">${e.label}</span>
    <button
      type="button"
      class="track"
      role="switch"
      aria-checked=${r?"true":"false"}
      aria-label=${e.label}
      ?disabled=${t}
      @click=${()=>a(!r)}
    ></button>
  </div>`}export{f as renderToggleSegment,d as toggleSegmentStyles};
