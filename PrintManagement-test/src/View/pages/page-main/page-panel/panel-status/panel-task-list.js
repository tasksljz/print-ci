/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as S,html as p,css as q,nothing as T}from"../../../../lit.js";import{tokens as P}from"../../../../components/theme.js";import{stateChanged as o}from"../../../../utils/state.js";import{Lifetime as A}from"../../../../utils/lifetime.js";import*as g from"../../../../service/api.js";import*as h from"../../../../service/router.js";import*as y from"../../../../service/events.js";import*as C from"../../../../service/toast.js";import*as f from"./statusapi.js";import{TASK_STATES as m,stateLabel as w,stateColor as E,stateText as x,typeText as d,typeRow as b,time as L}from"./tasktext.js";import{jobTitle as $}from"./jobtext.js";import{StaleWatch as z}from"../../../../service/stalewatch.js";import{TableView as R}from"../../../../service/tableview.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-table-card.js";import{EffwerkTable as B}from"../../../../components/effwerk-table.js";import"../../../../components/effwerk-filter.js";import"../../../../components/effwerk-selection-panel.js";import"../../../../components/effwerk-icon-button.js";import{T as i,locale as O,subscribe as Q,unsubscribe as K}from"../../../../utils/i18n.js";const k=20,v=[20,50,100],r="",M=c=>[{key:"type",label:i("Background task"),width:"200px",stack:"title",subText:t=>d(t.type,c).module},{key:"key",label:i("Key"),width:"1fr",min:"140px"},{key:"state",label:i("Status"),width:"1fr",min:"240px",stack:"wide"},{key:"attempts",label:i("Attempts"),width:"100px",align:"center"},{key:"createdAt",label:i("Created"),width:"180px"}],N=c=>[{key:"type",label:i("Background task"),width:"1fr",subText:t=>d(t.type,c).module},{key:"key",label:i("Key"),width:"1fr"},{key:"state",label:i("Status"),width:"160px"}];class _ extends S{static properties={type:{attribute:!1},query:{attribute:!1},overview:{attribute:!1}};static styles=[P,q`
      :host {
        display: contents;
      }

      .failed {
        color: var(--effwerk-red);
      }
    `];#u={list:[],total:0,page:1,pageSize:k,loaded:!1,filtered:!1,failed:!1};get#t(){return this.#u}set#t(t){const e=this.#u;this.#u=t,o(this,"#data",e,t)}#k=!1;get#c(){return this.#k}set#c(t){const e=this.#k;this.#k=t,o(this,"#loading",e,t)}#g={};get#i(){return this.#g}set#i(t){const e=this.#g;this.#g=t,o(this,"#counts",e,t)}#y=null;get#a(){return this.#y}set#a(t){const e=this.#y;this.#y=t,o(this,"#counting",e,t)}#m=new Map;get#e(){return this.#m}set#e(t){const e=this.#m;this.#m=t,o(this,"#selection",e,t)}#w=!1;get#p(){return this.#w}set#p(t){const e=this.#w;this.#w=t,o(this,"#selecting",e,t)}#b=!1;get#l(){return this.#b}set#l(t){const e=this.#b;this.#b=t,o(this,"#selectionOpen",e,t)}#$=!1;get#o(){return this.#$}set#o(t){const e=this.#$;this.#$=t,o(this,"#acting",e,t)}#f=0;#r=0;#A=0;#C={};#d=new A;#v=[];#S=new R(this,"status.tasks");#n=new z(this,{load:t=>f.taskList(this.#E(),{signal:t}),signature:t=>JSON.stringify([t?.total??null,(t?.list??[]).map(e=>`${e.id}:${e.state}:${e.attempts}:${e.runAfter}`)]),reload:()=>this.#h(this.#t.page),apply:t=>this.#e.size?!1:this.#x(t,this.#q())});constructor(){super(),this.type="*",this.query=new URLSearchParams,this.overview=[],this.addEventListener("effwerk-close",t=>{t.stopPropagation(),h.closeTo(h.withQuery(null,{panelTasks:null,panelTaskState:null,panelTaskQ:null}))})}connectedCallback(){super.connectedCallback(),this.#d.start(),Q(this),this.#v=[y.on("status.tasks",()=>this.#n.check()),y.on("sys.reconnected",()=>this.#n.check())]}disconnectedCallback(){super.disconnectedCallback(),this.#d.stop(),K(this);for(const t of this.#v)t();this.#v=[]}#s(){return{type:this.type&&this.type!=="*"?this.type:r,state:m.includes(this.query?.get("panelTaskState"))?this.query.get("panelTaskState"):r,q:this.query?.get("panelTaskQ")??""}}#R(){const t=this.#s();return!!(t.state||t.q)}#q(){const t=this.#s();return!!(t.type||t.state||t.q)}#E(t=this.#t.page,e=this.#t.pageSize){const a=this.#s();return{type:a.type||null,state:a.state||null,q:a.q||null,page:t,pageSize:e}}#T=null;willUpdate(t){if(!t.has("type")&&!t.has("query"))return;const e=this.#s(),a=JSON.stringify(e);if(a===this.#T)return;const l=this.#T===null;this.#T=a,l&&(this.#t={...this.#t,pageSize:B.rememberedPageSize(v)??k}),this.#e.size&&(this.#e=new Map),this.#h(1)}#x(t,e){return this.#t={...t,loaded:!0,filtered:e,failed:!1},this.#i={},++this.#r,this.#a=null,!0}async#h(t=1,e=this.#t.pageSize){const a=++this.#f,l=this.#n.begin(),n=this.#q();this.#c=!0;try{const s=await f.taskList(this.#E(t,e),{signal:this.#d.signal});if(a!==this.#f)return;this.#x(s,n),this.#n.end(l,s)}catch(s){if(this.#n.end(l),a!==this.#f||s?.name==="AbortError")return;this.#t={...this.#t,loaded:!0,filtered:this.#t.loaded?this.#t.filtered:n,failed:!0}}finally{a===this.#f&&(this.#c=!1)}}async#B(t){if(this.#i[t])return;const e=this.#r,a=++this.#A;this.#C[t]=a;const l=this.#s();this.#a=t;try{const n=await f.taskCounts(t,{type:l.type||null,state:l.state||null,q:l.q||null},{signal:this.#d.signal});e===this.#r&&(this.#i={...this.#i,[t]:n})}catch(n){e===this.#r&&a===this.#C[t]&&n?.name!=="AbortError"&&g.reportError(n)}finally{e===this.#r&&a===this.#A&&(this.#a=null)}}#P(t){const e={...this.#s(),...t};h.replace(h.withQuery(null,{panelTasks:e.type||"*",panelTaskState:e.state||null,panelTaskQ:e.q||null}))}#O(){const t=this.#s(),e=(n,s)=>{const u=this.#i[n];return u?{count:s===r?u.all:u.values[s]??0}:{}},a=new Intl.Collator(O()),l=(this.overview??[]).map(n=>({value:n.type,label:$(b(n.type,this.overview)),keywords:d(n.type,this.overview).moduleSublabel??void 0})).sort((n,s)=>a.compare(n.label,s.label));return[{key:"state",label:i("Status"),value:t.state,counting:this.#a==="state",options:[{value:r,label:i("All statuses"),...e("state",r)},...m.map(n=>({value:n,label:w(n),color:E(n),...e("state",n)}))]},{key:"type",label:i("Background task"),value:t.type,counting:this.#a==="type",options:[{value:r,label:i("All tasks"),...e("type",r)},...l.map(n=>({...n,...e("type",n.value)}))]}]}#L=(t,e)=>{if(t.key==="type")return d(e.type,this.overview).label;if(t.key==="key")return e.key??"";if(t.key==="state"){const a=x(e);return e.state==="failed"?p`<span class="failed">${a}</span>`:a}return t.key==="attempts"?String(e.attempts):t.key==="createdAt"?L(e.createdAt):""};#Q=(t,e)=>t.key==="state"?w(e.state):this.#L(t,e);get#z(){return(this.overview??[]).some(t=>t.canManage)?[{key:"run-now",label:i("Run now"),submit:i("Run now")},{key:"retry",label:i("Run again"),submit:i("Run again")},{key:"cancel",label:i("Cancel tasks"),submit:i("Cancel tasks")}]:[]}async#K(t,e){if(!this.#o){this.#o=!0;try{const a=e.map(n=>n.id),{changed:l}=await f.taskAction(t,a);this.#l=!1,this.#e=new Map,this.#p=!1,C.info(l<a.length?i("@{n} of @{total} tasks processed; the others do not allow this operation in their current status",{n:l,total:a.length}):i("@{n} task processed",{n:l,plural:"@{n} tasks processed"})),this.#h(this.#t.page)}catch(a){g.reportError(a)}finally{this.#o=!1}}}#M(t){return p`<effwerk-icon-button icon="/icons/more_horiz.svg" label=${i("View details")} @click=${()=>h.go(h.withQuery(null,{panelTask:String(t.id)}))}></effwerk-icon-button>`}render(){const t=this.#t,e=this.#s(),a=e.type?i("Background tasks · @{name}",{name:$(b(e.type,this.overview))}):i("Background tasks"),l=t.loaded?t.total===0&&!t.filtered:!this.#q(),n=this.#z.length>0;return p`
      <effwerk-page open level="1" width="900" icon="/icons/article.svg" heading=${a}>
        <!-- 一条数据都没有（取回 0 条、没带任何筛选）时给 blank；还没取回来时也按 blank 画（带着条件的除外），RULES §4 版式第 1 条 -->
        <effwerk-table-card
          ?selectable=${n}
          ?blank=${l}
          ?loading=${!t.loaded}
          ?selecting=${this.#p}
          .selection=${this.#e}
          @effwerk-selection-mode=${s=>{s.stopPropagation(),this.#p=s.detail.selecting}}
          @effwerk-selection-change=${s=>{s.stopPropagation(),this.#e=s.detail.selection}}
          @effwerk-selection-open=${s=>{s.stopPropagation(),this.#l=!0}}
        >
          ${this.#n.button()}
          <effwerk-filter
            slot="head"
            no-panel
            count=${t.total}
            searchable
            search=${e.q}
            .groups=${this.#O()}
            @effwerk-search=${s=>{s.stopPropagation(),this.#P({q:s.detail.value.trim()})}}
            @effwerk-change=${s=>{s.stopPropagation(),this.#P({[s.detail.key]:s.detail.value})}}
            @effwerk-group-open=${s=>{s.stopPropagation(),this.#B(s.detail.key)}}
          ></effwerk-filter>
          ${this.#S.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#S.name}
            stack=${this.#S.stack}
            aria-label=${i("Background tasks")}
            row-key="id"
            empty-text=${t.loaded?t.filtered?i("No tasks match the conditions"):i("No background tasks yet"):i("Loading…")}
            ?clear-filters=${t.loaded&&t.filtered&&this.#R()}
            ?busy=${this.#c}
            failed=${t.failed?t.list.length?i("Loading failed, the rows below are from the previous load."):i("Loading failed."):""}
            page-size=${t.pageSize??k}
            .pageSizes=${v}
            .page=${t.page}
            .total=${t.total}
            .columns=${M(this.overview)}
            .rows=${t.list}
            .cell=${this.#L}
            .rowActions=${s=>this.#M(s)}
            @effwerk-page-change=${s=>{s.stopPropagation(),this.#h(s.detail.page,s.detail.pageSize)}}
            @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#P({...this.#s(),state:r,q:""})}}
            @effwerk-retry=${s=>{s.stopPropagation(),this.#h(t.page??1)}}
          ></effwerk-table>
        </effwerk-table-card>
      </effwerk-page>
      ${this.#l?p`<effwerk-selection-panel
            open
            level="2"
            ?busy=${this.#o}
            .selection=${this.#e}
            .columns=${N(this.overview)}
            .cell=${this.#Q}
            .actions=${this.#z}
            @effwerk-selection-change=${s=>{s.stopPropagation(),this.#e=s.detail.selection}}
            @effwerk-selection-action=${s=>{s.stopPropagation(),this.#K(s.detail.action,s.detail.rows??[...this.#e.values()])}}
            @effwerk-close=${s=>{s.stopPropagation(),this.#l=!1}}
          ></effwerk-selection-panel>`:T}
    `}}customElements.get("panel-task-list")||customElements.define("panel-task-list",_);export{_ as PanelTaskList};
