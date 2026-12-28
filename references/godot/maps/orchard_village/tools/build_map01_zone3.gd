@tool
extends "res://maps/orchard_village/tools/build_map01_zone2.gd"
## Bake Zone 3 as editable TileMapLayers, using the existing items textures.
## Run explicitly: Godot --headless --path . --script scripts/utils/build_map01_zone3.gd
## Uses the Zone 2 atlas/placement helpers; never rebuilds Zone 2.

const ZONE3_OUTPUT := "res://maps/orchard_village/tiles/map01/zone3/"
const ZONE3_SCENE := "res://maps/orchard_village/stages/map01_zone3.tscn"


func _initialize() -> void:
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(ZONE3_OUTPUT))
	zone = Node2D.new()
	zone.name = "Zone 3"
	zone.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	zone.z_index = -10
	zone.set_meta("description", "Descending orchard / high meadow / timber crossing / lantern gate")
	zone.set_meta("width", 2160)
	var ground_set := load("res://maps/orchard_village/tiles/map01/zone2/ground.tres").duplicate(true) as TileSet
	ground_set.resource_name = "Zone 3 Grass and Soil (items)"
	_save(ground_set, ZONE3_OUTPUT + "ground.tres")
	ground = _layer("Ground", ground_set, 5)
	props_set = TileSet.new()
	props_set.tile_size = Vector2i(CELL, CELL)
	props_set.resource_name = "Zone 3 Orchard and Lantern Gate (items)"
	scenery = _layer("Orchard", props_set, 3)
	timber = _layer("TimberAndGate", props_set, 4)
	details = _layer("FlowersAndVines", props_set, 7)
	for layer in [scenery, timber, details]:
		layer.collision_enabled = false

	# x=4340, y=400 meets the Zone 2 exit without a gap or height change.
	_mass(0, 100, 400)
	_slope_down(100, 400, 6)
	_mass(340, 720, 520)
	_mass(720, 1000, 280)
	_mass(1000, 1480, 520)
	_mass(1480, 1600, 240)
	_mass(1600, 1720, 340)
	_mass(1720, 1840, 420)
	_slope_down(1840, 420, 3)
	_mass(1960, 2160, 480)

	var platform_set := TileSet.new()
	platform_set.tile_size = Vector2i(CELL, CELL)
	platform_set.resource_name = "Zone 3 One Way Grass and Wooden Steps"
	platform_set.add_physics_layer()
	platform_set.set_physics_layer_collision_layer(0, 1)
	_add_platform_source(platform_set, 0, "terrain/village2_floating_island.png", Vector2i(84, 54), Vector2i.ZERO)
	_add_platform_source(platform_set, 1, "wood/village_wood_plank_collection.png", Vector2i(100, 20), Vector2i.ZERO)
	platforms = _layer("JumpPlatforms", platform_set, 6)
	# Entry steps, the reference's upper crossing, and a recoverable lower route.
	for point in [Vector2i(560, 440), Vector2i(640, 360), Vector2i(1040, 280), Vector2i(1200, 260), Vector2i(1280, 260), Vector2i(1400, 220), Vector2i(1360, 360)]:
		platforms.set_cell(point / CELL, 0, Vector2i.ZERO)
	for x in [1160, 1280]:
		platforms.set_cell(Vector2i(x / CELL, 22), 1, Vector2i.ZERO)
	_save(platform_set, ZONE3_OUTPUT + "platforms.tres")

	# Three apple trees descend with the slope; the large tree marks the high meadow.
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(60, 400))
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(260, 480))
	_prop(scenery, "trees/village2_apple_tree_small.png", Vector2i(460, 520))
	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(860, 280))
	for point in [Vector2i(500, 520), Vector2i(840, 280)]:
		_prop(scenery, "fences/village2_wood_fence_short.png", point)
	_prop(scenery, "rocks/village_rock_cluster_large.png", Vector2i(770, 280))
	_prop(scenery, "rocks/village_rock_cluster_large.png", Vector2i(1100, 520))
	_prop(scenery, "signs/village2_direction_sign.png", Vector2i(400, 520))

	# The upper grass deck rests on posts and an existing crossed wooden gate.
	for x in [1220, 1340]:
		for y in [340, 380, 420]:
			_prop(timber, "wood/village2_wood_post.png", Vector2i(x, y), Rect2i(6, 16, 16, 40))
	_prop(timber, "fences/village2_wood_gate.png", Vector2i(1280, 400))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(1220, 360))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(1340, 360), Rect2i(), true)
	_build_gate()

	for point in [Vector2i(180, 440), Vector2i(360, 520), Vector2i(680, 520), Vector2i(950, 280), Vector2i(1020, 520), Vector2i(1420, 520), Vector2i(1660, 340), Vector2i(1940, 480)]:
		_prop(details, "bushes/village2_pink_flower_bush_small.png", point)
	for point in [Vector2i(20, 400), Vector2i(320, 500), Vector2i(620, 520), Vector2i(930, 280), Vector2i(1060, 520), Vector2i(1440, 520), Vector2i(1540, 240), Vector2i(1700, 340), Vector2i(1760, 420), Vector2i(2140, 480)]:
		_prop(details, "flowers/village_white_flowers_03.png", point)
	for point in [Vector2i(220, 460), Vector2i(520, 520), Vector2i(980, 280), Vector2i(1040, 520), Vector2i(1460, 520)]:
		_prop(details, "flowers/village2_lavender.png", point)
	for point in [Vector2i(120, 400), Vector2i(380, 520), Vector2i(700, 520), Vector2i(900, 280), Vector2i(1120, 520), Vector2i(1380, 520), Vector2i(1800, 420)]:
		_prop(details, "plants/village_grass_tuft_02.png", point)
	_prop(details, "bushes/village2_white_flower_bush_small.png", Vector2i(1520, 240))
	for point in [Vector2i(40, 500), Vector2i(460, 620), Vector2i(740, 380), Vector2i(960, 400), Vector2i(1500, 340), Vector2i(1580, 440), Vector2i(1780, 520), Vector2i(2120, 580)]:
		_prop(details, "vines/village2_vines_vertical_01.png", point)
	for point in [Vector2i(200, 600), Vector2i(820, 520), Vector2i(1200, 620), Vector2i(1700, 620)]:
		_prop(details, "vines/village2_vines_vertical_02.png", point)
	# Decorative lips are non-solid, as in the reference and the preceding zone.
	for x in range(20, 660, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 690))
	for x in range(1000, 2140, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 690))

	_save(props_set, ZONE3_OUTPUT + "props.tres")
	_add_apples()
	for label in ["Entry", "Exit"]:
		var marker := Marker2D.new()
		marker.name = label
		marker.position = Vector2(40, 400) if label == "Entry" else Vector2(2080, 480)
		_own(marker)
	var packed := PackedScene.new()
	var result := packed.pack(zone)
	assert(result == OK, "Cannot pack Zone 3")
	_save(packed, ZONE3_SCENE)
	print("Baked Zone 3: %d ground cells, %d platforms, %d prop sources" % [ground.get_used_cells().size(), platforms.get_used_cells().size(), prop_ids.size()])
	zone.free()
	quit()


func _build_gate() -> void:
	# A passable landmark, assembled from existing wood, lamps, banner and flowers.
	for x in [1960, 2100]:
		for y in [340, 380, 420, 460, 480]:
			_prop(timber, "wood/village2_wood_post.png", Vector2i(x, y), Rect2i(6, 16, 16, 40))
	for x in [1980, 2080]:
		_prop(timber, "wood/village_wood_plank_collection.png", Vector2i(x, 320), Rect2i(0, 0, 100, 20))
	_prop(scenery, "decorations/village_red_banner.png", Vector2i(2040, 400))
	_prop(timber, "lamps/village2_lamp_bracket.png", Vector2i(1940, 440))
	_prop(timber, "lamps/village2_lamp_bracket.png", Vector2i(2120, 440), Rect2i(), true)
	for x in [1940, 2100]:
		_prop(scenery, "fences/village2_wood_fence_short.png", Vector2i(x, 480))
	_prop(details, "flowers/village2_pink_flower_box.png", Vector2i(1960, 480))
	_prop(details, "flowers/village2_yellow_flower_pot.png", Vector2i(2100, 480))


func _add_apples() -> void:
	var pickups := Node2D.new()
	pickups.name = "Apples"
	_own(pickups)
	var apple_scene := load("res://maps/orchard_village/collectibles/apple/apple.tscn") as PackedScene
	var points := [Vector2(600, 350), Vector2(680, 270), Vector2(980, 190), Vector2(1080, 190), Vector2(1240, 170), Vector2(1320, 160), Vector2(1440, 130), Vector2(1540, 150), Vector2(1200, 350), Vector2(1310, 350), Vector2(1380, 300), Vector2(1760, 330)]
	for i in range(points.size()):
		var apple := apple_scene.instantiate(PackedScene.GEN_EDIT_STATE_INSTANCE) as Node2D
		apple.name = "Apple%02d" % (i + 1)
		apple.position = points[i]
		pickups.add_child(apple)
		apple.owner = zone


func _save(resource: Resource, path: String) -> void:
	var result := ResourceSaver.save(resource, path, ResourceSaver.FLAG_CHANGE_PATH)
	assert(result == OK, "Cannot save " + path)
	resource.take_over_path(path)
