extends Node2D

const HOSHI := preload("res://characters/hoshi/player_hoshi_ninja.tscn")
const MISO := preload("res://characters/miso/player_miso_ninja.tscn")
const GROUND := preload("res://map/dalat_sunny/shared_kit_review/terrain/terrain-atlas-80.png")
const SLOPE := preload("res://map/dalat_sunny/shared_kit_review/terrain/slope-up-240.png")
const DRY_STONE := preload("res://map/dalat_sunny/shared_kit_review/stone/dry-cliff-course-atlas-80.png")
const WET_STONE := preload("res://map/dalat_sunny/shared_kit_review/stone/wet-cliff-course-atlas-80.png")
const STATION_STONE := preload("res://map/dalat_sunny/shared_kit_review/stone/station-course-atlas-80.png")
const BRANCH := preload("res://map/dalat_sunny/shared_kit_review/branch/branch-platform-atlas-80.png")
const WOOD := preload("res://map/dalat_sunny/shared_kit_review/water_platform/wood_deck_capped_atlas_80.png")
const WATER := preload("res://map/dalat_sunny/shared_kit_review/water_platform/stream_atlas_80_blended.png")
const SLOPE_TOE := preload("res://map/dalat_sunny/shared_kit_review/terrain/slope-toe-up-320x240.png")
const SLOPE_CREST := preload("res://map/dalat_sunny/shared_kit_review/terrain/slope-crest-up-400x240.png")
const DRY_CORNERS := preload("res://map/dalat_sunny/shared_kit_review/stone/dry-inner-corners-atlas-80.png")
const WET_CORNERS := preload("res://map/dalat_sunny/shared_kit_review/stone/wet-inner-corners-blended-atlas-80.png")
const STATION_CORNERS := preload("res://map/dalat_sunny/shared_kit_review/stone/station-inner-corners-atlas-80.png")
const STATION_ARCH := preload("res://map/dalat_sunny/shared_kit_review/stone/station-arch-1600x640.png")
const LAND_WATER := preload("res://map/dalat_sunny/shared_kit_review/water_platform/land_stream_transition_atlas_80_texturematched.png")
const STEPPING_STONES := preload("res://map/dalat_sunny/shared_kit_review/water_platform/stepping-stones-atlas-160x80.png")
const PINE_TRUNK := preload("res://map/dalat_sunny/shared_kit_review/structures/pine-trunk-240x640.png")
const WOOD_BRIDGE := preload("res://map/dalat_sunny/shared_kit_review/structures/wood-bridge-480x160.png")
const PLAZA_STONE := preload("res://map/dalat_sunny/shared_kit_review/stone/plaza-grey-course-atlas-80.png")
const SECTION3_GROUND := preload("res://map/dalat_sunny/shared_kit_review/section3_review/ground-gallery.png")
const SECTION3_GROUND_CORNERS := preload("res://map/dalat_sunny/shared_kit_review/section3_review/ground-corners-gallery.png")
const SECTION3_STONE := preload("res://map/dalat_sunny/shared_kit_review/section3_review/stone-gallery.png")
const SECTION3_WET_STONE := preload("res://map/dalat_sunny/shared_kit_review/section3_review/wet-stone-gallery.png")
const SECTION3_DRY_CORNERS := preload("res://map/dalat_sunny/shared_kit_review/section3_review/dry-corners-gallery.png")
const SECTION3_WET_CORNERS := preload("res://map/dalat_sunny/shared_kit_review/section3_review/wet-corners-gallery.png")
const SECTION3_TRANSITION := preload("res://map/dalat_sunny/shared_kit_review/section3_review/soil-station-v4-context.png")
const PINE_JUNCTION_V2 := preload("res://map/dalat_sunny/shared_kit_review/branch_water_review/pine-junction-v2-left.png")
const PINE_BRANCH_EXTENSION := preload("res://map/dalat_sunny/shared_kit_review/branch_water_review/branch-extension-320x80.png")
const PINE_TRUNK_REPEAT := preload("res://map/dalat_sunny/shared_kit_review/branch_water_review/pine-trunk-repeat.png")
const ROCK_WATER_CONTEXT := preload("res://map/dalat_sunny/shared_kit_review/branch_water_review/rock-water-context-preview.png")

const GROUND_TOP := 580.0
const STEP_TOP := 540.0
const UPPER_TOP := 500.0
const BOTTOM := 900.0
const SPAWN := Vector2(120, GROUND_TOP)

var _art: Node2D
var _terrain_body: StaticBody2D
var _player: CharacterBody2D
var _player_sprite: AnimatedSprite2D
var _sprite_base_y: float
var _character_index := 0
var _nearest_filter := false
var _filter_button: Button


func _ready() -> void:
	process_physics_priority = 1
	_build_background()
	_build_terrain()
	_build_controls()
	_spawn_player(SPAWN)


func _build_background() -> void:
	var background := CanvasLayer.new()
	background.layer = -10
	add_child(background)
	var color := ColorRect.new()
	color.color = Color(0.76, 0.86, 0.91)
	color.mouse_filter = Control.MOUSE_FILTER_IGNORE
	color.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	background.add_child(color)


func _build_terrain() -> void:
	_art = Node2D.new()
	_art.name = "TerrainArt"
	_art.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
	add_child(_art)
	_terrain_body = StaticBody2D.new()
	_terrain_body.name = "TerrainCollision"
	_terrain_body.collision_layer = 1
	_terrain_body.collision_mask = 0
	add_child(_terrain_body)

	_ground_strip(0, 15, GROUND_TOP)
	_ground_strip(600, 10, STEP_TOP, true)
	_ground_strip(1120, 14, UPPER_TOP)
	_ground_strip(1000, 3, 610, false, true)
	_ground_strip(2400, 265, UPPER_TOP)
	_solid(Rect2(0, GROUND_TOP, 600, BOTTOM - GROUND_TOP))
	_solid(Rect2(600, STEP_TOP, 400, BOTTOM - STEP_TOP))
	_solid(Rect2(1120, UPPER_TOP, 11880, BOTTOM - UPPER_TOP))

	var ramp := Sprite2D.new()
	ramp.texture = SLOPE
	ramp.centered = false
	ramp.scale = Vector2.ONE * 0.5
	ramp.position = Vector2(1000, 490)
	_art.add_child(ramp)
	var ramp_collision := CollisionPolygon2D.new()
	ramp_collision.position = ramp.position
	ramp_collision.polygon = PackedVector2Array([
		Vector2(0, 50), Vector2(120, 10),
		Vector2(120, BOTTOM - ramp.position.y), Vector2(0, BOTTOM - ramp.position.y)
	])
	_terrain_body.add_child(ramp_collision)

	_material_strip(DRY_STONE, 1680, UPPER_TOP)
	_material_strip(WET_STONE, 1920, UPPER_TOP)
	_material_strip(STATION_STONE, 2160, UPPER_TOP)
	_platform(BRANCH, Vector2(1380, 398), 200)
	_platform(WOOD, Vector2(2110, 398), 320)
	_picture(WATER, Vector2(2580, 240))
	_picture(WATER, Vector2(2740, 240))
	_world_label("Đá khô", Vector2(1710, 446))
	_world_label("Đá ướt / rêu", Vector2(1935, 446))
	_world_label("Đá xây ga", Vector2(2180, 446))
	_world_label("Nước suối • mẫu hình", Vector2(2590, 215))
	_picture(SLOPE_TOE, Vector2(3100, 280))
	_picture(SLOPE_CREST, Vector2(3380, 280))
	_world_label("Chân dốc • mẫu hình", Vector2(3100, 255))
	_world_label("Đỉnh dốc • mẫu hình", Vector2(3380, 255))
	_picture(DRY_CORNERS, Vector2(3650, 330))
	_picture(WET_CORNERS, Vector2(3780, 330))
	_picture(STATION_CORNERS, Vector2(3910, 330))
	_world_label("Góc khô", Vector2(3650, 305))
	_world_label("Góc ướt", Vector2(3780, 305))
	_world_label("Góc ga", Vector2(3910, 305))
	_picture(STATION_ARCH, Vector2(4100, 140))
	_world_label("Vòm ga • mẫu hình", Vector2(4100, 115))
	_picture(LAND_WATER, Vector2(5100, 280))
	_world_label("Chuyển đất – nước • mẫu hình", Vector2(5100, 255))
	_picture(STEPPING_STONES, Vector2(5900, 340))
	_world_label("Đá đặt chân • mẫu hình", Vector2(5900, 315))
	_picture(PINE_TRUNK, Vector2(6550, 180))
	_world_label("Thân thông • mẫu hình", Vector2(6550, 155))
	_picture(WOOD_BRIDGE, Vector2(6800, 400))
	_world_label("Cầu gỗ • mẫu hình", Vector2(6800, 375))
	_picture(PLAZA_STONE, Vector2(6160, 310))
	_world_label("Đá lát quảng trường • mẫu hình", Vector2(6160, 285))

	_picture(SECTION3_GROUND, Vector2(7440, 130))
	_world_label("Đất • mép, vách và fill", Vector2(7440, 100))
	_picture(SECTION3_GROUND_CORNERS, Vector2(7950, 220))
	_world_label("Góc lõm đất", Vector2(7950, 190))
	_picture(SECTION3_STONE, Vector2(8490, 130))
	_world_label("Đá khô • mép, vách và fill", Vector2(8490, 100))
	_picture(SECTION3_WET_STONE, Vector2(8810, 130))
	_world_label("Đá ướt • mép, vách và fill", Vector2(8810, 100))
	_picture(SECTION3_DRY_CORNERS, Vector2(9180, 220))
	_world_label("Góc lõm đá khô", Vector2(9180, 190))
	_picture(SECTION3_WET_CORNERS, Vector2(9480, 220))
	_world_label("Góc lõm đá ướt", Vector2(9480, 190))
	_material_strip(STATION_STONE, 10030, UPPER_TOP)
	_picture(SECTION3_TRANSITION, Vector2(9870, UPPER_TOP - 10))
	_world_label("Chuyển đất – đá ga v4 • đi thử", Vector2(9800, 420))

	_picture(PINE_TRUNK_REPEAT, Vector2(10744, -90))
	_picture(PINE_BRANCH_EXTENSION, Vector2(10440, 359))
	_picture(PINE_JUNCTION_V2, Vector2(10600, 230))
	_solid(Rect2(10443, 369, 362, 8), true)
	_world_label("Thân – cành v2 • đứng thử", Vector2(10440, 315))
	_picture(ROCK_WATER_CONTEXT, Vector2(11430, 270))
	_world_label("Bờ đá – nước • mẫu hình", Vector2(11430, 240))


func _ground_strip(left: float, columns: int, surface_y: float, left_cap := false, soil_only := false) -> void:
	var tile_set := TileSet.new()
	tile_set.tile_size = Vector2i(80, 80)
	var atlas := TileSetAtlasSource.new()
	atlas.texture = GROUND
	atlas.texture_region_size = Vector2i(80, 80)
	for x in range(8):
		atlas.create_tile(Vector2i(x, 0))
	atlas.create_tile(Vector2i(0, 1))
	tile_set.add_source(atlas, 0)
	var layer := TileMapLayer.new()
	layer.tile_set = tile_set
	layer.scale = Vector2.ONE * 0.5
	layer.position = Vector2(left, surface_y - 10)
	layer.collision_enabled = false
	_art.add_child(layer)
	var rows := ceili((BOTTOM - surface_y) / 40.0)
	for x in range(columns):
		for y in range(rows):
			var cell := Vector2i(x % 3, 0) if y == 0 and not soil_only else Vector2i(3 + x % 3, 0)
			if left_cap and x == 0 and y < 2:
				cell = Vector2i(6, 0) if y == 0 else Vector2i(0, 1)
			layer.set_cell(Vector2i(x, y), 0, cell)


func _material_strip(texture: Texture2D, left: float, surface_y: float) -> void:
	var tile_set := TileSet.new()
	tile_set.tile_size = Vector2i(80, 80)
	var atlas := TileSetAtlasSource.new()
	atlas.texture = texture
	atlas.texture_region_size = Vector2i(80, 80)
	for x in range(4):
		atlas.create_tile(Vector2i(x, 0))
		atlas.create_tile(Vector2i(x, 1))
	tile_set.add_source(atlas, 0)
	var layer := TileMapLayer.new()
	layer.tile_set = tile_set
	layer.scale = Vector2.ONE * 0.5
	layer.position = Vector2(left, surface_y - 10)
	layer.collision_enabled = false
	_art.add_child(layer)
	var rows := ceili((BOTTOM - surface_y) / 40.0)
	for x in range(6):
		for y in range(rows):
			layer.set_cell(Vector2i(x, y), 0, Vector2i(x % 4, 0 if y == 0 else 1))


func _picture(texture: Texture2D, at: Vector2) -> void:
	var sprite := Sprite2D.new()
	sprite.texture = texture
	sprite.centered = false
	sprite.scale = Vector2.ONE * 0.5
	sprite.position = at
	_art.add_child(sprite)


func _platform(texture: Texture2D, at: Vector2, width: float) -> void:
	_picture(texture, at)
	_solid(Rect2(at.x + 3, at.y + 10, width - 6, 8), true)


func _solid(rect: Rect2, one_way := false) -> void:
	var collision := CollisionShape2D.new()
	var shape := RectangleShape2D.new()
	shape.size = rect.size
	collision.shape = shape
	collision.position = rect.get_center()
	collision.one_way_collision = one_way
	if one_way:
		collision.one_way_collision_margin = 6.0
	_terrain_body.add_child(collision)


func _world_label(text: String, at: Vector2) -> void:
	var label := Label.new()
	label.text = text
	label.position = at
	label.add_theme_color_override("font_color", Color(0.08, 0.12, 0.15))
	add_child(label)


func _spawn_player(feet: Vector2) -> void:
	if is_instance_valid(_player):
		remove_child(_player)
		_player.queue_free()
	var selected: PackedScene = HOSHI if _character_index == 0 else MISO
	_player = selected.instantiate() as CharacterBody2D
	_player.floor_snap_length = 6.0
	add_child(_player)
	_player_sprite = _player.get_node("AnimatedSprite2D") as AnimatedSprite2D
	_sprite_base_y = _player_sprite.position.y
	var collision := _player.get_node("CollisionShape2D") as CollisionShape2D
	var shape := collision.shape as RectangleShape2D
	var feet_offset := collision.position + Vector2(0.0, shape.size.y * 0.5)
	_player.position = feet - feet_offset
	var camera := Camera2D.new()
	camera.position = feet_offset - Vector2(0, 150)
	camera.limit_left = 0
	camera.limit_right = 13000
	camera.limit_top = -240
	camera.limit_bottom = int(BOTTOM)
	camera.position_smoothing_enabled = true
	camera.position_smoothing_speed = 7.0
	_player.add_child(camera)
	camera.make_current()


func _physics_process(_delta: float) -> void:
	if not is_instance_valid(_player):
		return
	_player_sprite.position.y = _sprite_base_y
	if not _player.is_on_floor() or _player_sprite.animation not in [&"idle", &"running", &"land", &"landing"]:
		return
	var collision := _player.get_node("CollisionShape2D") as CollisionShape2D
	var shape := collision.shape as RectangleShape2D
	var feet_y := collision.global_position.y + shape.size.y * 0.5
	var start := Vector2(_player_sprite.global_position.x, feet_y - 1.0)
	var query := PhysicsRayQueryParameters2D.create(start, start + Vector2(0, 17), _terrain_body.collision_layer)
	query.exclude = [_player.get_rid()]
	var hit := get_world_2d().direct_space_state.intersect_ray(query)
	if not hit.is_empty() and hit.collider == _terrain_body:
		_player_sprite.position.y += clampf(hit.position.y - feet_y, 0.0, 16.0)


func _process(_delta: float) -> void:
	if is_instance_valid(_player) and _player.position.y > BOTTOM + 120:
		_spawn_player(SPAWN)


func _unhandled_key_input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo and event.keycode == KEY_R:
		_spawn_player(SPAWN)


func _build_controls() -> void:
	var overlay := CanvasLayer.new()
	add_child(overlay)
	var panel := VBoxContainer.new()
	panel.position = Vector2(16, 12)
	overlay.add_child(panel)
	var label := Label.new()
	label.text = "A/D hoặc ←/→: di chuyển   •   W/Space: nhảy   •   E: dash   •   R: về đầu"
	label.add_theme_color_override("font_color", Color(0.08, 0.12, 0.15))
	panel.add_child(label)
	var buttons := HBoxContainer.new()
	panel.add_child(buttons)
	var hoshi_button := Button.new()
	hoshi_button.text = "Hoshi"
	hoshi_button.pressed.connect(func(): _choose_character(0))
	buttons.add_child(hoshi_button)
	var miso_button := Button.new()
	miso_button.text = "Miso"
	miso_button.pressed.connect(func(): _choose_character(1))
	buttons.add_child(miso_button)
	var section3_button := Button.new()
	section3_button.text = "Mép đất / đá mới"
	section3_button.pressed.connect(func(): _spawn_player(Vector2(7380, UPPER_TOP)))
	buttons.add_child(section3_button)
	var transition_button := Button.new()
	transition_button.text = "Chuyển đất – ga"
	transition_button.pressed.connect(func(): _spawn_player(Vector2(9790, UPPER_TOP)))
	buttons.add_child(transition_button)
	var branch_button := Button.new()
	branch_button.text = "Thân – cành v2"
	branch_button.pressed.connect(func(): _spawn_player(Vector2(10500, 369)))
	buttons.add_child(branch_button)
	var bank_button := Button.new()
	bank_button.text = "Bờ đá – nước"
	bank_button.pressed.connect(func(): _spawn_player(Vector2(11420, UPPER_TOP)))
	buttons.add_child(bank_button)
	_filter_button = Button.new()
	_filter_button.text = "Lọc ảnh: Linear"
	_filter_button.pressed.connect(_toggle_filter)
	buttons.add_child(_filter_button)


func _choose_character(index: int) -> void:
	_character_index = index
	_spawn_player(SPAWN)


func _toggle_filter() -> void:
	_nearest_filter = not _nearest_filter
	_art.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST if _nearest_filter else CanvasItem.TEXTURE_FILTER_LINEAR
	_filter_button.text = "Lọc ảnh: Nearest" if _nearest_filter else "Lọc ảnh: Linear"
