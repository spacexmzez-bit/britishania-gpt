/* Britishania 6.0 — local progress and first-visit guide. No network calls. */
(function(root){
"use strict";
const LEGACY="britishania-progress-v1", DB="britishania", STORE="progress", SLOT="main", GUIDE="britishania-tutorial-v1";
function createProgressStore({indexedDB,localStorage,isChapter,notify=()=>{},timeout=3500}){
 let db=null,mode="loading",queue=Promise.resolve(),pending=0,mirrorOK=false,lastStamp=0;
 const clean=v=>({done:[...new Set((Array.isArray(v?.done)?v.done:[]).filter(id=>typeof id==="string"&&isChapter(id)))],last:isChapter(v?.last)?v.last:"opening",updatedAt:Number.isFinite(v?.updatedAt)?v.updatedAt:0});
 const merge=(a,b)=>{a=clean(a);b=clean(b);return {done:[...new Set([...a.done,...b.done])],last:b.updatedAt>=a.updatedAt?b.last:a.last,updatedAt:Math.max(a.updatedAt,b.updatedAt)};};
 function readMirror(){try{return clean(JSON.parse(localStorage.getItem(LEGACY)||"null"));}catch{return clean(null);}}
 function mirror(v){try{const combined=merge(readMirror(),v);localStorage.setItem(LEGACY,JSON.stringify(combined));mirrorOK=true;return combined;}catch{mirrorOK=false;return clean(v);}}
 function status(){notify({mode:mode==="indexeddb"&&pending?"saving":mode,mirrorOK});}
 function fallback(){if(db){try{db.close();}catch{}db=null;}mode=mirrorOK?"fallback":"memory";status();}
 function open(){return new Promise((resolve,reject)=>{
  if(!indexedDB){reject(Error("IndexedDB unavailable"));return;}
  let settled=false,request;
  const finish=(err,value)=>{if(settled){if(value)value.close();return;}settled=true;clearTimeout(timer);err?reject(err):resolve(value);};
  const timer=setTimeout(()=>finish(Error("IndexedDB open timed out")),timeout);
  try{request=indexedDB.open(DB,1);request.onupgradeneeded=()=>{const d=request.result;if(!d.objectStoreNames.contains(STORE))d.createObjectStore(STORE);};request.onsuccess=()=>finish(null,request.result);request.onerror=()=>finish(request.error||Error("Open failed"));request.onblocked=()=>finish(Error("Database upgrade blocked"));}catch(e){finish(e);}
 });}
 function transact(value){return new Promise((resolve,reject)=>{
  let tx,result;const timer=setTimeout(()=>{try{tx?.abort();}catch{}reject(Error("Database transaction timed out"));},timeout);
  const success=v=>{clearTimeout(timer);resolve(v);},failure=e=>{clearTimeout(timer);reject(e);};
  try{tx=db.transaction(STORE,"readwrite");const store=tx.objectStore(STORE),request=store.get(SLOT);
   request.onsuccess=()=>{try{result=request.result?merge(request.result,value):clean(value);store.put(result,SLOT);}catch(e){try{tx.abort();}catch{}failure(e);}};
   tx.oncomplete=()=>success(result);tx.onabort=()=>failure(tx.error||Error("Save aborted"));tx.onerror=()=>{};
  }catch(e){failure(e);}
 });}
 async function load(){
  let old=readMirror();lastStamp=old.updatedAt;mirror(old);status();
  try{db=await open();db.onversionchange=()=>fallback();db.onclose=()=>fallback();
   const result=await transact(old);lastStamp=Math.max(lastStamp,result.updatedAt);mirror(result);mode="indexeddb";status();return result;
  }catch{fallback();return old;}
 }
 function save(value){
  // A synchronous recovery snapshot protects against tab closure before an async commit.
  lastStamp=Math.max(Date.now(),lastStamp+1,readMirror().updatedAt+1);
  const snapshot=mirror({...clean(value),updatedAt:lastStamp});
  if(mode!=="indexeddb"){mode=mirrorOK?"fallback":"memory";status();return Promise.resolve(snapshot);}
  pending++;status();
  queue=queue.then(async()=>{try{if(!db)throw Error("Database closed");const result=await transact(snapshot);lastStamp=Math.max(lastStamp,result.updatedAt);mirror(result);return result;}catch{fallback();return snapshot;}finally{pending--;status();}});
  return queue;
 }
 return {load,save};
}
const steps=[
 {title:"Welcome to Britishania",body:"You are exploring the history of the British crown from 914 to the present. Five volumes tell the story of rival kingdoms, dynasties, wars, Parliament and the modern monarchy. Your choices test your knowledge; they do not rewrite historical events.",sample:"I · Early kingdoms  →  V · Connected history"},
 {title:"Open a chapter",body:"Story opens the five volumes. Read a chapter in the manuscript panel, then use its links to investigate people, events and places. Next chapter continues the chronological story; Back to chapters returns to the volume.",sample:"Story → Volume I → A chapter → Next chapter"},
 {title:"Solve a knowledge quest",body:"Choose an answer after reading. Incorrect answers can be retried; a correct answer marks the chapter as solved. Try this practice question. It does not change your real progress.",practice:true},
 {title:"Follow the evidence",body:"Underlined names open linked historical records. Numbered references such as [1] open the source entry and its cited passages. Use the Sources library to search references and see which external pages have been rechecked.",sample:"Æthelstan  ·  [1]  ·  Sources & evidence"},
 {title:"Explore beyond the story",body:"Use the archive navigation for timelines, houses, bloodlines, battles, lost crowns and government comparisons. Cross-era trails connect chapters across volumes. Search finds records by name, topic or year.",sample:"Timeline  ·  Bloodlines  ·  Power & law"},
 {title:"Return whenever you like",body:"Your solved quests and last visited chapter are saved on this browser and site using IndexedDB, with a local recovery snapshot when available. Resume story returns to your place. Clearing browser data can erase progress; it is not synced to other devices. Replay this guide any time using How to play.",sample:"Progress → Resume story  ·  How to play"}
];
function initTutorial({document,localStorage}){
 const get=id=>document.getElementById(id),dialog=get("tutorial"),replay=get("tutorial-replay"),footer=get("tutorial-footer");
 if(!dialog||!replay)return;
 let index=0,opener=null,seen=false;
 const mark=()=>{seen=true;try{localStorage.setItem(GUIDE,"shown");}catch{}};
 function render(){
  const s=steps[index];get("tutorial-step").textContent="Field guide · "+(index+1)+" / "+steps.length;
  get("tutorial-title").textContent=s.title;get("tutorial-body").textContent=s.body;
  get("tutorial-example").hidden=!!s.practice;get("tutorial-example").textContent=s.sample||"";
  get("tutorial-practice").hidden=!s.practice;get("tutorial-feedback").textContent="";
  get("tutorial-meter").value=index+1;get("tutorial-back").disabled=index===0;
  get("tutorial-next").textContent=index===steps.length-1?"Finish guide":"Next →";
  get("tutorial-title").focus();
 }
 function show(){
  if(dialog.open)return;opener=document.activeElement;index=0;
  try{if(typeof dialog.showModal==="function")dialog.showModal();else dialog.setAttribute("open","");}catch{dialog.setAttribute("open","");}
  mark();render();
 }
 function restore(){if(opener&&typeof opener.focus==="function")opener.focus();else replay.focus();}
 function close(){if(typeof dialog.close==="function")dialog.close();else{dialog.removeAttribute("open");restore();}}
 get("tutorial-next").addEventListener("click",()=>{if(index===steps.length-1)close();else{index++;render();}});
 get("tutorial-back").addEventListener("click",()=>{if(index>0){index--;render();}});
 get("tutorial-close").addEventListener("click",close);
 get("tutorial-skip").addEventListener("click",close);
 dialog.addEventListener("close",restore);
 get("tutorial-answer-a").addEventListener("click",()=>{get("tutorial-feedback").textContent="Correct. The English and Scottish kingdoms united in 1707.";});
 get("tutorial-answer-b").addEventListener("click",()=>{get("tutorial-feedback").textContent="Not quite. 1603 was a union of crowns, not of the two kingdoms. Try again.";});
 replay.addEventListener("click",show);footer?.addEventListener("click",show);
 try{seen=localStorage.getItem(GUIDE)==="shown";}catch{}
 if(!seen)show();
}
root.Britishania6={version:"6.0.0",createProgressStore,initTutorial};
})(globalThis);
