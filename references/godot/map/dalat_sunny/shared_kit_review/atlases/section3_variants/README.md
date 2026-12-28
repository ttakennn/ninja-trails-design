# Phương án bổ sung mục 3

Đây là hình để so sánh, chưa thay asset hoặc scene đã xem. Scale 0,5; atlas terrain 80 × 80 px nguồn, bản padded margin (2, 2), separation (4, 4).

- `branch_junction_v2/`: stamp 560 × 640 nguồn; bản v2 dùng đầu cành lấy trực tiếp từ atlas cành để cải thiện khớp. Xem README và ảnh preview; mối nối thân, alpha và collision chưa được kiểm tra trong Godot.
- `stone/soil-station-existing-v3-atlas-80.png`: mối nối đất–đá ga 4 × 2 ô từ chất liệu atlas cũ. Mặt đi y khoảng 20 px nguồn; ranh giới còn gắt và cắt qua vài viên đá, còn đường ngang giữa đất mặt và fill. Xem preview và JSON. Bản padded ở `padded/`.

PNG không có collision hay hành vi.
