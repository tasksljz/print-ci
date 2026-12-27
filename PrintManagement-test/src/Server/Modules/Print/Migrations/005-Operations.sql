-- 运维（设计 §7 第 3 条）：打印服务的健康快照（每小时一条，看句柄数这类长期趋势）、运维操作的记录（清空队列、重启打印服务）。

-- PrintGateway 的 /api/health 每小时记一条（print.health 任务）：PrintGateway 建议中间层定期记 process.handles，观察句柄是否缓慢增长
CREATE TABLE print_health_sample (
  id          INTEGER PRIMARY KEY,
  at          TEXT NOT NULL,
  status      TEXT,                                -- healthy / degraded / unhealthy；连不上为 NULL
  version     TEXT,
  handles     INTEGER,
  threads     INTEGER,
  working_mb  INTEGER,
  error       TEXT                                 -- 连不上时的原因
);
CREATE INDEX print_health_sample_at ON print_health_sample (at);

-- 运维操作：作用到整台服务器（清空 Windows 队列会连员工直接打印的作业一起删），记下谁、什么时候、结果
CREATE TABLE print_operation (
  id           INTEGER PRIMARY KEY,
  kind         TEXT NOT NULL,                      -- PURGE_QUEUE / RESTART_SPOOLER
  printer_code TEXT,
  user_id      TEXT,
  at           TEXT NOT NULL,
  result_json  TEXT NOT NULL
);
CREATE INDEX print_operation_at ON print_operation (at);
