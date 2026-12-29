-- 每个账号自己选的区域格式（docs/I18N.md §3「每个账号」、§7）：
-- number_locale：界面上数字、金额按哪种语言的写法显示（BCP 47，必须是开放的语言之一）；NULL = 跟随界面语言。
--               不在当前 system.locales 里的值按跟随界面语言处理、不改写（语言可能再加回来）。
-- time_zone：个人的时区（界面上带时分秒的时间按它显示）：IANA 名称；NULL = 自动（浏览器所在的时区）。
--            只影响显示：业务日期、「今天」、单号、调度一律按业务时区（DESIGN §7.11）。
ALTER TABLE user ADD COLUMN number_locale TEXT;
ALTER TABLE user ADD COLUMN time_zone TEXT;
