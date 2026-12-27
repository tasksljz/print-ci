/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as o,html as r,css as i}from"../../../../lit.js";import{tokens as n}from"../../../../components/theme.js";import{levelLabel as a}from"./logsettingsformat.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-form.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-select.js";import{T as e,subscribe as u,unsubscribe as f}from"../../../../utils/i18n.js";class c extends o{static properties={options:{attribute:!1},hours:{attribute:!1}};static styles=[n,i`
      :host {
        display: contents;
      }

      effwerk-select {
        display: block;
        --effwerk-select-height: 42px;
        --effwerk-select-width: 100%;
      }
    `];constructor(){super(),this.options=[],this.hours=[],this.addEventListener("effwerk-close",l=>{l.stopPropagation(),this.dispatchEvent(new CustomEvent("panel-log-settings-module-close",{bubbles:!0,composed:!0}))})}connectedCallback(){super.connectedCallback(),u(this)}disconnectedCallback(){super.disconnectedCallback(),f(this)}#e=l=>{l.stopPropagation();const t=l.detail.values,s=t.hours==="always"?null:Number(t.hours);this.dispatchEvent(new CustomEvent("panel-log-settings-module-add",{detail:{key:t.module,level:t.level,hours:s},bubbles:!0,composed:!0}))};render(){const l=["debug","info","warn","error"].map(s=>({value:s,label:a(s)})),t=[...this.hours.map(s=>({value:String(s),label:e("@{hours} hours",{hours:s})})),{value:"always",label:e("Permanent")}];return r`
      <effwerk-page open level="2" width="480" icon="/icons/add_box_24.svg" heading=${e("Add module")}>
        <effwerk-form submit-label=${e("Add")} @effwerk-form-submit=${this.#e}>
          <effwerk-fieldset columns="1">
            <effwerk-select name="module" label=${e("Module")} required .options=${this.options}></effwerk-select>
            <effwerk-select name="level" label=${e("Level")} .options=${l} value="debug"></effwerk-select>
            <effwerk-select name="hours" label=${e("Duration")} .options=${t} value=${t[0]?.value??"always"}
              help=${e("When the time is up, the module returns to the level of its log category.")}></effwerk-select>
          </effwerk-fieldset>
        </effwerk-form>
      </effwerk-page>
    `}}customElements.get("panel-log-settings-module")||customElements.define("panel-log-settings-module",c);export{c as PanelLogSettingsModule};
