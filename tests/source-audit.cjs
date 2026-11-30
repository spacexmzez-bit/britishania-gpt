/* Optional live URL audit: node tests/source-audit.cjs --network
   Metadata only by default. HTTP reachability does not establish factual accuracy. */
const fs=require('node:fs'),path=require('node:path');
const files=['history.js','phase2.js','phase3.js','phase4.js','phase5.js'];
const G={};new Function('globalThis',files.map(p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8')).join('\n'))(G);
const D=G.HISTORY, groups=new Map(), issues=[];
for(const [id,[title,publisher,url]] of Object.entries(D.sources)){
 try{const u=new URL(url);if(u.protocol!=='https:'||u.username||u.password||!title||!publisher)throw Error('Invalid source metadata');if(!D.final.review[id])throw Error('Missing review entry');if(!groups.has(u.href))groups.set(u.href,[]);groups.get(u.href).push(id);}catch(e){issues.push({id,error:e.message});}
}
const known=id=>Object.hasOwn(D.sources,id);
for(const r of D.records)for(const p of r.paragraphs)for(const id of p.sources)if(!known(id))issues.push({record:r.id,missing:id});
for(const e of D.edges)for(const id of e.sources)if(!known(id))issues.push({edge:[e.parent,e.child],missing:id});
for(const t of D.ties)if(!known(t[3]))issues.push({tie:t.slice(0,2),missing:t[3]});
const report={release:D.version,entries:Object.keys(D.sources).length,uniqueDestinations:groups.size,duplicateDestinations:[...groups].filter(([,ids])=>ids.length>1).map(([url,ids])=>({url,ids})),issues,reviewCounts:Object.values(D.final.review).reduce((a,r)=>(a[r.status]=(a[r.status]||0)+1,a),{})};
async function main(){
 if(!process.argv.includes('--network')){console.log(JSON.stringify(report,null,2));if(issues.length)process.exitCode=1;return;}
 const todo=[...groups],results=[];let next=0;
 async function worker(){while(next<todo.length){const [url,ids]=todo[next++];let result;try{const r=await fetch(url,{method:'GET',redirect:'follow',signal:AbortSignal.timeout(15000),headers:{'User-Agent':'Britishania educational reference audit/5.0'}});await r.body?.cancel();result={status:r.status,finalURL:r.url,outcome:r.ok?'reachable':[401,403,429].includes(r.status)?'blocked-or-limited':[404,410].includes(r.status)?'missing':'http-error'};}catch(e){result={outcome:'unresolved',error:String(e.cause?.code||e.message)};}results.push({url,ids,...result});}}
 await Promise.all(Array.from({length:3},worker));
 results.sort((a,b)=>a.url.localeCompare(b.url));console.log(JSON.stringify({...report,checkedAt:new Date().toISOString(),network:results},null,2));
 if(issues.length||results.some(x=>x.outcome!=='reachable'))process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1;});
