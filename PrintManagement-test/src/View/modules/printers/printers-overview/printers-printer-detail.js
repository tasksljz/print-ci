/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as y,css as w,html as s,nothing as d}from"../../../lit.js";import{tokens as g}from"../../../components/theme.js";import{stateChanged as p}from"../../../utils/state.js";import{Lifetime as v}from"../../../utils/lifetime.js";import{latest as S}from"../../../utils/latest.js";import{formatTimestamp as u}from"../../../utils/format.js";import{source as E,subscribe as x,unsubscribe as L}from"../../../utils/i18n.js";import*as T from"../../../service/api.js";import*as c from"../../../service/events.js";import*as k from"../../../service/router.js";import*as A from"../../../service/toast.js";import{END_REASON_LABEL as C,EVENT_KIND_LABEL as N,SEVERITY_LABEL as P,label as n}from"../service/printersenums.js";import{COLORANT_LABEL as _,CONDITION_LABEL as h,STATE_LABEL as O,SUPPLIES_STATUS_LABEL as b,SUPPLY_TYPE_LABEL as $}from"../service/printerslabels.js";import{conditionDetail as R,conditionsText as B,deviceReportText as D,loadFailedText as m,lowText as U,percentText as q,reachableText as I}from"../service/printersformat.js";import{eventText as j}from"../service/printersevents.js";import*as K from"./overviewapi.js";import"./printers-printer-note.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-readout.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";const t=E("printers"),M=[{key:"description",get label(){return t("Supply")},width:"1fr"},{key:"type",get label(){return t("Type")},width:"140px"},{key:"colorant",get label(){return t("Colour")},width:"90px"},{key:"percent",get label(){return t("Remaining")},width:"190px",align:"end"}],Y=[{key:"documentName",get label(){return t("Document")},width:"1fr"},{key:"owner",get label(){return t("Owner")},width:"110px"},{key:"status",get label(){return t("Job status")},width:"140px"},{key:"pages",get label(){return t("Pages")},width:"80px",align:"center"},{key:"lastChangedAt",get label(){return t("Last progress")},width:"170px",type:"datetime"}],F=[{key:"kind",get label(){return t("Fault")},width:"1fr"},{key:"severity",get label(){return t("Severity")},width:"90px"},{key:"startedAt",get label(){return t("Started")},width:"170px",type:"datetime"},{key:"endedAt",get label(){return t("Ended")},width:"170px"}],V=[{key:"occurredAt",get label(){return t("Time")},width:"170px",type:"datetime"},{key:"kind",get label(){return t("Kind")},width:"110px"},{key:"text",get label(){return t("Event")},width:"1fr"}];function J(i,e){return i.key==="description"?e.description||n($,e.type):i.key==="type"?n($,e.type):i.key==="colorant"?e.colorant?n(_,e.colorant):"":i.key==="percent"?e.low?s`<strong>${U(e)}</strong>`:q(e):e?.[i.key]??""}function Q(i,e){return i.key==="status"?e.stuck?t("@{status} (stuck)",{status:e.status.join(", ")}):e.status.join(", "):i.key==="pages"?`${e.pagesPrinted??0} / ${e.totalPages??0}`:e?.[i.key]??""}function W(i,e){return i.key==="kind"?R(e.kind,n(h,e.kind),e.alerts):i.key==="severity"?n(P,e.severity):i.key==="endedAt"?e.endedAt?`${u(e.endedAt)} · ${n(C,e.endReason)}`:t("Still open"):e?.[i.key]??""}function z(i,e){return i.key==="kind"?n(N,e.kind):i.key==="text"?j(e):e?.[i.key]??""}class G extends y{static properties={printerKey:{attribute:!1},tab:{attribute:!1},nested:{type:Boolean}};static styles=[g,w`
      :host {
        display: contents;
      }
    `];#s=null;get#e(){return this.#s}set#e(e){const r=this.#s;this.#s=e,p(this,"#item",r,e)}#a=!1;get#t(){return this.#a}set#t(e){const r=this.#a;this.#a=e,p(this,"#loading",r,e)}#n=!1;get#r(){return this.#n}set#r(e){const r=this.#n;this.#n=e,p(this,"#failed",r,e)}#d=S(()=>this.#o.signal);#l=null;#o=new v;constructor(){super(),this.printerKey=null,this.tab=null,this.nested=!1}connectedCallback(){super.connectedCallback(),this.#o.start(),x(this);const e=[c.on("printers.changed",r=>{this.#e&&String(r?.sourceId??"")===String(this.#e.sourceId)&&this.#i({quiet:!0})}),c.on("sys.reconnected",()=>{this.#e&&this.#i({quiet:!0})})];this.#l=()=>{for(const r of e)r()}}disconnectedCallback(){super.disconnectedCallback(),this.#o.stop(),L(this),this.#l?.(),this.#l=null}willUpdate(e){e.has("printerKey")&&this.printerKey&&this.#i()}async#i({quiet:e=!1}={}){const r=this.#d.next();e||(this.#t=!0);try{const a=await K.detail(this.printerKey,{signal:r.signal});if(!r.current)return;this.#r=!1,this.#e=a}catch(a){if(!r.current||a?.name==="AbortError")return;if(a instanceof T.ApiError&&a.status===404){A.warn(t("This printer no longer exists")),this.#f();return}this.#r=!0}finally{r.current&&(this.#t=!1)}}#f(){if(this.nested){this.dispatchEvent(new CustomEvent("printers-printer-sub-close",{bubbles:!0,composed:!0}));return}k.closeTo(k.withQuery(this.tab?.path??"/"))}#u(e){const r=e.status,a=(e.alerts??[]).map(o=>o.description).filter(Boolean),f=Object.entries(r.conditionsSince??{}).map(([o,l])=>`${n(h,o)} ${u(l)}`).join(", ");return s`<effwerk-fieldset label=${t("Status")} columns="3">
      <effwerk-readout label=${t("Status")} value=${n(O,r.state)}></effwerk-readout>
      <effwerk-readout label=${t("Current conditions")} value=${B(r.conditions,e.alerts)}></effwerk-readout>
      <effwerk-readout label=${t("Network")} value=${I(r.reachable)}></effwerk-readout>
      <effwerk-readout label=${t("In this status since")} type="datetime" value=${r.since??""}></effwerk-readout>
      <effwerk-readout label=${t("Checked at")} type="datetime" value=${r.updatedAt??""}></effwerk-readout>
      <effwerk-readout label=${t("Confirmed by the device")} value=${r.confidence==="device"?t("Yes"):r.confidence==="spooler"?t("No, Windows only"):""}></effwerk-readout>
      ${a.length?s`<effwerk-readout multiline style="grid-column: span 3" label=${t("Reported by the printer")} value=${a.join(`
`)}></effwerk-readout>`:d}
      ${f?s`<effwerk-readout style="grid-column: span 3" label=${t("Conditions since")} value=${f}></effwerk-readout>`:d}
    </effwerk-fieldset>`}#p(e){return s`<effwerk-fieldset label=${t("Device")} columns="3">
      <effwerk-readout label=${t("Driver")} value=${e.driverName??""}></effwerk-readout>
      <effwerk-readout label=${t("Address")} value=${e.address??""}></effwerk-readout>
      <effwerk-readout label=${t("Serial number")} value=${e.serial??""}></effwerk-readout>
      <effwerk-readout multiline style="grid-column: span 2" label=${t("Port")} value=${e.portName??""}></effwerk-readout>
      <effwerk-readout label=${t("Monitor")} value=${e.sourceName}></effwerk-readout>
      <effwerk-readout multiline style="grid-column: span 3" label=${t("Location (Windows)")} value=${e.location??""}></effwerk-readout>
      ${e.siblings?.length?s`<effwerk-readout style="grid-column: span 3" label=${t("Other queues on this device")} hint=${t("supplies and fault records are shared")} value=${e.siblings.join(", ")}></effwerk-readout>`:d}
    </effwerk-fieldset>`}#c(e){const r=e.supplies;return r.status!=="ok"?s`<effwerk-fieldset label=${t("Supplies")} columns="1">
        <effwerk-readout label=${t("Supply levels")} value=${r.deviceReports?.length?`${n(b,r.status)} · ${D(r.deviceReports)}`:n(b,r.status)}></effwerk-readout>
      </effwerk-fieldset>`:s`<effwerk-table-card label=${r.at?t("Supplies (read at @{time})",{time:u(r.at)}):t("Supplies")}><effwerk-table variant="card" aria-label=${r.at?t("Supplies (read at @{time})",{time:u(r.at)}):t("Supplies")}
     
      .columns=${M}
      .rows=${r.items}
      .cell=${J}
      empty-text=${t("The device reports no supplies")}
    ></effwerk-table></effwerk-table-card>`}#k(e){return s`<effwerk-table-card label=${t("Print queue")}><effwerk-table variant="card" aria-label=${t("Print queue")}
     
      .columns=${Y}
      .rows=${e.queue??[]}
      .cell=${Q}
      empty-text=${e.queue===null?t("The queue could not be read"):t("The queue is empty")}
    ></effwerk-table></effwerk-table-card>`}render(){const e=this.#e,r="/modules/printers/article.svg",a=l=>{l.stopPropagation(),this.#i()},f=this.nested?2:0,o=l=>{l.target===l.currentTarget&&(l.stopPropagation(),this.#f())};return e?s`<effwerk-page
      open
      level=${f}
      width="900"
      icon=${r}
      heading=${this.nested?t("Device details")+" · "+e.name:e.name}
      ?busy=${this.#t}
      failed=${m(this.#r,!0)}
      @effwerk-retry=${a}
      @effwerk-close=${o}
    >
      ${this.#u(e)} ${this.#p(e)} ${this.#c(e)} ${this.#k(e)}
      ${this.nested?d:s`<printers-printer-note .printer=${e} @printers-printer-note-saved=${l=>{l.stopPropagation(),this.#e={...this.#e,purpose:l.detail.purpose},this.dispatchEvent(new CustomEvent("printers-printer-changed",{bubbles:!0,composed:!0}))}}></printers-printer-note>`}
      <effwerk-table-card label=${t("Recent fault records")}><effwerk-table variant="card" aria-label=${t("Recent fault records")} .columns=${F} .rows=${e.faults} .cell=${W} empty-text=${t("No fault records")}></effwerk-table></effwerk-table-card>
      <effwerk-table-card label=${t("Recent events")}><effwerk-table variant="card" aria-label=${t("Recent events")} .columns=${V} .rows=${e.events} .cell=${z} empty-text=${t("No events received yet")}></effwerk-table></effwerk-table-card>
    </effwerk-page>`:s`<effwerk-page open level=${f} width="900" icon=${r} heading=${this.nested?t("Device details"):t("Printer")} ?busy=${this.#t}
        failed=${m(this.#r,!1)} @effwerk-retry=${a} @effwerk-close=${o}></effwerk-page>`}}customElements.get("printers-printer-detail")||customElements.define("printers-printer-detail",G);export{G as PrintersPrinterDetail};
