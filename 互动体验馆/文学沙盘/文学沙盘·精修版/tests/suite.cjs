const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{resolve}=require('path'),assert=require('assert')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--enable-webgl']})
try{
const page=await b.newPage({viewport:{width:+process.env.W||1152,height:+process.env.H||720},reducedMotion:'reduce'})
page.setDefaultTimeout(12000)
let errors=[]
page.on('pageerror',e=>errors.push(e)).on('console',x=>{if(x.type()==='error')errors.push(x.text().slice(0,1200))})
const href=pathToFileURL(resolve(process.env.FILE||'index.html')).href
await page.goto(href)
const sleep=ms=>page.waitForTimeout(ms)
const snap=async name=>{await sleep(260);await page.screenshot({path:'shots/'+(process.env.PREFIX||'p')+name+'.jpg',quality:93})}
const eras=['barock','aufklaerung','klassik','romantik','jahrhundert','moderne']
const click=async target=>page.locator(target).first().click({force:true})
for(let i of (process.argv.length>2?process.argv.slice(2):[0,1,2,3,4,5])){
 await page.evaluate(id=>location.hash=id,eras[i])
 await page.waitForSelector('#markers .pin:not([hidden])')
 await snap(i)
 let labels=await page.locator('#markers .pin:not([hidden])').evaluateAll(arr=>arr.map(a=>a.getAttribute('aria-label')))
 console.log(i,labels,errors)
 assert.equal(labels.length,4)
 for(let j=0;j<labels.length;j++){
  await click('.pin[data-pin="'+j+'"]')
  assert.equal(await page.locator('#heading').textContent(),labels[j])
  await click('[data-camera="'+j+'"]')
  await page.waitForSelector('.detail')
  await snap('c'+i+j)
  await click('#returnScene')
  await sleep(115)
 }
 await click('.period-toggle');await page.waitForSelector('.landmarksOpen')
 await click('.period-toggle');await click('.guide')
 assert.equal(await page.locator('dialog [data-camera]').count(),0)
 assert.equal(await page.locator('dialog [data-pin]').count(),4)
 await click('[data-read="1"]')
 assert.ok((await page.locator('.poemText').innerText()).length>30)
 await click('#dismiss')
 assert.deepEqual(await page.locator('header button').allTextContents(),['展览目录'])
 assert.equal(await page.locator('#tour + #follow').count(),1)
 await click('#follow');await snap('f'+i);await click('#returnScene')
 await click('#tour');await sleep(720);await snap('t'+i)
 await click('#chapter');await page.waitForSelector('.poemText');await click('#dismiss');await click('#tour')
 await click('#rotate');await sleep(170);await click('#rotate')
 await click('#in');await sleep(150);await click('#home')
}
console.log('complete',errors)
assert.equal(errors.length,0)
}finally{await b.close()}
})()
