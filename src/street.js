import {T,PI,TAU,group,shop,scene,animated,target,updates,mat,lit,mesh,box,ball,cyl,disc,hoop,rod,tube,frame,light,label,letters,sign,canvas,glow,ink,wood,honey,dark,teal,blue,trim,metal,steel,cream,red,green,shadow,rand,pick} from './model.js';
const mint=mat(0x17bca8,.248,.203),jac=mat(0x187174,.3,.243),tire=mat(0x17172b,.682),chrome=mat(0xbbccd3,.227,.677),hide=mat(0x522028,.409),orange=mat(0xf67324,.352);
function scooter(world,actions){
  let p=target(group(world,4.046,0,1.626),'scooter');p.rotation.y=-.728;
  shadow(p,0,.016,0,1.861,3.89,.91);shadow(p,0,.012,0,1.17,3.517,.9);
  for(let z of [-.932,1.011]){
    let wheel=group(p,0,.379,z);wheel.rotation.y=PI/2;
    hoop(wheel,tire,0,0,0,.274,.101,false,56);disc(wheel,steel,0,0,0,.213,.108);
    for(let s of [-1,1]){
      hoop(wheel,tire,0,0,s*.059,.319,.021);
      hoop(wheel,cream,0,0,s*.082,.257,.021);
      hoop(wheel,chrome,0,0,s*.088,.204,.021);
      for(let i=0;i<8;i++){
        let a=i*PI/4;
        rod(wheel,metal,[0,0,s*.052],[Math.cos(a)*.194,Math.sin(a)*.194,s*.059],.026)
      }
      disc(wheel,mint,0,0,s*.081,.14,.065);
      disc(wheel,chrome,0,0,s*.127,.069,.044);
    }
  }
  rod(p,steel,[.116,.405,1.025],[.116,.911,.926],.062);
  box(p,jac,0,.51,-.124,.719,.143,1.65,.062);
  box(p,mint,0,.591,-.124,.808,.114,1.65,.054);
  box(p,tire,0,.654,.1,.636,.023,.827,.012);
  for(let i=-2;i<=2;i++)box(p,steel,.111*i,.674,.176,.029,.019,.563,.006);
  rod(p,steel,[.231,.526,-.232],[.391,.042,-.065],.033);
  cyl(p,ink,.391,.042,-.065,.059,.07);
  let body=group(p,0,.864,-.714);
  box(body,mint,0,0,0,.683,.639,1.316,.253,5);
  for(let s of [-1,1]){
    ball(body,mint,s*.274,-.077,-.124,.231,.285,.709,28);
    let panel=group(body,s*.508,-.098,-.256);panel.rotation.y=s*PI/2;
    for(let j=0;j<4;j++)box(panel,jac,-.224,.032*j-.089,-.057,.163,.012,.021,.006);
    sign(panel,.085,.018,-.006,.391,.179,'Meo','#fffbc0',null,1.37,'Sign',127).rotation.z=.184;
    tube(body,chrome,[[s*.34,-.176,.503],[s*.488,-.26,.235],[s*.499,-.251,-.526],[s*.262,-.16,-.862]],.025)
  }
  box(body,cream,0,.301,.041,.695,.139,1.338,.068,3);
  box(body,hide,0,.367,.041,.707,.176,1.408,.086,4);
  box(body,lit(0xff2b14,1.77),0,.065,-.753,.342,.131,.094,.036);
  box(body,steel,0,-.217,-.743,.335,.306,.047,.015).rotation.x=.173;
  const front=group(p,0,1.007,.679);front.rotation.x=-.235;
  box(front,mint,0,0,0,.889,1.074,.194,.096,5);
  frame(front,chrome,0,0,-.017,.887,1.073,.138,.018);
  box(front,jac,0,.016,.108,.245,.928,.156,.075,4);
  box(front,mint,0,.045,.137,.217,.974,.156,.073,4);
  for(let i=0;i<4;i++)box(front,jac,0,-.126+i*.062,.213,.141,.032,.015,.007);
  disc(front,cream,0,.253,.221,.072);
  disc(front,red,0,.253,.233,.05);
  for(let s of [-1,1]){
    box(front,chrome,s*.341,.121,.103,.089,.273,.038,.019);
    box(front,lit(0xff8e1d,1.639),s*.341,.122,.127,.064,.234,.032,.016)
  }
  ball(p,mint,0,.732,1.031,.232,.169,.438,32);
  box(p,mint,0,1.573,.571,.252,.426,.267,.095);
  box(p,mint,0,1.732,.61,.946,.189,.235,.086,4);
  for(let s of [-1,1]){
    rod(p,tire,[s*.447,1.73,.609],[s*.672,1.712,.545],.048,.051);
    ball(p,chrome,s*.688,1.712,.545,.044);
    rod(p,chrome,[s*.273,1.763,.636],[s*.51,2.033,.61],.017);
    ball(p,chrome,s*.532,2.047,.611,.118,.108,.054);
    ball(p,teal,s*.532,2.047,.643,.101,.089,.041)
  }
  ball(p,mint,0,1.776,.622,.237,.217,.282);
  disc(p,chrome,0,1.778,.812,.212,.126);
  hoop(p,chrome,0,1.776,.876,.189,.031);
  const lamp=animated(ball(p,lit(0xffd386,2.25),0,1.774,.864,.173,.173,.066));
  const flare=glow(p,0xffad51,0,1.774,.969,1.547,1.547,.36);
  let beam=light(p,0xffb056,3.452,0,1.272,1.745,3.471);
  let blink=-10;
  actions.scooter=t=>{blink=t;actions.sound('horn')};
  updates.push(t=>{
    let a=t-blink,b=a>0&&a<.61&&Math.sin(a*22)>0;
    lamp.material=lit(0xffd386,b?8:2.25);beam.intensity=b?9.5:3.452;flare.material.opacity=b?.847:.36
  });
  const helm=group(p,.023,1.42,-.97);helm.rotation.y=.908;
  ball(helm,orange,0,.045,0,.314,.297,.331,32);
  hoop(helm,cream,0,.04,0,.3,.032).rotation.y=PI/2;
  hoop(helm,ink,0,-.054,0,.307,.027,true);
  box(helm,ink,0,-.03,.182,.562,.266,.321,.128,5);
  ball(helm,mat(0x15435a,.167,.28),0,.035,.253,.281,.138,.126);
  for(let s of [-1,1])ball(helm,chrome,s*.293,.019,.021,.045)
}
function planter(p,x,z,s){
  let pot=group(p,x,0,z);pot.scale.setScalar(s);
  shadow(pot,0,.017,0,1.49,1.15,.85);
  let clay=pick([mat(0xc95432),mat(0x16717a),mat(0x91404a)]);
  cyl(pot,clay,0,.276,0,.393,.552,.288);
  cyl(pot,clay,0,.522,0,.426,.136,.423);
  cyl(pot,dark,0,.591,0,.378,.023);
  hoop(pot,honey,0,.431,0,.371,.019,true);
  for(let i=0;i<22;i++){
    let leaf=group(pot,0,.594,0),h=rand(.491,1.277),d=rand(.251,.888);
    leaf.rotation.y=i*2.399;
    let color=pick([mat(0x149858),mat(0x4baf49),mat(0x047064),mat(0x268340)]);
    let verts=[],indices=[];
    for(let k=0;k<=8;k++){
      let t=k/8,w=Math.sin(t*PI)**.72*rand(.116,.158),y=t*h-Math.pow(t,3)*d*.575;
      verts.push(-w,y,d*t*t,y*.017,y+.06*Math.sin(t*PI),d*t*t,w,y,d*t*t);
      if(k>0)for(let u=0;u<2;u++){
        let j=k*3+u;indices.push(j-3,j-2,j,j,j-2,j+1,j,j-2,j-3,j+1,j-2,j)
      }
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(verts,3));
    // Separate the two faces so that each keeps its outward normals.
    geo.setIndex(indices);
    const shape=geo.toNonIndexed();shape.computeVertexNormals();mesh(leaf,shape,color)
  }
}
function chalk(p){
  let b=group(p,-3.638,0,2.501);b.rotation.y=.467;
  shadow(b,0,.022,0,1.89,1.103);
  for(let s of [-1,1]){
    for(let j of [-1,1])rod(b,honey,[s*.535,.021,j*.342],[s*.535,1.465,0],.051,.051,8);
    rod(b,steel,[s*.541,.492,-.23],[s*.541,.492,.23],.024)
  }
  const panel=group(b,0,.883,.161);panel.rotation.x=-.239;
  box(panel,wood,0,0,0,1.187,1.326,.143,.062);
  box(panel,honey,0,0,.03,1.146,1.278,.143,.059);
  box(panel,mat(0x132830),0,0,.097,1.017,1.136,.07,.032);
  let map=canvas(428,474,(c,w,h)=>{
    letters(c,'MÌ ĐÊM',214,94,102,'#fff1ac','Tall',400);
    c.lineWidth=8;c.strokeStyle='#8ceadb';c.lineCap='round';
    c.beginPath();c.arc(209,245,101,0,PI);c.closePath();c.stroke();
    c.fillStyle='#f69767';c.fillRect(148,352,123,9);
    for(let i=0;i<3;i++){
      let x=163+45*i;c.beginPath();c.moveTo(x,222);c.bezierCurveTo(x-33,202,x+31,180,x,159);c.stroke()
    }
    letters(c,'MỞ TỚI SÁNG',214,420,51,'#ffaf71');
  });
  label(panel,0,0,.136,.983,1.1,map,1.147);
  for(let s of [-1,1])for(let h of [-1,1])disc(panel,trim,.526*s,h*.573,.109,.024)
}
function crate(p,x,z,scale=1){
  let stand=group(p,x,0,z);stand.rotation.y=rand(-.38,.38);stand.scale.setScalar(scale);
  shadow(stand,0,.017,0,1.626,1.317);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){
    let bx=-.342+i*.228,bz=-.228+j*.228;
    let col=pick([teal,green,wine]);
    cyl(stand,col,bx,.31,bz,.098,.39,.098,10);cyl(stand,col,bx,.57,bz,.039,.134,.098,10);
    cyl(stand,col,bx,.673,bz,.039,.108,.039,12);cyl(stand,trim,bx,.751,bz,.046,.045,.046,12)
  }
  for(let s of [-1,1]){
    for(let h=0;h<3;h++){
      box(stand,red,0,.102+.171*h,.374*s,1.054,.126,.076,.013);
      box(stand,red,.508*s,.102+.171*h,0,.076,.126,.784,.013)
    }
    for(let j=-2;j<3;j++)box(stand,red,.223*j,.27,s*.369,.073,.453,.067,.01)
  }
}
const wine=mat(0x7b3125);
export function street(actions,mini=false){
  let lot=group(scene);scooter(lot,actions);
  planter(lot,3.613,-.486,1.48);planter(lot,3.02,.958,.751);
  planter(lot,-4.916,.18,1.836);planter(lot,-5.034,1.373,1.092);
  crate(lot,-4.101,1.198);chalk(lot);
  if(mini)return lot;
  let corner=group(lot,6.54,0,-3.826);
  planter(corner,-.49,.43,1.43);crate(corner,.176,1.476,1.064);
  box(corner,steel,0,4.71,0,.25,1.605,.244);
  tube(corner,steel,[[0,5.37,0],[0,5.81,0],[-.121,6.36,0],[-.91,6.519,0],[-1.696,6.519,0]],.071);
  box(corner,blue,-1.644,6.44,0,.884,.239,.517,.111);
  box(corner,lit(0x8ff4ff,3),-1.64,6.341,0,.787,.136,.458,.067);
  glow(corner,0x41beff,-1.638,6.31,.13,4,4,.57);
  for(let i=0;i<3;i++){
    let x=-7.44+i*1.296;
    planter(lot,x,-2.835,1.65)
  }
  for(let s of [-1,1]){
    let fence=group(lot,s*7.725,0,-6.415);
    for(let j=0;j<8;j++){
      box(fence,steel,-5+j*1.75,.676,0,.108,1.35,.116);
      box(fence,j%2?orange:cream,-5+j*1.75,1.163,0,.114,.182,.126)
    }
    for(let j of [.43,1.01])box(fence,steel,.968,j,0,12.33,.084,.065);
    glow(fence,s===1?0x14b6ff:0xff1870,-.63,1.816,-.742,9,6,.21)
  }
  return lot
}
