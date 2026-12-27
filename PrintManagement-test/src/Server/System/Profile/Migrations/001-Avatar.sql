-- 头像（DESIGN §5「个人设置」的「头像」）：每个账号至多一行，id = 用户 UUID（账号在另一个库，不建外键）。
-- file_id：上传的头像图片（用途 profile.avatar，经 Files.attach / detach 关联）；NULL = 没有图片，显示首字 + 颜色。
-- color：没有图片时的底色，必须是头像色板里的一个（Domain.PALETTE）；NULL = 按账号 id 算出的默认色。两者都为 NULL 时不留这一行。
CREATE TABLE profile_avatar (
  id         TEXT PRIMARY KEY,
  file_id    TEXT REFERENCES file (id),            -- 指向平台表 file 的外键只能 NO ACTION / RESTRICT
  color      TEXT,
  updated_at TEXT NOT NULL
);
