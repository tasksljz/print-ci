-- 事件流按次数重试（0.0.26，用户决定）：连续失败的次数，到了配置 streamRetryLimit 就停止重试（stream_state = STOPPED），
-- 等管理员点「重新连接」（reconnect_at 变了，常驻任务据此从头再连）或改监控源的设置
ALTER TABLE printers_source ADD COLUMN stream_failures INTEGER NOT NULL DEFAULT 0;
ALTER TABLE printers_source ADD COLUMN reconnect_at TEXT;
