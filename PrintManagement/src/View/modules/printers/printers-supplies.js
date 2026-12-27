/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as k,css as b,html as h}from"../../lit.js";import{tokens as y}from"../../components/theme.js";import{stateChanged as u}from"../../utils/state.js";import{latest as w}from"../../utils/latest.js";import{Lifetime as $}from"../../utils/lifetime.js";import{source as x,subscribe as L,unsubscribe as v}from"../../utils/i18n.js";import*as f from"../../service/events.js";import*as p from"../../service/router.js";import{TableView as S}from"../../service/tableview.js";import{StaleWatch as P}from"../../service/stalewatch.js";import{label as c}from"./service/printersenums.js";import{COLORANT_LABEL as N,FAILURE_LABEL as T,SUPPLIES_STATUS_LABEL as q,SUPPLY_TYPE_LABEL as d}from"./service/printerslabels.js";import{deviceReportText as C,loadFailedText as E,lowText as A,percentText as R}from"./service/printersformat.js";import*as g from"./printers-supplies/suppliesapi.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const i=x("printers"),U=[{key:"printerName",get label(){return i("Printer")},width:"1fr",stack:"title"},{key:"description",get label(){return i("Supply")},width:"1fr",stack:"sub"},{key:"type",get label(){return i("Type")},width:"140px"},{key:"colorant",get label(){return i("Colour")},width:"90px"},{key:"percent",get label(){return i("Remaining")},width:"200px",align:"end",stack:"key"},{key:"at",get label(){return i("Read at")},width:"170px",type:"datetime"}];function _(n,e){return n.key==="description"?e.index!==null?e.description||c(d,e.type):e.deviceReports?.length?C(e.deviceReports):c(q,e.status):n.key==="type"?e.type?c(d,e.type):"":n.key==="colorant"?e.colorant?c(N,e.colorant):"":n.key==="percent"?e.index===null?"":e.low?h`<strong>${A(e)}</strong>`:R(e):e?.[n.key]??""}const m=n=>n.low?0:Number.isInteger(n.percent)?1:n.index!==null?2:3;function B(n,e){return m(n)-m(e)||(n.percent??0)-(e.percent??0)||n.printerName.localeCompare(e.printerName)||(n.index??0)-(e.index??0)}class O extends k{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[y,b`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }

      .note {
        margin: 0;
        color: var(--effwerk-orange);
        font-size: 14px;
        line-height: 20px;
      }
    `];#s={list:[],sources:[],threshold:15,loaded:!1};get#e(){return this.#s}set#e(e){const t=this.#s;this.#s=e,u(this,"#data",t,e)}#n=!1;get#i(){return this.#n}set#i(e){const t=this.#n;this.#n=e,u(this,"#loading",t,e)}#l=!1;get#r(){return this.#l}set#r(e){const t=this.#l;this.#l=e,u(this,"#failed",t,e)}#o=new $;#d=w(()=>this.#o.signal);#a=null;#t=new P(this,{load:e=>g.list({signal:e}),signature:e=>JSON.stringify(e.list),reload:()=>this.#c()});#p=new S(this,"printers.supplies");constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),L(this),this.#o.start();const e=[f.on("printers.changed",()=>this.#t.check()),f.on("sys.reconnected",()=>this.#t.check())];this.#a=()=>{for(const t of e)t()},this.#c()}disconnectedCallback(){super.disconnectedCallback(),v(this),this.#o.stop(),this.#a?.(),this.#a=null}willUpdate(e){e.has("route")&&this.route?.segments?.length&&p.replace(p.layerHref([],this.route.query))}async#c(){const e=this.#d.next(),t=this.#t.begin();this.#i=!0;try{const r=await g.list({signal:e.signal});if(this.#t.end(t,r),!e.current)return;this.#r=!1,this.#e={...r,list:[...r.list].sort(B),loaded:!0}}catch(r){this.#t.end(t),e.current&&r?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#i=!1)}}get#h(){const e=this.route?.query;return{printer:e?.get("printer")??"",low:e?.get("low")==="1"?"1":"",q:e?.get("q")??""}}#u(e){const t={...this.#h,...e};p.replace(p.layerHref([],{printer:t.printer||null,low:t.low||null,q:t.q||null}))}#g(e){e.target===e.currentTarget&&(e.stopPropagation(),p.closeTo(this.base))}#f(e,t=null){const r=e.q.trim().toLowerCase();return this.#e.list.filter(o=>t!=="printer"&&e.printer&&o.printerName!==e.printer||t!=="low"&&e.low&&!o.low?!1:r?[o.printerName,o.description,o.colorant,o.sourceName].some(l=>String(l??"").toLowerCase().includes(r)):!0)}get#m(){const e=this.#h,t=this.#f(e,"low"),r=new Map(this.#e.list.map(l=>[l.printerName,0]));e.printer&&!r.has(e.printer)&&r.set(e.printer,0);const o=this.#f(e,"printer");for(const l of o)r.set(l.printerName,r.get(l.printerName)+1);return[{key:"printer",label:i("Printer"),value:e.printer,searchable:!0,options:[{value:"",label:i("All printers"),count:o.length},...[...r].sort(([l],[a])=>l.localeCompare(a)).map(([l,a])=>({value:l,label:l,count:a}))]},{key:"low",label:i("All supplies"),value:e.low,options:[{value:"",label:i("All supplies"),count:t.length},{value:"1",label:i("Running low (≤ @{n}% or reported by the device)",{n:this.#e.threshold}),color:"orange",count:t.filter(l=>l.low).length}]}]}render(){const e=this.#h,t=this.#e,r=this.#f(e),o=!!(e.printer||e.low||e.q),l=this.#r?!1:t.loaded?t.list.length===0&&!o:!o,a=t.sources.filter(s=>!s.ok);return h`
      <effwerk-page open level="1" width="1100" icon="/modules/printers/water_drop.svg" heading=${i("Printing supplies")} @effwerk-close=${s=>this.#g(s)}>
      <effwerk-table-card flat ?blank=${l}>
        ${this.#t.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${r.length}
          searchable
          search=${e.q}
          .groups=${this.#m}
          @effwerk-change=${s=>{s.stopPropagation(),this.#u({[s.detail.key]:s.detail.value})}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#u({q:s.detail.value})}}
        ></effwerk-filter>
        ${this.#p.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#p.name}
          stack=${this.#p.stack}
          aria-label=${i("Printing supplies")}
          ?busy=${this.#i}
          failed=${E(this.#r,r.length>0)}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#c()}}
          empty-text=${t.loaded?i(o?"No matching supplies":"No printers found"):i("Loading data…")}
          ?clear-filters=${t.loaded&&o}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#u({printer:"",low:"",q:""})}}
          .columns=${U}
          .rows=${r}
          .cell=${_}
        ></effwerk-table>
      </effwerk-table-card>
      ${a.length?h`<p class="note" role="note">${i("The print service cannot be reached, printer states are not shown: @{reason}",{reason:a.map(s=>c(T,s.error)).join("; ")})}</p>`:""}
      </effwerk-page>
    `}}customElements.get("printers-supplies")||customElements.define("printers-supplies",O);export{O as PrintersSupplies};
