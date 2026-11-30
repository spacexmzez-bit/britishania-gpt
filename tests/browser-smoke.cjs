/* Optional actual-browser smoke suite. npm install --no-save --package-lock=false playwright
   npx playwright install chromium; node tests/browser-smoke.cjs
   Local HTTP origin ensures normal IndexedDB behaviour. No production dependency. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs'),http=require('node:http');
const root=path.join(__dirname,'..'),types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
const allowed=new Set(['index.html','history.js','phase2.js','phase3.js','phase4.js','phase5.js','phase6.js','game.js','vintage.css']);
const server=http.createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html';
 if(name==='seed'){res.setHeader('Content-Type','text/html');res.end('<!doctype html><title>Local test seed</title>');return;}
 if(!allowed.has(name)){res.statusCode=404;res.end();return;}
 res.setHeader('Content-Type',types[path.extname(name)]);fs.createReadStream(path.join(root,name)).pipe(res);
});
(async()=>{
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const uri='http://127.0.0.1:'+server.address().port+'/';
 let browser;
 try{
  browser=await chromium.launch({headless:true, ...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{})});
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(uri+'seed');await page.evaluate(()=>localStorage.setItem('britishania-progress-v1',JSON.stringify({done:['opening'],last:'opening'})));
   await page.goto(uri+'#home');await page.locator('#tutorial[open]').waitFor();
   assert.equal(await page.evaluate(()=>localStorage.getItem('britishania-tutorial-v1')),'shown');
   assert.match(await page.locator('#progress').innerText(),/1\/121/);
   await page.locator('#tutorial-next').click();await page.locator('#tutorial-next').click();
   await page.locator('#tutorial-answer-b').click();assert.match(await page.locator('#tutorial-feedback').innerText(),/Not quite/);
   await page.locator('#tutorial-answer-a').click();assert.match(await page.locator('#tutorial-feedback').innerText(),/Correct/);
   assert.match(await page.locator('#progress').innerText(),/1\/121/);
   await page.locator('#tutorial-skip').click();await page.locator('#tutorial:not([open])').waitFor({state:'attached'});
   await page.locator('#tutorial-replay').click();assert.match(await page.locator('#tutorial-step').innerText(),/1 \/ 6/);await page.keyboard.press('Escape');
   assert.equal(await page.locator('#tutorial').evaluate(e=>e.open),false);
   const routes=['story/5','journey/constitution','record/p5-parliament','record/p2-tudor','record/hastings','record/mercian','lost-crown/statutory-abdication','reigns/3','voices','evidence','power/council/modern-monarchy','compare/charles3/alfred1','sources','audit','source/abdicationtext5','interregnum','trial/king','crown/appointment/1','succession-lab/abdication/1'];
   const themes={'record/p2-tudor':'court','record/hastings':'campaign','record/mercian':'manuscript','sources':'archive'};
   for(const route of routes){
    await page.evaluate(r=>new Promise(resolve=>{if(location.hash==='#'+r){resolve();return;}window.addEventListener('hashchange',()=>resolve(),{once:true});location.hash='#'+r;}),route);
    await page.waitForFunction(()=>document.activeElement?.id==='main');await page.locator('main h1').waitFor();
    assert(!/Record not found/.test(await page.locator('main h1').innerText()),route);
    if(themes[route])assert.equal(await page.locator('main').getAttribute('data-theme'),themes[route]);
    const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,view:document.documentElement.clientWidth}));
    assert(dimensions.scroll<=dimensions.view+2,'Horizontal overflow '+route+' at '+width);
   }
   await page.goto(uri+'#record/p5-parliament');await page.locator('[data-answer="0"]').click();
   assert.match(await page.locator('#feedback').innerText(),/Correct/);
   await page.waitForFunction(()=>document.getElementById('save-status').dataset.mode==='indexeddb');
   const saved=await page.evaluate(()=>new Promise((resolve,reject)=>{const open=indexedDB.open('britishania',1);open.onerror=()=>reject(open.error);open.onsuccess=()=>{const db=open.result;const tx=db.transaction('progress','readonly'),req=tx.objectStore('progress').get('main');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);tx.oncomplete=()=>db.close();};}));
   assert(saved.done.includes('opening')&&saved.done.includes('p5-parliament')&&saved.last==='p5-parliament');
   await page.evaluate(()=>localStorage.removeItem('britishania-progress-v1'));
   await page.reload();await page.locator('main h1').waitFor();assert.match(await page.locator('#progress').innerText(),/2\/121/);
   assert.equal(await page.locator('#tutorial').evaluate(e=>e.open),false);
   await page.goto(uri+'#sources');await page.locator('#source-status').selectOption('checked');await page.locator('#source-query').fill('abdication');
   await page.locator('#source-results a[href="#source/abdicationtext5"]').waitFor();
   await page.locator('#source-query').fill('');await page.locator('#source-status').selectOption('all');await page.locator('#source-next').click();assert.match(await page.locator('#source-page').innerText(),/Page 2/);
   await page.goto(uri+'#home');await page.locator('.skip').focus();await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement?.id),'main');
   await page.reload();await page.locator('main h1').waitFor();assert.match(await page.locator('main h1').innerText(),/A crown in the making/);
   assert.deepEqual(errors,[]);await context.close();console.log('Browser smoke passed at '+width+'px');
  }
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
})().catch(e=>{console.error(e);process.exitCode=1;});
