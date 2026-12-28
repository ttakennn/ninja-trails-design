extends RefCounted

const ART := "res://map/dalat_sunny/zone-7/art/"
# Coordinates are pixels in the approved 6000 x 1440 panorama.
const ENTRANCE := [
	[0,987],[203,987],[280,972],[350,938],[424,902],[500,858],[566,816],[612,780],
	[780,780],
]
const RAVINE := [
	[780,960],[828,991],[868,1054],[916,1062],[945,993],[945,865],[1062,865],[1062,1006],
	[1087,1059],[1150,1042],[1340,1042],[1450,1048],[1660,1064],[1860,1064],[1928,1049],
]
const TERRACES := [
	[1928,947],[2076,947],[2076,863],[2435,863],[2435,744],[2485,732],
	[2540,696],[2640,696],[2640,786],[2680,894],[2740,942],[2796,980],
	[2860,1045],[2897,1045],[2897,855],[3075,855],[3108,904],[3185,953],[3265,1000],
	[3325,1034],[3380,1068],[3660,1068],[3690,1056],[3750,1021],[3840,1014],[4060,1014],
	[4190,1032],[4354,1010],
]
# The left edge of this solid is the uninterrupted wall-jump face.
const MOUNTAIN := [
	[4354,427],[4785,427],[4817,461],[4878,516],[4970,589],[5056,646],[5166,712],
	[5255,765],[5345,826],[5453,896],[5520,937],[5607,980],[5695,1006],[6000,1008],
]
const PLATFORMS := {
	"fallen_pine": [[1306,1025],[1440,988],[1570,948],[1645,918],[1712,908]],
	"west_deck": [[1240,644],[1470,644]],
	"west_crown": [[1150,410],[1260,412],[1358,438],[1470,426],[1574,432]],
	"east_deck": [[1590,812],[1820,812]],
	"east_crown": [[1620,614],[1748,600],[1812,627]],
	"east_bough": [[1840,667],[1952,631],[2050,647],[2140,647]],
	"ridge_bough": [[2500,683],[2580,662],[2714,682],[2770,682]],
	"farm_loading_deck": [[5540,781],[5890,781]],
}

static func apply(zones: Dictionary) -> void:
	var area: Dictionary = zones["z07"]
	area["size"] = [6000,1440]
	area["camera_top"] = 0
	area["checkpoint"] = [160,987]
	area["parallax"] = []
	area["walls"] = []
	area["props"] = []
	for i in 2:
		var side := "west" if i == 0 else "east"
		area["props"].append({"id":side,"texture":ART+side+".png","rect":[i*3000,0,3000,1440],
			"z":-16,"flip":false,"opacity":1.0,"motion":1.0})
	area["surfaces"] = []
	var ground := {"forest_entrance":ENTRANCE,"ravine":RAVINE,"notch_lower_lane":TERRACES,"mountain":MOUNTAIN}
	for id: String in ground:
		area["surfaces"].append({"id":id,"type":"solid","points":ground[id],"draw_terrain":false})
	for id: String in PLATFORMS:
		var points: Array = PLATFORMS[id]
		area["surfaces"].append({"id":id,"type":"one_way" if points.size() == 2 else "one_way_slope",
			"points":points,"draw_terrain":false})

	for portal: Dictionary in zones["z06"]["portals"]:
		if portal["id"] == "main_6":
			portal["landing"] = [48,987]
	for portal: Dictionary in zones["z08"]["portals"]:
		if portal["id"] == "back_7":
			portal["landing"] = [5850,1007]
	for portal: Dictionary in area["portals"]:
		if portal["id"] == "back_6":
			portal["at"] = [45,987]
		elif portal["id"] == "main_7":
			portal["at"] = [6000,1008]

	area["enemies"] = [
		{"id":"z07:entrance_squirrel","kind":"squirrel","feet":[696,725],"patrol":0},
		{"id":"z07:ravine_slime","kind":"slime","feet":[1240,1042],"patrol":46},
		{"id":"z07:west_ridge_squirrel","kind":"squirrel","feet":[1410,644],"patrol":25},
		{"id":"z07:east_branch_squirrel","kind":"squirrel","feet":[1764,757],"patrol":14,"levels":["hard"]},
		{"id":"z07:pine_slime","kind":"slime","feet":[1780,1064],"patrol":30,"levels":["medium","hard"]},
		{"id":"z07:canopy_bee","kind":"bee","feet":[2170,548],"patrol":76,"regular_bee":true},
		{"id":"z07:ridge_squirrel","kind":"squirrel","feet":[2570,662],"patrol":18},
		{"id":"z07:east_bough_squirrel","kind":"squirrel","feet":[2940,855],"patrol":10,"levels":["medium","hard"]},
		{"id":"z07:clearing_slime","kind":"slime","feet":[3950,1014],"patrol":50},
		{"id":"z07:wall_bee","kind":"bee","feet":[4110,895],"patrol":56,"levels":["hard"],"regular_bee":true},
		{"id":"z07:summit_squirrel","kind":"squirrel","feet":[4550,427],"patrol":45},
		{"id":"z07:descent_bee","kind":"bee","feet":[5060,532],"patrol":60,"levels":["medium","hard"],"regular_bee":true},
		{"id":"z07:exit_bee","kind":"bee","feet":[5760,670],"patrol":55,"regular_bee":true},
	]
	area["chests"] = [
		{"id":"z07:west_chest","style":"universal","feet":[1292,644],"requires_defeats":["z07:west_ridge_squirrel"]},
		{"id":"z07:ridge_chest","style":"universal","feet":[2714,682],"requires_defeats":["z07:ridge_squirrel"]},
		{"id":"z07:notch_chest","style":"universal","feet":[3036,855],"requires_defeats":["z07:east_bough_squirrel"],"levels":["medium","hard"]},
		{"id":"z07:summit_chest","style":"universal","feet":[4700,427],"requires_defeats":["z07:summit_squirrel"]},
		{"id":"z07:exit_chest","style":"universal","feet":[5830,787],"requires_defeats":["z07:exit_bee"],"levels":["hard"]},
	]
	area["objects"] = [
		{"id":"z07:box0","kind":"box","feet":[696,780]},
		{"id":"z07:box1","kind":"box","feet":[1003,865]},
		{"id":"z07:box4","kind":"box","feet":[1195,411],"levels":["medium","hard"]},
		{"id":"z07:box9","kind":"box","feet":[1251,411],"levels":["medium","hard"]},
		{"id":"z07:box10","kind":"box","feet":[1223,356],"levels":["hard"],"supports":["z07:box4","z07:box9"]},
		{"id":"z07:box5","kind":"box","feet":[1736,812],"levels":["hard"]},
		{"id":"z07:box11","kind":"box","feet":[1792,812],"levels":["hard"]},
		{"id":"z07:box6","kind":"box","feet":[1974,947]},
		{"id":"z07:box12","kind":"box","feet":[2030,947]},
		{"id":"z07:box8","kind":"box","feet":[2076,647]},
		{"id":"z07:box2","kind":"box","feet":[5695,1006]},
		{"id":"z07:box3","kind":"box","feet":[5751,1006]},
		{"id":"z07:box7","kind":"box","feet":[5723,951],"levels":["medium","hard"],"supports":["z07:box2","z07:box3"]},
	]
	area["traps"] = [
		_thorns("thorn_vine","notch_lower_lane",[3380,984,280,84],["easy","medium","hard"],[3260,3340],[3700,3830]),
		_thorns("thorn_pine","ravine",[1388,975,280,84],["medium","hard"],[1300,1350],[1700,1750]),
		_thorns("thorn_steps","notch_lower_lane",[2084,779,280,84],["hard"],[1940,2040],[2385,2420]),
	]

static func _thorns(id: String, surface: String, hazard: Array, levels: Array, takeoff: Array, landing: Array) -> Dictionary:
	return {"id":id,"type":"ground_thorns","surface":surface,"active_difficulties":levels,
		"hazard_rect":hazard,"takeoff_x":takeoff,"landing_x":landing,
		"texture":"res://map/dalat_sunny/zone-4/art/sprites/thorn-vine-24.png"}
