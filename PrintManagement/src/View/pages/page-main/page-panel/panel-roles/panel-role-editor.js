/*! © 2026 effwerk · build 37e920888d3e89d2 */
import{LitElement as g,html as a,css as y,nothing as h,keyed as w,staticHtml as k,unsafeStatic as m}from"../../../../lit.js";import{tokens as b}from"../../../../components/theme.js";import{stateChanged as o}from"../../../../utils/state.js";import{keepScroll as $}from"../../../../utils/keepscroll.js";import*as d from"../../../../service/api.js";import*as v from"../../../../service/loader.js";import*as c from"../../../../service/router.js";import*as x from"../../../../service/session.js";import*as p from"../../../../service/toast.js";import*as f from"./rolesapi.js";import*as S from"../permrequires.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-form.js";import"../../../../components/effwerk-input.js";import"../../../../components/effwerk-button.js";import"../../../../components/effwerk-fieldset.js";import"../panel-perm-list.js";import{T as i,subscribe as K,unsubscribe as E}from"../../../../utils/i18n.js";class M extends g{static properties={roleKey:{attribute:!1},role:{attribute:!1},perms:{attribute:!1}};static styles=[b,y`
      :host {
        display: contents;
      }

      /* 区块叠的那一层（画在本面板外面）：不占布局 */
      .ext-layer {
        display: contents;
      }

      /* 面板里的竖向间距由 effwerk-page 的 .content gap（15）给：这里不再写 margin（写了就是 15 + 15） */

      /* 本次修改：自己画的小方框（RULES §4 版式第 7 条：自己给竖排 flex + gap），按钮按自己的宽度；
         「新增 N 项：…」随勾选变长，不报自己的内容宽（inline-size 包含，同 panel-perm-list），宽度由面板定、长句换行 */
      .changes {
        contain: inline-size;
        display: flex;
        flex-direction: column;
        gap: 6px;
        padding: 12px 15px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 20px;
      }

      .changes .title {
        font-weight: 500;
      }

      .changes .add {
        color: var(--effwerk-green);
      }

      .changes .remove {
        color: var(--effwerk-red);
      }

      .changes effwerk-button {
        align-self: flex-start;
      }

      .muted {
        margin: 0;
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }
    `];#h=new Set;get#e(){return this.#h}set#e(e){const t=this.#h;this.#h=e,o(this,"#checked",t,e)}#d=null;get#s(){return this.#d}set#s(e){const t=this.#d;this.#d=e,o(this,"#result",t,e)}#c={};get#l(){return this.#c}set#l(e){const t=this.#c;this.#c=e,o(this,"#fields",t,e)}#f=!1;get#t(){return this.#f}set#t(e){const t=this.#f;this.#f=e,o(this,"#busy",t,e)}#u=!1;get#a(){return this.#u}set#a(e){const t=this.#u;this.#u=e,o(this,"#deleting",t,e)}#v=null;#p=0;get#m(){return this.#p}set#m(e){const t=this.#p;this.#p=e,o(this,"#round",t,e)}#o=null;#g=[];get#n(){return this.#g}set#n(e){const t=this.#g;this.#g=e,o(this,"#inline",t,e)}#x=!1;#y=new Map;get#i(){return this.#y}set#i(e){const t=this.#y;this.#y=e,o(this,"#staged",t,e)}#w=new Map;get#r(){return this.#w}set#r(e){const t=this.#w;this.#w=e,o(this,"#layers",t,e)}constructor(){super(),this.roleKey=null,this.role=null,this.perms=[],this.addEventListener("effwerk-close",e=>{e.stopPropagation(),!e.composedPath().some(t=>t.classList?.contains("ext-inline")||t.classList?.contains("ext-layer"))&&this.#b()})}willUpdate(e){e.has("roleKey")&&(this.#k=!1,this.#s=null,this.#l={},this.#o=null,this.#i=new Map,this.#r=new Map),e.has("roleKey")&&this.roleKey&&this.roleKey!=="new"&&this.roleKey!=="ADMIN"&&this.#A(),(e.has("roleKey")||e.has("role"))&&(this.#e=new Set(this.role?.perms??[])),this.roleKey!=="new"&&!this.role&&this.perms.length&&(p.warn(i("This role does not exist or has been deleted")),this.#b())}#k=!1;#b(){this.#k||(this.#k=!0,c.closeTo(c.withQuery(null,{panelRole:null})))}#M(){const e=new Set(this.role?.perms??[]),t=this.perms.map(s=>s.perm);return{added:t.filter(s=>this.#e.has(s)&&!e.has(s)),removed:t.filter(s=>e.has(s)&&!this.#e.has(s))}}#S(e){const t=new Map(this.perms.map(s=>[s.perm,s.label??s.perm]));return e.map(s=>t.get(s)??s).join(i(", "))}#P(){const e=new Set(this.role?.perms??[]);return e.size!==this.#e.size||[...this.#e].some(t=>!e.has(t))}async#T(e){if(e.stopPropagation(),this.#t)return;const{label:t}=e.detail.values,s=this.roleKey==="new";this.#t=!0,this.#s=null,this.#l={},this.#o=t??null;let r=!1;try{if(s){const n=await f.create({label:t});p.info(i("The role has been created")),await this.#$(),c.replace(c.withQuery(null,{panelRole:n.key}));return}const l=t!==void 0&&t.trim()!==this.role.label;this.roleKey!=="ADMIN"&&this.#P()?await f.setPerms(this.roleKey,{perms:[...this.#e],...l?{label:t.trim()}:{}}):l&&await f.rename(this.roleKey,t.trim()),await this.#N(),this.#o=null,this.#s={text:i("Saved"),ok:!0},this.#$()}catch(l){r=!0,this.#E(l)}finally{this.#t=!1,r||($(this.renderRoot.querySelector("effwerk-form")),this.#m+=1)}}async#A(){if(this.#x)return;this.#x=!0;const e=x.accountPanels().filter(s=>s.under&&s.roles),t=await Promise.all(e.map(s=>v.load(s.entry).then(()=>s,r=>(d.reportError(r),null))));this.#n=t.filter(Boolean)}#R(e,t){t.stopPropagation();const{state:s,dirty:r}=t.detail??{},l=new Map(this.#i);l.set(e,{state:s,dirty:!!r,ver:(this.#i.get(e)?.ver??0)+1}),this.#i=l,this.#s=null}#K(e,t){t.stopPropagation();const s=new Map(this.#r);t.detail?.template?s.set(e,t.detail.template):s.delete(e),this.#r=s}#C(){return[...this.#i].filter(([,e])=>e.dirty).map(([e,t])=>`${e}:${t.ver}`).join(",")}#D(){return new Set(this.#n.filter(e=>this.#i.get(e.key)?.dirty).map(e=>e.under))}#L(){if(this.roleKey==="new"||this.roleKey==="ADMIN"||!this.role)return{};const e={key:this.role.key,label:this.role.label,perms:[...this.#e]},t={};for(const s of this.#n){const r=n=>k`<${m(s.tag)}
        class="ext-inline"
        data-ext=${s.key}
        .role=${e}
        .has=${n}
        .state=${this.#i.get(s.key)?.state}
        ?disabled=${this.#t}
        @panel-user-ext-change=${u=>this.#R(s.key,u)}
        @panel-user-ext-layer=${u=>this.#K(s.key,u)}
      ></${m(s.tag)}>`,l=t[s.under];t[s.under]=l?n=>a`${l(n)}${r(n)}`:r}return t}async#N(){for(const e of this.#n){const t=this.#i.get(e.key);if(!t?.dirty)continue;await customElements.get(e.tag).saveRole(this.roleKey,t.state);const s=new Map(this.#i);s.delete(e.key),this.#i=s}}#E(e){if(!(e instanceof d.ApiError)){this.#s={text:e?.message??i("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#s={text:i("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40001){const t=d.serverErrors(e,[{key:"label",label:i("Name")}]);this.#l=t.fields,this.#s=t.result;return}this.#s={text:e.message,ok:!1}}}#$(){const e={reloaded:Promise.resolve()};return this.dispatchEvent(new CustomEvent("panel-roles-changed",{detail:e,bubbles:!0,composed:!0})),e.reloaded}async#z(e){if(e.stopPropagation(),!(e.detail.value!=="delete"||this.#t)){this.#t=!0,this.#a=!0;try{await f.remove(this.roleKey),p.info(i("The role has been deleted")),this.#$(),this.#b()}catch(t){t instanceof d.ApiError&&t.status===404?this.#s={text:i("The previous submission may have succeeded, please refresh to check"),ok:!1}:this.#E(t)}finally{this.#t=!1,this.#a=!1}}}connectedCallback(){super.connectedCallback(),K(this)}disconnectedCallback(){super.disconnectedCallback(),E(this)}render(){const e=this.roleKey==="new",t=this.role,s=e?i("New role"):i("Role · @{name}",{name:t?.label??""}),r=e||!!t;return a`
      <effwerk-page open level="2" width=${e?400:600} icon=${e?"/icons/add_box_24.svg":"/icons/article.svg"} heading=${s} .menu=${r?this.#I(e):[]} @effwerk-menu=${this.#z}>
        ${r?this.#q(e,t):h}
      </effwerk-page>
      ${this.#r.size?a`<div class="ext-layer">${[...this.#r.values()]}</div>`:h}
    `}#I(e){const t=this.roleKey==="ADMIN";return e||t?[]:[this.#a?{value:"delete",label:i("Deleting…"),disabled:!0}:{value:"delete",label:i("Delete"),confirm:i("Delete this role?"),disabled:this.#t}]}#q(e,t){const s=this.roleKey==="ADMIN",{added:r,removed:l}=e||s?{added:[],removed:[]}:this.#M();return a`
        ${w(this.#m,a`
          <effwerk-form floating submit-label=${e?i("Create role"):i("Save")} ?submitting=${this.#t} .result=${this.#s} .pristineKey=${t} .extra=${[...this.#e].sort().join(",")+"|"+this.#C()} @effwerk-form-submit=${this.#T}>
            <effwerk-fieldset columns=${e?1:2}>
              <effwerk-input name="label" label=${i("Name")} required .value=${this.#o??t?.label??""} .error=${this.#l.label??""}></effwerk-input>
            </effwerk-fieldset>
            ${s?a`<p class="muted">${i("Administrators always have all permissions.")}</p>`:h}
            ${e?h:a`<panel-perm-list
                  .groups=${S.groupsFromList(this.perms)}
                  .checked=${this.#e}
                  .extras=${this.#L()}
                  .unsaved=${this.#D()}
                  .open=${this.#v}
                  @panel-perm-open=${n=>this.#v=n.detail.open}
                  .level=${3}
                  @panel-user-ext-layer=${n=>this.#K("perm-pick",n)}
                  ?all=${s}
                  ?disabled=${this.#t}
                  @panel-perm-change=${n=>{n.stopPropagation(),this.#e=n.detail.checked}}
                ></panel-perm-list>`}
            ${r.length||l.length?a`<div class="changes" role="status">
                  <div class="title">${i("Unsaved changes")}</div>
                  ${r.length?a`<div class="add">${i("Added @{n}: @{names}",{n:r.length,names:this.#S(r)})}</div>`:h}
                  ${l.length?a`<div class="remove">${i("Removed @{n}: @{names}",{n:l.length,names:this.#S(l)})}</div>`:h}
                  <div class="muted">${i("Takes effect on save; open pages of @{n} account with this role update automatically.",{n:t.users,plural:"Takes effect on save; open pages of @{n} accounts with this role update automatically."})}</div>
                  <effwerk-button color="outline" ?disabled=${this.#t} @click=${()=>this.#e=new Set(t.perms)}>${i("Undo these changes")}</effwerk-button>
                </div>`:h}
          </effwerk-form>
        `)}
    `}}customElements.get("panel-role-editor")||customElements.define("panel-role-editor",M);export{M as PanelRoleEditor};
