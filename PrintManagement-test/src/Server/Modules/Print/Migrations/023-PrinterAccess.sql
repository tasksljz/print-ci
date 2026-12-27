-- 账号、角色能用哪些打印机（0.0.69，用户定）：没有权限 print.allprinters 的账号只能用分给本人的 ∪ 分给本人当前角色的打印机。
-- 一个账号或角色一行，printers 是打印机名的 JSON 数组；角色 key、账号 id 不建外键（账号库在另一个库里）。
CREATE TABLE print_printer_access (
  id           INTEGER PRIMARY KEY,
  subject_kind TEXT NOT NULL CHECK (subject_kind IN ('user', 'role')),
  subject      TEXT NOT NULL,
  printers     TEXT NOT NULL DEFAULT '[]',
  updated_at   TEXT NOT NULL,
  UNIQUE (subject_kind, subject)
);
