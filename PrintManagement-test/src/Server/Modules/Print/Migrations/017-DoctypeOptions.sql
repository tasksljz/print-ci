-- 0.0.42（开发需求 T15、T15b）：单据类型加「最长等待」「印投递标识」和打印参数。
-- max_wait_seconds：提交时传 PrintService 的 maxWaitSeconds（打印机故障时最长等多久算失败），NULL = 用 PrintService 的缺省；
-- stamp：1 = 传 stamp（标签机在每张标签底部印投递标识）；
-- options_json：打印参数（sides、colorMode、inputSlot、mediaType、resolution、quality、outputBin、finishings），NULL = 驱动默认。
ALTER TABLE print_doctype ADD COLUMN max_wait_seconds INTEGER;
ALTER TABLE print_doctype ADD COLUMN stamp INTEGER NOT NULL DEFAULT 0;
ALTER TABLE print_doctype ADD COLUMN options_json TEXT;
