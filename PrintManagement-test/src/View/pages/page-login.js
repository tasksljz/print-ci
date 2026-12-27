/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as p,html as h,css as f,nothing as u}from"../lit.js";import{tokens as g}from"../components/theme.js";import{stateChanged as c}from"../utils/state.js";import{blockImageMenu as y}from"../utils/imagemenu.js";import{watchTopEdge as b}from"../utils/topedge.js";import{subscribe as w,T as i,unsubscribe as k}from"../utils/i18n.js";import*as o from"../utils/theme.js";import*as a from"../utils/lang.js";import*as $ from"../utils/iconpack.js";import*as r from"./authapi.js";import"../components/effwerk-input.js";import"../components/effwerk-form.js";import{logo as v}from"./logo.js";import{DASH as S}from"../utils/format.js";const E=()=>i("Signing in…"),d=Object.freeze({disabled:()=>i("The account has been disabled or deleted"),password:()=>i("The password has been changed, please sign in again"),security:()=>i("Too many wrong passwords, you have been signed out"),expired:()=>i("Signed out after a period of inactivity, please sign in again"),revoked:()=>i("This device has been signed out"),replaced:()=>i("Your account has been signed in on another device")});class T extends p{static properties={reason:{attribute:!1}};static styles=[g,r.pageMenuStyles,r.authPageStyles,f`
      /* 项目的版式：整页交给 <login-layout>，底色、滚动都由它管；语言、主题入口去掉缺省版式里那一栏的底色和描边 */
      :host([data-layout]) {
        height: 100%;
        min-height: 0;
        background: none;
      }
      .form {
        display: block;
      }
      .menus .page-menus {
        margin: 0;
        padding: 0;
        border: 0;
        background: none;
      }
      .menus .page-menus effwerk-icon-button {
        --effwerk-icon-button-hover: var(--effwerk-fill-hover);
      }
      /* 被送回登录页的原因：与表单级错误同一档字号，灰字 */
      .reason {
        margin: 0 0 15px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 20px;
      }
    `];#a="";get#e(){const e=this.#a;return typeof e=="function"?e():e}set#e(e){const s=this.#a;this.#a=e,c(this,"#error",s,e)}#r=!1;get#s(){return this.#r}set#s(e){const s=this.#r;this.#r=e,c(this,"#busy",s,e)}#n="";get#t(){return this.#n}set#t(e){const s=this.#n;this.#n=e,c(this,"#systemName",s,e)}#i="";#o=null;#c=null;#u=!1;#l=null;#h=null;#d=!1;#p=!1;constructor(){super(),this.reason=null,this.#t=document.title}connectedCallback(){super.connectedCallback(),y(),b(),w(this),o.subscribe(this),this.hasUpdated||this.#w()}disconnectedCallback(){super.disconnectedCallback(),k(this),o.unsubscribe(this)}shouldUpdate(){return this.#u}async#w(){this.#i=this.reason??"";const e=r.session();o.picked()&&o.apply(o.picked()),o.applyMotion();const s=$.fromElement(this),n=!a.picked()||a.picked()===this.getAttribute("lang");n&&(await Promise.all([a.applyFromElement(this),s]),this.#f());const t=await e;if(t.ok){!this.#i&&t.data.ended&&(this.#i=t.data.ended),this.#o=t.data.i18n??null;const l=t.data.system;o.configure({system:l.theme,user:o.picked()??l.theme,themeColors:l.themeColors});const m=a.preferred(this.#o?.locales);this.#o&&m&&m!==a.current()&&await a.apply(this.#o,m),this.#t=t.data.system.name,this.#c=t.data.system.names??null,this.#g()}else n||await a.applyFromElement(this);await s,this.#f()}#f(){this.#u=!0,this.requestUpdate()}#k(e){this.#h=e,o.pick(e),o.apply(e),this.requestUpdate()}async#$(e){this.#l=e,a.pick(e),await a.apply(this.#o,e),this.#g()}#g(){const e=this.#c?.[a.current()];e&&(this.#t=e,document.title=e)}#v=({email:e=""})=>{const s=e.trim()&&!r.emailLooksValid(e)?()=>i("Invalid email format"):"";return this.#e=s,!s};async#S(e){if(e.stopPropagation(),this.#s)return;const{email:s="",password:n=""}=e.detail.values;this.#s=!0,this.#e="";const t=await r.login(s,n);if(!t.ok){this.#s=!1,this.#e=t.problem;return}this.#l&&await r.saveLocale(this.#l),this.#h&&await r.saveTheme(this.#h);const l=await r.confirmAndEnter();l&&(this.#s=!1,this.#e=l)}#y(){return r.pageMenus(this.#o,{onLocale:e=>this.#$(e),onTheme:e=>this.#k(e)})}#m(){return!this.#d&&!!customElements.get("login-layout")}willUpdate(){this.toggleAttribute("data-layout",this.#m())}updated(){this.#p||!this.#m()||(this.#p=!0,this.#E())}async#E(){await this.renderRoot.querySelector("login-layout")?.updateComplete,await new Promise(t=>requestAnimationFrame(()=>t()));const s=t=>!!t?.assignedSlot&&t.getClientRects().length>0&&t.checkVisibility({opacityProperty:!0,visibilityProperty:!0}),n=["form","menus"].filter(t=>!s(this.renderRoot.querySelector(`[slot="${t}"]`)));n.length&&(console.error(`src/View/login/layout.js：没有显示 slot="${n.join('"、slot="')}"（表单区和语言、主题入口必须都放、都看得见），已改用框架的缺省版式`),this.#d=!0,this.requestUpdate())}#b(){return h`
          ${this.#i&&d[this.#i]?h`<p class="reason" role="status">${d[this.#i]()}</p>`:u}

          <effwerk-form
            submit-label=${i("Sign in")}
            submitting-label=${E()}
            ?submitting=${this.#s}
            allow-unchanged
            enter-submit
            .check=${this.#v}
            @effwerk-form-submit=${this.#S}
          >
            <effwerk-input name="email" label=${i("Email")} type="email" autocomplete="username" placeholder=${i("Enter your email address")} required></effwerk-input>
            <effwerk-input name="password" label=${i("Password")} type="password" autocomplete="current-password" placeholder=${i("Enter your password")} required></effwerk-input>
            ${this.#e?h`<p class="error" role="alert">${S} ${this.#e}</p>`:u}
          </effwerk-form>
    `}render(){return this.#m()?h`
        <login-layout .locale=${a.current()} .systemName=${this.#t} .dark=${o.isDark()}>
          <form slot="form" class="form" @submit=${e=>e.preventDefault()}>${this.#b()}</form>
          <div slot="menus" class="menus">${this.#y()}</div>
        </login-layout>
      `:h`
      <div class="frame">
        <form class="card" @submit=${e=>e.preventDefault()}>
          ${this.#y()}
          <div class="head">
            <h1 class="title"><span>${this.#t}</span></h1>
            ${v(this.#t)}
          </div>
          <div class="subtitle"><span>${i("Sign in to the system")}</span></div>
          ${this.#b()}
        </form>
      </div>
    `}}customElements.get("page-login")||customElements.define("page-login",T);export{T as PageLogin};
