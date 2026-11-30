/* Phase 1 checks — deliberately simulated DOM, not a real browser. */
const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
function verify(history,code,markup){
 const assert=(v,why)=>{if(!v)throw Error(why)};
 const D=JSON.parse(history.split("globalThis.HISTORY = ")[1].trim().replace(/;$/,""));
 const by=new Map(D.records.map(r=>[r.id,r])), source=id=>Object.hasOwn(D.sources,id);
 assert(by.size===D.records.length,"Duplicate record ID");
 let inline=0,passes=0;
 for(const r of D.records){
  assert(/^[a-z0-9-]+$/.test(r.id),"Invalid ID "+r.id);
  assert(r.paragraphs.length>0,"Empty profile "+r.id);
  assert(!r.house||by.get(r.house)?.type==="house","Bad house "+r.id);
  for(const p of r.paragraphs){assert(p.sources.length&&p.sources.every(source),"Missing citation "+r.id);for(const m of p.text.matchAll(/\[\[([^|\]]+)(?:\|[^\]]+)?\]\]/g)){assert(by.has(m[1]),"Broken inline link "+m[1]);inline++;}}
  for(const id of r.related||[])assert(by.has(id),"Broken related link "+id);
  if(r.quiz)assert(r.quiz.choices[r.quiz.correct]&&r.quiz.explanation,"Bad quiz "+r.id);
 }
 for(const e of D.edges)assert(by.get(e.parent)?.type==="person"&&by.get(e.child)?.type==="person"&&e.sources.length&&e.sources.every(source),"Invalid parent link");
 for(const t of D.ties)assert(by.has(t[0])&&by.has(t[1])&&source(t[3]),"Invalid family tie");
 for(const s of Object.values(D.sources))assert(s.length===3&&s[0]&&s[1]&&/^https:\/\//.test(s[2]),"Invalid source metadata");
 assert(/src="history.js"/.test(markup)&&/src="game.js"/.test(markup),"Script entry points");
 const el=id=>({id,innerHTML:"",textContent:"",value:"",dataset:{},disabled:false,events:{},addEventListener(n,fn){this.events[n]=fn},focus(){},setAttribute(){},classList:{add(){},remove(){}}});
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const main=get("main");let buttons=[];
 main.querySelectorAll=sel=>{if(sel==="[data-answer]"){if(!buttons.length)buttons=[...main.innerHTML.matchAll(/data-answer="(\d+)"/g)].map(m=>({...el("answer"+m[1]),dataset:{answer:m[1]}}));return buttons;}if(sel==="[data-region]")return [...main.innerHTML.matchAll(/data-region="([^"]+)"/g)].map(m=>({...el(m[1]),dataset:{region:m[1]}}));return [];};
 main.querySelector=sel=>sel==="h1"?{textContent:(main.innerHTML.match(/<h1>(.*?)<\/h1>/)||[])[1]||""}:sel==="details"?el("details"):null;
 const document={getElementById:get,title:""},location={hash:"#main"},handlers={},window={addEventListener(n,fn){handlers[n]=fn},scrollTo(){}},store=new Map(),localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 new Function("document","location","window","localStorage","globalThis",code)(document,location,window,localStorage,{HISTORY:D});
 assert(main.innerHTML.includes("<h1>"),"Initial deep link missing");
 const routes=["home","story","timeline","houses","people","family","battles","turning","system","oddities","atlas","sources","search/Athelstan","record/unknown","record/__proto__","source/toString","constructor",...D.records.map(r=>"record/"+r.id),...Object.keys(D.sources).map(s=>"source/"+s),...D.edges.map(e=>"family/"+e.parent)];
 function navigate(route){buttons=[];location.hash="#"+route;handlers.hashchange();assert(main.innerHTML.includes("<h1>"),"Missing main content "+route);}
 for(const route of routes){navigate(route);passes++;}
 navigate("search/Athelstan");assert(main.innerHTML.includes("Æthelstan"),"Accent-normalized search failed");
 navigate("record/unification");assert(main.innerHTML.includes("#source/bl"),"Missing citation link");
 navigate("source/bl");assert(main.innerHTML.includes("#record/unification"),"Missing source backlink");
 navigate("family/athelstan");assert(main.innerHTML.includes("Edward the Elder"),"Missing genealogy branch");
 const stories=D.records.filter(x=>x.quiz);
 for(const r of stories){navigate("record/"+r.id);buttons.find(x=>+x.dataset.answer!==r.quiz.correct).events.click();assert(get("feedback").textContent.includes("Not quite"),"Wrong answer feedback");buttons.find(x=>+x.dataset.answer===r.quiz.correct).events.click();assert(get("feedback").textContent.startsWith("Correct."),"Right answer feedback");}
 const state=JSON.parse(store.get("britishania-progress-v1"));
 assert(state.done.length===stories.length,"Progress mismatch");
 navigate("home");assert(main.innerHTML.includes("Volume I complete"),"Completion display");
 return {records:D.records.length,sources:Object.keys(D.sources).length,inlineLinks:inline,routes:passes,quizChecks:stories.length*2,completed:state.done.length};
}
console.log('Phase 1 passed:',verify(read('history.js'),read('game.js'),read('index.html')));
