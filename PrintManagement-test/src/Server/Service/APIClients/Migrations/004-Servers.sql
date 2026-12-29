-- 接入系统能用哪些打印服务器（0.0.84，方案 4.6）：all_servers = 1 不限；否则 servers 是服务器 id 的 JSON 数组。
-- 升级时已有的接入系统只给第一台（迁移前只连得了一台，服务器 id 1，用户 12-29 定：默认值 A2）。
ALTER TABLE apiclients_client ADD COLUMN all_servers INTEGER NOT NULL DEFAULT 0;
ALTER TABLE apiclients_client ADD COLUMN servers TEXT NOT NULL DEFAULT '[]';
UPDATE apiclients_client SET servers = '[1]';
