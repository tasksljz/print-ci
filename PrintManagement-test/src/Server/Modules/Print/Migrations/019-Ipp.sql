-- 0.0.44（IPP 方案 §6）：打印机对外提供 IPP（每台单独设置，缺省不启用）、本模块的界面设置、个人 IPP 密码，任务上记 IPP 的自报用户和来源 IP。

-- IPP 发布：哪些打印机对外提供 IPP、地址里的名字、认证方式。按打印机名（PrintService 的 name）记。
CREATE TABLE print_ipp_printer (
  id            INTEGER PRIMARY KEY,
  printer_name  TEXT NOT NULL UNIQUE COLLATE NOCASE,   -- PrintService 的打印机名（Windows 队列名）
  alias         TEXT NOT NULL UNIQUE COLLATE NOCASE,   -- 地址里的名字：/print/ipp/<alias>，小写字母、数字、连字符
  enabled       INTEGER NOT NULL DEFAULT 0,            -- 是否对外提供 IPP，缺省不启用
  auth          TEXT NOT NULL DEFAULT 'password',      -- 认证方式：none（不认证）/ network（只允许网段）/ password（个人 IPP 密码）
  networks      TEXT,                                  -- auth = network 时允许的网段（CIDR，逗号分隔）
  version       INTEGER NOT NULL DEFAULT 1,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL
);

-- 本模块在界面上设置的值（键 → 值）：ipp.host（IPP 对外地址）、ipp.tls（是否另给 ipps 地址）、ipp.personal（个人 IPP 密码功能开关）
CREATE TABLE print_setting (
  key           TEXT PRIMARY KEY,
  value         TEXT NOT NULL,
  version       INTEGER NOT NULL DEFAULT 1,
  updated_at    TEXT NOT NULL
);

-- 个人 IPP 密码：一个账号一条；user_id 指向账号库，不建外键。只存散列，原文只在生成时显示一次。
CREATE TABLE print_ipp_credential (
  id            INTEGER PRIMARY KEY,
  user_id       TEXT NOT NULL UNIQUE,
  secret_hash   TEXT NOT NULL,
  last_used_at  TEXT,
  last_used_ip  TEXT,
  version       INTEGER NOT NULL DEFAULT 1,
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL
);

-- IPP 的 requesting-user-name（客户端自报，只作显示）、提交来源 IP（IPP、对外 API）
ALTER TABLE print_job ADD COLUMN requesting_user TEXT;
ALTER TABLE print_job ADD COLUMN client_ip TEXT;
CREATE INDEX print_job_ipp ON print_job (printer_name, source, submitted_by) WHERE source = 'IPP';

-- 内置的「IPP」单据类型：IPP 任务只为统计归类，不设版面（客户端给的参数按任务带）；界面上不许删
INSERT OR IGNORE INTO print_doctype (code, name, format, layout_json, note, created_at, updated_at)
VALUES ('ipp', 'IPP', 'PDF', NULL, 'Built-in: jobs printed through IPP', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));
