/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as $,css as k,html as a,nothing as p}from"../../../lit.js";import{tokens as y}from"../../../components/theme.js";import{stateChanged as h}from"../../../utils/state.js";import{Lifetime as v}from"../../../utils/lifetime.js";import{source as P,subscribe as N,unsubscribe as T}from"../../../utils/i18n.js";import*as l from"../../../service/api.js";import*as n from"../../../service/router.js";import*as o from"../../../service/toast.js";import*as g from"../../../service/session.js";import*as u from"./registryapi.js";import{deviceView as E,findDevice as S}from"./devicestatus.js";import"./printers-printer-detail.js";import"./printers-printer-note.js";import"./printers-printer-profile.js";import"./printers-printer-calibrate.js";import"./printers-printer-papers.js";import{mainPapers as A}from"../service/papersizes.js";import{statusOf as C}from"../service/printerstatus.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-icon-button.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-textarea.js";import"../../../components/effwerk-switch.js";const r=P("printers"),w=Object.freeze({none:()=>r("Not configured"),configured:()=>r("Configured, not calibrated"),calibrated:()=>r("Calibrated")});class R extends ${static properties={tab:{attribute:!1},server:{attribute:!1},printerName:{attribute:!1},segments:{attribute:!1},printers:{attribute:!1},canManage:{attribute:!1}};static styles=[y,k`
      :host {
        display: contents;
      }

      /* 表单里的下拉和输入框同高（RULES §4 版式第 9 条） */
      effwerk-select {
        --effwerk-select-height: 42px;
      }
    `];#b=null;get#e(){return this.#b}set#e(e){const t=this.#b;this.#b=e,h(this,"#item",t,e)}#w=!1;get#i(){return this.#w}set#i(e){const t=this.#w;this.#w=e,h(this,"#busy",t,e)}#$=!1;get#s(){return this.#$}set#s(e){const t=this.#$;this.#$=e,h(this,"#loading",t,e)}#k=!1;get#c(){return this.#k}set#c(e){const t=this.#k;this.#k=e,h(this,"#failed",t,e)}#y=void 0;get#t(){return this.#y}set#t(e){const t=this.#y;this.#y=e,h(this,"#device",t,e)}#v=!1;get#p(){return this.#v}set#p(e){const t=this.#v;this.#v=e,h(this,"#labelBusy",t,e)}#P=null;get#d(){return this.#P}set#d(e){const t=this.#P;this.#P=e,h(this,"#labelTarget",t,e)}#N=null;get#n(){return this.#N}set#n(e){const t=this.#N;this.#N=e,h(this,"#labelResult",t,e)}#f=new v;#T=l.submission();#E=!1;get#h(){return this.#E}set#h(e){const t=this.#E;this.#E=e,h(this,"#ignoring",t,e)}#S=!1;get#l(){return this.#S}set#l(e){const t=this.#S;this.#S=e,h(this,"#refreshing",t,e)}#m=l.submission();#o=0;constructor(){super(),this.tab=null,this.server=null,this.printerName=null,this.segments=[],this.printers=[],this.canManage=!1}connectedCallback(){super.connectedCallback(),N(this),this.#f.start(),this.hasUpdated&&this.#a()}disconnectedCallback(){super.disconnectedCallback(),T(this),this.#f.stop()}willUpdate(e){(e.has("printerName")||e.has("server"))&&this.#a()}updated(){const e=this.segments?.[0];if(e==="device"){(this.#t===null||this.#t==="failed"||!g.can("printers.view"))&&n.replace(n.withQuery(this.#r));return}if(e==="papers"){this.#e&&!this.#A.length&&n.replace(n.withQuery(this.#r));return}e&&(!["label","profile","calibrate"].includes(e)||!this.canManage)&&n.replace(n.withQuery(this.#r))}get#A(){const e=this.#e?.gateway;return e?.present&&e.language!=="zpl"?e.capabilities?.papers??[]:[]}get#r(){return`${this.tab.path}/${encodeURIComponent(this.server??"")}/${encodeURIComponent(this.printerName??"")}`}async#a(){const e=++this.#o;if((this.#e?.server!==this.server||this.#e?.printerName?.toLowerCase()!==this.printerName?.toLowerCase())&&(this.#e=null,this.#t=void 0),!(!this.printerName||!this.server)){this.#s=!0;try{const t=await u.detail(this.server,this.printerName,{signal:this.#f.signal});if(e!==this.#o)return;this.#e=t,this.#c=!1,this.#C(e,t.printerName)}catch(t){if(e!==this.#o)return;if(t instanceof l.ApiError&&(t.status===404||t.status===403)){o.warn(r("The print service has no printer with this name")),this.#g();return}t?.name!=="AbortError"&&(this.#c=!0)}finally{e===this.#o&&(this.#s=!1)}}}async#C(e,t){if(!g.can("printers.view")){this.#t=void 0;return}try{const i=await u.monitorPrinters({signal:this.#f.signal});e===this.#o&&(this.#t=S(i.list,t,this.server))}catch(i){e===this.#o&&i?.name!=="AbortError"&&(this.#t="failed")}}#R(){const e=this.#t;if(e===void 0)return p;if(e===null||e==="failed")return a`<effwerk-fieldset label=${r("Device (printer monitoring)")} columns="1">
        <effwerk-input label=${r("Status")} readonly .value=${r(e===null?"Not found in printer monitoring":"Printer monitoring is not responding")}></effwerk-input>
      </effwerk-fieldset>`;const t=E(e);return a`<effwerk-fieldset label=${r("Device (printer monitoring)")} columns="3">
      <effwerk-input label=${r("Status")} readonly .value=${t.status} style="grid-column: span 2"></effwerk-input>
      <effwerk-input label=${r("Open faults")} readonly .value=${t.faults}></effwerk-input>
      <effwerk-input label=${r("Supplies")} readonly .value=${t.supply} style="grid-column: span 3"></effwerk-input>
      <effwerk-input label=${r("Address")} readonly .value=${t.address} style="grid-column: span 3"></effwerk-input>
    </effwerk-fieldset>`}#j(e){if(!e)return p;const t=e.language==="zpl";return a`<effwerk-fieldset label=${r("Printer settings")} columns="3">
      <effwerk-input label=${r("Print method")} readonly .value=${r(t?"ZPL, sent directly":"Through the Windows driver")}></effwerk-input>
      <effwerk-input label=${r("Confirmation level")} readonly .value=${e.confirmationLevel??""}></effwerk-input>
      ${t?a`<effwerk-input label=${r("Calibration")} readonly .value=${Object.hasOwn(w,e.profileState??"")?w[e.profileState]():""}></effwerk-input>`:p}
    </effwerk-fieldset>`}#D(e){if(!e?.present||e.language==="zpl")return p;const t=e.capabilities;if(!t)return a`<effwerk-fieldset label=${r("Driver parameters")} columns="1">
        <effwerk-input label=${r("Status")} readonly .value=${r("Not read from the driver yet")}></effwerk-input>
      </effwerk-fieldset>`;const i=s=>r(s?"Supported":"Not supported"),d=s=>(s??[]).join(", "),c=(s,b)=>b?.length?a`<effwerk-textarea label=${s} readonly max-rows="5" .value=${d(b)} style="grid-column: span 3"></effwerk-textarea>`:p,f=t.papers??[],m=d(A(f).map(s=>s.name));return a`<effwerk-fieldset label=${r("Driver parameters")} columns="3">
      <effwerk-input label=${r("Double-sided")} readonly .value=${i(t.duplex)}></effwerk-input>
      <effwerk-input label=${r("Colour printing")} readonly .value=${i(t.color)}></effwerk-input>
      <effwerk-input label=${r("Resolution (DPI)")} readonly .value=${d((t.resolutions??[]).map(s=>s.xDpi===s.yDpi?String(s.xDpi):`${s.xDpi} × ${s.yDpi}`))}></effwerk-input>
      ${c(r("Paper sources"),t.inputSlots)}
      ${f.length?a`<effwerk-input label=${r("Paper sizes (@{n})",{n:f.length})} readonly .value=${m} style="grid-column: span 3">
        <effwerk-icon-button slot="trailing" tone="plain" size="24" icon="/icons/more_horiz.svg" label=${r("View all")} @click=${()=>n.go(n.withQuery(`${this.#r}/papers`))}></effwerk-icon-button>
      </effwerk-input>`:p}
      ${c(r("Media types"),t.mediaTypes)}
      ${c(r("Output trays"),t.outputBins)}
      ${c(r("Finishing"),t.finishings)}
    </effwerk-fieldset>`}#g(){n.closeTo(n.withQuery(this.tab?.path??"/"))}#u(){this.dispatchEvent(new CustomEvent("printers-printer-panel-changed",{bubbles:!0,composed:!0}))}#Q(){const e=this.#e;if(!e)return[];const t=e.gateway,i=[];return this.#t&&this.#t!=="failed"&&i.push({value:"device",label:r("Device details")}),this.canManage&&(t&&!t.present&&i.push({value:"delete",label:r("Delete printer"),confirm:r("@{printer} is no longer in Windows. Delete it from the printer list? Past print jobs stay; if a printer with this name is added in Windows again it shows up again.",{printer:e.printerName})}),t?.present&&(i.push({value:"profile",label:r("Printer settings")}),i.push({value:"label",label:r("Print printer label")}),i.push({value:"test-print",label:r("Test print"),confirm:r("Print a test page on this printer?")}),t.paused?i.push({value:"resume",label:t.pausedReason==="overprint"?r("Resume (checked the extra label)"):r("Resume"),confirm:t.pausedReason==="overprint"?r("Only resume after checking the printed labels. Resume now?"):void 0}):i.push({value:"pause",label:r("Pause"),confirm:r("Jobs for this printer will wait until it is resumed. Pause?")})),t?.present&&(t.language==="zpl"&&i.push({value:"calibrate",label:r("Calibrate")}),i.push({value:"refresh-capabilities",label:this.#l?r("Reading print parameters…"):r("Read print parameters again"),disabled:this.#l})),t?.present&&g.can("print.ops")&&i.push({value:"purge",label:r("Clear Windows print queue"),confirm:r("Deletes every job in the Windows queue of @{printer}, including jobs that staff printed directly. Jobs from this system are cancelled normally; a copy already sent to the printer cannot be called back.",{printer:e.printerName})})),i}#x(e){e.stopPropagation();const t=e.detail.value;if(t==="refresh-capabilities"){this.#L();return}if(t==="device"||t==="profile"||t==="calibrate"){n.go(n.withQuery(`${this.#r}/${t}`));return}if(t==="purge"){this.#O();return}if(t==="delete"){this.#I();return}if(t==="label"){this.#d=null,this.#n=null,this.#m.fresh(),n.go(n.withQuery(`${this.#r}/label`));return}this.#q(t)}async#L(){if(!this.#l){this.#l=!0;try{await u.refreshCapabilities(this.server,this.printerName),o.info(r("Print parameters read again")),this.#u(),this.#a()}catch(e){if(e?.name==="AbortError"||e instanceof l.ApiError&&(e.status===401||e.code===40102))return;e instanceof l.ApiError&&e.unknown?o.warn(r("The result is unknown, please refresh to check")):o.error(e?.message??r("The operation failed"))}finally{this.#l=!1}}}async#z(e){const t=this.#e;if(!(!t||this.#h)){this.#h=!0;try{await u.setIgnored(this.server,t.printerName,e),this.#e={...this.#e,ignored:e},this.#u()}catch(i){if(this.#e={...this.#e},i?.name==="AbortError"||i instanceof l.ApiError&&(i.status===401||i.code===40102))return;i instanceof l.ApiError&&i.unknown?o.warn(r("The result is unknown, please refresh to check")):o.error(i?.message??r("The operation failed"))}finally{this.#h=!1}}}async#I(){if(!this.#i){this.#i=!0;try{await u.deletePrinter(this.server,this.printerName),o.info(r("Printer @{printer} deleted",{printer:this.printerName})),this.#u(),this.#g()}catch(e){if(e?.name==="AbortError"||e instanceof l.ApiError&&(e.status===401||e.code===40102))return;e instanceof l.ApiError&&e.unknown?o.warn(r("The result is unknown, please refresh to check")):o.error(e?.message??r("The operation failed"))}finally{this.#i=!1}}}async#O(){if(!this.#i){this.#i=!0;try{const e=await u.purgeQueue(this.server,this.printerName)??{};o.info(r("Queue cleared: @{jobs} jobs of this system cancelled, @{other} other jobs deleted",{jobs:e.cancelled?.length??0,other:e.purgedQueueJobs?.length??0})),this.#a()}catch(e){if(e?.name==="AbortError"||e instanceof l.ApiError&&(e.status===401||e.code===40102))return;e instanceof l.ApiError&&e.unknown?o.warn(r("The result is unknown, please refresh to check")):o.error(e?.message??r("The operation failed"))}finally{this.#i=!1}}}async#q(e){if(!this.#i){this.#i=!0;try{const t=await u.action(this.server,this.printerName,e,this.#T.key);this.#T.fresh();const i=e==="test-print"?r("Test page submitted (job @{job})",{job:t?.jobId??""}):r(e==="pause"?"Paused":"Resumed");o.info(i),e!=="test-print"&&this.#u(),this.#e=await u.detail(this.server,this.printerName,{signal:this.#f.signal})}catch(t){if(t instanceof l.ApiError&&t.status>=400&&t.status<500&&this.#T.fresh(),t?.name==="AbortError"||t instanceof l.ApiError&&(t.status===401||t.code===40102))return;t instanceof l.ApiError&&t.unknown?o.warn(r("The result is unknown, please refresh to check")):o.error(t?.message??r("The operation failed"))}finally{this.#i=!1}}}#M(){return(this.printers??[]).filter(e=>e.server===this.server&&e.gateway?.present&&e.gateway.language==="zpl").map(e=>({value:e.printerName,label:e.printerName}))}async#B(e){if(e.stopPropagation(),this.#p)return;const t=e.detail.values.target;if(!t){this.#n={text:r("Choose a label printer"),ok:!1};return}this.#p=!0,this.#n=null;try{const i=await u.printLabel(this.server,this.printerName,t,this.#m.key);this.#m.fresh(),o.info(r("Printer label submitted to @{target} (job @{job})",{target:i.target,job:i.jobId})),n.closeTo(n.withQuery(this.#r))}catch(i){i instanceof l.ApiError&&i.status>=400&&i.status<500&&this.#m.fresh(),i instanceof l.ApiError&&i.unknown?this.#n={text:r("The result is unknown, please refresh to check"),ok:!1}:this.#n={text:i?.message??r("The operation failed"),ok:!1}}finally{this.#p=!1}}#J(){if(this.segments?.[0]!=="label"||!this.#e)return p;const e=this.#M(),t=this.#d??(e.length===1?e[0].value:"");return a`<effwerk-page
      open
      level="2"
      width="500"
      icon="/modules/print/print.svg"
      heading=${r("Print printer label")}
      @effwerk-close=${i=>{i.target===i.currentTarget&&(i.stopPropagation(),n.closeTo(n.withQuery(this.#r)))}}
    >
      <effwerk-form
        allow-unchanged
        submit-label=${t?r("Print"):""}
        submitting-label=${r("Printing…")}
        ?submitting=${this.#p}
        .result=${this.#n}
        @effwerk-form-submit=${i=>{this.#B(i)}}
      >
        <effwerk-fieldset columns="1">
          <effwerk-select
            name="target"
            label=${r("Label printer")}
            placeholder=${r("Please choose")}
            required
            help=${e.length?r("A QR code with @{qr} and the printer name. Stick it on the printer.",{qr:"PRN:"+this.#e.printerName}):""}
            .options=${e}
            .value=${t}
            @effwerk-change=${i=>this.#d=i.detail.value}
          ></effwerk-select>
        </effwerk-fieldset>
      </effwerk-form>
    </effwerk-page>`}render(){const e=this.#e,t=e?.printerName??this.printerName??"",i="/icons/article.svg",d=this.#c&&!this.#s?r("Loading failed."):"",c=s=>{s.stopPropagation(),this.#s||this.#a()};if(!e)return a`<effwerk-page open width="700" icon=${i} heading=${t} ?busy=${this.#s} failed=${d} @effwerk-retry=${c}
        @effwerk-close=${s=>{s.target===s.currentTarget&&(s.stopPropagation(),this.#g())}}></effwerk-page>`;const f=e.gateway,m=C({gateway:f},!1);return a`
      <effwerk-page
        open
        width="700"
        icon=${i}
        heading=${t}
        ?busy=${this.#s}
        failed=${d}
        @effwerk-retry=${c}
        .menu=${this.#Q()}
        @effwerk-menu=${s=>this.#x(s)}
        @effwerk-close=${s=>{s.target===s.currentTarget&&(s.stopPropagation(),this.#g())}}
      >
        <effwerk-fieldset inline>
          <effwerk-switch fit label=${r("Ignore printer")} ?checked=${!!e.ignored} ?disabled=${!this.canManage||this.#h}
            @effwerk-change=${s=>{this.#z(s.detail.checked)}}></effwerk-switch>
        </effwerk-fieldset>
        ${this.#t&&this.#t!=="failed"?a`<printers-printer-note .printer=${this.#t} @printers-printer-note-saved=${s=>{s.stopPropagation(),this.#t={...this.#t,purpose:s.detail.purpose},this.#u()}}></printers-printer-note>`:p}
        <effwerk-fieldset label=${r("Print service")} columns="3">
          <effwerk-input label=${r("Status")} readonly .value=${m.text} style="grid-column: span 2"></effwerk-input>
          <effwerk-input label=${r("Jobs waiting")} readonly .value=${f?String(f.queuedJobs):""}></effwerk-input>
          <effwerk-input label=${r("Port")} readonly .value=${f?.portName??""} style="grid-column: span 3"></effwerk-input>
        </effwerk-fieldset>
        ${this.#j(f)}
        ${this.#D(f)}
        ${this.#R()}
      </effwerk-page>
      ${this.#J()}
      ${this.segments?.[0]==="device"&&this.#t?.key?a`<printers-printer-detail nested .tab=${this.tab} .printerKey=${this.#t.key} @printers-printer-sub-close=${s=>{s.stopPropagation(),n.closeTo(n.withQuery(this.#r))}}></printers-printer-detail>`:p}
      ${this.segments?.[0]==="profile"&&e?a`<printers-printer-profile .server=${this.server} .printerName=${e.printerName} @printers-printer-sub-close=${s=>{s.stopPropagation(),n.closeTo(n.withQuery(this.#r))}} @printers-printer-panel-changed=${()=>{this.#a()}}></printers-printer-profile>`:p}
      ${this.segments?.[0]==="papers"&&this.#A.length?a`<printers-printer-papers .server=${this.server} .printerName=${e.printerName} .papers=${this.#A} @printers-printer-sub-close=${s=>{s.stopPropagation(),n.closeTo(n.withQuery(this.#r))}}></printers-printer-papers>`:p}
      ${this.segments?.[0]==="calibrate"&&e?a`<printers-printer-calibrate .server=${this.server} .printerName=${e.printerName} @printers-printer-sub-close=${s=>{s.stopPropagation(),n.closeTo(n.withQuery(this.#r))}} @printers-printer-panel-changed=${()=>{this.#a()}}></printers-printer-calibrate>`:p}
    `}}customElements.get("printers-printer-panel")||customElements.define("printers-printer-panel",R);export{R as PrintersPrinterPanel};
