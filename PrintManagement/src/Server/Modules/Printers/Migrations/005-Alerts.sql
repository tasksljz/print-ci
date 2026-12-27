-- 多打自动暂停的告警（0.0.24 从打印模块搬来，设计 P10）：收到 printer.paused（reason = overprint）时开一条，printer.resumed 时关掉；
-- 按快照对账时补开、补关（快照里打印机的 printing.paused / pausedReason）。旧的 print_alert 不拷：连上 PrintService 后按快照重新开出来。
CREATE TABLE printers_alert (
  id            INTEGER PRIMARY KEY,
  source_id     INTEGER NOT NULL REFERENCES printers_source (id),
  printer_name  TEXT NOT NULL,
  opened_at     TEXT NOT NULL,
  closed_at     TEXT,
  closed_by     TEXT                                 -- 恢复的人（printer.resumed 的 by）；对账关掉的为 NULL
);
CREATE INDEX printers_alert_open ON printers_alert (source_id, closed_at, printer_name);
