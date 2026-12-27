/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as c,html as i,css as p,nothing as o}from"../../../../lit.js";import{tokens as h}from"../../../../components/theme.js";import{stateChanged as n}from"../../../../utils/state.js";import{Lifetime as m}from"../../../../utils/lifetime.js";import*as g from"../../../../service/api.js";import*as f from"../../../../service/router.js";import*as k from"../../../../service/toast.js";import*as u from"./logsapi.js";import{levelText as $,sourceText as b}from"./logsformat.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-json-view.js";import"../../../../components/effwerk-readout.js";import"../../../../components/effwerk-copy-button.js";import{T as r,subscribe as w,unsubscribe as v}from"../../../../utils/i18n.js";function d(a){if(!(typeof a!="string"||!/^\s*[[{]/.test(a)))try{return JSON.parse(a)}catch{return}}const y=Object.freeze(["message","at","ref","device","version","ip","user","kind","type","stack","pid"]),x=Object.freeze(["user","ip"]);class E extends c{static properties={logId:{attribute:!1},sources:{attribute:!1}};static styles=[h,p`
      :host {
        display: contents;
      }

      .missing {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
      }
    `];#i=void 0;#n={};get#t(){return this.#i}set#t(e){const t=this.#i;this.#i=e,n(this,"#row",t,e)}#l=0;#s=new m;#a=!1;get#r(){return this.#a}set#r(e){const t=this.#a;this.#a=e,n(this,"#exporting",t,e)}constructor(){super(),this.logId=null,this.sources=new Map,this.addEventListener("effwerk-close",e=>{e.stopPropagation(),f.closeTo(f.withQuery(null,{panelLog:null}))})}#o=!1;get#e(){return this.#o}set#e(e){const t=this.#o;this.#o=e,n(this,"#failed",t,e)}connectedCallback(){super.connectedCallback(),this.#s.start(),w(this)}disconnectedCallback(){super.disconnectedCallback(),this.#s.stop(),v(this)}willUpdate(e){e.has("logId")&&this.logId&&(this.#t=void 0,this.#e=!1,this.#f())}async#f(){const e=++this.#l;try{const t=await u.entry(this.logId,{signal:this.#s.signal});if(e!==this.#l)return;this.#n=t.users??{},this.#t=t.list[0]??null,this.#e=!1}catch(t){e===this.#l&&t?.name!=="AbortError"&&(this.#e=!0)}}#u(e){return e?this.#n[e]??r("Unknown user"):""}#h(e){const t=e.fields,s=[];return t.user&&s.push({value:"user",label:r("Logs of this user 10 minutes before and after")}),t.req&&e.event!=="client-error"&&s.push({value:"req",label:r("All logs of this request")}),s.push(this.#r?{value:"export",label:r("Exporting…"),disabled:!0}:{value:"export",label:r("Export for feedback")}),s}#m=e=>{e.stopPropagation();const t=this.#t,s=e.detail?.value;if(!t)return;if(s==="export"){this.#g(t);return}let l=null;s==="user"?l={user:t.fields.user,userName:this.#u(t.fields.user),around:t.at}:s==="req"&&(l={req:t.fields.req}),l&&this.dispatchEvent(new CustomEvent("panel-logs-filter",{detail:l,bubbles:!0,composed:!0}))};async#g(e){if(!this.#r){this.#r=!0;try{const t=e.fields.req&&e.event!=="client-error"?{req:e.fields.req,around:e.at}:{id:e.id};await u.exportFile(t,{signal:this.#s.signal})}catch(t){t?.name!=="AbortError"&&g.reportError(t)}finally{this.#r=!1}}}#k=()=>{k.warn(r("Copying failed, please select the text and copy it manually"))};#d(e){const t=e.fields;return i`
      <effwerk-readout label=${r("Time")} type="datetime" value=${e.at}></effwerk-readout>
      <effwerk-readout label=${r("Level")} value=${$(e.level)}></effwerk-readout>
      <effwerk-readout label=${r("Source")} value=${b(this.sources,e.tag)}></effwerk-readout>
      <effwerk-readout label=${r("Event")} value=${e.event}></effwerk-readout>
      ${t.user?i`<effwerk-readout label=${r("User")} value=${this.#u(t.user)}></effwerk-readout>`:o}
      ${t.ip?i`<effwerk-readout label=${r("IP address")} value=${t.ip}></effwerk-readout>`:o}
    `}#$(e){const t=e.fields;return i`
      ${this.#d(e)}
      <effwerk-readout label=${r("Page")} value=${t.at??""}></effwerk-readout>
      <effwerk-readout label=${r("Reference number")} value=${t.ref??""}></effwerk-readout>
      <effwerk-readout label=${r("Browser")} value=${t.device??""}></effwerk-readout>
      <effwerk-readout label=${r("System version")} value=${t.version??""}></effwerk-readout>
      <effwerk-readout label=${r("Error message")} multiline style="grid-column: span 2" value=${t.message??""}></effwerk-readout>
      ${this.#c(e)}
      ${this.#p(e,y)}
    `}#c(e){return e.stack?i`<effwerk-readout label=${r("Call stack")} multiline style="grid-column: span 2" value=${e.stack}></effwerk-readout>`:o}#p(e,t){return Object.entries(e.fields).filter(([s])=>!t.includes(s)).map(([s,l])=>d(l)!==void 0?i`<effwerk-json-view label=${s} style="grid-column: span 2" .value=${d(l)}></effwerk-json-view>`:i`<effwerk-readout label=${s} multiline style=${String(l).length>40?"grid-column: span 2":""} value=${l}></effwerk-readout>`)}#b(e){const t=e.event==="client-error"?this.#$(e):i`
          ${this.#d(e)}
          ${this.#p(e,[...x,"pid"])}
          ${this.#c(e)}
        `;return i`
      <effwerk-fieldset columns="2">
        ${t}
        <effwerk-readout label=${r("Raw log line")} multiline style="grid-column: span 2" value=${e.raw}>
          <effwerk-copy-button slot="trailing" tone="plain" size="24" .text=${e.raw} label=${r("Copy the raw log line")}
            @effwerk-copy-failed=${this.#k}></effwerk-copy-button>
        </effwerk-readout>
      </effwerk-fieldset>
    `}render(){const e=this.#t,t=e?.event==="client-error"?r("System log · Page error"):r("System log · Details");return i`
      <effwerk-page open level="1" width="640" icon="/icons/article.svg" heading=${t}
        ?busy=${e===void 0&&!this.#e}
        failed=${e===void 0&&this.#e?r("Loading failed."):""}
        .menu=${e?this.#h(e):[]} @effwerk-menu=${this.#m}
        @effwerk-retry=${s=>{s.stopPropagation(),this.#f()}}>
        ${e===void 0?o:e===null?i`<p class="missing">${r("This log entry no longer exists (log files older than the retention period are removed)")}</p>`:this.#b(e)}
      </effwerk-page>
    `}}customElements.get("panel-logs-detail")||customElements.define("panel-logs-detail",E);export{E as PanelLogsDetail};
