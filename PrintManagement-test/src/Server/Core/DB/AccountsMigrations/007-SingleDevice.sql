-- 这个账号只能在一台设备上登录（DESIGN §4.8「登录记录」）：1 = 新的登录挤掉它在别的设备上的登录（旧设备回到登录页并说明原因），0 = 不限（缺省）。
-- 由 ADMIN 在账号管理里逐个设置；配置 auth.singleDevice 为 true 时对全部账号生效（过渡用，之后去掉）。
-- 不写 CHECK：ADD COLUMN 带 CHECK 时 SQLite 要跑 PRAGMA quick_check，迁移授权器拒绝；只由 System/Users 写入 0 / 1。
ALTER TABLE user ADD COLUMN single_device INTEGER NOT NULL DEFAULT 0;
