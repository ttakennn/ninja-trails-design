extends "res://map/dalat_sunny/sunny_route/route_shot.gd"

const ROSE := Color("#ff377a")
const GOLD := Color("#ffca46")
const LIGHT := Color("#fffac7")
const FX := preload("res://map/dalat_sunny/zone-9/art/king-fx-192.png")
const MAGIC := preload("res://map/dalat_sunny/zone-9/art/king-magic-320.png")
var _burst := 0.0

# Cells 0–3 are ground dust, 4–7 are berry splashes and 8 is the projectile.
static func paint_fx(canvas: Node2D, cell: int, rect: Rect2, opacity: float) -> void:
	if opacity <= 0.0:
		return
	var region := Rect2(cell%3*192,floori(cell/3.0)*192,192,192)
	canvas.draw_texture_rect_region(FX,rect,region,Color(Color.WHITE,opacity))

func _physics_process(delta: float) -> void:
	super._physics_process(delta)
	queue_redraw()

func _impact(at: Vector2) -> void:
	position = at
	set_physics_process(false)
	var burst := create_tween()
	burst.tween_method(_burst_frame,0.0,1.0,0.23)
	burst.tween_callback(queue_free)

func _burst_frame(t: float) -> void:
	_burst = t
	queue_redraw()

func _draw() -> void:
	if _delay > 0.0:
		return
	if _burst > 0.0:
		if not _wave:
			var phase := _burst*4.0
			var radius := 42.0+32.0*_burst
			var rect := Rect2(-radius,-radius,2*radius,2*radius)
			for i in 4:
				paint_fx(self,4+i,rect,1.0-absf(phase-i))
			return
		draw_arc(Vector2.ZERO,6.0+32.0*_burst,0,TAU,32,Color(LIGHT,1.0-_burst),3,true)
		for i in 9:
			var ray := Vector2.RIGHT.rotated(i*TAU/9.0)
			var tip := ray*(12.0+_burst*(34.0+8.0*(i%3)))
			draw_line(tip-ray*10.0,tip,Color(GOLD if i%2 else ROSE,1.0-_burst),4,true)
		return
	if _wave:
		draw_set_transform(Vector2.ZERO,0,Vector2(signf(_motion.x),1))
		# Anchor the bright leading edge to the moving contact point.
		var frame: int = [0,1,2,1][floori(_age*16)%4]
		var width := 122.0+74.0*smoothstep(0.0,0.17,_age)
		var height := width*0.5
		var rect := Rect2(-width*0.81,9-height*0.82,width,height)
		var region := Rect2(frame%2*320,floori(frame/2.0)*160,320,160)
		draw_texture_rect_region(MAGIC,rect,region,Color(Color.WHITE,1-smoothstep(1.46,1.55,_age)))
		for i in 6:
			var t := fposmod(_age*3.8+i*0.167,1.0)
			var at := Vector2(-t*width*0.82,-9-t*(46+16*(i%3)))
			draw_line(at,at+Vector2(12,7)*(1-t),Color(LIGHT,1-t),2,true)
	else:
		var angle := _motion.angle()
		# Bend only the ribbon, keeping the berry centered on its hitbox.
		var previous := 0.0
		for i in 10:
			var t := (i+1)/10.0
			var lift := 5.0*t*t*sin(_age*14.0-t*5.5)
			var strip := Transform2D(Vector2(1,(previous-lift)/6.2),Vector2.DOWN,Vector2(-31-6.2*(i+1),lift))
			draw_set_transform_matrix(strip.rotated(angle))
			draw_texture_rect_region(MAGIC,Rect2(0,-32,6.2,64),Rect2(464-i*16,160,16,160))
			previous = lift
		draw_set_transform(Vector2.ZERO,angle)
		draw_texture_rect_region(MAGIC,Rect2(-31,-32,62,64),Rect2(480,160,160,160))
		for i in 3:
			var phase := _age*12+i*TAU/3
			var spark := Vector2(cos(phase)*27,sin(phase)*20)
			draw_circle(spark,3.5,Color(GOLD,0.45))
			draw_circle(spark,1.6,LIGHT)
