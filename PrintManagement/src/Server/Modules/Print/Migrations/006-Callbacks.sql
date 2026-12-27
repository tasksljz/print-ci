-- 回调（设计 P14 第二期）：业务系统提交的任务状态一变，本项目主动 POST 到接入系统登记的回调地址。
-- 先写发件箱（和状态变化同一个事务），常驻任务 print.callbacks 投递；失败按退避重试，最多 CALLBACK_ATTEMPTS 次，之后放弃（业务系统可以照常查询兜底）。
ALTER TABLE print_client ADD COLUMN callback_url TEXT;
ALTER TABLE print_client ADD COLUMN callback_secret TEXT;     -- HMAC-SHA256 的密钥（原文只在生成时显示一次；签名要用原文，所以存原文）

CREATE TABLE print_callback (
  id           INTEGER PRIMARY KEY,
  event_id     TEXT NOT NULL UNIQUE,                         -- 给业务系统去重：cb_<任务>_<版本>
  client_id    INTEGER NOT NULL REFERENCES print_client (id) ON DELETE CASCADE,
  job_id       INTEGER NOT NULL REFERENCES print_job (id) ON DELETE CASCADE,
  payload_json TEXT NOT NULL,
  attempts     INTEGER NOT NULL DEFAULT 0,
  next_at      TEXT NOT NULL,
  delivered_at TEXT,
  given_up_at  TEXT,
  last_error   TEXT,
  created_at   TEXT NOT NULL
);
CREATE INDEX print_callback_due ON print_callback (delivered_at, given_up_at, next_at);
CREATE INDEX print_callback_job ON print_callback (job_id);
