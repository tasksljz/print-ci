/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as s,html as i,svg as a,css as o}from"../../lit.js";import{tokens as l}from"../../components/theme.js";import{stateChanged as n}from"../../utils/state.js";import{defaultColor as f,initialOf as h}from"./avatarpalette.js";class m extends s{static properties={avatar:{attribute:!1},userId:{attribute:!1},name:{attribute:!1},email:{attribute:!1},size:{type:Number}};static styles=[l,o`
      :host {
        display: inline-block;
        flex: none;
        line-height: 0;
      }
      img,
      svg {
        display: block;
        border-radius: 50%;
      }
      /* 图片带一圈 2px 的半透明白边（照片的边缘和底色贴在一起时也看得出是个圆）；
         border-box：边框算在直径里，整体仍是 size，图片缩在里面 */
      img {
        box-sizing: border-box;
        border: 2px solid rgb(255 255 255 / 50%);
        object-fit: cover;
        /* 长按不出系统的图片菜单（iOS；安卓由 utils/imagemenu.js 拦，DESIGN §7.11「长按图片」） */
        -webkit-touch-callout: none;
      }
      /* 首字：白字（--effwerk-text-inverse），字号按 viewBox 100 算（直径的 46%），字体同全站 */
      text {
        fill: var(--effwerk-text-inverse);
        font-family: var(--effwerk-font);
        font-size: 46px;
      }
    `];#e=!1;get#t(){return this.#e}set#t(t){const e=this.#e;this.#e=t,n(this,"#broken",e,t)}constructor(){super(),this.avatar=null,this.userId="",this.name="",this.email="",this.size=30}willUpdate(t){t.has("avatar")&&t.get("avatar")?.fileId!==this.avatar?.fileId&&(this.#t=!1)}render(){const t=this.size,e=this.avatar?.fileId;if(e&&!this.#t)return i`<img src=${`/api/v1/files/${e}?thumb=1`} alt="" aria-hidden="true" width=${t} height=${t} @error=${()=>this.#t=!0} />`;const r=this.avatar?.color||f(this.userId);return i`<svg width=${t} height=${t} viewBox="0 0 100 100" aria-hidden="true">
      ${a`<circle cx="50" cy="50" r="50" fill=${r}></circle>
        <text x="50" y="50" text-anchor="middle" dominant-baseline="central">${h(this.name,this.email)}</text>`}
    </svg>`}}customElements.get("main-avatar")||customElements.define("main-avatar",m);export{m as MainAvatar};
