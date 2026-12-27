extends RefCounted

const ART := "res://map/dalat_sunny/map_final/apiary01/art/"
const FARM := ART + "farm-easy/"
const HONEY_CAVE := ART + "honey-cave-v2/"
const PINES := "res://map/dalat_sunny/shared/scenery/"

const GROUND_EXIT := [6060,560]
const CAVE_GATE := [4330,710]
const CAVE_EXIT := [185,495]
const UPPER_ONLY := [1,2]

const FARM_WEST := [[0,400],[1038,400],[1054,410],[1069,541],[1088,567],[1160,567],
	[1184,662],[1212,705],[1340,705],[1380,711],[1415,750],[1460,761],[1670,761],
	[1720,721],[1850,721],[1890,709],[1920,664],[1948,553],[1972,531],[2170,531],
	[2194,513],[2220,426],[2240,417],[2360,417],[2440,389],[2520,336],[2800,336],[2900,300],[3520,300],
	[3545,282],[3570,147],[3594,125],[3745,125]]
const FARM_EAST := [[3935,125],[4140,125],[4180,148],[4210,229],[4250,249],[4410,249],
	[4640,415],[4770,423],[4930,520],[5140,520],[5230,560],[6140,560]]
const FARM_FLOOR := [[3745,758],[3925,758],[3985,744],[4050,710],[4595,710]]

# Keep the route's saved IDs, encounter rewards and canopy crossing when replacing its layout.
static func apply(zones: Dictionary) -> void:
	var apiary: Dictionary = zones["z03"]
	var shortcut_surfaces: Array = []
	for surface: Dictionary in apiary["surfaces"]:
		if surface.get("route", "") == "shortcut_a" and (surface["id"] == "fire_bee_platform" or surface["points"][0][0] >= 3350):
			shortcut_surfaces.append(surface)
	apiary["easy_camera_top"] = -440
	apiary["parallax"] = []
	apiary["surfaces"] = [
		{"id":"west_bank", "type":"solid", "points":FARM_WEST},
		{"id":"east_bank", "type":"solid", "points":FARM_EAST, "bottom":580},
		{"id":"cave_back_wall", "type":"solid", "points":[[4590,578],[6140,578]], "soil_only":true, "backdrop_left":3935},
		{"id":"ravine_floor", "type":"solid", "points":FARM_FLOOR},
	]
	apiary["surfaces"].append_array(shortcut_surfaces)
	for deck: Dictionary in apiary["moving"]:
		if deck["id"] in ["crossing_deck_west", "crossing_deck_east"]:
			var feet: Array = deck["nominal_feet"]
			deck["prop"]["texture"] = "res://map/dalat_sunny/map_final/canopy03/art/crossing-log.png"
			deck["prop"]["rect"] = [feet[0]-76,feet[1]-38,152,100]
	apiary["props"] = _scenery()
	_add_decks(apiary)
	# The climbing and crossing pines are scenery. Only their horizontal ledges support the player.
	apiary["walls"] = []
	_move(apiary["portals"], "main_3", "at", GROUND_EXIT)
	_move(apiary["portals"], "enter_z03_room", "at", CAVE_GATE)
	_move(apiary["portals"], "enter_z03_room", "landing", CAVE_EXIT)
	_move(zones["z04"]["portals"], "back_3", "landing", [5970,560])
	_move(apiary["objects"], "z03:box0", "feet", [863,400])
	_move(apiary["objects"], "z03:box1", "feet", [930,400])
	_move(apiary["objects"], "z03:box2", "feet", [3630,125])
	_move(apiary["objects"], "z03:box3", "feet", [4030,125])
	_move(apiary["portals"], "enter_z03_room", "closed_at", [4090,710])
	for object: Dictionary in apiary["objects"]:
		if object["id"] == "z03:door":
			object["feet"] = CAVE_GATE
			object["honey_wall"] = FARM + "honey-wall.png"
			object["textures"] = [HONEY_CAVE + "seal-broken.png"]
			object["rect"] = [4251,546,158,168]
			object["hit_rect"] = [4078,560,500,151]
			object["solid_rect"] = [4090,579,476,132]
	for enemy: Dictionary in apiary["enemies"]:
		if enemy["id"] == "z03:honey_bee":
			enemy["feet"] = [2910,172]
			enemy["arena"] = [2720,60,3510,300]
			enemy["reward"]["feet"] = [3250,300]
		elif str(enemy["id"]).begins_with("z03:honey_bee_"):
			enemy["feet"] = [2670,336] if str(enemy["id"]).ends_with("0") else [3400,300]
	var cave: Dictionary = zones["z03_room"]
	cave["title"] = "Hang mật bí ẩn"
	cave["props"] = []
	_move(cave["portals"], "leave_z03_room", "at", CAVE_EXIT)
	_move(cave["portals"], "leave_z03_room", "landing", [4240,710])
	_move(cave["chests"], "z03_room:chest", "feet", [1390,495])

static func _move(rows: Array, id: String, field: String, value: Array) -> void:
	for row: Dictionary in rows:
		if row["id"] == id:
			row[field] = value
			return

static func _add_decks(apiary: Dictionary) -> void:
	# Match the braces to the near edge of the thin Easy trunks and the thicker climbing pines.
	for deck: Array in [
		["hanging-deck",966,1338,224,37,132,false,[0]],
		["hanging-deck",938,1310,224,37,132,false,UPPER_ONLY],
		["skep-deck",1371,1605,411,50,117,true,[0,1,2]],
		["low-deck",1704,2043,470,4,94,false,[0]],
		["low-deck",1651,1990,470,4,94,false,UPPER_ONLY],
		["skep-deck",1680,2045,76,58,135,false,[0]],
		["skep-deck",1635,2000,76,58,135,false,UPPER_ONLY],
	]:
		var difficulties: Array = deck[7]
		var width: int = deck[2] - deck[1]
		var id := "%s_%d" % [deck[0],deck[1]]
		apiary["surfaces"].append({"id":id, "type":"one_way", "points":[[deck[1],deck[3]],[deck[2],deck[3]]], "draw_terrain":false, "difficulties":difficulties})
		var bounds := [deck[1],deck[3]-deck[4],width,deck[5]]
		apiary["props"].append(_prop(id, FARM + deck[0] + ".png", bounds, -7, deck[6], difficulties))
	# The remaining grass ledges are part of the climbing pine textures.
	for ledge: Array in [
		[1748,1978,292], [1390,1660,183], [1735,1990,-148], [1388,1660,-258],
		[1735,2000,-369], [1388,1660,-478], [1735,2010,-590], [2090,2422,-702],
	]:
		apiary["surfaces"].append({"id":"walkable-bough_%d_%d" % [ledge[0],ledge[2]], "type":"one_way",
			"points":[[ledge[0],ledge[2]],[ledge[1],ledge[2]]], "draw_terrain":false, "difficulties":UPPER_ONLY})

static func add_climb_pines(parent: Node2D) -> void:
	# Each row maps a painted grass edge to its walkable height, with world x at either side.
	_climb_pine(parent, "climb-pine-west.png", 1354, 330, -9, [
		[0,-785,1080,1720], [426,-478,1120,1664], [653,-258,1120,1664],
		[790,-50,1156,1664],
	])
	# Blend 39 px of bare bark across the join, skipping the two removed ledges.
	_climb_pine(parent, "climb-pine-west.png", 1354, 330, -9, [
		[1018,-89,1145,1636], [1044,-50,1114,1645], [1169,183,1120,1664],
		[1983,785,1142,1640],
	], true)
	_climb_pine(parent, "climb-pine-east.png", 2051, 320, -10, [
		[0,-1100,1726,2426], [493,-702,1726,2426], [657,-590,1726,2426],
		[913,-369,1726,2426], [1165,-148,1726,2426], [1549,292,1740,2426],
		[1983,710,1870,2340],
	])

static func _climb_pine(parent: Node2D, file: String, trunk_x: int, trunk_pixel: int, depth: int, rows: Array, fade_top := false) -> void:
	var pine := Polygon2D.new()
	pine.texture = load(FARM + file)
	pine.z_index = depth
	var vertices := PackedVector2Array()
	var uv := PackedVector2Array()
	var faces: Array[PackedInt32Array] = []
	for row: Array in rows:
		var n := vertices.size()
		vertices.append(Vector2(row[2],row[1]))
		vertices.append(Vector2(trunk_x,row[1]))
		vertices.append(Vector2(row[3],row[1]))
		uv.append(Vector2(0,row[0]))
		uv.append(Vector2(trunk_pixel,row[0]))
		uv.append(Vector2(pine.texture.get_width(),row[0]))
		if n > 0:
			faces.append(PackedInt32Array([n-3,n-2,n+1,n]))
			faces.append(PackedInt32Array([n-2,n-1,n+2,n+1]))
	pine.polygon = vertices
	pine.uv = uv
	pine.polygons = faces
	if fade_top:
		var colors := PackedColorArray()
		colors.resize(vertices.size())
		colors.fill(Color.WHITE)
		for i in 3:
			colors[i] = Color(1,1,1,0)
		pine.vertex_colors = colors
	parent.add_child(pine)

static func _scenery() -> Array:
	var props := [
		_prop("pine_valley", PINES + "forest-panorama.png", [0,-440,6940,1340], -24),
		_prop("shop_pine", ART + "terrace-pine.png", [-24,-104,380,513], -14),
		_prop("honey_shop", FARM + "honey-shop.png", [259,-3,520,411], -8),
		_prop("shop_jars", ART + "honey-jars.png", [181,351,82,53], -7),
		_prop("shop_flowers", ART + "yellow-daisies.png", [260,342,100,66], -4),
		_prop("west_pine", ART + "terrace-pine.png", [883,128,251,316], -16),
		_prop("valley_pine", FARM + "umbrella-pine.png", [1063,-338,575,1098], -9, false, [0]),
		_prop("east_support", ART + "fork-pine.png", [1825,-274,426,805], -10, false, [0]),
		_prop("east_spray", ART + "tall-pine-spray.png", [2062,118,140,67], -11, false, [0]),
		_prop("east_pine", ART + "terrace-pine.png", [2040,-166,452,620], -12, true),
		_prop("east_low_spray", ART + "tall-pine-spray.png", [2130,267,141,66], -13, true),
		_prop("bank_pine", PINES + "pine-b.png", [2299,182,267,243], -16),
		_prop("shop_rocks", FARM + "rock-stack.png", [978,404,123,164], -4, true),
		_prop("west_step", FARM + "rock-stack.png", [1108,566,119,144], -4, true),
		_prop("west_roots", FARM + "rock-foot.png", [1353,659,170,105], -8),
		_prop("valley_rocks", FARM + "rock-foot.png", [1780,641,191,96], -6, true),
		_prop("lower_ramp", FARM + "rock-stack.png", [1858,534,159,185], -4),
		_prop("lower_bank", FARM + "rock-ramp.png", [1878,538,225,176], -4),
		_prop("upper_ramp", FARM + "rock-stack.png", [2118,417,138,118], -4),
		_prop("upper_bank", FARM + "rock-ramp.png", [2152,422,205,113], -4),
		_prop("hill_rocks", FARM + "rock-foot.png", [2301,348,183,79], -6),
		_prop("west_flowers", ART + "yellow-daisies.png", [1186,647,111,73], -4),
		_prop("valley_flowers", ART + "white-wildflowers.png", [1440,718,146,51], -4),
		_prop("bank_flowers", ART + "yellow-daisies.png", [1695,674,118,77], -4, true),
		_prop("valley_worker", FARM + "worker.png", [1586,233,70,60], -8),
		_prop("west_hives", FARM + "hives.png", [2525,206,292,135], -8),
		_prop("hill_worker", FARM + "worker.png", [2555,138,69,60], -7),
		_prop("honey_queen", FARM + "queen.png", [2960,84,250,222], -8),
		_prop("east_hives", FARM + "hives.png", [3284,191,229,113], -8, true),
		_prop("hill_flowers", ART + "white-wildflowers.png", [2826,273,121,41], -4),
		_prop("hill_daisies", ART + "yellow-daisies.png", [3210,251,92,60], -4),
		_prop("ridge_pine", ART + "terrace-pine.png", [3271,2,269,308], -15),
		_prop("ridge_rocks", FARM + "rock-stack.png", [3489,132,130,176], -4),
		_prop("west_jars", ART + "honey-jars.png", [3661,81,72,47], -7),
		_prop("east_jars", ART + "honey-jars.png", [4059,81,72,47], -7, true),
		_prop("west_face", FARM + "rock-face.png", [3652,132,112,625], -4, true),
		_prop("east_face", FARM + "rock-face.png", [3916,132,110,615], -4),
		_prop("shaft_flowers", ART + "white-wildflowers.png", [3734,732,91,31], -3),
		_prop("grotto", FARM + "grotto.png", [4025,374,620,354], -4),
		_prop("grotto_daisies", ART + "yellow-daisies.png", [4006,664,93,61], -3),
		_prop("cave_pine", ART + "fork-pine.png", [4069,-31,274,298], -15, true),
		_prop("crest_rocks", FARM + "rock-stack.png", [4126,132,124,120], -4, true),
		_prop("crest_daisies", ART + "yellow-daisies.png", [4240,178,123,81], -4),
		_prop("upper_steps", FARM + "steps.png", [4384,230,277,206], -4),
		_prop("lower_steps", FARM + "steps.png", [4750,407,195,124], -4),
		_prop("slope_pine", ART + "terrace-pine.png", [4530,119,253,316], -16, true),
		_prop("exit_worker", FARM + "worker.png", [4750,299,69,60], -7, true),
		_prop("workshop_hives", FARM + "hives.png", [4910,400,242,124], -7),
		_prop("back_pine", PINES + "pine-a.png", [4854,84,377,459], -16),
		_prop("workshop_pine", ART + "fork-pine.png", [4995,-59,456,635], -15),
		_prop("workshop_daisies", ART + "yellow-daisies.png", [5146,480,143,94], -4),
		_prop("workshop_jars", ART + "honey-jars.png", [5290,499,96,63], -7),
		_prop("distillery", FARM + "distillery.png", [5370,90,628,478], -8),
		_prop("exit_pine", ART + "terrace-pine.png", [5605,-172,504,757], -14, true),
		_prop("exit_sapling", ART + "fork-pine.png", [5894,58,380,517], -15),
		_prop("exit_flowers", ART + "white-wildflowers.png", [5915,513,160,54], -4, true),
	]
	props[0]["motion"] = 0.72
	for vine: Array in [[38,405,107],[752,405,162],[907,407,212],[2316,425,128],[2510,362,175],
			[2880,307,216],[3370,304,139],[4195,242,136],[4890,505,146],[5490,565,182],[5938,565,140]]:
		props.append(_prop("vine_%d" % vine[0], PINES + "trailing-vine.png", [vine[0],vine[1],84,vine[2]], -4))
	# The lower edge of the sky fades over the same panorama used on the farm.
	for i in range(3):
		props.append(_prop("upper_sky_%d" % i, ART + "tall-canopy-sky.png", [i*2100,-1250,2100,1080], -23, i == 1, UPPER_ONLY))
	return props

static func _prop(id: String, texture: String, bounds: Array, z: int, flip := false, difficulties := [0,1,2]) -> Dictionary:
	return {"id":id, "texture":texture, "rect":bounds, "z":z, "flip":flip, "opacity":1.0, "motion":1.0, "difficulties":difficulties}
