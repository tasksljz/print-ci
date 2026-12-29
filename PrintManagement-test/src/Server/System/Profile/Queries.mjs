/*! © 2026 effwerk · build 5398008ea3a671c9 */
var e=Object.defineProperty;var o=(r,a)=>e(r,"name",{value:a,configurable:!0});function n(r){return i(r,r.user.id)}o(n,"avatar");function i(r,a){const l=r.db.get("SELECT a.file_id, a.color FROM profile_avatar a WHERE a.id = ?",[a]);return{fileId:l?.file_id??null,color:l?.color??null}}o(i,"avatarOf");export{n as avatar,i as avatarOf};
