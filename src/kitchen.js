import {T,PI,TAU,group,shop as p,animated,target,updates,mat,lit,mesh,box,ball,cyl,disc,hoop,rod,tube,frame,light,label,letters,sign,canvas,glow,ink,wood,honey,dark,teal,blue,trim,metal,steel,cream,red,green,shadow,rand,pick,radial} from './model.js';
const rice=mat(0xffefd6,.28), navy=mat(0x132f62,.27),bun=mat(0xfaa918), shallot=mat(0x60be18),egg=mat(0xff780c,.24),wine=mat(0x671a21);
function steam(p,x,y,z,s){
  const layer=group(p,x,y,z);
  layer.scale.setScalar(s);
  const map=radial(true);
  for(let i=0;i<10;i++){
    let u=rand(-.17,.17),k=rand(.42,.72),phi=rand(0,6.28);
    const o=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false,opacity:.26,color:0xffead3,blending:T.AdditiveBlending}));
    o.renderOrder=4;layer.add(o);
    updates.push(t=>{
      let a=(t*k+i/10)%1;
      o.position.set(u+.137*a*Math.sin(6*a+t+phi),a*.95,.032*Math.sin(t+phi));
      o.scale.set(.27+.491*a,.342+.977*a,1);o.material.opacity=.52*(1-a)
    })
  }
}
function bowl(p,x,y,z,s,full=false){
  let a=group(p,x,y,z);a.scale.setScalar(s);
  let shape=[[.002,.012],[.128,.018],[.136,.059],[.214,.113],[.279,.206],[.286,.242],[.266,.245],[.25,.194],[.17,.092],[0,.062]];
  mesh(a,new T.LatheGeometry(shape.map(q=>new T.Vector2(...q)),36),rice);
  hoop(a,navy,0,.221,0,.287,.014,true);
  hoop(a,navy,0,.195,0,.276,.005,true);
  hoop(a,rice,0,.241,0,.277,.011,true);
  if(!full)return;
  cyl(a,mat(0xa63a0f,.25),0,.205,0,.259,.014);
  for(let i=0;i<10;i++){
    let z0=(i-5)*.033;
    tube(a,bun,Array.from({length:16},(_,j)=>[-.134+.016*j,.223+Math.cos(j*2.25+i)*.013,z0+Math.sin(j+i)*.019]),.012,24)
  }
  for(let i=0;i<18;i++){
    let theta=i*.382,x=Math.sin(theta)*.191,z=Math.cos(theta)*.179;
    hoop(a,shallot,x,.237,z,rand(.014,.028),.006,true,12).rotation.z=rand(-.45,.45);
  }
  for(let s of [-1,1]){
    let h=group(a,.129*s,.257,.067*s);h.rotation.x=.578;h.rotation.z=-.46*s;
    ball(h,rice,0,0,0,.086,.05,.113,16);
    ball(h,egg,0,.039,0,.056,.029,.061,16)
  }
  for(let j=0;j<2;j++)box(a,mat(0x163627),-.174+j*.13,.293,-.134,.132,.218,.011).rotation.z=.41-.392*j;
  shadow(p,x,y+.004,z,.611*s,.517*s,.68);steam(a,0,.241,0,.681);
}
function bottle(p,x,y,z,co,k=1,tag=0){
  let a=group(p,x,y,z);a.scale.setScalar(k);
  cyl(a,co,0,.14,0,.086,.273,.086,16);
  cyl(a,co,0,.315,0,.041,.079,.086,16);
  cyl(a,co,0,.38,0,.042,.119,.042,16);
  cyl(a,tag?trim:ink,0,.454,0,.048,.054,.048,12);
  cyl(a,tag?red:cream,0,.159,0,.087,.112,.087,16);
  disc(a,tag?cream:red,0,.157,.087,.04,.007,12)
}
function backdrop(){
  box(p,dark,0,1.819,-1.062,5.576,2.897,.244,.033);
  for(let j=0;j<5;j++)for(let i=0;i<15;i++){
    box(p,pick([teal,mat(0x417779,.3),mat(0x195f61,.3)]),i*.389-2.693+j%2*.188,1.17+j*.209,-.9,.38,.203,.101,.012)
  }
  for(let y of [1.143,2.152,2.896]){
    box(p,wood,0,y,-.693,5.544,.109,.593,.027);
    box(p,honey,0,y+.01,-.386,5.569,.107,.036,.014)
  }
  for(let i=0;i<14;i++)bottle(p,-.725+i*.234,2.21,-.679,pick([wine,green,teal,ink]),rand(.78,1.25),i%3);
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)bowl(p,-.39+i*.479,1.207+j*.131,-.594,.79);
  for(let i=0;i<4;i++)bottle(p,-2.436+.281*i,1.207,-.613,pick([green,wine,teal]),1.38,i%2);
  box(p,blue,2.167,1.736,-.489,1.033,2.163,.756,.083);
  box(p,cream,2.167,1.773,-.076,.888,1.658,.076,.04);
  box(p,lit(0xffba55,1.4),2.167,1.773,-.031,.794,1.481,.01);
  for(let j=0;j<3;j++){
    box(p,metal,2.167,1.183+.421*j,.115,.813,.056,.31,.016);
    for(let i=0;i<3;i++){
      let x=1.952+i*.212,y=1.331+.421*j;
      cyl(p,[red,green,blue][(i+j)%3],x,y,.091,.08,.255);
      cyl(p,cream,x,y+.016,.091,.081,.062);
      hoop(p,metal,x,y+.123,.091,.072,.011,true,16)
    }
  }
  sign(p,2.166,2.643,-.083,.811,.207,'SÀI GÒN','#fff4af','#a4131a',1.4,'Sign',81);
  let menu=group(p,-1.868,2.246,.116);menu.rotation.y=.161;
  box(menu,dark,0,0,0,1.524,1.201,.125,.051);
  box(menu,trim,0,0,.072,1.428,1.122,.064,.028);
  let list=canvas(640,478,(c,w,h)=>{
    c.fillStyle='#ffe898';c.fillRect(0,0,w,h);
    c.fillStyle='#c13c27';c.fillRect(10,10,620,112);
    letters(c,'THỰC ĐƠN',320,76,84,'#ffedb3','Sign');
    let entries=[['Mì xá xíu','35k'],['Mì hoành thánh','40k'],['Trà đá','5k']];
    entries.forEach(([dish,price],i)=>{
      c.font='800 53px Be';c.textAlign='left';c.fillStyle='#63262b';c.fillText(dish,31,188+i*110);
      c.fillStyle='#bf3225';c.textAlign='right';c.fillText(price,606,188+i*110);
      c.fillRect(33,234+i*110,570,3)
    })
  });
  label(menu,0,0,.106,1.361,1.023,list,1.087);
  for(let s of [-1,1])rod(menu,ink,[.542*s,.497,0],[.542*s,1.052,0],.014);
  light(p,0xff8a38,3.17,.404,2.714,-.078,3.02)
}
export function kitchen(){
  backdrop();
  const dish=target(group(p),'serve');
  bowl(dish,-.391,1.301,1.588,1.115,true);
  bowl(dish,1.515,1.301,1.645,.978,true);
  for(let i=0;i<5;i++)bowl(p,-.981,1.301+i*.097,1.143,.802);
  const pot=group(p,-1.649,1.306,1.36);
  shadow(pot,0,.009,0,1.03,.889);
  cyl(pot,steel,0,.052,0,.414,.098);
  cyl(pot,metal,0,.309,0,.363,.462);
  cyl(pot,mat(0xc04e18,.27),0,.54,0,.327,.018);
  hoop(pot,metal,0,.541,0,.355,.028,true);
  hoop(pot,steel,0,.128,0,.347,.022,true);
  hoop(pot,lit(0x35dcff,2.24),0,.102,0,.37,.014,true);
  for(let s of [-1,1])tube(pot,ink,[[s*.329,.434,-.098],[s*.467,.423,-.089],[s*.467,.423,.089],[s*.329,.433,.098]],.034);
  rod(pot,metal,[.143,.498,0],[-.154,.931,-.087],.021);
  rod(pot,ink,[-.068,.783,-.045],[-.218,.994,-.11],.039);
  steam(pot,0,.579,.226,1.124);
  for(let x of [-2.477,2.41]){
    const cup=group(p,x,1.301,1.495);
    shadow(cup,0,.006,0,.5,.41);
    cyl(cup,navy,0,.166,0,.136,.316,.107);
    hoop(cup,cream,0,.316,0,.132,.014,true);
    disc(cup,red,0,.169,.12,.065);
    for(let i=0;i<15;i++){
      let px=rand(-.089,.089),pz=rand(-.08,.08);
      rod(cup,i%3?honey:ink,[px,.217,pz],[px*1.794,rand(.51,.692),pz*1.504],.013,.018,8)
    }
  }
  const tray=group(p,2.042,1.303,1.715);
  box(tray,wood,0,.049,0,.561,.109,.327,.029);
  bottle(tray,-.118,.1,0,red,.976);bottle(tray,.091,.1,0,wine,1.063,1);
  cyl(p,red,-2.197,1.467,1.66,.097,.329);
  cyl(p,cream,-2.197,1.67,1.66,.039,.089,.098);
  cyl(p,red,-2.197,1.756,1.66,.014,.113,.039);
  let glass=group(p,.911,1.303,1.654);
  cyl(glass,mat(0xf88d1c,.24),0,.143,0,.113,.276,.095);
  cyl(glass,lit(0xffb83c),0,.291,0,.121,.027);
  rod(glass,red,[0,.287,0],[.096,.497,0],.013);
  for(let i=0;i<4;i++)box(glass,cream,rand(-.06,.05),.313,rand(-.045,.056),.061,.041,.045,.009).rotation.y=rand(0,PI)
}
