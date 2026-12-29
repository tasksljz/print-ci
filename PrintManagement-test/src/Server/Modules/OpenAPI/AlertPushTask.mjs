/*! © 2026 effwerk · build 5398008ea3a671c9 */
var a=Object.defineProperty;var o=(e,t)=>a(e,"name",{value:t,configurable:!0});import*as n from"../../Core/Queue/Queue.mjs";import*as m from"./Commands.mjs";async function p({data:e,signal:t,run:r}){t.throwIfAborted(),await r(u=>n.enqueue(()=>m.pushAlert(u,e.alertId,e.event)))}o(p,"openapiAlertPush");export{p as default};
