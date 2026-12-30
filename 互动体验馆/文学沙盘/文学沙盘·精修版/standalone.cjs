// Run after build.sh. Keep the original images in the source tree.
// Embed full-resolution WebP copies for the portable edition.
const fs=require('node:fs'),sharp=require('sharp')
process.chdir(__dirname)
const read=path=>fs.readFileSync(path,'utf8')
async function pack(){
 const assets={}
 for(const file of fs.readdirSync('assets').filter(f=>/^(scene|thumb)\d+\.png$|^landmark-.+\.webp$/.test(f))){
  const bytes=file.endsWith('.webp')?fs.readFileSync('assets/'+file):await sharp('assets/'+file).webp({quality:93,effort:5}).toBuffer()
  assets[file.replace(/\.[^.]+$/, '')]=bytes.toString('base64')
 }
 // Decode an embedded image only when it is first used; retain its URL.
 const init='window.galleryAssets=new Proxy('+JSON.stringify(assets)+',{get(assets,key){if(!Object.prototype.hasOwnProperty.call(assets,key))return undefined;let data=assets[key];if(!data.startsWith("blob:")){const binary=atob(data),bytes=new Uint8Array(binary.length);for(let i=0;i<binary.length;i++)bytes[i]=binary.charCodeAt(i);data=assets[key]=URL.createObjectURL(new Blob([bytes],{type:"image/webp"}));}return data;}});'
 const html=read('index.html')
   .replace(/<link rel="preload"[^>]*>/,'')
   .replace('<link rel="stylesheet" href="gallery.css">',()=>'<style>'+read('gallery.css')+'</style>')
   .replace('<script src="gallery.js" defer></script>','')
   .replace('</body>',()=>'<script>'+init+read('gallery.js')+'</script>\n<!--\n'+read('src/lib/LICENSE.txt')+'-->\n</body>')
 fs.writeFileSync('../德国文学沙盘·精修版.html',html)
}
pack().catch(e=>{console.error(e);process.exitCode=1})
