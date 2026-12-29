/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as a,html as i,css as o}from"../lit.js";import{tokens as h}from"./theme.js";const c=new URL("./icons/",import.meta.url).href,n=new Map;class r extends a{static properties={name:{type:String},size:{type:Number},height:{type:Number}};static styles=[h,o`
      :host {
        display: inline-block;
        flex: none;
        line-height: 0;
      }
      span {
        display: block;
        /* --effwerk-svg-size 决定字形画多大；width/height 只裁外框。
           Material Symbols 的字形四周自带留白，unfold_more 在 20px 画布里其实
           只有 7 × 14，所以把外框收到 8 × 14 就能去掉多余留白而不缩小字形。
           --effwerk-icon-* 放在后备值里：effwerk-icon 基于这里，它的 CSS 变量照样生效（C53） */
        width: var(--effwerk-svg-width, var(--effwerk-icon-width, var(--effwerk-svg-size, var(--effwerk-icon-size, 20px))));
        height: var(--effwerk-svg-height, var(--effwerk-icon-height, var(--effwerk-svg-size, var(--effwerk-icon-size, 20px))));
        background-color: currentColor;
        -webkit-mask: var(--effwerk-svg-src) no-repeat center / var(--effwerk-svg-size, var(--effwerk-icon-size, 20px));
        mask: var(--effwerk-svg-src) no-repeat center / var(--effwerk-svg-size, var(--effwerk-icon-size, 20px));
      }
      /* 按比例：高定死，宽 auto —— 块级的 span 在 inline-block 的宿主里按内容收缩，内容就是那张看不见的 img */
      span.fit {
        width: auto;
        height: var(--effwerk-svg-height, var(--effwerk-icon-height, var(--effwerk-svg-fit-height)));
        -webkit-mask-size: contain;
        mask-size: contain;
      }
      /* 只用来撑出按比例的宽度：不画、不占无障碍树、不接指针 */
      span.fit img {
        display: block;
        height: 100%;
        width: auto;
        visibility: hidden;
        pointer-events: none;
      }
    `];constructor(){super(),this.name="",this.size=0,this.height=0}static urlOf(e){return e?/^[a-z0-9_]+$/.test(e)?`${c}${e}.svg`:new URL(e,document.baseURI).href:""}static addIcons(e){for(const[t,s]of Object.entries(e??{}))typeof s!="string"||!s||n.set(new URL(t,document.baseURI).href,`data:image/svg+xml,${encodeURIComponent(s)}`)}render(){const e=r.urlOf(this.name),t=e&&n.get(e)||e,s=t?`--effwerk-svg-src:url("${t.replaceAll('"',"%22")}");`:"";if(this.height>0)return i`<span class="fit" style="${s}--effwerk-svg-fit-height:${this.height}px;"
        >${t?i`<img src=${t} alt="" aria-hidden="true" />`:""}</span
      >`;const f=this.size?`--effwerk-svg-size:${this.size}px;`:"";return i`<span style="${s}${f}"></span>`}}customElements.get("effwerk-svg")||customElements.define("effwerk-svg",r);export{r as EffwerkSvg};
