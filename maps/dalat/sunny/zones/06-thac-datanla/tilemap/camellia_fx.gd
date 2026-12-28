extends Node2D

const SHEET := preload("res://map/dalat_sunny/zone-6/art/camellia/camellia-fx.png")
const STEP := 82.0
const GAP := 0.085
const FLIGHT := 0.78
const RADIUS := 86.0
var heading: float
var spikes: int
var landing: float
var target: CharacterBody2D
var body: CollisionShape2D
var damage: int
var _age := 0.0
var _spent := false

func _ready() -> void:
	z_index = 4

static func paint(canvas: Node2D, index: int, at: Vector2, size: float, direction: float, opacity := 1.0) -> void:
	var cell := SHEET.get_size()*0.5
	var source := Rect2(Vector2(index%2,1 if index >= 2 else 0)*cell,cell)
	canvas.draw_set_transform(at,0.0,Vector2(direction,1.0))
	canvas.draw_texture_rect_region(SHEET,Rect2(-Vector2.ONE*size*0.5,Vector2.ONE*size),source,Color(1,1,1,opacity))
	canvas.draw_set_transform(Vector2.ZERO)

static func warning(canvas: Node2D, x: float, opacity: float) -> void:
	canvas.draw_set_transform(Vector2(x,-3),0.0,Vector2(1,0.16))
	canvas.draw_circle(Vector2.ZERO,RADIUS,Color(1,0.12,0.08,0.3*opacity))
	canvas.draw_arc(Vector2.ZERO,RADIUS,0,TAU,48,Color(1,0.55,0.15,opacity),5.0,true)
	canvas.draw_set_transform(Vector2.ZERO)

static func ambient(canvas: Node2D, direction: float, moving: bool, frame: float) -> void:
	var phase := frame/(8.0 if moving else 6.0)
	if moving:
		var step := fposmod(phase*2.0,1.0)
		var foot := -33.0 if phase < 0.5 else 31.0
		paint(canvas,3,Vector2((foot-36.0*step)*direction,-8.0-step*9.0),68.0+52.0*step,direction,0.85*(1.0-step))
	else:
		for i in 6:
			var t := fposmod(phase+i/6.0,1.0)
			var angle := i*2.4+phase*TAU
			var at := Vector2(cos(angle)*72.0,-135.0+sin(angle)*32.0-14.0*t)
			var glow := sin(t*PI)
			canvas.draw_circle(at,5.0,Color(1,0.57,0.08,0.22*glow))
			canvas.draw_circle(at,1.8,Color(1,0.91,0.46,glow))
	for i in 3:
		var t := fposmod(phase+i/3.0,1.0)
		var x := -34.0-t*66.0 if moving else (1.0 if i%2 == 1 else -1.0)*(65.0+30.0*t)
		var y := -9.0-32.0*sin(PI*t) if moving else -158.0+106.0*t
		canvas.draw_set_transform(Vector2(x*direction,y),t*TAU+i)
		canvas.draw_texture_rect_region(SHEET,Rect2(-6,-5,12,10),Rect2(268,686,145,134),Color(1,1,1,sin(PI*t)))
	canvas.draw_set_transform(Vector2.ZERO)

func _strike(box: Rect2) -> void:
	if _spent or not is_instance_valid(target) or not is_instance_valid(body):
		return
	var size := (body.shape as RectangleShape2D).size
	if box.intersects(Rect2(to_local(body.global_position)-size*0.5,size)):
		_spent = true
		target.take_damage(damage)

func _physics_process(delta: float) -> void:
	_age += delta
	if spikes > 0:
		for i in spikes:
			var age := _age-i*GAP
			if age >= 0.0 and age < 0.21:
				var height := 76.0*minf(1.0,age/0.065)
				var x := landing*(i+1)/spikes
				_strike(Rect2(x-STEP*0.5,-height,STEP,height+2))
		if _age >= (spikes-1)*GAP+0.32:
			queue_free()
	else:
		if _age >= FLIGHT and _age-delta < FLIGHT:
			_strike(Rect2(landing-RADIUS,-78,RADIUS*2,80))
		if _age >= FLIGHT+0.32:
			queue_free()
	queue_redraw()

func _bud(t: float) -> Vector2:
	return Vector2(lerpf(heading*67,landing,t),lerpf(-115.0,-12.0,t)-540.0*t*(1.0-t))

func _draw() -> void:
	if spikes > 0:
		for i in spikes:
			var age := _age-i*GAP
			if age < 0.0 or age >= 0.32:
				continue
			var size := 102.0*minf(1.0,age/0.065)
			var x := landing*(i+1)/spikes
			paint(self,0,Vector2(x,-size*0.38),size,heading,1.0-smoothstep(0.21,0.32,age))
			paint(self,2,Vector2(x,-22),42.0+age*220,heading,1.0-age/0.32)
	elif _age < FLIGHT:
		warning(self,landing,0.85)
		var t := _age/FLIGHT
		for i in [3,2,1,0]:
			paint(self,1,_bud(maxf(0,t-i*0.035)),60.0-i*9,heading,1.0 if i == 0 else 0.35-i*0.08)
	else:
		var t := (_age-FLIGHT)/0.32
		paint(self,2,Vector2(landing,-34),128+132*t,heading,1.0-t)
		paint(self,3,Vector2(landing,-12),174,heading,1.0-t)
