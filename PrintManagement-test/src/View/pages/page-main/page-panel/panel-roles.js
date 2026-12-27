/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as h,html as n,css as f,nothing as r}from"../../../lit.js";import{tokens as m}from"../../../components/theme.js";import{stateChanged as d}from"../../../utils/state.js";import{Lifetime as u}from"../../../utils/lifetime.js";import*as a from"../../../service/router.js";import*as w from"./panel-roles/rolesapi.js";import"./panel-roles/panel-role-editor.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-filter.js";import{TableView as g}from"../../../service/tableview.js";import"../../../components/effwerk-icon-button.js";import{T as s,subscribe as b,unsubscribe as k}from"../../../utils/i18n.js";const y=()=>[{key:"label",label:s("Role"),width:"1fr",min:"160px",stack:"title"},{key:"users",label:s("Accounts"),width:"100px",align:"center"},{key:"count",label:s("Permissions"),width:"110px",align:"center"}];class $ extends h{static properties={query:{attribute:!1}};static styles=[m,f`
      :host {
        display: contents;
      }

    `];#s=!1;get#e(){return this.#s}set#e(e){const t=this.#s;this.#s=e,d(this,"#failed",t,e)}#o=null;get#t(){return this.#o}set#t(e){const t=this.#o;this.#o=e,d(this,"#data",t,e)}#i=0;#a=new g(this,"roles");constructor(){super(),this.query=new URLSearchParams,this.addEventListener("panel-roles-changed",e=>{e.stopPropagation();const t=this.#r();e.detail&&(e.detail.reloaded=t),this.dispatchEvent(new CustomEvent("panel-users-changed",{bubbles:!0,composed:!0}))}),this.addEventListener("effwerk-close",e=>{e.stopPropagation(),a.closeTo(a.withQuery(null,{panelSub:null,panelRole:null}))})}#l=new u;connectedCallback(){super.connectedCallback(),this.#l.start(),b(this),this.#r()}async#r(){const e=++this.#i;try{const t=await w.matrix({signal:this.#l.signal});if(e!==this.#i)return;this.#t=t,this.#e=!1}catch(t){e===this.#i&&t?.name!=="AbortError"&&(this.#e=!0)}}#n(e){a.go(a.withQuery(null,{panelRole:e}))}disconnectedCallback(){super.disconnectedCallback(),this.#l.stop(),k(this)}render(){const e=this.query?.get("panelRole")??null,t=this.#t??{roles:[],perms:[]},i=!!this.#t||this.#e,c=e&&e!=="new"?t.roles.find(o=>o.key===e)??null:null,p=t.perms.length,l=t.roles.map(o=>({...o,count:o.key==="ADMIN"?s("All"):o.perms.length+" / "+p}));return n`
      <effwerk-page open level="1" width="640" icon="/icons/admin_panel_settings.svg" heading=${s("Roles and permissions")}>
        <effwerk-table-card flat ?loading=${!i}>
          <effwerk-icon-button slot="head" icon="/icons/add_2.svg" tone="quiet" size="38" label=${s("New role")} @click=${()=>this.#n("new")}></effwerk-icon-button>
          <effwerk-filter slot="head" no-panel count=${i?l.length:r}></effwerk-filter>
          ${this.#a.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#a.name}
            stack=${this.#a.stack}
            aria-label=${s("Roles")}
            empty-text=${i?s("No roles yet"):s("Loading…")}
            ?busy=${!i}
            failed=${this.#e?l.length?s("Loading failed, the rows below are from the previous load."):s("Loading failed."):r}
            openable
            page-size="0"
            .columns=${y()}
            .rows=${l}
            .rowKey=${"key"}
            @effwerk-retry=${o=>{o.stopPropagation(),this.#r()}}
            @effwerk-pick=${o=>{o.stopPropagation(),this.#n(o.detail.row.key)}}
          ></effwerk-table>
        </effwerk-table-card>
      </effwerk-page>
      ${e?n`<panel-role-editor .roleKey=${e} .role=${c} .perms=${t.perms}></panel-role-editor>`:r}
    `}}customElements.get("panel-roles")||customElements.define("panel-roles",$);export{$ as PanelRoles};
