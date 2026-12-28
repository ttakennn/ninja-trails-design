const $=id=>document.getElementById(id)
const difficulties=['Dễ','Trung bình','Khó'], keys=['easy','medium','hard']
const boxCoins=[[2,3],[3,5],[6,10]], chestCoins=[[8,11],[15,20],[22,30]], chances=[30,20,15], dartChances=[15,18,25]
const enemies={
 hydrangea:{title:'Hoa Cẩm Tú Cầu',hp:[38,48,58],damage:[8,10,13],rate:[55,65,75]},
 bee:{title:'Ong Mật',hp:[118,154,194],damage:[11,14,17]},
 slime:{title:'Slime Dâu',hp:[36,48,59],damage:[8,10,12],drop:'Trái Dâu',rate:[30,30,30]},
 squirrel:{title:'Sóc Nâu',hp:[42,52,64],damage:[8,11,13],drop:'Thông thường',rate:[55,65,75]}
}
function enemyText(kind,i){
 const e=enemies[kind]
 if(kind==='bee')return e.title+' · '+e.hp[i]+' HP · '+e.damage[i]+' sát thương · '+(i?'Lao đốt và bắn mật':'Lao đốt')
 return e.title+' · '+e.hp[i]+' HP · '+e.damage[i]+' sát thương'+(kind==='slime'?' · Nhảy ngang '+[206,230,252][i]+' px/s':'')+' · '+(2+i)+'–'+(4+i)+' xu'
}
let level=0
let hasHydrangeaKey=false
const allowed=(p,i)=>!p.levels||p.levels.includes(keys[i])
function guardIds(target,area,i){
 return (target.requires_defeats||[]).filter(id=>area.enemies.some(e=>e.id===id&&allowed(e,i)))
}
function pointName(info,p){
 return info.names[p.id]||info.names[p.id.split(':').at(-1)]||p.label||sunnyBosses[p.profile]?.name||p.id
}
function guardName(foe,info){
 if(foe.profile)return sunnyBosses[foe.profile].name
 if(foe.kind==='bee'||foe.kind==='bear'||foe.kind==='hydrangea')return pointName(info,foe)
 const place=info.names[foe.id.split(':').at(-1)]
 const name=foe.kind==='slime'?'Bé Dâu':'Sóc Nâu'
 return place.startsWith(name)?place:name+' · '+place
}
function button(text,action){
 const b=document.createElement('button')
 b.textContent=text;b.onclick=action
 return b
}
function press(b,v){b.setAttribute('aria-pressed',String(v))}
function showError(message){$('error').hidden=false;$('error').textContent=message}
const viewport=(()=>{
 const overview=$('map'), camera=$('camera'), front=document.createElement('canvas')
 const kinds={
  ...Object.fromEntries(Object.keys(sunnyBosses).map(id=>[id,['B','Boss','#ffb74e']])),
  gate:['G','Cổng','#ffad93'],finish:['Đ','Đích','#98e5d3'],
  hydrangea:['C','Hoa Cẩm Tú Cầu','#d7baff'],
  bear:['B','Boss','#ffb74e'],
  bee:['O','Ong Mật','#ffcd65'],flag:['F','Cờ hồi sinh','#98e5d3'],
  slime:['S','Slime Dâu','#ffafb8'],squirrel:['Q','Sóc','#ffcd92'],box:['T','Thùng','#ffe39c'],
  jar:['H','Cụm hũ mật','#ffbe72'],
  chest:['R','Rương','#ffc05c'],barrier:['C','Xe đẩy','#98e5d3'],wall:['C','Cửa','#98e5d3'],
  trap:['B','Bẫy','#ff936f'],portal:['L','Lối đi','#b2dafa']
 }
 let area,info,entry,art={},points=[],visible=[],selected,stops,x=0,y=0,top=0,drag,version=0,ready=false
 const defeated=new Set()
 const reactions=new Map()
 let reactionFrame
 let wall,active,timer,hits=0
 const locked=p=>guardIds(p,area,level).some(id=>!defeated.has(id))
 const enabled=id=>$(id).getAttribute('aria-pressed')==='true'
 const clamp=(n,max)=>Math.max(0,Math.min(n,max))
 const isEnemy=p=>p.boss||Object.hasOwn(enemies,p.type)
 const artY=p=>p.y+(p.type==='bee'?0:info.groundOffset||0)
 const tile=name=>art['tileset/'+name+'.png']
 function surface(c,points){
  c.beginPath()
  for(const p of points)c.lineTo(...p)
 }
 function terrain(c,s){
  const cliff=s.id==='cliff_top', line=s.points, start=line[0], end=line.at(-1)
  const soil=tile('pine-hill-refer-soil'),shoulder=tile('pine-hill-refer-shoulder'),grass=tile('pine-hill-refer-grass')
  const left=start[0]+(cliff?52:0)
  surface(c,[[left,start[1]],...line.slice(1),[end[0],area.size[1]],[left,area.size[1]]])
  c.fillStyle=c.createPattern(soil,'repeat')
  c.fill()
  const caps=[[2,0],[1,0],[2,0],[2,3],[3,0],[2,0],[4,0],[2,0]]
  for(let i=1;i<line.length;i++){
   const [a,b]=line[i-1],[u,v]=line[i],slope=(v-b)/(u-a)
   if(Math.abs(slope)>1.15)continue
   c.save()
   c.transform(1,slope,0,1,a,b)
   for(let j=cliff?52:0;j<u-a;){
    const sx=(a+j)%shoulder.width, w=Math.min(u-a-j,shoulder.width-sx)
    c.drawImage(shoulder,sx,0,w,shoulder.height,j,0,w,shoulder.height)
    j+=w
   }
   for(let j=0;j<u-a;){
    const col=Math.floor((a+j)/80),offset=(a+j)%80,w=Math.min(u-a-j,80-offset)
    const [tx,ty]=caps[col%caps.length]
    c.drawImage(grass,2+84*tx+offset,2+84*ty,w,80,j,-8,w,80)
    j+=w
   }
   c.restore()
  }
  if(cliff)c.drawImage(tile('pine-cliff-refer-edge'),300,132,558,1675,start[0]-72*.194,start[1]-24*.194,558*.194,1675*.194)
 }
 function backdrop(){
  front.width=overview.width;front.height=overview.height
  const c=front.getContext('2d')
  c.translate(0,-top)
  if(info.plate)c.drawImage(art[!level&&info.easyPlate||info.plate],0,top)
  if(info.shade){
   const shade=c.createLinearGradient(0,0,front.width,0)
   for(const [at,alpha] of info.shade)shade.addColorStop(at/front.width,'rgba(36,58,71,'+alpha+')')
   c.fillStyle=shade
   c.fillRect(0,top,front.width,front.height)
  }
  if(area.id==='z06'){
   // Reveal the painted bank under each cut end of the soil and turf overlay.
   const strip=document.createElement('canvas')
   for(const [start,end,edge,side] of [[643,959,739,1],[2380,2535,2439,-1],[5910,6152,6056,-1],[6554,6740,6650,1],[7320,7518,7422,-1]]){
    const east=start>=4680
    const original=art[east?'background/extension.png':'background/datanla-watercolor-v2.png']
    strip.width=end-start;strip.height=424
    const ctx=strip.getContext('2d')
    ctx.drawImage(original,start-(east?4680:0),400,strip.width,424,0,0,strip.width,424)
    const mask=ctx.createLinearGradient(edge-start-side*96,0,edge-start,0)
    mask.addColorStop(0,'transparent');mask.addColorStop(.25,'rgba(0,0,0,.156)')
    mask.addColorStop(.75,'rgba(0,0,0,.844)');mask.addColorStop(1,'black')
    ctx.globalCompositeOperation='destination-in'
    ctx.fillStyle=mask;ctx.fillRect(0,0,strip.width,424)
    c.drawImage(strip,start,top+400)
   }
  }
  function prop(p){
   if(!allowed(p,level)||p.id==='Panorama')return
   const [a,b,w,h]=p.rect
   c.save()
   // Restore the scenery behind interactive props baked into the original plate.
   if(p.clip){
    c.beginPath()
    for(const rect of p.clip)c.roundRect(...rect,[10,10,0,0])
    c.clip()
   }
   c.globalAlpha=p.opacity??1
   if(p.flip){c.translate(2*a+w,0);c.scale(-1,1)}
   if(p.atlas_xy)c.drawImage(art[p.texture],...p.atlas_xy,w,h,a,b,w,h)
   else c.drawImage(art[p.texture],a,b,w,h)
   c.restore()
  }
  area.props.filter(p=>p.z<=-5).forEach(prop)
  for(const s of area.surfaces)if(['pine_slope','cliff_top'].includes(s.id))terrain(c,s)
  area.props.filter(p=>p.z>-5).forEach(prop)
 }
 function rewardFor(p,repeat){
  if(p.profile==='red_golem'){
   const gains=[[art.coin,10+8*level+(repeat?18:0),'xu']]
   if(!repeat)gains.push([art['drops/flower-stone-core-128.png'],1,'Lõi Đá Hoa'])
   if(Math.random()*100<sunnyBosses.red_golem.fragmentChance[level])gains.push([art[camelliaFx.fragment],1,'Mảnh Trà My Đỏ'])
   return gains
  }
  if(p.profile==='golem'){
   const gains=[[art.coin,10+8*level+(repeat?18:0),'xu']]
   if(Math.random()*100<sunnyBosses.golem.crystalChance[level])gains.push([art.crystalHydrangea,1,'Cẩm Tú Pha Lê'])
   if(p.run_key==='hydrangea-key')gains.push([art.hydrangeaKey,1,'Chìa Khóa Cẩm Tú'])
   return gains
  }
  const roll=([min,max])=>min+Math.floor(Math.random()*(max-min+1))
  if(p.id==='boss'){
   const king=sunnyBosses.boss,gains=[[art.coin,roll(king.coins[level]),'xu']]
   if(Math.random()*100<king.fragmentChance[level])gains.push([art[kingFx.fragment],1,'Mảnh Vương Miện Dâu'])
   if(Math.random()*100<king.crownChance[level])gains.push([art[kingFx.crown],1,'Vương Miện Vua Dâu'])
   return gains
  }
  if(p.coin_range)return [[art.coin,roll(p.coin_range),'xu']]
  const coins=p.pinecones?roll(p.coins[level]):p.amber_honey_chance?p.coins[level]+(repeat?p.repeat_bonus:0):roll(chestCoins[level])
  const gains=[[art.coin,coins,'xu']]
  if(p.pinecones){
   gains.push([art.cone,roll(p.pinecones),'Thông thường'])
   if(Math.random()*100<p.golden_pinecone_chance[level])gains.push([art.goldenCone,1,'Thông Vàng'])
  }
  if(p.amber_honey_chance&&Math.random()*100<p.amber_honey_chance[level])gains.push([art.amber,1,'Mật Ong Hổ Phách'])
  return gains
 }
 function drawGains(c,p,age){
  c.save()
  c.font='bold 24px Segoe UI';c.textAlign='left';c.lineWidth=5
  c.strokeStyle='#48240e';c.fillStyle='#ffdf70'
  const y=p.y-(p.type==='jar'||p.purpose==='supplies'?142:94)-32*Math.min(1,age/750)
  p.gains.forEach(([img,n],i)=>{
   const x=p.x+(i-(p.gains.length-1)/2)*88
   if(img===art.jarPotion)c.drawImage(img,0,0,128,128,x-40,y-17,32,32)
   else c.drawImage(img,x-40,y-17,32,32)
   c.strokeText('+'+n,x-6,y+7);c.fillText('+'+n,x-6,y+7)
  })
  c.restore()
 }
 function paintChest(c,p,mini){
  const now=performance.now(),style=p.style||'universal'
  const gardenChest=style==='universal'&&area.id==='z05'
  const a=p.x-57.6,b=p.y-(gardenChest?88.8:92.4)
  if(p.openedAt){
   const age=mini?700:now-p.openedAt
   if(age>=1280)return
   c.drawImage(chestFX.opening(art,style,age),a,b,115.2,115.2)
   if(!mini&&p.gains){
    c.save();c.globalAlpha=Math.min(1,(1280-age)/400)
    drawGains(c,p,age)
    c.restore()
   }
   return
  }
  const age=mini&&Number.isFinite(p.release)?800:now-p.release
  const time=mini?850:now-p.lockedAt
  c.drawImage(chestFX.idle(art,style,time,age,mini?1:Math.min(1,(now-(p.shake??-Infinity))/300)),a,b,115.2,115.2)
 }
 function breakJars(p){
  if(p.openedAt)return
  const {coins,potion,dart}=rollBreakableLoot(level)
  p.gains=[[art.coin,coins,'xu']]
  if(potion)p.gains.push([art.jarPotion,1,'bình máu'])
  if(dart)p.gains.push([art.jarDart,1,'phi tiêu'])
  p.openedAt=performance.now()
  selected=p
  refresh()
 }
 function paintJars(c,p,mini){
  const now=performance.now(),age=p.openedAt?now-p.openedAt:0
  const [left,ledge,w,h]=p.solid_rect
  if(!p.openedAt||!mini&&age<700){
   const frame=p.openedAt?Math.min(5,1+Math.floor(age/80)):0
   c.save()
   c.translate(p.x,p.y)
   c.scale((p.flip?-1:1)*w/86,h/57)
   if(frame)c.globalAlpha=Math.min(1,(700-age)/380)
   c.drawImage(art.jars,128*frame,0,128,128,-64,-116,128,128)
   c.restore()
  }
  if(mini)return
  if(p.openedAt&&age<1800){
   c.save()
   c.globalAlpha=Math.min(1,(1800-age)/350)
   drawGains(c,p,age)
   c.restore()
  }
  if(age>=1800||p!==selected||p.id!=='z03:jar_shop'||!p.demoStart&&!p.openedAt)return
  // H1 has a clear run-up from the shop. Stop at the side, then land on the solid top.
  const t=(p.openedAt||now)-p.demoStart,stop=left-16
  const jump=p.demoStart?clamp((t-680)/620,1):0
  let x=p.demoStart?Math.min(stop,stop-105+t*.3):stop,y=p.y
  let pose='idle',ms=0
  if(jump>0){
   x=stop+(p.x-stop)*Math.min(1,jump*1.5)
   y=ledge+h*(1-jump)-4*90*jump*(1-jump)
   if(jump<1){pose='jump';ms=jump*330}
  }else if(x<stop){pose='run';ms=t}
  if(p.openedAt){
   y=Math.min(p.y,y+.001*age*age)
   if(age<280){pose='combo';ms=109+age}
   else if(y===p.y){
    pose='run';ms=(age-280)%1000;x+=(age-280)*.18
   }
  }
  const sheet=characterArt.hoshi.sprites[pose],f=sheet.ends.findIndex(end=>end>ms)
  const [dx,dy]=sheet.pos?.[f]||[-128,pose==='jump'?-244:pose==='run'?-227:-224]
  const scale=pose==='jump' ? .36 : .44
  c.save()
  if(age>1450)c.globalAlpha=(1800-age)/350
  c.drawImage(art[pose],f%sheet.cols*256,Math.floor(f/sheet.cols)*256,256,256,x+dx*scale,y+dy*scale,256*scale,256*scale)
  c.restore()
 }
 function hitEnemy(foe,lethal=false){
  reactions.set(foe,{start:performance.now(),lethal})
  if(!reactionFrame)reactionFrame=requestAnimationFrame(tickReactions)
 }
 function tickReactions(){
  reactionFrame=0
  if(!ready||$('mapView').hidden||$('workspace').hidden){reactions.clear();return}
  scene(camera,false)
  if(reactions.size)reactionFrame=requestAnimationFrame(tickReactions)
 }
 function paintReactions(c){
  const now=performance.now()
  for(const [foe,{start,lethal}] of reactions){
   const {hurt,death}=bestiary.reactions[foe.type]
   const elapsed=(now-start)/1000,after=elapsed-hurt.frames/hurt.fps
   if(after>=0&&(!lethal||after*death.fps>=death.frames)){
    reactions.delete(foe)
    continue
   }
   if(!enabled('foes'))continue
   const {path,cols,cell,fps}=after<0?hurt:death
   const frame=Math.floor((after<0?elapsed:after)*fps)
   const scale=foe.type==='bee' ? .36 : foe.type==='hydrangea' ? .49 : foe.type==='slime' ? .48 : .5*(foe.scale||1)
   const size=cell*scale,anchor=foe.type==='bee'?225:foe.type==='hydrangea'?180:170
   c.drawImage(art[path],frame%cols*cell,Math.floor(frame/cols)*cell,cell,cell,foe.x-size/2,artY(foe)-anchor*scale,size,size)
  }
 }
 function animate(){
  if(!ready||$('mapView').hidden||$('workspace').hidden){clearInterval(timer);return}
  const fallen=points.find(p=>p.fallenAt!=null)
  if(fallen&&performance.now()-fallen.fallenAt>=(fallen.kind==='red_golem'||fallen.kind==='boss'?1000:honeyBear.deathMs)){
   delete fallen.fallenAt
   defeated.add(fallen.id)
   const chest=points.find(p=>p.requires_defeats?.includes(fallen.id))
   chest.release=-Infinity
   selected=chest
   refresh()
  }
  if(active?.type==='chest'&&performance.now()-active.release>=800&&!active.openedAt){
   const open=$('trial').querySelector('.openChest')
   if(open)open.disabled=false
  }
  if(visible.some(p=>(p.type==='chest'&&(!p.openedAt||performance.now()-p.openedAt<1400)||p.type==='bee'||p.type==='bear'||p.type==='jar'&&(p.openedAt||p.demoStart)&&performance.now()-(p.openedAt||p.demoStart)<1950)&&p.x>x-60&&p.x<x+1340&&p.y>top+y-60&&p.y<top+y+810)||
   area.id==='z05_room'&&visible.some(p=>p.profile==='golem'&&p.boss&&(p.fxKey===golemFx.slam||p.x<x+1400&&p.x>x-120))||
   area.id==='z06_cave'&&visible.some(p=>p.kind==='red_golem'&&p.x<x+1800&&p.x>x-120)||
   area.id==='z09'&&visible.some(p=>p.kind==='boss'&&p.x>x-850&&p.x<x+2130||p.x>x-100&&p.x<x+1380&&(p.type==='gate'||p.purpose==='supplies'&&p.openedAt&&performance.now()-p.openedAt<1800))||
   area.id==='z06'&&x<7470&&x+1280>6630||
   area.moving?.some(p=>allowed(p,level)&&p.movement_x[1]>=x-140&&p.movement_x[0]<=x+1420&&p.nominal_feet[1]>top+y-64&&p.nominal_feet[1]<top+y+760))scene(camera,false)
 }
 function scene(canvas,mini){
  const c=canvas.getContext('2d'),left=mini?0:x
  c.save()
  c.translate(-left,-top-(mini?0:y))
  c.fillStyle='#b3d9ee';c.fillRect(0,top,overview.width,overview.height)
  for(const layer of area.parallax){
   const [w,h]=layer.size
   for(let a=-((left*layer.motion)%w)+left;a<left+canvas.width;a+=w)c.drawImage(art[layer.texture],a,layer.y,w,h)
  }
  if(info.background){
   const bg=art[info.background]
   const drift=info.plate?Math.min(left,1460)*.92+Math.max(0,left-1460)*.44:left*.28
   c.drawImage(bg,drift,-100,mini?overview.width:bg.width,bg.height)
  }
  c.drawImage(front,0,top)
  const time=performance.now()/1000
  if(area.id==='z06')drawMill(c,art,mini?0:time,level,enabled('collision'))
  for(const log of area.moving||[]){
   if(!allowed(log,level))continue
   const [start,end]=log.movement_x,[base,height]=log.nominal_feet
   const phase=log.period_seconds?time*2*Math.PI/log.period_seconds:time
   const center=mini?base:start+(end-start)*(.5+.5*Math.sin(phase+log.phase))
   c.save()
   c.translate(log.rect?Math.round(center):center,height)
   if(log.flip)c.scale(-1,1)
   if(log.rect)c.drawImage(art[log.texture],log.rect[0]-base,log.rect[1]-height)
   else c.drawImage(art[log.texture],-76,-38,152,100)
   if(enabled('collision')){
    c.fillStyle='#ffdf68'
    c.fillRect(-log.landable_width/2,-2,log.landable_width,4)
   }
   c.restore()
  }
  if(!mini&&reactions.size)paintReactions(c)
  for(const p of visible){
   if(!mini&&reactions.has(p))continue
   const {type:t,x:a,y:b}=p
   if(t==='bear'){
    honeyBear.draw(c,art,p,mini)
   }else if(t==='bee'){
    const frame=mini?0:Math.floor(time*13)%8
    c.drawImage(art['enemies/bee-fly.png'],frame%4*256,Math.floor(frame/4)*256,256,256,a-46.08,b-81,92.16,92.16)
   }else if(area.id==='z05_room'&&p.profile==='golem'&&p.boss){
    golemFx.map(c,art,p,mini,time*1000,level,left)
   }else if(t==='red_golem'){
    camelliaFx.map(c,art,p,mini,time*1000,level)
   }else if(t==='boss'&&p.profile==='boss'){
    kingFx.map(c,art,p,mini,time*1000,level)
   }else if(p.boss&&p.texture){
    const img=art[p.texture],h=p.art_height||sunnyBosses[p.profile].height||img.height,w=img.width*h/img.height
    c.drawImage(img,a-w/2,b-h,w,h)
   }else if(t==='gate'){
    if(p.id==='west_arena_gate'||p.id==='east_arena_gate'){
     const frame=mini?0:Math.floor(time*20)%48
     c.drawImage(art[p.texture],frame%8*192,Math.floor(frame/8)*448,192,448,...p.rect)
    }else c.drawImage(art[p.texture],...p.rect)
   }else if(isEnemy(p)){
    const scale=t==='hydrangea' ? .49 : t==='slime' ? .48 : .5*(p.scale||1)
    if(p.boss){
     c.save();c.translate(2*a,0);c.scale(-1,1)
     c.shadowColor='#ffbe36';c.shadowBlur=10
    }
    c.drawImage(art['enemies/'+t+'-idle.png'],0,0,196,196,a-98*scale,artY(p)-(t==='hydrangea'?180:170)*scale,196*scale,196*scale)
    if(p.boss)c.restore()
   }else if(t==='wall'){
    const frame=p.destination?hits:p===wall&&hits?(hits===p.hits?2:1):0
    c.drawImage(art[p.textures[frame]],...p.rect)
   }
   else if(t==='trap'&&p.baked_intact){
    if(p===selected)c.drawImage(art[p.warning],...p.warning_rect)
   }
   else if(t==='trap'&&p.waves)c.drawImage(art[p.texture],0,0,168,56,a-42,b-27,84,28)
   else if(t==='trap'&&p.hazard_rect)c.drawImage(art[p.texture],...p.hazard_rect)
   else if(t==='trap')c.drawImage(art[p.texture],a-48,b-56,96,57)
   else if(t==='box'){
    if(p.purpose==='supplies'){
     c.drawImage(art[p.textures[p.openedAt?1:0]],...p.rect)
     const age=performance.now()-p.openedAt
     if(!mini&&p.openedAt&&age<1800)drawGains(c,p,age)
    }else if(p.textures)c.drawImage(art[p.textures[0]],...(p.rect||[a-27,b-58,54,60]))
    else{
     c.save()
     c.translate(a,artY(p))
     if(p.flip)c.scale(-1,1)
     c.shadowBlur=3;c.shadowColor='rgba(40,16,5,.40)';c.shadowOffsetY=2
     c.drawImage(art.box,0,0,128,128,-44.8,-85.4,89.6,89.6)
     c.restore()
    }
   }else if(t==='jar')paintJars(c,p,mini)
   else if(t==='chest')paintChest(c,p,mini)
  }
  if(enabled('collision')){
   c.fillStyle='#ff615b66'
   for(const rect of area.water||[])c.fillRect(...rect)
   for(const item of area.surfaces){
    if(!allowed(item,level)||item.type==='moving_one_way'&&area.moving?.length)continue
    const s=item.collision||item
    surface(c,s.points)
    if(s.type==='solid'){
     const base=item.bottom??area.size[1]
     c.lineTo(s.points.at(-1)[0],base);c.lineTo(s.points[0][0],base);c.closePath()
     c.fillStyle='#153b5366';c.fill()
    }
    c.lineWidth=mini?11:7;c.strokeStyle='#16232c';c.stroke()
    c.lineWidth=mini?7:3;c.strokeStyle=s.type==='solid'?'#5effda':'#ffdf68';c.stroke()
   }
   for(const p of visible){
    c.strokeStyle='#ff8c78'
    if(p.hit_rect&&!locked(p)&&!(p===wall&&hits===p.hits))c.strokeRect(...p.hit_rect)
    if(p.destination&&hits<p.hits)c.strokeRect(...p.solid_rect)
    if(p.type==='box'&&!p.textures)c.strokeRect(p.x-28,p.y-55,56,55)
    if(p.type==='jar'&&!p.openedAt)c.strokeRect(...p.solid_rect)
   }
  }
  const labels=[]
  for(const p of visible){
   const {x:a,y:b,type:t}=p,color=p.boss?'#ffb74e':kinds[t][2]
   if(!mini&&p===selected&&t!=='chest'&&t!=='jar'){
    c.strokeStyle='#fff6b9';c.lineWidth=4
    if(p.rect)c.strokeRect(...p.rect)
    else{c.beginPath();c.arc(a,b-27,46,0,Math.PI*2);c.stroke()}
    if(isEnemy(p)&&t!=='hydrangea'&&p.patrol){surface(c,[[a-p.patrol,b],[a+p.patrol,b]]);c.strokeStyle=color;c.stroke()}
    if(t==='trap'&&p.spawn_feet){
     const slope=area.surfaces.find(s=>s.id===p.surface)
     const path=slope&&p.waves?slope.points.filter(([px])=>px>=p.end_feet[0]&&px<=p.x):[p.spawn_feet,p.end_feet]
     surface(c,path);c.strokeStyle=color;c.stroke()
    }
   }
   if(!enabled('pins')||p.openedAt||p.demoStart&&p===selected){p.label=null;continue}
   const w=p.boss?(mini?136:78):mini?100:54,h=mini?68:34
   const cx=clamp(a+(p.pinOffset||0)-w/2-6,overview.width-w-12)+w/2+6
   let cy=b-(mini?126:96)-(t==='bear'?135:t==='golem'?90:t==='red_golem'?106:t==='boss'?165:p.boss?34:0)
   const conflicts=()=>labels.some(([u,v])=>Math.abs(u-cx)<w+7&&Math.abs(v-cy)<h+6)
   while(conflicts())cy-=h+7
   if(cy<top+h/2+5){
    cy=b+h/2+8
    while(conflicts())cy+=h+7
   }
   labels.push([cx,cy]);if(!mini)p.label=[cx,cy]
   c.lineWidth=mini?6:3;c.strokeStyle=color;c.fillStyle='#122523'
   surface(c,[[a,b-(cy>b?0:t==='bear'?195:t==='golem'?141:t==='red_golem'?154:t==='boss'?214:t==='jar'?p.solid_rect[3]:54)],[cx,cy]]);c.stroke()
   c.beginPath();c.roundRect(cx-w/2,cy-h/2,w,h,mini?20:10);c.fill();c.stroke()
   c.fillStyle=color;c.textAlign='center';c.textBaseline='middle'
   c.font='bold '+(mini?45:20)+'px Segoe UI, sans-serif';c.fillText(p.code,cx,cy)
  }
  c.restore()
 }
 function describe(p){
  if(p.routeReward)return (p.openedAt?'Đã mở · ':'')+sunnyReward(p,level)
  if(p.profile){
   const boss=sunnyBosses[p.profile]
   return boss.name+' · '+boss.hp[level]+' HP · '+boss.damage[level]+' sát thương · '+boss.note
  }
  if(p.requires_key||p.opened==='z08:door')return hits?'Đã mở hầm bí mật.':hasHydrangeaKey?'Đã có Chìa Khóa Cẩm Tú · Đánh cửa 1 lần.':'Cần Chìa Khóa Cẩm Tú từ Rương Vàng Golem ở Zone 05 trong lượt này.'
  if(p.type==='gate')return 'Đóng khi vào trận tại X = 1240, mở lại khi Vua Dâu gục.'
  if(p.type==='finish')return 'Mở Rương Boss rồi tương tác tại đây để hoàn thành hành trình.'
  if(p.purpose==='supplies')return p.openedAt?p.gains.map(([,n,name])=>'+'+n+' '+name).join(' · '):'2 đòn · 1–3 bình máu và 10–15 phi tiêu'
  if(p.purpose==='heal')return p.hits+' đòn · Hồi 30% HP tối đa'
  if(p.id==='z05:door')return hits===p.hits?'Vòm đã mở. Vào phòng bí mật để đấu Golem.':'Đánh vòm thêm '+(p.hits-hits)+' đòn để mở phòng bí mật.'
  if(p.rock_enemy)return level?'Dụ Golem ném đá vào vòm hoặc hạ Golem rồi đánh vòm '+p.fallback_hits+' lần.':'Đánh vòm '+p.hits+' lần để mở phòng bí mật.'
  if(p.type==='portal'&&entry.info.gameplay===sunnyGameplay){
   const guard=area.enemies.find(e=>e.id===p.defeated)
   const rule=guard&&!defeated.has(guard.id)?'Cần hạ '+pointName(entry.info,guard):p.used_shortcut?'Cần đi qua lối tắt trước':p.opened?'Cần phá cửa':''
   return (rule?rule+' · ':'')+p.target+' → ('+p.landing.join(', ')+')'
  }
  if(p.id==='rolling_log'&&!p.waves)return 'Gỗ lăn · X = '+p.trigger_x.join('–')+' · Báo trước 0,75 giây · '+(level===2?18:12)+' sát thương'
  if(p.openedAt)return p.gains.map(([,n,name])=>'+'+n+' '+name).join(' · ')
  if(p.type==='flag')return 'Đi ngang cờ để lưu điểm. Khi hồi sinh hoặc được đưa về đây, hồi đầy HP và đặt lại 20 phi tiêu.'
  if(p.destination)return hits===p.hits?'Đã mở cửa vào '+p.destination:'Đánh tường mật thêm '+(p.hits-hits)+' đòn để vào hang.'
  if(p.type==='bear')return p.name+' · '+p.hp[level]+' HP · Vung '+p.damage[level]+' · Nện '+p.slam[level]+' · 3 giọt cách nhau '+(honeyBear.gap[level]/1000).toLocaleString('vi-VN')+' s · Gọi 2 Ong Mật'
  if(p.id==='z03_room:chest')return ('Đã hạ Gấu')+' · Lần đầu '+p.coins[level]+' xu và ghi nhận bí mật · Đã có thưởng bí mật nhận '+(p.coins[level]+p.repeat_bonus)+' xu · '+p.amber_honey_chance[level]+'% nhận Mật Ong Hổ Phách mỗi lần mở'
  if(p.type==='portal'&&p.defeated)return (defeated.has(p.defeated)?'Đã mở':'Cần hạ ong trên tán thông')+' · '+p.target+' → ('+p.landing.join(', ')+')'
  if(p.type==='portal'&&wall?.destination&&p.opened)return (hits<wall.hits?'Phá tường mật · ':'')+p.target+' → ('+p.landing.join(', ')+')'
  if(p.boss)return p.name+' · '+p.hp[level]+' HP · Chạy '+p.run[level]+' px/s · Tốc độ đánh ×'+p.attack_rate[level].toLocaleString('vi-VN')+' · Hạ Boss để mở Rương Vàng.'
  if(p.style==='golden')return 'Sau khi hạ Boss · '+p.coins[level].join('–')+' xu · '+p.pinecones.join('–')+' Thông thường · '+p.golden_pinecone_chance[level]+'% nhận Thông Vàng'
  if(p.type==='hydrangea')return enemyText(p.type,level)+' · Đứng tại chỗ · Bắn hoa trong tầm 460 px'
  if(p.type==='squirrel'&&area.id.startsWith('z02'))return enemyText(p.type,level)+' · '+enemies.squirrel.rate[level]+'% nhận Thông thường · Đạn xuyên vật cản · '+(p.patrol?'Tuần tra ±'+p.patrol+' px':'Đứng tại chỗ')
  if(isEnemy(p))return enemyText(p.type,level)+(p.patrol===0?' · Đứng tại chỗ':' · Tuần tra ±'+p.patrol+' px')
  if(p.type==='portal')return (p.opened&&wall&&hits<wall.hits?'Hạ Sóc canh cửa rồi phá cửa · ':'')+p.target+' → ('+p.landing.join(', ')+')'
  if(p.type==='barrier')return 'Mặt ván Y = 431 · Chặn chạy và lướt · Có thể đứng lên xe.'
  if(p.hazard_rect&&p.type==='trap')return 'Dây gai · '+(p.damage??14)+' sát thương · '+(area.id==='z04'&&p.id==='thorn_vine'?'Nhảy lên dốc hoa để tránh gai':'Nhảy qua vùng gai')
  if(p.type==='trap'&&p.waves){
   const rule=p.waves[keys[level]]
   return 'Gỗ lăn · '+rule.count.join('–')+' thanh · '+rule.gap_ms.map(ms=>(ms/1000).toFixed(2).replace('.',',')).join('–')+' s · '+rule.speed_pct+'% tốc độ · '+rule.damage+' sát thương'
  }
  if(p.type==='wall')return locked(p)?'Hạ Sóc Nâu canh cửa trước khi phá cửa.':hits===p.hits?'Cửa đã mở. Có thể vào kho.':(p.hits-hits)+' đòn nữa để mở cửa.'
  if(p.type==='box'||p.type==='jar')return (p.type==='jar'?'Chặn đường · Đứng lên được · ':'')+p.hits+' đòn · '+(p.textures?(2+level)+' xu':boxCoins[level].join('–')+' xu · '+chances[level]+'% rơi bình hồi 30% HP · '+dartChances[level]+'% rơi 1 phi tiêu')
  return (p.opened?'Sau khi phá cửa · ':'')+(p.textures?10+8*level:chestCoins[level].join('–'))+' xu'+(p.opened&&p.textures?' · Thêm 18 xu nếu đã có thưởng bí mật':'')
 }
 function draw(){
  if(!ready)return
  x=Math.round(clamp(x,overview.width-1280));y=Math.round(clamp(y,overview.height-720))
  Object.assign($('frame').style,{width:128000/overview.width+'%',height:72000/overview.height+'%',left:x*100/overview.width+'%',top:y*100/overview.height+'%'})
  $('position').textContent='X '+x+' – '+(x+1280)+'   ·   Y '+(y+top)+' – '+(y+top+720)
  const distance=s=>Math.hypot(s[1]-640-x,s[2]===undefined?0:s[2]-top-y)
  const nearest=stops.reduce((best,s)=>distance(s)<distance(best)?s:best)
  Array.from($('stops').children).forEach((b,i)=>press(b,stops[i]===nearest))
  for(const b of $('list').children)press(b,b.point===selected)
  $('hint').textContent=selected?selected.id+'  ·  '+describe(selected):enabled('collision')?'Xanh ngọc · Sàn đặc     Vàng · Một chiều     Đỏ · '+(info.collisionNote||'Thùng, hũ đặc hoặc vùng đánh cửa'):'Chọn một điểm trên bản đồ hoặc trong danh sách để xem thông số.'
  if(selected?.type==='portal'&&info.links?.[selected.id]&&(selected.opened!=='z08:door'||hits)){
   const destination=info.links[selected.id]
   const index=entry.areas.findIndex(a=>a.id===selected.target)
   $('hint').append('  ',button(selected.name,()=>{
    if(index>=0)$('areas').children[index].click()
    else location.hash=destination
   }))
  }
  if(selected&&isEnemy(selected)&&!selected.boss){
   $('hint').append('  ',button('Đánh thử',()=>hitEnemy(selected)))
  }
  const targets=visible.filter(p=>(p.boss||p.requires_defeats||p.requires_key||p.purpose==='supplies'||(p.type==='jar'||p.routeReward)&&p===selected)&&p.x>=x&&p.x<=x+1280&&(!info.upperStops||p.y>=top+y&&p.y<=top+y+720))
  const target=selected?.opened==='z08:door'?wall:targets.includes(selected)?selected:targets.sort((a,b)=>Math.abs(a.x-x-640)-Math.abs(b.x-x-640))[0]
  if(active!==target){active=target;showTrial(target)}
  for(const b of $('guardTargets').querySelectorAll('button'))press(b,b.point===target)
  scene(camera,false)
 }
 function focus(p){
  selected=p;x=p.id==='z03_room:chest'?stops[0][1]-640:p.x-640;y=p.y-top-410;draw()
  const b=Array.from($('list').children).find(b=>b.point===p)
  if(b)$('list').scrollTop=b.offsetTop-$('list').clientHeight/2+b.offsetHeight/2
 }
 function list(){
  const needle=$('search').value.trim().toLowerCase()
  const results=visible.filter(p=>[p.code,p.id,p.name,kinds[p.type][1]].join(' ').toLowerCase().includes(needle))
  $('counter').textContent=results.length+' điểm'
  $('list').replaceChildren()
  for(const p of results){
   const b=button('',()=>focus(p))
   b.point=p;b.style.setProperty('--tag',kinds[p.type][2]);b.title=describe(p)
   b.innerHTML='<i>'+p.code+'</i><span>'+p.name+'<small>'+(p.profile&&p.boss?'Boss':kinds[p.type][1])+' · '+p.x+', '+p.y+'</small></span>'
   press(b,p===selected);$('list').append(b)
  }
  if(!results.length)$('list').textContent='Không có điểm phù hợp.'
 }
 function showTrial(target){
  const bar=$('trial')
  bar.hidden=!target
  if(!target)return
  if(target.purpose==='supplies'){
   bar.replaceChildren(target.name)
   if(target.openedAt){
    bar.append(describe(target),button('Thử lại',()=>{target.openedAt=0;target.strikes=0;refresh()}))
   }else{
    bar.append(button('Đánh thùng · '+(target.strikes||0)+'/'+target.hits,()=>{
     target.strikes=(target.strikes||0)+1
     if(target.strikes===target.hits){
      target.gains=[[art.jarPotion,1+Math.floor(Math.random()*3),'bình máu'],[art.jarDart,10+Math.floor(Math.random()*6),'phi tiêu']]
      target.openedAt=performance.now()
     }
     selected=target;refresh()
    }))
   }
   return
  }
  if(target.type==='jar'){
   bar.replaceChildren(target.name)
   if(target.openedAt){
    bar.append(describe(target),button('Thử lại',()=>{
     target.openedAt=0;target.demoStart=0;refresh()
    }))
   }else{
    if(target.id==='z03:jar_shop')bar.append(button('Chạy và nhảy lên hũ',()=>{
     target.demoStart=performance.now();draw()
    }))
    bar.append(button('Phá hũ · 1 đòn',()=>breakJars(target)))
   }
   return
  }
  const boss=target.boss?target:null
  if(boss)target=points.find(p=>p.type==='chest'&&p.requires_defeats?.includes(boss.id))
  const ids=guardIds(target,area,level)
  bar.replaceChildren(boss?boss.name:target.name)
  if(boss?.profile==='boss'&&boss.fallenAt==null){
   for(const index of [2,3,4])bar.append(button(kingFx.clips[index][0],()=>{
    boss.fxKey=index;boss.fxStart=performance.now();x=boss.x-640;draw()
   }))
  }
  if(boss?.profile==='red_golem'&&boss.fallenAt==null){
   const range=document.createElement('select')
   range.setAttribute('aria-label','Khoảng cách đến Hoshi khi giậm đất hoặc húc vai')
   for(const distance of [165,320,500])range.add(new Option('Hoshi · '+distance+' px',distance))
   range.value='320';bar.append(range)
   for(const clip of camelliaFx.attacks.slice(0,level+1)){
    bar.append(button(clip[0],()=>{
     boss.fxTiming=camelliaFx.timing(clip,level,+range.value)
     boss.fxKey=clip[1];boss.fxStart=performance.now();draw()
    }))
   }
  }
  if(area.id==='z05_room'&&boss?.profile==='golem'){
   for(const [name,key] of golemFx.clips.slice(2,4)){
    bar.append(button(name,()=>{boss.fxKey=key;boss.fxStart=performance.now();boss.exited=new Set();draw()}))
   }
  }
  if(boss&&boss.kind==='bear'&&boss.fallenAt==null){
   if(level){
    for(const [key,label] of [['near','Áp sát'],['far','Ở xa'],['approach','Chạy tới']]){
     const option=button(label,()=>{boss.scenario=key;boss.start=performance.now();refresh()})
     press(option,boss.scenario===key);bar.append(option)
    }
   }
   if(level===2){
    const low=button('HP < 50%',()=>{boss.low=!boss.low;boss.start=performance.now();refresh()})
    press(low,boss.low);bar.append(low)
   }
  }
  for(const id of ids){
   const foe=points.find(p=>p.id===id)
   const bear=foe.kind==='bear'
   const b=button((defeated.has(id)?'✓ ':'Hạ ')+(bear?'':foe.code+' · ')+guardName(foe,entry.info),()=>{
    if(bear||foe.kind==='red_golem'||foe.kind==='boss'){
     foe.fallenAt=performance.now()
     selected=foe;x=foe.x-640;refresh()
     return
    }
    if(!foe.boss)hitEnemy(foe,true)
    defeated.add(id)
    if(target.type==='chest'&&!locked(target))target.release=boss?-Infinity:performance.now()
    selected=target;x=target.x-640;y=target.y-top-410;refresh()
   })
   b.disabled=defeated.has(id)||foe.fallenAt!=null;bar.append(b)
   if(bear){
    const link=document.createElement('a')
    link.href='#bestiary/bear';link.textContent='Xem chiêu + FX →'
    bar.append(link)
   }else if(foe.profile==='golem'||foe.profile==='red_golem'||foe.profile==='boss'){
    const link=document.createElement('a')
    link.href='#bestiary/'+foe.profile;link.textContent='Xem hoạt ảnh và FX →'
    bar.append(link)
   }
  }
  if(target.type==='wall'){
   if(hits<target.hits){
    const strike=button('Đánh cửa · '+hits+'/'+target.hits,()=>{
     hits++;selected=target;refresh()
    })
    strike.disabled=locked(target)||!!target.requires_key&&!hasHydrangeaKey;bar.append(strike)
    if(target.requires_key&&!hasHydrangeaKey)bar.append(button('Lấy chìa ở Zone 05 →',()=>{location.hash='dalat/sunny/05-nha-kinh-phap/z05_room'}))
   }else{
    const portal=area.portals.find(p=>p.opened===target.id)
    const index=entry.areas.findIndex(a=>a.id===portal.target)
    bar.append(button(target.requires_key?'Vào hầm bí mật →':target.id==='z05:door'?'Vào phòng bí mật →':target.destination?'Vào hang →':'Vào kho →',()=>$('areas').children[index].click()))
   }
  }else if(!boss){
   let repeat
   if(target.amber_honey_chance||target.run_key==='hydrangea-key'||target.profile==='red_golem'){
    const label=document.createElement('label')
    repeat=document.createElement('input');repeat.type='checkbox'
    label.append(repeat,' Đã nhận thưởng bí mật');bar.append(label)
    repeat.checked=!!target.repeat;repeat.disabled=!!target.openedAt
   }
   const open=button('Mở rương',()=>{
    if(locked(target)||performance.now()-target.release<800||target.openedAt)return
    target.repeat=!!repeat?.checked
    if(target.run_key==='hydrangea-key')hasHydrangeaKey=true
    if(!target.routeReward||target.id==='boss'||target.coin_range||target.profile==='golem'||target.profile==='red_golem')target.gains=rewardFor(target,target.repeat)
    target.openedAt=performance.now();selected=target;refresh()
   })
   open.disabled=locked(target)||!!target.openedAt||performance.now()-target.release<800
   open.className='openChest'
   bar.append(open)
  }
  bar.append(button('Thử lại',()=>{
   for(const id of ids){
    defeated.delete(id)
    reactions.delete(points.find(p=>p.id===id))
   }
   if(target.run_key==='hydrangea-key')hasHydrangeaKey=false
   if(target.type==='wall')hits=0
   else{target.release=ids.length?Infinity:-Infinity;target.openedAt=0;target.lockedAt=performance.now()}
   for(const p of points)if(p.kind==='red_golem'||p.kind==='boss'){delete p.fallenAt;delete p.fxKey;delete p.fxTiming;delete p.fxStart}
  for(const p of points)if(p.kind==='bear'){delete p.fallenAt;p.start=performance.now()}
   selected=boss||points.find(p=>p.boss&&ids.includes(p.id))||target;refresh()
  }))
 }
 function refresh(){
  if(!ready)return
  active=null
  const current=points.filter(p=>allowed(p,level))
  const counts={}
  for(const p of current){
   if(p.boss){p.code='BOSS';continue}
   const prefix=kinds[p.type][0]
   counts[prefix]=(counts[prefix]||0)+1
   p.code=prefix+counts[prefix]
  }
  visible=current.filter(p=>!defeated.has(p.id)&&!((p.style==='golden'||p.style==='boss')&&locked(p))&&!(p.type==='gate'&&defeated.has('z09:dalat_strawberry_king'))&&(isEnemy(p)?enabled('foes'):!['chest','box','jar'].includes(p.type)||enabled('items')))
  if(!visible.includes(selected))selected=null
  const targets=$('guardTargets')
  targets.replaceChildren(entry.info.gameplay?'Thử tương tác':'Nhóm canh')
  for(const p of visible.filter(p=>p.type==='jar'||p.purpose==='supplies'||p.boss||p.requires_defeats||p.requires_key)){
   const link=button(p.code+' · '+p.name,()=>focus(p))
   link.point=p;targets.append(link)
  }
  targets.hidden=!targets.childElementCount
  list();scene(overview,true);draw()
 }
 async function open(zone,location,pointId){
  const token=++version,changed=area!==location
  entry=zone;area=location;info=entry.info.areas[area.id]
  stops=level&&info.upperStops?info.stops.concat(info.upperStops):info.stops
  clearInterval(timer)
  reactions.clear()
  defeated.clear();hits=0;$('trial').hidden=$('guardTargets').hidden=true
  const nextTop=(!level?area.easy_camera_top:undefined)??area.camera_top??-80
  if(changed||top!==nextTop){
   if(changed){
    ready=false;selected=null;x=area.id==='z03_room'?stops[0][1]-640:0;y=(stops[0][2]??nextTop)-nextTop
    $('search').value='';$('list').replaceChildren();$('hint').textContent='Đang tải cảnh…'
   }else{
    y+=top-nextTop
    if(y<0)y=-nextTop
   }
   top=nextTop
   overview.width=area.size[0];overview.height=area.size[1]-top
   camera.getContext('2d').clearRect(0,0,1280,720)
   $('stops').replaceChildren(...stops.map(([name,center,atY])=>button(name,()=>{selected=null;x=center-640;y=atY===undefined?(center<1600?0:100):atY-top;draw()})))
   $('size').textContent=(info.upperStops?[overview.width,overview.height]:area.size).join(' × ')+' px  ·  '+area.id
   $('legend').textContent=info.note+(level&&info.upperNote?info.upperNote:'')
  }
  if(changed){
   const boss=area.enemies.find(p=>p.boss&&p.preview)
   if(boss){
    const link=document.createElement('a')
    link.href=entry.path+boss.preview;link.target='_blank';link.textContent='Thử Boss và mở rương ↗'
    link.onclick=()=>{link.hash=keys[level]}
    $('legend').append('  ·  ',link)
   }
   for(const trap of area.traps){
    if(!trap.preview)continue
    const link=document.createElement('a')
    link.href=entry.path+trap.preview;link.target='_blank'
    if(trap.waves)link.onclick=()=>{link.hash=keys[level]}
    link.textContent='Xem hoạt ảnh · '+entry.info.names[trap.id]+' ↗'
    $('legend').append('  ·  ',link)
   }
   points=[]
   function add(row,type,coords){
    points.push({...row,type,x:coords[0],y:coords[1],name:pointName(entry.info,row)})
   }
   for(const p of [...area.enemies,...area.objects,...(area.marks||[]),...(info.marks||[])])add(p,p.kind,p.feet)
   for(const p of area.chests){
    const owner=area.enemies.find(e=>e.boss&&p.requires_defeats?.includes(e.id))
    add(p,'chest',owner?owner.feet:p.feet)
   }
   for(const p of area.portals)add(p,'portal',p.at)
   for(const p of area.traps){
    const trap={...p,levels:p.active_difficulties}
    if(p.hazard_rect)trap.rect=trap.hit_rect=p.hazard_rect
    add(trap,'trap',p.spawn_feet||p.feet)
   }
   points.sort((a,b)=>a.x-b.x)
  }
  wall=points.find(p=>p.type==='wall'&&(p.requires_defeats||p.requires_key)&&allowed(p,level))
  for(const p of points)if(p.type==='jar'){p.openedAt=0;p.demoStart=0}
  for(const p of points)if(p.purpose==='supplies'){p.openedAt=0;p.strikes=0}
  for(const p of points)if(p.type==='chest'){
   p.lockedAt=performance.now();p.release=guardIds(p,area,level).length?Infinity:-Infinity;p.openedAt=0
  }
  if(!ready){
   const files={}
   function include(file){if(file)files[file]=entry.path+file}
   include(info.background);include(info.plate);include(info.easyPlate)
   if(area.chests.some(p=>p.profile==='golem'))files.crystalHydrangea=golemDrops+'crystal-hydrangea-128.png'
   if(area.id==='z05_room'){
    files.hydrangeaKey=golemDrops+'hydrangea-key-128.png'
    include(golemFx.sheet)
    for(const key of [golemFx.slam,golemFx.rock])include('bosses/'+key+'.png')
   }
   if(area.id==='z06'){
    include('background/datanla-watercolor-v2.png');include('background/extension.png')
    for(const file of ['wheel','spray','ledge'])include('scenery/'+file+'.png')
   }
   if(area.id==='z09'){
    files.kingSlime=kingFx.slime()
    files.kingEffects=entry.path+'bosses/'+kingFx.effects
    files.kingMagic=entry.path+'bosses/'+kingFx.magic
    for(const index of [0,2,3,4,6])include(kingFx.file(index))
    include(kingFx.fragment);include(kingFx.crown)
   }
   if(area.id==='z06_cave'){
    include(camelliaFx.mask)
    files.camelliaRun=characterArt.hoshi.sprites.run.src
    files.camelliaIdle=characterArt.hoshi.sprites.idle.src
    include(camelliaFx.sheet);include(camelliaFx.fragment);include('drops/flower-stone-core-128.png')
    include('bosses/camellia-death.png')
    for(const [,key] of camelliaFx.attacks)include('bosses/'+key+'.png')
   }
   for(const trap of area.traps)if(trap.baked_intact)include(trap.warning)
   for(const log of area.moving||[])include(log.texture)
   for(const p of [...area.parallax,...area.props,...points])include(p.texture||p.textures?.[0])
   for(const p of area.objects)if(p.requires_defeats||p.requires_key||p.purpose==='supplies')p.textures.forEach(include)
   for(const p of area.enemies){
    if(p.profile&&p.texture)continue
    if(p.kind==='bear'){
     Object.assign(files,honeyBear.mapFiles)
    }else if(p.kind==='hydrangea'){
     files['enemies/hydrangea-idle.png']=bestiary.hydrangeaBase+'hydrangea-idle.png'
    }else include(p.kind==='bee'?'enemies/bee-fly.png':'enemies/'+p.kind+'-idle.png')
    if(!p.boss){
     for(const {path} of Object.values(bestiary.reactions[p.kind])){
      files[path]=path
     }
    }
   }
   if(area.surfaces.some(s=>s.id==='pine_slope'))for(const name of ['pine-hill-refer-soil','pine-hill-refer-shoulder','pine-hill-refer-grass','pine-cliff-refer-edge'])include('tileset/'+name+'.png')
   if(entry.info.kit.length){
    if(entry.info.kit.includes(7))files.box='shared/items/'+commonBoxAtlas+'.png'
    if(area.objects.some(p=>p.kind==='jar'||p.purpose==='supplies')){
     files.jarPotion='shared/items/Healing-Items-Atlas-128.png'
     files.jarDart='shared/items/shuriken-128x128.png'
    }
    if(area.objects.some(p=>p.kind==='jar')){
     files.jars='shared/items/honey_jars_6f_128.png'
     for(const key of ['idle','run','jump','combo'])files[key]=characterArt.hoshi.sprites[key].src
    }
    files.coin='shared/items/coin-star.png'
    if(area.chests.some(p=>p.pinecones)){
     files.cone=entry.path+'drops/pinecone-128.png'
     files.goldenCone=entry.path+'drops/golden-pinecone-128.png'
    }
    if(area.chests.some(p=>p.amber_honey_chance))files.amber='shared/items/amber-honey-128.png'
    if(area.chests.length)for(const file of chestFX.files)files[file]='shared/items/'+file+'.png'
    for(const p of area.chests){
     const style=p.style||'universal'
     files[style+'_idle_192']='shared/items/'+style+'_idle_192.png'
     const sheet=style==='universal'?'universal_open_192':'chests_v4_6x8f_192'
     files[sheet]='shared/items/'+sheet+'.png'
    }
   }
   const images={}
   await Promise.all(Object.entries(files).map(async([key,src])=>{
    const img=images[key]=new Image();img.src=src
    try{await img.decode()}catch{if(token===version)throw Error('Không tải được '+src)}
   }))
   if(token!==version)return
   if(area.id==='z06_cave'){
    for(const clip of camelliaFx.clips){
     const file='bosses/'+clip[1]+'.png'
     if(images[file])images[file]=camelliaFx.cut(images[file],images[camelliaFx.mask],clip)
    }
    delete images[camelliaFx.mask]
   }
   art=images;ready=true
  }
  for(const p of points)if(p.kind==='red_golem'||p.kind==='boss'){delete p.fallenAt;delete p.fxKey;delete p.fxTiming;delete p.fxStart}
  for(const p of points)if(p.kind==='bear'){delete p.fallenAt;p.start=performance.now();p.scenario='near';p.low=false}
  backdrop();refresh()
  if(area.chests.length||area.moving?.length||area.enemies.some(p=>p.kind==='bee'))timer=setInterval(animate,50)
  if(pointId){
   const point=visible.find(p=>p.id===pointId)||visible.find(p=>p.boss&&area.chests.some(chest=>chest.id===pointId&&chest.requires_defeats?.includes(p.id)))
   if(point)focus(point)
  }
 }
 for(const id of ['foes','items','pins','collision'])$(id).onclick=()=>{press($(id),!enabled(id));refresh()}
 $('search').oninput=list
 for(const el of [overview,camera]){
  function move(e){
   if(!ready||!drag||drag.id!==e.pointerId)return
   const r=el.getBoundingClientRect()
   selected=null
   if(el===overview){x=(e.clientX-r.left)*overview.width/r.width-640;y=(e.clientY-r.top)*overview.height/r.height-360}
   else{x=drag.x-(e.clientX-drag.mx)*1280/r.width;y=drag.y-(e.clientY-drag.my)*720/r.height}
   draw()
  }
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag={x,y,mx:e.clientX,my:e.clientY,id:e.pointerId};if(el===overview)move(e)}
  el.onpointermove=move
  el.onpointerup=e=>{
   if(!ready||!drag||el===overview||Math.hypot(e.clientX-drag.mx,e.clientY-drag.my)>5)return
   const r=el.getBoundingClientRect(),a=x+(e.clientX-r.left)*1280/r.width,b=y+top+(e.clientY-r.top)*720/r.height
   const jar=visible.find(p=>p.type==='jar'&&!p.openedAt&&a>=p.solid_rect[0]&&a<=p.solid_rect[0]+p.solid_rect[2]&&b>=p.solid_rect[1]&&b<=p.y)
   if(jar){breakJars(jar);return}
   const hit=visible.find(p=>enabled('pins')&&p.label&&Math.abs(p.label[0]-a)<28&&Math.abs(p.label[1]-b)<18)
    ||visible.find(p=>p.kind==='bear'||p.boss&&p.texture?Math.abs(p.x-a)<82&&b>=p.y-186&&b<=p.y:p.type!=='jar'&&Math.abs(p.x-a)<30&&b>=p.y-55&&b<=p.y)
    ||visible.find(p=>p.rect&&a>=p.rect[0]&&a<=p.rect[0]+p.rect[2]&&b>=p.rect[1]&&b<=p.rect[1]+p.rect[3])
   if(hit?.type==='chest'&&locked(hit))hit.shake=performance.now()
   if(hit&&isEnemy(hit)&&!hit.boss){
    selected=hit;hitEnemy(hit);draw()
   }else if(hit)focus(hit)
  }
  el.onlostpointercapture=()=>drag=null
 }
 camera.onkeydown=e=>{
  const step={ArrowLeft:[-100,0],ArrowRight:[100,0],ArrowUp:[0,-80],ArrowDown:[0,80]}[e.key]
  if(step){e.preventDefault();selected=null;x+=step[0];y+=step[1];draw()}
 }
 return {open}
})()
