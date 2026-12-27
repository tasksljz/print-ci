/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as m,html as v,css as g,nothing as b}from"../lit.js";import{tokens as w}from"./theme.js";import{showScrim as y,hideScrim as k,scrimOwner as x,isScrim as C}from"./utils/scrim.js";import{resolveFlip as R,anchorVisible as S,clampToViewport as c,viewportRect as d,watchLayout as E,placeFixed as B,scrollMovesAnchor as P,scrollSnapshot as q,scrolledSince as A,closeLayersIn as F,OPEN_GRACE as L,MARGIN as $}from"./utils/placement.js";import{stateChanged as f}from"./utils/state.js";import{composedContains as p,deepActiveElement as u,tabbables as M}from"./utils/focus.js";class O extends m{static properties={open:{type:Boolean,reflect:!0},placement:{type:String,reflect:!0},modal:{type:Boolean,reflect:!0},persistent:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},contentRole:{type:Boolean,attribute:"content-role"},noFocusReturn:{type:Boolean,attribute:"no-focus-return"},subgrid:{type:Boolean,reflect:!0},field:{attribute:!1}};static styles=[w,g`
      :host {
        display: inline-block;
        position: relative;
      }
      /* subgrid：外面把宿主摆进一层 subgrid、要 anchor 里的字段接着按行排时用（effwerk-date-input 在
         effwerk-fieldset columns 里）。宿主和 .anchor 的 display / grid-template-rows 一路从外面继承、占满所有行，
         插槽（display: contents）也带上行定义：anchor 里的元素就成了这层网格的子项、可以接着做 subgrid。
         外面不是网格时继承来的是 block / none，照旧从上往下排。定位桩（绝对定位）、顶层里的浮层都不占格子。 */
      :host([subgrid]) {
        display: inherit;
        grid-template-rows: inherit;
        grid-row: 1 / -1;
      }
      :host([subgrid]) .anchor {
        display: inherit;
        grid-template-rows: inherit;
        grid-row: 1 / -1;
      }
      :host([subgrid]) slot[name='anchor'] {
        grid-template-rows: inherit;
      }
      /* 顶层里的浮层（popover="manual"）。**先把 UA 给 [popover] 的那套撤掉**：inset: 0 + margin: auto（居中）、
         border: solid、padding、overflow: auto、Canvas 底色和 CanvasText 字色 —— 不撤的话浮层会被摆到视口正中、
         多一圈黑框。位置（top / left）和按宿主算出的 min-width 由 #place 写在行内样式上 */
      .layer {
        position: fixed;
        inset: auto;
        top: 0;
        left: 0;
        margin: 0;
        padding: 0;
        overflow: visible;
        color: inherit;
        box-sizing: border-box;
        /* 默认按内容撑开；要「和触发器一样宽」（下拉那种整块盖住的效果）就把
           --effwerk-popover-min-width 设成 100%。 */
        min-width: var(--effwerk-popover-min-width, max-content);
        border: var(--effwerk-popover-border, 0);
        border-radius: var(--effwerk-radius);
        /* 缺省是「不描边的浮层」：深色下比卡片亮一档、外描一圈（见 theme.js 的 --effwerk-surface-raised） */
        background: var(--effwerk-popover-background, var(--effwerk-surface-raised));
        box-shadow: var(--effwerk-popover-shadow, var(--effwerk-shadow-raised));
        font-family: var(--effwerk-font);
      }
      :host(:not([open])) .layer,
      :host(:not([open])) .ghost {
        display: none;
      }
      /* 定位桩：以前 .layer 在宿主里绝对定位时的那几条 CSS 原样留在它身上，0 高、看不见、不接指针。
         #place 量它：顶边（往下长的）/ 底边（往上长的）就是浮层的顶 / 底，左 / 右边就是浮层的左 / 右，
         宽度就是 --effwerk-popover-min-width 按宿主算出来的值（max-content 这类关键字在空盒子上是 0）。
         所以 cover-top / cover-bottom 写 calc(100% + 4px)、min-width 写 100% 都和以前一样按宿主算。 */
      .ghost {
        position: absolute;
        box-sizing: border-box;
        height: 0;
        min-width: var(--effwerk-popover-min-width, max-content);
        visibility: hidden;
        pointer-events: none;
      }
      /* 定位挂在 .ghost 的 class 上而不是 :host([placement]) 上 —— 贴边翻转要换的
         就是这几条，用 class 换一个词就行，不用跟属性选择器的优先级较劲。 */
      .ghost.y-below {
        top: calc(100% + var(--effwerk-popover-offset, 4px));
      }
      .ghost.y-above {
        bottom: calc(100% + var(--effwerk-popover-offset, 4px));
      }
      /* cover：默认严丝合缝盖住整个触发器。触发器上面带着 label（日期框就是）时，
         把 --effwerk-popover-cover-top 设成 label 那一段的高度，浮层就只盖住下面
         那个框、label 还露着 —— 不然用户看不见自己在给哪个字段选。 */
      .ghost.y-cover-top {
        top: var(--effwerk-popover-cover-top, 0);
      }
      /* cover 翻面：默认底对底，仍旧盖住 anchor，只是往上长。
         --effwerk-popover-cover-bottom 给 calc(100% + 4px) 就是整块浮到 anchor
         **上方**（连 label 一起让开），日期框在上面塞得下时用的就是这一档。 */
      .ghost.y-cover-bottom {
        bottom: var(--effwerk-popover-cover-bottom, 0);
      }
      .ghost.x-left {
        left: 0;
      }
      .ghost.x-right {
        right: 0;
      }
      :host([modal][open]) {
        z-index: var(--effwerk-popover-z, 901);
      }
    `];#c;#d=0;#i=new Map;#o=null;#r;#n;#s=null;#l;get#t(){return this.#l}set#t(e){const t=this.#l;this.#l=e,f(this,"#flipX",t,e)}#h;get#e(){return this.#h}set#e(e){const t=this.#h;this.#h=e,f(this,"#flipY",t,e)}constructor(){super(),this.open=!1,this.placement="bottom-start",this.modal=!1,this.persistent=!1,this.disabled=!1,this.contentRole=!1,this.noFocusReturn=!1,this.subgrid=!1,this.field=null,this.#t=!1,this.#e=!1,this.#c=e=>{if(e?.type==="scroll"&&!this.persistent&&P(this,e)&&A(this.#i,e)&&performance.now()-this.#d>=L){this.hide();return}this.#a()},this.#r=e=>{if(this.persistent)return;const t=e.composedPath();this.modal&&x()===this&&C(t[0])||t.includes(this)||this.hide()},this.#n=e=>{if(e.key!=="Escape"||this.persistent)return;const t=e.composedPath();t.slice(0,Math.max(t.indexOf(this),0)).some(s=>s?.nodeType===1&&s.hasAttribute?.("open"))||(e.stopPropagation(),this.hide())}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.open&&this.#f()}disconnectedCallback(){super.disconnectedCallback(),this.#u(),queueMicrotask(()=>{this.isConnected||this.#m()})}updated(e){this.toggleAttribute("above",this.open&&this.#p.startsWith("y-above")),e.has("open")&&(this.open?(this.#b(),this.isConnected&&this.#f(),this.dispatchEvent(new CustomEvent("effwerk-open",{bubbles:!0,composed:!0}))):(this.#u(),F(this.renderRoot?.querySelector?.("slot:not([name])")?.assignedElements({flatten:!0})??[]),this.#m(),e.get("open")&&this.dispatchEvent(new CustomEvent("effwerk-close",{bubbles:!0,composed:!0}))))}#f(){document.addEventListener("pointerdown",this.#r,!0),document.addEventListener("keydown",this.#n,!0),this.modal&&y(this,this.persistent?void 0:()=>this.hide()),this.#g(),this.#d=performance.now(),this.#i=q(this),this.#a(),this.#o?.(),this.#o=E(this,this.#c,{resize:[this,this.renderRoot.querySelector(".layer")]})}#u(){this.#i=new Map,document.removeEventListener("pointerdown",this.#r,!0),document.removeEventListener("keydown",this.#n,!0),this.#o?.(),this.#o=null,this.#t=!1,this.#e=!1,this.removeAttribute("floating-above"),k(this);const e=this.renderRoot?.querySelector?.(".layer");e?.matches(":popover-open")&&e.hidePopover()}#g(){const e=this.renderRoot.querySelector(".layer");e?.isConnected&&!e.matches(":popover-open")&&e.showPopover()}#b(){const e=u();if(e&&e!==document.body){this.#s=e;return}const t=this.renderRoot.querySelector('slot[name="anchor"]'),o=t?t.assignedElements({flatten:!0}):[];this.#s=o.flatMap(s=>M(s))[0]??null}#m(){const e=this.#s;if(this.#s=null,!e?.isConnected||this.noFocusReturn)return;const t=u();t&&t!==document.body&&!p(this,t)||p(this,e)&&!this.#w(e)||e.focus({preventScroll:!0})}#w(e){const t=this.renderRoot.querySelector(".anchor");return!!t&&p(t,e)}reposition(){this.#a()}#a(){if(!this.open)return;const e=this.renderRoot.querySelector(".layer"),t=this.renderRoot.querySelector(".ghost");if(!e||!t||!e.matches(":popover-open"))return;const o=t.getBoundingClientRect().width;e.style.minWidth=o?`${o}px`:"";const{width:s,height:i}=e.getBoundingClientRect(),r=parseFloat(getComputedStyle(this).getPropertyValue("--effwerk-popover-offset"))||4,n=this.getBoundingClientRect(),a=this.#y(n,i),l=R(this.placement,a,{width:s,height:i},r);this.#t=l.x,this.#e=l.y,this.toggleAttribute("floating-above",!!(l.y&&this.field&&a.bottom<n.top)),this.isUpdatePending?this.updateComplete.then(()=>this.#v()):this.#v()}#y(e,t){if(!String(this.placement||"").startsWith("cover"))return e;const o=getComputedStyle(this),s=parseFloat(o.getPropertyValue("--effwerk-popover-cover-top"))||0;let i=e.bottom;if(this.field){const r=this.field.getBoundingClientRect().top;r-4-t>=d().top+$&&(i=r-4),this.style.setProperty("--effwerk-popover-cover-bottom",`${e.bottom-i}px`)}else{const r=o.getPropertyValue("--effwerk-popover-cover-bottom").trim(),n=/^calc\(100%\s*\+\s*([\d.]+)px\)$/.exec(r);i-=n?e.height+parseFloat(n[1]):parseFloat(r)||0}return{top:e.top+s,bottom:i,left:e.left,right:e.right,width:e.width,height:e.height}}#v(){const e=this.renderRoot.querySelector(".layer"),t=this.renderRoot.querySelector(".ghost");if(!this.open||!e||!t||!e.matches(":popover-open"))return;const o=t.getBoundingClientRect(),{width:s,height:i}=e.getBoundingClientRect(),[r,n]=this.#p.split(" "),a=r==="y-below"||r==="y-cover-top"?o.top:o.top-i,l=n==="x-left"?o.left:o.right-s,h=d();B(e,c(a,i,h.top,h.bottom),c(l,s,h.left,h.right)),e.style.visibility=S(this,h)?"":"hidden"}get#p(){const[e,t="start",o=""]=String(this.placement||"bottom-start").split("-"),i=e==="cover"?(e==="cover"&&o==="up"?!this.#e:this.#e)?"y-cover-bottom":"y-cover-top":e==="bottom"===this.#e?"y-above":"y-below",r=t==="end"===this.#t?"x-left":"x-right";return`${i} ${r}`}show(){this.disabled||(this.open=!0)}hide(){this.open=!1}toggle(){this.open?this.persistent||this.hide():this.show()}focus(e){this.renderRoot?.querySelector('slot[name="anchor"]')?.assignedElements({flatten:!0})[0]?.focus(e)}render(){return v`
      <span class="anchor" @click=${()=>this.toggle()}>
        <slot name="anchor"></slot>
      </span>
      <div class="layer" popover="manual" role=${this.contentRole?b:"dialog"}><slot></slot></div>
      <span class="ghost ${this.#p}" aria-hidden="true"></span>
    `}}customElements.get("effwerk-popover")||customElements.define("effwerk-popover",O);export{O as EffwerkPopover};
