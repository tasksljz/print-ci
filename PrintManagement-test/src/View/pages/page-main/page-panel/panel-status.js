/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as C,html as l,css as z,nothing as u}from"../../../lit.js";import{tokens as P}from"../../../components/theme.js";import{stateChanged as h}from"../../../utils/state.js";import{Lifetime as A}from"../../../utils/lifetime.js";import{formatTimestamp as v}from"../../../utils/format.js";import*as S from"../../../service/api.js";import*as w from"../../../service/session.js";import*as g from"../../../service/router.js";import*as q from"../../../service/events.js";import{StaleWatch as R}from"../../../service/stalewatch.js";import*as m from"./panel-status/statusapi.js";import{jobText as b,jobMatches as $}from"./panel-status/jobtext.js";import{TableView as W,barStyles as B}from"../../../service/tableview.js";import"./panel-status/panel-job-detail.js";import"./panel-status/panel-worker-detail.js";import"./panel-status/panel-task-list.js";import"./panel-status/panel-task-detail.js";import{typeText as N,typeRow as _}from"./panel-status/tasktext.js";import{panelBarPage as J}from"./panel-bar.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-icon-button.js";import"../../../components/effwerk-icon.js";import"../../../components/effwerk-confirm.js";import{T as s,locale as x,subscribe as M,unsubscribe as Q}from"../../../utils/i18n.js";const c=o=>new Intl.NumberFormat(x()).format(o),F=()=>[{key:"name",label:s("Job"),width:"240px",subText:o=>b(o).module},{key:"schedule",label:s("Schedule"),width:"140px"},{key:"state",label:s("Status"),width:"1fr",min:"260px",stack:"wide"}],O=()=>[{key:"name",label:s("Worker"),width:"240px",subText:o=>b(o).module},{key:"state",label:s("Status"),width:"1fr",min:"260px",stack:"wide"},{key:"restarts",label:s("Restarts"),width:"110px",align:"center"},{key:"lastError",label:s("Last error"),width:"1fr",min:"200px",stack:"wide"}],V=()=>[{key:"type",label:s("Background task"),width:"1fr",min:"200px",stack:"title",subText:o=>b({...o,name:o.type}).module},{key:"waiting",label:s("Waiting"),width:"100px",align:"center"},{key:"running",label:s("Running"),width:"100px",align:"center"},{key:"failed",label:s("Failed"),width:"100px",align:"center"},{key:"done",label:s("Completed (24 h)"),width:"140px",align:"center"}],L=5,T=[5,10,20];class I extends C{static properties={query:{attribute:!1},sections:{attribute:!1}};static styles=[P,J,z`
      :host {
        display: contents;
      }

      .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 10px;
      }

      .tile {
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        padding: 10px 12px;
      }

      .tile .label {
        color: var(--effwerk-text-muted);
        font-size: 12px;
      }

      .tile .value {
        font-size: 16px;
        margin-top: 2px;
      }

      .warn {
        color: var(--effwerk-red);
      }

      h3 {
        font-size: 14px;
        margin: 0;
        color: var(--effwerk-text-muted);
      }
    `,B];#p=null;get#m(){return this.#p}set#m(t){const e=this.#p;this.#p=t,h(this,"#snapshot",e,t)}#k=!1;get#h(){return this.#k}set#h(t){const e=this.#k;this.#k=t,h(this,"#failed",e,t)}#g=!1;get#i(){return this.#g}set#i(t){const e=this.#g;this.#g=t,h(this,"#jobsLoaded",e,t)}#b=[];get#l(){return this.#b}set#l(t){const e=this.#b;this.#b=t,h(this,"#jobs",e,t)}#$={name:"",result:""};get#t(){return this.#$}set#t(t){const e=this.#$;this.#$=t,h(this,"#cond",e,t)}#v={name:"",status:""};get#e(){return this.#v}set#e(t){const e=this.#v;this.#v=t,h(this,"#workerCond",e,t)}#w=[];get#a(){return this.#w}set#a(t){const e=this.#w;this.#w=t,h(this,"#workers",e,t)}#y=[];get#s(){return this.#y}set#s(t){const e=this.#y;this.#y=t,h(this,"#tasks",e,t)}#S="";get#c(){return this.#S}set#c(t){const e=this.#S;this.#S=t,h(this,"#taskQ",e,t)}#x=null;get#u(){return this.#x}set#u(t){const e=this.#x;this.#x=t,h(this,"#restarting",e,t)}#L=null;get#d(){return this.#L}set#d(t){const e=this.#L;this.#L=t,h(this,"#running",e,t)}constructor(){super(),this.query=new URLSearchParams,this.sections=[]}#f=new A;#n=new W(this,"status.tables");#r=new R(this,{load:t=>m.tasks({signal:t}),signature:t=>JSON.stringify((t??[]).map(e=>[e.type,e.counts])),reload:()=>this.#E(),apply:t=>(this.#s=t,!0)});#T=[];connectedCallback(){super.connectedCallback(),this.#f.start(),M(this),this.#T=[q.on("status.tasks",()=>this.#r.check()),q.on("sys.reconnected",()=>this.#r.check())],this.#o()}async#E(){const t=this.#r.begin();try{const e=await m.tasks({signal:this.#f.signal});this.#s=e,this.#r.end(t,e)}catch(e){this.#r.end(t),e?.name!=="AbortError"&&S.reportError(e)}}#q=0;async#o(){const t=++this.#q,e=this.#r.begin();try{const i=this.#f.signal,[n,d,k,r]=await Promise.all([m.snapshot({signal:i}),m.jobs({signal:i}),m.workers({signal:i}),m.tasks({signal:i})]);if(t!==this.#q)return;this.#s=r,this.#r.end(e,r),this.#m=n,this.#l=d,this.#a=k,this.#i=!0,this.#h=!1}catch(i){if(this.#r.end(e),t!==this.#q||i?.name==="AbortError")return;this.#h=!0,this.#i=!0}}async#j(t){if(!this.#d){this.#d=t;try{await m.runJob(t),await this.#o()}catch(e){S.reportError(e)}finally{this.#d=null}}}async#C(t){if(!this.#u){this.#u=t;try{await m.restartWorker(t),await this.#o()}catch(e){S.reportError(e)}finally{this.#u=null}}}#z(t){const e=w.displayTimeZone();return t.status==="running"?s("Running since @{at}",{at:v(t.startedAt,e)}):t.status==="waiting"?s("Waiting to restart at @{at}",{at:v(t.nextAt,e)}):t.status==="stopping"?s("Stopping…"):t.status==="pending"?s("Waiting for initialization"):s("Stopped")}#P=(t,e)=>{if(t.key==="state")return this.#z(e);if(t.key==="name")return b(e).label;if(t.key==="restarts")return c(e.restarts);if(t.key==="lastError"){if(!e.lastErrorAt)return"";const i=v(e.lastErrorAt,w.displayTimeZone());return e.lastError?`${i} · ${e.lastError}`:i}return e[t.key]};#A(t){const e=!(t.status==="running"||t.status==="waiting")||this.#u===t.name;return l`
      ${t.canRestart?l`<effwerk-confirm color="green" message=${s("Restart this worker?")} @effwerk-confirm=${()=>{this.#C(t.name)}}>
            <effwerk-icon-button slot="anchor" icon="/icons/refresh.svg" label=${s("Restart")} ?disabled=${e}></effwerk-icon-button>
          </effwerk-confirm>`:u}
      <effwerk-icon-button icon="/icons/more_horiz.svg" label=${s("View details")} @click=${()=>g.go(g.withQuery(null,{panelWorker:t.name}))}></effwerk-icon-button>
    `}#R(){const t=this.#e.name.trim().toLowerCase();return this.#a.filter(e=>$(e,t)&&(!this.#e.status||e.status===this.#e.status))}#W(){const t=this.#e.name.trim().toLowerCase(),e=this.#a.filter(n=>$(n,t)),i=n=>({count:n===""?e.length:e.filter(d=>d.status===n).length});return[{key:"status",label:s("Status"),value:this.#e.status,options:[{value:"",label:s("All statuses"),...i("")},{value:"pending",label:s("Waiting for initialization"),...i("pending")},{value:"running",label:s("Running"),...i("running")},{value:"waiting",label:s("Waiting to restart"),...i("waiting")},{value:"stopping",label:s("Stopping"),...i("stopping")},{value:"stopped",label:s("Stopped"),...i("stopped")}]}]}#B(){if(!this.#a.length)return u;const t=this.#R();return l`
      <h3>${s("Background workers")}</h3>
      <effwerk-table-card>
        <effwerk-filter
          slot="head"
          no-panel
          count=${t.length}
          searchable
          search=${this.#e.name}
          .groups=${this.#W()}
          @effwerk-search=${e=>{e.stopPropagation(),this.#e={...this.#e,name:e.detail.value}}}
          @effwerk-change=${e=>{e.stopPropagation(),this.#e={...this.#e,[e.detail.key]:e.detail.value}}}
        ></effwerk-filter>
        <effwerk-table
          variant="card"
          data-view=${this.#n.name}
          stack=${this.#n.stack}
          aria-label=${s("Background workers")}
          row-key="name"
          page-size=${L}
          .pageSizes=${T}
          .columns=${O()}
          .rows=${t}
          .cell=${this.#P}
          .rowActions=${e=>this.#A(e)}
          empty-text=${s("No background workers match the conditions")}
          ?clear-filters=${!!(this.#e.name.trim()||this.#e.status)}
          @effwerk-clear-filters=${e=>{e.stopPropagation(),this.#e={name:"",status:""}}}
        ></effwerk-table>
      </effwerk-table-card>
    `}#N(t){return t.daily?s("Daily at @{time}",{time:t.daily}):t.hourly?s("Hourly"):""}#_(t){const e=w.displayTimeZone();if(t.running)return s("Running…");if(t.queued)return s("Queued…");const i=[];return t.lastSuccess&&i.push(s("Last success: @{at}",{at:v(t.lastSuccess,e)})),t.lastError&&i.push(s("Last failure: @{error}",{error:t.lastError})),i.length||i.push(s("Not run yet")),i.join(s("; "))}#J=(t,e)=>t.key==="schedule"?this.#N(e.schedule):t.key==="state"?this.#_(e):t.key==="name"?b(e).label:e[t.key];#M(t){const e=t.running||t.queued||this.#d===t.name;return l`
      ${t.canRun?l`<effwerk-icon-button icon="/icons/play_arrow.svg" label=${s("Run now")} ?disabled=${e} @click=${()=>{this.#j(t.name)}}></effwerk-icon-button>`:u}
      <effwerk-icon-button icon="/icons/more_horiz.svg" label=${s("View details")} @click=${()=>g.go(g.withQuery(null,{panelJob:t.name}))}></effwerk-icon-button>
    `}disconnectedCallback(){super.disconnectedCallback(),this.#f.stop(),Q(this);for(const t of this.#T)t();this.#T=[]}#Q=(t,e)=>{const i=e.counts??{};return t.key==="type"?N(e.type,this.#s).label:t.key==="waiting"?c((i.queued??0)+(i.retry??0)):t.key==="running"?c(i.running??0):t.key==="failed"?i.failed?l`<span class="warn">${c(i.failed)}</span>`:"0":t.key==="done"?c(i.done??0):""};#F(){if(!this.#s.length)return u;const t=this.#c.trim().toLowerCase(),e=this.#s.filter(i=>$(_(i.type,this.#s),t));return l`
      <h3>${s("Background tasks")}</h3>
      <effwerk-table-card>
        <effwerk-filter
          slot="head"
          no-panel
          count=${e.length}
          searchable
          search=${this.#c}
          @effwerk-search=${i=>{i.stopPropagation(),this.#c=i.detail.value}}
        ></effwerk-filter>
        <effwerk-table
          variant="card"
          data-view=${this.#n.name}
          stack=${this.#n.stack}
          aria-label=${s("Background tasks")}
          row-key="type"
          page-size=${L}
          .pageSizes=${T}
          .columns=${V()}
          .rows=${e}
          .cell=${this.#Q}
          empty-text=${s("No background tasks match the conditions")}
          ?clear-filters=${!!t}
          @effwerk-clear-filters=${i=>{i.stopPropagation(),this.#c=""}}
          .rowActions=${i=>l`<effwerk-icon-button icon="/icons/more_horiz.svg" label=${s("View tasks")} @click=${()=>g.go(g.withQuery(null,{panelTasks:i.type}))}></effwerk-icon-button>`}
        ></effwerk-table>
      </effwerk-table-card>
    `}#O(){const t=this.#t.name.trim().toLowerCase();return this.#l.filter(e=>$(e,t)&&(!this.#t.result||E(e)===this.#t.result))}#V(){const t=this.#t.name.trim().toLowerCase(),e=this.#i?this.#l.filter(n=>$(n,t)):null,i=n=>e?{count:n===""?e.length:e.filter(d=>E(d)===n).length}:{};return[{key:"result",label:s("Result"),value:this.#t.result,options:[{value:"",label:s("All results"),...i("")},{value:p.ok,label:s("Succeeded"),...i(p.ok)},{value:p.failing,label:s("Failed (retrying)"),...i(p.failing)},{value:p.never,label:s("Not run yet"),...i(p.never)}]}]}#I(t){if(!t)return u;const e={unsupported:s("unsupported format"),corrupt:s("corrupt"),"too-large":s("too large"),timeout:s("timed out"),memory:s("out of memory"),crash:s("crashed")},i=Object.entries(t.failures??{}).filter(([,f])=>f>0),n=i.reduce((f,[,y])=>f+y,0),d=i.some(([f])=>["timeout","memory","crash"].includes(f)),k=i.map(([f,y])=>`${e[f]??f} ${c(y)}`).join(" · "),r=this.#s.find(f=>f.type==="files.thumbnail")?.counts??{},a=(r.queued??0)+(r.retry??0)+(r.running??0);return l`<div class="tile">
      <div class="label">${s("Thumbnail failures (24 h)")}</div>
      <div class="value ${d?"warn":""}">${c(n)}${k?l` · ${k}`:u}</div>
      ${a?l`<div class="label">${s("Waiting to regenerate: @{n}",{n:c(a)})}</div>`:u}
    </div>`}render(){const t=w.personal().user,e=this.#O(),i=this.query?.get("panelJob")??null,n=this.query?.get("panelWorker")??null,d=this.query?.get("panelTasks")??null,k=this.query?.get("panelTask")??null,r=this.#m;return l`
      <effwerk-page open fit width="900" icon="/icons/home_storage_gear.svg" heading=${s("Management panel – @{name}",{name:t.name||t.email})}>
        <panel-bar .sections=${this.sections} current="status"></panel-bar>
        ${r?l`
              <h3>${s("Runtime status")}</h3>
              <div class="grid">
                <div class="tile"><div class="label">${s("Uptime")}</div><div class="value">${U(r.uptimeMs)}</div></div>
                <div class="tile"><div class="label">${s("Version")}</div><div class="value">${r.version}</div></div>
                <div class="tile"><div class="label">${s("Write queue")}</div><div class="value">${s("@{pending} queued · @{done} processed",{pending:c(r.queue.pending),done:c(r.queue.done)})}</div></div>
                <div class="tile"><div class="label">${s("Business database size")}</div><div class="value">${j(r.db.main)}</div></div>
                <div class="tile"><div class="label">${s("Account database size")}</div><div class="value">${j(r.db.accounts)}</div></div>
                <div class="tile">
                  <div class="label">${s("Sign-in rate limit table")}</div>
                  <div class="value ${r.loginLimit.keys>=r.loginLimit.capacity?"warn":""}">
                    ${c(r.loginLimit.keys)} / ${c(r.loginLimit.capacity)}${r.loginLimit.rejected?l`${s(" (@{n} rejected in total)",{n:c(r.loginLimit.rejected)})}`:u}
                  </div>
                </div>
                <div class="tile">
                  <div class="label">${s("Push connections")}</div>
                  <div class="value">${s("@{connections} connections · @{users} accounts",{connections:c(r.events.connections),users:c(r.events.users)})}</div>
                </div>
                <div class="tile">
                  <div class="label">${s("Logs")}</div>
                  <div class="value ${r.lowSpace?"warn":""}">${r.lowSpace?s("Saving space (disk low)"):s("Normal")}</div>
                </div>
                <div class="tile">
                  <div class="label">${s("Stuck handlers")}</div>
                  <div class="value ${r.stuck.length?"warn":""}">${c(r.stuck.length)}</div>
                </div>
                ${this.#I(r.thumbnails)}
              </div>
              ${r.modules.some(a=>!a.ok)?l`<div class="tile warn">${s("Modules that failed to load: @{list}",{list:new Intl.ListFormat(x(),{style:"narrow",type:"unit"}).format(r.modules.filter(a=>!a.ok).map(a=>a.key))})}</div>`:u}
            `:u}
        <!-- 多表工具条：三张表共用的控件（现在只有「以卡片显示 / 以列表显示」，一起切换），排在第一张表的标题之前 -->
        <div class="table-bar" role="toolbar" aria-label=${s("Scheduled jobs, background workers and background tasks")}>${this.#n.button({slot:""})}</div>
        <h3>${s("Scheduled jobs")}</h3>
        <!-- 一条数据都没有（取回 0 条、没带任何筛选）时卡片给 blank（RULES §4 版式第 1 条）；任务清单在前端筛，看的是全部任务 -->
        <!-- 还没取回来时也按 blank 画（带着条件的除外），取回来有任务再画全套，免得先画全套再收起、闪一下 -->
        <effwerk-table-card ?blank=${!(this.#i&&this.#l.length)&&!this.#t.name.trim()&&!this.#t.result} ?loading=${!this.#i}>
          <effwerk-filter
            slot="head"
            no-panel
            count=${e.length}
            searchable
            search=${this.#t.name}
            .groups=${this.#V()}
            @effwerk-search=${a=>{a.stopPropagation(),this.#t={...this.#t,name:a.detail.value}}}
            @effwerk-change=${a=>{a.stopPropagation(),this.#t={...this.#t,[a.detail.key]:a.detail.value}}}
          ></effwerk-filter>
          <effwerk-table
            variant="card"
            data-view=${this.#n.name}
            stack=${this.#n.stack}
            aria-label=${s("Scheduled jobs")}
            empty-text=${this.#i?this.#t.name.trim()||this.#t.result?s("No scheduled jobs match the conditions"):s("No scheduled jobs are registered"):s("Loading…")}
            ?clear-filters=${this.#i&&!!(this.#t.name.trim()||this.#t.result)}
            ?busy=${!this.#i}
            failed=${this.#h?e.length?s("Loading failed, the rows below are from the previous load."):s("Loading failed."):u}
            page-size=${L}
            .pageSizes=${T}
            .columns=${F()}
            .rows=${e}
            .cell=${this.#J}
            .rowActions=${a=>this.#M(a)}
            @effwerk-clear-filters=${a=>{a.stopPropagation(),this.#t={name:"",result:""}}}
            @effwerk-retry=${a=>{a.stopPropagation(),this.#o()}}
          ></effwerk-table>
        </effwerk-table-card>
        ${this.#B()} ${this.#F()}
      </effwerk-page>
      ${d?l`<panel-task-list
            .type=${d}
            .query=${this.query}
            .overview=${this.#s}
          ></panel-task-list>`:u}
      ${k?l`<panel-task-detail
            .id=${k}
            level=${d?2:1}
            .overview=${this.#s}
          ></panel-task-detail>`:u}
      ${i?l`<panel-job-detail
            .name=${i}
            @panel-job-ran=${a=>{a.stopPropagation(),this.#o()}}
          ></panel-job-detail>`:u}
      <!-- 常驻任务详情：数据就是这里手上的那一项；取回来了却没有这一项（任务名不对、已经不登记了）就不画 -->
      ${n&&(!this.#i||this.#a.some(a=>a.name===n))?l`<panel-worker-detail
            .name=${n}
            .worker=${this.#a.find(a=>a.name===n)??null}
            @panel-worker-restarted=${a=>{a.stopPropagation(),this.#o()}}
          ></panel-worker-detail>`:u}
    `}}const p=Object.freeze({ok:"ok",failing:"failing",never:"never"});function E(o){return o.lastSuccess?p.ok:o.lastError?p.failing:o.attempts>0?null:p.never}function U(o){const t=Math.floor(o/1e3),e=Math.floor(t/86400),i=Math.floor(t%86400/3600),n=Math.floor(t%3600/60);return e>0?s("@{days} d @{hours} h",{days:e,hours:i}):i>0?s("@{hours} h @{minutes} min",{hours:i,minutes:n}):s("@{minutes} min",{minutes:n})}function j(o){if(o==null)return s("Unknown");const t=o>=1024*1024;return new Intl.NumberFormat(x(),{style:"unit",unit:t?"megabyte":"kilobyte",minimumFractionDigits:1,maximumFractionDigits:1}).format(o/(t?1024*1024:1024))}customElements.get("panel-status")||customElements.define("panel-status",I);export{I as PanelStatus};
