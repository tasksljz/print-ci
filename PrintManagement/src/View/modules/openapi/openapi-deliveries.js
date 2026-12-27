/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as $,css as E,html as f,nothing as L}from"../../lit.js";import{tokens as P}from"../../components/theme.js";import{stateChanged as l}from"../../utils/state.js";import{latest as u}from"../../utils/latest.js";import{Lifetime as v}from"../../utils/lifetime.js";import{source as z,subscribe as T,unsubscribe as x}from"../../utils/i18n.js";import*as A from"../../service/api.js";import*as d from"../../service/events.js";import*as n from"../../service/router.js";import{TableView as C}from"../../service/tableview.js";import{StaleWatch as K}from"../../service/stalewatch.js";import{DELIVERY_STATE as m,DELIVERY_STATE_LABEL as y,label as b}from"./service/openapienums.js";import{DELIVERY_STATE_COLOR as k,contentText as I,reasonText as N}from"./service/deliverytext.js";import*as c from"./service/openapiapi.js";import"./openapi-deliveries/openapi-delivery-detail.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import{EffwerkTable as O}from"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const a=z("openapi"),g=[20,50,100],w=20,R=[{key:"createdAt",get label(){return a("Time")},width:"170px",type:"datetime",stack:"sub"},{key:"clientLabel",get label(){return a("Connected system")},width:"160px",stack:"title"},{key:"event",get label(){return a("Content")},width:"170px"},{key:"state",get label(){return a("Status")},width:"110px",stack:"tag"},{key:"attempts",get label(){return a("Pushes")},width:"80px",align:"end"},{key:"lastError",get label(){return a("Reason")},width:"1fr"}];function q(h,t){return h.key==="event"?I(t):h.key==="lastError"?N(t.lastError):h.key==="state"?f`<span style=${"color: var(--effwerk-"+k[t.state]+")"}>${b(y,t.state)}</span>`:t?.[h.key]??""}class o extends ${static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[P,E`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }
    `];#h={list:[],total:0,page:1,pageSize:w,loaded:!1,filtered:!1};get#l(){return this.#h}set#l(t){const e=this.#h;this.#h=t,l(this,"#data",e,t)}#c=!1;get#s(){return this.#c}set#s(t){const e=this.#c;this.#c=t,l(this,"#loading",e,t)}#p=[];get#f(){return this.#p}set#f(t){const e=this.#p;this.#p=t,l(this,"#clients",e,t)}#g={sig:null,byKey:{}};get#t(){return this.#g}set#t(t){const e=this.#g;this.#g=t,l(this,"#counts",e,t)}#u="";get#i(){return this.#u}set#i(t){const e=this.#u;this.#u=t,l(this,"#countingKey",e,t)}#d=!1;get#r(){return this.#d}set#r(t){const e=this.#d;this.#d=t,l(this,"#failed",e,t)}#n=new v;#L=u(()=>this.#n.signal);#w=u(()=>this.#n.signal);#a=new K(this,{load:t=>c.deliveries(this.#e,{signal:t}),signature:t=>JSON.stringify([t.total,t.list]),reload:()=>this.#b(),apply:t=>this.#E(t,this.#e)});#S=null;#m=null;#$={pageSize:O.rememberedPageSize(g)??w};#y=new C(this,"openapi.deliveries");constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),T(this),this.#n.start();const t=[d.on("openapi.deliveries",()=>this.#a.check()),d.on("sys.reconnected",()=>this.#a.check())];this.#m=()=>{for(const e of t)e()},this.#v()}disconnectedCallback(){super.disconnectedCallback(),x(this),this.#n.stop(),this.#m?.(),this.#m=null}willUpdate(t){if(!t.has("route"))return;const e=this.route?.segments??[];if(e.length>1||e[0]&&!/^\d+$/.test(e[0])){n.replace(n.layerHref([],this.route.query));return}const i=this.#e,s=JSON.stringify(i);s!==this.#S&&(this.#S=s,this.#b(i))}get#e(){const t=this.route?.query,e=Object.fromEntries(t?[...t]:[]),i=(s,r)=>Number.parseInt(s??"",10)>0?Number.parseInt(s,10):r;return{state:Object.hasOwn(m,e.state??"")?e.state:"",client:e.client??"",page:i(e.page,1),pageSize:g.includes(i(e.pageSize,0))?i(e.pageSize,0):this.#$.pageSize}}#o(t,{keepPage:e=!1}={}){const i={...this.#e,...t};e||(i.page=1),n.replace(n.layerHref(this.route?.segments??[],{state:i.state||null,client:i.client||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#$.pageSize?i.pageSize:null}))}async#b(t=this.#e){const e=this.#L.next(),i=this.#a.begin();this.#s=!0;try{const s=await c.deliveries(t,{signal:e.signal});if(this.#a.end(i,s),!e.current)return;this.#E(s,t),s.page!==t.page&&this.#o({page:s.page},{keepPage:!0})}catch(s){this.#a.end(i),e.current&&s?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#s=!1)}}#E(t,e){this.#r=!1,this.#l={...t,loaded:!0,filtered:!!(e.state||e.client)},this.#t={sig:null,byKey:{}},this.#w.abort(),this.#i=""}static#k(t){return JSON.stringify({state:t.state,client:t.client})}async#P(t){const e=this.#e,i=o.#k(e);if(this.#t.sig===i&&this.#t.byKey[t])return;const s=this.#w.next();this.#i=t;try{const r=await c.deliveryCounts(t,e,{signal:s.signal});if(!s.current||o.#k(this.#e)!==i)return;const p=this.#t.sig===i?this.#t.byKey:{};this.#t={sig:i,byKey:{...p,[t]:{all:r.all,values:r.values}}}}catch(r){s.current&&A.reportError(r)}finally{s.current&&(this.#i="")}}async#v(){try{this.#f=await c.clients({signal:this.#n.signal})}catch{}}get#z(){const t=this.#e,e=this.#t.sig===o.#k(t)?this.#t.byKey:{},i=(s,r,p,S={})=>({value:r,label:p,...S,...e[s]?{count:r===""?e[s].all:e[s].values[r]??0}:{}});return[{key:"state",label:a("All statuses"),value:t.state,counting:this.#i==="state"&&!e.state,options:[i("state","",a("All statuses")),...Object.keys(m).map(s=>i("state",s,b(y,s),{color:k[s]}))]},{key:"client",label:a("All systems"),value:t.client,counting:this.#i==="client"&&!e.client,options:[i("client","",a("All systems")),...this.#f.map(s=>i("client",s.name,s.label))]}]}#T(){return!this.#r||this.#s?"":this.#l.list.length?a("Loading failed, the rows below are from the previous load."):a("Loading failed.")}render(){const t=this.#e,e=this.#l,i=this.#r?!1:e.loaded?e.total===0&&!e.filtered:!(t.state||t.client);return f`
      <effwerk-page open level="1" width="1100" icon="/modules/openapi/history.svg" heading=${a("Push log")} @effwerk-close=${s=>this.#x(s)}>
      <effwerk-table-card flat ?blank=${i} ?loading=${this.#s&&!e.loaded}>
        ${this.#a.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${e.total}
          .groups=${this.#z}
          @effwerk-change=${s=>{s.stopPropagation(),this.#o({[s.detail.key]:s.detail.value})}}
          @effwerk-group-open=${s=>{s.stopPropagation(),this.#P(s.detail.key)}}
        ></effwerk-filter>
        ${this.#y.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#y.name}
          stack=${this.#y.stack}
          aria-label=${a("Push log")}
          openable
          page-size=${t.pageSize}
          .pageSizes=${g}
          .page=${e.page}
          .total=${e.total}
          ?busy=${this.#s}
          failed=${this.#T()}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#b()}}
          empty-text=${this.#s&&!e.loaded?a("Loading data…"):e.filtered?a("No matching pushes"):a("Nothing has been pushed yet")}
          ?clear-filters=${e.loaded&&e.filtered}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#o({state:"",client:""})}}
          .columns=${R}
          .rows=${e.list}
          .cell=${q}
          @effwerk-pick=${s=>{s.stopPropagation(),n.go(n.layerHref([String(s.detail.row.id)],this.route?.query??new URLSearchParams))}}
          @effwerk-page-change=${s=>{s.stopPropagation(),this.#o({page:s.detail.page,pageSize:s.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>
      </effwerk-page>
      ${this.route?.segments?.[0]?f`<openapi-delivery-detail .itemId=${this.route.segments[0]} .listHref=${n.layerHref([],this.route.query??new URLSearchParams)}></openapi-delivery-detail>`:L}
    `}#x(t){t.target===t.currentTarget&&(t.stopPropagation(),n.closeTo(this.base))}}customElements.get("openapi-deliveries")||customElements.define("openapi-deliveries",o);export{o as OpenapiDeliveries};
