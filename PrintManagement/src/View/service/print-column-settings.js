/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import{LitElement as w,css as g,html as a,keyed as $,nothing as h}from"../lit.js";import{tokens as v}from"../components/theme.js";import{stateChanged as c}from"../utils/state.js";import{subscribe as y,unsubscribe as x}from"../utils/i18n.js";import*as f from"./api.js";import{TableView as C}from"./tableview.js";import{CARD_HEAD_ROLES as E,arrangeColumns as S,cardColumns as P,compactOf as A,isCardHead as p,isRequired as D,prefOf as d,save as F}from"./columnprefs.js";import"../components/effwerk-page.js";import"../components/effwerk-form.js";import"../components/effwerk-fieldset.js";import"../components/effwerk-readout.js";import"../components/effwerk-checkbox.js";import"../components/effwerk-select.js";import"../components/effwerk-sort-list.js";import"../components/effwerk-table-card.js";import"../components/effwerk-table.js";function _(u,t,e){const r=u?u(t,e,{stacked:!0}):e?.[t.key];return r==null?"":String(typeof r=="string"||typeof r=="number"?r:e?.[t.key]??"")}class K extends w{static properties={module:{attribute:!1},table:{attribute:!1},view:{attribute:!1},pref:{attribute:!1},choices:{attribute:!1},sample:{attribute:!1},cell:{attribute:!1},texts:{attribute:!1}};static styles=[v,g`
      :host {
        display: contents;
      }

      /* 说明文字不撑宽面板：自己不占宽、铺满别的内容撑出来的宽，长句子在里面折行 */
      .muted {
        width: 0;
        min-width: 100%;
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }

      effwerk-select {
        --effwerk-select-height: 38px;
      }
    `];#n=new C(this,"print.columns.preview",{fixed:"card"});#h=[];get#t(){return this.#h}set#t(t){const e=this.#h;this.#h=t,c(this,"#shown",e,t)}#c=null;get#s(){return this.#c}set#s(t){const e=this.#c;this.#c=t,c(this,"#result",e,t)}#f=!0;get#e(){return this.#f}set#e(t){const e=this.#f;this.#f=t,c(this,"#compact",e,t)}#u=!0;#m=!1;get#i(){return this.#m}set#i(t){const e=this.#m;this.#m=t,c(this,"#busy",e,t)}#r=[];#p=f.submission();#l=null;#b=!1;constructor(){super(),this.module="",this.table="",this.view="list",this.pref=null,this.choices=[],this.sample=null,this.cell=null,this.texts={}}connectedCallback(){super.connectedCallback(),y(this)}disconnectedCallback(){super.disconnectedCallback(),x(this)}willUpdate(){this.#b||(this.#b=!0,this.#w(this.pref))}get#o(){return this.view==="card"}#a(){return this.#o?this.choices.filter(t=>!p(t)):this.choices}#k(t){return S(this.#a(),t).filter(e=>e.visible).map(e=>e.column)}#w(t){const e=this.#k(t);this.#r=e,this.#t=e,this.#u=A(t),this.#e=this.#u}#v(){const t=d(this.#t,this.#a());return this.#o&&!this.#e?{...t,compact:!1}:t}#d(t){this.#s=null,this.#t=t}#y(){return this.#u&&this.#k(null).map(t=>t.key).join()===this.#r.map(t=>t.key).join()}async#g(t){if(this.#i)return;const e=this.texts,r=JSON.stringify(t);this.#l!==null&&this.#l!==r&&this.#p.fresh(),this.#l=r,this.#i=!0,this.#s=null;try{const i=await F(this.module,this.table,this.view,t,this.#p.key);this.#$(),this.#w(i);const n=this.#o?e.resetFieldsDone:e.resetColumnsDone;this.#s={text:t===null?n:e.saved,ok:!0},this.dispatchEvent(new CustomEvent("print-columns-change",{detail:{view:this.view,pref:i},bubbles:!0,composed:!0}))}catch(i){if(i instanceof f.ApiError&&i.status>=400&&i.status<500&&this.#$(),i instanceof f.ApiError&&(i.status===401||i.code===40102))return;this.#s={text:i instanceof f.ApiError&&i.unknown?e.unknown:i?.message??e.failed,ok:!1}}finally{this.#i=!1}}#$(){this.#p.fresh(),this.#l=null}#x(){this.dispatchEvent(new CustomEvent("print-columns-close",{bubbles:!0,composed:!0}))}#C(){if(!this.sample)return h;const t=this.texts,e=P(this.choices,d(this.#t,this.#a()));return a`
      <effwerk-table-card label=${t.cardPreview}>
        <effwerk-table
          variant="card"
          data-view=${this.#n.name}
          stack=${this.#n.stack}
          aria-label=${t.cardPreview}
          ?stack-compact=${this.#e}
          .columns=${e}
          .rows=${[this.sample]}
          .cell=${this.cell}
        ></effwerk-table>
        ${this.#n.button()}
      </effwerk-table-card>
    `}#E(){const t=this.texts,e=this.choices.filter(p),r=E.map(l=>e.find(m=>m.stack===l)).filter(Boolean),i={title:t.roleTitle,sub:t.roleSub,tag:t.roleTag,key:t.roleKey},n=this.sample;return a`
      <effwerk-fieldset label=${t.cardHeader} columns="2">
        ${r.map(l=>a`<effwerk-readout label=${i[l.stack]} hint=${l.label} .value=${n?_(this.cell,l,n):""}></effwerk-readout>`)}
      </effwerk-fieldset>
    `}render(){const t=this.texts,e=this.#o,r=this.#y()?[]:[e?{value:"reset",label:t.resetFields,confirm:t.resetFieldsAsk,confirmColor:"green"}:{value:"reset",label:t.resetColumns,confirm:t.resetColumnsAsk,confirmColor:"green"}],i=this.#a(),n=new Set(this.#t.map(s=>s.key)),l=i.filter(s=>!n.has(s.key)),m=this.#t.map(s=>({key:s.key,column:s,fixed:!!s.fixed,required:D(s)})),b=e?this.#e?t.helpCompact:t.helpCard:t.helpList;return a`
      <effwerk-page
        open
        fit
        width="440"
        icon="/icons/view_column.svg"
        heading=${e?t.cardFields:t.listColumns}
        .menu=${r}
        @effwerk-menu=${s=>{s.stopPropagation(),s.detail.value==="reset"&&this.#g(null)}}
        @effwerk-close=${s=>{s.target===s.currentTarget&&(s.stopPropagation(),this.#x())}}
      >
        ${$(this.#r,a`
          <effwerk-form
            floating
            submit-label=${t.save}
            submitting-label=${t.saving}
            ?submitting=${this.#i}
            .result=${this.#s}
            .pristineKey=${this.#r}
            .extra=${this.#t.map(s=>s.key).join()+(this.#e?"|compact":"")}
            @effwerk-form-submit=${s=>{s.stopPropagation(),this.#g(this.#v())}}
          >
            ${e?this.#C():h}
            <p class="muted">${b}</p>
            ${e?a`<effwerk-fieldset inline>
                  <effwerk-checkbox
                    label=${t.compact}
                    ?disabled=${this.#i}
                    .checked=${this.#e}
                    @effwerk-change=${s=>{s.stopPropagation(),this.#s=null,this.#e=s.detail.checked}}
                  ></effwerk-checkbox>
                </effwerk-fieldset>`:h}
            ${e?this.#E():h}
            <effwerk-sort-list
              label=${e?this.#e?t.inSummary:t.inCard:t.shown}
              .columns=${[{key:"name",label:e?t.field:t.column}]}
              .items=${m}
              .cell=${(s,o)=>o.column.label}
              .removeMessage=${s=>t.remove(s.column.label)}
              @effwerk-reorder=${s=>{s.stopPropagation(),this.#d(s.detail.items.map(o=>o.column))}}
              @effwerk-remove=${s=>{s.stopPropagation(),this.#d(s.detail.items.map(o=>o.column))}}
            >
              ${l.length?a`<effwerk-select
                    slot="action"
                    icon="/icons/add_2.svg"
                    placeholder=""
                    aria-label=${e?t.addField:t.addColumn}
                    .options=${l.map(s=>({value:s.key,label:s.label}))}
                    .value=${""}
                    @effwerk-change=${s=>{s.stopPropagation();const o=l.find(k=>k.key===s.detail.value);o&&this.#d([...this.#t,o]),s.target.value=""}}
                  ></effwerk-select>`:h}
            </effwerk-sort-list>
          </effwerk-form>
        `)}
      </effwerk-page>
    `}}customElements.get("print-column-settings")||customElements.define("print-column-settings",K);export{K as PrintColumnSettings};
