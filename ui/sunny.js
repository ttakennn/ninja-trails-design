const sunnyBosses={
 golem:{name:'Golem Cẩm Tú Cầu',hp:[450,648,810],damage:[13,16,19],height:141,zone:'05-nha-kinh-phap',file:'bosses/Golem-cam-tu-cau.png',
  note:'Golem canh phòng bí mật Zone 05. Rương Vàng của Golem có chìa mở hầm Zone 08.',crystalChance:[0,4,6]},
 red_golem:{name:'Golem Trà My Đỏ',hp:[564,972,1458],damage:[13,17,21],fragmentChance:[2,4,6],zone:'06-thac-datanla',file:'bosses/camellia-idle.png',
  note:'Gai lan tới chỗ nhân vật đứng lúc báo đòn. Từ Trung bình, Golem ném 3–5 nụ, mỗi nụ nhắm lại và phóng cách nhau 450 ms. Ở Khó, Golem còn húc vai tới vị trí đã khóa. Mỗi đòn báo trước 300 ms. Hạ Boss để mở lối tắt B sang Vườn dâu.'},
 boss:{name:'Vua Dâu Đà Lạt',hp:[1500,2070,2700],damage:[13,17,21],height:193,zone:'09-quang-truong-lam-vien',file:kingFx.file(0),
  coins:[[150,200],[210,260],[300,400]],fragmentChance:[10,12,15],crownChance:[2,4,6],
  note:'Vương miện sáng khi gọi Bé Dâu. Nhảy qua sóng lúc Vua chạm đất. Mỗi hạt dâu nhắm lại vị trí nhân vật khi phóng. Các lần phóng cách nhau 0,4 giây.'}
}
const golemDrops=registry['dalat/sunny/'+sunnyBosses.golem.zone].path+'drops/'
function prepareSunny(zone){
 for(const a of zone.areas){
  const details=zone.info.areas[a.id]
  details.collisionNote='Vùng nhận đòn, bẫy và cổng chặn. Vùng tô đỏ là nước nguy hiểm.'
  for(const chest of a.chests){
   const owner=a.enemies.find(p=>p.boss&&chest.requires_defeats?.includes(p.id))
   if(owner)chest.profile=owner.profile
  }
  for(const portal of a.portals){
   if(zone.areas.some(room=>room.id===portal.target)){
    details.links??={}
    details.links[portal.id]=portal.target===zone.areas[0].id?zone.id:zone.id+'/'+portal.target
   }
  }
 }
}
function sunnyReward(p,i){
 if(p.coin_range)return (p.openedAt?p.gains[0][1]:p.coin_range.join('–'))+' xu'
 if(p.style==='universal'&&!p.routeReward)return chestCoins[i].join('–')+' xu'
 if(p.id==='boss'){
  if(p.openedAt)return p.gains.map(([,n,name])=>'+'+n+' '+name).join(' · ')
  const king=sunnyBosses.boss
  return king.coins[i].join('–')+' xu · '+king.fragmentChance[i]+'% nhận 1 mảnh · '+king.crownChance[i]+'% nhận 1 vương miện'
 }
 const boss=sunnyBosses[p.profile]
 const repeat=p.secret
 if(p.profile==='red_golem'){
  if(p.openedAt)return p.gains.map(([,n,name])=>'+'+n+' '+name).join(' · ')
  return (10+8*i)+' xu và 1 Lõi Đá Hoa lần đầu · '+(28+8*i)+' xu lần sau · '+boss.fragmentChance[i]+'% nhận thêm 1 Mảnh Trà My Đỏ mỗi lần mở'
 }
 if(p.profile==='golem'){
  if(p.openedAt)return p.gains.map(([,n,name])=>'+'+n+' '+name).join(' · ')
  const extra=p.run_key==='hydrangea-key'?' · 1 Chìa Khóa Cẩm Tú (100%) · Từ lần sau thêm 18 xu':''
  return (10+8*i)+' xu · '+boss.crystalChance[i]+'% nhận 1 Cẩm Tú Pha Lê mỗi lần mở'+extra
 }
 return (10+8*i)+' xu'+(boss?' · '+boss.loot:'')+(repeat?' · Đã nhận bí mật từ trước thì nhận '+(28+8*i)+' xu':'')
}
function sunnyGameplay(z,roster){
 const rows=difficulties.map((name,i)=>{
  const areas=entry.areas.filter(a=>allowed(a,i))
  const count=(field,test=()=>true)=>areas.reduce((sum,a)=>sum+a[field].filter(p=>allowed(p,i)&&test(p)).length,0)
  return [name,...this.enemyTypes.map(k=>count('enemies',p=>!p.boss&&p.kind===k)),count('enemies',p=>p.boss),count('objects',p=>p.kind==='box'),count('traps',p=>p.active_difficulties.includes(keys[i])),count('chests')]
 })
 const rewards=entry.areas.filter(a=>allowed(a,level)).flatMap(a=>a.chests.filter(p=>allowed(p,level)).map(p=>{
  const guards=guardIds(p,a,level).map(id=>guardName(a.enemies.find(e=>e.id===id),this))
  return [this.areas[a.id].label,pointName(this,p),guards.join(' + ')||'Có sẵn',sunnyReward(p,level)]
 }))
 const mainChests=z.chests.filter(p=>p.style==='universal'&&allowed(p,level)).length
 return '<h2>'+entry.title+' · Toàn khu</h2>'+
  table(['Mức',...this.enemyTypes.map(k=>enemies[k].title),'Boss','Thùng','Bẫy','Rương'],rows)+
  (mainChests?'<p>Tuyến chính · '+difficulties[level]+' · '+z.enemies.filter(p=>!p.boss&&allowed(p,level)).length+' quái thường · '+mainChests+' Rương chung</p>':'')+
  '<p>Thống kê gồm các phòng và nhánh mở ở từng mức, kể cả rương sau khi hạ Boss. Không tính quái được triệu hồi.</p>'+
  '<section id="encounters" class="panel"></section>'+roster+
  (rewards.length?'<h2>Phần thưởng · '+difficulties[level]+'</h2>'+table(['Khu vực','Rương','Quái canh','Thưởng'],rewards,-1):'')+notes(this.notes)
}
function sunnyKit(zone){
 const areas=zone.areas.filter(a=>allowed(a,level))
 const chests=areas.flatMap(a=>a.chests.filter(p=>allowed(p,level)))
 const kit=chestFX.styles.flatMap((style,i)=>chests.some(p=>p.style===style)?[i]:[])
 if(areas.some(a=>a.objects.some(p=>p.kind==='box'&&!p.textures&&allowed(p,level))))kit.push(7,8,9)
 return kit
}
function sunnyZone(info){
 return {kit:[],gameplay:sunnyGameplay,...info,names:{checkpoint:'Cờ hồi sinh',...info.names}}
}
function drawMill(c,art,time,i,collision){
 const wheel=art['scenery/wheel.png'],ledge=art['scenery/ledge.png']
 const angle=time*2*Math.PI/[15,11,8][i]
 c.save()
 c.translate(7056,352);c.rotate(-angle)
 c.drawImage(wheel,-wheel.width/2,-wheel.height/2)
 c.restore()
 c.drawImage(art['scenery/spray.png'],6730,474)
 for(let n=0;n<3;n++){
  const wave=Math.sin(4*angle+n*Math.PI/2)
  const x=Math.round(6790+240*n+12*wave),y=Math.round([441,360,280][n]+24*wave)
  c.drawImage(ledge,x-89,y-43)
  if(collision){c.fillStyle='#ffdf68';c.fillRect(x-83,y-2,166,4)}
 }
}
