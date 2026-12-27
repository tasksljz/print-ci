-- 回调改后台任务、签名改 Standard Webhooks（0.0.39，开发需求 T3、T16）：
--   print_client.callback_format：签名格式（BOTH = Standard Webhooks 加旧的 X-Event-Id / X-Signature，过渡期缺省；STANDARD = 只发 Standard Webhooks）；
--   print_callback.queued_at：交给后台任务 print.callback 的时刻。0.0.38 及以前写下、还没投完的行是 NULL，由 print.reconcile 补入队一次。
ALTER TABLE print_client ADD COLUMN callback_format TEXT NOT NULL DEFAULT 'BOTH';   -- 取值由接口校验（Enums.CALLBACK_FORMAT）
ALTER TABLE print_callback ADD COLUMN queued_at TEXT;
