/*! © 2026 effwerk · build 5a04b769975cb75c */
import{html as l,nothing as o}from"../lit.js";import{T as n}from"../utils/i18n.js";import"../components/effwerk-icon-button.js";const a=300,f=2e3,u=1500,c=800;function d(h){return JSON.stringify([h?.total??null,(h?.list??[]).map(t=>`${t.id}:${t.version}`)])}class b{#i;#u;#n;#c;#l;#e=0;#o=!1;#r=null;#t=null;#d=0;#h=!1;#s=null;#a=!1;stale=!1;refreshing=!1;constructor(t,{load:s,signature:e=d,reload:i,apply:r=null}){this.#i=t,this.#u=s,this.#n=e,this.#c=i,this.#l=r,t.addController(this)}hostDisconnected(){clearTimeout(this.#t),this.#t=null,this.#h=!1,this.#s?.abort(),this.#s=null}begin(){return this.#o=!0,++this.#e}end(t,s){t===this.#e&&(this.#o=!1,s!==void 0&&(this.#r=this.#n(s),this.#f(!1)),this.#h&&(this.#h=!1,this.check()))}check(){const t=Date.now();this.#t===null&&(this.#d=t),clearTimeout(this.#t);const s=Math.max(0,Math.min(a,this.#d+f-t));this.#t=setTimeout(()=>{this.#m()},s)}async#m(){if(this.#t=null,this.#o){this.#h=!0;return}if(this.#r===null||this.stale)return;const t=this.#e;this.#s?.abort();const s=this.#s=new AbortController;let e;try{e=await this.#u(s.signal)}catch(r){if(r?.name==="AbortError"||t!==this.#e)return;if(r?.code===42902&&!this.#a){this.#a=!0,this.#t=setTimeout(()=>{this.#m()},u);return}this.#f(!0);return}finally{this.#s===s&&(this.#s=null)}if(this.#a=!1,t!==this.#e)return;const i=this.#n(e);if(i!==this.#r){if(this.#l&&this.#l(e)!==!1){this.#r=i;return}this.#f(!0)}}#f(t){this.stale!==t&&(this.stale=t,this.#i.requestUpdate())}async refresh(){if(!this.refreshing){this.refreshing=!0,this.#i.requestUpdate();try{await Promise.all([this.#c(),new Promise(t=>setTimeout(t,c))])}finally{this.refreshing=!1,this.#i.requestUpdate()}}}button(){return!this.stale&&!this.refreshing?o:l`<effwerk-icon-button
      slot="head"
      blank-keep
      style="--effwerk-tooltip-left: 0; --effwerk-tooltip-shift: 0"
      icon="/icons/refresh.svg"
      tone="quiet"
      size="38"
      ?dot=${this.stale}
      ?busy=${this.refreshing}
      label=${this.stale?n("The list has been updated, refresh"):n("Refresh")}
      @click=${()=>{this.refresh()}}
    ></effwerk-icon-button>`}}export{b as StaleWatch,d as defaultSignature};
