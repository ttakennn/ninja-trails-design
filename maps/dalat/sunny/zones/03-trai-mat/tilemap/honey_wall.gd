extends "res://map/dalat_sunny/sunny_route/field_object.gd"

# Trace the inner lip of grotto.png relative to the entrance at the cave floor.
var _rim := PackedVector2Array([
	Vector2(-249,-36), Vector2(-240,-69), Vector2(-224,-91), Vector2(-211,-115),
	Vector2(-184,-131), Vector2(-163,-154), Vector2(-133,-171), Vector2(-109,-190),
	Vector2(-73,-202), Vector2(-48,-199), Vector2(-15,-209), Vector2(13,-204),
	Vector2(42,-187), Vector2(76,-180), Vector2(102,-158), Vector2(132,-149),
	Vector2(159,-132), Vector2(181,-112), Vector2(207,-102), Vector2(222,-81),
	Vector2(241,-59), Vector2(245,-33), Vector2(232,-12), Vector2(210,6),
	Vector2(-219,6), Vector2(-241,-10),
])
var _wall := Polygon2D.new()

func _ready() -> void:
	super._ready()
	_art.hide()
	_wall.z_index = -3
	_wall.texture = layout.texture(row["honey_wall"])
	_wall.polygon = _rim
	_wall.uv = _texture_points(_rim)
	add_child(_wall)
	var edge := _rim.duplicate()
	edge.append(edge[0])
	_stroke(edge, 7.0, Color("#853508"))
	_stroke(edge, 3.0, Color("#ffb52d"))

func _texture_points(points: PackedVector2Array) -> PackedVector2Array:
	var uv := PackedVector2Array()
	for p in points:
		uv.append((p + Vector2(250,210)) / Vector2(500,218) * _wall.texture.get_size())
	return uv

func _stroke(points: PackedVector2Array, width: float, color: Color) -> void:
	var line := Line2D.new()
	line.points = points
	line.width = width
	line.default_color = color
	line.antialiased = true
	_wall.add_child(line)

func _crack(path: Array, width: float) -> void:
	var points := PackedVector2Array(path)
	_stroke(points, width + 2.0, Color("#ffdf74"))
	_stroke(points, width, Color("#50200d"))

func _render(opened: bool) -> void:
	if opened:
		_wall.hide()
		_art.show()
		super._render(true)
	elif _hits == 1:
		_crack([Vector2(-242,-53),Vector2(-207,-64),Vector2(-189,-59),Vector2(-152,-85),
			Vector2(-125,-79),Vector2(-99,-104),Vector2(-78,-107)], 4.0)
		_crack([Vector2(-152,-85),Vector2(-158,-111),Vector2(-137,-126),Vector2(-144,-151)], 2.0)
		_crack([Vector2(-189,-59),Vector2(-166,-38),Vector2(-172,-26),Vector2(-154,-10)], 2.0)
	else:
		_crack([Vector2(-99,-104),Vector2(-68,-110),Vector2(-36,-83),Vector2(0,-90),
			Vector2(18,-67),Vector2(58,-85),Vector2(79,-70),Vector2(117,-83),
			Vector2(151,-63),Vector2(185,-72),Vector2(212,-50),Vector2(241,-46)], 6.0)
		_crack([Vector2(-36,-83),Vector2(-49,-55),Vector2(-39,-43),Vector2(-72,-19),Vector2(-69,5)], 4.0)
		_crack([Vector2(0,-90),Vector2(18,-124),Vector2(-12,-143),Vector2(-6,-164),Vector2(-43,-197)], 5.0)
		_crack([Vector2(18,-124),Vector2(53,-141),Vector2(59,-166)], 2.0)
		_crack([Vector2(117,-83),Vector2(102,-52),Vector2(117,-38),Vector2(94,5)], 4.0)
		_crack([Vector2(151,-63),Vector2(144,-103),Vector2(121,-113),Vector2(123,-147)], 3.0)

func _hit() -> void:
	# Restoring a previously opened door skips the collapse.
	if _hits + 1 == hit_limit:
		_collapse()
	super._hit()

func _collapse() -> void:
	# Clip staggered pieces to the arch and retain their original honeycomb coordinates.
	for y in range(-216,6,56):
		for x in range(-336,250,80):
			var corner := Vector2(x + posmod(y,112) * 0.6,y)
			var cell := PackedVector2Array([corner,corner + Vector2(80,0),
				corner + Vector2(64,56),corner + Vector2(-16,56)])
			for piece in Geometry2D.intersect_polygons(_rim,cell):
				var shard := Polygon2D.new()
				shard.texture = _wall.texture
				shard.uv = _texture_points(piece)
				shard.polygon = piece
				shard.z_index = -2
				shard.position = corner + Vector2(32,28)
				shard.offset = -shard.position
				add_child(shard)
				var fall: float = 0.25 - y * 0.001
				var tween := shard.create_tween().set_parallel()
				tween.tween_property(shard,"position:y",-6.0,fall).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_IN)
				tween.tween_property(shard,"position:x",shard.position.x * 1.13,fall)
				tween.tween_property(shard,"rotation",sin(float(x + y)) * 1.3,fall)
				tween.tween_property(shard,"modulate:a",0.0,0.14).set_delay(fall - 0.14)
				tween.chain().tween_callback(shard.queue_free)
