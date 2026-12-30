const {actorsAt}=await import('./web/story.js'); const bad=new Set();
for(let f=0;f<5307;f++)for(const a of actorsAt(f)){for(const m of (a.key||'').matchAll(/"expr":"(\w*)"/g))bad.add(m[1])}
console.log([...bad].join(' '));
