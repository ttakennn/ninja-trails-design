# Bố trí quái và Rương chung · Zone 04–08

Đã áp dụng trong `ban-do-game`, chưa cập nhật Godot. Chọn mức độ khó rồi mở **Gameplay → Nhóm canh rương → Thử trên bản đồ**. Hạ lần lượt nhóm canh và chọn **Mở rương**. Tọa độ tính ở chân theo (X, Y), đơn vị px. Số lượng dưới đây tính trên tuyến ngoài trời, không gồm Boss, quái được triệu hồi, rương Boss và phòng phụ. Dấu + là cụm bổ sung so với mức liền trước.

| Zone | Dễ · quái / rương | Trung bình · quái / rương | Khó · quái / rương | Nhịp chính |
| --- | --- | --- | --- | --- |
| 04 · Vườn Cẩm Tú Cầu | 6 / 2 | 9 / 3 | 11 / 4 | Chọn đường qua trụ hay xuống đáy hố |
| 05 · Nhà kính Pháp | 4 / 1 | 6 / 2 | 8 / 3 | Tách đường trên cầu kính và dưới vòm |
| 06 · Thác Datanla | 6 / 1 | 9 / 2 | 12 / 3 | Xen kẽ vượt nước và giao tranh trên bờ |
| 07 · Rừng sâu | 4 / 1 | 5 / 2 | 5 / 3 | Giảm áp lực quái thường khi có hai Boss |
| 08 · Vườn dâu | 5 / 2 | 8 / 3 | 10 / 4 | Khám phá nhà cây, đường hầm và bờ hồ |

Mỗi rương mở khi hạ đủ nhóm canh được liệt kê cùng hàng. Các nhóm độc lập. Quái dọc đường không khóa rương. Giữ nguyên các Boss, các cửa, điều kiện lối tắt và mảnh khóa. Rương chung dùng mức thưởng hiện có của Zone 1–3. Với rương có thưởng bí mật sẵn, giữ phần thưởng và cờ bí mật cũ.

## 04 · Vườn Cẩm Tú Cầu

| Mức | Rương chung | Quái canh | Ý đồ |
| --- | --- | --- | --- |
| Dễ | (1880, 782) | Bé Dâu (1790, 782) | Rời tuyến qua trụ, xuống đáy hố tìm thưởng giữa hai thùng. |
| Dễ | (4810, 534) | Bé Dâu (4630, 570) | Đánh trên đoạn trũng trước khi lấy đà lên dốc. |
| + Trung bình | (2460, 234) | Hoa (2330, 234) và Sóc (1475, 195) | Dọn hai mép hố. Giới hạn Sóc trong 35 px để chừa mép nhảy. |
| + Khó | (3500, 352) | Hoa (3380, 352) và Sóc (2810, 536) | Thưởng người đi đường cao tránh gai. Hạ Sóc trước khi leo dốc. |

Quái dọc đường ở Dễ gồm Hoa lối vào, Hoa vòm đá tại (2970, 536) để chừa chỗ cho Sóc ở Khó, Bé Dâu sau khe và Hoa đồi cuối. Trung bình thêm Sóc trên đoạn bằng X = 4950. Giữ khoảng nhảy cuối X = 5606–6054 trống ở cả ba mức.

## 05 · Nhà kính Pháp

| Mức | Rương chung | Quái canh | Ý đồ |
| --- | --- | --- | --- |
| Dễ | (2350, 504) | Hoa (2086, 504) | Dẫn xuống sân thấp, cho phép bỏ qua nếu chọn cầu. |
| + Trung bình | (1940, 284) | Sóc (2190, 284) và Hoa (2456, 284) | Lên cầu, tiếp cận Sóc rồi quay lại lấy thưởng. |
| + Khó | (3920, 198) | Bé Dâu (3760, 198) và Sóc (4060, 198) | Thử thách trên giàn hoa, tách khỏi vòm gạch ở Y = 644. |

Ở Dễ giữ ba Hoa còn lại trên sân tây, cầu và sân đông. Từ Trung bình chuyển Hoa trên cầu sang nhóm canh và thêm Bé Dâu ở (1510, 644). Giữ Rương chung trong phòng bí mật riêng, không thêm quái vào chỗ nhặt khóa 5.

## 06 · Thác Datanla

| Mức | Rương chung | Quái canh | Ý đồ |
| --- | --- | --- | --- |
| Dễ | (7556, 287) | Hoa (6554, 523) | Giữ rương guồng nước, cho người chơi xử lý Hoa từ bờ trước khi lên bệ. |
| + Trung bình | (2800, 378) | Bé Dâu (2710, 378) và Hoa (3124, 377) | Dịch rương bí mật 53 px sang trái để tách nhãn rương khỏi mảnh khóa 6 ở X = 2909. |
| + Khó | (5990, 211) | Sóc (5800, 211) và Ong (6110, 135) | Đường cao trên cầu, giới hạn đường bay để Ong không đuổi xuống ván rơi. |

Dễ còn Bé Dâu bờ tây, Bé Dâu mỏm đá, Hoa bìa rừng, Sóc đầu cầu, Ong trên cầu. Trung bình chuyển hai quái mỏm đá sang nhóm canh, thêm Sóc chân dốc, Bé Dâu cuối dốc và Sóc ở sân trước Hươu. Khó thêm hai quái canh cành cao và Hoa máng nước. Giữ hang ngầm làm nhánh riêng, không yêu cầu đi cả hai đường để mở một rương.

## 07 · Rừng sâu

| Mức | Rương chung | Quái canh | Ý đồ |
| --- | --- | --- | --- |
| Dễ | (1290, 648) | Sóc (1400, 648) | Dạy leo tầng đầu. Giới hạn Sóc trong 35 px. |
| + Trung bình | (3020, 852) | Sóc (2945, 852) | Thưởng sau sân Ong, trước dốc xuống hõm. |
| + Khó | (4660, 427) | Hoa (4530, 427) | Chừa 176 px từ mép vách đến Hoa để có chỗ đáp. |

Dễ giữ Hoa đầu rừng, Sóc cành đông và Hoa bãi trống. Trung bình chuyển Sóc cành đông sang canh rương, thay Hoa bãi trống bằng Bé Dâu gần (4090, 1030) và thêm Bé Dâu ở (1150, 1045). Khó bỏ Bé Dâu ở bãi trống để dành sân cho Golem, bù bằng Hoa trên đỉnh. Không đặt quái ở vùng chờ gỗ hoặc ngay trên gai.

## 08 · Vườn dâu

| Mức | Rương chung | Quái canh | Ý đồ |
| --- | --- | --- | --- |
| Dễ | (1660, 236) | Bé Dâu (1550, 236) | Khuyến khích leo ruộng bậc thang. |
| Dễ | (3790, 335) | Bé Dâu (3680, 335) | Lên sàn nhà cây lấy rương. Thùng Common chuyển xuống lối dưới ở (3590, 515). |
| + Trung bình | (3545, −53) | Sóc (3313, 216) và Ong (3680, −44) | Nhảy từ cành sang ban công. Ong bay bên phải để nằm trọn trong khung hình. Độ chênh 269 px cần thử trong game. |
| + Khó | (4800, 208) | Hoa (4590, 207) và Sóc (4880, 208) | Tuyến mái hầm, chừa đường thấp cho cửa khóa. Giữ Sóc đứng yên sát đầu vách. |

Dễ còn ba Bé Dâu tại lối vào, rãnh ruộng và dưới nhà cây. Trung bình thêm Hoa ở đồng dâu. Khó không thêm quái ngoài hai con canh rương mới. Chừa trống chỗ trốn kính sập, cửa hầm và đoạn từ cờ tới cổng Zone 09.

## Điều cần duyệt khi chơi

- So tầm bắn với chỗ tiếp đất của từng cú nhảy. Nếu quái đánh trúng ngay lúc đáp, lùi quái hoặc thu hẹp tuần tra.
- Kiểm tra đường leo ra khỏi hố đầu Zone 04, khoảng nhảy lên cành cao Zone 06 và ban công Zone 08. Nếu không tới được, chuyển rương về bệ gần nhất trước khi thay đổi địa hình.
- Thử cả hai hướng đến từ lối tắt A và B. Người chơi không cần quay về zone trước để hạ quái canh rương.
- Đối chiếu lượng xu sau khi thêm rương trước khi chốt. Bản này chưa thay bảng thưởng hoặc mô phỏng vật lý.
