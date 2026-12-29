/*! © 2026 effwerk · build 45e170b528d4bb83 */
var o=Object.defineProperty;var m=(r,e)=>o(r,"name",{value:e,configurable:!0});import*as p from"../../Service/PrintService/Access.mjs";import*as s from"./Commands.mjs";import*as a from"./Service/IppCommands.mjs";function f(r,e){a.purgeUser(e,r),s.purgeColumns(e,r),p.purgeUser(e,r)}m(f,"userDelete");export{f as userDelete};
