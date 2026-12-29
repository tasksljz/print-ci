/*! © 2026 effwerk · build 45e170b528d4bb83 */
function r(t){t.isComposing||typeof t.data!="string"||/^\s*\d*\s*$/.test(t.data)||t.preventDefault()}async function n(t){const e=t.currentTarget,a=i=>i.normalize("NFKC").replace(/\D/g,"");a(e.value)!==e.value&&(await e.updateComplete,e.value=a(e.value))}export{n as digitsAfter,r as digitsBefore};
