/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as w,css as v,html as i,keyed as y,nothing as o}from"../../../lit.js";import{tokens as g}from"../../../components/theme.js";import{stateChanged as h}from"../../../utils/state.js";import{source as E,subscribe as S,unsubscribe as R}from"../../../utils/i18n.js";import{formatTyped as C}from"../../../utils/format.js";import{Lifetime as T}from"../../../utils/lifetime.js";import*as p from"../../../service/api.js";import*as x from"../../../service/session.js";import*as b from"../../../service/toast.js";import{digitsAfter as A,digitsBefore as U}from"../service/digitsonly.js";import{connectionErrorText as D}from"../service/printersformat.js";import*as m from"./serviceapi.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-switch.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-button.js";const t=E("printers"),L=1e4,$=Object.freeze({DISABLED:()=>t("Not enabled"),CONNECTING:()=>t("Connecting"),CONNECTED:()=>t("Connected"),RETRYING:()=>t("Retrying"),STOPPED:()=>t("Stopped retrying")}),O=Object.freeze({DISABLED:"orange",CONNECTING:"grey",CONNECTED:"green",RETRYING:"orange",STOPPED:"red"}),k="5100";function d(f){if(!f)return k;const e=/^http:\/\/(?:127\.0\.0\.1|localhost|\[::1\])(?::(\d+))?$/i.exec(f);return e?e[1]??"80":null}function I(){const f=new URL("/api/v1/print/channel",location.origin);return/^(?:localhost|127\..*|\[::1\])$/.test(f.hostname)?"":f.href}class N extends w{static properties={connection:{attribute:!1}};static styles=[g,v`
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
    `];#l=null;get#t(){return this.#l}set#t(e){const s=this.#l;this.#l=e,h(this,"#result",s,e)}#a={};get#i(){return this.#a}set#i(e){const s=this.#a;this.#a=e,h(this,"#fields",s,e)}#c=!1;get#e(){return this.#c}set#e(e){const s=this.#c;this.#c=e,h(this,"#busy",s,e)}#f=null;get#s(){return this.#f}set#s(e){const s=this.#f;this.#f=e,h(this,"#detected",s,e)}#h=null;get#n(){return this.#h}set#n(e){const s=this.#h;this.#h=e,h(this,"#prefill",s,e)}#u=null;get#r(){return this.#u}set#r(e){const s=this.#u;this.#u=e,h(this,"#mode",s,e)}#p=0;#d=new T;#m=p.submission();#o=null;#b=0;constructor(){super(),this.connection=null}connectedCallback(){super.connectedCallback(),S(this),this.#d.start()}disconnectedCallback(){super.disconnectedCallback(),R(this),this.#d.stop(),clearTimeout(this.#p)}updated(e){!e.has("connection")||!this.connection||(clearTimeout(this.#p),this.connection.enabled?this.#s&&(this.#s=null):this.#$())}async#$(){const e=this.connection;let s=null;try{s=await m.detect({signal:this.#d.signal})}catch{}!this.isConnected||this.connection!==e||(this.#s=s,this.#p=setTimeout(()=>{this.#$()},L))}#y(){this.dispatchEvent(new CustomEvent("printers-service-connection-changed",{bubbles:!0,composed:!0}))}async#g(e){if(e.stopPropagation(),this.#e)return;const s=e.detail.values,n=String(s.apiKey??"").trim(),l=this.connection.baseUrl??"";let a=l;if(s.mode==="LOCAL"){const r=String(s.port??"").trim();if(!/^\d{1,5}$/.test(r)||Number(r)<1||Number(r)>65535){this.#t=null,this.#i={port:t("Enter a port from 1 to 65535")};return}(!l||d(l)!==r)&&(a=`http://127.0.0.1:${Number(r)}`)}else if(s.mode==="DIRECT"&&(a=String(s.baseUrl??"").trim(),!a)){this.#t=null,this.#i={baseUrl:t("Enter the address of the print service")};return}const u={mode:s.mode==="REVERSE"?"REVERSE":"DIRECT",baseUrl:a,channelUrl:String(s.channelUrl??this.connection.channelUrl??"").trim(),enabled:s.enabled===!0,...n?{apiKey:n}:s.clearApiKey?{apiKey:null}:{},version:this.connection.version},c=JSON.stringify(u);this.#o!==null&&this.#o!==c&&this.#m.fresh(),this.#o=c,this.#e=!0,this.#t=null,this.#i={};try{await m.saveSettings(u,this.#m.key),this.#k(),this.#n=null,this.#r=null,this.#b+=1,this.#t={text:u.enabled?t("Saved. Connecting to the print service…"):t("Saved"),ok:!0},this.#y()}catch(r){r instanceof p.ApiError&&r.status>=400&&r.status<500&&this.#k(),this.#w(r)}finally{this.#e=!1}}async#E(){if(!this.#e){this.#e=!0;try{const e=await m.renewChannelKey();b.alert(t("Access key generated. Copy it into Upstream:Key of the print service now; it is shown only once. Service ID: @{id}",{id:e.serviceId}),{copy:e.key}),this.#y()}catch(e){if(e instanceof p.ApiError&&(e.status===401||e.code===40102))return;e instanceof p.ApiError&&e.unknown?b.warn(t("The result is unknown, please refresh to check")):b.error(e?.message??t("The operation failed"))}finally{this.#e=!1}}}async#S(){if(!this.#e){this.#e=!0,this.#t=null;try{await m.reconnect(),this.#t={text:t("Reconnecting: the retry count starts again"),ok:!0},this.#y()}catch(e){this.#w(e)}finally{this.#e=!1}}}#k(){this.#m.fresh(),this.#o=null}#w(e){if(!(e instanceof p.ApiError)){this.#t={text:e?.message??t("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#t={text:t("The result is unknown, please refresh to check"),ok:!1};return}e.data?.errors&&(this.#i=e.data.errors),this.#t={text:e.message,ok:!1}}}#R(e){const s=O[e.state]??"text";return i`<effwerk-fieldset label=${t("Connection status")} columns="3">
      <effwerk-input label=${t("Connection")} readonly .value=${e.state==="STOPPED"&&e.retryLaterMinutes>0?t("Retrying every @{m} min",{m:e.retryLaterMinutes}):Object.hasOwn($,e.state)?$[e.state]():e.state}
        style=${"--effwerk-input-color: var(--effwerk-"+s+")"}></effwerk-input>
      ${e.mode==="REVERSE"?i`<effwerk-input label=${t("Connection mode")} readonly .value=${t("Reverse connection")}></effwerk-input>`:o}
      <effwerk-input label=${t("Since")} readonly .value=${C("datetime",e.stateAt)}></effwerk-input>
      ${e.mode!=="REVERSE"&&e.enabled&&e.failures>0?i`<effwerk-input label=${t("Consecutive failures")} readonly .value=${t("@{n} times",{n:e.failures})}></effwerk-input>`:o}
      ${e.error?i`<effwerk-input label=${t("Reason")} readonly .value=${D(e.error)} style="grid-column: span 3"></effwerk-input>`:o}
    </effwerk-fieldset>`}render(){const e=this.connection;if(!e)return o;const s=x.can("print.ops"),n=c=>this.#i[c]??"",l=s&&e.enabled&&e.mode!=="REVERSE"&&(e.state==="RETRYING"||e.state==="STOPPED"),a=this.#r??(e.mode==="REVERSE"?"REVERSE":d(e.baseUrl)!==null?"LOCAL":"DIRECT"),u=[{value:"LOCAL",label:t("This server")},{value:"DIRECT",label:t("Direct connection")},{value:"REVERSE",label:t("Reverse connection")}];return i`
      ${!e.enabled&&this.#s?.detected?i`<p class="detected" role="note">
            ${t("A print service is running on this server (@{url}, version @{version}) but is not enabled.",{url:this.#s.url,version:this.#s.version})}
            ${s&&!this.#n?i`<effwerk-button @click=${()=>{this.#n={baseUrl:this.#s.url},this.#r=d(this.#s.url)!==null?"LOCAL":"DIRECT",this.#i={}}}>${t("Use the print service on this server")}</effwerk-button>`:o}
          </p>`:o}
      ${this.#R(e)}
      ${l?i`<effwerk-button class="reconnect" ?disabled=${this.#e} @click=${()=>{this.#S()}}>${t("Reconnect")}</effwerk-button>`:o}
      ${y(this.#b,i`<effwerk-form floating
        submit-label=${s?t("Save"):""}
        submitting-label=${t("Saving…")}
        ?submitting=${this.#e}
        .result=${this.#t}
        .pristineKey=${this.#b}
        @effwerk-form-submit=${c=>{this.#g(c)}}
      >
        <effwerk-fieldset label=${t("Settings")} columns="2">
          <div class="top">
          <effwerk-switch fit name="enabled" label=${t("Enabled")} ?disabled=${!s} ?checked=${this.#n?!0:e.enabled}></effwerk-switch>
          <effwerk-select name="mode" class="mode" label=${t("Connection mode")} ?disabled=${!s} .options=${u} .value=${a}
            @effwerk-change=${c=>{this.#r=c.detail.value,this.#i={}}}></effwerk-select>
          </div>
          ${a==="REVERSE"?this.#C(e,s,n):a==="LOCAL"?this.#T(e,s,n):this.#x(e,s,n)}
        </effwerk-fieldset>
      </effwerk-form>`)}
    `}#C(e,s,n){return i`
      <p class="hint" style="grid-column: span 2">${t("Reverse connection: the print service connects to this system, for when this system cannot reach the network of the print service")}</p>
      <effwerk-input name="channelUrl" label=${t("Address of this system")} ?readonly=${!s} .value=${e.channelUrl||(s?I():"")} .error=${n("channelUrl")} style="grid-column: span 2"
        help=${t("The address the print service uses to reach this system, ending in /api/v1/print/channel, for example https://pm.example.com/api/v1/print/channel. Fill it into Upstream:Url of the print service.")}></effwerk-input>
      <effwerk-input label=${t("Service ID")} readonly .value=${e.serviceId??t("Generated when saved")} help=${t("Fill it into Upstream:ServiceId of the print service")}></effwerk-input>
      <effwerk-input label=${t("Access key")} readonly .value=${e.hasChannelKey?t("Set"):t("Not set")} help=${t("Fill it into Upstream:Key of the print service")}></effwerk-input>
      ${s?i`<effwerk-button style="grid-column: span 2; justify-self: start" ?disabled=${this.#e} @click=${()=>{this.#E()}}>
            ${e.hasChannelKey?t("Generate a new access key"):t("Generate access key")}</effwerk-button>`:o}`}#T(e,s,n){return i`
          ${y(this.#n,i`<effwerk-input name="port" @beforeinput=${U} @effwerk-input=${A} label=${t("Port")} ?readonly=${!s} .value=${d(this.#n?.baseUrl??e.baseUrl)??k}
            .error=${n("port")||n("baseUrl")} help=${s?t("Default 5100"):""}></effwerk-input>`)}
          ${this.#v(e,s)}`}#x(e,s,n){const l=this.#n?.baseUrl??e.baseUrl;return i`
          <effwerk-input name="baseUrl" label=${t("Address")} ?readonly=${!s} .value=${d(l)===null?l:""} .error=${n("baseUrl")}
            help=${s?t("For example http://192.168.1.20:5100"):""}></effwerk-input>
          ${s?i`<effwerk-input name="apiKey" type="password" label=${t("API key")} placeholder=${e.hasApiKey?t("Set, leave empty to keep"):""} .value=${""} .error=${n("apiKey")}></effwerk-input>`:i`<effwerk-input label=${t("API key")} readonly .value=${e.hasApiKey?t("Set"):t("Not set")}></effwerk-input>`}
          ${this.#v(e,s)}`}#v(e,s){return s&&e.hasApiKey?i`<effwerk-switch fit name="clearApiKey" style="grid-column: span 2" label=${t("Remove the API key")}></effwerk-switch>`:o}}customElements.get("printers-service-connection")||customElements.define("printers-service-connection",N);export{N as PrintersServiceConnection};
