registry['dalat/sunny/07-rung-sau'].info=sunnyZone({
 source:'Godot · forest_route.gd · route_trap.gd',
 areas:{
  z07:{label:'Rừng sâu',plate:'background/z07.png',
   stops:[['Dốc đầu rừng',640,420],['Hai tán thông',1520,336],['Bậc rễ thông',2310,325],['Hõm gai',3520,520],['Chân vách',4140,372],['Đỉnh núi',4650,105],['Đường xuống',5360,395]],
   note:'Từ dốc đầu rừng, đi dưới hẻm hoặc nhảy qua các cành phủ rêu tới bậc rễ thông. Bật tường ở vách cao bên phải rồi theo dốc xuống Vườn dâu.',
   terrain:'Đường qua tán thông có các mặt đáp một chiều. Vách đứng ở X = 4354 nối chân núi với đỉnh Y = 427.',
   links:{back_6:'dalat/sunny/06-thac-datanla',main_7:'dalat/sunny/08-vuon-dau'}}
 },
 names:{back_6:'Về Zone 06',main_7:'Sang Zone 08',thorn_vine:'Hõm gai',thorn_pine:'Gai dưới thông đổ',thorn_steps:'Gai bậc rễ',
  entrance_squirrel:'Sóc Nâu · Đầu rừng',ravine_slime:'Bé Dâu · Hẻm thông',west_ridge_squirrel:'Sóc Nâu · Tán tây',
  east_branch_squirrel:'Sóc Nâu · Cành thấp phía đông',pine_slime:'Bé Dâu · Gốc thông đông',canopy_bee:'Ong Mật · Ngọn thông đông',
  ridge_squirrel:'Sóc Nâu · Sống đồi',east_bough_squirrel:'Sóc Nâu · Mỏm đất trước hõm gai',clearing_slime:'Bé Dâu · Bãi trống',
  wall_bee:'Ong Mật · Chân vách',summit_squirrel:'Sóc Nâu · Đỉnh núi',
  descent_bee:'Ong Mật · Dốc xuống',exit_bee:'Ong Mật · Cành cuối dốc'},
 enemyTypes:['squirrel','slime','bee'],
 plan:['Hạ Sóc Nâu ở tán tây, sống đồi và đỉnh núi để lấy ba rương. Nhảy đôi qua hõm gai, có thể lướt trên không để đáp sang bờ phải.','Nhảy qua gai dưới thông đổ hoặc đi theo cành phía trên. Hạ Sóc trên mỏm đất để mở rương thứ tư và để ý Ong Mật ở dốc xuống.','Dùng hai thùng cạnh nhau làm bậc bật qua gai hoặc đi theo cành trên. Vượt chân vách, leo lên đỉnh rồi hạ Ong Mật canh rương cuối dốc.'],
 notes:[['Hai lối qua hẻm','Bé Dâu tuần tra ở nền bằng. Có thể trèo lên cành tây để lấy rương và né đường dưới.'],['Dây gai','Mỗi cụm gai rộng 280 px, cao 84 px. Hõm chính từ X = 3380 đến 3660. Từ Trung bình có thêm gai dưới thông đổ, Khó thêm gai trên bậc rễ. Chạm gai gây 14 sát thương.'],['Thùng gỗ','Các cụm có hai thùng đặt cạnh nhau hoặc hai thùng dưới đỡ một thùng trên. Trong game, phá cả hai thùng đỡ sẽ làm thùng trên rơi xuống.']]
})
