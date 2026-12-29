-- 列表的列设置（0.0.80，照 effKader Demo 的列设置，DESIGN §7.9.2）：卡片头最后的「自定义字段」打开，列表模式、卡片模式各存一份，按账号存在服务端（换一台设备照样是自己的设置）。
-- 打印、打印机、开放接口三个模块共用（模块之间不能共用表）：table_key 是哪张表（以模块 key 开头，例如 print.jobs），各模块只读写自己的那几张。
-- 一个账号每张表每种模式最多一行；没设置过（或恢复了默认）就没有行。data 是 JSON `{ order: [列 key…], hidden: [列 key…], compact? }`，读的时候前端只认现在还有的列。
-- user_id 指向账号（账号在另一个库，不建外键），删除账号时由各模块的 hooks.userDelete 清掉自己的那几张表。
CREATE TABLE columnprefs_pref (
  user_id    TEXT NOT NULL,
  table_key  TEXT NOT NULL,
  view       TEXT NOT NULL CHECK (view IN ('list', 'card')),
  data       TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  PRIMARY KEY (user_id, table_key, view)
);
