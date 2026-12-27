-- 告警推送（0.0.43，开发需求第七节、T20）：接入系统可以订阅告警（alert.raised / cleared / acknowledged），和任务回调走同一条投递（后台任务 print.callback、同一把密钥、同样的签名和重试）。
--   print_client.alert_push：订不订（缺省不订）；alert_level：最低推到哪一级（CRITICAL / WARNING / INFO，接口校验）；
--   alert_url：告警另推的地址（空 = 用回调地址）。
--   print_callback 改成任务回调和告警推送共用：job_id 可空，加 alert_id（共用 Service PrintAlerts 的告警 id，不建外键：模块与 Service 之间不建）、
--   url（这一条推到哪；空 = 接入系统的回调地址）。按 SQLite 的 12 步重建（关外键、检查由框架做）。
ALTER TABLE print_client ADD COLUMN alert_push INTEGER NOT NULL DEFAULT 0;
ALTER TABLE print_client ADD COLUMN alert_level TEXT NOT NULL DEFAULT 'CRITICAL';
ALTER TABLE print_client ADD COLUMN alert_url TEXT;

CREATE TABLE print_callback_new (
  id           INTEGER PRIMARY KEY,
  event_id     TEXT NOT NULL UNIQUE,
  client_id    INTEGER NOT NULL REFERENCES print_client (id) ON DELETE CASCADE,
  job_id       INTEGER REFERENCES print_job (id) ON DELETE CASCADE,
  alert_id     INTEGER,
  url          TEXT,
  payload_json TEXT NOT NULL,
  attempts     INTEGER NOT NULL DEFAULT 0,
  next_at      TEXT NOT NULL,
  delivered_at TEXT,
  given_up_at  TEXT,
  last_error   TEXT,
  created_at   TEXT NOT NULL,
  queued_at    TEXT
);
INSERT INTO print_callback_new (id, event_id, client_id, job_id, payload_json, attempts, next_at, delivered_at, given_up_at, last_error, created_at, queued_at)
  SELECT id, event_id, client_id, job_id, payload_json, attempts, next_at, delivered_at, given_up_at, last_error, created_at, queued_at FROM print_callback;
DROP TABLE print_callback;
ALTER TABLE print_callback_new RENAME TO print_callback;
CREATE INDEX print_callback_due ON print_callback (delivered_at, given_up_at, next_at);
CREATE INDEX print_callback_job ON print_callback (job_id);
CREATE INDEX print_callback_alert ON print_callback (alert_id);
