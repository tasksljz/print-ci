/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as m,html as x,css as y}from"../lit.js";import{tokens as k}from"./theme.js";import{registerScrollLock as L,unregisterScrollLock as E}from"./utils/scrim.js";import{hasTabbable as A}from"./utils/focus.js";import{reducedMotion as S}from"./utils/motion.js";import"./effwerk-icon.js";class c extends m{static properties={axis:{type:String,reflect:!0},bars:{type:String,reflect:!0},scrimLock:{type:Boolean,attribute:"scrim-lock"},label:{type:String},off:{type:Boolean,reflect:!0},noFocus:{type:Boolean,attribute:"no-focus"},barSpace:{type:Boolean,attribute:"bar-space",reflect:!0},noNudge:{type:Boolean,attribute:"no-nudge",reflect:!0}};static styles=[k,y`
      /* 竖排 flex：外面给宿主 max-height / height（或者把它放进定高的容器里），
         .view 作为可收缩的 flex 项就被压到那个高度、自己滚起来（同 effwerk-page 的 .body）。
         **用 flex 不用 grid**：grid 的行是按内容定的，max-height 只会让容器溢出，
         .view 照旧和内容一样高、压根滚不起来（820 高的内容配 max-height: 180，量出来视口还是 820）。
         position: relative —— 那两根条是绝对定位的，得有个参照。 */
      :host {
        display: flex;
        flex-direction: column;
        position: relative;
        min-height: 0;
        min-width: 0;
      }

      /* 真正在滚的是它。原生条藏掉两条一起写：Chrome / Firefox 认前者，Safari 认后者 */
      .view {
        flex: 1 1 auto;
        min-width: 0;
        min-height: 0;
        overflow: auto;
        /* **滚到头不接力，但只 contain 自己真在滚的那个轴** —— 两个轴都 contain 的话，
           横滚那一档（axis="x"，纵向是 hidden）会把纵向的滚轮也吃掉：鼠标停在表上
           滚不动外面的页面。
           contain 拦的是「链给祖先」，和这一轴能不能滚无关，所以必须按轴给。 */
        overscroll-behavior: contain;
        scrollbar-width: none;
      }
      .view::-webkit-scrollbar {
        display: none;
      }
      /* 可聚焦时（见文件顶上「键盘能进来」）键盘进来要看得见：焦点框画在**里面**（负偏移），
         外面一层滚动容器 / 面板的圆角裁不掉它。颜色同按钮的焦点框（theme.js 的 resetButton） */
      .view:focus-visible {
        outline: 2px solid var(--effwerk-brand);
        outline-offset: -2px;
      }
      /* bar-space：横条画出来时（data-x-bar，#sync 打上）视口底下让出条的位置，见文件头 */
      :host([bar-space][data-x-bar]) .view {
        padding-bottom: calc(var(--effwerk-scroll-size, 6px) + var(--effwerk-scroll-inset, 2px) * 2);
      }
      :host([axis='x']) .view {
        overflow-y: hidden;
        overscroll-behavior-x: contain;
        overscroll-behavior-y: auto;
      }
      :host([axis='y']) .view {
        overflow-x: hidden;
        overscroll-behavior-x: auto;
        overscroll-behavior-y: contain;
      }
      /* off：**一点都不裁**（也就不画条）。给「装得下就别当滚动容器」那种用 ——
         表格的 .scroller 就是：装得下时行尾按钮的提示气泡、聚焦圈都要探得出去，
         一旦 overflow 不是 visible 就全被裁掉（见 effwerk-table 里那段）。 */
      :host([off]) .view {
        overflow: visible;
      }
      :host([off]) .bar {
        display: none;
      }

      /* 两根条：**绝对定位浮在内容上，不占一点布局**。
         平时透明，滚起来 / 指针进来才亮（.is-on）。条本身不接指针事件，
         接的是里面的滑块（要能拖）—— 否则内容上会盖着一条看不见的死区。 */
      .bar {
        position: absolute;
        z-index: 1;
        opacity: 0;
        /* 淡出比淡入慢一点点也没必要 —— 两头都短，收得干脆（同 HIDE_DELAY 那条注释） */
        transition: opacity calc(0.12s * var(--effwerk-motion, 1)) ease;
        pointer-events: none;
      }
      .bar.is-on {
        opacity: 1;
      }
      .bar[hidden] {
        display: none;
      }
      /* 竖条的上端单独可调（--effwerk-scroll-inset-top，缺省同 --effwerk-scroll-inset）：
         内容顶上有一排不该被条压住的东西（面板的工具条）时，让条从它下面开始 */
      .bar-y {
        top: var(--effwerk-scroll-inset-top, var(--effwerk-scroll-inset, 2px));
        right: var(--effwerk-scroll-inset, 2px);
        bottom: var(--effwerk-scroll-inset, 2px);
        width: var(--effwerk-scroll-size, 6px);
      }
      .bar-x {
        left: var(--effwerk-scroll-inset, 2px);
        right: var(--effwerk-scroll-inset, 2px);
        bottom: var(--effwerk-scroll-inset, 2px);
        height: var(--effwerk-scroll-size, 6px);
      }
      /* 两根都在时右下角让一让，免得叠在一起 */
      :host([data-both]) .bar-y {
        bottom: calc(var(--effwerk-scroll-inset, 2px) + var(--effwerk-scroll-size, 6px));
      }
      :host([data-both]) .bar-x {
        right: calc(var(--effwerk-scroll-inset, 2px) + var(--effwerk-scroll-size, 6px));
      }

      /* **滑块自己带一点透明**（默认 60%）：它是浮在内容上的，实心的一条会把底下的字盖死；
         半透明既看得见位置，又能透出底下有东西。指针压上去 / 正拖着换成实心的深一档 ——
         那会儿人是在操作它，越清楚越好。 */
      .thumb {
        position: absolute;
        border-radius: var(--effwerk-radius);
        background: color-mix(
          in srgb,
          var(--effwerk-scrollbar-thumb) var(--effwerk-scroll-alpha, 60%),
          transparent
        );
        pointer-events: auto;
        cursor: default;
      }
      .thumb.is-dragging {
        background: var(--effwerk-scrollbar-thumb-hover);
      }
      @media (hover: hover) and (pointer: fine) {
        .thumb:hover {
          background: var(--effwerk-scrollbar-thumb-hover);
        }
      }
      .bar-y .thumb {
        left: 0;
        width: 100%;
      }
      .bar-x .thumb {
        top: 0;
        height: 100%;
      }

      /* 两头的小箭头（只横滚、不画横条那一档，见文件头）：外面一层是透明的 24 见方（能点的范围），
         看得见的是里面 18 的圆、12 的箭头，离边 3。实心（修订 222：半透明会和下面的按钮混在一起；
         修订 442 的透明压在字上看不清，修订 443 撤回），不画投影（修订 443，用户定）。
         默认不画：那一侧还有内容（data-more-*）时出来，鼠标、触摸都画（修订 293） */
      .nudge {
        position: absolute;
        z-index: 1;
        top: 50%;
        width: 24px;
        height: 24px;
        margin-top: -12px;
        display: none;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        opacity: var(--effwerk-scroll-nudge-alpha, 1);
        transition: opacity calc(0.12s * var(--effwerk-motion, 1)) ease;
      }
      .nudge-left {
        left: 0;
      }
      .nudge-right {
        right: 0;
      }
      .nudge span {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--effwerk-text);
        color: var(--effwerk-text-inverse);
      }
      :host(:not([off]):not([no-nudge])[data-more-left]) .nudge-left,
      :host(:not([off]):not([no-nudge])[data-more-right]) .nudge-right {
        display: flex;
      }
      /* 使用方把 --effwerk-scroll-nudge-alpha 调淡时，指针移上去回到 1；只给有悬停的指针：触摸屏上点过之后 :hover 会粘着不走 */
      @media (hover: hover) and (pointer: fine) {
        .nudge:hover {
          opacity: 1;
        }
      }

      /* 动效关掉的话直接跳，不淡入淡出（同项目里其它过渡） */
      @media (prefers-reduced-motion: reduce) {
        .bar,
        .nudge {
          transition: none;
        }
      }
    `];static HIDE_DELAY=350;static MIN_THUMB=24;#r;#o;#h=!1;#u=!1;#p=t=>{this.#u=t.type==="pointerdown"&&t.pointerType==="touch"};#m=t=>{t.pointerType!=="touch"&&(this.#h=!0,clearTimeout(this.#o),this.#s(!0))};#x=t=>{t.pointerType!=="touch"&&(this.#h=!1,!this.#t&&(clearTimeout(this.#o),this.#s(!1)))};#t=null;#b=t=>{if(!this.#t)return;const e=this.#t.key==="y",i=(e?t.clientY:t.clientX)-this.#t.start,o=this.#t.from+i*this.#t.scale;e?this.viewport.scrollTop=o:this.viewport.scrollLeft=o};#n=()=>{this.#g(),this.#v()};constructor(){super(),this.axis="both",this.bars="both",this.scrimLock=!1,this.label="",this.off=!1,this.noFocus=!1,this.#r=new ResizeObserver(()=>{this.#i(),this.#e()}),this.addEventListener("pointerdown",this.#p,{capture:!0}),this.addEventListener("wheel",this.#p,{capture:!0,passive:!0}),this.addEventListener("pointerenter",this.#m),this.addEventListener("pointerleave",this.#x)}get viewport(){return this.renderRoot?.querySelector(".view")??null}firstUpdated(){this.#c(),this.#i(),this.#e()}#c(){const t=this.viewport;if(!t)return;this.#r.disconnect(),this.#r.observe(t);const e=this.renderRoot.querySelector("slot");for(const i of e?.assignedElements({flatten:!0})??[])this.#r.observe(i)}#a=null;#f(){const t=this.scrimLock&&this.isConnected?this.viewport:null;t!==this.#a&&(this.#a&&E(this.#a),this.#a=t,t&&L(t))}connectedCallback(){super.connectedCallback(),this.hasUpdated&&(this.#f(),this.#c(),this.#i(),this.#e())}updated(t){this.#f(),["axis","label","off","noFocus"].some(e=>t.has(e))&&this.#e(),["off","axis","bars"].some(e=>t.has(e))&&this.#i()}disconnectedCallback(){super.disconnectedCallback(),this.#f(),this.#r.disconnect(),clearTimeout(this.#o),cancelAnimationFrame(this.#d),this.#g()}#y(){this.#c(),this.#i(),this.#e()}#e(){const t=this.viewport;if(!t)return;const e=this.axis!=="x"&&t.scrollHeight-t.clientHeight>1,i=this.axis!=="y"&&t.scrollWidth-t.clientWidth>1;if(!this.off&&!this.noFocus&&(i||e)&&!A(t,t)){t.setAttribute("tabindex","0"),this.label?(t.setAttribute("role","region"),t.setAttribute("aria-label",this.label)):(t.removeAttribute("role"),t.removeAttribute("aria-label"));return}this.renderRoot.activeElement!==t&&(t.removeAttribute("tabindex"),t.removeAttribute("role"),t.removeAttribute("aria-label"))}#k(){this.#i(),this.#v();const t=this.viewport;this.dispatchEvent(new CustomEvent("effwerk-scroll",{detail:{top:t.scrollTop,left:t.scrollLeft}}))}#v(){if(clearTimeout(this.#o),this.#u){this.#s(!1);return}this.#s(!0),this.#o=setTimeout(()=>{!this.#h&&!this.#t&&this.#s(!1)},c.HIDE_DELAY)}#s(t){for(const e of this.renderRoot.querySelectorAll(".bar"))e.classList.toggle("is-on",t)}#i(){const t=this.viewport;if(!t)return;const e=[{key:"y",bar:".bar-y",size:"clientHeight",total:"scrollHeight",pos:"scrollTop",lengthProp:"height",offsetProp:"top"},{key:"x",bar:".bar-x",size:"clientWidth",total:"scrollWidth",pos:"scrollLeft",lengthProp:"width",offsetProp:"left"}];let i=0,o=!1,n=!1;for(const r of e){const a=this.renderRoot.querySelector(r.bar),h=a.firstElementChild,f=t[r.size],d=t[r.total],v=this.axis==="both"||this.axis===r.key,w=this.bars==="both"||this.bars===r.key,u=v&&w&&d-f>1;if(a.hidden=!u,!u)continue;i+=1,r.key==="x"?o=!0:n=!0;const p=a.getBoundingClientRect()[r.lengthProp],b=Math.max(c.MIN_THUMB,Math.round(f/d*p)),g=t[r.pos]/(d-f);h.style[r.lengthProp]=`${b}px`,h.style[r.offsetProp]=`${Math.round(g*(p-b))}px`}this.toggleAttribute("data-both",i===2);const s=this.#L(),l=t.scrollWidth-t.clientWidth-t.scrollLeft;this.toggleAttribute("data-more-left",s&&t.scrollLeft>1),this.toggleAttribute("data-more-right",s&&l>1),(this.hasAttribute("data-x-bar")!==o||this.hasAttribute("data-y-bar")!==n)&&(cancelAnimationFrame(this.#d),this.#d=requestAnimationFrame(()=>{this.toggleAttribute("data-x-bar",o),this.toggleAttribute("data-y-bar",n)}))}#L(){return this.axis==="x"&&this.bars!=="both"&&this.bars!=="x"&&!this.off}nudge(t){const e=this.viewport;if(!e)return;const i=!S();e.scrollBy({left:t*Math.round(e.clientWidth*.8),behavior:i?"smooth":"auto"})}#d=0;#w(t,e){if(t.button!==0)return;t.preventDefault();const i=this.viewport,o=this.renderRoot.querySelector(`.bar-${e}`),n=o.firstElementChild,s=e==="y",l=o.getBoundingClientRect()[s?"height":"width"],r=n.getBoundingClientRect()[s?"height":"width"],a=i[s?"clientHeight":"clientWidth"],h=i[s?"scrollHeight":"scrollWidth"];this.#t={key:e,start:s?t.clientY:t.clientX,from:i[s?"scrollTop":"scrollLeft"],scale:l-r>0?(h-a)/(l-r):0},n.classList.add("is-dragging"),this.setPointerCapture(t.pointerId),this.addEventListener("pointermove",this.#b),this.addEventListener("pointerup",this.#n),this.addEventListener("pointercancel",this.#n)}#g(){if(this.#t){for(const t of this.renderRoot.querySelectorAll(".thumb"))t.classList.remove("is-dragging");this.#t=null,this.removeEventListener("pointermove",this.#b),this.removeEventListener("pointerup",this.#n),this.removeEventListener("pointercancel",this.#n)}}#l(t){const e=this.viewport;if(!e||t.ctrlKey)return;const i=this.axis!=="y",o=this.axis!=="x",n=i?t.deltaX||(t.shiftKey?t.deltaY:0):0,s=o&&!t.shiftKey?t.deltaY:0;!n&&!s||(t.preventDefault(),e.scrollBy({left:n,top:s}))}render(){return x`
      <div class="view" part="viewport" @scroll=${this.#k} @blur=${()=>this.#e()}>
        <slot @slotchange=${this.#y}></slot>
      </div>
      <div class="bar bar-y" hidden @wheel=${this.#l}>
        <div class="thumb" @pointerdown=${t=>this.#w(t,"y")}></div>
      </div>
      <div class="bar bar-x" hidden @wheel=${this.#l}>
        <div class="thumb" @pointerdown=${t=>this.#w(t,"x")}></div>
      </div>
      <div class="nudge nudge-left" aria-hidden="true" @pointerdown=${t=>t.preventDefault()} @click=${()=>this.nudge(-1)} @wheel=${this.#l}>
        <span><effwerk-icon name="arrow_back" size="12"></effwerk-icon></span>
      </div>
      <div class="nudge nudge-right" aria-hidden="true" @pointerdown=${t=>t.preventDefault()} @click=${()=>this.nudge(1)} @wheel=${this.#l}>
        <span><effwerk-icon name="arrow_forward" size="12"></effwerk-icon></span>
      </div>
    `}}customElements.get("effwerk-scroll")||customElements.define("effwerk-scroll",c);export{c as EffwerkScroll};
