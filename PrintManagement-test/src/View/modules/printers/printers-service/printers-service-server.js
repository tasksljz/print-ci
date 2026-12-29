/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as y,css as b,html as n,nothing as o}from"../../../lit.js";import{tokens as k}from"../../../components/theme.js";import{stateChanged as h}from"../../../utils/state.js";import{source as w,subscribe as v,unsubscribe as $}from"../../../utils/i18n.js";import{formatTyped as p}from"../../../utils/format.js";import*as S from"../../../service/api.js";import{Lifetime as P}from"../../../utils/lifetime.js";import*as u from"../../../service/session.js";import*as d from"../../../service/toast.js";import*as l from"./serviceapi.js";import{loadFailedText as C}from"../service/printersformat.js";import"./printers-service-connection.js";import"./printers-service-monitor.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-chart.js";const t=w("printers"),m=Object.freeze({healthy:()=>t("Healthy"),degraded:()=>t("Degraded"),unhealthy:()=>t("Unhealthy"),starting:()=>t("Starting")}),T=Object.freeze({healthy:"green",degraded:"orange",unhealthy:"red",starting:"grey"}),x=Object.freeze({startup:()=>t("Startup recovery"),database:()=>t("Database"),printerScan:()=>t("Printer scan"),callbacks:()=>t("Status callbacks"),reconcile:()=>t("Job reconciliation"),upstream:()=>t("Reverse connection"),topology:()=>t("Printers and ports"),spooler:()=>t("Printer status in Windows"),queue:()=>t("Print queue"),snmp:()=>t("Device status (SNMP)"),supplies:()=>t("Supplies"),reachability:()=>t("Network reachability"),fingerprint:()=>t("Device identification"),spoolerService:()=>t("Windows print spooler")}),f=(a,e)=>Object.hasOwn(a,e??"")?a[e]():String(e??"");function R(a,e){return a.key==="key"?f(x,e.key):a.key==="status"?f(m,e.status):a.key==="lastSuccessAt"&&!e.lastSuccessAt?n`${e.key==="startup"&&e.status==="healthy"?t("Done at startup"):t("None yet")}`:e[a.key]??""}class E extends y{static properties={code:{attribute:!1},level:{attribute:!1},alerts:{attribute:!1},stamp:{attribute:!1}};static styles=[k,b`
      :host {
        display: contents;
      }

      .error {
        margin: 0;
        color: var(--effwerk-red);
        font-size: 14px;
        line-height: 20px;
      }
    `];#a=null;get#e(){return this.#a}set#e(e){const s=this.#a;this.#a=e,h(this,"#data",s,e)}#o=!1;get#n(){return this.#o}set#n(e){const s=this.#o;this.#o=e,h(this,"#loading",s,e)}#l=!1;get#r(){return this.#l}set#r(e){const s=this.#l;this.#l=e,h(this,"#failed",s,e)}#c=null;get#i(){return this.#c}set#i(e){const s=this.#c;this.#c=e,h(this,"#monitor",s,e)}#h=null;get#t(){return this.#h}set#t(e){const s=this.#h;this.#h=e,h(this,"#acting",s,e)}#d=0;#f=new P;#p=void 0;constructor(){super(),this.code=null,this.level=2,this.alerts=null,this.stamp=0}get signal(){return this.#f.signal}connectedCallback(){super.connectedCallback(),v(this),this.#f.start()}disconnectedCallback(){super.disconnectedCallback(),$(this),this.#f.stop(),clearTimeout(this.#d),this.#p=void 0}willUpdate(e){e.has("code")&&this.code!==this.#p?(this.#p=this.code,this.#e=null,this.#i=null,this.#r=!1,this.code&&this.#s()):e.has("stamp")&&e.get("stamp")!==void 0&&this.code&&this.#s()}#u(){this.dispatchEvent(new CustomEvent("printers-service-server-changed",{bubbles:!0,composed:!0}))}#m(){clearTimeout(this.#d);const e=this.#e?.connection?.state;if(e!=="CONNECTING"&&e!=="RETRYING")return;const s=this.code;this.#d=setTimeout(async()=>{try{const i=(await l.connection({signal:this.signal})).servers.find(c=>c.code===s);if(!this.isConnected||this.code!==s||!i)return;i.state!==e?(this.#s(),this.#u()):(this.#e={...this.#e,connection:i},this.#m())}catch(r){S.reportError(r)}},3e3)}async#s(){const e=this.code;this.#n=!0;try{const[s,r]=await Promise.all([l.state(e,{signal:this.signal}),u.can("printers.system")?l.monitor(e,{signal:this.signal}).catch(()=>null):Promise.resolve(null)]);if(this.code!==e)return;this.#e=s,this.#i=r,this.#r=!1,this.#m()}catch(s){this.code===e&&s?.name!=="AbortError"&&(this.#r=!0)}finally{this.code===e&&(this.#n=!1)}}#g(){const e=this.alerts;if(!e)return o;if(!this.#e?.connection?.enabled)return n`<effwerk-input label=${t("Printers paused after an extra label")} readonly .value=${t("The print service is not enabled, so extra-label alerts are not received")}
        style="--effwerk-input-color: var(--effwerk-orange)"></effwerk-input>`;const r=(e.items??[]).filter(i=>i.serverCode===this.code);return n`<effwerk-input label=${t("Printers paused after an extra label")} readonly .value=${r.length?r.map(i=>i.printerName).join(", "):t("None")}
      style=${r.length?"--effwerk-input-color: var(--effwerk-red)":""}></effwerk-input>`}#y(){const e=this.#e,s=e?.health,r=s?Object.entries(s.checks??{}).map(([i,c])=>({key:i,...c})):[];return n`
      ${e?.error||s?n`<effwerk-fieldset label=${t("Summary")} columns="3">
            ${e?.error?n`<p class="error" role="note" style="grid-column: span 3">${t("The print service is not responding: @{message}",{message:e.error.message})}</p>`:o}
            ${s?n`
                  <effwerk-input label=${t("Status")} readonly .value=${f(m,s.status)} style=${"--effwerk-input-color: var(--effwerk-"+(T[s.status]??"text")+")"}></effwerk-input>
                  <effwerk-input label=${t("Version")} readonly .value=${String(s.version??"").split("+")[0]}></effwerk-input>
                  <effwerk-input label=${t("Running since")} readonly .value=${p("datetime",s.startedAt)}></effwerk-input>
                  <effwerk-input label=${t("Handles")} readonly .value=${String(s.process?.handles??"")}></effwerk-input>
                  <effwerk-input label=${t("Threads")} readonly .value=${String(s.process?.threads??"")}></effwerk-input>
                  <effwerk-input label=${t("Memory (MB)")} readonly .value=${String(s.process?.workingSetMb??"")}></effwerk-input>
                  <effwerk-input label=${t("Event stream position")} readonly .value=${String(e.stream.lastSequence)}></effwerk-input>
                  ${this.#g()}`:o}
          </effwerk-fieldset>`:o}
      ${s?n`<effwerk-table-card label=${t("Checks")}><effwerk-table variant="card" aria-label=${t("Checks")} page-size="0" row-key="key"
            .columns=${[{key:"key",label:t("Check"),width:"200px"},{key:"status",label:t("Status"),width:"130px"},{key:"lastSuccessAt",label:t("Last success"),width:"200px",type:"datetime"},{key:"lastError",label:t("Last error"),width:"1fr"}]}
            .rows=${r}
            .cell=${R}
          ></effwerk-table></effwerk-table-card>`:o}
      <effwerk-fieldset label=${t("Handles over the last 72 hours")} columns="1">
      <effwerk-chart type="line" area height="220" x-type="text" label=${t("Handles")}
        empty-text=${t("No hourly samples yet")}
        .rows=${e?.samples??[]}
        .x=${i=>p("datetime",i.at)}
        .series=${[{key:"handles",label:t("Handles")}]}
        ?pending=${!e}></effwerk-chart>
      </effwerk-fieldset>`}#b(){if(!this.code)return[];const e=this.#i,s=(i,c,g)=>this.#t===i?{value:i,label:g,disabled:!0}:{value:i,label:c,disabled:!!this.#t},r=[s("refresh",t("Refresh"),t("Refreshing…"))];return e?.enabled&&(r.push(s("sync",t("Synchronise now"),t("Synchronising…"))),(e.streamState==="STOPPED"||e.streamState==="ERROR")&&r.push(s("reconnect",t("Reconnect printer events"),t("Reconnecting…")))),u.can("print.ops")&&this.#e?.connection?.enabled&&r.push({...s("restart",t("Restart print service"),t("Restarting print service…")),confirm:t("Restarts the Windows print service on the server. Services that depend on it restart too; jobs wait and continue afterwards. Label printers on port 9100 are not affected."),confirmColor:"green"}),r}async#k(e){if(this.#t)return;this.#t=e;const s=this.code;try{if(e==="restart"){const r=await l.restartSpooler(s);d.info(t("Print service restarted in @{s} seconds",{s:Math.round((r?.durationMs??0)/100)/10}))}else if(e==="sync"){const r=await l.syncPrinters(s);d.info(t("Synchronised: @{opened} fault records opened, @{closed} ended",r))}else e==="reconnect"&&(await l.reconnectPrinters(s),d.info(t("Reconnecting: the retry count starts again")));await this.#s(),e!=="refresh"&&this.#u()}catch(r){r?.name!=="AbortError"&&d.error(r?.message??t("The operation failed"))}finally{this.#t=null}}render(){const e=this.#e?.connection??null,s=!this.code;return n`<effwerk-page open level=${this.level} width="1000" icon=${s?"/icons/add_box_24.svg":"/icons/article.svg"}
        heading=${s?t("New print server"):t("Print server @{code}",{code:this.code})}
        .menu=${this.#b()}
        ?busy=${this.#n&&!!this.#e}
        failed=${C(this.#r,!!this.#e)}
        @effwerk-retry=${r=>{r.stopPropagation(),this.#s()}}
        @effwerk-menu=${r=>{r.stopPropagation(),this.#k(r.detail.value)}}>
      ${s||e?n`<printers-service-connection .code=${this.code} .connection=${e} @printers-service-connection-changed=${r=>{r.stopPropagation(),this.#s(),this.#u()}}></printers-service-connection>`:o}
      ${s?o:this.#y()}
      ${s?o:n`<printers-service-monitor .monitor=${this.#i}></printers-service-monitor>`}
      </effwerk-page>`}}customElements.get("printers-service-server")||customElements.define("printers-service-server",E);export{E as PrintersServiceServer};
