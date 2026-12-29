-- 登录记录（DESIGN §4.8「登录记录」）：每次登录一行（一个浏览器里的一次登录 = 一台设备），会话票带它的 id（sid）。
-- 退出、注销只结束这一行（ended_at、ended_reason），别的设备不受影响；tokens_valid_from 照旧管「这个账号的全部票一起作废」。
-- 放在账号库：会话判定每个请求都要按主键读它（同 user）。时间都是 UTC ISO（毫秒）；last_seen_at、ip 由内存每分钟批量写回。
-- ended_reason：logout（本机退出）、revoked（被本人或管理员注销）、replaced（只能一台设备登录时被新登录挤掉）、
-- password（改密码、重置密码）、disabled（停用、删除）、security（本人密码连续错 10 次）；没结束而 expires_at 已过 = 过期。
-- 已结束、已过期的行保留 auth.sessionHistoryDays 天（使用记录），由平台任务删除。
CREATE TABLE session (
  id           TEXT PRIMARY KEY,
  user_id      TEXT NOT NULL REFERENCES user (id),
  created_at   TEXT NOT NULL,
  expires_at   TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  login_ip     TEXT,
  ip           TEXT,
  user_agent   TEXT,
  ended_at     TEXT,
  ended_reason TEXT
);

CREATE INDEX session_user ON session (user_id, created_at);
