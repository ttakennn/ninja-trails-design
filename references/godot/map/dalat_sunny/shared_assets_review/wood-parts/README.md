# Các mảnh gỗ rời — mẫu mục 4

Ba sprite alpha gồm cột, thanh chống chéo và một đoạn hàng rào, tạo bằng `image_gen` (host_image) theo cầu gỗ và ảnh Sunny đã chọn. Ảnh nguồn được giữ trong `source-*.png`. Canvas lần lượt 160 × 400, 320 × 320 và 480 × 160 px nguồn, scale 0,5; hình thực nhỏ hơn canvas, mốc neo gần đúng ghi trong `atlas-map.json`. `wood-parts-preview.jpg` là ảnh đặt cạnh nhau.

Dùng cùng sàn `shared-kit-v1/water_platform/wood_deck_capped_atlas_80.png` và cầu `shared-kit-v1/structures/wood-bridge-480x160.png`. Các mảnh mới là bản thử chưa được xem trong Godot: chưa căn chính xác mối lắp, hướng sáng và màu với sàn/cầu; hàng rào là một đoạn hoàn chỉnh, không phải atlas nối vô hạn. Chưa có collision; giàn gỗ tổ hợp còn cần dựng và duyệt.

Prompt chung: một vật gỗ rời nhìn ngang, cùng chất liệu cầu gỗ Sunny, watercolor storybook, ánh sáng từ trên trái, nền alpha; ba lượt lần lượt là cột đứng, thanh chống chéo và hàng rào hai thanh. Model và chi phí không được host trả về.
