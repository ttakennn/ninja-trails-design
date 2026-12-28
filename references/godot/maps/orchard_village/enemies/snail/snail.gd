extends Node2D

const GameConfig = preload("res://core/game_config.gd")

@export var left_limit: float = -40.0
@export var right_limit: float = 40.0
@export var speed: float = 20.0
@export var detection_radius: float = GameConfig.SNAIL_DETECTION_RADIUS

@onready var sprite: AnimatedSprite2D = $AnimatedSprite2D
@onready var detection_area: Area2D = $DetectionArea
@onready var contact_area: Area2D = $ContactArea

var health: int = GameConfig.SNAIL_HP
var patrol_left: float
var patrol_right: float
var direction := 1.0
var idle_remaining := 0.0
var _is_hit := false

func _ready() -> void:
	patrol_left = position.x + minf(left_limit, right_limit)
	patrol_right = position.x + maxf(left_limit, right_limit)
	position.x = randf_range(patrol_left, patrol_right)
	direction = -1.0 if randf() < 0.5 else 1.0
	idle_remaining = randf_range(0.3, 1.0)
	sprite.flip_h = direction > 0.0
	sprite.play("shell_idle")
	sprite.animation_finished.connect(_on_animation_finished)

	var detection_shape := CircleShape2D.new()
	detection_shape.radius = detection_radius
	$DetectionArea/CollisionShape2D.shape = detection_shape
	# Keep the detection distance in world pixels when a Snail instance is scaled.
	detection_area.scale = Vector2(1.0 / absf(global_scale.x), 1.0 / absf(global_scale.y))


func _physics_process(delta: float) -> void:
	if health <= 0 or _is_hit:
		return
	if not _has_nearby_player():
		sprite.play("shell_idle")
		return

	for body in contact_area.get_overlapping_bodies():
		if body.is_in_group("player") and body.has_method("take_damage"):
			body.call("take_damage", randi_range(GameConfig.SNAIL_CONTACT_DAMAGE_MIN, GameConfig.SNAIL_CONTACT_DAMAGE_MAX))

	if idle_remaining > 0.0:
		idle_remaining = maxf(0.0, idle_remaining - delta)
		if idle_remaining > 0.0:
			sprite.play("idle")
			return
		sprite.flip_h = direction > 0.0

	sprite.play("walk")
	var target_x := patrol_right if direction > 0.0 else patrol_left
	position.x = move_toward(position.x, target_x, speed * delta)
	if position.x == target_x:
		direction *= -1.0
		idle_remaining = randf_range(0.5, 1.2)
		sprite.play("idle")


func _has_nearby_player() -> bool:
	for body in detection_area.get_overlapping_bodies():
		if body.is_in_group("player") and body.get("is_dead") == false:
			return true
	return false


func take_damage(amount: int) -> void:
	if health <= 0 or amount <= 0:
		return
	health = maxi(0, health - amount)
	_is_hit = true
	sprite.stop()
	sprite.play("hit")
	if health == 0:
		contact_area.collision_layer = 0
		contact_area.set_deferred("monitorable", false)
		contact_area.set_deferred("monitoring", false)


func _on_animation_finished() -> void:
	if sprite.animation != &"hit":
		return
	if health == 0:
		queue_free()
		return
	_is_hit = false
	if not _has_nearby_player():
		sprite.play("shell_idle")
	else:
		sprite.play("idle" if idle_remaining > 0.0 else "walk")
