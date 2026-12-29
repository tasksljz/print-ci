/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as s,html as t,css as n}from"../../lit.js";import{tokens as i}from"../../components/theme.js";import"../../components/effwerk-icon.js";import*as o from"../../service/session.js";import{T as e,subscribe as a,unsubscribe as r}from"../../utils/i18n.js";class c extends s{static styles=[i,n`
      :host {
        display: flex;
        align-items: center;
        gap: 10px;
        margin-top: 5px;
        color: var(--effwerk-text-muted);
        font-size: 15px;
        line-height: 20px;
      }

      effwerk-icon {
        flex: none;
        color: var(--effwerk-icon);
      }
    `];connectedCallback(){super.connectedCallback(),a(this)}disconnectedCallback(){super.disconnectedCallback(),r(this)}render(){return t`
      <effwerk-icon name="/icons/app_registration.svg"></effwerk-icon>
      <span>${o.personal()?.user?.admin?e("No features are available. No business module is enabled in this system yet."):e("This account has no permissions yet, please contact the administrator")}</span>
    `}}customElements.get("main-placeholder")||customElements.define("main-placeholder",c);export{c as MainPlaceholder};
