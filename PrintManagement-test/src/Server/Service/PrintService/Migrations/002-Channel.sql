-- 反向连接（D24，开发需求第五节、T9）：同一台 PrintService 的另一种连接方式。
--   mode          DIRECT（中间层直接调 PrintService 的地址，现状）/ REVERSE（PrintService 来取请求：中间层连不进它所在的内网时用）
--   service_id    服务编号（中间层生成，抄进 PrintService 的 Upstream:ServiceId）
--   channel_key   接入密钥（中间层生成，只显示一次；只用于签名，不返回给页面，审计只记有没有）
--   channel_url   PrintService 看到的接入地址（Upstream:Url，例如 https://pm.example.com/api/v1/print/channel）：大内容的 bodyUrl 拼在它下面
ALTER TABLE printservice_setting ADD COLUMN mode TEXT NOT NULL DEFAULT 'DIRECT';
ALTER TABLE printservice_setting ADD COLUMN service_id TEXT;
ALTER TABLE printservice_setting ADD COLUMN channel_key TEXT;
ALTER TABLE printservice_setting ADD COLUMN channel_url TEXT NOT NULL DEFAULT '';
