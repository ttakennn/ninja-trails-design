extends "res://map/dalat_sunny/sunny_route/route_enemy.gd"

const CamelliaFx := preload("res://map/dalat_sunny/zone-6/scripts/camellia_fx.gd")
const ART := "res://map/dalat_sunny/zone-6/art/camellia/"
# Each sheet has two rows. The second value is the base frame rate.
const CLIPS := {
	&"idle":[preload(ART+"camellia-idle.png"),6],
	&"move":[preload(ART+"camellia-walk.png"),8],
	&"stomp":[preload(ART+"camellia-stomp.png"),8],
	&"toss":[preload(ART+"camellia-toss.png"),8],
	&"charge":[preload(ART+"camellia-charge.png"),10],
	&"hurt":[preload(ART+"camellia-hurt.png"),10],
	&"death":[preload(ART+"camellia-death.png"),8],
}
const WINDUP := 0.3
const TOSS_INTERVAL := 0.45
const REST := [1.8,1.4,1.0]
const CHARGE_TIME := 0.2
var _buds_left := 0
var _trail_delay := 0.0
var _west: float
var _east: float
var _destination: float

func configure(row: Dictionary, difficulty: int, player: CharacterBody2D) -> void:
	# Keep the original ID, arena and difficulty bonuses, skipping the old static pose.
	var config := row.duplicate()
	config.erase("art")
	super.configure(config,difficulty,player)

func _get_frames(_art: String, _cell: int) -> SpriteFrames:
	var frames := SpriteFrames.new()
	for clip: StringName in CLIPS:
		var sheet: Texture2D = CLIPS[clip][0]
		var columns := floori(sheet.get_width()/256.0)
		frames.add_animation(clip)
		frames.set_animation_speed(clip,CLIPS[clip][1])
		frames.set_animation_loop(clip,clip in [&"idle",&"move"])
		for i in range(columns*2):
			var cell := AtlasTexture.new()
			cell.atlas = sheet
			cell.region = Rect2(i%columns*256,256 if i >= columns else 0,256,256)
			cell.filter_clip = true
			frames.add_frame(clip,cell)
	return frames

func _ready() -> void:
	super._ready()
	_west = float(_row["arena"][0])+_size.x*0.5
	_east = float(_row["arena"][2])-_size.x*0.5
	_tint = Color.WHITE
	_sprite.modulate = _tint
	var edge := ShaderMaterial.new()
	edge.shader = preload("res://map/dalat_sunny/zone-6/shaders/camellia_edge.gdshader")
	edge.set_shader_parameter("openings",preload(ART+"camellia-openings.svg"))
	_sprite.material = edge
	_sprite.animation_changed.connect(func(): edge.set_shader_parameter("clip_index",CLIPS.keys().find(_sprite.animation)))
	_sprite.scale = Vector2.ONE * (_size.y/171.0)
	_sprite.position.y = (128.0-213.0)*_sprite.scale.y
	_set_heading(-1.0)
	_sprite.animation_finished.connect(_return_to_idle)

func _return_to_idle() -> void:
	if health > 0:
		_sprite.play(&"idle")

func _patrol(target_delta: Vector2) -> void:
	var distance := absf(target_delta.x)
	if distance > 640.0 or absf(target_delta.y) > 300.0:
		velocity.x = 0.0
		if _sprite.animation != &"hurt":
			_sprite.play(&"idle")
		return
	velocity.x = 0.0
	_set_heading(-1.0 if target_delta.x < 0.0 else 1.0)
	var preferred_range: float = [246.0,328.0,410.0][_difficulty]
	var skill := "stomp"
	if _difficulty == 2 and _attack != "charge" and distance >= 145.0 and distance <= 330.0 and _target.is_on_floor():
		skill = "charge"
	elif _difficulty > 0 and (not _target.is_on_floor() or _attack == "stomp" or (distance > preferred_range and _attack != "toss")):
		skill = "toss"
	elif _difficulty == 0 and distance > preferred_range:
		if _has_ground_ahead():
			velocity.x = _heading*_speed
		_sprite.play(&"move")
		return
	if _recovery > 0.0:
		return
	_begin_attack(skill,target_delta)

func _begin_attack(attack: String, target_delta: Vector2) -> void:
	super._begin_attack(attack,target_delta)
	_buds_left = randi_range(3,5) if attack == "toss" else 0
	_warn()

func _warn() -> void:
	_state = State.WINDUP
	_remaining = WINDUP
	_destination = _target.position.x
	if _attack == "charge":
		_destination = clampf(_destination,_west,_east)
	_set_heading(-1.0 if _destination < position.x else 1.0)
	var before := 5 if _attack == "toss" else 4
	_sprite.speed_scale = before/(_remaining*_sprite.sprite_frames.get_animation_speed(_attack))
	_sprite.play(_attack)
	_sprite.set_frame_and_progress(0,0.0)

func _release_attack() -> void:
	_state = State.ACTIVE
	_sprite.speed_scale = 1.0
	_sprite.set_frame_and_progress(5 if _attack == "toss" else 4,0.0)
	if _attack == "charge":
		_trail_delay = 0.0
		_remaining = CHARGE_TIME
		velocity.x = (_destination-position.x)/CHARGE_TIME
		return
	_remaining = 0.5
	if _attack == "toss":
		_buds_left -= 1
		_remaining = TOSS_INTERVAL-WINDUP if _buds_left > 0 else 0.375
	var effect := CamelliaFx.new()
	effect.position = position
	effect.heading = _heading
	effect.landing = _destination-position.x
	if _attack == "stomp":
		effect.spikes = maxi(1,ceili(absf(effect.landing)/CamelliaFx.STEP))
	effect.target = _target
	effect.body = _target_shape
	effect.damage = _damage
	get_parent().add_child(effect)

func _check_melee_hit() -> void:
	if _attack != "charge" or _has_hit or _remaining <= 0.0:
		return
	var size := (_target_shape.shape as RectangleShape2D).size
	var shoulder := Rect2(global_position-Vector2(_size.x*0.5,_size.y),_size)
	if shoulder.intersects(Rect2(_target_shape.global_position-size*0.5,size)):
		_has_hit = true
		_target.take_damage(_damage)

func _leave_shadow() -> void:
	var shadow := Sprite2D.new()
	shadow.texture = _sprite.sprite_frames.get_frame_texture(&"charge",_sprite.frame)
	shadow.material = _sprite.material
	shadow.scale = _sprite.scale
	shadow.flip_h = _sprite.flip_h
	shadow.position = position+_sprite.position
	shadow.z_index = z_index-1
	shadow.modulate = Color(1.0,0.46,0.39,0.52)
	get_parent().add_child(shadow)
	var fade := shadow.create_tween()
	fade.tween_property(shadow,"modulate:a",0.0,0.16)
	fade.tween_callback(shadow.queue_free)

func _physics_process(delta: float) -> void:
	if health <= 0:
		if _sprite.frame >= 6:
			_sprite.modulate.a = clampf((8.0-_sprite.frame-_sprite.frame_progress)*0.5,0.0,1.0)
		return
	if not is_instance_valid(_target) or _target.is_dead:
		return
	# Avoid an extra physics tick at the 300 ms and 150 ms boundaries.
	if is_equal_approx(_remaining,delta):
		_remaining = delta
	var was_active := _state == State.ACTIVE
	super._physics_process(delta)
	position.x = clampf(position.x,_west,_east)
	if _sprite.animation in [&"idle",&"move"]:
		queue_redraw()
	if _state == State.ACTIVE and _attack == "charge":
		_trail_delay -= delta
		if _trail_delay <= 0.0:
			_leave_shadow()
			_trail_delay += 0.04
		if (position.x-_destination)*_heading >= 0.0:
			position.x = _destination
		_check_melee_hit()
		if is_on_wall() or position.x == _destination:
			velocity.x = 0.0
			_remaining = 0.0
			_sprite.set_frame_and_progress(6,0.0)
	if was_active and _state == State.RECOVER:
		if _buds_left > 0:
			_warn()
		else:
			_remaining = REST[_difficulty]

func _draw() -> void:
	if health <= 0:
		return
	if _sprite.animation in [&"idle",&"move"]:
		CamelliaFx.ambient(self,_heading,_sprite.animation == &"move",_sprite.frame+_sprite.frame_progress)
	elif _state == State.WINDUP:
		var pulse := 0.65+0.25*sin(_time*22.0)
		if _attack == "toss":
			CamelliaFx.warning(self,_destination-position.x,pulse)
		else:
			var reach := _destination-position.x
			draw_line(Vector2(0,-3),Vector2(reach,-3),Color(Color("#ff6444"),pulse),5.0)
			draw_line(Vector2(reach-_heading*16,-15),Vector2(reach,-3),Color("#ffcf75"),4.0)
	elif _state == State.ACTIVE and _attack == "charge":
		CamelliaFx.paint(self,3,Vector2(-_heading*110,-20),166,_heading)
		if _has_hit:
			CamelliaFx.paint(self,2,Vector2(_heading*72,-73),106,1.0)
