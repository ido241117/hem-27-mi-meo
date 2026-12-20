import {T,PI,TAU,group,shop as p,animated,target,updates,mat,lit,mesh,box,ball,cyl,disc,hoop,rod,tube,frame,light,label,letters,sign,canvas,glow,ink,wood,honey,dark,teal,blue,trim,metal,steel,cream,red,green,shadow,rand,pick} from './model.js';
const hot=lit(0xff3a36,3.4),lemon=lit(0xffbc4f,3),frost=lit(0x18fdfd,2.2),tile=mat(0x15535a,.35),rim=mat(0x143145,.4),pale=mat(0xffc883),wine=mat(0x851f29),porcelain=mat(0xfff2dd,.29);
function branding(){
  const top=group(p,0,4.113,1.605);
  box(top,rim,0,0,0,4.84,1.282,.363,.178,4);
  box(top,trim,0,0,.056,4.771,1.205,.346,.153,4);
  box(top,mat(0x60182b),0,0,.136,4.664,1.123,.302,.146,4);
  frame(top,lit(0xff6751,2.95),0,0,.296,4.54,1.006,.155,.027);
  let logo=canvas(1536,400,(c,w,h)=>{
    c.fillStyle='#ffeec2';c.shadowColor='#ff3006';c.shadowBlur=56;
    c.save();c.translate(769,250);c.scale(1.169,.943);c.transform(1,0,-.07,1,0,0);c.lineJoin='round';
    c.font='800 375px Sign';c.textAlign='center';c.textBaseline='middle';
    c.strokeStyle='#ef4519';c.lineWidth=21;c.strokeText('MÌ MEO',0,0);c.strokeStyle='#ffab48';c.lineWidth=10;c.strokeText('MÌ MEO',0,0);
    c.shadowBlur=0;c.fillText('MÌ MEO',0,0);c.restore()
  });
  label(top,-.443,-.014,.303,3.44,.934,logo,1.94);
  const bowl=group(top,1.682,-.04,.314);
  tube(bowl,lemon,[[-.368,.033,0],[-.236,-.191,0],[0,-.265,0],[.236,-.191,0],[.368,.033,0],[-.368,.033,0]].slice(0,-1),.027);
  rod(bowl,lemon,[-.38,.036,0],[.38,.036,0],.026);
  rod(bowl,lemon,[-.169,-.308,0],[.168,-.308,0],.027);
  for(let j=-1;j<2;j++)tube(bowl,frost,[[.159*j,.115,0],[.159*j-.035,.219,0],[.159*j+.02,.355,0]],.022);
  glow(top,0xff2914,0,0,.36,6.73,2.363,.12);
  for(let s of [-1,1]){
    box(p,steel,s*1.79,3.846,.682,.132,1.035,.106);
    rod(p,steel,[s*1.79,4.174,1.242],[s*1.79,3.694,-.31],.046);
    if(s<0){for(let y of [3.34,4.134])rod(p,steel,[-2.816,y,1.38],[-4.08,y,2.018],.048);box(p,steel,-2.816,3.705,1.382,.12,.96,.148)}
  }
  let blade=group(p,-4.09,3.516,2.057);blade.rotation.y=.245;
  box(blade,blue,0,0,0,.955,2.413,.287,.133,3);
  frame(blade,frost,0,0,.168,.809,2.28,.158,.022);
  sign(blade,0,.481,.159,.739,.724,'MÌ','#fff6c8',null,2.4,'Tall',115);
  sign(blade,0,-.18,.159,.739,.743,'GÕ','#fff6c8',null,2.4,'Tall',115);
  paw(blade,0,-.789,.172,.96,hot);
  for(let s of [-1,1])for(let i=0;i<9;i++)ball(blade,lit(0xffd19a,3),s*.46,.93-i*.23,.095,.028, .028,.028,8);
  glow(blade,0x00eeff,0,0,.205,2.263,3.351,.176);
  light(p,0x10e9ff,4.51,-3.558,3.592,1.346,3.2);
  light(p,0xff6e39,1.65,-.652,4.332,2.99,3.1);
}
function paw(p,x,y,z,s,c){
  const a=group(p,x,y,z);a.scale.setScalar(s);ball(a,c,0,-.041,0,.109,.078,.021);
  for(let j=-1;j<2;j++)ball(a,c,.112*j,.088-Math.abs(j)*.044,0,.043,.058,.021).rotation.z=-j*.319
}
function lantern(x,z,offset){
  let a=animated(group(p,x,3.174,z));
  const map=canvas(16,256,(c,w,h)=>{
    let g=c.createLinearGradient(0,0,0,h);for(let [k,v] of [[0,'#a40d22'],[.18,'#ff2c19'],[.5,'#ff8140'],[.79,'#fd3118'],[1,'#710a25']])g.addColorStop(k,v);
    c.fillStyle=g;c.fillRect(0,0,w,h)
  });
  let lanternMat=new T.MeshBasicMaterial({map,color:new T.Color(2.35,1.8,1.9)});
  cyl(a,ink,0,-.139,0,.012,.278);
  ball(a,lanternMat,0,-.642,0,.293,.431,.293,32);
  for(let i=-5;i<=5;i++)hoop(a,lit(0xab271d,1.13),0,-.642+.07*i,0,.293*Math.sqrt(1-(.07*i/.434)**2),.006,true);
  for(let s of [-1,1]){cyl(a,ink,0,-.642+s*.413,0,.156,.104);hoop(a,trim,0,-.642+s*.396,0,.159,.016,true)}
  cyl(a,red,0,-1.222,0,.029,.236,.065);ball(a,trim,0,-1.139,0,.056);
  let tag=group(a,0,-.638,0);tag.rotation.y=.23;paw(tag,0,0,.301,1.09,ink);
  glow(a,0xff3610,0,-.644,.239,1.8,1.85,.48);
  light(p,0xff4a16,2.489,x,2.43,z-.23,2.75);
  updates.push(t=>{a.rotation.z=.057*Math.sin(1.82*t+offset)+.028;a.rotation.x=Math.sin(2.2*t+offset)*.022})
}
function roof(){
  box(p,blue,0,3.452,-.317,6.343,.284,4.023,.11);
  box(p,teal,0,3.61,-.297,6.502,.147,4.238,.063);
  for(let i=-18;i<=18;i++)box(p,teal,.17*i,3.698,-.298,.069,.077,4.169,.032);
  box(p,trim,0,3.49,-.335,6.453,.049,4.144,.022);
  let awning=group(p,0,3.354,1.783);awning.rotation.x=.29;
  box(awning,dark,0,-.062,0,6.432,.14,1.415,.064);
  for(let i=0;i<29;i++){
    let x=(i-14)*.222;
    let col=i%4<2?teal:tile;
    box(awning,col,x,.009,0,.224,.176,1.416,.076,2);
    box(awning,col,x,-.102,.635,.225,.295,.195,.093,2);
    box(awning,trim,x,-.184,.698,.195,.066,.084,.032);
  }
  box(awning,wood,0,-.172,-.143,6.231,.114,.77,.04);
  rod(p,lemon,[-2.925,2.981,2.31],[2.925,2.981,2.31],.023);
  for(let s of [-1,1]){
    rod(p,teal,[3.206*s,3.52,1.22],[3.206*s,3.116,2.422],.083);
    rod(p,trim,[2.86*s,2.492,1.28],[2.86*s,3.063,2.297],.049);
    box(p,teal,3.161*s,3.306,-.373,.175,.146,3.91,.069);
    rod(p,frost,[3.16*s,3.274,-2.263],[3.16*s,3.274,1.409],.025)
  }
  lantern(-2.78,2.211,0);lantern(2.801,2.211,1.899);
  let path=[];
  for(let i=0;i<17;i++){
    let u=i/16,x=4.912*(u-.5),y=2.999-.215*Math.abs(Math.sin(u*PI*2));
    path.push([x,y,2.28]);
    cyl(p,ink,x,y-.043,2.28,.022,.069);
    ball(p,i%4?lemon:lit(0xff5f29,2.5),x,y-.091,2.282,.045,.064,.045,12);
    glow(p,0xff8424,x,y-.093,2.31,.39,.39,.39)
  }
  tube(p,ink,path,.014)
}
function frameShop(){
  box(p,rim,0,.146,-.32,6.142,.292,3.972,.103);
  box(p,dark,0,1.739,-2.076,5.964,3.354,.195,.036);
  for(let i=0;i<21;i++)box(p,i%2?wood:dark,(i-10)*.282,1.679,-1.954,.265,3.271,.09,.018);
  for(let s of [-1,1]){
    box(p,rim,s*2.889,1.769,-.372,.214,3.253,3.47,.041);
    for(let i=0;i<13;i++)box(p,[tile,teal,tile][i%3],s*2.993,1.682,-1.916+i*.25,.106,3.193,.245,.023);
    for(let z of [-1.917,1.297]){
      box(p,wood,2.849*s,1.742,z,.26,3.418,.253,.047);
      box(p,trim,2.849*s,1.094,z,.269,.139,.257,.024);
      box(p,dark,2.849*s,.328,z,.296,.438,.31,.054)
    }
    for(let j of [1,2.99])box(p,honey,2.977*s,j,-.313,.139,.131,3.526,.038);
    for(let j=0;j<4;j++)box(p,wood,s*2.78,1.706,-1.566+j*.718,.113,2.831,.121,.015)
  }
  box(p,wood,0,3.144,1.302,5.68,.404,.224,.042);
  box(p,trim,0,2.968,1.296,5.65,.062,.232,.014);
  box(p,blue,0,.614,1.191,5.672,1.124,1.003,.059);
  for(let i=-12;i<=12;i++){
    box(p,[teal,tile,tile,teal,blue][(i+12)%5],i*.214,.649,1.709,.197,1.014,.068,.023)
  }
  for(let y of [.155,1.068])box(p,dark,0,y,1.752,5.592,.13,.132,.023);
  box(p,wood,0,1.156,1.308,6.184,.157,1.282,.056);
  box(p,honey,0,1.244,1.308,6.246,.112,1.32,.05);
  box(p,lemon,0,1.091,1.868,5.869,.029,.033);
  rod(p,trim,[-2.676,.339,1.974],[2.676,.339,1.974],.043);
  for(let i=-2;i<=2;i++)rod(p,steel,[i*1.32,.339,1.974],[i*1.32,.339,1.676],.031);
  light(p,0xff6529,1.024,-1.497,.798,2.004,2.147);light(p,0xff7029,1.08,1.496,.819,2.099,2.385);
  light(p,0xffbe68,4.55,-1.104,2.724,1.864,4.65);
  light(p,0xffdf9b,2.562,1.261,2.579,1.977,4.27);
}
function wallArt(){
  const wall=group(p,3.058,0,-.282);wall.rotation.y=PI/2;
  box(wall,blue,-1.258,2.656,.028,.736,.449,.083,.04);
  sign(wall,-1.258,2.699,.076,.688,.289,'27/B','#f6fdff','#133d8d',1.15,'Be',123);
  sign(wall,-1.258,2.513,.076,.631,.1,'HẺM MÌ ĐÊM','#fff','#133d8d',1.1,'Be',82);
  const map=canvas(288,390,(c,w,h)=>{
    c.fillStyle='#ffcb83';c.fillRect(0,0,w,h);c.fillStyle='#c82e26';c.fillRect(10,10,w-20,h-20);
    letters(c,'MÌ GÕ',144,78,86,'#ffdb8f','Tall',400);letters(c,'SÀI GÒN',144,332,48,'#ffe9aa');
    c.fillStyle='#fcb63f';c.beginPath();c.arc(144,205,83,0,TAU);c.fill();
    c.fillStyle='#fff4d0';c.beginPath();c.arc(144,222,63,0,PI);c.fill();
    c.strokeStyle='#681d26';c.lineWidth=7;
    for(let j=0;j<2;j++){c.beginPath();c.moveTo(118,236+j*13);c.lineTo(246,149+j*29);c.stroke()}
  });
  label(wall,-1.245,1.85,.037,.694,.969,map,.947).rotation.z=-.084;
  const ac=group(wall,.252,2.21,.126);
  box(ac,steel,0,0,0,1.677,1.108,.328,.092);
  box(ac,mat(0x9fb3b5),0,0,.132,1.599,1.027,.254,.061);
  disc(ac,rim,-.221,0,.267,.438);
  let fan=animated(group(ac,-.22,0,.284));
  for(let i=0;i<5;i++){let a=group(fan);a.rotation.z=TAU/5*i;ball(a,metal,.191,0,0,.207,.107,.029,12).rotation.z=.324}
  updates.push(t=>fan.rotation.z=t*3.5);
  for(let i=0;i<6;i++)hoop(ac,steel,-.222,0,.342,.097+i*.063,.011);
  for(let i=0;i<4;i++)box(ac,steel,-.222,0,.343,.856,.021,.025).rotation.z=i*PI/4;
  disc(ac,cream,-.222,0,.364,.091);
  for(let i=0;i<8;i++)box(ac,rim,.464,-.343+.067*i,.264,.394,.031,.016);
  sign(ac,.464,.298,.267,.412,.148,'MEOW','#fff','#a62b23',1,'Be',79);
  tube(wall,steel,[[1.129,3.3,.046],[1.129,1.804,.048],[1.147,1.417,.048],[1.38,1.143,.05],[1.38,.018,.05]],.063);
  tube(wall,ink,[[.364,1.807,.148],[.457,1.309,.074],[.959,1.246,.093],[1.13,1.804,.046]],.025)
}
export function stool(x,z){
  let o=group(p,x,0,z);
  shadow(o,0,.012,0,1.074,.791,.85);
  for(let i=0;i<4;i++){
    let a=group(o);a.rotation.y=TAU*i/4+.345;
    rod(a,red,[.313,.058,0],[.206,.841,0],.039,.047);
    cyl(a,ink,.312,.046,0,.051,.067)
  }
  hoop(o,red,0,.317,0,.287,.031,true);
  cyl(o,red,0,.843,0,.35,.117);
  hoop(o,wine,0,.801,0,.345,.026,true);
  ball(o,red,0,.911,0,.355,.098,.355,24);
  hoop(o,mat(0xfc6740),0,.925,0,.331,.012,true)
}
export function stand(){
  frameShop();branding();roof();wallArt();[-2.043,-.596,1.691].forEach((x,i)=>stool(x,i===1?2.612:2.354))
}
