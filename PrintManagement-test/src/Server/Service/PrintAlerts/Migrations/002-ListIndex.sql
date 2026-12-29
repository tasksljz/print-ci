-- 告警列表默认按出现时间倒排（ORDER BY a.raised_at DESC, a.id DESC）：补 (raised_at, id) 索引，
-- 框架不生成统计信息，默认排序列要有自己的索引（effKader RULES §3「查询」、DESIGN §6「列表查询的索引」）
CREATE INDEX printalerts_alert_raised ON printalerts_alert (raised_at, id);
