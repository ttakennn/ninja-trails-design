@tool
extends "res://maps/orchard_village/tools/build_map01_zone4.gd"
## Bake the final orchard arena using existing items textures only.
## Run: Godot --headless --path . --script scripts/utils/build_map01_zone6.gd
## Outputs editor-paintable scene data; adds no boss AI or new image assets.

const ZONE6_OUTPUT := "res://maps/orchard_village/tiles/map01/zone6/"
const ZONE6_SCENE := "res://maps/orchard_village/stages/map01_zone6.tscn"


func _initialize() -> void:
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(ZONE6_OUTPUT))
	zone = Node2D.new()
	zone.name = "Zone 6"
	zone.z_index = -10
	zone.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	zone.set_meta("description", "Final orchard arena / paired lantern gates / floating meadows / stone steps / flower arch")
	zone.set_meta("width", 2160)
	zone.set_meta("arena_rect", Rect2(960, 200, 600, 340))
	var ground_set := load("res://maps/orchard_village/tiles/map01/zone5/ground.tres").duplicate(true) as TileSet
	ground_set.resource_name = "Zone 6 Ground (items)"
	_save(ground_set, ZONE6_OUTPUT + "ground.tres")
	ground = _layer("Ground", ground_set, 5)
	props_set = TileSet.new()
	props_set.tile_size = Vector2i(CELL, CELL)
	props_set.resource_name = "Zone 6 Arena and Flower Shrine Props (items)"
	scenery = _layer("Orchard", props_set, 3)
	timber = _layer("TimberAndGates", props_set, 4)
	details = _layer("FlowersAndVines", props_set, 7)
	for layer in [scenery, timber, details]:
		layer.collision_enabled = false

	# Seam at world x=10820, y=480. The arena's entire floor is continuous.
	_mass(0, 100, 480)
	_slope_down(100, 480, 2)
	_mass(180, 340, 520)
	_mass(340, 500, 660)
	_mass(500, 660, 580)
	_mass(660, 800, 380)
	_mass(800, 1720, 540)
	_slope_up(1720, 540, 3)
	_mass(1840, 1940, 480)
	_mass(1940, 2160, 400)

	var platform_set := TileSet.new()
	platform_set.tile_size = Vector2i(CELL, CELL)
	platform_set.resource_name = "Zone 6 One Way Entry and Arena Islands"
	platform_set.add_physics_layer()
	platform_set.set_physics_layer_collision_layer(0, 1)
	_add_platform_source(platform_set, 0, "terrain/village2_floating_island.png", Vector2i(84, 54), Vector2i.ZERO)
	platforms = _layer("JumpPlatforms", platform_set, 6)
	for point in [Vector2i(360, 500), Vector2i(460, 440), Vector2i(560, 380), Vector2i(1040, 380), Vector2i(1120, 380), Vector2i(1340, 380), Vector2i(1420, 380)]:
		platforms.set_cell(point / CELL, 0, Vector2i.ZERO)
	_save(platform_set, ZONE6_OUTPUT + "platforms.tres")
	_stone_steps()

	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(80, 480))
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(260, 520))
	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(1840, 480))
	_prop(scenery, "trees/village2_apple_tree_small.png", Vector2i(2100, 400))
	for point in [Vector2i(320, 520), Vector2i(740, 380), Vector2i(2040, 400)]:
		_prop(scenery, "fences/village2_wood_fence_short.png", point)
	# The available stone/flower arch replaces the reference's bespoke apple emblem arch.
	_prop(timber, "arches/village2_flower_arch.png", Vector2i(2040, 400))
	for point in [Vector2i(180, 520), Vector2i(680, 380), Vector2i(1180, 540), Vector2i(1380, 540), Vector2i(1900, 480), Vector2i(2120, 400)]:
		_prop(scenery, "rocks/village_rock_cluster_large.png", point)
	_gate(900, 540)
	_gate(1620, 540)

	for point in [Vector2i(20, 480), Vector2i(320, 520), Vector2i(360, 660), Vector2i(640, 580), Vector2i(780, 380), Vector2i(1760, 520), Vector2i(1920, 480), Vector2i(2140, 400)]:
		_prop(details, "bushes/village2_pink_flower_bush_small.png", point)
	for point in [Vector2i(140, 500), Vector2i(280, 520), Vector2i(440, 660), Vector2i(540, 580), Vector2i(720, 380), Vector2i(980, 540), Vector2i(1140, 540), Vector2i(1360, 540), Vector2i(1460, 540), Vector2i(1740, 540), Vector2i(1780, 520), Vector2i(1960, 400), Vector2i(2080, 400)]:
		_prop(details, "flowers/village_white_flowers_03.png", point)
	for point in [Vector2i(220, 520), Vector2i(580, 580), Vector2i(800, 540), Vector2i(1080, 540), Vector2i(1520, 540), Vector2i(1820, 500)]:
		_prop(details, "flowers/village2_lavender.png", point)
	for point in [Vector2i(400, 660), Vector2i(620, 580), Vector2i(760, 380), Vector2i(1000, 540), Vector2i(1240, 540), Vector2i(1300, 540), Vector2i(1440, 540), Vector2i(1700, 540), Vector2i(1800, 500), Vector2i(1980, 400)]:
		_prop(details, "plants/village_grass_tuft_02.png", point)
	for point in [Vector2i(1080, 380), Vector2i(1380, 380)]:
		_prop(details, "bushes/village2_white_flower_bush_small.png", point)
	for point in [Vector2i(1160, 380), Vector2i(1460, 380)]:
		_prop(details, "bushes/village2_pink_flower_bush_small.png", point)
	for point in [Vector2i(40, 580), Vector2i(300, 620), Vector2i(680, 480), Vector2i(780, 560), Vector2i(880, 640), Vector2i(1560, 660), Vector2i(2100, 560)]:
		_prop(details, "vines/village2_vines_vertical_01.png", point)
	for x in range(60, 300, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 700))
	for x in range(800, 2140, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 700))
	_save(props_set, ZONE6_OUTPUT + "props.tres")
	_add_apples()
	_markers()
	var packed := PackedScene.new()
	var result := packed.pack(zone)
	assert(result == OK, "Cannot pack Zone 6")
	_save(packed, ZONE6_SCENE)
	print("Baked Zone 6: %d ground cells, %d one-way island tiles, %d prop sources" % [ground.get_used_cells().size(), platforms.get_used_cells().size(), prop_ids.size()])
	zone.free()
	quit()


func _stone_steps() -> void:
	var tiles := TileSet.new()
	tiles.tile_size = Vector2i(CELL, CELL)
	tiles.resource_name = "Zone 6 Solid Stone Steps (items)"
	tiles.add_physics_layer()
	tiles.set_physics_layer_collision_layer(0, 1)
	var atlas := TileSetAtlasSource.new()
	atlas.texture = load(ITEMS + "panels/village_stone_panel_collection.png")
	atlas.texture_region_size = Vector2i(100, 20)
	atlas.create_tile(Vector2i.ZERO)
	tiles.add_source(atlas, 0)
	var data := atlas.get_tile_data(Vector2i.ZERO, 0)
	data.texture_origin = Vector2i(-40, 0)
	data.set_collision_polygons_count(0, 1)
	data.set_collision_polygon_points(0, 0, PackedVector2Array([Vector2(-10, -10), Vector2(90, -10), Vector2(90, 10), Vector2(-10, 10)]))
	var steps := _layer("StoneSteps", tiles, 6)
	for point in [Vector2i(1840, 460), Vector2i(1860, 440), Vector2i(1880, 420)]:
		steps.set_cell(point / CELL, 0, Vector2i.ZERO)
	_save(tiles, ZONE6_OUTPUT + "stone.tres")


func _gate(center: int, floor_y: int) -> void:
	for x in [center - 60, center + 60]:
		for y in [floor_y - 140, floor_y - 100, floor_y - 60, floor_y - 20, floor_y]:
			_prop(timber, "wood/village2_wood_post.png", Vector2i(x, y), Rect2i(6, 16, 16, 40))
	for x in [center - 40, center + 40]:
		_prop(timber, "wood/village_wood_plank_collection.png", Vector2i(x, floor_y - 160), Rect2i(0, 0, 100, 20))
	_prop(scenery, "decorations/village_red_banner.png", Vector2i(center + 20, floor_y - 80))
	_prop(timber, "lamps/village2_lamp_bracket.png", Vector2i(center - 100, floor_y - 40))
	_prop(timber, "lamps/village2_lamp_bracket.png", Vector2i(center + 100, floor_y - 40), Rect2i(), true)
	for x in [center - 100, center + 100]:
		_prop(scenery, "fences/village2_wood_fence_short.png", Vector2i(x, floor_y))
	_prop(details, "flowers/village2_pink_flower_box.png", Vector2i(center - 60, floor_y))
	_prop(details, "flowers/village2_yellow_flower_pot.png", Vector2i(center + 60, floor_y))


func _markers() -> void:
	var points := {
		"Entry": Vector2(40, 480),
		"ArenaLeft": Vector2(960, 540),
		"BossSpawn": Vector2(1260, 540),
		"ArenaRight": Vector2(1560, 540),
		"RewardSpawn": Vector2(1280, 540),
		"FlowerShrine": Vector2(2040, 400),
		"Exit": Vector2(2080, 400),
	}
	for label in points:
		var marker := Marker2D.new()
		marker.name = label
		marker.position = points[label]
		_own(marker)


func _add_apples() -> void:
	var pickups := Node2D.new()
	pickups.name = "Apples"
	pickups.z_index = 10
	_own(pickups)
	var apple_scene := load("res://maps/orchard_village/collectibles/apple/apple.tscn") as PackedScene
	var points := [Vector2(400, 420), Vector2(500, 360), Vector2(600, 300)]
	for i in range(points.size()):
		var apple := apple_scene.instantiate(PackedScene.GEN_EDIT_STATE_INSTANCE) as Node2D
		apple.name = "Apple%02d" % (i + 1)
		apple.position = points[i]
		pickups.add_child(apple)
		apple.owner = zone
