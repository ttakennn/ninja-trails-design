registry['dalat/sunny/02-doi-thong'].info = {
 source:'route_data.tres · pine_log_wave.gd · pine_squirrel.gd',
 areas:{
  z02:{
   label:'Đồi thông',background:'background/forest-panorama.png',
   stops:[['Chân đồi',640],['Dốc gỗ lăn',1480],['Tán thông',2650],['Hàng rào',3480],['Rừng thông',4260],['Vách đá',5270]],
   note:'Hai thùng cạnh nhau ở hàng rào, ba thùng dưới và một thùng xếp trên thùng giữa ở chân vách. Chọn Vách đá để thử mở rương ở mức Dễ hoặc phá cửa vào kho ở Trung bình và Khó.',
   terrain:'Đồi thông ghép từ đường dốc pine_slope, 11 cành một chiều và mép cliff_top. Riêng mức Khó có thêm cành tại X = 782–894, Y = 452. Mặt đáp của vách bắt đầu tại X = 5231, Y = 80, cấm bám. Địa hình được dựng lúc chạy từ atlas V3 và các điểm tuyến.'
  },
  z02_root_room:{
   label:'Kho dưới rễ',stops:[['Cửa về',640],['Giữa kho',1280],['Cuối kho',1920]],
   note:'Vượt qua Bé Dâu rồi hạ Sóc Nâu Boss để Rương Vàng xuất hiện ngay nơi Sóc gục. Không đòn nào ngắt được Địa Chấn Đuôi Sóc. Nếu HP về 0, Boss vẫn tung hết chiêu rồi mới gục.',
   terrain:'Kho dùng ảnh nền toàn cảnh 2560 × 720 px và một sàn đặc Y = 520. Không có lớp ô lát riêng.'
  }
 },
 names:{
  slope_slime:'Bé Dâu · Sau dốc',forest_floor:'Gốc thông',woods_branch:'Cành phía đông',woods_floor:'Dưới cành rừng thông',woods_entry:'Cuối tán thông',woods_east:'Đầu hàng rào',slope_watch:'Sóc Nâu trên cành đầu dốc',woods_upper_east:'Cành trên cao',
  box0:'Hàng rào · Trái',box1:'Hàng rào · Phải',box4:'Chân vách · Trái',box2:'Chân vách · Giữa',box3:'Chân vách · Tầng trên',box5:'Chân vách · Phải',
  root_watch:'Sóc Nâu · Chân vách',root_slime:'Bé Dâu · Chân vách',foot_chest:'Rương chung · Chân vách',
  after_logs:'Rương chung · Sau dốc',canopy:'Rương chung · Tán thông',crest:'Rương chung · Rừng thông',
  welcome:'Bé Dâu · Đầu kho',hall:'Bé Dâu · Giữa kho',guardian:'Sóc Nâu Boss',
  root_wall:'Cửa dưới rễ',root_room:'Rương Vàng · Sóc Nâu Boss',rolling_log:'Gỗ lăn',back_1:'Về Zone 01',enter_z02_room:'Vào kho dưới rễ',leave_z02_room:'Quay về đồi',main_2:'Sang Zone 03'
 },
 kit:[6,7,8,9],noRareDrops:['slime'],enemyTypes:['squirrel','slime'],bosses:['Sóc Nâu Boss'],
 plan:[
  'Dễ · Qua đợt gỗ, hạ Bé Dâu để phá ấn rương Sau dốc. Sóc ở gốc thông canh rương trên tán. Tại chân vách, hạ cả Bé Dâu và Sóc Nâu để mở rương cạnh cụm thùng Common.',
  'Trung bình · Hai rương ở Tán thông và Rừng thông. Hạ Sóc Nâu canh cửa rồi đánh cửa 3 lần để vào kho. Vượt hai Bé Dâu trước khi gặp Boss.',
  'Khó · Né gỗ và hạt thông để lấy hai rương chung ở Tán thông và Rừng thông. Ở chân vách, hạ Sóc Nâu canh cửa rồi đánh cửa 3 lần để vào kho.'
 ],
 notes:[
  ['Thùng gỗ chung','Hai thùng đặt cạnh nhau ở hàng rào. Ở chân vách, ba thùng nằm sát nhau trên đất, thùng thứ tư đặt trên thùng giữa. Mỗi thùng vỡ sau 1 đòn.'],
  ['Gỗ lăn','Gỗ lăn khi Hoshi qua X = 214. Cả ba mức đều có thể nhảy né hoặc Dash phá gỗ. Thân Hoshi hoặc lưỡi chém chạm gỗ khi Dash sẽ phá thanh đó mà không mất HP. Gỗ vỡ trong 0,5 giây, ngừng phát tiếng lăn và không tạo thêm bụi. Các thanh khác vẫn lăn. Ở mức Khó, Sóc Nâu trên cành vẫn ném hạt thông.'],
  ['Sóc Nâu Boss · Kho dưới rễ','Khi phát hiện Hoshi trong 560 px, Boss tiếp tục đuổi dù Hoshi ra khỏi tầm nhìn. Rời kho rồi quay lại, Boss còn sống hồi đầy HP. Boss đã về 0 HP không hồi sinh và rương giữ trạng thái cũ.'],
  ['Địa Chấn Đuôi Sóc','Khi nhân vật đứng trên sàn trong phạm vi 120 px, Boss ưu tiên nện đuôi khi chiêu sẵn sàng. Ở mức Khó, Sóc đón hướng di chuyển. Dưới 50% HP, thời gian nghỉ sau cặp ném giảm 25% và sóng thứ hai xuất hiện sau 0,85 giây. Chiêu cuối Hoshi gây sát thương và giúp Hoshi miễn sát thương, nhưng không ngắt Địa Chấn.'],
  ['Hạt thông xuyên vật cản','Hạt thông của cả Sóc thường và Boss bay xuyên cành cây, thùng, trang trí và địa hình. Đạn chỉ dừng khi trúng nhân vật hoặc hết tầm.'],
  ['Bé Dâu','Trong Zone 02, Bé Dâu chỉ cho xu và Trái Dâu thường theo tỉ lệ của loài.']
 ]
}
