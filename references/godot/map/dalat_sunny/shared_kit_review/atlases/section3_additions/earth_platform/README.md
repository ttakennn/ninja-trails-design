# Platform đất và cỏ — Sunny

Bộ này đóng gói lại ba mảnh platform đất trong `../../sample-ready/structures/` đã dùng trong scene mẫu trước đó. Mỗi mảnh nguồn có kích thước **80 × 80 px** và hiển thị ở **scale 0,5**, tương ứng **40 × 40 world px**.

| Cột | Mảnh |
|---|---|
| 0 | Đầu trái |
| 1 | Thân giữa |
| 2 | Đầu phải |

`earth-platform-atlas-80.png` là atlas **240 × 80 px**. `earth-platform-atlas-80-padded.png` là atlas **252 × 84 px** có phần đệm 2 px mỗi phía. Trong Godot đặt texture region **80 × 80**, margin **(2, 2)** và separation **(4, 4)**. `earth-platform-preview.png` ghép đầu trái, ba mảnh giữa và đầu phải. `atlas-map.json` ghi tọa độ cùng nguồn.

Mặt đi danh định ở khoảng **y = 20 px nguồn**, tức **10 world px** từ mép trên ô. Mốc collider một chiều trong scene mẫu cách mỗi đầu 6 px nguồn và có độ dày 16 px nguồn. Khi dựng nền dài khác, giữ cùng mặt đi và điều chỉnh độ dài collider theo số ô được đặt.

Art gốc được tạo bằng `image_gen` theo ảnh review Zone 1 và Zone 8, sau đó tách magenta và chia mảnh khi làm scene mẫu. Lần đóng gói này dùng lại các PNG đã có, giữ hình từng mảnh và chỉ thêm phần đệm atlas. Nguồn image generation là `host_image`; model và chi phí không được công cụ trả về.

Người dùng đã xem scene mẫu trước đó. Bản atlas đóng gói mới và các chiều dài ghép khác còn cần được xem trong Godot; collision và hành vi một chiều được cấu hình tại scene hoặc TileSet.
