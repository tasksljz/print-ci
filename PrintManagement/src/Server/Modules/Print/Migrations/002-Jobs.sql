-- 打印任务（设计 §2.3、§6）：本地先记一条「要提交」的任务，再交给 PrintGateway；之后的状态由事件流（常驻任务 print.events）和每小时对账更新。
-- PrintGateway 的任务查询不返回单号、事件只保留 24 小时、幂等键只保留 7 天，所以单号、来源、提交人、历史都存在这里。

CREATE TABLE print_job (
  id              INTEGER PRIMARY KEY,
  idem_key        TEXT NOT NULL UNIQUE,             -- 交给 PrintGateway 的幂等键：本项目提交的是 pm:<id>，补打是 PrintGateway 定的 retry:{原任务}:{n}
  gateway_job_id  TEXT UNIQUE,                      -- PrintGateway 的 jobId；NULL = 还没提交成功（SUBMITTING）或被拒绝（REJECTED）
  origin_job_id   INTEGER REFERENCES print_job (id) ON DELETE RESTRICT,  -- 补打：原任务
  source          TEXT NOT NULL,                    -- 枚举 SOURCE：从哪里提交的
  submitted_by    TEXT,                             -- 提交人（账号 UUID；业务系统经 API 提交时为 NULL）
  client          TEXT,                             -- 业务系统经 API 提交时：哪个接入系统（API Key 的名字）
  document_name   TEXT,                             -- 单号（PrintGateway 的 documentName）
  doctype_code    TEXT,                             -- 单据类型编码（提交时的快照，单据类型删了也看得懂）
  station_code    TEXT,
  printer_code    TEXT,                             -- 本项目的打印机编号（提交时的快照）
  printer_name    TEXT NOT NULL,                    -- Windows 打印机名
  chosen_by       TEXT,                             -- 怎么选中这台打印机的：explicit / binding / rule / default（Domain.choosePrinter）
  format          TEXT NOT NULL,                    -- 枚举 FORMAT
  copies          INTEGER NOT NULL,
  file_id         TEXT REFERENCES file (id),        -- 工作台上传的文件（关联后不会被孤儿清理删掉）；API、PDA 提交的内容不存文件
  file_sha256     TEXT,                             -- 内容的 SHA-256：同一个文件默认只打一次（设计 §5.4 第 4 条）
  status          TEXT NOT NULL,                    -- 枚举 JOB_STATUS
  outcome         TEXT,                             -- 终态才有：full / partial / none / unknown
  confirmed_copies INTEGER NOT NULL DEFAULT 0,
  labels_per_copy INTEGER,                          -- 每份几张（DA LABEL 这类拆分后才知道）
  page_count      INTEGER,
  confirmation_level TEXT,                          -- L0–L3
  blocked_by      TEXT,                             -- 等待中：PAPER_OUT 等
  error_code      TEXT,
  error_message   TEXT,
  last_sequence   INTEGER NOT NULL DEFAULT 0,       -- 已处理的最大事件 sequence：只接受更新的状态（事件可能重复、乱序）
  version         INTEGER NOT NULL DEFAULT 1,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL,
  completed_at    TEXT
);
CREATE INDEX print_job_status ON print_job (status, id);
CREATE INDEX print_job_created ON print_job (created_at, id);
CREATE INDEX print_job_document ON print_job (document_name);
CREATE INDEX print_job_sha ON print_job (file_sha256);
CREATE INDEX print_job_origin ON print_job (origin_job_id);

-- 收到的事件（去重 + 任务历史）：任务事件带 job_id；打印机事件（多打自动暂停等）job_id 为 NULL
CREATE TABLE print_event (
  id           INTEGER PRIMARY KEY,
  event_id     TEXT NOT NULL UNIQUE,                -- PrintGateway 的 eventId（按它去重）
  sequence     INTEGER NOT NULL,
  type         TEXT NOT NULL,                       -- 例如 job.completed、printer.paused
  job_id       INTEGER REFERENCES print_job (id) ON DELETE CASCADE,
  printer_name TEXT,
  occurred_at  TEXT NOT NULL,
  data_json    TEXT NOT NULL
);
CREATE INDEX print_event_job ON print_event (job_id, sequence);
CREATE INDEX print_event_type ON print_event (type, id);

-- 事件流的位置（只有一行 id = 1）：断线后作为 Last-Event-ID 续传；resync 之后记下时刻
CREATE TABLE print_stream (
  id            INTEGER PRIMARY KEY CHECK (id = 1),
  last_sequence INTEGER NOT NULL DEFAULT 0,
  resync_at     TEXT,
  updated_at    TEXT NOT NULL
);
INSERT INTO print_stream (id, last_sequence, updated_at) VALUES (1, 0, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));

-- 多打自动暂停的告警（设计 P10）：收到 printer.paused（reason = overprint）时开一条，printer.resumed 时关掉
CREATE TABLE print_alert (
  id           INTEGER PRIMARY KEY,
  printer_name TEXT NOT NULL,
  kind         TEXT NOT NULL,                       -- 目前只有 OVERPRINT
  opened_at    TEXT NOT NULL,
  closed_at    TEXT,
  closed_by    TEXT                                 -- 恢复的人（PrintGateway 事件里的 by）
);
CREATE INDEX print_alert_open ON print_alert (closed_at, printer_name);
