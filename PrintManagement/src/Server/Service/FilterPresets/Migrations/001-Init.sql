-- 常用筛选（DESIGN §6「常用筛选」）：只属于创建者，不共享。平台表，模块只经 Service/FilterPresets 读写。
-- user_id 是用户 UUID，不建外键（账号在另一个库）；删除账号时由 System/Users 调用 removeAllForUser 清除（可重复执行）。
-- scope 是 <模块 key>/<页面>；name 在同一用户、同一 scope 内不分大小写唯一；conditions 是 JSON { panel, quick }。
CREATE TABLE filter_preset (
  id         TEXT PRIMARY KEY,
  user_id    TEXT NOT NULL,
  scope      TEXT NOT NULL,
  name       TEXT NOT NULL,
  conditions TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE UNIQUE INDEX filter_preset_name ON filter_preset (user_id, scope, name COLLATE NOCASE);
