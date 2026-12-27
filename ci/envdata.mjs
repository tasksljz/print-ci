// 测试环境的数据存档：中间层和 PrintService 的数据打包、加密后存到本仓库的 data 分支，下次部署时先恢复再启动。
// - 加密：每份存档一把随机的 AES-256-GCM 密钥；密钥用 ci/tunnel_pub.pem（RSA-OAEP-SHA256）加密后放在存档头里，只有持有私钥的人（Claude 的容器）能解开。
// - 交接：新的测试机生成一对临时密钥，把公钥推到 handover 分支；持有私钥的人用 ci/grant-restore.mjs 把存档密钥改用这把公钥加密，推到 restore-key 分支。
//   公开的仓库和日志里只有密文；临时私钥只在新测试机的内存里。
// - 存档不带会话密钥 secrets.json（框架规则：恢复的数据目录要删掉它，由首次启动重新生成；大家重新登录即可）、锁文件、WAL、日志。
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync, rmSync, existsSync } from 'node:fs';
import { join, dirname, relative, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { gzipSync, gunzipSync } from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { randomBytes, createCipheriv, createDecipheriv, publicEncrypt, privateDecrypt, constants } from 'node:crypto';
import { DatabaseSync, backup } from 'node:sqlite';

const OAEP = { padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: 'sha256' };
export const rsaEncrypt = (pub, buf) => publicEncrypt({ key: pub, ...OAEP }, buf).toString('base64');
export const rsaDecrypt = (priv, b64) => privateDecrypt({ key: priv, ...OAEP }, Buffer.from(b64, 'base64'));

const SKIP_NAMES = new Set(['secrets.json', 'instance.lock', 'logs', 'Logs', 'log']);
const skip = (name) => SKIP_NAMES.has(name) || /^data\.lock/.test(name) || /-(wal|shm|journal)$/.test(name);

function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    if (skip(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

/** 把几个数据目录打包（*.db 经 SQLite 的在线备份取，不用停服务）：返回 { header, body }（header 不加密，body 是密文）。 */
export async function snapshot(roots, pubPem) {
  const entries = [];
  const tmp = join(tmpdir(), `envdata-${process.pid}`); mkdirSync(tmp, { recursive: true });
  for (const [key, dir] of Object.entries(roots)) {
    for (const file of walk(dir)) {
      const rel = relative(dir, file).split(sep).join('/');
      let data;
      if (file.endsWith('.db')) {
        const t = join(tmp, 'x.db'); rmSync(t, { force: true });
        const db = new DatabaseSync(file, { readOnly: true });
        try { await backup(db, t); } finally { db.close(); }
        data = readFileSync(t); rmSync(t, { force: true });
      } else data = readFileSync(file);
      entries.push({ key, rel, data });
    }
  }
  rmSync(tmp, { recursive: true, force: true });
  const index = entries.map(({ key, rel, data }) => ({ key, rel, size: data.length }));
  const idx = Buffer.from(JSON.stringify(index));
  const len = Buffer.alloc(4); len.writeUInt32BE(idx.length);
  const plain = gzipSync(Buffer.concat([len, idx, ...entries.map((e) => e.data)]));
  const aes = randomBytes(32), iv = randomBytes(12);
  const c = createCipheriv('aes-256-gcm', aes, iv);
  const body = Buffer.concat([c.update(plain), c.final()]);
  const header = { key: rsaEncrypt(pubPem, aes), iv: iv.toString('base64'), tag: c.getAuthTag().toString('base64'), files: entries.length, bytes: plain.length };
  return { header, body };
}

/** 用解开的存档密钥恢复到各数据目录（目录里原有的同名文件被替换）。 */
export function restore(header, body, aes, roots) {
  const d = createDecipheriv('aes-256-gcm', aes, Buffer.from(header.iv, 'base64'));
  d.setAuthTag(Buffer.from(header.tag, 'base64'));
  const plain = gunzipSync(Buffer.concat([d.update(body), d.final()]));
  const n = plain.readUInt32BE(0);
  const index = JSON.parse(plain.subarray(4, 4 + n).toString());
  let off = 4 + n;
  for (const { key, rel, size } of index) {
    const dir = roots[key];
    if (!dir) throw new Error(`存档里有不认识的目录 ${key}`);
    if (rel.split('/').includes('..')) throw new Error(`存档里的路径不对：${rel}`);
    const file = join(dir, ...rel.split('/'));
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, plain.subarray(off, off + size)); off += size;
  }
  return index.length;
}

// ---- 分支：每个分支只留一个提交（强推），文件放根目录 ----
export function pushBranch(branch, files, message, { repo, token, cwd }) {
  const dir = join(cwd, `.branch-${branch}`);
  rmSync(dir, { recursive: true, force: true }); mkdirSync(dir, { recursive: true });
  for (const [name, content] of Object.entries(files)) writeFileSync(join(dir, name), content);
  const git = (...a) => execFileSync('git', ['-c', 'user.name=print-ci', '-c', 'user.email=print-ci@users.noreply.github.com', ...a], { cwd: dir, stdio: ['ignore', 'ignore', 'inherit'] });
  git('init', '-q', '-b', branch); git('add', '-A'); git('commit', '-qm', message);
  const remote = token ? `https://x-access-token:${token}@github.com/${repo}.git` : `https://github.com/${repo}.git`;
  for (let i = 0; ; i++) {
    try { git('push', '-qf', remote, branch); break; } catch (e) { if (i >= 3) throw e; Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 5000); }
  }
  rmSync(dir, { recursive: true, force: true });
}

/** 读某分支上的一个文件（没有返回 null）。 */
export async function readBranchFile(branch, name, { repo, token }) {
  const r = await fetch(`https://api.github.com/repos/${repo}/contents/${encodeURIComponent(name)}?ref=${branch}&t=${Date.now()}`, {
    headers: { Accept: 'application/vnd.github.raw', ...(token ? { Authorization: `Bearer ${token}` } : {}), 'User-Agent': 'print-ci' },
  });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`读 ${branch}/${name} 失败：HTTP ${r.status}`);
  return Buffer.from(await r.arrayBuffer());
}
