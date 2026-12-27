-- 多打自动暂停的告警搬到打印机模块（0.0.24，printers_alert）：打印模块不再订 printer.paused / resumed。
-- 开着的告警不拷过去（模块之间不碰对方的表）：打印机模块连上 PrintService 后按快照里的 printing.paused 重新开出来。
DROP TABLE print_alert;
