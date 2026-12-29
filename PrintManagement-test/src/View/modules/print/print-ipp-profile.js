/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as p,css as c,html as i,nothing as h}from"../../lit.js";import{tokens as u}from"../../components/theme.js";import{stateChanged as a}from"../../utils/state.js";import{Lifetime as m}from"../../utils/lifetime.js";import{formatTyped as l}from"../../utils/format.js";import{source as w,subscribe as b,unsubscribe as k}from"../../utils/i18n.js";import*as o from"../../service/api.js";import*as n from"../../service/toast.js";import*as d from"./service/ippapi.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-input.js";import"../../components/effwerk-button.js";import"../../components/effwerk-checkbox.js";const t=w("print");class g extends p{static properties={label:{type:String},state:{attribute:!1},disabled:{type:Boolean}};static styles=[u,c`
      :host {
        display: block;
      }

      .actions {
        grid-column: 1 / -1;
        justify-self: start;
      }
    `];#i=null;get#t(){return this.#i}set#t(e){const s=this.#i;this.#i=e,a(this,"#data",s,e)}#a=!1;get#s(){return this.#a}set#s(e){const s=this.#a;this.#a=e,a(this,"#revokeOld",s,e)}#n=!1;get#e(){return this.#n}set#e(e){const s=this.#n;this.#n=e,a(this,"#busy",s,e)}#o=!1;get#r(){return this.#o}set#r(e){const s=this.#o;this.#o=e,a(this,"#failed",s,e)}#l=new m;constructor(){super(),this.label="",this.state=void 0,this.disabled=!1}connectedCallback(){super.connectedCallback(),b(this),this.#l.start(),this.#d()}disconnectedCallback(){super.disconnectedCallback(),k(this),this.#l.stop()}async#d(){try{this.#t=await d.mine({signal:this.#l.signal}),this.#r=!1}catch(e){if(e?.name==="AbortError"||e instanceof o.ApiError&&(e.status===401||e.code===40102))return;this.#r=!0}}async#f(){if(!this.#e){this.#e=!0;try{const e=!!(this.#t?.exists&&this.#s);if(e&&!await n.confirm(t("All earlier IPP passwords stop working at once. Printers already added do not need to be added again: only change the saved password on that computer (Windows: Credential Manager → Windows Credentials). Generate a new one?"),{label:t("Generate again")}))return;const s=await d.renewMine(e);this.#s=!1,n.alert(t("IPP password: @{password}. It is shown only this once. User name: @{user}",{password:s.password,user:s.userName}),{copy:s.password}),this.#t=s,this.#d()}catch(e){if(e?.name==="AbortError"||e instanceof o.ApiError&&(e.status===401||e.code===40102))return;e instanceof o.ApiError&&e.unknown?n.warn(t("The result is unknown, please refresh to check")):n.error(e?.message??t("The operation failed"))}finally{this.#e=!1}}}render(){const e=this.#t,s=this.label||t("IPP printing");if(!e)return i`<effwerk-fieldset label=${s} columns="1">
        <effwerk-input label=${t("IPP password")} readonly .value=${this.#r?t("Loading failed."):t("Loading…")}></effwerk-input>
      </effwerk-fieldset>`;const f=e.lastUsedAt?`${l("datetime",e.lastUsedAt)} · ${e.lastUsedIp??""}`:"";return i`<effwerk-fieldset label=${s} columns="2">
      <effwerk-input label=${t("IPP password")} readonly style="grid-column: span 2" .value=${e.exists?t("Generated on @{at}",{at:l("datetime",e.createdAt)}):t("Not generated")}
        help=${e.previousCount?t("When adding the printer in Windows or macOS, enter your display name as user name and this password. @{count} earlier passwords still work for printers added before.",{count:e.previousCount}):t("When adding the printer in Windows or macOS, enter your display name as user name and this password")}></effwerk-input>
      <effwerk-input label=${t("Last used")} readonly style="grid-column: span 2" .value=${f}></effwerk-input>
      ${(e.printers??[]).map(r=>i`<effwerk-input label=${r.printerName} readonly style="grid-column: span 2" .value=${r.uri??""}
        help=${r.uri?"":t("The address for IPP clients is not set yet")}></effwerk-input>`)}
      ${e.exists?i`<effwerk-fieldset inline style="grid-column: span 2"><effwerk-checkbox label=${t("Also revoke earlier passwords (printers added before must use the new one)")}
            ?checked=${this.#s} ?disabled=${this.#e||this.disabled} @effwerk-change=${r=>this.#s=r.detail.checked}></effwerk-checkbox></effwerk-fieldset>`:h}
      <div class="actions"><effwerk-button ?disabled=${this.#e||this.disabled} @click=${()=>{this.#f()}}>
        ${this.#e?t("Generating…"):e.exists?t("Generate again"):t("Generate IPP password")}</effwerk-button></div>
    </effwerk-fieldset>`}}customElements.get("print-ipp-profile")||customElements.define("print-ipp-profile",g);export{g as PrintIppProfile};
