const sunnyBosses={
 golem:{name:'Golem Cẩm Tú Cầu',hp:[450,648,810],damage:[13,16,19],height:238,zone:'05-nha-kinh-phap',file:'bosses/golem-review-pose-28.png',
  note:'Nện đất khi ở gần và ném đá từ xa. Trong Nhà kính Pháp, có thể dụ Golem ném đá vào vòm gạch.',loot:'1 Lõi Đá Hoa'},
 water_stag:{name:'Hươu Linh Thác',hp:[540,765,1020],damage:[13,17,21],zone:'06-thac-datanla',file:'bosses/stag.png',
  note:'Lao tới và tạo sóng nước. Từ Trung bình, Hươu gọi mưa khi mục tiêu ở xa hoặc trên không. Ở Khó, Hươu tăng tốc khi còn tối đa 30% HP.',loot:'Mở đường sang Rừng sâu'},
 red_golem:{name:'Golem Hoa Đỏ',hp:[564,972,1458],damage:[13,17,21],height:238,zone:'06-thac-datanla',file:'bosses/red-golem-review-pose-28.png',
  note:'Ném đá và nhảy nện đất trong hang ngầm. Hạ Golem để mở lối tắt B sang Vườn dâu.',loot:'1 Lõi Đá Hoa lần đầu'},
 forest_bee:{name:'Ong Mật · Boss',hp:[354,462,582],damage:[11,14,17],zone:'07-rung-sau',file:'enemies/bee-fly.png',
  note:'Canh đường qua rừng từ Trung bình. Ong lao đốt khi nhân vật ở gần trên mặt đất, bắn mật khi ở xa.',loot:'1 Bình Mật Ong'},
 golden_king:{name:'Vua Dâu Hoàng Kim',hp:[1650,1950,2280],damage:[13,17,21],height:193,zone:'08-vuon-dau',file:'bosses/golden-slime-review-pose-28.png',
  note:'Canh hầm bí mật ở mức Khó. Vua nhảy nện đất khi nhân vật ở gần và phun hạt khi nhân vật ở xa hoặc trên không.',loot:'3 Mảnh Vương Miện Dâu lần đầu'},
 boss:{name:'Vua Dâu Đà Lạt',hp:[1500,2070,2700],damage:[13,17,21],height:193,zone:'09-quang-truong-lam-vien',file:'bosses/strawberry-king.png',
  note:'Triệu hồi hai Bé Dâu khi còn trên 75% HP và nhảy nện đất. Từ Trung bình có thêm phun hạt. Ở Khó, khi còn tối đa 25% HP, Vua vừa phun hạt vừa nện đất.',loot:'Mảnh Vương Miện Dâu và cơ hội nhận vương miện'}
}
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
 if(p.style==='universal'&&!p.routeReward)return chestCoins[i].join('–')+' xu'
 if(p.id==='boss')return [60,100,160][i]+' xu cơ bản · '+(i+1)+' mảnh · '+[5,10,15][i]+'% nhận vương miện'
 const boss=sunnyBosses[p.profile]
 const repeat=p.secret||p.profile==='red_golem'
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
