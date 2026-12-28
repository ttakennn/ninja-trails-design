# Ninja Trails · Atlas phát triển

Mở [index.html](index.html) trực tiếp trong trình duyệt. Trang đọc các tệp JS và ảnh tại máy. Khi chia sẻ, giữ nguyên cả thư mục ban-do-game.

- [Zone 01 · Ga Đà Lạt](index.html#dalat/sunny/01-ga-da-lat)
- [Zone 02 · Đồi thông](index.html#dalat/sunny/02-doi-thong)
- [Zone 03 · Trại mật và lối tắt A](index.html#dalat/sunny/03-trai-mat)
- [Zone 04 · Vườn Cẩm Tú Cầu](index.html#dalat/sunny/04-vuon-cam-tu-cau) · [Hoa Cẩm Tú Cầu](index.html#bestiary/hydrangea)
- [Zone 05 · Nhà kính Pháp](index.html#dalat/sunny/05-nha-kinh-phap) · [Phòng bí mật](index.html#dalat/sunny/05-nha-kinh-phap/z05_room)
- [Zone 06 · Thác Datanla và lối tắt B](index.html#dalat/sunny/06-thac-datanla) · [Hang ngầm](index.html#dalat/sunny/06-thac-datanla/z06_cave)
- [Zone 07 · Rừng sâu](index.html#dalat/sunny/07-rung-sau)
- [Zone 08 · Vườn dâu](index.html#dalat/sunny/08-vuon-dau) · [Hầm bí mật · 3 Rương Vàng](index.html#dalat/sunny/08-vuon-dau/z08_room)
- [Zone 09 · Quảng trường Lâm Viên](index.html#dalat/sunny/09-quang-truong-lam-vien) · [Vua Dâu Đà Lạt](index.html#bestiary/boss)
- [Hang mật bí ẩn](index.html#dalat/sunny/03-trai-mat/hang-mat) · [Gấu Mật Rừng](index.html#bestiary/bear) · [Thiết kế chuyển động](maps/dalat/sunny/zones/03-trai-mat/bosses/gau-mat-rung/Gau_Mat_Rung_Animation_Design.pdf)
- [Quy tắc và hoạt ảnh chung](index.html#shared)
- [Quái và Rương chung theo độ khó · Zone 04–08](DE-XUAT-ZONE-04-08.md) · Đã áp dụng trong atlas. Mở Gameplay → Nhóm canh rương để thử từng nhóm trên bản đồ.
- [Quái/Boss](index.html#bestiary) · [Bé Dâu](index.html#bestiary/slime) · [Sóc Nâu](index.html#bestiary/squirrel) · [Ong Mật](index.html#bestiary/bee) · [Sóc Nâu Boss](index.html#bestiary/guardian)
- [Tham khảo](index.html#references) · [Ảnh, cảnh và mã nguồn lưu trữ từ Godot](references/README.md).
- [Tài nguyên dùng chung](index.html#resources) · Hồ sơ quái, Boss, atlas và FX đang dùng. Tìm theo tên tệp hoặc chọn nhóm để xem ảnh gốc.
- [Nhân vật · Hoshi](index.html#characters/hoshi/ultimate) · [Miso](index.html#characters/miso/ultimate)
- Nút cảm ứng V5 · [Hoshi](index.html#characters/hoshi/touch) · [Miso](index.html#characters/miso/touch)

## Cách tra cứu

- **Quái/Boss** · Chọn ảnh trong Tài nguyên để mở hồ sơ. Chọn động tác để phát, tua từng khung hoặc mở atlas gốc. Bảng số lượng đọc dữ liệu của từng khu theo độ khó. Mũi tên trong bảng rơi đồ chỉ tỉ lệ lần đầu hạ loài đó trong lượt chơi và các lần sau. Sóc Nâu Boss trao thưởng qua Rương Vàng. Ong Mật dùng mức rơi quái thường đã chọn cho bản duyệt Zone 03.
- **Nút cảm ứng V5** · Trong Nhân vật, chọn Điện thoại hoặc Tablet rồi đổi giữa Hoshi và Miso để so sánh nút Attack và POW. Chọn Đang hồi chiêu với Hoshi hoặc Nhấn Attack với Miso. Bấm ảnh hoặc GIF để mở kích thước gốc. Ảnh được dựng trong Godot ở Zone 03.
- **Bản đồ** · Chọn mức bằng phím 1, 2, 3. Kéo khung trên toàn cảnh, chọn mốc hoặc tìm bằng ID. Bấm khung chi tiết rồi dùng phím mũi tên. Bật Va chạm để xem sàn và các vị trí cần đối chiếu. Khi đổi độ khó, điểm bị ẩn theo điều kiện xuất hiện.
- **Nhân vật** · Đổi Hoshi hoặc Miso để giữ cùng động tác hoặc cùng mục tra cứu. Bấm Phát hoạt ảnh hoặc Bật chiêu cuối để phát lặp đến khi bấm Tạm dừng. Khi tua, trình xem giữ trạng thái đang phát hoặc đang dừng. Chuyển động tại chỗ dùng thời gian của từng khung. Vị trí trong màn chơi, dư ảnh theo quãng đường và va chạm phụ thuộc gameplay. Bật tường dùng lại tư thế nhảy.
- **[Ảnh chuẩn](index.html#characters/hoshi/references)** · Xem góc phải 30°, các hướng đối chiếu, tỉ lệ, vũ khí, bảng thiết kế PDF và bản sao hướng dẫn AGENTS. Idle chuẩn của Hoshi nằm trong reference. Idle Miso trong Godot được liệt kê riêng ở mục kỹ năng.
- **[Atlas Godot](index.html#characters/hoshi/atlas)** · Tìm theo tên tệp hoặc kỹ năng. Chọn ảnh để xem khung, tua, phát lặp và mở PNG gốc. Cận cảnh có hai lớp FX. Atlas nhảy dùng riêng các khung bật lên và tiếp đất. Các hiệu ứng va chạm có thể xem riêng.
- **[Bảng màu](index.html#characters/miso/palette)** · Chọn mẫu để chép HEX, tải CSV hoặc GPL. Màu lấy từ reference của từng nhân vật.
- **Chiêu cuối Hoshi** · Trong [Nhân vật → Hoshi](index.html#characters/hoshi/ultimate), chọn Bật chiêu cuối. Gold Cut-in V3 dùng nhịp 1 giây của bản review-1s, gồm 10 khung rút kiếm với độ tối nền tối đa 65%. Mũi kiếm lóe sáng ở 0,90 giây. Đúng 1 giây, Hoshi chém từ khung 8 của Ninja-hoshi_ultimate-sword-v2.png cùng FX Star Nova từ khung 27 đến 54 ở 30 fps. Tổng thời lượng khoảng 1,93 giây. Chọn mốc để tua, bấm Tạm dừng để giữ khung hình hoặc bật 0,5× để xem chậm. Đây là bản xem thử trong atlas.
- **Chiêu cuối Miso** · Chọn [Nhân vật → Miso](index.html#characters/miso/ultimate) rồi bấm Bật chiêu cuối. Sakura Cut-in V1 kéo dài 1 giây, độ tối của nền đạt 65%. Màn kết ấn thay 0,56 giây tụ lực. Bloom Sanctuary bắt đầu ngay từ khung 10 của Miso và khung 5 của FX. Hoa lan rộng ở 1,45 giây, toàn bộ hoạt ảnh kết thúc ở 2,84 giây.
- **Hurt** · Trong Dùng chung, bấm Đánh nhiều lần để thử phản ứng liên tiếp của quái thường. Đòn kết liễu phát Hurt rồi Death. Ốc Sên phát Hit rồi biến mất. Boss và mini-boss có cơ chế riêng.
- **Gameplay** · Xem ba mức cạnh nhau. Zone 02 tách tổng xu Đồi thông và Kho dưới rễ. Trong phần Sóc Nâu Boss, bấm Mô phỏng hạ Boss để mở khóa Rương Vàng và thử nhận thưởng. Bấm từng mốc trong phần thứ tự gặp để xem trên bản đồ. Chọn vật phẩm để xem hoạt ảnh. Các xác suất rơi tính theo lượt chơi, kể cả khi qua Zone khác.
- **Quái & Boss trong Gameplay** · Chọn độ khó để xem số lượng, thông số và ảnh vật phẩm rơi. Bấm Xem chi tiết trên thẻ để mở đúng hồ sơ. Thẻ Sóc Nâu Boss ghi phần thưởng qua Rương Vàng.
- **Tài nguyên** · Atlas quái và Boss nằm trong [Dùng chung → Tài nguyên](index.html#resources). Trong từng Zone, lọc theo nhóm hoặc tìm theo tên tệp và đường dẫn gốc. Nhóm TileMap có lối tắt đến lớp va chạm của từng khu.
- **Quy tắc & hoạt ảnh** · Bảy mẫu rương, thùng gỗ, bình máu và phi tiêu ở một nơi. Thùng gỗ chung vỡ sau 1 đòn ở mọi Zone. Bấm Thùng Common để thử hai tỉ lệ rơi độc lập theo độ khó. Bấm Phi tiêu để xem hiệu ứng nhặt.

## Tổ chức dữ liệu

```
ban-do-game/
  index.html
  catalog.js
  ui/                         Giao diện, bản đồ và trình xem hoạt ảnh
  shared/hoshi/               Gold Cut-in V3, kiếm V2 và Star Nova
  shared/miso/                Sakura Cut-in V1 và Bloom Sanctuary
  shared/characters.js        Kỹ năng, phím bấm, thông số và mốc hoạt ảnh
  shared/character-art.js     Ảnh chuẩn, bảng màu, đường dẫn atlas và nhịp từng khung
  shared/items/               Sprite dùng chung
  shared/touch-v5/            Ảnh điện thoại, tablet và GIF cụm nút của Hoshi và Miso
  references/ban-do-game/     Hình và GIF cũ của thư viện dùng chung
  maps/dalat/sunny/zones/
    01-ga-da-lat/
    02-doi-thong/
    03-trai-mat/
    04-vuon-cam-tu-cau/
    05-nha-kinh-phap/
    06-thac-datanla/
    07-rung-sau/
    08-vuon-dau/
    09-quang-truong-lam-vien/
```

Cập nhật kỹ năng trong `shared/characters.js`. Dữ liệu được lưu cục bộ và không tự đồng bộ. Trong `shared/character-art.js`, mỗi atlas ghi đường dẫn gốc tương đối với dự án Godot, số ô, thời điểm kết thúc từng khung `ends` (ms) và chỉ số ô `cells` (từ 0) khi cần. Các mốc tua `marks` trong kỹ năng đếm khung từ 1. Thư mục `shared/<nhân vật>/reference` chỉ lưu tài liệu chuẩn. Các bản sao AGENTS và hướng dẫn vẽ được lưu dưới dạng TXT.

Mỗi Zone chứa ba tệp đăng ký cùng ID trong registry.

| Tệp | Nơi cập nhật |
| --- | --- |
| zone.js | Tên mốc, nhánh, mô tả, nhóm quái và boss, mẫu vật phẩm dùng chung |
| tilemap/layout.js | Kích thước, mặt sàn, vị trí, điều kiện độ khó, liên kết cửa, lớp nền và cảnh |
| assets.js | Đường dẫn ảnh trong Zone và đường dẫn tham chiếu của Godot |

Giữ ảnh theo nhóm enemies, bosses, items, drops, traps, gates, tileset, tilemap, background và scenery. Chỉ tạo nhóm có nội dung. Ảnh riêng của Zone nằm cạnh dữ liệu Zone. Bộ hoạt ảnh chuẩn đặt một lần trong shared/items. Không đưa ảnh thử nghiệm chưa dùng vào danh mục chính.

## Thêm map hoặc Zone

1. Thêm khóa map dạng `dia-diem/bien-the` vào worlds trong catalog.js hoặc thêm một mục trong zones của map có sẵn. Giữ tên thư mục và khóa trùng nhau. Tên hiển thị có thể dùng tiếng Việt.
2. Tạo `maps/<dia-diem>/<bien-the>/zones/<so-ten-zone>/`. Dùng ba tệp đăng ký của Zone gần nhất làm mẫu và đổi ID ở đầu mỗi tệp. Không đổi ID đối tượng của game. Đặt tuyến chính trước, các phòng phụ sau trong areas. Mỗi khu cần có thông tin và danh sách mốc tương ứng trong zone.js.
3. Ghi vị trí bằng px, X sang phải, Y hướng xuống. Dùng feet cho chân đối tượng và at cho cửa. Giữ levels khi có giới hạn độ khó. Chỉ thêm ảnh có sử dụng, ghi đường dẫn nguồn vào assets.js và chọn ảnh đại diện trong catalog.js.
4. Nếu có loại quái, boss, bẫy, kiểu dựng cảnh hay cơ chế thưởng mới, bổ sung phần hiển thị tương ứng trong ui/map.js và ui/atlas.js. Các kiểu đã hỗ trợ hiện theo hai Zone đầu. Thùng Common dùng chung quy tắc rơi bình và phi tiêu.

## Nguồn và phạm vi

Trong bản duyệt Zone 04–09, thùng Common dùng chung va chạm và phần thưởng với Zone 01–03. Thùng tiếp tế trước G1 ở quảng trường rơi 1–3 bình máu và 10–15 phi tiêu. Rương thường dùng Rương chung. Rương sau khi hạ Boss dùng Vàng · Hiếm, riêng Vua Dâu Đà Lạt dùng Rương Boss. Hoạt ảnh của cả chín Zone lấy từ `ui/chest-fx.js` và `shared/items/`.

**Nền Zone 04–09** · Chín ảnh PNG dùng tài nguyên có sẵn (`art_source: existing`). Mỗi pixel của sprite cảnh vật tương ứng với một pixel bản đồ. Bầu trời, vòm, cột và bệ được ghép từ ảnh hoặc vùng atlas ở kích thước gốc. Tranh nền đã vẽ liền được giữ ở kích thước gốc. Khung tổng quan thu nhỏ toàn cảnh theo chiều rộng trang. Nhân vật, quái, vật phẩm và bẫy giữ kích thước gameplay.

**Zone 05–09** · Địa hình lấy từ `route_layout.gd` sau khi áp dụng các thay đổi trong `read_route()`. Các tệp đăng ký của từng Zone dùng chung thông số Boss và bảng Gameplay trong `ui/sunny.js`. Dữ liệu lưu cục bộ, cần cập nhật khi thay đổi Godot.

- Chọn một cổng rồi bấm nút dưới khung chi tiết để xem điểm đến. Atlas cho phép xem trước phòng và lối tắt. Điều kiện mở trong game nằm ở phần mô tả. Lối tắt A nối Zone 03 với 05. Lối tắt B đi qua hang ngầm Zone 06 tới Zone 08.
- Mỗi lần mở Rương Vàng Golem ở Zone 05 đều nhận 1 Chìa Khóa Cẩm Tú. Để thử mở hầm, chọn mức Khó từ Zone 05, hạ Golem, mở rương rồi sang Zone 08 và đánh cửa hầm một lần. Đổi độ khó, tải lại trang hoặc thử lại trận Golem sẽ đặt lại chìa.
- Bật Va chạm để xem vùng nước nguy hiểm. Khung chi tiết hiển thị đá bay, bệ guồng nước và gỗ qua thác. Cầu, bẫy và cổng được minh họa tại một thời điểm. Zone 07 có 1 / 2 / 3 cụm gai ở Dễ / Trung bình / Khó.
- Chọn Boss để thử hạ và mở rương tại vị trí mẫu. Trong game, rương xuất hiện trên sàn dưới nơi Boss gục. Các hồ sơ dùng ảnh tĩnh khi game chỉ có một tư thế. Atlas không lưu tiến độ nhặt khóa hoặc phần thưởng.

**Zone 04 · Vườn Cẩm Tú Cầu** · Nền xuất từ Godot bằng `route_layout.gd` sau khi gọi `read_route()` và `mount()`. Vùng chơi rộng 7540 × 1030 px, nền bắt đầu ở Y = −610. Hố đầu có trụ, khoảng nhảy cuối không có trụ. Chọn cổng trên bản đồ rồi bấm nút dưới khung chi tiết để chuyển giữa Zone 03 và 04.

Dây gai dưới dốc hoa có ở mọi mức. Trung bình thêm gai ở đáy khoảng nhảy cuối, Khó thêm gai trước đường lát đá. Đi ngang để vào lối dưới hoặc nhảy lên dốc hoa. Zone 04 có 7 / 9 / 11 thùng Common ở mức Dễ / Trung bình / Khó. Mỗi thùng vỡ sau một đòn. Bật Va chạm để xem vùng nhận đòn và vị trí gai.

**Zone 03 · Bản đề xuất để duyệt** · Địa hình lấy từ Godot. Bố trí mới chỉ có trong atlas. Tại Trung bình và Khó, chọn Leo thông, Ong trên tán, Gỗ di động hoặc Lối tắt A để xem tuyến trên. Ong Mật ở cả hai tầng là quái thường. Hạ ong trên tán để mở lối tắt A.

Ở Dễ, Trung bình và Khó lần lượt có 5, 7, 9 thùng Common và 2, 3, 4 rương chung. Trong **Gameplay**, chọn rương để thử hạ nhóm canh và mở rương. Đánh Tường mật 3 lần hoặc chọn Hang mật bí ẩn từ thanh khu vực.

Gấu Mật Rừng canh Rương Vàng ở cả ba mức. Trong hang, xem Gấu lặp ba chiêu tại chỗ, bấm **Hạ Gấu Mật Rừng**, chờ Gấu gục và xích tan rồi bấm **Mở rương**. Chọn **Thử lại** để xem từ đầu. Đây là mô phỏng hoạt ảnh và mở rương. HP, sát thương và khoảng nghỉ là đề xuất, thưởng rương giữ theo Godot.

Ở bản duyệt mới, vệt mật vung ra trước hũ. Cú nện tạo ba lượt mật rơi cách nhau 0,6 / 0,45 / 0,3 giây theo độ khó. Vòng vàng đánh dấu vị trí Hoshi khi từng giọt bắt đầu rơi. Chọn **Rơi** và **Bắn** trong hồ sơ để xem lúc giọt xuất hiện và mật bắn trên đất. Gấu gọi hai Ong Mật thường lao đốt, từ Trung bình có thêm đợt bắn mật. PDF V1 và atlas Ong mẫu V1 giữ lại để tham khảo.

Trong hồ sơ Gấu, chọn Vung hũ mật, Nện hũ mật hoặc Gọi ong. Bấm một khung để dừng, sau đó chuyển giữa **Combo + FX**, **Nhân vật** và **Chỉ FX** để so cùng tư thế. Các ô trống đầu atlas FX giữ nguyên để đồng bộ với thân.

Bản chụp dữ liệu thủ công ngày 21/12/2026. Toàn bộ hình là tài nguyên sẵn có. Khi đổi gameplay trong Godot, cập nhật lại dữ liệu atlas tương ứng. Trang không đọc trực tiếp dự án khi mở và không ghi ngược vào game.

- Zone 01 giữ ảnh ghép của bản xem trước. Thùng Common tập trung dưới mái chờ, trong vòm trái và trên mái toa hàng. Địa hình theo station_front.tscn, station_front.gd và zone-1/scripts/station_hill_route.gd. RailYard/LowerPassage, RailScaffold và PineConnector cũ bị ẩn khi chơi. Tài liệu bàn giao 9 Zone nằm ở `map/dalat_sunny/shared/HANDOFF.md` trong dự án Godot.
- Zone 02 lấy dữ liệu từ sunny_route/route_data.tres, sunny_route/route_layout.gd và zone-2/scenes/pine_hill.tscn. Cành đã vẽ vào cây. Căn nhà mật thuộc Zone 03. Trong Gameplay, chọn rương để mô phỏng hạ từng quái canh trên bản đồ. Mức Dễ có thêm một Bé Dâu sau dốc. Rương dưới chân vách hiện từ đầu và mở khóa sau khi hạ Bé Dâu và Sóc Nâu. Chỉ Trung bình và Khó có cửa vào kho. Hạ Sóc canh cửa trước khi đánh cửa 3 lần. Bản đề xuất có hai cụm thùng ở hàng rào và chân vách. Rương chung nằm trên đồi, Rương Vàng do Sóc Nâu Boss canh giữ trong kho, luôn cho xu và 1–3 Thông thường, có cơ hội thêm Thông Vàng. Sóc thường chỉ rơi xu và có cơ hội rơi Thông thường. Bố cục thùng Common của Zone 01 và 02 đã đồng bộ với Godot.
- Trong Gameplay của Zone 02, chọn Dash phá gỗ hoặc Nhảy né để so sánh cùng một đợt gỗ. Ở Trung bình và Khó, thử Chiêu cuối Hoshi để xem Địa Chấn Đuôi Sóc tiếp tục ngay cả khi Boss đã về 0 HP.
- Độ khó và thưởng theo route_stage.gd, route_trap.gd, station_potion.gd, station_dart.gd, enemy.gd và loot.gd. Quái đầu tiên tính theo loài trong toàn bộ lượt chơi.
- Các scene, script và TileSet kèm theo là bản tham chiếu giữ đường dẫn res:// của dự án. Mở bằng Godot trong dự án gốc. Bản đồ trên web minh họa lớp ảnh và hình học, có thể khác Godot ở hiệu ứng, mép đất, màu và camera. Việc chọn phòng cho phép xem trước cả khi chưa phá cửa. Trang không mô phỏng vật lý hoặc xác nhận khả năng đi qua màn.
- Mã nguồn bản xem trước Zone 01 cũ được lưu tại maps/dalat/sunny/zones/01-ga-da-lat/notes/source-v1/.
