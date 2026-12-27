-- 工作台（DESIGN §7.12.6）：每个账号一行设置，只按 user_id（用户 UUID，账号在另一个库，不建外键）读写本人的行；不记审计。
-- shortcuts / tiles 为 NULL = 还没设置过（前端按 /auth/personal 的 default 算）；version 管这两份清单（乐观锁）。
CREATE TABLE dashboard_pref (
  user_id    TEXT PRIMARY KEY,
  shortcuts  TEXT,                                -- JSON：ref 的数组（tab:<模块>.<页签> 或模块登记的快捷入口 key），最多 20 项
  tiles      TEXT,                                -- JSON：指标卡片 key 的数组，最多 30 项
  version    INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL
);
