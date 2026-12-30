// Derive the web build from the self-contained local version. No network needed.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const site = path.join(__dirname, '../LyrikAtlas-修改中/interactive/experiences/planet');
const esbuild = process.env.ESBUILD || path.resolve(__dirname, '../互动体验馆/文学沙盘/文学沙盘·精修版/node_modules/@esbuild/darwin-arm64/bin/esbuild');
const model='models/planet/avatar_daily.glb';
const avatar=fs.readFileSync(path.join(site,model));
const source=fs.readFileSync(path.join(site,'planet-local.js'),'utf8');
const uri='data:model/gltf-binary;base64,'+avatar.toString('base64');
if(!source.includes(uri))throw Error('The online and local models do not match');
let n=0;
fs.mkdirSync(path.join(site,'assets/seals'),{recursive:true});
const input=source.replace(uri,model).replace(/data:image\/png;base64,([A-Za-z0-9+/=]{10000,})/g,(_,data)=>{
  const name='assets/seals/'+(++n)+'.png';
  fs.writeFileSync(path.join(site,name),Buffer.from(data,'base64'));
  return name;
});
if(n!==12)throw Error('Expected 12 seals');
const script=execFileSync(esbuild,['--minify','--charset=utf8','--legal-comments=inline'],{input,maxBuffer:4*1024*1024});
fs.writeFileSync(path.join(site,'planet-web.js'),script.toString().replace(/[ \t]+$/gm,''));
