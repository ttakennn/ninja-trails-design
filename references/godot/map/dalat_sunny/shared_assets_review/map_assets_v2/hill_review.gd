extends "res://map/dalat_sunny/shared_assets_review/shared_assets_review.gd"

const REVIEW_HILL := preload("res://map/dalat_sunny/shared_assets_review/map_assets_v2/hill-loop-candidate.png")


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
		sprite.texture = REVIEW_HILL
		sprite.centered = false
		sprite.texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR
		sprite.z_index = 2
		background.add_child(sprite)
		sprites.append(sprite)
	_background_layers.append({"sprites": sprites, "factor": 0.20, "offset_y": -80.0})
