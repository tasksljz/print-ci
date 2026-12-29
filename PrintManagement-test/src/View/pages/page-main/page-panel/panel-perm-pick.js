/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as f,html as r,css as p,nothing as m}from"../../../lit.js";import{tokens as k}from"../../../components/theme.js";import{stateChanged as n}from"../../../utils/state.js";import{T as l,locale as b,subscribe as u,unsubscribe as g}from"../../../utils/i18n.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-form.js";import"../../../components/effwerk-table-card.js";import{EffwerkTable as w}from"../../../components/effwerk-table.js";import"../../../components/effwerk-filter.js";const a=[20,50,100];class $ extends f{static properties={heading:{attribute:!1},modules:{attribute:!1},selected:{attribute:!1},locked:{attribute:!1},level:{type:Number}};static styles=[k,p`
      :host {
        display: contents;
      }

      .muted {
        margin: 0;
        contain: inline-size;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }
    `];#s=new Set;get#e(){return this.#s}set#e(t){const s=this.#s;this.#s=t,n(this,"#pick",s,t)}#l={q:"",only:!1};get#t(){return this.#l}set#t(t){const s=this.#l;this.#l=t,n(this,"#filter",s,t)}#i=w.rememberedPageSize(a)??a[0];constructor(){super(),this.heading="",this.modules=[],this.selected=new Set,this.locked=new Set,this.level=2}connectedCallback(){super.connectedCallback(),u(this)}disconnectedCallback(){super.disconnectedCallback(),g(this)}willUpdate(t){t.has("selected")&&(this.#e=new Set(this.selected))}#a(t){t.stopPropagation();const s=new Set(this.#e);for(const i of t.detail.keys)t.detail.checked?s.add(i):this.locked.has(i)||s.delete(i);this.#e=s}#o(t,s){this.dispatchEvent(new CustomEvent(t,{detail:s,bubbles:!0,composed:!0}))}#r=(t,s)=>t.key==="role"?s.role?l("Yes"):"":s.label;render(){const t=this.#t,s=t.q.trim().toLowerCase(),i=new Intl.Collator(b()),o=this.modules.map(e=>({id:e.module,label:e.label,sublabel:e.sublabel??"",role:this.locked.has(e.module)})).sort((e,d)=>i.compare(e.label,d.label)).filter(e=>(!s||e.label.toLowerCase().includes(s)||e.sublabel.toLowerCase().includes(s))&&(!t.only||this.#e.has(e.id))),c=[{key:"label",label:this.heading,width:"1fr",subText:e=>e.sublabel},...this.locked.size?[{key:"role",label:l("Via role"),width:"110px",align:"center"}]:[]],h=this.modules.map(e=>e.module).filter(e=>this.#e.has(e)).join(",");return r`
      <effwerk-page open level=${this.level} width="600" icon="/icons/article.svg" heading=${this.heading}
        @effwerk-close=${e=>{e.stopPropagation(),this.#o("panel-perm-pick-close")}}>
        ${this.locked.size?r`<p class="muted">${l("Items given by the role are changed in the role.")}</p>`:m}
        <effwerk-table-card flat>
          <effwerk-filter
            slot="head"
            no-panel
            searchable
            count=${o.length}
            .search=${t.q}
            .toggles=${[{key:"only",label:l("Only ticked"),checked:t.only}]}
            @effwerk-toggle=${e=>{e.stopPropagation(),this.#t={...this.#t,only:e.detail.checked}}}
            @effwerk-search=${e=>{e.stopPropagation(),this.#t={...this.#t,q:e.detail.value??""}}}
          ></effwerk-filter>
          <effwerk-table
            variant="card"
            aria-label=${this.heading}
            selection-mode="check"
            .selected=${o.filter(e=>this.#e.has(e.id)).map(e=>e.id)}
            page-size=${this.#i}
            .pageSizes=${a}
            .columns=${c}
            .rows=${o}
            .cell=${this.#r}
            empty-text=${t.q||t.only?l("No matching modules"):l("No modules")}
            ?clear-filters=${!!(t.q||t.only)}
            @effwerk-clear-filters=${e=>{e.stopPropagation(),this.#t={q:"",only:!1}}}
            @effwerk-selection-change=${e=>this.#a(e)}
            @effwerk-page-change=${e=>{e.stopPropagation(),this.#i=e.detail.pageSize}}
          ></effwerk-table>
        </effwerk-table-card>
        <!-- 表格不放进表单：表单只按 extra（勾着的模块）判断改没改 -->
        <effwerk-form
          floating
          submit-label=${l("OK")}
          .pristineKey=${this.selected}
          .extra=${h}
          @effwerk-form-submit=${e=>{e.stopPropagation(),this.#o("panel-perm-pick",{selected:new Set(this.#e)})}}
        ></effwerk-form>
      </effwerk-page>
    `}}customElements.get("panel-perm-pick")||customElements.define("panel-perm-pick",$);export{$ as PanelPermPick};
