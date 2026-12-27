# Ga Đà Lạt · Zone 01 (`z01`) · Godot 4

**Mở [station_test.tscn](station_test.tscn)** để thử riêng. Phím 1 chọn Hoshi, 2 chọn Miso, R chơi lại. Trong game Debug dùng F6 → Zone 01 → độ khó. [Tổng quan 9 zone](../../HANDOFF.md).

## Luồng dựng cảnh

- `core/main.gd` → [route_stage.gd](../../sunny_route/route_stage.gd) kế thừa `stage.gd` → `route_layout.tscn`. `_mount()` dựng lại camera, đối tượng, quái và cửa. `run` giữ trạng thái lượt chơi, `progress.gd` lưu hồ sơ.
- [route_layout.gd](../../sunny_route/route_layout.gd) đọc `route_data.tres` rồi áp [station_hill_route.gd](../pine_connector05/station_hill_route.gd) cho `z01`. Sửa tuyến, thùng, rương và quái tại đây. Giữ ID. `compile_route.py` có thể ghi đè dữ liệu gốc.
- `mount()` ghép [station_front.tscn](station_front.tscn), [rail_yard.tscn](../rail_yard03/rail_yard.tscn) với nền cuộn `RailYard/Panorama` và [station_hill.tscn](../pine_connector05/station_hill.tscn). Khi chơi, `RailScaffold` và `PineConnector` cũ bị ẩn.

## Địa hình và va chạm

5.200 × 900 px, Y tăng xuống, `feet` tính tại chân. `solid` khép tới `bottom`, `one_way` của tuyến dày 12 px. `draw_terrain=false` vẫn có thể tạo collider.

| Đoạn | Mốc cần giữ |
|---|---|
| Sân ga | Spawn (200,480). `StationGround` tới X=2160, tránh dựng sàn trùng. Mái chờ một chiều Y=179. Xe đẩy đặc X=1979–2121, mặt Y=431. |
| Hai toa | Nóc đặc Y=291 đến đáy Y=480. Hai sàn một chiều Y=480 cách nhau 200 px. Đường dưới Y=640. |
| Đồi thông | `LOWER_LANE` nối `EXIT_SLOPE` tại (4120,494). Cành Y=280 và bệ cỏ Y=425 một chiều. Rương chung (4084,280). Giữ mép cỏ V3 khớp rễ và bậc đá. |
| Ra ga | `main_1` (5200,640) → `z02` (48,640). Zone 01 chưa có checkpoint. |

## Gameplay

| Mức | Thùng / Slime Dâu | Xu mỗi thùng / rương | Rơi bình | Rơi phi tiêu |
|---|---|---|---|---|
| Dễ | 6 / 3 | 2–3 / 8–11 | 30% | 15% |
| TB | 7 / 4 | 3–5 / 15–20 | 20% | 18% |
| Khó | 8 / 6 | 6–10 / 22–30 | 15% | 25% |

Mỗi thùng gỗ thường chỉ xét rơi phi tiêu một lần khi vỡ, độc lập với bình máu. Chạm để nhận 1 phi tiêu, kể cả khi đã có 5. `run["station_darts"]` lưu các phi tiêu chưa nhặt theo ID thùng trong lượt chơi. `station_dart.gd` dùng `shuriken-fx.png` (8 cột × 14 hàng). Khung 0–47 và 64–111 chạy đồng bộ phía sau và trước phi tiêu. Khi nhặt, khung 48–63 thay cả hai lớp để hai vòng sáng tan thành tia bốn cánh.

`station_box.gd` dùng khối đặc 56 × 55, đứng được, chặn dash, vỡ sau 1 đòn. Thùng Common xếp một hàng ngang ở mỗi vị trí. Theo thứ tự Dễ / TB / Khó, mái chờ có 3 / 3 / 4 thùng, vòm trái có 2 / 3 / 3 thùng và mái toa hàng luôn có 1 thùng. `station_potion.gd` hồi 30% HP tối đa, giữ bình khi đầy. `station_chest.gd` dùng mẫu `universal`. Slime dùng `route_enemy.gd` → `enemy.gd`.

## Kit

Zone 01 chưa có `kit/` riêng. Sáu scene trong [garden04/kit/](../garden04/kit/) thuộc Zone 04 gồm `grass_lip.tscn`, `hydrangea_bed.tscn`, `flower_pine.tscn`, `hydrangea_terrace.tscn`, `cliff_pillar.tscn` và `cliff_edge.tscn`.

## Tiếp theo · Chưa playtest các thay đổi mới

1. Thử cả hai ninja ở ba mức. Kiểm tra thùng xếp một hàng, bình rơi, nhảy qua hai toa, đường dưới, cành thông và cửa sang 02.
2. Kiểm tra nhịp Slime, FX trúng đòn, miễn sát thương khi dash và ultimate.
3. Hoshi đang bật Tinh Linh Sương trong Debug. Sau khi chốt điều kiện mở khóa NPC, nối hồ sơ với `set_mist_spirit_enabled()`.
