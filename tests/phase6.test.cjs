/* Phase 6 deterministic tests with an IndexedDB protocol double and a simulated DOM.
   These do not claim to test a real browser's persistence or visual rendering. */
const fs=require("node:fs"),path=require("node:path");
const read=name=>fs.readFileSync(path.join(__dirname,"..",name),"utf8");
async function verify(history,phase2,phase3,phase4,phase5,phase6,game,markup,css){
 const assert=(v,label)=>{if(!v)throw Error(label);}, later=fn=>Promise.resolve().then(fn),clone=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
 const G={};new Function("globalThis", [history,phase2,phase3,phase4,phase5,phase6].join("\n"))(G);const D=G.HISTORY,A=G.Britishania6;
 assert(A.version==="6.0.0"&&D.records.length===664,"Release/content version");
 const isChapter=id=>D.records.some(r=>r.id===id&&r.type==="story");
 const key="britishania-progress-v1",flag="britishania-tutorial-v1";
 function storage(seed={},blocked=false){const map=new Map(Object.entries(seed));return {map,getItem(k){if(blocked)throw Error("Denied");return map.get(k)??null;},setItem(k,v){if(blocked)throw Error("Denied");map.set(k,String(v));}};}
 function database(initial){
  const data={value:clone(initial),created:false,failNext:false,openError:false,blockOpen:false,transactions:0,closed:0};let tail=Promise.resolve();
  const db={objectStoreNames:{contains:()=>data.created},createObjectStore(){data.created=true;},close(){data.closed++;},transaction(name,mode){
   assert(name==="progress"&&mode==="readwrite","Correct store and mode");data.transactions++;
   let release;const before=tail;tail=new Promise(resolve=>{release=resolve;});let aborted=false,finished=false;
   const tx={abort(){if(finished)return;aborted=true;finished=true;release();later(()=>tx.onabort?.());},objectStore(){return {get(k){assert(k==="main","Stable key");const req={};before.then(()=>{if(aborted)return;if(data.failNext){data.failNext=false;tx.error=Error("Aborted transaction");tx.abort();return;}req.result=clone(data.value);req.onsuccess?.();});return req;},put(v,k){assert(k==="main","Stable key");later(()=>{if(aborted)return;data.value=clone(v);finished=true;release();tx.oncomplete?.();});}};}};
   return tx;
  }};
  return {data,db,open(name,version){assert(name==="britishania"&&version===1,"Database schema");const req={result:db};later(()=>{if(data.blockOpen){req.onblocked?.();return;}if(data.openError){req.error=Error("Open denied");req.onerror?.();return;}if(!data.created)req.onupgradeneeded?.();req.onsuccess?.();});return req;}};
 }
 const modes=[],idb=database(),local=storage({[key]:JSON.stringify({done:["opening","opening","not-a-chapter","athelstan"],last:"opening"})});
 const make=(db,ls,notify=()=>{})=>A.createProgressStore({indexedDB:db,localStorage:ls,isChapter,notify,timeout:100});
 let journal=make(idb,local,s=>modes.push(s.mode)),v=await journal.load();
 assert(v.done.length===1&&v.done[0]==="opening"&&idb.data.created&&idb.data.value.done.length===1,"Legacy migration/deduplication");
 assert(modes.at(-1)==="indexeddb","IndexedDB active");
 await Promise.all([journal.save({done:["opening","mercian"],last:"mercian"}),journal.save({done:["opening","mercian","unification"],last:"unification"})]);
 assert(idb.data.value.done.length===3&&idb.data.value.last==="unification"&&modes.includes("saving")&&modes.at(-1)==="indexeddb","Rapid writes ordered");
 let reload=make(idb,storage({},true));v=await reload.load();assert(v.done.length===3&&v.last==="unification","Reload from IndexedDB when localStorage denied");
 await reload.save({done:[...v.done,"north-york"],last:"north-york"});assert(idb.data.value.done.includes("north-york"),"IndexedDB works without localStorage");
 const tabs=await Promise.all([make(idb,local).load(),make(idb,local).load()]);const a=make(idb,local),b=make(idb,local);await Promise.all([a.load(),b.load()]);
 await Promise.all([a.save({done:[...tabs[0].done,"order"],last:"order"}),b.save({done:[...tabs[1].done,"crisis"],last:"crisis"})]);
 assert(idb.data.value.done.includes("order")&&idb.data.value.done.includes("crisis"),"Concurrent tabs retain completions");
 const broken=database();broken.data.openError=true;const fallbackModes=[],backup=storage({[key]:"not JSON"});const fallback=make(broken,backup,s=>fallbackModes.push(s.mode));v=await fallback.load();assert(v.done.length===0&&fallbackModes.at(-1)==="fallback","Corrupt/denied database fallback");
 await fallback.save({done:["opening"],last:"opening"});assert(JSON.parse(backup.getItem(key)).done[0]==="opening","Recovery save");
 const recovered=database();v=await make(recovered,backup).load();assert(v.done.includes("opening")&&recovered.data.value.done.includes("opening"),"Recovery migrates back to IndexedDB");
 const interrupted=database(),interruptModes=[],interruptBackup=storage(),interrupt=make(interrupted,interruptBackup,s=>interruptModes.push(s.mode));await interrupt.load();interrupted.data.failNext=true;await interrupt.save({done:["opening"],last:"opening"});assert(interruptModes.at(-1)==="fallback"&&JSON.parse(interruptBackup.getItem(key)).done.includes("opening"),"Transaction abort preserves recovery");
 const blocked=database();blocked.data.blockOpen=true;const blockedModes=[];await make(blocked,storage(),s=>blockedModes.push(s.mode)).load();assert(blockedModes.at(-1)==="fallback","Blocked database fallback");
 const hanging={open(){return {};}};const hangModes=[];await make(hanging,storage(),s=>hangModes.push(s.mode)).load();assert(hangModes.at(-1)==="fallback","Open timeout");
 const noModes=[];const empty=make(undefined,storage({},true),s=>noModes.push(s.mode));await empty.load();await empty.save({done:["opening"],last:"opening"});assert(noModes.at(-1)==="memory","Storage failure surfaced");
 // Actual game integration, with the same data and actual Phase 6 module.
 function app(ls,db,initialHash="#main"){
  const els=new Map(),handlers={},location={hash:initialHash};let document,buttons=[];
  function el(id){return {id,innerHTML:"",textContent:"",value:"",dataset:{},events:{},disabled:false,hidden:false,open:false,addEventListener(n,fn){this.events[n]=fn;},focus(){document.activeElement=this;},setAttribute(n,v){if(n==="open")this.open=true;},removeAttribute(n){if(n==="open")this.open=false;},showModal(){this.open=true;},close(){this.open=false;this.events.close?.();},insertAdjacentHTML(pos,html){this.innerHTML=html+this.innerHTML;},classList:{add(){},remove(){}}};}
  const get=id=>{if(!els.has(id))els.set(id,el(id));return els.get(id);};document={body:el("body"),getElementById:get,title:"",activeElement:null};
  const main=get("main");main.innerHTML="<p>Opening the archive…</p>";
  main.querySelector=sel=>sel==="h1"?{textContent:(main.innerHTML.match(/<h1>(.*?)<\/h1>/)||[])[1]||""}:null;
  main.querySelectorAll=sel=>{if(sel==="[data-answer]"){if(!buttons.length)buttons=[...main.innerHTML.matchAll(/data-answer="(\d+)"/g)].map(m=>({...el("answer"+m[1]),dataset:{answer:m[1]}}));return buttons;}return [];};
  const window={addEventListener(n,fn){handlers[n]=fn;},scrollTo(){}};
  const env={HISTORY:D,indexedDB:db,Britishania6:{...A}};
  new Function("document","location","window","localStorage","globalThis",game)(document,location,window,ls,env);
  const navigate=r=>{buttons=[];location.hash="#"+r;handlers.hashchange();};
  return {get,main,document,env,navigate,buttons:()=>buttons};
 }
 const browserDB=database(),browserLS=storage({[key]:JSON.stringify({done:["opening"],last:"opening"})});
 let page=app(browserLS,browserDB);await page.env.Britishania6.ready;
 assert(page.main.innerHTML.includes("A crown in the making")&&page.get("progress").innerHTML.includes("1/121"),"Game waits for migration before initial route");
 assert(page.get("tutorial").open&&browserLS.getItem(flag)==="shown","First launch shows/logs tutorial");
 const next=()=>page.get("tutorial-next").events.click();next();next();
 assert(!page.get("tutorial-practice").hidden&&page.get("tutorial-step").textContent.includes("3 / 6"),"Practice tutorial step");
 page.get("tutorial-answer-b").events.click();assert(page.get("tutorial-feedback").textContent.startsWith("Not quite"),"Practice retry");
 page.get("tutorial-answer-a").events.click();assert(page.get("tutorial-feedback").textContent.startsWith("Correct")&&page.get("progress").innerHTML.includes("1/121"),"Practice does not affect real progress");
 page.get("tutorial-back").events.click();assert(page.get("tutorial-step").textContent.includes("2 / 6"),"Tutorial back");next();next();next();next();next();
 assert(!page.get("tutorial").open,"Finish closes guide");
 page.get("tutorial-replay").events.click();assert(page.get("tutorial").open&&page.get("tutorial-step").textContent.includes("1 / 6"),"Replay starts from first step");page.get("tutorial-skip").events.click();
 assert(!page.get("tutorial").open,"Skip closes");
 page.navigate("record/p2-tudor");assert(page.main.dataset.theme==="court","Court theme");
 page.navigate("record/hastings");assert(page.main.dataset.theme==="campaign","Campaign theme");
 page.navigate("record/mercian");assert(page.main.dataset.theme==="manuscript","Manuscript theme");
 page.buttons().find(b=>+b.dataset.answer===D.records.find(r=>r.id==="mercian").quiz.correct).events.click();
 assert(page.get("progress").innerHTML.includes("2/121"),"Quiz updates journal");
 // Wait for queued transactions.
 for(let n=0;n<40;n++)await Promise.resolve();
 assert(browserDB.data.value.done.includes("mercian")&&browserDB.data.value.last==="mercian","Real engine writes IndexedDB");
 page=app(browserLS,browserDB,"#home");await page.env.Britishania6.ready;
 assert(!page.get("tutorial").open&&page.get("progress").innerHTML.includes("2/121")&&page.get("progress").innerHTML.includes("#record/mercian"),"Reload persists progress; no repeated tutorial");
 page.get("tutorial-footer").events.click();assert(page.get("tutorial").open,"Footer replay");
 page.get("tutorial-close").events.click();page.navigate("sources");assert(page.main.dataset.theme==="archive","Archive theme");
 assert(page.get("nav").innerHTML.includes("<details")&&page.get("nav").innerHTML.includes("#power")&&page.get("nav").innerHTML.includes("#sources"),"Grouped navigation retains links");
 assert(markup.includes('href="vintage.css"')&&markup.indexOf('src="phase6.js"')<markup.indexOf('src="game.js"')&&markup.includes('id="tutorial"')&&markup.includes("v6.0"),"Markup includes release");
 assert(css.includes("--damask")&&css.includes("data-theme=court")&&css.includes("prefers-reduced-motion")&&css.includes("#tutorial::backdrop"),"Vintage and responsive tutorial CSS");
 return {release:A.version,legacyMigration:true,rapidSave:true,concurrentTabs:true,reloadWithNoLocalStorage:true,abortRecovery:true,openTimeout:true,storageUnavailable:true,firstVisitGuide:true,replay:true,practice:true,contextThemes:4,gamePersistence:true,groupedNavigation:true};
}
verify(read("history.js"),read("phase2.js"),read("phase3.js"),read("phase4.js"),read("phase5.js"),read("phase6.js"),read("game.js"),read("index.html"),read("vintage.css")).then(result=>console.log("Phase 6 passed:",result)).catch(e=>{console.error(e);process.exitCode=1;});
