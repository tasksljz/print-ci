/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as q,html as l,css as D,nothing as h,staticHtml as A,unsafeStatic as v}from"../../lit.js";import{tokens as T}from"../../components/theme.js";import{stateChanged as u}from"../../utils/state.js";import{Lifetime as R}from"../../utils/lifetime.js";import{DASH as O}from"../../utils/format.js";import*as $ from"../../service/api.js";import*as w from"../../service/events.js";import*as F from"../../service/loader.js";import*as c from"../../service/router.js";import*as o from"../../service/session.js";import*as G from"../../service/toast.js";import*as k from"./dashboardapi.js";import{displayMilliTrim as S,displayMoney as C,displayScaled as M,parseCent as L,parseMilli as H,toNumber as N}from"../../utils/money.js";import{chartCandidates as P,chartResult as V,resolve as y,shortcutCandidates as j,tileCandidates as B,tileResult as I}from"./dashboardlayout.js";import{createSchedule as _}from"./main-dashboard/tileschedule.js";import"../../components/effwerk-button.js";import"../../components/effwerk-readout.js";import"../../components/effwerk-icon-button.js";import{T as d,subscribe as K,unsubscribe as U}from"../../utils/i18n.js";class J extends q{static properties={route:{attribute:!1}};static styles=[T,D`
      /* 宿主占「最宽 1160」那么宽（内容列按它算宽；快捷按钮那一排最宽到这里）；
         卡片自己按内容宽（fit-content），左对齐摆在里面：一格、一张图时卡片就只有那么宽，不拉满一行 */
      :host {
        display: block;
        width: 1160px;
        max-width: 100%;
      }

      /* 一张卡片：外框同列表页的 effwerk-table-card（内边距 14、1px 描边、圆角、白底） */
      .card {
        display: flex;
        flex-direction: column;
        /* 快捷按钮那一排和指标卡片之间 20（不跟着 --effwerk-edge 在窄屏变 10） */
        gap: 20px;
        box-sizing: border-box;
        width: fit-content;
        max-width: 100%;
        padding: 14px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
      }
      /* 窄屏收到 10：同列表卡片 ≤700 时的托盘（effwerk-table-card 的 --effwerk-card-pad，组件库修订 313），手机上内容多留些宽 */
      @media (max-width: 700px) {
        .card {
          padding: 10px;
        }
      }

      .shortcuts {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
      }

      /* 快捷按钮：组件库的描边按钮（带描边的是能点的），38 / 14 / 15 那一档，和卡片头的 pill 一样高 */
      .shortcuts effwerk-button {
        --effwerk-button-height: 38px;
        --effwerk-button-font-size: 14px;
        --effwerk-button-padding-x: 15px;
      }

      /* **图表一张占一行**（用户定：并排时每张只有 370，日期多的柱状图只能横滚、看不全）。
         **向卡片报的宽**固定 750（width，卡片的 fit-content 按它算；= 四格 4 × 180 + 3 × 10，图和满排的格子右边缘对齐），
         **实际宽**铺满卡片（min-width: 100%）：另一排把卡片撑得更宽时图跟着铺满；窄了跟着收窄（max-width: 100%）。
         不让图表自己的内容参与卡片宽度：图表的宽是量出来再画的，参与了就和卡片宽度互相循环 */
      .charts {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 10px;
        box-sizing: border-box;
        width: 750px;
        min-width: 100%;
        max-width: 100%;
      }

      /* 指标卡片每格 180（四格 4 × 180 + 3 × 10 = 750 = 一张图的宽），至少 150（同 effwerk-fieldset 的 item-min）。
         一个数字不需要更宽：另一排把卡片撑宽时**不拉宽格子**，而是按整行能放下的格数排（auto-fill，空着的格留在右边），
         一格配一张图时只占一行的四分之一，不铺满一行（铺满的大格子不是好示范，用户 2026-10-29 定）；
         放得下时每格 = (行宽 - 5 个缝) ÷ 6（1130 一行六格），行宽 ≤ 960 时每格至少 150。
         向卡片报的宽 = 个数和 4 取小的格数（n1 / n2 / n3），只有格子时一行最多 4 格 */
      .tiles {
        --cols: 4;
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, max(150px, (100% - 60px) / 6)), 1fr));
        gap: 10px;
        box-sizing: border-box;
        width: calc(var(--cols) * 180px + (var(--cols) - 1) * 10px);
        min-width: 100%;
        max-width: 100%;
      }

      .tiles.n3 {
        --cols: 3;
      }

      .tiles.n2 {
        --cols: 2;
      }

      .tiles.n1 {
        --cols: 1;
      }

      .none {
        color: var(--effwerk-text-muted);
        font-size: 14px;
      }

      .chart-title {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        white-space: nowrap;
        text-overflow: ellipsis;
        color: var(--effwerk-text);
        font-size: 14px;
      }
    `];#f=null;get#e(){return this.#f}set#e(t){const e=this.#f;this.#f=t,u(this,"#pref",e,t)}#u=new Map;get#s(){return this.#u}set#s(t){const e=this.#u;this.#u=t,u(this,"#values",e,t)}#p=new Map;get#i(){return this.#p}set#i(t){const e=this.#p;this.#p=t,u(this,"#charts",e,t)}#m=[];#r=null;#b=0;#g=new Map;#w=new Map;#S=!1;#k=!1;get#o(){return this.#k}set#o(t){const e=this.#k;this.#k=t,u(this,"#chartFailed",e,t)}#C=!1;#y=0;#x=null;get#t(){return this.#x}set#t(t){const e=this.#x;this.#x=t,u(this,"#panel",e,t)}constructor(){super(),this.route=null}#a=new R;connectedCallback(){super.connectedCallback(),this.#a.start(),K(this);const t=o.dashboard().tiles??[],e=o.dashboard().charts??[];this.#r=_({onFire:i=>{this.#c(t.filter(n=>i.includes(`tile:${n.key}`))),this.#d(e.filter(n=>i.includes(`chart:${n.key}`)))}});const s=[...t.map(i=>[`tile:${i.key}`,i]),...e.map(i=>[`chart:${i.key}`,i])],r=[...new Set(s.flatMap(([,i])=>i.events??[]))];this.#m=[...r.map(i=>w.on(i,()=>{for(const[n,b]of s)(b.events??[]).includes(i)&&this.#r.notify(n)})),w.on("dashboard.changed",()=>{this.#$()}),w.on("sys.reconnected",()=>{this.#$(),this.#c(this.#l()),this.#d(this.#h())})],document.addEventListener("visibilitychange",this.#M),this.#$()}layerChanged(){this.#c(this.#l()),this.#d(this.#h())}disconnectedCallback(){super.disconnectedCallback(),this.#a.stop(),U(this);for(const t of this.#m)t();this.#m=[],this.#r?.cancel(),this.#r=null,document.removeEventListener("visibilitychange",this.#M)}#M=()=>{document.hidden||this.#r?.visible()};willUpdate(t){t.has("route")&&this.#E(this.route?.segments??[])}#v=null;get#n(){return this.#v}set#n(t){const e=this.#v;this.#v=t,u(this,"#panelRoute",e,t)}async#E(t){const e=++this.#y;if(!t.length){this.#t=null,this.#n=null;return}const s=(o.dashboard().menu??[]).find(i=>i.key===t[0]);if(!s){this.#t=null,this.#n=null,G.warn(d("This page does not exist")),c.replace(c.DASHBOARD);return}const r=this.route;if(this.#n=Object.freeze({path:r.path,rest:r.rest.replace(/^\/+[^/]+/,""),segments:t.slice(1),query:r.query}),this.#t?.key!==s.key){try{await F.load(s.entry)}catch(i){e===this.#y&&$.reportError(i);return}e===this.#y&&(this.#t=s)}}#l(){const t=B(o.dashboard().tiles,o.modules());return y(this.#e?.tiles??null,t).map(e=>e.item)}#h(){const t=P(o.dashboard().charts,o.modules());return y(this.#e?.charts??null,t).map(e=>e.item)}async#$(){const t=++this.#b;let e;try{e=await k.get({signal:this.#a.signal})}catch(s){if(s?.name==="AbortError")return;t===this.#b&&$.reportError(s),e=this.#e??{version:0,shortcuts:null,tiles:null}}t===this.#b&&(this.#e=e,this.#c(this.#l().filter(s=>!this.#s.has(s.key))),this.#d(this.#h().filter(s=>!this.#i.has(s.key))),this.#C||(this.#C=!0,this.dispatchEvent(new CustomEvent("main-content-loaded",{bubbles:!0}))))}#c(t){for(const e of t)this.#z(e)}async#z(t){const e=(this.#g.get(t.key)??0)+1;this.#g.set(t.key,e);let s;try{s=I(await k.tile(t,{signal:this.#a.signal})),s||console.warn(`指标卡片 ${t.key} 返回的格式不对（DESIGN §7.12.3）`)}catch(i){if(i?.name==="AbortError")return;s=null}if(this.#g.get(t.key)!==e)return;const r=new Map(this.#s);r.set(t.key,s??"failed"),this.#s=r}#d(t){if(t.length&&!this.#o){this.#S||(this.#S=!0,import("../../components/effwerk-chart.js").catch(e=>{console.warn("effwerk-chart.js failed to load",e),this.#o=!0}));for(const e of t)this.#q(e)}}async#q(t){const e=(this.#w.get(t.key)??0)+1;this.#w.set(t.key,e);let s;try{s=V(await k.chart(t,{signal:this.#a.signal})),s||console.warn(`图表 ${t.key} 返回的格式不对（DESIGN §7.12.3「图表」）`)}catch(i){if(i?.name==="AbortError")return;s=null}if(this.#w.get(t.key)!==e)return;const r=new Map(this.#i);r.set(t.key,s??"failed"),this.#i=r}#D(t){const e=this.#i.get(t.key),s=e&&e!=="failed"?e:null,r=s?.series??[],i=new Map(r.map(a=>[a.key,a])),n=s?.more&&c.canGo(s.more)?s.more:null,b=(a,p)=>{const f=i.get(p);return f.kind==="count"?f.values[a.i]:N(f.values[a.i])},E=(a,p)=>{const f=i.get(p),g=f.values[a.i];return f.kind==="money"?C(L(g)):f.kind==="qty"?S(H(g)):M(g,0)},x=r[0]?.kind,z=a=>x==="money"?C(Math.round(a*100)):x==="qty"?S(Math.round(a*1e3)):M(Math.round(a),0);return l`<effwerk-chart
      variant="card"
      type=${t.type}
      ?horizontal=${t.horizontal===!0}
      scroll-nav=${t.scrollNav==="range"?"range":"side"}
      height="200"
      label=${o.labelOf(t)}
      x-type=${s?.x.type??"text"}
      ?pending=${e===void 0}
      empty-text=${e==="failed"?d("Data is not available right now"):h}
      .rows=${s?s.x.values.map((a,p)=>({i:p,x:a})):[]}
      .x=${a=>a.x}
      .rowColor=${s?.x.colors?a=>s.x.colors[a.i]??void 0:void 0}
      .series=${r.map(a=>({key:a.key,label:a.label,color:a.color}))}
      .value=${b}
      .text=${E}
      .totalText=${z}
    >
      <span slot="head" class="chart-title">${o.labelOf(t)}</span>
      ${n?l`<effwerk-icon-button slot="head" icon="/icons/more_horiz.svg" tone="plain" size="24" label=${d("View")} @click=${()=>c.go(n)}></effwerk-icon-button>`:h}
    </effwerk-chart>`}#A(t){const e=this.#s.get(t.key),s=e===void 0?"":e==="failed"?O:String(e.count),r=e&&e!=="failed"&&e.more&&c.canGo(e.more)?e.more:null,i=e&&e!=="failed"&&e.tone?e.tone:"";return l`<effwerk-readout label=${o.labelOf(t)} .value=${s} tone=${i} empty-text="" ?busy=${e===void 0}>
      ${r?l`<effwerk-icon-button slot="trailing" icon="/icons/more_horiz.svg" tone="plain" size="24" label=${d("View")} @click=${()=>c.go(r)}></effwerk-icon-button>`:h}
    </effwerk-readout>`}render(){const t=this.#e;if(!t)return h;const e=o.dashboard(),s=y(t.shortcuts,j(o.modules(),e.shortcuts)).filter(n=>c.canGo(n.path)),r=this.#l(),i=this.#h();return l`
      <section class="card" aria-label=${d("Dashboard")}>
        ${s.length?l`<nav class="shortcuts" aria-label=${d("Shortcuts")}>${s.map(n=>l`<effwerk-button color="outline" @click=${()=>c.go(n.path)}>${o.labelOf(n.item)}</effwerk-button>`)}</nav>`:h}
        ${r.length?l`<div class="tiles ${Q(r,4)}">${r.map(n=>this.#A(n))}</div>`:h}
        ${i.length&&this.#o?l`<div class="none charts-failed" role="alert">${d("The charts failed to load, please reload and try again")}</div>`:i.length?l`<div class="charts">${i.map(n=>this.#D(n))}</div>`:h}
        ${!s.length&&!r.length&&!i.length?l`<div class="none">${d("Add shortcuts and figures in Personal settings → Set up dashboard")}</div>`:h}
      </section>
      ${this.#t?A`<${v(this.#t.tag)} .route=${this.#n} .base=${c.DASHBOARD+"/"+this.#t.key}></${v(this.#t.tag)}>`:h}
    `}}function Q(m,t=4){return m.length<t?`n${m.length}`:""}customElements.get("main-dashboard")||customElements.define("main-dashboard",J);export{J as MainDashboard};
