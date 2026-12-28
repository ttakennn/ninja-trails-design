let entry,area,view='map',group='',routeVersion=0
const scripts=new Map()
function loadScript(path){
 if(!scripts.has(path))scripts.set(path,new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=path;script.onload=resolve
  script.onerror=()=>{scripts.delete(path);reject(Error('Không đọc được '+path))}
  document.head.append(script)
 }))
 return scripts.get(path)
}
for(const [key,world] of Object.entries(worlds))$('world').add(new Option(world.title,key))
$('world').onchange=()=>location.hash=$('world').value+'/'+Object.keys(worlds[$('world').value].zones)[0]
function sidebar(map){
 $('world').value=map
 $('zones').replaceChildren()
 for(const z of Object.values(registry).filter(z=>z.map===map)){
  const link=document.createElement('a')
  link.href='#'+z.id
  const star=z.hasSecret?' <span class="secretStar" role="img" aria-label="Có khu bí mật" title="Có khu bí mật">★</span>':''
  link.innerHTML='<img alt="" src="'+z.path+z.cover+'"><span><small>ZONE '+z.number+star+'</small>'+z.title+'</span>'
  if(z===entry)link.setAttribute('aria-current','page')
  $('zones').append(link)
 }
 for(const a of document.querySelectorAll('.library a')){
  a.setAttribute('aria-current',a.hash==='#'+location.hash.slice(1).split('/')[0]?'page':'false')
 }
}
function changeLevel(i){
 if(i!==level)hasHydrangeaKey=false
 level=i
 Array.from($('levels').children).forEach((b,j)=>press(b,j===level))
 if(!$('bestiary').hidden){bestiary.show(location.hash.slice(1),$('bestiary').dataset.clip);return}
 render()
}
for(const [i,d] of difficulties.entries())$('levels').append(button(d,()=>changeLevel(i)))
press($('levels').firstChild,true)
document.addEventListener('keydown',e=>{
 if($('levels').hidden||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,select')||$('lightbox').open)return
 if(['1','2','3'].includes(e.key))changeLevel(Number(e.key)-1)
})
for(const b of $('tabs').children)b.onclick=()=>{view=b.dataset.view;render()}
async function navigate(){
 const current=++routeVersion
 const id=location.hash.slice(1)||Object.keys(registry)[0]
 const shared=id==='shared'||id==='shared/miso'
 const resources=id==='resources'
 const references=id==='references'
 const village=id==='village'
 $('villageReview').hidden=!village
 const screens=id==='gameplay'||id.startsWith('gameplay/')
 $('gameScreens').hidden=!screens
 if(!screens&&$('screenDialog').open)$('screenDialog').close()
 $('references').hidden=true
 const creatures=id==='bestiary'||id.startsWith('bestiary/')
 bestiary.close()
 const characters=id==='characters'||id.startsWith('characters/')
 if(characters&&!$('characterView').hidden){showCharacter(id);return}
 if(shared&&!$('shared').hidden)return
 $('error').hidden=true
 $('heroPicker').hidden=$('characterView').hidden=!characters
 $('levels').hidden=$('levelHint').hidden=characters||resources||references||screens||village
 $('zoneHeader').classList.remove('pinned')
 $('zoneHeader').classList.toggle('libraryHeader',shared||characters||resources||creatures||screens||village)
 $('assetsView').querySelector('h2').textContent=resources?'Atlas và hiệu ứng đang dùng':'Thư viện của Zone'
 $('workspace').hidden=$('shared').hidden=$('samples').hidden=true
 showKit([])
 entry=null
 if(shared||characters||resources||creatures||references){
  sidebar($('world').value)
  $('crumb').textContent='Ninja Trails  /  Thư viện'
 }
 if(village){
  sidebar($('world').value)
  $('crumb').textContent='Ninja Trails  /  Làng Ninja'
  $('title').textContent='Làng Ẩn Trúc · V2'
  $('source').textContent=villageV2.world.join(' × ')+' · maps/village/layout.js'
  showVillageReview()
 }else if(screens){
  sidebar($('world').value)
  $('crumb').textContent='Ninja Trails  /  Gameplay'
  $('title').textContent='Màn hình game'
  showGameScreen(id)
 }else if(creatures){
  $('title').textContent='Quái/Boss'
  $('source').textContent='Zone 01–09 · enemy.gd · route_enemy.gd · loot.gd · route_stage.gd'
  try{
   await Promise.all(bestiary.zones.map(z=>loadScript(z.path+'tilemap/layout.js')))
   if(current!==routeVersion)return
   bestiary.show(id)
  }catch(e){if(current===routeVersion)showError(e.message)}
 }else if(references){
  $('title').textContent='Tham khảo'
  $('source').textContent='Kho tư liệu Godot và ban-do-game · Giữ nguyên đường dẫn gốc'
  try{
   await loadScript('references/catalog.js')
   if(current!==routeVersion)return
   showReferences()
   $('references').hidden=false
  }catch(e){if(current===routeVersion)showError(e.message)}
 }else if(resources){
  $('title').textContent='Tài nguyên dùng chung'
  $('source').textContent='shared/items · shared/enemies'
  $('workspace').hidden=$('assetsView').hidden=false
  $('mapView').hidden=$('gameView').hidden=true
  group=$('findAsset').value=''
  gallery()
 }else if(characters){
  $('title').textContent='Nhân vật'
  showCharacter(id)
 }else if(shared){
  $('title').textContent='Quy tắc & hoạt ảnh'
  $('source').textContent='Box-Kit / box-v1 · enemy.gd · loot.gd · route_stage.gd'
  $('shared').hidden=false
  render()
 }else{
  const honeyRoom=id==='dalat/sunny/03-trai-mat/hang-mat'
  const roomId=id.split('/')[3]
  const z=registry[roomId?id.split('/').slice(0,3).join('/'):id]
  if(!z){showError('Chưa có dữ liệu cho Zone này. Hãy chọn lại từ danh sách.');sidebar($('world').value);return}
  try{
   await Promise.all(['zone.js','tilemap/layout.js','assets.js'].map(file=>loadScript(z.path+file)))
   if(current!==routeVersion)return
   entry=z;area=z.areas[0];group=''
   if(z.info.gameplay===sunnyGameplay)prepareSunny(z)
   if(roomId&&!honeyRoom){
    area=z.areas.find(a=>a.id===roomId&&allowed(a,level))||area
    view='map'
   }
   if(honeyRoom){
    area=z.areas.find(a=>a.id==='z03_room');view='map'
    press($('foes'),true);press($('items'),true)
   }
   $('findAsset').value=''
   sidebar(z.map)
   $('crumb').textContent=worlds[z.map].title+'  /  Zone '+z.number
   $('title').textContent=z.title
   $('source').textContent=z.info.source
   $('zoneHeader').classList.add('pinned')
   $('workspace').hidden=false
   $('areas').replaceChildren(...z.areas.map(a=>button(z.info.areas[a.id].label,()=>{
    area=a;view='map';render()
   })))
   render(honeyRoom?'z03_room:bear':undefined)
  }catch(e){if(current===routeVersion)showError(e.message)}
 }
 document.title=$('title').textContent+' · Ninja Trails'
 window.scrollTo(0,0)
}
function scrollToMap(id){
 const target=$(id)
 target.style.scrollMarginTop=$('zoneHeader').offsetHeight+'px'
 target.scrollIntoView({block:'start'})
}
function render(pointId){
 const shared=!entry
 if(entry?.info.gameplay===sunnyGameplay)entry.info.kit=sunnyKit(entry)
 if(shared&&$('shared').hidden)return
 $('samples').hidden=!shared&&view!=='game'
 showKit(shared?[0,1,2,3,4,5,6,7,8,9,10]:view==='game'?entry.info.kit:[],shared,entry?.info.kitLabels)
 $('allSamples').hidden=shared
 $('sampleTitle').textContent=shared?'Hoạt ảnh dùng chung':'Vật phẩm trong Zone '+entry.number
 $('sampleNote').textContent=shared||entry.info.kit.includes(9)?'Bấm Thùng Common để thử tỉ lệ rơi theo độ khó. Bấm Phi tiêu để xem hiệu ứng nhặt. Màu bình máu thay đổi theo độ khó.':'Chọn vật phẩm để xem hoạt ảnh. Các mẫu được lấy từ khung hình của từng vật phẩm.'
 if(entry?.info.kitLabels)$('sampleNote').textContent='Bấm Thùng Common hoặc Cụm hũ mật để thử vật phẩm rơi. Chọn Rương chung để xem các nhóm canh. Vào Hang mật bí ẩn để hạ Gấu và mở Rương Vàng.'
 $('sequences').replaceChildren()
 if(shared){sharedRules();return}
 for(const b of $('tabs').children)press(b,b.dataset.view===view)
 if(!allowed(area,level))area=entry.areas[0]
 $('areas').hidden=entry.areas.filter(a=>allowed(a,level)).length<2||view!=='map'
 Array.from($('areas').children).forEach((b,i)=>{
  b.hidden=!allowed(entry.areas[i],level)
  press(b,entry.areas[i]===area)
 })
 for(const v of ['map','game','assets'])$(v+'View').hidden=view!==v
 if(view==='map')viewport.open(entry,area,pointId).catch(e=>showError(e.message))
 if(view==='game')gameplay()
 if(view==='assets')gallery()
}
function table(headers,rows,highlight=level){
 return '<div class="panel scroll"><table><thead><tr>'+headers.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
 rows.map((row,i)=>'<tr class="'+(highlight===i?'on':'')+'">'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function notes(items){
 return '<div class="notes">'+items.map(([title,body])=>'<article class="panel"><h3>'+title+'</h3><p>'+body+'</p></article>').join('')+'</div>'
}
function hurtExample(){
 const base='shared/enemies/',zones=registry['dalat/sunny/02-doi-thong'].path+'enemies/'
 // Atlas prefix, cell width/height, hurt and death clips [columns, frames, fps].
 const clips=[
  ['Bé Dâu',zones+'slime-',196,196,[3,6,26],[4,8,13]],
  ['Sóc Nâu thường',zones+'squirrel-',196,196,[3,6,26],[4,8,12]],
  ['Hoa Cẩm Tú Cầu',bestiary.hydrangeaBase+'hydrangea-',196,196,[3,6,26],[5,10,14]],
  ['Ong Mật thường',base+'bee-',256,256,[4,4,24],[3,6,12]],
  ['Ốc Sên',base+'snail-',38,24,[5,5,20]]
 ]
 const card=$('hurtDemo'),canvas=card.querySelector('canvas'),ctx=canvas.getContext('2d')
 const picker=card.querySelector('select'),status=card.querySelector('output')
 const [strike,finish,reset]=card.querySelectorAll('button')
 clips.forEach(([name],i)=>picker.add(new Option(name,i)))
 let animation,art,count=0
 function paint(index,frame,cols){
  const [,,w,h]=clips[picker.value],size=w===38?152:144
  ctx.imageSmoothingEnabled=w!==38
  ctx.clearRect(0,0,192,160)
  ctx.drawImage(art[index],frame%cols*w,Math.floor(frame/cols)*h,w,h,96-size/2,140-size*h/w,size,size*h/w)
 }
 function restart(){
  cancelAnimationFrame(animation)
  count=0
  strike.disabled=finish.disabled=false
  paint(0,0,1)
  status.textContent='Sẵn sàng'
 }
 async function load(){
  cancelAnimationFrame(animation)
  strike.disabled=finish.disabled=reset.disabled=true
  status.textContent='Đang tải…'
  const [,prefix,w]=clips[picker.value]
  const images=art=(w===38?['idle','hit']:['idle','hurt','death']).map(clip=>{
   const img=new Image()
   img.src=prefix+clip+'.png'
   return img
  })
  try{
   await Promise.all(images.map(img=>img.decode()))
   if(art!==images)return
   reset.disabled=false
   restart()
  }catch{if(art===images)status.textContent='Không tải được atlas'}
 }
 function hit(lethal){
  cancelAnimationFrame(animation)
  strike.disabled=finish.disabled=lethal
  const [,,,,hurt,death]=clips[picker.value],start=performance.now()
  count++
  function draw(now){
   if(!card.isConnected)return
   const elapsed=(now-start)/1000,after=elapsed-hurt[1]/hurt[2]
   if(after>=0&&(!lethal||!death||after>=death[1]/death[2])){
    if(lethal)ctx.clearRect(0,0,192,160)
    else paint(0,0,1)
    status.textContent='Đòn '+count+(lethal?' · Đã hạ':' · Sẵn sàng')
    return
   }
   const [cols,,fps]=after<0?hurt:death
   paint(after<0?1:2,Math.floor((after<0?elapsed:after)*fps),cols)
   status.textContent='Đòn '+count+(after<0?' · Trúng đòn':' · Gục')
   animation=requestAnimationFrame(draw)
  }
  draw(start)
 }
 picker.onchange=load
 strike.onclick=()=>hit(false)
 finish.onclick=()=>hit(true)
 reset.onclick=restart
 load()
}
function sharedRules(){
 $('ruleDetails').innerHTML='<p>Quy tắc chiến đấu và vật phẩm áp dụng cho các Zone. Mỗi Zone liệt kê riêng các mẫu đang dùng và ngoại lệ.</p>'+
 table(['Độ khó','Rương chung','Thùng gỗ','Rơi bình','Rơi phi tiêu','Hiệu ứng bình','Xu / quái thường','Đồ hiếm từ quái thường'],difficulties.map((d,i)=>[
 d,chestCoins[i].join('–')+' xu',boxCoins[i].join('–')+' xu',chances[i]+'%',dartChances[i]+'%',['Ivory','Silver','Orbit'][i],(2+i)+'–'+(4+i),'0%'
 ]))+notes([
 ['Rương chung & thùng gỗ','Hạ hết nhóm quái canh từng rương để mở khóa. Rương Boss xuất hiện nơi Boss gục, trên sàn gần nhất bên dưới. Đến gần để mở ngay. Xu và vật phẩm hiện trên rương. Thùng Common chặn chạy và lướt, có thể đứng lên và vỡ sau 1 đòn. Ở Zone 03, một cụm hai hũ mật có cùng va chạm và phần thưởng với một thùng. Xu được chọn ngẫu nhiên trong khoảng tương ứng. Thùng tiếp tế ở Zone 09 cần 2 đòn, rơi 1–3 bình máu và 10–15 phi tiêu.'],
 ['Bình máu','Khi thiếu máu, nhặt bình sẽ tự hồi 30% HP tối đa. Khi đầy máu, bình được cất trong lượt chơi hiện tại và không lưu vào hồ sơ. Chạm nút bình hoặc nhấn P trên PC để dùng khi thiếu máu. Chọn độ khó để đổi hiệu ứng quanh bình.'],
 ['Phi tiêu','Mỗi thùng gỗ thường có thể rơi 1 phi tiêu, độc lập với bình máu. Chạm để nhặt, kể cả khi đã có 20. Hai vòng sáng xanh ngọc và bạc đan quanh phi tiêu, rồi tan thành tia sáng bốn cánh khi nhặt. Hiệu ứng dùng chung cho Hoshi và Miso ở cả ba mức.'],
 ['Hồi sinh & checkpoint','Bắt đầu với 20 phi tiêu. Hồi sinh hoặc được đưa về checkpoint sẽ hồi đầy HP và đặt lại đúng 20 phi tiêu. Đi ngang cờ chỉ lưu điểm hồi sinh.'],
 ['Điều khiển','Dash hồi sau 1 giây, tuyệt kỹ sau 5 giây. PC hiển thị cả hai bộ đếm, số phi tiêu và bình máu dự trữ.'],
 ['Quái thường · Hurt','Mỗi lần mất HP, quái phát lại Hurt từ khung đầu, kể cả khi đang ra đòn, hồi sức hoặc vừa trúng đòn. Không có thời gian chờ. Combo mặt đất tính một lần mỗi nhát trên mỗi mục tiêu. Nhảy + đánh V2 của Hoshi tính một lần mỗi khung hoạt ảnh chạm từng quái.'],
 ['Đòn kết liễu','Ghi nhận hạ quái và phần thưởng ngay khi HP về 0. Phát hết Hurt rồi mới chạy Death. Ốc Sên phát Hit rồi biến mất. Boss và mini-boss dùng cơ chế riêng.'],
 ['Vật phẩm từ quái','Quái thường ở mọi Zone không rơi vật phẩm hiếm. Lần đầu hạ mỗi loài nhận 1 vật phẩm thường, các lần sau tùy loài và độ khó. Sóc Nâu ở Zone 02 dùng tỉ lệ theo độ khó ngay từ lần đầu. Tại Zone 03, Mật Ong Hổ Phách chỉ có trong Rương Vàng sau khi hạ Gấu Mật Rừng.'],
 ['Rương Vàng Golem Cẩm Tú Cầu','Mỗi lần mở, kể cả lần đầu, có '+sunnyBosses.golem.crystalChance[1]+'% cơ hội nhận 1 Cẩm Tú Pha Lê ở Trung bình (Zone 05) và '+sunnyBosses.golem.crystalChance[2]+'% ở Khó (Zone 05). Rương luôn cho thêm 1 Chìa Khóa Cẩm Tú.'],
 ['Rương Vàng Golem Trà My Đỏ','Zone 06 · Lần đầu nhận 1 Lõi Đá Hoa, các lần sau thêm 18 xu. Mỗi lần mở có '+sunnyBosses.red_golem.fragmentChance.join('% / ')+'% cơ hội nhận thêm 1 Mảnh Trà My Đỏ theo độ khó.'],
 ['Tọa độ bản đồ','Đơn vị px, X tăng sang phải và Y tăng xuống. Vị trí quái và đồ vật tính tại chân. Đường vàng là sàn một chiều, đường xanh là khối đặc.']
 ])+'<article id="hurtDemo" class="panel"><canvas width="192" height="160" aria-label="Hoạt ảnh quái thường trúng đòn"></canvas>'+
 '<div><h3>Thử hoạt ảnh Hurt</h3><p>Bấm Đánh liên tiếp để xem hoạt ảnh bắt đầu lại. Chọn Kết liễu để xem đòn cuối.</p>'+
 '<div class="line"><select aria-label="Quái thường"></select><button>Đánh</button><button>Kết liễu</button><button>Đặt lại</button><output></output></div></div></article>'+
 '<details><summary>Ảnh và GIF tham khảo</summary><div class="links">'+['universal-chest.gif','item-fx-v3.gif','potion-fx-v2.gif','potion-fx.gif','box.png','chest.png','heal.png'].map(f=>'<a href="references/ban-do-game/shared/references/'+f+'" target="_blank">'+f+' ↗</a>').join('')+'</div></details>'
 hurtExample()
}
function showChestGroups(areas,info){
 const section=document.createElement('section')
 section.id='chestGroups'
 section.innerHTML='<h2>Nhóm canh rương · '+difficulties[level]+'</h2>'
 for(const a of areas){
  for(const chest of a.chests.filter(p=>allowed(p,level)&&p.requires_defeats)){
   const guards=guardIds(chest,a,level).map(id=>{
    const foe=a.enemies.find(p=>p.id===id)
    return guardName(foe,info)+' (X = '+foe.feet[0]+')'
   })
   const link=button('',()=>{
    area=a;view='map'
    press($('items'),true);press($('foes'),true)
    $('search').value='';render(chest.id)
    scrollToMap('guardTargets')
   })
   link.innerHTML='<strong>'+pointName(info,chest)+'</strong><span>'+(guards.join(' + ')||info.areas[a.id].label)+'</span><b>Thử trên bản đồ →</b>'
   section.append(link)
  }
 }
 if(section.childElementCount>1)$('gameView').querySelector('.scroll').after(section)
}
function showEncounters(info){
 const section=$('encounters')
 section.innerHTML='<div class="line"><h2>Thứ tự gặp · '+difficulties[level]+'</h2><span>Chọn một mốc để xem trên bản đồ</span></div><p>'+info.plan[level]+'</p>'
 let number=0
 for(const a of entry.areas){
  if(!allowed(a,level))continue
  const traps=a.traps.filter(p=>p.feet&&p.active_difficulties.includes(keys[level]))
  const chests=a.chests.filter(p=>p.style!=='golden'&&!p.profile)
  const points=[...a.enemies,...a.objects,...chests,...traps].filter(p=>allowed(p,level)).sort((a,b)=>a.feet[0]-b.feet[0])
  if(info.areas[a.id].upperStops){
   addRow(a,'Trại mật',points.filter(p=>p.feet[1]>=0))
   addRow(a,'Tán thông',points.filter(p=>p.feet[1]<0))
  }else addRow(a,info.areas[a.id].label,points)
 }
 function addRow(a,label,points){
  if(!points.length)return
  const row=document.createElement('div')
  row.innerHTML='<strong>'+label+'</strong>'
  for(const p of points){
   const enemy=enemies[p.kind]||p.boss
   const type=sunnyBosses[p.profile]?.name||p.label||(p.active_difficulties||p.kind==='bear'?pointName(info,p):p.boss?'Sóc Boss':p.style==='golden'?'Rương Vàng':enemy?enemy.title:p.kind==='jar'?'Cụm hũ mật':p.kind==='box'?(info.kitLabels?.[7]||'Thùng gỗ'):p.kind==='wall'?'Cửa':'Rương chung')
   const b=button('',()=>{
    area=a;view='map'
    press($(enemy?'foes':'items'),true)
    $('search').value='';render(p.id)
    scrollToMap('mapView')
   })
   b.title=pointName(info,p)+' · ('+p.feet.join(', ')+')'
   b.className=p.boss?'guardian':enemy?'foe':''
   b.innerHTML='<small>'+String(++number).padStart(2,'0')+' · X '+p.feet[0]+'</small>'+type+(p.kind==='box'&&a.objects.some(q=>q!==p&&q.kind==='box'&&q.feet[0]===p.feet[0])?' · '+(p.surface==='pine_slope'?'Dưới':'Trên'):'')
   row.append(b)
  }
  section.append(row)
 }
}
function showGuardian(room){
 const boss=room.enemies.find(p=>p.boss&&p.preview)
 const chest=room.chests.find(p=>p.requires_defeats?.includes(boss.id))
 const src=entry.path+boss.preview+'#'+keys[level]
 const section=document.createElement('section')
 section.className='guard'
 const rows=difficulties.map((name,i)=>{
  if(!allowed(room,i))return [name,'—','—','—','—','—','—','—','—']
  const n=room.enemies.filter(p=>p.kind==='slime'&&allowed(p,i)).length
  const total=chest.coins[i].map((v,j)=>v+n*(2+i+2*j))
  return [name,n,boss.hp[i],boss.speed[i]+' / '+boss.run[i]+' px/s','×'+boss.attack_rate[i].toLocaleString('vi-VN'),chest.coins[i].join('–'),chest.pinecones.join('–'),chest.golden_pinecone_chance[i]+'%',total.join('–')]
 })
 section.innerHTML='<div class="line"><h2>Kho dưới rễ · Sóc Nâu Boss</h2><a href="'+src+'" target="_blank">Mở riêng ↗</a></div>'+
  table(['Độ khó','Bé Dâu','HP Boss','Đi / chạy','Tốc độ đánh','Xu rương vàng','Thông thường','Thông Vàng','Tổng xu kho'],rows)+
  '<p>Khi Hoshi đứng trên sàn cách Boss dưới 120 px, Sóc dừng lại tích lực rồi nện đuôi. Nhảy qua sóng hoặc lướt để né. Ở mức Khó, Boss dưới 50% HP tạo thêm một đợt sóng sau 0,85 giây. Bản xem trước lặp chiêu và bỏ qua thời gian hồi chiêu. Chọn “Chiêu cuối Hoshi” để xem Hoshi miễn sát thương khi tung chiêu. Mọi đòn vẫn trừ HP nhưng không ngắt Địa Chấn. Dù HP về 0, Boss vẫn tung hết chiêu rồi mới gục. Rương Vàng xuất hiện tại chỗ và mở được ngay.</p>'+
  '<iframe title="Sóc Nâu Boss và Rương Vàng" loading="lazy" src="'+src+'"></iframe>'
 $('gameView').querySelector('.foeSection').after(section)
 const sample=button('',()=>section.scrollIntoView({block:'center'}))
 sample.innerHTML='<canvas class="sample" width="192" height="192"></canvas>Rương Vàng<small>Xem Boss và thử mở rương</small>'
 const art={}
 Promise.all([...chestFX.files,'golden_idle_192'].map(file=>{
  const image=art[file]=new Image()
  image.src='shared/items/'+file+'.png'
  return image.decode()
 })).then(()=>sample.firstChild.getContext('2d').drawImage(chestFX.idle(art,'golden',850,Infinity),0,0))
 .catch(()=>showError('Không tải được ảnh Rương Vàng.'))
 $('sequences').append(sample)
}
function gameplay(){
 const z=entry.areas[0],info=entry.info,station=info.kit.includes(6)
 const room=entry.areas.find(a=>a.enemies.some(p=>p.boss&&p.preview))
 const activeAreas=entry.areas.filter(a=>allowed(a,level))
 const roster=bestiary.zoneCards(entry)
 const hasRoom=room&&allowed(room,level)
 if(info.gameplay){
  $('gameView').innerHTML=info.gameplay(z,roster)
  showChestGroups(activeAreas,info)
  showEncounters(info)
  showSequences(activeAreas,info)
  return
 }
 const rows=difficulties.map((d,i)=>{
  const count=list=>list.filter(p=>allowed(p,i)).length
  const n=count(z.enemies),crates=count(z.objects.filter(p=>p.kind==='box')),chests=count(z.chests)
  const box=station?boxCoins[i]:[2+i,2+i],chest=station?chestCoins[i]:[10+i*8,10+i*8]
  const total=chest.map((v,j)=>chests*v+crates*box[j]+n*(2+i+2*j))
  return [d,...info.enemyTypes.map(kind=>count(z.enemies.filter(p=>p.kind===kind))),crates+' × '+[...new Set(box)].join('–'),chests+' × '+[...new Set(chest)].join('–'),station?chances[i]+'%':'—',info.kit.includes(9)?dartChances[i]+'%':'—',count(z.traps.map(t=>({levels:t.active_difficulties}))),total.join('–')]
 })
 $('gameView').innerHTML='<h2>'+(room?'Đồi thông · Tuyến chính':'Độ khó & phần thưởng')+'</h2>'+
 table(['Độ khó',...info.enemyTypes.map(k=>enemies[k].title),'Thùng × xu','Rương × xu','Rơi bình','Rơi phi tiêu','Bẫy','Tổng xu'],rows)+
 (info.plan?'<p>Tổng xu trên đồi tính riêng với kho. Quái thường cho 2–4 / 3–5 / 4–6 xu. Mỗi thùng có hai lượt rơi độc lập cho bình máu và phi tiêu.</p><section id="encounters" class="panel"></section>':'<p>Tổng xu trên tuyến chính khi mở hết rương, phá hết thùng và hạ hết quái. Phần thưởng khu phụ tính riêng.</p>')+
 roster+'<p>Quái thường phát lại Hurt mỗi khi mất HP, không có thời gian chờ. Đòn cuối phát Hurt trước Death. <a href="#shared">Thử trong Dùng chung ↗</a></p>'+notes(info.notes)
 showChestGroups(activeAreas,info)
 if(info.plan)showEncounters(info)
 if(hasRoom)showGuardian(room)
 for(const trap of z.traps){
  if(!trap.preview)continue
  const src=entry.path+trap.preview+(trap.waves?'#'+keys[level]:''),name=info.names[trap.id]
  const section=document.createElement('section')
  const height=trap.waves?'clamp(455px,calc(33vw + 195px),535px)':'clamp(335px,calc(33vw + 70px),443px)'
  section.innerHTML='<div class="line"><h2>Hoạt ảnh · '+name+'</h2><a target="_blank" href="'+src+'">Mở riêng ↗</a></div>'+
   '<iframe title="'+name+'" loading="lazy" src="'+src+'" style="display:block;width:100%;height:'+height+';border:0;margin-top:12px"></iframe>'
  if(trap.waves){
   const modes=document.createElement('div')
   modes.className='seg'
   difficulties.forEach((name,i)=>{
    const option=button(name,()=>changeLevel(i))
    press(option,level===i);modes.append(option)
   })
   section.querySelector('.line a').before(modes)
  }
  $('gameView').append(section)
 }
 showSequences(activeAreas,info)
}
function showSequences(activeAreas,info){
 const seen=new Set(), base=entry.path
 for(const a of activeAreas){
  for(const p of [...a.chests,...a.objects]){
   if(!allowed(p,level)||!p.textures||seen.has(p.textures[0]))continue
   seen.add(p.textures[0])
   const b=button('',()=>{
    if(p.requires_defeats&&!p.rarity&&!p.routeReward){
     area=a;view='map';press($('foes'),true);render(p.id)
     scrollToMap('mapView')
     return
    }
    const img=b.querySelector('img')
    if(p.textures.length===1){
     b.disabled=true
     setTimeout(()=>img.style.visibility='hidden',640)
     setTimeout(()=>{img.style.visibility='';b.disabled=false},1340)
     return
    }
    const frames=p.purpose==='supplies'?[0,1]:p.kind==='box'?(p.hits===1?[0,p.textures.length-1]:[0,1,p.textures.length-1]):p.textures.map((_,i)=>i)
    const delay=p.kind==='box'||p.kind==='wall'?320:1000/12
    b.disabled=true
    frames.forEach((f,i)=>setTimeout(()=>img.src=base+p.textures[f],delay*i))
    setTimeout(()=>{img.src=base+p.textures[0];b.disabled=false},delay*frames.length+700)
   })
   const label=p.label||(p.kind==='box'?(p.type==='round_barrel'?'Thùng gỗ':'Thùng thông'):pointName(info,p))
   const hint=p.destination?'Thử phá tường mật':p.requires_defeats?.length&&!p.rarity?'Thử hạ Sóc và phá cửa':p.levels?.length===1?'Chỉ mức Khó':info.areas[a.id].label
   b.innerHTML='<img class="sample" src="'+entry.path+p.textures[0]+'" alt="">'+label+'<small>'+hint+'</small>'
   $('sequences').append(b)
  }
 }
}
const sections={items:'Vật phẩm',tileset:'TileSet',tilemap:'TileMap',background:'Background',traps:'Bẫy',gates:'Cửa',drops:'Đồ rơi',scenery:'Cảnh vật',notes:'Tài liệu'}
const sharedSections={...bestiary.categories,atlas:'Atlas',fx:'Hiệu ứng'}
const sharedFiles=[...bestiary.cards,...bestiary.sheets]
function addResources(kind,folder,names,ext='png'){
 for(const name of names){
  const file=name+'.'+ext,path='shared/'+folder+'/'+file
  sharedFiles.push({kind,file,path,source:path})
 }
}
addResources('atlas','items',[...chestFX.styles.map(name=>name+'_idle_192'),'chests_v4_6x8f_192','universal_open_192',commonBoxAtlas,'honey_jars_6f_128','Healing-Items-Atlas-128','shuriken-128x128','coin-star'])
sharedFiles.push({kind:'atlas',path:'shared/enemies/bee-idle.png',file:'bee-idle.png',source:'Ong Mật · Bay',profile:'bee',clip:'bee-fly'})
addResources('atlas','enemies',['snail-idle','snail-hit'])
addResources('fx','items',[...chestFX.files,'shuriken-fx','heal-rise','heal-pillar',...['ivory','silver','orbit'].flatMap(n=>[n+'-front',n+'-back'])])
function zoneFiles(){
 const files=Object.entries({'tilemap/layout.js':'Dữ liệu tuyến và mặt va chạm',...entry.assets})
  .filter(([file])=>!file.startsWith('enemies/')&&!file.startsWith('bosses/'))
  .map(([file,source])=>({file,source,path:entry.path+file,kind:file.split('/')[0]}))
 if(entry.info.kit.length){
  const kit=entry.info.kit,fx=['coin-star']
  if(kit.some(i=>i<7))fx.push(...chestFX.files)
  if(kit.includes(6))fx.push('universal_idle_192','universal_open_192')
  if(kit.includes(7))fx.push(commonBoxAtlas)
  if(kit.includes(8))fx.push('Healing-Items-Atlas-128','heal-pillar','heal-rise',...['ivory','silver','orbit'].flatMap(n=>[n+'-front',n+'-back']))
  if(kit.includes(2))fx.push('golden_idle_192')
  if(kit.includes(5))fx.push('boss_idle_192')
  if(kit.includes(2)||kit.includes(5))fx.push('chests_v4_6x8f_192')
  for(const name of fx)files.push({kind:'items',file:name+'.png',path:'shared/items/'+name+'.png',source:name===commonBoxAtlas?'Thùng Common V2 A · Vàng mật ong':'Thư viện chung · box-v1'})
  if(entry.info.kit.includes(10))files.push({kind:'items',file:'honey_jars_6f_128.png',path:'shared/items/honey_jars_6f_128.png',source:'Trại mật · Cụm hũ mật · 6 khung'})
 }
 if(entry.info.kit.includes(9)){
  files.push({kind:'drops',file:'shuriken-128x128.png',path:'shared/items/shuriken-128x128.png',source:'res://assets/ui/player_hud/shared/shuriken-128x128.png'})
  files.push({kind:'drops',file:'shuriken-fx.png',path:'shared/items/shuriken-fx.png',source:'res://map/dalat_sunny/sunny_route/art/Box-Kit/box-v1/shuriken-fx.png'})
 }
 for(const a of entry.areas){
  if(!allowed(a,level))continue
  const boss=a.enemies.find(p=>p.boss&&p.preview)
  if(!boss)continue
  for(const name of ['golden_idle_192.png','chests_v4_6x8f_192.png'])files.push({kind:'items',file:name,path:'shared/items/'+name,source:'Rương Vàng · Dùng chung'})
 }
 return files
}
function gallery(){
 const needle=$('findAsset').value.trim().toLowerCase()
 const groups=$('groups'),holder=$('gallery')
 groups.replaceChildren();holder.replaceChildren()
 const files=entry?zoneFiles():sharedFiles
 const categories=entry?sections:sharedSections
 const tabs={'':'Tất cả',...categories}
 for(const [id,title] of Object.entries(tabs)){
  const count=files.filter(f=>!id||f.kind===id).length
  if(!count)continue
  const b=button(title+' · '+count,()=>{group=id;gallery()})
  press(b,group===id);groups.append(b)
 }
 for(const [id,title] of Object.entries(categories)){
  if(group&&id!==group)continue
  const matches=files.filter(f=>f.kind===id&&(f.file+' '+f.source+' '+title).toLowerCase().includes(needle))
  if(!matches.length)continue
  const section=document.createElement('section')
  section.innerHTML='<h2>'+title+'</h2>'
  if(id==='traps'){
   for(const trap of entry.areas[0].traps){
    if(!trap.preview)continue
    const link=document.createElement('a')
    link.href=entry.path+trap.preview+(trap.waves?'#'+keys[level]:'');link.target='_blank'
    link.textContent='Xem hoạt ảnh · '+entry.info.names[trap.id]+' ↗'
    section.append(link)
   }
  }
  if(id==='tilemap'){
   for(const a of entry.areas){
    if(!allowed(a,level))continue
    const details=entry.info.areas[a.id]
    const p=document.createElement('p');p.textContent=details.terrain
    const b=button('Xem mặt va chạm · '+details.label,()=>{area=a;view='map';press($('collision'),true);render();window.scrollTo(0,0)})
    section.append(p,b)
    if(details.tiles){
     const strip=document.createElement('canvas');strip.width=2160;strip.height=40;strip.className='strip'
     const ctx=strip.getContext('2d')
     details.tiles.forEach((src,i)=>{
      const img=new Image()
      img.onload=()=>{for(let j=0;j<(i?26:28);j++)ctx.drawImage(img,2+j*84,2,80,80,(j+(i?28:0))*40,0,40,40)}
      img.src=entry.path+src
     })
     section.append(strip)
    }
   }
  }
  const grid=document.createElement('div')
  grid.className='cards '+id
  for(const file of matches){
   const profile=bestiary.link(file)
   if(profile){grid.append(profile);continue}
   const image=/\.(png|jpg|webp|gif)$/i.test(file.file)
   const card=document.createElement(image?'button':'a')
   card.className='asset';card.title=file.source
   const label=file.file.replace(/^\w+\//,'')
   if(image){
    card.innerHTML='<img loading="lazy" alt="" src="'+file.path+'"><span>'+label+'</span>'
    card.onclick=()=>{
     $('filename').textContent=label
     $('origin').textContent=file.source
     $('full').src=$('original').href=file.path
     $('full').alt=label
     $('full').onload=()=>$('origin').textContent=$('full').naturalWidth+' × '+$('full').naturalHeight+' px · '+file.source
     $('lightbox').showModal()
    }
   }else{
    card.target='_blank';card.href=file.path
    card.innerHTML='<strong>'+file.file.split('.').at(-1).toUpperCase()+'</strong><span>'+label+'</span>'
   }
   grid.append(card)
  }
  section.append(grid);holder.append(section)
 }
 if(!holder.children.length)holder.textContent='Không tìm thấy tài nguyên phù hợp.'
}
$('findAsset').oninput=gallery
$('close').onclick=()=>$('lightbox').close()
$('lightbox').onclick=e=>{if(e.target===$('lightbox'))$('lightbox').close()}
new ResizeObserver(()=>{
 if(!$('characterView').hidden)$('characterView').style.setProperty('--headerHeight',$('zoneHeader').offsetHeight+'px')
}).observe($('zoneHeader'))
window.addEventListener('hashchange',navigate)
navigate()
