-- 登录记录的设备类型（DESIGN §4.8「登录保持」）：desktop（电脑浏览器）、mobile（手机浏览器）、pwa（主屏打开的应用），登录时定下、之后不变；
-- 多久没用就要重新登录按它取配置 auth.<kind>.idleHours。expires_at 从此是「最后一次操作 + 空闲期限」，用着时由内存每分钟随 last_seen_at 写回。
-- 这个版本之前的登录记录一律按 desktop（最严的那档）。取值由 Session.kindOf 保证（ADD COLUMN 带 CHECK 要跑 quick_check，迁移授权器不允许）。
ALTER TABLE session ADD COLUMN kind TEXT NOT NULL DEFAULT 'desktop';
