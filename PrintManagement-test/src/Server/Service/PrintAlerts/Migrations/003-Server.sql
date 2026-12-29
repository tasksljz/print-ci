-- 一个中间层连多台打印服务器（0.0.84）：告警记上是哪台服务器的（printservice_server.id，Service 之间不建外键）。
-- 旧告警都是第一台（迁移来的那台）的；以后产生的由调用方给，和服务器无关的（没有）为 NULL。
ALTER TABLE printalerts_alert ADD COLUMN server_id INTEGER;
UPDATE printalerts_alert SET server_id = 1;
-- 告警的对象按服务器分（两台服务器上可以有同名打印机、同一个内网地址的设备）：打印机一侧写成 s<服务器 id>:device:… / s<服务器 id>:printer:…，
-- 打印一侧「打印服务连不上」写成 service:<服务器 id>。
UPDATE printalerts_alert SET object_key = 's1:' || object_key WHERE origin = 'printers';
UPDATE printalerts_alert SET object_key = 'service:1' WHERE origin = 'print' AND object_key = 'service';
