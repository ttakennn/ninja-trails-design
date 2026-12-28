extends "res://map/dalat_sunny/sunny_route/route_enemy.gd"

const ART := "res://map/dalat_sunny/zone-5/art/golem/"
const GolemFx := preload("res://map/dalat_sunny/zone-5/scripts/golem_fx.gd")
const GolemRock := preload("res://map/dalat_sunny/zone-5/scripts/golem_rock.gd")
const SlamWave := preload("res://map/dalat_sunny/zone-5/scripts/slam_wave.gd")
const CLIPS := {
	&"idle":[preload(ART + "Golem-idle_v1.png"),18],
	&"move":[preload(ART + "Golem-walk_v1.png"),20],
	&"slam":[preload(ART + "Golem-attack_v1.png"),25],
	&"rock":[preload(ART + "Golem-attack_v2.png"),25],
}
# Zero-based frames where the fists land and the rock leaves the hand.
const RELEASE := {"slam":13,"rock":19}

func _get_frames(_art: String, _cell: int) -> SpriteFrames:
	var frames := SpriteFrames.new()
	for clip: StringName in CLIPS:
		frames.add_animation(clip)
		frames.set_animation_speed(clip,CLIPS[clip][1])
		frames.set_animation_loop(clip,clip in [&"idle",&"move"])
		for i in range(23 if clip == &"rock" else 25):
			var cell := AtlasTexture.new()
			cell.atlas = CLIPS[clip][0]
			cell.region = Rect2(i%5*256,floori(i/5.0)*256,256,256)
			cell.filter_clip = true
			frames.add_frame(clip,cell)
	return frames

func _ready() -> void:
	super._ready()
	_tint = Color.WHITE
	_sprite.modulate = _tint
	var outline := ShaderMaterial.new()
	outline.shader = preload("res://map/dalat_sunny/zone-5/shaders/golem_edge.gdshader")
	_sprite.material = outline
	_sprite.scale = Vector2.ONE * (141.0 / 159.0)
	_sprite.position.y = (128.0 - 205.0) * _sprite.scale.y
	_sprite.animation_finished.connect(_return_to_idle)
	_set_heading(-1.0)
	var fx := GolemFx.new()
	fx.sprite = _sprite
	fx.radius = _slam_radius() / _sprite.scale.x
	add_child(fx)

func _make_rock() -> RouteShot:
	return GolemRock.new()

func _draw() -> void:
	# The purple warning on the floor replaces the default slam rectangle.
	if _attack != "slam":
		super._draw()

func _begin_attack(attack: String, target_delta: Vector2) -> void:
	super._begin_attack(attack,target_delta)
	# Match the existing difficulty-dependent windup without changing damage timing.
	_sprite.speed_scale = RELEASE[attack] / (_remaining * CLIPS[attack][1])
	_sprite.play(attack)
	_sprite.set_frame_and_progress(0,0.0)

func _release_attack() -> void:
	super._release_attack()
	_sprite.set_frame_and_progress(RELEASE[_attack],0.0)
	if _attack == "slam":
		var wave := SlamWave.new()
		wave.position = position
		wave.target = _target
		wave.body = _target_shape
		wave.damage = _damage
		get_parent().add_child(wave)

func _check_melee_hit() -> void:
	# Both fronts share one hit. Do not also apply the inherited instant area hit.
	if _attack != "slam":
		super._check_melee_hit()

func _return_to_idle() -> void:
	_sprite.speed_scale = 1.0
	_sprite.play(&"idle")
