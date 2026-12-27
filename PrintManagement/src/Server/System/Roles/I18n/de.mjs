// de：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Display name is required": "Anzeigename ist erforderlich",
  "Display name must not exceed @{max} characters": "Der Anzeigename darf höchstens @{max} Zeichen lang sein",
  "A role with this name already exists": "Es gibt bereits eine Rolle mit diesem Namen",
  "The key must start with an uppercase letter and use only uppercase letters, digits and underscores, at most @{max} characters": "Die Kennung muss mit einem Großbuchstaben beginnen und darf nur Großbuchstaben, Ziffern und Unterstriche enthalten, höchstens @{max} Zeichen",
  "Role": "Rolle",
  "Set permissions": "Berechtigungen festlegen",
  "Identifier": "Kennung",
  "Name": "Name",
  "Deleted at": "Gelöscht am",
  "Permissions": "Berechtigungen",
  "Initial permissions": "Anfangsberechtigungen",
  "Permission available again": "Berechtigung wieder verfügbar",
  "A role with this key already exists": "Es gibt bereits eine Rolle mit dieser Kennung",
  "Administrators always have all permissions": "Administratoren haben immer alle Berechtigungen",
  "The administrator role cannot be deleted": "Die Administratorrolle kann nicht gelöscht werden",
  "@{n} account still uses this role, it cannot be deleted": {"one":"@{n} Konto verwendet diese Rolle noch, sie kann nicht gelöscht werden","other":"@{n} Konten verwenden diese Rolle noch, sie kann nicht gelöscht werden"},
  "perms must be an array of permission names": "perms muss ein Array von Berechtigungsnamen sein",
  "Not a currently declared permission: @{perms}": "Keine derzeit deklarierte Berechtigung: @{perms}",
  "Some permissions are not currently declared": "Einige Berechtigungen sind derzeit nicht deklariert",
  "Roles and permissions": "Rollen und Berechtigungen",
};
