/*! © 2026 effwerk · build ae3201990a9ff4ab */
var g=Object.defineProperty;var a=(o,e)=>g(o,"name",{value:e,configurable:!0});import{Out as f}from"../HTTP/HTTP.mjs";import*as l from"../I18n.mjs";import{colorSchemeTags as h}from"./IndexPage.mjs";import*as u from"./Themes.mjs";const k="/offline.html",m={"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"};function r(o){return String(o).replace(/[&<>"']/g,e=>m[e])}a(r,"escapeHtml");function d(o){const e=a(t=>l.translate(o,null,t),"T");return{title:e("Cannot connect to the server"),network:e("The network is disconnected. The page will open again automatically once the connection is back."),server:e("The server is temporarily unavailable. The page will open again automatically once it is reachable."),retry:e("Retry")}}a(d,"texts");class v{static{a(this,"Offline")}#e;constructor({systemName:e,theme:t="light"}){const n=l.defaultLocale(),i=Object.fromEntries(l.locales().map(c=>[c,d(c)])),s=i[n]??d(n),p=JSON.stringify({lang:n,texts:i}).replace(/</g,"\\u003c");this.#e=`<!doctype html>
<html lang="${r(n)}">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <link rel="icon" type="image/png" href="/icon-192.png" />
  <title>${r(e)}</title>
  ${h(t).join(`
  `)}
  <style>
    html, body { height: 100%; margin: 0; }
    /* iOS 的顶部模糊（DESIGN §7.2.2）：同 index.html 的 #effkader-edge */
    #effkader-edge { display: none; }
    @supports (-webkit-touch-callout: none) { @media (display-mode: standalone) { #effkader-edge { display: block; position: fixed; top: 0; left: 0; right: 0; height: 11px; background: light-dark(#f4f4f4, #121212); } } }
    body {
      display: flex; align-items: center; justify-content: center;
      background: light-dark(#f4f4f4, #121212); color: light-dark(#333333, #d8d8d8);
      font-family: "PingFang SC", "Helvetica Neue", Arial, "Hiragino Sans GB", "Microsoft YaHei UI", "Microsoft YaHei", "Source Han Sans SC", "Noto Sans CJK SC", sans-serif;
      -webkit-user-select: none; user-select: none;
    }
    main { box-sizing: border-box; max-width: 480px; padding: 20px; display: flex; flex-direction: column; align-items: center; gap: 15px; text-align: center; }
    /* 长按 logo 不出系统的图片菜单（DESIGN §7.11「长按图片」）：这一页不加载框架页面，所以不用 utils/imagemenu.js，
       直接让图片不接指针（安卓长按、桌面右键落到外面的 main 上）、iOS 不出菜单 */
    img { width: 64px; height: 64px; pointer-events: none; -webkit-touch-callout: none; }
    h1 { margin: 0; font-size: 20px; font-weight: 500; }
    p { margin: 0; font-size: 15px; line-height: 1.6; color: light-dark(#666666, #9c9c9c); }
    button {
      height: 38px; padding: 0 20px; border: 0; border-radius: 6px;
      background: light-dark(#333333, #d8d8d8); color: light-dark(#ffffff, #121212); font: inherit; font-size: 14px; cursor: pointer;
    }
    button:disabled { opacity: 0.5; cursor: default; }
  </style>
</head>
<body>
  <div id="effkader-edge" aria-hidden="true"></div>
  <main>
    ${t==="dark"||u.schemes()[t]==="dark"?'<img src="/logo-dark.svg" alt="" />':t==="auto"?'<picture><source srcset="/logo-dark.svg" media="(prefers-color-scheme: dark)" /><img src="/logo.svg" alt="" /></picture>':'<img src="/logo.svg" alt="" />'}
    <h1 data-text="title">${r(s.title)}</h1>
    <p data-text="server">${r(s.server)}</p>
    <button type="button" data-text="retry">${r(s.retry)}</button>
  </main>
  <script type="application/json" id="offline-texts">${p}</script>
  <script type="module" src="/offline.js"></script>
</body>
</html>
`}handle(e,t,{info:n}){const i=new f(e,t,{});return n.status=200,i.status(200),i.setHeader("Content-Type","text/html; charset=utf-8"),i.setHeader("Cache-Control","no-cache"),i.end(e.method==="HEAD"?void 0:this.#e).catch(()=>{})}}export{k as OFFLINE_PATH,v as Offline};
