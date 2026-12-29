/*! © 2026 effwerk · build 45e170b528d4bb83 */
var a=Object.defineProperty;var o=(e,t)=>a(e,"name",{value:t,configurable:!0});import*as n from"../../Core/Queue/Queue.mjs";import*as m from"./Commands.mjs";async function p({data:e,signal:t,run:r}){t.throwIfAborted(),await r(u=>n.enqueue(()=>m.pushAlert(u,e.alertId,e.event)))}o(p,"openapiAlertPush");export{p as default};
