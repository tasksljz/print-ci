/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as c,css as f,html as s,nothing as u}from"../../lit.js";import{tokens as m}from"../../components/theme.js";import{formatTimestamp as k}from"../../utils/format.js";import{source as h,subscribe as b,unsubscribe as w}from"../../utils/i18n.js";import*as a from"../../service/router.js";import*as g from"../../service/session.js";import*as n from"./service/apispec.js";import{markdownDocument as y}from"./service/apidocmd.js";import{openapiDocument as $}from"./service/apidocopenapi.js";import"./openapi-guide/openapi-guide-detail.js";import"../../components/effwerk-page.js";import"../../components/effwerk-fieldset.js";import"../../components/effwerk-input.js";import"../../components/effwerk-json-view.js";import"../../components/effwerk-copy-button.js";import"../../components/effwerk-table.js";import"../../components/effwerk-table-card.js";const r=h("openapi"),O=[{key:"method",get label(){return r("Method")},width:"80px"},{key:"path",get label(){return r("Path")},width:"240px"},{key:"title",get label(){return r("Description")},width:"1fr"}],v=[{key:"names",get label(){return r("Event")},width:"320px"},{key:"title",get label(){return r("Description")},width:"1fr"}],E=[{key:"code",get label(){return r("Code")},width:"90px"},{key:"http",label:"HTTP",width:"70px"},{key:"meaning",get label(){return r("Meaning")},width:"1fr"}];function d(p,t,i){const e=document.createElement("a");e.href=URL.createObjectURL(new Blob([i],{type:t})),e.download=p,document.body.append(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),6e4)}class R extends c{static properties={base:{attribute:!1},route:{attribute:!1}};static styles=[m,f`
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

      ul {
        margin: 0;
        padding-inline-start: 20px;
        font-size: 14px;
        line-height: 20px;
        user-select: text;
      }

      li + li {
        margin-top: 5px;
      }
    `];constructor(){super(),this.base=null,this.route=null}connectedCallback(){super.connectedCallback(),b(this)}disconnectedCallback(){super.disconnectedCallback(),w(this)}willUpdate(t){const i=this.route?.segments??[];t.has("route")&&i.length&&(i.length>1||!this.#t)&&a.replace(a.layerHref([],this.route.query))}get#t(){const t=this.route?.segments?.[0],i=n.ENDPOINTS.find(o=>o.key===t);if(i)return{endpoint:i};const e=n.WEBHOOKS.find(o=>`webhook-${o.key}`===t);return e?{webhook:e}:null}#i(t){const i=`${location.origin}/api/v1/print/ext`,{version:e}=g.personal(),o=r("Print API");if(t==="markdown"){const l=k(new Date().toISOString());d(`print-api-${e}.md`,"text/markdown;charset=utf-8",y({base:i,title:o,version:e,date:l}))}else d(`print-api-${e}.openapi.json`,"application/json",`${JSON.stringify($({base:i,title:o,version:e}),null,2)}
`)}#r(t){a.go(a.layerHref([t],this.route?.query??new URLSearchParams))}#o(t){return s`<div><ul>${t.map(i=>s`<li>${i()}</li>`)}</ul></div>`}#e(t,i,e,o=null){return s`<effwerk-table-card label=${t}><effwerk-table variant="card" aria-label=${t} page-size="0" row-key="key"
      ?openable=${!!o} .columns=${i} .rows=${e}
      @effwerk-pick=${l=>{l.stopPropagation(),this.#r(o(l.detail.row))}}></effwerk-table></effwerk-table-card>`}render(){const t=`${location.origin}/api/v1/print/ext`,i=this.#t;return s`<effwerk-page open level="1" width="1000" icon="/icons/article.svg" heading=${r("API documentation")}
      .menu=${[{value:"markdown",label:r("Download document (Markdown)")},{value:"openapi",label:r("Download OpenAPI file (JSON)")}]}
      @effwerk-menu=${e=>{e.stopPropagation(),this.#i(e.detail.value)}}
      @effwerk-close=${e=>{e.target===e.currentTarget&&(e.stopPropagation(),a.closeTo(this.base))}}>
      <div class="body">
        <effwerk-fieldset label=${r("Address and conventions")} columns="1">
          <effwerk-input label=${r("Address")} readonly .value=${t}>
            <effwerk-copy-button slot="trailing" tone="plain" size="24" .text=${t}></effwerk-copy-button>
          </effwerk-input>
          ${this.#o(n.RULES)}
        </effwerk-fieldset>
        ${n.GROUPS.map(e=>this.#e(e.title(),O,n.ENDPOINTS.filter(o=>o.group===e.key).map(o=>({key:o.key,method:o.method,path:o.path,title:o.title()})),o=>o.key))}
        ${this.#e("Webhook",v,n.WEBHOOKS.map(e=>({key:e.key,names:e.names.join(", "),title:e.title()})),e=>`webhook-${e.key}`)}
        <effwerk-fieldset label=${r("Receiving webhooks")} columns="1">
          ${this.#o(n.WEBHOOK_RULES)}
          <effwerk-json-view label=${r("Request headers")} indent="2" .value=${{"webhook-id":"cb_123_4","webhook-timestamp":"1797840000","webhook-signature":"v1,K5oZfzN95Z9UVu1EsfQmfVNQhnkZ2pj9o9NDN/H/pI4="}}></effwerk-json-view>
          <div><ul>${n.WEBHOOK_HEADERS.map(e=>s`<li>${e.name}: ${e.desc()}</li>`)}</ul></div>
        </effwerk-fieldset>
        ${this.#e(r("Error codes"),E,Object.keys(n.ERRORS).map(e=>({key:e,code:e,http:String(n.httpStatus(e)),meaning:n.ERRORS[e]()})))}
      </div>
    </effwerk-page>
    ${i?s`<openapi-guide-detail .entry=${i} .address=${t} @openapi-guide-detail-close=${e=>{e.stopPropagation(),a.closeTo(a.layerHref([],this.route?.query??new URLSearchParams))}}></openapi-guide-detail>`:u}`}}customElements.get("openapi-guide")||customElements.define("openapi-guide",R);export{R as OpenapiGuide};
