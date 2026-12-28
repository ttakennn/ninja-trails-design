extends Node2D

const SHEET := preload("res://map/dalat_sunny/zone-5/art/golem/Golem-fx.png")
const ROCK := Rect2(65,59,320,320)
const FLOWER := Rect2(480,79,288,288)
const LEAF := Rect2(888,48,316,328)
const DUST := Rect2(12,474,404,300)
const SPARK := Rect2(432,429,390,390)
const WAVE := Rect2(6,861,410,344)
const CRACK := Rect2(418,951,420,185)
const CHIP := Rect2(930,919,217,224)

var sprite: AnimatedSprite2D
var radius: float

static func stamp(canvas: Node2D, region: Rect2, at: Vector2, size: Vector2, opacity := 1.0, angle := 0.0) -> void:
	if opacity <= 0.0:
		return
	canvas.draw_set_transform(at,angle,Vector2(signf(size.x),1))
	var span := size.abs()
	canvas.draw_texture_rect_region(SHEET,Rect2(-span*0.5,span),region,Color(1,1,1,opacity))
	canvas.draw_set_transform_matrix(Transform2D.IDENTITY)

func _ready() -> void:
	texture_filter = CanvasItem.TEXTURE_FILTER_LINEAR

func _process(_delta: float) -> void:
	scale = Vector2(-sprite.scale.x if sprite.flip_h else sprite.scale.x,sprite.scale.y)
	queue_redraw()

func _draw() -> void:
	var f := sprite.frame + sprite.frame_progress
	match sprite.animation:
		&"idle":
			var breath := smoothstep(2.0,10.0,f) * (1.0-smoothstep(14.0,20.0,f))
			for x: float in [29.0,48.0]:
				stamp(self,SPARK,Vector2(x,-95+7*breath),Vector2(24,22),0.24+0.48*breath)
			for i in 3:
				var t := fmod(f/25.0+i/3.0,1.0)
				var at := Vector2(-68+18*sin(t*TAU+i*2.1),-95-65*t)
				stamp(self,FLOWER,at,Vector2.ONE*(7+i*2),sin(t*PI)*0.83,t*3+i)
		&"move":
			_step(fmod(f+15,25)/7.0,0.0)
			_step(fmod(f+7,25)/7.0,34.0)
		&"slam":
			_slam(f)
		&"rock":
			if f >= 19:
				stamp(self,SPARK,Vector2(112,-95),Vector2(50,43),1.0-(f-19)/4)

func _step(t: float, x: float) -> void:
	if t >= 1.0:
		return
	stamp(self,DUST,Vector2(x-18*t,-5-6*t),Vector2(35+36*t,19+8*t),0.75*(1-t))
	for i in 2:
		var at := Vector2(x-(26+24*i)*t,-4-(12+10*i)*4*t*(1-t))
		stamp(self,LEAF,at,Vector2(10,8),1-t*t,t*5+i)

func _slam(f: float) -> void:
	var age := f-13.0
	var force := clampf(f/13.0,0.0,1.0)
	if age < 0:
		var band := Color(0.71,0.53,1.0,0.13+0.14*force)
		var height := 51.0/sprite.scale.y
		draw_rect(Rect2(-radius,-height,radius*2,height),band)
		draw_line(Vector2(-radius,-2),Vector2(radius,-2),Color("#d2acff"),3.0,true)
	for side: float in [-1.0,1.0]:
		if age < 0:
			stamp(self,SPARK,Vector2(side*radius,-3),Vector2.ONE*(16+15*force),0.85)
			continue
		var fade := 1.0-smoothstep(4.0,11.0,age)
		var reach := lerpf(76.0,radius,1.0-pow(1.0-minf(age/5.0,1.0),2))
		stamp(self,CRACK,Vector2(side*reach*0.5,0),Vector2(side*reach,34),fade)
		stamp(self,SPARK,Vector2(side*57,-7),Vector2.ONE*74,1.0-age/4.0)
		for i in 4:
			var t := minf(age/(8.0+i),1.0)
			var at := Vector2(side*(52+(44+30*i)*t),-6-(35+12*(i%3))*4*t*(1-t))
			stamp(self,FLOWER,at,Vector2.ONE*(10+2*i),1.0-t*t,side*(5*t+i))
