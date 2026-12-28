registry['dalat/sunny/04-vuon-cam-tu-cau'].info={
 source:'Godot · garden_route.gd · garden_scenery.tscn · route_data.tres',
 areas:{
  z04:{
   label:'Vườn Cẩm Tú Cầu',plate:'background/garden.png',
   collisionNote:'Vùng nhận đòn của thùng Common và vùng gây sát thương của gai theo độ khó',
   stops:[['Lối vào',640,0],['Hố đầu',1870,120],['Vòm đá',2720,0],['Dốc hoa',3410,60],['Thung lũng',4490,80],['Khoảng nhảy cuối',5830,0],['Đồi hoa',6500,-80],['Sang Zone 05',6900,0]],
   note:'Ở hố đầu, chọn đường qua trụ đá hoặc xuống đáy tìm rương giữa hai thùng Common. Sau vòm đá, đi ngang để vào lối dưới hoặc nhảy lên dốc hoa để tránh gai.',
   terrain:'Sàn chính liền qua các đáy hõm. Hố đầu có bậc một chiều ở Y = 560 và trụ ở Y = 400. Phần dốc có thể đáp xuống kéo dài từ (3230, 439) đến (3565, 352). Khoảng nhảy cuối rộng 448 px, bờ phải cao hơn 93 px, không có trụ giữa.',
   links:{back_3:'dalat/sunny/03-trai-mat',main_4:'dalat/sunny/05-nha-kinh-phap'}
  }
 },
 names:{
  back_3:'Về Zone 03 · Trại mật',main_4:'Sang Zone 05',thorn_vine:'Dây gai · Dưới dốc hoa',
  thorn_basin:'Dây gai · Đáy khoảng nhảy cuối',thorn_exit:'Dây gai · Trước đường lát đá',
  entry_flower:'Hoa Cẩm Tú Cầu · Lối vào',hollow_slime:'Bé Dâu · Đáy hố',rim_squirrel:'Sóc Nâu · Bờ trái hố đầu',
  wall_flower:'Hoa Cẩm Tú Cầu · Bờ phải hố đầu',arch_squirrel:'Sóc Nâu · Vòm đá',arch_flower:'Hoa Cẩm Tú Cầu · Vòm đá',
  east_flower:'Hoa Cẩm Tú Cầu · Đỉnh dốc hoa',garden_court_slime:'Bé Dâu · Qua khe đá',garden_court_hard_slime:'Bé Dâu · Đáy thung lũng',
  garden_court_squirrel:'Sóc Nâu · Sườn đồi',flower_bank_hydrangea:'Hoa Cẩm Tú Cầu · Đồi hoa cuối',
  box0:'Thùng Common · Đầu vườn',box1:'Thùng Common · Đầu dốc',box2:'Thùng Common · Đáy hố trái',box3:'Thùng Common · Trước khe đá',box4:'Thùng Common · Đáy hố phải'
 },
 kit:[6,7,8,9],enemyTypes:['hydrangea','squirrel','slime'],
 plan:[
  'Hai Bé Dâu canh riêng từng rương ở đáy hố và thung lũng. Có thể đi qua trụ đá để bỏ qua rương đầu.',
  'Hạ Sóc Nâu bên trái và Hoa bên phải hố đầu để mở thêm rương trên bờ phải. Cẩn thận Sóc ở sườn đồi.',
  'Hạ Sóc Nâu ở vòm đá rồi lên dốc hạ Hoa để mở rương thứ tư. Dây gai nằm dưới dốc.'
 ],
 notes:[
  ['Thùng Common','Dễ có bảy thùng từ đầu vườn đến đường lát đá. Trung bình thêm thùng trên bậc hố và dưới vòm. Khó thêm một thùng cạnh thùng dưới vòm và một thùng ở đáy khe sau dốc hoa.'],
  ['Hố đầu','Bậc bên trái và trụ giữa đều cho phép nhảy xuyên từ dưới lên. Hai thùng Common nằm hai bên rương ở đáy hố.'],
  ['Dây gai · Mọi mức','Gai dưới dốc hoa trải từ X = 3222 đến 3492. Nhảy từ X = 3070–3130 lên phần cao của dốc hoa để tránh gai. Mỗi lần trúng gai mất 14 HP.'],
  ['Dây gai bổ sung','Từ Trung bình có thêm gai ở đáy khoảng nhảy cuối (X = 5700–5928). Mức Khó thêm một cụm trước đường lát đá (X = 7018–7264).'],
  ['Khoảng nhảy cuối','Từ mép trái (5606, 386) sang mép phải (6054, 293). Đáy hõm có cỏ ở Y = 629.'],
  ['Rời vườn','Đường lát đá bắt đầu ở X = 7280. Đi hết đường để sang Zone 05 hoặc quay lại đầu vườn để về Trại mật.']
 ],
 gameplay(z,roster){
  const rows=difficulties.map((name,i)=>{
   const foes=z.enemies.filter(p=>allowed(p,i)),items=z.objects.filter(p=>allowed(p,i))
   const chests=z.chests.filter(p=>allowed(p,i)).length
   const coins=boxCoins[i].map(n=>items.length*n),total=[2+i,4+i].map((n,j)=>coins[j]+n*foes.length+chests*chestCoins[i][j])
   return [name,...this.enemyTypes.map(k=>foes.filter(p=>p.kind===k).length),items.length,z.traps.filter(p=>p.active_difficulties.includes(keys[i])).length,coins.join('–'),chests+' × '+chestCoins[i].join('–'),total.join('–')]
  })
  return '<h2>Vườn Cẩm Tú Cầu · Độ khó và phần thưởng</h2>'+
   table(['Mức',...this.enemyTypes.map(k=>enemies[k].title),'Thùng','Bẫy','Xu thùng Common','Rương × xu','Tổng xu'],rows)+
   '<p>Thùng Common vỡ sau một đòn, mỗi thùng cho '+boxCoins[level].join('–')+' xu ở mức '+difficulties[level]+'. Tổng xu tính khi phá hết thùng, hạ hết quái và mở hết rương.</p>'+
   '<section id="encounters" class="panel"></section>'+roster+notes(this.notes)
 }
}
