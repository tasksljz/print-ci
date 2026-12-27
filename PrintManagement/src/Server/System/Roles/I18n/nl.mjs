// nl：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Display name is required": "Weergavenaam is verplicht",
  "Display name must not exceed @{max} characters": "Weergavenaam mag niet langer zijn dan @{max} tekens",
  "A role with this name already exists": "Er bestaat al een rol met deze naam",
  "The key must start with an uppercase letter and use only uppercase letters, digits and underscores, at most @{max} characters": "De code moet met een hoofdletter beginnen en mag alleen hoofdletters, cijfers en underscores bevatten, maximaal @{max} tekens",
  "Role": "Rol",
  "Set permissions": "Rechten instellen",
  "Identifier": "Kenmerk",
  "Name": "Naam",
  "Deleted at": "Verwijderd op",
  "Permissions": "Rechten",
  "Initial permissions": "Beginrechten",
  "Permission available again": "Recht weer beschikbaar",
  "A role with this key already exists": "Er bestaat al een rol met deze code",
  "Administrators always have all permissions": "Beheerders hebben altijd alle rechten",
  "The administrator role cannot be deleted": "De beheerdersrol kan niet worden verwijderd",
  "@{n} account still uses this role, it cannot be deleted": {"one":"@{n} account gebruikt deze rol nog, hij kan niet worden verwijderd","other":"@{n} accounts gebruiken deze rol nog, hij kan niet worden verwijderd"},
  "perms must be an array of permission names": "perms moet een array van rechtnamen zijn",
  "Not a currently declared permission: @{perms}": "Geen momenteel gedeclareerd recht: @{perms}",
  "Some permissions are not currently declared": "Sommige rechten zijn momenteel niet gedeclareerd",
  "Roles and permissions": "Rollen en rechten",
};
