registry['dalat/sunny/09-quang-truong-lam-vien'].info=sunnyZone({
 source:'Godot · plaza.tscn · route_stage.gd · route_enemy.gd · loot.gd',
 areas:{
  z09:{label:'Quảng trường Lâm Viên',plate:'background/z09.png',
   stops:[['Cờ hồi sinh',640,-105],['Cổng đấu trường',1230,-105],['Vua Dâu',2160,-120],['Thùng hồi máu',3280,-105],['Về đích',3680,-105]],
   note:'Qua X = 1240 để vào trận. Hạ Vua Dâu, mở Rương Boss rồi đến điểm kết thúc bên phải quảng trường.',
   terrain:'Hai vách ở hai bên sân cho phép bật tường. Bản đồ minh họa cổng phía tây khi trận đấu đang diễn ra.',
   links:{back_8:'dalat/sunny/08-vuon-dau'}}
 },
 names:{back_8:'Về Zone 08',west_arena_gate:'Cổng tây',west_heal_basket:'Thùng hồi máu · Tây',east_heal_basket:'Thùng hồi máu · Đông',finish:'Hoàn thành hành trình'},
 enemyTypes:[],
 plan:['Vua gọi hai Bé Dâu ở đầu trận rồi nhảy nện đất.','Khi ở xa hoặc trên không, chú ý đợt phun hạt bên cạnh cú nện đất.','Khi còn tối đa 25% HP, Vua Dâu chuyển sang phun hạt kết hợp nện đất.'],
 notes:[['Hai thùng dâu','Mỗi thùng vỡ sau 2 đòn và hồi 30% HP tối đa. Thùng không cho xu.'],['Vương miện','Rương cho 1 / 2 / 3 mảnh và có 5% / 10% / 15% cơ hội nhận vương miện. Tích đủ 10 mảnh cũng nhận được vương miện. Mỗi mảnh dư đổi thành 10 xu.'],['Về đích','Cổng mở lại khi Boss gục. Sau khi nhận thưởng, tương tác ở (4190, 560) để hoàn thành hành trình.']]
})
