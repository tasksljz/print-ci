/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as v,css as y,html as d,nothing as $}from"../../lit.js";import{tokens as S}from"../../components/theme.js";import{stateChanged as h}from"../../utils/state.js";import{locale as w,source as E,subscribe as C,unsubscribe as P}from"../../utils/i18n.js";import*as k from"../../service/events.js";import*as n from"../../service/router.js";import{TableView as j}from"../../service/tableview.js";import{ColumnPrefs as I}from"../../service/columnprefs.js";import{COLUMN_TEXTS as N}from"./service/printcolumntexts.js";import{StaleWatch as T}from"../../service/stalewatch.js";import*as b from"../../service/session.js";import*as L from"../../service/toast.js";import{JOB_STATUS as r,JOB_STATUS_LABEL as p,SOURCE_LABEL as q,label as u}from"./service/printenums.js";import{JOB_STATUS_COLOR as A}from"./service/jobstatus.js";import*as g from"./print-jobs/jobsapi.js";import"./print-jobs/print-job-detail.js";import"./print-jobs/print-job-submit.js";import"./service/print-service-notice.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as z}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const a=E("print"),f=[20,50,100];class O extends v{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[S,y`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];#g={list:[],total:0,page:1,pageSize:20,loaded:!1,filtered:!1};get#h(){return this.#g}set#h(t){const e=this.#g;this.#g=t,h(this,"#data",e,t)}#f=!1;get#e(){return this.#f}set#e(t){const e=this.#f;this.#f=t,h(this,"#loading",e,t)}#m=!1;get#u(){return this.#m}set#u(t){const e=this.#m;this.#m=t,h(this,"#failed",e,t)}#b=null;get#s(){return this.#b}set#s(t){const e=this.#b;this.#b=t,h(this,"#counts",e,t)}#$=[];get#p(){return this.#$}set#p(t){const e=this.#$;this.#$=t,h(this,"#servers",e,t)}#k=null;get#i(){return this.#k}set#i(t){const e=this.#k;this.#k=t,h(this,"#serverCounts",e,t)}#v=null;#a=0;#w=null;#E=z.rememberedPageSize(f)??f[0];#r=new j(this,"print.jobs");#d=new I(this,{module:"print",table:"print.jobs",texts:N});#o=new T(this,{load:t=>g.list(this.#t,{signal:t}),reload:()=>this.#l(),apply:t=>this.#C(t,this.#t)});constructor(){super(),this.route=null,this.tab=null,this.module=null,this.signal=void 0}connectedCallback(){super.connectedCallback(),C(this);const t=[k.on("print.jobs",()=>this.#o.check()),k.on("sys.reconnected",()=>this.#o.check())];this.#v=()=>{for(const e of t)e()},this.#N()}async#N(){try{const t=await g.servers({signal:this.signal});this.#p=(t.servers??[]).map(e=>({code:e.code,name:e.name}))}catch{}}get#y(){return this.#p.length>1}disconnectedCallback(){super.disconnectedCallback(),P(this),this.#v?.(),this.#v=null}get#t(){const t=this.route?.query,e=String(t?.get("status")??"").split(",").filter(s=>Object.hasOwn(r,s)),i=Number.parseInt(t?.get("page")??"1",10),o=Number.parseInt(t?.get("pageSize")??"",10);return{status:e.join(","),q:t?.get("q")??"",mine:t?.get("mine")==="1"?"1":"",server:/^[A-Za-z0-9][A-Za-z0-9_-]{0,31}$/.test(t?.get("server")??"")?t.get("server"):"",page:Number.isInteger(i)&&i>0?i:1,pageSize:f.includes(o)?o:this.#E}}willUpdate(t){if(t.has("route")){const e=JSON.stringify(this.#t);e!==this.#w&&(this.#w=e,this.#s=null,this.#i=null,this.#l())}}updated(){const t=this.route?.segments??[],e=t[0];(e&&e!=="new"&&!/^\d+$/.test(e)||e==="new"&&(!b.can("print.submit")||t.length>1)||t.length>2||t[1]&&t[1]!=="decide")&&n.replace(n.withQuery(this.tab.path))}#n(t,{keepPage:e=!1}={}){const i={...this.#t,...t};e||(i.page=1),n.replace(n.withQuery(this.tab.path+this.#T,{status:i.status||null,q:i.q||null,mine:i.mine||null,server:i.server||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#E?i.pageSize:null}))}get#T(){const t=this.route?.segments??[];return t.length?"/"+t.map(encodeURIComponent).join("/"):""}#C(t,e){this.#h={...t,loaded:!0,filtered:!!(e.status||e.q||e.mine||e.server)},this.#u=!1,this.#s=null,this.#i=null}async#l(){const t=++this.#a,e=this.#t,i=this.#o.begin();let o;this.#e=!0;try{if(o=await g.list(e,{signal:this.signal}),t!==this.#a)return;this.#C(o,e)}catch(s){t===this.#a&&s?.name!=="AbortError"&&(this.#u=!0)}finally{this.#o.end(i,t===this.#a?o:void 0),t===this.#a&&(this.#e=!1)}}#S=!1;get#c(){return this.#S}set#c(t){const e=this.#S;this.#S=t,h(this,"#counting",e,t)}async#L(){this.#c=!0;try{const t=this.#t,[e,i]=await Promise.all([g.counts({q:t.q,mine:t.mine,server:t.server},{signal:this.signal}),this.#y?g.counts({group:"server",q:t.q,mine:t.mine,status:t.status},{signal:this.signal}):null]);this.#s=e,this.#i=i}catch{}finally{this.#c=!1}}get#q(){const t=this.#s,e=t?Object.values(t).reduce((s,l)=>s+l,0):void 0,i=[{value:"",label:a("All statuses"),count:e},{value:`${r.NEEDS_DECISION}`,label:u(p,r.NEEDS_DECISION),color:"red"},{value:`${r.WAITING}`,label:u(p,r.WAITING),color:"orange"},{value:`${r.QUEUED},${r.PRINTING},${r.SUBMITTING},${r.CANCELLING}`,label:a("In progress"),color:"blue"},{value:`${r.COMPLETED}`,label:u(p,r.COMPLETED),color:"green"},{value:`${r.FAILED},${r.REJECTED},${r.LOST}`,label:a("Failed"),color:"red"},{value:`${r.CANCELLED}`,label:u(p,r.CANCELLED),color:"grey"},{value:`${r.EXPIRED}`,label:u(p,r.EXPIRED),color:"grey"}].map(s=>s.value&&t?{...s,count:s.value.split(",").reduce((l,c)=>l+(t[c]??0),0)}:s),o=[{key:"status",label:a("Status"),value:this.#t.status,counting:this.#c&&!t,options:i}];if(this.#y){const s=this.#i,l=new Intl.Collator(w());o.push({key:"server",label:a("All print servers"),value:this.#t.server,counting:this.#c&&!s,options:[{value:"",label:a("All print servers"),count:s?Object.values(s).reduce((c,m)=>c+m,0):void 0},...this.#p.map(c=>({value:c.code,label:c.name,...s?{count:s[c.code]??0}:{}})).sort((c,m)=>l.compare(c.label,m.label))]})}return o}#P(){return[{key:"documentName",label:a("Job name"),width:"1fr",min:"260px",stack:"title"},{key:"printer",label:a("Printer"),width:"160px",stack:"sub"},...this.#y?[{key:"server",label:a("Print server"),width:"140px"}]:[],{key:"copies",label:a("Copies"),width:"80px",align:"center"},{key:"status",label:a("Status"),width:"120px",stack:"tag"},{key:"createdAt",label:a("Submitted"),width:"160px",type:"datetime"},{key:"source",label:a("Source"),width:"160px",subText:t=>t.submittedByName??t.requestingUser??""}]}#j=(t,e)=>{switch(t.key){case"printer":return e.printerName;case"server":return e.serverName??e.server??"";case"copies":return e.confirmedCopies+" / "+e.copies;case"status":{const i=A[e.status]??"grey";return d`<span style=${"color: var(--effwerk-"+i+")"}>${u(p,e.status)}</span>`}case"source":return u(q,e.source);default:return e[t.key]??""}};#A(){return!this.#u||this.#e?"":this.#h.list.length?a("Loading failed, the rows below are from the previous load."):a("Loading failed.")}#I(){n.closeTo(n.withQuery(this.tab.path))}render(){const t=this.#h,e=this.#t,i=t.loaded?t.total===0&&!t.filtered:!(e.status||e.q||e.mine||e.server),o=this.route?.segments?.[0]??null;return d`
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${s=>{s.stopPropagation(),this.#d.open(this.#r.stacked)}}
        flat ?blank=${i} ?loading=${this.#e&&!t.loaded}>
        ${this.#o.button()}
        ${b.can("print.submit")?d`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/modules/print/print.svg"
              tone="quiet"
              size="38"
              label=${a("Print a file")}
              @click=${()=>n.go(n.withQuery(`${this.tab.path}/new`))}
            ></effwerk-icon-button>`:$}
        <effwerk-filter
          slot="head"
          no-panel
          searchable
          count=${t.total}
          search=${e.q}
          .groups=${this.#q}
          .toggles=${b.can("print.alljobs")?[{key:"mine",label:a("Only mine"),checked:e.mine==="1"}]:[]}
          @effwerk-change=${s=>{s.stopPropagation(),this.#n({[s.detail.key]:s.detail.value})}}
          @effwerk-toggle=${s=>{s.stopPropagation(),this.#n({mine:s.detail.checked?"1":""})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#L()}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#n({q:s.detail.value??""})}}
        ></effwerk-filter>
        ${this.#r.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#r.name}
          stack=${this.#r.stack}
          ?stack-compact=${this.#d.compact}
          aria-label=${a("Print jobs")}
          openable
          page-size=${t.loaded?t.pageSize:e.pageSize}
          .pageSizes=${f}
          .page=${t.page}
          .total=${t.total}
          empty-text=${!t.loaded||this.#e?a("Loading data…"):t.filtered?a("No matching print jobs"):a("No print jobs yet")}
          ?clear-filters=${t.loaded&&t.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#n({status:"",q:"",mine:"",server:""})}}
          ?busy=${this.#e}
          failed=${this.#A()}
          .columns=${this.#d.columns(this.#P(),this.#r.stacked)}
          .rows=${t.list}
          .cell=${this.#j}
          @effwerk-pick=${s=>{s.stopPropagation(),n.go(n.withQuery(`${this.tab.path}/${s.detail.row.id}`))}}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#n({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#e||this.#l()}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#d.panel(this.#P(),{sample:t.list?.[0]??null,cell:this.#j})}
      <print-service-notice></print-service-notice>
      ${o==="new"?d`<print-job-submit
            .tab=${this.tab}
            @print-job-submitted=${s=>{s.stopPropagation(),this.#l();const{ids:l}=s.detail;if(l.length===1){n.replace(n.withQuery(`${this.tab.path}/${l[0]}`));return}L.info(a("@{n} print jobs submitted",{n:l.length})),this.#I()}}
            @print-job-close=${s=>{s.stopPropagation(),this.#I()}}
          ></print-job-submit>`:o?d`<print-job-detail
              .tab=${this.tab}
              .jobId=${o}
              .segments=${(this.route?.segments??[]).slice(1)}
              @print-job-changed=${s=>{s.stopPropagation(),this.#l()}}
            ></print-job-detail>`:$}
    `}}customElements.get("print-jobs")||customElements.define("print-jobs",O);export{O as PrintJobs};
