/* Phase 3 regression and feature checks — simulated DOM, not a real browser. */
const fs=require('node:fs');
const path=require('node:path');
const read=name=>fs.readFileSync(path.join(__dirname,'..',name),'utf8');
function verify(history,phase2,phase3,code,markup){
 const assert=(v,why)=>{if(!v)throw Error(why)};
 const G={};new Function("globalThis",history+"\n"+phase2+"\n"+phase3)(G);const D=G.HISTORY;
 const by=new Map(D.records.map(r=>[r.id,r])), source=id=>Object.hasOwn(D.sources,id);
 assert(by.size===D.records.length,"Duplicate record ID");
 let inline=0,passes=0;
 for(const r of D.records){
  assert(/^[a-z0-9-]+$/.test(r.id),"Invalid ID "+r.id);
  assert(r.paragraphs.length>0,"Empty profile "+r.id);
  assert(!r.house||by.get(r.house)?.type==="house","Bad house "+r.id);
  for(const p of r.paragraphs){assert(p.sources.length&&p.sources.every(source),"Missing citation "+r.id);for(const m of p.text.matchAll(/\[\[([^|\]]+)(?:\|[^\]]+)?\]\]/g)){assert(by.has(m[1]),"Broken inline link "+m[1]);inline++;}}
  for(const id of r.related||[])assert(by.has(id),"Broken related link "+id);
  if(r.quiz)assert(r.quiz.choices[r.quiz.correct]&&r.quiz.explanation,"Bad quiz "+r.id);for(const [label,id] of r.investigations||[])assert(label&&by.has(id),"Invalid investigation "+r.id);if(r.volume>=2&&r.quiz)assert(r.quiz.question,"Missing question "+r.id);
 }
 const seenEdges=new Set();for(const e of D.edges){const k=e.parent+"|"+e.child;assert(!seenEdges.has(k),"Duplicate edge "+k);assert(e.parent!==e.child,"Self ancestry");seenEdges.add(k);}for(const r of D.records.filter(r=>r.type==="story"))assert(r.quiz,"Chapter without quiz "+r.id);for(const e of D.edges)assert(by.get(e.parent)?.type==="person"&&by.get(e.child)?.type==="person"&&e.sources.length&&e.sources.every(source),"Invalid parent link");
 for(const t of D.ties)assert(by.has(t[0])&&by.has(t[1])&&source(t[3]),"Invalid family tie");
 for(const s of Object.values(D.sources))assert(s.length===3&&s[0]&&s[1]&&/^https:\/\//.test(s[2]),"Invalid source metadata");
 assert(markup.indexOf('src="history.js"')>=0&&markup.indexOf('src="phase2.js"')>markup.indexOf('src="history.js"')&&markup.indexOf('src="phase3.js"')>markup.indexOf('src="phase2.js"')&&markup.indexOf('src="game.js"')>markup.indexOf('src="phase3.js"'),"Script order");
 const el=id=>({id,innerHTML:"",textContent:"",value:"",dataset:{},disabled:false,events:{},addEventListener(n,fn){this.events[n]=fn},focus(){},setAttribute(){},insertAdjacentHTML(pos,html){this.innerHTML=html+this.innerHTML;},classList:{add(){},remove(){}}});
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id)};
 const main=get("main");let buttons=[];
 main.querySelectorAll=sel=>{if(sel==="[data-answer]"){if(!buttons.length)buttons=[...main.innerHTML.matchAll(/data-answer="(\d+)"/g)].map(m=>({...el("answer"+m[1]),dataset:{answer:m[1]}}));return buttons;}if(sel==="[data-region]")return [...main.innerHTML.matchAll(/data-region="([^"]+)"/g)].map(m=>({...el(m[1]),dataset:{region:m[1]}}));return [];};
 main.querySelector=sel=>sel==="h1"?{textContent:(main.innerHTML.match(/<h1>(.*?)<\/h1>/)||[])[1]||""}:sel==="details"?el("details"):null;
 const document={getElementById:get,title:""},location={hash:"#main"},handlers={},window={addEventListener(n,fn){handlers[n]=fn},scrollTo(){}},store=new Map([["britishania-progress-v1",JSON.stringify({done:["opening","p2-end"],last:"p2-end"})]]),localStorage={getItem:k=>store.get(k),setItem:(k,v)=>store.set(k,v)};
 new Function("document","location","window","localStorage","globalThis",code)(document,location,window,localStorage,{HISTORY:D});
 assert(main.innerHTML.includes("<h1>"),"Initial deep link missing");
 const routes=["home","story","story/1","story/2","story/3","interregnum","power","power/commonwealth/protectorate","power/restoration/union1707","trial","trial/court","trial/king","trial/parliament","trial/record","compare/george1/james-pretender","compare/william3/mary2","compare","compare/james6/elizabeth1","compare/jane-grey/mary1","compare/henry4/edward4",...D.records.flatMap(r=>(r.investigations||[]).map(x=>"investigate/"+r.id+"/"+x[1])),"timeline","houses","people","family","battles","turning","system","oddities","atlas","sources","search/Athelstan","record/unknown","record/__proto__","source/toString","constructor",...D.records.map(r=>"record/"+r.id),...Object.keys(D.sources).map(s=>"source/"+s),...D.edges.map(e=>"family/"+e.parent)];
 function navigate(route){buttons=[];location.hash="#"+route;handlers.hashchange();assert(main.innerHTML.includes("<h1>"),"Missing main content "+route);}
 for(const route of routes){navigate(route);passes++;}
 navigate("home");assert(get("progress").innerHTML.includes("2/67"),"Phase 1 progress migration");navigate("story/2");assert(main.innerHTML.includes("22 knowledge quests")&&main.innerHTML.includes("p2-conquest")&&!main.innerHTML.includes("record/opening"),"Volume II story index");navigate("record/finale");assert(main.innerHTML.includes("Begin Volume II"),"Volume transition");navigate("investigate/p2-conquest/domesday");assert(main.innerHTML.includes("Return to the chapter")&&main.innerHTML.includes("Domesday"),"Investigation return");navigate("compare/henry4/edward4");assert(main.innerHTML.includes("Closest shared ancestor")&&main.innerHTML.includes("Edward III"),"York/Lancaster ancestry");navigate("compare/james6/elizabeth1");assert(main.innerHTML.includes("Henry VII"),"Stuart/Tudor ancestry");navigate("compare/jane-grey/mary1");assert(main.innerHTML.includes("Henry VII"),"Tudor succession comparison");navigate("story/3");assert(main.innerHTML.includes("31 knowledge quests")&&main.innerHTML.includes("p3-trial")&&main.innerHTML.includes("#interregnum")&&!main.innerHTML.includes("record/p2-end"),"Volume III story index");navigate("record/p2-end");assert(main.innerHTML.includes("Begin Volume III"),"Volume II to III transition");navigate("interregnum");assert(main.innerHTML.includes("0/8 chapters solved")&&main.innerHTML.includes("p3-republic")&&main.innerHTML.includes("p3-restore")&&!main.innerHTML.includes("record/p3-trial"),"Dedicated arc");navigate("record/p3-republic");buttons.find(x=>+x.dataset.answer===by.get("p3-republic").quiz.correct).events.click();navigate("interregnum");assert(main.innerHTML.includes("1/8 chapters solved"),"Shared arc progress");navigate("trial/king");assert(main.innerHTML.includes("court to try him")&&main.innerHTML.includes("#record/p3-trial")&&main.innerHTML.includes("#source/purge3"),"Trial dossier");navigate("power/commonwealth/protectorate");assert(main.innerHTML.includes("Council of State")&&main.innerHTML.includes("Lord Protector")&&main.innerHTML.includes("#source/protector3"),"Constitutional comparison");get("power-a").value="personal-rule";get("power-b").value="bill-rights";get("power-a").events.change();assert(location.hash==="#power/personal-rule/bill-rights","Power selector routing");navigate("compare/george1/james-pretender");assert(main.innerHTML.includes("Closest shared ancestor")&&main.innerHTML.includes("James VI"),"Hanover vs Jacobite genealogy");navigate("compare/william3/mary2");assert(main.innerHTML.includes("Charles I"),"William and Mary common ancestry");navigate("investigate/p3-trial/prides-purge");assert(main.innerHTML.includes("Return to the chapter")&&main.innerHTML.includes("Pride"),"Trial investigation");navigate("search/Athelstan");assert(main.innerHTML.includes("Æthelstan"),"Accent-normalized search failed");
 navigate("record/unification");assert(main.innerHTML.includes("#source/bl"),"Missing citation link");
 navigate("source/bl");assert(main.innerHTML.includes("#record/unification"),"Missing source backlink");
 navigate("family/athelstan");assert(main.innerHTML.includes("Edward the Elder"),"Missing genealogy branch");
 const stories=D.records.filter(x=>x.quiz);
 for(const r of stories){navigate("record/"+r.id);buttons.find(x=>+x.dataset.answer!==r.quiz.correct).events.click();assert(get("feedback").textContent.includes("Not quite"),"Wrong answer feedback");buttons.find(x=>+x.dataset.answer===r.quiz.correct).events.click();assert(get("feedback").textContent.startsWith("Correct."),"Right answer feedback");}
 const state=JSON.parse(store.get("britishania-progress-v1"));
 assert(state.done.length===stories.length,"Progress mismatch");
 navigate("home");assert(main.innerHTML.includes("All available volumes complete"),"Completion display");
 navigate("interregnum");assert(main.innerHTML.includes("8/8 chapters solved"),"Completed arc display");return {interregnumCompleted:8,records:D.records.length,sources:Object.keys(D.sources).length,inlineLinks:inline,routes:passes,quizChecks:stories.length*2,completed:state.done.length};
}


console.log('Phase 3 passed:',verify(read('history.js'),read('phase2.js'),read('phase3.js'),read('game.js'),read('index.html')));
