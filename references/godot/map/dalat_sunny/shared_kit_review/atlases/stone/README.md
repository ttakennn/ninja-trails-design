# Bộ vật liệu đá — Sunny, bản dựng đầu tiên

Quy ước: ô ảnh 80 × 80 px, scale 0,5 để ra 40 × 40 world px. Hình là nguồn do `image_gen` tạo theo ảnh review, sau đó cắt, tách nền và hòa một phần mép để đóng gói. `atlas-map.json` ghi tên file và vị trí ô. PNG có kênh alpha. Các ô fill kín ảnh có alpha đục hoàn toàn.

## Các file

| File | Công dụng |
|---|---|
| `dry-basalt-fill-80.png` | Ô lấp nền vách đá khô. |
| `wet-moss-basalt-fill-80.png` | Ô lấp vách đá ướt/rêu. Đây là đặc điểm hình ảnh, tính bám/trơn được thiết lập riêng trong Godot. |
| `station-masonry-fill-80.png` | Ô lấp đá xây màu sáng. |
| `plaza-grey-course-atlas-80.png` | Dải đá lát quảng trường xám 5 cột × 2 hàng. Hàng trên gồm mép mặt sân, hàng dưới là thân đá tương ứng; đặt theo thứ tự cột 0 → 4. Hình nền sân theo `08.3`, mặt đi gameplay Zone 9 vẫn theo bản thiết kế. |
| `plaza-grey-edges-atlas-80.png` | Atlas quảng trường xám 7 cột × 2 hàng, cột 0 và 6 là đầu trái/phải, cột 1–5 là dải đá ở trên; đặt cùng thứ tự. Đầu phải lấy từ đầu trái lật ngang. |
| `station-course-atlas-80.png` | Atlas 4 cột × 2 hàng. Hàng trên là mép đi, hàng dưới là thân đá tương ứng. Các cột nên đặt theo thứ tự 0 → 3. Đường mặt đi dự kiến ở y = 20 px ảnh nguồn. |
| `dry-cliff-course-atlas-80.png`, `wet-cliff-course-atlas-80.png` | Mỗi atlas 4 cột × 2 hàng có mép đi và thân vách tương ứng. Điểm mặt đi dự kiến ở y = 20 px ảnh nguồn. |
| `dry-exposed-edges-atlas-80.png` | Atlas 6 cột × 2 hàng cho vách đá khô có đầu trái, bốn ô giữa và đầu phải. Hàng trên có mặt đi, hàng dưới là đoạn vách ngay dưới. |
| `dry-complete-edges-atlas-80.png`, `wet-complete-edges-atlas-80.png`, `station-complete-edges-atlas-80.png` | Bộ mép ngoài và đáy theo từng chất liệu. Mỗi bộ có sáu cột đầu trái/bốn ô giữa/đầu phải. Đá khô và đá ướt gồm năm hàng, đá xây ga gồm bốn hàng. Đặt đúng thứ tự hàng để giữ chiều cao hình gốc. |
| `dry-deep-side-repeat-atlas-80.png`, `wet-deep-side-repeat-atlas-80.png`, `station-deep-side-repeat-atlas-80.png` | Mỗi atlas có hai ô vách trái/phải để kéo dài chiều sâu; điểm nối với góc trên và nhịp lặp còn phải chỉnh khi ghép. |
| `dry-deep-side-variants-atlas-80.png`, `wet-deep-side-variants-atlas-80.png`, `station-deep-side-variants-atlas-80.png` | Mỗi atlas có hai cột trái/phải và ba hàng biến thể, tạo từ vách sẵn có bằng dịch vị trí và hòa mép trên/dưới. Dùng luân phiên ba hàng để giảm tần suất lặp. |
| `dry-inner-corners-atlas-80.png`, `wet-inner-corners-atlas-80.png`, `station-inner-corners-atlas-80.png` | Mỗi atlas có hai ô góc lõm, góc phải là ảnh lật. Các cạnh nối với atlas còn lại chưa được căn tự động. |
| `wet-inner-corners-blended-atlas-80.png` | Hai góc ướt được hòa ở mép tiếp giáp với hàng trên `wet-cliff-course-atlas-80.png`, theo thứ tự các cột 0–3 của atlas đó. Bản gốc vẫn được giữ. |
| `station-arch-1600x640.png` | Một công trình vòm ga tách alpha, 1600 × 640 px nguồn, kích thước 800 × 320 world px khi scale 0,5. Lối dưới vòm để trống. |
| `soil-to-dry-atlas-80.png`, `soil-to-wet-atlas-80.png`, `soil-to-station-atlas-80.png`, `dry-to-wet-atlas-80.png` và các ảnh đảo chiều | Dải chuyển vật liệu 4 cột × 2 hàng. Ghép theo thứ tự cột. |
| `fill-repeat-preview.png`, `station-course-preview.png` | Ảnh ghép tĩnh để xem họa tiết và cạnh. |
| `source-*.png` | Ảnh gốc do `image_gen` tạo, dùng tham khảo và làm lại khi cần. |

Thư mục `padded/` có các atlas được đệm 2 px bằng cách kéo dài mép từng ô. Trong Godot đặt texture region **80 × 80 px**, margins **(2, 2)**, separation **(4, 4)** và scale **0,5**; tọa độ cột/hàng giữ như atlas tương ứng. Các phiên bản `deep-side-variants` và `wet-inner-corners-blended` cũng có ảnh padded và mô tả riêng trong `atlas-map.json`.

## Giới hạn hiện tại

- Nhịp lặp các ô đá khô, đá ướt/rêu và đá xây còn dễ thấy trong preview, đặc biệt ở vách basalt. Không xem preview là xác nhận đã đạt chất lượng khi camera cuộn.
- Biến thể vách sâu giảm tần suất lặp của cạnh, nhưng fill ở giữa vẫn có nhịp lặp rõ; cần xem cùng bối cảnh khi dựng. Mép góc lõm ướt đã được hòa với dải mặt đi chỉ áp dụng cho cặp atlas được nêu ở trên.
- Ba bộ mép ngoài có chiều cao cố định; hàng đáy có khoảng trong suốt và không phải phần lấp đầy để lặp dọc. Các ô vách sâu và góc lõm dùng được làm bản dựng, nhưng mép ghép với phần bên cạnh chưa được xử lý đầy đủ. Không giả định các ô hàng dưới nối tự do giữa mọi cột hoặc lặp dọc hoàn hảo.
- Các dải chuyển vật liệu được hòa chéo từ art mẫu đất, đá và ga đã tạo; vùng giao mờ hơn bản vẽ tay. Các chiều ngược được lật ngang, cần xem lại hướng sáng khi đặt trong game.
- Mặt lát quảng trường và hai đầu được cắt từ hai ảnh nguồn, hòa màu tại điểm nối. Vân gạch còn lặp và các đường nối cần xem ở camera Godot.
- Chưa tạo TileSet/collision hoặc chạy trong Godot. Cần căn lại mặt đi và kiểm tra cùng nhân vật trước khi dùng cho cả 9 zone.
- Vòm ga là một Sprite2D riêng. Tự đặt collision sàn và hai trụ phù hợp, giữ khoảng dưới vòm cho đường đi; chưa có collision trong PNG.
- Các ảnh basalt có hình dạng cột đá nhô, cần người dùng xem độ phù hợp với địa hình vùng thác và hang.

## Nguồn ảnh

- Đá khô và đá ướt/rêu lấy ảnh `06.0-thac-datanla.png` và `06.3-vach-da-kho.png` làm tham chiếu.
- Đá xây và mép sân ga lấy `01.3-ga-da-lat.png` và `08.3-loi-den-lam-vien.png` làm tham chiếu.
- Nguồn tạo bằng công cụ `image_gen` của phiên làm việc (`host_image`), chưa có giá thành API được ghi nhận. Các ô fill được cắt và hòa mép từ ảnh nguồn, ảnh mép sân ga được tách magenta thành alpha và cắt theo lưới 80 px.
- `source-soil-to-dry-magenta.png` là phương án chuyển chất liệu do `image_gen` tạo để tham khảo. Dải chuyển được đóng gói lấy từ atlas đất mẫu và atlas đá khô nhằm gần với tỷ lệ chi tiết đã chọn.
