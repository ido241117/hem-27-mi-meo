const {chromium}=require('playwright-core'),{buildSync}=require('esbuild'),fs=require('fs');
(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-gpu']});
 try{
  let p=await b.newPage({viewport:{width:1080,height:700}});
  p.on('pageerror',e=>console.log(e));p.on('console',a=>console.log(a.text().slice(0,200)));
  await p.setContent('<body style="margin:0"></body>');
  let js=buildSync({bundle:true,stdin:{resolveDir:process.cwd(),contents:`
   import * as T from 'three';
   import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
   import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
   window.showGLB=async data=>{
    let r=new T.WebGLRenderer({antialias:true});document.body.append(r.domElement);r.setSize(innerWidth,innerHeight);
    let scene=new T.Scene(); scene.add((await new GLTFLoader().parseAsync(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer,'')).scene);
    scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment()).texture;
    scene.background=new T.Color(0x252535);
    let sun=new T.DirectionalLight(0xffffea,1.4);sun.position.set(4,12,6);scene.add(sun);
    const cam=new T.PerspectiveCamera(35,innerWidth/innerHeight,.1,100);
    cam.position.set(7.5,8,14);cam.lookAt(0,2.5,0);r.render(scene,cam)
   }`},write:false}).outputFiles[0].text;
  await p.addScriptTag({content:js});
  await p.evaluate(data=>window.showGLB(data),fs.readFileSync('Mi-Meo.glb').toString('base64'));
  await p.screenshot({path:'test/glb.jpg',quality:93})
 }finally{await b.close()}
})()
