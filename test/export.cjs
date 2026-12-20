const {chromium}=require('playwright-core'),{buildSync}=require('esbuild'),fs=require('fs'),{validateBytes}=require('gltf-validator');
(async()=>{
  let browser=await chromium.launch({channel:'chrome',headless:true});
  try{
    let p=await browser.newPage();p.on('pageerror',e=>console.log(e.stack));p.on('console',msg=>{if(!msg.text().includes('normalized normal'))console.log(msg.text().slice(0,300))});
    let html=fs.readFileSync('index.html','utf8');
    await p.setContent(html.slice(0,html.indexOf('</head>'))+'</head><body></body>');
    let code=buildSync({bundle:true,entryPoints:['src/export.js'],write:false,target:'es2021'}).outputFiles[0].text;
    await p.addScriptTag({content:code});
    let data=Buffer.from(await p.evaluate(()=>buildGLB()),'base64');
    fs.writeFileSync('Mi-Meo.glb',data);
    let report=await validateBytes(new Uint8Array(data),{maxIssues:0});
    console.log(data.length,'bytes',report.issues.numErrors,'errors',report.issues.numWarnings,'warnings',report.info?.totalTriangleCount,'triangles');
    console.log(report.issues.messages.filter(m=>m.severity<2).slice(0,3));
    fs.writeFileSync('test/model-check.json',JSON.stringify(report,null,2));
    if(report.issues.numErrors)process.exitCode=1;
  }finally{await browser.close()}
})()
