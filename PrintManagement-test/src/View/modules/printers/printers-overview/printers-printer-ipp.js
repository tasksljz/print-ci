/*! © 2026 effwerk · build 5398008ea3a671c9 */
import{LitElement as m,css as w,html as f,keyed as g,nothing as u}from"../../../lit.js";import{tokens as b}from"../../../components/theme.js";import{stateChanged as a}from"../../../utils/state.js";import{Lifetime as k}from"../../../utils/lifetime.js";import{keepScroll as $}from"../../../utils/keepscroll.js";import{source as y,subscribe as P,unsubscribe as v}from"../../../utils/i18n.js";import*as d from"../../../service/api.js";import*as S from"../../../service/session.js";import*as p from"./registryapi.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-switch.js";import"../../../components/effwerk-button.js";const s=y("printers"),x=Object.freeze([{value:"password",label:()=>s("Personal IPP password")},{value:"network",label:()=>s("Allowed networks only")},{value:"none",label:()=>s("No authentication")}]);class I extends m{static properties={server:{attribute:!1},printerName:{attribute:!1}};static styles=[b,w`
      :host {
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 15px;
      }

      effwerk-select {
        --effwerk-select-height: 42px;
      }

      .missing {
        margin: 0;
        color: var(--effwerk-red);
        font-size: 14px;
        line-height: 20px;
      }
    `];#f=null;get#t(){return this.#f}set#t(e){const t=this.#f;this.#f=e,a(this,"#data",t,e)}#u=null;get#s(){return this.#u}set#s(e){const t=this.#u;this.#u=e,a(this,"#auth",t,e)}#d=!1;get#i(){return this.#d}set#i(e){const t=this.#d;this.#d=e,a(this,"#busy",t,e)}#p=!1;get#n(){return this.#p}set#n(e){const t=this.#p;this.#p=e,a(this,"#loading",t,e)}#c=!1;get#a(){return this.#c}set#a(e){const t=this.#c;this.#c=e,a(this,"#failed",t,e)}#m=null;get#e(){return this.#m}set#e(e){const t=this.#m;this.#m=e,a(this,"#result",t,e)}#w={};get#o(){return this.#w}set#o(e){const t=this.#w;this.#w=e,a(this,"#fields",t,e)}#g=0;get#r(){return this.#g}set#r(e){const t=this.#g;this.#g=e,a(this,"#round",t,e)}#b=new k;#k=d.submission();#l=null;#h=0;constructor(){super(),this.server=null,this.printerName=null}connectedCallback(){super.connectedCallback(),P(this),this.#b.start()}disconnectedCallback(){super.disconnectedCallback(),v(this),this.#b.stop()}willUpdate(e){e.has("printerName")&&this.printerName&&this.#$()}async#$(){const e=++this.#h;this.#n=!0;try{const t=await p.ipp(this.server,this.printerName,{signal:this.#b.signal});if(e!==this.#h)return;this.#t=t,this.#s=null,this.#a=!1,this.#r+=1}catch(t){if(e!==this.#h||t?.name==="AbortError")return;this.#a=!0}finally{e===this.#h&&(this.#n=!1)}}async#P(e){if(e.stopPropagation(),this.#i)return;const t=e.detail.values,i=this.#t,h=t.auth??i.auth,o={alias:String(t.alias??i.alias??"").trim().toLowerCase(),enabled:t.enabled===!0,auth:h,...h==="network"?{networks:String(t.networks??(i.networks??[]).join(", "))}:{},version:i.version},l=JSON.stringify(o);this.#l!==null&&this.#l!==l&&this.#k.fresh(),this.#l=l,this.#i=!0,this.#e=null,this.#o={};try{const r=await p.saveIpp(this.server,this.printerName,o,this.#k.key);this.#y(),this.#t=r,this.#s=null,this.#e={text:s("Saved"),ok:!0},$(this.renderRoot.querySelector("effwerk-form")),this.#r+=1,this.dispatchEvent(new CustomEvent("printers-printer-panel-changed",{bubbles:!0,composed:!0}))}catch(r){r instanceof d.ApiError&&r.status>=400&&r.status<500&&this.#y(),this.#v(r)}finally{this.#i=!1}}#y(){this.#k.fresh(),this.#l=null}#v(e){if(!(e instanceof d.ApiError)){this.#e={text:e?.message??s("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#e={text:s("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40901){this.#e={text:s("Someone else has changed this information, please refresh and edit again"),ok:!1};return}e.data?.errors&&(this.#o=e.data.errors),this.#e={text:e.message,ok:!1}}}#S(e){const t=!S.can("print.printers"),i=t||!e.uri,h=t||!e.uri&&!e.enabled,o=this.#s??e.auth,l=n=>this.#o[n]??"",r=e.uri?e.enabled?s("Enter this address when adding the printer in Windows or macOS"):s("Clients can connect after IPP is enabled"):"",c=s(o==="password"?"User name: your display name. Password: the personal IPP password generated in personal settings (needs the permission Print through IPP)":o==="network"?"Only computers in the allowed networks can print; no password":"Anyone who can reach this system can print to this printer");return g(this.#r,f`<effwerk-form floating guard-unsaved
      submit-label=${h?"":s("Save")}
      submitting-label=${s("Saving…")}
      ?submitting=${this.#i}
      .result=${this.#e}
      .pristineKey=${this.#r}
      @effwerk-form-submit=${n=>{this.#P(n)}}
    >
      <effwerk-fieldset label=${s("IPP publishing")} columns="2">
        <effwerk-switch name="enabled" label=${s("Publish through IPP")} ?checked=${e.enabled} ?disabled=${h} style="grid-column: span 2"></effwerk-switch>
        <effwerk-input name="alias" label=${s("Name in the address")} ?required=${!i} ?readonly=${i} .value=${e.alias} .error=${l("alias")}
          help=${s("Lower-case letters, digits and hyphens")}></effwerk-input>
        <effwerk-select name="auth" label=${s("Authentication")} ?disabled=${i}
          .options=${x.map(n=>({value:n.value,label:n.label()}))} .value=${o} .error=${l("auth")}
          help=${c}
          @effwerk-change=${n=>{this.#s=n.detail.value}}></effwerk-select>
        ${o==="network"?f`<effwerk-input name="networks" label=${s("Allowed networks")} ?required=${!i} ?readonly=${i} style="grid-column: span 2"
              .value=${(e.networks??[]).join(", ")} .error=${l("networks")} help=${s("CIDR, separated by commas, for example 10.20.3.0/24; a single address is allowed")}></effwerk-input>`:u}
        <effwerk-input label=${s("IPP address")} readonly style="grid-column: span 2" .value=${e.uri??""} help=${r}></effwerk-input>
      </effwerk-fieldset>
    </effwerk-form>`)}render(){const e=this.#t;return e?f`${e.uri?u:f`<p class="missing" role="note">${s("Set the address for IPP clients in Print service ⋮ IPP global settings first")}</p>`}
      ${this.#S(e)}`:this.#a?f`<effwerk-fieldset label=${s("IPP publishing")}>
            <p class="missing" role="status">${s("Loading failed.")}</p>
            <effwerk-button ?disabled=${this.#n} @click=${()=>{this.#$()}}>${s("Retry")}</effwerk-button>
          </effwerk-fieldset>`:u}}customElements.get("printers-printer-ipp")||customElements.define("printers-printer-ipp",I);export{I as PrintersPrinterIpp};
