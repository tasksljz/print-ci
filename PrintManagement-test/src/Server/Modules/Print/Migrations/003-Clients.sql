-- 接入系统（设计 P13、§7 第 2 条）：业务系统调用对外 API 用的 API Key，每个系统一个。
-- 只存 Key 的 SHA-256（原文只在生成时显示一次）；key_prefix 是前 8 位，界面上用来认是哪一把。停用后这把 Key 立即失效。
CREATE TABLE print_client (
  id           INTEGER PRIMARY KEY,
  name         TEXT NOT NULL UNIQUE,                -- 接入系统的编码，例如 wms（记在任务的 client 列上，建立后不改）
  label        TEXT NOT NULL,                       -- 显示名
  key_hash     TEXT NOT NULL UNIQUE,
  key_prefix   TEXT NOT NULL,
  enabled      INTEGER NOT NULL DEFAULT 1,
  note         TEXT,
  last_used_at TEXT,
  version      INTEGER NOT NULL DEFAULT 1,
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);

-- 业务系统提交时带的 Idempotency-Key：同一个系统同一个键只建一个任务（重发返回原任务，不会多打）
ALTER TABLE print_job ADD COLUMN client_ref TEXT;
CREATE UNIQUE INDEX print_job_client_ref ON print_job (client, client_ref);
