/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as P,css as L,html as f,nothing as v}from"../../lit.js";import{tokens as T}from"../../components/theme.js";import{stateChanged as o}from"../../utils/state.js";import{latest as g}from"../../utils/latest.js";import{Lifetime as z}from"../../utils/lifetime.js";import{source as x,subscribe as C,unsubscribe as A}from"../../utils/i18n.js";import*as K from"../../service/api.js";import*as d from"../../service/events.js";import*as n from"../../service/router.js";import{TableView as N}from"../../service/tableview.js";import{ColumnPrefs as O}from"../../service/columnprefs.js";import{COLUMN_TEXTS as I}from"./service/openapicolumntexts.js";import{StaleWatch as R}from"../../service/stalewatch.js";import{DELIVERY_STATE as m,DELIVERY_STATE_LABEL as y,label as b}from"./service/openapienums.js";import{DELIVERY_STATE_COLOR as k,contentText as U,reasonText as q}from"./service/deliverytext.js";import*as h from"./service/openapiapi.js";import"./openapi-deliveries/openapi-delivery-detail.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as _}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const a=x("openapi"),u=[20,50,100],w=20,S=[{key:"createdAt",get label(){return a("Time")},width:"170px",type:"datetime",stack:"sub"},{key:"clientLabel",get label(){return a("Connected system")},width:"160px",stack:"title"},{key:"event",get label(){return a("Content")},width:"170px"},{key:"state",get label(){return a("Status")},width:"110px",stack:"tag"},{key:"attempts",get label(){return a("Pushes")},width:"80px",align:"end"},{key:"lastError",get label(){return a("Reason")},width:"1fr"}];function $(c,t){return c.key==="event"?U(t):c.key==="lastError"?q(t.lastError):c.key==="state"?f`<span style=${"color: var(--effwerk-"+k[t.state]+")"}>${b(y,t.state)}</span>`:t?.[c.key]??""}class l extends P{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[T,L`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
    `];#p={list:[],total:0,page:1,pageSize:w,loaded:!1,filtered:!1};get#l(){return this.#p}set#l(t){const e=this.#p;this.#p=t,o(this,"#data",e,t)}#f=!1;get#s(){return this.#f}set#s(t){const e=this.#f;this.#f=t,o(this,"#loading",e,t)}#u=[];get#g(){return this.#u}set#g(t){const e=this.#u;this.#u=t,o(this,"#clients",e,t)}#d={sig:null,byKey:{}};get#t(){return this.#d}set#t(t){const e=this.#d;this.#d=t,o(this,"#counts",e,t)}#m="";get#i(){return this.#m}set#i(t){const e=this.#m;this.#m=t,o(this,"#countingKey",e,t)}#y=!1;get#r(){return this.#y}set#r(t){const e=this.#y;this.#y=t,o(this,"#failed",e,t)}#n=new z;#L=g(()=>this.#n.signal);#S=g(()=>this.#n.signal);#a=new R(this,{load:t=>h.deliveries(this.#e,{signal:t}),signature:t=>JSON.stringify([t.total,t.list]),reload:()=>this.#k(),apply:t=>this.#P(t,this.#e)});#$=null;#b=null;#E={pageSize:_.rememberedPageSize(u)??w};#o=new N(this,"openapi.deliveries");#c=new O(this,{module:"openapi",table:"openapi.deliveries",texts:I});constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),C(this),this.#n.start();const t=[d.on("openapi.deliveries",()=>this.#a.check()),d.on("sys.reconnected",()=>this.#a.check())];this.#b=()=>{for(const e of t)e()},this.#T()}disconnectedCallback(){super.disconnectedCallback(),A(this),this.#n.stop(),this.#b?.(),this.#b=null}willUpdate(t){if(!t.has("route"))return;const e=this.route?.segments??[];if(e.length>1||e[0]&&!/^\d+$/.test(e[0])){n.replace(n.layerHref([],this.route.query));return}const i=this.#e,s=JSON.stringify(i);s!==this.#$&&(this.#$=s,this.#k(i))}get#e(){const t=this.route?.query,e=Object.fromEntries(t?[...t]:[]),i=(s,r)=>Number.parseInt(s??"",10)>0?Number.parseInt(s,10):r;return{state:Object.hasOwn(m,e.state??"")?e.state:"",client:e.client??"",page:i(e.page,1),pageSize:u.includes(i(e.pageSize,0))?i(e.pageSize,0):this.#E.pageSize}}#h(t,{keepPage:e=!1}={}){const i={...this.#e,...t};e||(i.page=1),n.replace(n.layerHref(this.route?.segments??[],{state:i.state||null,client:i.client||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#E.pageSize?i.pageSize:null}))}async#k(t=this.#e){const e=this.#L.next(),i=this.#a.begin();this.#s=!0;try{const s=await h.deliveries(t,{signal:e.signal});if(this.#a.end(i,s),!e.current)return;this.#P(s,t),s.page!==t.page&&this.#h({page:s.page},{keepPage:!0})}catch(s){this.#a.end(i),e.current&&s?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#s=!1)}}#P(t,e){this.#r=!1,this.#l={...t,loaded:!0,filtered:!!(e.state||e.client)},this.#t={sig:null,byKey:{}},this.#S.abort(),this.#i=""}static#w(t){return JSON.stringify({state:t.state,client:t.client})}async#v(t){const e=this.#e,i=l.#w(e);if(this.#t.sig===i&&this.#t.byKey[t])return;const s=this.#S.next();this.#i=t;try{const r=await h.deliveryCounts(t,e,{signal:s.signal});if(!s.current||l.#w(this.#e)!==i)return;const p=this.#t.sig===i?this.#t.byKey:{};this.#t={sig:i,byKey:{...p,[t]:{all:r.all,values:r.values}}}}catch(r){s.current&&K.reportError(r)}finally{s.current&&(this.#i="")}}async#T(){try{this.#g=await h.clients({signal:this.#n.signal})}catch{}}get#z(){const t=this.#e,e=this.#t.sig===l.#w(t)?this.#t.byKey:{},i=(s,r,p,E={})=>({value:r,label:p,...E,...e[s]?{count:r===""?e[s].all:e[s].values[r]??0}:{}});return[{key:"state",label:a("All statuses"),value:t.state,counting:this.#i==="state"&&!e.state,options:[i("state","",a("All statuses")),...Object.keys(m).map(s=>i("state",s,b(y,s),{color:k[s]}))]},{key:"client",label:a("All systems"),value:t.client,counting:this.#i==="client"&&!e.client,options:[i("client","",a("All systems")),...this.#g.map(s=>i("client",s.name,s.label))]}]}#x(){return!this.#r||this.#s?"":this.#l.list.length?a("Loading failed, the rows below are from the previous load."):a("Loading failed.")}render(){const t=this.#e,e=this.#l,i=this.#r?!1:e.loaded?e.total===0&&!e.filtered:!(t.state||t.client);return f`
      <effwerk-page open level="1" width="1100" icon="/modules/openapi/history.svg" heading=${a("Push log")} @effwerk-close=${s=>this.#C(s)}>
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${s=>{s.stopPropagation(),this.#c.open(this.#o.stacked)}}
        flat ?blank=${i} ?loading=${this.#s&&!e.loaded}>
        ${this.#a.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${e.total}
          .groups=${this.#z}
          @effwerk-change=${s=>{s.stopPropagation(),this.#h({[s.detail.key]:s.detail.value})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#v(s.detail.key)}}
        ></effwerk-filter>
        ${this.#o.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#o.name}
          stack=${this.#o.stack}
          ?stack-compact=${this.#c.compact}
          aria-label=${a("Push log")}
          openable
          page-size=${t.pageSize}
          .pageSizes=${u}
          .page=${e.page}
          .total=${e.total}
          ?busy=${this.#s}
          failed=${this.#x()}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#k()}}
          empty-text=${this.#s&&!e.loaded?a("Loading data…"):e.filtered?a("No matching pushes"):a("Nothing has been pushed yet")}
          ?clear-filters=${e.loaded&&e.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#h({state:"",client:""})}}
          .columns=${this.#c.columns(S,this.#o.stacked)}
          .rows=${e.list}
          .cell=${$}
          @effwerk-pick=${s=>{s.stopPropagation(),n.go(n.layerHref([String(s.detail.row.id)],this.route?.query??new URLSearchParams))}}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#h({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#c.panel(S,{sample:e.list?.[0]??null,cell:$})}
      </effwerk-page>
      ${this.route?.segments?.[0]?f`<openapi-delivery-detail .itemId=${this.route.segments[0]} .listHref=${n.layerHref([],this.route.query??new URLSearchParams)}></openapi-delivery-detail>`:v}
    `}#C(t){t.target===t.currentTarget&&(t.stopPropagation(),n.closeTo(this.base))}}customElements.get("openapi-deliveries")||customElements.define("openapi-deliveries",l);export{l as OpenapiDeliveries};
