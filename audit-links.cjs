const fs=require('fs'), path=require('path');
const site=path.join(__dirname,'site');
const pages=fs.readdirSync(site).filter(f=>f.endsWith('.html'));
const ids=new Map(); let problems=[]; let links=0;
for(const p of pages){ const s=fs.readFileSync(path.join(site,p),'utf8'); const m=[...s.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]); const dup=m.filter((v,i)=>m.indexOf(v)!==i); if(dup.length) problems.push(p+' duplicate ids: '+[...new Set(dup)].join(',')); ids.set(p,new Set(m)); }
for(const p of pages){ const s=fs.readFileSync(path.join(site,p),'utf8');
 for(const m of s.matchAll(/\b(?:href|src)="([^"]+)"/g)){ let u=m[1]; if(!u||/^(https?:|mailto:|tel:|data:|blob:|javascript:)/.test(u)) continue; links++; if(u==='#'){problems.push(p+' empty #');continue;} let [file,hash]=u.split('#'); if(file){ const f=path.join(site,file); if(!fs.existsSync(f)) problems.push(p+' missing file '+file); else if(file.endsWith('.html')&&hash) { if(!ids.get(path.basename(file))?.has(hash)) problems.push(p+' missing anchor '+u); } } else if(hash && !ids.get(p).has(hash)) problems.push(p+' missing anchor '+u);
 }
 for(const m of s.matchAll(/<img\b[^>]*>/g)){ if(!/\balt=/.test(m[0])) problems.push(p+' img without alt '+m[0].slice(0,80)); }
 for(const m of s.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)) if(/^https?:/.test(m[1])) problems.push(p+' external script '+m[1]);
 for(const m of s.matchAll(/<link[^>]*\bhref="([^"]+)"/g)) if(/^https?:/.test(m[1])) problems.push(p+' external link '+m[1]);
}
let assets=0; for(const css of ['assets/css/styles.css','assets/fonts/fonts.css']){ const s=fs.readFileSync(path.join(site,css),'utf8'); for(const m of s.matchAll(/url\(["']?([^"')]+)["']?\)/g)){ let u=m[1]; if(/^(data:|https?:|#)/.test(u)) continue; assets++; const f=path.resolve(path.dirname(path.join(site,css)),u.split('#')[0].split('?')[0]); if(!fs.existsSync(f)) problems.push(css+' missing '+u); } }
console.log('pages',pages.length,'links',links,'css urls',assets); console.log(problems.length?problems.join('\n'):'OK no broken local links/anchors, no duplicate ids, no external assets');
