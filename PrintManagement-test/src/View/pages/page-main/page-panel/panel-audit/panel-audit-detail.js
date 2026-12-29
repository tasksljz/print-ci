/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as m,html as s,css as p,nothing as b}from"../../../../lit.js";import{tokens as k}from"../../../../components/theme.js";import{stateChanged as o}from"../../../../utils/state.js";import{Lifetime as $}from"../../../../utils/lifetime.js";import*as w from"../../../../service/api.js";import*as l from"../../../../service/router.js";import*as g from"./auditapi.js";import{actionText as y,auditTexts as d,changeParts as v,fieldLabel as x,objectText as f}from"./auditformat.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-readout.js";import{T as i,subscribe as I,unsubscribe as j}from"../../../../utils/i18n.js";class E extends m{static properties={auditId:{attribute:!1}};static styles=[k,p`
      :host {
        display: contents;
      }

      .missing {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
      }
    `];#i=void 0;#s={};get#t(){return this.#i}set#t(e){const t=this.#i;this.#i=e,o(this,"#row",t,e)}#r=0;constructor(){super(),this.auditId=null,this.addEventListener("effwerk-close",e=>{e.stopPropagation(),l.closeTo(l.withQuery(null,{panelAudit:null}))})}#a=new $;connectedCallback(){super.connectedCallback(),this.#a.start(),I(this)}disconnectedCallback(){super.disconnectedCallback(),this.#a.stop(),j(this)}#n=!1;get#e(){return this.#n}set#e(e){const t=this.#n;this.#n=e,o(this,"#failed",t,e)}willUpdate(e){e.has("auditId")&&this.auditId&&(this.#t=void 0,this.#e=!1,this.#o())}async#o(){const e=++this.#r;try{const t=await g.search({id:this.auditId},{signal:this.#a.signal});if(e!==this.#r)return;this.#s=t.texts??{},this.#t=t.list[0]??null,this.#e=!1}catch(t){if(e!==this.#r||t?.name==="AbortError"||t instanceof w.ApiError&&(t.status===401||t.code===40102))return;this.#e=!0}}#l=e=>{e.stopPropagation();const t=this.#t;if(e.detail?.value!=="object"||!t)return;const r=f(d({texts:this.#s}),t);this.dispatchEvent(new CustomEvent("panel-audit-object",{detail:{entity:t.entity,entityId:t.entityId,object:r},bubbles:!0,composed:!0}))};#d(e){return e.user===null?i("System"):e.user.name??i("Unknown user")}#f(e){const t=d({texts:this.#s}),r=Object.entries(e.diff&&typeof e.diff=="object"?e.diff:{});return s`
      <effwerk-fieldset label=${i("Basic information")} columns="2">
        <effwerk-readout label=${i("Time")} type="datetime" value=${e.at}></effwerk-readout>
        <effwerk-readout label=${i("Operator")} value=${this.#d(e)}></effwerk-readout>
        <effwerk-readout label=${i("Object")} value=${f(t,e)}></effwerk-readout>
        <effwerk-readout label=${i("Action")} value=${y(t,e.entity,e.action)}></effwerk-readout>
        <!-- 表名和行 id 合成一项（「demo_item #3」）：只给核对、排查用，给人看的名字在上面的「对象」；它和请求号可能很长，各占一整行 -->
        <effwerk-readout label=${i("Internal identifier")} multiline value=${`${e.entity} #${e.entityId}`} style="grid-column: span 2"></effwerk-readout>
        <effwerk-readout label=${i("Request id")} multiline value=${e.reqId??""} style="grid-column: span 2"></effwerk-readout>
      </effwerk-fieldset>
      ${r.length?s`<effwerk-fieldset label=${i("Changes")} columns="2">
            ${r.map(([a,u])=>{const{before:c,after:h}=v(a,u,t,e.entity),n=x(t,e.entity,a);return s`
                <effwerk-readout label=${i("@{field} · before",{field:n})} multiline value=${c}></effwerk-readout>
                <effwerk-readout label=${i("@{field} · after",{field:n})} multiline value=${h}></effwerk-readout>
              `})}
          </effwerk-fieldset>`:s`<p class="missing">${i("No field changes were recorded")}</p>`}
    `}render(){const e=this.#t;return s`
      <effwerk-page
        open
        level="1"
        width="640"
        icon="/icons/article.svg"
        heading=${i("Audit record · #@{id}",{id:this.auditId??""})}
        ?busy=${e===void 0&&!this.#e}
        failed=${this.#e?i("Loading failed."):""}
        .menu=${e?[{value:"object",label:i("All records of this object")}]:[]}
        @effwerk-menu=${this.#l}
        @effwerk-retry=${t=>{t.stopPropagation(),this.#o()}}
      >
        ${e===void 0?b:e===null?s`<p class="missing">${i("This record does not exist or you cannot view it")}</p>`:this.#f(e)}
      </effwerk-page>
    `}}customElements.get("panel-audit-detail")||customElements.define("panel-audit-detail",E);export{E as PanelAuditDetail};
