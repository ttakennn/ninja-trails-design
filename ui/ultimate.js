// Gold Cut-in V3 · position, opacity and dim from timeline.json, played at the review-1s rate.
const goldCutin=[
 [313,466,0.8,0.32],
 [354,327,1,0.58],
 [366,318,1,0.67],
 [373,309,1,0.67],
 [376,299,1,0.67],
 [379,296,1,0.67],
 [381,293,1,0.67],
 [385,287,1,0.67],
 [393,281,1,0.67],
 [404,281,1,0.67],
 [404,281,0,0]
]

function drawCutinPose(ctx,image,sheet,frame,x,y,scale){
 const cell=sheet.cells[frame],col=cell%sheet.cols,row=Math.floor(cell/sheet.cols)
 const w=sheet.width/sheet.cols,h=sheet.height/sheet.rows
 const [left,top,width,height]=sheet.placements[col]
 ctx.drawImage(image,col*w,row*h,w,h,x+left*scale,y+top*scale,width*scale,height*scale)
}

function drawUltimateCharge(ctx,art,ms,miso,dim){
 // Stretch only the wind-up to the cut-in clock. Keep the release poses for 1 s.
 const t=ms/1000
 ctx.save()
 ctx.scale(2,2)
 ctx.globalAlpha=1-dim*.35*Math.min(1,(1-t)*8)
 if(miso)drawBloom(ctx,art,320,260,560*t)
 else drawStarNova(ctx,art,320,260,26*t/30)

 // Follow the hands or sword tip as the pose lowers.
 const lean=Math.max(0,Math.min(1,(t-.4)/.48))
 const flash=Math.max(0,1-Math.abs(ms-900)/100)
 ctx.translate(320+(miso?13-3*lean:42+12*lean),260-(miso?35-6*lean:73-22*lean))
 ctx.globalCompositeOperation='lighter'
 const radius=10+15*t+10*flash
 const glow=ctx.createRadialGradient(0,0,0,0,0,radius)
 glow.addColorStop(0,'#fff5cf')
 glow.addColorStop(.32,miso?'#fc559c99':'#ffae2499')
 glow.addColorStop(1,miso?'#fb328500':'#ff840000')
 ctx.fillStyle=glow
 ctx.globalAlpha=(.18+.38*t+.4*flash)*Math.min(1,(1-t)*10)
 ctx.fillRect(-radius,-radius,2*radius,2*radius)

 // Derive each trail from playback time so scrubbing and slow motion match.
 for(let i=0;i<6;i++){
  const a=i*Math.PI/3+t*3.6,r=(1-t)*(42+i%3*10)+3
  ctx.save()
  ctx.rotate(a)
  ctx.translate(r,0)
  ctx.globalAlpha=Math.sin(Math.PI*t)*.88
  ctx.fillStyle=miso?'#ff96be':'#ffd05c'
  ctx.beginPath()
  if(miso){
   ctx.rotate(t*5+i)
   ctx.moveTo(-5,0)
   ctx.bezierCurveTo(0,-4,6,-4,4,0)
   ctx.bezierCurveTo(6,4,0,4,-5,0)
  }else ctx.ellipse(0,0,2+3*t,.85,0,0,2*Math.PI)
  ctx.fill()
  ctx.restore()
 }
 if(!miso&&flash>0){
  ctx.globalAlpha=flash
  ctx.fillStyle='#fff9c4'
  ctx.rotate(.3)
  ctx.beginPath()
  for(let i=0;i<4;i++){
   ctx.lineTo(0,-18*flash)
   ctx.lineTo(2*flash,-2*flash)
   ctx.rotate(Math.PI/2)
  }
  ctx.fill()
 }
 ctx.restore()
}

function drawUltimatePreview(ctx,art,ms,miso,end){
 // Crop the existing root room around its flat floor, with one fixed camera for both phases.
 ctx.save()
 ctx.imageSmoothingQuality='high'
 ctx.drawImage(art.room,940,260,640,360,0,0,1280,720)
 ctx.scale(2,2)
 ctx.fillStyle='#2e140f7a'
 ctx.beginPath();ctx.ellipse(320,260,31,5,0,0,2*Math.PI);ctx.fill()
 if(ms>=1000&&ms<end){
  if(miso)drawBloom(ctx,art,320,260,560+(ms-1000))
  else drawStarNova(ctx,art,320,260,26/30+(ms-1000)/1000)
 }else if(ms>=end){
  const s=80/(miso?192:184),feet=miso?228:224
  ctx.drawImage(art.idle,0,0,256,256,320-128*s,260-feet*s,256*s,256*s)
 }
 ctx.restore()
 if(ms>=1000)return

 // The 1 s preview uses 10 sword poses or 20 Sakura poses, plus an end key.
 const curve=miso?sakuraCutin:goldCutin,scale=miso?4:4.25,anchorY=miso?112:100
 const count=curve.length-1,step=1000/count
 const i=Math.floor(ms/step),a=curve[i],b=curve[i+1],mix=(ms-i*step)/step
 // Hoshi's alpha and dim are held until the next pose, including the final glint.
 const at=k=>!miso&&k>=2?a[k]:a[k]+(b[k]-a[k])*mix
 const dim=at(3)*.65/(miso ? .70 : .67)
 const layer=(img,f,x,y,w,h)=>ctx.drawImage(img,f%5*256,Math.floor(f/5)*256,256,256,x,y,w,h)
 ctx.save()
 ctx.fillStyle='rgba(0,0,0,'+dim+')'
 ctx.fillRect(0,0,1280,720)
 layer(art.fx,i,0,0,1280,720)
 drawUltimateCharge(ctx,art,ms,miso,dim)
 ctx.globalAlpha=at(2)
 drawCutinPose(ctx,art.seal,characterArt[miso?'miso':'hoshi'].sprites.cutin,i,at(0)-128*scale,at(1)-anchorY*scale,scale)
 ctx.globalAlpha=1
 layer(art.fx,count+i,0,0,1280,720)
 ctx.restore()
}

let ultimateAnimation,ultimateLoad=0
async function ultimateExample(miso,clip){
 const current=++ultimateLoad
 cancelAnimationFrame(ultimateAnimation)
 const card=$('ultimateDemo'),canvas=card.querySelector('canvas'),ctx=canvas.getContext('2d')
 const play=$('novaPlay'),seek=$('novaSeek'),slow=$('novaSlow'),phase=$('novaPhase')
 const marks=card.querySelectorAll('[data-ms]')
 const crescent=clip?.key==='airCombo'
 card.querySelectorAll('.crescentTools,.comboVersions').forEach(el=>el.remove())
 const zone=registry['dalat/sunny/02-doi-thong'].path
 const hero=miso?'Miso':'Hoshi',title=miso?'Bloom Sanctuary':'Star Nova'
 const sheets=characterArt[miso?'miso':'hoshi'].sprites
 const files=clip?Object.fromEntries(clip.parts.map(k=>[k,sheets[k].src])):{
  idle:sheets.idle.src,ultimate:sheets.ultimate.src,seal:sheets.cutin.src,fx:sheets.cutfx.src,
  [miso?'bloom':'nova']:sheets.aura.src
 }
 if(!clip)files.room=zone+'background/root-room-panorama.png'
 if(crescent){
  const bees=registry['dalat/sunny/03-trai-mat'].path+'enemies/'
  files.bee=bees+'bee-fly.png'
  files.beeHurt=bees+'bee-hurt.png'
 }
 card.classList.toggle('sakura',miso)
 card.querySelector('.eyebrow').textContent=hero+' · Chiêu cuối'
 card.classList.toggle('poseOnly',!!clip)
 card.querySelector('h3').textContent=clip?clip.name:title
 card.querySelector('p').textContent=clip?'Hoạt ảnh lặp theo nhịp Godot đến khi bạn bấm Tạm dừng. Chọn atlas bên dưới để tách từng lớp và xem hiệu ứng va chạm.':miso
  ?'Miso kết ấn trên bản đồ cùng lúc với ảnh lớn. Cánh hoa tụ vào tay, rồi Bloom Sanctuary nở dưới chân ở giây thứ 1.'
  :'Hoshi lấy đà trên bản đồ cùng lúc với ảnh lớn. Mũi kiếm lóe ở 0,90 giây. Hoshi tung nhát chém đầu tiên ở giây thứ 1.'
 if(crescent)card.querySelector('p').textContent='V2 đang dùng trong Godot. Chọn thời điểm ra đòn hoặc xem riêng đoạn trên không. Kéo Ong Mật và bật Hitbox để so sánh tầm kiếm của hai bản.'
 canvas.setAttribute('aria-label',clip?hero+' · '+clip.name:hero+(miso?' kết ấn':' rút kiếm')+' và tung '+title+' trong Kho dưới rễ')
 seek.setAttribute('aria-label','Tua '+(clip?clip.name:'chiêu cuối')+' '+hero)
 const peak=miso?1450:1150
 const clipPoints=(items,start)=>items.map(([frame,label])=>[(crescent?clip.start:0)+(clip.ends[frame-2]||0)-start,label])
 const points=clip?clipPoints(clip.marks,0):[
  miso?[500,'Kính lóe sáng']:[900,'Lóe mũi kiếm'],[1000,miso?'Hoa bắt đầu nở':'Nhát chém đầu'],[peak,miso?'Cánh hoa lan rộng':'Star Nova bùng nổ']
 ]
 function setMarks(items){
  marks.forEach((mark,i)=>{
   mark.hidden=i>=items.length
   if(mark.hidden)return
   const [at,label]=items[i]
   mark.dataset.ms=at
   mark.innerHTML='<b>'+(at/1000).toFixed(2).replace('.',',')+' s</b>'+label
  })
 }
 setMarks(points)
 for(const control of card.querySelectorAll('input,button'))control.disabled=true
 ctx.clearRect(0,0,canvas.width,canvas.height)
 phase.textContent='Đang tải hoạt ảnh…'
 $('novaTime').textContent=''
 $('novaRestart').hidden=true
 const startLabel=clip?'Phát hoạt ảnh':'Bật chiêu cuối'
 play.textContent=startLabel
 press(slow,false)
 seek.hidden=false
 seek.max=crescent?clip.duration:clip?clip.ends.at(-1):miso?2840:1933
 const art={}
 try{
  await Promise.all(Object.entries(files).map(async([key,src])=>{
   const img=art[key]=new Image()
   img.src=src
   await img.decode()
  }))
 }catch{
  if(current!==ultimateLoad)return
  phase.textContent='Không tải được hoạt ảnh '+hero
  seek.hidden=true
  return
 }
 if(current!==ultimateLoad)return
 let ms=clip&&points.length===3?points[1][0]:points[0][0],poster=true,playing=false,speed=1,last
 if(clip?.key==='dart')ms=clip.ends[10]
 let offset=0,end=Number(seek.max)
 function paint(){
  if(clip)phase.textContent=drawSkillPose(ctx,art,clip,crescent?offset+Math.min(ms,end-1):ms)
  else drawUltimatePreview(ctx,art,ms,miso,end)
  seek.value=ms
  const time=(ms/1000).toFixed(2).replace('.',',')
  $('novaTime').textContent=time+' / '+(end/1000).toFixed(2).replace('.',',')+' s'
  if(!clip){
   const intro=miso?(ms<500?'Kết ấn':ms<850?'Tụ cánh hoa':'Ấn lóe sáng'):(ms<300?'Rút kiếm':ms<900?'Tụ sáng':'Lóe mũi kiếm')
   phase.textContent=ms===end?'Hoàn tất':ms<1000?intro:ms<peak?(miso?'Hoa nở':'Chém'):(miso?'Tỏa hoa':'Star Nova')
  }
  for(const mark of marks){
   const start=Number(mark.dataset.ms)
   mark.setAttribute('aria-current',ms>=start&&ms<(mark.nextElementSibling&&!mark.nextElementSibling.hidden?Number(mark.nextElementSibling.dataset.ms):end))
  }
 }
 function setPlaying(on){
  cancelAnimationFrame(ultimateAnimation)
  playing=on
  play.textContent=on?'Tạm dừng':ms===end?'Phát lại':ms===0?startLabel:'Phát tiếp'
  if(on){
   last=performance.now()
   ultimateAnimation=requestAnimationFrame(tick)
  }
 }
 function tick(now){
  if($('characterView').hidden){setPlaying(false);return}
  ms=(ms+Math.max(0,now-last)*speed)%end
  last=now
  paint()
  ultimateAnimation=requestAnimationFrame(tick)
 }
 function go(time,on){
  poster=false
  $('novaRestart').hidden=false
  ms=time
  paint()
  setPlaying(on)
 }
 play.onclick=()=>go(poster||ms===end?0:ms,!playing)
 $('novaRestart').onclick=()=>go(0,true)
 slow.onclick=()=>{
  speed=speed===1 ? .5 : 1
  slow.setAttribute('aria-pressed',speed===.5)
 }
 seek.oninput=()=>go(Number(seek.value),playing)
 for(const mark of marks)mark.onclick=()=>go(Number(mark.dataset.ms),playing)
 for(const control of card.querySelectorAll('input,button'))control.disabled=false
 if(clip?.versions&&!crescent)comboControls(canvas,clip,paint)
 if(crescent)crescentControls(canvas,clip,(start,stop,items,previous)=>{
  let time=offset+ms
  if(previous&&!poster){
   // Compare the same attack frame even when the clips have different lead-ins and speeds.
   const air=Math.min(time,offset+end-1)-previous.start
   if(air<0)time=Math.min(time,clip.start-1)
   else if(air<previous.ends.at(-1)){
    const frame=Math.min(previous.ends.findIndex(t=>t>air),clip.ends.length-1)
    time=clip.start+(clip.ends[frame-1]||0)
   }else if(time<previous.land)time=clip.start+clip.ends.at(-1)
   else time=Math.min(stop-1,clip.land+time-previous.land)
  }
  offset=start
  end=stop-start
  seek.max=end
  setMarks(clipPoints(items,start))
  if(poster){
   ms=Number(marks[1].dataset.ms)
   paint()
  }else go(time>=start&&time<stop?time-start:0,playing)
 },paint)
 paint()
}
