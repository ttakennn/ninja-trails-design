# Đá khô và đá ướt — biến thể vách lớn v4

Tạo từ ảnh nguồn và bộ mép đã có (`art_source: existing`) bằng cắt, hòa mép và ghép lại; giữ nguyên atlas cũ. Hai chất liệu cho hình khác nhau, chưa kèm logic bám hay trơn.

- `dry/wet-fill-macro-6x6-atlas-80.png` gồm **6 × 6 ô**. Đặt nguyên thứ tự thành mảng, không xáo các ô. Mảng lặp lại sau 480 px nguồn, thay vì fill lặp sau mỗi 80 px. Mép mảng được hòa từ ảnh nguồn để giảm đường nối. `*-repeat-2x2-preview.png` cho thấy bốn mảng.
- `dry/wet-cliff-stamp-6x8-atlas-80.png` là stamp **6 × 8 ô**, mặt đi khoảng y = 20 px nguồn. Đặt đủ 48 ô theo thứ tự hoặc dùng PNG như Sprite2D. Mặt dưới bị cắt thẳng; không dùng làm đầu vách lơ lửng. `*-cliff-context-preview.png` là đúng hình stamp để đưa vào gallery.
- Bản `*-padded.png` dùng region **80 × 80**, margin **(2, 2)**, separation **(4, 4)**. Scale ảnh **0,5**; stamp 480 × 640 px nguồn tương ứng 240 × 320 world px.

Giới hạn: vùng hòa ảnh có thể nhìn thấy và làm mềm chi tiết, mẫu vẫn có nhịp lặp theo mảng; kích thước chi tiết ở fill và mép khác nhau. Biến thể này dành để xem trong Godot, chưa chứng minh các mép/góc của các bộ khác ghép được với nó. Collision, quy tắc mặt bám và đá ướt tạo riêng trong Godot.

## Phương án giảm vệt cạnh

`dry/wet-cliff-stamp-6x8-v6-atlas-80.png` và bản padded giữ cùng kích thước, tỉ lệ và đường mặt đi như v4. V6 dùng dải cạnh lấy trực tiếp từ ảnh mép gốc và hòa nối theo chu kỳ 160 px nguồn, làm giảm các vệt ngang so với v4 nhưng phần đầu cột ở mép có nhịp lặp. Dải giữa và viền vẫn khác tỷ lệ chi tiết; cần xem trong Godot. Bản v5 thử kéo dãn cạnh, giữ lại để đối chiếu vì có chi tiết đá bị kéo dài. Các phiên bản đều là stamp xếp theo thứ tự, không phải autotile.

## Góc lõm có hàng dưới

`dry/wet-inner-corners-6x2-atlas-80.png` và bản padded là dải 6 × 2 ô, 480 × 160 px nguồn, gồm hai góc lõm cũ, dải course ở giữa và hàng dưới bổ sung từ chính course; hai mối hàng dưới được hòa rộng 14 px. Đặt nguyên thứ tự toàn bộ dải. Bản đá ướt dùng hai góc ướt đã hòa trước đây. Ảnh `*-inner-corners-6x2-preview.png` thể hiện đúng dải đã đóng gói. Các vân đá có thể vẫn lệch nhẹ; không ghép tùy ý với atlas khác hoặc xem là autotile. Mặt đi xấp xỉ y=20 px nguồn, hình 240 × 80 world tại scale 0,5. PNG không kèm collision.
