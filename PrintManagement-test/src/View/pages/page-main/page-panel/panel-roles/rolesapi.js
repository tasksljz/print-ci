/*! © 2026 effwerk · build 5398008ea3a671c9 */
import*as o from"../../../../service/api.js";const r=e=>o.get("/roles",void 0,e),n=e=>o.post("/roles",e),s=(e,t)=>o.patch(`/roles/${encodeURIComponent(e)}`,{label:t}),p=(e,t)=>o.put(`/roles/${encodeURIComponent(e)}/perms`,t),c=e=>o.del(`/roles/${encodeURIComponent(e)}`);export{n as create,r as matrix,c as remove,s as rename,p as setPerms};
