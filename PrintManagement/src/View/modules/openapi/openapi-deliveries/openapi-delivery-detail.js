/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as p,css as u,html as s,nothing as o}from"../../../lit.js";import{tokens as c}from"../../../components/theme.js";import{stateChanged as m}from"../../../utils/state.js";import{DASH as n,formatTyped as d}from"../../../utils/format.js";import{latest as w}from"../../../utils/latest.js";import{Lifetime as h}from"../../../utils/lifetime.js";import{source as k,subscribe as y,unsubscribe as $}from"../../../utils/i18n.js";import*as l from"../../../service/api.js";import*as a from"../../../service/events.js";import*as f from"../../../service/router.js";import*as b from"../../../service/toast.js";import{DELIVERY_STATE_LABEL as v,label as g}from"../service/openapienums.js";import{DELIVERY_STATE_COLOR as E,contentText as x,reasonText as T}from"../service/deliverytext.js";import*as A from"../service/openapiapi.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-json-view.js";import"../../../components/effwerk-copy-button.js";const r=k("openapi");class L extends p{static properties={itemId:{attribute:!1},listHref:{attribute:!1}};static styles=[c,u`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }

      .body {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }
    `];#t=null;get#e(){return this.#t}set#e(e){const t=this.#t;this.#t=e,m(this,"#item",t,e)}#r=new h;#o=w(()=>this.#r.signal);#i=null;constructor(){super(),this.itemId=null,this.listHref=null}connectedCallback(){super.connectedCallback(),y(this),this.#r.start();const e=[a.on("openapi.deliveries",()=>{this.#s({quiet:!0})}),a.on("sys.reconnected",()=>{this.#s({quiet:!0})})];this.#i=()=>{for(const t of e)t()}}disconnectedCallback(){super.disconnectedCallback(),$(this),this.#r.stop(),this.#i?.(),this.#i=null}willUpdate(e){e.has("itemId")&&(this.#e=null,this.#s())}async#s({quiet:e=!1}={}){const t=this.#o.next();try{const i=await A.delivery(this.itemId,{signal:t.signal});t.current&&(this.#e=i)}catch(i){if(!t.current||e||i?.name==="AbortError")return;i instanceof l.ApiError&&i.status===404?b.warn(r("This push record does not exist")):l.reportError(i),f.closeTo(this.listHref)}}#n(e){const t=i=>i?d("datetime",i):n;return s`<div class="body">
      <effwerk-fieldset columns="2">
        <effwerk-input label=${r("Connected system")} readonly .value=${e.clientLabel}></effwerk-input>
        <effwerk-input label=${r("Content")} readonly .value=${x(e)}></effwerk-input>
        <effwerk-input label=${r("Status")} readonly .value=${g(v,e.state)} style=${"--effwerk-input-color: var(--effwerk-"+E[e.state]+")"}></effwerk-input>
        <effwerk-input label=${r("Pushes")} readonly .value=${String(e.attempts)}></effwerk-input>
        <effwerk-input label=${r("Created")} readonly .value=${t(e.createdAt)}></effwerk-input>
        ${e.state==="PENDING"?s`<effwerk-input label=${r("Next attempt")} readonly .value=${t(e.nextAt)}></effwerk-input>`:s`<effwerk-input label=${e.state==="DELIVERED"?r("Delivered at"):r("Given up at")} readonly .value=${t(e.deliveredAt??e.givenUpAt)}></effwerk-input>`}
        <effwerk-input label=${r("Sent to")} readonly .value=${e.url??n} style="grid-column: span 2"></effwerk-input>
        ${e.lastError?s`<effwerk-input label=${r("Reason")} readonly .value=${T(e.lastError)} style="grid-column: span 2"></effwerk-input>`:o}
      </effwerk-fieldset>
      <effwerk-fieldset columns="1">
        <effwerk-json-view label=${r("Request body")} indent="2" .value=${e.payload}>
          <effwerk-copy-button slot="trailing" tone="plain" size="24" .text=${JSON.stringify(e.payload,null,2)}></effwerk-copy-button>
        </effwerk-json-view>
      </effwerk-fieldset>
    </div>`}render(){const e=this.#e;return s`<effwerk-page open level="2" width="700" icon="/icons/article.svg" heading=${e?`${r("Push log")} #${e.id}`:""}
      @effwerk-close=${t=>{t.target===t.currentTarget&&(t.stopPropagation(),f.closeTo(this.listHref))}}>${e?this.#n(e):o}</effwerk-page>`}}customElements.get("openapi-delivery-detail")||customElements.define("openapi-delivery-detail",L);export{L as OpenapiDeliveryDetail};
