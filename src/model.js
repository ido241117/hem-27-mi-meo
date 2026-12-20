import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export {T};
export const PI=Math.PI, TAU=PI*2, v=(...a)=>new T.Vector3(...a);
let seed=27317;
export function rand(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return a+seed/4294967296*(b-a)}
export const pick=a=>a[Math.floor(rand(0,a.length))];
export const updates=[],interact=[],rainItems=[];
export const scene=new T.Scene();
export function group(p,x=0,y=0,z=0){let o=new T.Group();p.add(o);o.position.set(x,y,z);return o}
export const shop=group(scene,-.55,0,-.1);
export function animated(o){o.userData.moving=true;return o}
export function target(o,action){animated(o);interact.push({o,action});return o}
let mcache=new Map(),gcache=new Map();
function cached(cache,key,make){if(!cache.has(key))cache.set(key,make());return cache.get(key)}
export function mat(c,r=.52,m=.03){if(c.isMaterial)return c;return cached(mcache,[c,r,m].join(),()=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m}))}
export function lit(c,i=1){return cached(mcache,['L',c,i].join(),()=>new T.MeshBasicMaterial({color:new T.Color(c).multiplyScalar(i)}))}
export const ink=mat(0x261d32), wood=mat(0xab4e2c),honey=mat(0xe38a47),dark=mat(0x48263a),teal=mat(0x086268,.35), blue=mat(0x16344a,.36), trim=mat(0xe59646,.36,.32),metal=mat(0x8894a4,.3,.68),steel=mat(0x354154,.43,.62),cream=mat(0xffe0a8), red=mat(0xd0292c,.33),green=mat(0x13ab88,.3);
export function mesh(p,g,c,x=0,y=0,z=0){
  let o=new T.Mesh(g,mat(c));p.add(o);o.position.set(x,y,z);
  o.castShadow=o.receiveShadow=!(o.material.isMeshBasicMaterial||o.material.transparent);
  return o
}
export function box(p,c,x,y,z,w,h,d,r=0,n=1){
  let g=cached(gcache,['b',w,h,d,r,n].join(),()=>r?new RoundedBoxGeometry(w,h,d,n,r):new T.BoxGeometry(w,h,d));return mesh(p,g,c,x,y,z)
}
export function ball(p,c,x,y,z,w,h=w,d=w,n=20){
  let o=mesh(p,cached(gcache,'s'+n,()=>new T.SphereGeometry(1,n,Math.ceil(n*.7))),c,x,y,z);o.scale.set(w,h,d);return o
}
export function cyl(p,c,x,y,z,r,h,b=r,n=24){
  return mesh(p,cached(gcache,['c',r,h,b,n].join(),()=>new T.CylinderGeometry(r,b,h,n)),c,x,y,z)
}
export function disc(p,c,x,y,z,r,d=.02,n=32){let o=cyl(p,c,x,y,z,r,d,r,n);o.rotation.x=PI/2;return o}
export function hoop(p,c,x,y,z,r,t,flat=false,n=36){
  let o=mesh(p,cached(gcache,['h',r,t,n].join(),()=>new T.TorusGeometry(r,t,8,n)),c,x,y,z);if(flat)o.rotation.x=PI/2;return o
}
export function rod(p,c,a,b,r,s=r,n=12){
  let start=v(...a),end=v(...b),len=end.distanceTo(start),o=cyl(p,c,...start.clone().lerp(end,.5).toArray(),s,len,r,n);
  o.quaternion.setFromUnitVectors(v(0,1,0),end.sub(start).normalize());return o
}
export function tube(p,c,pts,r,n=0,closed=false){
  let path=new T.CatmullRomCurve3(pts.map(a=>v(...a)),closed);
  return mesh(p,new T.TubeGeometry(path,n||pts.length*4,r,8,closed),c)
}
export function frame(p,c,x,y,z,w,h,r,t){
  let a=[];for(let [cx,cy,offset] of [[1,1,0],[-1,1,1],[-1,-1,2],[1,-1,3]])for(let j=0;j<=6;j++){
    let phi=PI/2*(offset+j/6);a.push([x+cx*(w/2-r)+r*Math.cos(phi),y+cy*(h/2-r)+r*Math.sin(phi),z])
  }
  return tube(p,c,a,t,96,true)
}
export function light(p,c,power,x,y,z,dist=5,decay=1.7){
  let o=new T.PointLight(c,power,dist,decay);p.add(o);o.position.set(x,y,z);return o
}
export function canvas(w,h,draw){
  let el=document.createElement('canvas');el.width=w;el.height=h;let ctx=el.getContext('2d');draw(ctx,w,h);let tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;return tex
}
export function label(p,x,y,z,w,h,map,str=1){
  let m=str>0?new T.MeshBasicMaterial({map,color:new T.Color().setScalar(str),transparent:true,depthWrite:false}):new T.MeshStandardMaterial({map,transparent:true,depthWrite:false});
  let o=mesh(p,new T.PlaneGeometry(w,h),m,x,y,z);o.renderOrder=1;return o
}
export function letters(ctx,text,x,y,size,color,font='Sign',weight=800){
  ctx.fillStyle=color;ctx.font=weight+' '+size+'px '+font;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,x,y);
}
export function sign(p,x,y,z,w,h,text,color,bg,str=1,font='Be',size=105){
  let map=canvas(Math.round(w/h*172),172,(c,W,H)=>{if(bg){c.fillStyle=bg;c.fillRect(0,0,W,H)}letters(c,text,W/2,H*.54,size,color,font,font==='Tall'?400:800)});
  return label(p,x,y,z,w,h,map,str)
}
let soft,spot;
export function radial(halo=false){
  return canvas(128,128,c=>{
    let gr=c.createRadialGradient(64,64,0,64,64,64);
    for(let [k,a] of (halo?[[0,1],[.16,.5],[.4,.15],[.7,.03],[1,0]]:[[0,1],[.36,.83],[.68,.28],[1,0]]))gr.addColorStop(k,'rgba(255,255,255,'+a+')');
    c.fillStyle=gr;c.fillRect(0,0,128,128)
  })
}
export function shadow(p,x,y,z,w,d,a=.72){
  soft??=radial();
  let m=new T.MeshBasicMaterial({color:0x100b22,transparent:true,opacity:a,map:soft,depthWrite:false});
  let o=mesh(p,new T.PlaneGeometry(w,d),m,x,y,z);o.rotation.x=-PI/2;return o
}
export function glow(p,c,x,y,z,w,h=w,a=.4){
  spot??=radial(true);
  let o=new T.Sprite(new T.SpriteMaterial({map:spot,color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:a}));
  p.add(o);o.position.set(x,y,z);o.scale.set(w,h,1);o.renderOrder=3;return o
}
// Merge rigid pieces by surface finish while preserving independent pivots.
export function batch(root){
  root.updateWorldMatrix(true,true);
  const inv=root.matrixWorld.clone().invert(),bins=new Map(),moving=[];
  function visit(o){
    if(o!==root&&o.userData.moving){moving.push(o);return}
    if(o.isMesh&&!o.material.transparent&&!o.material.map&&!o.material.isShaderMaterial){
      let m=o.material,k=[m.type,m.roughness,m.metalness,o.castShadow,o.receiveShadow].join();
      if(!bins.has(k))bins.set(k,[]);bins.get(k).push(o);
    }
    for(let child of o.children)visit(child)
  }
  visit(root);
  for(let items of bins.values()){
    if(items.length<2)continue;
    let gs=items.map(o=>{
      let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      let matrix=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);g.applyMatrix4(matrix);
      if(matrix.determinant()<0) for(let attr of [g.attributes.position,g.attributes.normal]){
        for(let i=0;i<attr.array.length;i+=9)for(let j=0;j<3;j++){
          let temp=attr.array[i+j];attr.array[i+j]=attr.array[i+j+3];attr.array[i+j+3]=temp
        }
      }
      let colors=new Float32Array(g.attributes.position.count*3);
      for(let i=0;i<colors.length;i+=3)o.material.color.toArray(colors,i);
      g.setAttribute('color',new T.BufferAttribute(colors,3));g.deleteAttribute('uv');
      o.removeFromParent();return g
    });
    let m=items[0].material.clone();m.vertexColors=true;m.color.set(0xffffff);
    let b=mesh(root,mergeGeometries(gs),m);b.castShadow=items[0].castShadow;b.receiveShadow=items[0].receiveShadow;
    gs.forEach(g=>g.dispose())
  }
  for(let o of moving)if(!o.isMesh)batch(o)
}

