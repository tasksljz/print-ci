/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{LitElement as L,html as b,css as T,nothing as k}from"../../../lit.js";import{tokens as U}from"../../../components/theme.js";import{stateChanged as y}from"../../../utils/state.js";import{Lifetime as C}from"../../../utils/lifetime.js";import*as N from"../../../service/api.js";import*as m from"../../../service/session.js";import*as v from"./panel-audit/auditapi.js";import{TableView as Q}from"../../../service/tableview.js";import{actionText as R,auditTexts as O,businessDay as A,dayRange as _,entityLabel as P,objectText as F}from"./panel-audit/auditformat.js";import*as c from"../../../service/router.js";import"./panel-audit/panel-audit-detail.js";import{panelBarPage as J}from"./panel-bar.js";import"../../../components/effwerk-page.js";import"../../../components/effwerk-table-card.js";import"../../../components/effwerk-filter.js";import"../../../components/effwerk-filter-panel.js";import"../../../components/effwerk-select.js";import"../../../components/effwerk-date-range.js";import{EffwerkTable as Y}from"../../../components/effwerk-table.js";import{T as r,locale as D,subscribe as G,unsubscribe as M}from"../../../utils/i18n.js";const w=50,I=[50,100,200],o="*",x=/^\d{4}-\d{2}-\d{2}$/,f=Object.freeze({entity:o,entityId:"",object:"",userId:o,from:"",to:"",q:""}),$=Object.freeze(Object.fromEntries([...Object.keys(f),"page","pageSize"].map(u=>[u,`panelAudit${u[0].toUpperCase()}${u.slice(1)}`])));function Z(u){const e=a=>u?.get($[a])||"",t={...f};for(const a of Object.keys(f))e(a)&&(t[a]=e(a));x.test(t.from)||(t.from=""),x.test(t.to)||(t.to=""),t.entityId||(t.object="");const i=Math.max(1,Number.parseInt(e("page"),10)||1),n=Number.parseInt(e("pageSize"),10);return{filter:t,page:i,pageSize:I.includes(n)?n:null}}function q(u,e,t,i){const n={};for(const a of Object.keys(f))n[$[a]]=u[a]&&u[a]!==f[a]?u[a]:null;return n[$.page]=e>1?String(e):null,n[$.pageSize]=i?String(t):null,n}const B=()=>[{key:"at",label:r("Time"),width:"200px",type:"datetime",stack:"wide"},{key:"user",label:r("Operator"),width:"140px"},{key:"entity",label:r("Object"),width:"1fr",min:"220px",stack:"title"},{key:"action",label:r("Action"),width:"140px",stack:"tag"}];class V extends L{static properties={query:{attribute:!1},sections:{attribute:!1}};static styles=[U,J,T`
      :host {
        display: contents;
      }

      /* 筛选面板里的「对象」是字段：和输入框一样 42 高，和下面的日期范围一样铺满（RULES §4 版式第 9 条） */
      effwerk-select {
        display: block;
        --effwerk-select-height: 42px;
        --effwerk-select-width: 100%;
      }
    `];#d={list:[],total:0,page:1,pageSize:Y.rememberedPageSize(I)??w,users:[]};get#e(){return this.#d}set#e(e){const t=this.#d;this.#d=e,y(this,"#data",t,e)}#f=f;get#t(){return this.#f}set#t(e){const t=this.#f;this.#f=e,y(this,"#filter",t,e)}#p=!1;get#r(){return this.#p}set#r(e){const t=this.#p;this.#p=e,y(this,"#filterOpen",t,e)}#y=0;#m=null;get#i(){return this.#m}set#i(e){const t=this.#m;this.#m=e,y(this,"#counts",t,e)}#o=0;#g=null;get#a(){return this.#g}set#a(e){const t=this.#g;this.#g=e,y(this,"#counting",t,e)}constructor(){super(),this.query=new URLSearchParams,this.sections=[]}#u=new C;#b=new Q(this,"audit");#n=null;#c=!1;#l=null;willUpdate(e){if(e.has("query")&&this.#l&&!this.query?.get("panelAudit")){const n=this.#l;this.#l=null,this.#n=JSON.stringify(n),c.replace(c.withQuery(null,n));return}const t=Z(this.query),i=JSON.stringify(q(t.filter,t.page,t.pageSize,t.pageSize!==null));(this.#n===null||e.has("query")&&i!==this.#n)&&(this.#n=i,this.#t=t.filter,this.#c=t.pageSize!==null,this.#s(t.page,t.pageSize??this.#e.pageSize??w))}connectedCallback(){super.connectedCallback(),this.#u.start(),G(this),this.#n=null,this.requestUpdate()}#$(e,t){const i=q(this.#t,e,t,this.#c),n=JSON.stringify(i);n!==this.#n&&(this.#n=n,c.replace(c.withQuery(null,i)))}#S(){return _(this.#t.from,this.#t.to,m.personal().system.timezone)}async#s(e,t=this.#e.pageSize??w){const i=++this.#y,n=this.#t;try{const a=await v.search({...this.#k(),userId:n.userId===o?null:n.userId,page:e,pageSize:t},{signal:this.#u.signal});if(i!==this.#y)return;this.#e={...a,loaded:!0,failed:!1,filtered:this.#h()},this.#$(a.page??e,a.pageSize??t),this.#i=null,++this.#o,this.#a=null}catch(a){if(i!==this.#y||a?.name==="AbortError")return;this.#e={...this.#e,loaded:!0,failed:!0,filtered:this.#e.loaded?this.#e.filtered:this.#h()}}}#k(){const e=this.#t;return{entity:e.entity===o?null:e.entity,entityId:e.entityId||null,q:e.q||null,...this.#S()}}#h(){const e=this.#t;return e.entity!==o||!!(e.entityId||e.from||e.to||e.q)||e.userId!==o}#w(e){const t=this.#t;return JSON.stringify({group:e,entity:e==="entity"?null:t.entity,userId:e==="user"?null:t.userId,entityId:e==="entity"?"":t.entityId,from:t.from,to:t.to,q:t.q})}async#I(e){e.stopPropagation();const t=e.detail.key;if(t!=="user"&&t!=="entity")return;const i=this.#w(t);if(this.#i?.[t]?.sig===i)return;const n=++this.#o,a=this.#t,h=t==="user"?this.#k():{...this.#k(),entity:null,entityId:null,userId:a.userId===o?null:a.userId};this.#a=t;try{const l=await v.counts(t,h,{signal:this.#u.signal});n===this.#o&&this.#w(t)===i&&(this.#i={...this.#i,[t]:{sig:i,all:l.all,values:l.values}})}catch(l){n===this.#o&&N.reportError(l)}finally{n===this.#o&&(this.#a=null)}}#q(e){e.stopPropagation();const{key:t,value:i}=e.detail;if(t==="user")this.#t={...this.#t,userId:i};else if(t==="entity")this.#t={...this.#t,entity:i,entityId:i===this.#t.entity?this.#t.entityId:"",object:i===this.#t.entity?this.#t.object:""};else return;this.#s(1)}#j(e){e.stopPropagation();const{entity:t,entityId:i,object:n}=e.detail;this.#t={entity:t,entityId:i,object:n,userId:o,from:"",to:"",q:""},this.#l=q(this.#t,1,this.#e.pageSize,this.#c),c.closeTo(c.withQuery(null,{panelAudit:null,...this.#l})),this.#s(1)}#z(){const e=this.#t,t={};e.entityId&&(t.object="one"),e.from&&e.to&&(t.period={from:e.from,to:e.to});const i={};return e.userId!==o&&(i.user=e.userId),e.entity!==o&&(i.entity=e.entity),{panel:t,quick:i}}#v(){const e=m.personal().system.timezone,t=this.#e.span??{};return{min:A(t.first,e),max:A(t.last,e)||m.today()}}#O(e){if(!this.#r)return k;const t=this.#v();return b`<effwerk-filter-panel
      open
      level="1"
      heading=${r("Audit log · Filter")}
      .conditions=${this.#z()}
      .groups=${e}
      @effwerk-filter-apply=${i=>{i.stopPropagation();const{panel:n={},quick:a={}}=i.detail.conditions;this.#r=!1;const h=g=>/^\d{4}-\d{2}-\d{2}$/.test(String(g??""))?String(g):"",l=a.entity??o,p=n.object==="one"&&l===this.#t.entity&&!!this.#t.entityId;this.#t={entity:l,entityId:p?this.#t.entityId:"",object:p?this.#t.object:"",userId:a.user??o,from:h(n.period?.from),to:h(n.period?.to),q:this.#t.q},this.#s(1)}}
      @effwerk-close=${i=>{i.stopPropagation(),this.#r=!1}}
    >
      ${this.#t.entityId?b`<effwerk-select
            name="object"
            label=${r("Object")}
            .options=${[{value:"",label:r("All objects")},{value:"one",label:this.#t.object||r("This object")}]}
          ></effwerk-select>`:k}
      <!-- 起止日期一个字段（effwerk-date-range，点两下选头尾，值 { from, to }）；今天按业务时区。
           能选的头尾 = 看得到的记录里最早、最晚的那一天（接口的 span，按业务时区换成日期；还没取回来时最晚到今天） -->
      <effwerk-date-range name="period" label=${r("Date range")} help=${r("Both days are included; dates are in the business time zone")} today=${m.today()} min=${t.min} max=${t.max}></effwerk-date-range>
    </effwerk-filter-panel>`}#A=(e,t)=>{if(e.key==="user")return t.user===null?r("System"):t.user.name??r("Unknown user");const i=O(this.#e);return e.key==="entity"?F(i,t):e.key==="action"?R(i,t.entity,t.action):t[e.key]};disconnectedCallback(){super.disconnectedCallback(),this.#u.stop(),M(this)}render(){const e=m.personal().user,t=this.#e,i=this.#t,n=s=>this.#i?.[s]?.sig===this.#w(s)&&this.#i[s].values?this.#i[s]:null,a=n("user"),h=s=>a?{count:s===o?a.all:a.values[s]??0}:{},l=n("entity"),p=O(t),g=new Intl.Collator(D()),S=[{value:o,label:r("All objects"),...l?{count:l.all}:{}},...(t.entities??[]).map(s=>({value:s,label:P(p,s),...l?{count:l.values[s]??0}:{}})).sort((s,d)=>g.compare(s.label,d.label))];i.entity!==o&&!S.some(s=>s.value===i.entity)&&S.push({value:i.entity,label:P(p,i.entity),...l?{count:0}:{}});const E=[{value:o,label:r("All users"),...h(o)},...t.users.map(s=>{const d=s.system?"system":s.id;return{value:d,label:s.system?r("System"):s.name??r("Unknown user"),...h(d)}})],j=Number(this.query?.get("panelAudit"))||null,z=[{key:"user",label:r("User"),value:i.userId,counting:this.#a==="user",options:E},{key:"entity",label:r("Object"),value:i.entity,counting:this.#a==="entity",options:S}];return b`
      <effwerk-page open fit width="760" icon="/icons/home_storage_gear.svg" heading=${r("Management panel – @{name}",{name:e.name||e.email})}>
        <panel-bar .sections=${this.sections} current="audit"></panel-bar>
        <!-- 一条数据都没有（取回 0 条、没带任何筛选）时卡片给 blank（RULES §4 版式第 1 条）。
             还没取回来时也按 blank 画（地址里带着条件的除外），取回来有数据再画全套，免得先画全套再收起、闪一下 -->
        <effwerk-table-card flat ?blank=${t.loaded?t.total===0&&!t.filtered:!this.#h()} ?loading=${!t.loaded}>
          <effwerk-filter
            slot="head"
            count=${t.total}
            ?active=${!!(i.entityId||i.from||i.to)}
            .groups=${z}
            searchable
            search=${i.q}
            @effwerk-search=${s=>{s.stopPropagation();const d=String(s.detail.value??"").trim();d!==this.#t.q&&(this.#t={...this.#t,q:d},this.#s(1))}}
            @click=${()=>{this.#r=!0}}
            @effwerk-change=${this.#q}
            @effwerk-group-open=${this.#I}
          ></effwerk-filter>
          ${this.#b.button()}
          <effwerk-table
            variant="card"
            data-view=${this.#b.name}
            stack=${this.#b.stack}
            openable
            aria-label=${r("Audit log")}
            empty-text=${t.loaded?r("No visible audit records"):r("Loading…")}
            ?clear-filters=${t.loaded&&t.filtered&&this.#h()}
            ?busy=${!t.loaded}
            failed=${t.failed?t.list.length?r("Loading failed, the rows below are from the previous load."):r("Loading failed."):k}
            page-size=${t.pageSize??w}
            .pageSizes=${I}
            .page=${t.page}
            .total=${t.total}
            .columns=${B()}
            .rows=${t.list}
            .cell=${this.#A}
            @effwerk-pick=${s=>{s.stopPropagation(),c.go(c.withQuery(null,{panelAudit:s.detail.row.id}))}}
            @effwerk-clear-filters=${s=>{s.stopPropagation(),this.#t={...f},this.#s(1)}}
            @effwerk-retry=${s=>{s.stopPropagation(),this.#s(t.page)}}
            @effwerk-page-change=${s=>{s.stopPropagation(),s.detail.pageSize!==t.pageSize&&(this.#c=!0),this.#s(s.detail.page,s.detail.pageSize)}}
          ></effwerk-table>
        </effwerk-table-card>
      </effwerk-page>
      ${this.#O(z)}
      ${j?b`<panel-audit-detail .auditId=${j} @panel-audit-object=${this.#j}></panel-audit-detail>`:k}
    `}}customElements.get("panel-audit")||customElements.define("panel-audit",V);export{V as PanelAudit};
