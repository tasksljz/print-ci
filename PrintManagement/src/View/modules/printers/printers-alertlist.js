/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as A,css as T,html as y}from"../../lit.js";import{tokens as z}from"../../components/theme.js";import{stateChanged as h}from"../../utils/state.js";import{latest as k}from"../../utils/latest.js";import{Lifetime as q}from"../../utils/lifetime.js";import{formatTimestamp as P}from"../../utils/format.js";import{source as x,subscribe as K,unsubscribe as N}from"../../utils/i18n.js";import*as _ from"../../service/api.js";import*as S from"../../service/events.js";import*as l from"../../service/router.js";import{TableView as O}from"../../service/tableview.js";import{StaleWatch as R}from"../../service/stalewatch.js";import{label as p}from"./service/printersenums.js";import{loadFailedText as C}from"./service/printersformat.js";import*as g from"./printers-alertlist/alertlistapi.js";import{ALERT_LEVELS as v,ALERT_LEVEL_COLOR as I,ALERT_LEVEL_LABEL as $,ALERT_STATES as E,ALERT_STATE_COLOR as B,ALERT_STATE_LABEL as w,ALERT_TYPE_LABEL as V,deliverySummary as U}from"./printers-alertlist/alertlabels.js";import"./printers-alertlist/printers-alert-detail.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as D}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const r=x("printers"),m=[20,50,100],L=20,J=[{key:"type",get label(){return r("Alert")},width:"1fr",stack:"title",subText:n=>n.printerName??""},{key:"level",get label(){return r("Level")},width:"110px",stack:"sub"},{key:"state",get label(){return r("Status")},width:"130px",stack:"tag"},{key:"since",get label(){return r("Since")},width:"180px",type:"datetime"},{key:"clearedAt",get label(){return r("Cleared at")},width:"180px"},{key:"deliveries",get label(){return r("Push")},width:"150px"}];function Q(n,t){return n.key==="type"?p(V,t.type):n.key==="level"?p($,t.level):n.key==="state"?p(w,t.state):n.key==="clearedAt"?t.clearedAt?P(t.clearedAt):"":n.key==="deliveries"?U(t.deliveries):t?.[n.key]??""}const u="/dashboard/printers-alertlist";class f extends A{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[z,T`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
    `];#c={list:[],total:0,page:1,pageSize:L,loaded:!1,filtered:!1};get#h(){return this.#c}set#h(t){const e=this.#c;this.#c=t,h(this,"#data",e,t)}#p=!1;get#i(){return this.#p}set#i(t){const e=this.#p;this.#p=t,h(this,"#loading",e,t)}#f={sig:null,byKey:{}};get#t(){return this.#f}set#t(t){const e=this.#f;this.#f=t,h(this,"#counts",e,t)}#u=!1;get#a(){return this.#u}set#a(t){const e=this.#u;this.#u=t,h(this,"#failed",e,t)}#n=new q;#$=k(()=>this.#n.signal);#y=k(()=>this.#n.signal);#s=new R(this,{load:t=>g.list(this.#e,{signal:t}),signature:t=>JSON.stringify([t.total,t.list.map(e=>[e.id,e.version,e.deliveries])]),reload:()=>this.#o()});#k=null;#d=null;#S={pageSize:D.rememberedPageSize(m)??L};#g=new O(this,"printers.alertlist");constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),K(this),this.#n.start();const t=[S.on("printers.alert",()=>this.#s.check()),S.on("sys.reconnected",()=>this.#s.check())];this.#d=()=>{for(const e of t)e()}}disconnectedCallback(){super.disconnectedCallback(),N(this),this.#n.stop(),this.#d?.(),this.#d=null}willUpdate(t){if(!t.has("route"))return;const e=this.route?.segments??[];if(e.length>1||e.length===1&&!/^[1-9][0-9]*$/.test(e[0])){l.replace(l.withQuery(u));return}const i=this.#e,a=JSON.stringify(i);a!==this.#k&&(this.#k=a,this.#o(i))}get#e(){const t=this.route?.query,e=Object.fromEntries(t?[...t]:[]),i=(a,s)=>Number.parseInt(a??"",10)>0?Number.parseInt(a,10):s;return{state:[...E,"all"].includes(e.state)?e.state:"",level:v.includes(e.level)?e.level:"",q:typeof e.q=="string"?e.q:"",page:i(e.page,1),pageSize:m.includes(i(e.pageSize,0))?i(e.pageSize,0):this.#S.pageSize}}#r(t,{keepPage:e=!1}={}){const i={...this.#e,...t};e||(i.page=1),l.replace(l.build(this.#L,{},{state:i.state||null,level:i.level||null,q:i.q||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#S.pageSize?i.pageSize:null}))}async#o(t=this.#e){const e=this.#$.next(),i=this.#s.begin();this.#i=!0;try{const a=await g.list(this.#v(t),{signal:e.signal});if(this.#s.end(i,a),!e.current)return;this.#a=!1,this.#h={...a,loaded:!0,filtered:!!(t.state||t.level||t.q)},this.#t={sig:null,byKey:{}},this.#y.abort(),a.page!==t.page&&this.#r({page:a.page},{keepPage:!0})}catch(a){this.#s.end(i),e.current&&a?.name!=="AbortError"&&(this.#a=!0)}finally{e.current&&(this.#i=!1)}}static#m(t){return JSON.stringify({state:t.state,level:t.level,q:t.q})}#b="";get#l(){return this.#b}set#l(t){const e=this.#b;this.#b=t,h(this,"#countingKey",e,t)}async#E(t){const e=this.#e,i=f.#m(e);if(this.#t.sig===i&&this.#t.byKey[t])return;const a=this.#y.next();this.#l=t;try{const s=await g.counts(t,this.#v(e),{signal:a.signal});if(!a.current||f.#m(this.#e)!==i)return;const o=this.#t.sig===i?this.#t.byKey:{};this.#t={sig:i,byKey:{...o,[t]:{all:s.all,values:s.values}}}}catch(s){a.current&&_.reportError(s)}finally{a.current&&(this.#l="")}}get#w(){const t=this.#e,e=this.#t.sig===f.#m(t)?this.#t.byKey:{},i=(s,o,d,c={})=>({value:o,label:d,...c,...e[s]?{count:o===""?e[s].all:e[s].values[o]??0}:{}}),a=(s,o,d={})=>{const c=e.state,b=c?s==="all"?c.all:s===""?c.values.active??0:c.values[s]??0:void 0;return{value:s,label:o,...d,...b===void 0?{}:{count:b}}};return[{key:"state",label:r("Not cleared"),value:t.state,counting:this.#l==="state"&&!e.state,options:[a("",r("Not cleared")),...E.map(s=>a(s,p(w,s),{color:B[s]})),a("all",r("All alerts"))]},{key:"level",label:r("All levels"),value:t.level,counting:this.#l==="level"&&!e.level,options:[i("level","",r("All levels")),...v.map(s=>i("level",s,p($,s),{color:I[s]}))]}]}render(){const t=this.#e,e=this.#h,i=this.#a?!1:e.loaded?e.total===0&&!e.filtered:!(t.state||t.level||t.q),a=this.route?.segments?.[0]??null;return y`
      <effwerk-page open level="1" width="1100" icon="/icons/article.svg" heading=${r("Alerts")} @effwerk-close=${s=>this.#A(s)}>
      <effwerk-table-card flat ?blank=${i}>
        ${this.#s.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${e.total}
          searchable
          search=${t.q}
          .groups=${this.#w}
          @effwerk-change=${s=>{s.stopPropagation(),this.#r({[s.detail.key]:s.detail.value})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#E(s.detail.key)}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#r({q:s.detail.value})}}
        ></effwerk-filter>
        ${this.#g.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#g.name}
          stack=${this.#g.stack}
          aria-label=${r("Alerts")}
          openable
          @effwerk-pick=${s=>{s.stopPropagation(),l.go(l.withQuery(`${u}/${s.detail.row.id}`))}}
          page-size=${t.pageSize}
          .pageSizes=${m}
          .page=${e.page}
          .total=${e.total}
          ?busy=${this.#i}
          failed=${C(this.#a,e.list.length>0)}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#o()}}
          empty-text=${this.#i&&!e.loaded?r("Loading data…"):e.filtered?r("No matching alerts"):r("No open alerts")}
          ?clear-filters=${e.loaded&&e.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#r({state:"",level:"",q:""})}}
          .columns=${J}
          .rows=${e.list}
          .cell=${Q}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#r({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>
      </effwerk-page>
      ${a?y`<printers-alert-detail
            .alertId=${Number(a)}
            .base=${l.withQuery(u)}
            @printers-alert-changed=${()=>{this.#o()}}
          ></printers-alert-detail>`:""}
    `}get#L(){return u}#v(t){const e=t.state===""?"active":t.state==="all"?"":t.state;return{...t,state:e}}#A(t){t.target===t.currentTarget&&(t.stopPropagation(),l.closeTo(l.DASHBOARD))}}customElements.get("printers-alertlist")||customElements.define("printers-alertlist",f);export{f as PrintersAlertlist};
