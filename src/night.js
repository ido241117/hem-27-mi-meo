import {T,PI,TAU,group,scene,shop,animated,updates,rainItems,mat,lit,mesh,box,ball,cyl,disc,hoop,rod,tube,frame,light,label,letters,sign,canvas,glow,ink,wood,honey,dark,teal,blue,trim,metal,steel,cream,red,green,shadow,rand,pick} from './model.js';
import {Reflector} from 'three/addons/objects/Reflector.js';
function skyline(){
  let city=canvas(6144,1536,(c,w,h)=>{
    let g=c.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#100e2e');g.addColorStop(.49,'#393166');g.addColorStop(.63,'#326198');g.addColorStop(1,'#0d1129');
    c.fillStyle=g;c.fillRect(0,0,w,h);
    function aura(x,y,r,color,k){
      let gr=c.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,color);gr.addColorStop(1,color+'00');
      c.save();c.globalAlpha=k;c.globalCompositeOperation='lighter';c.fillStyle=gr;c.fillRect(x-r,y-r,2*r,2*r);c.restore()
    }
    for(let j=0;j<38;j++)aura(rand(0,w),rand(478,926),rand(165,445),pick(['#712867','#003b80','#088981']),.59);
    for(let layer=0;layer<3;layer++)for(let x=-10;x<w;){
      let width=Math.floor(rand(57,133)+layer*45),y=rand(249+layer*142,601+layer*64);
      let base=pick([['#2a2b59','#242552','#1a2950'],['#151836','#181c41','#1c1941'],['#0d142f','#0a1831','#10122c']][layer]);
      c.fillStyle=base;c.fillRect(x,y,width,1536-y);c.fillRect(x+18,y-22,width*.38,27);
      if(rand()<.5){c.fillRect(x+23,y-73,3,61);aura(x+24,y-73,8,'#ff2246',1);c.fillStyle='#ff1741';c.fillRect(x+22,y-75,4,5)}
      let gap=14+layer*6;
      for(let wx=x+10;wx<x+width-10;wx+=gap)for(let wy=y+12;wy<918;wy+=gap*1.48){
        let color=pick(['#00dbfb','#2579fc','#ffa958','#fc6683','#fff0a6','#6257ec']);
        c.globalAlpha=rand()<.24?rand(.2,.93):.04;
        c.fillStyle=color;c.fillRect(wx,wy,gap*rand(.28,.68),gap*rand(.53,.93));c.globalAlpha=1
      }
      if(layer>0&&rand()<.72){
        let color=pick(['#ff246c','#00e9ee','#8547ff','#ffa32e']),high=rand(69,188);
        c.fillStyle=color;c.fillRect(x, y+42,23,high);
        c.fillStyle='#161935';c.fillRect(x+3,y+45,17,high-6);
        for(let k=0;k<high-28;k+=18){c.fillStyle=color;c.fillRect(x+7,y+55+k,9,11);aura(x+11,y+56+k,61,color,.245)}
      }
      x+=width+rand(-4,17)
    }
    for(let i=0;i<44;i++)aura(rand(0,w),rand(629,964),rand(116,315),pick(['#084f97','#89175a','#0b6c84','#521883']),.78);
    for(let i=0;i<668;i++){
      let x=rand(0,w),y=rand(767,882),r=rand(2,11),co=pick(['#ff6870','#ffba51','#23eeff','#609cff','#eed67b']);
      aura(x,y,r*5,co,.55);c.fillStyle=co;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
    }
    c.filter='blur(5px)';c.drawImage(c.canvas,0,0);c.filter='none';
  });
  city.wrapS=T.RepeatWrapping;
  let m=new T.MeshBasicMaterial({map:city,side:T.BackSide,fog:false,color:new T.Color(.222,.269,.432)});
  mesh(scene,new T.CylinderGeometry(44,44,75,128,1,true),m,0,2.632,0);
}
function wires(){
  const pole=group(scene,-5.94,0,-2.81);
  cyl(pole,mat(0x323349),0,3.66,0,.122,7.33,.201);
  for(let y of [1.48,1.72,1.95,2.18])cyl(pole,y===1.48||y===1.95?trim:ink,0,y,0,.198,.23);
  box(pole,steel,0,4.682,0,1.41,.117,.119);box(pole,steel,0,5.947,0,1.54,.117,.119);
  for(let j=0;j<7;j++){
    let x=-5.94+rand(-.624,.624),y=(j<3?4.7:5.92)+rand(0,.279),drop=rand(.658,1.749);
    cyl(scene,steel,x,y,-2.81,.092,.241);
    tube(scene,ink,[[-16,y+1.362,-1],[-9,y-.579,-2],[x,y,-2.81],[-1,y-drop,-4.5],[6.393,4.385+j*.148,-3.8],[11,y+.152,-6]],rand(.012,.032),48);
    tube(scene,ink,[[x,y,-2.81],[-6.924,y-drop*.86,-5.266],[-8,y+.152,-11]],.023);
  }
  box(pole,steel,0,3.569,.148,.587,.908,.343,.06);
  rod(pole,metal,[0,3.842,.24],[0,4.439,.24],.026);
  const edge=group(scene,6.393,0,-3.8);
  box(edge,blue,0,2.743,0,.201,5.589,.18);
  for(let i=0;i<4;i++)tube(edge,ink,[[0,4.385+i*.148,0],[-1.484,3.966+i*.114,.462],[-3.832,3.575,1.777]],.018);
}
const wetShader={
  uniforms:{...Reflector.ReflectorShader.uniforms,uTime:{value:0},uRain:{value:1}},
  vertexShader:`uniform mat4 textureMatrix;
  varying vec4 tc;
  varying vec3 wp;
  void main(){tc=textureMatrix*vec4(position,1.);wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`uniform sampler2D tDiffuse;
  varying vec4 tc;
  varying vec3 wp;
  uniform float uTime,uRain;
  float hash(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
  }
  float noise(vec2 p){
    vec2 ip=floor(p),f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(hash(ip),hash(ip+vec2(1,0)),f.x),mix(hash(ip+vec2(0,1)),hash(ip+1.),f.x),f.y);
  }
  void main(){
    vec2 p=wp.xz;
    vec2 uv=tc.xy/tc.w;
    vec2 paving=p*vec2(.9,1.41);
    paving.x+=step(.5,mod(floor(paving.y),2.))*.5;
    float tile=hash(floor(paving));
    vec2 edge=abs(fract(paving)-.5);
    float seam=smoothstep(.483,.5,max(edge.x,edge.y));
    float basin=smoothstep(.25,.73,noise(p*1.69)*.73+.27*noise(p*5.31));
    float grains=noise(p*146.);
    float grit=.44*noise(p*vec2(19.,61.))+.3*noise(p*vec2(4.,21.))+.26*grains-.5;
    float ripple=noise(p*vec2(5.,23.)+vec2(0,uTime*.41));
    vec2 offset=vec2(grit*.013,grit*.064+(ripple-.5)*.014*uRain);
    uv+=offset*(.22+basin*.95);
    vec3 spec=vec3(0.);
    for(int i=-3;i<=3;i++){
      spec+=texture2D(tDiffuse,uv+vec2(float(i)*.0025,float(i)*.0019)*(.35+basin)).rgb/7.;
    }
    vec3 col=vec3(.016,.022,.057)*(.49+tile*.51+grains*.42);
    col+=spec*(.67-.34*basin)*(.43+grains*.7);
    col+=vec3(.16,.017,.031)*exp(-abs(p.x+2.)*.58-.22*abs(p.y-1.));
    col+=vec3(.008,.126,.178)*exp(-abs(p.x-4.)*.72-.24*abs(p.y));
    col*=1.-seam*.59;
    gl_FragColor=vec4(col,1.);
  }`
};
export function night(){
  skyline();wires();
  const ground=new Reflector(new T.PlaneGeometry(74,74),{shader:wetShader,textureWidth:768,textureHeight:480,multisample:0});
  ground.rotation.x=-PI/2;scene.add(ground);
  shadow(shop,0,.006,.181,9.74,6.46,.88);
  shadow(shop,0,.007,.462,8.88,4.541,.9);
  updates.push((t,dt,rain)=>{ground.material.uniforms.uTime.value=t;ground.material.uniforms.uRain.value=rain});
  scene.add(new T.HemisphereLight(0x98a4ff,0xd48791,1.045));
  let key=new T.DirectionalLight(0xffc494,1.297);key.position.set(-3.7,8.5,5.173);
  key.castShadow=true;key.shadow.mapSize.set(1536,1536);
  Object.assign(key.shadow.camera,{left:-6,right:6,bottom:-6,top:6,near:.1,far:28});key.shadow.normalBias=.019;key.shadow.bias=-.00032;
  scene.add(key);
  let rim=new T.DirectionalLight(0x4afaff,3.256);rim.position.set(5,4,-4);scene.add(rim);
  light(scene,0x11ddff,24.8,4.823,3.892,.283,5.847);
  light(scene,0xf73c91,18.2,-4.825,3.53,-.883,6.5);
  return ground
}
export function weather(){
  const count=2150,parts=new Float32Array(count*6),speeds=[];
  let g=new T.BufferGeometry();
  for(let i=0;i<count;i++){
    parts[i*6]=rand(-13,13);parts[i*6+1]=rand(0,12);parts[i*6+2]=rand(-9,10);
    speeds.push(rand(6,11));
  }
  let buffer=new T.BufferAttribute(parts,3);g.setAttribute('position',buffer);
  let lines=new T.LineSegments(g,new T.LineBasicMaterial({color:0xbedaff,opacity:.165,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
  lines.frustumCulled=false;scene.add(lines);
  let geo=new T.RingGeometry(.936,1,22),ripples=new T.InstancedMesh(geo,new T.MeshBasicMaterial({color:0x8ecbff,transparent:true,opacity:.249,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide}),178);
  ripples.frustumCulled=false;scene.add(ripples);
  let tmp=new T.Object3D();tmp.rotation.x=-PI/2;
  let rings=Array.from({length:ripples.count},()=>[rand(-8,8),rand(-2,8),rand(.87,2.2),rand()]);
  updates.push((t,dt,rain)=>{
    lines.visible=ripples.visible=rain>.02;if(!lines.visible)return;
    lines.material.opacity=.105*rain;ripples.material.opacity=.231*rain;
    for(let i=0;i<count;i++){
      let j=i*6;parts[j+1]-=speeds[i]*dt;parts[j]-=dt*.546;
      if(parts[j+1]<0){parts[j+1]+=12;parts[j]=rand(-13,13)}
      let x=parts[j],y=parts[j+1],z=parts[j+2];
      let roof=(x>-3.895&&x<2.793&&z<2.38&&z>-2.596&&y<3.62);
      parts[j+3]=x+(roof?0:.015);parts[j+4]=y+(roof?0:speeds[i]*.024);parts[j+5]=z
    }
    buffer.needsUpdate=true;
    for(let i=0;i<rings.length;i++){
      let [x,z,s,k]=rings[i],a=(t*s+k)%1;
      if(a<.05){rings[i][0]=rand(-8,8);rings[i][1]=rand(-2,8)}
      tmp.position.set(x,.018,z);
      tmp.scale.setScalar((a>.72||(x>-3.89&&x<2.79&&z<2.38))?0:.023+.174*a);
      tmp.updateMatrix();ripples.setMatrixAt(i,tmp.matrix)
    }
    ripples.instanceMatrix.needsUpdate=true;
  })
}
