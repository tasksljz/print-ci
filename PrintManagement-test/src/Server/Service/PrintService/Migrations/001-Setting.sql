-- 本系统连着的 PrintService（0.0.30，用户决定「只连一个、只配一次」）：地址、API Key、启用，打印、打印机两个模块共用这一份
-- （模块之间不能共用设置，所以放在 Service 里；写入只经 Settings.save，由打印模块的「打印服务」页签保存）。只有一行。
-- 缺省不连：base_url 为空、enabled = 0（管理系统不一定和 PrintService 在同一台服务器上，0.0.26 用户决定）。
CREATE TABLE printservice_setting (
  id          INTEGER PRIMARY KEY CHECK (id = 1),
  base_url    TEXT NOT NULL DEFAULT '',            -- 例如 http://192.168.1.20:5100（只到端口，不带路径）
  api_key     TEXT,                                -- PrintService 不在本机时要的 X-Api-Key（本机调用免鉴权）；不返回给页面、审计里不记原文
  enabled     INTEGER NOT NULL DEFAULT 0,
  version     INTEGER NOT NULL DEFAULT 1,
  updated_by  TEXT,                                -- 账号 UUID（不建外键，账号在另一个库）
  updated_at  TEXT
);
INSERT INTO printservice_setting (id) VALUES (1);
