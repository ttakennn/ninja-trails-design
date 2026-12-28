extends RefCounted

const NURSERY := "res://map/dalat_sunny/zone-5/art/nursery/"
const TERRAIN := preload("res://map/dalat_sunny/zone-5/tilesets/conservatory-tiles.tres")
const SHORTCUT := [406,146]
const PASSAGE := [3752,644]
const ROOM_LEVELS := ["medium","hard"]
const GOLEM_FEET := [1710,490]

const FLOOR := [
	[0,560],[440,560],[500,565],[550,580],[641,619],[700,637],[760,644],
	[4100,644],[4160,637],[4219,619],[4310,580],[4360,565],[4420,560],[4860,560],
]

# The foreground arcade rests on the grass at y = 644.
const PLATFORMS := [
	["west_court","double-niche",804,378,656,272,-8],
	["glass_bridge","upper-bridge",1690,284,990,366,-8],
	["flower_arcade","low-arcade",1770,504,758,140,-4],
	["east_pier","flower-pier",2760,326,396,324,-8],
	["secret_wall","brick-terrace",3400,408,728,242,-8],
	["pergola_court","brick-terrace",3598,198,680,306,-11],
]

const BOX_FEET := {
	"z05:box0":[268,560], "z05:box1":[962,378],
	"z05:box2":[1850,504], "z05:box3":[4190,198],
}

static func apply(zones: Dictionary) -> void:
	var zone: Dictionary = zones["z05"]
	zone["camera_top"] = -660
	zone["size"] = [4860,960]
	zone["parallax"] = []
	zone["props"] = []
	zone["surfaces"] = [
		{"id":"greenhouse_floor", "type":"solid", "points":FLOOR, "draw_terrain":false},
		{"id":"shortcut_a_terrace", "type":"one_way", "points":[[330,146],[678,146]], "draw_terrain":false},
		# Leave the painted toes open so walking stays on the lower path.
		{"id":"west_ramp", "type":"one_way_slope", "points":[[476,542],[804,378]]},
		{"id":"east_ramp", "type":"one_way_slope", "points":[[4128,408],[4385,542]]},
	]
	for tile: Array in PLATFORMS:
		var box := tile.slice(2,6)
		zone["surfaces"].append({"id":tile[0], "type":"one_way", "draw_terrain":false,
			"points":[[box[0],box[1]],[box[0]+box[2],box[1]]]})

	for portal: Dictionary in zones["z03"]["portals"]:
		if portal["id"] == "shortcut_a":
			portal["landing"] = SHORTCUT
	for portal: Dictionary in zone["portals"]:
		if portal["id"] == "back_a":
			portal["at"] = SHORTCUT
		elif portal["id"] == "enter_z05_room":
			portal["at"] = PASSAGE
			portal["levels"] = ROOM_LEVELS
	var room: Dictionary = zones["z05_room"]
	room["cave"] = false
	room["props"] = []
	_prop(room["props"],NURSERY + "glasshouse.png",[0,-80,2226,570],-14)
	_prop(room["props"],NURSERY + "exit-night.png",[61,163,156,326],-13)
	room["chests"] = []
	room["enemies"] = [
		{"id":"z05_room:west_guard","kind":"slime","feet":[600,490],"patrol":60,"levels":ROOM_LEVELS},
		{"id":"z05_room:east_guard","kind":"slime","feet":[970,490],"patrol":60,"levels":ROOM_LEVELS},
		{"id":"z05_room:hydrangea_golem","kind":"golem","feet":GOLEM_FEET,"patrol":100,"levels":ROOM_LEVELS,
			"arena":[1160,120,1937,490],"reward":{"feet":GOLEM_FEET,"secret":true,"run_key":"hydrangea-key"}},
	]
	room["objects"] = [
		{"id":"z05_room:entry_box","kind":"box","feet":[340,490],"levels":ROOM_LEVELS},
		{"id":"z05_room:entry_pair","kind":"box","feet":[396,490],"levels":["medium"]},
		{"id":"z05_room:guard_box","kind":"box","feet":[790,490],"levels":["hard"]},
		{"id":"z05_room:rest_box","kind":"box","feet":[1120,490],"levels":["medium"]},
	]
	for portal: Dictionary in room["portals"]:
		if portal["id"] == "leave_z05_room":
			portal["landing"] = PASSAGE

	for item: Dictionary in zone["objects"]:
		if item["id"] == "z05:door":
			item["feet"] = PASSAGE
			item["levels"] = ROOM_LEVELS
			item["locked_visual_levels"] = []
			item["rect"] = [3626,479,252,165]
			item["hit_rect"] = [3626,470,252,165]
			item.erase("rock_enemy")
			item.erase("rock_target_rect")
			item.erase("fallback_hits")
			item["textures"] = [NURSERY + "passage-sealed.png",NURSERY + "passage-cracked.png",NURSERY + "passage-open.png"]
		elif BOX_FEET.has(item["id"]):
			item["feet"] = BOX_FEET[item["id"]]
	zone["enemies"] = [
		{"id":"z05:entrance_flower","kind":"hydrangea","feet":[1240,378],"patrol":85},
		{"id":"z05:potting_flower","kind":"hydrangea","feet":[2086,504],"patrol":85},
		{"id":"z05:exit_flower","kind":"hydrangea","feet":[2970,326],"patrol":85},
		{"id":"z05:bridge_flower","kind":"hydrangea","feet":[2456,284],"patrol":85},
		{"id":"z05:court_slime","kind":"slime","feet":[1510,644],"patrol":55,"levels":["medium","hard"]},
		{"id":"z05:bridge_squirrel","kind":"squirrel","feet":[2190,284],"patrol":60,"levels":["medium","hard"]},
		{"id":"z05:pergola_slime","kind":"slime","feet":[3760,198],"patrol":55,"levels":["hard"]},
		{"id":"z05:pergola_squirrel","kind":"squirrel","feet":[4060,198],"patrol":50,"levels":["hard"]},
		{"id":"z05:door_slime","kind":"slime","feet":[3430,644],"patrol":90},
		{"id":"z05:door_squirrel","kind":"squirrel","feet":[4000,644],"patrol":68,"levels":["medium","hard"]},
		{"id":"z05:wall_flower","kind":"hydrangea","feet":[3850,408],"patrol":0,"levels":["hard"]},
	]
	zone["chests"] = [
		{"id":"z05:bridge_chest","style":"universal","feet":[1940,284],"requires_defeats":["z05:bridge_squirrel","z05:bridge_flower"],"levels":["medium","hard"]},
		{"id":"z05:arcade_chest","style":"universal","feet":[2350,504],"requires_defeats":["z05:potting_flower"]},
		{"id":"z05:pergola_chest","style":"universal","feet":[3920,198],"requires_defeats":["z05:pergola_slime","z05:pergola_squirrel"],"levels":["hard"]},
	]

# Native 128 px tiles. The route surfaces own all gameplay collisions.
static func add_tiles(parent: Node2D, nursery: bool) -> void:
	if nursery:
		_patch(parent,"NurseryFloor",Rect2i(0,8,18,2),Vector2(0,486),-12)
		return
	_patch(parent,"Shortcut",Rect2i(17,0,3,4),Vector2(330,136),-20)
	_patch(parent,"WestCourt",Rect2i(0,0,9,3),Vector2(412,352),-8)
	_patch(parent,"GlassBridge",Rect2i(9,0,8,3),Vector2(1690,272),-8)
	_patch(parent,"LowArcade",Rect2i(0,6,6,2),Vector2(1770,488),-5)
	_patch(parent,"FlowerPier",Rect2i(9,3,4,3),Vector2(2760,304),-8)
	_patch(parent,"PergolaCourt",Rect2i(13,4,6,3),Vector2(3598,184),-11)
	_patch(parent,"EastCourt",Rect2i(0,3,9,3),Vector2(3400,384),-8)
	_patch(parent,"WestGround",Rect2i(0,10,19,4),Vector2(0,536),-4)
	_patch(parent,"EastGround",Rect2i(0,14,19,4),Vector2(2432,536),-4)

static func _patch(parent: Node2D, label: String, region: Rect2i, at: Vector2, depth: int) -> void:
	var layer := TileMapLayer.new()
	layer.name = label
	layer.tile_set = TERRAIN
	layer.collision_enabled = false
	layer.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	layer.position = at
	layer.z_index = depth
	layer.modulate = Color(0.94,0.95,0.97)
	for y in region.size.y:
		for x in region.size.x:
			var cell := Vector2i(x,y)
			layer.set_cell(cell,0,region.position + cell)
	parent.add_child(layer)

static func _prop(props: Array, texture: String, box: Array, depth: int, flip := false) -> void:
	props.append({"id":"conservatory_%d" % props.size(), "texture":texture, "rect":box,
		"z":depth, "flip":flip, "opacity":1.0, "motion":1.0})
