# Ninja Village

Scene chính: `res://map/village/stages/village.tscn`.
Mở bằng **New Game → chọn Hoshi/Miso → Bắt đầu hành trình**.

## Bố cục

- World 3072×1088, tile 64×64, camera bám nhân vật và giới hạn trong map.
- Khi đứng, mặt đất nằm khoảng 79% chiều cao màn hình theo viewport và zoom. Giới hạn dưới của camera giữ phần nước sâu ra ngoài khung hình.
- Vách đá dùng dải tranh nguyên bản chia thành các ô liên tiếp, giữ vân đá lớn, hoa và dây leo thay vì lặp một ô đá đối xứng.
- Xuất hiện bên trái NPC Người hướng dẫn, chân tại (2848, 779).
- Residence/Dojo và Co-op cao hơn đường chính 64 px. Hall of Fame cao hơn 96 px.
- Công trình và cỏ được giảm độ gắt. Người chơi có viền tím mảnh và bóng chân khi đứng trên đất. Đảo nổi có sương xanh và cuộn chậm hơn tiền cảnh.
- Dùng nguyên controller, kỹ năng và kích thước nhân vật hiện có.
- Ground, Terraces và HallTerrace có collision. Nhà, NPC, nước và trang trí không chặn nhân vật.
- Cống có vòm đá, thác và bọt nước riêng; nước hiện dùng ảnh tĩnh.
- Sáu NPC có idle/talk; chỉ idle được tự phát, chưa có tương tác mở giao diện.

## Chỉnh trong Godot

- `stages/village_layout.tscn`: các TileMapLayer của đường chính, tầng cao, công trình, cống, nước và đảo nổi.
- `tiles/terrain.tres`: terrain 64×64 cùng collision đất/đá; nước không có collision.
- `tiles/props.tres`: nhà và trang trí, mỗi source giữ tỷ lệ ảnh, neo chân hoặc neo đỉnh cho dây leo.
- `npc/npcs.tscn`: vị trí và tỷ lệ NPC. Các sheet đã được chia 5×5, 25 frame, idle 10 FPS và talk 12 FPS.
- `layout.json`: vị trí, tỷ lệ, nguồn asset và dữ liệu bố cục.
- `tools/prepare_village.ps1`: công cụ xuất lại asset/resource từ bộ ảnh gốc. Dùng `-LayoutOnly` để xuất bố cục, nền đất và đảo nổi từ các tài nguyên có sẵn.

Nền cỏ và đá dùng atlas màu nước `tiles/village-garden-64.png` (`host_image`). Trong `ninja-trails-assets/FINAL/v1/maps/village/tileset`, thư mục `village-watercolor-v1` giữ tranh nền gốc và `village-watercolor-v2` chứa atlas bo bậc, vòm đá, thác nước, hoa và prompt.

Chưa chạy Godot, build, test hoặc lệnh validation theo hướng dẫn của người dùng.
