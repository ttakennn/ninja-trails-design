(()=>{
 const holder=document.getElementById('kit-preview')
 const images={}
 const orbitStyles=['ivory','silver','orbit']
 const clips=['flower','mist','golden','artichoke','lantern','boss','universal']
 const labels=['Hoa · Thường','Sương · Ít gặp','Vàng · Hiếm','Atisô · Sử thi','Đèn · Huyền thoại','Rương boss','Rương chung','Thùng gỗ','Bình máu']
 const samples=labels.map((label,i)=>{
  const button=document.createElement('button'), canvas=document.createElement('canvas')
  canvas.width=canvas.height=192
  canvas.style.cssText='width:108px;margin:auto;cursor:pointer'
  button.style.cssText='flex:1;font-size:12px;padding:6px'
  button.append(canvas,label)
  holder.append(button)
  const sample={ctx:canvas.getContext('2d'),start:-Infinity}
  button.onclick=()=>{
   sample.start=performance.now()
   if(i===6||i===7){
    const [min,max]=(i===6?chestCoins:boxCoins)[level]
    sample.coins=min+Math.floor(Math.random()*(max-min+1))
   }
  }
  return sample
 })
 function sprite(ctx,file,cell,col,row=0,size=192,y=0,alpha=1){
  const img=images[file]
  if(!img.complete||!img.naturalWidth)return
  ctx.globalAlpha=alpha
  ctx.drawImage(img,col*cell,row*cell,cell,cell,(192-size)/2,y,size,size)
  ctx.globalAlpha=1
 }
 let timer
 function paint(){
  const now=performance.now()
  samples.forEach(({ctx,start,coins},i)=>{
   const t=now-start
   ctx.clearRect(0,0,192,192)
   if(i<clips.length){
    if(t<1400){
     const f=[100,180,250,310,380,470,620,Infinity].findIndex(end=>t<end)
     if(i===6)sprite(ctx,'universal_open_192',192,f,0,192,0,Math.max(0,Math.min(1,(1280-t)/400)))
     else sprite(ctx,'chests_v4_6x8f_192',192,f,i)
    }else{
     const f=Math.floor(now/80)%32
     sprite(ctx,clips[i]+'_idle_192',192,f%8,Math.floor(f/8))
    }
   }else if(i===7){
    const breaking=t<1100
    sprite(ctx,'common_box_6f_128',128,breaking?Math.min(5,1+Math.floor(t/80)):0,0,149,12,breaking?Math.max(0,Math.min(1,(700-t)/380)):1)
   }else if(t<1800){
    const hero=images['hoshi-idle']
    const f=Math.min(47,Math.round(t*47/1600))
    sprite(ctx,'heal-pillar',192,f%8,Math.floor(f/8))
    ctx.globalAlpha=1
    if(hero.naturalWidth)ctx.drawImage(hero,0,0,256,256,48,58,95,110)
    sprite(ctx,'heal-rise',192,f%8,Math.floor(f/8))
   }else{
    const bob=Math.sin(now*.0034), y=106-8*bob
    const f=Math.floor(now*.024)%48, col=f%8, row=Math.floor(f/8)
    const style=orbitStyles[level]
    sprite(ctx,style+'-back',128,col,row,188,y-94)
    ctx.save()
    ctx.translate(96,y)
    ctx.rotate(.09*Math.sin(now*.0028))
    ctx.translate(-96,-y)
    sprite(ctx,'Healing-Items-Atlas-128',128,0,0,100,y-50)
    ctx.restore()
    sprite(ctx,style+'-front',128,col,row,188,y-94)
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
 holder.parentElement.ontoggle=()=>{
  clearInterval(timer)
  if(!holder.parentElement.open)return
  if(!images['heal-rise']){
   for(const file of [...clips.map(n=>n+'_idle_192'),'chests_v4_6x8f_192','universal_open_192','coin-star','common_box_6f_128','Healing-Items-Atlas-128',...orbitStyles.flatMap(style=>[style+'-back',style+'-front']),'heal-pillar','heal-rise','hoshi-idle']){
    const img=images[file]=new Image()
    img.src='assets/box-v1/'+file+'.png'
   }
  }
  paint()
  timer=setInterval(paint,40)
 }
})()
