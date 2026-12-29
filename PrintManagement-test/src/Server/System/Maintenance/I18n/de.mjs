// de：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Maintenance": "Wartung",
  "Purge expired records": "Abgelaufene Datensätze bereinigen",
  "Deletes expired idempotency cache entries, job records older than 90 days, and sign-in records and background tasks past their retention period.": "Löscht abgelaufene Einträge des Idempotenz-Caches, Aufgabenprotokolle, die älter als 90 Tage sind, sowie Anmeldedatensätze und Hintergrundaufgaben nach Ablauf ihrer Aufbewahrungsfrist.",
  "Purge unattached files": "Nicht zugeordnete Dateien bereinigen",
  "Deletes uploaded files that have remained unattached or unreferenced for more than 24 hours, and temporary files older than 24 hours.": "Löscht hochgeladene Dateien, die seit mehr als 24 Stunden nicht zugeordnet sind oder nicht mehr referenziert werden, sowie temporäre Dateien, die älter als 24 Stunden sind.",
  "Delete expired logs": "Abgelaufene Protokolle löschen",
  "Deletes log directories older than the retention period set for each log stream.": "Löscht Protokollverzeichnisse, die älter als die für den jeweiligen Protokollstrom festgelegte Aufbewahrungsdauer sind.",
  "Check data integrity": "Datenintegrität prüfen",
  "Checks that the file records in the database match the files on disk and that referenced files exist. Results are written to the system log; no data is changed.": "Prüft, ob die Dateidatensätze in der Datenbank mit den Dateien auf dem Datenträger übereinstimmen und referenzierte Dateien vorhanden sind. Die Ergebnisse werden in das Systemprotokoll geschrieben; es werden keine Daten geändert.",
  "Generate missing thumbnails": "Fehlende Vorschaubilder erstellen",
  "Generates thumbnails for uploaded images that do not have one yet.": "Erstellt Vorschaubilder für hochgeladene Bilder, für die noch keines vorhanden ist.",
};
