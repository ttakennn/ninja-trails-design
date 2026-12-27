extends "res://map/dalat_sunny/sunny_route/route_enemy.gd"

const ART := "res://map/dalat_sunny/map_final/datanla06/art/adventure/"
const CELLS := {"bee":92,"squirrel":98,"hydrangea":96}

func _ready() -> void:
	super._ready()
	_sprite.scale = Vector2.ONE
	_sprite.position.y = {"bee":-35,"squirrel":-36,"hydrangea":-40}[_kind]

# Native-size sheets contain the existing clips back-to-back in eight columns.
func _get_frames(art: String, _cell: int) -> SpriteFrames:
	var key := ART+art+".png"
	if _frame_cache.has(key):
		return _frame_cache[key]
	var sheet := load(key) as Texture2D
	var size: int = CELLS[art]
	var frames := SpriteFrames.new()
	var index := 0
	for clip: String in ANIMATIONS[art]:
		var settings: Array = ANIMATIONS[art][clip]
		frames.add_animation(clip)
		frames.set_animation_speed(clip,settings[3])
		frames.set_animation_loop(clip,settings[4])
		for i in int(settings[2]):
			var frame := AtlasTexture.new()
			frame.atlas = sheet
			frame.region = Rect2(index%8*size,floori(index/8.0)*size,size,size)
			frame.filter_clip = true
			frames.add_frame(clip,frame)
			index += 1
	_frame_cache[key] = frames
	return frames
