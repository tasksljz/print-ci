/*! © 2026 effwerk · build 988d4444e20b1cc5 */
import*as o from"../../../service/api.js";const i=({state:t,severity:e,q:s,codes:p})=>({state:t,severity:e,q:s,codes:p}),n=(t,e)=>o.get("/printers/faults",{...i(t),page:t.page,pageSize:t.pageSize},e),r=(t,e,s)=>o.get("/printers/faults/counts",{...i(e),group:t},s);export{r as counts,n as list};
