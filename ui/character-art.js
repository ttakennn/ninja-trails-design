const atlasNames={
 skyThrust:'Sky · Đòn 1 · Đâm',skySweep:'Sky · Đòn 2 · Quét ngang',skyCleave:'Sky · Đòn 3 · Bổ xuống',
 crescentBody:'V1 · Star Crescent X · Hoshi',crescentSlash:'V1 · Star Crescent X · Vệt kiếm',crescentX:'V1 · Star Crescent X · Dấu X',
 airCombo:'Sky Combo V2 · Hoshi và FX',airSlash:'Sky Combo V2 · FX riêng',
 cutin:'Cận cảnh',cutfx:'FX trước và sau',ultimate:'Ra chiêu',aura:'FX chiêu cuối',combo:'Combo',trail:'Bụi chân',
 slash1:'Vệt đòn 1',slash2:'Vệt đòn 2',slash3:'Vệt đòn 3',glint:'Ánh lóe',spark:'Tia sáng',hit:'Va chạm',
 dash:'Lướt',slash:'Vệt lướt',dash_hit:'Va chạm khi lướt',ghost:'Dư ảnh',dart:'Ném phi tiêu',release:'Rời tay',
 flight:'Phi tiêu bay',impact:'Phi tiêu va chạm',jump:'Nhảy đôi',ring:'Vòng nhảy',takeoff:'Bật nhảy',land:'Tiếp đất',
 run:'Chạy',idle:'Đứng chờ',fall:'Rơi',wall:'Trượt tường',dust:'Bụi vách',hurt:'Trúng đòn',death:'Gục ngã'
}
function libraryArt(id,section,skills,original=false){
 const {pictures,docs,palette,sprites}=characterArt[id]
 const root=$('artBrowser'),h=id==='hoshi',hero=skillBook[id].name
 if(section==='touch'){
  if(!original){
   touchJumpPreview(root,id,hero,sprites,()=>libraryArt(id,section,skills,true))
   return
  }
  const path='shared/touch-v5/'+id
  const views=[['phone','Điện thoại'],['tablet','Tablet'],h?['cooldown','Đang hồi chiêu']:['pressed','Nhấn Attack']]
  const device=root.querySelector('[data-device][aria-pressed=true]')?.dataset.device
  $('source').textContent=hero+' · Godot / ui/mobile_controls.gd · assets/ui/touch · Zone 03'
  root.innerHTML='<div class="line"><h2>Nút cảm ứng V5 · '+hero+'</h2><div class="touchModes">'+
   views.map(([key,label])=>'<button data-device="'+key+'">'+label+'</button>').join('')+'</div></div>'+
   '<div class="refLayout"><section class="refGroup"><a class="panel touchMedia" target="_blank" href="'+path+'.gif"><img src="'+path+'.gif" alt="Cận cảnh cụm Attack và POW của '+hero+'"></a>'+
   '<article class="panel"><h3>Attack · '+(h?'Kiếm':'Gậy hoa anh đào')+'</h3><p>'+skillBook[id].combo+'</p>'+
   '<div class="links"><a href="#characters/'+id+'/combo">Xem combo →</a><a href="#characters/'+id+'/ultimate">'+skillBook[id].ultimate+' →</a></div></article></section>'+
   '<section class="refGroup"><a class="panel touchMedia" id="touchScreen" target="_blank"><img></a>'+
   '<article class="panel"><h3>Điều khiển trong màn chơi</h3><p>Bên trái dùng để di chuyển và nhảy. Bên phải có Dash, phi tiêu và bình máu ôm quanh Attack. Số ở góc phải cho biết lượng còn lại.</p>'+
   '<p>Các nút hiện ở 70% khi thả và 100% khi nhấn. Khi sẵn sàng, POW sáng 100% với hiệu ứng '+(h?'vàng sao':'hồng anh đào')+'. Viền Dash hiển thị 1 giây hồi chiêu.</p>'+
   '<p>Khi đầy HP, bình nhặt được sẽ vào kho của lượt chơi. Chạm bình hoặc nhấn P trên PC để hồi 30% HP tối đa.</p></article></section></div>'
  const modes=root.querySelectorAll('[data-device]'),screen=$('touchScreen')
  root.querySelector('.touchModes').prepend(button('Thử nút Jump',()=>libraryArt(id,section,skills)))
  for(const btn of modes)btn.onclick=()=>{
   for(const mode of modes)mode.setAttribute('aria-pressed',String(mode===btn))
   screen.firstElementChild.alt=hero+' · '+btn.textContent+' · Mở ảnh gốc'
   screen.firstElementChild.src=screen.href=path+'-'+btn.dataset.device+'.png'
  }
  const selected=Array.from(modes).find(btn=>btn.dataset.device===device)||modes[0]
  selected.click()
  return
 }
 if(section==='references'){
  const labels=['Góc chuẩn · Phải 30°','Chính diện','Nghiêng phải 90°','Mặt sau 180°',h?'Kiếm V2':'Trượng hoa',...h?['Idle chuẩn · 25 khung']:[],'Bốn góc nhìn','Tỉ lệ cơ thể']
  const docTitles=['Tài liệu PDF','Thông số kỹ thuật','RGB · CSV','Bảng màu GPL',...h?['Số đo idle']:[],'Quy tắc AGENTS','Hướng dẫn vẽ']
  root.innerHTML='<div class="refLayout"><section class="panel refMaster"><button data-pic="0" aria-label="Phóng to ảnh chuẩn"><img src="'+pictures[0]+'" alt="'+hero+' góc phải 30°"></button>'+
   '<div><span class="eyebrow">Góc chuẩn · Phải 30°</span><h2>'+hero+'</h2><p>'+(h?'Mũ trắng hai tai sao, kính cam, khăn vàng hai đuôi và võ phục xanh cyan.':'Tai thỏ dài, một hoa năm cánh, kính tím mận và khăn san hô hai đuôi.')+'</p></div></section>'+
   '<section class="refGroup"><h2>Đối chiếu thiết kế</h2><p>Góc chính diện, ngang và sau dùng để đối chiếu cấu trúc. Khi vẽ kỹ năng, giữ góc phải 30°.</p>'+
   '<div class="refTiles">'+pictures.slice(1).map((src,i)=>'<button data-pic="'+(i+1)+'"><img alt="" src="'+src+'">'+labels[i+1]+'</button>').join('')+'</div>'+
   '<article class="panel"><h3>Quy cách sprite</h3><p>PNG trong suốt · Ô 256 × 256 px · Không khoảng đệm. '+
   (h?'Idle chuẩn cao 183–184 px, chân tại Y = 224.':'AGENTS chưa khóa tỉ lệ idle. Xem chuyển động hiện dùng ở mục Kỹ năng.')+
   ' Từng atlas Godot giữ kích thước thực của tệp.</p><div class="links">'+docs.map((src,i)=>'<a target="_blank" href="'+src+'">'+docTitles[i]+' ↗</a>').join('')+'</div></article></section></div>'
  for(const btn of root.querySelectorAll('[data-pic]'))btn.onclick=()=>{
   const i=+btn.dataset.pic,src=pictures[i],label=hero+' · '+labels[i]
   $('filename').textContent=label
   $('origin').textContent=src
   $('full').alt=label
   $('full').onload=()=>$('origin').textContent=$('full').naturalWidth+' × '+$('full').naturalHeight+' px · '+src
   $('full').src=$('original').href=src
   $('lightbox').showModal()
  }
  return
 }
 if(section==='palette'){
  root.innerHTML='<div class="line"><div><h2>Bảng màu '+hero+'</h2><p>'+palette.length+' mẫu từ RGB.csv · Chọn một màu để sao chép mã HEX.</p></div>'+
   '<div class="links"><a href="'+docs[2]+'">Tải CSV ↗</a><a href="'+docs[3]+'">Tải GPL ↗</a></div></div><output id="colorResult" aria-live="polite"></output>'+
   Array.from(new Set(palette.map(row=>row[0]))).map(group=>'<h3>'+group+'</h3><div class="swatches">'+palette.filter(row=>row[0]===group).map(([,code,label,hex])=>
    '<button data-hex="'+hex+'"><i style="background:'+hex+'"></i><span>'+label+'<small>'+code+' · '+hex+'</small></span></button>').join('')+'</div>').join('')
  for(const btn of root.querySelectorAll('[data-hex]'))btn.onclick=async()=>{
   const hex=btn.dataset.hex
   const note=btn.querySelector('small'),text=note.dataset.label||note.textContent
   note.dataset.label=text
   try{await navigator.clipboard.writeText(hex);note.textContent='Đã chép '+hex;setTimeout(()=>{note.textContent=text},1200)}
   catch{$('colorResult').textContent='Mã màu '+hex;window.prompt('Sao chép mã HEX',hex)}
  }
  return
 }
 root.innerHTML='<div class="line assethead"><h2>Atlas Godot · '+hero+'</h2><input id="sheetQuery" type="search" placeholder="Tìm kỹ năng, FX, tên tệp…" aria-label="Tìm atlas"></div>'+
  '<div class="sheetGrid"></div><p id="noSheet" hidden>Không tìm thấy atlas phù hợp.</p>'
 const grid=root.querySelector('.sheetGrid')
 const unique=Object.keys(sprites).filter(k=>k!=='land')
 sheetCards(grid,sprites,unique)
 const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d')
 const terms=unique.map(k=>normalize([atlasNames[k],sprites[k].source,...skills.filter(s=>s.parts.some(p=>sprites[p].src===sprites[k].src)).map(s=>s.name)].join(' ')))
 $('sheetQuery').oninput=e=>{
  const q=normalize(e.target.value.trim())
  Array.from(grid.children).forEach((btn,i)=>btn.hidden=!terms[i].includes(q))
  $('noSheet').hidden=terms.some(t=>t.includes(q))
 }
}
async function touchJumpPreview(root,id,hero,sprites,showOriginal){
 const controls='<div class="touchPad">'+
  '<i class="padAttack"></i><i class="padDash"></i><i class="padDart" data-count="20"></i><i class="padPotion" data-count="2"></i><i class="padPow"></i>'+
  '<button class="padJump" aria-label="Nhảy hoặc nhảy đôi" disabled></button></div>'
 const tablet=root.querySelector('[data-device=tablet][aria-pressed=true]')
 $('source').textContent=hero+' · Bản thử nút Jump · Trại mật, Zone 03'
 root.innerHTML='<div class="line"><h2>Nút cảm ứng · '+hero+'</h2><div class="touchModes">'+
  '<button data-device="phone">Điện thoại</button><button data-device="tablet">Tablet</button></div></div>'+
  '<div class="refLayout touchDemo"><section class="refGroup">'+
  '<div class="panel padDetail">'+controls+'</div>'+
  '<article class="panel"><h3>Jump · Nhảy đôi</h3><p>Chạm nút người bật nhảy cạnh Attack. Chạm lần nữa trước khi '+hero+' tiếp đất để nhảy đôi.</p>'+
  '<div class="links"><a href="#characters/'+id+'/jump">Xem hoạt ảnh →</a><a href="shared/touch-v5/jump.png" target="_blank">Ảnh nút Jump ↗</a></div></article></section>'+
  '<section class="panel"><div class="jumpScene"><canvas height="720" aria-label="'+hero+' tại Trại mật"></canvas>'+
  '<div class="touchPad"><i class="padLeft"></i><i class="padRight"></i></div>'+controls+'</div>'+
  '<div class="line caption"><span>Chạm Jump để nhảy. Thử thời gian hồi và vật phẩm ở bảng PC bên dưới.</span><output>Đang tải…</output></div>'+
  '<h3>HUD trên PC</h3><div class="touchModes pcSkills"><button data-skill="dash">[E] Dash</button><button data-skill="ultimate">[Q] Tuyệt kỹ</button>'+
  '<button data-skill="dart"></button><button data-skill="potion"></button></div>'+
  '<div class="line caption"><strong data-hp></strong><button data-injure>Thử với 50% HP</button><button data-respawn>Về checkpoint</button></div>'+
  '<small>Bấm để thử bộ đếm. Hai bình máu là ví dụ. Hồi sinh hoặc về checkpoint hồi đầy HP và đặt lại 20 phi tiêu. Đi ngang cờ giữ nguyên cả hai.</small></section></div>'
 root.querySelector('.touchModes').append(button('Xem V5 gốc',showOriginal))
 const scene=root.querySelector('.jumpScene'),canvas=scene.querySelector('canvas'),ctx=canvas.getContext('2d')
 const status=root.querySelector('output'),buttons=root.querySelectorAll('.padJump'),modes=root.querySelectorAll('[data-device]')
 for(const mode of modes)mode.onclick=()=>{
  for(const other of modes)press(other,other===mode)
  scene.dataset.device=mode.dataset.device
  canvas.width=mode.dataset.device==='phone'?1608:960
 }
 modes[tablet?1:0].click()
 const [dash,ultimate,dart,potion]=root.querySelectorAll('[data-skill]')
 const hpLabel=root.querySelector('[data-hp]')
 const dartPads=root.querySelectorAll('.padDart'),potionPads=root.querySelectorAll('.padPotion')
 let hp=70,darts=20,potions=2
 function updateCounts(){
  hpLabel.textContent=hp+' / 70 HP'
  dart.textContent='Phi tiêu ×'+darts;dart.disabled=!darts
  potion.textContent='[P] Bình ×'+potions;potion.disabled=!potions||hp===70
  for(const pad of dartPads)pad.dataset.count=darts
  for(const pad of potionPads)pad.dataset.count=potions
 }
 dart.onclick=()=>{darts--;updateCounts()}
 potion.onclick=()=>{potions--;hp=Math.min(70,hp+21);updateCounts()}
 root.querySelector('[data-injure]').onclick=()=>{hp=35;updateCounts()}
 root.querySelector('[data-respawn]').onclick=()=>{hp=70;darts=20;updateCounts()}
 updateCounts()
 const cooldowns=[
  [dash,'[E] Dash',1000,root.querySelectorAll('.padDash')],
  [ultimate,'[Q] Tuyệt kỹ',5000,root.querySelectorAll('.padPow')]
 ]
 for(const [btn,label,ms,pads] of cooldowns){
  btn.textContent=label+' ✓'
  btn.onclick=()=>{
   btn.disabled=true
   const start=performance.now()
   function tick(now){
    if(!scene.isConnected)return
    const left=Math.max(0,start+ms-now)
    const text=label+' '+(left?(Math.ceil(left/100)/10).toFixed(1)+'s':'✓')
    if(btn.textContent!==text)btn.textContent=text
    for(const pad of pads){
     pad.classList.toggle('charging',left>0)
     pad.style.setProperty('--progress',(1-left/ms)*360+'deg')
    }
    if(left)requestAnimationFrame(tick)
    else btn.disabled=false
   }
   tick(start)
  }
 }
 const art={},clips={}
 try{
  await Promise.all(['idle','takeoff','jump','ring','fall','land'].map(key=>{
   clips[key]={...sprites[key],key,sprites,hoshi:id==='hoshi'}
   art[key]=new Image()
   art[key].src=sprites[key].src
   return art[key].decode()
  }))
 }catch{
  status.textContent='Không tải được hoạt ảnh '+hero
  return
 }
 // Each tap restarts the vertical impulse at the current height, including on descent.
 const speed=850,gravity=2500
 let jumps=0,start=0,lift=0,landing=-Infinity
 const height=now=>{
  const t=(now-start)/1000
  return Math.max(0,lift+speed*t-gravity*t*t/2)
 }
 function jump(){
  const now=performance.now()
  if(now>=landing)jumps=0
  if(jumps===2)return
  lift=jumps?height(now):0
  start=now
  jumps++
  landing=now+1000*(speed+Math.sqrt(speed*speed+2*gravity*lift))/gravity
  for(const btn of buttons)btn.animate([{transform:'scale(.91)',opacity:1},{transform:'scale(1)',opacity:.7}],160)
 }
 for(const btn of buttons){
  btn.disabled=false
  btn.onpointerdown=e=>{if(e.button===0&&e.isPrimary)jump()}
  btn.onclick=e=>{if(e.detail===0)jump()}
 }
 function paint(now){
  if(!scene.isConnected||$('characterView').hidden)return
  if(now>=landing)jumps=0
  const elapsed=now-start,fallAt=jumps===2?Math.max(speed/gravity*1000,sprites.jump.ends.at(-1)):speed/gravity*1000
  let key='idle',ms=now%sprites.idle.ends.at(-1)
  if(jumps){
   key=jumps===2?'jump':'takeoff'
   ms=elapsed
   if(elapsed>=fallAt){key='fall';ms=(elapsed-fallAt)%sprites.fall.ends.at(-1)}
  }else if(now-landing<sprites.land.ends.at(-1)){
   key='land'
   ms=now-landing
  }
  const label={idle:'Sẵn sàng',takeoff:'Nhảy',jump:'Nhảy đôi',fall:'Đang rơi',land:'Tiếp đất'}[key]
  if(status.textContent!==label)status.textContent=label
  drawSkillPose(ctx,art,clips[key],ms,{x:canvas.width/2,y:525-(jumps?height(now):0),zoom:80/192})
  requestAnimationFrame(paint)
 }
 paint(performance.now())
}
function sheetCards(grid,sprites,keys){
 grid.innerHTML=keys.map(k=>{
  const s=sprites[k],file=s.src.split('/').pop()
  const title=k==='takeoff'&&keys.length>2?'Bật nhảy và tiếp đất':atlasNames[k]
  return '<button title="'+file+'"><img loading="lazy" src="'+s.src+'" alt=""><strong>'+title+'</strong><small>'+s.cols+' × '+s.rows+' ô · '+s.width/s.cols+' × '+s.height/s.rows+' px</small></button>'
 }).join('')
 Array.from(grid.children).forEach((btn,i)=>btn.onclick=()=>openSheet(sprites,keys[i]))
}
function openSheet(sprites,key){
 const sheet=sprites[key],modal=$('sheetDialog'),image=new Image()
 const ctx=$('sheetCanvas').getContext('2d'),seek=$('sheetSeek'),play=$('sheetPlay')
 const w=sheet.width/sheet.cols,h=sheet.height/sheet.rows
 const tracks=key==='cutfx'?[['Lớp sau',sheet,0],['Lớp trước',sheet,sheet.ends.length]]:
  ['land','takeoff'].includes(key)?[['Bật nhảy',sprites.takeoff,0],['Tiếp đất',sprites.land,0]]:[[atlasNames[key],sheet,0]]
 let frame=0,track,offset,animation
 $('sheetName').textContent=sheet.source.split('/').pop()
 $('sheetPath').textContent=(sheet.previewOnly?'':'res://')+sheet.source
 $('sheetOriginal').href=image.src=sheet.src
 $('sheetImage').src=sheet.src
 $('sheetTracks').replaceChildren()
 function paint(){
  const index=(track.cells?.[frame]??frame)+offset
  const scale=Math.min(448/w,320/h)
  ctx.clearRect(0,0,512,360)
  // Center the original 256 px design cell in the 512 × 360 viewer.
  if(key==='cutin')drawCutinPose(ctx,image,sheet,frame,96,20,320/256)
  else ctx.drawImage(image,index%sheet.cols*w,Math.floor(index/sheet.cols)*h,w,h,256-w*scale/2,180-h*scale/2,w*scale,h*scale)
  seek.value=frame
  $('sheetNumber').textContent=(frame+1)+' / '+track.ends.length
 }
 function stop(){
  cancelAnimationFrame(animation)
  animation=0
  play.textContent='Phát'
 }
 function select(i){
  stop()
  track=tracks[i][1];offset=tracks[i][2];frame=sheet.poster??0
  seek.max=track.ends.length-1
  $('sheetSize').textContent=sheet.width+' × '+sheet.height+' px · Ô '+w+' × '+h+' px · '+track.ends.length+' khung · '+track.ends.at(-1)+' ms'
  Array.from($('sheetTracks').children).forEach((btn,k)=>press(btn,k===i))
  paint()
 }
 modal.onclose=stop
 ctx.clearRect(0,0,512,360)
 $('sheetSize').textContent='Đang tải…'
 $('sheetNumber').textContent=''
 play.disabled=seek.disabled=true
 modal.showModal()
 image.decode().then(()=>{
  if(!modal.open||$('sheetImage').src!==image.src)return
  tracks.forEach(([name],i)=>$('sheetTracks').append(button(name,()=>select(i))))
  play.disabled=seek.disabled=false
  select(key==='land'?1:0)
  seek.oninput=()=>{stop();frame=+seek.value;paint()}
  play.onclick=()=>{
   if(animation){stop();return}
   play.textContent='Tạm dừng'
   const start=performance.now()-(frame===track.ends.length-1?0:track.ends[frame-1]||0)
   function tick(now){
    frame=track.ends.findIndex(end=>end>Math.max(0,now-start)%track.ends.at(-1))
    paint()
    animation=requestAnimationFrame(tick)
   }
   animation=requestAnimationFrame(tick)
  }
 }).catch(()=>{$('sheetSize').textContent='Không tải được atlas'})
}
