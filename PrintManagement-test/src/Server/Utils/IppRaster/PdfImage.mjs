/*! © 2026 effwerk · build 2f25f6d877819a3d */
var p=Object.defineProperty;var f=(e,o)=>p(e,"name",{value:o,configurable:!0});import{Buffer as m}from"node:buffer";import{deflateSync as R}from"node:zlib";import{decode as g,RasterError as w}from"./Raster.mjs";const u=f((e,o)=>Math.round(e/o*72*1e3)/1e3,"pt");function D(e){const o=e.color==="rgb"?3:1,r=Math.ceil(e.width*o*e.bits/8);if(r===e.bytesPerLine)return e.pixels;const i=m.alloc(r*e.height);for(let n=0;n<e.height;n++)e.pixels.copy(i,n*r,n*e.bytesPerLine,n*e.bytesPerLine+r);return i}f(D,"packed");function j(e){const o=[],r=[];let i=0;const n=f(t=>{const h=typeof t=="string"?m.from(t,"latin1"):t;o.push(h),i+=h.length},"push"),c=f((t,h,d)=>{r[t]=i,n(`${t} 0 obj
${h}
`),d&&(n(`stream
`),n(d),n(`
endstream
`)),n(`endobj
`)},"object");n(`%PDF-1.4
%âãÏÓ
`);const s=e.map((t,h)=>3+h*3);c(1,"<< /Type /Catalog /Pages 2 0 R >>"),c(2,`<< /Type /Pages /Kids [${s.map(t=>`${t} 0 R`).join(" ")}] /Count ${e.length} >>`),e.forEach((t,h)=>{const d=s[h],$=u(t.width,t.xdpi),a=u(t.height,t.ydpi),y=m.from(`q ${$} 0 0 ${a} 0 0 cm /Im0 Do Q`,"latin1"),b=R(D(t),{level:6}),P=t.inverted?" /Decode [1 0]":"";c(d,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${$} ${a}] /Resources << /XObject << /Im0 ${d+2} 0 R >> >> /Contents ${d+1} 0 R >>`),c(d+1,`<< /Length ${y.length} >>`,y),c(d+2,`<< /Type /XObject /Subtype /Image /Width ${t.width} /Height ${t.height} /ColorSpace /${t.color==="rgb"?"DeviceRGB":"DeviceGray"} /BitsPerComponent ${t.bits}${P} /Filter /FlateDecode /Length ${b.length} >>`,b)});const l=3+e.length*3,x=i;n(`xref
0 ${l}
0000000000 65535 f 
`);for(let t=1;t<l;t++)n(`${String(r[t]).padStart(10,"0")} 00000 n 
`);return n(`trailer
<< /Size ${l} /Root 1 0 R >>
startxref
${x}
%%EOF
`),m.concat(o,i)}f(j,"writePdf");function E(e,{maxPixels:o=4e7,maxPages:r=500}={}){const i=m.from(e.buffer,e.byteOffset,e.byteLength);let n;try{n=g(i,{maxPixels:o,maxPages:r})}catch(s){if(s instanceof w)return{error:s.code};throw s}const c=f((s,l)=>Math.round(s/l*254)/10,"mm");return{pdf:j(n),pages:n.length,widthMm:c(n[0].width,n[0].xdpi),heightMm:c(n[0].height,n[0].ydpi)}}f(E,"rasterToPdf");export{E as rasterToPdf,j as writePdf};
