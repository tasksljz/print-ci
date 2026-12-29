/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as p,css as l,html as h,keyed as a,nothing as f}from"../../../lit.js";import{tokens as c}from"../../../components/theme.js";import{stateChanged as u}from"../../../utils/state.js";import{keepScroll as m}from"../../../utils/keepscroll.js";import{source as d,subscribe as b,unsubscribe as k}from"../../../utils/i18n.js";import*as n from"../../../service/api.js";import*as y from"../../../service/session.js";import*as g from"./overviewapi.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";const r=d("printers");class w extends p{static properties={printer:{attribute:!1}};static styles=[c,l`
      :host {
        display: contents;
      }
    `];#o=!1;get#e(){return this.#o}set#e(t){const e=this.#o;this.#o=t,u(this,"#busy",e,t)}#n=null;get#t(){return this.#n}set#t(t){const e=this.#n;this.#n=t,u(this,"#result",e,t)}#u="";get#s(){return this.#u}set#s(t){const e=this.#u;this.#u=t,u(this,"#error",e,t)}#l=0;#p=n.submission();#i=null;constructor(){super(),this.printer=null}connectedCallback(){super.connectedCallback(),b(this)}disconnectedCallback(){super.disconnectedCallback(),k(this)}willUpdate(t){t.has("printer")&&this.#r(t.get("printer"))!==this.#r(this.printer)&&(this.#t=null,this.#s="")}#r(t){return t?`${t.sourceId}.${t.monitorId}`:""}async#a(t){if(t.stopPropagation(),this.#e)return;const e=this.printer,i={monitorId:e.monitorId,purpose:t.detail.values.purpose??""},o=JSON.stringify([e.sourceId,i]);this.#i!==null&&this.#i!==o&&this.#p.fresh(),this.#i=o,this.#e=!0,this.#t=null,this.#s="";try{const s=await g.savePurpose(e.sourceId,i,this.#p.key);if(this.#h(),this.#r(e)!==this.#r(this.printer))return;m(this.renderRoot.querySelector("effwerk-form")),this.#l+=1,this.printer={...e,purpose:s.purpose},this.#t={text:r("Saved"),ok:!0},this.dispatchEvent(new CustomEvent("printers-printer-note-saved",{bubbles:!0,composed:!0,detail:{purpose:s.purpose}}))}catch(s){s instanceof n.ApiError&&s.status>=400&&s.status<500&&this.#h(),this.#f(s)}finally{this.#e=!1}}#h(){this.#p.fresh(),this.#i=null}#f(t){if(!(t instanceof n.ApiError)){this.#t={text:t?.message??r("The operation failed"),ok:!1};return}if(!(t.status===401||t.code===40102)){if(t.unknown){this.#t={text:r("The result is unknown, please refresh to check"),ok:!1};return}if(t.code===40001){const e=n.serverErrors(t,[{key:"purpose",label:r("Note")}]);this.#s=e.fields.purpose??"",this.#t=e.result;return}this.#t={text:t.message,ok:!1}}}render(){const t=this.printer;if(!t)return f;const e=!y.can("printers.edit"),i=t.purpose??"",o=JSON.stringify([this.#r(t),i,this.#l]);return a(o,h`<effwerk-form floating
      submit-label=${e?"":r("Save")}
      submitting-label=${r("Saving…")}
      ?submitting=${this.#e}
      .result=${this.#t}
      .pristineKey=${o}
      @effwerk-form-submit=${s=>{this.#a(s)}}
    >
      <effwerk-fieldset columns="1">
        <effwerk-input name="purpose" label=${r("Note")} help=${e?"":r("For example the location, the department or the paper tray it uses")} ?readonly=${e} .value=${i} .error=${this.#s}></effwerk-input>
      </effwerk-fieldset>
    </effwerk-form>`)}}customElements.get("printers-printer-note")||customElements.define("printers-printer-note",w);export{w as PrintersPrinterNote};
