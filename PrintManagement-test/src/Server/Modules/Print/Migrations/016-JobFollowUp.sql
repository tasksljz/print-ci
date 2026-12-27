-- 打印任务的现存问题（0.0.40，开发需求 T6、T7，调研 H3、M5、M7）：
--   gateway_at：最后写进来的 PrintService 时刻（事件的 occurredAt、快照的 updatedAt）：比它旧的快照、事件不改状态（M7）；
--   reconciled_at：上次对账查过的时刻：对账按它轮转，不总是查最老的那几百条（H3）；
--   cancel_requested_at：还没拿到 PrintService 任务号时就要求取消了：一拿到任务号就去取消，按幂等键也查不到的记为已取消（M5）。
ALTER TABLE print_job ADD COLUMN gateway_at TEXT;
ALTER TABLE print_job ADD COLUMN reconciled_at TEXT;
ALTER TABLE print_job ADD COLUMN cancel_requested_at TEXT;
CREATE INDEX print_job_reconcile ON print_job (status, reconciled_at);
CREATE INDEX print_job_finished ON print_job (completed_at);
