@tool
extends Node2D

const FORECOURT_COLUMNS := 28
const TOTAL_COLUMNS := 54

func _ready() -> void:
	var tiles: TileMapLayer = $StationTerrain
	tiles.clear()
	# The first atlas row contains the stone coping. StationSoil covers the dirt below it.
	for column in range(FORECOURT_COLUMNS):
		var cell := Vector2i(column, 0)
		tiles.set_cell(cell, 0, cell)
	for column in range(FORECOURT_COLUMNS, TOTAL_COLUMNS):
		tiles.set_cell(Vector2i(column, 0), 1, Vector2i(column - FORECOURT_COLUMNS, 0))
