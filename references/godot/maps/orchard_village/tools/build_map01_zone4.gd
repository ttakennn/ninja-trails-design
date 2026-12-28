@tool
extends "res://maps/orchard_village/tools/build_map01_zone3.gd"
## Explicit editor utility; outputs static, editable TileMapLayers and TileSets.
## Run: Godot --headless --path . --script scripts/utils/build_map01_zone4.gd
## Reuses placement/gate helpers and existing items; does not rebuild earlier zones.

const ZONE4_OUTPUT := "res://maps/orchard_village/tiles/map01/zone4/"
const ZONE4_SCENE := "res://maps/orchard_village/stages/map01_zone4.tscn"


func _initialize() -> void:
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(ZONE4_OUTPUT))
	zone = Node2D.new()
	zone.name = "Zone 4"
	zone.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	zone.z_index = -10
	zone.set_meta("description", "Orchard jumping course / recovery ledges / timber crossing / high column / lantern gate")
	zone.set_meta("width", 2160)
	var ground_set := load("res://maps/orchard_village/tiles/map01/zone3/ground.tres").duplicate(true) as TileSet
	ground_set.resource_name = "Zone 4 Grass and Soil (items)"
	_add_uphill_tile(ground_set)
	_save(ground_set, ZONE4_OUTPUT + "ground.tres")
	ground = _layer("Ground", ground_set, 5)
	props_set = TileSet.new()
	props_set.tile_size = Vector2i(CELL, CELL)
	props_set.resource_name = "Zone 4 Orchard and Lantern Gate (items)"
	scenery = _layer("Orchard", props_set, 3)
	timber = _layer("TimberAndGate", props_set, 4)
	details = _layer("FlowersAndVines", props_set, 7)
	for layer in [scenery, timber, details]:
		layer.collision_enabled = false

	# Entrance is level with Zone 3's exit at world x=6500, y=480.
	_mass(0, 100, 480)
	_slope_down(100, 480, 2)
	_mass(180, 400, 520)
	# Lower landings catch missed jumps; gaps still require deliberate takeoffs.
	_mass(400, 560, 660)
	_mass(560, 720, 580)
	_mass(720, 880, 360)
	_mass(880, 1000, 580)
	_mass(1040, 1280, 560)
	_mass(1280, 1380, 480)
	_mass(1380, 1540, 300)
	_mass(1540, 1660, 400)
	_mass(1660, 1800, 580)
	_mass(1800, 1880, 200)
	_slope_up(1880, 520, 2)
	_mass(1960, 2160, 480)

	var platform_set := TileSet.new()
	platform_set.tile_size = Vector2i(CELL, CELL)
	platform_set.resource_name = "Zone 4 One Way Jumping Course"
	platform_set.add_physics_layer()
	platform_set.set_physics_layer_collision_layer(0, 1)
	_add_platform_source(platform_set, 0, "terrain/village2_floating_island.png", Vector2i(84, 54), Vector2i.ZERO)
	_add_platform_source(platform_set, 1, "wood/village_wood_plank_collection.png", Vector2i(100, 20), Vector2i.ZERO)
	platforms = _layer("JumpPlatforms", platform_set, 6)
	for point in [Vector2i(440, 500), Vector2i(540, 440), Vector2i(640, 400), Vector2i(920, 340), Vector2i(1060, 300), Vector2i(1140, 300), Vector2i(1260, 320), Vector2i(1600, 280), Vector2i(1700, 240)]:
		platforms.set_cell(point / CELL, 0, Vector2i.ZERO)
	# Recovery steps return to the high route; all can be edited in the TileMap editor.
	for point in [Vector2i(880, 480), Vector2i(1680, 500)]:
		platforms.set_cell(point / CELL, 1, Vector2i.ZERO)
	_save(platform_set, ZONE4_OUTPUT + "platforms.tres")

	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(80, 480))
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(260, 520))
	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(1460, 300))
	for point in [Vector2i(320, 520), Vector2i(800, 360), Vector2i(1160, 560), Vector2i(1480, 300)]:
		_prop(scenery, "fences/village2_wood_fence_short.png", point)
	for point in [Vector2i(180, 520), Vector2i(750, 360), Vector2i(1210, 560), Vector2i(1400, 300), Vector2i(1600, 400), Vector2i(1860, 200)]:
		_prop(scenery, "rocks/village_rock_cluster_large.png", point)
	_prop(scenery, "signs/village2_direction_sign.png", Vector2i(360, 520))

	# Reconstruct the reference's crossed wooden support beneath the grass deck.
	for x in [1080, 1200]:
		for y in [380, 420, 460]:
			_prop(timber, "wood/village2_wood_post.png", Vector2i(x, y), Rect2i(6, 16, 16, 40))
	_prop(timber, "fences/village2_wood_gate.png", Vector2i(1140, 440))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(1080, 400))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(1200, 400), Rect2i(), true)
	_build_gate()

	for point in [Vector2i(20, 480), Vector2i(380, 520), Vector2i(430, 660), Vector2i(700, 580), Vector2i(840, 360), Vector2i(900, 580), Vector2i(1080, 560), Vector2i(1340, 480), Vector2i(1520, 300), Vector2i(1640, 400), Vector2i(1680, 580), Vector2i(1820, 200), Vector2i(1940, 480)]:
		_prop(details, "bushes/village2_pink_flower_bush_small.png", point)
	for point in [Vector2i(140, 500), Vector2i(300, 520), Vector2i(500, 660), Vector2i(600, 580), Vector2i(780, 360), Vector2i(960, 580), Vector2i(1060, 560), Vector2i(1260, 560), Vector2i(1300, 480), Vector2i(1420, 300), Vector2i(1560, 400), Vector2i(1760, 580), Vector2i(1840, 200), Vector2i(2140, 480)]:
		_prop(details, "flowers/village_white_flowers_03.png", point)
	for point in [Vector2i(220, 520), Vector2i(660, 580), Vector2i(920, 580), Vector2i(1100, 560), Vector2i(1320, 480), Vector2i(1620, 400), Vector2i(1740, 580)]:
		_prop(details, "flowers/village2_lavender.png", point)
	for point in [Vector2i(340, 520), Vector2i(460, 660), Vector2i(640, 580), Vector2i(820, 360), Vector2i(980, 580), Vector2i(1180, 560), Vector2i(1360, 480), Vector2i(1440, 300), Vector2i(1580, 400), Vector2i(1700, 580), Vector2i(1920, 500)]:
		_prop(details, "plants/village_grass_tuft_02.png", point)
	for point in [Vector2i(40, 580), Vector2i(320, 620), Vector2i(580, 680), Vector2i(740, 440), Vector2i(860, 500), Vector2i(1240, 660), Vector2i(1400, 400), Vector2i(1520, 500), Vector2i(1640, 520), Vector2i(1820, 300), Vector2i(1860, 440), Vector2i(2120, 580)]:
		_prop(details, "vines/village2_vines_vertical_01.png", point)
	for point in [Vector2i(200, 660), Vector2i(800, 600), Vector2i(1160, 700), Vector2i(1460, 600), Vector2i(1840, 560)]:
		_prop(details, "vines/village2_vines_vertical_02.png", point)
	# Short decorative lower lips mirror the reference; recovery tops have real collision.
	for x in range(60, 360, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 700))
	for x in range(1040, 1660, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 710))
	for x in range(2020, 2140, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 700))

	_save(props_set, ZONE4_OUTPUT + "props.tres")
	_add_apples()
	for label in ["Entry", "Exit"]:
		var marker := Marker2D.new()
		marker.name = label
		marker.position = Vector2(40, 480) if label == "Entry" else Vector2(2080, 480)
		_own(marker)
	var packed := PackedScene.new()
	var result := packed.pack(zone)
	assert(result == OK, "Cannot pack Zone 4")
	_save(packed, ZONE4_SCENE)
	print("Baked Zone 4: %d ground cells, %d platforms, %d prop sources" % [ground.get_used_cells().size(), platforms.get_used_cells().size(), prop_ids.size()])
	zone.free()
	quit()


func _add_uphill_tile(tiles: TileSet) -> void:
	var atlas := tiles.get_source(42) as TileSetAtlasSource
	var alternative := atlas.create_alternative_tile(Vector2i.ZERO, 2)
	var data := atlas.get_tile_data(Vector2i.ZERO, alternative)
	data.texture_origin = Vector2i(-10, -30)
	data.z_index = 1
	data.set_collision_polygons_count(0, 1)
	data.set_collision_polygon_points(0, 0, PackedVector2Array([Vector2(-10, 10), Vector2(30, -10), Vector2(30, 70), Vector2(-10, 70)]))


func _slope_up(left: int, bottom: int, count: int) -> void:
	for step in range(count):
		var x := left + step * 40
		var y := bottom - (step + 1) * 20
		ground.set_cell(Vector2i(x / CELL, y / CELL), 42, Vector2i.ZERO, 2)
		_mass(x, x + 40, y + 80, false)


func _add_apples() -> void:
	var pickups := Node2D.new()
	pickups.name = "Apples"
	pickups.z_index = 10
	_own(pickups)
	var apple_scene := load("res://maps/orchard_village/collectibles/apple/apple.tscn") as PackedScene
	# The elevated trail rewards repeated jumps; lower apples mark recovery landings.
	var points := [Vector2(480, 420), Vector2(580, 360), Vector2(680, 320), Vector2(800, 280), Vector2(960, 250), Vector2(1080, 200), Vector2(1160, 160), Vector2(1240, 200), Vector2(1300, 240), Vector2(1640, 190), Vector2(1740, 150), Vector2(1840, 110), Vector2(460, 590), Vector2(680, 500), Vector2(900, 400), Vector2(1180, 480), Vector2(1330, 420), Vector2(1730, 420)]
	for i in range(points.size()):
		var apple := apple_scene.instantiate(PackedScene.GEN_EDIT_STATE_INSTANCE) as Node2D
		apple.name = "Apple%02d" % (i + 1)
		apple.position = points[i]
		pickups.add_child(apple)
		apple.owner = zone
