-- 去掉「单据类型」（0.0.67，用户决定）：纸张、双面这些按实际打印机在每次提交时给，不再存一份单据类型的缺省。
-- 删掉 print_doctype（含内置的 ipp），任务上的 doctype_code 也去掉（没有外键、没有索引，直接 DROP COLUMN）。
DROP TABLE print_doctype;
ALTER TABLE print_job DROP COLUMN doctype_code;
