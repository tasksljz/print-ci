/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as o,css as n,html as r,nothing as s}from"../../../lit.js";import{tokens as a}from"../../../components/theme.js";import{source as i,subscribe as l,unsubscribe as f}from"../../../utils/i18n.js";import{streamText as u}from"../service/printersformat.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-readout.js";const t=i("printers");class c extends o{static properties={monitor:{attribute:!1}};static styles=[a,n`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];constructor(){super(),this.monitor=null}connectedCallback(){super.connectedCallback(),l(this)}disconnectedCallback(){super.disconnectedCallback(),f(this)}render(){const e=this.monitor;return e?r`
      <effwerk-fieldset label=${t("Printer events")} columns="3">
        <effwerk-readout label=${t("Event stream")} value=${e.enabled?u(e):t("Not enabled")}></effwerk-readout>
        <effwerk-readout label=${t("Event stream since")} type="datetime" value=${e.streamAt??""}></effwerk-readout>
        <effwerk-readout label=${t("Last event received")} type="datetime" value=${e.lastEventAt??""}></effwerk-readout>
        <effwerk-readout label=${t("Last synchronised")} type="datetime" value=${e.lastSyncAt??""}></effwerk-readout>
        <effwerk-readout label=${t("Windows print spooler")} value=${e.diagnostics?e.diagnostics.spoolerRunning?t("Running"):t("Stopped"):""}></effwerk-readout>
        ${e.enabled&&e.streamFailures>0?r`<effwerk-readout label=${t("Consecutive failures")} value=${t("@{n} times",{n:e.streamFailures})}></effwerk-readout>`:s}
      </effwerk-fieldset>
    `:s}}customElements.get("printers-service-monitor")||customElements.define("printers-service-monitor",c);export{c as PrintersServiceMonitor};
