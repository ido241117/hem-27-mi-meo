const {chromium}=require('playwright-core'),url=require('url'),path=require('path'),fs=require('fs');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',args:['--enable-gpu','--enable-unsafe-swiftshader']});
 try{
   const page=await browser.newPage({viewport:{width:3840,height:2160}});
   page.on('pageerror',e=>console.log(e));page.on('console',e=>console.log(e.text().slice(0,280)));
   await page.goto(url.pathToFileURL(path.resolve('index.html')).href+'?test');await page.waitForFunction(()=>window.ready);
   let data=await page.evaluate(()=>{
     window.action('serve');window.frame([.318,.121,15.674,-.072,2.638,.681],1.524);
     return document.querySelector('canvas').toDataURL('image/jpeg',.97).split(',')[1]
   });
   fs.writeFileSync('Mi-Meo-4K.jpg',Buffer.from(data,'base64'));
 }finally{await browser.close()}
})()
