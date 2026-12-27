/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as o,html as a,css as n,nothing as s}from"../../../../lit.js";import{tokens as u}from"../../../../components/theme.js";import{stateChanged as f}from"../../../../utils/state.js";import{DASH as i,formatTimestamp as m}from"../../../../utils/format.js";import*as d from"../../../../service/api.js";import*as l from"../../../../service/router.js";import*as p from"../../../../service/session.js";import*as c from"./statusapi.js";import{jobText as k,jobTitle as w,moduleText as b}from"./jobtext.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-readout.js";import{T as t,locale as h,subscribe as g,unsubscribe as $}from"../../../../utils/i18n.js";class y extends o{static properties={name:{attribute:!1},worker:{attribute:!1}};static styles=[u,n`
      :host {
        display: contents;
      }
    `];#t=!1;get#e(){return this.#t}set#e(e){const r=this.#t;this.#t=e,f(this,"#busy",r,e)}constructor(){super(),this.name=null,this.worker=null,this.addEventListener("effwerk-close",e=>{e.stopPropagation(),l.closeTo(l.withQuery(null,{panelWorker:null}))})}connectedCallback(){super.connectedCallback(),g(this)}disconnectedCallback(){super.disconnectedCallback(),$(this)}async#a(){if(!this.#e){this.#e=!0;try{await c.restartWorker(this.name),this.dispatchEvent(new CustomEvent("panel-worker-restarted",{bubbles:!0,composed:!0}))}catch(e){d.reportError(e)}finally{this.#e=!1}}}#s(){const e=this.worker;return e?.canRestart?this.#e?[{value:"restart",label:t("Restarting…"),disabled:!0}]:[{value:"restart",label:t("Restart"),confirm:t("Restart this worker?"),confirmColor:"green",disabled:!(e.status==="running"||e.status==="waiting")}]:[]}#r(e){return e?m(e,p.displayTimeZone()):i}#i(e){return e.status==="running"?t("Running"):e.status==="waiting"?t("Waiting to restart"):e.status==="stopping"?t("Stopping…"):e.status==="pending"?t("Waiting for initialization"):t("Stopped")}#l(e){const r=k(e);return a`
      <effwerk-fieldset label=${t("Basic information")} columns="3">
        <effwerk-readout style="grid-column: span 2" label=${t("Worker")} multiline value=${r.label}></effwerk-readout>
        <effwerk-readout label=${t("Module")} multiline value=${b(e)}></effwerk-readout>
        ${r.help?a`<effwerk-readout style="grid-column: span 3" label=${t("Description")} multiline value=${r.help}></effwerk-readout>`:s}
        <effwerk-readout style="grid-column: span 3" label=${t("How it runs")} multiline value=${t("Runs continuously from system start and restarts automatically if it stops unexpectedly.")}></effwerk-readout>
        <effwerk-readout style="grid-column: span 3" label=${t("Permission to restart manually")} multiline value=${r.perms.length?new Intl.ListFormat(h(),{type:"conjunction"}).format(r.perms):t("Administrators only")}></effwerk-readout>
      </effwerk-fieldset>
      <effwerk-fieldset label=${t("Current status")} columns="3">
        <effwerk-readout label=${t("Status")} value=${this.#i(e)}></effwerk-readout>
        <effwerk-readout label=${t("Started at")} value=${this.#r(e.startedAt)}></effwerk-readout>
        <effwerk-readout label=${t("Restarts")} value=${String(e.restarts)}></effwerk-readout>
        <effwerk-readout label=${t("Next automatic restart")} value=${e.status==="waiting"?this.#r(e.nextAt):i}></effwerk-readout>
        <effwerk-readout style="grid-column: span 2" label=${t("Last error time")} value=${this.#r(e.lastErrorAt)}></effwerk-readout>
        <effwerk-readout style="grid-column: span 3" label=${t("Last error")} multiline value=${e.lastError??""}></effwerk-readout>
      </effwerk-fieldset>
    `}render(){const e=this.worker;return a`
      <effwerk-page
        open
        level="1"
        width="760"
        icon="/icons/article.svg"
        heading=${t("Background worker · @{name}",{name:e?w(e):this.name??""})}
        ?busy=${!e}
        .menu=${this.#s()}
        @effwerk-menu=${r=>{r.stopPropagation(),r.detail.value==="restart"&&this.#a()}}
      >
        ${e?this.#l(e):s}
      </effwerk-page>
    `}}customElements.get("panel-worker-detail")||customElements.define("panel-worker-detail",y);export{y as PanelWorkerDetail};
