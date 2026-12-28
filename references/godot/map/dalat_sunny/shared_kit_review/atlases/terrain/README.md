# Địa hình đất đỏ và cỏ — bộ Sunny dùng chung

Các ảnh là art mẫu theo `soft watercolor storybook 2D game art, muted Da Lat highland palette`, lấy từ bộ mẫu đã được duyệt. Mỗi ô ảnh nguồn là **80 × 80 px**, hiển thị scale **0,5** tương ứng **40 × 40 world px**. Mặt cỏ phẳng danh định nằm tại **y = 20 px nguồn**, tức 10 world px từ mép trên ô. Toạ độ trong bảng bắt đầu từ 0.

## File

- `terrain-atlas-80.png` là atlas trong suốt 640 × 1200 px, lưới 8 × 15 ô, không có khoảng đệm.
- `terrain-atlas-80-padded.png` chứa cùng các ô với 2 px kéo dài cạnh ở mỗi phía. Ảnh có kích thước 672 × 1260 px. Trong Godot dùng texture region **80 × 80**, margin **(2, 2)** và separation **(4, 4)**. Kéo dài cạnh giúp hạn chế lấy nhầm màu của ô bên cạnh khi lọc ảnh. Lựa chọn lọc ảnh và mép vẽ vẫn cần xem trong Godot.
- `terrain-atlas-map.json` ghi nhóm ô, vùng stamp, toạ độ polygon nguồn và nguồn art.
- `step-up-160.png`, `step-down-160.png` là stamp 2 × 2 ô; `slope-up-240.png`, `slope-down-240.png` là stamp 3 × 3 ô.
- `slope-toe-*.png` và `slope-crest-*.png` là stamp chuyển tiếp ở chân và đỉnh dốc. Ảnh `*-up-*` đi từ trái sang phải theo hướng đi lên, `*-down-*` là ảnh đối xứng cho hướng xuống. Chân dốc rộng 4 × 3 ô, đỉnh dốc rộng 5 × 3 ô.
- `terrain-composition-preview.png` là ảnh ghép tĩnh từ các ô mẫu. Ảnh thể hiện một số mối nối, chưa mô phỏng va chạm hoặc camera game.

## Vị trí trong atlas

| Nhóm | Tọa độ ô (cột, hàng) |
|---|---|
| Mặt cỏ bằng, ba biến thể | (0,0), (1,0), (2,0) |
| Đất bên trong, ba biến thể gốc | (3,0), (4,0), (5,0) |
| Đất bên trong, ba biến thể bổ sung | (5,5), (6,5), (7,5) |
| Mép ngoài trên trái/phải | (6,0), (7,0) |
| Vách ngoài trái/phải | (0,1), (1,1) |
| Dốc lên 3 × 3 | Bắt đầu tại (0,2), sang phải 3 cột và xuống 3 hàng |
| Dốc xuống 3 × 3 | Bắt đầu tại (3,2), sang phải 3 cột và xuống 3 hàng |
| Góc lõm, mặt thấp bên trái/phải | (0,5), (1,5) |
| Mặt dưới đất, ba biến thể | (2,5), (3,5), (4,5) |
| Chân dốc lên 4 × 3 | Bắt đầu tại (0,6) |
| Chân dốc xuống 4 × 3 | Bắt đầu tại (4,6) |
| Đỉnh dốc lên 5 × 3 | Bắt đầu tại (0,9) |
| Đỉnh dốc xuống 5 × 3 | Bắt đầu tại (0,12) |

Hai bậc nằm rải trong atlas để giữ mặt cỏ và vùng trong suốt tách theo lưới. Ghép đúng thứ tự các ô sau:

```text
Bậc lên                 Bậc xuống
(2,1) (3,1)            (4,1) (5,1)
(6,2) (7,2)            (6,3) (7,3)
```

Các ô dốc và bậc được cắt từ một ảnh liên tục. Dùng nguyên cụm theo vị trí trên để giữ hình dạng. Các ô dốc riêng lẻ không được giả định ghép tự do với mọi ô khác.

## Điểm tiếp đất và collision đề xuất

Tọa độ sau tính theo **px nguồn trong ảnh stamp**, gốc ở góc trái trên. Scale cả hình và polygon cùng tỷ lệ 0,5 khi đưa vào world. Collider là dữ liệu tham khảo để dựng, chưa được xuất thành resource Godot.

| Stamp | Mặt đi và polygon |
|---|---|
| Bậc lên | Mặt thấp `(0,100)` → `(80,100)`, mặt cao `(80,20)` → `(160,20)`. Polygon `[(0,100), (80,100), (80,20), (160,20), (160,160), (0,160)]`. |
| Bậc xuống | Mặt cao `(0,20)` → `(80,20)`, mặt thấp `(80,100)` → `(160,100)`. Polygon `[(0,20), (80,20), (80,100), (160,100), (160,160), (0,160)]`. |
| Dốc lên | Mặt dốc `(0,100)` → `(240,20)`. Polygon `[(0,100), (240,20), (240,240), (0,240)]`. |
| Dốc xuống | Mặt dốc `(0,20)` → `(240,100)`. Polygon `[(0,20), (240,100), (240,240), (0,240)]`. |

Mặt dốc tăng hoặc giảm 40 world px trên 120 world px ngang. Dùng một collider liên tục cho từng stamp thay vì các hình chữ nhật độc lập cho ô dốc. Gắn bề mặt ở hai đầu với mặt phẳng tại cùng cao độ.

Các stamp chân/đỉnh có đầu tiếp xúc nằm gần `(0,100)` và `(rộng,20)` đối với hướng lên. Đường cong trong từng stamp được ghi bằng các điểm gần đúng trong `terrain-atlas-map.json`; cần dùng các điểm này để dựng một polygon liên tục và xem lại trên art. Ghép chân dốc với nền thấp, đoạn dốc thẳng với đầu cao của chân dốc, rồi ghép đầu cao của đoạn dốc thẳng với đầu thấp của đỉnh dốc. Khi nối, điều chỉnh gốc Y để hai mặt tiếp xúc cùng cao độ. Hai hình xuống dùng thứ tự ngược lại.

Phần dưới mỗi stamp dốc đã hòa vào các biến thể đất để giảm đường cắt ngang. Hàng đất ngay bên dưới mỗi stamp nên theo thứ tự cột nguồn sau, với `0`, `1`, `2` là ba ô đất tại `(3,0)`, `(4,0)`, `(5,0)`:

| Stamp | Các biến thể đất từ trái sang phải |
|---|---|
| Dốc thẳng lên | 0, 1, 2 |
| Chân dốc lên | 0, 1, 2, 0 |
| Đỉnh dốc lên | 0, 1, 2, 0, 1 |
| Dốc thẳng xuống | 2, 1, 0, mỗi ô lật ngang |
| Chân dốc xuống | 0, 2, 1, 0, mỗi ô lật ngang |
| Đỉnh dốc xuống | 1, 0, 2, 1, 0, mỗi ô lật ngang |

Ảnh `slope-transitions-composition-preview.png` thể hiện các stamp và fill theo quy tắc trên. Hoa văn đất vẫn có thể lộ nhịp lặp trên mảng lớn.

Ba biến thể bổ sung được trích từ nguồn đất hiện có và hòa vào đường biên của biến thể đất gốc đầu tiên. Có thể dùng chúng ở phần fill phẳng để tăng thay đổi họa tiết. Ảnh `soil-extra-preview.png` minh họa sáu biến thể; dưới stamp dốc tiếp tục dùng đúng chuỗi gốc trong bảng để giữ mối nối.

## Giới hạn hiện tại

- Bộ này dùng lại art của mẫu người dùng đã xem. Nền đất còn thấy nhịp lặp; chân và đỉnh dốc cong là nguồn mới với vị trí mặt cỏ gần đúng tại đầu stamp, cần xem mối nối với art đã duyệt trong Godot.
- Bậc, dốc và chuyển tiếp xuống là bản lật ngang của art hướng lên, nên hướng sáng ở các chi tiết bị đảo. Hai ô góc lõm thể hiện mặt thấp giao với vách đứng; các tổ hợp mép và vách hang khác cần được làm riêng khi bố cục yêu cầu.
- Các polygon, cạnh trong atlas và chế độ lọc cần người dùng xem khi đặt cùng Hoshi/Miso trong Godot. Chưa chạy Godot hoặc lệnh validation cho bộ này.

## Nguồn

Art gốc được tạo bằng `image_gen` từ ảnh review Sunny và nguồn terrain trong `tiles-watercolor-v1`. Các biến thể mặt bằng, cạnh và dốc thẳng sử dụng bản trong `sample-ready/terrain` và `sample-ready/structures`; bậc và góc lõm dùng vùng cắt từ `ground-step-sample-atlas-80px.png`. Alpha mặt dưới lấy từ platform mẫu, kết hợp với texture đất có sẵn. Bậc và dốc xuống là bản lật ngang. Chân và đỉnh dốc cong được tạo mới bằng `image_gen`, tách magenta và cắt theo lưới. Tuyến art là `host_image`; model và chi phí không được công cụ host trả về. Prompt và các ảnh nguồn mới nằm trong thư mục này, prompt phần terrain mẫu nằm tại `../../sample-ready/terrain/PROVENANCE.txt`.
