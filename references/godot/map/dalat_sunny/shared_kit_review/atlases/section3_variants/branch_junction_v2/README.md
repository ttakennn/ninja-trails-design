# Mảnh nối thân và cành thông v2

Bản xử lý tiếp từ `../branch_junction/`, giữ nguyên bản v1. Phần đầu cành tại mép ngoài dùng chính họa tiết `../branch/branch-middle-atlas-80.png`; thu phần thân cành ở xa thân cây và chuyển dần sang dáng gốc tại chạc. Đoạn thân cây được giữ theo mảnh gốc. Các thay đổi nằm trong `package_junction_v2.py` để có thể tạo lại.

- `pine-junction-v2-left-560x640.png`: cành hướng trái, thân bên phải.
- `pine-junction-v2-right-560x640.png`: lật ngang của bản trái; ánh sáng cũng bị lật.
- `junction-v2-context-preview.png`: ảnh ghép tĩnh với thân và cành có sẵn, hiển thị bằng 50% kích thước nguồn.
- `junction-v2-map.json`: kích thước, nguồn và mốc canh xấp xỉ.

Mỗi stamp là 560 × 640 px nguồn (7 × 8 ô 80 px); scale 0,5 tương ứng 280 × 320 world px. Với Sprite2D không centered, trục thân ở khoảng x = 409 px nguồn với bản trái và x = 151 px với bản phải; mặt cỏ gần y = 278 px nguồn. Canh trục với tâm thân và đặt đoạn giữa cành ở mép ngoài. Phần thân bị cắt tại biên trên/dưới để tiếp thân khác. Mảnh này là stamp, không chia thành ô autotile độc lập.

Quan sát ảnh ghép tĩnh: độ dày cành tại mép và mặt cỏ tiếp với atlas đã gần khớp; thân dần loe ra khi nối vào cây. Đây vẫn là bản thử: vân có thể lặp, khác nét/ánh sáng ở các mối nối, bản lật đổi hướng sáng; mép ghép, alpha, collision, cảm giác chơi và khả năng che khuất nhân vật chưa được xác nhận trong Godot. Cần đặt collider riêng theo mặt cỏ thực tế. Nguồn tạo và prompt gốc được ghi trong `../branch_junction/README.md`.
