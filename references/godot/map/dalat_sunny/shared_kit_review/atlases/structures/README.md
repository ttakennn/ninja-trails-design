# Thân thông và cầu gỗ — Sunny

Hai asset được tạo bằng `image_gen` theo ảnh `03.2-tan-thong.png` và `06.0-thac-datanla.png`, sau đó tách nền magenta và đặt vào canvas có kích thước nguyên bội của ô 80 px. Ảnh nguồn magenta được giữ lại trong thư mục; chi phí tạo ảnh không được công cụ host báo.

| File | Canvas nguồn | Hiển thị scale 0,5 | Neo và collision tham khảo |
|---|---:|---:|---|
| `pine-trunk-240x640.png` | 240 × 640 px, 3 × 8 ô | 120 × 320 world px | Neo chân `(120, 640)` px nguồn. Collider hình chữ nhật xấp xỉ `(12, 0, 216, 640)` px nguồn cho bám hai mặt bên. |
| `wood-bridge-480x160.png` | 480 × 160 px, 6 × 2 ô | 240 × 80 world px | Neo giữa mặt sàn khoảng `(240, 65)` px nguồn. Một collision một chiều xấp xỉ `(10, 65, 460, 8)` px nguồn. |

Tọa độ collision chỉ là mốc theo hình, cần căn lại trong Godot cùng Hoshi/Miso. Cầu gồm sàn, lan can phía sau và hai thanh chống trong một sprite. Đặt sprite phía sau nhân vật nếu dùng lan can như chi tiết nền. Thân thông là một đoạn thẳng, phần đầu và chân ảnh còn cắt ngang; chưa có rễ, tán hoặc mối nối lặp dọc. Không tự suy ra collider hoặc khả năng lặp từ ảnh. `atlas-map.json` ghi lại kích thước và mốc tham khảo.

Các ảnh đã được xem bằng mắt, chưa chạy trong Godot hoặc kiểm tra collision.
