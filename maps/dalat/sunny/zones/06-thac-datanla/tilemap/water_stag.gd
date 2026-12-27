extends "res://map/dalat_sunny/sunny_route/route_enemy.gd"

const Torrent := preload("res://map/dalat_sunny/map_final/datanla06/torrent.gd")
const STAG := preload("res://map/dalat_sunny/map_final/datanla06/art/adventure/stag.png")
const AQUA := Color("#89faff")
const WEST := 8190.0
const EAST := 9160.0
var _rain_center := 0.0

func _ready() -> void:
	_kind = "secret_boss"
	super._ready()
	max_health = Vector3i(180,255,340)[_difficulty]
	health = max_health
	_size = Vector2(206,115)
	for shape: CollisionShape2D in [get_child(0),_hurtbox.get_child(0)]:
		(shape.shape as RectangleShape2D).size = _size
		shape.position.y = -_size.y*0.5
	_tint = Color.WHITE
	_sprite.modulate = _tint
	_sprite.scale = Vector2.ONE
	_sprite.position.y = -114.0
	_set_heading(-1.0)

func _get_frames(_art: String, _cell: int) -> SpriteFrames:
	var frames := SpriteFrames.new()
	frames.rename_animation(&"default",&"idle")
	frames.add_frame(&"idle",STAG)
	return frames

func _set_heading(heading: float) -> void:
	_heading = heading
	_sprite.flip_h = heading > 0.0

func _enraged() -> bool:
	return _difficulty == 2 and health <= 0.3*max_health

func _patrol(target_delta: Vector2) -> void:
	velocity.x = 0.0
	if absf(target_delta.x) > 625.0:
		return
	_set_heading(-1.0 if target_delta.x < 0.0 else 1.0)
	if absf(target_delta.x) > 510.0 and position.x > WEST and position.x < EAST:
		velocity.x = _heading*115.0
		return
	if _recovery > 0.0:
		return
	var attack := "sting" if _attack_count % 2 == 0 else "tide"
	if _difficulty > 0:
		if (not _target.is_on_floor() or absf(target_delta.x) > 350.0) and _attack != "rain":
			attack = "rain"
		elif absf(target_delta.x) < 190.0 and _attack != "tide":
			attack = "tide"
		else:
			attack = "sting" if _attack != "sting" else "tide"
	_rain_center = clampf(_aim_position().x,WEST-70,EAST+45)
	_begin_attack(attack,target_delta)
	if _enraged():
		_remaining *= 0.8

func _release_attack() -> void:
	_state = State.ACTIVE
	_remaining = 0.32
	match _attack:
		"sting":
			var speed := 770.0 if _enraged() else 610.0
			_remaining = 510.0/speed
			velocity.x = _heading*speed
		"tide":
			_send_waves()
		"rain":
			for dx in [-144,0,144]:
				_fire(Vector2(_rain_center+dx,48),Vector2(0,440),false)
			if _enraged():
				_send_waves()

func _send_waves() -> void:
	for side in [-1,1]:
		_fire(global_position-Vector2(0,10),Vector2(side*456,0),true)

func _fire(at: Vector2, motion: Vector2, wave: bool) -> void:
	var shot := Torrent.new()
	shot.configure(at,motion,0.0,_damage,_target,wave,0.0)
	add_child(shot)

func _physics_process(delta: float) -> void:
	super._physics_process(delta)
	if health <= 0:
		return
	position.x = clampf(position.x,WEST,EAST)
	if _state == State.ACTIVE and _attack == "sting" and (position.x == WEST or position.x == EAST):
		_remaining = 0.0
	var lift := 0.0
	if _state == State.WINDUP:
		_sprite.rotation = -_heading*0.075
		if _attack == "tide":
			lift = 32.0*sin(clampf(_remaining/0.7,0.0,1.0)*PI)
	else:
		_sprite.rotation = 0.0
		if absf(velocity.x) > 0.0:
			lift = 9.0*absf(sin(_time*17.0))
	_sprite.position.y = -114.0-lift

func _draw() -> void:
	if health <= 0 or _state != State.WINDUP:
		return
	var pulse := 0.6+0.35*sin(_time*25.0)
	var horn := Vector2(_heading*70,-168)
	draw_circle(horn,29,Color(AQUA,0.24*pulse))
	draw_arc(horn,18.0+7.0*pulse,0,TAU,24,Color(AQUA,pulse),2.0,true)
	if _attack == "rain":
		for dx in [-144,0,144]:
			var at := Vector2(_rain_center+dx-global_position.x,0)
			draw_line(at,at-Vector2(0,425),Color(AQUA,0.32),4.0)
			draw_line(at-Vector2(22,1),at+Vector2(22,-1),AQUA,4.0)
	elif _attack == "tide":
		draw_line(Vector2(-200,-3),Vector2(200,-3),Color(AQUA,pulse),6.0)
	else:
		var reach := clampf(position.x+_heading*510,WEST,EAST)-position.x
		draw_line(Vector2.ZERO,Vector2(reach,0),Color(AQUA,pulse),4.0)
