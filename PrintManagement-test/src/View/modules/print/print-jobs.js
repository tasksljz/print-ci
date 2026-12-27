/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as $,css as k,html as p,nothing as m}from"../../lit.js";import{tokens as w}from"../../components/theme.js";import{stateChanged as u}from"../../utils/state.js";import{source as y,subscribe as S,unsubscribe as E}from"../../utils/i18n.js";import*as b from"../../service/events.js";import*as l from"../../service/router.js";import{TableView as P}from"../../service/tableview.js";import{ColumnPrefs as C}from"../../service/columnprefs.js";import{COLUMN_TEXTS as j}from"./service/printcolumntexts.js";import{StaleWatch as I}from"../../service/stalewatch.js";import*as f from"../../service/session.js";import*as N from"../../service/toast.js";import{JOB_STATUS as o,JOB_STATUS_LABEL as c,SOURCE_LABEL as T,label as r}from"./service/printenums.js";import{JOB_STATUS_COLOR as v}from"./service/jobstatus.js";import*as g from"./print-jobs/jobsapi.js";import"./print-jobs/print-job-detail.js";import"./print-jobs/print-job-submit.js";import"./service/print-service-notice.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as L}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const a=y("print"),d=[20,50,100];class q extends ${static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[w,k`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];#u={list:[],total:0,page:1,pageSize:20,loaded:!1,filtered:!1};get#r(){return this.#u}set#r(t){const e=this.#u;this.#u=t,u(this,"#data",e,t)}#d=!1;get#t(){return this.#d}set#t(t){const e=this.#d;this.#d=t,u(this,"#loading",e,t)}#f=!1;get#c(){return this.#f}set#c(t){const e=this.#f;this.#f=t,u(this,"#failed",e,t)}#g=null;get#s(){return this.#g}set#s(t){const e=this.#g;this.#g=t,u(this,"#counts",e,t)}#m=null;#i=0;#$=null;#k=L.rememberedPageSize(d)??d[0];#a=new P(this,"print.jobs");#h=new C(this,{module:"print",table:"print.jobs",texts:j});#o=new I(this,{load:t=>g.list(this.#e,{signal:t}),reload:()=>this.#l(),apply:t=>this.#w(t,this.#e)});constructor(){super(),this.route=null,this.tab=null,this.module=null,this.signal=void 0}connectedCallback(){super.connectedCallback(),S(this);const t=[b.on("print.jobs",()=>this.#o.check()),b.on("sys.reconnected",()=>this.#o.check())];this.#m=()=>{for(const e of t)e()}}disconnectedCallback(){super.disconnectedCallback(),E(this),this.#m?.(),this.#m=null}get#e(){const t=this.route?.query,e=String(t?.get("status")??"").split(",").filter(s=>Object.hasOwn(o,s)),i=Number.parseInt(t?.get("page")??"1",10),n=Number.parseInt(t?.get("pageSize")??"",10);return{status:e.join(","),q:t?.get("q")??"",mine:t?.get("mine")==="1"?"1":"",page:Number.isInteger(i)&&i>0?i:1,pageSize:d.includes(n)?n:this.#k}}willUpdate(t){if(t.has("route")){const e=JSON.stringify(this.#e);e!==this.#$&&(this.#$=e,this.#s=null,this.#l())}}updated(){const t=this.route?.segments??[],e=t[0];(e&&e!=="new"&&!/^\d+$/.test(e)||e==="new"&&(!f.can("print.submit")||t.length>1)||t.length>2||t[1]&&t[1]!=="decide")&&l.replace(l.withQuery(this.tab.path))}#n(t,{keepPage:e=!1}={}){const i={...this.#e,...t};e||(i.page=1),l.replace(l.withQuery(this.tab.path+this.#P,{status:i.status||null,q:i.q||null,mine:i.mine||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#k?i.pageSize:null}))}get#P(){const t=this.route?.segments??[];return t.length?"/"+t.map(encodeURIComponent).join("/"):""}#w(t,e){this.#r={...t,loaded:!0,filtered:!!(e.status||e.q||e.mine)},this.#c=!1,this.#s=null}async#l(){const t=++this.#i,e=this.#e,i=this.#o.begin();let n;this.#t=!0;try{if(n=await g.list(e,{signal:this.signal}),t!==this.#i)return;this.#w(n,e)}catch(s){t===this.#i&&s?.name!=="AbortError"&&(this.#c=!0)}finally{this.#o.end(i,t===this.#i?n:void 0),t===this.#i&&(this.#t=!1)}}#b=!1;get#p(){return this.#b}set#p(t){const e=this.#b;this.#b=t,u(this,"#counting",e,t)}async#C(){this.#p=!0;try{const t=this.#e;this.#s=await g.counts({q:t.q,mine:t.mine},{signal:this.signal})}catch{}finally{this.#p=!1}}get#j(){const t=this.#s,e=t?Object.values(t).reduce((n,s)=>n+s,0):void 0,i=[{value:"",label:a("All statuses"),count:e},{value:`${o.NEEDS_DECISION}`,label:r(c,o.NEEDS_DECISION),color:"red"},{value:`${o.WAITING}`,label:r(c,o.WAITING),color:"orange"},{value:`${o.QUEUED},${o.PRINTING},${o.SUBMITTING},${o.CANCELLING}`,label:a("In progress"),color:"blue"},{value:`${o.COMPLETED}`,label:r(c,o.COMPLETED),color:"green"},{value:`${o.FAILED},${o.REJECTED},${o.LOST}`,label:a("Failed"),color:"red"},{value:`${o.CANCELLED}`,label:r(c,o.CANCELLED),color:"grey"},{value:`${o.EXPIRED}`,label:r(c,o.EXPIRED),color:"grey"}].map(n=>n.value&&t?{...n,count:n.value.split(",").reduce((s,h)=>s+(t[h]??0),0)}:n);return[{key:"status",label:a("Status"),value:this.#e.status,counting:this.#p&&!t,options:i}]}#y(){return[{key:"documentName",label:a("Job name"),width:"1fr",min:"260px",stack:"title"},{key:"printer",label:a("Printer"),width:"160px",stack:"sub"},{key:"copies",label:a("Copies"),width:"80px",align:"center"},{key:"status",label:a("Status"),width:"120px",stack:"tag"},{key:"createdAt",label:a("Submitted"),width:"160px",type:"datetime"},{key:"source",label:a("Source"),width:"160px",subText:t=>t.submittedByName??t.requestingUser??""}]}#S=(t,e)=>{switch(t.key){case"printer":return e.printerName;case"copies":return e.confirmedCopies+" / "+e.copies;case"status":{const i=v[e.status]??"grey";return p`<span style=${"color: var(--effwerk-"+i+")"}>${r(c,e.status)}</span>`}case"source":return r(T,e.source);default:return e[t.key]??""}};#I(){return!this.#c||this.#t?"":this.#r.list.length?a("Loading failed, the rows below are from the previous load."):a("Loading failed.")}#E(){l.closeTo(l.withQuery(this.tab.path))}render(){const t=this.#r,e=this.#e,i=t.loaded?t.total===0&&!t.filtered:!(e.status||e.q||e.mine),n=this.route?.segments?.[0]??null;return p`
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${s=>{s.stopPropagation(),this.#h.open(this.#a.stacked)}}
        flat ?blank=${i} ?loading=${this.#t&&!t.loaded}>
        ${this.#o.button()}
        ${f.can("print.submit")?p`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/modules/print/print.svg"
              tone="quiet"
              size="38"
              label=${a("Print a file")}
              @click=${()=>l.go(l.withQuery(`${this.tab.path}/new`))}
            ></effwerk-icon-button>`:m}
        <effwerk-filter
          slot="head"
          no-panel
          searchable
          count=${t.total}
          search=${e.q}
          .groups=${this.#j}
          .toggles=${f.can("print.alljobs")?[{key:"mine",label:a("Only mine"),checked:e.mine==="1"}]:[]}
          @effwerk-change=${s=>{s.stopPropagation(),this.#n({[s.detail.key]:s.detail.value})}}
          @effwerk-toggle=${s=>{s.stopPropagation(),this.#n({mine:s.detail.checked?"1":""})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#C()}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#n({q:s.detail.value??""})}}
        ></effwerk-filter>
        ${this.#a.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#a.name}
          stack=${this.#a.stack}
          ?stack-compact=${this.#h.compact}
          aria-label=${a("Print jobs")}
          openable
          page-size=${t.loaded?t.pageSize:e.pageSize}
          .pageSizes=${d}
          .page=${t.page}
          .total=${t.total}
          empty-text=${!t.loaded||this.#t?a("Loading data…"):t.filtered?a("No matching print jobs"):a("No print jobs yet")}
          ?clear-filters=${t.loaded&&t.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#n({status:"",q:"",mine:""})}}
          ?busy=${this.#t}
          failed=${this.#I()}
          .columns=${this.#h.columns(this.#y(),this.#a.stacked)}
          .rows=${t.list}
          .cell=${this.#S}
          @effwerk-pick=${s=>{s.stopPropagation(),l.go(l.withQuery(`${this.tab.path}/${s.detail.row.id}`))}}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#n({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#t||this.#l()}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#h.panel(this.#y(),{sample:t.list?.[0]??null,cell:this.#S})}
      <print-service-notice></print-service-notice>
      ${n==="new"?p`<print-job-submit
            .tab=${this.tab}
            @print-job-submitted=${s=>{s.stopPropagation(),this.#l();const{ids:h}=s.detail;if(h.length===1){l.replace(l.withQuery(`${this.tab.path}/${h[0]}`));return}N.info(a("@{n} print jobs submitted",{n:h.length})),this.#E()}}
            @print-job-close=${s=>{s.stopPropagation(),this.#E()}}
          ></print-job-submit>`:n?p`<print-job-detail
              .tab=${this.tab}
              .jobId=${n}
              .segments=${(this.route?.segments??[]).slice(1)}
              @print-job-changed=${s=>{s.stopPropagation(),this.#l()}}
            ></print-job-detail>`:m}
    `}}customElements.get("print-jobs")||customElements.define("print-jobs",q);export{q as PrintJobs};
