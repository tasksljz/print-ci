/*! © 2026 effwerk · build 5a04b769975cb75c */
import{LitElement as c,html as o,css as p,nothing as l}from"../lit.js";import{tokens as u,scrollbar as b,fieldLabel as w,fieldHint as x,fieldHelp as m,fieldRequired as k,fieldError as v}from"./theme.js";import{stateChanged as g}from"./utils/state.js";import{FormControl as y}from"./utils/formControl.js";import{DASH as $}from"./utils/format.js";import"./effwerk-icon.js";const E=new Set(["DIV","P","LI","TR"]),T=(()=>{try{const a=document.createElement("div");return a.contentEditable="plaintext-only",a.contentEditable==="plaintext-only"}catch{return!1}})();class D extends y(c){static properties={label:{type:String},required:{type:Boolean,reflect:!0},hint:{type:String},help:{type:String},rows:{type:Number},maxRows:{type:Number,attribute:"max-rows"},value:{type:String},placeholder:{type:String},readonly:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},error:{type:String}};static styles=[u,p`
      :host {
        display: block;
        font-family: var(--effwerk-font);
      }

      label {
        ${w}
        margin-bottom: var(--effwerk-textarea-label-gap, 2px);
      }
      .required {
        ${k}
      }
      .hint {
        ${x}
      }

      .control {
        /* 界面整体是 user-select: none（index.html 根上那条），**可编辑控件要还回来** ——
           项目里只读字段用真的 <input> 而不是 <div>，就为了文字能选中复制 */
        -webkit-user-select: text;
        user-select: text;
        box-sizing: border-box;
        width: 100%;
        /* rows 行 + 上下内边距 20 + 描边 2。rows=1 时正好 42，和 effwerk-input 齐平。
           用 min-height 不用 height —— 内容多了自己往下长。 */
        min-height: calc(
          var(--effwerk-textarea-rows, 1) * var(--effwerk-textarea-line-height, 20px) + 22px
        );
        /* 长到 max-rows 行就不再长了，改出滚动条。没设 max-rows 时这个变量是
           none，max-height 不生效，overflow 也就没机会触发。 */
        max-height: var(--effwerk-textarea-max, none);
        overflow-y: auto;
        ${b}
        /* 单行时字形中心落在内容区 20px 处，和 effwerk-input 里 <input> 的居中位置一致 */
        padding: 10px;
        border: 1px solid var(--effwerk-textarea-border, var(--effwerk-border));
        border-radius: var(--effwerk-radius);
        /* 可编辑时纯白，同 effwerk-input（不用 --effwerk-field #FCFCFC）；只读 / 禁用下面各自覆盖 */
        background: var(--effwerk-input-background, light-dark(#ffffff, #141414));
        color: var(--effwerk-text);
        font-family: inherit;
        font-size: 14px;
        line-height: var(--effwerk-textarea-line-height, 20px);
        outline: none;
        /* 值里的 \n 靠它渲染成换行；同时保留连续空格，和 textarea 的行为一致 */
        white-space: pre-wrap;
        /* 长单词 / 长 URL 不撑破框 */
        overflow-wrap: break-word;
        cursor: text;
      }
      .control:focus {
        border-color: var(--effwerk-border-focus);
      }

      /* placeholder。用 class 驱动而不是 :empty —— 全选删光后浏览器常留一个
         <br>，:empty 就不成立了。
         拼字期间也要摘掉：预编辑的字已经进了 DOM，但 value 还没同步（那期间
         不同步），placeholder 还挂着就会和拼到一半的字重叠。 */
      .control.is-empty::before {
        content: attr(data-placeholder);
        color: var(--effwerk-text-placeholder);
        /* 不能吃鼠标，否则点它光标进不去 */
        pointer-events: none;
        /* 光标要停在行首，所以它不能占据文档流 */
        position: absolute;
      }
      /* ::before 是 absolute，得有个定位参照 */
      .box {
        position: relative;
      }

      :host([readonly]) .control {
        border-color: transparent;
        background: var(--effwerk-fill-input);
        cursor: default;
      }
      /* 只读不画光标（同 effwerk-input）：contenteditable="false" 本来不画，
         但开着光标浏览（F7）的浏览器照样画一根，看着像能打字；照样能选中复制 */
      :host([readonly]) .control {
        caret-color: transparent;
      }
      :host([disabled]) .control, :host(:disabled) .control {
        border-color: var(--effwerk-textarea-border, var(--effwerk-border));
        background: var(--effwerk-fill-input);
        opacity: 0.55;
        cursor: default;
        /* 禁用了就别让人选中拖拽 */
        -webkit-user-select: none;
        user-select: none;
      }
      /* 错误压过聚焦，理由同 effwerk-input。用 class 不用 :host([error])——
         error 不反射了，免得空串落成 error="" 挂在每个实例上。 */
      .control.is-error,
      .control.is-error:focus {
        border-color: var(--effwerk-red);
      }

      .error {
        ${v}
      }
      .help-text {
        ${m}
      }

      /* 在 effwerk-fieldset 的 columns 排版里（跨三行的 subgrid）：标签第 1 行、框第 2 行、说明和错误第 3 行，同 effwerk-input；
         不在那种网格里时不起作用 */
      label {
        grid-row: 1;
        align-self: end;
      }
      .box {
        grid-row: 2;
      }
      .below {
        grid-row: 3;
      }
    `];#r;#o;get#e(){return this.#o}set#e(e){const t=this.#o;this.#o=e,g(this,"#composing",t,e)}constructor(){super(),this.label="",this.required=!1,this.hint="",this.rows=1,this.maxRows=0,this.value="",this.placeholder="",this.readonly=!1,this.disabled=!1,this.help="",this.error="",this.#e=!1,this.#r=""}get#t(){return this.renderRoot?.querySelector(".control")??null}focus(e){this.isDisabled||this.#t?.focus(e)}updated(){const e=this.#t;!e||this.#e||this.#s()!==this.value&&(e.textContent=this.value)}#s(){const e=this.#t;if(!e)return"";let t="";const i=s=>{for(const r of s.childNodes){if(r.nodeType===Node.TEXT_NODE){t+=r.data;continue}if(r.nodeType===Node.ELEMENT_NODE){if(r.tagName==="BR"){r!==s.lastChild&&(t+=`
`);continue}E.has(r.tagName)&&t!==""&&(t+=`
`),i(r)}}};return i(e),t}#a(){const e=this.#t;e&&e.textContent===""&&e.innerHTML!==""&&(e.innerHTML="")}#i(e){this.value=this.#s(),this.error="",this.dispatchEvent(new CustomEvent(e,{detail:{value:this.value,error:this.error},bubbles:!0,composed:!0}))}#h(){this.#e||(this.#a(),this.#i("effwerk-input"))}#f(){this.#e=!0}#d(){this.#e=!1,this.#a(),this.#i("effwerk-input")}#l(e){e&&document.execCommand("insertText",!1,e)}#c(e){e.preventDefault(),this.#l(this.#n(e.clipboardData))}#p(e){e.preventDefault(),this.#l(this.#n(e.dataTransfer))}#n(e){return(e?.getData("text/plain")??"").replace(/\r\n?/g,`
`)}#u(){this.#r=this.value}#b(){this.value!==this.#r&&this.#i("effwerk-change")}render(){const e=this.readonly||this.isDisabled?"false":T?"plaintext-only":"true",t=Math.max(1,this.rows||1),i=this.maxRows>0?Math.max(t,this.maxRows):0,s=`--effwerk-textarea-rows:${t};`+(i?`--effwerk-textarea-max:calc(${i} * var(--effwerk-textarea-line-height, 20px) + 22px)`:""),r=this.label?o`<label @click=${()=>this.focus()}>
          ${this.required&&!this.readonly?o`<effwerk-icon class="required" name="asterisk" .size=${14}></effwerk-icon>`:""}${this.label}${this.hint?o`<span class="hint">${this.hint}</span>`:""}
        </label>`:"",n=this.shownError?o`<p class="error" id="error" role="alert">${$} ${this.shownError}</p>`:"",h=this.help?o`<p class="help-text" id="help-text">${this.help}</p>`:"",f=h||n?o`<div class="below">${h}${n}</div>`:"",d=[this.help?"help-text":"",this.shownError?"error":""].filter(Boolean).join(" ");return o`
      ${r}
      <div class="box">
        <div
          id="control"
          class="control ${this.value||this.#e?"":"is-empty"} ${this.shownError?"is-error":""}"
          style=${s}
          contenteditable=${e}
          data-placeholder=${this.placeholder}
          role="textbox"
          aria-multiline="true"
          aria-label=${this.label||l}
          aria-readonly=${this.readonly?"true":"false"}
          aria-disabled=${this.isDisabled?"true":"false"}
          aria-required=${this.required&&!this.readonly?"true":"false"}
          aria-invalid=${this.shownError?"true":"false"}
          aria-describedby=${d||l}
          tabindex=${this.isDisabled?l:"0"}
          @input=${this.#h}
          @compositionstart=${this.#f}
          @compositionend=${this.#d}
          @paste=${this.#c}
          @drop=${this.#p}
          @focus=${this.#u}
          @blur=${this.#b}
        ></div>
      </div>
      ${f}
    `}}customElements.get("effwerk-textarea")||customElements.define("effwerk-textarea",D);export{D as EffwerkTextarea};
