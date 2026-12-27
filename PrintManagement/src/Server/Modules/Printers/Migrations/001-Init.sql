-- 打印机管理的表：监控源（PrinterMonitor 实例）、资产台账、收到的事件、故障记录。
-- 打印机本身不落库：状态、耗材、队列每次实时向 PrinterMonitor 查询；本地只存 PrinterMonitor 不保存的东西。
-- 时间点存 UTC ISO（毫秒）；业务日期存 TEXT YYYY-MM-DD；created_by 存用户 UUID（账号在另一个库，不建外键）。

-- 监控源：一台 PrinterMonitor。凭据（API Key、Webhook 密钥）不能写在 Config.mjs 里（RULES §2），所以存在这里、由界面管理。
CREATE TABLE printers_source (
  id             INTEGER PRIMARY KEY,
  name           TEXT NOT NULL,
  base_url       TEXT NOT NULL,                    -- 例如 http://127.0.0.1:5200（不带 /api）
  api_key        TEXT,                             -- 非本机调用时带 X-Api-Key；本机免鉴权时为 NULL
  webhook_token  TEXT NOT NULL UNIQUE,             -- Webhook 地址里的不可猜标识（/api/v1/printers/webhook/<token>）
  webhook_secret TEXT NOT NULL,                    -- PrinterMonitor 配置里的 secret，用于校验 X-Signature
  enabled        INTEGER NOT NULL DEFAULT 1,
  last_event_at  TEXT,                             -- 最近一次收到 Webhook 的时间
  last_epoch     TEXT,                             -- 最近一次收到的事件所在的 PrinterMonitor 纪元
  last_sync_at   TEXT,                             -- 最近一次对账（按快照补齐故障记录）的时间
  version        INTEGER NOT NULL DEFAULT 1,
  created_by     TEXT,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL,
  deleted_at     TEXT
);

-- 资产台账：PrinterMonitor 没有的信息，按「监控源 + 队列名」对应一台打印机（队列改名时随 printer.renamed 一起改）。
CREATE TABLE printers_asset (
  id             INTEGER PRIMARY KEY,
  source_id      INTEGER NOT NULL REFERENCES printers_source (id),
  printer_name   TEXT NOT NULL,
  asset_no       TEXT,
  department     TEXT,
  keeper         TEXT,                             -- 负责人（自由文本，不一定是系统账号）
  purchase_date  TEXT,                             -- 业务日期
  warranty_until TEXT,                             -- 业务日期，最后一天仍在保
  note           TEXT,
  version        INTEGER NOT NULL DEFAULT 1,
  created_by     TEXT,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL,
  UNIQUE (source_id, printer_name)
);

-- 收到的事件（打印机增删改名、配置变化、状态变化、打印服务停止 / 恢复）；队列作业的事件太多，不存。
CREATE TABLE printers_event (
  id            INTEGER PRIMARY KEY,
  source_id     INTEGER NOT NULL REFERENCES printers_source (id),
  event_id      TEXT NOT NULL,                     -- PrinterMonitor 的 eventId，重发时据此去重
  epoch         TEXT NOT NULL,
  sequence      INTEGER NOT NULL,
  event_type    TEXT NOT NULL,                     -- 原样的事件类型，例如 printer.statusChanged
  kind          TEXT NOT NULL,                     -- Enums.EVENT_KIND：STATUS | CONFIG | SYSTEM
  printer_name  TEXT,                              -- 系统事件为 NULL
  summary       TEXT NOT NULL,                     -- JSON：给列表显示的摘要（不存整份信封）
  occurred_at   TEXT NOT NULL,
  received_at   TEXT NOT NULL,
  UNIQUE (source_id, event_id)
);
CREATE INDEX printers_event_time ON printers_event (occurred_at, id);
CREATE INDEX printers_event_printer ON printers_event (source_id, printer_name, occurred_at);

-- 故障记录：一台打印机的一个状况（缺纸、卡纸……）或离线，从出现到消失算一条。
CREATE TABLE printers_fault (
  id            INTEGER PRIMARY KEY,
  source_id     INTEGER NOT NULL REFERENCES printers_source (id),
  printer_name  TEXT NOT NULL,
  kind          TEXT NOT NULL,                     -- 状况码（PAPER_OUT …）或 OFFLINE
  severity      TEXT NOT NULL,                     -- Enums.SEVERITY：FAULT | WARNING
  started_at    TEXT NOT NULL,
  ended_at      TEXT,                              -- NULL = 仍未消失
  end_reason    TEXT                               -- Enums.END_REASON：EVENT | SYNC | REMOVED
);
CREATE INDEX printers_fault_open ON printers_fault (source_id, printer_name, ended_at);
CREATE INDEX printers_fault_time ON printers_fault (started_at, id);
