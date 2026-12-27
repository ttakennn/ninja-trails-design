# Miso Ninja — Character Design Reference

Nguồn: bốn ảnh concept do người dùng cung cấp (26.11.2026). Chưa có animation/idle. Bản này không tạo thêm frame art hoặc xác nhận scale production.

## 1. Nguồn chuẩn và quy tắc bắt buộc

- **Nguồn tham chiếu duy nhất:** `characters/miso/reference/`. Mở thật sự `miso-ninja-right-30deg.png`, `miso-ninja-front.png`, `miso-magic wand.png`, đọc `MISO-NINJA-REFERENCE.md` và `MISO-NINJA-RGB.csv` trước mỗi task. Mỗi lần tạo mới hoặc chỉnh sửa bất kỳ animation nào, trước khi thực hiện phải mở và xem trực tiếp đủ `miso-ninja-180.png`, `miso-ninja-right-90deg.png` và `miso-ninja-front.png` để đối chiếu cấu trúc. Khi gọi công cụ tạo/chỉnh ảnh cho animation, bắt buộc truyền cả ba file ảnh này và `miso-magic wand.png` làm reference trong mỗi lần gọi, cùng ảnh 30° chuẩn. Các ảnh 180°, 90° và front không phải góc xuất. Không dùng ảnh từ ngoài reference, ảnh nhân vật khác, Internet hay output cũ làm chuẩn. Asset được giao sửa/review chỉ là đối tượng công việc. Nếu thiếu nguồn, báo thiếu; không tự tìm nguồn thay thế.
- **Góc xuất bắt buộc:** Miso quay phải 30° theo `miso-ninja-right-30deg.png` trong mọi pose/action/frame. Không tự xoay sang 0°/90°/180° hoặc lật trái. Chỉ thay chuẩn nếu người dùng trực tiếp cập nhật rule.
- **Kích thước bắt buộc:** mỗi ảnh/frame/cell 256 × 256 px, PNG RGBA nền trong suốt. Atlas không gutter: rộng = số cột × 256, cao = số hàng × 256. Cùng scale và hệ tọa độ/điểm neo trong sequence, không tự fit hoặc scale độc lập từng frame.
- **Trạng thái production:** chưa có bất kỳ animation nào, kể cả idle; không có scale, pivot, đường tiếp đất, FPS, frame count hoặc timing đã duyệt. Không dùng idle hoặc số đo production của nhân vật khác. Giữ tỉ lệ nội tại theo 4 ảnh concept, chọn một scale/điểm đặt nhất quán cho bản nháp đầu tiên, ghi rõ giả định và số đo. Không coi bản nháp là chuẩn. Chỉ khóa scale/pivot art sau khi người dùng duyệt idle đầu tiên; pivot engine và timing cần xác minh riêng.
- **Nhận dạng:** giữ mũ hồng tai thỏ dài, một hoa 5 cánh nhụy vàng đúng bên, visor tím mận mắt kem, khăn coral hai đuôi, võ phục hồng vạt cánh hoa, quần hồng tím, đai/băng tay/giày magenta, tay da sáng. Không tự thêm vũ khí hoặc thay ảnh gốc. Palette là 42 mẫu RGB đại diện, không phải indexed palette cố định.

### Bốn góc nhìn gốc

**0° | Chính diện — Chuẩn đo tỉ lệ và RGB**

![0° | Chính diện](miso-ninja-front.png)

**30° | Quay phải — Chuẩn xuất art bắt buộc**

![30° | Quay phải](miso-ninja-right-30deg.png)

**90° | Quay phải — Chỉ đối chiếu cấu trúc cạnh**

![90° | Quay phải](miso-ninja-right-90deg.png)

**180° | Mặt sau — Chỉ đối chiếu mặt sau**

![180° | Mặt sau](miso-ninja-180.png)

## 2. Kích thước và dấu vân tay ảnh

Cả bốn PNG RGBA 1199 × 1312 px; gốc tọa độ (0,0) phía trên trái, x sang phải, y xuống dưới. Bbox tính với alpha ≥ 128, cận phải/dưới không bao gồm. Bbox bao gồm khăn. Các ảnh có chênh lệch phối cảnh, không phải hình chiếu trực giao.

| File | Bbox (x0,y0,x1,y1) | Rộng × cao | SHA-256 |
|---|---|---|---|
| `miso-ninja-front.png` | `(144, 26, 894, 1282)` | 750 × 1256 px | `c62111ea5cf7f920c1852594cf3eedc10738033cbf6bc47802919322f56a5db8` |
| `miso-ninja-right-30deg.png` | `(155, 27, 826, 1281)` | 671 × 1254 px | `231c471b6598bcefc8a7c4766d746fbe6477c5fccfa274508adbda54752f119d` |
| `miso-ninja-right-90deg.png` | `(182, 20, 819, 1284)` | 637 × 1264 px | `17ce9aa87bd21bf80b2c3704dfb6478e0d02b477ef870917a079a507b0519a70` |
| `miso-ninja-180.png` | `(156, 27, 884, 1285)` | 728 × 1258 px | `6ae88e00cf321abdf4be14d51198f9412d9a29ca2a0924335c69cbc4e6f10ee5` |

![Turnaround](MISO-NINJA-TURNAROUND.png)

## 3. Tỉ lệ cơ thể — chuẩn chính diện

H = 1256 px; các ranh giới dưới đây là mốc y phân vùng xấp xỉ theo ảnh, không phải xương giải phẫu. Đuôi khăn không tính vào chiều cao từng vùng.

| Vùng | y đầu–cuối | Cao | % H |
|---|---:|---:|---:|
| Mũ + tai | 26–700 | 674 px | 53.7% |
| Khăn tại cổ | 700–780 | 80 px | 6.4% |
| Ngực + đai | 780–940 | 160 px | 12.7% |
| Vạt áo + quần | 940–1155 | 215 px | 17.1% |
| Giày + cổ giày | 1155–1282 | 127 px | 10.1% |

| Vị trí | y | x0–x1 | Rộng | % H |
|---|---:|---:|---:|---:|
| Hai tai (cả khe) | 150 | 314–892 | 578 px | 46.0% |
| Thân mũ | 500 | 277–894 | 617 px | 49.1% |
| Vai / tay áo | 820 | 375–812 | 437 px | 34.8% |
| Đai ở eo | 910 | 473–726 | 253 px | 20.1% |
| Hai tay (cả thân) | 975 | 340–849 | 509 px | 40.5% |
| Quần (cả khe) | 1110 | 388–781 | 393 px | 31.3% |
| Hai giày (cả khe) | 1250 | 372–795 | 423 px | 33.7% |

Các hàng ngang đo từ mask alpha ≥ 128. Hàng vai tại y=820 chỉ xét x≥350 để bỏ đuôi khăn; hàng đai y=910 chỉ xét 460≤x<735 để bỏ cẳng tay. Đường đo gồm khe giữa các phần. Đầu + tai ~53,7% H, chiều cao toàn thân ~1,86 đầu. Không dùng bbox khăn làm hitbox. Mốc phần đầu là đường phân vùng quan sát, không phải giá trị cứng cho pose động. Không suy ra pivot engine từ concept.

![Tỉ lệ](MISO-NINJA-PROPORTIONS.png)

## 4. Khóa nhận dạng

| Bộ phận | Giữ nguyên |
|---|---|
| Mũ và tai | Mũ tròn hồng phấn, bóng hồng tím, viền tím đen. Hai tai thỏ dài hình bầu dục, lòng tai hồng đậm; tai xa có thể khuất một phần. Không thêm sao hoặc đổi thành tai gấu. |
| Hoa | Một hoa hồng 5 cánh, nhụy vàng, ở gốc tai phải của Miso (bên trái ảnh chính diện và 30°/90°; bên phải ảnh mặt sau). Không đổi bên, không nhân đôi hoặc bỏ hoa. |
| Visor và mắt | Kính ngang vát góc màu tím mận, khung magenta/tím đen; phản quang hồng, mắt chữ nhật kem sáng. Hai mắt ở 0°/30°, một mắt ở 90°, không visor ở 180°. Không mũi, miệng hay khuôn mặt người. |
| Khăn | Khăn coral đỏ-hồng, sáng màu đào, hai đuôi bay về trái ảnh ở mẫu đứng. Giữ hai dải và chuyển động quán tính theo action. |
| Áo và vạt | Võ phục hồng đậm, cổ V vắt chéo, tay ngắn phồng, vạt áo nhiều lớp hình cánh hoa nhọn; quần hồng tím rộng, túm cổ chân. Không đơn giản thành vạt thẳng. |
| Đai và băng tay | Đai tím mận/magenta với nút thắt lệch về phải ảnh ở 0°/30° và hai đầu rủ phía trước. Băng tay nhiều khoang cùng nhóm tím; mặt sau chỉ thấy đai ngang. |
| Tay và giày | Bàn tay da sáng lộ ra, không găng. Giày magenta cổ ngắn, mũi tròn bóng hồng, đế phân lớp; không tự thêm dây quấn chéo. |
| Trang bị | Không có kiếm, bao kiếm hoặc vũ khí trong bốn ảnh gốc. Không tự thêm phụ kiện, logo, hiệu ứng hoặc biến thể trang phục. |

## 5. Bảng màu RGB

42 mẫu pixel từ `miso-ninja-front.png`, RGB gốc không pha nền. CSV lưu alpha và tọa độ; GPL chỉ chứa RGB. Màu đại diện, không ép toàn ảnh vào 42 mã; giữ cụm màu, bóng và chi tiết theo vùng, không dùng pixel pha nền.

Mũ hồng phấn `#FCDAED`; Bóng mũ `#D078B4`; Tai trong `#FB58A2`; Hoa `#FC66AC`; Nhụy `#FCD044`; Visor `#6A184D`; Mắt `#FDF7E5`; Khăn `#FC5D69`; Áo `#FB509E`; Quần `#F372AC`; Đai `#811558`; Giày `#9E1B63`; Da `#FDCFB3`; Viền `#2C0522`.

| Nhóm | ID | Vai trò | HEX | RGB | (x,y) | Alpha |
|---|---|---|---|---|---|---:|
| Mũ hồng / tai ngoài | H01 | Sáng phản quang | `#FDF4FB` | 253, 244, 251 | (630,320) | 253 |
| Mũ hồng / tai ngoài | H02 | Hồng phấn chính | `#FCDAED` | 252, 218, 237 | (575,360) | 254 |
| Mũ hồng / tai ngoài | H03 | Bóng hồng nhạt | `#F7B8DC` | 247, 184, 220 | (670,408) | 254 |
| Mũ hồng / tai ngoài | H04 | Bóng hồng sâu | `#D078B4` | 208, 120, 180 | (367,628) | 253 |
| Mũ hồng / tai ngoài | H05 | Viền mũ tím đen | `#2C0522` | 44, 5, 34 | (287,504) | 253 |
| Tai trong | E01 | Hồng sáng | `#FB58A2` | 251, 88, 162 | (447,143) | 253 |
| Tai trong | E02 | Hồng đậm | `#FA418E` | 250, 65, 142 | (455,191) | 253 |
| Tai trong | E03 | Hồng sâu tai trong | `#EE3381` | 238, 51, 129 | (393,169) | 253 |
| Hoa năm cánh | F01 | Cánh sáng | `#FC80BF` | 252, 128, 191 | (421,231) | 253 |
| Hoa năm cánh | F02 | Cánh hồng chính | `#FC66AC` | 252, 102, 172 | (485,294) | 253 |
| Hoa năm cánh | F03 | Bóng cánh | `#F13584` | 241, 53, 132 | (475,376) | 253 |
| Hoa năm cánh | F04 | Nhụy vàng sáng | `#FDF38E` | 253, 243, 142 | (413,295) | 253 |
| Hoa năm cánh | F05 | Nhụy vàng chính | `#FCD044` | 252, 208, 68 | (419,319) | 253 |
| Hoa năm cánh | F06 | Viền nhụy vàng sẫm | `#EC9218` | 236, 146, 24 | (405,333) | 253 |
| Visor / mắt | V01 | Kính mận chủ đạo | `#6A184D` | 106, 24, 77 | (641,548) | 253 |
| Visor / mắt | V02 | Khung hồng tím | `#A6246B` | 166, 36, 107 | (635,453) | 253 |
| Visor / mắt | V03 | Khung bóng sâu | `#2C001F` | 44, 0, 31 | (641,622) | 253 |
| Visor / mắt | V04 | Phản quang hồng | `#F85AA6` | 248, 90, 166 | (488,497) | 253 |
| Visor / mắt | V05 | Mắt kem sáng | `#FDF7E5` | 253, 247, 229 | (560,540) | 254 |
| Khăn coral | S01 | Coral sáng | `#FC9D92` | 252, 157, 146 | (290,670) | 253 |
| Khăn coral | S02 | Coral chính | `#FC5D69` | 252, 93, 105 | (335,730) | 253 |
| Khăn coral | S03 | Bóng đỏ coral | `#B92445` | 185, 36, 69 | (270,714) | 253 |
| Khăn coral | S04 | Bóng sâu khăn | `#B71E40` | 183, 30, 64 | (415,758) | 253 |
| Áo / vạt cánh hoa | T01 | Hồng sáng | `#FC59A6` | 252, 89, 166 | (420,833) | 253 |
| Áo / vạt cánh hoa | T02 | Hồng chủ đạo | `#FB509E` | 251, 80, 158 | (558,815) | 253 |
| Áo / vạt cánh hoa | T03 | Bóng hồng đậm | `#DE2672` | 222, 38, 114 | (536,850) | 253 |
| Áo / vạt cánh hoa | T04 | Hồng vạt sáng | `#FC57A6` | 252, 87, 166 | (535,1012) | 253 |
| Áo / vạt cánh hoa | T05 | Mép vạt hồng sáng | `#FC73B8` | 252, 115, 184 | (506,1060) | 253 |
| Quần | P01 | Hồng tím sáng | `#F477AF` | 244, 119, 175 | (488,1130) | 253 |
| Quần | P02 | Hồng tím chính | `#F372AC` | 243, 114, 172 | (722,1108) | 253 |
| Quần | P03 | Bóng quần | `#C94F8F` | 201, 79, 143 | (682,1143) | 253 |
| Đai / băng tay | B01 | Magenta sáng | `#B22B79` | 178, 43, 121 | (580,901) | 253 |
| Đai / băng tay | B02 | Magenta chính | `#811558` | 129, 21, 88 | (570,921) | 252 |
| Đai / băng tay | B03 | Viền đai tối | `#2D001F` | 45, 0, 31 | (550,936) | 253 |
| Đai / băng tay | B04 | Băng tay sáng | `#B02170` | 176, 33, 112 | (408,871) | 253 |
| Giày | G01 | Phản quang hồng | `#FC7CC3` | 252, 124, 195 | (434,1219) | 253 |
| Giày | G02 | Magenta chính | `#9E1B63` | 158, 27, 99 | (439,1242) | 253 |
| Giày | G03 | Bóng giày | `#88155B` | 136, 21, 91 | (391,1246) | 253 |
| Giày | G04 | Đế giày | `#87185A` | 135, 24, 90 | (449,1267) | 253 |
| Da tay | K01 | Da sáng | `#FDCFB3` | 253, 207, 179 | (387,950) | 253 |
| Da tay | K02 | Da bóng ấm | `#FAA780` | 250, 167, 128 | (401,1000) | 253 |
| Da tay | K03 | Nếp ngón | `#E16654` | 225, 102, 84 | (383,985) | 253 |

## 6. Quy trình tạo idle đầu tiên và khóa production

1. Đọc reference, lập pose đứng 30° dựa trên concept. Tất cả draft là cell 256 × 256 RGBA. Chọn scale thử và điểm đặt chân nhất quán; ghi chiều cao/rộng silhouette, tọa độ chân, phần dư biên và phương pháp đo. Không tự lấy số đo nhân vật khác.
2. Tạo một key pose để người dùng duyệt độ lớn và điểm đặt trong cell, sau đó tạo các frame idle với nhịp thở, khăn và tai nhẹ; số frame/timing theo yêu cầu hoặc đề xuất ghi rõ là nháp.
3. QA tất cả frame: màu, hình dạng tai/hoa, mắt, góc 30°, scale đầu/thân, chân tiếp đất, alpha, mép cắt, jitter và nối vòng lặp. Chuyển động có chủ ý được phép đổi bbox; không fit từng frame.
4. Chỉ khi người dùng duyệt, lưu bản idle chuẩn vào `reference/MISO-NINJA-IDLE.png` và tạo `reference/MISO-NINJA-IDLE-METRICS.csv` (bbox từng frame, ngưỡng alpha, grid, cell, đường tiếp đất, hash). Cập nhật toàn bộ AGENTS.md, agent MD, TOML, README và reference MD/PDF; lúc đó chuyển từ trạng thái chưa có idle sang có idle chuẩn. Không tự ghi đè hoặc tự thêm reference trước khi duyệt.
5. Sau khi idle được duyệt, mọi art phải đối chiếu idle Miso và 30° master; vẫn không tự suy ra pivot engine/FPS.

## 7. Quy tắc animation và QA

Luôn 30° phải, cell 256 × 256, RGBA trong suốt. Idle giữ nhịp nhẹ; run tay chân đối pha; jump/double jump phân biệt lực bật; combo attack có anticipation/recovery; wall-slide chạm tường hợp lý mà không đổi sang góc 90°; hurt, death, dash giữ nguyên nhận dạng, không tự thêm FX hoặc vũ khí. Kiểm tra 1×, phóng to pixel, continuity/loop nếu có; frame order trái sang phải, trên xuống dưới khi không có quy ước khác. Lưu riêng, không ghi đè ảnh chuẩn. Không gọi approved khi chưa có duyệt, không khẳng định đã vẽ nếu công cụ không hỗ trợ.

## 8. Các file đi kèm

PDF trực quan, Markdown kỹ thuật, CSV/GPL, bốn PNG gốc, hai bảng PNG. Chưa có idle PNG hoặc idle metrics: hai file này chỉ xuất hiện sau khi duyệt idle Miso. Giữ cùng thư mục để liên kết ảnh hoạt động.
