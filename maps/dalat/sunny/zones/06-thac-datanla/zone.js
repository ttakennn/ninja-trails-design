registry['dalat/sunny/06-thac-datanla'].info=sunnyZone({
 source:'Godot · datanla_adventure.gd · camellia_golem.gd · route_layout.gd',
 areas:{
  z06:{label:'Thác Datanla',plate:'background/z06.png',
   stops:[['Bờ tây',640,-60],['Đá bay',1460,-60],['Cửa hang',2420,-20],['Mỏm đá',3160,-45],['Chân dốc',4290,-25],['Cầu gỗ',5500,-40],['Guồng nước',7056,-40],['Lối sang rừng',8702,-30]],
   note:'Đi đá bay qua thác. Từ cửa hang, tiếp tục qua cầu gỗ và guồng nước để tới Rừng sâu hoặc vào hang ngầm để đi lối tắt B.',
   terrain:'Đá bay chạy từ X = 911 đến 2034 trong chu kỳ 8 giây. Cầu có năm tấm ván. Ba bệ gần guồng nước dao động theo nhịp quay.',
   links:{back_5:'dalat/sunny/05-nha-kinh-phap',main_6:'dalat/sunny/07-rung-sau'}},
  z06_cave:{label:'Hang ngầm · Lối tắt B',plate:'background/z06_cave.png',
   stops:[['Cửa về',640,-39],['Đá bay',1350,-39],['Bờ đông',2290,-39],['Giếng xanh',3830,-39],['Rễ thông',5200,-39],['Golem Trà My Đỏ',6757,-39],['Lối tắt B',7520,-39]],
   note:'Vượt giếng xanh và rễ thông. Hạ Golem Trà My Đỏ để mở lối sang Vườn dâu.',
   terrain:'Đá bay đi từ X = 845 đến 1802. Tảng đá sau rễ thông có thể leo. Hai vùng nước nằm dưới đường đi.',
   links:{shortcut_b_exit:'dalat/sunny/08-vuon-dau'}}
 },
 names:{back_5:'Về Zone 05',main_6:'Sang Zone 07',shortcut_b:'Vào hang ngầm',return_outdoor:'Về thác',shortcut_b_exit:'Lối tắt B · Sang Zone 08',
  arrival_slime:'Bé Dâu · Bờ tây',shelf_slime:'Bé Dâu · Mỏm đá',forest_edge_flower:'Hoa · Bìa rừng',forest_connector_squirrel:'Sóc · Chân dốc',forest_connector_slime:'Bé Dâu · Cuối dốc',
  bridge_scout:'Sóc · Đầu cầu',bridge_bee:'Ong · Cầu gỗ',mill_flower:'Hoa · Cối xay',bough_scout:'Sóc Nâu · Cành cao',bough_bee:'Ong Mật · Cành cao',aqueduct_flower:'Hoa · Máng nước',grove_scout:'Sóc · Bờ đông',
  grove_slime:'Bé Dâu · Sân đèn đá',grove_flower:'Hoa · Sân đèn đá',grove_bough_scout:'Sóc Nâu · Cành thông cuối thác',
  well_hydrangea:'Hoa · Giếng xanh',root_slime:'Bé Dâu · Rễ tây',root_slime_east:'Bé Dâu · Rễ đông',root_squirrel:'Sóc · Rễ thông',mill_chest:'Rương chung · Guồng nước','z06_room:chest':'Rương chung · Mỏm đá'},
 enemyTypes:['slime','hydrangea','squirrel','bee'],
 plan:['Hạ Hoa trên bờ trước khi qua ba bệ guồng nước để mở rương phía bên kia.','Hạ Bé Dâu trên mỏm đá và Hoa bìa rừng để mở rương bí mật. Ván cầu rung khi đứng lên. Guồng nước quay một vòng trong 11 giây.','Sóc và Ong canh rương trên cành cao. Ván thứ hai và thứ tư rơi khi giẫm lên. Guồng nước quay một vòng trong 8 giây.'],
 notes:[['Cầu gỗ','Mức Khó báo trước 0,38 giây khi giẫm lên ván rơi. Bản đồ minh họa cầu ở trạng thái ban đầu.'],['Lối sang rừng','Bé Dâu canh rương ở sân đèn đá. Từ Trung bình, hạ thêm Hoa Cẩm Tú Cầu để mở rương này. Ở Khó, nhảy đôi lên cành thông cuối thác và hạ Sóc Nâu để mở rương thứ hai.'],['Hai ngả','Qua guồng nước, đi thẳng sang Zone 07. Hạ Golem Trà My Đỏ trong hang để sang thẳng Zone 08. Rương Vàng xuất hiện nơi Golem gục. Mỗi lần mở có thêm 2% / 4% / 6% cơ hội nhận Mảnh Trà My Đỏ.']]
})
