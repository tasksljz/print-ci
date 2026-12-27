// nl：框架语言包（docs/I18N.md §4）：框架文件，项目不改；缺的键显示英文源串。
// 由 dev/tools/lang-sync.mjs 维护：新键值为空串（等着翻译），源码里不再用的键加 __DEPRECATED__ 前缀保留。
export default {
  "Maintenance": "Onderhoud",
  "Purge expired records": "Verlopen gegevens opschonen",
  "Deletes expired idempotency cache entries, job records older than 90 days, and sign-in records and background tasks past their retention period.": "Verwijdert verlopen items uit de idempotentiecache, taakgegevens ouder dan 90 dagen, en aanmeldgegevens en achtergrondtaken waarvan de bewaartermijn is verstreken.",
  "Purge unattached files": "Niet-gekoppelde bestanden opschonen",
  "Deletes uploaded files that have remained unattached or unreferenced for more than 24 hours, and temporary files older than 24 hours.": "Verwijdert geüploade bestanden die langer dan 24 uur niet gekoppeld zijn of waarnaar niet meer wordt verwezen, en tijdelijke bestanden ouder dan 24 uur.",
  "Delete expired logs": "Verlopen logboeken verwijderen",
  "Deletes log directories older than the retention period set for each log stream.": "Verwijdert logboekmappen die ouder zijn dan de bewaartermijn die voor de betreffende logboekstroom is ingesteld.",
  "Check data integrity": "Gegevensintegriteit controleren",
  "Checks that the file records in the database match the files on disk and that referenced files exist. Results are written to the system log; no data is changed.": "Controleert of de bestandsgegevens in de database overeenkomen met de bestanden op schijf en of bestanden waarnaar wordt verwezen bestaan. De resultaten worden in het systeemlogboek geschreven; er worden geen gegevens gewijzigd.",
  "Generate missing thumbnails": "Ontbrekende miniaturen genereren",
  "Generates thumbnails for uploaded images that do not have one yet.": "Genereert miniaturen voor geüploade afbeeldingen die er nog geen hebben.",
};
