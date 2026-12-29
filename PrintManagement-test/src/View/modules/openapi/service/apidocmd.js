/*! © 2026 effwerk · build 45e170b528d4bb83 */
import{source as j}from"../../../utils/i18n.js";import*as s from"./apispec.js";const n=j("openapi"),o=e=>String(e??"").replace(/[\\`*_[\]<>#|]/g,t=>`\\${t}`),O=e=>String(e).replaceAll("\r","").replaceAll(`
`,"<br>"),m=e=>{const t=String(e??""),a="`".repeat(Math.max(0,...[...t.matchAll(/`+/g)].map(i=>i[0].length))+1);return a.length>1||t.startsWith(" ")||t.endsWith(" ")?`${a} ${t} ${a}`:`\`${t}\``},c=e=>m(String(e??"")).replaceAll("|","\\|"),f=(e,t="")=>{const a=typeof e=="string"?e:JSON.stringify(e,null,2),i="`".repeat(Math.max(2,...[...a.matchAll(/`+/g)].map(p=>p[0].length))+1);return`${i}${t}
${a}
${i}`},h=(e,t)=>[`| ${e.map(a=>O(o(a))).join(" | ")} |`,`| ${e.map(()=>"---").join(" | ")} |`,...t.map(a=>`| ${a.map(O).join(" | ")} |`)].join(`
`),R=e=>e.map(t=>`- ${o(t())}`).join(`
`),d=e=>`<a id="${e}"></a>`,E=(e,t=!1)=>h([n("Name"),n("Type"),...t?[n("Required")]:[],n("Description")],s.flatten(e).map(a=>[c(a.name),c(s.typeText(a)),...t?[a.required?o(n("Yes")):""]:[],o(a.desc())])),k=e=>e.map(t=>`#### ${o(s.VALUES[t].title())}

${h([n("Value"),n("Meaning")],s.VALUES[t].rows.map(([a,i])=>[c(a),o(i())]))}`),S=e=>h([n("Code"),"HTTP",n("Meaning")],e.map(t=>[c(t),o(s.httpStatus(t)),o(s.ERRORS[t]())])),$=(e,t)=>t?`#### ${o(e)}

${t}`:"",u=(...e)=>e.flat().filter(Boolean).join(`

`);function g(e,t){return u(`${d(e.key)}
### ${m(e.method)} ${m(e.path)} ${o(e.title())}`,o(e.desc()),$(n("Parameters"),e.params?h([n("Name"),n("Position"),n("Type"),n("Required"),n("Description")],e.params.map(a=>[c(a.name),c(a.in),c(s.typeText(a)),a.required?o(n("Yes")):"",o(a.desc())])):""),$(n("Request content"),e.body?u(E(e.body,!0),e.notes?o(e.notes()):""):""),$(n("Response: data"),u(e.statusDesc?o(e.statusDesc()):"",E(e.data))),k(s.valuesOf(e.params,e.body,e.data)),$(n("Request example"),f(s.curlOf(e,t),"sh")),$(n("Response example"),f(s.answerOf(e),"json")),$(n("Error codes"),S(e.errors)))}function T(e){return u(`${d(`webhook-${e.key}`)}
### ${e.names.map(m).join(" ")} ${o(e.title())}`,e.desc?o(e.desc()):"",E(e.fields),k(s.valuesOf(e.fields)),$(n("Example"),f(e.example,"json")))}function P({base:e,title:t,version:a,date:i}){const p=(r,l,b=0)=>`${"  ".repeat(b)}- [${l}](#${r})`,y=[p("rules",o(n("Address and conventions"))),...s.GROUPS.flatMap(r=>[p(r.key,o(r.title())),...s.ENDPOINTS.filter(l=>l.group===r.key).map(l=>p(l.key,`${m(`${l.method} ${l.path}`)} ${o(l.title())}`,1))]),p("webhook","Webhook"),...s.WEBHOOKS.map(r=>p(`webhook-${r.key}`,m(r.names.join(", ")),1)),p("errors",o(n("Error codes")))].join(`
`);return`${u(`# ${o(t)}`,`_${o(n("Version @{version}, @{date}",{version:a,date:i}))}_`,y,`${d("rules")}
## ${o(n("Address and conventions"))}`,f(e),R(s.RULES),`#### ${o(n("Example of a failure"))}`,f(s.ERROR_EX,"json"),s.GROUPS.map(r=>u(`${d(r.key)}
## ${o(r.title())}`,s.ENDPOINTS.filter(l=>l.group===r.key).map(l=>g(l,e)))),`${d("webhook")}
## Webhook`,R(s.WEBHOOK_RULES),`#### ${o(n("Request headers"))}`,E(s.WEBHOOK_HEADERS),s.WEBHOOKS.map(T),`${d("errors")}
## ${o(n("Error codes"))}`,S(Object.keys(s.ERRORS)))}
`}export{P as markdownDocument};
