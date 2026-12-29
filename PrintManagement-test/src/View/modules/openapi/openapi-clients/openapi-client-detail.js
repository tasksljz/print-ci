/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as y,css as v,html as l,keyed as g}from"../../../lit.js";import{tokens as $}from"../../../components/theme.js";import{stateChanged as d}from"../../../utils/state.js";import{formatTyped as S}from"../../../utils/format.js";import{keepScroll as x}from"../../../utils/keepscroll.js";import{locale as E,source as I,subscribe as A,unsubscribe as N}from"../../../utils/i18n.js";import{Lifetime as C}from"../../../utils/lifetime.js";import*as h from"../../../service/api.js";import*as m from"../../../service/router.js";import*as u from"../../../service/toast.js";import*as c from"../service/openapiapi.js";import{WEBHOOK_EVENT as b,WEBHOOK_EVENT_LABEL as P}from"../service/openapienums.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-multi-select.js";import"../../../components/effwerk-textarea.js";const t=I("openapi");function p(a){if(a)if(Array.isArray(a))for(const e of a)p(e);else typeof a=="string"?u.info(a):u.alert(a.text,{copy:a.copy})}class T extends y{static properties={listHref:{attribute:!1},itemHref:{attribute:!1},itemId:{attribute:!1},rows:{attribute:!1},loaded:{attribute:!1},canManage:{attribute:!1}};static styles=[$,v`
      :host {
        display: contents;
      }

      /* 表单里的下拉和输入框同高（RULES §4 版式第 9 条） */
      effwerk-select {
        --effwerk-select-height: 42px;
      }
    `];#a=!1;get#t(){return this.#a}set#t(e){const s=this.#a;this.#a=e,d(this,"#busy",s,e)}#o=null;get#e(){return this.#o}set#e(e){const s=this.#o;this.#o=e,d(this,"#result",s,e)}#c={};get#i(){return this.#c}set#i(e){const s=this.#c;this.#c=e,d(this,"#fields",s,e)}#h=null;get#s(){return this.#h}set#s(e){const s=this.#h;this.#h=e,d(this,"#saved",s,e)}#f=0;#r=h.submission();#d=new C;#u=[];get#n(){return this.#u}set#n(e){const s=this.#u;this.#u=e,d(this,"#servers",s,e)}constructor(){super(),this.listHref=null,this.itemHref=null,this.itemId=null,this.rows=[],this.loaded=!1,this.canManage=!1}connectedCallback(){super.connectedCallback(),A(this),this.#d.start(),this.#m()}disconnectedCallback(){super.disconnectedCallback(),N(this),this.#d.stop()}async#m(){try{this.#n=(await c.servers({signal:this.#d.signal})).servers??[]}catch(e){e?.name!=="AbortError"&&h.reportError(e)}}willUpdate(e){e.has("itemId")&&(this.#e=null,this.#i={},this.#r.fresh(),this.#f+=1,this.#s&&String(this.#s.id)!==this.itemId&&(this.#s=null))}updated(){this.itemId!=="new"&&this.loaded&&!this.item&&!this.#s&&(u.warn(this.texts.missing),this.closeSelf())}get isNew(){return this.itemId==="new"}get item(){return this.isNew?null:this.rows?.find(e=>String(e.id)===this.itemId)??(this.#s&&String(this.#s.id)===this.itemId?this.#s:null)}closeSelf(){m.closeTo(this.listHref)}#l(){this.dispatchEvent(new CustomEvent("openapi-clients-changed",{bubbles:!0,composed:!0}))}get fieldsSpec(){return[{key:"name",label:t("Code")},{key:"label",label:t("Display name")},{key:"note",label:t("Note")},{key:"callbackUrl",label:t("Webhook address")},{key:"webhookEvents",label:t("Events")}]}get texts(){return{heading:t("New API client"),icon:"/icons/add_box_24.svg",created:e=>[{text:t("API client @{name} created. API key: @{key} (shown only this once: copy it now and give it to the business system)",{name:e.name,key:e.key}),copy:e.key},...e.callbackSecret?[{text:t("Webhook signing secret: @{secret} (shown only this once)",{secret:e.callbackSecret}),copy:e.callbackSecret}]:[]],missing:t("This API client does not exist"),removeConfirm:t("The business system can no longer print with its API key. Delete it?"),removed:e=>t("API client @{name} deleted",{name:e.name})}}heading(e){return e.name+" · "+e.label}payload(e){const s=e.allServers==="1";return{...this.isNew?{name:e.name}:{},label:e.label,note:e.note||null,enabled:e.enabled!=="0",callbackUrl:e.callbackUrl||null,webhookEvents:e.webhookEvents??[],allServers:s,servers:s?[]:e.servers??[]}}savedText(e){return e.callbackSecret?{text:t("Saved. Webhook signing secret: @{secret} (shown only this once: give it to the business system)",{secret:e.callbackSecret}),copy:e.callbackSecret}:null}extraMenu(e){const s=[{value:"renew",label:t("Renew API key"),confirm:t("The current API key stops working at once. Renew it?")}];return e?.callbackUrl&&(s.push({value:"renew-secret",label:t("Renew signing secret"),confirm:t("Webhooks are signed with the new secret at once. Renew it?")}),s.push({value:"test",label:t("Send a test push")})),s}async runMenu(e,s){if(e==="renew-secret"){const o=await c.renewCallbackSecret(s.id);return{text:t("New webhook signing secret: @{secret} (shown only this once: give it to the business system)",{secret:o.callbackSecret}),copy:o.callbackSecret}}if(e==="test")return await c.pushTest(s.id),t("Test push sent to the saved webhook address. The push log shows whether it was delivered.");if(e!=="renew")return null;const i=await c.renewKey(s.id);return{text:t("New API key: @{key} (shown only this once: copy it now and give it to the business system)",{key:i.key}),copy:i.key}}async#b(e){if(!this.#t){this.#t=!0,this.#e=null;try{p(await this.runMenu(e,this.item)),this.#l()}catch(s){this.#p(s)}finally{this.#t=!1}}}async#k(e){if(e.stopPropagation(),this.#t)return;const s=this.payload(e.detail.values);this.#t=!0,this.#e=null,this.#i={};try{const i=await(this.isNew?c.createClient(s,this.#r.key):c.updateClient(this.item.id,{...s,version:this.item.version},this.#r.key));if(this.#r.fresh(),this.#s=i,this.#l(),this.isNew||String(i.id)!==this.itemId){p(this.texts.created(i)),m.replace(this.itemHref(i.id));return}this.#e={text:t("Saved"),ok:!0},p(this.savedText(i)),x(this.renderRoot.querySelector("effwerk-form")),this.#f+=1}catch(i){i instanceof h.ApiError&&i.status>=400&&i.status<500&&this.#r.fresh(),this.#p(i)}finally{this.#t=!1}}#p(e){if(!(e instanceof h.ApiError)){this.#e={text:e?.message??t("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#e={text:t("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40901){this.#e={text:t("Someone else has changed this entry, please close and open it again"),ok:!1};return}if(e.code===40001){const s=h.serverErrors(e,this.fieldsSpec);this.#i=s.fields,this.#e=s.result;return}this.#e={text:e.message,ok:!1}}}async#w(){if(this.#t)return;const e=this.item;this.#t=!0,this.#e=null;try{await c.removeClient(e.id),this.#l(),u.info(this.texts.removed(e)),this.closeSelf()}catch(s){if(s instanceof h.ApiError&&s.status===404){this.#l(),this.closeSelf();return}this.#p(s)}finally{this.#t=!1}}render(){const e=this.item,s=this.isNew?this.texts.icon:"/icons/article.svg";if(!this.isNew&&!e)return l`<effwerk-page open level="1" width="700" icon=${s} heading=""></effwerk-page>`;const i=!this.canManage,o=r=>this.#i[r]??"",f=this.isNew||!this.canManage?[]:[...this.extraMenu(e),{value:"remove",label:t("Delete"),confirm:this.texts.removeConfirm}];return l`
      <effwerk-page
        open
        level="1"
        width="700"
        icon=${s}
        heading=${this.isNew?this.texts.heading:this.heading(e)}
        .menu=${f}
        @effwerk-menu=${r=>{r.stopPropagation(),r.detail.value==="remove"?this.#w():this.#b(r.detail.value)}}
        @effwerk-close=${r=>{r.target===r.currentTarget&&(r.stopPropagation(),this.closeSelf())}}
      >
        ${g(this.#f,l`
          <effwerk-form
            floating
            submit-label=${i?"":this.isNew?t("Create"):t("Save")}
            submitting-label=${t("Saving…")}
            ?submitting=${this.#t}
            .result=${this.#e}
            .pristineKey=${e??this.itemId}
            @effwerk-form-submit=${r=>{this.#k(r)}}
          >
            ${this.renderFields(e,o,i)}
          </effwerk-form>
        `)}
      </effwerk-page>
    `}renderFields(e,s,i){const o=[{value:"1",label:t("Enabled")},{value:"0",label:t("Disabled (the API key stops working)")}],f=Object.values(b).map(r=>({value:r,label:P[r]()}));return l`
      <effwerk-fieldset label=${t("API client")} columns="2">
        ${this.isNew?l`<effwerk-input name="name" label=${t("Code")} required help=${t("Lower-case letters, digits and hyphens, for example wms. Cannot be changed later.")} .error=${s("name")}></effwerk-input>`:l`<effwerk-input label=${t("Code")} readonly .value=${e.name}></effwerk-input>`}
        <effwerk-input name="label" label=${t("Display name")} required ?readonly=${i} .value=${e?.label??""} .error=${s("label")}></effwerk-input>
        ${this.isNew?"":l`<effwerk-input label=${t("API key")} readonly .value=${e.keyPrefix+"…"}></effwerk-input>
              <effwerk-input label=${t("Last used")} readonly .value=${e.lastUsedAt?S("datetime",e.lastUsedAt):t("Never")}></effwerk-input>`}
        ${i||this.isNew?"":l`<effwerk-select name="enabled" label=${t("Status")} .options=${o} .value=${e.enabled?"1":"0"}></effwerk-select>`}
      </effwerk-fieldset>
      <effwerk-fieldset label=${t("Webhook")} columns="1">
        <effwerk-input name="callbackUrl" label=${t("Webhook address")} ?readonly=${i}
          placeholder=${t("Leave empty for no webhook")}
          .value=${e?.callbackUrl??""} .error=${s("callbackUrl")}></effwerk-input>
        <effwerk-multi-select name="webhookEvents" label=${t("Events")} ?readonly=${i} .options=${f} .values=${e?.webhookEvents??[b.JOB]} .error=${s("webhookEvents")}></effwerk-multi-select>
      </effwerk-fieldset>
      ${this.#y(e,s,i)}
      <effwerk-fieldset columns="1">
        <effwerk-textarea name="note" label=${t("Note")} rows="2" max-rows="6" ?readonly=${i} .value=${e?.note??""} .error=${s("note")}></effwerk-textarea>
      </effwerk-fieldset>
    `}#y(e,s,i){const o=new Intl.Collator(E()),f=this.#n.map(n=>({value:n.code,label:n.name,sublabel:n.enabled?n.code:t("@{code}, disabled",{code:n.code})})).sort((n,w)=>o.compare(n.label,w.label)),r=[{value:"0",label:t("Selected print servers")},{value:"1",label:t("All print servers (including ones added later)")}],k=e?(e.serverList??[]).map(n=>n.code):this.#n.length===1?[this.#n[0].code]:[];return l`<effwerk-fieldset label=${t("Print servers")} columns="2">
      <effwerk-select name="allServers" label=${t("Usable print servers")} ?readonly=${i} .options=${r} .value=${e?.allServers?"1":"0"}></effwerk-select>
      <effwerk-multi-select name="servers" label=${t("Selected print servers")} ?readonly=${i} .options=${f} .values=${k}
        help=${t('Only used when "Selected print servers" is chosen. The API only accepts printers on these print servers.')} .error=${s("servers")}></effwerk-multi-select>
    </effwerk-fieldset>`}}customElements.get("openapi-client-detail")||customElements.define("openapi-client-detail",T);export{T as OpenapiClientDetail};
