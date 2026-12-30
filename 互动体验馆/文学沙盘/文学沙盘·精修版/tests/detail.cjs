const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{resolve}=require('path'),assert=require('assert')
;(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-webgl']})
 const issues=[]
 try{
  const page=await browser.newPage({viewport:{width:+process.env.W||1600,height:+process.env.H||960},reducedMotion:process.env.LIVE?'no-preference':'reduce'})
  page.on('pageerror',e=>issues.push(String(e))).on('console',x=>{if(['error','warning'].includes(x.type()))issues.push(x.text().slice(-1200))})
  const wait=ms=>page.waitForTimeout(ms)
  const snap=async name=>{
   await wait(470)
   await page.screenshot({path:'shots/'+name+'.jpg',quality:96})
  }
  const view=async (i,pin)=>{
   await page.goto(pathToFileURL(resolve(process.env.FILE||'index.html')).href+'#'+i)
   await page.waitForSelector('#markers .pin:visible')
   await page.click('#markers [data-pin="'+pin+'"]')
   await page.click('[data-camera="'+pin+'"]')
   await page.waitForSelector('body.detail')
  }
  if(!process.env.RAIN){
   await view('klassik',0);await snap('bronze')
   const [x,y]=await page.evaluate(()=>[innerWidth/2,innerHeight*.17])
   await page.mouse.move(x,y)
   for(let i=0;i<6;i++){await page.mouse.wheel(0,-100);await wait(45)}
   await snap('faces')
   await page.mouse.down()
   await page.mouse.move(x+200,y+165,{steps:12})
   await page.mouse.up();await wait(440)
   await snap('elevation')
   await page.keyboard.press('0');await snap('restored')
  }
  if(!process.env.BRONZE){
   await view('moderne',2);await snap('tram')
   await page.keyboard.press('0');await snap('rain')
   await view('moderne',0);await snap('clock')
  }
  assert.deepEqual(issues,[])
 }finally{console.log(issues);await browser.close()}
})()
