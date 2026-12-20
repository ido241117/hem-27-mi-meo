const {chromium}=require('playwright-core');
const path=require('path'),url=require('url'),fs=require('fs');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--enable-gpu','--no-first-run']});
  try{
    let page=await browser.newPage({viewport:{width:1440,height:900},acceptDownloads:true});
    page.on('pageerror',e=>console.log(e.stack));page.on('console',m=>console.log(m.text().slice(0,1400)));
    await page.goto(url.pathToFileURL(path.resolve('index.html')).href);
    await page.waitForFunction(()=>window.ready,undefined,{timeout:15000});
    async function shot(name,ms=1100){
      await page.waitForTimeout(ms);await page.screenshot({path:'test/'+name+'.jpg',quality:95,timeout:8000});
      console.log(name,await page.evaluate(()=>[window.sceneFPS,document.querySelector('canvas').width]))
    }
    await shot('home',1350);
    await page.click('#audio');
    await page.mouse.move(536,152);
    await page.mouse.click(536,152);await shot('pet');
    await page.click('nav button:nth-child(2)');await shot('cook',1800);
    await page.click('#rain');
    await page.mouse.move(385,312);await page.mouse.down();await page.mouse.move(324,398,{steps:4});await page.mouse.up();await page.mouse.wheel(0,166);
    await page.keyboard.press('h');await shot('drag');await page.keyboard.press('h');
    await page.keyboard.press('3');await page.waitForTimeout(1500);
    let downloading=page.waitForEvent('download',{timeout:12000});
    await page.click('#photo');await (await downloading).saveAs('test/photo.png');
    await page.keyboard.press('4');await shot('side',1600);
    await page.keyboard.press('1');await page.keyboard.press('r');
    await page.setViewportSize({width:390,height:844});await shot('portrait');
    await page.keyboard.press('2');await shot('phone',1900);
    await page.setViewportSize({width:812,height:375});await page.keyboard.press('1');await shot('wide',1350);
  }finally{await browser.close()}
})()
