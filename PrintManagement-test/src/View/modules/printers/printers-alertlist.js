/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as P,css as z,html as y}from"../../lit.js";import{tokens as q}from"../../components/theme.js";import{stateChanged as h}from"../../utils/state.js";import{latest as k}from"../../utils/latest.js";import{Lifetime as x}from"../../utils/lifetime.js";import{formatTimestamp as N}from"../../utils/format.js";import{source as _,subscribe as C,unsubscribe as K}from"../../utils/i18n.js";import*as O from"../../service/api.js";import*as S from"../../service/events.js";import*as l from"../../service/router.js";import{TableView as R}from"../../service/tableview.js";import{ColumnPrefs as I}from"../../service/columnprefs.js";import{COLUMN_TEXTS as B}from"./service/printerscolumntexts.js";import{StaleWatch as U}from"../../service/stalewatch.js";import{label as p}from"./service/printersenums.js";import{loadFailedText as V}from"./service/printersformat.js";import*as g from"./printers-alertlist/alertlistapi.js";import{ALERT_LEVELS as $,ALERT_LEVEL_COLOR as D,ALERT_LEVEL_LABEL as v,ALERT_STATES as w,ALERT_STATE_COLOR as J,ALERT_STATE_LABEL as E,ALERT_TYPE_LABEL as Q,deliverySummary as F}from"./printers-alertlist/alertlabels.js";import"./printers-alertlist/printers-alert-detail.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as G}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const r=_("printers"),m=[20,50,100],L=20,A=[{key:"type",get label(){return r("Alert")},width:"1fr",stack:"title",subText:n=>n.printerName??""},{key:"level",get label(){return r("Level")},width:"110px",stack:"sub"},{key:"state",get label(){return r("Status")},width:"130px",stack:"tag"},{key:"since",get label(){return r("Since")},width:"180px",type:"datetime"},{key:"clearedAt",get label(){return r("Cleared at")},width:"180px"},{key:"deliveries",get label(){return r("Push")},width:"150px"}];function T(n,t){return n.key==="type"?p(Q,t.type):n.key==="level"?p(v,t.level):n.key==="state"?p(E,t.state):n.key==="clearedAt"?t.clearedAt?N(t.clearedAt):"":n.key==="deliveries"?F(t.deliveries):t?.[n.key]??""}const u="/dashboard/printers-alertlist";class f extends P{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[q,z`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
    `];#p={list:[],total:0,page:1,pageSize:L,loaded:!1,filtered:!1};get#f(){return this.#p}set#f(t){const e=this.#p;this.#p=t,h(this,"#data",e,t)}#u=!1;get#i(){return this.#u}set#i(t){const e=this.#u;this.#u=t,h(this,"#loading",e,t)}#d={sig:null,byKey:{}};get#t(){return this.#d}set#t(t){const e=this.#d;this.#d=t,h(this,"#counts",e,t)}#g=!1;get#a(){return this.#g}set#a(t){const e=this.#g;this.#g=t,h(this,"#failed",e,t)}#o=new x;#w=k(()=>this.#o.signal);#k=k(()=>this.#o.signal);#s=new U(this,{load:t=>g.list(this.#e,{signal:t}),signature:t=>JSON.stringify([t.total,t.list.map(e=>[e.id,e.version,e.deliveries])]),reload:()=>this.#h()});#S=null;#m=null;#$={pageSize:G.rememberedPageSize(m)??L};#r=new R(this,"printers.alertlist");#c=new I(this,{module:"printers",table:"printers.alertlist",texts:B});constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),C(this),this.#o.start();const t=[S.on("printers.alert",()=>this.#s.check()),S.on("sys.reconnected",()=>this.#s.check())];this.#m=()=>{for(const e of t)e()}}disconnectedCallback(){super.disconnectedCallback(),K(this),this.#o.stop(),this.#m?.(),this.#m=null}willUpdate(t){if(!t.has("route"))return;const e=this.route?.segments??[];if(e.length>1||e.length===1&&!/^[1-9][0-9]*$/.test(e[0])){l.replace(l.withQuery(u));return}const i=this.#e,a=JSON.stringify(i);a!==this.#S&&(this.#S=a,this.#h(i))}get#e(){const t=this.route?.query,e=Object.fromEntries(t?[...t]:[]),i=(a,s)=>Number.parseInt(a??"",10)>0?Number.parseInt(a,10):s;return{state:[...w,"all"].includes(e.state)?e.state:"",level:$.includes(e.level)?e.level:"",q:typeof e.q=="string"?e.q:"",page:i(e.page,1),pageSize:m.includes(i(e.pageSize,0))?i(e.pageSize,0):this.#$.pageSize}}#l(t,{keepPage:e=!1}={}){const i={...this.#e,...t};e||(i.page=1),l.replace(l.build(this.#A,{},{state:i.state||null,level:i.level||null,q:i.q||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#$.pageSize?i.pageSize:null}))}async#h(t=this.#e){const e=this.#w.next(),i=this.#s.begin();this.#i=!0;try{const a=await g.list(this.#v(t),{signal:e.signal});if(this.#s.end(i,a),!e.current)return;this.#a=!1,this.#f={...a,loaded:!0,filtered:!!(t.state||t.level||t.q)},this.#t={sig:null,byKey:{}},this.#k.abort(),a.page!==t.page&&this.#l({page:a.page},{keepPage:!0})}catch(a){this.#s.end(i),e.current&&a?.name!=="AbortError"&&(this.#a=!0)}finally{e.current&&(this.#i=!1)}}static#b(t){return JSON.stringify({state:t.state,level:t.level,q:t.q})}#y="";get#n(){return this.#y}set#n(t){const e=this.#y;this.#y=t,h(this,"#countingKey",e,t)}async#E(t){const e=this.#e,i=f.#b(e);if(this.#t.sig===i&&this.#t.byKey[t])return;const a=this.#k.next();this.#n=t;try{const s=await g.counts(t,this.#v(e),{signal:a.signal});if(!a.current||f.#b(this.#e)!==i)return;const o=this.#t.sig===i?this.#t.byKey:{};this.#t={sig:i,byKey:{...o,[t]:{all:s.all,values:s.values}}}}catch(s){a.current&&O.reportError(s)}finally{a.current&&(this.#n="")}}get#L(){const t=this.#e,e=this.#t.sig===f.#b(t)?this.#t.byKey:{},i=(s,o,d,c={})=>({value:o,label:d,...c,...e[s]?{count:o===""?e[s].all:e[s].values[o]??0}:{}}),a=(s,o,d={})=>{const c=e.state,b=c?s==="all"?c.all:s===""?c.values.active??0:c.values[s]??0:void 0;return{value:s,label:o,...d,...b===void 0?{}:{count:b}}};return[{key:"state",label:r("Not cleared"),value:t.state,counting:this.#n==="state"&&!e.state,options:[a("",r("Not cleared")),...w.map(s=>a(s,p(E,s),{color:J[s]})),a("all",r("All alerts"))]},{key:"level",label:r("All levels"),value:t.level,counting:this.#n==="level"&&!e.level,options:[i("level","",r("All levels")),...$.map(s=>i("level",s,p(v,s),{color:D[s]}))]}]}render(){const t=this.#e,e=this.#f,i=this.#a?!1:e.loaded?e.total===0&&!e.filtered:!(t.state||t.level||t.q),a=this.route?.segments?.[0]??null;return y`
      <effwerk-page open level="1" width="1100" icon="/icons/article.svg" heading=${r("Alerts")} @effwerk-close=${s=>this.#T(s)}>
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${s=>{s.stopPropagation(),this.#c.open(this.#r.stacked)}}
        flat ?blank=${i}>
        ${this.#s.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${e.total}
          searchable
          search=${t.q}
          .groups=${this.#L}
          @effwerk-change=${s=>{s.stopPropagation(),this.#l({[s.detail.key]:s.detail.value})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#E(s.detail.key)}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#l({q:s.detail.value})}}
        ></effwerk-filter>
        ${this.#r.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#r.name}
          stack=${this.#r.stack}
          ?stack-compact=${this.#c.compact}
          aria-label=${r("Alerts")}
          openable
          @effwerk-pick=${s=>{s.stopPropagation(),l.go(l.withQuery(`${u}/${s.detail.row.id}`))}}
          page-size=${t.pageSize}
          .pageSizes=${m}
          .page=${e.page}
          .total=${e.total}
          ?busy=${this.#i}
          failed=${V(this.#a,e.list.length>0)}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#h()}}
          empty-text=${this.#i&&!e.loaded?r("Loading data…"):e.filtered?r("No matching alerts"):r("No open alerts")}
          ?clear-filters=${e.loaded&&e.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#l({state:"",level:"",q:""})}}
          .columns=${this.#c.columns(A,this.#r.stacked)}
          .rows=${e.list}
          .cell=${T}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#l({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#c.panel(A,{sample:e.list?.[0]??null,cell:T})}
      </effwerk-page>
      ${a?y`<printers-alert-detail
            .alertId=${Number(a)}
            .base=${l.withQuery(u)}
            @printers-alert-changed=${()=>{this.#h()}}
          ></printers-alert-detail>`:""}
    `}get#A(){return u}#v(t){const e=t.state===""?"active":t.state==="all"?"":t.state;return{...t,state:e}}#T(t){t.target===t.currentTarget&&(t.stopPropagation(),l.closeTo(l.DASHBOARD))}}customElements.get("printers-alertlist")||customElements.define("printers-alertlist",f);export{f as PrintersAlertlist};
