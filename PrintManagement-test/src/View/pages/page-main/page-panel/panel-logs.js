/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as T,html as c,css as A,nothing as p,staticHtml as P,unsafeStatic as q}from"../../../lit.js";import{tokens as C}from"../../../components/theme.js";import{stateChanged as d}from"../../../utils/state.js";import{Lifetime as N}from"../../../utils/lifetime.js";import{latest as Q}from"../../../utils/latest.js";import{formatTimestamp as S}from"../../../utils/format.js";import*as w from"../../../service/api.js";import*as x from"../../../service/events.js";import*as k from"../../../service/session.js";import*as f from"../../../service/router.js";import*as R from"../../../service/loader.js";import{StaleWatch as U}from"../../../service/stalewatch.js";import{TableView as j}from"../../../service/tableview.js";import*as g from"./panel-logs/logsapi.js";import{levelCell as z,levelText as F,sourceText as M,summary as D}from"./panel-logs/logsformat.js";import"./panel-logs/panel-logs-detail.js";import{panelBarPage as I}from"./panel-bar.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-filter-panel.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-date-range.js";import"../../../components/effwerk-button.js";import"../../../components/effwerk-icon-button.js";import{T as r,locale as L,subscribe as J,unsubscribe as Y}from"../../../utils/i18n.js";const l="*",$=/^\d{4}-\d{2}-\d{2}$/,_=()=>[{key:"at",label:r("Time"),width:"200px",type:"datetime"},{key:"level",label:r("Level"),width:"120px",stack:"tag"},{key:"tag",label:r("Source"),width:"180px"},{key:"text",label:r("Content"),width:"1fr",min:"240px",stack:"title"}],b=Object.freeze({stream:l,level:l,tag:l,q:"",user:"",userName:"",req:"",around:"",from:"",to:""}),E=Object.freeze(Object.fromEntries(Object.keys(b).map(u=>[u,`panelLogs${u[0].toUpperCase()}${u.slice(1)}`])));function O(u){const e={...b};for(const[t,s]of Object.entries(E)){const o=u?.get(s);o&&(e[t]=o)}return $.test(e.from)||(e.from=""),$.test(e.to)||(e.to=""),e}function v(u){return Object.fromEntries(Object.entries(E).map(([e,t])=>[t,u[e]&&u[e]!==b[e]?u[e]:null]))}class B extends T{static properties={query:{attribute:!1},sections:{attribute:!1}};static styles=[C,I,A`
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
    `];#b={list:[],cursor:null,more:!1,scannedTo:null,users:{},loaded:!1,filtered:!1};get#t(){return this.#b}set#t(e){const t=this.#b;this.#b=e,d(this,"#data",t,e)}#y=b;get#e(){return this.#y}set#e(e){const t=this.#y;this.#y=e,d(this,"#filter",t,e)}#k=!1;get#c(){return this.#k}set#c(e){const t=this.#k;this.#k=e,d(this,"#filterOpen",t,e)}#w=new Map;get#r(){return this.#w}set#r(e){const t=this.#w;this.#w=e,d(this,"#sources",t,e)}#$=null;get#d(){return this.#$}set#d(e){const t=this.#$;this.#$=e,d(this,"#accounts",t,e)}#v=!1;get#i(){return this.#v}set#i(e){const t=this.#v;this.#v=e,d(this,"#failed",t,e)}#q=!1;get#n(){return this.#q}set#n(e){const t=this.#q;this.#q=e,d(this,"#exporting",t,e)}#S={busy:!1,failed:!1};get#s(){return this.#S}set#s(e){const t=this.#S;this.#S=e,d(this,"#more",t,e)}#f=new N;#x=null;get#o(){return this.#x}set#o(e){const t=this.#x;this.#x=e,d(this,"#sub",t,e)}#m=null;#A(){return(this.sections??[]).filter(e=>e.parent==="logs")}#Q(e){f.go(f.withQuery(null,{panelSub:e,panelLog:null}))}#R(){const e=this.query?.get("panelSub")??null,t=e?this.#A().find(s=>s.key===e):null;if(e&&!t){f.replace(f.withQuery(null,{panelSub:null}));return}t?this.#m!==t.key&&this.#U(t):(this.#m=null,this.#o=null)}async#U(e){this.#m=e.key;try{await R.load(e.entry)}catch(t){this.#m===e.key&&w.reportError(t);return}this.#m===e.key&&(this.#o=e)}#P=Q(()=>this.#f.signal);#L=new j(this,"logs");#E=[];#u=new U(this,{load:e=>g.list(this.#h(),{signal:e}),signature:e=>(e?.list??[]).find(t=>!(t.tag==="logs"&&(t.event==="log-query"||t.event==="log-export"||t.event==="request")))?.id??"",reload:()=>this.#l()});constructor(){super(),this.query=new URLSearchParams,this.sections=[]}#a=null;#p=null;willUpdate(e){if((e.has("query")||e.has("sections"))&&this.#R(),e.has("query")&&this.#p&&!this.query?.get("panelLog")){const s=this.#p;this.#p=null,this.#a=JSON.stringify(s),f.replace(f.withQuery(null,s));return}const t=JSON.stringify(v(O(this.query)));(this.#a===null||e.has("query")&&t!==this.#a)&&(this.#a=t,this.#e=O(this.query),this.#l())}connectedCallback(){super.connectedCallback(),this.#f.start(),J(this),this.#E=[x.on("logs.changed",()=>this.#u.check()),x.on("sys.reconnected",()=>this.#u.check())],this.#j(),this.#a=null,this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback();for(const e of this.#E)e();this.#E=[],this.#f.stop(),Y(this)}async#j(){try{const e=await g.sources({signal:this.#f.signal});this.#r=new Map(e.sources.map(t=>[t.tag,t.label]))}catch(e){e?.name!=="AbortError"&&(this.#r=new Map)}}async#z(){if(!this.#d)try{const e=await g.accounts({signal:this.#f.signal});this.#d=(e.list??e).map(t=>({id:t.id,name:t.name||t.email}))}catch(e){e?.name!=="AbortError"&&w.reportError(e)}}#h(){const e=this.#e,t={};e.stream!==l&&(t.stream=e.stream),e.level!==l&&(t.level=e.level),e.tag!==l&&(t.tag=e.tag);for(const s of["q","user","req","around","from","to"])e[s]&&(t[s]=e[s]);return t}#g(){return Object.keys(this.#h()).length>0}#O=!1;async#l(){const e=this.#u.begin(),t=this.#P.next();this.#s={busy:!1,failed:!1},this.#O=!0;const s=this.#h();try{const o=await g.list(s,{signal:t.signal});if(!t.current)return;this.#t={...o,loaded:!0,filtered:this.#g(),params:JSON.stringify(s)},this.#i=!1,this.#u.end(e,o),this.#M()}catch(o){if(!t.current||o?.name==="AbortError")return;this.#i=!0,this.#t.loaded||(this.#t={...this.#t,loaded:!0,filtered:this.#g()})}finally{t.current&&(this.#O=!1),this.#u.end(e)}}async#F(){if(!this.#n){this.#n=!0;try{await g.exportFile(this.#h(),{signal:this.#f.signal})}catch(e){e?.name!=="AbortError"&&w.reportError(e)}finally{this.#n=!1}}}async#C(){const e=this.#t;if(this.#O||this.#s.busy||!e.cursor)return;if(this.#i||e.params!==JSON.stringify(this.#h())){this.#l();return}const t=this.#P.next();this.#s={busy:!0,failed:!1};try{const s=await g.list({...this.#h(),cursor:e.cursor},{signal:t.signal});if(!t.current)return;this.#t={...e,list:[...e.list,...s.list],cursor:s.cursor,more:s.more,scannedTo:s.scannedTo,users:{...e.users,...s.users}},this.#s={busy:!1,failed:!1}}catch(s){if(!t.current||s?.name==="AbortError")return;this.#s={busy:!1,failed:!0}}}#M(){const e=v(this.#e),t=JSON.stringify(e);t!==this.#a&&(this.#a=t,f.replace(f.withQuery(null,e)))}#T(e){this.#e={...this.#e,...e},this.#l()}#D(e){e.stopPropagation();const{key:t,value:s}=e.detail;["stream","level","tag"].includes(t)&&this.#T({[t]:s})}#I(e){e.stopPropagation();const{user:t="",userName:s="",around:o="",req:a=""}=e.detail;this.#e={...b,user:t,userName:s,around:o,req:a},this.#p=v(this.#e),f.closeTo(f.withQuery(null,{panelLog:null,...this.#p})),this.#l()}#J(){const e=this.#e,t={};e.from&&e.to&&(t.period={from:e.from,to:e.to}),e.user&&(t.user=e.user),e.req&&(t.req="one"),e.around&&(t.around="one");const s={};for(const o of["stream","level","tag"])e[o]!==l&&(s[o]=e[o]);return{panel:t,quick:s}}#N(e){return e?this.#t.users?.[e]??this.#d?.find(t=>t.id===e)?.name??(e===this.#e.user?this.#e.userName:"")??"":""}#Y(e){if(!this.#c)return p;const t=this.#e,s=new Intl.Collator(L()),o=[...this.#d??[]].sort((a,n)=>s.compare(a.name,n.name));return t.user&&!o.some(a=>a.id===t.user)&&o.unshift({id:t.user,name:this.#N(t.user)||r("Unknown user")}),c`<effwerk-filter-panel
      open
      level="1"
      heading=${r("System log · Filter")}
      .conditions=${this.#J()}
      .groups=${e}
      @effwerk-filter-apply=${a=>{a.stopPropagation();const{panel:n={},quick:m={}}=a.detail.conditions;this.#c=!1;const y=h=>$.test(String(h??""))?String(h):"",i=typeof n.user=="string"?n.user:"";this.#e={stream:m.stream??l,level:m.level??l,tag:m.tag??l,q:t.q,user:i,userName:i?this.#N(i):"",req:n.req==="one"?t.req:"",around:n.around==="one"?t.around:"",from:n.around==="one"?"":y(n.period?.from),to:n.around==="one"?"":y(n.period?.to)},this.#l()}}
      @effwerk-close=${a=>{a.stopPropagation(),this.#c=!1}}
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
        .options=${[{value:"",label:r("All users")},...o.map(a=>({value:a.id,label:a.name}))]}
      ></effwerk-select>
    </effwerk-filter-panel>`}#_=(e,t)=>e.key==="level"?z(t.level):e.key==="tag"?M(this.#r,t.tag):e.key==="text"?D(t):t[e.key];render(){const e=k.personal().user,t=this.#t,s=this.#e,o=new Intl.Collator(L()),a=[...this.#r].map(([i,h])=>({value:i,label:h})).sort((i,h)=>o.compare(i.label,h.label));s.tag!==l&&!this.#r.has(s.tag)&&a.push({value:s.tag,label:s.tag});const n=[{key:"stream",label:r("Category"),value:s.stream,options:[{value:l,label:r("All log categories")},{value:"system",label:r("System")},{value:"operations",label:r("Requests and modules")}]},{key:"level",label:r("Level"),value:s.level,options:[{value:l,label:r("All levels")},{value:"error",label:F("error")},{value:"warn",label:r("Warning and above")},{value:"info",label:r("Information and above")}]},{key:"tag",label:r("Source"),value:s.tag,options:[{value:l,label:r("All sources")},...a]}],m=this.query?.get("panelLog")||null,y=`${t.list.length}${t.cursor?"+":""}`;return c`
      <effwerk-page open fit width="760" icon="/icons/home_storage_gear.svg" heading=${r("Management panel – @{name}",{name:e.name||e.email})}>
        <panel-bar .sections=${this.sections} current="logs"></panel-bar>
        <effwerk-table-card flat ?blank=${t.loaded?t.list.length===0&&!t.filtered&&!this.#i:!this.#g()} ?loading=${!t.loaded}>
          <effwerk-filter
            slot="head"
            count=${y}
            ?active=${!!(s.user||s.req||s.around||s.from||s.to)}
            .groups=${n}
            searchable
            search=${s.q}
            @effwerk-search=${i=>{i.stopPropagation();const h=String(i.detail.value??"").trim();h!==this.#e.q&&this.#T({q:h})}}
            @click=${()=>{this.#c=!0,this.#z()}}
            @effwerk-change=${this.#D}
          ></effwerk-filter>
          ${this.#u.button()}
          <effwerk-icon-button
            slot="head"
            icon="/icons/download.svg"
            tone="quiet"
            size="38"
            ?disabled=${this.#n}
            label=${this.#n?r("Exporting…"):r("Export the logs matching the current filter (for analysis by the framework developers)")}
            @click=${()=>{this.#F()}}
          ></effwerk-icon-button>
          ${this.#A().map(i=>c`<effwerk-icon-button slot="head" icon="/icons/settings.svg" tone="quiet" size="38" label=${k.labelOf(i)} @click=${()=>this.#Q(i.key)}></effwerk-icon-button>`)}
          ${this.#L.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#L.name}
            stack=${this.#L.stack}
            openable
            page-size="0"
            aria-label=${r("System log")}
            empty-text=${t.loaded?t.filtered?r("No matching log entries"):r("No log entries"):r("Loading…")}
            failed=${this.#i?t.list.length?r("Loading failed, the rows below are from the previous load."):r("Loading failed."):this.#s.failed?r("Loading failed."):""}
            ?clear-filters=${t.loaded&&t.filtered&&this.#g()}
            ?busy=${!t.loaded}
            .columns=${_()}
            .rows=${t.list}
            .cell=${this.#_}
            @effwerk-clear-filters=${i=>{i.stopPropagation(),this.#T({...b})}}
            @effwerk-retry=${i=>{i.stopPropagation(),this.#i?this.#l():this.#C()}}
            @effwerk-pick=${i=>{i.stopPropagation(),f.go(f.withQuery(null,{panelLog:i.detail.row.id}))}}
          ></effwerk-table>
        </effwerk-table-card>
        ${t.cursor&&t.more&&t.scannedTo?c`<p class="hint" role="note">${r("Searched back to @{time}. Load earlier entries to continue.",{time:S(new Date(t.scannedTo))})}</p>`:p}
        ${t.cursor?c`<effwerk-button class="more" ?disabled=${this.#s.busy} @click=${()=>{this.#C()}}>${this.#s.busy?r("Loading…"):r("Load earlier entries")}</effwerk-button>`:p}
      </effwerk-page>
      ${this.#Y(n)}
      ${this.#o&&this.#o.key===this.query?.get("panelSub")?P`<${q(this.#o.tag)} .query=${this.query}></${q(this.#o.tag)}>`:p}
      ${m?c`<panel-logs-detail .logId=${m} .sources=${this.#r} @panel-logs-filter=${this.#I}></panel-logs-detail>`:p}
    `}}customElements.get("panel-logs")||customElements.define("panel-logs",B);export{B as PanelLogs};
