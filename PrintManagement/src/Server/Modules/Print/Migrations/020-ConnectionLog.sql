-- 连接记录（0.0.63）：和打印服务断开一次记一行，从断开（或第一次连不上）到恢复；中间每次重试只累加次数。写的时候顺手删掉太旧的（Commands.logConnection）。
CREATE TABLE print_connection_log (
  id          INTEGER PRIMARY KEY,
  target      TEXT NOT NULL,                       -- 打印服务的地址；反向连接为空串
  started_at  TEXT NOT NULL,
  ended_at    TEXT,                                -- 空 = 还没恢复
  end_reason  TEXT,                                -- RECOVERED 连上了 / CHANGED 改了连接设置 / DISABLED 停用了
  failures    INTEGER NOT NULL,                    -- 连失败了几次（「重新连接」之后接着累加）；反向连接只等对方来连，恒为 0
  error       TEXT                                 -- 最近一次的原因
);
CREATE INDEX print_connection_log_ended ON print_connection_log (ended_at);
CREATE INDEX print_connection_log_started ON print_connection_log (started_at);
