extends RefCounted

const PANORAMA_RECT := [0,-1155,7540,2513]
const PAVING_START := Vector2(7280,560)

# Both gates meet the grass line at y = 560.
const FLOOR := [
	[0,560],[594,560],[653,546],[701,518],[805,418],[840,400],
	[1215,400],[1215,195],[1545,195],[1545,713],[1569,761],[1611,782],
	[2125,782],[2194,758],[2194,234],[2524,234],[2524,536],[3492,536],
	[3534,525],[3586,491],[3701,491],[3701,598],[3728,629],[3763,640],
	[3829,640],[3871,626],[3898,595],[3898,348],[4103,348],[4159,366],
	[4277,463],[4398,525],[4513,567],[4572,570],[4652,570],[4739,550],
	[4832,529],[5034,529],[5138,511],[5284,452],[5409,393],[5457,386],
	[5606,386],[5606,612],[5652,629],[5967,629],[6054,609],[6054,293],
	[6179,282],[6356,255],[6533,255],[6596,272],[6658,331],[6776,445],
	[6880,518],[6950,550],[6998,560],[7540,560],
]

# The painted bank meets the floor. Only its upper section catches a jumping player.
const BANK_FOOT := [Vector2(3100,536),Vector2(3145,522)]
const GARDEN_SLOPE := [[3230,439],[3298,373],[3336,352],[3565,352]]

const LEDGES := [
	["hollow_step",1545,1666,560],
	["hollow_pillar",1798,2020,400],
]

const PETALS := [
	[1045,255],[1107,195],[1170,157],[1645,432],[1701,397],[1757,369],[2031,275],
	[2090,237],[2152,202],[3732,379],[3791,348],[3850,327],[5624,282],[5697,241],
	[5783,223],[5908,234],[5967,182],[6020,147],[6099,126],
]

const BOX_FEET := {
	"z04:box0":[528,560], "z04:box1":[1100,400],
	"z04:box2":[1694,782], "z04:box3":[3631,491], "z04:box4":[2048,782],
}

static func apply(garden: Dictionary) -> void:
	garden["size"] = [7540,1030]
	garden["camera_top"] = -610
	garden["parallax"] = []
	garden["props"] = []
	for petal: Array in PETALS:
		garden["props"].append({"id":"petal_%d" % petal[0], "texture":"res://assets/ui/guide_journey/pink-petal.png",
			"rect":[petal[0]-19,petal[1]-12,39,24], "z":-6, "flip":false, "opacity":1.0, "motion":1.0})
	garden["surfaces"] = [{"id":"main_floor", "type":"solid", "points":FLOOR}]
	garden["surfaces"].append({"id":"garden_court_return", "type":"one_way_slope", "points":GARDEN_SLOPE})
	for ledge: Array in LEDGES:
		garden["surfaces"].append({"id":ledge[0], "type":"one_way",
			"points":[[ledge[1],ledge[3]],[ledge[2],ledge[3]]]})
	garden["walls"] = []
	garden["traps"] = [
		_thorns("thorn_vine", [3190,454,270,82], ["easy","medium","hard"], [3070,3130], [3230,3298]),
		_thorns("thorn_basin", [5700,559,228,70], ["medium","hard"], [5457,5606], [6054,6179]),
		_thorns("thorn_exit", [7018,485,246,75], ["hard"], [6880,6980], [7300,7460]),
	]
	garden["traps"][0]["upper_detour"] = "garden_court_return"
	garden["enemies"] = [
		{"id":"z04:entry_flower","kind":"hydrangea","feet":[979,400],"patrol":85},
		{"id":"z04:wall_flower","kind":"hydrangea","feet":[2330,234],"patrol":85,"levels":["medium","hard"]},
		{"id":"z04:arch_flower","kind":"hydrangea","feet":[2970,536],"patrol":85},
		{"id":"z04:rim_squirrel","kind":"squirrel","feet":[1475,195],"patrol":35,"levels":["medium","hard"]},
		{"id":"z04:arch_squirrel","kind":"squirrel","feet":[2810,536],"patrol":55,"levels":["hard"]},
		{"id":"z04:east_flower","kind":"hydrangea","feet":[3380,352],"patrol":85,"levels":["hard"]},
		{"id":"z04:flower_bank_hydrangea","kind":"hydrangea","feet":[6457,255],"patrol":0},
		{"id":"z04:garden_court_slime","kind":"slime","feet":[3992,348],"patrol":55},
		{"id":"z04:garden_court_squirrel","kind":"squirrel","feet":[4950,529],"patrol":50,"levels":["medium","hard"]},
		{"id":"z04:garden_court_hard_slime","kind":"slime","feet":[4630,570],"patrol":40},
		{"id":"z04:hollow_slime","kind":"slime","feet":[1790,782],"patrol":28},
	]
	garden["chests"] = [
		{"id":"z04:hollow_chest","style":"universal","feet":[1880,782],"requires_defeats":["z04:hollow_slime"]},
		{"id":"z04:rim_chest","style":"universal","feet":[2460,234],"requires_defeats":["z04:rim_squirrel","z04:wall_flower"],"levels":["medium","hard"]},
		{"id":"z04:bank_chest","style":"universal","feet":[3500,352],"requires_defeats":["z04:arch_squirrel","z04:east_flower"],"levels":["hard"]},
		{"id":"z04:valley_chest","style":"universal","feet":[4810,534],"requires_defeats":["z04:garden_court_hard_slime"]},
	]
	for item: Dictionary in garden["objects"]:
		if BOX_FEET.has(item["id"]):
			item["feet"] = BOX_FEET[item["id"]]

static func _thorns(id: String, hazard: Array, levels: Array, takeoff: Array, landing: Array) -> Dictionary:
	return {"id":id, "type":"ground_thorns", "surface":"main_floor", "active_difficulties":levels,
		"hazard_rect":hazard, "takeoff_x":takeoff, "landing_x":landing,
		"texture":"res://map/dalat_sunny/sunny_route/art/map-design/zone-04-vuon-cam-tu-cau/sprites/thorn-vine-24.png"}
