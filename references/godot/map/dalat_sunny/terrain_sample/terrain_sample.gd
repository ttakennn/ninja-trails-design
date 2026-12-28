extends Node2D

const HOSHI := preload("res://characters/hoshi/player_hoshi_ninja.tscn")
const MISO := preload("res://characters/miso/player_miso_ninja.tscn")
const GROUND := preload("res://map/dalat_sunny/terrain_sample/terrain/terrain_flat_variants_80_atlas.png")
const GROUND_CAPS := preload("res://map/dalat_sunny/terrain_sample/terrain/terrain_caps_80_atlas.png")
const SLOPE := preload("res://map/dalat_sunny/terrain_sample/structures/slope-up-240x240.png")
const PLATFORM_LEFT := preload("res://map/dalat_sunny/terrain_sample/structures/platform-left-80.png")
const PLATFORM_MIDDLE := preload("res://map/dalat_sunny/terrain_sample/structures/platform-middle-80.png")
const PLATFORM_RIGHT := preload("res://map/dalat_sunny/terrain_sample/structures/platform-right-80.png")

const GROUND_TOP := 580.0
const STEP_TOP := 540.0
const RAMP_TOP := 500.0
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
	_ground_strip(1120, 14, RAMP_TOP)
	_ground_strip(1000, 3, 610, false, true)
	_solid(Rect2(0, GROUND_TOP, 600, BOTTOM - GROUND_TOP))
	_solid(Rect2(600, STEP_TOP, 400, BOTTOM - STEP_TOP))
	_solid(Rect2(1120, RAMP_TOP, 560, BOTTOM - RAMP_TOP))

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

	var platform := [PLATFORM_LEFT, PLATFORM_MIDDLE, PLATFORM_MIDDLE, PLATFORM_MIDDLE, PLATFORM_RIGHT]
	for i in range(platform.size()):
		var section := Sprite2D.new()
		section.texture = platform[i]
		section.centered = false
		section.scale = Vector2.ONE * 0.5
		section.position = Vector2(1280 + i * 40, 398)
		_art.add_child(section)
	_solid(Rect2(1283, 408, 194, 8), true)


func _ground_strip(left: float, columns: int, surface_y: float, left_cap := false, soil_only := false) -> void:
	var tile_set := TileSet.new()
	tile_set.tile_size = Vector2i(80, 80)
	var atlas := TileSetAtlasSource.new()
	atlas.texture = GROUND
	atlas.texture_region_size = Vector2i(80, 80)
	for x in range(3):
		atlas.create_tile(Vector2i(x, 0))
		atlas.create_tile(Vector2i(x, 1))
	tile_set.add_source(atlas, 0)
	var caps := TileSetAtlasSource.new()
	caps.texture = GROUND_CAPS
	caps.texture_region_size = Vector2i(80, 80)
	caps.create_tile(Vector2i(0, 0))
	caps.create_tile(Vector2i(0, 1))
	tile_set.add_source(caps, 1)
	var layer := TileMapLayer.new()
	layer.tile_set = tile_set
	layer.scale = Vector2.ONE * 0.5
	# The grass line is 20 source pixels below the top of the cell.
	layer.position = Vector2(left, surface_y - 10)
	layer.collision_enabled = false
	_art.add_child(layer)
	var rows := ceili((BOTTOM - surface_y) / 40.0)
	for x in range(columns):
		for y in range(rows):
			var source_id := 1 if left_cap and x == 0 and y < 2 else 0
			var tile_x := 0 if source_id == 1 else x % 3
			layer.set_cell(Vector2i(x, y), source_id, Vector2i(tile_x, 1 if soil_only or y > 0 else 0))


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
	var feet_offset := collision.position + Vector2(0, shape.size.y * 0.5)
	_player.position = feet - feet_offset
	var camera := Camera2D.new()
	camera.position = feet_offset - Vector2(0, 150)
	camera.limit_left = 0
	camera.limit_right = 1680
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
	label.text = "A/D hoặc ←/→: di chuyển   •   W/Space: nhảy   •   E: dash   •   R: về điểm đầu"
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
