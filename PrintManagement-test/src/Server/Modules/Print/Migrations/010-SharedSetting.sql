-- 打印服务的设置挪到 Service/PrintService 的 printservice_setting（0.0.30，用户决定「只连一个、只配一次」：打印、打印机两个模块共用）。
-- 模块之间、模块和 Service 之间不碰对方的表，所以不拷：升级后在「打印服务」页签里重新填一次地址（系统还没部署过）。
DROP TABLE print_service;
