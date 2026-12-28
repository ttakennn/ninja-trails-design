# Đà Lạt ban ngày — Asset cần hoàn thiện

| Asset | Bản dựng hiện dùng | Cần bổ sung |
|---|---|---|
| Nền và địa hình | Tile cỏ–đá của Ninja Village, ván và đá lát của Orchard. Mặt va chạm do map đặt riêng. | Atlas sạch cho mép cỏ, đất, vách rêu, góc trong/ngoài, dốc, bậc, chân vách, nước và đường lát. Cần các biến thể nối liền với cùng cao độ mặt đi. Lưới dựng hiện là 40 px theo tọa độ thế giới. Chốt kích thước ô ảnh gốc sau khi xem ở tỷ lệ camera chơi. |
| Cầu, cây, hoa và prop | Cầu, hàng rào, thùng, cây và hoa từ Orchard. Một số thùng đang đại diện cho khu nuôi ong. | Cầu gỗ qua suối, lan can, tổ/thùng ong, luống dâu, thông, cẩm tú, chậu hoa, đá rêu và các mảnh trang trí tách nền. Các vật đặt trên đất cần điểm neo chân nhất quán. |
| Quảng trường Lâm Viên | Sàn lát, cổng hoa và cột đá đánh dấu sân boss. | Hai công trình Dã Quỳ và Atisô tách nền, cùng bậc, lan can và biển quảng trường. Giữ mặt sàn và dải báo đòn thoáng ở chiều cao nhân vật. |
| Nền ban ngày | Ba lớp Đà Lạt sẵn có, giảm bão hòa và độ sáng riêng. | Rà viền sáng ở lớp cây gần, giảm sắc hồng tím ở chân trời nếu cần, xem mép ghép khi camera cuộn. |
| Golem Cẩm Tú Cầu và Golem Hoa Đá | Cẩm Tú Cầu nhỏ phóng lớn và đổi sắc để dựng hitbox. | Bộ idle, di chuyển, lấy đà, đập đất, ném đá, trúng đòn và chết. Boss ẩn cần hình thể và tín hiệu đòn riêng. |
| Vua Dâu Đà Lạt | Slime Dâu phóng lớn, đổi sắc khi chuyển pha. | Sprite riêng cho idle, di chuyển, đập đất, bắn hạt, triệu hồi, đổi pha, trúng đòn và chết. Cần hiệu ứng sóng đập, đạn hạt và đá ném đủ rõ ở tốc độ chơi. |
| Bẫy và dấu hiệu tiến độ | Tín hiệu bẫy tưới, cổng đấu trường và cờ checkpoint được vẽ tạm. | Tách hình nền bẫy, báo trước, kích hoạt và nghỉ. Bổ sung hình cổng, cờ checkpoint và dấu hiệu đến gần lối bí mật hòa với bối cảnh. |
| Vật phẩm | Dùng atlas mở rương 128 px, rương boss 256 px và icon vật phẩm có sẵn. Vật phẩm khi mở rương hiển thị bằng icon nổi. | Icon Trà Atisô và Ấn Hoa Đá. Hiệu ứng riêng cho vật phẩm hiếm có thể dùng sprite hoặc preset hiện có sau khi xem cùng màu nền. |

## Điểm cần chơi thử khi chạy Godot

- Thử cả Hoshi và Miso ở Ga → Phố Café trước. Xem mép đất nối cầu, đường chân, collider, độ rõ của quái và rương, camera ngang và nhảy đôi/dash ở hai tỷ lệ màn hình.
- Đi và quay lại từng lối bí mật. Kiểm tra khi chết trước và sau khi mở rương, sau khi dùng Mật và trong đấu trường Vua Dâu.
- Đo thời gian tuyến chính riêng với thời gian khám phá và số lần thử lại. Các mốc 10/12/15 phút cần chỉnh bằng mật độ, đường đi và nhịp trận sau khi có thời gian chơi thực.
