# Bờ đá–nước Sunny — bản xem trong Godot

Mảnh bờ đá ướt chuyển sang suối tĩnh. Art bờ tạo bằng công cụ `image_gen` (host_image), sau đó crop và scale thành stamp nguồn 1200 × 320 px. Hai đầu được ghép và hòa vào `wet-cliff-course-atlas-80.png` và `stream_atlas_80_blended.png`; xử lý alpha phần không khí trên mặt nước. Prompt và ảnh nguồn được giữ trong thư mục; công cụ không báo model hoặc chi phí.

- `rock-water-left-1200x320.png`: đá bên trái, nước bên phải; 15 × 4 ô 80 px nguồn, scale 0,5 = 600 × 160 world px. Dùng như stamp nguyên khối hoặc giữ nguyên thứ tự 15 × 4 ô, không phải autotile tùy ý.
- `rock-water-right-1200x320.png`: ảnh lật ngang; hướng sáng cũng đảo.
- Hai atlas `*-padded.png`: region 80 × 80, margin (2, 2), separation (4, 4), scale 0,5.
- `rock-water-context-preview.png`: ghép đá cũ + stamp + nước cũ ở tỷ lệ nguồn. Tọa độ mép trên đá xấp xỉ y=20, mặt nước y=80 px nguồn; đặt atlas nước lân cận thấp hơn gốc stamp 60 px nguồn.
- `atlas-map.json`: kích thước, cách đặt và giới hạn.

Các tổ hợp và collision chưa được duyệt trong Godot. Nước chỉ là ảnh tĩnh; collision dốc, bám/trơn và vùng nước là công việc riêng khi dựng map.
