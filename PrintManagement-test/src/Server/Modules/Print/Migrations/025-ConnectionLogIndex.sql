-- 连接记录默认按开始时间倒排（ORDER BY l.started_at DESC, l.id DESC）：(started_at) 换成 (started_at, id)，
-- 框架不生成统计信息，默认排序列要有带 id 的索引（effKader RULES §3「查询」、DESIGN §6「列表查询的索引」）
DROP INDEX print_connection_log_started;
CREATE INDEX print_connection_log_started ON print_connection_log (started_at, id);
