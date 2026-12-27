/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as m,html as n,css as g,nothing as o,staticHtml as b,unsafeStatic as u}from"../../../lit.js";import{tokens as y}from"../../../components/theme.js";import{stateChanged as c}from"../../../utils/state.js";import{Lifetime as k}from"../../../utils/lifetime.js";import*as w from"../../../service/api.js";import*as $ from"../../../service/loader.js";import*as l from"../../../service/router.js";import*as d from"../../../service/session.js";import*as f from"./panel-users/usersapi.js";import{TableView as x}from"../../../service/tableview.js";import*as p from"../../../service/events.js";import{StaleWatch as S}from"../../../service/stalewatch.js";import{panelBarPage as q}from"./panel-bar.js";import"./panel-users/panel-user-editor.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-icon-button.js";import{T as i,subscribe as v,unsubscribe as U}from"../../../utils/i18n.js";const L=Object.freeze({active:()=>i("Active"),disabled:()=>i("Disabled")}),C=()=>[{key:"email",label:i("Email"),width:"260px"},{key:"name",label:i("Display name"),width:"1fr",stack:"sub"},{key:"role",label:i("Role"),width:"190px",stack:"wide"},{key:"status",label:i("Status"),width:"90px",stack:"tag"}];class E extends m{static properties={query:{attribute:!1},sections:{attribute:!1}};static styles=[y,q,g`
      :host {
        display: contents;
      }

      .note {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
      }


    `];#c=[];get#a(){return this.#c}set#a(e){const t=this.#c;this.#c=e,c(this,"#rows",t,e)}#u=[];get#d(){return this.#u}set#d(e){const t=this.#u;this.#u=e,c(this,"#roles",t,e)}get#l(){return this.query?.get("panelUsersQ")??""}#f=!1;get#n(){return this.#f}set#n(e){const t=this.#f;this.#f=e,c(this,"#failed",t,e)}#p=!1;get#e(){return this.#p}set#e(e){const t=this.#p;this.#p=e,c(this,"#loading",t,e)}#m=!1;get#t(){return this.#m}set#t(e){const t=this.#m;this.#m=e,c(this,"#loaded",t,e)}#o=0;#g=null;get#h(){return this.#g}set#h(e){const t=this.#g;this.#g=e,c(this,"#sub",t,e)}#s=null;constructor(){super(),this.query=new URLSearchParams,this.sections=[],this.addEventListener("panel-users-changed",e=>{e.stopPropagation(),this.#r()})}#b=new k;#y=new x(this,"users");#i=new S(this,{load:e=>f.list({signal:e}),signature:e=>JSON.stringify(e),reload:()=>this.#r(),apply:e=>{this.#r(e)}});#k=[];connectedCallback(){super.connectedCallback(),this.#b.start(),v(this),this.#k=[p.on("users.changed",()=>this.#i.check()),p.on("sys.reconnected",()=>this.#i.check())],this.#r()}async#r(e){const t=++this.#o,r=this.#i.begin();this.#e=e===void 0;try{const a=e??await f.list({signal:this.#b.signal}).catch(s=>{throw this.#i.end(r),s});if(this.#i.end(r,a),t!==this.#o)return;const h=new Map(a.roles.map(s=>[s.key,s.label]));this.#d=a.roles,this.#a=a.list.map(s=>({...s,role:h.get(s.role)??s.roleLabel??s.role})),this.#t=!0,this.#n=!1}catch(a){t===this.#o&&a?.name!=="AbortError"&&(this.#n=!0,this.#t=!0)}finally{t===this.#o&&(this.#e=!1)}}#w(e){l.go(l.withQuery(null,{panelUser:e,panelUserExt:null}))}#$(){return(this.sections??[]).filter(e=>e.parent==="users")}#x(e){l.go(l.withQuery(null,{panelSub:e,panelUser:null,panelUserExt:null}))}willUpdate(e){if(!e.has("query")&&!e.has("sections"))return;const t=this.query?.get("panelSub")??null,r=t?this.#$().find(a=>a.key===t):null;if(t&&!r){l.replace(l.withQuery(null,{panelSub:null,panelRole:null}));return}r?this.#s!==r.key&&this.#S(r):(this.#s=null,this.#h=null)}async#S(e){this.#s=e.key;try{await $.load(e.entry)}catch(t){this.#s===e.key&&w.reportError(t);return}this.#s===e.key&&(this.#h=e)}disconnectedCallback(){super.disconnectedCallback(),this.#b.stop(),U(this);for(const e of this.#k)e();this.#k=[]}#q=(e,t)=>e.key==="status"?L[t.status]?.()??t.status:e.key==="role"?this.#v(t):t[e.key];#v(e){return!e.extra&&!e.excluded?e.role:n`${e.role}<br />${e.extra?n`<span class="diff-extra" style="color: var(--effwerk-green)">+${e.extra}</span>`:o}${e.extra&&e.excluded?" ":o}${e.excluded?n`<span class="diff-excluded" style="color: var(--effwerk-red)">-${e.excluded}</span>`:o}`}#U(){const e=this.#l.trim().toLowerCase();return e?this.#a.filter(t=>t.email.toLowerCase().includes(e)||(t.name??"").toLowerCase().includes(e)):this.#a}render(){const e=d.personal().user,t=this.#U(),r=e.admin,a=this.query?.get("panelUser")??null,h=this.#h;return n`
      <effwerk-page open fit width="680" icon="/icons/home_storage_gear.svg" heading=${i("Management panel – @{name}",{name:e.name||e.email})}>
      <panel-bar .sections=${this.sections} current="users"></panel-bar>
      ${r?o:n`<p class="note" role="note">${i("You can view accounts; only administrators can change them.")}</p>`}
      <effwerk-table-card flat ?loading=${this.#e&&!this.#t}>
        ${r?n`<effwerk-icon-button slot="head" icon="/icons/add_2.svg" tone="quiet" size="38" label=${i("New account")} @click=${()=>this.#w("new")}></effwerk-icon-button>
              ${this.#$().map(s=>n`<effwerk-icon-button slot="head" icon="/icons/admin_panel_settings.svg" tone="quiet" size="38" label=${d.labelOf(s)} @click=${()=>this.#x(s.key)}></effwerk-icon-button>`)}`:o}
        <effwerk-filter
          slot="head"
          no-panel
          count=${t.length}
          searchable
          search=${this.#l}
          @effwerk-search=${s=>{s.stopPropagation(),l.replace(l.withQuery(null,{panelUsersQ:s.detail.value.trim()?s.detail.value:null}))}}
        ></effwerk-filter>
        ${this.#y.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#y.name}
          stack=${this.#y.stack}
          aria-label=${i("Accounts")}
          empty-text=${this.#t?this.#l.trim()?i("No matching accounts"):i("No accounts yet"):i("Loading…")}
          ?clear-filters=${this.#t&&!!this.#l.trim()}
          ?busy=${this.#e}
          failed=${this.#n?t.length?i("Loading failed, the rows below are from the previous load."):i("Loading failed."):o}
          openable
          page-size="0"
          .columns=${C()}
          .rows=${t}
          .cell=${this.#q}
          @effwerk-pick=${s=>{s.stopPropagation(),this.#w(s.detail.row.id)}}
          @effwerk-clear-filters=${s=>{s.stopPropagation(),l.replace(l.withQuery(null,{panelUsersQ:null}))}}
          @effwerk-retry=${s=>{s.stopPropagation(),this.#e||this.#r()}}
        ></effwerk-table>
      </effwerk-table-card>
      </effwerk-page>
      ${a?n`<panel-user-editor .userId=${a} .roles=${this.#d} .admin=${r} .query=${this.query}></panel-user-editor>`:o}
      ${h&&h.key===this.query?.get("panelSub")?b`<${u(h.tag)} .query=${this.query}></${u(h.tag)}>`:o}
    `}}customElements.get("panel-users")||customElements.define("panel-users",E);export{E as PanelUsers};
