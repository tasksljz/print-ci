/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as y,css as w,html as h}from"../../lit.js";import{tokens as $}from"../../components/theme.js";import{stateChanged as u}from"../../utils/state.js";import{latest as x}from"../../utils/latest.js";import{Lifetime as L}from"../../utils/lifetime.js";import{source as v,subscribe as P,unsubscribe as S}from"../../utils/i18n.js";import*as f from"../../service/events.js";import*as p from"../../service/router.js";import{TableView as N}from"../../service/tableview.js";import{ColumnPrefs as T}from"../../service/columnprefs.js";import{COLUMN_TEXTS as C}from"./service/printerscolumntexts.js";import{StaleWatch as q}from"../../service/stalewatch.js";import{label as c}from"./service/printersenums.js";import{COLORANT_LABEL as E,FAILURE_LABEL as A,SUPPLIES_STATUS_LABEL as R,SUPPLY_TYPE_LABEL as d}from"./service/printerslabels.js";import{deviceReportText as U,loadFailedText as _,lowText as O,percentText as B}from"./service/printersformat.js";import*as m from"./printers-supplies/suppliesapi.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const i=v("printers"),g=[{key:"printerName",get label(){return i("Printer")},width:"1fr",stack:"title"},{key:"description",get label(){return i("Supply")},width:"1fr",stack:"sub"},{key:"type",get label(){return i("Type")},width:"140px"},{key:"colorant",get label(){return i("Colour")},width:"90px"},{key:"percent",get label(){return i("Remaining")},width:"200px",align:"end",stack:"key"},{key:"at",get label(){return i("Read at")},width:"170px",type:"datetime"}];function k(n,e){return n.key==="description"?e.index!==null?e.description||c(d,e.type):e.deviceReports?.length?U(e.deviceReports):c(R,e.status):n.key==="type"?e.type?c(d,e.type):"":n.key==="colorant"?e.colorant?c(E,e.colorant):"":n.key==="percent"?e.index===null?"":e.low?h`<strong>${O(e)}</strong>`:B(e):e?.[n.key]??""}const b=n=>n.low?0:Number.isInteger(n.percent)?1:n.index!==null?2:3;function I(n,e){return b(n)-b(e)||(n.percent??0)-(e.percent??0)||n.printerName.localeCompare(e.printerName)||(n.index??0)-(e.index??0)}class M extends y{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[$,w`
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
    `];#l={list:[],sources:[],threshold:15,loaded:!1};get#e(){return this.#l}set#e(e){const t=this.#l;this.#l=e,u(this,"#data",t,e)}#o=!1;get#i(){return this.#o}set#i(e){const t=this.#o;this.#o=e,u(this,"#loading",t,e)}#a=!1;get#r(){return this.#a}set#r(e){const t=this.#a;this.#a=e,u(this,"#failed",t,e)}#p=new L;#m=x(()=>this.#p.signal);#c=null;#t=new q(this,{load:e=>m.list({signal:e}),signature:e=>JSON.stringify(e.list),reload:()=>this.#h()});#s=new N(this,"printers.supplies");#n=new T(this,{module:"printers",table:"printers.supplies",texts:C});constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),P(this),this.#p.start();const e=[f.on("printers.changed",()=>this.#t.check()),f.on("sys.reconnected",()=>this.#t.check())];this.#c=()=>{for(const t of e)t()},this.#h()}disconnectedCallback(){super.disconnectedCallback(),S(this),this.#p.stop(),this.#c?.(),this.#c=null}willUpdate(e){e.has("route")&&this.route?.segments?.length&&p.replace(p.layerHref([],this.route.query))}async#h(){const e=this.#m.next(),t=this.#t.begin();this.#i=!0;try{const r=await m.list({signal:e.signal});if(this.#t.end(t,r),!e.current)return;this.#r=!1,this.#e={...r,list:[...r.list].sort(I),loaded:!0}}catch(r){this.#t.end(t),e.current&&r?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#i=!1)}}get#u(){const e=this.route?.query;return{printer:e?.get("printer")??"",low:e?.get("low")==="1"?"1":"",q:e?.get("q")??""}}#f(e){const t={...this.#u,...e};p.replace(p.layerHref([],{printer:t.printer||null,low:t.low||null,q:t.q||null}))}#g(e){e.target===e.currentTarget&&(e.stopPropagation(),p.closeTo(this.base))}#d(e,t=null){const r=e.q.trim().toLowerCase();return this.#e.list.filter(o=>t!=="printer"&&e.printer&&o.printerName!==e.printer||t!=="low"&&e.low&&!o.low?!1:r?[o.printerName,o.description,o.colorant,o.sourceName].some(l=>String(l??"").toLowerCase().includes(r)):!0)}get#k(){const e=this.#u,t=this.#d(e,"low"),r=new Map(this.#e.list.map(l=>[l.printerName,0]));e.printer&&!r.has(e.printer)&&r.set(e.printer,0);const o=this.#d(e,"printer");for(const l of o)r.set(l.printerName,r.get(l.printerName)+1);return[{key:"printer",label:i("Printer"),value:e.printer,searchable:!0,options:[{value:"",label:i("All printers"),count:o.length},...[...r].sort(([l],[a])=>l.localeCompare(a)).map(([l,a])=>({value:l,label:l,count:a}))]},{key:"low",label:i("All supplies"),value:e.low,options:[{value:"",label:i("All supplies"),count:t.length},{value:"1",label:i("Running low (≤ @{n}% or reported by the device)",{n:this.#e.threshold}),color:"orange",count:t.filter(l=>l.low).length}]}]}render(){const e=this.#u,t=this.#e,r=this.#d(e),o=!!(e.printer||e.low||e.q),l=this.#r?!1:t.loaded?t.list.length===0&&!o:!o,a=t.sources.filter(s=>!s.ok);return h`
      <effwerk-page open level="1" width="1100" icon="/modules/printers/water_drop.svg" heading=${i("Printing supplies")} @effwerk-close=${s=>this.#g(s)}>
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${s=>{s.stopPropagation(),this.#n.open(this.#s.stacked)}}
        flat ?blank=${l}>
        ${this.#t.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${r.length}
          searchable
          search=${e.q}
          .groups=${this.#k}
          @effwerk-change=${s=>{s.stopPropagation(),this.#f({[s.detail.key]:s.detail.value})}}
          @effwerk-search=${s=>{s.stopPropagation(),this.#f({q:s.detail.value})}}
        ></effwerk-filter>
        ${this.#s.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#s.name}
          stack=${this.#s.stack}
          ?stack-compact=${this.#n.compact}
          aria-label=${i("Printing supplies")}
          ?busy=${this.#i}
          failed=${_(this.#r,r.length>0)}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#h()}}
          empty-text=${t.loaded?i(o?"No matching supplies":"No printers found"):i("Loading data…")}
          ?clear-filters=${t.loaded&&o}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#f({printer:"",low:"",q:""})}}
          .columns=${this.#n.columns(g,this.#s.stacked)}
          .rows=${r}
          .cell=${k}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#n.panel(g,{sample:r?.[0]??null,cell:k})}
      ${a.length?h`<p class="note" role="note">${i("The print service cannot be reached, printer states are not shown: @{reason}",{reason:a.map(s=>c(A,s.error)).join("; ")})}</p>`:""}
      </effwerk-page>
    `}}customElements.get("printers-supplies")||customElements.define("printers-supplies",M);export{M as PrintersSupplies};
