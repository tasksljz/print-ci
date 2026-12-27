// Playwright 配置（DESIGN §8）：`npm run test:e2e` = `playwright test`。
// - 端到端测试以 .e2e.mjs 结尾，放在 test/ 下（框架的在 test/framework/e2e/，模块的在 test/modules/<m>/）；
//   testDir 是 test/；
// - 每个测试在自己的 worker 里用 start(overrides) 起一个服务（空的临时数据目录、随机端口），所以不配置 webServer；
// - 浏览器用本机安装的 Chrome（channel: 'chrome'，决定：不下载 Playwright 自带的浏览器，开发机与 CI 装一个 Chrome 即可）；
// - 时区与语言固定，界面上的时刻按业务时区显示（§7.11），不受运行测试的机器影响；
// - worker 数按核数：核数 - 1，至少 2、最多 3（2 个时 4 核的机器有一半空着；再多计时类的测试容易偶发）。不重试（重试会掩盖时序问题）。
import { availableParallelism } from 'node:os';
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'test',
  testMatch: '**/*.e2e.mjs',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: false,
  workers: Math.min(3, Math.max(2, availableParallelism() - 1)),
  retries: 0,
  reporter: [['list']],
  use: {
    channel: 'chrome',
    headless: true,
    locale: 'zh-CN',
    timezoneId: 'Europe/Amsterdam',
    viewport: { width: 1280, height: 800 },
    trace: 'retain-on-failure',
  },
});
