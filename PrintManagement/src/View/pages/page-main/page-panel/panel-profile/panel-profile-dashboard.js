/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as A,html as c,css as E,nothing as u,keyed as k}from"../../../../lit.js";import{tokens as x}from"../../../../components/theme.js";import{stateChanged as d}from"../../../../utils/state.js";import{Lifetime as C}from"../../../../utils/lifetime.js";import{keepScroll as L}from"../../../../utils/keepscroll.js";import*as o from"../../../../service/api.js";import*as $ from"../../../../service/router.js";import*as a from"../../../../service/session.js";import*as w from"../../dashboardapi.js";import{chartCandidates as T,remaining as P,resolve as m,shortcutCandidates as R,tileCandidates as M}from"../../dashboardlayout.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-form.js";import"../../../../components/effwerk-sort-list.js";import"../../../../components/effwerk-select.js";import{T as s,subscribe as O,unsubscribe as _}from"../../../../utils/i18n.js";const N=20,D=30,I=6,p=r=>a.labelOf(r.item),y=r=>r.moduleItem?a.labelOf(r.moduleItem):r.module;class X extends A{static styles=[x,E`
      :host {
        display: contents;
      }

      /* 「添加」下拉放在清单框里、表头上面（effwerk-sort-list 的 action 槽），只有添加图标和 ⌃⌄、不写字
         （选了就加进清单、又回到空）。一行只有它一个：宽度随内容（自动宽度，RULES §4 版式第 9 条），高 38（工具条那一档） */
      effwerk-select {
        --effwerk-select-height: 38px;
      }
    `];#o=null;get#e(){return this.#o}set#e(t){const e=this.#o;this.#o=t,d(this,"#pref",e,t)}#a={shortcuts:[],tiles:[],charts:[]};get#t(){return this.#a}set#t(t){const e=this.#a;this.#a=t,d(this,"#draft",e,t)}#l=!1;get#s(){return this.#l}set#s(t){const e=this.#l;this.#l=t,d(this,"#busy",e,t)}#n=null;get#i(){return this.#n}set#i(t){const e=this.#n;this.#n=t,d(this,"#result",e,t)}#h=o.submission();#f=!1;constructor(){super(),this.addEventListener("effwerk-form-submit",t=>t.stopPropagation()),this.addEventListener("effwerk-close",t=>{t.stopPropagation(),this.#p()})}#c=new C;connectedCallback(){super.connectedCallback(),this.#c.start(),O(this),this.#m()}disconnectedCallback(){super.disconnectedCallback(),this.#c.stop(),_(this)}#r(){const t=a.dashboard();return{shortcuts:R(a.modules(),t.shortcuts),tiles:M(t.tiles,a.modules()),charts:T(t.charts,a.modules())}}#u(t){const e=this.#r();this.#e=t,this.#t={shortcuts:m(t.shortcuts,e.shortcuts),tiles:m(t.tiles,e.tiles),charts:m(t.charts??null,e.charts)}}async#m(){try{this.#u(await w.get({signal:this.#c.signal}))}catch(t){if(t?.name==="AbortError")return;o.reportError(t),this.#e||this.#p()}}#p(){this.#f||(this.#f=!0,$.closeTo($.withQuery(null,{panelDashboard:null})))}async#b(t){if(!this.#s){this.#s=!0,this.#i=null;try{const e=await w.save({version:this.#e.version,...t},this.#h.key);this.#h.fresh(),L(this.renderRoot.querySelector("effwerk-form")),this.#u(e),this.#i={text:s("Saved"),ok:!0}}catch(e){e instanceof o.ApiError&&e.unknown?this.#i={text:s("The result is unknown, please refresh to check"),ok:!1}:(e instanceof o.ApiError&&e.status>=400&&e.status<500&&this.#h.fresh(),e instanceof o.ApiError&&e.code===40901?(this.#i={text:s("The dashboard settings were changed elsewhere and have been reloaded, please try again"),ok:!1},this.#m()):e instanceof o.ApiError&&(e.status===401||e.code===40102)||(this.#i={text:e?.message??s("The operation failed"),ok:!1}))}finally{this.#s=!1}}}#$(t){t.stopPropagation(),this.#b(this.#g())}#w(t){t.stopPropagation(),t.detail.value==="reset"&&this.#b({shortcuts:null,tiles:null,charts:null})}#g(){return{shortcuts:this.#t.shortcuts.map(t=>t.ref),tiles:this.#t.tiles.map(t=>t.ref),charts:this.#t.charts.map(t=>t.ref)}}#k(t,e){this.#t={...this.#t,[t]:e}}#y(t,e){e.stopPropagation();const l=this.#r()[t].find(f=>f.ref===e.detail.value);l&&this.#k(t,[...this.#t[t],l])}#d(t,{label:e,addLabel:l,empty:f,max:v}){const n=this.#t[t],b=P(this.#r()[t],n),S=[{key:"name",label:s("Name")},{key:"module",label:s("Module")}],g=i=>{i.stopPropagation(),this.#k(t,i.detail.items.map(h=>h.candidate))};return c`
      <effwerk-sort-list
        label=${e}
        empty-text=${f}
        .columns=${S}
        .items=${n.map(i=>({key:i.ref,candidate:i}))}
        .cell=${(i,h)=>i.key==="name"?p(h.candidate):y(h.candidate)}
        .removeMessage=${i=>s('Delete "@{name}"?',{name:p(i.candidate)})}
        ?inert=${this.#s}
        @effwerk-reorder=${g}
        @effwerk-remove=${g}
      >
      ${b.length&&n.length<v?k(`${t}:${n.length}`,c`<effwerk-select
            slot="action"
            icon="/icons/add_2.svg"
            placeholder=""
            aria-label=${l}
            .options=${b.map(i=>({value:i.ref,label:p(i),sublabel:y(i)}))}
            .value=${""}
            ?disabled=${this.#s}
            @effwerk-change=${i=>this.#y(t,i)}
          ></effwerk-select>`):u}
      </effwerk-sort-list>
    `}render(){const t=s("Set up dashboard"),e=this.#r().charts.length>0||this.#t.charts.length>0;return c`
      <effwerk-page
        open
        level="1"
        width="620"
        icon="/icons/settings_24.svg"
        heading=${t}
        .menu=${this.#e?[{value:"reset",label:s("Restore default"),confirm:e?s("Restore the default shortcuts, figures and charts?"):s("Restore the default shortcuts and figures?")}]:[]}
        @effwerk-menu=${this.#w}
      >
        ${this.#e?k(this.#e.version,c`
          <effwerk-form floating submit-label=${s("Save")} ?submitting=${this.#s} .result=${this.#i} .extra=${this.#g()} .pristineKey=${this.#e.version} @effwerk-form-submit=${this.#$}>
            ${this.#d("shortcuts",{label:s("Shortcuts"),addLabel:s("Add a shortcut"),empty:s("No shortcuts"),max:N})}
            ${this.#d("tiles",{label:s("Figures"),addLabel:s("Add a figure"),empty:s("No figures"),max:D})}
            ${e?this.#d("charts",{label:s("Charts"),addLabel:s("Add a chart"),empty:s("No charts"),max:I}):u}
          </effwerk-form>
        `):u}
      </effwerk-page>
    `}}customElements.get("panel-profile-dashboard")||customElements.define("panel-profile-dashboard",X);export{X as PanelProfileDashboard};
