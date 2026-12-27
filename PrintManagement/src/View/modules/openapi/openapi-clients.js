/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as c,css as f,html as o,nothing as l}from"../../lit.js";import{tokens as p}from"../../components/theme.js";import{stateChanged as n}from"../../utils/state.js";import{source as u,subscribe as m,unsubscribe as b}from"../../utils/i18n.js";import*as h from"../../service/events.js";import*as a from"../../service/router.js";import{TableView as g}from"../../service/tableview.js";import*as w from"../../service/session.js";import{StaleWatch as k}from"../../service/stalewatch.js";import"../../components/effwerk-table-card.js";import"../../components/effwerk-table.js";import"../../components/effwerk-filter.js";import"../../components/effwerk-icon-button.js";import*as y from"./service/openapiapi.js";import"./openapi-clients/openapi-client-detail.js";const s=u("openapi"),d=async r=>({rows:await y.clients({signal:r})});class $ extends c{static properties={route:{attribute:!1},tab:{attribute:!1},module:{attribute:!1},signal:{attribute:!1}};static styles=[p,f`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];#l={rows:[],loaded:!1};get#e(){return this.#l}set#e(t){const e=this.#l;this.#l=t,n(this,"#data",e,t)}#h=!1;get#o(){return this.#h}set#o(t){const e=this.#h;this.#h=t,n(this,"#failed",e,t)}#d=!1;get#t(){return this.#d}set#t(t){const e=this.#d;this.#d=t,n(this,"#loading",e,t)}#c=null;#n=0;#s=new k(this,{load:t=>d(t),signature:t=>JSON.stringify(t.rows),reload:()=>this.#r()});#f=new g(this,"openapi.clients");constructor(){super(),this.route=null,this.tab=null,this.module=null,this.signal=void 0}connectedCallback(){super.connectedCallback(),m(this);const t=[h.on("openapi.clients",()=>this.#s.check()),h.on("sys.reconnected",()=>this.#s.check())];this.#c=()=>{for(const e of t)e()},this.#r()}disconnectedCallback(){super.disconnectedCallback(),b(this),this.#c?.(),this.#c=null}async#r(){const t=++this.#n,e=this.#s.begin();this.#t=!0;try{const i=await d(this.signal);t===this.#n&&(this.#e={...i,loaded:!0},this.#o=!1),this.#s.end(e,i)}catch(i){this.#s.end(e),t===this.#n&&i?.name!=="AbortError"&&(this.#o=!0)}finally{t===this.#n&&(this.#t=!1)}}get#p(){return w.can("openapi.manage")}get#i(){return this.route?.segments?.[0]??null}get#a(){return this.route?.query?.get("q")??""}get#m(){return a.withQuery(this.tab.path)}#u=t=>a.withQuery(this.tab.path+"/"+encodeURIComponent(String(t)));updated(){const t=this.route?.segments??[];(t.length>1||t[0]==="new"&&!this.#p||t[0]&&t[0]!=="new"&&!/^\d+$/.test(t[0]))&&a.replace(this.#m)}get#b(){const t=this.#a.trim().toLowerCase();return t?this.#e.rows.filter(e=>[e.name,e.label].some(i=>String(i??"").toLowerCase().includes(t))):this.#e.rows}#g(){return[{key:"name",label:s("Code"),width:"140px",stack:"title"},{key:"label",label:s("Display name"),width:"1fr",stack:"sub"},{key:"keyPrefix",label:s("API key"),width:"130px"},{key:"callbackUrl",label:s("Webhook address"),width:"1fr"},{key:"enabled",label:s("Status"),width:"110px",stack:"tag"},{key:"lastUsedAt",label:s("Last used"),width:"180px",type:"datetime"}]}#w=(t,e)=>t.key==="keyPrefix"?e.keyPrefix+"…":t.key==="enabled"?e.enabled?o`<span style="color: var(--effwerk-green)">${s("Enabled")}</span>`:o`<span style="color: var(--effwerk-text-muted)">${s("Disabled")}</span>`:e[t.key]??"";#k(){return!this.#o||this.#t?"":this.#e.rows.length?s("Loading failed, the rows below are from the previous load."):s("Loading failed.")}render(){const t=this.#e;return o`
      <effwerk-table-card flat ?blank=${t.loaded?t.rows.length===0:!this.#a} ?loading=${this.#t&&!t.loaded}>
        ${this.#s.button()}
        ${this.#p?o`<effwerk-icon-button
              slot="head"
              blank-keep
              icon="/icons/add_2.svg"
              tone="quiet"
              size="38"
              label=${s("New API client")}
              @click=${()=>a.go(this.#u("new"))}
            ></effwerk-icon-button>`:l}
        <effwerk-filter
          slot="head"
          no-panel
          searchable
          count=${this.#b.length}
          search=${this.#a}
          @effwerk-search=${e=>{e.stopPropagation();const i=this.#i?"/"+encodeURIComponent(this.#i):"";a.replace(a.withQuery(this.tab.path+i,{q:e.detail.value||null}))}}
        ></effwerk-filter>
        ${this.#f.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#f.name}
          stack=${this.#f.stack}
          aria-label=${s("Connected systems")}
          openable
          page-size="0"
          empty-text=${!t.loaded||this.#t?s("Loading data…"):this.#a?s("No matching API clients"):s("No API clients yet")}
          ?clear-filters=${t.loaded&&!this.#t&&!!this.#a.trim()}
          @effwerk-clear-filters=${e=>{e.stopPropagation();const i=this.#i?"/"+encodeURIComponent(this.#i):"";a.replace(a.withQuery(this.tab.path+i,{q:null}))}}
          ?busy=${this.#t}
          failed=${this.#k()}
          .columns=${this.#g()}
          .rows=${this.#b}
          .cell=${this.#w}
          @effwerk-pick=${e=>{e.stopPropagation(),a.go(this.#u(e.detail.row.id))}}
          @effwerk-retry=${e=>{e.stopPropagation(),this.#t||this.#r()}}
        ></effwerk-table>
      </effwerk-table-card>
      ${this.#i?o`<openapi-client-detail
            .listHref=${this.#m}
            .itemHref=${this.#u}
            .itemId=${this.#i}
            .rows=${t.rows}
            .loaded=${t.loaded}
            .canManage=${this.#p}
            @openapi-clients-changed=${e=>{e.stopPropagation(),this.#r()}}
          ></openapi-client-detail>`:l}
    `}}customElements.get("openapi-clients")||customElements.define("openapi-clients",$);export{$ as OpenapiClients};
