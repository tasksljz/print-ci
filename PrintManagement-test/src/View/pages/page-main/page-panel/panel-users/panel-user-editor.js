/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as E,html as a,css as D,nothing as o,keyed as k,staticHtml as y,unsafeStatic as w}from"../../../../lit.js";import{tokens as P}from"../../../../components/theme.js";import{stateChanged as h}from"../../../../utils/state.js";import{DASH as x,formatTimestamp as N}from"../../../../utils/format.js";import{Lifetime as A}from"../../../../utils/lifetime.js";import{keepScroll as I}from"../../../../utils/keepscroll.js";import*as m from"../../../../service/api.js";import*as v from"../../../../service/loader.js";import*as c from"../../../../service/router.js";import*as p from"../../../../service/session.js";import*as g from"../../../../service/toast.js";import*as f from"./usersapi.js";import*as b from"../permrequires.js";import"../../../../service/panel-action.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-form.js";import"../../../../components/effwerk-input.js";import"../../../../components/effwerk-select.js";import"../../../../components/effwerk-switch.js";import"../panel-perm-list.js";import"../panel-devices.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-button.js";import{T as i,subscribe as T,unsubscribe as R}from"../../../../utils/i18n.js";const U=8,S=()=>i("At least @{n} characters",{n:U}),q=$=>/^[^\s@]+@[^\s@]+$/.test(String($??"").trim().normalize("NFKC")),L=Object.freeze({active:()=>i("Active"),disabled:()=>i("Disabled")}),M=Object.freeze({reset:{heading:()=>i("Reset password"),icon:"/icons/lock_reset.svg",text:()=>i("Set a new password for this account; all its signed-in sessions will end."),button:()=>i("Reset password")}});class z extends E{static properties={userId:{attribute:!1},roles:{attribute:!1},admin:{type:Boolean},query:{attribute:!1}};static styles=[P,D`
      /* 状态值按含义上色：启用绿、停用红（--effwerk-input-color，组件库修订（六十三）；label 不变） */
      .status.active {
        --effwerk-input-color: var(--effwerk-green);
      }

      .status.disabled {
        --effwerk-input-color: var(--effwerk-red);
      }

      :host {
        display: contents;
      }

      /* 数据权限范围叠的那一层（组件交过来的模板）：不占位置，面板自己 fixed 定位 */
      .ext-layer {
        display: contents;
      }

      /* 面板里的竖向间距由 effwerk-page 的 .content gap（15）给：这里不再写 margin（写了就是 15 + 15） */

      /* 角色下拉独占一行，用**自动宽度**那一档（收起态随文字走，比铺满整行耐看）。
         宿主是 effwerk-page .content 的 flex 子项，默认会被 align-items: stretch 拉满，
         所以要 align-self: flex-start —— 否则收起态按内容宽、展开的浮层却按被拉满的宿主算
         （组件的 .panel 是 min-width: 100%），就成了「收起来很窄、点开铺满一行」。 */
      effwerk-select {
        align-self: flex-start;
        /* 表单里的下拉和输入框同高（RULES §4 版式第 9 条） */
        --effwerk-select-height: 42px;
      }

      /* 权限一组上面那行小结：「角色「编辑」授予 6 项」+ 附加 / 排除的个数 + 全部恢复（来历的颜色同 panel-perm-list 的标记） */
      .perm-summary {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        min-width: 0;
        color: var(--effwerk-text);
        font-size: 14px;
        line-height: 20px;
      }

      /* 恢复按钮放在最右；窄屏换行后靠左：前面一个零宽、会长的占位，一行放得下时它把按钮推到右边，
         放不下时按钮自己换到下一行的开头（占位留在上一行） */
      .perm-summary .push {
        flex: 1 0 0;
      }

      .perm-summary effwerk-button {
        --effwerk-button-font-size: 14px;
      }

      .chip {
        padding: 0 6px;
        border-radius: var(--effwerk-radius);
        font-size: 12px;
        line-height: 20px;
        white-space: nowrap;
      }

      .chip.extra {
        background: color-mix(in srgb, var(--effwerk-green) 14%, transparent);
        color: var(--effwerk-green);
      }

      .chip.excluded {
        background: color-mix(in srgb, var(--effwerk-red) 12%, transparent);
        color: var(--effwerk-red);
      }

      .muted {
        margin: 0; /* 「保存后立即生效…」这一行是 <p>：不要浏览器默认的上下外边距，间距只由表单的 gap 给（RULES §4 版式第 7 条） */
        color: var(--effwerk-text-muted);
        font-size: 13px;
        line-height: 20px;
      }

      /* 说明 + 字段 + 按钮的小方框：**里面的竖排间距要自己给**——effwerk-form 的宿主是 display: contents，
         它的字段、结果、按钮直接参与这个框的布局，而这里不是 effwerk-page 的 .content，没有那套 gap
         （effwerk-form 文件头：「摆在别处时外面给竖排 flex + gap」）。间距取 15，同面板里字段之间的节奏。 */
      .restore {
        display: flex;
        flex-direction: column;
        gap: 15px;
        padding: 15px;
        border: 1px solid var(--effwerk-border);
        border-radius: var(--effwerk-radius);
      }

      .restore {
        font-size: 13px;
        line-height: 20px;
      }

      /* 业务数据：一行一个区块，名字靠左、「设置」靠右（行距由分组框自己的 gap 给） */
      .ext-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        font-size: 14px;
        color: var(--effwerk-text);
      }

      /* 说明和字段铺满，按钮按自己的宽度（同 effwerk-page .content 里的样子） */
      .restore effwerk-button {
        align-self: flex-start;
      }
    `];#S=!1;get#p(){return this.#S}set#p(e){const t=this.#S;this.#S=e,h(this,"#failed",t,e)}#E=null;get#t(){return this.#E}set#t(e){const t=this.#E;this.#E=e,h(this,"#detail",t,e)}#D={role:"",extras:new Set,excluded:new Set};get#e(){return this.#D}set#e(e){const t=this.#D;this.#D=e,h(this,"#draft",t,e)}#P=new Map;get#o(){return this.#P}set#o(e){const t=this.#P;this.#P=e,h(this,"#grants",t,e)}#N=null;get#s(){return this.#N}set#s(e){const t=this.#N;this.#N=e,h(this,"#result",t,e)}#A={};get#a(){return this.#A}set#a(e){const t=this.#A;this.#A=e,h(this,"#fields",t,e)}#I=!1;get#i(){return this.#I}set#i(e){const t=this.#I;this.#I=e,h(this,"#busy",t,e)}#T=null;get#$(){return this.#T}set#$(e){const t=this.#T;this.#T=e,h(this,"#acting",t,e)}#R=null;get#m(){return this.#R}set#m(e){const t=this.#R;this.#R=e,h(this,"#deleted",t,e)}#U=!1;get#n(){return this.#U}set#n(e){const t=this.#U;this.#U=e,h(this,"#restore",t,e)}#q=null;get#h(){return this.#q}set#h(e){const t=this.#q;this.#q=e,h(this,"#action",t,e)}#L=null;get#w(){return this.#L}set#w(e){const t=this.#L;this.#L=e,h(this,"#ext",t,e)}#c=null;#M=[];get#u(){return this.#M}set#u(e){const t=this.#M;this.#M=e,h(this,"#inline",t,e)}#H=!1;#z=new Map;get#d(){return this.#z}set#d(e){const t=this.#z;this.#z=e,h(this,"#layers",t,e)}#C=new Map;get#r(){return this.#C}set#r(e){const t=this.#C;this.#C=e,h(this,"#staged",t,e)}#K=null;#O=0;get#f(){return this.#O}set#f(e){const t=this.#O;this.#O=e,h(this,"#round",t,e)}#j=0;#l={};constructor(){super(),this.userId=null,this.roles=[],this.admin=!1,this.addEventListener("effwerk-close",e=>{if(e.stopPropagation(),!e.composedPath().some(t=>t.classList?.contains("ext-inline")||t.classList?.contains("ext-layer"))){if(e.composedPath().some(t=>t.classList?.contains("ext-page"))){c.closeTo(c.withQuery(null,{panelUserExt:null}));return}this.#_()}})}willUpdate(e){e.has("userId")&&this.userId&&(this.#Q=!1,this.#Z(),this.#y()),(e.has("query")||e.has("userId"))&&this.#ee(),e.has("roles")&&this.#t?.isNew&&!this.#e.role&&(this.#e={...this.#e,role:this.roles.find(t=>t.key!=="ADMIN")?.key??this.roles[0]?.key??""},this.#t={...this.#t})}#Z(){this.#s=null,this.#l={},this.#a={},this.#m=null,this.#n=!1,this.#h=null,this.#r=new Map,this.#d=new Map}#k=null;#G(e=!1){return!this.admin||this.#o.size&&!e?Promise.resolve():(this.#k??=f.roles({signal:this.#v.signal}).then(t=>{this.#k=null,this.#o=new Map(t.roles.map(s=>[s.key,new Set(s.perms)]))},t=>{throw this.#k=null,t}),this.#k)}async#y(){const e=++this.#j;if(this.#G().catch(()=>{}),this.userId==="new"){this.#l={},this.#t={isNew:!0},this.#e={role:this.roles.find(t=>t.key!=="ADMIN")?.key??this.roles[0]?.key??"",extras:new Set,excluded:new Set};return}this.#t?.id!==this.userId&&(this.#t=null),this.#p=!1;try{const t=await f.detail(this.userId,{signal:this.#v.signal});if(e!==this.#j)return;this.#t=t,this.#e={role:t.role,extras:new Set(t.extraPerms??[]),excluded:new Set(t.excludedPerms??[])},t.admin||this.#se()}catch(t){if(e!==this.#j)return;if(t instanceof m.ApiError&&t.status===404){g.warn(i("This account does not exist or has been deleted")),this.#_();return}if(t?.name==="AbortError")return;this.#p=!0}}#ee(){const e=this.query?.get("panelUserExt")??null,t=e&&this.userId&&this.userId!=="new"?p.accountPanels().find(s=>s.key===e&&!s.under):null;if(e&&!t){this.#c=null,this.#w=null,c.replace(c.withQuery(null,{panelUserExt:null}));return}t?this.#c!==t.key&&this.#te(t):(this.#c=null,this.#w=null)}async#te(e){this.#c=e.key;try{await v.load(e.entry)}catch(t){this.#c===e.key&&m.reportError(t);return}this.#c===e.key&&(this.#w=e)}async#se(){if(this.#H)return;this.#H=!0;const e=p.accountPanels().filter(s=>s.under),t=await Promise.all(e.map(s=>v.load(s.entry).then(()=>s,r=>(m.reportError(r),null))));this.#u=t.filter(Boolean)}#ie(e,t){t.stopPropagation();const{state:s,dirty:r}=t.detail??{},n=new Map(this.#r);n.set(e,{state:s,dirty:!!r,ver:(this.#r.get(e)?.ver??0)+1}),this.#r=n,this.#s=null}#W(e,t){t.stopPropagation();const s=new Map(this.#d);t.detail?.template?s.set(e,t.detail.template):s.delete(e),this.#d=s}#V(){return[...this.#r].filter(([,e])=>e.dirty).map(([e,t])=>`${e}:${t.ver}`).join(",")}#re(){return new Set(this.#u.filter(e=>this.#r.get(e.key)?.dirty).map(e=>e.under))}#ne(e){const t={id:e.id,email:e.email,name:e.name,status:e.status,admin:!1,perms:[...this.#g()]},s={};for(const r of this.#u){const n=d=>y`<${w(r.tag)}
        class="ext-inline"
        data-ext=${r.key}
        .userId=${e.id}
        .account=${t}
        .has=${d}
        .state=${this.#r.get(r.key)?.state}
        ?disabled=${this.#i}
        @panel-user-ext-change=${l=>this.#ie(r.key,l)}
        @panel-user-ext-layer=${l=>this.#W(r.key,l)}
      ></${w(r.tag)}>`,u=s[r.under];s[r.under]=u?d=>a`${u(d)}${n(d)}`:n}return s}async#ae(e){for(const t of this.#u){const s=this.#r.get(t.key);if(!s?.dirty)continue;await customElements.get(t.tag).save(e,s.state);const r=new Map(this.#r);r.delete(t.key),this.#r=r}}#le(e){c.go(c.withQuery(null,{panelUserExt:e}))}#oe(e){const t=p.accountPanels().filter(s=>!s.under);return e.isNew||!t.length?o:a`<effwerk-fieldset label=${i("Business data")} columns="1">
      ${t.map(s=>a`<div class="ext-row"><span>${p.labelOf(s)}</span><effwerk-button color="outline" @click=${()=>this.#le(s.key)}>${i("Set up")}</effwerk-button></div>`)}
    </effwerk-fieldset>`}#he(e){const t=this.#w;if(!t||e.isNew||t.key!==this.query?.get("panelUserExt"))return o;const s={id:e.id,email:e.email,name:e.name,status:e.status,admin:e.admin===!0,...e.perms?{perms:[...e.perms]}:{}};return y`<${w(t.tag)} class="ext-page" .userId=${e.id} .account=${s}></${w(t.tag)}>`}#Q=!1;#_(){this.#Q||(this.#Q=!0,c.closeTo(c.withQuery(null,{panelUser:null,panelUserExt:null,panelUserDevices:null})))}#B(e){const t=this.#t;return new Set(e===t?.role?t?.rolePerms??[]:[...this.#o.get(e)??[]])}#g(){const e=this.#e;return b.effective(this.#B(e.role),e.extras,e.excluded,b.fromGroups(this.#t?.permGroups))}#F(){const e=this.#t;if(!e||e.isNew||e.admin)return!1;const t=new Set(e.perms??[]),s=this.#g();return t.size!==s.size||[...s].some(r=>!t.has(r))}#ce(e){this.#e={...this.#e,role:e.detail.value},this.#G().catch(()=>{})}#ue(e){const t=this.#B(this.#e.role);this.#e={...this.#e,extras:new Set([...e].filter(s=>!t.has(s))),excluded:new Set([...t].filter(s=>!e.has(s)))}}async#de(e){if(e.stopPropagation(),this.#i)return;const t=e.detail.values,s=this.#t;this.#i=!0,this.#s=null,this.#a={},this.#l={email:t.email,name:t.name,singleDevice:t.singleDevice};try{if(s.isNew){if(t.email?.trim()&&!q(t.email)){this.#a={email:i("Invalid email format")},this.#b=!0;return}const u=await f.create({email:t.email,name:t.name,role:this.#e.role,singleDevice:t.singleDevice,password:t.password,...this.#n?{restore:!0}:{}});g.info(this.#n?i("The account has been restored"):i("The account has been created")),this.#x(),c.replace(c.withQuery(null,{panelUser:u.id}));return}if(!s.admin&&this.#e.role!==s.role&&this.#e.role!=="ADMIN"&&!this.#o.has(this.#e.role)&&(await this.#G(!0),this.#o.has(this.#e.role))){this.#b=!0,this.#s={text:i("The permissions of the new role have been loaded, review them and save again"),ok:!1};return}const r=s.id===p.personal().user.id,n={};t.name!==void 0&&t.name.trim()!==s.name&&(n.name=t.name.trim()),this.#e.role!==s.role&&(n.role=this.#e.role),t.singleDevice!==void 0&&t.singleDevice!==s.singleDevice&&(n.singleDevice=t.singleDevice),!s.admin&&this.#e.role!=="ADMIN"&&(this.#F()||n.role)&&(n.perms=[...this.#g()].sort()),Object.keys(n).length&&await f.update(s.id,n),await this.#ae(s.id),r&&n.name&&this.dispatchEvent(new CustomEvent("panel-self-changed",{bubbles:!0,composed:!0,detail:{name:n.name}})),this.#l={},this.#s={text:i("Saved"),ok:!0},this.#x(),await this.#y()}catch(r){this.#b=!0,this.#J(r)}finally{this.#i=!1,this.#b?this.#b=!1:(I(this.renderRoot.querySelector("effwerk-form.main")),this.#f+=1)}}#b=!1;#J(e){if(!(e instanceof m.ApiError)){this.#s={text:e?.message??i("The operation failed"),ok:!1};return}if(!(e.status===401||e.code===40102)){if(e.unknown){this.#s={text:i("The result is unknown, please refresh to check"),ok:!1};return}if(e.code===40001&&e.data?.deletedAccount){this.#m=e.data.deletedAccount,this.#n=!1;return}if(e.code===40001){const t=m.serverErrors(e,[{key:"email",label:i("Email")},{key:"name",label:i("Display name")},{key:"role",label:i("Role")},{key:"password",label:i("Password")}]);this.#a=t.fields,this.#s=t.result;return}this.#s={text:e.message,ok:!1}}}#x(){this.dispatchEvent(new CustomEvent("panel-users-changed",{bubbles:!0,composed:!0}))}async#fe(e){e.stopPropagation();const t=e.detail.value,s=this.#t;if(t==="devices"){c.go(c.withQuery(null,{panelUserDevices:"1"}));return}if(t==="enable"||t==="disable"||t==="delete"){await this.#ge(t,{});return}this.#s=null,this.#a={},this.#h=t}#pe=e=>{e?.stopPropagation(),this.#h=null};#me(e,t){return this.#X(e,this.#t.id,e==="reset"?{password:t.password}:{})}#X(e,t,s){return e==="reset"?f.resetPassword(t,s):e==="enable"?f.enable(t,s):e==="disable"?f.disable(t,s):f.remove(t,s)}async#we(e,t){e.stopPropagation(),this.#h=null,await this.#Y(t),t!=="delete"&&(this.#f+=1)}async#ge(e,t){const s=this.#t;if(!this.#i){this.#i=!0,this.#$=e,this.#s=null;try{await this.#X(e,s.id,t),await this.#Y(e),this.#f+=1}catch(r){r instanceof m.ApiError&&r.status===404&&e==="delete"?this.#s={text:i("The previous submission may have succeeded, please refresh to check"),ok:!1}:this.#J(r)}finally{this.#i=!1,this.#$=null}}}#be(e){const t=this.#$;if(!t)return e;const s={enable:()=>i("Enabling…"),disable:()=>i("Disabling…"),delete:()=>i("Deleting…")}[t];return e.map(r=>r.value===t?{value:r.value,label:s?.()??r.label,disabled:!0}:{...r,disabled:!0})}async#Y(e){if(e==="delete"){g.info(i("The account has been deleted")),this.#x(),this.#_();return}this.#s={text:e==="reset"?i("The password has been reset"):e==="enable"?i("The account has been enabled"):i("The account has been disabled"),ok:!0},this.#x(),await this.#y()}#$e(){const e=this.#t;if(!e||e.isNew)return[];const t={value:"devices",label:i("Signed-in devices")};if(!this.admin)return[t];const s=e.id===p.personal().user.id,r=this.#ke()?{confirm:i("Discard unsaved changes?")}:{},n=[];return s||n.push({value:"reset",label:i("Reset password"),...r}),!s&&e.status==="active"&&n.push({value:"disable",label:i("Disable"),confirm:i("After disabling, this account cannot sign in. Disable it?")+(r.confirm?" "+i("Unsaved changes will be discarded."):"")}),!s&&e.status!=="active"&&n.push({value:"enable",label:i("Enable"),confirm:i("After enabling, this account can sign in and gets all its permissions back.")+(r.confirm?" "+i("Unsaved changes will be discarded."):""),confirmColor:"green"}),s||n.push({value:"delete",label:i("Delete"),confirm:i("Delete this account?")}),[t,...n]}#ke(){const e=this.#t;return!e||e.isNew?!1:!!this.renderRoot?.querySelector("effwerk-form.main")?.dirty||this.#e.role!==e.role||this.#F()||!!this.#V()}#ye(e){const t=s=>s?N(s)||x:x;return a`<effwerk-fieldset columns="2">
      <effwerk-input label=${i("Created")} readonly .value=${t(e.createdAt)}></effwerk-input>
      ${e.admin?o:a`<effwerk-input label=${i("Updated")} readonly .value=${t(e.updatedAt)}></effwerk-input>`}
    </effwerk-fieldset>`}#xe(e){if(e.isNew)return o;if(e.admin)return a`<effwerk-fieldset class="perm-set" columns="1" label=${i("Permissions")}><div class="muted">${i("Administrators have all permissions")}</div></effwerk-fieldset>`;const t=this.#B(this.#e.role),s=this.#g(),r=this.admin,n=[...s].filter(l=>!t.has(l)).length,u=[...t].filter(l=>!s.has(l)).length,d=this.roles.find(l=>l.key===this.#e.role)?.label??e.roleLabel??"";return a`
      <div class="perm-summary">
        <span>${i("The role “@{role}” gives @{n} permission",{role:d,n:t.size,plural:"The role “@{role}” gives @{n} permissions"})}</span>
        ${n+u?a`${n?a`<span class="chip extra">${i("Extra @{n}",{n})}</span>`:o}
              ${u?a`<span class="chip excluded">${i("Excluded @{n}",{n:u})}</span>`:o}
              ${r?a`<span class="push"></span><effwerk-button color="outline" ?disabled=${this.#i} @click=${()=>this.#e={...this.#e,extras:new Set,excluded:new Set}}>${i("Restore to the role’s permissions")}</effwerk-button>`:o}`:a`<span class="muted">${i("Same as the role")}</span>`}
      </div>
      <panel-perm-list
        .groups=${b.groupsFromGroups(e.permGroups)}
        .checked=${s}
        .base=${t}
        .extras=${this.#ne(e)}
        .unsaved=${this.#re()}
        .open=${this.#K}
        @panel-perm-open=${l=>this.#K=l.detail.open}
                  .level=${2}
                  @panel-user-ext-layer=${l=>this.#W("perm-pick",l)}
        ?readonly=${!r}
        ?disabled=${this.#i}
        @panel-perm-change=${l=>{l.stopPropagation(),this.#ue(l.detail.checked)}}
      ></panel-perm-list>
    `}#ve(e){const t=this.#h;if(!t)return o;const s=M[t],r=[{name:"password",label:i("New password"),help:S(),type:"password",autocomplete:"new-password",noAutofill:!0}];return a`
      <panel-action class="action-page" level="2" icon=${s.icon} heading=${s.heading()} text=${s.text()} confirm-label=${s.button()}
        .fields=${r}
        .submit=${n=>this.#me(t,n)}
        @panel-action-done=${n=>this.#we(n,t)}
        @panel-action-close=${this.#pe}></panel-action>
    `}#v=new A;connectedCallback(){super.connectedCallback(),this.#v.start(),T(this)}disconnectedCallback(){super.disconnectedCallback(),this.#v.stop(),R(this)}render(){const e=this.#t,t=e?.isNew?i("New account"):i("Account");return a`
      <effwerk-page open level="1" width="600" icon=${this.userId==="new"?"/icons/add_box_24.svg":"/icons/article.svg"} heading=${t}
        ?busy=${!e&&!this.#p}
        failed=${!e&&this.#p?i("Loading failed."):""}
        .menu=${e?this.#be(this.#$e()):[]} @effwerk-menu=${this.#fe}
        @effwerk-retry=${s=>{s.stopPropagation(),this.#y()}}>
        ${e?this.#Se(e):o}
      </effwerk-page>
      ${e?this.#Ee(e):o}
    `}#Se(e){const t=!e.isNew&&e.id===p.personal().user.id,s=!this.admin,r=this.roles.map(l=>({value:l.key,label:l.label})),n=!e.isNew&&(this.#e.role!==e.role||this.#F()),u=e.isNew?this.#n?i("Restore account"):i("Create account"):i("Save"),d=!s||!e.isNew&&!e.admin&&this.#u.length>0;return a`
        ${k(this.#f,a`
          <effwerk-form
            class="main"
            submit-label=${d?u:""}
            ?submitting=${this.#i}
            .result=${this.#s}
            .pristineKey=${e}
            .extra=${e.isNew||e.admin?void 0:[...this.#g()].sort().join(",")+"|"+this.#V()}
            ?floating=${!this.#n}
            ?allow-unchanged=${this.#n}
            @effwerk-form-submit=${this.#de}
            @effwerk-input=${()=>this.requestUpdate()}
          >
            <effwerk-input name="email" label=${i("Email")} type="email" ?required=${e.isNew} ?readonly=${!e.isNew} .value=${e.email??this.#l.email??""} .error=${this.#a.email??""}></effwerk-input>
            ${e.isNew?o:a`<effwerk-input class="status ${e.status}" label=${i("Status")} readonly fit .value=${L[e.status]?.()??e.status}></effwerk-input>`}
            ${e.isNew?o:this.#ye(e)}
            <effwerk-input name="name" label=${i("Display name")} required ?readonly=${s} .value=${this.#l.name??e.name??""} .error=${this.#a.name??""}></effwerk-input>
            <effwerk-switch name="singleDevice" label=${i("Single-device sign-in")} fit ?disabled=${s} .checked=${this.#l.singleDevice??e.singleDevice??!1}></effwerk-switch>
            ${s||t?a`<effwerk-input label=${i("Role")} readonly .value=${e.roleLabel||e.role}></effwerk-input>`:a`<effwerk-select name="role" label=${i("Role")} required .options=${r} .value=${this.#e.role} @effwerk-change=${l=>{l.stopPropagation(),this.#ce(l)}}></effwerk-select>`}
            ${this.#oe(e)}
            ${e.isNew?a`<effwerk-input name="password" label=${i("Password")} help=${S()} type="password" autocomplete="new-password" no-autofill required .error=${this.#a.password??""}></effwerk-input>`:o}
            ${this.#xe(e)}
            ${n?a`<p class="muted">${i("Takes effect on save; this account’s open pages update automatically.")}</p>`:o}
          </effwerk-form>
        `)}
        ${this.#m?a`
              <div class="restore" role="status">
                <div>${i("This email address belongs to the deleted account @{name}; restoring it keeps its identity and data ownership.",{name:this.#m.name})}</div>
                ${this.#n?a`<div class="muted">${i("Enter the password again, then click “Restore account”.")}</div>`:a`<effwerk-button color="outline" @click=${()=>{this.#n=!0,this.#f+=1}}>${i("Restore this account")}</effwerk-button>`}
              </div>
            `:o}
    `}#Ee(e){return a`
      ${this.#ve(e)}
      ${!e.isNew&&this.query?.get("panelUserDevices")==="1"?k(e.id,a`<panel-devices level="2" param="panelUserDevices" .userId=${e.id} .canRevoke=${this.admin}></panel-devices>`):o}
      ${this.#he(e)}
      ${this.#d.size?a`<div class="ext-layer">${[...this.#d.values()]}</div>`:o}
    `}}customElements.get("panel-user-editor")||customElements.define("panel-user-editor",z);export{z as PanelUserEditor};
