registry['dalat/sunny/08-vuon-dau'].info=sunnyZone({
 source:'Godot · strawberry_garden.tscn · route_data.tres · route_trap.gd',
 areas:{
  z08:{label:'Vườn dâu',plate:'background/z08.png',
   stops:[['Đầu vườn',640,-64],['Ruộng bậc thang',1600,-105],['Nhà kính',2420,-64],['Gỗ qua thác',3027,-93],['Nhà cây',3730,-161],['Cửa hầm',4200,-64],['Ven hồ',5040,-64]],
   note:'Theo các bậc ruộng qua nhà kính. Dùng khúc gỗ di động để sang nhà cây rồi đi về phía hồ. Cửa hầm chỉ có ở mức Khó.',
   terrain:'Gỗ di động ở Y = 281, chu kỳ 3,36 giây. Bên dưới là vùng nước. Vách gần hồ cho phép bám.',
   links:{back_7:'dalat/sunny/07-rung-sau',back_b:'dalat/sunny/06-thac-datanla/z06_cave',main_8:'dalat/sunny/09-quang-truong-lam-vien'}},
  z08_room:{label:'Hầm bí mật',plate:'background/z08_room.png',stops:[['Cửa về',640,-80],['Vua Dâu Hoàng Kim',860,-80]],
   note:'Hạ Vua Dâu Hoàng Kim để nhận rương bí mật. Cửa về ở bên trái.',
   terrain:'Sàn hầm ở Y = 510. Hai bệ nghỉ nằm giữa hai vách giới hạn phòng.'}
 },
 names:{back_7:'Về Zone 07',back_b:'Về hang ngầm · Lối tắt B',main_8:'Sang Zone 09',enter_z08_room:'Vào hầm bí mật',leave_z08_room:'Về Vườn dâu',door:'Cửa hầm · Ba mảnh khóa',glass_collapse:'Kính sập',
  entry_slime:'Bé Dâu · Lối vào',ditch_slime:'Bé Dâu · Rãnh ruộng',terrace_slime:'Bé Dâu · Bậc cao',orchard_slime:'Bé Dâu · Dưới nhà cây',deck_slime:'Bé Dâu · Sàn gỗ',field_flower:'Hoa · Đồng dâu',
  bough_squirrel:'Sóc Nâu · Cành cao',balcony_bee:'Ong Mật · Ban công',roof_flower:'Hoa · Mái hầm',lakeside_squirrel:'Sóc Nâu · Mép mái hầm',box2:'Thùng Common · Dưới nhà cây'},
 enemyTypes:['slime','hydrangea','squirrel','bee'],
 plan:['Hai Bé Dâu canh rương trên ruộng bậc thang và sàn nhà cây. Đi lối dưới để phá thùng Common.','Hạ Sóc trên cành và Ong bên phải ban công để mở rương phía trên nhà cây.','Né kính sập, hạ Hoa và Sóc trên mái hầm để mở rương thứ tư. Cửa hầm bên dưới vẫn cần đủ ba mảnh khóa.'],
 notes:[['Cửa hầm · Khó','Nhặt mảnh 3 trong Hang mật, mảnh 5 trong phòng bí mật Nhà kính Pháp và mảnh 6 ở mỏm đá trên thác. Đánh cửa một lần khi đã có đủ ba mảnh.'],['Kính sập · Khó','Khi đi dưới nhà kính ở X = 2293–2528, có 0,75 giây để thoát. Vùng va đập gây 18 sát thương. Sau khi sập vẫn đi qua được.'],['Lối tắt B','Cổng về hang ngầm chỉ hoạt động trong game sau khi đã qua lối tắt B.']]
})
