extends RefCounted

const KIT := "res://map/dalat_sunny/map_final/conservatory05/art/terrace/"
const NURSERY := "res://map/dalat_sunny/map_final/conservatory05/art/nursery/"
const ART := "res://map/dalat_sunny/sunny_route/art/map-design/"
const GLASS := ART + "zone-05-nha-kinh-phap/sprites/"
const COURT_STONE := preload("res://map/dalat_sunny/map_final/conservatory05/art/terrace/double-niche.png")
const FARM := "res://map/dalat_sunny/map_final/apiary01/art/"
const PANORAMA := [0,-660,4860,1620]
const SHORTCUT := [406,146]
const PASSAGE := [3752,644]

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

const FLOWER_FEET := {
	"z05:entrance_flower":[1240,378], "z05:potting_flower":[2086,504],
	"z05:bridge_flower":[2456,284], "z05:exit_flower":[2970,326],
}
const BOX_FEET := {
	"z05:box0":[268,560], "z05:box1":[962,378],
	"z05:box2":[1850,504], "z05:box3":[4190,198],
}

static func apply(zones: Dictionary) -> void:
	var zone: Dictionary = zones["z05"]
	zone["camera_top"] = PANORAMA[1]
	zone["size"] = [4860,960]
	zone["parallax"] = []
	zone["props"] = []
	zone["surfaces"] = [
		{"id":"greenhouse_floor", "type":"solid", "points":FLOOR},
		{"id":"shortcut_a_terrace", "type":"one_way", "points":[[330,146],[678,146]], "draw_terrain":false},
		{"id":"west_ramp", "type":"one_way_slope", "points":[[440,560],[804,378]]},
		{"id":"east_ramp", "type":"one_way_slope", "points":[[4128,408],[4420,560]]},
	]
	var props: Array = zone["props"]
	_add_greenhouse(props)
	for x in [1824,2040,2256]:
		_prop(props,KIT + "brick-base.png",[x,532,216,111],-4)
	for tile: Array in PLATFORMS:
		var box := tile.slice(2,6)
		_prop(props,KIT + tile[1] + ".png",box,tile[6])
		zone["surfaces"].append({"id":tile[0], "type":"one_way", "draw_terrain":false,
			"points":[[box[0],box[1]],[box[0]+box[2],box[1]]]})
	_prop(props,KIT + "foundation.png",[0,592,444,368],-4)
	_prop(props,KIT + "foundation.png",[4416,592,444,368],-4,true)
	_prop(props,KIT + "pergola.png",[3742,-60,504,264],-12)
	_prop(props,FARM + "pergola.png",[4330,184,332,382],-13)
	_add_flowers(props)

	for portal: Dictionary in zones["z03"]["portals"]:
		if portal["id"] == "shortcut_a":
			portal["landing"] = SHORTCUT
	for portal: Dictionary in zone["portals"]:
		if portal["id"] == "back_a":
			portal["at"] = SHORTCUT
		elif portal["id"] == "enter_z05_room":
			portal["at"] = PASSAGE
	var room: Dictionary = zones["z05_room"]
	room["cave"] = false
	room["props"] = []
	_prop(room["props"],NURSERY + "glasshouse.png",[0,-80,2226,570],-14)
	_prop(room["props"],NURSERY + "exit-night.png",[61,163,156,326],-13)
	for i in 4:
		_prop(room["props"],NURSERY + "sandstone-masonry.png",
			[i*690,490,690,386],-12,i % 2 == 1)
	room["fragment"]["texture"] = NURSERY + "fragment.png"
	for chest: Dictionary in room["chests"]:
		if chest["id"] == "z05_room:chest":
			chest["native_frames"] = []
			for index in 8:
				chest["native_frames"].append(NURSERY + "chest-%02d.png" % index)
	for portal: Dictionary in room["portals"]:
		if portal["id"] == "leave_z05_room":
			portal["landing"] = PASSAGE

	for item: Dictionary in zone["objects"]:
		if item["id"] == "z05:door":
			item["feet"] = PASSAGE
			item["rect"] = [3626,470,252,165]
			item["rock_target_rect"] = [3662,496,180,148]
			item["textures"] = [NURSERY + "passage-sealed.png",NURSERY + "passage-cracked.png",NURSERY + "passage-open.png"]
		elif BOX_FEET.has(item["id"]):
			item["feet"] = BOX_FEET[item["id"]]
	zone["enemies"].append({"id":"z05:bridge_flower","kind":"hydrangea","patrol":85})
	for enemy: Dictionary in zone["enemies"]:
		if FLOWER_FEET.has(enemy["id"]):
			enemy["feet"] = FLOWER_FEET[enemy["id"]]
			enemy["levels"] = ["easy","medium","hard"]
		elif enemy["id"] == "z05:hydrangea_golem":
			enemy["feet"] = [3432,644]
			enemy["arena"] = [3100,408,4100,644]
			enemy["reward"]["feet"] = [3980,644]

static func add_ramp(parent: Node2D, left: Vector2, right: Vector2) -> void:
	var low := left if left.y > right.y else right
	var high := right if left.y > right.y else left
	var end := high + Vector2(44 * signf(high.x-low.x),0)
	# Use the uninterrupted brick panel between the terrace pillars on both slopes.
	var wall := Polygon2D.new()
	wall.texture = preload("res://map/dalat_sunny/map_final/conservatory05/art/terrace/brick-terrace.png")
	wall.z_index = -9
	wall.polygon = PackedVector2Array([low,end,Vector2(end.x,650),Vector2(low.x,650)])
	var low_v := remap(low.y,high.y,650.0,25.0,213.0)
	wall.uv = PackedVector2Array([Vector2(150,low_v),Vector2(425,25),Vector2(425,213),Vector2(150,213)])
	parent.add_child(wall)
	# Carry the court's moss and cornice under the rounded corner at the top of either ramp.
	var cap := Polygon2D.new()
	cap.texture = COURT_STONE
	cap.z_index = -9
	var depth := Vector2(0,50)
	cap.polygon = PackedVector2Array([low,high,end,end+depth,high+depth,low+depth])
	cap.uv = PackedVector2Array([Vector2(110,2),Vector2(430,2),Vector2(462,2),
		Vector2(462,51),Vector2(430,51),Vector2(110,51)])
	cap.polygons = [PackedInt32Array([0,1,4,5]),PackedInt32Array([1,2,3,4])]
	parent.add_child(cap)

static func _add_greenhouse(props: Array) -> void:
	_prop(props,KIT + "valley.png",PANORAMA,-24)
	_prop(props,KIT + "ivory-arch.png",[330,146,348,420],-20)
	_prop(props,KIT + "blue-rail.png",[344,82,210,65],-19)
	_prop(props,KIT + "lilac-trail.png",[520,94,156,54],-19)
	_prop(props,ART + "zone-03-trai-mat/sprites/greenhouse-facade.png",[652,-314,2470,850],-18)
	# Paired end bays and hooks follow the window axes of the facade.
	for x in [654,2830]:
		_prop(props,GLASS + "glass-bay.png",[x,14,290,520],-17)
	_prop(props,KIT + "blue-door.png",[2105,78,190,210],-16)
	for hook: Array in [[800,49],[1064,166],[2710,166],[2974,49]]:
		_prop(props,KIT + "basket.png",[hook[0]-51,hook[1],102,138],-15)
	_prop(props,KIT + "garden-border.png",[1480,460,1270,175],-14)
	_prop(props,KIT + "garden-border-low.png",[1340,440,1550,210],-13)

static func _add_flowers(props: Array) -> void:
	for bed: Array in [
		["blue-fern",274,492,207,77],["lilac-trail",448,488,225,80],
		["blue-fern",3110,552,261,98],["snow-blue",4200,476,222,80],["lilac-bed",4450,487,210,82],
		["snow-blue",816,302,249,84],["lilac-trail",1030,317,212,71],["blue-fern",1267,318,187,69],
		["lilac-trail",1724,216,224,75],["blue-fern",1914,218,202,74],["snow-blue",2494,234,174,58],
		["blue-fern",1810,447,173,65],["lilac-trail",2170,446,194,65],["lilac-bed",2341,445,169,67],
		["lilac-bed",2772,264,181,71],["blue-fern",2974,270,173,65],
		["blue-fern",3412,337,214,80],["snow-blue",3668,335,238,81],["lilac-trail",3872,346,207,70],
		["lilac-bed",3608,133,186,73],["blue-fern",3875,142,177,65],["snow-blue",4036,139,201,68],
	]:
		_prop(props,KIT + bed[0] + ".png",bed.slice(1),-10)
	_prop(props,KIT + "moss.png",[385,540,111,25],-3)
	_prop(props,KIT + "moss.png",[4364,540,111,25],-3,true)
	_prop(props,FARM + "white-wildflowers.png",[1765,606,111,38],-3)
	_prop(props,FARM + "white-wildflowers.png",[2414,612,95,32],-3,true)
	for petal: Array in [[1506,444],[1579,391],[1650,352],[3246,352],[3312,306],[3374,274],[3436,255]]:
		_prop(props,"res://assets/ui/guide_journey/pink-petal.png",[petal[0]-23,petal[1]-15,46,30],-6)

static func _prop(props: Array, texture: String, box: Array, depth: int, flip := false) -> void:
	props.append({"id":"conservatory_%d" % props.size(), "texture":texture, "rect":box,
		"z":depth, "flip":flip, "opacity":1.0, "motion":1.0})
