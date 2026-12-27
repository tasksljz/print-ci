-- 业务库 main.db 的平台表（DESIGN §4.5「平台表」）。它们不属于任何模块：模块只经 Core 的入口写它们
-- （Audit.record、Sequence.next、Files.attach / detach 等），运行时 SQL 授权器拒绝模块直接写。
-- 执行记录写在本库的 schema_migration（由 Migrate 建，模块名 core）。

-- 幂等缓存：只有登录后的请求才做幂等，所以 user_id 不为空（UUID，不建外键）；path 含查询串
CREATE TABLE idempotency (
  user_id    TEXT NOT NULL,
  method     TEXT NOT NULL,
  path       TEXT NOT NULL,
  key        TEXT NOT NULL,
  body_hash  TEXT NOT NULL,
  code       INTEGER NOT NULL,
  body       TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (user_id, method, path, key)
) WITHOUT ROWID;
CREATE INDEX idempotency_created_at ON idempotency (created_at);

-- 单号：digits 是取号时的位数（4–8），同一前缀的所有行相同
CREATE TABLE sequence (
  prefix TEXT NOT NULL,
  day    TEXT NOT NULL,
  n      INTEGER NOT NULL,
  digits INTEGER NOT NULL,
  PRIMARY KEY (prefix, day)
) WITHOUT ROWID;

-- 审计：字段级 diff，永久保留，只能追加（下面三个触发器，§4.11「防篡改」）；entity_id 规范成字符串
CREATE TABLE audit_log (
  id        INTEGER PRIMARY KEY,
  at        TEXT NOT NULL,
  req_id    TEXT,
  user_id   TEXT,
  entity    TEXT NOT NULL,
  entity_id TEXT NOT NULL,
  action    TEXT NOT NULL,
  diff      TEXT NOT NULL
);
CREATE INDEX audit_log_entity ON audit_log (entity, entity_id);
CREATE INDEX audit_log_at ON audit_log (at);
CREATE INDEX audit_log_user_id ON audit_log (user_id);
CREATE TRIGGER audit_log_no_update BEFORE UPDATE ON audit_log
BEGIN
  SELECT RAISE(ABORT, 'audit_log is append-only');
END;
CREATE TRIGGER audit_log_no_delete BEFORE DELETE ON audit_log
BEGIN
  SELECT RAISE(ABORT, 'audit_log is append-only');
END;
-- 挡住 INSERT OR REPLACE / REPLACE INTO 用已有的 id 覆盖旧行：REPLACE 的隐式删除在 recursive_triggers 关着时不触发 DELETE 触发器
CREATE TRIGGER audit_log_no_overwrite BEFORE INSERT ON audit_log
WHEN EXISTS (SELECT 1 FROM audit_log WHERE id = NEW.id)
BEGIN
  SELECT RAISE(ABORT, 'audit_log is append-only');
END;

-- 上传文件：owner_* 只经 Files.attach / detach 修改；owner_id 与 audit_log.entity_id 一样存规范成字符串的 id；
-- created_by 是上传者的 UUID（不建外键）；(created_by, owner_id) 供「未关联文件的上限」统计
CREATE TABLE file (
  id           TEXT PRIMARY KEY,
  path         TEXT NOT NULL,
  type         TEXT NOT NULL,
  name         TEXT NOT NULL,
  size         INTEGER NOT NULL,
  sha256       TEXT NOT NULL,
  purpose      TEXT NOT NULL,
  owner_entity TEXT,
  owner_id     TEXT,
  created_by   TEXT NOT NULL,
  created_at   TEXT NOT NULL
);
CREATE INDEX file_created_by_owner_id ON file (created_by, owner_id);
CREATE INDEX file_owner ON file (owner_entity, owner_id);

-- 调度：每个 (任务, 周期 key) 一行；updated_at 每次写入时更新，清理按它判断
CREATE TABLE cron_job (
  name         TEXT NOT NULL,
  key          TEXT NOT NULL,
  attempts     INTEGER NOT NULL DEFAULT 0,
  next_at      TEXT,
  last_success TEXT,
  last_error   TEXT,
  updated_at   TEXT NOT NULL,
  PRIMARY KEY (name, key)
) WITHOUT ROWID;

-- 先落盘再开跑：启动时发现残留记录就给它记一次失败（防止「任务把进程弄崩 → 重启 → 立刻又跑」的死循环）
CREATE TABLE cron_running (
  name       TEXT NOT NULL,
  key        TEXT NOT NULL,
  started_at TEXT NOT NULL,
  PRIMARY KEY (name, key)
) WITHOUT ROWID;

-- 时区锁 timezone 等
CREATE TABLE meta (
  key   TEXT PRIMARY KEY,
  value TEXT
) WITHOUT ROWID;
