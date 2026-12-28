extends Node2D

const Fx := preload("res://map/dalat_sunny/zone-5/scripts/golem_fx.gd")
const SPEED := 510.0
const WIDTH := 96.0
var target: CharacterBody2D
var body: CollisionShape2D
var damage: int
var _distance := 0.0
var _hit := false
var _sides: Array[float] = [-1.0,1.0]

func _ready() -> void:
	z_index = 6
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR

func _physics_process(delta: float) -> void:
	var previous := _distance
	_distance += SPEED*delta
	var view := get_canvas_transform().affine_inverse() * get_viewport_rect()
	for i in range(_sides.size()-1,-1,-1):
		var side := _sides[i]
		var x := global_position.x + side*(32.0+_distance)
		if not _hit and is_instance_valid(body) and is_instance_valid(target) and not target.get("is_dead"):
			# Sweep the crest since the last physics tick, leaving the trail harmless.
			var from_x := global_position.x + side*(previous-8.0)
			var to_x := x + side*44.0
			var front := Rect2(minf(from_x,to_x),global_position.y-51.0,absf(to_x-from_x),56.0)
			var size := (body.shape as RectangleShape2D).size
			if front.intersects(Rect2(body.global_position-size*0.5,size)):
				_hit = true
				target.call("take_damage",damage)
		if (side < 0 and x+WIDTH/2 < view.position.x) or (side > 0 and x-WIDTH/2 > view.end.x):
			_sides.remove_at(i)
	if _sides.is_empty():
		queue_free()
	queue_redraw()

func _draw() -> void:
	for side: float in _sides:
		Fx.stamp(self,Fx.WAVE,Vector2(side*(32.0+_distance),-25),Vector2(side*WIDTH,74),0.95)
