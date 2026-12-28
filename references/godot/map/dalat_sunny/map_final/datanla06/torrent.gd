extends "res://map/dalat_sunny/sunny_route/route_shot.gd"

const AQUA := Color("#5ddfff")

func _draw() -> void:
	if _wave:
		var crest := PackedVector2Array([Vector2(-25,8),Vector2(-13,-4),Vector2(-9,-19),
			Vector2(4,-31),Vector2(17,-29),Vector2(9,-22),Vector2(8,-11),Vector2(23,8)])
		if _motion.x < 0.0:
			for i in crest.size():
				crest[i].x = -crest[i].x
		draw_colored_polygon(crest,Color(0.06,0.64,0.98,0.86))
		draw_polyline(crest,Color("#c4ffff"),3.0,true)
	else:
		var shard := PackedVector2Array([Vector2(0,-24),Vector2(10,-6),Vector2(0,16),Vector2(-10,-6)])
		draw_colored_polygon(shard,AQUA)
		draw_line(Vector2(0,-20),Vector2(0,14),Color.WHITE,3.0,true)
		draw_arc(Vector2.ZERO,14,0,TAU,20,Color(AQUA,0.28),4.0,true)
