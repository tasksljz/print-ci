-- 故障记录带上打印机当时报的具体告警（0.0.70，用户反馈：「需要处理」看不出是什么问题）：
-- PrintService 0.1.14 起状态里的 alerts（SNMP 告警表）在开故障时存下来，故障开着期间告警变了跟着换；只存「需要处理」「错误」「纸盒没关好」这几种笼统的。
-- JSON 数组 [{ severity, group, name, description }]（Domain.deviceAlerts 的形状）；没有为 NULL。之前的记录没有。
ALTER TABLE printers_fault ADD COLUMN alerts TEXT;
