/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as b,css as h,html as r,nothing as a}from"../../../lit.js";import{tokens as k}from"../../../components/theme.js";import{source as $,subscribe as w,unsubscribe as y}from"../../../utils/i18n.js";import*as n from"../service/apispec.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-json-view.js";import"../../../components/effwerk-copy-button.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";const t=$("openapi"),p={key:"name",get label(){return t("Name")},width:"250px"},d={key:"type",get label(){return t("Type")},width:"150px"},f={key:"required",get label(){return t("Required")},width:"70px"},c={key:"desc",get label(){return t("Description")},width:"1fr"},g=[p,{key:"in",get label(){return t("Position")},width:"90px"},d,f,c],E=[p,d,f,c],m=[p,d,c],x=[{key:"name",get label(){return t("Value")},width:"250px"},{key:"desc",get label(){return t("Meaning")},width:"1fr"}],R=[{key:"name",get label(){return t("Code")},width:"90px"},{key:"http",label:"HTTP",width:"70px"},{key:"desc",get label(){return t("Meaning")},width:"1fr"}],l=u=>n.flatten(u).map(e=>({name:e.name,in:e.in,type:n.typeText(e),required:e.required?t("Yes"):"",desc:e.desc()}));class v extends b{static properties={entry:{attribute:!1},address:{attribute:!1}};static styles=[k,h`
      /* 包着 effwerk-page 的组件宿主不占位（RULES §4） */
      :host {
        display: contents;
      }

      .body {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      effwerk-table {
        --effwerk-clamp-lines: 10;
      }

      p {
        margin: 0;
        font-size: 14px;
        line-height: 20px;
        user-select: text;
      }
    `];constructor(){super(),this.entry=null,this.address=""}connectedCallback(){super.connectedCallback(),w(this)}disconnectedCallback(){super.disconnectedCallback(),y(this)}#e(e,s,i){return r`<effwerk-table-card label=${e}><effwerk-table variant="card" aria-label=${e} page-size="0" row-key="name" .columns=${s} .rows=${i}></effwerk-table></effwerk-table-card>`}#t(e,s){return r`<effwerk-json-view label=${e} indent="2" .value=${s}>
      <effwerk-copy-button slot="trailing" tone="plain" size="24" .text=${JSON.stringify(s,null,2)}></effwerk-copy-button>
    </effwerk-json-view>`}#s(...e){return n.valuesOf(...e).map(s=>this.#e(n.VALUES[s].title(),x,n.VALUES[s].rows.map(([i,o])=>({name:i,desc:o()}))))}#r(e){return r`
      <effwerk-input label=${t("Request")} readonly .value=${`${e.method} ${this.address}${e.path}`}>
        <effwerk-copy-button slot="trailing" tone="plain" size="24" label=${t("Copy as curl command")} .text=${n.curlOf(e,this.address)}></effwerk-copy-button>
      </effwerk-input>
      <p>${e.desc()}</p>
      ${e.params?this.#e(t("Parameters"),g,l(e.params)):a}
      ${e.body?r`${this.#e(t("Request content"),E,l(e.body))}${e.notes?r`<p>${e.notes()}</p>`:a}${this.#t(t("Request example"),e.bodyExample)}`:a}
      ${e.statusDesc?r`<p>${e.statusDesc()}</p>`:a}
      ${this.#e(t("Response: data"),m,l(e.data))}
      ${this.#t(t("Response example"),n.answerOf(e))}
      ${this.#s(e.params,e.body,e.data)}
      ${this.#e(t("Error codes"),R,e.errors.map(s=>({name:String(s),http:String(n.httpStatus(s)),desc:n.ERRORS[s]()})))}`}#n(e){return r`
      <effwerk-input label=${t("Event")} readonly .value=${e.names.join(", ")}></effwerk-input>
      ${e.desc?r`<p>${e.desc()}</p>`:a}
      ${this.#e(t("Content"),m,l(e.fields))}
      ${this.#t(t("Example"),e.example)}
      ${this.#s(e.fields)}`}render(){const{endpoint:e,webhook:s}=this.entry??{},i=e??s;return i?r`<effwerk-page open level="2" width="1000" icon="/icons/article.svg" heading=${i.title()}
      @effwerk-close=${o=>{o.target===o.currentTarget&&(o.stopPropagation(),this.dispatchEvent(new CustomEvent("openapi-guide-detail-close",{bubbles:!0,composed:!0})))}}><div class="body">${e?this.#r(e):this.#n(s)}</div></effwerk-page>`:a}}customElements.get("openapi-guide-detail")||customElements.define("openapi-guide-detail",v);export{v as OpenapiGuideDetail};
