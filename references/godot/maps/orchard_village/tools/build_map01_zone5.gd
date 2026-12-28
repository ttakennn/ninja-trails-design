@tool
extends "res://maps/orchard_village/tools/build_map01_zone4.gd"
## Explicit editor utility. Scene data is baked, never generated during gameplay.
## Run: Godot --headless --path . --script scripts/utils/build_map01_zone5.gd
## All terrain and scenery textures reference existing files under items.

const ZONE5_OUTPUT := "res://maps/orchard_village/tiles/map01/zone5/"
const ZONE5_SCENE := "res://maps/orchard_village/stages/map01_zone5.tscn"

var arch: TileMapLayer


func _initialize() -> void:
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(ZONE5_OUTPUT))
	zone = Node2D.new()
	zone.name = "Zone 5"
	zone.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	zone.z_index = -10
	zone.set_meta("description", "Two-level orchard / solid stepped arch with open underpass / timber islands / lantern gate")
	zone.set_meta("width", 2160)
	var ground_set := load("res://maps/orchard_village/tiles/map01/zone4/ground.tres").duplicate(true) as TileSet
	ground_set.resource_name = "Zone 5 Ground and Arch (items)"
	_save(ground_set, ZONE5_OUTPUT + "ground.tres")
	ground = _layer("Ground", ground_set, 5)
	arch = _layer("ArchTerrain", ground_set, 5)
	props_set = TileSet.new()
	props_set.tile_size = Vector2i(CELL, CELL)
	props_set.resource_name = "Zone 5 Orchard and Timber Props (items)"
	scenery = _layer("Orchard", props_set, 3)
	timber = _layer("TimberAndGate", props_set, 4)
	details = _layer("FlowersAndVines", props_set, 7)
	for layer in [scenery, timber, details]:
		layer.collision_enabled = false

	# x=8660, y=480 joins Zone 4. The low route remains playable under the arch.
	_mass(0, 100, 480)
	_slope_down(100, 480, 2)
	_mass(180, 340, 520)
	_mass(340, 500, 660)
	_mass(500, 660, 600)
	_mass(660, 800, 340)
	_mass(800, 960, 680)
	_mass(960, 1100, 640)
	_mass(1100, 1260, 700)
	_mass(1260, 1340, 680)
	_mass(1340, 1440, 660)
	_mass(1440, 1560, 500)
	_mass(1560, 1640, 560)
	_mass(1640, 1720, 500)
	_mass(1720, 1800, 420)
	_mass(1800, 1880, 320)
	_slope_up(1880, 520, 2)
	_mass(1960, 2160, 480)

	# Finite solid bands make an actual overhang, leaving no invisible dirt in the tunnel.
	# Clearances account for the current ~80 px player collider and step-up jumps.
	_band(800, 960, 500, 540)
	_band(960, 1100, 420, 520)
	_band(1100, 1300, 300, 440)
	_band(1300, 1440, 220, 340)
	_band(1380, 1440, 340, 400, false)

	var platform_set := TileSet.new()
	platform_set.tile_size = Vector2i(CELL, CELL)
	platform_set.resource_name = "Zone 5 One Way Upper and Lower Islands"
	platform_set.add_physics_layer()
	platform_set.set_physics_layer_collision_layer(0, 1)
	_add_platform_source(platform_set, 0, "terrain/village2_floating_island.png", Vector2i(84, 54), Vector2i.ZERO)
	platforms = _layer("JumpPlatforms", platform_set, 6)
	for point in [Vector2i(360, 500), Vector2i(460, 440), Vector2i(560, 380), Vector2i(840, 300), Vector2i(960, 260), Vector2i(1040, 260), Vector2i(1480, 200), Vector2i(1600, 180), Vector2i(1680, 180), Vector2i(1880, 220), Vector2i(1980, 260), Vector2i(1160, 560), Vector2i(1280, 540), Vector2i(1380, 500)]:
		platforms.set_cell(point / CELL, 0, Vector2i.ZERO)
	_save(platform_set, ZONE5_OUTPUT + "platforms.tres")

	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(80, 480))
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(260, 520))
	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(1200, 300))
	for point in [Vector2i(320, 520), Vector2i(740, 340), Vector2i(880, 500), Vector2i(1040, 420), Vector2i(1380, 220), Vector2i(1500, 500), Vector2i(1680, 500)]:
		_prop(scenery, "fences/village2_wood_fence_short.png", point)
	for point in [Vector2i(180, 520), Vector2i(700, 340), Vector2i(980, 420), Vector2i(1120, 300), Vector2i(1320, 220), Vector2i(1740, 420), Vector2i(1860, 320)]:
		_prop(scenery, "rocks/village_rock_cluster_large.png", point)
	_prop(scenery, "signs/village2_direction_sign.png", Vector2i(300, 520))
	_support(980, 1100, 260)
	_support(1620, 1740, 180)
	_build_gate()

	for point in [Vector2i(20, 480), Vector2i(320, 520), Vector2i(360, 660), Vector2i(640, 600), Vector2i(780, 340), Vector2i(840, 500), Vector2i(940, 680), Vector2i(1020, 420), Vector2i(1140, 300), Vector2i(1280, 300), Vector2i(1420, 220), Vector2i(1520, 500), Vector2i(1620, 560), Vector2i(1780, 420), Vector2i(1840, 320), Vector2i(1940, 480)]:
		_prop(details, "bushes/village2_pink_flower_bush_small.png", point)
	for point in [Vector2i(140, 500), Vector2i(280, 520), Vector2i(440, 660), Vector2i(540, 600), Vector2i(720, 340), Vector2i(820, 680), Vector2i(900, 500), Vector2i(1000, 640), Vector2i(1080, 420), Vector2i(1100, 700), Vector2i(1260, 300), Vector2i(1340, 220), Vector2i(1460, 500), Vector2i(1660, 500), Vector2i(1760, 420), Vector2i(1820, 320), Vector2i(2140, 480)]:
		_prop(details, "flowers/village_white_flowers_03.png", point)
	for point in [Vector2i(220, 520), Vector2i(580, 600), Vector2i(800, 680), Vector2i(920, 680), Vector2i(1060, 640), Vector2i(1360, 660), Vector2i(1600, 560), Vector2i(1720, 420)]:
		_prop(details, "flowers/village2_lavender.png", point)
	for point in [Vector2i(400, 660), Vector2i(620, 600), Vector2i(760, 340), Vector2i(920, 500), Vector2i(1040, 640), Vector2i(1140, 700), Vector2i(1240, 300), Vector2i(1300, 680), Vector2i(1400, 220), Vector2i(1540, 500), Vector2i(1580, 560), Vector2i(1700, 500), Vector2i(1800, 320), Vector2i(1920, 500)]:
		_prop(details, "plants/village_grass_tuft_02.png", point)
	# Meadow flowers decorate the second suspended deck, as in the reference.
	_prop(details, "bushes/village2_white_flower_bush_small.png", Vector2i(1640, 180))
	_prop(details, "bushes/village2_pink_flower_bush_small.png", Vector2i(1720, 180))
	for point in [Vector2i(40, 580), Vector2i(300, 620), Vector2i(520, 700), Vector2i(680, 440), Vector2i(780, 540), Vector2i(820, 570), Vector2i(980, 520), Vector2i(1120, 420), Vector2i(1280, 400), Vector2i(1360, 320), Vector2i(1520, 620), Vector2i(1680, 620), Vector2i(1840, 440), Vector2i(2120, 580)]:
		_prop(details, "vines/village2_vines_vertical_01.png", point)
	for point in [Vector2i(200, 660), Vector2i(740, 620), Vector2i(1040, 500), Vector2i(1220, 420), Vector2i(1420, 380), Vector2i(1820, 600)]:
		_prop(details, "vines/village2_vines_vertical_02.png", point)
	for x in range(60, 300, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 700))
	for x in range(1480, 1720, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 710))
	for x in range(2020, 2140, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 700))

	_save(props_set, ZONE5_OUTPUT + "props.tres")
	_add_apples()
	for label in ["Entry", "Exit"]:
		var marker := Marker2D.new()
		marker.name = label
		marker.position = Vector2(40, 480) if label == "Entry" else Vector2(2080, 480)
		_own(marker)
	var packed := PackedScene.new()
	var result := packed.pack(zone)
	assert(result == OK, "Cannot pack Zone 5")
	_save(packed, ZONE5_SCENE)
	print("Baked Zone 5: %d ground cells, %d arch cells, %d islands, %d prop sources" % [ground.get_used_cells().size(), arch.get_used_cells().size(), platforms.get_used_cells().size(), prop_ids.size()])
	zone.free()
	quit()


func _band(left: int, right: int, top: int, bottom: int, grass_top := true) -> void:
	for x in range(left / CELL, right / CELL):
		for y in range(top / CELL, bottom / CELL):
			var row := 2 + (x + y) % 2
			if grass_top and y <= top / CELL + 1:
				row = y - top / CELL
			arch.set_cell(Vector2i(x, y), 0, Vector2i(x % 3, row))


func _support(left: int, right: int, surface: int) -> void:
	for x in [left, right]:
		for y in [surface + 80, surface + 120, surface + 160]:
			_prop(timber, "wood/village2_wood_post.png", Vector2i(x, y), Rect2i(6, 16, 16, 40))
	_prop(timber, "fences/village2_wood_gate.png", Vector2i((left + right) / 2, surface + 140))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(left, surface + 100))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(right, surface + 100), Rect2i(), true)


func _add_apples() -> void:
	var pickups := Node2D.new()
	pickups.name = "Apples"
	pickups.z_index = 10
	_own(pickups)
	var apple_scene := load("res://maps/orchard_village/collectibles/apple/apple.tscn") as PackedScene
	var points := [Vector2(400, 420), Vector2(500, 360), Vector2(600, 300), Vector2(740, 260), Vector2(880, 220), Vector2(1000, 180), Vector2(1080, 160), Vector2(1360, 140), Vector2(1420, 130), Vector2(1520, 120), Vector2(1640, 100), Vector2(1720, 100), Vector2(1920, 140), Vector2(2020, 180), Vector2(1200, 500), Vector2(1280, 480), Vector2(1360, 420), Vector2(1420, 460), Vector2(420, 590), Vector2(580, 530), Vector2(900, 600), Vector2(1040, 560), Vector2(1140, 600), Vector2(1480, 420), Vector2(1600, 480), Vector2(1680, 420), Vector2(1760, 340), Vector2(1840, 240)]
	for i in range(points.size()):
		var apple := apple_scene.instantiate(PackedScene.GEN_EDIT_STATE_INSTANCE) as Node2D
		apple.name = "Apple%02d" % (i + 1)
		apple.position = points[i]
		pickups.add_child(apple)
		apple.owner = zone
