/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as h,css as p,html as o,nothing as f}from"../../../lit.js";import{tokens as u}from"../../../components/theme.js";import{stateChanged as n}from"../../../utils/state.js";import{source as c,subscribe as d,unsubscribe as b}from"../../../utils/i18n.js";import*as s from"../../../service/api.js";import*as a from"../../../service/toast.js";import*as l from"./registryapi.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-button.js";const e=c("printers");class m extends h{static properties={printerName:{attribute:!1}};static styles=[u,p`
      :host {
        display: contents;
      }

      .box {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      .box p {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
      }

      .box effwerk-button {
        align-self: flex-start;
      }

      pre {
        margin: 0;
        white-space: pre-wrap;
        font: inherit;
        font-size: 14px;
        line-height: 20px;
        color: var(--effwerk-text-muted);
      }
    `];#r=null;get#e(){return this.#r}set#e(t){const i=this.#r;this.#r=t,n(this,"#printed",i,t)}#s=!1;get#t(){return this.#s}set#t(t){const i=this.#s;this.#s=t,n(this,"#busy",i,t)}#n=null;get#i(){return this.#n}set#i(t){const i=this.#n;this.#n=t,n(this,"#result",i,t)}#a=s.submission();#o=s.submission();constructor(){super(),this.printerName=null}connectedCallback(){super.connectedCallback(),d(this)}disconnectedCallback(){super.disconnectedCallback(),b(this)}async#l(){if(!this.#t){this.#t=!0;try{this.#e=await l.printCalibration(this.printerName,this.#a.key),this.#a.fresh(),a.info(e("Calibration page submitted (job #@{id}): @{n} labels",{id:this.#e.job.id,n:this.#e.labels}))}catch(t){t instanceof s.ApiError&&t.status>=400&&t.status<500&&this.#a.fresh(),t instanceof s.ApiError&&t.unknown?a.warn(e("The result is unknown, please refresh to check")):a.error(t?.message??e("The operation failed"))}finally{this.#t=!1}}}async#h(t){if(t.stopPropagation(),this.#t)return;const i=t.detail.values;this.#t=!0,this.#i=null;try{await l.saveCalibration(this.printerName,{printableDotsPerLine:Number(i.dots),threshold:Number(i.threshold)},this.#o.key),this.#o.fresh(),this.#i={text:e("Calibration saved: the printer is calibrated"),ok:!0},this.dispatchEvent(new CustomEvent("printers-printer-panel-changed",{bubbles:!0,composed:!0}))}catch(r){r instanceof s.ApiError&&r.status>=400&&r.status<500&&this.#o.fresh(),this.#i={text:r?.message??e("The operation failed"),ok:!1}}finally{this.#t=!1}}render(){const t=this.#e,i=Array.isArray(t?.instructions)?t.instructions.join(`
`):t?.instructions??"";return o`<effwerk-page open level="2" width="620" icon="/icons/tune_24.svg" heading=${e("Calibrate")+" · "+this.printerName}
      @effwerk-close=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),this.dispatchEvent(new CustomEvent("printers-printer-sub-close",{bubbles:!0,composed:!0})))}}>
      <div class="box">
        <p>${e("Step 1: print the calibration page (three labels: a dots-per-line ruler, barcode modules 1–4 dots, a threshold ladder).")}</p>
        <effwerk-button ?disabled=${this.#t} @click=${()=>{this.#l()}}>${e(t?"Print it again":"Print the calibration page")}</effwerk-button>
        ${i?o`<pre>${i}</pre>`:f}
      </div>
      <p>${e("Step 2: read the labels and fill in what you see.")}</p>
      <effwerk-form floating submit-label=${e("Save calibration")} submitting-label=${e("Saving…")} ?submitting=${this.#t} .result=${this.#i} @effwerk-form-submit=${r=>{this.#h(r)}}>
        <effwerk-fieldset columns="2">
          <effwerk-input name="dots" label=${e("Printable dots per line")} required help=${e("The rightmost ruler mark printed completely")}></effwerk-input>
          <effwerk-input name="threshold" label=${e("Black threshold")} required help=${t?.thresholds?e("One of @{list}: the clearest cell",{list:t.thresholds.join(", ")}):e("The clearest cell of the threshold ladder")}></effwerk-input>
        </effwerk-fieldset>
      </effwerk-form>
    </effwerk-page>`}}customElements.get("printers-printer-calibrate")||customElements.define("printers-printer-calibrate",m);export{m as PrintersPrinterCalibrate};
