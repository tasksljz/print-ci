-- 去掉「打印规则」（0.0.31，用户决定：直接选打印机）：提交时打印机必选，PDA 用绑定的那台。
-- 任务记录上的 chosen_by 留着（老任务记的 rule / default 照样显示）。
DROP TABLE print_rule;
