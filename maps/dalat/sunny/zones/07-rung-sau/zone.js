registry['dalat/sunny/07-rung-sau'].info=sunnyZone({
 source:'Godot · forest_route.gd · route_trap.gd',
 areas:{
  z07:{label:'Rừng sâu',plate:'background/z07.png',
   stops:[['Dốc đầu rừng',640,420],['Hai tán thông',1520,336],['Sân Ong',2310,325],['Hõm gai',3370,445],['Chân vách',4140,372],['Đỉnh núi',4650,105],['Đường xuống',5360,395]],
   note:'Từ dốc đầu rừng, đi qua hẻm thông tới các bậc đá. Bật tường ở vách cao bên phải rồi theo dốc xuống Vườn dâu.',
   terrain:'Đường qua tán thông có các mặt đáp một chiều. Vách đứng ở X = 4354 nối chân núi với đỉnh Y = 427.',
   links:{back_6:'dalat/sunny/06-thac-datanla',main_7:'dalat/sunny/08-vuon-dau'}}
 },
 names:{back_6:'Về Zone 06',main_7:'Sang Zone 08',entrance_flower:'Hoa · Đầu rừng',west_ridge_squirrel:'Sóc Nâu · Tán tây',east_bough_squirrel:'Sóc Nâu · Bậc đá phía đông',clearing_flower:'Hoa · Bãi trống',rolling_log:'Gỗ lăn',thorn_vine:'Dây gai',
  ravine_slime:'Bé Dâu · Hẻm thông',clearing_slime:'Bé Dâu · Bãi trống',summit_flower:'Hoa · Đỉnh núi'},
 enemyTypes:['hydrangea','squirrel','slime'],
 plan:['Hạ Sóc trên tán tây để mở rương đầu. Sóc phía đông và hai Hoa nằm dọc đường.','Né gỗ lăn ở dốc đầu. Sau sân Boss Ong Mật, hạ Sóc trên bậc đá để lấy rương thứ hai.','Vượt dây gai đến sân Golem. Leo vách và hạ Hoa trên đỉnh núi để mở rương thứ ba.'],
 notes:[['Gỗ lăn','Từ Trung bình, vùng kích hoạt nằm ở X = 326–565. Sau 0,75 giây báo trước, gỗ lăn từ X = 620 về 260.'],['Dây gai','Ở Khó, nhảy qua vùng X = 3400–3580. Chạm gai gây 14 sát thương.']]
})
