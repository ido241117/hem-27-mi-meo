// Music, foley and weather are synthesized locally. The film and browser share this score.
const hz=n=>440*2**((n-69)/12);
function mix(ctx){
  let main=ctx.createDynamicsCompressor();
  main.threshold.value=-16;main.knee.value=12;main.ratio.value=5;
  main.connect(ctx.destination);
  let weather=ctx.createGain(),music=ctx.createGain();
  weather.connect(main);music.connect(main);music.gain.value=.86;
  const noise=ctx.createBuffer(2,ctx.sampleRate*4,ctx.sampleRate);
  for(let c=0;c<2;c++){
    let d=noise.getChannelData(c);
    for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1
  }
  function air(t,d,freq,gain,Q,out=weather,attack=.01){
    let source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),level=ctx.createGain();
    source.buffer=noise;source.loop=true;filter.type='bandpass';filter.frequency.value=freq;filter.Q.value=Q;
    level.gain.setValueAtTime(.0001,t);level.gain.linearRampToValueAtTime(gain,t+attack);
    if(d)level.gain.exponentialRampToValueAtTime(.0001,t+d);
    source.connect(filter).connect(level).connect(out);source.start(t,Math.random()*3);if(d)source.stop(t+d+.02)
  }
  air(ctx.currentTime,0,880,.074,.51,weather,.48);air(ctx.currentTime,0,5493,.045,1.1,weather,.48);
  let wet=ctx.createDelay();wet.delayTime.value=.335;let echo=ctx.createGain();echo.gain.value=.157;
  music.connect(wet).connect(echo).connect(main);
  function note(t,d,f,g=.08,type='sine',end=0,attack=.014,out=music){
    let osc=ctx.createOscillator(),level=ctx.createGain();
    osc.type=type;osc.frequency.setValueAtTime(f,t);if(end)osc.frequency.exponentialRampToValueAtTime(end,t+d);
    level.gain.setValueAtTime(.00001,t);level.gain.linearRampToValueAtTime(g,t+attack);
    level.gain.exponentialRampToValueAtTime(.00002,t+d);
    osc.connect(level).connect(out);osc.start(t);osc.stop(t+d+.01)
  }
  function effect(name,t=ctx.currentTime+.01){
    if(name==='bell'){
      for(let i=0;i<3;i++)note(t,1.53-i*.34,[1318.5,2671,3921][i],.093/(i+1),'sine',0,.003)
    }else if(name==='cat'){
      for(let j=1;j<=3;j++){
        let osc=ctx.createOscillator(),volume=ctx.createGain();osc.type='sine';
        osc.frequency.setValueAtTime(505*j,t);osc.frequency.linearRampToValueAtTime(813*j,t+.117);
        osc.frequency.linearRampToValueAtTime(744*j,t+.235);osc.frequency.exponentialRampToValueAtTime(394*j,t+.572);
        volume.gain.setValueAtTime(0,t);volume.gain.linearRampToValueAtTime(.063/j,t+.085);
        volume.gain.linearRampToValueAtTime(.039/j,t+.263);volume.gain.exponentialRampToValueAtTime(.00001,t+.548);
        osc.connect(volume).connect(music);osc.start(t);osc.stop(t+.572)
      }
    }else if(name==='horn'){
      for(let a of [0,.296])for(let f of [414,521])note(t+a,.236,f,.064,'triangle',f*.94,.022)
    }
  }
  const chords=[[38,53,57,60,64],[43,53,57,59,64],[36,52,55,59,62],[33,52,55,59,60],
                [38,53,57,60,65],[43,53,56,59,62],[36,52,55,59,62],[33,49,55,58,64]];
  const melody=[[72,76,79],[76,74,71],[67,71,74],[72,71,69],[69,72,76],[77,74,71],[76,74,67],[64,67,69]];
  function bar(i,t){
    let ch=chords[i%8];
    for(let j=1;j<=4;j++){
      let f=hz(ch[j]);note(t+.024*j,2.73,f,.052,'sine',0,.036);
      note(t+.024*j,.469,2*f,.014);
      note(t+1.882+.02*j,1.451,f,.023);
    }
    note(t,2.71,hz(ch[0]),.137,'sine',0,.038);
    note(t+1.594,1.43,hz(ch[0]+7),.078);
    for(let j=0;j<3;j++){
      let start=t+[.397,.83,1.521][j],f=hz(melody[i%8][j]);
      note(start,1.86,f,.041,'sine',0,.025);note(start,.373,f*3,.008);note(start,1.06,f*2,.009)
    }
    for(let j=0;j<4;j++){
      let at=t+j*.75;
      if(j%2)air(at,.296,1940,.046,1.04,music);
      else note(at,.301,121,.117,'sine',40,.01);
      air(at+.43,.143,6981,.02,1.33,music)
    }
    for(let j=0;j<29;j++)air(t+Math.random()*3,.067+Math.random()*.087,1110+Math.random()*4900,.019+Math.random()*.044,2.94)
  }
  return {bar,effect,rain:on=>weather.gain.setTargetAtTime(on?1:0,ctx.currentTime,.19)}
}
export function soundscape(){
  let ctx,part,playing=false,when=0,index=0;
  function schedule(){
    while(when<ctx.currentTime+.59){part.bar(index++,Math.max(ctx.currentTime,when));when+=3}
  }
  function toggle(wet){
    if(!ctx){
      ctx=new AudioContext();part=mix(ctx);schedule();setInterval(()=>{if(playing&&ctx.state==='running')schedule()},227)
    }
    playing=!playing;
    if(playing){part.rain(wet);ctx.resume()}else ctx.suspend();
    return playing
  }
  return {toggle,event:name=>{if(playing)part.effect(name)},rain:on=>part?.rain(on)}
}
export async function score(length,events){
  let ctx=new OfflineAudioContext(2,48000*length,48000),part=mix(ctx);
  for(let i=0;i<length/3;i++)part.bar(i,i*3);
  for(let [time,name] of events)part.effect(name,time);
  let b=await ctx.startRendering(),data=new Int16Array(2*b.length);
  for(let c=0;c<2;c++){
    let source=b.getChannelData(c);
    for(let i=0;i<b.length;i++){
      let fade=Math.min(1,i/16700,(b.length-i)/54100);
      data[2*i+c]=Math.round(32767*fade*Math.max(-1,Math.min(1,source[i]*1.75)))
    }
  }
  let bytes=new Uint8Array(data.buffer),str='';
  for(let i=0;i<bytes.length;i+=16384)str+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(str)
}
