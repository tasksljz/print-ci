/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as w,css as $,html as f}from"../../lit.js";import{tokens as x}from"../../components/theme.js";import{stateChanged as d}from"../../utils/state.js";import{latest as L}from"../../utils/latest.js";import{Lifetime as P}from"../../utils/lifetime.js";import{locale as S,source as C,subscribe as N,unsubscribe as T}from"../../utils/i18n.js";import*as m from"../../service/events.js";import*as c from"../../service/router.js";import{TableView as q}from"../../service/tableview.js";import{ColumnPrefs as A}from"../../service/columnprefs.js";import{COLUMN_TEXTS as E}from"./service/printerscolumntexts.js";import{StaleWatch as R}from"../../service/stalewatch.js";import{label as u}from"./service/printersenums.js";import{COLORANT_LABEL as U,FAILURE_LABEL as _,SUPPLIES_STATUS_LABEL as O,SUPPLY_TYPE_LABEL as g}from"./service/printerslabels.js";import{deviceReportText as B,loadFailedText as I,lowText as M,percentText as F}from"./service/printersformat.js";import*as b from"./printers-supplies/suppliesapi.js";import"../../components/effwerk-page.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";const s=C("printers"),k=[{key:"printerName",get label(){return s("Printer")},width:"1fr",stack:"title"},{key:"description",get label(){return s("Supply")},width:"1fr",stack:"sub"},{key:"type",get label(){return s("Type")},width:"140px"},{key:"colorant",get label(){return s("Colour")},width:"90px"},{key:"percent",get label(){return s("Remaining")},width:"200px",align:"end",stack:"key"},{key:"at",get label(){return s("Read at")},width:"170px",type:"datetime"}];function y(n,e){return n.key==="description"?e.index!==null?e.description||u(g,e.type):e.deviceReports?.length?B(e.deviceReports):u(O,e.status):n.key==="type"?e.type?u(g,e.type):"":n.key==="colorant"?e.colorant?u(U,e.colorant):"":n.key==="percent"?e.index===null?"":e.low?f`<strong>${M(e)}</strong>`:F(e):e?.[n.key]??""}const v=n=>n.low?0:Number.isInteger(n.percent)?1:n.index!==null?2:3;function H(n,e){return v(n)-v(e)||(n.percent??0)-(e.percent??0)||n.printerName.localeCompare(e.printerName)||(n.index??0)-(e.index??0)}class V extends w{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[x,$`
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
    `];#o={list:[],sources:[],threshold:15,loaded:!1};get#e(){return this.#o}set#e(e){const t=this.#o;this.#o=e,d(this,"#data",t,e)}#a=!1;get#i(){return this.#a}set#i(e){const t=this.#a;this.#a=e,d(this,"#loading",t,e)}#p=!1;get#r(){return this.#p}set#r(e){const t=this.#p;this.#p=e,d(this,"#failed",t,e)}#c=new P;#b=L(()=>this.#c.signal);#u=null;#t=new R(this,{load:e=>b.list({signal:e}),signature:e=>JSON.stringify(e.list),reload:()=>this.#h()});#s=new q(this,"printers.supplies");#l=new A(this,{module:"printers",table:"printers.supplies",texts:E});constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),N(this),this.#c.start();const e=[m.on("printers.changed",()=>this.#t.check()),m.on("sys.reconnected",()=>this.#t.check())];this.#u=()=>{for(const t of e)t()},this.#h()}disconnectedCallback(){super.disconnectedCallback(),T(this),this.#c.stop(),this.#u?.(),this.#u=null}willUpdate(e){e.has("route")&&this.route?.segments?.length&&c.replace(c.layerHref([],this.route.query))}async#h(){const e=this.#b.next(),t=this.#t.begin();this.#i=!0;try{const i=await b.list({signal:e.signal});if(this.#t.end(t,i),!e.current)return;this.#r=!1,this.#e={...i,list:[...i.list].sort(H),loaded:!0}}catch(i){this.#t.end(t),e.current&&i?.name!=="AbortError"&&(this.#r=!0)}finally{e.current&&(this.#i=!1)}}get#f(){const e=this.route?.query;return{printer:e?.get("printer")??"",server:e?.get("server")??"",low:e?.get("low")==="1"?"1":"",q:e?.get("q")??""}}#d(e){const t={...this.#f,...e};c.replace(c.layerHref([],{printer:t.printer||null,server:t.server||null,low:t.low||null,q:t.q||null}))}#k(e){e.target===e.currentTarget&&(e.stopPropagation(),c.closeTo(this.base))}#n(e,t=null){const i=e.q.trim().toLowerCase();return this.#e.list.filter(o=>t!=="printer"&&e.printer&&o.printerName!==e.printer||t!=="low"&&e.low&&!o.low||t!=="server"&&e.server&&o.serverCode!==e.server?!1:i?[o.printerName,o.description,o.colorant,o.sourceName].some(a=>String(a??"").toLowerCase().includes(i)):!0)}get#y(){const e=this.#f,t=this.#n(e,"low"),i=new Map(this.#e.list.map(l=>[l.printerName,0]));e.printer&&!i.has(e.printer)&&i.set(e.printer,0);const o=this.#n(e,"printer");for(const l of o)i.set(l.printerName,i.get(l.printerName)+1);const a=[{key:"printer",label:s("Printer"),value:e.printer,searchable:!0,options:[{value:"",label:s("All printers"),count:o.length},...[...i].sort(([l],[r])=>l.localeCompare(r)).map(([l,r])=>({value:l,label:l,count:r}))]},{key:"low",label:s("All supplies"),value:e.low,options:[{value:"",label:s("All supplies"),count:t.length},{value:"1",label:s("Running low (≤ @{n}% or reported by the device)",{n:this.#e.threshold}),color:"orange",count:t.filter(l=>l.low).length}]}];if(this.#g){const l=this.#n(e,"server"),r=new Intl.Collator(S());a.splice(1,0,{key:"server",label:s("All print servers"),value:e.server,options:[{value:"",label:s("All print servers"),count:l.length},...this.#e.sources.map(p=>({value:p.code,label:p.name,count:l.filter(h=>h.serverCode===p.code).length})).sort((p,h)=>r.compare(p.label,h.label))]})}return a}get#m(){return this.#g?[...k,{key:"sourceName",label:s("Print server"),width:"140px"}]:k}get#g(){return this.#e.sources.length>1}render(){const e=this.#f,t=this.#e,i=this.#n(e),o=!!(e.printer||e.server||e.low||e.q),a=this.#r?!1:t.loaded?t.list.length===0&&!o:!o,l=t.sources.filter(r=>!r.ok);return f`
      <effwerk-page open level="1" width="1100" icon="/modules/printers/water_drop.svg" heading=${s("Printing supplies")} @effwerk-close=${r=>this.#k(r)}>
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${r=>{r.stopPropagation(),this.#l.open(this.#s.stacked)}}
        flat ?blank=${a}>
        ${this.#t.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${i.length}
          searchable
          search=${e.q}
          .groups=${this.#y}
          @effwerk-change=${r=>{r.stopPropagation(),this.#d({[r.detail.key]:r.detail.value})}}
          @effwerk-search=${r=>{r.stopPropagation(),this.#d({q:r.detail.value})}}
        ></effwerk-filter>
        ${this.#s.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#s.name}
          stack=${this.#s.stack}
          ?stack-compact=${this.#l.compact}
          aria-label=${s("Printing supplies")}
          ?busy=${this.#i}
          failed=${I(this.#r,i.length>0)}
          @effwerk-retry=${r=>{r.stopPropagation(),this.#h()}}
          empty-text=${t.loaded?s(o?"No matching supplies":"No printers found"):s("Loading data…")}
          ?clear-filters=${t.loaded&&o}
          @effwerk-clear-filters=${r=>{r.stopPropagation(),this.#d({printer:"",server:"",low:"",q:""})}}
          .columns=${this.#l.columns(this.#m,this.#s.stacked)}
          .rows=${i}
          .cell=${y}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#l.panel(this.#m,{sample:i?.[0]??null,cell:y})}
      ${l.length?f`<p class="note" role="note">${s("The print service cannot be reached, printer states are not shown: @{reason}",{reason:l.map(r=>u(_,r.error)).join("; ")})}</p>`:""}
      </effwerk-page>
    `}}customElements.get("printers-supplies")||customElements.define("printers-supplies",V);export{V as PrintersSupplies};
