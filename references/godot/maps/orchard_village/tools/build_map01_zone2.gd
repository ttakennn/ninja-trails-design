@tool
extends SceneTree
## Bake editable TileMapLayers; never generate or resample image assets.
## Run: Godot --headless --path . --script scripts/utils/build_map01_zone2.gd

const ITEMS := "res://maps/orchard_village/tiles/items/"
const OUTPUT := "res://maps/orchard_village/tiles/map01/zone2/"
const ZONE_SCENE := "res://maps/orchard_village/stages/map01_zone2.tscn"
const CELL := 20

var zone: Node2D
var ground: TileMapLayer
var platforms: TileMapLayer
var scenery: TileMapLayer
var details: TileMapLayer
var timber: TileMapLayer
var props_set: TileSet
var prop_ids: Dictionary = {}


func _initialize() -> void:
	DirAccess.make_dir_recursive_absolute(ProjectSettings.globalize_path(OUTPUT))
	zone = Node2D.new()
	zone.name = "Zone 2"
	zone.texture_filter = CanvasItem.TEXTURE_FILTER_NEAREST
	zone.z_index = -10
	zone.set_meta("description", "Apple orchard / stepping islands / timber lookout")
	zone.set_meta("width", 2160)
	var ground_set := load("res://maps/orchard_village/tiles/map01/ground/ground.tres").duplicate(true) as TileSet
	ground_set.resource_name = "Zone 2 Grass and Soil (items)"
	(ground_set.get_source(0) as TileSetAtlasSource).texture = load(ITEMS + "terrain/village_grass_soil_pair.png")
	(ground_set.get_source(42) as TileSetAtlasSource).texture = load(ITEMS + "terrain/village2_grass_slope_02.png")
	_save(ground_set, OUTPUT + "ground.tres")
	ground = _layer("Ground", ground_set, 5)
	props_set = TileSet.new()
	props_set.tile_size = Vector2i(CELL, CELL)
	props_set.resource_name = "Zone 2 Orchard Props (items)"
	scenery = _layer("Orchard", props_set, 3)
	details = _layer("FlowersAndVines", props_set, 7)
	timber = _layer("LookoutStructure", props_set, 4)
	for layer in [scenery, details, timber]:
		layer.collision_enabled = false

	# The seam is exactly x=2180, y=380: the last Zone 1 ground cell.
	_mass(0, 400, 380)
	_slope_down(400, 380, 3)
	_mass(520, 580, 440)
	_mass(840, 1100, 300)
	_mass(1100, 1840, 500)
	_mass(1840, 1940, 340)
	_slope_down(1940, 340, 3)
	_mass(2060, 2160, 400)

	var platform_set := TileSet.new()
	platform_set.tile_size = Vector2i(CELL, CELL)
	platform_set.resource_name = "Zone 2 One Way Islands and Wood"
	platform_set.add_physics_layer()
	platform_set.set_physics_layer_collision_layer(0, 1)
	_add_platform_source(platform_set, 0, "terrain/village2_floating_island.png", Vector2i(84, 54), Vector2i.ZERO)
	_add_platform_source(platform_set, 1, "wood/village_wood_plank_collection.png", Vector2i(100, 20), Vector2i.ZERO)
	platforms = _layer("JumpPlatforms", platform_set, 6)
	# Short gaps and modest rises also work with a single jump; double jump gives margin.
	for point in [Vector2i(640, 380), Vector2i(760, 340), Vector2i(1160, 340), Vector2i(1280, 280), Vector2i(1360, 280), Vector2i(1760, 420)]:
		platforms.set_cell(point / CELL, 0, Vector2i.ZERO)
	for point in [Vector2i(1480, 380), Vector2i(1620, 300)]:
		platforms.set_cell(point / CELL, 1, Vector2i.ZERO)
	for x in [1480, 1580, 1680]:
		platforms.set_cell(Vector2i(x / CELL, 11), 1, Vector2i.ZERO)

	# Orchard silhouette, with fences behind the player and space at takeoff edges.
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(120, 380))
	_prop(scenery, "trees/village2_apple_tree_small.png", Vector2i(290, 380))
	_prop(scenery, "trees/village2_apple_tree_large.png", Vector2i(960, 300))
	_prop(scenery, "trees/village2_apple_tree_medium.png", Vector2i(2080, 400))
	for point in [Vector2i(100, 380), Vector2i(260, 380), Vector2i(950, 300), Vector2i(1570, 220), Vector2i(1730, 220), Vector2i(2110, 400)]:
		_prop(scenery, "fences/village2_wood_fence_long.png", point)
	_prop(scenery, "lamps/village2_lamp_post.png", Vector2i(1540, 220))
	_prop(scenery, "lamps/village2_lamp_post.png", Vector2i(2140, 400))
	# Reuse the straight center of an existing wooden post, no new tower image.
	for x in [1500, 1740]:
		for y in range(260, 501, 40):
			_prop(timber, "wood/village2_wood_post.png", Vector2i(x, y), Rect2i(6, 16, 16, 40))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(1510, 280))
	_prop(timber, "wood/village2_wood_bracket.png", Vector2i(1730, 280), Rect2i(), true)

	for point in [Vector2i(40, 380), Vector2i(360, 380), Vector2i(560, 440), Vector2i(870, 300), Vector2i(1050, 300), Vector2i(1160, 500), Vector2i(1780, 500), Vector2i(1880, 340), Vector2i(2120, 400)]:
		_prop(details, "bushes/village2_pink_flower_bush_small.png", point)
	for point in [Vector2i(200, 380), Vector2i(520, 440), Vector2i(1020, 300), Vector2i(1230, 500), Vector2i(1680, 500), Vector2i(1820, 500), Vector2i(1920, 340), Vector2i(2070, 400)]:
		_prop(details, "flowers/village_white_flowers_03.png", point)
	for point in [Vector2i(340, 380), Vector2i(900, 300), Vector2i(1140, 500), Vector2i(1760, 500), Vector2i(2080, 400)]:
		_prop(details, "flowers/village2_lavender.png", point)
	for point in [Vector2i(1190, 500), Vector2i(1800, 500)]:
		_prop(scenery, "rocks/village_rock_cluster_large.png", point)
	for point in [Vector2i(180, 380), Vector2i(1060, 300), Vector2i(1280, 500), Vector2i(1620, 500), Vector2i(1900, 340)]:
		_prop(details, "plants/village_grass_tuft_02.png", point)
	for point in [Vector2i(30, 460), Vector2i(330, 480), Vector2i(870, 380), Vector2i(1060, 400), Vector2i(1370, 580), Vector2i(1690, 600), Vector2i(1880, 440), Vector2i(2140, 500)]:
		_prop(details, "vines/village2_vines_vertical_01.png", point)
	for point in [Vector2i(160, 560), Vector2i(950, 500), Vector2i(1530, 620), Vector2i(1990, 580)]:
		_prop(details, "vines/village2_vines_vertical_02.png", point)
	# Thin grass lips recall the reference's lower ledge, without hidden collisions.
	for x in range(20, 580, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 690))
	for x in range(840, 2160, 60):
		_prop(details, "terrain/village2_grass_fringe.png", Vector2i(x + 30, 690))

	_save(props_set, OUTPUT + "props.tres")
	_save(platform_set, OUTPUT + "platforms.tres")
	_add_apples()
	var entry := Marker2D.new()
	entry.name = "Entry"
	entry.position = Vector2(40, 380)
	_own(entry)
	var exit_marker := Marker2D.new()
	exit_marker.name = "Exit"
	exit_marker.position = Vector2(2120, 400)
	_own(exit_marker)
	var packed := PackedScene.new()
	assert(packed.pack(zone) == OK)
	_save(packed, ZONE_SCENE)
	print("Baked Zone 2: %d ground cells, %d platforms, %d prop sources" % [ground.get_used_cells().size(), platforms.get_used_cells().size(), prop_ids.size()])
	zone.free()
	quit()


func _layer(label: String, tiles: TileSet, depth: int) -> TileMapLayer:
	var layer := TileMapLayer.new()
	layer.name = label
	layer.tile_set = tiles
	layer.z_index = depth
	layer.navigation_enabled = false
	_own(layer)
	return layer


func _own(node: Node) -> void:
	zone.add_child(node)
	node.owner = zone


func _mass(left: int, right: int, top: int, grass_top := true) -> void:
	for x in range(left / CELL, right / CELL):
		for y in range(top / CELL, 37):
			var row := 2 + (x + y) % 2
			if grass_top and y <= top / CELL + 1:
				row = y - top / CELL
			ground.set_cell(Vector2i(x, y), 0, Vector2i(x % 3, row))


func _slope_down(left: int, top: int, count: int) -> void:
	for step in range(count):
		var x := left + step * 40
		var y := top + step * 20
		ground.set_cell(Vector2i(x / CELL, y / CELL), 42, Vector2i.ZERO, 1)
		_mass(x, x + 40, y + 80, false)


func _add_platform_source(tiles: TileSet, id: int, path: String, size: Vector2i, margin: Vector2i) -> void:
	var atlas := TileSetAtlasSource.new()
	atlas.texture = load(ITEMS + path)
	atlas.margins = margin
	atlas.texture_region_size = size
	atlas.create_tile(Vector2i.ZERO)
	tiles.add_source(atlas, id)
	var data := atlas.get_tile_data(Vector2i.ZERO, 0)
	data.texture_origin = Vector2i((CELL - size.x) / 2, (CELL - size.y) / 2)
	data.set_collision_polygons_count(0, 1)
	data.set_collision_polygon_points(0, 0, PackedVector2Array([Vector2(-10, -8), Vector2(size.x - 10, -8), Vector2(size.x - 10, 0), Vector2(-10, 0)]))
	data.set_collision_polygon_one_way(0, 0, true)
	data.set_collision_polygon_one_way_margin(0, 0, 6.0)


func _prop(layer: TileMapLayer, path: String, foot: Vector2i, crop := Rect2i(), flipped := false) -> void:
	var key := path + str(crop) + str(flipped)
	var id: int
	if prop_ids.has(key):
		id = prop_ids[key]
	else:
		id = prop_ids.size()
		var atlas := TileSetAtlasSource.new()
		atlas.resource_name = path.get_file().get_basename()
		atlas.texture = load(ITEMS + path)
		var size := Vector2i(atlas.texture.get_size()) if not crop.has_area() else crop.size
		atlas.texture_region_size = size
		atlas.margins = crop.position
		atlas.create_tile(Vector2i.ZERO)
		props_set.add_source(atlas, id)
		var data := atlas.get_tile_data(Vector2i.ZERO, 0)
		data.texture_origin = Vector2i(10, size.y / 2 + 10)
		prop_ids[key] = id
	# Assets are anchored at their bottom center, on the surface in world pixels.
	var cell := foot / CELL
	# Different decorations at one foot point belong on different layers or cells.
	assert(layer.get_cell_source_id(cell) == -1, "Overlapping prop anchor: " + str(foot))
	layer.set_cell(cell, id, Vector2i.ZERO, TileSetAtlasSource.TRANSFORM_FLIP_H if flipped else 0)


func _add_apples() -> void:
	var pickups := Node2D.new()
	pickups.name = "Apples"
	_own(pickups)
	var apple_scene := load("res://maps/orchard_village/collectibles/apple/apple.tscn") as PackedScene
	var points := [Vector2(440, 310), Vector2(630, 280), Vector2(750, 240), Vector2(870, 200), Vector2(1150, 240), Vector2(1270, 180), Vector2(1380, 160), Vector2(1510, 120), Vector2(1660, 120), Vector2(1800, 240), Vector2(1950, 270), Vector2(1180, 430), Vector2(1420, 430), Vector2(1660, 430)]
	for i in range(points.size()):
		var apple := apple_scene.instantiate(PackedScene.GEN_EDIT_STATE_INSTANCE) as Node2D
		apple.name = "Apple%02d" % (i + 1)
		apple.position = points[i]
		pickups.add_child(apple)
		apple.owner = zone


func _save(resource: Resource, path: String) -> void:
	assert(ResourceSaver.save(resource, path, ResourceSaver.FLAG_CHANGE_PATH) == OK, "Cannot save " + path)
	resource.take_over_path(path)
