# Mảnh nối thân và cành thông — bản nháp

Mảnh riêng để thử nối thân thông với cành có cỏ trong Godot. Đây là **stamp**, không phải các ô autotile độc lập; trạng thái còn chờ kiểm tra và chỉnh mối ghép.

- `pine-junction-left-560x640.png`: cành hướng trái, thân bên phải; canvas trong suốt 560 × 640 px nguồn, tương ứng 7 × 8 ô 80 px. Khi đặt scale 0,5: 280 × 320 world px.
- `pine-junction-right-560x640.png`: bản lật ngang của mảnh trái, cành hướng phải; ánh sáng cũng bị lật.
- `connector-source-magenta.png`: ảnh nguồn tạo bằng host `image_gen`; `package_junction.py` lưu cách cắt, tách nền và đổi tỷ lệ; `junction-map.json` ghi thông số, tọa độ xấp xỉ.
- `junction-context-preview.png`: ảnh ghép tĩnh cùng thân `structures/pine-trunk-240x640.png` và thân giữa của atlas `branch/`, dùng để nhìn tương quan, không thể hiện collision.

## Đặt thử

Dùng Sprite2D, bỏ chế độ centered hoặc quy đổi điểm gốc tương ứng, áp dụng scale đồng đều 0,5. Trong hệ tọa độ ảnh nguồn của bản hướng trái, trục thân ở khoảng x = 409 px, mặt cỏ gần y = 277 px. Bản lật có trục thân khoảng x = 151 px. Bề mặt cỏ là nét tự nhiên nên đây chỉ là mốc đặt thử, không phải tọa độ collision đã chốt. Canh trục thân với tâm thân thông; đầu cành bị cắt tại biên canvas để thử tiếp với thân giữa cành. Thân cũng bị cắt tại biên trên và dưới để tiếp đoạn thân khác. Tạo collision riêng theo hình và kiểm tra cùng nhân vật trong Godot.

**Giới hạn hiện tại:** bản ghép tĩnh cho thấy cành của connector dày hơn cành atlas và có chỗ chuyển đột ngột tại mép; họa tiết, đường biên và ánh sáng trên thân cũng không bảo đảm khớp pixel. Không lặp stamp này như tile. Cần chỉnh riêng mảnh chuyển hoặc tái tạo cùng nguồn nếu mối nối lộ ở camera game. Chưa kiểm tra trực tiếp alpha, mép nối, collision hay cảm giác chơi trong Godot.

## Nguồn ảnh

Tham chiếu tạo ảnh: `../structures/pine-trunk-240x640.png` và `../branch/branch-platform-preview.png`. Ảnh gốc: `C:/Users/anhthaitrong/.codex/generated_images/01a23fdd-e62f-7dc2-89fc-f28109f98634/exec-3ae86b3b-f436-4af6-bda1-929bc7098336.png`. Crop vùng (850, 0)–(1637, 900), tách nền magenta rồi thu về 560 × 640; tỷ lệ ngang/dọc chênh chưa tới 0,1% do làm tròn theo lưới.

Prompt nguồn: "Create a game-ready side-scrolling 2D environment asset connecting a pine trunk to its horizontal branch, matching references; vertical pine trunk on right extends through top and bottom; horizontal grass-topped branch extends to left edge and fuses with trunk; warm reddish bark; orthographic side view; solid magenta #FF00FF background; no scene, text, character or extra elements."
