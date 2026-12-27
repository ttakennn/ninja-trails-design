extends "res://map/dalat_sunny/sunny_route/field_object.gd"

const ART := "res://map/dalat_sunny/map_final/conservatory05/art/nursery/"
const FPS := 25
const BREAK_FRAME := 8
const INTRO_FRAMES := 36
const LOOP_FRAMES := 120

var _portal := Sprite2D.new()
var _elapsed := 0.0
@onready var _unlock: Texture2D = load(ART + "portal-unlock.png")
@onready var _loop: Texture2D = load(ART + "portal-loop.png")

func _ready() -> void:
	super._ready()
	set_process(false)
	_portal.z_index = _art.z_index
	add_child(_portal)

func _hit() -> void:
	super._hit()
	if _hits == hit_limit:
		_art.texture = layout.texture(row["textures"][1])
		_portal.texture = _unlock
		_portal.hframes = 6
		_portal.vframes = 6
		_portal.position = Vector2(0,-72)
		set_process(true)

func restore_open() -> void:
	super.restore_open()
	_elapsed = float(INTRO_FRAMES) / FPS
	_start_loop()
	set_process(true)

func _start_loop() -> void:
	_setup_loop(_portal,_loop)

static func _setup_loop(portal: Sprite2D, sheet: Texture2D) -> void:
	portal.texture = sheet
	portal.hframes = 10
	portal.vframes = 12
	portal.position = Vector2(0,-76)
	portal.frame = 0

static func add_exit(parent: Node2D, feet: Vector2) -> void:
	var portal := Sprite2D.new()
	_setup_loop(portal,load(ART + "exit-portal-loop.png"))
	portal.position += feet
	portal.z_index = -3
	parent.add_child(portal)
	var glow := ColorRect.new()
	glow.mouse_filter = Control.MOUSE_FILTER_IGNORE
	glow.position = feet - Vector2(112,360)
	glow.size = Vector2(224,368)
	glow.z_index = -4
	var light := ShaderMaterial.new()
	light.shader = preload("res://map/dalat_sunny/map_final/conservatory05/nursery_arch.gdshader")
	glow.material = light
	parent.add_child(glow)
	portal.create_tween().set_loops().tween_method(
		func(t: float):
			portal.frame = int(t * FPS) % LOOP_FRAMES
			light.set_shader_parameter("phase",t * FPS / LOOP_FRAMES),
		0.0,float(LOOP_FRAMES) / FPS,float(LOOP_FRAMES) / FPS)

func _process(delta: float) -> void:
	_elapsed += delta
	var index := int(_elapsed * FPS)
	if _portal.texture == _unlock and index >= BREAK_FRAME and _portal.frame < BREAK_FRAME:
		_art.texture = layout.texture(row["textures"][-1])
	if index >= INTRO_FRAMES:
		if _portal.texture == _unlock:
			_start_loop()
		index = (index - INTRO_FRAMES) % LOOP_FRAMES
	_portal.frame = index
