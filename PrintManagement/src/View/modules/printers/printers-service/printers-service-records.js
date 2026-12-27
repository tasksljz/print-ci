/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as k,css as b,html as f,keyed as $,nothing as w}from"../../../lit.js";import{tokens as S}from"../../../components/theme.js";import{stateChanged as n}from"../../../utils/state.js";import{latest as p}from"../../../utils/latest.js";import{Lifetime as v}from"../../../utils/lifetime.js";import{source as z,subscribe as P,unsubscribe as E}from"../../../utils/i18n.js";import*as K from"../../../service/api.js";import*as u from"../../../service/events.js";import*as g from"../../../service/router.js";import{StaleWatch as q}from"../../../service/stalewatch.js";import{TableView as O}from"../../../service/tableview.js";import{loadFailedText as x}from"../service/printersformat.js";import{kindOf as C,visibleKinds as l}from"./recordkinds.js";import"../../../components/effwerk-tabs.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-table-card.js";import{EffwerkTable as L}from"../../../components/effwerk-table.js";const h=z("printers"),c=[20,50,100],N=20,T=1e4,d=Object.freeze({key:null,list:[],total:0,page:1,filtered:!1}),m=Object.freeze({sig:null,byKey:{}});class I extends k{static properties={route:{attribute:!1},stamp:{attribute:!1}};static styles=[S,b`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `];#c=d;get#o(){return this.#c}set#o(t){const e=this.#c;this.#c=t,n(this,"#data",e,t)}#f=!1;get#n(){return this.#f}set#n(t){const e=this.#f;this.#f=t,n(this,"#loading",e,t)}#p=!1;get#r(){return this.#p}set#r(t){const e=this.#p;this.#p=t,n(this,"#failed",e,t)}#u=m;get#e(){return this.#u}set#e(t){const e=this.#u;this.#u=t,n(this,"#counts",e,t)}#l=new v;#q=p(()=>this.#l.signal);#w=p(()=>this.#l.signal);#s=new q(this,{load:t=>this.#P(this.#i,t),signature:t=>JSON.stringify([t.total,t.list]),reload:()=>this.#k(),apply:t=>this.#E(t,this.#i)});#g=null;#d=null;#S=0;#v=L.rememberedPageSize(c)??N;#m=new O(this,"printers.records");constructor(){super(),this.route=null,this.stamp=0}connectedCallback(){super.connectedCallback(),P(this),this.#l.start();const t=[u.on("printers.changed",()=>{this.#t?.live&&this.#s.check()}),u.on("sys.reconnected",()=>this.#s.check())];this.#d=()=>{for(const e of t)e()},this.#S=setInterval(()=>{this.#t?.live||this.#s.check()},T)}disconnectedCallback(){super.disconnectedCallback(),E(this),this.#l.stop(),this.#d?.(),this.#d=null,clearInterval(this.#S),this.#g=null}get#t(){return C(this.route?.query?.get("tab"))??l()[0]??null}willUpdate(t){if(this.#t){if(t.has("route")){const e=JSON.stringify([this.#t.key,this.#i]);e!==this.#g&&(this.#g=e,this.#k())}t.has("stamp")&&t.get("stamp")!==void 0&&this.#s.check()}}get#i(){const t=this.route?.query,e=a=>Number.parseInt(a??"",10)>0?Number.parseInt(a,10):0,r={};for(const a of this.#t.filters){const o=t?.get(a.key)??"";r[a.key]=a.options().some(i=>i.value===o)?o:""}const s=e(t?.get("pageSize"));return{...r,q:t?.get("q")??"",page:e(t?.get("page"))||1,pageSize:c.includes(s)?s:this.#v}}#a(t,{keepPage:e=!1}={}){const r={...this.#i,...e?{}:{page:1},...t};this.#z(this.#t.key,{...Object.fromEntries(this.#t.filters.map(s=>[s.key,r[s.key]||null])),q:r.q||null,page:r.page>1?r.page:null,pageSize:r.pageSize!==this.#v?r.pageSize:null})}#z(t,e={}){g.replace(g.layerHref(this.route?.segments??[],{tab:t===l()[0]?.key?null:t,...e}))}#y({page:t,pageSize:e,...r}){const s=r.q.trim().toLowerCase();return{...r,codes:s?this.#t.codes?.(s).join(",")??"":""}}#P(t,e){return this.#t.fetch({...this.#y(t),page:t.page,pageSize:t.pageSize},{signal:e})}async#k(){const t=this.#i,e=this.#q.next(),r=this.#s.begin();this.#n=!0;try{const s=await this.#P(t,e.signal);if(this.#s.end(r,s),!e.current)return;this.#E(s,t),s.page!==t.page&&this.#a({page:s.page})}catch(s){this.#s.end(r),e.current&&s?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#n=!1)}}#E(t,e){this.#r=!1,this.#o={...t,key:this.#t.key,filtered:this.#K(e)},this.#e=m,this.#w.abort()}#K(t){return!!t.q||this.#t.filters.some(e=>t[e.key])}#b(t){return JSON.stringify([this.#t.key,this.#y(t)])}#$="";get#h(){return this.#$}set#h(t){const e=this.#$;this.#$=t,n(this,"#countingKey",e,t)}async#O(t){const e=this.#i,r=this.#b(e);if(this.#e.sig===r&&this.#e.byKey[t])return;const s=this.#w.next();this.#h=t;try{const a=await this.#t.counts(t,this.#y(e),{signal:s.signal});if(!s.current||this.#b(this.#i)!==r)return;const o=this.#e.sig===r?this.#e.byKey:{};this.#e={sig:r,byKey:{...o,[t]:a}}}catch(a){s.current&&K.reportError(a)}finally{s.current&&(this.#h="")}}#x(t,e){const r=this.#e.sig===this.#b(e)?this.#e.byKey:{};return t.filters.map(s=>{const a=r[s.key],o=[{value:"",label:s.all()},...s.options()];return{key:s.key,label:s.all(),value:e[s.key],counting:this.#h===s.key&&!a,options:a?o.map(i=>({...i,count:i.value===""?a.all:a.values[i.value]??0})):o}})}render(){const t=this.#t;if(!t)return w;const e=this.#i,r=this.#o.key===t.key,s=r?this.#o:d,a=t.label(),o=this.#r?!1:r?s.total===0&&!s.filtered:!this.#K(e);return f`
      <effwerk-tabs label=${h("Records")} .tabs=${l().map(i=>({key:i.key,label:i.label()}))} selected=${t.key}
        @effwerk-change=${i=>{i.stopPropagation(),this.#z(i.detail.value)}}></effwerk-tabs>
      ${$(t.key,f`<effwerk-table-card role="tabpanel" aria-label=${a} ?blank=${o}>
        ${this.#s.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${s.total}
          searchable
          search=${e.q}
          .groups=${this.#x(t,e)}
          @effwerk-change=${i=>{i.stopPropagation(),this.#a({[i.detail.key]:i.detail.value})}}
          @effwerk-group-open=${i=>{i.stopPropagation(),this.#O(i.detail.key)}}
          @effwerk-search=${i=>{i.stopPropagation(),this.#a({q:i.detail.value})}}
        ></effwerk-filter>
        ${this.#m.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#m.name}
          stack=${this.#m.stack}
          aria-label=${a}
          row-key=${t.rowKey??"id"}
          page-size=${e.pageSize}
          .pageSizes=${c}
          .page=${s.page}
          .total=${s.total}
          ?busy=${this.#n}
          failed=${x(this.#r,s.list.length>0)}
          @effwerk-retry=${i=>{i.stopPropagation(),this.#k()}}
          empty-text=${r?s.filtered?h("No matching records"):t.empty():h("Loading data…")}
          ?clear-filters=${r&&s.filtered}
          @effwerk-clear-filters=${i=>{i.stopPropagation(),this.#a({q:"",...Object.fromEntries(this.#t.filters.map(y=>[y.key,""]))})}}
          .columns=${t.columns}
          .rows=${s.list}
          .cell=${t.cellOf}
          .rowActions=${t.actions??null}
          @effwerk-page-change=${i=>{i.stopPropagation(),this.#a({page:i.detail.page,pageSize:i.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>`)}`}}customElements.get("printers-service-records")||customElements.define("printers-service-records",I);export{I as PrintersServiceRecords};
