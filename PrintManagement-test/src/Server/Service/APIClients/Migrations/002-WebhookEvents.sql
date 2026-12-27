-- Webhook 订阅（0.0.66，用户决定）：去掉单独的「告警推送」（开关、级别、地址），接入系统只有一个 Webhook 地址（callback_url），另选推哪几类事件。
-- events：逗号分隔的事件类别 JOB / PRINTER / SYSTEM / ALERT（接口校验，见 Clients.mjs 的 EVENTS）。
-- 原来开着告警推送的接着订告警；只填了告警推送地址、没有回调地址的，把它当作 Webhook 地址。告警不再按级别筛（请求体里有 level）。
ALTER TABLE apiclients_client ADD COLUMN events TEXT NOT NULL DEFAULT 'JOB';
UPDATE apiclients_client SET events = 'JOB,ALERT' WHERE alert_push = 1 AND callback_url IS NOT NULL;
UPDATE apiclients_client SET events = 'ALERT', callback_url = alert_url WHERE alert_push = 1 AND callback_url IS NULL AND alert_url IS NOT NULL;
ALTER TABLE apiclients_client DROP COLUMN alert_push;
ALTER TABLE apiclients_client DROP COLUMN alert_level;
ALTER TABLE apiclients_client DROP COLUMN alert_url;
