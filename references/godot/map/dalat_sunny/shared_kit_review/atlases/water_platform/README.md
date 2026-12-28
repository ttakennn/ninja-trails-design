# Mẫu suối và platform gỗ — Đà Lạt Sunny

Nguồn art được tạo bằng `image_gen` từ ảnh review Đà Lạt Sunny, sau đó tách magenta, cắt, hòa mép và đóng atlas. Prompt và ảnh nguồn được lưu trong thư mục này. Các mảnh cần được người dùng xem trong Godot trước khi coi là hoàn tất.

Mỗi ô **80 × 80 px nguồn**, tỷ lệ hiển thị **0,5**, tương ứng **40 × 40 world px**. Atlas có hậu tố `_padded` có **margin 2 px, separation 4 px**. Hai pixel đệm cạnh mỗi ô được lấy từ pixel mép của chính ô đó.

## Atlas

| File | Lưới | Nội dung và cách đặt |
|---|---|---|
| `stream_atlas_80.png` / `stream_atlas_80_padded.png` | 4 × 4 | Hàng 0 là bốn đoạn mặt nước, đường nước danh định `y=20` px nguồn. Hàng 1–3 là lớp nước theo độ sâu. Các đoạn trong từng hàng đã được hòa hai mép ngang; dùng thứ tự hàng từ trên xuống. |
| `stream_atlas_80_blended.png` / `stream_atlas_80_blended_padded.png` | 4 × 4 | Phương án hòa thêm rìa giữa các ô nước, dùng cùng sơ đồ với atlas suối gốc. Nhịp họa tiết còn nhìn thấy khi ghép dài. |
| `land_stream_transition_atlas_80.png` / `_padded.png` | 16 × 4 | Cột 0–7 là một khối 8 × 4 ô có đất bên trái chuyển sang nước bên phải. Cột 8–15 là bản lật ngang. Đặt nguyên khối theo đúng thứ tự ô. Mặt cỏ đầu cao ở `y=20` px nguồn; mặt nước thấp hơn khoảng 52 px nguồn, tức 26 world px. Phần thân dưới đã được ghép thêm từ atlas đất và nước. |
| `land_stream_transition_atlas_80_harmonized.png` / `_padded.png` | 16 × 4 | Phương án hòa thêm hai mép của khối chuyển tiếp vào đất mẫu và atlas suối đã hòa mép. Tọa độ và cao độ giống atlas chuyển tiếp phía trên. |
| `land_stream_transition_atlas_80_texturematched.png` / `_padded.png` | 16 × 4 | Phương án hòa thêm texture đất mẫu dần qua mặt bờ và ghép nước về màu atlas suối. Tọa độ, cao độ và thứ tự đặt giữ như atlas chuyển tiếp phía trên. |
| `wood_deck_capped_atlas_80.png` / `_padded.png` | 8 × 1 | Cột 0 là đầu trái, cột 1–6 là các đoạn giữa, cột 7 là đầu phải. Đường đứng danh định `y=20` px nguồn. Có thể đặt collision một chiều sau khi đo theo hình ở scene Godot; các mảnh chưa kèm collision. |
| `wood_platform_atlas_80.png` / `_padded.png` | 4 × 1 | Bốn đoạn thân gỗ cắt thẳng, mặt trên khoảng `y=20` px nguồn; hợp khi đầu gỗ khuất trong giá đỡ. |
| `stepping-stones-atlas-160x80.png` / `stepping-stones-atlas-160x80-padded.png` | 3 × 1 stamp | Ba hòn đá đặt chân. Mỗi stamp **160 × 80 px nguồn**, tương đương **80 × 40 world px** ở scale 0,5, tức rộng hai ô gameplay. Bản padded có margin 2 px, separation 4 px theo vùng stamp 160 × 80 px. |

`atlas-map.json` ghi sơ đồ nhóm, tọa độ và kích thước nguồn. Với đá đặt chân, neo chân tham khảo `(80, 56)` px nguồn; mặt đứng đề xuất từ `x=35` đến `x=125`, tại `y≈17` px nguồn. Đây là mốc để bắt đầu căn collision một chiều theo hình, cần kiểm tra và điều chỉnh trực tiếp trong Godot.

## Ảnh để xem

- `stream_repeat_preview.png` và `wood_deck_preview.png` cho thấy các đoạn được ghép ngang.
- `wood_deck_alpha_review.png` là cùng sàn gỗ trên nền sáng và tối sau khi khử spill magenta. Viền hồng đậm đã giảm khi xem ảnh này, cần xem tiếp ở camera game.
- `land_stream_transition_preview.png` ghép đất, khối chuyển tiếp và nước, có phần lấp dưới bờ. Phần chuyển texture đất và nhịp lặp nước còn nhìn thấy, cần duyệt trực tiếp.
- `land_stream_transition_harmonized_preview.png` là ảnh ghép phương án đã hòa thêm với đất mẫu và mặt nước. Vùng đổi texture ở bờ và nhịp nước vẫn còn thấy.
- `land_stream_transition_texturematched_preview.png` cho thấy phương án hòa texture mới; sắc độ ở phần đất ngập và nhịp lặp vẫn cần xem ở camera Godot.
- `stream_repeat_blended_preview.png` minh họa phương án hòa thêm mép nước. `stepping-stones-stream-preview.png` ghép ba hòn đá cùng nước để xem tương quan hình ảnh, chưa thể hiện collision.
- `riverbank_atlas_80.png` và ảnh preview tương ứng là phương án bờ dốc trước đó. Mảnh hoàn chỉnh để tham khảo hiện tại là `land_stream_transition_atlas_80.png`.
- `source_water_magenta.png` và `draft-water-ocean-atlas-80.png` là phương án nước đầu có đỉnh sóng giống biển, giữ để tham khảo.

Các mảnh ghép, alpha, collision, góc dốc, tốc độ chuyển cảnh nước và tỷ lệ nhân vật chưa được kiểm tra trong Godot. Bản lật ngang đổi hướng sáng của chi tiết art. Nền nước tĩnh chưa có animation; nước, bờ và deck chưa tự có hành vi va chạm hoặc tương tác.
