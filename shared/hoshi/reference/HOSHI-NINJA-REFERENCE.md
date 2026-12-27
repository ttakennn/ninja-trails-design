# Hoshi Ninja — Character Design Reference

Phiên bản tham chiếu: 2026-11-26. Nguồn: 4 ảnh thiết kế và 1 idle sheet do người dùng cung cấp. Không thay đổi ảnh gốc.

## 1. Nguồn chuẩn và thứ tự ưu tiên

- Chính diện (`hoshi-ninja-front.png`): chuẩn tỉ lệ và RGB.
- 30° (`hoshi-ninja-master-30deg.png`): chuẩn góc nhìn chéo phải, bắt buộc cho mọi output nhân vật.
- 90° (`hoshi-ninja-right-90deg.png`): tham chiếu cấu trúc cạnh (không phải hướng xuất art); tai xa vẫn hiện một phần, không ép thành hình chiếu kỹ thuật.
- 180° (`hoshi-ninja-180.png`): tham chiếu cấu trúc mặt sau (không phải hướng xuất art); không có kính, không có nút đai trước hay dây đai rủ phía trước.
- Bốn ảnh chuẩn không thể hiện kiếm/bao kiếm; quy tắc nhận dạng của bộ này thay thế các mô tả thiết kế và palette cũ khi có mâu thuẫn. Không tự thêm vào model mặc định; chỉ thêm khi người dùng yêu cầu rõ.
- Production: `HOSHI-NINJA-IDLE.png` là idle duy nhất. Chỉ dùng ảnh trong cùng thư mục reference. Mọi output Hoshi quay phải 30°, từng cell 256 × 256 px, cùng scale với idle.

### Turnaround (ảnh gốc)

**0° | Chính diện**

![0° | Chính diện](hoshi-ninja-front.png)

**30° | Quay phải**

![30° | Quay phải](hoshi-ninja-master-30deg.png)

**90° | Quay phải**

![90° | Quay phải](hoshi-ninja-right-90deg.png)

**180° | Mặt sau**

![180° | Mặt sau](hoshi-ninja-180.png)

## 2. Kích thước và giới hạn ảnh

Bốn ảnh concept: 1199 × 1312 px, RGBA. Gốc tọa độ (0,0) ở góc trái trên; x sang phải, y xuống dưới. Bounding box tính với alpha ≥ 128, cận phải và dưới không bao gồm. Đuôi khăn nằm trong bbox. Các ảnh có độ lệch vị trí/chiều cao nhỏ; không coi 4 ảnh là hình chiếu trực giao chính xác.

| File | Bbox (x0,y0,x1,y1) | Rộng × cao silhouette | SHA-256 |
|---|---|---|---|
| `hoshi-ninja-front.png` | `(100, 65, 930, 1293)` | 830 × 1228 px | `a5d5a5828bd2455fa81826d7b1225227cf79137519233d6e9ab78e1a086ca0df` |
| `hoshi-ninja-master-30deg.png` | `(125, 58, 851, 1281)` | 726 × 1223 px | `ab4a6c7f0092407a807d559b9fcab31c7c010a90edae145b47e16ee90b5567c3` |
| `hoshi-ninja-right-90deg.png` | `(146, 46, 808, 1269)` | 662 × 1223 px | `5f1fbaf384d8c7cb8e7a41b69fbd795e51a6fd24e8ba4a453378bf6b8a0ed937` |
| `hoshi-ninja-180.png` | `(101, 60, 898, 1285)` | 797 × 1225 px | `92acc4c55a30d468f499ee830f3b1d0d53176d0d43beb2aee2324ad374dad353` |

## 3. Tỉ lệ cơ thể — chuẩn 0°

H = 1228 px (y = 65 → 1293); lấy đỉnh tai cao nhất tới mặt dưới đế giày. Mốc phân vùng theo quan sát, không phải xương giải phẫu. Đuôi khăn không tính vào chiều cao từng vùng.

| Vùng | Mốc y (px) | Cao (px) | % H |
|---|---|---:|---:|
| Mũ + tai | 65–618 | 553 | 45.0% |
| Khăn tại cổ | 618–700 | 82 | 6.7% |
| Ngực + đai | 700–895 | 195 | 15.9% |
| Hông + quần | 895–1135 | 240 | 19.5% |
| Giày + dây quấn | 1135–1293 | 158 | 12.9% |

| Đường đo ngang | y | x trái → phải | Rộng | % H |
|---|---:|---|---:|---:|
| Mũ gồm hai tai | 180 | 320–930 | 610 px | 49.7% |
| Thân mũ (không tai) | 420 | 320–907 | 587 px | 47.8% |
| Vai / tay áo | 750 | 360–858 | 498 px | 40.6% |
| Đai tại eo | 850 | 476–746 | 270 px | 22.0% |
| Hai tay - ngoài cùng | 960 | 342–879 | 537 px | 43.7% |
| Quần - ngoài cùng | 1070 | 409–812 | 403 px | 32.8% |
| Hai giày - ngoài cùng | 1275 | 420–795 | 375 px | 30.5% |

- Đầu gồm tai chiếm ~45% chiều cao toàn thân; tổng cao tương đương ~2,22 lần chiều cao đầu. Bề ngang mũ gồm tai ~50% H; mũ rộng hơn vai. Tỉ lệ chuẩn chibi, thân ngắn và chân ngắn.
- Bbox rộng toàn hình 830 px (67,6% H) gồm đuôi khăn. Không dùng bbox gồm khăn để đo rộng thân hoặc hitbox.
- Trục thân/gốc tham chiếu concept: x ≈ 608; điểm giữa hai giày ở mặt đất ≈ (608,1293). Đây là điểm neo đề xuất của ảnh 0°, không phải pivot cuối cùng của sprite sheet 256 x 256.
- Các chiều ngang là bề rộng ở hàng y chỉ định (kể cả đường viền); khoảng cách giữa hai tay/giày/quần tính cả khe giữa. Mốc y và trục cơ thể là xấp xỉ.

## 4. Nhận dạng bất biến

| Bộ phận | Thiết kế phải giữ |
|---|---|
| Mũ | Mũ trắng tròn lớn, viền xanh đen, bóng xanh băng; hai tai tròn, mỗi tai mang sao vàng 5 cánh viền cam nâu. |
| Kính | Khung ngang bát giác vát góc, viền gần đen, khung vàng cam và nâu đỏ; hai mắt chữ nhật vàng trắng phát sáng. Không mũi/miệng. 90° chỉ thấy một mắt; 180° không thấy kính. |
| Khăn | Vàng chủ đạo, nếp cam, hai đuôi răng cưa bay về trái ảnh ở 4 pose tham chiếu. Đuôi chuyển động theo quán tính, có thể đổi hướng theo động tác. |
| Áo | Võ phục cyan cổ V chéo, tay áo ngắn phồng, vạt áo xòe; mặt sau có nếp vải, không có cổ V trước. |
| Đai | Xanh tím, hai vòng đai và nút giữa phía trước với hai dải rủ; mặt sau chỉ thấy vòng đai ngang. |
| Tay | Bắp tay da sáng, băng xanh tím từng khoang, bàn tay lộ da, nắm tay mềm; không thêm găng. |
| Quần và giày | Quần cyan rộng, túm ở cổ chân; giày xanh tím có dây quấn chéo và đế dày. |
| Trang bị | Không có kiếm/bao kiếm nhìn thấy trong bốn ảnh chuẩn. Không tự thêm. |

## 5. Bảng RGB tham chiếu — 37 mẫu

Lấy trực tiếp pixel RGBA từ ảnh 0°. Chọn vùng màu theo quan sát, ưu tiên pixel nội vùng có alpha cao; chi tiết viền mảnh có thể có chuyển sắc. HEX biểu diễn 3 kênh RGB nguyên gốc, không pha với nền và không bao gồm alpha. CSV ghi thêm alpha và độ dao động RGB trong vùng 5×5 (tổng max–min của ba kênh). Ảnh có nhiều sắc độ; không coi bảng này là indexed palette bắt buộc.

| Nhóm | ID | Vai trò | HEX | RGB | (x,y) | A |
|---|---|---|---|---|---|---:|
| Mũ trắng / tai | H01 | Trắng chủ đạo | `#F7F6FB` | 247, 246, 251 | (590,278) | 253 |
| Mũ trắng / tai | H02 | Bóng xanh băng nhạt | `#D1DDF9` | 209, 221, 249 | (696,310) | 253 |
| Mũ trắng / tai | H03 | Bóng xanh trung | `#B0C8F9` | 176, 200, 249 | (354,459) | 253 |
| Mũ trắng / tai | H04 | Bóng xanh sâu | `#9FBEF8` | 159, 190, 248 | (388,555) | 253 |
| Mũ trắng / tai | H05 | Viền mũ xanh đen | `#0D1725` | 13, 23, 37 | (324,438) | 252 |
| Sao vàng trên tai | S01 | Vàng lõi sao | `#FDE902` | 253, 233, 2 | (438,164) | 253 |
| Sao vàng trên tai | S02 | Viền vàng cam | `#F79C02` | 247, 156, 2 | (402,224) | 253 |
| Sao vàng trên tai | S03 | Viền nâu đỏ | `#730E01` | 115, 14, 1 | (414,149) | 253 |
| Kính cam / mắt | V01 | Cam nền kính | `#FD7D00` | 253, 125, 0 | (639,449) | 253 |
| Kính cam / mắt | V02 | Cam bóng sâu | `#FC6001` | 252, 96, 1 | (474,468) | 253 |
| Kính cam / mắt | V03 | Vàng cam khung | `#FD9E03` | 253, 158, 3 | (628,369) | 253 |
| Kính cam / mắt | V04 | Nâu đỏ khung trong | `#9D2000` | 157, 32, 0 | (462,477) | 253 |
| Kính cam / mắt | V05 | Mắt vàng trắng | `#FCFAE1` | 252, 250, 225 | (554,455) | 253 |
| Kính cam / mắt | V06 | Quầng vàng quanh mắt | `#FCEE04` | 252, 238, 4 | (520,446) | 253 |
| Kính cam / mắt | V07 | Phản sáng kính | `#FDE5D2` | 253, 229, 210 | (499,392) | 253 |
| Kính cam / mắt | V08 | Viền kính gần đen | `#000008` | 0, 0, 8 | (427,414) | 253 |
| Khăn vàng / cam | F01 | Vàng sáng | `#FDEA02` | 253, 234, 2 | (227,541) | 253 |
| Khăn vàng / cam | F02 | Vàng chủ đạo | `#FDC002` | 253, 192, 2 | (220,571) | 253 |
| Khăn vàng / cam | F03 | Cam nếp vải | `#FD8201` | 253, 130, 1 | (406,660) | 253 |
| Khăn vàng / cam | F04 | Cam nâu bóng sâu | `#D34C01` | 211, 76, 1 | (400,635) | 253 |
| Võ phục cyan | C01 | Cyan áo chính | `#00C7FD` | 0, 199, 253 | (508,700) | 253 |
| Võ phục cyan | C02 | Cyan sáng quần | `#01C9FF` | 1, 201, 255 | (510,1055) | 253 |
| Võ phục cyan | C03 | Lam trung gian | `#0085D1` | 0, 133, 209 | (635,709) | 253 |
| Võ phục cyan | C04 | Lam bóng sâu | `#05508F` | 5, 80, 143 | (472,748) | 253 |
| Võ phục cyan | C05 | Lam viền nếp gấp | `#002552` | 0, 37, 82 | (566,738) | 253 |
| Đai / băng tay / dây | B01 | Xanh tím đai chính | `#3F4BC2` | 63, 75, 194 | (525,845) | 253 |
| Đai / băng tay / dây | B02 | Xanh tím sáng | `#4A58DA` | 74, 88, 218 | (551,842) | 253 |
| Đai / băng tay / dây | B03 | Bóng nút đai | `#30368C` | 48, 54, 140 | (639,882) | 253 |
| Đai / băng tay / dây | B04 | Dây đai rủ | `#414BC1` | 65, 75, 193 | (574,1011) | 253 |
| Đai / băng tay / dây | B05 | Băng tay xanh tím | `#404DC4` | 64, 77, 196 | (389,849) | 253 |
| Da tay | K01 | Da sáng chủ đạo | `#FCCEA8` | 252, 206, 168 | (390,941) | 253 |
| Da tay | K02 | Da bóng ấm | `#FAB68E` | 250, 182, 142 | (408,1002) | 253 |
| Da tay | K03 | Nét kẽ ngón | `#972F24` | 151, 47, 36 | (366,995) | 253 |
| Giày / dây quấn | G01 | Xanh tím giày | `#3C4FBD` | 60, 79, 189 | (507,1237) | 253 |
| Giày / dây quấn | G02 | Xanh tím dây chéo | `#4551C8` | 69, 81, 200 | (512,1184) | 253 |
| Giày / dây quấn | G03 | Bóng xanh tím sâu | `#242C7B` | 36, 44, 123 | (534,1248) | 253 |
| Giày / dây quấn | G04 | Viền đế gần đen | `#02010D` | 2, 1, 13 | (557,1258) | 252 |

## 6. Idle production và quy cách bắt buộc

![Idle chuẩn, 25 frame](HOSHI-NINJA-IDLE.png)

| Thuộc tính | Giá trị |
|---|---|
| File | `HOSHI-NINJA-IDLE.png` (giữ nguyên byte ảnh người dùng gửi) |
| Sheet / grid | 1280 × 1280 px / 5 × 5 / 25 frame |
| Cell / hướng | 256 × 256 px / quay phải 30° |
| Định dạng nguồn | PNG indexed (P) có transparency; nền alpha = 0 |
| Bbox frame 1 | (54, 41, 167, 224), rộng 113 × cao 183 px |
| Bbox 25 frame | Rộng 109–113 px (gồm khăn), cao 183–184 px (~71,5–71,9% cell) |
| Biên bbox | x0=54–56; x1=165–167; y0=40–41; y1=224 |
| SHA-256 | `b6c6a61ca8be62d7342d4109dcd2784472f4aa95f704668ea31f61f785b57ad8` |

Đo trên ảnh RGBA đã giải mã, alpha ≥ 128; tọa độ cục bộ theo cell, cận phải/dưới không bao gồm. `HOSHI-NINJA-IDLE-METRICS.csv` ghi từng bbox (hàng/cột/frame bắt đầu từ 1, đọc trái sang phải, trên xuống dưới). Đường tiếp đất y=224 là cận dưới bbox; pivot engine, FPS và timing chưa xác minh từ ảnh. Không dùng chiều rộng gồm khăn để đặt hitbox. Giữ scale khối đầu/thân tương ứng idle; chiều cao/rộng bbox được thay đổi tự nhiên theo pose, không ép bằng idle khi co duỗi, bay, ngã hoặc lướt.

### Quy tắc vẽ art / animation

- **Nguồn ảnh duy nhất:** `characters/hoshi/reference/`. Trước mỗi task, thực sự mở `HOSHI-NINJA-IDLE.png`, `hoshi-ninja-master-30deg.png`, `hoshi-sword-v2.png`, đọc `HOSHI-NINJA-REFERENCE.md`, `HOSHI-NINJA-RGB.csv` và `HOSHI-NINJA-IDLE-METRICS.csv` trong thư mục này. Mỗi lần tạo mới hoặc chỉnh sửa bất kỳ animation nào, trước khi thực hiện phải mở và xem trực tiếp đủ `hoshi-ninja-180.png`, `hoshi-ninja-right-90deg.png` và `hoshi-ninja-front.png` để đối chiếu cấu trúc. Khi gọi công cụ tạo/chỉnh ảnh cho animation, bắt buộc truyền cả ba file ảnh này và `hoshi-sword-v2.png` làm reference trong mỗi lần gọi, cùng idle và master 30° chuẩn. Các ảnh này không dùng làm góc xuất. Không tìm, dùng hoặc tự thêm ảnh tham chiếu từ nơi khác (kể cả output cũ, Internet, nhân vật khác). File được giao sửa/review có thể mở như đối tượng xử lý, không thay thế nguồn chuẩn. Nếu thiếu reference bắt buộc, báo thiếu và không tự chọn nguồn thay thế.
- **Góc xuất bắt buộc:** Hoshi quay phải 30° như `hoshi-ninja-master-30deg.png` và idle chuẩn; giữ camera/góc nhìn này ở tất cả frame/pose/action, kể cả chạy, nhảy, bám tường, dash, hurt và death. Không tự xoay sang 0°/90°/180° hoặc lật sang trái. Chỉ thay đổi quy tắc nếu người dùng trực tiếp cập nhật chuẩn thiết kế.
- **Kích thước bắt buộc:** từng ảnh/frame/cell chính xác 256 × 256 px, PNG RGBA nền trong suốt; atlas không gutter mặc định có W = số cột × 256, H = số hàng × 256. Tất cả frame dùng cùng hệ tọa độ, tỉ lệ và điểm neo nhất quán. Không tự crop, fit, scale từng frame hoặc kéo méo.
- **Scale production:** idle chuẩn duy nhất `HOSHI-NINJA-IDLE.png` (5 × 5, 25 frame, 1280 × 1280 px). Ở alpha ≥ 128, bbox đứng của 25 frame rộng 109–113 px (gồm khăn), cao 183–184 px (~71,5–71,9% cell), x0=54–56, x1=165–167, y0=40–41, y1=224 (cận phải/dưới không bao gồm). Dùng khối đầu/thân và tỉ lệ từ idle để khóa scale, không ép bbox các pose co duỗi, bay, dash hoặc ngã về kích thước idle. Giữ đường tiếp đất y=224 khi đứng trên mặt đất; chuyển động chủ ý được phép thay đổi vị trí. Không suy ra pivot engine chính xác, FPS hoặc timing từ PNG; báo chưa xác minh nếu không được cung cấp.
- **Nhận dạng:** giữ chibi, mũ trắng hai tai sao, visor cam, khăn vàng hai đuôi, võ phục cyan, đai/băng tay/giày xanh tím. Dùng 37 mẫu RGB như bảng màu đại diện, không ép toàn ảnh thành indexed palette. Không tự thêm vũ khí/phụ kiện hoặc ghi đè reference/output đã duyệt.

1. Đối chiếu nhận dạng, nhóm màu sáng/chính/bóng, kết cấu và tư thế với idle và master 30°. Mở ảnh nguồn thật trước mỗi task.
2. Idle bám đất; running giữ chu kỳ tay/chân; jump/double-jump co duỗi theo lực; wall-slide tương tác tường đúng nhưng giữ góc 30°; combo, dash, hurt, death giữ nhận dạng. Tách FX nếu phù hợp.
3. Kiểm tra từng frame, PNG RGBA, viền/alpha, kích thước, góc, scale, vị trí, jitter, clipping, thứ tự và loop. Không gọi approved khi người dùng chưa duyệt. Lưu riêng, không ghi đè năm ảnh nguồn.

## 7. Sử dụng bộ file

- PDF: xem/đối chiếu trực quan, có 4 góc, guide tỉ lệ, swatch và nguyên tắc.
- MD: nội dung kỹ thuật để lưu cùng repository và cung cấp context cho AI.
- CSV: RGB, HEX, vị trí pixel, alpha; GPL: palette RGB có thể import vào phần mềm hỗ trợ GIMP Palette.
- ZIP: PDF + MD + RGB CSV + GPL + idle metrics CSV + 4 PNG concept gốc + idle sheet + 2 PNG bảng đối chiếu. Giữ các file cùng thư mục để liên kết ảnh trong MD hoạt động.
