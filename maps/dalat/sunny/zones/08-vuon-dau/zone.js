registry['dalat/sunny/08-vuon-dau'].info=sunnyZone({
 source:'Godot · strawberry_garden.tscn · strawberry_route.gd · route_data.tres · route_trap.gd',
 areas:{
  z08:{label:'Vườn dâu',plate:'background/z08.png',shade:[[0,0.15],[5680,0.15]],groundOffset:5,
   stops:[['Đầu vườn',640,-64],['Ruộng bậc thang',1600,-105],['Nhà kính',2420,-64],['Gỗ qua thác',3027,-93],['Nhà cây',3730,-161],['Cửa hầm',4200,-64],['Ven hồ',5040,-64]],
   note:'Theo các bậc ruộng qua nhà kính. Đi cầu dây để lấy thùng dưới gốc cây hoặc nhảy theo khúc gỗ di động lên cành cao. Cửa hầm chỉ có ở mức Khó.',
   terrain:'Gỗ di động ở Y = 281, chu kỳ 3,36 giây. Bên dưới là vùng nước. Vách gần hồ cho phép bám.',
   links:{back_7:'dalat/sunny/07-rung-sau',back_b:'dalat/sunny/06-thac-datanla/z06_cave',main_8:'dalat/sunny/09-quang-truong-lam-vien'}},
  z08_room:{label:'Hầm bí mật',plate:'background/z08_room.png',shade:[[0,0.15],[1500,0.15]],stops:[['Cửa về',640,-80],['Ba Rương Vàng',860,-80]],
   note:'Ba Rương Vàng có sẵn trên sàn. Mỗi rương cho ngẫu nhiên 150–200 xu. Cửa về ở bên trái.',
   terrain:'Sàn hầm ở Y = 510. Mở rương đầu tiên để ghi nhận khám phá hầm.'}
 },
 names:{back_7:'Về Zone 07',back_b:'Về hang ngầm · Lối tắt B',main_8:'Sang Zone 09',enter_z08_room:'Vào hầm bí mật',leave_z08_room:'Về Vườn dâu',door:'Cửa hầm · Chìa Khóa Cẩm Tú',
  entry_slime:'Bé Dâu · Lối vào',ditch_slime:'Bé Dâu · Trước sân tập',target_squirrel:'Sóc Nâu · Sân tập',terrace_flower:'Hoa · Ruộng bậc thang',field_bee:'Ong Mật · Nhà kính',waterfall_bee:'Ong Mật · Đầu cầu',
  bough_squirrel:'Sóc Nâu · Cành cao',balcony_bee:'Ong Mật · Ban công',deck_squirrel:'Sóc Nâu · Sàn nhà cây',orchard_slime:'Bé Dâu · Dưới nhà cây',tunnel_squirrel:'Sóc Nâu · Trên cửa hầm',
  roof_flower:'Hoa · Mái hầm',lakeside_squirrel:'Sóc Nâu · Mép mái hầm',approach_slime:'Bé Dâu · Cối xay',thorn_field:'Dây gai · Trước nhà kính',thorn_root:'Dây gai · Gốc cây',box2:'Thùng Common · Dưới nhà cây'},
 enemyTypes:['slime','hydrangea','squirrel','bee'],
 plan:['Vượt dây gai trước nhà kính. Hạ Hoa ở ruộng bậc thang, Sóc trên sàn nhà cây và Bé Dâu cạnh cối xay để mở ba rương.','Nhảy qua dây gai dưới gốc cây hoặc đi đường trên. Hạ Sóc trên cành và Ong ở ban công để mở thêm rương.','Hạ Hoa cùng Sóc trên mái hầm để mở rương thứ năm. Dùng Chìa Khóa Cẩm Tú để vào hầm bên dưới.'],
 notes:[['Cửa hầm · Khó','Mở Rương Vàng của Golem trong phòng bí mật Zone 05 để nhận Chìa Khóa Cẩm Tú. Đánh cửa hầm một lần trong cùng lượt chơi.'],['Lối tắt B','Cổng về hang ngầm chỉ hoạt động trong game sau khi đã qua lối tắt B.']]
})
