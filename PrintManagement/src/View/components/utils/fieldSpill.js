/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{css as n}from"../../lit.js";const c=n`
  .control {
    grid-row: 2;
    grid-column: 1;
    align-self: start;
    min-width: 0;
  }
  .spill {
    display: none;
    grid-row: 3;
    grid-column: 1;
  }
  :host([data-spill]) .spill {
    display: block;
  }
`;function s(t){const o=t.renderRoot,e=o?.querySelector(".control"),r=o?.querySelector(".spill"),l=o?.querySelector(".box");if(!e||!r||!l)return;if(getComputedStyle(t).display!=="grid"){t.removeAttribute("data-spill"),e.style.marginBottom="";return}const i=Math.max(0,e.offsetHeight-(parseFloat(getComputedStyle(l).minHeight)||42));t.setAttribute("data-spill",""),e.style.marginBottom=`${-i}px`,r.style.height=`${i}px`}function a(t){const o=new ResizeObserver(()=>s(t));return t.updateComplete.then(()=>{const e=t.renderRoot?.querySelector(".control");e&&o.observe(e)}),()=>o.disconnect()}export{s as applySpill,c as fieldSpillStyles,a as observeSpill};
