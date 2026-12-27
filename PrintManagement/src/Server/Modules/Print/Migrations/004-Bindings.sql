-- 打印机绑定（设计 §3、P5、P6）：PDA 扫打印机标签上的二维码，把这台打印机独占绑定到「这个账号 + 这台设备」。
-- 一台打印机同时只有一条（printer_id 唯一，两个人同时扫码只有一个人绑得上）；一台设备同时也只有一条（device_id 唯一：扫别的打印机就是换绑）。
-- 超过 modules.print.bindingHours 没有用（打印）就算失效，用到时当场判断，每小时的清理任务删掉；账号停用、删除后也算失效（删除时由钩子删掉）。
CREATE TABLE print_binding (
  id           INTEGER PRIMARY KEY,
  printer_id   INTEGER NOT NULL UNIQUE REFERENCES print_printer (id) ON DELETE CASCADE,
  user_id      TEXT NOT NULL,                      -- 账号 UUID（账号在另一个库，不建外键）
  device_id    TEXT NOT NULL UNIQUE,               -- 浏览器第一次打开 PDA 页签时生成的随机号（存在那台设备上）
  device_name  TEXT,                               -- 设备的名字，例如 PDA-03（在 PDA 页签里起）
  bound_at     TEXT NOT NULL,
  last_used_at TEXT NOT NULL
);
CREATE INDEX print_binding_user ON print_binding (user_id);
