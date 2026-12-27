-- 调度任务的运行记录（DESIGN §4.12「运行记录」）：每次运行结束写一行（成功、失败、超时、进程重启后的残留），
-- 管理面板「系统状态」的任务详情按任务名分页查看。cron_job 只留每个周期的最终状态，这里留每一次。
-- 与 cron_job 一起由 maintenance.purge-idempotency 顺带清理（finished_at 在 90 天前的）。
--   manual：1 = 手动触发，0 = 按计划
--   outcome：success | error（任务抛错）| timeout（超时）| residual（进程重启时仍在执行）
--   started_at：开始时刻；error：失败时的错误信息（业务任务的只给满足 runPerm 的人看，Core/Status.mjs）
CREATE TABLE cron_run (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL,
  key         TEXT NOT NULL,
  manual      INTEGER NOT NULL,
  started_at  TEXT NOT NULL,
  finished_at TEXT NOT NULL,
  outcome     TEXT NOT NULL,
  error       TEXT
);
CREATE INDEX cron_run_name ON cron_run (name, id);
CREATE INDEX cron_run_finished_at ON cron_run (finished_at);
