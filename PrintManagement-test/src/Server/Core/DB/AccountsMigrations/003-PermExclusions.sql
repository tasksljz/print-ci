-- 账号在角色之外排除的权限（DESIGN §4.9「按账号增减权限」）：有效权限 = (角色的授予 ∪ 附加权限) − 排除，排除掉的权限连同依赖它的一起去掉。
-- 保存时规范化：只存角色（闭包）里有的权限；ADMIN 账号不起作用；删除账号时一并删除。已有的数据不变（新表从空开始）。
CREATE TABLE user_perm_excluded (
  user_id TEXT NOT NULL REFERENCES user (id),
  perm    TEXT NOT NULL,
  PRIMARY KEY (user_id, perm)
) WITHOUT ROWID;
