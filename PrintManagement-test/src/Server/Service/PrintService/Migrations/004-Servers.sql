-- 一个中间层连多台打印服务器（0.0.84，用户 2026-12-29 定）：每台 PrintService 一行，打印、打印机两个模块共用。
-- 原来只有一行的 printservice_setting 搬成第一台（id = 1，编码 default），旧表去掉。编码登记时填、之后不改（页面地址、对外 API 的 server 用它）。
-- 停用 = enabled 0（不删：任务、记录里的 server_id 还指着它）。
CREATE TABLE printservice_server (
  id           INTEGER PRIMARY KEY,
  code         TEXT NOT NULL UNIQUE COLLATE NOCASE,     -- 编码：字母、数字、连字符、下划线，最长 32
  name         TEXT NOT NULL,                           -- 名称（给人看的，可以改）
  mode         TEXT NOT NULL DEFAULT 'DIRECT',          -- DIRECT 直连 / REVERSE 反向连接（D24）
  base_url     TEXT NOT NULL DEFAULT '',                -- 直连的地址，只到端口
  api_key      TEXT,                                    -- 直连时 PrintService 要的 X-Api-Key（本机免鉴权）；不返回给页面
  service_id   TEXT UNIQUE,                             -- 反向连接的服务编号（中间层生成，抄进 PrintService 的 Upstream:ServiceId）
  channel_key  TEXT,                                    -- 反向连接的接入密钥（只显示一次；不返回给页面）
  channel_url  TEXT NOT NULL DEFAULT '',                -- PrintService 看到的接入地址（Upstream:Url）
  enabled      INTEGER NOT NULL DEFAULT 0,
  version      INTEGER NOT NULL DEFAULT 1,
  created_at   TEXT NOT NULL,
  updated_by   TEXT,                                    -- 账号 UUID（不建外键，账号在另一个库）
  updated_at   TEXT
);
INSERT INTO printservice_server (id, code, name, mode, base_url, api_key, service_id, channel_key, channel_url, enabled, version, created_at, updated_by, updated_at)
SELECT 1, 'default', 'PrintService', s.mode, s.base_url, s.api_key, s.service_id, s.channel_key, s.channel_url, s.enabled, 1,
       coalesce(s.updated_at, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')), s.updated_by, s.updated_at
  FROM printservice_setting s WHERE s.id = 1;
INSERT INTO printservice_server (id, code, name, created_at)
SELECT 1, 'default', 'PrintService', strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE NOT EXISTS (SELECT 1 FROM printservice_server);
DROP TABLE printservice_setting;

-- 忽略的打印机按服务器分（同名打印机在两台服务器上是两台）：旧数据记到第一台
CREATE TABLE printservice_ignored_new (
  id           INTEGER PRIMARY KEY,
  server_id    INTEGER NOT NULL REFERENCES printservice_server (id),
  printer_name TEXT NOT NULL COLLATE NOCASE,
  ignored_by   TEXT,
  ignored_at   TEXT NOT NULL,
  UNIQUE (server_id, printer_name)
);
INSERT INTO printservice_ignored_new (id, server_id, printer_name, ignored_by, ignored_at)
SELECT i.id, 1, i.printer_name, i.ignored_by, i.ignored_at FROM printservice_ignored i;
DROP TABLE printservice_ignored;
ALTER TABLE printservice_ignored_new RENAME TO printservice_ignored;

-- 可使用的打印服务器（按服务器分权限，方案 4.5）：没有 print.allservers 的账号只能用分给本人的 ∪ 分给本人当前角色的。
-- 账号 id、角色 key 不建外键（账号在另一个库）；servers 是服务器 id 的 JSON 数组。
CREATE TABLE printservice_access (
  id           INTEGER PRIMARY KEY,
  subject_kind TEXT NOT NULL CHECK (subject_kind IN ('user', 'role')),
  subject      TEXT NOT NULL,
  servers      TEXT NOT NULL DEFAULT '[]',
  updated_at   TEXT NOT NULL,
  UNIQUE (subject_kind, subject)
);
