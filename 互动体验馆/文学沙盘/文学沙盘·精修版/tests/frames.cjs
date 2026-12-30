const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{resolve}=require('path'),assert=require('assert')
const file=pathToFileURL(resolve(process.env.FILE||'../德国文学沙盘·精修版.html')).href
;(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true,args:['--ignore-gpu-blocklist','--enable-webgl']})
 const errors=[]
 try{
 for(const mobile of [false,true]){
  const page=await b.newPage({viewport:mobile?{width:390,height:844}:{width:1920,height:1080},deviceScaleFactor:mobile?2:1,reducedMotion:'reduce'})
  const snap=async id=>{
    await page.waitForTimeout(430)
    await page.screenshot({path:'shots/'+(mobile?'phone':'view')+id+'.jpg',quality:96})
  }
  page.on('pageerror',e=>errors.push(e)).on('console',x=>{if(x.type()==='error')errors.push(x.text().slice(0,600))})
  await page.goto(file+'#klassik')
  await page.waitForSelector('#markers button:visible')
  await snap('Main')
  await page.click('#markers [data-pin="0"]')
  await page.click('[data-camera="0"]')
  await page.waitForSelector('body.detail')
  await snap('Bronze')
  await page.click('#returnScene')
  for(const i of [2,3,4,5,0,1]){
    if(i!==2)await page.keyboard.press('ArrowRight')
    await page.waitForSelector('#markers button:visible')
    await snap(i)
  }
  assert.deepEqual(await page.locator('header button').allTextContents(),['展览目录'])
  console.log('ok',mobile?'mobile':'desktop',errors)
  await page.close()
 }
 assert.deepEqual(errors,[])
 }finally{await b.close()}
})()
