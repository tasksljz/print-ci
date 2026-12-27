-- 改用 SSE 订阅 PrinterMonitor 的事件流（0.0.4，effKader 0.1.543 起有常驻任务 workers）：
-- 常驻任务 printers.stream 对每个启用的监控源保持一条 GET /api/v1/events/stream，断线后带 Last-Event-ID 续传。
ALTER TABLE printers_source ADD COLUMN stream_last_id TEXT;    -- 处理完的最后一条事件的 id（`{epoch}:{sequence}`），续传用
ALTER TABLE printers_source ADD COLUMN stream_state TEXT;      -- CONNECTED / ERROR；NULL = 还没连过
ALTER TABLE printers_source ADD COLUMN stream_error TEXT;      -- 最近一次断开的原因（MonitorClient.FAILURE 或简短的说明）
ALTER TABLE printers_source ADD COLUMN stream_at TEXT;         -- stream_state 最后一次变化的时刻
