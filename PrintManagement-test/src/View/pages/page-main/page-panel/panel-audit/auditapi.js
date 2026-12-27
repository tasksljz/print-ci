/*! © 2026 effwerk · build ae3201990a9ff4ab */
import*as s from"../../../../service/api.js";const c=(t,o)=>s.get("/audit",t,o),e=(t,o,a)=>s.get("/audit/counts",{...o,group:t},a);export{e as counts,c as search};
