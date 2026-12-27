-- 告警（0.0.43，开发需求第七节、T18–T20）：打印、打印机两个模块发现的情况写在这里（模块之间不能共用表，所以放在共用 Service）。
-- 一条告警 = 「来源 + 对象 + 类型」从出现到消失；开着（cleared_at 为空）的同一组只有一条。状态：OPEN（待处理）→ ACKNOWLEDGED（有人确认过，仍开着）→ CLEARED（状况消失）。
-- 推送（告警 webhook）由打印模块按接入系统的订阅展开，每个系统每个事件一条推送记录（printalerts_delivery），告警页的「推送」一列和详情的推送记录来自这里。
CREATE TABLE printalerts_alert (
  id               INTEGER PRIMARY KEY,
  origin           TEXT NOT NULL,                 -- 哪个模块发现的：printers / print
  object_key       TEXT NOT NULL,                 -- 对象：device:<设备标识>、printer:<打印机名>、job:<本地任务 id>、service
  type             TEXT NOT NULL,                 -- Types.mjs 的 TYPE
  level            TEXT NOT NULL,                 -- CRITICAL / WARNING / INFO
  printer_name     TEXT,                          -- Windows 打印机名；服务级的为空
  detail_json      TEXT,                          -- 补充信息（标识、摘要），不放打印内容
  state            TEXT NOT NULL DEFAULT 'OPEN',
  since            TEXT NOT NULL,                 -- 状况开始的时刻
  raised_at        TEXT NOT NULL,
  acknowledged_at  TEXT,
  acknowledged_by  TEXT,                          -- 账号 UUID（不建外键，账号在另一个库）
  cleared_at       TEXT,
  version          INTEGER NOT NULL DEFAULT 1,
  updated_at       TEXT NOT NULL
);
CREATE UNIQUE INDEX printalerts_alert_open ON printalerts_alert (origin, object_key, type) WHERE cleared_at IS NULL;
CREATE INDEX printalerts_alert_list ON printalerts_alert (state, level, raised_at);

CREATE TABLE printalerts_delivery (
  id            INTEGER PRIMARY KEY,
  alert_id      INTEGER NOT NULL REFERENCES printalerts_alert (id) ON DELETE CASCADE,
  event         TEXT NOT NULL,                    -- raised / cleared / acknowledged
  client        TEXT NOT NULL,                    -- 接入系统的名字
  event_id      TEXT NOT NULL UNIQUE,             -- 打印模块回调记录的 event_id（webhook-id）
  attempts      INTEGER NOT NULL DEFAULT 0,
  delivered_at  TEXT,
  given_up_at   TEXT,
  last_error    TEXT,
  created_at    TEXT NOT NULL
);
CREATE INDEX printalerts_delivery_alert ON printalerts_delivery (alert_id);
