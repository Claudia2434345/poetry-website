const {chromium}=require(process.env.HOME+'/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright'),http=require('http'),fs=require('fs'),path=require('path');
const server=http.createServer((req,res)=>{const f=decodeURIComponent(req.url.split('?')[0]).slice(1);if(!f.startsWith('LyrikAtlas/')||f.includes('..')||!fs.existsSync(f)){res.writeHead(404);return res.end()}res.setHeader('Content-Type',({js:'application/javascript',html:'text/html;charset=utf-8',css:'text/css',jpg:'image/jpeg',webp:'image/webp',png:'image/png',mp4:'video/mp4'})[f.split('.').pop()]||'application/octet-stream');fs.createReadStream(f).pipe(res)}).listen(0,'127.0.0.1',async()=>{
try{for(const gpu of [true]){
const b=await chromium.launch({channel:'chrome',args:[gpu?'--enable-unsafe-swiftshader':'--disable-webgl']});
for(const offline of [true,false])for(const name of ['index','poems','authors','timeline','read','interactive/index',...['planet','sandbox','gallery','motif'].map(n=>'interactive/experiences/'+n+'/index')]){
if(!['index','interactive/experiences/planet/index','poems'].includes(name))continue;
const p=await b.newPage({viewport:gpu?{width:1920,height:1080}:{width:1366,height:768}});
await p.route('**/*',r=>/^(file:|http:\/\/127)/.test(r.request().url())?r.continue():(console.log('external',r.request().url().slice(0,64)),r.abort()));
p.on('pageerror',e=>console.log('ERROR',e.message.slice(0,160)));p.on('response',r=>{if(r.status()>=400)console.log(r.url())});p.on('console',m=>{if(m.type()=='error'&&!m.text().includes('WebGLRenderer'))console.log(m.text().slice(0,115))});
await p.goto((offline?'file://'+process.cwd():'http://127.0.0.1:'+server.address().port)+'/LyrikAtlas/'+name+'.html'+(name=='read'?'?id=dta.poem.1':''),{waitUntil:'domcontentloaded'});
if(name=='index')await p.click('#opening button');
await p.waitForTimeout(name.includes('experiences')?2700:1700);
if(name.includes('sandbox')) console.log('stage',await p.locator('#stage').evaluate(el=>el.innerHTML.slice(0,190)));
if(name.includes('planet'))console.log('routes',await p.locator('#routeFallback a').count());
if(name.includes('gallery'))console.log('art',await p.locator('.fbimg').count());

console.log(offline?'offline':'http',name,await p.evaluate(()=>[document.body.innerText.replace(/\s+/g,' ').slice(-75),document.documentElement.scrollWidth,document.querySelector('#loading')?.className,document.querySelectorAll('canvas[data-ready]').length]));
await p.close()
}await b.close()}}finally{server.close()}})
