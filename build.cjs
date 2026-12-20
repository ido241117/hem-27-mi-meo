const fs=require("fs"),esbuild=require('esbuild');
const read=p=>fs.readFileSync(p,'utf8');
let fonts='',license=read('node_modules/three/LICENSE');
for(let [face,family,weights] of [['Be','be-vietnam-pro',[500,800]],['Sign','baloo-2',[800]],['Tall','anton',[400]]]){
  let folder='node_modules/@fontsource/'+family+'/';
  license+='\n\n'+family+'\n'+read(folder+'LICENSE');
  for(let weight of weights)for(let subset of ['latin','vietnamese']){
    let data=fs.readFileSync(folder+'files/'+family+'-'+subset+'-'+weight+'-normal.woff2').toString("base64");
    fonts+='@font-face{font-family:'+face+';font-weight:'+weight+';src:url(data:font/woff2;base64,'+data+') format("woff2");unicode-range:'+(subset=='latin'?'U+0000-00FF,U+2000-206F,U+20AC,U+2122':'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303,U+0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB')+'}\n';
  }
}
let js=esbuild.buildSync({entryPoints:['src/main.js'],write:false,minify:true,bundle:true,target:'es2021',legalComments:'none'}).outputFiles[0].text;
fs.writeFileSync('index.html',read('src/shell.html').replace('/*fonts*/',fonts).replace('/*code*/',()=>js.replaceAll('</script','<\\/script')).replace('<!--licenses-->',()=>'<template id="licenses">'+license.replaceAll('&','&amp;').replaceAll('<','&lt;')+'</template>'));
console.log('index.html  '+Math.ceil(fs.statSync('index.html').size/1024)+' KiB');
