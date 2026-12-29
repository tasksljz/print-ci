/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as S,css as I,html as l,nothing as u}from"../../../lit.js";import{tokens as T}from"../../../components/theme.js";import{stateChanged as h}from"../../../utils/state.js";import{Lifetime as N}from"../../../utils/lifetime.js";import{source as x,subscribe as A,unsubscribe as D}from"../../../utils/i18n.js";import{formatTyped as O}from"../../../utils/format.js";import*as c from"../../../service/api.js";import*as P from"../../../service/events.js";import*as o from"../../../service/router.js";import*as b from"../../../service/session.js";import*as p from"../../../service/toast.js";import{JOB_STATUS as d,JOB_STATUS_LABEL as v,SOURCE_LABEL as U,label as k}from"../service/printenums.js";import{blockedLabel as j}from"../service/printerstatus.js";import*as m from"./jobsapi.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-timeline.js";import"../../../components/effwerk-button.js";const t=x("print"),B=Object.freeze({full:()=>t("All copies printed"),partial:()=>t("Some copies printed"),none:()=>t("Nothing printed"),unknown:()=>t("Unknown")}),L=Object.freeze({pending:()=>t("Pending"),sent:()=>t("Sent"),confirmed:()=>t("Printed"),ambiguous:()=>t("Unknown, needs a check"),cancelled:()=>t("Cancelled"),failed:()=>t("Failed")}),R=Object.freeze({explicit:()=>t("Chosen when submitting"),binding:()=>t("Bound on the PDA"),rule:()=>t("Printing rule")}),J=Object.freeze({"job.queued":()=>t("Queued"),"job.printing":()=>t("Printing"),"job.waiting":()=>t("Waiting"),"job.resumed":()=>t("Resumed"),"job.cancelling":()=>t("Cancelling"),"job.needsDecision":()=>t("Needs a decision"),"job.completed":()=>t("Completed"),"job.failed":()=>t("Failed"),"job.cancelled":()=>t("Cancelled")}),w=(g,e)=>Object.hasOwn(g,e??"")?g[e]():String(e??"");class Q extends S{static properties={tab:{attribute:!1},jobId:{attribute:!1},segments:{attribute:!1}};static styles=[T,I`
      :host {
        display: contents;
      }

      effwerk-select {
        --effwerk-select-height: 42px;
      }

      .hint {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
        color: var(--effwerk-text-muted);
      }

      .links {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
    `];#c=null;get#e(){return this.#c}set#e(e){const i=this.#c;this.#c=e,h(this,"#job",i,e)}#f=!1;get#i(){return this.#f}set#i(e){const i=this.#f;this.#f=e,h(this,"#loading",i,e)}#u=!1;get#o(){return this.#u}set#o(e){const i=this.#u;this.#u=e,h(this,"#failed",i,e)}#p=!1;get#t(){return this.#p}set#t(e){const i=this.#p;this.#p=e,h(this,"#busy",i,e)}#h=null;get#n(){return this.#h}set#n(e){const i=this.#h;this.#h=e,h(this,"#decideResult",i,e)}#b=new N;#r=c.submission();#a=c.submission();#l=0;#m=null;constructor(){super(),this.tab=null,this.jobId=null,this.segments=[]}connectedCallback(){super.connectedCallback(),A(this),this.#b.start(),this.#m=P.on("print.jobs",(e,i)=>{(i?.merged||(e?.ids??[]).includes(Number(this.jobId)))&&this.#s()}),this.hasUpdated&&this.#s()}disconnectedCallback(){super.disconnectedCallback(),D(this),this.#b.stop(),this.#m?.(),this.#m=null}willUpdate(e){e.has("jobId")&&this.#s()}updated(){const e=this.segments?.[0];e&&(e!=="decide"||!b.can("print.decide")||this.#e&&this.#e.status!==d.NEEDS_DECISION)&&o.replace(o.withQuery(this.#d))}get#d(){return`${this.tab.path}/${this.jobId}`}async#s(){const e=++this.#l;this.#e&&String(this.#e.id)!==String(this.jobId)&&(this.#e=null),this.#i=!0;try{const i=await m.detail(this.jobId,{signal:this.#b.signal});if(e!==this.#l)return;this.#e=i,this.#o=!1}catch(i){if(e!==this.#l)return;if(i instanceof c.ApiError&&(i.status===404||i.status===403)){p.warn(t("This print job does not exist")),this.#g();return}i?.name!=="AbortError"&&(this.#o=!0)}finally{e===this.#l&&(this.#i=!1)}}#g(){o.closeTo(o.withQuery(this.tab.path))}#w(){this.dispatchEvent(new CustomEvent("print-job-changed",{bubbles:!0,composed:!0}))}#k(){const e=this.#e;if(!e)return[];const i=[],n=[d.QUEUED,d.PRINTING,d.WAITING].includes(e.status);b.can("print.decide")&&e.status===d.NEEDS_DECISION&&i.push({value:"decide",label:t("Decide unclear copies")});const r=e.status===d.SUBMITTING&&!e.cancelRequestedAt;b.can("print.manage")&&(n&&e.gatewayJobId||r)&&i.push({value:"cancel",label:t("Cancel"),confirm:t("Copies already sent to the printer cannot be called back. Cancel the rest?")});const a=e.status===d.FAILED||e.status===d.CANCELLED||e.status===d.COMPLETED&&e.outcome==="partial";return b.can("print.manage")&&a&&e.gatewayJobId&&e.confirmedCopies<e.copies&&i.push({value:"retry",label:t("Reprint unconfirmed copies"),confirm:t("Print the @{n} copies that were not confirmed again?",{n:e.copies-e.confirmedCopies})}),e.originJobId&&i.push({value:"origin",label:t("Open the original job")}),i}async#y(e){e.stopPropagation();const i=e.detail.value;if(i==="decide"){this.#n=null,this.#a.fresh(),o.go(o.withQuery(`${this.#d}/decide`));return}if(i==="origin"){o.go(o.withQuery(`${this.tab.path}/${this.#e.originJobId}`));return}if(!this.#t){this.#t=!0;try{if(i==="cancel"){await m.cancel(this.jobId,this.#r.key),this.#r.fresh(),p.info(t("Cancel requested")),this.#w(),await this.#s();return}if(i==="retry"){const n=await m.retry(this.jobId,{},this.#r.key);this.#r.fresh(),this.#w(),p.info(t("Reprint submitted as job #@{id}",{id:n.id})),o.go(o.withQuery(`${this.tab.path}/${n.id}`))}}catch(n){n instanceof c.ApiError&&n.status>=400&&n.status<500&&this.#r.fresh(),n instanceof c.ApiError&&n.unknown?p.warn(t("The result is unknown, please refresh to check")):p.error(n?.message??t("The operation failed")),n instanceof c.ApiError&&n.code===40956&&this.#s()}finally{this.#t=!1}}}async#$(e){if(e.stopPropagation(),this.#t)return;const i=e.detail.values,n=i.mode==="abandon",r=Object.entries(i).filter(([a,f])=>a.startsWith("copy-")&&(f==="printed"||f==="not-printed")).map(([a,f])=>({index:Number(a.slice(5)),printed:f==="printed"}));if(!n&&!r.length){this.#n={text:t("Mark at least one copy, or abandon the job"),ok:!1};return}this.#t=!0,this.#n=null;try{await m.decide(this.jobId,n?{abandon:!0}:{copies:r},this.#a.key),this.#a.fresh(),p.info(t(n?"Job abandoned":'Decision saved: copies marked "not printed" are printed again')),this.#w(),o.closeTo(o.withQuery(this.#d)),await this.#s()}catch(a){a instanceof c.ApiError&&a.status>=400&&a.status<500&&this.#a.fresh(),this.#n={text:a instanceof c.ApiError&&a.unknown?t("The result is unknown, please refresh to check"):a?.message??t("The operation failed"),ok:!1}}finally{this.#t=!1}}#v(){const e=this.#e;if(this.segments?.[0]!=="decide"||!e||e.status!==d.NEEDS_DECISION)return u;const i=(e.gateway?.copyDetails??[]).filter(r=>r.status==="ambiguous"),n=[{value:"",label:t("Not sure, leave it")},{value:"printed",label:t("Printed")},{value:"not-printed",label:t("Not printed (print again)")}];return l`<effwerk-page
      open
      level="2"
      width="560"
      icon="/modules/print/print.svg"
      heading=${t("Decide unclear copies")}
      @effwerk-close=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),o.closeTo(o.withQuery(this.#d)))}}
    >
      <p class="hint">${t('The print service could not tell whether these copies came out. Check at the printer first: marking a printed copy as "not printed" prints it twice.')}</p>
      <effwerk-form submit-label=${t("Save decision")} submitting-label=${t("Saving…")} ?submitting=${this.#t} .result=${this.#n} @effwerk-form-submit=${r=>{this.#$(r)}}>
        <effwerk-fieldset columns="1">
          <effwerk-select
            name="mode"
            label=${t("Decision")}
            .options=${[{value:"copies",label:t("Copy by copy")},{value:"abandon",label:t("Abandon the whole job (nothing is printed again)")}]}
            .value=${"copies"}
          ></effwerk-select>
          ${i.map(r=>l`<effwerk-select name=${"copy-"+r.index} label=${t("Copy @{n}",{n:r.index})} help=${r.note??""} .options=${n} .value=${""}></effwerk-select>`)}
        </effwerk-fieldset>
      </effwerk-form>
    </effwerk-page>`}render(){const e=this.#e,i=e?t("Job #@{id}",{id:e.id})+(e.documentName?" · "+e.documentName:""):"",n=this.#o&&!this.#i?t("Loading failed."):"",r=s=>{s.stopPropagation(),this.#i||this.#s()},a=s=>{s.target===s.currentTarget&&(s.stopPropagation(),this.#g())};if(!e)return l`<effwerk-page open width="760" icon="/icons/article.svg" heading=${i} ?busy=${this.#i} failed=${n} @effwerk-retry=${r} @effwerk-close=${a}></effwerk-page>`;const f=e.source==="IPP",C=f?e.submittedByName??e.requestingUser??"":e.client?t("Business system @{name}",{name:e.client}):e.submittedByName??"",y=e.gateway?.copyDetails??[],E=[...e.events].reverse().map(s=>({key:s.eventId,title:w(J,s.type),time:O("datetime",s.occurredAt),tone:s.type==="job.failed"||s.type==="job.needsDecision"?"red":s.type==="job.completed"?"green":void 0,meta:s.data?.blockedBy?j(s.data.blockedBy):s.data?.error?.message??""}));return l`
      <effwerk-page open width="760" icon="/icons/article.svg" heading=${i} ?busy=${this.#i} failed=${n} @effwerk-retry=${r} .menu=${this.#k()} @effwerk-menu=${s=>{this.#y(s)}} @effwerk-close=${a}>
        <effwerk-fieldset label=${t("Job")} columns="3">
          <effwerk-input label=${t("Status")} readonly .value=${k(v,e.status)}></effwerk-input>
          <effwerk-input label=${t("Result")} readonly .value=${e.outcome?w(B,e.outcome):""}></effwerk-input>
          <effwerk-input label=${t("Copies printed")} readonly .value=${e.confirmedCopies+" / "+e.copies}></effwerk-input>
          <effwerk-input label=${t("Labels per copy")} readonly .value=${e.labelsPerCopy??e.pageCount??""}></effwerk-input>
          <effwerk-input label=${t("Job name")} readonly .value=${e.documentName??""}></effwerk-input>
          <effwerk-input label=${t("Printer")} readonly .value=${e.printerName}></effwerk-input>
          <effwerk-input label=${t("Printer chosen by")} readonly .value=${e.chosenBy?w(R,e.chosenBy):""}></effwerk-input>
          <effwerk-input label=${t("Confirmation level")} readonly .value=${e.confirmationLevel??""}></effwerk-input>
          <effwerk-input label=${t("Source")} readonly .value=${k(U,e.source)}></effwerk-input>
          <effwerk-input label=${t("Submitted by")} readonly .value=${C}></effwerk-input>
          ${f?l`<effwerk-input label=${t("User name from the client")} readonly .value=${e.requestingUser??""}></effwerk-input>
            <effwerk-input label=${t("Client address")} readonly .value=${e.clientIp??""}></effwerk-input>`:u}
          ${e.blockedBy?l`<effwerk-input label=${t("Waiting for")} readonly .value=${j(e.blockedBy)}></effwerk-input>`:u}
          ${e.error?l`<effwerk-input label=${t("Error")} readonly .value=${e.error.code+": "+(e.error.message??"")} style="grid-column: span 2"></effwerk-input>`:u}
        </effwerk-fieldset>
        ${e.gatewayError?l`<p class="hint" role="note">${e.gatewayError.code==="NOT_CONFIGURED"?t("The print service is not set up or not enabled: copy details are not shown."):t("The print service is not responding: copy details are not shown.")}</p>`:u}
        ${y.length?l`<effwerk-table-card label=${t("Copies")}><effwerk-table variant="card" aria-label=${t("Copies")}
             
              page-size="0"
              row-key="index"
              .columns=${[{key:"index",label:t("Copy"),width:"90px",align:"center"},{key:"status",label:t("Status"),width:"1fr"},{key:"attempt",label:t("Attempts"),width:"100px",align:"center"},{key:"confirmedAt",label:t("Confirmed at"),width:"200px",type:"datetime"}]}
              .rows=${y}
              .cell=${(s,$)=>s.key==="status"?w(L,$.status):$[s.key]??""}
            ></effwerk-table></effwerk-table-card>`:u}
        ${e.retries.length?l`<div class="links">
              ${e.retries.map(s=>l`<effwerk-button @click=${()=>o.go(o.withQuery(this.tab.path+"/"+s.id))}>${t("Reprint #@{id}: @{status}",{id:s.id,status:k(v,s.status)})}</effwerk-button>`)}
            </div>`:u}
        <effwerk-table-card>
          <effwerk-timeline empty-text=${t("No events yet")} .items=${E}></effwerk-timeline>
        </effwerk-table-card>
      </effwerk-page>
      ${this.#v()}
    `}}customElements.get("print-job-detail")||customElements.define("print-job-detail",Q);export{Q as PrintJobDetail};
