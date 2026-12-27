/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as o,css as n,html as l,nothing as a}from"../../../lit.js";import{source as u}from"../../../utils/i18n.js";import*as s from"../../../service/router.js";import*as r from"../../../service/toast.js";import"./print-job-submit.js";const i=u("print");class p extends o{static properties={base:{attribute:!1},route:{attribute:!1},level:{attribute:!1},layer:{attribute:!1}};static styles=n`
    :host {
      display: contents;
    }
  `;constructor(){super(),this.base=null,this.route=null,this.level=1,this.layer=null}willUpdate(t){t.has("route")&&this.route?.segments?.length&&(r.warn(i("This address does not exist")),s.replace(this.base))}render(){return this.route?.segments?.length?a:l`<print-job-submit
      @print-job-submitted=${t=>{t.stopPropagation();const{ids:e}=t.detail;r.info(e.length===1?i("Print job #@{id} submitted",{id:e[0]}):i("@{n} print jobs submitted",{n:e.length})),this.dispatchEvent(new CustomEvent("layer-changed",{bubbles:!0,composed:!0})),s.closeTo(this.base)}}
      @print-job-close=${t=>{t.stopPropagation(),s.closeTo(this.base)}}
    ></print-job-submit>`}}customElements.get("print-file-layer")||customElements.define("print-file-layer",p);export{p as PrintFileLayer};
