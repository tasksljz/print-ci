-- 接入系统和推送记录（0.0.64）：开放接口 模块管理它们，打印模块按 API Key 认证、任务状态变了时写推送（模块之间不能共用表，所以放在共用 Service）。
-- 以前在打印模块的 print_client（0.0.63 及以前）：升级后由打印模块启动时交过来（Commands.handOverClients），API Key、签名密钥不变。
CREATE TABLE apiclients_client (
  id              INTEGER PRIMARY KEY,
  name            TEXT NOT NULL UNIQUE,                  -- 编码，例如 wms（记在任务的 client 列上，建立后不改）
  label           TEXT NOT NULL,                         -- 显示名
  key_hash        TEXT NOT NULL UNIQUE,                  -- API Key 的 SHA-256（原文只在生成时显示一次）
  key_prefix      TEXT NOT NULL,                         -- 前 8 位，界面上用来认是哪一把
  enabled         INTEGER NOT NULL DEFAULT 1,
  note            TEXT,
  callback_url    TEXT,                                  -- 任务状态推到哪；空 = 不推
  callback_secret TEXT,                                  -- 签名密钥（签名要用原文，所以存原文；只在生成时显示一次）
  callback_format TEXT NOT NULL DEFAULT 'BOTH',          -- 签名格式：BOTH / STANDARD（接口校验）
  alert_push      INTEGER NOT NULL DEFAULT 0,            -- 订不订告警
  alert_level     TEXT NOT NULL DEFAULT 'CRITICAL',      -- 最低推到哪一级：CRITICAL / WARNING / INFO（接口校验）
  alert_url       TEXT,                                  -- 告警另推的地址；空 = 用 callback_url
  last_used_at    TEXT,
  version         INTEGER NOT NULL DEFAULT 1,
  created_at      TEXT NOT NULL,
  updated_at      TEXT NOT NULL
);

-- 推给接入系统的每一条（任务状态、告警）：和引起它的变化同一个事务写下，由后台任务 openapi.deliver 投递
CREATE TABLE apiclients_delivery (
  id           INTEGER PRIMARY KEY,
  event_id     TEXT NOT NULL UNIQUE,                     -- 给业务系统去重（webhook-id）：cb_<任务>_<版本>、al_<告警>_<事件>_c<系统>
  client_id    INTEGER NOT NULL REFERENCES apiclients_client (id) ON DELETE CASCADE,
  kind         TEXT NOT NULL,                            -- JOB（任务状态）/ ALERT（告警）
  ref_id       INTEGER NOT NULL,                         -- 任务号 / 告警号（别的模块、Service 的 id，不建外键）
  url          TEXT,                                     -- 这一条推到哪；空 = 接入系统的 callback_url
  payload_json TEXT NOT NULL,
  attempts     INTEGER NOT NULL DEFAULT 0,
  next_at      TEXT,                                     -- 预计的下一次（给页面看，排期由后台任务定）
  delivered_at TEXT,
  given_up_at  TEXT,
  last_error   TEXT,
  created_at   TEXT NOT NULL
);
CREATE INDEX apiclients_delivery_client ON apiclients_delivery (client_id, id);
CREATE INDEX apiclients_delivery_created ON apiclients_delivery (created_at);
