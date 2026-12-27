-- 改连 PrintService（0.0.21：PrintGateway + PrinterMonitor 合并成一个服务，旧接口不保留）。
-- 事件流的 id: 变成 `任务事件序号/打印机事件编号`（API.md §3.3），续传要原样带回整串，只存数字会被当作打印机一侧的编号。
-- 旧的位置（PrintGateway 的 sequence）作废：last_event_id 为 NULL 时按新订阅连接，此后的事件照收，之前没收到的由每小时的对账补上。
ALTER TABLE print_stream ADD COLUMN last_event_id TEXT;
UPDATE print_stream SET last_sequence = 0 WHERE id = 1;
