# Đất Sunny — biến thể ghép mép và giảm lặp

Bản bổ sung để so sánh, không ghi đè bộ terrain đã xem. Ảnh lấy từ atlas và nguồn đã có, vốn được tạo bằng `host_image`, sau đó xử lý kỹ thuật để sửa viền nhiễm magenta, điều chỉnh biên tiếp giáp và đóng gói. Không có art vẽ mới bằng code hay ảnh AI mới trong bộ này.

- Quy ước ô nguồn **80 × 80 px**, scale **0,5**, tương ứng **40 × 40 world px**.
- `ground-edges-refined-atlas-80.png`: **7 × 1 ô**, lần lượt là góc trên trái, góc trên phải, vách trái, vách phải, góc lõm trái, góc lõm phải và mặt cỏ tương thích với đất số 0. Vách có dải mép trong hòa về đất số 0; đỉnh vách được căn theo góc tương ứng và đáy hướng về mép trên của chính vách để đặt lặp dọc.
- `soil-long-refined-atlas-80.png`: **8 × 2 ô**, dùng một vùng đất liên tục trong `ground-flat-sample-atlas-80px.png` để giảm nhịp lặp ngắn. **Ghép đủ cả khối theo thứ tự cột và hàng**, không coi các ô là autotile tùy ý. Biên khối được hòa về ô `soil_fill_80_0` để thử nối với đất cũ.
- File `*-padded.png`: texture region **80 × 80**, margins **(2, 2)**, separation **(4, 4)** trong Godot. Đệm kéo dài biên từng ô nhằm hạn chế lọc sang ô bên cạnh, không tự sửa các đường nối trong art.
- `ground-refined-gallery-800x240.png`: ảnh ghép trong suốt từ các ô của hai atlas trên để dùng trong scene gallery, canvas **800 × 240 px nguồn** = **400 × 120 world px** ở scale 0,5. Đường mặt đi phẳng danh định y = 20 px nguồn = 10 world px từ mép trên. Ảnh này chỉ là một tổ hợp, không có collision.
- `ground-inside-corners-gallery-160x80.png`: ảnh ghép trong suốt đặt hai ô góc lõm cạnh nhau, canvas **160 × 80 px nguồn** = **80 × 40 world px**. Đây là bảng xem art; cần đặt từng góc vào địa hình thực để xem mối nối và collision.
- `atlas-map.json` ghi thứ tự ô, kích thước và tỷ lệ. `build_pack.py` ghi thao tác kỹ thuật để tái tạo ảnh từ nguồn hiện có.

Các dải đáy/biên và fill còn có thể lộ họa tiết lặp khi diện tích lớn hoặc khi ghép cùng các biến thể đất khác. Bản mặt cỏ vẫn dùng một biến thể trong ảnh gallery và bản vách đối xứng sáng tối do lấy từ mảnh lật. Không khẳng định mọi tổ hợp đã kín; cần xem trực tiếp trong Godot với camera, lọc ảnh và collision của bố cục thực.
