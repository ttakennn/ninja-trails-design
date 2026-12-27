// Mask the idle frame offscreen so the glow never erases the scenery underneath.
const chestFX=(()=>{
 const layer=document.createElement('canvas')
 layer.width=layer.height=192
 const ctx=layer.getContext('2d')
 const files=['chest_lock_192','chest_unlock_192','chest_glow_mask_192']
 function frame(img,f,alpha=1){
  if(!img?.naturalWidth)return
  ctx.globalAlpha=alpha
  ctx.drawImage(img,f%8*192,Math.floor(f/8)*192,192,192,0,0,192,192)
  ctx.globalAlpha=1
 }
 function idle(art,style,time,age,shake=1){
  const n=Math.floor(time/80)%32
  ctx.clearRect(0,0,192,192)
  frame(art[style+'_idle_192'],n)
  if(age>=800)return layer
  const tick=Math.floor(time/50)
  const f=age>=0?Math.floor(age/50):tick<8?tick:8+(tick-8)%32
  if(age<0||f<12){
   ctx.globalCompositeOperation='destination-out'
   frame(art.chest_glow_mask_192,styles.indexOf(style)*32+n,age<0 ? .7 : .7*Math.min(1,(12-f)/9))
   ctx.globalCompositeOperation='source-over'
  }
  ctx.save()
  if(age<0&&shake<1)ctx.translate(Math.sin(shake*6*Math.PI)*3*(1-shake),0)
  if(age<0)frame(art.chest_lock_192,f,.9)
  else frame(art.chest_unlock_192,f)
  ctx.restore()
  return layer
 }
 const styles=['flower','mist','golden','artichoke','lantern','boss','universal']
 function opening(art,style,age){
  const f=[100,180,250,310,380,470,620,Infinity].findIndex(end=>age<end)
  const shared=style==='universal'
  ctx.clearRect(0,0,192,192)
  frame(shared?art.universal_open_192:art.chests_v4_6x8f_192,(shared?0:styles.indexOf(style)*8)+f,Math.max(0,Math.min(1,(1280-age)/400)))
  return layer
 }
 return {files,styles,idle,opening}
})()
