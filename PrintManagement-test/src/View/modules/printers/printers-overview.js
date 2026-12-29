/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as P,css as E,html as h,nothing as g}from"../../lit.js";import{tokens as L}from"../../components/theme.js";import{stateChanged as v}from"../../utils/state.js";import{latest as O}from"../../utils/latest.js";import{locale as T,source as q,subscribe as R,unsubscribe as A}from"../../utils/i18n.js";import*as k from"../../service/events.js";import*as p from"../../service/router.js";import{TableView as U}from"../../service/tableview.js";import{ColumnPrefs as I}from"../../service/columnprefs.js";import{COLUMN_TEXTS as M}from"./service/printerscolumntexts.js";import{StaleWatch as _}from"../../service/stalewatch.js";import*as f from"../../service/session.js";import{label as $}from"./service/printersenums.js";import{FAILURE_LABEL as j,STATE_LABEL as y}from"./service/printerslabels.js";import{conditionsText as K,dot as Q,loadFailedText as B,percentText as D,supplyName as F}from"./service/printersformat.js";import*as C from"./printers-overview/overviewapi.js";import*as V from"./printers-overview/registryapi.js";import{mergedStatus as z}from"./service/printerstatus.js";import"./printers-overview/printers-printer-detail.js";import"./printers-overview/printers-printer-panel.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";import"../../components/effwerk-button.js";const i=q("printers"),G=3e4,x=["error","offline"],H=[{key:"name",get label(){return i("Printer")},width:"1fr",min:"220px",stack:"title",subText:c=>c.purpose??""},{key:"state",get label(){return i("Status")},width:"240px",stack:"tag"},{key:"device",get label(){return i("Device")},width:"180px"},{key:"conditions",get label(){return i("Current conditions")},width:"160px"},{key:"supply",get label(){return i("Supplies")},width:"160px"}],J={key:"sourceName",get label(){return i("Print server")},width:"140px"};function S(c,e,t){if(c.key==="state"){const s=z(e,t);return s?h`${Q(s.color)} ${s.text}`:""}return c.key==="conditions"?K(e.conditions,e.alerts):c.key==="device"?e.mon?e.deviceLabel:"":c.key==="supply"?e.lowestSupply?`${F(e.lowestSupply)} ${D(e.lowestSupply)}`:"":e?.[c.key]??""}const w=(c,e)=>`${c??""}|${String(e??"").toLowerCase()}`;function N(c,e){const t=new Map;for(const r of e)t.has(w(r.serverCode,r.name))||t.set(w(r.serverCode,r.name),r);const s=new Set,n=[];for(const r of c??[]){const o=t.get(w(r.server,r.printerName))??null;o&&s.add(o),n.push({...o??{state:"unknown",conditions:[],siblings:[],deviceLabel:"",deviceKey:"",purpose:null,lowestSupply:null},key:`name:${r.server}/${r.printerName}`,name:r.printerName,serverCode:r.server,sourceName:r.serverName,reg:r,mon:o})}for(const r of e)s.has(r)||n.push({...r,key:`device:${r.key}`,reg:null,mon:r});return n}class W extends P{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[L,E`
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
    `];#c={list:[],sources:[],registry:null,gatewayError:null,loaded:!1};get#e(){return this.#c}set#e(e){const t=this.#c;this.#c=e,v(this,"#data",t,e)}#p=!1;get#o(){return this.#p}set#o(e){const t=this.#p;this.#p=e,v(this,"#loading",t,e)}#u=!1;get#r(){return this.#u}set#r(e){const t=this.#u;this.#u=e,v(this,"#failed",t,e)}#d=null;get#s(){return this.#d}set#s(e){const t=this.#d;this.#d=e,v(this,"#detected",t,e)}#$=O(()=>this.signal);#h=null;#v=null;#t=new _(this,{load:e=>this.#b(e),signature:e=>JSON.stringify(e),reload:()=>this.#i(),apply:e=>this.#y(e)});#n=new U(this,"printers.overview");#a=new I(this,{module:"printers",table:"printers.overview",texts:M});constructor(){super(),this.route=null,this.tab=null,this.module=null}connectedCallback(){super.connectedCallback(),R(this);const e=[k.on("printers.changed",()=>this.#t.check()),k.on("sys.reconnected",()=>this.#t.check())];this.#v=setInterval(()=>{this.#t.check(),this.#k()},G),this.#h=()=>{for(const t of e)t();clearInterval(this.#v)},this.#i()}disconnectedCallback(){super.disconnectedCallback(),A(this),this.#h?.(),this.#h=null}get#C(){const[e,t]=this.route?.segments??[];return!e||!t?null:e==="device"?{device:t}:{server:e,printerName:t}}get#l(){const e=new Set(this.#e.sources.map(t=>t.code));for(const t of this.#e.registry??[])e.add(t.server);return e.delete(void 0),e.delete(null),[...e]}#x(){const e=this.route?.segments??[];if(!this.#e.loaded||!e.length||e[0]==="device"||e.length!==1)return;const t=this.#l,s=t.length===1?`${this.tab.path}/${encodeURIComponent(t[0])}/${encodeURIComponent(e[0])}`:this.tab.path;p.replace(p.withQuery(s))}updated(){this.#x()}get#S(){const e=this.#e;if(e.gatewayError&&this.#w)return this.#s?{info:!0,text:i("A print service is running on this server (@{url}, version @{version}) but is not enabled.",{url:this.#s.url,version:this.#s.version})}:{text:i("The print service is not set up or not enabled: delivery status is not shown. Set it up under Print servers.")};const t=e.sources.filter(r=>!r.ok),s=e.sources.length>1;if(t.length){const r=t.map(o=>(s?`${o.name}: `:"")+$(j,o.error)).join("; ");return{text:s?i("@{n} print servers cannot be reached, their printers and status are not shown (@{reason}).",{n:t.length,reason:r}):i("The print service cannot be reached, printers and their status are not shown (@{reason}).",{reason:r})}}if(e.gatewayError)return{text:i("The print service is not responding: delivery status is not shown.")};const n=e.sources.find(r=>r.stopped);return n?{text:n.laterMinutes>0?i("Printer events cannot be received, retrying every @{m} min. To reconnect right away, use Reconnect under Print servers.",{m:n.laterMinutes}):i("Retrying of printer events stopped: reconnect under Print servers.")}:null}async#b(e){const[t,s]=await Promise.all([f.can("printers.view")?C.list({signal:e}):{list:[],sources:[]},f.can("print.view")?V.list({signal:e}):null]),n=[...t.list].sort((r,o)=>r.deviceLabel.localeCompare(o.deviceLabel)||r.deviceKey.localeCompare(o.deviceKey)||r.name.localeCompare(o.name));return{...t,list:n,registry:s?.items??null,gatewayError:s?.gatewayError??null}}#y(e){return this.#r=!1,this.#e={...e,loaded:!0},!0}get#w(){return this.#e.gatewayError?.code==="NOT_CONFIGURED"}async#k(){let e=null;if(this.#w)try{e=await C.detect({signal:this.signal})}catch{}this.isConnected&&(this.#s=e?.detected?e:null)}async#i(){const e=this.#$.next(),t=this.#t.begin();let s;this.#o=!0;try{if(s=await this.#b(e.signal),!e.current)return;this.#y(s),this.#k()}catch(n){e.current&&n?.name!=="AbortError"&&(this.#r=!0)}finally{this.#t.end(t,e.current?s:void 0),e.current&&(this.#o=!1)}}get#f(){const e=this.route?.query,t=Object.fromEntries(e?[...e]:[]);return{state:["problem",...Object.keys(y)].includes(t.state)?t.state:"",server:this.#l.includes(t.server)?t.server:"",q:typeof t.q=="string"?t.q:""}}#m(e){const t={...this.#f,...e};p.replace(p.withQuery(null,{state:t.state||null,server:t.server||null,q:t.q||null}))}#g(e,t=null){const s=e.q.trim().toLowerCase();return N(this.#e.registry,this.#e.list).filter(n=>t!=="state"&&e.state&&(e.state==="problem"?!x.includes(n.state):n.state!==e.state)||t!=="server"&&e.server&&n.serverCode!==e.server?!1:s?[n.name,n.purpose,n.deviceLabel,n.address,n.location,n.driverName].some(r=>String(r??"").toLowerCase().includes(s)):!0)}get#N(){const e=this.#f,t=this.#g(e,"state"),s=o=>t.filter(o).length,n=[{key:"state",label:i("All statuses"),value:e.state,options:[{value:"",label:i("All statuses"),count:t.length},{value:"problem",label:i("Needs attention"),color:"red",count:s(o=>x.includes(o.state))},...Object.keys(y).map(o=>({value:o,label:$(y,o),count:s(d=>d.state===o)}))]}],r=this.#l;if(r.length>1){const o=this.#g(e,"server"),d=new Map([...(this.#e.registry??[]).map(l=>[l.server,l.serverName]),...this.#e.sources.map(l=>[l.code,l.name])]),m=new Intl.Collator(T());n.push({key:"server",label:i("All print servers"),value:e.server,options:[{value:"",label:i("All print servers"),count:o.length},...r.map(l=>({value:l,label:d.get(l)??l,count:o.filter(u=>u.serverCode===l).length})).sort((l,u)=>m.compare(l.label,u.label))]})}return n}#P(e){e.reg?p.go(p.withQuery(`${this.tab.path}/${encodeURIComponent(e.reg.server)}/${encodeURIComponent(e.reg.printerName)}`)):p.go(p.withQuery(`${this.tab.path}/device/${encodeURIComponent(e.mon.key)}`))}#E(){const e=this.#C;return e?e.device?h`<printers-printer-detail
        .printerKey=${e.device}
        .tab=${this.tab}
        @printers-printer-changed=${t=>{t.stopPropagation(),this.#i()}}
      ></printers-printer-detail>`:f.can("print.view")?h`<printers-printer-panel
      .tab=${this.tab}
      .server=${e.server}
      .printerName=${e.printerName}
      .segments=${(this.route?.segments??[]).slice(2)}
      .printers=${this.#e.registry??[]}
      .canManage=${f.can("print.printers")}
      @printers-printer-panel-changed=${t=>{t.stopPropagation(),this.#i()}}
    ></printers-printer-panel>`:g:g}render(){const e=this.#f,t=this.#e,s=this.#g(e),n=!!(e.state||e.server||e.q),r=N(t.registry,t.list).length,o=this.#r?!1:t.loaded?r===0&&!n:!n,d=[...H,...this.#l.length>1?[J]:[]],m=t.gatewayError!==null,l=t.sources.length>0&&t.sources.every(a=>!a.ok),u=this.#S;return h`
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${a=>{a.stopPropagation(),this.#a.open(this.#n.stacked)}}
        flat ?blank=${o}>
        ${this.#t.button()}
        <effwerk-filter
          slot="head"
          no-panel
          count=${s.length}
          searchable
          search=${e.q}
          .groups=${this.#N}
          @effwerk-change=${a=>{a.stopPropagation(),this.#m({[a.detail.key]:a.detail.value})}}
          @effwerk-search=${a=>{a.stopPropagation(),this.#m({q:a.detail.value})}}
        ></effwerk-filter>
        ${this.#n.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#n.name}
          stack=${this.#n.stack}
          ?stack-compact=${this.#a.compact}
          aria-label=${i("Printers")}
          openable
          ?busy=${this.#o}
          failed=${B(this.#r,s.length>0)}
          @effwerk-retry=${a=>{a.stopPropagation(),this.#i()}}
          empty-text=${t.loaded?n?i("No matching printers"):l?i("The print service cannot be reached"):t.sources.length||t.registry?i("No printers found"):i("No print server is enabled, set one up under Print servers"):i("Loading data…")}
          ?clear-filters=${t.loaded&&n}
          @effwerk-clear-filters=${a=>{a.stopPropagation(),this.#m({state:"",server:"",q:""})}}
          row-key="key"
          .columns=${this.#a.columns(d,this.#n.stacked)}
          .rows=${s}
          .cell=${(a,b)=>S(a,b,m)}
          @effwerk-pick=${a=>{a.stopPropagation(),this.#P(a.detail.row)}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#a.panel(d,{sample:s?.[0]??null,cell:(a,b)=>S(a,b,m)})}
      ${u?h`<p class=${u.info?"notice info":"notice"} role="note">
            ${u.text}
            ${f.can("print.view")?h`<effwerk-button @click=${()=>p.go(p.layerHref([],{},"printers-service"))}>${i("Open Print servers")}</effwerk-button>`:g}
          </p>`:g}
      ${this.#E()}
    `}}customElements.get("printers-overview")||customElements.define("printers-overview",W);export{W as PrintersOverview};
