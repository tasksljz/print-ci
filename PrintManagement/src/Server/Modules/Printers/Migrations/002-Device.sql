-- 同一台设备的多个队列（用户决定，0.0.3）：例如一台复印机在 Windows 里按纸盒建了两个队列（Canon A4、Canon CMR）。
-- 队列各管各的（用途、作业、事件），设备级的东西只算一份：耗材、故障记录、资产信息。
-- 设备标识（device_key）由 Domain.deviceKeyOf 从 PrinterMonitor 的打印机信息算出：设备级指纹（序列号等）> 网络地址 > 队列本身。

-- 队列：记住每个队列属于哪台设备和它最近的状态（Webhook 的状态变化里只有状态、没有指纹和端口，要靠这里找到设备；
-- 设备该开着哪些故障按它全部队列最近的状态合起来算，免得一个队列的事件关掉另一个队列还在报的故障）。
CREATE TABLE printers_queue (
  id            INTEGER PRIMARY KEY,
  source_id     INTEGER NOT NULL REFERENCES printers_source (id),
  printer_name  TEXT NOT NULL,                     -- 队列名（原样）
  name_key      TEXT NOT NULL,                     -- 小写队列名（PrinterMonitor 的队列名不区分大小写）
  device_key    TEXT NOT NULL,
  purpose       TEXT,                              -- 用途（例如「A4 纸盒」），按队列填
  status        TEXT,                              -- JSON：最近一份 PrinterStatus（state、conditions、since、conditionsSince）
  updated_at    TEXT NOT NULL,
  UNIQUE (source_id, name_key)
);
CREATE INDEX printers_queue_device ON printers_queue (source_id, device_key);

-- 设备的资产信息（代替 001 的 printers_asset：资产是整台机器的，不是某个队列的）。
CREATE TABLE printers_device (
  id             INTEGER PRIMARY KEY,
  source_id      INTEGER NOT NULL REFERENCES printers_source (id),
  device_key     TEXT NOT NULL,
  name           TEXT,                             -- 设备名称（可选，例如「二楼复印机」）
  asset_no       TEXT,
  department     TEXT,
  keeper         TEXT,
  purchase_date  TEXT,
  warranty_until TEXT,
  note           TEXT,
  version        INTEGER NOT NULL DEFAULT 1,
  created_by     TEXT,
  created_at     TEXT NOT NULL,
  updated_at     TEXT NOT NULL,
  UNIQUE (source_id, device_key)
);

-- 001 的资产按队列存，只在开发库里有过测试数据（0.0.1 没有部署过），对不上设备，不迁移。
DROP TABLE printers_asset;

-- 故障记录改按设备开关；printer_name 留作「最先报告它的队列」（设备的队列都不在了时显示它）。
-- 旧记录按队列补一个标识，下一次对账会按真正的设备重新整理。
ALTER TABLE printers_fault ADD COLUMN device_key TEXT NOT NULL DEFAULT '';
UPDATE printers_fault SET device_key = 'queue:' || lower(printer_name);
CREATE INDEX printers_fault_device ON printers_fault (source_id, device_key, ended_at);
