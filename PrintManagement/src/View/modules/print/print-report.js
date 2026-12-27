/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as d,css as p,html as l}from"../../lit.js";import{tokens as c}from"../../components/theme.js";import{stateChanged as a}from"../../utils/state.js";import{Lifetime as h}from"../../utils/lifetime.js";import{source as b,subscribe as m,unsubscribe as k}from"../../utils/i18n.js";import*as u from"../../service/api.js";import*as o from"../../service/router.js";import{SOURCE_LABEL as y,label as w}from"./service/printenums.js";import"../../components/effwerk-page.js";import"../../components/effwerk-chart.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-input.js";import"../../components/effwerk-select.js";import"../../components/effwerk-table.js";import"../../components/effwerk-table-card.js";const r=b("print"),g=()=>[{key:"jobs",label:r("Jobs"),width:"100px",align:"center"},{key:"labels",label:r("Labels printed"),width:"130px",align:"center"},{key:"failed",label:r("Failed"),width:"100px",align:"center"}];class $ extends d{static styles=[c,p`
      :host {
        display: contents;
      }

      effwerk-select {
        --effwerk-select-height: 42px;
        max-width: 220px;
      }
    `];#r=null;get#i(){return this.#r}set#i(e){const i=this.#r;this.#r=e,a(this,"#data",i,e)}#a=30;get#t(){return this.#a}set#t(e){const i=this.#a;this.#a=e,a(this,"#days",i,e)}#s=!1;get#e(){return this.#s}set#e(e){const i=this.#s;this.#s=e,a(this,"#failed",i,e)}#l=new h;connectedCallback(){super.connectedCallback(),m(this),this.#l.start(),this.#o()}disconnectedCallback(){super.disconnectedCallback(),k(this),this.#l.stop()}async#o(){try{this.#i=await u.get("/print/reports/summary",{days:this.#t},{signal:this.#l.signal,heavy:!0}),this.#e=!1}catch(e){e?.name!=="AbortError"&&(this.#e=!0)}}render(){const e=this.#i,i=(e?.sources??[]).map(t=>({...t,key:w(y,t.key)})),s=(t,n,f)=>l`<effwerk-table-card label=${t}><effwerk-table variant="card" aria-label=${t} page-size="0" empty-text=${r("No print jobs in this period")}
      .columns=${[{key:"key",label:n,width:"1fr"},...g()]} .rows=${f} row-key="key"></effwerk-table></effwerk-table-card>`;return l`<effwerk-page open level="1" width="860" icon="/modules/print/print.svg" heading=${r("Printing statistics")}
      ?busy=${!e&&!this.#e} failed=${this.#e?r("Loading failed."):""}
      @effwerk-retry=${t=>{t.stopPropagation(),this.#o()}}
      @effwerk-close=${t=>{t.target===t.currentTarget&&(t.stopPropagation(),o.closeTo(o.DASHBOARD))}}>
      <effwerk-select label=${r("Period")} .options=${[7,30,90].map(t=>({value:String(t),label:r("Last @{n} days",{n:t})}))} .value=${String(this.#t)}
        @effwerk-change=${t=>{t.stopPropagation(),this.#t=Number(t.detail.value),this.#o()}}></effwerk-select>
      <effwerk-fieldset columns="3">
        <effwerk-input label=${r("Jobs")} readonly .value=${e?String(e.total.jobs):""}></effwerk-input>
        <effwerk-input label=${r("Labels printed")} readonly .value=${e?String(e.total.labels):""}></effwerk-input>
        <effwerk-input label=${r("Failed")} readonly .value=${e?String(e.total.failed):""}></effwerk-input>
      </effwerk-fieldset>
      <effwerk-chart type="bar" height="220" x-type="date" label=${r("Labels printed per day")}
        .rows=${e?.days??[]} .x=${t=>t.day}
        .series=${[{key:"labels",label:r("Labels printed")},{key:"failed",label:r("Failed")}]}
        ?pending=${!e}></effwerk-chart>
      ${s(r("By printer"),r("Printer"),e?.printers??[])}
      ${s(r("By source"),r("Source"),i)}
    </effwerk-page>`}}customElements.get("print-report")||customElements.define("print-report",$);export{$ as PrintReport};
