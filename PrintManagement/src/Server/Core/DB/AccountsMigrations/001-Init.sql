-- 账号库 accounts.db 的平台表（DESIGN §4.5「两个库」「平台表」）。
-- 用单独的连接直接打开 accounts.db 执行，所以表名不写库名；运行时在主连接上一律写限定名 accounts.<表名>。
-- 执行记录写在本库自己的 schema_migration（由 Migrate 建，模块名 core）。

-- 角色：删除是软删，行永远保留（user.role 的外键、「这个 key 出现过」的记录都靠它）；ADMIN 的 builtin 为 1
CREATE TABLE role (
  key        TEXT PRIMARY KEY,
  label      TEXT NOT NULL,
  builtin    INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT
);

-- 账号：id 是随机 UUID（小写 TEXT）；email 规范化后存储、不区分大小写唯一；
-- tokens_valid_from（毫秒）之前签发的票一律失效；业务库 main.db 里指向它的列都不建外键
CREATE TABLE user (
  id                TEXT PRIMARY KEY,
  email             TEXT NOT NULL COLLATE NOCASE UNIQUE,
  name              TEXT NOT NULL,
  role              TEXT NOT NULL REFERENCES role (key),
  password_hash     TEXT NOT NULL,
  status            TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'disabled')),
  tokens_valid_from INTEGER NOT NULL DEFAULT 0,
  last_login_at     TEXT,
  created_at        TEXT NOT NULL,
  updated_at        TEXT NOT NULL,
  deleted_at        TEXT
);

-- 账号在角色之外附加的权限（只加不减）；ADMIN 账号不能设置；删除账号时一并删除
CREATE TABLE user_perm (
  user_id TEXT NOT NULL REFERENCES user (id),
  perm    TEXT NOT NULL,
  PRIMARY KEY (user_id, perm)
) WITHOUT ROWID;

-- 非 ADMIN 角色被授予的权限（ADMIN 固定拥有全部权限，不存）
CREATE TABLE role_perm (
  role TEXT NOT NULL REFERENCES role (key),
  perm TEXT NOT NULL,
  PRIMARY KEY (role, perm)
) WITHOUT ROWID;

-- 出现过的权限名：第一次出现时按默认授予补给已有角色，之后不再补；declared 从 0 变回 1 就是「权限重新出现」
CREATE TABLE perm_known (
  perm          TEXT PRIMARY KEY,
  first_seen_at TEXT NOT NULL,
  declared      INTEGER NOT NULL DEFAULT 1,
  last_seen_at  TEXT NOT NULL
) WITHOUT ROWID;

-- initialized（初始化标记，跟着账号库走）、offline_edits（离线工具的修改记录）、sync_audit（Roles.sync 待补记的审计）
CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT
) WITHOUT ROWID;
