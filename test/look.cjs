const {chromium}=require('playwright-core');
const path=require('path'),url=require('url');
(async()=>{
  const browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--enable-gpu','--no-first-run','--autoplay-policy=no-user-gesture-required']});
  try{
    const page=await browser.newPage({viewport:{width:+process.env.W||1440,height:+process.env.H||900}});
    page.on('pageerror',e=>console.log(e.stack));page.on('console',m=>console.log(m.text().slice(0,2200)));
    await page.goto(url.pathToFileURL(path.resolve('index.html')).href+'?test');
    await page.waitForFunction(()=>window.ready,undefined,{timeout:15000});
    if(process.env.ACT)await page.evaluate(a=>{window.action(a);window.advance(.9)},process.env.ACT);
    let i=0;
    for(let opt of process.argv.slice(2).length?process.argv.slice(2):['']){
      if(opt)await page.evaluate(o=>window.pose(o),opt.split(',').map(Number));
      await page.screenshot({path:'test/see'+i+++'.jpg',quality:95})
    }
  }finally{await browser.close()}
})();
