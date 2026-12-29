-- 去掉资产管理（用户决定，0.0.7）：设备的资产信息（设备名称、资产编号、部门、负责人、购买日期、保修、备注）不再保存。
-- 队列的用途（printers_queue.purpose）不属于资产，保留。
DROP TABLE printers_device;
