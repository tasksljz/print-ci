/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{css as l,html as h,nothing as o}from"../lit.js";import*as d from"./session.js";import{T as a}from"../utils/i18n.js";import"../components/effwerk-icon-button.js";const n=new Map,c=r=>`effkader.view.${r}:${d.personal()?.user?.id??""}`;function u(r){const e=c(r);let t=n.get(e)??null;try{t=localStorage.getItem(e)??t}catch{}return t==="card"||t==="list"?t:null}function f(r,e){const t=c(r);n.set(t,e);try{localStorage.setItem(t,e)}catch{}}function p(r){return r==="card"?"on":r==="list"?"":"auto"}class g{#e;#t=null;#s=[];#r=!1;#i;constructor(e,t,{fixed:s}={}){if(s!==void 0&&s!=="card")throw new Error(`TableView: fixed 只能是 'card'（${t}）`);this.#e=e,this.name=t,this.#i=s==="card",this.view=this.#i?"card":u(t),e.addController(this)}get stack(){return p(this.view)}get stacked(){return this.#r}hostUpdated(){if(this.#i)return;const e=[...this.#e.renderRoot?.querySelectorAll(`effwerk-table[data-view="${this.name}"]`)??[]];if(e.length===this.#s.length&&e.every((s,i)=>s===this.#s[i])||(this.#t?.disconnect(),this.#t=null,this.#s=e,!e.length))return;const t=()=>{const s=e.some(i=>i.hasAttribute("stacked"));s!==this.#r&&(this.#r=s,this.#e.requestUpdate())};this.#t=new MutationObserver(t);for(const s of e)this.#t.observe(s,{attributeFilter:["stacked"]});t()}hostDisconnected(){this.#t?.disconnect(),this.#t=null,this.#s=[]}button({slot:e="head"}={}){if(this.#i)return o;const t=this.#r;return h`<effwerk-icon-button
      slot=${e||o}
      tone="quiet"
      size="38"
      icon=${t?"/icons/table_rows_header.svg":"/icons/view_agenda.svg"}
      label=${t?a("Show as a list"):a("Show as cards")}
      @click=${()=>{this.view=t?"list":"card",f(this.name,this.view),this.#e.requestUpdate()}}
    ></effwerk-icon-button>`}}const m=l`
  .table-bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    padding: 5px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
  }
`;export{g as TableView,m as barStyles,u as load,f as save,p as stackOf};
