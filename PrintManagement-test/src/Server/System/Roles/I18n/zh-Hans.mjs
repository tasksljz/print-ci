// zh-Hans：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Display name is required": "显示名必填",
  "Display name must not exceed @{max} characters": "显示名不能超过 @{max} 字",
  "A role with this name already exists": "已有同名角色",
  "The key must start with an uppercase letter and use only uppercase letters, digits and underscores, at most @{max} characters": "标识须以大写字母开头，仅可包含大写字母、数字和下划线，最长 @{max} 个字符",
  "Role": "角色",
  "Set permissions": "设置权限",
  "Identifier": "标识",
  "Name": "名称",
  "Deleted at": "删除时间",
  "Permissions": "权限",
  "Initial permissions": "初始权限",
  "Permission available again": "权限重新可用",
  "A role with this key already exists": "已有该标识的角色",
  "Administrators always have all permissions": "管理员固定拥有全部权限",
  "The administrator role cannot be deleted": "管理员角色不能删除",
  "@{n} account still uses this role, it cannot be deleted": "仍有 @{n} 个账号使用该角色，无法删除",
  "perms must be an array of permission names": "perms 必须是权限名数组",
  "Not a currently declared permission: @{perms}": "未声明的权限：@{perms}",
  "Some permissions are not currently declared": "包含未声明的权限",
  "Roles and permissions": "角色与权限",
};
