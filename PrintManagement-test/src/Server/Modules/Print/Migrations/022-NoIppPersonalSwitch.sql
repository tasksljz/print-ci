-- 去掉 IPP 的全局开关「个人 IPP 密码」（0.0.68，用户决定）：要不要密码是每台打印机的认证方式（print_ipp_printer.auth = 'password'），全局不再另开关。
DELETE FROM print_setting WHERE key = 'ipp.personal';
