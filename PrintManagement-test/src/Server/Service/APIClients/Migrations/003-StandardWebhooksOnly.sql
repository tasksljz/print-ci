-- 推送只用 Standard Webhooks 签名（0.0.66，用户决定）：不再发旧的 X-Event-Id / X-Signature，签名格式的选项去掉。
ALTER TABLE apiclients_client DROP COLUMN callback_format;
