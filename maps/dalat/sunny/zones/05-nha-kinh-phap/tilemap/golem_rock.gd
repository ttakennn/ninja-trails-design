extends "res://map/dalat_sunny/sunny_route/route_shot.gd"

const Fx := preload("res://map/dalat_sunny/zone-5/scripts/golem_fx.gd")
const BREAK_TIME := 0.34
var _burst := -1.0

func _ready() -> void:
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR

func _impact(at: Vector2) -> void:
	position = at
	_burst = 0.0

func _physics_process(delta: float) -> void:
	if _burst < 0.0:
		super._physics_process(delta)
	else:
		# Only fragments remain. Never run a second damage or collision check.
		_burst += delta
		if _burst >= BREAK_TIME:
			queue_free()
	queue_redraw()

func _draw() -> void:
	if _burst >= 0.0:
		var t := _burst/BREAK_TIME
		Fx.stamp(self,Fx.DUST,Vector2(0,-9-10*t),Vector2(44+48*t,27+14*t),1-t)
		Fx.stamp(self,Fx.SPARK,Vector2.ZERO,Vector2.ONE*52,1-4*t)
		for i in 3:
			var at := Vector2((i-1)*44*t,-5-(42 if i==1 else 25)*4*t*(1-t))
			Fx.stamp(self,Fx.CHIP,at,Vector2.ONE*(12+2*i),1-t*t,i+t*6)
		return
	var spin := _age*signf(_motion.x)*8.0
	for i in range(5,0,-1):
		var delay := 0.029*i
		if delay > _age:
			continue
		var at := -_motion*delay+Vector2(0,0.5*_gravity*delay*delay+sin(_age*18-i)*5)
		Fx.stamp(self,Fx.LEAF,at,Vector2(14,9),1-i*0.15,spin+i)
	Fx.stamp(self,Fx.ROCK,Vector2.ZERO,Vector2.ONE*52,1.0,spin)
