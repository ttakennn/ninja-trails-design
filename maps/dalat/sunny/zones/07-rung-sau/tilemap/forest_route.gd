extends RefCounted

const ART := "res://map/dalat_sunny/map_final/forest07/art/"
# Coordinates are pixels in the approved 6000 x 1440 panorama.
const ENTRANCE := [
	[0,987],[203,987],[280,972],[350,927],[424,892],[500,848],[566,816],
	[592,790],[613,773],[780,773],
]
const RAVINE := [
	[780,963],[829,979],[863,1010],[910,1046],[933,1046],[945,1014],
	[945,860],[1062,860],[1062,1010],[1087,1060],[1180,1037],[1450,1045],
	[1660,1062],[1812,1063],[1928,1049],
]
const TERRACES := [
	[1928,944],[2056,936],[2080,906],[2080,863],[2208,853],[2220,832],
	[2220,771],[2377,771],[2377,843],[2428,834],[2454,790],[2454,698],
	[2650,698],[2650,970],[2680,970],[2734,975],[2796,997],[2860,1050],[2897,1050],
	[2897,852],[3072,852],[3108,885],[3185,933],[3265,983],[3325,996],
	[3405,1042],[3510,1050],[3660,1038],[3890,1015],[3985,1015],[4160,1042],[4354,1045],
]
# The left edge of this solid is the uninterrupted wall-jump face.
const MOUNTAIN := [
	[4354,427],[4768,427],[4817,474],[4878,531],[4970,599],[5056,651],
	[5166,720],[5255,773],[5345,835],[5453,897],[5520,936],[5607,977],
	[5695,1004],[6000,1008],
]
const PLATFORMS := {
	"fallen_pine": [[1252,1040],[1440,988],[1570,948],[1645,918],[1712,908]],
	"west_deck": [[1234,648],[1465,648]],
	"west_crown": [[1150,410],[1260,412],[1358,438],[1470,426],[1574,432]],
	"east_deck": [[1624,816],[1855,816]],
	"east_crown": [[1620,614],[1748,600],[1812,627]],
	"east_bough": [[1840,667],[1952,631],[2050,647],[2172,649],[2240,641]],
	"ridge_bough": [[2500,683],[2580,662],[2714,682],[2820,678],[2860,666]],
	"farm_loading_deck": [[5550,771],[5989,771]],
}
const FEET := {
	"z07:box0":[252,978], "z07:box1":[1003,860], "z07:box2":[2740,681], "z07:box3":[5820,771],
	"z07:entrance_flower":[666,773], "z07:west_ridge_squirrel":[1346,648],
	"z07:east_bough_squirrel":[2980,852], "z07:clearing_flower":[3915,1015],
	"z07:forest_honey_bee":[2310,591], "z07:forest_hydrangea_golem":[3940,1015],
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

	# Preserve the existing IDs, difficulty filters and rewards on the new terrain.
	for row: Dictionary in area["objects"] + area["enemies"]:
		row["feet"] = FEET[row["id"]]
		if row["id"] == "z07:forest_honey_bee":
			row["arena"] = [2030,440,2670,771]
			row["reward"]["feet"] = [2290,771]
		elif row["id"] == "z07:forest_hydrangea_golem":
			row["arena"] = [3700,770,4310,1045]
			row["reward"]["feet"] = [4190,1042]
	for trap: Dictionary in area["traps"]:
		if trap["id"] == "rolling_log":
			trap["spawn_feet"] = [620,773]
			trap["stop_feet"] = [260,977]
			trap["warning_world"] = [380,852]
			trap["trigger_x"] = [326,565]
			trap["safe_wait_x"] = [60,195]
		elif trap["id"] == "thorn_vine":
			trap["hazard_rect"] = [3400,992,180,53]
			trap["warning_world"] = [3350,943]
			trap["takeoff_x"] = [3270,3380]
			trap["landing_x"] = [3600,3750]
