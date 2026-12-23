const fs = require('fs'); const path = require('path');
async function get(u,h={}){ const r=await fetch(u,{headers:h}); if(!r.ok) throw new Error(r.status+' '+u); return Buffer.from(await r.arrayBuffer()); }
(async()=>{
 const out='panafricare-redesign/assets/fonts'; fs.mkdirSync(out,{recursive:true});
 const cssUrl='https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..800;1,9..144,400..800&family=DM+Sans:opsz,wght@9..40,300..800&display=swap';
 const UA='Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
 const cssBuf=await get(cssUrl,{'user-agent':UA}); let css=cssBuf.toString('utf8'); console.log('css',css.length);
 let i=0; const matches=[...css.matchAll(/url\((https:[^)]+)\)/g)]; for(const m of matches){ const url=m[1]; const ext=path.extname(new URL(url).pathname)||'.woff2'; const fn='font-'+(i++)+ext; try{ const buf=await get(url,{'user-agent':UA}); if(buf.length>1000){ fs.writeFileSync(path.join(out,fn),buf); css=css.replace(url,'./'+fn); console.log(fn,buf.length,url.slice(0,100)); } }catch(e){console.log('font err',e.message);} } fs.writeFileSync(path.join(out,'fonts.css'),css);
})();