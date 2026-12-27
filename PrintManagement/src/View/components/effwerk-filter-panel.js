/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as g,html as o,nothing as h,css as w}from"../lit.js";import{tokens as k}from"./theme.js";import{stateChanged as b}from"./utils/state.js";import{isFormControl as v,CONTROL_CHANGE as $}from"./utils/formControl.js";import{DASH as y,formatIsoDay as m,formatTimestamp as x}from"./utils/format.js";import{normalizeConditions as d,hasConditions as I,sameConditions as f,summarizeConditions as S,localPresetStore as E}from"./utils/filterPresets.js";import"./effwerk-page.js";import"./effwerk-button.js";import"./effwerk-select.js";import"./effwerk-form.js";import"./effwerk-input.js";import"./effwerk-table.js";import"./effwerk-table-card.js";import"./effwerk-icon-button.js";import"./effwerk-round-button.js";import{T as n,subscribe as C,unsubscribe as A}from"./utils/i18n.js";let p=null;class c extends g{static properties={open:{type:Boolean,reflect:!0},heading:{type:String},icon:{type:String},width:{type:Number},level:{type:Number},conditions:{attribute:!1},groups:{attribute:!1},savable:{type:Boolean,reflect:!0},scope:{type:String},store:{attribute:!1}};static styles=[k,w`
      :host {
        display: contents;
      }
      /* 「保存的筛选」下拉：**宽度跟着文字走**（不铺满整行），高度和字段对齐 42。
         在 effwerk-page 的竖排 flex 里，不写 align-self 宿主会被拉满 */
      .presets {
        align-self: flex-start;
        max-width: 100%;
        --effwerk-select-height: 42px;
      }
      .actions {
        display: flex;
        gap: 10px;
        align-self: flex-start;
      }
      /* 「更新」「删除」没成的那句：字号、颜色同 effwerk-form 的结果提示 */
      .error {
        margin: 0 0 0 3px;
        font-size: 14px;
        line-height: 20px;
        color: var(--effwerk-red);
      }
      .summary {
        margin: calc(8px - var(--effwerk-page-gap, 15px)) 0 0 3px;
        color: var(--effwerk-text-muted);
        font-size: 12px;
        line-height: 18px;
      }
    `];#l={presets:[],selectedId:null,draftQuick:{},manage:!1,naming:null,nameRound:{},nameBusy:!1,nameResult:null,confirmId:null,updating:!1,updateError:null,removingId:null,removeError:null};get#e(){return this.#l}set#e(e){const t=this.#l;this.#l=e,b(this,"#view",t,e)}#t(e){this.#e={...this.#e,...e}}#o=new WeakMap;constructor(){super(),this.open=!1,this.heading="",this.icon="tune_24",this.width=420,this.level=0,this.conditions=null,this.groups=[],this.savable=!1,this.scope="default",this.store=null;const e=()=>this.requestUpdate();for(const t of["effwerk-input","effwerk-change",$])this.addEventListener(t,e,!0)}get#r(){return this.store?this.store:(p??=E(),p)}static#n(e){return e.getAttribute("name")||e.name||""}#f(){return[...this.querySelectorAll("*")].filter(e=>v(e)&&c.#n(e))}#h(e){if(this.#o.has(e))return;const t=e.formValue;this.#o.set(e,Array.isArray(t)?[...t]:t)}#c(e={}){for(const t of this.#f()){this.#h(t);const i=c.#n(t),s=i in e?e[i]:this.#o.get(t);t.formValue=Array.isArray(s)?[...s]:s,"error"in t&&(t.error="")}}#p(){const e={};for(const t of this.#f())e[c.#n(t)]=t.formValue;return e}#i(){return d({panel:this.#p(),quick:this.#e.draftQuick})}#g(){return this.#f().map(e=>{const t=c.#n(e),i=e.label||t,s=r=>(e.options??[]).find(u=>String(u.value)===String(r))?.label??r;switch(e.localName){case"effwerk-switch":return{key:t,label:i,text:()=>""};case"effwerk-select":return{key:t,label:i,text:e.multiple?r=>[].concat(r??[]).map(s).join(n(", ")):s};case"effwerk-multi-select":return{key:t,label:i,text:r=>r.map(s).join(n(", "))};case"effwerk-date-input":return{key:t,label:i,text:r=>m(r)};case"effwerk-date-range":return{key:t,label:i,text:r=>[m(r?.from),m(r?.to)].filter(Boolean).join(" – ")};default:return{key:t,label:i}}})}#u(e){return S(e,{fields:this.#g(),groups:this.groups??[]})}willUpdate(e){if(e.has("open")&&this.open){const t=d(this.conditions);this.#c(t.panel),this.#t({draftQuick:t.quick,selectedId:null,manage:!1,naming:null,confirmId:null,updateError:null,removeError:null}),this.savable&&this.#a({matchApplied:!0})}e.has("open")&&!this.open&&e.get("open")&&this.#t({manage:!1,naming:null,confirmId:null})}async#a({matchApplied:e=!1,select:t}={}){let i=[];try{i=await this.#r.list(this.scope)}catch(r){console.error("读取保存的筛选失败",r)}const s={presets:i};e?s.selectedId=i.find(r=>f(r.conditions,this.conditions))?.id??null:t!==void 0?s.selectedId=t:i.some(r=>r.id===this.#e.selectedId)||(s.selectedId=null),i.length||(s.manage=!1),this.#t(s)}#d(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}#w(){this.open=!1,this.#d("effwerk-close")}#k(){const e=this.#i(),t=this.#s(),i=t&&f(e,t.conditions)?t.id:null;this.open=!1,this.#d("effwerk-filter-apply",{conditions:e,presetId:i,reset:f(e,d(null))})}#b(){this.#c({}),this.#t({draftQuick:{},selectedId:null})}#s(){return this.#e.presets.find(e=>e.id===this.#e.selectedId)??null}#v(e){if(!e){this.#t({selectedId:null,updateError:null});return}const t=this.#e.presets.find(s=>s.id===e);if(!t)return;const i=d(t.conditions);this.#c(i.panel),this.#t({selectedId:e,draftQuick:i.quick,updateError:null})}#$(){if(!this.savable)return[];const e=this.#s(),t=this.#i(),i=I(t);return[{value:"save",label:n("Save as a new filter…"),disabled:!i},{value:"update",label:this.#e.updating?n("Updating…"):e?n("Update “@{name}”",{name:e.name}):n("Update the saved filter"),disabled:this.#e.updating||!e||!i||f(t,e.conditions)},{value:"manage",label:n("Manage filters…"),disabled:!this.#e.presets.length}]}async#y(e){e.stopPropagation();const t=e.detail.value;if(t==="save"&&this.#m({mode:"create"}),t==="manage"&&this.#t({manage:!0,confirmId:null,removeError:null}),t==="update"){const i=this.#s();if(!i||this.#e.updating)return;this.#t({updating:!0,updateError:null});let s=null;try{const r=await this.#r.update(this.scope,i.id,{conditions:this.#i()});r.ok||(s=r.error)}catch(r){console.error("更新保存的筛选失败",r),s=n("Saving failed, please try again later")}this.#t({updating:!1,updateError:s}),await this.#a({select:i.id})}}#m(e){this.#t({naming:e,nameRound:{},nameResult:null,nameBusy:!1})}async#x(e){e.stopPropagation();const{naming:t}=this.#e;if(!t||this.#e.nameBusy)return;const i=String(e.detail.values.name??"");this.#t({nameBusy:!0,nameResult:null});let s;try{s=t.mode==="create"?await this.#r.create(this.scope,{name:i,conditions:this.#i()}):await this.#r.update(this.scope,t.preset.id,{name:i})}catch(r){console.error("保存筛选失败",r),this.#t({nameBusy:!1,nameResult:{text:n("Saving failed, please try again later"),ok:!1}});return}if(!s.ok){const r=s.field==="name";this.#t({nameBusy:!1,nameResult:r?null:{text:s.error,ok:!1}}),r&&this.#I(s.error);return}this.#t({nameBusy:!1,naming:null}),await this.#a(t.mode==="create"?{select:s.preset.id}:{})}async#I(e){await this.updateComplete,await new Promise(i=>requestAnimationFrame(i));const t=this.renderRoot.querySelector("effwerk-page.naming effwerk-input");t&&(t.error=e,t.focus?.())}async#S(e){if(this.#e.removingId)return;this.#t({removingId:e,removeError:null});let t=null;try{const i=await this.#r.remove(this.scope,e);i.ok||(t=i.error)}catch(i){console.error("删除保存的筛选失败",i),t=n("Deleting failed, please try again later")}this.#t({confirmId:null,removingId:null,removeError:t}),await this.#a()}#E(){const{presets:e,selectedId:t}=this.#e;if(!this.savable||!e.length)return"";const i=this.#s(),s=i&&!f(this.#i(),i.conditions);return o`
      <effwerk-select
        class="presets"
        label=${n("Saved filters")}
        .options=${[{value:"",label:n("Not used")},...e.map(r=>({value:r.id,label:r.id===t&&s?n("@{name} · modified",{name:r.name}):r.name}))]}
        .value=${t??""}
        @effwerk-change=${r=>{r.stopPropagation(),this.#v(r.detail.value)}}
      ></effwerk-select>
    `}#C(){const{presets:e,manage:t,confirmId:i,removingId:s,removeError:r}=this.#e;if(!t)return h;const u=[{key:"name",label:n("Name"),width:"160px"},{key:"summary",label:n("Conditions"),width:"290px"},{key:"updatedAt",label:n("Updated at"),width:"180px"}];return o`
      <effwerk-page
        class="manage"
        open
        level=${this.level+1}
        width="780"
        icon="article"
        heading=${n("Manage filters")}
        @effwerk-close=${l=>{l.stopPropagation(),this.#t({manage:!1,confirmId:null})}}
      >
        <effwerk-table-card ?blank=${!e.length}>
          <effwerk-table
            variant="card"
            aria-label=${n("Saved filters")}
            page-size="0"
            empty-text=${n("No saved filters yet")}
            .columns=${u}
            .rows=${e}
            .cell=${(l,a)=>l.key==="summary"?this.#u(a.conditions)||y:l.key!=="updatedAt"?a.name:a.id===i?o`<span style="color: var(--effwerk-red); white-space: nowrap">${a.id===s?n("Deleting…"):n("Delete this filter?")}</span>`:x(a.updatedAt)}
            .rowActions=${l=>l.id===i?o`
                    <effwerk-round-button color="red" icon="check" label=${n("Confirm deletion")} ?disabled=${!!s} @click=${()=>this.#S(l.id)}></effwerk-round-button>
                    <effwerk-round-button color="grey" icon="close" label=${n("Cancel")} ?disabled=${!!s} @click=${()=>this.#t({confirmId:null})}></effwerk-round-button>
                  `:o`
                    <effwerk-icon-button icon="edit" label=${n("Rename")} ?disabled=${!!s} @click=${()=>this.#m({mode:"rename",preset:l})}></effwerk-icon-button>
                    <effwerk-icon-button icon="delete" label=${n("Delete")} ?disabled=${!!s} @click=${()=>this.#t({confirmId:l.id,removeError:null})}></effwerk-icon-button>
                  `}
          ></effwerk-table>
        </effwerk-table-card>
        ${r?o`<p class="error" role="alert">${r}</p>`:""}
      </effwerk-page>
    `}#A(){const{naming:e,nameRound:t,nameBusy:i,nameResult:s}=this.#e;if(!e)return h;const r=e.mode==="rename",u=this.level+(r?2:1),l=r?"":this.#u(this.#i());return o`
      <effwerk-page
        class="naming"
        open
        level=${u}
        width="420"
        icon=${r?"edit_document":"add_box_24"}
        heading=${r?n("Rename filter"):n("Save filter")}
        @effwerk-close=${a=>{a.stopPropagation(),this.#t({naming:null})}}
        @effwerk-input=${a=>a.stopPropagation()}
        @effwerk-change=${a=>a.stopPropagation()}
      >
        <effwerk-form
          submit-label=${n("Save")}
          enter-submit
          ?submitting=${i}
          .result=${s}
          .pristineKey=${t}
          @effwerk-form-submit=${a=>this.#x(a)}
        >
          <effwerk-input
            name="name"
            label=${n("Name")}
            required
            placeholder=${n("Give this set of conditions a name")}
            .value=${r?e.preset.name:""}
          ></effwerk-input>
          ${l?o`<p class="summary">${n("Includes: @{summary}",{summary:l})}</p>`:""}
        </effwerk-form>
      </effwerk-page>
    `}connectedCallback(){super.connectedCallback(),C(this)}disconnectedCallback(){super.disconnectedCallback(),A(this)}render(){const e=this.#s(),t=e&&f(this.#i(),e.conditions)?n("Apply: @{name}",{name:e.name}):n("Start filtering");return o`
      <effwerk-page
        class="main"
        ?open=${this.open}
        level=${this.level}
        width=${this.width}
        icon=${this.icon}
        heading=${this.heading||n("Filter")}
        .menu=${this.#$()}
        @effwerk-close=${i=>{i.stopPropagation(),this.#w()}}
        @effwerk-menu=${i=>this.#y(i)}
      >
        ${this.#E()}
        <slot></slot>
        ${this.#e.updateError?o`<p class="error" role="alert">${this.#e.updateError}</p>`:""}
        <div class="actions">
          <effwerk-button color="green" @click=${()=>this.#k()}>${t}</effwerk-button>
          <effwerk-button color="grey" @click=${()=>this.#b()}>${n("Reset")}</effwerk-button>
        </div>
      </effwerk-page>
      ${this.savable?o`${this.#C()}${this.#A()}`:""}
    `}}customElements.get("effwerk-filter-panel")||customElements.define("effwerk-filter-panel",c);export{c as EffwerkFilterPanel};
