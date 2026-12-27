/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as b,html as s,css as w,nothing as p,styleMap as v}from"../../../../lit.js";import{tokens as g}from"../../../../components/theme.js";import{stateChanged as k}from"../../../../utils/state.js";import*as u from"../../../../service/api.js";import*as f from"../../../../service/session.js";import*as c from"../../../../service/toast.js";import*as n from"./profileapi.js";import{PALETTE as h,defaultColor as y}from"../../avatarpalette.js";import"../../main-avatar.js";import"../../../../components/effwerk-button.js";import"../../../../components/effwerk-fieldset.js";import{T as r,subscribe as x,unsubscribe as $}from"../../../../utils/i18n.js";const l=256;class E extends b{static styles=[g,w`
      :host {
        display: block;
      }
      /* 头像 + 右边一列（按钮、色块），中间 15；右边一列竖排，行距 10 */
      .row {
        display: flex;
        align-items: center;
        gap: 15px;
      }
      .side {
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }
      .buttons {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      .buttons effwerk-button {
        --effwerk-button-height: 38px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 15px;
      }
      .colors {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }
      /* 色块：能点的带描边（同一个底色压深一档，同 effwerk-round-button）；选中的外面再套一圈深色描边 */
      .swatch {
        box-sizing: border-box;
        width: 26px;
        height: 26px;
        margin: 0;
        padding: 0;
        border: 1px solid color-mix(in srgb, var(--swatch) 85%, black);
        border-radius: 50%;
        background: var(--swatch);
        cursor: pointer;
      }
      .swatch[aria-checked='true'] {
        box-shadow: 0 0 0 2px var(--effwerk-surface), 0 0 0 3px var(--effwerk-border-focus);
      }
      .swatch:disabled {
        cursor: default;
        opacity: 0.55;
      }
      input[type='file'] {
        display: none;
      }
    `];#t=null;get#e(){return this.#t}set#e(e){const a=this.#t;this.#t=e,k(this,"#busy",a,e)}connectedCallback(){super.connectedCallback(),x(this)}disconnectedCallback(){super.disconnectedCallback(),$(this)}#r(){this.#e||this.renderRoot.querySelector('input[type="file"]')?.click()}async#i(e){const a=e.target.files?.[0];e.target.value="",!(!a||this.#e)&&await this.#a(async()=>{const i=await A(a),t=await n.uploadAvatar(i);return n.setAvatar({image:t.id})},r("The avatar has been updated"),"upload")}#o(){return this.#a(()=>n.setAvatar({image:null}),r("The avatar image has been removed"),"remove")}#s(e){return this.#a(()=>n.setAvatar({color:e}),r("The avatar color has been saved"),"color")}async#a(e,a,i){if(!this.#e){this.#e=i;try{const t=await e();f.setAvatar(t),c.info(a),this.dispatchEvent(new CustomEvent("panel-avatar-changed",{bubbles:!0,composed:!0}))}catch(t){if(t instanceof u.ApiError&&(t.status===401||t.code===40102))return;t instanceof u.ApiError&&t.unknown?c.warn(r("The result is unknown, please refresh to check")):c.error(t?.message||r("The operation failed"))}finally{this.#e=null}}}render(){const e=f.personal().user,a=e.avatar??{fileId:null,color:null},i=a.color||y(e.id),t=this.#e;return s`
      <effwerk-fieldset label=${r("Avatar")} columns="1">
        <div class="row">
          <main-avatar size="64" .avatar=${a} .userId=${e.id} .name=${e.name} .email=${e.email}></main-avatar>
          <div class="side">
            <div class="buttons">
              <effwerk-button color="outline" ?disabled=${t} @click=${this.#r}>${t==="upload"?r("Uploading…"):a.fileId?r("Change avatar"):r("Upload avatar")}</effwerk-button>
              ${a.fileId?s`<effwerk-button color="outline" ?disabled=${t} @click=${this.#o}>${t==="remove"?r("Removing…"):r("Remove avatar")}</effwerk-button>`:p}
            </div>
            ${a.fileId?p:s`<div class="colors" role="radiogroup" aria-label=${r("Avatar color")}>
                  ${h.map(o=>s`<button
                    type="button"
                    class="swatch"
                    role="radio"
                    style=${v({"--swatch":o})}
                    aria-checked=${o===i?"true":"false"}
                    aria-label=${r("Color @{n}",{n:h.indexOf(o)+1})}
                    ?disabled=${t}
                    @click=${()=>o!==i&&this.#s(o)}
                  ></button>`)}
                </div>`}
          </div>
        </div>
      </effwerk-fieldset>
      <input type="file" accept="image/*" @change=${this.#i} />
    `}}async function A(d){let e;try{e=await createImageBitmap(d)}catch{throw new Error(r("This image cannot be opened, please choose another one"))}const a=Math.min(e.width,e.height),i=document.createElement("canvas");i.width=l,i.height=l,i.getContext("2d").drawImage(e,(e.width-a)/2,(e.height-a)/2,a,a,0,0,l,l),e.close();const t=await new Promise(m=>i.toBlob(m,"image/webp",.9));if(!t)throw new Error(r("This image cannot be opened, please choose another one"));const o=t.type==="image/webp"?"webp":"png";return new File([t],`avatar.${o}`,{type:t.type})}customElements.get("panel-profile-avatar")||customElements.define("panel-profile-avatar",E);export{E as PanelProfileAvatar};
