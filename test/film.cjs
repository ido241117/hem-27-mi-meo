const {chromium}=require("playwright-core"),{spawn}=require('child_process');
const fs=require('fs'),path=require('path'),url=require('url');
const fps=24,length=24,events=[[5.78,'scooter','horn'],[10.12,'serve','bell'],[15.83,'pet','cat']];
const segments=[
  [0,[.301,.123,16.11,0,2.62,.681],[.08,.086,14.564,-.08,2.74,.74]],
  [4.5,[.441,.145,6.817,3.606,1.23,1.744],[-.021,.201,6.079,3.797,1.161,1.632]],
  [9,[-.203,.112,6.17,-.064,1.814,1.42],[.202,.031,4.982,-.137,1.947,1.392]],
  [15,[.51,.156,7.463,-.894,4.864,1.706],[.109,.061,6.372,-.914,4.97,1.631]],
  [19.5,[.514,.16,14.571,0,2.783,.622],[.301,.123,16.11,0,2.62,.681]]
];
(async()=>{
 let browser=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--enable-gpu','--no-first-run']});
 try{
  let p=await browser.newPage({viewport:{width:1920,height:1080}});
  p.on('pageerror',e=>console.log(e.stack));p.on('console',e=>console.log(e.text().slice(0,700)));
  await p.goto(url.pathToFileURL(path.resolve('index.html')).href+'?test');
  await p.waitForFunction(()=>window.ready);
  const sound=await p.evaluate(([d,e])=>window.score(d,e),[length,events.map(([t,a,s])=>[t,s])]);
  fs.writeFileSync('test/score.pcm',Buffer.from(sound,'base64'));
  let pipe=spawn('ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',''+fps,'-vcodec','mjpeg','-i','pipe:0','-f','s16le','-ar','48000','-ac','2','-i','test/score.pcm','-c:v','libx264','-threads','5','-pix_fmt','yuv420p','-crf','16','-preset','fast','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-vf','scale=out_color_matrix=bt709','-c:a','aac','-b:a','192k','-movflags','+faststart','Mi-Meo.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true});
  let exited=new Promise(resolve=>pipe.once('exit',resolve)),start=Date.now();
  for(let i=0;i<fps*length;i++){
    let t=i/fps,n=segments.findLastIndex(([s])=>s<=t),[a,from,to]=segments[n],b=segments[n+1]?.[0]||length;
    let u=(t-a)/(b-a);u=u*.53+.47*u*u*(3-2*u);
    let pose=from.map((f,j)=>f+(to[j]-f)*u),action=events.find(([s])=>Math.round(s*fps)===i)?.[1];
    let frame=await p.evaluate(([args,dt,act])=>{
      if(act)window.action(act);
      window.frame(args,dt);
      return document.querySelector('canvas').toDataURL('image/jpeg',.974).split(',')[1]
    },[pose,1/fps,action]);
    let data=Buffer.from(frame,'base64');
    if(i%48===0){console.log(i,Math.round((Date.now()-start)/100)/10+'s');fs.writeFileSync('test/frame'+i+'.jpg',data)}
    if(!pipe.stdin.write(data))await new Promise(r=>pipe.stdin.once('drain',r))
  }
  pipe.stdin.end();console.log('ffmpeg',await exited)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
