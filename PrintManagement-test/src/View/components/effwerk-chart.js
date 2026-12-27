/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as Gt,html as v,svg as x,css as Jt,nothing as q}from"../lit.js";import{tokens as Qt,resetButton as te,statusColor as _t,visuallyHidden as ee}from"./theme.js";import{T as nt,locale as se,region as ie,subscribe as ne,unsubscribe as oe}from"./utils/i18n.js";import{formatIsoDay as re,formatMonth as ae}from"./utils/format.js";import{stateChanged as ot}from"./utils/state.js";import{reducedMotion as Dt}from"./utils/motion.js";import"./effwerk-scroll.js";import"./effwerk-icon.js";const B=8,qt=Object.freeze(["green","red","grey","yellow","blue","orange","purple","pink"]),Ct=["positive","negative","muted"],vt=28,le=16,G=2,Ht=20,he=120,V=34,ce=960,fe=18,ft=420,Ot=40,Mt=12,ut=30,mt=18,Bt=150,Tt=10+Mt+9,rt=100,dt=4,At=30,gt=2,St=gt+Bt+4+ut+rt,de=Tt+2*rt+10,Lt=480,J=24,xt=24,Wt=30,pe=[.45,.7,.55,.85,.4,.65,.5,.75,.6,.35,.8,.5],zt=3;let Nt;function j(L,t){return Nt??=document.createElement("canvas").getContext("2d"),Nt.font=t,Nt.measureText(String(L)).width}function Rt(L,t,e,s,i=!1){Number.isFinite(s)&&s>0&&(t=s),t<=L&&(t=L+1);const n=(t-L)/e,o=10**Math.floor(Math.log10(n)),r=n/o;let a=(r<=1?1:r<=2?2:r<=2.5?2.5:r<=5?5:10)*o;i&&(a=a<1?1:a===2.5*o&&o<10?5*o:a);const l=Math.floor(L/a+1e-9)*a,p=Number.isFinite(s)&&s>0?s:Math.ceil(t/a-1e-9)*a,c=[];for(let k=l;k<p-a*1e-6;k+=a)c.push(Number(k.toPrecision(12)));return c.push(p),c}function Ut(L,t,e,s,i,n){return i=Math.max(0,Math.min(i,e/2,s)),i?n==="up"?`M${L},${t+s}V${t+i}q0,${-i} ${i},${-i}H${L+e-i}q${i},0 ${i},${i}V${t+s}Z`:n==="down"?`M${L},${t}V${t+s-i}q0,${i} ${i},${i}H${L+e-i}q${i},0 ${i},${-i}V${t}Z`:n==="right"?`M${L},${t}H${L+e-i}q${i},0 ${i},${i}V${t+s-i}q0,${i} ${-i},${i}H${L}Z`:`M${L+e},${t}H${L+i}q${-i},0 ${-i},${i}V${t+s-i}q0,${i} ${i},${i}H${L+e}Z`:`M${L},${t}h${e}v${s}h${-e}Z`}const ue=L=>typeof L=="number"&&Number.isFinite(L)?L:0;class me extends Gt{static properties={type:{type:String,reflect:!0},variant:{type:String,reflect:!0},stacked:{type:Boolean,reflect:!0},horizontal:{type:Boolean,reflect:!0},area:{type:Boolean,reflect:!0},max:{type:Number},height:{type:Number},xType:{type:String,attribute:"x-type"},pending:{type:Boolean,reflect:!0},emptyText:{type:String,attribute:"empty-text"},label:{type:String},rows:{attribute:!1},x:{attribute:!1},series:{attribute:!1},value:{attribute:!1},text:{attribute:!1},totalText:{attribute:!1},axis:{attribute:!1},palette:{type:String,reflect:!0},tone:{attribute:!1},rowColor:{attribute:!1},toneLabels:{attribute:!1},scrollNav:{type:String,attribute:"scroll-nav",reflect:!0}};static styles=[Qt,te,Jt`
      :host {
        display: block;
        position: relative;
        min-width: 0;
        color: var(--effwerk-text);
        font-family: var(--effwerk-font);
        font-size: 13px;
        --effwerk-chart-1: light-dark(#0083d0, #43abff);
        --effwerk-chart-2: light-dark(#eb6834, #fe7643);
        --effwerk-chart-3: light-dark(#1baf7a, #0ac289);
        --effwerk-chart-4: light-dark(#eda100, #dd9301);
        --effwerk-chart-5: light-dark(#e87ba4, #ff689e);
        --effwerk-chart-6: light-dark(#008300, #39c434);
        --effwerk-chart-7: light-dark(#6250d6, #9f94fe);
        --effwerk-chart-8: light-dark(#e34948, #ff7171);
        --effwerk-chart-seq-1: light-dark(#87b6ef, #195198);
        --effwerk-chart-seq-2: light-dark(#66a3eb, #2164b6);
        --effwerk-chart-seq-3: light-dark(#468ee6, #2a77d4);
        --effwerk-chart-seq-4: light-dark(#2c7ad8, #428ce6);
        --effwerk-chart-seq-5: light-dark(#2468bd, #66a2eb);
        --effwerk-chart-seq-6: light-dark(#1a57a2, #88b7ef);
        --effwerk-chart-seq-7: light-dark(#124687, #aaccf5);
        --effwerk-chart-seq-8: light-dark(#0d366b, #cbe0fa);
        --effwerk-chart-positive: var(--effwerk-chart-1);
        --effwerk-chart-negative: var(--effwerk-chart-8);
        --effwerk-chart-muted: light-dark(#c6c6c6, #4a4a4a);
        --effwerk-chart-grid: light-dark(#ececec, #2a2a2a);
        --effwerk-chart-axis: light-dark(#cfcfcf, #474747);
      }
      :host([variant='card']) {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        padding: 14px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-surface);
      }
      .head {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        margin-bottom: 15px;
      }
      .head[hidden] {
        display: none;
      }
      .legend {
        display: flex;
        flex-wrap: wrap;
        gap: 4px 16px;
        margin-bottom: 10px;
      }
      .legend button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        border-radius: 2px;
        line-height: 20px;
        color: var(--effwerk-text);
      }
      .legend .tone {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        line-height: 20px;
      }
      .legend button[aria-pressed='false'] {
        color: var(--effwerk-text-placeholder);
      }
      .legend button[aria-pressed='false'] .swatch {
        background: var(--effwerk-fill-selected) !important;
      }
      .swatch {
        flex: none;
        width: 8px;
        height: 8px;
        border-radius: 2px;
      }
      .plot {
        position: relative;
        border-radius: 2px;
        outline: none;
      }
      /* 卡片被拉高时图区填满；画出来的图叠在图区里，不参与高度（见文件头「卡片被拉高时」） */
      :host([variant='card']) .plot {
        flex: 1 0 auto;
      }
      :host([variant='card']) .plot > svg,
      :host([variant='card']) .plot > .scrolling {
        position: absolute;
        top: 0;
        left: 0;
      }
      :host([variant='card']) .plot > .scrolling {
        right: 0;
        bottom: 0;
      }
      .plot:focus-visible {
        outline: 2px solid var(--effwerk-border-focus);
        outline-offset: 2px;
      }
      svg {
        display: block;
        overflow: visible;
      }
      /* 横滚两头的小箭头画在图区左右各留的一道空里、竖着对准绘图区的中间（见 #nudgeButton） */
      .scrolling {
        position: relative;
        display: flex;
        height: 100%;
      }
      .scrolling .axis {
        flex: none;
      }
      /* 滚动区按内容宽、不伸缩，剩下的宽由右边那道空（.gutter:last-of-type）吃掉 */
      .scrolling effwerk-scroll {
        flex: none;
        min-width: 0;
      }
      .scrolling .gutter {
        flex: none;
        width: 24px;
      }
      .scrolling .gutter:last-of-type {
        flex: 1 0 24px;
      }
      .scrolling .nudge {
        position: absolute;
        width: 24px;
        height: 24px;
        display: none;
        align-items: center;
        justify-content: center;
        cursor: pointer;
      }
      .scrolling:has(effwerk-scroll[data-more-left]) .nudge-left,
      .scrolling:has(effwerk-scroll[data-more-right]) .nudge-right {
        display: flex;
      }
      /* scroll-nav="range"：图下面一行 ← 范围 →，居中；箭头在行里、不绝对定位，一直画，到头的压灰 */
      .scrolling.range {
        flex-wrap: wrap;
        align-content: flex-start;
      }
      .scrolling .nav-row {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        color: var(--effwerk-text-muted);
        white-space: nowrap;
      }
      .scrolling .nav-row .nudge {
        position: static;
        display: flex;
      }
      .scrolling .nav-row .nudge.off {
        cursor: default;
      }
      .scrolling .nav-row .nudge.off span {
        background: var(--effwerk-fill-selected);
        color: var(--effwerk-text-placeholder);
        box-shadow: none;
      }
      .scrolling .nudge span {
        width: 18px;
        height: 18px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background: var(--effwerk-text);
        color: var(--effwerk-text-inverse);
        box-shadow: var(--effwerk-shadow-knob);
        transition: box-shadow calc(0.12s * var(--effwerk-motion, 1)) ease;
      }
      @media (hover: hover) and (pointer: fine) {
        .scrolling .nudge:hover span {
          box-shadow: var(--effwerk-shadow);
        }
      }
      text {
        font-family: var(--effwerk-font);
        font-size: 12px;
        fill: var(--effwerk-text-muted);
        font-variant-numeric: tabular-nums;
      }
      text.name,
      tspan.name {
        fill: var(--effwerk-text);
      }
      text.total {
        font-size: 22px;
        fill: var(--effwerk-text);
      }
      .grid {
        stroke: var(--effwerk-chart-grid);
        stroke-width: 1;
      }
      .base,
      .cross {
        stroke: var(--effwerk-chart-axis);
        stroke-width: 1;
      }
      .band {
        fill: transparent;
      }
      .band.on {
        fill: var(--effwerk-fill);
      }
      .mark {
        transition:
          opacity calc(0.12s * var(--effwerk-motion, 1)),
          transform calc(0.12s * var(--effwerk-motion, 1));
      }
      .leader {
        fill: none;
        stroke-width: 1;
      }
      .dim .mark:not(.on) {
        opacity: 0.35;
      }
      .dot {
        stroke: var(--effwerk-surface);
        stroke-width: 2;
      }
      .message {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: var(--effwerk-text-muted);
        font-size: 14px;
      }
      .tip {
        position: absolute;
        z-index: 1;
        top: 0;
        left: 0;
        padding: 8px 10px;
        border-radius: var(--effwerk-radius);
        background: var(--effwerk-text);
        color: var(--effwerk-text-inverse);
        font-size: 12px;
        line-height: 18px;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: var(--effwerk-shadow);
        font-variant-numeric: tabular-nums;
      }
      .tip .title {
        font-weight: 600;
      }
      .tip .line {
        display: flex;
        align-items: center;
        gap: 6px;
      }
      .tip .line b {
        margin-left: auto;
        padding-left: 16px;
        font-weight: 400;
      }
      .tip .sum {
        opacity: 0.75;
      }
      .sr {
        ${ee}
      }
      /* 骨架（pending）：200ms 之内取回来就不画，免得一闪；只动 opacity，合成器里做 */
      .skel-wrap {
        position: absolute;
        inset: 0;
        animation: skel-in calc(0.15s * var(--effwerk-motion, 1)) 0.2s both;
      }
      .skel-bar {
        fill: var(--effwerk-fill-selected);
      }
      .skel-ring {
        fill: none;
        stroke: var(--effwerk-fill-selected);
      }
      .skel-bar,
      .skel-ring {
        animation: skel-pulse calc(1.4s * var(--effwerk-motion, 1)) 0.35s ease-in-out infinite;
      }
      @keyframes skel-in {
        from {
          opacity: 0;
        }
      }
      @keyframes skel-pulse {
        50% {
          opacity: 0.5;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .mark {
          transition: none;
        }
        .skel-bar,
        .skel-ring {
          animation: none;
        }
      }
    `];constructor(){super(),this.type="bar",this.variant="",this.stacked=!1,this.horizontal=!1,this.area=!1,this.max=void 0,this.height=void 0,this.xType="text",this.pending=!1,this.emptyText="",this.label="",this.rows=[],this.x=t=>t?.label??"",this.series=[],this.value=(t,e)=>t?.[e],this.text=void 0,this.totalText=void 0,this.axis=void 0,this.palette="",this.tone=void 0,this.rowColor=void 0,this.toneLabels=void 0,this.scrollNav="side"}#b=0;get#x(){return this.#b}set#x(t){const e=this.#b;this.#b=t,ot(this,"#width",e,t)}#v=-1;get#t(){return this.#v}set#t(t){const e=this.#v;this.#v=t,ot(this,"#active",e,t)}#M=new Set;get#i(){return this.#M}set#i(t){const e=this.#M;this.#M=t,ot(this,"#hidden",e,t)}#T=!1;get#A(){return this.#T}set#A(t){const e=this.#T;this.#T=t,ot(this,"#hasHead",e,t)}#h;#S="";#D=null;#$=!1;#e=null;#y=-1;#q="";#d=0;#p=0;#c=null;#L=0;get#k(){return this.#L}set#k(t){const e=this.#L;this.#L=t,ot(this,"#fill",e,t)}connectedCallback(){super.connectedCallback(),ne(this),this.#h??=new ResizeObserver(t=>{for(const e of t)if(e.target===this){const s=Math.floor(e.contentRect.width);cancelAnimationFrame(this.#d),this.#d=requestAnimationFrame(()=>{this.#d=0,this.#x=s})}else{const s=Math.floor(e.contentRect.height);cancelAnimationFrame(this.#p),this.#p=requestAnimationFrame(()=>{this.#p=0,this.#k=s})}}),this.#h.observe(this),this.#c&&this.#h.observe(this.#c)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.#E),oe(this),this.#h?.disconnect(),cancelAnimationFrame(this.#d),cancelAnimationFrame(this.#p),this.#d=0,this.#p=0}#o(){return ie()??se()}#w(){return"12px "+getComputedStyle(this).getPropertyValue("--effwerk-font")}#N(){const t=(Array.isArray(this.series)?this.series:[]).slice(0,B),e=t.filter(s=>!this.#i.has(s.key));return e.length?e:t.slice(0,1)}#u(t){if(this.palette==="sequential"){const e=Math.min(B,this.type==="donut"?(this.rows||[]).length:(this.series||[]).length);return"var(--effwerk-chart-seq-"+((e>1?Math.round(t*(B-1)/(e-1)):Math.floor(B/2))+1)+")"}return"var(--effwerk-chart-"+(t+1)+")"}#r(t){return qt.includes(t?.color)&&this.palette!=="sequential"?_t(t.color):this.#u((this.series||[]).indexOf(t))}#a(t,e,s){const i=typeof this.tone=="function"?this.tone(t,e):void 0;if(Ct.includes(i))return"var(--effwerk-chart-"+i+")";if(typeof this.rowColor=="function"&&this.palette!=="sequential"&&(this.type==="donut"||this.type!=="line"&&(this.series||[]).length===1)){const n=this.rowColor(t);if(qt.includes(n))return _t(n)}return s}#C(t,e){return t.every(s=>e.every(i=>Number.isInteger(this.#s(s,i.key))))}#s(t,e){return ue(this.value?.(t,e))}#F(t){return typeof this.totalText=="function"?String(this.totalText(t)??""):new Intl.NumberFormat(this.#o(),{maximumFractionDigits:2}).format(t)}#m(t,e){return typeof this.text=="function"?String(this.text(t,e)??""):new Intl.NumberFormat(this.#o()).format(this.#s(t,e))}#n(t,e){const s=this.x?.(t);return this.xType==="date"&&/^\d{4}-\d{2}-\d{2}$/.test(s??"")?e?re(s):new Intl.DateTimeFormat(this.#o(),{month:"numeric",day:"numeric",timeZone:"UTC"}).format(new Date(s+"T00:00:00Z")):this.xType==="month"&&/^\d{4}-\d{2}$/.test(s??"")?e?ae(Number(s.slice(0,4)),Number(s.slice(5))):new Intl.DateTimeFormat(this.#o(),{month:"short",timeZone:"UTC"}).format(new Date(s+"-01T00:00:00Z")):String(s??"")}#H(t){return typeof this.axis=="function"?String(this.axis(t)):new Intl.NumberFormat(this.#o(),{notation:"compact",maximumFractionDigits:1}).format(t)}#Y(){const t=(this.series||[]).length,e=(this.rows||[]).length,s=this.type==="donut"?"rows:"+e:"series:"+t;(this.type==="donut"?e:t)>B&&this.#q!==s&&(this.#q=s,console.warn("effwerk-chart: 最多 "+B+" 个"+(this.type==="donut"?"扇区":"系列")+"，多出来的不画；把小项并成「其他」或者换成表"))}willUpdate(t){if(t.has("series")&&this.#i.size){const e=new Set((this.series||[]).map(i=>i.key)),s=[...this.#i].filter(i=>e.has(i));s.length!==this.#i.size&&(this.#i=new Set(s))}t.has("rows")&&this.#t>=(this.rows||[]).length&&(this.#t=-1),(t.has("series")||t.has("rows")||t.has("type"))&&this.#Y()}updated(){this.#K(),this.#P(),this.#X(),this.#G()}#K(){const t=this.variant==="card"?this.renderRoot.querySelector(".plot"):null;t!==this.#c&&(this.#c&&this.#h?.unobserve(this.#c),this.#c=t,t?this.#h?.observe(t):this.#k=0)}#f(){return this.#e?.scroll?this.renderRoot.querySelector("effwerk-scroll"):null}#O(){return this.#f()?.viewport?.scrollLeft??0}async#G(){const t=this.#f();if(!t){this.#S="";return}const e=this.#e.n+":"+this.#e.band+":"+this.#x;if(this.#S===e&&this.#D===this.rows)return;this.#S=e,this.#D=this.rows,await t.updateComplete;const s=t.viewport;this.#l=null,s&&(s.scrollLeft=this.xType==="date"||this.xType==="month"?s.scrollWidth:0),this.#P()}#E=0;#l=null;#I={first:0,left:!1,right:!1};get#g(){return this.#I}set#g(t){const e=this.#I;e.first===t.first&&e.left===t.left&&e.right===t.right||(this.#I=t,ot(this,"#view",e,t))}#P(){if(this.scrollNav!=="range")return;const t=this.#f()?.viewport,e=this.#e;if(!t||!e)return;const s=t.scrollWidth-t.clientWidth-t.scrollLeft;this.#g={first:Math.round(t.scrollLeft/e.band),left:t.scrollLeft>1,right:s>1}}#J(){const t=this.#f()?.viewport,e=this.#e;if(!t||!e)return;const s=this.#l;this.#l=null;const i=s??Math.round(t.scrollLeft/e.band)*e.band;Math.abs(i-t.scrollLeft)>.5&&t.scrollTo({left:i,behavior:Dt()?"auto":"smooth"})}#B(t){const e=this.#f()?.viewport,s=this.#e;if(!e||!s)return;const i=e.scrollWidth-e.clientWidth,n=Math.max(0,Math.min(i,(Math.round((this.#l??e.scrollLeft)/s.band)+t*Math.max(1,s.per-1))*s.band));this.#l=n,e.scrollTo({left:n,behavior:Dt()?"auto":"smooth"})}#Q(t){const e=this.#f()?.viewport;if(!e)return;this.#l=null;const s=this.#e.band*t,i=s+this.#e.band;s<e.scrollLeft?e.scrollLeft=s:i>e.scrollLeft+e.clientWidth&&(e.scrollLeft=i-e.clientWidth)}#_={handleEvent:()=>{this.#l=null},passive:!0};#tt(){this.#P(),clearTimeout(this.#E),this.#E=setTimeout(()=>this.#J(),140),!(this.#t<0)&&(this.#$?this.#t=-1:this.#X())}#et(t,e){if(this.type==="donut"){const s=this.#R(Array.isArray(this.rows)?this.rows:[],(this.series||[])[0],t);if(s)return s.h;if(this.pending&&t>=St*2)return de;if(t<ft)return Math.min(180,t-20)+16+Math.min(e,B)*24;const i=(Array.isArray(this.rows)?this.rows:[]).slice(0,B),n=this.#N()[0],o=n?Math.ceil(i.length/this.#Z(i,n,t)):i.length;return Math.max(220,(o-1)*Ot+36)}return this.type!=="line"&&this.horizontal&&e?e*V+J:Number.isFinite(this.height)&&this.height>0?this.height:Math.round(Math.min(360,Math.max(200,t*.3)))}render(){const t=Array.isArray(this.rows)?this.rows:[],e=this.#x,s=this.#N(),i=(Array.isArray(this.series)?this.series:[]).slice(0,B),n=!this.pending&&t.length>0&&i.length>0,o=this.#et(e||600,n?t.length:0),r=this.variant==="card",l=r&&!(n&&this.horizontal&&this.type!=="line")?Math.max(o,this.#k):o,p=this.label||this.getAttribute("aria-label")||q;this.#e=null;let c=q;return e>=120&&n&&(this.type==="donut"?c=this.#ct(t,i[0],e,l):this.horizontal&&this.type!=="line"?c=this.#ht(t,s,e,o):c=this.#at(t,s,e,l)),v`
      <div class="head" ?hidden=${!(this.variant==="card"&&this.#A)}><slot name="head" @slotchange=${this.#st}></slot></div>
      ${n?this.#it(t,i):q}
      <div
        class="plot"
        role="group"
        tabindex=${n?"0":"-1"}
        aria-label=${p}
        style=${(r?"min-height: ":"height: ")+o+"px"}
        @keydown=${this.#xt}
        @blur=${this.#$t}
        @pointermove=${this.#ut}
        @pointerleave=${this.#mt}
        @click=${this.#gt}
      >
        ${n?c:this.#ot(e,l,o)}
        ${n&&this.#t>=0?this.#dt(t,s):q}
      </div>
      ${n?this.#pt(t,i):q}
    `}#st(t){this.#A=t.target.assignedElements().length>0}#it(t,e){if(this.type==="donut")return q;const s=new Set;if(typeof this.tone=="function"&&this.type!=="line"&&this.toneLabels)for(const n of t)for(const o of e)s.add(this.tone(n,o.key));const i=Ct.filter(n=>s.has(n)&&this.toneLabels[n]);return e.length<2&&!i.length?q:v`<div class="legend">
      ${(e.length>1?e:[]).map((n,o)=>v`<button type="button" aria-pressed=${this.#i.has(n.key)?"false":"true"} @click=${()=>this.#nt(n.key)}>
          <span class="swatch" style=${"background: "+this.#r(n)}></span>${n.label}
        </button>`)}
      ${i.map(n=>v`<span class="tone"><span class="swatch" style=${"background: var(--effwerk-chart-"+n+")"}></span>${this.toneLabels[n]}</span>`)}
    </div>`}#nt(t){const e=new Set(this.#i);if(e.has(t))e.delete(t);else{if((this.series||[]).slice(0,B).filter(i=>!e.has(i.key)).length<=1)return;e.add(t)}this.#i=e}#ot(t,e,s=e){if(this.pending)return this.#rt(t||0,e,s);const i=t||0,n=[.25,.5,.75].map(r=>x`<line class="grid" x1="0" x2=${i} y1=${Math.round(e*r)+.5} y2=${Math.round(e*r)+.5}></line>`),o=this.emptyText||nt("No data yet");return v`${i?v`<svg width=${i} height=${e} aria-hidden="true">${n}${x`<line class="base" x1="0" x2=${i} y1=${e-J+.5} y2=${e-J+.5}></line>`}</svg>`:q}
      <div class="message" role="status">${o}</div>`}#rt(t,e,s=e){let i=q;if(t&&this.type==="donut")if(t>=St*2)i=x`<circle class="skel-ring" cx=${St} cy=${Tt+rt} r=${rt-11} stroke-width="28"></circle>`;else{const n=Math.max(0,Math.min(s,t)/2-20),o=t>=ft?n+14+gt+dt:t/2;i=x`<circle class="skel-ring" cx=${o} cy=${Math.min(s,e)/2} r=${n} stroke-width="28"></circle>`}else if(t){const n=t<Lt?6:12,o=e-8-J,r=(t-30)/n,a=e-J+.5;i=x`<line class="base" x1="0" x2=${t} y1=${a} y2=${a}></line>${pe.slice(0,n).map((l,p)=>{const c=Math.round(o*l);return x`<rect class="skel-bar" x=${30+r*p+(r-vt)/2} y=${e-J-c} width=${vt} height=${c} rx="3"></rect>`})}`}return v`<div class="skel-wrap" role="status" aria-label=${nt("Loading…")}>
      ${t?v`<svg width=${t} height=${e} aria-hidden="true">${i}</svg>`:q}
    </div>`}#at(t,e,s,i){const n=this.type!=="line",o=n&&this.stacked&&e.length>1,r=this.#w();let a=0,l=0;for(const u of t)if(o){let g=0,I=0;for(const Z of e){const O=this.#s(u,Z.key);O>=0?g+=O:I+=O}l=Math.max(l,g),a=Math.min(a,I)}else for(const g of e){const I=this.#s(u,g.key);l=Math.max(l,I),a=Math.min(a,I)}const p=Rt(a,l,s<Lt?3:4,this.max,this.#C(t,e)),c=p[p.length-1],k=p[0],N=p.map(u=>this.#H(u));let m=Math.ceil(Math.max(...N.map(u=>j(u,r))))+10;const y=8,w=t.length,M=o?1:e.length,d=M===1?vt:le*M+G*(M-1),h=n&&(d+Ht)*w>s-m,T=h&&this.scrollNav==="range",A=T?Wt:0,$=T?0:xt,E=i-y-J-A,P=h?Math.max(1,Math.floor((s-m-2*$)/(d+Ht))):w,f=h?Math.floor((s-m-2*$)/P):(s-m)/w,b=h?P*f:0,z=m+f*w,C=u=>y+E-(u-k)/(c-k)*E,S=C(Math.max(k,Math.min(0,c))),D=t.map(u=>this.#n(u,!1)),F=Math.max(...D.map(u=>j(u,r))),W=Math.max(1,Math.ceil((F+12)/f)),_=u=>m+f*u+f/2,R=this.#t,pt=p.map((u,g)=>{const I=Math.round(C(u))+.5;return x`<line class="grid" x1=${m} x2=${z} y1=${I} y2=${I}></line><text x=${m-8} y=${C(u)+4} text-anchor="end">${N[g]}</text>`}),H=D.map((u,g)=>g%W===0?x`<text x=${_(g)} y=${i-A-6} text-anchor="middle">${u}</text>`:q),Q=Math.min(f,he),tt=n?t.map((u,g)=>x`<rect class=${"band"+(g===R?" on":"")} x=${_(g)-Q/2} y=${y} width=${Q} height=${E}></rect>`):q;let U=[];if(n){const u=o?d:(d-G*(e.length-1))/e.length;t.forEach((g,I)=>{const Z=m+f*I+(f-d)/2;let O=0,st=0;const Ft=e.map(X=>this.#s(g,X.key));Ft.forEach((X,yt)=>{if(!X)return;const kt=e[yt],Zt=this.#a(g,kt.key,this.#r(kt)),Xt=o?Z:Z+yt*(u+G);let ct,it,wt;if(o){const It=X>=0?O:st;ct=It,it=It+X,X>=0?O=it:st=it,wt=Ft.slice(yt+1).every(Pt=>X>=0?Pt<=0:Pt>=0)}else ct=0,it=X,wt=!0;const bt=C(Math.max(ct,it)),Vt=C(Math.min(ct,it)),Et=o&&ct!==0?G:0,jt=Math.max(1,Vt-bt-Et),Yt=X>=0?bt:bt+Et,Kt=Ut(Xt,Yt,u,jt,wt?zt:0,X>=0?"up":"down");U.push(x`<path class=${"mark"+(I===R?" on":"")} data-key=${String(kt.key)} d=${Kt} fill=${Zt}></path>`)})})}else if(e.forEach(u=>{const g=this.#r(u),I=t.map((O,st)=>[_(st),C(this.#s(O,u.key))]),Z=I.map((O,st)=>(st?"L":"M")+O[0].toFixed(1)+","+O[1].toFixed(1)).join("");if(this.area&&e.length===1){const O=Z+"L"+I[I.length-1][0].toFixed(1)+","+S+"L"+I[0][0].toFixed(1)+","+S+"Z";U.push(x`<path d=${O} fill=${g} fill-opacity="0.12"></path>`)}U.push(x`<path d=${Z} fill="none" stroke=${g} stroke-width="2" stroke-linejoin="round" stroke-linecap="round"></path>`),t.length===1&&U.push(x`<circle class="dot" cx=${I[0][0]} cy=${I[0][1]} r="4.5" fill=${g}></circle>`)}),R>=0){const u=Math.round(_(R))+.5;U.push(x`<line class="cross" x1=${u} x2=${u} y1=${y} y2=${y+E}></line>`);for(const g of e){const I=this.#r(g);U.push(x`<circle class="dot" cx=${_(R)} cy=${C(this.#s(t[R],g.key))} r="4.5" fill=${I}></circle>`)}}const Y=h?m+$:m;this.#e={kind:"columns",left:m,x0:Y,band:f,per:P,viewW:b,n:w,scroll:h,top:y,height:E,tipX:u=>_(u)+(Y-m),tipSide:n?Q/2:f/2};const K=Math.round(S)+.5,at=x`<line class="base" x1=${m} x2=${z} y1=${K} y2=${K}></line>`,lt=n&&R>=0?"dim":"";if(!h)return v`<svg width=${s} height=${i} aria-hidden="true" class=${lt}>${tt}${pt}${H}${U}${at}</svg>`;const ht=p.map((u,g)=>x`<text x=${m-8} y=${C(u)+4} text-anchor="end">${N[g]}</text>`),$t=p.map(u=>{const g=Math.round(C(u))+.5;return x`<line class="grid" x1=${m} x2=${z} y1=${g} y2=${g}></line>`}),et=i-A;return v`<div class=${"scrolling"+(T?" range":"")}>
      <svg class="axis" width=${m} height=${et} aria-hidden="true">${ht}</svg>
      ${T?q:v`<div class="gutter"></div>`}
      <effwerk-scroll axis="x" bars="none" no-focus no-nudge style=${"width: "+b+"px; height: "+et+"px"} @effwerk-scroll=${this.#tt} @pointerdown=${this.#_} @wheel=${this.#_} @touchstart=${this.#_}>
        <svg width=${z-m} height=${et} viewBox=${m+" 0 "+(z-m)+" "+et} aria-hidden="true" class=${lt}>${tt}${$t}${H}${U}${at}</svg>
      </effwerk-scroll>
      ${T?this.#lt(t):v`<div class="gutter"></div>
            ${this.#W(-1,m,y+E/2-xt/2)}${this.#W(1,m+xt+b,y+E/2-xt/2)}`}
    </div>`}#lt(t){const e=this.#e,s=Math.min(t.length-1,Math.max(0,this.#g.first)),i=Math.min(t.length-1,s+(e?.per??1)-1),n=t.length?this.#n(t[s],!0)+" - "+this.#n(t[i],!0):"",o=r=>{const a=r<0?this.#g.left:this.#g.right;return v`<div
        class=${"nudge "+(r<0?"nudge-left":"nudge-right")+(a?"":" off")}
        aria-hidden="true"
        @pointerdown=${l=>l.preventDefault()}
        @pointermove=${l=>l.stopPropagation()}
        @click=${l=>{l.stopPropagation(),a&&this.#B(r)}}
      >
        <span><effwerk-icon name=${r<0?"arrow_back":"arrow_forward"} size="12"></effwerk-icon></span>
      </div>`};return v`<div class="nav-row" style=${"height: "+Wt+"px"} @pointermove=${r=>r.stopPropagation()} @click=${r=>r.stopPropagation()}>
      ${o(-1)}<span class="range-text">${n}</span>${o(1)}
    </div>`}#W(t,e,s){const i=t<0?"arrow_back":"arrow_forward";return v`<div
      class=${"nudge "+(t<0?"nudge-left":"nudge-right")}
      style=${"left: "+e+"px; top: "+Math.round(s)+"px"}
      aria-hidden="true"
      @pointerdown=${n=>n.preventDefault()}
      @pointermove=${n=>n.stopPropagation()}
      @click=${n=>{n.stopPropagation(),this.#B(t)}}
    >
      <span><effwerk-icon name=${i} size="12"></effwerk-icon></span>
    </div>`}#ht(t,e,s,i){const n=Math.min(s,ce),o=this.#w();let r=0,a=0;for(const S of t){let D=0,F=0;for(const W of e){const _=this.#s(S,W.key);this.stacked||e.length===1?_>=0?D+=_:F+=_:(D=Math.max(D,_),F=Math.min(F,_))}a=Math.max(a,D),r=Math.min(r,F)}const l=Rt(r,a,n<Lt?3:4,this.max,this.#C(t,e)),p=l[l.length-1],c=l[0],k=t.map(S=>this.#n(S,!1)),N=Math.min(n*.32,Math.max(...k.map(S=>j(S,o)))+4),m=N+10,y=l.map(S=>this.#H(S)),w=n-Math.ceil(j(y[y.length-1],o)/2)-2,M=i-J,d=S=>m+(S-c)/(p-c)*(w-m),h=d(Math.max(c,Math.min(0,p))),T=this.#t,A=this.stacked||e.length===1,$=Math.min(fe,V*.6),E=l.map((S,D)=>{const F=Math.round(d(S))+.5;return x`<line class="grid" x1=${F} x2=${F} y1="0" y2=${M}></line><text x=${d(S)} y=${i-6} text-anchor="middle">${y[D]}</text>`}),P=[],f=[],b=[];t.forEach((S,D)=>{b.push(x`<rect class=${"band"+(D===T?" on":"")} x="0" y=${V*D} width=${s} height=${V}></rect>`);let F=k[D];if(j(F,o)>N){for(;F.length>1&&j(F+"…",o)>N;)F=F.slice(0,-1);F+="…"}f.push(x`<text class="name" x=${N} y=${V*D+V/2+4} text-anchor="end">${F}</text>`);const W=e.map(H=>this.#s(S,H.key));let _=0,R=0;const pt=A?$:($-G*(e.length-1))/e.length;W.forEach((H,Q)=>{if(!H)return;const tt=e[Q],U=this.#a(S,tt.key,this.#r(tt));let Y=0,K=H,at=!0;A&&(Y=H>=0?_:R,K=Y+H,H>=0?_=K:R=K,at=W.slice(Q+1).every(Z=>H>=0?Z<=0:Z>=0));const lt=A&&Y!==0?G:0,ht=d(Math.min(Y,K)),$t=d(Math.max(Y,K)),et=Math.max(1,$t-ht-lt),u=H>=0?ht+lt:ht,g=V*D+(V-$)/2+(A?0:Q*(pt+G)),I=Ut(u,g,et,pt,at?zt:0,H>=0?"right":"left");P.push(x`<path class=${"mark"+(D===T?" on":"")} data-key=${String(tt.key)} d=${I} fill=${U}></path>`)})}),this.#e={kind:"rows",top:0,band:V,n:t.length,left:m,tipY:S=>V*(S+1)};const z=Math.round(h)+.5,C=x`<line class="base" x1=${z} x2=${z} y1="0" y2=${M}></line>`;return v`<svg width=${s} height=${i} aria-hidden="true" class=${T>=0?"dim":""}>${b}${E}${f}${P}${C}</svg>`}#ct(t,e,s,i){const n=this.#R(t,e,s);if(n)return this.#ft(n,e,s,i);const o=t.slice(0,B),r=o.map(f=>Math.max(0,this.#s(f,e.key))),a=r.reduce((f,b)=>f+b,0),l=s>=ft,p=l?rt:Math.min(90,(s-20)/2),c=p-22,k=this.#Z(o,e,s),N=Math.ceil(o.length/k),m=this.#U(o,e),y=l?p+gt+dt:s/2,w=l?p+10:p+4,M=15,d=this.#t<o.length?this.#t:-1,h=new Intl.NumberFormat(this.#o(),{style:"percent"}),{arcs:T,spans:A}=this.#z(o,r,a,e,y,w,p,c,d),$=[],E=o.map((f,b)=>{const z=a?h.format(r[b]/a):"",C=this.#n(f,!1),S=this.#m(f,e.key)+(z?" · "+z:""),D="mark"+(b===d?" on":"");if(l){const W=M+b%N*Ot,_=y+p+At+Math.floor(b/N)*(m+At);return $.push({i:b,x0:_-4,x1:_+m+4,y0:W-14,y1:W+21}),x`<g class=${D}><rect x=${_} y=${W-9} width="8" height="8" rx="2" fill=${this.#a(f,e.key,this.#u(b))}></rect><text class="name" x=${_+16} y=${W}>${C}</text><text x=${_+16} y=${W+15}>${S}</text></g>`}const F=2*p+28+b*24;return $.push({i:b,x0:0,x1:s,y0:F-14,y1:F+8}),x`<g class=${D}><rect x="10" y=${F-9} width="8" height="8" rx="2" fill=${this.#a(f,e.key,this.#u(b))}></rect><text class="name" x="26" y=${F}>${C}</text><text x=${s-10} y=${F} text-anchor="end">${S}</text></g>`});this.#e={kind:"donut",cx:y,cy:w,R:p,r0:c,spans:A,hits:$};const P=x`<text class="total" x=${y} y=${w+4} text-anchor="middle">${this.#F(a)}</text><text x=${y} y=${w+24} text-anchor="middle">${nt("Total")}</text>`;return v`<svg width=${s} height=${i} aria-hidden="true" class=${d>=0?"dim":""}>${T}${P}${E}</svg>`}#z(t,e,s,i,n,o,r,a,l){const p=[],c=[];let k=-Math.PI/2;const N=s?G/r:0;return e.forEach((m,y)=>{const w=s?m/s*Math.PI*2:0;if(c.push([k,k+w]),w>0){const M=k+(w>N*2?N/2:0),d=k+w-(w>N*2?N/2:0),h=(P,f)=>(n+f*Math.cos(P)).toFixed(2)+","+(o+f*Math.sin(P)).toFixed(2),T=d-M>Math.PI?1:0,A=d-M>=Math.PI*2-1e-6?"M"+h(M,r)+"A"+r+","+r+" 0 1 1 "+h(M+Math.PI,r)+"A"+r+","+r+" 0 1 1 "+h(M,r)+"M"+h(M,a)+"A"+a+","+a+" 0 1 0 "+h(M+Math.PI,a)+"A"+a+","+a+" 0 1 0 "+h(M,a)+"Z":"M"+h(M,r)+"A"+r+","+r+" 0 "+T+" 1 "+h(d,r)+"L"+h(d,a)+"A"+a+","+a+" 0 "+T+" 0 "+h(M,a)+"Z",$=k+w/2,E=y===l&&w<Math.PI*2-1e-6?"translate("+(dt*Math.cos($)).toFixed(2)+" "+(dt*Math.sin($)).toFixed(2)+")":q;p.push(x`<path class=${"mark"+(y===l?" on":"")} transform=${E} d=${A} fill=${this.#a(t[y],i.key,this.#u(y))} fill-rule="evenodd"></path>`)}k+=w}),{arcs:p,spans:c}}#R(t,e,s){if(!e||s<ft)return null;const i=t.slice(0,B),n=i.map(d=>Math.max(0,this.#s(d,e.key))),o=n.reduce((d,h)=>d+h,0);if(!o)return null;const r=new Intl.NumberFormat(this.#o(),{style:"percent"}),a=this.#w(),l=rt;let p=-Math.PI/2;const c=[];i.forEach((d,h)=>{const T=n[h]/o*Math.PI*2,A=p+T/2;if(p+=T,T<=0)return;const $=this.#n(d,!1),E=this.#m(d,e.key)+" · "+r.format(n[h]/o);c.push({i:h,row:d,mid:A,name:$,value:E,w:Math.ceil(j($,a)+6+j(E,a)),right:Math.cos(A)>=-1e-9,want:(l+Mt)*Math.sin(A)})});const k=Math.max(0,...c.filter(d=>!d.right).map(d=>d.w)),N=Math.max(0,...c.filter(d=>d.right).map(d=>d.w)),m=gt+Math.max(k,Bt)+4+ut+l;if(m+l+ut+4+N+4>s)return null;for(const d of[!0,!1]){const h=c.filter(f=>f.right===d),T=h.filter(f=>f.want<0).sort((f,b)=>b.want-f.want),A=h.filter(f=>f.want>=0).sort((f,b)=>f.want-b.want);let $=1/0;for(const f of T)$=f.y=Math.min(f.want,$-mt);$=-1/0;for(const f of A)$=f.y=Math.max(f.want,$+mt);const E=T.length?T[0].y:-1/0,P=A.length?A[0].y:1/0;if(P-E<mt)for(const f of A)f.y+=mt-(P-E)}const y=Math.min(-l-Tt+10,...c.map(d=>d.y-9)),w=Math.max(l,...c.map(d=>d.y+9)),M=10-y;return{R:l,r0:l-22,cx:m,cy:M,h:Math.ceil(M+w+10),items:c,list:i,values:n,total:o}}#ft(t,e,s,i){const{R:n,r0:o,cx:r,cy:a,items:l,list:p,values:c,total:k}=t,N=l.some(h=>h.i===this.#t)?this.#t:-1,{arcs:m,spans:y}=this.#z(p,c,k,e,r,a,n,o,N),w=[],M=l.map(h=>{const T=this.#a(h.row,e.key,this.#u(h.i)),A=h.right?1:-1,$=a+h.y,E=b=>(r+b*Math.cos(h.mid)).toFixed(1)+","+(a+b*Math.sin(h.mid)).toFixed(1),P=r+A*(n+ut),f=n+2+(h.i===N&&l.length>1?dt:0);return w.push({i:h.i,x0:h.right?P:P-4-h.w,x1:h.right?P+4+h.w:P,y0:$-10,y1:$+8}),x`<g class=${"mark"+(h.i===N?" on":"")}>
        <polyline class="leader" points=${E(f)+" "+E(n+Mt)+" "+P.toFixed(1)+","+$.toFixed(1)} stroke=${T}></polyline>
        <text x=${P+A*4} y=${$+4} text-anchor=${h.right?"start":"end"}><tspan class="name">${h.name}</tspan><tspan dx="6">${h.value}</tspan></text>
      </g>`});this.#e={kind:"donut",cx:r,cy:a,R:n,r0:o,spans:y,hits:w};const d=x`<text class="total" x=${r} y=${a+4} text-anchor="middle">${this.#F(k)}</text><text x=${r} y=${a+24} text-anchor="middle">${nt("Total")}</text>`;return v`<svg width=${s} height=${i} aria-hidden="true" class=${N>=0?"dim":""}>${m}${M}${d}</svg>`}#U(t,e){const s=this.#w(),i=t.reduce((o,r)=>o+Math.max(0,this.#s(r,e.key)),0),n=new Intl.NumberFormat(this.#o(),{style:"percent"});return Math.ceil(Math.max(0,...t.map(o=>{const r=Math.max(0,this.#s(o,e.key));return Math.max(j(this.#n(o,!1),s),j(this.#m(o,e.key)+(i?" · "+n.format(r/i):""),s))})))+16}#Z(t,e,s){if(s<ft||t.length<=4)return 1;const i=this.#U(t,e);return 208+At*2+i*2<=s?2:1}#dt(t,e){const s=this.#t,i=t[s];if(!i)return q;if(this.type==="donut")return q;const n=this.series||[],o=this.stacked&&e.length>1&&this.type!=="line";return v`<div class="tip" aria-hidden="true">
      <div class="title">${this.#n(i,!0)}</div>
      ${e.map(r=>v`<div class="line"><span class="swatch" style=${"background: "+(this.type==="line"?this.#r(r):this.#a(i,r.key,this.#r(r)))}></span>${r.label}<b>${this.#m(i,r.key)}</b></div>`)}
      ${o?v`<div class="line sum">${nt("Total")}<b>${this.#F(e.reduce((r,a)=>r+this.#s(i,a.key),0))}</b></div>`:q}
    </div>`}#X(){const t=this.renderRoot.querySelector(".tip"),e=this.#e;if(!t||!e||e.kind==="donut")return;const s=this.renderRoot.querySelector(".plot"),i=s.clientWidth,n=t.offsetWidth,o=t.offsetHeight,r=this.#t;let a,l;if(e.kind==="rows")a=e.left+20,l=e.tipY(r)+2;else{const p=e.tipX(r)-(e.scroll?this.#O():0);a=p+e.tipSide+6,a+n>i&&(a=p-e.tipSide-6-n),l=e.top}a=Math.max(0,Math.min(a,i-n)),l=Math.max(0,Math.min(l,s.clientHeight-o)),t.style.transform="translate("+Math.round(a)+"px, "+Math.round(l)+"px)"}#pt(t,e){const s=e[0],i=this.type==="donut"?[s]:e;return v`<div class="sr">
      <table>
        <tr>
          <th>${nt("Category")}</th>
          ${i.map(n=>v`<th>${n.label}</th>`)}
        </tr>
        ${t.map(n=>v`<tr><th>${this.#n(n,!0)}</th>${i.map(o=>v`<td>${this.#m(n,o.key)}</td>`)}</tr>`)}
      </table>
    </div>`}#V(t){const e=this.#e;if(!e)return-1;const s=this.renderRoot.querySelector(".plot").getBoundingClientRect(),i=t.clientX-s.left,n=t.clientY-s.top;if(e.kind==="columns"){if(e.scroll&&(i<e.x0||i>=e.x0+e.viewW))return-1;const c=Math.floor((i+(e.scroll?this.#O():0)-e.x0)/e.band);return n>=0&&c>=0&&c<e.n?c:-1}if(e.kind==="rows"){const c=Math.floor((n-e.top)/e.band);return c>=0&&c<e.n?c:-1}const o=e.hits.find(c=>i>=c.x0&&i<=c.x1&&n>=c.y0&&n<=c.y1);if(o)return o.i;const r=i-e.cx,a=n-e.cy,l=Math.hypot(r,a);if(l<e.r0-4||l>e.R+4)return-1;let p=Math.atan2(a,r);return p<-Math.PI/2&&(p+=Math.PI*2),e.spans.findIndex(([c,k])=>p>=c&&p<k)}#ut(t){t.pointerType==="mouse"&&(this.#$=!0,this.#t=this.#V(t))}#mt(t){t.pointerType==="mouse"&&(this.#t=-1)}#gt(t){const e=this.#V(t);if(e<0){this.#y=-1,t.pointerType&&t.pointerType!=="mouse"&&(this.#t=-1);return}if(t.pointerType&&t.pointerType!=="mouse"&&this.#y!==e){this.#y=e,this.#$=!1,this.#t=e;return}const s=t.composedPath().find(i=>i instanceof Element&&i.dataset?.key!==void 0)?.dataset.key;this.#j(e,s)}#j(t,e){const s=this.rows||[],i=this.#N(),n=e===void 0?void 0:i.find(o=>String(o.key)===e);this.dispatchEvent(new CustomEvent("effwerk-pick",{detail:{row:s[t],index:t,key:(n??i[0])?.key},bubbles:!0,composed:!0}))}#xt(t){if(t.altKey||t.ctrlKey||t.metaKey)return;const e=this.type==="donut"?Math.min((this.rows||[]).length,B):(this.rows||[]).length;if(!e)return;const s=this.type==="donut"&&this.#e?.hits?[...new Set(this.#e.hits.map(r=>r.i))].sort((r,a)=>r-a):Array.from({length:e},(r,a)=>a);if(!s.length)return;const i=this.#t,n=s.indexOf(i);let o=null;if(t.key==="ArrowRight"||t.key==="ArrowDown")o=n<0?s[0]:s[Math.min(s.length-1,n+1)];else if(t.key==="ArrowLeft"||t.key==="ArrowUp")o=n<0?s[0]:s[Math.max(0,n-1)];else if(t.key==="Home")o=s[0];else if(t.key==="End")o=s[s.length-1];else if((t.key==="Enter"||t.key===" ")&&n>=0){t.preventDefault(),this.#j(i);return}else if(t.key==="Escape"&&n>=0){t.stopPropagation(),this.#t=-1;return}o!==null&&(t.preventDefault(),this.#$=!1,this.#t=o,this.#Q(o))}#$t(){this.#t=-1,this.#y=-1}}customElements.get("effwerk-chart")||customElements.define("effwerk-chart",me);export{me as EffwerkChart};
