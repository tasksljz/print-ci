// 测试跑完后在这台 Windows 测试机上开一个临时的测试环境，经 trycloudflare 给人打开：
//   1. 运行 PrintService（127.0.0.1:5100）和中间层（编译版，8090）；
//   2. 用随机密码建管理员 admin@example.com（给 --no-setup 时不建，留着初始化页面给人自己做）；
//   3. 开 trycloudflare 隧道，地址和密码一起用 ci/tunnel_pub.pem 加密（只有持有私钥的人能解开），推到本仓库的 tunnel 分支（tunnel.json）；
//      公开日志里不打印地址：没预建管理员时，谁先拿到地址谁就能抢先初始化。
//   4. 保持 MINUTES 分钟后退出。
// 给 --keep-data 时保留数据（ci/envdata.mjs）：启动前从 data 分支恢复上一份存档（上一台还开着就先请它存最后一份、再关掉），
//   之后每 10 分钟、关闭前各存一份；没给就从空数据开始、也不存（测试机销毁，数据不留）。
// 用法：node <本文件> <分钟> [--no-setup] [--keep-data]   （工作目录是 bin 分支的根；环境变量 GITHUB_TOKEN、GITHUB_REPOSITORY 由流程给）
import { spawn, execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, createWriteStream, rmSync } from 'node:fs';
import { publicEncrypt, randomBytes, constants, generateKeyPairSync } from 'node:crypto';
import { snapshot, restore, pushBranch, readBranchFile, rsaDecrypt } from './envdata.mjs';
import { join, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const minutes = Math.max(1, Math.min(330, Number(process.argv[2]) || 60));
const root = resolve('.');
let presetAdmin = !process.argv.includes('--no-setup');
const keepData = process.argv.includes('--keep-data');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitHttp(url, seconds) {
  for (let i = 0; i < seconds; i++) {
    try { const r = await fetch(url); if (r.status < 500) return; } catch {}
    await sleep(1000);
  }
  throw new Error(`等不到 ${url}`);
}

const ctx = { repo: process.env.GITHUB_REPOSITORY, token: process.env.GITHUB_TOKEN, cwd: root };
const runId = String(process.env.GITHUB_RUN_ID);
const pub = readFileSync(join(import.meta.dirname, 'tunnel_pub.pem'), 'utf8');
const roots = { pm: join(root, 'PrintManagement', 'src', 'Data'), ps: 'C:\\ProgramData\\PrintService' };
const readJson = async (branch, name) => { const b = await readBranchFile(branch, name, ctx); return b ? JSON.parse(b) : null; };

// 0. 恢复数据
if (keepData) {
  let m = await readJson('data', 'meta.json');
  if (!m) console.log('data 分支还没有存档：从空数据开始');
  else {
    const kp = generateKeyPairSync('rsa', { modulusLength: 3072, publicKeyEncoding: { type: 'spki', format: 'pem' }, privateKeyEncoding: { type: 'pkcs8', format: 'pem' } });
    const handover = (ready, dataAt) => pushBranch('handover', { 'handover.json': JSON.stringify({ newRun: runId, pub: kp.publicKey, ready, dataAt, at: new Date().toISOString() }, null, 2) }, `测试环境 ${runId} 接手数据`, ctx);
    const cur = await readJson('tunnel', 'tunnel.json');
    if (cur && cur.run !== runId && Date.parse(cur.until) > Date.now()) {
      handover(false, null);
      console.log(`上一台测试环境（run ${cur.run}）还开着：请它存最后一份数据后关闭`);
      const end = Date.now() + 10 * 60_000;
      while (Date.now() < end) { m = await readJson('data', 'meta.json'); if (m?.forRun === runId) break; await sleep(15_000); }
      if (m?.forRun !== runId) console.log('上一台 10 分钟内没交出最后一份存档：用它最近一次的存档');
    }
    handover(true, m.at);
    console.log(`等持有私钥的人放行存档（${m.at}，来自 run ${m.run}）`);
    let grant = null;
    for (const end = Date.now() + 30 * 60_000; Date.now() < end; await sleep(15_000)) {
      const g = await readJson('restore-key', 'restore-key.json');
      if (g?.run === runId && g.dataAt === m.at) { grant = g; break; }
    }
    if (!grant) throw new Error('30 分钟内没等到存档密钥：不开测试环境，也不动现有存档');
    const body = await readBranchFile('data', 'data.bin', ctx);
    if ((await readJson('data', 'meta.json'))?.at !== m.at) throw new Error('等待期间存档又变了：请重新部署');
    rmSync(roots.pm, { recursive: true, force: true }); rmSync(roots.ps, { recursive: true, force: true });
    const n = restore(m, body, rsaDecrypt(kp.privateKey, grant.key), roots);
    console.log(`已恢复 ${n} 个文件（中间层和 PrintService 的数据；会话密钥不带，大家重新登录一次）`);
    presetAdmin = false;   // 恢复的数据里已经有账号
  }
}
async function save(final, forRun = null) {
  const { header, body } = await snapshot(roots, pub);
  const at = new Date().toISOString();
  pushBranch('data', { 'data.bin': body, 'meta.json': JSON.stringify({ run: runId, at, final, forRun, ...header }, null, 2) }, `测试环境 ${runId} 的数据 ${at}`, ctx);
  console.log(`数据已存档（${header.files} 个文件，${final ? '最后一份' : '定时'}）`);
}

// 1. PrintService
const publish = join(root, 'PrinterService', 'Publish', 'PrintService');
const version = readFileSync(join(publish, 'latest.txt'), 'utf8').trim().split(/\s+/)[0];
const psDir = join(publish, `PrintService-${version}`);
const ps = spawn(join(psDir, 'PrintService.exe'), [], { cwd: psDir, stdio: 'ignore', detached: true }); ps.unref();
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
const shutdown = () => { tunnel.kill(); server.kill(); try { process.kill(ps.pid); } catch {} };
const end = Date.now() + minutes * 60_000;
let nextSave = Date.now() + 3 * 60_000;
while (Date.now() < end) {
  if (server.exitCode !== null) throw new Error('中间层退出了，见 pm-run.log');
  if (tunnel.exitCode !== null) throw new Error('cloudflared 退出了');
  if (keepData) {
    const h = await readJson('handover', 'handover.json').catch(() => null);
    if (h && Number(h.newRun) > Number(runId)) {
      if (!h.ready) await save(true, h.newRun);
      console.log(`新的测试环境（run ${h.newRun}）接手：这台关闭`);
      shutdown(); process.exit(0);
    }
    if (Date.now() >= nextSave) { await save(false).catch((e) => console.log(`存档失败：${e.message}`)); nextSave = Date.now() + 10 * 60_000; }
  }
  await sleep(30_000);
}
if (keepData) await save(true).catch((e) => console.log(`最后一份存档失败：${e.message}`));
shutdown();
console.log('时间到，测试环境关闭');
process.exit(0);
