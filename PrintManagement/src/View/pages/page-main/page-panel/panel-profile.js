/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as L,html as d,css as T,nothing as w,staticHtml as D,unsafeStatic as $}from"../../../lit.js";import{tokens as O}from"../../../components/theme.js";import{stateChanged as c}from"../../../utils/state.js";import*as u from"../../../service/api.js";import*as M from"../../../service/loader.js";import*as m from"../../../service/router.js";import*as h from"../../../service/session.js";import*as q from"../../../service/toast.js";import*as b from"../../../utils/lang.js";import*as p from"../../../utils/theme.js";import*as A from"./panel-profile/profileapi.js";import{zoneGroups as g}from"./panel-profile/timezones.js";import{panelBarPage as C}from"./panel-bar.js";import"./panel-profile/panel-profile-avatar.js";import"./panel-devices.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-fieldset.js";import{T as s,locale as R,subscribe as z,unsubscribe as N}from"../../../utils/i18n.js";const y=8,f="",Z="1234.5",P=i=>`${new Intl.NumberFormat(i,{minimumFractionDigits:2,maximumFractionDigits:2}).format(Z)} · ${new Intl.DateTimeFormat(i,{year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date(2026,11,31))}`,j={light:()=>s("Light"),dark:()=>s("Dark")},F={full:()=>s("Full"),reduce:()=>s("Reduced")},x=i=>(i.motion||f)!==(p.motionPicked()??f),v=i=>i?g().find(e=>e.zones.includes(i))?.value??f:f,S=i=>i==="light"||i==="dark"||p.extraThemes().some(e=>e.value===i)?i:f;function E(i,e){const t=e.user.region??{},a={},n=String(i.name??"").trim();e.user.admin&&n!==e.user.name&&(a.name=n),i.locale!==void 0&&i.locale!==b.current()&&(a.locale=i.locale);const o=i.numberLocale||null;o!==(t.numberLocale??null)&&(a.numberLocale=o);const r=i.timeZone||null;return(r??f)!==v(t.timeZone??null)&&(a.timeZone=r),(i.theme||f)!==S(e.user.theme)&&(a.theme=i.theme||null),i.newPassword&&(a.newPassword=i.newPassword,a.currentPassword=i.currentPassword??""),a}class W extends L{static properties={query:{attribute:!1},sections:{attribute:!1}};static styles=[O,C,T`
      :host {
        display: contents;
      }

      /* 面板里的竖向间距由 effwerk-page 的 .content gap（15）给：这里不再写 margin（写了就是 15 + 15） */

      /* 业务模块区块叠的那一层（组件交过来的模板）：不占位置，面板自己 fixed 定位 */
      .ext-layer {
        display: contents;
      }

      /* 表单里的下拉一律 42 高（RULES §4 版式第 9 条） */
      effwerk-select {
        --effwerk-select-height: 42px;
      }
      /* 时区的名字很长：铺满这一格，收起态放不下就省略；主题和显示名一样铺满一行 */
      effwerk-select[name='timeZone'],
      effwerk-select[name='theme'],
      effwerk-select[name='motion'] {
        --effwerk-select-width: 100%;
        display: block;
      }
    `];#h=null;get#e(){return this.#h}set#e(e){const t=this.#h;this.#h=e,c(this,"#result",t,e)}#d=!1;get#a(){return this.#d}set#a(e){const t=this.#d;this.#d=e,c(this,"#busy",t,e)}#u=[];get#i(){return this.#u}set#i(e){const t=this.#u;this.#u=e,c(this,"#exts",t,e)}#x=!1;#m=new Map;get#s(){return this.#m}set#s(e){const t=this.#m;this.#m=e,c(this,"#extStates",t,e)}#p=new Map;get#r(){return this.#p}set#r(e){const t=this.#p;this.#p=e,c(this,"#layers",t,e)}#w={};get#t(){return this.#w}set#t(e){const t=this.#w;this.#w=e,c(this,"#fields",t,e)}#b=0;get#k(){return this.#b}set#k(e){const t=this.#b;this.#b=e,c(this,"#saved",t,e)}#g=!1;get#n(){return this.#g}set#n(e){const t=this.#g;this.#g=e,c(this,"#passwordsMatch",t,e)}#$="";get#o(){return this.#$}set#o(e){const t=this.#$;this.#$=e,c(this,"#confirmWarning",t,e)}#l=()=>{const e=r=>this.renderRoot.querySelector(`effwerk-input[name="${r}"]`)?.value??"",t=e("newPassword"),a=e("confirm");this.#n=!!t&&t===a;const n=a&&t&&a!==t?s("The passwords do not match yet"):"",o=this.renderRoot.querySelector('effwerk-input[name="confirm"]');if(o&&(o.warning=n),this.#o=n,a&&this.#t.confirm){const{confirm:r,...l}=this.#t;this.#t=l}!this.#n&&this.#t.currentPassword&&(this.#t=Object.fromEntries(Object.entries(this.#t).filter(([r])=>r!=="currentPassword")))};#y=!1;get#f(){return this.#y}set#f(e){const t=this.#y;this.#y=e,c(this,"#dashboardLoaded",t,e)}#P=u.submission();#c=!1;constructor(){super(),this.query=null,this.sections=[],this.addEventListener("effwerk-form-submit",e=>e.stopPropagation())}#v=e=>{const{newPassword:t="",confirm:a="",currentPassword:n=""}=e,o={};return t?([...t].length<y&&(o.newPassword=s("The new password must be at least @{n} characters",{n:y})),a?a!==t?o.confirm=s("The two new passwords do not match"):n||(o.currentPassword=s("Required")):o.confirm=s("Required")):a&&(o.newPassword=s("Required")),this.#t=o,Object.keys(o).length?!1:!Object.keys(E(e,h.personal())).length&&!x(e)&&!this.#s.size?(this.#e={text:s("Nothing to update"),ok:!1},!1):!0};async#S(e){if(e.stopPropagation(),this.#a)return;const t=e.detail.values,a=E(t,h.personal());this.#a=!0,this.#e=null,this.#t={};let n=!1,o=!1;try{if(!await this.#E())return;if(!Object.keys(a).length){p.pickMotion(t.motion||null),n=!0,this.#e={text:s("Saved"),ok:!0};return}o=!0;const r=await A.update(a,this.#P.key);x(t)&&p.pickMotion(t.motion||null),this.#P.fresh(),this.#c=!1,await h.applyProfile(r),r.renamed&&this.dispatchEvent(new CustomEvent("panel-self-changed",{bubbles:!0,composed:!0,detail:{name:r.name}})),n=!0,this.#e={text:r.passwordChanged?s("The password has been changed"):s("Saved"),ok:!0}}catch(r){r instanceof u.ApiError&&r.unknown?(this.#c=!0,this.#e={text:s("The result is unknown, please refresh to check"),ok:!1}):(r instanceof u.ApiError&&r.status>=400&&r.status<500&&this.#P.fresh(),this.#c&&r?.fieldErrors?.currentPassword?this.#e={text:s("The previous submission may have succeeded, please refresh to check"),ok:!1}:this.#T(r),this.#c=!1)}finally{if(n||o&&a.newPassword){for(const r of["newPassword","confirm"]){const l=this.renderRoot.querySelector(`effwerk-input[name="${r}"]`);l&&(l.value="")}this.#n=!1,this.#o=""}n&&(this.#k+=1),this.#a=!1}}async#E(){for(const[e,t]of this.#s){const a=this.#i.find(r=>r.key===e),n=a&&customElements.get(a.tag);try{await n.save(t)}catch(r){return r instanceof u.ApiError&&(r.status===401||r.code===40102)||(this.#e={text:r instanceof u.ApiError&&r.unknown?s("The result is unknown, please refresh to check"):r?.message??s("The operation failed"),ok:!1}),!1}const o=new Map(this.#s);o.delete(e),this.#s=o}return!0}#L(e,t){t.stopPropagation();const a=new Map(this.#s);t.detail?.state===void 0?a.delete(e):a.set(e,t.detail.state),this.#s=a}#T(e){if(e instanceof u.ApiError&&e.code===40001){const t=u.serverErrors(e,[{key:"name",label:s("Display name")},{key:"locale",label:s("Language")},{key:"numberLocale",label:s("Number and date format")},{key:"timeZone",label:s("Time zone")},{key:"theme",label:s("Theme")},{key:"newPassword",label:s("New password")},{key:"currentPassword",label:s("Current password")}]);this.#t=t.fields,this.#e=t.result;return}e instanceof u.ApiError&&(e.status===401||e.code===40102)||(this.#e={text:e?.message??s("The operation failed"),ok:!1})}connectedCallback(){super.connectedCallback(),z(this),this.#D()}async#D(){if(this.#x)return;this.#x=!0;const e=h.profilePanels();if(!e.length)return;const t=await Promise.all(e.map(a=>M.load(a.entry).then(()=>a,n=>(u.reportError(n),null))));this.#i=t.filter(Boolean)}#O(e,t){t.stopPropagation();const a=new Map(this.#r);t.detail?.template?a.set(e,t.detail.template):a.delete(e),this.#r=a}willUpdate(e){e.has("query")&&this.#M()&&this.#q()}#M(){return this.query?.get("panelDashboard")!=="1"?!1:h.dashboard().enabled?!0:(m.replace(m.withQuery(null,{panelDashboard:null})),!1)}async#q(){if(!this.#f)try{await import("./panel-profile/panel-profile-dashboard.js"),this.#f=!0}catch{q.error(s("Loading failed.")),m.replace(m.withQuery(null,{panelDashboard:null}))}}#A(e){e.stopPropagation(),e.detail.value==="dashboard"&&m.go(m.withQuery(null,{panelDashboard:"1"})),e.detail.value==="devices"&&m.go(m.withQuery(null,{panelDevices:"1"}))}disconnectedCallback(){super.disconnectedCallback(),N(this)}#C(e,t){const a=e.user.region??{},n=e.system.locales??[],o=[{value:f,label:s("Automatic: @{zone}",{zone:g().find(l=>l.zones.includes(h.deviceTimeZone()))?.label??h.deviceTimeZone()})},...g().map(l=>({value:l.value,label:l.label,keywords:l.keywords}))],r=[{value:f,label:s("Same as the interface language (@{sample})",{sample:P(b.current())})},...n.map(l=>({value:l,label:`${b.languageName(l)} (${P(l)})`}))];return d`
      <effwerk-fieldset label=${s("Language and formats")} columns="1">
        ${n.length>1?d`<effwerk-select
              name="locale"
              label=${s("Language")}
              .options=${n.map(l=>({value:l,label:b.languageName(l)}))}
              .value=${b.current()}
              .error=${t.locale??""}
            ></effwerk-select>`:w}
        <effwerk-select
          name="numberLocale"
          label=${s("Number and date format")}
          .options=${r}
          .value=${a.numberLocale??f}
          .error=${t.numberLocale??""}
        ></effwerk-select>
        <effwerk-select
          name="timeZone"
          label=${s("Time zone")}
          .options=${o}
          .value=${v(a.timeZone??null)}
          .error=${t.timeZone??""}
        ></effwerk-select>
      </effwerk-fieldset>
      <!-- 主题、动效默认排一行（没有组名的 fieldset 不画框，只排两列；框窄了自己变一列） -->
      <effwerk-fieldset columns="2">
      <effwerk-select
        name="theme"
        label=${s("Theme")}
        .options=${[{value:f,label:s("Automatic")},...Object.entries(j).map(([l,k])=>({value:l,label:k()})),...p.extraThemes(R()).map(l=>({value:l.value,label:l.label}))]}
        .value=${S(e.user.theme)}
        .error=${t.theme??""}
      ></effwerk-select>
      <effwerk-select
        name="motion"
        label=${s("Animations")}
        .options=${[{value:f,label:s("Automatic")},...Object.entries(F).map(([l,k])=>({value:l,label:k()}))]}
        .value=${p.motionPicked()??f}
      ></effwerk-select>
      </effwerk-fieldset>
    `}render(){const e=h.personal(),t=e.user,a=this.#t;return d`
      <effwerk-page
        open
        fit
        width="460"
        icon="/icons/home_storage_gear.svg"
        heading=${s("Management panel – @{name}",{name:t.name||t.email})}
        .menu=${[{value:"devices",label:s("Signed-in devices")},...h.dashboard().enabled?[{value:"dashboard",label:s("Set up dashboard")}]:[]]}
        @effwerk-menu=${this.#A}
      >
      <panel-bar .sections=${this.sections} current="profile"></panel-bar>
      <panel-profile-avatar></panel-profile-avatar>
      <effwerk-form
        floating
        submit-label=${s("Submit update")}
        ?submitting=${this.#a}
        .result=${this.#e}
        .pristineKey=${this.#k}
        .check=${this.#v}
        .extra=${Object.fromEntries(this.#s)}
        @effwerk-form-submit=${this.#S}
      >
        ${t.admin?d`<effwerk-input name="name" label=${s("Display name")} required .value=${t.name} .error=${a.name??""}></effwerk-input>`:d`<effwerk-input name="name" label=${s("Display name")} .value=${t.name} readonly help=${s("Set by an administrator")}></effwerk-input>`}
        <effwerk-input label=${s("Email")} .value=${t.email} readonly></effwerk-input>
        ${this.#i.map(n=>D`<${$(n.tag)} data-ext=${n.key} .label=${h.labelOf(n)} .state=${this.#s.get(n.key)} ?disabled=${this.#a}
          @panel-profile-ext-change=${o=>this.#L(n.key,o)} @panel-profile-ext-layer=${o=>this.#O(n.key,o)}></${$(n.tag)}>`)}
        ${this.#C(e,a)}
        <effwerk-fieldset label=${s("Change password")} columns="2">
          <effwerk-input name="newPassword" label=${s("New password")} type="password" autocomplete="new-password" no-autofill placeholder=${s("Leave empty to keep it")} .error=${a.newPassword??""} @effwerk-input=${this.#l} @effwerk-change=${this.#l}></effwerk-input>
          <effwerk-input name="confirm" label=${s("Confirm new password")} type="password" autocomplete="new-password" no-autofill placeholder=${s("Enter the new password again")} .error=${a.confirm??""} .warning=${this.#o} @effwerk-input=${this.#l} @effwerk-change=${this.#l}></effwerk-input>
          ${this.#n?d`<effwerk-input name="currentPassword" style="grid-column: span 2" label=${s("Current password")} required type="password" autocomplete="current-password" placeholder=${s("Required to change the password")} .error=${a.currentPassword??""}></effwerk-input>`:w}
        </effwerk-fieldset>
      </effwerk-form>
      </effwerk-page>
      ${this.#r.size?d`<div class="ext-layer">${[...this.#r.values()]}</div>`:w}
      ${this.#f&&this.query?.get("panelDashboard")==="1"?d`<panel-profile-dashboard></panel-profile-dashboard>`:w}
      ${this.query?.get("panelDevices")==="1"?d`<panel-devices level="1" param="panelDevices" .canRevoke=${!0}></panel-devices>`:w}
    `}}customElements.get("panel-profile")||customElements.define("panel-profile",W);export{W as PanelProfile};
