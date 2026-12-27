/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as e,html as t,css as s}from"../lit.js";import{tokens as o,trimTextBox as n}from"./theme.js";class r extends e{static styles=[o,s`
      :host {
        display: block;
        margin-bottom: 6px;
        color: var(--effwerk-text-label);
        font-family: var(--effwerk-font);
        font-size: 15px;
        line-height: 1;
      }
      span {
        ${n}
      }
    `];render(){return t`<span><slot></slot></span>`}}customElements.get("effwerk-legend")||customElements.define("effwerk-legend",r);export{r as EffwerkLegend};
