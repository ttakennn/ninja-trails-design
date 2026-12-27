const commonBoxAtlas='common_box_v2a_6f_128'
function rollBreakableLoot(level){
 const [min,max]=boxCoins[level]
 return {coins:min+Math.floor(Math.random()*(max-min+1)),potion:Math.random()*100<chances[level],dart:Math.random()*100<dartChances[level]}
}
const showKit=(()=>{
 const holder=document.getElementById('kit-preview')
 const demo=document.getElementById('chestDemo')
 const images={}
 const orbitStyles=['ivory','silver','orbit']
 const clips=chestFX.styles
 const labels=['Hoa · Thường','Sương · Ít gặp','Vàng · Hiếm','Atisô · Sử thi','Đèn · Huyền thoại','Rương Boss','Rương chung','Thùng Common','Bình máu','Phi tiêu','Cụm hũ mật']
 const samples=labels.map((label,i)=>{
  const button=document.createElement('button'), canvas=document.createElement('canvas')
  canvas.width=canvas.height=192
  canvas.className='sample'
  button.title='Bấm để xem hoạt ảnh'
  button.append(canvas,label)
  holder.append(button)
  const sample={button,ctx:canvas.getContext('2d'),start:-Infinity}
  if(i<clips.length){
   sample.card=document.createElement('div')
   sample.card.className='panel'
   sample.guard=document.createElement('button')
   sample.guard.textContent=i===5?'Hạ Boss':'Hạ nhóm canh'
   sample.guard.setAttribute('aria-label',sample.guard.textContent+' · '+label)
   sample.guard.onclick=()=>{
    sample.release=performance.now()
    sample.guard.disabled=true
   }
   sample.card.append(sample.guard)
   document.getElementById('chestPreview').append(sample.card)
  }
  button.onclick=()=>{
   const now=performance.now()
   if(sample.guarded&&document.getElementById('chestGroups')){
    document.getElementById('chestGroups').scrollIntoView({block:'center'})
    return
   }
   if(!demo.hidden&&sample.guard){
    if(now<sample.release+(i===5?0:800)){
     if(now<sample.release)sample.shake=now
     return
    }
    if(now-sample.start<1400)return
    sample.auto=false
   }
   if(i===10&&now-sample.start<(sample.dart||sample.potion?2200:1100))return
   sample.start=now
   if(i===6){
    const [min,max]=chestCoins[level]
    sample.coins=min+Math.floor(Math.random()*(max-min+1))
   }
   if(i===7||i===10)Object.assign(sample,rollBreakableLoot(level))
  }
  return sample
 })
 function lockChest(s,now,auto=false){
  s.start=s.shake=-Infinity
  s.lockedAt=now
  s.release=auto?now+2000:Infinity
  s.auto=auto
  s.guard.disabled=auto
 }
 function restart(auto){
  const now=performance.now()
  for(const s of samples)if(s.guard)lockChest(s,now,auto)
 }
 document.getElementById('playChests').onclick=()=>restart(true)
 document.getElementById('lockChests').onclick=()=>restart(false)
 function sprite(ctx,file,cell,col,row=0,size=192,y=0,alpha=1){
  const img=images[file]
  if(!img.complete||!img.naturalWidth)return
  ctx.globalAlpha=alpha
  ctx.drawImage(img,col*cell,row*cell,cell,cell,(192-size)/2,y,size,size)
  ctx.globalAlpha=1
 }
 function drawDart(ctx,time,y,size,pickup=false){
  const f=pickup?48+Math.floor(time*.032):Math.floor(time*.024)%48
  sprite(ctx,'shuriken-fx',128,f%8,Math.floor(f/8),size,y-size/2)
  if(pickup)return
  ctx.save()
  ctx.translate(96,y)
  ctx.rotate(-time*Math.PI/2000)
  ctx.translate(-96,-y)
  sprite(ctx,'shuriken-128x128',128,0,0,size*.78,y-size*.39)
  ctx.restore()
  sprite(ctx,'shuriken-fx',128,f%8,8+Math.floor(f/8),size,y-size/2)
 }
 function drawPotion(ctx,time,y,size){
  const f=Math.floor(time*.024)%48, col=f%8, row=Math.floor(f/8)
  const style=orbitStyles[level]
  sprite(ctx,style+'-back',128,col,row,size,y-size/2)
  ctx.save()
  ctx.translate(96,y)
  ctx.rotate(.09*Math.sin(time*.0028))
  ctx.translate(-96,-y)
  const bottle=size*100/188
  sprite(ctx,'Healing-Items-Atlas-128',128,0,0,bottle,y-bottle/2)
  ctx.restore()
  sprite(ctx,style+'-front',128,col,row,size,y-size/2)
 }
 let timer
 function paint(){
  const now=performance.now()
  samples.forEach((s,i)=>{
   if(s.button.hidden)return
   const preview=!demo.hidden&&s.guard
   if(preview){
    if(s.auto&&now>=s.release+1400)s.button.click()
    if(Number.isFinite(s.start)&&now-s.start>=1400)lockChest(s,now)
   }
   const {ctx,start,coins,dart,potion}=s
   const t=now-start
   ctx.clearRect(0,0,192,192)
   if(i<clips.length){
    if(preview&&i===5&&now<s.release){
     ctx.fillStyle='#91dfcd';ctx.font='bold 16px Segoe UI';ctx.textAlign='center'
     ctx.fillText('Chưa hạ Boss',96,102)
     return
    }
    if(t<1400){
     ctx.drawImage(chestFX.opening(images,clips[i],t),0,0)
    }else{
     const time=preview?now-s.lockedAt:now
     const age=s.guarded?-Infinity:preview&&i!==5?now-s.release:Infinity
     ctx.drawImage(chestFX.idle(images,clips[i],time,age,Math.min(1,(now-(s.shake??-Infinity))/300)),0,0)
    }
   }else if(i===7||i===10){
    const breaking=t<(dart||potion?2200:1100)
    sprite(ctx,i===10?'honey_jars_6f_128':commonBoxAtlas,128,breaking?Math.min(5,1+Math.floor(t/80)):0,0,149,12,breaking?Math.max(0,Math.min(1,(700-t)/380)):1)
    if(breaking&&(dart||potion)){
     const lift=t<420?30*Math.sin(Math.PI*t/420):0
     if(potion)drawPotion(ctx,t,145-lift-4*Math.sin(t*.0034),92)
     if(dart)drawDart(ctx,t,(potion?88:138)-lift-4*Math.sin(t*Math.PI/1000),87)
    }
   }else if(i===9){
    if(t<500)drawDart(ctx,t,96,176,true)
    else drawDart(ctx,now,96-7*Math.sin(now*Math.PI/1000),176)
   }else if(t<1800){
    const hero=images['hoshi-idle']
    const f=Math.min(47,Math.round(t*47/1600))
    sprite(ctx,'heal-pillar',192,f%8,Math.floor(f/8))
    ctx.globalAlpha=1
    if(hero.naturalWidth)ctx.drawImage(hero,0,0,256,256,48,58,95,110)
    sprite(ctx,'heal-rise',192,f%8,Math.floor(f/8))
   }else{
    drawPotion(ctx,now,106-8*Math.sin(now*.0034),188)
   }
   if(coins&&t<950){
    const y=38-20*t/950
    ctx.save()
    ctx.globalAlpha=Math.min(1,(950-t)/320)
    ctx.font='bold 29px Segoe UI, sans-serif'
    ctx.textAlign='right'
    ctx.textBaseline='middle'
    ctx.lineWidth=5
    ctx.strokeStyle='#47230f'
    ctx.fillStyle='#ffdf70'
    ctx.strokeText('+'+coins,100,y)
    ctx.fillText('+'+coins,100,y)
    if(images['coin-star'].naturalWidth)ctx.drawImage(images['coin-star'],105,y-14,29,28)
    ctx.restore()
   }
  })
 }
 return (selection,shared=false,kitLabels={})=>{
  clearInterval(timer)
  demo.hidden=!shared
  holder.hidden=!selection.length
  samples.forEach((s,i)=>{
   if(shared&&s.guard){
    s.card.prepend(s.button)
    s.button.removeAttribute('title')
   }else if(s.guard&&s.button.parentNode!==holder){
    holder.insertBefore(s.button,samples[7].button)
    s.button.title='Bấm để xem hoạt ảnh'
   }
   if(i===6){
    s.guarded=!shared&&selection.includes(i)&&entry.areas.some(a=>allowed(a,level)&&a.chests.some(p=>p.style==='universal'&&allowed(p,level)&&p.requires_defeats?.length))
    if(!shared)s.button.title=s.guarded?'Xem nhóm canh rương':'Bấm để xem hoạt ảnh'
   }
   s.button.lastChild.textContent=kitLabels[i]||labels[i]
   s.button.hidden=!selection.includes(i)
   s.start=-Infinity
  })
  if(!selection.length)return
  const files=['coin-star']
  if(shared||selection.includes(6))files.push(...chestFX.files)
  if(shared)restart(false)
  for(const i of selection){
   if(i<7)files.push(clips[i]+'_idle_192',i===6?'universal_open_192':'chests_v4_6x8f_192')
   if(i===7||i===10)files.push(i===10?'honey_jars_6f_128':commonBoxAtlas)
   if(i===7||i===10||i===8)files.push('Healing-Items-Atlas-128',...orbitStyles.flatMap(style=>[style+'-back',style+'-front']))
   if(i===8)files.push('heal-pillar','heal-rise','hoshi-idle')
   if(i===7||i===10||i===9)files.push('shuriken-128x128','shuriken-fx')
  }
  for(const file of files){
   if(images[file])continue
   const img=images[file]=new Image()
   img.onerror=()=>showError('Thiếu ảnh '+file+'.png')
   img.src='shared/items/'+file+'.png'
  }
  paint()
  timer=setInterval(paint,40)
 }
})()
