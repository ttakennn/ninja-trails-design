extends Node2D


func _ready() -> void:
	if get_tree().current_scene != self:
		return
	var background := CanvasLayer.new()
	background.layer = -1
	add_child(background)
	var backdrop := ColorRect.new()
	backdrop.color = Color(0.72, 0.82, 0.87)
	backdrop.set_anchors_and_offsets_preset(Control.PRESET_FULL_RECT)
	background.add_child(backdrop)
	var camera := Camera2D.new()
	camera.position = Vector2(0, -900)
	camera.zoom = Vector2(0.65, 0.65)
	add_child(camera)
	camera.make_current()
