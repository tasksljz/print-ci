-- 忽略的打印机（0.0.69，用户定）：操作系统里有、但本系统不用的（例如 Microsoft Print to PDF）。
-- 打印模块不往它上面打（工作台、对外 API、IPP 都不行、下拉里没有），打印机模块不给它记故障、发告警；列表里照样列出、标「已忽略」，好再打开。
-- 和删除不同：删除只对 Windows 里已经没有的队列（PrintService 0.1.17 的 DELETE /printers/{id}）。两个模块共用，所以放在 Service 里。
CREATE TABLE printservice_ignored (
  id           INTEGER PRIMARY KEY,
  printer_name TEXT NOT NULL UNIQUE COLLATE NOCASE,   -- Windows 打印机名（不分大小写）
  ignored_by   TEXT,                                  -- 账号 UUID（不建外键，账号在另一个库）
  ignored_at   TEXT NOT NULL
);
