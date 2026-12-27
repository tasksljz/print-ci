-- 只连一个 PrintService（0.0.30，用户决定「只连一个、只配一次」）：地址、API Key、启用改由 Service/PrintService 的 printservice_setting 统一设置，
-- 「监控源」不再由人增删。printers_source 只留一行，存本模块自己的东西（事件流的位置和状态、Webhook 地址的标识和密钥、最近收到事件 / 对账的时间）；
-- 它的 base_url、api_key、enabled 列不再用（读的时候换成 Service 里的设置，Queries.sourceRows）。
-- 已有的：留 id 最小的那一个，其余软删（它们的故障记录、事件留着做历史）；一个都没有就建一行（Webhook 标识、密钥随机生成）。
UPDATE printers_source SET deleted_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
 WHERE deleted_at IS NULL AND id <> (SELECT min(id) FROM printers_source WHERE deleted_at IS NULL);
UPDATE printers_source SET name = 'PrintService', enabled = 1 WHERE deleted_at IS NULL;
INSERT INTO printers_source (name, base_url, webhook_token, webhook_secret, enabled, created_at, updated_at)
SELECT 'PrintService', '', lower(hex(randomblob(16))), lower(hex(randomblob(32))), 1, strftime('%Y-%m-%dT%H:%M:%fZ', 'now'), strftime('%Y-%m-%dT%H:%M:%fZ', 'now')
 WHERE NOT EXISTS (SELECT 1 FROM printers_source WHERE deleted_at IS NULL);
