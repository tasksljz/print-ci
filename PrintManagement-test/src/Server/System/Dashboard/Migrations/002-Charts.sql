-- 工作台的图表（DESIGN §7.12.3「图表」）：每个账号挑哪些图表、什么顺序。NULL = 还没设置过（前端按 /auth/personal 的 default 算）；
-- 和 shortcuts / tiles 共用 version（乐观锁）。
ALTER TABLE dashboard_pref ADD COLUMN charts TEXT;  -- JSON：图表 key 的数组，最多 6 项
