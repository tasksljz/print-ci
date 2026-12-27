-- 每个账号自己选的颜色主题（DESIGN §11.1「深色模式」）：'light' 浅色、'dark' 深色、'auto' 跟随操作系统；
-- NULL = 跟随系统配置 system.theme（缺省）。只影响自己的界面，不进会话票、不进 X-System-Principal。
ALTER TABLE user ADD COLUMN theme TEXT;
