/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import*as n from"../../../service/api.js";const o=({kind:e,q:t,codes:s})=>({kind:e,q:t,codes:s}),i=(e,t)=>n.get("/printers/events",{...o(e),page:e.page,pageSize:e.pageSize},t),p=(e,t,s)=>n.get("/printers/events/counts",{...o(t),group:e},s);export{p as counts,i as list};
