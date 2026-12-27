-- 上传图片的缩略图（DESIGN §4.10「缩略图」）：服务端生成，存在原图旁边（files/YYYY-MM/<id>.thumb.<jpg|png>），记在原图那一行上。
--   thumb_path：缩略图相对数据目录的路径；没有缩略图时为 NULL（读 ?thumb=1 时退回原图）
--   thumb_type：jpg（不透明）| png（带透明）；thumb_size、thumb_sha256：缩略图的字节数和 sha256（ETag 用）
--   thumb_state：NULL = 还没做（用途后来才声明 thumb 的旧文件，等补生成任务）；ok；skipped（原图不超过声明的尺寸，或缩出来不比原图小）；
--                其余是失败原因 unsupported / corrupt / too-large / timeout / memory / crash（补生成任务不再重试，清空这一列才会重做）
--   thumb_at：最后一次生成（或失败）的时刻，系统状态按它统计最近 24 小时的失败次数
ALTER TABLE file ADD COLUMN thumb_path TEXT;
ALTER TABLE file ADD COLUMN thumb_type TEXT;
ALTER TABLE file ADD COLUMN thumb_size INTEGER;
ALTER TABLE file ADD COLUMN thumb_sha256 TEXT;
ALTER TABLE file ADD COLUMN thumb_state TEXT;
ALTER TABLE file ADD COLUMN thumb_at TEXT;
CREATE INDEX file_thumb_at ON file (thumb_at);
