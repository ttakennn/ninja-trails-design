// Village V2 uses the same spawn and camera as the layered preview.
function villageScenery(scene,place,station=false){
 const village=place(scene,'div',0,0,1280,720,'arrivalVillage')
 const images=[]
 function picture(parent,file,x,y,w,h,crop){
  if(crop){
   const [left,top,width,height,atlasW,atlasH]=crop
   parent=place(parent,'div',x,y,w,h,'arrivalCrop')
   x=-left*w/width
   y=-top*h/height
   w=atlasW*w/width
   h=atlasH*h/height
  }
  const img=place(parent,'img',x,y,w,h)
  img.alt=''
  img.src='shared/'+(file.includes('/')?file:'gameplay/loading/village/'+file)+'.png'
  images.push(img)
  return img
 }
 function text(parent,value,x,y,w,h,size){
  const el=place(parent,'span',x,y,w,h,'arrivalLabel')
  el.textContent=value
  el.style.fontSize=size+'px'
  return el
 }
 if(station){
  // Zone 01 opens at camera (0,-80), with the player's feet at (200,480).
  const base=registry['dalat/sunny/01-ga-da-lat'].path
  for(const [file,y] of [['sky-loop-1920',80],['mountains-loop-1920',80],['forest-loop-1920',80],['sky',-20],['station',0]]){
   const img=place(village,'img',0,y,0,0)
   img.style.width=img.style.height='auto'
   img.alt=''
   img.src=base+(file==='station'?'tilemap/':'background/')+file+'.png'
   images.push(img)
  }
  return actors(200,560)
 }
 images.push(...drawVillage(village,villageV2,true))

 function sprite(file,x,y,size,feet){
  const box=place(village,'div',x-size/2,y-feet,size,size,'arrivalCrop')
  picture(box,file,0,0,size*5,size*5).className='arrivalSprite'
  return box
 }
 return actors(villageV2.spawn[0]-villageV2.camera[0],villageV2.spawn[1]-villageV2.camera[1])

 function actors(spawn,ground){
  const shadow=place(village,'div',spawn-27,ground-6,54,13,'arrivalShadow')
  const players=[sprite('hoshi/godot/idle/idle',spawn,ground,96,84),sprite('miso/idle',spawn,ground,96,84)]
  return {village,images,picture,players,shadow,text,spawn,ground,station}
 }
}

function arrivalHud({village,picture,text,station},place,playerName){
 const hud=place(village,'div',0,0,1280,720,'arrivalHud')
 const panel=place(hud,'div',16,16,432,140,'arrivalStats')
 picture(panel,'hud_frame',8,10,424,116,[1,35,734,195,760,256])
 picture(panel,'avatar_frame',0,0,128,129,[28,16,230,232,300,256])
 const faces=['hoshi','miso'].map(name=>picture(panel,name+'/portrait',6,10,116,116))
 picture(panel,'level_badge',23,108,82,32,[19,92,218,105,265,256])
 picture(panel,'heart_icon',134,49,31,27)
 picture(panel,'star_icon',136,81,28,26)
 picture(panel,'health_frame',173,49,228,28,[17,15,698,92,726,121])
 picture(panel,'health_fill',174,49,224,24)
 picture(panel,'exp_frame',173,80,228,28,[11,8,934,96,949,111])
 picture(panel,'shuriken-128x128',347,22,26,26,[22,22,84,84,128,128])
 const name=text(panel,'',138,21,205,29,22)
 text(panel,'×20',376,21,42,29,20)
 text(panel,'LV.0',23,106,82,32,22)
 text(panel,'70 / 70',173,49,228,28,16)
 text(panel,'0 / 100 EXP',173,80,228,28,16)
 if(!station){
  const [,x,y,,feet]=villageV2.npcs.find(([id])=>id==='guide')
  text(hud,gameSettings.english?'[E] Talk':'[E] Nói chuyện',x-villageV2.camera[0]-100,y-villageV2.camera[1]-feet-42,200,44,21).classList.add('arrivalTalk')
 }
 function portrait(i){
  faces.forEach((face,n)=>face.hidden=n!==i)
  name.textContent=playerName.trim()||(i?'Miso':'Hoshi')
 }
 return {hud,portrait,name}
}

function arrivalClouds(scene,place,{images,spawn,ground}){
 const curtain=place(scene,'div',0,0,1280,720,'arrivalCurtain')
 curtain.setAttribute('aria-hidden','true')
 // Each bank slides in from an edge. The inner ridges meet over the player's head.
 const banks=[
  [1510,-10,1510,552,180],[-160,730,-160,540,0],
  [-10,-365,1250,-365,90],[1290,1250,862,1250,-90]
 ].map(coords=>{
  const cloud=place(curtain,'img',0,0,1600,1320)
  cloud.src='shared/gameplay/loading/cloud-bank.svg'
  cloud.alt=''
  images.push(cloud)
  return {cloud,coords}
 })
 const glow=place(curtain,'div',0,0,1280,720,'arrivalGlow')
 glow.style.setProperty('--origin',spawn+'px '+(ground-40)+'px')
 const dust=place(curtain,'div',spawn-1056,ground-595,1280,720,'arrivalDust')
 for(let i=0;i<21;i++){
  const radius=10+i%5*4
  const star=place(dust,'i',0,0,radius,radius)
  star.style.setProperty('--angle',i*137+'deg')
  star.style.setProperty('--distance',100+i%8*46+'px')
 }
 function clamp(t){
  return Math.min(1,Math.max(0,t))
 }
 function render(time,fx,cover,reveal){
  const entering=time<0
  const clouds=entering?time>=-cover:time<reveal
  curtain.hidden=time< -cover
  banks.forEach(({cloud,coords},i)=>{
   cloud.hidden=!clouds
   if(!clouds)return
   const [x,y,toX,toY,angle]=coords
   const delay=fx.has('depth')?[.08,0,.14,.05][i]:0
   const progress=entering?1+time/cover:time/reveal
   const t=clamp((progress-delay)/(1-delay))
   const p=entering?t*t*(3-2*t):(1-t)**2
   cloud.style.opacity=entering||!fx.has('fade')?1:(1-t)**1.5
   const sway=fx.has('curl')?Math.sin(Math.PI*p)*(i%2?1:-1):0
   cloud.style.transform='translate('+(x+(toX-x)*p+(i<2?54*sway:0))+'px,'+(y+(toY-y)*p+(i<2?0:45*sway))+'px) rotate('+(angle+3*sway)+'deg)'
  })
  glow.style.opacity=fx.has('light')?clamp(1+time/180)*clamp(1-time/550):0
  dust.hidden=entering||!fx.has('sparks')
 }
 return {curtain,render,dust}
}

function villageArrival(scene,place,idle,playerName,motionAllowed,reviewing){
 const route=location.hash
 const stage=villageScenery(scene,place)
 const {village,images,players}=stage
 const {hud,portrait,name}=arrivalHud(stage,place,playerName)
 function select(){
  portrait(idle.selected)
  players.forEach((player,n)=>player.hidden=n!==idle.selected)
 }
 const {curtain,render,dust}=arrivalClouds(scene,place,stage)
 const ready=Promise.all(images.map(img=>img.decode())).then(()=>true,()=>false)
 const view=scene.querySelector('.villageView'),tip=$('screenTip')
 const auto=$('arrivalAuto'),back=$('arrivalBack')
 const controls=Array.from($('villageTools').querySelectorAll('[data-arrival]'))
 if(!auto.dataset.initialized){
  auto.checked=motionAllowed
  auto.dataset.initialized='yes'
 }
 const active=new Set()
 function update(){
  active.clear()
  for(const btn of controls)if(reviewing||btn.getAttribute('aria-pressed')==='true')active.add(btn.dataset.arrival)
  $('arrivalAll').textContent=active.size?'Tắt cả nhóm':'Bật cả nhóm'
 }
 for(const btn of controls){
  if(!btn.hasAttribute('aria-pressed'))press(btn,motionAllowed)
  btn.onclick=()=>{
   press(btn,btn.getAttribute('aria-pressed')!=='true')
   update()
  }
 }
 $('arrivalAll').onclick=()=>{
  const enable=!active.size
  for(const btn of controls)press(btn,enable)
  update()
 }
 $('loadingIdle').onclick=select
 update()
 select()
 let frame,run=0
 function reset(){
  run++
  cancelAnimationFrame(frame)
  curtain.hidden=village.hidden=back.hidden=true
  if(view.hidden){
   view.hidden=false
   idle.restart()
  }
 }
 async function play(){
  reset()
  const id=run
  back.hidden=reviewing
  tip.textContent='Đang chuyển cảnh vào Làng Ninja…'
  const loaded=await ready
  if(id!==run||!village.isConnected||location.hash!==route)return
  if(!loaded){
   tip.textContent='Không tải được hình ảnh Làng Ninja. Hãy tải lại trang để thử lại.'
   return
  }
  const fx=new Set(active)
  const cover=fx.has('cover')?650:0
  const reveal=fx.has('reveal')?950:0
  const change=300+cover
  const start=performance.now()
  const end=Math.max(reveal,fx.has('hud')?reveal*.6+320:0,fx.has('light')?550:0,fx.has('sparks')?850:0)
  dust.hidden=true
  function draw(now){
   if(!village.isConnected||location.hash!==route)return
   const time=now-start-change
   if(time>=0&&village.hidden){
    select()
    village.hidden=false
    view.hidden=true
   }
   render(time,fx,cover,reveal)
   hud.style.opacity=fx.has('hud')?Math.min(1,Math.max(0,(time-reveal*.6)/320)):1
   if(time<end)frame=requestAnimationFrame(draw)
   else{
    curtain.hidden=true
    tip.textContent=reviewing?'Đã đến Làng Ninja · '+name.textContent+'. Chọn “Phát lại” để xem từ đầu hoặc “Tự thao tác” để quay về Menu chính.':'Làng Ninja · Cảnh xem thử tại điểm xuất hiện. Chọn “Về Loading” hoặc phát lại để so sánh.'
   }
  }
  frame=requestAnimationFrame(draw)
 }
 reset()
 return {reset,play,auto}
}
