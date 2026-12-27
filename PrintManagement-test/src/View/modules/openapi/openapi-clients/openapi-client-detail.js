/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as k,css as b,html as l,keyed as w}from"../../../lit.js";import{tokens as y}from"../../../components/theme.js";import{stateChanged as c}from"../../../utils/state.js";import{formatTyped as g}from"../../../utils/format.js";import{keepScroll as v}from"../../../utils/keepscroll.js";import{source as $,subscribe as S,unsubscribe as x}from"../../../utils/i18n.js";import*as h from"../../../service/api.js";import*as m from"../../../service/router.js";import*as f from"../../../service/toast.js";import*as o from"../service/openapiapi.js";import{WEBHOOK_EVENT as p,WEBHOOK_EVENT_LABEL as E}from"../service/openapienums.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-multi-select.js";import"../../../components/effwerk-textarea.js";const t=$("openapi");function u(r){if(r)if(Array.isArray(r))for(const e of r)u(e);else typeof r=="string"?f.info(r):f.alert(r.text,{copy:r.copy})}class I extends k{static properties={listHref:{attribute:!1},itemHref:{attribute:!1},itemId:{attribute:!1},rows:{attribute:!1},loaded:{attribute:!1},canManage:{attribute:!1}};static styles=[y,b`
      :host {
        display: contents;
      }

      /* 表单里的下拉和输入框同高（RULES §4 版式第 9 条） */
      effwerk-select {
        --effwerk-select-height: 42px;
      }
    `];#l=!1;get#t(){return this.#l}set#t(e){const s=this.#l;this.#l=e,c(this,"#busy",s,e)}#a=null;get#e(){return this.#a}set#e(e){const s=this.#a;this.#a=e,c(this,"#result",s,e)}#o={};get#i(){return this.#o}set#i(e){const s=this.#o;this.#o=e,c(this,"#fields",s,e)}#h=null;get#s(){return this.#h}set#s(e){const s=this.#h;this.#h=e,c(this,"#saved",s,e)}#c=0;#n=h.submission();constructor(){super(),this.listHref=null,this.itemHref=null,this.itemId=null,this.rows=[],this.loaded=!1,this.canManage=!1}connectedCallback(){super.connectedCallback(),S(this)}disconnectedCallback(){super.disconnectedCallback(),x(this)}willUpdate(e){e.has("itemId")&&(this.#e=null,this.#i={},this.#n.fresh(),this.#c+=1,this.#s&&String(this.#s.id)!==this.itemId&&(this.#s=null))}updated(){this.itemId!=="new"&&this.loaded&&!this.item&&!this.#s&&(f.warn(this.texts.missing),this.closeSelf())}get isNew(){return this.itemId==="new"}get item(){return this.isNew?null:this.rows?.find(e=>String(e.id)===this.itemId)??(this.#s&&String(this.#s.id)===this.itemId?this.#s:null)}closeSelf(){m.closeTo(this.listHref)}#r(){this.dispatchEvent(new CustomEvent("openapi-clients-changed",{bubbles:!0,composed:!0}))}get fieldsSpec(){return[{key:"name",label:t("Code")},{key:"label",label:t("Display name")},{key:"note",label:t("Note")},{key:"callbackUrl",label:t("Webhook address")},{key:"webhookEvents",label:t("Events")}]}get texts(){return{heading:t("New API client"),icon:"/icons/add_box_24.svg",created:e=>[{text:t("API client @{name} created. API key: @{key} (shown only this once: copy it now and give it to the business system)",{name:e.name,key:e.key}),copy:e.key},...e.callbackSecret?[{text:t("Webhook signing secret: @{secret} (shown only this once)",{secret:e.callbackSecret}),copy:e.callbackSecret}]:[]],missing:t("This API client does not exist"),removeConfirm:t("The business system can no longer print with its API key. Delete it?"),removed:e=>t("API client @{name} deleted",{name:e.name})}}heading(e){return e.name+" · "+e.label}payload(e){return{...this.isNew?{name:e.name}:{},label:e.label,note:e.note||null,enabled:e.enabled!=="0",callbackUrl:e.callbackUrl||null,webhookEvents:e.webhookEvents??[]}}savedText(e){return e.callbackSecret?{text:t("Saved. Webhook signing secret: @{secret} (shown only this once: give it to the business system)",{secret:e.callbackSecret}),copy:e.callbackSecret}:null}extraMenu(e){const s=[{value:"renew",label:t("Renew API key"),confirm:t("The current API key stops working at once. Renew it?")}];return e?.callbackUrl&&(s.push({value:"renew-secret",label:t("Renew signing secret"),confirm:t("Webhooks are signed with the new secret at once. Renew it?")}),s.push({value:"test",label:t("Send a test push")})),s}async runMenu(e,s){if(e==="renew-secret"){const a=await o.renewCallbackSecret(s.id);return{text:t("New webhook signing secret: @{secret} (shown only this once: give it to the business system)",{secret:a.callbackSecret}),copy:a.callbackSecret}}if(e==="test")return await o.pushTest(s.id),t("Test push sent to the saved webhook address. The push log shows whether it was delivered.");if(e!=="renew")return null;const i=await o.renewKey(s.id);return{text:t("New API key: @{key} (shown only this once: copy it now and give it to the business system)",{key:i.key}),copy:i.key}}async#u(e){if(!this.#t){this.#t=!0,this.#e=null;try{u(await this.runMenu(e,this.item)),this.#r()}catch(s){this.#f(s)}finally{this.#t=!1}}}async#d(e){if(e.stopPropagation(),this.#t)return;const s=this.payload(e.detail.values);this.#t=!0,this.#e=null,this.#i={};try{const i=await(this.isNew?o.createClient(s,this.#n.key):o.updateClient(this.item.id,{...s,version:this.item.version},this.#n.key));if(this.#n.fresh(),this.#s=i,this.#r(),this.isNew||String(i.id)!==this.itemId){u(this.texts.created(i)),m.replace(this.itemHref(i.id));return}this.#e={text:t("Saved"),ok:!0},u(this.savedText(i)),v(this.renderRoot.querySelector("effwerk-form")),this.#c+=1}catch(i){i instanceof h.ApiError&&i.status>=400&&i.status<500&&this.#n.fresh(),this.#f(i)}finally{this.#t=!1}}#f(e){if(!(e instanceof h.ApiError)){this.#e={text:e?.message??t("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#e={text:t("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40901){this.#e={text:t("Someone else has changed this entry, please close and open it again"),ok:!1};return}if(e.code===40001){const s=h.serverErrors(e,this.fieldsSpec);this.#i=s.fields,this.#e=s.result;return}this.#e={text:e.message,ok:!1}}}async#m(){if(this.#t)return;const e=this.item;this.#t=!0,this.#e=null;try{await o.removeClient(e.id),this.#r(),f.info(this.texts.removed(e)),this.closeSelf()}catch(s){if(s instanceof h.ApiError&&s.status===404){this.#r(),this.closeSelf();return}this.#f(s)}finally{this.#t=!1}}render(){const e=this.item,s=this.isNew?this.texts.icon:"/icons/article.svg";if(!this.isNew&&!e)return l`<effwerk-page open level="1" width="700" icon=${s} heading=""></effwerk-page>`;const i=!this.canManage,a=n=>this.#i[n]??"",d=this.isNew||!this.canManage?[]:[...this.extraMenu(e),{value:"remove",label:t("Delete"),confirm:this.texts.removeConfirm}];return l`
      <effwerk-page
        open
        level="1"
        width="700"
        icon=${s}
        heading=${this.isNew?this.texts.heading:this.heading(e)}
        .menu=${d}
        @effwerk-menu=${n=>{n.stopPropagation(),n.detail.value==="remove"?this.#m():this.#u(n.detail.value)}}
        @effwerk-close=${n=>{n.target===n.currentTarget&&(n.stopPropagation(),this.closeSelf())}}
      >
        ${w(this.#c,l`
          <effwerk-form
            floating
            submit-label=${i?"":this.isNew?t("Create"):t("Save")}
            submitting-label=${t("Saving…")}
            ?submitting=${this.#t}
            .result=${this.#e}
            .pristineKey=${e??this.itemId}
            @effwerk-form-submit=${n=>{this.#d(n)}}
          >
            ${this.renderFields(e,a,i)}
          </effwerk-form>
        `)}
      </effwerk-page>
    `}renderFields(e,s,i){const a=[{value:"1",label:t("Enabled")},{value:"0",label:t("Disabled (the API key stops working)")}],d=Object.values(p).map(n=>({value:n,label:E[n]()}));return l`
      <effwerk-fieldset label=${t("API client")} columns="2">
        ${this.isNew?l`<effwerk-input name="name" label=${t("Code")} required help=${t("Lower-case letters, digits and hyphens, for example wms. Cannot be changed later.")} .error=${s("name")}></effwerk-input>`:l`<effwerk-input label=${t("Code")} readonly .value=${e.name}></effwerk-input>`}
        <effwerk-input name="label" label=${t("Display name")} required ?readonly=${i} .value=${e?.label??""} .error=${s("label")}></effwerk-input>
        ${this.isNew?"":l`<effwerk-input label=${t("API key")} readonly .value=${e.keyPrefix+"…"}></effwerk-input>
              <effwerk-input label=${t("Last used")} readonly .value=${e.lastUsedAt?g("datetime",e.lastUsedAt):t("Never")}></effwerk-input>`}
        ${i||this.isNew?"":l`<effwerk-select name="enabled" label=${t("Status")} .options=${a} .value=${e.enabled?"1":"0"}></effwerk-select>`}
      </effwerk-fieldset>
      <effwerk-fieldset label=${t("Webhook")} columns="1">
        <effwerk-input name="callbackUrl" label=${t("Webhook address")} ?readonly=${i}
          placeholder=${t("Leave empty for no webhook")}
          .value=${e?.callbackUrl??""} .error=${s("callbackUrl")}></effwerk-input>
        <effwerk-multi-select name="webhookEvents" label=${t("Events")} ?readonly=${i} .options=${d} .values=${e?.webhookEvents??[p.JOB]} .error=${s("webhookEvents")}></effwerk-multi-select>
      </effwerk-fieldset>
      <effwerk-fieldset columns="1">
        <effwerk-textarea name="note" label=${t("Note")} rows="2" max-rows="6" ?readonly=${i} .value=${e?.note??""} .error=${s("note")}></effwerk-textarea>
      </effwerk-fieldset>
    `}}customElements.get("openapi-client-detail")||customElements.define("openapi-client-detail",I);export{I as OpenapiClientDetail};
