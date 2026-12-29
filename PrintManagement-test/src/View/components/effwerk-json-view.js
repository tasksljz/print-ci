/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as o,html as s,css as l}from"../lit.js";import{tokens as a,fieldLabel as f}from"./theme.js";const d=/("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)|\b(true|false|null)\b|([{}[\],])/g;function p(n,e){if(n===void 0||n==="")return null;if(typeof n=="string")try{return{text:JSON.stringify(JSON.parse(n),null,e),json:!0}}catch{return{text:n,json:!1}}try{const t=JSON.stringify(n,null,e);return t===void 0?null:{text:t,json:!0}}catch{return{text:String(n),json:!1}}}function i(n,e){const t=document.createElement("span");return t.className=n,t.textContent=e,t}function u(n){const e=document.createDocumentFragment();let t=0;for(const r of n.matchAll(d))r.index>t&&e.append(n.slice(t,r.index)),r[1]!==void 0?r[2]!==void 0?e.append(i("k",r[1]),i("p",r[2])):e.append(i("s",r[1])):r[3]!==void 0?e.append(i("n",r[3])):r[4]!==void 0?e.append(i("l",r[4])):e.append(i("p",r[5])),t=r.index+r[0].length;return t<n.length&&e.append(n.slice(t)),e}class c extends o{static properties={value:{attribute:!1},indent:{type:Number},emptyText:{type:String,attribute:"empty-text"},label:{type:String}};static styles=[a,l`
      :host {
        display: block;
        min-width: 0;
        color: var(--effwerk-text);
        /* 在 effwerk-fieldset 的 columns 里宿主是跨三行的 subgrid：列定成 minmax(0, 1fr)，长行撑不宽格子（同 effwerk-readout） */
        grid-template-columns: minmax(0, 1fr);
      }
      .label {
        ${f}
        grid-row: 1;
        align-self: end;
      }
      .box {
        grid-row: 2;
        position: relative;
        min-width: 0;
      }
      /* 按钮浮在右上角：离框上、右各 3（24 的按钮在 20 的行里，同 effwerk-readout 的 trailing） */
      ::slotted([slot='trailing']) {
        position: absolute;
        top: 3px;
        right: 3px;
      }
      :host([data-trailing]) pre {
        padding-right: 30px;
      }
      pre {
        margin: 0;
        padding: var(--effwerk-json-view-padding, 10px);
        background: var(--effwerk-json-view-background, var(--effwerk-fill));
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        tab-size: 4;
        font-family: ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace;
        font-size: var(--effwerk-json-view-font-size, 13px);
        line-height: 20px;
        /* 内容始终能选中复制（文件头）：根上的 user-select: none 会继承进来，这儿还成 text */
        -webkit-user-select: text;
        user-select: text;
        cursor: text;
      }
      .k {
        color: var(--effwerk-json-view-key, var(--effwerk-blue));
      }
      .s {
        color: var(--effwerk-json-view-string, var(--effwerk-green));
      }
      .n {
        color: var(--effwerk-json-view-number, var(--effwerk-orange));
      }
      .l {
        color: var(--effwerk-json-view-literal, var(--effwerk-purple));
      }
      .p {
        color: var(--effwerk-json-view-punct, var(--effwerk-text-muted));
      }
      .empty {
        grid-row: 2;
        margin: 0;
        color: var(--effwerk-text-muted);
        font-family: var(--effwerk-font);
        font-size: 15px;
      }
    `];#t=null;#e=null;constructor(){super(),this.value=void 0,this.indent=4,this.emptyText="",this.label=""}get#r(){return this.indent===2?2:4}willUpdate(e){if(!e.has("value")&&!e.has("indent"))return;const t=p(this.value,this.#r),r=t?t.json+`
`+t.text:null;r!==this.#t&&(this.#t=r,this.#e=t?t.json?u(t.text):document.createTextNode(t.text):null)}#n=e=>{this.toggleAttribute("data-trailing",e.target.assignedElements().length>0)};render(){const e=this.label?s`<span class="label">${this.label}</span>`:"";return this.#e?s`${e}<div class="box"><pre>${this.#e}</pre><slot name="trailing" @slotchange=${this.#n}></slot></div>`:s`${e}${this.emptyText?s`<p class="empty">${this.emptyText}</p>`:""}`}}customElements.get("effwerk-json-view")||customElements.define("effwerk-json-view",c);export{c as EffwerkJsonView};
