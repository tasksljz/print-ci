-- 在界面上修改的系统设置（DESIGN §3「在界面上修改的设置」）：一节一行，覆盖 Config.mjs 里同一节的值，没有这一行就照 Config.mjs。
--   section：设置的节（目前只有 log：各流的级别、保留天数，按模块调的级别）；value：覆盖的值（JSON，只含与 Config.mjs 不同的项）；
--   updated_at：最后一次保存的时刻；updated_by：保存的账号 id（不建外键，账号在另一个库）。
--   只由允许的 System 模块读写（Authorizer 的 SYSTEM_EXTRAS），每次保存记审计（entity setting，entity_id = section）。
CREATE TABLE setting (
  section    TEXT PRIMARY KEY,
  value      TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT
) WITHOUT ROWID;
