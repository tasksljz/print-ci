/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as a,css as o,html as i,nothing as p}from"../../../lit.js";import{tokens as l}from"../../../components/theme.js";import{source as c,subscribe as m,unsubscribe as f}from"../../../utils/i18n.js";import{groupPapers as u,paperSize as h}from"../service/papersizes.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";const t=c("printers"),b=[{key:"name",get label(){return t("Name")},width:"1fr"},{key:"size",get label(){return t("Size (mm)")},width:"180px"}];class d extends a{static properties={printerName:{attribute:!1},papers:{attribute:!1}};static styles=[l,o`
      :host {
        display: contents;
      }

      effwerk-table {
        --effwerk-table-row-height: 40px;
        --effwerk-clamp-lines: 1;
      }
    `];constructor(){super(),this.printerName=null,this.papers=[]}connectedCallback(){super.connectedCallback(),m(this)}disconnectedCallback(){super.disconnectedCallback(),f(this)}#t(e){e.target===e.currentTarget&&(e.stopPropagation(),this.dispatchEvent(new CustomEvent("printers-printer-sub-close",{bubbles:!0,composed:!0})))}#e(e,r){if(!r.length)return p;const s=r.map(n=>({name:n.name,size:h(n)}));return i`<effwerk-table-card label=${e}><effwerk-table variant="card" aria-label=${e} .columns=${b} .rows=${s}></effwerk-table></effwerk-table-card>`}render(){const{common:e,envelopes:r,others:s}=u(this.papers);return i`<effwerk-page open level="2" width="600" icon="/icons/article.svg" heading=${t("Paper sizes")+" · "+(this.printerName??"")} @effwerk-close=${n=>this.#t(n)}>
      ${this.#e(t("Common sizes (@{n})",{n:e.length}),e)}
      ${this.#e(t("Envelopes (@{n})",{n:r.length}),r)}
      ${this.#e(t("Other sizes (@{n})",{n:s.length}),s)}
    </effwerk-page>`}}customElements.get("printers-printer-papers")||customElements.define("printers-printer-papers",d);export{d as PrintersPrinterPapers};
