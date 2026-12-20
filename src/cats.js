import {T,PI,TAU,group,shop,animated,target,updates,mat,lit,mesh,box,ball,cyl,disc,hoop,rod,tube,ink,red,cream,blue,metal,shadow,rand} from './model.js';
const white=mat(0xffebcd),orange=mat(0xff9839),tabby=mat(0xbb4b1d),blush=mat(0xff8876),eye=mat(0x201327,.26),cherry=mat(0xce1c30),coal=mat(0x303047);
const earShape=new T.Shape();
earShape.moveTo(-.33,-.19);earShape.quadraticCurveTo(-.415,-.095,-.29,.56);
earShape.quadraticCurveTo(-.26,.75,-.1,.62);earShape.lineTo(.35,.16);earShape.quadraticCurveTo(.44,.05,.34,-.16);earShape.lineTo(-.33,-.19);
const earGeo=new T.ExtrudeGeometry(earShape,{depth:.10,bevelSegments:4,bevelThickness:.10,bevelSize:.065,curveSegments:10});
function kitty(root,x,y,z,size,type,doClick){
  let head=target(group(root,x,y,z),doClick),big=type===0,cook=type===1,black=type===2;
  head.scale.setScalar(size);
  let fur=[orange,white,coal][type],chin=black?mat(0xc3afad):white;
  ball(head,fur,0,0,0,1,.797,.735,40);
  for(let s of [-1,1]){
    let a=group(head,s*.605,.44,-.058);a.rotation.z=-s*.10;
    a.scale.x=-s;
    let base=cook?(s<0?orange:coal):fur;
    mesh(a,earGeo,base,0,0,0);
    let inner=mesh(a,earGeo,blush,-.055,.08,.119);inner.scale.set(.6,.72,.56);
    if(big)for(let i=0;i<2;i++)ball(head,tabby,s*.873,.10-.157*i,.222,.087,.052,.176).rotation.z=s*.19;
    if(!black)ball(head,blush,s*.636,-.199,.544,.136,.069,.032).rotation.y=s*.6;
    for(let j=0;j<2;j++){
      tube(head,black?mat(0xb7aba6):ink,[[s*.745,-.17-.098*j,.442],[s*.98,-.155-.142*j,.424],[s*(1.16-.045*j),-.102-.23*j,.4]],.014);
    }
  }
  if(big)for(let i=-1;i<=1;i++){
    let band=ball(head,tabby,.198*i,.629,.43,.07,.235-.056*Math.abs(i),.056);
    band.rotation.x=-.765;band.rotation.z=-.24*i
  }
  if(cook){
    let band=hoop(head,red,0,.463,0,.786,.105,true,56);band.scale.set(1.04,.76,1.04);
    for(let i=0;i<2;i++)ball(head,cherry,-.975,.51+i*.19,-.05,.345,.106,.091).rotation.z=-.16-i*.37;
    ball(head,red,-.847,.55,.0,.151);
    disc(head,white,0,.473,.661,.182,.052);disc(head,cherry,0,.475,.694,.097,.025);
  }
  const wide=animated(group(head)),closed=animated(group(head));
  for(let s of [-1,1]){
    const px=.388*s;
    ball(wide,eye,px,.015,.682,.092,.13,.064);
    ball(wide,lit(0xfff8ce,1.8),px-.018,.064,.746,.027);
    let arc=big?-.064:.084;
    tube(closed,eye,[[px-.132,.043,.68+px*.125],[px,.043+arc,.701],[px+.132,.043,.68-px*.125]],.039);
    for(let t of [-1,1])ball(closed,eye,px+t*.132,.043,.68-px*.125*t,.039);
    ball(head,chin,s*.144,-.196,.693,.225,.174,.071);
    tube(head,ink,[[0,-.15,.777],[s*.052,-.221,.785],[s*.127,-.226,.784],[s*.175,-.188,.776]],.017);
  }
  ball(head,black?blush:ink,0,-.123,.771,.073,.045,.036);
  let tongue=animated(group(head));ball(tongue,blush,0,-.26,.756,.083,.105,.027);
  return {head,face:(open,mouth)=>{wide.visible=open;closed.visible=!open;tongue.visible=mouth}}
}
export function characters(actions){
  let catTime=-100,foodTime=-100,turnTime=-100;
  actions.pet=t=>{catTime=t;actions.sound('cat')};
  actions.serve=t=>{foodTime=t;turnTime=t+.2;actions.sound('bell')};
  actions.turn=t=>{turnTime=t;actions.sound('cat')};
  const king=group(shop,0,0,0);
  let {head,face}=kitty(king,-.42,5.238,1.679,.895,0,'pet');
  ball(king,orange,.48,4.968,.817,1.32,.604,.749,36);
  for(let s of [-1,1]){
    let paw=target(group(king,-.528+s*.92,4.744,1.932),'pet');
    ball(paw,orange,0,.09,-.129,.268,.226,.292);
    ball(paw,white,0,-.035,.11,.249,.21,.22);
    for(let j of [-1,1])ball(paw,mat(0xd99367),j*.071,-.129,.297,.012,.062,.022);
  }
  const tail=target(group(king,1.22,4.93,.978),'pet');
  let path=new T.CatmullRomCurve3([[0,0,0],[.43,.06,.01],[.75,.33,.04],[.812,.689,.04],[.675,.821,.04],[.528,.779,.04]].map(a=>new T.Vector3(...a)));
  for(let j=0;j<7;j++){
    let pts=Array.from({length:7},(_,i)=>path.getPointAt((j+i/6)/7).toArray());
    tube(tail,j===6?white:j%2?tabby:orange,pts,.146,12)
  }
  ball(tail,white,...path.getPoint(1).toArray(),.146);
  const chef=group(shop,-.038,1.30,.882);
  let k=kitty(chef,0,.831,0,.563,1,'serve');
  ball(chef,white,0,.174,0,.404,.47,.293);ball(chef,blue,0,.139,.08,.36,.366,.27);
  hoop(chef,cherry,0,.409,0,.277,.072,true);ball(chef,cherry,-.082,.39,.313,.07);
  let arm=target(group(chef,-.309,.26,.053),'serve');
  rod(arm,white,[0,0,0],[-.18,.03,.46],.109,.12);
  ball(arm,white,-.18,.03,.46,.127);
  for(let s of [-1,1])rod(arm,ink,[-.375,.151+s*.047,.36],[-.032,-.025+s*.012,.663],.018,.011);
  let threads=animated(group(chef,-.352,0,.717));
  for(let i=0;i<7;i++)tube(threads,mat(0xffc84d),Array.from({length:10},(_,j)=>[Math.sin(j*2.1+i)*.014+(i-3)*.012,j/9,Math.cos(j+i)*.014]),.009);
  rod(chef,white,[.295,.233,.017],[.497,.082,.4],.109,.12);
  ball(chef,white,.497,.082,.4,.136);
  let guest=group(shop,1.691,1.028,2.354);
  guest.rotation.y=PI+.25;
  const slick=mat(0xffac17,.31);
  ball(guest,slick,0,.248,0,.306,.33,.246);
  cyl(guest,slick,0,.163,0,.254,.25,.343);
  hoop(guest,slick,0,.421,-.048,.272,.093,true);
  for(let s of [-1,1]){
    ball(guest,slick,s*.278,.259,.144,.113,.18,.105).rotation.x=.55;
    ball(guest,coal,s*.19,.023,.177,.122,.088,.164);
  }
  let visitor=kitty(guest,0,.745,0,.437,2,'turn');
  let gt=target(group(guest,-.04,.088,-.191),'turn');
  tube(gt,coal,[[0,0,0],[-.241,.046,-.141],[-.42,-.079,-.265],[-.439,-.359,-.336],[-.303,-.447,-.39]],.059);
  ball(gt,white,-.303,-.447,-.39,.061);
  updates.push((t,dt)=>{
    let wake=t-catTime,e= Math.max(0,Math.min(1,wake*5,(4-wake)*3));
    head.position.y=5.238+Math.sin(t*1.54)*.028+.14*e;
    head.rotation.x=.13+Math.sin(t*1.54)*.023-e*.07;head.rotation.y=.177+e*Math.sin(3*t)*.16;
    head.rotation.z=-.066+.15*e;face(e>.1&&Math.sin(wake*4.7)<.987,e>.15&&wake<1.3);
    tail.rotation.z=.04+.17*Math.sin(t*1.43)+.21*Math.sin(t*6.1)*e;
    let a=t-foodTime,h=Math.max(0,Math.min(1,a*1.9,(3-a)*1.44));
    k.head.rotation.set(.15-h*.12+.034*Math.sin(t*2.3),.16+.166*Math.sin(t*1.1),.057*Math.cos(t*1.7)-.124*h);
    k.head.position.y=.825+.019*Math.sin(t*2.3);k.face(h<.24&&t%4.66>.158,h>.2);
    let lift=.101+.065*Math.sin(t*2.94)+h*.372;
    arm.position.y=.26+lift;arm.position.x=-.309-h*.061;threads.position.set(-.352-h*.061,.15,.717);
    threads.scale.y=.08+lift;
    let turn=Math.max(0,Math.min(1,(t-turnTime)*1.74,(3.75-t+turnTime)*1.35));
    visitor.head.rotation.set(-.106+.04*Math.sin(t*2.5),-.16-.172*Math.sin(t*1.61)-turn*1.994,.109*turn);
    guest.rotation.y=PI+.25-turn*1.277;visitor.face(t%3.129>.2,turn>.8);gt.rotation.x=.32*Math.sin(t*2.7)
  })
}
