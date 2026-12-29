// zh-Hans：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Maintenance": "维护",
  "Purge expired records": "清理过期记录",
  "Deletes expired idempotency cache entries, job records older than 90 days, and sign-in records and background tasks past their retention period.": "删除过期的幂等缓存、90 天前的任务记录，以及超过保留期限的登录记录和后台任务。",
  "Purge unattached files": "清理未关联的文件",
  "Deletes uploaded files that have remained unattached or unreferenced for more than 24 hours, and temporary files older than 24 hours.": "删除超过 24 小时仍未关联或已不再被引用的上传文件，以及超过 24 小时的临时文件。",
  "Delete expired logs": "删除过期日志",
  "Deletes log directories older than the retention period set for each log stream.": "按各日志流设置的保留天数删除过期的日志目录。",
  "Check data integrity": "检查数据完整性",
  "Checks that the file records in the database match the files on disk and that referenced files exist. Results are written to the system log; no data is changed.": "检查数据库中的文件记录与磁盘上的文件是否一致、被引用的文件是否存在。结果写入系统日志，不修改任何数据。",
  "Generate missing thumbnails": "生成缺少的缩略图",
  "Generates thumbnails for uploaded images that do not have one yet.": "为尚无缩略图的上传图片生成缩略图。",
};
