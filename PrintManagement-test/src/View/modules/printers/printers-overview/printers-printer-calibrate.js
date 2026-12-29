/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as h,css as p,html as o,nothing as u}from"../../../lit.js";import{tokens as f}from"../../../components/theme.js";import{stateChanged as n}from"../../../utils/state.js";import{source as c,subscribe as d,unsubscribe as b}from"../../../utils/i18n.js";import*as r from"../../../service/api.js";import*as a from"../../../service/toast.js";import*as l from"./registryapi.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-button.js";const e=c("printers");class m extends h{static properties={server:{attribute:!1},printerName:{attribute:!1}};static styles=[f,p`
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
    `];#i=null;get#e(){return this.#i}set#e(t){const s=this.#i;this.#i=t,n(this,"#printed",s,t)}#r=!1;get#t(){return this.#r}set#t(t){const s=this.#r;this.#r=t,n(this,"#busy",s,t)}#n=null;get#s(){return this.#n}set#s(t){const s=this.#n;this.#n=t,n(this,"#result",s,t)}#a=0;get#o(){return this.#a}set#o(t){const s=this.#a;this.#a=t,n(this,"#savedRound",s,t)}#l=r.submission();#h=r.submission();constructor(){super(),this.server=null,this.printerName=null}connectedCallback(){super.connectedCallback(),d(this)}disconnectedCallback(){super.disconnectedCallback(),b(this)}async#p(){if(!this.#t){this.#t=!0;try{this.#e=await l.printCalibration(this.server,this.printerName,this.#l.key),this.#l.fresh(),a.info(e("Calibration page submitted (job #@{id}): @{n} labels",{id:this.#e.job.id,n:this.#e.labels}))}catch(t){t instanceof r.ApiError&&t.status>=400&&t.status<500&&this.#l.fresh(),t instanceof r.ApiError&&t.unknown?a.warn(e("The result is unknown, please refresh to check")):a.error(t?.message??e("The operation failed"))}finally{this.#t=!1}}}async#u(t){if(t.stopPropagation(),this.#t)return;const s=t.detail.values;this.#t=!0,this.#s=null;try{await l.saveCalibration(this.server,this.printerName,{printableDotsPerLine:Number(s.dots),threshold:Number(s.threshold)},this.#h.key),this.#h.fresh(),this.#o+=1,this.#s={text:e("Calibration saved: the printer is calibrated"),ok:!0},this.dispatchEvent(new CustomEvent("printers-printer-panel-changed",{bubbles:!0,composed:!0}))}catch(i){i instanceof r.ApiError&&i.status>=400&&i.status<500&&this.#h.fresh(),this.#s={text:i?.message??e("The operation failed"),ok:!1}}finally{this.#t=!1}}render(){const t=this.#e,s=Array.isArray(t?.instructions)?t.instructions.join(`
`):t?.instructions??"";return o`<effwerk-page open level="2" width="620" icon="/icons/tune_24.svg" heading=${e("Calibrate")+" · "+this.printerName}
      @effwerk-close=${i=>{i.target===i.currentTarget&&(i.stopPropagation(),this.dispatchEvent(new CustomEvent("printers-printer-sub-close",{bubbles:!0,composed:!0})))}}>
      <div class="box">
        <p>${e("Step 1: print the calibration page (three labels: a dots-per-line ruler, barcode modules 1–4 dots, a threshold ladder).")}</p>
        <effwerk-button ?disabled=${this.#t} @click=${()=>{this.#p()}}>${e(t?"Print it again":"Print the calibration page")}</effwerk-button>
        ${s?o`<pre>${s}</pre>`:u}
      </div>
      <p>${e("Step 2: read the labels and fill in what you see.")}</p>
      <effwerk-form floating .pristineKey=${this.#o} submit-label=${e("Save calibration")} submitting-label=${e("Saving…")} ?submitting=${this.#t} .result=${this.#s} @effwerk-form-submit=${i=>{this.#u(i)}}>
        <effwerk-fieldset columns="2">
          <effwerk-input name="dots" label=${e("Printable dots per line")} required help=${e("The rightmost ruler mark printed completely")}></effwerk-input>
          <effwerk-input name="threshold" label=${e("Black threshold")} required help=${t?.thresholds?e("One of @{list}: the clearest cell",{list:t.thresholds.join(", ")}):e("The clearest cell of the threshold ladder")}></effwerk-input>
        </effwerk-fieldset>
      </effwerk-form>
    </effwerk-page>`}}customElements.get("printers-printer-calibrate")||customElements.define("printers-printer-calibrate",m);export{m as PrintersPrinterCalibrate};
