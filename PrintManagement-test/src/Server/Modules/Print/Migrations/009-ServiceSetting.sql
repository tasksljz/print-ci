-- 打印服务（PrintService）的地址和启用改在界面上设置（0.0.26，用户决定）：管理系统不一定和 PrintService 在同一台服务器上，
-- 缺省不连、也不探测；管理员在「打印服务」页签里填地址、勾启用之后才连接。原来的模块配置 gatewayUrl 去掉。
CREATE TABLE print_service (
  id          INTEGER PRIMARY KEY CHECK (id = 1),
  base_url    TEXT NOT NULL DEFAULT '',            -- 例如 http://192.168.1.20:5100（只到端口，不带路径）
  api_key     TEXT,                                -- PrintService 不在本机时要的 X-Api-Key（本机调用免鉴权）；审计里打码、接口不返回
  enabled     INTEGER NOT NULL DEFAULT 0,
  version     INTEGER NOT NULL DEFAULT 1,
  updated_by  TEXT,                                -- 账号 UUID
  updated_at  TEXT
);
INSERT INTO print_service (id) VALUES (1);

-- 事件流的连接状态（常驻任务 print.events 写，界面上提示）：state 见 Enums CONN_STATE；failures 是连续失败的次数，
-- 到了配置 retryLimit 就停止重试（STOPPED），等管理员点「重新连接」（reconnect_at 变了）或改设置
ALTER TABLE print_stream ADD COLUMN state TEXT NOT NULL DEFAULT 'DISABLED';
ALTER TABLE print_stream ADD COLUMN error TEXT;
ALTER TABLE print_stream ADD COLUMN failures INTEGER NOT NULL DEFAULT 0;
ALTER TABLE print_stream ADD COLUMN state_at TEXT;
ALTER TABLE print_stream ADD COLUMN reconnect_at TEXT;
