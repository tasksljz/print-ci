/*! © 2026 effwerk · build 988d4444e20b1cc5 */
var r=Object.defineProperty;var t=(e,a)=>r(e,"name",{value:a,configurable:!0});import*as u from"../../Core/Queue/Queue.mjs";import*as l from"./Commands.mjs";async function o({data:e,run:a}){await a(n=>u.enqueue(()=>l.publishAlertChanged(n,e?.alertId??null)))}t(o,"alertChanged");export{o as default};
