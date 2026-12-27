/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{html as p,css as g,nothing as y}from"../lit.js";import{locale as c,T as t}from"../utils/i18n.js";import*as m from"../utils/lang.js";import*as h from"../utils/theme.js";import*as k from"../utils/pageswitch.js";import{trimTextBox as w}from"../components/theme.js";import"../components/effwerk-menu.js";import"../components/effwerk-icon-button.js";const v=Object.freeze({40020:()=>t("Incorrect email or password"),40021:()=>t("HTTPS is required"),40903:()=>t("The system is already initialized"),42100:()=>t("This domain is not served by this system"),42900:()=>t("Too many attempts, please try again later"),42902:()=>t("The system is busy, please try again later"),5e4:()=>t("Something went wrong"),50302:()=>t("The system is shutting down, please try again later"),50304:()=>t("The system is busy (the write queue is full), please try again later"),50305:()=>t("Too many operations in progress at the same time, please try again later"),50307:()=>t("The system has reached its connection limit, please try again later")});function T(e,o){const n=c();return()=>c()===n?o:v[e]?.()??""}async function u(e,o,n){const s={Accept:"application/json","Accept-Language":c()};e!=="GET"?s["X-System-Request"]="1":s["X-System-Background"]="1",n!==void 0&&(s["Content-Type"]="application/json");let i;try{i=await fetch(`/api/v1${o}`,{method:e,headers:s,credentials:"same-origin",body:n===void 0?void 0:JSON.stringify(n)})}catch{const d=()=>t("The network connection failed, please check the network and try again");return{ok:!1,status:0,code:0,data:null,message:d(),problem:d,errors:{}}}let r=null;try{r=await i.json()}catch{r=null}const f=i.ok&&r?.code===0,l=typeof r?.code=="number"?r.code:0,a=f?()=>"":typeof r?.message=="string"&&r.message?T(l,r.message):()=>v[l]?.()??t("Request failed (@{status})",{status:i.status});return{ok:f,status:i.status,code:l,data:f?r.data:r?.data??null,message:a(),problem:a,errors:r?.data?.errors??{}}}function $(){return u("GET","/auth/session")}function x(){if(["standalone","fullscreen","minimal-ui"].some(n=>matchMedia(`(display-mode: ${n})`).matches)||navigator.standalone===!0)return"pwa";const e=navigator.userAgent;return navigator.userAgentData?.mobile===!0||/Mobi|Android|iPhone|iPad|iPod/.test(e)||/Macintosh/.test(e)&&navigator.maxTouchPoints>1?"mobile":"desktop"}function N(e){return/^[^\s@]+@[^\s@]+$/.test(String(e??"").trim().normalize("NFKC"))}function G(e,o){return u("POST","/auth/session",{email:e,password:o,device:x()})}function O(e){return u("PATCH","/profile/locale",{locale:e})}function C(e){return u("PATCH","/profile/theme",{theme:e==="auto"?null:e})}function L({email:e,name:o,password:n}){return u("POST","/auth/setup",{email:e,name:o,password:n,device:x()})}async function M(){const e=await $();return e.ok&&e.data?.user?(k.resetLoopGuard(),await k.enter(),null):()=>t("The sign-in was not saved: make sure you use https (the server has secureCookie set), or check whether the browser blocks cookies")}const S=Object.freeze([{value:"auto",label:()=>t("Automatic"),icon:"/icons/contrast.svg"},{value:"light",label:()=>t("Light"),icon:"/icons/light_mode.svg"},{value:"dark",label:()=>t("Dark"),icon:"/icons/dark_mode.svg"}]);function b(e,o,n,s){return p`<effwerk-icon-button slot="anchor" class=${e} tone="plain" size="30" icon=${o} label=${`${n} (${s})`}></effwerk-icon-button>`}function q(e,{onLocale:o,onTheme:n}){const s=e?.locales??[],i=s.map(a=>({value:a,label:m.languageName(a)})),r=[...S,...h.extraThemes(c()).map(a=>({value:a.value,label:()=>a.label,icon:a.scheme==="dark"?"/icons/dark_mode.svg":"/icons/light_mode.svg"}))],f=r.map(a=>({value:a.value,label:a.label()})),l=r.find(a=>a.value===h.current())??r[0];return p`<div class="page-menus">
    ${s.length<2?y:p`<effwerk-menu placement="cover-start" .items=${i} .selected=${m.current()} @effwerk-select=${a=>o(a.detail.value)}>
          ${b("lang","/icons/language.svg",t("Language"),m.languageName(m.current()))}
        </effwerk-menu>`}
    <effwerk-menu placement="cover-start" .items=${f} .selected=${l.value} @effwerk-select=${a=>n(a.detail.value)}>
      ${b("theme",l.icon,t("Theme"),l.label())}
    </effwerk-menu>
  </div>`}const D=g`
  .page-menus {
    display: flex;
    flex-wrap: wrap;
    gap: 5px;
    margin: -16px -16px 10px;
    padding: 5px 10px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius) var(--effwerk-radius) 0 0;
    /* 浅色下页面底色就是 fill，这一栏用压深一档的 fill-selected 才和页面分得开；深色下页面更深，照旧 fill */
    background: light-dark(var(--effwerk-fill-selected), var(--effwerk-fill));
    line-height: 0;
  }
  .page-menus effwerk-icon-button {
    --effwerk-icon-button-hover: var(--effwerk-fill-pressed);
  }
  /* 选项同框架的下拉（effwerk-select 的列表）：项 40 高、项间隔 8、圆角、左右内边距 12、文字靠左 */
  .page-menus effwerk-menu {
    --effwerk-menu-item-align: flex-start;
    --effwerk-menu-gap: 8px;
    --effwerk-menu-item-radius: var(--effwerk-radius);
    --effwerk-menu-item-padding-x: 12px;
  }
`,I=g`
  :host {
    display: block;
    min-height: 100%;
    background: var(--effwerk-page);
    font-family: var(--effwerk-font);
    color: var(--effwerk-text);
  }

  /* 卡片同主界面那张：白底 + 1px 描边 + 圆角 3；宽 340 = 内容 308 + 内边距 15 × 2 + 描边 2，装不下就跟着收 */
        .frame {
    width: min(340px, 100% - var(--effwerk-edge) * 2);
    margin: var(--effwerk-edge);
    /* 离顶边至少 12：iOS 上 index.html 固定了一条 11px 高、页面底色的 #effkader-edge（顶部模糊，DESIGN §7.2.2），
       窄屏 --effwerk-edge 是 10，卡片的上描边正好被它盖住 */
    margin-top: max(var(--effwerk-edge), 12px);
  }
  .card {
    box-sizing: border-box;
    padding: 15px;
    border: 1px solid var(--effwerk-border);
    border-radius: var(--effwerk-radius);
    background: var(--effwerk-surface);
  }

  @media (max-width: 700px) {
    .frame {
      margin-inline: auto;
    }
  }

  /* 标题栏：标题 16px 在左、logo（高 32、宽按比例）在右，这一行至少 38 高 */
  .head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    /* 至少 38 高（同组件库版式示例 view.css 的 .auth-page .head，原来的 logo 占位框就是 38）：
       logo 高 32，不撑满这一行，卡片的间距照旧（组件库修订（二十）） */
    min-height: 38px;
  }

  .title {
    margin: 0;
    font-size: 16px;
    font-weight: normal;
    line-height: 1;
  }

  .title > span {
    ${w}
  }

  /* logo（pages/logo.js）：按 /logo.svg 原图显示（高 32、宽按比例），颜色就是文件里的颜色（DESIGN §7.3、§9.5） */
  .logo {
    display: block;
    /* 长按不出系统的图片菜单（iOS；安卓由 utils/imagemenu.js 拦，DESIGN §7.11「长按图片」） */
    -webkit-touch-callout: none;
  }

  .subtitle {
    margin: 10px 0 15px;
    color: var(--effwerk-text-label);
    font-size: 14px;
    line-height: 1;
  }

  .subtitle > span {
    ${w}
  }

  effwerk-input + effwerk-input {
    margin-top: 15px;
  }

  .error {
    margin: 8px 0 0 3px;
    color: var(--effwerk-red);
    font-size: 12px;
    line-height: 1;
  }

  effwerk-form {
    --effwerk-form-actions-gap: 15px;
  }
`;export{I as authPageStyles,M as confirmAndEnter,x as deviceKind,N as emailLooksValid,G as login,D as pageMenuStyles,q as pageMenus,O as saveLocale,C as saveTheme,$ as session,L as setup};
