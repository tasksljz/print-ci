-- 每个账号自己选的界面语言（docs/I18N.md §3「每个账号」）：BCP 47 代码；NULL = 用配置的 system.defaultLocale。
-- 不在当前 system.locales 里的值按 defaultLocale 处理、不改写（语言可能再加回来）。
ALTER TABLE user ADD COLUMN locale TEXT;
