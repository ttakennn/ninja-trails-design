extends Node2D

signal guide_journey_visibility_changed(opened: bool)
signal dalat_requested(difficulty: int)

const MAP_WIDTH := 3072.0
const FALL_LIMIT := 1216.0
const GUIDE_REACH := 108.0
const GameConfig = preload("res://core/game_config.gd")
const PlayerCharacter = preload("res://characters/shared/player_character.gd")
const PLAYER_EDGE = preload("res://map/village/stages/player_edge.gdshader")

@export var player_scene: PackedScene = preload("res://characters/hoshi/player_hoshi_ninja.tscn")

@onready var camera: Camera2D = $Camera2D
@onready var _islands: TileMapLayer = $VillageLayout/FloatingIslands
@onready var _islands_start_x: float = _islands.position.x
@onready var _player_shadow: Sprite2D = $PlayerShadow
@onready var _guide: AnimatedSprite2D = $NPCs/guide
@onready var _guide_interact: Button = $GuideUI/Interact
@onready var _guide_journey = $GuideUI/GuideJourney

var dalat_unlocked_difficulty := 0
var player: PlayerCharacter
var _body_half_width := 0.0
var _body_offset_x := 0.0
var _body_feet_offset_y := 0.0


func _ready() -> void:
	player = player_scene.instantiate() as PlayerCharacter
	add_child(player)
	var collision: CollisionShape2D = player.get_node("CollisionShape2D")
	var shape := collision.shape as RectangleShape2D
	_body_half_width = shape.size.x * 0.5
	_body_offset_x = collision.position.x
	_body_feet_offset_y = collision.position.y + shape.size.y * 0.5
	var edge := ShaderMaterial.new()
	edge.shader = PLAYER_EDGE
	player.combat_sprite.material = edge
	_player_shadow.reparent(player, false)
	_player_shadow.position = Vector2(_body_offset_x, _body_feet_offset_y + 1.0)
	# The marker is the standing feet position, independent of the chosen ninja.
	player.position = $PlayerSpawn.position - collision.position - Vector2(0.0, shape.size.y * 0.5)
	camera.reparent(player, false)
	var camera_zoom := GameConfig.CAMERA_PHONE_ZOOM
	if OS.get_name() == "Android" or OS.get_name() == "iOS":
		camera_zoom = 1.25
		var screen_size := Vector2(DisplayServer.screen_get_size())
		var screen_dpi := DisplayServer.screen_get_dpi()
		if screen_dpi > 0 and screen_size.length() / screen_dpi >= GameConfig.CAMERA_TABLET_MIN_DIAGONAL_INCHES:
			camera_zoom = GameConfig.CAMERA_TABLET_ZOOM
	camera.zoom = Vector2.ONE * camera_zoom
	if OS.has_feature("mobile"):
		_extend_adventure_scenery()
	get_viewport().size_changed.connect(_update_camera_framing)
	_update_camera_framing()
	camera.reset_smoothing()
	if not OS.has_feature("mobile"):
		_guide_interact.text = "[E] Nói chuyện"
	else:
		get_viewport().size_changed.connect(_update_mobile_interact_position)
		_guide_interact.resized.connect(_update_mobile_interact_position)
		_update_mobile_interact_position()
	_guide_interact.pressed.connect(_open_guide_journey)
	_guide_journey.closed.connect(_close_guide_journey)
	_guide_journey.journey_requested.connect(_on_dalat_requested)


func _extend_adventure_scenery() -> void:
	# Five scenery tiles beyond the playable edge keep the guide clear of the touch buttons.
	const EXTRA_WIDTH := 320
	camera.limit_right = int(MAP_WIDTH) + EXTRA_WIDTH
	$Sky.size.x = camera.limit_right
	var forest: Sprite2D = $DistantForest
	forest.scale.x = (camera.limit_right - forest.position.x) / forest.texture.get_width()
	$VillageLayout/Water.region_rect.size.x = camera.limit_right

	var ground: TileMapLayer = $VillageLayout/Ground
	var strip := Sprite2D.new()
	strip.texture = (ground.tile_set.get_source(0) as TileSetAtlasSource).texture
	strip.use_parent_material = true
	strip.centered = false
	strip.position = Vector2(MAP_WIDTH, 12 * 64)
	strip.region_enabled = true
	strip.region_rect = Rect2(6 * 64, 0, EXTRA_WIDTH, 4 * 64)
	ground.add_child(strip)

	var tree := $VillageLayout/Canopy.duplicate() as TileMapLayer
	tree.scale = Vector2(-0.5, 0.5)
	tree.position = Vector2(3168, 427)
	$VillageLayout.add_child(tree)
	$VillageLayout/FlowersAndVines.set_cell(Vector2i(49, 12), 15, Vector2i.ZERO)
	$VillageLayout/RearProps.set_cell(Vector2i(50, 12), 21, Vector2i.ZERO)
	$VillageLayout/FlowersAndVines.set_cell(Vector2i(51, 12), 16, Vector2i.ZERO)
	$VillageLayout/ForegroundFlowers.set_cell(Vector2i(51, 14), 14, Vector2i.ZERO)


func _update_camera_framing() -> void:
	var view_height := get_viewport_rect().size.y / camera.zoom.y
	camera.position = Vector2(_body_offset_x, _body_feet_offset_y - view_height * 0.285)


func _process(_delta: float) -> void:
	var view_half_width := get_viewport_rect().size.x * 0.5 / camera.zoom.x
	var camera_travel := camera.get_screen_center_position().x - view_half_width
	_islands.position.x = _islands_start_x + maxf(camera_travel, 0.0) * 0.16
	_player_shadow.visible = player.is_on_floor() and not player.is_dead
	_guide_interact.visible = _can_reach_guide()
	if _guide_interact.visible and not OS.has_feature("mobile"):
		var above_guide := _guide.get_global_transform_with_canvas() * Vector2(0.0, -128.0)
		_guide_interact.position = above_guide - Vector2(_guide_interact.size.x * 0.5, _guide_interact.size.y)


func _update_mobile_interact_position() -> void:
	var viewport_size := get_viewport_rect().size
	var safe_rect := Rect2(Vector2.ZERO, viewport_size)
	var display_safe_area := DisplayServer.get_display_safe_area()
	var window_size := Vector2(DisplayServer.window_get_size())
	if display_safe_area.has_area() and window_size.x > 0.0 and window_size.y > 0.0:
		var viewport_scale := viewport_size / window_size
		var safe_position := Vector2(display_safe_area.position - DisplayServer.window_get_position()) * viewport_scale
		safe_rect = safe_rect.intersection(Rect2(safe_position, Vector2(display_safe_area.size) * viewport_scale))
	if not safe_rect.has_area():
		return
	_guide_interact.position = Vector2(
		safe_rect.position.x + (safe_rect.size.x - _guide_interact.size.x) * 0.5,
		maxf(safe_rect.position.y, safe_rect.end.y - maxf(134.0, _guide_interact.size.y + 24.0))
	)


func _can_reach_guide() -> bool:
	var feet := player.global_position + Vector2(_body_offset_x, _body_feet_offset_y)
	return not player.is_dead and feet.distance_squared_to(_guide.global_position) <= GUIDE_REACH * GUIDE_REACH


func _unhandled_key_input(event: InputEvent) -> void:
	if event is InputEventKey and event.pressed and not event.echo and event.physical_keycode == KEY_E and _can_reach_guide():
		get_viewport().set_input_as_handled()
		_open_guide_journey()


func _open_guide_journey() -> void:
	if get_tree().paused or not _can_reach_guide():
		return
	_guide_interact.hide()
	guide_journey_visibility_changed.emit(true)
	get_tree().paused = true
	_guide_journey.open(dalat_unlocked_difficulty)


func _on_dalat_requested(difficulty: int) -> void:
	dalat_requested.emit(difficulty)


func _close_guide_journey() -> void:
	get_tree().paused = false
	guide_journey_visibility_changed.emit(false)


func _physics_process(_delta: float) -> void:
	if player.is_dead:
		return
	player.position.x = clampf(player.position.x, _body_half_width - _body_offset_x,
		MAP_WIDTH - _body_half_width - _body_offset_x)
	if player.position.y > FALL_LIMIT:
		player.fall_to_death(false)
