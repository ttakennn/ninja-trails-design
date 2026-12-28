extends Node2D

const ART := "res://map/dalat_sunny/zone-6/art/adventure/"
const START := 4680
const END := 9360
const TOP := -60
# Painted banks on each plate. Stone ledges and the timber deck keep their own artwork.
const BANKS := {
	"approved_waterfall": ["arrival_bank","waterfall_overhang","forest_bank"],
	"datanla_extension": ["bridge_approach","mill_approach","guardian_grove"],
}
# Fade the overlay into the original painted banks. Coordinates are in world pixels.
const BANK_LIMITS := {
	"arrival_bank":Vector2(-256,739), "waterfall_overhang":Vector2(2439,10000),
	"mill_approach":Vector2(6056,6650), "guardian_grove":Vector2(7422,10000),
}
const BANK_SHADER := preload("res://map/dalat_sunny/zone-6/shaders/bank.gdshader")
const DECK := [515,636,768,904,1032,1158]
const STEPS := [Vector2(2110,501),Vector2(2350,420),Vector2(2590,340)]
const LEDGES := [
	["bridge_lookout",118,335,401], ["bridge_bough",969,1456,271],
	["bridge_west",335,515,543], ["bridge_east",1158,1346,543],
	["mill_aqueduct",1588,2092,296], ["stream_west",2046,2275,664],
	["stream_middle",2350,2458,546], ["stream_east",2418,2637,664],
	["chest_step",2713,2818,453], ["chest_rock",2775,2966,347],
	["grove_step",3118,3386,468], ["grove_lookout",3135,3310,406],
	["grove_bough",4196,4520,272],
]

var hero: CharacterBody2D
var feet_offset: Vector2
var difficulty: int
var _wheel: Sprite2D
var _steps: Array[AnimatableBody2D] = []
var _boards: Array[AnimatableBody2D] = []
var _time := 0.0

# Positions in the extension are measured from the top-left of the 4680 x 824 plate.
static func apply(zones: Dictionary) -> void:
	var area: Dictionary = zones["z06"]
	area["props"] = area["props"].filter(func(row: Dictionary) -> bool: return row["id"] == "approved_waterfall")
	for moving: Dictionary in area["moving"]:
		if moving["id"] == "datanla_flying_stone":
			moving["prop"]["texture"] = "res://map/dalat_sunny/zone-6/art/datanla-cave-flying-stone-watercolor.png"
	area["size"][0] = END
	for portal: Dictionary in area["portals"]:
		if portal["id"] == "main_6":
			portal["at"] = [END,479]
	for portal: Dictionary in zones["z07"]["portals"]:
		if portal["id"] == "back_6":
			portal["landing"] = [END-100,479]

	area["props"].append({"id":"datanla_extension","texture":ART+"extension.png",
		"rect":[START,TOP,4680,824],"flip":false,"opacity":1.0,"motion":1.0,"z":-20})
	_bank(area,"bridge_approach",[[0,539],[75,535],[320,535],[346,543]])
	_bank(area,"mill_approach",[[1336,543],[1360,535],[1748,535],[1800,577],[1827,583],[2026,583]])
	_bank(area,"guardian_grove",[[2678,584],[2774,584],[2836,536],[3070,536],[3160,535],[4560,535],[4680,539]])
	for ledge: Array in LEDGES:
		area["surfaces"].append({"id":ledge[0],"type":"one_way","draw_terrain":false,
			"points":[[START+ledge[1],TOP+ledge[3]],[START+ledge[2],TOP+ledge[3]]]})
	area["water"].append([START+346,TOP+734,990,220])
	area["water"].append([START+2026,TOP+705,652,250])

	area["enemies"] = [
		{"id":"z06:arrival_slime","kind":"slime","feet":[388,560],"patrol":85},
		{"id":"z06:shelf_slime","kind":"slime","feet":[2710,378],"patrol":30},
		{"id":"z06:forest_edge_flower","kind":"hydrangea","feet":[3124,377],"patrol":85},
		{"id":"z06:forest_connector_squirrel","kind":"squirrel","feet":[4094,481],"patrol":85,"levels":["medium","hard"]},
		{"id":"z06:forest_connector_slime","kind":"slime","feet":[4417,479],"patrol":60,"levels":["medium","hard"]},
		{"id":"z06:grove_slime","kind":"slime","feet":[8400,475],"patrol":68},
	]
	area["chests"] = [
		{"id":"z06_room:chest","style":"universal","feet":[2800,378],"requires_defeats":["z06:shelf_slime","z06:forest_edge_flower"],"levels":["medium","hard"],"secret":true},
		{"id":"z06:mill_chest","style":"universal","feet":[7556,287],"requires_defeats":["z06:mill_flower"]},
		{"id":"z06:grove_chest","style":"universal","feet":[8840,475],"requires_defeats":["z06:grove_slime","z06:grove_flower"]},
		{"id":"z06:grove_bough_chest","style":"universal","feet":[9120,212],"requires_defeats":["z06:grove_bough_scout"],"levels":["hard"]},
		{"id":"z06:bough_chest","style":"universal","feet":[5990,211],"requires_defeats":["z06:bough_scout","z06:bough_bee"],"levels":["hard"]},
	]
	_enemy(area,"bridge_scout","squirrel",244,401,65)
	_enemy(area,"bridge_bee","bee",875,458,235)
	_enemy(area,"mill_flower","hydrangea",1874,583,0)
	_enemy(area,"bough_scout","squirrel",1120,271,70,2)
	_enemy(area,"bough_bee","bee",1430,195,25,2)
	_enemy(area,"aqueduct_flower","hydrangea",1730,296,0,2)
	_enemy(area,"grove_scout","squirrel",3224,406,52,1)
	_enemy(area,"grove_flower","hydrangea",3960,535,0,1)
	_enemy(area,"grove_bough_scout","squirrel",4285,272,40,2)

static func _bank(area: Dictionary, id: String, points: Array) -> void:
	for p: Array in points:
		p[0] += START
		p[1] += TOP
	area["surfaces"].append({"id":id,"type":"solid","points":points,"draw_terrain":false})

static func _enemy(area: Dictionary, id: String, kind: String, x: int, y: int, patrol: int, minimum := 0) -> void:
	area["enemies"].append({"id":"z06:"+id,"kind":kind,"feet":[START+x,TOP+y],"patrol":patrol,
		"levels":["easy","medium","hard"].slice(minimum),"adventure":true})

func _ready() -> void:
	position = Vector2(START,TOP)
	_wheel = Sprite2D.new()
	_wheel.texture = load(ART+"wheel.png")
	_wheel.position = Vector2(2376,412)
	_wheel.z_index = -17
	add_child(_wheel)
	var spray := Sprite2D.new()
	spray.texture = load(ART+"spray.png")
	spray.centered = false
	spray.position = Vector2(2050,534)
	spray.z_index = -16
	add_child(spray)
	for at: Vector2 in STEPS:
		_steps.append(_platform(at,166,"ledge.png",Vector2(-89,-43)))
	for i in range(DECK.size()-1):
		var width: int = DECK[i+1]-DECK[i]
		var board := _platform(Vector2(DECK[i]+width*0.5,543),width,"deck-%d.png"%i,Vector2(-width*0.5,-4))
		_boards.append(board)

func _platform(at: Vector2, width: float, file: String, offset: Vector2) -> AnimatableBody2D:
	var body := AnimatableBody2D.new()
	body.position = at
	body.collision_mask = 0
	var shape := RectangleShape2D.new()
	shape.size = Vector2(width,12)
	var top := CollisionShape2D.new()
	top.shape = shape
	top.one_way_collision = true
	top.position.y = 6
	body.add_child(top)
	var art := Sprite2D.new()
	art.texture = load(ART+file)
	art.centered = false
	art.position = offset
	art.z_index = -7
	body.add_child(art)
	add_child(body)
	return body

func _physics_process(delta: float) -> void:
	_time += delta
	_wheel.rotation = -_time * TAU / [15.0,11.0,8.0][difficulty]
	for i in _steps.size():
		var phase: float = -_wheel.rotation*4.0 + i*PI*0.5
		_steps[i].position = STEPS[i] + Vector2(12.0*sin(phase),24.0*sin(phase))
	if difficulty == 0:
		return
	var feet := hero.position + feet_offset - position
	for i in _boards.size():
		var board := _boards[i]
		if board.collision_layer == 0:
			continue
		var standing: bool = hero.is_on_floor() and absf(feet.y-543.0) < 10.0 \
			and feet.x >= float(DECK[i]) and feet.x < float(DECK[i+1])
		board.position.y = 543.0 + (3.0*sin(_time*17.0) if standing else 0.0)
		if standing and difficulty == 2 and i in [1,3] and not board.has_meta("falling"):
			_drop_board(board)

func _drop_board(board: AnimatableBody2D) -> void:
	board.set_meta("falling",true)
	var art := board.get_child(1) as Sprite2D
	var tween := board.create_tween().set_process_mode(Tween.TWEEN_PROCESS_PHYSICS)
	tween.tween_property(art,"modulate",Color("#ff925d"),0.38)
	tween.tween_property(board,"collision_layer",0,0.0)
	tween.tween_property(art,"position:y",255.0,0.43).set_trans(Tween.TRANS_QUAD).set_ease(Tween.EASE_IN)
	tween.parallel().tween_property(art,"modulate:a",0.0,0.43)
	tween.tween_interval(1.65)
	tween.tween_property(art,"position:y",-4.0,0.0)
	tween.tween_property(art,"modulate",Color.WHITE,0.25)
	tween.tween_property(board,"collision_layer",1,0.0)
	tween.tween_callback(board.remove_meta.bind("falling"))
