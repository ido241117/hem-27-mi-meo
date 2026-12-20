import {scene,T} from './model.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export function initRenderer(){
  const renderer=new T.WebGLRenderer({canvas:document.querySelector('#art'),antialias:false,powerPreference:'high-performance',preserveDrawingBuffer:true});
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const env=new T.PMREMGenerator(renderer),room=new RoomEnvironment();
  scene.environment=env.fromScene(room,.04).texture;scene.environmentIntensity=.169;env.dispose();room.dispose();
  let camera=new T.PerspectiveCamera(32,1,.24,140);
  const screen=new T.Scene(),ortho=new T.OrthographicCamera(-1,1,1,-1,0,1);
  const colors=new T.WebGLRenderTarget(1200,800,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(1200,800,T.UnsignedIntType),generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,samples:2});
  let shader=new T.ShaderMaterial({
    uniforms:{beauty:{value:colors.texture},zBuffer:{value:colors.depthTexture},focus:{value:12},resolution:{value:new T.Vector2(1200,800)}},
    vertexShader:`varying vec2 p;void main(){p=uv;gl_Position=vec4(position,1.0);}`,
    fragmentShader:`varying vec2 p;
    uniform sampler2D beauty,zBuffer;
    uniform vec2 resolution;
    uniform float focus;
    float depthAt(vec2 uv){
      float z=texture2D(zBuffer,uv).r;
      return .24*140./(140.-z*(140.-.24));
    }
    float hash(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){
      float dist=depthAt(p);
      float coc=smoothstep(1.4,10.,dist-focus)*2.19;
      vec3 base=textureLod(beauty,p,coc).rgb;
      vec2 px=1./resolution;
      float f=hash(gl_FragCoord.xy);
      float ao=0.;
      if(dist<focus+6.){
        for(int i=0;i<12;i++){
          float k=float(i),r=1.4+(.21+k*.099)*resolution.y*.147/dist;
          vec2 d=vec2(cos(2.399*k+f*3.),sin(2.399*k+f*3.))*r*px;
          float left=dist-depthAt(p+d),right=dist-depthAt(p-d);
          float opposite=smoothstep(.01,.20,max(left,right));
          float bent=(left+right)*resolution.y/(r*dist);
          float atten=1.-smoothstep(.19,.53,max(abs(left),abs(right)));
          ao+=smoothstep(.01,1.21,bent)*atten*mix(.45,1.,opposite);
        }
      }
      base*=1.-min(.61,ao*.098);
      vec3 glow=vec3(0.);
      for(int i=0;i<4;i++){
        float level=2.55+float(i)*1.23;
        vec2 off=exp2(level)*px*.47;
        vec3 c=(textureLod(beauty,p+off,level).rgb+textureLod(beauty,p-off,level).rgb+
        textureLod(beauty,p+vec2(-off.x,off.y),level).rgb+textureLod(beauty,p+vec2(off.x,-off.y),level).rgb)*.25;
        glow+=max(c-.19,vec3(.0))*.116;
      }
      base+=glow;
      base*=1.-.33*smoothstep(.19,.72,length(p-.5));
      base*=.93;
      base=(base*(2.06*base+.17))/(base*(2.05*base+.87)+.22);
      gl_FragColor=vec4(clamp(base,0.,1.),1.);
      #include <colorspace_fragment>
      gl_FragColor.rgb+=(f-.5)*.021;
    }`
  });
  screen.add(new T.Mesh(new T.PlaneGeometry(2,2),shader));
  function resize(w,h,dpr=1){
    w=Math.round(w*dpr);h=Math.round(h*dpr);
    renderer.setSize(w,h,false);colors.setSize(w,h);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    shader.uniforms.resolution.value.set(w,h)
  }
  function draw(focus){
    shader.uniforms.focus.value=focus;
    renderer.setRenderTarget(colors);renderer.render(scene,camera);
    renderer.setRenderTarget(null);renderer.render(screen,ortho)
  }
  return {renderer,camera,draw,resize}
}
