registry['dalat/sunny/09-quang-truong-lam-vien'].info=sunnyZone({
 source:'Godot · plaza.tscn · route_stage.gd · strawberry_king.gd · king_shot.gd · loot.gd',
 areas:{
  z09:{label:'Quảng trường Lâm Viên',plate:'background/z09.png',shade:[[0,0.15],[4320,0.15]],
   stops:[['Cờ hồi sinh',640,-105],['Thùng tiếp tế',750,-105],['Màn sương G1',1230,-105],['Vua Dâu',2160,-120],['Màn sương G2',3390,-105],['Về đích',3680,-105]],
   note:'Phá thùng trước màn sương để nhặt bình máu và phi tiêu. Qua X = 1240 để vào trận. Hạ Vua Dâu, mở Rương Boss rồi đến điểm kết thúc bên phải quảng trường.',
   terrain:'Hai vách ở hai bên sân cho phép bật tường. Khi vào trận, hai màn sương khép lại ở hai đầu sân.',
   links:{back_8:'dalat/sunny/08-vuon-dau'}}
 },
 names:{back_8:'Về Zone 08',west_arena_gate:'Màn sương · Tây',east_arena_gate:'Màn sương · Đông',supplies:'Thùng tiếp tế',finish:'Hoàn thành hành trình'},
 enemyTypes:[],
 plan:['Báo trước 1,2 giây, nghỉ 1,7 giây. Gọi 1 Bé Dâu (tối đa 2), nảy đập 1 đợt sóng và phun 1 hạt.','Báo trước 0,9 giây, nghỉ 1,3 giây. Gọi 2 Bé Dâu (tối đa 3), nảy đập 1 đợt sóng và phóng 2 hạt cách nhau 0,4 giây.','Báo trước 0,7 giây, nghỉ 1 giây. Gọi 2 Bé Dâu rồi thêm 2 sau 0,12 giây (tối đa 4 con sống). Sóng thứ hai trễ 0,35 giây. Phóng 3 hạt liên tiếp, cách nhau 0,4 giây.'],
 notes:[['Thùng tiếp tế','Phá thùng dâu ở X = 610 bằng 2 đòn. Mỗi lượt rơi 1–3 bình máu và 10–15 phi tiêu. Khi thiếu máu, nhân vật dùng ngay một bình và cất số còn lại.'],['Vương miện','Xu luôn nằm trong khoảng theo độ khó. Mỗi lần mở quay riêng mảnh và vương miện, có thể nhận cả hai. Trong game, cứ 10 mảnh tự ghép thành 1 vương miện. Giữ lại mảnh dư và vương miện trùng.'],['Về đích','Cả hai màn sương tan khi Boss gục. Sau khi nhận thưởng, tương tác ở (4190, 560) để hoàn thành hành trình.']]
})
