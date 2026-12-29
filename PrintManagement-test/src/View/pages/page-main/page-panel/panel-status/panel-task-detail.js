/*! © 2026 effwerk · build 2f25f6d877819a3d */
import{LitElement as m,html as s,css as p,nothing as r}from"../../../../lit.js";import{tokens as k}from"../../../../components/theme.js";import{stateChanged as o}from"../../../../utils/state.js";import{Lifetime as w}from"../../../../utils/lifetime.js";import{DASH as f}from"../../../../utils/format.js";import*as u from"../../../../service/api.js";import*as l from"../../../../service/router.js";import*as d from"../../../../service/events.js";import*as c from"./statusapi.js";import{stateText as g,typeText as v,typeRow as h,limitText as $,time as n}from"./tasktext.js";import{jobTitle as b,moduleText as y}from"./jobtext.js";import"../../../../components/effwerk-page.js";import"../../../../components/effwerk-fieldset.js";import"../../../../components/effwerk-readout.js";import"../../../../components/effwerk-json-view.js";import{T as i,subscribe as T,unsubscribe as S}from"../../../../utils/i18n.js";class C extends m{static properties={id:{attribute:!1},overview:{attribute:!1},level:{type:Number}};static styles=[k,p`
      :host {
        display: contents;
      }
    `];#s=null;get#t(){return this.#s}set#t(e){const t=this.#s;this.#s=e,o(this,"#task",t,e)}#r=!1;get#i(){return this.#r}set#i(e){const t=this.#r;this.#r=e,o(this,"#failed",t,e)}#l=null;get#e(){return this.#l}set#e(e){const t=this.#l;this.#l=e,o(this,"#acting",t,e)}#o=0;#n=new w;#f=[];constructor(){super(),this.id=null,this.overview=[],this.level=2,this.addEventListener("effwerk-close",e=>{e.stopPropagation(),l.closeTo(l.withQuery(null,{panelTask:null}))})}connectedCallback(){super.connectedCallback(),this.#n.start(),T(this),this.#f=[d.on("status.tasks",()=>{this.#a()}),d.on("sys.reconnected",()=>{this.#a()})]}disconnectedCallback(){super.disconnectedCallback(),this.#n.stop(),S(this);for(const e of this.#f)e();this.#f=[]}willUpdate(e){e.has("id")&&this.id&&(this.#t=null,this.#i=!1,this.#a())}async#a(){if(!this.id)return;const e=++this.#o;try{const t=await c.task(this.id,{signal:this.#n.signal});if(e!==this.#o)return;this.#t=t,this.#i=!1}catch(t){if(e!==this.#o||t?.name==="AbortError")return;if(t?.code===40400){l.closeTo(l.withQuery(null,{panelTask:null}));return}if(t instanceof u.ApiError&&(t.status===401||t.code===40102))return;this.#i=!0}}async#u(e){if(!(this.#e||!this.#t)){this.#e=e;try{await c.taskAction(e,[this.#t.id])}catch(t){u.reportError(t)}finally{this.#e=null,this.#a()}}}#d(){const e=this.#t;if(!e?.canManage)return[];const t=!!this.#e,a=[];return(e.state==="queued"||e.state==="retry")&&(a.push({value:"run-now",label:this.#e==="run-now"?i("Starting…"):i("Run now"),disabled:t}),a.push({value:"cancel",label:this.#e==="cancel"?i("Cancelling…"):i("Cancel task"),disabled:t,confirm:i("Cancel this task? It will not run again unless it is run again manually.")})),(e.state==="failed"||e.state==="cancelled")&&a.push({value:"retry",label:this.#e==="retry"?i("Starting…"):i("Run again"),disabled:t}),a}#c(e){const t=v(e.type,this.overview);return s`
      <effwerk-fieldset label=${i("Basic information")} columns="3">
        <effwerk-readout style="grid-column: span 2" label=${i("Background task")} multiline value=${t.label}></effwerk-readout>
        <effwerk-readout label=${i("Module")} multiline value=${y(h(e.type,this.overview))}></effwerk-readout>
        ${t.help?s`<effwerk-readout style="grid-column: span 3" label=${i("Description")} multiline value=${t.help}></effwerk-readout>`:r}
        <effwerk-readout style="grid-column: span 2" label=${i("Key")} multiline value=${e.key??f}></effwerk-readout>
        <effwerk-readout label=${i("Serial group")} value=${e.group??f}></effwerk-readout>
      </effwerk-fieldset>
      <effwerk-fieldset label=${i("Execution")} columns="3">
        <effwerk-readout style="grid-column: span 3" label=${i("Status")} multiline value=${g(e)}></effwerk-readout>
        <effwerk-readout label=${i("Attempts")} value=${String(e.attempts)}></effwerk-readout>
        <effwerk-readout label=${i("Time limit")} value=${$(e,this.overview)}></effwerk-readout>
        <effwerk-readout label=${i("Created")} value=${n(e.createdAt)}></effwerk-readout>
        <effwerk-readout label=${i("Started")} value=${n(e.startedAt)}></effwerk-readout>
        <effwerk-readout label=${i("Finished")} value=${n(e.finishedAt)}></effwerk-readout>
        ${e.canManage?s`<effwerk-readout style="grid-column: span 3" label=${i("Last error")} multiline value=${e.error??""}></effwerk-readout>`:r}
        ${e.canManage?s`<effwerk-json-view style="grid-column: span 3" label=${i("Data")} .value=${e.data??null}></effwerk-json-view>`:r}
      </effwerk-fieldset>
    `}render(){const e=this.#t,t=i("Background task · @{name}",{name:e?b(h(e.type,this.overview)):""});return s`
      <effwerk-page
        open
        level=${this.level}
        width="760"
        icon="/icons/article.svg"
        heading=${t}
        ?busy=${!e&&!this.#i}
        failed=${this.#i?i("Loading failed."):""}
        .menu=${this.#d()}
        @effwerk-retry=${a=>{a.stopPropagation(),this.#a()}}
        @effwerk-menu=${a=>{a.stopPropagation(),this.#u(a.detail.value)}}
      >
        ${e?this.#c(e):r}
      </effwerk-page>
    `}}customElements.get("panel-task-detail")||customElements.define("panel-task-detail",C);export{C as PanelTaskDetail};
