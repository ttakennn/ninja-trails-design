extends Area2D

@onready var sprite: AnimatedSprite2D = $AnimatedSprite2D
@onready var collect_sound: AudioStreamPlayer = $CollectSound

var collected := false

func _on_body_entered(body: Node2D) -> void:
	if collected or not body.is_in_group("player"):
		return

	collected = true
	$CollisionShape2D.set_deferred("disabled", true)
	collect_sound.play()
	sprite.play("collected")

func _on_animation_finished() -> void:
	if collected:
		sprite.hide()
		if collect_sound.playing:
			await collect_sound.finished
		queue_free()
