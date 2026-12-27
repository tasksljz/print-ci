/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as T,html as c,css as A,nothing as p,staticHtml as P,unsafeStatic as q}from"../../../lit.js";import{tokens as C}from"../../../components/theme.js";import{stateChanged as d}from"../../../utils/state.js";import{Lifetime as N}from"../../../utils/lifetime.js";import{latest as Q}from"../../../utils/latest.js";import{formatTimestamp as S}from"../../../utils/format.js";import*as w from"../../../service/api.js";import*as x from"../../../service/events.js";import*as k from"../../../service/session.js";import*as f from"../../../service/router.js";import*as R from"../../../service/loader.js";import{StaleWatch as U}from"../../../service/stalewatch.js";import{TableView as j}from"../../../service/tableview.js";import*as g from"./panel-logs/logsapi.js";import{levelCell as z,levelText as F,sourceText as M,summary as D}from"./panel-logs/logsformat.js";import"./panel-logs/panel-logs-detail.js";import{panelBarPage as I}from"./panel-bar.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-filter-panel.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-date-range.js";import"../../../components/effwerk-button.js";import"../../../components/effwerk-icon-button.js";import{T as r,locale as L,subscribe as Y,unsubscribe as _}from"../../../utils/i18n.js";const l="*",$=/^\d{4}-\d{2}-\d{2}$/,J=()=>[{key:"at",label:r("Time"),width:"200px",type:"datetime"},{key:"level",label:r("Level"),width:"90px",stack:"tag"},{key:"tag",label:r("Source"),width:"130px"},{key:"text",label:r("Content"),width:"1fr",min:"240px",stack:"title"}],b=Object.freeze({stream:l,level:l,tag:l,q:"",user:"",userName:"",req:"",around:"",from:"",to:""}),E=Object.freeze(Object.fromEntries(Object.keys(b).map(u=>[u,`panelLogs${u[0].toUpperCase()}${u.slice(1)}`])));function O(u){const e={...b};for(const[t,s]of Object.entries(E)){const a=u?.get(s);a&&(e[t]=a)}return $.test(e.from)||(e.from=""),$.test(e.to)||(e.to=""),e}function v(u){return Object.fromEntries(Object.entries(E).map(([e,t])=>[t,u[e]&&u[e]!==b[e]?u[e]:null]))}class B extends T{static properties={query:{attribute:!1},sections:{attribute:!1}};static styles=[C,I,A`
      :host {
        display: contents;
      }

      /* 筛选面板里的下拉是字段：和输入框一样 42 高、铺满（RULES §4 版式第 9 条） */
      effwerk-select {
        display: block;
        --effwerk-select-height: 42px;
        --effwerk-select-width: 100%;
      }

      /* 竖排 flex（effwerk-page 的 .content）里单独摆的按钮不拉满一行（RULES §4 版式第 7 条） */
      .more {
        align-self: flex-start;
      }

      .hint {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
      }
    `];#b={list:[],cursor:null,more:!1,scannedTo:null,users:{},loaded:!1,filtered:!1};get#t(){return this.#b}set#t(e){const t=this.#b;this.#b=e,d(this,"#data",t,e)}#y=b;get#e(){return this.#y}set#e(e){const t=this.#y;this.#y=e,d(this,"#filter",t,e)}#k=!1;get#h(){return this.#k}set#h(e){const t=this.#k;this.#k=e,d(this,"#filterOpen",t,e)}#w=new Map;get#r(){return this.#w}set#r(e){const t=this.#w;this.#w=e,d(this,"#sources",t,e)}#$=null;get#c(){return this.#$}set#c(e){const t=this.#$;this.#$=e,d(this,"#accounts",t,e)}#v=!1;get#a(){return this.#v}set#a(e){const t=this.#v;this.#v=e,d(this,"#failed",t,e)}#q=!1;get#l(){return this.#q}set#l(e){const t=this.#q;this.#q=e,d(this,"#exporting",t,e)}#S={busy:!1,failed:!1};get#s(){return this.#S}set#s(e){const t=this.#S;this.#S=e,d(this,"#more",t,e)}#n=new N;#x=null;get#i(){return this.#x}set#i(e){const t=this.#x;this.#x=e,d(this,"#sub",t,e)}#d=null;#T(){return(this.sections??[]).filter(e=>e.parent==="logs")}#N(e){f.go(f.withQuery(null,{panelSub:e,panelLog:null}))}#Q(){const e=this.query?.get("panelSub")??null,t=e?this.#T().find(s=>s.key===e):null;if(e&&!t){f.replace(f.withQuery(null,{panelSub:null}));return}t?this.#d!==t.key&&this.#R(t):(this.#d=null,this.#i=null)}async#R(e){this.#d=e.key;try{await R.load(e.entry)}catch(t){this.#d===e.key&&w.reportError(t);return}this.#d===e.key&&(this.#i=e)}#A=Q(()=>this.#n.signal);#L=new j(this,"logs");#E=[];#f=new U(this,{load:e=>g.list(this.#p(),{signal:e}),signature:e=>(e?.list??[]).find(t=>!(t.tag==="logs"&&(t.event==="log-query"||t.event==="log-export"||t.event==="request")))?.id??"",reload:()=>this.#u()});constructor(){super(),this.query=new URLSearchParams,this.sections=[]}#o=null;#m=null;willUpdate(e){if((e.has("query")||e.has("sections"))&&this.#Q(),e.has("query")&&this.#m&&!this.query?.get("panelLog")){const s=this.#m;this.#m=null,this.#o=JSON.stringify(s),f.replace(f.withQuery(null,s));return}const t=JSON.stringify(v(O(this.query)));(this.#o===null||e.has("query")&&t!==this.#o)&&(this.#o=t,this.#e=O(this.query),this.#u())}connectedCallback(){super.connectedCallback(),this.#n.start(),Y(this),this.#E=[x.on("logs.changed",()=>this.#f.check()),x.on("sys.reconnected",()=>this.#f.check())],this.#U(),this.#o=null,this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback();for(const e of this.#E)e();this.#E=[],this.#n.stop(),_(this)}async#U(){try{const e=await g.sources({signal:this.#n.signal});this.#r=new Map(e.sources.map(t=>[t.tag,t.label]))}catch(e){e?.name!=="AbortError"&&(this.#r=new Map)}}async#j(){if(!this.#c)try{const e=await g.accounts({signal:this.#n.signal});this.#c=(e.list??e).map(t=>({id:t.id,name:t.name||t.email}))}catch(e){e?.name!=="AbortError"&&w.reportError(e)}}#p(){const e=this.#e,t={};e.stream!==l&&(t.stream=e.stream),e.level!==l&&(t.level=e.level),e.tag!==l&&(t.tag=e.tag);for(const s of["q","user","req","around","from","to"])e[s]&&(t[s]=e[s]);return t}#g(){return Object.keys(this.#p()).length>0}async#u(){const e=this.#f.begin(),t=this.#A.next();this.#s={busy:!1,failed:!1};try{const s=await g.list(this.#p(),{signal:t.signal});if(!t.current)return;this.#t={...s,loaded:!0,filtered:this.#g()},this.#a=!1,this.#f.end(e,s),this.#F()}catch(s){if(!t.current||s?.name==="AbortError")return;this.#a=!0,this.#t.loaded||(this.#t={...this.#t,loaded:!0,filtered:this.#g()})}finally{this.#f.end(e)}}async#z(){if(!this.#l){this.#l=!0;try{await g.exportFile(this.#p(),{signal:this.#n.signal})}catch(e){e?.name!=="AbortError"&&w.reportError(e)}finally{this.#l=!1}}}async#P(){const e=this.#t;if(this.#s.busy||!e.cursor)return;const t=this.#A.next();this.#s={busy:!0,failed:!1};try{const s=await g.list({...this.#p(),cursor:e.cursor},{signal:t.signal});if(!t.current)return;this.#t={...e,list:[...e.list,...s.list],cursor:s.cursor,more:s.more,scannedTo:s.scannedTo,users:{...e.users,...s.users}},this.#s={busy:!1,failed:!1}}catch(s){if(!t.current||s?.name==="AbortError")return;this.#s={busy:!1,failed:!0}}}#F(){const e=v(this.#e),t=JSON.stringify(e);t!==this.#o&&(this.#o=t,f.replace(f.withQuery(null,e)))}#O(e){this.#e={...this.#e,...e},this.#u()}#M(e){e.stopPropagation();const{key:t,value:s}=e.detail;["stream","level","tag"].includes(t)&&this.#O({[t]:s})}#D(e){e.stopPropagation();const{user:t="",userName:s="",around:a="",req:o=""}=e.detail;this.#e={...b,user:t,userName:s,around:a,req:o},this.#m=v(this.#e),f.closeTo(f.withQuery(null,{panelLog:null,...this.#m})),this.#u()}#I(){const e=this.#e,t={};e.from&&e.to&&(t.period={from:e.from,to:e.to}),e.user&&(t.user=e.user),e.req&&(t.req="one"),e.around&&(t.around="one");const s={};for(const a of["stream","level","tag"])e[a]!==l&&(s[a]=e[a]);return{panel:t,quick:s}}#C(e){return e?this.#t.users?.[e]??this.#c?.find(t=>t.id===e)?.name??(e===this.#e.user?this.#e.userName:"")??"":""}#Y(e){if(!this.#h)return p;const t=this.#e,s=new Intl.Collator(L()),a=[...this.#c??[]].sort((o,n)=>s.compare(o.name,n.name));return t.user&&!a.some(o=>o.id===t.user)&&a.unshift({id:t.user,name:this.#C(t.user)||r("Unknown user")}),c`<effwerk-filter-panel
      open
      level="1"
      heading=${r("System log · Filter")}
      .conditions=${this.#I()}
      .groups=${e}
      @effwerk-filter-apply=${o=>{o.stopPropagation();const{panel:n={},quick:m={}}=o.detail.conditions;this.#h=!1;const y=h=>$.test(String(h??""))?String(h):"",i=typeof n.user=="string"?n.user:"";this.#e={stream:m.stream??l,level:m.level??l,tag:m.tag??l,q:t.q,user:i,userName:i?this.#C(i):"",req:n.req==="one"?t.req:"",around:n.around==="one"?t.around:"",from:n.around==="one"?"":y(n.period?.from),to:n.around==="one"?"":y(n.period?.to)},this.#u()}}
      @effwerk-close=${o=>{o.stopPropagation(),this.#h=!1}}
    >
      ${t.req?c`<effwerk-select name="req" label=${r("Request")} .options=${[{value:"",label:r("All requests")},{value:"one",label:r("Request @{req}",{req:t.req})}]}></effwerk-select>`:p}
      ${t.around?c`<effwerk-select
            name="around"
            label=${r("Time")}
            .options=${[{value:"",label:r("Any time")},{value:"one",label:r("10 minutes before and after @{time}",{time:S(new Date(t.around))})}]}
          ></effwerk-select>`:c`<effwerk-date-range name="period" label=${r("Date range")} help=${r("Both days are included; dates are in the business time zone")} today=${k.today()} max=${k.today()}></effwerk-date-range>`}
      <effwerk-select
        name="user"
        label=${r("User")}
        .options=${[{value:"",label:r("All users")},...a.map(o=>({value:o.id,label:o.name}))]}
      ></effwerk-select>
    </effwerk-filter-panel>`}#_=(e,t)=>e.key==="level"?z(t.level):e.key==="tag"?M(this.#r,t.tag):e.key==="text"?D(t):t[e.key];render(){const e=k.personal().user,t=this.#t,s=this.#e,a=new Intl.Collator(L()),o=[...this.#r].map(([i,h])=>({value:i,label:h})).sort((i,h)=>a.compare(i.label,h.label));s.tag!==l&&!this.#r.has(s.tag)&&o.push({value:s.tag,label:s.tag});const n=[{key:"stream",label:r("Category"),value:s.stream,options:[{value:l,label:r("All log categories")},{value:"system",label:r("System")},{value:"operations",label:r("Requests and modules")}]},{key:"level",label:r("Level"),value:s.level,options:[{value:l,label:r("All levels")},{value:"error",label:F("error")},{value:"warn",label:r("Warning and above")},{value:"info",label:r("Information and above")}]},{key:"tag",label:r("Source"),value:s.tag,options:[{value:l,label:r("All sources")},...o]}],m=this.query?.get("panelLog")||null,y=`${t.list.length}${t.cursor?"+":""}`;return c`
      <effwerk-page open fit width="760" icon="/icons/home_storage_gear.svg" heading=${r("Management panel – @{name}",{name:e.name||e.email})}>
        <panel-bar .sections=${this.sections} current="logs"></panel-bar>
        <effwerk-table-card flat ?blank=${t.loaded?t.list.length===0&&!t.filtered&&!this.#a:!this.#g()} ?loading=${!t.loaded}>
          <effwerk-filter
            slot="head"
            count=${y}
            ?active=${!!(s.user||s.req||s.around||s.from||s.to)}
            .groups=${n}
            searchable
            search=${s.q}
            @effwerk-search=${i=>{i.stopPropagation();const h=String(i.detail.value??"").trim();h!==this.#e.q&&this.#O({q:h})}}
            @click=${()=>{this.#h=!0,this.#j()}}
            @effwerk-change=${this.#M}
          ></effwerk-filter>
          ${this.#f.button()}
          <effwerk-icon-button
            slot="head"
            icon="/icons/download.svg"
            tone="quiet"
            size="38"
            ?disabled=${this.#l}
            label=${this.#l?r("Exporting…"):r("Export the logs matching the current filter (for analysis by the framework developers)")}
            @click=${()=>{this.#z()}}
          ></effwerk-icon-button>
          ${this.#T().map(i=>c`<effwerk-icon-button slot="head" icon="/icons/settings.svg" tone="quiet" size="38" label=${k.labelOf(i)} @click=${()=>this.#N(i.key)}></effwerk-icon-button>`)}
          ${this.#L.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#L.name}
            stack=${this.#L.stack}
            openable
            page-size="0"
            aria-label=${r("System log")}
            empty-text=${t.loaded?t.filtered?r("No matching log entries"):r("No log entries"):r("Loading…")}
            failed=${this.#a?t.list.length?r("Loading failed, the rows below are from the previous load."):r("Loading failed."):this.#s.failed?r("Loading failed."):""}
            ?clear-filters=${t.loaded&&t.filtered&&this.#g()}
            ?busy=${!t.loaded}
            .columns=${J()}
            .rows=${t.list}
            .cell=${this.#_}
            @effwerk-clear-filters=${i=>{i.stopPropagation(),this.#O({...b})}}
            @effwerk-retry=${i=>{i.stopPropagation(),this.#a?this.#u():this.#P()}}
            @effwerk-pick=${i=>{i.stopPropagation(),f.go(f.withQuery(null,{panelLog:i.detail.row.id}))}}
          ></effwerk-table>
        </effwerk-table-card>
        ${t.cursor&&t.more&&t.scannedTo?c`<p class="hint" role="note">${r("Searched back to @{time}. Load earlier entries to continue.",{time:S(new Date(t.scannedTo))})}</p>`:p}
        ${t.cursor?c`<effwerk-button class="more" ?disabled=${this.#s.busy} @click=${()=>{this.#P()}}>${this.#s.busy?r("Loading…"):r("Load earlier entries")}</effwerk-button>`:p}
      </effwerk-page>
      ${this.#Y(n)}
      ${this.#i&&this.#i.key===this.query?.get("panelSub")?P`<${q(this.#i.tag)} .query=${this.query}></${q(this.#i.tag)}>`:p}
      ${m?c`<panel-logs-detail .logId=${m} .sources=${this.#r} @panel-logs-filter=${this.#D}></panel-logs-detail>`:p}
    `}}customElements.get("panel-logs")||customElements.define("panel-logs",B);export{B as PanelLogs};
