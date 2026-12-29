-- 重新生成 IPP 密码时以前的默认照样能用（0.0.69，用户定：已添加的打印机不用改密码）；勾「同时作废以前的密码」才清掉。
-- previous_hashes：以前那些还能用的密码的散列（JSON 数组，新的在前，最多 10 个）。
ALTER TABLE print_ipp_credential ADD COLUMN previous_hashes TEXT NOT NULL DEFAULT '[]';
