/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as a,html as i,css as h,nothing as u}from"../lit.js";import{tokens as c}from"../components/theme.js";import{stateChanged as o}from"../utils/state.js";import*as r from"./api.js";import"../components/effwerk-page.js";import"../components/effwerk-form.js";import"../components/effwerk-input.js";import{T as n,subscribe as f,unsubscribe as m}from"../utils/i18n.js";class p extends a{static properties={level:{type:Number},width:{type:Number},icon:{type:String},heading:{type:String},text:{type:String},confirmLabel:{type:String,attribute:"confirm-label"},fields:{attribute:!1},submit:{attribute:!1}};static styles=[c,h`
      :host {
        display: contents;
      }

      .muted {
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }
    `];#i=!1;get#e(){return this.#i}set#e(t){const e=this.#i;this.#i=t,o(this,"#busy",e,t)}#o=null;get#t(){return this.#o}set#t(t){const e=this.#o;this.#o=t,o(this,"#result",e,t)}#r={};get#s(){return this.#r}set#s(t){const e=this.#r;this.#r=t,o(this,"#errors",e,t)}constructor(){super(),this.level=2,this.width=400,this.icon="",this.heading="",this.text="",this.confirmLabel="",this.fields=[],this.submit=null}connectedCallback(){super.connectedCallback(),f(this)}disconnectedCallback(){super.disconnectedCallback(),m(this)}#n=t=>{t.stopPropagation(),!this.#e&&this.dispatchEvent(new CustomEvent("panel-action-close",{bubbles:!0,composed:!0}))};async#l(t){if(t.stopPropagation(),this.#e||typeof this.submit!="function")return;const e=t.detail.values;this.#e=!0,this.#t=null,this.#s={};let s;try{s=await this.submit(e)}catch(l){this.#a(l);return}finally{this.#e=!1}this.dispatchEvent(new CustomEvent("panel-action-done",{bubbles:!0,composed:!0,detail:{data:s}}))}#a(t){if(!(t instanceof r.ApiError)){this.#t={text:t?.message??n("The operation failed"),ok:!1};return}if(!(t.status===401||t.code===40102)){if(t.unknown){this.#t={text:n("The result is unknown, please refresh to check"),ok:!1};return}if(t.code===40001){const e=r.serverErrors(t,(this.fields??[]).map(s=>({key:s.name,label:s.label})));this.#s=e.fields,this.#t=e.result;return}this.#t={text:t.message,ok:!1}}}render(){const t=this.fields??[];return i`
      <effwerk-page open level=${this.level} width=${this.width} icon=${this.icon} heading=${this.heading} @effwerk-close=${this.#n}>
        ${this.text?i`<div class="muted">${this.text}</div>`:u}
        <slot></slot>
        <effwerk-form submit-label=${this.confirmLabel} ?submitting=${this.#e} .result=${this.#t} allow-unchanged @effwerk-form-submit=${this.#l}>
          ${t.map(e=>i`<effwerk-input name=${e.name} label=${e.label} help=${e.help??""} type=${e.type??"text"} autocomplete=${e.autocomplete??"off"} ?no-autofill=${e.noAutofill??!1} required .error=${this.#s[e.name]??""}></effwerk-input>`)}
        </effwerk-form>
      </effwerk-page>
    `}}customElements.get("panel-action")||customElements.define("panel-action",p);export{p as PanelAction};
