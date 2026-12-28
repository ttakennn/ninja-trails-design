param([string]$SourceRoot = 'D:\Game\Godot\ninja-trails-assets\FINAL\v1\maps\village', [switch]$LayoutOnly)

# Author supplied assets and editable map resources. Does not run Godot or tests.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$villageRoot = Split-Path -Parent $PSScriptRoot
$utf8 = [System.Text.UTF8Encoding]::new($false)
foreach ($folder in @('backgrounds','tiles','props','npc','stages')) {
    New-Item -ItemType Directory -Path (Join-Path $villageRoot $folder) -Force | Out-Null
}
function Write-Resource([string]$path, [string]$text) {
    [System.IO.File]::WriteAllText((Join-Path $villageRoot $path), $text.Replace('\n',[Environment]::NewLine) + [Environment]::NewLine, $utf8)
}
function Export-Image([string]$path, [string]$output, [int[]]$crop, [int]$width, [int]$height = 0, [switch]$Island) {
    $source = [System.Drawing.Bitmap]::FromFile((Join-Path $SourceRoot $path))
    try {
        if ($crop.Count -eq 0) { $crop = @(0,0,$source.Width,$source.Height) }
        if ($height -eq 0) { $height = [int][Math]::Round($crop[3] * $width / $crop[2]) }
        $bitmap = [System.Drawing.Bitmap]::new($width,$height,[System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
        try {
            $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
            try {
                $graphics.CompositingMode = [System.Drawing.Drawing2D.CompositingMode]::SourceCopy
                $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::NearestNeighbor
                $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::Half
                $graphics.DrawImage($source,[System.Drawing.Rectangle]::new(0,0,$width,$height),$crop[0],$crop[1],$crop[2],$crop[3],[System.Drawing.GraphicsUnit]::Pixel)
            } finally { $graphics.Dispose() }
            if ($Island) { Clear-IslandFragments $bitmap }
            $bitmap.Save((Join-Path $villageRoot $output),[System.Drawing.Imaging.ImageFormat]::Png)
        } finally { $bitmap.Dispose() }
    } finally { $source.Dispose() }
    return @($width,$height)
}
$props = [ordered]@{}
function Add-Prop([string]$name, [string]$path, [int[]]$crop, [int]$width, [string]$anchor = 'bottom', [int]$sink = 0) {
    if ($LayoutOnly -and $path -notlike '*/floating-islands.png') {
        $image = [System.Drawing.Bitmap]::FromFile((Join-Path $villageRoot "props/$name.png"))
        $size = @($image.Width,$image.Height)
        $image.Dispose()
    } else {
        $size = Export-Image $path "props/$name.png" $crop $width -Island:($path -like '*/floating-islands.png')
    }
    $props[$name] = @{ id=$props.Count; size=$size; source=$path; crop=$crop; anchor=$anchor }
    if ($sink -gt 0) { $props[$name].sink = $sink }
}
function Clear-IslandFragments([System.Drawing.Bitmap]$bitmap) {
        $width = $bitmap.Width
        $height = $bitmap.Height
        $labels = [int[]]::new($width * $height)
        $label = 0
        $largestLabel = 0
        $largestSize = 0
        $queue = [System.Collections.Generic.Queue[int]]::new()
        for ($index = 0; $index -lt $labels.Length; $index++) {
            if ($labels[$index] -ne 0 -or $bitmap.GetPixel($index % $width,[int][Math]::Floor($index/$width)).A -lt 16) { continue }
            $label++
            $labels[$index] = $label
            $queue.Enqueue($index)
            $size = 0
            while ($queue.Count -gt 0) {
                $pixel = $queue.Dequeue()
                $size++
                $x = $pixel % $width
                $y = [int][Math]::Floor($pixel/$width)
                for ($ny = [Math]::Max(0,$y-1); $ny -le [Math]::Min($height-1,$y+1); $ny++) {
                    for ($nx = [Math]::Max(0,$x-1); $nx -le [Math]::Min($width-1,$x+1); $nx++) {
                        $neighbour = $ny * $width + $nx
                        if ($labels[$neighbour] -ne 0 -or $bitmap.GetPixel($nx,$ny).A -lt 16) { continue }
                        $labels[$neighbour] = $label
                        $queue.Enqueue($neighbour)
                    }
                }
            }
            if ($size -gt $largestSize) { $largestSize = $size; $largestLabel = $label }
        }
        for ($y = 0; $y -lt $height; $y++) {
            for ($x = 0; $x -lt $width; $x++) {
                if ($labels[$y*$width+$x] -ne $largestLabel) { $bitmap.SetPixel($x,$y,[System.Drawing.Color]::Transparent) }
            }
        }
}
if (-not $LayoutOnly) {
    foreach ($name in @('sky-mountains','distant-forest')) {
        Copy-Item -LiteralPath (Join-Path $SourceRoot "environment/backgrounds/$name.png") -Destination (Join-Path $villageRoot "backgrounds/$name.png")
    }
}
Add-Prop 'residence' 'buildings/residence.png' @(240,0,1060,848) 448 -sink 8
Add-Prop 'dojo' 'buildings/dojo.png' @(190,10,1160,980) 448 -sink 9
Add-Prop 'shop' 'buildings/shop.png' @(64,0,1184,1136) 344 -sink 6
Add-Prop 'tailor' 'buildings/tailor.png' @(64,0,1184,1152) 344 -sink 8
Add-Prop 'hall-of-fame' 'buildings/hall-of-fame.png' @(32,0,1248,1152) 512 -sink 6
Add-Prop 'co-op' 'buildings/co-op.png' @(136,0,752,1460) 224 -sink 9
Add-Prop 'adventure' 'buildings/adventure.png' @(200,0,1140,1008) 350 -sink 4
Add-Prop 'flowering-tree' 'environment/props/flowering-tree.png' @() 960
Add-Prop 'central-island' 'environment/backgrounds/floating-islands.png' @(354,0,1010,860) 560
Add-Prop 'left-island' 'environment/backgrounds/floating-islands.png' @(116,100,300,390) 136
Add-Prop 'right-island' 'environment/backgrounds/floating-islands.png' @(1400,160,260,330) 128
$garden = 'tileset/village-watercolor-v2'
Add-Prop 'stone-arch' "$garden/stone-arch.png" @() 320
Add-Prop 'waterfall' "$garden/waterfall.png" @() 144
Add-Prop 'water-foam' "$garden/water-foam.png" @() 176
Add-Prop 'hydrangea' "$garden/hydrangea.png" @() 128
Add-Prop 'pink-flowers' "$garden/pink-flowers.png" @() 96
Add-Prop 'yellow-flowers' "$garden/yellow-flowers.png" @() 96
Add-Prop 'small-flowers' "$garden/small-flowers.png" @() 48
$flowers = 'environment/props/flowers-plants-sheet.png'
Add-Prop 'purple-vines' $flowers @(820,260,250,280) 48 'top'
Add-Prop 'white-vines' $flowers @(1080,260,240,290) 48 'top'
Add-Prop 'pink-vines' $flowers @(1330,260,240,290) 48 'top'
Add-Prop 'rocks' $flowers @(700,550,270,160) 72
$objects = 'environment/props/village-objects-sheet.png'
Add-Prop 'lamp-blue' $objects @(12,0,340,560) 80
Add-Prop 'lamp-red' $objects @(362,0,340,560) 80
Add-Prop 'pinwheel-pink' $objects @(1350,85,210,475) 64
Add-Prop 'pinwheel-blue' $objects @(1560,85,205,475) 64
Add-Prop 'notice-board' $objects @(680,260,350,305) 112
Add-Prop 'crate' $objects @(80,610,240,240) 56
Add-Prop 'barrel' $objects @(650,615,220,240) 56
Add-Prop 'training-target' $objects @(1170,570,240,300) 64
$bits = @('top_side','top_right_corner','right_side','bottom_right_corner','bottom_side','bottom_left_corner','left_side','top_left_corner')
$corners = @(@(1,0,2),@(3,2,4),@(5,4,6),@(7,6,0))
$masks = @()
for ($mask=0; $mask -lt 256; $mask++) {
    $valid = $true
    foreach ($corner in $corners) {
        if (($mask -band (1 -shl $corner[0])) -and ((-not ($mask -band (1 -shl $corner[1]))) -or (-not ($mask -band (1 -shl $corner[2]))))) { $valid = $false }
    }
    if ($valid) { $masks += $mask }
}
$maskIndices = @{}
$terrain = [System.Text.StringBuilder]::new()
[void]$terrain.AppendLine('[gd_resource type="TileSet" format=3]')
foreach ($entry in @(@('ground','village-garden-64'),@('water','water'))) {
    [void]$terrain.AppendLine(('[ext_resource type="Texture2D" path="res://map/village/tiles/{0}.png" id="{1}"]' -f $entry[1],$entry[0]))
}
for ($sourceId=0; $sourceId -lt 2; $sourceId++) {
    $sourceName = @('ground','water')[$sourceId]
    [void]$terrain.AppendLine(('\n[sub_resource type="TileSetAtlasSource" id="Atlas_{0}"]' -f $sourceName))
    [void]$terrain.AppendLine(('texture = ExtResource("{0}")' -f $sourceName))
    [void]$terrain.AppendLine('texture_region_size = Vector2i(64, 64)')
    for ($index=0; $index -lt $masks.Count; $index++) {
        $mask = $masks[$index]
        $ax = $index % 8
        $ay = [int][Math]::Floor($index/8)
        $maskIndices[$mask] = @($ax,$ay)
        $key = '{0}:{1}/0' -f $ax,$ay
        [void]$terrain.AppendLine("$key = 0")
        [void]$terrain.AppendLine("$key/terrain_set = $sourceId")
        [void]$terrain.AppendLine("$key/terrain = 0")
        for ($bit=0; $bit -lt 8; $bit++) {
            if ($mask -band (1 -shl $bit)) { [void]$terrain.AppendLine("$key/terrains_peering_bit/$($bits[$bit]) = 0") }
        }
        if ($sourceId -eq 0) {
            $left = if ($mask -band 64) { -32 } else { -28 }
            $right = if ($mask -band 4) { 32 } else { 28 }
            $top = if ($mask -band 1) { -32 } else { -21 }
            $bottom = if ($mask -band 16) { 32 } else { 28 }
            [void]$terrain.AppendLine("$key/physics_layer_0/polygon_0/points = PackedVector2Array($left, $top, $right, $top, $right, $bottom, $left, $bottom)")
        }
    }
}
[void]$terrain.AppendLine(@'
\n[resource]
resource_name = "Ninja Village 64x64 Terrain"
tile_size = Vector2i(64, 64)
physics_layer_0/collision_layer = 1
terrain_set_0/mode = 0
terrain_set_0/terrain_0/name = "Grass and rock"
terrain_set_0/terrain_0/color = Color(0.55, 0.8, 0.25, 1)
terrain_set_1/mode = 0
terrain_set_1/terrain_0/name = "Water"
terrain_set_1/terrain_0/color = Color(0.1, 0.55, 0.9, 1)
sources/0 = SubResource("Atlas_ground")
sources/1 = SubResource("Atlas_water")
'@)
Write-Resource 'tiles/terrain.tres' $terrain.ToString()

$propSet = [System.Text.StringBuilder]::new()
[void]$propSet.AppendLine('[gd_resource type="TileSet" format=3]')
foreach ($name in $props.Keys) {
    [void]$propSet.AppendLine(('[ext_resource type="Texture2D" path="res://map/village/props/{0}.png" id="p{1}"]' -f $name,$props[$name].id))
}
foreach ($name in $props.Keys) {
    $prop = $props[$name]
    $width,$height = $prop.size
    $originY = if ($prop.anchor -eq 'top') { 32-[int][Math]::Floor($height/2) } else { 32+[int][Math]::Floor($height/2) }
    $originY -= [int]$prop.sink
    [void]$propSet.AppendLine(('\n[sub_resource type="TileSetAtlasSource" id="Prop_{0}"]' -f $prop.id))
    [void]$propSet.AppendLine(('resource_name = "{0}"' -f $name))
    [void]$propSet.AppendLine(('texture = ExtResource("p{0}")' -f $prop.id))
    [void]$propSet.AppendLine("texture_region_size = Vector2i($width, $height)")
    [void]$propSet.AppendLine('0:0/0 = 0')
    [void]$propSet.AppendLine("0:0/0/texture_origin = Vector2i(32, $originY)")
}
[void]$propSet.AppendLine('\n[resource]\nresource_name = "Ninja Village Props"\ntile_size = Vector2i(64, 64)')
foreach ($name in $props.Keys) { [void]$propSet.AppendLine(('sources/{0} = SubResource("Prop_{0}")' -f $props[$name].id)) }
Write-Resource 'tiles/props.tres' $propSet.ToString()

$layers = [ordered]@{}
function New-Layer([string]$name,[int]$depth,[int]$offsetX=32,[int]$offsetY=11,[bool]$terrainLayer=$false) {
    $layers[$name] = @{ depth=$depth; position=@($offsetX,$offsetY); terrain=$terrainLayer; cells=[System.Collections.Generic.List[object]]::new() }
}
function Add-Cell([string]$layer,[int]$x,[int]$y,[int]$source,[int]$ax=0,[int]$ay=0) {
    $layers[$layer].cells.Add(@($x,$y,$source,$ax,$ay,0))
}
function Place-Prop([string]$layer,[string]$name,[int]$x,[int]$y) { Add-Cell $layer $x $y $props[$name].id }
New-Layer 'FloatingIslands' -24 32 0
New-Layer 'Terraces' -11 0 -16 $true
New-Layer 'HallTerrace' -11 0 -48 $true
New-Layer 'Ground' -10 0 0 $true
New-Layer 'Buildings' -8
New-Layer 'HallBuilding' -8 32 -21
New-Layer 'Canopy' -12 228 251
New-Layer 'RearProps' -7
New-Layer 'HallProps' -7 32 -21
New-Layer 'FlowersAndVines' -6
New-Layer 'Waterfall' -4 32 0
New-Layer 'StoneCulvert' -5 32 0
New-Layer 'Water' -3 0 -20 $true
New-Layer 'Foam' -2 32 6
New-Layer 'ForegroundFlowers' 2 32 0

$solid = @{}
for ($x=0; $x -lt 48; $x++) {
    for ($y=12; $y -lt 17; $y++) {
        if ($x -ge 16 -and $x -lt 19 -and $y -ge 13) { continue }
        $solid["$x,$y"] = @($x,$y)
    }
    if ($x -lt 16 -or ($x -ge 28 -and $x -lt 43)) {
        $layer = if ($x -ge 28 -and $x -lt 37) { 'HallTerrace' } else { 'Terraces' }
        # These shelves overlap the main bank so their collision meets the path.
        Add-Cell $layer $x 11 0 ($x % 21) 0
        Add-Cell $layer $x 12 0 ($x % 21) 1
    }
}
function Paint-Terrain([string]$layer,$cells,[int]$source) {
    $neighbours = @(@(0,-1),@(1,-1),@(1,0),@(1,1),@(0,1),@(-1,1),@(-1,0),@(-1,-1))
    foreach ($cell in $cells.Values) {
        $x,$y = $cell
        $mask = 0
        for ($bit=0; $bit -lt 8; $bit++) {
            $key = '{0},{1}' -f ($x+$neighbours[$bit][0]),($y+$neighbours[$bit][1])
            if ($cells.ContainsKey($key)) { $mask = $mask -bor (1 -shl $bit) }
        }
        foreach ($corner in $corners) {
            if ((-not ($mask -band (1 -shl $corner[1]))) -or (-not ($mask -band (1 -shl $corner[2])))) { $mask = $mask -band (-bnot (1 -shl $corner[0])) }
        }
        $atlas = $maskIndices[$mask]
        Add-Cell $layer $x $y $source $atlas[0] $atlas[1]
    }
}
Paint-Terrain 'Ground' $solid 0
$water = @{}
for ($x=0; $x -lt 48; $x++) { for ($y=14; $y -lt 18; $y++) { $water["$x,$y"] = @($x,$y) } }
Paint-Terrain 'Water' $water 1
Place-Prop 'FloatingIslands' 'central-island' 24 8
Place-Prop 'FloatingIslands' 'left-island' 15 4
Place-Prop 'FloatingIslands' 'right-island' 41 5
$landmarks = @(
    @{id='residence';cell=@(4,11)}, @{id='dojo';cell=@(12,11)},
    @{id='shop';cell=@(19,12)}, @{id='tailor';cell=@(25,12)},
    @{id='hall-of-fame';cell=@(32,11);offset_y=-32}, @{id='co-op';cell=@(39,11)},
    @{id='adventure';cell=@(45,12)}
)
foreach ($landmark in $landmarks) {
    $layer = if ($landmark.id -eq 'hall-of-fame') { 'HallBuilding' } else { 'Buildings' }
    Place-Prop $layer $landmark.id $landmark.cell[0] $landmark.cell[1]
}
Place-Prop 'Canopy' 'flowering-tree' 0 11
foreach ($point in @(@(0,11),@(14,11),@(21,12),@(27,12),@(42,11))) { Place-Prop 'RearProps' 'lamp-blue' $point[0] $point[1] }
foreach ($point in @(@(9,11),@(23,12),@(47,12))) { Place-Prop 'RearProps' 'pinwheel-pink' $point[0] $point[1] }
Place-Prop 'HallProps' 'lamp-blue' 36 11
Place-Prop 'HallProps' 'pinwheel-pink' 34 11
Place-Prop 'RearProps' 'notice-board' 41 11
Place-Prop 'RearProps' 'training-target' 13 11
Place-Prop 'RearProps' 'crate' 17 12
Place-Prop 'RearProps' 'barrel' 26 12
for ($x=0; $x -lt 48; $x+=2) {
    $layer = if ($x -ge 28 -and $x -lt 37) { 'HallProps' } else { 'FlowersAndVines' }
    $surface = if ($x -lt 16 -or ($x -ge 28 -and $x -lt 43)) { 11 } else { 12 }
    if ($x -ne 34 -and $x -ne 36) { Place-Prop $layer 'small-flowers' $x $surface }
}
foreach ($x in @(0,5,10,14,21,26,30,35,40,45,47)) { Place-Prop 'ForegroundFlowers' 'hydrangea' $x 14 }
Place-Prop 'Waterfall' 'waterfall' 17 14
Place-Prop 'StoneCulvert' 'stone-arch' 17 14
Place-Prop 'Foam' 'water-foam' 17 14

function Encode-Cells($cells) {
    $stream = [System.IO.MemoryStream]::new()
    $writer = [System.IO.BinaryWriter]::new($stream)
    $writer.Write([uint16]0)
    foreach ($cell in $cells) { foreach ($value in $cell) { $writer.Write([uint16]$value) } }
    $writer.Flush()
    $encoded = [Convert]::ToBase64String($stream.ToArray())
    $writer.Dispose()
    $stream.Dispose()
    return $encoded
}
$layout = [System.Text.StringBuilder]::new()
[void]$layout.AppendLine(@'
[gd_scene format=3]

[ext_resource type="TileSet" path="res://map/village/tiles/terrain.tres" id="1_ground"]
[ext_resource type="TileSet" path="res://map/village/tiles/props.tres" id="2_props"]
[ext_resource type="Shader" path="res://map/village/stages/scenery_tone.gdshader" id="3_tone"]

[sub_resource type="ShaderMaterial" id="ShaderMaterial_islands"]
shader = ExtResource("3_tone")
shader_parameter/saturation = 0.54
shader_parameter/haze = Color(0.48, 0.7, 0.88, 0.58)
shader_parameter/mist_range = Vector2(300, 512)
shader_parameter/mist_fade = 0.76

[sub_resource type="ShaderMaterial" id="ShaderMaterial_buildings"]
shader = ExtResource("3_tone")
shader_parameter/saturation = 0.8
shader_parameter/exposure = 0.8

[sub_resource type="ShaderMaterial" id="ShaderMaterial_ground"]
shader = ExtResource("3_tone")
shader_parameter/saturation = 0.78
shader_parameter/exposure = 0.86

[node name="VillageLayout" type="Node2D"]
texture_filter = 1
'@)
foreach ($name in $layers.Keys) {
    $layer = $layers[$name]
    [void]$layout.AppendLine(('\n[node name="{0}" type="TileMapLayer" parent="."]' -f $name))
    [void]$layout.AppendLine("z_index = $($layer.depth)")
    [void]$layout.AppendLine("position = Vector2($($layer.position[0]), $($layer.position[1]))")
    if ($name -eq 'Canopy') { [void]$layout.AppendLine('scale = Vector2(0.66, 0.66)') }
    $material = switch ($name) {
        'FloatingIslands' { 'islands' }
        { $_ -in @('Ground','Terraces','HallTerrace','ForegroundFlowers') } { 'ground' }
        { $_ -in @('Buildings','HallBuilding','Canopy','RearProps','HallProps','FlowersAndVines') } { 'buildings' }
    }
    if ($material) { [void]$layout.AppendLine(('material = SubResource("ShaderMaterial_{0}")' -f $material)) }
    if ($name -eq 'FloatingIslands') { [void]$layout.AppendLine('texture_filter = 2') }
    [void]$layout.AppendLine(('tile_map_data = PackedByteArray("{0}")' -f (Encode-Cells $layer.cells)))
    $setId = if ($layer.terrain) { '1_ground' } else { '2_props' }
    [void]$layout.AppendLine(('tile_set = ExtResource("{0}")' -f $setId))
    if ($name -notin @('Ground','Terraces','HallTerrace')) { [void]$layout.AppendLine('collision_enabled = false') }
    [void]$layout.AppendLine('navigation_enabled = false')
}
Write-Resource 'stages/village_layout.tscn' $layout.ToString()

$npcs = @(
    @{id='guide';idle='guide-idle';talk='guide-talk';foot=@(2912,779);height=64},
    @{id='ninja-master';idle='master-master_idle';talk='master-master_talk';foot=@(688,715);height=64},
    @{id='legend-keeper';idle='legend-keeper-idle';talk='legend-keeper-talk';foot=@(2240,683);height=64},
    @{id='merchant';idle='merchant-merchant_idle';talk='merchant-merchant_talk';foot=@(1248,779);height=64},
    @{id='ninja-tailor';idle='tailor-tailor_idle';talk='tailor-tailor_talk';foot=@(1632,779);height=56},
    @{id='ninja-liaison';idle='liaison-liaison_idle';talk='liaison-liaison_talk';foot=@(2528,715);height=64}
)
$npcScene = [System.Text.StringBuilder]::new()
[void]$npcScene.AppendLine('[gd_scene format=3]')
foreach ($npc in $npcs) {
    if (-not $LayoutOnly) {
        New-Item -ItemType Directory -Path (Join-Path $villageRoot "npc/$($npc.id)") -Force | Out-Null
        foreach ($action in @('idle','talk')) { Export-Image "npc/$($npc.id)/$($npc[$action]).png" "npc/$($npc.id)/$action.png" @() 640 640 | Out-Null }
    }
    $master = [System.Drawing.Bitmap]::FromFile((Join-Path $SourceRoot "npc/$($npc.id)/$($npc.idle).png"))
    $top = 256
    $bottom = 0
    for ($py=0; $py -lt 256; $py++) {
        for ($px=0; $px -lt 256; $px++) {
            if ($master.GetPixel($px,$py).A -gt 192) { $top=[Math]::Min($top,$py); $bottom=[Math]::Max($bottom,$py) }
        }
    }
    $master.Dispose()
    $npc.scale = $npc.height / (($bottom-$top+1)/2.0)
    $npc.offset = 64.0-($bottom+1)/2.0
    $frames = [System.Text.StringBuilder]::new()
    [void]$frames.AppendLine('[gd_resource type="SpriteFrames" format=3]')
    foreach ($action in @('idle','talk')) { [void]$frames.AppendLine(('[ext_resource type="Texture2D" path="res://map/village/npc/{0}/{1}.png" id="{1}"]' -f $npc.id,$action)) }
    foreach ($action in @('idle','talk')) {
        for ($frame=0; $frame -lt 25; $frame++) {
            [void]$frames.AppendLine(('\n[sub_resource type="AtlasTexture" id="{0}_{1}"]' -f $action,$frame))
            [void]$frames.AppendLine(('atlas = ExtResource("{0}")' -f $action))
            [void]$frames.AppendLine(('region = Rect2({0}, {1}, 128, 128)' -f (($frame % 5)*128),([int][Math]::Floor($frame/5)*128)))
        }
    }
    [void]$frames.AppendLine('\n[resource]\nanimations = [')
    foreach ($action in @('idle','talk')) {
        [void]$frames.AppendLine('{"frames": [')
        for ($frame=0; $frame -lt 25; $frame++) {
            $comma = if ($frame -lt 24) { ',' } else { '' }
            [void]$frames.AppendLine(('{{"duration": 1.0, "texture": SubResource("{0}_{1}")}}{2}' -f $action,$frame,$comma))
        }
        $speed = if ($action -eq 'idle') { 10 } else { 12 }
        $comma = if ($action -eq 'idle') { ',' } else { '' }
        [void]$frames.AppendLine(('], "loop": true, "name": &"{0}", "speed": {1}.0}}{2}' -f $action,$speed,$comma))
    }
    [void]$frames.AppendLine(']')
    if (-not $LayoutOnly) { Write-Resource "npc/$($npc.id)/frames.tres" $frames.ToString() }
    [void]$npcScene.AppendLine(('[ext_resource type="SpriteFrames" path="res://map/village/npc/{0}/frames.tres" id="{0}"]' -f $npc.id))
}
[void]$npcScene.AppendLine('\n[node name="NPCs" type="Node2D"]\nz_index = -1\ntexture_filter = 1')
foreach ($npc in $npcs) {
    [void]$npcScene.AppendLine(('\n[node name="{0}" type="AnimatedSprite2D" parent="." groups=["npc"]]' -f $npc.id))
    [void]$npcScene.AppendLine("position = Vector2($($npc.foot[0]), $($npc.foot[1]))")
    $scaleText = $npc.scale.ToString('0.######',[System.Globalization.CultureInfo]::InvariantCulture)
    $offsetText = $npc.offset.ToString('0.######',[System.Globalization.CultureInfo]::InvariantCulture)
    [void]$npcScene.AppendLine("scale = Vector2($scaleText, $scaleText)")
    [void]$npcScene.AppendLine("offset = Vector2(0, $offsetText)")
    [void]$npcScene.AppendLine(('sprite_frames = ExtResource("{0}")' -f $npc.id))
    [void]$npcScene.AppendLine('animation = &"idle"')
    [void]$npcScene.AppendLine('autoplay = "idle"')
    [void]$npcScene.AppendLine(('metadata/npc_id = "{0}"' -f $npc.id))
}
Write-Resource 'npc/npcs.tscn' $npcScene.ToString()
$manifest = [ordered]@{
    art_source='existing'; source_root=$SourceRoot.Replace('\','/'); logical_viewport=@(1280,720)
    world_size=@(3072,1088); tile_size=@(64,64); player_visible_body_height=64; spawn_feet=@(2848,779)
    landmark_cells=$landmarks
    surface_ranges=@(@{columns=@(0,15);row=11},@{columns=@(16,27);row=12},@{columns=@(28,36);row=11;offset_y=-32},@{columns=@(37,42);row=11},@{columns=@(43,47);row=12})
    grass_surface_inset=11; controller=@{run_speed=300;jump_velocity=-850;gravity=2500;jumps=2}
    props=$props; npcs=$npcs
    animation=@{grid=@(5,5);frame_size=@(128,128);frames=25;idle_fps=10;talk_fps=12}
    validation='Not run; user instructed no automatic validation commands.'
}
Write-Resource 'layout.json' ($manifest | ConvertTo-Json -Depth 10)
& (Join-Path $PSScriptRoot 'prepare_ground.ps1') -SourceRoot $SourceRoot
Write-Output 'Authored Village tiles, props, NPC frames and TileMapLayer scenes at map/village.'

