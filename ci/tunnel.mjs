// 测试跑完后在这台 Windows 测试机上开一个临时的测试环境，经 trycloudflare 给人打开：
//   1. 运行 PrintService（127.0.0.1:5100）和中间层（编译版，8090）；
//   2. 用随机密码建管理员 admin@example.com（给 --no-setup 时不建，留着初始化页面给人自己做）；
//   3. 开 trycloudflare 隧道，地址和密码一起用 ci/tunnel_pub.pem 加密（只有持有私钥的人能解开），推到本仓库的 tunnel 分支（tunnel.json）；
//      公开日志里不打印地址：没预建管理员时，谁先拿到地址谁就能抢先初始化。
//   4. 保持 MINUTES 分钟后退出（测试机随之销毁，数据不留）。
// 用法：node <本文件> <分钟> [--no-setup]   （工作目录是 bin 分支的根；环境变量 GITHUB_TOKEN、GITHUB_REPOSITORY 由流程给）
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, createWriteStream } from 'node:fs';
import { publicEncrypt, randomBytes, constants } from 'node:crypto';
import { join, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const minutes = Math.max(1, Math.min(330, Number(process.argv[2]) || 60));
const root = resolve('.');
const presetAdmin = !process.argv.includes('--no-setup');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitHttp(url, seconds) {
  for (let i = 0; i < seconds; i++) {
    try { const r = await fetch(url); if (r.status < 500) return; } catch {}
    await sleep(1000);
  }
  throw new Error(`等不到 ${url}`);
}

// 1. PrintService
const publish = join(root, 'PrinterService', 'Publish', 'PrintService');
const version = readFileSync(join(publish, 'latest.txt'), 'utf8').trim().split(/\s+/)[0];
const psDir = join(publish, `PrintService-${version}`);
spawn(join(psDir, 'PrintService.exe'), [], { cwd: psDir, stdio: 'ignore', detached: true }).unref();
await waitHttp('http://127.0.0.1:5100/api/health', 60);
console.log(`PrintService ${version} 已在 127.0.0.1:5100 运行`);

// 2. 中间层（编译版）
const pm = join(root, 'PrintManagement', 'src');
const pmLog = createWriteStream(join(root, 'pm-run.log'));
const server = spawn(process.execPath, ['Server/Main.mjs'], { cwd: pm, stdio: ['ignore', 'pipe', 'pipe'] });
server.stdout.pipe(pmLog); server.stderr.pipe(pmLog);
await waitHttp('http://127.0.0.1:8090/', 60);
const password = presetAdmin ? randomBytes(12).toString('base64url') : null;
if (presetAdmin) {
const setup = await fetch('http://127.0.0.1:8090/api/v1/auth/setup', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'X-System-Request': '1' },
  body: JSON.stringify({ email: 'admin@example.com', name: '管理员', password }),
});
if (!setup.ok) throw new Error(`建管理员失败：HTTP ${setup.status}`);
console.log('中间层已在 8090 运行，管理员已建好（密码已加密，不写进日志）');
} else console.log('中间层已在 8090 运行，没有预建管理员（打开后先做初始化）');

// 3. trycloudflare
const cf = join(root, 'cloudflared.exe');
const res = await fetch('https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe');
if (!res.ok) throw new Error(`下载 cloudflared 失败：HTTP ${res.status}`);
await pipeline(Readable.fromWeb(res.body), createWriteStream(cf));
// 不预建管理员时把 Host 改成 localhost：effKader 0.2.264 之前初始化只认 IP 或 localhost 的 Host（升级到新框架后可去掉）
const hostArgs = presetAdmin ? [] : ['--http-host-header', 'localhost'];
const tunnel = spawn(cf, ['tunnel', '--no-autoupdate', ...hostArgs, '--url', 'http://127.0.0.1:8090'], { stdio: ['ignore', 'pipe', 'pipe'] });
const url = await new Promise((ok, fail) => {
  const timer = setTimeout(() => fail(new Error('60 秒内没拿到 trycloudflare 地址')), 60_000);
  const look = (chunk) => {
    const m = String(chunk).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (m) { clearTimeout(timer); ok(m[0]); }
  };
  tunnel.stdout.on('data', look); tunnel.stderr.on('data', look);
});
await waitHttp(url, 90);
console.log('trycloudflare 隧道已通（地址已加密，不写进日志）');

// 推到 tunnel 分支
const pub = readFileSync(join(import.meta.dirname, 'tunnel_pub.pem'), 'utf8');
const secret = JSON.stringify({ url, email: presetAdmin ? 'admin@example.com' : null, password });
const enc = publicEncrypt({ key: pub, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' }, Buffer.from(secret)).toString('base64');
const until = new Date(Date.now() + minutes * 60_000).toISOString();
const dir = join(root, '.tunnel'); mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, 'tunnel.json'), JSON.stringify({ encrypted: enc, presetAdmin, until, printService: version, run: process.env.GITHUB_RUN_ID }, null, 2));
const git = (...a) => execFileSync('git', a, { cwd: dir, stdio: 'inherit' });
git('init', '-q', '-b', 'tunnel');
git('-c', 'user.name=print-ci', '-c', 'user.email=print-ci@users.noreply.github.com', 'add', '-A');
git('-c', 'user.name=print-ci', '-c', 'user.email=print-ci@users.noreply.github.com', 'commit', '-qm', `测试环境 ${until} 前可用`);
git('push', '-qf', `https://x-access-token:${process.env.GITHUB_TOKEN}@github.com/${process.env.GITHUB_REPOSITORY}.git`, 'tunnel');
console.log(`已推到 tunnel 分支；保持 ${minutes} 分钟（到 ${until}）`);

// 4. 保持
const end = Date.now() + minutes * 60_000;
while (Date.now() < end) {
  if (server.exitCode !== null) throw new Error('中间层退出了，见 pm-run.log');
  if (tunnel.exitCode !== null) throw new Error('cloudflared 退出了');
  await sleep(30_000);
}
tunnel.kill(); server.kill();
console.log('时间到，测试环境关闭');
process.exit(0);
