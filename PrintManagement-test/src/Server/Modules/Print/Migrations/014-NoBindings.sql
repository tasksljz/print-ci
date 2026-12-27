-- 0.0.36 去掉 PDA 打印（用户定，2026-12-16：PDA 打印由下游业务系统实现）：只为 PDA 存在的扫码绑定一并去掉。
-- 删掉绑定表（索引随表删除）；审计日志里的旧记录不动（表没了，框架不许 auditEntities 登记不存在的表，旧记录按表名 print_binding 显示）。
DROP TABLE print_binding;
