# Scene xem thử terrain Sunny

Đặt `terrain_sample.tscn` và `terrain_sample.gd` vào thư mục `res://map/dalat_sunny/terrain_sample/` của dự án Ninja Trails. Đặt các thư mục `terrain` và `structures` của gói mẫu cạnh hai file này, giữ nguyên tên file.

Mở `terrain_sample.tscn` trong Godot và chạy scene. Scene dùng Hoshi và Miso từ dự án hiện có, cùng input, kích thước collider và controller của họ. Nút trên màn hình cho phép chọn nhân vật và đổi lọc ảnh Linear/Nearest. Phím R đưa nhân vật về đầu mẫu; A/D hoặc mũi tên để di chuyển, W/Space để nhảy và E để dash.

Ô nguồn là 80 × 80 px, TileMapLayer hiển thị ở scale 0,5. Các collider của nền, bậc, dốc và platform đặt riêng theo đơn vị thế giới. Đường cỏ danh định nằm tại y=20 px nguồn. Dốc có mốc local world (0, 50) → (120, 10). Platform gồm năm mảnh, collision một chiều nằm tại y=10 world tính từ mép trên ảnh.

Đây là scene xem mẫu độc lập và chưa chạy trong Godot. Các mép art, va chạm, lọc ảnh và tỷ lệ ở camera chơi cần người dùng xem trực tiếp trước khi chốt. Scene không thay đổi tuyến Sunny hoặc thiết lập chung của dự án.
