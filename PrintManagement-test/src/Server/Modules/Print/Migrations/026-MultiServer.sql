-- 一个中间层连多台打印服务器（0.0.84，用户 2026-12-29 定）：任务、事件、运维操作、IPP 发布、健康快照、连接记录都记上是哪台服务器
-- （server_id = Service PrintService 的 printservice_server.id；模块和 Service 之间不建外键）。旧数据都记到第一台（id = 1，迁移来的那台）。
ALTER TABLE print_job ADD COLUMN server_id INTEGER NOT NULL DEFAULT 1;
CREATE INDEX print_job_server ON print_job (server_id, status, id);
ALTER TABLE print_event ADD COLUMN server_id INTEGER NOT NULL DEFAULT 1;
ALTER TABLE print_operation ADD COLUMN server_id INTEGER;
UPDATE print_operation SET server_id = 1;
ALTER TABLE print_health_sample ADD COLUMN server_id INTEGER NOT NULL DEFAULT 1;
CREATE INDEX print_health_sample_server ON print_health_sample (server_id, at);
ALTER TABLE print_connection_log ADD COLUMN server_id INTEGER NOT NULL DEFAULT 1;

-- 事件流的位置和连接状态按台一行（id = 服务器 id）：原来那一行（id = 1）就是第一台的。去掉 CHECK (id = 1) 要重建表。
CREATE TABLE print_stream_new (
  id            INTEGER PRIMARY KEY,
  last_sequence INTEGER NOT NULL DEFAULT 0,
  resync_at     TEXT,
  updated_at    TEXT NOT NULL,
  last_event_id TEXT,
  state         TEXT NOT NULL DEFAULT 'DISABLED',
  error         TEXT,
  failures      INTEGER NOT NULL DEFAULT 0,
  state_at      TEXT,
  reconnect_at  TEXT
);
INSERT INTO print_stream_new (id, last_sequence, resync_at, updated_at, last_event_id, state, error, failures, state_at, reconnect_at)
SELECT id, last_sequence, resync_at, updated_at, last_event_id, state, error, failures, state_at, reconnect_at FROM print_stream;
DROP TABLE print_stream;
ALTER TABLE print_stream_new RENAME TO print_stream;

-- IPP 发布按「服务器 + 打印机名」认（两台服务器上可以有同名打印机）；别名照旧全局唯一（客户端填的地址 /print/ipp/<别名> 不变）
CREATE TABLE print_ipp_printer_new (
  id            INTEGER PRIMARY KEY,
  server_id     INTEGER NOT NULL,
  printer_name  TEXT NOT NULL COLLATE NOCASE,
  alias         TEXT NOT NULL UNIQUE COLLATE NOCASE,
  enabled       INTEGER NOT NULL DEFAULT 0,
  auth          TEXT NOT NULL DEFAULT 'password',
  networks      TEXT,
  version       INTEGER NOT NULL DEFAULT 1,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  UNIQUE (server_id, printer_name)
);
INSERT INTO print_ipp_printer_new (id, server_id, printer_name, alias, enabled, auth, networks, version, created_at, updated_at)
SELECT id, 1, printer_name, alias, enabled, auth, networks, version, created_at, updated_at FROM print_ipp_printer;
DROP TABLE print_ipp_printer;
ALTER TABLE print_ipp_printer_new RENAME TO print_ipp_printer;

-- 账号、角色能用的打印机：名单里每一项从打印机名换成 { server（服务器 id）, name }，旧名单都记到第一台
-- （迁移里读不了 json_each，按下标逐项取）
UPDATE print_printer_access
   SET printers = (
     WITH RECURSIVE i(n) AS (SELECT 0 UNION ALL SELECT n + 1 FROM i WHERE n + 1 < json_array_length(print_printer_access.printers))
     SELECT coalesce(json_group_array(json_object('server', 1, 'name', json_extract(print_printer_access.printers, '$[' || n || ']'))), '[]')
       FROM i
      WHERE json_array_length(print_printer_access.printers) > 0
        AND json_type(print_printer_access.printers, '$[' || n || ']') = 'text');
