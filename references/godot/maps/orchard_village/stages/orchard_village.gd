extends Node2D
## Map bounds follow the extended orchard. Falls use the existing death/retry UI.

const MAP_WIDTH := 12980.0
const FALL_LIMIT := 860.0
const GameConfig = preload("res://core/game_config.gd")
const PlayerCharacter = preload("res://characters/shared/player_character.gd")

@export var player_scene: PackedScene = preload("res://characters/hoshi/player_hoshi_ninja.tscn")

var player: PlayerCharacter
@onready var camera: Camera2D = $Camera2D


func _ready() -> void:
	player = player_scene.instantiate() as PlayerCharacter
	player.position = $PlayerSpawn.position
	add_child(player)
	camera.reparent(player, false)
	var camera_zoom := GameConfig.CAMERA_PHONE_ZOOM
	if OS.get_name() == "Android" or OS.get_name() == "iOS":
		var screen_size := Vector2(DisplayServer.screen_get_size())
		var screen_dpi := DisplayServer.screen_get_dpi()
		if screen_dpi > 0 and screen_size.length() / screen_dpi >= GameConfig.CAMERA_TABLET_MIN_DIAGONAL_INCHES:
			camera_zoom = GameConfig.CAMERA_TABLET_ZOOM
	camera.zoom = Vector2.ONE * camera_zoom
	camera.reset_smoothing()


func _physics_process(_delta: float) -> void:
	if player.is_dead:
		return
	# Keep the whole collision shape inside the authored map at either end.
	var collision: CollisionShape2D = player.get_node("CollisionShape2D")
	var shape := collision.shape as RectangleShape2D
	player.position.x = clampf(player.position.x, shape.size.x / 2.0 - collision.position.x,
		MAP_WIDTH - shape.size.x / 2.0 - collision.position.x)
	if player.position.y > FALL_LIMIT:
		player.fall_to_death(false)
