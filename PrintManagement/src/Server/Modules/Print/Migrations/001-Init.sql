-- 打印管理的配置表（设计 §2.3、§5.2）：打印机编号、单据类型、工位、规则。
-- 打印机本身在 PrintGateway 里（按 Windows 打印队列名 printer_name 关联）；这里只记本项目自己的短编号和显示名。
-- 删除一律硬删：被规则引用时不能删（外键 RESTRICT，Commands 里先查、给出可读的提示）。乐观锁用 version。

CREATE TABLE print_printer (
  id           INTEGER PRIMARY KEY,
  code         TEXT NOT NULL UNIQUE,                      -- 本项目的编号，例如 P001（贴在打印机上的标签印它）
  printer_name TEXT NOT NULL UNIQUE COLLATE NOCASE,       -- PrintGateway 的 printerName（Windows 队列名，不区分大小写）
  label        TEXT NOT NULL,                             -- 显示名，例如「发货区 1 面单」
  note         TEXT,
  version      INTEGER NOT NULL DEFAULT 1,
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);

CREATE TABLE print_doctype (
  id          INTEGER PRIMARY KEY,
  code        TEXT NOT NULL UNIQUE,                       -- 业务系统提交时带的单据类型编码，例如 label、da-label
  name        TEXT NOT NULL,
  format      TEXT NOT NULL,                              -- 枚举 FORMAT：PDF / ZPL
  layout_json TEXT,                                       -- 版面：提交时作为 PrintGateway 的 layout（仅 PDF）；NULL = 用打印机档案的默认版面
  note        TEXT,
  version     INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);

CREATE TABLE print_station (
  id         INTEGER PRIMARY KEY,
  code       TEXT NOT NULL UNIQUE,                        -- 工位编码，例如 ship-1
  name       TEXT NOT NULL,
  note       TEXT,
  version    INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

-- 规则：单据类型 + 工位 → 打印机；station_id 为 NULL 是这个单据类型的默认打印机（设计 §5.1 第 3、4 步）
CREATE TABLE print_rule (
  id          INTEGER PRIMARY KEY,
  doctype_id  INTEGER NOT NULL REFERENCES print_doctype (id) ON DELETE RESTRICT,
  station_id  INTEGER REFERENCES print_station (id) ON DELETE RESTRICT,
  printer_id  INTEGER NOT NULL REFERENCES print_printer (id) ON DELETE RESTRICT,
  version     INTEGER NOT NULL DEFAULT 1,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);
-- 同一单据类型 + 工位只有一条（默认那条也只有一条：NULL 换成 0 参与唯一判断）
CREATE UNIQUE INDEX print_rule_target ON print_rule (doctype_id, IFNULL(station_id, 0));
CREATE INDEX print_rule_printer ON print_rule (printer_id);
CREATE INDEX print_rule_station ON print_rule (station_id);

-- 预置的单据类型（设计 §4、§5.4）：PDA 模拟单据用的三种 + DA LABEL（A4 横向 2×2 拆成单张，空白格跳过）
INSERT INTO print_doctype (code, name, format, layout_json, note, created_at, updated_at) VALUES
  ('label', '面单 100×150', 'PDF', NULL, NULL, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('tag', '标签（ZPL）', 'ZPL', NULL, NULL, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('a4', 'A4 文档', 'PDF', NULL, NULL, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  ('da-label', 'DA LABEL（A4 横向 2×2）', 'PDF',
   '{"fit":"fit","align":"center","rotate":90,"split":{"grid":{"columns":2,"rows":2},"skipBlank":true}}',
   '条码随标签转 90 度并缩放约 95%，打出后请扫码确认可读。',
   strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));
