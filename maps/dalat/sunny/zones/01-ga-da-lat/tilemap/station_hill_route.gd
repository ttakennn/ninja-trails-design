extends RefCounted

# Both terrain surfaces meet at x = 4120. The right edge meets the Zone 2 portal.
const LOWER_LANE := [
	[2160,640],[3340,640],[3360,640],[3418,614],[3524,570],[3648,533],
	[3754,493],[3837,454],[3890,432],[3938,423],[4024,423],[4060,428],
	[4070,448],[4082,469],[4096,486],[4120,494],
]
const EXIT_SLOPE := [
	[4120,494],[4169,497],[4225,512],[4320,536],[4360,559],[4415,600],
	[4457,600],[4490,621],[4525,623],[4563,623],[4612,622],[4710,627],[4835,633],
	[4990,636],[5138,640],[5200,640],
]
const ROOT_BANK_STARTS := [3754, 3837, 3890, 3938, 4024, 4060, 4070, 4082, 4096]
const STONE_TREAD_STARTS := [4360, 4415, 4457, 4490, 4525]
const BRANCH := [[3997,280],[4120,280]]
const GRASS_LEDGE := [[4181,425],[4322,425]]

static func apply(zone: Dictionary) -> void:
	for surface: Dictionary in zone["surfaces"]:
		match surface["id"]:
			"lower_lane":
				surface["points"] = LOWER_LANE.duplicate(true)
				surface["bare_cap_starts"] = ROOT_BANK_STARTS
			"exit_slope":
				surface["points"] = EXIT_SLOPE.duplicate(true)
				surface["bare_cap_starts"] = STONE_TREAD_STARTS
			"scaffold_deck":
				surface["id"] = "pine_branch"
				surface["points"] = BRANCH.duplicate(true)
				surface["draw_terrain"] = false
	zone["surfaces"].append({
		"id":"pine_grass_ledge", "type":"one_way",
		"points":GRASS_LEDGE.duplicate(true), "draw_terrain":false,
	})
	var crate_art := ["res://map/dalat_sunny/sunny_route/art/Box-Kit/box-v1/common_box_6f_128.png"]
	for box: Dictionary in zone["objects"]:
		if box["kind"] == "box":
			box["textures"] = crate_art
		match box["id"]:
			"z01:box0":
				box["flip"] = true
				box["levels"] = ["easy","medium"]
			"z01:box1":
				box["feet"] = [2990,291]
				box["surface"] = "freight_roof"
			"z01:box2":
				box["feet"] = [2384,640]
				box["flip"] = true
			"z01:box3":
				box["feet"] = [2328,640]
	# Keep the original IDs and place each group in a single row.
	for extra: Dictionary in [
		{"id":"z01:box4","feet":[1214,480],"levels":["easy","medium"]},
		{"id":"z01:box5","feet":[1336,480],"levels":["hard"]},
		{"id":"z01:box6","feet":[1326,480],"flip":true,"levels":["easy","medium"]},
		{"id":"z01:box9","feet":[1224,480],"levels":["hard"]},
		{"id":"z01:box10","feet":[1280,480],"flip":true,"levels":["hard"]},
		{"id":"z01:box7","feet":[1392,480],"levels":["hard"]},
		{"id":"z01:box8","feet":[2440,640],"levels":["medium","hard"],"surface":"lower_lane"},
	]:
		extra["kind"] = "box"
		extra["hits"] = 1
		extra["surface"] = extra.get("surface","forecourt_and_left_platform")
		extra["textures"] = crate_art
		zone["objects"].append(extra)
	zone["chests"].append({
		"id":"z01:pine_chest", "type":"golden_chest", "rarity":"common", "style":"universal", "feet":[4084,280],
	})
	for enemy: Dictionary in zone["enemies"].duplicate():
		match enemy["id"]:
			"z01:coach_approach":
				enemy["feet"] = [1900,480]
				enemy["levels"] = ["hard"]
			"z01:freight_roof":
				enemy["feet"] = [3130,291]
			"z01:under_right_arch":
				enemy["feet"] = [3100,640]
				enemy["patrol"] = 45
			"z01:yard_exit":
				enemy["feet"] = [4630,623]
			"z01:scaffold":
				zone["enemies"].erase(enemy)

