/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as k,css as b,html as f,keyed as $,nothing as w}from"../../../lit.js";import{tokens as S}from"../../../components/theme.js";import{stateChanged as n}from"../../../utils/state.js";import{latest as p}from"../../../utils/latest.js";import{Lifetime as v}from"../../../utils/lifetime.js";import{source as z,subscribe as P,unsubscribe as E}from"../../../utils/i18n.js";import*as O from"../../../service/api.js";import*as u from"../../../service/events.js";import*as g from"../../../service/router.js";import{StaleWatch as K}from"../../../service/stalewatch.js";import{TableView as q}from"../../../service/tableview.js";import{ColumnPrefs as x}from"../../../service/columnprefs.js";import{COLUMN_TEXTS as C}from"../service/printerscolumntexts.js";import{loadFailedText as L}from"../service/printersformat.js";import{kindOf as N,visibleKinds as l}from"./recordkinds.js";import"../../../components/effwerk-tabs.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-table-card.js";import{EffwerkTable as T}from"../../../components/effwerk-table.js";const c=z("printers"),h=[20,50,100],_=20,I=1e4,d=Object.freeze({key:null,list:[],total:0,page:1,filtered:!1}),m=Object.freeze({sig:null,byKey:{}});class j extends k{static properties={route:{attribute:!1},stamp:{attribute:!1}};static styles=[S,b`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `];#p=d;get#l(){return this.#p}set#l(t){const e=this.#p;this.#p=t,n(this,"#data",e,t)}#u=!1;get#c(){return this.#u}set#c(t){const e=this.#u;this.#u=t,n(this,"#loading",e,t)}#g=!1;get#r(){return this.#g}set#r(t){const e=this.#g;this.#g=t,n(this,"#failed",e,t)}#d=m;get#e(){return this.#d}set#e(t){const e=this.#d;this.#d=t,n(this,"#counts",e,t)}#h=new v;#q=p(()=>this.#h.signal);#S=p(()=>this.#h.signal);#s=new K(this,{load:t=>this.#E(this.#i,t),signature:t=>JSON.stringify([t.total,t.list]),reload:()=>this.#b(),apply:t=>this.#O(t,this.#i)});#m=null;#y=null;#v=0;#z=T.rememberedPageSize(h)??_;#a=new q(this,"printers.records");#o=new x(this,{module:"printers",table:"printers.records",texts:C});constructor(){super(),this.route=null,this.stamp=0}connectedCallback(){super.connectedCallback(),P(this),this.#h.start();const t=[u.on("printers.changed",()=>{this.#t?.live&&this.#s.check()}),u.on("sys.reconnected",()=>this.#s.check())];this.#y=()=>{for(const e of t)e()},this.#v=setInterval(()=>{this.#t?.live||this.#s.check()},I)}disconnectedCallback(){super.disconnectedCallback(),E(this),this.#h.stop(),this.#y?.(),this.#y=null,clearInterval(this.#v),this.#m=null}get#t(){return N(this.route?.query?.get("tab"))??l()[0]??null}willUpdate(t){if(this.#t){if(t.has("route")){const e=JSON.stringify([this.#t.key,this.#i]);e!==this.#m&&(this.#m=e,this.#b())}t.has("stamp")&&t.get("stamp")!==void 0&&this.#s.check()}}get#i(){const t=this.route?.query,e=a=>Number.parseInt(a??"",10)>0?Number.parseInt(a,10):0,r={};for(const a of this.#t.filters){const o=t?.get(a.key)??"";r[a.key]=a.options().some(i=>i.value===o)?o:""}const s=e(t?.get("pageSize"));return{...r,q:t?.get("q")??"",page:e(t?.get("page"))||1,pageSize:h.includes(s)?s:this.#z}}#n(t,{keepPage:e=!1}={}){const r={...this.#i,...e?{}:{page:1},...t};this.#P(this.#t.key,{...Object.fromEntries(this.#t.filters.map(s=>[s.key,r[s.key]||null])),q:r.q||null,page:r.page>1?r.page:null,pageSize:r.pageSize!==this.#z?r.pageSize:null})}#P(t,e={}){g.replace(g.layerHref(this.route?.segments??[],{tab:t===l()[0]?.key?null:t,...e}))}#k({page:t,pageSize:e,...r}){const s=r.q.trim().toLowerCase();return{...r,codes:s?this.#t.codes?.(s).join(",")??"":""}}#E(t,e){return this.#t.fetch({...this.#k(t),page:t.page,pageSize:t.pageSize},{signal:e})}async#b(){const t=this.#i,e=this.#q.next(),r=this.#s.begin();this.#c=!0;try{const s=await this.#E(t,e.signal);if(this.#s.end(r,s),!e.current)return;this.#O(s,t),s.page!==t.page&&this.#n({page:s.page})}catch(s){this.#s.end(r),e.current&&s?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#c=!1)}}#O(t,e){this.#r=!1,this.#l={...t,key:this.#t.key,filtered:this.#K(e)},this.#e=m,this.#S.abort()}#K(t){return!!t.q||this.#t.filters.some(e=>t[e.key])}#$(t){return JSON.stringify([this.#t.key,this.#k(t)])}#w="";get#f(){return this.#w}set#f(t){const e=this.#w;this.#w=t,n(this,"#countingKey",e,t)}async#x(t){const e=this.#i,r=this.#$(e);if(this.#e.sig===r&&this.#e.byKey[t])return;const s=this.#S.next();this.#f=t;try{const a=await this.#t.counts(t,this.#k(e),{signal:s.signal});if(!s.current||this.#$(this.#i)!==r)return;const o=this.#e.sig===r?this.#e.byKey:{};this.#e={sig:r,byKey:{...o,[t]:a}}}catch(a){s.current&&O.reportError(a)}finally{s.current&&(this.#f="")}}#C(t,e){const r=this.#e.sig===this.#$(e)?this.#e.byKey:{};return t.filters.map(s=>{const a=r[s.key],o=[{value:"",label:s.all()},...s.options()];return{key:s.key,label:s.all(),value:e[s.key],counting:this.#f===s.key&&!a,options:a?o.map(i=>({...i,count:i.value===""?a.all:a.values[i.value]??0})):o}})}render(){const t=this.#t;if(!t)return w;this.#o.table=`printers.records.${t.key}`;const e=this.#i,r=this.#l.key===t.key,s=r?this.#l:d,a=t.label(),o=this.#r?!1:r?s.total===0&&!s.filtered:!this.#K(e);return f`
      <effwerk-tabs label=${c("Records")} .tabs=${l().map(i=>({key:i.key,label:i.label()}))} selected=${t.key}
        @effwerk-change=${i=>{i.stopPropagation(),this.#P(i.detail.value)}}></effwerk-tabs>
      ${$(t.key,f`<effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${i=>{i.stopPropagation(),this.#o.open(this.#a.stacked)}}
        role="tabpanel" aria-label=${a} ?blank=${o}>
        ${this.#s.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${s.total}
          searchable
          search=${e.q}
          .groups=${this.#C(t,e)}
          @effwerk-change=${i=>{i.stopPropagation(),this.#n({[i.detail.key]:i.detail.value})}}
          @effwerk-group-open=${i=>{i.stopPropagation(),this.#x(i.detail.key)}}
          @effwerk-search=${i=>{i.stopPropagation(),this.#n({q:i.detail.value})}}
        ></effwerk-filter>
        ${this.#a.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#a.name}
          stack=${this.#a.stack}
          ?stack-compact=${this.#o.compact}
          aria-label=${a}
          row-key=${t.rowKey??"id"}
          page-size=${e.pageSize}
          .pageSizes=${h}
          .page=${s.page}
          .total=${s.total}
          ?busy=${this.#c}
          failed=${L(this.#r,s.list.length>0)}
          @effwerk-retry=${i=>{i.stopPropagation(),this.#b()}}
          empty-text=${r?s.filtered?c("No matching records"):t.empty():c("Loading data…")}
          ?clear-filters=${r&&s.filtered}
          @effwerk-clear-filters=${i=>{i.stopPropagation(),this.#n({q:"",...Object.fromEntries(this.#t.filters.map(y=>[y.key,""]))})}}
          .columns=${this.#o.columns(t.columns,this.#a.stacked)}
          .rows=${s.list}
          .cell=${t.cellOf}
          .rowActions=${t.actions??null}
          @effwerk-page-change=${i=>{i.stopPropagation(),this.#n({page:i.detail.page,pageSize:i.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>`)}
      ${this.#o.panel(t.columns,{sample:s.list?.[0]??null,cell:t.cellOf})}`}}customElements.get("printers-service-records")||customElements.define("printers-service-records",j);export{j as PrintersServiceRecords};
