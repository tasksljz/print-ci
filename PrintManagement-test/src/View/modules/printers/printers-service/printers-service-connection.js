/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as g,css as E,html as i,keyed as k,nothing as a}from"../../../lit.js";import{tokens as C}from"../../../components/theme.js";import{stateChanged as h}from"../../../utils/state.js";import{source as S,subscribe as R,unsubscribe as T}from"../../../utils/i18n.js";import{formatTyped as U}from"../../../utils/format.js";import{Lifetime as x}from"../../../utils/lifetime.js";import*as p from"../../../service/api.js";import*as A from"../../../service/session.js";import*as $ from"../../../service/toast.js";import{digitsAfter as D,digitsBefore as I}from"../service/digitsonly.js";import{connectionErrorText as L}from"../service/printersformat.js";import*as m from"./serviceapi.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-switch.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-button.js";const t=S("printers"),K=1e4,w=Object.freeze({DISABLED:()=>t("Not enabled"),CONNECTING:()=>t("Connecting"),CONNECTED:()=>t("Connected"),RETRYING:()=>t("Retrying"),STOPPED:()=>t("Stopped retrying")}),N=Object.freeze({DISABLED:"orange",CONNECTING:"grey",CONNECTED:"green",RETRYING:"orange",STOPPED:"red"}),v="5100";function b(f){if(!f)return v;const e=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::(\d+))?$/i.exec(f);return e?e[1]??"80":null}function O(){const f=new URL("/api/v1/print/channel",location.origin);return/^(?:localhost|127\..*|\[::1\])$/.test(f.hostname)?"":f.href}class P extends g{static properties={code:{attribute:!1},connection:{attribute:!1}};static styles=[C,E`
      :host {
        display: flex;
        flex-direction: column;
        gap: 15px;
      }

      .detected {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        margin: 0;
        color: var(--effwerk-blue);
        font-size: 14px;
        line-height: 20px;
      }

      effwerk-select {
        --effwerk-select-height: 42px;
      }

      /* 启用、连接方式紧挨着排一行，不各占一栏（中间会空一大块） */
      .top {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 15px;
        grid-column: 1 / -1;
      }

      .reconnect {
        align-self: flex-start;
      }

      /* 随文字收窄：控件本身也要是内容宽，展开的浮层才不会铺满一格（RULES §4 版式第 9 条）；所以说明不写在它的 help 里 */
      .mode {
        --effwerk-select-width: auto;
        flex: none;
      }

      .hint {
        margin-top: 0;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 16px;
      }
    `];#a=null;get#t(){return this.#a}set#t(e){const s=this.#a;this.#a=e,h(this,"#result",s,e)}#c={};get#r(){return this.#c}set#r(e){const s=this.#c;this.#c=e,h(this,"#fields",s,e)}#f=!1;get#e(){return this.#f}set#e(e){const s=this.#f;this.#f=e,h(this,"#busy",s,e)}#h=null;get#s(){return this.#h}set#s(e){const s=this.#h;this.#h=e,h(this,"#detected",s,e)}#u=null;get#i(){return this.#u}set#i(e){const s=this.#u;this.#u=e,h(this,"#prefill",s,e)}#d=null;get#n(){return this.#d}set#n(e){const s=this.#d;this.#d=e,h(this,"#mode",s,e)}#p=0;#m=new x;#o=p.submission();#l=null;#b=0;constructor(){super(),this.code=null,this.connection=null}get#w(){return this.connection??(this.code?null:{name:"",mode:"DIRECT",baseUrl:"",channelUrl:"",enabled:!1,hasApiKey:!1,hasChannelKey:!1,serviceId:null,version:0})}connectedCallback(){super.connectedCallback(),R(this),this.#m.start()}disconnectedCallback(){super.disconnectedCallback(),T(this),this.#m.stop(),clearTimeout(this.#p)}firstUpdated(){this.code||this.#$()}updated(e){!e.has("connection")||!this.connection||(clearTimeout(this.#p),this.connection.enabled?this.#s&&(this.#s=null):this.#$())}async#$(){const e=this.connection;let s=null;try{s=await m.detect({signal:this.#m.signal})}catch{}!this.isConnected||this.connection!==e||(this.#s=s,this.#p=setTimeout(()=>{this.#$()},K))}#y(){this.dispatchEvent(new CustomEvent("printers-service-connection-changed",{bubbles:!0,composed:!0}))}async#E(e){if(e.stopPropagation(),this.#e)return;const s=e.detail.values,r=this.#w,n=String(s.apiKey??"").trim(),u=r.baseUrl??"";let c=u;if(s.mode==="LOCAL"){const l=String(s.port??"").trim();if(!/^\d{1,5}$/.test(l)||Number(l)<1||Number(l)>65535){this.#t=null,this.#r={port:t("Enter a port from 1 to 65535")};return}(!u||b(u)!==l)&&(c=`http://127.0.0.1:${Number(l)}`)}else if(s.mode==="DIRECT"&&(c=String(s.baseUrl??"").trim(),!c)){this.#t=null,this.#r={baseUrl:t("Enter the address of the print service")};return}const d=!this.code,o={...d?{code:String(s.code??"").trim()}:{},name:String(s.name??"").trim(),mode:s.mode==="REVERSE"?"REVERSE":"DIRECT",baseUrl:c,channelUrl:String(s.channelUrl??r.channelUrl??"").trim(),enabled:s.enabled===!0,...n?{apiKey:n}:s.clearApiKey?{apiKey:null}:{},...d?{}:{version:r.version}},y=JSON.stringify(o);this.#l!==null&&this.#l!==y&&this.#o.fresh(),this.#l=y,this.#e=!0,this.#t=null,this.#r={};try{if(d){await m.createServer(o,this.#o.key),this.#k(),$.info(t("Print server created")),this.dispatchEvent(new CustomEvent("printers-service-server-created",{bubbles:!0,composed:!0,detail:{code:o.code}}));return}await m.saveSettings(this.code,o,this.#o.key),this.#k(),this.#i=null,this.#n=null,this.#b+=1,this.#t={text:o.enabled?t("Saved. Connecting to the print service…"):t("Saved"),ok:!0},this.#y()}catch(l){l instanceof p.ApiError&&l.status>=400&&l.status<500&&this.#k(),this.#v(l)}finally{this.#e=!1}}async#C(){if(!this.#e){this.#e=!0;try{const e=await m.renewChannelKey(this.code);$.alert(t("Access key generated. Copy it into Upstream:Key of the print service now; it is shown only once. Service ID: @{id}",{id:e.serviceId}),{copy:e.key}),this.#y()}catch(e){if(e instanceof p.ApiError&&(e.status===401||e.code===40102))return;e instanceof p.ApiError&&e.unknown?$.warn(t("The result is unknown, please refresh to check")):$.error(e?.message??t("The operation failed"))}finally{this.#e=!1}}}async#S(){if(!this.#e){this.#e=!0,this.#t=null;try{await m.reconnect(this.code),this.#t={text:t("Reconnecting: the retry count starts again"),ok:!0},this.#y()}catch(e){this.#v(e)}finally{this.#e=!1}}}#k(){this.#o.fresh(),this.#l=null}#v(e){if(!(e instanceof p.ApiError)){this.#t={text:e?.message??t("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#t={text:t("The result is unknown, please refresh to check"),ok:!1};return}e.data?.errors&&(this.#r=e.data.errors),this.#t={text:e.message,ok:!1}}}#R(e){const s=N[e.state]??"text";return i`<effwerk-fieldset label=${t("Connection status")} columns="3">
      <effwerk-input label=${t("Connection")} readonly .value=${e.state==="STOPPED"&&e.retryLaterMinutes>0?t("Retrying every @{m} min",{m:e.retryLaterMinutes}):Object.hasOwn(w,e.state)?w[e.state]():e.state}
        style=${"--effwerk-input-color: var(--effwerk-"+s+")"}></effwerk-input>
      ${e.mode==="REVERSE"?i`<effwerk-input label=${t("Connection mode")} readonly .value=${t("Reverse connection")}></effwerk-input>`:a}
      <effwerk-input label=${t("Since")} readonly .value=${U("datetime",e.stateAt)}></effwerk-input>
      ${e.mode!=="REVERSE"&&e.enabled&&e.failures>0?i`<effwerk-input label=${t("Consecutive failures")} readonly .value=${t("@{n} times",{n:e.failures})}></effwerk-input>`:a}
      ${e.error?i`<effwerk-input label=${t("Reason")} readonly .value=${L(e.error)} style="grid-column: span 3"></effwerk-input>`:a}
    </effwerk-fieldset>`}render(){const e=this.#w;if(!e)return a;const s=!this.code,r=A.can("print.ops"),n=o=>this.#r[o]??"",u=r&&e.enabled&&e.mode!=="REVERSE"&&(e.state==="RETRYING"||e.state==="STOPPED"),c=this.#n??(e.mode==="REVERSE"?"REVERSE":b(e.baseUrl)!==null?"LOCAL":"DIRECT"),d=[{value:"LOCAL",label:t("This server")},{value:"DIRECT",label:t("Direct connection")},{value:"REVERSE",label:t("Reverse connection")}];return i`
      ${!e.enabled&&this.#s?.detected?i`<p class="detected" role="note">
            ${t("A print service is running on this server (@{url}, version @{version}) but is not enabled.",{url:this.#s.url,version:this.#s.version})}
            ${r&&!this.#i?i`<effwerk-button @click=${()=>{this.#i={baseUrl:this.#s.url},this.#n=b(this.#s.url)!==null?"LOCAL":"DIRECT",this.#r={}}}>${t("Use the print service on this server")}</effwerk-button>`:a}
          </p>`:a}
      ${s?a:this.#R(e)}
      ${u?i`<effwerk-button class="reconnect" ?disabled=${this.#e} @click=${()=>{this.#S()}}>${t("Reconnect")}</effwerk-button>`:a}
      ${k(this.#b,i`<effwerk-form floating
        guard-unsaved
        submit-label=${r?t(s?"Create":"Save"):""}
        submitting-label=${t(s?"Creating…":"Saving…")}
        ?submitting=${this.#e}
        .result=${this.#t}
        .pristineKey=${this.#b}
        @effwerk-form-submit=${o=>{this.#E(o)}}
      >
        <effwerk-fieldset label=${t("Settings")} columns="2">
          ${s?i`<effwerk-input name="code" label=${t("Code")} required .value=${""} .error=${n("code")}
                help=${t("Letters, digits, hyphens and underscores, up to 32 characters. Used in page addresses, the API and webhooks; cannot be changed later.")}></effwerk-input>`:i`<effwerk-input label=${t("Code")} readonly .value=${this.code}></effwerk-input>`}
          <effwerk-input name="name" label=${t("Name")} required ?readonly=${!r} .value=${e.name??""} .error=${n("name")}></effwerk-input>
          <div class="top">
          <effwerk-switch fit name="enabled" label=${t("Enabled")} ?disabled=${!r} ?checked=${this.#i?!0:e.enabled}></effwerk-switch>
          <effwerk-select name="mode" class="mode" label=${t("Connection mode")} ?disabled=${!r} .options=${d} .value=${c}
            @effwerk-change=${o=>{this.#n=o.detail.value,this.#r={}}}></effwerk-select>
          </div>
          ${c==="REVERSE"?this.#T(e,r,n):c==="LOCAL"?this.#U(e,r,n):this.#x(e,r,n)}
        </effwerk-fieldset>
      </effwerk-form>`)}
    `}#T(e,s,r){return i`
      <p class="hint" style="grid-column: span 2">${t("Reverse connection: the print service connects to this system, for when this system cannot reach the network of the print service")}</p>
      <effwerk-input name="channelUrl" label=${t("Address of this system")} ?readonly=${!s} .value=${e.channelUrl||(s?O():"")} .error=${r("channelUrl")} style="grid-column: span 2"
        help=${t("The address the print service uses to reach this system, ending in /api/v1/print/channel, for example https://pm.example.com/api/v1/print/channel. Fill it into Upstream:Url of the print service.")}></effwerk-input>
      <effwerk-input label=${t("Service ID")} readonly .value=${e.serviceId??t("Generated when saved")} help=${t("Fill it into Upstream:ServiceId of the print service")}></effwerk-input>
      <effwerk-input label=${t("Access key")} readonly .value=${e.hasChannelKey?t("Set"):t("Not set")} help=${t("Fill it into Upstream:Key of the print service")}></effwerk-input>
      ${s?i`<effwerk-button style="grid-column: span 2; justify-self: start" ?disabled=${this.#e} @click=${()=>{this.#C()}}>
            ${e.hasChannelKey?t("Generate a new access key"):t("Generate access key")}</effwerk-button>`:a}`}#U(e,s,r){return i`
          ${k(this.#i,i`<effwerk-input name="port" @beforeinput=${I} @effwerk-input=${D} label=${t("Port")} ?readonly=${!s} .value=${b(this.#i?.baseUrl??e.baseUrl)??v}
            .error=${r("port")||r("baseUrl")} help=${s?t("Default 5100"):""}></effwerk-input>`)}
          ${this.#g(e,s)}`}#x(e,s,r){const n=this.#i?.baseUrl??e.baseUrl;return i`
          <effwerk-input name="baseUrl" label=${t("Address")} ?readonly=${!s} .value=${b(n)===null?n:""} .error=${r("baseUrl")}
            help=${s?t("For example http://192.168.1.20:5100"):""}></effwerk-input>
          ${s?i`<effwerk-input name="apiKey" type="password" label=${t("API key")} placeholder=${e.hasApiKey?t("Set, leave empty to keep"):""} .value=${""} .error=${r("apiKey")}></effwerk-input>`:i`<effwerk-input label=${t("API key")} readonly .value=${e.hasApiKey?t("Set"):t("Not set")}></effwerk-input>`}
          ${this.#g(e,s)}`}#g(e,s){return s&&e.hasApiKey?i`<effwerk-switch fit name="clearApiKey" style="grid-column: span 2" label=${t("Remove the API key")}></effwerk-switch>`:a}}customElements.get("printers-service-connection")||customElements.define("printers-service-connection",P);export{P as PrintersServiceConnection};
