/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{LitElement as S,css as M,html as c,keyed as E,nothing as u}from"../../../lit.js";import{tokens as T}from"../../../components/theme.js";import{stateChanged as d}from"../../../utils/state.js";import{Lifetime as A}from"../../../utils/lifetime.js";import{source as j,subscribe as C,unsubscribe as I}from"../../../utils/i18n.js";import*as g from"../../../service/api.js";import*as N from"../../../service/toast.js";import{digitsAfter as H,digitsBefore as x}from"../service/digitsonly.js";import{FORMAT as L,JOB_STATUS_LABEL as w,label as y}from"../service/printenums.js";import*as b from"./jobsapi.js";import{CUSTOM_PAPER as k,printSettings as P,readMm as v,readPages as O,settingsBody as W}from"./printsettings.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-fieldset.js";import"../../../components/effwerk-input.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-checkbox.js";import"../../../components/effwerk-upload.js";const e=j("print"),F=50,q=20,B=$=>{const t=$.gateway?.acceptedFormats;return!Array.isArray(t)||t.some(s=>s.toUpperCase()===L.PDF)};class D extends S{static properties={tab:{attribute:!1}};static styles=[T,M`
      :host {
        display: contents;
      }

      effwerk-select {
        --effwerk-select-height: 42px;
      }
    `];#f="";get#a(){return this.#f}set#a(t){const s=this.#f;this.#f=t,d(this,"#printer",s,t)}#h=!1;get#n(){return this.#h}set#n(t){const s=this.#h;this.#h=t,d(this,"#custom",s,t)}#d={printers:[],loaded:!1};get#o(){return this.#d}set#o(t){const s=this.#d;this.#d=t,d(this,"#lookups",s,t)}#u=[];get#e(){return this.#u}set#e(t){const s=this.#u;this.#u=t,d(this,"#files",s,t)}#m=[];get#p(){return this.#m}set#p(t){const s=this.#m;this.#m=t,d(this,"#rejected",s,t)}#c=!1;get#s(){return this.#c}set#s(t){const s=this.#c;this.#c=t,d(this,"#busy",s,t)}#g=null;get#r(){return this.#g}set#r(t){const s=this.#g;this.#g=t,d(this,"#result",s,t)}#b={};get#i(){return this.#b}set#i(t){const s=this.#b;this.#b=t,d(this,"#fields",s,t)}#k=null;get#t(){return this.#k}set#t(t){const s=this.#k;this.#k=t,d(this,"#duplicate",s,t)}#$=new A;#E=1;#w=[];#y=!1;get#l(){return this.#y}set#l(t){const s=this.#y;this.#y=t,d(this,"#failed",s,t)}constructor(){super(),this.tab=null}connectedCallback(){super.connectedCallback(),C(this),this.#$.start(),this.#P()}disconnectedCallback(){super.disconnectedCallback(),I(this),this.#$.stop()}async#P(){try{const t={signal:this.#$.signal},s=await b.printers(t);this.#o={printers:s.items.filter(B),loaded:!0},this.#l=!1}catch(t){t?.name!=="AbortError"&&(this.#l=!0)}}#T(){this.dispatchEvent(new CustomEvent("print-job-close",{bubbles:!0,composed:!0}))}async#A(t,s,l){const n=h=>{this.#e=this.#e.map(a=>a.id===t.id?Object.assign(a,{progress:h}):a)};if(!t.fileId){n(0);try{t.fileId=(await b.upload(t.file,(h,a)=>n(a?h/a:0))).id}finally{n(void 0)}}const i={fileId:t.fileId,printer:s.printer||null,copies:s.copies,documentName:s.documentName||null,...W(s),...l?{again:!0}:{}},o=await b.submit(i,t.submission.key);return t.submission.fresh(),o}async#v(t,s=!1){if(t?.stopPropagation(),this.#s)return;const l=s?this.#t.values:t.detail.values,n={};this.#e.length||(n.file=e("Choose a PDF file")),l.printer||(n.printer=e("Required"));const i=Number.parseInt(String(l.copies??"1"),10);if((!Number.isInteger(i)||i<1||i>999)&&(n.copies=e("Copies must be 1–@{max}",{max:999})),O(l.pages)===void 0&&(n.pages=e("Enter pages such as 1-3,5")),l.paper===k){const r=P(this.#S()).customPaper;v(l.paperWidth,r.minWidthMm,r.maxWidthMm)===null&&(n.paperWidth=this.#M(r.minWidthMm,r.maxWidthMm)),v(l.paperHeight,r.minHeightMm,r.maxHeightMm)===null&&(n.paperHeight=this.#M(r.minHeightMm,r.maxHeightMm))}if(Object.keys(n).length){this.#i=n;return}this.#s=!0,this.#r=null,this.#i={};const o=this.#e.length===1,h=[];let a=!1,p=null;try{for(p of s?this.#t.items:this.#e){const r=await this.#A(p,{...l,documentName:o?l.documentName:null,copies:i},s);if(r.needsDecision){h.push({...p,previous:r.needsDecision.previous});continue}this.#w=[...this.#w,r.id],this.#e=this.#e.filter(f=>f.id!==p.id),s&&(this.#t={values:l,items:this.#t.items.filter(f=>f.id!==p.id)})}this.#t=h.length?{values:l,items:h}:null,h.length&&(a=!0),this.#e.length||this.dispatchEvent(new CustomEvent("print-job-submitted",{bubbles:!0,composed:!0,detail:{ids:this.#w}}))}catch(r){if(r?.name==="AbortError")return;r instanceof g.ApiError&&r.status>=400&&r.status<500&&(p.submission.fresh(),r.data?.errors?.fileId&&(p.fileId=null));const f=o?"":e("@{file}: ",{file:p.file.name});if(r instanceof g.ApiError&&(r.code===40001||r.code===40050)){const m=g.serverErrors(r,[{key:"printer",label:e("Printer")},{key:"copies",label:e("Copies")},{key:"documentName",label:e("Job name")},{key:"fileId",label:e("File")},{key:"pages",label:e("Pages")},{key:"paper",label:e("Paper size")},{key:"paperWidth",label:e("Width (mm)")},{key:"paperHeight",label:e("Height (mm)")},{key:"splitLabels",label:e("Split each page into 4 labels (2 × 2)")},{key:"sides",label:e("Two-sided")},{key:"colorMode",label:e("Color")},{key:"quality",label:e("Print quality")},{key:"inputSlot",label:e("Paper tray")},{key:"mediaType",label:e("Media type")},{key:"outputBin",label:e("Output bin")},{key:"finishings",label:e("Finishing")}]);this.#i={...m.fields,...m.fields.fileId?{file:m.fields.fileId}:{}},this.#r=m.result}else r instanceof g.ApiError&&r.data?.gatewayCode==="INVALID_PAGE_RANGE"?this.#i={pages:f+e("The file does not have these pages")}:r instanceof g.ApiError&&r.unknown?this.#r={text:f+e("The result is unknown: check the print jobs list before printing again"),ok:!1}:this.#r={text:f+(r?.message??e("The operation failed")),ok:!1}}finally{this.#s=!1}a&&this.#j()}async#j(){const t=this.#t;if(!t)return;const s=i=>e("@{file}: job #@{id} (@{status})",{file:i.file.name,id:i.previous.id,status:y(w,i.previous.status)}),l=t.items.length===1?e("This file was already printed on this printer: job #@{id} (@{status}). Print it again?",{id:t.items[0].previous.id,status:y(w,t.items[0].previous.status)}):[e("These files were already printed on this printer. Print them again?"),...t.items.map(i=>`· ${s(i)}`)].join(`
`),n=await N.confirm(l,{label:e("Print again")});!this.isConnected||this.#t!==t||(n?await this.#v(null,!0):this.#t=null)}#S(){return this.#o.printers.find(t=>t.printerName===this.#a)?.gateway}#M(t,s){return e("Enter @{min}–@{max} mm",{min:t,max:s})}#C(t){const s=this.#S();if(!s)return u;const l=P(s),n=l.customPaper,i=(a,p,r,f=a,m=null)=>c`<effwerk-select name=${a} @effwerk-change=${m} label=${p} .options=${[{value:"",label:e("Default")},...r]} .value=${""} .error=${t(f)}></effwerk-select>`,o=(a,p,r)=>r.length?i(a,p,r.map(f=>({value:f,label:f}))):u,h={staple:e("Staple"),punch:e("Punch"),bind:e("Binding")};return E(this.#a,c`<effwerk-fieldset label=${e("Print settings")} columns="2">
      <effwerk-input name="pages" label=${e("Pages")} placeholder=${e("All pages")} help=${e("For example 1-3,5")} .value=${""} .error=${t("pages")}></effwerk-input>
      ${l.papers.length||n?i("paper",e("Paper size"),[...n?[{value:k,label:e("Custom")}]:[],...l.papers.map(a=>({value:a.name,label:a.name,sublabel:`${a.widthMm} × ${a.heightMm} mm`}))],"paper",a=>{this.#n=a.detail.value===k}):u}
      ${n&&this.#n?c`<effwerk-input name="paperWidth" label=${e("Width (mm)")} required help=${`${n.minWidthMm}–${n.maxWidthMm}`} .value=${""} .error=${t("paperWidth")}></effwerk-input>
            <effwerk-input name="paperHeight" label=${e("Height (mm)")} required help=${`${n.minHeightMm}–${n.maxHeightMm}`} .value=${""} .error=${t("paperHeight")}></effwerk-input>`:u}
      ${l.duplex?i("sides",e("Two-sided"),[{value:"oneSided",label:e("One-sided")},{value:"twoSidedLongEdge",label:e("Two-sided, long edge")},{value:"twoSidedShortEdge",label:e("Two-sided, short edge")}]):u}
      ${l.color?i("colorMode",e("Color"),[{value:"monochrome",label:e("Black and white")},{value:"color",label:e("Color")}]):u}
      ${l.quality?i("quality",e("Print quality"),[{value:"draft",label:e("Draft")},{value:"normal",label:e("Normal")},{value:"high",label:e("High")}]):u}
      ${o("inputSlot",e("Paper tray"),l.inputSlots)} ${o("mediaType",e("Media type"),l.mediaTypes)} ${o("outputBin",e("Output bin"),l.outputBins)}
      ${Object.entries(l.finishings).map(([a,p])=>i(`finishing-${a}`,Object.hasOwn(h,a)?h[a]:e("Finishing"),p.map(r=>({value:r,label:r.slice(a.length+1)||r})),"finishings"))}
      ${l.splitLabels?c`<effwerk-fieldset inline style="grid-column: span 2"><effwerk-checkbox name="splitLabels" label=${e("Split each page into 4 labels (2 × 2)")}></effwerk-checkbox></effwerk-fieldset>`:u}
    </effwerk-fieldset>`)}render(){const t=this.#o,s=i=>this.#i[i]??"",l=t.printers.map(i=>({value:i.printerName,label:i.printerName})),n=[...this.#p,...this.#e.map(i=>({id:i.id,name:i.file.name,size:i.file.size,ext:"PDF",added:!0,actions:["remove"],...i.progress===void 0?{}:{status:"uploading",progress:i.progress}}))];return c`<effwerk-page
      open
      width="640"
      icon="/modules/print/print.svg"
      heading=${e("Print a file")}
      ?busy=${!t.loaded&&!this.#l}
      failed=${this.#l?e("Loading failed."):""}
      @effwerk-retry=${i=>{i.stopPropagation(),this.#P()}}
      @effwerk-close=${i=>{i.target===i.currentTarget&&(i.stopPropagation(),this.#T())}}
    >
      <!-- 选了文件才有「打印」按钮（用户定）；提交中照常显示（打完的文件会从列表里拿掉） -->
      <effwerk-form floating submit-label=${this.#e.length||this.#s?e("Print"):""} submitting-label=${e("Printing…")} ?submitting=${this.#s} .result=${this.#r} @effwerk-form-submit=${i=>{this.#v(i)}}>
        <effwerk-fieldset columns="1">
          <effwerk-upload
            label=${e("PDF file")}
            hint=${e("One print job per file")}
            multiple
            max=${q}
            max-size=${F}
            .accept=${["PDF"]}
            .files=${n}
            .error=${s("file")}
            @effwerk-add=${i=>{i.stopPropagation(),this.#e=[...i.detail.files.map(o=>({id:`f${this.#E++}`,file:o,submission:g.submission()})),...this.#e],this.#t=null,this.#i={...this.#i,file:""}}}
            @effwerk-remove=${i=>{i.stopPropagation(),this.#e=this.#e.filter(o=>o.id!==i.detail.id),this.#t=null}}
            @effwerk-reject=${i=>{i.stopPropagation(),this.#p=i.currentTarget.files.filter(o=>o.status==="error")}}
            @effwerk-dismiss=${i=>{i.stopPropagation(),this.#p=i.currentTarget.files.filter(o=>o.status==="error")}}
          ></effwerk-upload>
        </effwerk-fieldset>
        <effwerk-fieldset columns="2">
          <effwerk-select name="printer" label=${e("Printer")} placeholder=${e("Please choose")} required searchable help=${l.length?"":e("The print service has no printers, or it is not responding")} .options=${l} .error=${s("printer")}
            @effwerk-change=${i=>{this.#a=i.detail.value??"",this.#n=!1}}></effwerk-select>
          <effwerk-input name="copies" @beforeinput=${x} @effwerk-input=${H} label=${e("Copies")} required .value=${"1"} .error=${s("copies")}></effwerk-input>
          ${this.#e.length>1?u:c`<effwerk-input name="documentName" label=${e("Job name")} placeholder=${e("Leave empty to use the file name")} .value=${""} .error=${s("documentName")}></effwerk-input>`}
        </effwerk-fieldset>
        ${this.#C(s)}
      </effwerk-form>
    </effwerk-page>`}}customElements.get("print-job-submit")||customElements.define("print-job-submit",D);export{D as PrintJobSubmit};
