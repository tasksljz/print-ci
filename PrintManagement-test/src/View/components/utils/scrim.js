/*! © 2026 effwerk · build ae3201990a9ff4ab */
import{motionLevel as S,motionFactor as L}from"./motion.js";const l="effwerk-scrim",h="effwerk-scrim-style",a="effwerk-scrim-leaving",R=160,A=110,p="data-effwerk-scrim",f="data-effwerk-scrim-hold",m="v1",w=Symbol.for("effwerk.scrim.v1");function n(){let t=globalThis[w];return t||(t={stack:[],scrollLock:null,extraScrollers:new Set,extraLocks:null},globalThis[w]=t),t}function E(t){const e=n();e.unmarkedWarned||t.getAttribute(p)===m||(e.unmarkedWarned=!0,console.warn("页面上的全局遮罩 #"+l+" 没有 "+p+'="'+m+'" 标记，不是这一版 utils/scrim.js 建的：可能是src/View/utils/ 里还留着旧版 scrim.js 的拷贝（更早的拷贝不和组件库共用持有者栈，会在别的层还开着时拆掉遮罩和滚动锁）。请按 effKader 的升级步骤用新版 components/utils/scrim.js 原样重新拷贝（COMPONENTS §5.1）。（只有旧拷贝先建出遮罩时才查得出，没有这条提醒不代表没有旧拷贝）',t))}function F(t){if(!t)return;const e=n();e.extraScrollers.add(t),e.extraLocks&&!e.extraLocks.has(t)&&v(t)}function _(t){const e=n();e.extraScrollers.delete(t),e.extraLocks?.has(t)&&(y(t),e.extraLocks.delete(t))}function v(t){const e=t.offsetWidth-t.clientWidth;n().extraLocks.set(t,{overflow:t.style.overflow,paddingRight:t.style.paddingRight}),t.style.overflow="hidden",e>0&&(t.style.paddingRight=`${e}px`)}function y(t){const e=n().extraLocks.get(t);e&&(t.style.overflow=e.overflow,t.style.paddingRight=e.paddingRight)}function b(){const t=n();if(t.scrollLock)return;const e=document.documentElement,r=window.innerWidth-e.clientWidth;t.scrollLock={overflow:e.style.overflow,paddingRight:e.style.paddingRight},e.style.overflow="hidden",r>0&&(e.style.paddingRight=`${r}px`),t.extraLocks=new Map;for(const o of t.extraScrollers)v(o)}function I(){const t=n();if(!t.scrollLock)return;const e=document.documentElement;e.style.overflow=t.scrollLock.overflow,e.style.paddingRight=t.scrollLock.paddingRight,t.scrollLock=null;for(const r of t.extraLocks?.keys()??[])y(r);t.extraLocks=null}function T(){if(document.getElementById(h))return;const t=document.createElement("style");t.id=h,t.textContent=`
    #${l}, #${a} {
      position: fixed;
      z-index: var(--effwerk-scrim-z, 900);
      inset: 0;
      background: var(--effwerk-scrim, var(--effwerk-theme-scrim, rgba(0, 0, 0, 0.55)));
      /* 毛玻璃：背后的页面先模糊再压暗。只压暗的话，深色模式下黑底浅字
         再盖一层黑仍然读得出字，叠层面板开着时背后的列表太显眼；糊成色块后只剩轮廓，一眼看得出
         「不在操作中」。颜色因此从 75% 降到 55%（浅色下不至于一片死黑）。
         浏览器不支持 backdrop-filter 时只剩这层 55% 的黑，照样能用。遮罩不动，模糊只在打开时算一次。
         淡入淡出时模糊半径跟着透明度一起从 0 渐变（见 fade）。 */
      -webkit-backdrop-filter: blur(var(--effwerk-scrim-blur, 6px));
      backdrop-filter: blur(var(--effwerk-scrim-blur, 6px));
      /* 滑动 / 滚动遮罩不要带动后面的页面。
         ⚠ overscroll-behavior **只对滚动容器生效** —— 没有 overflow 的话这条是死规则
         （实测：摘掉上面 lockScroll 那把锁，鼠标停在遮罩上滚，后面的页面照样跟着走）。
         所以要先有 overflow: hidden 把它变成滚动容器（它没有子节点，裁不着任何东西）。
         这是**第二道**防线：第一道是 lockScroll 锁 html，可那道在 iOS Safari 上本来就锁不住
         （遮罩铺着时底层页面锁住不能滚），页面内部自己开了滚动容器
         又忘了 registerScrollLock 时也一样。 */
      overflow: hidden;
      overscroll-behavior: contain;
      touch-action: none;
      /* 触屏点遮罩时不闪一块高亮（移动端浏览器默认给可点的东西画一层半透明底色） */
      -webkit-tap-highlight-color: transparent;
    }
    /* 淡出中的遮罩不接点击：栈已经空了，点到它上面的应该是底下的页面 */
    #${a} {
      pointer-events: none;
    }
    /* 例外：hideScrim 给了 holdUntil（effwerk-page 的 ✕ 播关闭动画）时，淡出期间照样挡住点击，
       等那一层真正关完（派了 effwerk-close、页面经路由退回上一层）再放开，见 hideScrim */
    #${a}[${f}] {
      pointer-events: auto;
    }
  `,document.head.append(t)}function x(t,e){if(S()==="none"||typeof t.animate!="function")return!1;const r=L(),o=getComputedStyle(t),i=o.backdropFilter||o.webkitBackdropFilter||"",s=/^blur\([^()]*\)$/.test(i)?{backdropFilter:"blur(0px)",webkitBackdropFilter:"blur(0px)"}:{},c=s.backdropFilter?{backdropFilter:i,webkitBackdropFilter:i}:{},u=e?[{opacity:0,...s},{opacity:1,...c}]:[{opacity:1,...c},{opacity:0,...s}],d=t.animate(u,{duration:(e?R:A)*r,easing:"linear",fill:e?"none":"forwards"});return e||d.finished.then(()=>{t.id===a&&!t.hasAttribute(f)&&t.remove()},()=>{}),!0}function g(){const t=document.getElementById(l),e=n().stack,r=e[e.length-1];if(!t||!r)return;const o=r.raised??r.base;t.style.zIndex=o==null?"":String(o),t.onclick=r.onDismiss?()=>r.onDismiss():null}function B(t,e,r=null){T();const o=n();o.stack=o.stack.filter(c=>c.requester!==t),o.stack.push({requester:t,onDismiss:e,base:r,raised:null});const i=document.getElementById(l),s=i?null:document.getElementById(a);if(i)E(i);else if(s){for(const c of s.getAnimations())c.cancel();s.removeAttribute(f),s.id=l,b()}else{const c=document.createElement("div");c.id=l,c.setAttribute(p,m),c.addEventListener("mousedown",u=>{u.preventDefault();const d=n().stack,k=d[d.length-1]?.requester;k?.localName==="effwerk-page"&&k.matches(":focus-within")&&k.focus({preventScroll:!0})}),document.body.append(c),b(),x(c,!0)}g()}function O(t,e){const r=n().stack.find(o=>o.requester===t);r&&(r.raised=e,g())}function $(){const t=n().stack;return t[t.length-1]?.requester??null}function M(t){return!!t&&t.nodeType===1&&t.id===l&&t.parentNode===document.body}function C(t,{holdUntil:e}={}){const r=n();if(!(!t||!r.stack.some(o=>o.requester===t))){if(r.stack=r.stack.filter(o=>o.requester!==t),r.stack.length===0){const o=document.getElementById(l);if(o)if(o.onclick=null,x(o,!1)){if(o.id=a,e&&typeof e.then=="function"){o.setAttribute(f,"");const i=()=>{o.hasAttribute(f)&&(o.removeAttribute(f),o.id===a&&!o.getAnimations().some(s=>s.playState==="running")&&o.remove())};e.then(i,i)}}else o.remove();I();return}g()}}export{C as hideScrim,M as isScrim,F as registerScrollLock,$ as scrimOwner,O as setScrimLevel,B as showScrim,_ as unregisterScrollLock};
