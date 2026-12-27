-- 去掉「打印机编号」（0.0.32，用户决定）：打印机一律用 Windows 里的打印机名（PrintService 的 name）认，没有编号、显示名、备注；删掉 print_printer。
-- 1. PDA 绑定改按打印机名：print_binding 的 printer_id（带外键）换成 printer_name（唯一、不区分大小写）。
--    带外键的列不能直接 DROP COLUMN：照 SQLite 官方 12 步重建（外键的开关与检查由框架做），打印机名从 print_printer 对过来。
CREATE TABLE print_binding_new (
  id           INTEGER PRIMARY KEY,
  printer_name TEXT NOT NULL UNIQUE COLLATE NOCASE,  -- PrintService 的打印机名（Windows 队列名）；一台打印机同时只有一条
  user_id      TEXT NOT NULL,                      -- 账号 UUID（账号在另一个库，不建外键）
  device_id    TEXT NOT NULL UNIQUE,               -- 浏览器第一次打开 PDA 页签时生成的随机号（存在那台设备上）
  device_name  TEXT,                               -- 设备的名字，例如 PDA-03（在 PDA 页签里起）
  bound_at     TEXT NOT NULL,
  last_used_at TEXT NOT NULL
);
INSERT INTO print_binding_new (id, printer_name, user_id, device_id, device_name, bound_at, last_used_at)
  SELECT b.id, p.printer_name, b.user_id, b.device_id, b.device_name, b.bound_at, b.last_used_at
    FROM print_binding b JOIN print_printer p ON p.id = b.printer_id;
DROP TABLE print_binding;
ALTER TABLE print_binding_new RENAME TO print_binding;
CREATE INDEX print_binding_user ON print_binding (user_id);

-- 2. 运维操作记录上的打印机：原来记编号，改记打印机名。列只改名（RENAME COLUMN 不用重建表）；老记录的编号按 print_printer 换成名字，
--    对不上的（编号早就去掉了）原样留着。
UPDATE print_operation SET printer_code = (SELECT p.printer_name FROM print_printer p WHERE p.code = print_operation.printer_code)
  WHERE printer_code IN (SELECT code FROM print_printer);
ALTER TABLE print_operation RENAME COLUMN printer_code TO printer_name;

-- 3. 任务记录上的 printer_code 留着（老任务的编号快照，不再显示）；新任务写 NULL，打印机看 printer_name。
DROP TABLE print_printer;
