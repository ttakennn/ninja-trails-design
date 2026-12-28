const bestiary=(()=>{
 const zones=Object.values(registry).filter(z=>z.map==='dalat/sunny')
 const [station,hill,farm,garden]=zones
 const quakePath=hill.path+'bosses/dia-chan-duoi-soc/'
 const root=$('bestiary')
 // Tên, PNG, số cột, số khung, FPS gốc, kích thước ô.
 const squirrel=[
  ['Đứng chờ','squirrel-idle',4,8,9],['Chạy','squirrel-run',4,8,13],['Ném hạt','squirrel-attack',5,10,13],
  ['Hạt thông','pinecone',4,8,12],['Trúng đòn','squirrel-hurt',3,6,13],['Gục ngã','squirrel-death',4,8,12]
 ]
 const profiles={
  slime:{name:'Bé Dâu',kind:'slime',base:station.path+'enemies/',note:'Slime Dâu nhảy ngang về phía nhân vật. Ở Ga Đà Lạt, mỗi lần trúng đòn Bé Dâu lùi 1 px.',
   clips:[['Đứng chờ','slime-idle',4,8,8],['Nhảy tấn công','slime-jump',4,8,12],['Trúng đòn','slime-hurt',3,6,13],['Gục ngã','slime-death',4,8,13]],
   loot:[['Trái Dâu',station.path+'drops/strawberry.png']]},
  squirrel:{name:'Sóc Nâu',kind:'squirrel',base:hill.path+'enemies/',clips:squirrel,
   note:'Sóc ném hạt thông từ xa. Ở Đồi thông, hạt bay xuyên vật cản. Sóc trên cành đầu dốc chỉ xuất hiện ở mức Khó.',
   loot:[['Thông thường',hill.path+'drops/pinecone-128.png']]},
  bee:{name:'Ong Mật',kind:'bee',base:farm.path+'enemies/',note:'Ong thường ở trại mật và trên tán thông. Ở mức Dễ, ong lao đốt. Từ Trung bình, ong luân phiên lao đốt và bắn mật.',
   clips:[['Bay','bee-fly',4,8,13,256],['Lao đốt','bee-dash',4,8,13,256],['Bắn mật','bee-attack',3,6,12,256],['Đạn mật','honey',4,4,12,256],['Trúng đòn','bee-hurt',4,4,12,256],['Gục ngã','bee-death',3,6,12,256]],
   loot:[['Bình Mật Ong',farm.path+'drops/honey-jar.png']]},
  hydrangea:{name:'Hoa Cẩm Tú Cầu',kind:'hydrangea',base:'shared/enemies/',
   note:'Hoa đứng tại chỗ và bắn về phía nhân vật trong tầm 460 px. Ở Zone 04, Hoa canh bờ phải hố đầu từ Trung bình và đỉnh dốc hoa ở mức Khó.',
   clips:[['Đứng chờ','hydrangea-idle',4,8,8],['Bắn hoa','hydrangea-attack',4,8,12],['Đạn hoa','flower',4,8,12,128,64],['Trúng đòn','hydrangea-hurt',3,6,13],['Gục ngã','hydrangea-death',5,10,14]],
   loot:[['Bông Cẩm Tú Cầu',garden.path+'drops/hydrangea-128.png']]},
  bear:{name:'Gấu Mật Rừng',kind:'bear',boss:true,base:honeyBear.path,clips:honeyBear.clips,
   loot:[['Xu Sao','shared/items/coin-star.png'],['Mật Ong Hổ Phách','shared/items/amber-honey-128.png']],
   note:'Dễ báo trước cú vung. Từ Trung bình, Gấu vung hũ khi ở gần, gọi hai ong khi đối thủ nhảy hoặc ở xa và xen kẽ nện hũ. Mỗi giọt mật nhắm vị trí nhân vật lúc rơi. Mức Khó đón hướng di chuyển và nghỉ 0,45 giây giữa các chiêu khi dưới 50% HP.'},
  guardian:{name:'Sóc Nâu Boss',kind:'squirrel',boss:true,base:hill.path+'enemies/',
   note:'Canh Kho dưới rễ ở Zone 02. Sóc ném hai hạt liên tiếp và ưu tiên Địa Chấn khi mục tiêu ở gần trên sàn. Mức Khó đón hướng di chuyển. Khi còn dưới 50% HP ở mức Khó, Boss nghỉ ngắn hơn 25% sau cặp ném và tạo thêm một đợt sóng sau 0,85 giây.',
   clips:[...squirrel,['Địa Chấn Đuôi Sóc','soc-nau-30f',6,30,0,384],['Tích lực','tich-luc',4,4,12,384],['Nện đất','nen-dat',4,4,12,384],['Sóng rễ cây','song-re-cay',4,4,12,384]]}
 }
 profiles.guardian.loot=[...profiles.squirrel.loot,['Thông Vàng',hill.path+'drops/golden-pinecone-128.png']]
 for(const [id,boss] of Object.entries(sunnyBosses)){
  const key=boss.file.split('/').at(-1).replace('.png','')
  profiles[id]={...boss,kind:id,boss:true,routeBoss:id,still:true,
   base:registry['dalat/sunny/'+boss.zone].path+'bosses/',
   clips:[['Tư thế trong game',key,1,1,1]]}
 }
 profiles.boss.still=false
 profiles.boss.clips=kingFx.clips
 profiles.red_golem.still=false
 profiles.red_golem.clips=camelliaFx.clips
 profiles.golem.still=false
 profiles.golem.clips=golemFx.clips
 const golemNotes={
  'Golem-idle_v1':'Mắt hổ phách sáng nhẹ theo nhịp thở. Phấn hoa tím lượn sát cụm hoa trên vai rồi tan.',
  'Golem-walk_v1':'Mỗi bước chân nặng làm bật vài hạt đất và lá rêu. Giữ bụi thấp dưới mắt cá để thấy rõ hai chân.',
  'Golem-attack_v1':'Từ F14, hai sóng tím lan sát sàn đến khi ra khỏi camera. Nhảy khi sóng đến gần. Mỗi cú đập chỉ gây sát thương một lần.',
  'Golem-attack_v2':'Đá rời tay ở F20 và xoay theo đường bay. Khi chạm đất, đá tách thành ba mảnh và một quầng bụi nhỏ.',
  'Golem-attack_v3':'Tại F16, một cung sáng vàng ngắn ôm sát nắm đấm, kèm vài cánh tím bật về phía trước. Đây là động tác xem thử, chưa gây sát thương trong game.'
 }
 const ids=Object.keys(profiles)
 const categories={enemies:'Quái',bosses:'Boss'}
 const category=id=>profiles[id].boss?'bosses':'enemies'
 const cards=ids.map(id=>({kind:category(id),profile:id,file:profiles[id].name,source:'Hồ sơ · '+id}))
 const isFxClip=clip=>honeyBear.effects.includes(clip)||['tich-luc','nen-dat','song-re-cay','honey','pinecone','flower'].includes(clip[1])
 const sheets=[]
 const reactions={}
 for(const id of ids){
  const p=profiles[id]
  for(const clip of p.clips){
   const path=source(p,clip)
   if(!p.boss&&/-(hurt|death)$/.test(clip[1])){
    const [,key,cols,frames,fps,cell=196]=clip
    const action=key.split('-').at(-1)
    reactions[id]??={}
    reactions[id][action]={path,cols,frames,cell,fps:action==='hurt'?fps*2:fps}
   }
   if(sheets.some(s=>s.path===path))continue
   const kind=isFxClip(clip)?'fx':'atlas'
   sheets.push({kind,path,file:clip[1]+'.png',source:p.name+' · '+clip[0],profile:id,clip:clip[1]})
  }
 }
 for(const file of ['hoshi-ultimate.png','star-nova.png'])sheets.push({kind:'fx',path:quakePath+file,file,source:'Hoshi · Chiêu cuối đối đầu Địa Chấn'})
 function source(profile,clip){
  if(clip[1].startsWith('hydrangea-'))return garden.path+'enemies/'+clip[1]+'.png'
  const base=profile===profiles.guardian&&clip[5]===384?quakePath:clip[1]==='honey'?'shared/enemies/':profile.base
  return base+clip[1]+'.png'
 }
 function portrait(p){
  const clip=p.clips[0]
  if(p===profiles.red_golem)return '<span class="beastPortrait" style="background-image:url('+source(p,clip)+');background-size:300% auto;mask-image:linear-gradient(black,black),url('+p.base+'camellia-openings.svg);mask-size:100% 100%,400% 1400%;mask-composite:exclude"></span>'
  if(p===profiles.golem)return '<span class="beastPortrait" style="background-image:url('+p.base+'Golem-cam-tu-cau.png);background-size:contain;background-position:center"></span>'
  if(p.still)return '<span class="beastPortrait" style="background-image:url('+source(p,clip)+');background-size:contain;background-position:center"></span>'
  return '<span class="beastPortrait" style="background-image:url('+source(p,clip)+');background-size:'+clip[2]*100+'% auto"></span>'
 }
 function link(file){
  const id=file.profile
  if(!id)return
  const p=profiles[id],a=document.createElement('a')
  a.className='asset beastLink'
  a.href='#bestiary/'+id+(file.clip?'/'+file.clip:'')
  a.title='Hồ sơ '+p.name
  a.innerHTML=(file.clip?'<img loading="lazy" src="'+file.path+'" alt="">':portrait(p))+'<strong>'+p.name+'</strong><small>'+(file.clip?file.file:'Xem hồ sơ')+'</small>'
  return a
 }
 function count(z,p,i){
  return z.areas.filter(a=>allowed(a,i)).reduce((sum,a)=>sum+a.enemies.filter(e=>e.kind===p.kind&&!!e.boss===!!p.boss&&allowed(e,i)).length,0)
 }
 function rewards(z,p,i){
  const stats=enemies[p.kind],damage=stats?.damage[i]
  if(p.routeBoss)return {hp:p.hp[i],damage:p.damage[i],coins:p.kind==='boss'?p.coins[i].join('–'):10+8*i}
  if(z.number==='06'&&p.kind==='bee')return {hp:stats.hp[i],damage,coins:0,normal:'0%',rare:0}
  if(p.boss){
   const room=z.areas.find(a=>a.enemies.some(e=>e.boss&&e.kind===p.kind))
   const guard=room.enemies.find(e=>e.boss&&e.kind===p.kind)
   const chest=room.chests.find(c=>c.requires_defeats?.includes(guard.id))
   if(p===profiles.bear)return {hp:guard.hp[i],damage:guard.damage[i],slam:guard.slam[i],rest:guard.rest[i],coins:chest.coins[i],repeat:chest.coins[i]+chest.repeat_bonus,rare:chest.amber_honey_chance[i]}
   return {hp:guard.hp[i],damage,quake:[0,16,21][i],coins:chest.coins[i].join('–'),
    normal:'100% · '+chest.pinecones.join('–')+' quả',rare:chest.golden_pinecone_chance[i]}
  }
  const rate=(stats.rate||[55,65,75])[i]
  return {hp:stats.hp[i],damage,coins:(2+i)+'–'+(4+i),
   firstGuaranteed:!(z===hill&&p.kind==='squirrel'),normal:rate+'%',rare:0}
 }
 function zoneCards(z){
  const roster=[...z.info.enemyTypes,...ids.filter(id=>profiles[id].boss)]
   .map(id=>({id,n:count(z,profiles[id],level)})).filter(item=>item.n)
  function card({id,n}){
   const p=profiles[id],r=rewards(z,p,level)
   const detail={
    slime:'Nhảy ngang '+[206,230,252][level]+' px/s · Báo đòn '+['0,57','0,49','0,41'][level]+' s',
    squirrel:z===hill?'Ném hạt thông xuyên vật cản':'Ném hạt thông từ xa',
    hydrangea:'Đứng tại chỗ · Bắn hoa trong tầm 460 px',
    bee:level?'Luân phiên lao đốt và bắn mật':'Lao đốt',
    bear:'Hang mật · Nện '+r.slam+' sát thương · 3 lượt mật rơi · Gọi 2 Ong Mật',
    guardian:'Kho dưới rễ · Địa Chấn gây '+r.quake+' sát thương'
   }[id]
   const normal=id==='bear'?'Lần đầu '+r.coins+' xu · Đã có bí mật '+r.repeat+' xu':(r.firstGuaranteed?'Lần đầu 100% · Sau đó ':'')+r.normal
   const chance=rate=>rate?rate+'% mỗi lần mở':'Không rơi'
   let items
   if(id==='boss')items=[
    ['Mảnh Vương Miện Dâu',z.path+kingFx.fragment,chance(p.fragmentChance[level])],
    ['Vương Miện Vua Dâu',z.path+kingFx.crown,chance(p.crownChance[level])]
   ]
   else if(id==='red_golem')items=[
    ['Lõi Đá Hoa',z.path+'drops/flower-stone-core-128.png','1 lõi lần đầu · Lần sau thêm 18 xu'],
    ['Mảnh Trà My Đỏ',z.path+camelliaFx.fragment,chance(p.fragmentChance[level])]
   ]
   else if(id==='golem')items=[
    ['Chìa Khóa Cẩm Tú',golemDrops+'hydrangea-key-128.png','100% mỗi lần mở'],
    ['Cẩm Tú Pha Lê',golemDrops+'crystal-hydrangea-128.png',chance(p.crystalChance[level])]
   ]
   else items=p.loot.map(([name,img],i)=>[name,img,i?(r.rare?r.rare+'%':'Không rơi'):normal])
   const loot=items.map(([name,img,rate])=>
    '<div'+(rate==='Không rơi'?' class="noDrop"':'')+'><img src="'+img+'" alt=""><span><b>'+name+'</b><small>'+rate+'</small></span></div>'
   ).join('')
   return '<article class="panel foeCard '+id+(p.routeBoss?' routeBoss':'')+'"><div class="foeIdentity">'+portrait(p)+
    '<div><div class="foeName"><h3>'+p.name+'</h3><span>× '+n+'</span></div>'+
    '<div class="foeStats"><b>'+r.hp+' HP</b><span>'+r.damage+(id==='bear'?' sát thương vung':id==='guardian'?' sát thương ném':' sát thương')+'</span>'+
    '<span><img src="shared/items/coin-star.png" alt="">'+r.coins+' xu</span></div><p>'+(p.routeBoss?p.note:detail)+'</p></div></div>'+
    '<div class="foeLoot">'+loot+'</div><div class="line"><small>'+(id==='boss'?'Thưởng qua Rương Boss':p.boss?'Thưởng qua Rương Vàng':'Rơi trực tiếp')+'</small>'+
    '<a href="#bestiary/'+id+'" aria-label="Xem chi tiết '+p.name+'">Xem chi tiết <span aria-hidden="true">→</span></a></div></article>'
  }
  const hasBoss=roster.some(({id})=>profiles[id].boss)
  const lists=Object.entries(categories).map(([kind,title])=>{
   const members=roster.filter(({id})=>category(id)===kind)
   if(!members.length)return ''
   return '<div class="line"><h2>'+title+'</h2><span>'+difficulties[level]+(hasBoss?'':' · Không có Boss')+'</span></div>'+
    '<div class="foeGrid">'+members.map(card).join('')+'</div>'
  })
  return '<section class="foeSection">'+lists.join('')+'</section>'
 }
 function drops(p){
  if(p.routeBoss){
   const rows=difficulties.map((name,i)=>{
    const at=zones.filter(z=>count(z,p,i)).map(z=>z.number)
    if(!at.length)return [name,'—','—','—','—']
    return [name,at.join(' · '),p.hp[i],p.damage[i],sunnyReward({id:p.routeBoss,profile:p.routeBoss},i)]
   })
   return '<section class="beastLoot"><h2>Thông số và rương sau trận</h2>'+table(['Mức','Zone','HP','Sát thương','Phần thưởng'],rows)+
    (p===profiles.golem?'<p>Riêng Zone 05, mỗi lần mở còn nhận 1 Chìa Khóa Cẩm Tú (100%). Từ lần mở thứ hai của hồ sơ, rương thêm 18 xu. Tỉ lệ pha lê giữ nguyên ở mọi lần mở.</p>':'')+'</section>'
  }
  const [common,rare]=p.loot
  const label=([name,img])=>'<img src="'+img+'" alt="">'+name
  if(p===profiles.bear){
   const rows=difficulties.map((name,i)=>{
    const r=rewards(farm,p,i)
    return [name,r.hp,r.damage,r.slam,(honeyBear.gap[i]/1000).toLocaleString('vi-VN')+' s','2 Ong Mật',(r.rest/1000).toLocaleString('vi-VN')+' s',r.coins+' xu',r.repeat+' xu',r.rare+'%']
   })
   return '<section class="beastLoot"><div class="line"><h2>Hang mật · Rương Vàng</h2><small>Chỉ số và phần thưởng trong Godot</small></div>'+
    table(['Độ khó','HP','Vung hũ','Nện hũ','Giãn cách giọt','Gọi ong','Nghỉ sau chiêu','Lần đầu','Đã có bí mật',label(rare)],rows)+
    '<p><a href="#bestiary/bee">Ong Mật thường ↗</a> · Ở Dễ, hai con thay nhau lao đốt. Từ Trung bình, chúng còn bắn mật sau khi lao.</p>'+
    '<p>Rương xuất hiện ngay nơi Gấu gục. Đến gần để mở. Mỗi lần mở có cơ hội nhận thêm 1 Mật Ong Hổ Phách. Nếu hồ sơ đã nhận thưởng bí mật này, rương cộng thêm 18 xu.</p></section>'
  }
  const rows=difficulties.map((name,i)=>{
   const present=zones.filter(z=>count(z,p,i))
   if(!present.length)return [name,'Không xuất hiện','—','—','—','—','—']
   const values=present.map(z=>rewards(z,p,i)),r=values[0]
   const byZone=fn=>new Set(values.map(fn)).size===1?fn(r):values.map((v,j)=>'Z'+present[j].number+' · '+fn(v)).join('<br>')
   return [name,p.boss?'02 · Kho dưới rễ':present.map(z=>z.number).join(' · '),r.hp,p.boss?r.damage+' / '+r.quake:r.damage,byZone(v=>v.coins),byZone(v=>(v.firstGuaranteed?'100% → ':'')+v.normal),byZone(v=>v.rare+'%')]
  })
  return '<section class="beastLoot"><div class="line"><h2>'+(p.boss?'Thưởng từ Rương Vàng':'Vật phẩm rơi trực tiếp')+'</h2><small>Xu đảm bảo · Tỉ lệ tính cho mỗi lần nhận</small></div>'+
   table(['Độ khó','Zone','HP',p.boss?'Ném / Địa Chấn':'Sát thương','Xu',label(common),rare?label(rare):'Vật phẩm hiếm'],rows)+
   '<p>'+(p.boss?'Boss không rơi xu hoặc vật phẩm trực tiếp. Mở Rương Vàng ngay nơi Sóc gục để nhận xu và 1–3 Thông thường. Cơ hội nhận thêm 1 Thông Vàng được tính riêng.':
   'Mũi tên thể hiện lần hạ đầu tiên của loài trong lượt chơi → các lần sau. Mỗi lượt rơi thành công cho 1 vật phẩm. Quái thường không rơi vật phẩm hiếm ở bất kỳ Zone nào.'+
   (p.kind==='squirrel'?' Tại Zone 02, lần đầu hạ Sóc cũng dùng tỉ lệ theo độ khó.':''))+'</p></section>'
 }

 function quakeReview(canvas,guard,seek,step,scrub,repaint){
  const ctx=canvas.getContext('2d'),rule=level===2?quake.hard:quake.medium
  const hit=rule.charge+quake.jump,scale=guard.scale/2
  const bar=document.createElement('div'),cues=document.createElement('div')
  bar.className='quakeBar'
  bar.innerHTML='<div class="seg" role="group" aria-label="Lớp hiển thị"></div>'
  cues.className='quakeCues'
  canvas.before(bar);canvas.after(cues)
  canvas.parentElement.classList.add('withQuake')
  let mode=0,echo=false,phase=-1
  const modes=['Combo + FX','Nhân vật','Chỉ FX'].map((name,i)=>{
   const b=button(name,()=>{
    mode=i
    modes.forEach((item,j)=>press(item,i===j))
    repaint()
   })
   press(b,i===mode)
   bar.firstChild.append(b)
   return b
  })
  const points=[['Tích lực',0],['Bật nhảy',rule.charge],['Nện đất',hit],['Sóng lan',hit+quake.impact]]
  function timeline(){
   phase=-1
   seek.max=Math.ceil((hit+rule.range/rule.speed+(echo?quake.echo:0))*1000)
   cues.replaceChildren()
   for(const [name,time] of points){
    const b=button(name,()=>scrub(Math.round(time*1000)))
    const label=document.createElement('small')
    label.textContent=time.toFixed(2).replace('.',',')+' s'
    b.append(label)
    cues.append(b)
   }
  }
  if(level===2){
   const low=button('HP < 50%',()=>{
    echo=!echo
    press(low,echo)
    if(echo)points.push(['Sóng 2',hit+quake.echo])
    else points.pop()
    timeline()
    repaint()
   })
   press(low,false)
   bar.append(low)
  }
  timeline()
  function draw(art,ms){
   const clock=ms/1000,age=clock-hit,f=quake.frameAt(rule,clock)
   const next=points.findLastIndex(([,start])=>clock+.000001>=start)
   if(phase!==next){
    phase=next
    Array.from(cues.children).forEach((b,i)=>press(b,i===phase))
   }
   seek.value=ms
   step.textContent=(f+1)+' / 30'
   // Keep the strike centred and follow both wave fronts as they spread.
   const zoom=Math.min(1.22,310/(40+Math.min(rule.range,Math.max(0,age)*rule.speed)))
   const x=-quake.contactX*scale,c=quake.cell
   ctx.clearRect(0,0,640,320)
   ctx.save()
   ctx.translate(320,254)
   ctx.fillStyle='#89e5c53d'
   ctx.fillRect(-320,0,640,1)
   ctx.scale(zoom,zoom)
   if(mode!==2){
    ctx.fillStyle='#060f1670'
    ctx.beginPath();ctx.ellipse(x,0,44+quake.track[f][2]*scale*.17,6,0,0,2*Math.PI);ctx.fill()
    ctx.drawImage(art.body,f%6*c,Math.floor(f/6)*c,c,c,x-quake.origin[0]*scale,-quake.origin[1]*scale,c*scale,c*scale)
   }
   if(mode!==1){
    if(age<0){
     ctx.translate(x,0)
     quake.drawCharge(ctx,art,f,scale,clock/hit)
    }else{
     quake.drawWave(ctx,art,rule,age,false)
     if(echo)quake.drawWave(ctx,art,rule,age-quake.echo+1e-9,true)
    }
   }
   ctx.restore()
  }
  function remove(){
   bar.remove();cues.remove()
   canvas.parentElement.classList.remove('withQuake')
  }
  function fxAtlas(ms){
   if(mode!==2)return ''
   const age=ms/1000-hit
   const effect=age<0?'aura':age<.48?'burst':'wave'
   return quakePath+quake.files[effect]
  }
  return {draw,remove,fxAtlas}
 }

 let timer
 function close(){
  cancelAnimationFrame(timer)
  root.hidden=true
  root.replaceChildren()
 }
 function show(route,keepClip){
  close()
  const [,requested,clipName]=route.split('/')
  const id=ids.includes(requested)?requested:'slime',p=profiles[id]
  const room=hill.areas.find(a=>a.id==='z02_root_room')
  const guard=room.enemies.find(e=>e.boss)
  function profileCard(key){
   const other=profiles[key]
   const places=zones.filter(z=>keys.some((_,i)=>count(z,other,i))).map(z=>z.number)
   return '<a href="#bestiary/'+key+'" aria-current="'+(key===id?'page':'false')+'">'+portrait(other)+'<span><b>'+other.name+'</b><small>Zone '+places.join(' · ')+'</small></span></a>'
  }
  const roster=Object.entries(categories).map(([kind,title])=>
   '<section><h2>'+title+'</h2><div>'+ids.filter(key=>category(key)===kind).map(profileCard).join('')+'</div></section>'
  ).join('')
  const occurrence=ids.map(key=>[
   '<a href="#bestiary/'+key+'">'+profiles[key].name+'</a>',
   ...zones.map(z=>'<div class="beastCounts">'+difficulties.map((name,i)=>{
    const n=count(z,profiles[key],i)
    return '<span title="'+name+' · '+n+'" class="'+(i===level?'current':'')+'">'+(n||'—')+'</span>'
   }).join('')+'</div>')
  ])
  const bear=id==='bear',camellia=id==='red_golem',king=id==='boss',purpleGolem=id==='golem'
  const routeSkills=p.routeBoss?p.clips.slice(2,5):[]
  const scene=bear?'<a class="beastFight" href="'+honeyBear.path+'Gau_Mat_Rung_Animation_Design.pdf" target="_blank">Tài liệu gốc V1 · Trước khi sửa 3 chiêu ↗</a>'+
   '<a href="#'+farm.id+'/hang-mat">Thử hạ Gấu và mở Rương Vàng →</a>':
   camellia?'<label id="camelliaRange">Khoảng cách tới Hoshi <select><option value="165">165 px</option><option value="320" selected>320 px</option><option value="500">500 px</option></select></label><p id="camelliaNote"></p><a href="'+p.base+'camellia-fx.png" target="_blank">Bộ hình FX ↗</a> · <a href="#dalat/sunny/06-thac-datanla/z06_cave">Thử mở Rương Vàng →</a>':
   id==='boss'?'<a href="#dalat/sunny/09-quang-truong-lam-vien">Thử mở Rương Boss →</a>':
   id==='guardian'?'<a class="beastFight" href="'+hill.path+guard.preview+'#'+keys[Math.max(1,level)]+'" target="_blank">Xem Địa Chấn và thử mở Rương Vàng ↗</a>':''
  root.innerHTML='<nav class="beastRoster" aria-label="Hồ sơ quái và Boss">'+roster+'</nav>'+
   '<div class="beastDetail"><div class="panel beastPlayer"><div class="line"><h3 id="beastTitle"></h3><a id="beastFile" target="_blank">Atlas gốc ↗</a></div>'+
   '<canvas width="640" height="320" aria-label="Hoạt ảnh '+p.name+'"></canvas>'+
   '<div class="beastControls"><button id="beastPlay" disabled>Phát</button><input type="range" min="1" id="beastSeek" aria-label="Tua hoạt ảnh" disabled><output id="beastStep"></output></div></div>'+
   '<article class="panel"><span class="eyebrow">'+(p.routeBoss?'Boss · '+registry['dalat/sunny/'+p.zone].title:bear?'Boss · Hang mật bí ẩn':p.boss?'Boss · Kho dưới rễ':'Quái thường')+'</span><h2>'+p.name+'</h2><p>'+p.note+'</p>'+
   '<div class="beastClips" aria-label="Chọn hoạt ảnh"></div>'+scene+
   (id==='golem'?'<p id="golemNote"></p><small>'+(level?'':'Mức Dễ không có phòng bí mật. Đang xem nhịp Trung bình. ')+'<a href="'+p.base+'Golem-fx.png" target="_blank">Bộ hình FX ↗</a></small>':'')+
   (id==='guardian'&&!level?'<p>Không xuất hiện ở Dễ. Hoạt ảnh đang dùng nhịp Trung bình.</p>':'')+
   (p.boss?'':'<p><small>Phát lặp từng atlas tại chỗ. Nhịp di chuyển và ra đòn trong màn chơi có thể thay đổi.</small></p>')+'</article></div>'+
   drops(p)+'<section class="beastLoot"><div class="line"><h2>Số lượng theo khu vực</h2><small>Đang chọn · '+difficulties[level]+'</small></div>'+
   table(['Quái/Boss',...zones.map(z=>'<a href="#'+z.id+'">Zone '+z.number+' · '+z.title+' ↗</a><div class="beastCounts"><span>Dễ</span><span>TB</span><span>Khó</span></div>')],occurrence,ids.indexOf(id))+
   '<p>Zone 02 tính cả Kho dưới rễ. Zone 03 tính cả Gấu Mật Rừng trong Hang mật bí ẩn. Hai Ong Mật mỗi lần Gấu gọi không tính vào số quái đặt sẵn.</p></section>'
  root.hidden=false
  const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d'),buttons=root.querySelector('.beastClips')
  const play=$('beastPlay'),seek=$('beastSeek'),step=$('beastStep')
  if(p.still){
   const img=new Image()
   img.alt=p.name
   img.style.cssText='display:block;width:100%;height:280px;object-fit:contain'
   img.src=$('beastFile').href=source(p,p.clips[0])
   $('beastTitle').textContent='Tư thế trong game · Ảnh tĩnh'
   $('beastFile').textContent='Ảnh gốc ↗'
   canvas.replaceWith(img)
   play.parentElement.hidden=true
   return
  }
  let active,art,review,frame,frameMs,clock=0,speed=1,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches
  const atlasLink=$('beastFile')
  let layer=0,layerBar,cues,modeButtons=[],selectedEffect=null
  function setLayer(next){
   layer=next
   modeButtons.forEach((item,i)=>press(item,i===layer))
   effectButtons.forEach((item,i)=>press(item,layer===2&&selectedEffect?.index===i))
  }
  function updateAtlasLink(){
   let path=source(p,active),label=isFxClip(active)?'Atlas FX ↗':'Atlas gốc ↗'
   const quakeAtlas=review?.fxAtlas?.(clock)
   if(quakeAtlas){
    path=quakeAtlas
    label='Atlas FX ↗'
   }else if(layer===2&&layerBar&&!layerBar.hidden){
    label='Atlas FX ↗'
    if(selectedEffect)path=selectedEffect.src
    else if(camellia||purpleGolem)path=registry['dalat/sunny/'+p.zone].path+(camellia?camelliaFx.sheet:golemFx.sheet)
    else if(bear){
     const [,,call]=honeyBear.skills
     path=active===call?honeyBear.files(active).fly:p.base+active[7]+'.png'
    }else if(active===routeSkills[1]||active===routeSkills[2])path=p.base+kingFx.magic
    else{
     path=p.base+'king-fx.js'
     label='Mã FX ↗'
    }
   }
   if(atlasLink.getAttribute('href')!==path)atlasLink.href=path
   if(atlasLink.textContent!==label)atlasLink.textContent=label
  }
  if(bear||p.routeBoss){
   layerBar=document.createElement('div')
   layerBar.className='quakeBar'
   layerBar.innerHTML='<div class="seg" role="group" aria-label="Lớp hiển thị"></div>'
   modeButtons=['Combo + FX','Nhân vật','Chỉ FX'].map((name,i)=>{
    const b=button(name,()=>{
     setLayer(i)
     paint()
    })
    press(b,i===0);layerBar.firstChild.append(b)
    return b
   })
   cues=document.createElement('div');cues.className='quakeCues'
   canvas.before(layerBar);canvas.after(cues)
  }
  function paint(){
   updateAtlasLink()
   if(play.disabled)return
   if(review){
    clock=Math.min(clock,+seek.max)
    review.draw(art,clock)
    return
   }
   const [,,cols,n,,cell=196]=active
   const size=cell===384?308:p.boss&&cell===196?300:256
   ctx.clearRect(0,0,canvas.width,canvas.height)
   const height=active[1]==='flower'?active[6]:cell,h=size*height/cell
   ctx.drawImage(art.body,frame%cols*cell,Math.floor(frame/cols)*height,cell,height,(640-size)/2,(320-h)/2,size,h)
   seek.value=frame+1
   step.textContent=(frame+1)+' / '+n
  }
  function playback(run){
   cancelAnimationFrame(timer)
   playing=run
   play.textContent=run?'Tạm dừng':'Phát'
   if(!run||play.disabled)return
   let last=performance.now()
   function tick(now){
    const duration=review?+seek.max:active[3]*frameMs
    clock=(clock+Math.max(0,now-last)*speed)%duration
    last=now
    if(review)paint()
    else{
     const next=Math.floor(clock/frameMs)
     if(frame!==next){frame=next;paint()}
    }
    timer=requestAnimationFrame(tick)
   }
   timer=requestAnimationFrame(tick)
  }
  function scrub(value){
   if(play.disabled)return
   playback(false)
   if(review)clock=value
   else{frame=value-1;clock=frame*frameMs}
   paint()
  }
  function timeline(times,length,release){
   seek.min=0;seek.max=Math.round(length);seek.value=0
   cues.replaceChildren()
   cues.hidden=!times.length
   for(const [name,at] of times){
    const b=button(name,()=>scrub(at))
    const label=document.createElement('small')
    label.textContent=(at/1000).toLocaleString('vi-VN',{maximumFractionDigits:3})+' s'
    if(at===release)b.className='bearCue'
    press(b,false);b.append(label);cues.append(b)
   }
   return ms=>{
    const selected=times.findLastIndex(([,at])=>at<=ms)
    Array.from(cues.children).forEach((b,i)=>press(b,i===selected))
   }
  }
  function kingReview(clip){
   const index=p.clips.indexOf(clip),wind=kingFx.wind[level]
   let times=[]
   if(clip===routeSkills[0]){
    times=[['Tích lực',0],['Triệu hồi',wind]]
    if(level===2)times.push(['Gọi thêm 2 Bé Dâu',wind+120])
   }else if(clip===routeSkills[1]){
    times=[['Báo đòn',0],['Tiếp đất',wind],['Sóng lan',wind+175]]
    if(level===2)times.push(['Sóng thứ hai',wind+350])
   }else if(clip===routeSkills[2]){
    times=[['Ngắm bắn',0],...Array.from({length:level+1},(_,i)=>['Phóng hạt '+(i+1),wind+i*kingFx.seedGap])]
   }
   const setCue=timeline(times,kingFx.duration(index,level),wind)
   return {release:wind,draw(images,ms){
    ctx.clearRect(0,0,640,320);ctx.save()
    const waveTravel=Math.max(0,Math.min(1550,ms-wind))
    const scale=index===2 ? .57 : index===3 ? Math.min(.63,302/(122+waveTravel*.48)) : index===4 ? .75:1.18
    ctx.translate(index===4?488:320,270);ctx.scale(scale,scale)
    const f=kingFx.draw(ctx,images.body,images.idle,images.small,index,ms,level,images.effects,images.magic,layer)
    ctx.restore();seek.value=ms;step.textContent=(f+1)+' / '+clip[3]+' · '+Math.round(ms)+' ms'
    setCue(ms)
   }}
  }
  function golemReview(key){
   const t=camellia?camelliaFx.timing(active,level,+$('camelliaRange').querySelector('select').value):golemFx.timing(key,level)
   if(camellia){
    const note=[t.spikes+' cụm gai lan tới chỗ Hoshi đứng khi báo đòn.',t.count+' nụ · Phóng cách nhau 450 ms. Mỗi nụ khóa lại vị trí Hoshi.','Lao tới vị trí đã khóa, để lại bóng mờ dọc đường.'][t.skill]
    $('camelliaNote').textContent=t.skill<0?(active===p.clips[0]?'Phấn vàng và cánh trà my lượn quanh tán hoa.':'Bụi đá và cánh hoa bật lên theo bước chân.'):difficulties[t.i]+' · Báo đòn '+t.windup+' ms · '+note
   }
   canvas.parentElement.classList.add('withQuake')
   const setCue=timeline(t.cues,t.length,t.windup)
   return {release:t.windup,draw(images,ms){
    ctx.clearRect(0,0,640,320)
    ctx.save()
    ctx.fillStyle='#89e5c54a';ctx.fillRect(0,252,640,1)
    if(camellia){
     ctx.translate(t.skill<0?320:128,252)
     const scale=t.skill<0?1.15:t.distance>400 ? .8 : 1
     ctx.scale(scale,scale)
     const f=camelliaFx.draw(ctx,images.body,images.fx,images.idle,ms,t,layer,images.hero)
     ctx.restore()
     seek.value=ms
     step.textContent=(f+1)+' / '+active[3]+' · '+Math.round(ms)+' ms'
     setCue(ms)
     return
    }
    ctx.translate(key===golemFx.rock?158:320,252)
    ctx.scale(1.12,1.12)
    const f=golemFx.draw(ctx,images.body,images.fx,images.idle,key,Math.min(ms,t.length-.001),t,level,layer)
    ctx.restore()
    seek.value=ms
    const count=t.frames||25
    step.textContent=!t.release||ms<t.windup+(count-t.release)*40?(f+1)+' / '+count:'+'+Math.round(ms-t.windup)+' ms'
    setCue(ms)
   }}
  }
  function bearReview(clip){
   const [swing,slam,call]=honeyBear.skills
   const start=(clip[8]-1)*1000/clip[4]
   const times=Array.from({length:clip[3]},(_,i)=>['F0'+(i+1),i*1000/clip[4]])
   if(clip===slam){
    for(let j=0;j<3;j++){
     const at=start+j*honeyBear.gap[level]
     times.push(['Rơi '+(j+1),at],['Mật bắn '+(j+1),at+honeyBear.fall+100])
    }
   }
   if(clip===call){
    for(let j=0;j<2;j++){
     const at=start+j*honeyBear.stagger
     times.push(['Lao '+(j+1),at+450+honeyBear.windup(level)])
     if(level)times.push(['Bắn '+(j+1),at+honeyBear.shotTime(level)])
    }
   }
   seek.min=0;seek.max=honeyBear.length(clip,level);seek.value=0
   for(const [name,ms] of times){
    const b=button(name,()=>scrub(ms))
    const label=document.createElement('small')
    label.textContent=ms===start&&name.startsWith('F')?(clip===call?'Gọi ong':'Ra đòn'):(ms/1000).toLocaleString('vi-VN')+' s'
    if(ms===start)b.className='bearCue'
    b.append(label);cues.append(b)
   }
   let last=-1
   function draw(images,ms){
    ctx.clearRect(0,0,640,320)
    ctx.save()
    if(clip===swing){
     ctx.translate(320,277);ctx.scale(308/384,308/384)
    }else{
     ctx.fillStyle='#89e5c54a';ctx.fillRect(0,282,640,1)
     ctx.translate(135,282);ctx.scale(.62,.62)
    }
    honeyBear.action(ctx,images,clip,Math.min(ms,+seek.max-.001),layer,450)
    ctx.restore()
    seek.value=ms
    const f=Math.floor(ms*clip[4]/1000)
    step.textContent=f<clip[3]?(f+1)+' / '+clip[3]:(ms/1000).toFixed(2).replace('.',',')+' s'
    const tick=Math.floor(ms/25)
    if(last!==tick){
     last=tick
     Array.from(cues.children).forEach((b,i)=>press(b,i<clip[3]?i===f:ms>=times[i][1]&&ms<times[i][1]+180))
    }
   }
   return {draw}
  }
  function select(clip,effect=null){
   cancelAnimationFrame(timer)
   review?.remove?.()
   active=clip
   const [name,key,,n,fps]=clip
   if(purpleGolem)$('golemNote').textContent=golemNotes[key]
   root.dataset.clip=key
   frame=clock=0
   if(!playing&&honeyBear.effects.includes(clip)){
    frame=honeyBear.skills[honeyBear.effects.indexOf(clip)][8]-1
    clock=frame*1000/fps
   }
   seek.disabled=play.disabled=true
   seek.min=key==='soc-nau-30f'?0:1
   seek.max=n;seek.value=seek.min
   review=key==='soc-nau-30f'?quakeReview(canvas,guard,seek,step,scrub,paint):null
   if(king){
    const index=p.clips.indexOf(clip),showFx=index!==5
    layerBar.hidden=!showFx
    canvas.parentElement.classList.toggle('withQuake',showFx)
    review=kingReview(clip)
    if(!showFx)cues.hidden=true
   }
   if(purpleGolem)review=golemReview(key)
   if(camellia){
    const showFx=p.clips.indexOf(clip)<5
    $('camelliaRange').hidden=clip!==camelliaFx.attacks[0]&&clip!==camelliaFx.attacks[2]
    layerBar.hidden=cues.hidden=!showFx
    canvas.parentElement.classList.toggle('withQuake',showFx)
    $('camelliaNote').textContent=''
    if(showFx)review=golemReview(key)
   }
   if(bear){
    layerBar.hidden=cues.hidden=!clip[7]
    canvas.parentElement.classList.toggle('withQuake',!!clip[7])
    cues.replaceChildren()
    if(clip[7])review=bearReview(clip)
   }
   if(!review){
    const rate=key.endsWith('-hurt')&&!p.boss?2:key==='squirrel-attack'&&p.boss?guard.attack_rate[Math.max(1,level)]:1
    frameMs=1000/(fps*rate)
   }
   selectedEffect=effect
   setLayer(effect?2:layer)
   if(effect){
    playing=false
    clock=Math.min(+seek.max,(review.release||0)+effect.offset)
   }
   clipButtons.forEach((b,i)=>press(b,p.clips[i]===clip))
   $('beastTitle').textContent=name+' · '+n+' khung'
   const src=source(p,clip)
   updateAtlasLink()
   step.textContent='…'
   ctx.clearRect(0,0,640,320)
   const images={}
   art=images
   const files=id==='boss'?{body:src,idle:source(p,p.clips[0]),small:kingFx.slime(),effects:p.base+kingFx.effects,magic:p.base+kingFx.magic}:camellia?{body:src,mask:p.base+'camellia-openings.svg'}:id==='golem'?{body:src,fx:p.base+'Golem-fx.png',idle:source(p,p.clips[0])}:
    bear&&review?honeyBear.files(clip):review?quake.files:{body:src}
   if(camellia&&review){
    files.fx=p.base+'camellia-fx.png'
    if(camelliaFx.attacks.includes(clip)){
     files.idle=source(p,p.clips[0])
     files.hero=characterArt.hoshi.sprites[clip===camelliaFx.attacks[1]?'run':'idle'].src
    }
   }
   let pending=Object.keys(files).length
   for(const [part,file] of Object.entries(files)){
    const img=new Image()
    images[part]=img
    img.onload=()=>{
     if(--pending||art!==images||!canvas.isConnected)return
     if(camellia){
      images.body=camelliaFx.cut(images.body,images.mask,clip)
      if(images.idle)images.idle=camelliaFx.cut(images.idle,images.mask,p.clips[0])
      delete images.mask
     }
     play.disabled=seek.disabled=false
     paint();playback(playing)
    }
    img.onerror=()=>{if(art===images&&canvas.isConnected)showError('Không đọc được '+img.src)}
    img.src=review&&!bear&&!camellia&&id!=='golem'&&id!=='boss'?quakePath+file:file
   }
  }
  if(camellia)$('camelliaRange').querySelector('select').onchange=()=>select(active,selectedEffect)
  const clipButtons=p.clips.map(clip=>button(clip[0],()=>select(clip))),effectButtons=[]
  if(p.boss){
   const slow=button('0,5×',()=>{
    speed=speed===1 ? .5 : 1
    press(slow,speed===.5)
   })
   slow.className='beastSlow'
   slow.title='Phát chậm một nửa tốc độ'
   press(slow,false)
   play.after(slow)
  }
  if(p.boss){
   const skillHints=king?[
    [1,2,4][level]+' Bé Dâu',
    (level===2?2:1)+' đợt sóng',
    (level+1)+' hạt · '+kingFx.seedSpeed[level]+' px/s'
   ]:camellia?['Báo đòn 300 ms','3–5 nụ · 0,45 giây','Mức Khó']:['F14 · Sóng hai phía','F20 · Đá rời tay','F16 · Hiệu ứng đấm']
   buttons.classList.add('guardianClips')
   buttons.innerHTML='<b>Chiêu thức</b><div class="quakeSkill"></div><b>FX tách riêng</b><div class="quakeSheets"></div><b>Hoạt ảnh cơ bản</b><div class="beastClips"></div>'
   for(const [i,clip] of p.clips.entries()){
    if(bear?clip[7]:p.routeBoss?routeSkills.includes(clip):i===6){
     const hint=bear?['6 khung · F04','3 giọt · '+(honeyBear.gap[level]/1000).toLocaleString('vi-VN')+' s','2 Ong Mật · '+(level?'Lao và bắn':'Lao đốt')][honeyBear.skills.indexOf(clip)]:p.routeBoss?skillHints[routeSkills.indexOf(clip)]:'30 khung · 3 FX'
     clipButtons[i].insertAdjacentHTML('beforeend','<small>'+hint+'</small>')
     buttons.querySelector('.quakeSkill').append(clipButtons[i])
    }else if(bear?honeyBear.effects.includes(clip):!p.routeBoss&&i>6){
     const icon=document.createElement('span')
     icon.style.backgroundImage='url('+source(p,clip)+')'
     if(bear){
      const f=clip[2]===4?5:clip===honeyBear.effects[0]?3:4
      icon.style.backgroundSize=clip[2]*100+'% 200%'
      icon.style.backgroundPosition=(f%clip[2])*100/(clip[2]-1)+'% 100%'
     }
     clipButtons[i].prepend(icon)
     buttons.querySelector('.quakeSheets').append(clipButtons[i])
    }else buttons.querySelector('.beastClips').append(clipButtons[i])
   }
   if(p.routeBoss){
    const effects=king?[
     {name:'Sóng xung kích',skill:1,offset:200,file:kingFx.magic,rect:[320,0,320,160]},
     {name:'Hạt dâu ma thuật',skill:2,offset:300,file:kingFx.magic,rect:[320,160,320,160]},
     {name:'Hạt dâu vỡ',skill:2,offset:850,file:kingFx.effects,rect:[384,192,192,192]}
    ]:camellia?[
     {name:'Gai Xích Hoa',skill:0,offset:100,cell:0},
     {name:'Nụ Trà My',skill:1,offset:350,cell:1},
     {name:'Va chạm Húc Vai',skill:2,offset:170,cell:2}
    ]:[
     {name:'Sóng tím',skill:0,offset:175,rect:golemFx.regions.wave},
     {name:'Đá ném',skill:1,offset:350,rect:golemFx.regions.rock},
     {name:'Vệt đấm',skill:2,offset:80,rect:golemFx.regions.arc}
    ]
    const sheet=camellia?camelliaFx.sheet:golemFx.sheet
    const thumbnails=new Map()
    for(const [index,effect] of effects.entries()){
     const src=effect.file?p.base+effect.file:registry['dalat/sunny/'+p.zone].path+sheet
     const b=button(effect.name,()=>select(routeSkills[effect.skill],{index,offset:effect.offset,src}))
     const icon=document.createElement('canvas')
     icon.width=icon.height=60
     icon.setAttribute('aria-hidden','true')
     if(!thumbnails.has(src)){
      const img=new Image()
      img.src=src
      thumbnails.set(src,img)
     }
     const img=thumbnails.get(src)
     function drawIcon(){
      const w=img.naturalWidth/2,h=img.naturalHeight/2
      const [x,y,width,height]=effect.rect||[effect.cell%2*w,Math.floor(effect.cell/2)*h,w,h]
      const scale=58/Math.max(width,height)
      icon.getContext('2d').drawImage(img,x,y,width,height,(60-width*scale)/2,(60-height*scale)/2,width*scale,height*scale)
     }
     if(img.complete&&img.naturalWidth)drawIcon()
     else img.addEventListener('load',drawIcon,{once:true})
     b.prepend(icon);press(b,false);effectButtons.push(b)
     buttons.querySelector('.quakeSheets').append(b)
    }
   }
  }else buttons.append(...clipButtons)
  play.onclick=()=>playback(!playing)
  seek.oninput=()=>scrub(+seek.value)
  select(p.clips.find(c=>c[1]===(keepClip||clipName))||(bear?honeyBear.skills[0]:routeSkills[0]||p.clips[id==='guardian'?6:0]))
 }
 return {zones,categories,cards,sheets,link,show,close,zoneCards,reactions,hydrangeaBase:garden.path+'enemies/'}
})()
