/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as g,html as l,css as b,nothing as h}from"../../lit.js";import{tokens as k}from"../../components/theme.js";import*as p from"../../service/session.js";import"../../components/effwerk-select.js";import"../../components/effwerk-text.js";import"../../components/effwerk-icon.js";import"../../components/effwerk-menu.js";import"../../components/effwerk-scroll.js";import"../../components/effwerk-progress.js";import{logo as w}from"../logo.js";import"./main-avatar.js";import{T as c,subscribe as x,unsubscribe as v}from"../../utils/i18n.js";import*as d from"../../utils/theme.js";const y=16;for(const[s,e]of[["--main-header-select-height","44px"],["--main-header-select-font","15px"],["--main-header-chevron","14px"],["--main-header-note-font","13px"]])try{CSS.registerProperty({name:s,syntax:"<length>",inherits:!1,initialValue:e})}catch{}function m(s){const e=p.sublabelOf(s);return{value:s.key,label:p.labelOf(s),...e?{sublabel:e}:{}}}class $ extends g{static properties={modules:{attribute:!1},groups:{attribute:!1},current:{type:String},tabs:{attribute:!1},tab:{type:String},dashboard:{type:Boolean},compact:{type:Boolean,reflect:!0},user:{attribute:!1},note:{type:String},keepNote:{type:Boolean,reflect:!0,attribute:"keep-note"},loading:{type:Boolean}};static styles=[k,b`
      /* 整排（横向滚动区，logo 也在里面）铺满顶栏，竖向居中：控件 44 高、logo 32 高都按中线对齐，
         总高 15 + 44 + 15 = 74（DESIGN §7.3）；说明行另起一行（flex-wrap，铺满整行），上下各隔 10（见 .note）。
         **顶栏自己铺底色、压在内容区上面**（z-index 1）：iOS Safari 上内容区往上滚时，滚上去的那一行
         会越过滚动区的上沿 1、2px，从说明行下面那段空隙里漏出来；顶栏不透明、层级更高就盖住了。
         管理面板、浮层（z 901 / 顶层）照旧在它上面 */
      /* 全局加载条：贴着顶栏的下沿（0 高，不改变顶栏的高度；flex-wrap 里铺满一整行） */
      .loading {
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        --effwerk-progress-offset: -2px;
      }
      :host {
        position: relative;
        z-index: 1;
        background: var(--effwerk-page);
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        row-gap: 10px;
        padding-block: 15px;
        padding-inline: var(--effwerk-edge);
      }

      :host([data-scrolled])::after {
        content: '';
        position: absolute;
        right: 0;
        bottom: 0;
        left: 0;
        height: 1px;
        background: var(--effwerk-border-soft);
      }

      /* 横向滚动区：铺满顶栏（min-width: 0：放不下时压它），里面的东西不压、滚起来。
         **滚动口左右贴到屏幕边**（用户定：滚起来两头不能露出一截空）：这一层左右用负 margin 伸出顶栏的内边距，
         .row 左右内边距 = 页面边距，没滚时摆放不变；上下照旧各留 4、负 margin 收回来，焦点框（按钮外 1 + 2）不被裁 */
      .strip {
        flex: 1 1 auto;
        min-width: 0;
        margin: -4px calc(-1 * var(--effwerk-edge));
      }

      /* 至少和滚动口一样宽：放得下时 logo 由 margin-left: auto 推到最右边；放不下时按内容宽、logo 紧跟在账号按钮后面（隔 10，紧凑时 6） */
      .row {
        display: flex;
        align-items: center;
        gap: 10px;
        box-sizing: border-box;
        width: max-content;
        min-width: 100%;
        padding: 4px var(--effwerk-edge);
      }

      .row > * {
        flex: none;
      }

      /* 尺寸经顶栏自己登记过类型的变量给（文件头的 registerProperty），收放时才过渡得了 */
      effwerk-select {
        --main-header-select-height: 44px;
        --main-header-select-font: 15px;
        --main-header-chevron: 14px;
        --effwerk-select-height: var(--main-header-select-height);
        --effwerk-select-font-size: var(--main-header-select-font);
        --effwerk-select-chevron: var(--main-header-chevron);
      }

      /* 说明行：独占一行、左对齐；上下各隔 10（用户定）：上面是 row-gap 10，
         下面离内容 10——顶栏的下内边距 15 用 -5 收回来（紧凑时不收，见下面 compact 那几条）。
         一行的 grid 包一层 .note-inner：紧凑收起时行高从 1fr 过渡到 0fr（内容多高都能平滑收起、展开），里面的裁掉 */
      .note {
        flex: 1 0 100%;
        display: grid;
        grid-template-rows: 1fr;
        margin-bottom: -5px;
      }

      .note-inner {
        display: flex;
        min-height: 0;
        overflow: hidden;
      }

      /* 内边距四边都是 10（用户定），高度随文字：文字裁到字形（cap ~ 基线），一行时 10 + 字形 + 10；
         长到一行放不下（窄屏、德文）时它自己折行、跟着长高，不横滚也不裁。
         字号 13（effwerk-text 缺省 15，用户定），紧凑时 12（见下面 compact 那几条） */
      .note effwerk-text {
        --effwerk-text-padding: 10px;
        --main-header-note-font: 13px;
        --effwerk-text-font-size: var(--main-header-note-font);
        box-sizing: border-box;
        height: auto;
        max-width: 100%;
        white-space: normal;
        line-height: 1.4;
      }

      /* ⋮：36 见方（设计稿故意比 44 高的下拉、账号按钮小一档），描边同 effwerk-icon-button 的 quiet。
         底色、图标色跟左边的模块下拉一致（用户定）：浅色下页面底就是 --effwerk-fill，原来同色的按钮只剩一圈细边、看不出来，
         改成白底（--effwerk-surface）、图标用正文色；深色下页面底更深，照旧 --effwerk-fill（同下面的账号按钮）。
         不用 effwerk-icon-button：它的提示气泡开在按钮上下，这一排是横向滚动区、上下都裁，气泡只露出一条黑边（同账号按钮，只给无障碍名称） */
      .more {
        display: grid;
        place-items: center;
        box-sizing: border-box;
        width: 36px;
        height: 36px;
        padding: 0;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: light-dark(var(--effwerk-surface), var(--effwerk-fill));
        color: var(--effwerk-text);
        cursor: pointer;
      }

      /* ⋮ 外面那层 effwerk-menu（这一排里的弹性项）直接给和按钮一样的高：不靠插槽里的按钮把它撑出高来。
         iPhone 上紧凑时 ⋮ 比下拉、头像高出约 1px（Chromium 量不出来），宿主自己定高后，它在这一排里按自己的高居中，
         里面按钮下面就算多出行框的余量，也落在宿主外面、不影响居中 */
      effwerk-menu {
        height: 36px;
      }

      @media (hover: hover) and (pointer: fine) {
        .more:hover {
          filter: brightness(0.95);
        }
      }

      .more:active {
        filter: brightness(0.9);
      }

      /* 账号按钮：头像 + ⋯，44 高 */
      .account {
        display: flex;
        align-items: center;
        height: 44px;
      }

      /* 头像 + ⋯：头像 30 的圆离框上下左都是 6（描边内：(44 - 2 - 30) / 2），⋯ 右边留 12；底色、⋯ 的颜色同上面的 ⋮ */
      .account button {
        display: flex;
        align-items: center;
        gap: 8px;
        box-sizing: border-box;
        height: 44px;
        padding: 0 12px 0 6px;
        border: 1px solid var(--effwerk-border-button);
        border-radius: var(--effwerk-radius);
        background: light-dark(var(--effwerk-surface), var(--effwerk-fill));
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 15px;
        line-height: 1;
        cursor: pointer;
      }

      @media (hover: hover) and (pointer: fine) {
        .account button:hover {
          filter: brightness(0.97);
        }
      }

      .account effwerk-icon {
        flex: none;
        color: var(--effwerk-text);
      }

      /* logo（pages/logo.js）：按原图显示（高 32、宽按比例）；这一排的最后一项，放得下时靠右 */
      .logo {
        display: block;
        flex: none;
        margin-left: auto;
        /* 长按不出系统的图片菜单（iOS；安卓由 utils/imagemenu.js 拦，DESIGN §7.11「长按图片」） */
        -webkit-touch-callout: none;
      }

      /* 紧凑：40 高 = 3 + 34 + 3；控件降到现有最小的 34 档（面板工具条那一档），⋮ 28，头像 24（描边内上下左各 4），logo 20 高、宽按比例 */
      :host([compact]) {
        padding-block: 3px;
      }
      :host([compact]) effwerk-select {
        --main-header-select-height: 34px;
        --main-header-select-font: 14px;
        --main-header-chevron: 11px;
      }
      /* 紧凑时这一排的间距 10 → 6（用户定，2026-12-15） */
      :host([compact]) .row {
        gap: 6px;
      }
      :host([compact]) .more {
        width: 28px;
        height: 28px;
      }
      :host([compact]) effwerk-menu {
        height: 28px;
      }
      :host([compact]) .account,
      :host([compact]) .account button {
        height: 34px;
      }
      :host([compact]) .account button {
        padding: 0 8px 0 4px;
      }
      :host([compact]) .logo {
        width: auto;
        height: 20px;
      }
      /* 头像缩成 24：按 30 画、缩放 0.8（以左边为准），右边让出的 6 用负 margin 收回——看上去和 24 的一样，又能过渡 */
      main-avatar {
        transform-origin: left center;
      }
      :host([compact]) main-avatar {
        transform: scale(0.8);
        margin-right: -6px;
      }
      /* 紧凑时说明行默认收起；页签要留着（keep-note）时上、中、下一样隔 4：4 + 34 + 4 + 说明 + 4 ≈ 75 */
      /* 收起：行高 0、不留行距和负 margin，看不见也读不到（visibility 在收完之后才换，见下面的过渡） */
      :host([compact]:not([keep-note])) {
        row-gap: 0;
      }
      :host([compact]:not([keep-note])) .note {
        grid-template-rows: 0fr;
        margin-bottom: 0;
        opacity: 0;
        visibility: hidden;
      }
      :host([compact][keep-note]) {
        padding-block: 4px;
        row-gap: 4px;
      }
      :host([compact][keep-note]) .note {
        margin-bottom: 0;
      }
      :host([compact][keep-note]) .note effwerk-text {
        --main-header-note-font: 12px;
      }

      /* 收放动画（用户定）：留白、行距、这一排的间距、控件的高度和字号、头像、logo、说明行一起过渡 0.2s；要求减少动效时直接切 */
      @media (prefers-reduced-motion: no-preference) {
        :host {
          transition: padding-block 0.2s, row-gap 0.2s;
        }
        .row {
          transition: gap 0.2s;
        }
        effwerk-select {
          transition: --main-header-select-height 0.2s, --main-header-select-font 0.2s, --main-header-chevron 0.2s;
        }
        effwerk-menu,
        .more,
        .account,
        .account button,
        .logo {
          transition: width 0.2s, height 0.2s, padding 0.2s;
        }
        main-avatar {
          transition: transform 0.2s, margin-right 0.2s;
        }
        .note effwerk-text {
          transition: --main-header-note-font 0.2s;
        }
        /* 展开时马上看得见；收起时等行高收完再藏（visibility 延后 0.2s） */
        .note {
          transition: grid-template-rows 0.2s, margin-bottom 0.2s, opacity 0.2s, visibility 0s;
        }
        :host([compact]:not([keep-note])) .note {
          transition: grid-template-rows 0.2s, margin-bottom 0.2s, opacity 0.2s, visibility 0s 0.2s;
        }
      }
    `];constructor(){super(),this.modules=[],this.groups=[],this.current="",this.tabs=[],this.tab="",this.dashboard=!1,this.compact=!1,this.user=null,this.note="",this.keepNote=!1,this.loading=!1}#t(){const e=new Set([...this.modules.map(t=>t.key),...this.groups.map(t=>t.key)]);return[...this.groups,...this.modules.filter(t=>!t.parent||!e.has(t.parent))].sort((t,o)=>t.order-o.order)}#o(e){const t=this.modules.filter(r=>r.parent===e);if(!t.length)return[];const o=this.modules.find(r=>r.key===e);return o?[o,...t]:t}#r(e){const t=this.modules.find(o=>o.key===e);return t?.parent&&this.#t().some(o=>o.key===t.parent)?t.parent:e}#a(e,t,o){if(e===this.current)return;this.dispatchEvent(new CustomEvent("main-module-change",{detail:{key:e},bubbles:!0,composed:!0,cancelable:!0}))||(t.value=o)}#n(e){e.stopPropagation();const t=e.detail.value,o=this.#r(this.current);t!==o&&this.#a(t==="dashboard"?t:this.#o(t)[0]?.key??t,e.currentTarget,o)}#s(e){e.stopPropagation(),this.#a(e.detail.value,e.currentTarget,this.current)}#l(e){e.stopPropagation();const t=e.detail.value;if(t===this.tab)return;this.dispatchEvent(new CustomEvent("main-tab-change",{detail:{key:t},bubbles:!0,composed:!0,cancelable:!0}))||(e.currentTarget.value=this.tab)}#c(e){e.stopPropagation();const t=this.#i().find(o=>o.key===e.detail.value);t&&this.dispatchEvent(new CustomEvent("main-header-menu",{detail:t.path?{path:t.path}:{layer:t.key},bubbles:!0,composed:!0}))}#i(){return this.current==="dashboard"?(p.dashboard().menu??[]).map(e=>({...e,path:`/dashboard/${e.key}`})):(this.modules.find(e=>e.key===this.current)?.headerMenu??[]).filter(e=>!e.tabs||e.tabs.includes(this.tab))}#f(){this.dispatchEvent(new CustomEvent("main-account",{bubbles:!0,composed:!0}))}get#e(){return this.renderRoot.querySelector(".strip")}#h=e=>{const t=this.#e?.viewport;if(!t||e.ctrlKey||Math.abs(e.deltaY)<=Math.abs(e.deltaX))return;const o=e.deltaMode===1?e.deltaY*y:e.deltaMode===2?e.deltaY*t.clientWidth:e.deltaY;(o>0?t.scrollWidth-t.clientWidth-t.scrollLeft:t.scrollLeft)<=0||(e.preventDefault(),t.scrollLeft+=o)};#p(e){const t=this.#e?.viewport,o=e.composedPath().find(a=>a.parentElement?.classList?.contains("row"));if(!t||!o)return;const r=parseFloat(getComputedStyle(o.parentElement).paddingLeft)||0,i=t.getBoundingClientRect(),n=o.getBoundingClientRect();n.left<i.left+r?t.scrollLeft-=i.left+r-n.left:n.right>i.right-r&&(t.scrollLeft+=n.right-(i.right-r))}connectedCallback(){super.connectedCallback(),x(this),d.subscribe(this)}disconnectedCallback(){super.disconnectedCallback(),v(this),d.unsubscribe(this)}firstUpdated(){this.#e.addEventListener("wheel",this.#h,{passive:!1})}render(){const e=this.#t(),t=this.#r(this.current),o=[...this.dashboard?[{value:"dashboard",label:c("Dashboard")}]:[],...e.map(m)],r=this.#o(t).map(m),i=(this.tabs??[]).map(f=>({value:f.key,label:f.label})),n=this.#i().map(f=>({value:f.key,label:p.labelOf(f)})),a=this.user??{},u=c("Management panel – @{name}",{name:a.name||a.email||""});return l`
      <effwerk-scroll class="strip" axis="x" bars="none" @focusin=${this.#p}>
        <div class="row">
          ${o.length>1?l`<effwerk-select modal aria-label=${c("Choose a module")} .options=${o} .value=${t} @effwerk-change=${this.#n}></effwerk-select>`:h}
          ${r.length>1?l`<effwerk-select modal aria-label=${c("Choose a sub-module")} .options=${r} .value=${this.current} @effwerk-change=${this.#s}></effwerk-select>`:h}
          ${i.length>1?l`<effwerk-select modal aria-label=${c("Choose a page")} .options=${i} .value=${this.tab} @effwerk-change=${this.#l}></effwerk-select>`:h}
          ${n.length?l`
                <effwerk-menu placement="cover-start" .items=${n} @effwerk-select=${this.#c}>
                  <button slot="anchor" class="more" aria-label=${c("More")}><effwerk-icon name="/icons/more_vert.svg"></effwerk-icon></button>
                </effwerk-menu>
              `:h}
          <div class="account">
            <button aria-haspopup="dialog" aria-label=${u} @click=${this.#f}>
              <main-avatar .size=${30} .avatar=${a.avatar} .userId=${a.id} .name=${a.name} .email=${a.email}></main-avatar>
              <effwerk-icon name="/icons/more_horiz.svg"></effwerk-icon>
            </button>
          </div>
          ${w(document.title)}
        </div>
      </effwerk-scroll>
      ${this.note?l`<div class="note"><div class="note-inner"><effwerk-text>${this.note}</effwerk-text></div></div>`:h}
      <effwerk-progress class="loading" ?active=${this.loading}></effwerk-progress>
    `}}customElements.get("main-header")||customElements.define("main-header",$);export{$ as MainHeader};
