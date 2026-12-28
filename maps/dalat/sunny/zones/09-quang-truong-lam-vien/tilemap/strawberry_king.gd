extends "res://map/dalat_sunny/sunny_route/route_enemy.gd"

const KingShot := preload("res://map/dalat_sunny/zone-9/scripts/king_shot.gd")
const ART := "res://map/dalat_sunny/zone-9/art/boss-vua-da-lat-"
const SHEETS := {
	"idle":preload(ART+"idle_v1.png"), "move":preload(ART+"move_v1.png"),
	"summon":preload(ART+"attack_v1.png"), "slam":preload(ART+"attack_v2.png"),
	"seed":preload(ART+"attack_v3.png"), "hurt":preload(ART+"hurt_v1.png"),
	"death":preload(ART+"death_v1.png"),
}
const WINDUP := Vector3(1.2,0.9,0.7)
const REST := Vector3(1.7,1.3,1.0)
# Zero-based event frames in the 25-frame sheets and time to finish each clip.
const RELEASE := {"summon":14,"slam":17,"seed":10}
const TAIL := {"summon":0.57,"slam":0.63,"seed":0.62}
const SEED_GAP := 0.4
const SEED_SPEED := Vector3(567,594,621)
const SUMMON_COUNT := Vector3i(1,2,4)
const GOLD := Color("#ffcd55")
const ROSE := Color("#ff4482")
const LIGHT := Color("#fff9cb")
var _spots: Array[Vector2] = []
var _elapsed := 0.0
var _fired := 0
var _glints := Node2D.new()

func _get_frames(_art: String, _cell: int) -> SpriteFrames:
	var frames := SpriteFrames.new()
	for clip: String in SHEETS:
		frames.add_animation(clip)
		frames.set_animation_loop(clip,clip in ["idle","move"])
		frames.set_animation_speed(clip,65.0 if clip == "hurt" else 25.0)
		for i in 25:
			var tile := AtlasTexture.new()
			tile.atlas = SHEETS[clip]
			tile.region = Rect2(i%5*256,floori(i/5.0)*256,256,256)
			tile.filter_clip = true
			frames.add_frame(clip,tile)
	return frames

func _ready() -> void:
	super._ready()
	_tint = Color.WHITE
	_sprite.modulate = _tint
	_sprite.scale = Vector2.ONE*1.6
	_sprite.position.y = (128-186)*1.6
	_size = Vector2(202,166)
	for collider: CollisionShape2D in [get_child(0),_hurtbox.get_child(0)]:
		(collider.shape as RectangleShape2D).size = _size
		collider.position.y = -_size.y/2
	_set_heading(-1.0)
	add_child(_glints)
	_glints.draw.connect(_draw_glints)

func _physics_process(delta: float) -> void:
	_time += delta
	queue_redraw()
	_glints.queue_redraw()
	if health <= 0:
		_sprite.modulate.a = 1-smoothstep(15.0,24.0,_sprite.frame)
		return
	if not is_instance_valid(_target) or _target.is_dead:
		return
	_flash = maxf(0.0,_flash-delta)
	_sprite.modulate = Color(1.55,1.28,1.12) if _flash > 0.0 else Color.WHITE
	_remaining -= delta
	if _attack == "seed" and _state in [State.WINDUP,State.ACTIVE] and _fired <= _difficulty:
		_set_heading(-1.0 if _target_shape.global_position.x < global_position.x else 1.0)
	match _state:
		State.PATROL:
			var dx := _target.global_position.x-global_position.x
			_set_heading(-1.0 if dx < 0 else 1.0)
			if absf(dx) > 920.0 and _attack_count == 0:
				return
			_recovery -= delta
			if _recovery <= 0.0:
				_start_skill()
			else:
				var goal := _home.x+_heading*_patrol_range if absf(dx)>210 and _attack_count>0 else position.x
				var moving := not is_equal_approx(goal,position.x)
				position.x = move_toward(position.x,goal,_speed*delta)
				if _sprite.animation != &"hurt" or not _sprite.is_playing():
					_sprite.play(&"move" if moving else &"idle")
		State.WINDUP:
			var t := clampf(1.0-_remaining/WINDUP[_difficulty],0,1)
			if _attack == "slam":
				# Keep the feet and hurtbox on the same arc until the landing pose.
				var jump := clampf((t-0.42)/0.58,0,1)
				position.y = _home.y-98.0*sin(PI*jump)
				_sprite.frame = floori(12*t/0.42) if t < 0.42 else mini(16,12+floori(jump*5))
			else:
				_sprite.frame = floori(t*int(RELEASE[_attack]))
			if _remaining <= 0.0:
				position.y = _home.y
				_state = State.ACTIVE
				_elapsed = 0.0
				_active_frame()
		State.ACTIVE:
			_elapsed += delta
			_active_frame()
			if _elapsed >= float(TAIL[_attack]):
				_state = State.PATROL
				_recovery = REST[_difficulty]
				_sprite.play(&"idle")

func _start_skill() -> void:
	_attack = ["summon","slam","seed"][_attack_count%3]
	if _attack == "summon":
		_pick_spots()
		if _spots.is_empty():
			_attack_count += 1
			_attack = "slam"
	_attack_count += 1
	_state = State.WINDUP
	_remaining = WINDUP[_difficulty]
	_fired = 0
	_sprite.play(_attack)
	_sprite.pause()
	_sprite.frame = 0

func _mouth() -> Vector2:
	return Vector2(_heading*98,-71)

func _seed_direction() -> Vector2:
	var offset := _target_shape.global_position-global_position-_mouth()
	return Vector2(_heading,0) if offset.is_zero_approx() else offset.normalized()

func _seed_charge() -> float:
	if _state == State.WINDUP:
		return clampf(1.0-_remaining/WINDUP[_difficulty],0,1)
	return smoothstep(0.16,SEED_GAP,_elapsed) if _fired <= _difficulty else 0.0

func _active_frame() -> void:
	if _attack == "seed" and _fired <= _difficulty and (_fired == 0 or _elapsed+0.00001 >= SEED_GAP):
		# Keep the fractional tick. Only the final shot plays the full recovery.
		_elapsed = maxf(0.0,_elapsed-SEED_GAP)
		var shot := KingShot.new()
		shot.configure(global_position+_mouth(),_seed_direction()*SEED_SPEED[_difficulty],0,_damage,_target,false,0)
		add_child(shot)
		_fired += 1
	var first: int = RELEASE[_attack]
	if _attack == "seed" and _fired <= _difficulty:
		_sprite.frame = first+roundi(5*sin(PI*_elapsed/SEED_GAP))
	else:
		_sprite.frame = mini(24,first+floori((25-first)*_elapsed/float(TAIL[_attack])))
	match _attack:
		"summon":
			while _fired < _spots.size() and (_fired < 2 or _elapsed >= 0.12):
				var feet := _spots[_fired]
				_fired += 1
				if _spot_free(feet):
					_summon_at(feet)
		"slam":
			if _fired == 0:
				_fired = 1
				if absf(_target.global_position.x-global_position.x) <= 145.0 and _target.is_on_floor():
					_target.take_damage(_damage)
				_wave_pair(0.0)
			if _difficulty == 2 and _fired == 1 and _elapsed >= 0.35:
				_fired = 2
				_wave_pair(0.0)

func _wave_pair(delay: float) -> void:
	for direction: float in [-1.0,1.0]:
		var wave := KingShot.new()
		wave.configure(global_position+Vector2(direction*76,-10),Vector2(direction*480,0),0,_damage,_target,true,delay)
		add_child(wave)

func _spot_free(feet: Vector2) -> bool:
	if absf(feet.x-_target.global_position.x) < 90.0:
		return false
	for unit in _summons:
		if is_instance_valid(unit) and unit.get("health") > 0 and absf(feet.x-unit.global_position.x) < 80:
			return false
	return true

func _pick_spots() -> void:
	_spots.clear()
	for i in range(_summons.size()-1,-1,-1):
		if not is_instance_valid(_summons[i]) or _summons[i].get("health") <= 0:
			_summons.remove_at(i)
	var count := mini(SUMMON_COUNT[_difficulty],2+_difficulty-_summons.size())
	# All candidates lie on the continuous plaza floor inside the two pillars.
	for distance: float in [300.0,460.0,215.0,555.0]:
		for side: float in [_heading,-_heading]:
			if _spots.size() >= count:
				return
			var feet := to_global(Vector2(_home.x-position.x+side*distance,0))
			if absf(feet.x-global_position.x) >= 170 and _spot_free(feet):
				_spots.append(feet)

func _summon_at(feet: Vector2) -> void:
	var unit := preload("res://map/dalat_sunny/enemy.gd").new()
	unit.setup("slime",_difficulty,_target,85.0)
	unit.top_level = true
	unit.position = feet
	add_child(unit)
	_summons.append(unit)

func _finish_defeat() -> void:
	position.y = _home.y
	for child in get_children():
		if child is KingShot:
			child.queue_free()
	_tint = Color.WHITE
	super._finish_defeat()

func slam_shake() -> Vector2:
	if _state != State.ACTIVE or _attack != "slam" or _elapsed > 0.18:
		return Vector2.ZERO
	return Vector2(sin(_elapsed*97)*2,cos(_elapsed*123)*4)*(1.0-_elapsed/0.18)

func _ring(at: Vector2, radius: float, intensity: float) -> void:
	draw_set_transform(at,0,Vector2(1,0.24))
	draw_circle(Vector2.ZERO,radius,Color(ROSE,intensity*0.25))
	draw_arc(Vector2.ZERO,radius,0,TAU,64,Color(ROSE,intensity*0.55),15,true)
	draw_arc(Vector2.ZERO,radius,0,TAU,64,Color(LIGHT,intensity),4,true)
	for i in 8:
		var angle := i*TAU/8+_time*2.2
		draw_arc(Vector2.ZERO,radius*0.8,angle,angle+0.53,8,Color(GOLD,intensity),5,true)
		draw_circle(Vector2.RIGHT.rotated(angle)*radius,4,Color(LIGHT,intensity))
	draw_set_transform(Vector2.ZERO)

func _draw() -> void:
	if health <= 0:
		return
	var floor_at := Vector2(0,_home.y-position.y)
	draw_set_transform(floor_at,0,Vector2(1,0.115))
	draw_circle(Vector2.ZERO,106-floor_at.y*0.3,Color("#46153c55"))
	draw_set_transform(Vector2.ZERO)
	var charging := _state == State.WINDUP
	if not charging and _state != State.ACTIVE:
		return
	var t := clampf(1.0-_remaining/WINDUP[_difficulty],0,1)
	if _attack == "summon":
		for i in _spots.size():
			var at := to_local(_spots[i])
			var age := _elapsed-(0.12 if i>=2 else 0.0)
			var glow := t if charging else clampf(1.0-age/0.48,0,1)
			_ring(at,34+27*t,glow)
			for j in 12:
				var rise := fposmod(_time*1.45+j*0.618,1.0)
				var point := at+Vector2(48*cos(_time*4+j*2.4),-rise*114)
				draw_line(point,point+Vector2(0,14),Color(GOLD,glow*(1-rise)),3,true)
				draw_circle(point,3,Color(LIGHT,glow*(1-rise)))
	elif _attack == "slam":
		if charging:
			_ring(floor_at,145,0.45+0.55*t)
			_ring(floor_at,145*(1-t),0.9)
		else:
			if _difficulty == 2 and _elapsed < 0.35:
				_ring(floor_at,185-260*_elapsed,0.5+_elapsed)
			var age := _elapsed-(0.35 if _fired == 2 else 0.0)
			_ring(floor_at,122+age*430,maxf(0.0,1-age*3.6))
			var crack := PackedVector2Array([Vector2(68,0),Vector2(122,7),Vector2(144,2),Vector2(163,13),Vector2(202,5)])
			for side: float in [-1.0,1.0]:
				draw_set_transform(Vector2.ZERO,0,Vector2(side,1))
				draw_polyline(crack,Color(ROSE,1-_elapsed/0.65),8,true)
				draw_polyline(crack,Color(LIGHT,1-_elapsed/0.65),2,true)
			draw_set_transform(Vector2.ZERO)
	elif _attack == "seed" and is_instance_valid(_target_shape):
		var charge := _seed_charge()
		if charge > 0.0:
			var aim := _seed_direction()
			for i in 24:
				var at := _mouth()+aim*(22*i)
				draw_line(at,at+aim*13,Color(LIGHT,charge*(1-i/26.0)),2.5,true)

func _star(at: Vector2, radius: float, color: Color) -> void:
	_glints.draw_circle(at,radius*1.3,Color(color,0.18*color.a))
	_glints.draw_line(at-Vector2(radius,0),at+Vector2(radius,0),color,2,true)
	_glints.draw_line(at-Vector2(0,radius),at+Vector2(0,radius),color,2,true)
	_glints.draw_circle(at,radius*0.36,Color(LIGHT,color.a))

func _landing_dust(age: float, strength: float) -> void:
	var t := age/0.46
	if t < 0.0 or t >= 1.0:
		return
	var width := (102+98*sin(t*PI*0.84))*strength
	var height := width*0.8
	var center := 107+strength*155*t*(2-t)
	var rect := Rect2(center-width/2,5-0.72*height-13*t*t,width,height)
	for side: float in [-1.0,1.0]:
		_glints.draw_set_transform(Vector2.ZERO,0,Vector2(side,1))
		for i in 4:
			KingShot.paint_fx(_glints,i,rect,strength*(1.0-absf(t*4-i)))
	_glints.draw_set_transform(Vector2.ZERO)

func _draw_glints() -> void:
	if health <= 0:
		var fade := _sprite.frame/24.0
		for i in 22:
			_star(Vector2(sin(i*7.5)*160*fade,-66-(72+i%6*35)*fade),7,Color(GOLD,sin(PI*fade)))
		return
	var charging := _state == State.WINDUP
	var t := clampf(1-_remaining/WINDUP[_difficulty],0,1)
	if _sprite.animation == &"idle":
		var peak := maxf(0,1-absf(_sprite.frame-8)/5.0)
		if peak > 0:
			_star(Vector2(31*_heading,-203),10*peak,Color(LIGHT,peak))
	if _sprite.animation == &"move":
		for i in 5:
			var drift := fposmod(_time*3+i*0.2,1.0)
			_star(Vector2(-_heading*(75+drift*85),-6-drift*28),4,Color(GOLD,1-drift))
	if _state != State.ACTIVE and not charging:
		return
	if _attack == "summon":
		var crown := Vector2(18*_heading,-183+43*smoothstep(7.0,10.0,_sprite.frame)*(1-smoothstep(18.0,23.0,_sprite.frame)))
		var power := t if charging else maxf(0.0,1-_elapsed/0.57)
		for i in 7:
			_glints.draw_circle(crown,9+i*7,Color(GOLD,0.085*power))
		for i in 10:
			var ray := Vector2.RIGHT.rotated(i*TAU/10+_time*2.5)
			_star(crown+ray*(64-22*power),6*power,Color(LIGHT if i%2 else ROSE,power))
	elif _attack == "seed":
		var charge := _seed_charge()
		var power := charge if charging else maxf(charge,1-_elapsed/0.16)
		var muzzle := _mouth() if not charging else Vector2(_heading*54,-56).lerp(_mouth(),smoothstep(0.8,0.92,t))
		for i in 6:
			_glints.draw_circle(muzzle,(7+i*5)*power,Color(ROSE,0.12*power))
		_star(muzzle,19*power,Color(LIGHT,power))
		if charge > 0.0:
			var phase := _time*5
			var radius := 29-10*charge
			_glints.draw_arc(muzzle,radius,0,TAU,32,Color(ROSE,charge*0.8),4,true)
			_glints.draw_arc(muzzle,radius,phase,phase+PI*1.6,32,Color(GOLD,charge),2,true)
			_star(muzzle+Vector2.RIGHT.rotated(phase)*radius,5,Color(LIGHT,charge))
		elif power > 0.0:
			var size := 62.0-30.0*power
			KingShot.paint_fx(_glints,4,Rect2(muzzle-Vector2.ONE*size/2,Vector2.ONE*size),power)
	elif not charging:
		_landing_dust(_elapsed,1.0)
		if _fired == 2:
			_landing_dust((_elapsed-0.35)*1.7,0.72)
		var age := _elapsed-(0.35 if _fired == 2 else 0.0)
		for i in 24:
			var at := Vector2((1 if i%2 else -1)*(80+age*(150+i%7*73)),age*(610*age-120-56*(i%6)))
			if at.y < 0:
				_star(at,4+i%4,Color(ROSE if i%3==0 else GOLD,maxf(0,1-age*1.8)))
