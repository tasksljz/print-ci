/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as y,html as c,css as v,nothing as l,repeat as k}from"../lit.js";import{tokens as $}from"./theme.js";import{composedContains as u,cycleTab as S,deepActiveElement as g,focusFirstOf as C,isEditableElement as z,tabbables as R}from"./utils/focus.js";import{enterLayer as b,isModalExempt as E,leaveLayer as x,layers as d,topLayer as L,watchLayers as A}from"./utils/modal.js";import{LayerFocus as O}from"./utils/layerFocus.js";import{stateChanged as P}from"./utils/state.js";import"./effwerk-icon-button.js";import"./effwerk-round-button.js";import"./effwerk-copy-button.js";import"./effwerk-button.js";import{T as h,subscribe as M,unsubscribe as F}from"./utils/i18n.js";const T=new Set(["grey","red","green"]),m={info:"var(--effwerk-notice-info, var(--effwerk-green, #00bf5c))",error:"var(--effwerk-notice-error, var(--effwerk-red, #ff1010))",warn:"var(--effwerk-notice-warn, light-dark(#f0a500, #f5b52e))"},w=new Set(["info","error","warn"]);class p extends y{static properties={items:{attribute:!1},label:{type:String}};static styles=[$,v`
      /* 没有面板时大屏在左上角、窄屏水平居中（见文件顶上「位置」）。**整摞不挡点击** —— 底下的页面照常能点，只有盒子自己接；
         **有要表态的卡片时例外**：铺一层 .lock 盖住整个视口（见下） */
      /* 宿主是顶层里的 popover（见文件顶上）：**先把 UA 给 [popover] 的那套撤掉** —— inset: 0 + margin: auto（居中）、
         width / height: fit-content、border: solid、padding、overflow: auto、Canvas 底色和 CanvasText 字色；
         display 也写死（UA 在没放进顶层时给 display: none，这里不认：节点一直在渲染，撤再放时拿着焦点的卡片不丢焦点） */
      :host {
        position: fixed;
        inset: auto;
        width: auto;
        height: auto;
        margin: 0;
        padding: 0;
        border: 0;
        overflow: visible;
        background: transparent;
        color: inherit;
        /* 没有面板开着：回到左上角（用户定：删除后面板关掉，提示不跑到页面中央），离视口上和左各 --effwerk-edge（大屏 20）；
           宽度由两边定（不用 transform，见文件顶上「位置」），窄屏在下面的 @media 里水平居中 */
        top: var(--effwerk-notice-top, var(--effwerk-edge));
        left: var(--effwerk-edge);
        right: var(--effwerk-edge);
        z-index: var(--effwerk-notice-z, 1100);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: var(--effwerk-notice-gap, 10px);
        font-family: var(--effwerk-font);
        pointer-events: none;
      }
      /* 窄屏（700 以下，和 effwerk-page 同一道门槛）：没有面板时水平居中、离顶 --effwerk-edge（10），同一级面板的位置 */
      @media (max-width: 700px) {
        :host {
          align-items: center;
        }
      }
      /* 面板开着：和最上面那层面板等宽（两边各收 10）、离面板上沿 --effwerk-notice-offset。
         三个 --effwerk-notice-panel-* 是组件自己按面板的位置写在宿主上的（#place），调用方不用给 */
      :host([data-panel]) {
        align-items: center;
        top: calc(var(--effwerk-notice-panel-top) + var(--effwerk-notice-offset, 10px));
        left: calc(var(--effwerk-notice-panel-left) + 10px);
        right: auto;
        width: calc(var(--effwerk-notice-panel-width) - 20px);
      }
      /* **有要表态的卡片时，背后的页面锁住**（使用方：要表态的时候后面的页面都要锁住、不能点）：
         整个视口压一层 --effwerk-dim（同 effwerk-confirm 开着时压暗面板的那层）、拦住点击。
         宿主是 fixed、没有 transform，所以 fixed + inset: 0 就是整个视口；z-index: -1 落在宿主里面、卡片和提示条底下。
         不是全局遮罩（那张只有一张、由 utils/scrim.js 管），只是这一摞自己的底 */
      .lock {
        position: fixed;
        inset: 0;
        z-index: -1;
        pointer-events: auto;
        background: var(--effwerk-dim);
      }
      .bar,
      .card {
        pointer-events: auto;
        box-sizing: border-box;
        max-width: 100%;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
        color: var(--effwerk-text);
      }
      /* 提示条：一行字 + 行内 ✕，**2px 彩色描边**（1px 在白底上撑不起「这是一条提示」） */
      .bar {
        display: flex;
        align-items: center;
        gap: 14px;
        min-height: var(--effwerk-notice-bar-height, 44px);
        max-width: min(100%, var(--effwerk-notice-bar-max-width, 480px));
        /* 左内边距 16（用户定：原来 14，是整条里最窄的一段，看着不协调）：和右边 ✕ 的字形到描边的距离一样，两头对称 */
        padding: 6px 8px 6px 16px;
        border: 2px solid var(--c);
      }
      /* 点别处就关的那种、关不掉的那种：没有 ✕，右边内边距和左边一样（组件库修订 398 起 16） */
      .bar.bare {
        padding-right: 16px;
      }
      /* 提示条上的动作按钮：44 高的提示条里上下各留 6 + 描边 2，按钮 28 高；不被长文字挤窄 */
      .act {
        flex: none;
        --effwerk-button-height: 28px;
        --effwerk-button-font-size: 14px;
      }
      /* 后面紧跟 ✕ 时两者靠近一些（✕ 自己有留白），文字到按钮照旧是 gap 14 */
      .act + effwerk-icon-button {
        margin-inline-start: -6px;
      }
      /* 画成图标按钮时：和 ✕ 同一档，两颗图标之间留 8（gap 14 收回 6；修订 271 时是 4，组件库修订 390、393 改成 8） */
      .act.icon + effwerk-icon-button {
        margin-inline-start: -6px;
      }
      /* 提示条上的图标按钮（✕、修订 271 的动作图标）：32 见方（用户定：电脑上 24 也太小，改成和面板标题栏的 ⋮、✕ 一样大），
         ✕ 图标 20、动作图标 22；上下各伸进提示条的内边距 2，提示条仍是 44 高；右边内边距 8 → 6，✕ 的字形到描边的距离和以前差不多。
         尺寸写成 CSS 变量（不写 size / icon-size 属性：属性会写进按钮影子树里的内联样式，下面触屏那段就盖不过） */
      .bar effwerk-icon-button {
        --effwerk-button-size: 32px;
        --effwerk-icon-size: 20px;
        margin-block: -2px;
      }
      .bar .act.icon {
        --effwerk-icon-size: 22px;
      }
      .bar:not(.bare) {
        padding-right: 6px;
      }
      /* **触屏上放大**（用户 iPhone 实拍：24 见方的刷新、✕ 太小、又挨得近，容易按错）：
         用手指点的设备（pointer: coarse，手机、平板、PDA，不看屏宽）按钮 38 见方（同卡片头的图标按钮），
         图标 24 / 22（✕ 22，同面板标题栏的图标一档），两颗之间 8；按钮上下各伸进提示条的内边距 5（6 - 5 = 1，不压描边），
         提示条仍是 44 高、几条叠着时间距不变；右边内边距 3，✕ 的字形到描边的距离和以前差不多。鼠标是 32（见上） */
      @media (pointer: coarse) {
        .bar effwerk-icon-button {
          --effwerk-button-size: 38px;
          --effwerk-icon-size: 22px;
          margin-block: -5px;
        }
        .bar .act.icon {
          --effwerk-icon-size: 24px;
        }
        .bar:not(.bare) {
          padding-right: 3px;
        }
      }
      /* 点别处就关的那种，点它自己也关 */
      .bar.outside {
        cursor: pointer;
      }
      /* 要表态的那档：白卡片 + 投影，没有彩色描边 —— 颜色都在底下那两颗按钮上 */
      /* 卡片出现时焦点落在卡片本身（见文件顶上「要表态的卡片的焦点」），它不是控件，不画焦点框（同 effwerk-page 的面板） */
      .card:focus {
        outline: none;
      }
      .card {
        width: max-content;
        /* 按内容宽、到上限就换行（见文件顶上「宽度上限」）；100% 是 .cards 里能用的宽（面板宽或屏宽减两边各 10） */
        max-width: min(100%, var(--effwerk-notice-card-max-width, 480px));
        /* 上、左右 30，下 20（使用方定：按钮下面不用和正文上面一样空） */
        padding: var(--effwerk-notice-card-pad, 30px 30px 20px);
        /* 底和投影同 effwerk-confirm：背后压暗一层时，深色下底再亮一档、投影更深，才和背后拉得开 */
        background: var(--effwerk-surface-confirm);
        box-shadow: var(--effwerk-shadow-confirm);
      }
      .text {
        margin: 0;
        font-size: 15px;
        /* 换行照画：正文常常是「…才会关闭！\\n 删除之类的才用红色按钮确认。」这种两句 */
        white-space: pre-line;
        /* 长单号 / 长 SKU 不许把盒子顶宽 */
        overflow-wrap: anywhere;
      }
      .bar .text {
        line-height: 20px;
      }
      .card .text {
        line-height: 24px;
        /* 正文居中，和下面的按钮在同一条中线上；折行时几行排得一样长，不剩一个字挂在最后一行。
           balance 不会让盒子变窄（盒子宽在排行之前按 max-content 定、被上限截住），折行后由 #fitCards 把卡片收到最长那一行 */
        text-align: center;
        text-wrap: balance;
      }
      /* 要表态的卡片一律摆在一级面板（effwerk-page level 1）的位置，有没有面板开着都一样（用户定，见文件顶上「位置」）——
         大屏左上角、离视口上和左各 --effwerk-edge（20）；窄屏（700 以下，和 effwerk-page 同一道门槛）水平居中、离顶 --effwerk-edge（10），都不垂直居中。
         宿主是 fixed、没有 transform，所以这里的 fixed 相对视口 */
      .cards {
        position: fixed;
        inset: 0;
        box-sizing: border-box;
        padding: var(--effwerk-edge);
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        justify-content: flex-start;
        gap: var(--effwerk-notice-gap, 10px);
        pointer-events: none;
      }
      @media (max-width: 700px) {
        .cards {
          align-items: center;
        }
      }
      /* 正文后面的复制按钮：和正文同一行高（24），跟在最后一个字后面；离字 4（按钮自己有 3 的留白，看上去约 7） */
      .copy {
        /* inline-flex：只有按钮那么高（inline-block 会多出一截行内的基线留白，把这一行撑到 28） */
        display: inline-flex;
        vertical-align: top;
        /* 正文的 pre-line 会传进按钮的影子树，模板里的换行就成了真的换行、按钮被撑高 */
        white-space: normal;
        /* 32 见方、图标 20（同提示条），上下各伸出行距 4，正文行高不变；左边不再另留 4（按钮大了，字形离文字仍约 6）。
           写成 CSS 变量，理由同提示条上的图标按钮 */
        --effwerk-button-size: 32px;
        --effwerk-icon-size: 20px;
        margin-block: -4px;
        margin-inline-start: 0;
      }
      /* 触屏上放大到 38（同提示条）：上下各伸出行距 7，正文行高、卡片高度不变；
         左边收回 3（按钮大了，字形离文字的距离仍和以前差不多） */
      @media (pointer: coarse) {
        .copy {
          --effwerk-button-size: 38px;
          --effwerk-icon-size: 22px;
          margin-block: -7px;
          margin-inline-start: -3px;
        }
      }
      /* 两颗表态按钮居中一排，直径 32（同 effwerk-confirm）；两颗之间 30、到正文 30（使用方在 Figma 上定；
         以前和 effwerk-confirm 一样是 20、22；effwerk-confirm 气泡同一次修订改成 20、20 —— 气泡贴着按钮、地方小，卡片在正中、地方大，按钮拉开一些） */
      .actions {
        display: flex;
        justify-content: center;
        gap: var(--effwerk-notice-actions-gap, 30px);
        margin-top: var(--effwerk-notice-actions-top, 30px);
      }
    `];#s=new O(this);#b={keys:new Set,items:new Set};#x=new WeakMap;#m=0;#y="";#e=[];#i=[];#l=!1;#d=!1;get#h(){return this.#d}set#h(e){const t=this.#d;this.#d=e,P(this,"#modal",t,e)}#t={element:this,rank:()=>1/0,active:()=>this.isConnected&&this.#i.length>0&&d().length>1,contains:e=>u(this,e),restore:()=>this.#s.restore(()=>this.#f()),enter:e=>this.#s.enter(this,e,()=>this.#f()),focus:()=>this.#f(),onStackChange:()=>this.#u(),yieldsScanner:()=>!0};constructor(){super(),this.items=[],this.label="",this.addEventListener("keydown",e=>this.#A(e))}#p=new WeakMap;#v=e=>{if(!e.composedPath().includes(this))for(const{item:t}of this.#e){if(t.dismiss!=="outside"||!w.has(t.kind))continue;const i=this.#p.get(t);i!==void 0&&i<e.timeStamp&&this.#n(t,"outside")}};createRenderRoot(){const e=super.createRenderRoot();return this.#s.track(e,()=>this.#u()),e}#u(){this.#h=this.#t.active()}connectedCallback(){super.connectedCallback(),M(this),this.hasAttribute("popover")||this.setAttribute("popover","manual"),document.addEventListener("pointerdown",this.#v,!0),this.#k=A(this.#r),window.addEventListener("resize",this.#r),this.hasUpdated&&this.#r(),this.hasUpdated&&this.#i.length&&b(this.#t,{keepOrder:!0}),this.hasUpdated&&this.#$(!1)}#$(e){if(!(!this.isConnected||typeof this.showPopover!="function"))try{const t=this.matches(":popover-open");if(!this.#e.length){t&&this.hidePopover();return}if(t&&!e)return;t&&this.hidePopover(),this.showPopover()}catch{}}#S={keys:new Set,items:new Set};disconnectedCallback(){super.disconnectedCallback(),F(this),document.removeEventListener("pointerdown",this.#v,!0),this.#k?.(),this.#k=null,window.removeEventListener("resize",this.#r),this.#R(null),this.#a?.disconnect(),this.#o=null,x(this.#t)}#o=null;#a=null;#C=!1;static#z(e){const t=document.createRange();t.selectNodeContents(e);const i=new Map;for(const o of t.getClientRects()){if(!o.width)continue;const s=o.top+o.height/2;let a=s;for(const f of i.keys())Math.abs(f-s)<=4&&(a=f);const n=i.get(a);n?(n.left=Math.min(n.left,o.left),n.right=Math.max(n.right,o.right)):i.set(a,{left:o.left,right:o.right})}let r=0;for(const o of i.values())r=Math.max(r,o.right-o.left);return{count:i.size,longest:r}}#w=()=>{const e=this.renderRoot?.querySelector(".cards")??null;if(e!==this.#o&&(this.#o&&this.#a?.unobserve(this.#o),this.#o=e,e&&typeof ResizeObserver=="function"&&(this.#a??=new ResizeObserver(()=>this.#w()),this.#a.observe(e))),!!e){!this.#C&&document.fonts?.ready&&(this.#C=!0,document.fonts.ready.then(()=>this.isConnected&&this.#w()));for(const t of e.querySelectorAll(".card")){const i=t.querySelector(".text");if(!i)continue;t.style.width="";const r=p.#z(i);if(r.count<2)continue;const o=getComputedStyle(t),s=parseFloat(o.paddingLeft)+parseFloat(o.paddingRight)+parseFloat(o.borderLeftWidth)+parseFloat(o.borderRightWidth),a=Math.ceil(r.longest+s+1);a>=t.getBoundingClientRect().width||(t.style.width=`${a}px`,p.#z(i).count>r.count&&(t.style.width=""))}}};#k=null;#c=null;#g=null;#R(e){e!==this.#c&&(this.#c&&this.#g?.unobserve(this.#c),this.#c=e,!(!e||typeof ResizeObserver!="function")&&(this.#g??=new ResizeObserver(()=>this.#r()),this.#g.observe(e)))}#r=()=>{let e=null;if(this.isConnected&&this.#e.length)for(const i of d().reverse()){const r=typeof i.box=="function"?i.box():null;if(r){e=r;break}}this.#R(e);const t=e?.getBoundingClientRect();if(!t||!t.width){this.removeAttribute("data-panel");return}this.style.setProperty("--effwerk-notice-panel-top",`${t.top}px`),this.style.setProperty("--effwerk-notice-panel-left",`${t.left}px`),this.style.setProperty("--effwerk-notice-panel-width",`${t.width}px`),this.setAttribute("data-panel","")};updated(e){if(!e.has("items"))return;this.#r(),this.#w();for(const{item:n}of this.#e)n.dismiss==="outside"&&!this.#p.has(n)&&this.#p.set(n,performance.now());const t=this.#S,i=this.#e.some(n=>!t.keys.has(n.key)&&!t.items.has(n.item));this.#S={keys:new Set(this.#e.map(n=>n.key)),items:new Set(this.#e.map(n=>n.item))},this.#$(i);const r=this.#l;this.#l=!1;const o=this.#i,s=this.#b,a=o.filter(n=>!s.keys.has(n.key)&&!s.items.has(n.item));if(this.#b={keys:new Set(o.map(n=>n.key)),items:new Set(o.map(n=>n.item))},o.length){d().includes(this.#t)||(this.#s.rememberOpener(),this.isConnected&&b(this.#t));const n=g();a.length&&this.#L(n)?this.#E(a[a.length-1]):r&&(!n||n===document.body)&&this.#f(),this.#u();return}d().includes(this.#t)&&(x(this.#t),this.#s.release())}#L(e){if(!e||e===document.body||u(this,e))return!0;const t=d().filter(r=>r!==this.#t),i=t[t.length-1];return i&&i.contains(e)?!0:!E(e)&&!z(e)}#E(e){const t=this.#i.indexOf(e);if(t<0)return!1;const i=this.renderRoot.querySelector(".cards")?.children[t];return!i||!i.classList.contains("card")?!1:!!C([i],{preventScroll:!0})}#f(){const e=this.#i;e.length&&this.#E(e[e.length-1])}#A(e){e.key!=="Tab"||e.defaultPrevented||L()!==this.#t||!this.#t.active()||S(e,this,R(this),{focusOptions:{preventScroll:!0}})}#n(e,t){this.dispatchEvent(new CustomEvent("effwerk-notice",{detail:{id:e.id,action:t,item:e},bubbles:!0,composed:!0}))}#O(e){const t=document.getSelection();t?.type==="Range"&&t.toString()!==""||this.#n(e,"close")}#P(e){const t=e.dismiss==="outside",i=t||e.dismiss==="none";return c`
      <div
        class="bar ${i?"bare":""} ${t?"outside":""}"
        style=${"--c:"+(m[e.kind]??m.info)}
        role=${e.kind==="error"?"alert":"status"}
        aria-label=${e.label||e.text||l}
        @click=${t?()=>this.#O(e):l}
      >
        <span class="text">${e.text}</span>
        ${typeof e.action=="string"&&e.action&&typeof e.actionIcon=="string"&&e.actionIcon?c`<effwerk-icon-button
              class="act icon"
              icon=${e.actionIcon}
              tone="plain"
              label=${e.action}
              @click=${r=>{r.stopPropagation(),this.#n(e,"action")}}
            ></effwerk-icon-button>`:typeof e.action=="string"&&e.action?c`<effwerk-button
              class="act"
              @click=${r=>{r.stopPropagation(),this.#n(e,"action")}}
            >${e.action}</effwerk-button>`:l}
        ${i?l:c`<effwerk-icon-button
              icon="close"
              tone="plain"
              label=${h("Close")}
              @click=${()=>this.#n(e,"close")}
            ></effwerk-icon-button>`}
      </div>
    `}#M(e,t){const i=e.kind==="alert",r="text-"+t,o=e.label?r:l;return c`
      <div
        class="card"
        tabindex="-1"
        role="alertdialog"
        aria-label=${e.label||e.text||l}
        aria-describedby=${o}
        aria-modal=${this.#h?"true":l}
      >
        <p class="text" id=${r}>${e.text}${typeof e.copy=="string"&&e.copy?c`<effwerk-copy-button
              class="copy"
              .text=${e.copy}
              tone="plain"
              @effwerk-copy-failed=${s=>this.#F(s.currentTarget.parentElement)}
            ></effwerk-copy-button>`:l}</p>
        <div class="actions">
          ${i?"":c`
                <effwerk-round-button
                  icon="check"
                  color=${e.kind==="danger"?"red":"green"}
                  label=${h("OK")}
                  @click=${()=>this.#n(e,"confirm")}
                ></effwerk-round-button>
              `}
          <effwerk-round-button
            icon="close"
            color=${i&&T.has(e.color)?e.color:"grey"}
            label=${i?h("Close"):h("Cancel")}
            @click=${()=>this.#n(e,i?"close":"cancel")}
          ></effwerk-round-button>
        </div>
      </div>
    `}#F(e){const t=document.getSelection();if(!e||!t)return;const i=document.createRange();i.selectNodeContents(e),t.removeAllRanges(),t.addRange(i)}willUpdate(e){if(this.hasAttribute("role")||this.setAttribute("role","region"),this.setAttribute("aria-label",this.label||h("Notice")),e.has("items")){const t=g();this.#l=!!t&&t!==this&&u(this,t),this.#e=this.#T(this.items),this.#i=this.#e.filter(i=>!w.has(i.item.kind))}}#T(e){const t=(e??[]).filter(s=>s&&s.id!=null),i=new Map;for(const s of t)i.set(String(s.id),(i.get(String(s.id))??0)+1);const r=new Set,o=t.map(s=>{const a=String(s.id),n=typeof s=="object"?this.#x.get(s):void 0;let f=i.get(a)===1?a:n;return(f===void 0||r.has(f))&&(this.#m+=1,f=a+"\0#"+this.#m,typeof s=="object"&&n===void 0&&this.#x.set(s,f)),r.add(f),{item:s,key:f}});return this.#B([...i].filter(([,s])=>s>1).map(([s])=>s)),o}#B(e){const t=e.length?JSON.stringify(e):"";t&&t!==this.#y&&console.warn("effwerk-notice 的 id 重复："+e.join("、")+"。重复的条目照样画出来、按条目对象区分；请用 detail.item 识别、按对象去掉（id 应当唯一；重复又每次换新对象时，这些卡片的节点每次都会重建）。",this),this.#y=t}render(){const e=this.#e.filter(i=>w.has(i.item.kind)),t=this.#i;return c`${t.length?c`<div class="lock" @mousedown=${i=>i.preventDefault()}></div>`:""}${k(e,i=>i.key,i=>this.#P(i.item))}${t.length?c`<div class="cards">${k(t,i=>i.key,(i,r)=>this.#M(i.item,r))}</div>`:""}`}}customElements.get("effwerk-notice")||customElements.define("effwerk-notice",p);export{p as EffwerkNotice};
