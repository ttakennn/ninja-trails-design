registry['dalat/sunny/01-ga-da-lat'].info = {
 source:'station_front.tscn · rail_yard.tscn · station_hill_route.gd',
 areas:{
  z01:{
   label:'Sân ga', background:'background/sky.png',plate:'tilemap/station.png',
   stops:[['Sân ga',640],['Mái chờ',1350],['Toa khách',2180],['Toa hàng',3070],['Đồi thông',4040],['Lối ra',4750]],
   marks:[{id:'cart',kind:'barrier',feet:[2050,480],rect:[1979,431,142,49]}],
   note:'Sân ga → mái toa hoặc đường dưới → cành thông → Zone 02. Điểm xuất phát (200, 480). Chưa có checkpoint.',
   terrain:'StationTerrain có 54 ô 80 × 80 px, hiển thị ở tỉ lệ 0,5. Sân ga kết thúc tại X = 2160. Hai sàn Y = 480 cách nhau 200 px. Đường dưới nối dốc ra tại (4120, 494).',
   tiles:['tileset/station-clean-forecourt-80.png','tileset/station-clean-waiting-80.png']
  }
 },
 names:{
  waiting:'Cạnh bảng giờ tàu',coach_approach:'Trước xe đẩy',arch_entry:'Giữa hai vòm',freight_roof:'Mái toa hàng',under_right_arch:'Vòm phải',yard_exit:'Cuối dốc',
  box0:'Mái chờ · Giữa',box1:'Mái toa hàng',box2:'Vòm trái · Thùng 2',box3:'Vòm trái · Thùng 1',box4:'Mái chờ · Trái',box5:'Mái chờ · Giữa phải',box6:'Mái chờ · Phải',box7:'Mái chờ · Phải',box8:'Vòm trái · Thùng 3',box9:'Mái chờ · Trái',box10:'Mái chờ · Giữa trái',
  pine_chest:'Rương chung · Cành thông',cart:'Xe đẩy',main_1:'Sang Zone 02'
 },
 kit:[6,7,8,9],
 enemyTypes:['slime'], bosses:[],
 notes:[
  ['Xe đẩy','Mặt ván Y = 431, cao 49 px. Chặn chạy và lướt ở cả ba mức. Có thể nhảy lên đứng hoặc vượt qua.'],
  ['Thùng ở ga','Mỗi cụm thùng Common chỉ có một hàng ngang. Dưới mái chờ có 3 thùng ở Dễ và Trung bình, 4 thùng ở Khó. Vòm trái có 2 thùng ở Dễ, 3 thùng ở Trung bình và Khó. Mái toa hàng luôn có 1 thùng.'],
  ['Thùng Common','Thùng đặc 56 × 55 px, vỡ sau 1 đòn. Mỗi thùng có thể rơi cả bình máu và 1 phi tiêu.'],
  ['Phi tiêu','Chạm để nhặt thêm 1 phi tiêu. Số phi tiêu có thể vượt 20. Phi tiêu chưa nhặt vẫn ở sân ga khi bạn quay lại trong cùng lượt.'],
  ['Cành thông','Hạ nhóm Bé Dâu ở khu toa hàng trước khi lên cành mở rương tại (4084, 280). Ở Trung bình và Khó, đi mái toa trước rồi xuống giữa hai vòm để tránh phải quay lại. Bệ cỏ Y = 425 và cành Y = 280 đều là sàn một chiều.'],
  ['Slime Dâu','Trên nền phẳng, tầm nhảy tăng khoảng 12% ở Trung bình và 22% ở Khó so với Dễ. Ở Khó, Slime chủ động đánh từ xa hơn và nghỉ ngắn hơn.']
 ]
}
