/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as b,html as d,css as g,nothing as k}from"../lit.js";import{tokens as y}from"../components/theme.js";import{stateChanged as p}from"../utils/state.js";import{blockImageMenu as $}from"../utils/imagemenu.js";import{watchTopEdge as E}from"../utils/topedge.js";import{locale as w,subscribe as S,T as i,unsubscribe as C}from"../utils/i18n.js";import*as o from"../utils/theme.js";import*as n from"../utils/lang.js";import*as T from"../utils/iconpack.js";import*as v from"../utils/pageswitch.js";import*as l from"./authapi.js";import"../components/effwerk-input.js";import"../components/effwerk-form.js";import{logo as q}from"./logo.js";import{DASH as x}from"../utils/format.js";const c=8,A=()=>i("At least @{n} characters",{n:c});class P extends b{static styles=[y,l.pageMenuStyles,l.authPageStyles,g`
      /* 说明：12px 灰字，同字段的补充说明那一档 */
      .note {
        margin: 0 0 15px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 20px;
      }
    `];#r="";get#t(){const t=this.#r;return typeof t=="function"?t():t}set#t(t){const e=this.#r;this.#r=t,p(this,"#error",e,t)}#a={};#m="";get#i(){return this.#m===w()?this.#a:{}}set#i(t){const e=this.#a;this.#a=t,this.#m=w(),p(this,"#fieldErrors",e,t)}#o=!1;get#e(){return this.#o}set#e(t){const e=this.#o;this.#o=t,p(this,"#busy",e,t)}#s=null;#h=null;#p=!1;#n=null;#l=null;connectedCallback(){super.connectedCallback(),$(),E(),S(this),o.subscribe(this),this.hasUpdated||this.#f()}disconnectedCallback(){super.disconnectedCallback(),C(this),o.unsubscribe(this)}shouldUpdate(){return this.#p}async#f(){const t=l.session();o.picked()&&o.apply(o.picked()),o.applyMotion();const e=T.fromElement(this),s=!n.picked()||n.picked()===this.getAttribute("lang");s&&(await Promise.all([n.applyFromElement(this),e]),this.#c());const r=await t;if(r.ok){this.#s=r.data.i18n??null;const a=r.data.system;o.configure({system:a.theme,user:o.picked()??a.theme,themeColors:a.themeColors});const m=n.preferred(this.#s?.locales);this.#s&&m&&m!==n.current()&&await n.apply(this.#s,m),this.#h=a.names??null,this.#u()}else s||await n.applyFromElement(this);await e,this.#c()}#c(){this.#p=!0,this.requestUpdate()}#d(t){this.#l=t,o.pick(t),o.apply(t),this.requestUpdate()}async#w(t){this.#n=t,n.pick(t),await n.apply(this.#s,t),this.#u()}#u(){const t=this.#h?.[n.current()];!t||t===document.title||(document.title=t,this.requestUpdate())}#b=({email:t="",password:e="",confirm:s=""})=>{let r="";return t.trim()&&!l.emailLooksValid(t)?r=()=>i("Invalid email format"):e&&[...e].length<c?r=()=>i("The password must be at least @{n} characters",{n:c}):e&&s&&e!==s&&(r=()=>i("The two passwords do not match")),this.#t=r,!r};async#g(t){if(t.stopPropagation(),this.#e)return;const{email:e="",name:s="",password:r=""}=t.detail.values;this.#e=!0,this.#t="",this.#i={};const a=await l.setup({email:e,name:s,password:r});if(a.status===409||a.status===404){await v.enter();return}if(!a.ok){this.#e=!1;const u=a.errors??{},f=["email","name","password"].filter(h=>u[h]);this.#i=Object.fromEntries(f.map(h=>[h,u[h]])),this.#t=f.length?"":a.problem;return}this.#n&&await l.saveLocale(this.#n),this.#l&&await l.saveTheme(this.#l);const m=await l.confirmAndEnter();m&&(this.#e=!1,this.#t=m)}render(){const t=this.#i,e=document.title;return d`
      <div class="frame">
        <form class="card" @submit=${s=>s.preventDefault()}>
          ${l.pageMenus(this.#s,{onLocale:s=>this.#w(s),onTheme:s=>this.#d(s)})}
          <div class="head">
            <h1 class="title"><span>${e}</span></h1>
            ${q(e)}
          </div>
          <div class="subtitle"><span>${i("Set up the administrator")}</span></div>
          <p class="note">${i("The system has no accounts yet. Create the first administrator here; you will be signed in right away, and this page will not appear again.")}</p>

          <effwerk-form
            submit-label=${i("Create administrator")}
            submitting-label=${i("Creating the administrator…")}
            ?submitting=${this.#e}
            enter-submit
            .check=${this.#b}
            @effwerk-form-submit=${this.#g}
          >
            <effwerk-input name="email" label=${i("Email")} type="email" autocomplete="username" required .error=${t.email??""}></effwerk-input>
            <effwerk-input name="name" label=${i("Display name")} autocomplete="name" required .error=${t.name??""}></effwerk-input>
            <effwerk-input name="password" label=${i("Password")} type="password" autocomplete="new-password" no-autofill hint=${A()} required .error=${t.password??""}></effwerk-input>
            <effwerk-input name="confirm" label=${i("Confirm password")} type="password" autocomplete="new-password" no-autofill required></effwerk-input>
            ${this.#t?d`<p class="error" role="alert">${x} ${this.#t}</p>`:k}
          </effwerk-form>
        </form>
      </div>
    `}}customElements.get("page-setup")||customElements.define("page-setup",P);export{P as PageSetup};
