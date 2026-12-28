registry['dalat/sunny/05-nha-kinh-phap'].info=sunnyZone({
 source:'Godot · conservatory_route.gd · nursery_door.gd',
 areas:{
  z05:{label:'Nhà kính Pháp',plate:'background/z05.png',
   stops:[['Lối tắt A',640,-80],['Sân tây',1270,-50],['Cầu kính',2260,-50],['Sân đông',3530,70],['Giàn hoa',4220,-65]],
   note:'Đi ngang để theo lối dưới hoặc nhảy lên dốc để qua cầu kính. Từ Trung bình, đánh vòm gạch 3 lần để vào phòng Golem.',
   terrain:'Hai dốc một chiều nối đường lát đá với sân trong. Bệ của lối tắt A nằm ở Y = 146. Vòm bí mật chỉ xuất hiện ở Trung bình và Khó tại (3752, 644).',
   links:{back_4:'dalat/sunny/04-vuon-cam-tu-cau',back_a:'dalat/sunny/03-trai-mat',main_5:'dalat/sunny/06-thac-datanla'}},
  z05_room:{label:'Phòng bí mật',plate:'background/z05_room.png',stops:[['Cửa về',640,-80],['Hai Slime',790,-80],['Golem',1586,-80]],
   note:'Nhảy qua sóng tím để né đòn. Mỗi lần mở Rương Vàng nhận 1 Chìa Khóa Cẩm Tú trong lượt này và có cơ hội nhận 1 Cẩm Tú Pha Lê (Trung bình 4%, Khó 6%). Từ lần sau thêm 18 xu.',
   terrain:'Sàn ở Y = 490. Hai vách giới hạn phòng tại X = 50 và 1942.'}
 },
 names:{back_4:'Về Zone 04',back_a:'Trở lại lối tắt A',main_5:'Sang Zone 06',enter_z05_room:'Vào phòng bí mật',leave_z05_room:'Về nhà kính',
  entrance_flower:'Hoa · Sân tây',potting_flower:'Hoa · Sân trồng cây',bridge_flower:'Hoa · Cầu kính',exit_flower:'Hoa · Sân đông',door:'Vòm gạch',
  door_slime:'Bé Dâu · Sân đông',door_squirrel:'Sóc Nâu · Sau vòm',wall_flower:'Hoa · Trên vòm',
  west_guard:'Slime Dâu · Canh cửa',east_guard:'Slime Dâu · Canh sân đấu',
  court_slime:'Bé Dâu · Sân dưới',bridge_squirrel:'Sóc Nâu · Cầu kính',pergola_slime:'Bé Dâu · Giàn hoa',pergola_squirrel:'Sóc Nâu · Giàn hoa'},
 enemyTypes:['hydrangea','slime','squirrel'],
 plan:['Bé Dâu tuần tra sân đông. Mức Dễ không có phòng bí mật.','Đánh vòm gạch 3 lần để vào phòng. Hai thùng Common sát cửa, một thùng sau hai Slime. Rương Golem có chìa, nhưng hầm Zone 08 chỉ xuất hiện ở mức Khó.','Hai thùng Common nằm gần cửa và giữa hai Slime. Hạ Golem cuối phòng rồi mở Rương Vàng để nhận Chìa Khóa Cẩm Tú mở hầm Zone 08.'],
 notes:[['Lối tắt A','Từ Trung bình, lối trên tán thông ở Zone 03 dẫn tới bệ phía tây. Chỉ quay lại qua bệ này nếu đã đi lối tắt A.'],['Vật phẩm','Bốn thùng Common trên tuyến chính đều vỡ sau một đòn.']]
})
