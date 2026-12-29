/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as $,css as w,html as p,keyed as S,nothing as v}from"../../../lit.js";import{tokens as z}from"../../../components/theme.js";import{stateChanged as l}from"../../../utils/state.js";import{latest as u}from"../../../utils/latest.js";import{Lifetime as P}from"../../../utils/lifetime.js";import{source as E,subscribe as O,unsubscribe as K}from"../../../utils/i18n.js";import*as q from"../../../service/api.js";import*as g from"../../../service/events.js";import*as d from"../../../service/router.js";import{StaleWatch as C}from"../../../service/stalewatch.js";import{TableView as x}from"../../../service/tableview.js";import{ColumnPrefs as L}from"../../../service/columnprefs.js";import{COLUMN_TEXTS as N}from"../service/printerscolumntexts.js";import{loadFailedText as T}from"../service/printersformat.js";import{kindOf as _,serverCell as I,serverFilter as j,visibleKinds as h,withServerColumn as A}from"./recordkinds.js";import"../../../components/effwerk-tabs.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-table-card.js";import{EffwerkTable as U}from"../../../components/effwerk-table.js";const c=E("printers"),f=[20,50,100],F=20,J=1e4,m=Object.freeze({key:null,list:[],total:0,page:1,filtered:!1}),y=Object.freeze({sig:null,byKey:{}});class M extends ${static properties={route:{attribute:!1},stamp:{attribute:!1},servers:{attribute:!1}};static styles=[z,w`
      :host {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
    `];#u=m;get#h(){return this.#u}set#h(t){const e=this.#u;this.#u=t,l(this,"#data",e,t)}#g=!1;get#c(){return this.#g}set#c(t){const e=this.#g;this.#g=t,l(this,"#loading",e,t)}#d=!1;get#r(){return this.#d}set#r(t){const e=this.#d;this.#d=t,l(this,"#failed",e,t)}#m=y;get#e(){return this.#m}set#e(t){const e=this.#m;this.#m=t,l(this,"#counts",e,t)}#f=new P;#x=u(()=>this.#f.signal);#z=u(()=>this.#f.signal);#s=new C(this,{load:t=>this.#K(this.#i,t),signature:t=>JSON.stringify([t.total,t.list]),reload:()=>this.#w(),apply:t=>this.#q(t,this.#i)});#y=null;#k=null;#P=0;#E=U.rememberedPageSize(f)??F;#a=new x(this,"printers.records");#o=new L(this,{module:"printers",table:"printers.records",texts:N});constructor(){super(),this.route=null,this.stamp=0,this.servers=[]}connectedCallback(){super.connectedCallback(),O(this),this.#f.start();const t=[g.on("printers.changed",()=>{this.#t?.live&&this.#s.check()}),g.on("sys.reconnected",()=>this.#s.check())];this.#k=()=>{for(const e of t)e()},this.#P=setInterval(()=>{this.#t?.live||this.#s.check()},J)}disconnectedCallback(){super.disconnectedCallback(),K(this),this.#f.stop(),this.#k?.(),this.#k=null,clearInterval(this.#P),this.#y=null}get#t(){return _(this.route?.query?.get("tab"))??h()[0]??null}get#b(){return(this.servers?.length??0)>1}get#n(){return this.#b?[j(this.servers),...this.#t.filters]:this.#t.filters}willUpdate(t){if(this.#t){if(t.has("route")||t.has("servers")){const e=JSON.stringify([this.#t.key,this.#i]);e!==this.#y&&(this.#y=e,this.#w())}t.has("stamp")&&t.get("stamp")!==void 0&&this.#s.check()}}get#i(){const t=this.route?.query,e=a=>Number.parseInt(a??"",10)>0?Number.parseInt(a,10):0,i={};for(const a of this.#n){const o=t?.get(a.key)??"";i[a.key]=a.options().some(n=>n.value===o)?o:""}const s=e(t?.get("pageSize"));return{...i,q:t?.get("q")??"",page:e(t?.get("page"))||1,pageSize:f.includes(s)?s:this.#E}}#l(t,{keepPage:e=!1}={}){const i={...this.#i,...e?{}:{page:1},...t};this.#O(this.#t.key,{...Object.fromEntries(this.#n.map(s=>[s.key,i[s.key]||null])),q:i.q||null,page:i.page>1?i.page:null,pageSize:i.pageSize!==this.#E?i.pageSize:null})}#O(t,e={}){d.replace(d.layerHref(this.route?.segments??[],{tab:t===h()[0]?.key?null:t,...e}))}#$({page:t,pageSize:e,...i}){const s=i.q.trim().toLowerCase();return{...i,codes:s?this.#t.codes?.(s).join(",")??"":""}}#K(t,e){return this.#t.fetch({...this.#$(t),page:t.page,pageSize:t.pageSize},{signal:e})}async#w(){const t=this.#i,e=this.#x.next(),i=this.#s.begin();this.#c=!0;try{const s=await this.#K(t,e.signal);if(this.#s.end(i,s),!e.current)return;this.#q(s,t),s.page!==t.page&&this.#l({page:s.page})}catch(s){this.#s.end(i),e.current&&s?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#c=!1)}}#q(t,e){this.#r=!1,this.#h={...t,key:this.#t.key,filtered:this.#C(e)},this.#e=y,this.#z.abort()}#C(t){return!!t.q||this.#n.some(e=>t[e.key])}#S(t){return JSON.stringify([this.#t.key,this.#$(t)])}#v="";get#p(){return this.#v}set#p(t){const e=this.#v;this.#v=t,l(this,"#countingKey",e,t)}async#L(t){const e=this.#i,i=this.#S(e);if(!this.#t.counts||this.#e.sig===i&&this.#e.byKey[t])return;const s=this.#z.next();this.#p=t;try{const a=await this.#t.counts(t,this.#$(e),{signal:s.signal});if(!s.current||this.#S(this.#i)!==i)return;const o=this.#e.sig===i?this.#e.byKey:{};this.#e={sig:i,byKey:{...o,[t]:a}}}catch(a){s.current&&q.reportError(a)}finally{s.current&&(this.#p="")}}#N(t,e){const i=this.#e.sig===this.#S(e)?this.#e.byKey:{};return this.#n.map(s=>{const a=i[s.key],o=[{value:"",label:s.all()},...s.options()];return{key:s.key,label:s.all(),value:e[s.key],counting:this.#p===s.key&&!a,options:a?o.map(n=>({...n,count:n.value===""?a.all:a.values[n.value]??0})):o}})}render(){const t=this.#t;if(!t)return v;this.#o.table=`printers.records.${t.key}`;const e=this.#i,i=this.#h.key===t.key,s=i?this.#h:m,a=t.label(),o=this.#b?A(t.columns):t.columns,n=this.#b?I(t.cellOf):t.cellOf,k=this.#r?!1:i?s.total===0&&!s.filtered:!this.#C(e);return p`
      <effwerk-tabs label=${c("Records")} .tabs=${h().map(r=>({key:r.key,label:r.label()}))} selected=${t.key}
        @effwerk-change=${r=>{r.stopPropagation(),this.#O(r.detail.value)}}></effwerk-tabs>
      ${S(t.key,p`<effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${r=>{r.stopPropagation(),this.#o.open(this.#a.stacked)}}
        role="tabpanel" aria-label=${a} ?blank=${k}>
        ${this.#s.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${s.total}
          searchable
          search=${e.q}
          .groups=${this.#N(t,e)}
          @effwerk-change=${r=>{r.stopPropagation(),this.#l({[r.detail.key]:r.detail.value})}}
          @effwerk-group-open=${r=>{r.stopPropagation(),this.#L(r.detail.key)}}
          @effwerk-search=${r=>{r.stopPropagation(),this.#l({q:r.detail.value})}}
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
          .pageSizes=${f}
          .page=${s.page}
          .total=${s.total}
          ?busy=${this.#c}
          failed=${T(this.#r,s.list.length>0)}
          @effwerk-retry=${r=>{r.stopPropagation(),this.#w()}}
          empty-text=${i?s.filtered?c("No matching records"):t.empty():c("Loading data…")}
          ?clear-filters=${i&&s.filtered}
          @effwerk-clear-filters=${r=>{r.stopPropagation(),this.#l({q:"",...Object.fromEntries(this.#n.map(b=>[b.key,""]))})}}
          .columns=${this.#o.columns(o,this.#a.stacked)}
          .rows=${s.list}
          .cell=${n}
          .rowActions=${t.actions??null}
          @effwerk-page-change=${r=>{r.stopPropagation(),this.#l({page:r.detail.page,pageSize:r.detail.pageSize},{keepPage:!0})}}
        ></effwerk-table>
      </effwerk-table-card>`)}
      ${this.#o.panel(o,{sample:s.list?.[0]??null,cell:n})}`}}customElements.get("printers-service-records")||customElements.define("printers-service-records",M);export{M as PrintersServiceRecords};
