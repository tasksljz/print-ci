/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as p,html as r,css as g,nothing as a}from"../../../lit.js";import{tokens as k}from"../../../components/theme.js";import{stateChanged as o}from"../../../utils/state.js";import{Lifetime as v}from"../../../utils/lifetime.js";import{formatTimestamp as l}from"../../../utils/format.js";import*as n from"../../../service/api.js";import*as f from"../../../service/router.js";import*as c from"../../../service/toast.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-filter.js";import{TableView as b}from"../../../service/tableview.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-timeline.js";import"../../../components/effwerk-button.js";import"../../../components/effwerk-icon-button.js";import"../../../components/effwerk-confirm.js";import{T as t,subscribe as y,unsubscribe as $}from"../../../utils/i18n.js";const w=Object.freeze({active:()=>t("In use"),logout:()=>t("Signed out"),revoked:()=>t("Signed out remotely"),replaced:()=>t("Signed out by a sign-in on another device"),password:()=>t("Signed out by a password change"),disabled:()=>t("Signed out because the account was disabled"),security:()=>t("Signed out after too many wrong passwords"),expired:()=>t("Expired")}),u=Object.freeze({desktop:()=>t("Computer browser"),mobile:()=>t("Mobile browser"),pwa:()=>t("Home screen app")}),d=h=>(u[h]??u.desktop)(),S=()=>[{key:"device",label:t("Device"),width:"1fr",min:"160px",stack:"title"},{key:"kind",label:t("Type"),width:"130px",stack:"sub"},{key:"ip",label:t("IP address"),width:"150px"},{key:"lastSeenAt",label:t("Last used"),width:"180px",type:"datetime",stack:"wide"}];class x extends p{static properties={userId:{attribute:!1},canRevoke:{attribute:!1},level:{type:Number},param:{type:String}};static styles=[k,g`
      :host {
        display: contents;
      }

      .muted {
        color: var(--effwerk-text-muted);
      }

      .note {
        margin: 0 0 0 3px;
        font-size: 14px;
        line-height: 20px;
      }

      /* 网格里单独摆的按钮不拉满一行（同 RULES §4 版式第 7 条竖排 flex 里的 align-self: flex-start） */
      .more {
        justify-self: start;
      }
    `];#l=null;get#o(){return this.#l}set#o(e){const i=this.#l;this.#l=e,o(this,"#devices",i,e)}#c=null;get#t(){return this.#c}set#t(e){const i=this.#c;this.#c=e,o(this,"#history",i,e)}#d=!1;get#i(){return this.#d}set#i(e){const i=this.#d;this.#d=e,o(this,"#loadingMore",i,e)}#h=!1;get#s(){return this.#h}set#s(e){const i=this.#h;this.#h=e,o(this,"#busy",i,e)}#f=!1;get#e(){return this.#f}set#e(e){const i=this.#f;this.#f=e,o(this,"#failed",i,e)}#a=new v;#u=new b(this,"devices");#n=0;constructor(){super(),this.userId=null,this.canRevoke=!1,this.level=1,this.param="panelDevices",this.addEventListener("effwerk-close",e=>{e.stopPropagation(),f.closeTo(f.withQuery(null,{[this.param]:null}))})}connectedCallback(){super.connectedCallback(),this.#a.start(),y(this),this.#m()}disconnectedCallback(){super.disconnectedCallback(),this.#a.stop(),$(this)}get#r(){return this.userId?`/users/${encodeURIComponent(this.userId)}/sessions`:"/profile/sessions"}async#m(){const e=++this.#n,i={signal:this.#a.signal};try{const[s,m]=await Promise.all([n.get(this.#r,void 0,i),n.get(`${this.#r}/history`,void 0,i)]);if(e!==this.#n)return;this.#o=s,this.#t=m,this.#e=!1}catch(s){if(e!==this.#n||s?.name==="AbortError"||s instanceof n.ApiError&&(s.status===401||s.code===40102))return;this.#e=!0}}async#p(){const e=this.#t;if(!e?.more||this.#i)return;const i=this.#n;this.#i=!0;try{const s=await n.get(`${this.#r}/history`,{before:e.items.at(-1).id},{signal:this.#a.signal});if(i!==this.#n)return;this.#t={items:[...e.items,...s.items],more:s.more},this.#e==="more"&&(this.#e=!1)}catch(s){if(i!==this.#n||s?.name==="AbortError"||s instanceof n.ApiError&&(s.status===401||s.code===40102))return;this.#e!==!0&&(this.#e="more")}finally{this.#i=!1}}async#g(e){if(!this.#s){this.#s=!0;try{const i=e?`${this.#r}/${encodeURIComponent(e)}/revoke`:`${this.#r}/${this.userId?"revoke-all":"revoke-others"}`,s=await n.post(i);c.info(t("@{n} device signed out",{n:s.revoked,plural:"@{n} devices signed out"}))}catch(i){if(i instanceof n.ApiError&&(i.status===401||i.code===40102))return;i instanceof n.ApiError&&i.unknown?c.warn(t("The result is unknown, please refresh to check")):c.error(i?.message??t("The operation failed"))}finally{this.#s=!1}await this.#m()}}#k(){const e=(this.#o?.devices??[]).some(i=>!i.current);return!this.canRevoke||!e?[]:this.#s?[{value:"revoke-all",label:t("Signing out…"),disabled:!0}]:this.userId?[{value:"revoke-all",label:t("Sign out all devices"),confirm:t("Sign out all devices of this account?"),confirmColor:"green"}]:[{value:"revoke-all",label:t("Sign out all other devices"),confirm:t("Sign out all devices except this one?"),confirmColor:"green"}]}#v=(e,i)=>{if(e.key==="device"){const s=i.device??t("Unknown device");return i.current?r`${s} <span class="muted">${t("(this device)")}</span>`:s}return e.key==="kind"?d(i.kind):e.key==="ip"?i.ip??"":i[e.key]};#b(e){return!this.canRevoke||e.current?a:r`
      <effwerk-confirm color="green" message=${t("Sign out this device?")} @effwerk-confirm=${()=>{this.#g(e.id)}}>
        <effwerk-icon-button slot="anchor" icon="/icons/logout.svg" label=${t("Sign out device")} ?disabled=${this.#s}></effwerk-icon-button>
      </effwerk-confirm>
    `}get#y(){return(this.#t?.items??[]).map(e=>({key:e.id,title:e.device??t("Unknown device"),time:l(e.createdAt),meta:e.loginIp??e.ip??"",detail:[`${(w[e.state]??(()=>e.state))()}${e.current?` · ${t("This device")}`:""}`,t("Last used: @{time}",{time:l(e.lastSeenAt)})+(e.ip&&e.ip!==e.loginIp?` (${e.ip})`:""),e.expiresAt?`${d(e.kind)} · ${t("Sign-in needed again if not used by @{time}",{time:l(e.expiresAt)})}`:d(e.kind)].join(`
`),tone:e.state==="active"?"green":"grey",current:e.state==="active"}))}render(){const e=this.#o,i=this.#t;return r`
      <effwerk-page
        open
        level=${this.level}
        width="620"
        icon="/icons/devices.svg"
        heading=${t("Signed-in devices")}
        failed=${this.#e?t("Loading failed."):""}
        .menu=${this.#k()}
        @effwerk-retry=${s=>{s.stopPropagation(),this.#e==="more"?this.#p():this.#m()}}
        @effwerk-menu=${s=>{s.stopPropagation(),s.detail.value==="revoke-all"&&this.#g(null)}}
      >
        ${e?.singleDevice?r`<p class="note muted" role="note">${t("This account can only be signed in on one device; signing in on another device signs out this one.")}</p>`:a}
        <!-- 列表页版式（RULES §4 版式清单 1、2）：一张 effwerk-table-card，卡片头是条数和卡片 / 列表切换（面板标题就是「登录的设备」，不另写标题） -->
        <effwerk-table-card ?loading=${!e}>
          <effwerk-filter slot="head" no-panel count=${e?(e.devices??[]).length:a}></effwerk-filter>
          ${this.#u.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#u.name}
            stack=${this.#u.stack}
            aria-label=${t("Signed in now")}
            empty-text=${e?t("Not signed in on any device"):t("Loading…")}
            ?busy=${!e}
            page-size="0"
            .columns=${S()}
            .rows=${e?.devices??[]}
            .cell=${this.#v}
            .rowActions=${s=>this.#b(s)}
          ></effwerk-table>
        </effwerk-table-card>
        <effwerk-fieldset label=${t("Usage log")} columns="1">
          <effwerk-timeline empty-text=${i?t("No records yet"):t("Loading…")} ?busy=${!i} .items=${this.#y}></effwerk-timeline>
          ${i?.more?r`<effwerk-button class="more" color="outline" ?disabled=${this.#i} @click=${()=>{this.#p()}}>${this.#i?t("Loading…"):t("Load earlier records")}</effwerk-button>`:a}
        </effwerk-fieldset>
      </effwerk-page>
    `}}customElements.get("panel-devices")||customElements.define("panel-devices",x);export{x as PanelDevices};
