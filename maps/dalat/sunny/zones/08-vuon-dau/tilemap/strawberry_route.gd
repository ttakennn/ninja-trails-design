extends RefCounted

static func apply(area: Dictionary) -> void:
	for surface: Dictionary in area["surfaces"]:
		if surface.get("id") == "treehouse_balcony":
			surface["points"] = [[3455,121],[3690,121]]
	area["enemies"] = [
		{"id":"z08:entry_slime","kind":"slime","feet":[540,531],"patrol":42},
		{"id":"z08:ditch_slime","kind":"slime","feet":[704,531],"patrol":40,"levels":["medium","hard"]},
		{"id":"z08:target_squirrel","kind":"squirrel","feet":[1220,473],"patrol":34},
		{"id":"z08:terrace_flower","kind":"hydrangea","feet":[1655,236],"patrol":0},
		{"id":"z08:field_bee","kind":"bee","feet":[2140,410],"patrol":50,"regular_bee":true},
		{"id":"z08:waterfall_bee","kind":"bee","feet":[2780,333],"patrol":48,"levels":["hard"],"regular_bee":true},
		{"id":"z08:bough_squirrel","kind":"squirrel","feet":[3313,216],"patrol":55,"levels":["medium","hard"]},
		{"id":"z08:balcony_bee","kind":"bee","feet":[3660,45],"patrol":40,"levels":["medium","hard"],"regular_bee":true},
		{"id":"z08:deck_squirrel","kind":"squirrel","feet":[3670,335],"patrol":26},
		{"id":"z08:orchard_slime","kind":"slime","feet":[4020,504],"patrol":12},
		{"id":"z08:tunnel_squirrel","kind":"squirrel","feet":[4150,330],"patrol":55,"levels":["hard"]},
		{"id":"z08:roof_flower","kind":"hydrangea","feet":[4600,207],"patrol":0},
		{"id":"z08:lakeside_squirrel","kind":"squirrel","feet":[4850,208],"patrol":10,"levels":["hard"]},
		{"id":"z08:approach_slime","kind":"slime","feet":[5055,442],"patrol":28},
	]
	area["ground_art_offset"] = 5.0
	for enemy: Dictionary in area["enemies"]:
		if enemy["kind"] != "bee":
			enemy["art_offset_y"] = area["ground_art_offset"]
	area["chests"] = [
		{"id":"z08:terrace_chest","style":"universal","feet":[1554,236],"requires_defeats":["z08:terrace_flower"]},
		{"id":"z08:balcony_chest","style":"universal","feet":[3545,121],"requires_defeats":["z08:bough_squirrel","z08:balcony_bee"],"levels":["medium","hard"]},
		{"id":"z08:deck_chest","style":"universal","feet":[3790,335],"requires_defeats":["z08:deck_squirrel"]},
		{"id":"z08:roof_chest","style":"universal","feet":[4730,208],"requires_defeats":["z08:roof_flower","z08:lakeside_squirrel"],"levels":["hard"]},
		{"id":"z08:mill_chest","style":"universal","feet":[5145,442],"requires_defeats":["z08:approach_slime"]},
	]
	area["objects"] = [
		{"id":"z08:box0","kind":"box","feet":[927,505]},
		{"id":"z08:box4","kind":"box","feet":[983,505]},
		{"id":"z08:box7","kind":"box","feet":[955,450],"levels":["medium","hard"],"supports":["z08:box0","z08:box4"]},
		{"id":"z08:box5","kind":"box","feet":[1395,357]},
		{"id":"z08:box1","kind":"box","feet":[2765,473]},
		{"id":"z08:box2","kind":"box","feet":[3790,517]},
		{"id":"z08:box8","kind":"box","feet":[3846,517],"levels":["medium","hard"]},
		{"id":"z08:box10","kind":"box","feet":[3818,462],"levels":["hard"],"supports":["z08:box2","z08:box8"]},
		{"id":"z08:box11","kind":"box","feet":[4744,522],"levels":["hard"]},
		{"id":"z08:box12","kind":"box","feet":[4800,522],"levels":["hard"]},
		{"id":"z08:box3","kind":"box","feet":[5260,466]},
		{"id":"z08:box6","kind":"box","feet":[5316,466]},
		{"id":"z08:box9","kind":"box","feet":[5288,411],"levels":["medium","hard"],"supports":["z08:box3","z08:box6"]},
	] + area["objects"].filter(func(item: Dictionary) -> bool: return item["kind"] != "box")
	for item: Dictionary in area["objects"]:
		if item["id"] == "z08:door":
			item["hit_rect"] = item["rect"]
			item["rect"] = [4135,427,134,137]
	area["traps"] = [
		{"id":"thorn_field","type":"ground_thorns","surface":"arrival_field","levels":["easy","medium","hard"],"active_difficulties":["easy","medium","hard"],
			"hazard_rect":[1840,451,280,84],"takeoff_x":[1774,1800],"landing_x":[2160,2250],
			"texture":"res://map/dalat_sunny/zone-4/art/sprites/thorn-vine-24.png"},
		{"id":"thorn_root","type":"ground_thorns","surface":"earth_passage","levels":["medium","hard"],"active_difficulties":["medium","hard"],
			"hazard_rect":[3385,430,280,84],"takeoff_x":[3260,3345],"landing_x":[3705,3736],
			"texture":"res://map/dalat_sunny/zone-4/art/sprites/thorn-vine-24.png"},
	]

static func apply_room(room: Dictionary) -> void:
	room["cave_texture"] = "res://map/dalat_sunny/zone-8/art/strawberry-cellar.png"
	room["enemies"] = []
	room["surfaces"] = room["surfaces"].filter(func(surface: Dictionary) -> bool: return surface["id"] == "room_floor")
	room["chests"] = [
		{"id":"z08_room:gold_1","feet":[560,510],"style":"golden","rarity":"rare","coin_range":[150,200],"levels":["hard"]},
		{"id":"z08_room:gold_2","feet":[895,510],"style":"golden","rarity":"rare","coin_range":[150,200],"levels":["hard"]},
		{"id":"z08_room:gold_3","feet":[1230,510],"style":"golden","rarity":"rare","coin_range":[150,200],"levels":["hard"]},
	]
