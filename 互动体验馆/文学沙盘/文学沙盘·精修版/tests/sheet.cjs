const sharp=require('sharp')
const args=process.argv.slice(2),w=+process.env.S||480,h=+process.env.T||300,cols=+process.env.C||3
;(async()=>{
 const frames=[]
 for(let i=0;i<args.length;i++){
   const input=await sharp('shots/'+args[i]+'.jpg').resize(w,h,{fit:'contain'}).toBuffer()
   frames.push({input,left:w*(i%cols),top:h*Math.floor(i/cols)})
 }
 await sharp({create:{width:cols*w,height:h*Math.ceil(frames.length/cols),channels:3,background:'#18151a'}}).composite(frames).jpeg({quality:91}).toFile('shots/sheet.jpg')
})()
