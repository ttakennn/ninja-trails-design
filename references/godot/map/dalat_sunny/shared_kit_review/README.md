# Scene xem bộ địa hình Sunny

Đặt toàn bộ nội dung thư mục này vào `res://map/dalat_sunny/shared_kit_review/` trong dự án Ninja Trails. Mở `shared_kit_review.tscn` rồi chạy scene. Scene sử dụng hai nhân vật và controller có sẵn của dự án.

- A/D hoặc phím mũi tên để di chuyển, W/Space để nhảy, E để dash, R về điểm đầu.
- Các nút trên màn hình đổi Hoshi/Miso và bộ lọc Linear/Nearest.
- Từ trái sang phải có đất bằng, bậc, dốc, cành thông, đá khô, đá ướt/rêu, đá xây và sàn gỗ. Mẫu nước đặt phía trên ở cuối scene để xem hình.
- Ảnh atlas hiển thị ở scale 0,5 với ô nguồn 80 px. Nền bằng, bậc và dốc có collider riêng; cành và sàn gỗ có collider một chiều. Hai bảng nước chỉ để xem hình, không có collision hay logic nước.
- Scene thể hiện một lựa chọn ghép. Collision và các tổ hợp khác của atlas cần xem riêng khi dựng map.
- Đi tiếp về bên phải để xem chân/đỉnh dốc, các góc đá, vòm ga, chuyển đất–nước, đá đặt chân và đá lát quảng trường. Đây là các bảng hình ở scale 0,5; chúng không có collision riêng. Nền đất bên dưới có collision để đi qua khu trưng bày. Bảng gồm cả các ô lân cận theo thứ tự gốc nên chỉ minh họa art, chưa thể hiện mọi tổ hợp ghép atlas.
- Cuối gallery có thân thông và cầu gỗ dạng stamp ở scale 0,5. Đây là hình để xem tỷ lệ và phong cách, chưa có collision hoặc hành vi bám riêng trong scene.

Scene được dựng theo code của mẫu terrain trước đó và chưa chạy trong Godot. Độ khớp mặt đi, vị trí collider, mép nối và trải nghiệm điều khiển cần người dùng xem trực tiếp.

Thư mục `atlases/` chứa atlas và stamp để mở riêng trong Godot, chia theo `terrain`, `stone`, `water_platform`, `branch` và `structures`. Mỗi nhóm có sơ đồ JSON và README. Bản có padding dùng region 80 × 80 px, margin (2, 2), separation (4, 4), trừ atlas đá đặt chân dùng region 160 × 80 px. Các ảnh trong scene gallery là bản xem thử, phần lớn chưa có collision riêng.
