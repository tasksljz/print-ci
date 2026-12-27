/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as C,css as L,html as u,nothing as p}from"../../lit.js";import{tokens as I}from"../../components/theme.js";import{stateChanged as h}from"../../utils/state.js";import{latest as E}from"../../utils/latest.js";import{source as P,subscribe as N,unsubscribe as T}from"../../utils/i18n.js";import*as y from"../../service/events.js";import*as c from"../../service/router.js";import{TableView as q}from"../../service/tableview.js";import{StaleWatch as O}from"../../service/stalewatch.js";import*as d from"../../service/session.js";import{label as b}from"./service/printersenums.js";import{FAILURE_LABEL as A,STATE_LABEL as m}from"./service/printerslabels.js";import{conditionsText as M,dot as R,loadFailedText as U,percentText as _,supplyName as j}from"./service/printersformat.js";import*as v from"./printers-overview/overviewapi.js";import*as K from"./printers-overview/registryapi.js";import{mergedStatus as B}from"./service/printerstatus.js";import"./printers-overview/printers-printer-detail.js";import"./printers-overview/printers-printer-panel.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";import"../../components/effwerk-button.js";const n=P("printers"),D=3e4,k=["error","offline"],F=[{key:"name",get label(){return n("Printer")},width:"1fr",min:"220px",stack:"title",subText:l=>l.purpose??""},{key:"state",get label(){return n("Status")},width:"240px",stack:"tag"},{key:"device",get label(){return n("Device")},width:"180px"},{key:"conditions",get label(){return n("Current conditions")},width:"160px"},{key:"supply",get label(){return n("Supplies")},width:"160px"}],Q={key:"sourceName",get label(){return n("Monitor")},width:"120px"};function V(l,e,t){if(l.key==="state"){const i=B(e,t);return i?u`${R(i.color)} ${i.text}`:""}return l.key==="conditions"?M(e.conditions,e.alerts):l.key==="device"?e.mon?e.deviceLabel:"":l.key==="supply"?e.lowestSupply?`${j(e.lowestSupply)} ${_(e.lowestSupply)}`:"":e?.[l.key]??""}function w(l,e){const t=new Map;for(const s of e)t.has(s.name.toLowerCase())||t.set(s.name.toLowerCase(),s);const i=new Set,r=[];for(const s of l??[]){const a=t.get(s.printerName.toLowerCase())??null;a&&i.add(a),r.push({...a??{state:"unknown",conditions:[],siblings:[],deviceLabel:"",deviceKey:"",purpose:null,lowestSupply:null},key:`name:${s.printerName}`,name:s.printerName,reg:s,mon:a})}for(const s of e)i.has(s)||r.push({...s,key:`device:${s.key}`,reg:null,mon:s});return r}class z extends C{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[I,L`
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
    `];#o={list:[],sources:[],registry:null,gatewayError:null,loaded:!1};get#e(){return this.#o}set#e(e){const t=this.#o;this.#o=e,h(this,"#data",t,e)}#a=!1;get#n(){return this.#a}set#n(e){const t=this.#a;this.#a=e,h(this,"#loading",t,e)}#l=!1;get#r(){return this.#l}set#r(e){const t=this.#l;this.#l=e,h(this,"#failed",t,e)}#c=null;get#s(){return this.#c}set#s(e){const t=this.#c;this.#c=e,h(this,"#detected",t,e)}#k=E(()=>this.signal);#u=null;#g=null;#t=new O(this,{load:e=>this.#m(e),signature:e=>JSON.stringify(e),reload:()=>this.#i(),apply:e=>this.#y(e)});#d=new q(this,"printers.overview");constructor(){super(),this.route=null,this.tab=null,this.module=null}connectedCallback(){super.connectedCallback(),N(this);const e=[y.on("printers.changed",()=>this.#t.check()),y.on("sys.reconnected",()=>this.#t.check())];this.#g=setInterval(()=>{this.#t.check(),this.#v()},D),this.#u=()=>{for(const t of e)t();clearInterval(this.#g)},this.#i()}disconnectedCallback(){super.disconnectedCallback(),T(this),this.#u?.(),this.#u=null}get#w(){const[e,t]=this.route?.segments??[];return e?e==="device"?t?{device:t}:null:{printerName:e}:null}get#$(){const e=this.#e;if(e.gatewayError&&this.#b)return this.#s?{info:!0,text:n("A print service is running on this server (@{url}, version @{version}) but is not enabled.",{url:this.#s.url,version:this.#s.version})}:{text:n("The print service is not set up or not enabled: delivery status is not shown. Set it up under Print service.")};const t=e.sources.filter(r=>!r.ok);if(t.length)return{text:n("The print service cannot be reached, printers and their status are not shown (@{reason}).",{reason:t.map(r=>b(A,r.error)).join("; ")})};if(e.gatewayError)return{text:n("The print service is not responding: delivery status is not shown.")};const i=e.sources.find(r=>r.stopped);return i?{text:i.laterMinutes>0?n("Printer events cannot be received, retrying every @{m} min. To reconnect right away, use Reconnect under Print service.",{m:i.laterMinutes}):n("Retrying of printer events stopped: reconnect under Print service.")}:null}async#m(e){const[t,i]=await Promise.all([d.can("printers.view")?v.list({signal:e}):{list:[],sources:[]},d.can("print.view")?K.list({signal:e}):null]),r=[...t.list].sort((s,a)=>s.deviceLabel.localeCompare(a.deviceLabel)||s.deviceKey.localeCompare(a.deviceKey)||s.name.localeCompare(a.name));return{...t,list:r,registry:i?.items??null,gatewayError:i?.gatewayError??null}}#y(e){return this.#r=!1,this.#e={...e,loaded:!0},!0}get#b(){return this.#e.gatewayError?.code==="NOT_CONFIGURED"}async#v(){let e=null;if(this.#b)try{e=await v.detect({signal:this.signal})}catch{}this.isConnected&&(this.#s=e?.detected?e:null)}async#i(){const e=this.#k.next(),t=this.#t.begin();let i;this.#n=!0;try{if(i=await this.#m(e.signal),!e.current)return;this.#y(i),this.#v()}catch(r){e.current&&r?.name!=="AbortError"&&(this.#r=!0)}finally{this.#t.end(t,e.current?i:void 0),e.current&&(this.#n=!1)}}get#p(){const e=this.route?.query,t=Object.fromEntries(e?[...e]:[]);return{state:["problem",...Object.keys(m)].includes(t.state)?t.state:"",sourceId:this.#e.sources.some(r=>String(r.id)===t.sourceId)?t.sourceId:"",q:typeof t.q=="string"?t.q:""}}#h(e){const t={...this.#p,...e};c.replace(c.withQuery(null,{state:t.state||null,sourceId:t.sourceId||null,q:t.q||null}))}#f(e,t=null){const i=e.q.trim().toLowerCase();return w(this.#e.registry,this.#e.list).filter(r=>t!=="state"&&e.state&&(e.state==="problem"?!k.includes(r.state):r.state!==e.state)||t!=="sourceId"&&e.sourceId&&String(r.sourceId)!==e.sourceId?!1:i?[r.name,r.purpose,r.deviceLabel,r.address,r.location,r.driverName].some(s=>String(s??"").toLowerCase().includes(i)):!0)}get#x(){const e=this.#p,t=this.#f(e,"state"),i=s=>t.filter(s).length,r=[{key:"state",label:n("All statuses"),value:e.state,options:[{value:"",label:n("All statuses"),count:t.length},{value:"problem",label:n("Needs attention"),color:"red",count:i(s=>k.includes(s.state))},...Object.keys(m).map(s=>({value:s,label:b(m,s),count:i(a=>a.state===s)}))]}];if(this.#e.sources.length>1){const s=this.#f(e,"sourceId");r.push({key:"sourceId",label:n("All monitors"),value:e.sourceId,options:[{value:"",label:n("All monitors"),count:s.length},...this.#e.sources.map(a=>({value:String(a.id),label:a.name,count:s.filter(f=>f.sourceId===a.id).length}))]})}return r}#S(e){e.reg?c.go(c.withQuery(`${this.tab.path}/${encodeURIComponent(e.reg.printerName)}`)):c.go(c.withQuery(`${this.tab.path}/device/${encodeURIComponent(e.mon.key)}`))}#C(){const e=this.#w;return e?e.device?u`<printers-printer-detail
        .printerKey=${e.device}
        .tab=${this.tab}
        @printers-printer-changed=${t=>{t.stopPropagation(),this.#i()}}
      ></printers-printer-detail>`:d.can("print.view")?u`<printers-printer-panel
      .tab=${this.tab}
      .printerName=${e.printerName}
      .segments=${(this.route?.segments??[]).slice(1)}
      .printers=${this.#e.registry??[]}
      .canManage=${d.can("print.printers")}
      @printers-printer-panel-changed=${t=>{t.stopPropagation(),this.#i()}}
    ></printers-printer-panel>`:p:p}render(){const e=this.#p,t=this.#e,i=this.#f(e),r=!!(e.state||e.sourceId||e.q),s=w(t.registry,t.list).length,a=this.#r?!1:t.loaded?s===0&&!r:!r,f=[...F,...t.sources.length>1?[Q]:[]],$=t.gatewayError!==null,x=t.sources.length>0&&t.sources.every(o=>!o.ok),g=this.#$;return u`
      <effwerk-table-card flat ?blank=${a}>
        ${this.#t.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${i.length}
          searchable
          search=${e.q}
          .groups=${this.#x}
          @effwerk-change=${o=>{o.stopPropagation(),this.#h({[o.detail.key]:o.detail.value})}}
          @effwerk-search=${o=>{o.stopPropagation(),this.#h({q:o.detail.value})}}
        ></effwerk-filter>
        ${this.#d.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#d.name}
          stack=${this.#d.stack}
          aria-label=${n("Printers")}
          openable
          ?busy=${this.#n}
          failed=${U(this.#r,i.length>0)}
          @effwerk-retry=${o=>{o.stopPropagation(),this.#i()}}
          empty-text=${t.loaded?r?n("No matching printers"):x?n("The print service cannot be reached"):t.sources.length||t.registry?n("No printers found"):n("The print service is not enabled, set it up under Print service"):n("Loading data…")}
          ?clear-filters=${t.loaded&&r}
          @effwerk-clear-filters=${o=>{o.stopPropagation(),this.#h({state:"",sourceId:"",q:""})}}
          row-key="key"
          .columns=${f}
          .rows=${i}
          .cell=${(o,S)=>V(o,S,$)}
          @effwerk-pick=${o=>{o.stopPropagation(),this.#S(o.detail.row)}}
        ></effwerk-table>
      </effwerk-table-card>
      ${g?u`<p class=${g.info?"notice info":"notice"} role="note">
            ${g.text}
            ${d.can("print.view")?u`<effwerk-button @click=${()=>c.go(c.layerHref([],{},"printers-service"))}>${n("Open Print service")}</effwerk-button>`:p}
          </p>`:p}
      ${this.#C()}
    `}}customElements.get("printers-overview")||customElements.define("printers-overview",z);export{z as PrintersOverview};
