extends RefCounted

const CRATES := "res://map/dalat_sunny/zone-8/art/sprites/"
const MIST := preload("res://map/dalat_sunny/zone-9/art/plaza-mist-48.png")

static func apply(area: Dictionary) -> void:
	area["enemies"][0].erase("art")
	area["gate"]["visual_rect"] = [709,128,192,448]
	area["objects"] = [
		{"id":"z09:supplies","kind":"box","type":"strawberry_crate","purpose":"supplies",
			"feet":[610,560],"rect":[550,456,120,107],"hits":2,
			"textures":[CRATES+"crate-cracked-24.png",CRATES+"crate-broken-24.png"]},
	]

static func add_mists(gate: StaticBody2D, rect: Rect2, block_size: Vector2, width: float) -> void:
	# Both sides share one body so collision and the victory fade end together.
	var offset := Vector2(width - 2.0 * gate.position.x,0)
	var shape := RectangleShape2D.new()
	shape.size = block_size
	var east := CollisionShape2D.new()
	east.shape = shape
	east.position = offset
	gate.add_child(east)
	_add_mist(gate,rect)
	_add_mist(gate,Rect2(rect.position + offset,rect.size))

static func _add_mist(gate: StaticBody2D, rect: Rect2) -> void:
	var mist := Sprite2D.new()
	mist.texture = MIST
	mist.hframes = 8
	mist.vframes = 6
	# The foot rings are at pixel 432 in each 192 x 448 frame.
	mist.position = rect.get_center() - gate.position
	mist.z_index = 2
	mist.modulate.a = 0.0
	gate.add_child(mist)
	mist.create_tween().tween_property(mist,"modulate:a",1.0,0.35)
	var loop := mist.create_tween().set_loops()
	for frame in 48:
		loop.tween_callback(mist.set_frame.bind(frame))
		loop.tween_interval(0.05)

static func label_drop(pickup: Node2D, count: int) -> void:
	var label := Label.new()
	label.text = "×%d" % count
	label.add_theme_font_size_override("font_size",18)
	label.add_theme_color_override("font_color",Color("#fff1ae"))
	label.add_theme_color_override("font_outline_color",Color("#32213f"))
	label.add_theme_constant_override("outline_size",5)
	label.mouse_filter = Control.MOUSE_FILTER_IGNORE
	label.scale = Vector2.ONE / pickup.scale
	label.position = Vector2(12,-22 if pickup is Sprite2D else -52) / pickup.scale
	pickup.add_child(label)
