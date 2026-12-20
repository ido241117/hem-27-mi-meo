import {T,scene,shop,batch,updates,interact} from './model.js';
import {soundscape,score} from './audio.js';
import {characters} from './cats.js';
import {street} from './street.js';
import {kitchen} from './kitchen.js';
import {stand} from './stand.js';
import {night,weather} from './night.js';
import {initRenderer} from './render.js';
const $=s=>document.querySelector(s);
const clamp=T.MathUtils.clamp;
const testing=location.search.includes('test');
async function init(){
  await Promise.all(['800 18px Sign','400 18px Tall','800 18px Be','500 18px Be'].map(f=>document.fonts.load(f,'Mì MEO GÕ HẺM ĐÊM')));
  const {renderer,camera,draw,resize}=initRenderer();
  const audio=soundscape(),actions={sound:audio.event};
  stand();characters(actions);kitchen();batch(street(actions));
  batch(shop);const ground=night();weather();
  let time=1,prev=0,raining=true,rain=1,preset=0;
  const canvas=$('#art'),views=Array.from(document.querySelectorAll('nav button'));
  function position(i){
    const r=innerWidth/innerHeight,portrait=r<.88;
    const view=[
      [.302,.129,15.97,0,2.73,.526,1.27],
      [-.095,.093,5.877,-.181,1.889,1.354,1.456],
      [.294,.129,7.459,-.854,4.871,1.69,1.284],
      [.213,.178,6.778,3.617,1.192,1.748,1.104]
    ][i];
    let min=view.pop();view[2]*=Math.max(1,min/Math.max(.39,r));
    if(portrait){
      view[1]*=.76;
      if(i===0){view[0]=.247;view[3]=-.012;view[4]=2.545}
      if(i===1){view[3]=-.027;view[2]=Math.min(view[2],5.8*1.13/r)}
      if(i===2){view[4]=4.667}
      if(i===3){view[2]*=.908;view[4]=1.341}
    }else if(innerHeight<520)view[2]*=1.07;
    return view
  }
  let opts=position(0),goal=opts.slice(),lastMirror=-1,lastShade=-1,mirrorPose=[];
  let quality=1,dtSum=0,frames=0,follow=null;
  function fit(){
    let ratio=Math.min(devicePixelRatio,1.75,Math.sqrt(2160000/(innerWidth*innerHeight)))*quality;
    resize(innerWidth,innerHeight,testing?1:ratio);
    mirrorPose=[]
  }
  function choose(i,trigger=true){
    preset=i;goal=position(i);
    views.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
    if(trigger)follow=i?{at:time+.894,action:['','serve','pet','scooter'][i]}:null;
  }
  const mirror=ground.onBeforeRender;
  const render=(dt,full=false)=>{
    let [angle,elev,d,x,y,z]=opts;
    camera.position.set(x+d*Math.sin(angle)*Math.cos(elev),y+d*Math.sin(elev),z+d*Math.cos(angle)*Math.cos(elev));
    camera.lookAt(x,y,z);
    for(let fn of updates)fn(time,dt,rain);
    let needMirror=full||time-lastMirror>.173||!mirrorPose.length||opts.some((v,i)=>Math.abs(v-mirrorPose[i])>.002);
    ground.onBeforeRender=needMirror?mirror:()=>{};
    if(needMirror){lastMirror=time;mirrorPose=opts.slice()}
    renderer.shadowMap.autoUpdate=full||time-lastShade>.128;
    if(renderer.shadowMap.autoUpdate)lastShade=time;
    draw(d)
  };
  fit();render(0,true);render(0,true);
  if(testing){
    window.pose=(args)=>{opts=args;render(0,true)};
    window.action=name=>{actions[name](time)};
    window.advance=(delta)=>{time+=delta;render(delta,true)};
    window.score=score;window.frame=(a,dt)=>{opts=a;time+=dt;render(dt,true)};
    document.body.classList.add('clean');$('#load').hidden=true;
  }
  $('#load').classList.add('done');
  function tick(now){
    const delta=prev?(now-prev)*.001:0,dt=Math.min(.115,delta);
    prev=now;time+=dt;
    if(follow&&time>=follow.at){actions[follow.action](time);follow=null}
    if(delta>0&&delta<.3){
      dtSum+=delta;frames++;
      if(frames===64){
        const avg=dtSum/frames;
        window.sceneFPS=Math.round(1/avg);
        let q=quality;
        if(avg>.045)q=Math.max(.69,q-.105);
        if(avg<.022)q=Math.min(1,q+.05);
        if(q!==quality){quality=q;fit()}
        dtSum=0;frames=0
      }
    }
    rain+=((raining?1:0)-rain)*(1-Math.exp(-8*dt));
    let s=1-Math.exp(-dt*(contacts.size>0?21:5.22));
    opts=opts.map((v,i)=>Math.abs(v-goal[i])<.00013?goal[i]:v+(goal[i]-v)*s);
    render(dt);
    requestAnimationFrame(tick)
  }
  const ray=new T.Raycaster(),cursor=new T.Vector2(),contacts=new Map();
  const probes=[];
  for(let {o,action} of interact)o.traverse(m=>{
    if(!m.isMesh||m.material.transparent)return;
    m.userData.action=action;probes.push(m)
  });
  function detect(x,y){
    cursor.set(2*x/innerWidth-1,1-2*y/innerHeight);
    ray.setFromCamera(cursor,camera);
    let obj=ray.intersectObjects(probes,false)[0]?.object;
    return obj?.userData.action
  }
  let initial=null,separation=0,moved=false;
  function distance(){
    let [a,b]=contacts.values();return Math.hypot(a.x-b.x,a.y-b.y)
  }
  function zoom(factor){
    let dist=position(preset)[2],low=[.452,.638,.616,.622][preset];
    goal[2]=clamp(goal[2]*factor,Math.max(3.56,low*dist),dist*(preset?2.1:1.199));
  }
  const tooltip=$('#hover');
  function clear(){canvas.classList.remove('active');tooltip.hidden=true}
  function hover(x,y){
    let hit=detect(x,y);
    if(!hit){clear();return}
    canvas.classList.add('active');tooltip.hidden=false;
    tooltip.textContent={pet:'Đánh thức mèo cam',serve:'Gọi một tô mì',turn:'Chào khách quen',scooter:'Bấm còi'}[hit];
    tooltip.style.left=Math.min(innerWidth-167,x+16)+'px';tooltip.style.top=Math.max(0,y-42)+'px'
  }
  function rotate(dx,dy){
    goal[0]=clamp(goal[0]-dx,preset===1?-.655:-.849,preset===1?.584:1.249);
    goal[1]=clamp(goal[1]+dy,.01,preset===1?.252:.50)
  }
  canvas.addEventListener('pointerdown',e=>{
    if(e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);clear();help(false);
    canvas.classList.add('drag');contacts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(contacts.size===1){initial={x:e.clientX,y:e.clientY,action:detect(e.clientX,e.clientY)};moved=false}
    if(contacts.size===2){separation=distance();moved=true}
  });
  canvas.addEventListener('pointerleave',clear);
  canvas.addEventListener('pointermove',e=>{
    let x=e.clientX,y=e.clientY,last=contacts.get(e.pointerId);
    if(!last){if(e.pointerType==='mouse')hover(x,y);return}
    contacts.set(e.pointerId,{x,y});
    if(contacts.size>=2){let d=distance();if(d>6&&separation>6)zoom(separation/d);separation=d;return}
    let delta=Math.hypot(x-initial.x,y-initial.y);
    if(!moved&&delta<(initial.action?16:6))return;
    moved=true;
    rotate((x-last.x)*.0054,(y-last.y)*.00346)
  });
  function up(e){
    if(!contacts.delete(e.pointerId))return;
    if(!contacts.size){
      canvas.classList.remove('drag');
      if(e.type==='pointerup'&&!moved&&initial?.action){follow=null;actions[initial.action](time)}
      initial=null
    }
  }
  for(let event of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(event,up);
  canvas.addEventListener('wheel',e=>{e.preventDefault();clear();zoom(Math.exp(clamp(e.deltaY,-200,200)*.00117))},{passive:false});
  views.forEach((b,i)=>b.onclick=()=>{clear();help(false);choose(i)});
  addEventListener('resize',()=>{quality=1;frames=0;dtSum=0;fit();choose(preset,false);opts=goal.slice()});
  let timer;
  function tell(text){
    let message=$('#msg');message.textContent=text;message.classList.add('on');
    clearTimeout(timer);timer=setTimeout(()=>message.classList.remove('on'),1750)
  }
  function help(show){
    $('#help').hidden=!show;$('#guide').setAttribute('aria-expanded',show)
  }
  $('#guide').onclick=()=>help($('#help').hidden);$('#end').onclick=()=>help(false);
  function clean(){
    let hidden=document.body.classList.toggle('clean');$('#show').hidden=!hidden;clear();help(false)
  }
  $('#show').onclick=$('#hide').onclick=clean;
  $('#audio').onclick=()=>{
    let on=audio.toggle(raining);$('#audio').setAttribute('aria-pressed',on);
    $('#audio span').textContent=on?'Tắt âm thanh':'Bật âm thanh'
  };
  $('#rain').onclick=()=>{
    raining=!raining;audio.rain(raining);$('#rain').setAttribute('aria-pressed',raining);
    tell(raining?'Mưa lại rơi':'Mưa đã tạnh')
  };
  if(!document.fullscreenEnabled)$('#full').hidden=true;
  $('#full').onclick=async()=>{
    try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
    catch{tell('Trình duyệt chưa cho phép toàn màn hình')}
  };
  $('#photo').onclick=()=>{
    let px=2560/Math.max(innerWidth,innerHeight);
    resize(innerWidth,innerHeight,px);render(0,true);
    canvas.toBlob(blob=>{
      if(!blob){tell('Chưa lưu được ảnh');return}
      let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Mi-Meo-'+Date.now()+'.png';a.click();
      setTimeout(()=>URL.revokeObjectURL(a.href),5000);tell('Đã chụp một góc hẻm 27')
    },'image/png');
    fit();render(0,true)
  };
  addEventListener('keydown',e=>{
    if(e.metaKey||e.altKey||e.ctrlKey)return;
    let k=e.key.toLowerCase();
    if(k==='escape'){if(document.body.classList.contains('clean'))clean();help(false)}
    if('1234'.includes(k)&&k.length===1)choose(Number(k)-1);
    const key={m:'audio',r:'rain',p:'photo',f:'full',h:'hide','?':'guide'}[k];
    if(key&&!e.repeat)$('#'+key).click();
    if(k==='arrowleft'||k==='arrowright')rotate(k==='arrowright'?-.094:.094,0);
    if(k==='arrowup'||k==='arrowdown')zoom(k==='arrowup'?.874:1.154);
  });
  window.ready=true;
  if(!testing)requestAnimationFrame(tick)
}
init().catch(e=>{console.error(e.stack);$('#load div').textContent='Không thể mở cảnh 3D. Hãy bật WebGL 2 trong Chrome hoặc Edge.'})
