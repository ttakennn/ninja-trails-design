// Body and Star Nova share the 30 fps clock, with hit detection starting at FX frame 27.
const bodyTicks=[4,4,4,4,4,3,3,1,1,1,2,2,2,2,2,2,2,2,3,3,3]
function drawStarNova(ctx,art,x,floor,t){
 const tick=Math.floor(t*30),bodyScale=80/213,fxScale=192/213
 let end=0
 const pose=bodyTicks.findIndex(length=>(end+=length)>tick)
 const f=pose<0?20:pose
 ctx.drawImage(art.ultimate,f%5*512,Math.floor(f/5)*512,512,512,
  x-256*bodyScale,floor-491*bodyScale,512*bodyScale,512*bodyScale)
 ctx.drawImage(art.nova,tick%8*512,Math.floor(tick/8)*256,512,256,
  x-256*fxScale,floor-192*fxScale,512*fxScale,256*fxScale)
}
