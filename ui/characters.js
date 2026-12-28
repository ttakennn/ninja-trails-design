const skillIcons={
 run:'M14 5a2 2 0 1 0 0-4 2 2 0 0 0 0 4M5 11l3-4 5 1-3 6 5 2-1 6M13 8l3 4h5M10 14l-3 5H2',
 takeoff:'M5 21h14M12 17V3m-6 6 6-6 6 6',
 fall:'M12 3v17m-6-6 6 6 6-6M5 3v4m14-4v4',
 land:'M3 20h18M12 3v12m-5-5 5 5 5-5',
 wall:'M19 3v18M9 5v14m-5-5 5 5 5-5',
 kick:'M20 3v18M4 5l12 12M4 14V5h9',
 idle:'M12 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8M4 21v-3a8 5 0 0 1 16 0v3',
 hurt:'M2 12h5l3-8 4 16 3-8h5',
 death:'M5 19 19 5M5 5l14 14',
 combo:'M4 20l5-5m-4-3 7 7m-4-5L18 4l3-1-1 4-10 9M3 18l3 3',
 airCombo:'M3 10l4-5 4 5M7 5v10m3 6L21 8M11 9l10 12',
 dart:'M12 2l2 7 8 3-7 2-3 8-2-7-8-3 7-2z M12 12h.01',
 dash:'M2 8h8m-9 4h6m-4 4h7m0-10 6 6-6 6m6-12 6 6-6 6',
 jump:'M5 17l7-7 7 7M5 10l7-7 7 7M6 21h12'
}
function showCharacter(route){
 const [,heroId,page]=route.split('/')
 const id=Object.hasOwn(skillBook,heroId)?heroId:'hoshi'
 const skills=characterSkills(id),library=characterArt[id],sprites=library.sprites
 const selected=skills.find(s=>s.id===page)||skills[0]
 const view=$('characterView'),list=$('skillList')
 const tabs=[['skills','Kỹ năng',skills.length],['touch','Nút cảm ứng','V5'],['references','Ảnh chuẩn',library.pictures.length],['atlas','Atlas Godot',new Set(Object.values(sprites).map(s=>s.src)).size],['palette','Bảng màu',library.palette.length]]
 const section=tabs.some(([key])=>key===page)?page:'skills'
 const last=view.dataset.skill||'ultimate',target=section==='skills'?selected.id:section
 const keyboardNav=document.activeElement.matches('#heroPicker a:focus-visible,#skillList a:focus-visible,#heroTabs a:focus-visible')?document.activeElement.parentElement:null
 const changed=view.dataset.section!==section
 view.dataset.hero=id
 view.dataset.section=section
 $('heroPicker').innerHTML=Object.entries(skillBook).map(([key,h])=>
  '<a href="#characters/'+key+'/'+(key==='miso'&&target==='airCombo'?'combo':target)+'" data-hero="'+key+'" aria-current="'+(key===id?'page':'false')+'"><img src="shared/'+key+'/portrait.png" alt="">'+h.name+'</a>').join('')
 $('heroTabs').innerHTML=tabs.map(([key,name,count])=>'<a href="#characters/'+id+'/'+(key==='skills'?(section==='skills'?selected.id:last):key)+'" aria-current="'+(section===key?'page':'false')+'">'+name+'<small>'+count+'</small></a>').join('')
 $('skillLayout').hidden=section!=='skills'
 $('artBrowser').hidden=section==='skills'
 $('source').textContent=skillBook[id].name+' · characters/'+id+'/reference · Godot / player_'+id+'_ninja.gd'
 if(section==='skills'){
  view.dataset.skill=selected.id
  $('heroReference').href='#characters/'+id+'/references'
  $('heroReference').querySelector('img').src=library.pictures[0]
  $('heroReference').querySelector('span').innerHTML='<strong>'+skillBook[id].name+'</strong>Ảnh chuẩn 30° →'
  $('allSheets').href='#characters/'+id+'/atlas'
  $('artBrowser').replaceChildren()
  list.innerHTML=skills.map((s,i)=>{
   const label=i===0||skills[i-1].type!==s.type?'<div class="eyebrow">'+s.type+'</div>':''
   const icon=s.id==='ultimate'?'<img src="shared/'+id+'/ultimate-icon.png" alt="">':
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+skillIcons[s.id]+'"/></svg>'
   return label+'<a href="#characters/'+id+'/'+s.id+'" aria-current="'+(s===selected?'page':'false')+'">'+icon+'<span>'+s.name+'</span>'+(s.key?'<kbd>'+s.key+'</kbd>':'')+'</a>'
  }).join('')
  const active=list.querySelector('[aria-current=page]')
  if(list.scrollWidth>list.clientWidth)list.scrollLeft=active.offsetLeft-(list.clientWidth-active.offsetWidth)/2
  else if(active.offsetTop<list.scrollTop||active.offsetTop+active.offsetHeight>list.scrollTop+list.clientHeight)list.scrollTop=active.offsetTop-list.clientHeight/2
  const key=selected.id==='kick'?'takeoff':selected.id
  const clip={...sprites[key],key,stats:selected.stats}
  if(key==='airCombo')setAirJump(clip,340)
  $('skillSummary').querySelector('h3').textContent=clip.previewOnly?'Thông số bản xem thử':'Thông số trong game'
  showSkillStats(clip)
  $('skillNote').textContent=selected.note
  $('skillState').textContent=selected.key||'Tự động'
  sheetCards($('skillSheets'),sprites,selected.versions?[]:selected.parts)
  if(key==='ultimate')ultimateExample(id==='miso')
  else{
   const count=clip.ends.length
   const marks=selected.marks||(count===2?[[1,'Chạm đất'],[2,'Đứng lên']]:[[1,'Bắt đầu'],[Math.ceil(count/2),'Giữa nhịp'],[count,'Khung cuối']])
   const parts=selected.parts.filter(k=>!['hit','dash_hit','impact','ghost'].includes(k))
   ultimateExample(id==='miso',{...clip,name:selected.title||selected.name,marks,sprites,parts,versions:selected.versions,hoshi:id==='hoshi'})
  }
 }else{
  ++ultimateLoad
  cancelAnimationFrame(ultimateAnimation)
  libraryArt(id,section,skills)
 }
 if(keyboardNav)keyboardNav.querySelector('[aria-current=page]')?.focus({preventScroll:true})
 if(changed)window.scrollTo(0,0)
}

function showSkillStats(clip){
 const stats=[...(clip.stats||[])]
 if(clip.key==='airCombo')stats.push(['Khung chém',clip.ends.length],['Chạm đất sau khi nhảy',(clip.land-180)+' ms'],['Bản lặp',clip.duration+' ms'])
 else if(clip.key!=='ultimate')stats.push(['Khung hình',clip.ends.length],['Một lượt',clip.ends.at(-1)+' ms'])
 $('skillStats').innerHTML=stats.map(([title,value])=>'<div><dt>'+title+'</dt><dd>'+value+'</dd></div>').join('')
}

function comboControls(canvas,clip,onChange){
 const group=document.createElement('div')
 group.className='comboVersions'
 group.setAttribute('role','group')
 group.setAttribute('aria-label','Phiên bản '+clip.name)
 const air=clip.key==='airCombo'
 const card=$('ultimateDemo')
 if(!air)card.querySelector('p').textContent='V2 đang dùng trong Godot. Đổi phiên bản để so sánh hiệu ứng ngay tại khung hình đang xem.'
 function select(version){
  const fx=clip.versions[version]
  clip.parts=fx.layers
  buttons.forEach((b,i)=>press(b,i===version))
  canvas.setAttribute('aria-label','Hoshi · '+clip.name+' · V'+(version+1)+' · '+fx.name)
  $('skillSummary').querySelector('h3').textContent=version===0?'Thông số bản cũ':'Thông số trong game'
  if(air){
   clip.starCrescent=version===0
   clip.marks=fx.marks
   clip.stats=fx.stats
   $('skillNote').textContent=fx.note
   $('source').textContent=clip.starCrescent?'Hoshi · Star Crescent X · V1 · hoshi-star-crescent-x.tscn':'Hoshi · Sky Combo V2 · Godot / sky_combo.gd'
  }else $('source').textContent=version===0?'Hoshi · Cyan Clash · V1':'Hoshi · Sky Combo V2 · Godot / hoshi-attack.tscn'
  sheetCards($('skillSheets'),clip.sprites,air?fx.layers:[...fx.layers,'hit'])
 }
 const buttons=clip.versions.map((fx,i)=>{
  const b=button('',()=>{
   if(clip.parts===fx.layers)return
   select(i)
   onChange()
  })
  b.innerHTML='<b>V'+(i+1)+'</b><strong>'+fx.name+'</strong><span>'+fx.status+'</span>'
  group.append(b)
  return b
 })
 canvas.before(group)
 select(1)
}

function setAirJump(clip,trigger){
 // Both attacks stop vertical motion. Godot restores gravity over the last 90 ms of V1.
 const peak=.85*trigger-.00125*trigger*trigger
 const ramp=clip.starCrescent?90:0
 clip.strokes=clip.starCrescent?starCrescentStrokes:crescentStrokes
 clip.start=180+trigger
 clip.release=clip.start+clip.ends[clip.starCrescent?13:11]
 clip.land=Math.round(clip.release+ramp/2+Math.sqrt(peak/.00125-ramp*ramp/12))
 clip.duration=2100
 clip.beeHeight=peak+35
 clip.lift=ms=>{
  const t=Math.max(0,ms-180)
  if(ms<clip.start)return .85*t-.00125*t*t
  if(ms>=clip.land)return 0
  const drop=Math.max(0,ms-clip.release)
  if(drop<ramp)return peak-.0025*drop**3/(6*ramp)
  return peak-.00125*((drop-ramp/2)**2+ramp*ramp/12)
 }
}

function crescentControls(canvas,clip,changeTrack,paint){
 const tools=document.createElement('div')
 tools.className='crescentTools'
 tools.innerHTML='<select aria-label="Chọn đoạn hoạt ảnh"><option>Bản lặp · 2,10 s</option><option>Nhảy + đánh</option><option>Trên không · 0,80 s</option></select>'+
  '<select aria-label="Đánh sau khi nhảy"><option value="100">Đánh sau 0,10 s</option><option value="200">Đánh sau 0,20 s</option><option value="340" selected>Đánh ở đỉnh · 0,34 s</option></select>'
 const [track,trigger]=tools.children
 trigger.onchange=()=>{
  clip.trigger=trigger.value
  setAirJump(clip,Number(trigger.value))
  showSkillStats(clip)
  track.onchange()
 }
 track.onchange=()=>updateTrack()
 function updateTrack(previous){
  clip.stationary=track.selectedIndex===2
  trigger.hidden=clip.stationary
  crescentContacts(clip)
  const start=[0,180,clip.start][track.selectedIndex]
  const stop=[clip.duration,clip.land+250,clip.start+clip.ends.at(-1)][track.selectedIndex]
  changeTrack(start,stop,clip.marks,previous)
 }
 const fxOnly=button('Chỉ FX',()=>{
  clip.fxOnly=!clip.fxOnly
  press(fxOnly,clip.fxOnly)
  paint()
 })
 press(fxOnly,false)
 tools.append(fxOnly)
 const target=document.createElement('div')
 target.className='crescentTarget'
 target.innerHTML='<label for="beeRange">Ong Mật · <span></span></label><input id="beeRange" type="range" min="50" max="130" value="85"><output></output>'
 const range=target.querySelector('input')
 clip.result=target.querySelector('output')
 function positionBee(){
  clip.distance=Number(range.value)
  target.querySelector('span').textContent=clip.distance+' px'
  crescentContacts(clip)
 }
 range.oninput=()=>{positionBee();paint()}
 positionBee()
 const boxes=button('Hitbox',()=>{
  clip.hitboxes=!clip.hitboxes
  press(boxes,clip.hitboxes)
  paint()
 })
 press(boxes,false)
 target.append(boxes)
 tools.append(target)
 comboControls(canvas,clip,()=>{
  const previous={start:clip.start,ends:clip.ends,land:clip.land}
  clip.ends=clip.sprites[clip.parts[0]].ends
  trigger.value=clip.trigger||(clip.starCrescent?'100':'340')
  track.options[2].textContent=clip.starCrescent?'Trên không · 0,48 s':'Trên không · 0,80 s'
  setAirJump(clip,Number(trigger.value))
  showSkillStats(clip)
  updateTrack(previous)
 })
 canvas.before(tools)
}

// Star Crescent X uses F03–F19. Swing numbers here start at the first airborne pose.
const starCrescentStrokes=[
 {first:5,sx:1.22,sy:1,radius:8,paths:[
  [[-96,-77],[-48,-68],[10,-65]],
  [[-94,-78],[-42,-66],[16,-65],[67,-78],[94,-98],[85,-112]],
  [[-86,-83],[-33,-72],[24,-69],[78,-80],[113,-96],[121,-112],[109,-120]],
  [[-14,-69],[36,-67],[82,-78],[115,-95],[122,-110],[109,-119]]
 ]},
 {first:12,sx:1.12,sy:1.08,radius:11,paths:[
  [[26,-204],[74,-182],[106,-149],[130,-117],[122,-107]],
  [[69,-208],[101,-174],[124,-122],[134,-69],[124,-30],[109,-28]],
  [[128,-148],[130,-96],[117,-48],[95,-10],[59,25],[35,32],[29,15]]
 ]}
]
// Approximate the two swings in the review atlas relative to the foot anchor (256,416).
const crescentStrokes=[
 {first:4,radius:10,paths:[
  [[-6,-289],[53,-261],[104,-207],[127,-150],[109,-85],[65,-92]],
  [[62,-244],[97,-190],[114,-130],[103,-96],[72,-62]],
  [[62,-90],[103,-86],[126,-115],[132,-147]]
 ]},
 {first:8,radius:11,paths:[
  [[-157,-234],[-97,-276],[-28,-282],[55,-258],[117,-215],[143,-167],[135,-133],[77,-122]],
  [[-128,-91],[-72,-59],[6,-45],[94,-54],[150,-79],[174,-121]],
  [[-154,-161],[-156,-132],[-125,-94],[-83,-73],[-31,-57],[37,-54],[88,-64]],
  [[-170,-156],[-123,-174],[-50,-175],[34,-166],[111,-154],[149,-133]],
  [[-200,-170],[-165,-223],[-91,-250],[-21,-257],[66,-251],[126,-232],[150,-208],[122,-185],[63,-154]],
  [[-135,-218],[-60,-250],[29,-244],[105,-210],[149,-157],[146,-121],[114,-89],[48,-69],[-50,-68],[-109,-89]],
  [[-178,-136],[-129,-101],[-50,-77],[25,-72],[106,-87],[158,-117]],
  [[-20,-264],[-98,-246],[-151,-191],[-166,-142],[-142,-94],[-91,-64],[-28,-54]],
  [[-203,-157],[-151,-206],[-67,-235],[26,-239],[105,-226],[163,-203]]
 ]}
]
const crescentUnit=80/184
function crescentTargetY(clip,ms){
 return clip.stationary?-35:clip.lift(ms)-clip.beeHeight
}

// Resolve once per distance/trajectory so seeking and skipped render frames give the same hits.
function crescentContacts(clip){
 clip.hits=[]
 for(const stroke of clip.strokes){
  const {radius,paths,first,sx=1,sy=1}=stroke
  for(const [i,path] of paths.entries()){
   const frame=first+i
   // Intersect the round stroke with the bee's 64 × 64 box in unscaled atlas space.
   const x=clip.distance/(crescentUnit*sx),halfW=32/(crescentUnit*sx),halfH=32/(crescentUnit*sy)
   const spans=[]
   for(let j=1;j<path.length;j++){
    const [a,b]=path[j-1],[c,d]=path[j],steps=Math.ceil(Math.hypot(c-a,d-b)/3)
    for(let k=0;k<=steps;k++){
     const dx=Math.max(0,Math.abs(a+(c-a)*k/steps-x)-halfW)
     if(dx>radius)continue
     const y=b+(d-b)*k/steps,h=halfH+Math.sqrt(radius*radius-dx*dx)
     spans.push([y-h,y+h])
    }
   }
   if(!spans.length)continue
   for(let t=clip.start+clip.ends[frame-2];t<clip.start+clip.ends[frame-1];t++){
    const y=crescentTargetY(clip,t)/(crescentUnit*sy)
    if(spans.some(([lo,hi])=>y>=lo&&y<=hi)){
     clip.hits.push({time:t,stroke})
     break
    }
   }
   if(clip.starCrescent&&clip.hits.at(-1)?.stroke===stroke)break
  }
 }
}

function drawCrescent(ctx,art,clip,ms,f,draw){
 const y=crescentTargetY(clip,ms),x=clip.distance
 const count=clip.hits.filter(h=>h.time<=ms).length
 const age=count?ms-clip.hits[count-1].time:Infinity
 const flash=age<170
 if(clip.stationary){
  ctx.translate(455,600)
  ctx.scale(1.55/crescentUnit,1.55/crescentUnit)
 }else{
  const zoom=2.15,height=clip.lift(ms),floor=660
  ctx.fillStyle='rgba(0,0,0,'+(.48-height*.0014)+')'
  ctx.beginPath();ctx.ellipse(530,floor,76-height*.18,9,0,0,Math.PI*2);ctx.fill()
  ctx.translate(530,floor-height*zoom)
  ctx.scale(zoom,zoom)
 }
 // Same 64 px hurtbox, 0.36 sprite scale and foot anchor as the Zone 03 bee.
 ctx.save()
 ctx.translate(x,y)
 ctx.scale(-.36,.36)
 const hurt=bestiary.reactions.bee.hurt,frame=Math.floor(age*hurt.fps/1000)
 const bee=frame<hurt.frames?frame:Math.floor(ms*13/1000)%8
 ctx.drawImage(frame<hurt.frames?art.beeHurt:art.bee,bee%4*256,Math.floor(bee/4)*256,256,256,-128,32/.36-225,256,256)
 ctx.restore()
 if(clip.hitboxes){
  ctx.strokeStyle=flash?'#ff9576':'#a3e9d2'
  ctx.strokeRect(x-32,y-32,64,64)
 }
 ctx.scale(crescentUnit,crescentUnit)
 const air=ms-clip.start
 if(air>=0&&air<clip.ends.at(-1)){
  const stroke=clip.strokes.find(s=>f+1>=s.first&&f+1<=s.first+s.paths.length)
  const path=stroke?.paths[f+1-stroke.first]
  ctx.save()
  if(clip.starCrescent){
   const pos=clip.sprites.crescentBody.pos[f]
   if(!clip.fxOnly)draw('crescentBody',f,...pos)
   // The last fading pose of each slash is stretched but cannot hit.
   if(stroke)ctx.scale(stroke.sx,stroke.sy)
   draw('crescentSlash',f,...pos)
  }else draw(clip.fxOnly?'airSlash':'airCombo',f,-256,-416)
  if(clip.hitboxes&&path){
   ctx.lineWidth=stroke.radius*2
   ctx.lineCap=ctx.lineJoin='round'
   ctx.strokeStyle='#ff965cbf'
   ctx.beginPath()
   for(const [px,py] of path)ctx.lineTo(px,py)
   ctx.stroke()
  }
  ctx.restore()
 }else if(ms<180||ms>=clip.land+250){
  const t=ms<180?ms:ms-clip.land-250
  draw('idle',Math.floor(t/40)%25,-128,-224)
 }else if(air<0||ms>=clip.land){
  const n=air<0?Math.min(3,Math.floor((ms-180)*12/1000)):ms-clip.land<1000/12?4:5
  const s=184/400
  draw('takeoff',n,-256*s,-488*s,s)
 }else{
  const s=184/168
  draw('fall',Math.floor((air-clip.ends.at(-1))/50)%8,-128*s,-228*s,s)
 }
 if(clip.starCrescent&&flash){
  // Play the five X poses from the instant the blade touches the bee.
  const n=clip.ends.findIndex(end=>end>clip.ends[11]+Math.floor(age))
  const [ox,oy]=clip.sprites.crescentX.pos[n]
  draw('crescentX',n,x/crescentUnit+ox-[98,98,90,82,82][n-12],y/crescentUnit+oy+86)
 }
 const result=count?'Trúng '+count+(clip.starCrescent?' / 2':' lần'):air>=clip.ends.at(-1)?'Trượt':'Chưa trúng'
 if(clip.result.textContent!==result)clip.result.textContent=result
 if(air>=0&&air<clip.ends.at(-1))return 'Khung '+(f+1)+' / '+clip.ends.length
 if(ms<180||ms>=clip.land+250)return 'Đứng chờ'
 return air<0?'Bật nhảy':ms<clip.land?'Rơi':'Tiếp đất'
}

// Helmet displacement from pose 1 in Hoshi's 512 px body cells, as in Godot.
const hoshiDashSlashOffsets=[
 [0,0],[0,0],[13,4],[-61,-1],[-61,-1],
 [-61,-1],[-61,-1],[-61,-1],[-61,-1],[-61,-1],
 [-61,-1],[-37,1],[6,2],[48,3],[68,4],
 [88,5],[104,5],[101,3],[-30,-58],[-30,-58]
]

function drawSkillPose(ctx,art,clip,ms,stage){
 const {sprites,key,hoshi}=clip
 const index=k=>{const a=k===key?clip.ends:sprites[k].ends,i=a.findIndex(t=>ms<t);return i<0?a.length-1:i}
 const f=key==='airCombo'?clip.ends.findIndex(end=>ms-clip.start<end):index(key)
 // A fixed camera isolates the source poses. All layers use the same local origin.
 ctx.clearRect(0,0,ctx.canvas.width,ctx.canvas.height)
 ctx.save()
 if(key==='airCombo'){
  const phase=drawCrescent(ctx,art,clip,ms,f,draw)
  ctx.restore()
  return phase
 }
 const zoom=stage?.zoom??(key==='combo'?1.55:key==='dash'?1.25:key==='dart'?1.55:1.94)
 ctx.translate(stage?.x??(key==='dart'?460:key==='combo'?570:640),stage?.y??520)
 const unit=hoshi?({takeoff:400,land:400,hurt:236,death:228,jump:228,dash:356,fall:168,wall:200}[key]||184):192
 const scale=zoom*192/unit
 ctx.scale(scale,scale)
 const feet=hoshi?({takeoff:488,land:488,hurt:250,death:244,jump:244,dash:f<18?450:438,run:227,fall:228,wall:230}[key]||224):228
 function draw(k,n,x,y,s=1){
  const sheet=sprites[k],img=art[k],w=sheet.width/sheet.cols,h=sheet.height/sheet.rows
  const pos=sheet.cells?.[n]??n
  ctx.drawImage(img,pos%sheet.cols*w,Math.floor(pos/sheet.cols)*h,w,h,x,y,w*s,h*s)
 }
 const body=()=>draw(key,f,-clip.width/clip.cols/2,-feet)
 if(key==='combo'&&hoshi){
  for(const k of clip.parts){
   const offsets=sprites[k].pos
   draw(k,f,...(offsets[f]||offsets[0]))
  }
 }else if(key==='dash'&&hoshi){
  const n=f<18?Math.floor(f/3):f-12
  const [dx,dy]=hoshiDashSlashOffsets[f]
  function arc(y,h){
   ctx.drawImage(art.slash,n%4*512,Math.floor(n/4)*256+y,512,h,dx-512,dy-feet+y*2,1024,h*2)
  }
  arc(0,174);body();arc(174,82)
 }else{
  if(key==='dash'&&f>=4)draw('slash',f-4,40-128*1.2,10-feet*1.2,1.2)
  body()
  if(key==='combo'){
   if(f<8)draw('slash1',f,-128,-feet)
   else if(f<16)draw('slash2',f-8,-96,5-feet)
   else if(f>=19)draw('slash3',f-19,-50,-10-feet)
  }
  if(key==='jump')draw('ring',index('ring'),-128,-feet)
  if(key==='wall'){
   const u=unit/80
   draw('dust',Math.floor(ms*12/1000)%6,2*u,-54*u,2*u)
  }
  if(key==='dart'&&f>=9){
   const t=ms-clip.ends[8],x=hoshi?72:57,y=134-feet,u=unit/80
   const flight=sprites.flight,age=t%flight.ends.at(-1)
   if(t<sprites.release.ends.at(-1))draw('release',sprites.release.ends.findIndex(end=>t<end),x-128,y-128)
   draw('flight',flight.ends.findIndex(end=>age<end),x+(.72*t-192*.28)*u,y-flight.height*.14*u,.28*u)
  }
 }
 ctx.restore()
 return 'Khung '+(f+1)+' / '+clip.ends.length
}
