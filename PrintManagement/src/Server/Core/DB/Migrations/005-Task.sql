-- 后台任务队列（DESIGN §4.12.2）：模块在 commit 里入队（ctx.enqueueTask），Core/Tasks 按登记的并发执行、失败退避重试、超时把限时翻倍。
--   type：任务类型（manifest tasks 的 name，以模块 key 开头）
--   key：去重（可选）：同一类型、同一个 key 只有一条没完成的（queued / running / retry）
--   grp：分组（可选，只给 serial 的类型）：同一组按 id 顺序一条一条执行
--   data：JSON，只放标识（≤ 4 KB）
--   state：queued 等待 | running 执行中 | retry 等待重试 | done 完成 | failed 已放弃 | cancelled 已取消
--   attempts：已执行次数；run_after：不早于这个时刻执行；timeout_ms：下一次执行的限时（0 = 取登记的 timeout.start）
--   error：最近一次失败的原因；created_at / started_at / finished_at：入队、最近一次开始、结束（完成、放弃、取消）的时刻
-- 由 maintenance.purge-idempotency 顺带清理（完成的保留 tasks.keepDays 天，放弃、取消的保留 tasks.keepFailedDays 天）。
CREATE TABLE task (
  id          INTEGER PRIMARY KEY,
  type        TEXT NOT NULL,
  key         TEXT,
  grp         TEXT,
  data        TEXT NOT NULL,
  state       TEXT NOT NULL,
  attempts    INTEGER NOT NULL DEFAULT 0,
  run_after   TEXT NOT NULL,
  timeout_ms  INTEGER NOT NULL,
  error       TEXT,
  created_at  TEXT NOT NULL,
  started_at  TEXT,
  finished_at TEXT
);
CREATE INDEX task_due ON task (state, run_after, id);
CREATE INDEX task_type ON task (type, state, id);
CREATE INDEX task_key ON task (type, key) WHERE key IS NOT NULL;
CREATE INDEX task_grp ON task (type, grp, id) WHERE grp IS NOT NULL;
CREATE INDEX task_finished_at ON task (finished_at);
-- 升级之前因超时、内存不足、崩溃失败的缩略图（以前不再重试）：交给缩略图重做任务（DESIGN §4.10「缩略图」）
INSERT INTO task (type, key, data, state, attempts, run_after, timeout_ms, created_at)
  SELECT 'files.thumbnail', id, json_object('id', id), 'queued', 0, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), 0, strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
  FROM file WHERE thumb_state IN ('timeout', 'memory', 'crash');
