const assert=require('node:assert/strict'),{chromium}=require('playwright-core'),url=require('url'),path=require('path');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']});
 try{
   const page=await b.newPage({viewport:{width:1440,height:900},hasTouch:true,offline:true});
   const errors=[];page.on('pageerror',e=>errors.push(e.stack));page.on('request',r=>{if(r.url().startsWith('http'))errors.push(r.url())});
   await page.goto(url.pathToFileURL(path.resolve('index.html')).href);await page.waitForFunction(()=>window.ready);
   await page.waitForTimeout(690);
   for(let [x,y,name] of [[551,172,'Đánh thức mèo cam'],[652,522,'Gọi một tô mì'],[771,572,'Chào khách quen'],[1108,713,'Bấm còi']]){
     await page.mouse.move(x,y);const hint=await page.locator('#hover').innerText();console.log(x,y,hint);assert.equal(hint,name);await page.mouse.click(x,y)
   }
   await page.touchscreen.tap(570,183);
   await page.click('#audio');assert.equal(await page.getAttribute('#audio','aria-pressed'),'true');
   await page.keyboard.press('r');assert.equal(await page.getAttribute('#rain','aria-pressed'),'false');
   await page.keyboard.press('h');await page.locator('#show').click();await page.locator('#guide').click();assert(await page.isVisible('#help'));
   await page.keyboard.press('Escape');assert(await page.isHidden('#help'));
   await page.setViewportSize({width:390,height:844});
   for(let i=1;i<=4;i++){
     let button=page.locator('nav button').nth(i-1);await button.tap();assert.equal(await button.getAttribute('aria-pressed'),'true');
     await page.waitForTimeout(315)
   }
   console.log('Offline actions tested. Errors',errors.length);assert.deepEqual(errors,[]);
 }finally{await b.close()}
})()
