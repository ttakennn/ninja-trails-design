# Scene review nền Sunny

Mở `res://map/dalat_sunny/shared_assets_review/shared_assets_review.tscn` trong dự án Ninja Trails. Scene kế thừa `shared_kit_review` nên cần scene/script và atlas mục 3 đã cài. Dùng A/D để di chuyển và xem các lớp cuộn theo camera; nút **Hiện hồ nền** bật lớp hồ tùy chọn. Đây là scene để người dùng xem, không thay scene review địa hình gốc hoặc map gameplay.

Bốn lớp trời, núi, hồ và rừng đặt trong CanvasLayer, dùng ba bản lặp mỗi lớp. Hệ số cuộn ngang thử nghiệm lần lượt 0,03 / 0,12 / 0,16 / 0,25. Ở viewport 1280 × 720, ảnh gốc rộng 1920, cao 724 px, scale gần 1; vị trí lớp sẽ co giãn theo chiều cao viewport. Các vị trí và tốc độ là mốc xem thử, chưa phải cấu hình cuối.

Mép đã hòa chồng 251 px, chưa được xem khi cuộn thực tế; cần rà nhịp lặp, alpha và cách che khuất trên các tỷ lệ màn hình. Hồ là ảnh nền tĩnh, chưa có mặt nước gameplay. Scene mới chưa chạy trong Godot, không có kết quả test.

Bốn mẫu hoa/dương xỉ được đặt gần điểm xuất phát để đối chiếu cùng nhân vật; chúng là sprite trang trí, chưa có collision. Canvas 160–240 px nguồn được hiển thị scale 0,5; neo chân là mốc đề xuất.
