extends "res://map/dalat_sunny/shared_assets_review/shared_assets_review.gd"

const REVIEW_HILL_V3 := preload("res://map/dalat_sunny/shared_assets_review/map_assets_v2/hill-loop-v3.png")
const SCAFFOLD_V2 := preload("res://map/dalat_sunny/shared_assets_review/wood-parts/scaffold_visual_v2.tscn")
const WARNING_GLASS := preload("res://map/dalat_sunny/shared_assets_review/map_assets_v2/glass_warning-clean.png")
const WARNING_LOG := preload("res://map/dalat_sunny/shared_assets_review/map_assets_v2/log_warning-clean.png")
const GRASS_CLEAN := preload("res://map/dalat_sunny/shared_assets_review/map_assets_v2/grass-clean.png")
const VINE_CLEAN := preload("res://map/dalat_sunny/shared_assets_review/map_assets_v2/vine-clean.png")


func _build_background() -> void:
	super._build_background()
	var depths := [0, 1, 3, 4]
	for index in range(_background_layers.size()):
		for sprite in _background_layers[index]["sprites"]:
			sprite.z_index = depths[index]
	var background: Node = _background_layers[0]["sprites"][0].get_parent()
	var sprites: Array = []
	for index in range(3):
		var sprite := Sprite2D.new()
		sprite.texture = REVIEW_HILL_V3
		sprite.centered = false
		sprite.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
		sprite.z_index = 2
		background.add_child(sprite)
		sprites.append(sprite)
	_background_layers.append({"sprites": sprites, "factor": 0.20, "offset_y": -80.0})


func _build_terrain() -> void:
	_art = Node2D.new()
	_art.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	add_child(_art)
	_terrain_body = StaticBody2D.new()
	_terrain_body.collision_layer = 1
	_terrain_body.collision_mask = 0
	add_child(_terrain_body)
	_ground_strip(0, 135, GROUND_TOP)
	_solid(Rect2(0, GROUND_TOP, 5400, BOTTOM - GROUND_TOP))
	var scaffold := SCAFFOLD_V2.instantiate() as Node2D
	scaffold.position = Vector2(320, GROUND_TOP)
	_art.add_child(scaffold)
	_world_label("Giàn gỗ v2 • không có collision", Vector2(320, GROUND_TOP - 260))
	var names := ["roots", "honey", "brick", "waterrock", "cellar", "barrel_states", "sack_states", "crate_states", "basket_states", "cloth_states", "glass", "rotted_deck"]
	var labels := ["Rễ thông", "Kho mật", "Gạch rêu", "Đá sau thác", "Cửa hầm", "Thùng tròn", "Bao lá", "Thùng dâu", "Giỏ dâu", "Hộp phủ khăn", "Giàn kính", "Sàn mục"]
	for index in range(names.size()):
		var resource := load("res://map/dalat_sunny/shared_assets_review/map_assets_v2/state_visuals/" + names[index] + ".tscn") as PackedScene
		var visual := resource.instantiate() as Node2D
		visual.scale = Vector2.ONE * (0.30 if index < 5 else (0.12 if index < 10 else 0.22))
		visual.position = Vector2(1050 + index * 340, GROUND_TOP)
		_art.add_child(visual)
		_world_label(labels[index] + " • tỷ lệ tham khảo", Vector2(visual.position.x - 100, GROUND_TOP - 260))
	for item in [[WARNING_GLASS, Vector2(340, GROUND_TOP - 350), 0.10], [WARNING_LOG, Vector2(650, GROUND_TOP - 320), 0.08], [GRASS_CLEAN, Vector2(5050, GROUND_TOP - 110), 0.09], [VINE_CLEAN, Vector2(5250, GROUND_TOP - 245), 0.14]]:
		var sprite := Sprite2D.new()
		sprite.texture = item[0]
		sprite.centered = false
		sprite.position = item[1]
		sprite.scale = Vector2.ONE * item[2]
		_art.add_child(sprite)


func _build_controls() -> void:
	var overlay := CanvasLayer.new()
	add_child(overlay)
	var panel := VBoxContainer.new()
	panel.position = Vector2(16, 12)
	overlay.add_child(panel)
	var label := Label.new()
	label.text = "A/D: di chuyển • W/Space: nhảy • R: về đầu • hình và tỷ lệ xem thử"
	label.add_theme_color_override("font_color", Color(0.08, 0.12, 0.15))
	panel.add_child(label)
	var buttons := HBoxContainer.new()
	panel.add_child(buttons)
	var hoshi := Button.new()
	hoshi.text = "Hoshi"
	hoshi.pressed.connect(func(): _choose_character(0))
	buttons.add_child(hoshi)
	var miso := Button.new()
	miso.text = "Miso"
	miso.pressed.connect(func(): _choose_character(1))
	buttons.add_child(miso)
