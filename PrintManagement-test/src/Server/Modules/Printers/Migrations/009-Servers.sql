-- 一个中间层连多台打印服务器（0.0.84，用户 2026-12-29 定）：每台服务器一行 printers_source（server_id = printservice_server.id，Service 之间、模块与 Service 之间不建外键）。
-- 原来那一行就是第一台（迁移来的 id 1）；以后加的服务器由常驻任务 printers.stream 发现后补一行（Commands.ensureSources）。
-- 软删的旧监控源不对应服务器（server_id 为 NULL），它们的故障记录、事件留着做历史。
ALTER TABLE printers_source ADD COLUMN server_id INTEGER;
UPDATE printers_source SET server_id = 1 WHERE deleted_at IS NULL;
CREATE UNIQUE INDEX printers_source_server ON printers_source (server_id) WHERE server_id IS NOT NULL;
