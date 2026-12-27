registry['dalat/sunny/03-trai-mat'].info={
 source:'Bản đề xuất · Địa hình Godot · route_layout.gd · apiary_route.gd · canopy.tscn · honey_storeroom.tscn',
 areas:{
  z03:{
   label:'Trại mật',plate:'background/canopy.jpg',easyPlate:'background/farm.jpg',
   links:{main_3:'dalat/sunny/04-vuon-cam-tu-cau',shortcut_a:'dalat/sunny/05-nha-kinh-phap'},
   stops:[['Tiệm mật',640,0],['Hai cây thông',1660,32],['Ong Mật',3020,-140],['Khe đá',3840,160],['Tường mật',4330,180],['Sang Zone 04',5500,150]],
   upperStops:[['Leo thông',1710,-780],['Ong trên tán',2780,-1190],['Gỗ di động',4040,-1150],['Lối tắt A',5500,-1010]],
   marks:[{id:'checkpoint',kind:'flag',feet:[130,400]}],
   note:'Bấm vào cụm hũ trên bản đồ để phá thử. Chọn H1 để thử chạy và nhảy lên hũ. Từ tiệm mật, vượt thung lũng đến trại ong. Men xuống khe đá giữa hai bờ để tìm cửa hang hoặc đi tiếp sang Zone 04.',
   upperNote:' Ở Trung bình và Khó, nhảy từ sàn có tổ ong bên phải lên cành phía trên rồi nhảy qua lại giữa hai cây. Hạ ong trên tán rồi vượt hai khúc gỗ để đi thẳng tới Zone 05.',
   terrain:'Tuyến dưới dài 6140 px. Mốc trên cùng là Y = −440 ở Dễ và −1250 ở Trung bình, Khó. Nhân vật xuyên qua thân cây, chỉ đáp được trên sàn gỗ và các cành ngang. Bật Va chạm để xem mặt đáp. Toàn cảnh giữ vị trí gỗ mẫu, khung chi tiết hiển thị chuyển động.'
  },
  z03_room:{
   label:'Hang mật bí ẩn',plate:'background/cave.jpg',
   marks:[{id:'key_3',kind:'key',label:'Mảnh khóa 3',feet:[970,495],texture:'items/key-fragment-24.png',levels:['hard']}],
   stops:[['Gấu Mật Rừng',1040,0],['Cửa về',640,0]],
   note:'Chọn Hạ Gấu Mật Rừng để xem Gấu gục. Rương Vàng xuất hiện tại chỗ, có thể mở ngay.',
   terrain:'Hang mật rộng 2000 × 720 px. Sàn đặc từ X = 64 đến 1904, Y = 495.'
  }
 },
 names:{
  bear:'Gấu Mật Rừng',checkpoint:'Cờ hồi sinh',back_2:'Về Zone 02',main_3:'Sang Zone 04',shortcut_a:'Lối tắt A · Sang Zone 05',
  enter_z03_room:'Vào hang mật',leave_z03_room:'Về trại mật',door:'Tường mật',
  jar_shop:'Hũ mật · Tiệm mật',jar_west:'Hũ mật · Bờ tây',jar_east:'Hũ mật · Bờ đông',jar_workshop:'Hũ mật · Xưởng mật',
  jar_pine_deck:'Hũ mật · Sàn treo bên trái',jar_pine_floor:'Hũ mật · Chân thông phía tây',
  jar_pine_branch:'Hũ mật · Cành thông thấp',jar_pine_high:'Hũ mật · Cành thông cao',
  pines_slime:'Bé Dâu · Sàn thấp bên phải',pines_squirrel:'Sóc Nâu · Sàn tổ ong',pines_bee:'Ong Mật · Đường leo thông',
  box0:'Thùng Common · Tiệm trái',box1:'Thùng Common · Tiệm phải',box2:'Thùng Common · Bờ tây',box3:'Thùng Common · Bờ đông',
  box4:'Thùng Common · Sàn tổ ong',box5:'Thùng Common · Chân dốc',box6:'Thùng Common · Sàn treo',box7:'Thùng Common · Trước cầu gỗ',box8:'Thùng Common · Cành cao',
  valley_slime:'Bé Dâu · Đáy thung lũng',valley_bee:'Ong Mật · Thung lũng',honey_bee:'Ong Mật · Trại mật',
  honey_bee_medium_0:'Bé Dâu · Đầu trại',honey_bee_hard_0:'Sóc Nâu · Đầu trại',farm_slime:'Bé Dâu · Cuối trại',exit_slime:'Bé Dâu · Chân dốc',
  canopy_bee:'Ong Mật · Tán thông',canopy_watch:'Sóc Nâu · Tán thông',greenhouse_bee:'Ong Mật · Nhà kính',greenhouse_watch:'Sóc Nâu · Nhà kính',
  valley_chest:'Rương chung · Đáy thung lũng','z03:honey_bee:reward':'Rương chung · Trại mật',
  canopy_chest:'Rương chung · Tán thông',greenhouse_chest:'Rương chung · Nhà kính',chest:'Rương Vàng · Hang mật'
 },
 kit:[2,6,7,8,9,10],kitLabels:{2:'Rương Vàng',7:'Thùng Common'},enemyTypes:['slime','squirrel','bee'],
 plan:[
  'Phá hũ trên sàn treo bên trái. Đi qua sàn thấp bên phải để gặp Bé Dâu hoặc xuống đáy thung lũng tìm rương đầu tiên. Mỗi rương có một quái canh.',
  'Một cụm hũ ở chân thông phía tây, một cụm trên cành thấp bên trái. Vượt Bé Dâu trên sàn thấp để đi tiếp hoặc né hạt thông của Sóc Nâu trên sàn tổ ong để leo lên lối tắt A.',
  'Ngoài hai cụm hũ ở chân thông và cành thấp, có một cụm trên cành trái ở Y = −258. Vượt Bé Dâu, tránh Sóc Nâu trên sàn tổ ong rồi canh nhịp Ong Mật ở cành cao trước khi sang tán thông.'
 ],
 notes:[
  ['Hai tuyến','Ong Mật ở cả hai tầng đều là quái thường. Hạ hết nhóm canh để mở từng rương. Riêng lối tắt A chỉ cần hạ ong ở tán thông.'],
  ['Hai cây thông','Bé Dâu ở sàn thấp, Sóc Nâu trên sàn tổ ong và Ong Mật ở đường leo là quái tuần tra. Chỉ nhóm dưới thung lũng canh rương đầu tiên.'],
  ['Thùng Common và hũ mật','Mỗi cụm hai hũ chặn đường và có thể đứng lên như thùng. Một đòn phá cả cụm, nhận xu một lần. Bình máu và phi tiêu rơi độc lập theo cùng tỉ lệ với thùng.'],
  ['Hang mật bí ẩn','Xuống khe X = 3745–3935 rồi đánh tường mật 3 lần. Né ba giọt mật và hai Ong Mật do Gấu gọi. Khi Gấu gục, đến gần và mở Rương Vàng ngay tại đó.']
 ],
 gameplay(z,roster){
  const rows=difficulties.map((name,i)=>{
   const count=rows=>rows.filter(p=>allowed(p,i)).length
   const boxes=count(z.objects.filter(p=>p.kind==='box')),jars=count(z.objects.filter(p=>p.kind==='jar')),chests=count(z.chests)
   const coins=boxCoins[i].map((v,j)=>(boxes+jars)*v+chests*chestCoins[i][j])
   return [name,...this.enemyTypes.map(k=>count(z.enemies.filter(p=>p.kind===k))),boxes,jars,chests,coins.join('–'),chances[i]+'%',dartChances[i]+'%']
  })
  const room=registry['dalat/sunny/03-trai-mat'].areas.find(a=>a.id==='z03_room')
  const boss=room.enemies[0],chest=room.chests[0]
  const seconds=ms=>(ms/1000).toLocaleString('vi-VN')+' s'
  const fight=difficulties.map((name,i)=>[name,boss.hp[i],boss.damage[i],boss.slam[i],seconds(honeyBear.gap[i]),'2 Ong Mật',seconds(boss.rest[i]),seconds(honeyBear.cycle(boss.rest[i],i)),chest.coins[i],chest.coins[i]+chest.repeat_bonus,chest.amber_honey_chance[i]+'%'])
  return '<h2>Trại mật · Bố trí đề xuất</h2>'+
   table(['Mức','Bé Dâu','Sóc Nâu','Ong Mật','Thùng Common','Cụm hũ','Rương chung','Xu thùng + hũ + rương','Rơi bình','Rơi phi tiêu'],rows)+
   '<p>Xu tính cho toàn bộ thùng Common, cụm hũ và rương chung trên các tuyến mở ở từng mức. Quái thường ở cả hai tầng không rơi vật phẩm hiếm. Chỉ Rương Vàng trong Hang mật có cơ hội cho Mật Ong Hổ Phách.</p>'+
   '<section id="encounters" class="panel"></section>'+roster+
   '<div class="line"><h2>Hang mật bí ẩn · Gấu Mật Rừng</h2><a href="#bestiary/bear">Xem hoạt ảnh và FX →</a></div>'+
   table(['Mức','HP','Vung','Nện','Giãn cách giọt','Gọi ong','Nghỉ sau chiêu','Tổng 3 chiêu mẫu','Xu lần đầu','Xu lần sau','Mật Ong Hổ Phách'],fight)+
   '<p>Gấu vung hũ ở F04. Khi hũ chạm đất ở F05 của cú nện, ba giọt mật lần lượt rơi vào vị trí Hoshi lúc mỗi giọt xuất hiện. Khi Gấu gọi ong, hai Ong Mật lao đốt và từ mức Trung bình còn bắn mật. Mức Dễ báo trước cú vung. Từ Trung bình, Gấu ưu tiên vung khi ở gần, gọi ong khi đối thủ nhảy hoặc ở xa và xen kẽ nện hũ. Mức Khó đón hướng di chuyển và giảm thời gian nghỉ xuống 0,45 giây khi dưới 50% HP. Xu trong Rương Vàng giữ theo Godot, cộng 18 xu khi hồ sơ đã có thưởng bí mật này.</p>'+notes(this.notes)
 }
}
