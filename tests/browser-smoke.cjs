/* Optional real-browser smoke suite. Install Playwright separately, then:
   npx playwright install chromium
   node tests/browser-smoke.cjs
   No production dependency is introduced. */
const {chromium}=require('playwright');
const assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url');
const uri=pathToFileURL(path.join(__dirname,'..','index.html')).href;
(async()=>{
 const browser=await chromium.launch({headless:true});
 try{
  for(const width of [390,1280]){
   const context=await browser.newContext({viewport:{width,height:900}});
   const page=await context.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(uri+'#home');await page.locator('main h1').waitFor();
   const routes=['story/5','journey/constitution','record/p5-parliament','lost-crown/statutory-abdication','reigns/3','voices','evidence','power/council/modern-monarchy','compare/charles3/alfred1','sources','audit','source/abdicationtext5','interregnum','trial/king','crown/appointment/1','succession-lab/abdication/1'];
   for(const route of routes){
    await page.evaluate(r=>new Promise(resolve=>{if(location.hash==='#'+r){resolve();return;}window.addEventListener('hashchange',()=>resolve(),{once:true});location.hash='#'+r;}),route);
    await page.waitForFunction(()=>document.activeElement?.id==='main');
    await page.locator('main h1').waitFor();
    assert(!/Record not found/.test(await page.locator('main h1').innerText()),route);
    const dimensions=await page.evaluate(()=>({scroll:document.documentElement.scrollWidth,view:document.documentElement.clientWidth}));
    assert(dimensions.scroll<=dimensions.view+2,'Horizontal overflow '+route+' at '+width);
   }
   await page.goto(uri+'#record/p5-parliament');await page.locator('[data-answer="0"]').click();
   assert.match(await page.locator('#feedback').innerText(),/Correct/);
   await page.reload();assert.match(await page.locator('#progress').innerText(),/1\/121/);
   await page.goto(uri+'#sources');await page.locator('#source-status').selectOption('checked');await page.locator('#source-query').fill('abdication');
   await page.locator('#source-results a[href="#source/abdicationtext5"]').waitFor();
   await page.locator('#source-query').fill('');await page.locator('#source-status').selectOption('all');await page.locator('#source-next').click();assert.match(await page.locator('#source-page').innerText(),/Page 2/);
   await page.goto(uri+'#home');await page.locator('.skip').focus();assert.equal(await page.evaluate(()=>document.activeElement?.getAttribute('href')),'#main');await page.keyboard.press('Enter');assert.equal(await page.evaluate(()=>document.activeElement?.id),'main');
   assert.deepEqual(errors,[]);await context.close();console.log('Real-browser smoke passed at '+width+'px');
  }
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
