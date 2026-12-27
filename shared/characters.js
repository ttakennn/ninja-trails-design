// Mã trong parts trỏ tới atlas và thời gian từng khung trong character-art.js.
const skillBook={
 hoshi:{name:'Hoshi',ultimate:'Star Nova',cutin:'Gold Cut-in V3 · Kiếm V2',
  combo:'Bấm thêm trong mỗi nhát chém để nối đòn tiếp theo. Mỗi nhát chỉ gây sát thương một lần trên mỗi mục tiêu.'},
 miso:{name:'Miso',ultimate:'Bloom Sanctuary',cutin:'Sakura Cut-in V1',
  combo:'Miso tung hai đòn đầu liên tiếp. Bấm thêm để nối đòn thứ ba. Mỗi đòn chỉ gây sát thương một lần trên mỗi mục tiêu.'}
}
const hoshiComboFX=[
 {name:'Cyan Clash',status:'Bản cũ',layers:['trail','slash3','combo','slash1','slash2','glint','spark']},
 {name:'Sky Combo',status:'Đã chốt',layers:['trail','skyCleave','combo','skyThrust','skySweep']}
]
const hoshiAirFX=[
 {name:'Star Crescent X',status:'Bản cũ',layers:['crescentBody','crescentSlash','crescentX','takeoff','fall','idle'],
  marks:[[7,'Quét ngang'],[13,'Bổ xuống'],[15,'Bắt đầu rơi']],
  stats:[['Đánh trên không','480 ms'],['Giữ độ cao','390 ms'],['Tăng trọng lực','90 ms']],
  note:'Hoshi quét ngang rồi bổ xuống. Mỗi nhát có thể trúng Ong Mật một lần. Dấu X lóe tại mục tiêu khi trúng đòn.'},
 {name:'Sky Combo',status:'Đã chốt',layers:['airCombo','airSlash','takeoff','fall','idle'],
  marks:[[4,'Chém dọc'],[8,'Chém xoáy'],[13,'Bắt đầu rơi']],
  stats:[['Đánh trên không','800 ms'],['Giữ độ cao','600 ms'],['Tốc độ','20 FPS']],
  note:'Hoshi giữ độ cao trong 12 khung đầu và bắt đầu rơi từ khung 13. Mỗi khung hoạt ảnh có vệt kiếm chạm quái gây 17–20 sát thương cho mỗi quái trúng đòn. Chạm liên tiếp 3 khung sẽ tính 3 lần.'}
]
function characterSkills(id){
 const h=id==='hoshi',hero=skillBook[id]
 const combat='Chiến đấu',move='Di chuyển',state='Trạng thái'
 return [
  {id:'ultimate',name:hero.ultimate,type:combat,key:'Q',parts:['cutin','cutfx','ultimate','aura','hit'],
   stats:[['Sát thương','200'],['Hồi chiêu','5 s'],['Cut-in','1 s'],['Tổng thời gian',h?'1,93 s':'2,84 s']],
   note:hero.cutin+' · Nền tối 65%. Miễn sát thương từ lúc kích hoạt. '+(h?'Khung chém 8 khớp với FX 27.':'Khung 10 khớp với FX hoa 5.')+' Mỗi mục tiêu chỉ trúng một lần.'},
  {id:'combo',name:'Combo 3 đòn',type:combat,key:'Chuột trái',versions:h?hoshiComboFX:null,
   parts:h?[...new Set(hoshiComboFX.flatMap(v=>v.layers)),'hit']:['combo','slash1','slash2','slash3','hit'],
   marks:h?[[8,'Chém 1'],[11,'Chém 2'],[16,'Chém 3']]:[[4,'Đòn 1'],[12,'Đòn 2'],[21,'Đòn 3']],
   stats:[['Sát thương mỗi đòn','17–20'],['Số đòn tối đa','3'],['Khung trúng đòn',h?'8–10 · 11–14 · 16–20':'4–5 · 12–13 · 21']],note:hero.combo},
  ...(h?[{id:'airCombo',name:'Nhảy + đánh',type:combat,key:'Jump + ATK',versions:hoshiAirFX,
   parts:[...new Set(hoshiAirFX.flatMap(v=>v.layers))],marks:hoshiAirFX[1].marks,stats:hoshiAirFX[1].stats,note:hoshiAirFX[1].note}]:[]),
  {id:'dart',name:'Ném phi tiêu',type:combat,key:'Chuột phải',parts:['dart','release','flight','impact'],marks:[[1,'Lấy đà'],[10,'Rời tay'],[13,'Kết thúc']],
   stats:[['Sát thương','17–20'],['Tốc độ bay','720 px/s'],['Ban đầu','20 phi tiêu']],
   note:'Động tác phóng chạy ở 30 FPS. Phi tiêu rời tay ở khung 10, sau 0,30 giây. Bị ngắt trước khung này sẽ không mất phi tiêu. Phi tiêu dừng khi va vào tường hoặc kẻ địch.'},
  {id:'dash',name:'Lướt',type:move,key:'E',parts:h?['dash','slash','dash_hit']:['dash','slash','ghost','hit'],
   marks:h?[[1,'Bắt đầu'],[10,'Lướt'],[19,'Giảm tốc']]:[[1,'Bắt đầu'],[6,'Lướt'],[10,'Giảm tốc']],
   stats:[['Sát thương','17–20'],['Tốc độ đầu','700 px/s'],['Hồi chiêu','1 s']],
   note:'Miễn sát thương khi lướt. Mỗi mục tiêu chỉ trúng một lần. Ở Đà Lạt, chạm đất hoặc bám vách để lướt lại.'+(h?' Hoshi có thể lướt phá gỗ lăn ở Đồi thông.':'')},
  {id:'run',name:'Chạy',type:move,key:'A / D',parts:['run'],stats:[['Tốc độ','300 px/s'],['Khi bị làm chậm','70%']],note:'Giữ hướng trái hoặc phải để chạy. Trên nền trơn, vận tốc thay đổi dần theo hướng di chuyển.'},
  {id:'takeoff',name:'Bật nhảy',type:move,key:'W / Space',parts:['takeoff'],stats:[['Vận tốc lên','850 px/s']],note:'Bật lên từ mặt đất. Cùng atlas với pha tiếp đất nhưng dùng các ô đầu.'},
  {id:'jump',name:'Nhảy đôi',type:move,key:'W / Space',parts:['jump','ring'],stats:[['Số lần nhảy','2'],['Vận tốc lên','850 px/s']],note:'Nhấn nhảy lần nữa trên không để bật lên. Vòng sáng '+(h?'xanh ngọc':'hồng')+' xuất hiện ở lần nhảy thứ hai.'},
  {id:'fall',name:'Rơi',type:move,parts:['fall'],note:'Phát khi nhân vật rơi tự do. Chạm đất để chuyển sang hoạt ảnh tiếp đất.'},
  {id:'land',name:'Tiếp đất',type:move,parts:['land'],note:'Dùng ô 5 và 6 của atlas nhảy. Khi tiếp tục chạy, nhân vật có thể chuyển sang bước chạy sau tư thế chạm đất đầu tiên.'},
  {id:'wall',name:'Trượt tường',type:move,key:'A / D',parts:['wall','dust'],stats:[['Tốc độ rơi tối đa','100 px/s']],note:'Giữ hướng vào vách có thể bám trong lúc rơi. Trượt tường hồi lại lượt nhảy.'},
  {id:'kick',name:'Bật tường',type:move,key:'W / Space',parts:['wall','takeoff'],stats:[['Tốc độ đẩy ngang','380 px/s'],['Thời gian đẩy','0,15 s']],note:'Ở Đà Lạt, nhảy khi đang bám vách để bật ngược hướng. Dùng lại tư thế bật nhảy. Không có atlas riêng cho thao tác này.'},
  {id:'idle',name:'Đứng chờ',type:state,parts:['idle'],note:h?'Idle trong game dùng 25 khung. Bản chuẩn theo AGENTS nằm trong Ảnh chuẩn.':'Idle hiện dùng trong Godot. AGENTS của Miso chưa xác nhận idle này làm chuẩn tỉ lệ.'},
  {id:'hurt',name:'Trúng đòn',type:state,parts:['hurt'],stats:[['Miễn sát thương sau đòn','1 s']],note:'Khi còn HP, nhân vật phát hoạt ảnh trúng đòn. Trong lúc lướt và dùng chiêu cuối, sát thương thông thường bị chặn.'},
  {id:'death',name:'Gục ngã',type:state,parts:['death'],note:'Khi HP về 0, hoạt ảnh gục ngã phát một lượt trước khi game xử lý tiếp tục.'}
 ]
}
