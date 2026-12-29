/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as y,html as n,css as g,nothing as u}from"../../../lit.js";import{tokens as b}from"../../../components/theme.js";import{stateChanged as a}from"../../../utils/state.js";import{Lifetime as w}from"../../../utils/lifetime.js";import{keepScroll as v}from"../../../utils/keepscroll.js";import{formatTimestamp as $}from"../../../utils/format.js";import*as d from"../../../service/api.js";import*as m from"../../../service/router.js";import{TableView as S}from"../../../service/tableview.js";import*as p from"./panel-log-settings/logsettingsapi.js";import{bytesText as h,levelLabel as c}from"./panel-log-settings/logsettingsformat.js";import"./panel-log-settings/panel-log-settings-module.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-readout.js";import"../../../components/effwerk-table.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-icon-button.js";import{T as o,locale as M,subscribe as D,unsubscribe as x}from"../../../utils/i18n.js";const k=()=>[{key:"system",label:o("System")},{key:"operations",label:o("Requests and modules")},{key:"changes",label:o("Data changes")}],f="off";class E extends y{static properties={query:{attribute:!1}};static styles=[b,g`
      :host {
        display: contents;
      }

      /* 表单里的下拉是字段：和输入框一样 42 高、铺满（RULES §4 版式第 9 条） */
      effwerk-select {
        display: block;
        --effwerk-select-height: 42px;
        --effwerk-select-width: 100%;
      }

      /* 字段下面的说明文字：浅色小一号，间距由 .content 的 gap 给 */
      .note {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
      }
    `];#r=void 0;get#s(){return this.#r}set#s(e){const t=this.#r;this.#r=e,a(this,"#data",t,e)}#n=null;get#e(){return this.#n}set#e(e){const t=this.#n;this.#n=e,a(this,"#draft",t,e)}#a=!1;get#i(){return this.#a}set#i(e){const t=this.#a;this.#a=e,a(this,"#failed",t,e)}#f=null;get#t(){return this.#f}set#t(e){const t=this.#f;this.#f=e,a(this,"#result",t,e)}#u=!1;get#l(){return this.#u}set#l(e){const t=this.#u;this.#u=e,a(this,"#busy",t,e)}#d=null;get#o(){return this.#d}set#o(e){const t=this.#d;this.#d=e,a(this,"#layer",t,e)}#h=0;get#c(){return this.#h}set#c(e){const t=this.#h;this.#h=e,a(this,"#pristine",t,e)}#m=0;#p=new w;#k=new S(this,"logsettings.modules");constructor(){super(),this.query=null,this.addEventListener("effwerk-close",e=>{e.stopPropagation(),m.closeTo(m.withQuery(null,{panelSub:null}))})}connectedCallback(){super.connectedCallback(),this.#p.start(),D(this),this.#y()}disconnectedCallback(){super.disconnectedCallback(),this.#p.stop(),x(this)}async#y(){const e=++this.#m;this.#i=!1;try{const t=await p.get({signal:this.#p.signal});if(e!==this.#m)return;this.#s=t,this.#e=this.#b(t),this.#c+=1}catch(t){if(e!==this.#m||t?.name==="AbortError")return;this.#i=!0,t instanceof d.ApiError||d.reportError(t)}}#b(e){const t={};for(const i of e.streams)t[i.key]={level:i.level===!1?f:i.level,retentionDays:String(i.retentionDays)};const s=e.modules.map(i=>({key:i.key,label:i.label,level:i.level,until:i.until,hours:void 0}));return{streams:t,slowMs:String(e.slowMs),modules:s}}#w(){const e=this.#s,t=this.#e.modules,s=new Set(t.map(l=>l.key));return[...e.fileModules.filter(l=>!s.has(l.key)).map(l=>({...l,id:`file:${l.key}`,source:"file"})),...t.map(l=>({...l,id:`ui:${l.key}`,source:"ui"}))]}#v(e){return e.source==="file"?o("Config.mjs"):e.hours?o("@{hours} hours from saving",{hours:e.hours}):e.until?o("Until @{time}",{time:$(new Date(e.until),void 0,{seconds:!1})}):o("Permanent")}#$(e){return["debug","info","warn",...e==="system"?[]:["error",f]].map(s=>({value:s,label:c(s)}))}#g(e,t,s){const i=this.#e;this.#e={...i,streams:{...i.streams,[e]:{...i.streams[e],[t]:s}}}}#S(e){const t=this.#e;this.#e={...t,modules:t.modules.filter(s=>s.key!==e)}}#M=e=>{e.stopPropagation();const t=e.detail,s=this.#e,i=this.#s.options.find(l=>l.value===t.key)?.label??t.key;this.#e={...s,modules:[...s.modules.filter(l=>l.key!==t.key),{key:t.key,label:i,level:t.level,until:null,hours:t.hours}]},this.#o=null};#D=e=>{if(e.stopPropagation(),e.detail?.value!=="reset"||!this.#s)return;const t=this.#s,s={};for(const i of t.streams)s[i.key]={level:i.file.level===!1?f:i.file.level,retentionDays:String(i.file.retentionDays)};this.#e={streams:s,slowMs:String(t.fileSlowMs),modules:[]}};#x=()=>{let e=!0;for(const s of this.renderRoot.querySelectorAll("effwerk-input[data-days]")){const i=String(s.value??"").trim(),l=/^\d+$/.test(i)?Number(i):NaN,r=!(l>=1&&l<=3650);s.error=r?o("Enter a whole number of days from 1 to 3650"):"",r&&(e=!1)}const t=this.renderRoot.querySelector("effwerk-input[data-ms]");if(t){const s=String(t.value??"").trim(),i=/^\d+$/.test(s)?Number(s):NaN,l=!(i>=0&&i<=6e5);t.error=l?o("Enter a whole number of milliseconds from 0 to 600000"):"",l&&(e=!1)}return e};#E=async e=>{if(e.stopPropagation(),this.#l)return;const t=this.#e,s={};for(const[l,r]of Object.entries(t.streams))s[l]={level:r.level===f?!1:r.level,retentionDays:Number(r.retentionDays)};const i={};for(const l of t.modules)i[l.key]=l.hours!==void 0?{level:l.level,hours:l.hours}:{level:l.level,...l.until?{until:l.until}:{}};this.#t=null,this.#l=!0;try{await p.save({streams:s,slowMs:Number(t.slowMs),modules:i})}catch(l){this.#C(l);return}finally{this.#l=!1}v(this.renderRoot.querySelector("effwerk-form")),await this.#y(),this.#t={ok:!0,text:o("Saved. The new settings are in effect.")}};#C(e){if(!(e instanceof d.ApiError)){this.#t={text:e?.message??o("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#t={text:o("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40001){this.#t=d.serverErrors(e,[]).result;return}this.#t={text:e.message,ok:!1}}}#q(e,t){const s=this.#e.streams[e.key],i=t.streams.find(r=>r.key===e.key),l=i.file.level===!1?f:i.file.level;return n`
      <effwerk-fieldset label=${e.label} columns="2">
        <effwerk-select
          label=${o("Level")}
          .options=${this.#$(e.key)}
          .value=${s.level}
          help=${s.level!==l?o("Config.mjs: @{value}",{value:c(l)}):""}
          @effwerk-change=${r=>this.#g(e.key,"level",r.detail.value)}
        ></effwerk-select>
        <effwerk-input
          data-days
          label=${o("Retention (days)")}
          inputmode="numeric"
          .value=${s.retentionDays}
          help=${s.retentionDays!==String(i.file.retentionDays)?o("Config.mjs: @{value}",{value:i.file.retentionDays}):""}
          @input=${r=>this.#g(e.key,"retentionDays",r.target.value)}
        ></effwerk-input>
        ${e.key==="operations"?n`<effwerk-input
              data-ms
              label=${o("Slow request threshold (ms)")}
              inputmode="numeric"
              .value=${this.#e.slowMs}
              help=${this.#e.slowMs!==String(t.fileSlowMs)?o("Config.mjs: @{value}",{value:t.fileSlowMs}):o("Requests that take longer are logged as warnings. 0 turns this off.")}
              @input=${r=>this.#e={...this.#e,slowMs:r.target.value}}
            ></effwerk-input>`:u}
      </effwerk-fieldset>
    `}#L(){const e=[{key:"label",label:o("Module"),width:"1fr",min:"140px"},{key:"level",label:o("Level"),width:"110px"},{key:"duration",label:o("Duration"),width:"1fr",min:"170px"}],t=this.#w();return n`
      <effwerk-table-card label=${o("By module")} ?blank=${!t.length}>
        <effwerk-icon-button slot="head" class="add" blank-keep tone="quiet" size="38" icon="/icons/add_2.svg" label=${o("Add module")}
          @click=${()=>this.#o="add"}></effwerk-icon-button>
        ${this.#k.button()}
        <effwerk-table
          variant="card"
          data-view=${this.#k.name}
          stack=${this.#k.stack}
          aria-label=${o("By module")}
          page-size="0"
          empty-text=${o("Not set")}
          .columns=${e}
          .rows=${t}
          .cell=${(s,i)=>s.key==="level"?c(i.level):s.key==="duration"?this.#v(i):i[s.key]}
          .rowActions=${s=>s.source==="ui"?n`<effwerk-icon-button icon="/icons/delete_24.svg" size="32" label=${o("Remove")} @click=${()=>this.#S(s.key)}></effwerk-icon-button>`:u}
        ></effwerk-table>
      </effwerk-table-card>
    `}#R(e){const t=e.usage,s=i=>{const l=t.streams[i],r=[h(l.bytes)];return l.perDay!==null&&r.push(o("About @{size} per day",{size:h(l.perDay)})),r.join(`
`)};return n`
      <effwerk-fieldset label=${o("Disk usage")} columns="2">
        ${k().map(i=>n`<effwerk-readout multiline label=${i.label} value=${s(i.key)}></effwerk-readout>`)}
        <effwerk-readout label=${o("Free disk space")} value=${t.free===null?o("Unknown"):h(t.free)}></effwerk-readout>
      </effwerk-fieldset>
    `}render(){const e=this.#s,t=e&&this.#e;return n`
      <effwerk-page
        open
        level="1"
        width="640"
        icon="/icons/settings_24.svg"
        heading=${o("System log · Log settings")}
        ?busy=${e===void 0&&!this.#i}
        failed=${this.#i?o("Loading failed."):""}
        .menu=${t?[{value:"reset",label:o("Restore all settings from Config.mjs")}]:[]}
        @effwerk-menu=${this.#D}
        @effwerk-retry=${s=>{s.stopPropagation(),this.#y()}}
      >
        ${t?n`
              <p class="note" role="note">${o("Settings saved here take precedence over Config.mjs and take effect immediately without a restart.")}</p>
              <effwerk-form
                floating
                submit-label=${o("Save")}
                .pristineKey=${this.#c}
                .extra=${JSON.stringify(this.#e.modules)}
                .check=${this.#x}
                ?submitting=${this.#l}
                .result=${this.#t}
                @effwerk-form-submit=${this.#E}
              >
                ${k().map(s=>this.#q(s,e))}
                ${this.#L()}
                ${this.#R(e)}
              </effwerk-form>
            `:u}
      </effwerk-page>
      ${this.#o==="add"&&e?n`<panel-log-settings-module
            .options=${[...e.options].sort((s,i)=>new Intl.Collator(M()).compare(s.label,i.label))}
            .hours=${e.hours}
            @panel-log-settings-module-add=${this.#M}
            @panel-log-settings-module-close=${s=>{s.stopPropagation(),this.#o=null}}
          ></panel-log-settings-module>`:u}
    `}}customElements.get("panel-log-settings")||customElements.define("panel-log-settings",E);export{E as PanelLogSettings};
