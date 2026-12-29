-- 去掉「工位」（0.0.31，用户决定：没用）：打印规则只剩「单据类型 → 打印机」，一种单据类型一条（原来工位为空的那条默认规则）。
-- 按工位的规则删掉；print_rule 去掉 station_id 列（它带外键，不能直接 DROP COLUMN：照 SQLite 官方 12 步重建，外键的开关与检查由框架做）；
-- 删掉 print_station；任务记录上的工位快照 station_code 去掉。
CREATE TABLE print_rule_new (
  id          INTEGER PRIMARY KEY,
  doctype_id  INTEGER NOT NULL REFERENCES print_doctype (id) ON DELETE RESTRICT,
  printer_id  INTEGER NOT NULL REFERENCES print_printer (id) ON DELETE RESTRICT,
  version     INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);
INSERT INTO print_rule_new (id, doctype_id, printer_id, version, created_at, updated_at)
  SELECT id, doctype_id, printer_id, version, created_at, updated_at FROM print_rule WHERE station_id IS NULL;
DROP TABLE print_rule;
ALTER TABLE print_rule_new RENAME TO print_rule;
-- 一种单据类型只有一条规则
CREATE UNIQUE INDEX print_rule_target ON print_rule (doctype_id);
CREATE INDEX print_rule_printer ON print_rule (printer_id);
DROP TABLE print_station;
ALTER TABLE print_job DROP COLUMN station_code;
