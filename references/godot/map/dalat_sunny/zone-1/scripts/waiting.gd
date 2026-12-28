@tool
extends Node2D

func _ready() -> void:
	var terrain: TileMapLayer = $WaitingTiles
	terrain.clear()
	for column in range(26):
		for row in range(11):
			var cell := Vector2i(column, row)
			terrain.set_cell(cell, 0, cell)
