/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as L,css as P,html as u,nothing as h}from"../../lit.js";import{tokens as E}from"../../components/theme.js";import{stateChanged as f}from"../../utils/state.js";import{latest as I}from"../../utils/latest.js";import{source as N,subscribe as T,unsubscribe as O}from"../../utils/i18n.js";import*as v from"../../service/events.js";import*as c from"../../service/router.js";import{TableView as q}from"../../service/tableview.js";import{ColumnPrefs as A}from"../../service/columnprefs.js";import{COLUMN_TEXTS as M}from"./service/printerscolumntexts.js";import{StaleWatch as R}from"../../service/stalewatch.js";import*as d from"../../service/session.js";import{label as k}from"./service/printersenums.js";import{FAILURE_LABEL as U,STATE_LABEL as y}from"./service/printerslabels.js";import{conditionsText as _,dot as j,loadFailedText as K,percentText as B,supplyName as D}from"./service/printersformat.js";import*as w from"./printers-overview/overviewapi.js";import*as F from"./printers-overview/registryapi.js";import{mergedStatus as Q}from"./service/printerstatus.js";import"./printers-overview/printers-printer-detail.js";import"./printers-overview/printers-printer-panel.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";import"../../components/effwerk-button.js";const n=N("printers"),V=3e4,$=["error","offline"],z=[{key:"name",get label(){return n("Printer")},width:"1fr",min:"220px",stack:"title",subText:l=>l.purpose??""},{key:"state",get label(){return n("Status")},width:"240px",stack:"tag"},{key:"device",get label(){return n("Device")},width:"180px"},{key:"conditions",get label(){return n("Current conditions")},width:"160px"},{key:"supply",get label(){return n("Supplies")},width:"160px"}],G={key:"sourceName",get label(){return n("Monitor")},width:"120px"};function x(l,e,t){if(l.key==="state"){const i=Q(e,t);return i?u`${j(i.color)} ${i.text}`:""}return l.key==="conditions"?_(e.conditions,e.alerts):l.key==="device"?e.mon?e.deviceLabel:"":l.key==="supply"?e.lowestSupply?`${D(e.lowestSupply)} ${B(e.lowestSupply)}`:"":e?.[l.key]??""}function S(l,e){const t=new Map;for(const s of e)t.has(s.name.toLowerCase())||t.set(s.name.toLowerCase(),s);const i=new Set,r=[];for(const s of l??[]){const a=t.get(s.printerName.toLowerCase())??null;a&&i.add(a),r.push({...a??{state:"unknown",conditions:[],siblings:[],deviceLabel:"",deviceKey:"",purpose:null,lowestSupply:null},key:`name:${s.printerName}`,name:s.printerName,reg:s,mon:a})}for(const s of e)i.has(s)||r.push({...s,key:`device:${s.key}`,reg:null,mon:s});return r}class H extends L{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[E,P`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      .notice {
        order: -1;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        margin: 0;
        padding: 12px 16px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        color: var(--effwerk-red);
        font-size: 14px;
        line-height: 20px;
      }

      /* 探测到本机的打印服务：是提示，不是错误 */
      .notice.info {
        color: var(--effwerk-blue);
      }
    `];#l={list:[],sources:[],registry:null,gatewayError:null,loaded:!1};get#e(){return this.#l}set#e(e){const t=this.#l;this.#l=e,f(this,"#data",t,e)}#c=!1;get#o(){return this.#c}set#o(e){const t=this.#c;this.#c=e,f(this,"#loading",t,e)}#u=!1;get#r(){return this.#u}set#r(e){const t=this.#u;this.#u=e,f(this,"#failed",t,e)}#d=null;get#s(){return this.#d}set#s(e){const t=this.#d;this.#d=e,f(this,"#detected",t,e)}#w=I(()=>this.signal);#p=null;#g=null;#t=new R(this,{load:e=>this.#y(e),signature:e=>JSON.stringify(e),reload:()=>this.#n(),apply:e=>this.#b(e)});#i=new q(this,"printers.overview");#a=new A(this,{module:"printers",table:"printers.overview",texts:M});constructor(){super(),this.route=null,this.tab=null,this.module=null}connectedCallback(){super.connectedCallback(),T(this);const e=[v.on("printers.changed",()=>this.#t.check()),v.on("sys.reconnected",()=>this.#t.check())];this.#g=setInterval(()=>{this.#t.check(),this.#k()},V),this.#p=()=>{for(const t of e)t();clearInterval(this.#g)},this.#n()}disconnectedCallback(){super.disconnectedCallback(),O(this),this.#p?.(),this.#p=null}get#$(){const[e,t]=this.route?.segments??[];return e?e==="device"?t?{device:t}:null:{printerName:e}:null}get#x(){const e=this.#e;if(e.gatewayError&&this.#v)return this.#s?{info:!0,text:n("A print service is running on this server (@{url}, version @{version}) but is not enabled.",{url:this.#s.url,version:this.#s.version})}:{text:n("The print service is not set up or not enabled: delivery status is not shown. Set it up under Print service.")};const t=e.sources.filter(r=>!r.ok);if(t.length)return{text:n("The print service cannot be reached, printers and their status are not shown (@{reason}).",{reason:t.map(r=>k(U,r.error)).join("; ")})};if(e.gatewayError)return{text:n("The print service is not responding: delivery status is not shown.")};const i=e.sources.find(r=>r.stopped);return i?{text:i.laterMinutes>0?n("Printer events cannot be received, retrying every @{m} min. To reconnect right away, use Reconnect under Print service.",{m:i.laterMinutes}):n("Retrying of printer events stopped: reconnect under Print service.")}:null}async#y(e){const[t,i]=await Promise.all([d.can("printers.view")?w.list({signal:e}):{list:[],sources:[]},d.can("print.view")?F.list({signal:e}):null]),r=[...t.list].sort((s,a)=>s.deviceLabel.localeCompare(a.deviceLabel)||s.deviceKey.localeCompare(a.deviceKey)||s.name.localeCompare(a.name));return{...t,list:r,registry:i?.items??null,gatewayError:i?.gatewayError??null}}#b(e){return this.#r=!1,this.#e={...e,loaded:!0},!0}get#v(){return this.#e.gatewayError?.code==="NOT_CONFIGURED"}async#k(){let e=null;if(this.#v)try{e=await w.detect({signal:this.signal})}catch{}this.isConnected&&(this.#s=e?.detected?e:null)}async#n(){const e=this.#w.next(),t=this.#t.begin();let i;this.#o=!0;try{if(i=await this.#y(e.signal),!e.current)return;this.#b(i),this.#k()}catch(r){e.current&&r?.name!=="AbortError"&&(this.#r=!0)}finally{this.#t.end(t,e.current?i:void 0),e.current&&(this.#o=!1)}}get#h(){const e=this.route?.query,t=Object.fromEntries(e?[...e]:[]);return{state:["problem",...Object.keys(y)].includes(t.state)?t.state:"",sourceId:this.#e.sources.some(r=>String(r.id)===t.sourceId)?t.sourceId:"",q:typeof t.q=="string"?t.q:""}}#f(e){const t={...this.#h,...e};c.replace(c.withQuery(null,{state:t.state||null,sourceId:t.sourceId||null,q:t.q||null}))}#m(e,t=null){const i=e.q.trim().toLowerCase();return S(this.#e.registry,this.#e.list).filter(r=>t!=="state"&&e.state&&(e.state==="problem"?!$.includes(r.state):r.state!==e.state)||t!=="sourceId"&&e.sourceId&&String(r.sourceId)!==e.sourceId?!1:i?[r.name,r.purpose,r.deviceLabel,r.address,r.location,r.driverName].some(s=>String(s??"").toLowerCase().includes(i)):!0)}get#S(){const e=this.#h,t=this.#m(e,"state"),i=s=>t.filter(s).length,r=[{key:"state",label:n("All statuses"),value:e.state,options:[{value:"",label:n("All statuses"),count:t.length},{value:"problem",label:n("Needs attention"),color:"red",count:i(s=>$.includes(s.state))},...Object.keys(y).map(s=>({value:s,label:k(y,s),count:i(a=>a.state===s)}))]}];if(this.#e.sources.length>1){const s=this.#m(e,"sourceId");r.push({key:"sourceId",label:n("All monitors"),value:e.sourceId,options:[{value:"",label:n("All monitors"),count:s.length},...this.#e.sources.map(a=>({value:String(a.id),label:a.name,count:s.filter(p=>p.sourceId===a.id).length}))]})}return r}#C(e){e.reg?c.go(c.withQuery(`${this.tab.path}/${encodeURIComponent(e.reg.printerName)}`)):c.go(c.withQuery(`${this.tab.path}/device/${encodeURIComponent(e.mon.key)}`))}#L(){const e=this.#$;return e?e.device?u`<printers-printer-detail
        .printerKey=${e.device}
        .tab=${this.tab}
        @printers-printer-changed=${t=>{t.stopPropagation(),this.#n()}}
      ></printers-printer-detail>`:d.can("print.view")?u`<printers-printer-panel
      .tab=${this.tab}
      .printerName=${e.printerName}
      .segments=${(this.route?.segments??[]).slice(1)}
      .printers=${this.#e.registry??[]}
      .canManage=${d.can("print.printers")}
      @printers-printer-panel-changed=${t=>{t.stopPropagation(),this.#n()}}
    ></printers-printer-panel>`:h:h}render(){const e=this.#h,t=this.#e,i=this.#m(e),r=!!(e.state||e.sourceId||e.q),s=S(t.registry,t.list).length,a=this.#r?!1:t.loaded?s===0&&!r:!r,p=[...z,...t.sources.length>1?[G]:[]],b=t.gatewayError!==null,C=t.sources.length>0&&t.sources.every(o=>!o.ok),m=this.#x;return u`
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${o=>{o.stopPropagation(),this.#a.open(this.#i.stacked)}}
        flat ?blank=${a}>
        ${this.#t.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${i.length}
          searchable
          search=${e.q}
          .groups=${this.#S}
          @effwerk-change=${o=>{o.stopPropagation(),this.#f({[o.detail.key]:o.detail.value})}}
          @effwerk-search=${o=>{o.stopPropagation(),this.#f({q:o.detail.value})}}
        ></effwerk-filter>
        ${this.#i.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#i.name}
          stack=${this.#i.stack}
          ?stack-compact=${this.#a.compact}
          aria-label=${n("Printers")}
          openable
          ?busy=${this.#o}
          failed=${K(this.#r,i.length>0)}
          @effwerk-retry=${o=>{o.stopPropagation(),this.#n()}}
          empty-text=${t.loaded?r?n("No matching printers"):C?n("The print service cannot be reached"):t.sources.length||t.registry?n("No printers found"):n("The print service is not enabled, set it up under Print service"):n("Loading data…")}
          ?clear-filters=${t.loaded&&r}
          @effwerk-clear-filters=${o=>{o.stopPropagation(),this.#f({state:"",sourceId:"",q:""})}}
          row-key="key"
          .columns=${this.#a.columns(p,this.#i.stacked)}
          .rows=${i}
          .cell=${(o,g)=>x(o,g,b)}
          @effwerk-pick=${o=>{o.stopPropagation(),this.#C(o.detail.row)}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#a.panel(p,{sample:i?.[0]??null,cell:(o,g)=>x(o,g,b)})}
      ${m?u`<p class=${m.info?"notice info":"notice"} role="note">
            ${m.text}
            ${d.can("print.view")?u`<effwerk-button @click=${()=>c.go(c.layerHref([],{},"printers-service"))}>${n("Open Print service")}</effwerk-button>`:h}
          </p>`:h}
      ${this.#L()}
    `}}customElements.get("printers-overview")||customElements.define("printers-overview",H);export{H as PrintersOverview};
