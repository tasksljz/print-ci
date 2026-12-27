// 放行存档：在持有私钥的机器上运行（不在测试机上运行）。
// 读 handover 分支里新测试机的临时公钥和它要的存档时间，用私钥解开 data 分支那份存档的密钥，改用临时公钥加密后推到 restore-key 分支。
// 用法：node ci/grant-restore.mjs <私钥文件> [仓库，缺省 tasksljz/print-ci]   （推送用本机 git 已有的凭据）
import { readFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readBranchFile, pushBranch, rsaEncrypt, rsaDecrypt } from './envdata.mjs';

const [keyFile, repo = 'tasksljz/print-ci'] = process.argv.slice(2);
if (!keyFile) { console.error('用法：node ci/grant-restore.mjs <私钥文件> [仓库]'); process.exit(2); }
const ctx = { repo, token: process.env.GH_TOKEN || process.env.GITHUB_TOKEN || '', cwd: mkdtempSync(join(tmpdir(), 'grant-')) };
const readJson = async (b, n) => { const x = await readBranchFile(b, n, ctx); return x ? JSON.parse(x) : null; };

const h = await readJson('handover', 'handover.json');
if (!h?.ready) { console.error('handover 分支里没有等着放行的测试机'); process.exit(1); }
const meta = await readJson('data', 'meta.json');
if (!meta || meta.at !== h.dataAt) { console.error(`存档对不上：测试机要 ${h.dataAt}，data 分支是 ${meta?.at}`); process.exit(1); }
const aes = rsaDecrypt(readFileSync(keyFile, 'utf8'), meta.key);
pushBranch('restore-key', { 'restore-key.json': JSON.stringify({ run: h.newRun, dataAt: h.dataAt, key: rsaEncrypt(h.pub, aes) }, null, 2) }, `放行 run ${h.newRun} 的存档`, ctx);
console.log(`已放行：run ${h.newRun} 可以恢复 ${h.dataAt} 的存档（${meta.files} 个文件，来自 run ${meta.run}）`);
