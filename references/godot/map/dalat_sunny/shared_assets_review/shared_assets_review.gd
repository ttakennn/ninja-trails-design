extends "res://map/dalat_sunny/shared_kit_review/shared_kit_review.gd"

const REVIEW_SKY := preload("res://map/dalat_sunny/shared_assets_review/sky-loop-1920.png")
const REVIEW_MOUNTAINS := preload("res://map/dalat_sunny/shared_assets_review/mountains-loop-1920.png")
const REVIEW_LAKE := preload("res://map/dalat_sunny/shared_assets_review/lake-loop-1920.png")
const REVIEW_FOREST := preload("res://map/dalat_sunny/shared_assets_review/forest-loop-1920.png")
const REVIEW_HYDRANGEA := preload("res://map/dalat_sunny/shared_assets_review/hydrangea-240x160.png")
const REVIEW_SUNFLOWER := preload("res://map/dalat_sunny/shared_assets_review/wild-sunflower-160x160.png")
const REVIEW_FERN := preload("res://map/dalat_sunny/shared_assets_review/fern-200x120.png")
const REVIEW_WHITE_FLOWERS := preload("res://map/dalat_sunny/shared_assets_review/white-flowers-160x120.png")
const REVIEW_WOOD_BOX := preload("res://map/dalat_sunny/shared_assets_review/wooden-box-idle-128.png")
const REVIEW_PINE_BOX := preload("res://map/dalat_sunny/shared_assets_review/pine-box-idle-128.png")
const REVIEW_FLOWER_CHEST := preload("res://map/dalat_sunny/shared_assets_review/flower-chest-idle-128.png")

var _background_layers: Array = []
var _lake_visible := false
var _lake_button: Button


func _build_background() -> void:
	var background := CanvasLayer.new()
	background.layer = -10
	add_child(background)
	var configs: Array = [
		[REVIEW_SKY, 0.03, 0.0],
		[REVIEW_MOUNTAINS, 0.12, -80.0],
		[REVIEW_LAKE, 0.16, -80.0],
		[REVIEW_FOREST, 0.25, -80.0],
	]
	for config in configs:
		var sprites: Array = []
		for index in range(3):
			var sprite := Sprite2D.new()
			sprite.texture = config[0]
			sprite.centered = false
			sprite.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
			sprite.visible = config[0] != REVIEW_LAKE
			background.add_child(sprite)
			sprites.append(sprite)
		_background_layers.append({"sprites": sprites, "factor": config[1], "offset_y": config[2]})


func _build_terrain() -> void:
	super._build_terrain()
	_picture(REVIEW_HYDRANGEA, Vector2(210, GROUND_TOP - 78))
	_picture(REVIEW_SUNFLOWER, Vector2(350, GROUND_TOP - 78))
	_picture(REVIEW_FERN, Vector2(440, GROUND_TOP - 58))
	_picture(REVIEW_WHITE_FLOWERS, Vector2(530, GROUND_TOP - 58))
	_picture(REVIEW_WOOD_BOX, Vector2(720, STEP_TOP - 61))
	_picture(REVIEW_PINE_BOX, Vector2(800, STEP_TOP - 61))
	_picture(REVIEW_FLOWER_CHEST, Vector2(880, STEP_TOP - 61))
	_world_label("Hộp và rương hiện có • xem màu", Vector2(720, STEP_TOP - 100))


func _build_controls() -> void:
	super._build_controls()
	var overlay := CanvasLayer.new()
	add_child(overlay)
	_lake_button = Button.new()
	_lake_button.position = Vector2(16, 95)
	_lake_button.text = "Hiện hồ nền"
	_lake_button.pressed.connect(_toggle_lake)
	overlay.add_child(_lake_button)


func _toggle_lake() -> void:
	_lake_visible = not _lake_visible
	var lake: Dictionary = _background_layers[2]
	for sprite in lake["sprites"]:
		sprite.visible = _lake_visible
	_lake_button.text = "Ẩn hồ nền" if _lake_visible else "Hiện hồ nền"


func _process(delta: float) -> void:
	super._process(delta)
	var camera: Camera2D = get_viewport().get_camera_2d()
	if camera == null:
		return
	var viewport_size: Vector2 = get_viewport().get_visible_rect().size
	for layer in _background_layers:
		var sprites: Array = layer["sprites"]
		var texture: Texture2D = sprites[0].texture
		var scale_factor: float = maxf(viewport_size.y / float(texture.get_height()), viewport_size.x / (2.0 * float(texture.get_width())))
		var width: float = texture.get_width() * scale_factor
		var x_offset: float = fposmod(camera.get_screen_center_position().x * float(layer["factor"]) * scale_factor, width)
		for index in range(sprites.size()):
			var sprite: Sprite2D = sprites[index]
			sprite.scale = Vector2.ONE * scale_factor
			sprite.position = Vector2(index * width - x_offset, float(layer["offset_y"]) * viewport_size.y / 720.0)
