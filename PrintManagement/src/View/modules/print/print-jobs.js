/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as $,css as k,html as u,nothing as b}from"../../lit.js";import{tokens as w}from"../../components/theme.js";import{stateChanged as p}from"../../utils/state.js";import{source as y,subscribe as S,unsubscribe as E}from"../../utils/i18n.js";import*as m from"../../service/events.js";import*as r from"../../service/router.js";import{TableView as P}from"../../service/tableview.js";import{StaleWatch as I}from"../../service/stalewatch.js";import*as f from"../../service/session.js";import*as j from"../../service/toast.js";import{JOB_STATUS as o,JOB_STATUS_LABEL as h,SOURCE_LABEL as v,label as l}from"./service/printenums.js";import{JOB_STATUS_COLOR as C}from"./service/jobstatus.js";import*as g from"./print-jobs/jobsapi.js";import"./print-jobs/print-job-detail.js";import"./print-jobs/print-job-submit.js";import"./service/print-service-notice.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as N}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const a=y("print"),d=[20,50,100];class T extends ${static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[w,k`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];#c={list:[],total:0,page:1,pageSize:20,loaded:!1,filtered:!1};get#r(){return this.#c}set#r(t){const e=this.#c;this.#c=t,p(this,"#data",e,t)}#u=!1;get#t(){return this.#u}set#t(t){const e=this.#u;this.#u=t,p(this,"#loading",e,t)}#p=!1;get#l(){return this.#p}set#l(t){const e=this.#p;this.#p=t,p(this,"#failed",e,t)}#d=null;get#s(){return this.#d}set#s(t){const e=this.#d;this.#d=t,p(this,"#counts",e,t)}#f=null;#i=0;#m=null;#$=N.rememberedPageSize(d)??d[0];#g=new P(this,"print.jobs");#a=new I(this,{load:t=>g.list(this.#e,{signal:t}),reload:()=>this.#n(),apply:t=>this.#k(t,this.#e)});constructor(){super(),this.route=null,this.tab=null,this.module=null,this.signal=void 0}connectedCallback(){super.connectedCallback(),S(this);const t=[m.on("print.jobs",()=>this.#a.check()),m.on("sys.reconnected",()=>this.#a.check())];this.#f=()=>{for(const e of t)e()}}disconnectedCallback(){super.disconnectedCallback(),E(this),this.#f?.(),this.#f=null}get#e(){const t=this.route?.query,e=String(t?.get("status")??"").split(",").filter(s=>Object.hasOwn(o,s)),i=Number.parseInt(t?.get("page")??"1",10),n=Number.parseInt(t?.get("pageSize")??"",10);return{status:e.join(","),q:t?.get("q")??"",mine:t?.get("mine")==="1"?"1":"",page:Number.isInteger(i)&&i>0?i:1,pageSize:d.includes(n)?n:this.#$}}willUpdate(t){if(t.has("route")){const e=JSON.stringify(this.#e);e!==this.#m&&(this.#m=e,this.#s=null,this.#n())}}updated(){const t=this.route?.segments??[],e=t[0];(e&&e!=="new"&&!/^\d+$/.test(e)||e==="new"&&(!f.can("print.submit")||t.length>1)||t.length>2||t[1]&&t[1]!=="decide")&&r.replace(r.withQuery(this.tab.path))}#o(t,{keepPage:e=!1}={}){const i={...this.#e,...t};e||(i.page=1),r.replace(r.withQuery(this.tab.path+this.#y,{status:i.status||null,q:i.q||null,mine:i.mine||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#$?i.pageSize:null}))}get#y(){const t=this.route?.segments??[];return t.length?"/"+t.map(encodeURIComponent).join("/"):""}#k(t,e){this.#r={...t,loaded:!0,filtered:!!(e.status||e.q||e.mine)},this.#l=!1,this.#s=null}async#n(){const t=++this.#i,e=this.#e,i=this.#a.begin();let n;this.#t=!0;try{if(n=await g.list(e,{signal:this.signal}),t!==this.#i)return;this.#k(n,e)}catch(s){t===this.#i&&s?.name!=="AbortError"&&(this.#l=!0)}finally{this.#a.end(i,t===this.#i?n:void 0),t===this.#i&&(this.#t=!1)}}#b=!1;get#h(){return this.#b}set#h(t){const e=this.#b;this.#b=t,p(this,"#counting",e,t)}async#S(){this.#h=!0;try{const t=this.#e;this.#s=await g.counts({q:t.q,mine:t.mine},{signal:this.signal})}catch{}finally{this.#h=!1}}get#E(){const t=this.#s,e=t?Object.values(t).reduce((n,s)=>n+s,0):void 0,i=[{value:"",label:a("All statuses"),count:e},{value:`${o.NEEDS_DECISION}`,label:l(h,o.NEEDS_DECISION),color:"red"},{value:`${o.WAITING}`,label:l(h,o.WAITING),color:"orange"},{value:`${o.QUEUED},${o.PRINTING},${o.SUBMITTING},${o.CANCELLING}`,label:a("In progress"),color:"blue"},{value:`${o.COMPLETED}`,label:l(h,o.COMPLETED),color:"green"},{value:`${o.FAILED},${o.REJECTED},${o.LOST}`,label:a("Failed"),color:"red"},{value:`${o.CANCELLED}`,label:l(h,o.CANCELLED),color:"grey"},{value:`${o.EXPIRED}`,label:l(h,o.EXPIRED),color:"grey"}].map(n=>n.value&&t?{...n,count:n.value.split(",").reduce((s,c)=>s+(t[c]??0),0)}:n);return[{key:"status",label:a("Status"),value:this.#e.status,counting:this.#h&&!t,options:i}]}#P(){return[{key:"documentName",label:a("Job name"),width:"1fr",min:"260px",stack:"title"},{key:"printer",label:a("Printer"),width:"160px",stack:"sub"},{key:"copies",label:a("Copies"),width:"80px",align:"center"},{key:"status",label:a("Status"),width:"120px",stack:"tag"},{key:"createdAt",label:a("Submitted"),width:"160px",type:"datetime"},{key:"source",label:a("Source"),width:"160px",subText:t=>t.submittedByName??t.requestingUser??""}]}#I=(t,e)=>{switch(t.key){case"printer":return e.printerName;case"copies":return e.confirmedCopies+" / "+e.copies;case"status":{const i=C[e.status]??"grey";return u`<span style=${"color: var(--effwerk-"+i+")"}>${l(h,e.status)}</span>`}case"source":return l(v,e.source);default:return e[t.key]??""}};#j(){return!this.#l||this.#t?"":this.#r.list.length?a("Loading failed, the rows below are from the previous load."):a("Loading failed.")}#w(){r.closeTo(r.withQuery(this.tab.path))}render(){const t=this.#r,e=this.#e,i=t.loaded?t.total===0&&!t.filtered:!(e.status||e.q||e.mine),n=this.route?.segments?.[0]??null;return u`
      <effwerk-table-card flat ?blank=${i} ?loading=${this.#t&&!t.loaded}>
        ${this.#a.button()}
        ${f.can("print.submit")?u`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/modules/print/print.svg"
              tone="quiet"
              size="38"
              label=${a("Print a file")}
              @click=${()=>r.go(r.withQuery(`${this.tab.path}/new`))}
            ></effwerk-icon-button>`:b}
        <effwerk-filter
          slot="head"
          no-panel
          searchable
          count=${t.total}
          search=${e.q}
          .groups=${this.#E}
          .toggles=${f.can("print.alljobs")?[{key:"mine",label:a("Only mine"),checked:e.mine==="1"}]:[]}
          @effwerk-change=${s=>{s.stopPropagation(),this.#o({[s.detail.key]:s.detail.value})}}
          @effwerk-toggle=${s=>{s.stopPropagation(),this.#o({mine:s.detail.checked?"1":""})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#S()}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#o({q:s.detail.value??""})}}
        ></effwerk-filter>
        ${this.#g.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#g.name}
          stack=${this.#g.stack}
          aria-label=${a("Print jobs")}
          openable
          page-size=${t.loaded?t.pageSize:e.pageSize}
          .pageSizes=${d}
          .page=${t.page}
          .total=${t.total}
          empty-text=${!t.loaded||this.#t?a("Loading data…"):t.filtered?a("No matching print jobs"):a("No print jobs yet")}
          ?clear-filters=${t.loaded&&t.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#o({status:"",q:"",mine:""})}}
          ?busy=${this.#t}
          failed=${this.#j()}
          .columns=${this.#P()}
          .rows=${t.list}
          .cell=${this.#I}
          @effwerk-pick=${s=>{s.stopPropagation(),r.go(r.withQuery(`${this.tab.path}/${s.detail.row.id}`))}}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#o({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#t||this.#n()}}
        ></effwerk-table>
      </effwerk-table-card>
      <print-service-notice></print-service-notice>
      ${n==="new"?u`<print-job-submit
            .tab=${this.tab}
            @print-job-submitted=${s=>{s.stopPropagation(),this.#n();const{ids:c}=s.detail;if(c.length===1){r.replace(r.withQuery(`${this.tab.path}/${c[0]}`));return}j.info(a("@{n} print jobs submitted",{n:c.length})),this.#w()}}
            @print-job-close=${s=>{s.stopPropagation(),this.#w()}}
          ></print-job-submit>`:n?u`<print-job-detail
              .tab=${this.tab}
              .jobId=${n}
              .segments=${(this.route?.segments??[]).slice(1)}
              @print-job-changed=${s=>{s.stopPropagation(),this.#n()}}
            ></print-job-detail>`:b}
    `}}customElements.get("print-jobs")||customElements.define("print-jobs",T);export{T as PrintJobs};
