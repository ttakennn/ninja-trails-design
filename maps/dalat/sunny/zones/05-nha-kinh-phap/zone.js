registry['dalat/sunny/05-nha-kinh-phap'].info=sunnyZone({
 source:'Godot · conservatory_route.gd · nursery_door.gd',
 areas:{
  z05:{label:'Nhà kính Pháp',plate:'background/z05.png',
   stops:[['Lối tắt A',640,-80],['Sân tây',1270,-50],['Cầu kính',2260,-50],['Vòm gạch',3530,70],['Giàn hoa',4220,-65]],
   note:'Theo dốc lên sân tây, băng qua cầu kính rồi xuống sân Golem. Chọn vòm gạch để xem cách mở phòng bí mật.',
   terrain:'Hai dốc một chiều nối đường lát đá với sân trong. Bệ của lối tắt A nằm ở Y = 146, cửa phòng bí mật ở (3752, 644).',
   links:{back_4:'dalat/sunny/04-vuon-cam-tu-cau',back_a:'dalat/sunny/03-trai-mat',main_5:'dalat/sunny/06-thac-datanla'}},
  z05_room:{label:'Phòng bí mật',plate:'background/z05_room.png',stops:[['Cửa về',640,-80],['Rương chung',930,-80],['Cuối phòng',1586,-80]],
   note:'Rương chung ở bên trái mảnh khóa số 5. Mảnh khóa chỉ xuất hiện ở mức Khó.',
   terrain:'Sàn ở Y = 490. Hai vách giới hạn phòng tại X = 50 và 1942.'}
 },
 names:{back_4:'Về Zone 04',back_a:'Trở lại lối tắt A',main_5:'Sang Zone 06',enter_z05_room:'Vào phòng bí mật',leave_z05_room:'Về nhà kính',
  entrance_flower:'Hoa · Sân tây',potting_flower:'Hoa · Sân trồng cây',bridge_flower:'Hoa · Cầu kính',exit_flower:'Hoa · Sân đông',door:'Vòm gạch',
  court_slime:'Bé Dâu · Sân dưới',bridge_squirrel:'Sóc Nâu · Cầu kính',pergola_slime:'Bé Dâu · Giàn hoa',pergola_squirrel:'Sóc Nâu · Giàn hoa'},
 enemyTypes:['hydrangea','slime','squirrel'],
 plan:['Hạ Hoa ở sân thấp để mở rương dưới cầu. Đánh vòm gạch 3 lần để vào phòng bí mật.','Hạ Sóc và Hoa trên cầu kính để mở thêm rương. Dụ Golem ném đá vào vòm gạch hoặc hạ Golem rồi đánh vòm 6 lần.','Lên giàn hoa hạ Bé Dâu và Sóc để mở rương thứ ba. Dùng đá của Golem phá vòm hoặc đánh 6 lần sau khi hạ Golem. Nhặt mảnh khóa số 5 trong phòng.'],
 notes:[['Lối tắt A','Từ Trung bình, lối trên tán thông ở Zone 03 dẫn tới bệ phía tây. Chỉ quay lại qua bệ này nếu đã đi lối tắt A.'],['Vật phẩm','Bốn thùng Common trên tuyến chính đều vỡ sau một đòn.']]
})
