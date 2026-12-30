const {chromium}=require('playwright'),{pathToFileURL}=require('url'),{resolve}=require('path')
const fs=require('fs'),{spawn}=require('child_process'),{once}=require('events')
;(async()=>{
const b=await chromium.launch({channel:'chrome',headless:true,args:['--enable-webgl','--ignore-gpu-blocklist']})
const page=await b.newPage({viewport:{width:1440,height:810}})
const fps=24
const mp=spawn('/opt/homebrew/bin/ffmpeg',['-loglevel','error','-y','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','-','-an','-c:v','libx264','-threads','4','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart','沙盘动态预览.mp4'],{stdio:['pipe','inherit','inherit']})
try{
await page.addInitScript(()=>{
 const calls=new Map();let i=0
 window.requestAnimationFrame=fn=>{calls.set(++i,fn);return i}
 window.cancelAnimationFrame=id=>calls.delete(id)
 const gl=WebGL2RenderingContext.prototype,flush=gl.flush
 let t,last
 gl.flush=function(){
   flush.call(this)
   if(this.canvas.closest('#model')){
     last=this.canvas.toDataURL('image/jpeg',.96).split(',')[1]
   }
 }
 window.tick=(reset=false)=>{
  if(!t||reset)t=performance.now()
  const jobs=Array.from(calls.values())
  calls.clear()
  t+=1000/24
  last=null
  for(const fn of jobs)fn(t)
  return last
 }
})
await page.goto(pathToFileURL(resolve(process.env.FILE)).href)
page.on('pageerror',e=>console.log('error',e))
for(const [era,clips] of [
 [0,[['wide',2.75],['follow',4.25]]],
 [1,[['wide',2.5],[0,2.5]]],
 [2,[['wide',2.5]]],
 [3,[['wide',3],['follow',4.25]]],
 [4,[['wide',2.5],[0,2.5],[1,3.25]]],
 [5,[['wide',2.75],['follow',3.25]]]
]){
 await page.evaluate(i=>document.querySelectorAll('#dots button')[i].click(),era)
 await page.waitForTimeout(350)
 for(const [action,duration] of clips){
 await page.evaluate(action=>{
   const click=s=>document.querySelector(s).click()
   if(document.body.classList.contains('detail'))click('#returnScene')
   if(action==='wide')click('#rotate')
   else if(action==='follow')click('#follow')
   else{click('#markers [data-pin="'+action+'"]');click('[data-camera="'+action+'"]')}
 },action)
 for(let n=0;n<duration*fps;n++){
   const data=await page.evaluate(start=>window.tick(start),n===0)
   if(!data)throw Error('No render '+era+' '+action+' '+n)
   const buf=Buffer.from(data,'base64')
   if(n===5||n===duration*fps-1)fs.writeFileSync('shots/film'+era+action+(n===5?'A':'B')+'.jpg',buf)
   if(!mp.stdin.write(buf))await once(mp.stdin,'drain')
 }
 console.log(era,action)
 }
}
}finally{mp.stdin.end();await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
