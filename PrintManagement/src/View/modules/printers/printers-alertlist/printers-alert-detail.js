/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as k,css as b,html as d,nothing as u}from"../../../lit.js";import{tokens as g}from"../../../components/theme.js";import{stateChanged as n}from"../../../utils/state.js";import{latest as w}from"../../../utils/latest.js";import{Lifetime as y}from"../../../utils/lifetime.js";import{formatTypedValue as a}from"./alertformat.js";import{source as $,subscribe as v,unsubscribe as E}from"../../../utils/i18n.js";import*as l from"../../../service/api.js";import*as c from"../../../service/events.js";import*as h from"../../../service/router.js";import*as A from"../../../service/session.js";import*as o from"../../../service/toast.js";import{label as f}from"../service/printersenums.js";import{loadFailedText as L}from"../service/printersformat.js";import*as p from"./alertlistapi.js";import{ALERT_EVENT_LABEL as T,ALERT_LEVEL_LABEL as C,ALERT_STATE_LABEL as P,ALERT_TYPE_LABEL as x}from"./alertlabels.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";const t=$("printers"),I=[{key:"client",get label(){return t("Connected system")},width:"1fr"},{key:"event",get label(){return t("Event")},width:"120px"},{key:"result",get label(){return t("Result")},width:"1fr"},{key:"attempts",get label(){return t("Attempts")},width:"100px",align:"center"},{key:"createdAt",get label(){return t("Created")},width:"180px",type:"datetime"}];function S(s,e){return s.key==="event"?f(T,e.event):s.key==="result"?e.deliveredAt?t("Delivered @{at}",{at:a(e.deliveredAt)}):e.givenUpAt?t("Given up: @{error}",{error:e.lastError??""}):e.lastError?t("Retrying: @{error}",{error:e.lastError}):t("Pending"):e?.[s.key]??""}class _ extends k{static properties={alertId:{attribute:!1},base:{attribute:!1}};static styles=[g,b`
      :host {
        display: contents;
      }
    `];#n=null;get#e(){return this.#n}set#e(e){const r=this.#n;this.#n=e,n(this,"#alert",r,e)}#a=!1;get#r(){return this.#a}set#r(e){const r=this.#a;this.#a=e,n(this,"#loading",r,e)}#l=!1;get#i(){return this.#l}set#i(e){const r=this.#l;this.#l=e,n(this,"#failed",r,e)}#o=!1;get#t(){return this.#o}set#t(e){const r=this.#o;this.#o=e,n(this,"#busy",r,e)}#f=new y;#c=w(()=>this.#f.signal);#d=l.submission();#u=null;constructor(){super(),this.alertId=null,this.base=null}connectedCallback(){super.connectedCallback(),v(this),this.#f.start();const e=[c.on("printers.alert",()=>{this.#s()}),c.on("sys.reconnected",()=>{this.#s()})];this.#u=()=>{for(const r of e)r()}}disconnectedCallback(){super.disconnectedCallback(),E(this),this.#f.stop(),this.#u?.(),this.#u=null}willUpdate(e){e.has("alertId")&&(this.#e=null,this.#s())}async#s(){const e=this.#c.next();this.#r=!0;try{const r=await p.detail(this.alertId,{signal:e.signal});if(!e.current)return;this.#e=r,this.#i=!1}catch(r){if(!e.current||r?.name==="AbortError")return;if(r instanceof l.ApiError&&r.status===404){o.warn(t("This alert no longer exists")),h.replace(this.base);return}this.#i=!0}finally{e.current&&(this.#r=!1)}}#h(){const e=this.#e;return!e||!A.can("printers.alerts")||e.state!=="OPEN"?[]:[{value:"acknowledge",label:this.#t?t("Acknowledging…"):t("Acknowledge"),disabled:this.#t,confirm:t("Mark this alert as being handled? Subscribed systems are notified."),confirmColor:"green"}]}async#p(e){if(e.stopPropagation(),!(e.detail.value!=="acknowledge"||this.#t)){this.#t=!0;try{this.#e=await p.acknowledge(this.alertId,this.#d.key),this.#d.fresh(),o.info(t("Alert acknowledged")),this.dispatchEvent(new CustomEvent("printers-alert-changed",{bubbles:!0,composed:!0}))}catch(r){r instanceof l.ApiError&&r.unknown?o.warn(t("The result is unknown, please refresh to check")):((!(r instanceof l.ApiError)||r.status<500)&&this.#d.fresh(),o.error(r?.message??t("The operation failed")))}finally{this.#t=!1}}}render(){const e=this.#e,r=L(this.#i,!!e),m=e?f(x,e.type):t("Alert");return d`
      <effwerk-page
        open
        level="2"
        width="900"
        icon="/icons/article.svg"
        heading=${m}
        ?busy=${this.#r&&!e}
        failed=${r}
        @effwerk-retry=${i=>{i.stopPropagation(),this.#s()}}
        .menu=${this.#h()}
        @effwerk-menu=${i=>{this.#p(i)}}
        @effwerk-close=${i=>{i.target===i.currentTarget&&(i.stopPropagation(),h.closeTo(this.base))}}
      >
        ${e?d`
              <effwerk-fieldset label=${t("Alert")} columns="3">
                <effwerk-input label=${t("Level")} readonly .value=${f(C,e.level)}></effwerk-input>
                <effwerk-input label=${t("Status")} readonly .value=${f(P,e.state)}></effwerk-input>
                <effwerk-input label=${t("Printer")} readonly .value=${e.printerName??""}></effwerk-input>
                <effwerk-input label=${t("Since")} readonly .value=${a(e.since)}></effwerk-input>
                <effwerk-input label=${t("Acknowledged at")} readonly .value=${a(e.acknowledgedAt)}></effwerk-input>
                <effwerk-input label=${t("Acknowledged by")} readonly .value=${e.acknowledgedBy?e.acknowledgedByName??t("Unknown user"):""}></effwerk-input>
                <effwerk-input label=${t("Cleared at")} readonly .value=${a(e.clearedAt)}></effwerk-input>
                ${e.detail?.jobId?d`<effwerk-input label=${t("Print job")} readonly .value=${`#${e.detail.jobId}${e.detail.documentName?` · ${e.detail.documentName}`:""}`} style="grid-column: span 2"></effwerk-input>`:u}
              </effwerk-fieldset>
              <effwerk-table-card label=${t("Push to connected systems")}>
                <effwerk-table
                  variant="card"
                  aria-label=${t("Push to connected systems")}
                  page-size="0"
                  row-key="eventId"
                  empty-text=${t("No connected system subscribes to this alert")}
                  .columns=${I}
                  .rows=${e.deliveries}
                  .cell=${S}
                ></effwerk-table>
              </effwerk-table-card>
            `:u}
      </effwerk-page>
    `}}customElements.get("printers-alert-detail")||customElements.define("printers-alert-detail",_);export{_ as PrintersAlertDetail};
