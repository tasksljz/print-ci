-- 审计日志查询（DESIGN §4.11）按对象走索引：「用户」选项按 (entity, user_id) 跳着取操作人，日期头尾按 (entity, at) 取
CREATE INDEX audit_log_entity_user ON audit_log (entity, user_id);
CREATE INDEX audit_log_entity_at ON audit_log (entity, at);
