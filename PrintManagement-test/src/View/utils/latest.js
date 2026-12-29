/*! © 2026 effwerk · build 2f25f6d877819a3d */
function e(r=null){let n=null;return{next(){n?.abort();const t=new AbortController;n=t;const l=typeof r=="function"?r():r,o=l?AbortSignal.any([t.signal,l]):t.signal;return{signal:o,get current(){return n===t&&!o.aborted}}},abort(){n?.abort(),n=null}}}export{e as latest};
