# Mẫu mục 3 trong scene review

Dùng nút **Mép đất / đá mới** để đến khu trưng bày, và **Chuyển đất – ga** để đến đoạn chuyển vật liệu có thể đi trên nền phẳng. Các bảng đất, góc và vách đá là hình trưng bày, không có collision riêng. Collision nền và đoạn chuyển là đường phẳng mẫu, không phải TileSet cuối.

- `terrain/`: atlas mép/góc và khối fill 8 × 2 ô. Khối fill là stamp theo thứ tự, không phải autotile ghép tùy ý; chi tiết xem README trong thư mục.
- `stone/`: stamp vách đá khô và ướt 6 × 8 ô và dải góc lõm 6 × 2 ô cùng atlas padded. Scene dùng v6; vách có nhịp lặp, chuyển giữa fill và mép chưa hoàn hảo; một số vân tại góc còn lệch nhẹ. Chi tiết xem README trong thư mục.
- `soil-station-existing-v4-atlas-80.png`: atlas 4 × 2 ô chuyển đất–ga; ảnh `soil-station-v4-context.png` ghép atlas với các ô hai bên để xem ở đúng tỷ lệ. Vùng chuyển được cải thiện bằng art image_gen và ghép với vật liệu cũ; đường ngang đất fill còn có thể thấy.

Nguồn 80 × 80 px/ô, scale 0,5 thành 40 × 40 world px. Atlas padded dùng region 80 × 80, margin (2, 2), separation (4, 4). Những tổ hợp mới và collision cần xem trực tiếp trong Godot.
