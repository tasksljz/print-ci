/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as g,html as u,css as b,nothing as h}from"../../../../lit.js";import{tokens as w}from"../../../../components/theme.js";import{stateChanged as a}from"../../../../utils/state.js";import{Lifetime as k}from"../../../../utils/lifetime.js";import{DASH as $,formatTimestamp as y}from"../../../../utils/format.js";import*as c from"../../../../service/api.js";import*as m from"../../../../service/router.js";import*as v from"../../../../service/session.js";import*as f from"./statusapi.js";import{jobText as S,jobTitle as L,moduleText as E}from"./jobtext.js";import{TableView as T}from"../../../../service/tableview.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-readout.js";import"../../../../components/effwerk-table-card.js";import{EffwerkTable as P}from"../../../../components/effwerk-table.js";import"../../../../components/effwerk-filter.js";import"../../../../components/effwerk-icon-button.js";import{T as s,locale as x,subscribe as A,unsubscribe as F}from"../../../../utils/i18n.js";const d=20,p=[20,50,100],l="",j=1e3,R=120,q=()=>[{key:"at",label:s("Run time"),width:"240px"},{key:"result",label:s("Result"),width:"1fr",stack:"wide"}],C=(n=null)=>{const e=t=>n?{count:t===l?n.all:n.values[t]??0}:{};return[{value:l,label:s("All results"),...e(l)},{value:"success",label:s("Succeeded"),...e("success")},{value:"failed",label:s("Failed"),...e("failed")}]};class z extends g{static properties={name:{attribute:!1}};static styles=[w,b`
      :host {
        display: contents;
      }

      .failed {
        color: var(--effwerk-red);
      }
    `];#h=null;get#n(){return this.#h}set#n(e){const t=this.#h;this.#h=e,a(this,"#job",t,e)}#c={list:[],total:0,page:1};get#e(){return this.#c}set#e(e){const t=this.#c;this.#c=e,a(this,"#runs",t,e)}#m=l;get#t(){return this.#m}set#t(e){const t=this.#m;this.#m=e,a(this,"#outcome",t,e)}#p=!1;get#u(){return this.#p}set#u(e){const t=this.#p;this.#p=e,a(this,"#jobFailed",t,e)}#g=!1;get#s(){return this.#g}set#s(e){const t=this.#g;this.#g=e,a(this,"#busy",t,e)}#b=0;#w=0;#k=null;get#i(){return this.#k}set#i(e){const t=this.#k;this.#k=e,a(this,"#counts",t,e)}#r=0;#$=!1;get#a(){return this.#$}set#a(e){const t=this.#$;this.#$=e,a(this,"#counting",t,e)}async#S(){if(this.#i)return;const e=++this.#r;this.#a=!0;try{const t=await f.runCounts(this.name,{signal:this.#o.signal});e===this.#r&&(this.#i=t)}catch(t){e===this.#r&&c.reportError(t)}finally{e===this.#r&&(this.#a=!1)}}constructor(){super(),this.name=null,this.addEventListener("effwerk-close",e=>{e.stopPropagation(),m.closeTo(m.withQuery(null,{panelJob:null}))})}#o=new k;#y=new T(this,"status.runs");connectedCallback(){super.connectedCallback(),this.#o.start(),A(this)}disconnectedCallback(){super.disconnectedCallback(),this.#o.stop(),F(this)}willUpdate(e){e.has("name")&&this.name&&(this.#n=null,this.#e={list:[],total:0,page:1,pageSize:P.rememberedPageSize(p)??d},this.#t=l,this.#u=!1,this.#i=null,this.#r++,this.#a=!1,this.#f(),this.#l(1))}async#f(){const e=++this.#b;try{const t=await f.job(this.name,{signal:this.#o.signal});return e===this.#b&&(this.#n=t,this.#u=!1),t}catch(t){return e===this.#b&&t?.name!=="AbortError"&&(this.#u=!0),null}}async#L(){const e=this.#o.signal;for(let t=0;t<R;t++){if(await new Promise(o=>setTimeout(o,j)),e?.aborted)return;const i=await this.#f();if(e?.aborted||!i)return;if(!i.running&&!i.queued){this.#l(1);return}}}async#l(e,t=this.#e.pageSize??d){const i=++this.#w,o=!!this.#t;try{const r=await f.runs(this.name,{page:e,pageSize:t,outcome:this.#t||null},{signal:this.#o.signal});if(i!==this.#w)return;this.#e={...r,loaded:!0,filtered:o,failed:!1},this.#i=null,++this.#r,this.#a=!1}catch(r){if(i!==this.#w||r?.name==="AbortError")return;this.#e={...this.#e,loaded:!0,filtered:this.#e.loaded?this.#e.filtered:o,failed:!0}}}#E(){this.#f(),this.#l(1)}#v(e){this.#t=e,this.#l(1)}async#T(){if(!this.#s){this.#s=!0;try{await f.runJob(this.name),this.dispatchEvent(new CustomEvent("panel-job-ran",{bubbles:!0,composed:!0})),this.#E(),this.#L()}catch(e){c.reportError(e)}finally{this.#s=!1}}}#P(){const e=this.#n;return e?.canRun?[{value:"run",label:this.#s?s("Starting…"):s("Run now"),disabled:this.#s||e.running||e.queued}]:[]}#x(e){return e?.daily?s("Daily at @{time}",{time:e.daily}):e?.hourly?s("Hourly"):""}#d(e){return e?y(e,v.displayTimeZone()):$}#A(e){return e.running?s("Running…"):e.queued?s("Queued…"):s("Idle")}#F(e){const t=e.error?s(": @{error}",{error:e.error}):"";return e.outcome==="success"?s("Succeeded"):e.outcome==="timeout"?s("Timed out")+t:e.outcome==="residual"?s("Interrupted (the process restarted while it was running)"):s("Failed")+t}#j=(e,t)=>{if(e.key==="at")return t.manual?s("@{time} · manual",{time:this.#d(t.startedAt)}):this.#d(t.startedAt);if(e.key==="result"){const i=this.#F(t);return t.outcome==="success"?i:u`<span class="failed">${i}</span>`}return""};#R(e){const t=S(e);return u`
      <effwerk-fieldset label=${s("Basic information")} columns="3">
        <effwerk-readout style="grid-column: span 2" label=${s("Job")} multiline value=${t.label}></effwerk-readout>
        <effwerk-readout label=${s("Module")} multiline value=${E(e)}></effwerk-readout>
        ${t.help?u`<effwerk-readout style="grid-column: span 3" label=${s("Description")} multiline value=${t.help}></effwerk-readout>`:h}
        <effwerk-readout label=${s("Kind")} value=${e.moduleKind==="system"?s("Platform job"):s("Business job")}></effwerk-readout>
        <effwerk-readout label=${s("Schedule")} value=${this.#x(e.schedule)}></effwerk-readout>
        <effwerk-readout label=${s("Timeout")} value=${s("@{n} s",{n:e.timeout})}></effwerk-readout>
        <effwerk-readout style="grid-column: span 3" label=${s("Permission to run manually")} multiline value=${t.perms.length?new Intl.ListFormat(x(),{type:"conjunction"}).format(t.perms):s("Administrators only")}></effwerk-readout>
      </effwerk-fieldset>
      <effwerk-fieldset label=${s("Latest period")} columns="3">
        <effwerk-readout label=${s("Status")} value=${this.#A(e)}></effwerk-readout>
        <effwerk-readout label=${s("Failed attempts")} value=${String(e.attempts)}></effwerk-readout>
        <effwerk-readout label=${s("Next retry")} value=${e.lastSuccess?"":this.#d(e.nextAt)}></effwerk-readout>
        <effwerk-readout label=${s("Last success")} value=${e.lastSuccess?this.#d(e.lastSuccess):""}></effwerk-readout>
        <effwerk-readout style="grid-column: span 3" label=${s("Last error")} multiline value=${e.lastError??""}></effwerk-readout>
      </effwerk-fieldset>
    `}render(){const e=this.#n,t=s("Job · @{name}",{name:e?L(e):this.name??""}),i=this.#e,o=[{key:"outcome",label:s("Result"),value:this.#t,counting:this.#a,options:C(this.#i)}];return u`
      <effwerk-page
        open
        level="1"
        width="760"
        icon="/icons/article.svg"
        heading=${t}
        failed=${!e&&this.#u?s("Loading failed."):""}
        .menu=${this.#P()}
        @effwerk-menu=${r=>{r.stopPropagation(),r.detail.value==="run"&&this.#T()}}
        @effwerk-retry=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),this.#f())}}
      >
        ${e?this.#R(e):h}
        <!-- 一条数据都没有（取回 0 条、没带任何筛选）时卡片给 blank（RULES §4 版式第 1 条）：只剩空态那句话。
             还没取回来时也按 blank 画（带着条件的除外），取回来有数据再画全套，免得先画全套再收起、闪一下 -->
        <effwerk-table-card ?blank=${i.loaded?i.total===0&&!i.filtered:!this.#t} ?loading=${!i.loaded}>
          <effwerk-filter
            slot="head"
            count=${i.total}
            no-panel
            .groups=${o}
            @effwerk-change=${r=>{r.stopPropagation(),r.detail.key==="outcome"&&this.#v(r.detail.value)}}
            @effwerk-group-open=${r=>{r.stopPropagation(),this.#S()}}
          ></effwerk-filter>
          ${this.#y.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#y.name}
            stack=${this.#y.stack}
            aria-label=${s("Run history")}
            empty-text=${i.loaded?i.filtered?s("No runs match the conditions"):s("No runs recorded yet"):s("Loading…")}
            ?clear-filters=${i.loaded&&i.filtered&&!!this.#t}
            ?busy=${!i.loaded}
            failed=${i.failed?i.list.length?s("Loading failed, the rows below are from the previous load."):s("Loading failed."):""}
            page-size=${i.pageSize??d}
            .pageSizes=${p}
            .page=${i.page}
            .total=${i.total}
            .columns=${q()}
            .rows=${i.list}
            .cell=${this.#j}
            @effwerk-page-change=${r=>{r.stopPropagation(),this.#l(r.detail.page,r.detail.pageSize)}}
            @effwerk-clear-filters=${r=>{r.stopPropagation(),this.#v(l)}}
            @effwerk-retry=${r=>{r.stopPropagation(),this.#l(i.page??1)}}
          ></effwerk-table>
        </effwerk-table-card>
      </effwerk-page>
    `}}customElements.get("panel-job-detail")||customElements.define("panel-job-detail",z);export{z as PanelJobDetail};
