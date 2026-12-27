import{spawn as v}from"node:child_process";import w from"node:fs";import y from"node:net";import F from"node:os";import c from"node:path";import{fileURLToPath as R}from"node:url";const g=c.resolve(c.dirname(R(import.meta.url)),"..","..",".."),E=c.resolve(g,"..","PrinterService","Publish","PrintService"),$="PM-FakeZebra",h="PM-FakePDF",V=9191;function K(e){if(e!==$&&e!==h)throw new Error(`测试只许向 ${$}、${h} 提交，不能向「${e}」提交（会真的出纸）`);return e}function D(){if(process.env.PM_PRINTSERVICE_DIR){const r=c.resolve(process.env.PM_PRINTSERVICE_DIR);return{dir:r,exe:d(c.join(r,"PrintService.exe"),"环境变量 PM_PRINTSERVICE_DIR 指定的目录里没有 PrintService.exe"),version:null}}const e=c.join(E,"latest.txt");if(!w.existsSync(e))throw new Error(`找不到 ${e}：PrinterService 还没打包，或用环境变量 PM_PRINTSERVICE_DIR 指定 PrintService 的目录`);const t=w.readFileSync(e,"utf8").trim().split(/\s+/)[0],n=c.join(E,`PrintService-${t}`);return{dir:n,exe:d(c.join(n,"PrintService.exe"),`latest.txt 写的是 ${t}，但没有解压好的 ${n}：重新打包 PrinterService，或用 PM_PRINTSERVICE_DIR 指定`),version:t}}function d(e,t){if(!w.existsSync(e))throw new Error(`${t}（${e}）`);return e}async function _(){const e=y.createServer();await new Promise((n,r)=>e.once("error",r).listen(0,"127.0.0.1",n));const{port:t}=e.address();return await new Promise(n=>e.close(n)),t}function x(e){const t=[];for(const n of[e.stdout,e.stderr])n.setEncoding("utf8"),n.on("data",r=>{t.push(...r.split(/\r?\n/).filter(Boolean)),t.length>200&&t.splice(0,t.length-200)});return t}async function m(e){if(e.exitCode!==null||e.signalCode!==null)return;const t=new Promise(n=>e.once("exit",n));e.kill(),await t}async function B({heartbeatSeconds:e,env:t={},port:n}={}){const{dir:r,exe:o}=D(),a=`http://127.0.0.1:${n??await _()}`,i=w.mkdtempSync(c.join(F.tmpdir(),"pm-gateway-")),s=v(o,[],{cwd:r,env:{...process.env,Urls:a,Storage__DataDir:i,FileLog__Enabled:"false",...e?{Sse__HeartbeatSeconds:String(e)}:{},...t},stdio:["ignore","pipe","pipe"],windowsHide:!0}),u=x(s),f=async()=>{await m(s),w.rmSync(i,{recursive:!0,force:!0,maxRetries:10,retryDelay:200})};try{const p=await T(a,s,u);return{url:a,version:p.version,health:p,dataDir:i,output:u,stop:f}}catch(p){throw await f(),p}}async function T(e,t,n){const r=Date.now()+3e4;let o=null;for(t.once("error",l=>{o=l});Date.now()<r;){if(o)throw new Error(`PrintService 启动失败：${o.message}`);if(t.exitCode!==null)throw new Error(`PrintService 退出了（退出码 ${t.exitCode}）：
${n.slice(-30).join(`
`)}`);try{const a=await(await fetch(`${e}/api/health`,{signal:AbortSignal.timeout(2e3)})).json();if(a.status!=="unhealthy")return a}catch{}await new Promise(l=>setTimeout(l,200))}throw new Error(`PrintService 30 秒内没有就绪（${e}）：
${n.slice(-30).join(`
`)}`)}async function H(){const e=process.env.PM_FAKEDEVICE?d(c.resolve(process.env.PM_FAKEDEVICE),"环境变量 PM_FAKEDEVICE 指定的文件不存在"):d(c.join(E,"dev","FakeDevice.exe"),"找不到 FakeDevice.exe：PrinterService 还没打包，或用环境变量 PM_FAKEDEVICE 指定"),t=v(e,["--PrinterPort","0","--ControlPort","0"],{cwd:c.dirname(e),stdio:["ignore","pipe","pipe"],windowsHide:!0}),n=x(t);try{const r=Date.now()+15e3;let o=null;for(;!o&&Date.now()<r;){if(t.exitCode!==null)throw new Error(`FakeDevice 退出了（退出码 ${t.exitCode}）：
${n.join(`
`)}`);o=n.map(i=>/printer=tcp:\/\/([^\s]+)\s+control=(\S+)/.exec(i)).find(Boolean),o||await new Promise(i=>setTimeout(i,100))}if(!o)throw new Error(`FakeDevice 15 秒内没有就绪：
${n.join(`
`)}`);const l=o[2].replace(/\/$/,""),a=async(i,s)=>{const u=await fetch(`${l}${i}`,s===void 0?{}:{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(s)});if(!u.ok)throw new Error(`FakeDevice ${i} 返回 ${u.status}`);return u.json()};return{endpoint:o[1],controlUrl:l,control:a,labels:()=>a("/labels"),stop:()=>m(t)}}catch(r){throw await m(t),r}}async function N(e){const t={};for(const[n,r]of[["zebra",$],["pdf",h]]){const[o]=await e(r);if(!o?.present)throw new Error(`本机没有测试用的假打印机 ${r}：以管理员身份运行 scripts\\test-printers-install.bat 添加`);t[n]=o}return t}function C(e="pmtest",{width:t=595,height:n=842,at:r=[[72,720]],size:o=24}={}){const l=e.replace(/[()\\]/g,"\\$&"),a=r.map(([p,P])=>`BT /F1 ${o} Tf ${p} ${P} Td (${l}) Tj ET`).join(`
`),i=["<< /Type /Catalog /Pages 2 0 R >>","<< /Type /Pages /Kids [3 0 R] /Count 1 >>",`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${t} ${n}] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>`,`<< /Length ${a.length} >>
stream
${a}
endstream`,"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>"];let s=`%PDF-1.4
`;const u=i.map((p,P)=>{const S=s.length;return s+=`${P+1} 0 obj
${p}
endobj
`,S}),f=s.length;return s+=`xref
0 ${i.length+1}
0000000000 65535 f 
${u.map(p=>`${String(p).padStart(10,"0")} 00000 n 
`).join("")}`,s+=`trailer
<< /Size ${i.length+1} /Root 1 0 R >>
startxref
${f}
%%EOF
`,new TextEncoder().encode(s)}function O(e,t){const n=[[150,440],[571,440],[150,140],[571,140]];return C(e,{width:842,height:595,at:t.map(r=>n[r]),size:40})}export{h as FAKE_PDF,V as FAKE_PDF_PORT,$ as FAKE_ZEBRA,K as assertFakePrinter,O as daLabelPdf,D as locateGateway,N as requireFakePrinters,H as startFakeDevice,B as startGateway,C as tinyPdf};
