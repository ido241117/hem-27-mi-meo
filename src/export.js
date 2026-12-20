import {T,shop,mat,box,group,updates,interact} from './model.js';
import {stand} from './stand.js';
import {characters} from './cats.js';
import {kitchen} from './kitchen.js';
import {street} from './street.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
window.buildGLB=async ()=>{
  await Promise.all(['800 18px Sign','400 18px Tall','800 18px Be'].map(f=>document.fonts.load(f,'Mì MEO GÕ HẺM ĐÊM')));
  let actions={sound:()=>{}};
  stand();characters(actions);kitchen();
  let lot=street(actions,true);
  actions.serve(0);for(let fn of updates)fn(1.59,.01,0);
  let model=new T.Scene();
  model.name='Hẻm 27 - Mì Meo';model.add(shop,lot);
  shop.name='Quán mì';lot.name='Bên hiên';
  for(let item of interact)item.o.name={scooter:'Xe máy',turn:'Khách quen',serve:'Bếp mì',pet:'Mèo cam'}[item.action];
  let pavement=group(model,-.154,-.182,.534);pavement.name='Vỉa hè';
  box(pavement,mat(0x122137),0,0,0,11.88,.313,6.968,.128,3);
  box(pavement,mat(0xb56631),0,-.023,0,11.9,.063,6.977,.027);
  for(let x=0;x<14;x++)for(let z=0;z<8;z++){
    let c=[0x35445b,0x2a374e,0x343c56,0x303e52][(11*x+z*3+(x%5)*z)%4];
    box(pavement,mat(c,.34),.836*(x-6.5),.133,.849*(z-3.5),.831,.095,.846,.017)
  }
  let omit=[];
  model.traverse(o=>{
    if(o.isLight||o.isSprite||!o.visible||o.isMesh&&o.material.transparent&&!o.renderOrder)omit.push(o);
    if(o.isMesh){
      let c=o.material.color;
      c.r=Math.min(1,c.r);c.g=Math.min(1,c.g);c.b=Math.min(1,c.b);
      if(o.material.map&&o.material.transparent){o.material.transparent=false;o.material.alphaTest=.39}
    }
    o.userData={}
  });
  omit.forEach(o=>o.removeFromParent());
  function prune(o){
    for(let child of o.children.slice())prune(child);
    if(!o.children.length&&o.isGroup)o.removeFromParent()
  }
  prune(model);model.updateMatrixWorld(true);
  const data=new Uint8Array(await new GLTFExporter().parseAsync(model,{binary:true,onlyVisible:true,trs:true}));
  let str='';for(let i=0;i<data.length;i+=16384)str+=String.fromCharCode(...data.subarray(i,i+16384));
  return btoa(str)
}
