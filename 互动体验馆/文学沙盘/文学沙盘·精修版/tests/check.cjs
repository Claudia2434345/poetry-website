const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{resolve}=require('path')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl','--no-first-run']})
try{
const page=await b.newPage({viewport:{width:+process.env.W||1440,height:+process.env.H||900},reducedMotion:process.env.LIVE?'no-preference':'reduce'})
page.on('pageerror',e=>console.log('ERROR',e)).on('console',x=>{if(['error','warning'].includes(x.type()))console.log(x.type(),x.text().slice(0,1800))})
const href=pathToFileURL(resolve(process.env.FILE||'index.html')).href
await page.goto(href)
console.log(await page.evaluate(()=>{let gl=document.createElement('canvas').getContext('webgl2');return gl?.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}))
const eras=['barock','aufklaerung','klassik','romantik','jahrhundert','moderne']
for(const i of process.argv.slice(2)){
 if(i.length===1)await page.evaluate(id=>location.hash=id,eras[+i])
 else if(i[0]==='~')await page.waitForTimeout(+i.slice(1))
 else await page.locator(i).first().click({force:true})
 await page.waitForTimeout(+process.env.WAIT||1100)
 console.log(i,await page.evaluate(()=>[document.title,document.body.className,document.querySelector('#hint').textContent,[...document.querySelectorAll('.pin:not([hidden])')].map(b=>b.ariaLabel)]))
 await page.screenshot({path:'shots/'+(process.env.PREFIX||'test')+i+'.jpg',quality:94,timeout:60000})
}
} finally {await b.close()}
})()
