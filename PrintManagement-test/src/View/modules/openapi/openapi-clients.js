/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as d,css as f,html as o,nothing as l}from"../../lit.js";import{tokens as p}from"../../components/theme.js";import{stateChanged as n}from"../../utils/state.js";import{source as u,subscribe as m,unsubscribe as b}from"../../utils/i18n.js";import*as h from"../../service/events.js";import*as a from"../../service/router.js";import{TableView as g}from"../../service/tableview.js";import{ColumnPrefs as w}from"../../service/columnprefs.js";import{COLUMN_TEXTS as k}from"./service/openapicolumntexts.js";import*as $ from"../../service/session.js";import{StaleWatch as y}from"../../service/stalewatch.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";import*as x from"./service/openapiapi.js";import"./openapi-clients/openapi-client-detail.js";const s=u("openapi"),c=async r=>({rows:await x.clients({signal:r})});class C extends d{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[p,f`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];#c={rows:[],loaded:!1};get#e(){return this.#c}set#e(t){const e=this.#c;this.#c=t,n(this,"#data",e,t)}#d=!1;get#n(){return this.#d}set#n(t){const e=this.#d;this.#d=t,n(this,"#failed",e,t)}#f=!1;get#t(){return this.#f}set#t(t){const e=this.#f;this.#f=t,n(this,"#loading",e,t)}#p=null;#r=0;#s=new y(this,{load:t=>c(t),signature:t=>JSON.stringify(t.rows),reload:()=>this.#h()});#a=new g(this,"openapi.clients");#l=new w(this,{module:"openapi",table:"openapi.clients",texts:k});constructor(){super(),this.route=null,this.tab=null,this.module=null,this.signal=void 0}connectedCallback(){super.connectedCallback(),m(this);const t=[h.on("openapi.clients",()=>this.#s.check()),h.on("sys.reconnected",()=>this.#s.check())];this.#p=()=>{for(const e of t)e()},this.#h()}disconnectedCallback(){super.disconnectedCallback(),b(this),this.#p?.(),this.#p=null}async#h(){const t=++this.#r,e=this.#s.begin();this.#t=!0;try{const i=await c(this.signal);t===this.#r&&(this.#e={...i,loaded:!0},this.#n=!1),this.#s.end(e,i)}catch(i){this.#s.end(e),t===this.#r&&i?.name!=="AbortError"&&(this.#n=!0)}finally{t===this.#r&&(this.#t=!1)}}get#u(){return $.can("openapi.manage")}get#i(){return this.route?.segments?.[0]??null}get#o(){return this.route?.query?.get("q")??""}get#g(){return a.withQuery(this.tab.path)}#m=t=>a.withQuery(this.tab.path+"/"+encodeURIComponent(String(t)));updated(){const t=this.route?.segments??[];(t.length>1||t[0]==="new"&&!this.#u||t[0]&&t[0]!=="new"&&!/^\d+$/.test(t[0]))&&a.replace(this.#g)}get#b(){const t=this.#o.trim().toLowerCase();return t?this.#e.rows.filter(e=>[e.name,e.label].some(i=>String(i??"").toLowerCase().includes(t))):this.#e.rows}#w(){return[{key:"name",label:s("Code"),width:"140px",stack:"title"},{key:"label",label:s("Display name"),width:"1fr",stack:"sub"},{key:"keyPrefix",label:s("API key"),width:"130px"},{key:"callbackUrl",label:s("Webhook address"),width:"1fr"},{key:"enabled",label:s("Status"),width:"110px",stack:"tag"},{key:"lastUsedAt",label:s("Last used"),width:"180px",type:"datetime"}]}#k=(t,e)=>t.key==="keyPrefix"?e.keyPrefix+"…":t.key==="enabled"?e.enabled?o`<span style="color: var(--effwerk-green)">${s("Enabled")}</span>`:o`<span style="color: var(--effwerk-text-muted)">${s("Disabled")}</span>`:e[t.key]??"";#$(){return!this.#n||this.#t?"":this.#e.rows.length?s("Loading failed, the rows below are from the previous load."):s("Loading failed.")}render(){const t=this.#e;return o`
      <effwerk-table-card
        custom-fields
        @effwerk-custom-fields=${e=>{e.stopPropagation(),this.#l.open(this.#a.stacked)}}
        flat ?blank=${t.loaded?t.rows.length===0:!this.#o} ?loading=${this.#t&&!t.loaded}>
        ${this.#s.button()}
        ${this.#u?o`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/icons/add_2.svg"
              tone="quiet"
              size="38"
              label=${s("New API client")}
              @click=${()=>a.go(this.#m("new"))}
            ></effwerk-icon-button>`:l}
        <effwerk-filter
          slot="head"
          no-panel
          searchable
          count=${this.#b.length}
          search=${this.#o}
          @effwerk-search=${e=>{e.stopPropagation();const i=this.#i?"/"+encodeURIComponent(this.#i):"";a.replace(a.withQuery(this.tab.path+i,{q:e.detail.value||null}))}}
        ></effwerk-filter>
        ${this.#a.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#a.name}
          stack=${this.#a.stack}
          ?stack-compact=${this.#l.compact}
          aria-label=${s("Connected systems")}
          openable
          page-size="0"
          empty-text=${!t.loaded||this.#t?s("Loading data…"):this.#o?s("No matching API clients"):s("No API clients yet")}
          ?clear-filters=${t.loaded&&!this.#t&&!!this.#o.trim()}
          @effwerk-clear-filters=${e=>{e.stopPropagation();const i=this.#i?"/"+encodeURIComponent(this.#i):"";a.replace(a.withQuery(this.tab.path+i,{q:null}))}}
          ?busy=${this.#t}
          failed=${this.#$()}
          .columns=${this.#l.columns(this.#w(),this.#a.stacked)}
          .rows=${this.#b}
          .cell=${this.#k}
          @effwerk-pick=${e=>{e.stopPropagation(),a.go(this.#m(e.detail.row.id))}}
          @effwerk-retry=${e=>{e.stopPropagation(),this.#t||this.#h()}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#l.panel(this.#w(),{sample:this.#b?.[0]??null,cell:this.#k})}
      ${this.#i?o`<openapi-client-detail
            .listHref=${this.#g}
            .itemHref=${this.#m}
            .itemId=${this.#i}
            .rows=${t.rows}
            .loaded=${t.loaded}
            .canManage=${this.#u}
            @openapi-clients-changed=${e=>{e.stopPropagation(),this.#h()}}
          ></openapi-client-detail>`:l}
    `}}customElements.get("openapi-clients")||customElements.define("openapi-clients",C);export{C as OpenapiClients};
