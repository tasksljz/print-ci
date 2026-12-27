// nl：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Please enter a name": "Voer een naam in",
  "The name must not exceed @{max} characters": "De naam mag niet langer zijn dan @{max} tekens",
  "There are no filter conditions": "Er zijn geen filtervoorwaarden",
  "At most @{max} saved filters are allowed": "Er zijn maximaal @{max} opgeslagen filters toegestaan",
  "A saved filter with this name already exists": "Er bestaat al een opgeslagen filter met deze naam",
  "This saved filter no longer exists": "Dit opgeslagen filter bestaat niet meer",
};
